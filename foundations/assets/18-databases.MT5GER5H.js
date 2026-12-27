import"./chunk.JYSITELL.js";var o={id:"18-databases",number:18,title:"Databases and SQL",tagline:"Ask a database good questions, change data without fear, and keep it safe.",skills:["SELECT and filters","Joins","Aggregates","Safe changes","Table design","Transactions","Indexes","Roles","Backups","Logs","SQL injection defence","NoSQL"],summary:"Nearly every secret that a company has sits in a database. You learn to read it, combine it, change it safely, design it well, make it fast, lock it down, back it up, and see an attack from its side.",qc:[18,18,18,13,9,9,5],labs:[{schema_version:1,id:"01-tables",title:"Tables, rows and columns",summary:"Connect to the company database for the first time, find out what is in it, and read your first rows in the terminal and in a graphical client.",track:"core",difficulty:"beginner",estimated_minutes:35,tags:["sql","postgresql","psql","select"],objectives:["Explain what a table and a row and a column are","Connect with psql and look around","Read rows with SELECT","Read an error message","Use a graphical client"],standards:{nist:["SP 800-53 AC-6"],cwe:[]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","tablewright","guide"],open:["terminal"],banner:!1,notify:{title:"Your account on db01 is ready",body:"From Martin: you can read and change the practice copy of our shipping database. Its name is harbour. Look around, you cannot break the real one.",icon:"report"},sql:{db:"harbour",sets:["core"]}},checks:[{id:"conn",title:"Open the database `harbour` with `psql`",type:"simulated_state",condition:"sess(psql)",see:{t:"Client and server",id:"s-client-and-server"},near:[{k:"cmd",re:"^psql\\s*$",fl:"",html:"Without a name, psql looks for a database that is called like you. Add the name: <code>psql harbour</code>."},{k:"cmd",re:"^psql\\s+[A-Z]",fl:"",html:"Names are exact here. Try it in small letters: <code>psql harbour</code>."}],hints:["The program is called psql. It wants to know which database you mean.","Type the program, a space, and the name of the database.","<code>psql harbour</code>"],learnHtml:"<code>psql</code> is a <strong>client</strong>. It sends your words to the database server and prints the answer. You name the database, and the server knows who you are from your Linux account.",answer:{cmds:["psql harbour"]},titleHtml:"Open the database <code>harbour</code> with <code>psql</code>"},{id:"tabs",title:"List the tables. How many are there?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Looking around",id:"s-looking-around"},near:[{k:"ans",v:"5",html:"Count the lines with a table name. The line <code>(4 rows)</code> does the counting for you."},{k:"cmd",re:"^show tables",fl:"i",html:"<code>SHOW TABLES</code> belongs to MySQL. In psql it is <code>\\dt</code>."}],hints:["psql has its own short commands. They start with a backslash.","<strong>d</strong> for describe, <strong>t</strong> for tables.","<code>\\dt</code> prints one line per table. There are <strong>4</strong>: customers, ports, shipments and ships."],learnHtml:"A <strong>table</strong> is a list of things of one kind. Before you read a database that you do not know, ask for the list of its tables. In psql this is a command with a backslash, so it needs no semicolon.",answer:{v:"4"},titleHtml:"List the tables. How many are there?"},{id:"desc",title:"Describe the table `ships`. Which type does the column `capacity` have?",type:"answer_submitted",prompt:"Type",accept:["integer","int","int4"],see:{t:"Looking around",id:"s-looking-around"},near:[{k:"ans",v:"text",html:"That is the type of <code>name</code> and <code>kind</code>. Look at the line <code>capacity</code>."},{k:"ans",v:"number",html:"Close. PostgreSQL has several types for numbers. Write the one that <code>\\d ships</code> shows."}],hints:["The same letter as before, but with the name of one table behind it.","<code>\\d ships</code>, then find the line <code>capacity</code>. The type is in the second column.","<code>\\d ships</code> shows that <code>capacity</code> is an <strong>integer</strong>, a whole number."],learnHtml:"Every <strong>column</strong> has a fixed <strong>type</strong>. The server refuses a value that does not fit, so a number stays a number. <code>\\d</code> with a name shows the columns, their types and the rules of one table.",answer:{v:"integer"},titleHtml:"Describe the table <code>ships</code>. Which type does the column <code>capacity</code> have?"},{id:"all",title:"Show every column and every row of `ports`",type:"simulated_state",condition:"result(SELECT * FROM ports)",see:{t:"Reading rows",id:"s-reading-rows"},near:[{k:"cmd",re:"^select \\* from ports\\s*$",fl:"i",html:"The semicolon is missing, so psql still waits. Type <code>;</code> and press Enter."},{k:"cmd",re:"^\\\\d",fl:"",html:"<code>\\d</code> describes the table. To read the rows you need <code>SELECT</code>."}],hints:["The sentence is: select everything from ports. End it with a semicolon.","A star stands for all columns.","<code>SELECT * FROM ports;</code>"],learnHtml:"<code>SELECT</code> reads rows. After it come the columns that you want, after <code>FROM</code> the table. The star is short for all columns. <code>ports</code> is small, so this is safe.",answer:{cmds:["SELECT * FROM ports;"]},titleHtml:"Show every column and every row of <code>ports</code>"},{id:"some",title:"Show only the `name` and the `kind` of every ship",type:"simulated_state",condition:"result(SELECT name, kind FROM ships)",see:{t:"Reading rows",id:"s-reading-rows"},near:[{k:"cmd",re:"select\\s+name\\s+kind",fl:"i",html:"Without a comma, <code>kind</code> becomes a new title for the column <code>name</code>. Put a comma between them."},{k:"cmd",re:",\\s*from",fl:"i",html:"There is one comma too many before <code>FROM</code>."}],hints:["Replace the star with two names.","Between the names stands a comma, and no comma after the last one.","<code>SELECT name, kind FROM ships;</code>"],learnHtml:"Name the columns that you need, with a comma between them. This is shorter to read, faster over a network, and it keeps data off your screen that you have no business with.",answer:{cmds:["SELECT name, kind FROM ships;"]},titleHtml:"Show only the <code>name</code> and the <code>kind</code> of every ship"},{id:"cnt",title:"How many rows does `shipments` have? Let the database count",type:"answer_submitted",prompt:"Number",accept:["150"],see:{t:"Reading rows",id:"s-reading-rows"},near:[{k:"cmd",re:"^select \\* from shipments",fl:"i",html:"That works, but it prints all rows. Ask for <code>count(*)</code> instead of <code>*</code>."},{k:"ans",v:"4",html:"That is the number of tables. How many rows are inside <code>shipments</code>?"}],hints:["There is a function for counting. It stands where the columns stand.","<code>count(*)</code> counts rows.","<code>SELECT count(*) FROM shipments;</code> answers <strong>150</strong>."],learnHtml:"You never know how big a table is until you ask. <code>count(*)</code> lets the server count, and sends you one number instead of all rows. This is the first question for every unknown table.",answer:{v:"150"},titleHtml:"How many rows does <code>shipments</code> have? Let the database count"},{id:"lim",title:"Look at the first 5 rows of `shipments`, not at all of them",type:"simulated_state",condition:"ranLike(/from\\s+(public\\.)?shipments\\b[^;]*limit\\s+5\\b/i) || ranLike(/from\\s+(public\\.)?shipments\\b[^;]*fetch\\s+first\\s+5\\b/i)",see:{t:"Reading rows",id:"s-reading-rows"},near:[{k:"cmd",re:"top\\s+5",fl:"i",html:"<code>TOP</code> belongs to Microsoft SQL Server. PostgreSQL writes <code>LIMIT 5</code> at the end."},{k:"cmd",re:"limit\\s+(?!5\\b)\\d+",fl:"i",html:"Good word, other number. The task wants 5 rows."}],hints:["Ask for everything, but add a limit at the end.","The word is <code>LIMIT</code>, and it stands after the table.","<code>SELECT * FROM shipments LIMIT 5;</code>"],learnHtml:"<code>LIMIT</code> stops after a number of rows. Together with the star it is the quick look at a table: what do the values look like? Which of its rows you get is up to the server, because a table has no order of its own.",answer:{cmds:["SELECT * FROM shipments LIMIT 5;"]},titleHtml:"Look at the first 5 rows of <code>shipments</code>, not at all of them"},{id:"multi",title:"Write one statement over several lines: the `name` and `country` of all customers",type:"simulated_state",condition:"result(SELECT name, country FROM customers) && ranLike(/\\n[^]*customers/i)",see:{t:"Client and server",id:"s-client-and-server"},near:[{k:"cmd",re:"^select name, country from customers;",fl:"i",html:"Right rows, but on one line. Do it again and press Enter before <code>FROM</code>."},{k:"cmd",re:"^select name,? ?country;",fl:"i",html:"The semicolon ended the statement too early. Leave it away until the last line."}],hints:["Press Enter in the middle of the statement, for example before <code>FROM</code>.","First line: <code>SELECT name, country</code>. Second line: <code>FROM customers;</code>.","<code>SELECT name, country</code> Enter <code>FROM customers;</code> Enter."],learnHtml:"A statement ends with a semicolon, not with the Enter key. Until then psql collects your lines and shows the prompt <code>harbour-&gt;</code>. Long queries are easier to read when every part has its own line.",answer:{cmds:["SELECT name, country","FROM customers;"]},titleHtml:"Write one statement over several lines: the <code>name</code> and <code>country</code> of all customers"},{id:"err",title:"Run `SELECT nam FROM ships;`. Which column does the server suggest?",type:"answer_submitted",prompt:"Column",accept:["ships.name","name"],see:{t:"Reading an error",id:"s-reading-an-error"},near:[{k:"ans",v:"nam",html:"That is the wrong name. The hint in the last line shows the right one."},{k:"ans",v:"hint",html:"Not the word, the column that stands in the hint."}],hints:["Type the statement with the mistake exactly as it stands there, and read all lines.","The last line starts with <code>HINT</code>.","The hint says: Perhaps you meant to reference the column &quot;<strong>ships.name</strong>&quot;."],learnHtml:"You will see many errors, and most of them tell you what to do. The mark <code>^</code> shows the place, and <code>HINT</code> is a guess by the server. Read from the top to the bottom before you change something.",answer:{v:"ships.name"},titleHtml:"Run <code>SELECT nam FROM ships;</code>. Which column does the server suggest?"},{id:"wide",title:"Show customer rows in the expanded view, one line per column",type:"simulated_state",condition:"wideLike(/customers/i)",see:{t:"Too wide for the screen",id:"s-too-wide-for-the-screen"},near:[{k:"if",cond:"metaLike(/^\\\\x/)",html:"The view is on. Now read some rows of <code>customers</code>."}],hints:["psql has a one-letter command for this view.","Switch it on with <code>\\x</code>, then ask for a few customers.","<code>\\x</code>, then <code>SELECT * FROM customers LIMIT 2;</code>. Or in one step: <code>SELECT * FROM customers LIMIT 2 \\gx</code>."],learnHtml:"Wide tables wrap and become hard to read. In the <strong>expanded</strong> view, every row is a block with one line per column. It is made for rows with many columns, when you want to read a single one closely.",answer:{cmds:["\\x","SELECT * FROM customers LIMIT 2;","\\x"]},titleHtml:"Show customer rows in the expanded view, one line per column"},{id:"tw",title:"Open Tablewright, and open the table `customers` there",type:"simulated_state",condition:"tw.table == customers",see:{t:"The same in a window",id:"s-the-same-in-a-window"},near:[{k:"if",cond:"tw.connected",html:"You are connected. The table <code>customers</code> is in the tree on the left, under Tables. Click it twice."}],hints:["Close nothing. Open Tablewright from the desktop.","In the tree on the left, open Tables. Then double click a name.","Open Tablewright, and double click <strong>customers</strong> in the tree on the left."],learnHtml:"Tablewright is another client for the same server. On the left you see what psql showed with <code>\\dt</code> and <code>\\d</code>. A double click opens a table with its rows, its columns, its rules and its definition.",answer:{steps:["Open Tablewright, and double click <strong>customers</strong> in the tree on the left."]},titleHtml:"Open Tablewright, and open the table <code>customers</code> there"},{id:"twq",title:"Run a query in Tablewright: the name and the capacity of all ships",type:"simulated_state",condition:"inLike(tablewright, /ships/i) && result(SELECT name, capacity FROM ships)",see:{t:"The same in a window",id:"s-the-same-in-a-window"},near:[{k:"if",cond:"inLike(tablewright, /ships/i)",html:"That query ran. The task wants exactly two columns: <code>name</code> and <code>capacity</code>."},{k:"if",cond:"tw.table",html:"The rows of a table are not the editor. Press <strong>New query</strong> and write the statement yourself."}],hints:["You need a query tab. There is one already, or press <strong>New query</strong>.","Write a SELECT with two columns, <code>name</code> and <code>capacity</code>, from <code>ships</code>.","<code>SELECT name, capacity FROM ships;</code> in the editor, then press <strong>Run</strong>."],learnHtml:"The SQL is the same, only the window around it is different. The statement goes into the editor, <strong>Run</strong> sends it, and the grid below shows the rows. A click on a head sorts the rows in the window, without a new question to the server.",answer:{steps:["<code>SELECT name, capacity FROM ships;</code> in the editor, then press <strong>Run</strong>."]},titleHtml:"Run a query in Tablewright: the name and the capacity of all ships"}],flags:[],quiz:[{id:"q1",prompt:"What is a row?",options:["A kind of password","One property that all things in the table have, such as a name","A file on the disk","One thing that the table describes, for example one ship"],correct:3,explanation:"Each row describes one thing. The columns are the properties that every row has.",promptHtml:"What is a row?",optionsHtml:["A kind of password","One property that all things in the table have, such as a name","A file on the disk","One thing that the table describes, for example one ship"],explHtml:"Each row describes one thing. The columns are the properties that every row has."},{id:"q2",prompt:"The prompt changed from `harbour=>` to `harbour->`. What does psql want?",options:["Nothing, the statement ran without an answer","Your password, because the session has expired","The rest of the statement, up to a semicolon"],correct:2,explanation:"The minus sign means: this is a continuation line. Finish with `;` or throw it away with Ctrl+C.",promptHtml:"The prompt changed from <code>harbour=&gt;</code> to <code>harbour-&gt;</code>. What does psql want?",optionsHtml:["Nothing, the statement ran without an answer","Your password, because the session has expired","The rest of the statement, up to a semicolon"],explHtml:"The minus sign means: this is a continuation line. Finish with <code>;</code> or throw it away with Ctrl+C."},{id:"q3",prompt:"Which of these is a command of the program psql, and not SQL?",options:["`SELECT * FROM ports;`","`\\dt`","`SELECT count(*) FROM ships;`"],correct:1,explanation:"Everything that starts with a backslash is for psql itself. It needs no semicolon. SQL goes to the server.",promptHtml:"Which of these is a command of the program psql, and not SQL?",optionsHtml:["<code>SELECT * FROM ports;</code>","<code>\\dt</code>","<code>SELECT count(*) FROM ships;</code>"],explHtml:"Everything that starts with a backslash is for psql itself. It needs no semicolon. SQL goes to the server."},{id:"q4",prompt:"Why is `SELECT *` on a table that you do not know a bad habit?",options:["It is not allowed for users without special rights","It works only once in each session","It may return far more than you need, private data too","It changes the data while it is reading them"],correct:2,explanation:"Count first, use LIMIT, and name the columns that you need. That is faster, and nobody's private data ends up on your screen by accident.",promptHtml:"Why is <code>SELECT *</code> on a table that you do not know a bad habit?",optionsHtml:["It is not allowed for users without special rights","It works only once in each session","It may return far more than you need, private data too","It changes the data while it is reading them"],explHtml:"Count first, use LIMIT, and name the columns that you need. That is faster, and nobody&#39;s private data ends up on your screen by accident."},{id:"q5",prompt:"Where does the program that stores the data run?",options:["In your browser window, next to the terminal","Inside psql, as long as the window is open","In the server process. psql is only a client"],correct:2,explanation:"PostgreSQL is a client and server system. Many clients can use one server at the same time, each with its own rights.",promptHtml:"Where does the program that stores the data run?",optionsHtml:["In your browser window, next to the terminal","Inside psql, as long as the window is open","In the server process. psql is only a client"],explHtml:"PostgreSQL is a client and server system. Many clients can use one server at the same time, each with its own rights."}],groups:[{title:"Say hello",checks:["conn","tabs","desc"]},{title:"Read rows",checks:["all","some","cnt","lim"]},{title:"When things go differently",checks:["multi","err","wide"]},{title:"In a window",checks:["tw","twq"]}],walk:`<ol>
<li>Type <code>psql harbour</code> in the terminal.</li>
<li><code>\\dt</code> lists the tables. Count them.</li>
<li><code>\\d ships</code> describes one. Look at the second column of the output.</li>
<li><code>SELECT * FROM ports;</code></li>
<li><code>SELECT name, kind FROM ships;</code></li>
<li><code>SELECT count(*) FROM shipments;</code></li>
<li><code>SELECT * FROM shipments LIMIT 5;</code></li>
<li>Type <code>SELECT name, country</code>, press Enter, then <code>FROM customers;</code>.</li>
<li>Run the statement with the typing mistake, and read the line <code>HINT</code>.</li>
<li><code>\\x</code>, then <code>SELECT * FROM customers LIMIT 2;</code>. Or end the query with <code>\\gx</code>.</li>
<li>Open Tablewright from the desktop, and double click <code>customers</code> in the tree.</li>
<li>Write <code>SELECT name, capacity FROM ships;</code> in the editor of a query tab, and press Run.</li>
</ol>
`,lessonHtml:`<p>A web shop, a bank, a hospital, a game: behind each of them is a <strong>database</strong>. It keeps facts in order, answers questions about them, and serves many people at the same time. For a security person it is the most interesting computer in the building, because that is where the valuable things are.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a table, a row and a column are</li>
<li>How to connect to a PostgreSQL server and look around</li>
<li>How to read rows with <code>SELECT</code></li>
<li>How to read an error message</li>
<li>How the same work looks in a graphical client</li>
</ul>
<h2 id="s-the-words">The words</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
<th>Here</th>
</tr>
</thead>
<tbody><tr>
<td><strong>database</strong></td>
<td>a collection of tables that belong together</td>
<td><code>harbour</code></td>
</tr>
<tr>
<td><strong>table</strong></td>
<td>a list of things of one kind</td>
<td><code>ships</code></td>
</tr>
<tr>
<td><strong>row</strong></td>
<td>one thing</td>
<td>the ship Osprey</td>
</tr>
<tr>
<td><strong>column</strong></td>
<td>one property that every row has</td>
<td><code>built</code></td>
</tr>
<tr>
<td><strong>type</strong></td>
<td>what may stand in a column</td>
<td><code>integer</code>, <code>text</code>, <code>date</code></td>
</tr>
<tr>
<td><strong>schema</strong></td>
<td>a folder for tables inside a database. The usual one is <code>public</code></td>
<td><code>public.ships</code></td>
</tr>
<tr>
<td><strong>query</strong></td>
<td>a question to the database</td>
<td><code>SELECT name FROM ships;</code></td>
</tr>
</tbody></table></div>
<p>A table looks like a sheet in a spreadsheet, with two big differences. Every column has a fixed <strong>type</strong>, so nobody can write &quot;about nine&quot; into a number. And the rows have <strong>no order</strong>: the database returns them in any order it likes, unless you ask for one.</p>
<p>A database of tables that refer to each other is called a <strong>relational database</strong>. PostgreSQL, MySQL, MariaDB, SQLite, Oracle Database and Microsoft SQL Server are all relational. The language for all of them is <strong>SQL</strong> (say &quot;S Q L&quot; or &quot;sequel&quot;). The basics are the same everywhere. The details differ, and this module uses PostgreSQL 16.</p>
<h2 id="s-client-and-server">Client and server</h2>
<p>The <strong>server</strong> is a program that owns the files with the data. Nobody else touches them. You use a <strong>client</strong>, a program that sends SQL to the server and shows the answer.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Client</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>psql</code></td>
<td>the text client of PostgreSQL. Works everywhere, also over SSH</td>
</tr>
<tr>
<td>Tablewright</td>
<td>a graphical client. The name is invented, but the parts are the same in the well-known tools: a tree of objects, an editor, a result grid</td>
</tr>
<tr>
<td>a web application</td>
<td>also a client. It sends SQL for its visitors</td>
</tr>
</tbody></table></div>
<p><code>psql harbour</code> connects to the database <code>harbour</code>, as the database user with the same name as your Linux account. The prompt tells you where you are:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Prompt</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>harbour=&gt;</code></td>
<td>ready for a new statement</td>
</tr>
<tr>
<td><code>harbour-&gt;</code></td>
<td>the statement goes on. A semicolon is missing</td>
</tr>
<tr>
<td><code>harbour&#39;&gt;</code></td>
<td>a quote was opened and not closed</td>
</tr>
<tr>
<td><code>harbour(&gt;</code></td>
<td>a bracket was opened and not closed</td>
</tr>
<tr>
<td><code>harbour=#</code></td>
<td>you are a <strong>superuser</strong>. Every mistake counts double</td>
</tr>
</tbody></table></div>
<p>Stuck? <strong>Ctrl+C</strong> throws the unfinished statement away. <code>\\q</code> leaves psql.</p>
<h2 id="s-looking-around">Looking around</h2>
<p>Commands that start with a backslash are for psql itself. They need no semicolon.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>\\l</code></td>
<td>the databases of the server</td>
</tr>
<tr>
<td><code>\\c name</code></td>
<td>connects to another database</td>
</tr>
<tr>
<td><code>\\dt</code></td>
<td>the tables</td>
</tr>
<tr>
<td><code>\\d ships</code></td>
<td>the columns of one table, and its rules</td>
</tr>
<tr>
<td><code>\\dn</code></td>
<td>the schemas</td>
</tr>
<tr>
<td><code>\\du</code></td>
<td>the users, called roles</td>
</tr>
<tr>
<td><code>\\conninfo</code></td>
<td>who and where you are</td>
</tr>
<tr>
<td><code>\\?</code></td>
<td>all backslash commands</td>
</tr>
<tr>
<td><code>\\h SELECT</code></td>
<td>the syntax of an SQL command</td>
</tr>
<tr>
<td><code>\\q</code></td>
<td>leave</td>
</tr>
</tbody></table></div>
<p>The Tab key completes the names of tables and columns.</p>
<h2 id="s-reading-rows">Reading rows</h2>
<pre><code class="language-sql">SELECT name, kind      -- which columns
FROM ships             -- which table
LIMIT 3;               -- how many rows at most
</code></pre>
<pre><code>  name  |   kind    
--------+-----------
 Osprey | container
 Heron  | container
 Gannet | bulk
(3 rows)
</code></pre>
<ul>
<li><code>SELECT *</code> means all columns. Good for a first look at a small table, a bad habit everywhere else.</li>
<li><code>SELECT count(*) FROM shipments;</code> counts the rows and returns one number.</li>
<li>The statement ends with a <strong>semicolon</strong>. You may break it over as many lines as you like.</li>
<li>Key words may be written small or big. <code>SELECT</code> in capitals is only a custom that makes long queries easier to read.</li>
<li><code>--</code> starts a comment.</li>
</ul>
<p><strong>Count first, then look.</strong> In a real database a table can have a billion rows. <code>count(*)</code> or <code>LIMIT 5</code> protects you from a screen full of numbers, and the server from a lot of work.</p>
<h2 id="s-too-wide-for-the-screen">Too wide for the screen</h2>
<p>A table with many columns wraps over several lines. Switch to the <strong>expanded</strong> view with <code>\\x</code>: each row becomes a small block with one line per column. <code>\\x</code> again switches back. For a single query, end it with <code>\\gx</code> instead of the semicolon.</p>
<h2 id="s-reading-an-error">Reading an error</h2>
<pre><code>harbour=&gt; SELECT nam FROM ships;
ERROR:  column &quot;nam&quot; does not exist
LINE 1: SELECT nam FROM ships;
               ^
HINT:  Perhaps you meant to reference the column &quot;ships.name&quot;.
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td><code>ERROR</code></td>
<td>what is wrong, in one sentence</td>
</tr>
<tr>
<td><code>LINE 1</code> and <code>^</code></td>
<td>the place where the server stopped understanding. The mistake is there or <strong>just before</strong></td>
</tr>
<tr>
<td><code>DETAIL</code></td>
<td>which value or row caused it</td>
</tr>
<tr>
<td><code>HINT</code></td>
<td>what may help</td>
</tr>
</tbody></table></div>
<p>An error is not dangerous. The statement did nothing, and you try again.</p>
<p>The same messages are useful to an attacker. A web page that prints them tells a stranger the names of your tables. You will see that in the lab about SQL injection.</p>
<h2 id="s-the-same-in-a-window">The same in a window</h2>
<p>Tablewright shows a tree on the left. A click on a small arrow opens a branch, a double click on a table shows its rows. The big field is the editor. <strong>Run</strong> or Ctrl+Enter sends the statement where the cursor is. The answer appears below, errors appear under Messages.</p>
<p>Use the client that fits. A window is nice for looking and for wide tables. The terminal is there on every server, and its commands can be written down, repeated and put into a script.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/tutorial-sql.html" target="_blank" rel="noopener noreferrer">PostgreSQL tutorial: the SQL language</a></li>
<li><a href="https://www.postgresql.org/docs/16/app-psql.html" target="_blank" rel="noopener noreferrer">psql, the full reference</a></li>
<li><a href="https://www.postgresql.org/docs/16/datatype.html" target="_blank" rel="noopener noreferrer">Data types in PostgreSQL</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"02-filtering",title:"Filtering rows",summary:"Find exactly the rows that you need. Compare numbers, texts and dates, combine conditions, and learn why NULL makes rows disappear without a word.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["sql","where",null,"like"],objectives:["Filter rows with WHERE","Combine conditions with AND and OR and brackets","Search in texts with LIKE","Handle missing values correctly"],standards:{nist:[],cwe:[]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","tablewright","guide"],open:["terminal"],banner:!1,notify:{title:"Questions from the sales team",body:"Simon: my list of customers is wrong somewhere, and nobody can tell me why rows are missing. Can you ask the database directly? It is called harbour.",icon:"report"},sql:{db:"harbour",sets:["core"]}},checks:[{id:"eq",title:"Open `harbour`. Show `name` and `capacity` of the ships of the kind `container`",type:"simulated_state",condition:"result(SELECT name, capacity FROM ships WHERE kind = 'container')",see:{t:"Comparing",id:"s-comparing"},near:[{k:"cmd",re:'=\\s*"container"',fl:"i",html:"Double quotes are for names of columns. A text needs single quotes: <code>&#39;container&#39;</code>."},{k:"cmd",re:"=\\s*'Container'",fl:"",html:"Big and small letters matter inside the quotes. The value is <code>container</code>."},{k:"cmd",re:"kind\\s*==",fl:"i",html:"SQL uses one equals sign for a comparison."}],hints:["Open the database first, as in the last lab. Then choose two columns, the table, and a condition.","The condition is <code>kind = &#39;container&#39;</code>, with single quotes.","<code>SELECT name, capacity FROM ships WHERE kind = &#39;container&#39;;</code>"],learnHtml:"<code>WHERE</code> comes after the table. The server checks every row and keeps the ones for which the condition is true. A text stands in single quotes, and it must be exactly the same, big and small letters included.",answer:{cmds:["psql harbour","SELECT name, capacity FROM ships WHERE kind = 'container';"]},titleHtml:"Open <code>harbour</code>. Show <code>name</code> and <code>capacity</code> of the ships of the kind <code>container</code>"},{id:"num",title:"Show `name` and `built` of the ships that were built before 2005",type:"simulated_state",condition:"result(SELECT name, built FROM ships WHERE built < 2005)",see:{t:"Comparing",id:"s-comparing"},near:[{k:"cmd",re:"built\\s*<=\\s*2005",fl:"i",html:"With <code>&lt;=</code> the year 2005 would count too. Here it makes no difference, but the question said before."},{k:"cmd",re:"built\\s*>\\s*2005",fl:"i",html:"That is the other half, the newer ships."}],hints:["The columns are <code>name</code> and <code>built</code>. The condition compares <code>built</code> with a number.","Smaller than is <code>&lt;</code>.","<code>SELECT name, built FROM ships WHERE built &lt; 2005;</code>"],learnHtml:"Numbers are compared with <code>&lt;</code> and <code>&gt;</code>, and stand without quotes. <code>built</code> is a year, stored as a whole number. Think about the edge: a ship from 2005 is not built <strong>before</strong> 2005.",answer:{cmds:["SELECT name, built FROM ships WHERE built < 2005;"]},titleHtml:"Show <code>name</code> and <code>built</code> of the ships that were built before 2005"},{id:"and",title:"Show the `name` of the customers in `United Kingdom` with a credit limit above 5000",type:"simulated_state",condition:"result(SELECT name FROM customers WHERE country = 'United Kingdom' AND credit_limit > 5000)",see:{t:"Combining conditions",id:"s-combining-conditions"},near:[{k:"cmd",re:"country\\s*=\\s*'(UK|England|Great Britain)'",fl:"i",html:"Look how the country is written in the table: <code>United Kingdom</code>."},{k:"cmd",re:"'5000'|5[.,]000\\b",fl:"",html:"Write the number without quotes and without a dot: <code>5000</code>."}],hints:["Two conditions, one word between them.","<code>country = &#39;United Kingdom&#39;</code> and <code>credit_limit &gt; 5000</code>. The question wants only the name.","<code>SELECT name FROM customers WHERE country = &#39;United Kingdom&#39; AND credit_limit &gt; 5000;</code>"],learnHtml:"<code>AND</code> keeps a row only if both sides are true. Each extra condition makes the list shorter. Write each side as a full comparison, with a column, an operator and a value.",answer:{cmds:["SELECT name FROM customers WHERE country = 'United Kingdom' AND credit_limit > 5000;"]},titleHtml:"Show the <code>name</code> of the customers in <code>United Kingdom</code> with a credit limit above 5000"},{id:"or",title:"Show the `ref` of all shipments from Hamburg (`DEHAM`) that carry `fish` or `wool`",type:"simulated_state",condition:"result(SELECT ref FROM shipments WHERE origin = 'DEHAM' AND (cargo = 'fish' OR cargo = 'wool'))",see:{t:"Combining conditions",id:"s-combining-conditions"},near:[{k:"cmd",re:"'fish'\\s+or\\s+cargo\\s*=\\s*'wool'\\s*;",fl:"i",html:"Look at the wool: it comes from everywhere. Put brackets around the two kinds of cargo."},{k:"cmd",re:"'fish'\\s+or\\s+'wool'",fl:"i",html:"Each side of <code>OR</code> must be a full comparison: <code>cargo = &#39;fish&#39; OR cargo = &#39;wool&#39;</code>. The list form is <code>cargo IN (&#39;fish&#39;, &#39;wool&#39;)</code>."}],hints:["There are three conditions. Two of them belong together.","Put brackets around the two kinds of cargo, or use a list with <code>IN</code>.","<code>SELECT ref FROM shipments WHERE origin = &#39;DEHAM&#39; AND (cargo = &#39;fish&#39; OR cargo = &#39;wool&#39;);</code>"],learnHtml:"<code>AND</code> is stronger than <code>OR</code>. Without brackets, the server first joins Hamburg and fish, and then adds <strong>all</strong> wool of the company. The result looks fine at a quick look, and is wrong. There are only two right rows.",answer:{cmds:["SELECT ref FROM shipments WHERE origin = 'DEHAM' AND (cargo = 'fish' OR cargo = 'wool');"]},titleHtml:"Show the <code>ref</code> of all shipments from Hamburg (<code>DEHAM</code>) that carry <code>fish</code> or <code>wool</code>"},{id:"inn",title:"Show `name` and `country` of the customers in Norway, Sweden and Denmark. Use a list",type:"simulated_state",condition:"result(SELECT name, country FROM customers WHERE country IN ('Norway', 'Sweden', 'Denmark')) && ranLike(/\\bin\\s*\\(/i)",see:{t:"Combining conditions",id:"s-combining-conditions"},near:[{k:"cmd",re:"or\\s+country",fl:"i",html:"The rows are right. Now do it with a list: <code>country IN (...)</code>."},{k:"cmd",re:"in\\s*\\(\\s*'[^']*,[^']*'\\s*\\)",fl:"i",html:"Every country needs its own quotes: <code>(&#39;Norway&#39;, &#39;Sweden&#39;)</code>."}],hints:["After <code>IN</code> comes a list in brackets, with commas.","Each country is a text, so each one has its own single quotes.","<code>SELECT name, country FROM customers WHERE country IN (&#39;Norway&#39;, &#39;Sweden&#39;, &#39;Denmark&#39;);</code>"],learnHtml:"<code>IN</code> compares one column with a whole list. It means the same as many <code>OR</code>, but it is shorter, and there are no brackets to forget.",answer:{cmds:["SELECT name, country FROM customers WHERE country IN ('Norway', 'Sweden', 'Denmark');"]},titleHtml:"Show <code>name</code> and <code>country</code> of the customers in Norway, Sweden and Denmark. Use a list"},{id:"date",title:"Show `ref` and `booked_on` of everything that was booked in October 2026",type:"simulated_state",condition:"result(SELECT ref, booked_on FROM shipments WHERE booked_on >= '2026-10-01' AND booked_on < '2026-11-01')",see:{t:"Dates",id:"s-dates"},near:[{k:"cmd",re:"[<>=]\\s*2026-1",fl:"",html:"Without quotes, <code>2026-10-01</code> is a calculation: 2026 minus 10 minus 1. Put it in single quotes."},{k:"cmd",re:"booked_on\\s*>=?\\s*'2026-10-01'\\s*;",fl:"i",html:"That has no end, so November is in it too. Add a second condition."},{k:"cmd",re:"like",fl:"i",html:"A date is not a text. Compare it with <code>&gt;=</code> and <code>&lt;</code>."}],hints:["Two conditions on <code>booked_on</code>: one for the start, one for the end.","The start is <code>&gt;= &#39;2026-10-01&#39;</code>. The end is the first day that no longer counts.","<code>SELECT ref, booked_on FROM shipments WHERE booked_on &gt;= &#39;2026-10-01&#39; AND booked_on &lt; &#39;2026-11-01&#39;;</code>"],learnHtml:"A month is a range with two ends. Take the first day, and stop <strong>before</strong> the first day of the next month. This works for every month, and also for columns with a time of day, such as the ones in logs.",answer:{cmds:["SELECT ref, booked_on FROM shipments WHERE booked_on >= '2026-10-01' AND booked_on < '2026-11-01';"]},titleHtml:"Show <code>ref</code> and <code>booked_on</code> of everything that was booked in October 2026"},{id:"like",title:"One customer has an email address that ends in `harbourline.lab`. What is the name?",type:"answer_submitted",prompt:"Name",accept:["Test Customer"],see:{t:"Searching in texts",id:"s-searching-in-texts"},near:[{k:"cmd",re:"\\*harbour",fl:"i",html:"The star is for file names. In SQL the sign is <code>%</code>."},{k:"cmd",re:"email\\s*=\\s*'%",fl:"i",html:"With <code>=</code> the percent sign is only a percent sign. Use <code>LIKE</code>."}],hints:["You know the end of the address, not the start.","The pattern is <code>&#39;%harbourline.lab&#39;</code>.","<code>SELECT name FROM customers WHERE email LIKE &#39;%harbourline.lab&#39;;</code> shows <strong>Test Customer</strong>."],learnHtml:"<code>LIKE</code> compares a text with a pattern. The sign <code>%</code> stands for any number of characters. Put it where you do not care what comes. A test account in real data is a classic find: somebody forgot it, and nobody watches it.",answer:{v:"Test Customer"},titleHtml:"One customer has an email address that ends in <code>harbourline.lab</code>. What is the name?"},{id:"ilike",title:"Show the `name` of every customer with the letters `co` in it, big or small",type:"simulated_state",condition:"result(SELECT name FROM customers WHERE name ILIKE '%co%')",see:{t:"Searching in texts",id:"s-searching-in-texts"},near:[{k:"cmd",re:"name\\s+like\\s+'%co%'",fl:"i",html:"That finds only small letters. Copper &amp; Sons is missing. Use <code>ILIKE</code>."},{k:"cmd",re:"ilike\\s+'co%'",fl:"i",html:"That finds names that <strong>start</strong> with co. Put a <code>%</code> in front as well."}],hints:["The letters can stand anywhere, so you need the sign on both sides.","The pattern is <code>&#39;%co%&#39;</code>. Use the word that does not care about big letters.","<code>SELECT name FROM customers WHERE name ILIKE &#39;%co%&#39;;</code>"],learnHtml:"<code>LIKE</code> is strict about big and small letters. <code>ILIKE</code> is not. A search for people should nearly always use it, because names are typed by people.",answer:{cmds:["SELECT name FROM customers WHERE name ILIKE '%co%';"]},titleHtml:"Show the <code>name</code> of every customer with the letters <code>co</code> in it, big or small"},{id:"quote",title:"Find the customer `O'Hara Wool`. Which `id` does it have?",type:"answer_submitted",prompt:"Number",accept:["10"],see:{t:"Comparing",id:"s-comparing"},near:[{k:"cmd",re:"'O'Hara",fl:"",html:"The text ends after the O. Write that quote twice: <code>&#39;O&#39;&#39;Hara Wool&#39;</code>. If the prompt is <code>harbour&#39;&gt;</code>, press Ctrl+C first."},{k:"cmd",re:"'O\\\\'",fl:"",html:"The backslash works in other languages. In SQL the quote is written twice."}],hints:["The name has a quote in the middle. How does the server know that the text is not over?","Write two single quotes in the middle of the name.","<code>SELECT id FROM customers WHERE name = &#39;O&#39;&#39;Hara Wool&#39;;</code> shows <strong>10</strong>."],learnHtml:"The quote ends a text. If the text itself has a quote, write it twice, and the server reads one. If you forget, the prompt changes to <code>harbour&#39;&gt;</code>, because the server thinks the text goes on. Ctrl+C gets you out.",answer:{v:"10"},titleHtml:"Find the customer <code>O&#39;Hara Wool</code>. Which <code>id</code> does it have?"},{id:"nul",title:"How many shipments have no ship in the table?",type:"answer_submitted",prompt:"Number",accept:["12","twelve"],see:{t:"NULL, the missing value",id:"s-null-the-missing-value"},near:[{k:"ans",v:"0",html:"<code>= NULL</code> always finds 0 rows. Write <code>IS NULL</code>."},{k:"cmd",re:"=\\s*null",fl:"i",html:"A comparison with NULL is never true. Write <code>IS NULL</code>."},{k:"ans",v:"138",html:"That is the number of shipments that have a ship."}],hints:["The column is <code>ship_id</code>. It is empty when no ship was entered.","Not <code>=</code>, but <code>IS</code>.","<code>SELECT count(*) FROM shipments WHERE ship_id IS NULL;</code> shows <strong>12</strong>."],learnHtml:"<strong>NULL</strong> means that there is no value. You cannot compare with it, because nobody knows what it is. <code>= NULL</code> is never true, so it finds nothing and does not even complain. The right words are <code>IS NULL</code>.",answer:{v:"12"},titleHtml:"How many shipments have no ship in the table?"},{id:"gone",title:"There are 9 ships and 2 of them are at home in `DEHAM`. `WHERE home_port <> 'DEHAM'` finds only 6. Which ship is missing?",type:"answer_submitted",prompt:"Ship",accept:["Merlin"],see:{t:"NULL, the missing value",id:"s-null-the-missing-value"},near:[{k:"ans",v:"Osprey",html:"Osprey is at home in Hamburg. Look for the ship without any home port."},{k:"ans",v:"Heron",html:"Heron is at home in Hamburg. Look for the ship without any home port."}],hints:["Show the name and the home port of all ships, without a condition.","One of them has an empty place in the column <code>home_port</code>.","<code>SELECT name FROM ships WHERE home_port IS NULL;</code> shows <strong>Merlin</strong>."],learnHtml:"Two ships from Hamburg and six from elsewhere make eight. There are nine. For one ship the server cannot say yes and cannot say no, because its value is missing. So both lists leave it out, silently.",answer:{v:"Merlin"},titleHtml:"There are 9 ships and 2 of them are at home in <code>DEHAM</code>. <code>WHERE home_port &lt;&gt; &#39;DEHAM&#39;</code> finds only 6. Which ship is missing?"},{id:"safe",title:"Show the `name` of all 7 ships that are not at home in `DEHAM`, the forgotten one too",type:"simulated_state",condition:"result(SELECT name FROM ships WHERE home_port IS DISTINCT FROM 'DEHAM')",see:{t:"NULL, the missing value",id:"s-null-the-missing-value"},near:[{k:"cmd",re:"<>\\s*'DEHAM'\\s*;|!=\\s*'DEHAM'\\s*;",fl:"i",html:"That still gives 6. Add the ship with the missing value."},{k:"cmd",re:"and\\s+home_port\\s+is\\s+null",fl:"i",html:"No row can be both. The word between the two conditions is <code>OR</code>."}],hints:["You need the six ships of before, or the one with no port.","<code>home_port &lt;&gt; &#39;DEHAM&#39; OR home_port IS NULL</code>","<code>SELECT name FROM ships WHERE home_port &lt;&gt; &#39;DEHAM&#39; OR home_port IS NULL;</code>"],learnHtml:"Say what should happen with the unknown ones. Either add them with <code>OR ... IS NULL</code>, or use <code>IS DISTINCT FROM</code>, which treats NULL like a normal value. In a security report this decides whether the accounts that nobody ever checked are on the list.",answer:{cmds:["SELECT name FROM ships WHERE home_port IS DISTINCT FROM 'DEHAM';"]},titleHtml:"Show the <code>name</code> of all 7 ships that are not at home in <code>DEHAM</code>, the forgotten one too"},{id:"not",title:"Show the `name` of the customers that are not active",type:"simulated_state",condition:"result(SELECT name FROM customers WHERE NOT active)",see:{t:"Combining conditions",id:"s-combining-conditions"},near:[{k:"cmd",re:"active\\s*=\\s*0",fl:"i",html:"PostgreSQL does not mix numbers and booleans. Write <code>NOT active</code>, or <code>active = false</code>."}],hints:["The column <code>active</code> is true or false.","Put one word in front of the column.","<code>SELECT name FROM customers WHERE NOT active;</code>"],learnHtml:"A boolean column is a yes or a no by itself, so it needs no comparison. <code>NOT</code> turns it around. psql prints <code>t</code> for true and <code>f</code> for false.",answer:{cmds:["SELECT name FROM customers WHERE NOT active;"]},titleHtml:"Show the <code>name</code> of the customers that are not active"}],flags:[],quiz:[{id:"q1",prompt:"What does `WHERE email = NULL` find?",options:["All rows without an email","Nothing at all, never","All rows with the text NULL"],correct:1,explanation:"A comparison with NULL is never true, not even NULL with NULL. Write `email IS NULL`.",promptHtml:"What does <code>WHERE email = NULL</code> find?",optionsHtml:["All rows without an email","Nothing at all, never","All rows with the text NULL"],explHtml:"A comparison with NULL is never true, not even NULL with NULL. Write <code>email IS NULL</code>."},{id:"q2",prompt:"How does PostgreSQL read `a AND b OR c`?",options:["a AND (b OR c)","(a AND b) OR c","It refuses it"],correct:1,explanation:"AND binds more strongly than OR. When both are in one condition, write the brackets, also for the next person who reads it.",promptHtml:"How does PostgreSQL read <code>a AND b OR c</code>?",optionsHtml:["a AND (b OR c)","(a AND b) OR c","It refuses it"],explHtml:"AND binds more strongly than OR. When both are in one condition, write the brackets, also for the next person who reads it."},{id:"q3",prompt:"What does the `_` in `LIKE 'HB-26-00_1'` stand for?",options:["A space between two parts of a text","Exactly one character, whichever it is","Any number of characters, also none at all"],correct:1,explanation:"`%` stands for any number of characters, also none. `_` stands for exactly one.",promptHtml:"What does the <code>_</code> in <code>LIKE &#39;HB-26-00_1&#39;</code> stand for?",optionsHtml:["A space between two parts of a text","Exactly one character, whichever it is","Any number of characters, also none at all"],explHtml:"<code>%</code> stands for any number of characters, also none. <code>_</code> stands for exactly one."},{id:"q4",prompt:"Why is `booked_on >= '2026-10-01' AND booked_on < '2026-11-01'` a good way to ask for October?",options:["It still works when the column has a time of day","It is faster, because the server sorts the dates first","BETWEEN does not work with columns of the type date"],correct:0,explanation:"With a time, the end `2026-10-31` means midnight at the start of that day, and almost the whole last day would be lost.",promptHtml:"Why is <code>booked_on &gt;= &#39;2026-10-01&#39; AND booked_on &lt; &#39;2026-11-01&#39;</code> a good way to ask for October?",optionsHtml:["It still works when the column has a time of day","It is faster, because the server sorts the dates first","BETWEEN does not work with columns of the type date"],explHtml:"With a time, the end <code>2026-10-31</code> means midnight at the start of that day, and almost the whole last day would be lost."},{id:"q5",prompt:'What is `"DEHAM"` in double quotes?',options:["A comment that the server skips","The same as 'DEHAM' in single quotes","A text that is compared letter by letter","The name of a column or a table"],correct:3,explanation:'Single quotes are for texts, double quotes for names. `WHERE origin = "DEHAM"` looks for a column called DEHAM and fails.',promptHtml:"What is <code>&quot;DEHAM&quot;</code> in double quotes?",optionsHtml:["A comment that the server skips","The same as &#39;DEHAM&#39; in single quotes","A text that is compared letter by letter","The name of a column or a table"],explHtml:"Single quotes are for texts, double quotes for names. <code>WHERE origin = &quot;DEHAM&quot;</code> looks for a column called DEHAM and fails."}],groups:[{title:"One condition",checks:["eq","num","and","or"]},{title:"Lists, dates and patterns",checks:["inn","date","like","ilike","quote"]},{title:"The missing value",checks:["nul","gone","safe","not"]}],walk:`<ol>
<li><code>psql harbour</code>, then <code>SELECT name, capacity FROM ships WHERE kind = &#39;container&#39;;</code></li>
<li><code>SELECT name, built FROM ships WHERE built &lt; 2005;</code></li>
<li>Two conditions with <code>AND</code> between them.</li>
<li>Put the two kinds of cargo in brackets, or use <code>IN</code>.</li>
<li><code>WHERE country IN (&#39;Norway&#39;, &#39;Sweden&#39;, &#39;Denmark&#39;)</code></li>
<li>A start that is included, and an end that is not.</li>
<li><code>WHERE email LIKE &#39;%harbourline.lab&#39;</code></li>
<li><code>WHERE name ILIKE &#39;%co%&#39;</code></li>
<li>Write the quote inside the name twice.</li>
<li><code>SELECT count(*) FROM shipments WHERE ship_id IS NULL;</code></li>
<li>Look at <code>home_port</code> of all ships. One place is empty.</li>
<li><code>WHERE home_port &lt;&gt; &#39;DEHAM&#39; OR home_port IS NULL</code>, or <code>IS DISTINCT FROM</code>.</li>
<li><code>WHERE NOT active</code></li>
</ol>
`,lessonHtml:`<p>A database is only useful when it gives you the few rows that you need and leaves the rest alone. That is the job of <code>WHERE</code>. It is also the place where most wrong reports come from, and where attackers put their hands first.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to compare numbers, texts and dates</li>
<li>How to combine conditions without a surprise</li>
<li>How to search inside texts</li>
<li>What <code>NULL</code> is, and why it swallows rows</li>
</ul>
<h2 id="s-comparing">Comparing</h2>
<pre><code class="language-sql">SELECT name, capacity
FROM ships
WHERE kind = &#39;container&#39;;
</code></pre>
<p>The server looks at each row, and keeps it only if the condition is <strong>true</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Operator</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>=</code></td>
<td>equal. One sign, not two</td>
</tr>
<tr>
<td><code>&lt;&gt;</code> or <code>!=</code></td>
<td>not equal</td>
</tr>
<tr>
<td><code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code></td>
<td>smaller, larger</td>
</tr>
<tr>
<td><code>BETWEEN 5 AND 9</code></td>
<td>from 5 to 9, both ends included</td>
</tr>
<tr>
<td><code>IN (&#39;a&#39;, &#39;b&#39;)</code></td>
<td>one of a list</td>
</tr>
<tr>
<td><code>LIKE &#39;pattern&#39;</code></td>
<td>fits a pattern</td>
</tr>
<tr>
<td><code>IS NULL</code></td>
<td>has no value</td>
</tr>
</tbody></table></div>
<p><strong>Quotes matter.</strong> Texts and dates stand in <strong>single</strong> quotes: <code>&#39;container&#39;</code>, <code>&#39;2026-10-01&#39;</code>. Numbers stand alone. <strong>Double</strong> quotes mean the name of a column or a table, so <code>WHERE kind = &quot;container&quot;</code> is an error: <em>column &quot;container&quot; does not exist</em>.</p>
<p>Big and small letters matter inside the quotes. <code>&#39;Container&#39;</code> finds nothing here.</p>
<p>A single quote inside a text is written <strong>twice</strong>: <code>&#39;O&#39;&#39;Hara Wool&#39;</code>. That is not two quotes in the text, it is one. Remember this detail. When a program forgets it, a name can become a command. The lab on SQL injection starts exactly here.</p>
<h2 id="s-combining-conditions">Combining conditions</h2>
<p><code>AND</code> needs both sides, <code>OR</code> needs at least one, <code>NOT</code> turns it around.</p>
<p><code>AND</code> binds more strongly than <code>OR</code>, like times binds more strongly than plus. So these two are different questions:</p>
<pre><code class="language-sql">WHERE origin = &#39;DEHAM&#39; AND cargo = &#39;fish&#39; OR cargo = &#39;wool&#39;
WHERE origin = &#39;DEHAM&#39; AND (cargo = &#39;fish&#39; OR cargo = &#39;wool&#39;)
</code></pre>
<p>The first one finds the fish from Hamburg, <strong>plus all wool from anywhere</strong>. The second one is what people usually mean. When you mix <code>AND</code> and <code>OR</code>, write the brackets.</p>
<p>For a list of values, <code>IN</code> is shorter and has no such trap:</p>
<pre><code class="language-sql">WHERE origin = &#39;DEHAM&#39; AND cargo IN (&#39;fish&#39;, &#39;wool&#39;)
</code></pre>
<p>A column of the type <code>boolean</code> is already true or false, so it can stand alone: <code>WHERE active</code>, <code>WHERE NOT active</code>.</p>
<h2 id="s-dates">Dates</h2>
<p>Write dates as <strong>year-month-day</strong>. That form means the same everywhere in the world.</p>
<p>For a month or a day, use a start that is included and an end that is <strong>not</strong> included:</p>
<pre><code class="language-sql">WHERE booked_on &gt;= &#39;2026-10-01&#39; AND booked_on &lt; &#39;2026-11-01&#39;
</code></pre>
<p>You do not need to know how many days the month has. And it stays right when the column also has a time. <code>BETWEEN &#39;2026-10-01&#39; AND &#39;2026-10-31&#39;</code> is fine for a pure date, but with a time it stops at midnight, at the <strong>start</strong> of the 31st. In log files that means a whole day is missing.</p>
<h2 id="s-searching-in-texts">Searching in texts</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Finds</th>
</tr>
</thead>
<tbody><tr>
<td><code>LIKE &#39;A%&#39;</code></td>
<td>everything that starts with a big A</td>
</tr>
<tr>
<td><code>LIKE &#39;%.example&#39;</code></td>
<td>everything that ends in .example</td>
</tr>
<tr>
<td><code>LIKE &#39;%port%&#39;</code></td>
<td>everything with port in it</td>
</tr>
<tr>
<td><code>LIKE &#39;HB-26-00_1&#39;</code></td>
<td>one unknown character in that place</td>
</tr>
<tr>
<td><code>ILIKE &#39;%port%&#39;</code></td>
<td>the same as LIKE, but big and small letters are equal</td>
</tr>
</tbody></table></div>
<p><code>%</code> stands for any number of characters, also for none. <code>_</code> stands for exactly one. <code>ILIKE</code> belongs to PostgreSQL. Elsewhere people write <code>lower(name) LIKE &#39;%port%&#39;</code>.</p>
<h2 id="s-null-the-missing-value">NULL, the missing value</h2>
<p><strong>NULL</strong> means: there is no value, or nobody knows it. It is not zero, and it is not an empty text. psql shows an empty place for it.</p>
<p>The server cannot say whether an unknown value is equal to something. So the answer of a comparison with NULL is not yes and not no, it is <strong>unknown</strong>. And <code>WHERE</code> keeps only rows with a clear yes.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Condition</th>
<th>Row with <code>home_port</code> NULL</th>
</tr>
</thead>
<tbody><tr>
<td><code>home_port = &#39;DEHAM&#39;</code></td>
<td>unknown, not shown</td>
</tr>
<tr>
<td><code>home_port &lt;&gt; &#39;DEHAM&#39;</code></td>
<td>unknown, <strong>also not shown</strong></td>
</tr>
<tr>
<td><code>home_port = NULL</code></td>
<td>unknown, not shown. Never write this</td>
</tr>
<tr>
<td><code>home_port IS NULL</code></td>
<td>true, shown</td>
</tr>
<tr>
<td><code>home_port IS NOT NULL</code></td>
<td>false</td>
</tr>
<tr>
<td><code>home_port IS DISTINCT FROM &#39;DEHAM&#39;</code></td>
<td>true, shown</td>
</tr>
</tbody></table></div>
<p>This is a quiet mistake. A rule such as &quot;show all accounts where the last review is not from this year&quot; forgets exactly the accounts that were <strong>never</strong> reviewed. Those were the ones you wanted.</p>
<p>Whenever you write <code>&lt;&gt;</code> or <code>NOT IN</code>, ask yourself: can this column be empty? <code>\\d ships</code> tells you. A column with <code>not null</code> cannot.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/functions-comparison.html" target="_blank" rel="noopener noreferrer">Comparison functions and operators</a></li>
<li><a href="https://www.postgresql.org/docs/16/functions-matching.html" target="_blank" rel="noopener noreferrer">Pattern matching</a></li>
<li><a href="https://www.postgresql.org/docs/16/sql-syntax-lexical.html#SQL-PRECEDENCE" target="_blank" rel="noopener noreferrer">Order of operators</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"03-sorting",title:"Sorting and shaping results",summary:"Turn raw rows into an answer. Sort them, take the top ones, remove duplicates, calculate new columns, and hand the result over as a file.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["sql","order-by","limit","functions","csv"],objectives:["Sort rows and take the first ones","Remove duplicates","Calculate and name new columns","Use text and date functions","Export a result as CSV"],standards:{nist:[],cwe:[]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","tablewright","files","guide"],open:["terminal"],banner:!1,notify:{title:"A list for the board meeting",body:"From Mary: I need a few lists by noon, sorted and readable please. The staff table is in harbour as well now.",icon:"report"},sql:{db:"harbour",sets:["core","staff"]}},checks:[{id:"ord",title:"Show `name` and `built` of all ships, the oldest first",type:"simulated_state",condition:"result(SELECT name, built FROM ships ORDER BY built)",see:{t:"Sorting",id:"s-sorting"},near:[{k:"cmd",re:"order by built desc",fl:"i",html:"That is the newest first. Leave <code>DESC</code> away."},{k:"cmd",re:"sort by",fl:"i",html:"The words are <code>ORDER BY</code>."}],hints:["The last part of the statement says what to sort by.","<code>ORDER BY built</code> goes after the table.","<code>SELECT name, built FROM ships ORDER BY built;</code>"],learnHtml:"A table has no order of its own. If the order matters, you must ask for it with <code>ORDER BY</code> and a column. The smallest value comes first, and for a year that is the oldest.",answer:{cmds:["psql harbour","SELECT name, built FROM ships ORDER BY built;"]},titleHtml:"Show <code>name</code> and <code>built</code> of all ships, the oldest first"},{id:"top",title:"Show `ref` and `price` of the 3 most expensive shipments, the highest price first",type:"simulated_state",condition:"result(SELECT ref, price FROM shipments ORDER BY price DESC LIMIT 3)",see:{t:"The first rows",id:"s-the-first-rows"},near:[{k:"cmd",re:"limit\\s+3\\s+order",fl:"i",html:"The limit is the very last part. First <code>ORDER BY</code>, then <code>LIMIT</code>."},{k:"cmd",re:"order by price\\s+limit",fl:"i",html:"Those are the cheapest. Add <code>DESC</code> after the column."}],hints:["You need two things: a sort from high to low, and a limit.","Downwards is <code>DESC</code>, and it stands right after the column.","<code>SELECT ref, price FROM shipments ORDER BY price DESC LIMIT 3;</code>"],learnHtml:"Sort downwards and stop after a few rows: that is every top list in the world. The largest files, the accounts with most failed logins, the biggest transfers. <code>LIMIT</code> always works after the sort.",answer:{cmds:["SELECT ref, price FROM shipments ORDER BY price DESC LIMIT 3;"]},titleHtml:"Show <code>ref</code> and <code>price</code> of the 3 most expensive shipments, the highest price first"},{id:"two",title:"Show `team` and `last_name` of the staff, sorted by team, and by last name inside each team",type:"simulated_state",condition:"result(SELECT team, last_name FROM staff ORDER BY team, last_name)",see:{t:"Sorting",id:"s-sorting"},near:[{k:"cmd",re:"order by last_name,\\s*team",fl:"i",html:"The order of the two is the wrong way round. The team comes first."},{k:"cmd",re:"order by team\\s*;",fl:"i",html:"Good start. Inside a team the names are still mixed. Add the second column."}],hints:["Name both columns after <code>ORDER BY</code>, with a comma.","The first column is the one that matters most.","<code>SELECT team, last_name FROM staff ORDER BY team, last_name;</code>"],learnHtml:"With two columns after <code>ORDER BY</code>, the second one breaks a tie in the first one. All people of one team stand together, and inside the team they are in the order of the alphabet.",answer:{cmds:["SELECT team, last_name FROM staff ORDER BY team, last_name;"]},titleHtml:"Show <code>team</code> and <code>last_name</code> of the staff, sorted by team, and by last name inside each team"},{id:"last",title:"Show `ref` and `delivered_on` of the 5 latest deliveries, the newest first",type:"simulated_state",condition:"result(SELECT ref, delivered_on FROM shipments WHERE delivered_on IS NOT NULL ORDER BY delivered_on DESC LIMIT 5)",see:{t:"Sorting",id:"s-sorting"},near:[{k:"cmd",re:"order by delivered_on desc\\s+limit",fl:"i",html:"The dates are empty, because NULL comes first here. Add <code>NULLS LAST</code> after <code>DESC</code>."},{k:"cmd",re:"order by booked_on",fl:"i",html:"The question is about the day of the delivery: <code>delivered_on</code>."}],hints:["Try the simple way first, and look at the dates that you get.","The first rows have no date at all. Add a condition, or say where the empty ones go.","<code>SELECT ref, delivered_on FROM shipments WHERE delivered_on IS NOT NULL ORDER BY delivered_on DESC LIMIT 5;</code>"],learnHtml:"PostgreSQL treats a missing value as the largest one. Sorted downwards, the shipments that never arrived stand on top. That surprises everybody once. Filter them out, or send them to the end with <code>NULLS LAST</code>.",answer:{cmds:["SELECT ref, delivered_on FROM shipments ORDER BY delivered_on DESC NULLS LAST LIMIT 5;"]},titleHtml:"Show <code>ref</code> and <code>delivered_on</code> of the 5 latest deliveries, the newest first"},{id:"page",title:"Show `id` and `name` of customers 6 to 10, the second page of a list with 5 on each page, sorted by `id`",type:"simulated_state",condition:"result(SELECT id, name FROM customers ORDER BY id LIMIT 5 OFFSET 5) && ranLike(/offset|fetch/i)",see:{t:"The first rows",id:"s-the-first-rows"},near:[{k:"cmd",re:"offset\\s+6",fl:"i",html:"<code>OFFSET</code> is the number of rows to skip, not the first row to show. Skip 5."},{k:"cmd",re:"id\\s+(between|>|>=)",fl:"i",html:"That works as long as no number is missing. Do it with <code>LIMIT</code> and <code>OFFSET</code>, as a page would."}],hints:["The first page has 5 rows. How many do you jump over to see the second one?","<code>LIMIT 5</code> and <code>OFFSET 5</code>.","<code>SELECT id, name FROM customers ORDER BY id LIMIT 5 OFFSET 5;</code>"],learnHtml:"<code>OFFSET</code> jumps over rows before <code>LIMIT</code> starts to count. That is how a web page shows page 2. It only works together with a sort, or else the pages could overlap.",answer:{cmds:["SELECT id, name FROM customers ORDER BY id LIMIT 5 OFFSET 5;"]},titleHtml:"Show <code>id</code> and <code>name</code> of customers 6 to 10, the second page of a list with 5 on each page, sorted by <code>id</code>"},{id:"dist",title:"How many different kinds of `cargo` do the shipments carry?",type:"answer_submitted",prompt:"Number",accept:["15","fifteen"],see:{t:"Removing duplicates",id:"s-removing-duplicates"},near:[{k:"ans",v:"150",html:"That is the number of shipments. How many <strong>different</strong> cargoes are there?"},{k:"cmd",re:"distinct count",fl:"i",html:"The word goes inside the brackets: <code>count(DISTINCT cargo)</code>."}],hints:["<code>count(*)</code> counts rows. You want to count different values.","Put <code>DISTINCT</code> and the column between the brackets.","<code>SELECT count(DISTINCT cargo) FROM shipments;</code> shows <strong>15</strong>."],learnHtml:"<code>DISTINCT</code> keeps each value once. Inside <code>count( )</code> it counts how many different values there are. It is the quickest way to learn what a column can contain, and to find a value that should not be there.",answer:{v:"15"},titleHtml:"How many different kinds of <code>cargo</code> do the shipments carry?"},{id:"calc",title:"Which shipment costs the most per kilogram? Divide `price` by `weight_kg`",type:"answer_submitted",prompt:"Reference",accept:["HB-26-0056"],see:{t:"New columns",id:"s-new-columns"},near:[{k:"ans",v:"HB-26-0079",html:"That one has the highest price. The question is about the price for each kilogram."},{k:"cmd",re:"weight_kg\\s*\\/\\s*price",fl:"i",html:"That is kilograms per coin. Turn the division around."}],hints:["Sort by the result of a division.","<code>ORDER BY price / weight_kg DESC LIMIT 1</code>","<code>SELECT ref, price / weight_kg AS per_kg FROM shipments ORDER BY per_kg DESC LIMIT 1;</code> shows <strong>HB-26-0056</strong>."],learnHtml:"You can calculate with columns, and you can sort by the result, even if you do not show it. <code>price</code> is a <code>numeric</code> with cents, so the division keeps its places. Two whole numbers would lose them.",answer:{v:"HB-26-0056"},titleHtml:"Which shipment costs the most per kilogram? Divide <code>price</code> by <code>weight_kg</code>"},{id:"alias",title:"Show the full name of the staff as one column called `name`, first name first, with a space between",type:"simulated_state",condition:"resultCols(SELECT first_name || ' ' || last_name AS name FROM staff)",see:{t:"New columns",id:"s-new-columns"},near:[{k:"cmd",re:"first_name\\s*\\|\\|\\s*last_name",fl:"i",html:"The names stick together. Put a text with one space between them: <code>&#39; &#39;</code>."},{k:"cmd",re:"first_name\\s*\\+",fl:"i",html:"<code>+</code> is for numbers. Texts are joined with <code>||</code>."},{k:"cmd",re:"as\\s+'name'",fl:"i",html:"After <code>AS</code> comes a name, not a text. Leave the quotes away."}],hints:["Three parts: the first name, a space, the last name.","<code>first_name || &#39; &#39; || last_name</code>, and then <code>AS name</code>.","<code>SELECT first_name || &#39; &#39; || last_name AS name FROM staff;</code>"],learnHtml:"Two bars join texts. The space between the names is a text of its own, in quotes. With <code>AS</code> you give the new column a name. Programs that read your result look for that name.",answer:{cmds:["SELECT first_name || ' ' || last_name AS name FROM staff;"]},titleHtml:"Show the full name of the staff as one column called <code>name</code>, first name first, with a space between"},{id:"mail",title:"Show the email addresses as a column `email`: the first name in small letters, then `@harbourline.lab`",type:"simulated_state",condition:"resultCols(SELECT lower(first_name) || '@harbourline.lab' AS email FROM staff)",see:{t:"Useful functions",id:"s-useful-functions"},near:[{k:"cmd",re:"lower\\([^)]*harbourline",fl:"i",html:"That works too, but check the name of the column: it must be <code>email</code>."},{k:"cmd",re:"select\\s+first_name\\s*\\|\\|\\s*'@",fl:"i",html:"The first letter is still big. Put the name into <code>lower( )</code>."}],hints:["Change the first name first, then join the rest.","The function is <code>lower( )</code>, and the rest is a fixed text in quotes.","<code>SELECT lower(first_name) || &#39;@harbourline.lab&#39; AS email FROM staff;</code>"],learnHtml:"A function takes a value and returns a new one. <code>lower</code> makes small letters. Functions and <code>||</code> can be mixed as you like. Look at the result: a column that is built the same way for everybody is also easy to guess for a stranger.",answer:{cmds:["SELECT lower(first_name) || '@harbourline.lab' AS email FROM staff;"]},titleHtml:"Show the email addresses as a column <code>email</code>: the first name in small letters, then <code>@harbourline.lab</code>"},{id:"years",title:"Show the `first_name` of everybody who was hired more than 10 years ago. Calculate with today's date",type:"simulated_state",condition:"result(SELECT first_name FROM staff WHERE hired < current_date - interval '10 years') && ranLike(/current_date|now\\s*\\(|age\\s*\\(|current_timestamp/i)",see:{t:"Calculating with dates",id:"s-calculating-with-dates"},near:[{k:"cmd",re:"hired\\s*<\\s*'\\d{4}",fl:"i",html:"That is right only today. Calculate the date from <code>current_date</code>."},{k:"cmd",re:"hired\\s*>\\s*current_date",fl:"i",html:"That gives the newer colleagues. More than ten years ago means <strong>smaller</strong> than that date."}],hints:["What was the date ten years ago? Let the server work it out.","<code>current_date - interval &#39;10 years&#39;</code>","<code>SELECT first_name FROM staff WHERE hired &lt; current_date - interval &#39;10 years&#39;;</code>"],learnHtml:"Never write today&#39;s date into a query that somebody will run again. <code>current_date</code> is always right. An <code>interval</code> is a length of time, and you can take it away from a date.",answer:{cmds:["SELECT first_name FROM staff WHERE hired < current_date - interval '10 years';"]},titleHtml:"Show the <code>first_name</code> of everybody who was hired more than 10 years ago. Calculate with today&#39;s date"},{id:"case",title:"Show the `name` of each ship and a column `size`: `large` from a capacity of 15000 on, otherwise `small`",type:"simulated_state",condition:"resultCols(SELECT name, CASE WHEN capacity >= 15000 THEN 'large' ELSE 'small' END AS size FROM ships)",see:{t:"Deciding in a column",id:"s-deciding-in-a-column"},near:[{k:"cmd",re:"case when(?!.*\\bend\\b)",fl:"i",html:"<code>CASE</code> must be closed with <code>END</code>."},{k:"cmd",re:"capacity\\s*>\\s*15000",fl:"i",html:"From 15000 <strong>on</strong> means that 15000 counts as large: <code>&gt;=</code>."}],hints:["The parts are <code>CASE WHEN ... THEN ... ELSE ... END</code>.","The condition is <code>capacity &gt;= 15000</code>. The two results are texts, in quotes.","<code>SELECT name, CASE WHEN capacity &gt;= 15000 THEN &#39;large&#39; ELSE &#39;small&#39; END AS size FROM ships;</code>"],learnHtml:"<code>CASE</code> chooses a value for each row. The first condition that is true wins, and <code>ELSE</code> takes the rest. Close it with <code>END</code>, then give the column its name.",answer:{cmds:["SELECT name, CASE WHEN capacity >= 15000 THEN 'large' ELSE 'small' END AS size FROM ships;"]},titleHtml:"Show the <code>name</code> of each ship and a column <code>size</code>: <code>large</code> from a capacity of 15000 on, otherwise <code>small</code>"},{id:"csv",title:"Save `name` and `email` of all customers in the file `customers.csv` in your home folder, with a line of column names",type:"simulated_state",condition:"has(/home/learner/customers.csv, /^name,email\\r?\\n/) && has(/home/learner/customers.csv, /Viking Boats,sales@vikingboats\\.example/)",see:{t:"Into a file",id:"s-into-a-file"},near:[{k:"if",cond:"has(/home/learner/customers.csv, /^Northwind/)",html:"The file is there, but without the line of names. Add <code>HEADER</code> at the end."},{k:"if",cond:"exists(/home/learner/result.csv)",html:"Tablewright calls its file <code>result.csv</code>. Rename it in the terminal with <code>mv result.csv customers.csv</code>."},{k:"cmd",re:"^\\s*copy\\s",fl:"i",html:"Without the backslash the <strong>server</strong> writes the file, and you may not do that. Use <code>\\copy</code>, on one line."}],hints:["psql has a backslash command for copying. The query goes into brackets.","After the query comes <code>TO</code>, the name of the file in quotes, and <code>CSV HEADER</code>.","<code>\\copy (SELECT name, email FROM customers) TO &#39;customers.csv&#39; CSV HEADER</code>"],learnHtml:"<code>\\copy</code> runs a query and writes the rows into a file on your computer. <code>CSV</code> is the form with commas, <code>HEADER</code> adds the names of the columns. From this moment on, nobody but you protects that list of addresses.",answer:{cmds:["\\copy (SELECT name, email FROM customers) TO 'customers.csv' CSV HEADER"]},titleHtml:"Save <code>name</code> and <code>email</code> of all customers in the file <code>customers.csv</code> in your home folder, with a line of column names"}],flags:[],quiz:[{id:"q1",prompt:"You run the same SELECT without ORDER BY twice. What can you rely on?",options:["Nothing. The order may change at any time","The rows come sorted by id","The rows come in the order in which they were added"],correct:0,explanation:"Without ORDER BY the server returns the rows as it finds them. After an update, or with a new index, the order can be a different one.",promptHtml:"You run the same SELECT without ORDER BY twice. What can you rely on?",optionsHtml:["Nothing. The order may change at any time","The rows come sorted by id","The rows come in the order in which they were added"],explHtml:"Without ORDER BY the server returns the rows as it finds them. After an update, or with a new index, the order can be a different one."},{id:"q2",prompt:"What is `7 / 2` in PostgreSQL?",options:["3.5","3","4","An error"],correct:1,explanation:"Both numbers are whole, so the result is whole and the rest is cut off. `7 / 2.0` gives 3.5.",promptHtml:"What is <code>7 / 2</code> in PostgreSQL?",optionsHtml:["3.5","3","4","An error"],explHtml:"Both numbers are whole, so the result is whole and the rest is cut off. <code>7 / 2.0</code> gives 3.5."},{id:"q3",prompt:"Where do NULL values stand after `ORDER BY delivered_on DESC` in PostgreSQL?",options:["At the end","At the start","They are left out"],correct:1,explanation:"PostgreSQL treats NULL as larger than everything when it sorts. Add NULLS LAST, or filter them out.",promptHtml:"Where do NULL values stand after <code>ORDER BY delivered_on DESC</code> in PostgreSQL?",optionsHtml:["At the end","At the start","They are left out"],explHtml:"PostgreSQL treats NULL as larger than everything when it sorts. Add NULLS LAST, or filter them out."},{id:"q4",prompt:"Why does `SELECT price * 2 AS dbl FROM shipments WHERE dbl > 100` fail?",options:["AS is only allowed for tables, not for columns","WHERE runs first and does not know the new name","You cannot multiply a price, only a whole number"],correct:1,explanation:"The order of work is FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. Only ORDER BY can use the new name.",promptHtml:"Why does <code>SELECT price * 2 AS dbl FROM shipments WHERE dbl &gt; 100</code> fail?",optionsHtml:["AS is only allowed for tables, not for columns","WHERE runs first and does not know the new name","You cannot multiply a price, only a whole number"],explHtml:"The order of work is FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. Only ORDER BY can use the new name."}],groups:[{title:"In order",checks:["ord","top","two","last","page"]},{title:"New from old",checks:["dist","calc","alias","mail"]},{title:"For people",checks:["years","case","csv"]}],walk:`<ol>
<li><code>psql harbour</code>, then <code>SELECT name, built FROM ships ORDER BY built;</code></li>
<li>Sort by price downwards, and add a limit.</li>
<li>Two columns after <code>ORDER BY</code>, with a comma.</li>
<li>The empty dates come first with <code>DESC</code>. Leave them out.</li>
<li><code>LIMIT 5 OFFSET 5</code></li>
<li><code>SELECT count(DISTINCT cargo) FROM shipments;</code></li>
<li>Sort by <code>price / weight_kg</code>.</li>
<li><code>first_name || &#39; &#39; || last_name AS name</code></li>
<li><code>lower(first_name) || &#39;@harbourline.lab&#39; AS email</code></li>
<li><code>WHERE hired &lt; current_date - interval &#39;10 years&#39;</code></li>
<li><code>CASE WHEN capacity &gt;= 15000 THEN &#39;large&#39; ELSE &#39;small&#39; END AS size</code></li>
<li><code>\\copy (...) TO &#39;customers.csv&#39; CSV HEADER</code></li>
</ol>
`,lessonHtml:`<p>The right rows are only half of an answer. People want them in an order, without duplicates, with readable names, and often in a file that opens in a spreadsheet. All of that the database can do for you.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to sort, and how to take the first rows</li>
<li>How to remove duplicates</li>
<li>How to calculate new columns and give them a name</li>
<li>The most useful functions for texts and dates</li>
<li>How to write a result to a file</li>
</ul>
<h2 id="s-sorting">Sorting</h2>
<pre><code class="language-sql">SELECT name, built FROM ships ORDER BY built;         -- smallest first
SELECT name, built FROM ships ORDER BY built DESC;    -- largest first
SELECT team, last_name FROM staff ORDER BY team, last_name;
</code></pre>
<p><code>ORDER BY</code> stands near the end, after <code>WHERE</code>. <code>ASC</code> means upwards and is the default. <code>DESC</code> means downwards, and it belongs only to the column in front of it. With two columns, the second one decides when the first one is equal.</p>
<p><strong>Without <code>ORDER BY</code> there is no order.</strong> The rows may look sorted today, because they were added in that order. Tomorrow somebody changes one row, and it moves.</p>
<p><strong>NULL when sorting:</strong> PostgreSQL treats a missing value as larger than all others. With <code>DESC</code> the empty ones therefore come <strong>first</strong>. Say what you want: <code>ORDER BY delivered_on DESC NULLS LAST</code>, or leave them out with <code>WHERE delivered_on IS NOT NULL</code>.</p>
<h2 id="s-the-first-rows">The first rows</h2>
<pre><code class="language-sql">SELECT ref, price FROM shipments ORDER BY price DESC LIMIT 3;
SELECT id, name FROM customers ORDER BY id LIMIT 5 OFFSET 5;
</code></pre>
<p><code>LIMIT</code> after a sort gives you a top list. <code>OFFSET 5</code> jumps over the first five rows. Web pages show their lists page by page like that. Without <code>ORDER BY</code>, page 2 could show rows from page 1 again.</p>
<p>The official words in the SQL standard are <code>FETCH FIRST 3 ROWS ONLY</code>. Microsoft SQL Server writes <code>SELECT TOP 3</code>.</p>
<h2 id="s-removing-duplicates">Removing duplicates</h2>
<pre><code class="language-sql">SELECT DISTINCT kind FROM ships;
SELECT count(DISTINCT kind) FROM ships;
</code></pre>
<p><code>DISTINCT</code> looks at the whole row of the result. With two columns, it removes a row only when both values were there before.</p>
<h2 id="s-new-columns">New columns</h2>
<p>A <code>SELECT</code> can calculate. The result gets a new column, the table does not change.</p>
<pre><code class="language-sql">SELECT name, capacity / 1000 AS thousands FROM ships;
</code></pre>
<p><code>AS</code> gives the column a name, called an <strong>alias</strong>. Without it, psql writes <code>?column?</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>+</code> <code>-</code> <code>*</code> <code>/</code></td>
<td>as usual</td>
</tr>
<tr>
<td><code>%</code></td>
<td>the rest of a division</td>
</tr>
<tr>
<td><code>||</code></td>
<td>joins texts: <code>first_name || &#39; &#39; || last_name</code></td>
</tr>
</tbody></table></div>
<p><strong>Whole numbers stay whole.</strong> <code>7 / 2</code> is <code>3</code>, because both are integers. Write <code>7 / 2.0</code>, or <code>price / weight_kg</code> where one of them is a <code>numeric</code>. <code>round(x, 2)</code> rounds to two places.</p>
<p>If any part is NULL, the whole result is NULL. <code>coalesce(email, &#39;no address&#39;)</code> takes the first value that is not missing.</p>
<p>The server works in this order: <code>FROM</code>, <code>WHERE</code>, <code>SELECT</code>, <code>ORDER BY</code>, <code>LIMIT</code>. That is why <code>WHERE</code> does not know your new names, and <code>ORDER BY</code> does.</p>
<h2 id="s-useful-functions">Useful functions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Function</th>
<th>Example</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>lower</code>, <code>upper</code></td>
<td><code>upper(&#39;tea&#39;)</code></td>
<td><code>TEA</code></td>
</tr>
<tr>
<td><code>length</code></td>
<td><code>length(&#39;tea&#39;)</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td><code>left</code>, <code>right</code></td>
<td><code>left(&#39;Osprey&#39;, 2)</code></td>
<td><code>Os</code></td>
</tr>
<tr>
<td><code>trim</code></td>
<td><code>trim(&#39;  tea &#39;)</code></td>
<td><code>tea</code></td>
</tr>
<tr>
<td><code>replace</code></td>
<td><code>replace(&#39;a-b&#39;, &#39;-&#39;, &#39;&#39;)</code></td>
<td><code>ab</code></td>
</tr>
<tr>
<td><code>split_part</code></td>
<td><code>split_part(&#39;mary@x.lab&#39;, &#39;@&#39;, 2)</code></td>
<td><code>x.lab</code></td>
</tr>
<tr>
<td><code>round</code></td>
<td><code>round(2.567, 1)</code></td>
<td><code>2.6</code></td>
</tr>
<tr>
<td><code>coalesce</code></td>
<td><code>coalesce(NULL, &#39;none&#39;)</code></td>
<td><code>none</code></td>
</tr>
</tbody></table></div>
<h2 id="s-calculating-with-dates">Calculating with dates</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Expression</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>current_date</code></td>
<td>today</td>
</tr>
<tr>
<td><code>now()</code></td>
<td>date and time, to the microsecond</td>
</tr>
<tr>
<td><code>current_date - hired</code></td>
<td>number of days</td>
</tr>
<tr>
<td><code>current_date - interval &#39;10 years&#39;</code></td>
<td>ten years back</td>
</tr>
<tr>
<td><code>extract(year FROM hired)</code></td>
<td>the year as a number</td>
</tr>
<tr>
<td><code>date_trunc(&#39;month&#39;, booked_on)</code></td>
<td>the first of the month</td>
</tr>
<tr>
<td><code>to_char(hired, &#39;DD Mon YYYY&#39;)</code></td>
<td>as text, in the form you like</td>
</tr>
</tbody></table></div>
<p>&quot;Older than 90 days&quot; is one of the most used conditions in security: passwords, accounts without a login, certificates. Do not write a fixed date into such a query. Calculate from today, and it is right tomorrow as well.</p>
<h2 id="s-deciding-in-a-column">Deciding in a column</h2>
<pre><code class="language-sql">SELECT name,
       CASE WHEN built &lt; 2000 THEN &#39;old&#39;
            WHEN built &lt; 2015 THEN &#39;middle&#39;
            ELSE &#39;new&#39; END AS age
FROM ships;
</code></pre>
<p>The first <code>WHEN</code> that is true wins. <code>ELSE</code> is for the rest. Without <code>ELSE</code>, the rest becomes NULL.</p>
<h2 id="s-into-a-file">Into a file</h2>
<p><strong>CSV</strong> is a text file with commas between the values. Every spreadsheet can open it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Where</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>in psql</td>
<td><code>\\copy (SELECT name, email FROM customers) TO &#39;customers.csv&#39; CSV HEADER</code></td>
</tr>
<tr>
<td>in the shell</td>
<td><code>psql --csv -c &quot;SELECT name, email FROM customers&quot; harbour &gt; customers.csv</code></td>
</tr>
<tr>
<td>in Tablewright</td>
<td>the button <strong>Export CSV</strong></td>
</tr>
</tbody></table></div>
<p><code>\\copy</code> must stand on one line, and the file appears on <strong>your</strong> computer. The SQL command <code>COPY ... TO &#39;/path&#39;</code> without the backslash writes on the <strong>server</strong>, and only privileged users may do that.</p>
<p>An exported file has left the protection of the database. No roles, no log, and it may end up in a mail. Export only the columns that are needed, and delete the file when the work is done. Many data leaks were one forgotten CSV file.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/queries-order.html" target="_blank" rel="noopener noreferrer">Sorting rows</a></li>
<li><a href="https://www.postgresql.org/docs/16/functions-string.html" target="_blank" rel="noopener noreferrer">String functions</a></li>
<li><a href="https://www.postgresql.org/docs/16/functions-datetime.html" target="_blank" rel="noopener noreferrer">Date and time functions</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"04-joins",title:"Joining tables",summary:"The answer is nearly always spread over several tables. Put them together with joins, see which rows get lost on the way, and find the things that have no partner.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["sql","join","left-join","view"],objectives:["Connect two and three tables with JOIN","Tell an inner join from a left join","Find rows without a partner","Join a table with itself","Save a join as a view"],standards:{nist:[],cwe:[]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","tablewright","guide"],open:["terminal"],banner:!1,notify:{title:"Numbers do not tell me anything",body:"Tyler: your list says customer 4 and ship 2. Who is that? I need names. The diagram in Tablewright shows how the tables hang together.",icon:"report"},sql:{db:"harbour",sets:["core","staff"]}},checks:[{id:"dia",title:"Open the diagram of the tables in Tablewright. To how many different tables does `shipments` point?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Keys",id:"s-keys"},near:[{k:"ans",v:"4",html:"Four columns point somewhere, but <code>origin</code> and <code>destination</code> both point to <code>ports</code>."},{k:"ans",v:"1",html:"Look at the box <code>shipments</code>. It has four columns marked FK."}],hints:["Open Tablewright and press the button <strong>Diagram</strong> in the bar at the top.","Find the box <code>shipments</code>. Its columns with the letters FK have lines. Two of them end at the same table.","The four lines end at customers, ships and ports, so it is <strong>3</strong> tables."],learnHtml:"A <strong>foreign key</strong> is a column whose number points to a row in another table. The diagram draws each one as a line. It is the map for every join, so look at it before you write one.",answer:{v:"3"},titleHtml:"Open the diagram of the tables in Tablewright. To how many different tables does <code>shipments</code> point?"},{id:"inner",title:"Show the `ref` of every shipment with the `name` of its customer",type:"simulated_state",condition:"result(SELECT s.ref, c.name FROM shipments s JOIN customers c ON c.id = s.customer_id)",see:{t:"JOIN",id:"s-join"},near:[{k:"cmd",re:"on\\s+(s|shipments)\\.id\\s*=\\s*(c|customers)\\.id",fl:"i",html:"Those are two numbers that have nothing to do with each other. The shipment has a column <code>customer_id</code>."},{k:"cmd",re:"join\\s+customers\\s*(c)?\\s*;",fl:"i",html:"Without <code>ON</code> the server does not know which rows belong together."}],hints:["Start with <code>FROM shipments</code>, and add the second table with <code>JOIN</code>.","The two columns that belong together are <code>customers.id</code> and <code>shipments.customer_id</code>.","<code>SELECT s.ref, c.name FROM shipments s JOIN customers c ON c.id = s.customer_id;</code>"],learnHtml:"<code>JOIN</code> puts two rows next to each other when the condition after <code>ON</code> is true. Here it is: the id of the customer is the number that stands in the shipment. The table name in front of a column says where it comes from.",answer:{cmds:["psql harbour","SELECT s.ref, c.name FROM shipments s JOIN customers c ON c.id = s.customer_id;"]},titleHtml:"Show the <code>ref</code> of every shipment with the <code>name</code> of its customer"},{id:"amb",title:"Run `SELECT id FROM shipments JOIN customers ON customers.id = customer_id;`. The column `id` is... what?",type:"answer_submitted",prompt:"One word from the error",accept:["ambiguous"],see:{t:"JOIN",id:"s-join"},near:[{k:"ans",v:"error",html:"Look at the words after the name of the column in the first line."}],hints:["Type the statement exactly like that and read the first line of the answer.","The error says: column reference &quot;id&quot; is ...","The word is <strong>ambiguous</strong>. It means that there is more than one possible meaning."],learnHtml:"Both tables have a column with the name <code>id</code>. The server does not guess, it stops. You see this error whenever you forget the name of the table in a join.",answer:{v:"ambiguous"},titleHtml:"Run <code>SELECT id FROM shipments JOIN customers ON customers.id = customer_id;</code>. The column <code>id</code> is... what?"},{id:"where",title:"Show the `ref` of all shipments on the ship with the name `Osprey`",type:"simulated_state",condition:"result(SELECT s.ref FROM shipments s JOIN ships x ON x.id = s.ship_id WHERE x.name = 'Osprey')",see:{t:"JOIN",id:"s-join"},near:[{k:"cmd",re:"where\\s+(s\\.)?ship_id\\s*=\\s*1\\b",fl:"i",html:"Right rows, but you had to know the number. The point is to ask for the name, with a join."},{k:"cmd",re:"where\\s+name\\s*=\\s*osprey",fl:"i",html:"The name of the ship is a text: <code>&#39;Osprey&#39;</code>."}],hints:["Join <code>ships</code> this time. What links the two tables?","<code>JOIN ships x ON x.id = s.ship_id</code>, and then a condition on the name.","<code>SELECT s.ref FROM shipments s JOIN ships x ON x.id = s.ship_id WHERE x.name = &#39;Osprey&#39;;</code>"],learnHtml:"After the join, you can use the columns of both tables. So you can ask for the <strong>name</strong> of the ship, although a shipment knows only its number. Nobody has to look up the number first.",answer:{cmds:["SELECT s.ref FROM shipments s JOIN ships x ON x.id = s.ship_id WHERE x.name = 'Osprey';"]},titleHtml:"Show the <code>ref</code> of all shipments on the ship with the name <code>Osprey</code>"},{id:"three",title:"For everything that is `at sea`: show `ref`, the name of the customer and the name of the ship",type:"simulated_state",condition:"result(SELECT s.ref, c.name, x.name FROM shipments s JOIN customers c ON c.id = s.customer_id JOIN ships x ON x.id = s.ship_id WHERE s.status = 'at sea')",see:{t:"More than two",id:"s-more-than-two"},near:[{k:"cmd",re:"'at_sea'|'At sea'",fl:"",html:"The status is written <code>&#39;at sea&#39;</code>, small and with a space."},{k:"cmd",re:"on .* and x\\.id",fl:"i",html:"Give each <code>JOIN</code> its own <code>ON</code>."}],hints:["You need shipments, customers and ships.","Write the join with customers first. Then a second line with <code>JOIN ships x ON x.id = s.ship_id</code>.","<code>SELECT s.ref, c.name, x.name FROM shipments s JOIN customers c ON c.id = s.customer_id JOIN ships x ON x.id = s.ship_id WHERE s.status = &#39;at sea&#39;;</code>"],learnHtml:"A second <code>JOIN</code> adds a third table to the result of the first one. Write one join after the other, each with its own <code>ON</code>. Two of the tables have a column <code>name</code>, so the alias in front matters.",answer:{cmds:["SELECT s.ref, c.name, x.name FROM shipments s","JOIN customers c ON c.id = s.customer_id","JOIN ships x ON x.id = s.ship_id","WHERE s.status = 'at sea';"]},titleHtml:"For everything that is <code>at sea</code>: show <code>ref</code>, the name of the customer and the name of the ship"},{id:"twice",title:"For everything with the status `loading`: show `ref`, the name of the port of origin and the name of the port of destination",type:"simulated_state",condition:"result(SELECT s.ref, o.name, d.name FROM shipments s JOIN ports o ON o.code = s.origin JOIN ports d ON d.code = s.destination WHERE s.status = 'loading')",see:{t:"More than two",id:"s-more-than-two"},near:[{k:"cmd",re:"origin\\s+and\\s+\\w*\\.?code\\s*=\\s*\\w*\\.?destination",fl:"i",html:"One port cannot be both. Join <code>ports</code> two times, with two aliases."},{k:"cmd",re:"join\\s+ports\\s+on.*join\\s+ports\\s+on",fl:"i",html:"The table is there twice, so each one needs its own name, for example <code>o</code> and <code>d</code>."}],hints:["One alias for the port where it starts, one for the port where it ends.","<code>JOIN ports o ON o.code = s.origin</code> and <code>JOIN ports d ON d.code = s.destination</code>.","<code>SELECT s.ref, o.name, d.name FROM shipments s JOIN ports o ON o.code = s.origin JOIN ports d ON d.code = s.destination WHERE s.status = &#39;loading&#39;;</code>"],learnHtml:"A shipment points to <code>ports</code> two times. Join the table two times as well, under two names. For the server these are two separate copies, and each one finds its own row.",answer:{cmds:["SELECT s.ref, o.name, d.name FROM shipments s","JOIN ports o ON o.code = s.origin","JOIN ports d ON d.code = s.destination","WHERE s.status = 'loading';"]},titleHtml:"For everything with the status <code>loading</code>: show <code>ref</code>, the name of the port of origin and the name of the port of destination"},{id:"lost",title:"There are 150 shipments. How many rows are left when you join them with `ships`?",type:"answer_submitted",prompt:"Number",accept:["138"],see:{t:"Which rows survive",id:"s-which-rows-survive"},near:[{k:"ans",v:"12",html:"That is how many are missing. The question asks how many are left."},{k:"ans",v:"150",html:"That is the number without the join."}],hints:["Use <code>count(*)</code> and join shipments with ships.","<code>SELECT count(*) FROM shipments s JOIN ships x ON x.id = s.ship_id;</code>","The query shows <strong>138</strong>. The other 12 have no ship in the table."],learnHtml:"An inner join keeps only pairs. A shipment without a ship has no partner, so it is gone, without a warning. Count before and after a join. If the numbers differ, know why.",answer:{v:"138"},titleHtml:"There are 150 shipments. How many rows are left when you join them with <code>ships</code>?"},{id:"left",title:"Show `ref` and the name of the ship for the shipments that are `loading` or `booked`, also when there is no ship yet",type:"simulated_state",condition:"result(SELECT s.ref, x.name FROM shipments s LEFT JOIN ships x ON x.id = s.ship_id WHERE s.status IN ('loading', 'booked'))",see:{t:"Which rows survive",id:"s-which-rows-survive"},near:[{k:"cmd",re:"from\\s+ships\\s+\\w+\\s+left",fl:"i",html:"Left is the table that comes first. Start with <code>shipments</code>."},{k:"cmd",re:"shipments\\s+s\\s+join\\s+ships",fl:"i",html:"This one drops the shipments without a ship. Write <code>LEFT JOIN</code>."}],hints:["Take the join with ships, and change one word.","<code>LEFT JOIN ships x ON x.id = s.ship_id</code>, with a condition on the status of the shipment.","<code>SELECT s.ref, x.name FROM shipments s LEFT JOIN ships x ON x.id = s.ship_id WHERE s.status IN (&#39;loading&#39;, &#39;booked&#39;);</code>"],learnHtml:"<code>LEFT JOIN</code> keeps every row of the table that you named first. Where there is no partner, the columns of the other table are NULL. For a list of work that is not done yet, those are the important lines.",answer:{cmds:["SELECT s.ref, x.name FROM shipments s LEFT JOIN ships x ON x.id = s.ship_id WHERE s.status IN ('loading', 'booked');"]},titleHtml:"Show <code>ref</code> and the name of the ship for the shipments that are <code>loading</code> or <code>booked</code>, also when there is no ship yet"},{id:"anti",title:"Show the `name` of the customers who have never sent anything",type:"simulated_state",condition:"result(SELECT c.name FROM customers c LEFT JOIN shipments s ON s.customer_id = c.id WHERE s.id IS NULL)",see:{t:"Rows without a partner",id:"s-rows-without-a-partner"},near:[{k:"cmd",re:"s\\.\\w+\\s*=\\s*null",fl:"i",html:"A comparison with NULL is never true. Write <code>IS NULL</code>."},{k:"cmd",re:"c\\.id\\s+is\\s+null",fl:"i",html:"The customer is always there. Look for a missing <strong>shipment</strong>: <code>s.id IS NULL</code>."}],hints:["Which table must be on the left, if every customer has to survive?","<code>FROM customers c LEFT JOIN shipments s ON s.customer_id = c.id</code>, and then look for the empty ones.","<code>SELECT c.name FROM customers c LEFT JOIN shipments s ON s.customer_id = c.id WHERE s.id IS NULL;</code>"],learnHtml:"Keep all customers with a left join, then keep only those where the right side stayed empty. The same query finds servers without an owner and accounts without a person. Remember it, you will use it often.",answer:{cmds:["SELECT c.name FROM customers c LEFT JOIN shipments s ON s.customer_id = c.id WHERE s.id IS NULL;"]},titleHtml:"Show the <code>name</code> of the customers who have never sent anything"},{id:"self",title:"Show the `first_name` of every employee next to the `first_name` of the manager. The managing director has none, but must be in the list",type:"simulated_state",condition:"result(SELECT e.first_name, m.first_name FROM staff e LEFT JOIN staff m ON m.id = e.manager_id)",see:{t:"A table with itself",id:"s-a-table-with-itself"},near:[{k:"cmd",re:"staff\\s+\\w+\\s+join\\s+staff",fl:"i",html:"Nearly. Mary is missing, because she has no manager. Use <code>LEFT JOIN</code>."},{k:"cmd",re:"on\\s+e\\.id\\s*=\\s*m\\.manager_id",fl:"i",html:"That turns it around: it lists each manager with the people below. Compare the id of the <strong>manager</strong> with <code>e.manager_id</code>."}],hints:["You need <code>staff</code> twice, with two aliases.","<code>ON m.id = e.manager_id</code>, and a <code>LEFT JOIN</code>, because one person has no manager.","<code>SELECT e.first_name, m.first_name FROM staff e LEFT JOIN staff m ON m.id = e.manager_id;</code>"],learnHtml:"The manager is also an employee, so the number points back into the same table. Give the table two names: one for the employee, one for the manager. A left join keeps Mary, who has nobody above her.",answer:{cmds:["SELECT e.first_name, m.first_name AS manager FROM staff e LEFT JOIN staff m ON m.id = e.manager_id;"]},titleHtml:"Show the <code>first_name</code> of every employee next to the <code>first_name</code> of the manager. The managing director has none, but must be in the list"},{id:"cross",title:"Forget the condition once: how many rows does `SELECT * FROM customers, ships;` give?",type:"answer_submitted",prompt:"Number",accept:["171"],see:{t:"Which rows survive",id:"s-which-rows-survive"},near:[{k:"ans",v:"28",html:"That is 19 plus 9. Every customer is combined with every ship, so multiply."}],hints:["Let the server count, so that you do not have to scroll.","<code>SELECT count(*) FROM customers, ships;</code>","19 customers times 9 ships make <strong>171</strong> rows."],learnHtml:"Without a condition, every row meets every other row. 19 times 9 is harmless. With two large tables, the same mistake fills the memory of the server. A comma between two tables in <code>FROM</code> is the usual way to do it by accident.",answer:{v:"171"},titleHtml:"Forget the condition once: how many rows does <code>SELECT * FROM customers, ships;</code> give?"},{id:"view",title:"Save a view `open_shipments` with `ref`, the customer and the ship, for all 12 shipments that are neither `delivered` nor `cancelled`",type:"simulated_state",condition:"sql(SELECT count(*) = 12 AND count(DISTINCT v) = 12 AND (SELECT count(*) FROM information_schema.columns WHERE table_name = 'open_shipments') = 3 AND (SELECT count(*) = 12 FROM shipments s JOIN customers c ON c.id = s.customer_id LEFT JOIN ships x ON x.id = s.ship_id JOIN open_shipments o ON strpos(o::text, s.ref) > 0 AND strpos(o::text, c.name) > 0 AND strpos(o::text, coalesce(x.name, '')) > 0 WHERE s.status NOT IN ('delivered', 'cancelled')) FROM open_shipments v)",see:{t:"Saving a query as a view",id:"s-saving-a-query-as-a-view"},near:[{k:"if",cond:"sql(SELECT count(*) = 9 FROM open_shipments)",html:"The view has 9 rows. The three shipments without a ship are missing. Use a <code>LEFT JOIN</code>, and <code>CREATE OR REPLACE VIEW</code> to change it."},{k:"if",cond:"sql(SELECT count(*) = 12 FROM open_shipments)",html:"The view has 12 rows, but it must show the <code>ref</code>, the <strong>name</strong> of the customer and the <strong>name</strong> of the ship. Join the two tables, and use <code>CREATE OR REPLACE VIEW</code> or <code>DROP VIEW</code> first."},{k:"if",cond:"failedLike(/specified more than once/)",html:"Two columns have the same name. Give them aliases: <code>c.name AS customer</code>, <code>x.name AS ship</code>."},{k:"if",cond:"sql(SELECT count(*) = 150 FROM open_shipments)",html:"That view has all shipments. Add the condition on the status."}],hints:["Write the query first and check that it has 12 rows. Then put <code>CREATE VIEW open_shipments AS</code> in front.","Three of these 12 have no ship yet, so you need a <code>LEFT JOIN</code> for the ships. Give the names an alias: <code>c.name AS customer</code>.","<code>CREATE VIEW open_shipments AS SELECT s.ref, c.name AS customer, x.name AS ship FROM shipments s JOIN customers c ON c.id = s.customer_id LEFT JOIN ships x ON x.id = s.ship_id WHERE s.status NOT IN (&#39;delivered&#39;, &#39;cancelled&#39;);</code>"],learnHtml:"A <strong>view</strong> is a query with a name. Others can read it like a table and do not have to know the join. It stores no rows, so it is always up to date. The customer and the ship both have a column <code>name</code>, and a view needs different names.",answer:{cmds:["CREATE VIEW open_shipments AS SELECT s.ref, c.name AS customer, x.name AS ship","FROM shipments s JOIN customers c ON c.id = s.customer_id","LEFT JOIN ships x ON x.id = s.ship_id","WHERE s.status NOT IN ('delivered', 'cancelled');","SELECT * FROM open_shipments;"]},titleHtml:"Save a view <code>open_shipments</code> with <code>ref</code>, the customer and the ship, for all 12 shipments that are neither <code>delivered</code> nor <code>cancelled</code>"}],flags:[],quiz:[{id:"q1",prompt:"A row on the left has no partner on the right. What does a normal JOIN do with it?",options:["It keeps it, with empty places","It leaves it out","It stops with an error"],correct:1,explanation:"An inner join shows only pairs. `LEFT JOIN` keeps every row of the left table and fills the missing part with NULL.",promptHtml:"A row on the left has no partner on the right. What does a normal JOIN do with it?",optionsHtml:["It keeps it, with empty places","It leaves it out","It stops with an error"],explHtml:"An inner join shows only pairs. <code>LEFT JOIN</code> keeps every row of the left table and fills the missing part with NULL."},{id:"q2",prompt:"How do you find the customers without a shipment?",options:["LEFT JOIN and WHERE shipments.id IS NULL","JOIN and WHERE shipments.id = 0","CROSS JOIN","SELECT DISTINCT"],correct:0,explanation:"The left join keeps them with empty places, and the condition keeps only those. Security teams use the same trick for machines without an owner, or accounts without a person.",promptHtml:"How do you find the customers without a shipment?",optionsHtml:["LEFT JOIN and WHERE shipments.id IS NULL","JOIN and WHERE shipments.id = 0","CROSS JOIN","SELECT DISTINCT"],explHtml:"The left join keeps them with empty places, and the condition keeps only those. Security teams use the same trick for machines without an owner, or accounts without a person."},{id:"q3",prompt:"Why do people write `FROM shipments s`?",options:["It makes a copy of the table that is called `s`","`s` is a short name for the table in this query","It sorts the table by the column with the name `s`"],correct:1,explanation:"An alias saves typing. When a table is joined twice, or with itself, you need it to say which of the two you mean.",promptHtml:"Why do people write <code>FROM shipments s</code>?",optionsHtml:["It makes a copy of the table that is called <code>s</code>","<code>s</code> is a short name for the table in this query","It sorts the table by the column with the name <code>s</code>"],explHtml:"An alias saves typing. When a table is joined twice, or with itself, you need it to say which of the two you mean."},{id:"q4",prompt:"Your report suddenly shows some orders twice, with the same data. What is the most likely reason?",options:["The disk returns some of the blocks two times","The table is in use by another session just now","The join finds more than one partner for a row"],correct:2,explanation:"One row on the left with two partners on the right gives two rows. Check what your ON condition really compares.",promptHtml:"Your report suddenly shows some orders twice, with the same data. What is the most likely reason?",optionsHtml:["The disk returns some of the blocks two times","The table is in use by another session just now","The join finds more than one partner for a row"],explHtml:"One row on the left with two partners on the right gives two rows. Check what your ON condition really compares."},{id:"q5",prompt:"What does a normal view store?",options:["The rows and the password of its owner","A copy of the rows from the day on which it was made","Only the query, which runs again at each reading"],correct:2,explanation:"A view is a saved question with a name. The answer is always fresh.",promptHtml:"What does a normal view store?",optionsHtml:["The rows and the password of its owner","A copy of the rows from the day on which it was made","Only the query, which runs again at each reading"],explHtml:"A view is a saved question with a name. The answer is always fresh."}],groups:[{title:"Two tables",checks:["dia","inner","amb","where"]},{title:"More tables",checks:["three","twice"]},{title:"Lost and found",checks:["lost","left","anti"]},{title:"Special cases",checks:["self","cross","view"]}],walk:`<ol>
<li>Open Tablewright, press <strong>Diagram</strong>, and follow the lines that start at <code>shipments</code>.</li>
<li><code>JOIN customers c ON c.id = s.customer_id</code></li>
<li>Run the statement and read the error.</li>
<li>Join <code>ships</code>, and compare its name in <code>WHERE</code>.</li>
<li>Two joins, one after the other.</li>
<li>Join <code>ports</code> twice, with two aliases.</li>
<li><code>SELECT count(*)</code> over the join of shipments and ships.</li>
<li>The same with <code>LEFT JOIN</code>.</li>
<li><code>LEFT JOIN</code>, then <code>WHERE s.id IS NULL</code>.</li>
<li><code>FROM staff e LEFT JOIN staff m ON m.id = e.manager_id</code></li>
<li><code>SELECT count(*) FROM customers, ships;</code></li>
<li><code>CREATE VIEW open_shipments AS SELECT ...</code></li>
</ol>
`,lessonHtml:`<p>A good database writes every fact down once. The name of a customer stands in <code>customers</code>, and nowhere else. A shipment only keeps a number that points there. That is tidy, and it means that for almost every real question you have to put tables together again. This is what a <strong>join</strong> does.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How keys connect tables</li>
<li>How to join two, three and more tables</li>
<li>Why rows disappear in a join, and how to keep them</li>
<li>How to find things that have no partner</li>
<li>How to save a query as a view</li>
</ul>
<h2 id="s-keys">Keys</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>primary key</strong></td>
<td>the column that identifies a row. No two rows have the same one</td>
<td><code>customers.id</code></td>
</tr>
<tr>
<td><strong>foreign key</strong></td>
<td>a column that points to a row in another table</td>
<td><code>shipments.customer_id</code></td>
</tr>
</tbody></table></div>
<p><code>\\d shipments</code> lists the foreign keys at the end. In Tablewright, the button <strong>Diagram</strong> draws them as lines. Before you write a join, look at one of the two. Guessing which columns belong together gives results that look right and are wrong.</p>
<h2 id="s-join">JOIN</h2>
<pre><code class="language-sql">SELECT shipments.ref, customers.name
FROM shipments
JOIN customers ON customers.id = shipments.customer_id;
</code></pre>
<p>Read it like this: take each shipment, and put the customer next to it <strong>whose id is the number in the shipment</strong>. After that, you can use the columns of both tables everywhere in the query.</p>
<p>Both tables have a column <code>id</code>. If you write only <code>id</code>, the server does not know which one you mean: <em>column reference &quot;id&quot; is ambiguous</em>. Put the name of the table in front, with a dot. Short names make that bearable:</p>
<pre><code class="language-sql">SELECT s.ref, c.name
FROM shipments s
JOIN customers c ON c.id = s.customer_id
WHERE c.country = &#39;Norway&#39;;
</code></pre>
<p><code>s</code> and <code>c</code> are <strong>aliases</strong>. They are valid in this one query.</p>
<h2 id="s-more-than-two">More than two</h2>
<p>Each <code>JOIN</code> adds one table to what you have so far.</p>
<pre><code class="language-sql">SELECT s.ref, c.name, x.name AS ship
FROM shipments s
JOIN customers c ON c.id = s.customer_id
JOIN ships x ON x.id = s.ship_id
WHERE s.status = &#39;at sea&#39;;
</code></pre>
<p>The same table can be there <strong>twice</strong>, with two aliases. A shipment has a port where it starts and a port where it ends, and both are in <code>ports</code>:</p>
<pre><code class="language-sql">JOIN ports o ON o.code = s.origin
JOIN ports d ON d.code = s.destination
</code></pre>
<h2 id="s-which-rows-survive">Which rows survive</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Join</th>
<th>Keeps</th>
</tr>
</thead>
<tbody><tr>
<td><code>JOIN</code> (also <code>INNER JOIN</code>)</td>
<td>only rows with a partner on both sides</td>
</tr>
<tr>
<td><code>LEFT JOIN</code></td>
<td>all rows of the left table. Without a partner, the right side is NULL</td>
</tr>
<tr>
<td><code>RIGHT JOIN</code></td>
<td>the same the other way round. Rare, because you can swap the tables</td>
</tr>
<tr>
<td><code>FULL JOIN</code></td>
<td>all rows of both sides</td>
</tr>
<tr>
<td><code>CROSS JOIN</code></td>
<td>every row with every row. 19 customers and 9 ships give 171 rows</td>
</tr>
</tbody></table></div>
<p>An <strong>inner join drops rows without a word.</strong> A shipment without a ship in the table has no <code>ship_id</code>, so it is missing in a list that joins <code>ships</code>. If your total suddenly gets smaller, this is the first thing to check: count before the join and after it.</p>
<p>Two traps with <code>LEFT JOIN</code>:</p>
<ul>
<li>&quot;Left&quot; is the table that you named first.</li>
<li>A condition on the right table in <code>WHERE</code> throws the empty rows away again. <code>WHERE x.kind = &#39;ferry&#39;</code> is never true for NULL. Such a condition belongs into the <code>ON</code>.</li>
</ul>
<p><code>FROM a, b</code> without a condition is a cross join. With two tables of a million rows, that is a million times a million. It is a classic way to bring a server to its knees by accident.</p>
<h2 id="s-rows-without-a-partner">Rows without a partner</h2>
<pre><code class="language-sql">SELECT c.name
FROM customers c
LEFT JOIN shipments s ON s.customer_id = c.id
WHERE s.id IS NULL;
</code></pre>
<p>The left join keeps all customers. Those without a shipment have NULL on the right side, and the condition keeps exactly those. This is called an <strong>anti join</strong>, and you will need it all the time:</p>
<ul>
<li>servers in the network that are not in the inventory</li>
<li>accounts that belong to nobody in the staff list</li>
<li>machines that never sent a log line</li>
</ul>
<h2 id="s-a-table-with-itself">A table with itself</h2>
<p>In <code>staff</code>, every row has a <code>manager_id</code>. It points to another row <strong>of the same table</strong>. Give the table two names, one for each role that it plays:</p>
<pre><code class="language-sql">SELECT e.first_name, m.first_name AS manager
FROM staff e
LEFT JOIN staff m ON m.id = e.manager_id;
</code></pre>
<h2 id="s-saving-a-query-as-a-view">Saving a query as a view</h2>
<pre><code class="language-sql">CREATE VIEW ferries AS
SELECT name, built FROM ships WHERE kind = &#39;ferry&#39;;

SELECT * FROM ferries;
</code></pre>
<p>A <strong>view</strong> behaves like a table, but it stores only the query. It is always up to date. Views hide long joins from people who only want to read. They are also a tool for security: you can let somebody read a view with three columns, and not the table with twenty behind it. <code>\\dv</code> lists views, <code>\\d+ ferries</code> shows the query, <code>DROP VIEW ferries;</code> removes it.</p>
<p>Two columns of a view cannot have the same name. Give one of them an alias.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/tutorial-join.html" target="_blank" rel="noopener noreferrer">Joins between tables</a></li>
<li><a href="https://www.postgresql.org/docs/16/queries-table-expressions.html" target="_blank" rel="noopener noreferrer">Table expressions, with all kinds of joins</a></li>
<li><a href="https://www.postgresql.org/docs/16/tutorial-views.html" target="_blank" rel="noopener noreferrer">Views</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"05-aggregates",title:"Counting, sums and groups",summary:"Turn thousands of rows into a few numbers. Count, add up and average, for the whole table and for each group, and learn where such numbers quietly lie.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["sql","group-by","having","aggregate"],objectives:["Use count and sum and avg and min and max","Group rows","Filter groups with HAVING","Count things that are missing","Check whether a number can be right"],standards:{nist:["SP 800-92"],cwe:[]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","tablewright","guide"],open:["terminal"],banner:!1,notify:{title:"Report for the bank, today",body:"From Lily: how much money is still open, who are our best customers, and what happened month by month? The invoices are in harbour too.",icon:"report"},sql:{db:"harbour",sets:["core","invoices"]}},checks:[{id:"basic",title:"Show the lowest and the highest `price` of all shipments in one row",type:"simulated_state",condition:"result(SELECT min(price), max(price) FROM shipments)",see:{t:"One number for all rows",id:"s-one-number-for-all-rows"},near:[{k:"cmd",re:"order by price",fl:"i",html:"That works too, but it needs two queries. Try <code>min(price)</code> and <code>max(price)</code> in one."}],hints:["The functions are called <code>min</code> and <code>max</code>.","Put the column into the brackets of each one, with a comma between the two.","<code>SELECT min(price), max(price) FROM shipments;</code>"],learnHtml:"An aggregate function reads all rows and returns one value. You can have several of them in one query, and you still get one row. <code>min</code> and <code>max</code> are the quickest check for nonsense: a price of zero or of a million stands out at once.",answer:{cmds:["psql harbour","SELECT min(price), max(price) FROM shipments;"]},titleHtml:"Show the lowest and the highest <code>price</code> of all shipments in one row"},{id:"sum",title:"How many kilograms were `delivered` in total?",type:"answer_submitted",prompt:"Kilograms",accept:["837200","837,200","837.200","837 200"],see:{t:"One number for all rows",id:"s-one-number-for-all-rows"},near:[{k:"ans",v:"131",html:"That is the number of delivered shipments. You need the sum of their weights."},{k:"cmd",re:"count\\s*\\(\\s*weight_kg",fl:"i",html:"<code>count</code> counts the rows. <code>sum</code> adds the values up."}],hints:["The function is <code>sum</code>, the column is <code>weight_kg</code>.","Add a condition: <code>status = &#39;delivered&#39;</code>.","<code>SELECT sum(weight_kg) FROM shipments WHERE status = &#39;delivered&#39;;</code> shows <strong>837200</strong>."],learnHtml:"<code>sum</code> adds up a column. The condition in <code>WHERE</code> runs first, so only the delivered shipments reach the sum. If no row fits, the answer is not 0 but NULL, an empty place.",answer:{v:"837200"},titleHtml:"How many kilograms were <code>delivered</code> in total?"},{id:"avg",title:"Show the average price of a shipment, rounded to 2 places",type:"simulated_state",condition:"result(SELECT round(avg(price), 2) FROM shipments)",see:{t:"One number for all rows",id:"s-one-number-for-all-rows"},near:[{k:"cmd",re:"select avg\\(price\\) from",fl:"i",html:"Right number, too many places. Put <code>round(..., 2)</code> around it."},{k:"cmd",re:"average\\(",fl:"i",html:"The name is short: <code>avg</code>."}],hints:["The function is called <code>avg</code>.","Put it into <code>round( , 2)</code>.","<code>SELECT round(avg(price), 2) FROM shipments;</code>"],learnHtml:"The average is the sum divided by the number of rows that have a value. The result is long, so round it. Keep in mind that an average can be a value that no single shipment has.",answer:{cmds:["SELECT round(avg(price), 2) FROM shipments;"]},titleHtml:"Show the average price of a shipment, rounded to 2 places"},{id:"grp",title:"Show each `status` with its number of shipments",type:"simulated_state",condition:"result(SELECT status, count(*) FROM shipments GROUP BY status)",see:{t:"One number for each group",id:"s-one-number-for-each-group"},near:[{k:"cmd",re:"select count\\(\\*\\) from shipments group by status",fl:"i",html:"The numbers are right, but nobody can see what they stand for. Add <code>status</code> in front."},{k:"cmd",re:"select distinct status",fl:"i",html:"That shows the kinds. Now count them with <code>GROUP BY</code>."}],hints:["Two columns come out: the status, and a count.","After the table comes <code>GROUP BY status</code>.","<code>SELECT status, count(*) FROM shipments GROUP BY status;</code>"],learnHtml:"<code>GROUP BY</code> sorts the rows into heaps with the same value and calculates once per heap. The column of the heap also stands in the <code>SELECT</code> list, so that you know which number belongs to what.",answer:{cmds:["SELECT status, count(*) FROM shipments GROUP BY status;"]},titleHtml:"Show each <code>status</code> with its number of shipments"},{id:"err",title:"Run `SELECT cargo, origin, count(*) FROM shipments GROUP BY cargo;`. Which column does the server complain about?",type:"answer_submitted",prompt:"Column",accept:["origin","shipments.origin"],see:{t:"One number for each group",id:"s-one-number-for-each-group"},near:[{k:"ans",v:"cargo",html:"<code>cargo</code> stands in the <code>GROUP BY</code>, so it is fine. The other column is the problem."}],hints:["Type the statement exactly like that, and read the first line of the answer.","The name stands in double quotes, right after the word column.","The server complains about <strong>origin</strong> (it writes <code>shipments.origin</code>)."],learnHtml:"All tea is in one heap, but the tea comes from many ports. Which one should be shown? The server refuses to choose. The message is long, but it names the column, and it tells you the two ways out.",answer:{v:"origin"},titleHtml:"Run <code>SELECT cargo, origin, count(*) FROM shipments GROUP BY cargo;</code>. Which column does the server complain about?"},{id:"best",title:"Show the 5 customers with the highest total `price`: name and total, the best first",type:"simulated_state",condition:"result(SELECT c.name, sum(s.price) FROM shipments s JOIN customers c ON c.id = s.customer_id GROUP BY c.id, c.name ORDER BY sum(s.price) DESC LIMIT 5)",see:{t:"Groups and joins",id:"s-groups-and-joins"},near:[{k:"cmd",re:"group by s\\.price",fl:"i",html:"Then every price is its own heap. Group by the customer."},{k:"cmd",re:"order by \\w+(\\([^)]*\\))?\\s+limit",fl:"i",html:"That shows the smallest ones. Add <code>DESC</code>."}],hints:["Start with the join of shipments and customers, then group by the customer.","<code>sum(s.price)</code>, <code>GROUP BY c.id, c.name</code>, then sort by the sum downwards and limit to 5.","<code>SELECT c.name, sum(s.price) FROM shipments s JOIN customers c ON c.id = s.customer_id GROUP BY c.id, c.name ORDER BY sum(s.price) DESC LIMIT 5;</code>"],learnHtml:"Join first, then make the heaps. Now there is one heap per customer, and the total can be sorted like any other column. Group by the id as well, because two customers could have the same name.",answer:{cmds:["SELECT c.name, sum(s.price) AS total FROM shipments s JOIN customers c ON c.id = s.customer_id","GROUP BY c.id, c.name ORDER BY total DESC LIMIT 5;"]},titleHtml:"Show the 5 customers with the highest total <code>price</code>: name and total, the best first"},{id:"month",title:"Show how many shipments were booked in each month of 2026",type:"simulated_state",condition:"result(SELECT to_char(booked_on, 'YYYY-MM'), count(*) FROM shipments GROUP BY 1) || result(SELECT date_trunc('month', booked_on), count(*) FROM shipments GROUP BY 1) || result(SELECT date_trunc('month', booked_on)::date, count(*) FROM shipments GROUP BY 1) || result(SELECT extract(month FROM booked_on), count(*) FROM shipments GROUP BY 1) || result(SELECT to_char(booked_on, 'MM'), count(*) FROM shipments GROUP BY 1)",see:{t:"One number for each group",id:"s-one-number-for-each-group"},near:[{k:"cmd",re:"group by booked_on",fl:"i",html:"That makes one heap per <strong>day</strong>. Turn the date into a month first."},{k:"cmd",re:"'mm'|'yyyy-mm'",fl:"",html:"Fine for the server. Now check that the same expression stands in <code>GROUP BY</code>."}],hints:["You need the month of each date. Both <code>to_char</code> and <code>date_trunc</code> can give it to you.","<code>to_char(booked_on, &#39;YYYY-MM&#39;)</code> turns a date into a text such as 2026-03. Use it in the <code>SELECT</code> list and in <code>GROUP BY</code>.","<code>SELECT to_char(booked_on, &#39;YYYY-MM&#39;), count(*) FROM shipments GROUP BY 1 ORDER BY 1;</code>"],learnHtml:"You can group by something calculated. Turn each date into its month, and all days of that month fall into one heap. This is how every chart with a time axis is made, also the one with logins per hour in a security tool.",answer:{cmds:["SELECT to_char(booked_on, 'YYYY-MM') AS month, count(*) FROM shipments GROUP BY 1 ORDER BY 1;"]},titleHtml:"Show how many shipments were booked in each month of 2026"},{id:"having",title:"Show the kinds of `cargo` with more than 12 shipments, and their number",type:"simulated_state",condition:"result(SELECT cargo, count(*) FROM shipments GROUP BY cargo HAVING count(*) > 12)",see:{t:"Filtering groups",id:"s-filtering-groups"},near:[{k:"cmd",re:"where\\s+count",fl:"i",html:"When <code>WHERE</code> runs, nothing has been counted yet. Use <code>HAVING</code> after the <code>GROUP BY</code>."},{k:"cmd",re:"having\\s+count\\(\\*\\)\\s*>=\\s*12",fl:"i",html:"More than 12 does not include 12."}],hints:["A condition on <code>count(*)</code> cannot stand in <code>WHERE</code>.","<code>HAVING count(*) &gt; 12</code> comes after <code>GROUP BY cargo</code>.","<code>SELECT cargo, count(*) FROM shipments GROUP BY cargo HAVING count(*) &gt; 12;</code>"],learnHtml:"<code>HAVING</code> is a <code>WHERE</code> for heaps. It runs after the counting, so it can use <code>count(*)</code>. Think of it as the alarm level: show me only those that are above it.",answer:{cmds:["SELECT cargo, count(*) FROM shipments GROUP BY cargo HAVING count(*) > 12;"]},titleHtml:"Show the kinds of <code>cargo</code> with more than 12 shipments, and their number"},{id:"both",title:"Only shipments heavier than 5000 kg: which `origin` has 10 or more of them? Show the origin and the number",type:"simulated_state",condition:"result(SELECT origin, count(*) FROM shipments WHERE weight_kg > 5000 GROUP BY origin HAVING count(*) >= 10)",see:{t:"Filtering groups",id:"s-filtering-groups"},near:[{k:"cmd",re:"having\\s+weight_kg",fl:"i",html:"The weight belongs to a single shipment, so it goes into <code>WHERE</code>."},{k:"cmd",re:"group by.*where",fl:"i",html:"<code>WHERE</code> stands before <code>GROUP BY</code>."}],hints:["Which condition is about a single shipment, and which one is about a whole heap?","<code>WHERE weight_kg &gt; 5000</code>, then <code>GROUP BY origin</code>, then <code>HAVING count(*) &gt;= 10</code>.","<code>SELECT origin, count(*) FROM shipments WHERE weight_kg &gt; 5000 GROUP BY origin HAVING count(*) &gt;= 10;</code>"],learnHtml:"Both filters in one query. First <code>WHERE</code> throws the light shipments away, then the rest is grouped, then <code>HAVING</code> throws the small heaps away. Say it aloud in that order, and the statement writes itself.",answer:{cmds:["SELECT origin, count(*) FROM shipments WHERE weight_kg > 5000 GROUP BY origin HAVING count(*) >= 10;"]},titleHtml:"Only shipments heavier than 5000 kg: which <code>origin</code> has 10 or more of them? Show the origin and the number"},{id:"cols",title:"Compare `count(*)` with `count(ship_id)` in `shipments`, then count the **different** ships. How many are in use?",type:"answer_submitted",prompt:"Number",accept:["8","eight"],see:{t:"One number for all rows",id:"s-one-number-for-all-rows"},near:[{k:"ans",v:"138",html:"That is how many shipments have a ship. How many <strong>different</strong> ships are there?"},{k:"ans",v:"9",html:"That is the number of rows in <code>ships</code>. One of them, the Merlin, has never carried anything."}],hints:["Put all three into one query, with commas between them.","<code>count(*)</code>, <code>count(ship_id)</code> and <code>count(DISTINCT ship_id)</code>","<code>SELECT count(*), count(ship_id), count(DISTINCT ship_id) FROM shipments;</code> The last number is <strong>8</strong>."],learnHtml:"Three counts, three meanings: all rows, rows with a value, different values. The gap between the first two tells you how many are empty. That is worth a look for every column that a report depends on.",answer:{v:"8"},titleHtml:"Compare <code>count(*)</code> with <code>count(ship_id)</code> in <code>shipments</code>, then count the <strong>different</strong> ships. How many are in use?"},{id:"zero",title:"Show every customer with the number of shipments, and a true 0 for those who never sent anything",type:"simulated_state",condition:"result(SELECT c.name, count(s.id) FROM customers c LEFT JOIN shipments s ON s.customer_id = c.id GROUP BY c.id, c.name)",see:{t:"Groups and joins",id:"s-groups-and-joins"},near:[{k:"cmd",re:"left join[^;]*;",fl:"i",html:"Look at Blue Lagoon Spa. If it shows 1, you counted rows. Count <code>s.id</code> instead of <code>*</code>."},{k:"cmd",re:"count\\(s\\.id\\)[^;]*\\s+shipments\\s+s\\s+join",fl:"i",html:"Now the zeros are missing. Use a left join that starts at <code>customers</code>."}],hints:["You need all customers, so start with them and use <code>LEFT JOIN</code>.","Do not count the rows. Count <code>s.id</code>.","<code>SELECT c.name, count(s.id) FROM customers c LEFT JOIN shipments s ON s.customer_id = c.id GROUP BY c.id, c.name;</code>"],learnHtml:"A list that leaves out the zeros hides exactly the customers that sales should call. <code>LEFT JOIN</code> keeps them. But their row exists, so <code>count(*)</code> gives them a 1. Count something that is really missing: the id of the shipment.",answer:{cmds:["SELECT c.name, count(s.id) FROM customers c LEFT JOIN shipments s ON s.customer_id = c.id GROUP BY c.id, c.name;"]},titleHtml:"Show every customer with the number of shipments, and a true 0 for those who never sent anything"},{id:"open",title:"For the bank: how much money is in invoices that are not paid and were due before 18 November 2026?",type:"answer_submitted",prompt:"Amount",accept:["9744.30","9744.3","9,744.30","9744,30"],see:{t:"One number for all rows",id:"s-one-number-for-all-rows"},near:[{k:"ans",v:"23476.01",html:"That is everything that is not paid. Some of it is not due yet. Add the second condition."},{k:"ans",v:"7",html:"That is the number of late invoices. The bank wants the amount."}],hints:["The table is <code>invoices</code>. Add up <code>amount</code> with two conditions.","Not paid is <code>paid_on IS NULL</code>. Late is <code>due_on &lt; &#39;2026-11-18&#39;</code>.","<code>SELECT sum(amount) FROM invoices WHERE paid_on IS NULL AND due_on &lt; &#39;2026-11-18&#39;;</code> shows <strong>9744.30</strong>."],learnHtml:"An unpaid invoice has no date in <code>paid_on</code>. Late means that the day in <code>due_on</code> is over. This is the number that the bank wants to see, so think about each condition twice before you send it.",answer:{v:"9744.30"},titleHtml:"For the bank: how much money is in invoices that are not paid and were due before 18 November 2026?"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between WHERE and HAVING?",options:["HAVING is for texts, and WHERE is for numbers and dates","WHERE filters rows, HAVING filters finished groups","None. They are two words for the same step of a query"],correct:1,explanation:"`count(*)` does not exist yet when WHERE runs. That is why a condition on it must stand in HAVING.",promptHtml:"What is the difference between WHERE and HAVING?",optionsHtml:["HAVING is for texts, and WHERE is for numbers and dates","WHERE filters rows, HAVING filters finished groups","None. They are two words for the same step of a query"],explHtml:"<code>count(*)</code> does not exist yet when WHERE runs. That is why a condition on it must stand in HAVING."},{id:"q2",prompt:"A column has the values 10, NULL and 20. What is its `avg`?",options:["NULL","10","15"],correct:2,explanation:"Aggregates leave NULL out. The average is 30 divided by 2, not by 3. If a missing value should count as zero, say so with `coalesce(x, 0)`.",promptHtml:"A column has the values 10, NULL and 20. What is its <code>avg</code>?",optionsHtml:["NULL","10","15"],explHtml:"Aggregates leave NULL out. The average is 30 divided by 2, not by 3. If a missing value should count as zero, say so with <code>coalesce(x, 0)</code>."},{id:"q3",prompt:"Which columns may stand next to `count(*)` in the SELECT list?",options:["Only the primary key of the first table","Any column of the tables that stand in FROM","Columns from GROUP BY or inside an aggregate"],correct:2,explanation:"One group can have many different values in any other column, and the server cannot know which one you want to see.",promptHtml:"Which columns may stand next to <code>count(*)</code> in the SELECT list?",optionsHtml:["Only the primary key of the first table","Any column of the tables that stand in FROM","Columns from GROUP BY or inside an aggregate"],explHtml:"One group can have many different values in any other column, and the server cannot know which one you want to see."},{id:"q4",prompt:"You count failed logins per account in one hour. What do you add to see only possible password guessing?",options:["`HAVING count(*) > 20`","`WHERE count(*) > 20`","`LIMIT 20`"],correct:0,explanation:"Group by account, then keep the groups that are too big. Many alarm rules in security tools work exactly like that.",promptHtml:"You count failed logins per account in one hour. What do you add to see only possible password guessing?",optionsHtml:["<code>HAVING count(*) &gt; 20</code>","<code>WHERE count(*) &gt; 20</code>","<code>LIMIT 20</code>"],explHtml:"Group by account, then keep the groups that are too big. Many alarm rules in security tools work exactly like that."},{id:"q5",prompt:"After a LEFT JOIN, a customer without shipments shows `count(*)` = 1. Why?",options:["The row of the customer is there, and count(*) counts rows","The customer has one shipment that is hidden by a policy","A bug of the server that was never repaired completely"],correct:0,explanation:"`count(s.id)` counts only rows where the shipment exists, and gives the true 0.",promptHtml:"After a LEFT JOIN, a customer without shipments shows <code>count(*)</code> = 1. Why?",optionsHtml:["The row of the customer is there, and count(*) counts rows","The customer has one shipment that is hidden by a policy","A bug of the server that was never repaired completely"],explHtml:"<code>count(s.id)</code> counts only rows where the shipment exists, and gives the true 0."}],groups:[{title:"The whole table",checks:["basic","sum","avg"]},{title:"Heaps",checks:["grp","err","best","month"]},{title:"Choose the groups",checks:["having","both"]},{title:"Honest numbers",checks:["cols","zero","open"]}],walk:`<ol>
<li><code>SELECT min(price), max(price) FROM shipments;</code></li>
<li><code>sum(weight_kg)</code> with a condition on the status.</li>
<li><code>round(avg(price), 2)</code></li>
<li><code>GROUP BY status</code></li>
<li>Read the name of the column in the error.</li>
<li>Join with <code>customers</code>, group, sort by the sum, limit.</li>
<li>Group by <code>to_char(booked_on, &#39;YYYY-MM&#39;)</code>.</li>
<li><code>HAVING count(*) &gt; 12</code></li>
<li><code>WHERE</code> for the weight, <code>HAVING</code> for the number.</li>
<li><code>count(*)</code>, <code>count(ship_id)</code> and <code>count(DISTINCT ship_id)</code> side by side.</li>
<li><code>LEFT JOIN</code>, and count the id of the shipment.</li>
<li><code>sum(amount)</code> with two conditions.</li>
</ol>
`,lessonHtml:`<p>Nobody reads ten million log lines. People ask: how many? How many for each account? Which one is not like the others? <strong>Aggregate functions</strong> turn many rows into one number, and <code>GROUP BY</code> does it for each group. Dashboards, alarms and invoices all work like this.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The five most used aggregate functions</li>
<li>How to calculate per group</li>
<li>The difference between <code>WHERE</code> and <code>HAVING</code></li>
<li>How NULL and joins make numbers wrong</li>
</ul>
<h2 id="s-one-number-for-all-rows">One number for all rows</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Function</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>count(*)</code></td>
<td>number of rows</td>
</tr>
<tr>
<td><code>count(ship_id)</code></td>
<td>number of rows where <code>ship_id</code> has a value</td>
</tr>
<tr>
<td><code>count(DISTINCT ship_id)</code></td>
<td>number of different values</td>
</tr>
<tr>
<td><code>sum(price)</code></td>
<td>total</td>
</tr>
<tr>
<td><code>avg(price)</code></td>
<td>average</td>
</tr>
<tr>
<td><code>min(price)</code>, <code>max(price)</code></td>
<td>smallest and largest. Works for dates and texts too</td>
</tr>
</tbody></table></div>
<pre><code class="language-sql">SELECT count(*), min(booked_on), max(booked_on) FROM shipments;
</code></pre>
<p>All aggregates except <code>count(*)</code> <strong>leave NULL out</strong>. The average of 10, NULL and 20 is 15. And the <code>sum</code> of no rows at all is not 0, it is NULL. <code>coalesce(sum(price), 0)</code> turns that into a zero.</p>
<p><code>avg</code> gives many places after the dot. <code>round(avg(price), 2)</code> cuts them down.</p>
<h2 id="s-one-number-for-each-group">One number for each group</h2>
<pre><code class="language-sql">SELECT status, count(*)
FROM shipments
GROUP BY status;
</code></pre>
<pre><code>  status   | count 
-----------+-------
 delivered |   131
 cancelled |     7
 ...
</code></pre>
<p>The server sorts the rows into heaps with the same <code>status</code>, and calculates once per heap. The result has one row per heap.</p>
<p><strong>The rule:</strong> every column in the <code>SELECT</code> list must either stand in <code>GROUP BY</code>, or be inside an aggregate. If you ask for <code>origin</code> while you group by <code>cargo</code>, each heap has many origins, and the server refuses: <em>column &quot;shipments.origin&quot; must appear in the GROUP BY clause or be used in an aggregate function</em>.</p>
<p>You can group by several columns: <code>GROUP BY origin, destination</code> makes one heap for each route. You can also group by a calculation:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Per</th>
<th>Expression</th>
</tr>
</thead>
<tbody><tr>
<td>month</td>
<td><code>to_char(booked_on, &#39;YYYY-MM&#39;)</code> or <code>date_trunc(&#39;month&#39;, booked_on)</code></td>
</tr>
<tr>
<td>year</td>
<td><code>extract(year FROM booked_on)</code></td>
</tr>
<tr>
<td>domain of an address</td>
<td><code>split_part(email, &#39;@&#39;, 2)</code></td>
</tr>
</tbody></table></div>
<p><code>GROUP BY 1</code> means: by the first column of the <code>SELECT</code> list. That is handy when it is a long expression.</p>
<h2 id="s-filtering-groups">Filtering groups</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Works on</th>
<th>Runs</th>
</tr>
</thead>
<tbody><tr>
<td><code>WHERE</code></td>
<td>single rows</td>
<td>before the grouping</td>
</tr>
<tr>
<td><code>HAVING</code></td>
<td>whole groups</td>
<td>after the grouping</td>
</tr>
</tbody></table></div>
<pre><code class="language-sql">SELECT origin, count(*)
FROM shipments
WHERE weight_kg &gt; 5000        -- first: only heavy ones
GROUP BY origin
HAVING count(*) &gt;= 10         -- then: only large groups
ORDER BY count(*) DESC;
</code></pre>
<p><code>WHERE count(*) &gt; 10</code> is an error, because at that moment nothing has been counted yet.</p>
<p>This pattern is the heart of many alarms: take the failed logins of the last hour, group them by address, keep the groups with more than 20. That is password guessing.</p>
<h2 id="s-groups-and-joins">Groups and joins</h2>
<p>Join first, then group. To get the total per customer, group by the <strong>id</strong> and the name. Two customers can have the same name, and then grouping by the name alone would add them up.</p>
<p>Two traps:</p>
<ul>
<li><strong>Zeros disappear.</strong> An inner join leaves out customers without a shipment. With <code>LEFT JOIN</code> they stay, but then <code>count(*)</code> says 1, because their row is there. Count a column of the right table: <code>count(s.id)</code>.</li>
<li><strong>Totals grow.</strong> If a row finds two partners, it is counted twice. Joining customers with shipments <strong>and</strong> with something else that has many rows multiplies them. When a sum looks too high, look at the rows without the <code>sum</code>.</li>
</ul>
<h2 id="s-can-this-number-be-right">Can this number be right?</h2>
<p>Before you hand a number over:</p>
<ol>
<li>Does the sum of all groups fit the total? <code>131 + 7 + ...</code> must be 150.</li>
<li>How many rows have no value in that column? Compare <code>count(*)</code> with <code>count(column)</code>.</li>
<li>Is one huge value pulling the average up? Look at <code>min</code> and <code>max</code>, or at the middle value: <code>percentile_cont(0.5) WITHIN GROUP (ORDER BY price)</code>.</li>
</ol>
<p>An average hides the exception, and in security the exception is what you are looking for.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/functions-aggregate.html" target="_blank" rel="noopener noreferrer">Aggregate functions</a></li>
<li><a href="https://www.postgresql.org/docs/16/queries-table-expressions.html#QUERIES-GROUP" target="_blank" rel="noopener noreferrer">GROUP BY and HAVING</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/92/final" target="_blank" rel="noopener noreferrer">NIST SP 800-92, about working with logs</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"06-subqueries",title:"Questions inside questions",summary:"Use the answer of one query in the next one. Compare two lists to find people who should no longer have a badge, rank rows, and climb a tree of managers.",track:"core",difficulty:"advanced",estimated_minutes:50,tags:["sql","subquery","cte","window","recursive"],objectives:["Use a query inside another one","Compare two lists with EXCEPT and UNION","Give a long query steps with WITH","Rank and add up with window functions","Follow a chain with a recursive query"],standards:{nist:["SP 800-53 AC-2"],cwe:[]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","tablewright","guide"],open:["terminal"],banner:!1,notify:{title:"Who can still open our doors?",body:"Mary: the door system sent us its list. It is in harbour as the table badges. I have a bad feeling that some people on it do not work here.",icon:"report"},sql:{db:"harbour",sets:["core","staff"],run:`CREATE TABLE badges (code text PRIMARY KEY, holder text NOT NULL, active boolean NOT NULL);
INSERT INTO badges VALUES ('B-101','Mary Oakley',true),('B-102','Paige Riley',true),('B-103','Martin Olson',true),('B-104','Lily Bright',true),('B-105','Tyler Lane',true),('B-107','Iris Dawson',true),('B-108','Otis Bell',true),('B-109','Peter Webb',true),('B-110','Helen Mason',true),('B-111','Simon Kerr',true),('B-112','Jason Reed',false),('B-113','Carol Morgan',true),('B-114','Ben Archer',true),('B-115','Summer Intern',true);
`}},checks:[{id:"avg",title:"Show the `name` of the ships whose `capacity` is above the average, in one statement",type:"simulated_state",condition:"result(SELECT name FROM ships WHERE capacity > (SELECT avg(capacity) FROM ships)) && ranLike(/avg\\s*\\(/i)",see:{t:"Subqueries",id:"s-subqueries"},near:[{k:"cmd",re:"where\\s+capacity\\s*>\\s*avg",fl:"i",html:"An aggregate is not allowed in <code>WHERE</code>. Put a whole query in brackets there."},{k:"cmd",re:"capacity\\s*>\\s*\\d{4,}",fl:"",html:"You typed the number yourself. Tomorrow there is a new ship, and it is wrong. Let the server work it out."}],hints:["First write a query for the average alone. Then put it into brackets behind the sign.","<code>capacity &gt; (SELECT avg(capacity) FROM ships)</code>","<code>SELECT name FROM ships WHERE capacity &gt; (SELECT avg(capacity) FROM ships);</code>"],learnHtml:"<code>WHERE</code> sees one row at a time, so it cannot know an average. A <strong>subquery</strong> in brackets works it out first, and gives back one number. The rest of the statement uses it as if you had typed the number yourself.",answer:{cmds:["psql harbour","SELECT name FROM ships WHERE capacity > (SELECT avg(capacity) FROM ships);"]},titleHtml:"Show the <code>name</code> of the ships whose <code>capacity</code> is above the average, in one statement"},{id:"inn",title:"Show the `name` of the customers who have ever sent `tea`, each one once",type:"simulated_state",condition:"result(SELECT name FROM customers WHERE id IN (SELECT customer_id FROM shipments WHERE cargo = 'tea'))",see:{t:"Subqueries",id:"s-subqueries"},near:[{k:"cmd",re:"join\\s+shipments",fl:"i",html:"The join repeats customers with several shipments of tea. Use <code>IN</code>, or add <code>DISTINCT</code>."},{k:"cmd",re:"in\\s*\\(select\\s+id\\s",fl:"i",html:"The inner query must return numbers of customers: <code>customer_id</code>."}],hints:["Which numbers stand in <code>customer_id</code> for shipments with tea? That is the inner query.","<code>WHERE id IN (SELECT customer_id FROM shipments WHERE cargo = &#39;tea&#39;)</code>","<code>SELECT name FROM customers WHERE id IN (SELECT customer_id FROM shipments WHERE cargo = &#39;tea&#39;);</code>"],learnHtml:"A subquery with one column works as a list for <code>IN</code>. Each customer is checked once, so nobody appears twice. A join would show a customer again for every shipment of tea.",answer:{cmds:["SELECT name FROM customers WHERE id IN (SELECT customer_id FROM shipments WHERE cargo = 'tea');"]},titleHtml:"Show the <code>name</code> of the customers who have ever sent <code>tea</code>, each one once"},{id:"trap",title:"The Merlin has never carried anything. How many rows does `SELECT name FROM ships WHERE id NOT IN (SELECT ship_id FROM shipments);` find?",type:"answer_submitted",prompt:"Number",accept:["0","zero","none"],see:{t:"EXISTS, and the trap in NOT IN",id:"s-exists-and-the-trap-in-not-in"},near:[{k:"ans",v:"1",html:"That is what it should find. Run it and see what it really finds."}],hints:["Type the statement as it is, and look at the last line of the answer.","The last line says how many rows were found.","It finds <strong>0</strong> rows, although the Merlin should be there."],learnHtml:"Some shipments have no ship, so the inner list contains NULL. Is 9 in a list with an unknown value? Nobody can say no. So the answer is unknown for every ship, and nothing comes back. There is no warning.",answer:{v:"0"},titleHtml:"The Merlin has never carried anything. How many rows does <code>SELECT name FROM ships WHERE id NOT IN (SELECT ship_id FROM shipments);</code> find?"},{id:"exists",title:"Write it so that it works: show the `name` of the ships without any shipment",type:"simulated_state",condition:"result(SELECT name FROM ships x WHERE NOT EXISTS (SELECT 1 FROM shipments s WHERE s.ship_id = x.id))",see:{t:"EXISTS, and the trap in NOT IN",id:"s-exists-and-the-trap-in-not-in"},near:[{k:"cmd",re:"not exists\\s*\\(\\s*select[^)]*from shipments\\s*\\w*\\s*\\)",fl:"i",html:"The inner query always finds something. Connect it with the outer one: <code>WHERE s.ship_id = x.id</code>."},{k:"cmd",re:"where\\s+name\\s*=\\s*'Merlin'",fl:"i",html:"You already knew the answer. Let the query find it."}],hints:["For each ship, ask if there is a shipment that belongs to it.","<code>WHERE NOT EXISTS (SELECT 1 FROM shipments s WHERE s.ship_id = x.id)</code>, and call the ships <code>x</code>.","<code>SELECT name FROM ships x WHERE NOT EXISTS (SELECT 1 FROM shipments s WHERE s.ship_id = x.id);</code>"],learnHtml:"<code>NOT EXISTS</code> asks a question with a clear yes or no: is there a shipment with this ship? NULL cannot confuse it. Make it a habit for every &quot;is not there&quot;. Your report on forgotten accounts depends on it.",answer:{cmds:["SELECT name FROM ships x WHERE NOT EXISTS (SELECT 1 FROM shipments s WHERE s.ship_id = x.id);"]},titleHtml:"Write it so that it works: show the <code>name</code> of the ships without any shipment"},{id:"except",title:"Who has an active badge, but is not in the staff table? Show the names",type:"simulated_state",condition:"result(SELECT holder FROM badges WHERE active EXCEPT SELECT first_name || ' ' || last_name FROM staff)",see:{t:"Comparing two lists",id:"s-comparing-two-lists"},near:[{k:"cmd",re:"from badges\\s+except",fl:"i",html:"Jason Reed is in the list, but his badge is off already. Look only at active badges."},{k:"cmd",re:"except\\s+select\\s+first_name\\s*,",fl:"i",html:"Both sides need the same number of columns. Join the two names to one text."}],hints:["The first query lists the active holders. The second lists the staff as full names.","<code>SELECT holder FROM badges WHERE active EXCEPT SELECT ... FROM staff</code>","<code>SELECT holder FROM badges WHERE active EXCEPT SELECT first_name || &#39; &#39; || last_name FROM staff;</code>"],learnHtml:"<code>EXCEPT</code> takes the first list and removes everything that is also in the second. The names must look the same on both sides, so join first and last name of the staff to one text. What is left is a list of people who can open a door and should not.",answer:{cmds:["SELECT holder FROM badges WHERE active EXCEPT SELECT first_name || ' ' || last_name FROM staff;"]},titleHtml:"Who has an active badge, but is not in the staff table? Show the names"},{id:"other",title:"Now the other way round: who works here, but has no badge at all?",type:"answer_submitted",prompt:"Full name",accept:["Nell Quinn","Nell"],see:{t:"Comparing two lists",id:"s-comparing-two-lists"},near:[{k:"ans",v:"Peter Webb",html:"He has a badge and does not work here. Now you need somebody who works here and has no badge."}],hints:["Swap the two queries.","The staff comes first now, then <code>EXCEPT</code>, then the holders.","<code>SELECT first_name || &#39; &#39; || last_name FROM staff EXCEPT SELECT holder FROM badges;</code> shows <strong>Nell Quinn</strong>."],learnHtml:"Always look in both directions. Somebody who works here without a badge has to come in somehow, perhaps right behind a colleague. That is called tailgating, and it is how strangers get in as well.",answer:{v:"Nell Quinn"},titleHtml:"Now the other way round: who works here, but has no badge at all?"},{id:"union",title:"Make one list from two tables: the name of every ship and of every customer, 28 rows",type:"simulated_state",condition:"result(SELECT name FROM ships UNION ALL SELECT name FROM customers)",see:{t:"Comparing two lists",id:"s-comparing-two-lists"},near:[{k:"cmd",re:"from ships\\s*,\\s*customers",fl:"i",html:"A comma combines every ship with every customer. Use <code>UNION ALL</code> between two queries."}],hints:["Two short queries, and two words between them.","<code>SELECT name FROM ships</code>, then <code>UNION ALL</code>, then the same for the customers.","<code>SELECT name FROM ships UNION ALL SELECT name FROM customers;</code>"],learnHtml:"<code>UNION ALL</code> puts one result under the other. <code>UNION</code> does the same, but it removes rows that are there twice, which costs time and sometimes hides something. If you want all rows, say <code>ALL</code>.",answer:{cmds:["SELECT name FROM ships UNION ALL SELECT name FROM customers;"]},titleHtml:"Make one list from two tables: the name of every ship and of every customer, 28 rows"},{id:"cte",title:"Use `WITH` to add up the `price` per customer first. Then show the name and the total of those above 14000",type:"simulated_state",condition:"result(WITH t AS (SELECT customer_id, sum(price) AS total FROM shipments GROUP BY customer_id) SELECT c.name, t.total FROM t JOIN customers c ON c.id = t.customer_id WHERE t.total > 14000) && ranLike(/^\\s*with\\s+\\w+/i)",see:{t:"WITH: one step after the other",id:"s-with-one-step-after-the-other"},near:[{k:"cmd",re:"having\\s+sum",fl:"i",html:"That works without steps. Now write it with <code>WITH</code>, and use <code>WHERE</code> in the second part."},{k:"cmd",re:"^with[^;]*\\)\\s*;",fl:"i",html:"After the bracket the main query must follow. Do not close with a semicolon yet."}],hints:["First step: the sum per <code>customer_id</code>. Second step: join the names, and filter.","<code>WITH totals AS (SELECT customer_id, sum(price) AS total FROM shipments GROUP BY customer_id)</code> and then a normal <code>SELECT</code> from <code>totals</code>.","<code>WITH t AS (SELECT customer_id, sum(price) AS total FROM shipments GROUP BY customer_id) SELECT c.name, t.total FROM t JOIN customers c ON c.id = t.customer_id WHERE t.total &gt; 14000;</code>"],learnHtml:"<code>WITH</code> gives the first step a name. The main query reads it like a table. You can run the inner part alone to check it, and the whole thing reads from top to bottom, like a recipe.",answer:{cmds:["WITH t AS (SELECT customer_id, sum(price) AS total FROM shipments GROUP BY customer_id)","SELECT c.name, t.total FROM t JOIN customers c ON c.id = t.customer_id WHERE t.total > 14000;"]},titleHtml:"Use <code>WITH</code> to add up the <code>price</code> per customer first. Then show the name and the total of those above 14000"},{id:"rank",title:"Show `first_name`, `team` and the rank by `salary` inside the team, the best paid with 1",type:"simulated_state",condition:"result(SELECT first_name, team, rank() OVER (PARTITION BY team ORDER BY salary DESC) FROM staff)",see:{t:"Window functions",id:"s-window-functions"},near:[{k:"cmd",re:"over\\s*\\(\\s*order by salary desc\\s*\\)",fl:"i",html:"That is one ranking for the whole company. Add <code>PARTITION BY team</code>."},{k:"cmd",re:"partition by team order by salary\\s*\\)",fl:"i",html:"Now the lowest salary has rank 1. Add <code>DESC</code>."}],hints:["The function is <code>rank()</code>, and then comes the word <code>OVER</code> with brackets.","<code>rank() OVER (PARTITION BY team ORDER BY salary DESC)</code>","<code>SELECT first_name, team, rank() OVER (PARTITION BY team ORDER BY salary DESC) FROM staff;</code>"],learnHtml:"A window function gives every row a number that depends on its neighbours. <code>PARTITION BY</code> starts again for each team, <code>ORDER BY</code> says what counts as first. No row disappears, unlike with <code>GROUP BY</code>.",answer:{cmds:["SELECT first_name, team, rank() OVER (PARTITION BY team ORDER BY salary DESC) FROM staff;"]},titleHtml:"Show <code>first_name</code>, <code>team</code> and the rank by <code>salary</code> inside the team, the best paid with 1"},{id:"one",title:"Show only the `first_name` and the `team` of the best paid person of each team",type:"simulated_state",condition:"result(SELECT first_name, team FROM (SELECT *, rank() OVER (PARTITION BY team ORDER BY salary DESC) AS r FROM staff) x WHERE r = 1)",see:{t:"Window functions",id:"s-window-functions"},near:[{k:"cmd",re:"where\\s+rank\\s*\\(",fl:"i",html:"A window function is not allowed in <code>WHERE</code>. Put the query in brackets first, and filter outside."},{k:"cmd",re:"select\\s+first_name\\s*,\\s*team\\s*,\\s*max",fl:"i",html:"With <code>max</code> you lose the name that belongs to it. Use the rank."}],hints:["Make the last query a table of its own, and give the rank a name.","<code>FROM (SELECT first_name, team, rank() OVER (...) AS r FROM staff) x WHERE r = 1</code>","<code>SELECT first_name, team FROM (SELECT first_name, team, rank() OVER (PARTITION BY team ORDER BY salary DESC) AS r FROM staff) x WHERE r = 1;</code>"],learnHtml:"The rank does not exist yet when <code>WHERE</code> runs. So put the query with the rank into brackets, or into a <code>WITH</code>, and filter from outside. &quot;The newest entry of each group&quot; is solved the same way, and it is asked all the time.",answer:{cmds:["SELECT first_name, team FROM (SELECT first_name, team, rank() OVER (PARTITION BY team ORDER BY salary DESC) AS r FROM staff) x WHERE r = 1;"]},titleHtml:"Show only the <code>first_name</code> and the <code>team</code> of the best paid person of each team"},{id:"run",title:"Add up the `price` of the shipments in the order of their `id`. With which `ref` does the running total pass 100000?",type:"answer_submitted",prompt:"Reference",accept:["HB-26-0095"],see:{t:"Window functions",id:"s-window-functions"},near:[{k:"ans",v:"HB-26-0150",html:"That is the last shipment. Look for the first row where the total is above 100000."}],hints:["<code>sum(price) OVER (ORDER BY id)</code> is the running total. Give it a name.","Put it into brackets, keep the rows with a total above 100000, and take the first one.","<code>SELECT ref, total FROM (SELECT id, ref, sum(price) OVER (ORDER BY id) AS total FROM shipments) x WHERE total &gt; 100000 ORDER BY id LIMIT 1;</code> shows <strong>HB-26-0095</strong>."],learnHtml:"<code>sum</code> with <code>OVER (ORDER BY id)</code> adds up from the first row to the present one. That is a running total. Filter it from outside, and take the first row that is above the limit.",answer:{v:"HB-26-0095"},titleHtml:"Add up the <code>price</code> of the shipments in the order of their <code>id</code>. With which <code>ref</code> does the running total pass 100000?"},{id:"tree",title:"Show the `first_name` of everybody who works under Tyler (id 5), directly or further down",type:"simulated_state",condition:"result(SELECT first_name FROM staff WHERE id IN (6, 7, 12)) && ranLike(/recursive/i)",see:{t:"Recursive queries",id:"s-recursive-queries"},near:[{k:"cmd",re:"where\\s+id\\s*=\\s*5",fl:"i",html:"Then Tyler himself is in the list. Start with <code>manager_id = 5</code>."},{k:"cmd",re:"^with\\s+below",fl:"i",html:"A query that uses itself needs the word <code>RECURSIVE</code> after <code>WITH</code>."}],hints:["The start is <code>WHERE manager_id = 5</code>. The step joins <code>staff</code> with what was found so far.","<code>WITH RECURSIVE below AS (start UNION step) SELECT first_name FROM below;</code> The step is <code>SELECT s.id, s.first_name FROM staff s JOIN below b ON s.manager_id = b.id</code>.","<code>WITH RECURSIVE below AS (SELECT id, first_name FROM staff WHERE manager_id = 5 UNION SELECT s.id, s.first_name FROM staff s JOIN below b ON s.manager_id = b.id) SELECT first_name FROM below;</code>"],learnHtml:"You do not know how deep the tree is, so a fixed number of joins does not help. A recursive query starts with the people right below Tyler, and then looks for the people below those, until a round finds nobody.",answer:{cmds:["WITH RECURSIVE below AS (SELECT id, first_name FROM staff WHERE manager_id = 5","UNION SELECT s.id, s.first_name FROM staff s JOIN below b ON s.manager_id = b.id)","SELECT first_name FROM below;"]},titleHtml:"Show the <code>first_name</code> of everybody who works under Tyler (id 5), directly or further down"}],flags:[],quiz:[{id:"q1",prompt:"Why can `x NOT IN (SELECT y ...)` return nothing at all?",options:["The list has too many values for one single statement","A NULL among the y makes every answer unknown","NOT IN works with texts, but not with whole numbers"],correct:1,explanation:"Use `NOT EXISTS`, or leave the NULL values out in the inner query.",promptHtml:"Why can <code>x NOT IN (SELECT y ...)</code> return nothing at all?",optionsHtml:["The list has too many values for one single statement","A NULL among the y makes every answer unknown","NOT IN works with texts, but not with whole numbers"],explHtml:"Use <code>NOT EXISTS</code>, or leave the NULL values out in the inner query."},{id:"q2",prompt:"What does `EXCEPT` give you?",options:["All rows of both","The rows of the first query that are not in the second","An error if the lists differ","The rows that are in both"],correct:1,explanation:"It answers: what is here, but not there? For the other direction, swap the two queries. `INTERSECT` gives the rows that are in both.",promptHtml:"What does <code>EXCEPT</code> give you?",optionsHtml:["All rows of both","The rows of the first query that are not in the second","An error if the lists differ","The rows that are in both"],explHtml:"It answers: what is here, but not there? For the other direction, swap the two queries. <code>INTERSECT</code> gives the rows that are in both."},{id:"q3",prompt:"How does a window function differ from GROUP BY?",options:["It keeps every row and adds a number to it","It works only with columns that hold a date or a time","It reads the table again for each row of the result"],correct:0,explanation:"GROUP BY makes one row out of many. A window function looks at the neighbours of a row, and the row stays.",promptHtml:"How does a window function differ from GROUP BY?",optionsHtml:["It keeps every row and adds a number to it","It works only with columns that hold a date or a time","It reads the table again for each row of the result"],explHtml:"GROUP BY makes one row out of many. A window function looks at the neighbours of a row, and the row stays."},{id:"q4",prompt:"What ends a recursive query?",options:["A step that finds no new rows","A fixed limit of 100 steps","The word END after the last step"],correct:0,explanation:"If the data has a circle and you use UNION ALL, it never ends. `UNION` without ALL drops rows that were there before, and stops.",promptHtml:"What ends a recursive query?",optionsHtml:["A step that finds no new rows","A fixed limit of 100 steps","The word END after the last step"],explHtml:"If the data has a circle and you use UNION ALL, it never ends. <code>UNION</code> without ALL drops rows that were there before, and stops."}],groups:[{title:"A query in brackets",checks:["avg","inn","trap","exists"]},{title:"Two lists",checks:["except","other","union"]},{title:"Step by step",checks:["cte","rank","one","run","tree"]}],walk:`<ol>
<li>Compare <code>capacity</code> with a subquery in brackets.</li>
<li><code>WHERE id IN (SELECT customer_id FROM shipments WHERE cargo = &#39;tea&#39;)</code></li>
<li>Run the query with <code>NOT IN</code> and count.</li>
<li>Use <code>NOT EXISTS</code>, or a left join.</li>
<li>Two queries with <code>EXCEPT</code> between them. Join the names of the staff to one text.</li>
<li>Swap the two sides.</li>
<li><code>UNION ALL</code></li>
<li><code>WITH t AS (...) SELECT ...</code></li>
<li><code>rank() OVER (PARTITION BY team ORDER BY salary DESC)</code></li>
<li>Put it into a subquery, and keep rank 1.</li>
<li><code>sum(price) OVER (ORDER BY id)</code></li>
<li><code>WITH RECURSIVE</code>, with the start <code>manager_id = 5</code>.</li>
</ol>
`,lessonHtml:`<p>Some questions need two steps. Which ships are larger than the average? You must know the average first. Who has a badge but no job? You need two lists. SQL can use the result of one query as a part of another one, so one statement can do several steps.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Subqueries: a query inside a query</li>
<li>How to compare two lists</li>
<li><code>WITH</code>, for queries that people can still read</li>
<li>Window functions: ranks and running totals</li>
<li>Recursive queries, for trees and chains</li>
</ul>
<h2 id="s-subqueries">Subqueries</h2>
<p>A <strong>subquery</strong> stands in brackets. What it returns decides where it may stand.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Returns</th>
<th>Use it like</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>one value</td>
<td>a number or text</td>
<td><code>WHERE capacity &gt; (SELECT avg(capacity) FROM ships)</code></td>
</tr>
<tr>
<td>one column</td>
<td>a list</td>
<td><code>WHERE id IN (SELECT customer_id FROM shipments)</code></td>
</tr>
<tr>
<td>rows</td>
<td>a table</td>
<td><code>FROM (SELECT ...) AS x</code></td>
</tr>
<tr>
<td>anything or nothing</td>
<td>a yes or no</td>
<td><code>WHERE EXISTS (SELECT 1 FROM ...)</code></td>
</tr>
</tbody></table></div>
<p><code>WHERE capacity &gt; avg(capacity)</code> is not allowed, because <code>WHERE</code> looks at one row at a time. The subquery works out the average first.</p>
<p><code>IN</code> with a subquery gives every customer once, no matter how many shipments fit. A join would repeat the customer for each one.</p>
<h2 id="s-exists-and-the-trap-in-not-in">EXISTS, and the trap in NOT IN</h2>
<pre><code class="language-sql">SELECT name FROM customers c
WHERE EXISTS (SELECT 1 FROM shipments s WHERE s.customer_id = c.id);
</code></pre>
<p><code>EXISTS</code> is true as soon as the inner query finds one row. The inner query uses <code>c.id</code> from the outer one, so it asks again for each customer. What stands in its <code>SELECT</code> list does not matter, so people write <code>1</code>.</p>
<p>For &quot;is not there&quot;, use <strong><code>NOT EXISTS</code></strong>. <code>NOT IN</code> has a trap: if the list contains a single <strong>NULL</strong>, the server can never be sure that a value is not in it. The answer is unknown for every row, and you get <strong>nothing</strong>, without an error. A check for forgotten accounts that reports &quot;nothing found&quot; for this reason is worse than no check.</p>
<h2 id="s-comparing-two-lists">Comparing two lists</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>UNION</code></td>
<td>rows of both queries, duplicates removed</td>
</tr>
<tr>
<td><code>UNION ALL</code></td>
<td>rows of both queries, all of them. Faster</td>
</tr>
<tr>
<td><code>INTERSECT</code></td>
<td>rows that are in both</td>
</tr>
<tr>
<td><code>EXCEPT</code></td>
<td>rows of the first one that are <strong>not</strong> in the second</td>
</tr>
</tbody></table></div>
<p>Both queries need the same number of columns, with types that fit. The names come from the first one. <code>ORDER BY</code> stands once, at the very end.</p>
<p>Compare lists in <strong>both directions</strong>. &quot;Has a badge, but does not work here&quot; is a risk: somebody can still get in. &quot;Works here, but has no badge&quot; is only a nuisance, but it may also mean that this person walks in with somebody else. Such a comparison is called an <strong>access review</strong>, and rules like ISO 27001 ask for it on a regular basis.</p>
<h2 id="s-with-one-step-after-the-other">WITH: one step after the other</h2>
<pre><code class="language-sql">WITH totals AS (
  SELECT customer_id, sum(price) AS total
  FROM shipments
  GROUP BY customer_id
)
SELECT c.name, t.total
FROM totals t
JOIN customers c ON c.id = t.customer_id
WHERE t.total &gt; 14000;
</code></pre>
<p><code>WITH</code> gives a subquery a name, before the main query starts. The name is valid in this one statement. The official term is <strong>common table expression</strong>, short CTE. You can write several, with commas between them, and each one can use those before it. Long queries become a list of small steps, and you can test each step alone.</p>
<h2 id="s-window-functions">Window functions</h2>
<p><code>GROUP BY</code> melts many rows into one. A <strong>window function</strong> keeps every row and adds a number that depends on its neighbours.</p>
<pre><code class="language-sql">SELECT first_name, team, salary,
       rank() OVER (PARTITION BY team ORDER BY salary DESC) AS place
FROM staff;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>OVER ( )</code></td>
<td>makes it a window function</td>
</tr>
<tr>
<td><code>PARTITION BY team</code></td>
<td>start again for each team</td>
</tr>
<tr>
<td><code>ORDER BY salary DESC</code></td>
<td>the order inside the window</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Function</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>row_number()</code></td>
<td>1, 2, 3, 4</td>
</tr>
<tr>
<td><code>rank()</code></td>
<td>1, 2, 2, 4: equal values share a place</td>
</tr>
<tr>
<td><code>lag(x)</code>, <code>lead(x)</code></td>
<td>the value in the row before, or after</td>
</tr>
<tr>
<td><code>sum(x) OVER (ORDER BY id)</code></td>
<td>a running total</td>
</tr>
</tbody></table></div>
<p><code>lag</code> finds gaps in a log: the time of this line minus the time of the line before.</p>
<p><code>WHERE</code> cannot use the new column, because it does not exist yet at that moment. Put the query into a subquery or a <code>WITH</code>, and filter outside.</p>
<h2 id="s-recursive-queries">Recursive queries</h2>
<p>A boss has people, and they have people. How many joins do you need? You do not know. A <strong>recursive</strong> query repeats a step until nothing new comes.</p>
<pre><code class="language-sql">WITH RECURSIVE below AS (
  SELECT id, first_name FROM staff WHERE manager_id = 2       -- the start
  UNION
  SELECT s.id, s.first_name                                   -- the step
  FROM staff s JOIN below b ON s.manager_id = b.id
)
SELECT first_name FROM below;
</code></pre>
<p>First the start, then the step again and again, each time with the rows that were just found. The same form follows a chain of processes, folders inside folders, or groups inside groups. In a company with nested groups, that is how you find out who is an administrator in the end.</p>
<p>With <code>UNION ALL</code> and a circle in the data, it would run for ever. <code>UNION</code> stops, because it does not take a row twice.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/functions-subquery.html" target="_blank" rel="noopener noreferrer">Subquery expressions</a></li>
<li><a href="https://www.postgresql.org/docs/16/queries-with.html" target="_blank" rel="noopener noreferrer">WITH queries</a></li>
<li><a href="https://www.postgresql.org/docs/16/tutorial-window.html" target="_blank" rel="noopener noreferrer">Window functions, a tutorial</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"07-changing-data",title:"Changing data safely",summary:"Add, change and remove rows without fear. Build the habits that save you on the day when the WHERE is missing, and import a file that somebody else made.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["sql","insert","update","delete","import"],objectives:["Add rows with INSERT","Change and remove exactly the right rows","Test a change inside a transaction","Import a CSV file and deal with a broken line"],standards:{nist:["SP 800-53 SI-10"],cwe:[]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","tablewright","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Eleven small changes",body:"Simon: here is my list for today. Please be careful, last year a colleague switched off all customers with one line. A file with new customers is in your home folder.",icon:"report"},files:[{path:"/home/learner/new_customers.csv",age:.1,content:`name,city,country,email,since
Malmo Bikes,Malmo,Sweden,ride@malmobikes.example,2026-11-10
Galway Oysters,Galway,Ireland,shell@galwayoysters.example,2026-11-12
Tallinn Toys,Tallinn,Estonia,play@tallinntoys.example,31.11.2026
Bergen Raincoats,Bergen,Norway,dry@bergenraincoats.example,2026-11-16
`}],sql:{db:"harbour",sets:["core"],run:`CREATE TABLE fuel_prices (port text PRIMARY KEY REFERENCES ports(code), eur numeric(8,2) NOT NULL, noted_on date NOT NULL);
INSERT INTO fuel_prices VALUES ('DEHAM', 598.00, '2026-11-11'), ('NLRTM', 581.50, '2026-11-11'), ('GBLON', 624.00, '2026-11-10');
`}},checks:[{id:"ins",title:"Add a customer: name `Harbour Lab Cafe`, city `Hamburg`, country `Germany`, customer since `2026-11-18`",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM customers WHERE name = 'Harbour Lab Cafe' AND city = 'Hamburg' AND country = 'Germany' AND since = '2026-11-18')",see:{t:"Adding rows",id:"s-adding-rows"},near:[{k:"cmd",re:"insert into customers\\s+values",fl:"i",html:"Without a list of columns the first value goes into <code>id</code>. Name the four columns."},{k:"if",cond:'failedLike(/null value in column "since"/)',html:"The column <code>since</code> must have a value. Add it to both lists."},{k:"if",cond:"sql(SELECT count(*) > 1 FROM customers WHERE name = 'Harbour Lab Cafe')",html:"The cafe is there twice now. Delete one of the two by its <code>id</code>."}],hints:["First the list of columns in brackets, then the values in the same order.","The columns are <code>name, city, country, since</code>. All four values are in single quotes.","<code>INSERT INTO customers (name, city, country, since) VALUES (&#39;Harbour Lab Cafe&#39;, &#39;Hamburg&#39;, &#39;Germany&#39;, &#39;2026-11-18&#39;);</code>"],learnHtml:"<code>INSERT INTO</code> names the table and the columns, <code>VALUES</code> gives the values in the same order. What you leave out gets its default. The <code>id</code> comes from a counter, so never type it yourself.",answer:{cmds:["psql harbour","INSERT INTO customers (name, city, country, since) VALUES ('Harbour Lab Cafe', 'Hamburg', 'Germany', '2026-11-18');"]},titleHtml:"Add a customer: name <code>Harbour Lab Cafe</code>, city <code>Hamburg</code>, country <code>Germany</code>, customer since <code>2026-11-18</code>"},{id:"multi",title:"Add two ports with one statement: `PLGDN`, Gdansk, Poland and `FIHEL`, Helsinki, Finland",type:"simulated_state",condition:"sql(SELECT count(*) = 2 FROM ports WHERE (code, name, country) IN (('PLGDN', 'Gdansk', 'Poland'), ('FIHEL', 'Helsinki', 'Finland'))) && ranLike(/insert\\s+into\\s+ports[^]*PLGDN[^]*FIHEL|insert\\s+into\\s+ports[^]*FIHEL[^]*PLGDN/i)",see:{t:"Adding rows",id:"s-adding-rows"},near:[{k:"if",cond:"failedLike(/ports_pkey/)",html:"One of the two is in the table already. Delete it first, then add both with one statement."},{k:"cmd",re:"insert into ports.*'PLGDN'[^)]*\\)\\s*;",fl:"i",html:"That adds one. The task wants both in a single statement."}],hints:["After the first pair of brackets comes a comma, and then the next pair.","<code>VALUES (&#39;PLGDN&#39;, &#39;Gdansk&#39;, &#39;Poland&#39;), (&#39;FIHEL&#39;, ...)</code>","<code>INSERT INTO ports (code, name, country) VALUES (&#39;PLGDN&#39;, &#39;Gdansk&#39;, &#39;Poland&#39;), (&#39;FIHEL&#39;, &#39;Helsinki&#39;, &#39;Finland&#39;);</code>"],learnHtml:"One <code>INSERT</code> can bring many rows, each in its own brackets. They arrive together or not at all, and the server has less work. If one of them breaks a rule, none is added.",answer:{cmds:["INSERT INTO ports (code, name, country) VALUES ('PLGDN', 'Gdansk', 'Poland'), ('FIHEL', 'Helsinki', 'Finland');"]},titleHtml:"Add two ports with one statement: <code>PLGDN</code>, Gdansk, Poland and <code>FIHEL</code>, Helsinki, Finland"},{id:"ret",title:"Add the ship `Puffin`, a `ferry` with a capacity of 4100, and let the same statement tell you the new `id`",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM ships WHERE name = 'Puffin' AND kind = 'ferry' AND capacity = 4100) && ranLike(/insert\\s+into\\s+ships[^]*returning/i)",see:{t:"Adding rows",id:"s-adding-rows"},near:[{k:"if",cond:"failedLike(/ships_name_key/)",html:"The Puffin is in the table already. Delete it, then add it again with <code>RETURNING id</code>."},{k:"cmd",re:"insert into ships(?!.*returning)",fl:"i",html:"The ship is added, but you do not see its number. Delete it and try again with <code>RETURNING id</code> at the end."}],hints:["A normal <code>INSERT</code>, with one more word and a column at the end.","The columns are <code>name, kind, capacity</code>. The end is <code>RETURNING id</code>.","<code>INSERT INTO ships (name, kind, capacity) VALUES (&#39;Puffin&#39;, &#39;ferry&#39;, 4100) RETURNING id;</code>"],learnHtml:"A program that adds a row often needs its number right away. Asking for the largest id is wrong, because somebody else may have added a row in the meantime. <code>RETURNING</code> gives you the number of <strong>your</strong> row.",answer:{cmds:["INSERT INTO ships (name, kind, capacity) VALUES ('Puffin', 'ferry', 4100) RETURNING id;"]},titleHtml:"Add the ship <code>Puffin</code>, a <code>ferry</code> with a capacity of 4100, and let the same statement tell you the new <code>id</code>"},{id:"upd",title:"`Porto Cork` has a new address: set its email to `rolha@portocork.example`, and nobody else's",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM customers WHERE email = 'rolha@portocork.example' AND name = 'Porto Cork') && sql(SELECT count(*) = 1 FROM customers WHERE email LIKE 'rolha%')",see:{t:"Changing and removing",id:"s-changing-and-removing"},near:[{k:"cmd",re:"update customers set email\\s*=\\s*'[^']*'\\s*;",fl:"i",html:"Without a <code>WHERE</code>, <strong>every</strong> customer has this address now. Press Reset at the top of the lab to start over with fresh data."},{k:"cmd",re:'^\\s*update[^;]*"rolha',fl:"i",html:"The address is a text, so it needs single quotes."},{k:"cmd",re:"set email\\s+=?\\s*rolha",fl:"i",html:"Put the address into single quotes."}],hints:["Find the row of Porto Cork first and note its <code>id</code>.","<code>UPDATE customers SET email = &#39;...&#39; WHERE id = 5;</code>","<code>UPDATE customers SET email = &#39;rolha@portocork.example&#39; WHERE id = 5;</code>"],learnHtml:"Look first, then change. A <code>SELECT</code> with the same condition shows you what will be hit. The best condition for one row is its primary key, because it can never fit two rows.",answer:{cmds:["SELECT id, name, email FROM customers WHERE name = 'Porto Cork';","UPDATE customers SET email = 'rolha@portocork.example' WHERE id = 5;"]},titleHtml:"<code>Porto Cork</code> has a new address: set its email to <code>rolha@portocork.example</code>, and nobody else&#39;s"},{id:"calc",title:"Raise the credit limit of the customers in Germany by 10 percent",type:"simulated_state",condition:"sql(SELECT (SELECT credit_limit FROM customers WHERE id = 3) = 16500 AND (SELECT credit_limit FROM customers WHERE id = 9) = 24200 AND (SELECT credit_limit FROM customers WHERE id = 2) = 45000)",see:{t:"Changing and removing",id:"s-changing-and-removing"},near:[{k:"if",cond:"sql(SELECT credit_limit > 16500 FROM customers WHERE id = 3)",html:"The limit is too high now. Did it run twice? Hansa Glass must have 16500. You can divide by 1.1, or set the two values by hand."},{k:"if",cond:"sql(SELECT credit_limit > 45000 FROM customers WHERE id = 2)",html:"Customers outside Germany were changed too. Divide the others by 1.1 again, with <code>WHERE country &lt;&gt; &#39;Germany&#39;</code>."},{k:"cmd",re:"\\*\\s*0\\.1",fl:"",html:"Times 0.1 is a tenth. Ten percent more is times 1.1."}],hints:["Ten percent more is the old value times 1.1.","<code>SET credit_limit = credit_limit * 1.1</code>, with a condition on the country.","<code>UPDATE customers SET credit_limit = credit_limit * 1.1 WHERE country = &#39;Germany&#39;;</code>"],learnHtml:"The new value may use the old one. This statement is not repeatable: run it twice, and it is 21 percent. So read the answer of the server before you press the arrow key and Enter again.",answer:{cmds:["UPDATE customers SET credit_limit = credit_limit * 1.1 WHERE country = 'Germany';"]},titleHtml:"Raise the credit limit of the customers in Germany by 10 percent"},{id:"oops",title:"Make the famous mistake on purpose: inside a transaction, set `active = false` without a WHERE. Look at the damage, then undo it",type:"simulated_state",condition:"ranLike(/^\\s*update\\s+(public\\.)?customers\\s+set\\s+active\\s*=\\s*(false|'f'|'false'|'no')\\s*;?\\s*$/i) && ranLike(/^\\s*rollback/i) && sql(SELECT count(*) > 15 FROM customers WHERE active)",see:{t:"The habit that saves you",id:"s-the-habit-that-saves-you"},near:[{k:"if",cond:"sql(SELECT count(*) = 0 FROM customers WHERE active)",html:"All customers are switched off for good, because there was no transaction, or it ended with <code>COMMIT</code>. Press Reset at the top of the lab, and start with <code>BEGIN;</code>."},{k:"if",cond:"ranLike(/^\\s*update\\s+customers\\s+set\\s+active/i)",html:"You see the damage. Nobody else does, until you say <code>COMMIT</code>. Type <code>ROLLBACK;</code> now."},{k:"if",cond:"ranLike(/^\\s*begin/i)",html:"The star in the prompt says that a transaction is open. Now make the mistake: <code>UPDATE customers SET active = false;</code>"}],hints:["Three steps: open a transaction, make the mistake, take it back.","<code>BEGIN;</code>, then <code>UPDATE customers SET active = false;</code>. Count the active customers. Then one word brings them back.","<code>BEGIN;</code> then <code>UPDATE customers SET active = false;</code> then <code>SELECT count(*) FROM customers WHERE active;</code> then <code>ROLLBACK;</code>"],learnHtml:"Between <code>BEGIN</code> and <code>COMMIT</code>, only you see your changes. That gives you time to be shocked, and to take it all back. Try it now while it is a game, so that your fingers know it on the day when it is not.",answer:{cmds:["BEGIN;","UPDATE customers SET active = false;","SELECT count(*) FROM customers WHERE active;","ROLLBACK;"]},titleHtml:"Make the famous mistake on purpose: inside a transaction, set <code>active = false</code> without a WHERE. Look at the damage, then undo it"},{id:"from",title:"Put all shipments with the status `booked` on the ship with the id 9, and set them to `loading`, in one statement",type:"simulated_state",condition:"sql(SELECT count(*) = 2 FROM shipments WHERE ship_id = 9 AND status = 'loading') && sql(SELECT count(*) = 0 FROM shipments WHERE status = 'booked') && sql(SELECT count(*) = 131 FROM shipments WHERE status = 'delivered')",see:{t:"Changing and removing",id:"s-changing-and-removing"},near:[{k:"cmd",re:"set ship_id\\s*=\\s*9\\s+and\\s+status",fl:"i",html:"Between two changes stands a comma, not <code>AND</code>. With <code>AND</code> the server reads one long comparison."},{k:"if",cond:"sql(SELECT count(*) > 100 FROM shipments WHERE status = 'loading')",html:"All shipments are loading now. The condition was missing. Press Reset at the top of the lab to start over."},{k:"cmd",re:"update shipments set status = 'loading' where status = 'booked'",fl:"i",html:"Now the shipments are no longer <code>booked</code>, so you cannot find them that way. Look for <code>ship_id IS NULL AND status = &#39;loading&#39;</code>, and mind HB-26-0147, which was there before."}],hints:["Two columns behind <code>SET</code>, and one condition.","<code>SET ship_id = 9, status = &#39;loading&#39;</code>","<code>UPDATE shipments SET ship_id = 9, status = &#39;loading&#39; WHERE status = &#39;booked&#39;;</code>"],learnHtml:"Several columns can change in one go, with commas between them. The condition is checked against the <strong>old</strong> values. So it does not matter that you change the same column that you search for.",answer:{cmds:["UPDATE shipments SET ship_id = 9, status = 'loading' WHERE status = 'booked';"]},titleHtml:"Put all shipments with the status <code>booked</code> on the ship with the id 9, and set them to <code>loading</code>, in one statement"},{id:"del",title:"Delete the row of `Test Customer`",type:"simulated_state",condition:"sql(SELECT count(*) = 0 FROM customers WHERE name = 'Test Customer') && sql(SELECT count(*) >= 18 FROM customers)",see:{t:"Changing and removing",id:"s-changing-and-removing"},near:[{k:"cmd",re:"delete \\* from",fl:"i",html:"<code>DELETE</code> removes whole rows, so there is no star: <code>DELETE FROM customers WHERE ...</code>."},{k:"cmd",re:"delete from customers\\s*;",fl:"i",html:"That means everybody. It fails here only because other tables need the rows. Add a <code>WHERE</code>."}],hints:["Find the <code>id</code> with a <code>SELECT</code> first.","<code>DELETE FROM customers WHERE id = 19;</code>","<code>SELECT id, name FROM customers WHERE name LIKE &#39;Test%&#39;;</code>, then <code>DELETE FROM customers WHERE id = 19;</code>"],learnHtml:"Look, note the <code>id</code>, delete by the <code>id</code>. Test data in a real system is more than untidy. A test account often has a weak password and nobody who watches it.",answer:{cmds:["SELECT id, name FROM customers WHERE name LIKE 'Test%';","DELETE FROM customers WHERE id = 19;"]},titleHtml:"Delete the row of <code>Test Customer</code>"},{id:"fk",title:"Try to delete the customer with the id 4. Which table protects the row?",type:"answer_submitted",prompt:"Table",accept:["shipments"],see:{t:"Changing and removing",id:"s-changing-and-removing"},near:[{k:"ans",v:"customers",html:"That is the table in which you want to delete. Which one still needs the row? Read the line <code>DETAIL</code>."},{k:"ans",v:"shipments_customer_id_fkey",html:"That is the name of the rule. The table is <code>shipments</code>."}],hints:["Try it. It is safe, because the server will refuse.","<code>DELETE FROM customers WHERE id = 4;</code>, then read the line <code>DETAIL</code>.","The key is still referenced from table <strong>shipments</strong>."],learnHtml:"Customer 4 has shipments. If the row disappeared, their <code>customer_id</code> would point to nothing. The foreign key does not allow that. It is a seat belt that somebody put in when the table was made.",answer:{v:"shipments"},titleHtml:"Try to delete the customer with the id 4. Which table protects the row?"},{id:"ups",title:"The fuel price in `DEHAM` is 612.50 since `2026-11-18`. Send an INSERT that updates the row when the port is already in the table",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM fuel_prices WHERE port = 'DEHAM' AND eur = 612.50 AND noted_on = '2026-11-18') && sql(SELECT count(*) = 3 FROM fuel_prices) && ranLike(/on\\s+conflict/i)",see:{t:"Insert or update",id:"s-insert-or-update"},near:[{k:"cmd",re:"^update fuel_prices",fl:"i",html:"That gives the right price. Now do it with an <code>INSERT</code> that also works for a port that is not in the table yet."},{k:"cmd",re:"do nothing",fl:"i",html:"<code>DO NOTHING</code> keeps the old price. You need <code>DO UPDATE SET ...</code>."},{k:"if",cond:"ranLike(/on\\s+conflict/i)",html:"The statement ran. Check the row of DEHAM: is the date changed as well?"}],hints:["Write a normal <code>INSERT</code> first. It fails, because <code>DEHAM</code> is there. What should happen then?","<code>ON CONFLICT (port) DO UPDATE SET eur = excluded.eur, noted_on = excluded.noted_on</code>","<code>INSERT INTO fuel_prices (port, eur, noted_on) VALUES (&#39;DEHAM&#39;, 612.50, &#39;2026-11-18&#39;) ON CONFLICT (port) DO UPDATE SET eur = excluded.eur, noted_on = excluded.noted_on;</code>"],learnHtml:"Is the port in the table or not? With <code>ON CONFLICT</code> you do not have to know. The server tries to insert, and when the key is taken, it updates instead. Both happen in one step, so no other program can get in between.",answer:{cmds:["INSERT INTO fuel_prices (port, eur, noted_on) VALUES ('DEHAM', 612.50, '2026-11-18')","ON CONFLICT (port) DO UPDATE SET eur = excluded.eur, noted_on = excluded.noted_on;"]},titleHtml:"The fuel price in <code>DEHAM</code> is 612.50 since <code>2026-11-18</code>. Send an INSERT that updates the row when the port is already in the table"},{id:"bad",title:"Import `new_customers.csv` with `\\copy`. It fails. Which line of the file is broken?",type:"answer_submitted",prompt:"Number of the line",accept:["4","line 4"],see:{t:"Importing a file",id:"s-importing-a-file"},near:[{k:"ans",v:"3",html:"The line with the names counts as line 1. Look at the number in the line <code>CONTEXT</code>."},{k:"ans",v:"5",html:"The server stopped before that line. Look at the number in the line <code>CONTEXT</code>."},{k:"if",cond:"failedLike(/invalid input syntax for type integer/)",html:"The values went into the wrong columns. Name the five columns in brackets after <code>customers</code>."}],hints:["<code>\\copy customers (...) FROM &#39;new_customers.csv&#39; CSV HEADER</code>. The columns must be in the order of the file.","The columns are <code>name, city, country, email, since</code>. Read the last line of the error.","<code>\\copy customers (name, city, country, email, since) FROM &#39;new_customers.csv&#39; CSV HEADER</code> fails in line <strong>4</strong>."],learnHtml:"<code>\\copy</code> reads a file from your computer and sends it to the table. One bad value stops everything, and no row is added. The line <code>CONTEXT</code> tells you exactly where. The first line of the file, with the names, counts too.",answer:{v:"4"},titleHtml:"Import <code>new_customers.csv</code> with <code>\\copy</code>. It fails. Which line of the file is broken?"},{id:"imp",title:"Correct the date to `2026-11-13` in the file, and import all 4 customers",type:"simulated_state",condition:"sql(SELECT count(*) = 4 AND bool_and(since BETWEEN '2026-11-10' AND '2026-11-16') FROM customers WHERE name IN ('Malmo Bikes', 'Galway Oysters', 'Tallinn Toys', 'Bergen Raincoats'))",see:{t:"Importing a file",id:"s-importing-a-file"},near:[{k:"if",cond:"has(/home/learner/new_customers.csv, /2026-11-13/)",html:"The file is fine now. Run the <code>\\copy</code> again."},{k:"if",cond:"sql(SELECT count(*) > 4 FROM customers WHERE since BETWEEN '2026-11-10' AND '2026-11-16')",html:"Some of them are there twice now. Look for the extra rows and delete them by <code>id</code>."}],hints:["The file can be changed with the editor on the desktop, with <code>nano</code>, or with <code>sed</code>. Inside psql, <code>\\!</code> runs one command of the shell.","<code>\\! sed -i &#39;s/31.11.2026/2026-11-13/&#39; new_customers.csv</code> corrects the date.","Correct the date in the file, then run the <code>\\copy</code> of before again."],learnHtml:"November has 30 days, so somebody typed that date by hand. Ask before you guess, in real life. Here the right day is the 13th. Correct the file and run the same import again. Nothing was added before, so there will be no duplicates.",answer:{cmds:["\\! sed -i 's/31.11.2026/2026-11-13/' new_customers.csv","\\copy customers (name, city, country, email, since) FROM 'new_customers.csv' CSV HEADER"]},titleHtml:"Correct the date to <code>2026-11-13</code> in the file, and import all 4 customers"}],flags:[],quiz:[{id:"q1",prompt:"What does `UPDATE customers SET active = false;` do?",options:["It changes every row of the table","Nothing, because the server insists on a WHERE","It asks you which of the rows you mean"],correct:0,explanation:"Without WHERE, UPDATE and DELETE work on all rows. No question, no warning. Only the number in the answer tells you.",promptHtml:"What does <code>UPDATE customers SET active = false;</code> do?",optionsHtml:["It changes every row of the table","Nothing, because the server insists on a WHERE","It asks you which of the rows you mean"],explHtml:"Without WHERE, UPDATE and DELETE work on all rows. No question, no warning. Only the number in the answer tells you."},{id:"q2",prompt:"What is the safest order before a dangerous change?",options:["Run it at once, and look at the table when it has finished","Ask a colleague to watch, and then run it as fast as you can","SELECT with the same WHERE, then BEGIN, then the change"],correct:2,explanation:"The SELECT shows which rows will be hit. The transaction keeps the door open until you say COMMIT.",promptHtml:"What is the safest order before a dangerous change?",optionsHtml:["Run it at once, and look at the table when it has finished","Ask a colleague to watch, and then run it as fast as you can","SELECT with the same WHERE, then BEGIN, then the change"],explHtml:"The SELECT shows which rows will be hit. The transaction keeps the door open until you say COMMIT."},{id:"q3",prompt:"An import of 5000 lines fails at line 4711. How many rows are in the table now?",options:["4710","4711","5000","None of them"],correct:3,explanation:"One COPY is one statement, and a statement works completely or not at all. That is good: no half import to clean up.",promptHtml:"An import of 5000 lines fails at line 4711. How many rows are in the table now?",optionsHtml:["4710","4711","5000","None of them"],explHtml:"One COPY is one statement, and a statement works completely or not at all. That is good: no half import to clean up."},{id:"q4",prompt:"What does RETURNING do?",options:["It sends the changed rows back to the table they came from","It shows columns of the rows that were changed","It takes the statement back when something went wrong"],correct:1,explanation:"`DELETE ... RETURNING *` even shows you the rows that are gone. Good for a protocol.",promptHtml:"What does RETURNING do?",optionsHtml:["It sends the changed rows back to the table they came from","It shows columns of the rows that were changed","It takes the statement back when something went wrong"],explHtml:"<code>DELETE ... RETURNING *</code> even shows you the rows that are gone. Good for a protocol."},{id:"q5",prompt:"The server answers `UPDATE 0`. What does that mean?",options:["All values of the column are 0 now","It worked, but no row fitted the condition","An error: the table does not exist"],correct:1,explanation:"Always read the number. 0 often means a typing mistake in the condition, and a very large number means a missing one.",promptHtml:"The server answers <code>UPDATE 0</code>. What does that mean?",optionsHtml:["All values of the column are 0 now","It worked, but no row fitted the condition","An error: the table does not exist"],explHtml:"Always read the number. 0 often means a typing mistake in the condition, and a very large number means a missing one."}],groups:[{title:"Add",checks:["ins","multi","ret"]},{title:"Change",checks:["upd","calc","oops","from"]},{title:"Remove",checks:["del","fk","ups"]},{title:"A file from outside",checks:["bad","imp"]}],walk:`<ol>
<li><code>INSERT INTO customers (name, city, country, since) VALUES (...)</code></li>
<li>Two brackets with a comma between them.</li>
<li>The same, with <code>RETURNING id</code> at the end.</li>
<li>Look with <code>SELECT</code>, then <code>UPDATE ... WHERE id = 5</code>.</li>
<li><code>SET credit_limit = credit_limit * 1.1</code>, only once.</li>
<li><code>BEGIN;</code>, the mistake, a <code>SELECT</code>, <code>ROLLBACK;</code></li>
<li>One <code>UPDATE</code> with two columns in <code>SET</code>.</li>
<li>Look, then delete by <code>id</code>.</li>
<li>Read the <code>DETAIL</code> line.</li>
<li><code>INSERT ... ON CONFLICT (port) DO UPDATE SET ...</code></li>
<li>Run <code>\\copy</code>, and read the <code>CONTEXT</code> line.</li>
<li>Leave psql or use a second window, correct the file, and import again.</li>
</ol>
`,lessonHtml:`<p>Reading cannot hurt. Changing can, and a database does what you say, at once and for all rows that fit. Professionals are not people who never make mistakes. They are people with habits that catch the mistake before it counts.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to add rows with <code>INSERT</code></li>
<li>How to change and remove rows with <code>UPDATE</code> and <code>DELETE</code></li>
<li>How to test a change and take it back</li>
<li>How to insert or update in one step</li>
<li>How to import a file</li>
</ul>
<h2 id="s-adding-rows">Adding rows</h2>
<pre><code class="language-sql">INSERT INTO ports (code, name, country)
VALUES (&#39;PLGDN&#39;, &#39;Gdansk&#39;, &#39;Poland&#39;);
</code></pre>
<p>The server answers <code>INSERT 0 1</code>. The last number is the number of rows. (The 0 is a leftover from old times.)</p>
<ul>
<li>Name the columns. Without the list, the values must be in the order of the table, and the statement breaks when somebody adds a column.</li>
<li>Columns that you leave out get their <strong>default</strong>, or NULL. The <code>id</code> counts up by itself, so leave it out.</li>
<li>Several rows: <code>VALUES (...), (...), (...)</code>. That is one statement, much faster than many.</li>
<li>Rows from a query: <code>INSERT INTO archive SELECT * FROM shipments WHERE ...</code></li>
</ul>
<p><code>RETURNING id</code> at the end shows the number that the new row got. It works with <code>UPDATE</code> and <code>DELETE</code> as well.</p>
<h2 id="s-changing-and-removing">Changing and removing</h2>
<pre><code class="language-sql">UPDATE customers SET email = &#39;new@cork.example&#39; WHERE id = 5;
DELETE FROM customers WHERE id = 19;
</code></pre>
<p><strong>Without a <code>WHERE</code>, both work on every row of the table.</strong> There is no question and no warning.</p>
<ul>
<li>Use the primary key in the condition whenever you mean one row. Names can appear twice.</li>
<li>You can calculate with the old value: <code>SET credit_limit = credit_limit * 1.1</code>. Such a statement must run <strong>once</strong>. If you run it again, it adds another 10 percent.</li>
<li>Several columns: <code>SET ship_id = 9, status = &#39;loading&#39;</code>. The condition still sees the old values.</li>
<li><code>TRUNCATE table</code> empties a whole table at once.</li>
</ul>
<p>A row that others point to is protected by the <strong>foreign key</strong>. The server refuses to delete a customer who has shipments: <em>update or delete on table &quot;customers&quot; violates foreign key constraint</em>. The <code>DETAIL</code> line names the table that still needs it.</p>
<h2 id="s-the-habit-that-saves-you">The habit that saves you</h2>
<ol>
<li><strong>Look first.</strong> Write a <code>SELECT</code> with the condition. Are these the rows that you want to change?</li>
<li><strong>Open a transaction</strong> with <code>BEGIN;</code>. The prompt shows a star: <code>harbour=*&gt;</code>.</li>
<li><strong>Run the change</strong> and read the number. You expected 1 and it says <code>UPDATE 20</code>? Stop.</li>
<li><strong>Check</strong> with another <code>SELECT</code>. You see the new state, all others still see the old one.</li>
<li><code>COMMIT;</code> keeps it, <code>ROLLBACK;</code> throws it away.</li>
</ol>
<pre><code>harbour=&gt; BEGIN;
BEGIN
harbour=*&gt; UPDATE customers SET active = false;
UPDATE 20
harbour=*&gt; ROLLBACK;
ROLLBACK
</code></pre>
<p>After <code>COMMIT</code> there is no undo. Then only a backup helps.</p>
<p>Do not leave a transaction open and go for lunch. The rows that you changed are locked, and other people wait.</p>
<p>In Tablewright, switch off <strong>Auto-commit</strong>. Then every change waits for the button Commit.</p>
<h2 id="s-insert-or-update">Insert or update</h2>
<p>Is the row there already? If two programs ask at the same moment, both hear &quot;no&quot;, and both insert. PostgreSQL can do it in one safe step:</p>
<pre><code class="language-sql">INSERT INTO fuel_prices (port, eur, noted_on)
VALUES (&#39;NLRTM&#39;, 590.00, &#39;2026-11-18&#39;)
ON CONFLICT (port) DO UPDATE
SET eur = excluded.eur, noted_on = excluded.noted_on;
</code></pre>
<p><code>ON CONFLICT (port)</code> means: when a row with this port exists. <code>excluded</code> is the row that could not be inserted. <code>DO NOTHING</code> skips it. People call this an <strong>upsert</strong>. MySQL writes <code>ON DUPLICATE KEY UPDATE</code>.</p>
<h2 id="s-importing-a-file">Importing a file</h2>
<pre><code>\\copy customers (name, city) FROM &#39;list.csv&#39; CSV HEADER
</code></pre>
<p><code>HEADER</code> skips the first line. The columns in the brackets must be in the order of the file.</p>
<p>One wrong value stops the whole import, and <strong>nothing</strong> is added:</p>
<pre><code>ERROR:  date/time field value out of range: &quot;31.11.2026&quot;
CONTEXT:  COPY customers, line 4, column since: &quot;31.11.2026&quot;
</code></pre>
<p>The <code>CONTEXT</code> line names the line and the column. Correct the file and start again. Because nothing was imported, you do not get duplicates.</p>
<p>Data from outside is never clean. Wrong dates, spaces at the end, names in the wrong column, and sometimes something nasty on purpose. For real imports, load the file into a table of its own first, check it with queries, and then copy the good rows over.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/sql-insert.html" target="_blank" rel="noopener noreferrer">INSERT, with ON CONFLICT</a></li>
<li><a href="https://www.postgresql.org/docs/16/sql-update.html" target="_blank" rel="noopener noreferrer">UPDATE</a></li>
<li><a href="https://www.postgresql.org/docs/16/sql-copy.html" target="_blank" rel="noopener noreferrer">COPY</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"08-table-design",title:"Designing tables and keys",summary:"Turn a messy visitor list into clean tables. Choose types, set keys, and write rules that no program and no tired person can break.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["sql","create-table","constraints","foreign-key","normalisation"],objectives:["Split one messy table into several clean ones","Choose the right data types","Protect data with constraints","Connect tables with foreign keys","Change a table later"],standards:{nist:["SP 800-53 SI-10"],cwe:["CWE-20"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","tablewright","editor","guide"],open:["terminal"],banner:!1,notify:{title:"Our visitor list is a mess",body:"Mary: the auditors ask who was in the building on 9 November. The list is one big sheet, typed by five people. It is in harbour as visits_raw. Please build something proper.",icon:"report"},sql:{db:"harbour",sets:["core","staff"],run:`CREATE TABLE visits_raw (visitor text, company text, came text, badge text, host text);
INSERT INTO visits_raw VALUES
  ('Kyle Woods', 'Hansa Glass', '2026-11-02 09:10', '12', 'Tyler'),
  ('Kyle Woods', 'hansa glass', '2026-11-09 08:55', '12', 'Tyler'),
  ('Anna Shaw', 'Fire Inspection', '2026-11-09 10:00', '7', 'Paige'),
  ('Phil Brewer', 'Delft Tiles', '2026-11-09 13:30', '7', 'Iris'),
  ('Kyle Woods', ' HANSA GLASS', '2026-11-12 09:05', '21', 'Iris'),
  ('Molly Hart', 'Skagen Clocks', '2026-11-12 11:20', '3', 'Simon'),
  ('Phil Brewer', 'Delft Tiles ', '2026-11-16 14:00', '7', 'Iris'),
  ('Ruth Adams', 'Hansa Glass', '2026-11-17 09:00', '12', 'Tyler');
`}},checks:[{id:"raw",title:"Open `harbour`. Show every different spelling of `company` in the table `visits_raw`, each one once",type:"simulated_state",condition:"result(SELECT DISTINCT company FROM visits_raw)",see:{t:"From one list to several tables",id:"s-from-one-list-to-several-tables"},near:[{k:"cmd",re:"select company from visits_raw",fl:"i",html:"That shows a line for every visit. Add <code>DISTINCT</code> after <code>SELECT</code>."},{k:"cmd",re:"count\\s*\\(\\s*distinct",fl:"i",html:"That gives a number. Show the spellings themselves this time."}],hints:["You want each value once. There is a word for that right after <code>SELECT</code>.","<code>SELECT DISTINCT company</code>, and then the table.","<code>SELECT DISTINCT company FROM visits_raw;</code> Hansa Glass has three forms, and Delft Tiles has two. Some differ only by a space."],learnHtml:"When a fact is typed again and again, it gets several forms. For a person, three spellings are one company. For the server they are three. Look for such things before you design anything, because they tell you what must be stored only once.",answer:{cmds:["psql harbour","SELECT DISTINCT company FROM visits_raw;"]},titleHtml:"Open <code>harbour</code>. Show every different spelling of <code>company</code> in the table <code>visits_raw</code>, each one once"},{id:"comp",title:"Make a table `companies`: an `id` that counts by itself and is the primary key, and a `name` that must be there and is unique",type:"simulated_state",condition:"sql(SELECT (SELECT count(*) FROM information_schema.table_constraints WHERE table_name = 'companies' AND constraint_type = 'PRIMARY KEY') = 1 AND (SELECT count(*) FROM information_schema.table_constraints WHERE table_name = 'companies' AND constraint_type = 'UNIQUE') >= 1 AND (SELECT is_nullable = 'NO' FROM information_schema.columns WHERE table_name = 'companies' AND column_name = 'name') AND (SELECT is_identity = 'YES' OR column_default LIKE 'nextval%' FROM information_schema.columns WHERE table_name = 'companies' AND column_name = 'id'))",see:{t:"Creating a table",id:"s-creating-a-table"},near:[{k:"if",cond:'failedLike(/relation "companies" already exists/)',html:"The table is there already. Remove it with <code>DROP TABLE companies;</code> and make it again."},{k:"if",cond:"ranLike(/create\\s+table\\s+companies/i)",html:"The table exists, but a rule is missing. Compare <code>\\d companies</code> with the task. The <code>id</code> must count by itself, the <code>name</code> needs <code>NOT NULL</code> and <code>UNIQUE</code>."}],hints:["The statement is <code>CREATE TABLE companies ( ... );</code> with one line per column.","<code>id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY</code>, then <code>name text</code> with two rules.","<code>CREATE TABLE companies (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text NOT NULL UNIQUE);</code>"],learnHtml:"A <strong>primary key</strong> is the official name of a row. A number without a meaning is best, because it never has to change. The rules on <code>name</code> make a second Hansa Glass impossible from now on.",answer:{cmds:["CREATE TABLE companies (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text NOT NULL UNIQUE);"]},titleHtml:"Make a table <code>companies</code>: an <code>id</code> that counts by itself and is the primary key, and a <code>name</code> that must be there and is unique"},{id:"fill",title:"Fill `companies` from the raw list, each company once and cleanly written. There are 4",type:"simulated_state",condition:"sql(SELECT count(*) = 4 AND bool_and(name IN ('Hansa Glass', 'Fire Inspection', 'Delft Tiles', 'Skagen Clocks')) FROM companies)",see:{t:"Cleaning while you move",id:"s-cleaning-while-you-move"},near:[{k:"if",cond:"sql(SELECT count(*) > 4 FROM companies)",html:"There are too many. Some spellings are left. Empty the table with <code>DELETE FROM companies;</code> and clean the names with <code>initcap(trim(company))</code>."},{k:"if",cond:"failedLike(/companies_name_key/)",html:"A name came twice, and your rule caught it. Put <code>DISTINCT</code> right after <code>SELECT</code>."}],hints:["<code>INSERT INTO companies (name) SELECT ...</code> without <code>VALUES</code>.","<code>trim</code> removes the spaces, <code>initcap</code> makes a big letter at the start of each word. <code>DISTINCT</code> stands in front.","<code>INSERT INTO companies (name) SELECT DISTINCT initcap(trim(company)) FROM visits_raw;</code>"],learnHtml:"<code>INSERT</code> can take its rows from a <code>SELECT</code>. Repair the values on the way: cut the spaces off, make the letters equal, and remove duplicates <strong>after</strong> that. The unique rule tells you at once if two spellings are left.",answer:{cmds:["INSERT INTO companies (name) SELECT DISTINCT initcap(trim(company)) FROM visits_raw;"]},titleHtml:"Fill <code>companies</code> from the raw list, each company once and cleanly written. There are 4"},{id:"vis",title:"Make a table `visitors`: `id` as before, `full_name` that must be there, and `company_id` that points to `companies`",type:"simulated_state",condition:"sql(SELECT (SELECT count(*) FROM information_schema.table_constraints WHERE table_name = 'visitors' AND constraint_type = 'PRIMARY KEY') = 1 AND (SELECT count(*) FROM information_schema.constraint_column_usage u JOIN information_schema.table_constraints t ON t.constraint_name = u.constraint_name WHERE t.table_name = 'visitors' AND t.constraint_type = 'FOREIGN KEY' AND u.table_name = 'companies') = 1 AND (SELECT is_nullable = 'NO' FROM information_schema.columns WHERE table_name = 'visitors' AND column_name = 'full_name'))",see:{t:"Creating a table",id:"s-creating-a-table"},near:[{k:"if",cond:"ranLike(/create\\s+table\\s+visitors/i)",html:"The table exists, but something is missing. Look at <code>\\d visitors</code>: is there a primary key, a <code>not null</code> at <code>full_name</code>, and a foreign key at the end? <code>DROP TABLE visitors;</code> lets you start again."}],hints:["Three columns: <code>id</code>, <code>full_name</code> and <code>company_id</code>.","<code>company_id integer REFERENCES companies(id)</code>","<code>CREATE TABLE visitors (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, full_name text NOT NULL, company_id integer REFERENCES companies(id));</code>"],learnHtml:"One company has many visitors, so the visitor carries the key. <code>REFERENCES</code> makes it a <strong>foreign key</strong>: the number must exist in <code>companies</code>. The name of the company is not stored here a second time.",answer:{cmds:["CREATE TABLE visitors (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, full_name text NOT NULL, company_id integer REFERENCES companies(id));"]},titleHtml:"Make a table <code>visitors</code>: <code>id</code> as before, <code>full_name</code> that must be there, and <code>company_id</code> that points to <code>companies</code>"},{id:"people",title:"Add the 5 visitors, each one once, with the number of the right company",type:"simulated_state",condition:"sql(SELECT count(*) = 5 AND count(DISTINCT v.full_name) = 5 AND count(*) FILTER (WHERE v.full_name = 'Phil Brewer' AND c.name = 'Delft Tiles') = 1 AND count(*) FILTER (WHERE c.name = 'Hansa Glass') = 2 FROM visitors v JOIN companies c ON c.id = v.company_id)",see:{t:"Cleaning while you move",id:"s-cleaning-while-you-move"},near:[{k:"if",cond:"sql(SELECT count(*) > 5 FROM visitors)",html:"Somebody is there more than once. Empty the table with <code>DELETE FROM visitors;</code> and add <code>DISTINCT</code>."},{k:"if",cond:"sql(SELECT count(*) BETWEEN 1 AND 4 FROM visitors)",html:"Some are missing. Did you clean the name of the company in the join as well?"}],hints:["You need <code>visits_raw</code> and <code>companies</code>, joined on the clean name.","<code>ON c.name = initcap(trim(r.company))</code>. Kyle came three times, so use <code>DISTINCT</code>.","<code>INSERT INTO visitors (full_name, company_id) SELECT DISTINCT r.visitor, c.id FROM visits_raw r JOIN companies c ON c.name = initcap(trim(r.company));</code>"],learnHtml:"The raw list has the name of the company, your table wants its number. A join finds it. The names must be cleaned in the same way, or some visitors find no partner and disappear without a word.",answer:{cmds:["INSERT INTO visitors (full_name, company_id) SELECT DISTINCT r.visitor, c.id","FROM visits_raw r JOIN companies c ON c.name = initcap(trim(r.company));"]},titleHtml:"Add the 5 visitors, each one once, with the number of the right company"},{id:"visits",title:"Make a table `visits`: `id`, a required `visitor_id` whose visits go away with the visitor, a required `came_at` with the present moment as default, `left_at`, and a whole number `badge`",type:"simulated_state",condition:"sql(SELECT (SELECT delete_rule = 'CASCADE' FROM information_schema.referential_constraints r JOIN information_schema.table_constraints t ON t.constraint_name = r.constraint_name WHERE t.table_name = 'visits' LIMIT 1) AND (SELECT is_nullable = 'NO' AND column_default IS NOT NULL AND data_type LIKE 'timestamp%' FROM information_schema.columns WHERE table_name = 'visits' AND column_name = 'came_at') AND (SELECT is_nullable = 'NO' FROM information_schema.columns WHERE table_name = 'visits' AND column_name = 'visitor_id') AND (SELECT data_type LIKE 'timestamp%' FROM information_schema.columns WHERE table_name = 'visits' AND column_name = 'left_at') AND (SELECT data_type IN ('integer', 'smallint') FROM information_schema.columns WHERE table_name = 'visits' AND column_name = 'badge'))",see:{t:"When the parent goes",id:"s-when-the-parent-goes"},near:[{k:"if",cond:"ranLike(/create\\s+table\\s+visits\\b/i)",html:"The table exists, but it does not fit yet. Check with <code>\\d visits</code>: <code>ON DELETE CASCADE</code> at the end, <code>not null</code> and a default at <code>came_at</code>, a timestamp for <code>left_at</code>. <code>DROP TABLE visits;</code> lets you start again."}],hints:["Five columns: <code>id</code>, <code>visitor_id</code>, <code>came_at</code>, <code>left_at</code>, <code>badge</code>. Two of them need <code>NOT NULL</code>.","<code>visitor_id integer NOT NULL REFERENCES visitors(id) ON DELETE CASCADE</code> and <code>came_at timestamptz NOT NULL DEFAULT now()</code>","<code>CREATE TABLE visits (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, visitor_id integer NOT NULL REFERENCES visitors(id) ON DELETE CASCADE, came_at timestamptz NOT NULL DEFAULT now(), left_at timestamptz, badge integer);</code>"],learnHtml:"A visit without a visitor means nothing, so it may go away together with the person. That is <code>ON DELETE CASCADE</code>. A default for <code>came_at</code> means that the reception types less, and that nobody forgets the time.",answer:{cmds:["CREATE TABLE visits (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,","visitor_id integer NOT NULL REFERENCES visitors(id) ON DELETE CASCADE,","came_at timestamptz NOT NULL DEFAULT now(), left_at timestamptz, badge integer);"]},titleHtml:"Make a table <code>visits</code>: <code>id</code>, a required <code>visitor_id</code> whose visits go away with the visitor, a required <code>came_at</code> with the present moment as default, <code>left_at</code>, and a whole number <code>badge</code>"},{id:"chk",title:"There are badges from 1 to 40. Add a rule to `visits` that allows no other number",type:"simulated_state",condition:"sql(SELECT count(*) >= 1 FROM information_schema.check_constraints c JOIN information_schema.constraint_column_usage u ON u.constraint_name = c.constraint_name WHERE u.table_name = 'visits' AND u.column_name = 'badge' AND c.check_clause LIKE '%40%')",see:{t:"Rules: constraints",id:"s-rules-constraints"},near:[{k:"cmd",re:"check\\s+badge",fl:"i",html:"The condition stands in brackets: <code>CHECK (badge BETWEEN 1 AND 40)</code>."},{k:"cmd",re:"alter table visits\\s+check",fl:"i",html:"Between the table and the rule stands the word <code>ADD</code>."}],hints:["<code>ALTER TABLE visits ADD ...</code>","The condition is <code>badge BETWEEN 1 AND 40</code>, in brackets behind the word <code>CHECK</code>.","<code>ALTER TABLE visits ADD CONSTRAINT real_badge CHECK (badge BETWEEN 1 AND 40);</code>"],learnHtml:"A <code>CHECK</code> is a condition that every row must fulfil, for ever and for everybody. You can add it later with <code>ALTER TABLE</code>. Then the server first tests the rows that are already there.",answer:{cmds:["ALTER TABLE visits ADD CONSTRAINT real_badge CHECK (badge BETWEEN 1 AND 40);"]},titleHtml:"There are badges from 1 to 40. Add a rule to <code>visits</code> that allows no other number"},{id:"test",title:"Test the rule: try to add a visit with the badge 99, and let the server refuse it",type:"simulated_state",condition:"failedLike(/visits[^]*violates check constraint/i)",see:{t:"Rules: constraints",id:"s-rules-constraints"},near:[{k:"if",cond:"failedLike(/visits[^]*violates foreign key/i)",html:"That was the other rule. Take a <code>visitor_id</code> that exists. <code>SELECT * FROM visitors;</code> shows them."},{k:"if",cond:"sql(SELECT count(*) > 0 FROM visits WHERE badge > 40)",html:"The server took it, so the rule is not there. Delete the row and add the <code>CHECK</code>."}],hints:["Add a visit for a visitor that exists, with a badge that does not.","<code>INSERT INTO visits (visitor_id, badge) VALUES (1, 99);</code>","<code>INSERT INTO visits (visitor_id, badge) VALUES (1, 99);</code> The server answers: violates check constraint."],learnHtml:"A rule that you never tested is a hope. Try to break it once. The error message names the rule and shows the row that was refused. Nothing is stored.",answer:{cmds:["INSERT INTO visits (visitor_id, badge) VALUES (1, 99);"]},titleHtml:"Test the rule: try to add a visit with the badge 99, and let the server refuse it"},{id:"ghost",title:"Try to add a visit for the visitor 999. What is the name of the rule that stops you?",type:"answer_submitted",prompt:"Name of the constraint",accept:["visits_visitor_id_fkey"],see:{t:"Rules: constraints",id:"s-rules-constraints"},near:[{k:"ans",v:"visits",html:"That is the table. The name of the rule is longer, and ends in <code>fkey</code>."},{k:"ans",v:"real_badge",html:"That rule is about the badge. Use a badge from 1 to 40, and the visitor 999."}],hints:["The same <code>INSERT</code>, with a visitor who does not exist and a badge that is fine.","The name of the rule stands in double quotes at the end of the first line.","<code>INSERT INTO visits (visitor_id, badge) VALUES (999, 5);</code> breaks the rule <strong>visits_visitor_id_fkey</strong>."],learnHtml:"A foreign key is a promise about another table: this number exists there. The server checks it at every insert and every change. Its message names the rule, and the <code>DETAIL</code> line names the missing value.",answer:{v:"visits_visitor_id_fkey"},titleHtml:"Try to add a visit for the visitor 999. What is the name of the rule that stops you?"},{id:"load",title:"Bring the 8 visits over from `visits_raw`, with real times and numbers",type:"simulated_state",condition:"sql(SELECT count(*) = 8 AND count(DISTINCT visitor_id) = 5 AND min(came_at)::date = '2026-11-02' AND sum(badge) = 81 FROM visits)",see:{t:"Cleaning while you move",id:"s-cleaning-while-you-move"},near:[{k:"if",cond:"failedLike(/is of type (timestamp|integer)[^]*but expression is of type text/)",html:"The raw column is a text. Convert it with <code>::timestamptz</code> or <code>::integer</code>."},{k:"if",cond:"sql(SELECT count(*) > 8 FROM visits)",html:"There are more than 8 rows. Did the statement run twice, or is a test row left? <code>DELETE FROM visits;</code> and load again."}],hints:["The columns are <code>visitor_id, came_at, badge</code>. They come from a join of <code>visits_raw</code> and <code>visitors</code>.","<code>SELECT v.id, r.came::timestamptz, r.badge::integer FROM visits_raw r JOIN visitors v ON v.full_name = r.visitor</code>","<code>INSERT INTO visits (visitor_id, came_at, badge) SELECT v.id, r.came::timestamptz, r.badge::integer FROM visits_raw r JOIN visitors v ON v.full_name = r.visitor;</code>"],learnHtml:"Now the visits. The raw columns are texts, your columns have real types. <code>::</code> converts them, and refuses what makes no sense. The join turns the name of the visitor into the number.",answer:{cmds:["INSERT INTO visits (visitor_id, came_at, badge)","SELECT v.id, r.came::timestamptz, r.badge::integer FROM visits_raw r JOIN visitors v ON v.full_name = r.visitor;"]},titleHtml:"Bring the 8 visits over from <code>visits_raw</code>, with real times and numbers"},{id:"alt",title:"The auditors want more: add a column `signed_rules` to `visitors`, a yes or no that is never empty and starts with no",type:"simulated_state",condition:"sql(SELECT data_type = 'boolean' AND is_nullable = 'NO' AND column_default = 'false' FROM information_schema.columns WHERE table_name = 'visitors' AND column_name = 'signed_rules')",see:{t:"Changing a table later",id:"s-changing-a-table-later"},near:[{k:"if",cond:'failedLike(/column "signed_rules"[^]*contains null values/)',html:"The old rows would be empty. Add <code>DEFAULT false</code>."},{k:"if",cond:'failedLike(/column "signed_rules"[^]*already exists/)',html:"The column is there, but with other rules. Drop it with <code>ALTER TABLE visitors DROP COLUMN signed_rules;</code> and add it again."}],hints:["<code>ALTER TABLE visitors ADD COLUMN ...</code>","The type is <code>boolean</code>, with <code>NOT NULL</code> and <code>DEFAULT false</code>.","<code>ALTER TABLE visitors ADD COLUMN signed_rules boolean NOT NULL DEFAULT false;</code>"],learnHtml:"A table grows with its tasks. A new column that must never be empty needs a default, because the rows that are there have to get something. No is the honest start: nobody has signed yet.",answer:{cmds:["ALTER TABLE visitors ADD COLUMN signed_rules boolean NOT NULL DEFAULT false;"]},titleHtml:"The auditors want more: add a column <code>signed_rules</code> to <code>visitors</code>, a yes or no that is never empty and starts with no"},{id:"audit",title:"Answer the auditors: show `full_name`, company and `came_at` of everybody who came on 9 November 2026",type:"simulated_state",condition:"result(SELECT v.full_name, c.name, x.came_at FROM visits x JOIN visitors v ON v.id = x.visitor_id JOIN companies c ON c.id = v.company_id WHERE x.came_at::date = '2026-11-09')",see:{t:"From one list to several tables",id:"s-from-one-list-to-several-tables"},near:[{k:"cmd",re:"came_at\\s*=\\s*'2026-11-09'",fl:"i",html:"That means exactly midnight. Compare the day: <code>came_at::date = &#39;2026-11-09&#39;</code>."},{k:"cmd",re:"from visits_raw",fl:"i",html:"Use your new tables. The old list goes into the bin soon."}],hints:["Start with <code>visits</code>, join <code>visitors</code>, then <code>companies</code>.","The condition is <code>came_at::date = &#39;2026-11-09&#39;</code>.","<code>SELECT v.full_name, c.name, x.came_at FROM visits x JOIN visitors v ON v.id = x.visitor_id JOIN companies c ON c.id = v.company_id WHERE x.came_at::date = &#39;2026-11-09&#39;;</code>"],learnHtml:"This was the question on the first day. With clean tables, it is one query with two joins. Turn the moment into a day for the comparison, or use a range with two ends.",answer:{cmds:["SELECT v.full_name, c.name, x.came_at FROM visits x JOIN visitors v ON v.id = x.visitor_id","JOIN companies c ON c.id = v.company_id WHERE x.came_at::date = '2026-11-09';"]},titleHtml:"Answer the auditors: show <code>full_name</code>, company and <code>came_at</code> of everybody who came on 9 November 2026"},{id:"casc",title:"Kyle Woods asks you to delete his data. Remove him from `visitors`. How many visits are left?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"When the parent goes",id:"s-when-the-parent-goes"},near:[{k:"ans",v:"8",html:"Delete him first, then count. If it is still 8, the key has no <code>ON DELETE CASCADE</code>."},{k:"ans",v:"4",html:"That is the number of visitors that are left. Count the rows of <code>visits</code>."}],hints:["Delete him by his name or his <code>id</code>, then count the rows of <code>visits</code>.","Kyle had 3 of the 8 visits.","<code>DELETE FROM visitors WHERE full_name = &#39;Kyle Woods&#39;;</code>, then <code>SELECT count(*) FROM visits;</code> shows <strong>5</strong>."],learnHtml:"You delete one row in <code>visitors</code>, and his visits go with it, because you decided so with <code>CASCADE</code>. The server only says <code>DELETE 1</code>. It does not mention the other rows, so know your keys before you delete.",answer:{v:"5"},titleHtml:"Kyle Woods asks you to delete his data. Remove him from <code>visitors</code>. How many visits are left?"}],flags:[],quiz:[{id:"q1",prompt:"Why is the name of the company not written into every visit?",options:["It would take the people at the reception too long to type","PostgreSQL does not allow the same text in several rows","The same fact would be stored many times and drift apart"],correct:2,explanation:"Write each fact once and point to it. This is the main idea of normalisation.",promptHtml:"Why is the name of the company not written into every visit?",optionsHtml:["It would take the people at the reception too long to type","PostgreSQL does not allow the same text in several rows","The same fact would be stored many times and drift apart"],explHtml:"Write each fact once and point to it. This is the main idea of normalisation."},{id:"q2",prompt:"Which type do you take for amounts of money?",options:["`numeric(10,2)`","`real` or `double precision`","`text`"],correct:0,explanation:"Floating point numbers are only nearly right: 0.1 + 0.2 gives 0.30000000000000004. `numeric` calculates exactly.",promptHtml:"Which type do you take for amounts of money?",optionsHtml:["<code>numeric(10,2)</code>","<code>real</code> or <code>double precision</code>","<code>text</code>"],explHtml:"Floating point numbers are only nearly right: 0.1 + 0.2 gives 0.30000000000000004. <code>numeric</code> calculates exactly."},{id:"q3",prompt:"The web form already checks the badge number. Why a CHECK in the table as well?",options:["The form becomes faster, because the server does its work","Imports, scripts and psql do not go through the form","It is not needed, as long as the form is never changed"],correct:1,explanation:"The database is the last line of defence, and the only one that nobody can walk around.",promptHtml:"The web form already checks the badge number. Why a CHECK in the table as well?",optionsHtml:["The form becomes faster, because the server does its work","Imports, scripts and psql do not go through the form","It is not needed, as long as the form is never changed"],explHtml:"The database is the last line of defence, and the only one that nobody can walk around."},{id:"q4",prompt:"What does `ON DELETE CASCADE` do?",options:["It makes a copy of the rows before they are deleted","It sets the column in the other rows to NULL","It forbids deleting a row that others point to","It deletes the rows that point to it as well"],correct:3,explanation:"Useful for parts that make no sense alone, and dangerous for things that you must keep, such as invoices. Without it, the server refuses.",promptHtml:"What does <code>ON DELETE CASCADE</code> do?",optionsHtml:["It makes a copy of the rows before they are deleted","It sets the column in the other rows to NULL","It forbids deleting a row that others point to","It deletes the rows that point to it as well"],explHtml:"Useful for parts that make no sense alone, and dangerous for things that you must keep, such as invoices. Without it, the server refuses."},{id:"q5",prompt:"Which value makes a good primary key for people?",options:["A number without a meaning","The email address, because it is unique","The full name, because everybody has one"],correct:0,explanation:"Names repeat, and names and addresses change. A number without a meaning never has to.",promptHtml:"Which value makes a good primary key for people?",optionsHtml:["A number without a meaning","The email address, because it is unique","The full name, because everybody has one"],explHtml:"Names repeat, and names and addresses change. A number without a meaning never has to."}],groups:[{title:"Understand the mess",checks:["raw"]},{title:"Companies and people",checks:["comp","fill","vis","people"]},{title:"Visits with rules",checks:["visits","chk","test","ghost"]},{title:"In use",checks:["load","alt","audit","casc"]}],walk:`<ol>
<li><code>SELECT DISTINCT company FROM visits_raw;</code></li>
<li><code>CREATE TABLE companies (id ..., name text NOT NULL UNIQUE);</code></li>
<li><code>INSERT INTO companies (name) SELECT DISTINCT initcap(trim(company)) FROM visits_raw;</code></li>
<li><code>company_id integer REFERENCES companies(id)</code></li>
<li><code>SELECT DISTINCT</code> with a join on the clean name.</li>
<li><code>visitor_id integer NOT NULL REFERENCES visitors(id) ON DELETE CASCADE</code></li>
<li><code>ALTER TABLE visits ADD CHECK (badge BETWEEN 1 AND 40);</code></li>
<li>An <code>INSERT</code> with 99.</li>
<li>An <code>INSERT</code> with visitor 999. Read the first line of the error.</li>
<li><code>INSERT INTO visits ... SELECT ... FROM visits_raw JOIN visitors ...</code></li>
<li><code>ADD COLUMN signed_rules boolean NOT NULL DEFAULT false</code></li>
<li>Join three tables, and filter by the day.</li>
<li><code>DELETE FROM visitors WHERE full_name = &#39;Kyle Woods&#39;;</code>, then count.</li>
</ol>
`,lessonHtml:`<p>A table lives longer than the program that made it. Mistakes in its design come back for years: names in five spellings, dates that are texts, orders without a customer. A good design makes wrong data <strong>impossible</strong> instead of unlikely. This is cheaper than any clean-up, and it is a part of security too.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to split one big list into tables</li>
<li>Which types to choose</li>
<li>Rules that the database enforces</li>
<li>How foreign keys behave when a row is deleted</li>
<li>How to change a table that is already in use</li>
</ul>
<h2 id="s-from-one-list-to-several-tables">From one list to several tables</h2>
<p>A spreadsheet repeats itself:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>visitor</th>
<th>company</th>
<th>came</th>
<th>badge</th>
</tr>
</thead>
<tbody><tr>
<td>Kyle Woods</td>
<td>Hansa Glass</td>
<td>2 Nov</td>
<td>12</td>
</tr>
<tr>
<td>Kyle Woods</td>
<td>hansa glass</td>
<td>9 Nov</td>
<td>12</td>
</tr>
</tbody></table></div>
<p>Three problems hide in there. The company has two spellings, so a count is wrong. If Kyle changes his job, you must change many lines. And a company without a visit cannot be stored at all.</p>
<p>The cure is called <strong>normalisation</strong>. Two questions lead you there:</p>
<ol>
<li><strong>What are the things?</strong> Companies, visitors, visits. Each kind gets a table.</li>
<li><strong>How many of the one belong to one of the other?</strong></li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Relation</th>
<th>Example</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>one to many</td>
<td>one company, many visitors</td>
<td>the <strong>many</strong> side gets the key: <code>visitors.company_id</code></td>
</tr>
<tr>
<td>many to many</td>
<td>one visit, several areas. One area, many visits</td>
<td>a table in between with two keys</td>
</tr>
<tr>
<td>one to one</td>
<td>a visitor and a parking permit</td>
<td>a key that is also unique</td>
</tr>
</tbody></table></div>
<p>Every fact stands in exactly one place. Everything else points to it.</p>
<h2 id="s-creating-a-table">Creating a table</h2>
<pre><code class="language-sql">CREATE TABLE parking (
  id       integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  plate    text NOT NULL UNIQUE,
  spot     integer CHECK (spot BETWEEN 1 AND 20),
  valid_to date NOT NULL DEFAULT current_date + 30
);
</code></pre>
<p>One line per column: name, type, rules. Names are small letters with an underscore. If you write <code>Parking</code> in the statement, PostgreSQL stores <code>parking</code>.</p>
<p><code>GENERATED ALWAYS AS IDENTITY</code> makes a number that counts by itself. Older code uses the type <code>serial</code> for the same.</p>
<h2 id="s-choosing-types">Choosing types</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Data</th>
<th>Type</th>
<th>Not</th>
</tr>
</thead>
<tbody><tr>
<td>whole numbers</td>
<td><code>integer</code>, <code>bigint</code> for very many</td>
<td></td>
</tr>
<tr>
<td>money</td>
<td><code>numeric(10,2)</code></td>
<td><code>real</code>. 0.1 + 0.2 is not 0.3 there</td>
</tr>
<tr>
<td>text</td>
<td><code>text</code>, or <code>varchar(50)</code> if there is a real limit</td>
<td></td>
</tr>
<tr>
<td>yes or no</td>
<td><code>boolean</code></td>
<td><code>&#39;Y&#39;</code> and <code>&#39;N&#39;</code></td>
</tr>
<tr>
<td>a day</td>
<td><code>date</code></td>
<td><code>text</code></td>
</tr>
<tr>
<td>a moment</td>
<td><code>timestamptz</code>, with time zone</td>
<td><code>timestamp</code>, if the servers are in several countries</td>
</tr>
<tr>
<td>phone numbers, postcodes</td>
<td><code>text</code>. You never calculate with them, and the zero at the start matters</td>
<td><code>integer</code></td>
</tr>
<tr>
<td>network addresses</td>
<td><code>inet</code></td>
<td><code>text</code></td>
</tr>
</tbody></table></div>
<p>With the right type, the server refuses the 31st of November. With <code>text</code>, it takes everything.</p>
<h2 id="s-rules-constraints">Rules: constraints</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Constraint</th>
<th>Promise</th>
</tr>
</thead>
<tbody><tr>
<td><code>NOT NULL</code></td>
<td>there is always a value</td>
</tr>
<tr>
<td><code>UNIQUE</code></td>
<td>no value appears twice. NULL may</td>
</tr>
<tr>
<td><code>PRIMARY KEY</code></td>
<td>unique, never NULL, and the official name of the row</td>
</tr>
<tr>
<td><code>CHECK (...)</code></td>
<td>your own condition, for example <code>CHECK (left_at &gt; came_at)</code></td>
</tr>
<tr>
<td><code>REFERENCES other(id)</code></td>
<td>the row over there exists: a <strong>foreign key</strong></td>
</tr>
<tr>
<td><code>DEFAULT value</code></td>
<td>not a rule, but the value when nobody gives one</td>
</tr>
</tbody></table></div>
<p>The web form may check the same things. But imports, scripts and people with psql do not use the form. <strong>Checks in the form are for the comfort of the user. Checks in the database are for the truth.</strong></p>
<p>The server gives each constraint a name, such as <code>visits_badge_check</code>, and the error message shows it. You can choose the name yourself: <code>CONSTRAINT real_badge CHECK (...)</code>.</p>
<p>A CHECK with a NULL value passes, because the answer is not false. If the value must be there, add <code>NOT NULL</code>.</p>
<h2 id="s-when-the-parent-goes">When the parent goes</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Rule on the foreign key</th>
<th>Deleting the row that others point to</th>
</tr>
</thead>
<tbody><tr>
<td>nothing written (<code>NO ACTION</code>)</td>
<td>refused</td>
</tr>
<tr>
<td><code>ON DELETE CASCADE</code></td>
<td>the rows that point to it are deleted too</td>
</tr>
<tr>
<td><code>ON DELETE SET NULL</code></td>
<td>they stay, and the key becomes empty</td>
</tr>
</tbody></table></div>
<p><code>CASCADE</code> fits for parts that mean nothing alone, such as the lines of an order. For people it can be a help, too: laws like the GDPR in Europe give them the right to have their data deleted, unless you must keep it for another reason. For invoices it would be a disaster. Choose for each key.</p>
<h2 id="s-changing-a-table-later">Changing a table later</h2>
<pre><code class="language-sql">ALTER TABLE visitors ADD COLUMN email text;
ALTER TABLE visitors ALTER COLUMN email SET NOT NULL;
ALTER TABLE visits ADD CONSTRAINT real_badge CHECK (badge BETWEEN 1 AND 40);
ALTER TABLE visits RENAME COLUMN badge TO badge_no;
ALTER TABLE visits DROP COLUMN badge_no;
DROP TABLE visits_raw;
</code></pre>
<p>A new rule is tested against all rows that are there. If one breaks it, the statement fails, and you clean up first. A new column that is <code>NOT NULL</code> needs a <code>DEFAULT</code>, or else the old rows would have nothing.</p>
<h2 id="s-cleaning-while-you-move">Cleaning while you move</h2>
<p>Move data with <code>INSERT INTO ... SELECT</code>, and repair it on the way:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Repair</th>
<th>Expression</th>
</tr>
</thead>
<tbody><tr>
<td>spaces at the ends</td>
<td><code>trim(company)</code></td>
</tr>
<tr>
<td>big and small letters</td>
<td><code>initcap(name)</code>, <code>lower(email)</code></td>
</tr>
<tr>
<td>text to number</td>
<td><code>badge::integer</code></td>
</tr>
<tr>
<td>text to time</td>
<td><code>came::timestamptz</code></td>
</tr>
<tr>
<td>name to number</td>
<td>join with the table that has the name</td>
</tr>
</tbody></table></div>
<p>Check afterwards: same number of rows, no empty keys. Drop the old table only then.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/ddl-constraints.html" target="_blank" rel="noopener noreferrer">Constraints</a></li>
<li><a href="https://www.postgresql.org/docs/16/ddl-alter.html" target="_blank" rel="noopener noreferrer">Changing tables</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: Input validation</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"09-transactions",title:"Transactions and locks",summary:"Two people change the same data at the same moment. Play both of them in two windows, see what the other one sees, run into a deadlock, and free a table that somebody has blocked for hours.",track:"core",difficulty:"advanced",estimated_minutes:50,tags:["sql","transaction","lock","isolation","deadlock"],objectives:["Make several changes happen together or not at all","Explain what other sessions see and when","Recognise a waiting session and find who blocks it","Understand and avoid a deadlock"],standards:{nist:["SP 800-53 SC-5"],cwe:["CWE-362","CWE-833"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","term2","tablewright","guide"],open:["terminal"],banner:!1,notify:{title:"Money moved, but only half of it",body:"Lily: yesterday the program stopped in the middle of a transfer. 500 were gone from one account and never arrived. How can that happen? And why does everything hang since this morning?",icon:"report"},sql:{db:"harbour",sets:["core"],roles:["CREATE ROLE reports LOGIN"],run:`CREATE TABLE accounts (name text PRIMARY KEY, balance numeric(10,2) NOT NULL CHECK (balance >= 0));
INSERT INTO accounts VALUES ('operations', 10000), ('fuel', 2500), ('repairs', 800);
`,admin:"GRANT SELECT, UPDATE ON ships TO reports; GRANT pg_read_all_stats, pg_signal_backend TO learner",ghosts:[{user:"reports",app:"nightly-report",addr:"10.20.4.66",minutes:194,sql:["BEGIN","UPDATE ships SET capacity = capacity WHERE kind = 'ferry'"]}]}},checks:[{id:"move",title:"Move 500 from `operations` to `fuel`: two updates in one transaction, then keep it",type:"simulated_state",condition:"sql(SELECT (SELECT balance FROM accounts WHERE name = 'operations') = 9500 AND (SELECT balance FROM accounts WHERE name = 'fuel') = 3000) && ranLike(/^\\s*(begin|start\\s+transaction)/i)",see:{t:"All or nothing",id:"s-all-or-nothing"},near:[{k:"if",cond:"ranLike(/^\\s*update accounts[^]*fuel/i)",html:"Both updates ran. Is the transaction finished? Without <code>COMMIT;</code> nobody else sees it."},{k:"if",cond:"sql(SELECT sum(balance) <> 13300 FROM accounts)",html:"The total is not 13300 any more, so one side is missing. You can set the balances by hand: 9500 and 3000."}],hints:["Open the transaction, take away here, add there, and keep it.","<code>UPDATE accounts SET balance = balance - 500 WHERE name = &#39;operations&#39;;</code> and the other one with a plus.","<code>BEGIN;</code>, then <code>UPDATE accounts SET balance = balance - 500 WHERE name = &#39;operations&#39;;</code>, then <code>UPDATE accounts SET balance = balance + 500 WHERE name = &#39;fuel&#39;;</code>, then <code>COMMIT;</code>"],learnHtml:"Between <code>BEGIN</code> and <code>COMMIT</code>, the two updates belong together. If the server lost power after the first one, it would take it back at the next start. The total of all accounts is never wrong, not even for a moment.",answer:{cmds:["psql harbour","BEGIN;","UPDATE accounts SET balance = balance - 500 WHERE name = 'operations';","UPDATE accounts SET balance = balance + 500 WHERE name = 'fuel';","COMMIT;"]},titleHtml:"Move 500 from <code>operations</code> to <code>fuel</code>: two updates in one transaction, then keep it"},{id:"abort",title:"Try to move 900 from `repairs`, which has only 800, inside a transaction. Then type `COMMIT;`. What does the server answer?",type:"answer_submitted",prompt:"One word",accept:["ROLLBACK"],see:{t:"All or nothing",id:"s-all-or-nothing"},near:[{k:"ans",v:"COMMIT",html:"That would be the answer without an error. Did the update fail before? Look at what the server really prints."},{k:"ans",v:"ERROR",html:"The error came from the update. What is the answer to <code>COMMIT;</code> after it?"}],hints:["Three statements: begin, the update that fails, commit. Read the last answer.","The prompt with <code>!</code> tells you that the transaction has failed.","After the error, <code>COMMIT;</code> answers <strong>ROLLBACK</strong>."],learnHtml:"The table has a rule: no balance below zero. The update breaks it, and from then on the transaction is lost. The server accepts nothing more, and turns even your <code>COMMIT</code> into its opposite. Half a transaction does not exist.",answer:{v:"ROLLBACK"},titleHtml:"Try to move 900 from <code>repairs</code>, which has only 800, inside a transaction. Then type <code>COMMIT;</code>. What does the server answer?"},{id:"open",title:"In the first window: begin a transaction and set the balance of `fuel` to 0. Do not end it",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM pg_stat_activity WHERE state = 'idle in transaction' AND query ~* 'accounts +set +balance *= *0([^0-9.]|$)')",see:{t:"What the others see",id:"s-what-the-others-see"},near:[{k:"if",cond:"sql(SELECT balance = 0 FROM accounts WHERE name = 'fuel')",html:"It is saved already, because there was no <code>BEGIN</code>. Set <code>fuel</code> back to 3000, then begin a transaction and do it again."}],hints:["<code>BEGIN;</code> and one update. Then stop.","<code>UPDATE accounts SET balance = 0 WHERE name = &#39;fuel&#39;;</code>","<code>BEGIN;</code> then <code>UPDATE accounts SET balance = 0 WHERE name = &#39;fuel&#39;;</code> and leave the window like that."],learnHtml:"Now play two people. The first one changes something and does not finish: a phone rings, or a program hangs. The star in the prompt shows the open transaction. The row <code>fuel</code> is locked from now on.",answer:{cmds:["BEGIN;","UPDATE accounts SET balance = 0 WHERE name = 'fuel';"]},titleHtml:"In the first window: begin a transaction and set the balance of <code>fuel</code> to 0. Do not end it"},{id:"see",title:"Open **Terminal 2** and connect to `harbour` as well. Which balance does `fuel` have there?",type:"answer_submitted",prompt:"Amount",accept:["3000","3000.00","3,000.00"],see:{t:"What the others see",id:"s-what-the-others-see"},near:[{k:"ans",v:"0",html:"That is what the first window sees. Look in Terminal 2."},{k:"ans",v:"2500",html:"That was the balance at the very beginning. You moved 500 to it in the first task."}],hints:["Open Terminal 2 from the desktop and connect with psql as before.","<code>SELECT * FROM accounts;</code> in Terminal 2.","Terminal 2 still shows <strong>3000.00</strong> for <code>fuel</code>, although the first window has set it to 0."],learnHtml:"The second window is another session, like another person at another desk. The server keeps the old version of the row for everybody else until you commit. Reading does not wait, and it never shows unfinished work.",answer:{v:"3000"},titleHtml:"Open <strong>Terminal 2</strong> and connect to <code>harbour</code> as well. Which balance does <code>fuel</code> have there?"},{id:"wait",title:"In Terminal 2, add 100 to the balance of `fuel`. Watch what happens to the window",type:"simulated_state",condition:"sql(SELECT count(*) > 0 FROM pg_stat_activity WHERE wait_event_type = 'Lock')",see:{t:"Locks",id:"s-locks"},near:[{k:"if",cond:"sql(SELECT count(*) = 0 FROM pg_stat_activity WHERE state = 'idle in transaction' AND query ILIKE '%accounts%')",html:"Nobody holds the row. The first window must have an open transaction with an update of <code>fuel</code>."}],hints:["In Terminal 2, run an update of the same row.","<code>UPDATE accounts SET balance = balance + 100 WHERE name = &#39;fuel&#39;;</code>","Type <code>UPDATE accounts SET balance = balance + 100 WHERE name = &#39;fuel&#39;;</code> in <strong>Terminal 2</strong>. The prompt does not come back. That is right."],learnHtml:"Two sessions cannot change the same row at the same time. The second one waits, without a message, and the prompt does not come back. This is what users mean when they say that the program hangs.",answer:{cmds:["[term2] psql harbour","[term2] UPDATE accounts SET balance = balance + 100 WHERE name = 'fuel';"]},titleHtml:"In Terminal 2, add 100 to the balance of <code>fuel</code>. Watch what happens to the window"},{id:"who",title:"In the first window, look at `pg_stat_activity`. What kind of thing does the stuck session wait for? See `wait_event_type`",type:"answer_submitted",prompt:"One word",accept:["Lock"],see:{t:"Locks",id:"s-locks"},near:[{k:"ans",v:"Client",html:"<code>Client</code> means that the server waits for the next command of somebody. Look at the row with your stuck update."},{k:"ans",v:"transactionid",html:"That is the column <code>wait_event</code>. The question is about <code>wait_event_type</code>."}],hints:["The view has a column <code>wait_event_type</code>. Take only the sessions of this database.","<code>SELECT pid, usename, state, wait_event_type, query FROM pg_stat_activity WHERE datname = &#39;harbour&#39;;</code>","The session with the update of <code>fuel</code> waits for a <strong>Lock</strong>."],learnHtml:"<code>pg_stat_activity</code> shows every session, what it does and what it waits for. This is the first place to look when everything hangs. You can ask from the first window, although its transaction is open.",answer:{v:"Lock"},titleHtml:"In the first window, look at <code>pg_stat_activity</code>. What kind of thing does the stuck session wait for? See <code>wait_event_type</code>"},{id:"free",title:"Take back the change in the first window, and see Terminal 2 finish its work",type:"simulated_state",condition:"sql(SELECT balance = 3100 FROM accounts WHERE name = 'fuel') && sql(SELECT count(*) = 0 FROM pg_stat_activity WHERE wait_event_type = 'Lock')",see:{t:"Locks",id:"s-locks"},near:[{k:"if",cond:"sql(SELECT balance = 100 FROM accounts WHERE name = 'fuel')",html:"You committed the 0, and then 100 were added. Set the balance to 3100 to go on."},{k:"if",cond:"sql(SELECT balance = 3000 FROM accounts WHERE name = 'fuel')",html:"The update of Terminal 2 is missing. Run it again: <code>balance + 100</code>."}],hints:["The first window must end its transaction. The change to 0 was wrong anyway.","<code>ROLLBACK;</code> in the first window, and look at Terminal 2.","Type <code>ROLLBACK;</code> in the first window. Terminal 2 answers <code>UPDATE 1</code>."],learnHtml:"The end of the first transaction frees the row. In the same moment, the waiting update goes on, with the balance as it is <strong>now</strong>. After your <code>ROLLBACK</code> that is 3000, so the result is 3100.",answer:{cmds:["ROLLBACK;"]},titleHtml:"Take back the change in the first window, and see Terminal 2 finish its work"},{id:"save",title:"In one transaction: add an account `travel` with 300, set a savepoint, add `party` with 5000, go back to the savepoint, and commit",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM accounts WHERE name = 'travel' AND balance = 300) && sql(SELECT count(*) = 0 FROM accounts WHERE name = 'party') && ranLike(/rollback\\s+(work\\s+|transaction\\s+)?to/i)",see:{t:"All or nothing",id:"s-all-or-nothing"},near:[{k:"if",cond:"failedLike(/SAVEPOINT can only be used in transaction blocks/)",html:"There is no open transaction. Start with <code>BEGIN;</code>."},{k:"if",cond:"sql(SELECT count(*) = 1 FROM accounts WHERE name = 'party')",html:"The party is booked. Delete it, delete <code>travel</code> as well, and try again with <code>ROLLBACK TO</code> before the <code>COMMIT</code>."},{k:"if",cond:"ranLike(/rollback\\s+to/i)",html:"You went back to the mark. Now <code>COMMIT;</code> keeps the account <code>travel</code>."}],hints:["The order is: begin, insert, savepoint, insert, back to the savepoint, commit.","<code>SAVEPOINT a;</code> sets the mark, and <code>ROLLBACK TO a;</code> goes back to it.","<code>BEGIN;</code> <code>INSERT INTO accounts VALUES (&#39;travel&#39;, 300);</code> <code>SAVEPOINT a;</code> <code>INSERT INTO accounts VALUES (&#39;party&#39;, 5000);</code> <code>ROLLBACK TO a;</code> <code>COMMIT;</code>"],learnHtml:"A savepoint is a mark inside a transaction. You can go back to it and keep what came before. Programs use it to try something that may fail, without losing the rest.",answer:{cmds:["BEGIN;","INSERT INTO accounts VALUES ('travel', 300);","SAVEPOINT a;","INSERT INTO accounts VALUES ('party', 5000);","ROLLBACK TO a;","COMMIT;"]},titleHtml:"In one transaction: add an account <code>travel</code> with 300, set a savepoint, add <code>party</code> with 5000, go back to the savepoint, and commit"},{id:"iso",title:"First window: open a `REPEATABLE READ` transaction and add up all balances. Terminal 2: add 1000 to `operations`. First window: add up again, then commit",type:"simulated_state",condition:"ranLike(/repeatable\\s+read/i) && sql(SELECT balance = 10500 FROM accounts WHERE name = 'operations')",see:{t:"What the others see",id:"s-what-the-others-see"},near:[{k:"if",cond:"ranLike(/repeatable\\s+read/i)",html:"The first window is ready. Now add the 1000 in Terminal 2, and then ask for the total again in the first one."}],hints:["The first window starts with <code>BEGIN ISOLATION LEVEL REPEATABLE READ;</code> and reads. Then it is the turn of Terminal 2.","The total is <code>SELECT sum(balance) FROM accounts;</code>. Run it before and after the change in Terminal 2.","First window: <code>BEGIN ISOLATION LEVEL REPEATABLE READ;</code> and <code>SELECT sum(balance) FROM accounts;</code>. Terminal 2: <code>UPDATE accounts SET balance = balance + 1000 WHERE name = &#39;operations&#39;;</code>. First window: the same <code>SELECT</code>, then <code>COMMIT;</code>."],learnHtml:"In a report, page 1 and page 5 must show the same state. <code>REPEATABLE READ</code> freezes the picture at the start of the transaction, for you alone. The others go on working, and you do not disturb them.",answer:{cmds:["BEGIN ISOLATION LEVEL REPEATABLE READ;","SELECT sum(balance) FROM accounts;","[term2] UPDATE accounts SET balance = balance + 1000 WHERE name = 'operations';","SELECT sum(balance) FROM accounts;","COMMIT;"]},titleHtml:"First window: open a <code>REPEATABLE READ</code> transaction and add up all balances. Terminal 2: add 1000 to <code>operations</code>. First window: add up again, then commit"},{id:"sum",title:"Which total did the first window show the second time, inside that transaction?",type:"answer_submitted",prompt:"Amount",accept:["13700","13700.00","13,700.00"],see:{t:"What the others see",id:"s-what-the-others-see"},near:[{k:"ans",v:"14700",html:"That is the total after the <code>COMMIT</code>, or with the normal level. What did the first window show inside the transaction?"}],hints:["Scroll up in the first window. Compare the two totals before the <code>COMMIT</code>.","Both are the same: 9500 and 3100 and 800 and 300.","The second total is <strong>13700</strong> again, although Terminal 2 has added 1000."],learnHtml:"The first window has its own frozen picture. It is not wrong, it is a little old, and it fits together. After <code>COMMIT</code> you see the new state. With the normal level, the second total would have been 1000 higher in the middle of your report.",answer:{v:"13700"},titleHtml:"Which total did the first window show the second time, inside that transaction?"},{id:"dead",title:"Make a deadlock: each window begins a transaction and changes one of `fuel` and `repairs`, then each wants the other one",type:"simulated_state",condition:"failedLike(/deadlock detected/)",see:{t:"Deadlocks",id:"s-deadlocks"},near:[{k:"if",cond:"sql(SELECT count(*) = 1 FROM pg_stat_activity WHERE wait_event_type = 'Lock')",html:"One window waits, so half of the circle is there. Now the other window must ask for the row that the first one holds."},{k:"if",cond:"sql(SELECT count(*) < 3 FROM pg_stat_activity WHERE state LIKE 'idle in transaction%')",html:"Both windows need an open transaction. Each one starts with <code>BEGIN;</code>."}],hints:["First, each window begins a transaction and changes <strong>its own</strong> row. Then each one tries the row of the other.","First window: <code>fuel</code>, Terminal 2: <code>repairs</code>. Then first window: <code>repairs</code>. It waits. Then Terminal 2: <code>fuel</code>.","First window: <code>BEGIN;</code> and an update of <code>fuel</code>. Terminal 2: <code>BEGIN;</code> and an update of <code>repairs</code>. First window: an update of <code>repairs</code>. Terminal 2: an update of <code>fuel</code>."],learnHtml:"Each one holds what the other one needs. Nobody can go on, and waiting does not help. The server finds the circle after a moment and ends one of the two with an error. The other one gets its row and never knows how close it was.",answer:{cmds:["BEGIN;","UPDATE accounts SET balance = balance + 1 WHERE name = 'fuel';","[term2] BEGIN;","[term2] UPDATE accounts SET balance = balance + 1 WHERE name = 'repairs';","UPDATE accounts SET balance = balance + 2 WHERE name = 'repairs';","[term2] UPDATE accounts SET balance = balance + 2 WHERE name = 'fuel';"]},titleHtml:"Make a deadlock: each window begins a transaction and changes one of <code>fuel</code> and <code>repairs</code>, then each wants the other one"},{id:"forup",title:"End both transactions. Then, in the first window, read the row `repairs` in a new transaction and lock it at the same time",type:"simulated_state",condition:"ranLike(/accounts[^;]*for\\s+(no\\s+key\\s+)?update/i)",see:{t:"Race conditions",id:"s-race-conditions"},near:[{k:"if",cond:"failedLike(/current transaction is aborted/)",html:"This window still has the failed transaction. Type <code>ROLLBACK;</code> first."},{k:"cmd",re:"^select .* from accounts where name = 'repairs'\\s*;",fl:"i",html:"That reads, but it does not lock. Add <code>FOR UPDATE</code> before the semicolon."}],hints:["End the open transactions in both windows first, with <code>COMMIT;</code> or <code>ROLLBACK;</code>.","A normal <code>SELECT</code> in a transaction, with two more words at the end.","<code>BEGIN;</code> then <code>SELECT balance FROM accounts WHERE name = &#39;repairs&#39; FOR UPDATE;</code>"],learnHtml:"&quot;Read, think, write&quot; is dangerous when two do it at once. <code>FOR UPDATE</code> locks the row already when you read it. The next one who wants to change it, or to read it for a change, has to wait for you.",answer:{cmds:["COMMIT;","[term2] ROLLBACK;","BEGIN;","SELECT balance FROM accounts WHERE name = 'repairs' FOR UPDATE;"]},titleHtml:"End both transactions. Then, in the first window, read the row <code>repairs</code> in a new transaction and lock it at the same time"},{id:"time",title:"In Terminal 2, set a lock timeout of 2 seconds, then try to change `repairs`",type:"simulated_state",condition:"failedLike(/due to lock timeout/)",see:{t:"Locks",id:"s-locks"},near:[{k:"if",cond:"ranLike(/set\\s+lock_timeout/i)",html:"The timeout is set. If the update worked at once, nobody holds the row. The first window needs an open transaction with <code>FOR UPDATE</code>."},{k:"cmd",re:"set lock_timeout\\s*(=|to)?\\s*2\\s*;",fl:"i",html:"Without a unit, that is 2 milliseconds. Write <code>&#39;2s&#39;</code>."}],hints:["In Terminal 2, change the setting <code>lock_timeout</code>, then send an update.","<code>SET lock_timeout = &#39;2s&#39;;</code>","In Terminal 2: <code>SET lock_timeout = &#39;2s&#39;;</code> then <code>UPDATE accounts SET balance = 0 WHERE name = &#39;repairs&#39;;</code> The answer is: canceling statement due to lock timeout."],learnHtml:"Waiting for ever is a bad plan for a program. With a timeout, it gets an error after two seconds, and can tell the user to try again. The first window still holds the row, so this must fail now.",answer:{cmds:["[term2] SET lock_timeout = '2s';","[term2] UPDATE accounts SET balance = 0 WHERE name = 'repairs';"]},titleHtml:"In Terminal 2, set a lock timeout of 2 seconds, then try to change <code>repairs</code>"},{id:"kill",title:"Somebody has kept a transaction open for hours. Find the session and end it",type:"simulated_state",condition:"sql(SELECT count(*) = 0 FROM pg_stat_activity WHERE usename = 'reports')",see:{t:"Locks",id:"s-locks"},near:[{k:"cmd",re:"pg_cancel_backend",fl:"i",html:"That stops a running statement. This session does not run anything, it only holds its transaction. You need <code>pg_terminate_backend</code>."},{k:"if",cond:"failedLike(/terminating connection due to administrator command/)",html:"You ended your own session, and psql has connected again. Look at the column <code>usename</code> before you choose a <code>pid</code>."}],hints:["Look for the state <code>idle in transaction</code>, and at the time in <code>xact_start</code>.","<code>SELECT pid, usename, application_name, xact_start, state FROM pg_stat_activity WHERE state = &#39;idle in transaction&#39;;</code> shows the program <code>nightly-report</code>. Then use its <code>pid</code>.","<code>SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE usename = &#39;reports&#39;;</code>"],learnHtml:"A session that is <code>idle in transaction</code> for hours blocks others and keeps old rows alive. Look who it is and since when, before you do anything. Ending it takes its open work back, so nothing half done stays behind.",answer:{cmds:["SELECT pid, usename, application_name, xact_start, state FROM pg_stat_activity WHERE state LIKE 'idle in%';","SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE usename = 'reports';"]},titleHtml:"Somebody has kept a transaction open for hours. Find the session and end it"}],flags:[],quiz:[{id:"q1",prompt:"A program sends two updates without BEGIN and crashes after the first one. What is in the table?",options:["Neither of the two changes","Only the first change","Both changes, after the restart"],correct:1,explanation:"Without BEGIN, every statement is a transaction of its own and is kept at once. That is how half a transfer happens.",promptHtml:"A program sends two updates without BEGIN and crashes after the first one. What is in the table?",optionsHtml:["Neither of the two changes","Only the first change","Both changes, after the restart"],explHtml:"Without BEGIN, every statement is a transaction of its own and is kept at once. That is how half a transfer happens."},{id:"q2",prompt:"Session A has changed a row and not committed. What does a SELECT in session B show?",options:["An error","The old value, at once","It waits until A is done","The new value"],correct:1,explanation:"Readers never see unfinished work, and they do not wait for it either. Only somebody who wants to change the same row has to wait.",promptHtml:"Session A has changed a row and not committed. What does a SELECT in session B show?",optionsHtml:["An error","The old value, at once","It waits until A is done","The new value"],explHtml:"Readers never see unfinished work, and they do not wait for it either. Only somebody who wants to change the same row has to wait."},{id:"q3",prompt:"What does the server do about a deadlock?",options:["It ends one of the two with an error","Nothing. Both wait until somebody notices it","It restarts, and both programs begin again"],correct:0,explanation:"It notices the circle after about a second and picks a victim. The program must be ready to try again.",promptHtml:"What does the server do about a deadlock?",optionsHtml:["It ends one of the two with an error","Nothing. Both wait until somebody notices it","It restarts, and both programs begin again"],explHtml:"It notices the circle after about a second and picks a victim. The program must be ready to try again."},{id:"q4",prompt:"What is a simple way to avoid deadlocks?",options:["All programs work without a primary key","All programs use longer transactions than before","All programs change the rows in the same order"],correct:2,explanation:"If everybody takes A before B, no circle can form. Short transactions help as well.",promptHtml:"What is a simple way to avoid deadlocks?",optionsHtml:["All programs work without a primary key","All programs use longer transactions than before","All programs change the rows in the same order"],explHtml:"If everybody takes A before B, no circle can form. Short transactions help as well."},{id:"q5",prompt:"Two people click on the last ticket at the same moment. The program reads the number, then writes it back. What is the danger called?",options:["A race condition","A buffer overflow","SQL injection"],correct:0,explanation:"Both read 1, both sell it. `SELECT ... FOR UPDATE`, or one UPDATE with a condition, makes the second one wait. Attackers send such requests at the same moment on purpose, to use a voucher twice.",promptHtml:"Two people click on the last ticket at the same moment. The program reads the number, then writes it back. What is the danger called?",optionsHtml:["A race condition","A buffer overflow","SQL injection"],explHtml:"Both read 1, both sell it. <code>SELECT ... FOR UPDATE</code>, or one UPDATE with a condition, makes the second one wait. Attackers send such requests at the same moment on purpose, to use a voucher twice."}],groups:[{title:"All or nothing",checks:["move","abort"]},{title:"Two windows",checks:["open","see","wait","who","free"]},{title:"Finer control",checks:["save","iso","sum"]},{title:"Trouble",checks:["dead","forup","time","kill"]}],walk:`<ol>
<li><code>BEGIN;</code>, two updates, <code>COMMIT;</code></li>
<li><code>BEGIN;</code>, an update that breaks the rule, <code>COMMIT;</code></li>
<li><code>BEGIN;</code>, set <code>fuel</code> to 0, and leave it.</li>
<li>Open <strong>Terminal 2</strong>, <code>psql harbour</code>, and read the balance.</li>
<li>Send the update there. The window waits.</li>
<li>Query <code>pg_stat_activity</code> in the first window.</li>
<li><code>ROLLBACK;</code> in the first window.</li>
<li><code>SAVEPOINT</code>, and <code>ROLLBACK TO</code>.</li>
<li><code>BEGIN ISOLATION LEVEL REPEATABLE READ;</code></li>
<li>Compare the two totals.</li>
<li>Four updates, crosswise.</li>
<li><code>SELECT ... FOR UPDATE;</code></li>
<li><code>SET lock_timeout = &#39;2s&#39;;</code></li>
<li>Look for <code>idle in transaction</code>, then <code>pg_terminate_backend</code>.</li>
</ol>
<p>This simulation shows the locks on rows and tables that you meet every day. The real server knows a few more kinds.</p>
`,lessonHtml:`<p>A database serves hundreds of people at once. They read and change the same rows, sometimes in the same millisecond, and computers crash in the worst moment. <strong>Transactions</strong> are the reason why the numbers are right in the end. If a program does not use them properly, somebody can order for free.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to tie several changes together</li>
<li>What other sessions see of your work</li>
<li>What a lock is, and how to find who holds it</li>
<li>How a deadlock happens, and how to avoid it</li>
<li>How to end a session that blocks everybody</li>
</ul>
<h2 id="s-all-or-nothing">All or nothing</h2>
<p>A transfer is two changes: less here, more there. If the power fails between them, money is lost. So put both into one <strong>transaction</strong>:</p>
<pre><code class="language-sql">BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE name = &#39;operations&#39;;
UPDATE accounts SET balance = balance + 500 WHERE name = &#39;fuel&#39;;
COMMIT;
</code></pre>
<p>The server promises four things. Together they are called <strong>ACID</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Letter</th>
<th>Word</th>
<th>Promise</th>
</tr>
</thead>
<tbody><tr>
<td>A</td>
<td>atomic</td>
<td>all changes happen, or none</td>
</tr>
<tr>
<td>C</td>
<td>consistent</td>
<td>all rules hold at the end</td>
</tr>
<tr>
<td>I</td>
<td>isolated</td>
<td>nobody sees half of it</td>
</tr>
<tr>
<td>D</td>
<td>durable</td>
<td>after <code>COMMIT</code> it survives a power cut</td>
</tr>
</tbody></table></div>
<p>Without <code>BEGIN</code>, every statement is a transaction of its own. That is called <strong>autocommit</strong>.</p>
<p><strong>After an error</strong> in a transaction, the server refuses everything else: <em>current transaction is aborted, commands ignored until end of transaction block</em>. The prompt shows an exclamation mark: <code>harbour=!&gt;</code>. Even if you type <code>COMMIT</code> now, the answer is <code>ROLLBACK</code>. Half a transaction does not exist.</p>
<p>A <strong>savepoint</strong> lets you take back only a part:</p>
<pre><code class="language-sql">SAVEPOINT before_party;
...
ROLLBACK TO before_party;
</code></pre>
<h2 id="s-what-the-others-see">What the others see</h2>
<p>As long as you do not commit, all others see the <strong>old</strong> state. Reading never waits, because the server keeps the old version of the row until nobody needs it any more. This is called <strong>MVCC</strong>, multi-version concurrency control.</p>
<p>How much a transaction notices of the commits of others is its <strong>isolation level</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Level</th>
<th>You see</th>
</tr>
</thead>
<tbody><tr>
<td><code>READ COMMITTED</code> (default)</td>
<td>everything that was committed before the present <strong>statement</strong></td>
</tr>
<tr>
<td><code>REPEATABLE READ</code></td>
<td>the state from the start of your <strong>transaction</strong>, all the time</td>
</tr>
<tr>
<td><code>SERIALIZABLE</code></td>
<td>the same, and the result is as if all transactions had run one after the other</td>
</tr>
</tbody></table></div>
<p><code>BEGIN ISOLATION LEVEL REPEATABLE READ;</code> is right for a report with several queries that must fit together, and for a backup. The price: if you want to change a row that somebody else has changed in the meantime, you get an error and must start again.</p>
<h2 id="s-locks">Locks</h2>
<p>Two sessions cannot change the same row at the same time. The first one <strong>locks</strong> it, the second one <strong>waits</strong> until the first commits or rolls back. The window of the second one stands there. No message.</p>
<p><code>pg_stat_activity</code> is a view with one row for each session:</p>
<pre><code class="language-sql">SELECT pid, usename, state, wait_event_type, xact_start, query
FROM pg_stat_activity
WHERE datname = &#39;harbour&#39;;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Look for</th>
</tr>
</thead>
<tbody><tr>
<td><code>state</code></td>
<td><code>active</code> works, <code>idle</code> rests, <strong><code>idle in transaction</code></strong> has forgotten to finish</td>
</tr>
<tr>
<td><code>wait_event_type</code></td>
<td><code>Lock</code> means: waits for somebody else</td>
</tr>
<tr>
<td><code>xact_start</code></td>
<td>when the open transaction began</td>
</tr>
</tbody></table></div>
<p><code>pg_blocking_pids(1234)</code> tells you who blocks the session 1234.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>SELECT ... FOR UPDATE</code></td>
<td>reads a row and locks it, for &quot;read, think, then change&quot;</td>
</tr>
<tr>
<td><code>SET lock_timeout = &#39;2s&#39;;</code></td>
<td>do not wait longer than that</td>
</tr>
<tr>
<td><code>SELECT pg_cancel_backend(1234);</code></td>
<td>stops the running statement of that session</td>
</tr>
<tr>
<td><code>SELECT pg_terminate_backend(1234);</code></td>
<td>ends the whole session. Its open transaction is taken back</td>
</tr>
</tbody></table></div>
<p>To end sessions of others you must be a superuser or a member of <code>pg_signal_backend</code>. In real life, first ask who it is.</p>
<p>An open transaction that nobody ends is a danger for the whole system. One forgotten window can stop a shop. An attacker who can open many of them has a simple <strong>denial of service</strong>. Servers therefore set <code>idle_in_transaction_session_timeout</code>.</p>
<h2 id="s-deadlocks">Deadlocks</h2>
<p>Window 1 has <code>fuel</code> and wants <code>repairs</code>. Window 2 has <code>repairs</code> and wants <code>fuel</code>. Each waits for the other, for ever. That is a <strong>deadlock</strong>.</p>
<p>The server notices the circle after about one second, and ends one of the two:</p>
<pre><code>ERROR:  deadlock detected
DETAIL:  Process 21868 waits for ShareLock on transaction 748; blocked by process 21871.
</code></pre>
<p>The other one goes on as if nothing had happened. To avoid it: change rows <strong>always in the same order</strong>, for example sorted by the key, and keep transactions short.</p>
<h2 id="s-race-conditions">Race conditions</h2>
<p>Reading a value, thinking, and writing it back is dangerous when two do it together:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Time</th>
<th>Session 1</th>
<th>Session 2</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>reads: 1 ticket left</td>
<td></td>
</tr>
<tr>
<td>2</td>
<td></td>
<td>reads: 1 ticket left</td>
</tr>
<tr>
<td>3</td>
<td>sells it, writes 0</td>
<td></td>
</tr>
<tr>
<td>4</td>
<td></td>
<td>sells it, writes 0</td>
</tr>
</tbody></table></div>
<p>Both have the last ticket. This is a <strong>race condition</strong> (CWE-362). Vouchers used twice and accounts below zero are the classic results. Two cures:</p>
<ul>
<li>One statement with a condition: <code>UPDATE stock SET n = n - 1 WHERE id = 7 AND n &gt; 0;</code> and then look if it says <code>UPDATE 1</code>.</li>
<li><code>SELECT ... FOR UPDATE</code> in a transaction. The second session waits already when it reads.</li>
</ul>
<p>A rule such as <code>CHECK (balance &gt;= 0)</code> in the table is the last net below.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/tutorial-transactions.html" target="_blank" rel="noopener noreferrer">Transactions, a tutorial</a></li>
<li><a href="https://www.postgresql.org/docs/16/transaction-iso.html" target="_blank" rel="noopener noreferrer">Isolation levels</a></li>
<li><a href="https://www.postgresql.org/docs/16/explicit-locking.html" target="_blank" rel="noopener noreferrer">Locks and deadlocks</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/362.html" target="_blank" rel="noopener noreferrer">CWE-362: race condition</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"10-indexes",title:"Indexes and query plans",summary:"Find out why a query is slow, and make it a hundred times faster with one line. Read the plan of the server, choose the right index, and remove the ones that only cost.",track:"core",difficulty:"advanced",estimated_minutes:45,tags:["sql","index","explain","performance"],objectives:["Read a query plan","Speed up a query with an index","Tell when an index does not help","Use partial and combined and unique indexes","Find indexes that nobody uses"],standards:{nist:["SP 800-53 SC-5"],cwe:["CWE-400"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30"},apps:["terminal","tablewright","guide"],open:["terminal"],banner:!1,notify:{title:"The security dashboard takes forever",body:"Paige: the events table has grown to 50,000 rows, and soon it will be millions. Every search reads all of it. Please find out what is wrong.",icon:"report"},sql:{db:"harbour",sets:["core","events"],run:"CREATE INDEX events_bytes_idx ON events (bytes); CREATE INDEX events_at_idx ON events (at); SELECT count(*) FROM events WHERE at > '2026-11-17 23:00:00+00'; ANALYZE events;"}},checks:[{id:"plan",title:"Open `harbour`. Show how the server would run `SELECT * FROM events WHERE device = 'dev-042';`, without running it",type:"simulated_state",condition:"printed(/Seq Scan on events/) || tw.plan ~ /Seq Scan on events/",see:{t:"Reading a plan",id:"s-reading-a-plan"},near:[{k:"cmd",re:"^select",fl:"i",html:"That runs the query. To see the plan only, put <code>EXPLAIN</code> in front of it."}],hints:["Put one word in front of the statement.","The word is <code>EXPLAIN</code>. The start of the first line tells how the table is read.","<code>EXPLAIN SELECT * FROM events WHERE device = &#39;dev-042&#39;;</code> The plan begins with <code>Seq Scan</code>. That means: read everything."],learnHtml:"<code>EXPLAIN</code> does not run the query. It shows how the server <strong>would</strong> do it. The first word of the plan tells the most important thing: does it read the whole table, or does it look into an index?",answer:{cmds:["psql harbour","EXPLAIN SELECT * FROM events WHERE device = 'dev-042';"]},titleHtml:"Open <code>harbour</code>. Show how the server would run <code>SELECT * FROM events WHERE device = &#39;dev-042&#39;;</code>, without running it"},{id:"waste",title:"Now really run it with `EXPLAIN ANALYZE`. How many rows were read and thrown away?",type:"answer_submitted",prompt:"Number",accept:["49900","49,900","49.900"],see:{t:"Reading a plan",id:"s-reading-a-plan"},near:[{k:"ans",v:"100",html:"Those are the rows that fit. How many did it read for nothing?"},{k:"ans",v:"50000",html:"That is the whole table. The 100 rows that fit were not thrown away."}],hints:["Add a second word after <code>EXPLAIN</code>.","<code>EXPLAIN ANALYZE SELECT ...</code>, then look for <code>Rows Removed by Filter</code>.","The server threw <strong>49900</strong> rows away, to find 100."],learnHtml:"With <code>ANALYZE</code>, the server really runs the query and counts. The line about removed rows is the waste: they were read, checked and thrown away. With ten million rows, that is what makes people wait.",answer:{v:"49900"},titleHtml:"Now really run it with <code>EXPLAIN ANALYZE</code>. How many rows were read and thrown away?"},{id:"make",title:"Make an index on the column `device` of `events`",type:"simulated_state",condition:"sql(SELECT count(*) > 0 FROM pg_indexes WHERE tablename = 'events' AND indexdef LIKE '%(device)')",see:{t:"With an index",id:"s-with-an-index"},near:[{k:"cmd",re:"create index on device",fl:"i",html:"After <code>ON</code> comes the table. The column stands in brackets: <code>ON events (device)</code>."},{k:"cmd",re:"create index\\s+\\w+\\s+events",fl:"i",html:"The word <code>ON</code> is missing before the table."}],hints:["The statement names the table, and the column in brackets.","<code>CREATE INDEX</code> and then an optional name, <code>ON events (device)</code>.","<code>CREATE INDEX events_device_idx ON events (device);</code>"],learnHtml:"An index keeps the values of one column in sorted order, with the place of each row. You make it once. From then on, the server keeps it up to date and uses it by itself when it helps.",answer:{cmds:["CREATE INDEX events_device_idx ON events (device);"]},titleHtml:"Make an index on the column <code>device</code> of <code>events</code>"},{id:"again",title:"Show the plan of the same query again. The server must use your index now",type:"simulated_state",condition:"printed(/Index Scan (on|using) \\S+[^\\n]*(\\n[^\\n]*){0,2}\\(device = 'dev-042'/) || tw.plan ~ /Index Scan (on|using) /",see:{t:"Reading a plan",id:"s-reading-a-plan"},near:[{k:"cmd",re:"^select",fl:"i",html:"The rows are the same as before. Put <code>EXPLAIN</code> in front to see how they were found."},{k:"cmd",re:"like",fl:"i",html:"A pattern is a different question. Ask with <code>device = &#39;dev-042&#39;</code>."}],hints:["Use the arrow key to bring back the statement with <code>EXPLAIN</code>.","<code>EXPLAIN SELECT * FROM events WHERE device = &#39;dev-042&#39;;</code> Compare the cost with the one from before.","<code>EXPLAIN ANALYZE SELECT * FROM events WHERE device = &#39;dev-042&#39;;</code> Now the plan has <code>Bitmap Index Scan on events_device_idx</code>."],learnHtml:"The same question, another plan. The server reads a few pages instead of all. <code>Bitmap</code> means that it first collects all places from the index, and then fetches the rows page by page.",answer:{cmds:["EXPLAIN ANALYZE SELECT * FROM events WHERE device = 'dev-042';"]},titleHtml:"Show the plan of the same query again. The server must use your index now"},{id:"key",title:"Look at the plan for `WHERE id = 4711`. Nobody made an index for it by hand. What is its name?",type:"answer_submitted",prompt:"Name of the index",accept:["events_pkey"],see:{t:"With an index",id:"s-with-an-index"},near:[{k:"ans",v:"events",html:"That is the table. The name of the index stands between <code>using</code> and <code>on</code>."},{k:"ans",v:"Index Scan",html:"That is the kind of scan. The name comes after the word <code>using</code>."}],hints:["Ask for the plan of a search by <code>id</code>.","<code>EXPLAIN SELECT * FROM events WHERE id = 4711;</code> The name stands after <code>using</code>.","The index is called <strong>events_pkey</strong>, for primary key."],learnHtml:"A primary key must be unique. To check that quickly, the server needs an index, so it makes one together with the key. The same happens for <code>UNIQUE</code>. It does <strong>not</strong> happen for foreign keys.",answer:{v:"events_pkey"},titleHtml:"Look at the plan for <code>WHERE id = 4711</code>. Nobody made an index for it by hand. What is its name?"},{id:"useless",title:"Make an index on `kind`, then look at the plan for `kind = 'heartbeat'`. Which scan does the server use?",type:"answer_submitted",prompt:"Name of the scan",accept:["Seq Scan","sequential scan","seqscan","seq"],see:{t:"When an index does not help",id:"s-when-an-index-does-not-help"},near:[{k:"ans",v:"Index Scan",html:"Is that the plan for <code>heartbeat</code>? For <code>alarm</code> the server uses the index, but not for the most common value."}],hints:["Make the index, then ask for the plan of the most common value.","<code>CREATE INDEX ON events (kind);</code> and <code>EXPLAIN SELECT * FROM events WHERE kind = &#39;heartbeat&#39;;</code>","It is still a <strong>Seq Scan</strong>. Try <code>kind = &#39;alarm&#39;</code> as well: there the index is used."],learnHtml:"Two thirds of all events are heartbeats. To fetch them through the index, the server would jump to nearly every page of the table, and read the index as well. It knows from its statistics how common each value is, and reads everything.",answer:{v:"Seq Scan"},titleHtml:"Make an index on <code>kind</code>, then look at the plan for <code>kind = &#39;heartbeat&#39;</code>. Which scan does the server use?"},{id:"part",title:"Alarms are rare and important. Make an index on `at` that contains only the rows with `kind = 'alarm'`",type:"simulated_state",condition:"sql(SELECT count(*) > 0 FROM pg_indexes WHERE tablename = 'events' AND indexdef LIKE '%(at) WHERE (kind = %alarm%')",see:{t:"Special indexes",id:"s-special-indexes"},near:[{k:"cmd",re:"\\(kind\\)\\s*where",fl:"i",html:"Such an index would hold the same word again and again. Index the time: <code>(at)</code>, for the alarms only."},{k:"cmd",re:"create index[^;]*\\(at\\)\\s*;",fl:"i",html:"That index holds all events. Add the condition: <code>WHERE kind = &#39;alarm&#39;</code>."}],hints:["It is a normal index on <code>at</code>, with a condition at the end.","<code>CREATE INDEX ... ON events (at) WHERE ...</code>","<code>CREATE INDEX events_alarm_idx ON events (at) WHERE kind = &#39;alarm&#39;;</code>"],learnHtml:"Why should an index carry 50,000 rows when only 50 of them are interesting? A <strong>partial</strong> index has a <code>WHERE</code>. It is tiny, and an insert of a normal event does not touch it at all.",answer:{cmds:["CREATE INDEX events_alarm_idx ON events (at) WHERE kind = 'alarm';"]},titleHtml:"Alarms are rare and important. Make an index on <code>at</code> that contains only the rows with <code>kind = &#39;alarm&#39;</code>"},{id:"comb",title:"The dashboard shows the 5 newest events of one user. Make one index that fits: first `user_name`, then `at`",type:"simulated_state",condition:"sql(SELECT count(*) > 0 FROM pg_indexes WHERE tablename = 'events' AND indexdef ~ '\\(user_name, at( DESC)?\\)')",see:{t:"Special indexes",id:"s-special-indexes"},near:[{k:"cmd",re:"\\(at,\\s*user_name\\)",fl:"i",html:"That is a phone book sorted by first name. Put <code>user_name</code> first."},{k:"if",cond:"sql(SELECT count(*) > 0 FROM pg_indexes WHERE tablename = 'events' AND indexdef LIKE '%(user_name)')",html:"An index on the user alone finds the rows, but they must be sorted afterwards. Put both columns into one index."}],hints:["Two columns in the same brackets, with a comma. The order matters.","The column with the equals sign comes first, the one for sorting comes second.","<code>CREATE INDEX events_user_at_idx ON events (user_name, at);</code>"],learnHtml:"Think of a phone book: sorted by last name, and inside by first name. An index on <code>(user_name, at)</code> has all events of one user next to each other, already in the order of time. So the server finds the place, reads 5 entries, and is done.",answer:{cmds:["CREATE INDEX events_user_at_idx ON events (user_name, at);"]},titleHtml:"The dashboard shows the 5 newest events of one user. Make one index that fits: first <code>user_name</code>, then <code>at</code>"},{id:"comb2",title:"Prove it: show the plan for the 5 newest events of `paige`. There must be no `Sort` in it",type:"simulated_state",condition:"printed(/Limit[^\\n]*\\n\\s*->\\s+Index Scan[^\\n]*\\n\\s*Index Cond: \\(user_name = 'paige'/) || tw.plan ~ /^Limit[^\\n]*\\n\\s*->\\s+Index Scan/",see:{t:"Reading a plan",id:"s-reading-a-plan"},near:[{k:"cmd",re:"explain(?!.*limit)",fl:"i",html:"Without <code>LIMIT</code>, the server must fetch all events of the user, and another plan is better. Add <code>LIMIT 5</code>."},{k:"cmd",re:"explain(?!.*order by)",fl:"i",html:"The newest ones: you need <code>ORDER BY at DESC</code>."}],hints:["The query needs the condition, the sort by <code>at</code> downwards, and a limit.","<code>SELECT * FROM events WHERE user_name = &#39;paige&#39; ORDER BY at DESC LIMIT 5;</code> with <code>EXPLAIN</code> in front.","<code>EXPLAIN SELECT * FROM events WHERE user_name = &#39;paige&#39; ORDER BY at DESC LIMIT 5;</code>"],learnHtml:"A plan without <code>Sort</code> means that the rows come out of the index in the right order. With <code>LIMIT 5</code>, the server stops after five. It does not matter any more if the user has a hundred events or a million.",answer:{cmds:["EXPLAIN SELECT * FROM events WHERE user_name = 'paige' ORDER BY at DESC LIMIT 5;"]},titleHtml:"Prove it: show the plan for the 5 newest events of <code>paige</code>. There must be no <code>Sort</code> in it"},{id:"fn",title:"`WHERE lower(user_name) = 'mary'` does not use that index. Make one that fits to it",type:"simulated_state",condition:"sql(SELECT count(*) > 0 FROM pg_indexes WHERE tablename = 'events' AND indexdef LIKE '%(lower(user_name)%')",see:{t:"When an index does not help",id:"s-when-an-index-does-not-help"},near:[{k:"cmd",re:"lower\\s*\\(\\s*'mary",fl:"i",html:"The index is for all users, so it needs the column: <code>lower(user_name)</code>."}],hints:["In the brackets of the index stands the same expression as in the query.","<code>(lower(user_name))</code> with the function inside the brackets of the index.","<code>CREATE INDEX events_user_lower_idx ON events (lower(user_name));</code>"],learnHtml:"The index holds the names as they were typed. The query asks for the names after <code>lower( )</code>, and those stand nowhere. So make an index on exactly that expression. A typical case is a login that does not care about big letters.",answer:{cmds:["CREATE INDEX events_user_lower_idx ON events (lower(user_name));"]},titleHtml:"<code>WHERE lower(user_name) = &#39;mary&#39;</code> does not use that index. Make one that fits to it"},{id:"uniq",title:"No two customers may have the same email address, whether it is written big or small. Let an index enforce it",type:"simulated_state",condition:"sql(SELECT count(*) > 0 FROM pg_indexes WHERE tablename = 'customers' AND indexdef LIKE 'CREATE UNIQUE INDEX%(lower(email)%')",see:{t:"Special indexes",id:"s-special-indexes"},near:[{k:"cmd",re:"unique index[^;]*\\(email\\)",fl:"i",html:"That allows <code>Hello@...</code> next to <code>hello@...</code>. Put <code>lower( )</code> around the column."},{k:"cmd",re:"^create index[^;]*lower\\(email\\)",fl:"i",html:"That makes it fast, but not unique. The word <code>UNIQUE</code> is missing."}],hints:["You need one more word between <code>CREATE</code> and <code>INDEX</code>, and an expression in the brackets.","The table is <code>customers</code>, the expression is <code>lower(email)</code>.","<code>CREATE UNIQUE INDEX customers_email_idx ON customers (lower(email));</code>"],learnHtml:"A unique index is a rule and an index in one. With <code>lower( )</code> in it, <code>Hello@x.example</code> and <code>hello@x.example</code> count as the same. Without that, two accounts could have nearly the same address, and one of them could receive the password mail of the other.",answer:{cmds:["CREATE UNIQUE INDEX customers_email_idx ON customers (lower(email));"]},titleHtml:"No two customers may have the same email address, whether it is written big or small. Let an index enforce it"},{id:"drop",title:"One index of `events` was there before you came, and no query has ever used it. Find it in `pg_stat_user_indexes` and remove it",type:"simulated_state",condition:"sql(SELECT to_regclass('events_bytes_idx') IS NULL AND to_regclass('events_at_idx') IS NOT NULL AND to_regclass('events_pkey') IS NOT NULL)",see:{t:"The price",id:"s-the-price"},near:[{k:"if",cond:"sql(SELECT to_regclass('events_at_idx') IS NULL)",html:"The index on <code>at</code> is gone, but it had been used. Make it again with <code>CREATE INDEX events_at_idx ON events (at);</code>."},{k:"if",cond:"failedLike(/cannot drop index events_pkey/)",html:"That one belongs to the primary key. The rule needs it, even if nobody searches with it."}],hints:["The view is <code>pg_stat_user_indexes</code>. The columns are <code>indexrelname</code> and <code>idx_scan</code>.","<code>SELECT indexrelname, idx_scan FROM pg_stat_user_indexes WHERE relname = &#39;events&#39;;</code> Which old one has a 0?","Nobody searches by the number of bytes: <code>DROP INDEX events_bytes_idx;</code>"],learnHtml:"Each index slows down every insert a little. The server counts how often each one has helped. A zero that stays zero for weeks is a candidate. Leave out the ones that you have just made, and those that belong to a key.",answer:{cmds:["SELECT indexrelname, idx_scan FROM pg_stat_user_indexes WHERE relname = 'events';","DROP INDEX events_bytes_idx;"]},titleHtml:"One index of <code>events</code> was there before you came, and no query has ever used it. Find it in <code>pg_stat_user_indexes</code> and remove it"}],flags:[],quiz:[{id:"q1",prompt:"What is an index?",options:["A sorted structure that says where each value is","A rule that says who may read which of the rows","A copy of the whole table that is kept on another disk"],correct:0,explanation:"Like the index at the end of a book: sorted words with page numbers. The book itself stays as it is.",promptHtml:"What is an index?",optionsHtml:["A sorted structure that says where each value is","A rule that says who may read which of the rows","A copy of the whole table that is kept on another disk"],explHtml:"Like the index at the end of a book: sorted words with page numbers. The book itself stays as it is."},{id:"q2",prompt:"What does every index cost?",options:["Nothing at all, as long as nobody uses it","A restart of the server after each change","Space, and work at every change of the table"],correct:2,explanation:"All indexes of a table must be kept up to date. Ten indexes that nobody uses make every insert slower.",promptHtml:"What does every index cost?",optionsHtml:["Nothing at all, as long as nobody uses it","A restart of the server after each change","Space, and work at every change of the table"],explHtml:"All indexes of a table must be kept up to date. Ten indexes that nobody uses make every insert slower."},{id:"q3",prompt:"There is an index on (user_name, at). Which condition can it NOT help with?",options:["`user_name = 'mary' AND at > '2026-11-01'`","`user_name = 'mary'`","`at > '2026-11-01'` alone"],correct:2,explanation:"It is sorted by user first, like a phone book by last name. Looking for a first name alone does not work in it.",promptHtml:"There is an index on (user_name, at). Which condition can it NOT help with?",optionsHtml:["<code>user_name = &#39;mary&#39; AND at &gt; &#39;2026-11-01&#39;</code>","<code>user_name = &#39;mary&#39;</code>","<code>at &gt; &#39;2026-11-01&#39;</code> alone"],explHtml:"It is sorted by user first, like a phone book by last name. Looking for a first name alone does not work in it."},{id:"q4",prompt:"Why did the server ignore the index for `kind = 'heartbeat'`?",options:["Most of the rows fit, so reading everything is cheaper","The index was damaged and had to be built once again","An index works with numbers, and heartbeat is a text"],correct:0,explanation:"An index helps when few rows fit. The planner knows from its statistics how common a value is.",promptHtml:"Why did the server ignore the index for <code>kind = &#39;heartbeat&#39;</code>?",optionsHtml:["Most of the rows fit, so reading everything is cheaper","The index was damaged and had to be built once again","An index works with numbers, and heartbeat is a text"],explHtml:"An index helps when few rows fit. The planner knows from its statistics how common a value is."},{id:"q5",prompt:"What does EXPLAIN ANALYZE do that EXPLAIN does not?",options:["It really runs the statement","It makes the index that is missing","It changes the settings of the planner"],correct:0,explanation:"So be careful with UPDATE and DELETE: `EXPLAIN ANALYZE DELETE ...` really deletes. Put it between BEGIN and ROLLBACK.",promptHtml:"What does EXPLAIN ANALYZE do that EXPLAIN does not?",optionsHtml:["It really runs the statement","It makes the index that is missing","It changes the settings of the planner"],explHtml:"So be careful with UPDATE and DELETE: <code>EXPLAIN ANALYZE DELETE ...</code> really deletes. Put it between BEGIN and ROLLBACK."}],groups:[{title:"Why is it slow?",checks:["plan","waste","make","again"]},{title:"When it helps, and when not",checks:["key","useless"]},{title:"The right index",checks:["part","comb","comb2","fn","uniq"]},{title:"Clean up",checks:["drop"]}],walk:`<ol>
<li>Put <code>EXPLAIN</code> in front of the query.</li>
<li><code>EXPLAIN ANALYZE</code>, and read <code>Rows Removed by Filter</code>.</li>
<li><code>CREATE INDEX ON events (device);</code></li>
<li>The arrow key brings the first statement back.</li>
<li><code>EXPLAIN SELECT * FROM events WHERE id = 4711;</code></li>
<li>An index on <code>kind</code>, and the plan for the most common value.</li>
<li><code>CREATE INDEX ON events (at) WHERE kind = &#39;alarm&#39;;</code></li>
<li><code>CREATE INDEX ON events (user_name, at);</code></li>
<li><code>ORDER BY at DESC LIMIT 5</code> with <code>EXPLAIN</code> in front.</li>
<li><code>CREATE INDEX ON events (lower(user_name));</code></li>
<li><code>CREATE UNIQUE INDEX ON customers (lower(email));</code></li>
<li>Look for <code>idx_scan = 0</code>, then <code>DROP INDEX</code>.</li>
</ol>
<p>The times in this simulation come from your browser. The costs and the choice of the plan follow the rules of the real server closely, but not in every detail.</p>
`,lessonHtml:`<p>A query that takes a millisecond with a thousand rows can take minutes with ten million. The cure is often one line. But which one? The server tells you how it works through a query, if you ask. Slow queries are also a question of security: one search field without an index is enough to bring a server down.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read the plan of a query</li>
<li>What an index is, and when it helps</li>
<li>Which special kinds of indexes are worth knowing</li>
<li>Why too many indexes hurt</li>
<li>How a slow query becomes an attack</li>
</ul>
<h2 id="s-without-an-index">Without an index</h2>
<p>You look for a word in a book that has no index at the end. You read every page. The server does the same and calls it <strong>Seq Scan</strong>, a sequential scan. For a small table that is fine and even the fastest way. For a large one it is a waste:</p>
<pre><code>harbour=&gt; EXPLAIN ANALYZE SELECT * FROM events WHERE device = &#39;dev-042&#39;;
 Seq Scan on events  (cost=0.00..1042.00 rows=100 width=43) (actual time=0.171..14.617 rows=100 loops=1)
   Filter: (device = &#39;dev-042&#39;::text)
   Rows Removed by Filter: 49900
</code></pre>
<p>100 rows were wanted, 49,900 were read for nothing.</p>
<h2 id="s-reading-a-plan">Reading a plan</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>EXPLAIN SELECT ...</code></td>
<td>shows the plan, does not run the query</td>
</tr>
<tr>
<td><code>EXPLAIN ANALYZE SELECT ...</code></td>
<td><strong>runs</strong> it and adds the real times and numbers</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Seq Scan on events</code></td>
<td>reads the whole table</td>
</tr>
<tr>
<td><code>Index Scan using x</code></td>
<td>looks into the index <code>x</code>, then fetches the rows</td>
</tr>
<tr>
<td><code>Bitmap Index Scan</code> and <code>Bitmap Heap Scan</code></td>
<td>the same for many rows: first collects all places, then fetches them page by page</td>
</tr>
<tr>
<td><code>Index Only Scan</code></td>
<td>the index alone was enough</td>
</tr>
<tr>
<td><code>cost=0.00..1042.00</code></td>
<td>an estimate in points, not in seconds. Up to the first row, and up to the last</td>
</tr>
<tr>
<td><code>rows=100</code></td>
<td>how many rows the server expects</td>
</tr>
<tr>
<td><code>actual ... rows=100</code></td>
<td>how many there really were</td>
</tr>
<tr>
<td><code>Rows Removed by Filter</code></td>
<td>read and thrown away</td>
</tr>
</tbody></table></div>
<p>A plan is a tree. The lines that are indented most run first. In Tablewright, the button <strong>Explain</strong> draws it with bars.</p>
<p>If the expected number and the real number are far apart, the statistics are old. <code>ANALYZE events;</code> collects new ones. The server does that by itself as well, after many changes.</p>
<h2 id="s-with-an-index">With an index</h2>
<pre><code class="language-sql">CREATE INDEX events_device_idx ON events (device);
</code></pre>
<p>An index is a second structure beside the table. It holds the values in sorted order, in the form of a tree, and for each value the place of the row. The usual kind is called <strong>B-tree</strong>. In a table with a million rows, it finds a value in about three steps.</p>
<p>The server uses the index by itself. You do not change your query. <code>\\di</code> lists indexes, <code>\\d events</code> shows those of one table, <code>DROP INDEX name;</code> removes one. For a table that is in use, take <code>CREATE INDEX CONCURRENTLY</code>, or else nobody can write while it is built.</p>
<p><strong>A primary key and a <code>UNIQUE</code> rule always bring their own index.</strong> A foreign key does <strong>not</strong>. The column that points to another table often needs one.</p>
<h2 id="s-when-an-index-does-not-help">When an index does not help</h2>
<ul>
<li><strong>Many rows fit.</strong> If two thirds of the table have the value, reading everything is cheaper than jumping around.</li>
<li><strong>The table is small.</strong> A few pages are read faster than an index.</li>
<li><strong>The column is hidden in a function.</strong> <code>WHERE lower(user_name) = &#39;mary&#39;</code> cannot use an index on <code>user_name</code>. The index holds the original text.</li>
<li><strong>The pattern starts with a wildcard.</strong> <code>LIKE &#39;%042&#39;</code> is like looking for all words that <strong>end</strong> in &quot;ing&quot; in a dictionary.</li>
</ul>
<h2 id="s-special-indexes">Special indexes</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Example</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><strong>combined</strong></td>
<td><code>(user_name, at)</code></td>
<td>conditions on the first column, or on both. Sorted by the second one inside the first</td>
</tr>
<tr>
<td><strong>partial</strong></td>
<td><code>(at) WHERE kind = &#39;alarm&#39;</code></td>
<td>a small part of the table that is asked for often</td>
</tr>
<tr>
<td><strong>on an expression</strong></td>
<td><code>(lower(user_name))</code></td>
<td>conditions with exactly that expression</td>
</tr>
<tr>
<td><strong>unique</strong></td>
<td><code>CREATE UNIQUE INDEX ... (lower(email))</code></td>
<td>a rule and an index in one</td>
</tr>
</tbody></table></div>
<p>The order in a combined index matters. <code>(user_name, at)</code> is a phone book: sorted by last name, and by first name inside. It helps with the last name alone, or with both, but not with the first name alone. If the query also sorts by the second column, the rows come out in the right order, and there is no <code>Sort</code> in the plan.</p>
<p>Uniqueness without regard to big and small letters is a matter of security. If <code>Mary@x.lab</code> and <code>mary@x.lab</code> can be two accounts, somebody may take over the mail of another one with a &quot;forgot my password&quot; function.</p>
<h2 id="s-the-price">The price</h2>
<p>Every index needs space, and must be changed with every <code>INSERT</code>, <code>UPDATE</code> and <code>DELETE</code>. So do not make them just in case. The server counts how often each one is used:</p>
<pre><code class="language-sql">SELECT indexrelname, idx_scan
FROM pg_stat_user_indexes
WHERE relname = &#39;events&#39;;
</code></pre>
<p>An index with 0 after some weeks can go. Exceptions are those that belong to a primary key or a unique rule: they work even if nobody searches with them.</p>
<h2 id="s-slow-queries-as-a-weapon">Slow queries as a weapon</h2>
<p>An attacker does not need many computers to stop a shop. A search field that forces the server to read a huge table is enough, if it is sent a few hundred times. This is a <strong>denial of service</strong> through resources (CWE-400). What helps: an index for everything that visitors can search for, a <code>LIMIT</code>, <code>statement_timeout</code>, and a limit on requests for each visitor.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/using-explain.html" target="_blank" rel="noopener noreferrer">Using EXPLAIN</a></li>
<li><a href="https://www.postgresql.org/docs/16/indexes.html" target="_blank" rel="noopener noreferrer">Indexes</a></li>
<li><a href="https://use-the-index-luke.com/" target="_blank" rel="noopener noreferrer">Use The Index, Luke: a free book about SQL performance</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/400.html" target="_blank" rel="noopener noreferrer">CWE-400: uncontrolled resource consumption</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"11-roles",title:"Roles and least privilege",summary:"Decide who may read and change what. Take a dangerous right away from an application, give a colleague exactly the columns that he needs, and close a door that let everybody in without a password.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["sql","roles","grant","least-privilege","row-level-security","pg_hba"],objectives:["Read who may do what","Create roles for groups and people","Grant rights on tables and columns","Limit rows with a policy","Control who may connect and how"],standards:{nist:["SP 800-53 AC-6","SP 800-53 AC-3","SP 800-53 IA-5"],cis:["Control 6"],cwe:["CWE-250","CWE-732"],owasp:["A01:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30",admin:!0},apps:["terminal","tablewright","files","guide"],open:["terminal"],banner:!1,notify:{title:"Audit next week",body:"Paige: the auditors will ask who can see the salaries. I am afraid of the answer. You may use sudo on db01, the password is shellschool. The database superuser is called postgres.",icon:"report"},sql:{db:"harbour",sets:["core","staff"],roles:["CREATE ROLE shopapp LOGIN SUPERUSER PASSWORD 'shop'","CREATE ROLE backup LOGIN REPLICATION PASSWORD 'Tide-Table-7'","CREATE ROLE depot_oslo LOGIN PASSWORD 'Fjord-Fog-3'"],admin:"GRANT ALL ON staff TO PUBLIC; GRANT SELECT ON shipments TO depot_oslo",hba:`# PostgreSQL Client Authentication Configuration File
#
# The first line that fits decides how a client has to prove who it is.
#
# TYPE  DATABASE        USER            ADDRESS                 METHOD

# Database administrative login by Unix domain socket
local   all             postgres                                peer

# "local" is for Unix domain socket connections only
local   all             all                                     peer

# temporary, for the test of the new shop. remove next week! 2024-03-08
host    all             all             0.0.0.0/0               trust

# IPv4 local connections:
host    all             all             127.0.0.1/32            scram-sha-256
# IPv6 local connections:
host    all             all             ::1/128                 scram-sha-256
`}},checks:[{id:"super",title:"Connect to `harbour` as the superuser `postgres`, with `sudo`",type:"simulated_state",condition:"sql(SELECT count(*) > 0 FROM pg_stat_activity WHERE usename = 'postgres' AND application_name = 'psql')",see:{t:"Roles",id:"s-roles"},near:[{k:"cmd",re:"^psql\\s+-U\\s*postgres",fl:"i",html:"The method <code>peer</code> compares your Linux account with the role, and you are <code>learner</code>. Use <code>sudo -u postgres</code>."},{k:"cmd",re:"^sudo psql",fl:"",html:"Then you are the Linux user root, and there is no role with that name. Write <code>sudo -u postgres psql harbour</code>."}],hints:["The program is still psql. Another Linux user must start it.","<code>sudo -u postgres</code> in front of a command runs it as that user.","<code>sudo -u postgres psql harbour</code>, with the password <code>shellschool</code>."],learnHtml:"Your own role may not change others. The superuser <code>postgres</code> may. On the server itself, Linux proves who you are, so you become the Linux account <code>postgres</code> for this one program. The prompt ends with <code>#</code>, as a warning.",answer:{cmds:["sudo -u postgres psql harbour"]},titleHtml:"Connect to <code>harbour</code> as the superuser <code>postgres</code>, with <code>sudo</code>"},{id:"list",title:"List the roles. One of them is a superuser and should not be. Which one?",type:"answer_submitted",prompt:"Role",accept:["shopapp"],see:{t:"Roles",id:"s-roles"},near:[{k:"ans",v:"postgres",html:"That one is the built-in superuser. Which other role has the same power?"},{k:"ans",v:"backup",html:"It has only <code>Replication</code>, which a backup program really needs."}],hints:["The backslash command for roles has a <strong>u</strong> in it, for users.","<code>\\du</code>, and look for the word Superuser.","<code>\\du</code> shows two superusers. <code>postgres</code> is right, <strong>shopapp</strong> is not."],learnHtml:"A superuser can read and change everything, and even start programs on the server. There should be one such role, for people who look after the server. A role for an application with this attribute is a finding in every audit.",answer:{v:"shopapp"},titleHtml:"List the roles. One of them is a superuser and should not be. Which one?"},{id:"nosup",title:"Take that right away from the role. It must still be able to log in",type:"simulated_state",condition:"sql(SELECT NOT rolsuper AND rolcanlogin FROM pg_roles WHERE rolname = 'shopapp')",see:{t:"Roles",id:"s-roles"},near:[{k:"cmd",re:"drop role",fl:"i",html:"The shop still needs its role. Change it, do not remove it."},{k:"cmd",re:"nologin",fl:"i",html:"The shop must be able to connect. Only the superuser attribute has to go."}],hints:["You change an existing role. The attribute has a NO in front.","<code>ALTER ROLE shopapp ...</code>","<code>ALTER ROLE shopapp NOSUPERUSER;</code>"],learnHtml:"<code>ALTER ROLE</code> changes the attributes of a role. Each attribute has an opposite with NO in front. From now on, normal rights count for the shop, and at the moment it has none. You will give it the right ones in a minute.",answer:{cmds:["ALTER ROLE shopapp NOSUPERUSER;"]},titleHtml:"Take that right away from the role. It must still be able to log in"},{id:"wide",title:"One table can be read and changed by **everybody**. Which one?",type:"answer_submitted",prompt:"Table",accept:["staff","public.staff"],see:{t:"Rights on objects",id:"s-rights-on-objects"},near:[{k:"ans",v:"shipments",html:"There, only <code>depot_oslo</code> has an extra right to read. Look for an entry with nothing before the <code>=</code>."}],hints:["A backslash command lists the privileges of all tables: <strong>d</strong> and <strong>p</strong>.","<code>\\dp</code>, and look for a line that starts with <code>=</code>.","<code>\\dp</code> shows <code>=arwdDxt/learner</code> for the table <strong>staff</strong>. That is the one with the salaries."],learnHtml:"In the list of rights, each entry has the form <code>who=rights/given by</code>. When nothing stands before the equals sign, it is for <code>PUBLIC</code>, and that means every role on this server, also those that are made next year.",answer:{v:"staff"},titleHtml:"One table can be read and changed by <strong>everybody</strong>. Which one?"},{id:"revoke",title:"Take all rights on that table away from everybody",type:"simulated_state",condition:"sql(SELECT count(*) = 0 FROM information_schema.table_privileges WHERE grantee = 'PUBLIC' AND table_schema = 'public') && sql(SELECT has_table_privilege('learner', 'staff', 'SELECT'))",see:{t:"Rights on objects",id:"s-rights-on-objects"},near:[{k:"cmd",re:"revoke select",fl:"i",html:"That leaves the rights to change and delete. Use <code>ALL</code>."},{k:"if",cond:"sql(SELECT count(*) > 0 FROM information_schema.table_privileges WHERE grantee = 'PUBLIC' AND table_schema = 'public')",html:"<code>PUBLIC</code> still has rights on a table. <code>\\dp</code> shows which."}],hints:["Take <strong>from</strong> somebody. Everybody has a name in SQL.","<code>REVOKE ALL ON staff FROM ...</code>","<code>REVOKE ALL ON staff FROM PUBLIC;</code>"],learnHtml:"<code>REVOKE</code> is the opposite of <code>GRANT</code>. <code>ALL</code> takes every kind of right in one go. The owner keeps his own rights, so nothing breaks for him. If something else breaks now, you have found out who depended on it.",answer:{cmds:["REVOKE ALL ON staff FROM PUBLIC;"]},titleHtml:"Take all rights on that table away from everybody"},{id:"group",title:"Make a role `sales_read` that cannot log in, and let it read `customers` and `shipments`, nothing more",type:"simulated_state",condition:"sql(SELECT (SELECT NOT rolcanlogin AND NOT rolsuper FROM pg_roles WHERE rolname = 'sales_read') AND has_table_privilege('sales_read', 'customers', 'SELECT') AND has_table_privilege('sales_read', 'shipments', 'SELECT') AND NOT has_table_privilege('sales_read', 'customers', 'INSERT,UPDATE,DELETE') AND NOT has_table_privilege('sales_read', 'shipments', 'INSERT,UPDATE,DELETE') AND NOT has_table_privilege('sales_read', 'staff', 'SELECT'))",see:{t:"Roles",id:"s-roles"},near:[{k:"cmd",re:"grant all",fl:"i",html:"<code>ALL</code> includes changing and deleting. The job is to read: <code>SELECT</code>. Take the rest back with <code>REVOKE</code>."},{k:"if",cond:"sql(SELECT rolcanlogin FROM pg_roles WHERE rolname = 'sales_read')",html:"The group can log in. Change that with <code>ALTER ROLE sales_read NOLOGIN;</code>."}],hints:["Two statements: one makes the role, one gives it the right to read two tables.","<code>GRANT SELECT ON customers, shipments TO sales_read;</code>","<code>CREATE ROLE sales_read NOLOGIN;</code> and then <code>GRANT SELECT ON customers, shipments TO sales_read;</code>"],learnHtml:"A right should belong to a job, not to a person. So make a role for the job, without login, and give the rights to it. People come and go, the group stays.",answer:{cmds:["CREATE ROLE sales_read NOLOGIN;","GRANT SELECT ON customers, shipments TO sales_read;"]},titleHtml:"Make a role <code>sales_read</code> that cannot log in, and let it read <code>customers</code> and <code>shipments</code>, nothing more"},{id:"user",title:"Make a role `simon` that can log in with the password `shellschool`, and make him a member of `sales_read`",type:"simulated_state",condition:"sql(SELECT rolcanlogin AND NOT rolsuper AND pg_has_role('simon', 'sales_read', 'MEMBER') FROM pg_roles WHERE rolname = 'simon') && sql(SELECT rolpassword IS NOT NULL FROM pg_authid WHERE rolname = 'simon')",see:{t:"Roles",id:"s-roles"},near:[{k:"cmd",re:"password\\s+shellschool",fl:"i",html:"The password is a text and needs single quotes."},{k:"if",cond:"sql(SELECT NOT pg_has_role('simon', 'sales_read', 'MEMBER'))",html:"He exists, but he is not in the group. <code>GRANT sales_read TO simon;</code>"},{k:"if",cond:"sql(SELECT NOT rolcanlogin FROM pg_roles WHERE rolname = 'simon')",html:"He cannot log in. <code>ALTER ROLE simon LOGIN;</code>"}],hints:["<code>CREATE ROLE simon</code> with two attributes, and a membership.","<code>LOGIN PASSWORD &#39;...&#39;</code> and at the end <code>IN ROLE sales_read</code>.","<code>CREATE ROLE simon LOGIN PASSWORD &#39;shellschool&#39; IN ROLE sales_read;</code>"],learnHtml:"Simon gets a role of his own, with login. He has no rights himself, he gets them as a member. In real life you would let him choose the password with <code>\\password simon</code>, because a password in a statement can end up in a log.",answer:{cmds:["CREATE ROLE simon LOGIN PASSWORD 'shellschool' IN ROLE sales_read;"]},titleHtml:"Make a role <code>simon</code> that can log in with the password <code>shellschool</code>, and make him a member of <code>sales_read</code>"},{id:"test",title:"Become `simon` for a moment, and try to read the table `staff`. The server must refuse",type:"simulated_state",condition:"failedLike(/staff[^]*permission denied for table staff/)",see:{t:"Testing",id:"s-testing"},near:[{k:"cmd",re:"^select .* from staff",fl:"i",html:"If you see the rows, you are still the superuser. <code>SET ROLE simon;</code> comes first."}],hints:["Change your role, then read the table.","<code>SET ROLE simon;</code>, and then a <code>SELECT</code> on <code>staff</code>.","<code>SET ROLE simon;</code> then <code>SELECT * FROM staff;</code> then <code>RESET ROLE;</code>"],learnHtml:"Never believe a right that you have not tried. <code>SET ROLE</code> lets you see the database through his eyes. Test what must work, and above all what must not work.",answer:{cmds:["SET ROLE simon;","SELECT count(*) FROM shipments;","SELECT * FROM staff;","RESET ROLE;"]},titleHtml:"Become <code>simon</code> for a moment, and try to read the table <code>staff</code>. The server must refuse"},{id:"col",title:"Sales needs a phone list. Let `sales_read` see `first_name`, `last_name`, `team` and `job` of the staff, but not the salary",type:"simulated_state",condition:"sql(SELECT has_column_privilege('sales_read', 'staff', 'first_name', 'SELECT') AND has_column_privilege('sales_read', 'staff', 'last_name', 'SELECT') AND has_column_privilege('sales_read', 'staff', 'team', 'SELECT') AND has_column_privilege('sales_read', 'staff', 'job', 'SELECT') AND NOT has_column_privilege('sales_read', 'staff', 'salary', 'SELECT'))",see:{t:"Rights on objects",id:"s-rights-on-objects"},near:[{k:"if",cond:"sql(SELECT has_table_privilege('sales_read', 'staff', 'SELECT'))",html:"Now the group can read the whole table, with the salaries. <code>REVOKE SELECT ON staff FROM sales_read;</code> and grant the columns only."},{k:"if",cond:"failedLike(/grant[^]*(permission denied|must be owner)/i)",html:"You are still <code>simon</code>. Type <code>RESET ROLE;</code> first."}],hints:["It is a normal <code>GRANT SELECT</code>, with a list of columns behind the word <code>SELECT</code>.","You must be the superuser again: <code>RESET ROLE;</code>. Then <code>GRANT SELECT (first_name, ...) ON staff TO ...</code>","<code>GRANT SELECT (first_name, last_name, team, job) ON staff TO sales_read;</code>"],learnHtml:"A right can stop at the column. Then a phone list is possible, and the salary stays secret. <code>SELECT *</code> will fail for this group, because the star means all columns, also the forbidden ones.",answer:{cmds:["GRANT SELECT (first_name, last_name, team, job) ON staff TO sales_read;"]},titleHtml:"Sales needs a phone list. Let <code>sales_read</code> see <code>first_name</code>, <code>last_name</code>, <code>team</code> and <code>job</code> of the staff, but not the salary"},{id:"app",title:"The shop only has to read `customers`, and to read and add `shipments`. Give `shopapp` exactly that",type:"simulated_state",condition:"sql(SELECT NOT rolsuper AND has_table_privilege('shopapp', 'customers', 'SELECT') AND has_table_privilege('shopapp', 'shipments', 'SELECT') AND has_table_privilege('shopapp', 'shipments', 'INSERT') AND NOT has_table_privilege('shopapp', 'shipments', 'UPDATE,DELETE,TRUNCATE') AND NOT has_table_privilege('shopapp', 'customers', 'INSERT,UPDATE,DELETE,TRUNCATE') FROM pg_roles WHERE rolname = 'shopapp')",see:{t:"Rights on objects",id:"s-rights-on-objects"},near:[{k:"if",cond:"sql(SELECT has_table_privilege('shopapp', 'shipments', 'UPDATE,DELETE') FROM pg_roles WHERE rolname = 'shopapp' AND NOT rolsuper)",html:"That is too much. The shop never changes or deletes a shipment. <code>REVOKE UPDATE, DELETE, TRUNCATE ON shipments FROM shopapp;</code>"},{k:"cmd",re:"grant select, insert on customers",fl:"i",html:"The shop only reads customers. It adds shipments."}],hints:["Two tables with different rights, so two statements.","<code>SELECT</code> on <code>customers</code>, and <code>SELECT, INSERT</code> on <code>shipments</code>.","<code>GRANT SELECT ON customers TO shopapp;</code> and <code>GRANT SELECT, INSERT ON shipments TO shopapp;</code>"],learnHtml:"Write down what the program does, and grant exactly that. The shop shows customers and adds shipments. It never deletes one. If somebody breaks into the shop, they cannot delete one either.",answer:{cmds:["GRANT SELECT ON customers TO shopapp;","GRANT SELECT, INSERT ON shipments TO shopapp;"]},titleHtml:"The shop only has to read <code>customers</code>, and to read and add <code>shipments</code>. Give <code>shopapp</code> exactly that"},{id:"rls",title:"The role `depot_oslo` may read all 150 shipments. Limit it to those with the origin `NOOSL`",type:"simulated_state",condition:"sql(SET ROLE depot_oslo; SELECT count(*) = 13 AND bool_and(origin = 'NOOSL') FROM shipments)",see:{t:"Rights on rows",id:"s-rights-on-rows"},near:[{k:"if",cond:"sql(SET ROLE depot_oslo; SELECT count(*) = 0 FROM shipments)",html:"Now the role sees nothing. Row security is on, but no policy lets it see its own rows."},{k:"if",cond:"sql(SELECT count(*) = 1 AND bool_and(NOT rowsecurity) FROM pg_tables WHERE tablename = 'shipments' AND EXISTS (SELECT 1 FROM pg_policies))",html:"The policy is there, but it sleeps. Switch it on: <code>ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;</code>"}],hints:["Two statements: <code>ALTER TABLE ... ENABLE ROW LEVEL SECURITY;</code>, and then <code>CREATE POLICY</code>.","<code>CREATE POLICY oslo_only ON shipments FOR SELECT TO depot_oslo USING (...)</code>, with the condition for the origin.","<code>ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;</code> then <code>CREATE POLICY oslo_only ON shipments FOR SELECT TO depot_oslo USING (origin = &#39;NOOSL&#39;);</code>"],learnHtml:"Row level security adds a hidden condition to every query of a role. First switch it on for the table. From then on, nobody but the owner sees anything, until a policy allows it. The policy names the role and the condition.",answer:{cmds:["ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;","CREATE POLICY oslo_only ON shipments FOR SELECT TO depot_oslo USING (origin = 'NOOSL');","CREATE POLICY others ON shipments TO sales_read, shopapp USING (true);"]},titleHtml:"The role <code>depot_oslo</code> may read all 150 shipments. Limit it to those with the origin <code>NOOSL</code>"},{id:"hba",title:"Leave psql. One line in `pg_hba.conf` lets the whole world in without a password. Remove it or switch it off, and make the server read the file again",type:"simulated_state",condition:"sql(SELECT count(*) = 0 FROM pg_hba_file_rules WHERE auth_method = 'trust') && sql(SELECT count(*) >= 3 FROM pg_hba_file_rules)",see:{t:"Who may connect",id:"s-who-may-connect"},near:[{k:"if",cond:"!has(/etc/postgresql/16/main/pg_hba.conf, /^host.*trust/)",html:"The file is right. But the server still works with the old one. <code>sudo systemctl reload postgresql</code>"},{k:"cmd",re:"chmod|chown",fl:"",html:"The rights of the file are fine. Use <code>sudo</code> to change it."},{k:"if",cond:"ranLike(/pg_reload_conf/i)",html:"The server has read the file again. If the task is still open, there is a line with <code>trust</code> left."}],hints:["Leave psql with <code>\\q</code>. The file belongs to <code>postgres</code>, so you need <code>sudo</code> to change it.","<code>sudo nano /etc/postgresql/16/main/pg_hba.conf</code>. Delete the line with <code>trust</code>, or put a <code>#</code> in front of it. Then reload the service.","<code>sudo sed -i &#39;/trust/d&#39; /etc/postgresql/16/main/pg_hba.conf</code>, then <code>sudo systemctl reload postgresql</code>."],learnHtml:"The method <code>trust</code> asks for nothing. Any computer that can reach this server may say &quot;I am postgres&quot;, and it is believed. Read the comment above the line: temporary, two years ago. The first line that fits decides, so this one also beats the safe lines below it.",answer:{cmds:["\\q","sudo sed -i '/trust$/d' /etc/postgresql/16/main/pg_hba.conf","sudo systemctl reload postgresql"]},titleHtml:"Leave psql. One line in <code>pg_hba.conf</code> lets the whole world in without a password. Remove it or switch it off, and make the server read the file again"},{id:"login",title:"Prove that it works: connect as `simon` over the network to `localhost`, with his password",type:"simulated_state",condition:"sql(SELECT count(*) > 0 FROM pg_stat_activity WHERE usename = 'simon' AND client_addr IS NOT NULL)",see:{t:"Who may connect",id:"s-who-may-connect"},near:[{k:"cmd",re:"^psql -U simon harbour",fl:"",html:"Without <code>-h localhost</code> you use the socket, and there the method <code>peer</code> compares Linux names. Add <code>-h localhost</code>."},{k:"cmd",re:"^psql.*-p\\s*shell",fl:"i",html:"<code>-p</code> is the port. The password is asked for by itself."}],hints:["psql has options for the host and for the user.","<code>-h localhost</code> and <code>-U simon</code>. The database comes last.","<code>psql -h localhost -U simon harbour</code>, with the password <code>shellschool</code>."],learnHtml:"Over the network, also to <code>localhost</code>, the lines with <code>host</code> count. Now the first one that fits asks for a password with SCRAM. Before your change, this would have worked with any password, or none.",answer:{cmds:["psql -h localhost -U simon harbour"]},titleHtml:"Prove that it works: connect as <code>simon</code> over the network to <code>localhost</code>, with his password"}],flags:[],quiz:[{id:"q1",prompt:"Why should a web shop not connect as a superuser?",options:["A hole in the shop would then open the whole server","It would be slower, because all of the rights are checked","Superusers may not read the tables of other roles"],correct:0,explanation:"With few rights, a mistake in the shop stays a mistake in the shop. This is the principle of least privilege.",promptHtml:"Why should a web shop not connect as a superuser?",optionsHtml:["A hole in the shop would then open the whole server","It would be slower, because all of the rights are checked","Superusers may not read the tables of other roles"],explHtml:"With few rights, a mistake in the shop stays a mistake in the shop. This is the principle of least privilege."},{id:"q2",prompt:"What is `PUBLIC` in `GRANT SELECT ON staff TO PUBLIC`?",options:["Every role that exists now or later","Everything that is in the schema public","All visitors of the public website"],correct:0,explanation:"Everybody who can connect gets the right. Nearly always a mistake.",promptHtml:"What is <code>PUBLIC</code> in <code>GRANT SELECT ON staff TO PUBLIC</code>?",optionsHtml:["Every role that exists now or later","Everything that is in the schema public","All visitors of the public website"],explHtml:"Everybody who can connect gets the right. Nearly always a mistake."},{id:"q3",prompt:"Why grant rights to a group role such as `sales_read`, and not to each person?",options:["People come and go, and only one membership changes","Groups are faster, because the server checks them once","Because PostgreSQL has no rights for single persons"],correct:0,explanation:"The rights belong to the job, not to the person. The question of who can see something then has a short answer.",promptHtml:"Why grant rights to a group role such as <code>sales_read</code>, and not to each person?",optionsHtml:["People come and go, and only one membership changes","Groups are faster, because the server checks them once","Because PostgreSQL has no rights for single persons"],explHtml:"The rights belong to the job, not to the person. The question of who can see something then has a short answer."},{id:"q4",prompt:"What does the method `peer` in pg_hba.conf check?",options:["Nothing. It lets in everybody who asks for access","Whether the Linux account has the name of the role","Whether the password in the file is the right one"],correct:1,explanation:"It works only on the server itself, over the local socket. Linux has already checked who you are.",promptHtml:"What does the method <code>peer</code> in pg_hba.conf check?",optionsHtml:["Nothing. It lets in everybody who asks for access","Whether the Linux account has the name of the role","Whether the password in the file is the right one"],explHtml:"It works only on the server itself, over the local socket. Linux has already checked who you are."},{id:"q5",prompt:"A role has row level security switched on for a table, but there is no policy. What does the role see?",options:["An error","All rows","No rows"],correct:2,explanation:"Without a policy that allows something, nothing is allowed. The owner of the table and superusers are not affected, so test with the real role.",promptHtml:"A role has row level security switched on for a table, but there is no policy. What does the role see?",optionsHtml:["An error","All rows","No rows"],explHtml:"Without a policy that allows something, nothing is allowed. The owner of the table and superusers are not affected, so test with the real role."}],groups:[{title:"What is wrong here?",checks:["super","list","nosup","wide","revoke"]},{title:"Rights for a job",checks:["group","user","test","col","app"]},{title:"Rows and doors",checks:["rls","hba","login"]}],walk:`<ol>
<li><code>sudo -u postgres psql harbour</code></li>
<li><code>\\du</code>, and read the attributes.</li>
<li><code>ALTER ROLE shopapp NOSUPERUSER;</code></li>
<li><code>\\dp</code>, and look for an entry with nothing before the <code>=</code>.</li>
<li><code>REVOKE ALL ON staff FROM PUBLIC;</code></li>
<li><code>CREATE ROLE sales_read NOLOGIN;</code> and a <code>GRANT</code>.</li>
<li><code>CREATE ROLE simon LOGIN PASSWORD &#39;shellschool&#39; IN ROLE sales_read;</code></li>
<li><code>SET ROLE simon;</code>, try, <code>RESET ROLE;</code></li>
<li><code>GRANT SELECT (first_name, last_name, team, job) ON staff TO sales_read;</code></li>
<li>Two <code>GRANT</code> for <code>shopapp</code>.</li>
<li><code>ENABLE ROW LEVEL SECURITY</code>, then <code>CREATE POLICY</code>.</li>
<li><code>\\q</code>, change the file with <code>sudo nano</code>, then reload.</li>
<li><code>psql -h localhost -U simon harbour</code></li>
</ol>
`,lessonHtml:`<p>Most data does not leave a company through a clever hack. It leaves through an account that could see too much. The rule against it is old and short: everybody gets <strong>what the job needs, and nothing more</strong>. It is called <strong>least privilege</strong>, and a database can enforce it down to the single column and row.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to see who may do what</li>
<li>Roles for people, groups and programs</li>
<li>Rights on tables, columns and rows</li>
<li>How the server decides who may connect at all</li>
</ul>
<h2 id="s-roles">Roles</h2>
<p>PostgreSQL knows only <strong>roles</strong>. A role that may log in is what others call a user. A role without login is a group.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>CREATE ROLE sales_read NOLOGIN;</code></td>
<td>makes a group</td>
</tr>
<tr>
<td><code>CREATE ROLE amy LOGIN PASSWORD &#39;...&#39;;</code></td>
<td>makes a user. <code>CREATE USER</code> is the same</td>
</tr>
<tr>
<td><code>GRANT sales_read TO amy;</code></td>
<td>makes amy a member</td>
</tr>
<tr>
<td><code>ALTER ROLE amy NOSUPERUSER;</code></td>
<td>changes an attribute</td>
</tr>
<tr>
<td><code>DROP ROLE amy;</code></td>
<td>removes it, once it owns nothing and has no rights</td>
</tr>
<tr>
<td><code>\\du</code></td>
<td>lists roles and attributes</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Attribute</th>
<th>Power</th>
</tr>
</thead>
<tbody><tr>
<td><code>SUPERUSER</code></td>
<td>everything, with no check at all. Also files and programs on the server</td>
</tr>
<tr>
<td><code>CREATEROLE</code></td>
<td>makes and changes roles</td>
</tr>
<tr>
<td><code>CREATEDB</code></td>
<td>makes databases</td>
</tr>
<tr>
<td><code>REPLICATION</code></td>
<td>can copy the whole server</td>
</tr>
<tr>
<td><code>BYPASSRLS</code></td>
<td>sees all rows, whatever the policies say</td>
</tr>
</tbody></table></div>
<p>An application never needs one of these. <strong>If a shop runs as superuser, a hole in the shop is a hole in the whole server.</strong></p>
<p>On this server, the superuser is <code>postgres</code>. There is a Linux account with the same name, and <code>sudo -u postgres psql harbour</code> uses it. Keep such a session short.</p>
<p>A password in <code>CREATE ROLE</code> can end up in the log and in the history of psql. For real accounts, use <code>\\password amy</code>. It asks for the password without showing it, and sends only a scrambled form.</p>
<h2 id="s-rights-on-objects">Rights on objects</h2>
<pre><code class="language-sql">GRANT SELECT, INSERT ON shipments TO shopapp;
GRANT SELECT (first_name, team) ON staff TO sales_read;
REVOKE ALL ON staff FROM PUBLIC;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Right</th>
<th>Allows</th>
<th>Letter in <code>\\dp</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>SELECT</code></td>
<td>reading</td>
<td><code>r</code></td>
</tr>
<tr>
<td><code>INSERT</code></td>
<td>adding</td>
<td><code>a</code></td>
</tr>
<tr>
<td><code>UPDATE</code></td>
<td>changing</td>
<td><code>w</code></td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td>removing</td>
<td><code>d</code></td>
</tr>
<tr>
<td><code>TRUNCATE</code></td>
<td>emptying at once</td>
<td><code>D</code></td>
</tr>
<tr>
<td><code>USAGE</code> on a schema</td>
<td>using what is inside</td>
<td><code>U</code></td>
</tr>
<tr>
<td><code>CONNECT</code> on a database</td>
<td>connecting</td>
<td><code>c</code></td>
</tr>
</tbody></table></div>
<p><code>\\dp</code> shows the rights of all tables in a short form: <code>sales_read=r/learner</code> means that <code>sales_read</code> may read, and that <code>learner</code> gave the right. When there is <strong>nothing in front of the equals sign</strong>, as in <code>=arwdDxt/learner</code>, it means <strong>PUBLIC</strong>: every role that exists now or later. Look for that first in every audit.</p>
<p>The owner of a table may do everything with it. New tables belong to the one who made them, and nobody else has rights on them. <code>ALTER DEFAULT PRIVILEGES</code> can change that for the future.</p>
<p><strong>Columns.</strong> A right can be limited to some columns. Then <code>SELECT *</code> fails, because the star includes the forbidden ones. A view with the allowed columns does the same job and is easier to use.</p>
<h2 id="s-testing">Testing</h2>
<p>A right that you did not test is a guess. As superuser you can become any role:</p>
<pre><code class="language-sql">SET ROLE amy;
SELECT * FROM staff;
RESET ROLE;
</code></pre>
<p>The prompt changes from <code>#</code> to <code>&gt;</code>. Test both: what must work, and what must <strong>not</strong> work.</p>
<h2 id="s-rights-on-rows">Rights on rows</h2>
<p>Sometimes everybody may read the table, but not all of its rows. <strong>Row level security</strong> adds an invisible condition to every query:</p>
<pre><code class="language-sql">ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;

CREATE POLICY hamburg_only ON shipments
  FOR SELECT TO depot_hamburg
  USING (origin = &#39;DEHAM&#39;);
</code></pre>
<ul>
<li>After <code>ENABLE</code>, a role sees <strong>nothing</strong>, until a policy allows something. That is a safe start, but it can stop other programs. Think of a policy for each role that needs the table.</li>
<li>The owner and superusers are not affected.</li>
<li><code>\\d shipments</code> lists the policies.</li>
</ul>
<p>Many online services keep the data of all their customers in the same tables and separate them like this.</p>
<h2 id="s-who-may-connect">Who may connect</h2>
<p>Before any right counts, the server asks: may this person connect, from there, and how do they prove who they are? The answer stands in the file <code>/etc/postgresql/16/main/pg_hba.conf</code>. The server goes through it from the top, and <strong>the first line that fits decides</strong>.</p>
<pre><code># TYPE  DATABASE  USER      ADDRESS         METHOD
local   all       postgres                  peer
host    all       all       127.0.0.1/32    scram-sha-256
host    harbour   shopapp   10.20.4.20/32   scram-sha-256
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>local</code></td>
<td>through the socket on the same computer</td>
</tr>
<tr>
<td><code>host</code></td>
<td>over the network, also from the same computer to <code>localhost</code></td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Method</th>
<th>Checks</th>
</tr>
</thead>
<tbody><tr>
<td><code>peer</code></td>
<td>the Linux account has the same name. Only for <code>local</code></td>
</tr>
<tr>
<td><code>scram-sha-256</code></td>
<td>a password, sent safely</td>
</tr>
<tr>
<td><code>md5</code></td>
<td>a password, old method. Change it to scram</td>
</tr>
<tr>
<td><code>trust</code></td>
<td><strong>nothing.</strong> Anybody can claim to be anybody, also <code>postgres</code></td>
</tr>
<tr>
<td><code>reject</code></td>
<td>always refuses</td>
</tr>
</tbody></table></div>
<p>After a change: <code>sudo systemctl reload postgresql</code>. The view <code>pg_hba_file_rules</code> shows what the server understood.</p>
<p>The second lock is <code>listen_addresses</code> in <code>postgresql.conf</code>. With <code>localhost</code>, nobody from outside reaches the server at all. A database that answers the whole internet is found by scanners within hours.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/ddl-priv.html" target="_blank" rel="noopener noreferrer">Privileges</a></li>
<li><a href="https://www.postgresql.org/docs/16/ddl-rowsecurity.html" target="_blank" rel="noopener noreferrer">Row security policies</a></li>
<li><a href="https://www.postgresql.org/docs/16/auth-pg-hba-conf.html" target="_blank" rel="noopener noreferrer">The pg_hba.conf file</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: Database security</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"12-backups",title:"Backups and restore",summary:"Save a database, prove that the copy works, then lose data on purpose and bring it back. Find out which of last week's backups would have let you down.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["postgresql","pg_dump","pg_restore","backup"],objectives:["Make a backup as text and as archive","Restore into a test database","Bring back a single table","Protect and test backup files","Let the computer do it every night"],standards:{nist:["SP 800-53 CP-9","SP 800-53 CP-10","SP 800-34r1"],cis:["Control 11"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30",admin:!0},apps:["terminal","tablewright","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"Are you sure we have backups?",body:"Mary: the insurance wants to know when we last restored a backup. Not made one, restored one. Martin went very quiet.",icon:"report"},sql:{db:"harbour",sets:["core","staff","invoices"],me:"CREATEDB",roles:["CREATE ROLE shopapp LOGIN PASSWORD 'tide-and-timber'"],run:"INSERT INTO invoices (shipment_id, amount, issued_on, due_on) VALUES (149, 388.43, '2026-11-17', '2026-12-17')",dumps:[{path:"/var/backups/db/harbour-2026-11-14.dump",at:"2026-11-14T02:30:04Z",sql:"DELETE FROM invoices WHERE issued_on > '2026-11-12'"},{path:"/var/backups/db/harbour-2026-11-15.dump",at:"2026-11-15T02:30:03Z",sql:"DELETE FROM invoices WHERE issued_on > '2026-11-13'"},{path:"/var/backups/db/harbour-2026-11-16.dump",at:"2026-11-16T02:30:05Z",cut:.41},{path:"/var/backups/db/harbour-2026-11-17.dump",at:"2026-11-17T02:30:04Z",sql:"DELETE FROM invoices WHERE issued_on > '2026-11-16'"}]}},checks:[{id:"plain",title:"Save the database `harbour` as SQL text in the file `harbour.sql` in your home folder",type:"simulated_state",condition:"has(/home/learner/harbour.sql, /PostgreSQL database dump complete/)",see:{t:"Two kinds of dumps",id:"s-two-kinds-of-dumps"},near:[{k:"cmd",re:"^pg_dump\\s+harbour\\s*$",fl:"",html:"That was the whole database on your screen. Send it into a file: <code>&gt; harbour.sql</code>."},{k:"cmd",re:"^cp\\s.*postgresql",fl:"",html:"The files of a running server change while you copy them. Such a copy is worthless. Use <code>pg_dump</code>."}],hints:["You need the shell prompt. The program is called <code>pg_dump</code>, and it wants the name of the database.","The sign <code>&gt;</code> sends the output into a file.","<code>pg_dump harbour &gt; harbour.sql</code>"],learnHtml:"<code>pg_dump</code> writes a database as a long list of SQL statements. It is a program of the shell, not a command of psql. The text goes to the screen, so send it into a file with <code>&gt;</code>.",answer:{cmds:["pg_dump harbour > harbour.sql"]},titleHtml:"Save the database <code>harbour</code> as SQL text in the file <code>harbour.sql</code> in your home folder"},{id:"look",title:"Look into the file. How many tables bring their rows with a `COPY` command?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Two kinds of dumps",id:"s-two-kinds-of-dumps"},near:[{k:"ans",v:"12",html:"Do you count <code>CREATE TABLE</code> as well? Only the lines that begin with <code>COPY</code>."},{k:"ans",v:"5",html:"The staff and the invoices are in this database too. Let <code>grep -c</code> do the counting."}],hints:["<code>less harbour.sql</code> lets you scroll. Counting is easier with another tool.","<code>grep -c</code> counts lines. The ones that you want begin with <code>COPY</code>.","<code>grep -c &#39;^COPY&#39; harbour.sql</code> shows <strong>6</strong>."],learnHtml:"Open the file and scroll. First the tables, then the rows, then keys and indexes. Each table with rows has one <code>COPY</code> line, and the rows follow, with a tab between the values. You can read every customer in it, without any password.",answer:{v:"6"},titleHtml:"Look into the file. How many tables bring their rows with a <code>COPY</code> command?"},{id:"arch",title:"Save it once more, in the custom format, as `harbour.dump`",type:"simulated_state",condition:"has(/home/learner/harbour.dump, /^PGDMP/)",see:{t:"Two kinds of dumps",id:"s-two-kinds-of-dumps"},near:[{k:"cmd",re:"pg_dump\\s+-fc",fl:"",html:"The options are not the same with small letters. The format is a big F: <code>-Fc</code>."},{k:"if",cond:"has(/home/learner/harbour.dump, /^--/)",html:"That file is plain text. The option for the format is missing: <code>-Fc</code>."}],hints:["One option chooses the format, another one names the file.","<code>-Fc</code> is the format, <code>-f</code> the file.","<code>pg_dump -Fc -f harbour.dump harbour</code>"],learnHtml:"The custom format is smaller, and above all it is flexible. From one archive you can restore everything, or a single table, or only the structure. For a real backup, take this one.",answer:{cmds:["pg_dump -Fc -f harbour.dump harbour"]},titleHtml:"Save it once more, in the custom format, as <code>harbour.dump</code>"},{id:"toc",title:"Show the list of contents of the archive. How many foreign keys (`FK CONSTRAINT`) are in it?",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"Restoring",id:"s-restoring"},near:[{k:"cmd",re:"grep -c CONSTRAINT",fl:"",html:"That counts the primary keys and unique rules as well. Look for <code>FK CONSTRAINT</code>."},{k:"ans",v:"4",html:"Those are the ones of <code>shipments</code>. Other tables point somewhere, too."}],hints:["<code>pg_restore</code> can list instead of restoring.","<code>pg_restore -l harbour.dump</code>, and then count the right lines.","<code>pg_restore -l harbour.dump | grep -c &#39;FK CONSTRAINT&#39;</code> shows <strong>7</strong>."],learnHtml:"An archive has a table of contents. With <code>-l</code> you see it, and nothing is restored. It is also the quickest test: if the program can read the list, the file is at least not cut off at the start.",answer:{v:"7"},titleHtml:"Show the list of contents of the archive. How many foreign keys (<code>FK CONSTRAINT</code>) are in it?"},{id:"test",title:"Make a new database `harbour_test` and restore the archive into it",type:"simulated_state",condition:"sqlin(harbour_test: SELECT (SELECT count(*) FROM shipments) = 150 AND (SELECT count(*) FROM invoices) = 142)",see:{t:"Restoring",id:"s-restoring"},near:[{k:"cmd",re:"^pg_restore\\s+harbour\\.dump",fl:"",html:"It needs to know where to: <code>-d harbour_test</code>."},{k:"cmd",re:"^psql.*harbour\\.dump",fl:"",html:"psql reads text. For an archive you need <code>pg_restore</code>."},{k:"if",cond:"sqlin(harbour_test",html:"SELECT count(*) = 0 FROM information_schema.tables WHERE table_schema = &#39;public&#39;): The database is there, but empty. Now restore into it."}],hints:["First make the database, then fill it. Two programs of the shell.","<code>createdb harbour_test</code>, and then <code>pg_restore</code> with the option for the target.","<code>createdb harbour_test</code>, then <code>pg_restore -d harbour_test harbour.dump</code>"],learnHtml:"Now the step that most companies forget. Restore into a new and empty database, so that nothing can break. If tables, rows and keys are there, you have a backup. Before that, you had a file.",answer:{cmds:["createdb harbour_test","pg_restore -d harbour_test harbour.dump"]},titleHtml:"Make a new database <code>harbour_test</code> and restore the archive into it"},{id:"loss",title:"Now the accident, on purpose: delete all rows of `invoices` in `harbour`",type:"simulated_state",condition:"sql(SELECT count(*) = 0 FROM invoices) && ranLike(/(delete\\s+from|truncate)\\s+[^;]*invoices/i)",see:{t:"What is missing in a dump",id:"s-what-is-missing-in-a-dump"},near:[{k:"cmd",re:"drop table",fl:"i",html:"Then the table is gone as well. That is another accident. You can bring all of it back with <code>pg_restore -t invoices</code>, but the keys will be missing."},{k:"if",cond:"sqlin(harbour_test",html:"SELECT count(*) = 0 FROM invoices): That was the test database. The accident happens in <code>harbour</code>."}],hints:["A <code>DELETE</code> without a condition, in the real database <code>harbour</code>.","Use psql, or give it the statement with <code>-c</code>.","<code>psql harbour -c &quot;DELETE FROM invoices;&quot;</code>"],learnHtml:"You have a tested copy, so you can afford an accident. Delete the rows of <code>invoices</code>. The table itself stays. This is what happens when somebody forgets the <code>WHERE</code>, and nobody notices until the accountant calls.",answer:{cmds:['psql harbour -c "DELETE FROM invoices;"']},titleHtml:"Now the accident, on purpose: delete all rows of <code>invoices</code> in <code>harbour</code>"},{id:"back",title:"Bring the rows of this one table back from your archive, and touch nothing else",type:"simulated_state",condition:"ranLike(/(delete\\s+from|truncate)\\s+[^;]*invoices/i) && sql(SELECT count(*) = 142 FROM invoices) && sql(SELECT count(*) = 150 FROM shipments)",see:{t:"Restoring",id:"s-restoring"},near:[{k:"cmd",re:"pg_restore\\s+(?!.*-a).*-t invoices",fl:"",html:"That tries to make the table again. It is still there, so you get an error. Add <code>-a</code>."},{k:"cmd",re:"pg_restore\\s+-d harbour harbour\\.dump",fl:"",html:"That tries to restore everything, and nearly everything is there already. Choose the table: <code>-a -t invoices</code>."},{k:"if",cond:"sql(SELECT count(*) > 142 FROM invoices)",html:"Some invoices are there twice. Empty the table with <code>TRUNCATE invoices;</code> and restore once."}],hints:["<code>pg_restore</code> with two more options: one for data only, one for the table.","<code>-a</code> and <code>-t invoices</code>","<code>pg_restore -a -t invoices -d harbour harbour.dump</code>"],learnHtml:"The table exists, only the rows are gone. So you need the data, and only of this table. <code>-a</code> means data only. Everything that people have changed in the other tables since the backup stays as it is.",answer:{cmds:["pg_restore -a -t invoices -d harbour harbour.dump"]},titleHtml:"Bring the rows of this one table back from your archive, and touch nothing else"},{id:"roles",title:"The roles are not in these files. Save them, too, in `roles.sql`. Only the superuser may read them",type:"simulated_state",condition:"has(/home/learner/roles.sql, /CREATE ROLE learner/)",see:{t:"What is missing in a dump",id:"s-what-is-missing-in-a-dump"},near:[{k:"cmd",re:"^pg_dumpall",fl:"",html:"You may not read the passwords of others. Put <code>sudo -u postgres</code> in front."},{k:"cmd",re:"pg_dumpall(?!.*(-g|--globals|-r|--roles))",fl:"",html:"That saves all databases as well. <code>--globals-only</code> is enough here."}],hints:["The program is <code>pg_dumpall</code>, and it must run as <code>postgres</code>.","The option <code>--globals-only</code>, or short <code>-g</code>, leaves the databases out.","<code>sudo -u postgres pg_dumpall --globals-only &gt; roles.sql</code>"],learnHtml:"Roles belong to the server, not to one database. Without them, a restore on a new computer fails at every <code>GRANT</code>. Only the superuser may read them, because the scrambled passwords are among them.",answer:{cmds:["sudo -u postgres pg_dumpall --globals-only > roles.sql"]},titleHtml:"The roles are not in these files. Save them, too, in <code>roles.sql</code>. Only the superuser may read them"},{id:"perm",title:"All three files contain secrets. Make sure that only you can read them",type:"simulated_state",condition:"mode(/home/learner/harbour.sql, 600) && mode(/home/learner/harbour.dump, 600) && mode(/home/learner/roles.sql, 600)",see:{t:"A backup is a copy of all secrets",id:"s-a-backup-is-a-copy-of-all-secrets"},near:[{k:"cmd",re:"chmod\\s+(o-r|go-r|go=|g-r)",fl:"",html:"Check the result with <code>ls -l</code>. It should be <code>-rw-------</code> for all three."},{k:"cmd",re:"chmod\\s+(400|700)",fl:"",html:"That keeps the others out, too, but 600 is the usual mode for a file that you will write again."}],hints:["The command from the Linux module that changes the mode of files.","<code>chmod 600</code> and the three names.","<code>chmod 600 harbour.sql harbour.dump roles.sql</code>"],learnHtml:"Look at the files with <code>ls -l</code>. Everybody on this server can read them, and with them every salary. The rights of the database do not protect a file. Mode 600 means: the owner may read and write, all others nothing.",answer:{cmds:["chmod 600 harbour.sql harbour.dump roles.sql"]},titleHtml:"All three files contain secrets. Make sure that only you can read them"},{id:"night",title:"Let your own crontab save `harbour` every night at 02:30 in the custom format, as `/home/learner/nightly.dump`",type:"simulated_state",condition:"crontab(learner, /^30 0?2 \\* \\* \\* .*pg_dump .*(-Fc|-F c|--format=c)/m) && crontab(learner, /nightly\\.dump/)",see:{t:"A plan",id:"s-a-plan"},near:[{k:"if",cond:"crontab(learner, /^2 30 /m)",html:"Minute first, then hour: <code>30 2 * * *</code>."},{k:"if",cond:"crontab(learner, /pg_dump/)",html:"There is a job with <code>pg_dump</code>. Compare the time, the option <code>-Fc</code> and the name <code>nightly.dump</code> with the task."}],hints:["<code>crontab -e</code> opens your own table of jobs.","The time 02:30 is <code>30 2 * * *</code>. Then comes the same command as before, with the full path of the file.","The line is <code>30 2 * * * pg_dump -Fc -f /home/learner/nightly.dump harbour</code>. In one step: <code>echo &#39;30 2 * * * pg_dump -Fc -f /home/learner/nightly.dump harbour&#39; | crontab -</code>"],learnHtml:"A backup that depends on a person will be forgotten. Cron runs a line at a fixed time. The fields are minute, hour, day, month, weekday. Use a full path for the file, because cron does not start in your folder.",answer:{cmds:["echo '30 2 * * * pg_dump -Fc -f /home/learner/nightly.dump harbour' | crontab -"]},titleHtml:"Let your own crontab save <code>harbour</code> every night at 02:30 in the custom format, as <code>/home/learner/nightly.dump</code>"},{id:"old",title:"In `/var/backups/db` lie the copies of four nights. One of them is unusable. Which day?",type:"answer_submitted",prompt:"File name or date",accept:["harbour-2026-11-16.dump","2026-11-16","/var/backups/db/harbour-2026-11-16.dump","16","16 November"],see:{t:"A plan",id:"s-a-plan"},near:[{k:"ans",v:"harbour-2026-11-14.dump",html:"The oldest one is fine. Try <code>pg_restore -l</code> with each of them and look for an error."},{k:"ans",v:"harbour-2026-11-17.dump",html:"Lucky, that one is fine. Look for the smallest file."}],hints:["<code>ls -l</code> already gives you a suspect. Then ask <code>pg_restore</code>.","<code>pg_restore -l</code> with each file, and look for the one with an error.","<code>for f in /var/backups/db/*.dump; do pg_restore -l $f &gt; /dev/null || echo $f; done</code> finds <strong>harbour-2026-11-16.dump</strong>."],learnHtml:"Four files with the right names. That is all that anybody ever checked. One of them was cut off, perhaps because the disk was full that night. Ask each file for its list of contents, and one of them will not answer.",answer:{v:"harbour-2026-11-16.dump"},titleHtml:"In <code>/var/backups/db</code> lie the copies of four nights. One of them is unusable. Which day?"},{id:"newest",title:"Restore the newest good one into a database `check17`. How many invoices are in it?",type:"answer_submitted",prompt:"Number",accept:["141"],see:{t:"Restoring",id:"s-restoring"},near:[{k:"ans",v:"142",html:"That is the number in the real database. Count in <code>check17</code>."}],hints:["The same two steps as before, with another name and another file.","<code>createdb check17</code>, then <code>pg_restore -d check17</code> with the file of 17 November. Then count in <code>check17</code>.","<code>createdb check17</code>, <code>pg_restore -d check17 /var/backups/db/harbour-2026-11-17.dump</code>, then <code>psql check17 -c &quot;SELECT count(*) FROM invoices;&quot;</code> shows <strong>141</strong>."],learnHtml:"In an emergency, you take the newest copy that works. Each hour that has passed since then is lost work. Compare the number of invoices with the 142 of today, and you see what the company would have to type again.",answer:{v:"141"},titleHtml:"Restore the newest good one into a database <code>check17</code>. How many invoices are in it?"}],flags:[],quiz:[{id:"q1",prompt:"When do you know that a backup is good?",options:["When you have restored it and looked at the data","When the program has ended without any error message","When the file is about as large as the last one"],correct:0,explanation:"A backup that nobody ever restored is a hope. Test it on a schedule, best by a script.",promptHtml:"When do you know that a backup is good?",optionsHtml:["When you have restored it and looked at the data","When the program has ended without any error message","When the file is about as large as the last one"],explHtml:"A backup that nobody ever restored is a hope. Test it on a schedule, best by a script."},{id:"q2",prompt:"The backup runs at 02:30. At 17:00 the disk dies. What is lost?",options:["Nothing","Only the last transaction","All work since 02:30"],correct:2,explanation:"This gap is called the recovery point. If a day is too much, you need more frequent copies, or the archive of the write-ahead log, which can bring back nearly every moment.",promptHtml:"The backup runs at 02:30. At 17:00 the disk dies. What is lost?",optionsHtml:["Nothing","Only the last transaction","All work since 02:30"],explHtml:"This gap is called the recovery point. If a day is too much, you need more frequent copies, or the archive of the write-ahead log, which can bring back nearly every moment."},{id:"q3",prompt:"Which tool reads a file in the custom format?",options:["`pg_restore`","`psql -f`","`pg_dump -r`"],correct:0,explanation:"Text dumps go into psql, archives into pg_restore. Each tool tells you when you give it the wrong kind.",promptHtml:"Which tool reads a file in the custom format?",optionsHtml:["<code>pg_restore</code>","<code>psql -f</code>","<code>pg_dump -r</code>"],explHtml:"Text dumps go into psql, archives into pg_restore. Each tool tells you when you give it the wrong kind."},{id:"q4",prompt:"Ransomware encrypts the server and everything that it can reach. Which copy helps?",options:["The one on the network drive that is always connected","The one on the same server","The one that the server cannot change or delete"],correct:2,explanation:"Offline, or in a place where files can only be added. That is the reason for the rule of at least one copy elsewhere.",promptHtml:"Ransomware encrypts the server and everything that it can reach. Which copy helps?",optionsHtml:["The one on the network drive that is always connected","The one on the same server","The one that the server cannot change or delete"],explHtml:"Offline, or in a place where files can only be added. That is the reason for the rule of at least one copy elsewhere."},{id:"q5",prompt:"Why must a dump be protected like the database itself?",options:["It may contain errors that somebody could make use of","It is very big, and a copy of it would fill the disk","It has all rows, and no roles protect them any more"],correct:2,explanation:"Whoever has the file has the data. Set the mode to 600, encrypt copies that leave the building, and count who can read the folder.",promptHtml:"Why must a dump be protected like the database itself?",optionsHtml:["It may contain errors that somebody could make use of","It is very big, and a copy of it would fill the disk","It has all rows, and no roles protect them any more"],explHtml:"Whoever has the file has the data. Set the mode to 600, encrypt copies that leave the building, and count who can read the folder."}],groups:[{title:"Make a copy",checks:["plain","look","arch","toc"]},{title:"Prove it",checks:["test","loss","back"]},{title:"Protect it",checks:["roles","perm","night"]},{title:"Last week's backups",checks:["old","newest"]}],walk:`<ol>
<li><code>pg_dump harbour &gt; harbour.sql</code></li>
<li><code>less harbour.sql</code>, then <code>grep -c &#39;^COPY&#39; harbour.sql</code></li>
<li><code>pg_dump -Fc -f harbour.dump harbour</code></li>
<li><code>pg_restore -l harbour.dump</code></li>
<li><code>createdb harbour_test</code>, then <code>pg_restore -d harbour_test harbour.dump</code></li>
<li><code>psql harbour -c &quot;DELETE FROM invoices;&quot;</code></li>
<li><code>pg_restore -a -t invoices -d harbour harbour.dump</code></li>
<li><code>sudo -u postgres pg_dumpall --globals-only &gt; roles.sql</code></li>
<li><code>chmod 600 harbour.sql harbour.dump roles.sql</code></li>
<li><code>crontab -e</code></li>
<li><code>pg_restore -l</code> for each file in <code>/var/backups/db</code>.</li>
<li><code>createdb check17</code>, restore, count.</li>
</ol>
`,lessonHtml:`<p>Disks die, people forget a <code>WHERE</code>, and criminals encrypt whole companies. A backup is the only thing that helps against all three. But only if it exists, if it is complete, if somebody can find it, and if somebody has practised how to bring it back.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to save a database with <code>pg_dump</code></li>
<li>How to restore everything, or a single table</li>
<li>What is <strong>not</strong> in a dump</li>
<li>How to protect, test and schedule backups</li>
</ul>
<h2 id="s-two-kinds-of-dumps">Two kinds of dumps</h2>
<p><code>pg_dump</code> connects like any other client, reads everything in one transaction and writes it to a file. The database stays in use, and all tables fit together, because the dump shows one single moment.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Plain text</th>
<th>Custom format</th>
</tr>
</thead>
<tbody><tr>
<td>Command</td>
<td><code>pg_dump harbour &gt; harbour.sql</code></td>
<td><code>pg_dump -Fc -f harbour.dump harbour</code></td>
</tr>
<tr>
<td>Content</td>
<td>SQL statements, readable</td>
<td>a compressed archive</td>
</tr>
<tr>
<td>Restore with</td>
<td><code>psql -d target -f harbour.sql</code></td>
<td><code>pg_restore -d target harbour.dump</code></td>
</tr>
<tr>
<td>One table only</td>
<td>by hand, painful</td>
<td><code>-t name</code></td>
</tr>
<tr>
<td>Good for</td>
<td>small databases, looking inside</td>
<td>everything else</td>
</tr>
</tbody></table></div>
<p>The text file has a clear order: first the tables, then the rows with <code>COPY ... FROM stdin</code>, and at the end keys, indexes and rights. That way the loading is fast, and foreign keys do not get in the way.</p>
<p>Useful options of <code>pg_dump</code>: <code>-s</code> only the structure, <code>-a</code> only the data, <code>-t ships</code> only one table, <code>-O</code> without owners.</p>
<p><strong>Never copy the files under <code>/var/lib/postgresql</code> while the server runs.</strong> They change while you copy, and the copy is worthless.</p>
<h2 id="s-restoring">Restoring</h2>
<pre><code>createdb harbour_test
pg_restore -d harbour_test harbour.dump
</code></pre>
<p>Restore into a <strong>new, empty database</strong> first. Look at it, compare, and only then decide what to do with the real one. This is also how you test a backup.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option of <code>pg_restore</code></th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-l</code></td>
<td>lists the contents, restores nothing</td>
</tr>
<tr>
<td><code>-d name</code></td>
<td>restores into this database</td>
</tr>
<tr>
<td><code>-t invoices</code></td>
<td>only this table</td>
</tr>
<tr>
<td><code>-a</code></td>
<td>only the rows. The table exists already</td>
</tr>
<tr>
<td><code>-c --if-exists</code></td>
<td>drops the objects first</td>
</tr>
<tr>
<td><code>-1</code></td>
<td>all or nothing, in one transaction</td>
</tr>
</tbody></table></div>
<p>If the table still exists and only the rows are lost, use <code>-a -t invoices</code>. Without <code>-a</code>, it tries to make the table again and reports that it is there already.</p>
<h2 id="s-what-is-missing-in-a-dump">What is missing in a dump</h2>
<p>A dump holds <strong>one database</strong>. Roles and their passwords belong to the whole server, so they are not in it. Save them separately:</p>
<pre><code>sudo -u postgres pg_dumpall --globals-only &gt; roles.sql
</code></pre>
<p>The settings in <code>/etc/postgresql</code> are missing as well. Without the roles, a restore on a new server ends in a long list of errors: <em>role &quot;sales_read&quot; does not exist</em>.</p>
<p>In <code>roles.sql</code> stand the scrambled passwords of all roles that have one. They look like <code>SCRAM-SHA-256$4096:...</code>. Nobody can read them directly, but an attacker can try to guess them on his own computer, without any limit.</p>
<h2 id="s-a-backup-is-a-copy-of-all-secrets">A backup is a copy of all secrets</h2>
<p>The dump has every row, and no <code>GRANT</code> protects it any more. Many of the largest data leaks were backup files in a public folder.</p>
<ul>
<li><code>chmod 600</code>, so that only the owner can read it.</li>
<li>A folder that others cannot even list.</li>
<li>Encrypt copies that leave the building.</li>
<li>Delete old ones. Data that you had to delete by law must not live on in a dump of 2019.</li>
</ul>
<h2 id="s-a-plan">A plan</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Name</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>How much work may be lost?</td>
<td><strong>recovery point</strong> (RPO)</td>
<td>one day</td>
</tr>
<tr>
<td>How long may it take until we work again?</td>
<td><strong>recovery time</strong> (RTO)</td>
<td>four hours</td>
</tr>
</tbody></table></div>
<p><strong>3-2-1</strong> is the usual rule: three copies, on two kinds of storage, one of them somewhere else. Today people add: one that nobody can change, not even an administrator, because of ransomware.</p>
<p>Let the computer do it. A line in the crontab:</p>
<pre><code>30 2 * * * pg_dump -Fc -f /home/learner/nightly.dump harbour
</code></pre>
<p>The five fields are minute, hour, day, month and weekday. A file with a fixed name is overwritten each night. Real scripts put the date into the name and remove old files. In a crontab, a <code>%</code> must be written as <code>\\%</code>.</p>
<p><strong>Test on a schedule as well.</strong> A script can restore the newest file each week, count some rows and send a mail. A file can have the right name and be cut off in the middle, because the disk was full that night.</p>
<p>For large and busy databases there is a second way: a copy of all files with <code>pg_basebackup</code>, plus the <strong>write-ahead log</strong>, in which the server writes down every change. With both, you can go back to any minute, for example to the one before the <code>DELETE</code>. This is called point-in-time recovery. It is not part of this simulation.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/backup.html" target="_blank" rel="noopener noreferrer">Backup and restore</a></li>
<li><a href="https://www.postgresql.org/docs/16/app-pgdump.html" target="_blank" rel="noopener noreferrer">pg_dump</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-34, a guide to contingency planning</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"13-logs",title:"Logs and auditing",summary:"Somebody was in the database last night. Read the server log, find out how they got in and what they took, lock the door, and set up the log so that next time you know more.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["postgresql","logging","incident","audit"],objectives:["Read the log of a database server","Follow an attack from the first try to the last statement","Stop a running session and an account","Choose what the server should write down","Keep a history of changes in a table"],standards:{mitre_attack:["T1110.001","T1078","T1213"],nist:["SP 800-92","SP 800-61r3","SP 800-53 AU-2"],cis:["Control 8"],cwe:["CWE-778"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30",admin:!0},apps:["terminal","tablewright","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"Strange letter to our customers",body:"Simon: three customers got a mail that looks like ours, with their correct credit limit in it. Only our database knows that number. Can you check last night? sudo works here, the password is shellschool.",icon:"report"},sql:{db:"harbour",sets:["core","staff"],roles:["CREATE ROLE shopapp LOGIN PASSWORD 'shop'","CREATE ROLE reports LOGIN"],run:"CREATE TABLE price_log (ref text NOT NULL, new_price numeric(10,2) NOT NULL, who text NOT NULL DEFAULT current_user, changed_at timestamptz NOT NULL DEFAULT now());",admin:"GRANT SELECT ON customers TO shopapp; GRANT SELECT, INSERT ON shipments TO shopapp",conf:{log_connections:"on",log_disconnections:"on",log_min_duration_statement:"1000",listen_addresses:"*"},log:"night",hba:`# PostgreSQL Client Authentication Configuration File
# ===================================================
#
# The first line that fits the connection type, database, user and address
# decides how a client has to prove who it is. No line fits: access refused.
#
# TYPE  DATABASE        USER            ADDRESS                 METHOD

# Database administrative login by Unix domain socket
local   all             postgres                                peer

# "local" is for Unix domain socket connections only
local   all             all                                     peer
# IPv4 local connections:
host    all             all             127.0.0.1/32            scram-sha-256
# IPv6 local connections:
host    all             all             ::1/128                 scram-sha-256
host    all             all             0.0.0.0/0               scram-sha-256
`,ghosts:[{user:"shopapp",app:"psql",addr:"198.51.100.201",pid:30096,port:57962,since:"2026-11-18T02:21:36.578Z",sql:["SELECT count(*) FROM shipments"]}]}},checks:[{id:"count",title:"How many times did a password fail? Count in `/var/log/postgresql/postgresql-16-main.log`",type:"answer_submitted",prompt:"Number",accept:["49"],see:{t:"The server log",id:"s-the-server-log"},near:[{k:"cmd",re:"journalctl",fl:"",html:"The database writes its own file. Use the path from the task."},{k:"ans",v:"98",html:"Each failure has two lines, FATAL and DETAIL. Count only the lines with <code>password authentication failed</code>."}],hints:["<code>grep</code> finds lines, and one option makes it count them.","The text is <code>password authentication failed</code>. The path of the file stands in the task.","<code>grep -c &#39;password authentication failed&#39; /var/log/postgresql/postgresql-16-main.log</code> shows <strong>49</strong>."],learnHtml:"Begin with a number, not with reading 590 lines. Everybody mistypes a password now and then. Two or three failures a day are normal. The count tells you whether this day was normal.",answer:{v:"49"},titleHtml:"How many times did a password fail? Count in <code>/var/log/postgresql/postgresql-16-main.log</code>"},{id:"addr",title:"From which address did an outsider try the most passwords?",type:"answer_submitted",prompt:"Address",accept:["198.51.100.201"],see:{t:"Following a session",id:"s-following-a-session"},near:[{k:"ans",v:"10.20.4.52",html:"That is a computer in our own network, with two typing mistakes at nine in the morning."},{k:"ans",v:"203.0.113.77",html:"That one tried five times and gave up. Somebody else was more patient."},{k:"ans",v:"10.20.4.20",html:"That is our own web server. It connects often, and it works."}],hints:["You need the line before each failure, and from it only the address.","<code>grep -B1 &#39;authentication failed&#39; FILE | grep -o &#39;host=[0-9.]*&#39; | sort | uniq -c</code>","The pipeline shows 42 tries from <strong>198.51.100.201</strong>."],learnHtml:"The line with the failure has no address. It stands one line before, where the connection was received. <code>grep -B1</code> prints that line too. Then count the addresses. One of them is a colleague in our own network, the others are not.",answer:{v:"198.51.100.201"},titleHtml:"From which address did an outsider try the most passwords?"},{id:"acc",title:"One account was opened from that address in the end. Which one?",type:"answer_submitted",prompt:"Account",accept:["shopapp"],see:{t:"Following a session",id:"s-following-a-session"},near:[{k:"ans",v:"postgres",html:"They tried it, but <code>postgres</code> has no password, so nobody can log in with one. Look for <code>connection authorized</code>."},{k:"ans",v:"admin",html:"There is no such role here. Which login <strong>worked</strong>? Look for <code>authorized</code>."}],hints:["Look for the lines with this address, and always for the two lines after it.","Among them, one line contains <code>connection authorized</code>. It names the user.","<code>grep -A2 &#39;host=198.51.100.201&#39; FILE | grep authorized</code> shows user=<strong>shopapp</strong>."],learnHtml:"Many failures and then a success from the same address: the password was guessed. The line <code>connection authorized</code> follows two lines after <code>connection received</code>, so <code>grep -A2</code> brings it. From here on, the account counts as stolen.",answer:{v:"shopapp"},titleHtml:"One account was opened from that address in the end. Which one?"},{id:"took",title:"What did they copy out of the database? Name the table",type:"answer_submitted",prompt:"Table",accept:["customers"],see:{t:"Following a session",id:"s-following-a-session"},near:[{k:"ans",v:"staff",html:"They tried, but the line says <code>permission denied</code>. What did work?"},{k:"ans",v:"pg_authid",html:"That is where the passwords are. The server refused. What did work?"}],hints:["Note the number in the brackets of the line <code>authorized</code> at 02:12.","<code>grep &#39;\\[30095\\]&#39; FILE</code> shows the whole session.","One line says <code>COPY customers TO STDOUT</code>. They took the table <strong>customers</strong>."],learnHtml:"Every line of one session has the same number in square brackets. Search for that number, and you see everything that this visitor caused. The big copy is there only because it was slow. The server logs what takes longer than a second.",answer:{v:"customers"},titleHtml:"What did they copy out of the database? Name the table"},{id:"tried",title:"They tried to delete a table as well, and failed. Which one?",type:"answer_submitted",prompt:"Table",accept:["shipments"],see:{t:"Following a session",id:"s-following-a-session"},near:[{k:"ans",v:"customers",html:"That one was copied. Look for the statement with <code>DROP</code>."}],hints:["Look at the errors in the same session. Each <code>ERROR</code> is followed by its <code>STATEMENT</code>.","The statement to remove a table begins with <code>DROP TABLE</code>.","They sent <code>DROP TABLE shipments</code>, and the server said: must be owner of table <strong>shipments</strong>."],learnHtml:"The same session shows what failed. The attacker looked for salaries and passwords, and then wanted to destroy something. The rights that you learned about in the lab on roles have stopped all three. Imagine this account as a superuser.",answer:{v:"shipments"},titleHtml:"They tried to delete a table as well, and failed. Which one?"},{id:"save",title:"Save evidence: copy the log to `~/evidence.log`, and write its SHA-256 checksum into `~/evidence.sha256`",type:"simulated_state",condition:"has(/home/learner/evidence.log, /198\\.51\\.100\\.201/) && has(/home/learner/evidence.sha256, /^[0-9a-f]{64}\\s/)",see:{t:"First aid",id:"s-first-aid"},near:[{k:"if",cond:"exists(/home/learner/evidence.log)",html:"The copy is there. Now the checksum: <code>sha256sum ~/evidence.log &gt; ~/evidence.sha256</code>."},{k:"cmd",re:"md5sum",fl:"",html:"MD5 can be tricked: two different files can have the same sum. Use <code>sha256sum</code>."}],hints:["Two commands of the shell: one copies, one calculates the checksum.","<code>sha256sum FILE</code> prints the checksum. Send it into a file with <code>&gt;</code>.","<code>cp /var/log/postgresql/postgresql-16-main.log ~/evidence.log</code>, then <code>sha256sum ~/evidence.log &gt; ~/evidence.sha256</code>"],learnHtml:"Logs are rotated and overwritten, and whoever gets enough rights can change them. Make a copy now. The checksum is like a fingerprint of the file. If somebody asks in a year, you can show that not a single letter has changed.",answer:{cmds:["cp /var/log/postgresql/postgresql-16-main.log ~/evidence.log","sha256sum ~/evidence.log > ~/evidence.sha256"]},titleHtml:"Save evidence: copy the log to <code>~/evidence.log</code>, and write its SHA-256 checksum into <code>~/evidence.sha256</code>"},{id:"kick",title:"The outsider is still connected. End that session",type:"simulated_state",condition:"sql(SELECT count(*) = 0 FROM pg_stat_activity WHERE client_addr = '198.51.100.201')",see:{t:"First aid",id:"s-first-aid"},near:[{k:"if",cond:"failedLike(/permission denied to terminate/)",html:"Your own role may not do that. Leave psql and come back with <code>sudo -u postgres psql harbour</code>."},{k:"cmd",re:"pg_cancel_backend",fl:"i",html:"That only stops a running statement. The session would stay. Use <code>pg_terminate_backend</code>."}],hints:["You need the superuser, because the session belongs to another role. <code>sudo -u postgres psql harbour</code>","<code>pg_stat_activity</code> has a column <code>client_addr</code>. <code>pg_terminate_backend(pid)</code> ends a session.","<code>SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE client_addr = &#39;198.51.100.201&#39;;</code>"],learnHtml:"The log shows a second connection at 02:21, and no line about its end. So somebody is still in there, right now. As superuser you can see the session with its address, and end it.",answer:{cmds:["sudo -u postgres psql harbour","SELECT pid, usename, client_addr, backend_start, state FROM pg_stat_activity WHERE client_addr IS NOT NULL;","SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE client_addr = '198.51.100.201';"]},titleHtml:"The outsider is still connected. End that session"},{id:"lock",title:"Stop the account from logging in, until the shop has a new password",type:"simulated_state",condition:"sql(SELECT NOT rolcanlogin FROM pg_roles WHERE rolname = 'shopapp')",see:{t:"First aid",id:"s-first-aid"},near:[{k:"cmd",re:"drop role",fl:"i",html:"Then all its rights are lost, and you must set up everything again. <code>NOLOGIN</code> is enough."},{k:"cmd",re:"password",fl:"i",html:"A new password is right in the end. But first close the account, as the task says: <code>NOLOGIN</code>."}],hints:["Roles have an attribute for logging in, and it has an opposite with NO.","<code>ALTER ROLE shopapp ...</code>","<code>ALTER ROLE shopapp NOLOGIN;</code>"],learnHtml:"The visitor knows the password, and will be back in a minute. Close the account. The shop stops working for a while, and somebody will complain. Tell them why. Then give the shop a new, long password and open the account again.",answer:{cmds:["ALTER ROLE shopapp NOLOGIN;"]},titleHtml:"Stop the account from logging in, until the shop has a new password"},{id:"more",title:"Change the settings of the server: write down every statement that changes data or structure (`log_statement`)",type:"simulated_state",condition:"sql(SELECT setting IN ('mod', 'all') FROM pg_settings WHERE name = 'log_statement')",see:{t:"What the server writes down",id:"s-what-the-server-writes-down"},near:[{k:"if",cond:"ranLike(/alter\\s+system\\s+set\\s+log_statement/i)",html:"It is stored, but not valid yet. <code>SELECT pg_reload_conf();</code> and then check with <code>SHOW log_statement;</code>."},{k:"cmd",re:"^set log_statement",fl:"i",html:"That is only for your own session. Use <code>ALTER SYSTEM SET</code>, for the whole server."}],hints:["You need <code>ALTER SYSTEM</code>, and then the server must read its settings again.","<code>ALTER SYSTEM SET log_statement = &#39;mod&#39;;</code>","<code>ALTER SYSTEM SET log_statement = &#39;mod&#39;;</code> and then <code>SELECT pg_reload_conf();</code>"],learnHtml:"You were lucky that the copy took more than a second. <code>log_statement</code> decides which statements are always written down. <code>mod</code> means all that change data or structure. <code>ALTER SYSTEM</code> stores the setting, and the reload makes it valid.",answer:{cmds:["ALTER SYSTEM SET log_statement = 'mod';","SELECT pg_reload_conf();"]},titleHtml:"Change the settings of the server: write down every statement that changes data or structure (<code>log_statement</code>)"},{id:"slow",title:"Statements that take longer than 200 milliseconds shall be in the log as well",type:"simulated_state",condition:"sql(SELECT setting IN ('200', '200ms') FROM pg_settings WHERE name = 'log_min_duration_statement')",see:{t:"What the server writes down",id:"s-what-the-server-writes-down"},near:[{k:"if",cond:"ranLike(/alter\\s+system\\s+set\\s+log_min_duration/i)",html:"Stored. Did you reload? And is the value 200 milliseconds? <code>SHOW log_min_duration_statement;</code>"}],hints:["The setting is <code>log_min_duration_statement</code>, and it takes a time.","The same two steps as before, with the value <code>&#39;200ms&#39;</code>.","<code>ALTER SYSTEM SET log_min_duration_statement = &#39;200ms&#39;;</code> and then <code>SELECT pg_reload_conf();</code>"],learnHtml:"Slow statements are interesting twice: for speed, and for security. Whoever copies a whole table needs time. The limit was one second. A smaller table would have gone out without a trace.",answer:{cmds:["ALTER SYSTEM SET log_min_duration_statement = '200ms';","SELECT pg_reload_conf();"]},titleHtml:"Statements that take longer than 200 milliseconds shall be in the log as well"},{id:"see",title:"Test it: change the `price` of the shipment `HB-26-0150` to 1900, and find your statement in the log",type:"simulated_state",condition:"sql(SELECT price = 1900 FROM shipments WHERE ref = 'HB-26-0150') && printed(/UPDATE[^\\n]*shipments[^\\n]*1900/i)",see:{t:"What the server writes down",id:"s-what-the-server-writes-down"},near:[{k:"if",cond:"sql(SELECT price = 1900 FROM shipments WHERE ref = 'HB-26-0150')",html:"The price is changed. Now find your line in the log, with <code>grep</code> or <code>tail</code>."}],hints:["Change the price in psql, then leave psql and look at the end of the log.","<code>UPDATE shipments SET price = 1900 WHERE ref = &#39;HB-26-0150&#39;;</code>, then <code>grep</code> for <code>UPDATE</code> in the log.","After the update: <code>\\q</code>, then <code>grep &#39;statement: UPDATE&#39; /var/log/postgresql/postgresql-16-main.log</code>"],learnHtml:"A setting that you did not test is a guess. Cause one line yourself, and find it. Look at what stands in it: time, process, role, database and the statement. Is the address missing? That is a setting too: <code>%h</code> in <code>log_line_prefix</code>.",answer:{cmds:["UPDATE shipments SET price = 1900 WHERE ref = 'HB-26-0150';","\\q","grep 'statement: UPDATE' /var/log/postgresql/postgresql-16-main.log"]},titleHtml:"Test it: change the <code>price</code> of the shipment <code>HB-26-0150</code> to 1900, and find your statement in the log"},{id:"hist",title:"Lower the price of `HB-26-0149` to 350, and let the **same** statement write a line into the table `price_log`",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM price_log WHERE ref = 'HB-26-0149' AND new_price = 350) && sql(SELECT price = 350 FROM shipments WHERE ref = 'HB-26-0149') && ranLike(/with[^]*update[^]*returning[^]*insert\\s+into\\s+price_log/i)",see:{t:"A history inside the database",id:"s-a-history-inside-the-database"},near:[{k:"if",cond:"sql(SELECT price = 350 FROM shipments WHERE ref = 'HB-26-0149') && sql(SELECT count(*) = 0 FROM price_log)",html:"The price is changed, but nothing is in the history. Do both in one statement, with <code>WITH</code>."},{k:"if",cond:"failedLike(/does not have a RETURNING clause/)",html:"The second part needs the changed rows. Add <code>RETURNING ref, price</code> to the <code>UPDATE</code>."}],hints:["Look at the example in the lesson. The first step is an <code>UPDATE</code> with <code>RETURNING</code>, the second one is an <code>INSERT</code>.","<code>WITH c AS (UPDATE ... RETURNING ref, price) INSERT INTO price_log (ref, new_price) SELECT ref, price FROM c;</code>","<code>WITH c AS (UPDATE shipments SET price = 350 WHERE ref = &#39;HB-26-0149&#39; RETURNING ref, price) INSERT INTO price_log (ref, new_price) SELECT ref, price FROM c;</code>"],learnHtml:"One statement, two effects: the price changes, and a line about it is written. If one of the two fails, neither happens. <code>who</code> and <code>changed_at</code> come from the defaults of the table, so a program cannot forget them.",answer:{cmds:["psql harbour","WITH c AS (UPDATE shipments SET price = 350 WHERE ref = 'HB-26-0149' RETURNING ref, price)","INSERT INTO price_log (ref, new_price) SELECT ref, price FROM c;"]},titleHtml:"Lower the price of <code>HB-26-0149</code> to 350, and let the <strong>same</strong> statement write a line into the table <code>price_log</code>"}],flags:[],quiz:[{id:"q1",prompt:"50 failed logins, then a successful one from the same address. What do you assume?",options:["The password was guessed. The account is stolen","Somebody remembered the password after a long search","The network was slow, and the server lost the answers"],correct:0,explanation:"Many failures and then a success is the classic picture of a guessed password. End the sessions, block the account, and only then look closer.",promptHtml:"50 failed logins, then a successful one from the same address. What do you assume?",optionsHtml:["The password was guessed. The account is stolen","Somebody remembered the password after a long search","The network was slow, and the server lost the answers"],explHtml:"Many failures and then a success is the classic picture of a guessed password. End the sessions, block the account, and only then look closer."},{id:"q2",prompt:"Why do you copy the log before you change anything?",options:["The server cannot write to a log while somebody is reading it","Logs can be changed or overwritten, the copy proves what you saw","Reading a copy is faster than reading the log itself"],correct:1,explanation:"Evidence first. Even better: all servers send their logs to another computer at once, where an attacker cannot reach them.",promptHtml:"Why do you copy the log before you change anything?",optionsHtml:["The server cannot write to a log while somebody is reading it","Logs can be changed or overwritten, the copy proves what you saw","Reading a copy is faster than reading the log itself"],explHtml:"Evidence first. Even better: all servers send their logs to another computer at once, where an attacker cannot reach them."},{id:"q3",prompt:"What is the drawback of `log_statement = all`?",options:["None, if the disk of the server is large enough for it","The server stops when two people write at the same time","The log becomes huge and holds private data"],correct:2,explanation:"A log is a second copy of your secrets. Choose what you need, protect the file, and delete old ones.",promptHtml:"What is the drawback of <code>log_statement = all</code>?",optionsHtml:["None, if the disk of the server is large enough for it","The server stops when two people write at the same time","The log becomes huge and holds private data"],explHtml:"A log is a second copy of your secrets. Choose what you need, protect the file, and delete old ones."},{id:"q4",prompt:"The log shows a `COPY customers TO STDOUT` because it took more than one second. What would you have seen without that setting?",options:["The same line, but without the duration in front of it","Nothing. Statements that work are not logged by default","Only the name of the table, without the rest of the statement"],correct:1,explanation:"By default, PostgreSQL logs errors, but not successful statements. The thief who makes no mistake leaves no trace.",promptHtml:"The log shows a <code>COPY customers TO STDOUT</code> because it took more than one second. What would you have seen without that setting?",optionsHtml:["The same line, but without the duration in front of it","Nothing. Statements that work are not logged by default","Only the name of the table, without the rest of the statement"],explHtml:"By default, PostgreSQL logs errors, but not successful statements. The thief who makes no mistake leaves no trace."}],groups:[{title:"What happened last night?",checks:["count","addr","acc","took","tried"]},{title:"First aid",checks:["save","kick","lock"]},{title:"Know more next time",checks:["more","slow","see","hist"]}],walk:`<ol>
<li><code>grep -c &#39;password authentication failed&#39; FILE</code></li>
<li><code>grep -B1 &#39;authentication failed&#39; FILE</code>, and count the addresses.</li>
<li><code>grep -A2 &#39;host=198.51.100.201&#39; FILE | grep authorized</code></li>
<li>Take the process number of that session, and search for it.</li>
<li>The same lines show what failed.</li>
<li><code>cp</code>, then <code>sha256sum</code></li>
<li><code>sudo -u postgres psql harbour</code>, then look into <code>pg_stat_activity</code>.</li>
<li><code>ALTER ROLE shopapp NOLOGIN;</code></li>
<li><code>ALTER SYSTEM SET log_statement = &#39;mod&#39;;</code> and <code>SELECT pg_reload_conf();</code></li>
<li>The same for <code>log_min_duration_statement</code>.</li>
<li>An <code>UPDATE</code>, then <code>tail</code> or <code>grep</code> on the log.</li>
<li><code>WITH ... UPDATE ... RETURNING</code>, then <code>INSERT INTO price_log</code>.</li>
</ol>
`,lessonHtml:`<p>Sooner or later somebody asks: who was that? A database can tell you, but only if it was told to write things down <strong>before</strong> it happened. In this lab you read the log of a bad night, and then you make sure that the next log says more.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Where the server log is, and how its lines are built</li>
<li>How to follow one session through the log</li>
<li>What to do first when an account was stolen</li>
<li>Which settings decide what is written</li>
<li>How to keep a history of changes inside the database</li>
</ul>
<h2 id="s-the-server-log">The server log</h2>
<p>On Ubuntu and Debian: <code>/var/log/postgresql/postgresql-16-main.log</code>. Members of the Linux group <code>adm</code> may read it. <code>pg_lsclusters</code> shows the path.</p>
<pre><code>2026-11-17 09:12:00.031 UTC [30002] learner@harbour FATAL:  password authentication failed for user &quot;learner&quot;
2026-11-17 09:12:00.031 UTC [30002] learner@harbour DETAIL:  Connection matched file &quot;/etc/postgresql/16/main/pg_hba.conf&quot; line 18: ...
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>2026-11-17 09:12:00.031 UTC</code></td>
<td>time. Mind the time zone</td>
</tr>
<tr>
<td><code>[30002]</code></td>
<td>number of the server process. <strong>One session, one number</strong></td>
</tr>
<tr>
<td><code>learner@harbour</code></td>
<td>role and database. <code>[unknown]@[unknown]</code> before the login</td>
</tr>
<tr>
<td><code>FATAL</code>, <code>ERROR</code>, <code>LOG</code></td>
<td>how bad it is</td>
</tr>
<tr>
<td><code>DETAIL</code>, <code>STATEMENT</code></td>
<td>belong to the line above</td>
</tr>
</tbody></table></div>
<p>A detail such as <code>Role &quot;root&quot; does not exist.</code> stands only in the log. The person at the other end sees nothing but &quot;authentication failed&quot;. That is on purpose. An attacker must not learn which names exist.</p>
<h2 id="s-following-a-session">Following a session</h2>
<p>The address stands only in the first line of a session, <code>connection received: host=...</code>. All later lines have the process number. A login that worked writes three lines: <code>connection received</code> (from where), <code>connection authenticated</code> (how they proved who they are) and <code>connection authorized</code> (role and database). So work in two steps:</p>
<pre><code>grep &#39;connection received: host=203.0.113.77&#39; FILE      # gives the numbers
grep &#39;\\[30005\\]&#39; FILE                                   # everything from one session
</code></pre>
<p>Good tools from the Linux modules: <code>grep -A2</code> also prints the two lines after a hit, <code>grep -B1</code> the line before. <code>sort | uniq -c | sort -rn</code> counts equal lines.</p>
<p>What to look for:</p>
<ul>
<li>many <code>password authentication failed</code> from one address: <strong>guessing</strong></li>
<li>a <code>connection authorized</code> from an address, at a time, or for an account that does not fit</li>
<li><code>permission denied</code>: somebody tests how far they can go. A program that works does not cause such errors</li>
<li><code>COPY ... TO STDOUT</code> or a <code>SELECT</code> without limit on a table with people</li>
</ul>
<h2 id="s-first-aid">First aid</h2>
<ol>
<li><strong>Save the evidence.</strong> Copy the log and calculate a checksum: <code>sha256sum evidence.log &gt; evidence.sha256</code>. With it you can show later that nobody changed the copy.</li>
<li><strong>Throw them out.</strong> <code>pg_terminate_backend(pid)</code>, with the pid from <code>pg_stat_activity</code>.</li>
<li><strong>Close the door.</strong> <code>ALTER ROLE name NOLOGIN;</code>. A new password alone does not end sessions that are open.</li>
<li><strong>Find out how far they came.</strong> What did the account have rights to? What is in the log, and what could be missing in it?</li>
<li><strong>Tell the people who must know.</strong> If personal data is gone, laws set short limits. The GDPR allows 72 hours to report to the authority.</li>
</ol>
<p>Do not repair and delete in a hurry. Write down what you did, with the time.</p>
<h2 id="s-what-the-server-writes-down">What the server writes down</h2>
<p>By default, PostgreSQL logs errors, but <strong>not</strong> successful logins and <strong>not</strong> statements that worked. A careful thief is invisible.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Values</th>
<th>Writes</th>
</tr>
</thead>
<tbody><tr>
<td><code>log_connections</code>, <code>log_disconnections</code></td>
<td><code>on</code></td>
<td>who came and when they left</td>
</tr>
<tr>
<td><code>log_statement</code></td>
<td><code>none</code>, <code>ddl</code>, <code>mod</code>, <code>all</code></td>
<td>nothing, changes of structure, also changes of data, everything</td>
</tr>
<tr>
<td><code>log_min_duration_statement</code></td>
<td><code>200ms</code></td>
<td>every statement that is slower. <code>0</code> means all, <code>-1</code> none</td>
</tr>
<tr>
<td><code>log_line_prefix</code></td>
<td><code>&#39;%m [%p] %q%u@%d %h &#39;</code></td>
<td>what stands in front. <code>%h</code> adds the address</td>
</tr>
</tbody></table></div>
<p>There are two ways to change a setting for good:</p>
<ul>
<li>in the file <code>/etc/postgresql/16/main/postgresql.conf</code></li>
<li>with SQL, as superuser: <code>ALTER SYSTEM SET log_statement = &#39;mod&#39;;</code></li>
</ul>
<p>Afterwards the server must read its files again: <code>SELECT pg_reload_conf();</code>, or <code>sudo systemctl reload postgresql</code>. A few settings, such as <code>listen_addresses</code>, need a restart.</p>
<p>More is not always better. A log of everything fills the disk, and it holds names, addresses and sometimes passwords. For banks and hospitals there is the extension <strong>pgaudit</strong>, which writes a log for the auditors. Companies send all logs to one central place, where rules watch them day and night.</p>
<h2 id="s-a-history-inside-the-database">A history inside the database</h2>
<p>The log is for people who look after the server. Often the company itself wants to know who changed a price. For that, use a table, and write to it in the <strong>same transaction</strong> as the change. This statement does both:</p>
<pre><code class="language-sql">WITH changed AS (
  UPDATE ships SET capacity = 4000 WHERE name = &#39;Tern&#39;
  RETURNING name, capacity
)
INSERT INTO ship_log (name, capacity)
SELECT name, capacity FROM changed;
</code></pre>
<p>The columns <code>who</code> and <code>changed_at</code> fill themselves with <code>DEFAULT current_user</code> and <code>DEFAULT now()</code>. Programs may only <code>INSERT</code> into such a table, never <code>UPDATE</code> or <code>DELETE</code>.</p>
<p>In real systems, a <strong>trigger</strong> does this: a small function that the server runs at every change, so that nobody can forget it. Triggers are not part of this simulation.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/runtime-config-logging.html" target="_blank" rel="noopener noreferrer">Error reporting and logging</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/92/final" target="_blank" rel="noopener noreferrer">NIST SP 800-92, a guide to log management</a></li>
<li><a href="https://www.pgaudit.org/" target="_blank" rel="noopener noreferrer">pgaudit</a></li>
<li><a href="https://attack.mitre.org/techniques/T1110/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1110.001: password guessing</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"14-injection",title:"SQL injection and its cure",summary:"Watch how a quote in a search field becomes a command, seen from the side of the database. Then repair the shop so that data stays data, and make sure that even a mistake does little harm.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["sql","injection","parameterised-queries","web"],objectives:["Explain why SQL injection works","Recognise it in code and in the log","Repair code with parameters","Limit the damage with few rights"],standards:{mitre_attack:["T1190"],nist:["SP 800-53 SI-10"],cwe:["CWE-89","CWE-250"],owasp:["A03:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30",admin:!0},apps:["shopfront","terminal","tablewright","editor","guide"],open:["shopfront"],banner:!1,notify:{title:"The search breaks on chocolate",body:"From the shop team: when a customer searches for captain's chocolate, the page shows an error. Please have a look. This is our own test shop, and you have our written permission to try everything on it.",icon:"report"},shop:!0,sql:{db:"harbour",sets:["core","shop"],roles:["CREATE ROLE shopapp LOGIN PASSWORD 'shop'"],admin:"GRANT ALL ON products, accounts TO shopapp",conf:{log_statement:"all"}}},checks:[{id:"use",title:"Search the shop for `mug`, and look at the statement on the right",type:"simulated_state",condition:"shop.search == mug",see:{t:"Data becomes command",id:"s-data-becomes-command"},near:[{k:"if",cond:"shop.search",html:"That search ran. Now try exactly the word <code>mug</code>."}],hints:["Use the search field on the page of the shop.","Type <code>mug</code> and press <strong>Search</strong>.","Type <code>mug</code> in the field and press Search. On the right, your word stands between two <code>%</code> signs, inside the quotes."],learnHtml:"On the left is the shop, as every visitor sees it. On the right you see what no visitor sees: the statement that the shop sends to the database. What the visitor typed has a colour. Remember where the colour ends.",answer:{steps:["Type <code>mug</code> in the field and press Search.","On the right, your word stands between two <code>%</code> signs, inside the quotes."]},titleHtml:"Search the shop for <code>mug</code>, and look at the statement on the right"},{id:"crash",title:"Search for `captain's`. The database reports a syntax error at or near which letter?",type:"answer_submitted",prompt:"One letter",accept:["s",'"s"',"'s'"],see:{t:"Data becomes command",id:"s-data-becomes-command"},near:[{k:"ans",v:"quote",html:"That is what you typed. Which letter does the error name?"}],hints:["Search for the word with the quote in it, and read the answer on the right side.","The error stands under <strong>Answer</strong>. It names the place where the database stopped understanding.","The database says: syntax error at or near <strong>s</strong>."],learnHtml:"The customer means a chocolate. The database sees a quote, and for it, the text is over. Then comes an <code>s</code> that makes no sense, and the database stops right there. The page shows only that something went wrong. The details are on the right.",answer:{v:"s"},titleHtml:"Search for <code>captain&#39;s</code>. The database reports a syntax error at or near which letter?"},{id:"hide",title:"The shop has products that are not for sale. Make the search show **all** products",type:"simulated_state",condition:"shop.hidden",see:{t:"What an attacker does with it",id:"s-what-an-attacker-does-with-it"},near:[{k:"if",cond:"shop.broke",html:"The statement is broken. Look at the right side: is the rest behind your input switched off with <code>--</code>?"},{k:"if",cond:"shop.search",html:"Begin with a single quote. Otherwise all your words stay inside the text."}],hints:["What do you have to type so that the condition is true for every row?","Three pieces: a quote, <code>OR 1=1</code>, and two minus signs for a comment.","Search for <code>&#39; OR 1=1 --</code>"],learnHtml:"End the text with a quote, add a condition that is always true, and turn the rest into a comment. The rule <code>hidden = false</code> is still there. But <code>AND</code> binds more strongly than <code>OR</code>, so it does not matter any more.",answer:{steps:["Search for <code>&#39; OR 1=1 --</code>"]},titleHtml:"The shop has products that are not for sale. Make the search show <strong>all</strong> products"},{id:"admin",title:"Sign in as `shopadmin` without knowing the password",type:"simulated_state",condition:"shop.admin",see:{t:"What an attacker does with it",id:"s-what-an-attacker-does-with-it"},near:[{k:"if",cond:"shop.tab",html:"Look at the statement on the right. The part with <code>pass_hash</code> must stand behind <code>--</code>."}],hints:["Go to <strong>Sign in</strong>. You know the name. Which signs make the rest of the statement disappear?","After the name comes a quote, then two minus signs.","Name: <code>shopadmin&#39; --</code>, and any password. Then press Sign in."],learnHtml:"The statement has two conditions, one for the name and one for the password. If the second one becomes a comment, only the name is checked. The database is not to blame. It was asked for the account <code>shopadmin</code>, and it gave it.",answer:{steps:["Name: <code>shopadmin&#39; --</code>, and any password.","Then press Sign in."]},titleHtml:"Sign in as <code>shopadmin</code> without knowing the password"},{id:"mails",title:"Make the search list the email addresses from the table `accounts`",type:"simulated_state",condition:"shop.mails",see:{t:"What an attacker does with it",id:"s-what-an-attacker-does-with-it"},near:[{k:"if",cond:"shop.broke == each UNION query must have the same number of columns",html:"The first query has two columns. Add a number to yours: <code>SELECT email, 0</code>."},{k:"if",cond:"shop.broke ~ /UNION types/",html:"The second column is a price, so it must be a number: <code>0</code>."}],hints:["Search for something that no product has, end the text, and join a second query.","The second query is <code>SELECT email, 0 FROM accounts</code>. In front of it stands <code>UNION</code>, and the rest is a comment.","Search for <code>zz&#39; UNION SELECT email, 0 FROM accounts --</code>"],learnHtml:"<code>UNION</code> puts the rows of a second query under the first one. The first query has two columns, a text and a number. So the second one needs a text and a number, too: the email and any number, for example 0.",answer:{steps:["Search for <code>zz&#39; UNION SELECT email, 0 FROM accounts --</code>"]},titleHtml:"Make the search list the email addresses from the table <code>accounts</code>"},{id:"log",title:"Find that last statement in the server log. Which word joined the second query to the first one?",type:"answer_submitted",prompt:"One word",accept:["UNION","UNION ALL"],see:{t:"How it looks in the log",id:"s-how-it-looks-in-the-log"},near:[{k:"ans",v:"SELECT",html:"Both queries have a <code>SELECT</code>. Which word stands <strong>between</strong> them?"},{k:"ans",v:"OR",html:"That was in the attack before. Look at the statement with <code>email</code>."}],hints:["Open the terminal. The log is <code>/var/log/postgresql/postgresql-16-main.log</code>.","<code>grep accounts</code> finds the statements with that table. The second query was joined with one word.","<code>grep &#39;FROM accounts --&#39; /var/log/postgresql/postgresql-16-main.log</code> shows your statement with <strong>UNION</strong> in it."],learnHtml:"This server writes down every statement. So the whole attack stands in the log, letter by letter, with the time and the role <code>shopapp</code>. If somebody looks. A rule that searches for such words in the log is one of the first things that a security team sets up.",answer:{v:"UNION"},titleHtml:"Find that last statement in the server log. Which word joined the second query to the first one?"},{id:"prep",title:"In psql: prepare a statement `find` with one parameter that searches the names of the products, and execute it with `%captain's%`",type:"simulated_state",condition:"ranLike(/prepare\\s+find\\b[^]*\\$1/i) && ranLike(/execute\\s+find\\s*\\(\\s*'%captain''s%'\\s*\\)/i)",see:{t:"The cure: parameters",id:"s-the-cure-parameters"},near:[{k:"cmd",re:"'\\$1'|%\\$1%",fl:"i",html:"Inside quotes, <code>$1</code> is only a text. It stands alone: <code>ILIKE $1</code>. The <code>%</code> signs belong to the value."},{k:"if",cond:"ranLike(/prepare\\s+find/i)",html:"Prepared. Now <code>EXECUTE find(&#39;%captain&#39;&#39;s%&#39;);</code>, with the quote written twice."}],hints:["<code>PREPARE find(text) AS SELECT ... WHERE name ILIKE $1;</code>","The value for the pattern is <code>&#39;%captain&#39;&#39;s%&#39;</code>, with a doubled quote.","<code>PREPARE find(text) AS SELECT name, price FROM products WHERE name ILIKE $1;</code> and then <code>EXECUTE find(&#39;%captain&#39;&#39;s%&#39;);</code>"],learnHtml:"<code>PREPARE</code> sends the statement with a gap, and the server understands it. <code>EXECUTE</code> brings the value later. By then it is too late to change the meaning. The quote is doubled here only because you type SQL yourself. A program would send the value as it is.",answer:{cmds:["psql harbour","PREPARE find(text) AS SELECT name, price FROM products WHERE name ILIKE $1;","EXECUTE find('%captain''s%');"]},titleHtml:"In psql: prepare a statement <code>find</code> with one parameter that searches the names of the products, and execute it with <code>%captain&#39;s%</code>"},{id:"fix1",title:"Repair `search` in `/srv/shop/queries.py`: the text of the visitor must travel separately from the statement",type:"simulated_state",condition:"shop(search)",see:{t:"The cure: parameters",id:"s-the-cure-parameters"},near:[{k:"if",cond:"has(/srv/shop/queries.py, /ILIKE '%?%s%?'/)",html:"There are still quotes around the placeholder. It must stand alone: <code>ILIKE %s</code>."},{k:"if",cond:"has(/srv/shop/queries.py, /term\\.replace/)",html:"Doubling the quotes by hand works for texts, until somebody forgets it. Use a parameter."},{k:"if",cond:"has(/srv/shop/queries.py, /ILIKE %s/)",html:"Nearly. The value needs the <code>%</code> signs, and it goes into brackets with a comma: <code>(&quot;%&quot; + term + &quot;%&quot;,)</code>. Try <code>mug</code> in the shop and read the right side."}],hints:["Two things change: the statement gets a placeholder, and <code>db.execute</code> gets a second argument.","The statement ends in <code>name ILIKE %s&quot;</code>. The value is <code>&quot;%&quot; + term + &quot;%&quot;</code>.","<code>sql = &quot;SELECT name, price FROM products WHERE hidden = false AND name ILIKE %s&quot;</code> and <code>return db.execute(sql, (&quot;%&quot; + term + &quot;%&quot;,))</code>. Then save."],learnHtml:"The file is in the tab <strong>Code</strong> beside the shop, or <code>/srv/shop/queries.py</code> for <code>nano</code> and the editor. Put <code>%s</code> in the place of the value, without quotes, and give the value to <code>execute</code> as a second argument. The <code>%</code> signs of the pattern move to the value.",answer:{steps:["<code>sql = &quot;SELECT name, price FROM products WHERE hidden = false AND name ILIKE %s&quot;</code> and <code>return db.execute(sql, (&quot;%&quot; + term + &quot;%&quot;,))</code>.","Then save."]},titleHtml:"Repair <code>search</code> in <code>/srv/shop/queries.py</code>: the text of the visitor must travel separately from the statement"},{id:"fix2",title:"Repair `product`. A number has no quotes, and is as dangerous as a text",type:"simulated_state",condition:"shop(product)",see:{t:"The cure: parameters",id:"s-the-cure-parameters"},near:[{k:"if",cond:"has(/srv/shop/queries.py, /\\(sql, \\(number\\)\\)/)",html:"<code>(number)</code> is only a number in brackets. The comma makes a list with one value: <code>(number,)</code>."},{k:"if",cond:"has(/srv/shop/queries.py, /id = '%s'|id = '\\{number\\}'/)",html:"Quotes do not help, the visitor can end them again. Use <code>%s</code> alone, and a second argument."},{k:"if",cond:"has(/srv/shop/queries.py, /\\{int\\(number\\)\\}/)",html:"That stops this trick, but the statement is still glued together. Use <code>%s</code> and a second argument."}],hints:["The same change as before. The placeholder is <code>%s</code> for numbers as well.","Take away the <code>f</code> in front of the text, and write <code>id = %s</code>. The second argument is <code>(number,)</code>, with a comma.","<code>sql = &quot;SELECT name, category, price, stock FROM products WHERE hidden = false AND id = %s&quot;</code> and <code>return db.execute(sql, (number,))</code>"],learnHtml:"There is no quote here, so nobody thinks of injection. Try <code>4 OR 1=1</code> as a number, and all products appear, the secret ones too. With a parameter, the database expects a number in this place, and refuses everything else.",answer:{steps:["<code>sql = &quot;SELECT name, category, price, stock FROM products WHERE hidden = false AND id = %s&quot;</code> and <code>return db.execute(sql, (number,))</code>"]},titleHtml:"Repair <code>product</code>. A number has no quotes, and is as dangerous as a text"},{id:"fix3",title:"Repair `login` as well",type:"simulated_state",condition:"shop(login)",see:{t:"The cure: parameters",id:"s-the-cure-parameters"},near:[{k:"if",cond:'has(/srv/shop/queries.py, /" % \\(name, secret\\)/)',html:"The <code>%</code> behind the text still builds the statement in Python. Remove it, and give <code>(name, secret)</code> to <code>db.execute</code>."},{k:"if",cond:"has(/srv/shop/queries.py, /login = '%s'/)",html:"Take the single quotes around <code>%s</code> away. The placeholder stands alone."}],hints:["The two <code>%s</code> can stay, without the quotes. The <code>% (name, secret)</code> behind the text must go.","<code>execute</code> gets the two values as its second argument.","<code>sql = &quot;SELECT login, role FROM accounts WHERE login = %s AND pass_hash = %s&quot;</code> and <code>return db.execute(sql, (name, secret))</code>"],learnHtml:"Look closely. There is a <code>%s</code> already, but with a <code>%</code> operator behind the text. That is Python filling in the text itself, <strong>before</strong> the database sees it. The safe form has a comma: the values go to <code>execute</code>.",answer:{steps:["<code>sql = &quot;SELECT login, role FROM accounts WHERE login = %s AND pass_hash = %s&quot;</code> and <code>return db.execute(sql, (name, secret))</code>"]},titleHtml:"Repair <code>login</code> as well"},{id:"again",title:"Try your own trick once more on the sign-in page. It must fail now",type:"simulated_state",condition:"shop.blocked == login",see:{t:"The cure: parameters",id:"s-the-cure-parameters"},near:[{k:"if",cond:"shop(login)",html:"The function is safe now. Try the name <code>shopadmin&#39; --</code> on the page <strong>Sign in</strong>."}],hints:["Sign out first, if you are still the administrator. Then try the same name as before.","Name <code>shopadmin&#39; --</code>, any password.","Sign in with <code>shopadmin&#39; --</code>. The page says that the name or the password is wrong. That is what you want to see."],learnHtml:"Never believe a repair that you have not attacked. Use the same input as before. Look at the right side: the statement has gaps now, and your trick arrives as a plain value. No account has such a name.",answer:{steps:["Sign in with <code>shopadmin&#39; --</code>.","The page says that the name or the password is wrong.","That is what you want to see."]},titleHtml:"Try your own trick once more on the sign-in page. It must fail now"},{id:"least",title:"The second net: the shop only reads. Take every other right on `products` and `accounts` away from `shopapp`",type:"simulated_state",condition:"sql(SELECT has_table_privilege('shopapp', 'products', 'SELECT') AND has_table_privilege('shopapp', 'accounts', 'SELECT') AND NOT has_table_privilege('shopapp', 'products', 'INSERT,UPDATE,DELETE,TRUNCATE') AND NOT has_table_privilege('shopapp', 'accounts', 'INSERT,UPDATE,DELETE,TRUNCATE'))",see:{t:"The second net",id:"s-the-second-net"},near:[{k:"if",cond:"sql(SELECT NOT has_table_privilege('shopapp', 'products', 'SELECT'))",html:"Now the shop cannot even read. Give it <code>SELECT</code> back."},{k:"if",cond:"failedLike(/must be owner|permission denied/)",html:"The tables belong to <code>learner</code>. Connect with <code>psql harbour</code>."}],hints:["The tables belong to you, so you can do it in psql as yourself.","First take all away with <code>REVOKE ALL</code>, then give <code>SELECT</code> back.","<code>REVOKE ALL ON products, accounts FROM shopapp;</code> and then <code>GRANT SELECT ON products, accounts TO shopapp;</code>"],learnHtml:"One day somebody writes a new query and forgets the parameter. Then the rights decide how bad it is. At the moment, <code>shopapp</code> may change and delete everything in these tables. A shop that only reads needs <code>SELECT</code>, and nothing else.",answer:{cmds:["REVOKE ALL ON products, accounts FROM shopapp;","GRANT SELECT ON products, accounts TO shopapp;"]},titleHtml:"The second net: the shop only reads. Take every other right on <code>products</code> and <code>accounts</code> away from <code>shopapp</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is the real cause of SQL injection?",options:["Text from outside becomes a part of the statement","A version of the database that is no longer supported","Weak passwords for the role that the program uses"],correct:0,explanation:"The database does exactly what the statement says. The program has built the wrong statement.",promptHtml:"What is the real cause of SQL injection?",optionsHtml:["Text from outside becomes a part of the statement","A version of the database that is no longer supported","Weak passwords for the role that the program uses"],explHtml:"The database does exactly what the statement says. The program has built the wrong statement."},{id:"q2",prompt:"Which cure solves the problem at its root?",options:["Send the statement and the values separately","Remove words such as UNION and SELECT from every input","Show the visitor no error messages of the database"],correct:0,explanation:"Lists of forbidden words can be tricked, and they break honest input. With parameters, a value can never become a command.",promptHtml:"Which cure solves the problem at its root?",optionsHtml:["Send the statement and the values separately","Remove words such as UNION and SELECT from every input","Show the visitor no error messages of the database"],explHtml:"Lists of forbidden words can be tricked, and they break honest input. With parameters, a value can never become a command."},{id:"q3",prompt:"Where can you NOT use a parameter?",options:["For the name of a column","For a number without quotes","For a text with a quote in it"],correct:0,explanation:"A parameter is always a value. For names of columns, compare the wish of the visitor with a fixed list of allowed names.",promptHtml:"Where can you NOT use a parameter?",optionsHtml:["For the name of a column","For a number without quotes","For a text with a quote in it"],explHtml:"A parameter is always a value. For names of columns, compare the wish of the visitor with a fixed list of allowed names."},{id:"q4",prompt:"The shop shows only 'Something went wrong' now. Is the hole closed?",options:["No. The statement is still built from the input","Yes. Without the message, nobody can find the hole"],correct:0,explanation:"This is called blind injection: the attacker asks yes or no questions, and watches how the page or its speed changes.",promptHtml:"The shop shows only &#39;Something went wrong&#39; now. Is the hole closed?",optionsHtml:["No. The statement is still built from the input","Yes. Without the message, nobody can find the hole"],explHtml:"This is called blind injection: the attacker asks yes or no questions, and watches how the page or its speed changes."},{id:"q5",prompt:"Is it fine to try a single quote in the search field of any website?",options:["Yes, because a quote is only one single character","Only with the written permission of the owner","Yes, if you tell the owner about it afterwards"],correct:1,explanation:"In many countries, even a test without permission is a crime. Use your own systems, practice labs like this one, or official bug bounty programmes, within their rules.",promptHtml:"Is it fine to try a single quote in the search field of any website?",optionsHtml:["Yes, because a quote is only one single character","Only with the written permission of the owner","Yes, if you tell the owner about it afterwards"],explHtml:"In many countries, even a test without permission is a crime. Use your own systems, practice labs like this one, or official bug bounty programmes, within their rules."}],groups:[{title:"See it",checks:["use","crash","hide","admin","mails","log"]},{title:"Understand the cure",checks:["prep"]},{title:"Repair the shop",checks:["fix1","fix2","fix3","again"]},{title:"The second net",checks:["least"]}],walk:`<ol>
<li>Type <code>mug</code> in the shop and press Search.</li>
<li>Search for <code>captain&#39;s</code>, and read the answer of the database.</li>
<li><code>&#39; OR 1=1 --</code></li>
<li>Sign in with the name <code>shopadmin&#39; --</code> and any password.</li>
<li><code>zz&#39; UNION SELECT email, 0 FROM accounts --</code></li>
<li>Search the log for <code>accounts</code>.</li>
<li><code>PREPARE</code>, then <code>EXECUTE</code>. Double the quote there, because now you write SQL yourself.</li>
<li>The tab <strong>Code</strong> shows the file. Change it and press Save.</li>
<li>The same for <code>product</code>, with a comma after the single value.</li>
<li>The same for <code>login</code>, with two values.</li>
<li>The trick with <code>--</code> again.</li>
<li><code>REVOKE</code>, or first take all and then give <code>SELECT</code>.</li>
</ol>
<p>The shop understands a small part of Python: functions, variables, <code>if</code>, strings, and <code>db.execute</code>. That is enough for this file.</p>
`,lessonHtml:`<p><strong>SQL injection</strong> has been known since 1998, and it is still found every week. It is not a mistake of the database. A program glues a text from a stranger into a statement, and the database obeys the result. In this lab you see it from the side of the database. After that, the cure will seem obvious.</p>
<p><strong>Only on this shop.</strong> It is simulated, it belongs to the lab, and you have permission. On any other system you need the written permission of the owner.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why a single quote can break a page</li>
<li>What an attacker can do with it</li>
<li>How it looks in the code and in the log</li>
<li>The cure: statement and values travel separately</li>
<li>Why few rights are the second net</li>
</ul>
<h2 id="s-data-becomes-command">Data becomes command</h2>
<p>The shop builds its statement like this:</p>
<pre><code class="language-python">sql = &quot;SELECT name, price FROM products WHERE hidden = false AND name ILIKE &#39;%&quot; + term + &quot;%&#39;&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>The visitor types</th>
<th>The database receives</th>
</tr>
</thead>
<tbody><tr>
<td><code>mug</code></td>
<td><code>... name ILIKE &#39;%mug%&#39;</code></td>
</tr>
<tr>
<td><code>captain&#39;s</code></td>
<td><code>... name ILIKE &#39;%captain&#39;s%&#39;</code></td>
</tr>
</tbody></table></div>
<p>In the second line, the text ends after <code>captain</code>. The rest, <code>s%&#39;</code>, makes no sense, and the server reports a <em>syntax error at or near &quot;s&quot;</em>. An honest customer has just found a hole.</p>
<p>An error like that is a signal: <strong>my input is read as SQL</strong>. If a stranger can break the statement, he can also build it further.</p>
<h2 id="s-what-an-attacker-does-with-it">What an attacker does with it</h2>
<p>Three things from the SQL that you know are enough:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Piece</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>&#39;</code></td>
<td>ends the text. What follows is SQL</td>
</tr>
<tr>
<td><code>OR 1=1</code></td>
<td>a condition that is always true, so every row fits</td>
</tr>
<tr>
<td><code>--</code></td>
<td>starts a comment. The rest of the original statement is ignored</td>
</tr>
</tbody></table></div>
<p><strong>More rows.</strong> With <code>&#39; OR 1=1 --</code>, the condition becomes: name fits, <strong>or</strong> 1 is 1. <code>AND</code> binds more strongly than <code>OR</code>, as you know, so the rule <code>hidden = false</code> has no effect any more.</p>
<p><strong>Signing in without a password.</strong> The name <code>shopadmin&#39; --</code> turns the check of the password into a comment:</p>
<pre><code class="language-sql">SELECT login, role FROM accounts WHERE login = &#39;shopadmin&#39; --&#39; AND pass_hash = &#39;...&#39;
</code></pre>
<p><strong>Other tables.</strong> <code>UNION</code> puts the rows of a second query under the first one. Both need the same number of columns, with types that fit.</p>
<p>Whatever the program may do in the database, the attacker may do now. That is why the rights of the shop matter so much.</p>
<p><strong>A number is no better.</strong> <code>WHERE id = {number}</code> has no quote to break out of, so the attacker does not even need one: <code>4 OR 1=1</code>.</p>
<h2 id="s-how-it-looks-in-the-log">How it looks in the log</h2>
<p>With <code>log_statement = all</code>, the complete statements stand in the server log. Signs of an attack:</p>
<ul>
<li>syntax errors from a program that never made any before</li>
<li><code>OR 1=1</code>, <code>UNION SELECT</code>, <code>--</code> in the middle of a statement</li>
<li>questions about <code>information_schema</code> or <code>pg_catalog</code> from a shop</li>
</ul>
<h2 id="s-the-cure-parameters">The cure: parameters</h2>
<p>Send the statement and the values <strong>separately</strong>:</p>
<pre><code class="language-python">sql = &quot;SELECT name FROM ships WHERE kind = %s AND name ILIKE %s&quot;
return db.execute(sql, (kind, &quot;%&quot; + name + &quot;%&quot;))
</code></pre>
<ul>
<li><code>%s</code> is a <strong>placeholder</strong>. It stands alone, without quotes around it.</li>
<li>The values come as the second argument of <code>execute</code>, in brackets, with commas. A single value needs a comma as well: <code>(number,)</code>.</li>
<li>The signs <code>%</code> for <code>ILIKE</code> belong to the <strong>value</strong>, not to the statement.</li>
</ul>
<p>The database first reads the statement with its gaps, <code>... WHERE kind = $1</code>, and understands what it has to do. Only then do the values arrive. They fill the gaps and can never become a command, whatever is in them. <code>captain&#39;s</code> works, and <code>&#39; OR 1=1 --</code> is only a strange name that no product has.</p>
<p>This is called a <strong>parameterised query</strong>, or prepared statement. Every language has it. In psql you can see it with bare hands:</p>
<pre><code class="language-sql">PREPARE by_kind(text) AS SELECT name FROM ships WHERE kind = $1;
EXECUTE by_kind(&#39;ferry&#39;);
</code></pre>
<p>In Python code, watch out for the small difference:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Dangerous</th>
<th>Safe</th>
</tr>
</thead>
<tbody><tr>
<td><code>&quot;... = &#39;%s&#39;&quot; % (name,)</code></td>
<td><code>execute(&quot;... = %s&quot;, (name,))</code></td>
</tr>
<tr>
<td><code>f&quot;... = {number}&quot;</code></td>
<td><code>execute(&quot;... = %s&quot;, (number,))</code></td>
</tr>
<tr>
<td><code>&quot;... = &#39;&quot; + name + &quot;&#39;&quot;</code></td>
<td><code>execute(&quot;... = %s&quot;, (name,))</code></td>
</tr>
</tbody></table></div>
<h2 id="s-what-does-not-cure-it">What does not cure it</h2>
<ul>
<li><strong>Lists of bad words.</strong> Attackers know a hundred ways to write the same thing, and Mr. O&#39;Hara cannot order any more.</li>
<li><strong>Doubling the quotes by hand.</strong> It works for texts, not for numbers, and one day somebody forgets it.</li>
<li><strong>Hiding the error messages.</strong> Good, but the hole stays. The attacker asks yes or no questions instead. This is called <strong>blind</strong> injection.</li>
<li><strong>A web application firewall.</strong> It stops the simple attempts. Take it as an extra, not as a cure.</li>
</ul>
<p>Names of tables and columns cannot be parameters. If the visitor may choose the sorting, compare the wish with a fixed list.</p>
<h2 id="s-the-second-net">The second net</h2>
<p>Everybody makes mistakes. So plan for the day when one query was forgotten:</p>
<ul>
<li>The shop has a role of its own, with the few rights that it needs. A shop that only reads must not be able to <code>UPDATE</code> or <code>DELETE</code>.</li>
<li>Passwords are stored only as slow hashes, so that a stolen table is not yet a stolen password.</li>
<li>The log shows it, and somebody looks at the log.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: SQL injection prevention</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/89.html" target="_blank" rel="noopener noreferrer">CWE-89: SQL injection</a></li>
<li><a href="https://www.psycopg.org/psycopg3/docs/basic/params.html" target="_blank" rel="noopener noreferrer">psycopg: passing parameters to queries</a></li>
<li><a href="https://www.postgresql.org/docs/16/sql-prepare.html" target="_blank" rel="noopener noreferrer">PREPARE in PostgreSQL</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"15-nosql",title:"Databases without tables",summary:"Not every database speaks SQL. Search a store of documents, learn when that is a good idea and when it is not, and close a server that stood open for the whole world.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["nosql","documents","json","hardening"],objectives:["Name the main kinds of NoSQL databases","Search documents with filters","Change and group documents","Work with JSON in PostgreSQL","Switch on accounts and limit the network of a database server"],standards:{mitre_attack:["T1190","T1213"],nist:["SP 800-53 AC-3","SP 800-53 SC-7"],cis:["Control 4"],cwe:["CWE-306","CWE-1188"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30",admin:!0},apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"The inventory lives somewhere else",body:"Paige: our list of devices is not in PostgreSQL. Somebody put it into Kelp two years ago, a document store. Please check what is in there, and whether it is safe. sudo works, the password is shellschool.",icon:"report"},sql:{db:"harbour",sets:["core"],run:`CREATE TABLE old_inventory (id integer PRIMARY KEY, doc jsonb NOT NULL);
INSERT INTO old_inventory VALUES
  (1, '{"name": "crane-ctl-1", "kind": "controller", "location": {"building": "C", "floor": 0}}'),
  (2, '{"name": "scale-01", "kind": "scale", "location": {"building": "B", "floor": 0}, "calibrated": "2024-05-02"}'),
  (3, '{"name": "scale-02", "kind": "scale", "location": {"building": "B", "floor": 0}}'),
  (4, '{"name": "door-07", "kind": "door", "location": {"building": "A", "floor": 1}, "tags": ["badge", "outside"]}');
`},kelp:{data:{harbour:{devices:[{name:"cam-01",kind:"camera",ip:"10.20.4.101",owner:"ops",location:{building:"A",floor:0},software:[{name:"busybox",version:"1.36.1"},{name:"openssl",version:"3.0.13"}],lastSeen:{$date:"2026-11-18T08:51:00Z"}},{name:"cam-02",kind:"camera",ip:"10.20.4.102",owner:"ops",location:{building:"A",floor:2},software:[{name:"busybox",version:"1.20.0"},{name:"openssl",version:"1.0.2k"}],lastSeen:{$date:"2026-11-18T08:50:00Z"}},{name:"cam-03",kind:"camera",ip:"10.20.4.103",location:{building:"B",floor:1},software:[{name:"busybox",version:"1.36.1"}],lastSeen:{$date:"2026-08-02T17:12:00Z"}},{name:"print-01",kind:"printer",ip:"10.20.4.111",owner:"it",location:{building:"A",floor:1},pages:48210,lastSeen:{$date:"2026-11-18T07:32:00Z"}},{name:"print-02",kind:"printer",ip:"10.20.4.112",owner:"it",location:{building:"A",floor:2},pages:9120,lastSeen:{$date:"2026-11-17T16:05:00Z"}},{name:"srv-files01",kind:"server",ip:"10.20.4.17",owner:"it",location:{building:"A",floor:0,rack:2},software:[{name:"nginx",version:"1.24.0"},{name:"openssl",version:"3.0.13"}],tags:["linux","critical"],lastSeen:{$date:"2026-11-18T09:10:00Z"}},{name:"srv-db01",kind:"server",ip:"10.20.4.30",owner:"it",location:{building:"A",floor:0,rack:2},software:[{name:"postgresql",version:"16.4"},{name:"openssl",version:"3.0.13"}],tags:["linux","critical"],lastSeen:{$date:"2026-11-18T09:11:00Z"}},{name:"srv-gate",kind:"server",ip:"10.20.4.41",location:{building:"C",floor:0},software:[{name:"openssl",version:"1.0.2k"},{name:"gatectl",version:"4.1"}],tags:["windows"],lastSeen:{$date:"2026-11-18T09:02:00Z"}},{name:"lap-mary",kind:"laptop",owner:"mary",location:{building:"A",floor:2},lastSeen:{$date:"2026-11-18T08:44:00Z"}},{name:"lap-lily",kind:"laptop",owner:"lily",location:{building:"A",floor:2},lastSeen:{$date:"2026-11-17T18:20:00Z"}},{name:"lap-spare",kind:"laptop",location:{building:"A",floor:1},lastSeen:{$date:"2026-03-11T10:00:00Z"}},{name:"tablet-dock",kind:"tablet",ip:"10.20.4.133",owner:"ops",location:{building:"C",floor:0},lastSeen:{$date:"2026-11-18T06:58:00Z"}}],notes:[{text:"Import from the old spreadsheet",by:"martin",year:2024}]}}}},checks:[{id:"conn",title:"Open the database `harbour` with the shell of Kelp, `kelpsh`, and list its collections",type:"simulated_state",condition:"kelpranLike(/^\\s*(show\\s+(collections|tables)|db\\.getCollectionNames)/)",see:{t:"Searching",id:"s-searching"},near:[{k:"cmd",re:"^kelpsh\\s*$",fl:"",html:"That opens the empty database <code>test</code>. Type <code>use harbour</code>, then <code>show collections</code>."},{k:"cmd",re:"\\\\dt",fl:"",html:"That belongs to psql. Here it is <code>show collections</code>."}],hints:["The program is <code>kelpsh</code>, and it takes the name of the database.","Inside, <code>show</code> lists things.","<code>kelpsh harbour</code>, then <code>show collections</code>"],learnHtml:"Kelp has a shell of its own, as psql is for PostgreSQL. The prompt shows the database. Read the lines at the start: the server itself warns that nobody has to log in. A <strong>collection</strong> is what a table is in SQL.",answer:{cmds:["kelpsh harbour","show collections"]},titleHtml:"Open the database <code>harbour</code> with the shell of Kelp, <code>kelpsh</code>, and list its collections"},{id:"count",title:"How many documents are in the collection `devices`?",type:"answer_submitted",prompt:"Number",accept:["12","twelve"],see:{t:"Searching",id:"s-searching"},near:[{k:"ans",v:"2",html:"That is the number of collections. How many documents are in <code>devices</code>?"},{k:"ans",v:"1",html:"That is the collection <code>notes</code>. Count in <code>devices</code>."}],hints:["<code>db.devices.</code> and then a word for counting documents.","<code>countDocuments()</code>","<code>db.devices.countDocuments()</code> answers <strong>12</strong>."],learnHtml:"A document is a record with named fields. Each command starts with <code>db</code>, then comes the collection, then what you want to do, with dots between them. The brackets at the end are always needed.",answer:{v:"12"},titleHtml:"How many documents are in the collection <code>devices</code>?"},{id:"find",title:"Show all documents of the kind `camera`",type:"simulated_state",condition:"kelp(db.devices.find({ kind: 'camera' }))",see:{t:"Searching",id:"s-searching"},near:[{k:"cmd",re:"find\\(\\s*kind",fl:"",html:"The filter needs curly brackets: <code>find({ kind: &#39;camera&#39; })</code>."},{k:"cmd",re:"find\\(\\{\\s*kind\\s*=",fl:"",html:"Between the name and the value stands a colon."},{k:"cmd",re:"find\\(\\{\\s*kind:\\s*camera",fl:"",html:"<code>camera</code> is a text, so it needs quotes."}],hints:["<code>find</code> takes a filter in round and curly brackets.","The filter is <code>{ kind: &#39;camera&#39; }</code>.","<code>db.devices.find({ kind: &#39;camera&#39; })</code>"],learnHtml:"A filter is a document, too: it names the fields and the values that must fit. Look at the answer. The three cameras do not have the same fields. In a table, that would mean empty columns.",answer:{cmds:["db.devices.find({ kind: 'camera' })"]},titleHtml:"Show all documents of the kind <code>camera</code>"},{id:"deep",title:"Show the devices on floor 2. The floor is inside of `location`",type:"simulated_state",condition:"kelp(db.devices.find({ 'location.floor': 2 }))",see:{t:"Searching",id:"s-searching"},near:[{k:"cmd",re:"find\\(\\{\\s*location\\.floor",fl:"",html:"The name has a dot in it, so it needs quotes: <code>&#39;location.floor&#39;</code>."},{k:"cmd",re:"location:\\s*\\{\\s*floor:\\s*2",fl:"",html:"That looks for a location that is <strong>exactly</strong> <code>{ floor: 2 }</code>, with no building in it. Use the dot: <code>&#39;location.floor&#39;: 2</code>."},{k:"cmd",re:"floor'?:\\s*'2'",fl:"",html:"The floor is a number. <code>&#39;2&#39;</code> is a text and fits nothing."}],hints:["The path is <code>location.floor</code>.","A name with a dot stands in quotes. The value is a number, without quotes.","<code>db.devices.find({ &#39;location.floor&#39;: 2 })</code>"],learnHtml:"The floor is not a field of the device. It is a field inside of <code>location</code>. Write the way to it with a dot. Because of the dot, the name needs quotes, or the shell does not understand it.",answer:{cmds:["db.devices.find({ 'location.floor': 2 })"]},titleHtml:"Show the devices on floor 2. The floor is inside of <code>location</code>"},{id:"old",title:"Show the devices that nobody has seen since 1 October 2026 (`lastSeen`)",type:"simulated_state",condition:"kelp(db.devices.find({ lastSeen: { $lt: ISODate('2026-10-01') } }))",see:{t:"Searching",id:"s-searching"},near:[{k:"cmd",re:"\\$lt:\\s*'2026",fl:"",html:"That is a text, and the field is a date. The two never fit. Write <code>ISODate(&#39;2026-10-01&#39;)</code>."},{k:"cmd",re:"\\$gt:\\s*ISODate",fl:"",html:"Greater means later. You are looking for the ones from <strong>before</strong> October."}],hints:["The filter for <code>lastSeen</code> is a document with an operator in it.","<code>{ lastSeen: { $lt: ... } }</code>, and the date is <code>ISODate(&#39;2026-10-01&#39;)</code>.","<code>db.devices.find({ lastSeen: { $lt: ISODate(&#39;2026-10-01&#39;) } })</code>"],learnHtml:"Comparisons are operators with a dollar sign. <code>$lt</code> means less than, and for dates that is earlier. A device that is silent for months is broken, stolen or forgotten. A forgotten one gets no updates, and it still has a place in your network.",answer:{cmds:["db.devices.find({ lastSeen: { $lt: ISODate('2026-10-01') } })"]},titleHtml:"Show the devices that nobody has seen since 1 October 2026 (<code>lastSeen</code>)"},{id:"noown",title:"Show only the `name` and the `kind` of the devices that have no `owner` at all",type:"simulated_state",condition:"kelp(db.devices.find({ owner: { $exists: false } }, { name: 1, kind: 1 }))",see:{t:"Searching",id:"s-searching"},near:[{k:"cmd",re:"exists:\\s*false\\s*\\}\\s*\\}\\s*\\)",fl:"",html:"Right devices. Now show only two fields: after the filter comes <code>, { name: 1, kind: 1 }</code>."},{k:"cmd",re:"[^$]exists:",fl:"",html:"Operators start with a dollar sign: <code>$exists</code>."}],hints:["First the filter with <code>$exists</code>, then a comma, then the fields.","The filter is <code>{ owner: { $exists: false } }</code>, the fields are <code>{ name: 1, kind: 1 }</code>.","<code>db.devices.find({ owner: { $exists: false } }, { name: 1, kind: 1 })</code>"],learnHtml:"In SQL you would look for NULL. Here the field can be missing completely, and <code>$exists</code> asks for that. A second pair of brackets chooses the fields that you want to see. <code>_id</code> always comes with it, unless you write <code>_id: 0</code>.",answer:{cmds:["db.devices.find({ owner: { $exists: false } }, { name: 1, kind: 1 })"]},titleHtml:"Show only the <code>name</code> and the <code>kind</code> of the devices that have no <code>owner</code> at all"},{id:"ssl",title:"OpenSSL 1.0.2k gets no public updates any more. Which device with this version has no owner?",type:"answer_submitted",prompt:"Name of the device",accept:["srv-gate"],see:{t:"Searching",id:"s-searching"},near:[{k:"ans",v:"cam-02",html:"That one has the old version, but its owner is <code>ops</code>. Look for the one without an owner."},{k:"ans",v:"cam-03",html:"That camera has no owner, but it has no OpenSSL either."}],hints:["One entry must have the name <code>openssl</code> <strong>and</strong> the version <code>1.0.2k</code>.","<code>software: { $elemMatch: { name: &#39;openssl&#39;, version: &#39;1.0.2k&#39; } }</code>. Add the filter for the missing owner, or look for the field in the answer.","<code>db.devices.find({ software: { $elemMatch: { name: &#39;openssl&#39;, version: &#39;1.0.2k&#39; } }, owner: { $exists: false } })</code> finds <strong>srv-gate</strong>."],learnHtml:"<code>software</code> is a list. <code>$elemMatch</code> means that <strong>one</strong> entry of the list must fit both conditions. A question like this one comes with every new hole in a well-known program: where do we have it, and who takes care of it?",answer:{v:"srv-gate"},titleHtml:"OpenSSL 1.0.2k gets no public updates any more. Which device with this version has no owner?"},{id:"group",title:"Count the devices of each `kind` with `aggregate`",type:"simulated_state",condition:"kelp(db.devices.aggregate([{ $group: { _id: '$kind', count: { $sum: 1 } } }]))",see:{t:"Groups",id:"s-groups"},near:[{k:"cmd",re:"_id:\\s*'kind'",fl:"",html:"Without the dollar sign, everything falls into one group with the name kind. Write <code>&#39;$kind&#39;</code>."},{k:"cmd",re:"aggregate\\(\\[?.*\\$group.*\\$kind",fl:"",html:"Good. Check the number: the field must be called <code>count</code>, and its value is <code>{ $sum: 1 }</code>."}],hints:["The outer form is <code>db.devices.aggregate([ { $group: { ... } } ])</code>.","<code>_id: &#39;$kind&#39;</code> and <code>count: { $sum: 1 }</code>","<code>db.devices.aggregate([ { $group: { _id: &#39;$kind&#39;, count: { $sum: 1 } } } ])</code>"],learnHtml:"<code>aggregate</code> is a list of steps. In <code>$group</code>, the field behind <code>_id</code> decides the groups. The dollar sign in <code>&#39;$kind&#39;</code> means: the value of this field, not the text itself. <code>{ $sum: 1 }</code> adds one for each document.",answer:{cmds:["db.devices.aggregate([ { $group: { _id: '$kind', count: { $sum: 1 } } } ])"]},titleHtml:"Count the devices of each <code>kind</code> with <code>aggregate</code>"},{id:"upd",title:"Give `srv-gate` the owner `it`, and change nothing else in the document",type:"simulated_state",condition:"kelpis(db.devices.countDocuments({ name: 'srv-gate', owner: 'it', kind: 'server', 'location.building': 'C' }) == 1) && kelpis(db.devices.countDocuments({ owner: 'it' }) == 5)",see:{t:"Changing",id:"s-changing"},near:[{k:"cmd",re:"updateOne\\(\\{[^}]*\\},\\s*\\{\\s*owner",fl:"",html:"Put the change into <code>$set</code>: <code>{ $set: { owner: &#39;it&#39; } }</code>."},{k:"cmd",re:"updateMany\\(\\s*\\{\\s*\\}",fl:"",html:"An empty filter means every document. Now all devices belong to <code>it</code>. Press Reset at the top of the lab."}],hints:["<code>updateOne</code> takes two documents: the filter and the change.","The change is <code>{ $set: { owner: &#39;it&#39; } }</code>.","<code>db.devices.updateOne({ name: &#39;srv-gate&#39; }, { $set: { owner: &#39;it&#39; } })</code>"],learnHtml:"The filter says which document, <code>$set</code> says what to change. All other fields stay. Without <code>$set</code>, the server refuses, because it would have to replace the whole document. Now somebody is responsible for this old server.",answer:{cmds:["db.devices.updateOne({ name: 'srv-gate' }, { $set: { owner: 'it' } })"]},titleHtml:"Give <code>srv-gate</code> the owner <code>it</code>, and change nothing else in the document"},{id:"typo",title:"Add a device with a mistake: `{ name: 'cam-04', kind: 'camera', onwer: 'ops' }`. Does the server accept it?",type:"simulated_state",condition:"kelpis(db.devices.countDocuments({ name: 'cam-04', onwer: { $exists: true } }) == 1)",see:{t:"The price of freedom",id:"s-the-price-of-freedom"},near:[{k:"cmd",re:"insertOne\\(.*owner",fl:"",html:"You have corrected it. That is a good habit, but try the mistake <code>onwer</code> this time."}],hints:["<code>insertOne</code> takes one document.","Copy the document from the task into the brackets, with the wrong name in it.","<code>db.devices.insertOne({ name: &#39;cam-04&#39;, kind: &#39;camera&#39;, onwer: &#39;ops&#39; })</code>"],learnHtml:"Type the mistake exactly as it stands there. A table would answer: column &quot;onwer&quot; does not exist. Kelp says <code>acknowledged: true</code>. From now on, a search for devices of <code>ops</code> misses this camera, and nobody gets an error.",answer:{cmds:["db.devices.insertOne({ name: 'cam-04', kind: 'camera', onwer: 'ops' })"]},titleHtml:"Add a device with a mistake: <code>{ name: &#39;cam-04&#39;, kind: &#39;camera&#39;, onwer: &#39;ops&#39; }</code>. Does the server accept it?"},{id:"json",title:"Leave Kelp. PostgreSQL can store documents, too: show the `name` of the things in building `B` from the column `doc` of `old_inventory`",type:"simulated_state",condition:"result(SELECT doc->>'name' FROM old_inventory WHERE doc->'location'->>'building' = 'B')",see:{t:"JSON in PostgreSQL",id:"s-json-in-postgresql"},near:[{k:"if",cond:"failedLike(/invalid input syntax for type json/)",html:"You compare JSON with a text. Use <code>-&gt;&gt;</code> for the last step."},{k:"cmd",re:"doc->>'location'->",fl:"",html:"After <code>-&gt;&gt;</code> you have a text, and you cannot step into a text. First <code>-&gt;</code>, then <code>-&gt;&gt;</code> at the end."},{k:"cmd",re:"doc\\.location",fl:"",html:"The dot is for Kelp. Here it is <code>doc-&gt;&#39;location&#39;-&gt;&gt;&#39;building&#39;</code>."}],hints:["Leave Kelp with <code>exit</code>, then open <code>psql harbour</code>.","The name is <code>doc-&gt;&gt;&#39;name&#39;</code>. The building is one level deeper: <code>doc-&gt;&#39;location&#39;-&gt;&gt;&#39;building&#39;</code>.","<code>SELECT doc-&gt;&gt;&#39;name&#39; FROM old_inventory WHERE doc-&gt;&#39;location&#39;-&gt;&gt;&#39;building&#39; = &#39;B&#39;;</code>"],learnHtml:"PostgreSQL keeps a document in a column of the type <code>jsonb</code>. <code>-&gt;</code> steps into it, <code>-&gt;&gt;</code> takes a value out as text. The last step of a comparison needs <code>-&gt;&gt;</code>, because you compare it with a text.",answer:{cmds:["exit","psql harbour","SELECT doc->>'name' FROM old_inventory WHERE doc->'location'->>'building' = 'B';"]},titleHtml:"Leave Kelp. PostgreSQL can store documents, too: show the <code>name</code> of the things in building <code>B</code> from the column <code>doc</code> of <code>old_inventory</code>"},{id:"user",title:"Nobody had to log in so far. Back in Kelp, make a user `keeper` in `harbour` with the password `shellschool`, who may read and write",type:"simulated_state",condition:"kelpset(user, keeper)",see:{t:"An open server",id:"s-an-open-server"},near:[{k:"cmd",re:"createUser\\(.*password:",fl:"",html:"The field for the password is called <code>pwd</code>."},{k:"cmd",re:"createUser\\(.*roles:\\s*'",fl:"",html:"The roles are a list, in square brackets: <code>roles: [&#39;readWrite&#39;]</code>."}],hints:["Leave psql with <code>\\q</code> and go back into <code>kelpsh harbour</code>.","<code>db.createUser({ user: ..., pwd: ..., roles: [ ... ] })</code>","<code>db.createUser({ user: &#39;keeper&#39;, pwd: &#39;shellschool&#39;, roles: [&#39;readWrite&#39;] })</code>"],learnHtml:"You read and changed everything, and nobody asked who you are. Before you switch the accounts on, there must be one, or you lock yourself out. The role <code>readWrite</code> counts for this one database.",answer:{cmds:["\\q","kelpsh harbour","db.createUser({ user: 'keeper', pwd: 'shellschool', roles: ['readWrite'] })"]},titleHtml:"Nobody had to log in so far. Back in Kelp, make a user <code>keeper</code> in <code>harbour</code> with the password <code>shellschool</code>, who may read and write"},{id:"close",title:"Change `/etc/kelp.conf`: accounts are required, and only this computer may connect. Then restart the service `kelp`",type:"simulated_state",condition:"kelpset(auth, on) && kelpset(bind, 127.0.0.1)",see:{t:"An open server",id:"s-an-open-server"},near:[{k:"if",cond:"has(/etc/kelp.conf, /authorization",html:"enabled/) &amp;&amp; has(/etc/kelp.conf, /bindIp: 127/): The file is right, but the server has not read it yet. <code>sudo systemctl restart kelp</code>"},{k:"if",cond:"kelpset(auth, on)",html:"Accounts are on. The server still listens to every network: change <code>bindIp</code> to <code>127.0.0.1</code>, and restart."},{k:"if",cond:"kelpset(bind, 127.0.0.1)",html:"The network is closed. Now switch <code>authorization</code> to <code>enabled</code>, and restart."}],hints:["Leave the shell with <code>exit</code>. The file belongs to root, so you need <code>sudo</code>.","In the file: <code>bindIp: 127.0.0.1</code> and <code>authorization: enabled</code>. Then restart the service.","<code>sudo sed -i &#39;s/0\\.0\\.0\\.0/127.0.0.1/; s/authorization: disabled/authorization: enabled/&#39; /etc/kelp.conf</code>, then <code>sudo systemctl restart kelp</code>. Or use <code>sudo nano /etc/kelp.conf</code>."],learnHtml:"<code>0.0.0.0</code> means every network, and <code>disabled</code> means everybody is welcome. Each of the two is bad. Together they are how companies lost their data in 2017. The server reads the file only when it starts.",answer:{cmds:["exit","sudo sed -i 's/0\\.0\\.0\\.0/127.0.0.1/; s/authorization: disabled/authorization: enabled/' /etc/kelp.conf","sudo systemctl restart kelp"]},titleHtml:"Change <code>/etc/kelp.conf</code>: accounts are required, and only this computer may connect. Then restart the service <code>kelp</code>"},{id:"proof",title:"Log in as `keeper`, and count the devices once more",type:"simulated_state",condition:"kelpset(auth, on) && kelpset(as, keeper) && kelpranLike(/devices\\.(count|estimated)/)",see:{t:"An open server",id:"s-an-open-server"},near:[{k:"if",cond:"kelpranLike(/createUser/) && !kelpset(as, keeper)",html:"<code>Command ... requires authentication</code> is the right answer for a stranger. Leave with <code>exit</code>, and come back with <code>kelpsh harbour -u keeper -p</code>."}],hints:["<code>kelpsh harbour</code> alone gives errors now. There are options for the name and the password.","<code>-u keeper</code> and <code>-p</code>. The <code>-p</code> stands at the very end, so that the shell asks for the password.","<code>kelpsh harbour -u keeper -p</code>, with the password <code>shellschool</code>, then <code>db.devices.countDocuments()</code>"],learnHtml:"Test both sides. Without a name, the shell still opens, but every command is refused. With the name and the password, it works. Let the shell ask for the password, so that it does not stay in the history of the terminal.",answer:{cmds:["kelpsh harbour -u keeper -p","db.devices.countDocuments()"]},titleHtml:"Log in as <code>keeper</code>, and count the devices once more"}],flags:[],quiz:[{id:"q1",prompt:"What is a document in a document store?",options:["A scanned page or a PDF file, together with its text","A table with exactly one row and many columns","A record with named fields, which can hold lists"],correct:2,explanation:"It looks like JSON. Two documents in the same collection can have different fields.",promptHtml:"What is a document in a document store?",optionsHtml:["A scanned page or a PDF file, together with its text","A table with exactly one row and many columns","A record with named fields, which can hold lists"],explHtml:"It looks like JSON. Two documents in the same collection can have different fields."},{id:"q2",prompt:"What is the price for the freedom to store any field in any document?",options:["The server never notices a wrong field name","Each document needs a file of its own on the disk","The server is always slower than an SQL database"],correct:0,explanation:"`onwer` instead of `owner` is accepted without a word. The rules move into the program, or into a validator that you must write.",promptHtml:"What is the price for the freedom to store any field in any document?",optionsHtml:["The server never notices a wrong field name","Each document needs a file of its own on the disk","The server is always slower than an SQL database"],explHtml:"<code>onwer</code> instead of <code>owner</code> is accepted without a word. The rules move into the program, or into a validator that you must write."},{id:"q3",prompt:"Which kind of database fits best for sessions that must be found by one key, very fast?",options:["A graph database","A time series database","A key-value store"],correct:2,explanation:"Redis and Valkey are typical examples. They keep the data in memory and find it by its key.",promptHtml:"Which kind of database fits best for sessions that must be found by one key, very fast?",optionsHtml:["A graph database","A time series database","A key-value store"],explHtml:"Redis and Valkey are typical examples. They keep the data in memory and find it by its key."},{id:"q4",prompt:"A database server listens on 0.0.0.0. What does that mean?",options:["It accepts connections from itself only","It accepts connections from every network","It is switched off"],correct:1,explanation:"Without accounts, that is an open door. 127.0.0.1 is the address for this computer only.",promptHtml:"A database server listens on 0.0.0.0. What does that mean?",optionsHtml:["It accepts connections from itself only","It accepts connections from every network","It is switched off"],explHtml:"Without accounts, that is an open door. 127.0.0.1 is the address for this computer only."},{id:"q5",prompt:"Does a database without SQL protect you from injection?",options:["Yes, because SQL injection cannot exist without SQL","Yes, as long as the values are stored as documents","No, input can still change the meaning of a filter"],correct:2,explanation:"If a program passes on what it gets, a visitor can send `{ $ne: null }` instead of a password, and the filter fits everybody. Check that a value is a text.",promptHtml:"Does a database without SQL protect you from injection?",optionsHtml:["Yes, because SQL injection cannot exist without SQL","Yes, as long as the values are stored as documents","No, input can still change the meaning of a filter"],explHtml:"If a program passes on what it gets, a visitor can send <code>{ $ne: null }</code> instead of a password, and the filter fits everybody. Check that a value is a text."}],groups:[{title:"Look around",checks:["conn","count","find"]},{title:"Ask precisely",checks:["deep","old","noown","ssl","group"]},{title:"Change",checks:["upd","typo","json"]},{title:"Close the door",checks:["user","close","proof"]}],walk:`<ol>
<li><code>kelpsh harbour</code>, then <code>show collections</code></li>
<li><code>db.devices.countDocuments()</code></li>
<li><code>db.devices.find({ kind: &#39;camera&#39; })</code></li>
<li>The name of the inner field in quotes, with a dot.</li>
<li><code>$lt</code> with <code>ISODate(&#39;2026-10-01&#39;)</code></li>
<li><code>$exists</code>, and a second pair of brackets for the fields.</li>
<li><code>$elemMatch</code> with name and version, plus the filter of before.</li>
<li><code>$group</code> with <code>_id: &#39;$kind&#39;</code></li>
<li><code>updateOne</code> with <code>$set</code></li>
<li><code>insertOne</code>, with the mistake in it.</li>
<li><code>exit</code>, then <code>psql harbour</code>. Use <code>-&gt;</code> and <code>-&gt;&gt;</code>.</li>
<li><code>\\q</code>, <code>kelpsh harbour</code>, then <code>db.createUser(...)</code>.</li>
<li><code>exit</code>, <code>sudo nano /etc/kelp.conf</code>, then <code>sudo systemctl restart kelp</code>.</li>
<li><code>kelpsh harbour -u keeper -p</code></li>
</ol>
`,lessonHtml:`<p>Tables are strict: every row has the same columns. Sometimes that hurts. A camera has a lens, a printer has pages, a server has a list of software. For such data, and for very fast or very large systems, there are databases that work differently. People call them <strong>NoSQL</strong>, which today means &quot;not only SQL&quot;.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The main kinds of NoSQL databases</li>
<li>How to search and change documents</li>
<li>What you gain, and what you lose</li>
<li>How to work with JSON in PostgreSQL</li>
<li>How to close an open database server</li>
</ul>
<h2 id="s-the-kinds">The kinds</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Stores</th>
<th>Good for</th>
<th>Known examples</th>
</tr>
</thead>
<tbody><tr>
<td><strong>document</strong></td>
<td>records with free fields</td>
<td>catalogues, inventories, profiles</td>
<td>MongoDB, CouchDB</td>
</tr>
<tr>
<td><strong>key-value</strong></td>
<td>one value for each key, often in memory</td>
<td>sessions, caches, counters</td>
<td>Redis, Valkey</td>
</tr>
<tr>
<td><strong>wide column</strong></td>
<td>very large tables over many servers</td>
<td>huge amounts of events</td>
<td>Cassandra</td>
</tr>
<tr>
<td><strong>graph</strong></td>
<td>things and the relations between them</td>
<td>networks, attack paths</td>
<td>Neo4j</td>
</tr>
<tr>
<td><strong>search</strong></td>
<td>texts with an index for words</td>
<td>logs, full text search</td>
<td>Elasticsearch, OpenSearch</td>
</tr>
</tbody></table></div>
<p>You will meet the last two in security work: tools for Active Directory draw attack paths from a graph, and many log systems are search databases.</p>
<p>In this lab you use <strong>Kelp</strong>. The name is invented. Its commands, operators and messages work like those of the well-known document stores and their shell.</p>
<h2 id="s-documents">Documents</h2>
<pre><code>{
  _id: ObjectId(&#39;673a1c0f2b9d41c7e8004a10&#39;),
  name: &#39;cam-01&#39;,
  kind: &#39;camera&#39;,
  location: { building: &#39;A&#39;, floor: 0 },
  software: [ { name: &#39;openssl&#39;, version: &#39;3.0.13&#39; } ]
}
</code></pre>
<p>A <strong>document</strong> is a set of fields with values. A value can be a text, a number, a date, a list in <code>[ ]</code>, or another set in <code>{ }</code>. The form comes from <strong>JSON</strong>, the format that web programs use everywhere. <code>_id</code> is the primary key. The server makes one if you do not.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>SQL</th>
<th>Document store</th>
</tr>
</thead>
<tbody><tr>
<td>table</td>
<td><strong>collection</strong></td>
</tr>
<tr>
<td>row</td>
<td>document</td>
</tr>
<tr>
<td>column</td>
<td>field</td>
</tr>
<tr>
<td><code>SELECT ... WHERE</code></td>
<td><code>find({ ... })</code></td>
</tr>
<tr>
<td><code>JOIN</code></td>
<td>rare. The data is stored together instead</td>
</tr>
</tbody></table></div>
<h2 id="s-searching">Searching</h2>
<p>Start the shell with <code>kelpsh harbour</code>. <code>show collections</code> lists the collections, <code>exit</code> leaves.</p>
<pre><code>db.devices.find({ kind: &#39;printer&#39; })
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You want</th>
<th>Filter</th>
</tr>
</thead>
<tbody><tr>
<td>all</td>
<td><code>find()</code></td>
</tr>
<tr>
<td>two conditions</td>
<td><code>{ kind: &#39;server&#39;, owner: &#39;it&#39; }</code></td>
</tr>
<tr>
<td>one or the other</td>
<td><code>{ $or: [ { kind: &#39;server&#39; }, { kind: &#39;laptop&#39; } ] }</code></td>
</tr>
<tr>
<td>larger, smaller</td>
<td><code>{ pages: { $gt: 10000 } }</code>, also <code>$gte</code>, <code>$lt</code>, <code>$lte</code>, <code>$ne</code></td>
</tr>
<tr>
<td>one of a list</td>
<td><code>{ kind: { $in: [&#39;server&#39;, &#39;laptop&#39;] } }</code></td>
</tr>
<tr>
<td>a pattern</td>
<td><code>{ name: /^srv/ }</code></td>
</tr>
<tr>
<td>a field inside another one</td>
<td><code>{ &#39;location.building&#39;: &#39;C&#39; }</code> <strong>with quotes</strong>, because of the dot</td>
</tr>
<tr>
<td>a date</td>
<td><code>{ lastSeen: { $lt: ISODate(&#39;2026-01-01&#39;) } }</code></td>
</tr>
<tr>
<td>the field is missing</td>
<td><code>{ owner: { $exists: false } }</code></td>
</tr>
<tr>
<td>an entry of a list that fits all</td>
<td><code>{ software: { $elemMatch: { name: &#39;nginx&#39;, version: &#39;1.24.0&#39; } } }</code></td>
</tr>
</tbody></table></div>
<p>Operators start with a dollar sign. A second pair of brackets chooses the fields, 1 for yes and 0 for no: <code>find({ kind: &#39;server&#39; }, { name: 1, ip: 1 })</code>.</p>
<p>After <code>find</code> you can go on with a dot: <code>.sort({ name: 1 })</code>, <code>.limit(5)</code>. <code>db.devices.countDocuments({ ... })</code> counts.</p>
<p>A wrong name of a collection is <strong>not</strong> an error. <code>db.devics.find()</code> finds nothing. Keep that in mind when a search comes back empty.</p>
<h2 id="s-groups">Groups</h2>
<p><code>aggregate</code> takes a list of steps, like a pipe in the shell:</p>
<pre><code>db.devices.aggregate([
  { $match: { kind: &#39;server&#39; } },
  { $group: { _id: &#39;$location.building&#39;, count: { $sum: 1 } } },
  { $sort: { count: -1 } }
])
</code></pre>
<p><code>$match</code> is the <code>WHERE</code>, <code>$group</code> is the <code>GROUP BY</code>. The field to group by stands behind <code>_id</code>, as a text with a dollar sign. <code>{ $sum: 1 }</code> adds one for each document.</p>
<h2 id="s-changing">Changing</h2>
<pre><code>db.devices.insertOne({ name: &#39;lap-07&#39;, kind: &#39;laptop&#39; })
db.devices.updateOne({ name: &#39;lap-07&#39; }, { $set: { owner: &#39;paige&#39; } })
db.devices.deleteOne({ name: &#39;lap-07&#39; })
</code></pre>
<p><code>$set</code> changes only the named fields. The filter comes first. There are also <code>updateMany</code> and <code>deleteMany</code>, and an empty filter <code>{ }</code> means <strong>all</strong>, as in SQL.</p>
<h2 id="s-the-price-of-freedom">The price of freedom</h2>
<p>A table refuses a column that it does not know. A document store takes everything. Write <code>onwer</code> instead of <code>owner</code>, and the document is stored, and no search for an owner will ever find it. Different programs write different fields, and after three years nobody knows what is in there.</p>
<p>So the usual advice is: take a relational database, unless you have a clear reason not to. Some reasons are good: the things really are all different, or there is far too much data for one server.</p>
<p>There is also a middle way.</p>
<h2 id="s-json-in-postgresql">JSON in PostgreSQL</h2>
<p>The type <code>jsonb</code> stores a document in a normal column:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Expression</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>doc-&gt;&#39;location&#39;</code></td>
<td>the part under this name, still JSON</td>
</tr>
<tr>
<td><code>doc-&gt;&gt;&#39;name&#39;</code></td>
<td>the same as <strong>text</strong></td>
</tr>
<tr>
<td><code>doc-&gt;&#39;location&#39;-&gt;&gt;&#39;building&#39;</code></td>
<td>a text from one level deeper</td>
</tr>
<tr>
<td><code>doc @&gt; &#39;{&quot;kind&quot;: &quot;scale&quot;}&#39;</code></td>
<td>true if the document contains this</td>
</tr>
</tbody></table></div>
<pre><code class="language-sql">SELECT doc-&gt;&gt;&#39;name&#39; FROM old_inventory WHERE doc-&gt;&gt;&#39;kind&#39; = &#39;door&#39;;
</code></pre>
<p>Columns with rules for what every row has, and one <code>jsonb</code> column for the rest: many modern systems are built like that.</p>
<h2 id="s-an-open-server">An open server</h2>
<p>Many document stores and caches were made for trusted networks, and started without any password. In 2017, attackers searched the internet for such servers, copied or deleted tens of thousands of databases, and left a note that asked for money. They did not need an exploit. The door was open.</p>
<p>Two settings close it:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting in <code>/etc/kelp.conf</code></th>
<th>Bad</th>
<th>Good</th>
</tr>
</thead>
<tbody><tr>
<td><code>bindIp</code></td>
<td><code>0.0.0.0</code>, all networks</td>
<td><code>127.0.0.1</code>, or only the address that the application needs</td>
</tr>
<tr>
<td><code>authorization</code></td>
<td><code>disabled</code></td>
<td><code>enabled</code></td>
</tr>
</tbody></table></div>
<p><strong>The order matters.</strong> Make a user first, then switch the accounts on. In a real shop, make an administrator as well, or you lock yourself out.</p>
<pre><code>use harbour
db.createUser({ user: &#39;anna&#39;, pwd: &#39;...&#39;, roles: [&#39;read&#39;] })
</code></pre>
<p>The roles <code>read</code> and <code>readWrite</code> are for one database. Least privilege holds here, too. In this simulation you type the password into the command. In a real shell use a function that asks for it, so that it does not stay in the history.</p>
<p>After a change in the file: <code>sudo systemctl restart kelp</code>. Then log in with <code>kelpsh harbour -u anna -p</code>. <code>-p</code> at the very end makes the shell ask for the password.</p>
<p><strong>Injection</strong> exists here as well. If a program passes on what the visitor sends, the visitor sends <code>{ $ne: null }</code> instead of a password. The filter then means &quot;any password that is not empty&quot;. The cure is the same idea as before: check that a value is a text, and never let input become an operator.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/datatype-json.html" target="_blank" rel="noopener noreferrer">JSON types in PostgreSQL</a></li>
<li><a href="https://www.mongodb.com/docs/manual/tutorial/query-documents/" target="_blank" rel="noopener noreferrer">MongoDB: query documents</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/NoSQL_Security_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: NoSQL security</a></li>
</ul>
`,module:"18-databases"},{schema_version:1,id:"16-case-discount",title:"Case file: the discount nobody gave",summary:"Three invoices became smaller overnight, and a customer appeared that nobody knows. Follow the numbers from the table to the log and to the hole in the web page, repair the data, and close the case.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["sql","incident-response","injection","least-privilege"],objectives:["Find changed data by comparing tables","Connect a database log with a web server log","Repair data without destroying correct changes","Take away the rights that made it possible","Write a short report"],standards:{mitre_attack:["T1190","T1565.001"],nist:["SP 800-61r3","SP 800-53 AC-6"],cwe:["CWE-89","CWE-250"],owasp:["A03:2021","A01:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sql"],world:{host:"db01",ip:"10.20.4.30",admin:!0},apps:["terminal","tablewright","files","report","guide"],open:["terminal"],banner:!1,notify:{title:"Some money is missing",body:"Lily: Tulip Express has paid nothing for weeks, and today their open invoices are smaller than the prices that we agreed. I did not change them. Please find out what happened. Sudo works on db01, the password is shellschool.",icon:"report"},files:[{path:"/var/log/web/access.log",owner:"root",mode:"644",content:`10.20.4.52 - - [16/Nov/2026:16:02:11 +0000] "GET /track?ref=HB-26-0143 HTTP/1.1" 200 2114 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
192.0.2.18 - - [16/Nov/2026:18:20:45 +0000] "GET /track?ref=HB-26-0136 HTTP/1.1" 200 2108 "-" "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7)"
198.51.100.9 - - [16/Nov/2026:21:07:30 +0000] "GET /wp-login.php HTTP/1.1" 404 162 "-" "python-requests/2.31.0"
203.0.113.142 - - [16/Nov/2026:23:38:02 +0000] "GET /track?ref=HB-26-0147 HTTP/1.1" 200 2110 "-" "Mozilla/5.0 (X11; Linux x86_64; rv:132.0)"
203.0.113.142 - - [16/Nov/2026:23:38:40 +0000] "GET /track?ref=%27 HTTP/1.1" 500 580 "-" "Mozilla/5.0 (X11; Linux x86_64; rv:132.0)"
203.0.113.142 - - [16/Nov/2026:23:41:19 +0000] "GET /track?ref=%27%20OR%201%3D1%20-- HTTP/1.1" 200 88412 "-" "Mozilla/5.0 (X11; Linux x86_64; rv:132.0)"
192.0.2.77 - - [16/Nov/2026:23:44:03 +0000] "GET /track?ref=HB-26-0129 HTTP/1.1" 200 2097 "-" "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X)"
203.0.113.142 - - [16/Nov/2026:23:47:12 +0000] "GET /track?ref=%27%3B%20UPDATE%20invoices%20SET%20amount%20%3D%20round(amount%20*%200.6%2C%202)%20WHERE%20paid_on%20IS%20NULL%20AND%20shipment_id%20IN%20(SELECT%20id%20FROM%20shipments%20WHERE%20customer_id%20%3D%2016)%3B%20-- HTTP/1.1" 200 1804 "-" "Mozilla/5.0 (X11; Linux x86_64; rv:132.0)"
203.0.113.142 - - [16/Nov/2026:23:52:40 +0000] "GET /track?ref=%27%3B%20INSERT%20INTO%20customers%20(name%2C%20city%2C%20country%2C%20email%2C%20since%2C%20credit_limit)%20VALUES%20(%27Nordlicht%20Handel%27%2C%20%27Hamburg%27%2C%20%27Germany%27%2C%20%27pay%40nordlicht.example%27%2C%20%272024-05-06%27%2C%2080000)%3B%20-- HTTP/1.1" 200 1804 "-" "Mozilla/5.0 (X11; Linux x86_64; rv:132.0)"
10.20.4.61 - - [17/Nov/2026:08:01:22 +0000] "GET /track?ref=HB-26-0145 HTTP/1.1" 200 2120 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
192.0.2.18 - - [17/Nov/2026:09:14:50 +0000] "GET /track?ref=HB-26-0136 HTTP/1.1" 200 2108 "-" "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7)"
`}],sql:{db:"harbour",sets:["core","staff","invoices"],roles:["CREATE ROLE webreport LOGIN PASSWORD 'Mole-End-12'","CREATE ROLE lily LOGIN PASSWORD 'Ledger-Lamp-5'"],run:`CREATE TABLE change_log (id integer PRIMARY KEY, changed_at timestamptz NOT NULL, who text NOT NULL, invoice_id integer NOT NULL REFERENCES invoices(id), old_amount numeric(10,2) NOT NULL, new_amount numeric(10,2) NOT NULL, reason text);
UPDATE invoices SET amount = 1009.74 WHERE id = 133;
UPDATE invoices SET amount = round(amount * 0.6, 2) WHERE id IN (129, 130, 140);
INSERT INTO change_log VALUES
  (1, '2026-05-06 09:40:12+00', 'lily', 58, 113.32, 131.23, 'typing mistake'),
  (2, '2026-10-29 10:12:51+00', 'lily', 133, 1121.93, 1009.74, 'damaged goods, 10 percent, agreed'),
  (3, '2026-11-16 23:47:12+00', 'webreport', 129, 1408.41, 845.05, NULL),
  (4, '2026-11-16 23:47:12+00', 'webreport', 130, 2208.94, 1325.36, NULL),
  (5, '2026-11-16 23:47:12+00', 'webreport', 140, 2502.75, 1501.65, NULL);
INSERT INTO customers (name, city, country, email, since, credit_limit) VALUES ('Nordlicht Handel', 'Hamburg', 'Germany', 'pay@nordlicht.example', '2024-05-06', 80000);
`,admin:"GRANT ALL ON ALL TABLES IN SCHEMA public TO webreport; GRANT SELECT, UPDATE ON invoices TO lily",conf:{log_statement:"mod"},log:`2026-11-16 08:00:03.114 UTC [28110] lily@harbour LOG:  statement: UPDATE invoices SET paid_on = '2026-11-15' WHERE id = 134;
2026-11-16 11:21:40.902 UTC [28342] learner@harbour ERROR:  relation "invoice" does not exist at character 15
2026-11-16 11:21:40.902 UTC [28342] learner@harbour STATEMENT:  SELECT * FROM invoice;
2026-11-16 14:30:17.480 UTC [28391] learner@harbour LOG:  statement: INSERT INTO shipments (ref, customer_id, origin, destination, cargo, weight_kg, price, status, booked_on) VALUES ('HB-26-0149', 2, 'NLRTM', 'NOOSL', 'timber', 1580, 388.43, 'booked', '2026-11-16');
2026-11-16 23:38:40.207 UTC [29977] webreport@harbour ERROR:  unterminated quoted string at or near "'''" at character 47
2026-11-16 23:38:40.207 UTC [29977] webreport@harbour STATEMENT:  SELECT ref, status FROM shipments WHERE ref = '''
2026-11-16 23:47:12.031 UTC [29981] webreport@harbour LOG:  statement: SELECT ref, status FROM shipments WHERE ref = ''; UPDATE invoices SET amount = round(amount * 0.6, 2) WHERE paid_on IS NULL AND shipment_id IN (SELECT id FROM shipments WHERE customer_id = 16); --'
2026-11-16 23:52:40.550 UTC [29984] webreport@harbour LOG:  statement: SELECT ref, status FROM shipments WHERE ref = ''; INSERT INTO customers (name, city, country, email, since, credit_limit) VALUES ('Nordlicht Handel', 'Hamburg', 'Germany', 'pay@nordlicht.example', '2024-05-06', 80000); --'
2026-11-17 09:31:05.733 UTC [30012] learner@harbour LOG:  statement: INSERT INTO shipments (ref, customer_id, origin, destination, cargo, weight_kg, price, status, booked_on) VALUES ('HB-26-0150', 7, 'GBLON', 'ESBCN', 'steel', 11600, 1985.19, 'booked', '2026-11-17');
`}},report:{title:"Changed invoices, 16 November",intro:"For Lily and Mary. Short answers. Take them from the tables and from the two logs.",fields:[{label:"How many invoices did the attacker change?",placeholder:"Number",accept:["3","three"],wrong:"Four differ from the agreed price, but one of them has a good reason in the change log."},{label:"How much money would we have lost?",placeholder:"Amount",accept:["2448.04","2,448.04","2448,04"],wrong:"Add up old_amount minus new_amount in change_log, only for the attacker."},{label:"Which database role was used?",placeholder:"Role",accept:["webreport"],wrong:"The change log has a column who."},{label:"At what time were the invoices changed?",placeholder:"HH:MM",accept:["/^23:47(:12)?( utc)?$/"],wrong:"The change log and the server log agree on the time."},{label:"From which address did the request come?",placeholder:"Address",accept:["203.0.113.142"],wrong:"The database sees only the web server. Look for the same second in /var/log/web/access.log."},{label:"How did they get in?",options:["They guessed a password","SQL injection in the tracking page","A stolen backup file","An angry colleague"],accept:["SQL injection in the tracking page"],wrong:"Look at the statement in the server log. What stands in front of the UPDATE?"},{label:"Why could a tracking page change invoices at all?",options:["Its role had rights on every table","The table had no primary key","PostgreSQL was too old","The log was switched off"],accept:["Its role had rights on every table"],wrong:"Think of what \\dp showed for webreport."},{label:"What is still to do?",options:["Nothing","Repair the code of the page with parameters","Delete the logs","Drop the table invoices"],accept:["Repair the code of the page with parameters"],wrong:"The rights limit the damage. The hole itself is in the code."}],success:'Lily checks the three invoices against her folder and nods. "Every cent is back. And the ten percent for Harbour Books are still there. Thank you for not touching those."'},checks:[{id:"diff",title:"Every invoice should have the `price` of its shipment. Show `id`, `amount` and `price` where the two differ",type:"simulated_state",condition:"result(SELECT i.id, i.amount, s.price FROM invoices i JOIN shipments s ON s.id = i.shipment_id WHERE i.id IN (129, 130, 133, 140))",see:{t:"Start with the data",id:"s-start-with-the-data"},near:[{k:"cmd",re:"on\\s+i\\.id\\s*=\\s*s\\.id",fl:"i",html:"Those are two different numbers. The invoice points to its shipment with <code>shipment_id</code>."},{k:"cmd",re:"select \\* from invoices i join",fl:"i",html:"Good rows. Now show only the three columns <code>id</code>, <code>amount</code> and <code>price</code>."}],hints:["Join the two tables, and keep the rows where the numbers are not equal.","<code>ON s.id = i.shipment_id</code>, and the condition is <code>i.amount &lt;&gt; s.price</code>.","<code>SELECT i.id, i.amount, s.price FROM invoices i JOIN shipments s ON s.id = i.shipment_id WHERE i.amount &lt;&gt; s.price;</code>"],learnHtml:"Lily&#39;s feeling is not a proof. But the agreed price stands in a second table, and the attacker may not have thought of it. Compare the two for <strong>all</strong> customers, not only for the one that she named.",answer:{cmds:["psql harbour","SELECT i.id, i.amount, s.price FROM invoices i JOIN shipments s ON s.id = i.shipment_id WHERE i.amount <> s.price;"]},titleHtml:"Every invoice should have the <code>price</code> of its shipment. Show <code>id</code>, <code>amount</code> and <code>price</code> where the two differ"},{id:"ok",title:"One of the four differences is all right. Which invoice? The table `change_log` knows why",type:"answer_submitted",prompt:"Id of the invoice",accept:["133"],see:{t:"Start with the data",id:"s-start-with-the-data"},near:[{k:"ans",v:"58",html:"That change was a correction of a typing mistake in May. Its amount fits the price again, so it is not among the four."},{k:"ans",v:"140",html:"No reason, and changed in the middle of the night. Which one of the four has a reason?"}],hints:["<code>SELECT * FROM change_log;</code>","One of the recent changes has a reason, and it was made by a person.","Invoice <strong>133</strong> has the note: damaged goods, 10 percent, agreed."],learnHtml:"Four invoices differ. Before you call that an attack, look for reasons. Companies change prices for good reasons every day. The history says who did it, when and why. An empty reason is a hint as well.",answer:{v:"133"},titleHtml:"One of the four differences is all right. Which invoice? The table <code>change_log</code> knows why"},{id:"who",title:"Which role changed the other three?",type:"answer_submitted",prompt:"Role",accept:["webreport"],see:{t:"Follow the change",id:"s-follow-the-change"},near:[{k:"ans",v:"lily",html:"Her changes have reasons, and they happened during the day. Look at the rows at 23:47."}],hints:["The column <code>who</code> in the same table.","Look at the rows without a reason.","The role is <strong>webreport</strong>."],learnHtml:"Three rows, the same second, no reason. No person changes three invoices within one second. The name in the column <code>who</code> is the database role, and this one belongs to a program: the page where customers follow their shipments.",answer:{v:"webreport"},titleHtml:"Which role changed the other three?"},{id:"sum",title:"How much smaller are these three together?",type:"answer_submitted",prompt:"Amount",accept:["2448.04","2,448.04","2448,04"],see:{t:"Follow the change",id:"s-follow-the-change"},near:[{k:"ans",v:"2560.23",html:"That includes the discount that Lily agreed to. Only count the role <code>webreport</code>."},{k:"ans",v:"6120.10",html:"That is the sum of the old amounts. How much is <strong>missing</strong>?"}],hints:["The difference is <code>old_amount - new_amount</code>. Add it up for one role.","<code>sum(old_amount - new_amount)</code> with a condition on <code>who</code>.","<code>SELECT sum(old_amount - new_amount) FROM change_log WHERE who = &#39;webreport&#39;;</code> shows <strong>2448.04</strong>."],learnHtml:"The history has the old and the new amount, so you can calculate the damage exactly. An exact number is worth a lot in a report. Leave out the discount of Lily, because it is no damage.",answer:{v:"2448.04"},titleHtml:"How much smaller are these three together?"},{id:"page",title:"Find the statement in the server log. The program wanted to run a harmless `SELECT`. On which table?",type:"answer_submitted",prompt:"Table",accept:["shipments"],see:{t:"Follow the change",id:"s-follow-the-change"},near:[{k:"ans",v:"invoices",html:"That is the table of the second statement, the one that the visitor added. What did the page itself want to read?"}],hints:["The log is <code>/var/log/postgresql/postgresql-16-main.log</code>. Leave psql, or use a second look with <code>\\!</code>.","<code>grep &#39;UPDATE invoices SET amount&#39;</code> in that file. What stands before the first semicolon?","The page asked: <code>SELECT ref, status FROM</code> <strong>shipments</strong> <code>WHERE ref = &#39;&#39;</code>. Everything after that came from the visitor."],learnHtml:"The server writes down statements that change data. Read the line slowly. First comes what the program wanted to ask. Then a quote and a semicolon end it, and a second statement follows. You have seen this in the lab on injection.",answer:{v:"shipments"},titleHtml:"Find the statement in the server log. The program wanted to run a harmless <code>SELECT</code>. On which table?"},{id:"addr",title:"The web server wrote `/var/log/web/access.log`. From which address came the request at that second?",type:"answer_submitted",prompt:"Address",accept:["203.0.113.142"],see:{t:"Follow the change",id:"s-follow-the-change"},near:[{k:"ans",v:"192.0.2.77",html:"That visitor looked at one shipment three minutes earlier. Search for the exact second."},{k:"ans",v:"10.20.4.20",html:"That is the web server, seen from the database. You want its visitor."}],hints:["Search in <code>/var/log/web/access.log</code> for the time of the change.","<code>grep &#39;23:47:12&#39; /var/log/web/access.log</code>. The address stands at the start of the line.","The request came from <strong>203.0.113.142</strong>."],learnHtml:"The database knows only the web server. The web server knows the visitor. The time is the link between the two logs. <code>%27</code> in the request is the quote, <code>%3B</code> is the semicolon. The visitor had tested the page a few minutes before.",answer:{v:"203.0.113.142"},titleHtml:"The web server wrote <code>/var/log/web/access.log</code>. From which address came the request at that second?"},{id:"ghost",title:"Five minutes later, they added a customer. What is the name?",type:"answer_submitted",prompt:"Name",accept:["Nordlicht Handel"],see:{t:"Follow the change",id:"s-follow-the-change"},near:[{k:"ans",v:"Tulip Express",html:"That customer has existed for years. Its invoices were changed. Who was <strong>added</strong>?"},{k:"ans",v:"Blue Lagoon Spa",html:"That one is new, but honest. Sort by <code>id</code>, not by <code>since</code>."}],hints:["Look at the next lines of the server log, or at the newest <code>id</code> in <code>customers</code>.","<code>grep &#39;INSERT INTO customers&#39;</code> in the server log.","The customer is called <strong>Nordlicht Handel</strong>."],learnHtml:"Whoever is inside once often leaves something behind. A customer with a high credit limit could order for weeks. The date in <code>since</code> is false: it says 2024, so that the row looks old. But the <code>id</code> counts up, and it gives the lie away.",answer:{v:"Nordlicht Handel"},titleHtml:"Five minutes later, they added a customer. What is the name?"},{id:"rights",title:"The tracking page only has to read `shipments`. Give the role `webreport` exactly this right, and take away all others",type:"simulated_state",condition:"sql(SELECT has_table_privilege('webreport', 'shipments', 'SELECT') AND NOT has_table_privilege('webreport', 'shipments', 'INSERT,UPDATE,DELETE,TRUNCATE') AND (SELECT count(*) = 0 FROM information_schema.role_table_grants WHERE grantee = 'webreport' AND NOT (table_name = 'shipments' AND privilege_type = 'SELECT')))",see:{t:"Stop, then repair",id:"s-stop-then-repair"},near:[{k:"if",cond:"sql(SELECT NOT has_table_privilege('webreport', 'shipments', 'SELECT'))",html:"Now the page cannot even show a shipment. Give it <code>SELECT</code> on <code>shipments</code>."},{k:"if",cond:"sql(SELECT count(*) > 1 FROM information_schema.role_table_grants WHERE grantee = 'webreport')",html:"There are still other rights. <code>\\dp</code> shows them. <code>REVOKE ALL ON ALL TABLES IN SCHEMA public FROM webreport;</code>"}],hints:["Go back into <code>psql harbour</code>. Take all away, then give one right back.","<code>REVOKE ALL ON ALL TABLES IN SCHEMA public FROM webreport;</code>","<code>REVOKE ALL ON ALL TABLES IN SCHEMA public FROM webreport;</code> and then <code>GRANT SELECT ON shipments TO webreport;</code>"],learnHtml:"First close the way in, or everything that you repair can be changed again tonight. The page has rights on every table. It needs one. You own the tables, so you can do this without the superuser.",answer:{cmds:["REVOKE ALL ON ALL TABLES IN SCHEMA public FROM webreport;","GRANT SELECT ON shipments TO webreport;"]},titleHtml:"The tracking page only has to read <code>shipments</code>. Give the role <code>webreport</code> exactly this right, and take away all others"},{id:"test",title:"Test it: become `webreport`, and try to change an invoice. The server must refuse",type:"simulated_state",condition:"failedLike(/update[^]*invoices[^]*permission denied for table invoices/i)",see:{t:"Stop, then repair",id:"s-stop-then-repair"},near:[{k:"if",cond:"failedLike(/permission denied to set role/)",html:"Your own role may not do that. Leave psql and come back with <code>sudo -u postgres psql harbour</code>."},{k:"if",cond:"ranLike(/update\\s+invoices/i)",html:"The update worked, so you were still a superuser, or the right is still there. <code>SET ROLE webreport;</code> first. Correct the invoice again in the next step."}],hints:["<code>sudo -u postgres psql harbour</code>, then change your role.","<code>SET ROLE webreport;</code>, and then an <code>UPDATE</code> of an invoice.","<code>SET ROLE webreport;</code> then <code>UPDATE invoices SET amount = 1 WHERE id = 129;</code> The answer must be: permission denied."],learnHtml:"Do what the attacker did, with the same role. Only when the server says no, the door is closed. To become another role you need the superuser, so do this one step as <code>postgres</code>, and leave again.",answer:{cmds:["\\q","sudo -u postgres psql harbour","SET ROLE webreport;","UPDATE invoices SET amount = 1 WHERE id = 129;","\\q"]},titleHtml:"Test it: become <code>webreport</code>, and try to change an invoice. The server must refuse"},{id:"repair",title:"Give the three invoices their right `amount` back. The invoice with the agreed discount stays as it is",type:"simulated_state",condition:"sql(SELECT count(*) = 1 AND min(i.id) = 133 AND min(i.amount) = 1009.74 FROM invoices i JOIN shipments s ON s.id = i.shipment_id WHERE i.amount <> s.price)",see:{t:"Stop, then repair",id:"s-stop-then-repair"},near:[{k:"if",cond:"sql(SELECT count(*) = 0 FROM invoices i JOIN shipments s ON s.id = i.shipment_id WHERE i.amount <> s.price)",html:"Now the discount of Harbour Books is gone, too. Set invoice 133 back to 1009.74."},{k:"if",cond:"sql(SELECT count(*) > 100 FROM invoices i JOIN shipments s ON s.id = i.shipment_id WHERE i.amount <> s.price)",html:"Far too many rows were changed. A condition was missing. <code>UPDATE invoices i SET amount = s.price FROM shipments s WHERE s.id = i.shipment_id;</code> puts all of them right, then set invoice 133 to 1009.74."},{k:"if",cond:"ranLike(/^\\s*begin/i)",html:"Is the change finished? Outside of your transaction, nobody sees it before <code>COMMIT;</code>."}],hints:["The old amounts are in <code>change_log</code>. The rows belong together by <code>invoice_id</code>.","<code>UPDATE invoices i SET amount = l.old_amount FROM change_log l WHERE ...</code>, with two conditions.","<code>BEGIN;</code> then <code>UPDATE invoices i SET amount = l.old_amount FROM change_log l WHERE l.invoice_id = i.id AND l.who = &#39;webreport&#39;;</code> then <code>COMMIT;</code>"],learnHtml:"The right amounts stand in the history. An <code>UPDATE</code> with <code>FROM</code> takes them from there, and the condition on <code>who</code> leaves Lily&#39;s discount alone. Work in a transaction, and read the number: it must be 3.",answer:{cmds:["psql harbour","BEGIN;","UPDATE invoices i SET amount = l.old_amount FROM change_log l WHERE l.invoice_id = i.id AND l.who = 'webreport';","COMMIT;"]},titleHtml:"Give the three invoices their right <code>amount</code> back. The invoice with the agreed discount stays as it is"},{id:"freeze",title:"The false customer is evidence. Do not delete it: set its credit limit to 0 and switch it off",type:"simulated_state",condition:"sql(SELECT count(*) = 1 AND bool_and(credit_limit = 0 AND NOT active) FROM customers WHERE name = 'Nordlicht Handel') && sql(SELECT count(*) = 17 FROM customers WHERE active)",see:{t:"Stop, then repair",id:"s-stop-then-repair"},near:[{k:"if",cond:"sql(SELECT count(*) = 0 FROM customers WHERE name = 'Nordlicht Handel')",html:"The evidence is gone. Add the row again, with credit limit 0 and <code>active</code> false, and be honest about it in the report."},{k:"if",cond:"sql(SELECT count(*) = 0 FROM customers WHERE active)",html:"Now every customer is switched off. The condition was missing. Set <code>active = true</code> for all, and then switch off this one and the two that were off before: Copper &amp; Sons and Tulip Express."}],hints:["One <code>UPDATE</code>, two columns.","<code>SET credit_limit = 0, active = false</code>, with a condition for this one customer.","<code>UPDATE customers SET credit_limit = 0, active = false WHERE name = &#39;Nordlicht Handel&#39;;</code>"],learnHtml:"It is tempting to delete the false customer. But the row is a trace, with an address in it that can be followed. Make it harmless and leave it there. Write into the report that it exists.",answer:{cmds:["UPDATE customers SET credit_limit = 0, active = false WHERE name = 'Nordlicht Handel';"]},titleHtml:"The false customer is evidence. Do not delete it: set its credit limit to 0 and switch it off"},{id:"copy",title:"Save the repaired database as `case.dump` in the custom format. Only you may read the file",type:"simulated_state",condition:"has(/home/learner/case.dump, /^PGDMP/) && mode(/home/learner/case.dump, 600)",see:{t:"Stop, then repair",id:"s-stop-then-repair"},near:[{k:"if",cond:"exists(/home/learner/case.dump)",html:"The file is there. Is it in the custom format (<code>-Fc</code>), and has it the mode 600?"}],hints:["The program from the lab on backups, with the custom format.","<code>pg_dump -Fc -f case.dump harbour</code>, and then the mode of the file.","<code>pg_dump -Fc -f case.dump harbour</code>, then <code>chmod 600 case.dump</code>"],learnHtml:"This is the state that you can prove: repaired, checked, with the evidence in it. If something happens tonight, you do not have to begin again. The file contains everything, so nobody else may read it.",answer:{cmds:["\\q","pg_dump -Fc -f case.dump harbour","chmod 600 case.dump"]},titleHtml:"Save the repaired database as <code>case.dump</code> in the custom format. Only you may read the file"},{id:"rep",title:"Open the **report** and answer its questions",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[],hints:["Open the <strong>report</strong> from the desktop. Every answer is something that you have found in this lab.","Three invoices, the sum from the history, the role, the time in the server log, the address in the web log.","3, 2448.04, webreport, 23:47, 203.0.113.142, SQL injection in the tracking page, its role had rights on every table, repair the code of the page with parameters."],learnHtml:"Mary does not want to read logs. She wants to know what happened, how bad it is, and whether it can happen again. You have proved every answer. The last question is about what you could not do from here.",answer:{steps:["3, 2448.04, webreport, 23:47, 203.0.113.142, SQL injection in the tracking page, its role had rights on every table, repair the code of the page with parameters."]},titleHtml:"Open the <strong>report</strong> and answer its questions"}],flags:[],quiz:[{id:"q1",prompt:"Why did you compare the invoices with the shipments first?",options:["Because the logs of that day were empty or had been deleted","Because a second source shows what was changed","Because a join is always faster than a search in the log"],correct:1,explanation:"Data that exists in two places can be checked against each other. The attacker changed one and forgot the other.",promptHtml:"Why did you compare the invoices with the shipments first?",optionsHtml:["Because the logs of that day were empty or had been deleted","Because a second source shows what was changed","Because a join is always faster than a search in the log"],explHtml:"Data that exists in two places can be checked against each other. The attacker changed one and forgot the other."},{id:"q2",prompt:"Why was it wrong to set every differing invoice back to the price of its shipment?",options:["Prices must never be changed after the booking","The statement would have taken far too long","One of the differences was an agreed discount"],correct:2,explanation:"A repair can do damage as well. Know the reason of each change before you undo it.",promptHtml:"Why was it wrong to set every differing invoice back to the price of its shipment?",optionsHtml:["Prices must never be changed after the booking","The statement would have taken far too long","One of the differences was an agreed discount"],explHtml:"A repair can do damage as well. Know the reason of each change before you undo it."},{id:"q3",prompt:"The database log shows the address of the web server only. How do you find the visitor?",options:["With the time, in the log of the web server","With a traceroute from the database to the web server","It is not possible, because the address is lost"],correct:0,explanation:"Clocks that agree are worth a lot in an investigation. Therefore all servers take their time from one source.",promptHtml:"The database log shows the address of the web server only. How do you find the visitor?",optionsHtml:["With the time, in the log of the web server","With a traceroute from the database to the web server","It is not possible, because the address is lost"],explHtml:"Clocks that agree are worth a lot in an investigation. Therefore all servers take their time from one source."},{id:"q4",prompt:"Which single measure would have prevented the change, although the page had a hole?",options:["A longer password for the role of the page","A backup of the database every hour","A role for the page that may only read"],correct:2,explanation:"The password was never guessed, and a backup helps only afterwards. With few rights, the injected UPDATE would have failed.",promptHtml:"Which single measure would have prevented the change, although the page had a hole?",optionsHtml:["A longer password for the role of the page","A backup of the database every hour","A role for the page that may only read"],explHtml:"The password was never guessed, and a backup helps only afterwards. With few rights, the injected UPDATE would have failed."}],groups:[{title:"What was changed?",checks:["diff","ok","who","sum"]},{title:"How did they do it?",checks:["page","addr","ghost"]},{title:"Close it",checks:["rights","test","repair","freeze","copy","rep"]}],walk:`<ol>
<li>Join <code>invoices</code> with <code>shipments</code>, and look for differences.</li>
<li><code>SELECT * FROM change_log;</code></li>
<li>The same table, column <code>who</code>.</li>
<li><code>sum(old_amount - new_amount)</code></li>
<li><code>grep &#39;UPDATE invoices&#39; /var/log/postgresql/postgresql-16-main.log</code></li>
<li><code>grep &#39;23:47:12&#39; /var/log/web/access.log</code></li>
<li>The next line in the server log, or the customer with the highest <code>id</code>.</li>
<li><code>REVOKE ALL ON ALL TABLES IN SCHEMA public FROM webreport;</code>, then one <code>GRANT</code>.</li>
<li>As <code>postgres</code>: <code>SET ROLE webreport;</code>, then an <code>UPDATE</code>.</li>
<li><code>BEGIN;</code>, <code>UPDATE ... FROM change_log ...</code>, check, <code>COMMIT;</code></li>
<li><code>UPDATE customers SET credit_limit = 0, active = false WHERE ...</code></li>
<li><code>pg_dump -Fc</code>, then <code>chmod 600</code></li>
<li>Open the report on the desktop.</li>
</ol>
`,lessonHtml:`<p>Everything from this module comes together in one case. There is no new syntax. The skill is new: to go from &quot;something is wrong with the numbers&quot; to a proven story, step by step, without breaking anything on the way.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to find changed data without knowing what was changed</li>
<li>How to follow a change through two different logs</li>
<li>How to repair without undoing correct work</li>
<li>What belongs into a short report</li>
</ul>
<h2 id="s-start-with-the-data">Start with the data</h2>
<p>You do not know what was changed. So look for places where <strong>the same fact exists twice</strong>. The amount of an invoice is the price of its shipment. If the two differ, somebody has touched one of them.</p>
<pre><code class="language-sql">SELECT ...
FROM invoices i JOIN shipments s ON s.id = i.shipment_id
WHERE i.amount &lt;&gt; s.price;
</code></pre>
<p>Other pairs that people compare: the stock on paper and in the store, the staff list and the list of accounts, yesterday&#39;s backup and today&#39;s table.</p>
<p>A difference is not yet a crime. Look for a <strong>reason</strong> before you call it an attack. The company keeps a history of changes in the table <code>change_log</code>: when, who, old value, new value, and a reason.</p>
<h2 id="s-follow-the-change">Follow the change</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Source</th>
<th>Tells you</th>
<th>Does not tell you</th>
</tr>
</thead>
<tbody><tr>
<td><code>change_log</code></td>
<td>time, role, old and new amount</td>
<td>how the role was used</td>
</tr>
<tr>
<td>server log of PostgreSQL</td>
<td>the complete statement</td>
<td>who sat in front of the web page</td>
</tr>
<tr>
<td><code>/var/log/web/access.log</code></td>
<td>the address of the visitor, the request</td>
<td>what the database did</td>
</tr>
</tbody></table></div>
<p>The link between them is the <strong>time</strong>. The database sees only the web server, because that is its client. The web server sees the visitor. Both write the second.</p>
<p>The log of a web server has one line for each request: address, time, request, status, size. In an address, special characters are written with a percent sign and a number: <code>%27</code> is a single quote, <code>%20</code> is a space, <code>%3B</code> is a semicolon.</p>
<p><strong>How to read the statement.</strong> The page built it from a fixed part and from the text of the visitor, as you have seen in the lab on injection. First comes what the program wanted. Then a quote and a semicolon end it, and a <strong>second statement</strong> begins. At the end, <code>--</code> hides the rest. Some ways of talking to a database allow several statements at once, and then this works. With parameters, it does not.</p>
<h2 id="s-stop-then-repair">Stop, then repair</h2>
<p>The order counts:</p>
<ol>
<li><strong>Close the way in.</strong> If you repair first, the attacker does it again. The code of the page is not on this server, but its rights are. <code>REVOKE ALL ... FROM webreport</code>, then give back the one right that it needs.</li>
<li><strong>Test it.</strong> <code>SET ROLE</code> needs the superuser here: <code>sudo -u postgres psql harbour</code>.</li>
<li><strong>Repair</strong>, in a transaction, with a look before and after. The right values stand in <code>change_log</code> as well as in <code>shipments</code>. An <code>UPDATE</code> can read them from there:</li>
</ol>
<pre><code class="language-sql">UPDATE ships s
SET capacity = l.old_capacity
FROM ship_log l
WHERE l.ship_id = s.id AND l.who = &#39;somebody&#39;;
</code></pre>
<ol start="4">
<li><strong>Keep the evidence.</strong> The customer that the attacker added is a trace. Switch it off, do not delete it. Somebody may ask for it, for example the police.</li>
<li><strong>Save</strong> the clean state.</li>
</ol>
<p><code>ALL TABLES IN SCHEMA public</code> in a <code>GRANT</code> or <code>REVOKE</code> means every table that is there now. Convenient, and the reason why the page had far too many rights.</p>
<h2 id="s-the-report">The report</h2>
<p>Short, and only facts that you can prove:</p>
<ul>
<li>What happened, and when?</li>
<li>What is the damage?</li>
<li>How was it possible?</li>
<li>What have we done, and what is still to do?</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/sql-update.html" target="_blank" rel="noopener noreferrer">UPDATE with FROM</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3, responding to incidents</a></li>
<li><a href="https://attack.mitre.org/techniques/T1565/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1565.001: stored data manipulation</a></li>
</ul>
`,module:"18-databases"}]};export{o as default};
