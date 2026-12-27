import"./chunk.JYSITELL.js";var o={id:"17-web-architecture",number:17,title:"Web architecture",tagline:"Everything that stands behind one web address, and how it works together.",skills:["Web servers","Application servers","Reverse proxies","Load balancing","Caching and CDNs","REST APIs","JSON","Databases","Job queues","Object storage","Configuration and secrets","Logs and health checks","Microservices","Trust boundaries"],summary:"A web address looks like one thing, but behind it work a web server, an application, a database, caches, workers and storage. You run a complete portal, follow requests through all its parts, break each part once, repair it, and learn where an attacker looks first.",qc:[18,18,18,13,9,9,5],labs:[{schema_version:1,id:"01-click-to-page",title:"From a click to a page",summary:"You click, and a page appears. In between, four programs on two computers work for you. Follow one click through all of them, and see what is left of the page when one of them stops.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["client","server","nginx","application","database","tracing"],objectives:["Name the parts between a browser and a database","Follow one request through all of them","Find the same request in two logs","Say which part has failed"],standards:{rfc:["RFC 9110"],nist:["SP 800-44"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["tide","terminal","wake","files","guide"],open:["terminal","tide"],banner:!1,notify:{title:"From Paige: welcome to Moorings",body:"Moorings is our customer portal. You look after it from today. Your terminal is on web01, the server where it runs. The browser is on your own computer. The sudo password is shellschool. First find out what happens when somebody opens a page.",icon:"wake"},arch:{},web:{start:"https://moorings.harbourline.lab/about.html"}},checks:[{id:"open",title:"Open `https://moorings.harbourline.lab/` in Tidebrowser",type:"simulated_state",condition:"tide.url ~ /^https:\\/\\/moorings\\.harbourline\\.lab\\/$/",see:{t:"One address, many programs",id:"s-one-address-many-programs"},near:[{k:"if",cond:"tide.error == dns",html:"The browser does not know this name. Check the spelling."}],hints:["The browser shows the page about Moorings. Go to its start page.","Click <code>Sailings</code> in the menu, or change the address.","Type <code>https://moorings.harbourline.lab/</code> into the address bar and press Enter."],learnHtml:"You know what a browser does with an address. Today you look at the other side: at the server that has to answer. Moorings is a small portal, but it is built like the large ones.",answer:{steps:["Type <code>https://moorings.harbourline.lab/</code> into the address bar and press Enter."]},titleHtml:"Open <code>https://moorings.harbourline.lab/</code> in Tidebrowser"},{id:"dns",title:"Which address belongs to the name `moorings.harbourline.lab`?",detail:"In the terminal",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.20"],see:{t:"The way of one click",id:"s-the-way-of-one-click"},near:[{k:"prog",name:"dig"},{k:"ans",v:"127.0.0.1",html:"That would be your own computer. Ask with <code>dig +short</code> and the full name."}],hints:["You know a command that asks DNS from the modules about networks.","<code>dig +short moorings.harbourline.lab</code>","The answer is <strong>10.20.4.20</strong>. It is the server on which your terminal runs."],learnHtml:"Before anything else, the name has to become an address. The browser did this without telling you. In the terminal you can ask the same question yourself.",answer:{v:"10.20.4.20"},titleHtml:"Which address belongs to the name <code>moorings.harbourline.lab</code>?",detailHtml:"In the terminal"},{id:"door",title:"You are on this server now. Which program listens on port 443?",type:"answer_submitted",prompt:"Program",accept:["nginx"],see:{t:"Who listens where?",id:"s-who-listens-where"},near:[{k:"ans",v:"gunicorn",html:"This one waits at port 8001, only for programs on this server. Look at the line with 443."},{k:"ans",v:"postgres",html:"This is the database at port 5432. Look at the line with 443."},{k:"cmd",re:"^ss\\b",fl:"",html:"That works. With <code>sudo</code> in front you also see the names of the programs."}],hints:["List all programs that wait for connections.","<code>sudo ss -tlnp</code>, and look for <code>:443</code>. Without <code>sudo</code> the names of the programs are missing.","The program at port 443 is <strong>nginx</strong>."],learnHtml:"Several programs run on this server. Only one of them waits for visitors at the door for https. All the others hide behind it.",answer:{v:"nginx"},titleHtml:"You are on this server now. Which program listens on port 443?"},{id:"count",title:"Open the DevTools of Tidebrowser and reload the page. How many requests does this one page need?",type:"answer_submitted",prompt:"Number",accept:["4","four","4 requests"],see:{t:"The way of one click",id:"s-the-way-of-one-click"},near:[{k:"ans",v:"1",html:"That is only the document. Reload while the DevTools are open, and count all lines."},{k:"ans",v:"3",html:"The page itself is a request, too."}],hints:["Press F12 in Tidebrowser, choose the panel Network, then reload.","The line at the bottom of the list counts them.","It says <strong>4</strong>: the page, a style sheet, a script and a picture."],learnHtml:"The first answer is only the HTML. It names more files, and the browser fetches them, too. So one click makes several requests. The server has to answer each of them.",answer:{v:"4"},titleHtml:"Open the DevTools of Tidebrowser and reload the page. How many requests does this one page need?"},{id:"trace",title:"Open **Wake**, and in it the trace of `GET /`",type:"simulated_state",condition:"wake.trace ~ /GET \\/ 200/",see:{t:"Following one request with a trace",id:"s-following-one-request-with-a-trace"},near:[{k:"if",cond:"wake.trace ~ /static/",html:"This is one of the small files. Go back to the list, and choose <code>GET /</code>."},{k:"if",cond:"wake.trace ~ /about/",html:"This page needed only nginx. Go back to the list, and choose <code>GET /</code>."}],hints:["Open Wake from the desktop or the menu.","Look for the line <code>nginx: GET /</code>. It is the one with three services.","Click this line. If it is not there, reload the start page in the browser."],learnHtml:"A trace shows one request on its way through all programs. Wake collects them by itself, whether you use the browser or <code>curl</code>. Newest traces are at the top.",answer:{steps:["Click this line.","If it is not there, reload the start page in the browser."]},titleHtml:"Open <strong>Wake</strong>, and in it the trace of <code>GET /</code>"},{id:"chain",title:"Three services took part. Which one stands at the end of the chain?",type:"answer_submitted",prompt:"Service",accept:["postgresql","postgres","/^postgresql\\b.*/"],see:{t:"Following one request with a trace",id:"s-following-one-request-with-a-trace"},near:[{k:"ans",v:"moorings",html:"It stands in the middle. Whom did it call?"},{k:"ans",v:"nginx",html:"It stands at the beginning. Its bar is the longest, because it contains all the others."}],hints:["Read the names on the left, from top to bottom.","nginx called moorings, and moorings called one more.","At the end stands <strong>postgresql</strong>. The page is made of its data."],learnHtml:"Each line in the timeline is a step. A step that stands further to the right was called by the step above it. So you can read the chain from top to bottom.",answer:{v:"postgresql"},titleHtml:"Three services took part. Which one stands at the end of the chain?"},{id:"rows",title:"Click the span of the database. How many rows did it give back?",type:"answer_submitted",prompt:"Number",accept:["24"],see:{t:"Following one request with a trace",id:"s-following-one-request-with-a-trace"},near:[{k:"ans",v:"1",html:"That is the number of queries. The tag is called <code>rows</code>."}],hints:["Click the line <code>postgresql</code> in the timeline.","A small table opens below it. Look for <code>rows</code>.","The tag <code>rows</code> says <strong>24</strong>, one for each sailing."],learnHtml:"A span knows more than its length. The tags of a database span contain the query and the number of rows. This is how you find out what a page really asks for.",answer:{v:"24"},titleHtml:"Click the span of the database. How many rows did it give back?"},{id:"alone",title:"Now the trace of `GET /static/app.css`. Which service answered it all alone?",type:"answer_submitted",prompt:"Service",accept:["nginx"],see:{t:"One address, many programs",id:"s-one-address-many-programs"},near:[{k:"ans",v:"moorings",html:"Look at the coloured names in the line of <code>/static/app.css</code>. Is Moorings there?"}],hints:["Press <code>Back to the list</code>, and look for <code>GET /static/app.css</code>.","The line shows the services that took part. There is only one.","It was <strong>nginx</strong>. The tag <code>file</code> even shows the place on the disk."],learnHtml:"Not every request needs the whole house. A style sheet is the same for everybody, so nobody has to make it. It lies on the disk, and the web server gives it out.",answer:{v:"nginx"},titleHtml:"Now the trace of <code>GET /static/app.css</code>. Which service answered it all alone?"},{id:"who",title:"nginx writes down every visitor. From which address did your browser come? Read `/var/log/nginx/moorings.access.log`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.31"],see:{t:"The same request in the logs",id:"s-the-same-request-in-the-logs"},near:[{k:"ans",v:"10.20.4.20",html:"This is the server itself. You come from there when you use <code>curl</code> in this terminal. Look for the line with <code>Mozilla</code>."}],hints:["The newest lines are at the end of the file.","<code>tail /var/log/nginx/moorings.access.log</code>, and look for a line with <code>Mozilla</code>. That is your browser.","Your browser came from <strong>10.20.4.31</strong>."],learnHtml:"Wake is comfortable, but many servers have nothing like it. A log is always there. nginx writes one line for each request, and the visitor&#39;s address stands at the beginning.",answer:{v:"10.20.4.31"},titleHtml:"nginx writes down every visitor. From which address did your browser come? Read <code>/var/log/nginx/moorings.access.log</code>"},{id:"app",title:"The application has a log of its own. Ask for `/track?ref=HB-26-0147`, then read `journalctl -u moorings`. How many `queries` did this page need?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"The same request in the logs",id:"s-the-same-request-in-the-logs"},near:[{k:"cmd",re:"curl .*track\\?ref",fl:"",html:"Good. Now read <code>journalctl -u moorings -n 3</code>."}],hints:["<code>curl &#39;https://moorings.harbourline.lab/track?ref=HB-26-0147&#39;</code>, with quotes.","<code>journalctl -u moorings -n 3</code>. Look at the line with <code>/track</code>.","The line ends with <code>queries=</code><strong>1</strong>."],learnHtml:"The application writes its own log, with other facts: how long it needed, and how often it asked the database. The log goes into the journal of the system, under the name of the unit.",answer:{v:"1"},titleHtml:"The application has a log of its own. Ask for <code>/track?ref=HB-26-0147</code>, then read <code>journalctl -u moorings</code>. How many <code>queries</code> did this page need?"},{id:"data",title:"Get the same answer without the website: ask the database `harbour` for the shipment `HB-26-0147`",detail:"Table `shipments`, column `ref`",type:"simulated_state",condition:"ranLike(/from\\s+shipments[^]*HB-26-0147/i)",see:{t:"One address, many programs",id:"s-one-address-many-programs"},near:[{k:"if",cond:"failedLike(/HB-26-0147/)",html:"The database did not understand this. The number needs single quotes: <code>&#39;HB-26-0147&#39;</code>."},{k:"prog",name:"psql"}],hints:["Open the client: <code>psql harbour</code>","<code>SELECT ref, status FROM shipments WHERE ref = &#39;HB-26-0147&#39;;</code>","In one line: <code>psql harbour -c &quot;SELECT ref, status FROM shipments WHERE ref = &#39;HB-26-0147&#39;&quot;</code>"],learnHtml:"Everything you saw on the page comes from tables. You know the database client from the module about databases. If the page shows something wrong, this is how you find out whether the data or the page is at fault.",answer:{cmds:[`psql harbour -c "SELECT ref, status FROM shipments WHERE ref = 'HB-26-0147'"`]},titleHtml:"Get the same answer without the website: ask the database <code>harbour</code> for the shipment <code>HB-26-0147</code>",detailHtml:"Table <code>shipments</code>, column <code>ref</code>"},{id:"broken",title:"Stop the database: `sudo systemctl stop postgresql`. Ask for `/` again. Which status comes back?",type:"answer_submitted",prompt:"Number",accept:["503","/^(http\\/\\S+ )?503\\b.*/"],see:{t:"Which part is broken?",id:"s-which-part-is-broken"},near:[{k:"ans",v:"200",html:"Is the database really off? Try <code>systemctl status postgresql</code>."},{k:"ans",v:"502",html:"That comes from nginx when the application itself is off. Did you stop <code>moorings</code>? Only the database should be off now."}],hints:["First <code>sudo systemctl stop postgresql</code>, then <code>curl -I https://moorings.harbourline.lab/</code>.","The number is in the first line of the answer. Numbers that begin with 5 mean: the server has a problem.","It is <strong>503</strong>, Service Unavailable. Moorings runs, but it cannot work."],learnHtml:"Now you learn what happens when one part fails. Stop the database, and look at the page with the eyes of a visitor. The status tells you which kind of problem it is.",answer:{v:"503"},titleHtml:"Stop the database: <code>sudo systemctl stop postgresql</code>. Ask for <code>/</code> again. Which status comes back?"},{id:"half",title:"The database is still off. Show that `/about.html` works without it",type:"simulated_state",condition:"sinceTraceLike(broken, /^nginx (GET|HEAD) \\/about\\.html 200/)",see:{t:"Which part is broken?",id:"s-which-part-is-broken"},near:[{k:"if",cond:"active(postgresql)",html:"The database is running again. For this task it has to be off."},{k:"prog",name:"curl"}],hints:["Which address did the browser show when you came?","<code>curl -I https://moorings.harbourline.lab/about.html</code>"],learnHtml:"A site is seldom completely down. Some pages still work, and they tell you where the problem is not. Leave the database off, and try a page that needs no data.",answer:{cmds:["curl -I https://moorings.harbourline.lab/about.html"]},titleHtml:"The database is still off. Show that <code>/about.html</code> works without it"},{id:"back",title:"Start the database again, and see the sailings come back",type:"simulated_state",condition:"active(postgresql) && sinceTraceLike(half, /postgresql (GET|HEAD) \\/ 200/)",see:{t:"Which part is broken?",id:"s-which-part-is-broken"},near:[{k:"if",cond:"active(postgresql)",html:"The database runs. Now ask for <code>https://moorings.harbourline.lab/</code>, to see that the page works, too."},{k:"prog",name:"systemctl"}],hints:["The opposite of <code>stop</code> is <code>start</code>.","<code>sudo systemctl start postgresql</code>, then load the start page once more."],learnHtml:"Repair it. Moorings opens a new connection to the database at the next request, so you do not have to restart the application. Not every program is so patient.",answer:{cmds:["sudo systemctl start postgresql","curl -I https://moorings.harbourline.lab/"]},titleHtml:"Start the database again, and see the sailings come back"}],flags:[],quiz:[{id:"q1",prompt:"Which part of the chain decides what stands in a page that is made for you?",options:["The browser, while it draws the page","The web server, which holds the connection to the browser","The application","The name server"],correct:2,explanation:"The web server passes the question on, the database gives the raw data. The application puts the page together.",promptHtml:"Which part of the chain decides what stands in a page that is made for you?",optionsHtml:["The browser, while it draws the page","The web server, which holds the connection to the browser","The application","The name server"],explHtml:"The web server passes the question on, the database gives the raw data. The application puts the page together."},{id:"q2",prompt:"Pages with data fail with 503, but the logo and the style sheet still load. What is probably broken?",options:["The connection of the visitor","nginx","The name in DNS","Something behind nginx"],correct:3,explanation:"nginx answers, or there would be no logo. So the fault is behind it: in the application or in the database.",promptHtml:"Pages with data fail with 503, but the logo and the style sheet still load. What is probably broken?",optionsHtml:["The connection of the visitor","nginx","The name in DNS","Something behind nginx"],explHtml:"nginx answers, or there would be no logo. So the fault is behind it: in the application or in the database."},{id:"q3",prompt:"What does a trace show?",options:["All visitors of the last day, with their addresses and browsers","Which files on the server were changed by the application","The path of the packets through the routers of the internet","Which programs one request went through, and how long each took"],correct:3,explanation:"One trace belongs to one request. Its spans are the single steps.",promptHtml:"What does a trace show?",optionsHtml:["All visitors of the last day, with their addresses and browsers","Which files on the server were changed by the application","The path of the packets through the routers of the internet","Which programs one request went through, and how long each took"],explHtml:"One trace belongs to one request. Its spans are the single steps."},{id:"q4",prompt:"Why does the visitor never talk to the database directly?",options:["It would be too slow for a browser","So that the application can check first","Browsers understand only HTML, scripts and pictures","Databases cannot use a network"],correct:1,explanation:"The database trusts the application. A visitor with a direct line could read everything. Keep that in mind for the lab about trust boundaries.",promptHtml:"Why does the visitor never talk to the database directly?",optionsHtml:["It would be too slow for a browser","So that the application can check first","Browsers understand only HTML, scripts and pictures","Databases cannot use a network"],explHtml:"The database trusts the application. A visitor with a direct line could read everything. Keep that in mind for the lab about trust boundaries."},{id:"q5",prompt:"One page made four requests. Which one has to come first?",options:["The style sheet, so that the page has colours","The largest one, so that it is ready in time","The document, because it names the others","All four start at the same moment"],correct:2,explanation:"The browser does not know the other addresses before it has read the HTML.",promptHtml:"One page made four requests. Which one has to come first?",optionsHtml:["The style sheet, so that the page has colours","The largest one, so that it is ready in time","The document, because it names the others","All four start at the same moment"],explHtml:"The browser does not know the other addresses before it has read the HTML."}],groups:[{title:"The way in",checks:["open","dns","door"]},{title:"Through the house",checks:["count","trace","chain","rows","alone"]},{title:"In the logs",checks:["who","app","data"]},{title:"One part is missing",checks:["broken","half","back"]}],walk:`<ol>
<li>Type the address into Tidebrowser. The slash at the end belongs to it.</li>
<li><code>dig +short NAME</code> asks DNS.</li>
<li><code>sudo ss -tlnp</code> shows all doors. Find 443.</li>
<li>Press F12, then reload. The line at the bottom counts the requests.</li>
<li>Open Wake. Click the line <code>nginx: GET /</code>.</li>
<li>Read the names of the services from top to bottom. The bars show the time.</li>
<li>Click the line of the database. The tag is called <code>rows</code>.</li>
<li>Go back to the list, and open the trace of the style sheet.</li>
<li><code>tail /var/log/nginx/moorings.access.log</code>. Your browser calls itself Mozilla.</li>
<li>Use <code>curl</code> for the page. Put the address into quotes, because of the question mark. Then read the journal.</li>
<li><code>psql harbour</code>, then a <code>SELECT</code> with <code>WHERE ref = &#39;...&#39;</code>.</li>
<li>Stop the database, then <code>curl -I</code> the start page.</li>
<li>Ask for the page about Moorings while the database is off.</li>
<li><code>sudo systemctl start postgresql</code>, and ask for <code>/</code> once more.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which programs stand between a click and a finished page</li>
<li>What a web server, an application and a database do, and what they do not do</li>
<li>How to follow one request through all of them with a trace and with logs</li>
<li>How to tell which part is broken from what still works</li>
</ul>
<h2 id="s-one-address-many-programs">One address, many programs</h2>
<p><code>https://moorings.harbourline.lab/</code> looks like one thing. It is a row of programs that hand the work to each other:</p>
<pre><code> your computer                      web01, 10.20.4.20
+-------------+   HTTPS   +---------------------------------------------+
| Tidebrowser | --------&gt; | nginx --&gt; Moorings (Python) --&gt; PostgreSQL  |
+-------------+           |   |                                          |
                          |   +--&gt; files: style sheet, logo, about page  |
                          +---------------------------------------------+
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Its job</th>
<th>It does not</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Client</strong> (the browser)</td>
<td>asks, and draws the answer</td>
<td>know how the page was made</td>
</tr>
<tr>
<td><strong>Web server</strong> (nginx)</td>
<td>holds the connections, encrypts, gives out files, passes questions on</td>
<td>know what a sailing is</td>
</tr>
<tr>
<td><strong>Application</strong> (Moorings)</td>
<td>makes the page for this visitor, applies the rules of the business</td>
<td>store anything for long</td>
</tr>
<tr>
<td><strong>Database</strong> (PostgreSQL)</td>
<td>keeps the data and finds it fast</td>
<td>know what a web page is</td>
</tr>
</tbody></table></div>
<p>How these parts are arranged, and who may talk to whom, is called the <strong>architecture</strong> of a web application. The usual picture has three layers, or <strong>tiers</strong>: presentation (browser and web server), logic (application) and data (database).</p>
<p>A <strong>front end</strong> is the part that the visitor sees. The <strong>back end</strong> is everything behind the web server.</p>
<h2 id="s-the-way-of-one-click">The way of one click</h2>
<ol>
<li>The browser asks <strong>DNS</strong> for the address of the name.</li>
<li>It opens a TCP connection to port 443 of this address, and agrees on encryption (TLS).</li>
<li>It sends the request <code>GET /</code>. nginx receives it.</li>
<li>nginx looks into its settings: is this a file, or a question for the application? <code>/</code> belongs to the application.</li>
<li>nginx sends the request on to <code>127.0.0.1:8001</code>. There the application listens.</li>
<li>The application sends a <strong>query</strong> to the database: &quot;all sailings, sorted by time&quot;.</li>
<li>The database gives back rows. The application writes them into HTML.</li>
<li>The answer goes back the same way: application, nginx, browser.</li>
<li>The browser reads the HTML, finds the addresses of a style sheet, a script and a picture, and asks for them too. For those, nginx needs nobody. It takes the files from the disk.</li>
</ol>
<p>All this takes a few hundredths of a second. The next labs take one of these steps each and look at it closely.</p>
<h2 id="s-who-listens-where">Who listens where?</h2>
<p>A server program waits at a <strong>port</strong>. <code>sudo ss -tlnp</code> lists all waiting programs. The letters mean: <code>-t</code> TCP, <code>-l</code> listening, <code>-n</code> numbers instead of names, <code>-p</code> with the program (this needs <code>sudo</code>).</p>
<pre><code>$ sudo ss -tlnp
State   Local Address:Port   Process
LISTEN        0.0.0.0:443    users:((&quot;nginx&quot;,pid=934,fd=6))
LISTEN      127.0.0.1:8001   users:((&quot;gunicorn&quot;,pid=4104,fd=6))
LISTEN      127.0.0.1:5432   users:((&quot;postgres&quot;,pid=1176,fd=6))
</code></pre>
<p>The address in front of the port is important. <code>0.0.0.0</code> means: everybody who can reach this computer. <code>127.0.0.1</code> means: only programs on this computer. So a visitor reaches nginx, and nothing else. <code>gunicorn</code> is a program that runs Python applications. You meet it again in lab 3.</p>
<h2 id="s-following-one-request-with-a-trace">Following one request with a trace</h2>
<p>When four programs work on one page, you need a way to see them together. A <strong>trace</strong> is the record of one request. It consists of <strong>spans</strong>. One span is one step in one program, with a start and a length.</p>
<p><strong>Wake</strong> is the trace viewer of this module. It works like the well-known open source ones:</p>
<ul>
<li>On the left you search: by service, by operation, by time, or only traces with errors.</li>
<li>Each result shows the services that took part and the number of their spans.</li>
<li>A click opens the timeline. Each line is a span. Spans that stand further to the right were called by the one above.</li>
<li>A click on a span shows its details, the <strong>tags</strong>: status, number of rows, the text of the query.</li>
<li>The tab <code>System Architecture</code> draws a map from all requests so far.</li>
</ul>
<p>A trace answers two questions at once: who took part, and where did the time go?</p>
<h2 id="s-the-same-request-in-the-logs">The same request in the logs</h2>
<p>Most servers have no trace viewer. Logs are always there. Every part writes its own:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Where</th>
<th>Read it with</th>
</tr>
</thead>
<tbody><tr>
<td>nginx</td>
<td>a file, here <code>/var/log/nginx/moorings.access.log</code></td>
<td><code>tail -f FILE</code></td>
</tr>
<tr>
<td>Moorings</td>
<td>the journal of the system</td>
<td><code>journalctl -u moorings</code></td>
</tr>
<tr>
<td>PostgreSQL</td>
<td><code>/var/log/postgresql/</code></td>
<td><code>sudo tail FILE</code></td>
</tr>
</tbody></table></div>
<p>A line of nginx begins with the address of the visitor, then come the time, the request, the status and the size:</p>
<pre><code>10.20.4.31 - - [18/Nov/2026:09:14:06 +0000] &quot;GET / HTTP/2.0&quot; 200 6136 &quot;-&quot; &quot;Mozilla/5.0 ...&quot;
</code></pre>
<p>The line of the application knows other things: how long it took, how many queries it sent to the database, and who was signed in.</p>
<pre><code>INFO GET / 200 ms=7 client=10.20.4.31 request_id=2fa6e85b065a850b queries=1
</code></pre>
<h2 id="s-which-part-is-broken">Which part is broken?</h2>
<p>You learn a system fastest when you switch off one part and look at what is left.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>What still works</th>
<th>What does not</th>
<th>Look at</th>
</tr>
</thead>
<tbody><tr>
<td>nothing, the browser says &quot;cannot connect&quot;</td>
<td>everything</td>
<td>nginx, the firewall, the computer</td>
</tr>
<tr>
<td>nothing, the name is unknown</td>
<td>everything</td>
<td>DNS</td>
</tr>
<tr>
<td>logo, style sheet, static pages</td>
<td>all pages with data, status 502</td>
<td>the application is not running</td>
</tr>
<tr>
<td>logo, static pages</td>
<td>pages with data, status 500 or 503</td>
<td>the application runs, but something behind it does not</td>
</tr>
<tr>
<td>everything except one function</td>
<td>one page</td>
<td>the code of this page, or one service behind it</td>
</tr>
</tbody></table></div>
<p>On a real server that people use, you do not switch things off to see what happens. You have a second one for tests. Here you may.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works" target="_blank" rel="noopener noreferrer">MDN: How the web works</a></li>
<li><a href="https://opentelemetry.io/docs/concepts/signals/traces/" target="_blank" rel="noopener noreferrer">OpenTelemetry: Traces</a></li>
<li><a href="https://nginx.org/en/docs/beginners_guide.html" target="_blank" rel="noopener noreferrer">nginx: Beginner&#39;s Guide</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"02-static-and-dynamic",title:"Static files and dynamic pages",summary:"Some pages lie finished on the disk, others are made anew for each visitor. Build both kinds, mix them on one server, find a file that should never have been there, and turn a page with data into a file.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["static site","dynamic page","web root","nginx","try_files","cms"],objectives:["Tell a static page from a dynamic one","Let a web server look for files first","Keep private files out of the web root","Build a static page from data and say when that is a good idea"],standards:{owasp:["A05:2021"],cwe:["CWE-552","CWE-538"],nist:["SP 800-44"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","tide","wake","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Lily: the opening hours are wrong",body:"The page about Moorings says that we close at 17:00. Since Monday it is 18:00. And could you make a page with our holidays? Martin says that you do not need a programmer for this. The sudo password is shellschool.",icon:"tide"},arch:{},files:[{path:"/srv/www/moorings/todo-martin.txt",owner:"deploy",group:"www-data",age:9,content:`Martin, before the start of the portal:
- the new desk phone has the PIN 4471
- delete this file!
`},{path:"/home/learner/build-board.sh",mode:"755",age:3,content:`#!/bin/bash
# Writes the list of sailings into a file. Run it again when the data has changed.
OUT=/srv/www/moorings/board.html
{
  echo '<!doctype html><title>Board</title><h1>Sailings</h1><pre>'
  psql harbour -c "SELECT s.id, h.name AS ship, s.berth, s.status FROM sailings s JOIN ships h ON h.id = s.ship_id ORDER BY s.departs"
  echo '</pre>'
} | sudo tee "$OUT" > /dev/null
echo "written: $OUT"
`}]},checks:[{id:"file",title:"The page `/about.html` is a file. Where does it lie? The settings of nginx in `/etc/nginx/sites-available/moorings` know it",type:"answer_submitted",prompt:"Complete path",accept:["/srv/www/moorings/about.html"],see:{t:"The web root",id:"s-the-web-root"},near:[{k:"ans",v:"/srv/www/moorings",html:"That is the folder. Add the name of the file."},{k:"ans",v:"about.html",html:"The name is right. Which folder does <code>root</code> say?"}],hints:["<code>cat /etc/nginx/sites-available/moorings</code>, and look for <code>about.html</code>.","The directive <code>root</code> names the folder. Add the path of the address to it.","<code>/srv/www/moorings</code> and <code>/about.html</code> make <strong>/srv/www/moorings/about.html</strong>."],learnHtml:"Behind some addresses there is only a file. The web server adds the path of the address to a folder on the disk. The settings tell you which folder that is.",answer:{v:"/srv/www/moorings/about.html"},titleHtml:"The page <code>/about.html</code> is a file. Where does it lie? The settings of nginx in <code>/etc/nginx/sites-available/moorings</code> know it"},{id:"hours",title:"Correct the opening hours in this file: the desk closes at `18:00`. Then ask for the page",type:"simulated_state",condition:"rawLike(/ \\/about\\.html [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*18:00/)",see:{t:"Two kinds of answers",id:"s-two-kinds-of-answers"},near:[{k:"if",cond:"has(/srv/www/moorings/about.html, /18:00/)",html:"The file is right. Now ask for the page, with <code>curl</code> or in Tidebrowser."},{k:"cmd",re:"^sed\\b",fl:"",html:"The file belongs to <code>deploy</code>. Put <code>sudo</code> in front."}],hints:["The file belongs to <code>deploy</code>, so you need <code>sudo</code> to change it.","<code>sudo nano /srv/www/moorings/about.html</code>, replace 17:00 by 18:00, save. Then ask for the page with <code>curl</code>.","<code>sudo sed -i &#39;s/17:00/18:00/&#39; /srv/www/moorings/about.html</code>, then <code>curl https://moorings.harbourline.lab/about.html</code>"],learnHtml:"To change a static page, you change the file. There is no program, no database and no restart. The next visitor gets the new text.",answer:{cmds:["sudo sed -i 's/17:00/18:00/' /srv/www/moorings/about.html","curl -s https://moorings.harbourline.lab/about.html"]},titleHtml:"Correct the opening hours in this file: the desk closes at <code>18:00</code>. Then ask for the page"},{id:"made",title:"The start page `/` is made anew each time. Ask for it twice. One line near the end changes. What are its first two words?",type:"answer_submitted",prompt:"Two words",accept:["Made at","/^made at\\b.*/"],see:{t:"Two kinds of answers",id:"s-two-kinds-of-answers"},near:[{k:"prog",name:"curl"}],hints:["<code>curl -s https://moorings.harbourline.lab/ | tail -8</code>, and again some seconds later.","Compare the two answers. The time is different.","The line begins with <strong>Made at</strong>."],learnHtml:"There is no file for the start page. The application makes it at each request, and writes down when it did so. That is how you catch it.",answer:{v:"Made at"},titleHtml:"The start page <code>/</code> is made anew each time. Ask for it twice. One line near the end changes. What are its first two words?"},{id:"list",title:"Ask for the folder `/static/` itself. Which status comes back?",type:"answer_submitted",prompt:"Number",accept:["403","403 Forbidden"],see:{t:"The web root",id:"s-the-web-root"},near:[{k:"ans",v:"404",html:"Check the address: <code>/static/</code>, with a slash at the end."}],hints:["The address of a folder ends with a slash.","<code>curl -I https://moorings.harbourline.lab/static/</code>","The status is <strong>403</strong>, Forbidden. nginx found no <code>index.html</code>, and it may not show a list."],learnHtml:"What happens if somebody asks for a folder and not for a file? The server could show a list of all files in it. A careful server does not.",answer:{v:"403"},titleHtml:"Ask for the folder <code>/static/</code> itself. Which status comes back?"},{id:"page",title:"Write the page `/srv/www/moorings/holidays.html` for Lily. It must contain the date `25 December`",type:"simulated_state",condition:"has(/srv/www/moorings/holidays.html, /25 December/)",see:{t:"The web root",id:"s-the-web-root"},near:[{k:"cmd",re:"^echo .*>\\s*\\/srv",fl:"",html:"The <code>&gt;</code> is done by your own shell, without the rights of sudo. Use <code>| sudo tee FILE</code>."},{k:"if",cond:"exists(/srv/www/moorings/holidays.html)",html:"The file is there. It must contain the date exactly so: <code>25 December</code>."}],hints:["You need <code>sudo</code> to write there. Use the editor in the terminal, or <code>sudo tee</code>.","<code>sudo nano /srv/www/moorings/holidays.html</code>, and write a heading and a line with <code>25 December</code>.","<code>echo &#39;&lt;h1&gt;Holidays&lt;/h1&gt;&lt;p&gt;We are closed on 25 December.&lt;/p&gt;&#39; | sudo tee /srv/www/moorings/holidays.html</code>"],learnHtml:"Now a page for Lily. A few lines of HTML are enough. It belongs into the same folder as the page about Moorings.",answer:{cmds:["echo '<h1>Holidays</h1><p>We are closed on 25 December and on 1 January.</p>' | sudo tee /srv/www/moorings/holidays.html"]},titleHtml:"Write the page <code>/srv/www/moorings/holidays.html</code> for Lily. It must contain the date <code>25 December</code>"},{id:"lost",title:"Ask for `/holidays.html`. It is 404, although the file is there! Who gave this answer: read the trace in Wake, or the journal. Which program looked for the page?",type:"answer_submitted",prompt:"Program",accept:["moorings","/^(moorings|gunicorn|the application)$/"],see:{t:"File first, then the application",id:"s-file-first-then-the-application"},near:[{k:"ans",v:"nginx",html:"nginx received it. But look at the trace: it passed the request on."},{k:"cmd",re:"curl .*holidays",fl:"",html:"404. Now look into <code>journalctl -u moorings -n 2</code>. Do you find the request there?"}],hints:["Ask for the page, then look who was in the chain.","<code>curl -I https://moorings.harbourline.lab/holidays.html</code>, then open the newest trace in Wake, or read <code>journalctl -u moorings -n 2</code>.","nginx passed the question on to <strong>moorings</strong>, and the application knows no such page."],learnHtml:"The file is there, and still you get 404. The settings have one rule for <code>/about.html</code>, one for <code>/static/</code>, and one for everything else. Where did your request go?",answer:{v:"moorings"},titleHtml:"Ask for <code>/holidays.html</code>. It is 404, although the file is there! Who gave this answer: read the trace in Wake, or the journal. Which program looked for the page?"},{id:"try",title:"Change nginx: it shall look for a file first, and ask the application only when there is none. Reload, and get `/holidays.html`",detail:"`try_files` and a named location, see the lesson",type:"simulated_state",condition:"rawLike(/ \\/holidays\\.html [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*25 December/)",see:{t:"File first, then the application",id:"s-file-first-then-the-application"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake and names the line. Count the brackets, and look for a missing semicolon."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /try_files\\s+\\$uri\\s+@app/)",html:"The line is there. Test with <code>sudo nginx -t</code>, reload nginx, then ask for <code>/holidays.html</code>."},{k:"prog",name:"nginx"}],hints:["The lesson shows the two blocks. They replace the block <code>location / { ... }</code>.","In <code>location /</code> stand <code>root</code> and <code>try_files $uri @app;</code>. The four proxy lines move to <code>location @app</code>. Then <code>sudo nginx -t</code> and <code>sudo systemctl reload nginx</code>.","The quick way: put <code>root</code> and <code>try_files</code> into <code>location /</code>, close it, and open <code>location @app {</code> above <code>proxy_pass</code>. <code>Show answer</code> has it as one command."],learnHtml:"You could write one more rule for this file, and one for each new page. It is better to change the order: first look for a file, and ask the application only when there is none.",answer:{cmds:["sudo sed -i 's#^    location / {#    location / {\\n        root /srv/www/moorings;\\n        try_files $uri @app;\\n    }\\n\\n    location @app {#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","curl https://moorings.harbourline.lab/holidays.html"]},titleHtml:"Change nginx: it shall look for a file first, and ask the application only when there is none. Reload, and get <code>/holidays.html</code>",detailHtml:"<code>try_files</code> and a named location, see the lesson"},{id:"both",title:"Check that you broke nothing: the start page must still come from the application",type:"simulated_state",condition:"sinceTraceLike(try, /moorings > postgresql (GET|HEAD) \\/ 200/)",see:{t:"File first, then the application",id:"s-file-first-then-the-application"},near:[{k:"if",cond:"rawLike(/ \\/ [\\s\\S]*=>\\nHTTP\\/\\S+ 403/)",html:"403 means that nginx looked for an index file. Write <code>$uri</code> and not <code>$uri/</code> in <code>try_files</code>."},{k:"if",cond:"rawLike(/ \\/ [\\s\\S]*=>\\nHTTP\\/\\S+ 404/)",html:"Is there a block <code>location @app</code> with <code>proxy_pass</code> in it?"}],hints:["Ask for the start page.","<code>curl -I https://moorings.harbourline.lab/</code>"],learnHtml:"After each change you test two things: that the new thing works, and that the old things still work. There is no file for <code>/</code>, so nginx must jump to <code>@app</code>.",answer:{cmds:["curl -I https://moorings.harbourline.lab/"]},titleHtml:"Check that you broke nothing: the start page must still come from the application"},{id:"leak",title:"Now **every** file in this folder is public. Look what lies there. Which PIN could a stranger read?",type:"answer_submitted",prompt:"PIN",accept:["4471"],see:{t:"The web root",id:"s-the-web-root"},near:[{k:"prog",name:"ls"}],hints:["List the folder: <code>ls -la /srv/www/moorings</code>","One file does not belong to a website. Ask for it like a stranger would: <code>curl https://moorings.harbourline.lab/todo-martin.txt</code>","The PIN is <strong>4471</strong>."],learnHtml:"Before your change, only some files of this folder could be read. Now all of them can. So look at what lies there. Somebody left a note for himself.",answer:{v:"4471"},titleHtml:"Now <strong>every</strong> file in this folder is public. Look what lies there. Which PIN could a stranger read?"},{id:"clean",title:"Take this file out of the web root, and prove that nobody can get it any more",type:"simulated_state",condition:"gone(/srv/www/moorings/todo-martin.txt) && sinceRawLike(leak, / \\/todo-martin\\.txt [\\s\\S]*=>\\nHTTP\\/\\S+ 404/)",see:{t:"The web root",id:"s-the-web-root"},near:[{k:"if",cond:"gone(/srv/www/moorings/todo-martin.txt)",html:"It is gone. Now prove it: ask for the address, and see the 404."},{k:"cmd",re:"^(rm|mv)\\b",fl:"",html:"The file belongs to <code>deploy</code>. Put <code>sudo</code> in front."}],hints:["Move it to a folder outside of <code>/srv/www</code>, or delete it.","<code>sudo rm /srv/www/moorings/todo-martin.txt</code>, then ask for it with <code>curl</code> once more.","In real life, Martin also needs a new PIN. You do not know who has read the note."],learnHtml:"A file that visitors must not see does not belong into the web root. Hiding the link is not enough, because there was no link. Move it away, and then check from outside.",answer:{cmds:["sudo rm /srv/www/moorings/todo-martin.txt","curl -I https://moorings.harbourline.lab/todo-martin.txt"]},titleHtml:"Take this file out of the web root, and prove that nobody can get it any more"},{id:"build",title:"Turn a page with data into a file: run `~/build-board.sh`, and open `/board.html`",type:"simulated_state",condition:"rawLike(/ \\/board\\.html [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*Osprey/)",see:{t:"A page that is built, not made",id:"s-a-page-that-is-built-not-made"},near:[{k:"if",cond:"exists(/srv/www/moorings/board.html)",html:"The file is written. Now open <code>/board.html</code>."}],hints:["Read it first: <code>cat ~/build-board.sh</code>","Then run it: <code>./build-board.sh</code>","Then <code>curl https://moorings.harbourline.lab/board.html</code>"],learnHtml:"The list of sailings changes only a few times a day. So why make it again for each visitor? This script asks the database once, and writes the answer into a file.",answer:{cmds:["./build-board.sh","curl -s https://moorings.harbourline.lab/board.html"]},titleHtml:"Turn a page with data into a file: run <code>~/build-board.sh</code>, and open <code>/board.html</code>"},{id:"late",title:"Sailing 3 is late. In the database `harbour`, set its `status` to `delayed`",detail:"Table `sailings`",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM sailings WHERE id = 3 AND status = 'delayed')",see:{t:"A page that is built, not made",id:"s-a-page-that-is-built-not-made"},near:[{k:"if",cond:"sql(SELECT count(*) > 3 FROM sailings WHERE status = 'delayed')",html:"Too many ships are late now. The <code>WHERE id = 3</code> was missing. Press Reset, or set the others back to <code>on time</code>."},{k:"prog",name:"psql"}],hints:["<code>psql harbour</code> opens the client. The command is <code>UPDATE</code>.","<code>UPDATE sailings SET status = &#39;delayed&#39; WHERE id = 3;</code>"],learnHtml:"A ship is late, and the desk writes it into the database. Every page that is made from the database knows it from this moment on. You change exactly one row, so do not forget the <code>WHERE</code>.",answer:{cmds:[`psql harbour -c "UPDATE sailings SET status = 'delayed' WHERE id = 3"`]},titleHtml:"Sailing 3 is late. In the database <code>harbour</code>, set its <code>status</code> to <code>delayed</code>",detailHtml:"Table <code>sailings</code>"},{id:"stale",title:"The start page shows it at once. Which status does `/board.html` show for sailing 3?",type:"answer_submitted",prompt:"Status",accept:["on time"],see:{t:"A page that is built, not made",id:"s-a-page-that-is-built-not-made"},near:[{k:"ans",v:"delayed",html:"That is what the database and the start page say. Look at <code>/board.html</code>. If it says delayed, you have built it again already. What did it say before?"}],hints:["<code>curl -s https://moorings.harbourline.lab/board.html</code>","Look at the line with number 3, the ship Gannet.","The file still says <strong>on time</strong>."],learnHtml:"Here is the price for the speed. The database has changed, but nobody told the file. Look at both pages next to each other.",answer:{v:"on time"},titleHtml:"The start page shows it at once. Which status does <code>/board.html</code> show for sailing 3?"},{id:"again",title:"Bring `/board.html` up to date",type:"simulated_state",condition:"has(/srv/www/moorings/board.html, /^ +3 \\| Gannet +\\| B1 +\\| delayed/m)",see:{t:"A page that is built, not made",id:"s-a-page-that-is-built-not-made"},near:[{k:"if",cond:"!sql(SELECT status = 'delayed' FROM sailings WHERE id = 3)",html:"In the database, sailing 3 is not delayed any more. Look at the task before the last one."}],hints:["What made the file in the first place?","<code>./build-board.sh</code>"],learnHtml:"A built page is correct until the data changes. Usually a timer builds it again every few minutes, or the program that changes the data starts the script. Today you are the timer.",answer:{cmds:["./build-board.sh"]},titleHtml:"Bring <code>/board.html</code> up to date"}],flags:[],quiz:[{id:"q1",prompt:"A museum has a site with 30 pages that change twice a year. What suits it best?",options:["Two applications behind a load balancer","A page that asks the visitor to wait","Static files","An application that makes every page from a database"],correct:2,explanation:"Files are fast, cheap and give an attacker almost nothing to work with. A program would only add things that can fail.",promptHtml:"A museum has a site with 30 pages that change twice a year. What suits it best?",optionsHtml:["Two applications behind a load balancer","A page that asks the visitor to wait","Static files","An application that makes every page from a database"],explHtml:"Files are fast, cheap and give an attacker almost nothing to work with. A program would only add things that can fail."},{id:"q2",prompt:"What does the web server do with the line `try_files $uri @app;`?",options:["It stores each answer of the application as a file","It gives out the file if it exists, and asks the application if not","It joins the file and the answer of the application","It asks the application first, and gives out a file only if the application fails"],correct:1,explanation:"The names are tried from left to right. The last one is used when nothing else was found.",promptHtml:"What does the web server do with the line <code>try_files $uri @app;</code>?",optionsHtml:["It stores each answer of the application as a file","It gives out the file if it exists, and asks the application if not","It joins the file and the answer of the application","It asks the application first, and gives out a file only if the application fails"],explHtml:"The names are tried from left to right. The last one is used when nothing else was found."},{id:"q3",prompt:"Somebody saves `passwords.old` in the web root for a moment. No page links to it. Is that a problem?",options:["No, the web server shows only files that end in html","Only if the folder shows a list of its files","No, a file without a link cannot be opened by visitors","Yes, whoever guesses the name gets it"],correct:3,explanation:"Robots try thousands of usual names each day. A missing link protects nothing.",promptHtml:"Somebody saves <code>passwords.old</code> in the web root for a moment. No page links to it. Is that a problem?",optionsHtml:["No, the web server shows only files that end in html","Only if the folder shows a list of its files","No, a file without a link cannot be opened by visitors","Yes, whoever guesses the name gets it"],explHtml:"Robots try thousands of usual names each day. A missing link protects nothing."},{id:"q4",prompt:"A static page was built from the data at 8:00. At 9:00 a price changes. What do visitors see at 10:00?",options:["An error, because the file no longer fits","The new price, because the page asks the database again","Both prices","The old price"],correct:3,explanation:"A file does not know where its content came from. Somebody has to build it again, for example a timer or the program that changes the price.",promptHtml:"A static page was built from the data at 8:00. At 9:00 a price changes. What do visitors see at 10:00?",optionsHtml:["An error, because the file no longer fits","The new price, because the page asks the database again","Both prices","The old price"],explHtml:"A file does not know where its content came from. Somebody has to build it again, for example a timer or the program that changes the price."},{id:"q5",prompt:"How can you often recognise that a page came from a file?",options:["It is always larger than a page that was made by a program","It has a Last-Modified header","Its address ends in a number","It has no pictures and no style sheet at all"],correct:1,explanation:"Web servers take the time from the disk. It is only a hint: a program can send this header, too.",promptHtml:"How can you often recognise that a page came from a file?",optionsHtml:["It is always larger than a page that was made by a program","It has a Last-Modified header","Its address ends in a number","It has no pictures and no style sheet at all"],explHtml:"Web servers take the time from the disk. It is only a hint: a program can send this header, too."}],groups:[{title:"A page is a file",checks:["file","hours","made","list"]},{title:"One more page",checks:["page","lost","try","both"]},{title:"Too much in the folder",checks:["leak","clean"]},{title:"From data to a file",checks:["build","late","stale","again"]}],walk:`<ol>
<li>Read the settings of nginx. <code>root</code> plus the path gives the file.</li>
<li>Change the file with <code>sudo nano</code> or <code>sudo sed</code>. Then use <code>curl</code>.</li>
<li><code>curl -s https://moorings.harbourline.lab/ | tail</code>, twice.</li>
<li>Ask for <code>/static/</code>, with the slash at the end.</li>
<li>Write the page with an editor, or with <code>echo ... | sudo tee FILE</code>.</li>
<li>Look at the newest trace. Who stands in the row?</li>
<li>Replace the block <code>location /</code> by the two blocks from this lesson. Test, reload, ask.</li>
<li>Ask for <code>/</code> again.</li>
<li><code>ls -la /srv/www/moorings</code>.</li>
<li>Move or delete the note, then ask for it again.</li>
<li><code>./build-board.sh</code>, then <code>/board.html</code>.</li>
<li><code>psql harbour</code>, then <code>UPDATE sailings SET status = &#39;delayed&#39; WHERE id = 3;</code></li>
<li>Read <code>/board.html</code> again.</li>
<li>Run the script once more.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The difference between a static file and a dynamic page, and how to see it from outside</li>
<li>What the web root is, and why nothing private may lie in it</li>
<li>How nginx decides between a file and the application</li>
<li>How a static page is built from data, and when it is out of date</li>
</ul>
<h2 id="s-two-kinds-of-answers">Two kinds of answers</h2>
<p>A <strong>static</strong> answer lies finished on the disk. The web server opens the file and sends it. Everybody gets the same bytes.</p>
<p>A <strong>dynamic</strong> answer is made by a program at the moment when somebody asks. It can be different for each visitor and for each second.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Static</th>
<th>Dynamic</th>
</tr>
</thead>
<tbody><tr>
<td>Comes from</td>
<td>a file</td>
<td>a program, often with a database</td>
</tr>
<tr>
<td>Same for everybody</td>
<td>yes</td>
<td>no</td>
</tr>
<tr>
<td>Speed</td>
<td>very fast</td>
<td>depends on the program and the data</td>
</tr>
<tr>
<td>Needs</td>
<td>only a web server</td>
<td>web server, application, database, updates for all of them</td>
</tr>
<tr>
<td>Changes when</td>
<td>somebody changes the file</td>
<td>the data changes</td>
</tr>
<tr>
<td>Attack surface</td>
<td>small: the web server and the file</td>
<td>larger: every field that the program reads</td>
</tr>
<tr>
<td>Good for</td>
<td>texts, pictures, style sheets, downloads, manuals</td>
<td>accounts, search, prices, bookings</td>
</tr>
</tbody></table></div>
<p><strong>Attack surface</strong> means: all the places where somebody could try something. A file does not read what a visitor types, so there is little to try.</p>
<p>Most real sites are a mix. The page comes from a program, the style sheet and the pictures are files.</p>
<p>A page can also <em>look</em> alive although it is a file: a script in it runs in the browser, and asks an API for data. The file is still static. You know such scripts from the module about HTML and JavaScript.</p>
<h2 id="s-how-to-see-it-from-outside">How to see it from outside</h2>
<pre><code>$ curl -I https://moorings.harbourline.lab/about.html
content-type: text/html
last-modified: Sat, 19 Sep 2026 09:14:06 GMT
etag: &quot;6aae525e-284&quot;
accept-ranges: bytes
</code></pre>
<p>The web server takes the time of the file and writes it into <code>Last-Modified</code>. A program knows no such time, so the header is usually missing. More hints:</p>
<ul>
<li>Ask twice. A dynamic page often contains a time, a number or a name that changes.</li>
<li><code>Accept-Ranges: bytes</code> means that you may ask for a piece. This is typical for files.</li>
<li>A <code>Set-Cookie</code> header comes from a program.</li>
</ul>
<p>These are hints and no proof. A program can send any header it likes.</p>
<h2 id="s-the-web-root">The web root</h2>
<p>The folder from which a web server gives out files is called the <strong>web root</strong> or document root. In nginx, the directive <code>root</code> names it. The path of the address is added at the end:</p>
<pre><code>location /static/ {
    root /srv/www/moorings;
}
</code></pre>
<p><code>/static/app.css</code> becomes <code>/srv/www/moorings/static/app.css</code>.</p>
<p>There is one iron rule: <strong>everything in the web root is public</strong>. It does not matter that no page links to it. Robots try thousands of well-known names every day: <code>backup.zip</code>, <code>.env</code>, <code>.git/config</code>, <code>old/</code>, <code>database.sql</code>. So keep these things out:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Found in many web roots</th>
<th>Why it is bad</th>
</tr>
</thead>
<tbody><tr>
<td>Copies such as <code>config.php.bak</code> or <code>page.html~</code></td>
<td>the web server sends the copy as plain text, with all passwords in it</td>
</tr>
<tr>
<td><code>.git</code></td>
<td>the complete history of the source code</td>
</tr>
<tr>
<td>Notes, exports, backups</td>
<td>names, prices, customers</td>
</tr>
<tr>
<td><code>.env</code></td>
<td>the secrets of the application</td>
</tr>
</tbody></table></div>
<p>What about a folder without a file name, such as <code>/static/</code>? nginx looks for <code>index.html</code>. If there is none, it answers <strong>403 Forbidden</strong>, unless somebody switched on <code>autoindex</code>, which shows a list of all files. A list is useful for downloads, and a gift for everybody who looks for mistakes.</p>
<h2 id="s-file-first-then-the-application">File first, then the application</h2>
<p>Moorings started with one rule for each file:</p>
<pre><code>location = /about.html {
    root /srv/www/moorings;
}
</code></pre>
<p>A new page would need a new rule each time. The usual way is <strong>try_files</strong>: look for a file, and if there is none, do something else.</p>
<pre><code>    location / {
        root /srv/www/moorings;
        try_files $uri @app;
    }

    location @app {
        proxy_pass http://moorings_app;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
</code></pre>
<ul>
<li><code>$uri</code> is the path that the visitor asked for.</li>
<li><code>@app</code> is a <strong>named location</strong>. No visitor can ask for it directly. It is only a place to jump to.</li>
<li><code>proxy_pass</code> hands the request to the application. More about it in the next lab.</li>
</ul>
<p>As always with nginx: <code>sudo nginx -t</code> tests the settings, <code>sudo systemctl reload nginx</code> loads them. Changed <em>files</em> need no reload. nginx opens them again at each request.</p>
<h2 id="s-a-page-that-is-built-not-made">A page that is built, not made</h2>
<p>There is a third way. A program makes the page <strong>once</strong>, writes it into a file, and the web server gives out the file. A tool that does this for a whole site is called a <strong>static site generator</strong> (Hugo, Jekyll and Eleventy are well-known ones). It takes texts and templates, and writes finished HTML.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>The program runs</th>
<th>Data is as old as</th>
</tr>
</thead>
<tbody><tr>
<td>dynamic page</td>
<td>at each request</td>
<td>this moment</td>
</tr>
<tr>
<td>built page</td>
<td>when something changed, or once an hour</td>
<td>the last build</td>
</tr>
</tbody></table></div>
<p>A built page is as fast and as safe as a file. The price: after a change somebody has to build it again. This is the first example of a question that will follow you through this module: <strong>how old may an answer be?</strong></p>
<p>A <strong>CMS</strong> (content management system, such as WordPress) is an application with a window for writing texts. It makes the pages from a database. That is comfortable for the people who write. But a CMS with its many extensions needs updates each month, and old ones are attacked by robots every day. Some teams use a CMS only inside the house, and publish static files.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.nginx.com/nginx/admin-guide/web-server/serving-static-content/" target="_blank" rel="noopener noreferrer">nginx: Serving static content</a></li>
<li><a href="https://nginx.org/en/docs/http/ngx_http_core_module.html#try_files" target="_blank" rel="noopener noreferrer">nginx: try_files</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/552.html" target="_blank" rel="noopener noreferrer">CWE-552: Files or directories accessible to external parties</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"03-web-and-app-servers",title:"Web server and application server",summary:"The portal is down. nginx is running, and still every visitor sees 502. Find the program behind it, read why it refuses to start, repair it, and learn to tell 502 from 504.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["nginx","gunicorn","application server","systemd",502,504],objectives:["Explain why two servers stand behind one address","Find out why an application does not start","Tell 502 from 504","Show visitors a friendly page when the application is down"],standards:{rfc:["RFC 9110"],nist:["SP 800-44"],cwe:["CWE-756"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","tide","wake","editor","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Paige: Moorings is down",body:"Every page shows 502 Bad Gateway. web01 was restarted last night, and Martin changed a setting yesterday. nginx looks fine to me. Please find out what is wrong. The sudo password is shellschool.",icon:"tide"},arch:{down:["moorings"],disabled:["moorings"],env:{DB_POOL:"three"}}},checks:[{id:"status",title:"What do visitors get? Ask for `https://moorings.harbourline.lab/`, and give the status",type:"answer_submitted",prompt:"Number",accept:["502","502 Bad Gateway"],see:{t:"The errors with a 5",id:"s-the-errors-with-a-5"},near:[{k:"prog",name:"curl"}],hints:["<code>curl -I https://moorings.harbourline.lab/</code>","The number stands in the first line of the answer.","It is <strong>502</strong>. nginx itself is alive, otherwise you would get no answer at all."],learnHtml:"Begin where the visitor stands. The status is the first piece of evidence: it says which of the programs is unhappy, and with whom.",answer:{v:"502"},titleHtml:"What do visitors get? Ask for <code>https://moorings.harbourline.lab/</code>, and give the status"},{id:"where",title:"nginx wanted to pass the request on. To which address and port? Its error log knows: `/var/log/nginx/moorings.error.log`",type:"answer_submitted",prompt:"Address:port",accept:["127.0.0.1:8001","http://127.0.0.1:8001","http://127.0.0.1:8001/"],see:{t:"The errors with a 5",id:"s-the-errors-with-a-5"},near:[{k:"ans",v:"8001",html:"That is the port. Give the address as well, with a colon in between."},{k:"ans",v:"10.20.4.20",html:"This is the visitor in this line. Look behind the word <code>upstream:</code>."}],hints:["Read the end of the file: <code>tail -2 /var/log/nginx/moorings.error.log</code>","Look for the word <code>upstream:</code>. Behind it stands an address.","It is <strong>127.0.0.1:8001</strong>, a port on this same server."],learnHtml:"nginx is only the messenger. In its error log it writes down whom it asked and what went wrong. The end of such a line is the most useful part.",answer:{v:"127.0.0.1:8001"},titleHtml:"nginx wanted to pass the request on. To which address and port? Its error log knows: <code>/var/log/nginx/moorings.error.log</code>"},{id:"silent",title:"Nobody listens at this port. The application is the unit `moorings`. Try to start it",type:"simulated_state",condition:"tried(/systemctl\\s+(re)?start\\s+moorings/)",see:{t:"The application as a service",id:"s-the-application-as-a-service"},near:[{k:"prog",name:"systemctl"}],hints:["The unit is called <code>moorings</code>.","<code>sudo systemctl start moorings</code>, then <code>systemctl status moorings</code>"],learnHtml:"Connection refused: the computer is there, but no program listens at port 8001. <code>sudo ss -tlnp</code> shows the same. So the application is not running. Start it, and watch what happens.",answer:{cmds:["sudo systemctl start moorings"]},titleHtml:"Nobody listens at this port. The application is the unit <code>moorings</code>. Try to start it"},{id:"why",title:"It gives up at once. Read its log with `journalctl -u moorings`. Which value could it not turn into a number?",type:"answer_submitted",prompt:"Value",accept:["three","'three'","DB_POOL=three"],see:{t:"The application as a service",id:"s-the-application-as-a-service"},near:[{k:"ans",v:"DB_POOL",html:"That is the name of the setting. Which value has it?"},{k:"prog",name:"journalctl"}],hints:["<code>journalctl -u moorings -n 20</code>","The last line begins with <code>ValueError</code>. It complains about a text where a number should be.","The value is <strong>three</strong>. Somebody wrote a word instead of 3."],learnHtml:"systemd tried several times and gave up. That is not its fault: the program ends by itself, and it says why. Read the last line of the traceback first.",answer:{v:"three"},titleHtml:"It gives up at once. Read its log with <code>journalctl -u moorings</code>. Which value could it not turn into a number?"},{id:"fix",title:"Correct the setting in `/etc/moorings/moorings.env` to `3`, and start the application",type:"simulated_state",condition:"active(moorings) && runs(DB_POOL == 3)",see:{t:"The application as a service",id:"s-the-application-as-a-service"},near:[{k:"if",cond:"has(/etc/moorings/moorings.env, /^DB_POOL=3$/m)",html:"The file is right. Now start the unit."},{k:"if",cond:"has(/etc/moorings/moorings.env, /^DB_POOL=\\s*$/m)",html:"The value is empty now. Write <code>DB_POOL=3</code>."},{k:"prog",name:"systemctl"}],hints:["The line is <code>DB_POOL=three</code>. It says how many connections to the database each process keeps open.","<code>sudo nano /etc/moorings/moorings.env</code>, or use <code>sed</code>. Then start the unit.","<code>sudo sed -i &#39;s/^DB_POOL=.*/DB_POOL=3/&#39; /etc/moorings/moorings.env</code>, then <code>sudo systemctl start moorings</code>"],learnHtml:"The settings stand in a file of their own, not in the program. That is good: you can repair it without touching the code. The program reads the file when it starts.",answer:{cmds:["sudo sed -i 's/^DB_POOL=.*/DB_POOL=3/' /etc/moorings/moorings.env","sudo systemctl start moorings"]},titleHtml:"Correct the setting in <code>/etc/moorings/moorings.env</code> to <code>3</code>, and start the application"},{id:"name",title:"Talk to the application **directly**, without nginx: `curl -I http://127.0.0.1:8001/`. What does it call itself in the header `Server`?",type:"answer_submitted",prompt:"Name",accept:["gunicorn"],see:{t:"The application as a service",id:"s-the-application-as-a-service"},near:[{k:"ans",v:"nginx",html:"You asked the web server. Use <code>http://127.0.0.1:8001/</code>."},{k:"cmd",re:"curl.*https:\\/\\/127",fl:"",html:"The application speaks only http. Leave out the <code>s</code>."}],hints:["It is http here, not https. The encryption ends at nginx.","<code>curl -I http://127.0.0.1:8001/</code>","The header <code>Server</code> says <strong>gunicorn</strong>, the application server for Python."],learnHtml:"Leave out nginx, and speak to the application yourself. This is the quickest way to find out on which side a problem lies. From outside you never see this program, because nginx answers in its own name.",answer:{v:"gunicorn"},titleHtml:"Talk to the application <strong>directly</strong>, without nginx: <code>curl -I http://127.0.0.1:8001/</code>. What does it call itself in the header <code>Server</code>?"},{id:"files",title:"Ask the application directly for `/static/app.css`. Which status do you get?",type:"answer_submitted",prompt:"Number",accept:["404","404 Not Found"],see:{t:"Two servers, two jobs",id:"s-two-servers-two-jobs"},near:[{k:"ans",v:"200",html:"That was nginx. Ask the port 8001 directly, with http."}],hints:["<code>curl -I http://127.0.0.1:8001/static/app.css</code>","The status is <strong>404</strong>. Through nginx, the same file works."],learnHtml:"Each server has its own job. The application makes pages. It knows nothing about the files that nginx gives out from the disk.",answer:{v:"404"},titleHtml:"Ask the application directly for <code>/static/app.css</code>. Which status do you get?"},{id:"outside",title:"Try the same port from outside: `http://10.20.4.20:8001/`. curl cannot connect. Which setting in `moorings.env` decides this?",type:"answer_submitted",prompt:"Name of the setting",accept:["BIND","BIND=127.0.0.1"],see:{t:"Two servers, two jobs",id:"s-two-servers-two-jobs"},near:[{k:"ans",v:"DATABASE_URL",html:"This one says where the database is. Look for the line about the address where the program itself listens."}],hints:["Try it: <code>curl http://10.20.4.20:8001/</code>","Then <code>sudo cat /etc/moorings/moorings.env</code>. One line contains only an address.","The setting is <strong>BIND</strong>. With <code>0.0.0.0</code> instead of <code>127.0.0.1</code>, the whole network could connect."],learnHtml:"Would it not be easier for visitors to speak to the application directly? It would, also for bad visitors. All rules of nginx would be gone. So the program listens only on the inner address.",answer:{v:"BIND"},titleHtml:"Try the same port from outside: <code>http://10.20.4.20:8001/</code>. curl cannot connect. Which setting in <code>moorings.env</code> decides this?"},{id:"crash",title:"Programs crash. Kill the application with `sudo pkill -9 gunicorn`, and see in the journal that systemd starts it again",type:"simulated_state",condition:"journal(/moorings\\.service: Main process exited, code=killed, status=9\\/KILL/) && active(moorings) && typed(/journalctl.*moorings|systemctl\\s+status\\s+moorings/)",see:{t:"The application as a service",id:"s-the-application-as-a-service"},near:[{k:"if",cond:"journal(/moorings\\.service",html:"Main process exited, code=killed, status=9/KILL/): It has started again. Look at it with <code>journalctl -u moorings -n 8</code>."},{k:"cmd",re:"systemctl (stop|kill)",fl:"",html:"A stop is an order, no crash. systemd obeys and leaves it off. Use <code>sudo pkill -9 gunicorn</code>."}],hints:["<code>sudo pkill -9 gunicorn</code> ends the program without a chance to say goodbye.","Then look: <code>journalctl -u moorings -n 8</code>","You find <code>Main process exited</code>, then <code>Scheduled restart job</code>, then <code>Started</code>."],learnHtml:"A program can crash at three in the morning. The unit has the line <code>Restart=on-failure</code>, so nobody has to get up. Test it. You should know that it works before you need it.",answer:{cmds:["sudo pkill -9 gunicorn","sleep 1","journalctl -u moorings -n 8 --no-pager"]},titleHtml:"Programs crash. Kill the application with <code>sudo pkill -9 gunicorn</code>, and see in the journal that systemd starts it again"},{id:"boot",title:"One question is left: why was it off after last night's restart of web01? Repair that, too",type:"simulated_state",condition:"enabled(moorings)",see:{t:"The application as a service",id:"s-the-application-as-a-service"},near:[{k:"cmd",re:"systemctl (re)?start",fl:"",html:"That starts it now. For the next start of the computer you need another word."},{k:"prog",name:"systemctl"}],hints:["<code>systemctl is-enabled moorings</code> says <code>disabled</code>.","<code>sudo systemctl enable moorings</code>"],learnHtml:"The wrong setting was only one of two problems. After the restart of web01, nobody even tried to start the application. There is a switch for this.",answer:{cmds:["sudo systemctl enable moorings"]},titleHtml:"One question is left: why was it off after last night&#39;s restart of web01? Repair that, too"},{id:"slow",title:"The page `/report` collects numbers for more than a minute. nginx does not wait so long. Which status does it give?",type:"answer_submitted",prompt:"Number",accept:["504","504 Gateway Time-out","504 Gateway Timeout"],see:{t:"How long to wait?",id:"s-how-long-to-wait"},near:[{k:"ans",v:"502",html:"Is the application running? <code>systemctl status moorings</code>"},{k:"ans",v:"200",html:"You have given it more time already. Which status came before that?"}],hints:["<code>curl -I https://moorings.harbourline.lab/report</code>","It is not 502 this time, because somebody is at home.","The status is <strong>504</strong>, Gateway Timeout. After 60 seconds nginx gave up."],learnHtml:"Lily needs the report of the year. The application is running and works hard, but it needs 75 seconds. In this lab the time passes quickly for you. nginx still counts it.",answer:{v:"504"},titleHtml:"The page <code>/report</code> collects numbers for more than a minute. nginx does not wait so long. Which status does it give?"},{id:"wait",title:"Give this one page more time: `120s` in a `location` of its own. Reload nginx, and get the report",detail:"`proxy_read_timeout`",type:"simulated_state",condition:"rawLike(/ \\/report [\\s\\S]*=>\\nHTTP\\/\\S+ 200/) && !has(/etc/nginx/sites-available/moorings, /server\\s*\\{[^{}]*proxy_read_timeout/)",see:{t:"How long to wait?",id:"s-how-long-to-wait"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake, and it names the line."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /server\\s*\\{[^{}]*proxy_read_timeout/)",html:"This line stands in the block <code>server</code>, so it counts for every page. Move it into a location for <code>/report</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /proxy_read_timeout/)",html:"The line is there. Test, reload nginx, then ask for <code>/report</code> again."},{k:"prog",name:"nginx"}],hints:["The lesson has the block. Put it above <code>location / {</code>.","<code>location = /report { proxy_pass http://moorings_app; proxy_set_header Host $host; proxy_read_timeout 120s; }</code>, then test, reload, and ask for <code>/report</code>.","Not in the block <code>server</code>: there it would count for all pages."],learnHtml:"One page may take longer, all others may not. So you write a <code>location</code> for this one address. It needs its own <code>proxy_pass</code>, because settings of another location do not count here.",answer:{cmds:["sudo sed -i 's#^    location / {#    location = /report {\\n        proxy_pass http://moorings_app;\\n        proxy_set_header Host $host;\\n        proxy_read_timeout 120s;\\n    }\\n\\n    location / {#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","curl -I https://moorings.harbourline.lab/report"]},titleHtml:"Give this one page more time: <code>120s</code> in a <code>location</code> of its own. Reload nginx, and get the report",detailHtml:"<code>proxy_read_timeout</code>"},{id:"sorry",title:"Visitors should never see a naked 502 again. Let nginx show `/srv/www/moorings/sorry.html` when the application is down, and prove it",detail:"`error_page`",type:"simulated_state",condition:"rawLike(/=>\\nHTTP\\/\\S+ 502[\\s\\S]*We will be back in a moment/)",see:{t:"A friendly error page",id:"s-a-friendly-error-page"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake, and it names the line."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /error_page[^;]*\\s=(200)?\\s/)",html:"With <code>=200</code> or <code>=</code> the status changes. Leave it out: monitoring has to see the 502."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /error_page[^;]*502/) && active(moorings)",html:"The settings look good. Reload nginx, stop the application, and ask for a page."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /error_page[^;]*502/)",html:"Do you still see the old page? The file needs a <code>location = /sorry.html</code> with the right <code>root</code>."},{k:"prog",name:"nginx"}],hints:["The lesson shows the lines. They belong into the block <code>server</code> for port 443, beside the locations.","After the reload: <code>sudo systemctl stop moorings</code>, then <code>curl -i https://moorings.harbourline.lab/</code>","You should see the status 502 and the text <code>We will be back in a moment</code>."],learnHtml:"One day the application will be down again. Then the visitors should see a page that calms them. The file is ready, nginx only has to use it. To prove it, you have to stop the application for a moment.",answer:{cmds:["sudo sed -i 's#^    location = /about.html {#    error_page 502 503 504 /sorry.html;\\n    location = /sorry.html {\\n        root /srv/www/moorings;\\n        internal;\\n    }\\n\\n    location = /about.html {#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","sudo systemctl stop moorings","curl -i https://moorings.harbourline.lab/"]},titleHtml:"Visitors should never see a naked 502 again. Let nginx show <code>/srv/www/moorings/sorry.html</code> when the application is down, and prove it",detailHtml:"<code>error_page</code>"},{id:"end",title:"Leave everything running: the start page answers with 200",type:"simulated_state",condition:"active(moorings) && sinceTraceLike(sorry, /moorings > postgresql (GET|HEAD) \\/ 200/)",see:{t:"The application as a service",id:"s-the-application-as-a-service"},near:[{k:"if",cond:"active(moorings)",html:"It is running. Now ask for the start page."},{k:"prog",name:"systemctl"}],hints:["Start the unit, then look at the start page.","<code>sudo systemctl start moorings</code>, then <code>curl -I https://moorings.harbourline.lab/</code>"],learnHtml:"You switched the portal off for a test. Never forget the last step. Many failures are longer than necessary, because somebody forgot to switch something on again.",answer:{cmds:["sudo systemctl start moorings","curl -I https://moorings.harbourline.lab/"]},titleHtml:"Leave everything running: the start page answers with 200"}],flags:[],quiz:[{id:"q1",prompt:"A visitor gets 502 Bad Gateway from nginx. What do you check first?",options:["The browser of the visitor","The name in DNS","The certificate of the site and the date on which it ends","Whether the application is running"],correct:3,explanation:"502 means: I asked the program behind me, and got no useful answer. Most of the time it is not running.",promptHtml:"A visitor gets 502 Bad Gateway from nginx. What do you check first?",optionsHtml:["The browser of the visitor","The name in DNS","The certificate of the site and the date on which it ends","Whether the application is running"],explHtml:"502 means: I asked the program behind me, and got no useful answer. Most of the time it is not running."},{id:"q2",prompt:"What is the difference between 502 and 504?",options:["502: no answer at all. 504: the answer took too long","502 is a mistake of the browser, 504 one of the server","There is none. Both mean that the server has too much to do","502 means that a file is missing, 504 that a page is missing"],correct:0,explanation:"With 504 the application is running, but it is slow or waits for something. With 502 the connection itself failed.",promptHtml:"What is the difference between 502 and 504?",optionsHtml:["502: no answer at all. 504: the answer took too long","502 is a mistake of the browser, 504 one of the server","There is none. Both mean that the server has too much to do","502 means that a file is missing, 504 that a page is missing"],explHtml:"With 504 the application is running, but it is slow or waits for something. With 502 the connection itself failed."},{id:"q3",prompt:"Why does the application listen on 127.0.0.1 and not on 0.0.0.0?",options:["Because port 8001 is free only there","So that it starts faster","So that all visitors have to go through nginx","Because a program in Python cannot use any other addresses"],correct:2,explanation:"nginx does the encryption, the limits and the log. A second door around it would make all of this useless.",promptHtml:"Why does the application listen on 127.0.0.1 and not on 0.0.0.0?",optionsHtml:["Because port 8001 is free only there","So that it starts faster","So that all visitors have to go through nginx","Because a program in Python cannot use any other addresses"],explHtml:"nginx does the encryption, the limits and the log. A second door around it would make all of this useless."},{id:"q4",prompt:"You started a service with systemctl start. After the next restart of the computer it is off. What did you forget?",options:["systemctl daemon-reload","systemctl enable","systemctl restart","systemctl status"],correct:1,explanation:"start works now. enable works at the next start of the computer. You usually want both: systemctl enable --now.",promptHtml:"You started a service with systemctl start. After the next restart of the computer it is off. What did you forget?",optionsHtml:["systemctl daemon-reload","systemctl enable","systemctl restart","systemctl status"],explHtml:"start works now. enable works at the next start of the computer. You usually want both: systemctl enable --now."},{id:"q5",prompt:"What does an application server such as gunicorn do?",options:["It keeps processes of the program ready","It draws the pages for the browser","It stores the data","It finds the address that belongs to the name of a site"],correct:0,explanation:"Starting a new Python for each request would take far too long. So a few processes wait all the time.",promptHtml:"What does an application server such as gunicorn do?",optionsHtml:["It keeps processes of the program ready","It draws the pages for the browser","It stores the data","It finds the address that belongs to the name of a site"],explHtml:"Starting a new Python for each request would take far too long. So a few processes wait all the time."}],groups:[{title:"Nobody at home",checks:["status","where","silent","why","fix"]},{title:"Without the web server",checks:["name","files","outside"]},{title:"When it falls",checks:["crash","boot"]},{title:"Too slow",checks:["slow","wait","sorry","end"]}],walk:`<ol>
<li><code>curl -I https://moorings.harbourline.lab/</code>, or look into the browser.</li>
<li><code>tail /var/log/nginx/moorings.error.log</code>. The end of the line begins with <code>upstream:</code>.</li>
<li><code>sudo systemctl start moorings</code>, then <code>systemctl status moorings</code>.</li>
<li><code>journalctl -u moorings -n 20</code>. Read the last line of the traceback.</li>
<li>Correct <code>DB_POOL</code>, then start the unit.</li>
<li><code>curl -I http://127.0.0.1:8001/</code>. This is http, not https.</li>
<li>The same with <code>/static/app.css</code>.</li>
<li>Try the outer address, then read the settings: which one contains <code>127.0.0.1</code> and nothing else?</li>
<li>Kill it, wait a moment, then read the journal.</li>
<li><code>systemctl is-enabled moorings</code>.</li>
<li><code>curl -I https://moorings.harbourline.lab/report</code>. This lab does not let you wait for a real minute.</li>
<li>Write the <code>location</code> for <code>/report</code> above <code>location /</code>.</li>
<li>Write the lines for <code>error_page</code>, reload, stop the application, ask for a page.</li>
<li>Start the application, and check the start page.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why there are two servers behind one address, and what each of them is good at</li>
<li>How an application becomes a service, and how to read why it does not start</li>
<li>What the errors 502, 503 and 504 tell you</li>
<li>How to give one page more time, and how to show a friendly error page</li>
</ul>
<h2 id="s-two-servers-two-jobs">Two servers, two jobs</h2>
<p>A <strong>web server</strong> such as nginx is a master of connections. It speaks with thousands of browsers at once, does the encryption, and gives out files. But it cannot run your Python program.</p>
<p>An <strong>application server</strong> does that. It starts the program a few times, keeps these <strong>processes</strong> (or <em>workers</em>) ready, and gives each request to a free one.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Web server</th>
<th>Application server</th>
</tr>
</thead>
<tbody><tr>
<td>Examples</td>
<td>nginx, Apache, Caddy, IIS</td>
<td>gunicorn, uWSGI (Python), Puma (Ruby), Tomcat (Java), PHP-FPM, Node.js</td>
</tr>
<tr>
<td>Speaks with</td>
<td>the whole world</td>
<td>only the web server</td>
</tr>
<tr>
<td>Good at</td>
<td>many slow connections, TLS, files, limits</td>
<td>running the code</td>
</tr>
<tr>
<td>Port here</td>
<td>80 and 443</td>
<td>8001</td>
</tr>
</tbody></table></div>
<p>Why not let everybody speak to the application directly? Because a process can do only one thing at a time. A visitor with a slow phone would block it for seconds. nginx takes the slow part: it collects the request, asks the application, takes the answer in one go, and hands it out at the speed of the visitor.</p>
<p>nginx passes a request on with <strong>proxy_pass</strong>. The name <code>moorings_app</code> stands for a group of servers, the <strong>upstream</strong>. Here it has one member:</p>
<pre><code>upstream moorings_app {
    server 127.0.0.1:8001;
}
...
    location / {
        proxy_pass http://moorings_app;
</code></pre>
<h2 id="s-the-application-as-a-service">The application as a service</h2>
<p>You know services from the module about Linux administration. <code>systemctl cat moorings</code> shows the unit file:</p>
<pre><code>[Service]
User=www-data
WorkingDirectory=/srv/moorings
EnvironmentFile=/etc/moorings/moorings.env
ExecStart=/srv/moorings/venv/bin/gunicorn --bind \${BIND}:8001 moorings.wsgi
Restart=on-failure
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>User</code></td>
<td>The program runs as <code>www-data</code>, a user with few rights. Never as root</td>
</tr>
<tr>
<td><code>EnvironmentFile</code></td>
<td>The settings stand in this file, one <code>NAME=value</code> in each line</td>
</tr>
<tr>
<td><code>ExecStart</code></td>
<td>What is started, and at which address it listens</td>
</tr>
<tr>
<td><code>Restart=on-failure</code></td>
<td>After a crash, systemd starts it again</td>
</tr>
</tbody></table></div>
<p>The file belongs to root, and other users cannot read it, because it contains secrets. So you need <code>sudo</code> even for <code>cat</code>.</p>
<p>Settings are read <strong>once</strong>, at the start. After a change: <code>sudo systemctl restart moorings</code>.</p>
<p>Four commands answer most questions:</p>
<pre><code>systemctl status moorings              is it running, and since when?
journalctl -u moorings -n 20           what did it say?
sudo ss -tlnp                          who listens at which port?
curl -I http://127.0.0.1:8001/         does it answer without nginx?
</code></pre>
<p>The last one is worth a lot. If the application answers directly, but not through nginx, the problem lies in between. If it does not answer directly either, you can leave nginx alone.</p>
<p>When a Python program dies, it prints a <strong>traceback</strong>. Read the last line first. It says what happened: the kind of the error and the reason. The lines above say where.</p>
<p><code>start</code> and <code>enable</code> are two different things. <code>start</code> starts the program now. <code>enable</code> starts it whenever the computer starts.</p>
<h2 id="s-the-errors-with-a-5">The errors with a 5</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Who says it</th>
<th>Meaning</th>
<th>Look at</th>
</tr>
</thead>
<tbody><tr>
<td>500</td>
<td>the application</td>
<td>the program made a mistake</td>
<td>the log of the application</td>
</tr>
<tr>
<td>502 Bad Gateway</td>
<td>nginx</td>
<td>I could not connect, or the answer was nonsense</td>
<td>is the application running?</td>
</tr>
<tr>
<td>503 Service Unavailable</td>
<td>the application or nginx</td>
<td>not now: too busy, or something behind me is missing</td>
<td>the database, limits</td>
</tr>
<tr>
<td>504 Gateway Timeout</td>
<td>nginx</td>
<td>I waited, and nothing came in time</td>
<td>what is slow?</td>
</tr>
</tbody></table></div>
<p>nginx is honest in its error log. For each 502 and 504 it writes whom it asked and what went wrong:</p>
<pre><code>[error] connect() failed (111: Connection refused) while connecting to upstream,
  client: 10.20.4.31, ..., upstream: &quot;http://127.0.0.1:8001/&quot;
[error] upstream timed out (110: Connection timed out) while reading response header from upstream
</code></pre>
<p><strong>Connection refused</strong> means: the computer is there, but nobody listens at this port.</p>
<h2 id="s-how-long-to-wait">How long to wait?</h2>
<p><code>proxy_read_timeout</code> says how long nginx waits for the application. The normal value is 60 seconds. For one slow page you can write another value into a <code>location</code> of its own:</p>
<pre><code>    location = /report {
        proxy_pass http://moorings_app;
        proxy_set_header Host $host;
        proxy_read_timeout 120s;
    }
</code></pre>
<p>Do not raise it for the whole site. While a process works on a slow page, it is blocked for all others. A few impatient visitors who press reload are then enough to stop the portal. The better answer to slow work comes in the lab about queues.</p>
<h2 id="s-a-friendly-error-page">A friendly error page</h2>
<p>A naked <code>502 Bad Gateway</code> frightens customers, and it names your web server. With <strong>error_page</strong>, nginx shows a page of yours instead:</p>
<pre><code>    error_page 502 503 504 /sorry.html;
    location = /sorry.html {
        root /srv/www/moorings;
        internal;
    }
</code></pre>
<p>These lines stand in the block <code>server</code>. <code>internal</code> means: visitors cannot ask for this address, only nginx itself can use it. The status stays 502. That is right, because search engines and monitoring must see that something is wrong. The page must be a file. An error page that needs the application would be of no use.</p>
<p>nginx uses <code>error_page</code> for its own errors. If the application itself sends a 503, its page goes through, unless you switch on <code>proxy_intercept_errors</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/" target="_blank" rel="noopener noreferrer">nginx: Reverse proxy</a></li>
<li><a href="https://gunicorn.org/deploy/" target="_blank" rel="noopener noreferrer">Gunicorn: Deploying behind nginx</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110#section-15.6" target="_blank" rel="noopener noreferrer">RFC 9110, section 15.6: Server errors</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"04-proxies-and-balancers",title:"Reverse proxies and load balancers",summary:"One copy of the portal is not enough any more, so now there are three. Let nginx share the work, tell the application who the visitor really is, take one copy out without anybody noticing, and cure the strange sign-out that follows.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["reverse proxy","load balancer","nginx","x-forwarded-for","health check","sessions"],objectives:["Pass the facts about a visitor through a proxy","Share requests among several servers","Explain what happens when one of them fails","Keep a visitor signed in behind a load balancer"],standards:{rfc:["RFC 7239","RFC 9110"],cwe:["CWE-348"],nist:["SP 800-44"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","wake","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Martin: three are better than one",body:"On Monday morning Moorings was slow. So I started two more copies of it on web01: moorings-1, moorings-2 and moorings-3, on the ports 8001 to 8003. But nginx still sends everybody to the first one. And our log says that all customers sit at 127.0.0.1. Can you finish this? The sudo password is shellschool.",icon:"wake"},arch:{apps:3,env:{SESSION_STORE:"memory"},nginx:`# Moorings, the customer portal
server {
    listen 80;
    server_name moorings.harbourline.lab;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name moorings.harbourline.lab;
    ssl_certificate     /etc/ssl/certs/moorings.pem;
    ssl_certificate_key /etc/ssl/private/moorings.key;

    access_log /var/log/nginx/moorings.access.log;
    error_log  /var/log/nginx/moorings.error.log;

    location /static/ {
        root /srv/www/moorings;
        expires 1h;
    }

    location = /about.html {
        root /srv/www/moorings;
    }

    location / {
        proxy_pass http://127.0.0.1:8001;
    }
}
`}},checks:[{id:"seen",title:"The page `/debug/request` shows what the application receives. Ask for it through nginx. Which `Host` does the application see?",type:"answer_submitted",prompt:"Value of Host",accept:["127.0.0.1:8001"],see:{t:"What gets lost on the way",id:"s-what-gets-lost-on-the-way"},near:[{k:"ans",v:"moorings.harbourline.lab",html:"That is what you typed. What stands behind <code>Host</code> in the answer?"},{k:"prog",name:"curl"}],hints:["<code>curl -s https://moorings.harbourline.lab/debug/request</code>","Look into the part <code>headers</code>. The name that you typed is not there.","The application sees <strong>127.0.0.1:8001</strong>. nginx wrote the address of its own connection into <code>Host</code>."],learnHtml:"The application cannot tell you how it feels, but this page comes close. It repeats the request exactly as it arrived behind nginx. Compare it with what you sent.",answer:{v:"127.0.0.1:8001"},titleHtml:"The page <code>/debug/request</code> shows what the application receives. Ask for it through nginx. Which <code>Host</code> does the application see?"},{id:"client",title:"Which address does the application take for the address of the client?",type:"answer_submitted",prompt:"IP address",accept:["127.0.0.1"],see:{t:"What gets lost on the way",id:"s-what-gets-lost-on-the-way"},near:[{k:"ans",v:"10.20.4.20",html:"That is where you are now, and what it should say. What does it really say?"}],hints:["It stands in the same answer.","The line is called <code>client_address_in_the_log</code>.","It says <strong>127.0.0.1</strong>. That is nginx, which speaks to the application from the same computer."],learnHtml:"Imagine that somebody tries passwords all night. You open the log of the application to find his address, and there is only this one, for everybody.",answer:{v:"127.0.0.1"},titleHtml:"Which address does the application take for the address of the client?"},{id:"facts",title:"Let nginx pass on the three facts: `Host`, `X-Forwarded-For` and `X-Forwarded-Proto`. Reload, and check with `/debug/request`",type:"simulated_state",condition:'rawLike(/ \\/debug\\/request [\\s\\S]*=>\\n(?=[\\s\\S]*client_address_in_the_log": "10\\.20\\.4\\.\\d+")(?=[\\s\\S]*program_sees": "https")(?=[\\s\\S]*"Host": "moorings\\.harbourline\\.lab")/)',see:{t:"What gets lost on the way",id:"s-what-gets-lost-on-the-way"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake, and it names the line. Is there a semicolon at each end?"},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /X-Forwarded-Proto/)",html:"Some lines are there. Test, reload, and ask for <code>/debug/request</code>. All three facts must be right: Host, client address and https."},{k:"prog",name:"nginx"}],hints:["The lines are in the lesson. They belong into <code>location /</code>, below <code>proxy_pass</code>.","<code>sudo nano /etc/nginx/sites-available/moorings</code>, then <code>sudo nginx -t</code> and <code>sudo systemctl reload nginx</code>.","Then ask for <code>/debug/request</code> again. All three values must be right."],learnHtml:"nginx knows all three facts. It only has to pass them on. Every reverse proxy in the world needs these lines, so you will meet them again and again.",answer:{cmds:["sudo sed -i 's#^        proxy_pass http://127.0.0.1:8001;#&\\n        proxy_set_header Host $host;\\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\\n        proxy_set_header X-Forwarded-Proto $scheme;#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","curl -s https://moorings.harbourline.lab/debug/request"]},titleHtml:"Let nginx pass on the three facts: <code>Host</code>, <code>X-Forwarded-For</code> and <code>X-Forwarded-Proto</code>. Reload, and check with <code>/debug/request</code>"},{id:"group",title:"Now make a group `moorings_app` of all three copies, and send the requests to it",detail:"`upstream`",type:"simulated_state",condition:"traceLike(/nginx > moorings-1/) && traceLike(/nginx > moorings-2/) && traceLike(/nginx > moorings-3/)",see:{t:"Sharing the work",id:"s-sharing-the-work"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake. An <code>upstream</code> block may not stand inside of <code>server</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /upstream/) && has(/etc/nginx/sites-available/moorings, /proxy_pass http:\\/\\/127/)",html:"The group exists, but nobody uses it. Change the line with <code>proxy_pass</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /upstream/)",html:"Reload nginx, then ask at least three times."},{k:"prog",name:"nginx"}],hints:["The <code>upstream</code> block stands at the top of the file, outside of <code>server</code>. The lesson has it.","In <code>location /</code>, the line becomes <code>proxy_pass http://moorings_app;</code>. Test and reload.","Then ask for some pages, until all three copies have answered. Wake shows which one it was."],learnHtml:"Three copies are running, but two of them have nothing to do. Give the group a name, and send the requests to the name. From now on you can change the group without touching the rest.",answer:{cmds:["sudo sed -i '1a upstream moorings_app {\\n    server 127.0.0.1:8001;\\n    server 127.0.0.1:8002;\\n    server 127.0.0.1:8003;\\n}\\n' /etc/nginx/sites-available/moorings","sudo sed -i 's#proxy_pass http://127.0.0.1:8001;#proxy_pass http://moorings_app;#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","for i in 1 2 3; do curl -s https://moorings.harbourline.lab/debug/request | jq -r .answered_by; done"]},titleHtml:"Now make a group <code>moorings_app</code> of all three copies, and send the requests to it",detailHtml:"<code>upstream</code>"},{id:"turns",title:"Send six requests in a row to `/debug/request`, and read `answered_by`. How many of the six went to `moorings-1`?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Sharing the work",id:"s-sharing-the-work"},near:[{k:"ans",v:"6",html:"Then nginx does not use the group yet. Look at the task before this one."},{k:"ans",v:"3",html:"That is the number of copies. How often does <code>moorings-1</code> appear in six lines?"}],hints:["The lesson has the loop in step 5 of the walkthrough.","<code>for i in 1 2 3 4 5 6; do curl -s https://moorings.harbourline.lab/debug/request | jq -r .answered_by; done</code>","Six requests, three copies: each one gets <strong>2</strong>."],learnHtml:"Round robin means: one after the other, like dealing cards. Count it yourself. A loop in the shell saves you from typing the same line six times.",answer:{v:"2"},titleHtml:"Send six requests in a row to <code>/debug/request</code>, and read <code>answered_by</code>. How many of the six went to <code>moorings-1</code>?"},{id:"weight",title:"The first copy has more memory. Give it `weight=2`, so that it gets half of the requests",type:"simulated_state",condition:"has(/etc/nginx/sites-available/moorings, /server\\s+127\\.0\\.0\\.1:8001\\s[^;]*weight=2/) && sinceTraceLike(turns, /moorings-1/) && reloaded(weight=2)",see:{t:"Sharing the work",id:"s-sharing-the-work"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake. No spaces around the <code>=</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /weight=2/)",html:"The line is there. Test it, reload nginx, and send some requests."},{k:"prog",name:"nginx"}],hints:["The word stands behind the address, before the semicolon.","<code>server 127.0.0.1:8001 weight=2;</code>, then test, reload, and run the loop again."],learnHtml:"Computers are not always equal. A strong one can take more. <code>weight=2</code> means: two turns, while the others get one. So the first copy gets two of four requests.",answer:{cmds:["sudo sed -i 's#server 127.0.0.1:8001;#server 127.0.0.1:8001 weight=2;#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","for i in 1 2 3 4; do curl -s https://moorings.harbourline.lab/debug/request | jq -r .answered_by; done"]},titleHtml:"The first copy has more memory. Give it <code>weight=2</code>, so that it gets half of the requests"},{id:"stop",title:"Stop `moorings-2`. Then ask for the start page several times. Do visitors notice anything?",type:"simulated_state",condition:"!appup(moorings-2) && triedLike(/8002 connection refused/)",see:{t:"When one copy fails",id:"s-when-one-copy-fails"},near:[{k:"if",cond:"!appup(moorings-2)",html:"It is off. Now send some requests, until it would have been its turn."},{k:"prog",name:"systemctl"}],hints:["<code>sudo systemctl stop moorings-2</code>","Then ask for the start page four or five times, and look at the status.","<code>for i in 1 2 3 4 5; do curl -s -o /dev/null -w &#39;%{http_code}\\n&#39; https://moorings.harbourline.lab/; done</code>"],learnHtml:"Now the test that counts. Switch off one of the three while visitors are coming. With one copy, this was a 502 for everybody.",answer:{cmds:["sudo systemctl stop moorings-2","for i in 1 2 3 4 5; do curl -s -o /dev/null -w '%{http_code}\\n' https://moorings.harbourline.lab/; done"]},titleHtml:"Stop <code>moorings-2</code>. Then ask for the start page several times. Do visitors notice anything?"},{id:"tries",title:"One of these requests has a mark in Wake. How many servers did nginx try for it, before a visitor got an answer?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"When one copy fails",id:"s-when-one-copy-fails"},near:[{k:"ans",v:"1",html:"One attempt failed. But then somebody else answered."},{k:"ans",v:"3",html:"How many lines with <code>try</code> are there? Add the one that worked."}],hints:["In Wake, choose <code>Only with errors</code>, and open the trace.","A line that begins with <code>try</code> is a failed attempt. After it comes the copy that answered.","nginx tried <strong>2</strong> servers: the dead one, then the next."],learnHtml:"All answers were 200. But one visitor waited a little longer than the others, and nginx learned something from it. Afterwards it left the dead copy out for ten seconds.",answer:{v:"2"},titleHtml:"One of these requests has a mark in Wake. How many servers did nginx try for it, before a visitor got an answer?"},{id:"signin",title:"Start `moorings-2` again. Now a customer complains. Sign in as `nora`, keep the cookie, and ask for `/account` four times",detail:"`curl -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' .../login`, then `-b jar.txt`",type:"simulated_state",condition:"appup(moorings-2) && rawLike(/ \\/account [\\s\\S]*moorings_sid=[\\s\\S]*=>\\nHTTP\\/\\S+ 302/) && rawLike(/ \\/account [\\s\\S]*moorings_sid=[\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",see:{t:"The lost session",id:"s-the-lost-session"},near:[{k:"if",cond:"!appup(moorings-2)",html:"First start <code>moorings-2</code> again."},{k:"cmd",re:"curl.*login",fl:"",html:"Look at the answer. 303 is good, then you have a cookie in <code>jar.txt</code>. 401 means: wrong name or password."},{k:"prog",name:"curl"}],hints:["Start the copy: <code>sudo systemctl start moorings-2</code>. Then sign in with <code>curl</code>, and save the cookie with <code>-c jar.txt</code>.","Then four times: <code>curl -s -o /dev/null -w &#39;%{http_code}\\n&#39; -b jar.txt https://moorings.harbourline.lab/account</code>","200 means signed in. 302 sends you back to the sign-in page. You need to see both."],learnHtml:"Three copies are fast, and now Nora writes: &quot;I sign in, I click, and I have to sign in again.&quot; On your own computer you would never have found this. It takes several copies and more than one click.",answer:{cmds:["sudo systemctl start moorings-2","curl -s -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' https://moorings.harbourline.lab/login","for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w '%{http_code}\\n' -b jar.txt https://moorings.harbourline.lab/account; done"]},titleHtml:"Start <code>moorings-2</code> again. Now a customer complains. Sign in as <code>nora</code>, keep the cookie, and ask for <code>/account</code> four times",detailHtml:"<code>curl -c jar.txt -d &#39;user=nora&amp;password=Kettle-Harbour-4&#39; .../login</code>, then <code>-b jar.txt</code>"},{id:"why",title:"Sometimes Nora is signed in, sometimes not. Which setting in `/etc/moorings/moorings.env` says where a session is kept?",type:"answer_submitted",prompt:"Name of the setting",accept:["SESSION_STORE","SESSION_STORE=memory"],see:{t:"The lost session",id:"s-the-lost-session"},near:[{k:"cmd",re:"^cat .*moorings\\.env",fl:"",html:"Only root may read the settings. Put <code>sudo</code> in front."},{k:"ans",v:"memory",html:"That is the value. What is the name of the setting?"}],hints:["<code>sudo cat /etc/moorings/moorings.env</code>","Look for the word session. The comment above it explains both values.","The setting is <strong>SESSION_STORE</strong>, and it says <code>memory</code>."],learnHtml:"The copy that let Nora in remembers her. The others do not know her. So the question is: where does Moorings keep its sessions? Its settings know the answer.",answer:{v:"SESSION_STORE"},titleHtml:"Sometimes Nora is signed in, sometimes not. Which setting in <code>/etc/moorings/moorings.env</code> says where a session is kept?"},{id:"sticky",title:"The quick cure: let nginx send the same visitor always to the same copy, with `ip_hash`",type:"simulated_state",condition:"reloaded(ip_hash)",see:{t:"The lost session",id:"s-the-lost-session"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake. The line belongs into the block <code>upstream</code>, and it needs a semicolon."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /ip_hash;/)",html:"The line is there. Reload nginx."},{k:"prog",name:"nginx"}],hints:["The line <code>ip_hash;</code> stands inside the <code>upstream</code> block.","<code>sudo sed -i &#39;s/^upstream moorings_app {/&amp;\\n    ip_hash;/&#39; /etc/nginx/sites-available/moorings</code>, then test and reload."],learnHtml:"If only one copy knows Nora, then always send her to this one. nginx calculates a number from her address, and the number chooses the copy. It takes one line, and it helps at once.",answer:{cmds:["sudo sed -i 's/^upstream moorings_app {/&\\n    ip_hash;/' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx"]},titleHtml:"The quick cure: let nginx send the same visitor always to the same copy, with <code>ip_hash</code>"},{id:"shared",title:"The good cure: all copies keep their sessions in the `database`. Change the setting, restart all three, and take `ip_hash` out again",type:"simulated_state",condition:"runs(SESSION_STORE == database) && !reloaded(ip_hash) && appup(moorings-1) && appup(moorings-2) && appup(moorings-3)",see:{t:"The lost session",id:"s-the-lost-session"},near:[{k:"if",cond:"runs(SESSION_STORE == database) && reloaded(ip_hash)",html:"The copies share their sessions now. Take <code>ip_hash;</code> out of the settings, and reload nginx."},{k:"if",cond:"has(/etc/moorings/moorings.env, /^SESSION_STORE=database/m) && !runs(SESSION_STORE == database)",html:"The file is right, but a program reads it only when it starts. Restart all three."},{k:"prog",name:"systemctl"}],hints:["In the settings: <code>SESSION_STORE=database</code>. Then restart all three copies.","<code>sudo sed -i &#39;s/^SESSION_STORE=.*/SESSION_STORE=database/&#39; /etc/moorings/moorings.env</code>, then <code>sudo systemctl restart moorings-1 moorings-2 moorings-3</code>","Then delete the line <code>ip_hash;</code>, and reload nginx."],learnHtml:"Sticky sessions hide the problem. If this one copy stops, Nora is out again. The clean way: no copy keeps anything for itself. Put the sessions where all can read them.",answer:{cmds:["sudo sed -i 's/^SESSION_STORE=.*/SESSION_STORE=database/' /etc/moorings/moorings.env","sudo systemctl restart moorings-1 moorings-2 moorings-3","sudo sed -i '/ip_hash;/d' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx"]},titleHtml:"The good cure: all copies keep their sessions in the <code>database</code>. Change the setting, restart all three, and take <code>ip_hash</code> out again"},{id:"proof",title:"Prove it: sign in again. `/account` must work on at least two different copies",type:"simulated_state",condition:"sinceaccounts(shared, 2)",see:{t:"The lost session",id:"s-the-lost-session"},near:[{k:"if",cond:"sinceRawLike(shared, / \\/account [\\s\\S]*=>\\nHTTP\\/\\S+ 302/)",html:"302 means: this cookie is not known. Sign in again first, the old sessions are gone."},{k:"prog",name:"curl"}],hints:["The same three commands as before: sign in with <code>-c jar.txt</code>, then ask for <code>/account</code> with <code>-b jar.txt</code>.","All answers must be 200, although different copies give them. Wake shows which ones."],learnHtml:"Never call something repaired before you have seen it work. The old cookie is worthless now, because the restart emptied the memory. So sign in again, then ask often enough.",answer:{cmds:["curl -s -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' https://moorings.harbourline.lab/login","for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w '%{http_code}\\n' -b jar.txt https://moorings.harbourline.lab/account; done"]},titleHtml:"Prove it: sign in again. <code>/account</code> must work on at least two different copies"}],flags:[],quiz:[{id:"q1",prompt:"Behind a reverse proxy, the log of an application shows 127.0.0.1 for every visitor. Why?",options:["All visitors use the same internet provider","It sees only the proxy","The visitors hide their address","The log is broken and has to be deleted"],correct:1,explanation:"The proxy opens its own connection. It has to write the address of the visitor into a header, or it is lost.",promptHtml:"Behind a reverse proxy, the log of an application shows 127.0.0.1 for every visitor. Why?",optionsHtml:["All visitors use the same internet provider","It sees only the proxy","The visitors hide their address","The log is broken and has to be deleted"],explHtml:"The proxy opens its own connection. It has to write the address of the visitor into a header, or it is lost."},{id:"q2",prompt:"One of three servers behind a load balancer fails. What does a visitor see in a good setup?",options:["An error page for a third of the requests","A page that asks for some patience","Nothing special","The question which server to use"],correct:2,explanation:"The balancer tries the next one, and leaves the bad one out for a while. The trace and the error log show it, the visitor does not.",promptHtml:"One of three servers behind a load balancer fails. What does a visitor see in a good setup?",optionsHtml:["An error page for a third of the requests","A page that asks for some patience","Nothing special","The question which server to use"],explHtml:"The balancer tries the next one, and leaves the bad one out for a while. The trace and the error log show it, the visitor does not."},{id:"q3",prompt:"Why is ip_hash not a real cure for lost sessions?",options:["A session dies with its server","Browsers do not support it","It sends the password to all servers","It works only with one server"],correct:0,explanation:"Everything that a visitor needs lives in one process. A shared store makes the copies equal, so each of them may stop at any time.",promptHtml:"Why is ip_hash not a real cure for lost sessions?",optionsHtml:["A session dies with its server","Browsers do not support it","It sends the password to all servers","It works only with one server"],explHtml:"Everything that a visitor needs lives in one process. A shared store makes the copies equal, so each of them may stop at any time."},{id:"q4",prompt:"What does stateless mean for an application?",options:["It has no users","It does not write a log","It never talks to a database or to another service","It keeps nothing for the next request"],correct:3,explanation:"The state is somewhere else: in a database or another shared store. Then every copy can answer every request.",promptHtml:"What does stateless mean for an application?",optionsHtml:["It has no users","It does not write a log","It never talks to a database or to another service","It keeps nothing for the next request"],explHtml:"The state is somewhere else: in a database or another shared store. Then every copy can answer every request."},{id:"q5",prompt:"May an application always believe the header X-Forwarded-For?",options:["No, because it always contains the address of the server","Yes, but only over https, where nobody can change a header on the way","Yes, it is a part of the standard for HTTP","Only if it can be reached only through its own proxy, and the proxy writes the header"],correct:3,explanation:"A visitor can send this header, too. You will use this in the lab about trust boundaries.",promptHtml:"May an application always believe the header X-Forwarded-For?",optionsHtml:["No, because it always contains the address of the server","Yes, but only over https, where nobody can change a header on the way","Yes, it is a part of the standard for HTTP","Only if it can be reached only through its own proxy, and the proxy writes the header"],explHtml:"A visitor can send this header, too. You will use this in the lab about trust boundaries."}],groups:[{title:"Who is asking?",checks:["seen","client","facts"]},{title:"Three copies",checks:["group","turns","weight"]},{title:"One falls out",checks:["stop","tries","signin","why"]},{title:"Two cures",checks:["sticky","shared","proof"]}],walk:`<ol>
<li><code>curl -s https://moorings.harbourline.lab/debug/request</code>. Read the part <code>headers</code>.</li>
<li>The line <code>client_address_in_the_log</code>.</li>
<li>Add the three <code>proxy_set_header</code> lines below <code>proxy_pass</code>. Test, reload, look again.</li>
<li>Write the <code>upstream</code> block at the top of the file. Change <code>proxy_pass</code> to its name. Then ask a few times.</li>
<li>A loop: <code>for i in 1 2 3 4 5 6; do curl -s https://moorings.harbourline.lab/debug/request | jq -r .answered_by; done</code></li>
<li>Write <code>weight=2</code> behind the first server. Reload, and run the loop again.</li>
<li><code>sudo systemctl stop moorings-2</code>, then the loop with the start page.</li>
<li>In Wake, open the trace with the red mark. Lines with <code>try</code> show each server.</li>
<li>Start the copy. Sign in with <code>-c jar.txt</code>, then ask with <code>-b jar.txt</code> and <code>-I</code>, several times.</li>
<li>Read the settings, with <code>sudo</code>.</li>
<li>Write <code>ip_hash;</code> as the first line of the upstream block. Reload. Test it if you like.</li>
<li>Change the setting, restart all three, take <code>ip_hash;</code> out, reload.</li>
<li>Sign in once more, then ask several times.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a reverse proxy changes in a request, and which facts it must pass on</li>
<li>How a load balancer shares requests among several copies of an application</li>
<li>What happens when one copy fails or is taken out for work</li>
<li>Why sessions get lost behind a load balancer, and two ways to cure it</li>
</ul>
<h2 id="s-reverse-and-forward">Reverse and forward</h2>
<p>A <strong>proxy</strong> stands in the middle and speaks for somebody else. For whom, that is the difference:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Stands in front of</th>
<th>Speaks for</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Forward proxy</td>
<td>the people</td>
<td>the client</td>
<td>the proxy of a company, through which all staff go out</td>
</tr>
<tr>
<td><strong>Reverse proxy</strong></td>
<td>the servers</td>
<td>the server</td>
<td>nginx in front of Moorings</td>
</tr>
</tbody></table></div>
<p>With a reverse proxy, the visitor does not know what is behind it. That is useful: you can move, split and double the servers without telling anybody. The proxy also has a good place for things that all servers need: encryption (this is called <strong>TLS termination</strong>), limits, compression, one common log.</p>
<h2 id="s-what-gets-lost-on-the-way">What gets lost on the way</h2>
<p>There are two connections now: visitor to nginx, and nginx to the application. The application only sees the second one. So it believes that nginx is the visitor. Three facts get lost, and nginx must write them into headers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Fact</th>
<th>Without help the application sees</th>
<th>The usual header</th>
</tr>
</thead>
<tbody><tr>
<td>Which name did the visitor type?</td>
<td><code>Host: 127.0.0.1:8001</code></td>
<td><code>Host</code></td>
</tr>
<tr>
<td>From which address did he come?</td>
<td><code>127.0.0.1</code></td>
<td><code>X-Forwarded-For</code></td>
</tr>
<tr>
<td>http or https?</td>
<td><code>http</code></td>
<td><code>X-Forwarded-Proto</code></td>
</tr>
</tbody></table></div>
<pre><code>        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
</code></pre>
<p>What goes wrong without them: links in mails lead to <code>127.0.0.1</code>. The log names the same address for all visitors, so you cannot find an attacker. An application that insists on https sends the visitor to https, sees http again, and sends him round and round (<em>too many redirects</em>).</p>
<p><code>$proxy_add_x_forwarded_for</code> adds the address of the visitor at the end of a list that may exist already. With several proxies in a row, the list grows: <code>client, proxy1, proxy2</code>. There is also an official header for all of this, <code>Forwarded</code> (RFC 7239). It is used less often.</p>
<p>The application must be told to believe these headers. In Moorings the setting is <code>TRUST_PROXY</code>. That is safe only when nobody can reach the application without the proxy.</p>
<h2 id="s-sharing-the-work">Sharing the work</h2>
<p>A <strong>load balancer</strong> is a reverse proxy with several servers behind it. In nginx, an <code>upstream</code> block names them. It stands outside of <code>server</code>:</p>
<pre><code>upstream moorings_app {
    server 127.0.0.1:8001;
    server 127.0.0.1:8002;
    server 127.0.0.1:8003;
}
</code></pre>
<p>Then <code>proxy_pass http://moorings_app;</code>. Real copies usually run on different computers. Then the failure of one computer hurts nobody.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Method</th>
<th>Line in <code>upstream</code></th>
<th>The next request goes to</th>
</tr>
</thead>
<tbody><tr>
<td>Round robin</td>
<td>(nothing, this is normal)</td>
<td>the next one in the row</td>
</tr>
<tr>
<td>Weighted</td>
<td><code>server ... weight=2;</code></td>
<td>the next one, but a strong server gets more turns</td>
</tr>
<tr>
<td>Least connections</td>
<td><code>least_conn;</code></td>
<td>the server with the fewest open requests</td>
</tr>
<tr>
<td>By address</td>
<td><code>ip_hash;</code></td>
<td>always the same one for the same visitor</td>
</tr>
</tbody></table></div>
<p>With one single visitor, <code>least_conn</code> looks exactly like round robin, because nobody else is waiting.</p>
<p>More copies are called <strong>horizontal scaling</strong>. A larger computer is called <strong>vertical scaling</strong>. The second is simpler, but it ends at the largest computer that you can buy, and that computer is still a single one.</p>
<h2 id="s-when-one-copy-fails">When one copy fails</h2>
<p>nginx learns from failures. If it cannot connect, it tries the next server, and the visitor waits a few milliseconds longer. After <code>max_fails</code> failures (normally 1) within <code>fail_timeout</code> (normally 10 seconds), it leaves this server out for 10 seconds, then tries it again. This is a <strong>passive</strong> health check: it needs a real request to notice the problem. Large load balancers also ask a special page of each server every few seconds. This is an <strong>active</strong> health check.</p>
<p>A request that may have been worked on already is a special case. If a <code>POST</code> runs into a timeout, nginx does not repeat it elsewhere. Otherwise a customer could book twice.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word behind <code>server</code></th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>down</code></td>
<td>out of service. Good for planned work</td>
</tr>
<tr>
<td><code>backup</code></td>
<td>used only when all others are gone. Not together with <code>ip_hash</code></td>
</tr>
<tr>
<td><code>weight=N</code></td>
<td>gets N turns</td>
</tr>
<tr>
<td><code>max_fails=N fail_timeout=Ns</code></td>
<td>when a server counts as dead, and for how long</td>
</tr>
</tbody></table></div>
<p>With this, you can update a portal in the middle of the day: take out one copy, update it, put it back, then the next. This is called a <strong>rolling update</strong>.</p>
<h2 id="s-the-lost-session">The lost session</h2>
<p>Somebody signs in. The application writes &quot;this cookie belongs to Nora&quot; into its <strong>memory</strong>. The next request goes to another copy, and this one has never heard of Nora. It asks her to sign in again.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Cure</th>
<th>How</th>
<th>Weak point</th>
</tr>
</thead>
<tbody><tr>
<td>Sticky sessions</td>
<td><code>ip_hash</code>, or a cookie of the load balancer</td>
<td>when this copy stops, its sessions are gone. All people behind one company address land on the same copy</td>
</tr>
<tr>
<td><strong>Shared store</strong></td>
<td>all copies keep sessions in one database or a fast store such as Redis</td>
<td>one more thing that has to run</td>
</tr>
<tr>
<td>Token</td>
<td>the client carries everything, signed (you know JWT)</td>
<td>hard to end before its time</td>
</tr>
</tbody></table></div>
<p>A copy that keeps nothing for the next request is called <strong>stateless</strong>. Stateless copies are all equal. You can start and stop them as you like. This is the most important rule for applications that shall grow.</p>
<p>In Moorings, a setting decides: <code>SESSION_STORE=memory</code> or <code>SESSION_STORE=database</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/" target="_blank" rel="noopener noreferrer">nginx: HTTP load balancing</a></li>
<li><a href="https://nginx.org/en/docs/http/ngx_http_upstream_module.html" target="_blank" rel="noopener noreferrer">nginx: the upstream module</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Forwarded-For" target="_blank" rel="noopener noreferrer">MDN: X-Forwarded-For</a></li>
<li><a href="https://12factor.net/processes" target="_blank" rel="noopener noreferrer">The Twelve-Factor App: Processes</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"05-caches-and-cdns",title:"Caches and CDNs",summary:"The fastest answer is one that nobody has to make again. Let nginx remember answers, use a CDN, see old data come out of a cache, and then close a hole that shows the account of one customer to everybody.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["cache","cdn","proxy_cache","purge","cache-control","privacy"],objectives:["Set up a cache in nginx","Read from the headers whether an answer came from a cache","Empty a cache","Keep private pages out of shared caches"],standards:{rfc:["RFC 9111"],cwe:["CWE-524","CWE-525"],owasp:["A05:2021"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","wake","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Martin: we have a CDN now",body:"Customers in other countries use www.moorings.example from today. That is a CDN, it stands in front of web01 and keeps copies. I also changed ACCOUNT_CACHE, so that the account page is fast, too. Can you add a cache on web01 for the API? The sudo password is shellschool.",icon:"tide"},arch:{cdn:!0,env:{ACCOUNT_CACHE:"public, max-age=600"}}},checks:[{id:"age",title:"The application says how long its answers may be kept. For how many seconds may the list `https://moorings.harbourline.lab/api/v1/ports` be stored?",type:"answer_submitted",prompt:"Seconds",accept:["3600","max-age=3600","3600 seconds"],see:{t:"Hit and miss",id:"s-hit-and-miss"},near:[{k:"ans",v:"60",html:"Seconds, not minutes. Copy the number."},{k:"prog",name:"curl"}],hints:["<code>curl -I https://moorings.harbourline.lab/api/v1/ports</code>","Look at the line <code>cache-control</code>. The number behind <code>max-age=</code> counts seconds.","It is <strong>3600</strong> seconds, one hour."],learnHtml:"The application knows best how fast its data gets old. Ports do not move, so their list may be kept for a long time. It says so in a header, and every cache on the way reads it.",answer:{v:"3600"},titleHtml:"The application says how long its answers may be kept. For how many seconds may the list <code>https://moorings.harbourline.lab/api/v1/ports</code> be stored?"},{id:"zone",title:"Set up a cache in nginx for everything under `/api/v1/`. Show its state in a header `X-Cache-Status`",detail:"`proxy_cache_path`, `proxy_cache`, see the lesson. The first answer says `MISS`",type:"simulated_state",condition:"rawLike(/ \\/api\\/v1\\/[\\s\\S]*=>\\n[\\s\\S]*\\nx-cache-status: MISS/i)",see:{t:"A cache in nginx",id:"s-a-cache-in-nginx"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake, and it names the line. The name behind <code>keys_zone=</code> and behind <code>proxy_cache</code> must be the same."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /proxy_cache\\s+\\w+;/) && !has(/etc/nginx/sites-available/moorings, /X-Cache-Status/)",html:"The cache is there, but you cannot see it. Add the line <code>add_header X-Cache-Status $upstream_cache_status;</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /proxy_cache\\s+\\w+;/)",html:"Test, reload nginx, and ask for something under <code>/api/v1/</code>."},{k:"prog",name:"nginx"}],hints:["The lesson has both parts. The line with <code>proxy_cache_path</code> belongs to the top of the file, the <code>location /api/v1/</code> into the server block for port 443.","<code>sudo nano /etc/nginx/sites-available/moorings</code>, then <code>sudo nginx -t</code> and <code>sudo systemctl reload nginx</code>.","Then <code>curl -I https://moorings.harbourline.lab/api/v1/ports</code>. There must be a line <code>x-cache-status</code>."],learnHtml:"Everybody may keep the list, but nobody does it yet. Set up a cache on web01. It needs a place for the copies, and a rule that says for which addresses it is used.",answer:{cmds:["sudo sed -i '1a proxy_cache_path /var/cache/nginx/moorings levels=1:2 keys_zone=moorings:10m max_size=200m inactive=60m;\\n' /etc/nginx/sites-available/moorings","sudo sed -i 's#^    \\# everything else: the application#    location /api/v1/ {\\n        proxy_pass http://moorings_app;\\n        proxy_set_header Host $host;\\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\\n        proxy_set_header X-Forwarded-Proto $scheme;\\n        proxy_cache moorings;\\n        proxy_cache_valid 200 30s;\\n        add_header X-Cache-Status $upstream_cache_status;\\n    }\\n\\n&#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","curl -I https://moorings.harbourline.lab/api/v1/ports"]},titleHtml:"Set up a cache in nginx for everything under <code>/api/v1/</code>. Show its state in a header <code>X-Cache-Status</code>",detailHtml:"<code>proxy_cache_path</code>, <code>proxy_cache</code>, see the lesson. The first answer says <code>MISS</code>"},{id:"hit",title:"Ask for `/api/v1/ports` until the answer comes from the cache",type:"simulated_state",condition:"traceLike(/\\/api\\/v1\\/ports 200 HIT/)",see:{t:"Hit and miss",id:"s-hit-and-miss"},near:[{k:"prog",name:"curl"}],hints:["Ask for the same address again.","<code>curl -I https://moorings.harbourline.lab/api/v1/ports</code>, and look for <code>HIT</code>."],learnHtml:"The first visitor pays the price: his request goes all the way to the database. The second one gets the copy.",answer:{cmds:["curl -I https://moorings.harbourline.lab/api/v1/ports","curl -I https://moorings.harbourline.lab/api/v1/ports"]},titleHtml:"Ask for <code>/api/v1/ports</code> until the answer comes from the cache"},{id:"spared",title:"Open the trace of this answer in Wake. How many services had to work for it?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"Hit and miss",id:"s-hit-and-miss"},near:[{k:"ans",v:"3",html:"That was the first request, the MISS. Open the newest trace."}],hints:["Open the newest trace of <code>/api/v1/ports</code> in Wake.","It has one single line. The tag <code>cache</code> says HIT.","<strong>1</strong> service: only nginx. The application and the database never heard of this request."],learnHtml:"A trace shows what a cache is worth. Compare the two traces of the ports: the first one, and the one from the cache.",answer:{v:"1"},titleHtml:"Open the trace of this answer in Wake. How many services had to work for it?"},{id:"key",title:"The copies lie below `/var/cache/nginx`. Each file contains a line `KEY:`. How does the key of the ports end, from `/api` on?",type:"answer_submitted",prompt:"End of the key",accept:["/api/v1/ports","/\\/api\\/v1\\/ports$/"],see:{t:"The key",id:"s-the-key"},near:[{k:"cmd",re:"^(grep|ls|find|cat)\\b.*cache",fl:"",html:"This folder needs <code>sudo</code>."}],hints:["The folder belongs to <code>www-data</code>, so you need <code>sudo</code>.","<code>sudo grep -ra &#39;^KEY&#39; /var/cache/nginx</code>","The end of the key is <strong>/api/v1/ports</strong>. In front of it stand <code>http://</code> and the name of the upstream group."],learnHtml:"Where are the copies, and how does nginx find the right one? Each file carries its key inside. The name of the file is a checksum of this key.",answer:{v:"/api/v1/ports"},titleHtml:"The copies lie below <code>/var/cache/nginx</code>. Each file contains a line <code>KEY:</code>. How does the key of the ports end, from <code>/api</code> on?"},{id:"old",title:"In the database, change the name of the port `FRLEH` to `Port of Le Havre`. Then ask the API again. See that it still gives the old name",type:"simulated_state",condition:`sql(SELECT name = 'Port of Le Havre' FROM ports WHERE code = 'FRLEH') && sinceRawLike(key, / \\/api\\/v1\\/ports [\\s\\S]*=>\\n[\\s\\S]*x-cache-status: HIT[\\s\\S]*"Le Havre"/i)`,see:{t:"Old data",id:"s-old-data"},near:[{k:"if",cond:"sql(SELECT name = 'Port of Le Havre' FROM ports WHERE code = 'FRLEH')",html:"The database has the new name. Now ask the API with <code>curl -i https://moorings.harbourline.lab/api/v1/ports</code>."},{k:"if",cond:"sql(SELECT count(*) > 1 FROM ports WHERE name = 'Port of Le Havre')",html:"All ports have this name now! The <code>WHERE</code> was missing. Press Reset."},{k:"prog",name:"psql"}],hints:["First the change: <code>psql harbour -c &quot;UPDATE ports SET name = &#39;Port of Le Havre&#39; WHERE code = &#39;FRLEH&#39;&quot;</code>","Then ask for the ports with <code>curl -i</code>, and look for FRLEH. If it says MISS, the copy was too old. Then you see the new name already."],learnHtml:"Somebody corrects a name in the database. Which name do the customers see? You know the answer already from the page that was built into a file.",answer:{cmds:[`psql harbour -c "UPDATE ports SET name = 'Port of Le Havre' WHERE code = 'FRLEH'"`,"curl -i https://moorings.harbourline.lab/api/v1/ports"]},titleHtml:"In the database, change the name of the port <code>FRLEH</code> to <code>Port of Le Havre</code>. Then ask the API again. See that it still gives the old name"},{id:"empty",title:"Empty the cache of nginx, and get the new name",type:"simulated_state",condition:"rawLike(/ \\/api\\/v1\\/ports [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*x-cache-status: MISS[\\s\\S]*Port of Le Havre/i)",see:{t:"Old data",id:"s-old-data"},near:[{k:"cmd",re:"systemctl re(load|start) nginx",fl:"",html:"A reload keeps the copies. They are files. Delete them."},{k:"cmd",re:"find.*delete|rm ",fl:"",html:"Good. Now ask for <code>/api/v1/ports</code> again."}],hints:["Delete the files, not the folders.","<code>sudo find /var/cache/nginx -type f -delete</code>, then ask again."],learnHtml:"One hour is a long time for a customer who is waiting. After an important change you empty the cache. The free nginx has no command for this, but it notices when its files are gone.",answer:{cmds:["sudo find /var/cache/nginx -type f -delete","curl -i https://moorings.harbourline.lab/api/v1/ports"]},titleHtml:"Empty the cache of nginx, and get the new name"},{id:"edge",title:"Now the CDN: `https://www.moorings.example/static/app.css`. Which name does the CDN give itself in the header `Via`?",type:"answer_submitted",prompt:"Name",accept:["edge-london","1.1 edge-london"],see:{t:"The CDN",id:"s-the-cdn"},near:[{k:"ans",v:"1.1",html:"That is the version of HTTP. The name comes after it."},{k:"prog",name:"curl"}],hints:["<code>curl -I https://www.moorings.example/static/app.css</code>","Look at the line <code>via</code>.","It calls itself <strong>edge-london</strong>."],learnHtml:"The name <code>www.moorings.example</code> does not lead to web01. It leads to a CDN, and the CDN asks web01 only when it has to. You see it in the headers.",answer:{v:"edge-london"},titleHtml:"Now the CDN: <code>https://www.moorings.example/static/app.css</code>. Which name does the CDN give itself in the header <code>Via</code>?"},{id:"near",title:"Get this file from the copy of the CDN, without a question to web01",type:"simulated_state",condition:"rawLike(/ \\/static\\/app\\.css [\\s\\S]*=>\\n[\\s\\S]*x-cache: HIT/i)",see:{t:"The CDN",id:"s-the-cdn"},near:[{k:"prog",name:"curl"}],hints:["Ask for the same file again.","<code>curl -I https://www.moorings.example/static/app.css</code> must say <code>x-cache: HIT</code>."],learnHtml:"A visitor in London gets the style sheet from London. web01 does not even notice. For files that never change, this is perfect.",answer:{cmds:["curl -I https://www.moorings.example/static/app.css","curl -I https://www.moorings.example/static/app.css"]},titleHtml:"Get this file from the copy of the CDN, without a question to web01"},{id:"leak",title:"Sign in as `nora` through the CDN, and open `/account` there. Then ask for the same address **without any cookie**",detail:"Password `Kettle-Harbour-4`. Is this what a stranger should see?",type:"simulated_state",condition:"rawLike(/^GET \\/account (?:(?!\\n=>|moorings_sid)[\\s\\S])*\\n=>\\nHTTP\\/\\S+ 200[\\s\\S]*Hello Nora Webb/)",see:{t:"When a cache gives away secrets",id:"s-when-a-cache-gives-away-secrets"},near:[{k:"cmd",re:"curl.*moorings\\.harbourline\\.lab\\/(account|login)",fl:"",html:"This goes straight to web01. Use the address of the CDN: <code>www.moorings.example</code>."},{k:"cmd",re:"curl.*-b.*account",fl:"",html:"This is Nora with her cookie. Now ask once more without <code>-b jar.txt</code>."},{k:"prog",name:"curl"}],hints:["Sign in: <code>curl -s -c jar.txt -d &#39;user=nora&amp;password=Kettle-Harbour-4&#39; https://www.moorings.example/login</code>","Open the page: <code>curl -s -b jar.txt https://www.moorings.example/account</code>","Now without the cookie: <code>curl -s https://www.moorings.example/account</code>. You read the bookings and bills of Nora."],learnHtml:"Martin wanted the account page to be faster, too. Test it as a customer, and then as a stranger who has never signed in. This is a test that you should do for every site with a CDN.",answer:{cmds:["curl -s -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' https://www.moorings.example/login","curl -s -b jar.txt https://www.moorings.example/account","curl -s https://www.moorings.example/account"]},titleHtml:"Sign in as <code>nora</code> through the CDN, and open <code>/account</code> there. Then ask for the same address <strong>without any cookie</strong>",detailHtml:"Password <code>Kettle-Harbour-4</code>. Is this what a stranger should see?"},{id:"word",title:"One word in the `Cache-Control` of this page allows every cache on the way to keep it for everybody. Which one?",type:"answer_submitted",prompt:"Word",accept:["public"],see:{t:"When a cache gives away secrets",id:"s-when-a-cache-gives-away-secrets"},near:[{k:"ans",v:"max-age=600",html:"That is the time. Which word says who may keep it?"},{k:"ans",v:"private",html:"This one would be right. What does the page say now?"}],hints:["<code>curl -sI https://www.moorings.example/account</code>, and read <code>cache-control</code>.","Two parts: one word, and a time. The time alone would not be so bad.","The word is <strong>public</strong>."],learnHtml:"The CDN did nothing wrong. It asked, and the header said: you may keep this, for everybody. The word sounds harmless, and it stands in many examples on the internet.",answer:{v:"public"},titleHtml:"One word in the <code>Cache-Control</code> of this page allows every cache on the way to keep it for everybody. Which one?"},{id:"fix",title:"Set `ACCOUNT_CACHE` in `/etc/moorings/moorings.env` so that nobody stores this page, and restart the application",type:"simulated_state",condition:"runs(ACCOUNT_CACHE ~ no-store)",see:{t:"When a cache gives away secrets",id:"s-when-a-cache-gives-away-secrets"},near:[{k:"if",cond:"has(/etc/moorings/moorings.env, /^ACCOUNT_CACHE=.*no-store/m)",html:"The file is right. Now restart the application."},{k:"if",cond:"has(/etc/moorings/moorings.env, /^ACCOUNT_CACHE=private(?!.*no-store)/m)",html:"<code>private</code> keeps it out of the CDN. For a page with bills, write <code>private, no-store</code>: then the browser keeps nothing either."},{k:"prog",name:"systemctl"}],hints:["<code>sudo nano /etc/moorings/moorings.env</code>, line <code>ACCOUNT_CACHE</code>.","<code>ACCOUNT_CACHE=private, no-store</code>, then <code>sudo systemctl restart moorings</code>"],learnHtml:"The page belongs to one person, so no shared cache may keep it. With bills on it, not even the browser should. The value stands in the settings of Moorings.",answer:{cmds:["sudo sed -i 's/^ACCOUNT_CACHE=.*/ACCOUNT_CACHE=private, no-store/' /etc/moorings/moorings.env","sudo systemctl restart moorings"]},titleHtml:"Set <code>ACCOUNT_CACHE</code> in <code>/etc/moorings/moorings.env</code> so that nobody stores this page, and restart the application"},{id:"purge",title:"The old copy is still in the CDN! Delete it, and prove that a stranger gets nothing any more",detail:"The CDN knows the method `PURGE`",type:"simulated_state",condition:"sinceRawLike(fix, /^PURGE \\/account [\\s\\S]*=>\\nHTTP\\/\\S+ 200/) && sinceRawLike(fix, /^(GET|HEAD) \\/account (?:(?!\\n=>|moorings_sid)[\\s\\S])*\\n=>\\nHTTP\\/\\S+ 302/)",see:{t:"Old data",id:"s-old-data"},near:[{k:"if",cond:"sinceRawLike(fix, /^PURGE \\/account/)",html:"Purged. Now ask for <code>/account</code> without a cookie, and see that a stranger is sent to the sign-in page."},{k:"prog",name:"curl"}],hints:["First ask again without a cookie. Still there?","<code>curl -X PURGE https://www.moorings.example/account</code> deletes the copy.","Then ask without a cookie again: 302, to the sign-in page."],learnHtml:"The program is right now, and the stranger still reads the page of Nora. The copy in the CDN lives for ten minutes. In real life it could be a day. Whoever repairs such a hole has to do both.",answer:{cmds:["curl -X PURGE https://www.moorings.example/account","curl -sI https://www.moorings.example/account"]},titleHtml:"The old copy is still in the CDN! Delete it, and prove that a stranger gets nothing any more",detailHtml:"The CDN knows the method <code>PURGE</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is the main idea of a CDN?",options:["It makes the pages for the application","It protects the database from wrong queries","It gives each visitor a server of his own","It keeps copies near to the visitors"],correct:3,explanation:"A short way is a fast way. As a side effect, the origin has less to do, and a flood of requests ends at the CDN.",promptHtml:"What is the main idea of a CDN?",optionsHtml:["It makes the pages for the application","It protects the database from wrong queries","It gives each visitor a server of his own","It keeps copies near to the visitors"],explHtml:"A short way is a fast way. As a side effect, the origin has less to do, and a flood of requests ends at the CDN."},{id:"q2",prompt:"An answer says `Cache-Control: private, max-age=300`. Who may store it?",options:["Nobody","Only the CDN","The CDN and the browser","The browser of this visitor"],correct:3,explanation:"private keeps it out of all shared caches. no-store forbids it to everybody, the browser too.",promptHtml:"An answer says <code>Cache-Control: private, max-age=300</code>. Who may store it?",optionsHtml:["Nobody","Only the CDN","The CDN and the browser","The browser of this visitor"],explHtml:"private keeps it out of all shared caches. no-store forbids it to everybody, the browser too."},{id:"q3",prompt:"You repaired the program, but visitors still see the wrong page. What did you forget?",options:["To tell the search engines","To restart the database","To change the certificate, because it belongs to the old page","To delete the stored copies"],correct:3,explanation:"A cache does not know that the original has changed. It gives out its copy until the time is over, or until you delete it.",promptHtml:"You repaired the program, but visitors still see the wrong page. What did you forget?",optionsHtml:["To tell the search engines","To restart the database","To change the certificate, because it belongs to the old page","To delete the stored copies"],explHtml:"A cache does not know that the original has changed. It gives out its copy until the time is over, or until you delete it."},{id:"q4",prompt:"What is the key of a cache for?",options:["Same key, same copy","It says how long a copy may be kept","It encrypts the copies on the disk","Only visitors with the key may use the cache"],correct:0,explanation:"Usually it is made of scheme, name and path. If something important is missing in it, such as the language, visitors get the copy of somebody else.",promptHtml:"What is the key of a cache for?",optionsHtml:["Same key, same copy","It says how long a copy may be kept","It encrypts the copies on the disk","Only visitors with the key may use the cache"],explHtml:"Usually it is made of scheme, name and path. If something important is missing in it, such as the language, visitors get the copy of somebody else."},{id:"q5",prompt:"Which page belongs in a shared cache?",options:["The form to change a password","The cart of a customer","The page after the sign-in, because it is asked for so often","The list of all ports"],correct:3,explanation:"It is the same for everybody, and it changes seldom. All the others contain something that belongs to one person.",promptHtml:"Which page belongs in a shared cache?",optionsHtml:["The form to change a password","The cart of a customer","The page after the sign-in, because it is asked for so often","The list of all ports"],explHtml:"It is the same for everybody, and it changes seldom. All the others contain something that belongs to one person."}],groups:[{title:"A memory for nginx",checks:["age","zone","hit","spared","key"]},{title:"When the copy is old",checks:["old","empty"]},{title:"Copies all over the world",checks:["edge","near"]},{title:"The wrong page in the cache",checks:["leak","word","fix","purge"]}],walk:`<ol>
<li><code>curl -I</code> shows <code>Cache-Control</code>.</li>
<li>Write the two parts from this lesson into <code>/etc/nginx/sites-available/moorings</code>. Test, reload, ask.</li>
<li>Ask for the ports twice.</li>
<li>In Wake, the line says <code>nginx (1)</code>. The tag is <code>cache</code>.</li>
<li><code>sudo grep -ra &#39;^KEY&#39; /var/cache/nginx</code></li>
<li><code>UPDATE ports SET name = &#39;Port of Le Havre&#39; WHERE code = &#39;FRLEH&#39;;</code></li>
<li>Delete the files, then ask again.</li>
<li><code>curl -I https://www.moorings.example/static/app.css</code></li>
<li>The same once more.</li>
<li>Sign in at <code>https://www.moorings.example/login</code> with <code>curl -c jar.txt -d ...</code>. Then <code>/account</code> with <code>-b jar.txt</code>, then without.</li>
<li><code>curl -I</code> the page, or read the settings.</li>
<li><code>private, no-store</code>, then restart the application.</li>
<li><code>curl -X PURGE https://www.moorings.example/account</code>, then ask without a cookie.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Where copies of an answer can be kept, and who decides about it</li>
<li>How to set up a cache in nginx, and how to read <code>HIT</code> and <code>MISS</code></li>
<li>Why caches give out old data, and how to empty them</li>
<li>How a cache can show private pages to strangers, and how to prevent it</li>
</ul>
<h2 id="s-the-same-work-again-and-again">The same work, again and again</h2>
<p>A thousand visitors ask for the list of ports. A thousand times the application asks the database, and a thousand times the same list comes out. A <strong>cache</strong> keeps the answer and gives it out again. You know the cache of the browser from the module about HTTP. There are more of them on the way:</p>
<pre><code>browser --&gt; CDN --&gt; nginx --&gt; application --&gt; database
 [copy]    [copy]   [copy]      [copy]         [copy]
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Cache</th>
<th>Copies for</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td>Browser</td>
<td>one person</td>
<td>files of this site</td>
</tr>
<tr>
<td><strong>CDN</strong></td>
<td>everybody in a region</td>
<td>files, public pages</td>
</tr>
<tr>
<td>Reverse proxy (nginx)</td>
<td>everybody</td>
<td>public answers of the application</td>
</tr>
<tr>
<td>Application (often Redis or Memcached)</td>
<td>everybody</td>
<td>results of slow calculations</td>
</tr>
<tr>
<td>Database</td>
<td>everybody</td>
<td>rows that are read often</td>
</tr>
</tbody></table></div>
<p>A cache for one person is called <strong>private</strong>. A cache for many people is called <strong>shared</strong>. This difference is the most important one in this lab.</p>
<h2 id="s-hit-and-miss">Hit and miss</h2>
<ul>
<li><strong>MISS</strong>: no copy. The question goes on to the application, and the answer is stored.</li>
<li><strong>HIT</strong>: there is a copy, and it is still fresh. Nobody else is asked.</li>
<li><strong>EXPIRED</strong>: there was a copy, but its time is over. The application is asked again.</li>
<li><strong>BYPASS</strong>: a rule says: do not use the copy this time.</li>
</ul>
<p>The time is called <strong>TTL</strong> (time to live). The application sets it with the header <code>Cache-Control</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Value</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>public, max-age=3600</code></td>
<td>every cache may keep it for one hour</td>
</tr>
<tr>
<td><code>private, max-age=300</code></td>
<td>only the browser of this visitor, for five minutes</td>
</tr>
<tr>
<td><code>no-cache</code></td>
<td>keep it, but ask each time whether it is still right</td>
</tr>
<tr>
<td><code>no-store</code></td>
<td>nobody may keep it at all</td>
</tr>
<tr>
<td><code>s-maxage=60</code></td>
<td>another time for shared caches</td>
</tr>
</tbody></table></div>
<h2 id="s-a-cache-in-nginx">A cache in nginx</h2>
<p>Two parts are needed. First a place for the copies. This line stands outside of <code>server</code>, at the top of the file:</p>
<pre><code>proxy_cache_path /var/cache/nginx/moorings levels=1:2 keys_zone=moorings:10m max_size=200m inactive=60m;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>the path</td>
<td>the folder for the copies</td>
</tr>
<tr>
<td><code>levels=1:2</code></td>
<td>two levels of subfolders, because one folder with a million files is slow</td>
</tr>
<tr>
<td><code>keys_zone=moorings:10m</code></td>
<td>the name of this cache, and 10 MB of memory for its list</td>
</tr>
<tr>
<td><code>max_size</code>, <code>inactive</code></td>
<td>when old copies are thrown away</td>
</tr>
</tbody></table></div>
<p>Then the rule where to use it:</p>
<pre><code>    location /api/v1/ {
        proxy_pass http://moorings_app;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache moorings;
        proxy_cache_valid 200 30s;
        add_header X-Cache-Status $upstream_cache_status;
    }
</code></pre>
<p><code>proxy_cache_valid</code> counts only if the application says nothing about the time. If it sends <code>Cache-Control</code>, this wins. nginx never stores answers with <code>private</code>, <code>no-cache</code>, <code>no-store</code> or a <code>Set-Cookie</code>.</p>
<p>The header <code>X-Cache-Status</code> is an own invention, but a usual one. It lets you see from outside what happened.</p>
<h2 id="s-the-key">The key</h2>
<p>How does the cache know that two requests want the same thing? It makes a <strong>key</strong> out of the request. Without other orders, nginx makes it from the target of <code>proxy_pass</code> and the address with its parameters, for example <code>http://moorings_app/api/v1/ports</code>. With <code>proxy_cache_key</code> you choose it yourself, for example <code>$scheme$proxy_host$request_uri</code>. The same key gives the same copy.</p>
<p>Everything that changes the answer must be part of the key. If a page exists in two languages and the language is not in the key, visitors get the language of whoever came first. The header <code>Vary</code> names request headers that belong to the key.</p>
<p>nginx stores each copy in a file. Its name is a checksum of the key (MD5), and the key itself stands in the first lines of the file. <code>sudo grep -ra &#39;^KEY&#39; /var/cache/nginx</code> lists all of them.</p>
<h2 id="s-old-data">Old data</h2>
<p>A copy does not notice that the original has changed. There are three ways to live with that:</p>
<ol>
<li><strong>Short times.</strong> Ten seconds of cache already keep most of the work away from a busy application.</li>
<li><strong>Emptying.</strong> After a change, you delete the copy. This is called a <strong>purge</strong>. A CDN has a button or a request for it, often with the method <code>PURGE</code>. In the free nginx you delete the files: <code>sudo find /var/cache/nginx -type f -delete</code>.</li>
<li><strong>New names.</strong> <code>app.css?v=8</code> or <code>app.3f9a.css</code>. A new name is a new key, so nobody gets the old file. Most sites do this for style sheets and scripts, and then keep them for a year.</li>
</ol>
<h2 id="s-the-cdn">The CDN</h2>
<p>A <strong>CDN</strong> (content delivery network) is a company with servers in many cities. The name of your site leads to the nearest one. It has copies of your files, and asks your server only when it has none. Your own server is then called the <strong>origin</strong>.</p>
<pre><code>$ curl -I https://www.moorings.example/static/app.css
via: 1.1 edge-london
age: 41
x-cache: HIT
</code></pre>
<p><code>Age</code> says how many seconds old the copy is. <code>Via</code> names the proxies on the way. A CDN also takes the first blow when somebody floods the site with requests. But it can only protect an origin that cannot be reached directly by everybody.</p>
<p>It also reads everything: the encryption ends at the CDN. You must trust this company.</p>
<h2 id="s-when-a-cache-gives-away-secrets">When a cache gives away secrets</h2>
<p>The page &quot;My account&quot; shows the bookings of Nora. If a shared cache keeps it under the key <code>/account</code>, the next visitor gets the bookings of Nora. This has happened to large companies, mostly after a small change of settings on a busy day. On 25 December 2015, for about an hour and a half, customers of the game shop Steam saw account pages of other people. The company explained that a wrong setting for its caches was the reason, made in a hurry because of an attack.</p>
<p>Rules that prevent it:</p>
<ul>
<li>Pages for one person get <code>Cache-Control: private, no-store</code>.</li>
<li><code>public</code> is a permission for the whole world. Write it only for things that you would print on a poster.</li>
<li>After a mistake, repair the setting <strong>and</strong> delete the copies.</li>
<li>Test it: sign in, open the page, then ask for the same address without a cookie.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.nginx.com/nginx/admin-guide/content-cache/content-caching/" target="_blank" rel="noopener noreferrer">nginx: Content caching</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9111" target="_blank" rel="noopener noreferrer">RFC 9111: HTTP caching</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control" target="_blank" rel="noopener noreferrer">MDN: Cache-Control</a></li>
<li><a href="https://store.steampowered.com/news/19852/" target="_blank" rel="noopener noreferrer">Valve: Update on Christmas issues</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"06-rest-and-json",title:"REST APIs and JSON",summary:"A page is made for people, an API for programs. Find your way through an API that you have never seen, read JSON, turn pages, filter, and cut out exactly the values that you need.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["api","rest","json","jq","curl","pagination"],objectives:["Explain what an API and a resource are","Read JSON and its types","Use filters and pages of a list","Read the errors of an API"],standards:{rfc:["RFC 8259","RFC 9110","RFC 9457"],owasp:["API9:2023"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","tide","wake","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Tyler: a list, please",body:"I need the sailings with a lot of free space, but not as a page. My program reads files. Paige says that Moorings has an API at https://moorings.harbourline.lab/api/v1. There is no manual. Can you find out how it works?",icon:"terminal"},arch:{}},checks:[{id:"start",title:"Good APIs explain themselves. Ask for `https://moorings.harbourline.lab/api/v1`. At which path are the sailings?",type:"answer_submitted",prompt:"Path",accept:["/api/v1/sailings","https://moorings.harbourline.lab/api/v1/sailings"],see:{t:"How to explore an unknown API",id:"s-how-to-explore-an-unknown-api"},near:[{k:"prog",name:"curl"}],hints:["<code>curl https://moorings.harbourline.lab/api/v1</code>","You get a small list of links.","The sailings are at <strong>/api/v1/sailings</strong>."],learnHtml:"You have an address and no manual. That is a normal day for a tester, and for a programmer, too. Begin at the root, and see whether the API tells you something about itself.",answer:{v:"/api/v1/sailings"},titleHtml:"Good APIs explain themselves. Ask for <code>https://moorings.harbourline.lab/api/v1</code>. At which path are the sailings?"},{id:"type",title:"Which `Content-Type` do the answers of this API have?",type:"answer_submitted",prompt:"Content-Type",accept:["application/json","/^(content-type: ?)?application\\/json.*/"],see:{t:"A door for programs",id:"s-a-door-for-programs"},near:[{k:"ans",v:"text/html",html:"That is a page for people. Ask for the address with <code>/api/v1/</code> in it."},{k:"ans",v:"json",html:"Write the complete value, with the part in front of the slash."}],hints:["Ask for the headers only: <code>curl -I https://moorings.harbourline.lab/api/v1/sailings</code>","It is <strong>application/json</strong>."],learnHtml:"How does a program know that this is data and not a page? The header tells it. You know this header from the module about HTTP.",answer:{v:"application/json"},titleHtml:"Which <code>Content-Type</code> do the answers of this API have?"},{id:"total",title:"Ask for the sailings. How many are there **in total**?",type:"answer_submitted",prompt:"Number",accept:["24"],see:{t:"Lists, pages, filters",id:"s-lists-pages-filters"},near:[{k:"ans",v:"10",html:"That is how many you got. How many does the field <code>total</code> name?"}],hints:["<code>curl -s https://moorings.harbourline.lab/api/v1/sailings</code>, and look at the end.","Or only this field: <code>curl -s https://moorings.harbourline.lab/api/v1/sailings | jq .total</code>","There are <strong>24</strong>."],learnHtml:"The answer is an object with several fields. One of them contains the list. Another one says how many sailings there are.",answer:{v:"24"},titleHtml:"Ask for the sailings. How many are there <strong>in total</strong>?"},{id:"page",title:"But how many did you get in this one answer? Let `jq` count them",type:"answer_submitted",prompt:"Number",accept:["10"],see:{t:"Cutting out values with jq",id:"s-cutting-out-values-with-jq"},near:[{k:"ans",v:"24",html:"That is <code>total</code>. How many stand in <code>data</code>?"},{k:"cmd",re:"jq .*\\.length",fl:"",html:"<code>length</code> is a step of its own: <code>&#39;.data | length&#39;</code>."}],hints:["In <code>jq</code>, <code>length</code> gives the number of entries of a list.","<code>curl -s https://moorings.harbourline.lab/api/v1/sailings | jq &#39;.data | length&#39;</code>","You got <strong>10</strong>. The others are on the next pages."],learnHtml:"Counting by hand is dangerous when you are tired. <code>jq</code> can count. The entries are in the field <code>data</code>.",answer:{v:"10"},titleHtml:"But how many did you get in this one answer? Let <code>jq</code> count them"},{id:"next",title:"The field `next` leads to the following page. Follow it to the **third** page",type:"simulated_state",condition:"sentLike(/^\\S+ (GET|HEAD) .*\\/api\\/v1\\/sailings\\?.*offset=20.* 200/)",see:{t:"Lists, pages, filters",id:"s-lists-pages-filters"},near:[{k:"cmd",re:`curl [^'"]*\\?[^'"]*&`,fl:"",html:"Put the address into quotes. For the shell, <code>&amp;</code> has a meaning of its own."},{k:"if",cond:"sentLike(/sailings\\?.*offset=10.* 200/)",html:"This is the second page. Its field <code>next</code> leads to the third."},{k:"prog",name:"curl"}],hints:["Look at the field <code>next</code>. Put the name of the server in front of it.","The second page: <code>curl -s &#39;https://moorings.harbourline.lab/api/v1/sailings?limit=10&amp;offset=10&#39;</code>","For the third page, <code>offset</code> is 20."],learnHtml:"Many programs have worked with ten entries for years, because nobody noticed that there is a second page. This API gives you the address of the next one.",answer:{cmds:["curl -s 'https://moorings.harbourline.lab/api/v1/sailings?limit=10&offset=20'"]},titleHtml:"The field <code>next</code> leads to the following page. Follow it to the <strong>third</strong> page"},{id:"one",title:"One single sailing has an address of its own. Which ship makes sailing number 14?",type:"answer_submitted",prompt:"Ship",accept:["Curlew"],see:{t:"Resources and methods",id:"s-resources-and-methods"},near:[{k:"cmd",re:"sailings\\?id=14",fl:"",html:"The number belongs to the path: <code>/sailings/14</code>."}],hints:["Put the number at the end of the path.","<code>curl -s https://moorings.harbourline.lab/api/v1/sailings/14</code>","The field <code>ship</code> says <strong>Curlew</strong>."],learnHtml:"A list has an address, and each thing in it has one as well. This is the heart of REST: the address names the thing.",answer:{v:"Curlew"},titleHtml:"One single sailing has an address of its own. Which ship makes sailing number 14?"},{id:"kind",title:"JSON knows only a few types. Of which type is the value of `free_kg`?",type:"answer_submitted",prompt:"Type",accept:["number","a number"],see:{t:"JSON",id:"s-json"},near:[{k:"ans",v:"string",html:"A string has quotes. Look again."},{k:"ans",v:"integer",html:"JSON does not know this word. It has only one type for all of them."}],hints:["Compare <code>free_kg</code> with <code>berth</code> in the answer of the last task. One has quotes, the other has not.","Or let <code>jq</code> say it: <code>... | jq &#39;.free_kg | type&#39;</code>","It is a <strong>number</strong>."],learnHtml:"JSON has only six types. For a program the difference between a text and a number is large: with a text it cannot calculate. Look at the quotes.",answer:{v:"number"},titleHtml:"JSON knows only a few types. Of which type is the value of <code>free_kg</code>?"},{id:"filter",title:"Use a filter: how many sailings begin in London, port code `GBLON`?",detail:"Parameter `from`",type:"answer_submitted",prompt:"Number",accept:["6"],see:{t:"Lists, pages, filters",id:"s-lists-pages-filters"},near:[{k:"ans",v:"24",html:"Then the filter did not work. It is called <code>from</code>, and the address needs quotes."},{k:"ans",v:"10",html:"Look at the field <code>total</code>."}],hints:["The filter stands behind a question mark.","<code>curl -s &#39;https://moorings.harbourline.lab/api/v1/sailings?from=GBLON&#39; | jq .total</code>","There are <strong>6</strong>."],learnHtml:"You could load all sailings and search in them. It is better to let the server do it. It asks the database only for what you need.",answer:{v:"6"},titleHtml:"Use a filter: how many sailings begin in London, port code <code>GBLON</code>?",detailHtml:"Parameter <code>from</code>"},{id:"pick",title:"Read the list at `/api/v1/ports`. Which code has the port of Lisbon? Let `jq` find it",type:"answer_submitted",prompt:"Code",accept:["PTLIS"],see:{t:"Cutting out values with jq",id:"s-cutting-out-values-with-jq"},near:[{k:"cmd",re:"select\\(.*[^=!<>]=[^=]",fl:"",html:"To compare, <code>jq</code> needs two signs: <code>==</code>."},{k:"prog",name:"jq"}],hints:["The three steps are <code>.data[]</code>, <code>select(...)</code> and <code>.code</code>.","<code>curl -s https://moorings.harbourline.lab/api/v1/ports | jq -r &#39;.data[] | select(.name == &quot;Lisbon&quot;) | .code&#39;</code>","The code is <strong>PTLIS</strong>."],learnHtml:"Now a list without a filter of its own. Here <code>jq</code> has to do the work: open the list, keep only the right entry, take one field.",answer:{v:"PTLIS"},titleHtml:"Read the list at <code>/api/v1/ports</code>. Which code has the port of Lisbon? Let <code>jq</code> find it"},{id:"lost",title:"Ask for sailing number 99, with the headers. Which `Content-Type` does an error of this API have?",type:"answer_submitted",prompt:"Content-Type",accept:["application/problem+json","/^(content-type: ?)?application\\/problem\\+json.*/"],see:{t:"Errors",id:"s-errors"},near:[{k:"ans",v:"application/json",html:"Almost. Look at the answer for number 99, not for a good one."}],hints:["<code>curl -i https://moorings.harbourline.lab/api/v1/sailings/99</code>","The status is 404, but the content is still JSON, with a special name.","It is <strong>application/problem+json</strong>."],learnHtml:"Good programs are made by people who have read the errors, too. Ask for something that does not exist, and look at the headers as well as at the body.",answer:{v:"application/problem+json"},titleHtml:"Ask for sailing number 99, with the headers. Which <code>Content-Type</code> does an error of this API have?"},{id:"wrong",title:"Ask for `?limit=ten`. Which status says that the request itself is wrong?",type:"answer_submitted",prompt:"Number",accept:["400","400 Bad Request"],see:{t:"Errors",id:"s-errors"},near:[{k:"ans",v:"404",html:"That is for things that do not exist. Look at the first line of the answer."},{k:"ans",v:"200",html:"Did you write <code>limit=ten</code>, with a word?"}],hints:["<code>curl -i &#39;https://moorings.harbourline.lab/api/v1/sailings?limit=ten&#39;</code>","The status is <strong>400</strong>, Bad Request. The field <code>detail</code> explains it."],learnHtml:"A 404 says: this thing is not here. What if you ask in a way that makes no sense? For the program of a customer this difference is important: asking again later will not help.",answer:{v:"400"},titleHtml:"Ask for <code>?limit=ten</code>. Which status says that the request itself is wrong?"},{id:"method",title:"Try to delete sailing 14: `curl -i -X DELETE .../sailings/14`. Which header tells you what is allowed instead?",type:"answer_submitted",prompt:"Header",accept:["allow","allow: GET, HEAD, OPTIONS"],see:{t:"Resources and methods",id:"s-resources-and-methods"},near:[{k:"ans",v:"405",html:"That is the status. Which header contains the names of the methods?"}],hints:["<code>curl -i -X DELETE https://moorings.harbourline.lab/api/v1/sailings/14</code>","The status is 405, Method Not Allowed. One header contains names of methods.","The header is <strong>Allow</strong>."],learnHtml:"You may read sailings, but you may not delete them here. The API does not only say no. It also says what is possible.",answer:{v:"allow"},titleHtml:"Try to delete sailing 14: <code>curl -i -X DELETE .../sailings/14</code>. Which header tells you what is allowed instead?"},{id:"list",title:"Now the job for Tyler: write the `id` of every sailing with **more than 10000 kg** free into the file `~/space.txt`, one in each line",detail:"Do not forget the pages: `limit` may be up to 100",type:"simulated_state",condition:"has(/home/learner/space.txt, /^\\s*6\\s+14\\s+19\\s+22\\s*$/)",see:{t:"Cutting out values with jq",id:"s-cutting-out-values-with-jq"},near:[{k:"if",cond:"has(/home/learner/space.txt, /^\\s*6\\s*$/)",html:"Only one? Then you have read only the first page. Use <code>limit=100</code>."},{k:"if",cond:"has(/home/learner/space.txt, /[{:]/)",html:"There is more than the number in this file. Take only the field <code>.id</code>."},{k:"if",cond:"exists(/home/learner/space.txt)",html:"The file is there, but the numbers are not right yet. More than 10000, all pages, one id in each line."},{k:"prog",name:"jq"}],hints:["Get all in one go: <code>limit=100</code>.","<code>select(.free_kg &gt; 10000)</code>, and then <code>.id</code>. The result goes into the file with <code>&gt;</code>.","<code>curl -s &#39;https://moorings.harbourline.lab/api/v1/sailings?limit=100&#39; | jq &#39;.data[] | select(.free_kg &gt; 10000) | .id&#39; &gt; ~/space.txt</code>"],learnHtml:"Everything together: a list with several pages, a filter that the API does not have, one field, and a file. Check the result, because Tyler&#39;s program will not ask questions.",answer:{cmds:["curl -s 'https://moorings.harbourline.lab/api/v1/sailings?limit=100' | jq '.data[] | select(.free_kg > 10000) | .id' > ~/space.txt","cat ~/space.txt"]},titleHtml:"Now the job for Tyler: write the <code>id</code> of every sailing with <strong>more than 10000 kg</strong> free into the file <code>~/space.txt</code>, one in each line",detailHtml:"Do not forget the pages: <code>limit</code> may be up to 100"}],flags:[],quiz:[{id:"q1",prompt:"What is a resource in a REST API?",options:["A thing with an address of its own","A program that calls the API","A person who may use the API","The memory that the server uses for one request"],correct:0,explanation:"One sailing, one ship, or the list of all ports. The address says which thing, the method says what you want to do with it.",promptHtml:"What is a resource in a REST API?",optionsHtml:["A thing with an address of its own","A program that calls the API","A person who may use the API","The memory that the server uses for one request"],explHtml:"One sailing, one ship, or the list of all ports. The address says which thing, the method says what you want to do with it."},{id:"q2",prompt:"A list has 24 entries, but the answer contains 10. What is the usual reason?",options:["The API sends long lists in pages","The answer was cut off by the network","The other 14 are secret","jq shows only ten entries"],correct:0,explanation:"Look for total, limit, offset, page or next. A program that forgets the other pages works with wrong data, and nobody notices.",promptHtml:"A list has 24 entries, but the answer contains 10. What is the usual reason?",optionsHtml:["The API sends long lists in pages","The answer was cut off by the network","The other 14 are secret","jq shows only ten entries"],explHtml:"Look for total, limit, offset, page or next. A program that forgets the other pages works with wrong data, and nobody notices."},{id:"q3",prompt:"Which line is correct JSON?",options:["{'name': 'Tern'}",'{"name": "Tern"}','{"name": "Tern",}',"{name: 'Tern'}"],correct:1,explanation:"Names and texts need double quotes, and there is no comma behind the last entry.",promptHtml:"Which line is correct JSON?",optionsHtml:["{&#39;name&#39;: &#39;Tern&#39;}","{&quot;name&quot;: &quot;Tern&quot;}","{&quot;name&quot;: &quot;Tern&quot;,}","{name: &#39;Tern&#39;}"],explHtml:"Names and texts need double quotes, and there is no comma behind the last entry."},{id:"q4",prompt:"What does jq do with `.data[] | select(.kg > 500) | .id`?",options:["It deletes every entry with 500 kg or less from the server","It prints the id of each entry with more than 500 kg","It counts the entries above 500 kg","It sorts the entries by weight"],correct:1,explanation:"The list is opened, the entries are filtered, and one field is taken. jq only reads. It changes nothing on the server.",promptHtml:"What does jq do with <code>.data[] | select(.kg &gt; 500) | .id</code>?",optionsHtml:["It deletes every entry with 500 kg or less from the server","It prints the id of each entry with more than 500 kg","It counts the entries above 500 kg","It sorts the entries by weight"],explHtml:"The list is opened, the entries are filtered, and one field is taken. jq only reads. It changes nothing on the server."},{id:"q5",prompt:"A tester finds /api/v1 and /api/v2, and /api/v0 answers, too. Why is this interesting?",options:["Old versions often lack the new checks","An API may have only one version","v0 is always the fastest","The numbers show how many customers use the API"],correct:0,explanation:"Nobody looks after them any more. In the list of OWASP for APIs, this is called improper inventory management.",promptHtml:"A tester finds /api/v1 and /api/v2, and /api/v0 answers, too. Why is this interesting?",optionsHtml:["Old versions often lack the new checks","An API may have only one version","v0 is always the fastest","The numbers show how many customers use the API"],explHtml:"Nobody looks after them any more. In the list of OWASP for APIs, this is called improper inventory management."}],groups:[{title:"Find the door",checks:["start","type"]},{title:"Read the list",checks:["total","page","next","one","kind","filter","pick"]},{title:"When it says no",checks:["lost","wrong","method"]},{title:"The job for Tyler",checks:["list"]}],walk:`<ol>
<li><code>curl -s https://moorings.harbourline.lab/api/v1</code></li>
<li><code>curl -I</code>, line <code>content-type</code>.</li>
<li>Field <code>total</code>.</li>
<li><code>jq &#39;.data | length&#39;</code></li>
<li>The address of the third page has <code>offset=20</code>.</li>
<li>The number of the sailing belongs to the end of the path.</li>
<li>Read the value, or let <code>jq</code> say it: <code>jq &#39;.free_kg | type&#39;</code>.</li>
<li><code>?from=GBLON</code>, with quotes around the address. Then <code>total</code>.</li>
<li><code>select(.name == &quot;Lisbon&quot;)</code></li>
<li><code>curl -i .../sailings/99</code></li>
<li><code>curl -i &#39;.../sailings?limit=ten&#39;</code></li>
<li>The header stands in the answer with status 405.</li>
<li>One request with <code>limit=100</code>, then <code>select</code>, then <code>&gt; ~/space.txt</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What an API is, and why most sites have one</li>
<li>How addresses and methods work together in REST</li>
<li>How to read JSON, and how to cut out values with <code>jq</code></li>
<li>How lists are filtered and split into pages, and how errors look</li>
</ul>
<h2 id="s-a-door-for-programs">A door for programs</h2>
<p>An <strong>API</strong> (application programming interface) is a door for programs. A page contains colours, menus and pictures, because people look at it. A program wants only the data.</p>
<p>The same sailing, twice:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>As a page</th>
<th>As an answer of the API</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET /sailings/14</code></td>
<td><code>GET /api/v1/sailings/14</code></td>
</tr>
<tr>
<td>880 bytes of HTML</td>
<td>180 bytes of JSON</td>
</tr>
<tr>
<td>changes when a designer changes the colours</td>
<td>stays the same for years</td>
</tr>
</tbody></table></div>
<p>Who uses an API? The app on your phone, the script inside a modern page, the systems of customers, and other parts of the same company. When you look at the Network panel of a modern site, most requests go to an API.</p>
<h2 id="s-resources-and-methods">Resources and methods</h2>
<p>Most web APIs follow a style that is called <strong>REST</strong>. The idea: everything is a <strong>resource</strong>, a thing with an address. The method says what you want to do.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Request</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET /sailings</code></td>
<td>the list of all sailings</td>
</tr>
<tr>
<td><code>GET /sailings/14</code></td>
<td>this one sailing</td>
</tr>
<tr>
<td><code>GET /sailings?from=GBLON</code></td>
<td>the list, filtered</td>
</tr>
<tr>
<td><code>POST /bookings</code></td>
<td>make a new booking</td>
</tr>
<tr>
<td><code>PATCH /bookings/7</code></td>
<td>change a part of booking 7</td>
</tr>
<tr>
<td><code>DELETE /bookings/7</code></td>
<td>delete it</td>
</tr>
</tbody></table></div>
<p>So addresses are nouns, not verbs. You write <code>DELETE /bookings/7</code> and not <code>GET /deleteBooking?id=7</code>. The next lab is about the methods that change something. Today you only read.</p>
<p>REST is a style and no law. You will also meet:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Style</th>
<th>How you recognise it</th>
</tr>
</thead>
<tbody><tr>
<td>REST</td>
<td>many addresses, all methods, JSON</td>
</tr>
<tr>
<td>GraphQL</td>
<td>one address (often <code>/graphql</code>), almost always <code>POST</code>, the question stands in the body</td>
</tr>
<tr>
<td>SOAP</td>
<td>older, XML, common in banks and authorities</td>
</tr>
<tr>
<td>gRPC</td>
<td>binary, between services inside a company</td>
</tr>
</tbody></table></div>
<p>The <code>v1</code> in the address is the <strong>version</strong>. Programs of customers depend on the exact form of the answers. If you have to change it, you add <code>v2</code> and keep <code>v1</code> for some time. Forgotten old versions are a favourite of attackers, because nobody repairs them any more.</p>
<h2 id="s-json">JSON</h2>
<p><strong>JSON</strong> (JavaScript Object Notation) is a way to write data as text. It has two containers and four simple values:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Example</th>
<th>Remark</th>
</tr>
</thead>
<tbody><tr>
<td>object</td>
<td><code>{&quot;id&quot;: 14, &quot;ship&quot;: &quot;Curlew&quot;}</code></td>
<td>names with values</td>
</tr>
<tr>
<td>array</td>
<td><code>[1, 2, 3]</code></td>
<td>a list, the order counts</td>
</tr>
<tr>
<td>string</td>
<td><code>&quot;Lisbon&quot;</code></td>
<td>always double quotes</td>
</tr>
<tr>
<td>number</td>
<td><code>14100</code>, <code>0.38</code></td>
<td>no quotes</td>
</tr>
<tr>
<td>boolean</td>
<td><code>true</code>, <code>false</code></td>
<td></td>
</tr>
<tr>
<td>null</td>
<td><code>null</code></td>
<td>no value</td>
</tr>
</tbody></table></div>
<p>Typical mistakes: single quotes, a comma behind the last entry, comments. All three are not allowed. <code>&quot;800&quot;</code> and <code>800</code> are different things: a text and a number. Dates have no type of their own. They are texts, usually like <code>2026-11-18T09:40:00Z</code>. The <code>Z</code> means the time UTC.</p>
<p>JSON is only data. It can contain others inside itself: a list of objects, which contain lists again.</p>
<h2 id="s-cutting-out-values-with-jq">Cutting out values with jq</h2>
<p>You know <code>jq</code> from the module about text and data. The most useful patterns for APIs:</p>
<pre><code>curl -s URL | jq .                                     nicely printed
curl -s URL | jq .total                                one field
curl -s URL | jq &#39;.data | length&#39;                      how many entries
curl -s URL | jq &#39;.data[0]&#39;                            the first entry
curl -s URL | jq -r &#39;.data[].ship&#39;                     one field of each entry
curl -s URL | jq -r &#39;.data[] | select(.free_kg &gt; 9000) | .id&#39;     only some
</code></pre>
<ul>
<li><code>.data[]</code> opens the list and hands on one entry after the other.</li>
<li><code>|</code> inside of the quotes passes the result to the next step.</li>
<li><code>-r</code> prints texts without quotes. You need it when another program reads them.</li>
</ul>
<p>Put the address into quotes as soon as it contains <code>?</code> or <code>&amp;</code>. For the shell, <code>&amp;</code> means &quot;do this in the background&quot;.</p>
<h2 id="s-lists-pages-filters">Lists, pages, filters</h2>
<p>Nobody wants a million entries in one answer. So long lists come in pages:</p>
<pre><code>{
  &quot;data&quot;: [ ... ],
  &quot;total&quot;: 24,
  &quot;limit&quot;: 10,
  &quot;offset&quot;: 0,
  &quot;next&quot;: &quot;/api/v1/sailings?limit=10&amp;offset=10&quot;
}
</code></pre>
<p><code>limit</code> says how many entries you get at most, <code>offset</code> how many are left out at the beginning. <code>next</code> is the address of the next page, and <code>null</code> on the last one. Other APIs use <code>page=2</code>, or the header <code>Link</code>. The names differ, the idea is the same.</p>
<p>Filters stand behind the question mark. This API knows <code>from</code>, <code>to</code> and <code>status</code> for sailings.</p>
<h2 id="s-errors">Errors</h2>
<p>A good API uses the right status and explains the problem. RFC 9457 describes a common form for it, with a content type of its own:</p>
<pre><code>HTTP/2 404
content-type: application/problem+json

{ &quot;type&quot;: &quot;about:blank&quot;, &quot;title&quot;: &quot;Not Found&quot;, &quot;status&quot;: 404, &quot;detail&quot;: &quot;There is no sailing 99&quot; }
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Meaning in an API</th>
</tr>
</thead>
<tbody><tr>
<td>400</td>
<td>your request is wrong, for example a word where a number is expected</td>
</tr>
<tr>
<td>401</td>
<td>I do not know who you are. Send a key</td>
</tr>
<tr>
<td>403</td>
<td>I know you, but you may not do this</td>
</tr>
<tr>
<td>404</td>
<td>this thing does not exist</td>
</tr>
<tr>
<td>405</td>
<td>this address does not know this method. The header <code>Allow</code> names the right ones</td>
</tr>
<tr>
<td>422</td>
<td>I understand it, but a value makes no sense</td>
</tr>
<tr>
<td>429</td>
<td>too many requests, wait a moment</td>
</tr>
<tr>
<td>5..</td>
<td>the fault is on the side of the server</td>
</tr>
</tbody></table></div>
<p>Some APIs answer everything with 200 and write the error into the body. So never look only at the status of an API that you do not know.</p>
<h2 id="s-how-to-explore-an-unknown-api">How to explore an unknown API</h2>
<ol>
<li>Ask for its root, here <code>/api/v1</code>. Some APIs list everything there.</li>
<li>Look for a description that programs can read: <code>openapi.json</code> or <code>swagger.json</code>. It names all addresses and fields.</li>
<li>Open the site in the browser, and read the Network panel. Its own pages use the API.</li>
<li>Ask with small, harmless requests: <code>GET</code> first. Read the errors, they explain a lot.</li>
</ol>
<p>Do this only with systems that belong to you, or if you have written permission.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc8259" target="_blank" rel="noopener noreferrer">RFC 8259: JSON</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9457" target="_blank" rel="noopener noreferrer">RFC 9457: Problem Details for HTTP APIs</a></li>
<li><a href="https://jqlang.org/manual/" target="_blank" rel="noopener noreferrer">jq manual</a></li>
<li><a href="https://owasp.org/API-Security/editions/2023/en/0x11-t10/" target="_blank" rel="noopener noreferrer">OWASP API Security Top 10</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"07-writing-with-curl",title:"Writing to an API with curl",summary:"Reading is harmless, writing is not. Use a key, make a booking, change it, lose a note by accident, and find out why a good program never sends the same order twice.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["api","curl","post","put","patch","delete","idempotency","api key"],objectives:["Send JSON to an API with a key","Choose between POST PUT PATCH and DELETE","React to each kind of error","Repeat a request without harm"],standards:{rfc:["RFC 9110","RFC 6750","RFC 5789","RFC 6585"],owasp:["API1:2023","API4:2023"],cwe:["CWE-214"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","wake","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Nora at Baltic Timber: our robot",body:"We want our own program to book space on your ships. Could you try every step by hand first? You may use our account for it. Paige has put our two keys into the file api-keys.txt in your home folder. Use as little as you can.",icon:"terminal"},arch:{},files:[{path:"/home/learner/api-keys.txt",mode:"600",age:1,content:`Baltic Timber (customer 2), keys for the Moorings API

read only:       mk_timber_7f3a19
read and write:  mk_timber_rw_c04e82
`}]},checks:[{id:"mine",title:"With the key that may only read, ask for `https://moorings.harbourline.lab/api/v1/bookings`. How many bookings has Baltic Timber?",detail:"`-H 'Authorization: Bearer KEY'`",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"A key for a program",id:"s-a-key-for-a-program"},near:[{k:"cmd",re:"curl .*Authorization: mk_",fl:"",html:"The word <code>Bearer</code> is missing in front of the key."},{k:"prog",name:"curl"}],hints:["The keys stand in <code>~/api-keys.txt</code>. The header is <code>Authorization</code>, and the word <code>Bearer</code> stands in front of the key.","<code>curl -s -H &#39;Authorization: Bearer mk_timber_7f3a19&#39; https://moorings.harbourline.lab/api/v1/bookings</code>","The field <code>total</code> says <strong>2</strong>."],learnHtml:"Bookings are not public. This API wants to know who is asking. A program shows a key, in a header. Begin with the key that can do the least.",answer:{v:"2"},titleHtml:"With the key that may only read, ask for <code>https://moorings.harbourline.lab/api/v1/bookings</code>. How many bookings has Baltic Timber?",detailHtml:"<code>-H &#39;Authorization: Bearer KEY&#39;</code>"},{id:"safe",title:"What you type is saved in the history of the shell, and `ps` shows it to other users. Put the header line into a file `~/key`, readable only for you, and let curl read it from there",detail:"`-H @key`",type:"simulated_state",condition:"typed(/curl .*(-H|--header)\\s*@\\S*key/) && mode(/home/learner/key, 600) && rawLike(/\\nauthorization: bearer mk_timber[\\s\\S]*=>\\nHTTP\\/\\S+ 200/i)",see:{t:"A key for a program",id:"s-a-key-for-a-program"},near:[{k:"if",cond:"exists(/home/learner/key) && !mode(/home/learner/key, 600)",html:"Other users can still read the file: <code>chmod 600 ~/key</code>."},{k:"if",cond:"has(/home/learner/key, /^mk_/)",html:"The file needs the complete line, with <code>Authorization: Bearer</code> in front."},{k:"prog",name:"curl"}],hints:["The file contains the complete header line: <code>Authorization: Bearer mk_timber_7f3a19</code>","<code>nano ~/key</code>, then <code>chmod 600 ~/key</code>, then <code>curl -s -H @key https://moorings.harbourline.lab/api/v1/bookings</code>","In the home folder, <code>@key</code> finds the file. From another folder you need the path."],learnHtml:"Your last command contained a secret. It stands in the history now, and while curl was running, every user of this server could read it with <code>ps</code>. Do it the careful way from now on.",answer:{cmds:["echo 'Authorization: Bearer mk_timber_7f3a19' > ~/key","chmod 600 ~/key","curl -s -H @key https://moorings.harbourline.lab/api/v1/bookings"]},titleHtml:"What you type is saved in the history of the shell, and <code>ps</code> shows it to other users. Put the header line into a file <code>~/key</code>, readable only for you, and let curl read it from there",detailHtml:"<code>-H @key</code>"},{id:"scope",title:"Try to make a booking with the read key. Which status comes back?",detail:"`-X POST` is enough",type:"answer_submitted",prompt:"Number",accept:["403","403 Forbidden"],see:{t:"What the error wants from you",id:"s-what-the-error-wants-from-you"},near:[{k:"ans",v:"401",html:"401 means that the key was missing or unknown. Did you send it?"},{k:"ans",v:"200",html:"That was a GET. For a new booking you need <code>-X POST</code>."}],hints:["<code>curl -i -X POST -H @key https://moorings.harbourline.lab/api/v1/bookings</code>","The status stands in the first line.","It is <strong>403</strong>. The API knows this key, but it may only read."],learnHtml:"Which harm could be done with this key, if somebody stole it? Test it, before you believe the note.",answer:{v:"403"},titleHtml:"Try to make a booking with the read key. Which status comes back?",detailHtml:"<code>-X POST</code> is enough"},{id:"form",title:'Now with the other key: send `{"sailing_id": 3, "cargo": "oak boards", "weight_kg": 800}` with `-d`, and forget to say that it is JSON. Which status comes back?',type:"answer_submitted",prompt:"Number",accept:["415","415 Unsupported Media Type"],see:{t:"Sending JSON",id:"s-sending-json"},near:[{k:"ans",v:"403",html:"This is still the key that may only read. Put the other one into the file."},{k:"ans",v:"201",html:"Then you did it right at once. Which status comes without the content type?"}],hints:["<code>sed -i &#39;s/7f3a19/rw_c04e82/&#39; ~/key</code> changes the key in the file.","<code>curl -i -H @key -d &#39;{&quot;sailing_id&quot;: 3, &quot;cargo&quot;: &quot;oak boards&quot;, &quot;weight_kg&quot;: 800}&#39; https://moorings.harbourline.lab/api/v1/bookings</code>","The status is <strong>415</strong>, Unsupported Media Type. curl said that this is a web form."],learnHtml:"Now you need the other key. Change it in your file <code>~/key</code>. Then send the booking, and make a mistake on purpose that everybody makes once.",answer:{v:"415"},titleHtml:"Now with the other key: send <code>{&quot;sailing_id&quot;: 3, &quot;cargo&quot;: &quot;oak boards&quot;, &quot;weight_kg&quot;: 800}</code> with <code>-d</code>, and forget to say that it is JSON. Which status comes back?"},{id:"create",title:"Do it right: make this booking. 800 kg of oak boards on sailing 3",type:"simulated_state",condition:"sql(SELECT count(*) >= 1 FROM bookings WHERE customer_id = 2 AND sailing_id = 3 AND weight_kg = 800 AND cargo ILIKE '%oak%')",see:{t:"Sending JSON",id:"s-sending-json"},near:[{k:"if",cond:"rawLike(/=>\\nHTTP\\/\\S+ 409/)",html:"409 means that this sailing cannot take it. Use sailing 3."},{k:"if",cond:"rawLike(/=>\\nHTTP\\/\\S+ 422/)",html:"Read the field <code>errors</code> in the answer. It names the value that is wrong."},{k:"prog",name:"curl"}],hints:["Use <code>--json</code> instead of <code>-d</code>.","<code>curl -i -H @key --json &#39;{&quot;sailing_id&quot;: 3, &quot;cargo&quot;: &quot;oak boards&quot;, &quot;weight_kg&quot;: 800}&#39; https://moorings.harbourline.lab/api/v1/bookings</code>"],learnHtml:"One more header, and the API understands you. Newer versions of curl have a short way for this. Show the headers of the answer as well, you need them in a moment.",answer:{cmds:["sed -i 's/mk_timber_7f3a19/mk_timber_rw_c04e82/' ~/key",`curl -i -H @key --json '{"sailing_id": 3, "cargo": "oak boards", "weight_kg": 800}' https://moorings.harbourline.lab/api/v1/bookings`]},titleHtml:"Do it right: make this booking. 800 kg of oak boards on sailing 3"},{id:"where",title:"The status was 201, Created. Which header of the answer tells the address of the new booking?",type:"answer_submitted",prompt:"Header",accept:["location","/^location: .*bookings.*/"],see:{t:"Four ways to change something",id:"s-four-ways-to-change-something"},near:[{k:"ans",v:"content-type",html:"This one says what kind of data it is. Which header contains the number of the booking?"}],hints:["Look at the headers of the answer with 201.","One of them contains an address: <code>/api/v1/bookings/7</code>.","It is the header <strong>Location</strong>."],learnHtml:"The server chose the number of the booking. Your program has to know it, to change or delete the booking later. It is in the body, but also in a header that has existed since the first days of the web.",answer:{v:"location"},titleHtml:"The status was 201, Created. Which header of the answer tells the address of the new booking?"},{id:"text",title:'A classic: send the weight as a text, `"weight_kg": "800"`. Which status comes back?',type:"answer_submitted",prompt:"Number",accept:["422","422 Unprocessable Content"],see:{t:"What the error wants from you",id:"s-what-the-error-wants-from-you"},near:[{k:"ans",v:"400",html:"400 comes when it is no JSON at all. Is there a bracket or a quote missing?"},{k:"ans",v:"201",html:"Then the weight was a number again, and you have two bookings now. You can delete one later."}],hints:["The same request, but the 800 stands in double quotes.","<code>curl -i -H @key --json &#39;{&quot;sailing_id&quot;: 3, &quot;cargo&quot;: &quot;oak boards&quot;, &quot;weight_kg&quot;: &quot;800&quot;}&#39; https://moorings.harbourline.lab/api/v1/bookings</code>","The status is <strong>422</strong>. The JSON is correct, but a value makes no sense."],learnHtml:"For JSON, 800 and &quot;800&quot; are two different things. Some programs send every value as a text. A strict server refuses that, and tells you which field is wrong.",answer:{v:"422"},titleHtml:"A classic: send the weight as a text, <code>&quot;weight_kg&quot;: &quot;800&quot;</code>. Which status comes back?"},{id:"patch",title:"The boards are heavier. Change **only** the weight of your new booking to `900`",type:"simulated_state",condition:"rawLike(/^PATCH \\/api\\/v1\\/bookings\\/\\d+ [\\s\\S]*=>\\nHTTP\\/\\S+ 200/) && sql(SELECT count(*) >= 1 FROM bookings WHERE customer_id = 2 AND sailing_id = 3 AND weight_kg = 900)",see:{t:"Four ways to change something",id:"s-four-ways-to-change-something"},near:[{k:"if",cond:"rawLike(/^PATCH \\/api\\/v1\\/bookings [\\s\\S]*=>/)",html:"The number of the booking is missing at the end of the address."},{k:"prog",name:"curl"}],hints:["<code>-X PATCH</code>, and a JSON with only one field.","<code>curl -X PATCH -H @key --json &#39;{&quot;weight_kg&quot;: 900}&#39; https://moorings.harbourline.lab/api/v1/bookings/7</code>"],learnHtml:"One field is wrong, all others are right. <code>PATCH</code> changes only what you send. The address is the one from the header <code>Location</code>.",answer:{cmds:[`curl -X PATCH -H @key --json '{"weight_kg": 900}' https://moorings.harbourline.lab/api/v1/bookings/7`]},titleHtml:"The boards are heavier. Change <strong>only</strong> the weight of your new booking to <code>900</code>"},{id:"put",title:"Booking 2 has a note. Replace the booking with `PUT` and the values sailing `2`, cargo `timber`, weight `2000`, without a note. What is the value of `note` afterwards?",type:"answer_submitted",prompt:"Value",accept:["null","nothing","none","empty"],see:{t:"Four ways to change something",id:"s-four-ways-to-change-something"},near:[{k:"ans",v:"dry hold, please",html:"That was before. What does the answer to your PUT say?"}],hints:["First look: <code>curl -s -H @key https://moorings.harbourline.lab/api/v1/bookings/2</code>","<code>curl -X PUT -H @key --json &#39;{&quot;sailing_id&quot;: 2, &quot;cargo&quot;: &quot;timber&quot;, &quot;weight_kg&quot;: 2000}&#39; https://moorings.harbourline.lab/api/v1/bookings/2</code>","The note is <strong>null</strong> now. <code>PUT</code> replaces everything, and you did not send a note."],learnHtml:"Another program of Nora knows only three fields. It wants to change the weight of booking 2, and uses <code>PUT</code>. Look at the booking before and after.",answer:{v:"null"},titleHtml:"Booking 2 has a note. Replace the booking with <code>PUT</code> and the values sailing <code>2</code>, cargo <code>timber</code>, weight <code>2000</code>, without a note. What is the value of <code>note</code> afterwards?"},{id:"note",title:"The captain needs this note! Give booking 2 its note back: `dry hold, please`",type:"simulated_state",condition:"sql(SELECT note = 'dry hold, please' FROM bookings WHERE id = 2) && rawLike(/^(PATCH|PUT) \\/api\\/v1\\/bookings\\/2 [\\s\\S]*dry hold, please[\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",see:{t:"Four ways to change something",id:"s-four-ways-to-change-something"},near:[{k:"if",cond:"sql(SELECT note IS NOT NULL AND note <> 'dry hold, please' FROM bookings WHERE id = 2)",html:"Almost. Write it exactly like before: <code>dry hold, please</code>."},{k:"prog",name:"curl"}],hints:["Which method changes only what you send?","<code>curl -X PATCH -H @key --json &#39;{&quot;note&quot;: &quot;dry hold, please&quot;}&#39; https://moorings.harbourline.lab/api/v1/bookings/2</code>"],learnHtml:"Nobody got an error. The note is gone, and the timber would have become wet. Bring it back, this time without touching the other fields.",answer:{cmds:[`curl -X PUT -H @key --json '{"sailing_id": 2, "cargo": "timber", "weight_kg": 2000}' https://moorings.harbourline.lab/api/v1/bookings/2`,`curl -X PATCH -H @key --json '{"note": "dry hold, please"}' https://moorings.harbourline.lab/api/v1/bookings/2`]},titleHtml:"The captain needs this note! Give booking 2 its note back: <code>dry hold, please</code>"},{id:"twice",title:"The line breaks, and the robot does not know whether its order arrived. So it sends it again. Do this **without** a double booking: send the same `POST` twice, with the same `Idempotency-Key`",type:"simulated_state",condition:"rawLike(/^POST \\/api\\/v1\\/bookings [\\s\\S]*=>\\nHTTP\\/\\S+ 201[\\s\\S]*idempotent-replayed: true/i)",see:{t:"Doing it twice",id:"s-doing-it-twice"},near:[{k:"if",cond:"rawLike(/idempotency-key[\\s\\S]*=>\\nHTTP\\/\\S+ 422/i)",html:"The key was used for another order already, or a value is wrong. Read <code>detail</code>, and send exactly the same twice."},{k:"if",cond:"rawLike(/\\nidempotency-key",html:"[\\s\\S]*=&gt;\\nHTTP/\\S+ 201/i): The first one is in. Now send exactly the same command again."},{k:"prog",name:"curl"}],hints:["Add <code>-H &#39;Idempotency-Key: order-0815&#39;</code> to your <code>POST</code>. Send exactly the same command twice.","<code>curl -i -H @key -H &#39;Idempotency-Key: order-0815&#39; --json &#39;{&quot;sailing_id&quot;: 6, &quot;cargo&quot;: &quot;pine boards&quot;, &quot;weight_kg&quot;: 1200}&#39; https://moorings.harbourline.lab/api/v1/bookings</code>, two times","The second answer has the header <code>idempotent-replayed: true</code> and the same number."],learnHtml:"A <code>POST</code> twice means two bookings, and two bills. With a key for this one order, the server recognises the second try. The text of the key does not matter, as long as it is new for each new order.",answer:{cmds:[`curl -i -H @key -H 'Idempotency-Key: order-0815' --json '{"sailing_id": 6, "cargo": "pine boards", "weight_kg": 1200}' https://moorings.harbourline.lab/api/v1/bookings`,`curl -i -H @key -H 'Idempotency-Key: order-0815' --json '{"sailing_id": 6, "cargo": "pine boards", "weight_kg": 1200}' https://moorings.harbourline.lab/api/v1/bookings`]},titleHtml:"The line breaks, and the robot does not know whether its order arrived. So it sends it again. Do this <strong>without</strong> a double booking: send the same <code>POST</code> twice, with the same <code>Idempotency-Key</code>"},{id:"gone",title:"Tidy up: delete the booking with the oak boards on sailing 3",type:"simulated_state",condition:"rawLike(/^DELETE \\/api\\/v1\\/bookings\\/\\d+ [\\s\\S]*=>\\nHTTP\\/\\S+ 204/) && sql(SELECT count(*) = 0 FROM bookings WHERE customer_id = 2 AND sailing_id = 3 AND cargo ILIKE '%oak%')",see:{t:"Four ways to change something",id:"s-four-ways-to-change-something"},near:[{k:"if",cond:"rawLike(/^DELETE [\\s\\S]*=>\\nHTTP\\/\\S+ 409/)",html:"This cargo has sailed already. It is the wrong number."},{k:"if",cond:"rawLike(/^DELETE [\\s\\S]*=>\\nHTTP\\/\\S+ 204/)",html:"One is deleted. Is there another booking with oak on sailing 3? Look at the list."},{k:"prog",name:"curl"}],hints:["<code>curl -s -H @key https://moorings.harbourline.lab/api/v1/bookings | jq -c &#39;.data[]&#39;</code>","<code>curl -i -X DELETE -H @key https://moorings.harbourline.lab/api/v1/bookings/7</code>","204 means: done, and there is nothing to tell. Delete every booking with oak on sailing 3."],learnHtml:"The test is over, so the oak boards must go. Look at the list first, perhaps you made more than one of them.",answer:{cmds:["curl -i -X DELETE -H @key https://moorings.harbourline.lab/api/v1/bookings/7"]},titleHtml:"Tidy up: delete the booking with the oak boards on sailing 3"},{id:"other",title:"Booking 3 belongs to Northwind Tea. Ask for it with your key. Which status comes back?",type:"answer_submitted",prompt:"Number",accept:["404","404 Not Found"],see:{t:"Whose booking is it?",id:"s-whose-booking-is-it"},near:[{k:"ans",v:"403",html:"That would also be a no. Look at the first line of the answer."},{k:"ans",v:"200",html:"Did you use the key of Baltic Timber, and the number 3?"}],hints:["<code>curl -i -H @key https://moorings.harbourline.lab/api/v1/bookings/3</code>","It exists, you could see it in the database. But the API does not tell you.","The status is <strong>404</strong>."],learnHtml:"The numbers of the bookings are easy to guess. So the most important test of all: can you read the booking of another customer? You have permission for this test, and Moorings should say no.",answer:{v:"404"},titleHtml:"Booking 3 belongs to Northwind Tea. Ask for it with your key. Which status comes back?"},{id:"limit",title:"Ask for `/api/v1/rates` until the API has enough of you. Which header says how many seconds you have to wait?",type:"answer_submitted",prompt:"Header",accept:["retry-after","/^retry-after: ?\\d*$/"],see:{t:"What the error wants from you",id:"s-what-the-error-wants-from-you"},near:[{k:"ans",v:"ratelimit-remaining",html:"This one says how many requests are left. Which one says how long to wait?"},{k:"ans",v:"429",html:"That is the status. Look at the headers of this answer."}],hints:["<code>for i in 1 2 3 4 5 6; do curl -sI https://moorings.harbourline.lab/api/v1/rates; done</code>","The last answer has the status 429, Too Many Requests. One header contains a number of seconds.","The header is <strong>Retry-After</strong>."],learnHtml:"The price list can be asked only five times in 20 seconds. A polite program reads the header and waits. An impolite one gets blocked one day.",answer:{v:"retry-after"},titleHtml:"Ask for <code>/api/v1/rates</code> until the API has enough of you. Which header says how many seconds you have to wait?"}],flags:[],quiz:[{id:"q1",prompt:"You want to change one field of a record and keep all others. Which method fits?",options:["PATCH","GET","POST","PUT"],correct:0,explanation:"PUT replaces the whole record. What you do not send is gone.",promptHtml:"You want to change one field of a record and keep all others. Which method fits?",optionsHtml:["PATCH","GET","POST","PUT"],explHtml:"PUT replaces the whole record. What you do not send is gone."},{id:"q2",prompt:"A program sends an order with POST and gets no answer. What should it do?",options:["Send it again at once, until an answer comes","Tell the customer that it failed","Send it again with GET","Send it again with the same Idempotency-Key"],correct:3,explanation:"Nobody knows whether the first order arrived. With the key, the server recognises the second one and does not book twice.",promptHtml:"A program sends an order with POST and gets no answer. What should it do?",optionsHtml:["Send it again at once, until an answer comes","Tell the customer that it failed","Send it again with GET","Send it again with the same Idempotency-Key"],explHtml:"Nobody knows whether the first order arrived. With the key, the server recognises the second one and does not book twice."},{id:"q3",prompt:"Why should a robot that only reads get a key that can only read?",options:["A thief could not change anything","The API would refuse any other key for a GET request","Such keys are faster","It makes the address shorter"],correct:0,explanation:"Give every program the smallest right that is enough. This is called least privilege.",promptHtml:"Why should a robot that only reads get a key that can only read?",optionsHtml:["A thief could not change anything","The API would refuse any other key for a GET request","Such keys are faster","It makes the address shorter"],explHtml:"Give every program the smallest right that is enough. This is called least privilege."},{id:"q4",prompt:"Which answer means that waiting and trying again makes sense?",options:["401 or 403","429 or 503","400 or 422","404 or 405"],correct:1,explanation:"Both say: not now. The other errors come back unchanged until you change your request.",promptHtml:"Which answer means that waiting and trying again makes sense?",optionsHtml:["401 or 403","429 or 503","400 or 422","404 or 405"],explHtml:"Both say: not now. The other errors come back unchanged until you change your request."},{id:"q5",prompt:"The API answers 404 for a booking of another customer, although it exists. Why is that good?",options:["It hides that the number exists at all","It saves the time of a query","404 is the only status that programs understand","Otherwise the browser would show the booking"],correct:0,explanation:"With 403, a stranger could count the bookings of other customers. Both answers are used, but 404 tells less.",promptHtml:"The API answers 404 for a booking of another customer, although it exists. Why is that good?",optionsHtml:["It hides that the number exists at all","It saves the time of a query","404 is the only status that programs understand","Otherwise the browser would show the booking"],explHtml:"With 403, a stranger could count the bookings of other customers. Both answers are used, but 404 tells less."}],groups:[{title:"The key",checks:["mine","safe","scope"]},{title:"A new booking",checks:["form","create","where","text"]},{title:"Change it",checks:["patch","put","note"]},{title:"Twice, and gone",checks:["twice","gone"]},{title:"Limits",checks:["other","limit"]}],walk:`<ol>
<li><code>curl -H &#39;Authorization: Bearer mk_timber_7f3a19&#39; .../bookings</code>. Read <code>total</code>.</li>
<li>Write the file <code>~/key</code>, <code>chmod 600</code>, then <code>curl -H @key</code>.</li>
<li><code>-X POST</code> with the read key.</li>
<li>Take the other key. Use <code>-d</code> alone, without a content type.</li>
<li>The same with <code>--json</code>, and <code>-i</code>.</li>
<li>Read the headers of this answer.</li>
<li>The number 800 in double quotes.</li>
<li><code>curl -X PATCH --json &#39;{&quot;weight_kg&quot;: 900}&#39; .../bookings/7</code></li>
<li><code>curl -X PUT --json &#39;{...}&#39; .../bookings/2</code>. Read the answer.</li>
<li><code>PATCH</code> with only the note.</li>
<li>The same <code>POST</code> twice, with <code>-H &#39;Idempotency-Key: ...&#39;</code>.</li>
<li><code>curl -i -X DELETE .../bookings/7</code>. If there are more bookings with oak, delete them, too.</li>
<li>Ask for <code>/bookings/3</code>.</li>
<li>A loop with six requests, or press the arrow key six times.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a program proves who it is, and how to handle its key with care</li>
<li>What <code>POST</code>, <code>PUT</code>, <code>PATCH</code> and <code>DELETE</code> do with a record</li>
<li>What each error wants from you: change something, wait, or give up</li>
<li>Why repeating a request can be dangerous, and how an <code>Idempotency-Key</code> helps</li>
</ul>
<h2 id="s-a-key-for-a-program">A key for a program</h2>
<p>People sign in with a name and a password. A program gets an <strong>API key</strong>: a long random text that belongs to an account. The usual way to send it is this header:</p>
<pre><code>Authorization: Bearer mk_timber_7f3a19
</code></pre>
<p><em>Bearer</em> means: whoever carries it may come in. Nobody asks for more. So a key is as valuable as a password, and it usually has no second factor.</p>
<ul>
<li>Each program gets a key of its own. Then you can switch off one without stopping all others.</li>
<li>A key gets a <strong>scope</strong>: what may it do? The first key of Baltic Timber may only read.</li>
<li>A key does not belong into an address (<code>?key=...</code>), because addresses stand in every log.</li>
<li>It does not belong into a program or into Git either. More about that in the lab about configuration.</li>
</ul>
<p>On your own computer there are two more places where it can leak: the history of the shell, and the list of processes, where other users can read your complete command line. <code>curl</code> can read headers from a file:</p>
<pre><code>echo &#39;Authorization: Bearer mk_timber_7f3a19&#39; &gt; ~/key
chmod 600 ~/key
curl -H @key https://moorings.harbourline.lab/api/v1/bookings
</code></pre>
<p>(The line with <code>echo</code> stands in the history, too. An editor leaves no trace there.)</p>
<h2 id="s-sending-json">Sending JSON</h2>
<p>With <code>-d</code>, <code>curl</code> sends a body, and the method becomes <code>POST</code> by itself. But it says that the body is a web form. For JSON you have to say so:</p>
<pre><code>curl -H @key -H &#39;Content-Type: application/json&#39; -d &#39;{&quot;sailing_id&quot;: 3}&#39; URL
curl -H @key --json &#39;{&quot;sailing_id&quot;: 3}&#39; URL                     the short way
curl -H @key --json @booking.json URL                           the body from a file
</code></pre>
<p><code>--json</code> sets the content type and <code>Accept</code>, and sends the body. It exists since curl 7.82. Use single quotes around the JSON, because it is full of double quotes. <code>-i</code> shows the headers of the answer, and today you need them.</p>
<h2 id="s-four-ways-to-change-something">Four ways to change something</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Method</th>
<th>Meaning</th>
<th>Status when it worked</th>
<th>Twice the same?</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /bookings</code></td>
<td>make a new one. The server chooses the number</td>
<td>201 Created, with <code>Location</code></td>
<td>makes <strong>two</strong></td>
</tr>
<tr>
<td><code>PUT /bookings/7</code></td>
<td>replace number 7 completely</td>
<td>200 or 204</td>
<td>the same result</td>
</tr>
<tr>
<td><code>PATCH /bookings/7</code></td>
<td>change only the fields that I send</td>
<td>200 or 204</td>
<td>usually the same result</td>
</tr>
<tr>
<td><code>DELETE /bookings/7</code></td>
<td>delete it</td>
<td>204 No Content</td>
<td>it stays deleted</td>
</tr>
</tbody></table></div>
<p>The trap is <code>PUT</code>. It means: <em>this is the new version</em>. Fields that are missing in it are gone. Many records have lost a field this way, because a program knew only the old fields and sent back what it knew.</p>
<p><code>GET</code> must never change anything. Browsers, search engines and caches call such addresses whenever they like.</p>
<h2 id="s-doing-it-twice">Doing it twice</h2>
<p>A method is <strong>idempotent</strong> if doing it twice has the same effect as doing it once. <code>GET</code>, <code>PUT</code> and <code>DELETE</code> are idempotent. <code>POST</code> is not.</p>
<p>Why this matters: networks fail in the worst moment. The program sent an order, and no answer came. Was the order lost, or only the answer? Both look the same. If it sends the order again, there may be two.</p>
<p>The solution is an <strong>Idempotency-Key</strong>. The program thinks of a random text for each order, and sends it with the request:</p>
<pre><code>curl -H @key -H &#39;Idempotency-Key: 5d1c-0007&#39; --json &#39;{...}&#39; URL
</code></pre>
<p>If the same key comes again, the server does not book a second time. It repeats its first answer. This API then adds the header <code>Idempotent-Replayed: true</code>. Payment companies work like this. The header has no finished standard yet, but many APIs use this name.</p>
<h2 id="s-what-the-error-wants-from-you">What the error wants from you</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Meaning</th>
<th>What a program should do</th>
</tr>
</thead>
<tbody><tr>
<td>400, 415, 422</td>
<td>the request is wrong: no JSON, wrong type, a value makes no sense</td>
<td>do not repeat it. Repair the program</td>
</tr>
<tr>
<td>401</td>
<td>no key, or an unknown one</td>
<td>get a new key</td>
</tr>
<tr>
<td>403</td>
<td>the key is right, but it may not do this</td>
<td>ask for the right, or stop</td>
</tr>
<tr>
<td>404</td>
<td>it does not exist, <strong>or it is not yours</strong></td>
<td>stop</td>
</tr>
<tr>
<td>409 Conflict</td>
<td>it does not fit the present state, for example the ship is full</td>
<td>tell the user</td>
</tr>
<tr>
<td>429 Too Many Requests</td>
<td>you are too fast</td>
<td>wait as long as <code>Retry-After</code> says</td>
</tr>
<tr>
<td>500, 502, 503, 504</td>
<td>the server has a problem</td>
<td>wait, try again, and wait longer each time</td>
</tr>
</tbody></table></div>
<p>A limit for the number of requests is called <strong>rate limiting</strong>. It keeps one careless program from slowing down all others, and it makes guessing keys and passwords expensive.</p>
<p>&quot;Wait longer each time&quot; (1 second, 2, 4, 8...) is called <strong>exponential backoff</strong>. Without it, a thousand programs that try again every second keep a sick server from getting well.</p>
<h2 id="s-whose-booking-is-it">Whose booking is it?</h2>
<p>The bookings are numbered: 1, 2, 3. So anyone can ask for number 3. The server has to check two questions at every request: is the key valid, <strong>and</strong> does this booking belong to it? If the second question is forgotten, every customer can read all others. This mistake is number 1 in the list of OWASP for APIs (<em>broken object level authorization</em>). It is easy to test: use two accounts, and ask with one for the things of the other. Only with permission, of course.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110#section-9" target="_blank" rel="noopener noreferrer">RFC 9110, section 9: Methods</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc5789" target="_blank" rel="noopener noreferrer">RFC 5789: PATCH</a></li>
<li><a href="https://curl.se/docs/manpage.html#--json" target="_blank" rel="noopener noreferrer">curl: --json</a></li>
<li><a href="https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/" target="_blank" rel="noopener noreferrer">OWASP: Broken object level authorization</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"08-the-database-behind",title:"The database behind the application",summary:"Each click becomes a question to the database. Watch these questions, find a page that asks 73 times for one list, repair a search that reads a whole table, and check what the application is allowed to do.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["database","sql","n+1","index","connection pool","least privilege"],objectives:["Find the queries that a page sends","Recognise and cure the N+1 problem","Speed up a search with an index","Judge the rights of an application in the database"],standards:{cwe:["CWE-89","CWE-250","CWE-1072"],owasp:["A03:2021"],nist:["SP 800-44"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","wake","tide","editor","files","guide"],open:["terminal","wake"],banner:!1,notify:{title:"From Lily: everything is so slow",body:"The list of sailings takes a moment, and the page to track a shipment is even worse since we store every scan. Martin says that the database is to blame. Is that true? You may read and change the tables, the database is called harbour. The sudo password is shellschool.",icon:"wake"},arch:{tracking:!0,env:{BOARD_QUERY:"loop"}}},checks:[{id:"url",title:"How does Moorings find its database? One setting in `/etc/moorings/moorings.env` contains everything. Under which **user name** does it sign in?",type:"answer_submitted",prompt:"User name",accept:["moorings"],see:{t:"From a click to a query",id:"s-from-a-click-to-a-query"},near:[{k:"ans",v:"postgres",html:"That would be the superuser. An application should never use it. Look between <code>//</code> and the colon."},{k:"ans",v:"harbour",html:"That is the name of the database, at the end of the line."}],hints:["Only root may read the settings: <code>sudo cat /etc/moorings/moorings.env</code>","Look at <code>DATABASE_URL</code>. The user name stands between <code>//</code> and the next colon.","It is <strong>moorings</strong>."],learnHtml:"Before Moorings can ask anything, it has to sign in to the database. It does this like you with <code>psql</code>: with a user name, a password, an address and the name of the database. All of it stands in one line.",answer:{v:"moorings"},titleHtml:"How does Moorings find its database? One setting in <code>/etc/moorings/moorings.env</code> contains everything. Under which <strong>user name</strong> does it sign in?"},{id:"pool",title:"Open the start page once. Then ask the database who is connected, in `pg_stat_activity`. How many connections has the user `moorings`?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"The connection pool",id:"s-the-connection-pool"},near:[{k:"ans",v:"1",html:"Is that your own connection? Look at the line with <code>moorings</code>."},{k:"ans",v:"0",html:"Load a page of Moorings first. It opens its connections when it needs them."}],hints:["First load the start page with <code>curl</code>, so that the application needs its connections.","<code>psql harbour -c &quot;SELECT usename, count(*) FROM pg_stat_activity GROUP BY usename&quot;</code>","The role <code>moorings</code> has <strong>3</strong> connections. The setting <code>DB_POOL</code> says the same."],learnHtml:"A thousand visitors do not mean a thousand connections. The application opens a few, and shares them out. The database can tell you who is connected.",answer:{v:"3"},titleHtml:"Open the start page once. Then ask the database who is connected, in <code>pg_stat_activity</code>. How many connections has the user <code>moorings</code>?"},{id:"many",title:"The start page shows 24 sailings. How many **queries** did it need? The journal of the application counts them",type:"answer_submitted",prompt:"Number",accept:["73"],see:{t:"Where do the queries come from?",id:"s-where-do-the-queries-come-from"},near:[{k:"ans",v:"24",html:"That is the number of sailings. How many queries does the line in the journal name?"},{k:"ans",v:"1",html:"Then the setting was changed already. What did it say before?"}],hints:["<code>curl -s https://moorings.harbourline.lab/ &gt; /dev/null</code>, then <code>journalctl -u moorings -n 1</code>","The end of the line says <code>queries=</code>.","There are <strong>73</strong>."],learnHtml:"Now the page that Lily finds slow. The application writes one line for each request, and at its end stands the number of queries. Guess first: how many would you need for one list?",answer:{v:"73"},titleHtml:"The start page shows 24 sailings. How many <strong>queries</strong> did it need? The journal of the application counts them"},{id:"same",title:"Open the trace of `GET /` in Wake, and look at the queries. The first one reads the list. How many queries follow for **each** single sailing?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"One question for each row",id:"s-one-question-for-each-row"},near:[{k:"ans",v:"73",html:"That is all of them together. How many belong to one single sailing?"},{k:"ans",v:"2",html:"Do not forget the ship. There are two ports as well."}],hints:["In Wake, open the newest <code>GET /</code>. It has 75 spans.","After <code>SELECT * FROM sailings</code> come: a ship, a port, a port. Then it begins again.","For each sailing there are <strong>3</strong> more queries. 1 + 24 x 3 = 73."],learnHtml:"73 is a strange number for 24 sailings. A trace shows each query in order. Look at the first four after the list, and you see a pattern.",answer:{v:"3"},titleHtml:"Open the trace of <code>GET /</code> in Wake, and look at the queries. The first one reads the list. How many queries follow for <strong>each</strong> single sailing?"},{id:"join",title:"Moorings can also ask once, with a `JOIN`. Change `BOARD_QUERY` to `join`, restart, and load the start page",type:"simulated_state",condition:"runs(BOARD_QUERY == join) && sinceTraceLike(same, /postgresql (GET|HEAD) \\/ 200/)",see:{t:"One question for each row",id:"s-one-question-for-each-row"},near:[{k:"if",cond:"has(/etc/moorings/moorings.env, /^BOARD_QUERY=join/m) && !runs(BOARD_QUERY == join)",html:"The file is right. The application reads it only at the start, so restart it."},{k:"if",cond:"runs(BOARD_QUERY == join)",html:"It is running. Now load the start page."},{k:"prog",name:"systemctl"}],hints:["<code>BOARD_QUERY=join</code> in <code>/etc/moorings/moorings.env</code>, then restart the application.","<code>sudo sed -i &#39;s/^BOARD_QUERY=.*/BOARD_QUERY=join/&#39; /etc/moorings/moorings.env</code>, then <code>sudo systemctl restart moorings</code>","Load the start page. In Wake, compare the time with the one before."],learnHtml:"The program has a better way built in: one query with a <code>JOIN</code>. In real life a programmer would have to change the code. Here one setting is enough.",answer:{cmds:["sudo sed -i 's/^BOARD_QUERY=.*/BOARD_QUERY=join/' /etc/moorings/moorings.env","sudo systemctl restart moorings","curl -s -o /dev/null -w '%{time_total}\\n' https://moorings.harbourline.lab/"]},titleHtml:"Moorings can also ask once, with a <code>JOIN</code>. Change <code>BOARD_QUERY</code> to <code>join</code>, restart, and load the start page"},{id:"slow",title:"Now the other page: ask for `/track?ref=HB-26-0147`. The journal warns about a slow query. Which table does it read?",type:"answer_submitted",prompt:"Table",accept:["tracking"],see:{t:"Where do the queries come from?",id:"s-where-do-the-queries-come-from"},near:[{k:"ans",v:"shipments",html:"This one is asked as well, but it is small. Read the line with <code>slow query</code>."},{k:"prog",name:"journalctl"}],hints:["<code>curl -s &#39;https://moorings.harbourline.lab/track?ref=HB-26-0147&#39;</code>, then read the journal.","<code>journalctl -u moorings -n 5</code>. The warning contains the text of the query. The table stands behind <code>FROM</code>.","It is the table <strong>tracking</strong>."],learnHtml:"The page for tracking has another illness. It sends few queries, but one of them takes long. Moorings writes a warning when a query needs more than 200 milliseconds.",answer:{v:"tracking"},titleHtml:"Now the other page: ask for <code>/track?ref=HB-26-0147</code>. The journal warns about a slow query. Which table does it read?"},{id:"plan",title:"Ask the database how it searches: `EXPLAIN SELECT * FROM tracking WHERE ref = 'HB-26-0147'`. Which kind of scan does it use?",type:"answer_submitted",prompt:"Kind of scan",accept:["Seq Scan","sequential scan","/^seq scan.*/","sequential"],see:{t:"Reading the whole table",id:"s-reading-the-whole-table"},near:[{k:"ans",v:"index scan",html:"That comes after the next task. Then you have done it already. What was it before?"},{k:"prog",name:"psql"}],hints:["<code>psql harbour -c &quot;EXPLAIN SELECT * FROM tracking WHERE ref = &#39;HB-26-0147&#39;&quot;</code>","The first words of the first line are the answer.","It is a <strong>Seq Scan</strong>: it reads all 60,000 rows, to find 20 of them."],learnHtml:"Ask the database how it wants to find the rows. <code>EXPLAIN</code> in front of a query shows the plan, without running it.",answer:{v:"Seq Scan"},titleHtml:"Ask the database how it searches: <code>EXPLAIN SELECT * FROM tracking WHERE ref = &#39;HB-26-0147&#39;</code>. Which kind of scan does it use?"},{id:"index",title:"Give the table an index on the column `ref`, and see the page become fast",type:"simulated_state",condition:"sql(SELECT count(*) >= 1 FROM pg_indexes WHERE tablename = 'tracking' AND indexdef LIKE '%ref%') && quick(track, 100)",see:{t:"Reading the whole table",id:"s-reading-the-whole-table"},near:[{k:"if",cond:"sql(SELECT count(*) >= 1 FROM pg_indexes WHERE tablename = 'tracking' AND indexdef LIKE '%ref%')",html:"The index is there. Now load <code>/track?ref=HB-26-0147</code> again, and look at the time."},{k:"if",cond:"sql(SELECT count(*) >= 2 FROM pg_indexes WHERE tablename = 'tracking')",html:"An index on another column does not help this search. It looks for <code>ref</code>."},{k:"prog",name:"psql"}],hints:["You know the command from the module about databases.","<code>psql harbour -c &quot;CREATE INDEX ON tracking (ref)&quot;</code>, then load the page again."],learnHtml:"Nobody reads a book from the first page to find one word. The table needs an index for the column that is searched. This takes one line.",answer:{cmds:['psql harbour -c "CREATE INDEX ON tracking (ref)"',"curl -s -o /dev/null -w '%{time_total}\\n' 'https://moorings.harbourline.lab/track?ref=HB-26-0147'"]},titleHtml:"Give the table an index on the column <code>ref</code>, and see the page become fast"},{id:"param",title:"Look at this query in Wake. The number of the shipment came from a visitor. What stands in the query **in its place**?",type:"answer_submitted",prompt:"Two signs",accept:["$1"],see:{t:"The value of the visitor",id:"s-the-value-of-the-visitor"},near:[{k:"ans",v:"HB-26-0147",html:"That is the value, in the tag <code>parameters</code>. What stands in the text of the query?"}],hints:["In Wake, open the newest trace of <code>GET /track</code>, and click a line of <code>postgresql</code>.","Look behind <code>WHERE ref =</code>. The number of the shipment is not there. It stands separately, in the tag <code>parameters</code>.","There stands <strong>$1</strong>, the placeholder for the first value."],learnHtml:"A visitor can type anything into the search field. Would he be able to change the query? The trace shows you what the database really gets.",answer:{v:"$1"},titleHtml:"Look at this query in Wake. The number of the shipment came from a visitor. What stands in the query <strong>in its place</strong>?"},{id:"rights",title:"What could a thief do with the account of the application? Sign in to the database like Moorings does, and try to delete all customers",detail:"`psql 'postgresql://...'` with the complete address from the settings",type:"simulated_state",condition:"failedLike(/delete\\s+from\\s+customers[^]*permission denied/i)",see:{t:"What may the application do?",id:"s-what-may-the-application-do"},near:[{k:"if",cond:"failedLike(/delete from customers[^]*foreign key/i)",html:"You did this as yourself, the owner of the table. Luckily other tables still needed the customers. Use the address of Moorings."},{k:"prog",name:"psql"}],hints:["Copy the complete value of <code>DATABASE_URL</code>, and give it to <code>psql</code>, in single quotes.","<code>psql &#39;postgresql://moorings:Slack-Water-31@127.0.0.1:5432/harbour&#39; -c &#39;DELETE FROM customers&#39;</code>","The answer must be <code>permission denied</code>."],learnHtml:"Imagine that somebody has read the settings file. He has the password now, and he signs in like Moorings does. See for yourself how far he gets. In this lab you may.",answer:{cmds:["psql 'postgresql://moorings:Slack-Water-31@127.0.0.1:5432/harbour' -c 'DELETE FROM customers'"]},titleHtml:"What could a thief do with the account of the application? Sign in to the database like Moorings does, and try to delete all customers",detailHtml:"<code>psql &#39;postgresql://...&#39;</code> with the complete address from the settings"},{id:"toomuch",title:"One right is too much. Moorings never deletes documents, but it could. Take the right `DELETE` on `documents` away from the role `moorings`",detail:"As the owner of the table, in your own `psql harbour`",type:"simulated_state",condition:"sql(SELECT NOT has_table_privilege('moorings', 'documents', 'DELETE') AND has_table_privilege('moorings', 'documents', 'SELECT') AND has_table_privilege('moorings', 'documents', 'INSERT'))",see:{t:"What may the application do?",id:"s-what-may-the-application-do"},near:[{k:"if",cond:"sql(SELECT NOT has_table_privilege('moorings', 'documents', 'SELECT'))",html:"Too much: now Moorings cannot even read the list. Give it back: <code>GRANT SELECT, INSERT ON documents TO moorings;</code>"},{k:"prog",name:"psql"}],hints:["You need the opposite of <code>GRANT</code>. You are the owner of the table, so do it in your own session.","<code>psql harbour -c &quot;REVOKE DELETE ON documents FROM moorings&quot;</code>"],learnHtml:"Reading customers would still be possible, and that is bad enough. But every right that is not needed is a present for a thief. Moorings adds documents and reads them. It never deletes one.",answer:{cmds:['psql harbour -c "REVOKE DELETE ON documents FROM moorings"']},titleHtml:"One right is too much. Moorings never deletes documents, but it could. Take the right <code>DELETE</code> on <code>documents</code> away from the role <code>moorings</code>",detailHtml:"As the owner of the table, in your own <code>psql harbour</code>"},{id:"down",title:"Check that you broke nothing: sign in as `nora` with `curl`, and get `/account` with the status 200",detail:"Password `Kettle-Harbour-4`",type:"simulated_state",condition:"sinceRawLike(toomuch, / \\/account [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*packing-list/)",see:{t:"What may the application do?",id:"s-what-may-the-application-do"},near:[{k:"if",cond:"sinceRawLike(toomuch, / \\/account [\\s\\S]*=>\\nHTTP\\/\\S+ 500/)",html:"An error 500. Read <code>journalctl -u moorings -n 3</code>: which right is missing?"},{k:"if",cond:"sinceRawLike(toomuch, / \\/account [\\s\\S]*=>\\nHTTP\\/\\S+ 302/)",html:"302 sends you to the sign-in page. Sign in with <code>-c jar.txt</code> first, then use <code>-b jar.txt</code>."},{k:"prog",name:"curl"}],hints:["<code>curl -s -c jar.txt -d &#39;user=nora&amp;password=Kettle-Harbour-4&#39; https://moorings.harbourline.lab/login</code>","<code>curl -i -b jar.txt https://moorings.harbourline.lab/account</code>"],learnHtml:"After every change of rights comes a test. An application without a right that it needs fails somewhere, and usually on a Friday evening. The account page reads the documents, so it is a good test.",answer:{cmds:["curl -s -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' https://moorings.harbourline.lab/login","curl -i -b jar.txt https://moorings.harbourline.lab/account"]},titleHtml:"Check that you broke nothing: sign in as <code>nora</code> with <code>curl</code>, and get <code>/account</code> with the status 200",detailHtml:"Password <code>Kettle-Harbour-4</code>"}],flags:[],quiz:[{id:"q1",prompt:"A list with 100 entries causes 101 queries. What is this called?",options:["A full backup","A connection pool","The N+1 problem","A deadlock between two programs"],correct:2,explanation:"One query for the list, and one more for each of the N entries. A JOIN fetches everything at once.",promptHtml:"A list with 100 entries causes 101 queries. What is this called?",optionsHtml:["A full backup","A connection pool","The N+1 problem","A deadlock between two programs"],explHtml:"One query for the list, and one more for each of the N entries. A JOIN fetches everything at once."},{id:"q2",prompt:"Why does an application keep some connections to the database open all the time?",options:["Because the data would be lost otherwise","So that nobody else can use the database at the same time","Because a new connection for each request costs time","To see changes in the tables at once"],correct:2,explanation:"Opening a connection means TCP, TLS and a sign-in. The pool lends an open one to each request.",promptHtml:"Why does an application keep some connections to the database open all the time?",optionsHtml:["Because the data would be lost otherwise","So that nobody else can use the database at the same time","Because a new connection for each request costs time","To see changes in the tables at once"],explHtml:"Opening a connection means TCP, TLS and a sign-in. The pool lends an open one to each request."},{id:"q3",prompt:"A search was fast with 1,000 rows and is slow with 60,000. What do you check first?",options:["Whether the table has a nice name","Whether the browser is up to date","Whether nginx has enough connections","Whether the column has an index"],correct:3,explanation:"Without an index, the database reads every row. That grows with the table. With an index it hardly grows at all.",promptHtml:"A search was fast with 1,000 rows and is slow with 60,000. What do you check first?",optionsHtml:["Whether the table has a nice name","Whether the browser is up to date","Whether nginx has enough connections","Whether the column has an index"],explHtml:"Without an index, the database reads every row. That grows with the table. With an index it hardly grows at all."},{id:"q4",prompt:"An attacker controls the application. What limits the damage in the database?",options:["The number of tables","The rights of its role","The encryption between nginx and the browser","A long name for the database"],correct:1,explanation:"He can do everything that this role may do, and no more. So give the role only what the application really needs.",promptHtml:"An attacker controls the application. What limits the damage in the database?",optionsHtml:["The number of tables","The rights of its role","The encryption between nginx and the browser","A long name for the database"],explHtml:"He can do everything that this role may do, and no more. So give the role only what the application really needs."},{id:"q5",prompt:"What does `$1` in a query mean?",options:["The first row of the result","The first user of the database","A price in dollars","A place for a value that is sent separately"],correct:3,explanation:"The text of the query and the value travel apart. So the value can never become a part of the command. This is the cure for SQL injection.",promptHtml:"What does <code>$1</code> in a query mean?",optionsHtml:["The first row of the result","The first user of the database","A price in dollars","A place for a value that is sent separately"],explHtml:"The text of the query and the value travel apart. So the value can never become a part of the command. This is the cure for SQL injection."}],groups:[{title:"The connection",checks:["url","pool"]},{title:"One page, many questions",checks:["many","same","join"]},{title:"One question, a whole table",checks:["slow","plan","index"]},{title:"Can it be trusted?",checks:["param","rights","toomuch","down"]}],walk:`<ol>
<li><code>sudo cat /etc/moorings/moorings.env</code>, line <code>DATABASE_URL</code>.</li>
<li><code>curl</code> the start page, then <code>psql harbour</code> with the query from the lesson.</li>
<li><code>journalctl -u moorings -n 1</code>. Look for <code>queries=</code>.</li>
<li>In Wake, open <code>GET /</code>. Read the queries after the first one, until the pattern repeats.</li>
<li>Change the setting, restart, load the page. Compare the time.</li>
<li>Put quotes around the address. Then read the journal.</li>
<li><code>EXPLAIN</code> in front of the query. It only plans, it does not run it.</li>
<li><code>CREATE INDEX ON tracking (ref);</code>, then load the page again.</li>
<li>Click the newest query on <code>tracking</code> in Wake.</li>
<li><code>psql &#39;postgresql://moorings:...@127.0.0.1:5432/harbour&#39; -c &#39;DELETE FROM customers&#39;</code></li>
<li><code>REVOKE DELETE ON documents FROM moorings;</code> in <code>psql harbour</code>.</li>
<li>Sign in with <code>curl -c jar.txt</code>, then <code>/account</code> with <code>-b jar.txt</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How an application connects to its database, and what a pool is</li>
<li>How to see all queries that one page sends</li>
<li>Two reasons for slow pages, and how to cure them: N+1 queries and a missing index</li>
<li>How much an application should be allowed to do in the database</li>
</ul>
<h2 id="s-from-a-click-to-a-query">From a click to a query</h2>
<p>The visitor clicks a link. The application turns this into a <strong>query</strong>, usually in SQL, and the answer into a page. For the database, all visitors look the same. It sees only one user: the application.</p>
<pre><code>browser            GET /track?ref=HB-26-0147
application        SELECT at, place, what FROM tracking WHERE ref = $1 ...
database           20 rows
</code></pre>
<p>The address of the database stands in the settings, often in one single line:</p>
<pre><code>DATABASE_URL=postgresql://moorings:PASSWORD@127.0.0.1:5432/harbour
              kind        user     password host      port name
</code></pre>
<p>Many programmers do not write SQL themselves. They use an <strong>ORM</strong> (object relational mapper), a library that makes the queries: <code>Sailing.objects.all()</code> instead of <code>SELECT * FROM sailings</code>. That is comfortable, but you no longer see how many queries there are. So it is important to know where to look.</p>
<h2 id="s-the-connection-pool">The connection pool</h2>
<p>Opening a connection to a database takes some milliseconds: TCP, encryption, sign-in. So an application opens a few connections when it starts, and lends them to its requests. This is the <strong>pool</strong>. In Moorings its size is <code>DB_POOL</code>.</p>
<p>You can see the connections in the database itself:</p>
<pre><code>SELECT usename, application_name, state, count(*)
FROM pg_stat_activity GROUP BY 1, 2, 3;
</code></pre>
<p>What others are doing is private: for the connections of <code>moorings</code>, the column <code>state</code> stays empty for you. A superuser sees <code>idle</code> there, which means that the connection is open and waits for work.</p>
<p>A database allows only a limited number of connections (<code>max_connections</code>, normally 100). Calculate before you start more copies: 10 copies with 4 processes each and a pool of 5 make 200. If the pool is too small, requests have to wait for a free connection. If it is too large, the database runs out of them.</p>
<h2 id="s-where-do-the-queries-come-from">Where do the queries come from?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Where you look</th>
<th>What you see</th>
</tr>
</thead>
<tbody><tr>
<td>a trace (Wake)</td>
<td>every query of one page, in order, with its time</td>
</tr>
<tr>
<td>the log of the application</td>
<td>the number of queries, and slow ones</td>
</tr>
<tr>
<td>the log of the database (<code>log_statement</code>, <code>log_min_duration_statement</code>)</td>
<td>everything from all programs</td>
</tr>
</tbody></table></div>
<p>In Wake, click a span of <code>postgresql</code>. The operation is the text of the query, and the tag <code>rows</code> tells how many rows came back.</p>
<h2 id="s-one-question-for-each-row">One question for each row</h2>
<p>The page shows 24 sailings. A program can do it like this:</p>
<pre><code>sailings = &quot;SELECT * FROM sailings&quot;              1 query
for each sailing:
    &quot;SELECT name FROM ships WHERE id = ...&quot;      24 queries
    &quot;SELECT name FROM ports WHERE code = ...&quot;    24 queries for the origin
    &quot;SELECT name FROM ports WHERE code = ...&quot;    24 queries for the destination
</code></pre>
<p>Each query takes only one or two milliseconds. Together they take more than a tenth of a second, and with 1,000 sailings the page would be dead. This is the <strong>N+1 problem</strong>: 1 query for the list, and N more for its entries. It hides well, because it is fast on the computer of the programmer with his five rows.</p>
<p>The cure is one query that brings everything. You know <code>JOIN</code> from the module about databases:</p>
<pre><code>SELECT s.id, h.name AS ship, o.name AS origin, d.name AS destination, ...
FROM sailings s
JOIN ships h ON h.id = s.ship_id
JOIN ports o ON o.code = s.origin
JOIN ports d ON d.code = s.destination;
</code></pre>
<h2 id="s-reading-the-whole-table">Reading the whole table</h2>
<p>A second reason: the query is only one, but the database has to read every row to answer it. <code>EXPLAIN</code> shows the plan:</p>
<pre><code>EXPLAIN SELECT * FROM tracking WHERE ref = &#39;HB-26-0147&#39;;
 Seq Scan on tracking  (cost=0.00..1250.00 rows=20 width=...)
</code></pre>
<p><strong>Seq Scan</strong> (sequential scan) means: read everything from the first to the last row. With an <strong>index</strong> the database jumps to the right place, like you do with the index at the end of a book:</p>
<pre><code>CREATE INDEX ON tracking (ref);
</code></pre>
<p>An index costs space, and each <code>INSERT</code> becomes a little slower. So you make one for columns that are searched often, and not for all of them.</p>
<p>Other ways to take work from a database: a cache (lab 5), work that is done later (lab 9), and a <strong>replica</strong>, a second database that copies the first one and answers reading queries. Writing goes only to the first one, so a replica can be a moment behind.</p>
<h2 id="s-the-value-of-the-visitor">The value of the visitor</h2>
<p>The number of the shipment comes from a visitor, and a visitor can type anything. If the program glued his text into the query, he could change the query itself. That is <strong>SQL injection</strong>. Moorings sends the text and the value separately. In the text stands only a placeholder: <code>$1</code> in PostgreSQL, <code>?</code> or <code>%s</code> in many libraries. This is called a <strong>parameterized query</strong>. In a trace you can check it: the text of the query must never contain what the visitor typed.</p>
<h2 id="s-what-may-the-application-do">What may the application do?</h2>
<p>The application signs in as the role <code>moorings</code>. Whoever takes over the application has the rights of this role. So the question is: what could he do with it?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Bad</th>
<th>Good</th>
</tr>
</thead>
<tbody><tr>
<td>the application is the owner of the tables, or even superuser</td>
<td>the tables belong to somebody else</td>
</tr>
<tr>
<td><code>GRANT ALL ON ALL TABLES</code></td>
<td>only the needed rights, table by table</td>
</tr>
<tr>
<td>one role for all programs</td>
<td>one role for each program</td>
</tr>
</tbody></table></div>
<p><code>\\dp TABLE</code> in <code>psql</code> shows the rights as letters: <code>r</code> read (SELECT), <code>a</code> add (INSERT), <code>w</code> write (UPDATE), <code>d</code> delete. <code>REVOKE DELETE ON documents FROM moorings;</code> takes one away. After such a change, test the application. You will notice quickly if it needed the right.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/using-explain.html" target="_blank" rel="noopener noreferrer">PostgreSQL: Using EXPLAIN</a></li>
<li><a href="https://www.postgresql.org/docs/16/ddl-priv.html" target="_blank" rel="noopener noreferrer">PostgreSQL: Privileges</a></li>
<li><a href="https://docs.djangoproject.com/en/stable/topics/db/optimization/" target="_blank" rel="noopener noreferrer">Django: Database access optimization</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: Query parameterization</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"09-queues-and-workers",title:"Queues and background jobs",summary:"Customers wait two seconds after each booking, because the portal makes a PDF first. Move slow work into a queue, wake up a worker that nobody started, and deal with a job that can never succeed.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["queue","worker","background job","retry","dead letter","systemd"],objectives:["Decide which work a visitor should wait for","Run a worker beside an application","Watch and empty a queue","Handle jobs that fail"],standards:{cwe:["CWE-400","CWE-770"],nist:["SP 800-204"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","wake","tide","editor","files","guide"],open:["terminal","wake"],banner:!1,notify:{title:"From Lily: customers press Book twice",body:"After Book it takes forever, so some people press the button again. We book twice, and they are angry. Martin has started to build something with a worker, but he is on holiday this week. Can you finish it? The sudo password is shellschool.",icon:"wake"},arch:{worker:"stopped",disabled:["moorings-worker"]},sql:{run:"INSERT INTO jobs (kind, target, created_at) VALUES ('confirmation', '1', '2026-11-16 08:01:00+00'), ('confirmation', '2', '2026-11-16 08:02:00+00'), ('confirmation', 'broken-17', '2026-11-16 08:07:00+00'), ('report', '46', '2026-11-16 09:00:00+00'), ('confirmation', '3', '2026-11-16 10:15:00+00'), ('confirmation', '4', '2026-11-17 07:31:00+00'), ('confirmation', '5', '2026-11-17 11:12:00+00'), ('confirmation', '6', '2026-11-17 13:40:00+00')"}},checks:[{id:"book",title:"Make a booking like a customer: sign in as `nora`, and book 300 kg of pine on sailing 5",detail:"Password `Kettle-Harbour-4`. In Tidebrowser, or with `curl`: `POST /bookings` with `sailing_id`, `cargo` and `weight_kg`",type:"simulated_state",condition:"rawLike(/^POST \\/bookings [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*We have sent you the confirmation/)",see:{t:"Do not let people wait",id:"s-do-not-let-people-wait"},near:[{k:"if",cond:"rawLike(/^POST \\/bookings [\\s\\S]*=>\\nHTTP\\/\\S+ 303/)",html:"You are not signed in. Sign in first, and send the cookie with <code>-b jar.txt</code>."},{k:"if",cond:"rawLike(/^POST \\/bookings [\\s\\S]*=>\\nHTTP\\/\\S+ 422/)",html:"A value is missing or wrong. The page says which one."},{k:"prog",name:"curl"}],hints:["In Tidebrowser: open <code>https://moorings.harbourline.lab/login</code>. After the sign-in, go to <code>Sailings</code> and click number 5.","In the terminal: <code>curl -s -c jar.txt -d &#39;user=nora&amp;password=Kettle-Harbour-4&#39; https://moorings.harbourline.lab/login</code>","Then <code>curl -s -b jar.txt -d &#39;sailing_id=5&amp;cargo=pine&amp;weight_kg=300&#39; -w &#39;%{time_total}\\n&#39; https://moorings.harbourline.lab/bookings</code>"],learnHtml:"Stand in the place of the customer first. You can do it in the browser: sign in, click sailing 5, fill in the form. Or you use the terminal, where you also see the time.",answer:{cmds:["curl -s -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' https://moorings.harbourline.lab/login","curl -s -b jar.txt -d 'sailing_id=5&cargo=pine&weight_kg=300' -w '%{time_total}\\n' https://moorings.harbourline.lab/bookings"]},titleHtml:"Make a booking like a customer: sign in as <code>nora</code>, and book 300 kg of pine on sailing 5",detailHtml:"Password <code>Kettle-Harbour-4</code>. In Tidebrowser, or with <code>curl</code>: <code>POST /bookings</code> with <code>sailing_id</code>, <code>cargo</code> and <code>weight_kg</code>"},{id:"long",title:"Open the trace of `POST /bookings` in Wake. Which step inside of Moorings took the most time?",type:"answer_submitted",prompt:"Name of the step",accept:["make the PDF","make pdf","the pdf","pdf"],see:{t:"Do not let people wait",id:"s-do-not-let-people-wait"},near:[{k:"ans",v:"send the mail",html:"This is the second longest. Compare the two numbers."},{k:"ans",v:"postgresql",html:"Its bars are tiny. Look at the long ones."}],hints:["Open the trace of <code>POST /bookings</code> in Wake.","Two long bars belong to steps inside of Moorings. Compare their times.","The longest step is to <strong>make the PDF</strong>."],learnHtml:"More than two seconds for one click. The trace shows where they went. The database needed almost nothing. So more memory or a faster database would not help at all.",answer:{v:"make the PDF"},titleHtml:"Open the trace of <code>POST /bookings</code> in Wake. Which step inside of Moorings took the most time?"},{id:"table",title:"Martin's queue is a table in the database: `jobs`. How many jobs are `waiting` in it?",type:"answer_submitted",prompt:"Number",accept:["8","eight"],see:{t:"The life of a job",id:"s-the-life-of-a-job"},near:[{k:"prog",name:"psql"}],hints:["<code>psql harbour -c &quot;SELECT id, kind, target, status FROM jobs&quot;</code>","Count only those with the status <code>waiting</code>.","There are <strong>8</strong>."],learnHtml:"Martin has built a queue already. It is a table, and the tests of the last days are still in it. A queue with waiting jobs and nobody who works on them is a common sight.",answer:{v:"8"},titleHtml:"Martin&#39;s queue is a table in the database: <code>jobs</code>. How many jobs are <code>waiting</code> in it?"},{id:"since",title:"On which day in November was the oldest of them put into the queue?",type:"answer_submitted",prompt:"Day",accept:["16","16 november","2026-11-16","16th"],see:{t:"Who watches the queue?",id:"s-who-watches-the-queue"},near:[{k:"ans",v:"18",html:"That is today. Look for the oldest job."},{k:"ans",v:"17",html:"There is an older one."}],hints:["The column is <code>created_at</code>.","<code>psql harbour -c &quot;SELECT min(created_at) FROM jobs WHERE status = &#39;waiting&#39;&quot;</code>","The oldest one came on the <strong>16</strong>th of November. Today is the 18th. So nobody has worked for two days."],learnHtml:"The number alone does not tell whether something is wrong. Eight jobs can be normal on a busy morning. The age of the oldest job tells much more.",answer:{v:"16"},titleHtml:"On which day in November was the oldest of them put into the queue?"},{id:"worker",title:"Nobody works on them. The worker is a service of its own: `moorings-worker`. Start it, and look at its log until the queue is empty",type:"simulated_state",condition:"appup(moorings-worker) && sql(SELECT count(*) = 0 FROM jobs WHERE status IN ('waiting', 'running')) && typed(/journalctl.*moorings-worker|psql.*jobs/)",see:{t:"Queue and worker",id:"s-queue-and-worker"},near:[{k:"if",cond:"appup(moorings-worker)",html:"The worker is running. Give it a moment, then look at its log with <code>journalctl -u moorings-worker</code>."},{k:"prog",name:"systemctl"}],hints:["<code>sudo systemctl start moorings-worker</code>","<code>journalctl -u moorings-worker</code>, some seconds later. Or ask the table again.","Repeat <code>psql harbour -c &quot;SELECT status, count(*) FROM jobs GROUP BY status&quot;</code> until nothing is waiting."],learnHtml:"The worker is a program of its own, with its own unit. It takes the jobs out of the table, one after the other. Start it, and watch it work.",answer:{cmds:["sudo systemctl start moorings-worker","sleep 3","journalctl -u moorings-worker --no-pager",'psql harbour -c "SELECT status, count(*) FROM jobs GROUP BY status"']},titleHtml:"Nobody works on them. The worker is a service of its own: <code>moorings-worker</code>. Start it, and look at its log until the queue is empty"},{id:"enable",title:"Make sure that it also starts after the next restart of web01",type:"simulated_state",condition:"enabled(moorings-worker)",see:{t:"Queue and worker",id:"s-queue-and-worker"},near:[{k:"prog",name:"systemctl"}],hints:["<code>systemctl is-enabled moorings-worker</code> says <code>disabled</code>.","<code>sudo systemctl enable moorings-worker</code>"],learnHtml:"Why was it off? Probably web01 was restarted, and nobody had told the system to start the worker, too. You had the same problem in lab 3.",answer:{cmds:["sudo systemctl enable moorings-worker"]},titleHtml:"Make sure that it also starts after the next restart of web01"},{id:"failed",title:"One job failed for good. Read its `last_error` in the table. How many `attempts` did the worker make?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"When a job fails",id:"s-when-a-job-fails"},near:[{k:"ans",v:"1",html:"That is the number of failed jobs. How often was this one tried?"},{k:"prog",name:"psql"}],hints:["<code>psql harbour -c &quot;SELECT * FROM jobs WHERE status = &#39;failed&#39;&quot;</code>","Look at the column <code>attempts</code>.","The worker tried it <strong>3</strong> times, and then gave up."],learnHtml:"Seven jobs are done. One is not, and the worker has put it aside so that the others could go on. The table knows what happened.",answer:{v:"3"},titleHtml:"One job failed for good. Read its <code>last_error</code> in the table. How many <code>attempts</code> did the worker make?"},{id:"repair",title:"The `target` of this job should have been booking `6`. Correct it, and put the job back into the queue: `status` is `waiting`, `attempts` is 0",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM jobs WHERE created_at = '2026-11-16 08:07:00+00' AND target = '6' AND status = 'done')",see:{t:"When a job fails",id:"s-when-a-job-fails"},near:[{k:"if",cond:"sql(SELECT count(*) > 1 FROM jobs WHERE status = 'failed')",html:"There are more failed jobs than before. Did your UPDATE change all rows? You need a <code>WHERE</code>."},{k:"if",cond:"sql(SELECT count(*) = 1 FROM jobs WHERE target = '6' AND status = 'waiting')",html:"It is in the queue again. Is the worker running? Give it a moment."},{k:"prog",name:"psql"}],hints:["One <code>UPDATE</code> can change several columns: <code>SET target = &#39;6&#39;, status = ..., attempts = ...</code>","<code>psql harbour -c &quot;UPDATE jobs SET target = &#39;6&#39;, status = &#39;waiting&#39;, attempts = 0 WHERE status = &#39;failed&#39;&quot;</code>","Then wait a moment. The worker finds it by itself."],learnHtml:"The error says: there is no booking <code>broken-17</code>. Trying again would never help. Lily knows the right number: booking 6. Correct the job, and give it back to the worker.",answer:{cmds:[`psql harbour -c "UPDATE jobs SET target = '6', status = 'waiting', attempts = 0 WHERE status = 'failed'"`,"sleep 2",'psql harbour -c "SELECT id, target, status, attempts FROM jobs ORDER BY id"']},titleHtml:"The <code>target</code> of this job should have been booking <code>6</code>. Correct it, and put the job back into the queue: <code>status</code> is <code>waiting</code>, <code>attempts</code> is 0"},{id:"switch",title:"Now let Moorings use the queue: `JOBS=queue`, and restart the application",type:"simulated_state",condition:"runs(JOBS == queue)",see:{t:"Queue and worker",id:"s-queue-and-worker"},near:[{k:"if",cond:"has(/etc/moorings/moorings.env, /^JOBS=queue/m) && !runs(JOBS == queue)",html:"The file is right. Restart <code>moorings</code>, so that it reads the setting."},{k:"prog",name:"systemctl"}],hints:["The setting is <code>JOBS</code> in <code>/etc/moorings/moorings.env</code>.","<code>sudo sed -i &#39;s/^JOBS=.*/JOBS=queue/&#39; /etc/moorings/moorings.env</code>, then <code>sudo systemctl restart moorings</code>"],learnHtml:"The queue works, the worker works. Only the portal still does everything by itself. One setting changes that.",answer:{cmds:["sudo sed -i 's/^JOBS=.*/JOBS=queue/' /etc/moorings/moorings.env","sudo systemctl restart moorings"]},titleHtml:"Now let Moorings use the queue: <code>JOBS=queue</code>, and restart the application"},{id:"fast",title:"Book once more, 200 kg of pine on sailing 5. The customer must not wait for the PDF",type:"simulated_state",condition:"sinceRawLike(switch, /^POST \\/bookings [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*comes by mail in a few minutes/)",see:{t:"Do not let people wait",id:"s-do-not-let-people-wait"},near:[{k:"if",cond:"sinceRawLike(switch, /^POST \\/bookings [\\s\\S]*=>\\nHTTP\\/\\S+ 303/)",html:"You are not signed in any more. Sign in again."},{k:"prog",name:"curl"}],hints:["The same booking as in the first task, with 200 kg.","<code>curl -s -b jar.txt -d &#39;sailing_id=5&amp;cargo=pine&amp;weight_kg=200&#39; -w &#39;%{time_total}\\n&#39; https://moorings.harbourline.lab/bookings</code>"],learnHtml:"Stand in the place of the customer once more. The booking is the same, the feeling is not. In Wake you find two traces now: the short one of the customer, and the long one of the worker.",answer:{cmds:["curl -s -b jar.txt -d 'sailing_id=5&cargo=pine&weight_kg=200' -w '%{time_total}\\n' https://moorings.harbourline.lab/bookings"]},titleHtml:"Book once more, 200 kg of pine on sailing 5. The customer must not wait for the PDF"},{id:"report",title:"Do you remember `/report`, which ran into a 504? Ask for it again",type:"simulated_state",condition:"sinceTraceLike(switch, /(GET|HEAD) \\/report 200/)",see:{t:"Do not let people wait",id:"s-do-not-let-people-wait"},near:[{k:"if",cond:"sinceTraceLike(switch, /\\/report 504/)",html:"Still 504. Does the application use the queue? Look at <code>JOBS</code>, and restart it."},{k:"prog",name:"curl"}],hints:["Ask for the page as you did in lab 3.","<code>curl -i https://moorings.harbourline.lab/report</code>"],learnHtml:"In lab 3 you gave the report 120 seconds, and the visitor had to wait more than a minute. That was a plaster. Now you see the real cure.",answer:{cmds:["curl -i https://moorings.harbourline.lab/report"]},titleHtml:"Do you remember <code>/report</code>, which ran into a 504? Ask for it again"},{id:"apart",title:"Stop the worker, then book again. The portal does not notice. Which status does the new job have now?",type:"answer_submitted",prompt:"Status",accept:["waiting"],see:{t:"Queue and worker",id:"s-queue-and-worker"},near:[{k:"ans",v:"done",html:"Then the worker was still running. Stop it first, then make a new job."}],hints:["<code>sudo systemctl stop moorings-worker</code>, then book again, or ask for <code>/report</code>.","<code>psql harbour -c &quot;SELECT id, kind, status FROM jobs ORDER BY id DESC LIMIT 3&quot;</code>","The new job is <strong>waiting</strong>."],learnHtml:"Now the test for the decoupling. Without the worker, the portal must go on as if nothing had happened. That is good for the customers, and it is dangerous for you.",answer:{v:"waiting"},titleHtml:"Stop the worker, then book again. The portal does not notice. Which status does the new job have now?"},{id:"watch",title:"Nobody would see that. The page `/metrics` has a number for it. What is the name of this number?",type:"answer_submitted",prompt:"Name",accept:["jobs_waiting","/^jobs_waiting( \\d+)?$/"],see:{t:"Who watches the queue?",id:"s-who-watches-the-queue"},near:[{k:"prog",name:"curl"}],hints:["<code>curl https://moorings.harbourline.lab/metrics</code>","Look for a line about jobs. Lines with <code>#</code> are explanations.","The number is called <strong>jobs_waiting</strong>."],learnHtml:"The customer got a friendly page, and the mail never comes. Someone has to count the waiting jobs, day and night. A monitoring system does it, and it reads the numbers from a page like this one.",answer:{v:"jobs_waiting"},titleHtml:"Nobody would see that. The page <code>/metrics</code> has a number for it. What is the name of this number?"},{id:"end",after:"watch",title:"Start the worker again, and leave an empty queue",type:"simulated_state",condition:"appup(moorings-worker) && runs(JOBS == queue) && sql(SELECT count(*) = 0 FROM jobs WHERE status IN ('waiting', 'running'))",see:{t:"Queue and worker",id:"s-queue-and-worker"},near:[{k:"if",cond:"appup(moorings-worker)",html:"It is running. Give it a moment to empty the queue."},{k:"prog",name:"systemctl"}],hints:["<code>sudo systemctl start moorings-worker</code>","Wait a moment, then count the waiting jobs again."],learnHtml:"Leave everything as you would like to find it: the worker is running, and nothing waits.",answer:{cmds:["sudo systemctl start moorings-worker","sleep 2",'psql harbour -c "SELECT status, count(*) FROM jobs GROUP BY status"']},titleHtml:"Start the worker again, and leave an empty queue"}],flags:[],quiz:[{id:"q1",prompt:"Which work belongs into a queue?",options:["Checking the password at the sign-in","Making a PDF and sending it by mail","Reading the price that the page shows","Choosing the language of the page"],correct:1,explanation:"The customer does not need the PDF to go on. The others are needed for the answer itself.",promptHtml:"Which work belongs into a queue?",optionsHtml:["Checking the password at the sign-in","Making a PDF and sending it by mail","Reading the price that the page shows","Choosing the language of the page"],explHtml:"The customer does not need the PDF to go on. The others are needed for the answer itself."},{id:"q2",prompt:"The worker has been off for two days. What happened to the jobs?",options:["They were waiting in the queue","The application did them","The visitors saw an error","They were lost when the worker stopped"],correct:0,explanation:"This is the strength of a queue: work survives a break. It is also the danger, because nobody notices without a number that is watched.",promptHtml:"The worker has been off for two days. What happened to the jobs?",optionsHtml:["They were waiting in the queue","The application did them","The visitors saw an error","They were lost when the worker stopped"],explHtml:"This is the strength of a queue: work survives a break. It is also the danger, because nobody notices without a number that is watched."},{id:"q3",prompt:"Why does a worker give up a job after some attempts?",options:["It could block all the others","So that the customer has to book again","Because the database allows only three changes","To save space in the table"],correct:0,explanation:"Such a job goes aside, to the failed ones, and a person looks at it. The others go on.",promptHtml:"Why does a worker give up a job after some attempts?",optionsHtml:["It could block all the others","So that the customer has to book again","Because the database allows only three changes","To save space in the table"],explHtml:"Such a job goes aside, to the failed ones, and a person looks at it. The others go on."},{id:"q4",prompt:"A worker crashes after sending a mail, but before it marks the job as done. What happens at the next start?",options:["The queue is emptied, and all waiting jobs are lost","Nothing, because the queue saw the mail","The mail is deleted","The mail is sent a second time"],correct:3,explanation:"Most queues promise: at least once. So a job must be made so that doing it twice does no harm.",promptHtml:"A worker crashes after sending a mail, but before it marks the job as done. What happens at the next start?",optionsHtml:["The queue is emptied, and all waiting jobs are lost","Nothing, because the queue saw the mail","The mail is deleted","The mail is sent a second time"],explHtml:"Most queues promise: at least once. So a job must be made so that doing it twice does no harm."},{id:"q5",prompt:"What is the advantage of a worker as a program of its own?",options:["Its log is shorter","It needs no settings and no rights in the database","The portal goes on without it","It is always faster than the application"],correct:2,explanation:"Both sides know only the queue. You can also start more workers when there is a lot to do.",promptHtml:"What is the advantage of a worker as a program of its own?",optionsHtml:["Its log is shorter","It needs no settings and no rights in the database","The portal goes on without it","It is always faster than the application"],explHtml:"Both sides know only the queue. You can also start more workers when there is a lot to do."}],groups:[{title:"The long wait",checks:["book","long"]},{title:"The forgotten queue",checks:["table","since","worker","enable"]},{title:"The job that never works",checks:["failed","repair"]},{title:"Use it",checks:["switch","fast","report"]},{title:"Who notices?",checks:["apart","watch","end"]}],walk:`<ol>
<li>In the browser: sign in, click a sailing, fill in the form. Or with <code>curl -b jar.txt -d &#39;sailing_id=5&amp;cargo=pine&amp;weight_kg=300&#39; .../bookings</code></li>
<li>Compare the bars. The names of the steps stand behind <code>moorings</code>.</li>
<li><code>psql harbour -c &quot;SELECT status, count(*) FROM jobs GROUP BY status&quot;</code></li>
<li><code>min(created_at)</code>, or sort by this column.</li>
<li><code>sudo systemctl start moorings-worker</code>, then <code>journalctl -u moorings-worker -f</code>. <code>Ctrl+C</code> ends it.</li>
<li><code>enable</code> and <code>start</code> are two different things.</li>
<li><code>SELECT * FROM jobs WHERE status = &#39;failed&#39;;</code></li>
<li>One <code>UPDATE</code> with three columns, and with <code>WHERE id = ...</code>.</li>
<li>Change the setting, restart <code>moorings</code>. The worker can go on.</li>
<li>The same booking as before. Compare the trace.</li>
<li><code>curl -i https://moorings.harbourline.lab/report</code></li>
<li>Stop the worker, book, and look into the table.</li>
<li><code>curl https://moorings.harbourline.lab/metrics</code></li>
<li>Start the worker, and look into the table once more.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which work a visitor should wait for, and which work can be done later</li>
<li>How a queue and a worker fit together</li>
<li>What happens to jobs that fail</li>
<li>What to watch, so that a silent queue does not become a problem</li>
</ul>
<h2 id="s-do-not-let-people-wait">Do not let people wait</h2>
<p>A customer books. Moorings writes the booking into the database (2 milliseconds), makes a PDF (1400), sends a mail (900), and only then says &quot;thank you&quot;. For the customer nothing happens for more than two seconds. Many press the button a second time.</p>
<p>He does not need the PDF to go on. So Moorings can say &quot;thank you, the confirmation comes by mail&quot;, and do the rest afterwards.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Needed for the answer: do it now</th>
<th>Not needed: do it later</th>
</tr>
</thead>
<tbody><tr>
<td>check the password</td>
<td>send mails</td>
</tr>
<tr>
<td>store the booking</td>
<td>make PDFs, resize pictures</td>
</tr>
<tr>
<td>read what the page shows</td>
<td>reports, exports, backups</td>
</tr>
<tr>
<td>check if there is space on the ship</td>
<td>tell other systems about it</td>
</tr>
</tbody></table></div>
<p>Work that is done while the visitor waits is <strong>synchronous</strong>. Work that is done later is <strong>asynchronous</strong>.</p>
<p>There is a second reason. A process that makes PDFs cannot serve anybody else in the meantime. Ten bookings at the same time could stop the portal.</p>
<h2 id="s-queue-and-worker">Queue and worker</h2>
<pre><code>visitor --&gt; application --&gt; [ job 41 | job 42 | job 43 ] --&gt; worker --&gt; PDF, mail
             &quot;thank you&quot;              queue
</code></pre>
<ul>
<li>The application puts a <strong>job</strong> into the <strong>queue</strong>. A job is a small note: <em>send the confirmation for booking 7</em>. That takes a millisecond.</li>
<li>A <strong>worker</strong> is another program. It takes one job after the other out of the queue, and does it.</li>
<li>If there is too much to do, you start more workers. The application does not notice.</li>
</ul>
<p>Both sides know only the queue. The worker may stop, crash or be updated, and the portal goes on. The jobs wait. This is called <strong>decoupling</strong>.</p>
<p>A queue can be many things:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td>a table in the database</td>
<td>the way of Moorings. Simple, and enough for many companies</td>
</tr>
<tr>
<td>a fast store in memory</td>
<td>Redis, with libraries such as Celery, Sidekiq or RQ</td>
</tr>
<tr>
<td>a <strong>message broker</strong></td>
<td>RabbitMQ, Kafka, or the queue service of a cloud</td>
</tr>
</tbody></table></div>
<p>In a table, several workers must not take the same job. PostgreSQL has <code>SELECT ... FOR UPDATE SKIP LOCKED</code> for this: take the next row that nobody else holds.</p>
<h2 id="s-the-life-of-a-job">The life of a job</h2>
<p>In Moorings, the table <code>jobs</code> has these columns:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>kind</code>, <code>target</code></td>
<td>what to do, and for which booking or report</td>
</tr>
<tr>
<td><code>status</code></td>
<td><code>waiting</code>, <code>running</code>, <code>done</code> or <code>failed</code></td>
</tr>
<tr>
<td><code>attempts</code></td>
<td>how often a worker has tried</td>
</tr>
<tr>
<td><code>last_error</code></td>
<td>why it did not work the last time</td>
</tr>
<tr>
<td><code>created_at</code>, <code>finished_at</code></td>
<td>when it came, and when it was done</td>
</tr>
</tbody></table></div>
<pre><code>SELECT id, kind, target, status, attempts, last_error FROM jobs ORDER BY id;
</code></pre>
<h2 id="s-when-a-job-fails">When a job fails</h2>
<p>Some failures go away by themselves: the mail server was busy, the network was gone for a second. So a worker <strong>tries again</strong>, usually with a growing pause. Others never go away: a booking that does not exist will not exist tomorrow either. Such a job is called a <strong>poison message</strong>. If the worker tried it for ever, it would never get to the others.</p>
<p>So after some attempts the job is put aside. Many systems have a separate queue for this, the <strong>dead letter queue</strong>. In Moorings the job gets the status <code>failed</code>. Then a person has to look: read the error, repair the cause, and put the job back.</p>
<p>One more rule. A worker can crash in the worst moment: the mail is out, but the job is not marked as done. After the restart it will be done again. Almost all queues promise <strong>at least once</strong>, and not <em>exactly once</em>. So write jobs in such a way that doing them twice does no harm. You know this from the API lab: idempotent.</p>
<h2 id="s-who-watches-the-queue">Who watches the queue?</h2>
<p>A queue hides problems. If the worker is off, the portal looks healthy. Nobody sees an error, and customers wait for mails that never come. So measure two numbers, and raise an alarm:</p>
<ul>
<li>how many jobs are waiting</li>
<li>how old the oldest one is</li>
</ul>
<p>The first one stands at <code>/metrics</code> of Moorings. You will learn more about such numbers in the lab about logs.</p>
<p>A queue is also a place that attackers think about. If one cheap request starts one minute of work, a thousand requests start a thousand minutes. So limit who can start expensive jobs, and how many.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.postgresql.org/docs/16/sql-select.html#SQL-FOR-UPDATE-SHARE" target="_blank" rel="noopener noreferrer">PostgreSQL: SELECT ... SKIP LOCKED</a></li>
<li><a href="https://www.rabbitmq.com/tutorials/tutorial-two-python" target="_blank" rel="noopener noreferrer">RabbitMQ: Work queues</a></li>
<li><a href="https://www.enterpriseintegrationpatterns.com/patterns/messaging/DeadLetterChannel.html" target="_blank" rel="noopener noreferrer">Enterprise Integration Patterns: Dead Letter Channel</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"10-files-and-storage",title:"Files and object storage",summary:"Customers hand in papers, and half of the time the papers are gone again. Move them from the disks of the servers into an object storage, give out links that end by themselves, and close a bucket that the whole world can read.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["upload","object storage","bucket","presigned url","access control"],objectives:["Say why files do not belong on the disk of an application server","Store and list objects in a bucket","Make a link that expires","Find and close a public bucket"],standards:{cwe:["CWE-732","CWE-552","CWE-434"],owasp:["A01:2021","A05:2021"],mitre_attack:["T1530"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","wake","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Nora: where is my packing list?",body:"I uploaded a paper, clicked on it, and the portal said: the file is not here. I clicked again, and there it was. Do you play dice? (Martin says: we have two copies of Moorings now, and each has a folder of its own, as if they were on two computers. There is also a new object storage, barrel.harbourline.lab.)",icon:"files"},arch:{apps:2,disks:!0,nginx:`# Moorings, the customer portal
upstream moorings_app {
    server 127.0.0.1:8001;
    server 127.0.0.1:8002;
}

server {
    listen 80;
    server_name moorings.harbourline.lab;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name moorings.harbourline.lab;
    ssl_certificate     /etc/ssl/certs/moorings.pem;
    ssl_certificate_key /etc/ssl/private/moorings.key;
    access_log /var/log/nginx/moorings.access.log;
    error_log  /var/log/nginx/moorings.error.log;

    location /static/ {
        root /srv/www/moorings;
    }

    location / {
        proxy_pass http://moorings_app;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
`,barrel:{buckets:{papers:{policy:"private",objects:{}},"web-assets":{policy:"public-read",objects:{"logo.svg":`<svg xmlns="http://www.w3.org/2000/svg"/>
`,"prices-2026.txt":`Prices 2026

From 0.38 per kg, at least 45.00
`}},"old-exports":{policy:"public-list",age:240,objects:{"2025/customers-march.csv":`id,name,email,credit_limit
1,Northwind Tea,hello@northwindtea.example,20000
2,Baltic Timber,orders@baltictimber.example,45000
3,Hansa Glass,versand@hansaglass.example,15000
`,"2025/readme.txt":`Exports for the auditors. Can be deleted after June 2025. Martin
`}}}}}},checks:[{id:"dice",title:"Sign in as `nora` with `curl`, and ask for her paper `/documents/1` four times. Sometimes it is there, sometimes not",detail:"Password `Kettle-Harbour-4`",type:"simulated_state",condition:"rawLike(/ \\/documents\\/1 [\\s\\S]*moorings_sid[\\s\\S]*=>\\nHTTP\\/\\S+ 200/) && rawLike(/ \\/documents\\/1 [\\s\\S]*moorings_sid[\\s\\S]*=>\\nHTTP\\/\\S+ 404/)",see:{t:"Three kinds of files",id:"s-three-kinds-of-files"},near:[{k:"if",cond:"rawLike(/ \\/documents\\/1 [\\s\\S]*=>\\nHTTP\\/\\S+ 302/)",html:"302 means that you are not signed in. Send the cookie with <code>-b jar.txt</code>."},{k:"prog",name:"curl"}],hints:["Sign in first: <code>curl -s -c jar.txt -d &#39;user=nora&amp;password=Kettle-Harbour-4&#39; https://moorings.harbourline.lab/login</code>","<code>for i in 1 2 3 4; do curl -s -o /dev/null -w &#39;%{http_code}\\n&#39; -b jar.txt https://moorings.harbourline.lab/documents/1; done</code>","You need to see 200 and 404."],learnHtml:"Nora is right, it is like playing dice. You can repeat it with a small loop. The number of a paper is the same each time, only the answer changes.",answer:{cmds:["curl -s -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' https://moorings.harbourline.lab/login","for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w '%{http_code}\\n' -b jar.txt https://moorings.harbourline.lab/documents/1; done"]},titleHtml:"Sign in as <code>nora</code> with <code>curl</code>, and ask for her paper <code>/documents/1</code> four times. Sometimes it is there, sometimes not",detailHtml:"Password <code>Kettle-Harbour-4</code>"},{id:"disk",title:"Look into the two folders below `/srv/moorings`. In which of them do the papers lie?",type:"answer_submitted",prompt:"Name of the folder",accept:["files-1","/srv/moorings/files-1","/srv/moorings/files-1/"],see:{t:"Three kinds of files",id:"s-three-kinds-of-files"},near:[{k:"prog",name:"ls"}],hints:["<code>ls /srv/moorings/files-1 /srv/moorings/files-2</code>","One of the two is empty.","Everything lies in <strong>files-1</strong>, the folder of the first copy."],learnHtml:"The two copies of Moorings share the database, but not the disk. In this lab they run on one computer with two folders. In a real company they would run on two computers, and you would search much longer.",answer:{v:"files-1"},titleHtml:"Look into the two folders below <code>/srv/moorings</code>. In which of them do the papers lie?"},{id:"list",title:"Meet the object storage. The command `barrel ls` lists the **buckets**. How many are there?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Object storage",id:"s-object-storage"},near:[{k:"cmd",re:"^ls\\b",fl:"",html:"That lists the files on this computer. The command for the storage is <code>barrel ls</code>."}],hints:["<code>barrel ls</code>","Each line is one bucket.","There are <strong>3</strong>: papers, web-assets and old-exports."],learnHtml:"The company has an object storage already. It is a service of its own, on another server. Programs speak to it over HTTP, and for people there is a command.",answer:{v:"3"},titleHtml:"Meet the object storage. The command <code>barrel ls</code> lists the <strong>buckets</strong>. How many are there?"},{id:"move",title:"Copy both papers into the bucket `papers`, with the same names",detail:"`barrel cp FILE barrel://papers/`. The folder belongs to `www-data`",type:"simulated_state",condition:"inbarrel(papers/0001-packing-list.txt) && inbarrel(papers/0002-tea-certificate.txt)",see:{t:"Object storage",id:"s-object-storage"},near:[{k:"cmd",re:"^sudo barrel",fl:"",html:"With <code>sudo</code> you are root, and root has no key in <code>/root/.barrel/config</code>. Copy the files to your own folder first."},{k:"if",cond:"inbarrel(papers/0001-packing-list.txt)",html:"One is there. Now the other one: <code>0002-tea-certificate.txt</code>."},{k:"prog",name:"barrel"}],hints:["Get a copy that belongs to you: <code>sudo cp /srv/moorings/files-1/* ~/</code> and <code>sudo chown learner ~/000*</code>","Then <code>barrel cp 0001-packing-list.txt barrel://papers/</code>, and the same for the other one."],learnHtml:"Bring the two old papers to the new place. The names must stay the same, because the database knows them. Your user may not read this folder by himself, and <code>sudo</code> does not know your key for the storage.",answer:{cmds:["sudo cp /srv/moorings/files-1/* ~/","sudo chown learner ~/0001-packing-list.txt ~/0002-tea-certificate.txt","barrel cp ~/0001-packing-list.txt barrel://papers/","barrel cp ~/0002-tea-certificate.txt barrel://papers/"]},titleHtml:"Copy both papers into the bucket <code>papers</code>, with the same names",detailHtml:"<code>barrel cp FILE barrel://papers/</code>. The folder belongs to <code>www-data</code>"},{id:"place",title:"The database remembers where each paper lies, in `documents`, column `place`: `disk:0001-packing-list.txt`. Change `disk:` to `barrel:` in both rows",type:"simulated_state",condition:"sql(SELECT count(*) = 2 FROM documents WHERE place IN ('barrel:0001-packing-list.txt', 'barrel:0002-tea-certificate.txt'))",see:{t:"Object storage",id:"s-object-storage"},near:[{k:"if",cond:"sql(SELECT count(*) = 1 FROM documents WHERE place LIKE 'barrel:%')",html:"One row is done. The other one, too."},{k:"if",cond:"sql(SELECT count(*) > 0 FROM documents WHERE place LIKE '%barrel:disk%' OR place = 'barrel:')",html:"The place must look like <code>barrel:0001-packing-list.txt</code>. Set it again."},{k:"prog",name:"psql"}],hints:["Look first: <code>psql harbour -c &quot;SELECT id, name, place FROM documents&quot;</code>","<code>psql harbour -c &quot;UPDATE documents SET place = replace(place, &#39;disk:&#39;, &#39;barrel:&#39;)&quot;</code>"],learnHtml:"The files are there, but Moorings still looks on the disk. For each paper, the database knows the place. Two rows have to change. <code>replace</code> exchanges a part of a text.",answer:{cmds:[`psql harbour -c "UPDATE documents SET place = replace(place, 'disk:', 'barrel:')"`]},titleHtml:"The database remembers where each paper lies, in <code>documents</code>, column <code>place</code>: <code>disk:0001-packing-list.txt</code>. Change <code>disk:</code> to <code>barrel:</code> in both rows"},{id:"switch",title:"Let Moorings store new papers there, too: `FILES=barrel`, and restart both copies",type:"simulated_state",condition:"runs(FILES == barrel) && appup(moorings-1) && appup(moorings-2)",see:{t:"Object storage",id:"s-object-storage"},near:[{k:"if",cond:"has(/etc/moorings/moorings.env, /^FILES=barrel/m)",html:"The file is right. Restart <strong>both</strong> copies."},{k:"prog",name:"systemctl"}],hints:["The setting is <code>FILES</code>.","<code>sudo sed -i &#39;s/^FILES=.*/FILES=barrel/&#39; /etc/moorings/moorings.env</code>, then <code>sudo systemctl restart moorings-1 moorings-2</code>"],learnHtml:"The old papers are safe. New ones would still go to the disk of one of the copies. Change this setting, too. The address and the key of the storage are in the file already.",answer:{cmds:["sudo sed -i 's/^FILES=.*/FILES=barrel/' /etc/moorings/moorings.env","sudo systemctl restart moorings-1 moorings-2"]},titleHtml:"Let Moorings store new papers there, too: <code>FILES=barrel</code>, and restart both copies"},{id:"upload",title:"Hand in a new paper as Nora, and get it back **from both copies** of Moorings",detail:"`curl -b jar.txt -F file=@... .../documents`",type:"simulated_state",condition:"sincedocs(switch, 2)",see:{t:"Object storage",id:"s-object-storage"},near:[{k:"if",cond:"sinceRawLike(switch, /^POST \\/documents [\\s\\S]*=>\\nHTTP\\/\\S+ 201/)",html:"The paper is in. Now fetch it several times, until both copies have answered."},{k:"if",cond:"sinceRawLike(switch, /^POST \\/documents [\\s\\S]*=>\\nHTTP\\/\\S+ 303/)",html:"You are not signed in. Send the cookie with <code>-b jar.txt</code>."},{k:"prog",name:"curl"}],hints:["<code>echo &#39;Packing list, second page&#39; &gt; page2.txt</code>, then <code>curl -i -b jar.txt -F file=@page2.txt https://moorings.harbourline.lab/documents</code>","The answer names its number, probably 3. Ask for <code>/documents/3</code> four times."],learnHtml:"Repeat what Nora did: hand in a paper, then ask for it several times. It must not matter any more which copy answers.",answer:{cmds:["echo 'Packing list, second page' > page2.txt","curl -i -b jar.txt -F file=@page2.txt https://moorings.harbourline.lab/documents","for i in 1 2 3 4; do curl -s -b jar.txt https://moorings.harbourline.lab/documents/3; done"]},titleHtml:"Hand in a new paper as Nora, and get it back <strong>from both copies</strong> of Moorings",detailHtml:"<code>curl -b jar.txt -F file=@... .../documents</code>"},{id:"closed",title:"Is it safe there? Ask the storage directly, like a stranger: `https://barrel.harbourline.lab/papers/0001-packing-list.txt`. Which `Code` has the error?",type:"answer_submitted",prompt:"Code",accept:["AccessDenied","access denied"],see:{t:"Who may read it?",id:"s-who-may-read-it"},near:[{k:"ans",v:"403",html:"That is the status. The XML has a word for it."}],hints:["<code>curl https://barrel.harbourline.lab/papers/0001-packing-list.txt</code>","The answer is XML. The word stands between <code>&lt;Code&gt;</code> and <code>&lt;/Code&gt;</code>.","The code is <strong>AccessDenied</strong>."],learnHtml:"The storage has an address that everybody in the network can reach. So you ask the question of every tester: what do I get without a key?",answer:{v:"AccessDenied"},titleHtml:"Is it safe there? Ask the storage directly, like a stranger: <code>https://barrel.harbourline.lab/papers/0001-packing-list.txt</code>. Which <code>Code</code> has the error?"},{id:"link",title:"The captain needs the packing list, and he has no account. Make a link that works for **10 minutes**, and open it without any key",type:"simulated_state",condition:"rawLike(/ \\/papers\\/0001-packing-list\\.txt\\?\\S*Expires=600&[\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",see:{t:"A link with an end",id:"s-a-link-with-an-end"},near:[{k:"cmd",re:`^curl https:\\/\\/barrel[^'"]*&`,fl:"",html:"Without quotes the shell cuts the link at the first <code>&amp;</code>. Put it into single quotes."},{k:"cmd",re:"presign .*--expires-in 10\\b",fl:"",html:"The number counts seconds. Ten minutes are 600."},{k:"prog",name:"barrel"}],hints:["The command is <code>barrel presign</code>, with <code>--expires-in</code> in seconds.","<code>barrel presign barrel://papers/0001-packing-list.txt --expires-in 600</code>, then <code>curl &#39;THE LINK&#39;</code>, in single quotes.","In one line: <code>curl &quot;$(barrel presign barrel://papers/0001-packing-list.txt --expires-in 600)&quot;</code>"],learnHtml:"The captain is waiting at the ship. He gets a link for this one file, and in ten minutes it is worthless. You need no account for him, and no public bucket.",answer:{cmds:["barrel presign barrel://papers/0001-packing-list.txt --expires-in 600",'curl "$(barrel presign barrel://papers/0001-packing-list.txt --expires-in 600)"']},titleHtml:"The captain needs the packing list, and he has no account. Make a link that works for <strong>10 minutes</strong>, and open it without any key"},{id:"bend",title:"Could he use his link for the paper of Northwind Tea, too? Change the name in the link to `0002-tea-certificate.txt`. Which `Code` do you get?",type:"answer_submitted",prompt:"Code",accept:["SignatureDoesNotMatch"],see:{t:"A link with an end",id:"s-a-link-with-an-end"},near:[{k:"ans",v:"AccessDenied",html:"Is the rest of the link complete, up to the end of the signature? It needs quotes."}],hints:["Take the link, replace <code>0001-packing-list.txt</code> by <code>0002-tea-certificate.txt</code>, and ask again.","<code>curl &quot;$(barrel presign barrel://papers/0001-packing-list.txt | sed &#39;s/0001-packing-list/0002-tea-certificate/&#39;)&quot;</code>","The code is <strong>SignatureDoesNotMatch</strong>. The signature was made for the other name."],learnHtml:"Test the link like a curious captain. The name of the file stands in it, readable for everybody. What if he writes another name?",answer:{v:"SignatureDoesNotMatch"},titleHtml:"Could he use his link for the paper of Northwind Tea, too? Change the name in the link to <code>0002-tea-certificate.txt</code>. Which <code>Code</code> do you get?"},{id:"late",title:"Make a link that lives for one second, wait, then try it. What does the `Message` say?",type:"answer_submitted",prompt:"Message",accept:["Request has expired","the request has expired","expired"],see:{t:"A link with an end",id:"s-a-link-with-an-end"},near:[{k:"ans",v:"AccessDenied",html:"That is the code. What stands between <code>&lt;Message&gt;</code> and <code>&lt;/Message&gt;</code>?"}],hints:["<code>barrel presign barrel://papers/0001-packing-list.txt --expires-in 1</code>","<code>L=$(barrel presign barrel://papers/0001-packing-list.txt --expires-in 1); sleep 3; curl &quot;$L&quot;</code>","The message is <strong>Request has expired</strong>."],learnHtml:"The second promise of the link was its end. Do not wait ten minutes for the test. Make one with a very short life.",answer:{v:"Request has expired"},titleHtml:"Make a link that lives for one second, wait, then try it. What does the <code>Message</code> say?"},{id:"open",title:"Now look at the storage like an attacker. One bucket shows its list to everybody: open `https://barrel.harbourline.lab/old-exports/` without a key. Which file contains customers?",type:"answer_submitted",prompt:"Name",accept:["2025/customers-march.csv","customers-march.csv"],see:{t:"How buckets become public",id:"s-how-buckets-become-public"},near:[{k:"ans",v:"2025/readme.txt",html:"This one says that all of it should have been deleted long ago. Which file contains customers?"}],hints:["<code>curl https://barrel.harbourline.lab/old-exports/</code>","You get a list of names. One of them is a table with customers.","It is <strong>2025/customers-march.csv</strong>, with addresses and credit limits. Everybody could read it."],learnHtml:"There was a third bucket. Its name sounds old, and old things are often forgotten. Look at it without a key, like somebody who has guessed the name.",answer:{v:"2025/customers-march.csv"},titleHtml:"Now look at the storage like an attacker. One bucket shows its list to everybody: open <code>https://barrel.harbourline.lab/old-exports/</code> without a key. Which file contains customers?"},{id:"close",title:"Close the bucket `old-exports` for strangers, and prove it",type:"simulated_state",condition:"barrelis(old-exports == private) && sinceRawLike(open, / \\/old-exports\\/\\S* [\\s\\S]*=>\\nHTTP\\/\\S+ 403/)",see:{t:"How buckets become public",id:"s-how-buckets-become-public"},near:[{k:"if",cond:"barrelis(old-exports == public-read)",html:"Now the list is hidden, but whoever knows a name can still read the file. Use <code>private</code>."},{k:"if",cond:"barrelis(old-exports == private)",html:"Closed. Now prove it: ask again without a key."},{k:"prog",name:"barrel"}],hints:["The command is <code>barrel policy</code>, with <code>set</code>, the bucket and the policy.","<code>barrel policy set old-exports private</code>, then ask with <code>curl</code> again."],learnHtml:"Close it first, then think about the rest. In a real company the next steps would be: look into the log, who has read it, tell the person who is responsible for data protection, and delete what nobody needs.",answer:{cmds:["barrel policy set old-exports private","curl https://barrel.harbourline.lab/old-exports/"]},titleHtml:"Close the bucket <code>old-exports</code> for strangers, and prove it"}],flags:[],quiz:[{id:"q1",prompt:"Why is the disk of an application server a bad place for the files of customers?",options:["Disks cannot store PDF files","A second copy does not see them","Files on a disk can be read by every visitor","A disk is always slower than the network"],correct:1,explanation:"And if this server dies or is replaced, the files are gone with it. A common storage solves both.",promptHtml:"Why is the disk of an application server a bad place for the files of customers?",optionsHtml:["Disks cannot store PDF files","A second copy does not see them","Files on a disk can be read by every visitor","A disk is always slower than the network"],explHtml:"And if this server dies or is replaced, the files are gone with it. A common storage solves both."},{id:"q2",prompt:"What does a presigned link contain?",options:["The name of the person who may open it","The password of the storage","The path, an end time and a signature","A copy of the file"],correct:2,explanation:"The signature fits only this path and this time. Whoever has the link can use it until then, so handle it like a key.",promptHtml:"What does a presigned link contain?",optionsHtml:["The name of the person who may open it","The password of the storage","The path, an end time and a signature","A copy of the file"],explHtml:"The signature fits only this path and this time. Whoever has the link can use it until then, so handle it like a key."},{id:"q3",prompt:"A bucket is private. How does an application normally hand out a file from it?",options:["It sends its own key to the browser","It checks the visitor first","It copies the file into the web root first","It makes the bucket public for a moment"],correct:1,explanation:"The application knows who may read what. The storage knows only keys and signatures.",promptHtml:"A bucket is private. How does an application normally hand out a file from it?",optionsHtml:["It sends its own key to the browser","It checks the visitor first","It copies the file into the web root first","It makes the bucket public for a moment"],explHtml:"The application knows who may read what. The storage knows only keys and signatures."},{id:"q4",prompt:"What is usually behind the news 'data of millions of customers found on the internet'?",options:["A storage that anybody could read","A broken encryption algorithm","A virus on the computers of the customers","A stolen hard disk"],correct:0,explanation:"Nobody had to break in. Search programs try names of buckets all day long, and the owner often learns about it from a journalist.",promptHtml:"What is usually behind the news &#39;data of millions of customers found on the internet&#39;?",optionsHtml:["A storage that anybody could read","A broken encryption algorithm","A virus on the computers of the customers","A stolen hard disk"],explHtml:"Nobody had to break in. Search programs try names of buckets all day long, and the owner often learns about it from a journalist."},{id:"q5",prompt:"Which check is useful when a customer uploads a file?",options:["Its size and type, and a new name chosen by the server","That its name is short and easy to remember","That it was made in this year","That the customer has uploaded files before"],correct:0,explanation:"The name and the content come from outside. Without a limit, one upload can fill the storage. And the file must never run as a program.",promptHtml:"Which check is useful when a customer uploads a file?",optionsHtml:["Its size and type, and a new name chosen by the server","That its name is short and easy to remember","That it was made in this year","That the customer has uploaded files before"],explHtml:"The name and the content come from outside. Without a limit, one upload can fill the storage. And the file must never run as a program."}],groups:[{title:"Two disks",checks:["dice","disk"]},{title:"One place for all",checks:["list","move","place","switch","upload"]},{title:"Who gets in?",checks:["closed","link","bend","late"]},{title:"The open door",checks:["open","close"]}],walk:`<ol>
<li>Sign in with <code>curl -c jar.txt</code>, then a loop with <code>-w &#39;%{http_code}\\n&#39; -o /dev/null</code>.</li>
<li><code>ls /srv/moorings/files-1 /srv/moorings/files-2</code></li>
<li><code>barrel ls</code></li>
<li><code>sudo</code> would not find your key. First copy the files to your home folder with <code>sudo cp</code> and <code>sudo chown</code>, then <code>barrel cp</code>.</li>
<li><code>UPDATE documents SET place = replace(place, &#39;disk:&#39;, &#39;barrel:&#39;);</code></li>
<li>The setting <code>FILES</code>, then restart both.</li>
<li>Upload with <code>-F file=@name</code>. The answer names the number. Then fetch <code>/documents/3</code> several times.</li>
<li><code>curl</code> the address of the object.</li>
<li><code>barrel presign</code>. Put the link into single quotes.</li>
<li>Change the name inside of the link.</li>
<li><code>--expires-in 1</code>, then <code>sleep 2</code>.</li>
<li>The address of a bucket ends with a slash.</li>
<li><code>barrel policy set</code>, then <code>curl</code> again.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why files of customers do not belong on the disk of an application server</li>
<li>What an object storage is, and how it differs from a folder</li>
<li>How to give out one file for a short time, without giving away a key</li>
<li>How buckets become public by mistake, and how to check yours</li>
</ul>
<h2 id="s-three-kinds-of-files">Three kinds of files</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Example</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td>Files of the site</td>
<td>style sheet, logo</td>
<td>web server, CDN</td>
</tr>
<tr>
<td>Files of the program</td>
<td>code, settings</td>
<td>the server, installed with the program</td>
</tr>
<tr>
<td><strong>Files of customers</strong></td>
<td>papers, photos, invoices</td>
<td>not on the application server</td>
</tr>
</tbody></table></div>
<p>Why not? Think of two copies of Moorings on two computers. Nora sends her paper, and the load balancer gives the request to the first one. The file lies on the disk of the first computer. The next click goes to the second one, and there is no file. You know this illness from the sessions: the copies are not <strong>stateless</strong>.</p>
<p>A common folder in the network (NFS, SMB) is one cure. For large amounts, most applications use an object storage.</p>
<h2 id="s-object-storage">Object storage</h2>
<p>An <strong>object storage</strong> is a service that keeps files and gives them out over HTTP. The well-known one is Amazon S3. Its way of speaking became a standard, and many other products use it (MinIO, Ceph, and the clouds of others). In this lab it is called <strong>Barrel</strong>. It is invented, but works in the same way.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Bucket</strong></td>
<td>a container with a name</td>
</tr>
<tr>
<td><strong>Object</strong></td>
<td>a file with its data about type and size</td>
</tr>
<tr>
<td><strong>Key</strong></td>
<td>the complete name of an object, for example <code>2026/11/list.pdf</code></td>
</tr>
</tbody></table></div>
<p>There are no real folders. The slash is only a part of the key. An object is written and read as a whole: you cannot change some bytes in the middle. In return, the storage keeps several copies on different disks, and it grows without end.</p>
<pre><code>barrel ls                                        all buckets
barrel ls barrel://papers                        the objects in a bucket
barrel cp list.txt barrel://papers/list.txt      store
barrel cp barrel://papers/list.txt .             fetch
barrel rm barrel://papers/list.txt               delete
</code></pre>
<p>The command reads its access key from <code>~/.barrel/config</code>. The application has a key of its own, which may only use the bucket <code>papers</code>.</p>
<p>Under the surface it is HTTP: <code>PUT</code> stores, <code>GET</code> fetches, <code>DELETE</code> deletes, and the errors come as XML. Real services sign each request with the key, so that the key itself never travels. In Barrel this part is simpler.</p>
<p>The database keeps only the facts: who owns the file, its name, its size, and its key in the storage. The file itself does not belong into the database.</p>
<h2 id="s-who-may-read-it">Who may read it?</h2>
<p>There are three ways to get an object:</p>
<ol>
<li><strong>With a key.</strong> For programs of your own.</li>
<li><strong>Without anything</strong>, if the bucket is public. Right for logos, wrong for almost everything else.</li>
<li><strong>With a presigned link.</strong> Right for one file and one person.</li>
</ol>
<p>The policy of a bucket in Barrel:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Policy</th>
<th>Without a key you can...</th>
</tr>
</thead>
<tbody><tr>
<td><code>private</code></td>
<td>do nothing</td>
</tr>
<tr>
<td><code>public-read</code></td>
<td>read an object if you know its name</td>
</tr>
<tr>
<td><code>public-list</code></td>
<td>see the list of all names, and read everything</td>
</tr>
</tbody></table></div>
<p><code>barrel policy get BUCKET</code> shows it, and <code>barrel policy set BUCKET private</code> closes the door.</p>
<p>A random name is no protection for a public object. Names end up in logs, in mails and in the history of browsers.</p>
<h2 id="s-a-link-with-an-end">A link with an end</h2>
<p>The captain has no account, and he needs one file for ten minutes. A <strong>presigned link</strong> does exactly this:</p>
<pre><code>$ barrel presign barrel://papers/0001-packing-list.txt --expires-in 600
https://barrel.harbourline.lab/papers/0001-packing-list.txt?X-Barrel-KeyId=web01-admin
  &amp;X-Barrel-Date=20261118T091406Z&amp;X-Barrel-Expires=600&amp;X-Barrel-Signature=5864ba24...
</code></pre>
<p>The <strong>signature</strong> is calculated from the path, the time and your secret key. The storage calculates it again. If somebody changes the name or the time, the signature no longer fits. The secret itself is not in the link.</p>
<p>Two things to remember. Whoever has the link can use it, so it works like a key with an end. And there is no way to call back a single link. You can only wait, delete the object, or switch off the key that signed it. So make the time short.</p>
<p>The other way round it works as well: many sites let the browser upload a large file directly into the storage, with a signed link. The application never touches the data.</p>
<h2 id="s-how-buckets-become-public">How buckets become public</h2>
<p>In many reports about lost data, nobody broke anything. A bucket was open. It begins harmlessly: somebody needs to send a file quickly, switches the bucket to public, and forgets it. Scanners try names such as <code>company-backup</code> or <code>company-exports</code> all day long.</p>
<p>What helps:</p>
<ul>
<li>All buckets are private. Exceptions are in a list, with a reason.</li>
<li>Public files get a bucket of their own, with nothing else in it.</li>
<li>Delete what is no longer needed. What does not exist cannot leak.</li>
<li>Look from outside, without a key. That is the only honest test. The large clouds also have a switch that forbids public buckets for the whole account. Leave it on.</li>
</ul>
<h2 id="s-files-from-strangers">Files from strangers</h2>
<p>An upload is a present from somebody whom you do not know. So:</p>
<ul>
<li>Limit the size (<code>client_max_body_size</code> in nginx).</li>
<li>Choose the name yourself. A name such as <code>../../etc/passwd</code> must not do any harm.</li>
<li>Check the type, and send the file back with <code>Content-Disposition: attachment</code> and <code>X-Content-Type-Options: nosniff</code>, so that the browser does not run it.</li>
<li>Never store it in a place where the web server would execute it.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html" target="_blank" rel="noopener noreferrer">Amazon S3: Blocking public access</a></li>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/ShareObjectPreSignedURL.html" target="_blank" rel="noopener noreferrer">Amazon S3: Sharing objects with presigned URLs</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: File upload cheat sheet</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"11-settings-and-secrets",title:"Environments, settings and secrets",summary:"An error page prints the password of the database for everybody. Switch it off, then follow the password through the whole server, change it without a long break, and make sure that the test system never touches real data.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["configuration","secrets","environment","debug","rotation","staging"],objectives:["Keep settings and secrets apart from the code","Find secrets in the wrong places","Change a leaked secret completely","Tell development staging and production apart"],standards:{owasp:["A05:2021","A07:2021"],cwe:["CWE-798","CWE-209","CWE-732","CWE-489"],mitre_attack:["T1552.001"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","tide","wake","editor","files","guide"],open:["terminal","tide"],banner:!1,notify:{title:"From Paige: a customer sent me a picture",body:"He clicked on an address for prices, and got a page full of strange words. He says there was a password in it. I hope he is wrong. Please look at https://moorings.harbourline.lab/prices, and then clean up whatever you find. The sudo password is shellschool.",icon:"tide"},arch:{env:{DEBUG:"on"},envMode:"644"},web:{start:"https://moorings.harbourline.lab/prices"},files:[{path:"/srv/moorings/app/mail.py",owner:"deploy",group:"www-data",mode:"644",age:130,content:`"""Sends the confirmations to our customers."""
import os
import smtplib

MAIL_HOST = "mail01.harbourline.lab"
MAIL_USER = "moorings"
MAIL_PASSWORD = "Fog-Horn-58"  # TODO: not here (martin)


def send(message):
    with smtplib.SMTP(MAIL_HOST, 587) as server:
        server.starttls()
        server.login(MAIL_USER, MAIL_PASSWORD)
        server.send_message(message)
`},{path:"/srv/moorings/app/settings.py",owner:"deploy",group:"www-data",mode:"644",age:130,content:`"""All settings come from the environment, see /etc/moorings/moorings.env"""
import os

APP_ENV = os.environ.get("APP_ENV", "production")
DEBUG = os.environ.get("DEBUG", "off") == "on"
SECRET_KEY = os.environ["SECRET_KEY"]
DATABASE_URL = os.environ["DATABASE_URL"]
`},{path:"/var/backups/moorings/moorings.env.2026-09-01",mode:"644",age:78,content:`APP_ENV=production
DATABASE_URL=postgresql://moorings:Slack-Water-31@127.0.0.1:5432/harbour
`},{path:"/home/learner/staging.env",age:6,content:`# Settings of the test system (staging)
APP_ENV=staging
DEBUG=on
SECRET_KEY=only-for-tests-0000000000000000
BIND=127.0.0.1
DATABASE_URL=postgresql://moorings:Slack-Water-31@127.0.0.1:5432/harbour
DB_POOL=2
JOBS=inline
`}]},checks:[{id:"seen",title:"Open `https://moorings.harbourline.lab/prices`. The page breaks, and shows far too much. What is the **password** of the database?",type:"answer_submitted",prompt:"Password",accept:["Slack-Water-31"],see:{t:"The helpful error page",id:"s-the-helpful-error-page"},near:[{k:"ans",v:"hold-fast-7721",html:"That is another secret on this page, for the object storage. Look at the line <code>DATABASE_URL</code>."},{k:"ans",v:"moorings",html:"That is the user name. The password comes after the next colon."}],hints:["Tidebrowser shows the page already. Scroll down to <code>Settings</code>.","The password is part of the line <code>DATABASE_URL</code>, between the colon and the <code>@</code>.","It is <strong>Slack-Water-31</strong>."],learnHtml:"Look at it like the customer did. A program that breaks should say sorry. This one empties its pockets on the table.",answer:{v:"Slack-Water-31"},titleHtml:"Open <code>https://moorings.harbourline.lab/prices</code>. The page breaks, and shows far too much. What is the <strong>password</strong> of the database?"},{id:"debug",title:"Switch `DEBUG` off, restart, and check that `/prices` now gives an error without any details",type:"simulated_state",condition:"runs(DEBUG == off) && sinceRawLike(seen, / \\/prices [\\s\\S]*=>\\nHTTP\\/\\S+ 500(?![\\s\\S]*SECRET_KEY)[\\s\\S]*Something went wrong/)",see:{t:"The helpful error page",id:"s-the-helpful-error-page"},near:[{k:"if",cond:"has(/etc/moorings/moorings.env, /^DEBUG=off/m) && !runs(DEBUG == off)",html:"The file is right. The program reads it only when it starts."},{k:"if",cond:"runs(DEBUG == off)",html:"It is off. Now open <code>/prices</code> again, to see the difference."},{k:"prog",name:"systemctl"}],hints:["The switch is <code>DEBUG</code> in <code>/etc/moorings/moorings.env</code>.","<code>sudo sed -i &#39;s/^DEBUG=.*/DEBUG=off/&#39; /etc/moorings/moorings.env</code>, then <code>sudo systemctl restart moorings</code>","Then look at <code>/prices</code> again. Visitors see a friendly sentence and a number."],learnHtml:"First stop the bleeding. The page itself may stay broken for the moment. What matters is that it says nothing more. The details are still in the log, where they belong.",answer:{cmds:["sudo sed -i 's/^DEBUG=.*/DEBUG=off/' /etc/moorings/moorings.env","sudo systemctl restart moorings","curl -s https://moorings.harbourline.lab/prices"]},titleHtml:"Switch <code>DEBUG</code> off, restart, and check that <code>/prices</code> now gives an error without any details"},{id:"mode",title:"The visitor could read the settings. Who else? Look at the rights of `/etc/moorings/moorings.env`. Give them as a number",type:"answer_submitted",prompt:"Three digits",accept:["644","0644"],see:{t:"Secrets",id:"s-secrets"},near:[{k:"ans",v:"rw-r--r--",html:"Right, and now as a number. r is 4, w is 2."},{k:"ans",v:"640",html:"That is what it should be. What is it now?"}],hints:["<code>ls -l /etc/moorings/moorings.env</code>, or as a number with <code>stat</code>.","<code>stat -c %a /etc/moorings/moorings.env</code>","It is <strong>644</strong>. The last digit means: everybody may read."],learnHtml:"The settings also lie on the disk. Every user and every program on this server may try to open the file. The rights decide whether that works.",answer:{v:"644"},titleHtml:"The visitor could read the settings. Who else? Look at the rights of <code>/etc/moorings/moorings.env</code>. Give them as a number"},{id:"rights",title:"Only root may write this file, and nobody outside root and the group `www-data` may read it",type:"simulated_state",condition:"(mode(/etc/moorings/moorings.env, 640) || mode(/etc/moorings/moorings.env, 600)) && owner(/etc/moorings/moorings.env, root:www-data)",see:{t:"Secrets",id:"s-secrets"},near:[{k:"if",cond:"mode(/etc/moorings/moorings.env, 640) || mode(/etc/moorings/moorings.env, 600)",html:"The mode is right. Check the owner and the group: <code>root</code> and <code>www-data</code>."},{k:"prog",name:"chmod"}],hints:["The last digit becomes a 0.","<code>sudo chmod 640 /etc/moorings/moorings.env</code>, then check with <code>ls -l</code>."],learnHtml:"Three kinds of people: the owner, the group, all others. The program runs as <code>www-data</code>, so this group may read. All others have no business here. <code>600</code> would be enough, too: systemd reads the file as root before it starts the program.",answer:{cmds:["sudo chmod 640 /etc/moorings/moorings.env"]},titleHtml:"Only root may write this file, and nobody outside root and the group <code>www-data</code> may read it"},{id:"code",title:"Search the code below `/srv/moorings/app` for the word `PASSWORD`. Which file contains a real password?",type:"answer_submitted",prompt:"File",accept:["mail.py","/srv/moorings/app/mail.py"],see:{t:"Secrets",id:"s-secrets"},near:[{k:"ans",v:"settings.py",html:"This one does it right. It takes everything from the environment."},{k:"prog",name:"grep"}],hints:["<code>grep</code> can search a whole folder with <code>-r</code>, and <code>-n</code> shows the numbers of the lines.","<code>grep -rn PASSWORD /srv/moorings/app</code>","The real password stands in <strong>mail.py</strong>, together with a promise of Martin."],learnHtml:"Settings belong into the settings. But code is written in a hurry, and &quot;I will change it later&quot; is a famous last sentence. Search the code. It takes one command.",answer:{v:"mail.py"},titleHtml:"Search the code below <code>/srv/moorings/app</code> for the word <code>PASSWORD</code>. Which file contains a real password?"},{id:"out",title:'Move it out: the line in `mail.py` becomes `MAIL_PASSWORD = os.environ["MAIL_PASSWORD"]`, and the value goes into the settings file',type:"simulated_state",condition:"!has(/srv/moorings/app/mail.py, /Fog-Horn/) && has(/srv/moorings/app/mail.py, /^MAIL_PASSWORD\\s*=\\s*os\\.(environ|getenv)/m) && has(/etc/moorings/moorings.env, /^MAIL_PASSWORD=\\S+/m)",see:{t:"One code, many places",id:"s-one-code-many-places"},near:[{k:"if",cond:"has(/srv/moorings/app/mail.py, /Fog-Horn/)",html:"The password is still in the code, perhaps in a comment."},{k:"if",cond:"has(/etc/moorings/moorings.env, /^MAIL_PASSWORD=/m)",html:"The settings have it. Now change the line in <code>mail.py</code>."},{k:"if",cond:"has(/srv/moorings/app/mail.py, /os\\.environ/)",html:"The code asks the environment. Now add the value to <code>/etc/moorings/moorings.env</code>."}],hints:["In <code>mail.py</code>: <code>MAIL_PASSWORD = os.environ[&quot;MAIL_PASSWORD&quot;]</code>. The file belongs to <code>deploy</code>, so use <code>sudo</code>.","In <code>moorings.env</code>, add a line: <code>MAIL_PASSWORD=...</code>","<code>echo &#39;MAIL_PASSWORD=Fog-Horn-58&#39; | sudo tee -a /etc/moorings/moorings.env</code>, and <code>sudo nano /srv/moorings/app/mail.py</code>"],learnHtml:"Two steps. The code learns to ask the environment, and the value goes into the settings file. In real life you would also give the mail account a new password, because the old one is in the history of Git.",answer:{cmds:[`sudo sed -i 's/^MAIL_PASSWORD = .*/MAIL_PASSWORD = os.environ["MAIL_PASSWORD"]/' /srv/moorings/app/mail.py`,"echo 'MAIL_PASSWORD=Fog-Horn-58' | sudo tee -a /etc/moorings/moorings.env"]},titleHtml:"Move it out: the line in <code>mail.py</code> becomes <code>MAIL_PASSWORD = os.environ[&quot;MAIL_PASSWORD&quot;]</code>, and the value goes into the settings file"},{id:"rotate",title:"The password of the database was public. It is worthless now. Give the role `moorings` a **new** one in the database",detail:"`sudo -u postgres psql`, `ALTER ROLE`",type:"simulated_state",condition:"!dbpass(moorings, Slack-Water-31)",see:{t:"When a secret has leaked",id:"s-when-a-secret-has-leaked"},near:[{k:"if",cond:"failedLike(/alter role[^]*permission denied/i)",html:"As yourself you may not do this. Use <code>sudo -u postgres psql</code>."},{k:"prog",name:"psql"}],hints:["Only a superuser may change this role: <code>sudo -u postgres psql</code>","<code>\\password moorings</code> asks for a new one and leaves no trace. <code>ALTER ROLE moorings PASSWORD &#39;Low-Tide-9047&#39;;</code> works, too. Use letters, digits and <code>-</code>."],learnHtml:"Now the more important part. You do not know who has read the page. So the old password must stop working. The database is the door, so begin there.",answer:{cmds:[`sudo -u postgres psql -c "ALTER ROLE moorings PASSWORD 'Low-Tide-9047'"`]},titleHtml:"The password of the database was public. It is worthless now. Give the role <code>moorings</code> a <strong>new</strong> one in the database",detailHtml:"<code>sudo -u postgres psql</code>, <code>ALTER ROLE</code>"},{id:"follow",title:"Moorings still knows the old one. Write the new password into `DATABASE_URL`, restart, and see the start page work",type:"simulated_state",condition:"!dbpass(moorings, Slack-Water-31) && !runs(DATABASE_URL ~ Slack-Water-31) && sinceTraceLike(rotate, /postgresql (GET|HEAD) \\/ 200/)",see:{t:"When a secret has leaked",id:"s-when-a-secret-has-leaked"},near:[{k:"if",cond:"sinceTraceLike(rotate, / \\/ 50\\d/)",html:"An error. Read <code>journalctl -u moorings -n 3</code>. If it says <code>password authentication failed</code>, the two passwords are not the same."},{k:"if",cond:"has(/etc/moorings/moorings.env, /Slack-Water-31/)",html:"The settings still contain the old password."},{k:"if",cond:"!runs(DATABASE_URL ~ Slack-Water-31)",html:"The new password is in use. Now load the start page."},{k:"prog",name:"systemctl"}],hints:["In <code>DATABASE_URL</code>, only the part between the second colon and the <code>@</code> changes.","<code>sudo sed -i &#39;s/Slack-Water-31/Low-Tide-9047/&#39; /etc/moorings/moorings.env</code>, then <code>sudo systemctl restart moorings</code>","Then load the start page."],learnHtml:"Load the start page. While old connections are open, it still works. At the next restart everything stops, perhaps at night, and nobody knows why. If you restarted Moorings since then, it fails at once. So finish it now.",answer:{cmds:["sudo sed -i 's/Slack-Water-31/Low-Tide-9047/' /etc/moorings/moorings.env","sudo systemctl restart moorings","curl -I https://moorings.harbourline.lab/"]},titleHtml:"Moorings still knows the old one. Write the new password into <code>DATABASE_URL</code>, restart, and see the start page work"},{id:"key",title:"`SECRET_KEY` was on the page as well. Make a new one with `openssl rand -hex 32`, and use it",type:"simulated_state",condition:"!runs(SECRET_KEY == b1f0c2a94d7e4c38a6f59b20e7d31c86) && longsecret(SECRET_KEY, 32)",see:{t:"When a secret has leaked",id:"s-when-a-secret-has-leaked"},near:[{k:"if",cond:"has(/etc/moorings/moorings.env, /^SECRET_KEY=\\$\\(/m)",html:"The shell did not run the command, because it stood in single quotes. Use double quotes."},{k:"if",cond:"!has(/etc/moorings/moorings.env, /b1f0c2a94d7e4c38a6f59b20e7d31c86/) && runs(SECRET_KEY == b1f0c2a94d7e4c38a6f59b20e7d31c86)",html:"The file is new, but the program still uses the old key. Restart it."},{k:"prog",name:"systemctl"}],hints:["<code>openssl rand -hex 32</code> makes a new one.","Put it behind <code>SECRET_KEY=</code>, and restart.","<code>sudo sed -i &quot;s/^SECRET_KEY=.*/SECRET_KEY=$(openssl rand -hex 32)/&quot; /etc/moorings/moorings.env</code>, then <code>sudo systemctl restart moorings</code>"],learnHtml:"With the <code>SECRET_KEY</code>, Moorings signs links. Whoever knows it can make links that look real. It does not open a door in another program, so here you only have to change one place.",answer:{cmds:['sudo sed -i "s/^SECRET_KEY=.*/SECRET_KEY=$(openssl rand -hex 32)/" /etc/moorings/moorings.env',"sudo systemctl restart moorings"]},titleHtml:"<code>SECRET_KEY</code> was on the page as well. Make a new one with <code>openssl rand -hex 32</code>, and use it"},{id:"copies",title:"Are there copies of the old password? Search `/etc`, `/srv` and `/var/backups` for `Slack-Water-31`. In which file is it still?",type:"answer_submitted",prompt:"Complete path",accept:["/var/backups/moorings/moorings.env.2026-09-01"],see:{t:"When a secret has leaked",id:"s-when-a-secret-has-leaked"},near:[{k:"prog",name:"grep"}],hints:["<code>sudo grep -rl Slack-Water-31 /etc /srv /var/backups</code>","The option <code>-l</code> shows only the names of the files.","It is <strong>/var/backups/moorings/moorings.env.2026-09-01</strong>, and everybody may read it."],learnHtml:"Secrets like to have children: a copy before a change, a backup, a note. The old password opens nothing now, so this copy is harmless. But next time you will want to know where to look.",answer:{v:"/var/backups/moorings/moorings.env.2026-09-01"},titleHtml:"Are there copies of the old password? Search <code>/etc</code>, <code>/srv</code> and <code>/var/backups</code> for <code>Slack-Water-31</code>. In which file is it still?"},{id:"stage",title:"`~/staging.env` is for the test system. One line leads straight to the real data. Let it use the database `harbour_test`",type:"simulated_state",condition:"has(/home/learner/staging.env, /^DATABASE_URL=postgresql:\\/\\/\\S+\\/harbour_test$/m)",see:{t:"One code, many places",id:"s-one-code-many-places"},near:[{k:"if",cond:"has(/home/learner/staging.env, /harbour_test/)",html:"Only the end of the line changes: <code>.../harbour_test</code>."},{k:"prog",name:"sed"}],hints:["<code>cat ~/staging.env</code>. To which database does it go?","The name of the database is the last part of <code>DATABASE_URL</code>.","<code>sed -i &#39;s#/harbour$#/harbour_test#&#39; ~/staging.env</code>"],learnHtml:"The test system uses the settings in your home folder. Compare them with the real ones. Everything looks like a test, except one line. A test that deletes all bookings would delete the real ones.",answer:{cmds:["sed -i 's#/harbour$#/harbour_test#' ~/staging.env"]},titleHtml:"<code>~/staging.env</code> is for the test system. One line leads straight to the real data. Let it use the database <code>harbour_test</code>"},{id:"example",title:"New colleagues need to know which settings exist, but not the values. Write `~/moorings.env.example`, with all names and without any secret",type:"simulated_state",condition:"has(/home/learner/moorings.env.example, /^DATABASE_URL=/m) && has(/home/learner/moorings.env.example, /^SECRET_KEY=/m) && has(/home/learner/moorings.env.example, /^BARREL_SECRET=/m) && !has(/home/learner/moorings.env.example, /hold-fast|Slack-Water|Fog-Horn|moorings:[^@\\s]{6,}@|[0-9a-f]{32}/)",see:{t:"Secrets",id:"s-secrets"},near:[{k:"if",cond:"has(/home/learner/moorings.env.example, /hold-fast|Slack-Water|Fog-Horn|moorings:[^@\\s]{6,}@|[0-9a-f]{32}/)",html:"There is still a secret in this file. Look at each line."},{k:"if",cond:"exists(/home/learner/moorings.env.example)",html:"Some names are missing. The file needs all settings."},{k:"prog",name:"sed"}],hints:["Keep the names and the <code>=</code>, throw away everything behind it.","<code>sudo sed &#39;s/=.*/=/&#39; /etc/moorings/moorings.env &gt; ~/moorings.env.example</code>, then read the result."],learnHtml:"The last piece. A colleague who starts a new system needs to know which settings there are. He does not need yours.",answer:{cmds:["sudo sed 's/=.*/=/' /etc/moorings/moorings.env > ~/moorings.env.example"]},titleHtml:"New colleagues need to know which settings exist, but not the values. Write <code>~/moorings.env.example</code>, with all names and without any secret"}],flags:[],quiz:[{id:"q1",prompt:"A secret was visible to strangers for an hour. What is the right reaction?",options:["Hide it again and hope that nobody has seen it","Encrypt the page with a longer key","Make the page private","Replace the secret by a new one"],correct:3,explanation:"You cannot make somebody forget it. Only a new secret makes the old one worthless.",promptHtml:"A secret was visible to strangers for an hour. What is the right reaction?",optionsHtml:["Hide it again and hope that nobody has seen it","Encrypt the page with a longer key","Make the page private","Replace the secret by a new one"],explHtml:"You cannot make somebody forget it. Only a new secret makes the old one worthless."},{id:"q2",prompt:"Why do settings stand outside of the code?",options:["So that every visitor can look them up when he needs them","Secrets stay out of Git","Programs start faster that way","Because Python cannot store texts"],correct:1,explanation:"What differs between the systems is a setting. What is the same everywhere is code.",promptHtml:"Why do settings stand outside of the code?",optionsHtml:["So that every visitor can look them up when he needs them","Secrets stay out of Git","Programs start faster that way","Because Python cannot store texts"],explHtml:"What differs between the systems is a setting. What is the same everywhere is code."},{id:"q3",prompt:"A password was committed to Git, and deleted in the next commit. Is it safe now?",options:["Yes, the newest version counts","Yes, if the repository is private","Only after a restart of the server","No, it is still in the history"],correct:3,explanation:"Everybody with a copy can look at old versions. Programs search public repositories for keys within minutes. So: replace the secret.",promptHtml:"A password was committed to Git, and deleted in the next commit. Is it safe now?",optionsHtml:["Yes, the newest version counts","Yes, if the repository is private","Only after a restart of the server","No, it is still in the history"],explHtml:"Everybody with a copy can look at old versions. Programs search public repositories for keys within minutes. So: replace the secret."},{id:"q4",prompt:"What is a staging system?",options:["The part of the page that visitors see first","A backup of last night's data","A copy of the real system for a last test","The computer of a programmer"],correct:2,explanation:"It should be as similar to production as possible, but with its own secrets and without real customer data.",promptHtml:"What is a staging system?",optionsHtml:["The part of the page that visitors see first","A backup of last night&#39;s data","A copy of the real system for a last test","The computer of a programmer"],explHtml:"It should be as similar to production as possible, but with its own secrets and without real customer data."},{id:"q5",prompt:"Why is a page with debug details dangerous, even without passwords in it?",options:["It helps an attacker","It uses more memory in the browser","Search engines do not like it","It makes the server slower for everybody"],correct:0,explanation:"An attacker saves hours of work. Visitors get a friendly page with a number, and the details go into the log.",promptHtml:"Why is a page with debug details dangerous, even without passwords in it?",optionsHtml:["It helps an attacker","It uses more memory in the browser","Search engines do not like it","It makes the server slower for everybody"],explHtml:"An attacker saves hours of work. Visitors get a friendly page with a number, and the details go into the log."}],groups:[{title:"The page that talks too much",checks:["seen","debug"]},{title:"Who can read it?",checks:["mode","rights"]},{title:"Secrets in the code",checks:["code","out"]},{title:"A new lock",checks:["rotate","follow","key","copies"]},{title:"Test and production",checks:["stage","example"]}],walk:`<ol>
<li>Open the page, and read the part <code>Settings</code>. The password stands between the colon and the <code>@</code>.</li>
<li><code>DEBUG=off</code>, then restart, then open the page again.</li>
<li><code>ls -l</code>, or <code>stat -c %a FILE</code>.</li>
<li><code>sudo chmod 640</code>, and <code>sudo chown root:www-data</code> if needed.</li>
<li><code>grep -rn PASSWORD /srv/moorings/app</code></li>
<li>Two files: change the line in the code, and add a line to the settings. Restart afterwards.</li>
<li><code>sudo -u postgres psql</code>, then <code>\\password moorings</code>. It asks for the new password, so it stands in no log and no history. <code>ALTER ROLE moorings PASSWORD &#39;...&#39;</code> works, too, but leaves traces. Use only letters, digits and <code>-</code> in it, because it becomes a part of an address.</li>
<li>The new password belongs between the colon and the <code>@</code>. Restart, load the start page.</li>
<li>Replace the value of <code>SECRET_KEY</code>. All sign-ins that were signed with it become invalid. That is intended.</li>
<li><code>sudo grep -rl Slack-Water-31 /etc /srv /var/backups</code></li>
<li>Only the end of the line changes.</li>
<li><code>sudo sed &#39;s/=.*/=/&#39; FILE &gt; ~/moorings.env.example</code> keeps the names and the comments.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why the same code runs in several environments, and what differs between them</li>
<li>Where settings and secrets belong, and where they are found in real life</li>
<li>What to do when a secret has leaked: change it, everywhere</li>
<li>Why debug pages have no place on a public server</li>
</ul>
<h2 id="s-one-code-many-places">One code, many places</h2>
<p>A program runs in several places. Each of them is an <strong>environment</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Environment</th>
<th>For</th>
<th>Data</th>
<th>Details of errors</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Development</strong></td>
<td>the computer of the programmer</td>
<td>invented</td>
<td>shown on the page</td>
</tr>
<tr>
<td><strong>Test, staging</strong></td>
<td>trying a new version before the customers get it</td>
<td>invented, or made anonymous</td>
<td>only for the team</td>
</tr>
<tr>
<td><strong>Production</strong></td>
<td>the real one, with real customers</td>
<td>real</td>
<td>only in the log</td>
</tr>
</tbody></table></div>
<p>The code is the same everywhere. What differs are the <strong>settings</strong>: the address of the database, the passwords, the switches. So the settings must not stand in the code. The usual place is the <strong>environment</strong> of the process: a list of names and values that a program gets when it starts. (Yes, the word environment has two meanings here.)</p>
<pre><code>/etc/moorings/moorings.env          DATABASE_URL=postgresql://...
unit file                           EnvironmentFile=/etc/moorings/moorings.env
settings.py                         DATABASE_URL = os.environ[&quot;DATABASE_URL&quot;]
</code></pre>
<p>One rule helps to decide: <em>could you publish the code today, without giving away anything?</em> If not, something in it is a setting.</p>
<p>A test system must never lead to the real database. One tired evening, one <code>DELETE</code> in the wrong window, and the customers are gone. Give each environment its own database, its own passwords, and a clearly different name.</p>
<h2 id="s-secrets">Secrets</h2>
<p>A <strong>secret</strong> is a setting that opens a door: passwords, API keys, keys for signatures. It needs more care than the name of a colour.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Verdict</th>
</tr>
</thead>
<tbody><tr>
<td>in the code</td>
<td>never. Everybody who can read the code has it, and Git never forgets</td>
</tr>
<tr>
<td>in a file next to the code (<code>.env</code>)</td>
<td>only on your own computer, and in <code>.gitignore</code></td>
</tr>
<tr>
<td>in a file below <code>/etc</code>, mode 600 or 640</td>
<td>good for one server</td>
</tr>
<tr>
<td>in a <strong>secret store</strong> (Vault, or the service of a cloud)</td>
<td>best for many servers: central, with a log of who read what</td>
</tr>
<tr>
<td>in a command line</td>
<td>no. <code>ps</code> shows it to all users, and <code>sudo</code> writes it into its log</td>
</tr>
<tr>
<td>in a chat, a mail, a ticket</td>
<td>no. It stays there for years</td>
</tr>
</tbody></table></div>
<p>The rights of the file matter. systemd reads this file as root before it starts the program, so <code>600</code> is enough. <code>640</code> with the group <code>www-data</code> is needed only when a program opens the file by itself. Here you see the second form:</p>
<pre><code>$ ls -l /etc/moorings/moorings.env
-rw-r----- 1 root www-data 1893 Nov 15 09:14 /etc/moorings/moorings.env
</code></pre>
<p>Other programs and new colleagues still need to know which settings exist. For this there is a file such as <code>moorings.env.example</code>: all names, no values. It may stand in Git.</p>
<h2 id="s-the-helpful-error-page">The helpful error page</h2>
<p>Many frameworks have a <strong>debug mode</strong>. When the program breaks, it shows everything: the place in the code, the query, often all settings. For a programmer this is wonderful. On a public server it is a gift for an attacker, and it takes only one address that breaks.</p>
<p>A page for visitors should contain two things: a friendly sentence, and a number. With the number you find the details in the log.</p>
<p>Testers look for such pages on purpose. They ask for things that do not exist, send letters where a number is expected, and look for words like <em>Traceback</em>. In lists of weaknesses this is <em>generation of error message containing sensitive information</em> (CWE-209).</p>
<h2 id="s-when-a-secret-has-leaked">When a secret has leaked</h2>
<p>Once a stranger has seen it, it is no longer a secret. Deleting the page does not help, and hoping does not either. Replace it. This is called <strong>rotation</strong>.</p>
<ol>
<li>Make a new secret.</li>
<li>Set it where the door is (in the database, at the service).</li>
<li>Set it where it is used (settings), and restart the programs.</li>
<li>Check that everything works, and that the old one really does <strong>not</strong> work any more.</li>
<li>Look into the logs: was the old one used by somebody else?</li>
<li>Find the copies: backups, other servers, old files.</li>
</ol>
<p>Between steps 2 and 3 there is a moment when both sides do not fit. Moorings hides it for a while, because its open connections go on working. Only the next new connection fails. Services with two keys at the same time avoid the gap: add the new one, change all programs, then switch off the old one.</p>
<p>A good secret comes from a machine, not from your head:</p>
<pre><code>openssl rand -hex 32          64 characters, 32 random bytes
</code></pre>
<p>It is useful to change secrets from time to time even without a leak. Then everybody knows how it is done, and a leak that nobody noticed ends one day.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://12factor.net/config" target="_blank" rel="noopener noreferrer">The Twelve-Factor App: Config</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: Secrets management</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/209.html" target="_blank" rel="noopener noreferrer">CWE-209: Error message containing sensitive information</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/798.html" target="_blank" rel="noopener noreferrer">CWE-798: Use of hard-coded credentials</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"12-logs-and-health",title:"Logs, metrics and health checks",summary:"A customer reads you a number over the phone, and you find his request among thousands. Give every request one number for all logs, let a program read them, and teach the portal to say honestly whether it is well.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["logging","request id","json logs","health check","metrics","monitoring"],objectives:["Find one request in the logs of several programs","Write structured logs and search them with jq","Tell a liveness check from a readiness check","Keep secrets out of logs"],standards:{nist:["SP 800-92"],owasp:["A09:2021"],cwe:["CWE-532","CWE-778"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","tide","wake","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Tyler: the customers call me",body:"They read numbers to me from an error page, and I have no idea what to do with them. And yesterday around noon something was broken for a minute, but nobody can tell me what. Can you make sense of our logs? The sudo password is shellschool.",icon:"terminal"},arch:{apps:2,oldlog:!0,nginx:`# Moorings, the customer portal
upstream moorings_app {
    server 127.0.0.1:8001;
    server 127.0.0.1:8002;
}

server {
    listen 80;
    server_name moorings.harbourline.lab;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name moorings.harbourline.lab;
    ssl_certificate     /etc/ssl/certs/moorings.pem;
    ssl_certificate_key /etc/ssl/private/moorings.key;

    access_log /var/log/nginx/moorings.access.log;
    error_log  /var/log/nginx/moorings.error.log;

    location /static/ {
        root /srv/www/moorings;
    }

    location / {
        proxy_pass http://moorings_app;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
`}},checks:[{id:"number",title:"Ask for `/prices`. The error page shows a number. Find this number in the journal of `moorings-1` or `moorings-2`. Which table is missing?",type:"answer_submitted",prompt:"Table",accept:["price_list"],see:{t:"One number for every program",id:"s-one-number-for-every-program"},near:[{k:"ans",v:"prices",html:"That is the page. Which table did it want to read? Look at the line with <code>relation</code>."},{k:"prog",name:"journalctl"}],hints:["Ask for the page yourself: <code>curl -s https://moorings.harbourline.lab/prices</code>. Copy the number.","<code>journalctl -u moorings-1 -u moorings-2 | grep THE-NUMBER</code>","One line says that the relation (that means: the table) <strong>price_list</strong> does not exist."],learnHtml:"A customer calls: the page with the prices is broken, and it shows a number. The number is not for him, it is for you. The same number stands in the log, next to the reason.",answer:{v:"price_list"},titleHtml:"Ask for <code>/prices</code>. The error page shows a number. Find this number in the journal of <code>moorings-1</code> or <code>moorings-2</code>. Which table is missing?"},{id:"level",title:"Most lines say that all is well. Let the journal show **only errors** of both copies",detail:"Option `-p`",type:"simulated_state",condition:"typed(/journalctl.*(-p|--priority)[ =]?(err|error|3)\\b/)",see:{t:"Levels",id:"s-levels"},near:[{k:"prog",name:"journalctl"}],hints:["The option is <code>-p</code>, for priority.","<code>journalctl -u moorings-1 -u moorings-2 -p err</code>"],learnHtml:"Without a number, you want to see the errors first. Each line has a level, and the journal can filter by it.",answer:{cmds:["journalctl -u moorings-1 -u moorings-2 -p err --no-pager"]},titleHtml:"Most lines say that all is well. Let the journal show <strong>only errors</strong> of both copies",detailHtml:"Option <code>-p</code>"},{id:"pass",title:"nginx and Moorings have no common number yet. Let nginx pass on its own number: the header `X-Request-ID` with `$request_id`. Check it with `/debug/request`",type:"simulated_state",condition:'rawLike(/ \\/debug\\/request [\\s\\S]*=>\\n[\\s\\S]*"X-Request-ID": "[0-9a-f]{32}"/)',see:{t:"One number for every program",id:"s-one-number-for-every-program"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake, and it names the line."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /X-Request-ID/i)",html:"The line is there. Reload nginx, and ask for <code>/debug/request</code>."},{k:"prog",name:"nginx"}],hints:["The line belongs to the other <code>proxy_set_header</code> lines in <code>location /</code>.","<code>proxy_set_header X-Request-ID $request_id;</code>, then <code>sudo nginx -t</code>, reload, and ask for <code>/debug/request</code>."],learnHtml:"The number of Moorings is known only to Moorings. nginx stands in front, so nginx should give the number, and hand it on. Moorings takes the number if it finds one in the request.",answer:{cmds:["sudo sed -i 's#^        proxy_set_header X-Forwarded-Proto $scheme;#&\\n        proxy_set_header X-Request-ID $request_id;#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","curl -s https://moorings.harbourline.lab/debug/request"]},titleHtml:"nginx and Moorings have no common number yet. Let nginx pass on its own number: the header <code>X-Request-ID</code> with <code>$request_id</code>. Check it with <code>/debug/request</code>"},{id:"format",title:"Now let nginx write this number into its log, together with `$request_time`",detail:"`log_format`, and its name behind the path in `access_log`",type:"simulated_state",condition:"has(/var/log/nginx/moorings.access.log, /\\b[0-9a-f]{32}\\b/) && reloaded($request_time)",see:{t:"One number for every program",id:"s-one-number-for-every-program"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake. <code>log_format</code> may not stand inside of <code>server</code>, and the text needs single quotes."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /log_format/) && !has(/etc/nginx/sites-available/moorings, /access_log\\s+\\S+\\s+\\w+;/)",html:"The format exists, but nobody uses it. Write its name at the end of the line <code>access_log</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /log_format/) && !has(/etc/nginx/sites-available/moorings, /\\$request_time/)",html:"Good. <code>$request_time</code> is still missing in the format."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /log_format/)",html:"Reload nginx, then make a request. The new format counts only for new lines."},{k:"prog",name:"nginx"}],hints:["The lesson has a complete <code>log_format</code>. It stands above the blocks <code>server</code>, for example right after the first line.","In the server block for 443, the line becomes <code>access_log /var/log/nginx/moorings.access.log timed;</code>","Test, reload, make a request, and read the log with <code>sudo tail -2</code>."],learnHtml:"nginx hands the number on, but its own log does not show it yet. Give the log a new format. On this occasion you also add the time, because the normal format does not contain it.",answer:{cmds:[`sudo sed -i "1a log_format timed '\\$remote_addr [\\$time_local] \\"\\$request\\" \\$status \\$body_bytes_sent rt=\\$request_time up=\\$upstream_addr id=\\$request_id';\\n" /etc/nginx/sites-available/moorings`,"sudo sed -i 's#moorings.access.log;#moorings.access.log timed;#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","curl -s 'https://moorings.harbourline.lab/track?ref=HB-26-0147' > /dev/null","sudo tail -2 /var/log/nginx/moorings.access.log"]},titleHtml:"Now let nginx write this number into its log, together with <code>$request_time</code>",detailHtml:"<code>log_format</code>, and its name behind the path in <code>access_log</code>"},{id:"follow",title:"Follow one request: take its number from the log of nginx, and find the same request in the journal with `grep`",type:"simulated_state",condition:"typed(/journalctl.*\\|\\s*grep\\s.*([0-9a-f]{32}|\\$\\()/)",see:{t:"One number for every program",id:"s-one-number-for-every-program"},near:[{k:"cmd",re:"journalctl",fl:"",html:"Send the journal through a pipe into <code>grep</code>, and give it the complete number."}],hints:["<code>sudo tail -1 /var/log/nginx/moorings.access.log</code>. The number stands behind <code>id=</code>.","<code>journalctl -u moorings-1 -u moorings-2 | grep THE-NUMBER</code>, with your number of 32 signs.","If nothing comes, take a line that is not about a file below <code>/static/</code>. These never reach Moorings."],learnHtml:"Now play it through once. You see something strange in the log of nginx, and you want to know what the application did at this moment.",answer:{cmds:["journalctl -u moorings-1 -u moorings-2 --no-pager | grep $(sudo tail -1 /var/log/nginx/moorings.access.log | grep -o '[0-9a-f]\\{32\\}')"]},titleHtml:"Follow one request: take its number from the log of nginx, and find the same request in the journal with <code>grep</code>"},{id:"json",title:"Text is for people, JSON is for programs. Switch `LOG_FORMAT` to `json` in both copies, and make a request",type:"simulated_state",condition:"runs(LOG_FORMAT == json) && appup(moorings-1) && appup(moorings-2) && sinceTraceLike(follow, /moorings-\\d/)",see:{t:"Logs for programs",id:"s-logs-for-programs"},near:[{k:"if",cond:"has(/etc/moorings/moorings.env, /^LOG_FORMAT=json/m) && !runs(LOG_FORMAT == json)",html:"The file is right. Restart both copies."},{k:"if",cond:"runs(LOG_FORMAT == json)",html:"It is running. Now make a request."},{k:"prog",name:"systemctl"}],hints:["The setting is <code>LOG_FORMAT</code>.","<code>sudo sed -i &#39;s/^LOG_FORMAT=.*/LOG_FORMAT=json/&#39; /etc/moorings/moorings.env</code>, then <code>sudo systemctl restart moorings-1 moorings-2</code>","Then make a request, and look: <code>journalctl -u moorings-1 -u moorings-2 -n 2 -o cat</code>"],learnHtml:"Reading line by line works for ten requests. For a day with thousands, let a program do it. Moorings can write each line as a JSON object.",answer:{cmds:["sudo sed -i 's/^LOG_FORMAT=.*/LOG_FORMAT=json/' /etc/moorings/moorings.env","sudo systemctl restart moorings-1 moorings-2","curl -s https://moorings.harbourline.lab/ > /dev/null","journalctl -u moorings-1 -u moorings-2 -n 2 -o cat --no-pager"]},titleHtml:"Text is for people, JSON is for programs. Switch <code>LOG_FORMAT</code> to <code>json</code> in both copies, and make a request"},{id:"bad",title:"Yesterday's log is in this form already: `/var/log/moorings/yesterday.json`. How many requests ended with a status of 500 or more?",type:"answer_submitted",prompt:"Number",accept:["9","nine"],see:{t:"Logs for programs",id:"s-logs-for-programs"},near:[{k:"ans",v:"520",html:"That is the number of all lines. Keep only those with a status of 500 or more."},{k:"prog",name:"jq"}],hints:["<code>select</code> keeps only the lines that fit.","<code>jq -r &#39;select(.status &gt;= 500) | .status&#39; /var/log/moorings/yesterday.json | wc -l</code>","There were <strong>9</strong>."],learnHtml:"Now the question of Tyler: what was wrong yesterday? The file has 520 lines. You are looking for answers with a status of 500 or more. Those are the ones where the server was at fault.",answer:{v:"9"},titleHtml:"Yesterday&#39;s log is in this form already: <code>/var/log/moorings/yesterday.json</code>. How many requests ended with a status of 500 or more?"},{id:"noon",title:"At what time did they happen? Give hours and minutes, in UTC",type:"answer_submitted",prompt:"Time, like 08:15",accept:["12:40"],see:{t:"Logs for programs",id:"s-logs-for-programs"},near:[{k:"prog",name:"jq"}],hints:["The field is called <code>time</code>.","<code>jq -r &#39;select(.status &gt;= 500) | .time + &quot; &quot; + .path&#39; /var/log/moorings/yesterday.json</code>","All of them happened at <strong>12:40</strong>. The status was 503: the database did not answer."],learnHtml:"Nine errors in a day could be bad luck. Nine errors within one minute have a common cause. So always look at the time as well.",answer:{v:"12:40"},titleHtml:"At what time did they happen? Give hours and minutes, in UTC"},{id:"slow",title:"Which path was the slowest of the whole day?",type:"answer_submitted",prompt:"Path",accept:["/report"],see:{t:"Logs for programs",id:"s-logs-for-programs"},near:[{k:"ans",v:"/bookings",html:"More than two seconds are slow, but there is something worse."},{k:"prog",name:"jq"}],hints:["The option for this is <code>-s</code>.","<code>jq -rs &#39;max_by(.ms) | .path&#39; /var/log/moorings/yesterday.json</code>","It is <strong>/report</strong>, with almost a minute. You know the cure from the lab about queues."],learnHtml:"And which page was the slowest? For this question <code>jq</code> has to compare all lines with each other. So it must read them into one list first.",answer:{v:"/report"},titleHtml:"Which path was the slowest of the whole day?"},{id:"guess",title:"One address got the status 401 again and again. Which one?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.77"],see:{t:"What must not be in a log",id:"s-what-must-not-be-in-a-log"},near:[{k:"ans",v:"198.51.100.14",html:"This one failed only once. Count them."},{k:"prog",name:"jq"}],hints:["Count the addresses: <code>... | sort | uniq -c | sort -rn</code>","<code>jq -r &#39;select(.status == 401) | .client&#39; /var/log/moorings/yesterday.json | sort | uniq -c</code>","It is <strong>203.0.113.77</strong>, with 22 attempts in less than a minute."],learnHtml:"Not every problem shows up as a 500. 401 means that somebody was not let in. Once is a typing mistake. Twenty times from the same address is something else.",answer:{v:"203.0.113.77"},titleHtml:"One address got the status 401 again and again. Which one?"},{id:"secret",title:"Somebody has sent a key in the address, and now it stands in the log. Which key?",type:"answer_submitted",prompt:"Key",accept:["mk_tea_51bd60","key=mk_tea_51bd60"],see:{t:"What must not be in a log",id:"s-what-must-not-be-in-a-log"},near:[{k:"prog",name:"grep"}],hints:["<code>jq -c &#39;select(.status == 401 and .client == &quot;198.51.100.14&quot;)&#39; /var/log/moorings/yesterday.json</code>","Or search for the beginning of such keys: <code>grep mk_ /var/log/moorings/yesterday.json</code>","The key is <strong>mk_tea_51bd60</strong>. Northwind Tea needs a new one."],learnHtml:"That single other 401 is interesting, too. Look at the complete line. A customer has sent his key in the wrong place, and now everybody who may read this log knows it.",answer:{v:"mk_tea_51bd60"},titleHtml:"Somebody has sent a key in the address, and now it stands in the log. Which key?"},{id:"alive",title:"Moorings has two pages about its health, `/healthz` and `/readyz`. Stop the database, and ask for both. Which one says that something is wrong?",type:"answer_submitted",prompt:"Path",accept:["/readyz","readyz"],see:{t:"Alive or ready?",id:"s-alive-or-ready"},near:[{k:"ans",v:"/healthz",html:"It says <code>ok</code>, whatever happens to the database. Look at the other one."}],hints:["<code>sudo systemctl stop postgresql</code>","Then <code>curl -i https://moorings.harbourline.lab/healthz</code> and the same for <code>/readyz</code>.","<strong>/readyz</strong> says 503, and names the database. <code>/healthz</code> says ok, because the process is alive."],learnHtml:"A load balancer does not read logs. It asks a page, every few seconds, whether this copy can work. Moorings has two such pages. Find out how they differ, by making the portal ill.",answer:{v:"/readyz"},titleHtml:"Moorings has two pages about its health, <code>/healthz</code> and <code>/readyz</code>. Stop the database, and ask for both. Which one says that something is wrong?"},{id:"ready",title:"Start the database, and let `/readyz` tell you that all is well again",type:"simulated_state",after:"alive",condition:"active(postgresql) && sinceRawLike(alive, / \\/readyz [\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",see:{t:"Alive or ready?",id:"s-alive-or-ready"},near:[{k:"if",cond:"active(postgresql)",html:"The database runs. Now ask for <code>/readyz</code>."},{k:"prog",name:"systemctl"}],hints:["The service is called <code>postgresql</code>.","<code>sudo systemctl start postgresql</code>, then ask for <code>/readyz</code>."],learnHtml:"Repair it. A load balancer would now notice by itself that the copy can work again, and send visitors to it. No person has to do anything.",answer:{cmds:["sudo systemctl start postgresql","curl -i https://moorings.harbourline.lab/readyz"]},titleHtml:"Start the database, and let <code>/readyz</code> tell you that all is well again"}],flags:[],quiz:[{id:"q1",prompt:"What is a request ID good for?",options:["It makes the request faster","It proves who the visitor is","It counts the visitors of a day","It finds a request in all logs"],correct:3,explanation:"nginx makes the number and hands it on. Each program writes it into its lines, so one search finds the whole story.",promptHtml:"What is a request ID good for?",optionsHtml:["It makes the request faster","It proves who the visitor is","It counts the visitors of a day","It finds a request in all logs"],explHtml:"nginx makes the number and hands it on. Each program writes it into its lines, so one search finds the whole story."},{id:"q2",prompt:"The database is down. What should /healthz (is the process alive?) of the application answer?",options:["404","503, so that the process is killed and started again","200, because the process itself is well","Nothing at all"],correct:2,explanation:"A restart would not repair the database. If all copies were restarted again and again, the failure would only become larger. The readiness check is the one that says no.",promptHtml:"The database is down. What should /healthz (is the process alive?) of the application answer?",optionsHtml:["404","503, so that the process is killed and started again","200, because the process itself is well","Nothing at all"],explHtml:"A restart would not repair the database. If all copies were restarted again and again, the failure would only become larger. The readiness check is the one that says no."},{id:"q3",prompt:"Which of these belongs into a log?",options:["The time and the address of a failed sign-in","The session cookie","The full number of a credit card","The password of a failed sign-in"],correct:0,explanation:"A log is read by many people and kept for a long time. Write what happened, and not the secret itself.",promptHtml:"Which of these belongs into a log?",optionsHtml:["The time and the address of a failed sign-in","The session cookie","The full number of a credit card","The password of a failed sign-in"],explHtml:"A log is read by many people and kept for a long time. Write what happened, and not the secret itself."},{id:"q4",prompt:"What is the advantage of logs in JSON?",options:["They are easier to read for people","A program finds each value by its name","They are shorter","They cannot be changed"],correct:1,explanation:"No guessing with patterns: .status and .ms are fields. Tools that collect logs understand them at once.",promptHtml:"What is the advantage of logs in JSON?",optionsHtml:["They are easier to read for people","A program finds each value by its name","They are shorter","They cannot be changed"],explHtml:"No guessing with patterns: .status and .ms are fields. Tools that collect logs understand them at once."},{id:"q5",prompt:"What can a metric do that a single log line cannot?",options:["Show the text of an error","Raise an alarm at a limit","Repair a program without any help","Tell which customer had the problem"],correct:1,explanation:"A metric is a number that is measured again and again. It says that something is wrong. The log then says what.",promptHtml:"What can a metric do that a single log line cannot?",optionsHtml:["Show the text of an error","Raise an alarm at a limit","Repair a program without any help","Tell which customer had the problem"],explHtml:"A metric is a number that is measured again and again. It says that something is wrong. The log then says what."}],groups:[{title:"A number on the phone",checks:["number","level"]},{title:"One number for all",checks:["pass","format","follow"]},{title:"Let a program read",checks:["json","bad","noon","slow","guess","secret"]},{title:"How are you?",checks:["alive","ready"]}],walk:`<ol>
<li><code>curl -s https://moorings.harbourline.lab/prices</code>, then <code>journalctl -u moorings-1 -u moorings-2 | grep NUMBER</code></li>
<li>The same journal, with <code>-p err</code>.</li>
<li>One more <code>proxy_set_header</code>. Test, reload, look at <code>/debug/request</code>.</li>
<li>Write the <code>log_format</code> above <code>server</code>, and its name at the end of the line <code>access_log</code>. Reload, make a request, read the log.</li>
<li><code>sudo tail -1</code> the log of nginx, copy the number behind <code>id=</code>, then <code>journalctl ... | grep</code>.</li>
<li><code>LOG_FORMAT=json</code>, then restart both.</li>
<li><code>select(.status &gt;= 500)</code>, then <code>wc -l</code>.</li>
<li>The field <code>time</code>.</li>
<li><code>max_by(.ms)</code></li>
<li><code>sort | uniq -c | sort -rn</code></li>
<li><code>grep key= FILE</code>, or look for <code>mk_</code>.</li>
<li><code>sudo systemctl stop postgresql</code>, then <code>curl -i</code> for both pages.</li>
<li>Start it, and ask <code>/readyz</code> again.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How one number connects the logs of all programs</li>
<li>How to search logs that are made for programs</li>
<li>What metrics and health checks are, and how load balancers use them</li>
<li>What must never stand in a log</li>
</ul>
<h2 id="s-three-ways-to-see">Three ways to see</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Answers the question</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Metric</strong></td>
<td>Is something wrong?</td>
<td>12 percent of the requests fail</td>
</tr>
<tr>
<td><strong>Trace</strong></td>
<td>Where in the chain?</td>
<td>the span of the database is red</td>
</tr>
<tr>
<td><strong>Log</strong></td>
<td>What exactly happened?</td>
<td>relation &quot;price_list&quot; does not exist</td>
</tr>
</tbody></table></div>
<p>You need all three. The metric wakes you up, the trace shows the place, the log explains it. Together they are often called <strong>observability</strong>.</p>
<h2 id="s-one-number-for-every-program">One number for every program</h2>
<p>nginx has a log, each copy of Moorings has a log, the database has a log. The same request stands in all of them, but how do you find it? By the time? A busy portal answers a hundred requests in one second.</p>
<p>So the first program in the chain gives the request a number, the <strong>request ID</strong> or <em>correlation ID</em>. It sends the number on in a header, and everybody writes it into his log. nginx makes such a number for each request and calls it <code>$request_id</code>:</p>
<pre><code>        proxy_set_header X-Request-ID $request_id;
</code></pre>
<p>For its own log, nginx needs a format that contains the number. <code>log_format</code> stands outside of <code>server</code>, and gets a name. <code>access_log</code> uses the name:</p>
<pre><code>log_format timed &#39;$remote_addr [$time_local] &quot;$request&quot; $status $body_bytes_sent &#39;
                 &#39;rt=$request_time up=$upstream_addr id=$request_id&#39;;

server {
    ...
    access_log /var/log/nginx/moorings.access.log timed;
</code></pre>
<p><code>$request_time</code> is the time in seconds from the first byte of the visitor to the last byte of the answer. <code>$upstream_addr</code> says which copy has answered. Both are missing in the normal format, and you will miss them on the first bad day.</p>
<p>The visitor may see the number, too. It tells an attacker nothing, and it makes every phone call shorter: &quot;Please read me the number on the page.&quot;</p>
<h2 id="s-levels">Levels</h2>
<p>Each line has a level. <code>journalctl -p err</code> shows only errors and worse.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Level</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>debug</code></td>
<td>details for the programmer. Off in production</td>
</tr>
<tr>
<td><code>info</code></td>
<td>normal events: a request, a sign-in</td>
</tr>
<tr>
<td><code>warning</code></td>
<td>strange, but it went on: a slow query, a second try</td>
</tr>
<tr>
<td><code>error</code></td>
<td>something did not work, somebody should look</td>
</tr>
</tbody></table></div>
<p>If everything is an error, nobody reads errors any more.</p>
<h2 id="s-logs-for-programs">Logs for programs</h2>
<p>A line for people looks like this:</p>
<pre><code>INFO GET /track 200 ms=38 client=192.0.2.18 request_id=5b91b375...
</code></pre>
<p>The same as one JSON object:</p>
<pre><code>{&quot;time&quot;:&quot;2026-11-17T06:01:19.046Z&quot;,&quot;level&quot;:&quot;info&quot;,&quot;method&quot;:&quot;GET&quot;,&quot;path&quot;:&quot;/track&quot;,&quot;status&quot;:200,&quot;ms&quot;:38,&quot;client&quot;:&quot;192.0.2.18&quot;,...}
</code></pre>
<p>This is a <strong>structured log</strong>. One line is one object, so the usual tools still work. With <code>jq</code> you ask questions:</p>
<pre><code>jq -r &#39;select(.status &gt;= 500) | .time&#39; FILE           when did errors happen?
jq -r &#39;select(.path == &quot;/track&quot;) | .ms&#39; FILE          how long did this page take?
jq -rs &#39;max_by(.ms) | .path&#39; FILE                     the slowest one
jq -r &#39;select(.status == 401) | .client&#39; FILE | sort | uniq -c | sort -rn
</code></pre>
<p><code>-s</code> reads all lines into one list. You need it for questions about the whole, such as the largest value.</p>
<p>On many servers, a small program sends all logs to a central place. That helps in searching, and it has a second reason: an attacker who controls a server can delete the logs on it, but not the copies somewhere else.</p>
<h2 id="s-what-must-not-be-in-a-log">What must not be in a log</h2>
<p>Logs are read by many people, copied, and kept for months. So: no passwords, no keys, no session cookies, no card numbers. The most common mistake is an address: everything behind the question mark ends up in the logs of all programs on the way. That is why keys belong into a header. If it has happened, the key is burnt and has to be replaced.</p>
<p>But <em>do</em> write down: sign-ins that worked and that failed, refused access, changes of rights, with time and address. Without them you will never know what an intruder did.</p>
<h2 id="s-metrics">Metrics</h2>
<p>A <strong>metric</strong> is a number that is measured again and again. Many programs show their numbers at <code>/metrics</code>, in a format that comes from the tool Prometheus:</p>
<pre><code>http_requests_total{method=&quot;GET&quot;,code=&quot;200&quot;} 1843
jobs_waiting 0
</code></pre>
<p>A monitoring system reads this page every few seconds, draws curves, and calls somebody when a limit is reached. Four numbers are worth watching for each service: how many requests, how many errors, how long they take, and how full the resources are.</p>
<p>Such a page is for your own people. In the lab about trust boundaries you will close it for the rest of the world.</p>
<h2 id="s-alive-or-ready">Alive or ready?</h2>
<p>A load balancer and a system that starts programs want to know whether a copy is well. There are two different questions:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Liveness</th>
<th>Readiness</th>
</tr>
</thead>
<tbody><tr>
<td>Question</td>
<td>Is the process alive?</td>
<td>Can it do useful work now?</td>
</tr>
<tr>
<td>Usual address</td>
<td><code>/healthz</code>, <code>/livez</code></td>
<td><code>/readyz</code></td>
</tr>
<tr>
<td>Tests</td>
<td>almost nothing: it answers, so it lives</td>
<td>the things it needs: database, storage</td>
</tr>
<tr>
<td>If the answer is no</td>
<td>start the process again</td>
<td>send no visitors, but leave it alone</td>
</tr>
</tbody></table></div>
<p>Do not mix them up. If the database is down and the <em>liveness</em> check fails, all copies are killed and started again, over and over. That repairs nothing, and it makes the failure longer.</p>
<p>A health page should be cheap, and it should not tell strangers much. The detailed answer belongs to your own network.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://nginx.org/en/docs/http/ngx_http_log_module.html#log_format" target="_blank" rel="noopener noreferrer">nginx: log_format</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: Logging cheat sheet</a></li>
<li><a href="https://kubernetes.io/docs/concepts/workloads/pods/probes/" target="_blank" rel="noopener noreferrer">Kubernetes: Liveness, readiness and startup probes</a></li>
<li><a href="https://sre.google/sre-book/monitoring-distributed-systems/" target="_blank" rel="noopener noreferrer">Google SRE Book: Monitoring distributed systems</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"13-monolith-and-microservices",title:"Monolith and microservices",summary:"The bills have moved out of Moorings into a service of their own. Now one slow neighbour stops the whole account page. Teach Moorings to wait less and to do without, then split off a second service and count the price.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["microservices","monolith","timeout","fallback","distributed tracing","api gateway"],objectives:["Compare a monolith with small services","Find the service that slows down a page","Use timeouts and fallbacks","Judge what a split costs"],standards:{nist:["SP 800-204"],cwe:["CWE-306","CWE-1088"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","wake","tide","editor","files","guide"],open:["terminal","wake"],banner:!1,notify:{title:"From Martin: microservices!",body:"I read about it on the train. The bills are a service of their own now, the unit is called bills. It listens on 127.0.0.1:8102. Next I want to move the sailings out, that service is installed but not started. Oh, and customers say that the account page hangs. Is that related? The sudo password is shellschool.",icon:"wake"},arch:{services:["bills","sailings"],slow:["bills"],down:["sailings"],disabled:["sailings"],env:{BILLS_URL:"http://127.0.0.1:8102"}}},checks:[{id:"hang",title:"Sign in as `nora` with `curl`, and ask for `/account`. Let curl measure the time",detail:"Password `Kettle-Harbour-4`, option `-w '%{time_total}\\n'`",type:"simulated_state",condition:"traceLike(/moorings > postgresql > bills GET \\/account 200/) || traceLike(/bills.* GET \\/account 200/)",see:{t:"One request, many programs",id:"s-one-request-many-programs"},near:[{k:"if",cond:"rawLike(/ \\/account [\\s\\S]*=>\\nHTTP\\/\\S+ 302/)",html:"You are not signed in. Send the cookie with <code>-b jar.txt</code>."},{k:"prog",name:"curl"}],hints:["Sign in: <code>curl -s -c jar.txt -d &#39;user=nora&amp;password=Kettle-Harbour-4&#39; https://moorings.harbourline.lab/login</code>","Then <code>curl -s -o /dev/null -w &#39;%{time_total}\\n&#39; -b jar.txt https://moorings.harbourline.lab/account</code>"],learnHtml:"First see what the customers see. The page does come in the end, but nobody waits that long. In this lab the time passes quickly for you, so let <code>curl</code> measure it.",answer:{cmds:["curl -s -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' https://moorings.harbourline.lab/login","curl -s -o /dev/null -w '%{time_total}\\n' -b jar.txt https://moorings.harbourline.lab/account"]},titleHtml:"Sign in as <code>nora</code> with <code>curl</code>, and ask for <code>/account</code>. Let curl measure the time",detailHtml:"Password <code>Kettle-Harbour-4</code>, option <code>-w &#39;%{time_total}\\n&#39;</code>"},{id:"who",title:"Open this trace in Wake. Which service took more than 20 seconds?",type:"answer_submitted",prompt:"Service",accept:["bills"],see:{t:"One request, many programs",id:"s-one-request-many-programs"},near:[{k:"ans",v:"moorings",html:"Its bar is long, too, but only because it waits. Whom did it call?"},{k:"ans",v:"postgresql",html:"Its bars are short. Look at the lowest long one."}],hints:["In Wake, open <code>GET /account</code>.","Follow the long bars down. The bar of the one who waits is as long as the bar of the one who is slow. Take the lowest long bar.","It is <strong>bills</strong>. Moorings only waited for it."],learnHtml:"More than 24 seconds. The page is made by three programs and a database now. Guessing would take you half a day. The trace takes ten seconds.",answer:{v:"bills"},titleHtml:"Open this trace in Wake. Which service took more than 20 seconds?"},{id:"reason",title:"This service has a log of its own. For which **system** was it waiting?",type:"answer_submitted",prompt:"System",accept:["accounting system","the accounting system","accounting"],see:{t:"One request, many programs",id:"s-one-request-many-programs"},near:[{k:"prog",name:"journalctl"}],hints:["<code>journalctl -u bills</code>","There is a warning with <code>waiting for</code>.","It was waiting for the <strong>accounting system</strong>. That is another program again."],learnHtml:"You know the place, but not the reason. The small service has its own unit and its own log. Whoever splits a program also splits the logs.",answer:{v:"accounting system"},titleHtml:"This service has a log of its own. For which <strong>system</strong> was it waiting?"},{id:"timeout",title:"Moorings waits up to 30 seconds for others. Set `SERVICE_TIMEOUT` to `2`, restart `moorings`, and ask for `/account` again. Which status comes now?",type:"answer_submitted",prompt:"Number",accept:["504","504 Gateway Timeout"],see:{t:"The slow neighbour",id:"s-the-slow-neighbour"},near:[{k:"ans",v:"200",html:"Then it still waits. Is the setting changed, and <code>moorings</code> restarted?"},{k:"ans",v:"302",html:"You are not signed in. Sign in again."}],hints:["The setting is <code>SERVICE_TIMEOUT</code>, in seconds.","<code>sudo sed -i &#39;s/^SERVICE_TIMEOUT=.*/SERVICE_TIMEOUT=2/&#39; /etc/moorings/moorings.env</code>, then restart, then ask for <code>/account</code> with <code>-i</code>.","The status is <strong>504</strong>, Gateway Timeout. This time Moorings says it, not nginx."],learnHtml:"Moorings is patient, and that is its mistake. While it waits, this process can serve nobody else. Normally the bills come within milliseconds. So two seconds are more than enough.",answer:{v:"504"},titleHtml:"Moorings waits up to 30 seconds for others. Set <code>SERVICE_TIMEOUT</code> to <code>2</code>, restart <code>moorings</code>, and ask for <code>/account</code> again. Which status comes now?"},{id:"fallback",title:"Fast, but still broken: the customer wanted to see his bookings! Switch on `SERVICE_FALLBACK`, so that the page appears without the bills",type:"simulated_state",condition:"runs(SERVICE_TIMEOUT == 2) && runs(SERVICE_FALLBACK == on) && rawLike(/ \\/account [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*We cannot show your bills/)",see:{t:"The slow neighbour",id:"s-the-slow-neighbour"},near:[{k:"if",cond:"runs(SERVICE_FALLBACK == on) && !runs(SERVICE_TIMEOUT == 2)",html:"The timeout is not 2 seconds yet. Look at the task before."},{k:"if",cond:"has(/etc/moorings/moorings.env, /^SERVICE_FALLBACK=on/m) && !runs(SERVICE_FALLBACK == on)",html:"The file is right. Restart <code>moorings</code>."},{k:"if",cond:"runs(SERVICE_FALLBACK == on)",html:"It is on. Now ask for <code>/account</code>, signed in."},{k:"prog",name:"systemctl"}],hints:["The setting is <code>SERVICE_FALLBACK=on</code>. Restart, then read the page.","<code>sudo sed -i &#39;s/^SERVICE_FALLBACK=.*/SERVICE_FALLBACK=on/&#39; /etc/moorings/moorings.env</code>","<code>sudo systemctl restart moorings</code>, then <code>curl -s -b jar.txt https://moorings.harbourline.lab/account</code>"],learnHtml:"An error after two seconds is honest, but the customer still sees nothing. His bookings are there, his papers are there. Only one part is missing. So show the page without it, and say so.",answer:{cmds:["sudo sed -i 's/^SERVICE_TIMEOUT=.*/SERVICE_TIMEOUT=2/' /etc/moorings/moorings.env","sudo sed -i 's/^SERVICE_FALLBACK=.*/SERVICE_FALLBACK=on/' /etc/moorings/moorings.env","sudo systemctl restart moorings","curl -s -b jar.txt https://moorings.harbourline.lab/account"]},titleHtml:"Fast, but still broken: the customer wanted to see his bookings! Switch on <code>SERVICE_FALLBACK</code>, so that the page appears without the bills"},{id:"cure",title:"Now help the ill service itself: restart `bills`, and get a complete account page",type:"simulated_state",condition:"sinceRawLike(fallback, / \\/account [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*1840\\.50/)",see:{t:"The slow neighbour",id:"s-the-slow-neighbour"},near:[{k:"if",cond:"sinceRawLike(fallback, / \\/account [\\s\\S]*We cannot show your bills/)",html:"The page still comes without bills. Is the service running? <code>systemctl status bills</code>"},{k:"prog",name:"systemctl"}],hints:["You restart only this one service. Nobody else notices. This is what services are good for.","<code>sudo systemctl restart bills</code>, then ask for <code>/account</code>. The bills must be there: £1840.50."],learnHtml:"Now the portal is safe from its neighbour. That gives you time to look after the neighbour itself. Its connection to the accounting system hangs. A restart opens a new one.",answer:{cmds:["sudo systemctl restart bills","curl -s -b jar.txt https://moorings.harbourline.lab/account"]},titleHtml:"Now help the ill service itself: restart <code>bills</code>, and get a complete account page"},{id:"both",title:"Two programs, two logs, one request. Show the journal of `moorings` **and** `bills` together",type:"simulated_state",condition:"typed(/journalctl(?=.*(-u |--unit[= ])bills)(?=.*(-u |--unit[= ])moorings)/)",see:{t:"One request, many programs",id:"s-one-request-many-programs"},near:[{k:"prog",name:"journalctl"}],hints:["<code>journalctl</code> takes the option <code>-u</code> more than once.","<code>journalctl -u moorings -u bills -n 10</code>. Compare <code>request_id</code>."],learnHtml:"One request leaves lines in two logs now. The journal can mix them, sorted by time. And because Moorings hands its request number on, both lines carry the same one.",answer:{cmds:["journalctl -u moorings -u bills -n 10 --no-pager"]},titleHtml:"Two programs, two logs, one request. Show the journal of <code>moorings</code> <strong>and</strong> <code>bills</code> together"},{id:"open",title:"Ask the service `bills` directly for customer 1: `http://127.0.0.1:8102/bills?customer=1`. You are not signed in. How many bills of Northwind Tea do you get?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Data and rights",id:"s-data-and-rights"},near:[{k:"prog",name:"curl"}],hints:["<code>curl -s &#39;http://127.0.0.1:8102/bills?customer=1&#39;</code>","No sign-in, no key, no question. The answer contains the bills of a customer.","You get <strong>2</strong> bills. With other numbers you get those of everybody else."],learnHtml:"Moorings checks who is signed in. Who checks at the service behind it? You are on the server now, like an attacker would be who got in somewhere. Ask it.",answer:{v:"2"},titleHtml:"Ask the service <code>bills</code> directly for customer 1: <code>http://127.0.0.1:8102/bills?customer=1</code>. You are not signed in. How many bills of Northwind Tea do you get?"},{id:"role",title:"One good thing: the service has its own role in the database. Its password is in `/etc/bills/bills.env`. Try to read `bookings` with it",type:"simulated_state",condition:"failedLike(/from\\s+bookings[^]*permission denied/i)",see:{t:"Data and rights",id:"s-data-and-rights"},near:[{k:"cmd",re:"psql harbour .*bookings",fl:"",html:"That is you, the owner of the tables. Sign in as the role <code>bills</code>, with its complete address."},{k:"prog",name:"psql"}],hints:["The address of the database: <code>sudo cat /etc/bills/bills.env</code>","<code>psql &#39;postgresql://bills:Paper-Weight-12@127.0.0.1:5432/harbour&#39; -c &#39;SELECT * FROM bookings&#39;</code>","The right answer is <code>permission denied</code>."],learnHtml:"Not everything is bad. Martin gave the service a role of its own in the database. Test how far somebody would get with it.",answer:{cmds:["psql 'postgresql://bills:Paper-Weight-12@127.0.0.1:5432/harbour' -c 'SELECT * FROM bookings'"]},titleHtml:"One good thing: the service has its own role in the database. Its password is in <code>/etc/bills/bills.env</code>. Try to read <code>bookings</code> with it"},{id:"split",title:"Now Martin's next step. Start the service `sailings`, also for the next restart of the computer",type:"simulated_state",condition:"appup(sailings) && enabled(sailings)",see:{t:"One program or many?",id:"s-one-program-or-many"},near:[{k:"if",cond:"appup(sailings)",html:"It is running. After the next restart of the computer it would be off again. Also <code>enable</code> it."},{k:"prog",name:"systemctl"}],hints:["You know both words from lab 3: <code>start</code> and <code>enable</code>.","<code>sudo systemctl enable --now sailings</code> does both."],learnHtml:"The second service is installed. It needs a port, a role, a unit and a log, like the first one. Each new service brings all of these with it. Start it, now and for ever.",answer:{cmds:["sudo systemctl enable --now sailings"]},titleHtml:"Now Martin&#39;s next step. Start the service <code>sailings</code>, also for the next restart of the computer"},{id:"use",title:"Let Moorings use it: `SAILINGS_URL=http://127.0.0.1:8101`. Restart, and load the start page",type:"simulated_state",condition:"traceLike(/moorings > sailings > postgresql (GET|HEAD) \\/ 200/)",see:{t:"One program or many?",id:"s-one-program-or-many"},near:[{k:"if",cond:"sinceTraceLike(split, / \\/ 502/)",html:"502: Moorings cannot reach the service. Compare the address, and look at <code>systemctl status sailings</code>."},{k:"if",cond:"has(/etc/moorings/moorings.env, /^SAILINGS_URL=http/m)",html:"The setting is there. Restart <code>moorings</code>, then load the start page."},{k:"prog",name:"systemctl"}],hints:["The setting is <code>SAILINGS_URL</code> in <code>/etc/moorings/moorings.env</code>.","<code>sudo sed -i &#39;s#^SAILINGS_URL=.*#SAILINGS_URL=http://127.0.0.1:8101#&#39; /etc/moorings/moorings.env</code>","Then restart <code>moorings</code>, and load the start page."],learnHtml:"Moorings still knows the sailings by itself. As soon as it has the address of the service, it asks there. The visitor sees the same page as before.",answer:{cmds:["sudo sed -i 's#^SAILINGS_URL=.*#SAILINGS_URL=http://127.0.0.1:8101#' /etc/moorings/moorings.env","sudo systemctl restart moorings","curl -I https://moorings.harbourline.lab/"]},titleHtml:"Let Moorings use it: <code>SAILINGS_URL=http://127.0.0.1:8101</code>. Restart, and load the start page"},{id:"count",title:"Open the newest trace of the start page. How many **services** take part in it now?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"One request, many programs",id:"s-one-request-many-programs"},near:[{k:"ans",v:"3",html:"That is an older trace, from before the split. Load the start page again."}],hints:["Open the newest <code>GET /</code> or <code>HEAD /</code> in Wake. The line above the timeline says <code>Services</code>.","nginx, moorings, sailings, postgresql.","There are <strong>4</strong>. In the monolith there were 3. Each one more can be slow, and each one more can fail."],learnHtml:"The page looks the same. Now look at the way of the request, and compare it with the one from lab 1.",answer:{v:"4"},titleHtml:"Open the newest trace of the start page. How many <strong>services</strong> take part in it now?"},{id:"price",title:"Stop `sailings`, and load the start page. This part has no fallback. Which status do visitors get?",type:"answer_submitted",prompt:"Number",accept:["502","502 Bad Gateway"],see:{t:"The slow neighbour",id:"s-the-slow-neighbour"},near:[{k:"ans",v:"200",html:"Does Moorings use the service, and is the service really off?"}],hints:["<code>sudo systemctl stop sailings</code>, then <code>curl -I https://moorings.harbourline.lab/</code>","A list of sailings without sailings makes no sense, so there is no fallback here.","The status is <strong>502</strong>. The whole start page depends on a new small program."],learnHtml:"Now see the price. In the monolith, this part could not be missing. Stop the new service, and stand in the place of a visitor.",answer:{v:"502"},titleHtml:"Stop <code>sailings</code>, and load the start page. This part has no fallback. Which status do visitors get?"},{id:"end",after:"price",title:"Leave a portal that works: start page and account page both answer with 200",type:"simulated_state",condition:"sinceTraceLike(price, /moorings.* (GET|HEAD) \\/ 200/) && sinceTraceLike(price, /moorings.* (GET|HEAD) \\/account 200/)",see:{t:"One program or many?",id:"s-one-program-or-many"},near:[{k:"if",cond:"sinceTraceLike(price, /(GET|HEAD) \\/ 200/)",html:"The start page works. Now the account page, with <code>-b jar.txt</code>."},{k:"if",cond:"appup(sailings)",html:"The service runs. Now ask for the start page and for <code>/account</code>."},{k:"prog",name:"systemctl"}],hints:["Way 1: <code>sudo systemctl start sailings</code>. Way 2: an empty <code>SAILINGS_URL=</code>, and a restart.","Then ask for both pages, the account page with your cookie."],learnHtml:"Tidy up. You decide: start the service again, or let Moorings do the sailings by itself. Both are good answers. For a team of two people, the second one is probably the better.",answer:{cmds:["sudo systemctl start sailings","curl -I https://moorings.harbourline.lab/","curl -I -b jar.txt https://moorings.harbourline.lab/account"]},titleHtml:"Leave a portal that works: start page and account page both answer with 200"}],flags:[],quiz:[{id:"q1",prompt:"What is a monolith?",options:["A database without tables","A very old programming language","A server with only one user","One program for everything"],correct:3,explanation:"One program, started and updated as a whole. That is no insult. For small teams it is usually the best choice.",promptHtml:"What is a monolith?",optionsHtml:["A database without tables","A very old programming language","A server with only one user","One program for everything"],explHtml:"One program, started and updated as a whole. That is no insult. For small teams it is usually the best choice."},{id:"q2",prompt:"Service A waits without a limit for service B, and B hangs. What happens?",options:["A answers faster, because it has less to do","B is restarted by A","The database takes over the work of B","The requests pile up in A, until A hangs, too"],correct:3,explanation:"Each waiting request occupies a process. So a small failure climbs up the chain. A short timeout stops it.",promptHtml:"Service A waits without a limit for service B, and B hangs. What happens?",optionsHtml:["A answers faster, because it has less to do","B is restarted by A","The database takes over the work of B","The requests pile up in A, until A hangs, too"],explHtml:"Each waiting request occupies a process. So a small failure climbs up the chain. A short timeout stops it."},{id:"q3",prompt:"What is a real advantage of small services?",options:["They need no database","A call over the network is faster than a call inside a program","Teams can change and start their part without the others","There is less to watch"],correct:2,explanation:"It is about teams more than about technology. The price is the network, more logs, and more things that can fail.",promptHtml:"What is a real advantage of small services?",optionsHtml:["They need no database","A call over the network is faster than a call inside a program","Teams can change and start their part without the others","There is less to watch"],explHtml:"It is about teams more than about technology. The price is the network, more logs, and more things that can fail."},{id:"q4",prompt:"The page about the account appears without the bills, because the service for them is down. What is this called?",options:["Load balancing","A dead letter","A rollback of the last version","Graceful degradation"],correct:3,explanation:"A part is missing, and the rest goes on. Somebody has to decide for each part whether the page makes sense without it.",promptHtml:"The page about the account appears without the bills, because the service for them is down. What is this called?",optionsHtml:["Load balancing","A dead letter","A rollback of the last version","Graceful degradation"],explHtml:"A part is missing, and the rest goes on. Somebody has to decide for each part whether the page makes sense without it."},{id:"q5",prompt:"An inner service answers every caller without a question. Why is this a risk?",options:["It cannot count its callers","The callers could get data that is several minutes old","An intruder can ask it for everything","It uses more memory"],correct:2,explanation:"Inside is no proof of anything. Services should ask each other for a key or a certificate. This idea is called zero trust.",promptHtml:"An inner service answers every caller without a question. Why is this a risk?",optionsHtml:["It cannot count its callers","The callers could get data that is several minutes old","An intruder can ask it for everything","It uses more memory"],explHtml:"Inside is no proof of anything. Services should ask each other for a key or a certificate. This idea is called zero trust."}],groups:[{title:"The slow neighbour",checks:["hang","who","reason"]},{title:"Do not wait for ever",checks:["timeout","fallback","cure","both"]},{title:"Look behind the door",checks:["open","role"]},{title:"The next service",checks:["split","use","count","price","end"]}],walk:`<ol>
<li><code>curl -c jar.txt -d ... /login</code>, then <code>/account</code> with <code>-b jar.txt</code> and <code>-w</code>. This lab does not let you wait for real.</li>
<li>Compare the bars. Follow them down to the last one.</li>
<li><code>journalctl -u bills</code></li>
<li>Change the setting, restart, ask again.</li>
<li>The same with <code>SERVICE_FALLBACK=on</code>. Read the page.</li>
<li><code>sudo systemctl restart bills</code></li>
<li>Use <code>-u</code> twice.</li>
<li><code>curl -s &#39;http://127.0.0.1:8102/bills?customer=1&#39;</code></li>
<li><code>sudo cat /etc/bills/bills.env</code>, then <code>psql &#39;postgresql://bills:...&#39; -c &#39;SELECT * FROM bookings&#39;</code></li>
<li><code>sudo systemctl enable --now sailings</code></li>
<li>The setting is in <code>/etc/moorings/moorings.env</code>.</li>
<li>Count the different names on the left.</li>
<li><code>sudo systemctl stop sailings</code>, then <code>curl -I</code>.</li>
<li>Start it again, or let Moorings do the sailings by itself: an empty <code>SAILINGS_URL=</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a monolith is, and why many good systems are one</li>
<li>What a company wins and pays when it splits a program into services</li>
<li>How one slow service can stop all others, and how timeouts and fallbacks prevent it</li>
<li>Why an inner service must also ask who is calling</li>
</ul>
<h2 id="s-one-program-or-many">One program or many?</h2>
<p>Until yesterday, Moorings was one program: sailings, bookings, papers, bills. Such a program is called a <strong>monolith</strong>. All functions live in one process, and call each other directly.</p>
<p>With <strong>microservices</strong>, each function is a program of its own. It has its own port, its own settings, its own data, and it talks to the others over the network, usually with an API like the one from lab 6.</p>
<pre><code>Monolith                       Services

nginx                          nginx
  |                              |
Moorings                       Moorings ----&gt; bills     ----&gt; tables of bills
 (sailings, bookings,            |     \\----&gt; sailings  ----&gt; tables of sailings
  bills, papers)                 |
  |                              v
database                       tables of bookings
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Monolith</th>
<th>Microservices</th>
</tr>
</thead>
<tbody><tr>
<td>Start and update</td>
<td>all at once</td>
<td>each part alone</td>
</tr>
<tr>
<td>A call to another part</td>
<td>a function, some nanoseconds</td>
<td>a request, about a millisecond, and it can fail</td>
</tr>
<tr>
<td>One change over several parts</td>
<td>one commit</td>
<td>several teams, several versions</td>
</tr>
<tr>
<td>Find a mistake</td>
<td>one log</td>
<td>many logs, you need traces</td>
</tr>
<tr>
<td>One transaction over everything</td>
<td>easy</td>
<td>hard</td>
</tr>
<tr>
<td>Grow</td>
<td>copy everything</td>
<td>copy only the busy part</td>
</tr>
<tr>
<td>Works well for</td>
<td>small teams, new products</td>
<td>many teams, large products</td>
</tr>
</tbody></table></div>
<p>Neither of them is modern or old. A good rule: begin with a well-ordered monolith. Split off a part when you have a reason, for example a team of its own, or a part that needs much more power than the rest. A program that was split without a plan has the disadvantages of both worlds.</p>
<p>In between stand many real systems: one large program with three or four services around it. Moorings is on its way there.</p>
<h2 id="s-one-request-many-programs">One request, many programs</h2>
<p>A page is now made by several services. The number that you know from the last lab, the request ID, travels with every call. A trace shows the chain:</p>
<pre><code>nginx     GET /account
 moorings  GET /account
  postgresql  SELECT ... FROM bookings
  bills       GET /bills
   postgresql   SELECT ... FROM bills
</code></pre>
<p><code>journalctl -u moorings -u bills</code> shows the logs of both, sorted by time.</p>
<p>At the edge there is often an <strong>API gateway</strong>. It is a reverse proxy that knows all services: it looks at the path, sends the request to the right one, checks the key, and counts. For the visitor it still looks like one address.</p>
<h2 id="s-the-slow-neighbour">The slow neighbour</h2>
<p>A function in the same program answers, or the whole program dies. A service on the network has a third state, and it is the worst: it does not answer, and it does not say no.</p>
<p>If Moorings waits 30 seconds for the bills, one of its processes is blocked for 30 seconds. A few customers press reload, and all processes are waiting. Now the start page does not work either, although it needs no bills. The failure climbs from a small service up to the whole portal. This is a <strong>cascading failure</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Tool</th>
<th>What it does</th>
<th>In Moorings</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Timeout</strong></td>
<td>wait only so long, then give up</td>
<td><code>SERVICE_TIMEOUT</code></td>
</tr>
<tr>
<td><strong>Fallback</strong></td>
<td>go on without this part, or with an older answer</td>
<td><code>SERVICE_FALLBACK</code></td>
</tr>
<tr>
<td><strong>Circuit breaker</strong></td>
<td>after some failures, do not even ask for a while, and give the other side time to recover</td>
<td>not built in</td>
</tr>
<tr>
<td><strong>Bulkhead</strong></td>
<td>allow only a part of the processes to wait for one service</td>
<td>not built in</td>
</tr>
</tbody></table></div>
<p>A page that is missing a part is better than no page. This is called <strong>graceful degradation</strong>. But somebody has to think about it for each part: an account page without bills is fine, a payment without a check of the money is not.</p>
<p>How long should a timeout be? Look at how long the service usually takes, and add a good margin. For something that takes 10 milliseconds, two seconds are generous.</p>
<h2 id="s-data-and-rights">Data and rights</h2>
<p>In a clean split, each service owns its data, and nobody else touches its tables. If all services write into the same tables, you have split the program, but not the problem. A first step is a role for each service, which can only see its own tables. In this lab, <code>bills</code> may read the table <code>bills</code> and nothing else. Whoever breaks into this service does not get the bookings.</p>
<p>That is a real advantage for security: a smaller program, with fewer rights. But there is a disadvantage, too: more doors. Each service listens at a port. The calls between them are often not encrypted, and often nobody asks who is calling. &quot;It is only reachable from inside&quot; is a weak protection. Attackers who get into one server look around exactly there.</p>
<p>Better: services show each other a key or a certificate (mutual TLS, <em>mTLS</em>), and the service checks again whether this user may see these bills. Never trust a request only because of the place where it comes from. This is the idea behind <strong>zero trust</strong>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://martinfowler.com/articles/microservices.html" target="_blank" rel="noopener noreferrer">Martin Fowler: Microservices</a></li>
<li><a href="https://martinfowler.com/bliki/MonolithFirst.html" target="_blank" rel="noopener noreferrer">Martin Fowler: Monolith first</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/204/final" target="_blank" rel="noopener noreferrer">NIST SP 800-204: Security strategies for microservices</a></li>
<li><a href="https://martinfowler.com/bliki/CircuitBreaker.html" target="_blank" rel="noopener noreferrer">Martin Fowler: Circuit breaker</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"14-trust-boundaries",title:"Where trust ends",summary:"Every part of a web application believes something about its neighbours. Stand outside, find four things that Moorings believes too easily, and move each check to the place where it belongs.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["trust boundary","attack surface","firewall","spoofing","access control","threat model"],objectives:["Draw the lines where trust changes","List the doors of a server","Test a system from outside","Close what should not be open"],standards:{owasp:["A01:2021","A05:2021"],cwe:["CWE-501","CWE-290","CWE-639","CWE-1327"],nist:["SP 800-207"],mitre_attack:["T1190"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","wake","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Paige: look at us from outside",body:"You have built and repaired a lot. Now I want to know what a stranger can do. You may test Moorings on web01, and nothing else. This message is your written permission. For the view from outside there is probe (203.0.113.50), a small computer outside of our network. For this test the router lets it through to web01: ssh probe COMMAND runs a command there. The sudo password on web01 is shellschool.",icon:"terminal"},arch:{env:{BIND:"0.0.0.0",CHECK_OWNER:"off"}},files:[{path:"/home/learner/.ssh",dir:!0,mode:"700"},{path:"/home/learner/.ssh/id_ed25519",mode:"600",content:`-----BEGIN OPENSSH PRIVATE KEY-----
eyJzaW11bGF0ZWQiOnRydWUsInR5cGUiOiJlZDI1NTE5IiwiYmxvYiI6IkFBQUFDM056YU
MxbFpESTFOVEU1QUFBQUlCSmNXb1d0dUtUK1AwbHQ5VmZGZmp4cjhUb1lCTTdZVFJyRnlO
YW4ySmRuIiwiY29tbWVudCI6ImxlYXJuZXJAd2ViMDEiLCJsb2NrIjpudWxsfQ==
-----END OPENSSH PRIVATE KEY-----
`},{path:"/home/learner/.ssh/id_ed25519.pub",content:`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIBJcWoWtuKT+P0lt9VfFfjxr8ToYBM7YTRrFyNan2Jdn learner@web01
`},{path:"/home/learner/.ssh/known_hosts",mode:"600",content:`probe ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIaGtwcm9iZQaQ7
`}],remotes:{probe:{ip:"203.0.113.50",files:[{path:"/home/learner/.ssh",dir:!0,mode:"700"},{path:"/home/learner/.ssh/authorized_keys",mode:"600",content:`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIBJcWoWtuKT+P0lt9VfFfjxr8ToYBM7YTRrFyNan2Jdn learner@web01
`}]}}},checks:[{id:"doors",title:"Begin with the doors. Which port, besides 22, 80 and 443, is open for **every** address?",detail:"`sudo ss -tlnp`, look for `0.0.0.0`",type:"answer_submitted",prompt:"Port",accept:["8001"],see:{t:"How an attacker looks at it",id:"s-how-an-attacker-looks-at-it"},near:[{k:"ans",v:"5432",html:"The database listens on <code>127.0.0.1</code> only. That is right."},{k:"ans",v:"8712",html:"This one listens on <code>127.0.0.1</code> only. Look for <code>0.0.0.0</code>."}],hints:["<code>sudo ss -tlnp</code>","Look at the column with the local address. <code>127.0.0.1</code> is only for this computer. <code>0.0.0.0</code> is for everybody.","Besides 22, 80 and 443 there is <strong>8001</strong>, the application itself."],learnHtml:"Before you think about clever tricks, count the doors. A door that nobody knows about is the best one for a thief. The list of listening programs is honest.",answer:{v:"8001"},titleHtml:"Begin with the doors. Which port, besides 22, 80 and 443, is open for <strong>every</strong> address?",detailHtml:"<code>sudo ss -tlnp</code>, look for <code>0.0.0.0</code>"},{id:"round",title:"Prove that it matters: let `probe` ask for `http://10.20.4.20:8001/healthz`, past nginx",detail:"`ssh probe curl ...`",type:"simulated_state",condition:"fromLike(/^203\\.0\\.113\\.50 GET http:\\/\\/10\\.20\\.4\\.20:8001\\/\\S* 200/)",see:{t:"How an attacker looks at it",id:"s-how-an-attacker-looks-at-it"},near:[{k:"cmd",re:"^curl .*8001",fl:"",html:"That is from inside. Put <code>ssh probe</code> in front."},{k:"prog",name:"ssh"}],hints:["<code>ssh probe COMMAND</code> runs a command there and shows the result here.","<code>ssh probe curl -s http://10.20.4.20:8001/healthz</code>"],learnHtml:"Is it really open, or does something else protect it? You find out only from outside. The computer <code>probe</code> stands outside of your network. For this test, the router lets it through to web01.",answer:{cmds:["ssh probe curl -s http://10.20.4.20:8001/healthz"]},titleHtml:"Prove that it matters: let <code>probe</code> ask for <code>http://10.20.4.20:8001/healthz</code>, past nginx",detailHtml:"<code>ssh probe curl ...</code>"},{id:"staff",title:"The page `https://moorings.harbourline.lab/staff` is only for our own network. Ask for it from `probe`. Which address does the page name?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.50"],see:{t:"Everything in a request is only text",id:"s-everything-in-a-request-is-only-text"},near:[{k:"ans",v:"10.20.4.20",html:"That is web01. Ask from <code>probe</code>."}],hints:["<code>ssh probe curl -s https://moorings.harbourline.lab/staff</code>","The page refuses, and it tells you why.","It names <strong>203.0.113.50</strong>, the address of <code>probe</code>."],learnHtml:"This page shows all bookings of all customers. It has no sign-in, because &quot;it can only be reached from our own network&quot;. Such sentences are worth a test.",answer:{v:"203.0.113.50"},titleHtml:"The page <code>https://moorings.harbourline.lab/staff</code> is only for our own network. Ask for it from <code>probe</code>. Which address does the page name?"},{id:"lie",title:"How does Moorings know this address? From a header! Send `X-Forwarded-For: 10.20.4.5` along, from `probe`, and read all bookings",type:"simulated_state",condition:"fromLike(/^203\\.0\\.113\\.50 GET \\S*\\/staff 200/)",see:{t:"Everything in a request is only text",id:"s-everything-in-a-request-is-only-text"},near:[{k:"cmd",re:"^curl .*staff",fl:"",html:"From web01 you are inside already. Do it from <code>probe</code>."},{k:"cmd",re:"ssh probe curl .*-H",fl:"",html:"The quotes get lost on the way. Put the complete command for <code>probe</code> into double quotes."},{k:"prog",name:"ssh"}],hints:["Which address would the page like? One that begins with <code>10.20.4.</code>","<code>ssh probe &quot;curl -s -H &#39;X-Forwarded-For: 10.20.4.5&#39; https://moorings.harbourline.lab/staff&quot;</code>","The double quotes are needed, or the shell on the other side cuts the header at the space."],learnHtml:"The connection to Moorings comes from nginx. So Moorings can know the address of the visitor only from the header <code>X-Forwarded-For</code>. And headers are text that anybody can write.",answer:{cmds:[`ssh probe "curl -s -H 'X-Forwarded-For: 10.20.4.5' https://moorings.harbourline.lab/staff"`]},titleHtml:"How does Moorings know this address? From a header! Send <code>X-Forwarded-For: 10.20.4.5</code> along, from <code>probe</code>, and read all bookings"},{id:"foreign",title:"Next: sign in as the customer `nora`, and ask for `/bookings/3`. Whose booking do you see?",detail:"Password `Kettle-Harbour-4`",type:"answer_submitted",prompt:"Customer",accept:["Northwind Tea"],see:{t:"A map with lines",id:"s-a-map-with-lines"},near:[{k:"ans",v:"Baltic Timber",html:"That is Nora&#39;s own company. Look at booking 3."}],hints:["<code>curl -s -c jar.txt -d &#39;user=nora&amp;password=Kettle-Harbour-4&#39; https://moorings.harbourline.lab/login</code>","<code>curl -s -b jar.txt https://moorings.harbourline.lab/bookings/3</code>","It belongs to <strong>Northwind Tea</strong>. She could go through all numbers."],learnHtml:"There is also a line between two customers. Nora is signed in, and that is right. But a sign-in only says who she is. It does not say that booking 3 is hers.",answer:{v:"Northwind Tea"},titleHtml:"Next: sign in as the customer <code>nora</code>, and ask for <code>/bookings/3</code>. Whose booking do you see?",detailHtml:"Password <code>Kettle-Harbour-4</code>"},{id:"bind",title:"Now close them, one by one. First: Moorings listens only on `127.0.0.1`",type:"simulated_state",condition:"runs(BIND == 127.0.0.1) && appup(moorings) && !reach(10.20.4.20:8001)",see:{t:"Closing doors, in layers",id:"s-closing-doors-in-layers"},near:[{k:"if",cond:"has(/etc/moorings/moorings.env, /^BIND=127\\.0\\.0\\.1/m)",html:"The file is right. The program reads it only when it starts."},{k:"prog",name:"systemctl"}],hints:["<code>BIND=127.0.0.1</code> in <code>/etc/moorings/moorings.env</code>, then restart.","<code>sudo sed -i &#39;s/^BIND=.*/BIND=127.0.0.1/&#39; /etc/moorings/moorings.env</code>, then <code>sudo systemctl restart moorings</code>"],learnHtml:"Begin with the largest hole. With a direct way to the application, everything that nginx does would be useless. You know this setting from lab 3.",answer:{cmds:["sudo sed -i 's/^BIND=.*/BIND=127.0.0.1/' /etc/moorings/moorings.env","sudo systemctl restart moorings"]},titleHtml:"Now close them, one by one. First: Moorings listens only on <code>127.0.0.1</code>"},{id:"wall",title:"Do not rely on one setting. Switch on the firewall: only `22`, `80` and `443` may be reached",detail:"`ufw`. Allow 22 first!",type:"simulated_state",condition:"fwon() && reach(10.20.4.20:443) && reach(10.20.4.20:80) && firewall(22 == open) && firewall(8001 == closed) && firewall(5432 == closed)",see:{t:"Closing doors, in layers",id:"s-closing-doors-in-layers"},near:[{k:"if",cond:"fwon() && firewall(22 == closed)",html:"Port 22 is closed! On a real server you would have locked yourself out. Quickly: <code>sudo ufw allow 22/tcp</code>."},{k:"if",cond:"fwon() && firewall(443 == closed)",html:"The visitors cannot reach port 443 any more. Allow it."},{k:"if",cond:"fwon() && firewall(80 == closed)",html:"Port 80 is needed, too. It sends visitors to https."},{k:"if",cond:"firewall(8001 == open) && fwon()",html:"Something still lets port 8001 through. Look at <code>sudo ufw status</code>."},{k:"prog",name:"ufw"}],hints:["First allow what is needed: 22 for you, 80 and 443 for the visitors.","<code>sudo ufw allow 22/tcp</code>, <code>sudo ufw allow 80/tcp</code>, <code>sudo ufw allow 443/tcp</code>, then <code>sudo ufw enable</code>"],learnHtml:"Somebody will change this setting again one day, for a quick test. Then a second layer should hold. The firewall does not care about settings of programs.",answer:{cmds:["sudo ufw allow 22/tcp","sudo ufw allow 80/tcp","sudo ufw allow 443/tcp","sudo ufw --force enable"]},titleHtml:"Do not rely on one setting. Switch on the firewall: only <code>22</code>, <code>80</code> and <code>443</code> may be reached",detailHtml:"<code>ufw</code>. Allow 22 first!"},{id:"believe",title:"nginx **adds** the real address to whatever the visitor wrote. It should **replace** it: `X-Forwarded-For $remote_addr`. Then try your trick again from `probe`",type:"simulated_state",condition:"sincefromLike(wall, /^203\\.0\\.113\\.50 GET \\S*\\/staff 403/) && reloaded(X-Forwarded-For $remote_addr)",see:{t:"Everything in a request is only text",id:"s-everything-in-a-request-is-only-text"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake, and it names the line."},{k:"if",cond:"reloaded(X-Forwarded-For $remote_addr)",html:"nginx tells the truth now. Try the trick again from <code>probe</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /X-Forwarded-For\\s+\\$remote_addr/)",html:"The line is right. Reload nginx."},{k:"prog",name:"nginx"}],hints:["In <code>/etc/nginx/sites-available/moorings</code>, <code>$proxy_add_x_forwarded_for</code> becomes <code>$remote_addr</code>.","<code>sudo sed -i &#39;s/\\$proxy_add_x_forwarded_for/$remote_addr/&#39; /etc/nginx/sites-available/moorings</code>, test, reload.","Then repeat your command from <code>probe</code>. It must be refused now."],learnHtml:"Now the lie. nginx knows the truth, because it holds the connection. It should not pass on what the visitor claims. One word changes in one line.",answer:{cmds:["sudo sed -i 's/\\$proxy_add_x_forwarded_for/$remote_addr/' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx",`ssh probe "curl -s -H 'X-Forwarded-For: 10.20.4.5' https://moorings.harbourline.lab/staff"`]},titleHtml:"nginx <strong>adds</strong> the real address to whatever the visitor wrote. It should <strong>replace</strong> it: <code>X-Forwarded-For $remote_addr</code>. Then try your trick again from <code>probe</code>"},{id:"owner",title:"Let Moorings check to whom a booking belongs: `CHECK_OWNER=on`. Nora must not see booking 3 any more",type:"simulated_state",condition:"runs(CHECK_OWNER == on) && sinceRawLike(foreign, / \\/bookings\\/3 [\\s\\S]*moorings_sid[\\s\\S]*=>\\nHTTP\\/\\S+ 404/)",see:{t:"A map with lines",id:"s-a-map-with-lines"},near:[{k:"if",cond:"runs(CHECK_OWNER == on)",html:"The check is on. Now ask for <code>/bookings/3</code> as Nora."},{k:"if",cond:"has(/etc/moorings/moorings.env, /^CHECK_OWNER=on/m)",html:"The file is right. Restart the application."},{k:"prog",name:"systemctl"}],hints:["The setting is <code>CHECK_OWNER</code>.","<code>sudo sed -i &#39;s/^CHECK_OWNER=.*/CHECK_OWNER=on/&#39; /etc/moorings/moorings.env</code>, restart, then ask for <code>/bookings/3</code> with the cookie of Nora."],learnHtml:"The line between two customers can only be guarded by the application. nginx and the firewall see a normal request for a normal page.",answer:{cmds:["sudo sed -i 's/^CHECK_OWNER=.*/CHECK_OWNER=on/' /etc/moorings/moorings.env","sudo systemctl restart moorings","curl -s -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' https://moorings.harbourline.lab/login","curl -i -b jar.txt https://moorings.harbourline.lab/bookings/3"]},titleHtml:"Let Moorings check to whom a booking belongs: <code>CHECK_OWNER=on</code>. Nora must not see booking 3 any more"},{id:"own",title:"But she must still see her own booking `2`",type:"simulated_state",condition:"sinceRawLike(owner, / \\/bookings\\/2 [\\s\\S]*moorings_sid[\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*Baltic Timber/)",see:{t:"Closing doors, in layers",id:"s-closing-doors-in-layers"},near:[{k:"prog",name:"curl"}],hints:["Booking 2 belongs to Baltic Timber.","<code>curl -s -b jar.txt https://moorings.harbourline.lab/bookings/2</code>"],learnHtml:"Half of the test is done: the wrong one is kept out. The other half is forgotten often: the right one must still come in.",answer:{cmds:["curl -s -b jar.txt https://moorings.harbourline.lab/bookings/2"]},titleHtml:"But she must still see her own booking <code>2</code>"},{id:"inner",title:"`/metrics` and `/debug/request` are for our own people. Let nginx refuse everybody outside of `10.20.4.0/24`, and prove it for `/metrics` from both sides",type:"simulated_state",condition:"sincefromLike(foreign, /^203\\.0\\.113\\.50 (GET|HEAD) \\S*\\/metrics 403/) && sincefromLike(foreign, /^10\\.20\\.4\\.\\d+ (GET|HEAD) \\S*\\/metrics 200/)",see:{t:"Closing doors, in layers",id:"s-closing-doors-in-layers"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake, and it names the line."},{k:"if",cond:"sincefromLike(foreign, /^10\\.20\\.4\\.\\d+ (GET|HEAD) \\S*\\/metrics 403/)",html:"You have locked out your own network. The line <code>allow</code> must stand above <code>deny all</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/moorings, /deny\\s+all/)",html:"The rule is written. Reload nginx, then try <code>/metrics</code> from here and from <code>probe</code>."},{k:"prog",name:"nginx"}],hints:["The lesson has the complete <code>location</code>. Put it above <code>location / {</code>.","Test and reload. Then <code>curl -s https://moorings.harbourline.lab/metrics</code> from here: 200.","And <code>ssh probe curl -i https://moorings.harbourline.lab/metrics</code>: 403."],learnHtml:"These two pages tell nothing secret, but they help to draw the map. For your own people they are useful. So they stay, but only for your own network.",answer:{cmds:["sudo sed -i 's#^    \\# everything else: the application#    location ~ ^/(metrics|debug/) {\\n        allow 10.20.4.0/24;\\n        deny  all;\\n        proxy_pass http://moorings_app;\\n        proxy_set_header Host $host;\\n        proxy_set_header X-Forwarded-For $remote_addr;\\n        proxy_set_header X-Forwarded-Proto $scheme;\\n    }\\n\\n&#' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","curl -s https://moorings.harbourline.lab/metrics","ssh probe curl -i https://moorings.harbourline.lab/metrics"]},titleHtml:"<code>/metrics</code> and <code>/debug/request</code> are for our own people. Let nginx refuse everybody outside of <code>10.20.4.0/24</code>, and prove it for <code>/metrics</code> from both sides"},{id:"count",title:"The last look from outside: try the ports 22, 80, 443, 5432 and 8001 from `probe`. How many are open?",detail:"`nc -zv -w 2 10.20.4.20 PORT`",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"How an attacker looks at it",id:"s-how-an-attacker-looks-at-it"},near:[{k:"ans",v:"4",html:"Is 8001 still open? Look at the tasks before."},{k:"ans",v:"5",html:"From <code>probe</code>, not from web01. And is the firewall on?"}],hints:["<code>ssh probe nc -zv -w 2 10.20.4.20 443</code>, and the same with the other ports.","In one go: <code>for p in 22 80 443 5432 8001; do ssh probe nc -zv -w 2 10.20.4.20 $p; done</code>","<strong>3</strong> are open: 22, 80 and 443. The other two do not answer at all."],learnHtml:"At the end you do what you did at the beginning, and compare. This is the page that belongs into the report for Paige: before and after.",answer:{v:"3"},titleHtml:"The last look from outside: try the ports 22, 80, 443, 5432 and 8001 from <code>probe</code>. How many are open?",detailHtml:"<code>nc -zv -w 2 10.20.4.20 PORT</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is a trust boundary?",options:["The largest number of users for one server","A line where data arrives from a stranger","A contract between two companies","The wall of the server room"],correct:1,explanation:"At such a line, everything that arrives has to be checked. The most important one lies between the browser and your server.",promptHtml:"What is a trust boundary?",optionsHtml:["The largest number of users for one server","A line where data arrives from a stranger","A contract between two companies","The wall of the server room"],explHtml:"At such a line, everything that arrives has to be checked. The most important one lies between the browser and your server."},{id:"q2",prompt:"Which value can a visitor NOT choose freely?",options:["A hidden field of a form","The value of the header X-Forwarded-For","The address of his connection","The number in the address of a page"],correct:2,explanation:"He needs the answers, so the connection has to come from an address where they reach him. Everything in the request itself is only text.",promptHtml:"Which value can a visitor NOT choose freely?",optionsHtml:["A hidden field of a form","The value of the header X-Forwarded-For","The address of his connection","The number in the address of a page"],explHtml:"He needs the answers, so the connection has to come from an address where they reach him. Everything in the request itself is only text."},{id:"q3",prompt:"The setting BIND is right already. Why the firewall as well?",options:["Without a firewall, nginx cannot listen at port 443","The firewall makes the connections faster for all visitors","If one of the two is changed by mistake, the other still holds","It encrypts the connection to the database"],correct:2,explanation:"This is defence in depth: several layers, so that one mistake does not open the door.",promptHtml:"The setting BIND is right already. Why the firewall as well?",optionsHtml:["Without a firewall, nginx cannot listen at port 443","The firewall makes the connections faster for all visitors","If one of the two is changed by mistake, the other still holds","It encrypts the connection to the database"],explHtml:"This is defence in depth: several layers, so that one mistake does not open the door."},{id:"q4",prompt:"Where must the check stand that a customer sees only his own bookings?",options:["In nginx, because it sees each request first","In DNS","In the application, at every request for a booking","In the browser, so that the button is hidden"],correct:2,explanation:"Only the application knows who is signed in and to whom a booking belongs. A hidden button stops nobody.",promptHtml:"Where must the check stand that a customer sees only his own bookings?",optionsHtml:["In nginx, because it sees each request first","In DNS","In the application, at every request for a booking","In the browser, so that the button is hidden"],explHtml:"Only the application knows who is signed in and to whom a booking belongs. A hidden button stops nobody."},{id:"q5",prompt:"A tester sees Server: nginx, a path /api/v1 and a cookie called moorings_sid. What does he do with it?",options:["He reports that the site is broken","He has the password now","He can read the database directly","He draws a map of the parts"],correct:3,explanation:"Such details are no holes. But they show where to look, and which questions to ask next.",promptHtml:"A tester sees Server: nginx, a path /api/v1 and a cookie called moorings_sid. What does he do with it?",optionsHtml:["He reports that the site is broken","He has the password now","He can read the database directly","He draws a map of the parts"],explHtml:"Such details are no holes. But they show where to look, and which questions to ask next."}],groups:[{title:"The view from outside",checks:["doors","round","staff","lie","foreign"]},{title:"Close the doors",checks:["bind","wall","believe","owner","own","inner","count"]}],walk:`<ol>
<li><code>sudo ss -tlnp</code>. <code>0.0.0.0</code> means every address.</li>
<li><code>ssh probe curl -s http://10.20.4.20:8001/healthz</code></li>
<li><code>ssh probe curl -s https://moorings.harbourline.lab/staff</code></li>
<li>The same with <code>-H</code>. The header has a space in it, so put the whole command into double quotes: <code>ssh probe &quot;curl -s -H &#39;Name: value&#39; URL&quot;</code></li>
<li>Sign in with <code>-c jar.txt</code>, then <code>-b jar.txt</code>.</li>
<li><code>BIND</code> in the settings, then a restart.</li>
<li>Four commands with <code>ufw</code>.</li>
<li>Change the line in nginx, test, reload, and repeat step 4.</li>
<li><code>CHECK_OWNER</code>, a restart, and step 5 once more.</li>
<li>The booking with the number 2.</li>
<li>The <code>location</code> from this lesson. Then <code>/metrics</code> with <code>curl</code> from here, and from <code>probe</code>.</li>
<li><code>ssh probe nc -zv -w 2 10.20.4.20 8001</code>, and so on.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a trust boundary is, and how to find it in a drawing</li>
<li>Which things in a request come from the visitor, and can be anything</li>
<li>How an attacker looks at an architecture, step by step</li>
<li>How to close doors in several layers</li>
</ul>
<h2 id="s-a-map-with-lines">A map with lines</h2>
<p>Draw the parts of a system as boxes and the connections as arrows. Then ask at each arrow: <em>who controls the data that arrives here?</em> Where the answer changes, draw a line. This is a <strong>trust boundary</strong>.</p>
<pre><code>   stranger          |        web01                       |
                     |                                    |
   browser  ---------|--&gt; nginx ---&gt; Moorings ---&gt; database
                     |        \\          \\                |
                     |         files      \\---------------|---&gt; storage, other companies
                  boundary 1                          boundary 2
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>What comes across</th>
<th>The question</th>
</tr>
</thead>
<tbody><tr>
<td>internet to nginx</td>
<td>everything</td>
<td>who may knock, and how often?</td>
</tr>
<tr>
<td>nginx to the application</td>
<td>the text of the visitor, plus the facts of nginx</td>
<td>which part is from nginx, and which from the visitor?</td>
</tr>
<tr>
<td>application to the database</td>
<td>queries</td>
<td>can the text of a visitor become a command?</td>
</tr>
<tr>
<td>one customer to another</td>
<td>numbers of bookings</td>
<td>does it belong to him?</td>
</tr>
<tr>
<td>us to another company</td>
<td>their answers</td>
<td>what if they are wrong, or taken over?</td>
</tr>
</tbody></table></div>
<p>The program makes a mistake whenever it believes something on the wrong side of the line. Most weaknesses in the lists of OWASP are of this kind.</p>
<h2 id="s-everything-in-a-request-is-only-text">Everything in a request is only text</h2>
<p>The visitor has a browser, but he does not have to use it. With <code>curl</code> he sends what he likes:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part of the request</th>
<th>Can the visitor choose it?</th>
</tr>
</thead>
<tbody><tr>
<td>address, numbers in it, parameters</td>
<td>yes</td>
</tr>
<tr>
<td>body, hidden fields, values of a menu</td>
<td>yes</td>
</tr>
<tr>
<td>all headers: <code>Cookie</code>, <code>Referer</code>, <code>User-Agent</code>, <code>X-Forwarded-For</code></td>
<td>yes</td>
</tr>
<tr>
<td>the address from which the connection comes</td>
<td>not freely. He needs the answers</td>
</tr>
</tbody></table></div>
<p>Look at the last two lines. nginx sees the real address of the connection. It is <code>$remote_addr</code>. The application only sees a header, and believes that nginx wrote it. But this line only <em>adds</em> the real address at the end:</p>
<pre><code>proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
</code></pre>
<p>If the visitor sends <code>X-Forwarded-For: 10.20.4.5</code>, the application gets <code>10.20.4.5, 203.0.113.50</code>. A program that takes the first address of the list believes the visitor. At the outermost proxy, the header should be replaced:</p>
<pre><code>proxy_set_header X-Forwarded-For $remote_addr;
</code></pre>
<p>If there is a CDN in front, nginx sees the CDN as the visitor. Then you tell nginx exactly which addresses belong to the CDN, with the module <code>realip</code> (<code>set_real_ip_from</code>). Never believe the header from everybody.</p>
<p>And one more thought: an address is a weak proof in any case. A page for staff needs a sign-in. The network can be a second condition, not the only one.</p>
<h2 id="s-how-an-attacker-looks-at-it">How an attacker looks at it</h2>
<p>He does not begin with an attack. He begins with a map.</p>
<ol>
<li><strong>Which names and addresses are there?</strong> DNS, certificates, old names such as <code>test.</code> or <code>old.</code></li>
<li><strong>Which doors are open?</strong> Every port, not only 443.</li>
<li><strong>What stands behind them?</strong> Headers, error pages, the names of cookies, the form of addresses.</li>
<li><strong>Is there a way around?</strong> The application without nginx, the origin without the CDN, the storage without the application.</li>
<li><strong>What do the parts believe?</strong> Headers, numbers in addresses, hidden fields, the inner network.</li>
<li><strong>What was forgotten?</strong> <code>/metrics</code>, <code>/debug</code>, old versions of an API, backups, test keys.</li>
</ol>
<p>All possible doors together are the <strong>attack surface</strong>. Each thing that you do not need and switch off makes it smaller. That is the cheapest protection there is.</p>
<p>You do the same as a defender, and you do it first. The rule stays: only your own systems, or with written permission that says exactly what is allowed.</p>
<h2 id="s-closing-doors-in-layers">Closing doors, in layers</h2>
<p>One wall is not enough, because people make mistakes. <strong>Defence in depth</strong> means that several layers protect the same thing:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Layer</th>
<th>For the application behind nginx</th>
</tr>
</thead>
<tbody><tr>
<td>the program</td>
<td>listens only on <code>127.0.0.1</code></td>
</tr>
<tr>
<td>the firewall</td>
<td>lets only 22, 80 and 443 through</td>
</tr>
<tr>
<td>nginx</td>
<td>refuses paths that are not for the public</td>
</tr>
<tr>
<td>the application</td>
<td>checks at each request who is asking, and what belongs to him</td>
</tr>
<tr>
<td>the database</td>
<td>gives the role only the rights that it needs</td>
</tr>
</tbody></table></div>
<p>You know the firewall <code>ufw</code> from the module about Linux administration. Allow SSH before you switch it on, or you lock yourself out:</p>
<pre><code>sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
</code></pre>
<p>In nginx, <code>allow</code> and <code>deny</code> are read from top to bottom, and the first line that fits decides:</p>
<pre><code>    location ~ ^/(metrics|debug/) {
        allow 10.20.4.0/24;
        deny  all;
        proxy_pass http://moorings_app;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
</code></pre>
<p>After each repair, test twice: the trick must fail, <strong>and</strong> the normal way must still work. A lock that keeps out your customers is a failure as well.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: Threat modeling</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/501.html" target="_blank" rel="noopener noreferrer">CWE-501: Trust boundary violation</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/207/final" target="_blank" rel="noopener noreferrer">NIST SP 800-207: Zero trust architecture</a></li>
<li><a href="https://nginx.org/en/docs/http/ngx_http_realip_module.html" target="_blank" rel="noopener noreferrer">nginx: the realip module</a></li>
</ul>
`,module:"17-web-architecture"},{schema_version:1,id:"15-the-wrong-account",title:"Case file: the wrong account",summary:"Wednesday morning, three calls at once. A customer sees the bills of another one, the portal stumbles again and again, and a booking has appeared that nobody made. Find the three causes in the three layers, and put everything right.",track:"core",difficulty:"advanced",estimated_minutes:65,tags:["case file","incident","cache","load balancer","api key","logs"],objectives:["Bring evidence from several logs together","Find causes in different layers of one system","Repair without breaking the rest","Prove that each repair works"],standards:{nist:["SP 800-61"],owasp:["A01:2021","A05:2021","A09:2021"],cwe:["CWE-524","CWE-798","CWE-552"],mitre_attack:["T1552.001","T1078"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["arch","sql","web"],apps:["terminal","wake","tide","editor","files","guide"],open:["terminal","wake"],banner:!1,notify:{title:"From Paige: three calls in ten minutes",body:"1. Owen of Northwind Tea opened his account and saw the name Nora Webb. 2. Tyler sees new errors from nginx on his screen, every few seconds. 3. Baltic Timber got a confirmation for 14 tons of scrap metal, which they never booked. Martin changed the cache and added a server yesterday, before his holiday. You are in charge. The sudo password is shellschool.",icon:"report"},arch:{apps:2,nginx:`# Moorings, the customer portal
proxy_cache_path /var/cache/nginx/moorings levels=1:2 keys_zone=moorings:10m max_size=200m inactive=60m;

upstream moorings_app {
    server 127.0.0.1:8001;
    server 127.0.0.1:8002;
    server 127.0.0.1:8003 fail_timeout=1s;   # new, for the busy days (martin, 17 Nov)
}

server {
    listen 80;
    server_name moorings.harbourline.lab;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name moorings.harbourline.lab;
    ssl_certificate     /etc/ssl/certs/moorings.pem;
    ssl_certificate_key /etc/ssl/private/moorings.key;

    access_log /var/log/nginx/moorings.access.log;
    error_log  /var/log/nginx/moorings.error.log;

    location /static/ {
        root /srv/www/moorings;
    }

    location / {
        proxy_pass http://moorings_app;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;

        # everything was so slow, now it is fast (martin, 17 Nov)
        proxy_cache moorings;
        proxy_cache_valid 200 10m;
        proxy_ignore_headers Cache-Control Expires;
        add_header X-Cache-Status $upstream_cache_status;
    }
}
`},sql:{run:"INSERT INTO bookings (sailing_id, customer_id, cargo, weight_kg, note, created_at) VALUES (14, 2, 'scrap metal', 14000, 'hello from the test key', '2026-11-18 02:14:31+00')"},journal:[{id:"moorings-1",unit:"moorings-1",at:"2026-11-18T02:13:52",msg:'INFO GET /api/v1/bookings 200 ms=11 client=203.0.113.77 user="key:old test key" request_id=0be1f7c25d9a4418 queries=2'},{id:"moorings-2",unit:"moorings-2",at:"2026-11-18T02:14:33",msg:'INFO POST /api/v1/bookings 201 ms=2314 client=203.0.113.77 user="key:old test key" request_id=93c04d1ea27b6f05 queries=3'},{id:"moorings-1",unit:"moorings-1",at:"2026-11-18T06:40:12",msg:'INFO POST /api/v1/bookings 422 ms=9 client=192.0.2.18 user="key:timber robot" request_id=b7710c9ed2f34a66 queries=1'},{id:"moorings-2",unit:"moorings-2",at:"2026-11-18T07:02:55",msg:'INFO GET /api/v1/bookings 200 ms=10 client=192.0.2.18 user="key:timber desk" request_id=5518e0ab0c7d4f12 queries=2'}],files:[{path:"/srv/www/moorings/static/app.js.old",owner:"deploy",group:"www-data",age:210,content:`// first version, only for tests
const API = '/api/v1/bookings';
const KEY = 'mk_test_000001'; // old test key, remove before we go live!

async function load() {
  const r = await fetch(API, { headers: { Authorization: 'Bearer ' + KEY } });
  console.log(await r.json());
}
`},{path:"/var/log/nginx/moorings.access.log",owner:"www-data",group:"adm",mode:"640",age:0,content:`10.20.4.52 - - [17/Nov/2026:17:20:11 +0000] "GET / HTTP/2.0" 200 6136 "-" "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Tidebrowser/9.2"
192.0.2.18 - - [17/Nov/2026:18:03:40 +0000] "GET /account HTTP/2.0" 200 2650 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Tidebrowser/9.2"
203.0.113.77 - - [18/Nov/2026:02:09:02 +0000] "GET /.env HTTP/1.1" 404 612 "-" "python-requests/2.32.3"
203.0.113.77 - - [18/Nov/2026:02:09:02 +0000] "GET /.git/config HTTP/1.1" 404 612 "-" "python-requests/2.32.3"
203.0.113.77 - - [18/Nov/2026:02:09:03 +0000] "GET /backup.zip HTTP/1.1" 404 612 "-" "python-requests/2.32.3"
203.0.113.77 - - [18/Nov/2026:02:09:04 +0000] "GET /static/app.js HTTP/1.1" 200 116 "-" "python-requests/2.32.3"
203.0.113.77 - - [18/Nov/2026:02:09:04 +0000] "GET /static/app.js.bak HTTP/1.1" 404 162 "-" "python-requests/2.32.3"
203.0.113.77 - - [18/Nov/2026:02:09:05 +0000] "GET /static/app.js.old HTTP/1.1" 200 275 "-" "python-requests/2.32.3"
203.0.113.77 - - [18/Nov/2026:02:13:52 +0000] "GET /api/v1/bookings HTTP/1.1" 200 913 "-" "curl/8.5.0"
203.0.113.77 - - [18/Nov/2026:02:14:33 +0000] "POST /api/v1/bookings HTTP/1.1" 201 361 "-" "curl/8.5.0"
192.0.2.18 - - [18/Nov/2026:06:40:12 +0000] "POST /api/v1/bookings HTTP/1.1" 422 201 "-" "timber-robot/1.0"
192.0.2.18 - - [18/Nov/2026:07:02:55 +0000] "GET /api/v1/bookings HTTP/1.1" 200 913 "-" "timber-desk/2.4"
192.0.2.18 - - [18/Nov/2026:08:51:07 +0000] "GET /account HTTP/2.0" 200 2650 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Tidebrowser/9.2"
198.51.100.14 - - [18/Nov/2026:08:55:31 +0000] "GET /account HTTP/2.0" 200 2650 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
`}]},checks:[{id:"again",title:"**First call.** Repeat what happened to Owen: sign in as `nora` and open `/account`. Then ask for it **without a cookie**, and get her page",detail:"Password `Kettle-Harbour-4`",type:"simulated_state",condition:"rawLike(/^GET \\/account (?:(?!\\n=>|moorings_sid)[\\s\\S])*\\n=>\\nHTTP\\/\\S+ 200[\\s\\S]*Hello Nora Webb/)",see:{t:"An order that works",id:"s-an-order-that-works"},near:[{k:"cmd",re:"curl.*-b.*account",fl:"",html:"That is Nora herself. Now ask once more without <code>-b jar.txt</code>."},{k:"prog",name:"curl"}],hints:["Sign in as Nora: <code>curl -s -c jar.txt -d &#39;user=nora&amp;password=Kettle-Harbour-4&#39; https://moorings.harbourline.lab/login</code>","Open her page: <code>curl -s -b jar.txt https://moorings.harbourline.lab/account</code>","Then like a stranger: <code>curl -s https://moorings.harbourline.lab/account</code>"],learnHtml:"The most urgent one first: data of a customer is shown to others, perhaps at this very moment. Owen was not at fault, he only opened his account. Can you repeat it?",answer:{cmds:["curl -s -c jar.txt -d 'user=nora&password=Kettle-Harbour-4' https://moorings.harbourline.lab/login","curl -s -b jar.txt https://moorings.harbourline.lab/account","curl -s https://moorings.harbourline.lab/account"]},titleHtml:"<strong>First call.</strong> Repeat what happened to Owen: sign in as <code>nora</code> and open <code>/account</code>. Then ask for it <strong>without a cookie</strong>, and get her page",detailHtml:"Password <code>Kettle-Harbour-4</code>"},{id:"layer",title:"Open the trace of this second request. Which service alone gave the page to a stranger?",type:"answer_submitted",prompt:"Service",accept:["nginx"],see:{t:"Three calls, one system",id:"s-three-calls-one-system"},near:[{k:"ans",v:"moorings",html:"Is Moorings in this trace? Look at the newest one, the request without a cookie."}],hints:["Open the newest trace of <code>GET /account</code> in Wake.","It has only one line. The tag <code>cache</code> explains why.","<strong>nginx</strong> gave out a copy. Moorings was never asked."],learnHtml:"You can repeat it, so it is half solved. Now the layer. If Moorings had made this page, it would have looked for a cookie. Did it?",answer:{v:"nginx"},titleHtml:"Open the trace of this second request. Which service alone gave the page to a stranger?"},{id:"rule",title:"Moorings says `private, no-store` for this page. One directive in the settings of nginx makes it deaf. Which one?",type:"answer_submitted",prompt:"Directive",accept:["proxy_ignore_headers","/^proxy_ignore_headers\\b.*/"],see:{t:"An order that works",id:"s-an-order-that-works"},near:[{k:"ans",v:"proxy_cache",html:"This one switches the cache on. That alone would be harmless. Which one makes nginx deaf?"},{k:"ans",v:"proxy_cache_valid",html:"This time counts only if the application says nothing. Which line makes nginx ignore what it says?"}],hints:["<code>cat /etc/nginx/sites-available/moorings</code>, and read <code>location /</code>.","One line names the headers that nginx shall not look at.","The directive is <strong>proxy_ignore_headers</strong>."],learnHtml:"Moorings does it right. It writes <code>private, no-store</code> into the header of this page, and every cache should obey. This one has been told not to listen. Look for a comment with yesterday&#39;s date.",answer:{v:"proxy_ignore_headers"},titleHtml:"Moorings says <code>private, no-store</code> for this page. One directive in the settings of nginx makes it deaf. Which one?"},{id:"close",title:"Repair it: a stranger is sent to the sign-in page again. Do not forget the copies that exist already",type:"simulated_state",condition:"sinceRawLike(rule, /^(GET|HEAD) \\/account (?:(?!\\n=>|moorings_sid)[\\s\\S])*\\n=>\\nHTTP\\/\\S+ 302/) && notcached(/account)",see:{t:"An order that works",id:"s-an-order-that-works"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake, and it names the line."},{k:"if",cond:"!has(/etc/nginx/sites-available/moorings, /^[^#]*proxy_ignore_headers/m) && !notcached(/account)",html:"The settings are right, or almost. But the old copy is still there. Reload nginx, and delete the files below <code>/var/cache/nginx</code>."},{k:"if",cond:"notcached(/account)",html:"The copy is gone. Now ask for <code>/account</code> without a cookie."},{k:"prog",name:"nginx"}],hints:["Delete the line with <code>proxy_ignore_headers</code>. Test, reload.","<code>sudo sed -i &#39;/proxy_ignore_headers/d&#39; /etc/nginx/sites-available/moorings</code>, then <code>sudo nginx -t &amp;&amp; sudo systemctl reload nginx</code>","<code>sudo find /var/cache/nginx -type f -delete</code>, then <code>curl -I https://moorings.harbourline.lab/account</code>"],learnHtml:"Take out the cause, and nothing else. Then think of the copies that were made before. You know this trap from the lab about caches.",answer:{cmds:["sudo sed -i '/proxy_ignore_headers/d' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","sudo find /var/cache/nginx -type f -delete","curl -I https://moorings.harbourline.lab/account"]},titleHtml:"Repair it: a stranger is sent to the sign-in page again. Do not forget the copies that exist already"},{id:"keep",title:"The cache itself is a good idea. Show that `/api/v1/ports` still comes from it",type:"simulated_state",condition:"sinceTraceLike(close, /\\/api\\/v1\\/ports 200 HIT/)",see:{t:"An order that works",id:"s-an-order-that-works"},near:[{k:"if",cond:"!has(/etc/nginx/sites-available/moorings, /^\\s*proxy_cache\\s+moorings/m)",html:"The cache is switched off completely. Put the line <code>proxy_cache moorings;</code> back."},{k:"prog",name:"curl"}],hints:["The list of ports is the same for everybody. Ask for it twice.","<code>curl -I https://moorings.harbourline.lab/api/v1/ports</code>. The second time it must say <code>HIT</code>."],learnHtml:"You could have switched off the whole cache. Then Tyler would call again, because everything is slow. So check that the good part still works: pages for everybody still come from the cache.",answer:{cmds:["curl -I https://moorings.harbourline.lab/api/v1/ports","curl -I https://moorings.harbourline.lab/api/v1/ports"]},titleHtml:"The cache itself is a good idea. Show that <code>/api/v1/ports</code> still comes from it"},{id:"dead",title:"**Second call.** Read the error log of nginx: `/var/log/nginx/moorings.error.log`. One of the servers behind it never answers. Which port?",type:"answer_submitted",prompt:"Port",accept:["8003","127.0.0.1:8003"],see:{t:"Three calls, one system",id:"s-three-calls-one-system"},near:[{k:"ans",v:"8001",html:"This one answers. Which port stands in the lines of the error log?"},{k:"ans",v:"443",html:"That is nginx itself. Look behind the word <code>upstream:</code>."}],hints:["<code>tail /var/log/nginx/moorings.error.log</code>. If the file does not exist, load some pages first.","Look behind <code>upstream:</code>. It is always the same address.","The port is <strong>8003</strong>."],learnHtml:"Errors all the time, and still nobody gets an error page. That sounds like one of several servers. nginx writes down each time it could not connect.",answer:{v:"8003"},titleHtml:"<strong>Second call.</strong> Read the error log of nginx: <code>/var/log/nginx/moorings.error.log</code>. One of the servers behind it never answers. Which port?"},{id:"remove",title:"Nothing is running there. Take this server out, and see that the start page works",type:"simulated_state",condition:"!reloaded(:8003) && reloaded(:8001) && reloaded(:8002) && sinceTraceLike(dead, /(GET|HEAD) \\/ 200/)",see:{t:"An order that works",id:"s-an-order-that-works"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>sudo nginx -t</code> found a mistake, and it names the line."},{k:"if",cond:"!has(/etc/nginx/sites-available/moorings, /^[^#]*:8003/m)",html:"The line is gone. Reload nginx, then load the start page."},{k:"prog",name:"nginx"}],hints:["Delete the line with 8003 in the block <code>upstream</code>.","<code>sudo sed -i &#39;/127.0.0.1:8003/d&#39; /etc/nginx/sites-available/moorings</code>, test, reload, then load the start page."],learnHtml:"Martin added a third server for busy days, but never started it. <code>sudo ss -tlnp</code> shows nobody at this port. Each time nginx knocks at a dead door first, and writes an error.",answer:{cmds:["sudo sed -i '/127.0.0.1:8003/d' /etc/nginx/sites-available/moorings","sudo nginx -t && sudo systemctl reload nginx","curl -I https://moorings.harbourline.lab/"]},titleHtml:"Nothing is running there. Take this server out, and see that the start page works"},{id:"booking",title:"**Third call.** Find the booking with the scrap metal in the table `bookings`. At what time tonight was it made? Hours and minutes",type:"answer_submitted",prompt:"Time, like 08:15",accept:["02:14","2:14"],see:{t:"Reading the traces of a visitor",id:"s-reading-the-traces-of-a-visitor"},near:[{k:"prog",name:"psql"}],hints:["<code>psql harbour -c &quot;SELECT id, customer_id, cargo, weight_kg, note, created_at FROM bookings ORDER BY created_at&quot;</code>","Look for <code>scrap metal</code>. The note is strange, too.","It was made at <strong>02:14</strong>, when nobody at Baltic Timber was working."],learnHtml:"The last call sounds like a mistake of the customer. But look at the facts first. The booking has a time, and a time is a thread that you can pull.",answer:{v:"02:14"},titleHtml:"<strong>Third call.</strong> Find the booking with the scrap metal in the table <code>bookings</code>. At what time tonight was it made? Hours and minutes"},{id:"address",title:"Look for this minute in the access log of nginx. From which address did the booking come?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.77"],see:{t:"Reading the traces of a visitor",id:"s-reading-the-traces-of-a-visitor"},near:[{k:"ans",v:"192.0.2.18",html:"This is the robot of Baltic Timber. It got a 422 in the morning. Look at the line of 02:14."},{k:"prog",name:"grep"}],hints:["<code>grep &#39;02:14&#39; /var/log/nginx/moorings.access.log</code>","The address stands at the beginning of the line.","It is <strong>203.0.113.77</strong>."],learnHtml:"Now go to the outermost layer with this time. nginx writes the address of every visitor. A new booking over the API is a <code>POST</code> with the status 201.",answer:{v:"203.0.113.77"},titleHtml:"Look for this minute in the access log of nginx. From which address did the booking come?"},{id:"key",title:"The journal of the two copies knows with which key he came in. What is the **name** of the key?",type:"answer_submitted",prompt:"Name of the key",accept:["old test key","key:old test key"],see:{t:"Keys that nobody remembers",id:"s-keys-that-nobody-remembers"},near:[{k:"ans",v:"timber robot",html:"That is the key of the customer, used at 06:40. Look at the line of 02:14."},{k:"ans",v:"mk_test_000001",html:"That is the key itself. What is its name in the journal?"},{k:"prog",name:"journalctl"}],hints:["<code>journalctl -u moorings-1 -u moorings-2 --since &#39;2026-11-18 02:00&#39; --until &#39;2026-11-18 03:00&#39;</code>","Look for <code>POST /api/v1/bookings 201</code>. Behind <code>user=</code> stands the name of the key.","It is the <strong>old test key</strong>."],learnHtml:"The API lets nobody book without a key. nginx does not know which one it was. Moorings does. The status and the time lead you to the right line.",answer:{v:"old test key"},titleHtml:"The journal of the two copies knows with which key he came in. What is the <strong>name</strong> of the key?"},{id:"found",title:"Where did he find it? Look at what else this address asked for, some minutes before. Which path gave it away?",type:"answer_submitted",prompt:"Path",accept:["/static/app.js.old","app.js.old","static/app.js.old"],see:{t:"Reading the traces of a visitor",id:"s-reading-the-traces-of-a-visitor"},near:[{k:"ans",v:"/static/app.js",html:"This one is normal, every visitor loads it. Look for the one with a strange ending."},{k:"ans",v:"/.env",html:"That was a try, with the status 404. Which one was a hit?"}],hints:["<code>grep 203.0.113.77 /var/log/nginx/moorings.access.log</code>","Five minutes earlier it tried a list of names. Most of them are 404. One old file is 200.","It was <strong>/static/app.js.old</strong>. Read the file, the key stands in it."],learnHtml:"Nobody guesses a key. So he read it somewhere. Follow the address back in time: what did it ask for, and what did it get?",answer:{v:"/static/app.js.old"},titleHtml:"Where did he find it? Look at what else this address asked for, some minutes before. Which path gave it away?"},{id:"off",title:"Switch this key off: table `api_keys`, column `active`. Then try it: `mk_test_000001` must get a 401",type:"simulated_state",condition:"sql(SELECT count(*) = 1 FROM api_keys WHERE NOT active AND name = 'old test key') && sql(SELECT count(*) = 3 FROM api_keys WHERE active) && sinceRawLike(found, /mk_test_000001[\\s\\S]*=>\\nHTTP\\/\\S+ 401/i)",see:{t:"Keys that nobody remembers",id:"s-keys-that-nobody-remembers"},near:[{k:"if",cond:"sql(SELECT count(*) > 1 FROM api_keys WHERE NOT active)",html:"You switched off more than one key! The customers cannot work now. Switch the others on again."},{k:"if",cond:"rawLike(/mk_test_000001[\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*x-cache-status",html:"HIT/i): This answer came from the cache. Delete its files, then try again."},{k:"if",cond:"sql(SELECT count(*) = 1 FROM api_keys WHERE NOT active)",html:"It is off. Now try to use it."},{k:"prog",name:"psql"}],hints:["<code>psql harbour -c &quot;UPDATE api_keys SET active = false WHERE name = &#39;old test key&#39;&quot;</code>","<code>curl -i -H &#39;Authorization: Bearer mk_test_000001&#39; https://moorings.harbourline.lab/api/v1/bookings</code>"],learnHtml:"First close the door: the key must stop working. Do not delete the row, because its name explains the lines in the log. Then try the key, as he would.",answer:{cmds:[`psql harbour -c "UPDATE api_keys SET active = false WHERE name = 'old test key'"`,"curl -i -H 'Authorization: Bearer mk_test_000001' https://moorings.harbourline.lab/api/v1/bookings"]},titleHtml:"Switch this key off: table <code>api_keys</code>, column <code>active</code>. Then try it: <code>mk_test_000001</code> must get a 401"},{id:"file",title:"Take the file out of the web root, and prove that it is gone",type:"simulated_state",condition:"gone(/srv/www/moorings/static/app.js.old) && sinceRawLike(found, / \\/static\\/app\\.js\\.old [\\s\\S]*=>\\nHTTP\\/\\S+ 404/)",see:{t:"Keys that nobody remembers",id:"s-keys-that-nobody-remembers"},near:[{k:"if",cond:"gone(/srv/www/moorings/static/app.js.old)",html:"It is gone. Now prove it from outside."},{k:"prog",name:"rm"}],hints:["<code>ls /srv/www/moorings/static</code>","<code>sudo rm /srv/www/moorings/static/app.js.old</code>, then ask for it with <code>curl -I</code>."],learnHtml:"The place where the key was found must go, too. Somebody else may be reading it at the moment. And look at the folder: is there anything else that ends in <code>.old</code> or <code>.bak</code>?",answer:{cmds:["sudo rm /srv/www/moorings/static/app.js.old","curl -I https://moorings.harbourline.lab/static/app.js.old"]},titleHtml:"Take the file out of the web root, and prove that it is gone"},{id:"undo",title:"Delete the booking that nobody made. Only this one",type:"simulated_state",condition:"sql(SELECT count(*) = 0 FROM bookings WHERE cargo = 'scrap metal') && sql(SELECT count(*) >= 6 FROM bookings)",see:{t:"After the repair",id:"s-after-the-repair"},near:[{k:"if",cond:"sql(SELECT count(*) < 6 FROM bookings)",html:"Too many are gone! The <code>WHERE</code> was missing or wrong. Press Reset."},{k:"prog",name:"psql"}],hints:["<code>psql harbour -c &quot;SELECT id, cargo FROM bookings WHERE cargo = &#39;scrap metal&#39;&quot;</code>","<code>psql harbour -c &quot;DELETE FROM bookings WHERE cargo = &#39;scrap metal&#39;&quot;</code>"],learnHtml:"The booking blocks 14 tons on a ship that others could use. You have written down its facts, so it may go now. Look with <code>SELECT</code> first, then replace the word by <code>DELETE</code>.",answer:{cmds:[`psql harbour -c "DELETE FROM bookings WHERE cargo = 'scrap metal'"`]},titleHtml:"Delete the booking that nobody made. Only this one"}],flags:[],quiz:[{id:"q1",prompt:"Why did Owen see the page of Nora?",options:["nginx had a copy of her page","He guessed her password","Both had the same cookie","The database mixed up two rows"],correct:0,explanation:"The key of the cache was only the address. The cookie was not a part of it, and the warning of the application was ignored.",promptHtml:"Why did Owen see the page of Nora?",optionsHtml:["nginx had a copy of her page","He guessed her password","Both had the same cookie","The database mixed up two rows"],explHtml:"The key of the cache was only the address. The cookie was not a part of it, and the warning of the application was ignored."},{id:"q2",prompt:"The key was switched off, the file was deleted. Why are both steps needed?",options:["The key is known, and the file could leak again","The file alone would have been enough","Because nginx can only delete files whose keys are off","Switching off a key deletes no bookings"],correct:0,explanation:"Deleting the file does not make him forget the key. And a web root that holds old files will leak something again.",promptHtml:"The key was switched off, the file was deleted. Why are both steps needed?",optionsHtml:["The key is known, and the file could leak again","The file alone would have been enough","Because nginx can only delete files whose keys are off","Switching off a key deletes no bookings"],explHtml:"Deleting the file does not make him forget the key. And a web root that holds old files will leak something again."},{id:"q3",prompt:"Which entry in the log should have woken somebody up at 02:09?",options:["A robot that made a mistake and got a 422","A visit to the start page","The style sheet with the status 200","Several requests in one second for files that never existed"],correct:3,explanation:"Nobody clicks on /.env by accident. An alarm for many 404 answers from one address costs little.",promptHtml:"Which entry in the log should have woken somebody up at 02:09?",optionsHtml:["A robot that made a mistake and got a 422","A visit to the start page","The style sheet with the status 200","Several requests in one second for files that never existed"],explHtml:"Nobody clicks on /.env by accident. An alarm for many 404 answers from one address costs little."},{id:"q4",prompt:"What helps most against mistakes such as those of Martin?",options:["Giving every server its own name","Forbidding caches","A test after every change","Changing settings only at night"],correct:2,explanation:"Two of the three causes were changes of one evening that nobody had tested. Sign in, sign out, look at the error log: that takes two minutes.",promptHtml:"What helps most against mistakes such as those of Martin?",optionsHtml:["Giving every server its own name","Forbidding caches","A test after every change","Changing settings only at night"],explHtml:"Two of the three causes were changes of one evening that nobody had tested. Sign in, sign out, look at the error log: that takes two minutes."},{id:"q5",prompt:"Owen saw data of Nora. Whom must Harbourline tell?",options:["Only the maker of nginx","Nobody, because it was repaired quickly","All visitors of the website, by a message on the start page","The person responsible for data protection, who decides about the authority and Nora"],correct:3,explanation:"Personal data went to the wrong person. In the EU and the UK there is a limit of 72 hours for telling the authority, if there is a risk for the person. So this is not a decision of the IT department alone.",promptHtml:"Owen saw data of Nora. Whom must Harbourline tell?",optionsHtml:["Only the maker of nginx","Nobody, because it was repaired quickly","All visitors of the website, by a message on the start page","The person responsible for data protection, who decides about the authority and Nora"],explHtml:"Personal data went to the wrong person. In the EU and the UK there is a limit of 72 hours for telling the authority, if there is a risk for the person. So this is not a decision of the IT department alone."}],groups:[{title:"First call: the wrong name",checks:["again","layer","rule","close","keep"]},{title:"Second call: it stumbles",checks:["dead","remove"]},{title:"Third call: 14 tons of scrap",checks:["booking","address","key","found"]},{title:"Clean up",checks:["off","file","undo"]}],walk:`<ol>
<li>Sign in with <code>-c jar.txt</code>, open <code>/account</code> with <code>-b jar.txt</code>, then without.</li>
<li>The newest trace of <code>/account</code> in Wake.</li>
<li>Read <code>location /</code> in the settings of nginx, line by line.</li>
<li>Take the line out, test, reload. Then delete the files below <code>/var/cache/nginx</code>, and ask without a cookie.</li>
<li>Ask for the ports twice.</li>
<li><code>tail /var/log/nginx/moorings.error.log</code>. If it is empty, load a few pages first.</li>
<li>Delete the line with this server, test, reload, load the start page.</li>
<li><code>SELECT * FROM bookings ORDER BY created_at DESC;</code></li>
<li><code>grep &#39;02:14&#39; FILE</code></li>
<li><code>journalctl -u moorings-1 -u moorings-2 --since &#39;2026-11-18 02:00&#39; --until &#39;2026-11-18 03:00&#39;</code></li>
<li><code>grep</code> for the address.</li>
<li><code>UPDATE</code> with <code>WHERE</code>, then <code>curl</code> with this key.</li>
<li><code>rm</code>, then <code>curl</code>.</li>
<li><code>DELETE</code> with <code>WHERE</code>. Look with <code>SELECT</code> first.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to work on several problems at once without mixing them up</li>
<li>How to bring evidence from nginx, the application and the database together</li>
<li>How to repair a cause, and how to prove it</li>
<li>What still has to be done when everything works again</li>
</ul>
<h2 id="s-three-calls-one-system">Three calls, one system</h2>
<p>In the last fourteen labs you looked at the parts one by one. Real problems do not say in which part they live. So first draw the map again, and write next to each part where it keeps its evidence:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Evidence</th>
<th>Lab</th>
</tr>
</thead>
<tbody><tr>
<td>nginx, web root</td>
<td>access log, error log, settings</td>
<td>2, 3, 4</td>
</tr>
<tr>
<td>nginx, cache</td>
<td>header <code>X-Cache-Status</code>, files below <code>/var/cache/nginx</code></td>
<td>5</td>
</tr>
<tr>
<td>Moorings, two copies</td>
<td><code>journalctl -u moorings-1 -u moorings-2</code></td>
<td>4, 12</td>
</tr>
<tr>
<td>API and its keys</td>
<td>table <code>api_keys</code>, journal</td>
<td>7</td>
</tr>
<tr>
<td>database</td>
<td>tables, <code>created_at</code></td>
<td>8</td>
</tr>
<tr>
<td>the way of a request</td>
<td>Wake</td>
<td>1</td>
</tr>
</tbody></table></div>
<p>Do not believe that three calls have one cause. They may have. But work on each of them as if it stood alone, and look for a connection at the end.</p>
<h2 id="s-an-order-that-works">An order that works</h2>
<ol>
<li><strong>Write down</strong> who saw what, and when. Exact times are worth gold.</li>
<li><strong>Repeat it.</strong> A problem that you can repeat is half solved.</li>
<li><strong>Which layer?</strong> Follow the request. The first part that does something wrong is your place.</li>
<li><strong>Which change?</strong> Ask what is new. Most failures come from a change, not from the stars. Comments and dates in the settings help.</li>
<li><strong>Repair the cause</strong>, one change at a time. Two changes at once, and you do not know which one helped.</li>
<li><strong>Prove it</strong>, from the place of the person who called. Then check that the rest still works.</li>
</ol>
<p>What is more urgent? A page that shows strangers the data of others comes before a page that is slow. Damage that is still growing comes first.</p>
<h2 id="s-reading-the-traces-of-a-visitor">Reading the traces of a visitor</h2>
<p>An access log tells a story, if you follow one address through it:</p>
<pre><code>grep 203.0.113.77 /var/log/nginx/moorings.access.log
</code></pre>
<p>Look at the order, the pauses and the status. Many 404 in one second are a program with a list of names. A 200 between them is a hit. Then often comes a pause: now a person reads what was found. After that, the requests are few and exact, sometimes with another tool.</p>
<p>The access log knows addresses, paths and times. It does not know who was signed in, or which key was used. The application knows that. The time connects both, or better the request ID, if somebody has set it up.</p>
<p>One warning: an address is not a person. Many people can share one, and one person can use many. Write &quot;the address 203.0.113.77&quot; into a report, and not &quot;the thief&quot;.</p>
<h2 id="s-keys-that-nobody-remembers">Keys that nobody remembers</h2>
<p>Test keys are born in a hurry and live for ever. They have too many rights, no owner, and they stand in old files. When you find one:</p>
<ul>
<li><strong>Switch it off</strong> instead of deleting it. In the log, its name must still mean something:</li>
</ul>
<pre><code>UPDATE api_keys SET active = false WHERE name = &#39;...&#39;;
</code></pre>
<ul>
<li>Look at what was done with it, from the first day that you cannot explain.</li>
<li>Search for the place where it was found, and remove this place, too.</li>
</ul>
<h2 id="s-after-the-repair">After the repair</h2>
<p>When everything works again, the work is not over. Somebody has to answer these questions, and write the answers down:</p>
<ul>
<li><strong>What was seen or changed?</strong> Which pages were in the cache, and who fetched them? The access log knows the times.</li>
<li><strong>Who must be told?</strong> If data of people was involved, there are laws. In the EU and the UK, the authority has to be told within 72 hours after you know about it, unless there is hardly any risk for the people. A person who is responsible for data protection decides, and you deliver the facts.</li>
<li><strong>How do we notice it earlier?</strong> An alarm for many 404 from one address, for errors of the load balancer, for bookings that are far too large.</li>
<li><strong>How do we prevent it?</strong> A second pair of eyes for changes, a test after each change, no old files in the web root, keys with an end date.</li>
</ul>
<p>Such a review looks for causes in the process, not for somebody to blame. Martin wanted to help. That nobody could see his mistake is the real problem.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61r3: Incident response recommendations</a></li>
<li><a href="https://sre.google/sre-book/postmortem-culture/" target="_blank" rel="noopener noreferrer">Google SRE Book: Postmortem culture</a></li>
<li><a href="https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/" target="_blank" rel="noopener noreferrer">ICO: Personal data breaches, a guide</a></li>
<li><a href="https://owasp.org/www-community/attacks/Cache_Poisoning" target="_blank" rel="noopener noreferrer">OWASP: Cache poisoning</a></li>
</ul>
`,module:"17-web-architecture"}]};export{o as default};
