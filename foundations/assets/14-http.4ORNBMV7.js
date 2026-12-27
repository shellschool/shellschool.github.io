import"./chunk.JYSITELL.js";var o={id:"14-http",number:14,title:"HTTP in depth",tagline:"Read, write and change every message between a browser and a server.",skills:["URLs","Requests and responses","Methods","Status codes","Headers","Forms and uploads","Caching","Redirects","HTTPS and HSTS","Security headers","curl","Intercepting proxy","Web logs"],summary:"Every page, app and API speaks HTTP. You take it apart with a real browser, its developer tools, curl and a proxy that stops messages on the way. Then you repair servers, and find out what a visitor was really doing.",qc:[19,19,18,14,9,9,5],rabbits:[{id:"firstsite",title:"The first website",story:"The first website went online at CERN, near Geneva. It explained what the web is, and how to build your own page. The computer had a note in red ink: this machine is a server, do not power it down. You can still visit a copy of the page.",clue:"Ask the web for the place where it was born: the address `info.cern.ch`.",when:"tried(/info\\.cern\\.ch/) || tide.url ~ /info\\.cern\\.ch/",link:["Visit it","https://info.cern.ch/"],clueHtml:"Ask the web for the place where it was born: the address <code>info.cern.ch</code>."}],labs:[{schema_version:1,id:"01-opening-a-page",title:"What happens when you open a page",summary:"You type an address and a page appears. Look behind it with the developer tools, and find out why the shop is slow and which picture is missing.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["http","browser","devtools","network panel","waterfall"],objectives:["Say what a browser does between Enter and the finished page","Read the list of requests and the waterfall","Find missing and heavy files","Tell the HTML of the server from the page in the browser"],standards:{nist:["SP 800-44v2"],rfc:["RFC 9110"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["tide","terminal","files","guide"],open:["tide"],banner:!1,notify:{title:"From Lily: the shop looks odd",body:"A customer says that our shop at shop.harbourline.lab is slow, and that one picture is missing. Can you look behind the page? The customer sits on a ship with a satellite line.",icon:"tide"},web:{sites:[{use:"shop",broken:!0},"www"]}},checks:[{id:"open",title:"Open `https://shop.harbourline.lab/` in Tidebrowser",type:"simulated_state",condition:"tide.url == https://shop.harbourline.lab/",see:{t:"From the address to the first byte",id:"s-from-the-address-to-the-first-byte"},near:[{k:"if",cond:"tide.url == http://shop.harbourline.lab/",html:"Almost. This is http, without encryption. Write <code>https://</code> in front of the name."},{k:"if",cond:"tide.error == dns",html:"The browser knows no such name. Check the spelling: shop, a dot, harbourline, a dot, lab."}],hints:["The start page of Tidebrowser shows the shop. You can also type the address.","Click into the address bar, type <code>shop.harbourline.lab</code>, and press Enter. For https, write it in front.","Type <code>https://shop.harbourline.lab/</code> into the address bar and press Enter."],learnHtml:"A browser is a <strong>client</strong>: a program that asks a <strong>server</strong> for things. You give it an address, and it does the rest. <code>https</code> means that the connection is encrypted.",answer:{steps:["Type <code>https://shop.harbourline.lab/</code> into the address bar and press Enter."]},titleHtml:"Open <code>https://shop.harbourline.lab/</code> in Tidebrowser"},{id:"tools",title:"Open the **DevTools** of the browser",detail:"The button at the right of the address bar, or the key F12",type:"simulated_state",condition:"tide.devtools",see:{t:"The DevTools",id:"s-the-devtools"},near:[{k:"if",cond:"app(terminal)",html:"The terminal is for later. The DevTools belong to the window of Tidebrowser: press F12 there."}],hints:["Look at the right end of the address bar.","Press the button <code>DevTools</code>, or the key F12."],learnHtml:"Behind every page there is a list of messages. The <strong>DevTools</strong> show them. Every browser has them, and people who build or test websites use them all day long.",answer:{steps:["Press the button <code>DevTools</code>, or the key F12."]},titleHtml:"Open the <strong>DevTools</strong> of the browser",detailHtml:"The button at the right of the address bar, or the key F12"},{id:"count",title:"How many requests did this one page need?",type:"answer_submitted",prompt:"Number",accept:["9","nine"],see:{t:"One page, many requests",id:"s-one-page-many-requests"},near:[{k:"ans",v:"5",html:"These are only the pictures. Count everything, or read the line at the bottom."},{k:"ans",v:"8",html:"Almost. One request starts later than the others, because a script sends it."}],hints:["Look at the bottom of the panel Network.","If the list is empty, reload the page while the DevTools are open. If a filter is on, choose <code>All</code>.","It says <strong>9</strong> requests: the page, a style sheet, a script, five pictures, and one question that the script asks."],learnHtml:"You asked for one address, but the browser asked for much more. The HTML names a style sheet, a script and pictures, and each of them is a request of its own. The line at the bottom of the list counts them.",answer:{v:"9"},titleHtml:"How many requests did this one page need?"},{id:"kind",title:"What does the browser fetch first? Look at the column `Type` in the first line",type:"answer_submitted",prompt:"Type",accept:["document","the document","html"],see:{t:"One page, many requests",id:"s-one-page-many-requests"},near:[{k:"ans",v:"script",html:"Scripts come later. Which line stands at the very top?"},{k:"ans",v:"image",html:"Pictures come later. Which line stands at the very top?"}],hints:["Look at the first line of the list, and at the column <code>Type</code>.","On a narrow window, some columns are hidden. Make the window wider, or click the line.","The type of the first request is <strong>document</strong>. That is the HTML of the page."],learnHtml:"The browser cannot know which pictures it needs before it has read the page. So one request always comes first, alone, and all the others wait for it.",answer:{v:"document"},titleHtml:"What does the browser fetch first? Look at the column <code>Type</code> in the first line"},{id:"missing",title:"One picture is missing. What is its file name?",type:"answer_submitted",prompt:"File",accept:["flags.svg","/img/flags.svg"],see:{t:"Missing files",id:"s-missing-files"},near:[{k:"ans",v:"ship.svg",html:"That one is there. Look for the status 404."},{k:"ans",v:"404",html:"That is its status. Which file is it?"}],hints:["One line in the list is red.","Type <code>status:404</code> into the filter of the panel Network.","The missing picture is <strong>flags.svg</strong>. Somebody deleted or renamed the file on the server."],learnHtml:"Every file has its own <strong>status</strong>. 200 means &quot;here it is&quot;. 404 means &quot;I do not have that&quot;. The browser does not complain loudly, so nobody notices until a customer writes.",answer:{v:"flags.svg"},titleHtml:"One picture is missing. What is its file name?"},{id:"heavy",title:"Which file is the largest one?",detail:"Click the title of the column `Size` twice",type:"answer_submitted",prompt:"File",accept:["ship.svg","/img/ship.svg"],see:{t:"Reading the waterfall",id:"s-reading-the-waterfall"},near:[{k:"ans",v:"app.css",html:"The style sheet is not the first one. Sort by size: click the title twice."}],hints:["The list can sort itself.","Click the title <code>Size</code> once for the smallest first, and again for the largest first.","The largest file is <strong>ship.svg</strong>, more than 15 kB even after packing. The other pictures have less than 1 kB each."],learnHtml:"The customer has a slow line. There, the size of the files counts. Size means the number of bytes that travel over the network. The page itself is often small, and one picture is larger than all the rest together.",answer:{v:"ship.svg"},titleHtml:"Which file is the largest one?",detailHtml:"Click the title of the column <code>Size</code> twice"},{id:"head",title:"Click the first request. Which program answers as the server?",detail:"Response headers, `Server`",type:"answer_submitted",prompt:"Name and version",accept:["/^nginx\\/1\\.24\\.0( \\(ubuntu\\))?$/","nginx/1.24.0 (Ubuntu)","nginx/1.24.0","nginx"],see:{t:"The DevTools",id:"s-the-devtools"},near:[{k:"ans",v:"tidebrowser",html:"That is the client. Look at the response headers, not at the request headers."},{k:"ans",v:"10.20.4.20",html:"That is its address. Which program runs there?"}],hints:["Click the first line, the document. The tab <code>Headers</code> opens.","Look under <code>Response headers</code> for the name <code>Server</code>.","It says <strong>nginx/1.24.0 (Ubuntu)</strong>. nginx is one of the most used web servers in the world."],learnHtml:"A click on a line opens the details. The server sends some information about itself and about the file before the content. These lines are called <strong>headers</strong>, and you will learn many of them in this module.",answer:{v:"nginx/1.24.0 (Ubuntu)"},titleHtml:"Click the first request. Which program answers as the server?",detailHtml:"Response headers, <code>Server</code>"},{id:"timing",title:"Open the tab `Timing` of a request",type:"simulated_state",condition:"dev.tab == timing",see:{t:"Reading the waterfall",id:"s-reading-the-waterfall"},near:[{k:"if",cond:"dev.tab == headers",html:"You are in the details already. Now choose the tab <code>Timing</code>."}],hints:["Click a request, then look at the tabs of the details.","The tab is the last one, <code>Timing</code>. If you do not see it, move the row of tabs sideways."],learnHtml:"Where does the time go? The tab <strong>Timing</strong> cuts one request into its phases: finding the address, connecting, waiting, receiving. This tells you what to repair.",answer:{steps:["The tab is the last one, <code>Timing</code>.","If you do not see it, move the row of tabs sideways."]},titleHtml:"Open the tab <code>Timing</code> of a request"},{id:"dns",title:"Before anything else, the browser needs an address. Which IP address has `shop.harbourline.lab`?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.20"],see:{t:"From the address to the first byte",id:"s-from-the-address-to-the-first-byte"},near:[{k:"ans",v:"443",html:"That is the port. The address has four numbers."},{k:"ans",v:"10.20.4.17",html:"That is your own computer. Ask for the name of the shop."}],hints:["Open the terminal. You know the command from the modules about Linux and networks.","<code>dig</code> asks DNS. With <code>+short</code>, it prints only the answer.","<code>dig +short shop.harbourline.lab</code> says <strong>10.20.4.20</strong>. In the DevTools you find it too, under <code>Server</code>."],learnHtml:"A name is made for people. The network needs a number, so the first step is always a question to <strong>DNS</strong>. You can ask it yourself, without a browser.",answer:{v:"10.20.4.20"},titleHtml:"Before anything else, the browser needs an address. Which IP address has <code>shop.harbourline.lab</code>?"},{id:"slow",title:"Look at the shop like a new customer on the ship: tick `No cache`, choose the line `Slow satellite`, and reload",type:"simulated_state",condition:"tide.line == slow && dev.nocache == true",see:{t:"Reading the waterfall",id:"s-reading-the-waterfall"},near:[{k:"if",cond:"tide.line == slow",html:"That is the slow line, but most files came out of the cache. Tick <code>No cache</code> and reload."},{k:"if",cond:"dev.line == slow",html:"The slow line is chosen. Now reload the page, so that everything is fetched again."},{k:"if",cond:"dev.line == off",html:"Now the browser is offline. Choose <code>Slow satellite</code>."}],hints:["In the bar over the list, there is a box <code>No cache</code>, and a menu with <code>Office line</code>.","Tick <code>No cache</code>, choose <code>Slow satellite</code>, then reload the page with F5 or the round arrow."],learnHtml:"Your browser has kept a copy of most files, so they appear at once. A new customer has no copies, and on a ship every message goes up to a satellite and back. The DevTools can show you both. Look which bars grow.",answer:{steps:["Tick <code>No cache</code>, choose <code>Slow satellite</code>, then reload the page with F5 or the round arrow."]},titleHtml:"Look at the shop like a new customer on the ship: tick <code>No cache</code>, choose the line <code>Slow satellite</code>, and reload"},{id:"source",title:"The page shows the time of the high tide. Which text stands in that place in the **source** that the server sent?",detail:"Menu (three dots), `View page source`",type:"answer_submitted",prompt:"Text",accept:["Asking the harbour...","asking the harbour"],see:{t:"The source and the living page",id:"s-the-source-and-the-living-page"},near:[{k:"ans",v:"High tide 14:52, 6 ships in port",html:"That is the text on the screen. The source has another text in the same place."}],hints:["Open the menu with the three dots at the right end of the bar, and choose <code>View page source</code>.","In the page it says &quot;High tide 14:52&quot;. In the source, look for the line with <code>id=&quot;today&quot;</code>.","The source says <strong>Asking the harbour...</strong>. A script replaces it a moment later."],learnHtml:"What you see is not always what the server sent. <code>View page source</code> shows the original text, before any script has touched it. Look for the sentence about the high tide there.",answer:{v:"Asking the harbour..."},titleHtml:"The page shows the time of the high tide. Which text stands in that place in the <strong>source</strong> that the server sent?",detailHtml:"Menu (three dots), <code>View page source</code>"},{id:"news",title:"Which request brings the time of the high tide? Give its address without the name of the server",type:"answer_submitted",prompt:"Path",accept:["/api/today","api/today","today","https://shop.harbourline.lab/api/today"],see:{t:"The source and the living page",id:"s-the-source-and-the-living-page"},near:[{k:"ans",v:"app.js",html:"This is the script that asks. What does it ask for?"}],hints:["Go back to the tab of the shop. Choose the filter <code>Fetch</code> in the panel Network.","Click the only line, and read its address. You can also find it in the file <code>app.js</code>.","The address is <strong>/api/today</strong>. The answer is a small piece of data, and the script puts it into the page."],learnHtml:"The time of the high tide is not in the HTML, so it came later, with another request. A script sent it. In the list, such a request has the type <strong>fetch</strong>, because <code>fetch</code> is the name of the command in the script.",answer:{v:"/api/today"},titleHtml:"Which request brings the time of the high tide? Give its address without the name of the server"}],flags:[],quiz:[{id:"q1",prompt:"What does a browser do first when you type a new name and press Enter?",options:["It sends the cookies of this site to the server","It loads the pictures from the cache","It asks the server for the style sheet","It asks DNS for the address"],correct:3,explanation:"Without an address there is no connection. Only after DNS, TCP and TLS can the first HTTP request leave the computer.",promptHtml:"What does a browser do first when you type a new name and press Enter?",optionsHtml:["It sends the cookies of this site to the server","It loads the pictures from the cache","It asks the server for the style sheet","It asks DNS for the address"],explHtml:"Without an address there is no connection. Only after DNS, TCP and TLS can the first HTTP request leave the computer."},{id:"q2",prompt:"Why does one page need many requests?",options:["The HTML names other files, and the browser fetches each one of them","Because the server cuts a large page into small pieces","Because the first answer is often broken and must be repeated","Because every request is sent several times for safety"],correct:0,explanation:"HTML is text. It contains addresses of style sheets, scripts and pictures. Each address is a request of its own.",promptHtml:"Why does one page need many requests?",optionsHtml:["The HTML names other files, and the browser fetches each one of them","Because the server cuts a large page into small pieces","Because the first answer is often broken and must be repeated","Because every request is sent several times for safety"],explHtml:"HTML is text. It contains addresses of style sheets, scripts and pictures. Each address is a request of its own."},{id:"q3",prompt:"`View page source` and the panel Elements show different texts. Why?",options:["Elements shows the page after the scripts changed it","The source comes from the cache, Elements from the server","The source is packed","Elements shows an older visit"],correct:0,explanation:"Scripts can add, change and remove parts of the page. curl and search engines often see only the source.",promptHtml:"<code>View page source</code> and the panel Elements show different texts. Why?",optionsHtml:["Elements shows the page after the scripts changed it","The source comes from the cache, Elements from the server","The source is packed","Elements shows an older visit"],explHtml:"Scripts can add, change and remove parts of the page. curl and search engines often see only the source."},{id:"q4",prompt:'A request waits 900 ms in the phase "Waiting for the server". What does this tell you?',options:["The file is too large","The browser had no free connection to this server","The way is long, or the server thinks for a long time","DNS does not know the name"],correct:2,explanation:"Waiting is one round trip plus the time that the server thinks. A large file would show a long phase Receiving.",promptHtml:"A request waits 900 ms in the phase &quot;Waiting for the server&quot;. What does this tell you?",optionsHtml:["The file is too large","The browser had no free connection to this server","The way is long, or the server thinks for a long time","DNS does not know the name"],explHtml:"Waiting is one round trip plus the time that the server thinks. A large file would show a long phase Receiving."},{id:"q5",prompt:"One picture has the status 404. What happens to the rest of the page?",options:["Only this picture is missing","The browser shows an error page instead of the site","The browser asks again until the picture arrives","Nothing is shown at all"],correct:0,explanation:"Every file has its own request and its own status. That is why a missing file is easy to overlook, and easy to find in the DevTools.",promptHtml:"One picture has the status 404. What happens to the rest of the page?",optionsHtml:["Only this picture is missing","The browser shows an error page instead of the site","The browser asks again until the picture arrives","Nothing is shown at all"],explHtml:"Every file has its own request and its own status. That is why a missing file is easy to overlook, and easy to find in the DevTools."}],groups:[{title:"Open the shop",checks:["open","tools"]},{title:"Read the list",checks:["count","kind","missing","heavy"]},{title:"Look into one request",checks:["head","timing","dns"]},{title:"See it like the customer",checks:["slow","source","news"]}],walk:`<ol>
<li>Open the shop.</li>
<li>Open the DevTools with F12.</li>
<li>Read the number of requests at the bottom of the list.</li>
<li>Look at the first line and its type.</li>
<li>Look for a red line, or filter with <code>status:404</code>.</li>
<li>Sort by size and read the largest one.</li>
<li>Click the first request and find the response header <code>Server</code>.</li>
<li>Open the tab <code>Timing</code>.</li>
<li>In the terminal, <code>dig +short shop.harbourline.lab</code>.</li>
<li>Tick <code>No cache</code>, choose <code>Slow satellite</code>, and reload the page.</li>
<li>Open the source of the page and look for the high tide.</li>
<li>Look for the request of the type fetch.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a browser does between the key Enter and the finished page</li>
<li>How to read the list of requests, their types and their sizes</li>
<li>How to find missing files and heavy files</li>
<li>Why the page that you see is not the text that the server sent</li>
<li>What a <strong>waterfall</strong> says about time</li>
</ul>
<h2 id="s-from-the-address-to-the-first-byte">From the address to the first byte</h2>
<p>You type <code>shop.harbourline.lab</code> and press Enter. This happens, in this order:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>What the browser does</th>
<th>You know it from</th>
</tr>
</thead>
<tbody><tr>
<td>1. DNS</td>
<td>Asks for the address that belongs to the name</td>
<td>the modules about networks</td>
</tr>
<tr>
<td>2. TCP</td>
<td>Opens a connection to this address, port 80 or 443</td>
<td>the modules about networks</td>
</tr>
<tr>
<td>3. TLS</td>
<td>Agrees on encryption and checks the certificate (only for https)</td>
<td>Lab 12 of this module</td>
</tr>
<tr>
<td>4. Request</td>
<td>Sends a short text: &quot;please give me /&quot;</td>
<td>Lab 3</td>
</tr>
<tr>
<td>5. Response</td>
<td>The server answers with a status, headers and a body</td>
<td>Labs 5 and 6</td>
</tr>
<tr>
<td>6. Build</td>
<td>Reads the HTML and finds more addresses in it</td>
<td>this lab</td>
</tr>
</tbody></table></div>
<p><strong>HTTP</strong> is the language of steps 4 and 5. It means Hypertext Transfer Protocol. One <strong>request</strong> from the client, one <strong>response</strong> from the server. The server never begins by itself.</p>
<p>Two words that you will read all the time: the <strong>client</strong> is the program that asks. A browser is a client, and so is <code>curl</code>. The <strong>server</strong> is the program that answers, for example nginx.</p>
<h2 id="s-one-page-many-requests">One page, many requests</h2>
<p>The first answer is a <strong>document</strong>, written in <strong>HTML</strong>. HTML is plain text, and it contains no pictures. It only names them:</p>
<pre><code>&lt;link rel=&quot;stylesheet&quot; href=&quot;/static/app.css&quot;&gt;
&lt;script src=&quot;/static/app.js&quot; defer&gt;&lt;/script&gt;
&lt;img src=&quot;/img/mug.svg&quot; alt=&quot;Enamel mug&quot;&gt;
</code></pre>
<p>The browser reads the text from top to bottom. Each time it meets such an address, it sends one more request. So a simple page needs ten requests, and a large news site needs several hundred.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>What it is</th>
<th>Found in</th>
</tr>
</thead>
<tbody><tr>
<td>document</td>
<td>The HTML of the page</td>
<td>the address bar</td>
</tr>
<tr>
<td>stylesheet</td>
<td>CSS: colours, sizes, places</td>
<td><code>&lt;link rel=&quot;stylesheet&quot;&gt;</code></td>
</tr>
<tr>
<td>script</td>
<td>JavaScript: programs that run in the page</td>
<td><code>&lt;script src&gt;</code></td>
</tr>
<tr>
<td>image</td>
<td>A picture</td>
<td><code>&lt;img&gt;</code> or a style sheet</td>
</tr>
<tr>
<td>fetch</td>
<td>Data that a script asked for later</td>
<td>a line in a script</td>
</tr>
</tbody></table></div>
<h2 id="s-the-devtools">The DevTools</h2>
<p>Every browser has <strong>developer tools</strong>. They are made for the people who build pages, and they are the most important window for people who test them. In Tidebrowser, press the button <code>DevTools</code> or F12. They always show the traffic of the page in front of you.</p>
<p>The panel <strong>Network</strong> lists every request:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>Name</td>
<td>The last part of the address. The title shows all of it</td>
</tr>
<tr>
<td>Method</td>
<td>What the browser wants: GET means &quot;give me&quot;</td>
</tr>
<tr>
<td>Status</td>
<td>The answer of the server as a number. 200 is good, 404 means not found</td>
</tr>
<tr>
<td>Type</td>
<td>What the browser needs it for</td>
</tr>
<tr>
<td>Started by</td>
<td>Which file, or who, caused this request</td>
</tr>
<tr>
<td>Size</td>
<td>Bytes that came over the network. <code>(cache)</code> means that nothing was sent</td>
</tr>
<tr>
<td>Time</td>
<td>From the start to the last byte</td>
</tr>
<tr>
<td>Waterfall</td>
<td>The same time as a bar, next to the other requests</td>
</tr>
</tbody></table></div>
<p>Useful to know:</p>
<ul>
<li>A click on a title sorts the list, a second click turns the order round. A third click gives the normal order back.</li>
<li>Drag the line between two titles to make a column wider.</li>
<li>The filter takes a piece of an address, and also words such as <code>status:404</code>, <code>type:image</code>, <code>larger:10k</code> or <code>-svg</code> (everything without svg).</li>
<li>The arrow keys move through the list.</li>
<li>A right click on a line offers more, for example <code>Copy as curl</code>.</li>
</ul>
<p>Click a line to see the details: <strong>Headers</strong> (information about the message), <strong>Preview</strong> and <strong>Response</strong> (the content), <strong>Timing</strong>.</p>
<h2 id="s-reading-the-waterfall">Reading the waterfall</h2>
<p>Every bar has the same parts, from left to right:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Phase</th>
<th>What happens</th>
<th>Long, because...</th>
</tr>
</thead>
<tbody><tr>
<td>Waiting for a free connection</td>
<td>The browser is allowed only a few connections at once</td>
<td>too many files</td>
</tr>
<tr>
<td>DNS lookup</td>
<td>Name to address</td>
<td>the DNS server is slow</td>
</tr>
<tr>
<td>Connecting (TCP)</td>
<td>TCP says hello</td>
<td>the way is long</td>
</tr>
<tr>
<td>Securing (TLS)</td>
<td>TLS says hello</td>
<td>the way is long</td>
</tr>
<tr>
<td>Sending</td>
<td>The request leaves</td>
<td>usually nothing, a request is short</td>
</tr>
<tr>
<td>Waiting for the server</td>
<td>One trip there and back, and the server thinks</td>
<td>the way is long, or the server is busy</td>
</tr>
<tr>
<td>Receiving</td>
<td>The body arrives</td>
<td>the file is large, or the line is slow</td>
</tr>
</tbody></table></div>
<p>Two rules help in most cases:</p>
<ol>
<li><strong>Many short bars, one after the other:</strong> the way is long. Fewer requests help.</li>
<li><strong>One long bar with a long end:</strong> the file is too large. Make it smaller.</li>
</ol>
<p>You can choose another line in the DevTools, for example <code>Slow satellite</code>. Do this before you say that a page is fast. The developers sit next to the server, the customers do not. Tick <code>No cache</code> as well: your browser keeps copies of files, and a new visitor has none. Then every file travels again, and you see the page like somebody who comes for the first time.</p>
<h2 id="s-the-source-and-the-living-page">The source and the living page</h2>
<p><code>View page source</code> shows the text exactly as the server sent it. The panel <strong>Elements</strong> shows the page as it is now. A script may have changed it in the meantime.</p>
<p>The shop uses this. The HTML contains a sentence that only holds the place. Then <code>app.js</code> runs, asks the server for the data, and puts the answer into the page:</p>
<pre><code>fetch(&#39;/api/today&#39;)
</code></pre>
<p>This is important for your later work. A tool like <code>curl</code> gets only the source. It runs no scripts, and it does not fetch pictures. If something is on the screen but not in the source, look for a request of the type <strong>fetch</strong>.</p>
<h2 id="s-missing-files">Missing files</h2>
<p>A page can look fine and still have errors. Each file has its own status. When a picture has the status <strong>404</strong>, the server does not know it, and the browser shows a small broken frame, or nothing. The reasons are almost always the same: a spelling mistake, a file that was moved or deleted, or upper and lower case. On Linux, <code>Flags.svg</code> and <code>flags.svg</code> are two different files.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview" target="_blank" rel="noopener noreferrer">An overview of HTTP, MDN</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work" target="_blank" rel="noopener noreferrer">How browsers work, MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110" target="_blank" rel="noopener noreferrer">RFC 9110, HTTP Semantics</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"coffeecam",title:"Is there still coffee?",story:"The first camera on the web watched a coffee pot. Computer scientists in Cambridge were tired of walking to an empty pot, so in 1991 they pointed a camera at it. In 1993 it went onto the web, and millions of people looked at a coffee pot they could never drink from.",clue:"Harbourline has a coffee server too. Visit `coffee.harbourline.lab` with the browser.",when:"tide.url ~ /coffee/",link:["The Trojan Room coffee pot","https://en.wikipedia.org/wiki/Trojan_Room_coffee_pot"],clueHtml:"Harbourline has a coffee server too. Visit <code>coffee.harbourline.lab</code> with the browser."},{id:"dino",title:"No internet, no problem",story:"When Google Chrome is offline, it shows a small dinosaur. Press the space bar, and it runs. The team chose a T. rex as a joke: without internet you are back in prehistoric times. The game was built to last 17 million years, about as long as the T. rex lived.",clue:"Cut the line completely in the DevTools, and reload.",when:"tide.error == offline",link:["As if it were 2014","https://en.wikipedia.org/wiki/Dinosaur_Game"],clueHtml:"Cut the line completely in the DevTools, and reload."},{id:"lynx",title:"The web without pictures",story:"Lynx is a browser that shows only text. It was born in 1992 and is still maintained, which makes it the oldest browser in use. People who cannot see used it with a speaking computer. A page that works in Lynx works for almost everybody.",clue:"Look at the shop without any picture: fetch its HTML with a tool in the terminal.",when:"sentLike(/^(curl|wget) GET https:\\/\\/shop\\.harbourline\\.lab\\/ 200/)",link:["The oldest living browser","https://en.wikipedia.org/wiki/Lynx_(web_browser)"],clueHtml:"Look at the shop without any picture: fetch its HTML with a tool in the terminal."}]},{schema_version:1,id:"02-urls",title:"URLs, piece by piece",summary:"An address on the web has up to seven parts, and each has its own rules. Take addresses apart, encode them correctly, and unmask the ones that lie.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["url","encoding","percent","unicode","phishing","relative links"],objectives:["Name every part of a URL","Encode and decode special characters","Resolve relative links like a browser","See who really owns an address"],standards:{mitre_attack:["T1566.002","T1036"],rfc:["RFC 3986"],cwe:["CWE-172"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["lens","tide","terminal","files","guide"],open:["lens"],banner:!1,notify:{title:"From Paige: strange links",body:"Customers send us links that they got by e-mail. I collected them in links.txt in your home folder. Which ones are really ours? Please do not click, take them apart.",icon:"report"},web:{sites:["shop","echo"],lens:"https://shop.harbourline.lab/products/3?colour=blue&size=large#reviews"},files:[{path:"/home/learner/links.txt",content:`Links from customers, collected by Paige
----------------------------------------
1  https://shop.harbourline.lab/search?q=crane+%26+gate+7&page=2
2  https://shop.harbourline.lab@quay-offers.example/login
3  https://shop.harbourline.lab.parcel-check.example/pay
4  http://169083924/products
5  https://hаrbourline.lab/account
6  https://shop.harbourline.lab/files/notes%2520for%2520Mary.txt
7  https://shop.harbourline.lab/caf%C3%A9
`,age:0}]},checks:[{id:"frag",title:"The URL Lens shows an address in colours. Which part never leaves the browser?",detail:"Without the sign in front of it",type:"answer_submitted",prompt:"The text of this part",accept:["reviews","#reviews","fragment","the fragment"],see:{t:"The parts",id:"s-the-parts"},near:[{k:"ans",v:"colour=blue&size=large",html:"That is the query. It goes to the server. Look further to the right."},{k:"ans",v:"https",html:"The scheme decides how to connect. But one part is not used for the connection at all."}],hints:["Look at the last part, after the sign #.","The lens says at the bottom what goes to the server. Which part is missing there?","The <strong>fragment</strong> stays at home. Here it is <code>reviews</code>."],learnHtml:"Every colour is one part of the address. Most of them travel to the server. One is only for the browser: it says where to scroll on the finished page. Move the mouse over the parts, or tap them, to read what they do.",answer:{v:"fragment"},titleHtml:"The URL Lens shows an address in colours. Which part never leaves the browser?",detailHtml:"Without the sign in front of it"},{id:"port",title:"Type `http://echo.harbourline.lab/ip` into the lens. Which port does the browser use, although nobody wrote one?",type:"answer_submitted",prompt:"Port",accept:["80"],see:{t:"The parts",id:"s-the-parts"},near:[{k:"ans",v:"443",html:"That is the port for https. This address begins with http."}],hints:["Delete the address in the lens, and type the new one.","Read the line <code>Port</code>. Be careful: it is http, not https.","http uses port <strong>80</strong>. For https it is 443."],learnHtml:"A server has many doors, and each one has a number, the <strong>port</strong>. In addresses you rarely see it, because every scheme has a usual one. The browser fills it in without telling you.",answer:{v:"80"},titleHtml:"Type <code>http://echo.harbourline.lab/ip</code> into the lens. Which port does the browser use, although nobody wrote one?"},{id:"query",title:"Read `links.txt`. What did the customer search for in link 1?",detail:"The value of `q`, decoded",type:"answer_submitted",prompt:"Text",accept:["crane & gate 7",'"crane & gate 7"'],see:{t:"Percent encoding",id:"s-percent-encoding"},near:[{k:"ans",v:"crane+%26+gate+7",html:"That is the encoded form. What does a person read?"},{k:"ans",v:"crane",html:"The %26 is part of the text. It does not end the value."}],hints:["Show the file with <code>cat links.txt</code> in the terminal, or open it in Files. Paste link 1 into the lens.","Look at the line <code>Query</code>. There are two values, <code>q</code> and <code>page</code>.","The customer searched for <strong>crane &amp; gate 7</strong>."],learnHtml:"The query carries extra values. Characters with a job are encoded, so the text looks strange: <code>+</code> stands for a space, and <code>%26</code> for the sign &amp;. The lens decodes it for you.",answer:{v:"crane & gate 7"},titleHtml:"Read <code>links.txt</code>. What did the customer search for in link 1?",detailHtml:"The value of <code>q</code>, decoded"},{id:"enc",title:"Encode the text `50% off & more` so that it can be one value in a URL",detail:"URL Lens, tab `Encode`, `Percent (one value)`",type:"simulated_state",condition:"lens.encoded == 50%25%20off%20%26%20more",see:{t:"Percent encoding",id:"s-percent-encoding"},near:[{k:"if",cond:"lens.encoded ~ /\\+/",html:"That is the form encoding, with + for a space. Choose <code>Percent (one value)</code>."},{k:"if",cond:"lens.plain ~ /^50% off & more\\s+$/",html:"There is a space or a line too much at the end."}],hints:["Open the tab <code>Encode</code> in the lens.","Choose <code>Percent (one value)</code> and type the text into the left field, exactly as in the task.","The right side must say <code>50%25%20off%20%26%20more</code>. The percent sign itself became <code>%25</code>."],learnHtml:"Now the other way round. If you put <code>50% off &amp; more</code> into an address as it is, the server stops reading at the &amp;, and it stumbles over the %. Every special character has to become a percent sign with two digits.",answer:{steps:["The right side must say <code>50%25%20off%20%26%20more</code>.","The percent sign itself became <code>%25</code>."]},titleHtml:"Encode the text <code>50% off &amp; more</code> so that it can be one value in a URL",detailHtml:"URL Lens, tab <code>Encode</code>, <code>Percent (one value)</code>"},{id:"utf",title:"Link 7 ends with `caf%C3%A9`. Which letter do the two bytes C3 A9 stand for?",type:"answer_submitted",prompt:"Letter",accept:["é","café","e acute","e with an accent"],see:{t:"Percent encoding",id:"s-percent-encoding"},near:[{k:"ans",v:"e",html:"Almost, but this letter has an accent."}],hints:["The tab <code>Encode</code> works in both directions. Type into the right field.","Type <code>caf%C3%A9</code> on the right, and read the left side.","The word is caf<strong>é</strong>, a small house for coffee. The two bytes are the letter é."],learnHtml:"Letters such as é are not in the English alphabet of 128 characters. UTF-8 stores them with two bytes or more, and each byte is encoded on its own. So one letter can need six characters in an address.",answer:{v:"é"},titleHtml:"Link 7 ends with <code>caf%C3%A9</code>. Which letter do the two bytes C3 A9 stand for?"},{id:"twice",title:"Link 6 does not work, because somebody encoded it twice. What is the real name of the file?",type:"answer_submitted",prompt:"File name",accept:["notes for Mary.txt"],see:{t:"Percent encoding",id:"s-percent-encoding"},near:[{k:"ans",v:"notes%20for%20Mary.txt",html:"That was once. Now decode this text again."}],hints:["Copy the end of link 6 into the right field of the tab <code>Encode</code>, and read the left side.","The left side still has percent signs. Copy it to the right field again.","After the second time you read <strong>notes for Mary.txt</strong>."],learnHtml:"If a program encodes something that is already encoded, the percent sign becomes <code>%25</code>. So <code>%20</code> turns into <code>%2520</code>. The server decodes once, finds <code>%20</code> in the name, and knows no such file. To read it, you decode twice.",answer:{v:"notes for Mary.txt"},titleHtml:"Link 6 does not work, because somebody encoded it twice. What is the real name of the file?"},{id:"rel",title:"The page `https://shop.harbourline.lab/products/rope/20m.html` contains the link `../mug.html`. Where does it lead?",type:"answer_submitted",prompt:"Whole address",accept:["https://shop.harbourline.lab/products/mug.html"],see:{t:"Relative links",id:"s-relative-links"},near:[{k:"ans",v:"https://shop.harbourline.lab/mug.html",html:"That is two folders up. The two dots go up only once."},{k:"ans",v:"https://shop.harbourline.lab/products/rope/mug.html",html:"That is the same folder. The two dots go one up."}],hints:["The lens has a tab for this: <code>Follow a link</code>.","The page is in the folder <code>/products/rope/</code>. Two dots leave <code>rope</code>.",'It leads to <strong><a href="https://shop.harbourline.lab/products/mug.html" target="_blank" rel="noopener noreferrer">https://shop.harbourline.lab/products/mug.html</a></strong>.'],learnHtml:"Pages rarely contain whole addresses. The browser completes a short link with the address of the page around it. Two dots mean one folder up, as in the shell.",answer:{v:"https://shop.harbourline.lab/products/mug.html"},titleHtml:"The page <code>https://shop.harbourline.lab/products/rope/20m.html</code> contains the link <code>../mug.html</code>. Where does it lead?"},{id:"at",title:"Link 2 looks like our shop. To which server does it really lead?",type:"answer_submitted",prompt:"Host name",accept:["quay-offers.example","https://quay-offers.example"],see:{t:"Who owns this address?",id:"s-who-owns-this-address"},near:[{k:"ans",v:"shop.harbourline.lab",html:"That stands before the @, so it is only a user name. What comes after it?"}],hints:["Paste link 2 into the lens and look at the colours. The name of our shop has the wrong colour.","The host stands after the @, and before the next slash.","It leads to <strong>quay-offers.example</strong>. &quot;shop.harbourline.lab&quot; is only the user name."],learnHtml:"Before the host, a URL can contain a user name, followed by an @. Hardly anybody uses it. Swindlers do, because the text before the @ can be anything, even the name of our shop.",answer:{v:"quay-offers.example"},titleHtml:"Link 2 looks like our shop. To which server does it really lead?"},{id:"owner",title:"Who owns the server in link 3?",detail:"Read the name from the right",type:"answer_submitted",prompt:"Domain",accept:["parcel-check.example"],see:{t:"Who owns this address?",id:"s-who-owns-this-address"},near:[{k:"ans",v:"shop.harbourline.lab.parcel-check.example",html:"That is the whole host. Who owns it? Take only the last two parts."},{k:"ans",v:"harbourline.lab",html:"These words stand in the middle, so they are only decoration. Read from the right."}],hints:["Paste link 3 into the lens and read the line <code>Host</code>.","Take the last two parts of the name.","The owner has the domain <strong>parcel-check.example</strong>. He can do with it what he wants."],learnHtml:"A domain is read from the right. Whoever has bought <code>parcel-check.example</code> may invent as many names as they like in front of it, for free. The beginning of the name proves nothing.",answer:{v:"parcel-check.example"},titleHtml:"Who owns the server in link 3?",detailHtml:"Read the name from the right"},{id:"num",title:"Link 4 has a number instead of a name. Which address is it?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.20"],see:{t:"Who owns this address?",id:"s-who-owns-this-address"},near:[{k:"ans",v:"169083924",html:"That is the number in the link. Which four numbers are hidden in it?"}],hints:["Paste link 4 into the lens. It translates the number.","The line <code>Host</code> shows four numbers with dots.","It is <strong>10.20.4.20</strong>, our own web server. This one is harmless, but a customer cannot see that."],learnHtml:"An IPv4 address is a number with 32 bits. Usually we write it as four small numbers. But programs also accept it as one large number, and people read over it.",answer:{v:"10.20.4.20"},titleHtml:"Link 4 has a number instead of a name. Which address is it?"},{id:"puny",title:"Link 5 looks perfect, but one letter is not what it seems. Which name does DNS see?",detail:"It begins with xn--",type:"answer_submitted",prompt:"Name",accept:["/^xn--hrbourline-[a-z0-9]+\\.lab$/","xn--hrbourline-zqi.lab"],see:{t:"Who owns this address?",id:"s-who-owns-this-address"},near:[{k:"ans",v:"harbourline.lab",html:"That is what your eyes read. Copy the link out of the file and paste it into the lens."}],hints:["Paste link 5 from the file, do not type it. If you type it, you use the normal letter.","The lens shows a warning with the real name, and the line <code>Host</code>.","It is <strong>xn--hrbourline-zqi.lab</strong>, and this domain does not belong to us."],learnHtml:"Many alphabets have letters that look alike. The Cyrillic letter а and the Latin letter a look the same, but for a computer they are different. DNS knows only simple letters, so the real name is written in <strong>Punycode</strong>.",answer:{v:"xn--hrbourline-zqi.lab"},titleHtml:"Link 5 looks perfect, but one letter is not what it seems. Which name does DNS see?",detailHtml:"It begins with xn--"},{id:"search",title:"Use `curl` to search for `crane & gate 7`: the server `echo.harbourline.lab/search` must receive all of it in `q`",type:"simulated_state",condition:"sentLike(/^curl GET https?:\\/\\/echo\\.harbourline\\.lab\\/search\\?q=crane(%20|\\+)%26(%20|\\+)gate(%20|\\+)7 200/)",see:{t:"Percent encoding",id:"s-percent-encoding"},near:[{k:"if",cond:"sentLike(/^curl GET \\S+\\/search\\?q=crane 200/)",html:"Only &quot;crane&quot; arrived. The &amp; cut your text. Use <code>--data-urlencode</code>, and single quotes."},{k:"if",cond:"sentLike(/^curl POST \\S+\\/search/)",html:"That was a POST, with the data in the body. Add <code>-G</code>, so that it goes into the address."},{k:"prog",name:"curl"}],hints:["Write the value in single quotes: <code>&#39;q=crane &amp; gate 7&#39;</code>.","<code>curl -G --data-urlencode &#39;NAME=VALUE&#39; ADDRESS</code>. Look in the answer at <code>query</code>: is everything there?","<code>curl -G --data-urlencode &#39;q=crane &amp; gate 7&#39; https://echo.harbourline.lab/search</code>"],learnHtml:"<code>curl</code> does not clean up an address for you. A space is an error, and &amp; belongs to the shell. The clean way: let curl encode the value with <code>--data-urlencode</code>, and put it into the address with <code>-G</code>.",answer:{cmds:["curl -G --data-urlencode 'q=crane & gate 7' https://echo.harbourline.lab/search"]},titleHtml:"Use <code>curl</code> to search for <code>crane &amp; gate 7</code>: the server <code>echo.harbourline.lab/search</code> must receive all of it in <code>q</code>"},{id:"dots",title:"Send a path with dots to the server without curl cleaning it: `/echo/a/../b`",type:"simulated_state",condition:"sentLike(/^curl GET https?:\\/\\/echo\\.harbourline\\.lab\\/echo\\/a\\/\\.\\.\\/b 200/)",see:{t:"Relative links",id:"s-relative-links"},near:[{k:"if",cond:"sentLike(/^curl GET \\S+\\/echo\\/b 200/)",html:"curl cleaned the path, so <code>/echo/b</code> arrived. Add <code>--path-as-is</code>."},{k:"prog",name:"curl"}],hints:["Try it without an option first, and read <code>path</code> in the answer. The dots are gone.","curl has the option <code>--path-as-is</code>.","<code>curl --path-as-is https://echo.harbourline.lab/echo/a/../b</code>"],learnHtml:"Browsers and curl remove dots from a path before they send it. A tester wants to know what the <strong>server</strong> does with them, so the client must not help. The echo server shows you the path that arrived.",answer:{cmds:["curl --path-as-is https://echo.harbourline.lab/echo/a/../b"]},titleHtml:"Send a path with dots to the server without curl cleaning it: <code>/echo/a/../b</code>"}],flags:[],quiz:[{id:"q1",prompt:"In `https://a.example:8443/x?y=1#z`, what is `y=1`?",options:["The query","The fragment","The path","The port"],correct:0,explanation:"The query begins after the question mark and ends at the #. It holds extra values, usually as name=value.",promptHtml:"In <code>https://a.example:8443/x?y=1#z</code>, what is <code>y=1</code>?",optionsHtml:["The query","The fragment","The path","The port"],explHtml:"The query begins after the question mark and ends at the #. It holds extra values, usually as name=value."},{id:"q2",prompt:"Why must `&` be written as `%26` inside a value?",options:["HTTP forbids this character everywhere in an address","It separates two values, so the server would cut the text there","The character needs two bytes in UTF-8","Some old browsers cannot show this character"],correct:1,explanation:"A character with a job must be encoded when it is only text. The same is true for =, ?, #, / and %.",promptHtml:"Why must <code>&amp;</code> be written as <code>%26</code> inside a value?",optionsHtml:["HTTP forbids this character everywhere in an address","It separates two values, so the server would cut the text there","The character needs two bytes in UTF-8","Some old browsers cannot show this character"],explHtml:"A character with a job must be encoded when it is only text. The same is true for =, ?, #, / and %."},{id:"q3",prompt:"Which of these addresses belongs to the owner of `harbourline.lab`?",options:["https://login-harbourline.example/","https://login.harbourline.lab/","https://harbourline.lab.login.example/","https://harbourline.lab@login.example/"],correct:1,explanation:"Read the host from the right. Only what stands directly in front of the first slash counts, and there the last two parts decide.",promptHtml:"Which of these addresses belongs to the owner of <code>harbourline.lab</code>?",optionsHtml:['<a href="https://login-harbourline.example/" target="_blank" rel="noopener noreferrer">https://login-harbourline.example/</a>','<a href="https://login.harbourline.lab/" target="_blank" rel="noopener noreferrer">https://login.harbourline.lab/</a>','<a href="https://harbourline.lab.login.example/" target="_blank" rel="noopener noreferrer">https://harbourline.lab.login.example/</a>','<a href="https://harbourline.lab@login.example/" target="_blank" rel="noopener noreferrer">https://harbourline.lab@login.example/</a>'],explHtml:"Read the host from the right. Only what stands directly in front of the first slash counts, and there the last two parts decide."},{id:"q4",prompt:"What does `+` mean in the query `q=red+rope`?",options:["A plus sign, because it needs no code","That both words must be found","That the second word is optional","A space"],correct:3,explanation:"In the form encoding, a space becomes +. A real plus sign must be written as %2B. In the path, + is only a plus sign.",promptHtml:"What does <code>+</code> mean in the query <code>q=red+rope</code>?",optionsHtml:["A plus sign, because it needs no code","That both words must be found","That the second word is optional","A space"],explHtml:"In the form encoding, a space becomes +. A real plus sign must be written as %2B. In the path, + is only a plus sign."},{id:"q5",prompt:"Is an encoded text protected against curious people?",options:["Only if it is encoded twice","Only with https","No, everybody can decode it","Yes, it is encrypted"],correct:2,explanation:"Encoding only changes the way of writing, so that every program can read it. It needs no key. Encryption needs one.",promptHtml:"Is an encoded text protected against curious people?",optionsHtml:["Only if it is encoded twice","Only with https","No, everybody can decode it","Yes, it is encrypted"],explHtml:"Encoding only changes the way of writing, so that every program can read it. It needs no key. Encryption needs one."}],groups:[{title:"Seven parts",checks:["frag","port"]},{title:"Encoding",checks:["query","enc","utf","twice"]},{title:"Follow a link",checks:["rel"]},{title:"Who is behind it?",checks:["at","owner","num","puny"]},{title:"Send it yourself",checks:["search","dots"]}],walk:`<ol>
<li>Look at the coloured address in the lens. The last part begins with #.</li>
<li>Type the http address and read the line <code>Port</code>.</li>
<li><code>cat links.txt</code>, then paste link 1 into the lens.</li>
<li>Tab <code>Encode</code>, <code>Percent (one value)</code>: type the text on the left.</li>
<li>Type <code>caf%C3%A9</code> on the right side of the same tab.</li>
<li>Decode the end of link 6, and decode the result again.</li>
<li>Tab <code>Follow a link</code>: enter the page and the link.</li>
<li>Paste link 2 and read the line <code>Host</code>.</li>
<li>Paste link 3 and read who owns it.</li>
<li>Paste link 4: the lens translates the number.</li>
<li>Paste link 5 and read the line <code>Host</code>.</li>
<li><code>curl -G --data-urlencode &#39;q=crane &amp; gate 7&#39; https://echo.harbourline.lab/search</code></li>
<li><code>curl --path-as-is https://echo.harbourline.lab/echo/a/../b</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The seven parts of a URL, and which of them the server receives</li>
<li><strong>Percent encoding</strong>: what <code>%20</code> and <code>%C3%A9</code> mean</li>
<li>How a browser completes a short link</li>
<li>Five tricks that make a foreign address look like yours</li>
</ul>
<h2 id="s-the-parts">The parts</h2>
<p><strong>URL</strong> means Uniform Resource Locator. It is the address of one thing on the web.</p>
<pre><code>https://mary@shop.harbourline.lab:443/products/3?colour=blue&amp;size=large#reviews
\\___/   \\__/ \\___________________/ \\_/\\_________/ \\____________________/ \\_____/
scheme  user         host          port   path            query          fragment
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>What it says</th>
<th>Goes to the server?</th>
</tr>
</thead>
<tbody><tr>
<td>Scheme</td>
<td>How to talk: <code>http</code> or <code>https</code></td>
<td>no, it decides about the connection</td>
</tr>
<tr>
<td>User info</td>
<td>A name, and maybe a password</td>
<td>only as a header, browsers mostly drop it</td>
</tr>
<tr>
<td>Host</td>
<td>Which server</td>
<td>yes, in the header <code>Host</code></td>
</tr>
<tr>
<td>Port</td>
<td>Which door of the server. Without a number: 80 for http, 443 for https</td>
<td>with the host, if it is unusual</td>
</tr>
<tr>
<td>Path</td>
<td>What you want there</td>
<td>yes</td>
</tr>
<tr>
<td>Query</td>
<td>Extra values, <code>name=value</code>, separated by <code>&amp;</code></td>
<td>yes</td>
</tr>
<tr>
<td>Fragment</td>
<td>A place inside the page</td>
<td><strong>never</strong></td>
</tr>
</tbody></table></div>
<p>The server receives only this:</p>
<pre><code>GET /products/3?colour=blue&amp;size=large HTTP/1.1
Host: shop.harbourline.lab
</code></pre>
<p>Upper and lower case: scheme and host do not care, the path and the query do. <code>/Cart</code> and <code>/cart</code> can be two different pages.</p>
<h2 id="s-percent-encoding">Percent encoding</h2>
<p>A URL may contain only some characters: letters, digits and <code>- . _ ~</code>, and the characters that have a job, such as <code>/ ? # &amp; =</code>. Everything else is <strong>encoded</strong>. One byte becomes a percent sign and two hexadecimal digits.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Character</th>
<th>Encoded</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>space</td>
<td><code>%20</code>, in a form also <code>+</code></td>
<td>a space would end the address</td>
</tr>
<tr>
<td><code>&amp;</code></td>
<td><code>%26</code></td>
<td>it would begin the next value</td>
</tr>
<tr>
<td><code>=</code></td>
<td><code>%3D</code></td>
<td>it would end the name</td>
</tr>
<tr>
<td><code>?</code></td>
<td><code>%3F</code></td>
<td>it would begin the query</td>
</tr>
<tr>
<td><code>#</code></td>
<td><code>%23</code></td>
<td>it would begin the fragment</td>
</tr>
<tr>
<td><code>/</code></td>
<td><code>%2F</code></td>
<td>it would begin a new part of the path</td>
</tr>
<tr>
<td><code>%</code></td>
<td><code>%25</code></td>
<td>it is the sign of the encoding itself</td>
</tr>
<tr>
<td><code>+</code></td>
<td><code>%2B</code></td>
<td>it would be read as a space</td>
</tr>
</tbody></table></div>
<p>The rule in one sentence: <strong>a character that has a job must be encoded when it is only text.</strong></p>
<p>Letters outside English are first turned into bytes with UTF-8, and then each byte is encoded. The letter ü has the two bytes C3 BC, so it is written <code>%C3%BC</code>.</p>
<p>If you encode twice, <code>%20</code> becomes <code>%2520</code>, because the percent sign itself turns into <code>%25</code>. When you see <code>%25</code> followed by two digits, somebody encoded twice. Decode twice. Attackers do this on purpose, hoping that a filter decodes only once.</p>
<p>Let tools do the work:</p>
<pre><code>curl -G --data-urlencode &#39;q=rope &amp; hook&#39; https://shop.harbourline.lab/search
</code></pre>
<p><code>--data-urlencode</code> encodes the value, and <code>-G</code> puts it into the address. Always use single quotes in the shell: without them, the shell takes the <code>&amp;</code> for itself.</p>
<p>Encoding is <strong>not</strong> encryption. Everybody can turn it back. The same is true for <strong>Base64</strong>, another way of writing bytes with letters, which you will meet in many headers.</p>
<h2 id="s-relative-links">Relative links</h2>
<p>Pages often contain short links. The browser completes them with the address of the page. For the page <code>https://a.example/shop/rope/20m.html</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Link in the page</th>
<th>Leads to</th>
<th>Rule</th>
</tr>
</thead>
<tbody><tr>
<td><code>30m.html</code></td>
<td><code>/shop/rope/30m.html</code></td>
<td>the same folder</td>
</tr>
<tr>
<td><code>../mug.html</code></td>
<td><code>/shop/mug.html</code></td>
<td>one folder up</td>
</tr>
<tr>
<td><code>/cart</code></td>
<td><code>/cart</code></td>
<td>from the start of the site</td>
</tr>
<tr>
<td><code>?page=2</code></td>
<td><code>/shop/rope/20m.html?page=2</code></td>
<td>the same page, another query</td>
</tr>
<tr>
<td><code>#top</code></td>
<td>the same page</td>
<td>nothing is sent</td>
</tr>
<tr>
<td><code>//b.example/x</code></td>
<td><code>https://b.example/x</code></td>
<td>another host, the same scheme</td>
</tr>
</tbody></table></div>
<p>The browser also <strong>cleans</strong> the path. From <code>/a/../b</code> it makes <code>/b</code> before it sends anything, and <code>curl</code> does the same. If you test how a server treats dots, use <code>curl --path-as-is</code>. The danger behind it is called <strong>path traversal</strong>: a badly written server follows <code>../../</code> out of the folder of the website.</p>
<h2 id="s-who-owns-this-address">Who owns this address?</h2>
<p>Only the host decides where you land. Read it <strong>from the right</strong>: the last part is the ending, such as <code>.example</code>. The part before it was bought by somebody. That person owns everything to the left of it.</p>
<pre><code>shop.harbourline.lab.parcel-check.example
\\__________________/ \\__________________/
   free invention         the owner
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Trick</th>
<th>Example</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td>A name before the @</td>
<td><code>https://bank.example@evil.example/</code></td>
<td>everything before @ is only a user name</td>
</tr>
<tr>
<td>A foreign ending</td>
<td><code>https://bank.example.evil.example/</code></td>
<td>the owner is evil.example</td>
</tr>
<tr>
<td>A number</td>
<td><code>http://3405803876/</code></td>
<td>an IP address written as one number</td>
</tr>
<tr>
<td>Letters that look the same</td>
<td><code>https://bаnk.example/</code> with a Cyrillic а</td>
<td>in reality <code>xn--bnk-6cd.example</code></td>
</tr>
<tr>
<td>A long path</td>
<td><code>https://evil.example/bank.example/login</code></td>
<td>the known name stands after the first slash</td>
</tr>
</tbody></table></div>
<p>Names with other letters are translated into <strong>Punycode</strong> for DNS. They begin with <code>xn--</code>. Browsers show the Punycode when the mix of letters is suspicious. If you see <code>xn--</code> where you expected an English name, stop.</p>
<p>A <strong>secret in the query</strong> is always a mistake. Addresses are written into logs, into the history, and into the <code>Referer</code> header of the next page.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc3986" target="_blank" rel="noopener noreferrer">RFC 3986, URI: Generic Syntax</a></li>
<li><a href="https://url.spec.whatwg.org/" target="_blank" rel="noopener noreferrer">URL Standard, WHATWG</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL" target="_blank" rel="noopener noreferrer">What is a URL?, MDN</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"slashslash",title:"Sorry about the slashes",story:"Tim Berners-Lee invented the URL. In 2009 a reporter asked what he would change. He said: the two slashes after http: are not needed at all. He had copied the idea from another system. Think of all the paper, trees and typing that they cost.",clue:"Leave out both slashes in the URL Lens, and see that the browser understands you: `https:shop.harbourline.lab`.",when:"lens.url ~ /^https?:[a-z]+\\.harbourline/",link:["He admits it","https://www.w3.org/People/Berners-Lee/FAQ.html"],clueHtml:"Leave out both slashes in the URL Lens, and see that the browser understands you: <code>https:shop.harbourline.lab</code>."},{id:"llanfair",title:"The longest name",story:"A part of a host name may have 63 characters. A village in Wales uses 58 of them: Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch. A tailor made up the name in the 1860s, so that the station would have the longest sign in Britain. It fits into DNS.",clue:"Look up the village with `dig`. Its name begins with `llanfairpwll`.",when:"tried(/llanfairpwll/i)",link:["How to say it","https://en.wikipedia.org/wiki/Llanfairpwllgwyngyll"],clueHtml:"Look up the village with <code>dig</code>. Its name begins with <code>llanfairpwll</code>."},{id:"poo",title:"Emoji in an address",story:"Domains can contain emoji. They are turned into Punycode as well. The first three were bought in 2001. Ten years later, a software company made them famous with a pile of poo and the ending .la. Most endings forbid emoji, because many of them look alike.",clue:"Put a small picture character, for example a snowman or a star, into the host name in the URL Lens.",when:"lens.host ~ /^xn--(?!hrbourline)/",link:["Emoji domains","https://en.wikipedia.org/wiki/Emoji_domain"],clueHtml:"Put a small picture character, for example a snowman or a star, into the host name in the URL Lens."}]},{schema_version:1,id:"03-the-request",title:"The request, letter by letter",summary:"A request is only a few lines of text. Write it by hand, break it on purpose, and learn why a server needs every single part.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["http","request","host header","content-length","raw"],objectives:["Write a correct HTTP/1.1 request without a browser","Say what the request line and the headers do","Explain why one address can hold many sites","Understand how a server finds the end of a message"],standards:{rfc:["RFC 9112","RFC 9110"],cwe:["CWE-444"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["bench","terminal","tide","files","guide"],open:["bench"],banner:!1,notify:{title:"From Martin: my program gets errors",body:"I wrote a small program that asks our web server for a page. The server only says 400. I think I do not understand what a request must look like. Can you find out how strict the server is?",icon:"bench"},web:{sites:["shop","www","echo"],bench:{host:"shop.harbourline.lab",port:443}}},checks:[{id:"send",title:"Send the request that is already in the HTTP Workbench",type:"simulated_state",condition:"sentLike(/^workbench GET .* 200/)",see:{t:"Your tools",id:"s-your-tools"},near:[{k:"if",cond:"bench.status >= 400",html:"The server refused it. Choose <code>GET, a page</code> from the templates and send that."}],hints:["Read the four lines on the left. The last line is empty, and it has to be.","Press the button <code>Send</code>, or Ctrl+Enter."],learnHtml:"The Workbench shows a request as it really is: a few lines of text. No browser stands in between. On the left you write, on the right you see the answer. Begin with the request that is already there.",answer:{steps:["Press the button <code>Send</code>, or Ctrl+Enter."]},titleHtml:"Send the request that is already in the HTTP Workbench"},{id:"lang",title:"Read the first line of the answer. Which version of HTTP does the server speak here?",type:"answer_submitted",prompt:"Version",accept:["1.1","HTTP/1.1"],see:{t:"The shape of a request",id:"s-the-shape-of-a-request"},near:[{k:"ans",v:"200",html:"That is the status, the number for &quot;it worked&quot;. The version stands before it."},{k:"ans",v:"2",html:"The browser speaks HTTP/2 with this server. But look at what the Workbench got."}],hints:["Look at the very first word on the right side.","It stands before the number 200.","The server says <strong>HTTP/1.1</strong>. The Workbench asks for this version, because it is readable text."],learnHtml:"The answer has the same shape as the request: one special line, then headers, an empty line, and the body. The first line tells you the version of HTTP and how it went.",answer:{v:"HTTP/1.1"},titleHtml:"Read the first line of the answer. Which version of HTTP does the server speak here?"},{id:"path",title:"Ask for another page: change the request so that you get the list of products",detail:"`/products`",type:"simulated_state",condition:"sentLike(/^workbench GET \\S+\\/products(\\?\\S*)? 200/)",see:{t:"The request line",id:"s-the-request-line"},near:[{k:"if",cond:"bench.status == 404",html:"404 means that this address does not exist. Is it spelled <code>/products</code>?"},{k:"if",cond:"bench.status == 400",html:"400 means that the request is broken. Is there exactly one space between the three parts?"}],hints:["Only the first line has to change.","Put <code>products</code> after the slash. Leave one space before HTTP/1.1.","<code>GET /products HTTP/1.1</code>, and the rest stays the same. Then <code>Send</code>."],learnHtml:"The address in the first line says what you want. It begins with a slash, and it does not contain the name of the server. Change it, and you get another page.",answer:{steps:["<code>GET /products HTTP/1.1</code>, and the rest stays the same.","Then <code>Send</code>."]},titleHtml:"Ask for another page: change the request so that you get the list of products",detailHtml:"<code>/products</code>"},{id:"nohost",title:"Delete the line `Host` and send it. How does the server answer?",type:"answer_submitted",prompt:"The number",accept:["400","400 Bad Request"],see:{t:"The Host header",id:"s-the-host-header"},near:[{k:"ans",v:"200",html:"Is the line with <code>Host</code> really gone? An empty line in its place would end the headers."}],hints:["Delete the whole line that begins with <code>Host:</code>. Do not leave an empty line there.","Send it, and read the number in the first line of the answer.","The server answers <strong>400</strong> Bad Request, and says that the Host header is missing."],learnHtml:"Martin forgot this line in his program. HTTP/1.1 requires it, because one address can hold many sites. See what the server says about a request without a host.",answer:{v:"400"},titleHtml:"Delete the line <code>Host</code> and send it. How does the server answer?"},{id:"vhost",title:"Stay connected to `shop.harbourline.lab`, but write `Host: www.harbourline.lab`. What is the title of the page that you get?",type:"answer_submitted",prompt:"Text between <title> and </title>",accept:["Harbourline Logistics"],see:{t:"The Host header",id:"s-the-host-header"},near:[{k:"ans",v:"Everything for the harbour | Quayside",html:"That is still the shop. Change the line <code>Host:</code> in the request."}],hints:["The server in the bar above stays <code>shop.harbourline.lab</code>. Only the line in the request changes.","Write <code>Host: www.harbourline.lab</code> and send <code>GET /</code>. Look for <code>&lt;title&gt;</code> in the body.","The title is <strong>Harbourline Logistics</strong>. It is another site, behind the same address."],learnHtml:"The connection goes to the machine. The header <code>Host</code> chooses the website on it. Two sites of Harbourline live on the same machine, so you can ask one of them through the door of the other.",answer:{v:"Harbourline Logistics"},titleHtml:"Stay connected to <code>shop.harbourline.lab</code>, but write <code>Host: www.harbourline.lab</code>. What is the title of the page that you get?"},{id:"space",title:"Martin asks for `/search?q=wool cap`, with a space, and gets an error. Send the corrected request",type:"simulated_state",condition:"sentLike(/^workbench GET \\S+\\/search\\?q=wool(%20|\\+)cap 200/)",see:{t:"The request line",id:"s-the-request-line"},near:[{k:"if",cond:"bench.status == 400",html:"There it is, the error of Martin. Replace the space with <code>%20</code>."}],hints:["Send <code>GET /search?q=wool cap HTTP/1.1</code> first, and read what the server says.","A space is written <code>%20</code>.","<code>GET /search?q=wool%20cap HTTP/1.1</code>, with <code>Host: shop.harbourline.lab</code>."],learnHtml:"A server cuts the first line at the spaces. &quot;wool cap&quot; makes four parts out of three, and it cannot know what you mean. You learned in the last lab how to write a space in an address.",answer:{steps:["<code>GET /search?q=wool%20cap HTTP/1.1</code>, with <code>Host: shop.harbourline.lab</code>."]},titleHtml:"Martin asks for <code>/search?q=wool cap</code>, with a space, and gets an error. Send the corrected request"},{id:"colon",title:"One small space breaks everything: send a header with a space **before** the colon, such as `Accept : */*`",type:"simulated_state",condition:"rawLike(/\\n[\\w-]+ :[^\\n]*\\n[\\s\\S]*=>\\nHTTP\\/1\\.1 400/)",see:{t:"Mistakes and answers",id:"s-mistakes-and-answers"},near:[{k:"if",cond:"bench.status == 200",html:"It was accepted. The space belongs <strong>before</strong> the colon, not after it."}],hints:["Take a request that works, and add one space in a header line.","The space must stand between the name and the colon: <code>Accept : */*</code>.","Change the line to <code>Accept : */*</code> and send. The answer is 400."],learnHtml:"Good servers are strict. In old times, some programs ignored a space before the colon, and others did not. Attackers used the difference to smuggle requests past a filter. Today such a line is simply refused.",answer:{steps:["Change the line to <code>Accept : */*</code> and send.","The answer is 400."]},titleHtml:"One small space breaks everything: send a header with a space <strong>before</strong> the colon, such as <code>Accept : */*</code>"},{id:"two",title:"One connection, two requests: write a second complete request under the first one, and send both together",type:"simulated_state",condition:"bench.many >= 2",see:{t:"Where does the message end?",id:"s-where-does-the-message-end"},near:[{k:"if",cond:"bench.status == 400",html:"One of them is broken. Between the two requests there must be exactly one empty line."}],hints:["Copy the whole request. The empty line at its end belongs to it.","Paste the copy right under the empty line, so that <code>GET</code> stands at the beginning of a line.","<code>GET / HTTP/1.1</code>, <code>Host: shop.harbourline.lab</code>, empty line, then the same three lines again. The Workbench says &quot;2 answers on one connection&quot;."],learnHtml:"A connection is not finished after one answer. The browser uses it again and again. You can even write two requests one after the other without waiting. This is only possible because the server knows exactly where the first one ends.",answer:{steps:["<code>GET / HTTP/1.1</code>, <code>Host: shop.harbourline.lab</code>, empty line, then the same three lines again.","The Workbench says &quot;2 answers on one connection&quot;."]},titleHtml:"One connection, two requests: write a second complete request under the first one, and send both together"},{id:"long",title:"Send a `POST` to `/echo` on `echo.harbourline.lab`. Switch off `Correct the length`, and promise more bytes than you send. What does the server do?",detail:"The number of the answer",type:"answer_submitted",prompt:"Number",accept:["408","408 Request Timeout"],see:{t:"Where does the message end?",id:"s-where-does-the-message-end"},near:[{k:"ans",v:"400",html:"The request is readable, so it is no 400. Is the tick at <code>Correct the length</code> gone?"},{k:"ans",v:"200",html:"The length was right. Take the tick away and write a number that is too large."}],hints:["Choose the template <code>POST, a form</code>, set the server to <code>echo.harbourline.lab</code>, and take the tick away from <code>Correct the length</code>.","Write <code>Content-Length: 50</code>, although the body is much shorter. Then send.","After 60 seconds (the lab clock jumps) the server answers <strong>408</strong> Request Timeout."],learnHtml:"A body needs a length. The server believes you and waits. If you promise 50 bytes and send 9, it waits for the rest until it loses patience. Attackers use this to keep a server busy with very little effort.",answer:{v:"408"},titleHtml:"Send a <code>POST</code> to <code>/echo</code> on <code>echo.harbourline.lab</code>. Switch off <code>Correct the length</code>, and promise more bytes than you send. What does the server do?",detailHtml:"The number of the answer"},{id:"short",title:"Now promise too little: `Content-Length: 4`, with the body `name=Mary`. Which body arrives?",type:"answer_submitted",prompt:"The text in `body`",accept:["name"],see:{t:"Where does the message end?",id:"s-where-does-the-message-end"},near:[{k:"ans",v:"name=Mary",html:"That is all of it. The tick at <code>Correct the length</code> is still on."}],hints:["Write <code>Content-Length: 4</code> and the body <code>name=Mary</code>. The tick stays off.","The echo server shows in <code>body</code> what arrived. It has four letters.","Only <strong>name</strong> arrives. The rest, <code>=Mary</code>, is read as a new request, and it is broken."],learnHtml:"Now the opposite. The server reads exactly as many bytes as you promised, and not one more. What is left over stays in the line and looks like the beginning of the next request. Imagine that it belongs to another visitor.",answer:{v:"name"},titleHtml:"Now promise too little: <code>Content-Length: 4</code>, with the body <code>name=Mary</code>. Which body arrives?"},{id:"nc",title:"Speak HTTP without any help: send a complete request from the terminal with `nc` to `shop.harbourline.lab`, port 80",type:"simulated_state",condition:"sentLike(/^nc \\w+ http:\\/\\/(shop|www)\\.harbourline\\.lab\\S* 200/)",see:{t:"Your tools",id:"s-your-tools"},near:[{k:"cmd",re:"^nc .* 443",fl:"",html:"Port 443 expects TLS, and nc does not speak it. Use port 80."},{k:"cmd",re:"^echo",fl:"",html:"<code>echo</code> does not write <code>\\r\\n</code>. Use <code>printf</code>, with <code>\\r\\n</code> after every line."},{k:"if",cond:"sentLike(/^nc .* 400/)",html:"The server got it, but it is broken. Is <code>Host:</code> there, and are there two <code>\\r\\n</code> at the end?"},{k:"prog",name:"nc"}],hints:["You need: the request line, <code>Host</code>, <code>Connection: close</code>, and an empty line at the end.","Write <code>\\r\\n</code> after every line, and twice at the end. Pass the text with a pipe to <code>nc shop.harbourline.lab 80</code>.","<code>printf &#39;GET /products HTTP/1.1\\r\\nHost: shop.harbourline.lab\\r\\nConnection: close\\r\\n\\r\\n&#39; | nc shop.harbourline.lab 80</code>"],learnHtml:"<code>nc</code> opens a connection and passes on what you give it. No version, no headers, nothing is added. <code>printf</code> writes the line ends as <code>\\r\\n</code>. If this works, you have understood what a request is.",answer:{cmds:["printf 'GET /products HTTP/1.1\\r\\nHost: shop.harbourline.lab\\r\\nConnection: close\\r\\n\\r\\n' | nc shop.harbourline.lab 80"]},titleHtml:"Speak HTTP without any help: send a complete request from the terminal with <code>nc</code> to <code>shop.harbourline.lab</code>, port 80"},{id:"agent",title:"Let `curl -v` show its own request. How does curl introduce itself?",detail:"The value of `User-Agent`",type:"answer_submitted",prompt:"User-Agent",accept:["curl/8.5.0"],see:{t:"Your tools",id:"s-your-tools"},near:[{k:"ans",v:"curl",html:"Yes, but with its version. Read the whole value."}],hints:["<code>-v</code> means verbose, so it talks a lot. <code>-o /dev/null</code> throws the page away.","<code>curl -v https://shop.harbourline.lab/ -o /dev/null</code>. Look for a line with <code>user-agent</code>.","It says <strong>curl/8.5.0</strong>. Anybody can change this name, so do not trust it."],learnHtml:"Most programs introduce themselves with the header <code>User-Agent</code>. With <code>-v</code>, curl shows its request in the lines that begin with <code>&gt;</code>. Servers write this name into their logs, and you will look for it there later in this module.",answer:{v:"curl/8.5.0"},titleHtml:"Let <code>curl -v</code> show its own request. How does curl introduce itself?",detailHtml:"The value of <code>User-Agent</code>"}],flags:[],quiz:[{id:"q1",prompt:"What are the three parts of the request line?",options:["Name, password and address","Method, address, version","Host, port, path","Status, reason, date"],correct:1,explanation:"For example `GET /products HTTP/1.1`. There is exactly one space between the parts.",promptHtml:"What are the three parts of the request line?",optionsHtml:["Name, password and address","Method, address, version","Host, port, path","Status, reason, date"],explHtml:"For example <code>GET /products HTTP/1.1</code>. There is exactly one space between the parts."},{id:"q2",prompt:"Which header must every HTTP/1.1 request have?",options:["User-Agent","Accept","Host","Cookie"],correct:2,explanation:"One address can hold many sites. Without Host, the server cannot know which one you want. In HTTP/1.0 it was not required.",promptHtml:"Which header must every HTTP/1.1 request have?",optionsHtml:["User-Agent","Accept","Host","Cookie"],explHtml:"One address can hold many sites. Without Host, the server cannot know which one you want. In HTTP/1.0 it was not required."},{id:"q3",prompt:"How does the server know that the headers are finished?",options:["By a line with the word END","By an empty line","By the header Connection","After ten lines"],correct:1,explanation:"The empty line is the most important line of all. If it is missing, the server goes on waiting.",promptHtml:"How does the server know that the headers are finished?",optionsHtml:["By a line with the word END","By an empty line","By the header Connection","After ten lines"],explHtml:"The empty line is the most important line of all. If it is missing, the server goes on waiting."},{id:"q4",prompt:"How does the server know where the body ends?",options:["By Content-Length or the last chunk","By the header Content-Type of the request","By the next empty line","It waits for a pause"],correct:0,explanation:"Either the length is known before, or the body comes in chunks, and a chunk of the size 0 is the end.",promptHtml:"How does the server know where the body ends?",optionsHtml:["By Content-Length or the last chunk","By the header Content-Type of the request","By the next empty line","It waits for a pause"],explHtml:"Either the length is known before, or the body comes in chunks, and a chunk of the size 0 is the end."},{id:"q5",prompt:"Two servers read the length of the same request differently. Why is this dangerous?",options:["One request can hide a second one in its body, for another visitor","The answer is sent twice and costs double","The connection becomes slower for everybody","The page is shown with the wrong characters"],correct:0,explanation:"This is called request smuggling. That is why a good server refuses every request with two different lengths.",promptHtml:"Two servers read the length of the same request differently. Why is this dangerous?",optionsHtml:["One request can hide a second one in its body, for another visitor","The answer is sent twice and costs double","The connection becomes slower for everybody","The page is shown with the wrong characters"],explHtml:"This is called request smuggling. That is why a good server refuses every request with two different lengths."}],groups:[{title:"Write a request",checks:["send","lang","path"]},{title:"Break it",checks:["nohost","vhost","space","colon"]},{title:"Where does it end?",checks:["two","long","short"]},{title:"Without any help",checks:["nc","agent"]}],walk:`<ol>
<li>Press <code>Send</code> in the Workbench.</li>
<li>Read the first line on the right.</li>
<li>Change <code>GET /</code> into <code>GET /products</code>.</li>
<li>Delete the line <code>Host: ...</code> and send.</li>
<li>Write <code>Host: www.harbourline.lab</code>, but leave the server in the bar as it is.</li>
<li>Write <code>/search?q=wool%20cap</code>.</li>
<li>Write <code>Accept : */*</code> with a space before the colon.</li>
<li>Copy the request, and put the copy under the empty line of the first.</li>
<li>Server <code>echo.harbourline.lab</code>, method POST, tick off, <code>Content-Length: 50</code>.</li>
<li>The same with <code>Content-Length: 4</code>.</li>
<li>Use <code>printf</code> and <code>nc</code>, as shown above.</li>
<li><code>curl -v https://shop.harbourline.lab/ -o /dev/null</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The four parts of a request, and what each of them does</li>
<li>Why one IP address can hold thousands of websites</li>
<li>How the server finds the end of the headers and the end of the body</li>
<li>Which mistakes a server refuses, and why this strictness protects you</li>
</ul>
<h2 id="s-the-shape-of-a-request">The shape of a request</h2>
<p>An HTTP/1.1 request is text. You can write it with a pencil.</p>
<pre><code>POST /echo?x=1 HTTP/1.1              &lt;- request line
Host: echo.harbourline.lab           &lt;- headers
Content-Type: application/x-www-form-urlencoded
Content-Length: 9
                                     &lt;- empty line
name=Mary                            &lt;- body
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Rules</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Request line</strong></td>
<td>Method, address and version, with exactly one space between them</td>
</tr>
<tr>
<td><strong>Headers</strong></td>
<td>One per line: name, colon, value. Upper and lower case do not matter in the name. No space before the colon</td>
</tr>
<tr>
<td><strong>Empty line</strong></td>
<td>Ends the headers. Always needed, even without a body</td>
</tr>
<tr>
<td><strong>Body</strong></td>
<td>Any bytes. Most requests have none</td>
</tr>
</tbody></table></div>
<p>Every line ends with two invisible characters: <strong>carriage return</strong> and <strong>line feed</strong>, written <code>\\r\\n</code>. They come from old typewriters: back to the left, then one line down. Many servers also accept <code>\\n</code> alone. The Workbench writes them for you, <code>printf</code> in the terminal needs them from you.</p>
<p>HTTP/2 and HTTP/3 pack the same information into another form, but the meaning stays the same. If you can read HTTP/1.1, you can read them all. The DevTools and curl show them almost in this form.</p>
<h2 id="s-the-request-line">The request line</h2>
<p><code>GET /products?group=deck HTTP/1.1</code></p>
<ul>
<li><strong>Method:</strong> what you want to do. <code>GET</code> means &quot;give me&quot;. The next lab is only about methods.</li>
<li><strong>Address:</strong> the path and the query. No scheme, no host, no fragment. A space is forbidden, because spaces separate the three parts. Write <code>%20</code>.</li>
<li><strong>Version:</strong> <code>HTTP/1.1</code>, or <code>HTTP/1.0</code> for very old programs.</li>
</ul>
<h2 id="s-the-host-header">The Host header</h2>
<p>One server often holds many websites, and all of them have the same IP address. This is called <strong>virtual hosting</strong>. The connection only leads to the machine. The header <code>Host</code> says which site you mean.</p>
<p>That is why HTTP/1.1 requires it. Without <code>Host</code>, the server answers <code>400 Bad Request</code>. If the name is unknown, most servers show their first site, whatever it is.</p>
<p>A tester uses this. If you know an address, you can ask for other names on the same machine:</p>
<pre><code>curl -H &#39;Host: www.harbourline.lab&#39; https://shop.harbourline.lab/
</code></pre>
<p>Remember: <code>Host</code> comes from the client, so anybody can write anything there. A program that builds links out of it can be tricked. For example, a password mail could then contain a link to the server of an attacker.</p>
<h2 id="s-where-does-the-message-end">Where does the message end?</h2>
<p>A TCP connection is an endless stream of bytes. Several requests can follow each other, so the server must know exactly where each of them ends.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>How</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>No body</td>
<td>The empty line is the end. Normal for GET</td>
</tr>
<tr>
<td><code>Content-Length: 9</code></td>
<td>Exactly 9 <strong>bytes</strong> follow. Not 9 letters: é has two bytes</td>
</tr>
<tr>
<td><code>Transfer-Encoding: chunked</code></td>
<td>The body comes in pieces, each with its size in front. The piece with size 0 is the end</td>
</tr>
</tbody></table></div>
<p>If the length is wrong, strange things happen:</p>
<ul>
<li><strong>Too large:</strong> the server waits for the missing bytes. After a while it gives up with <code>408 Request Timeout</code>, or it closes the connection.</li>
<li><strong>Too small:</strong> the server cuts the body. The rest stays in the line and is read as the beginning of the <strong>next</strong> request.</li>
</ul>
<p>The second case is the root of an attack called <strong>request smuggling</strong>. Two servers stand in a row, and they disagree about the end of a message. Then an attacker can hide a second request inside the first one. The protection is strictness: refuse a request with both <code>Content-Length</code> and <code>Transfer-Encoding</code>, with two different lengths, or with a space before a colon. In this lab you see that a good server does exactly this.</p>
<h2 id="s-mistakes-and-answers">Mistakes and answers</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Mistake</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>No <code>Host</code> in HTTP/1.1, or two of them</td>
<td>400 Bad Request</td>
</tr>
<tr>
<td>Space in the address</td>
<td>400 Bad Request</td>
</tr>
<tr>
<td>Space before the colon</td>
<td>400 Bad Request</td>
</tr>
<tr>
<td>Unknown method</td>
<td>501 Not Implemented</td>
</tr>
<tr>
<td>Address longer than the server allows, often 8 kB</td>
<td>414 URI Too Long</td>
</tr>
<tr>
<td>Headers larger than the server allows</td>
<td>431 Request Header Fields Too Large</td>
</tr>
<tr>
<td>Body shorter than promised</td>
<td>408, or the line is closed</td>
</tr>
</tbody></table></div>
<p>A tester reads error messages carefully. They tell which program reads the request first, and how strict it is.</p>
<h2 id="s-your-tools">Your tools</h2>
<p><strong>HTTP Workbench:</strong> the request on the left, the answer on the right. Nothing is hidden, and nothing is repaired, except the length, if you leave the tick on. Move the mouse over a part of the answer to read what it means. Every request stays in the history. Click one to change it, tick two to compare them.</p>
<p><strong>curl -v</strong> shows what curl sends (lines with <code>&gt;</code>) and what it gets (lines with <code>&lt;</code>).</p>
<p><strong>nc</strong>, or netcat, opens a plain connection. What you type goes to the server as it is:</p>
<pre><code>printf &#39;GET / HTTP/1.1\\r\\nHost: shop.harbourline.lab\\r\\nConnection: close\\r\\n\\r\\n&#39; | nc shop.harbourline.lab 80
</code></pre>
<p><code>Connection: close</code> asks the server to hang up after the answer. nc speaks no TLS, so use port 80. For port 443 there is <code>openssl s_client -connect host:443</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9112" target="_blank" rel="noopener noreferrer">RFC 9112, HTTP/1.1</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages" target="_blank" rel="noopener noreferrer">HTTP messages, MDN</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/444.html" target="_blank" rel="noopener noreferrer">HTTP request smuggling, CWE-444</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"http09",title:"One line was enough",story:"The very first version of HTTP had no headers, no status, not even a version number. You sent GET and an address, the server sent the page and hung up. That was all. Later people called it HTTP/0.9. It was from 1991, and it fits on one page of paper.",clue:"Ask like in 1991: a request line with only a method and an address, and nothing else.",when:"rawLike(/^GET \\S+\\n/)",link:["The original HTTP, as defined in 1991","https://www.w3.org/Protocols/HTTP/AsImplemented.html"],clueHtml:"Ask like in 1991: a request line with only a method and an address, and nothing else."},{id:"everybody",title:"Everybody is Mozilla",story:"Almost every browser says that it is Mozilla/5.0. In the 1990s, some sites sent good pages only to Netscape, whose secret name was Mozilla. So Internet Explorer lied and said Mozilla too. Then all the others copied the lie. Today nobody can stop.",clue:"Send a `User-Agent` that says it is `Mozilla`, by hand.",when:"handLike(/^(GET|HEAD|POST) [\\s\\S]*\\nuser-agent: Mozilla\\/[\\s\\S]*=>/i)",link:["The history of a lie","https://webaim.org/blog/user-agent-string-history/"],clueHtml:"Send a <code>User-Agent</code> that says it is <code>Mozilla</code>, by hand."},{id:"brew",title:"A protocol for coffee",story:"RFC 2324 of 1 April 1998 describes how to control a coffee pot over the web, with its own method BREW and the header Accept-Additions for milk and whisky. It was a joke, but a very exact one. An extension for tea followed in 2014.",clue:"Send a request with the method `BREW`.",when:"sentLike(/ BREW /)",link:["RFC 2324, HTCPCP/1.0","https://www.rfc-editor.org/rfc/rfc2324"],clueHtml:"Send a request with the method <code>BREW</code>."}]},{schema_version:1,id:"04-methods",title:"Methods, the verbs of the web",summary:"Shipments disappear at night, and nobody deleted them. Learn what GET, POST, PUT, PATCH and DELETE promise, and what happens when a server breaks the promise.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["http","methods","get","post","put","patch","delete","idempotent"],objectives:["Choose the right method for a job","Explain safe and idempotent","Create, change and delete data with curl","Say why a link must never delete anything"],standards:{rfc:["RFC 9110","RFC 5789"],cwe:["CWE-650"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["terminal","tide","bench","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Paige: shipments disappear",body:"Every night, one shipment vanishes from our list. Nobody was in the office. I put the log of the old list into your home folder: old-list.log. First learn how our shipping API works, then find out who it was.",icon:"terminal"},files:[{path:"/home/learner/old-list.log",age:0,content:`10.20.4.31 - - [17/Nov/2026:16:40:02 +0000] "GET /old/list HTTP/1.1" 200 1184 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.31 - - [17/Nov/2026:16:40:19 +0000] "GET /old/list HTTP/1.1" 200 1184 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.77 - - [18/Nov/2026:03:12:07 +0000] "GET /robots.txt HTTP/1.1" 404 153 "-" "HarbourSearch/2.0 (internal search; ops@harbourline.lab)"
10.20.4.77 - - [18/Nov/2026:03:12:08 +0000] "GET / HTTP/1.1" 200 92 "-" "HarbourSearch/2.0 (internal search; ops@harbourline.lab)"
10.20.4.77 - - [18/Nov/2026:03:12:08 +0000] "GET /old/list HTTP/1.1" 200 1184 "-" "HarbourSearch/2.0 (internal search; ops@harbourline.lab)"
10.20.4.77 - - [18/Nov/2026:03:12:09 +0000] "GET /old/delete?id=HL-4400 HTTP/1.1" 200 16 "https://api.harbourline.lab/old/list" "HarbourSearch/2.0 (internal search; ops@harbourline.lab)"
10.20.4.31 - - [18/Nov/2026:08:55:31 +0000] "GET /old/list HTTP/1.1" 200 1121 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
`}],web:{sites:[{use:"api",legacy:!0},"shop","echo"],bench:{host:"api.harbourline.lab",port:443}}},checks:[{id:"list",title:"Ask the API for all shipments: `https://api.harbourline.lab/v2/shipments`. How many are there?",type:"answer_submitted",prompt:"Number",accept:["8","eight"],see:{t:"One address, many verbs",id:"s-one-address-many-verbs"},near:[{k:"ans",v:"9",html:"Did you count the line of the prompt? Let <code>grep -c &#39;&quot;id&quot;&#39;</code> count."},{k:"prog",name:"curl"}],hints:["<code>curl</code> and the address are enough.","Count the lines with <code>&quot;id&quot;</code>. A pipe to <code>grep -c</code> does it for you.","<code>curl -s https://api.harbourline.lab/v2/shipments | grep -c &#39;&quot;id&quot;&#39;</code> gives <strong>8</strong>."],learnHtml:"This address is not for people, it is for programs. It answers with JSON, a text format for data. <code>GET</code> is what curl sends when you say nothing else. Each shipment has an <code>id</code>, so you can count them.",answer:{v:"8"},titleHtml:"Ask the API for all shipments: <code>https://api.harbourline.lab/v2/shipments</code>. How many are there?"},{id:"head",title:"Ask the same question with `HEAD`, so that only the headers come. Which header gives the number of shipments?",type:"answer_submitted",prompt:"Header",accept:["x-total-count","x-total-count: 8"],see:{t:"Reading: GET, HEAD, OPTIONS",id:"s-reading-get-head-options"},near:[{k:"ans",v:"content-length",html:"That is the size of the body in bytes, not the number of shipments."},{k:"cmd",re:"curl .*-X HEAD",fl:"",html:"With <code>-X HEAD</code>, curl waits for a body that never comes. Use <code>-I</code>."}],hints:["The option is a capital <code>-I</code>.","<code>curl -I https://api.harbourline.lab/v2/shipments</code>. Look for a line with the number 8.","It is the header <strong>x-total-count</strong>."],learnHtml:"<code>HEAD</code> gives the headers that GET would give, without the body. It is quick, also for a file of many gigabytes. Here a header even tells the total number. Its name begins with X, as many invented headers do.",answer:{v:"x-total-count"},titleHtml:"Ask the same question with <code>HEAD</code>, so that only the headers come. Which header gives the number of shipments?"},{id:"options",title:"Ask the server which methods it allows for the one shipment `/v2/shipments/HL-4403`",type:"simulated_state",condition:"sentLike(/ OPTIONS \\S+\\/v2\\/shipments\\/HL-\\d+ 204/)",see:{t:"Reading: GET, HEAD, OPTIONS",id:"s-reading-get-head-options"},near:[{k:"cmd",re:"curl .*OPTIONS .*shipments\\/?$",fl:"",html:"That is the list. The task asks for one shipment, so add <code>/HL-4403</code>."},{k:"prog",name:"curl"}],hints:["The method is called <code>OPTIONS</code>. For a method of your choice, curl has <code>-X</code>.","You also want to see the headers, so add <code>-i</code>.","<code>curl -i -X OPTIONS https://api.harbourline.lab/v2/shipments/HL-4403</code>"],learnHtml:"Before you use an address, you can ask what it understands. The answer is the header <code>Allow</code>. Testers do this early, because a forgotten method is a good place for a mistake.",answer:{cmds:["curl -i -X OPTIONS https://api.harbourline.lab/v2/shipments/HL-4403"]},titleHtml:"Ask the server which methods it allows for the one shipment <code>/v2/shipments/HL-4403</code>"},{id:"notall",title:"Try to delete the whole list. Which status do you get?",type:"answer_submitted",prompt:"Number",accept:["405","405 Method Not Allowed","http/2 405"],see:{t:"Reading: GET, HEAD, OPTIONS",id:"s-reading-get-head-options"},near:[{k:"ans",v:"404",html:"The address exists. It is the method that the server does not accept here."}],hints:["Use <code>-X DELETE</code> with the address of the list, without a number at the end.","Add <code>-i</code> and read the first line.","The status is <strong>405</strong> Method Not Allowed. The header <code>allow</code> names the methods that work."],learnHtml:"What if somebody sends DELETE to the whole list? A good server says no, and it says why. Do not be afraid here: this is a lab, and you can reset it.",answer:{v:"405"},titleHtml:"Try to delete the whole list. Which status do you get?"},{id:"post",title:"Book a new shipment with `POST`: from `Leith` to `Hull`, 40 kg",detail:"The fields are `from`, `to` and `kg`. `kg` is a number",type:"simulated_state",condition:'rawLike(/^POST \\S*\\/v2\\/shipments [\\s\\S]*=>\\nHTTP\\/\\S+ 201[\\s\\S]*"from": "Leith",\\s+"to": "Hull",[\\s\\S]*"kg": 40\\b/)',see:{t:"Creating: POST",id:"s-creating-post"},near:[{k:"if",cond:'rawLike(/"kg"',html:"?&quot;40&quot;[\\s\\S]<em>=&gt;[\\s\\S]</em> 422/): <code>&quot;40&quot;</code> is a text. A number has no quotes: <code>&quot;kg&quot;: 40</code>."},{k:"if",cond:"sentLike(/ POST \\S+shipments 415/)",html:"With <code>-d</code>, curl says that it sends a form. Use <code>--json</code>, or add <code>-H &#39;Content-Type: application/json&#39;</code>."},{k:"if",cond:"sentLike(/ POST \\S+shipments 400/)",html:"The server cannot read this JSON. Names and texts need double quotes, and the whole thing single quotes."},{k:"prog",name:"curl"}],hints:["<code>--json</code> sends JSON with POST and sets the right <code>Content-Type</code>.","The JSON stands in single quotes: <code>&#39;{&quot;from&quot;: &quot;Leith&quot;, &quot;to&quot;: &quot;Hull&quot;, &quot;kg&quot;: 40}&#39;</code>","<code>curl -i --json &#39;{&quot;from&quot;: &quot;Leith&quot;, &quot;to&quot;: &quot;Hull&quot;, &quot;kg&quot;: 40}&#39; https://api.harbourline.lab/v2/shipments</code>"],learnHtml:"You send a new thing to the list, and the server gives it a number. The body is JSON. <code>kg</code> is a number, so it has no quotes. Look at the answer: 201 means created, and <code>location</code> says where it is now.",answer:{cmds:[`curl -i --json '{"from": "Leith", "to": "Hull", "kg": 40}' https://api.harbourline.lab/v2/shipments`]},titleHtml:"Book a new shipment with <code>POST</code>: from <code>Leith</code> to <code>Hull</code>, 40 kg",detailHtml:"The fields are <code>from</code>, <code>to</code> and <code>kg</code>. <code>kg</code> is a number"},{id:"twice",title:"Send exactly the same request again. Which number does the second shipment get?",type:"answer_submitted",prompt:"HL-...",accept:["HL-4410","4410","/^(hl-)?441\\d$/"],see:{t:"Creating: POST",id:"s-creating-post"},near:[{k:"ans",v:"HL-4409",html:"That was the first one. Send the request once more."}],hints:["Press the arrow key up and then Enter.","Read the <code>id</code> in the second answer.","It is <strong>HL-4410</strong>. Now there are two equal shipments, and one of them is a mistake."],learnHtml:"Imagine that the line broke, and you are not sure if your booking arrived. You send it again. POST makes no promise about that, so look at what you have now.",answer:{v:"HL-4410"},titleHtml:"Send exactly the same request again. Which number does the second shipment get?"},{id:"key",title:"Make a `POST` that you can repeat without harm: send a booking twice with the same `Idempotency-Key`",type:"simulated_state",condition:"rawLike(/idempotency-key: ?\\S+[\\s\\S]*=>[\\s\\S]*idempotent-replayed: true/i)",see:{t:"Creating: POST",id:"s-creating-post"},near:[{k:"if",cond:"rawLike(/idempotency-key",html:"?\\S+[\\s\\S]*=&gt; <em>\\n[\\s\\S]</em> 201/i): The first one arrived. Send exactly the same command again, with the same key."},{k:"prog",name:"curl"}],hints:["It is a header, so you need <code>-H</code>.","Choose any text, for example <code>-H &#39;Idempotency-Key: order-1&#39;</code>, and send the same command two times.","<code>curl -i -H &#39;Idempotency-Key: order-1&#39; --json &#39;{&quot;from&quot;: &quot;Hull&quot;, &quot;to&quot;: &quot;Leith&quot;, &quot;kg&quot;: 12}&#39; https://api.harbourline.lab/v2/shipments</code>, and then the same again"],learnHtml:"Shops and banks solve this with a random text that belongs to one order. If the same text comes twice, the server knows that it is the same order, and it repeats its first answer instead of booking again.",answer:{cmds:[`curl -i -H 'Idempotency-Key: order-1' --json '{"from": "Hull", "to": "Leith", "kg": 12}' https://api.harbourline.lab/v2/shipments`,`curl -i -H 'Idempotency-Key: order-1' --json '{"from": "Hull", "to": "Leith", "kg": 12}' https://api.harbourline.lab/v2/shipments`]},titleHtml:"Make a <code>POST</code> that you can repeat without harm: send a booking twice with the same <code>Idempotency-Key</code>"},{id:"patch",title:"`HL-4403` has left the harbour. Change only its `status` to `at sea`",type:"simulated_state",condition:"sentLike(/ PATCH \\S+HL-4403 200/) && store(api, shipments.HL-4403.status == at sea) && store(api, shipments.HL-4403.kg == 2210)",see:{t:"Changing: PUT and PATCH",id:"s-changing-put-and-patch"},near:[{k:"if",cond:"sentLike(/ POST \\S+HL-4403 405/)",html:"Without <code>-X PATCH</code>, curl sends POST here."},{k:"if",cond:"sentLike(/ PATCH \\S+HL-4403 422/)",html:"The value must be exactly <code>at sea</code>, in small letters."},{k:"prog",name:"curl"}],hints:["The method is <code>PATCH</code>, and the address ends with the number of the shipment.","The body is <code>{&quot;status&quot;: &quot;at sea&quot;}</code>.","<code>curl -X PATCH --json &#39;{&quot;status&quot;: &quot;at sea&quot;}&#39; https://api.harbourline.lab/v2/shipments/HL-4403</code>"],learnHtml:"Only one field is different, so send only this field. All the others stay as they are. Look at the answer: <code>from</code>, <code>to</code> and <code>kg</code> are still there.",answer:{cmds:[`curl -X PATCH --json '{"status": "at sea"}' https://api.harbourline.lab/v2/shipments/HL-4403`]},titleHtml:"<code>HL-4403</code> has left the harbour. Change only its <code>status</code> to <code>at sea</code>"},{id:"put",title:"Now send the same small text with `PUT` to `HL-4404`. Which status do you get?",type:"answer_submitted",prompt:"Number",accept:["422","422 Unprocessable Content","http/2 422"],see:{t:"Changing: PUT and PATCH",id:"s-changing-put-and-patch"},near:[{k:"ans",v:"400",html:"The JSON is correct, so it is no 400. The content is incomplete."},{k:"ans",v:"200",html:"Then the body was complete. Send only the field <code>status</code>."}],hints:["The same command as before, with <code>PUT</code> and <code>HL-4404</code>.","Add <code>-i</code> to see the status.","<code>curl -i -X PUT --json &#39;{&quot;status&quot;: &quot;at sea&quot;}&#39; https://api.harbourline.lab/v2/shipments/HL-4404</code> gives <strong>422</strong> Unprocessable Content."],learnHtml:"<code>PUT</code> means: this is the complete new version, forget the old one. A text with only one field would delete the ports and the weight. A careful server refuses that and lists what is missing. A careless one would obey.",answer:{v:"422"},titleHtml:"Now send the same small text with <code>PUT</code> to <code>HL-4404</code>. Which status do you get?"},{id:"create",title:"Use `PUT` to create the shipment `HL-4500` yourself, from `Bergen` to `Leith`, 75 kg",type:"simulated_state",condition:"sentLike(/ PUT \\S+HL-4500 201/) && store(api, shipments.HL-4500.from == Bergen)",see:{t:"Changing: PUT and PATCH",id:"s-changing-put-and-patch"},near:[{k:"if",cond:"sentLike(/ PUT \\S+HL-4500 422/)",html:"Read the part <code>errors</code> in the answer. A field is missing or wrong."},{k:"prog",name:"curl"}],hints:["The address ends with <code>HL-4500</code>, and the body needs all three fields.","<code>{&quot;from&quot;: &quot;Bergen&quot;, &quot;to&quot;: &quot;Leith&quot;, &quot;kg&quot;: 75}</code>","<code>curl -i -X PUT --json &#39;{&quot;from&quot;: &quot;Bergen&quot;, &quot;to&quot;: &quot;Leith&quot;, &quot;kg&quot;: 75}&#39; https://api.harbourline.lab/v2/shipments/HL-4500</code>"],learnHtml:"With POST, the server chooses the address. With PUT, you choose it. If nothing is there yet, it is created. Send it twice, and there is still only one. That is what idempotent means.",answer:{cmds:[`curl -i -X PUT --json '{"from": "Bergen", "to": "Leith", "kg": 75}' https://api.harbourline.lab/v2/shipments/HL-4500`]},titleHtml:"Use <code>PUT</code> to create the shipment <code>HL-4500</code> yourself, from <code>Bergen</code> to <code>Leith</code>, 75 kg"},{id:"del",title:"Delete the double booking, `HL-4410`",type:"simulated_state",condition:"sentLike(/ DELETE \\S+HL-44(09|1\\d) 204/)",see:{t:"Deleting: DELETE",id:"s-deleting-delete"},near:[{k:"if",cond:"sentLike(/ DELETE \\S+HL-\\d+ 409/)",html:"This one is at sea, so it cannot be deleted. You need HL-4410."},{k:"if",cond:"sentLike(/ DELETE \\S+HL-4410 404/)",html:"It does not exist. Did you send the booking twice, as in the task before?"},{k:"prog",name:"curl"}],hints:["The method is <code>DELETE</code>, the address is the one of <code>HL-4410</code>.","<code>curl -i -X DELETE https://api.harbourline.lab/v2/shipments/HL-4410</code>"],learnHtml:"Clean up the double booking. The answer is short, because there is nothing left to show: 204 No Content.",answer:{cmds:["curl -i -X DELETE https://api.harbourline.lab/v2/shipments/HL-4410"]},titleHtml:"Delete the double booking, <code>HL-4410</code>"},{id:"again",title:"Delete `HL-4410` a second time. Which status comes now?",type:"answer_submitted",prompt:"Number",accept:["404","404 Not Found","http/2 404"],see:{t:"Deleting: DELETE",id:"s-deleting-delete"},near:[{k:"ans",v:"204",html:"That was the first time. Send it once more."}],hints:["Arrow up, Enter.","Read the number in the first line.","The status is <strong>404</strong> Not Found. Nothing more has changed."],learnHtml:"Idempotent does not mean that the answer is always the same. It means that the effect is the same: after one DELETE or after ten, the shipment is gone.",answer:{v:"404"},titleHtml:"Delete <code>HL-4410</code> a second time. Which status comes now?"},{id:"night",title:"Read `~/old-list.log`. Which program deleted the shipment in the night?",type:"answer_submitted",prompt:"Program",accept:["HarbourSearch","HarbourSearch/2.0","/^harboursearch/"],see:{t:"Links that do harm",id:"s-links-that-do-harm"},near:[{k:"ans",v:"10.20.4.77",html:"That is the address of the computer. Which program was it? The name is at the end of the line."},{k:"ans",v:"Tidebrowser",html:"Tidebrowser opened the list, but look at the line with <code>delete</code>."}],hints:["<code>cat ~/old-list.log</code>, or open the file in Files.","Search for the word <code>delete</code>. The name of the program stands at the end of that line.","It was <strong>HarbourSearch</strong>, the robot of the internal search. It only followed links, as robots do."],learnHtml:"Each line of the log is one request: address of the computer, time, method and address, status, size, the page before, and the name of the program. Look for a request that deletes something.",answer:{v:"HarbourSearch"},titleHtml:"Read <code>~/old-list.log</code>. Which program deleted the shipment in the night?"},{id:"prove",title:"Prove how it happened: open `https://api.harbourline.lab/old/list` in Tidebrowser and click one `delete`. Which method did the browser send?",type:"answer_submitted",prompt:"Method",accept:["GET"],see:{t:"Links that do harm",id:"s-links-that-do-harm"},near:[{k:"ans",v:"DELETE",html:"The word delete is only a part of the address. Which method stands in front of it?"},{k:"ans",v:"POST",html:"Only a form can send POST. This is a link."}],hints:["Open the DevTools (F12) first, then the page, then click one <code>delete</code>.","In the panel Network, look at the column <code>Method</code>. A link always sends the same one.","The browser sent <strong>GET</strong>. A link can do nothing else."],learnHtml:"The robot is innocent. It read the page and followed every link, and it was allowed to believe that GET changes nothing. The mistake is in the old page. Do the same with one click.",answer:{v:"GET"},titleHtml:"Prove how it happened: open <code>https://api.harbourline.lab/old/list</code> in Tidebrowser and click one <code>delete</code>. Which method did the browser send?"}],flags:[],quiz:[{id:"q1",prompt:"What does **safe** mean for a method?",options:["Only signed-in users may send it","The line is encrypted","It never fails","It only reads and changes nothing"],correct:3,explanation:"GET, HEAD and OPTIONS are safe. Browsers, search engines and caches rely on it, and send them without asking you.",promptHtml:"What does <strong>safe</strong> mean for a method?",optionsHtml:["Only signed-in users may send it","The line is encrypted","It never fails","It only reads and changes nothing"],explHtml:"GET, HEAD and OPTIONS are safe. Browsers, search engines and caches rely on it, and send them without asking you."},{id:"q2",prompt:"What does **idempotent** mean?",options:["The server gives exactly the same answer each time","The browser does not ask","The request has no body","Ten times has the same effect as once"],correct:3,explanation:"After the first DELETE the thing is gone. The second DELETE changes nothing more, although its answer may be 404.",promptHtml:"What does <strong>idempotent</strong> mean?",optionsHtml:["The server gives exactly the same answer each time","The browser does not ask","The request has no body","Ten times has the same effect as once"],explHtml:"After the first DELETE the thing is gone. The second DELETE changes nothing more, although its answer may be 404."},{id:"q3",prompt:"The connection breaks after you sent an order with POST. What is the problem?",options:["You cannot know if it arrived, and a second try may order twice","The body was sent without encryption the second time","The server blocks your address for some minutes","POST is not repeated, so the order is always lost"],correct:0,explanation:"POST is not idempotent. That is why browsers ask before they repeat it, and why good APIs accept an idempotency key.",promptHtml:"The connection breaks after you sent an order with POST. What is the problem?",optionsHtml:["You cannot know if it arrived, and a second try may order twice","The body was sent without encryption the second time","The server blocks your address for some minutes","POST is not repeated, so the order is always lost"],explHtml:"POST is not idempotent. That is why browsers ask before they repeat it, and why good APIs accept an idempotency key."},{id:"q4",prompt:"What is the difference between PUT and PATCH?",options:["PUT creates new things, PATCH only deletes old ones","PUT is only for files","PUT sends all of it, PATCH only the changes","PUT needs a password"],correct:2,explanation:"With PUT, a field that you leave out is gone, or the server refuses the request. PATCH touches only what you send.",promptHtml:"What is the difference between PUT and PATCH?",optionsHtml:["PUT creates new things, PATCH only deletes old ones","PUT is only for files","PUT sends all of it, PATCH only the changes","PUT needs a password"],explHtml:"With PUT, a field that you leave out is gone, or the server refuses the request. PATCH touches only what you send."},{id:"q5",prompt:"Why is a link such as `/delete?id=7` dangerous, even behind a login?",options:["The link stops working when the session is over","The link is too short","The number is not secret","Every robot that follows links will delete"],correct:3,explanation:"A link always sends GET, and GET must not change anything. Use a form with POST, or DELETE from a script, and check that the request comes from your own page.",promptHtml:"Why is a link such as <code>/delete?id=7</code> dangerous, even behind a login?",optionsHtml:["The link stops working when the session is over","The link is too short","The number is not secret","Every robot that follows links will delete"],explHtml:"A link always sends GET, and GET must not change anything. Use a form with POST, or DELETE from a script, and check that the request comes from your own page."}],groups:[{title:"Look, but do not touch",checks:["list","head","options","notall"]},{title:"Create something",checks:["post","twice","key"]},{title:"Change and delete",checks:["patch","put","create","del","again"]},{title:"The thing in the night",checks:["night","prove"]}],walk:`<ol>
<li><code>curl -s https://api.harbourline.lab/v2/shipments</code> and count the numbers, or add <code>| grep -c &#39;&quot;id&quot;&#39;</code>.</li>
<li>The same with <code>-I</code>, and read the headers.</li>
<li><code>curl -i -X OPTIONS https://api.harbourline.lab/v2/shipments/HL-4403</code></li>
<li><code>curl -i -X DELETE https://api.harbourline.lab/v2/shipments</code></li>
<li><code>curl -i --json &#39;{&quot;from&quot;: &quot;Leith&quot;, &quot;to&quot;: &quot;Hull&quot;, &quot;kg&quot;: 40}&#39; https://api.harbourline.lab/v2/shipments</code></li>
<li>Arrow up, Enter. Read the <code>id</code>.</li>
<li>The same with <code>-H &#39;Idempotency-Key: my-1&#39;</code>, twice.</li>
<li><code>curl -X PATCH --json &#39;{&quot;status&quot;: &quot;at sea&quot;}&#39; .../HL-4403</code></li>
<li>The same body with <code>-X PUT</code> to <code>.../HL-4404</code>.</li>
<li>A complete body with <code>-X PUT</code> to <code>.../HL-4500</code>.</li>
<li><code>curl -i -X DELETE .../HL-4410</code></li>
<li>Once more.</li>
<li><code>cat ~/old-list.log</code>. Look for the line with <code>delete</code>.</li>
<li>Click in the browser, and look at the column <code>Method</code> in the DevTools.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What each method means, and which one to choose</li>
<li>The two promises <strong>safe</strong> and <strong>idempotent</strong>, and who relies on them</li>
<li>How to read, create, change and delete data with curl</li>
<li>Why a link that deletes something will be clicked by a robot one day</li>
</ul>
<h2 id="s-one-address-many-verbs">One address, many verbs</h2>
<p>The first word of a request is the <strong>method</strong>. The address says <em>which thing</em>, the method says <em>what to do with it</em>.</p>
<pre><code>GET    /v2/shipments           give me the list
POST   /v2/shipments           add a new one to the list
GET    /v2/shipments/HL-4403   give me this one
PATCH  /v2/shipments/HL-4403   change a part of it
DELETE /v2/shipments/HL-4403   remove it
</code></pre>
<p>An <strong>API</strong> (application programming interface) is a website for programs. It answers with data instead of pages, mostly in the format <strong>JSON</strong>. An API that uses addresses and methods in this way is often called a REST API.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Method</th>
<th>Meaning</th>
<th>Body in the request</th>
<th>Safe</th>
<th>Idempotent</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td>Give me this</td>
<td>no</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td><code>HEAD</code></td>
<td>The same as GET, but only the headers</td>
<td>no</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td><code>OPTIONS</code></td>
<td>What is allowed here?</td>
<td>rarely</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td><code>POST</code></td>
<td>Here is something, process it</td>
<td>yes</td>
<td>no</td>
<td><strong>no</strong></td>
</tr>
<tr>
<td><code>PUT</code></td>
<td>Store this at exactly this address</td>
<td>yes</td>
<td>no</td>
<td>yes</td>
</tr>
<tr>
<td><code>PATCH</code></td>
<td>Change a part</td>
<td>yes</td>
<td>no</td>
<td>not guaranteed</td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td>Remove it</td>
<td>rarely</td>
<td>no</td>
<td>yes</td>
</tr>
</tbody></table></div>
<p>There are two more. <code>CONNECT</code> opens a tunnel through a proxy, and <code>TRACE</code> sends your request back to you. TRACE is switched off on most servers, because old attacks used it.</p>
<p>Methods are written in capital letters. <code>get</code> is not <code>GET</code>.</p>
<h2 id="s-two-promises">Two promises</h2>
<p><strong>Safe</strong> means: the method only reads. Nobody can be blamed for sending it. That is why a search engine may follow every link, why a browser may load a page before you click it, and why a chat program fetches a preview of an address. They all send <code>GET</code> and trust the promise.</p>
<p><strong>Idempotent</strong> means: once or ten times, the effect is the same. It is about the effect, not about the answer. The first <code>DELETE</code> answers 204, the second one 404, and in both cases the thing is gone. If a connection breaks, a program may simply repeat an idempotent request.</p>
<p>The server has to keep these promises. HTTP cannot force it. A program can delete things in the middle of the night with <code>GET</code>, if somebody wrote it like that.</p>
<h2 id="s-reading-get-head-options">Reading: GET, HEAD, OPTIONS</h2>
<pre><code>curl https://api.harbourline.lab/v2/shipments          GET, the body
curl -i https://api.harbourline.lab/v2/shipments       GET, headers and body
curl -I https://api.harbourline.lab/v2/shipments       HEAD, only headers
curl -i -X OPTIONS https://api.harbourline.lab/v2/shipments/HL-4403
</code></pre>
<p><code>HEAD</code> is good to ask for the size or the date of a large file without loading it. The headers are the same as for GET.</p>
<p><code>OPTIONS</code> gives a header <code>Allow</code>, for example <code>Allow: GET, HEAD, PUT, DELETE, OPTIONS, PATCH</code>. If you use a method that is not on this list, you get <strong>405 Method Not Allowed</strong>. If the server does not know the method at all, it says <strong>501 Not Implemented</strong>.</p>
<p>A tester asks this question often. A method that nobody thought of is sometimes less protected than the others. Do not trust the list alone: the server may forget to name a method that works.</p>
<h2 id="s-creating-post">Creating: POST</h2>
<p><code>POST</code> sends a body to a collection. The server decides about the number of the new thing. It answers <strong>201 Created</strong>, and the header <code>Location</code> says where the new thing lives.</p>
<pre><code>curl -i --json &#39;{&quot;from&quot;: &quot;Leith&quot;, &quot;to&quot;: &quot;Hull&quot;, &quot;kg&quot;: 40}&#39; https://api.harbourline.lab/v2/shipments
</code></pre>
<p><code>--json</code> does four things: it sends the text as the body, it switches to POST, and it writes <code>Content-Type: application/json</code> and <code>Accept: application/json</code>. It exists since curl 7.82. For older versions write:</p>
<pre><code>curl -i -X POST -H &#39;Content-Type: application/json&#39; -d &#39;{&quot;from&quot;: &quot;Leith&quot;}&#39; https://...
</code></pre>
<p>Use single quotes around the JSON, because JSON itself needs double quotes.</p>
<p><strong>POST twice, and you have two.</strong> What if the line breaks, and you do not know if the first one arrived? Many payment APIs solve this with an <strong>idempotency key</strong>: the client invents a random text and sends it in a header, <code>Idempotency-Key: 7c1e-41</code>. If the same key comes again, the server does not work again. It repeats the first answer. This header is used widely, but it is not part of the HTTP standard, so read the manual of the API.</p>
<h2 id="s-changing-put-and-patch">Changing: PUT and PATCH</h2>
<ul>
<li><code>PATCH</code> sends <strong>only the changes</strong>: <code>{&quot;status&quot;: &quot;at sea&quot;}</code>. Everything else stays.</li>
<li><code>PUT</code> sends <strong>the complete new version</strong>. Fields that are missing are gone. A careful server refuses an incomplete one with <strong>422 Unprocessable Content</strong>.</li>
</ul>
<p><code>PUT</code> can also create something at an address that <strong>you</strong> choose. Then the answer is 201 instead of 200.</p>
<pre><code>curl -X PATCH --json &#39;{&quot;status&quot;: &quot;at sea&quot;}&#39; https://api.harbourline.lab/v2/shipments/HL-4403
curl -X PUT --json &#39;{&quot;from&quot;: &quot;Bergen&quot;, &quot;to&quot;: &quot;Leith&quot;, &quot;kg&quot;: 75}&#39; https://api.harbourline.lab/v2/shipments/HL-4500
</code></pre>
<p>What happens if two people change the same thing? The second one overwrites the first. You can prevent it: the server gives every version a name, the <code>ETag</code>. Send it back as <code>If-Match: &quot;...&quot;</code>. If the thing has changed since then, the server answers <strong>412 Precondition Failed</strong>.</p>
<h2 id="s-deleting-delete">Deleting: DELETE</h2>
<pre><code>curl -i -X DELETE https://api.harbourline.lab/v2/shipments/HL-4410
</code></pre>
<p><strong>204 No Content</strong> means: done, and there is nothing to say. A second DELETE gives 404, and that is fine. Sometimes a rule forbids it. A shipment that is at sea cannot be deleted, so the API answers <strong>409 Conflict</strong>.</p>
<h2 id="s-links-that-do-harm">Links that do harm</h2>
<p>HTML knows only two methods: a link always sends <code>GET</code>, and a form sends <code>GET</code> or <code>POST</code>. All the others need a script or a program.</p>
<p>Our old list has links like this:</p>
<pre><code>&lt;a href=&quot;/old/delete?id=HL-4401&quot;&gt;delete&lt;/a&gt;
</code></pre>
<p>It works, and it is a bug. Everything that follows links will delete: a search robot, a program that loads pages in advance, a virus scanner that checks links in e-mails. An attacker needs even less. A picture with this address on any other page is enough, and the browser of a signed-in employee does the rest. This attack is called <strong>cross-site request forgery</strong> (CSRF). You will meet it again in the module about the OWASP Top 10.</p>
<p>The repair: change things only with POST, PUT, PATCH or DELETE, and check where the request comes from. A <code>robots.txt</code> that forbids the address is not a repair. It is only a polite request.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110#name-methods" target="_blank" rel="noopener noreferrer">Methods, in RFC 9110, HTTP Semantics</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc5789" target="_blank" rel="noopener noreferrer">RFC 5789, PATCH</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods" target="_blank" rel="noopener noreferrer">Request methods, MDN</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"spiderdoom",title:"The spider of doom",story:"In 2006 a story went around about a company whose new website was empty one morning. Nobody had broken in. The search robot of Google had followed every link that said delete page. The protection was a cookie and a script, and the robot used neither.",clue:"Be the robot. Delete a shipment from the old list with curl, with nothing but a `GET`.",when:"sentLike(/^curl GET \\S+\\/old\\/delete\\?id=/)",link:["The Spider of Doom","https://thedailywtf.com/articles/The_Spider_of_Doom"],clueHtml:"Be the robot. Delete a shipment from the old list with curl, with nothing but a <code>GET</code>."},{id:"accelerator",title:"The helper that was too fast",story:"In 2005 Google offered a program that made the web faster. It loaded the pages behind all links before you clicked. In some web apps, the links were called delete. People lost their work, and a whole generation of programmers learned what safe means.",clue:"Some requests come before you click. Tell the server so: send any request with the header `Purpose: prefetch`.",when:"rawLike(/\\n(sec-)?purpose: ?prefetch/i)",link:["Hey, not so fast (2005)","https://signalvnoise.com/archives2/google_web_accelerator_hey_not_so_fast_an_alert_for_web_app_designers"],clueHtml:"Some requests come before you click. Tell the server so: send any request with the header <code>Purpose: prefetch</code>."},{id:"linkverbs",title:"Three forgotten verbs",story:"HTTP/1.1 had more verbs in 1997: PATCH, LINK and UNLINK were in an appendix. The next version of 1999 dropped all three, because almost nobody used them. PATCH got a second chance as RFC 5789 in 2010. LINK and UNLINK are still waiting.",clue:"Send one of the two verbs that never came back: `LINK` or `UNLINK`.",when:"sentLike(/ (LINK|UNLINK) /)",link:["The old appendix, RFC 2068","https://www.rfc-editor.org/rfc/rfc2068#section-19.6.1"],clueHtml:"Send one of the two verbs that never came back: <code>LINK</code> or <code>UNLINK</code>."}]},{schema_version:1,id:"05-responses",title:"Responses and status codes",summary:"The staff desk answers with many numbers, and Lily calls every one of them an error. Read what each number says, and find out whose turn it is to do something.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["http","status codes","errors","retry-after","access log","basic auth"],objectives:["Say what the five classes of status codes mean","Tell 401 from 403 and 404 from 410","Decide whether the client or the server has to act","Find the cause of a 500 in the log"],standards:{rfc:["RFC 9110","RFC 6585"],cwe:["CWE-209"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["terminal","tide","bench","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Lily: the staff desk is full of errors",body:"I clicked everything on desk.harbourline.lab and wrote down the numbers that I saw. Which of them are my mistake, and which ones are ours to repair? Your staff name is mary, the password is Lantern-Quay-7. The logs of that server are under /var/log/nginx on this computer.",icon:"tide"},files:[{path:"/var/log/nginx/desk.access.log",owner:"root",mode:"644",age:0,content:`10.20.4.31 - - [18/Nov/2026:08:50:48 +0000] "GET / HTTP/2.0" 200 1534 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.31 - - [18/Nov/2026:08:51:13 +0000] "GET /rota HTTP/2.0" 200 1010 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.44 - - [18/Nov/2026:08:52:09 +0000] "GET /old-rota HTTP/2.0" 301 72 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.44 - - [18/Nov/2026:08:52:40 +0000] "GET /rota HTTP/2.0" 200 1010 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.52 - - [18/Nov/2026:08:53:39 +0000] "GET /inbox HTTP/2.0" 401 187 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.52 - mary [18/Nov/2026:08:54:32 +0000] "GET /inbox HTTP/2.0" 200 1022 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.31 - - [18/Nov/2026:08:55:41 +0000] "GET /tides HTTP/2.0" 502 193 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.52 - mary [18/Nov/2026:08:56:43 +0000] "GET /wages HTTP/2.0" 403 205 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.60 - - [18/Nov/2026:08:57:39 +0000] "GET /rotta HTTP/2.0" 404 153 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.31 - - [18/Nov/2026:08:58:29 +0000] "GET /tides HTTP/2.0" 502 193 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.60 - - [18/Nov/2026:08:59:37 +0000] "GET /rota HTTP/2.0" 200 1010 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.44 - - [18/Nov/2026:09:00:19 +0000] "GET /report HTTP/2.0" 500 251 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.44 - - [18/Nov/2026:09:00:29 +0000] "GET /report HTTP/2.0" 500 251 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.31 - - [18/Nov/2026:09:01:31 +0000] "GET /summer-party-2019 HTTP/2.0" 410 230 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.60 - - [18/Nov/2026:09:02:09 +0000] "GET /stock HTTP/2.0" 503 221 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.60 - - [18/Nov/2026:09:03:07 +0000] "GET /print HTTP/2.0" 204 0 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.52 - - [18/Nov/2026:09:04:16 +0000] "POST /notes HTTP/2.0" 201 17 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.44 - - [18/Nov/2026:09:04:40 +0000] "GET /report HTTP/2.0" 500 251 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.31 - - [18/Nov/2026:09:05:30 +0000] "GET / HTTP/2.0" 200 1534 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.60 - - [18/Nov/2026:09:05:42 +0000] "GET /stock HTTP/2.0" 503 221 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.31 - - [18/Nov/2026:09:06:48 +0000] "GET /lookup?name=Lily HTTP/2.0" 200 1003 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.60 - - [18/Nov/2026:09:07:07 +0000] "GET /logo.png HTTP/2.0" 404 153 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.44 - - [18/Nov/2026:09:07:23 +0000] "GET /rota HTTP/2.0" 200 1010 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
10.20.4.31 - - [18/Nov/2026:09:07:55 +0000] "GET /tides HTTP/2.0" 502 193 "-" "Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.2"
`},{path:"/var/log/nginx/desk.error.log",owner:"root",mode:"644",age:0,content:`2026/11/18 08:55:41 [error] 611#611: *88 upstream prematurely closed connection while reading response header from upstream, client: 10.20.4.31, request: "GET /tides HTTP/2.0", upstream: "http://198.51.100.40:8080/now"
2026/11/18 09:00:19 [error] desk-app: GET /report: division by zero in report.py line 88: 0 ships in November
`}],web:{sites:["desk"],start:"https://desk.harbourline.lab/",bench:{host:"desk.harbourline.lab",port:443}}},checks:[{id:"ok",title:"Open the page `/rota` in Tidebrowser. Which status does it have?",detail:"DevTools, Network",type:"answer_submitted",prompt:"Number",accept:["200","200 OK"],see:{t:"The five classes",id:"s-the-five-classes"},near:[{k:"ans",v:"301",html:"That belongs to <code>/old-rota</code>. Open <code>/rota</code>."},{k:"ans",v:"304",html:"This number can appear when you reload. Then it means that the stored copy is still good. What came the first time?"}],hints:["Press F12, and then click <code>/rota</code> on the start page.","The number stands in the column <code>Status</code>.","It is <strong>200</strong>, which means OK."],learnHtml:"Every line in the panel Network has a status. Two hundred and something means that it worked. Get used to looking at this column first, before you read the page itself.",answer:{v:"200"},titleHtml:"Open the page <code>/rota</code> in Tidebrowser. Which status does it have?",detailHtml:"DevTools, Network"},{id:"moved",title:"The page `/old-rota` works too, but it has two lines in the DevTools. Which header of the first answer tells the browser where to go?",type:"answer_submitted",prompt:"Header",accept:["location","location: /rota"],see:{t:"Codes that send you away",id:"s-codes-that-send-you-away"},near:[{k:"ans",v:"/rota",html:"That is the value. What is the name of the header?"},{k:"ans",v:"301",html:"That is the status. The new address stands in a header."}],hints:["Click <code>/old-rota</code> on the start page, and then the first line in the list.","The number is 301. Look at the response headers. One of them has the new address as its value.","The header is called <strong>Location</strong>, and its value is <code>/rota</code>."],learnHtml:"The first answer has no page. It only says: go there. The browser obeys without asking you, so you hardly notice it. The DevTools show both requests.",answer:{v:"location"},titleHtml:"The page <code>/old-rota</code> works too, but it has two lines in the DevTools. Which header of the first answer tells the browser where to go?"},{id:"none",title:"Click `/print`. Nothing seems to happen. Which status came back?",type:"answer_submitted",prompt:"Number",accept:["204","204 No Content"],see:{t:"Codes that say yes",id:"s-codes-that-say-yes"},near:[{k:"ans",v:"200",html:"200 would bring a new page, even an empty one. Look at the list again."}],hints:["Look at the last line in the panel Network.","The status begins with 2, so it worked.","It is <strong>204</strong> No Content."],learnHtml:"The button prints the rota, and the server has nothing to show you. There is a status for that. The browser stays on the page where you are.",answer:{v:"204"},titleHtml:"Click <code>/print</code>. Nothing seems to happen. Which status came back?"},{id:"sign",title:"Ask for `/inbox` with curl, without a password. Which header tells you how to sign in?",type:"answer_submitted",prompt:"Header",accept:["www-authenticate","/^www-authenticate/"],see:{t:"Codes that say: your turn",id:"s-codes-that-say-your-turn"},near:[{k:"ans",v:"authorization",html:"That is the header with which <strong>you</strong> answer. The question of the server has another name."},{k:"ans",v:"Basic",html:"That is the value, the way to sign in. What is the name of the header?"}],hints:["<code>curl -i https://desk.harbourline.lab/inbox</code>","Look for a header with the word <code>Basic</code> in its value.","The header is <strong>WWW-Authenticate</strong>."],learnHtml:"The status 401 always comes with a header that explains how to sign in. Here it asks for the method <code>Basic</code>, a name and a password. The word <code>realm</code> says for what.",answer:{v:"www-authenticate"},titleHtml:"Ask for <code>/inbox</code> with curl, without a password. Which header tells you how to sign in?"},{id:"inbox",title:"Sign in as `mary` and read the inbox",type:"simulated_state",condition:"sentLike(/\\/inbox 200/)",see:{t:"Codes that say: your turn",id:"s-codes-that-say-your-turn"},near:[{k:"if",cond:"sentLike(/^curl \\w+ \\S+\\/inbox 401/)",html:"Still 401. Write name and password with a colon and no space: <code>-u mary:Lantern-Quay-7</code>."},{k:"prog",name:"curl"}],hints:["Your name is <code>mary</code>, the password is in the message of Lily.","The password is <code>Lantern-Quay-7</code>. Capital letters count.","<code>curl -u mary:Lantern-Quay-7 https://desk.harbourline.lab/inbox</code>"],learnHtml:"Now give the server what it asks for. In the browser a small window appears. With curl you use <code>-u</code>. Name and password then travel with every request, in the header <code>Authorization</code>.",answer:{cmds:["curl -u mary:Lantern-Quay-7 https://desk.harbourline.lab/inbox"]},titleHtml:"Sign in as <code>mary</code> and read the inbox"},{id:"wages",title:"Now ask for `/wages` as mary. The server knows you, and still says no. With which status?",type:"answer_submitted",prompt:"Number",accept:["403","403 Forbidden"],see:{t:"Codes that say: your turn",id:"s-codes-that-say-your-turn"},near:[{k:"ans",v:"401",html:"You are not signed in. Use <code>-u mary:Lantern-Quay-7</code>."},{k:"ans",v:"404",html:"The page exists, and the server says so. Look at the first line again."}],hints:["The same command as before, with <code>/wages</code>.","Add <code>-i</code>, and read the first line.","The status is <strong>403</strong> Forbidden. Another try with the same name would not help."],learnHtml:"Signing in answers the question <strong>who</strong> you are. It does not answer <strong>what you may do</strong>. Only team leads may see the wages, and mary is not one of them.",answer:{v:"403"},titleHtml:"Now ask for <code>/wages</code> as mary. The server knows you, and still says no. With which status?"},{id:"gone",title:"Compare `/summer-party-2019` with an address that never existed. Which status says **gone for good**?",type:"answer_submitted",prompt:"Number",accept:["410","410 Gone"],see:{t:"Codes that say: your turn",id:"s-codes-that-say-your-turn"},near:[{k:"ans",v:"404",html:"That is the ordinary one for unknown addresses. What do you get for the photos of the party?"}],hints:["Ask for both: <code>/summer-party-2019</code>, and something like <code>/nothing-here</code>.","<code>curl -i https://desk.harbourline.lab/summer-party-2019</code>","The party has <strong>410</strong> Gone, the other one 404 Not Found."],learnHtml:"404 leaves it open: perhaps there was something here, perhaps it comes back. There is a stricter code for things that were removed on purpose. Search engines then forget the address much faster.",answer:{v:"410"},titleHtml:"Compare <code>/summer-party-2019</code> with an address that never existed. Which status says <strong>gone for good</strong>?"},{id:"note",title:"Leave a note: send the form field `text` with `POST` to `/notes`, and get a **201**",type:"simulated_state",condition:"sentLike(/ POST \\S+\\/notes 201/)",see:{t:"Codes that say yes",id:"s-codes-that-say-yes"},near:[{k:"if",cond:"sentLike(/ POST \\S+\\/notes 422/)",html:"422: the server found no field <code>text</code>. Write <code>-d &#39;text=...&#39;</code>."},{k:"if",cond:"sentLike(/ GET \\S+\\/notes 405/)",html:"You sent GET. With <code>-d</code>, curl switches to POST."},{k:"prog",name:"curl"}],hints:["curl sends a form with <code>-d &#39;name=value&#39;</code>. The field is called <code>text</code>.","Add <code>-i</code>, so that you see the status and the address of your note.","<code>curl -i -d &#39;text=Buy coffee&#39; https://desk.harbourline.lab/notes</code>"],learnHtml:"When something new comes into being, a good server says 201 and gives you the address of the new thing in <code>Location</code>. This is a form field, so <code>-d</code> is right.",answer:{cmds:["curl -i -d 'text=Buy coffee' https://desk.harbourline.lab/notes"]},titleHtml:"Leave a note: send the form field <code>text</code> with <code>POST</code> to <code>/notes</code>, and get a <strong>201</strong>"},{id:"crash",title:"`/report` answers with 500 and says almost nothing. Read `/var/log/nginx/desk.error.log`. In which line of `report.py` is the mistake?",type:"answer_submitted",prompt:"Line number",accept:["88","line 88"],see:{t:"Finding the cause in the logs",id:"s-finding-the-cause-in-the-logs"},near:[{k:"ans",v:"500",html:"That is the status. The log says exactly where it happened."}],hints:["Open the page once, if you like. Then read the error log.","<code>cat /var/log/nginx/desk.error.log</code>. Look for <code>report</code>.","A division by zero in <code>report.py</code>, line <strong>88</strong>: there were no ships in November."],learnHtml:"A visitor should see only a short text. The people who run the server need more, so the program writes the reason into the error log. Lily cannot do anything about this one. A programmer can, if you tell them the line.",answer:{v:"88"},titleHtml:"<code>/report</code> answers with 500 and says almost nothing. Read <code>/var/log/nginx/desk.error.log</code>. In which line of <code>report.py</code> is the mistake?"},{id:"tides",title:"`/tides` fails as well, but the staff desk is innocent. Which status says that **another** server behind it gave a bad answer?",type:"answer_submitted",prompt:"Number",accept:["502","502 Bad Gateway"],see:{t:"Codes that say: our fault",id:"s-codes-that-say-our-fault"},near:[{k:"ans",v:"500",html:"That would be a crash in the staff desk itself. Ask for <code>/tides</code> and read the first line."},{k:"ans",v:"504",html:"504 is the brother of this code: no answer in time. Here an answer came, but a bad one."}],hints:["Begins with 5. Ask for the page with <code>curl -i</code>.","Not 500: this server is healthy. It is the one behind it that fails.","The status is <strong>502</strong> Bad Gateway."],learnHtml:"The staff desk does not know the tides. It asks the tide office, and passes the answer on. Today it got rubbish. For this case there is a status of its own, so that nobody searches in the wrong place.",answer:{v:"502"},titleHtml:"<code>/tides</code> fails as well, but the staff desk is innocent. Which status says that <strong>another</strong> server behind it gave a bad answer?"},{id:"stock",title:"`/stock` is not ready yet. How many seconds does the server ask you to wait, when you ask for the first time?",detail:"Look at the header `Retry-After`",type:"answer_submitted",prompt:"Seconds",accept:["120","/^(1[01][0-9]|120|[1-9]?[0-9])( ?s(econds)?)?$/"],see:{t:"Codes that say: our fault",id:"s-codes-that-say-our-fault"},near:[{k:"ans",v:"503",html:"That is the status. The number of seconds stands in the header <code>Retry-After</code>."}],hints:["<code>curl -I https://desk.harbourline.lab/stock</code>","The header is <code>retry-after</code>. The number goes down while you wait.","At the first time it says <strong>120</strong>, which is two minutes."],learnHtml:"A server under repair says 503. If it is polite, it says how long. A good program waits this time and then tries again. A bad one asks ten times a second and makes it worse.",answer:{v:"120"},titleHtml:"<code>/stock</code> is not ready yet. How many seconds does the server ask you to wait, when you ask for the first time?",detailHtml:"Look at the header <code>Retry-After</code>"},{id:"many",title:"Ask `/lookup?name=Lily` so often in one minute that the server has enough of you",type:"simulated_state",condition:"sentLike(/\\/lookup\\S* 429/)",see:{t:"Codes that say: your turn",id:"s-codes-that-say-your-turn"},near:[{k:"if",cond:"sentLike(/\\/lookup\\S* 200/)",html:"That was fine. Now again and again, quickly."},{k:"if",cond:"sentLike(/\\/lookup 400/)",html:"The question needs a name: <code>/lookup?name=Lily</code>, in quotes."}],hints:["The limit is five questions in one minute.","Arrow up and Enter, six times. Or let a loop do it.","<code>for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w &#39;%{http_code}\\n&#39; &#39;https://desk.harbourline.lab/lookup?name=Lily&#39;; done</code>"],learnHtml:"Many servers count how often you ask. This is called <strong>rate limiting</strong>. It protects against guessing, for example against somebody who tries thousands of passwords. Reach the limit here, on purpose.",answer:{cmds:["for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w '%{http_code}\\n' 'https://desk.harbourline.lab/lookup?name=Lily'; done"]},titleHtml:"Ask <code>/lookup?name=Lily</code> so often in one minute that the server has enough of you"},{id:"fives",title:"Lily wants numbers. How many requests in `/var/log/nginx/desk.access.log` were answered with a **server error**?",detail:"Every status that begins with 5.",type:"answer_submitted",prompt:"Number",accept:["8","eight"],see:{t:"Finding the cause in the logs",id:"s-finding-the-cause-in-the-logs"},near:[{k:"ans",v:"3",html:"There are three kinds: 500, 502 and 503. Add up all their lines."},{k:"ans",v:"13",html:"That is too many. Did you also count the 4xx? These are mistakes of the client."}],hints:["<code>awk &#39;{print $9}&#39; /var/log/nginx/desk.access.log | sort | uniq -c</code> counts every status.","Add the numbers for 500, 502 and 503, or let awk choose: <code>$9 ~ /^5/</code>.","<code>awk &#39;$9 ~ /^5/&#39; /var/log/nginx/desk.access.log | wc -l</code> gives <strong>8</strong>."],learnHtml:"One number says more than ten complaints. In this log format, the status is the ninth field of a line, if you cut at the spaces. <code>awk</code> is good at that.",answer:{v:"8"},titleHtml:"Lily wants numbers. How many requests in <code>/var/log/nginx/desk.access.log</code> were answered with a <strong>server error</strong>?",detailHtml:"Every status that begins with 5."}],flags:[],quiz:[{id:"q1",prompt:"What does the first digit of a status code tell you?",options:["How long the server needed for the answer, in seconds","The number of tries","The version of HTTP","The class of the answer, such as success or redirect"],correct:3,explanation:"1xx, 2xx, 3xx, 4xx, 5xx. If you do not know a code, treat it like the x00 of its class.",promptHtml:"What does the first digit of a status code tell you?",optionsHtml:["How long the server needed for the answer, in seconds","The number of tries","The version of HTTP","The class of the answer, such as success or redirect"],explHtml:"1xx, 2xx, 3xx, 4xx, 5xx. If you do not know a code, treat it like the x00 of its class."},{id:"q2",prompt:"What is the difference between 401 and 403?",options:["401 comes from the proxy, 403 from the server itself","401: who are you? 403: you may not","401 is for pages, and 403 is for files and pictures","They mean the same"],correct:1,explanation:"After a 401 it makes sense to sign in. After a 403 another try with the same account changes nothing.",promptHtml:"What is the difference between 401 and 403?",optionsHtml:["401 comes from the proxy, 403 from the server itself","401: who are you? 403: you may not","401 is for pages, and 403 is for files and pictures","They mean the same"],explHtml:"After a 401 it makes sense to sign in. After a 403 another try with the same account changes nothing."},{id:"q3",prompt:"A page answers with 502. Where do you look first?",options:["At the server behind the one you asked","At the network connection of the visitor","At the password","At the DNS entry"],correct:0,explanation:"502 and 504 come from a server in the middle. It could not get a good answer (502), or no answer in time (504), from the one behind it.",promptHtml:"A page answers with 502. Where do you look first?",optionsHtml:["At the server behind the one you asked","At the network connection of the visitor","At the password","At the DNS entry"],explHtml:"502 and 504 come from a server in the middle. It could not get a good answer (502), or no answer in time (504), from the one behind it."},{id:"q4",prompt:"An error page shows the full text of a database error. Why is this bad?",options:["It makes the page larger and therefore slower","It tells an attacker which programs, files and tables exist","Search engines will show it in their results","Visitors cannot read it, because it is in English"],correct:1,explanation:"Details belong in the log. The visitor gets a short text, and perhaps a number to report.",promptHtml:"An error page shows the full text of a database error. Why is this bad?",optionsHtml:["It makes the page larger and therefore slower","It tells an attacker which programs, files and tables exist","Search engines will show it in their results","Visitors cannot read it, because it is in English"],explHtml:"Details belong in the log. The visitor gets a short text, and perhaps a number to report."},{id:"q5",prompt:"A page says that you do not exist in the system, but the status is 200. What is the problem with that?",options:["Programs believe that all is well","The browser stores the page and never asks again","None, people read the text","The browser shows its own error page instead"],correct:0,explanation:"This is called a soft 404. The number is for programs, the text is for people. Both have to say the same.",promptHtml:"A page says that you do not exist in the system, but the status is 200. What is the problem with that?",optionsHtml:["Programs believe that all is well","The browser stores the page and never asks again","None, people read the text","The browser shows its own error page instead"],explHtml:"This is called a soft 404. The number is for programs, the text is for people. Both have to say the same."}],groups:[{title:"Fine, or almost",checks:["ok","moved","none"]},{title:"Who are you?",checks:["sign","inbox","wages","gone","note"]},{title:"Somebody else's fault",checks:["crash","tides","stock","many"]},{title:"The big picture",checks:["fives"]}],walk:`<ol>
<li>Open the DevTools, click <code>/rota</code>, read the column <code>Status</code>.</li>
<li>Click <code>/old-rota</code> on the start page, and then the first line in the list. Read the response headers.</li>
<li>Click <code>/print</code>, and look at the list.</li>
<li><code>curl -i https://desk.harbourline.lab/inbox</code></li>
<li>Click <code>/inbox</code> in the browser, or use <code>curl -u mary:Lantern-Quay-7</code>.</li>
<li>The same for <code>/wages</code>.</li>
<li><code>curl -i</code> for <code>/summer-party-2019</code> and for <code>/nothing-here</code>.</li>
<li><code>curl -i -d &#39;text=Buy coffee&#39; https://desk.harbourline.lab/notes</code></li>
<li><code>cat /var/log/nginx/desk.error.log</code></li>
<li><code>curl -i https://desk.harbourline.lab/tides</code></li>
<li><code>curl -I https://desk.harbourline.lab/stock</code></li>
<li>Repeat the request for <code>/lookup?name=Lily</code> six times.</li>
<li><code>awk &#39;$9 ~ /^5/&#39; /var/log/nginx/desk.access.log | wc -l</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The five classes of status codes, and the 20 codes that you really meet</li>
<li>Who has to act: you, the server, or somebody behind it</li>
<li>The headers that belong to certain codes</li>
<li>How to find the cause of a 500 in the logs</li>
</ul>
<h2 id="s-the-shape-of-an-answer">The shape of an answer</h2>
<pre><code>HTTP/1.1 404 Not Found                 &lt;- status line: version, number, reason
Server: nginx/1.24.0 (Ubuntu)          &lt;- headers
Content-Type: text/html
Content-Length: 153
                                       &lt;- empty line
&lt;html&gt; ...                             &lt;- body
</code></pre>
<p>The <strong>status code</strong> is a number with three digits. Programs read the number. The words after it, such as <code>Not Found</code>, are for people, and nobody may depend on them. They also differ: older servers say <code>Request Entity Too Large</code> for 413, and <code>Moved Temporarily</code> for 302. HTTP/2 and HTTP/3 do not even send them. That is why curl shows <code>HTTP/2 404</code> and then nothing.</p>
<p>The body can say anything. A page with the text &quot;Sorry, we have a problem&quot; and the status 200 looks fine to every monitoring program.</p>
<h2 id="s-the-five-classes">The five classes</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Class</th>
<th>Meaning</th>
<th>Whose turn is it?</th>
</tr>
</thead>
<tbody><tr>
<td><strong>1xx</strong></td>
<td>Go on, I am listening</td>
<td>Nobody&#39;s. The real answer follows</td>
</tr>
<tr>
<td><strong>2xx</strong></td>
<td>It worked</td>
<td>Nobody&#39;s</td>
</tr>
<tr>
<td><strong>3xx</strong></td>
<td>Look somewhere else, or use your copy</td>
<td>The browser does it by itself</td>
</tr>
<tr>
<td><strong>4xx</strong></td>
<td>Something about <strong>your request</strong> is wrong</td>
<td>The client has to change something</td>
</tr>
<tr>
<td><strong>5xx</strong></td>
<td>I failed, although your request looks fine</td>
<td>The people who run the server</td>
</tr>
</tbody></table></div>
<p>If you meet a number that you do not know, read its first digit. 499 is some mistake of the client, 599 some mistake of the server.</p>
<h2 id="s-codes-that-say-yes">Codes that say yes</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Name</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td>200</td>
<td>OK</td>
<td>Here it is</td>
</tr>
<tr>
<td>201</td>
<td>Created</td>
<td>Something new exists. <code>Location</code> says where</td>
</tr>
<tr>
<td>202</td>
<td>Accepted</td>
<td>I will do it later</td>
</tr>
<tr>
<td>204</td>
<td>No Content</td>
<td>Done, and there is nothing to show. The browser stays on the page</td>
</tr>
<tr>
<td>206</td>
<td>Partial Content</td>
<td>Here is the piece that you asked for</td>
</tr>
</tbody></table></div>
<h2 id="s-codes-that-send-you-away">Codes that send you away</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Name</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td>301, 308</td>
<td>Moved Permanently, Permanent Redirect</td>
<td>For ever. Update your bookmark</td>
</tr>
<tr>
<td>302, 303, 307</td>
<td>Found, See Other, Temporary Redirect</td>
<td>Only this time</td>
</tr>
<tr>
<td>304</td>
<td>Not Modified</td>
<td>Your stored copy is still good</td>
</tr>
</tbody></table></div>
<p>They need a header <code>Location</code> (not the 304). There is a whole lab about them later.</p>
<h2 id="s-codes-that-say-your-turn">Codes that say: your turn</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Name</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td>400</td>
<td>Bad Request</td>
<td>I cannot read this</td>
</tr>
<tr>
<td>401</td>
<td>Unauthorized</td>
<td>I do not know <strong>who</strong> you are. Sign in</td>
</tr>
<tr>
<td>403</td>
<td>Forbidden</td>
<td>I understood you, and you <strong>may not</strong></td>
</tr>
<tr>
<td>404</td>
<td>Not Found</td>
<td>Nothing here, or I will not tell you</td>
</tr>
<tr>
<td>405</td>
<td>Method Not Allowed</td>
<td>Not with this method. See <code>Allow</code></td>
</tr>
<tr>
<td>409</td>
<td>Conflict</td>
<td>It does not fit the state of the thing</td>
</tr>
<tr>
<td>410</td>
<td>Gone</td>
<td>It was here, and it will never come back</td>
</tr>
<tr>
<td>413</td>
<td>Content Too Large</td>
<td>Your body is too big</td>
</tr>
<tr>
<td>415</td>
<td>Unsupported Media Type</td>
<td>I cannot read this kind of data</td>
</tr>
<tr>
<td>422</td>
<td>Unprocessable Content</td>
<td>I can read it, but it makes no sense</td>
</tr>
<tr>
<td>429</td>
<td>Too Many Requests</td>
<td>Slow down. See <code>Retry-After</code></td>
</tr>
</tbody></table></div>
<p>The name of 401 is an old mistake. &quot;Unauthorized&quot; should be &quot;not <strong>authenticated</strong>&quot;: the server does not know who you are. The answer has a header <code>WWW-Authenticate</code> that says how to sign in. <code>Basic realm=&quot;Harbourline staff&quot;</code> means: send a name and a password in the header <code>Authorization</code>. The browser shows a window for that, curl has the option <code>-u name:password</code>.</p>
<p><strong>403 or 404?</strong> If a secret page answers 403, a stranger learns that it exists. Some sites answer 404 instead. A tester compares the two: an address that says 403 is more interesting than one that says 404.</p>
<h2 id="s-codes-that-say-our-fault">Codes that say: our fault</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Name</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td>500</td>
<td>Internal Server Error</td>
<td>The program crashed</td>
</tr>
<tr>
<td>502</td>
<td>Bad Gateway</td>
<td>The server <strong>behind</strong> me gave a broken answer</td>
</tr>
<tr>
<td>503</td>
<td>Service Unavailable</td>
<td>Too busy, or under repair. <code>Retry-After</code> may say how long</td>
</tr>
<tr>
<td>504</td>
<td>Gateway Timeout</td>
<td>The server behind me did not answer in time</td>
</tr>
</tbody></table></div>
<p>502 and 504 come from a <strong>gateway</strong>: a server that stands in front of others and passes requests on. So ask: which server is behind it, and is it running?</p>
<p>A 500 must not explain itself to the visitor. File names, versions and database errors help an attacker. The details go into a log.</p>
<h2 id="s-finding-the-cause-in-the-logs">Finding the cause in the logs</h2>
<p>nginx writes two files. The <strong>access log</strong> has one line for each request:</p>
<pre><code>10.20.4.44 - - [18/Nov/2026:09:00:19 +0000] &quot;GET /report HTTP/2.0&quot; 500 251 &quot;-&quot; &quot;Mozilla/5.0 ...&quot;
   address    who       time                      request          status size from  program
</code></pre>
<p>With spaces between the fields, the status is field number 9:</p>
<pre><code>awk &#39;$9 == 404&#39; desk.access.log                 all lines with 404
awk &#39;{print $9}&#39; desk.access.log | sort | uniq -c    how often each status
awk &#39;$9 ~ /^5/&#39; desk.access.log | wc -l         count the 5xx
</code></pre>
<p>The <strong>error log</strong> has the reasons. Take the time from the access log, and search near it in the error log.</p>
<h2 id="s-asking-with-curl">Asking with curl</h2>
<pre><code>curl -i https://desk.harbourline.lab/inbox                       headers and body
curl -s -o /dev/null -w &#39;%{http_code}\\n&#39; https://...             only the number
curl -u mary:PASSWORD https://desk.harbourline.lab/inbox         sign in with Basic
curl -f https://...                                              fail (exit code 22) at 400 and above
</code></pre>
<p>Without <code>-f</code>, curl is content with every answer, also with a 500. A script must look at the status by itself.</p>
<p><code>Basic</code> only packs name and password as base64. That is no encryption, everybody can unpack it. Use it only over https.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110#name-status-codes" target="_blank" rel="noopener noreferrer">Status codes, in RFC 9110</a></li>
<li><a href="https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml" target="_blank" rel="noopener noreferrer">The official list of all codes, IANA</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status" target="_blank" rel="noopener noreferrer">Response status codes, MDN</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"http451",title:"The temperature at which pages burn",story:"Status 451 means: a court or a government forbids me to show you this. The number comes from Fahrenheit 451, the novel by Ray Bradbury about a world in which books are burned. It was approved in December 2015, and published as RFC 7725 in February 2016.",clue:"Ask the staff desk for a page with the number of Ray Bradbury's most famous novel: `/451`.",when:"sentLike(/desk\\.harbourline\\.lab\\/451 /)",link:["RFC 7725","https://www.rfc-editor.org/rfc/rfc7725"],clueHtml:"Ask the staff desk for a page with the number of Ray Bradbury&#39;s most famous novel: <code>/451</code>."},{id:"room404",title:"There was no room 404",story:"A famous story says that the first web server stood in room 404 at CERN, and that people came back with the words: room 404, file not found. Nice, and invented. The people who were there say that the number has no secret. The mistake simply got the next free number.",clue:"Look for the room: ask the staff desk for `/room-404`.",when:"sentLike(/\\/room-?404/)",link:["Room 404, CERN","https://wiki.cern.ch/index.php/Room_404"],clueHtml:"Look for the room: ask the staff desk for <code>/room-404</code>."},{id:"httpcat",title:"One cat for every number",story:"In December 2011 the developer Tomomi Imura made a joke: one cat photo for every status code. 404 hides, and 429 is far too many cats in one place. Within a few days half the internet had seen it. Many developers know the codes only because of the cats.",clue:"What does a cat say to 200? Ask the staff desk for `/cat`.",when:"sentLike(/\\/(cat|cats|kitten|meow)(\\?\\S*)? /)",link:["HTTP cats","https://http.cat/"],clueHtml:"What does a cat say to 200? Ask the staff desk for <code>/cat</code>."}]},{schema_version:1,id:"06-headers",title:"Headers, the small print",summary:"Headers choose the language, name the program and tell where you come from. One of them opens the door of the control room to anybody. Find it, and close it.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["http","headers","content negotiation","referer","user-agent","x-forwarded-for","nginx"],objectives:["Read and write headers with curl","Ask for a language and a format","Explain why no header from a client can be trusted","Repair a proxy that passes a forged address on"],standards:{rfc:["RFC 9110","RFC 7239"],cwe:["CWE-348","CWE-290","CWE-497"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"port01",ip:"10.20.4.32"},kits:["web"],apps:["terminal","tide","bench","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Paige: who opened the barrier?",body:"The barrier at gate 2 was opened on Sunday, with the code of this week. Only the control room can see that code, on port.harbourline.lab/control. You are signed in on that server, port01. Learn what headers can do, find the hole, and close it. Your sudo password is shellschool.",icon:"terminal"},web:{sites:["echo",{use:"port",nginx:`server {
    listen 80;
    server_name port.harbourline.lab;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name port.harbourline.lab;
    ssl_certificate /etc/ssl/certs/port.pem;
    ssl_certificate_key /etc/ssl/private/port.key;

    # the application of the port office listens on 9000
    location / {
        proxy_pass http://127.0.0.1:9000;
        proxy_set_header Host $host;
    }
}
`}],bench:{host:"port.harbourline.lab",port:443}}},checks:[{id:"powered",title:"Look at the headers of `https://port.harbourline.lab/`. Which program makes the pages behind the web server?",type:"answer_submitted",prompt:"Name and version",accept:["PHP/8.1.2","PHP 8.1.2","PHP"],see:{t:"Headers of the answer",id:"s-headers-of-the-answer"},near:[{k:"ans",v:"nginx",html:"nginx is the web server in front. Which program works behind it?"},{k:"ans",v:"nginx/1.24.0",html:"That is the web server in front. Look one line further down, at <code>x-powered-by</code>."}],hints:["<code>curl -I</code> shows only the headers.","Look for a name that begins with <code>x-</code>.","<code>x-powered-by</code> says <strong>PHP/8.1.2</strong>."],learnHtml:"Servers like to talk about themselves. <code>Server</code> names the web server in front. Another header often names the language that makes the pages, with its exact version. A tester writes both down first.",answer:{v:"PHP/8.1.2"},titleHtml:"Look at the headers of <code>https://port.harbourline.lab/</code>. Which program makes the pages behind the web server?"},{id:"own",title:"Send a header of your own invention, `X-Berth: 5`, to `https://echo.harbourline.lab/headers`",type:"simulated_state",condition:"rawLike(/\\nx-berth: ?5\\b/i)",see:{t:"What a header is",id:"s-what-a-header-is"},near:[{k:"cmd",re:"curl .*-h ",fl:"",html:"The option is a capital <code>-H</code>. The small one shows the help."},{k:"prog",name:"curl"}],hints:["With curl, the option is <code>-H</code>, followed by the whole line in quotes.","<code>-H &#39;X-Berth: 5&#39;</code>","<code>curl -H &#39;X-Berth: 5&#39; https://echo.harbourline.lab/headers</code>"],learnHtml:"A header is only a name, a colon and a value. Nobody has to give you permission for a new one. The echo server sends back what it received, so you can see that your line arrived.",answer:{cmds:["curl -H 'X-Berth: 5' https://echo.harbourline.lab/headers"]},titleHtml:"Send a header of your own invention, <code>X-Berth: 5</code>, to <code>https://echo.harbourline.lab/headers</code>"},{id:"json",title:"The page `/notice` exists in several formats. Ask for it as **JSON**, with the header `Accept`",type:"simulated_state",condition:"rawLike(/\\/notice [\\s\\S]*=>[\\s\\S]*content-type: application\\/json/i)",see:{t:"Asking for a version",id:"s-asking-for-a-version"},near:[{k:"if",cond:"rawLike(/\\/notice [\\s\\S]*=>[\\s\\S]* 406/)",html:"406 means that no version fits. Is it spelled <code>application/json</code>?"},{k:"cmd",re:"Content-Type:",fl:"",html:"<code>Content-Type</code> describes a body that you send. What you want to get is <code>Accept</code>."},{k:"prog",name:"curl"}],hints:["The name of the format is <code>application/json</code>.","<code>-H &#39;Accept: application/json&#39;</code>","<code>curl -H &#39;Accept: application/json&#39; https://port.harbourline.lab/notice</code>"],learnHtml:"People want a page, programs want data. With <code>Accept</code>, the client says which format it can read. The names are the same as in <code>Content-Type</code>.",answer:{cmds:["curl -H 'Accept: application/json' https://port.harbourline.lab/notice"]},titleHtml:"The page <code>/notice</code> exists in several formats. Ask for it as <strong>JSON</strong>, with the header <code>Accept</code>"},{id:"german",title:"Ask for the same page in **German**. What is its title?",type:"answer_submitted",prompt:"Title",accept:["Hinweis für Schiffe","Hinweis fuer Schiffe","Hinweis fur Schiffe"],see:{t:"Asking for a version",id:"s-asking-for-a-version"},near:[{k:"ans",v:"Notice to ships",html:"That is the English version. Did the header <code>Accept-Language: de</code> go with it?"}],hints:["The header is called <code>Accept-Language</code>.","Add <code>-H &#39;Accept-Language: de&#39;</code> to the command from before.","The title is <strong>Hinweis für Schiffe</strong>."],learnHtml:"Your browser sends your languages with every request. That is why many sites greet you in your own language, without asking. Languages have short codes: <code>en</code>, <code>de</code>, <code>fr</code>.",answer:{v:"Hinweis für Schiffe"},titleHtml:"Ask for the same page in <strong>German</strong>. What is its title?"},{id:"weights",title:"A browser sends `Accept-Language: it, en;q=0.5, fr;q=0.8`. In which language does the page come?",detail:"Try it. The answer is also in the header `Content-Language`",type:"answer_submitted",prompt:"Language",accept:["fr","french","français"],see:{t:"Asking for a version",id:"s-asking-for-a-version"},near:[{k:"ans",v:"en",html:"English has only 0.5. Somebody else has more."},{k:"ans",v:"it",html:"It is the first wish, but the server has no Italian version."}],hints:["Send exactly this header, in single quotes, and read the page.","No Italian here. Between English with 0.5 and French with 0.8, the higher number wins.","The page comes in <strong>fr</strong>, French."],learnHtml:"This visitor has three wishes with different weights. There is no Italian version. So the server takes the next best wish. Do not look at the order in the line, look at the numbers.",answer:{v:"fr"},titleHtml:"A browser sends <code>Accept-Language: it, en;q=0.5, fr;q=0.8</code>. In which language does the page come?",detailHtml:"Try it. The answer is also in the header <code>Content-Language</code>"},{id:"vary",title:"One address, many versions. Which header warns every cache about that?",type:"answer_submitted",prompt:"Header",accept:["vary","/^vary: ?accept/"],see:{t:"Asking for a version",id:"s-asking-for-a-version"},near:[{k:"ans",v:"content-language",html:"That is the language of this one version. Which header lists what the choice depends on?"},{k:"ans",v:"accept",html:"That is a part of the value. What is the name of the header?"}],hints:["<code>curl -I https://port.harbourline.lab/notice</code>","One header has the value <code>Accept, Accept-Language</code>.","It is called <strong>Vary</strong>."],learnHtml:"Many visitors share one cache. If it stored the German page under this address and gave it to everybody, there would be complaints. The server names the request headers that made a difference.",answer:{v:"vary"},titleHtml:"One address, many versions. Which header warns every cache about that?"},{id:"ref",title:"In Tidebrowser, open the port office and click `What we know about you`. Which header told the server the page that you came from?",type:"answer_submitted",prompt:"Header",accept:["referer"],see:{t:"Headers of the request",id:"s-headers-of-the-request"},near:[{k:"ans",v:"referrer",html:"That is the correct English word. But the header has an old spelling mistake. Look closely."},{k:"ans",v:"origin",html:"This one is sent with forms and scripts. After a click on a link, another one tells the page."}],hints:["Open the DevTools, click the last request, and read the request headers.","The value is <code>https://port.harbourline.lab/</code>. The page shows it in the row <code>You come from</code>.","The header is <strong>Referer</strong>, with a spelling mistake that is more than 30 years old."],learnHtml:"Nobody asked you, but your browser said where you came from. Sites use it for statistics. It can also give away addresses that nobody should see, for example the name of an internal page.",answer:{v:"referer"},titleHtml:"In Tidebrowser, open the port office and click <code>What we know about you</code>. Which header told the server the page that you came from?"},{id:"old",title:"Old terminals in the harbour get `/berths` as plain text. Pretend to be one: the program calls itself `Dockhand/1.3`",type:"simulated_state",condition:"rawLike(/\\nuser-agent: ?Dockhand\\/1[\\s\\S]*=>[\\s\\S]*BERTH 2 FREE/i)",see:{t:"Headers can lie",id:"s-headers-can-lie"},near:[{k:"if",cond:"rawLike(/GET \\/berths [\\s\\S]*=>[\\s\\S]*Free berths/i)",html:"That is the normal page. The name has to be <code>Dockhand/1.3</code>, with a capital D."},{k:"prog",name:"curl"}],hints:["curl has a short option for this header: <code>-A</code>.","The name must be <code>Dockhand/1.3</code>.","<code>curl -A &#39;Dockhand/1.3&#39; https://port.harbourline.lab/berths</code>"],learnHtml:"Some servers send another page to old programs. They recognise them by the name in <code>User-Agent</code>. A name costs nothing, so anybody can get the other version. Testers do this often: old versions are rarely looked after.",answer:{cmds:["curl -A 'Dockhand/1.3' https://port.harbourline.lab/berths"]},titleHtml:"Old terminals in the harbour get <code>/berths</code> as plain text. Pretend to be one: the program calls itself <code>Dockhand/1.3</code>"},{id:"only",title:"Ask for `/control`. Which address is allowed to see it?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.5"],see:{t:"The address of the visitor",id:"s-the-address-of-the-visitor"},near:[{k:"ans",v:"10.20.4.32",html:"That is you. Which address is allowed?"}],hints:["<code>curl https://port.harbourline.lab/control</code>","Read the sentence in the paragraph. There are two addresses.","Only the control room, <strong>10.20.4.5</strong>, may see it."],learnHtml:"Here is the page with the secret code. It refuses you, and it is too friendly: it tells you what it checks, and what it thinks who you are. Both help an attacker.",answer:{v:"10.20.4.5"},titleHtml:"Ask for <code>/control</code>. Which address is allowed to see it?"},{id:"forge",title:"The program believes the header `X-Forwarded-For`. Claim to be the control room. What is the barrier code?",type:"answer_submitted",prompt:"Code",accept:["tern-58"],see:{t:"The address of the visitor",id:"s-the-address-of-the-visitor"},near:[{k:"ans",v:"10.20.4.5",html:"That is the address that you claim to have. What does the page show then?"}],hints:["It is a header like every other: <code>-H &#39;X-Forwarded-For: ...&#39;</code>.","Write the address of the control room as the value.","<code>curl -H &#39;X-Forwarded-For: 10.20.4.5&#39; https://port.harbourline.lab/control</code> shows the code <strong>tern-58</strong>."],learnHtml:"The application cannot see who really connects, because nginx stands in front. So it reads the address from a header. Nobody thought about a visitor who writes this header himself.",answer:{v:"tern-58"},titleHtml:"The program believes the header <code>X-Forwarded-For</code>. Claim to be the control room. What is the barrier code?"},{id:"fix",title:"Close the hole: in `/etc/nginx/sites-available/port`, let nginx overwrite `X-Forwarded-For` with the real address, and reload",detail:"The directive is `proxy_set_header`, the variable `$remote_addr`",type:"simulated_state",condition:'has(/etc/nginx/sites-available/port, /location\\s+\\/\\s*\\{[^}]*\\n\\s*proxy_set_header\\s+X-Forwarded-For\\s+"?\\$remote_addr"?\\s*;/i) && unit-reloaded == nginx.service || has(/etc/nginx/sites-available/port, /location\\s+\\/\\s*\\{[^}]*\\n\\s*proxy_set_header\\s+X-Forwarded-For\\s+"?\\$remote_addr"?\\s*;/i) && unit-restarted == nginx.service || has(/etc/nginx/sites-available/port, /^\\s*proxy_set_header\\s+X-Forwarded-For\\s+"?\\$remote_addr"?\\s*;/mi) && !has(/etc/nginx/sites-available/port, /location\\s+\\/\\s*\\{[^}]*\\n\\s*proxy_set_header/i) && unit-reloaded == nginx.service || has(/etc/nginx/sites-available/port, /^\\s*proxy_set_header\\s+X-Forwarded-For\\s+"?\\$remote_addr"?\\s*;/mi) && !has(/etc/nginx/sites-available/port, /location\\s+\\/\\s*\\{[^}]*\\n\\s*proxy_set_header/i) && unit-restarted == nginx.service',see:{t:"Changing nginx",id:"s-changing-nginx"},near:[{k:"if",cond:"has(/etc/nginx/sites-available/port, /proxy_add_x_forwarded_for/)",html:"This variable keeps the lie of the visitor in front, and the application reads the first address. Use <code>$remote_addr</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/port, /^\\s*proxy_set_header\\s+X-Forwarded-For/mi) && !has(/etc/nginx/sites-available/port, /location\\s+\\/\\s*\\{[^}]*X-Forwarded-For/i)",html:"Your line stands in the block <code>server</code>. But <code>location /</code> has a <code>proxy_set_header</code> of its own, so it forgets those of the server. Move your line into <code>location /</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/port, /X-Forwarded-For\\s+\\$remote_addr\\s*;/i)",html:"The file looks good. Now nginx has to read it: <code>sudo systemctl reload nginx</code>."},{k:"if",cond:"nginx-test == bad",html:"<code>nginx -t</code> found a mistake. It tells you the line. Is there a semicolon at the end?"},{k:"prog",name:"nginx"}],hints:["Open the file with <code>sudo nano /etc/nginx/sites-available/port</code>. The new line belongs into the block <code>location /</code>, under the other <code>proxy_set_header</code>.","<code>proxy_set_header X-Forwarded-For $remote_addr;</code>, with the semicolon. Then <code>sudo nginx -t</code>.","Then <code>sudo systemctl reload nginx</code>. Without it, nginx still uses the old settings."],learnHtml:"nginx knows the real address of every visitor. It is in the variable <code>$remote_addr</code>. If nginx writes this value into the header, whatever the visitor sent is gone before the application reads it.",answer:{cmds:["sudo sed -i 's/^ *proxy_set_header Host .*/&\\n        proxy_set_header X-Forwarded-For $remote_addr;/' /etc/nginx/sites-available/port","sudo nginx -t","sudo systemctl reload nginx"]},titleHtml:"Close the hole: in <code>/etc/nginx/sites-available/port</code>, let nginx overwrite <code>X-Forwarded-For</code> with the real address, and reload",detailHtml:"The directive is <code>proxy_set_header</code>, the variable <code>$remote_addr</code>"},{id:"proof",title:"Try the trick again, and see that it is refused now",type:"simulated_state",condition:"rawLike(/x-forwarded-for: ?10\\.20\\.4\\.5\\b[\\s\\S]*=>[\\s\\S]* 403[\\s\\S]*You are 10\\.20\\.4\\.32/i)",after:"fix",see:{t:"The address of the visitor",id:"s-the-address-of-the-visitor"},near:[{k:"if",cond:"rawLike(/10\\.20\\.4\\.5\\b[\\s\\S]*=>[\\s\\S]*tern-58/i)",html:"If you still see the code, nginx did not read the new file. Run <code>sudo nginx -t</code>, then reload."},{k:"prog",name:"curl"}],hints:["The same command as before, arrow up helps.","<code>curl -i -H &#39;X-Forwarded-For: 10.20.4.5&#39; https://port.harbourline.lab/control</code>"],learnHtml:"A repair without a test is only a hope. Do the attack once more. The answer should be 403, with your real address in the text.",answer:{cmds:["curl -i -H 'X-Forwarded-For: 10.20.4.5' https://port.harbourline.lab/control"]},titleHtml:"Try the trick again, and see that it is refused now"},{id:"hide",title:"The world does not need to know the version of PHP. Remove the header `X-Powered-By` with `proxy_hide_header`",type:"simulated_state",condition:"has(/etc/nginx/sites-available/port, /^\\s*proxy_hide_header\\s+X-Powered-By\\s*;/mi) && rawLike(/^(HEAD|GET) \\/\\S* [\\s\\S]*=>\\n(?![\\s\\S]*x-powered-by)[\\s\\S]*nginx/i)",detail:"Then look at the headers again with `curl -I`",see:{t:"Changing nginx",id:"s-changing-nginx"},near:[{k:"if",cond:"has(/etc/nginx/sites-available/port, /proxy_hide_header\\s+X-Powered-By\\s*;/i)",html:"The file is right. Reload nginx, and then ask for the headers with <code>curl -I https://port.harbourline.lab/</code>."},{k:"prog",name:"nginx"}],hints:["The line is <code>proxy_hide_header X-Powered-By;</code>, in the same block <code>location /</code>.","Test, reload, then <code>curl -I https://port.harbourline.lab/</code>.","<code>sudo nano /etc/nginx/sites-available/port</code>, add the line, <code>sudo nginx -t</code>, <code>sudo systemctl reload nginx</code>, <code>curl -I https://port.harbourline.lab/</code>"],learnHtml:"The version of PHP is of no use to a visitor. nginx can take a header out of the answer. Remember the reload, and then look at the result with your own eyes.",answer:{cmds:["sudo sed -i 's/^ *proxy_pass .*/&\\n        proxy_hide_header X-Powered-By;/' /etc/nginx/sites-available/port","sudo nginx -t && sudo systemctl reload nginx","curl -I https://port.harbourline.lab/"]},titleHtml:"The world does not need to know the version of PHP. Remove the header <code>X-Powered-By</code> with <code>proxy_hide_header</code>",detailHtml:"Then look at the headers again with <code>curl -I</code>"}],flags:[],quiz:[{id:"q1",prompt:"Does it matter if you write `content-type` or `Content-Type`?",options:["No, case does not matter in names","Yes, the server compares the names letter by letter","Only with HTTP/1.1, because HTTP/2 has no names","Only in requests, because answers are always small"],correct:0,explanation:"HTTP/2 and HTTP/3 even send all names in small letters. The value is another matter: there, it can count.",promptHtml:"Does it matter if you write <code>content-type</code> or <code>Content-Type</code>?",optionsHtml:["No, case does not matter in names","Yes, the server compares the names letter by letter","Only with HTTP/1.1, because HTTP/2 has no names","Only in requests, because answers are always small"],explHtml:"HTTP/2 and HTTP/3 even send all names in small letters. The value is another matter: there, it can count."},{id:"q2",prompt:"What does `q=0.8` mean in `Accept-Language: de, en;q=0.8`?",options:["English is fine too, but German is better","The visitor has a language level of 80 percent","80 percent of the page should be in English","The server should wait"],correct:0,explanation:"q is the weight, from 0 to 1. Without q it is 1. The order in the line does not count, the weights do.",promptHtml:"What does <code>q=0.8</code> mean in <code>Accept-Language: de, en;q=0.8</code>?",optionsHtml:["English is fine too, but German is better","The visitor has a language level of 80 percent","80 percent of the page should be in English","The server should wait"],explHtml:"q is the weight, from 0 to 1. Without q it is 1. The order in the line does not count, the weights do."},{id:"q3",prompt:"A page may be read only by visitors whose `User-Agent` says that they are the staff app. How good is this protection?",options:["Good, but only if the page is sent over HTTPS","Good against robots","Worthless, anybody can write that","Good, as long as the name of the app stays secret"],correct:2,explanation:"Every header of a request comes from the client. HTTPS protects it on the way, but the client can still lie.",promptHtml:"A page may be read only by visitors whose <code>User-Agent</code> says that they are the staff app. How good is this protection?",optionsHtml:["Good, but only if the page is sent over HTTPS","Good against robots","Worthless, anybody can write that","Good, as long as the name of the app stays secret"],explHtml:"Every header of a request comes from the client. HTTPS protects it on the way, but the client can still lie."},{id:"q4",prompt:"When may a server believe `X-Forwarded-For`?",options:["If the address in it belongs to a private network","If its own proxy has overwritten it, and there is no way around it","Always, because the browser cannot change this header","Never, because the header is not in any standard"],correct:1,explanation:"The first proxy that you control must delete or overwrite what the client sent. Then the value is as good as your proxy.",promptHtml:"When may a server believe <code>X-Forwarded-For</code>?",optionsHtml:["If the address in it belongs to a private network","If its own proxy has overwritten it, and there is no way around it","Always, because the browser cannot change this header","Never, because the header is not in any standard"],explHtml:"The first proxy that you control must delete or overwrite what the client sent. Then the value is as good as your proxy."},{id:"q5",prompt:"Why do many sites remove `X-Powered-By`?",options:["Browsers warn about it","It makes the site slower","It helps an attacker to choose his tools","It is not allowed by the rules for private data"],correct:2,explanation:"Hiding a version repairs nothing, so updates come first. But there is no reason to help a stranger who searches for old versions.",promptHtml:"Why do many sites remove <code>X-Powered-By</code>?",optionsHtml:["Browsers warn about it","It makes the site slower","It helps an attacker to choose his tools","It is not allowed by the rules for private data"],explHtml:"Hiding a version repairs nothing, so updates come first. But there is no reason to help a stranger who searches for old versions."}],groups:[{title:"Read the small print",checks:["powered","own"]},{title:"One address, many versions",checks:["json","german","weights","vary"]},{title:"What clients say about themselves",checks:["ref","old"]},{title:"The hole",checks:["only","forge"]},{title:"Close it",checks:["fix","proof","hide"]}],walk:`<ol>
<li><code>curl -I https://port.harbourline.lab/</code></li>
<li><code>curl -H &#39;X-Berth: 5&#39; https://echo.harbourline.lab/headers</code></li>
<li><code>curl -H &#39;Accept: application/json&#39; https://port.harbourline.lab/notice</code></li>
<li>Add <code>-H &#39;Accept-Language: de&#39;</code>.</li>
<li>The same with the line from the task.</li>
<li><code>curl -I https://port.harbourline.lab/notice</code></li>
<li>Click in Tidebrowser, and read the request headers in the DevTools.</li>
<li><code>curl -A &#39;Dockhand/1.3&#39; https://port.harbourline.lab/berths</code></li>
<li><code>curl https://port.harbourline.lab/control</code></li>
<li><code>curl -H &#39;X-Forwarded-For: 10.20.4.5&#39; https://port.harbourline.lab/control</code></li>
<li>Add the line with <code>proxy_set_header</code>, test, reload.</li>
<li>Repeat number 10.</li>
<li>Add <code>proxy_hide_header X-Powered-By;</code>, reload, and look with <code>curl -I</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The most important headers of requests and answers</li>
<li>How a browser and a server agree on language and format</li>
<li>What your browser tells every site about you</li>
<li>Why no header from a client can be trusted, and what that means for <code>X-Forwarded-For</code></li>
</ul>
<h2 id="s-what-a-header-is">What a header is</h2>
<p>A header is one line: a name, a colon, a value.</p>
<pre><code>Content-Type: text/html; charset=utf-8
</code></pre>
<ul>
<li>Upper and lower case do not matter in the <strong>name</strong>. HTTP/2 and HTTP/3 send all names in small letters.</li>
<li>Many values have a main part and <strong>parameters</strong> behind a semicolon.</li>
<li>Some headers hold a list, separated by commas. They may also appear on several lines, with the same meaning. The exception is <code>Set-Cookie</code>: every cookie has its own line.</li>
<li>Unknown headers are ignored. So anybody can invent one. In the past, invented names began with <code>X-</code>. This rule was given up in 2012 (RFC 6648), but the old names are still here.</li>
</ul>
<p>With curl:</p>
<pre><code>curl -H &#39;X-Berth: 5&#39; https://echo.harbourline.lab/headers     add one
curl -H &#39;Accept: application/json&#39; https://...               replace one that curl sends
curl -H &#39;User-Agent:&#39; https://...                            send without it
curl -I https://...                                           see only the headers of the answer
</code></pre>
<h2 id="s-headers-of-the-request">Headers of the request</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Header</th>
<th>Says</th>
</tr>
</thead>
<tbody><tr>
<td><code>Host</code></td>
<td>Which site do I want?</td>
</tr>
<tr>
<td><code>User-Agent</code></td>
<td>Which program am I?</td>
</tr>
<tr>
<td><code>Accept</code></td>
<td>Which formats can I read?</td>
</tr>
<tr>
<td><code>Accept-Language</code></td>
<td>Which languages do I like?</td>
</tr>
<tr>
<td><code>Accept-Encoding</code></td>
<td>Which compression can I unpack?</td>
</tr>
<tr>
<td><code>Referer</code></td>
<td>From which page do I come?</td>
</tr>
<tr>
<td><code>Authorization</code>, <code>Cookie</code></td>
<td>Who am I?</td>
</tr>
<tr>
<td><code>Content-Type</code>, <code>Content-Length</code></td>
<td>What is in my body, and how long is it?</td>
</tr>
</tbody></table></div>
<p><code>Referer</code> is spelled wrong. The correct word is referrer. The mistake was in the standard, and nobody could repair it later.</p>
<p>With these lines your browser tells a lot: your language, your system, and the page before. If the address of that page contains something secret, the next site can read it. Modern browsers therefore send only the name of the site to strangers, not the whole address.</p>
<h2 id="s-headers-of-the-answer">Headers of the answer</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Header</th>
<th>Says</th>
</tr>
</thead>
<tbody><tr>
<td><code>Content-Type</code></td>
<td>What kind of data is this?</td>
</tr>
<tr>
<td><code>Content-Length</code></td>
<td>How many bytes?</td>
</tr>
<tr>
<td><code>Content-Language</code>, <code>Content-Encoding</code></td>
<td>In which language, how compressed?</td>
</tr>
<tr>
<td><code>Date</code>, <code>Last-Modified</code></td>
<td>When was it sent, when was it changed? Always in GMT</td>
</tr>
<tr>
<td><code>Location</code></td>
<td>Go there</td>
</tr>
<tr>
<td><code>Set-Cookie</code></td>
<td>Keep this, and send it back</td>
</tr>
<tr>
<td><code>Cache-Control</code>, <code>ETag</code>, <code>Vary</code></td>
<td>How long may you keep it?</td>
</tr>
<tr>
<td><code>Server</code>, <code>X-Powered-By</code></td>
<td>Which programs work here?</td>
</tr>
</tbody></table></div>
<p>The last two are gifts for an attacker. <code>X-Powered-By: PHP/8.1.2</code> saves him the search for the right list of known holes. Hiding it does not make an old version safe. It makes the search slower.</p>
<h2 id="s-asking-for-a-version">Asking for a version</h2>
<p>One address can have several versions, for example a page in English and in German. The client says what it likes, and the server chooses. This is called <strong>content negotiation</strong>.</p>
<pre><code>Accept-Language: it, en;q=0.5, fr;q=0.8
</code></pre>
<p>The letter <strong>q</strong> is a weight from 0 to 1. Without a q, it is 1. This visitor likes Italian best, then French, then English. The order in the line does not matter.</p>
<p>If nothing fits, a server may send its standard version, or answer <strong>406 Not Acceptable</strong>.</p>
<p>A cache between you and the server must know that one address has several versions. Otherwise a visitor from France gets the German page of the visitor before. The header <code>Vary</code> lists the request headers that the answer depends on:</p>
<pre><code>Vary: Accept, Accept-Language
</code></pre>
<h2 id="s-headers-can-lie">Headers can lie</h2>
<p><strong>Everything in a request was written by the client.</strong> HTTPS makes sure that nobody changes it on the way. It does not make sure that it is true.</p>
<ul>
<li><code>User-Agent: Dockhand/1.3</code> costs a few letters.</li>
<li><code>Referer</code> can be any address, or missing.</li>
<li><code>X-Forwarded-For</code> needs a closer look.</li>
</ul>
<h2 id="s-the-address-of-the-visitor">The address of the visitor</h2>
<p>A program behind a proxy has a problem. All connections come from the proxy, so all visitors seem to have the same address. The proxy helps, and writes the real address into a header:</p>
<pre><code>visitor 10.20.4.44  -&gt;  nginx  -&gt;  application
                        X-Forwarded-For: 10.20.4.44
</code></pre>
<p>If there are several proxies, each adds an address at the <strong>end</strong> of the list. <code>X-Forwarded-For</code> is a habit, not a standard. The standard is called <code>Forwarded</code> (RFC 7239), and it is used less.</p>
<p>Now think like a tester. What happens if the visitor sends this header himself?</p>
<pre><code>curl -H &#39;X-Forwarded-For: 10.20.4.5&#39; https://port.harbourline.lab/control
</code></pre>
<p>nginx passes unknown headers on without looking. If the application believes the first address in the list, the visitor can be anybody. He passes filters, he blames others in the log, and he gets around a limit of tries per address.</p>
<p><strong>The repair.</strong> The first proxy that belongs to you must overwrite the header with what it really sees:</p>
<pre><code>location / {
    proxy_pass http://127.0.0.1:9000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $remote_addr;
}
</code></pre>
<p>In many guides you find <code>$proxy_add_x_forwarded_for</code> instead. This variable <strong>keeps</strong> what the client sent, and adds the real address at the end. It is right only if the application reads the list from the end, and knows how many proxies are yours.</p>
<p>And an address alone is a weak key. The control room should also need a password.</p>
<h2 id="s-changing-nginx">Changing nginx</h2>
<ol>
<li>Edit the file: <code>sudo nano /etc/nginx/sites-available/port</code>. Save with Ctrl+O and Enter, leave with Ctrl+X.</li>
<li>Test it: <code>sudo nginx -t</code></li>
<li>Let nginx read it again: <code>sudo systemctl reload nginx</code></li>
</ol>
<p>Without step 3, nothing changes. Helpful lines for headers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>proxy_set_header Name value;</code></td>
<td>Changes the <strong>request</strong> on its way to the application</td>
</tr>
<tr>
<td><code>proxy_hide_header Name;</code></td>
<td>Removes a header from the <strong>answer</strong></td>
</tr>
<tr>
<td><code>add_header Name value;</code></td>
<td>Adds one to the answer</td>
</tr>
</tbody></table></div>
<p>One trap: if a <code>location</code> has a <code>proxy_set_header</code> of its own, it forgets all those of the <code>server</code> around it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers" target="_blank" rel="noopener noreferrer">HTTP headers, MDN</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Forwarded-For" target="_blank" rel="noopener noreferrer">X-Forwarded-For, with its dangers, MDN</a></li>
<li><a href="https://nginx.org/en/docs/http/ngx_http_proxy_module.html" target="_blank" rel="noopener noreferrer">ngx_http_proxy_module, nginx</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"misspelled",title:"The most repeated spelling mistake",story:"The header Referer is missing an r. In March 1995 the people who made HTTP talked about it on their mailing list. Roy Fielding remarked that the spelling program understood neither one anyway. So the mistake stayed. Today it is sent billions of times a day, and nobody can correct it.",clue:"Try to correct the world: send the header with the right spelling, `Referrer`.",when:"rawLike(/\\nreferrer: ?\\S/i)",link:["The message of 1995","https://lists.w3.org/Archives/Public/ietf-http-wg-old/1995JanApr/0109.html"],clueHtml:"Try to correct the world: send the header with the right spelling, <code>Referrer</code>."},{id:"clacks",title:"A name that keeps travelling",story:"In the Discworld novels, messages travel through towers called clacks. The name of a dead operator is sent up and down the line, so that he is not forgotten. When the author Terry Pratchett died in 2015, thousands of sites began to send a header with his name. Many still do.",clue:"Send the header `X-Clacks-Overhead: GNU Terry Pratchett`. It means: pass it on, do not log it, turn it around at the end.",when:"rawLike(/x-clacks-overhead: ?GNU \\S/i)",link:["GNU Terry Pratchett","https://wiki.lspace.org/GNU_Terry_Pratchett"],clueHtml:"Send the header <code>X-Clacks-Overhead: GNU Terry Pratchett</code>. It means: pass it on, do not log it, turn it around at the end."},{id:"dnt",title:"Please do not follow me",story:"From 2011 on, browsers could say DNT: 1, do not track me. No law forced the sites to listen, and almost none did. Worse: because few people switched it on, the wish itself made them easier to recognise. Safari removed it in 2019, Firefox in 2025.",clue:"Send the most ignored wish of the web: `DNT: 1`.",when:"rawLike(/\\ndnt: ?1/i)",link:["The header DNT, MDN","https://developer.mozilla.org/docs/Web/HTTP/Headers/DNT"],clueHtml:"Send the most ignored wish of the web: <code>DNT: 1</code>."}]},{schema_version:1,id:"07-bodies",title:"Bodies: forms, JSON and uploads",summary:"Martin wants to send a damage report, and every try fails with another number. Learn the three ways to pack data, and how a server checks what you send.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["http","forms","json","multipart","uploads","charset","content-type"],objectives:["Send a form and JSON and a file with curl","Read a multipart body","Explain 413, 415 and 422","Find a wrong character set"],standards:{rfc:["RFC 9110","RFC 7578","RFC 8259"],cwe:["CWE-434","CWE-20"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["terminal","tide","bench","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Martin: nobody takes my report",body:"I have a damage report for shipment HL-4402, and I want to send it with a script to drop.harbourline.lab. I get 415, then 422, then 413. What do they want from me? The files are in your folder Documents.",icon:"terminal"},files:[{path:"/home/learner/Documents/damage.txt",age:1,content:`Damage report, shipment HL-4402
===============================
Date:      17 November 2026
Written by: Martin
What:      one crate of enamel mugs, corner pushed in
Mugs:      3 of 310 broken
Photos:    none
`},{path:"/home/learner/Documents/all-shipments.csv",age:2,content:`number,from,to,kg,remark
HL-3000,Leith,Bergen,753,checked by Martin
HL-3001,Bergen,Gdansk,398,checked by Martin
HL-3002,Hull,Hull,898,checked by Martin
HL-3003,Hamburg,Leith,1423,checked by Martin
HL-3004,Gdansk,Hamburg,188,checked by Martin
HL-3005,Leith,Bergen,238,checked by Martin
HL-3006,Bergen,Gdansk,1771,checked by Martin
HL-3007,Hull,Hull,1187,checked by Martin
HL-3008,Hamburg,Leith,282,checked by Martin
HL-3009,Gdansk,Hamburg,838,checked by Martin
HL-3010,Leith,Bergen,1283,checked by Martin
HL-3011,Bergen,Gdansk,208,checked by Martin
HL-3012,Hull,Hull,1953,checked by Martin
HL-3013,Hamburg,Leith,1129,checked by Martin
HL-3014,Gdansk,Hamburg,529,checked by Martin
HL-3015,Leith,Bergen,166,checked by Martin
HL-3016,Bergen,Gdansk,266,checked by Martin
HL-3017,Hull,Hull,978,checked by Martin
HL-3018,Hamburg,Leith,946,checked by Martin
HL-3019,Gdansk,Hamburg,233,checked by Martin
HL-3020,Leith,Bergen,582,checked by Martin
HL-3021,Bergen,Gdansk,275,checked by Martin
HL-3022,Hull,Hull,1218,checked by Martin
HL-3023,Hamburg,Leith,959,checked by Martin
HL-3024,Gdansk,Hamburg,211,checked by Martin
HL-3025,Leith,Bergen,1783,checked by Martin
HL-3026,Bergen,Gdansk,1248,checked by Martin
HL-3027,Hull,Hull,343,checked by Martin
HL-3028,Hamburg,Leith,547,checked by Martin
HL-3029,Gdansk,Hamburg,1381,checked by Martin
HL-3030,Leith,Bergen,1374,checked by Martin
HL-3031,Bergen,Gdansk,1283,checked by Martin
HL-3032,Hull,Hull,216,checked by Martin
HL-3033,Hamburg,Leith,1271,checked by Martin
HL-3034,Gdansk,Hamburg,1289,checked by Martin
HL-3035,Leith,Bergen,902,checked by Martin
HL-3036,Bergen,Gdansk,191,checked by Martin
HL-3037,Hull,Hull,542,checked by Martin
HL-3038,Hamburg,Leith,185,checked by Martin
HL-3039,Gdansk,Hamburg,1230,checked by Martin
HL-3040,Leith,Bergen,1848,checked by Martin
HL-3041,Bergen,Gdansk,362,checked by Martin
HL-3042,Hull,Hull,683,checked by Martin
HL-3043,Hamburg,Leith,948,checked by Martin
HL-3044,Gdansk,Hamburg,385,checked by Martin
HL-3045,Leith,Bergen,1197,checked by Martin
HL-3046,Bergen,Gdansk,331,checked by Martin
HL-3047,Hull,Hull,1259,checked by Martin
HL-3048,Hamburg,Leith,721,checked by Martin
HL-3049,Gdansk,Hamburg,1237,checked by Martin
HL-3050,Leith,Bergen,1761,checked by Martin
HL-3051,Bergen,Gdansk,1486,checked by Martin
HL-3052,Hull,Hull,460,checked by Martin
HL-3053,Hamburg,Leith,301,checked by Martin
HL-3054,Gdansk,Hamburg,1281,checked by Martin
HL-3055,Leith,Bergen,1259,checked by Martin
HL-3056,Bergen,Gdansk,1398,checked by Martin
HL-3057,Hull,Hull,474,checked by Martin
HL-3058,Hamburg,Leith,852,checked by Martin
HL-3059,Gdansk,Hamburg,289,checked by Martin
HL-3060,Leith,Bergen,1211,checked by Martin
HL-3061,Bergen,Gdansk,1548,checked by Martin
HL-3062,Hull,Hull,218,checked by Martin
HL-3063,Hamburg,Leith,1245,checked by Martin
HL-3064,Gdansk,Hamburg,212,checked by Martin
HL-3065,Leith,Bergen,1357,checked by Martin
HL-3066,Bergen,Gdansk,511,checked by Martin
HL-3067,Hull,Hull,1106,checked by Martin
HL-3068,Hamburg,Leith,1483,checked by Martin
HL-3069,Gdansk,Hamburg,1178,checked by Martin
HL-3070,Leith,Bergen,965,checked by Martin
HL-3071,Bergen,Gdansk,1681,checked by Martin
HL-3072,Hull,Hull,733,checked by Martin
HL-3073,Hamburg,Leith,1043,checked by Martin
HL-3074,Gdansk,Hamburg,1289,checked by Martin
HL-3075,Leith,Bergen,1981,checked by Martin
HL-3076,Bergen,Gdansk,1018,checked by Martin
HL-3077,Hull,Hull,830,checked by Martin
HL-3078,Hamburg,Leith,703,checked by Martin
HL-3079,Gdansk,Hamburg,598,checked by Martin
HL-3080,Leith,Bergen,1716,checked by Martin
HL-3081,Bergen,Gdansk,458,checked by Martin
HL-3082,Hull,Hull,1521,checked by Martin
HL-3083,Hamburg,Leith,1687,checked by Martin
HL-3084,Gdansk,Hamburg,589,checked by Martin
HL-3085,Leith,Bergen,257,checked by Martin
HL-3086,Bergen,Gdansk,1266,checked by Martin
HL-3087,Hull,Hull,704,checked by Martin
HL-3088,Hamburg,Leith,1165,checked by Martin
HL-3089,Gdansk,Hamburg,1103,checked by Martin
HL-3090,Leith,Bergen,1882,checked by Martin
HL-3091,Bergen,Gdansk,793,checked by Martin
HL-3092,Hull,Hull,1583,checked by Martin
HL-3093,Hamburg,Leith,1009,checked by Martin
HL-3094,Gdansk,Hamburg,679,checked by Martin
HL-3095,Leith,Bergen,1337,checked by Martin
HL-3096,Bergen,Gdansk,239,checked by Martin
HL-3097,Hull,Hull,331,checked by Martin
HL-3098,Hamburg,Leith,1138,checked by Martin
HL-3099,Gdansk,Hamburg,946,checked by Martin
HL-3100,Leith,Bergen,427,checked by Martin
HL-3101,Bergen,Gdansk,1640,checked by Martin
HL-3102,Hull,Hull,790,checked by Martin
HL-3103,Hamburg,Leith,401,checked by Martin
HL-3104,Gdansk,Hamburg,1091,checked by Martin
HL-3105,Leith,Bergen,953,checked by Martin
HL-3106,Bergen,Gdansk,170,checked by Martin
HL-3107,Hull,Hull,1458,checked by Martin
HL-3108,Hamburg,Leith,248,checked by Martin
HL-3109,Gdansk,Hamburg,1655,checked by Martin
HL-3110,Leith,Bergen,1232,checked by Martin
HL-3111,Bergen,Gdansk,1263,checked by Martin
HL-3112,Hull,Hull,1706,checked by Martin
HL-3113,Hamburg,Leith,1882,checked by Martin
HL-3114,Gdansk,Hamburg,1765,checked by Martin
HL-3115,Leith,Bergen,732,checked by Martin
HL-3116,Bergen,Gdansk,786,checked by Martin
HL-3117,Hull,Hull,1513,checked by Martin
HL-3118,Hamburg,Leith,807,checked by Martin
HL-3119,Gdansk,Hamburg,1307,checked by Martin
HL-3120,Leith,Bergen,1107,checked by Martin
HL-3121,Bergen,Gdansk,1277,checked by Martin
HL-3122,Hull,Hull,1722,checked by Martin
HL-3123,Hamburg,Leith,1024,checked by Martin
HL-3124,Gdansk,Hamburg,230,checked by Martin
HL-3125,Leith,Bergen,1810,checked by Martin
HL-3126,Bergen,Gdansk,281,checked by Martin
HL-3127,Hull,Hull,642,checked by Martin
HL-3128,Hamburg,Leith,1060,checked by Martin
HL-3129,Gdansk,Hamburg,1517,checked by Martin
HL-3130,Leith,Bergen,1450,checked by Martin
HL-3131,Bergen,Gdansk,223,checked by Martin
HL-3132,Hull,Hull,214,checked by Martin
HL-3133,Hamburg,Leith,1587,checked by Martin
HL-3134,Gdansk,Hamburg,1526,checked by Martin
HL-3135,Leith,Bergen,724,checked by Martin
HL-3136,Bergen,Gdansk,1415,checked by Martin
HL-3137,Hull,Hull,1273,checked by Martin
HL-3138,Hamburg,Leith,1485,checked by Martin
HL-3139,Gdansk,Hamburg,1773,checked by Martin
HL-3140,Leith,Bergen,1002,checked by Martin
HL-3141,Bergen,Gdansk,672,checked by Martin
HL-3142,Hull,Hull,1557,checked by Martin
HL-3143,Hamburg,Leith,880,checked by Martin
HL-3144,Gdansk,Hamburg,1906,checked by Martin
HL-3145,Leith,Bergen,1459,checked by Martin
HL-3146,Bergen,Gdansk,800,checked by Martin
HL-3147,Hull,Hull,136,checked by Martin
HL-3148,Hamburg,Leith,1035,checked by Martin
HL-3149,Gdansk,Hamburg,817,checked by Martin
`}],web:{sites:[{use:"drop",max:5e3},"echo","api"],bench:{host:"echo.harbourline.lab",port:443}}},checks:[{id:"type",title:"Send `name=Martin&port=Leith` to `https://echo.harbourline.lab/echo` with `-d`. Which `Content-Type` does curl write?",type:"answer_submitted",prompt:"Content-Type",accept:["application/x-www-form-urlencoded"],see:{t:"Forms",id:"s-forms"},near:[{k:"ans",v:"application/json",html:"That is the type of the answer. What did you send? Look into the part <code>headers</code>."},{k:"prog",name:"curl"}],hints:["<code>curl -d &#39;name=Martin&amp;port=Leith&#39; https://echo.harbourline.lab/echo</code>","Search in the part <code>headers</code> for <code>Content-Type</code>.","It is <strong>application/x-www-form-urlencoded</strong>."],learnHtml:"This is what a browser sends when you press the button of a simple form: all fields in one line. The echo server shows you how it arrived, with every header. Look for the type that curl has written.",answer:{v:"application/x-www-form-urlencoded"},titleHtml:"Send <code>name=Martin&amp;port=Leith</code> to <code>https://echo.harbourline.lab/echo</code> with <code>-d</code>. Which <code>Content-Type</code> does curl write?"},{id:"amp",title:"Send the field `text` with the value `rope & tape`, so that it arrives in one piece",detail:"Also to `/echo`",type:"simulated_state",condition:"rawLike(/\\n\\ntext=rope(%20|\\+)%26(%20|\\+)tape/i)",see:{t:"Forms",id:"s-forms"},near:[{k:"if",cond:"rawLike(/\\n\\ntext=rope & tape/)",html:"The body went out as it was, and two fields arrived. Let curl encode it with <code>--data-urlencode</code>."},{k:"prog",name:"curl"}],hints:["curl can encode for you. The option begins with <code>--data-</code>.","<code>--data-urlencode &#39;text=rope &amp; tape&#39;</code>","<code>curl --data-urlencode &#39;text=rope &amp; tape&#39; https://echo.harbourline.lab/echo</code>"],learnHtml:"The sign &amp; separates two fields. If it is a part of the text, it has to be encoded, or the server cuts your text in two. Try it with <code>-d</code> first, and look at <code>form</code> in the answer.",answer:{cmds:["curl --data-urlencode 'text=rope & tape' https://echo.harbourline.lab/echo"]},titleHtml:"Send the field <code>text</code> with the value <code>rope &amp; tape</code>, so that it arrives in one piece",detailHtml:"Also to <code>/echo</code>"},{id:"get",title:"Search forms put their fields into the address. Send `port=Leith` with `GET` to `/search` on the same server",detail:"Use `-d` or `--data-urlencode`, and one more option",type:"simulated_state",condition:"sentLike(/ GET \\S+echo\\.harbourline\\.lab\\/search\\?(\\S*&)?port=Leith/)",see:{t:"Forms",id:"s-forms"},near:[{k:"if",cond:"sentLike(/ POST \\S+\\/search/)",html:"That was a POST. Add the option <code>-G</code>."},{k:"prog",name:"curl"}],hints:["<code>-d</code> alone sends a POST. The option <code>-G</code> moves the data into the address.","The server is <code>echo.harbourline.lab</code>, the path is <code>/search</code>.","<code>curl -G -d &#39;port=Leith&#39; https://echo.harbourline.lab/search</code>"],learnHtml:"Some forms only ask a question, for example a search. They use GET, and the fields stand in the address. So you can save the result as a bookmark. curl does the same with one capital letter.",answer:{cmds:["curl -G -d 'port=Leith' https://echo.harbourline.lab/search"]},titleHtml:"Search forms put their fields into the address. Send <code>port=Leith</code> with <code>GET</code> to <code>/search</code> on the same server",detailHtml:"Use <code>-d</code> or <code>--data-urlencode</code>, and one more option"},{id:"json",title:"Order 3 ropes with **JSON** at `https://drop.harbourline.lab/orders`: the fields are `item` and `count`",type:"simulated_state",condition:"rawLike(/\\/orders [\\s\\S]*application\\/json[\\s\\S]*=>\\nHTTP\\/\\S+ 201/i)",see:{t:"JSON",id:"s-json"},near:[{k:"if",cond:'rawLike(/"count"',html:"?&quot;[\\s\\S]<em>=&gt;[\\s\\S]</em> 422/): <code>&quot;3&quot;</code> with quotes is a text. Write <code>3</code> without them."},{k:"if",cond:"rawLike(/\\/orders [\\s\\S]*application\\/json[\\s\\S]*=>\\nHTTP\\/\\S+ 400/i)",html:"The JSON is broken. Check the double quotes, the comma and the brackets."},{k:"prog",name:"curl"}],hints:["The body is <code>{&quot;item&quot;: &quot;rope&quot;, &quot;count&quot;: 3}</code>.","<code>--json</code> sets the method, the body and the right header.","<code>curl -i --json &#39;{&quot;item&quot;: &quot;rope&quot;, &quot;count&quot;: 3}&#39; https://drop.harbourline.lab/orders</code>"],learnHtml:"Programs prefer JSON, because it keeps numbers as numbers. Mind the quotes: single ones outside for the shell, double ones inside for JSON. Around the number there are none.",answer:{cmds:[`curl -i --json '{"item": "rope", "count": 3}' https://drop.harbourline.lab/orders`]},titleHtml:"Order 3 ropes with <strong>JSON</strong> at <code>https://drop.harbourline.lab/orders</code>: the fields are <code>item</code> and <code>count</code>"},{id:"string",title:"Send the same order as a form, `item=rope&count=3`. It is refused. What kind of value is `count` now?",type:"answer_submitted",prompt:"a ...",accept:["string","a string","text"],see:{t:"JSON",id:"s-json"},near:[{k:"ans",v:"number",html:"That is what the server wants. What did it get?"}],hints:["<code>curl -d &#39;item=rope&amp;count=3&#39; https://drop.harbourline.lab/orders</code>","Read the line <code>detail</code>.","The server says that <code>count</code> is a <strong>string</strong>, which is the word for a text in programs."],learnHtml:"A form has no numbers. The 3 travels as a character, and this server is strict. Read the sentence in <code>detail</code>: a good error message tells you what was expected and what came.",answer:{v:"string"},titleHtml:"Send the same order as a form, <code>item=rope&amp;count=3</code>. It is refused. What kind of value is <code>count</code> now?"},{id:"wrong",title:"The API at `https://api.harbourline.lab/v2/shipments` takes only JSON. Send JSON with `-d`, but without the right `Content-Type`. Which status comes?",type:"answer_submitted",prompt:"Number",accept:["415","415 Unsupported Media Type"],see:{t:"When the type is wrong",id:"s-when-the-type-is-wrong"},near:[{k:"ans",v:"422",html:"Then the type was right, and only the content was wrong. Use <code>-d</code> and no other header."},{k:"ans",v:"400",html:"Is the address complete, with <code>/v2/shipments</code>?"}],hints:["<code>curl -i -d &#39;{&quot;from&quot;: &quot;Leith&quot;}&#39; https://api.harbourline.lab/v2/shipments</code>","Look at the first line of the answer.","The status is <strong>415</strong> Unsupported Media Type."],learnHtml:"The body is perfect JSON. But the header says &quot;this is a form&quot;, because <code>-d</code> always writes that. The server believes the header, not its eyes. This is probably what happened to Martin first.",answer:{v:"415"},titleHtml:"The API at <code>https://api.harbourline.lab/v2/shipments</code> takes only JSON. Send JSON with <code>-d</code>, but without the right <code>Content-Type</code>. Which status comes?"},{id:"upload",title:"Send the report of Martin: upload `~/Documents/damage.txt` to `https://drop.harbourline.lab/upload`",detail:"Fields of the form: `sender`, `shipment` (HL-4402) and the file in `document`",type:"simulated_state",condition:"store(drop, files.length >= 1) && sentLike(/ POST \\S+\\/upload 201/)",see:{t:"Files: multipart/form-data",id:"s-files-multipart-form-data"},near:[{k:"if",cond:"sentLike(/ POST \\S+\\/upload 415/)",html:"Files go with <code>-F</code>, not with <code>-d</code>."},{k:"if",cond:"sentLike(/ POST \\S+\\/upload 422/)",html:"Read <code>detail</code> in the answer. A field is missing, or it has another name."},{k:"if",cond:"sentLike(/ POST \\S+\\/upload 413/)",html:"This file is too large. Send <code>damage.txt</code>."},{k:"prog",name:"curl"}],hints:["You need three times <code>-F</code>: sender, shipment and document.","The file: <code>-F document=@Documents/damage.txt</code>. The path begins at the folder where you are.","<code>curl -i -F sender=Martin -F shipment=HL-4402 -F document=@/home/learner/Documents/damage.txt https://drop.harbourline.lab/upload</code>"],learnHtml:"Files need another way of packing. Each <code>-F</code> is one part of the body, and <code>@</code> means &quot;take the content of this file&quot;. The names of the fields are fixed by the server, so they must be exactly right.",answer:{cmds:["curl -i -F sender=Martin -F shipment=HL-4402 -F document=@/home/learner/Documents/damage.txt https://drop.harbourline.lab/upload"]},titleHtml:"Send the report of Martin: upload <code>~/Documents/damage.txt</code> to <code>https://drop.harbourline.lab/upload</code>",detailHtml:"Fields of the form: <code>sender</code>, <code>shipment</code> (HL-4402) and the file in <code>document</code>"},{id:"bound",title:"Look at such a request on the echo server, `https://echo.harbourline.lab/raw`. A long line separates the parts. What is it called in the `Content-Type`?",type:"answer_submitted",prompt:"Word",accept:["boundary","/^boundary=/"],see:{t:"Files: multipart/form-data",id:"s-files-multipart-form-data"},near:[{k:"ans",v:"content-disposition",html:"That is a header inside each part. It holds the name of the field. What separates the parts?"}],hints:["<code>curl -F shipment=HL-4402 -F document=@/home/learner/Documents/damage.txt https://echo.harbourline.lab/raw</code>","Look at the line <code>Content-Type: multipart/form-data;</code>. What comes after the semicolon?","The parameter is called <strong>boundary</strong>."],learnHtml:"Send the same form to a server that shows the request as it is. Between the parts stands a line with many dashes. The receiver learns it from the header <code>Content-Type</code>, and cuts the body there.",answer:{v:"boundary"},titleHtml:"Look at such a request on the echo server, <code>https://echo.harbourline.lab/raw</code>. A long line separates the parts. What is it called in the <code>Content-Type</code>?"},{id:"browser",title:"Now the comfortable way: upload the same file with the form on `https://drop.harbourline.lab/` in Tidebrowser. Then look at the tab `Payload` of this request",type:"simulated_state",condition:"sentLike(/^browser\\S* POST \\S+\\/upload 201/) && dev.tab == payload",see:{t:"Files: multipart/form-data",id:"s-files-multipart-form-data"},near:[{k:"if",cond:"sentLike(/^browser\\S* POST \\S+\\/upload 422/)",html:"The server did not like it. Is the shipment written as <code>HL-4402</code>, and is a file chosen?"},{k:"if",cond:"sentLike(/^browser\\S* POST \\S+\\/upload 201/)",html:"It arrived. Now click this request in the panel Network, and open the tab <code>Payload</code>."}],hints:["Open <code>https://drop.harbourline.lab/</code>, press F12, fill in name and shipment, and choose <code>damage.txt</code>.","After <code>Send</code>, click the request <code>upload</code> in the list.","Open the tab <code>Payload</code> on the right."],learnHtml:"Your browser does the same work behind a friendly button. Open the DevTools before you send, so that nothing is missed. The tab Payload shows the parts, and below them the raw text.",answer:{steps:["Open the tab <code>Payload</code> on the right."]},titleHtml:"Now the comfortable way: upload the same file with the form on <code>https://drop.harbourline.lab/</code> in Tidebrowser. Then look at the tab <code>Payload</code> of this request"},{id:"lie",title:"Upload `damage.txt` again, but claim that it is a picture: `;type=image/png`. What does the server say it looks like?",type:"answer_submitted",prompt:"Type",accept:["text/plain","text"],see:{t:"What a careful server checks",id:"s-what-a-careful-server-checks"},near:[{k:"ans",v:"image/png",html:"That is your lie. What does the server see when it looks inside?"}],hints:["Behind the file name comes <code>;type=image/png</code>. Put the whole thing in quotes, because of the semicolon.","<code>-F &#39;document=@/home/learner/Documents/damage.txt;type=image/png&#39;</code>, and do not forget <code>-F shipment=HL-4402</code>.","The answer: it says it is image/png, but it looks like <strong>text/plain</strong>."],learnHtml:"You decide what stands in <code>Content-Type</code>, so you can lie. A careless server believes it, and that is how a program gets into the folder for pictures. This server looks into the file.",answer:{v:"text/plain"},titleHtml:"Upload <code>damage.txt</code> again, but claim that it is a picture: <code>;type=image/png</code>. What does the server say it looks like?"},{id:"big",title:"Upload `~/Documents/all-shipments.csv`. Which status do you get?",type:"answer_submitted",prompt:"Number",accept:["413","413 Content Too Large","413 Request Entity Too Large"],see:{t:"What a careful server checks",id:"s-what-a-careful-server-checks"},near:[{k:"ans",v:"422",html:"Then the size was fine, and a field was wrong. Send <code>all-shipments.csv</code>."}],hints:["The same command as for the report, with the other file.","Add <code>-i</code>, and read the first line.","The status is <strong>413</strong>. The page of this server calls it Request Entity Too Large, the new name is Content Too Large."],learnHtml:"Without a limit, one visitor could fill the disk of the server. So there is a largest size, and it is checked before anything else. On nginx the setting is called <code>client_max_body_size</code>.",answer:{v:"413"},titleHtml:"Upload <code>~/Documents/all-shipments.csv</code>. Which status do you get?"},{id:"save",title:"Download `https://drop.harbourline.lab/manifest` under the name that the **server** proposes",type:"simulated_state",condition:"exists(/home/learner/manifest-HL-4402.csv) || exists(/home/learner/Downloads/manifest-HL-4402.csv)",see:{t:"Files on the way back",id:"s-files-on-the-way-back"},near:[{k:"if",cond:"exists(/home/learner/manifest)",html:"Now it is called <code>manifest</code>, after the address. Add the letter <code>J</code>: <code>-OJ</code>."},{k:"prog",name:"curl"}],hints:["<code>-O</code> saves the file. A second letter tells curl to use the name from the server.","The second letter is <code>-J</code>. You can write both as <code>-OJ</code>.","<code>curl -OJ https://drop.harbourline.lab/manifest</code>"],learnHtml:"The address ends with <code>manifest</code>, but the file is a table. The server proposes a better name in the header <code>Content-Disposition</code>. curl uses it only if you ask, because the server would choose a name in your folder.",answer:{cmds:["curl -OJ https://drop.harbourline.lab/manifest"]},titleHtml:"Download <code>https://drop.harbourline.lab/manifest</code> under the name that the <strong>server</strong> proposes"},{id:"umlaut",title:"Open `https://drop.harbourline.lab/guestbook` in Tidebrowser. The letters are broken. Which character set does the server claim, wrongly?",type:"answer_submitted",prompt:"charset",accept:["iso-8859-1","latin1","latin-1","charset=iso-8859-1"],see:{t:"Letters are bytes, too",id:"s-letters-are-bytes-too"},near:[{k:"ans",v:"utf-8",html:"That would be right. What does the server say instead?"},{k:"ans",v:"text/plain",html:"That is the media type. The character set comes after it."}],hints:["Look at the response header <code>Content-Type</code>, with the DevTools or with <code>curl -I</code>.","After <code>charset=</code> stands an old name for Western European letters.","The server says <strong>iso-8859-1</strong>, but the text is UTF-8."],learnHtml:"A visitor from Munich wrote a greeting, and the browser shows rubbish. With curl it looks fine. So the bytes are right, and something tells the browser to read them in the wrong way.",answer:{v:"iso-8859-1"},titleHtml:"Open <code>https://drop.harbourline.lab/guestbook</code> in Tidebrowser. The letters are broken. Which character set does the server claim, wrongly?"}],flags:[],quiz:[{id:"q1",prompt:"How does a server know if a body is JSON or a form?",options:["From the method: POST is a form, PUT is JSON","From the ending of the address, such as .json","From the first character of the body","From the header Content-Type"],correct:3,explanation:"The body is only bytes. The header says how to read them. If it is wrong, the server reads rubbish, or refuses with 415.",promptHtml:"How does a server know if a body is JSON or a form?",optionsHtml:["From the method: POST is a form, PUT is JSON","From the ending of the address, such as .json","From the first character of the body","From the header Content-Type"],explHtml:"The body is only bytes. The header says how to read them. If it is wrong, the server reads rubbish, or refuses with 415."},{id:"q2",prompt:"Which way of packing can carry a file of any kind?",options:["text/plain","application/x-www-form-urlencoded","None of them","multipart/form-data"],correct:3,explanation:"Every part has its own small headers and its bytes as they are. In the other form, each unusual byte would become three characters.",promptHtml:"Which way of packing can carry a file of any kind?",optionsHtml:["text/plain","application/x-www-form-urlencoded","None of them","multipart/form-data"],explHtml:"Every part has its own small headers and its bytes as they are. In the other form, each unusual byte would become three characters."},{id:"q3",prompt:"What is the difference between 400 and 422?",options:["400 is for forms, and 422 is only for JSON","400: unreadable. 422: readable, but wrong","400 comes from the browser, 422 from the server","400 is final, 422 is not"],correct:1,explanation:"A missing bracket in JSON gives 400. Correct JSON with a weight of minus 5 kg gives 422.",promptHtml:"What is the difference between 400 and 422?",optionsHtml:["400 is for forms, and 422 is only for JSON","400: unreadable. 422: readable, but wrong","400 comes from the browser, 422 from the server","400 is final, 422 is not"],explHtml:"A missing bracket in JSON gives 400. Correct JSON with a weight of minus 5 kg gives 422."},{id:"q4",prompt:"An upload says `Content-Type: image/png`. What does a careful server do?",options:["It believes it, because the browser has checked the file","It asks the browser to send the type a second time","It looks into the file itself, because the client can claim anything","It compares the type with the ending of the file name"],correct:2,explanation:"It also chooses a new name, limits the size, and stores the file where the server never runs it as a program.",promptHtml:"An upload says <code>Content-Type: image/png</code>. What does a careful server do?",optionsHtml:["It believes it, because the browser has checked the file","It asks the browser to send the type a second time","It looks into the file itself, because the client can claim anything","It compares the type with the ending of the file name"],explHtml:"It also chooses a new name, limits the size, and stores the file where the server never runs it as a program."},{id:"q5",prompt:"The text `Grüße` has 5 letters. Why is `Content-Length` 7?",options:["Two line breaks are added","The length is always rounded up to the next odd number","ü and ß need two bytes each","The browser adds the quotes around the text"],correct:2,explanation:"Content-Length is always about bytes. If a program counts letters instead, the end of the text is cut off.",promptHtml:"The text <code>Grüße</code> has 5 letters. Why is <code>Content-Length</code> 7?",optionsHtml:["Two line breaks are added","The length is always rounded up to the next odd number","ü and ß need two bytes each","The browser adds the quotes around the text"],explHtml:"Content-Length is always about bytes. If a program counts letters instead, the end of the text is cut off."}],groups:[{title:"Forms",checks:["type","amp","get"]},{title:"JSON",checks:["json","string","wrong"]},{title:"Files",checks:["upload","bound","browser"]},{title:"What the server checks",checks:["lie","big"]},{title:"On the way back",checks:["save","umlaut"]}],walk:`<ol>
<li><code>curl -d &#39;name=Martin&amp;port=Leith&#39; https://echo.harbourline.lab/echo</code></li>
<li>The same with <code>--data-urlencode &#39;text=rope &amp; tape&#39;</code>.</li>
<li><code>curl -G -d &#39;port=Leith&#39; https://echo.harbourline.lab/search</code></li>
<li><code>curl -i --json &#39;{&quot;item&quot;: &quot;rope&quot;, &quot;count&quot;: 3}&#39; https://drop.harbourline.lab/orders</code></li>
<li><code>curl -i -d &#39;item=rope&amp;count=3&#39; https://drop.harbourline.lab/orders</code></li>
<li><code>curl -i -d &#39;{&quot;from&quot;: &quot;Leith&quot;}&#39; https://api.harbourline.lab/v2/shipments</code></li>
<li><code>curl -i -F sender=Martin -F shipment=HL-4402 -F document=@Documents/damage.txt https://drop.harbourline.lab/upload</code></li>
<li><code>curl -F shipment=HL-4402 -F document=@Documents/damage.txt https://echo.harbourline.lab/raw</code></li>
<li>Fill in the form in Tidebrowser. Open the DevTools first.</li>
<li>Number 7 with <code>;type=image/png</code> behind the file name, in quotes.</li>
<li>Number 7 with the other file.</li>
<li><code>curl -OJ https://drop.harbourline.lab/manifest</code></li>
<li>Look at the header with <code>curl -I</code>, or in the DevTools.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The three common ways to pack data into a request</li>
<li>What <code>Content-Type</code> decides, and what happens if it is wrong</li>
<li>How a file upload looks from the inside</li>
<li>What a server must check before it accepts a file</li>
</ul>
<h2 id="s-the-body-is-only-bytes">The body is only bytes</h2>
<p>The empty line ends the headers. After it comes the body, and it can be anything: text, a picture, a film. Two headers tell the other side how to read it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Header</th>
<th>Says</th>
</tr>
</thead>
<tbody><tr>
<td><code>Content-Type</code></td>
<td>What is it? A <strong>media type</strong> such as <code>text/html</code>, <code>application/json</code>, <code>image/png</code></td>
</tr>
<tr>
<td><code>Content-Length</code></td>
<td>How many <strong>bytes</strong>?</td>
</tr>
</tbody></table></div>
<p>A media type has a group and a name, and sometimes parameters: <code>text/plain; charset=utf-8</code>. The old name is MIME type, because the idea comes from e-mail.</p>
<h2 id="s-forms">Forms</h2>
<p>When you press the button of a simple form, the browser sends all fields in one line:</p>
<pre><code>POST /echo HTTP/1.1
Host: echo.harbourline.lab
Content-Type: application/x-www-form-urlencoded
Content-Length: 22

name=Martin&amp;port=Leith
</code></pre>
<p><code>=</code> stands between name and value, <code>&amp;</code> between the fields. So these characters must be encoded if they are part of a value. A space becomes <code>+</code> or <code>%20</code>, and <code>&amp;</code> becomes <code>%26</code>.</p>
<pre><code>curl -d &#39;name=Martin&amp;port=Leith&#39; https://...              sent exactly as you write it
curl --data-urlencode &#39;text=rope &amp; tape&#39; https://...      curl encodes the value for you
curl -d &#39;name=Martin&#39; -d &#39;port=Leith&#39; https://...          several fields
</code></pre>
<p>With <code>-d</code>, curl sends POST and writes the form type. It does not look at your text. With <code>-d &#39;text=rope &amp; tape&#39;</code>, two fields arrive: <code>text</code> and <code> tape</code>.</p>
<p><strong>Forms with GET.</strong> A form for a search usually has <code>method=&quot;get&quot;</code>. Then the fields go into the address, behind the <code>?</code>, and there is no body. You can bookmark such a page. With curl, <code>-G</code> moves the data into the address. Never do this with a password: addresses are stored in the history of the browser and in the logs of servers.</p>
<h2 id="s-json">JSON</h2>
<p>A form knows only texts. <strong>JSON</strong> also knows numbers, yes and no, lists, and things inside things:</p>
<pre><code>{&quot;item&quot;: &quot;rope&quot;, &quot;count&quot;: 3, &quot;express&quot;: true, &quot;marks&quot;: [&quot;wet&quot;, &quot;heavy&quot;]}
</code></pre>
<ul>
<li>Names and texts stand in <strong>double</strong> quotes. Numbers, <code>true</code>, <code>false</code> and <code>null</code> have none.</li>
<li>No comma after the last field, and no comments.</li>
</ul>
<pre><code>curl --json &#39;{&quot;item&quot;: &quot;rope&quot;, &quot;count&quot;: 3}&#39; https://drop.harbourline.lab/orders
</code></pre>
<p><code>&quot;3&quot;</code> is a text and <code>3</code> is a number. In a form, everything is a text. A program has to change it into a number itself, and it has to decide what to do with <code>count=many</code>.</p>
<h2 id="s-when-the-type-is-wrong">When the type is wrong</h2>
<p>Three different answers, three different mistakes:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Means</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>415</strong> Unsupported Media Type</td>
<td>I do not read this kind of data</td>
<td>JSON was sent, but the header says form</td>
</tr>
<tr>
<td><strong>400</strong> Bad Request</td>
<td>It is the right kind, but broken</td>
<td>A bracket is missing in the JSON</td>
</tr>
<tr>
<td><strong>422</strong> Unprocessable Content</td>
<td>I can read it, but the content is wrong</td>
<td>The weight is minus 5</td>
</tr>
</tbody></table></div>
<p>A frequent accident: <code>curl -d &#39;{&quot;from&quot;: &quot;Leith&quot;}&#39;</code>. The body is JSON, but <code>-d</code> writes <code>application/x-www-form-urlencoded</code>. Use <code>--json</code>, or add the header yourself.</p>
<p>A tester tries the opposite as well: does the server accept a type that nobody expected, and is it checked there too?</p>
<h2 id="s-files-multipart-form-data">Files: multipart/form-data</h2>
<p>A file can contain every byte, also <code>&amp;</code> and <code>=</code>. So a form with a file is packed differently. The body has <strong>parts</strong>, and each part has its own small headers.</p>
<pre><code>Content-Type: multipart/form-data; boundary=------------------------a4f8dae3

--------------------------a4f8dae3
Content-Disposition: form-data; name=&quot;shipment&quot;

HL-4402
--------------------------a4f8dae3
Content-Disposition: form-data; name=&quot;document&quot;; filename=&quot;damage.txt&quot;
Content-Type: text/plain

Damage report, shipment HL-4402
...
--------------------------a4f8dae3--
</code></pre>
<p>The <strong>boundary</strong> is a line that does not occur in the data. The client invents it. In the body it has two more dashes in front, and at the very end two more behind.</p>
<pre><code>curl -F shipment=HL-4402 -F document=@damage.txt https://...        @ means: read this file
curl -F &#39;document=@damage.txt;type=image/png&#39; https://...           claim another type
</code></pre>
<p><code>-F</code> means form with parts. Do not write the <code>Content-Type</code> yourself here. You do not know the boundary that curl will choose.</p>
<h2 id="s-what-a-careful-server-checks">What a careful server checks</h2>
<p>Everything in the upload comes from the client: name, type and content.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Check</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>Size</td>
<td>Somebody sends 50 GB. Answer: <strong>413</strong> Content Too Large. Older servers call it Request Entity Too Large</td>
</tr>
<tr>
<td>Type, by looking <strong>into</strong> the file</td>
<td><code>Content-Type</code> and the ending are only claims. A PNG begins with the bytes <code>89 50 4E 47</code></td>
</tr>
<tr>
<td>Name</td>
<td><code>../../etc/passwd</code> is also a name. Better: invent a new one</td>
</tr>
<tr>
<td>Place</td>
<td>A folder where the web server runs no programs</td>
</tr>
<tr>
<td>On the way out</td>
<td><code>Content-Disposition: attachment</code> and <code>X-Content-Type-Options: nosniff</code>, so that the browser saves the file and does not open it as a page</td>
</tr>
</tbody></table></div>
<p>If one of these is missing, an attacker uploads a small program instead of a picture, and calls its address. This is one of the oldest ways into a web server.</p>
<h2 id="s-files-on-the-way-back">Files on the way back</h2>
<p>A server can propose a name: <code>Content-Disposition: attachment; filename=&quot;manifest.csv&quot;</code>.</p>
<pre><code>curl -O  https://.../manifest       save under the last part of the address: manifest
curl -OJ https://.../manifest       save under the name from the server
</code></pre>
<p>Use <code>-J</code> only where you trust the server. It decides then what a file in your folder is called.</p>
<h2 id="s-letters-are-bytes-too">Letters are bytes, too</h2>
<p>A computer stores numbers, not letters. The <strong>character set</strong> says which number is which letter. Today almost everything is <strong>UTF-8</strong>. There, <code>a</code> needs one byte, <code>ü</code> needs two, and an emoji needs four.</p>
<p>If the header names the wrong one, the bytes are right and the picture is wrong: <code>Grüße</code> becomes <code>GrÃ¼ÃŸe</code>. When you see <code>Ã</code> again and again, somebody reads UTF-8 as ISO-8859-1. For broken letters there is a Japanese word: <strong>mojibake</strong>.</p>
<p>curl shows the bytes as they are, and your terminal reads them as UTF-8. The browser believes the header. So the same page can look right in one and wrong in the other.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc7578" target="_blank" rel="noopener noreferrer">RFC 7578, multipart/form-data</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">File Upload Cheat Sheet, OWASP</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types" target="_blank" rel="noopener noreferrer">Media types, MDN</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"attachment",title:"The first attachment sang",story:"In March 1992 Nathaniel Borenstein sent the first standard e-mail attachments, in his new format MIME: a picture, and a recording of his barbershop quartet, singing a song about MIME. Every Content-Type and every file upload on the web still uses his format.",clue:"Upload something that sounds. Send any file and claim that its type is `audio/basic`.",when:"rawLike(/content-type: ?audio\\//i)",link:["MIME and me","https://www.guppylake.com/mime.html"],clueHtml:"Upload something that sounds. Send any file and claim that its type is <code>audio/basic</code>."},{id:"mojibake",title:"Letter salad",story:"Every country that suffered from broken characters has its own word for them. In Japan it is mojibake, transformed characters. Germans say Buchstabensalat, letter salad. Russians invented the lovely nonsense word krakozyabry, and Bulgarians speak of the alphabet of the monkeys.",clue:"Send broken letters on purpose. Anything with `Ã¼` in it, to the echo server.",when:"tried(/Ã|%C3%83/)",link:["Mojibake","https://en.wikipedia.org/wiki/Mojibake"],clueHtml:"Send broken letters on purpose. Anything with <code>Ã¼</code> in it, to the echo server."},{id:"bushhid",title:"Four words that turned Chinese",story:"Write bush hid the facts into the Notepad of old Windows, save it, open it again: Chinese signs. People suspected a conspiracy. In truth the program had to guess the character set, and any text with words of 4, 3, 3 and 5 letters could fool it. That is why we send a charset.",clue:"Send the four famous words `bush hid the facts` as a body, to any server.",when:"rawLike(/bush( |%20|\\+)hid( |%20|\\+)the( |%20|\\+)facts/i)",link:["Bush hid the facts","https://en.wikipedia.org/wiki/Bush_hid_the_facts"],clueHtml:"Send the four famous words <code>bush hid the facts</code> as a body, to any server."}]},{schema_version:1,id:"08-caching",title:"Caching: copies that make trouble",summary:"The shop became very fast on Monday. Since then customers see old prices, and one of them saw the account of somebody else. Learn who keeps copies, and who may.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["http","caching","cache-control","etag",304,"cdn","nginx"],objectives:["Say how long a copy may live and why","Use ETag and 304","Explain the difference between a private and a shared cache","Repair a server that lets private pages be stored"],standards:{rfc:["RFC 9111","RFC 9110"],cwe:["CWE-524","CWE-525"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["web"],apps:["tide","terminal","bench","editor","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Lily: wrong prices, and worse",body:"A customer sees £11.00 for the enamel mug. The price went down on Monday. Another one opened the shop through edge.harbourline.lab, our fast copy of the shop, and saw the account of a stranger. Martin says he only made the shop faster. You are signed in on the web server, web01. The sudo password is shellschool.",icon:"tide"},web:{sites:[{use:"shop",nginx:`server {
    listen 80;
    server_name shop.harbourline.lab;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name shop.harbourline.lab;
    ssl_certificate /etc/ssl/certs/shop.pem;
    ssl_certificate_key /etc/ssl/private/shop.key;

    # now everything is much faster! (martin, Monday)
    expires 30d;

    location / {
        proxy_pass http://127.0.0.1:3000;
    }

    location /static/ {
        proxy_pass http://127.0.0.1:3000;
    }
}
`},"edge"],cached:[{url:"https://shop.harbourline.lab/products/3",age:259200,replace:{"£9.50":"£11.00"}}],bench:{host:"shop.harbourline.lab",port:443}}},checks:[{id:"old",title:"Open `https://shop.harbourline.lab/products/3` in Tidebrowser. Then ask the server with curl. What does the mug really cost?",type:"answer_submitted",prompt:"£...",accept:["9.50","£9.50","9.5","£ 9.50"],see:{t:"Why keep copies?",id:"s-why-keep-copies"},near:[{k:"ans",v:"11.00",html:"That is what Tidebrowser shows. Ask the server itself, with curl."},{k:"ans",v:"£11.00",html:"That is what Tidebrowser shows. Ask the server itself, with curl."},{k:"prog",name:"curl"}],hints:["The browser says £11.00. That is not the answer.","<code>curl -s https://shop.harbourline.lab/products/3</code>, and look for the price.","With <code>| grep price</code> you see only this line. The mug costs <strong>9.50</strong>."],learnHtml:"This browser was in the shop three days ago, like the browser of the customer. It shows one price, and the server knows another one. curl has no cache, so curl always tells you what the server says now.",answer:{v:"9.50"},titleHtml:"Open <code>https://shop.harbourline.lab/products/3</code> in Tidebrowser. Then ask the server with curl. What does the mug really cost?"},{id:"from",title:"Reload nothing yet. Open the DevTools, click into the address bar and press Enter. What stands in the column `Size` for the page?",type:"answer_submitted",prompt:"Size of the request 3",accept:["(cache)","cache"],see:{t:"Fresh or stale",id:"s-fresh-or-stale"},near:[{k:"ans",v:"304",html:"Then you reloaded, and the browser asked the server. Go to the address again with Enter."}],hints:["Press F12, click into the address bar, and press Enter. Do not use the button for reloading.","Find the line of the page, its name is <code>3</code>, and look at the column <code>Size</code>. On a narrow window, close the details first.","It says <strong>(cache)</strong>: nothing was sent."],learnHtml:"Was there a request at all? The DevTools show where every file came from. If a copy is still fresh, the browser takes it and does not say a word to the server.",answer:{v:"(cache)"},titleHtml:"Reload nothing yet. Open the DevTools, click into the address bar and press Enter. What stands in the column <code>Size</code> for the page?"},{id:"life",title:"For how many seconds may a browser keep this page, says the server?",detail:"The header `Cache-Control`",type:"answer_submitted",prompt:"Seconds",accept:["2592000","max-age=2592000","2592000 s","2592000 seconds"],see:{t:"Fresh or stale",id:"s-fresh-or-stale"},near:[{k:"ans",v:"30",html:"Thirty days is right. The task asks for the seconds, as they stand in the header."},{k:"ans",v:"3600",html:"That is one hour. Read the header of the page <code>/products/3</code>."}],hints:["<code>curl -I https://shop.harbourline.lab/products/3</code>","In the line <code>cache-control</code>, after <code>max-age=</code>.","<strong>2592000</strong> seconds are 30 days."],learnHtml:"Who allowed that? The server did. With every page it sends the time for which a copy may be used. Calculate how many days that is, and think about how often prices change.",answer:{v:"2592000"},titleHtml:"For how many seconds may a browser keep this page, says the server?",detailHtml:"The header <code>Cache-Control</code>"},{id:"hard",title:"Get the page past the cache: reload **without cache**",detail:"In the menu with the three dots, or Ctrl+F5",type:"simulated_state",condition:"tide.hard >= 1 && sentLike(/^browser GET \\S+\\/products\\/3 200/)",see:{t:"Reloading",id:"s-reloading"},near:[{k:"if",cond:"tide.reloads >= 1",html:"That was a normal reload. It asks the server, which is good too. The task wants the one without cache: Ctrl+F5, or the menu."}],hints:["The page must be open in Tidebrowser.","Menu with the three dots, <code>Reload everything (without cache)</code>, or Ctrl+F5.","The price jumps to £9.50."],learnHtml:"You can tell your own browser to forget its copy. That helps you, and nobody else. All customers who were here since Monday still have the old price. That is the real damage of a wrong header.",answer:{steps:["The price jumps to £9.50."]},titleHtml:"Get the page past the cache: reload <strong>without cache</strong>",detailHtml:"In the menu with the three dots, or Ctrl+F5"},{id:"etag",title:"Ask politely if a file has changed: send the `ETag` of `/static/app.css` back with `If-None-Match`, and get the answer **304**",type:"simulated_state",condition:"handLike(/ \\/static\\/app\\.css [\\s\\S]*\\nif-none-match: ?\\S[\\s\\S]*=>\\nHTTP\\/\\S+ 304/i)",see:{t:"Has it changed?",id:"s-has-it-changed"},near:[{k:"if",cond:"handLike(/\\nif-none-match",html:"?[^&quot;W][\\s\\S]*=&gt;\\nHTTP/\\S+ 200/i): The double quotes are a part of the ETag. Without them, it does not match."},{k:"if",cond:"handLike(/\\nif-none-match",html:"?[\\s\\S]*=&gt;\\nHTTP/\\S+ 200/i): The server sent the whole file, so the name did not match. Copy the ETag exactly."},{k:"prog",name:"curl"}],hints:["First read the ETag: <code>curl -I https://shop.harbourline.lab/static/app.css</code>.","Then send it back: <code>curl -i -H &#39;If-None-Match: &quot;...&quot;&#39; https://shop.harbourline.lab/static/app.css</code>, with the ETag in place of the dots.","The double quotes belong to the ETag, the single quotes are for the shell. You can also let the shell copy it, as in the full answer."],learnHtml:"A server can give every version of a file a name, the ETag. You send this name back and ask: do you have something newer? If not, the answer is only a few lines long. Watch the size.",answer:{cmds:[`curl -i -H "If-None-Match: $(curl -sI https://shop.harbourline.lab/static/app.css | tr -d '\\r' | grep -i '^etag' | cut -d' ' -f2)" https://shop.harbourline.lab/static/app.css`]},titleHtml:"Ask politely if a file has changed: send the <code>ETag</code> of <code>/static/app.css</code> back with <code>If-None-Match</code>, and get the answer <strong>304</strong>"},{id:"edge",title:"Now the fast copy, `https://edge.harbourline.lab/products`. Ask twice with `curl -I`. Which header says that the second answer came from its cache?",type:"answer_submitted",prompt:"Header",accept:["x-cache","x-cache: hit"],see:{t:"The shared cache",id:"s-the-shared-cache"},near:[{k:"ans",v:"age",html:"Good find: it says how old the copy is. But which header says HIT?"},{k:"prog",name:"curl"}],hints:["Send the same command two times: <code>curl -I https://edge.harbourline.lab/products</code>","Compare the two answers. One header has changed its value, and one is new.","The header <strong>x-cache</strong> changes from MISS to HIT."],learnHtml:"The edge stands in front of the shop. The first visitor waits, because the edge must fetch the page. Everybody after him gets the copy. Look at the headers that only the second answer has.",answer:{v:"x-cache"},titleHtml:"Now the fast copy, <code>https://edge.harbourline.lab/products</code>. Ask twice with <code>curl -I</code>. Which header says that the second answer came from its cache?"},{id:"sign",title:"Be the customer: sign in at `https://edge.harbourline.lab/login` in Tidebrowser as `mary` with `Lantern-Quay-7`",type:"simulated_state",condition:"sentLike(/^browser GET https:\\/\\/edge\\S+\\/account 200/)",see:{t:"The shared cache",id:"s-the-shared-cache"},near:[{k:"if",cond:"sentLike(/^browser POST https:\\/\\/edge\\S+\\/login 401/)",html:"The name or the password is wrong. The password is <code>Lantern-Quay-7</code>."},{k:"if",cond:"sentLike(/^browser GET https:\\/\\/shop\\S+\\/account 200/)",html:"That was the shop itself. This time go through <code>edge.harbourline.lab</code>."}],hints:["Open <code>https://edge.harbourline.lab/login</code> in Tidebrowser.","Name <code>mary</code>, password <code>Lantern-Quay-7</code>.","After the sign-in you must see the page with <code>Mary Oakley</code>."],learnHtml:"Mary is a customer like all others. She comes through the edge, signs in and looks at her account. Nothing strange so far. You do it for her, so that you know what the cache has seen.",answer:{steps:["After the sign-in you must see the page with <code>Mary Oakley</code>."]},titleHtml:"Be the customer: sign in at <code>https://edge.harbourline.lab/login</code> in Tidebrowser as <code>mary</code> with <code>Lantern-Quay-7</code>"},{id:"leak",title:"Be the stranger: ask for `https://edge.harbourline.lab/account` with curl, without any cookie. Whose account do you see?",type:"answer_submitted",prompt:"Name",accept:["Mary Oakley","mary"],see:{t:"The shared cache",id:"s-the-shared-cache"},near:[{k:"ans",v:"paige",html:"Sign in as mary first, in the browser, through the edge. Then ask with curl."},{k:"prog",name:"curl"}],hints:["<code>curl https://edge.harbourline.lab/account</code>","Look at the heading of the page, between <code>&lt;h1&gt;</code> and <code>&lt;/h1&gt;</code>.","You see the account of <strong>Mary Oakley</strong>, without any password."],learnHtml:"curl has no cookie and has never signed in. The shop would send it to the sign-in page. But the shop is not asked: the edge has a copy under this address, and it was told to keep it for 30 days.",answer:{v:"Mary Oakley"},titleHtml:"Be the stranger: ask for <code>https://edge.harbourline.lab/account</code> with curl, without any cookie. Whose account do you see?"},{id:"fix",title:"Repair `/etc/nginx/sites-available/shop`: only `/static/` may be kept, and only for one hour. Then `/cart` must say `no-store` again",type:"simulated_state",condition:"rawLike(/ \\/cart [\\s\\S]*=>[\\s\\S]*cache-control: no-store/i) && rawLike(/ \\/static\\/app\\.css [\\s\\S]*=>[\\s\\S]*cache-control: max-age=3600/i)",detail:"Reload nginx, and prove it with `curl -I` for `/cart` and for `/static/app.css`",see:{t:"Caching in nginx",id:"s-caching-in-nginx"},near:[{k:"if",cond:"has(/etc/nginx/sites-available/shop, /expires\\s+(1h|3600s?|60m)\\s*;/) && !has(/etc/nginx/sites-available/shop, /expires\\s+30d/)",html:"The file looks right. Reload nginx, and then ask with <code>curl -I</code> for <code>/cart</code> and for <code>/static/app.css</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/shop, /expires\\s+30d/)",html:"There is still a line <code>expires 30d;</code> in the file. It must not stand in the block <code>server</code>."},{k:"if",cond:"nginx-test == bad",html:"<code>nginx -t</code> found a mistake. Read which line it names."},{k:"prog",name:"nginx"}],hints:["<code>sudo nano /etc/nginx/sites-available/shop</code>. Cut the line <code>expires 30d;</code> out of the block <code>server</code>, and write <code>expires 1h;</code> into the block <code>location /static/</code>.","<code>sudo nginx -t</code>, then <code>sudo systemctl reload nginx</code>.","Then <code>curl -I https://shop.harbourline.lab/cart</code> and <code>curl -I https://shop.harbourline.lab/static/app.css</code>."],learnHtml:"The line <code>expires 30d;</code> counts for everything, and it replaces what the application says about its own pages. It must go to the place where the files are that everybody may see. One hour is enough for them.",answer:{cmds:["sudo sed -i -e '/expires 30d;/d' -e 's#location /static/ {#&\\n        expires 1h;#' /etc/nginx/sites-available/shop","sudo nginx -t && sudo systemctl reload nginx","curl -I https://shop.harbourline.lab/cart","curl -I https://shop.harbourline.lab/static/app.css"]},titleHtml:"Repair <code>/etc/nginx/sites-available/shop</code>: only <code>/static/</code> may be kept, and only for one hour. Then <code>/cart</code> must say <code>no-store</code> again",detailHtml:"Reload nginx, and prove it with <code>curl -I</code> for <code>/cart</code> and for <code>/static/app.css</code>"},{id:"purge",title:"The stranger's copy still lies in the cache of `edge`. Delete it with the method `PURGE`",type:"simulated_state",condition:"sentLike(/ PURGE https:\\/\\/edge\\S+\\/account 200/)",after:"leak",see:{t:"The shared cache",id:"s-the-shared-cache"},near:[{k:"if",cond:"sentLike(/ PURGE https:\\/\\/shop/)",html:"The shop has no cache. Ask the <code>edge</code>."},{k:"prog",name:"curl"}],hints:["It is a method, so you need <code>-X</code>.","<code>curl -X PURGE https://edge.harbourline.lab/account</code>"],learnHtml:"The server is right again, but the edge does not know. It would show Mary&#39;s page to strangers for 30 more days. Caches have a way to throw things out. In real life this is a button in the console of the CDN, or a command.",answer:{cmds:["curl -X PURGE https://edge.harbourline.lab/account"]},titleHtml:"The stranger&#39;s copy still lies in the cache of <code>edge</code>. Delete it with the method <code>PURGE</code>"},{id:"safe",title:"Ask as a stranger once more. With which status does the edge send you away now?",type:"answer_submitted",prompt:"Number",accept:["302","302 Found"],see:{t:"The shared cache",id:"s-the-shared-cache"},near:[{k:"ans",v:"200",html:"Then the copy is still there, or you repaired it in the wrong order. Repair the shop first, then send the PURGE again."}],hints:["<code>curl -I https://edge.harbourline.lab/account</code>","Read the first line, and the header <code>location</code>.","You get <strong>302</strong>, on the way to <code>/login</code>."],learnHtml:"Test the repair from the outside, as a stranger. The edge has no copy any more, so it asks the shop. The shop sees no cookie. And this time its answer says <code>no-store</code> for the real account, so nothing private is kept.",answer:{v:"302"},titleHtml:"Ask as a stranger once more. With which status does the edge send you away now?"},{id:"again",title:"Reload the shop without cache once, let one hour pass on the lab clock, and open a page of the shop. The style sheet is checked with a **304**",detail:"DevTools, Storage, HTTP cache: there is a button `+1 hour`",type:"simulated_state",condition:"clock.skip >= 3600 && sentLike(/^browser GET https:\\/\\/shop\\S+\\/static\\/app\\.css 304/)",see:{t:"Has it changed?",id:"s-has-it-changed"},near:[{k:"if",cond:"clock.skip >= 3600",html:"The hour is over. Open a page of <code>shop.harbourline.lab</code>, and look at <code>app.css</code>. If it still comes from the cache, press Ctrl+F5 once, and then <code>+1 hour</code> again."}],hints:["First Ctrl+F5 on a page of the shop, so that the new headers arrive in the browser.","DevTools, <code>Storage</code>, <code>HTTP cache</code>, and press <code>+1 hour</code>. The state of <code>app.css</code> changes from fresh to stale.","Then click a link in the shop, for example <code>Products</code>, and look for <code>app.css</code> in the panel Network."],learnHtml:"Now see the good side. The browser keeps the style sheet for one hour. After that it does not load it again, it asks. The answer 304 costs almost nothing.",answer:{steps:["Then click a link in the shop, for example <code>Products</code>, and look for <code>app.css</code> in the panel Network."]},titleHtml:"Reload the shop without cache once, let one hour pass on the lab clock, and open a page of the shop. The style sheet is checked with a <strong>304</strong>",detailHtml:"DevTools, Storage, HTTP cache: there is a button <code>+1 hour</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does `Cache-Control: no-cache` mean?",options:["Delete everything that is stored for this site","Never store this page","Only shared caches may store this page","Keep it, but ask before each use"],correct:3,explanation:"The name misleads. The one that forbids storing is `no-store`.",promptHtml:"What does <code>Cache-Control: no-cache</code> mean?",optionsHtml:["Delete everything that is stored for this site","Never store this page","Only shared caches may store this page","Keep it, but ask before each use"],explHtml:"The name misleads. The one that forbids storing is <code>no-store</code>."},{id:"q2",prompt:"Which line fits the page with your bank account?",options:["Expires: tomorrow","Cache-Control: max-age=60","Cache-Control: public, max-age=86400","Cache-Control: private, no-store"],correct:3,explanation:"`no-store` means that nobody keeps it. `private` alone would still let your own browser store it, on a computer that others may use.",promptHtml:"Which line fits the page with your bank account?",optionsHtml:["Expires: tomorrow","Cache-Control: max-age=60","Cache-Control: public, max-age=86400","Cache-Control: private, no-store"],explHtml:"<code>no-store</code> means that nobody keeps it. <code>private</code> alone would still let your own browser store it, on a computer that others may use."},{id:"q3",prompt:"What does the status 304 save?",options:["The question to the server, so nothing is sent at all","The time for DNS","The encryption","The body, which is not sent again"],correct:3,explanation:"The browser still has to ask, so it costs one round trip. Only a fresh copy costs nothing at all.",promptHtml:"What does the status 304 save?",optionsHtml:["The question to the server, so nothing is sent at all","The time for DNS","The encryption","The body, which is not sent again"],explHtml:"The browser still has to ask, so it costs one round trip. Only a fresh copy costs nothing at all."},{id:"q4",prompt:"Style sheets are kept for one year. How can a new version reach everybody at once?",options:["Give the new file a new name","Send the file with the status 201 instead of 200","Set the time to zero after the new file is online","Restart the web server"],correct:0,explanation:"The page is always asked for, and it names the new file. The old copy is simply never used again.",promptHtml:"Style sheets are kept for one year. How can a new version reach everybody at once?",optionsHtml:["Give the new file a new name","Send the file with the status 201 instead of 200","Set the time to zero after the new file is online","Restart the web server"],explHtml:"The page is always asked for, and it names the new file. The old copy is simply never used again."},{id:"q5",prompt:"A wrong page was stored for 30 days in the browsers of customers. You repaired the server. What about these copies?",options:["They are deleted as soon as the server is repaired","They are replaced when the visitor clicks a link","They stay until they expire, or until a reload without cache","The server fetches them back at the next visit"],correct:2,explanation:"You cannot reach into other people's browsers. That is why long times are only for files that never change.",promptHtml:"A wrong page was stored for 30 days in the browsers of customers. You repaired the server. What about these copies?",optionsHtml:["They are deleted as soon as the server is repaired","They are replaced when the visitor clicks a link","They stay until they expire, or until a reload without cache","The server fetches them back at the next visit"],explHtml:"You cannot reach into other people&#39;s browsers. That is why long times are only for files that never change."}],groups:[{title:"Old copies in the browser",checks:["old","from","life","hard","etag"]},{title:"One cache for everybody",checks:["edge","sign","leak"]},{title:"Repair it",checks:["fix","purge","safe","again"]}],walk:`<ol>
<li>Open the page in Tidebrowser, then <code>curl -s https://shop.harbourline.lab/products/3 | grep price</code>.</li>
<li>DevTools, panel Network. Click into the address bar, press Enter.</li>
<li><code>curl -I https://shop.harbourline.lab/products/3</code></li>
<li>Menu with the three dots, <code>Reload everything (without cache)</code>.</li>
<li>Read the ETag with <code>curl -I</code>, then send it with <code>If-None-Match</code>.</li>
<li><code>curl -I https://edge.harbourline.lab/products</code>, twice.</li>
<li>Sign in at the edge, in the browser.</li>
<li><code>curl https://edge.harbourline.lab/account</code></li>
<li>Move the line <code>expires</code> into <code>location /static/</code>, and change it to <code>1h</code>. Test, reload, <code>curl -I</code> for both addresses.</li>
<li><code>curl -X PURGE https://edge.harbourline.lab/account</code></li>
<li><code>curl -I https://edge.harbourline.lab/account</code></li>
<li>DevTools, Storage, HTTP cache: <code>+1 hour</code>. Then open the shop again.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Where copies of a page are kept, and who may see them</li>
<li>How a server says for how long, with <code>Cache-Control</code></li>
<li>How <code>ETag</code> and <strong>304</strong> check a copy</li>
<li>Why one careless line can show a private page to strangers</li>
</ul>
<h2 id="s-why-keep-copies">Why keep copies?</h2>
<p>The fastest request is the one that is never sent. A <strong>cache</strong> keeps answers and uses them again. A logo that is on every page needs to travel only once.</p>
<p>There are two kinds, and the difference is important:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Where</th>
<th>Who gets the copies</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Private cache</strong></td>
<td>In your browser</td>
<td>Only you</td>
</tr>
<tr>
<td><strong>Shared cache</strong></td>
<td>In a proxy or a <strong>CDN</strong></td>
<td>Everybody who asks</td>
</tr>
</tbody></table></div>
<p>A <strong>CDN</strong> (content delivery network) is a company with servers all over the world. They stand in front of a website, close to the visitors, and answer from their copies. Our <code>edge.harbourline.lab</code> is a small one, with one server.</p>
<h2 id="s-fresh-or-stale">Fresh or stale</h2>
<p>A copy is <strong>fresh</strong> as long as its time is not over. Then the cache uses it without asking anybody. After that it is <strong>stale</strong>, and the cache should ask the server first.</p>
<p>The server sets the time:</p>
<pre><code>Cache-Control: max-age=3600        fresh for 3600 seconds, one hour
Expires: Wed, 18 Nov 2026 10:14:06 GMT      the old way, a fixed date
</code></pre>
<p>If both are there, <code>max-age</code> wins. And if there is neither? Then the cache may <strong>guess</strong>. Usually it takes 10 percent of the time since <code>Last-Modified</code>. A file that was not touched for 100 days is kept for 10 days. Do not leave it to the guess.</p>
<p>Useful numbers: 3600 is an hour, 86400 a day, 2592000 are 30 days, 31536000 is a year.</p>
<h2 id="s-the-words-of-cache-control">The words of Cache-Control</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>max-age=N</code></td>
<td>Fresh for N seconds</td>
</tr>
<tr>
<td><code>s-maxage=N</code></td>
<td>The same, only for shared caches</td>
</tr>
<tr>
<td><code>no-cache</code></td>
<td>You may keep it, but <strong>ask before every use</strong></td>
</tr>
<tr>
<td><code>no-store</code></td>
<td>Do <strong>not keep</strong> it at all</td>
</tr>
<tr>
<td><code>private</code></td>
<td>Only the browser may keep it, no shared cache</td>
</tr>
<tr>
<td><code>public</code></td>
<td>Everybody may keep it</td>
</tr>
<tr>
<td><code>must-revalidate</code></td>
<td>When it is stale, never use it without asking</td>
</tr>
<tr>
<td><code>immutable</code></td>
<td>It will never change, do not even ask at a reload</td>
</tr>
</tbody></table></div>
<p><code>no-cache</code> does not mean &quot;no cache&quot;. This is the most frequent mistake.</p>
<p>A good plan for a website:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>What</th>
<th>Line</th>
</tr>
</thead>
<tbody><tr>
<td>Pages for everybody</td>
<td><code>no-cache</code></td>
</tr>
<tr>
<td>Pages for one person</td>
<td><code>private, no-store</code></td>
</tr>
<tr>
<td>Files with a version in the name, such as <code>app.4f1c.css</code></td>
<td><code>max-age=31536000, immutable</code></td>
</tr>
<tr>
<td>Files without a version</td>
<td>A short time, for example <code>max-age=3600</code></td>
</tr>
</tbody></table></div>
<p>The version in the name is a good trick: when the file changes, its address changes. So nobody ever has an old copy under the new name.</p>
<h2 id="s-has-it-changed">Has it changed?</h2>
<p>A stale copy is not lost. The browser can ask if it is still good. For this the server gives every version a name, the <strong>ETag</strong>:</p>
<pre><code>HTTP/1.1 200 OK
ETag: &quot;3f9a01&quot;
Last-Modified: Sun, 01 Nov 2026 03:00:00 GMT
</code></pre>
<p>The browser sends it back. If nothing has changed, the server answers without a body:</p>
<pre><code>GET /static/app.css HTTP/1.1          HTTP/1.1 304 Not Modified
If-None-Match: &quot;3f9a01&quot;               ETag: &quot;3f9a01&quot;
</code></pre>
<p>The copy is fresh again, and only a few bytes were sent. Without an ETag, the browser uses the date: <code>If-Modified-Since</code>. If the ETag begins with <code>W/</code>, it is <strong>weak</strong>: the content means the same, but the bytes may differ, for example because of compression.</p>
<p>With curl:</p>
<pre><code>curl -I https://shop.harbourline.lab/static/app.css
curl -i -H &#39;If-None-Match: &quot;3f9a01&quot;&#39; https://shop.harbourline.lab/static/app.css
</code></pre>
<p>The quotes belong to the ETag. So put single quotes around the whole header.</p>
<h2 id="s-reloading">Reloading</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You do</th>
<th>The browser does</th>
</tr>
</thead>
<tbody><tr>
<td>Click a link, or Enter in the address bar</td>
<td>Uses fresh copies without asking</td>
</tr>
<tr>
<td>Reload (F5)</td>
<td>Asks for the page, with <code>If-None-Match</code> or <code>max-age=0</code></td>
</tr>
<tr>
<td>Reload without cache (Ctrl+F5)</td>
<td>Forgets the copies, and loads everything again</td>
</tr>
<tr>
<td>Tick <code>No cache</code> in the DevTools</td>
<td>The same, as long as the DevTools are open</td>
</tr>
</tbody></table></div>
<p>If a page looks wrong only on your computer, try the third line first.</p>
<h2 id="s-the-shared-cache">The shared cache</h2>
<p>A shared cache looks at the method and the address. It does <strong>not</strong> look at who you are. Watch what happens if a private page gets in:</p>
<ol>
<li>Mary opens <code>/account</code>. The cache does not know it, asks the shop, and gets Mary&#39;s page.</li>
<li>The answer says <code>max-age=2592000</code>. The cache keeps it, as it was told.</li>
<li>A stranger opens <code>/account</code>. The cache has a copy, and gives it to him.</li>
</ol>
<p>The shop is not even asked. No password was stolen, nothing was broken into. This has happened to large companies. The protection is one line: <code>Cache-Control: private, no-store</code>.</p>
<p>Most CDNs say what they did, in a header such as <code>X-Cache: HIT</code> or <code>MISS</code>, or <code>CF-Cache-Status</code>. <code>Age</code> says how many seconds old the copy is. A tester signs in, opens a private page, and then asks for the same address without a cookie.</p>
<p><strong>Deleting from the cache.</strong> After a repair, the wrong copies are still there. Every CDN has a button or a command to delete them. Ours understands an extra method, as many caches do: <code>curl -X PURGE https://edge.harbourline.lab/account</code>. Only computers of our own network may use it. The copies in the browsers of the visitors cannot be deleted by anybody but them.</p>
<h2 id="s-caching-in-nginx">Caching in nginx</h2>
<pre><code>server {
    location / {
        proxy_pass http://127.0.0.1:3000;
    }
    location /static/ {
        expires 1h;
        proxy_pass http://127.0.0.1:3000;
    }
}
</code></pre>
<p><code>expires 1h;</code> writes <code>Expires</code> and <code>Cache-Control: max-age=3600</code>. It <strong>replaces</strong> the <code>Cache-Control</code> that the application sent. If it stands directly in <code>server</code>, it counts for every page, also for the ones that said <code>no-store</code>. That is what Martin did.</p>
<p>After a change: <code>sudo nginx -t</code>, then <code>sudo systemctl reload nginx</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching" target="_blank" rel="noopener noreferrer">HTTP caching, MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9111" target="_blank" rel="noopener noreferrer">RFC 9111, HTTP Caching</a></li>
<li><a href="https://nginx.org/en/docs/http/ngx_http_headers_module.html" target="_blank" rel="noopener noreferrer">expires, in the manual of nginx</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"steamxmas",title:"Merry Christmas, stranger",story:"On Christmas Day 2015 the shop of Steam was under attack. To help, a new rule for caching was switched on, and it was wrong. For 90 minutes people saw the pages of others: names, addresses, what they had bought. About 34,000 users were affected. Nobody had to break in.",clue:"Look at the edge on that day: ask it for the address `/christmas`.",when:"sentLike(/edge\\.harbourline\\.lab\\/christmas/)",link:["The report of Valve","https://store.steampowered.com/news/19852"],clueHtml:"Look at the edge on that day: ask it for the address <code>/christmas</code>."},{id:"born1981",title:"Born to be stale",story:"Millions of PHP sites say that their pages expired on Thu, 19 Nov 1981 at 08:52. Any date in the past would do. But this one is a birthday: Sascha Schumann wrote that part of PHP, and he put himself into it. The web was not even invented on that day.",clue:"Ask for something that changed after a birthday: send `If-Modified-Since: Thu, 19 Nov 1981 08:52:00 GMT`.",when:"rawLike(/19 Nov 1981/)",link:["Easter eggs in PHP","https://php.watch/articles/php-easter-eggs"],clueHtml:"Ask for something that changed after a birthday: send <code>If-Modified-Since: Thu, 19 Nov 1981 08:52:00 GMT</code>."},{id:"immutable",title:"The question with one answer",story:"In 2014 Facebook looked at its servers. For 60 percent of all requests for fixed files, the answer was 304: nothing has changed. These files could never change, but browsers asked at every reload. Firefox got a new word for that, immutable. Chrome simply stopped asking.",clue:"Make a server say it, or say it yourself: send a request with `Cache-Control: immutable`.",when:"rawLike(/cache-control: ?[^\\n]*immutable/i)",link:["This browser tweak saved 60% of requests","https://engineering.fb.com/2017/01/26/web/this-browser-tweak-saved-60-of-requests-to-facebook/"],clueHtml:"Make a server say it, or say it yourself: send a request with <code>Cache-Control: immutable</code>."}]},{schema_version:1,id:"09-redirects",title:"Redirects: please go over there",summary:"The tracking site has moved four times. Some links go in circles, a damage report gets lost on the way, and one link of ours leads to strangers. Follow every step.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["http","redirects",301,302,308,"open redirect","curl"],objectives:["Follow a chain of redirects step by step","Choose between 301 302 303 307 and 308","Find the cause of a redirect loop","Close an open redirect"],standards:{rfc:["RFC 9110"],cwe:["CWE-601"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"track01",ip:"10.20.4.34"},kits:["web"],apps:["terminal","tide","bench","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Paige: three complaints about track",body:"1. Old links are slow. 2. The customer area never opens. 3. Damage reports from the old app do not arrive. And the bank asks why a link with our name leads to a prize game. You are signed in on the server, track01. The sudo password is shellschool.",icon:"terminal"},web:{sites:[{use:"track",nginx:`server {
    listen 80;
    server_name track.harbourline.lab;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name track.harbourline.lab;
    ssl_certificate /etc/ssl/certs/track.pem;
    ssl_certificate_key /etc/ssl/private/track.key;

    location / {
        proxy_pass http://127.0.0.1:4000;
    }

    # short links from e-mails go through /go?to=...
    location = /go {
        proxy_pass http://127.0.0.1:4000;
    }
}
`},"prizes"],bench:{host:"track.harbourline.lab",port:443}}},checks:[{id:"first",title:"Ask for `https://track.harbourline.lab/2019/HL-4402`, an address from an old e-mail. Which status do you get?",type:"answer_submitted",prompt:"Number",accept:["301","301 Moved Permanently"],see:{t:"How a redirect works",id:"s-how-a-redirect-works"},near:[{k:"ans",v:"200",html:"Did you use <code>-L</code>? Then you see the end of the trail. Leave it out, and look at the first answer."},{k:"ans",v:"308",html:"That one comes later on the trail. What is the first answer?"}],hints:["<code>curl -I</code> shows only the headers.","<code>curl -I https://track.harbourline.lab/2019/HL-4402</code>","The first line says <strong>301</strong>, which means moved for ever."],learnHtml:"curl does not follow by itself. That is an advantage, because you see what the server really says. The answer has no page, only a number and a new address in <code>location</code>.",answer:{v:"301"},titleHtml:"Ask for <code>https://track.harbourline.lab/2019/HL-4402</code>, an address from an old e-mail. Which status do you get?"},{id:"hops",title:"Follow the trail to its end. How many redirects are there on the way?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Following with curl",id:"s-following-with-curl"},near:[{k:"ans",v:"4",html:"Four answers came, and the last one is the page itself. How many of them were redirects?"}],hints:["Now add <code>-L</code>, together with <code>-I</code>.","Count the lines that begin with <code>location</code>, or let curl count: <code>-w &#39;%{num_redirects}&#39;</code>.","<code>curl -sL -o /dev/null -w &#39;%{num_redirects}\\n&#39; https://track.harbourline.lab/2019/HL-4402</code> prints <strong>3</strong>."],learnHtml:"The first address leads to the second, and that is not the end. Somebody added a new redirect at every move, and never cleaned up. Each step costs the customer time.",answer:{v:"3"},titleHtml:"Follow the trail to its end. How many redirects are there on the way?"},{id:"end",title:"What is the last address, where the page really is?",type:"answer_submitted",prompt:"https://...",accept:["https://track.harbourline.lab/v3/HL-4402","/v3/HL-4402","v3/HL-4402"],see:{t:"Following with curl",id:"s-following-with-curl"},near:[{k:"ans",v:"../v3/HL-4402",html:"That is how the server writes it. What does it mean, if you are at <code>/v2/HL-4402</code>?"}],hints:["Look at the last line with <code>location</code>. It is written relative to the address before.","<code>../v3/HL-4402</code>, seen from <code>/v2/HL-4402</code>, is <code>/v3/HL-4402</code>. curl can also tell you: <code>-w &#39;%{url_effective}&#39;</code>.",'The page is at <strong><a href="https://track.harbourline.lab/v3/HL-4402" target="_blank" rel="noopener noreferrer">https://track.harbourline.lab/v3/HL-4402</a></strong>.'],learnHtml:"The first link could lead directly to this place. Then the customer would wait for one step instead of three. This is the repair for the first complaint.",answer:{v:"https://track.harbourline.lab/v3/HL-4402"},titleHtml:"What is the last address, where the page really is?"},{id:"today",title:"`/today` leads to the timetable of the day. Which status fits a target that changes every day?",type:"answer_submitted",prompt:"Number",accept:["302","302 Found"],see:{t:"Five codes for one job",id:"s-five-codes-for-one-job"},near:[{k:"ans",v:"301",html:"301 means for ever. Browsers would remember it. What does the server really send?"}],hints:["<code>curl -I https://track.harbourline.lab/today</code>","Read the first line.","The status is <strong>302</strong> Found."],learnHtml:"Tomorrow this address leads somewhere else. If the browser remembered it for ever, you would see the timetable of today for the rest of your life. So the server uses a code that counts only this time.",answer:{v:"302"},titleHtml:"<code>/today</code> leads to the timetable of the day. Which status fits a target that changes every day?"},{id:"loop",title:"Open `https://track.harbourline.lab/closed` in Tidebrowser",type:"simulated_state",condition:"tide.error == loop",see:{t:"Going in circles",id:"s-going-in-circles"},near:[{k:"if",cond:"tide.url ~ /track\\.harbourline\\.lab\\/$/",html:"That is the start page. Click <code>The old customer area</code>, or type the address with <code>/closed</code>."}],hints:["Type the address into the address bar, with <code>https://</code>.","<code>https://track.harbourline.lab/closed</code>. The browser shows an error, and that is what you want to see."],learnHtml:"This is the second complaint. The browser follows and follows, and after about 20 steps it has had enough. Open the DevTools and look at the list: two addresses take turns.",answer:{steps:["<code>https://track.harbourline.lab/closed</code>.","The browser shows an error, and that is what you want to see."]},titleHtml:"Open <code>https://track.harbourline.lab/closed</code> in Tidebrowser"},{id:"code",title:"Let curl follow the same address. With which **exit code** does it give up?",detail:"The shell keeps it in `$?`",type:"answer_submitted",prompt:"Number",accept:["47"],see:{t:"Going in circles",id:"s-going-in-circles"},near:[{k:"ans",v:"50",html:"After 50 steps it gives up. But which number does <code>echo $?</code> print?"},{k:"ans",v:"0",html:"Without <code>-L</code>, curl does not follow, and is content. Add <code>-L</code>."}],hints:["The variable <code>$?</code> holds the exit code of the last command.","<code>curl -sL https://track.harbourline.lab/closed; echo $?</code>","curl prints an error and ends with <strong>47</strong>."],learnHtml:"A script cannot see an error page. It looks at the <strong>exit code</strong> of the program: 0 is good, everything else is a problem. curl has its own number for too many redirects.",answer:{v:"47"},titleHtml:"Let curl follow the same address. With which <strong>exit code</strong> does it give up?",detailHtml:"The shell keeps it in <code>$?</code>"},{id:"member",title:"The page waits for a cookie that nobody sets any more: `member`. Send it, and get out of the circle",type:"simulated_state",condition:"sentLike(/\\/welcome-back 200/)",see:{t:"Going in circles",id:"s-going-in-circles"},near:[{k:"if",cond:"sentLike(/\\/welcome-back 302/)",html:"Still sent away. The cookie must be called exactly <code>member</code>."},{k:"prog",name:"curl"}],hints:["curl sends a cookie with <code>-b &#39;name=value&#39;</code>.","Any value is enough here, for example <code>member=1</code>.","<code>curl -L -b member=1 https://track.harbourline.lab/closed</code>"],learnHtml:"Why does the page send you away? It looks for a cookie, <code>member</code>. The old sign-in used to set it, and the new one does not. If you bring the cookie yourself, the circle ends. So you have found the cause.",answer:{cmds:["curl -L -b member=1 https://track.harbourline.lab/closed"]},titleHtml:"The page waits for a cookie that nobody sets any more: <code>member</code>. Send it, and get out of the circle"},{id:"lost",title:"Send `text=wet` with `-L` to `/damage-old`, like the old app. Nothing is stored. With which method did the **second** request arrive?",detail:"`-v` shows every request",type:"answer_submitted",prompt:"Method",accept:["GET"],see:{t:"Five codes for one job",id:"s-five-codes-for-one-job"},near:[{k:"ans",v:"POST",html:"That was the first request. What comes after the 301? Look for the second line with <code>&gt;</code>."}],hints:["<code>curl -vL -d text=wet https://track.harbourline.lab/damage-old</code>","Look for the lines that begin with <code>&gt; POST</code> and <code>&gt; GET</code>.","After the 301, curl continues with <strong>GET</strong>, as browsers do. The body is lost."],learnHtml:"This is the third complaint. The report is sent, no error appears, and nothing is stored. Look at both requests with <code>-v</code>. The lines with <code>&gt;</code> are what curl sends.",answer:{v:"GET"},titleHtml:"Send <code>text=wet</code> with <code>-L</code> to <code>/damage-old</code>, like the old app. Nothing is stored. With which method did the <strong>second</strong> request arrive?",detailHtml:"<code>-v</code> shows every request"},{id:"kept",title:"The address `/damage-moved` leads to the same place, but with another status. Send the report there. Which status keeps the method and the body?",type:"answer_submitted",prompt:"Number",accept:["308","308 Permanent Redirect"],see:{t:"Five codes for one job",id:"s-five-codes-for-one-job"},near:[{k:"ans",v:"201",html:"That is the last answer: the report is stored. Which status came before it?"},{k:"ans",v:"307",html:"The brother of this one is only for this time. Read the first line again."}],hints:["The same command with <code>/damage-moved</code>. Add <code>-i</code> to see every answer.","<code>curl -iL -d text=wet https://track.harbourline.lab/damage-moved</code>","It is <strong>308</strong> Permanent Redirect."],learnHtml:"Only the number is different, and the report arrives. This code came later than the others, and it forbids to change the method. The old app can stay as it is, if the server uses it.",answer:{v:"308"},titleHtml:"The address <code>/damage-moved</code> leads to the same place, but with another status. Send the report there. Which status keeps the method and the body?"},{id:"form",title:"Now with a good form: open `/damage` in Tidebrowser, send a report, and reload the page that thanks you. Only one report is stored",type:"simulated_state",condition:"sentLike(/^browser POST \\S+\\/damage-ask 303/) && sentLike(/^browser GET \\S+\\/damage-thanks 200/) && tide.reloads >= 1",see:{t:"A form that you can reload",id:"s-a-form-that-you-can-reload"},near:[{k:"if",cond:"sentLike(/^browser GET \\S+\\/damage-thanks 200/)",html:"Your report is stored. Now reload this page."}],hints:["Open <code>https://track.harbourline.lab/damage</code>, write something and send it.","Then press the button for reloading, or F5, on the page that says thank you.","No question appears, and <code>/damage</code> still counts only one report from the form."],learnHtml:"After an order you see a page. If you reload it, is there a second order? Not here. The server answers the form with 303, and your browser loads the thank-you page with a normal GET.",answer:{steps:["No question appears, and <code>/damage</code> still counts only one report from the form."]},titleHtml:"Now with a good form: open <code>/damage</code> in Tidebrowser, send a report, and reload the page that thanks you. Only one report is stored"},{id:"short",title:"In the e-mails of Harbourline stands `https://track.harbourline.lab/s/tide`. Where does it end?",type:"answer_submitted",prompt:"Address",accept:["https://track.harbourline.lab/timetable/2026-11-19","/timetable/2026-11-19","timetable/2026-11-19"],see:{t:"Following with curl",id:"s-following-with-curl"},near:[{k:"ans",v:"/go?to=%2Ftimetable%2F2026-11-19",html:"That is the second step, and an interesting one. Where does it lead?"}],hints:["<code>curl -IL https://track.harbourline.lab/s/tide</code>","The last <code>location</code> is the place where it ends.",'It ends at <strong><a href="https://track.harbourline.lab/timetable/2026-11-19" target="_blank" rel="noopener noreferrer">https://track.harbourline.lab/timetable/2026-11-19</a></strong>.'],learnHtml:"Before you click a short link, you can ask where it goes. curl does not run scripts and does not show pictures, so it is a safe way to look. Read every step on the way.",answer:{v:"https://track.harbourline.lab/timetable/2026-11-19"},titleHtml:"In the e-mails of Harbourline stands <code>https://track.harbourline.lab/s/tide</code>. Where does it end?"},{id:"open",title:"On the way was `/go?to=...`. Use it to build a link that begins with `https://track.harbourline.lab/`, but opens `https://prizes.example/`. Open it in Tidebrowser",type:"simulated_state",condition:"sentLike(/track\\.harbourline\\.lab\\/go\\?to=\\S*prizes\\.example\\S* 302/) && tide.url ~ /prizes\\.example/",see:{t:"Open redirects",id:"s-open-redirects"},near:[{k:"if",cond:"sentLike(/\\/go\\?to=prizes\\S* 302/)",html:"Without <code>https://</code>, the browser believes that it is a page on the same server. Write the whole address."},{k:"if",cond:"sentLike(/^curl \\w+ \\S+\\/go\\?to=\\S*prizes\\.example\\S* 302/)",html:"The link works. Now open it in Tidebrowser, as a customer would."}],hints:["The link begins with <code>https://track.harbourline.lab/go?to=</code>.","Behind the equals sign comes the target, <code>https://prizes.example/</code>.","<code>https://track.harbourline.lab/go?to=https://prizes.example/</code>"],learnHtml:"Think like somebody who wants to cheat. The address <code>/go</code> takes any target. Your link begins with the name of a company that people know, and it leads to a stranger. Open it yourself, and look at the address bar.",answer:{steps:["<code>https://track.harbourline.lab/go?to=https://prizes.example/</code>"]},titleHtml:"On the way was <code>/go?to=...</code>. Use it to build a link that begins with <code>https://track.harbourline.lab/</code>, but opens <code>https://prizes.example/</code>. Open it in Tidebrowser"},{id:"fix",title:"Close it in `/etc/nginx/sites-available/track`: `/go` may only lead to pages of our own site. Other targets get **400**",type:"simulated_state",condition:"sentLike(/track\\.harbourline\\.lab\\/go\\?to=https?\\S* 400/) && sentLike(/track\\.harbourline\\.lab\\/go\\?to=(\\/|%2F){2}\\S* 400/i)",detail:"The line is in the lesson. Reload nginx, then test two targets: `https://prizes.example/` and `//prizes.example/`",see:{t:"Open redirects",id:"s-open-redirects"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>nginx -t</code> found a mistake. Are the quotes, the brackets and the semicolon there?"},{k:"if",cond:"sentLike(/\\/go\\?to=https?\\S* 400/)",html:"The first target is refused. Now try the one without a scheme: <code>//prizes.example/</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/track, /\\$arg_to/)",html:"The rule is in the file. Reload nginx, and then test both targets."},{k:"prog",name:"nginx"}],hints:["<code>sudo nano /etc/nginx/sites-available/track</code>. The block <code>location = /go</code> is at the end.","Put this in front of <code>proxy_pass</code>: <code>if ($arg_to !~* &quot;^(/|%2F)\\w&quot;) { return 400; }</code>. Then <code>sudo nginx -t</code> and <code>sudo systemctl reload nginx</code>.","Test both: <code>curl -I &#39;https://track.harbourline.lab/go?to=https://prizes.example/&#39;</code> and <code>curl -I &#39;https://track.harbourline.lab/go?to=//prizes.example/&#39;</code>"],learnHtml:"Do not collect a list of bad targets, there is always one more. Say what is allowed: one slash, then a letter. Everything else gets 400. Then test with the two usual tricks.",answer:{cmds:[`sudo sed -i 's#location = /go {#&\\n        if ($arg_to !~* "^(/|%2F)\\\\w") {\\n            return 400;\\n        }#' /etc/nginx/sites-available/track`,"sudo nginx -t && sudo systemctl reload nginx","curl -I 'https://track.harbourline.lab/go?to=https://prizes.example/'","curl -I 'https://track.harbourline.lab/go?to=//prizes.example/'"]},titleHtml:"Close it in <code>/etc/nginx/sites-available/track</code>: <code>/go</code> may only lead to pages of our own site. Other targets get <strong>400</strong>",detailHtml:"The line is in the lesson. Reload nginx, then test two targets: <code>https://prizes.example/</code> and <code>//prizes.example/</code>"},{id:"works",title:"Make sure that you broke nothing: follow `/s/tide` once more, to the end",type:"simulated_state",condition:"sinceLike(fix, /\\/timetable\\/2026-11-19 200/)",see:{t:"Open redirects",id:"s-open-redirects"},near:[{k:"if",cond:"sentLike(/\\/go\\?to=%2Ftimetable\\S* 400/)",html:"Your rule refuses the good link too. In the address stands <code>%2F</code> instead of the slash, so the pattern must allow both."},{k:"prog",name:"curl"}],hints:["The same command as before: <code>curl -IL https://track.harbourline.lab/s/tide</code>","The last answer must be 200."],learnHtml:"A lock that also keeps the owner out is not a good lock. The short links in the e-mails must still work. Follow one to its end.",answer:{cmds:["curl -IL https://track.harbourline.lab/s/tide"]},titleHtml:"Make sure that you broke nothing: follow <code>/s/tide</code> once more, to the end"}],flags:[],quiz:[{id:"q1",prompt:"What does the browser need besides the status 301?",options:["The header Refresh with a time","The header Location","A body with a link to the new page","A cookie that remembers the old address"],correct:1,explanation:"Without `Location` it does not know where to go. Then it shows the body, if there is one.",promptHtml:"What does the browser need besides the status 301?",optionsHtml:["The header Refresh with a time","The header Location","A body with a link to the new page","A cookie that remembers the old address"],explHtml:"Without <code>Location</code> it does not know where to go. Then it shows the body, if there is one."},{id:"q2",prompt:"You move a page for good, and forms are sent to it. Which status do you choose?",options:["302","303","308","200"],correct:2,explanation:"308 is permanent, and it keeps the method and the body. With 301, most programs turn a POST into a GET.",promptHtml:"You move a page for good, and forms are sent to it. Which status do you choose?",optionsHtml:["302","303","308","200"],explHtml:"308 is permanent, and it keeps the method and the body. With 301, most programs turn a POST into a GET."},{id:"q3",prompt:"Why does a good shop answer an order with 303?",options:["It is faster, because the browser skips the answer","It tells the browser to keep the order in its cache","It hides the order number from the address bar","The next page comes with GET, so a reload does not order again"],correct:3,explanation:"This is called Post/Redirect/Get. The page in the browser is the result of a GET, and that can be repeated without harm.",promptHtml:"Why does a good shop answer an order with 303?",optionsHtml:["It is faster, because the browser skips the answer","It tells the browser to keep the order in its cache","It hides the order number from the address bar","The next page comes with GET, so a reload does not order again"],explHtml:"This is called Post/Redirect/Get. The page in the browser is the result of a GET, and that can be repeated without harm."},{id:"q4",prompt:"A wrong 301 was online for one hour. Why is this worse than a wrong 302?",options:["A 301 also deletes the cookies of the old address","A 301 looks like an error page","Browsers may remember a 301 for a long time","A 301 needs more requests"],correct:2,explanation:"A 301 may be cached without any further permission. Test with 302 first, and change to 301 when everything is right.",promptHtml:"A wrong 301 was online for one hour. Why is this worse than a wrong 302?",optionsHtml:["A 301 also deletes the cookies of the old address","A 301 looks like an error page","Browsers may remember a 301 for a long time","A 301 needs more requests"],explHtml:"A 301 may be cached without any further permission. Test with 302 first, and change to 301 when everything is right."},{id:"q5",prompt:"Why is an open redirect useful for a criminal?",options:["His link shows a name that people trust","He can switch off the encryption for this visit","He can change the page that the site shows","He can read the cookies of the site that redirects"],correct:0,explanation:"People and mail filters look at the name at the beginning. Where the journey ends, they see too late.",promptHtml:"Why is an open redirect useful for a criminal?",optionsHtml:["His link shows a name that people trust","He can switch off the encryption for this visit","He can change the page that the site shows","He can read the cookies of the site that redirects"],explHtml:"People and mail filters look at the name at the beginning. Where the journey ends, they see too late."}],groups:[{title:"Follow the trail",checks:["first","hops","end","today"]},{title:"Round and round",checks:["loop","code","member"]},{title:"What happens to a form?",checks:["lost","kept","form"]},{title:"Where does it lead?",checks:["short","open","fix","works"]}],walk:`<ol>
<li><code>curl -I https://track.harbourline.lab/2019/HL-4402</code></li>
<li>The same with <code>-IL</code>, and count the lines with <code>location</code>.</li>
<li>Look at the last <code>location</code>, or use <code>-w &#39;%{url_effective}&#39;</code>.</li>
<li><code>curl -I https://track.harbourline.lab/today</code></li>
<li>Open <code>/closed</code> in Tidebrowser.</li>
<li><code>curl -sL https://track.harbourline.lab/closed; echo $?</code></li>
<li><code>curl -L -b member=1 https://track.harbourline.lab/closed</code></li>
<li><code>curl -vL -d text=wet https://track.harbourline.lab/damage-old</code></li>
<li><code>curl -iL -d text=wet https://track.harbourline.lab/damage-moved</code></li>
<li>Use the form at <code>/damage</code>, then the button for reloading.</li>
<li><code>curl -IL https://track.harbourline.lab/s/tide</code></li>
<li>Type the link into the address bar.</li>
<li>Add the <code>if</code>, reload nginx, and test with <code>curl -I</code>.</li>
<li>Number 11 once more.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a redirect works, and how to follow one step by step</li>
<li>The difference between 301, 302, 303, 307 and 308</li>
<li>Why some redirects run in circles</li>
<li>What an <strong>open redirect</strong> is, and how to close it</li>
</ul>
<h2 id="s-how-a-redirect-works">How a redirect works</h2>
<p>The server does not send the page. It sends a status that begins with 3, and an address:</p>
<pre><code>GET /today HTTP/1.1                   HTTP/1.1 302 Found
Host: track.harbourline.lab           Location: /timetable/2026-11-18
</code></pre>
<p>The browser immediately sends a second request to the new address. You see only the last page. <code>Location</code> can be a complete address, or a path on the same server. <code>../v3/HL-4402</code> is also allowed, and is counted from the current address.</p>
<p>If the first address had a fragment, such as <code>#prices</code>, the browser takes it along.</p>
<h2 id="s-following-with-curl">Following with curl</h2>
<p>Without an option, curl shows you the redirect and stops. That is good for looking around.</p>
<pre><code>curl -I https://track.harbourline.lab/today        only the first answer
curl -L https://...                                follow to the end
curl -IL https://...                               the headers of every step
curl -sL -o /dev/null -w &#39;%{num_redirects} %{url_effective}\\n&#39; https://...
</code></pre>
<p>The last line prints how many steps there were, and where the journey ended. curl gives up after 50 steps, a browser after about 20.</p>
<p>Every step costs a full round trip. Three steps on a slow mobile line are more than half a second, before anything appears. If you find a chain, let the first address lead directly to the last one.</p>
<h2 id="s-five-codes-for-one-job">Five codes for one job</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>How long?</th>
<th>What happens to a POST?</th>
</tr>
</thead>
<tbody><tr>
<td><strong>301</strong> Moved Permanently</td>
<td>For ever</td>
<td>Usually becomes a GET, the body is lost</td>
</tr>
<tr>
<td><strong>308</strong> Permanent Redirect</td>
<td>For ever</td>
<td>Stays a POST, with its body</td>
</tr>
<tr>
<td><strong>302</strong> Found</td>
<td>This time</td>
<td>Usually becomes a GET</td>
</tr>
<tr>
<td><strong>307</strong> Temporary Redirect</td>
<td>This time</td>
<td>Stays a POST, with its body</td>
</tr>
<tr>
<td><strong>303</strong> See Other</td>
<td>This time</td>
<td>Always becomes a GET, on purpose</td>
</tr>
</tbody></table></div>
<p>Why are there five? 301 and 302 were meant to keep the method. The first browsers changed POST to GET anyway, and the whole web got used to it. So 307 and 308 were added, with a strict rule.</p>
<p><strong>For ever</strong> is meant seriously. Browsers may store a 301 or a 308, and next time they go directly to the new address, without asking. If you make a mistake, you cannot call these browsers back. Try with 302 first.</p>
<h2 id="s-a-form-that-you-can-reload">A form that you can reload</h2>
<p>What happens if you press F5 after an order? If the page is the answer to a POST, the browser has to send the order again. It asks you first, and many people click yes.</p>
<p>The good way is <strong>Post/Redirect/Get</strong>:</p>
<pre><code>POST /damage-ask        -&gt;  303 See Other, Location: /damage-thanks
GET  /damage-thanks     -&gt;  200 OK, &quot;Thank you&quot;
</code></pre>
<p>Now the page in the browser is the answer to a GET. You can reload it as often as you like.</p>
<h2 id="s-going-in-circles">Going in circles</h2>
<p><code>/closed</code> says &quot;go to <code>/welcome-back</code>&quot;, and <code>/welcome-back</code> says &quot;go to <code>/closed</code>&quot;. The browser stops with an error such as &quot;too many redirects&quot;.</p>
<p>Usual causes:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Cause</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td>A missing cookie</td>
<td>The page needs it, sends you to the sign-in, and that sends you back</td>
</tr>
<tr>
<td>Two servers disagree about https</td>
<td>The proxy speaks http with the application. The application wants https, and redirects for ever</td>
</tr>
<tr>
<td>With and without <code>www</code></td>
<td>One rule adds it, another one takes it away</td>
</tr>
</tbody></table></div>
<p>Look at the steps with <code>curl -IL</code>, and ask: what would the server have to see, so that it does not send me away?</p>
<p>Not every redirect is a status. A page can contain <code>&lt;meta http-equiv=&quot;refresh&quot; content=&quot;1; url=/new&quot;&gt;</code>, or a script that changes the address. curl does not follow those.</p>
<h2 id="s-open-redirects">Open redirects</h2>
<p>Many sites have an address that sends you on: <code>/go?to=/timetable</code>. It is used for counting clicks, or for coming back after the sign-in. The danger is a target that nobody checks:</p>
<pre><code>https://track.harbourline.lab/go?to=https://prizes.example/
</code></pre>
<p>This link begins with a name that customers know. It ends at a stranger. Criminals put such links into e-mails, because people and mail filters look at the beginning. If a sign-in uses the redirect, secrets in the address can travel along.</p>
<p><strong>What does not help:</strong> to forbid <code>https://</code>. There are too many other ways to write a target:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Target</th>
<th>Leads to</th>
</tr>
</thead>
<tbody><tr>
<td><code>//prizes.example/</code></td>
<td>The same, with the scheme of the current page</td>
</tr>
<tr>
<td><code>/\\prizes.example/</code></td>
<td>The same, because browsers read <code>\\</code> as <code>/</code></td>
</tr>
<tr>
<td><code>https%3A%2F%2Fprizes.example</code></td>
<td>The same, only encoded</td>
</tr>
</tbody></table></div>
<p><strong>What helps:</strong> allow only what you know. A path on our own site begins with exactly <strong>one</strong> slash, and then a letter. In nginx:</p>
<pre><code>location = /go {
    if ($arg_to !~* &quot;^(/|%2F)\\w&quot;) {
        return 400;
    }
    proxy_pass http://127.0.0.1:4000;
}
</code></pre>
<p><code>$arg_to</code> is the value of <code>to</code> from the address, still encoded, so <code>%2F</code> can stand for the slash. <code>!~*</code> means &quot;does not fit this pattern, upper or lower case&quot;. <code>\\w</code> is a letter, a digit or <code>_</code>. Even better is a list of targets, with only a number in the address: <code>/go?id=7</code>.</p>
<p>After the change: <code>sudo nginx -t</code>, then <code>sudo systemctl reload nginx</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections" target="_blank" rel="noopener noreferrer">Redirections in HTTP, MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110#name-redirection-3xx" target="_blank" rel="noopener noreferrer">Redirection 3xx, in RFC 9110</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Unvalidated Redirects and Forwards, OWASP</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"unicycle",title:"Shorter, for people on one wheel",story:"In 2002 Kevin Gilbertson had a website about unicycles. The links in its newsgroup were so long that mail programs broke them in two. So he wrote a small service that turned them into short ones. TinyURL became one of the best-known sites of the web, thanks to a wheel.",clue:"There may be another short link on this server. Try `/s/unicycle`.",when:"sentLike(/\\/s\\/unicycle/)",link:["TinyURL","https://en.wikipedia.org/wiki/TinyURL"],clueHtml:"There may be another short link on this server. Try <code>/s/unicycle</code>."},{id:"vbly",title:"Short links from Libya",story:"Short links often end with .ly, the ending of Libya. In 2010 the registry there took away the domain vb.ly, a link shortener that called itself friendly to adults. It did not fit the local law, they said. From one day to the next, every one of its links was dead.",clue:"Let `/go` lead to an address that ends with `.ly`.",when:"sentLike(/\\/go\\?to=\\S*\\.ly\\b/)",link:["Libya deletes a .ly domain","https://thenextweb.com/news/libya-deletes-ly-domain-without-warning-or-notice-bit-ly-en-garde"],clueHtml:"Let <code>/go</code> lead to an address that ends with <code>.ly</code>."},{id:"ketchup",title:"Not that kind of sauce",story:"A man in Germany scanned the code on his ketchup bottle in 2015. It should have led to a game of Heinz, where you could design a label. The game was over, the domain had run out, and a site for adults had bought it. The bottles, of course, were still on many tables.",clue:"What was printed on the bottle? Ask track for `/ketchup`.",when:"sentLike(/\\/ketchup/)",link:["Hold on to your domains","https://thenextweb.com/news/heinz-qr-code-leads-customer-to-porn-or-why-you-should-hold-on-to-your-domains"],clueHtml:"What was printed on the bottle? Ask track for <code>/ketchup</code>."}]},{schema_version:1,id:"10-transfer",title:"Big files: pieces and compression",summary:"A film of 24 kB would be nothing in the office. On a ship it breaks off in the middle, every time. Load it in pieces, save bytes with compression, and prove that nothing is damaged.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["http","range requests",206,"gzip","chunked","sha256","curl"],objectives:["Load a part of a file","Continue a broken download","Check a file with its checksum","Explain compression and chunked transfer"],standards:{rfc:["RFC 9110","RFC 9112","RFC 1952"],cwe:["CWE-409","CWE-354"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["terminal","tide","bench","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Martin, on board: it always breaks off",body:"I need film.bin from depot.harbourline.lab. The satellite line drops after a few seconds, and then I start again from zero. Is there a better way? And everything costs money by the kilobyte here.",icon:"terminal"},files:[{path:"/home/learner/Documents/berth-plan.txt",age:1,content:`Berth plan, week 47
2  Aurora, 120 m
4  closed, crane repair
5  Kittiwake, 85 m
`}],web:{sites:["depot"],bench:{host:"depot.harbourline.lab",port:443}}},checks:[{id:"size",title:"How large is `https://depot.harbourline.lab/film.bin`? Find out **without** loading it",type:"answer_submitted",prompt:"Bytes",accept:["24014","24014 bytes","24014 b"],see:{t:"Ask before you load",id:"s-ask-before-you-load"},near:[{k:"prog",name:"curl"}],hints:["The option is <code>-I</code>.","<code>curl -I https://depot.harbourline.lab/film.bin</code>. The size is the length of the content.","<code>content-length</code> says <strong>24014</strong> bytes."],learnHtml:"On an expensive line, you ask first. A <code>HEAD</code> request brings the headers of the file, and not one byte of the film. The size is written there.",answer:{v:"24014"},titleHtml:"How large is <code>https://depot.harbourline.lab/film.bin</code>? Find out <strong>without</strong> loading it"},{id:"ranges",title:"Which header says that you may ask for parts of this file?",type:"answer_submitted",prompt:"Header",accept:["accept-ranges","accept-ranges: bytes"],see:{t:"Ask before you load",id:"s-ask-before-you-load"},near:[{k:"ans",v:"range",html:"That is what <strong>you</strong> send. How does the server offer it?"},{k:"ans",v:"bytes",html:"That is the value. What is the name of the header?"}],hints:["It is a header with a value of only one word: <code>bytes</code>.","Its name begins with <code>accept</code>.","The header is <strong>accept-ranges</strong>."],learnHtml:"Look at the same answer again. The server offers something that Martin needs. Without this header you could still try, but you would not know what happens.",answer:{v:"accept-ranges"},titleHtml:"Which header says that you may ask for parts of this file?"},{id:"start",title:"Load only the bytes 0 to 11. What do they say?",type:"answer_submitted",prompt:"Text",accept:["HARBOUR-FILM"],see:{t:"Only a part",id:"s-only-a-part"},near:[{k:"ans",v:"HARBOUR-FIL",html:"That is one too few. The last number is included."},{k:"prog",name:"curl"}],hints:["curl has the option <code>-r</code> for a range.","<code>curl -r 0-11 https://depot.harbourline.lab/film.bin</code>","The first bytes are <strong>HARBOUR-FILM</strong>."],learnHtml:"Now take a small piece from the beginning. Many kinds of files have a mark there that tells what they are. Counting starts at 0, so 0 to 11 are twelve bytes.",answer:{v:"HARBOUR-FILM"},titleHtml:"Load only the bytes 0 to 11. What do they say?"},{id:"tail",title:"Load only the **last** 14 bytes. Which word comes after `THE-END:`?",type:"answer_submitted",prompt:"Word",accept:["tern","THE-END: tern"],see:{t:"Only a part",id:"s-only-a-part"},near:[{k:"cmd",re:"-r 14",fl:"",html:"Without a minus in front, the server does not know what you mean. Write <code>-r -14</code>."}],hints:["The range is <code>-14</code>. In front of the minus stands nothing.","<code>curl -r -14 https://depot.harbourline.lab/film.bin</code>","The file ends with <code>THE-END: tern</code>, so the word is <strong>tern</strong>."],learnHtml:"A minus in front means: count from the end. With a log of ten gigabytes this is very useful, because the newest lines are at the end.",answer:{v:"tern"},titleHtml:"Load only the <strong>last</strong> 14 bytes. Which word comes after <code>THE-END:</code>?"},{id:"half",title:"Play the broken line: save only the bytes 0 to 9999 as `~/film.bin`",type:"simulated_state",condition:"rawLike(/\\/film\\.bin [\\s\\S]*\\nrange: ?bytes=0-9999\\b[\\s\\S]*=>\\nHTTP\\/\\S+ 206/i) && wrote(/home/learner/film.bin)",see:{t:"Continue a download",id:"s-continue-a-download"},near:[{k:"if",cond:"rawLike(/range",html:"?bytes=0-10000/i): That is one byte too many. The numbers begin with 0, so 10000 bytes are 0 to 9999."},{k:"prog",name:"curl"}],hints:["A range from 0 to 9999, and <code>-o</code> for the name of the file.","Work in your home folder. <code>ls -l</code> shows the size afterwards.","<code>curl -r 0-9999 -o film.bin https://depot.harbourline.lab/film.bin</code>"],learnHtml:"You are Martin, and the line drops after 10000 bytes. We do it on purpose, with a range. Afterwards there is a file on your disk that looks like the film, but is only the beginning.",answer:{cmds:["cd","curl -r 0-9999 -o film.bin https://depot.harbourline.lab/film.bin"]},titleHtml:"Play the broken line: save only the bytes 0 to 9999 as <code>~/film.bin</code>"},{id:"resume",title:"Now continue where it stopped, without loading the first 10000 bytes again",type:"simulated_state",condition:"rawLike(/\\/film\\.bin [\\s\\S]*\\nrange: ?bytes=10000-[\\s\\S]*=>\\nHTTP\\/\\S+ 206/i)",see:{t:"Continue a download",id:"s-continue-a-download"},near:[{k:"cmd",re:"curl .*-C -[A-Za-z]",fl:"",html:"There is a space after the minus: <code>-C - -O</code>."},{k:"prog",name:"curl"}],hints:["The option is a capital <code>-C</code>. A single minus after it means: find out yourself.","Use <code>-O</code> or <code>-o film.bin</code>, so that curl finds the file.","<code>curl -C - -O https://depot.harbourline.lab/film.bin</code>"],learnHtml:"curl can look how much you have, and ask only for the rest. That saves almost half of the way here. With a file of four gigabytes, it saves the whole evening.",answer:{cmds:["curl -C - -O https://depot.harbourline.lab/film.bin"]},titleHtml:"Now continue where it stopped, without loading the first 10000 bytes again"},{id:"sum",title:"Is the file complete and correct? Load `film.bin.sha256` as well, and check it with `sha256sum -c`",type:"simulated_state",condition:"said(/sha256sum/, /film\\.bin: OK/)",see:{t:"Is it complete?",id:"s-is-it-complete"},near:[{k:"if",cond:"said(/sha256sum/, /FAILED/)",html:"Your copy is not complete. Continue the download with <code>curl -C - -O https://depot.harbourline.lab/film.bin</code>."},{k:"prog",name:"sha256sum"}],hints:["The fingerprint is at the same address, with <code>.sha256</code> at the end. Save it in the same folder.","<code>sha256sum -c</code> reads the file with the fingerprint, and looks for the film by itself.","<code>curl -O https://depot.harbourline.lab/film.bin.sha256</code>, then <code>sha256sum -c film.bin.sha256</code>"],learnHtml:"The size is right now, but is the content right as well? Somebody on the server has written down a fingerprint. Your computer calculates it again from your file, and compares.",answer:{cmds:["curl -O https://depot.harbourline.lab/film.bin.sha256","sha256sum -c film.bin.sha256"]},titleHtml:"Is the file complete and correct? Load <code>film.bin.sha256</code> as well, and check it with <code>sha256sum -c</code>"},{id:"beyond",title:"Ask for the bytes from 90000 on. There are none. Which status do you get?",type:"answer_submitted",prompt:"Number",accept:["416","416 Range Not Satisfiable"],see:{t:"Only a part",id:"s-only-a-part"},near:[{k:"ans",v:"404",html:"The file exists. Only the part does not. Look at the first line with <code>-i</code>."}],hints:["<code>-r 90000-</code> means from there to the end.","<code>curl -i -r 90000- https://depot.harbourline.lab/film.bin</code>","The status is <strong>416</strong> Range Not Satisfiable."],learnHtml:"The film has 24014 bytes, so there is no number 90000. A good server does not send something else instead. It says no, and it tells you how large the file really is.",answer:{v:"416"},titleHtml:"Ask for the bytes from 90000 on. There are none. Which status do you get?"},{id:"gz",title:"Load `/shipments.csv` with `--compressed`. Which header of the answer says how it was packed?",type:"answer_submitted",prompt:"Header",accept:["content-encoding","content-encoding: gzip"],see:{t:"Compression",id:"s-compression"},near:[{k:"ans",v:"accept-encoding",html:"That is your wish, in the lines with <code>&gt;</code>. What does the server answer?"},{k:"ans",v:"gzip",html:"That is the value. The question is about the name of the header."}],hints:["<code>curl -v --compressed https://depot.harbourline.lab/shipments.csv -o /dev/null</code>","In the lines with <code>&lt;</code>, look for the word <code>gzip</code>.","The header is <strong>content-encoding</strong>."],learnHtml:"The table is text with much repetition. Ask for a packed version. curl unpacks it for you, so you only notice it in the headers. <code>-v</code> shows them all, those you send and those you get.",answer:{v:"content-encoding"},titleHtml:"Load <code>/shipments.csv</code> with <code>--compressed</code>. Which header of the answer says how it was packed?"},{id:"ratio",title:"Compare the bytes on the line with and without `--compressed`. How many times smaller is it? A whole number is enough",detail:"`-w '%{size_download}'` prints the bytes that really came",type:"answer_submitted",prompt:"... times",accept:["7","seven","/^7([.,]\\d+)?( ?(x|times))?$/"],see:{t:"Compression",id:"s-compression"},near:[{k:"ans",v:"8",html:"Almost. It is 7 and a little more. Without rounding up, please."}],hints:["<code>curl -s -o /dev/null -w &#39;%{size_download}\\n&#39; https://depot.harbourline.lab/shipments.csv</code>","Then the same with <code>--compressed</code>. About 53700 and about 7400.","53700 divided by 7400 is a bit more than <strong>7</strong>."],learnHtml:"Martin pays by the kilobyte. Count what really travels. <code>size_download</code> counts the bytes on the line, before curl unpacks them. Then divide the larger number by the smaller one.",answer:{v:"7"},titleHtml:"Compare the bytes on the line with and without <code>--compressed</code>. How many times smaller is it? A whole number is enough",detailHtml:"<code>-w &#39;%{size_download}&#39;</code> prints the bytes that really came"},{id:"chunked",title:"`/live` has no `Content-Length`, because nobody knows the end yet. Ask with `--http1.1`. Which value has the header `Transfer-Encoding`?",type:"answer_submitted",prompt:"Value",accept:["chunked"],see:{t:"When the end is unknown",id:"s-when-the-end-is-unknown"},near:[{k:"ans",v:"gzip",html:"That would be a compression. Read the header <code>Transfer-Encoding</code>."},{k:"if",cond:"sentLike(/\\/live 200/)",html:"Do you see no such header? Then it was HTTP/2. Add <code>--http1.1</code>."}],hints:["Use <code>--http1.1</code>, because the newer versions do it in another way. And add <code>-i</code>.","<code>curl -i --http1.1 https://depot.harbourline.lab/live</code>","The value is <strong>chunked</strong>."],learnHtml:"A crane reports every box that it lifts. When the answer begins, nobody knows how many there will be. HTTP/1.1 has a way to send something whose size is unknown.",answer:{v:"chunked"},titleHtml:"<code>/live</code> has no <code>Content-Length</code>, because nobody knows the end yet. Ask with <code>--http1.1</code>. Which value has the header <code>Transfer-Encoding</code>?"},{id:"hex",title:"Look at the pieces with `--raw`. Every piece begins with its size. How many bytes has the first piece, as a normal number?",detail:"The size is hexadecimal, it counts with 16",type:"answer_submitted",prompt:"Bytes",accept:["24","24 bytes"],see:{t:"When the end is unknown",id:"s-when-the-end-is-unknown"},near:[{k:"ans",v:"18",html:"These are the right digits, but they are hexadecimal. The 1 stands for 16."},{k:"ans",v:"6",html:"There are six reports. But how large is the first piece?"}],hints:["<code>curl --raw --http1.1 https://depot.harbourline.lab/live</code>. The first line is <code>18</code>.","This number counts with 16 instead of 10: 1 x 16 + 8.","The first piece has <strong>24</strong> bytes. The shell can calculate it, too: <code>echo $((0x18))</code>."],learnHtml:"Normally curl puts the pieces together for you. With <code>--raw</code> you see them as they arrive. A size stands alone on a line, and the next piece may begin in the middle of a word.",answer:{v:"24"},titleHtml:"Look at the pieces with <code>--raw</code>. Every piece begins with its size. How many bytes has the first piece, as a normal number?",detailHtml:"The size is hexadecimal, it counts with 16"},{id:"put",title:"The other way round: upload `~/Documents/berth-plan.txt` with `curl -T` into the folder `/inbox/`",type:"simulated_state",condition:"sentLike(/ PUT \\S+\\/inbox\\/\\S+ 201/)",see:{t:"Sending a file",id:"s-sending-a-file"},near:[{k:"if",cond:"sentLike(/ PUT \\S+\\/inbox 404/)",html:"The slash at the end is missing: <code>/inbox/</code>."},{k:"prog",name:"curl"}],hints:["<code>-T</code>, then the file, then the address with the slash at the end.","<code>curl -i -T ~/Documents/berth-plan.txt https://depot.harbourline.lab/inbox/</code>"],learnHtml:"Martin also has to send something. <code>-T</code> uploads a file with PUT. If the address ends with a slash, curl puts the name of the file behind it. So the server knows what to call it.",answer:{cmds:["curl -i -T ~/Documents/berth-plan.txt https://depot.harbourline.lab/inbox/"]},titleHtml:"The other way round: upload <code>~/Documents/berth-plan.txt</code> with <code>curl -T</code> into the folder <code>/inbox/</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does the status 206 mean?",options:["The server needs more time for the rest","The file was compressed for the way","This is only the part you asked for","The file has changed"],correct:2,explanation:"`Content-Range` says which part it is, and how large the whole file is.",promptHtml:"What does the status 206 mean?",optionsHtml:["The server needs more time for the rest","The file was compressed for the way","This is only the part you asked for","The file has changed"],explHtml:"<code>Content-Range</code> says which part it is, and how large the whole file is."},{id:"q2",prompt:"How does a video player jump to the middle of a film?",options:["It asks for the bytes from there on","It sends the time to the server in a cookie","It asks for a second copy that begins in the middle","It loads faster"],correct:0,explanation:"This is why films need a server with `Accept-Ranges: bytes`. A download manager and a PDF viewer use the same trick.",promptHtml:"How does a video player jump to the middle of a film?",optionsHtml:["It asks for the bytes from there on","It sends the time to the server in a cookie","It asks for a second copy that begins in the middle","It loads faster"],explHtml:"This is why films need a server with <code>Accept-Ranges: bytes</code>. A download manager and a PDF viewer use the same trick."},{id:"q3",prompt:"Why does it make no sense to compress a JPEG or a ZIP file again?",options:["The picture would lose some of its colours","They are compressed already","Browsers unpack only text and never files","Their type does not allow a Content-Encoding"],correct:1,explanation:"Compression removes repetition. What is already compressed has none left. It costs time and saves nothing.",promptHtml:"Why does it make no sense to compress a JPEG or a ZIP file again?",optionsHtml:["The picture would lose some of its colours","They are compressed already","Browsers unpack only text and never files","Their type does not allow a Content-Encoding"],explHtml:"Compression removes repetition. What is already compressed has none left. It costs time and saves nothing."},{id:"q4",prompt:"A checksum of the file is right. What do you know?",options:["It contains no virus","The file is the newest version on the server","The file comes from the real owner of the site","It is the file the checksum was made for"],correct:3,explanation:"If an attacker can change the file on the server, he can change the checksum beside it, too. Then only a signature helps.",promptHtml:"A checksum of the file is right. What do you know?",optionsHtml:["It contains no virus","The file is the newest version on the server","The file comes from the real owner of the site","It is the file the checksum was made for"],explHtml:"If an attacker can change the file on the server, he can change the checksum beside it, too. Then only a signature helps."},{id:"q5",prompt:"How does the receiver of a chunked body know that it is finished?",options:["The server hangs up","The first piece says how many pieces will follow","A piece of size 0 arrives","The header Content-Length says how many bytes there are"],correct:2,explanation:"`0`, then an empty line. If the connection breaks before that, the receiver knows that something is missing.",promptHtml:"How does the receiver of a chunked body know that it is finished?",optionsHtml:["The server hangs up","The first piece says how many pieces will follow","A piece of size 0 arrives","The header Content-Length says how many bytes there are"],explHtml:"<code>0</code>, then an empty line. If the connection breaks before that, the receiver knows that something is missing."}],groups:[{title:"Only what you need",checks:["size","ranges","start","tail"]},{title:"The broken download",checks:["half","resume","sum","beyond"]},{title:"Smaller and without end",checks:["gz","ratio","chunked","hex"]},{title:"The other way",checks:["put"]}],walk:`<ol>
<li><code>curl -I https://depot.harbourline.lab/film.bin</code></li>
<li>Look at the same answer once more.</li>
<li><code>curl -r 0-11 https://depot.harbourline.lab/film.bin</code></li>
<li><code>curl -r -14 ...</code></li>
<li><code>curl -r 0-9999 -o film.bin ...</code></li>
<li><code>curl -C - -O ...</code></li>
<li><code>curl -O https://depot.harbourline.lab/film.bin.sha256</code>, then <code>sha256sum -c film.bin.sha256</code></li>
<li><code>curl -i -r 90000- ...</code></li>
<li><code>curl -v --compressed https://depot.harbourline.lab/shipments.csv -o /dev/null</code></li>
<li>Print the bytes with <code>-w &#39;%{size_download}\\n&#39;</code>, once with and once without <code>--compressed</code>.</li>
<li><code>curl -i --http1.1 https://depot.harbourline.lab/live</code></li>
<li><code>curl --raw --http1.1 https://depot.harbourline.lab/live</code></li>
<li><code>curl -T ~/Documents/berth-plan.txt https://depot.harbourline.lab/inbox/</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to load only a part of a file, and how to continue a broken download</li>
<li>How to prove that a file is complete</li>
<li>The difference between <code>Content-Encoding</code> and <code>Transfer-Encoding</code></li>
<li>Why some answers have no <code>Content-Length</code></li>
</ul>
<h2 id="s-ask-before-you-load">Ask before you load</h2>
<p><code>HEAD</code> gives you the size and the date, and costs almost nothing:</p>
<pre><code>curl -I https://depot.harbourline.lab/film.bin

content-length: 24014
last-modified: Sat, 02 May 2026 09:14:06 GMT
accept-ranges: bytes
</code></pre>
<p><code>Accept-Ranges: bytes</code> means: you may ask for parts.</p>
<h2 id="s-only-a-part">Only a part</h2>
<p>The header <code>Range</code> says which bytes you want. The first byte has the number 0, and the last one is included.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Range</th>
<th>curl</th>
<th>Bytes</th>
</tr>
</thead>
<tbody><tr>
<td><code>bytes=0-11</code></td>
<td><code>-r 0-11</code></td>
<td>The first 12</td>
</tr>
<tr>
<td><code>bytes=10000-</code></td>
<td><code>-r 10000-</code></td>
<td>From number 10000 to the end</td>
</tr>
<tr>
<td><code>bytes=-14</code></td>
<td><code>-r -14</code></td>
<td>The last 14</td>
</tr>
</tbody></table></div>
<p>The answer is <strong>206 Partial Content</strong>, with a header that says what you got and how large the whole thing is:</p>
<pre><code>Content-Range: bytes 0-11/24014
</code></pre>
<p>If the part does not exist, the answer is <strong>416 Range Not Satisfiable</strong>. A server that does not know ranges ignores the header and sends the whole file with 200. So look at the status before you put pieces together.</p>
<p>Who needs this? A film player that jumps to the middle, a program that loads a large file over four connections at once, and you, when the line has dropped.</p>
<p>A tester uses it as well. The first bytes of a large file show what it is, and the last bytes of a log are the newest ones.</p>
<h2 id="s-continue-a-download">Continue a download</h2>
<pre><code>curl -O https://depot.harbourline.lab/film.bin              breaks off after 10000 bytes
curl -C - -O https://depot.harbourline.lab/film.bin         continues
</code></pre>
<p><code>-C -</code> means: look at the file on my disk, and ask for the rest. curl then sends <code>Range: bytes=10000-</code> and appends what comes.</p>
<p>One danger is left. What if the file on the server was changed in between? Then your copy is half old and half new. Browsers avoid this with <code>If-Range</code> and the ETag: if the version is not the same any more, the server sends everything from the start.</p>
<h2 id="s-is-it-complete">Is it complete?</h2>
<p>A <strong>checksum</strong> is a short fingerprint of a file. If one single bit changes, the whole fingerprint is different. Many download pages offer one in a second file:</p>
<pre><code>curl -O https://depot.harbourline.lab/film.bin.sha256
sha256sum -c film.bin.sha256
film.bin: OK
</code></pre>
<p>This finds damage from the way. It does <strong>not</strong> stop an attacker who sits on the server: he changes the checksum, too. Against him you need a <strong>signature</strong>, made with a key that is not on the server.</p>
<h2 id="s-compression">Compression</h2>
<p>Text has much repetition, and compression removes it. A table with shipments often shrinks to one seventh. The browser and the server agree on it:</p>
<pre><code>Accept-Encoding: gzip, br          I can unpack these
Content-Encoding: gzip             So I packed it like this
Vary: Accept-Encoding              Caches: there are two versions
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>gzip</code></td>
<td>The old one, understood everywhere</td>
</tr>
<tr>
<td><code>br</code></td>
<td>Brotli. Smaller for text, only over https in browsers</td>
</tr>
<tr>
<td><code>zstd</code></td>
<td>Zstandard. Very fast, and the newest of the three</td>
</tr>
</tbody></table></div>
<p>curl does not ask for compression by itself. With <code>--compressed</code> it does, and it unpacks the answer. If you write the header <code>Accept-Encoding: gzip</code> by hand, you get packed bytes, and your terminal shows rubbish.</p>
<p>Pictures, films and ZIP files are compressed already. Packing them again only costs time.</p>
<p>Two dangers. A small packed file can contain an enormous amount of zeros. A server that unpacks what visitors send needs a limit. This attack is called a <strong>decompression bomb</strong>. And if a page puts a secret and a text of the visitor into the same compressed answer, the size can betray the secret. The attack BREACH from 2013 works like that.</p>
<h2 id="s-when-the-end-is-unknown">When the end is unknown</h2>
<p>Usually <code>Content-Length</code> tells the size in advance. A counter that runs for hours has no size. HTTP/1.1 then sends the body in <strong>chunks</strong>:</p>
<pre><code>HTTP/1.1 200 OK
Transfer-Encoding: chunked

18
crane 2: lifted box 1
cr
18
ane 2: lifted box 2
...
0
</code></pre>
<p>Each piece has its size in front, as a <strong>hexadecimal</strong> number. This way of counting has 16 digits: 0 to 9, then a to f. <code>18</code> means 1 x 16 + 8 = 24 bytes. The pieces do not care about lines or words. A piece of size 0 is the end.</p>
<p>Do not mix up the two headers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Header</th>
<th>Is about</th>
</tr>
</thead>
<tbody><tr>
<td><code>Content-Encoding: gzip</code></td>
<td>The file itself. It is packed, until somebody unpacks it</td>
</tr>
<tr>
<td><code>Transfer-Encoding: chunked</code></td>
<td>Only the way on this one connection</td>
</tr>
</tbody></table></div>
<p>HTTP/2 and HTTP/3 have no chunks. They cut everything into frames anyway, and <code>Transfer-Encoding</code> is forbidden there.</p>
<h2 id="s-sending-a-file">Sending a file</h2>
<p><code>curl -T</code> uploads a file with <code>PUT</code>. If the address ends with a slash, curl adds the name of the file:</p>
<pre><code>curl -T berth-plan.txt https://depot.harbourline.lab/inbox/
</code></pre>
<p>For very large files, a client can send <code>Expect: 100-continue</code> first. The server then says <strong>100 Continue</strong>, or refuses before you waste an hour.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Range_requests" target="_blank" rel="noopener noreferrer">Range requests, MDN</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression" target="_blank" rel="noopener noreferrer">Compression in HTTP, MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9112#name-chunked-transfer-coding" target="_blank" rel="noopener noreferrer">Chunked transfer coding, RFC 9112</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"zipbomb",title:"42 kilobytes that fill a data centre",story:"42.zip is a file of 42 kB. Inside are 16 ZIP files, each with 16 more, five levels deep. At the bottom lie files of 4 GB full of nothing. Together: 4.5 petabytes. It was made to choke virus scanners that open everything. Good programs stop unpacking early.",clue:"The depot has photos of the crane as a ZIP. Ask for another, more famous one: `/42.zip`.",when:"sentLike(/\\/42\\.zip /)",link:["Zip bomb","https://en.wikipedia.org/wiki/Zip_bomb"],clueHtml:"The depot has photos of the crane as a ZIP. Ask for another, more famous one: <code>/42.zip</code>."},{id:"ranges",title:"Too many slices, please",story:"In August 2011 a short script appeared that could stop almost any Apache server from a single computer. It asked for hundreds of overlapping parts of the same file in one request. The server prepared every slice and ran out of memory. Version 2.2.20 repaired it.",clue:"You may ask for several parts at once, separated by commas. Three are enough for this lab: `-r 0-3,5-8,10-12`.",when:"rawLike(/\\nrange: ?bytes=\\d*-\\d*, ?\\d*-\\d*, ?\\d*-/i)",link:["CVE-2011-3192, Apache","https://httpd.apache.org/security/CVE-2011-3192"],clueHtml:"You may ask for several parts at once, separated by commas. Three are enough for this lab: <code>-r 0-3,5-8,10-12</code>."},{id:"baseball",title:"The first game on the wire",story:"On 5 September 1995 a game of the big American baseball league could be heard live over the internet for the first time: Seattle in New York. The sound came through a new program, RealAudio, and only a few hundred people could listen at once. Seattle won 6 to 5.",clue:"Ask the depot for something that never ends: `/radio`.",when:"sentLike(/\\/(radio|stream) /)",link:["The game, on HistoryLink","https://historylink.org/File/23626"],clueHtml:"Ask the depot for something that never ends: <code>/radio</code>."}]},{schema_version:1,id:"11-versions",title:"From HTTP/1.1 to HTTP/3",summary:"The same page comes over three versions of HTTP. See with your own eyes why the old one queues, why the new one shares a line, and why bad Wi-Fi changes the winner.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["http","http2","http3","quic","alpn","performance"],objectives:["Say what changed between the versions and what did not","Find out which version a connection uses","Explain queues and multiplexing and lost packets","Read a list of HTTP/2 frames"],standards:{rfc:["RFC 9112","RFC 9113","RFC 9114","RFC 9000","RFC 7301"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["tide","race","terminal","files","guide"],open:["tide"],banner:!1,notify:{title:"From Paige: do we need a new server?",body:"We have two servers with the same page, a wall of 24 small pictures. wall.harbourline.lab is new, oldwall.harbourline.lab is from 2012. Martin says the versions of HTTP make no difference. Is he right? Think of our ships with their bad lines.",icon:"tide"},web:{sites:["wall","oldwall"]}},checks:[{id:"first",title:"Open `https://wall.harbourline.lab/` in Tidebrowser. The page tells you over which version it came",type:"answer_submitted",prompt:"Version",accept:["HTTP/2","2","http2","h2"],see:{t:"A short history",id:"s-a-short-history"},near:[{k:"ans",v:"HTTP/3",html:"Then you have already loaded it twice. What was it the first time? curl can tell you as well: <code>-w &#39;%{http_version}&#39;</code>."}],hints:["Type the address into Tidebrowser, or click it on the start page.","Read the first sentence under the heading.","It came over <strong>HTTP/2</strong>."],learnHtml:"This page knows how it was delivered, and tells you. It looks the same in every version. The difference is on the way, and most visitors never notice it.",answer:{v:"HTTP/2"},titleHtml:"Open <code>https://wall.harbourline.lab/</code> in Tidebrowser. The page tells you over which version it came"},{id:"alt",title:"The server can do more. Which header invites the browser to use HTTP/3 next time?",type:"answer_submitted",prompt:"Header",accept:["alt-svc","/^alt-svc:/"],see:{t:"How they agree",id:"s-how-they-agree"},near:[{k:"ans",v:"h3",html:"That is the name of the version. In which header does it stand?"}],hints:["Look at the response headers in the DevTools, or use <code>curl -I</code>.","One value contains <code>h3</code>.","The header is <strong>alt-svc</strong>, short for alternative service."],learnHtml:"The browser cannot guess that this server also speaks HTTP/3. So the server says it in a header, together with the port and the time for which the browser may remember it.",answer:{v:"alt-svc"},titleHtml:"The server can do more. Which header invites the browser to use HTTP/3 next time?"},{id:"second",title:"Accept the invitation: reload the page, so that it comes over HTTP/3",type:"simulated_state",condition:"overLike(/^browser h3 https:\\/\\/wall\\.harbourline\\.lab\\/ 200/)",see:{t:"How they agree",id:"s-how-they-agree"},near:[{k:"if",cond:"overLike(/^browser h2 https:\\/\\/wall\\S* 200/)",html:"The invitation has arrived. Now reload the page once."}],hints:["Press the button for reloading, next to the address bar.","The sentence must say HTTP/3 now. In the DevTools, <code>Protocol</code> says the same."],learnHtml:"The browser has read the invitation. The next visit goes over QUIC. Reload, and read the sentence on the page again.",answer:{steps:["The sentence must say HTTP/3 now.","In the DevTools, <code>Protocol</code> says the same."]},titleHtml:"Accept the invitation: reload the page, so that it comes over HTTP/3"},{id:"alpn",title:"Look at the start of a connection with `curl -v`. Client and server choose the version there. Which one does the server of `wall` accept?",detail:"The line with `ALPN: server accepted`",type:"answer_submitted",prompt:"Name",accept:["h2"],see:{t:"How they agree",id:"s-how-they-agree"},near:[{k:"ans",v:"http/1.1",html:"curl offers this one as well. Which one does the server accept?"}],hints:["<code>curl -v https://wall.harbourline.lab/ -o /dev/null</code>","Search for the word <code>ALPN</code>. There are two lines.","The server accepted <strong>h2</strong>."],learnHtml:"curl prints the whole conversation. Lines with <code>*</code> are its own remarks. At the start, curl offers a list of versions, and the server picks one of them.",answer:{v:"h2"},titleHtml:"Look at the start of a connection with <code>curl -v</code>. Client and server choose the version there. Which one does the server of <code>wall</code> accept?",detailHtml:"The line with <code>ALPN: server accepted</code>"},{id:"host",title:"In HTTP/2 there is no line `Host`. Which field carries the name of the site instead?",detail:"curl shows the fields that it sends, in brackets",type:"answer_submitted",prompt:"Field",accept:[":authority","authority"],see:{t:"HTTP/2: many streams on one line",id:"s-http-2-many-streams-on-one-line"},near:[{k:"ans",v:":path",html:"That is the address without the name. Which field holds <code>wall.harbourline.lab</code>?"},{k:"ans",v:"host",html:"curl still knows it, but on the line it has another name, with a colon in front."}],hints:["Use the same output as before.","Look for a line that contains the name of the site: <code>wall.harbourline.lab</code>.","The field is <strong>:authority</strong>."],learnHtml:"There is no request line any more, and no <code>Host</code>. Both were taken apart into fields that begin with a colon. curl shows them in brackets, before the lines that you know.",answer:{v:":authority"},titleHtml:"In HTTP/2 there is no line <code>Host</code>. Which field carries the name of the site instead?",detailHtml:"curl shows the fields that it sends, in brackets"},{id:"one",title:"Make curl speak the old version with the **new** server, and compare the first line",type:"simulated_state",condition:"overLike(/^curl h1 https:\\/\\/wall\\.harbourline\\.lab\\/\\S* 200/)",see:{t:"HTTP/2: many streams on one line",id:"s-http-2-many-streams-on-one-line"},near:[{k:"cmd",re:"curl .*oldwall",fl:"",html:"This is the old server. The task wants the old version with the new server, <code>wall</code>."},{k:"prog",name:"curl"}],hints:["The option is called <code>--http1.1</code>.","<code>curl -i --http1.1 https://wall.harbourline.lab/</code>"],learnHtml:"You can force the old version. Then compare the first line, and the names of the headers. In HTTP/1.1 there is a text after the number, and names may have capital letters.",answer:{cmds:["curl -i --http1.1 https://wall.harbourline.lab/"]},titleHtml:"Make curl speak the old version with the <strong>new</strong> server, and compare the first line"},{id:"old",title:"Now the server of 2012. Which version does `oldwall` accept?",type:"answer_submitted",prompt:"Name",accept:["http/1.1","1.1","h1"],see:{t:"How they agree",id:"s-how-they-agree"},near:[{k:"ans",v:"h2",html:"That was the new server. Look at <code>oldwall.harbourline.lab</code>."}],hints:["The same command as for <code>wall</code>, with the name <code>oldwall</code>.","Look at the line <code>ALPN: server accepted</code>.","It accepts <strong>http/1.1</strong>."],learnHtml:"curl offers the same list to the old server. But it has never heard of HTTP/2, which came three years after it. So both agree on what they have in common.",answer:{v:"http/1.1"},titleHtml:"Now the server of 2012. Which version does <code>oldwall</code> accept?"},{id:"queue",title:"Open `https://oldwall.harbourline.lab/` with the DevTools, click the picture `24.svg`, and look at its `Timing`. What did it wait for first?",type:"simulated_state",condition:"dev.request ~ /oldwall\\.harbourline\\.lab\\/tile\\/24\\.svg/ && dev.tab == timing",see:{t:"HTTP/1.1: the queue",id:"s-http-1-1-the-queue"},near:[{k:"if",cond:"dev.request ~ /oldwall\\S*24\\.svg/",html:"This is the right picture. Now open its tab <code>Timing</code>."},{k:"if",cond:"dev.request ~ /\\/\\/wall\\./",html:"That is the new server. Open <code>https://oldwall.harbourline.lab/</code>."}],hints:["Open the DevTools first, then the page. Look at the shape of the waterfall.","Scroll down in the list, click <code>24.svg</code>, and open the tab <code>Timing</code>.","The first line in the table is <code>Waiting for a free connection</code>."],learnHtml:"Twenty-four pictures, and only a few connections. In the waterfall you see a staircase: groups of files start one after the other. The last picture spends most of its time waiting in the queue.",answer:{steps:["The first line in the table is <code>Waiting for a free connection</code>."]},titleHtml:"Open <code>https://oldwall.harbourline.lab/</code> with the DevTools, click the picture <code>24.svg</code>, and look at its <code>Timing</code>. What did it wait for first?"},{id:"conns",title:"Open the Protocol Race and press `Start`. How many connections does HTTP/1.1 use for one site?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"HTTP/1.1: the queue",id:"s-http-1-1-the-queue"},near:[{k:"ans",v:"24",html:"That is the number of files. How many connections stand beside the name?"},{k:"ans",v:"1",html:"That is right for HTTP/2 and HTTP/3. Look at HTTP/1.1."}],hints:["Open the app <code>Protocol Race</code> and press <code>Start</code>.","The number stands in the heading of the first track.","HTTP/1.1 uses <strong>6</strong> connections, the others only one."],learnHtml:"The race shows one page over three versions, at the same time and on the same line. Each bar is a file. Read what stands beside the names.",answer:{v:"6"},titleHtml:"Open the Protocol Race and press <code>Start</code>. How many connections does HTTP/1.1 use for one site?"},{id:"far",title:"Ships are far away: set the distance to 200 ms or more, and start again",type:"simulated_state",condition:"race.rtt >= 200 && race.runs >= 1",see:{t:"HTTP/3: when packets get lost",id:"s-http-3-when-packets-get-lost"},near:[{k:"if",cond:"race.runs >= 1",html:"Set the slider <code>Distance</code> to at least 200 ms, and press <code>Start</code> once more."}],hints:["The slider in the middle is called <code>Distance</code>.","Move it to 200 ms or more, then press <code>Start</code>."],learnHtml:"The way over a satellite takes long. Every question and answer costs a round trip. The version that needs the fewest of them wins. Watch how the distance between the three grows.",answer:{steps:["Move it to 200 ms or more, then press <code>Start</code>."]},titleHtml:"Ships are far away: set the distance to 200 ms or more, and start again"},{id:"loss",title:"Leave `Files` at 24, set `Lost packets` to 5 %, and start. Which version is now the **last**?",type:"answer_submitted",prompt:"Version",accept:["HTTP/2","2","http2","h2"],see:{t:"HTTP/3: when packets get lost",id:"s-http-3-when-packets-get-lost"},near:[{k:"ans",v:"HTTP/1.1",html:"That is true without losses, or with only a few files. Set <code>Files</code> to 24 and <code>Lost packets</code> to 5 %, and start again."},{k:"ans",v:"HTTP/3",html:"Look at the times on the right. The smallest number wins."}],hints:["Move the slider <code>Lost packets</code> all the way to the right. Leave <code>Files</code> at 24.","Press <code>Start</code>, and compare the times on the right side.","<strong>HTTP/2</strong> is the last one now, even behind the old HTTP/1.1."],learnHtml:"At sea, packets get lost. This changes everything. One version puts all files on one line that must stay in order, so each loss stops all of them. The red parts show it.",answer:{v:"HTTP/2"},titleHtml:"Leave <code>Files</code> at 24, set <code>Lost packets</code> to 5 %, and start. Which version is now the <strong>last</strong>?"},{id:"stream",title:"One connection, many streams: load `/tile/1.svg` and `/tile/2.svg` with **one** curl command and `-v`. Which number has the stream of the second request?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"HTTP/2: many streams on one line",id:"s-http-2-many-streams-on-one-line"},near:[{k:"ans",v:"2",html:"Even numbers belong to the server. Look at the line <code>OPENED stream</code> for the second file."},{k:"ans",v:"1",html:"That is the first request. Look for the second line with <code>OPENED stream</code>."}],hints:["<code>curl -v https://wall.harbourline.lab/tile/1.svg https://wall.harbourline.lab/tile/2.svg -o /dev/null -o /dev/null</code>","Look for the lines with <code>OPENED stream</code>. The number stands in brackets.","The first request has stream 1, the second one <strong>3</strong>."],learnHtml:"curl can load several files over one connection. Every request gets a stream of its own. The numbers tell you who opened it: those of the client are always odd, so one number is left out.",answer:{v:"3"},titleHtml:"One connection, many streams: load <code>/tile/1.svg</code> and <code>/tile/2.svg</code> with <strong>one</strong> curl command and <code>-v</code>. Which number has the stream of the second request?"},{id:"frames",title:"Look `Inside HTTP/2` in the Protocol Race. Which kind of frame carries the method and the path?",type:"answer_submitted",prompt:"Frame",accept:["HEADERS","headers frame"],see:{t:"HTTP/2: many streams on one line",id:"s-http-2-many-streams-on-one-line"},near:[{k:"ans",v:"DATA",html:"This kind carries the body. Where do <code>:method</code> and <code>:path</code> stand?"}],hints:["Open the second tab in the Protocol Race.","Look for the line that contains <code>:method GET</code>.","It is a frame of the kind <strong>HEADERS</strong>."],learnHtml:"Here you see the first moments of a connection as a list. Pieces of different answers are mixed, and each has the number of its stream. A small file can overtake a large one.",answer:{v:"HEADERS"},titleHtml:"Look <code>Inside HTTP/2</code> in the Protocol Race. Which kind of frame carries the method and the path?"}],flags:[],quiz:[{id:"q1",prompt:"What did HTTP/2 change?",options:["Pages are sent as one single packed file","Many messages share one connection","GET and POST were replaced by shorter methods","The headers are gone"],correct:1,explanation:"Methods, status codes and headers mean the same in all versions. That is why the rest of this module is true for all of them.",promptHtml:"What did HTTP/2 change?",optionsHtml:["Pages are sent as one single packed file","Many messages share one connection","GET and POST were replaced by shorter methods","The headers are gone"],explHtml:"Methods, status codes and headers mean the same in all versions. That is why the rest of this module is true for all of them."},{id:"q2",prompt:"Why can one lost packet stop a whole page over HTTP/2?",options:["Because the browser starts the page from the beginning","Because the server then changes back to HTTP/1.1","TCP delivers in order, and all files share this one connection","Because HTTP/2 does not notice the loss for a minute"],correct:2,explanation:"This is called head-of-line blocking. With HTTP/1.1 it stops one of six connections, with HTTP/3 only one file.",promptHtml:"Why can one lost packet stop a whole page over HTTP/2?",optionsHtml:["Because the browser starts the page from the beginning","Because the server then changes back to HTTP/1.1","TCP delivers in order, and all files share this one connection","Because HTTP/2 does not notice the loss for a minute"],explHtml:"This is called head-of-line blocking. With HTTP/1.1 it stops one of six connections, with HTTP/3 only one file."},{id:"q3",prompt:"On what does HTTP/3 run?",options:["On TLS alone, without TCP and without UDP","On HTTP/2, with smaller frames than before","On QUIC, which uses UDP","On TCP, but with a new port number"],correct:2,explanation:"QUIC does what TCP and TLS did together. A firewall that lets only TCP pass will make the browser use HTTP/2 instead.",promptHtml:"On what does HTTP/3 run?",optionsHtml:["On TLS alone, without TCP and without UDP","On HTTP/2, with smaller frames than before","On QUIC, which uses UDP","On TCP, but with a new port number"],explHtml:"QUIC does what TCP and TLS did together. A firewall that lets only TCP pass will make the browser use HTTP/2 instead."},{id:"q4",prompt:"How do a browser and a server agree on HTTP/2?",options:["With a cookie","During the TLS handshake, with ALPN","With the address, because it begins with http2","With a first request that asks for the version"],correct:1,explanation:"The client sends a list such as h2, http/1.1, and the server picks one. This costs no extra round trip.",promptHtml:"How do a browser and a server agree on HTTP/2?",optionsHtml:["With a cookie","During the TLS handshake, with ALPN","With the address, because it begins with http2","With a first request that asks for the version"],explHtml:"The client sends a list such as h2, http/1.1, and the server picks one. This costs no extra round trip."},{id:"q5",prompt:"A tester sees `HTTP/1.1` in the proxy, but the browser usually speaks HTTP/2 with this site. Does it matter for the test?",options:["Yes, because cookies exist only in HTTP/2","Yes, because the status codes have other meanings","Yes, headers are missing","Rarely, the messages mean the same"],correct:3,explanation:"Many proxies translate. But some mistakes exist only in the translation between versions, so a careful tester knows which version arrives where.",promptHtml:"A tester sees <code>HTTP/1.1</code> in the proxy, but the browser usually speaks HTTP/2 with this site. Does it matter for the test?",optionsHtml:["Yes, because cookies exist only in HTTP/2","Yes, because the status codes have other meanings","Yes, headers are missing","Rarely, the messages mean the same"],explHtml:"Many proxies translate. But some mistakes exist only in the translation between versions, so a careful tester knows which version arrives where."}],groups:[{title:"The new server",checks:["first","alt","second","alpn"]},{title:"What is different",checks:["host","one","old"]},{title:"The queue",checks:["queue","conns"]},{title:"Bad lines",checks:["far","loss"]},{title:"Inside",checks:["stream","frames"]}],walk:`<ol>
<li>Open the page and read the sentence at the top.</li>
<li><code>curl -I https://wall.harbourline.lab/</code></li>
<li>Press the button for reloading.</li>
<li><code>curl -v https://wall.harbourline.lab/ -o /dev/null</code></li>
<li>The same output, the lines with <code>[HTTP/2]</code>.</li>
<li><code>curl -i --http1.1 https://wall.harbourline.lab/</code></li>
<li>Number 4 with <code>oldwall</code>.</li>
<li>F12, open the page, scroll down in the list, click <code>24.svg</code>, tab <code>Timing</code>.</li>
<li>Protocol Race, <code>Start</code>.</li>
<li>Move the second slider to the right, <code>Start</code>.</li>
<li>Move the third slider to the right, <code>Start</code>.</li>
<li><code>curl -v https://wall.harbourline.lab/tile/1.svg https://wall.harbourline.lab/tile/2.svg -o /dev/null -o /dev/null</code></li>
<li>The second tab of the Protocol Race.</li>
</ol>
<p>The race is a small model, not a measurement. Real numbers depend on many more things, but the order is the same.</p>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What all versions have in common</li>
<li>Why HTTP/1.1 queues, and how HTTP/2 and HTTP/3 solve that</li>
<li>How a browser and a server choose a version</li>
<li>Why the best version depends on the line</li>
</ul>
<h2 id="s-a-short-history">A short history</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Version</th>
<th>Year</th>
<th>New</th>
</tr>
</thead>
<tbody><tr>
<td>0.9</td>
<td>1991</td>
<td>One line for the request, only <code>GET</code>, no headers</td>
</tr>
<tr>
<td>1.0</td>
<td>1996</td>
<td>Headers, status codes, <code>POST</code>. One connection for each file</td>
</tr>
<tr>
<td>1.1</td>
<td>1997</td>
<td><code>Host</code> is required, connections stay open, chunks</td>
</tr>
<tr>
<td>2</td>
<td>2015</td>
<td>Binary frames, many requests at once on one connection</td>
</tr>
<tr>
<td>3</td>
<td>2022</td>
<td>The same idea on <strong>QUIC</strong> instead of TCP</td>
</tr>
</tbody></table></div>
<p><strong>The meaning did not change.</strong> <code>GET</code>, <code>404</code> and <code>Content-Type</code> are the same in every version. This is why the standard has one common part (RFC 9110) and one small part for each version. If you can read HTTP/1.1, you understand the others.</p>
<h2 id="s-http-1-1-the-queue">HTTP/1.1: the queue</h2>
<p>On one connection, there is only one request at a time. The next one has to wait for the answer of the last one. A page with 24 pictures would take for ever.</p>
<p>So browsers use a trick: they open up to <strong>six connections</strong> to the same site. The first six files start, and the other 18 wait. In the DevTools you see it under <code>Timing</code>: &quot;Waiting for a free connection&quot;. Every connection costs its own start: one round trip for TCP, and one or two for TLS.</p>
<p>In those years, people glued many pictures into one large file, to save requests. With HTTP/2 this is not needed any more.</p>
<h2 id="s-http-2-many-streams-on-one-line">HTTP/2: many streams on one line</h2>
<p>HTTP/2 cuts every message into small <strong>frames</strong>. Each frame has the number of its <strong>stream</strong>. So pieces of many answers can be mixed on one connection, and the other side sorts them again. This is called <strong>multiplexing</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Frame</th>
<th>Carries</th>
</tr>
</thead>
<tbody><tr>
<td><code>SETTINGS</code></td>
<td>The limits of each side</td>
</tr>
<tr>
<td><code>HEADERS</code></td>
<td>Method, path, status, all headers</td>
</tr>
<tr>
<td><code>DATA</code></td>
<td>The body</td>
</tr>
<tr>
<td><code>WINDOW_UPDATE</code></td>
<td>I have room for more</td>
</tr>
<tr>
<td><code>RST_STREAM</code></td>
<td>Stop this one stream</td>
</tr>
<tr>
<td><code>GOAWAY</code></td>
<td>I will close soon, no new requests please</td>
</tr>
</tbody></table></div>
<p>Streams of the client have <strong>odd</strong> numbers: 1, 3, 5. Stream 0 is for the connection itself.</p>
<p>What you see differently:</p>
<ul>
<li>All names of headers are in <strong>small letters</strong>.</li>
<li>The first line is gone. Its parts are fields with a colon in front: <code>:method</code>, <code>:scheme</code>, <code>:authority</code>, <code>:path</code>, and in the answer <code>:status</code>. <code>:authority</code> takes the place of <code>Host</code>.</li>
<li>There is no text after the status, only <code>200</code>.</li>
<li>Headers are packed (<strong>HPACK</strong>). What was sent once is sent as a number the next time.</li>
<li>No <code>Connection</code>, no <code>Transfer-Encoding</code>.</li>
</ul>
<p>Browsers speak HTTP/2 only over https.</p>
<h2 id="s-http-3-when-packets-get-lost">HTTP/3: when packets get lost</h2>
<p>TCP promises that all bytes arrive in order. If one packet is lost, everything behind it has to wait until it was sent again. On HTTP/2 all files share one connection. So one lost packet stops <strong>all</strong> of them. This is called <strong>head-of-line blocking</strong>.</p>
<p>HTTP/3 leaves TCP. It runs on <strong>QUIC</strong>, a protocol over UDP. QUIC knows the streams. A lost packet stops only the file that it belongs to. And QUIC starts faster, because the greeting and the encryption happen together, in one round trip. When you leave the house and your phone changes from Wi-Fi to mobile, the connection can even live on.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>HTTP/1.1</th>
<th>HTTP/2</th>
<th>HTTP/3</th>
</tr>
</thead>
<tbody><tr>
<td>Runs on</td>
<td>TCP</td>
<td>TCP</td>
<td>QUIC over UDP</td>
</tr>
<tr>
<td>Encryption</td>
<td>Optional</td>
<td>In browsers always</td>
<td>Always</td>
</tr>
<tr>
<td>Connections</td>
<td>Up to 6</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>A lost packet stops</td>
<td>1 of 6</td>
<td>everything</td>
<td>1 file</td>
</tr>
</tbody></table></div>
<p>On a good line, HTTP/2 and HTTP/3 are almost equal. On a bad line, the difference is large.</p>
<h2 id="s-how-they-agree">How they agree</h2>
<p><strong>HTTP/2: ALPN.</strong> At the start of the TLS connection, the client sends a list of the versions that it knows. The server picks one. This costs no extra time.</p>
<pre><code>* ALPN: curl offers h2,http/1.1
* ALPN: server accepted h2
</code></pre>
<p><code>h2</code> means HTTP/2 over TLS, <code>http/1.1</code> is the old one, and <code>h3</code> is HTTP/3.</p>
<p><strong>HTTP/3: Alt-Svc.</strong> A browser cannot know if a server listens on UDP. So it begins with HTTP/2, and the server sends an invitation:</p>
<pre><code>alt-svc: h3=&quot;:443&quot;; ma=86400
</code></pre>
<p>It means: I also speak h3 on port 443, and you may remember that for 86400 seconds. The next request goes over HTTP/3. If UDP is blocked, for example by the firewall of a company, the browser goes back to HTTP/2, and you never notice.</p>
<p>With curl you can choose:</p>
<pre><code>curl --http1.1 https://...
curl --http2 https://...
curl -s -o /dev/null -w &#39;%{http_version}\\n&#39; https://...
</code></pre>
<p>There is also <code>--http3</code>, but the curl of many systems is built without it.</p>
<h2 id="s-what-it-means-for-security">What it means for security</h2>
<ul>
<li>Many tools show you HTTP/1.1 text, even when the browser speaks HTTP/2. That is fine, because the meaning is the same.</li>
<li>Often a proxy in front speaks HTTP/2 with the visitor and HTTP/1.1 with the server behind it. Mistakes in this translation led to new kinds of request smuggling.</li>
<li>One connection can carry thousands of streams. In 2023, attackers opened streams and cancelled them at once, again and again, and overloaded servers with it. Updated servers count such cancellations.</li>
<li>A firewall that inspects only TCP is blind for QUIC.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP" target="_blank" rel="noopener noreferrer">Evolution of HTTP, MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9113" target="_blank" rel="noopener noreferrer">RFC 9113, HTTP/2</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9114" target="_blank" rel="noopener noreferrer">RFC 9114, HTTP/3</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"prism",title:"A secret word in every greeting",story:"Every HTTP/2 connection begins with 24 bytes: PRI * HTTP/2.0, two empty lines, SM. They exist to confuse old servers, so that these hang up at once. The letters together are PRISM. They were chosen in summer 2013, weeks after a spying programme with this name was in all the newspapers.",clue:"Greet a server like HTTP/2 does: send it the line `PRI * HTTP/2.0`.",when:"rawLike(/^PRI \\* HTTP\\/2/)",link:["The method PRI","https://http.dev/pri"],clueHtml:"Greet a server like HTTP/2 does: send it the line <code>PRI * HTTP/2.0</code>."},{id:"rapidreset",title:"Ordered, cancelled, ordered, cancelled",story:"In August 2023 Google was hit by 398 million requests per second, more than ever before. The trick was simple: open a stream in HTTP/2, cancel it immediately, open the next one. The client had almost no work, the server had all of it. Such an attack needs surprisingly few computers.",clue:"In the Protocol Race, start the race ten times. That is a very small attack.",when:"race.runs >= 10",link:["How the attack worked","https://cloud.google.com/blog/products/identity-security/how-it-works-the-novel-http2-rapid-reset-ddos-attack/"],clueHtml:"In the Protocol Race, start the race ten times. That is a very small attack."},{id:"overquic",title:"It needed a better name",story:"For years HTTP/3 was called HTTP over QUIC, and people mixed it up with QUIC itself. In November 2018, at a meeting in Bangkok, the engineers agreed on HTTP/3. They do not vote, they look for rough consensus. Sometimes they find it by humming: the louder hum wins.",clue:"Ask curl for the newest version: `--http3`. It will not like it.",when:"tried(/curl .*--http3/)",link:["HTTP/3, by the author of curl","https://daniel.haxx.se/blog/2018/11/11/http-3/"],clueHtml:"Ask curl for the newest version: <code>--http3</code>. It will not like it."}]},{schema_version:1,id:"12-https",title:"HTTPS, and who you are talking to",summary:"Five servers of Harbourline show a warning, and everybody clicks it away. Find out what each warning really says, repair what you can, and see how a browser remembers to be careful.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["http","https","tls","certificates","hsts","openssl","ca"],objectives:["Read a certificate in the browser and with openssl","Tell five kinds of certificate errors apart","Make a computer trust an authority of its own company","Explain what HSTS protects"],standards:{rfc:["RFC 8446","RFC 6797","RFC 5280"],nist:["SP 800-52r2"],cwe:["CWE-295","CWE-319"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},kits:["web"],apps:["tide","terminal","bench","files","guide"],open:["tide"],banner:!1,notify:{title:"From Lily: may I click it away?",body:"Some of our own pages show a red warning: archive, scales, museum, vault and timesheets, all with .harbourline.lab at the end. Martin says I should always click go on. Is that right? Our own certificate authority sent me a file for the timesheets. It is in your folder Downloads.",icon:"tide"},web:{sites:[{use:"shop",https:"redirect",headers:[["Strict-Transport-Security","max-age=31536000"]]},"badcerts"],ca:{"/home/learner/Downloads/harbourline-ca.crt":"harbour"},bench:{host:"shop.harbourline.lab",port:443}}},checks:[{id:"lock",title:"Open `https://shop.harbourline.lab/` in Tidebrowser and click the **lock** beside the address",type:"simulated_state",condition:"tide.certinfo == shop.harbourline.lab",see:{t:"Three promises",id:"s-three-promises"},near:[{k:"if",cond:"tide.url ~ /shop\\.harbourline\\.lab/",html:"The page is open. Now click the lock at the left of the address."}],hints:["The lock stands at the left, inside the address bar.","Click it once. A window appears with the word <code>Certificate</code>."],learnHtml:"Begin with a site where everything is right, so that you know what it looks like. The lock opens a small window with all that the browser knows about this connection.",answer:{steps:["Click it once.","A window appears with the word <code>Certificate</code>."]},titleHtml:"Open <code>https://shop.harbourline.lab/</code> in Tidebrowser and click the <strong>lock</strong> beside the address"},{id:"issuer",title:"Who issued this certificate?",detail:"The line `Issued by`",type:"answer_submitted",prompt:"Name",accept:["Lighthouse R7","R7","Lighthouse Trust","Lighthouse R7 (Lighthouse Trust)"],see:{t:"What a certificate says",id:"s-what-a-certificate-says"},near:[{k:"ans",v:"Lighthouse Root CA X1",html:"That is the top of the chain. Who signed the certificate of the shop directly?"}],hints:["Look at the line <code>Issued by</code>.","The name in brackets is the company. The name before it is the authority.","It is <strong>Lighthouse R7</strong>."],learnHtml:"Everybody can write a name on a card. So somebody whom your computer trusts has to sign it. Here it is an authority that signs for thousands of sites.",answer:{v:"Lighthouse R7"},titleHtml:"Who issued this certificate?",detailHtml:"The line <code>Issued by</code>"},{id:"names",title:"The certificate is valid for two names. Which one is the second?",type:"answer_submitted",prompt:"Name",accept:["www.harbourline.lab"],see:{t:"What a certificate says",id:"s-what-a-certificate-says"},near:[{k:"ans",v:"shop.harbourline.lab",html:"That is the first one. There is another after the comma."}],hints:["Look at the line <code>Names</code>.","The shop is the first. What stands after the comma?",'The second name is <strong><a href="http://www.harbourline.lab" target="_blank" rel="noopener noreferrer">www.harbourline.lab</a></strong>.'],learnHtml:"One certificate can be good for several names. The browser compares the name in the address bar with this list. If it is not there, you get a warning.",answer:{v:"www.harbourline.lab"},titleHtml:"The certificate is valid for two names. Which one is the second?"},{id:"version",title:"Which version of TLS do the browser and the shop use?",type:"answer_submitted",prompt:"Version",accept:["1.3","TLS 1.3","TLSv1.3"],see:{t:"Three promises",id:"s-three-promises"},near:[{k:"ans",v:"HTTP/2",html:"That is the transport of the messages. The version of TLS stands in the line above."}],hints:["Look at the line <code>Protocol</code> in the window of the lock.","It is the newest version, from 2018.","They use TLS <strong>1.3</strong>."],learnHtml:"The lock also tells you how the connection is protected. The two sides choose the newest version that both of them know.",answer:{v:"1.3"},titleHtml:"Which version of TLS do the browser and the shop use?"},{id:"expired",title:"Now `https://archive.harbourline.lab/`. When did its certificate expire?",type:"answer_submitted",prompt:"Day and month",accept:["31 July 2026","31 Jul 2026","Jul 31 2026","July 31 2026","31 July","31 Jul","July 31","Jul 31","2026-07-31","31.07.2026","31.7.2026","31/07/2026","/^(notafter=)?jul 31 (00:00:00 )?2026( gmt)?$/"],see:{t:"The five warnings",id:"s-the-five-warnings"},near:[{k:"ans",v:"2 May 2026",html:"That is the first day. When was the last one?"}],hints:["Open the page in Tidebrowser and read the sentence, or press <code>Details</code>.","In the terminal: <code>echo | openssl s_client -connect archive.harbourline.lab:443 2&gt;/dev/null | openssl x509 -noout -dates</code>","It was valid until <strong>31 July 2026</strong>."],learnHtml:"Certificates are valid only for a short time, so that an old one cannot be misused for ever. The page itself is probably fine. But nobody has looked after this server since that day, and that alone is a reason to worry.",answer:{v:"31 July 2026"},titleHtml:"Now <code>https://archive.harbourline.lab/</code>. When did its certificate expire?"},{id:"self",title:"`scales` has another problem: nobody vouches for it. Which exit code does curl give for such a bad certificate?",type:"answer_submitted",prompt:"Number",accept:["60"],see:{t:"The five warnings",id:"s-the-five-warnings"},near:[{k:"ans",v:"0",html:"Did you use <code>-k</code>? Then curl does not check anything. Leave it out."},{k:"ans",v:"35",html:"That is for a connection that could not be made at all, as with <code>vault</code>. Ask <code>scales</code>."}],hints:["<code>curl https://scales.harbourline.lab/</code>, and then look at <code>$?</code>.","<code>curl https://scales.harbourline.lab/; echo $?</code>","The exit code is <strong>60</strong>, for every kind of bad certificate."],learnHtml:"Here the server wrote its own card and signed it, too. The line is encrypted, but with whom? An attacker in the middle could show you exactly such a card. For a script, curl puts this into a number.",answer:{v:"60"},titleHtml:"<code>scales</code> has another problem: nobody vouches for it. Which exit code does curl give for such a bad certificate?"},{id:"name",title:"`museum` shows a certificate for somebody else. For which name?",type:"answer_submitted",prompt:"Name",accept:["www.museum.example","museum.example"],see:{t:"The five warnings",id:"s-the-five-warnings"},near:[{k:"ans",v:"museum.harbourline.lab",html:"That is what you wanted. What stands in the certificate?"}],hints:["Open <code>https://museum.harbourline.lab/</code> and read the sentence.","The browser names both: the name in the certificate, and the one that you wanted.",'It is for <strong><a href="http://www.museum.example" target="_blank" rel="noopener noreferrer">www.museum.example</a></strong>.'],learnHtml:"This is a real card, signed by a real authority, but it belongs to another person. Perhaps somebody copied the settings of another server. Perhaps you are not where you think you are.",answer:{v:"www.museum.example"},titleHtml:"<code>museum</code> shows a certificate for somebody else. For which name?"},{id:"old",title:"`vault` shows no button to go on. Open it, and see why the browser refuses completely",type:"simulated_state",condition:"tide.error == version",see:{t:"The five warnings",id:"s-the-five-warnings"},near:[{k:"if",cond:"tide.error == cert",html:"That was one of the others. Open <code>https://vault.harbourline.lab/</code>."}],hints:["Type <code>https://vault.harbourline.lab/</code> into the address bar.","Read the sentence. There is nothing to click, and that is the point."],learnHtml:"For the first three warnings there is a button behind <code>Details</code>. Here there is none. The server speaks only versions of TLS that have been broken or retired. The browser does not even begin a conversation.",answer:{steps:["Read the sentence.","There is nothing to click, and that is the point."]},titleHtml:"<code>vault</code> shows no button to go on. Open it, and see why the browser refuses completely"},{id:"unknown",title:"`timesheets` is signed by an authority that this computer does not know. What is it called?",type:"answer_submitted",prompt:"Name",accept:["Harbourline Internal CA","/^harbourline internal ca/"],see:{t:"An authority of your own",id:"s-an-authority-of-your-own"},near:[{k:"ans",v:"Harbourline Logistics",html:"That is the company. What is its certificate authority called?"}],hints:["Open <code>https://timesheets.harbourline.lab/</code>, and press <code>Details</code>.","The line <code>Issued by</code> has the name. The file in your folder Downloads has the same one.","It is the <strong>Harbourline Internal CA</strong>."],learnHtml:"This certificate is not careless at all. It was signed by the authority of our own company. Your computer simply has never heard of it, so it cannot check the signature.",answer:{v:"Harbourline Internal CA"},titleHtml:"<code>timesheets</code> is signed by an authority that this computer does not know. What is it called?"},{id:"trust",title:"Make this computer trust that authority, with the file in `~/Downloads`. Then open `https://timesheets.harbourline.lab/` without any warning",detail:"Copy it to `/usr/local/share/ca-certificates/` and run `sudo update-ca-certificates`",type:"simulated_state",condition:"trusts(Harbourline Internal CA) && sentLike(/^(curl|wget|browser) GET https:\\/\\/timesheets\\.harbourline\\.lab\\/ 200/)",see:{t:"An authority of your own",id:"s-an-authority-of-your-own"},near:[{k:"if",cond:"trusts(Harbourline Internal CA)",html:"The computer trusts the authority now. Open <code>https://timesheets.harbourline.lab/</code>."},{k:"if",cond:"exists(/usr/local/share/ca-certificates/harbourline-ca.crt)",html:"The file is in the right place. Now run <code>sudo update-ca-certificates</code>."},{k:"cmd",re:"curl .*-k",fl:"",html:"<code>-k</code> switches the check off for this one command, and proves nothing. Let the computer know the authority instead."},{k:"if",cond:"usescert(timesheets.harbourline.lab)",html:"You clicked the warning away. Do it the right way this time, with the file."},{k:"prog",name:"cp"}],hints:["Two steps: copy the file into the folder for your own authorities, then let the system read the folder.","<code>sudo cp ~/Downloads/harbourline-ca.crt /usr/local/share/ca-certificates/</code>, then <code>sudo update-ca-certificates</code>. It must say <code>1 added</code>.","Then open the page, in the browser or with <code>curl https://timesheets.harbourline.lab/</code>."],learnHtml:"Clicking the warning away would teach people to ignore warnings. The right way is to tell the computer once whom it may trust. You got the file from a colleague in the company, so you can ask if it is the right one.",answer:{cmds:["sudo cp ~/Downloads/harbourline-ca.crt /usr/local/share/ca-certificates/","sudo update-ca-certificates","curl https://timesheets.harbourline.lab/"]},titleHtml:"Make this computer trust that authority, with the file in <code>~/Downloads</code>. Then open <code>https://timesheets.harbourline.lab/</code> without any warning",detailHtml:"Copy it to <code>/usr/local/share/ca-certificates/</code> and run <code>sudo update-ca-certificates</code>"},{id:"hsts",title:"The shop tells every browser: always use https with me. In which header?",type:"answer_submitted",prompt:"Header",accept:["strict-transport-security","hsts","/^strict-transport-security/"],see:{t:"HSTS: a good memory",id:"s-hsts-a-good-memory"},near:[{k:"ans",v:"cache-control",html:"This one has a <code>max-age</code> as well, but it is about copies of pages. Look for a name with <code>transport</code>."},{k:"ans",v:"location",html:"That is the redirect. It works only after the first unprotected request."}],hints:["<code>curl -I https://shop.harbourline.lab/</code>","The value is <code>max-age=31536000</code>. That is a year in seconds.","The header is <strong>strict-transport-security</strong>, in short HSTS."],learnHtml:"The redirect from http to https has a weak moment: the first request is not protected. With this header the server asks the browser to do the step alone next time, for a whole year.",answer:{v:"strict-transport-security"},titleHtml:"The shop tells every browser: always use https with me. In which header?"},{id:"itself",title:"Open the DevTools, and type `http://shop.harbourline.lab/` with **http**. The first line was answered by the browser itself, without the network. With which status?",type:"answer_submitted",prompt:"Number",accept:["307","307 Internal Redirect"],see:{t:"HSTS: a good memory",id:"s-hsts-a-good-memory"},near:[{k:"ans",v:"301",html:"That is the redirect of the server. Then the browser did not know the rule yet. Open the page once with https, and try again."},{k:"ans",v:"200",html:"That is the second line, the page itself. Look at the first one."}],hints:["F12 first, then the address with <code>http://</code> in front.","Click the first line. <code>From</code> says: the browser itself.","The status is <strong>307</strong>, an internal redirect."],learnHtml:"You have visited the shop before, so your browser remembers the rule. Now type the address with http on purpose. The DevTools show two lines, and the first one never left your computer.",answer:{v:"307"},titleHtml:"Open the DevTools, and type <code>http://shop.harbourline.lab/</code> with <strong>http</strong>. The first line was answered by the browser itself, without the network. With which status?"}],flags:[],quiz:[{id:"q1",prompt:"What does the lock beside the address **not** tell you?",options:["That the people behind the site are honest","That nobody can change the page on the way","That the server owns this name","That the connection is encrypted"],correct:0,explanation:"A criminal gets a certificate for his own name in a minute, and for free. Read the name.",promptHtml:"What does the lock beside the address <strong>not</strong> tell you?",optionsHtml:["That the people behind the site are honest","That nobody can change the page on the way","That the server owns this name","That the connection is encrypted"],explHtml:"A criminal gets a certificate for his own name in a minute, and for free. Read the name."},{id:"q2",prompt:"A certificate is self-signed. What is missing?",options:["Somebody else who confirms the name","The encryption","The date","The name of the server for which it was made"],correct:0,explanation:"The connection is encrypted, but you do not know with whom. An attacker in the middle can sign his own card, too.",promptHtml:"A certificate is self-signed. What is missing?",optionsHtml:["Somebody else who confirms the name","The encryption","The date","The name of the server for which it was made"],explHtml:"The connection is encrypted, but you do not know with whom. An attacker in the middle can sign his own card, too."},{id:"q3",prompt:"What does HSTS prevent?",options:["That a later visit starts over http","That a certificate expires without a warning","That the server is too busy","That other sites show the page inside a frame"],correct:0,explanation:"The browser changes http to https by itself, before anything is sent. It also removes the button to go on after a certificate error.",promptHtml:"What does HSTS prevent?",optionsHtml:["That a later visit starts over http","That a certificate expires without a warning","That the server is too busy","That other sites show the page inside a frame"],explHtml:"The browser changes http to https by itself, before anything is sent. It also removes the button to go on after a certificate error."},{id:"q4",prompt:"A script uses `curl -k`. What is the danger?",options:["curl stores the password in its history","The data is sent without any encryption","It talks to anybody who claims to be the server","The script stops too early"],correct:2,explanation:"`-k` switches the check off. With `--cacert` or a trusted authority, the script stays safe, and works as well.",promptHtml:"A script uses <code>curl -k</code>. What is the danger?",optionsHtml:["curl stores the password in its history","The data is sent without any encryption","It talks to anybody who claims to be the server","The script stops too early"],explHtml:"<code>-k</code> switches the check off. With <code>--cacert</code> or a trusted authority, the script stays safe, and works as well."},{id:"q5",prompt:"What can somebody in the same Wi-Fi see when you use https?",options:["The name of the site and how much you load, but not the pages","Everything, because all of you share the same key","Nothing at all, not even which server you talk to","The pages and forms, but not the passwords"],correct:0,explanation:"The name of the server usually travels in the open at the start of the connection. Path, headers, cookies and body are encrypted.",promptHtml:"What can somebody in the same Wi-Fi see when you use https?",optionsHtml:["The name of the site and how much you load, but not the pages","Everything, because all of you share the same key","Nothing at all, not even which server you talk to","The pages and forms, but not the passwords"],explHtml:"The name of the server usually travels in the open at the start of the connection. Path, headers, cookies and body are encrypted."}],groups:[{title:"A good certificate",checks:["lock","issuer","names","version"]},{title:"Four broken cards",checks:["expired","self","name","old"]},{title:"Our own authority",checks:["unknown","trust"]},{title:"A good memory",checks:["hsts","itself"]}],walk:`<ol>
<li>Open the shop, and click the lock.</li>
<li>Read <code>Issued by</code>.</li>
<li>Read <code>Names</code>.</li>
<li>Read <code>Protocol</code>.</li>
<li>Open the archive, press <code>Details</code>.</li>
<li><code>curl https://scales.harbourline.lab/; echo $?</code></li>
<li>Open the museum, or use <code>openssl</code>.</li>
<li>Open the vault.</li>
<li>Open the timesheets, press <code>Details</code>.</li>
<li><code>sudo cp ~/Downloads/harbourline-ca.crt /usr/local/share/ca-certificates/</code>, <code>sudo update-ca-certificates</code>, then open the page. The sudo password is <code>shellschool</code>.</li>
<li><code>curl -I https://shop.harbourline.lab/</code></li>
<li>F12, then type the address with <code>http://</code>, and look at the first line.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What https protects, and what it does not</li>
<li>How a certificate proves a name</li>
<li>What the five usual warnings mean, and who has to repair them</li>
<li>How a browser remembers that a site wants https: HSTS</li>
</ul>
<h2 id="s-three-promises">Three promises</h2>
<p><strong>HTTPS</strong> is HTTP inside <strong>TLS</strong> (Transport Layer Security). The messages are the same as in all labs before. TLS adds three promises:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Promise</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Secret</strong></td>
<td>Nobody on the way can read it</td>
</tr>
<tr>
<td><strong>Unchanged</strong></td>
<td>Nobody on the way can change it without being noticed</td>
</tr>
<tr>
<td><strong>The right one</strong></td>
<td>You really talk to the owner of this name</td>
</tr>
</tbody></table></div>
<p>What it does <strong>not</strong> promise: that the owner is honest, or that the site has no holes. A criminal can have a perfect lock for his own name.</p>
<p>What others can still see: the IP address, usually the name of the site (it is sent at the start, in a field called <strong>SNI</strong>), and how much you load. They cannot see the path, the headers, the cookies or the body.</p>
<p>TLS 1.2 and 1.3 are good. The versions 1.0 and 1.1 were retired in 2021 (RFC 8996), and browsers refuse them. SSL is the old name from before 1999. All its versions are broken. How the encryption works is the subject of the module about cryptography.</p>
<h2 id="s-what-a-certificate-says">What a certificate says</h2>
<p>A certificate is like an identity card for a server:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Names (Subject Alternative Name)</td>
<td><code>shop.harbourline.lab</code>, <code>www.harbourline.lab</code></td>
</tr>
<tr>
<td>Issued by</td>
<td>Lighthouse R7</td>
</tr>
<tr>
<td>Valid from, until</td>
<td>Often 90 days. Since March 2026, public ones may last 200 days at most</td>
</tr>
<tr>
<td>Public key</td>
<td>Fits to a secret key that only the server has</td>
</tr>
<tr>
<td>Signature</td>
<td>Of the issuer, over all of this</td>
</tr>
</tbody></table></div>
<p>A <strong>certificate authority</strong> (CA) signs it. Before that, the authority tests if you control the name. Your computer has a list of about 150 authorities that it trusts. Between them and the certificate there is mostly one more, the <strong>intermediate</strong>:</p>
<pre><code>shop.harbourline.lab  &lt;-  Lighthouse R7  &lt;-  Lighthouse Root CA X1
the server                intermediate       in the list of your computer
</code></pre>
<p>This is the <strong>chain</strong>. If one link is missing, or unknown, or too old, there is a warning.</p>
<h2 id="s-looking-with-openssl">Looking with openssl</h2>
<pre><code>openssl s_client -connect shop.harbourline.lab:443 &lt;/dev/null
openssl s_client -connect shop.harbourline.lab:443 &lt;/dev/null 2&gt;/dev/null | openssl x509 -noout -dates
openssl x509 -in file.crt -noout -subject -issuer -ext subjectAltName
</code></pre>
<p><code>s_client</code> opens a connection and shows the certificate. <code>&lt;/dev/null</code> closes it again at once. <code>x509</code> reads a certificate. After <code>-noout</code> you say what you want to know.</p>
<p><code>curl -v</code> shows the most important lines, too. If a certificate is bad, curl stops with the exit code <strong>60</strong>.</p>
<h2 id="s-the-five-warnings">The five warnings</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Warning</th>
<th>Means</th>
<th>Who repairs it?</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Expired</strong></td>
<td>The date is over. Or your own clock is wrong</td>
<td>The server: renew it, best automatically</td>
</tr>
<tr>
<td><strong>Self-signed</strong></td>
<td>The server signed its own card</td>
<td>The server: get a real one</td>
</tr>
<tr>
<td><strong>Wrong name</strong></td>
<td>It is a card, but of somebody else</td>
<td>The server: a certificate with the right name. Or you are on the wrong server</td>
</tr>
<tr>
<td><strong>Unknown authority</strong></td>
<td>Somebody signed it whom you do not know</td>
<td>Often a company with an authority of its own. Your computer needs its certificate</td>
</tr>
<tr>
<td><strong>Old version</strong></td>
<td>The server speaks only TLS 1.0 or 1.1</td>
<td>The server: update it</td>
</tr>
</tbody></table></div>
<p><strong>May I click &quot;go on&quot;?</strong> The warning says: I cannot prove who this is. Perhaps the owner forgot something. Perhaps somebody sits in between, and his fake certificate looks exactly like this. You cannot tell the two apart by looking at the page. So the answer is no, and above all not where you type a password.</p>
<p>And there is a second damage: people who click ten warnings away every day will also click the eleventh.</p>
<p><strong>In scripts:</strong> <code>curl -k</code> switches off the check. It is the same as clicking &quot;go on&quot; every time, and nobody sees it.</p>
<h2 id="s-an-authority-of-your-own">An authority of your own</h2>
<p>Many companies sign the certificates of their internal servers themselves. That is a good solution, if every computer knows the company&#39;s authority. On Ubuntu and Debian:</p>
<pre><code>sudo cp harbourline-ca.crt /usr/local/share/ca-certificates/
sudo update-ca-certificates
</code></pre>
<p>The name must end with <code>.crt</code>. The second command reads the folder and adds the certificate to the list. For one single command there is <code>curl --cacert harbourline-ca.crt https://...</code>. Some browsers keep their own list, so there you have to import the file, too. Tidebrowser uses the list of the system.</p>
<p>Think before you do this. Whoever owns the secret key of this authority can now make a certificate for <strong>every</strong> name, also for your bank, and your computer will believe it. So take such a file only from a source that you can check, and never because a website asks you to. In the lab about the proxy you will see this from the other side.</p>
<h2 id="s-hsts-a-good-memory">HSTS: a good memory</h2>
<p>You type <code>shop.harbourline.lab</code>. Many browsers try http first, and the server sends them to https. This first step is not protected. Somebody in the same Wi-Fi can catch it, and keep you on http for the whole visit.</p>
<p>So the server can say:</p>
<pre><code>Strict-Transport-Security: max-age=31536000; includeSubDomains
</code></pre>
<p>This means: for the next 31536000 seconds, a year, use only https with me. From now on:</p>
<ul>
<li>The browser changes <code>http://</code> to <code>https://</code> by itself, before anything leaves the computer. The DevTools show it as <strong>307 Internal Redirect</strong>.</li>
<li>If the certificate is bad, there is no button to go on.</li>
</ul>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>max-age</code></td>
<td>How long, in seconds. <code>0</code> deletes the rule</td>
</tr>
<tr>
<td><code>includeSubDomains</code></td>
<td>Also for all names below</td>
</tr>
<tr>
<td><code>preload</code></td>
<td>The owner asks to be put into the list that is built into browsers</td>
</tr>
</tbody></table></div>
<p>The header counts only if it arrives over https. Over http, browsers ignore it, because anybody could have written it.</p>
<p>One hole is left: the very first visit. For that there is the <strong>preload list</strong>. Be careful with it. Getting off the list takes months. Begin with a small <code>max-age</code>, and make it larger when everything works.</p>
<p>HSTS does not replace the redirect from http to https. You need both.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security" target="_blank" rel="noopener noreferrer">Transport Layer Security, MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6797" target="_blank" rel="noopener noreferrer">RFC 6797, HTTP Strict Transport Security</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">TLS Cheat Sheet, OWASP</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"hostmaster",title:"I am the hostmaster now",story:"In January 2015 a man in Finland noticed that the address hostmaster@live.fi was still free. He took it, and got a real certificate for a domain of Microsoft with it. He told the authorities the next day, and wrote to Microsoft, too. In March they blocked his account. His phone and his Xbox stopped as well.",clue:"A certificate says which name was checked, not which person. Ask openssl only for the `-subject` of any certificate.",when:"tried(/openssl x509 .*-subject/)",link:["He tried to report it","https://www.networkworld.com/article/936918/it-manager-gets-certificate-for-microsoft-domain-tries-to-report-it-but-gets-in-trouble.html"],clueHtml:"A certificate says which name was checked, not which person. Ask openssl only for the <code>-subject</code> of any certificate."},{id:"armagaddon",title:"The evening all extensions died",story:"In the night to 4 May 2019, Firefox began to switch off almost all extensions of its users, worldwide. One certificate had expired, the one that proves that an extension is genuine. The repair had to reach millions of browsers over a weekend. The bug was named armagadd-on 2.0.",clue:"Go to a page with an expired certificate anyway, in Tidebrowser. The way is hidden behind `Details`.",when:"tide.risk == archive.harbourline.lab",link:["The technical report","https://hacks.mozilla.org/2019/05/technical-details-on-the-recent-firefox-add-on-outage/"],clueHtml:"Go to a page with an expired certificate anyway, in Tidebrowser. The way is hidden behind <code>Details</code>."},{id:"equifax",title:"The guard who had fallen asleep",story:"Equifax had a device that looked into encrypted traffic for attacks. Its certificate had expired 19 months before, so it saw nothing, and nobody noticed. In July 2017 the certificate was renewed. The alarm came at once: thieves had been inside for 76 days, with data of 148 million people.",clue:"How long is the shop's certificate good? Let openssl warn you in time, with `-checkend`.",when:"tried(/openssl x509 .*-checkend/)",link:["The report of the US House, 2018","https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf"],clueHtml:"How long is the shop&#39;s certificate good? Let openssl warn you in time, with <code>-checkend</code>."}]},{schema_version:1,id:"13-security-headers",title:"Security headers",summary:"A stranger's page shows your shop in a frame, reads what customers search for, and runs a script on every page. Six lines on the server put an end to it. Add them, and avoid the trap that catches almost everybody.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["http","csp","clickjacking","referrer-policy","hsts","nosniff","nginx"],objectives:["Say which attack each security header stops","Write a simple Content Security Policy","Set headers in nginx for every page and every status","Test the result"],standards:{owasp:["A02:2025"],rfc:["RFC 6797"],cwe:["CWE-1021","CWE-79","CWE-693","CWE-200"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["web"],apps:["tide","terminal","bench","editor","files","guide"],open:["tide","terminal"],banner:!1,notify:{title:"From Paige: who are these people?",body:"We work with prizes.example, a small advertising firm. Martin put their counter on every page of the shop and changed something so that their numbers are better. Now customers say that they know too much. Look at what they can do, and close it. You are on web01, the sudo password is shellschool.",icon:"tide"},web:{sites:[{use:"shop",stranger:!0,oldSearch:!0,nginx:`server {
    listen 80;
    server_name shop.harbourline.lab;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name shop.harbourline.lab;
    ssl_certificate /etc/ssl/certs/shop.pem;
    ssl_certificate_key /etc/ssl/private/shop.key;

    # better numbers for prizes.example (martin)
    add_header Referrer-Policy unsafe-url;

    location / {
        proxy_pass http://127.0.0.1:3000;
    }

    location /static/ {
        expires 1h;
        add_header X-Served-By web01;
        proxy_pass http://127.0.0.1:3000;
    }
}
`},"prizes"],bench:{host:"shop.harbourline.lab",port:443}}},checks:[{id:"policy",title:"Read the headers of `https://shop.harbourline.lab/`. Which value has the `Referrer-Policy`?",type:"answer_submitted",prompt:"Value",accept:["unsafe-url"],see:{t:"Who sees where you come from?",id:"s-who-sees-where-you-come-from"},near:[{k:"prog",name:"curl"}],hints:["<code>curl -I https://shop.harbourline.lab/</code>","Look for <code>referrer-policy</code>.","The value is <strong>unsafe-url</strong>."],learnHtml:"Begin with a look at what the server says today. There is only one header about security, and it was changed by hand. Its value has a warning in its own name.",answer:{v:"unsafe-url"},titleHtml:"Read the headers of <code>https://shop.harbourline.lab/</code>. Which value has the <code>Referrer-Policy</code>?"},{id:"leak",title:"Search for something in the shop, in Tidebrowser. Then open `https://prizes.example/seen`: this is what the stranger has written down",type:"simulated_state",condition:"sentLike(/^browser GET https:\\/\\/prizes\\.example\\/seen 200/) && store(prizes, seen ~ /search?q=)",see:{t:"Who sees where you come from?",id:"s-who-sees-where-you-come-from"},near:[{k:"if",cond:"store(prizes, seen ~ /search?q=)",html:"They have your words already. Now open <code>https://prizes.example/seen</code> and read it."},{k:"if",cond:"sentLike(/^browser GET https:\\/\\/prizes\\.example\\/seen 200/)",html:"There is no search in the list yet. Search for something in the shop first."}],hints:["Open <code>https://shop.harbourline.lab/search</code> in Tidebrowser, type something and press <code>Search</code>.","Then open <code>https://prizes.example/seen</code> in the same browser.","You see a list with complete addresses. Your words are behind <code>?q=</code>."],learnHtml:"Every page of the shop loads a small counter from the stranger. With this request, the browser also sends the address of the page. Your search words are a part of that address.",answer:{steps:["You see a list with complete addresses.","Your words are behind <code>?q=</code>."]},titleHtml:"Search for something in the shop, in Tidebrowser. Then open <code>https://prizes.example/seen</code>: this is what the stranger has written down"},{id:"inject",title:"The search writes your words into the page without care. Search for `<script>alert(1)<\/script>`",type:"simulated_state",condition:"tide.alert",see:{t:"The Content Security Policy",id:"s-the-content-security-policy"},near:[{k:"if",cond:"tide.url ~ /search\\?q=/",html:"Nothing jumped up? The text must be complete: <code>&lt;script&gt;alert(1)&lt;/script&gt;</code>, with both brackets at each end."}],hints:["Type the text into the search field exactly as it stands in the task.","You can also put it behind <code>/search?q=</code> in the address bar.","<code>https://shop.harbourline.lab/search?q=&lt;script&gt;alert(1)&lt;/script&gt;</code>. A small window with a 1 appears."],learnHtml:"The search shows your words again: &quot;0 results for ...&quot;. It does not encode them, so the browser takes them as a part of the page. A real attacker would not say hello. He would put the script into a link, and send it to a customer.",answer:{steps:["<code>https://shop.harbourline.lab/search?q=&lt;script&gt;alert(1)&lt;/script&gt;</code>.","A small window with a 1 appears."]},titleHtml:"The search writes your words into the page without care. Search for <code>&lt;script&gt;alert(1)&lt;/script&gt;</code>"},{id:"frame",title:"Open `https://prizes.example/`. Your shop sits in the middle of a stranger's page. Which page of the shop is it?",detail:"The heading inside the frame",type:"answer_submitted",prompt:"Heading",accept:["Sign in","sign-in","login"],see:{t:"Your page in a stranger's frame",id:"s-your-page-in-a-stranger-s-frame"},near:[{k:"ans",v:"You have won a mug",html:"That is the page around it. What does the page inside the frame say?"}],hints:["Open <code>https://prizes.example/</code> and look into the box in the middle.","It is a page of the shop with the menu of Quayside. Read its large heading.","It is the page <strong>Sign in</strong>."],learnHtml:"The stranger&#39;s page loads your shop into a frame. Here you can see the border. A bad page would make the frame invisible, and put it exactly over its own button.",answer:{v:"Sign in"},titleHtml:"Open <code>https://prizes.example/</code>. Your shop sits in the middle of a stranger&#39;s page. Which page of the shop is it?",detailHtml:"The heading inside the frame"},{id:"ref",title:"First repair, in `/etc/nginx/sites-available/shop`: change the `Referrer-Policy` to `strict-origin-when-cross-origin`, and reload nginx",detail:"Ask for a page afterwards, so that everybody can see it",type:"simulated_state",condition:"rawLike(/=>\\n[\\s\\S]*\\nreferrer-policy: ?(strict-origin-when-cross-origin|strict-origin|no-referrer|same-origin)\\n/i)",see:{t:"Who sees where you come from?",id:"s-who-sees-where-you-come-from"},near:[{k:"if",cond:"nginx-test == bad",html:"<code>nginx -t</code> found a mistake, and it names the line. Is the semicolon there?"},{k:"if",cond:'has(/etc/nginx/sites-available/shop, /Referrer-Policy\\s+"?strict-origin/)',html:"The file is right. Reload nginx, then ask for the page with <code>curl -I</code>."},{k:"prog",name:"nginx"}],hints:["<code>sudo nano /etc/nginx/sites-available/shop</code>. Change the value in the line with <code>Referrer-Policy</code>.","<code>add_header Referrer-Policy strict-origin-when-cross-origin;</code>, then <code>sudo nginx -t</code> and <code>sudo systemctl reload nginx</code>.","Then <code>curl -I https://shop.harbourline.lab/</code>, to see it with your own eyes."],learnHtml:"This one line gave everything away. The good value sends only the name of the site to strangers, and the complete address only to your own pages. Three steps: change, test, reload.",answer:{cmds:["sudo sed -i 's/Referrer-Policy unsafe-url;/Referrer-Policy strict-origin-when-cross-origin always;/' /etc/nginx/sites-available/shop","sudo nginx -t && sudo systemctl reload nginx","curl -I https://shop.harbourline.lab/"]},titleHtml:"First repair, in <code>/etc/nginx/sites-available/shop</code>: change the <code>Referrer-Policy</code> to <code>strict-origin-when-cross-origin</code>, and reload nginx",detailHtml:"Ask for a page afterwards, so that everybody can see it"},{id:"xfo",title:"Second repair: forbid every other site to show the shop in a frame, with `X-Frame-Options`",type:"simulated_state",condition:"rawLike(/=>\\n[\\s\\S]*\\nx-frame-options: ?(deny|sameorigin)\\n/i)",see:{t:"Your page in a stranger's frame",id:"s-your-page-in-a-stranger-s-frame"},near:[{k:"if",cond:"has(/etc/nginx/sites-available/shop, /X-Frame-Options/)",html:"The line is in the file. Reload nginx, and look with <code>curl -I https://shop.harbourline.lab/</code>."},{k:"prog",name:"nginx"}],hints:["The value is <code>DENY</code>. The line goes directly under the one for the <code>Referrer-Policy</code>.","<code>add_header X-Frame-Options DENY always;</code>, then test, reload, and look with <code>curl -I</code>.","Open <code>https://prizes.example/</code> again afterwards. The frame stays empty."],learnHtml:"Tell the browsers that nobody may put this shop into a frame. The answer is a header with one word. It has been understood by all browsers for more than ten years.",answer:{cmds:["sudo sed -i '/add_header Referrer-Policy/a\\    add_header X-Frame-Options DENY always;' /etc/nginx/sites-available/shop","sudo nginx -t && sudo systemctl reload nginx","curl -I https://shop.harbourline.lab/"]},titleHtml:"Second repair: forbid every other site to show the shop in a frame, with <code>X-Frame-Options</code>"},{id:"csp",title:"Third repair: a `Content-Security-Policy` that allows only our own files. Reload the shop in Tidebrowser, and see the counter of the stranger **blocked**",detail:"`default-src 'self'; frame-ancestors 'none'`",type:"simulated_state",condition:"rawLike(/=>\\n[\\s\\S]*\\ncontent-security-policy: ?(?![^\\n]*unsafe-inline)[^\\n]*(default|script)-src 'self'/i) && csp.blocked",see:{t:"The Content Security Policy",id:"s-the-content-security-policy"},near:[{k:"if",cond:"rawLike(/content-security-policy",html:"?[^\\n]*unsafe-inline/i): <code>&#39;unsafe-inline&#39;</code> allows exactly the scripts that you want to stop. Leave it out."},{k:"if",cond:"rawLike(/content-security-policy",html:"?[^\\n]*default-src self/i): The word needs single quotes: <code>&#39;self&#39;</code>. Without them it is the name of a server."},{k:"if",cond:"rawLike(/=>\\n[\\s\\S]*content-security-policy",html:"?[^\\n]*&#39;self&#39;/i): The header is there. Now load a page of the shop in Tidebrowser, and look into the console."},{k:"if",cond:"has(/etc/nginx/sites-available/shop, /Content-Security-Policy/)",html:"The line is in the file. Run <code>sudo nginx -t</code>, then reload."}],hints:["The value contains spaces and single quotes, so it needs double quotes around it.","<code>add_header Content-Security-Policy &quot;default-src &#39;self&#39;; frame-ancestors &#39;none&#39;&quot; always;</code>, then test and reload nginx.","Then load <code>https://shop.harbourline.lab/</code> in Tidebrowser. The console of the DevTools shows what was blocked."],learnHtml:"Now the strongest of them. Only files of our own site are allowed. The counter of the stranger stops, and a script that somebody writes into the page stops as well. Try the search with the script again afterwards.",answer:{cmds:[`sudo sed -i "/add_header Referrer-Policy/a\\    add_header Content-Security-Policy \\"default-src 'self'; frame-ancestors 'none'\\" always;" /etc/nginx/sites-available/shop`,"sudo nginx -t && sudo systemctl reload nginx","curl -I https://shop.harbourline.lab/"]},titleHtml:"Third repair: a <code>Content-Security-Policy</code> that allows only our own files. Reload the shop in Tidebrowser, and see the counter of the stranger <strong>blocked</strong>",detailHtml:"<code>default-src &#39;self&#39;; frame-ancestors &#39;none&#39;</code>"},{id:"sniff",title:"Fourth repair: tell browsers never to guess the type of a file",type:"simulated_state",condition:"rawLike(/=>\\n[\\s\\S]*\\nx-content-type-options: ?nosniff\\n/i)",see:{t:"Never guess",id:"s-never-guess"},near:[{k:"if",cond:"has(/etc/nginx/sites-available/shop, /X-Content-Type-Options/)",html:"The line is in the file. Reload nginx, and look with <code>curl -I https://shop.harbourline.lab/</code>."},{k:"prog",name:"nginx"}],hints:["The header is <code>X-Content-Type-Options</code>.","<code>add_header X-Content-Type-Options nosniff always;</code>, then test, reload, look."],learnHtml:"The shortest of all. It has only one possible value. With it, a browser believes the <code>Content-Type</code> and does not look into the file to guess something else.",answer:{cmds:["sudo sed -i '/add_header Referrer-Policy/a\\    add_header X-Content-Type-Options nosniff always;' /etc/nginx/sites-available/shop","sudo nginx -t && sudo systemctl reload nginx","curl -I https://shop.harbourline.lab/"]},titleHtml:"Fourth repair: tell browsers never to guess the type of a file"},{id:"trap",title:"Now look at `https://shop.harbourline.lab/static/app.css`. All your headers are missing there! Which directive inside `location /static/` switches the others off?",type:"answer_submitted",prompt:"Directive",accept:["add_header","add_header X-Served-By","add_header X-Served-By web01","add_header X-Served-By web01;"],see:{t:"Headers in nginx",id:"s-headers-in-nginx"},near:[{k:"ans",v:"expires",html:"This one only sets the time for the cache. Look at the line below it."},{k:"ans",v:"proxy_pass",html:"It stands in both locations. What is only in <code>/static/</code>?"}],hints:["<code>curl -I https://shop.harbourline.lab/static/app.css</code>, and compare with the start page.","<code>cat /etc/nginx/sites-available/shop</code>. Which kind of line did you write yourself all the time, and stands there once more?","One <strong>add_header</strong> in a location, and all those of the server are forgotten there."],learnHtml:"You did everything right, and still one part of the site has no protection. Nothing warned you. Look at the block <code>location /static/</code>. It has something that the block <code>location /</code> does not have.",answer:{v:"add_header"},titleHtml:"Now look at <code>https://shop.harbourline.lab/static/app.css</code>. All your headers are missing there! Which directive inside <code>location /static/</code> switches the others off?"},{id:"static",title:"Repair it, so that `/static/app.css` has **all** your headers, too",type:"simulated_state",condition:"rawLike(/ \\/static\\/app\\.css [\\s\\S]*=>\\nHTTP\\/\\S+ (200|304)(?=[\\s\\S]*\\nx-content-type-options: ?nosniff)(?=[\\s\\S]*\\nx-frame-options:)(?=[\\s\\S]*\\ncontent-security-policy:)/i)",see:{t:"Headers in nginx",id:"s-headers-in-nginx"},near:[{k:"if",cond:"rawLike(/ \\/static\\/app\\.css [\\s\\S]*=>\\n[\\s\\S]*\\nx-content-type-options",html:"?nosniff/i): One header is there, but the others are still missing. Repeat all of them in this location, or delete its own <code>add_header</code>."},{k:"if",cond:"!has(/etc/nginx/sites-available/shop, /X-Served-By/)",html:"The line is gone. Reload nginx, and look at <code>/static/app.css</code> with <code>curl -I</code>."},{k:"prog",name:"nginx"}],hints:["Delete the line <code>add_header X-Served-By web01;</code>.","Test, reload, and look at the file again.","<code>sudo sed -i &#39;/X-Served-By/d&#39; /etc/nginx/sites-available/shop</code>, <code>sudo nginx -t</code>, <code>sudo systemctl reload nginx</code>, <code>curl -I https://shop.harbourline.lab/static/app.css</code>"],learnHtml:"Who needs to know which server sent the file? Nobody. So the easiest repair is to delete this line. If you really need a header there, you have to repeat all the others next to it.",answer:{cmds:["sudo sed -i '/X-Served-By/d' /etc/nginx/sites-available/shop","sudo nginx -t && sudo systemctl reload nginx","curl -I https://shop.harbourline.lab/static/app.css"]},titleHtml:"Repair it, so that <code>/static/app.css</code> has <strong>all</strong> your headers, too"},{id:"errors",title:"Ask for a page that does not exist. An error page must have the headers as well. Make it so",detail:"One word at the end of each line",type:"simulated_state",condition:"rawLike(/=>\\nHTTP\\/\\S+ 404[\\s\\S]*\\nx-content-type-options: ?nosniff/i)",see:{t:"Headers in nginx",id:"s-headers-in-nginx"},near:[{k:"if",cond:"sentLike(/shop\\.harbourline\\.lab\\/\\S+ 404/)",html:"The 404 came without your headers. Add <code>always</code> to each <code>add_header</code> line, reload, and ask again."},{k:"prog",name:"curl"}],hints:["<code>curl -I https://shop.harbourline.lab/nothing</code>","If your headers are missing there, write <code>always</code> in front of the semicolon.","<code>add_header X-Content-Type-Options nosniff always;</code>, and the same for the others."],learnHtml:"Error pages are pages, too. Some of them even show the address that you typed. nginx adds headers to a 404 only if you say so, with one word at the end of the line.",answer:{cmds:["curl -I https://shop.harbourline.lab/nothing"]},titleHtml:"Ask for a page that does not exist. An error page must have the headers as well. Make it so",detailHtml:"One word at the end of each line"},{id:"hsts",title:"Fifth: let browsers use only https with this site, for one year",type:"simulated_state",condition:'rawLike(/=>\\n[\\s\\S]*\\nstrict-transport-security: ?"?max-age=(3[1-9]\\d{6}|[4-9]\\d{7})\\b/i)',see:{t:"The browser as a guard",id:"s-the-browser-as-a-guard"},near:[{k:"if",cond:"rawLike(/strict-transport-security",html:"?max-age=\\d{1,7}\\b/i): That is shorter than a year. A year has 31536000 seconds."},{k:"prog",name:"nginx"}],hints:["One year has 31536000 seconds.","<code>add_header Strict-Transport-Security &quot;max-age=31536000&quot; always;</code>, then test, reload, look."],learnHtml:"You know this header from the last lab. Now you switch it on yourself. One year is a usual time. In real life, begin with five minutes, and make it longer when everything works.",answer:{cmds:[`sudo sed -i '/add_header Referrer-Policy/a\\    add_header Strict-Transport-Security "max-age=31536000" always;' /etc/nginx/sites-available/shop`,"sudo nginx -t && sudo systemctl reload nginx","curl -I https://shop.harbourline.lab/"]},titleHtml:"Fifth: let browsers use only https with this site, for one year"},{id:"tokens",title:"Last: the header `Server` tells the exact version. Take the number away",type:"simulated_state",condition:"rawLike(/=>\\n[\\s\\S]*\\nserver: ?nginx\\n/i)",see:{t:"Headers in nginx",id:"s-headers-in-nginx"},near:[{k:"if",cond:"has(/etc/nginx/sites-available/shop, /proxy_hide_header\\s+Server/i)",html:"nginx writes this header itself, so it cannot be hidden like that. Use <code>server_tokens off;</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/shop, /server_tokens\\s+off/)",html:"The line is there. Reload nginx, and look at the header <code>server</code>."},{k:"prog",name:"nginx"}],hints:["The directive is called <code>server_tokens</code>.","<code>server_tokens off;</code> inside the block <code>server</code>, then test, reload, look."],learnHtml:"The number of the version helps nobody but somebody who looks for old servers. This does not make nginx safer. Updates do. But it costs one line, and it is not an <code>add_header</code>.",answer:{cmds:["sudo sed -i 's/^ *listen 443 ssl;/&\\n    server_tokens off;/' /etc/nginx/sites-available/shop","sudo nginx -t && sudo systemctl reload nginx","curl -I https://shop.harbourline.lab/"]},titleHtml:"Last: the header <code>Server</code> tells the exact version. Take the number away"}],flags:[],quiz:[{id:"q1",prompt:"What does `frame-ancestors 'none'` prevent?",options:["That pictures of other sites appear in the page","That visitors change the size of the page","That another site shows this page inside its own","That it opens windows"],correct:2,explanation:"Otherwise a stranger can lay your page invisibly over his button, and you click something that you never saw. This is called clickjacking.",promptHtml:"What does <code>frame-ancestors &#39;none&#39;</code> prevent?",optionsHtml:["That pictures of other sites appear in the page","That visitors change the size of the page","That another site shows this page inside its own","That it opens windows"],explHtml:"Otherwise a stranger can lay your page invisibly over his button, and you click something that you never saw. This is called clickjacking."},{id:"q2",prompt:"A page has `default-src 'self'`. An attacker manages to write `<script>alert(1)<\/script>` into it. What happens?",options:["The server removes it before the page is sent","It runs, because it comes from the own site","The browser does not run it, because it stands inside the page","The browser asks the visitor for permission first"],correct:2,explanation:"`'self'` allows files of the own site, but no script that stands directly in the HTML. The mistake in the page still has to be repaired.",promptHtml:"A page has <code>default-src &#39;self&#39;</code>. An attacker manages to write <code>&lt;script&gt;alert(1)&lt;/script&gt;</code> into it. What happens?",optionsHtml:["The server removes it before the page is sent","It runs, because it comes from the own site","The browser does not run it, because it stands inside the page","The browser asks the visitor for permission first"],explHtml:"<code>&#39;self&#39;</code> allows files of the own site, but no script that stands directly in the HTML. The mistake in the page still has to be repaired."},{id:"q3",prompt:"Which header stops a browser from treating an uploaded text as a web page?",options:["Strict-Transport-Security: max-age=31536000","Referrer-Policy: no-referrer","Content-Disposition: inline; filename=x","X-Content-Type-Options: nosniff"],correct:3,explanation:"Without it, some browsers look into the file and guess. With it, they believe the Content-Type.",promptHtml:"Which header stops a browser from treating an uploaded text as a web page?",optionsHtml:["Strict-Transport-Security: max-age=31536000","Referrer-Policy: no-referrer","Content-Disposition: inline; filename=x","X-Content-Type-Options: nosniff"],explHtml:"Without it, some browsers look into the file and guess. With it, they believe the Content-Type."},{id:"q4",prompt:"In nginx, you set five headers in `server`. One `location` has its own `add_header`. Which headers do pages in this location get?",options:["All six","Only its own one","None","The five from server"],correct:1,explanation:"add_header is inherited only if the inner block has none of its own. This has been a trap for many years.",promptHtml:"In nginx, you set five headers in <code>server</code>. One <code>location</code> has its own <code>add_header</code>. Which headers do pages in this location get?",optionsHtml:["All six","Only its own one","None","The five from server"],explHtml:"add_header is inherited only if the inner block has none of its own. This has been a trap for many years."},{id:"q5",prompt:"You want a strict CSP for an old shop, and you fear that something breaks. What do you do first?",options:["Send it in the report-only mode","Send it at night","Send it with 'unsafe-inline' and leave it so","Send it only to visitors with a new browser"],correct:0,explanation:"In this mode the browser blocks nothing, and only tells what it would have blocked. When it is quiet, you switch to the real header.",promptHtml:"You want a strict CSP for an old shop, and you fear that something breaks. What do you do first?",optionsHtml:["Send it in the report-only mode","Send it at night","Send it with &#39;unsafe-inline&#39; and leave it so","Send it only to visitors with a new browser"],explHtml:"In this mode the browser blocks nothing, and only tells what it would have blocked. When it is quiet, you switch to the real header."}],groups:[{title:"See the holes",checks:["policy","leak","inject","frame"]},{title:"Close them",checks:["ref","xfo","csp","sniff"]},{title:"The trap",checks:["trap","static","errors"]},{title:"The finish",checks:["hsts","tokens"]}],walk:`<ol>
<li><code>curl -I https://shop.harbourline.lab/</code></li>
<li><code>https://shop.harbourline.lab/search</code>, then <code>https://prizes.example/seen</code>.</li>
<li>Type the script into the search field.</li>
<li>Open <code>https://prizes.example/</code>.</li>
<li><code>sudo nano /etc/nginx/sites-available/shop</code>. Change the line with <code>Referrer-Policy</code>. Then <code>sudo nginx -t</code>, <code>sudo systemctl reload nginx</code>, <code>curl -I</code>.</li>
<li>Add <code>add_header X-Frame-Options DENY always;</code>.</li>
<li>Add the line with the policy. Look at the console of the DevTools.</li>
<li>Add <code>add_header X-Content-Type-Options nosniff always;</code>.</li>
<li><code>curl -I https://shop.harbourline.lab/static/app.css</code></li>
<li>Delete <code>add_header X-Served-By web01;</code>.</li>
<li><code>curl -I https://shop.harbourline.lab/nothing</code>. If something is missing, add <code>always</code>.</li>
<li>Add <code>add_header Strict-Transport-Security &quot;max-age=31536000&quot; always;</code>.</li>
<li>Add <code>server_tokens off;</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which attacks a browser can stop, if the server asks for it</li>
<li>The six headers that every site should send</li>
<li>How to write a first Content Security Policy</li>
<li>How to set headers in nginx, and the trap with <code>add_header</code></li>
</ul>
<h2 id="s-the-browser-as-a-guard">The browser as a guard</h2>
<p>Some attacks do not touch the server at all. They happen in the browser of the visitor. Only the browser can stop them, but it does not know what is normal for your site. <strong>Security headers</strong> tell it.</p>
<p>They are a second net. They do not repair a mistake in the program. They make sure that a mistake does less harm.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Header</th>
<th>Good value</th>
<th>Stops</th>
</tr>
</thead>
<tbody><tr>
<td><code>Content-Security-Policy</code></td>
<td><code>default-src &#39;self&#39;; frame-ancestors &#39;none&#39;</code></td>
<td>Foreign scripts, injected scripts, frames</td>
</tr>
<tr>
<td><code>X-Frame-Options</code></td>
<td><code>DENY</code></td>
<td>Frames, in old browsers</td>
</tr>
<tr>
<td><code>X-Content-Type-Options</code></td>
<td><code>nosniff</code></td>
<td>Guessing the type of a file</td>
</tr>
<tr>
<td><code>Referrer-Policy</code></td>
<td><code>strict-origin-when-cross-origin</code></td>
<td>Addresses that leak to strangers</td>
</tr>
<tr>
<td><code>Strict-Transport-Security</code></td>
<td><code>max-age=31536000</code></td>
<td>Visits over http</td>
</tr>
<tr>
<td><code>Permissions-Policy</code></td>
<td><code>camera=(), microphone=()</code></td>
<td>Features that the site does not need</td>
</tr>
</tbody></table></div>
<p>You will also meet <code>X-XSS-Protection</code>. It is dead: browsers have removed the filter, because it caused holes of its own. Do not add it.</p>
<h2 id="s-who-sees-where-you-come-from">Who sees where you come from?</h2>
<p>When a page loads something from a stranger, the browser sends the header <code>Referer</code>. How much it says is decided by the <code>Referrer-Policy</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Value</th>
<th>A stranger gets</th>
</tr>
</thead>
<tbody><tr>
<td><code>no-referrer</code></td>
<td>Nothing</td>
</tr>
<tr>
<td><code>strict-origin-when-cross-origin</code></td>
<td>Only <code>https://shop.harbourline.lab/</code>. This is the normal setting of browsers</td>
</tr>
<tr>
<td><code>unsafe-url</code></td>
<td>The whole address, with everything behind the <code>?</code></td>
</tr>
</tbody></table></div>
<p>The last one has its name for a reason. A search for a medicine, or a link for a new password, travels to every advertising firm on the page.</p>
<h2 id="s-your-page-in-a-stranger-s-frame">Your page in a stranger&#39;s frame</h2>
<p>A page can show another page inside a <strong>frame</strong>, <code>&lt;iframe src=&quot;...&quot;&gt;</code>. A bad page makes the frame invisible and lays it over a button: &quot;Click here, you have won&quot;. You click, but really you press &quot;Order now&quot; in your own shop, where you are signed in. This is <strong>clickjacking</strong>.</p>
<p>Two headers stop it:</p>
<pre><code>X-Frame-Options: DENY
Content-Security-Policy: frame-ancestors &#39;none&#39;
</code></pre>
<p>The second is the modern one, and it wins if both are there. <code>&#39;self&#39;</code> allows frames on your own pages.</p>
<h2 id="s-the-content-security-policy">The Content Security Policy</h2>
<p>The <strong>CSP</strong> is a list of places from which the page may load things.</p>
<pre><code>Content-Security-Policy: default-src &#39;self&#39;; img-src &#39;self&#39; https://pictures.example; frame-ancestors &#39;none&#39;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>default-src</code></td>
<td>Everything that has no line of its own</td>
</tr>
<tr>
<td><code>script-src</code>, <code>style-src</code>, <code>img-src</code></td>
<td>Scripts, style sheets, pictures</td>
</tr>
<tr>
<td><code>connect-src</code></td>
<td>Requests of scripts (<code>fetch</code>)</td>
</tr>
<tr>
<td><code>form-action</code></td>
<td>Where forms may be sent</td>
</tr>
<tr>
<td><code>frame-ancestors</code></td>
<td>Who may show this page in a frame. Not part of <code>default-src</code></td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Value</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>&#39;self&#39;</code></td>
<td>The own site: same scheme, name and port</td>
</tr>
<tr>
<td><code>https://cdn.example</code></td>
<td>This site</td>
</tr>
<tr>
<td><code>&#39;none&#39;</code></td>
<td>Nothing</td>
</tr>
<tr>
<td><code>&#39;unsafe-inline&#39;</code></td>
<td>Scripts that stand directly in the page. This takes away most of the protection</td>
</tr>
<tr>
<td><code>&#39;nonce-r4nd0m&#39;</code></td>
<td>Only scripts that carry this random word, new for every answer</td>
</tr>
</tbody></table></div>
<p>The most important effect: with <code>default-src &#39;self&#39;</code>, a script <strong>inside</strong> the HTML does not run. If an attacker manages to write <code>&lt;script&gt;...&lt;/script&gt;</code> into your page, the browser leaves it lying there. Such an injection is called <strong>cross-site scripting</strong> (XSS). The real repair is to encode the text before it goes into the page.</p>
<p>A strict policy can break an old site. So begin with <code>Content-Security-Policy-Report-Only</code>. It blocks nothing, it only reports. The console of the DevTools shows each case.</p>
<h2 id="s-never-guess">Never guess</h2>
<p>Browsers used to look into a file and guess what it is. A visitor uploads &quot;a picture&quot; that is really HTML with a script, and the browser runs it, on your site. <code>X-Content-Type-Options: nosniff</code> says: believe the <code>Content-Type</code>, and nothing else.</p>
<h2 id="s-headers-in-nginx">Headers in nginx</h2>
<pre><code>server {
    listen 443 ssl;
    server_tokens off;

    add_header X-Content-Type-Options nosniff always;
    add_header Content-Security-Policy &quot;default-src &#39;self&#39;; frame-ancestors &#39;none&#39;&quot; always;
    add_header Strict-Transport-Security &quot;max-age=31536000&quot; always;
    ...
}
</code></pre>
<ul>
<li>A value with spaces needs <strong>double quotes</strong> around it. The single quotes of the CSP stay inside.</li>
<li><strong><code>always</code>:</strong> without this word, nginx adds the header only to good answers, not to a 404 or a 500. But error pages can be attacked as well.</li>
<li><code>server_tokens off;</code> changes <code>Server: nginx/1.24.0 (Ubuntu)</code> into <code>Server: nginx</code>.</li>
</ul>
<p><strong>The trap.</strong> <code>add_header</code> lines are inherited from <code>server</code> to <code>location</code>, but <strong>only if the location has no <code>add_header</code> of its own</strong>. One single line there, and all the others are gone for this location. Nothing warns you. So either write no <code>add_header</code> in a location, or repeat all of them there.</p>
<p>After every change: <code>sudo nginx -t</code>, <code>sudo systemctl reload nginx</code>, and then look with <code>curl -I</code>. Test a page, a file under <code>/static/</code>, and an address that does not exist.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">HTTP Headers Cheat Sheet, OWASP</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP" target="_blank" rel="noopener noreferrer">Content Security Policy, MDN</a></li>
<li><a href="https://nginx.org/en/docs/http/ngx_http_headers_module.html#add_header" target="_blank" rel="noopener noreferrer">add_header, in the manual of nginx</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"samy",title:"But most of all, Samy is my hero",story:"In October 2005 the 19-year-old Samy Kamkar hid a script in his MySpace page. Everybody who looked at it became his friend, wrote those words on their own page, and carried the script on. In less than a day he had over a million friends. MySpace had to be switched off.",clue:"Let the search of the shop say it: make it show `samy is my hero`.",when:"sentLike(/\\/search\\?\\S*samy/i)",link:["Samy, the worm","https://en.wikipedia.org/wiki/Samy_(computer_worm)"],clueHtml:"Let the search of the shop say it: make it show <code>samy is my hero</code>."},{id:"likejack",title:"101 hottest things you did not click",story:"At the end of May 2010 hundreds of thousands of people on Facebook seemed to like the same strange pages. They had clicked a harmless text: click here to continue. An invisible frame with the Like button followed their mouse. The press called it likejacking.",clue:"Put the shop into a frame that nobody can see. In Tidebrowser, open `https://prizes.example/` and change the frame in the panel `Elements`: give it any attribute called `style`.",when:"dev.edited == style && tide.url ~ /prizes\\.example/",link:["The Register, June 2010","https://www.theregister.co.uk/2010/06/01/facebook_clickjacking_worm/"],clueHtml:"Put the shop into a frame that nobody can see. In Tidebrowser, open <code>https://prizes.example/</code> and change the frame in the panel <code>Elements</code>: give it any attribute called <code>style</code>."},{id:"dotdev",title:"The day .dev stopped working",story:"For years, developers called the website on their own computer myshop.dev, because nobody owned that ending. But Google did. In December 2017 Chrome got a rule for the whole ending: https only, always. Thousands of people came to work, and their own unfinished sites would not open.",clue:"Add `preload` to your `Strict-Transport-Security`. It is the wish to be put on that list.",when:'has(/etc/nginx/sites-available/shop, /Strict-Transport-Security[^;]*;[^"]*preload/i) || rawLike(/strict-transport-security: ?[^\\n]*preload/i)',link:["Why .dev went https only","https://textslashplain.com/2017/12/05/strict-transport-security-for-dev"],clueHtml:"Add <code>preload</code> to your <code>Strict-Transport-Security</code>. It is the wish to be put on that list."}]},{schema_version:1,id:"14-curl",title:"curl, the web in one line",summary:"Every morning Lily clicks through six pages to see if they work. Do it in one second. Tokens, cookies, patterns, exit codes and a small script that anybody can run.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["http","curl","api","bearer token","cookies","scripting","monitoring"],objectives:["Sign in to an API with a token","Carry cookies from one command to the next","Print only the facts you need","Write a script that checks pages and says what is wrong"],standards:{rfc:["RFC 6750","RFC 9110"],cwe:["CWE-522","CWE-639"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["terminal","tide","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Lily: can the computer do it?",body:"Every morning I open six pages and look if they work. And Martin wants numbers from the shipping API, but it asks for a token now. There is one in the file token.txt, he says it can only read. The addresses that I check are in addresses.txt.",icon:"terminal"},files:[{path:"/home/learner/token.txt",mode:"600",age:3,content:`Authorization: Bearer tide-read-8842
`},{path:"/home/learner/addresses.txt",age:9,content:`https://shop.harbourline.lab/
https://shop.harbourline.lab/products/3
https://desk.harbourline.lab/rota
https://desk.harbourline.lab/report
https://echo.harbourline.lab/ip
https://shop.harbourline.lab/products/13
`}],web:{sites:[{use:"api",auth:!0},"shop","echo","desk",{name:"new",host:"shop-new.harbourline.lab",ip:"10.20.4.21",tls:{cn:"shop.harbourline.lab",san:["shop.harbourline.lab"]},routes:[{path:"/",body:`<!doctype html>
<title>Quayside 2, opens on Monday</title>
<h1>Soon</h1>
`}]}]}},checks:[{id:"scheme",title:"Ask `https://api.harbourline.lab/v2/shipments` without a token. Which kind of sign-in does the header `WWW-Authenticate` want?",type:"answer_submitted",prompt:"Word",accept:["Bearer","/^bearer/"],see:{t:"Three ways to sign in",id:"s-three-ways-to-sign-in"},near:[{k:"ans",v:"Basic",html:"That would be a name and a password, as at the staff desk. Read the header of the API."},{k:"prog",name:"curl"}],hints:["<code>curl -i https://api.harbourline.lab/v2/shipments</code>","Look at the line <code>www-authenticate</code>. The first word is the answer.","It wants a <strong>Bearer</strong> token."],learnHtml:"The door is closed, and a good server says which key it wants. Read the header, not only the number. There are several kinds of keys, and this one is typical for programs.",answer:{v:"Bearer"},titleHtml:"Ask <code>https://api.harbourline.lab/v2/shipments</code> without a token. Which kind of sign-in does the header <code>WWW-Authenticate</code> want?"},{id:"me",title:"Send the token from `~/token.txt`, and ask `/v2/me` who you are. To whom does it belong?",type:"answer_submitted",prompt:"Name",accept:["martin"],see:{t:"Three ways to sign in",id:"s-three-ways-to-sign-in"},near:[{k:"if",cond:"sentLike(/\\/v2\\/me 401/)",html:"Still 401, so the token did not arrive. Are you in your home folder, and did you write the <code>@</code>?"},{k:"prog",name:"curl"}],hints:["<code>-H @token.txt</code> sends all headers that are in the file.","The address is <code>https://api.harbourline.lab/v2/me</code>.","<code>curl -H @token.txt https://api.harbourline.lab/v2/me</code> says <strong>martin</strong>."],learnHtml:"The file contains the complete header. So you do not have to write the token into the command, where it would stay in the history. The sign @ means: read it from this file.",answer:{v:"martin"},titleHtml:"Send the token from <code>~/token.txt</code>, and ask <code>/v2/me</code> who you are. To whom does it belong?"},{id:"sea",title:"How many shipments are `at sea`? Let the server filter: the field is `status`, and it belongs into the address",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Asking an API",id:"s-asking-an-api"},near:[{k:"ans",v:"8",html:"Then nothing was filtered. The field must stand in the address, so use <code>-G</code>."},{k:"ans",v:"0",html:"Is it spelled <code>at sea</code>, with a space, in small letters?"}],hints:["<code>-G</code> puts the data into the address, and <code>--data-urlencode &#39;status=at sea&#39;</code> encodes it.","<code>curl -H @token.txt -G --data-urlencode &#39;status=at sea&#39; https://api.harbourline.lab/v2/shipments</code>","Count the <code>id</code> lines: there are <strong>2</strong>, HL-4402 and HL-4405."],learnHtml:"You could load everything and count by yourself. With eight shipments that is fine, with eight million it is not. The value has a space, so it must be encoded. curl does that for you.",answer:{v:"2"},titleHtml:"How many shipments are <code>at sea</code>? Let the server filter: the field is <code>status</code>, and it belongs into the address"},{id:"pages",title:"Ask for only 3 shipments, with `limit=3`. A header tells you where the next page is. What is it called?",type:"answer_submitted",prompt:"Header",accept:["link","/^link:/"],see:{t:"Asking an API",id:"s-asking-an-api"},near:[{k:"ans",v:"x-total-count",html:"This one says how many there are in total. Which one leads to page 2?"},{k:"ans",v:"location",html:"That is for redirects. Look for <code>rel=&quot;next&quot;</code>."}],hints:["You only need the headers: <code>-I</code>.","<code>curl -I -H @token.txt &#39;https://api.harbourline.lab/v2/shipments?limit=3&#39;</code>, with quotes around the address.","The header is <strong>link</strong>, and its value contains <code>rel=&quot;next&quot;</code>."],learnHtml:"With <code>limit</code>, the server gives you a small piece of the list. A program must know how to get the rest. It should not build the next address by itself, because the server tells it.",answer:{v:"link"},titleHtml:"Ask for only 3 shipments, with <code>limit=3</code>. A header tells you where the next page is. What is it called?"},{id:"write",title:"Martin says the token can only read. Prove it: try to book something. Which status comes?",type:"answer_submitted",prompt:"Number",accept:["403","403 Forbidden"],see:{t:"Three ways to sign in",id:"s-three-ways-to-sign-in"},near:[{k:"ans",v:"401",html:"Then the token was missing. Add <code>-H @token.txt</code>."},{k:"ans",v:"405",html:"You need POST and the address of the list. <code>--json</code> does it."}],hints:["Book any shipment with <code>--json</code>, as in the lab about methods.","<code>curl -i -H @token.txt --json &#39;{&quot;from&quot;: &quot;Leith&quot;, &quot;to&quot;: &quot;Hull&quot;, &quot;kg&quot;: 5}&#39; https://api.harbourline.lab/v2/shipments</code>","The status is <strong>403</strong> Forbidden: this needs the right to write."],learnHtml:"You found a key. What can it open? A tester asks this about every token. Here the answer calms you: the server knows Martin, but this token may not change anything.",answer:{v:"403"},titleHtml:"Martin says the token can only read. Prove it: try to book something. Which status comes?"},{id:"jar",title:"Sign in to the shop with curl: `POST` to `/login` with `user=mary` and `password=Lantern-Quay-7`. Keep the cookie in a file, and use it to read `/account`",type:"simulated_state",condition:"sentLike(/^curl GET https:\\/\\/shop\\S+\\/account 200/)",see:{t:"Three ways to sign in",id:"s-three-ways-to-sign-in"},near:[{k:"if",cond:"sentLike(/^curl POST \\S+\\/login 401/)",html:"Name and password do not fit. The fields are called <code>user</code> and <code>password</code>, and the password is <code>Lantern-Quay-7</code>."},{k:"if",cond:"sentLike(/^curl GET \\S+\\/account 302/)",html:"The shop does not know you. Did you write the cookie with <code>-c jar</code>, and send it with <code>-b jar</code>?"},{k:"prog",name:"curl"}],hints:["First: <code>-c jar</code> and the two fields of the form with <code>-d</code>, to <code>https://shop.harbourline.lab/login</code>.","Second: <code>-b jar</code>, and the address <code>https://shop.harbourline.lab/account</code>.","<code>curl -c jar -d &#39;user=mary&amp;password=Lantern-Quay-7&#39; https://shop.harbourline.lab/login</code>, then <code>curl -b jar https://shop.harbourline.lab/account</code>"],learnHtml:"Websites for people use a cookie. curl forgets it after every command, unless you give it a file to write it down. Two commands: the first signs in and keeps the cookie, the second shows it.",answer:{cmds:["curl -c jar -d 'user=mary&password=Lantern-Quay-7' https://shop.harbourline.lab/login","curl -b jar https://shop.harbourline.lab/account"]},titleHtml:"Sign in to the shop with curl: <code>POST</code> to <code>/login</code> with <code>user=mary</code> and <code>password=Lantern-Quay-7</code>. Keep the cookie in a file, and use it to read <code>/account</code>"},{id:"facts",title:"Print only the status code of `https://desk.harbourline.lab/rota`, without the page",type:"simulated_state",condition:"said(/curl .*(http_code|response_code)/, /^\\s*200\\s*$/)",see:{t:"Only the facts",id:"s-only-the-facts"},near:[{k:"if",cond:"said(/curl .*http_code/, /<html|<!doctype/i)",html:"The page is still there. Throw it away with <code>-o /dev/null</code>."},{k:"prog",name:"curl"}],hints:["<code>-s</code> for silent, <code>-o /dev/null</code> for the page, and <code>-w</code> for the text at the end.","The name of the value is <code>http_code</code>, written as <code>%{http_code}</code>.","<code>curl -s -o /dev/null -w &#39;%{http_code}\\n&#39; https://desk.harbourline.lab/rota</code>"],learnHtml:"Lily wants to know if the page works, she does not want to read it. Three options together give you exactly one number. You will use this line for the rest of your life.",answer:{cmds:["curl -s -o /dev/null -w '%{http_code}\\n' https://desk.harbourline.lab/rota"]},titleHtml:"Print only the status code of <code>https://desk.harbourline.lab/rota</code>, without the page"},{id:"exit",title:"By itself, curl is content with every answer. Make it **fail** at `https://desk.harbourline.lab/report`. Which exit code do you get?",type:"answer_submitted",prompt:"Number",accept:["22"],see:{t:"How curl says that it failed",id:"s-how-curl-says-that-it-failed"},near:[{k:"ans",v:"0",html:"That is curl without <code>-f</code>. Add the option."},{k:"ans",v:"500",html:"That is the status of the page. The question is about the number that <code>echo $?</code> prints."}],hints:["The option is <code>-f</code>, for fail.","<code>curl -f https://desk.harbourline.lab/report; echo $?</code>","The exit code is <strong>22</strong>."],learnHtml:"This page is broken, and curl does not mind. It got an answer, so it is happy, and says 0. A script would believe that everything is fine. One letter changes that.",answer:{v:"22"},titleHtml:"By itself, curl is content with every answer. Make it <strong>fail</strong> at <code>https://desk.harbourline.lab/report</code>. Which exit code do you get?"},{id:"time",title:"Nobody answers at `http://10.20.4.99/`. Do not wait for ever: give up after 3 seconds. Which exit code is that?",type:"answer_submitted",prompt:"Number",accept:["28"],see:{t:"How curl says that it failed",id:"s-how-curl-says-that-it-failed"},near:[{k:"ans",v:"7",html:"That would mean that somebody refused the connection. Here nobody answers at all."}],hints:["<code>-m</code> sets the longest time for everything, in seconds.","<code>curl -m 3 http://10.20.4.99/; echo $?</code>","The exit code is <strong>28</strong>: the time was over."],learnHtml:"Behind this address is nothing, not even somebody who says no. Without a limit, curl would wait for more than two minutes. A script that checks a hundred pages would hang the whole morning.",answer:{v:"28"},titleHtml:"Nobody answers at <code>http://10.20.4.99/</code>. Do not wait for ever: give up after 3 seconds. Which exit code is that?"},{id:"retry",title:"`https://desk.harbourline.lab/stock` says 503 and asks you to come back later. Let curl wait and try again by itself",type:"simulated_state",condition:"typed(/curl .*--retry/) && sentLike(/^curl GET \\S+\\/stock 503/) && sentLike(/^curl GET \\S+\\/stock 200/)",see:{t:"How curl says that it failed",id:"s-how-curl-says-that-it-failed"},near:[{k:"if",cond:"sentLike(/^curl GET \\S+\\/stock 503/)",html:"It said 503. Add <code>--retry 3</code>, so that curl comes back by itself."},{k:"prog",name:"curl"}],hints:["The option is <code>--retry</code> with a number, for example 3.","<code>curl --retry 3 https://desk.harbourline.lab/stock</code>"],learnHtml:"The staff desk counts its stock, and says how long it takes. A polite program waits so long, and tries again. curl can do that alone. In this lab, the clock jumps, so that you do not have to wait two minutes.",answer:{cmds:["curl --retry 3 https://desk.harbourline.lab/stock"]},titleHtml:"<code>https://desk.harbourline.lab/stock</code> says 503 and asks you to come back later. Let curl wait and try again by itself"},{id:"pattern",title:"Ask for the products 1 to 15 of the shop with **one** command, and print the status of each. Which is the first number that does not exist?",type:"answer_submitted",prompt:"Number",accept:["13"],see:{t:"Many addresses at once",id:"s-many-addresses-at-once"},near:[{k:"ans",v:"14",html:"That one is missing, too. Which is the first?"},{k:"ans",v:"12",html:"Number 12 still exists. The pocket knife is only sold out."}],hints:["The address is <code>&#39;https://shop.harbourline.lab/products/[1-15]&#39;</code>, in single quotes.","Add <code>-s -o /dev/null -w &#39;%{http_code} %{url}\\n&#39;</code>.","The first one with 404 is number <strong>13</strong>."],learnHtml:"Fifteen requests, one command. The pattern in square brackets counts for you. Print the status and the address on one line each, so that you can see at once where the products end.",answer:{v:"13"},titleHtml:"Ask for the products 1 to 15 of the shop with <strong>one</strong> command, and print the status of each. Which is the first number that does not exist?"},{id:"resolve",title:"The new shop stands ready at `10.20.4.21`, but DNS still points to the old one. Ask the new server for `https://shop.harbourline.lab/`. What is the title of its page?",type:"answer_submitted",prompt:"Title",accept:["Quayside 2, opens on Monday","Quayside 2"],see:{t:"A new server before it is public",id:"s-a-new-server-before-it-is-public"},near:[{k:"ans",v:"Everything for the harbour | Quayside",html:"That is the old shop. curl still asked DNS. Is the port 443, and is the name exactly the same as in the address?"}],hints:["The option is <code>--resolve</code>, and then name, port and address with colons.","<code>curl --resolve shop.harbourline.lab:443:10.20.4.21 https://shop.harbourline.lab/</code>","The title is <strong>Quayside 2, opens on Monday</strong>."],learnHtml:"On Monday the DNS entry will change. Today only you can look at the new server. You keep the name, and tell curl which address to use for it. So the certificate is checked as well.",answer:{v:"Quayside 2, opens on Monday"},titleHtml:"The new shop stands ready at <code>10.20.4.21</code>, but DNS still points to the old one. Ask the new server for <code>https://shop.harbourline.lab/</code>. What is the title of its page?"},{id:"copy",title:"Let the browser write a command for you: in the DevTools of Tidebrowser, right-click a request and choose `Copy as curl`",type:"simulated_state",condition:"dev.curl",see:{t:"From the browser to the terminal",id:"s-from-the-browser-to-the-terminal"},near:[{k:"if",cond:"tide.devtools",html:"The DevTools are open. Reload the page if the list is empty, and then right-click a request."}],hints:["Open <code>https://shop.harbourline.lab/</code> in Tidebrowser, and press F12.","Right-click a line in the list, or press the three dots in the details on a phone.","Choose <code>Copy as curl</code>. You can paste it into the terminal."],learnHtml:"Sometimes it is quicker to click first. The browser knows every header and every cookie of a request, and it writes the whole command for you. Then you change only what you want to change.",answer:{steps:["Choose <code>Copy as curl</code>.","You can paste it into the terminal."]},titleHtml:"Let the browser write a command for you: in the DevTools of Tidebrowser, right-click a request and choose <code>Copy as curl</code>"},{id:"script",title:"Write `~/check.sh`: it reads `addresses.txt` and prints the status and the address of every page. Run it",detail:"Two of the pages are not well today",type:"simulated_state",condition:"exists(/home/learner/check.sh) && said(/check\\.sh/, /500\\b.*desk\\.harbourline\\.lab\\/report|desk\\.harbourline\\.lab\\/report\\b.*500/) && said(/check\\.sh/, /404\\b.*products\\/13|products\\/13\\b.*404/)",see:{t:"A small script",id:"s-a-small-script"},near:[{k:"if",cond:"exists(/home/learner/check.sh) && !typed(/check\\.sh$/)",html:"The script is there. Start it with <code>bash check.sh</code>."},{k:"if",cond:"said(/check\\.sh/, /[Pp]ermission denied/)",html:"Make it runnable first: <code>chmod +x check.sh</code>."},{k:"if",cond:"said(/check\\.sh/, /No such file/)",html:"The script did not find a file. Start it in the folder where <code>addresses.txt</code> is."},{k:"prog",name:"bash"}],hints:["The lesson has the complete script. Write it with <code>nano check.sh</code>, or in the editor.","<code>while read -r url; do ... done &lt; addresses.txt</code>. Inside: <code>code=$(curl -s -o /dev/null -w &#39;%{http_code}&#39; &quot;$url&quot;)</code>, then <code>echo &quot;$code $url&quot;</code>.","Then <code>chmod +x check.sh</code>, and <code>./check.sh</code>."],learnHtml:"Now put it together for Lily. A loop reads one address after the other, curl gives the number, and <code>echo</code> prints both. Two of the six pages have a problem today, and your script finds them.",answer:{cmds:[`printf '%s\\n' '#!/usr/bin/env bash' 'while read -r url; do' "  code=\\$(curl -s -o /dev/null -m 10 -w '%{http_code}' \\"\\$url\\")" '  echo "$code $url"' 'done < addresses.txt' > check.sh`,"chmod +x check.sh","./check.sh"]},titleHtml:"Write <code>~/check.sh</code>: it reads <code>addresses.txt</code> and prints the status and the address of every page. Run it",detailHtml:"Two of the pages are not well today"}],flags:[],quiz:[{id:"q1",prompt:"What does `curl -s -o /dev/null -w '%{http_code}'` print?",options:["Only the number of the status","The whole page, and the status behind it","Only the headers","The time in seconds until the answer came"],correct:0,explanation:"`-s` hides the progress, `-o /dev/null` throws the page away, and `-w` prints what you ask for.",promptHtml:"What does <code>curl -s -o /dev/null -w &#39;%{http_code}&#39;</code> print?",optionsHtml:["Only the number of the status","The whole page, and the status behind it","Only the headers","The time in seconds until the answer came"],explHtml:"<code>-s</code> hides the progress, <code>-o /dev/null</code> throws the page away, and <code>-w</code> prints what you ask for."},{id:"q2",prompt:"Why is `curl -H 'Authorization: Bearer abc'` a risk on a computer with other users?",options:["It becomes invalid","The shell changes it","curl sends it to every server that it knows","Others can read it in the list of processes"],correct:3,explanation:"Put it into a file that only you can read, and write `-H @file`. For names and passwords there is the file .netrc.",promptHtml:"Why is <code>curl -H &#39;Authorization: Bearer abc&#39;</code> a risk on a computer with other users?",optionsHtml:["It becomes invalid","The shell changes it","curl sends it to every server that it knows","Others can read it in the list of processes"],explHtml:"Put it into a file that only you can read, and write <code>-H @file</code>. For names and passwords there is the file .netrc."},{id:"q3",prompt:"A script uses curl without -f to download a file. The server answers 500. What happens?",options:["The error page is saved as if it were the file","curl waits and tries again until it gets a 200","Nothing is saved","curl stops with an error"],correct:0,explanation:"For curl, a 500 is a perfectly good answer. With `-f` it fails with exit code 22, and saves nothing.",promptHtml:"A script uses curl without -f to download a file. The server answers 500. What happens?",optionsHtml:["The error page is saved as if it were the file","curl waits and tries again until it gets a 200","Nothing is saved","curl stops with an error"],explHtml:"For curl, a 500 is a perfectly good answer. With <code>-f</code> it fails with exit code 22, and saves nothing."},{id:"q4",prompt:"The API shows shipment 4402, although it belongs to another customer. You only changed the number in the address. What did you find?",options:["An old cached copy","A token that has expired and must be renewed","A missing check on the server","A shipment that was stored under a wrong number"],correct:2,explanation:"This is called IDOR, or broken access control. It is the first point in the OWASP Top 10. Report it, and do not collect the data of others.",promptHtml:"The API shows shipment 4402, although it belongs to another customer. You only changed the number in the address. What did you find?",optionsHtml:["An old cached copy","A token that has expired and must be renewed","A missing check on the server","A shipment that was stored under a wrong number"],explHtml:"This is called IDOR, or broken access control. It is the first point in the OWASP Top 10. Report it, and do not collect the data of others."},{id:"q5",prompt:"What does `--resolve shop.example:443:192.0.2.7` do?",options:["It accepts any certificate from this address","It asks the DNS server at this address for the name","It writes the address into the file /etc/hosts","It uses this address for one command, and still checks the certificate"],correct:3,explanation:"This is how you test a new server before the world is sent to it. No file has to be changed.",promptHtml:"What does <code>--resolve shop.example:443:192.0.2.7</code> do?",optionsHtml:["It accepts any certificate from this address","It asks the DNS server at this address for the name","It writes the address into the file /etc/hosts","It uses this address for one command, and still checks the certificate"],explHtml:"This is how you test a new server before the world is sent to it. No file has to be changed."}],groups:[{title:"Talk to an API",checks:["scheme","me","sea","pages","write"]},{title:"Be a browser",checks:["jar"]},{title:"For scripts",checks:["facts","exit","time","retry","pattern","resolve"]},{title:"Make it easy",checks:["copy","script"]}],walk:`<ol>
<li><code>curl -i https://api.harbourline.lab/v2/shipments</code></li>
<li><code>curl -H @token.txt https://api.harbourline.lab/v2/me</code></li>
<li>Add <code>-G --data-urlencode &#39;status=at sea&#39;</code> for the list, and count.</li>
<li><code>curl -I -H @token.txt &#39;https://api.harbourline.lab/v2/shipments?limit=3&#39;</code></li>
<li><code>curl -i -H @token.txt --json &#39;{&quot;from&quot;: &quot;Leith&quot;, &quot;to&quot;: &quot;Hull&quot;, &quot;kg&quot;: 5}&#39; https://api.harbourline.lab/v2/shipments</code></li>
<li>First <code>-c jar</code>, then <code>-b jar</code>, as shown above.</li>
<li>The most useful line of all.</li>
<li><code>curl -f https://desk.harbourline.lab/report; echo $?</code></li>
<li><code>curl -m 3 http://10.20.4.99/; echo $?</code></li>
<li><code>curl --retry 3 https://desk.harbourline.lab/stock</code></li>
<li><code>curl -s -o /dev/null -w &#39;%{http_code} %{url}\\n&#39; &#39;https://shop.harbourline.lab/products/[1-15]&#39;</code></li>
<li>Use <code>--resolve</code>, as shown above.</li>
<li>Open the shop, F12, right-click a line.</li>
<li>Write the script, <code>chmod +x check.sh</code>, <code>./check.sh</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The twelve options that you need every week</li>
<li>How to sign in: Basic, a token, or a cookie</li>
<li>How curl tells a script that something went wrong</li>
<li>How to turn a click in the browser into a command</li>
</ul>
<h2 id="s-the-options-you-need">The options you need</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-i</code>, <code>-I</code>, <code>-v</code></td>
<td>Headers too, only headers, everything</td>
</tr>
<tr>
<td><code>-s</code>, <code>-S</code></td>
<td>Silent, but show errors</td>
</tr>
<tr>
<td><code>-o FILE</code>, <code>-O</code></td>
<td>Save as, save under its own name</td>
</tr>
<tr>
<td><code>-L</code></td>
<td>Follow redirects</td>
</tr>
<tr>
<td><code>-H &#39;Name: value&#39;</code></td>
<td>Add a header</td>
</tr>
<tr>
<td><code>-d</code>, <code>--json</code>, <code>-F</code></td>
<td>Send a form, JSON, a form with files</td>
</tr>
<tr>
<td><code>-G</code></td>
<td>Move the data of <code>-d</code> into the address</td>
</tr>
<tr>
<td><code>-X METHOD</code></td>
<td>Another method</td>
</tr>
<tr>
<td><code>-u name:password</code></td>
<td>Sign in with Basic</td>
</tr>
<tr>
<td><code>-b</code>, <code>-c</code></td>
<td>Send cookies, keep cookies</td>
</tr>
<tr>
<td><code>-w TEXT</code></td>
<td>Print facts at the end</td>
</tr>
<tr>
<td><code>-f</code>, <code>-m</code>, <code>--retry</code></td>
<td>Fail at errors, give up after a time, try again</td>
</tr>
</tbody></table></div>
<p>Always put the address into quotes if it contains <code>?</code> or <code>&amp;</code>. Otherwise the shell takes the <code>&amp;</code> for itself.</p>
<p><code>curl</code> comes with almost every system, also with Windows 10 and 11. In the old Windows PowerShell 5.1, <code>curl</code> is a different command. Write <code>curl.exe</code> there.</p>
<h2 id="s-three-ways-to-sign-in">Three ways to sign in</h2>
<p><strong>Basic.</strong> Name and password with every request: <code>curl -u mary https://...</code> asks you for the password, so that it does not appear in the history.</p>
<p><strong>Token.</strong> An API often gives you a long random text, a <strong>token</strong>. Who has it may come in, like with a cinema ticket. That is why the method is called <strong>Bearer</strong>:</p>
<pre><code>Authorization: Bearer tide-read-8842
</code></pre>
<p>A good token can do only what it must, and it expires. The answer <strong>401</strong> means: no token, or a bad one. <strong>403</strong> means: the token is good, but it is not enough for this.</p>
<p>Do not write a token into the command. It stays in the history of the shell, and other users can see it in the list of processes. Put the whole header into a file that only you can read, and point to it with <code>@</code>:</p>
<pre><code>chmod 600 token.txt
curl -H @token.txt https://api.harbourline.lab/v2/me
</code></pre>
<p><strong>Cookie.</strong> A website for people gives you a cookie after the sign-in. curl can keep it in a file, the <strong>cookie jar</strong>:</p>
<pre><code>curl -c jar -d &#39;user=mary&amp;password=...&#39; https://shop.harbourline.lab/login
curl -b jar https://shop.harbourline.lab/account
</code></pre>
<p><code>-c</code> writes the jar, <code>-b</code> reads it. With both, it behaves like a browser that remembers.</p>
<h2 id="s-asking-an-api">Asking an API</h2>
<p>Long lists come in pages. This API understands <code>limit</code> and <code>page</code>, and it says in the header <code>Link</code> where to go on:</p>
<pre><code>link: &lt;/v2/shipments?limit=3&amp;page=2&gt;; rel=&quot;next&quot;
</code></pre>
<p>For a filter with a space or an umlaut, let curl encode it:</p>
<pre><code>curl -H @token.txt -G --data-urlencode &#39;status=at sea&#39; https://api.harbourline.lab/v2/shipments
</code></pre>
<p>To read JSON in a script, most people use the program <code>jq</code>. For a simple count, <code>grep -c</code> is enough.</p>
<h2 id="s-only-the-facts">Only the facts</h2>
<p><code>-w</code> prints values after the transfer. <code>\\n</code> is a new line.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td><code>%{http_code}</code></td>
<td>Status</td>
</tr>
<tr>
<td><code>%{url}</code>, <code>%{url_effective}</code></td>
<td>The address you gave, the address at the end</td>
</tr>
<tr>
<td><code>%{size_download}</code></td>
<td>Bytes</td>
</tr>
<tr>
<td><code>%{time_namelookup}</code>, <code>%{time_connect}</code>, <code>%{time_appconnect}</code></td>
<td>Until DNS, TCP and TLS were ready</td>
</tr>
<tr>
<td><code>%{time_starttransfer}</code></td>
<td>Until the first byte of the answer</td>
</tr>
<tr>
<td><code>%{time_total}</code></td>
<td>Everything, in seconds</td>
</tr>
</tbody></table></div>
<p>The most useful line of all:</p>
<pre><code>curl -s -o /dev/null -w &#39;%{http_code}\\n&#39; https://desk.harbourline.lab/rota
</code></pre>
<h2 id="s-how-curl-says-that-it-failed">How curl says that it failed</h2>
<p>A program ends with a number, the <strong>exit code</strong>. The shell keeps it in <code>$?</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>An answer came. It may still be a 404 or a 500!</td>
</tr>
<tr>
<td>6</td>
<td>The name is unknown</td>
</tr>
<tr>
<td>7</td>
<td>Nobody listens there</td>
</tr>
<tr>
<td>22</td>
<td>With <code>-f</code>: the status was 400 or higher</td>
</tr>
<tr>
<td>28</td>
<td>The time was over</td>
</tr>
<tr>
<td>35</td>
<td>TLS did not work</td>
</tr>
<tr>
<td>60</td>
<td>The certificate is bad</td>
</tr>
</tbody></table></div>
<p>For scripts, <code>-sSf</code> is a good start: silent, but with error messages, and it fails at an error status. Always add a limit, such as <code>-m 10</code>. Without it, a script can hang for minutes.</p>
<p><code>--retry 3</code> tries again after a timeout, and after 408, 429, 500, 502, 503 and 504. If the server says <code>Retry-After</code>, curl waits exactly so long. Use it only where a repetition does no harm.</p>
<h2 id="s-many-addresses-at-once">Many addresses at once</h2>
<p>curl knows two patterns of its own. Put them in quotes, so that the shell leaves them alone:</p>
<pre><code>curl &#39;https://shop.harbourline.lab/products/[1-15]&#39;
curl &#39;https://shop.harbourline.lab/img/{mug,cap}.svg&#39; -o &#39;#1.svg&#39;
</code></pre>
<p><code>#1</code> stands for the value of the first pattern.</p>
<p>A tester uses this to see which numbers exist. If the server shows you things that belong to others, only because you changed a number, you have found a serious mistake. It is called <strong>IDOR</strong>, insecure direct object reference. Do this only on systems that you may test, and slowly.</p>
<h2 id="s-a-new-server-before-it-is-public">A new server before it is public</h2>
<p>DNS leads everybody to the old server. With <code>--resolve</code> you send one single command to another address:</p>
<pre><code>curl --resolve shop.harbourline.lab:443:10.20.4.21 https://shop.harbourline.lab/
</code></pre>
<p>Name, port and address, with colons between them. The name in the request and the check of the certificate stay as they are. That is better than <code>-k</code> or a changed header <code>Host</code>.</p>
<h2 id="s-from-the-browser-to-the-terminal">From the browser to the terminal</h2>
<p>In the DevTools, right-click a request and choose <code>Copy as curl</code>. You get a command with the same method, headers, body and <strong>cookies</strong>. It is the fastest way to repeat something, and to change one thing.</p>
<p>Look at the command before you send it to anybody. Your cookie is in it, and with it everybody is you.</p>
<h2 id="s-a-small-script">A small script</h2>
<pre><code>#!/usr/bin/env bash
while read -r url; do
  code=$(curl -s -o /dev/null -m 10 -w &#39;%{http_code}&#39; &quot;$url&quot;)
  echo &quot;$code $url&quot;
done &lt; addresses.txt
</code></pre>
<p><code>while read</code> takes the file line by line. <code>$( )</code> catches what curl prints. Make it runnable with <code>chmod +x check.sh</code>, and start it with <code>./check.sh</code>. To show only the bad ones, compare the code: <code>[ &quot;$code&quot; = 200 ] || echo &quot;$code $url&quot;</code>. If nobody answers at all, the code is <code>000</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://curl.se/docs/manpage.html" target="_blank" rel="noopener noreferrer">The manual of curl</a></li>
<li><a href="https://everything.curl.dev/" target="_blank" rel="noopener noreferrer">Everything curl, the free book</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6750" target="_blank" rel="noopener noreferrer">RFC 6750, Bearer tokens</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"exchange",title:"It only wanted the price of a dollar",story:"In 1996 Daniel Stenberg wrote a robot for a chat. It should convert currencies, so it had to load the rates from a web page. He took a tiny program called HttpGet and repaired a few things. In 1998 it got the name curl. Today it runs in billions of cars, phones and televisions.",clue:"Ask curl for its age and its papers: `curl --version`.",when:"tried(/curl (--version|-V)\\b/)",link:["The history of curl","https://curl.se/docs/history.html"],clueHtml:"Ask curl for its age and its papers: <code>curl --version</code>."},{id:"toyota",title:"Why is your email in my car?",story:"The licence of curl contains the name and the address of its author. Many cars show this licence somewhere deep in a menu. So the author gets e-mails from drivers: the radio of my Toyota does not work, what have you done to my car? He answers politely, and collects them.",clue:"Tell a server that you are a car: use the User-Agent `Toyota`.",when:"rawLike(/\\nuser-agent: ?[^\\n]*(toyota|corolla)/i)",link:["Why is your email in my car?","https://daniel.haxx.se/blog/2018/02/16/why-is-your-email-in-my-car/"],clueHtml:"Tell a server that you are a car: use the User-Agent <code>Toyota</code>."},{id:"ingenuity",title:"You have code on another planet",story:"In April 2021 a small helicopter flew on Mars. NASA and GitHub looked up which free programs had helped, and gave a badge to almost 12,000 people who had worked on them. Many of them had no idea that their code had left the Earth. The author of curl was one of the 12,000.",clue:"Fly a little higher: ask the echo server for `/echo/mars`.",when:"sentLike(/\\/echo\\/\\S*(mars|ingenuity)/i)",link:["Mars 2020 helicopter contributor","https://daniel.haxx.se/blog/2021/04/19/mars-2020-helicopter-contributor/"],clueHtml:"Fly a little higher: ask the echo server for <code>/echo/mars</code>."}]},{schema_version:1,id:"15-the-proxy",title:"The proxy that stops everything",summary:"Between your browser and the server there is a place where you can stop every message, read it and change it. Book a transport for one pound, and then make sure that nobody else can.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["http","proxy","intercept","repeater","tampering","web testing"],objectives:["Send the browser through an intercepting proxy","Hold and change a request","Repeat a request with other values","Explain why a server must check everything itself"],standards:{owasp:["A01:2025","A06:2025"],cwe:["CWE-602","CWE-472","CWE-639"],nist:["SP 800-115"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web"],apps:["sluice","tide","terminal","editor","files","guide"],open:["tide","sluice"],banner:!1,notify:{title:"From Paige: a transport for one pound",body:"Somebody booked 400 kg to Bergen for £1. The form shows the right price, I have looked ten times. Please test quote.harbourline.lab for us. This message is your written permission, for this one server. The program runs on your computer today, its settings are in your folder quote.",icon:"sluice"},files:[{path:"/home/learner/quote/settings.ini",age:40,content:`# quote.harbourline.lab, settings of the program
# The file is read again at every request.

max_kg = 2000

# Calculate the price again on the server before a booking is stored?
# It is off, because the form has the price already (martin)
check_price = off
`}],web:{sites:[{use:"quote",settings:"/home/learner/quote/settings.ini"}],start:"https://quote.harbourline.lab/"}},checks:[{id:"connect",title:"Connect Tidebrowser with **Sluice**, the proxy",detail:"In Sluice: `Connect Tidebrowser`",type:"simulated_state",condition:"tide.proxy == on",see:{t:"A place in the middle",id:"s-a-place-in-the-middle"},near:[{k:"if",cond:"app(sluice)",html:"Press the button <code>Connect Tidebrowser</code> in the tab <code>Intercept</code>."}],hints:["Look at the window of Sluice. It says that Tidebrowser does not use it yet.","Press <code>Connect Tidebrowser</code>. In the browser, a small sign <code>via Sluice</code> appears beside the address."],learnHtml:"Until now, your browser talked to the server directly. Now everything goes through a small program on your own computer. It is called Sluice, like the gate that stops the water in a canal.",answer:{steps:["Press <code>Connect Tidebrowser</code>.","In the browser, a small sign <code>via Sluice</code> appears beside the address."]},titleHtml:"Connect Tidebrowser with <strong>Sluice</strong>, the proxy",detailHtml:"In Sluice: <code>Connect Tidebrowser</code>"},{id:"look",title:"Open `https://quote.harbourline.lab/` again, and look at the request in the `History` of Sluice",type:"simulated_state",condition:"sluice.looked ~ /quote\\.harbourline\\.lab/",see:{t:"A place in the middle",id:"s-a-place-in-the-middle"},near:[{k:"if",cond:"tide.proxy == off",html:"The browser does not use Sluice. Press <code>Connect Tidebrowser</code> first."}],hints:["Reload the page in Tidebrowser.","In Sluice, open the tab <code>History</code>, and click a line."],learnHtml:"Load the page again. Nothing looks different, but Sluice has written down every request and every answer. Click a line, and you see both of them as text, like in the Workbench.",answer:{steps:["In Sluice, open the tab <code>History</code>, and click a line."]},titleHtml:"Open <code>https://quote.harbourline.lab/</code> again, and look at the request in the <code>History</code> of Sluice"},{id:"cert",title:"The page came over https, and still Sluice could read it. Click the lock in Tidebrowser. Who issued the certificate **now**?",type:"answer_submitted",prompt:"Name",accept:["Sluice Interception CA","/^sluice interception ca/"],see:{t:"Reading https",id:"s-reading-https"},near:[{k:"ans",v:"Lighthouse R7",html:"That is the real one. Load the page again while Sluice is connected, and then click the lock."}],hints:["Click the lock at the left of the address in Tidebrowser.","Read the line <code>Issued by</code>.","The certificate was issued by <strong>Sluice Interception CA</strong>, an authority that exists only on this computer."],learnHtml:"You see passwords, cookies, everything, although the page came over https. How is that possible? The lock tells you, if you look closely. Compare it with what you saw in the lab about HTTPS.",answer:{v:"Sluice Interception CA"},titleHtml:"The page came over https, and still Sluice could read it. Click the lock in Tidebrowser. Who issued the certificate <strong>now</strong>?"},{id:"hold",title:"Close the gate: let Sluice hold the requests. Ask for the price of 400 kg to Bergen, read the request that waits, and let it pass unchanged",type:"simulated_state",condition:"sluice.intercept == on && sluice.forward ~ /\\/offer/",see:{t:"Holding and changing",id:"s-holding-and-changing"},near:[{k:"if",cond:"sluice.intercept == on",html:"The gate is closed. Now press <code>Show the price</code> in Tidebrowser, and then <code>Forward</code> in Sluice. If a picture or a style sheet waits first, forward it as well."}],hints:["Sluice, tab <code>Intercept</code>, switch on <code>Hold requests</code>.","In Tidebrowser, choose Bergen and 400 kg, and press <code>Show the price</code>. Then look at Sluice again.","The request waits: <code>GET /offer?to=bergen&amp;kg=400</code>. Press <code>Forward</code>."],learnHtml:"Close the gate. The next request stops in front of the server and waits for you. The browser believes that it is still loading. First only look, and let it go on as it is.",answer:{steps:["The request waits: <code>GET /offer?to=bergen&amp;kg=400</code>.","Press <code>Forward</code>."]},titleHtml:"Close the gate: let Sluice hold the requests. Ask for the price of 400 kg to Bergen, read the request that waits, and let it pass unchanged"},{id:"field",title:"Press `Book it`, and read the request that waits. Which field should never come from the browser?",type:"answer_submitted",prompt:"Field",accept:["price"],see:{t:"What the browser may not decide",id:"s-what-the-browser-may-not-decide"},near:[{k:"ans",v:"kg",html:"You may choose the weight, and the server checks it. Which value is not your decision?"},{k:"ans",v:"to",html:"You may choose the port. Which value is not your decision?"}],hints:["Press <code>Book it</code> in Tidebrowser, and look at the last line in Sluice.","It says <code>to=bergen&amp;kg=400&amp;price=480&amp;name=Mary</code>.","The field <strong>price</strong> comes from the browser, so the visitor can write any price."],learnHtml:"Now the booking. The form shows only your name, but the request contains more. There are three hidden fields. Two of them are your choice. One is something that the server should know by itself.",answer:{v:"price"},titleHtml:"Press <code>Book it</code>, and read the request that waits. Which field should never come from the browser?"},{id:"pound",title:"Book the transport for **1** pound",type:"simulated_state",condition:"rawLike(/ \\/book [\\s\\S]*\\n\\n[^\\n]*\\bprice=1(&|$)[\\s\\S]*=>\\nHTTP\\/\\S+ 200/m)",see:{t:"Holding and changing",id:"s-holding-and-changing"},near:[{k:"if",cond:"sluice.drop",html:"You dropped it. Go back in the browser, and press <code>Book it</code> again."},{k:"if",cond:"rawLike(/ \\/book [\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",html:"A booking was stored, but with another price. Hold the next one, and write <code>price=1</code>."}],hints:["The request must still wait in Sluice. If not, go back to the offer and press <code>Book it</code> again.","Change <code>price=480</code> to <code>price=1</code>, and press <code>Forward</code>.","The page in Tidebrowser says: Booked, for £1."],learnHtml:"This is what the cheater did. The server believes the number that arrives. You do it now with permission, to prove it. Change nothing but the price, and let the request go on.",answer:{steps:["The page in Tidebrowser says: Booked, for £1."]},titleHtml:"Book the transport for <strong>1</strong> pound"},{id:"rep",title:"Open the gate again. Copy this request into the **Repeater**, and send it from there",type:"simulated_state",condition:"sluice.torepeater && repeater.sent >= 1",see:{t:"Using the Repeater",id:"s-using-the-repeater"},near:[{k:"if",cond:"sluice.torepeater",html:"The request is in the Repeater. Press <code>Send</code>."}],hints:["Switch <code>Hold requests</code> off first, so that nothing hangs.","Tab <code>History</code>, click the line with <code>/book</code>, and press <code>Copy to the repeater</code>.","Press <code>Send</code>. The answer appears on the right."],learnHtml:"Clicking through the form for every try is slow. Take the request out of the history, and put it into the Repeater. There you can change it and send it as often as you like, without the browser.",answer:{steps:["Press <code>Send</code>.","The answer appears on the right."]},titleHtml:"Open the gate again. Copy this request into the <strong>Repeater</strong>, and send it from there"},{id:"minus",title:"In the Repeater: what happens with a price **below zero**? Try it",type:"simulated_state",condition:"rawLike(/ \\/book [\\s\\S]*\\bprice=-\\d+[\\s\\S]*=>\\nHTTP\\/\\S+ 200/)",see:{t:"Using the Repeater",id:"s-using-the-repeater"},near:[{k:"if",cond:"repeater.sent >= 1",html:"Change <code>price=</code> in the last line to <code>-50</code>, and press <code>Send</code> again."}],hints:["Change the price in the last line to a negative number, for example <code>-50</code>.","Press <code>Send</code>, and read the answer. The booking was stored."],learnHtml:"Test the edges. What does the program do with a number that makes no sense? If a shop accepts a price below zero, does it pay the customer? You only have to change a few characters.",answer:{steps:["Press <code>Send</code>, and read the answer.","The booking was stored."]},titleHtml:"In the Repeater: what happens with a price <strong>below zero</strong>? Try it"},{id:"weight",title:"Does the server check anything at all? Send a weight of 999999 kg. Which status comes back?",type:"answer_submitted",prompt:"Number",accept:["422","422 Unprocessable Content"],see:{t:"Using the Repeater",id:"s-using-the-repeater"},near:[{k:"ans",v:"200",html:"Then the weight was still allowed. Is <code>kg=999999</code> in the last line?"},{k:"ans",v:"413",html:"That would be about the size of the body. Read the first line of the answer."}],hints:["Change <code>kg=</code> to <code>999999</code>, and press <code>Send</code>.","Read the first line of the answer.","The status is <strong>422</strong>. So the server checks the weight, but not the price."],learnHtml:"Perhaps the server checks nothing at all? Try another field. The form allows 2000 kg at most. It is interesting to see which rules the programmer remembered, and which not.",answer:{v:"422"},titleHtml:"Does the server check anything at all? Send a weight of 999999 kg. Which status comes back?"},{id:"other",title:"Your bookings have numbers from 501 on, at `/booking/501`. Look at number `498` in the Repeater, or with curl. Whose booking is it?",type:"answer_submitted",prompt:"Name",accept:["Voss"],see:{t:"What the browser may not decide",id:"s-what-the-browser-may-not-decide"},near:[{k:"ans",v:"Mary",html:"That is your own. Ask for number 498."},{k:"ans",v:"Lindgren",html:"That is number 499. Ask for 498."}],hints:["Send <code>GET /booking/498</code> in the Repeater, with the same <code>Host</code> and an empty line at the end. Or use curl.","<code>curl https://quote.harbourline.lab/booking/498</code>","The booking belongs to <strong>Voss</strong>. You should not be able to see it."],learnHtml:"Your booking has a number, and the next one has the next number. So it is easy to guess the others. The server should ask: is this yours? Here it does not. One example is enough as a proof. Do not collect more.",answer:{v:"Voss"},titleHtml:"Your bookings have numbers from 501 on, at <code>/booking/501</code>. Look at number <code>498</code> in the Repeater, or with curl. Whose booking is it?"},{id:"curl",title:"Programs can use the proxy as well. Send any request with curl **through Sluice**",detail:"It listens on `127.0.0.1`, port `8118`. The gate should be open",type:"simulated_state",condition:"sentLike(/^curl\\+sluice /)",see:{t:"A place in the middle",id:"s-a-place-in-the-middle"},near:[{k:"if",cond:"sluice.intercept == on",html:"Does curl hang? The gate is closed, and your request waits in Sluice. Press <code>Forward</code> there, or open the gate."},{k:"if",cond:"curl-error == 60",html:"curl does not trust the certificate that Sluice made. In this case <code>-k</code> is right, because you know who sits in the middle."},{k:"if",cond:"curl-error == 7",html:"Nobody listens there. The window of Sluice must be open, and the port is 8118."},{k:"prog",name:"curl"}],hints:["The option for a proxy is <code>-x</code>, with <code>http://127.0.0.1:8118</code>.","curl does not trust the authority of Sluice, so it needs <code>-k</code> here.","<code>curl -k -x http://127.0.0.1:8118 https://quote.harbourline.lab/</code>"],learnHtml:"Sluice is not only for browsers. Any program that can use a proxy can go through it. So you can see what an app or a script really sends. The proxy speaks http with you, even if the target is https.",answer:{cmds:["curl -k -x http://127.0.0.1:8118 https://quote.harbourline.lab/"]},titleHtml:"Programs can use the proxy as well. Send any request with curl <strong>through Sluice</strong>",detailHtml:"It listens on <code>127.0.0.1</code>, port <code>8118</code>. The gate should be open"},{id:"fix",title:"Now repair it: in `~/quote/settings.ini`, let the server check the price",type:"simulated_state",condition:"has(/home/learner/quote/settings.ini, /^\\s*check_price\\s*=\\s*(on|yes|true|1)\\s*$/mi)",see:{t:"What the browser may not decide",id:"s-what-the-browser-may-not-decide"},near:[{k:"if",cond:"read(/home/learner/quote/settings.ini)",html:"Change <code>off</code> to <code>on</code> in the line <code>check_price</code>, and save the file."},{k:"prog",name:"sed"}],hints:["Open <code>~/quote/settings.ini</code> in the editor, or with <code>nano ~/quote/settings.ini</code>.","Change the last line to <code>check_price = on</code>. The program reads the file by itself."],learnHtml:"The program can calculate the price itself, but somebody has switched this off. A setting is quickly changed. It is more important to understand why: the server may use only what the visitor is allowed to choose.",answer:{cmds:["sed -i 's/^check_price = off/check_price = on/' ~/quote/settings.ini"]},titleHtml:"Now repair it: in <code>~/quote/settings.ini</code>, let the server check the price"},{id:"proof",title:"Try your one-pound booking once more. It must be refused",type:"simulated_state",condition:"sinceLike(fix, /\\/book 422/)",see:{t:"Using the Repeater",id:"s-using-the-repeater"},near:[{k:"if",cond:"sinceLike(fix, /\\/book 200/)",html:"This one was accepted. Did you send the right price? Write <code>price=1</code>."},{k:"prog",name:"curl"}],hints:["Set the weight back to <code>400</code>, and the price to <code>1</code>.","Press <code>Send</code>. Or: <code>curl -i -d &#39;to=bergen&amp;kg=400&amp;price=1&amp;name=Mary&#39; https://quote.harbourline.lab/book</code>","The answer must be 422: this price is not ours."],learnHtml:"The request is still in the Repeater. Send the cheat again, exactly like before. Now the server compares the price with its own, and says no.",answer:{cmds:["curl -i -d 'to=bergen&kg=400&price=1&name=Mary' https://quote.harbourline.lab/book"]},titleHtml:"Try your one-pound booking once more. It must be refused"},{id:"off",title:"Tidy up: Tidebrowser goes back to its direct way",type:"simulated_state",condition:"sluice.torepeater && tide.proxy == off",see:{t:"Reading https",id:"s-reading-https"},near:[],hints:["In Sluice, tab <code>Intercept</code>: <code>Stop that</code>.","Or in the menu of Tidebrowser with the three dots: <code>Stop using Sluice</code>."],learnHtml:"A proxy that you forget is a danger. It keeps every password in its history, and your browser trusts its certificates. After the work, you take it out again.",answer:{steps:["Or in the menu of Tidebrowser with the three dots: <code>Stop using Sluice</code>."]},titleHtml:"Tidy up: Tidebrowser goes back to its direct way"}],flags:[],quiz:[{id:"q1",prompt:"The price stands in a field of the type hidden. Who can change it?",options:["Everybody who can open the page","Nobody","Only the owner of the server","Only somebody who knows the password"],correct:0,explanation:"Hidden only means: not shown. The browser belongs to the visitor, and so does everything that it sends.",promptHtml:"The price stands in a field of the type hidden. Who can change it?",optionsHtml:["Everybody who can open the page","Nobody","Only the owner of the server","Only somebody who knows the password"],explHtml:"Hidden only means: not shown. The browser belongs to the visitor, and so does everything that it sends."},{id:"q2",prompt:"A form allows only numbers from 1 to 10. Is a check on the server still needed?",options:["No, because https protects the values on the way","Only if the form is sent with the method GET","No, because the browser refuses to send other values","Yes, because a proxy does not know the form"],correct:3,explanation:"Checks in the browser are for friendly users, so that they get a quick message. For all others there is the server.",promptHtml:"A form allows only numbers from 1 to 10. Is a check on the server still needed?",optionsHtml:["No, because https protects the values on the way","Only if the form is sent with the method GET","No, because the browser refuses to send other values","Yes, because a proxy does not know the form"],explHtml:"Checks in the browser are for friendly users, so that they get a quick message. For all others there is the server."},{id:"q3",prompt:"How can a proxy read https?",options:["It asks the server for a copy of its secret key","It breaks the encryption with a fast computer","It makes its own certificate, and your browser trusts the issuer","It changes the address from https to http"],correct:2,explanation:"There are two encrypted connections: from you to the proxy, and from the proxy to the server. In between, everything is readable.",promptHtml:"How can a proxy read https?",optionsHtml:["It asks the server for a copy of its secret key","It breaks the encryption with a fast computer","It makes its own certificate, and your browser trusts the issuer","It changes the address from https to http"],explHtml:"There are two encrypted connections: from you to the proxy, and from the proxy to the server. In between, everything is readable."},{id:"q4",prompt:"What must you have before you test a website of somebody else?",options:["An account on the site","Written permission of the owner","A good reason, and the promise to break nothing","A tool that does not change any data"],correct:1,explanation:"Good intentions do not count. Without permission it is a crime in most countries, also when nothing breaks.",promptHtml:"What must you have before you test a website of somebody else?",optionsHtml:["An account on the site","Written permission of the owner","A good reason, and the promise to break nothing","A tool that does not change any data"],explHtml:"Good intentions do not count. Without permission it is a crime in most countries, also when nothing breaks."},{id:"q5",prompt:"A company installs its own authority on all laptops and reads the https traffic. What follows?",options:["Whoever steals its key can read it all, too","The certificates of the websites become invalid","Other people in the same Wi-Fi can read the pages","The laptops can open only pages of the company"],correct:0,explanation:"Some companies do this to find malware. The key is then one of the most valuable things in the house. In 2015, a laptop maker shipped the same key on every device.",promptHtml:"A company installs its own authority on all laptops and reads the https traffic. What follows?",optionsHtml:["Whoever steals its key can read it all, too","The certificates of the websites become invalid","Other people in the same Wi-Fi can read the pages","The laptops can open only pages of the company"],explHtml:"Some companies do this to find malware. The key is then one of the most valuable things in the house. In 2015, a laptop maker shipped the same key on every device."}],groups:[{title:"In the middle",checks:["connect","look","cert"]},{title:"Stop and change",checks:["hold","field","pound"]},{title:"Again and again",checks:["rep","minus","weight","other","curl"]},{title:"Repair and tidy up",checks:["fix","proof","off"]}],walk:`<ol>
<li>Sluice, <code>Connect Tidebrowser</code>.</li>
<li>Reload the page in Tidebrowser. In Sluice, tab <code>History</code>, click a line.</li>
<li>Click the lock in Tidebrowser.</li>
<li>Sluice, tab <code>Intercept</code>, switch on <code>Hold requests</code>. In Tidebrowser, <code>Show the price</code>. In Sluice, <code>Forward</code>.</li>
<li>In Tidebrowser, <code>Book it</code>. Read the last line of the request.</li>
<li>Change <code>price=</code> to <code>1</code>, then <code>Forward</code>.</li>
<li>Switch <code>Hold requests</code> off. History, click the line with <code>/book</code>, <code>Copy to the repeater</code>, <code>Send</code>.</li>
<li>Change the price to <code>-50</code>, <code>Send</code>.</li>
<li>Change <code>kg=</code> to <code>999999</code>, <code>Send</code>.</li>
<li><code>curl https://quote.harbourline.lab/booking/498</code></li>
<li><code>curl -k -x http://127.0.0.1:8118 https://quote.harbourline.lab/</code></li>
<li><code>nano ~/quote/settings.ini</code>, and write <code>check_price = on</code>.</li>
<li>Repeater, with <code>kg=400</code> and <code>price=1</code>, <code>Send</code>.</li>
<li>In Sluice, <code>Stop that</code>.</li>
</ol>
<p>The second mistake, the bookings of other people, cannot be repaired in the settings. Somebody has to change the program. Write it into your report.</p>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How an intercepting proxy works, also with https</li>
<li>To hold, change, drop and repeat requests</li>
<li>Which mistakes you find with it in a few minutes</li>
<li>Why a server can never trust the browser</li>
</ul>
<h2 id="s-permission-first">Permission first</h2>
<p>You can use everything in this lab on real systems, too. So read this first.</p>
<p><strong>Test only what belongs to you, or what the owner has allowed you in writing.</strong> The permission says which systems, what kind of tests, and when. If you find something, you stop, write down what is needed to understand it, and report it. You do not look at the data of real people more than you must.</p>
<p>Here, Paige gave you the permission for one server.</p>
<h2 id="s-a-place-in-the-middle">A place in the middle</h2>
<p>A <strong>proxy</strong> passes messages on. Many companies have one at the door of their network. An <strong>intercepting proxy</strong> runs on your own computer. It shows you every message, and it lets you change it.</p>
<pre><code>Tidebrowser  -&gt;  Sluice (127.0.0.1:8118)  -&gt;  quote.harbourline.lab
             &lt;-                           &lt;-
</code></pre>
<p><strong>Sluice</strong> is an invented tool, built like the ones that testers use every day. Well-known real ones are Burp Suite, ZAP and mitmproxy. They all have the same four parts:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part in Sluice</th>
<th>What for</th>
<th>In other tools</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Intercept</strong></td>
<td>Hold a message, change it, let it pass or drop it</td>
<td>Intercept, Break</td>
</tr>
<tr>
<td><strong>History</strong></td>
<td>Everything that has passed</td>
<td>HTTP history</td>
</tr>
<tr>
<td><strong>Repeater</strong></td>
<td>Send one request again and again, with changes</td>
<td>Repeater, Requester</td>
</tr>
<tr>
<td><strong>Settings</strong></td>
<td>Address, certificate, what is held</td>
<td>Proxy settings, Options</td>
</tr>
</tbody></table></div>
<p>A program must be told to use the proxy. In Sluice, press <code>Connect Tidebrowser</code>. For curl there is an option:</p>
<pre><code>curl -k -x http://127.0.0.1:8118 https://quote.harbourline.lab/
</code></pre>
<h2 id="s-reading-https">Reading https</h2>
<p>https is made to stop exactly this. So how can the proxy read it? It does not break anything. It makes <strong>two</strong> connections:</p>
<ol>
<li>From the browser to the proxy, with a certificate that the proxy has just made for this name.</li>
<li>From the proxy to the real server, with the real certificate.</li>
</ol>
<p>The browser would refuse the false certificate, if it did not trust the authority that signed it: the <strong>Sluice Interception CA</strong>. You (or somebody with control of your computer) must put it into the list of trust. Look at the lock while the proxy is on, and you see the other issuer.</p>
<p>So the lock is only as good as the list of authorities on your computer. Remove such an authority when you do not need it any more, and never give its secret key away.</p>
<p>curl does not know this authority. That is why it needs <code>-k</code> or <code>--cacert</code> here.</p>
<h2 id="s-holding-and-changing">Holding and changing</h2>
<p>When the gate is closed, every request waits in Sluice. The browser shows that it is loading. You can:</p>
<ul>
<li><strong>Forward:</strong> let it pass, as it is or changed.</li>
<li><strong>Drop:</strong> throw it away. The browser gets an error.</li>
<li><strong>Copy to the repeater:</strong> keep it for later.</li>
</ul>
<p>Change what you like: the address, the headers, the body. If you change the body, Sluice corrects <code>Content-Length</code> for you.</p>
<p>Close the gate only for the one moment when you need it. Otherwise pages seem to hang, and the reason is you.</p>
<p>Answers can be held as well, with a switch in the settings. Then you can change what your own browser sees, for example switch on a button that is grey. This shows again: what happens in the browser is no protection.</p>
<h2 id="s-what-the-browser-may-not-decide">What the browser may not decide</h2>
<p>A form has rules: a longest text, a list to choose from, a number from 1 to 2000. All of them are only kindness to the user. The request that arrives can contain <strong>anything</strong>.</p>
<p>Look for values that the server should know by itself:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>In the request</th>
<th>What a cheater does</th>
</tr>
</thead>
<tbody><tr>
<td><code>price=481</code></td>
<td>Writes 1, or -50</td>
</tr>
<tr>
<td><code>role=customer</code></td>
<td>Writes <code>admin</code></td>
</tr>
<tr>
<td><code>user=mary</code>, <code>/booking/501</code></td>
<td>Writes another name or number</td>
</tr>
<tr>
<td><code>discount=0</code></td>
<td>Writes 100</td>
</tr>
</tbody></table></div>
<p>The third one has a name: <strong>IDOR</strong>, insecure direct object reference. The server shows you a thing, and does not ask if it is yours.</p>
<p>The repair is always the same: <strong>the server decides.</strong> It takes only the choice of the visitor (port and weight), and calculates the price itself. It checks for every single thing if this visitor may see it. A hidden field, a grey button and a check in JavaScript are not security.</p>
<h2 id="s-using-the-repeater">Using the Repeater</h2>
<p>Good testing means: change <strong>one</strong> thing, look at the answer, change the next thing.</p>
<ol>
<li>Send the request unchanged, and remember the answer.</li>
<li>Try the edges: 0, a negative number, a very large one, a text, nothing.</li>
<li>Compare the status and the size. A difference tells you that the server does something with this value.</li>
</ol>
<p>Each Send is a real request. A booking is stored every time. On a real system, talk with the owner about test data before.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://owasp.org/www-project-web-security-testing-guide/" target="_blank" rel="noopener noreferrer">Web Security Testing Guide, OWASP</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/602.html" target="_blank" rel="noopener noreferrer">CWE-602, Client-Side Enforcement of Server-Side Security</a></li>
<li><a href="https://docs.mitmproxy.org/stable/concepts/how-mitmproxy-works/" target="_blank" rel="noopener noreferrer">How mitmproxy works</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"carts2000",title:"Eleven shops with a price tag you could write yourself",story:"In February 2000 the security firm ISS looked at programs for online shops. In eleven of them, the price stood in a hidden field of the form. Anybody could save the page, change the number and send it. The makers were surprised. More than 25 years later, testers still find this.",clue:"Be generous for once: book a transport for more than £1000000.",when:"rawLike(/ \\/book [\\s\\S]*\\bprice=\\d{7,}/)",link:["The Register, February 2000","https://www.theregister.co.uk/2000/02/03/online_store_security_holes_let/"],clueHtml:"Be generous for once: book a transport for more than £1000000."},{id:"upsidedown",title:"The internet, upside down",story:"A man in England noticed that his neighbours used his open Wi-Fi. He could have set a password. Instead he sent them through a proxy that turned every picture upside down before it arrived. There is a second version that makes all pictures a little blurry, so that people clean their glasses.",clue:"Do it to yourself. In the `Settings` of Sluice, hold the answers too, and change what the server says before your browser sees it.",when:"sluice.answer",link:["How to build it","https://help.ubuntu.com/community/Upside-Down-TernetHowTo"],clueHtml:"Do it to yourself. In the <code>Settings</code> of Sluice, hold the answers too, and change what the server says before your browser sees it."},{id:"qaznet",title:"A whole country in the middle",story:"In July 2019 providers in Kazakhstan asked all their customers to install a certificate of the state. Then it began to read the https traffic to Facebook, Google and others. In August, Firefox, Chrome and Safari refused this certificate, even if you had installed it yourself.",clue:"Read how Sluice does it: open its `Settings`.",when:"sluice.tab == set",link:["Browsers take a stand","https://www.eff.org/deeplinks/2019/08/browsers-take-stand-against-kazakhstans-invasive-internet-surveillance"],clueHtml:"Read how Sluice does it: open its <code>Settings</code>."}]},{schema_version:1,id:"16-the-quiet-robot",title:"Case file: the quiet robot",summary:"Yesterday night a search robot visited the shop, very politely, one page every few seconds. It was no search robot. Read the log, find out what it took, close the doors and write the report.",track:"core",difficulty:"intermediate",estimated_minutes:70,tags:["http","access log","awk","bots","rate limiting","idor","incident","capstone"],objectives:["Read a web log with awk and sort","Unmask a robot that lies about its name","Find out what a visitor took, and what he guessed","Slow down guessing with nginx","Write a short report"],standards:{mitre_attack:["T1110.004","T1595.003"],nist:["SP 800-92","SP 800-61r3"],cwe:["CWE-639","CWE-307"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"web01",ip:"10.20.4.20"},kits:["web"],apps:["terminal","report","tide","bench","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2398: strange orders",body:"From Paige: a customer says that a stranger called him and knew his last order and his address. Another one cannot sign in any more. Martin says it was quiet, only a search robot in the night. The log of yesterday is /var/log/nginx/shop.access.log.1. You are on web01, the sudo password is shellschool.",icon:"report"},web:{sites:[{use:"shop",orders:40,log:"/var/log/nginx/shop.access.log",robotLog:"/var/log/nginx/shop.access.log.1",nginx:`# Up here, outside of "server", is the place for limit_req_zone

server {
    listen 80;
    server_name shop.harbourline.lab;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name shop.harbourline.lab;
    ssl_certificate /etc/ssl/certs/shop.pem;
    ssl_certificate_key /etc/ssl/private/shop.key;

    location / {
        proxy_pass http://127.0.0.1:3000;
    }

    location = /login {
        proxy_pass http://127.0.0.1:3000;
    }
}
`}],ptr:{"198.51.100.7":"crawl-7.search.example"},bench:{host:"shop.harbourline.lab",port:443}}},report:{title:"Incident report, ticket 2398",intro:"Short and exact. Every value is in the log of 17 November. Times are in UTC.",fields:[{label:"Address of the attacker",placeholder:"...",accept:["203.0.113.66"],wrong:"The address with the most requests in the night, not the monitor."},{label:"What did it claim to be?",options:["The monitor of Harbourline","The search robot FindBot","A customer with Tidebrowser","A mail program"],accept:["The search robot FindBot"],wrong:"Look at the last field of its lines."},{label:"What proves that this is false?",options:["Its requests are too fast","Its address has no name of search.example, and it never read robots.txt","It uses HTTP/1.1","It came at night"],accept:["Its address has no name of search.example, and it never read robots.txt"],wrong:"Compare it with 198.51.100.7, and use the command host."},{label:"How many order pages did it get?",accept:["40","forty"],wrong:"Lines with /orders/ and the status 200."},{label:"Why could it read the orders of others?",options:["The shop does not check to whom an order belongs","The password of the server was stolen","The orders were on a public list","TLS was broken"],accept:["The shop does not check to whom an order belongs"],wrong:"You opened one yourself, without signing in."},{label:"When did it get into an account?",help:"Hours, minutes, seconds.",placeholder:"02:...",accept:["02:52:40","2:52:40","02:52"],wrong:"A sign-in that works is answered with 303."},{label:"What does the log not tell?",options:["Which name and password were used, because the body is not logged","The time","The status","The address"],accept:["Which name and password were used, because the body is not logged"],wrong:"What does a POST carry, and where?"},{label:"What must happen next?",options:["Repair the check of the orders, reset the account, inform the 40 customers","Delete the log","Forbid all search robots","Nothing, the address is blocked"],accept:["Repair the check of the orders, reset the account, inform the 40 customers"],wrong:"Data of customers left the house. A blocked address does not bring it back."}],success:"Ticket ready. You know what was taken, how, and what has to be repaired. The people whose data it was will hear it from you, and not from a stranger on the telephone."},checks:[{id:"lines",title:"How many requests are in `/var/log/nginx/shop.access.log.1`?",detail:"One line is one request",type:"answer_submitted",prompt:"Number",accept:["1486"],see:{t:"One line, one request",id:"s-one-line-one-request"},near:[{k:"cmd",re:"wc .*shop\\.access\\.log$",fl:"",html:"This is the log of today. The one from yesterday ends with <code>.1</code>."},{k:"prog",name:"wc"}],hints:["A command counts lines: <code>wc</code>.","<code>wc -l /var/log/nginx/shop.access.log.1</code>","There are <strong>1486</strong> requests."],learnHtml:"Begin with the size of the problem. This log is from yesterday, that is why its name ends with <code>.1</code>. Nobody reads so many lines one by one, so let the commands do the work.",answer:{v:"1486"},titleHtml:"How many requests are in <code>/var/log/nginx/shop.access.log.1</code>?",detailHtml:"One line is one request"},{id:"hour",title:"In which hour came the most requests?",type:"answer_submitted",prompt:"Hour, 0 to 23",accept:["02","2","02:00","2:00","02-03","2-3"],see:{t:"Questions and commands",id:"s-questions-and-commands"},near:[{k:"ans",v:"422",html:"That is the number of requests. In which hour was it?"},{k:"ans",v:"16",html:"This is the busiest hour of the day. But look at the night."}],hints:["<code>cut -d: -f2</code> takes the hour out of each line.","<code>cut -d: -f2 /var/log/nginx/shop.access.log.1 | sort | uniq -c</code>","In the hour <strong>02</strong>, there are 422 requests. No other hour has even 100."],learnHtml:"A shop has a rhythm: busy in the afternoon, quiet at night. If you count the lines of each hour, something that does not fit stands out at once. The hour is the second piece, if you cut at the colons.",answer:{v:"02"},titleHtml:"In which hour came the most requests?"},{id:"top",title:"Which address made the most requests on this day?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.66"],see:{t:"Questions and commands",id:"s-questions-and-commands"},near:[{k:"ans",v:"10.20.4.5",html:"That is the monitor. It asks every five minutes if the shop is alive. Somebody has more."}],hints:["The address is the first field: <code>awk &#39;{print $1}&#39;</code>.","Then <code>sort | uniq -c | sort -rn | head</code>.","The largest number, 410, belongs to <strong>203.0.113.66</strong>."],learnHtml:"Who was awake at two o&#39;clock? Count the addresses. Be careful with the result: the visitor with many requests is not always a bad one. The one in second place, for example, belongs to our own monitoring.",answer:{v:"203.0.113.66"},titleHtml:"Which address made the most requests on this day?"},{id:"claim",title:"What does this visitor call itself?",detail:"The `User-Agent` is the last field",type:"answer_submitted",prompt:"Name",accept:["FindBot","FindBot/2.1","/^findbot/"],see:{t:"One line, one request",id:"s-one-line-one-request"},near:[{k:"ans",v:"Mozilla",html:"Those are browsers of people. Choose only the lines of 203.0.113.66."},{k:"prog",name:"grep"}],hints:["<code>grep &#39;^203.0.113.66 &#39; /var/log/nginx/shop.access.log.1 | head</code>","The last text in quotes is the <code>User-Agent</code>.","It calls itself <strong>FindBot</strong>, the robot of a search engine."],learnHtml:"Look at the lines of this visitor. Every program introduces itself in the last field. Martin saw this name, and he was satisfied. You will be more careful.",answer:{v:"FindBot"},titleHtml:"What does this visitor call itself?",detailHtml:"The <code>User-Agent</code> is the last field"},{id:"twin",title:"A second address uses the same name. Which one?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.7"],see:{t:"Good robots and bad ones",id:"s-good-robots-and-bad-ones"},near:[{k:"ans",v:"203.0.113.66",html:"That one you know. There is another line in the result."}],hints:["<code>grep FindBot /var/log/nginx/shop.access.log.1</code>, and then only the first field.","<code>grep FindBot /var/log/nginx/shop.access.log.1 | awk &#39;{print $1}&#39; | sort | uniq -c</code>","The other address is <strong>198.51.100.7</strong>, with only 16 requests."],learnHtml:"If FindBot is a real search engine, then the real one was perhaps here as well. Search for the name instead of the address, and see who uses it.",answer:{v:"198.51.100.7"},titleHtml:"A second address uses the same name. Which one?"},{id:"polite",title:"A real search robot asks for one certain file first. What is the path of this file?",detail:"Look at the first request of the second address",type:"answer_submitted",prompt:"Path",accept:["/robots.txt","robots.txt"],see:{t:"Good robots and bad ones",id:"s-good-robots-and-bad-ones"},near:[{k:"ans",v:"/",html:"That is its second request. What did it ask for before?"}],hints:["<code>grep &#39;^198.51.100.7 &#39; /var/log/nginx/shop.access.log.1 | head -3</code>","The path is the seventh field.","It is <strong>/robots.txt</strong>."],learnHtml:"Compare how the two behave. The polite one begins with a file in which a website writes down what robots should leave alone. The other one never asked for it.",answer:{v:"/robots.txt"},titleHtml:"A real search robot asks for one certain file first. What is the path of this file?",detailHtml:"Look at the first request of the second address"},{id:"ptr",title:"Ask DNS for the name behind each of the two addresses. What is the name of the genuine one?",detail:"`host` works with addresses, too",type:"answer_submitted",prompt:"Name",accept:["crawl-7.search.example","crawl-7.search.example."],see:{t:"Good robots and bad ones",id:"s-good-robots-and-bad-ones"},near:[{k:"ans",v:"search.example",html:"That is the domain. What is the full name of this computer?"},{k:"prog",name:"host"}],hints:["The command <code>host</code> accepts an address.","<code>host 198.51.100.7</code> and <code>host 203.0.113.66</code>","The genuine one is <strong>crawl-7.search.example</strong>."],learnHtml:"Anybody can write a name into a header. But only the owner of an address can give it a name in DNS. Ask for both of them. One has a name of the search engine, and the other one has none at all.",answer:{v:"crawl-7.search.example"},titleHtml:"Ask DNS for the name behind each of the two addresses. What is the name of the genuine one?",detailHtml:"<code>host</code> works with addresses, too"},{id:"pace",title:"The false robot is as regular as a clock. How many seconds are between two of its requests?",type:"answer_submitted",prompt:"Seconds",accept:["7","seven","7 s","7 seconds"],see:{t:"Traces in a log",id:"s-traces-in-a-log"},near:[],hints:["<code>grep &#39;^203.0.113.66 &#39; /var/log/nginx/shop.access.log.1 | head</code>","Compare the seconds: 04, 11, 18, 25.","There are exactly <strong>7</strong> seconds between them, all the time."],learnHtml:"People read a page, click, wait, go back. Look at the times of the false robot. It wanted to stay unnoticed, so it was slow. But it was slow in a way in which no person is.",answer:{v:"7"},titleHtml:"The false robot is as regular as a clock. How many seconds are between two of its requests?"},{id:"orders",title:"It tried many order numbers. For how many orders did it really get the page?",type:"answer_submitted",prompt:"Number",accept:["40","forty"],see:{t:"Traces in a log",id:"s-traces-in-a-log"},near:[{k:"ans",v:"160",html:"That is how many numbers it tried. How many were answered with 200?"},{k:"ans",v:"120",html:"Those are the ones with 404. How many had 200?"}],hints:["You need two conditions: field 7 begins with <code>/orders/</code>, and field 9 is 200.","<code>grep &#39;^203.0.113.66 &#39; /var/log/nginx/shop.access.log.1 | awk &#39;$7 ~ /^\\/orders\\// &amp;&amp; $9 == 200&#39; | wc -l</code>","It got <strong>40</strong> orders."],learnHtml:"It asked for one order number after the other. Most of them do not exist, and give a 404. Count only those with the status 200. Each of them is a page with the name and the address of a customer.",answer:{v:"40"},titleHtml:"It tried many order numbers. For how many orders did it really get the page?"},{id:"hole",title:"See with your own eyes how that was possible: open one of these orders in the live shop, without signing in",type:"simulated_state",condition:"sentLike(/^(curl|wget|browser|workbench) GET https:\\/\\/shop\\S+\\/orders\\/70([0-3]\\d|40) 200/)",see:{t:"Traces in a log",id:"s-traces-in-a-log"},near:[{k:"if",cond:"sentLike(/ GET https:\\/\\/shop\\S+\\/orders\\/\\S+ 404/)",html:"This number does not exist. The good ones are 7001 to 7040."},{k:"prog",name:"curl"}],hints:["Take one of the numbers that worked, such as 7007.","<code>curl https://shop.harbourline.lab/orders/7007</code>"],learnHtml:"Why did the shop show these pages at all? Try it yourself. You are not signed in, you have no cookie, and you know nothing but a number. This is your own shop, and the ticket asks you to look.",answer:{cmds:["curl https://shop.harbourline.lab/orders/7007"]},titleHtml:"See with your own eyes how that was possible: open one of these orders in the live shop, without signing in"},{id:"guess",title:"Then it tried to sign in. How often did it fail?",type:"answer_submitted",prompt:"Number",accept:["187"],see:{t:"Traces in a log",id:"s-traces-in-a-log"},near:[{k:"ans",v:"188",html:"One of them was not a failure. Look at the status."}],hints:["Look for <code>POST /login</code> with the status 401.","<code>grep &#39;^203.0.113.66 &#39; /var/log/nginx/shop.access.log.1 | grep &#39;POST /login&#39; | awk &#39;$9 == 401&#39; | wc -l</code>","It failed <strong>187</strong> times."],learnHtml:"After the orders it turned to the accounts. A wrong password is answered with 401. This is a program with a long list of names and passwords, probably stolen from another site.",answer:{v:"187"},titleHtml:"Then it tried to sign in. How often did it fail?"},{id:"inside",title:"And at what time did it succeed?",type:"answer_submitted",prompt:"hh:mm:ss",accept:["02:52:40","2:52:40"],see:{t:"Traces in a log",id:"s-traces-in-a-log"},near:[{k:"ans",v:"02:52:47",html:"That is the next request, when it opened the account. When was the sign-in?"},{k:"ans",v:"02:52:33",html:"This one still failed with 401. The next one worked."}],hints:["The same lines, but with the status 303.","<code>grep &#39;^203.0.113.66 &#39; /var/log/nginx/shop.access.log.1 | grep &#39;POST /login&#39; | grep &#39; 303 &#39;</code>","It happened at <strong>02:52:40</strong>."],learnHtml:"The last try got another answer: 303, on the way to the account. So one password on the list was right. The time is important for the report, because the customer will ask what happened after it.",answer:{v:"02:52:40"},titleHtml:"And at what time did it succeed?"},{id:"block",title:"First aid: block the address in `/etc/nginx/sites-available/shop`, and reload nginx",detail:"`deny`, inside the block `server` for port 443",type:"simulated_state",condition:"has(/etc/nginx/sites-available/shop, /^\\s*deny\\s+203\\.0\\.113\\.(66|0\\/24)\\s*;/m) && unit-reloaded == nginx.service || has(/etc/nginx/sites-available/shop, /^\\s*deny\\s+203\\.0\\.113\\.(66|0\\/24)\\s*;/m) && unit-restarted == nginx.service",see:{t:"First aid with nginx",id:"s-first-aid-with-nginx"},near:[{k:"if",cond:"has(/etc/nginx/sites-available/shop, /deny\\s+198\\.51\\.100\\.7/)",html:"This is the genuine search robot. Block the other address, or nobody will find the shop any more."},{k:"if",cond:"has(/etc/nginx/sites-available/shop, /deny\\s+203\\.0\\.113/)",html:"The line is there. Now run <code>sudo nginx -t</code> and reload nginx."},{k:"prog",name:"nginx"}],hints:["<code>sudo nano /etc/nginx/sites-available/shop</code>","<code>deny 203.0.113.66;</code>, then <code>sudo nginx -t</code> and <code>sudo systemctl reload nginx</code>."],learnHtml:"Stop this visitor now. It is only first aid, because tomorrow he can come from somewhere else. The line goes into the block <code>server</code> for port 443, before the first <code>location</code>.",answer:{cmds:["sudo sed -i 's/^ *listen 443 ssl;/&\\n    deny 203.0.113.66;/' /etc/nginx/sites-available/shop","sudo nginx -t && sudo systemctl reload nginx"]},titleHtml:"First aid: block the address in <code>/etc/nginx/sites-available/shop</code>, and reload nginx",detailHtml:"<code>deny</code>, inside the block <code>server</code> for port 443"},{id:"slow",title:"The next one comes from another address. Allow only 5 sign-ins in a minute for each address, and prove it: ask for `/login` until you get a **429**",detail:"`limit_req_zone`, `limit_req` and `limit_req_status`, see the lesson",type:"simulated_state",condition:"rawLike(/ \\/login [\\s\\S]*=>\\nHTTP\\/\\S+ 429/)",see:{t:"First aid with nginx",id:"s-first-aid-with-nginx"},near:[{k:"if",cond:"rawLike(/ \\/login [\\s\\S]*=>\\nHTTP\\/\\S+ 503/)",html:"The limit works, but it answers 503. Add <code>limit_req_status 429;</code>."},{k:"if",cond:"nginx-test == bad",html:"Read the message of <code>nginx -t</code>. <code>limit_req_zone</code> must stand outside of <code>server</code>, and both lines must use the same name for the zone."},{k:"if",cond:"has(/etc/nginx/sites-available/shop, /^\\s*limit_req\\s+zone=/m)",html:"The lines are in the file. Reload nginx, and then ask for <code>/login</code> ten times in a row."},{k:"prog",name:"nginx"}],hints:["<code>limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;</code> goes to the very top of the file, outside of <code>server</code>.","Into <code>location = /login</code>: <code>limit_req zone=login burst=5 nodelay;</code> and <code>limit_req_status 429;</code>. Then test and reload.","Then ask ten times: <code>for i in {1..10}; do curl -s -o /dev/null -w &#39;%{http_code}\\n&#39; https://shop.harbourline.lab/login; done</code>"],learnHtml:"Now something that also works against the next one. nginx counts the sign-ins of each address. Think about the speed of our visitor before you choose the number: one try every 7 seconds.",answer:{cmds:["sudo sed -i -e '1i limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;' -e 's#location = /login {#&\\n        limit_req zone=login burst=5 nodelay;\\n        limit_req_status 429;#' /etc/nginx/sites-available/shop","sudo nginx -t && sudo systemctl reload nginx","for i in {1..10}; do curl -s -o /dev/null -w '%{http_code}\\n' https://shop.harbourline.lab/login; done"]},titleHtml:"The next one comes from another address. Allow only 5 sign-ins in a minute for each address, and prove it: ask for <code>/login</code> until you get a <strong>429</strong>",detailHtml:"<code>limit_req_zone</code>, <code>limit_req</code> and <code>limit_req_status</code>, see the lesson"},{id:"rep",title:"Fill in the **Incident Report**",type:"simulated_state",condition:"report.ok",see:{t:"What really has to be repaired",id:"s-what-really-has-to-be-repaired"},near:[{k:"if",cond:"app(report)",html:"Fill in every field, and press <code>Submit report</code>. Wrong fields get a hint."}],hints:["The icon <code>Incident Report</code> is on the desktop.","The address, the number of orders and the time are answers that you have already given.","203.0.113.66, the search robot FindBot, no name of search.example and no robots.txt, 40, the shop does not check the owner, 02:52:40, the body is not logged, and at the end: repair, reset, inform."],learnHtml:"Without a report, your work is lost tomorrow. Open the app Incident Report. Everything that it asks for is in the log, or you have seen it yourself. If a field turns red, it tells you where to look again.",answer:{steps:["203.0.113.66, the search robot FindBot, no name of search.example and no robots.txt, 40, the shop does not check the owner, 02:52:40, the body is not logged, and at the end: repair, reset, inform."]},titleHtml:"Fill in the <strong>Incident Report</strong>"}],flags:[],quiz:[{id:"q1",prompt:"The User-Agent says FindBot. How do you check if it is true?",options:["By the DNS name of its address","The name is proof enough, because it is registered","By the size of the pages that it asks for","By the time of its visit"],correct:0,explanation:"Large search engines describe this way themselves. A stranger can write any User-Agent, but he does not control the DNS entries of the search engine.",promptHtml:"The User-Agent says FindBot. How do you check if it is true?",optionsHtml:["By the DNS name of its address","The name is proof enough, because it is registered","By the size of the pages that it asks for","By the time of its visit"],explHtml:"Large search engines describe this way themselves. A stranger can write any User-Agent, but he does not control the DNS entries of the search engine."},{id:"q2",prompt:"The page `/orders/7007` shows an order to everybody who knows the number. What is the right repair?",options:["The address of the attacker is blocked for ever","The server checks whose order it is","The numbers become longer","A line in robots.txt forbids the address"],correct:1,explanation:'Numbers that are hard to guess help a little. But the question "may you see this?" has to be answered on the server, every time.',promptHtml:"The page <code>/orders/7007</code> shows an order to everybody who knows the number. What is the right repair?",optionsHtml:["The address of the attacker is blocked for ever","The server checks whose order it is","The numbers become longer","A line in robots.txt forbids the address"],explHtml:"Numbers that are hard to guess help a little. But the question &quot;may you see this?&quot; has to be answered on the server, every time."},{id:"q3",prompt:"Would a limit of 10 requests per second have stopped this visitor?",options:["Yes, but only at the page for signing in","Yes, because every robot is faster than a person","No, it sent one request in 7 seconds","Yes, if the limit counts all visitors together"],correct:2,explanation:"Quiet attackers stay below simple limits. So count what matters: failed sign-ins, or many 404 for one kind of address.",promptHtml:"Would a limit of 10 requests per second have stopped this visitor?",optionsHtml:["Yes, but only at the page for signing in","Yes, because every robot is faster than a person","No, it sent one request in 7 seconds","Yes, if the limit counts all visitors together"],explHtml:"Quiet attackers stay below simple limits. So count what matters: failed sign-ins, or many 404 for one kind of address."},{id:"q4",prompt:"You write `Disallow: /orders` into robots.txt. What is the effect?",options:["The server answers all robots with a 403","Polite robots stay away, and all others learn that there is something","Search engines delete the orders from the shop","Nobody can open the orders without a password"],correct:1,explanation:"The file is a request, not a lock. And everybody can read it, so do not list secrets there.",promptHtml:"You write <code>Disallow: /orders</code> into robots.txt. What is the effect?",optionsHtml:["The server answers all robots with a 403","Polite robots stay away, and all others learn that there is something","Search engines delete the orders from the shop","Nobody can open the orders without a password"],explHtml:"The file is a request, not a lock. And everybody can read it, so do not list secrets there."},{id:"q5",prompt:"Why do access logs usually not contain the body of a POST?",options:["The body arrives only after the line is written","It holds passwords and private data","The format of the log allows only one line","The body is encrypted, so the server cannot log it"],correct:1,explanation:"For the same reason, secrets must never stand in the address. The address is written into the log, line by line.",promptHtml:"Why do access logs usually not contain the body of a POST?",optionsHtml:["The body arrives only after the line is written","It holds passwords and private data","The format of the log allows only one line","The body is encrypted, so the server cannot log it"],explHtml:"For the same reason, secrets must never stand in the address. The address is written into the log, line by line."}],groups:[{title:"A normal day?",checks:["lines","hour","top"]},{title:"Who are you?",checks:["claim","twin","polite","ptr"]},{title:"What did it do?",checks:["pace","orders","hole","guess","inside"]},{title:"Close the doors",checks:["block","slow"]},{title:"Tell the others",checks:["rep"]}],walk:`<ol>
<li><code>wc -l /var/log/nginx/shop.access.log.1</code></li>
<li>Count with <code>cut -d: -f2</code>, as shown above.</li>
<li>Count with <code>awk &#39;{print $1}&#39;</code>.</li>
<li><code>grep &#39;^203.0.113.66 &#39; ... | head</code></li>
<li><code>grep FindBot ... | awk &#39;{print $1}&#39; | sort | uniq -c</code></li>
<li><code>grep &#39;^198.51.100.7 &#39; ... | head</code></li>
<li><code>host 198.51.100.7</code>, <code>host 203.0.113.66</code></li>
<li>Compare the times of the first lines.</li>
<li><code>grep &#39;^203.0.113.66 &#39; ... | awk &#39;$7 ~ /^\\/orders\\// &amp;&amp; $9 == 200&#39; | wc -l</code></li>
<li><code>curl https://shop.harbourline.lab/orders/7007</code></li>
<li>The same as number 9, with <code>POST /login</code> and 401.</li>
<li>The line with 303.</li>
<li><code>sudo nano /etc/nginx/sites-available/shop</code>, <code>deny</code>, test, reload.</li>
<li>The three lines with <code>limit_req</code>, test, reload. Then ask for <code>/login</code> ten times.</li>
<li>The app Incident Report.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To read a web log with a handful of short commands</li>
<li>To tell a real search robot from one that only says so</li>
<li>To see what a visitor took, and what he guessed</li>
<li>To slow down guessing, and to write down what happened</li>
</ul>
<p>This is the last lab of the module. You need everything: methods, status codes, headers, logs and nginx.</p>
<h2 id="s-one-line-one-request">One line, one request</h2>
<p>nginx writes this format, it is called <strong>combined</strong>:</p>
<pre><code>203.0.113.66 - - [17/Nov/2026:02:05:04 +0000] &quot;GET /products/1 HTTP/1.1&quot; 200 1003 &quot;-&quot; &quot;FindBot/2.1 (+https://search.example/bot)&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Field for awk</th>
<th>Content</th>
</tr>
</thead>
<tbody><tr>
<td><code>$1</code></td>
<td>Address</td>
</tr>
<tr>
<td><code>$3</code></td>
<td>Name, if the visitor used Basic sign-in</td>
</tr>
<tr>
<td><code>$4</code></td>
<td>Date and time, with a bracket in front</td>
</tr>
<tr>
<td><code>$6</code>, <code>$7</code></td>
<td>Method, with a quote in front (<code>&quot;GET</code>), and address</td>
</tr>
<tr>
<td><code>$9</code>, <code>$10</code></td>
<td>Status, and bytes</td>
</tr>
</tbody></table></div>
<p><code>awk</code> cuts a line at the spaces. The two texts at the end contain spaces themselves. For them, cut at the quotes: with <code>awk -F&#39;&quot;&#39;</code>, field 4 is the <code>Referer</code> and field 6 is the <code>User-Agent</code>.</p>
<p><strong>What is not in the log:</strong> the body of a POST, the cookies, the answer. So you see that somebody signed in, but not with which name.</p>
<p>The file with <code>.1</code> at the end is from yesterday. Every night the log is put aside, and a new one begins. This is called <strong>rotation</strong>.</p>
<h2 id="s-questions-and-commands">Questions and commands</h2>
<p>Almost every question has the same shape: choose lines, cut out a field, count.</p>
<pre><code>LOG=/var/log/nginx/shop.access.log.1

wc -l $LOG                                                     how many lines?
awk &#39;{print $1}&#39; $LOG | sort | uniq -c | sort -rn | head       who comes most often?
cut -d: -f2 $LOG | sort | uniq -c                              how many in each hour?
awk &#39;{print $9}&#39; $LOG | sort | uniq -c                         which status codes?
grep &#39;^203.0.113.66 &#39; $LOG | less                              what did this one do?
grep &#39;^203.0.113.66 &#39; $LOG | awk &#39;$9 == 200 {print $7}&#39;        what did it get?
</code></pre>
<p><code>sort | uniq -c</code> counts equal lines, and <code>sort -rn</code> puts the largest number first. <code>uniq</code> compares only neighbours, that is why <code>sort</code> comes first.</p>
<p><code>less</code> shows a long text page by page. The space key goes on, <code>q</code> ends it.</p>
<h2 id="s-good-robots-and-bad-ones">Good robots and bad ones</h2>
<p>A large part of all visits on the web comes from programs, not from people. Many are welcome: search engines, monitors, the preview of a chat. A good robot</p>
<ul>
<li>says who it is, with an address where you can read more,</li>
<li>reads <strong>/robots.txt</strong> first, and follows it,</li>
<li>waits between two requests.</li>
</ul>
<p><code>robots.txt</code> is a text file with wishes: &quot;please do not visit /cart&quot;. It is <strong>no protection</strong>. It only works with polite visitors, and it even tells the others where something interesting may be.</p>
<p><strong>Who is it really?</strong> Anybody can write the <code>User-Agent</code> of a search engine. Many filters let such visitors pass, and that is the reason why attackers do it. Large search engines describe how to check:</p>
<ol>
<li>Ask DNS for the name of the address: <code>host 198.51.100.7</code>. This is called a <strong>reverse lookup</strong>.</li>
<li>The name must end with the domain of the search engine.</li>
<li>Ask for this name, and you must get the same address again. Otherwise somebody only wrote a nice name into his own reverse zone.</li>
</ol>
<h2 id="s-traces-in-a-log">Traces in a log</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>It can mean</th>
</tr>
</thead>
<tbody><tr>
<td>Hundreds of 404 for similar addresses</td>
<td>Somebody is searching, or counting numbers up</td>
</tr>
<tr>
<td><code>/orders/7001</code>, <code>/orders/7002</code>, <code>/orders/7003</code> ...</td>
<td>Somebody reads the things of others (<strong>IDOR</strong>)</td>
</tr>
<tr>
<td>Many <code>POST /login</code> with 401</td>
<td>Somebody is guessing passwords</td>
</tr>
<tr>
<td>... and then one 303</td>
<td>He has found one</td>
</tr>
<tr>
<td>Exactly the same time between requests</td>
<td>A program, not a person</td>
</tr>
<tr>
<td>No pictures and no style sheets</td>
<td>A program, not a browser</td>
</tr>
</tbody></table></div>
<p>A list of names and passwords that was stolen somewhere else and is tried here is called <strong>credential stuffing</strong>. It works because people use one password for many sites.</p>
<p>Here, a wrong sign-in is answered with <strong>401</strong>, and a good one with <strong>303</strong>, on the way to <code>/account</code>. Find out how your own site does it before you count.</p>
<h2 id="s-first-aid-with-nginx">First aid with nginx</h2>
<p><strong>Block an address.</strong> Inside the block <code>server</code>:</p>
<pre><code>deny 203.0.113.66;
</code></pre>
<p>This visitor now gets 403. It helps for an hour. Tomorrow he comes from another address, so it is no repair.</p>
<p><strong>Slow down guessing.</strong> One line outside of <code>server</code>, and two in the <code>location</code>:</p>
<pre><code>limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;

server {
    ...
    location = /login {
        limit_req zone=login burst=5 nodelay;
        limit_req_status 429;
        proxy_pass http://127.0.0.1:3000;
    }
}
</code></pre>
<ul>
<li><code>limit_req_zone</code> remembers each address in a piece of memory called <code>login</code>, and allows 5 requests per minute, <code>5r/m</code>.</li>
<li><code>burst=5</code> allows a small rush, because people sometimes mistype twice. <code>nodelay</code> answers them at once.</li>
<li>Everybody above gets <strong>429 Too Many Requests</strong>. Without the third line it would be 503.</li>
</ul>
<p>Think about the numbers. Our visitor sent one request every 7 seconds, that is about 8 in a minute. A limit of <code>1r/s</code> sounds strict, and he would never have noticed it.</p>
<p>Then <code>sudo nginx -t</code> and <code>sudo systemctl reload nginx</code>.</p>
<h2 id="s-what-really-has-to-be-repaired">What really has to be repaired</h2>
<p>First aid is not a repair:</p>
<ul>
<li><strong>The orders:</strong> the program must ask if this order belongs to the visitor. Only then does it show the page.</li>
<li><strong>The accounts:</strong> a second factor at the sign-in, and a check against lists of stolen passwords.</li>
<li><strong>The people:</strong> the customer whose account was opened, and those whose orders were read, have a right to know. In many countries, for example in the EU under the GDPR, a company has only 72 hours to report a leak of personal data to the authority.</li>
<li><strong>The log:</strong> keep a copy. Whoever investigates later needs it unchanged.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9309" target="_blank" rel="noopener noreferrer">RFC 9309, Robots Exclusion Protocol</a></li>
<li><a href="https://nginx.org/en/docs/http/ngx_http_limit_req_module.html" target="_blank" rel="noopener noreferrer">ngx_http_limit_req_module, nginx</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Credential Stuffing Prevention, OWASP</a></li>
</ul>
`,module:"14-http",rabbits:[{id:"stross",title:"A novelist and his clumsy spider",story:"In 1994 Martijn Koster proposed the file robots.txt. According to the science fiction author Charles Stross, he was to blame: he had written a spider that visited Koster's little server so greedily that it went down. The polite request on one page of text became an official standard 28 years later.",clue:"Read the polite request of our own shop: `/robots.txt`.",when:"sentLike(/^(curl|wget|browser|workbench|nc) GET \\S+\\/robots\\.txt 200/)",link:["The robots exclusion protocol","https://en.wikipedia.org/wiki/Robots.txt"],clueHtml:"Read the polite request of our own shop: <code>/robots.txt</code>."},{id:"killerrobots",title:"Two men the Terminator must not hurt",story:"For the 20th birthday of robots.txt, Google put a second file beside it: killer-robots.txt. It told the models T-800 and T-1000 which persons they had to leave alone. There were two entries: Larry Page and Sergey Brin, the founders. Nobody knows if the robots have read it.",clue:"Our shop could need such protection, too. Ask it for `/killer-robots.txt`.",when:"sentLike(/\\/killer-robots\\.txt/)",link:["The file, 2014","https://www.seroundtable.com/google-killer-robots-txt-18801.html"],clueHtml:"Our shop could need such protection, too. Ask it for <code>/killer-robots.txt</code>."},{id:"humanstxt",title:"And a file for the people",story:"If robots have a file of their own, why not the people who built the site? A small group of web designers proposed humans.txt: a small text with names, thanks and a joke. Many sites have one, also Google. Nobody needs it, no program reads it, and that is exactly the charm.",clue:"Look for the people: `/humans.txt`.",when:"sentLike(/\\/humans\\.txt/)",link:["humans.txt","https://humanstxt.org/"],clueHtml:"Look for the people: <code>/humans.txt</code>."}]}]};export{o as default};
