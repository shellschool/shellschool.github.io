import"./chunk.JYSITELL.js";var o={id:"16-html-js",number:16,title:"HTML, JavaScript and DevTools",tagline:"What the browser is doing, and how to watch it.",skills:["HTML","Forms and hidden fields","The DOM","CSS selectors","Reading JavaScript","Events","Promises and fetch","Breakpoints and stepping","Source maps","Client-side checks","Output encoding","Content Security Policy","Subresource integrity"],summary:"A page is text, and the browser turns it into something that you can click. You read and write HTML and JavaScript from zero, stop running scripts with a real debugger, find what a page does behind your back, and repair the place where the words of a stranger became a program.",qc:[18,18,18,13,9,9,5],labs:[{schema_version:1,id:"01-what-a-page-is-made-of",title:"What a page is made of",summary:"A web page is a text file. You read the one that every colleague opens in the morning, find what the author forgot in it, and write a page of your own with links, a picture, a style sheet and a script.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["html","elements","attributes","links","view-source","devtools"],objectives:["Read the skeleton of an HTML page","Tell elements attributes and text apart","Find comments and files that a page loads","Write a small page with a link a picture a style and a script"],standards:{owasp:["WSTG-INFO-05"],cwe:["CWE-615"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","editor","terminal","files","guide"],open:["tide"],banner:!1,notify:{title:"From Lily: the notice board",body:"You are new, so you get the notice board. It is one page, written by hand. Read it from the inside first. Then write your own page in the folder ~/site. It appears at https://dev.harbourline.lab/ as soon as you save.",icon:"tide"},web:{sites:["notice",{use:"mine",files:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My first page</title>
</head>
<body>
  <p>Nothing here yet.</p>
</body>
</html>
`,"ship.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" width="160" height="90"><rect width="160" height="90" fill="#e4f1f4"/><path d="M22 52h116l-14 18H36z" fill="#0b2f3a"/><path d="M46 38h20v14H46zM68 38h20v14H68z" fill="#c2412d"/><path d="M104 28h16v24h-16z" fill="#fff"/></svg>
`,"hello.css":`body { font-family: sans-serif; background: #f7f3ea; }
h1 { color: #0f4c5c; }
`,"hello.js":`const line = document.createElement('p');
line.id = 'from-script';
line.textContent = 'This line was written by a script.';
document.body.append(line);
`}}],start:"https://notice.harbourline.lab/"},page:{probes:[{name:"h1",url:"^https://dev\\.",expr:"document.querySelector('h1')?.textContent.trim().length > 2"},{name:"link",url:"^https://dev\\.",expr:"[...document.querySelectorAll('a[href]')].some((a) => /^https:\\/\\/notice\\.harbourline\\.lab\\/?/.test(a.getAttribute('href')) && a.textContent.trim().length > 0)"},{name:"img",url:"^https://dev\\.",expr:"[...document.querySelectorAll('img')].some((i) => /ship\\.svg/.test(i.dataset.simSrc ?? '') && i.naturalWidth > 0 && (i.getAttribute('alt') ?? '').trim().length > 2)"},{name:"entity",url:"^https://dev\\.",expr:"/<h1>/.test(document.body.innerText)"},{name:"style",url:"^https://dev\\.",expr:"!!document.querySelector('style[data-sim-css]') && getComputedStyle(document.body).backgroundColor === 'rgb(247, 243, 234)'"},{name:"script",url:"^https://dev\\.",expr:"!!document.getElementById('from-script')"}]}},checks:[{id:"source",title:"Open the source of the notice board: the menu of Tidebrowser (three dots), **View page source**",type:"simulated_state",condition:"tide.source ~ /notice/",see:{t:"Two ways to look inside",id:"s-two-ways-to-look-inside"},near:[{k:"if",cond:"tide.devtools",html:"DevTools are good too, but this task is about the text as it was sent. Use the menu with the three dots."}],hints:["The menu is the button with three dots, at the right end of the address bar.","Three dots, then <strong>View page source</strong>. A new tab with line numbers opens."],learnHtml:"The source is the text that the server has sent, letter by letter. Your browser built the notice board from it. Every page on the web can be read like this.",answer:{steps:["Three dots, then <strong>View page source</strong>.","A new tab with line numbers opens."]},titleHtml:"Open the source of the notice board: the menu of Tidebrowser (three dots), <strong>View page source</strong>"},{id:"title",title:"Which text stands between `<title>` and `</title>`?",detail:"You see it on the tab of the browser, but not in the page",type:"answer_submitted",prompt:"Text",accept:["Notices | Harbourline"],see:{t:"The skeleton of every page",id:"s-the-skeleton-of-every-page"},near:[{k:"ans",v:"Good morning, Quayside",html:"That is the large heading in the body. The title stands in the head, between <code>&lt;title&gt;</code> and <code>&lt;/title&gt;</code>."},{k:"ans",v:"Quayside notices",html:"That stands in the bar of the page. Look between <code>&lt;title&gt;</code> and <code>&lt;/title&gt;</code>."}],hints:["It is one of the first ten lines of the source.","<code>curl -s https://notice.harbourline.lab/ | grep title</code> finds it, too.","The title is <strong>Notices | Harbourline</strong>."],learnHtml:"The title stands in the head, so you do not find it in the page itself. The browser writes it on the tab. Search engines use it as the headline of a result.",answer:{v:"Notices | Harbourline"},titleHtml:"Which text stands between <code>&lt;title&gt;</code> and <code>&lt;/title&gt;</code>?",detailHtml:"You see it on the tab of the browser, but not in the page"},{id:"author",title:"The head also holds facts for machines, in `<meta>` elements. Who is the **author** of the page?",type:"answer_submitted",prompt:"Name",accept:["Lily Bright"],see:{t:"The skeleton of every page",id:"s-the-skeleton-of-every-page"},near:[{k:"ans",v:"author",html:"This is the name of the fact. Its value stands in the attribute <code>content</code>."},{k:"ans",v:"Martin Olson",html:"Martin is named in a comment. The author stands in a <code>meta</code> element."}],hints:["Look for <code>&lt;meta name=&quot;author&quot;</code> in the head.","The value stands in the attribute <code>content</code>.","The author is <strong>Lily Bright</strong>."],learnHtml:"A <code>&lt;meta&gt;</code> element holds a fact about the page: a name and a content. Here it is harmless. On real sites, the meta element <code>generator</code> often names the program and its version, and an attacker likes to know both.",answer:{v:"Lily Bright"},titleHtml:"The head also holds facts for machines, in <code>&lt;meta&gt;</code> elements. Who is the <strong>author</strong> of the page?"},{id:"comment",title:"Somebody left a **comment** in the source. Which address does it give away?",type:"answer_submitted",prompt:"Path",accept:["/old/staff.html","https://notice.harbourline.lab/old/staff.html"],see:{t:"Comments and forgotten files",id:"s-comments-and-forgotten-files"},near:[{k:"ans",v:"staff.html",html:"Almost. Give the whole path, with the folder and the slash at the beginning."}],hints:["Search the source for <code>&lt;!--</code>. It stands right after <code>&lt;body&gt;</code>.","Martin wants to delete something. The path begins with a slash.","The path is <strong>/old/staff.html</strong>."],learnHtml:"Notes between <code>&lt;!--</code> and <code>--&gt;</code> do not appear on the page, so authors believe that nobody reads them. Testers read them first.",answer:{v:"/old/staff.html"},titleHtml:"Somebody left a <strong>comment</strong> in the source. Which address does it give away?"},{id:"staff",title:"Open this address. Nothing links to it, and still everybody can read it. Which door code has Tyler?",type:"answer_submitted",prompt:"Code",accept:["7193"],see:{t:"Comments and forgotten files",id:"s-comments-and-forgotten-files"},near:[{k:"ans",v:"4471",html:"That is the code of Mary. Look at the line of Tyler."},{k:"ans",v:"2806",html:"That is the code of Martin. Look at the line of Tyler."}],hints:["Put the path behind the name of the site, in the address bar.","<code>https://notice.harbourline.lab/old/staff.html</code>. Then read the line of Tyler.","The door code of Tyler is <strong>7193</strong>."],learnHtml:"Taking away the link does not take away the page. Whoever knows the address, or guesses it, gets the file. Real lists of names and codes have been found exactly like this.",answer:{v:"7193"},titleHtml:"Open this address. Nothing links to it, and still everybody can read it. Which door code has Tyler?"},{id:"files",title:"Back on the notice board, open **DevTools** (F12), panel **Sources**. How many `.js` and `.css` files did this page load?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Styles and scripts",id:"s-styles-and-scripts"},near:[{k:"ans",v:"5",html:"The document and the picture do not count here. Only <code>.js</code> and <code>.css</code>."},{k:"ans",v:"4",html:"The document or the picture does not count here. Only <code>.js</code> and <code>.css</code>."},{k:"ans",v:"2",html:"There is one more. A style sheet can also lie at the root of the site."}],hints:["Load <code>https://notice.harbourline.lab/</code> and press F12. Choose the panel <strong>Sources</strong>.","Open the folders <code>css</code> and <code>js</code> as well, and count only the names that end in <code>.css</code> or <code>.js</code>.","<code>style.css</code>, <code>notice.css</code> and <code>ships.js</code>. That makes <strong>3</strong>."],learnHtml:"The document names other files, and the browser fetches them one by one. The Sources panel shows them all, sorted by server and folder. It is the map of a page.",answer:{v:"3"},titleHtml:"Back on the notice board, open <strong>DevTools</strong> (F12), panel <strong>Sources</strong>. How many <code>.js</code> and <code>.css</code> files did this page load?"},{id:"change",title:"Panel **Elements**: find the large heading and double-click its text. Write something of your own",type:"simulated_state",condition:"dev.edited == text",see:{t:"Two ways to look inside",id:"s-two-ways-to-look-inside"},near:[{k:"if",cond:"dev.edited",html:"You changed an attribute. This time double-click the text between <code>&lt;h1 ...&gt;</code> and <code>&lt;/h1&gt;</code>."},{k:"if",cond:"dev.panel == el",html:"You are in the right panel. Double-click the text itself, not the word h1."}],hints:["In Elements, open <code>main</code> with the small triangle. The heading is an <code>h1</code>.","The arrow at the left end of the DevTools selects an element by a click in the page.","Double-click the words <code>Good morning, Quayside</code> in the tree, type something else, and press Enter."],learnHtml:"Elements shows the page as a tree of boxes. You can change every text and every attribute, and the page follows at once. It is your own copy. Reload, and the old text is back.",answer:{steps:["Double-click the words <code>Good morning, Quayside</code> in the tree, type something else, and press Enter."]},titleHtml:"Panel <strong>Elements</strong>: find the large heading and double-click its text. Write something of your own"},{id:"heading",title:"Now your page. Open `~/site/index.html` in the editor and give it a heading `<h1>`. Look at it at `https://dev.harbourline.lab/`",type:"simulated_state",condition:"probe.h1 == true",see:{t:"The skeleton of every page",id:"s-the-skeleton-of-every-page"},near:[{k:"if",cond:"has(/home/learner/site/index.html, /<h1/)",html:"The heading is in the file. Now load <code>https://dev.harbourline.lab/</code>, or reload it."},{k:"if",cond:"tide.url ~ /dev\\.harbour/",html:"The page is there, but it has no <code>&lt;h1&gt;</code> yet. Did you save the file?"}],hints:["Open the editor, then the file <code>~/site/index.html</code>. The heading belongs into the body.","Write <code>&lt;h1&gt;My page&lt;/h1&gt;</code> on a new line under <code>&lt;body&gt;</code>, and save with Ctrl+S.","Then type <code>https://dev.harbourline.lab/</code> into the address bar of Tidebrowser. After every change: save, then reload."],learnHtml:"The server of <code>dev.harbourline.lab</code> sends the files of your folder <code>~/site</code>. What you save, it sends. That is how pages have been made since the beginning of the web.",answer:{cmds:["sed -i 's|<body>|<body>\\n  <h1>My page</h1>|' ~/site/index.html"]},titleHtml:"Now your page. Open <code>~/site/index.html</code> in the editor and give it a heading <code>&lt;h1&gt;</code>. Look at it at <code>https://dev.harbourline.lab/</code>"},{id:"link",title:"Add a **link** to the notice board, with a text that people can click",detail:"`https://notice.harbourline.lab/`",type:"simulated_state",condition:"probe.link == true",see:{t:"Links and pictures",id:"s-links-and-pictures"},near:[{k:"if",cond:"has(/home/learner/site/index.html, /notice\\.harbourline/)",html:"The address is in the file. Reload <code>https://dev.harbourline.lab/</code>. Does the link have <code>href</code>, <code>https://</code> and a text between the tags?"}],hints:["<code>&lt;a href=&quot;...&quot;&gt;...&lt;/a&gt;</code>. The address is the one of the notice board, with <code>https://</code>.","<code>&lt;p&gt;&lt;a href=&quot;https://notice.harbourline.lab/&quot;&gt;Notice board&lt;/a&gt;&lt;/p&gt;</code>, then save and reload."],learnHtml:"A link is an element <code>a</code>. The address stands in the attribute <code>href</code>, and the text between the tags is what people click. Without the text there is nothing to click.",answer:{cmds:[`sed -i 's|</body>|  <p><a href="https://notice.harbourline.lab/">Notice board</a></p>\\n</body>|' ~/site/index.html`]},titleHtml:"Add a <strong>link</strong> to the notice board, with a text that people can click",detailHtml:"<code>https://notice.harbourline.lab/</code>"},{id:"picture",title:"Add the **picture** `ship.svg` from the same folder. Describe it in words, in the attribute `alt`",type:"simulated_state",condition:"probe.img == true",see:{t:"Links and pictures",id:"s-links-and-pictures"},near:[{k:"if",cond:"has(/home/learner/site/index.html, /<img(?![^>]*alt=)/)",html:"The picture has no <code>alt</code>. Describe in a few words what one can see."},{k:"if",cond:"has(/home/learner/site/index.html, /<img/)",html:"The element is in the file. Reload the page. If you see no picture, compare the name of the file: <code>ship.svg</code>."}],hints:["Two attributes: <code>src</code> with the name of the file, and <code>alt</code> with a description.","<code>&lt;img src=&quot;ship.svg&quot; alt=&quot;A ship with containers&quot;&gt;</code>, then save and reload."],learnHtml:"A picture is a file of its own. The page only holds its address. <code>img</code> is a void element, so it has no end tag.",answer:{cmds:[`sed -i 's|</body>|  <img src="ship.svg" alt="A ship with containers">\\n</body>|' ~/site/index.html`]},titleHtml:"Add the <strong>picture</strong> <code>ship.svg</code> from the same folder. Describe it in words, in the attribute <code>alt</code>"},{id:"entity",title:"Write a sentence that shows the characters `<h1>` to the reader, as text",detail:"For example: I used the element <h1>",type:"simulated_state",condition:"probe.entity == true",see:{t:"Characters with a meaning",id:"s-characters-with-a-meaning"},near:[{k:"if",cond:"has(/home/learner/site/index.html, /&lt;h1/)",html:"The entity is in the file. Reload the page."}],hints:["<code>&lt;</code> is written <code>&amp;lt;</code>, and <code>&gt;</code> is written <code>&amp;gt;</code>.","<code>&lt;p&gt;I used the element &amp;lt;h1&amp;gt;.&lt;/p&gt;</code>, then save and reload."],learnHtml:"If you write <code>&lt;h1&gt;</code> into a sentence, the browser begins a heading there. You must say &quot;I mean the character&quot;. That is what entities are for.",answer:{cmds:["sed -i 's|</body>|  <p>I used the element \\&lt;h1\\&gt;.</p>\\n</body>|' ~/site/index.html"]},titleHtml:"Write a sentence that shows the characters <code>&lt;h1&gt;</code> to the reader, as text",detailHtml:"For example: I used the element <h1>"},{id:"style",title:"Connect the style sheet `hello.css` in the head of the page",type:"simulated_state",condition:"probe.style == true",see:{t:"Styles and scripts",id:"s-styles-and-scripts"},near:[{k:"if",cond:"has(/home/learner/site/index.html, /hello\\.css/)",html:"The name is in the file. Reload the page. Is <code>rel=&quot;stylesheet&quot;</code> there as well? Without it, the browser does not use the file."}],hints:["The element is <code>link</code>, with <code>rel=&quot;stylesheet&quot;</code> and <code>href</code>.","<code>&lt;link rel=&quot;stylesheet&quot; href=&quot;hello.css&quot;&gt;</code> below the title. Save, reload, and the background changes."],learnHtml:"The style sheet is ready. It only needs somebody who loads it. The line belongs into the head, so that the page never appears without its style.",answer:{cmds:[`sed -i 's|</head>|  <link rel="stylesheet" href="hello.css">\\n</head>|' ~/site/index.html`]},titleHtml:"Connect the style sheet <code>hello.css</code> in the head of the page"},{id:"script",title:"Connect the script `hello.js`, at the end of the body. It adds one more line to your page",type:"simulated_state",condition:"probe.script == true",see:{t:"Styles and scripts",id:"s-styles-and-scripts"},near:[{k:"if",cond:"has(/home/learner/site/index.html, /<script(?![^>]*src)/)",html:"The script has no <code>src</code>. The name of the file stands in this attribute."},{k:"if",cond:"has(/home/learner/site/index.html, /hello\\.js/)",html:"The name is in the file. Reload, and look into the Console if nothing happens. If the script stands in the head, there is no body yet when it runs."}],hints:["<code>&lt;script src=&quot;hello.js&quot;&gt;&lt;/script&gt;</code>. The end tag is needed.","Put it on the last line before <code>&lt;/body&gt;</code>. Save and reload."],learnHtml:"Now the third language. This script makes a new paragraph when it runs. You will understand each of its lines after lab 7.",answer:{cmds:[`sed -i 's|</body>|  <script src="hello.js"><\/script>\\n</body>|' ~/site/index.html`]},titleHtml:"Connect the script <code>hello.js</code>, at the end of the body. It adds one more line to your page"}],flags:[],quiz:[{id:"q1",prompt:'`<a href="/canteen.html">Canteen</a>`: what is `href`?',options:["An attribute","A tag","An element","A comment"],correct:0,explanation:"The element is `a`. It has the attribute `href` with the value `/canteen.html`, and the text Canteen between its two tags.",promptHtml:"<code>&lt;a href=&quot;/canteen.html&quot;&gt;Canteen&lt;/a&gt;</code>: what is <code>href</code>?",optionsHtml:["An attribute","A tag","An element","A comment"],explHtml:"The element is <code>a</code>. It has the attribute <code>href</code> with the value <code>/canteen.html</code>, and the text Canteen between its two tags."},{id:"q2",prompt:"You write `<!-- password: tide22 -->` into a page. Who can read it?",options:["Nobody, because the browser removes comments","Only people with an account on the web server","Only search engines, because they read the head","Everybody who can open the page"],correct:3,explanation:"A comment is not shown, but it is sent. View source, curl and the Elements panel all show it.",promptHtml:"You write <code>&lt;!-- password: tide22 --&gt;</code> into a page. Who can read it?",optionsHtml:["Nobody, because the browser removes comments","Only people with an account on the web server","Only search engines, because they read the head","Everybody who can open the page"],explHtml:"A comment is not shown, but it is sent. View source, curl and the Elements panel all show it."},{id:"q3",prompt:"You changed a heading in the Elements panel. When do other visitors see the new text?",options:["After the cache has expired","When you close DevTools","Never","As soon as they reload"],correct:2,explanation:"Elements shows the copy in your own browser. The file on the server is untouched, and your own reload brings the old text back.",promptHtml:"You changed a heading in the Elements panel. When do other visitors see the new text?",optionsHtml:["After the cache has expired","When you close DevTools","Never","As soon as they reload"],explHtml:"Elements shows the copy in your own browser. The file on the server is untouched, and your own reload brings the old text back."},{id:"q4",prompt:"How do you show the text `<b>` on a page?",options:["With `<b></b>`",'With `"<b>"` in quotes',"With `&lt;b&gt;`","With `<!-- b -->`"],correct:2,explanation:"`<` begins a tag, so it must be written as an entity. `&lt;` means less than, `&gt;` means greater than.",promptHtml:"How do you show the text <code>&lt;b&gt;</code> on a page?",optionsHtml:["With <code>&amp;lt;b&gt;&amp;lt;/b&gt;</code>","With <code>&quot;&amp;lt;b&gt;&quot;</code> in quotes","With <code>&amp;lt;b&amp;gt;</code>","With <code>&amp;lt;!-- b --&gt;</code>"],explHtml:"<code>&lt;</code> begins a tag, so it must be written as an entity. <code>&amp;lt;</code> means less than, <code>&amp;gt;</code> means greater than."},{id:"q5",prompt:"Which part of a page decides how it **behaves** when you click?",options:["The meta elements","The JavaScript","The HTML","The style sheet"],correct:1,explanation:"HTML is the content and its structure, CSS is the look, JavaScript is the behaviour.",promptHtml:"Which part of a page decides how it <strong>behaves</strong> when you click?",optionsHtml:["The meta elements","The JavaScript","The HTML","The style sheet"],explHtml:"HTML is the content and its structure, CSS is the look, JavaScript is the behaviour."}],groups:[{title:"Read a page from the inside",checks:["source","title","author","comment","staff","files"]},{title:"Change a page, and write one",checks:["change","heading","link","picture","entity","style","script"]}],walk:`<ol>
<li>In Tidebrowser open the menu with the three dots and choose View page source.</li>
<li>Read line 7 of the source: the title.</li>
<li>Read the line <code>&lt;meta name=&quot;author&quot; ...&gt;</code>.</li>
<li>Look for <code>&lt;!--</code> below <code>&lt;body&gt;</code>. It names a path.</li>
<li>Type <code>https://notice.harbourline.lab/old/staff.html</code> into the address bar.</li>
<li>Open the notice board, press F12, choose Sources and count the files that end in .js or .css.</li>
<li>In Elements open <code>main</code>, and double-click the text of <code>h1</code>.</li>
<li>Open <code>~/site/index.html</code> in the editor, write <code>&lt;h1&gt;My page&lt;/h1&gt;</code> into the body, save, and load <code>https://dev.harbourline.lab/</code>.</li>
<li>Add <code>&lt;a href=&quot;https://notice.harbourline.lab/&quot;&gt;Notice board&lt;/a&gt;</code>, save, reload.</li>
<li>Add <code>&lt;img src=&quot;ship.svg&quot; alt=&quot;A ship with containers&quot;&gt;</code>.</li>
<li>Add <code>&lt;p&gt;I used the element &amp;lt;h1&amp;gt;.&lt;/p&gt;</code>.</li>
<li>Add <code>&lt;link rel=&quot;stylesheet&quot; href=&quot;hello.css&quot;&gt;</code> to the head.</li>
<li>Add <code>&lt;script src=&quot;hello.js&quot;&gt;&lt;/script&gt;</code> before <code>&lt;/body&gt;</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What HTML, CSS and JavaScript each do</li>
<li>How to read the skeleton that every page has</li>
<li>The difference between an element, a tag, an attribute and text</li>
<li>Why comments and forgotten files are the first thing that a tester looks for</li>
<li>How to write a small page yourself</li>
</ul>
<h2 id="s-three-languages-in-one-page">Three languages in one page</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Language</th>
<th>Job</th>
<th>Where it stands</th>
</tr>
</thead>
<tbody><tr>
<td><strong>HTML</strong></td>
<td>The content and its structure: headings, paragraphs, links, forms</td>
<td>The document itself</td>
</tr>
<tr>
<td><strong>CSS</strong></td>
<td>The look: colours, sizes, places</td>
<td><code>&lt;style&gt;</code>, or a file with <code>&lt;link rel=&quot;stylesheet&quot;&gt;</code></td>
</tr>
<tr>
<td><strong>JavaScript</strong></td>
<td>The behaviour: what happens when you click or type</td>
<td><code>&lt;script&gt;</code>, or a file with <code>&lt;script src&gt;</code></td>
</tr>
</tbody></table></div>
<p>All three are <strong>text</strong>. The server sends them to you, and your browser builds the page from them. That has a consequence for everything in this module: what the browser gets, the visitor can read. There is no secret part of a page.</p>
<p>HTML means Hypertext Markup Language. It is not a programming language. It has no conditions and no calculations. It marks pieces of text and says what they are.</p>
<h2 id="s-the-skeleton-of-every-page">The skeleton of every page</h2>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang=&quot;en&quot;&gt;
&lt;head&gt;
  &lt;meta charset=&quot;utf-8&quot;&gt;
  &lt;title&gt;Notices | Harbourline&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Good morning&lt;/h1&gt;
  &lt;p&gt;Crane 2 is closed.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;!DOCTYPE html&gt;</code></td>
<td>&quot;This is modern HTML&quot;. Without it, browsers fall back to the habits of the 1990s</td>
</tr>
<tr>
<td><code>&lt;html lang=&quot;en&quot;&gt;</code></td>
<td>The root. Everything else is inside. <code>lang</code> helps screen readers and translators</td>
</tr>
<tr>
<td><code>&lt;head&gt;</code></td>
<td>Facts <strong>about</strong> the page: title, character set, files to load. Not shown in the page</td>
</tr>
<tr>
<td><code>&lt;body&gt;</code></td>
<td>Everything that you see</td>
</tr>
</tbody></table></div>
<p>In the head you often meet these:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Element</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;title&gt;</code></td>
<td>Text on the tab, and in the results of a search engine</td>
</tr>
<tr>
<td><code>&lt;meta name=&quot;...&quot; content=&quot;...&quot;&gt;</code></td>
<td>Facts for machines: author, description, sometimes the program that made the page</td>
</tr>
<tr>
<td><code>&lt;link rel=&quot;stylesheet&quot; href=&quot;...&quot;&gt;</code></td>
<td>Loads a style sheet</td>
</tr>
<tr>
<td><code>&lt;script src=&quot;...&quot;&gt;&lt;/script&gt;</code></td>
<td>Loads a script</td>
</tr>
</tbody></table></div>
<h2 id="s-elements-tags-and-attributes">Elements, tags and attributes</h2>
<pre><code>&lt;a href=&quot;/canteen.html&quot; class=&quot;menu&quot;&gt;Canteen&lt;/a&gt;
</code></pre>
<ul>
<li><strong>Element</strong>: the whole thing, from <code>&lt;a</code> to <code>&lt;/a&gt;</code>.</li>
<li><strong>Tag</strong>: the marks at the beginning and at the end. <code>&lt;a ...&gt;</code> is the start tag, <code>&lt;/a&gt;</code> is the end tag.</li>
<li><strong>Attribute</strong>: a name with a value inside the start tag. Here <code>href</code> and <code>class</code>. Some have no value: <code>&lt;p hidden&gt;</code>.</li>
<li><strong>Text</strong>: what stands between the tags.</li>
</ul>
<p>Elements stand <strong>inside each other</strong>, like boxes. The last one opened is the first one closed: <code>&lt;p&gt;&lt;strong&gt;Now&lt;/strong&gt;&lt;/p&gt;</code>.</p>
<p>Some elements have no content and no end tag. They are called <strong>void elements</strong>: <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;img&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;link&gt;</code>.</p>
<p>The elements that you will read every day:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Element</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>h1</code> to <code>h6</code></td>
<td>Headings, from the most important to the least</td>
</tr>
<tr>
<td><code>p</code></td>
<td>Paragraph</td>
</tr>
<tr>
<td><code>a</code></td>
<td>Link</td>
</tr>
<tr>
<td><code>img</code></td>
<td>Picture</td>
</tr>
<tr>
<td><code>ul</code>, <code>ol</code>, <code>li</code></td>
<td>List with dots, list with numbers, one item</td>
</tr>
<tr>
<td><code>table</code>, <code>tr</code>, <code>th</code>, <code>td</code></td>
<td>Table, row, head cell, cell</td>
</tr>
<tr>
<td><code>div</code>, <code>span</code></td>
<td>A box and a piece of text without a meaning of their own, for style and scripts</td>
</tr>
<tr>
<td><code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code>, <code>section</code></td>
<td>Parts of a page, with names that say what they are</td>
</tr>
<tr>
<td><code>strong</code>, <code>em</code>, <code>code</code></td>
<td>Important, stressed, computer text</td>
</tr>
</tbody></table></div>
<p>These attributes can stand on every element: <code>id</code> (a name that is used once per page), <code>class</code> (one or more groups), <code>hidden</code>, <code>title</code>, <code>style</code>, and <code>data-something</code> for the page&#39;s own notes. Forms have more. They are the subject of the next lab.</p>
<h2 id="s-links-and-pictures">Links and pictures</h2>
<pre><code>&lt;a href=&quot;https://notice.harbourline.lab/&quot;&gt;Notice board&lt;/a&gt;
&lt;a href=&quot;/canteen.html&quot;&gt;Canteen&lt;/a&gt;
&lt;a href=&quot;ship.html&quot;&gt;Ship&lt;/a&gt;
&lt;a href=&quot;#rules&quot;&gt;House rules&lt;/a&gt;
&lt;img src=&quot;ship.svg&quot; alt=&quot;A ship with red containers&quot;&gt;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Address</th>
<th>Goes to</th>
</tr>
</thead>
<tbody><tr>
<td><code>https://...</code></td>
<td>Exactly there. An <strong>absolute</strong> address</td>
</tr>
<tr>
<td><code>/canteen.html</code></td>
<td>From the root of the same site</td>
</tr>
<tr>
<td><code>ship.html</code></td>
<td>The same folder as this page. A <strong>relative</strong> address</td>
</tr>
<tr>
<td><code>#rules</code></td>
<td>The element with <code>id=&quot;rules&quot;</code> on this page</td>
</tr>
</tbody></table></div>
<p><code>alt</code> describes a picture in words. Screen readers read it aloud, and it appears when the picture cannot be loaded. A picture without <code>alt</code> is a mistake.</p>
<p>A link with <code>target=&quot;_blank&quot;</code> opens a new tab. <code>rel=&quot;noopener&quot;</code> next to it says that the new page may not control the old one. Modern browsers do that by themselves.</p>
<h2 id="s-comments-and-forgotten-files">Comments and forgotten files</h2>
<pre><code>&lt;!-- TODO martin: delete /old/staff.html --&gt;
</code></pre>
<p>A <strong>comment</strong> is a note for other authors. The browser does not show it, but <strong>it is sent to everybody</strong>. Testers read the comments of every page, because they contain names, version numbers, addresses of test servers, and now and then a password. The OWASP testing guide has a chapter only for this (WSTG-INFO-05), and the weakness has a number: CWE-615.</p>
<p>The cure is easy to say: write such notes into the program on the server or into the ticket, not into the page. And delete old files instead of taking away the link. A file without a link is <strong>not</strong> hidden. It only waits for somebody to guess its name.</p>
<h2 id="s-characters-with-a-meaning">Characters with a meaning</h2>
<p><code>&lt;</code> begins a tag, and <code>&amp;</code> begins an <strong>entity</strong>. If you want to show them as text, write an entity:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>The reader sees</th>
</tr>
</thead>
<tbody><tr>
<td><code>&amp;lt;</code></td>
<td><code>&lt;</code></td>
</tr>
<tr>
<td><code>&amp;gt;</code></td>
<td><code>&gt;</code></td>
</tr>
<tr>
<td><code>&amp;amp;</code></td>
<td><code>&amp;</code></td>
</tr>
<tr>
<td><code>&amp;quot;</code></td>
<td><code>&quot;</code></td>
</tr>
<tr>
<td><code>&amp;nbsp;</code></td>
<td>A space at which the line does not break</td>
</tr>
<tr>
<td><code>&amp;copy;</code></td>
<td>The copyright sign</td>
</tr>
</tbody></table></div>
<p>This small table is more important than it looks. When a program writes the words of a visitor into a page and forgets it, the visitor can write elements. That mistake is called cross-site scripting. Lab 12 is about it.</p>
<h2 id="s-styles-and-scripts">Styles and scripts</h2>
<pre><code>&lt;head&gt;
  &lt;link rel=&quot;stylesheet&quot; href=&quot;hello.css&quot;&gt;
&lt;/head&gt;
&lt;body&gt;
  ...
  &lt;script src=&quot;hello.js&quot;&gt;&lt;/script&gt;
&lt;/body&gt;
</code></pre>
<p>A browser reads the page from top to bottom. When it meets a <code>&lt;script&gt;</code>, it stops and runs it. A script in the head would look for elements that do not exist yet. So scripts stand at the end of the body, or in the head with the word <code>defer</code>: &quot;load it now, run it when the page has been read&quot;.</p>
<p><code>&lt;script&gt;</code> needs its end tag, also when there is nothing inside.</p>
<h2 id="s-two-ways-to-look-inside">Two ways to look inside</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>View page source</th>
<th>DevTools, Elements</th>
</tr>
</thead>
<tbody><tr>
<td>Shows</td>
<td>The text as the server sent it</td>
<td>The page as it is <strong>now</strong>, after scripts have changed it</td>
</tr>
<tr>
<td>Can be changed</td>
<td>No</td>
<td>Yes, in your own browser only</td>
</tr>
<tr>
<td>Good for</td>
<td>Comments, the original text</td>
<td>Finding the element behind something that you see</td>
</tr>
</tbody></table></div>
<p><strong>DevTools</strong> open with F12. The panel <strong>Elements</strong> shows the page as a tree. Double-click a text or an attribute to change it. The panel <strong>Sources</strong> lists every file that the page has loaded.</p>
<p>A change in Elements lives in the memory of your browser. Reload the page, and it is gone. Nobody else ever sees it.</p>
<p>The tools in this lab follow Chrome and Edge. In Firefox, Elements is called Inspector, Sources is called Debugger, and Application is called Storage.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content" target="_blank" rel="noopener noreferrer">MDN: Structuring content with HTML</a></li>
<li><a href="https://html.spec.whatwg.org/multipage/" target="_blank" rel="noopener noreferrer">The HTML standard</a></li>
<li><a href="https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/01-Information_Gathering/05-Review_Web_Page_Content_for_Information_Leakage" target="_blank" rel="noopener noreferrer">OWASP: Review web page content for information leakage</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/615.html" target="_blank" rel="noopener noreferrer">CWE-615: Inclusion of sensitive information in source code comments</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"02-forms",title:"Forms and hidden fields",summary:"A form is the place where a visitor talks to a server. You see what really goes over the wire, find fields that nobody shows you, change a price that was never meant to be changed, and build a form of your own.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["html","forms","hidden-fields","get","post","devtools","parameter-tampering"],objectives:["Say which fields of a form are sent and which are not","Choose between GET and POST","Find and change hidden and disabled fields","Build a form with labels and a hidden field"],standards:{owasp:["WSTG-BUSL-02"],cwe:["CWE-472","CWE-598"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","editor","terminal","files","guide"],open:["tide"],banner:!1,notify:{title:"From Paige: is this form fine?",body:"Martin made a booking form for parcels. Customers use it from Monday on. Send a parcel or two, and look at what really arrives. This is our own test server, so you may change whatever you like.",icon:"tide"},web:{sites:["parcel",{use:"mine",files:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Contact</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <h1>Write to the harbour</h1>

</body>
</html>
`}}],start:"https://parcel.harbourline.lab/"},page:{probes:[{name:"seen",url:"^https://parcel\\.",expr:"(() => { const p = document.querySelector('input[name=price]'); return !!p && p.type !== 'hidden'; })()"},{name:"label",url:"^https://dev\\.",expr:"[...document.querySelectorAll('form input:not([type=hidden]):not([type=submit])')].some((i) => i.labels?.length && i.labels[0].textContent.trim().length > 1)"},{name:"need",url:"^https://dev\\.",expr:"[...document.querySelectorAll('form input[type=email]')].some((i) => i.required && i.name)"}]}},checks:[{id:"method",title:"Look at the form of `https://parcel.harbourline.lab/` in Elements. Which **method** does it use?",type:"answer_submitted",prompt:"Method",accept:["post"],see:{t:"From form to request",id:"s-from-form-to-request"},near:[{k:"ans",v:"/book",html:"That is <code>action</code>, the address. The task asks for <code>method</code>."},{k:"ans",v:"get",html:"Some forms use get, and you will meet one. This one has its own <code>method</code>. Read it again."}],hints:["In Elements, open <code>main</code>. The form has the id <code>book</code>.","<code>&lt;form id=&quot;book&quot; class=&quot;box&quot; action=&quot;/book&quot; method=&quot;...&quot;&gt;</code>","The method is <strong>post</strong>."],learnHtml:"The start tag of the form says where the data goes and how. Read these two attributes first, on every form that you test.",answer:{v:"post"},titleHtml:"Look at the form of <code>https://parcel.harbourline.lab/</code> in Elements. Which <strong>method</strong> does it use?"},{id:"send",title:"Fill the form in and send it. Read the table of what the server received",type:"simulated_state",condition:"sentLike(/^browser\\S* POST https:\\/\\/parcel\\.harbourline\\.lab\\/book 200/)",see:{t:"From form to request",id:"s-from-form-to-request"},near:[{k:"if",cond:"tide.form",html:"You sent a form, but the server did not accept it. Is there a name in the first field?"}],hints:["The name is required. The rest already has values.","Press <strong>Book it</strong> at the end of the form."],learnHtml:"The page that comes back is honest: it shows every field that the server got, with its name and value. Compare it with what you have seen in the form.",answer:{steps:["Press <strong>Book it</strong> at the end of the form."]},titleHtml:"Fill the form in and send it. Read the table of what the server received"},{id:"wire",title:"Panel **Network**, request `book`, tab **Payload**. Under which name does `Weight in kg` travel?",type:"answer_submitted",prompt:"Name",accept:["kg"],see:{t:"From form to request",id:"s-from-form-to-request"},near:[{k:"ans",v:"weight",html:"That would be a good name, but it is not the one in the request. Look at the tab Payload."},{k:"ans",v:"weight in kg",html:"That is the label for people. The server gets a shorter name."}],hints:["Open DevTools and choose Network. If the list is empty, book once more.","Click the row <code>book</code>, then the tab <strong>Payload</strong>. The weight is a number. Which name has it?","The field is called <strong>kg</strong>."],learnHtml:"People see labels, the server sees names. For a test you need the names, because they stand in the request.",answer:{v:"kg"},titleHtml:"Panel <strong>Network</strong>, request <code>book</code>, tab <strong>Payload</strong>. Under which name does <code>Weight in kg</code> travel?"},{id:"tick",title:"Go back, tick **Insure the parcel**, and send it again. Which value does the ticked box send?",detail:"Without the tick, the server hears nothing about it",type:"answer_submitted",prompt:"Value",accept:["on","insured=on"],see:{t:"The kinds of fields",id:"s-the-kinds-of-fields"},near:[{k:"ans",v:"true",html:"Programs would say true. Browsers use an older word. Look at the table after a booking with the tick."},{k:"ans",v:"yes",html:"That could be the value if Martin had written <code>value=&quot;yes&quot;</code>. Look at the table after a booking with the tick."}],hints:["Use Back, or click Book in the menu. Tick the box and send the form again.","Read the line <code>insured</code> in the table.","The value is <strong>on</strong>."],learnHtml:"A box has only two states, and one of them is silence. The ticked box sends its value. Martin forgot to give it one, so the browser takes a standard word.",answer:{v:"on"},titleHtml:"Go back, tick <strong>Insure the parcel</strong>, and send it again. Which value does the ticked box send?",detailHtml:"Without the tick, the server hears nothing about it"},{id:"hidden",title:"How many **hidden** fields does the form have?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Hidden fields",id:"s-hidden-fields"},near:[{k:"ans",v:"1",html:"The price is the one that hurts most. Two more stand next to it."}],hints:["Look for <code>type=&quot;hidden&quot;</code> at the beginning of the form.","<code>price</code>, <code>customer</code> and <code>form</code>.","There are <strong>3</strong> of them."],learnHtml:"Three facts travel with every booking, and the page never shows them. One of them is worth money.",answer:{v:"3"},titleHtml:"How many <strong>hidden</strong> fields does the form have?"},{id:"note",title:"Your gift note never reaches the server. Which attribute is missing on its `<textarea>`?",type:"answer_submitted",prompt:"Attribute",accept:["name","name="],see:{t:"Which fields are sent",id:"s-which-fields-are-sent"},near:[{k:"ans",v:"id",html:"An <code>id</code> is for labels, styles and scripts. For sending, another attribute counts."},{k:"ans",v:"value",html:"A <code>textarea</code> has its text between the tags. Another attribute is missing, the one that all other fields have."}],hints:["Compare the <code>&lt;textarea&gt;</code> with the field above it.","Every field that is sent has it. An <code>id</code> would not help.","The attribute <strong>name</strong> is missing."],learnHtml:"You type into the field, you see your text, and it is not in the table of the server. The browser leaves such a field out without a word.",answer:{v:"name"},titleHtml:"Your gift note never reaches the server. Which attribute is missing on its <code>&lt;textarea&gt;</code>?"},{id:"show",title:"In Elements, change the type of the field `price` from `hidden` to `text`. The field appears in the page",type:"simulated_state",condition:"probe.seen == true",see:{t:"Hidden fields",id:"s-hidden-fields"},near:[{k:"if",cond:"dev.edited == value",html:"You changed the value. That works as well, and it is the next task. Now change the attribute <code>type</code>."},{k:"if",cond:"dev.edited",html:"Something has changed, but the field <code>price</code> still has the type hidden."}],hints:["In Elements find <code>&lt;input type=&quot;hidden&quot; name=&quot;price&quot; ...&gt;</code>.","Double-click the word <code>hidden</code>, type <code>text</code>, press Enter. A field with 12.50 appears at the top of the form."],learnHtml:"Hidden is only a wish of the author. The field is in your browser, so you decide. When you change its type, the browser draws it at once.",answer:{steps:["Double-click the word <code>hidden</code>, type <code>text</code>, press Enter.","A field with 12.50 appears at the top of the form."]},titleHtml:"In Elements, change the type of the field <code>price</code> from <code>hidden</code> to <code>text</code>. The field appears in the page"},{id:"price",title:"Now send a booking for a price of **1**",detail:"Any way that works will do",type:"simulated_state",condition:"rawLike(/ \\/book [\\s\\S]*\\bprice=1(\\.0+)?(&|\\s*=>)[\\s\\S]*HTTP\\/\\S+ 200/)",see:{t:"Hidden fields",id:"s-hidden-fields"},near:[{k:"if",cond:"sentLike(/ POST https:\\/\\/parcel\\.harbourline\\.lab\\/book 422/)",html:"The server wants a name. Fill in the first field."},{k:"if",cond:"probe.seen == true",html:"The field is visible. Put 1 into it, and press Book it."}],hints:["Write 1 into the field that has just appeared, fill in a name, and book.","Or change <code>value</code> in Elements. Or without a browser: <code>curl -d &#39;sender=Test&amp;price=1&#39; https://parcel.harbourline.lab/book</code>"],learnHtml:"Now the interesting question: does the server believe you? It should know its own prices. This kind of test is called parameter tampering. You do it only where you may.",answer:{steps:["Or change <code>value</code> in Elements.","Or without a browser: <code>curl -d &#39;sender=Test&amp;price=1&#39; https://parcel.harbourline.lab/book</code>"]},titleHtml:"Now send a booking for a price of <strong>1</strong>",detailHtml:"Any way that works will do"},{id:"voucher",title:"The field **Voucher** is grey, so it is not sent. Make it work, and book with the voucher",type:"simulated_state",condition:"rawLike(/ \\/book [\\s\\S]*\\bvoucher=HARBOUR10[\\s\\S]*HTTP\\/\\S+ 200/)",see:{t:"Which fields are sent",id:"s-which-fields-are-sent"},near:[{k:"if",cond:"dev.edited == disabled",html:"The attribute is gone. Now fill in a name and press Book it."}],hints:["A field with <code>disabled</code> is not sent. Without this attribute it is an ordinary field.","In Elements double-click the word <code>disabled</code> in the field <code>voucher</code>, delete it, and press Enter. Then book."],learnHtml:"A grey field with a value in it: somebody switched a feature off in the page and forgot that the server still knows it. That happens more often than you would think.",answer:{steps:["In Elements double-click the word <code>disabled</code> in the field <code>voucher</code>, delete it, and press Enter.","Then book."]},titleHtml:"The field <strong>Voucher</strong> is grey, so it is not sent. Make it work, and book with the voucher"},{id:"login",title:"Open **Sign in**, type any name and any password, and send it. Then look at the address bar. Which method did this form use?",type:"answer_submitted",prompt:"Method",accept:["get"],see:{t:"GET or POST",id:"s-get-or-post"},near:[{k:"ans",v:"post",html:"With post, the address would stay clean. Look at the address bar after you have sent the form."}],hints:["Click Sign in at the top. Any name and any password will do. This page knows nobody.","Look at the address after you have sent it: <code>/login?user=...&amp;password=...</code>","The method is <strong>get</strong>."],learnHtml:"This form has no <code>method</code> at all, so the browser takes the old standard. Look where the password lands. It is now in the history of the browser and in the log of the server.",answer:{v:"get"},titleHtml:"Open <strong>Sign in</strong>, type any name and any password, and send it. Then look at the address bar. Which method did this form use?"},{id:"mine",title:"Your own form: in `~/site/index.html`, build one that sends a field `visitor` with **POST** to `/echo`. Send it at `https://dev.harbourline.lab/`",type:"simulated_state",condition:"rawLike(/^POST \\/echo [\\s\\S]*\\bvisitor=[^&\\s]/)",see:{t:"A form that people can use",id:"s-a-form-that-people-can-use"},near:[{k:"if",cond:"rawLike(/^GET \\/echo/)",html:"Your form was sent with GET. It needs <code>method=&quot;post&quot;</code>."},{k:"if",cond:"rawLike(/^POST \\/echo [\\s\\S]*visitor=(&|\\s*=>)/)",html:"It works, but the field was empty. Type something before you send it."},{k:"if",cond:"rawLike(/^POST \\/echo/)",html:"The form was sent, but there is no field <code>visitor</code>. Does the input have <code>name=&quot;visitor&quot;</code>?"},{k:"if",cond:"has(/home/learner/site/index.html, /<form/)",html:"The form is in the file. Load <code>https://dev.harbourline.lab/</code> and send it."}],hints:["Open <code>~/site/index.html</code> in the editor. <code>&lt;form action=&quot;/echo&quot; method=&quot;post&quot;&gt;</code> ... <code>&lt;/form&gt;</code> belongs into the body.","Inside: <code>&lt;input name=&quot;visitor&quot;&gt;</code> and <code>&lt;button&gt;Send&lt;/button&gt;</code>.","Save, load <code>https://dev.harbourline.lab/</code>, type something into the field, and press Send."],learnHtml:"Three parts are enough: a form with an address, a field with a name, a button. The address <code>/echo</code> answers with what it received, so you can check your work.",answer:{cmds:[`sed -i 's|</body>|  <form action="/echo" method="post">\\n    <input name="visitor">\\n    <button>Send</button>\\n  </form>\\n</body>|' ~/site/index.html`]},titleHtml:"Your own form: in <code>~/site/index.html</code>, build one that sends a field <code>visitor</code> with <strong>POST</strong> to <code>/echo</code>. Send it at <code>https://dev.harbourline.lab/</code>"},{id:"label",title:"Give the field a real `<label>`, and add an email field that must be filled in",detail:'`type="email"`, `name="mail"` and `required`',type:"simulated_state",condition:"probe.label == true && probe.need == true",see:{t:"A form that people can use",id:"s-a-form-that-people-can-use"},near:[{k:"if",cond:"probe.label == true",html:"The label works. The email field still needs <code>type=&quot;email&quot;</code>, a <code>name</code> and <code>required</code>."},{k:"if",cond:"probe.need == true",html:"The email field is right. Now a <code>&lt;label&gt;</code> around a field, or with <code>for</code> and the <code>id</code> of the field."},{k:"if",cond:"has(/home/learner/site/index.html, /<label/)",html:"There is a label in the file. Save and reload the page. Does it stand around the field, or point to it with <code>for</code>?"}],hints:["Wrap the text and the field: <code>&lt;label&gt;Your name &lt;input name=&quot;visitor&quot;&gt;&lt;/label&gt;</code>.","Then <code>&lt;label&gt;Email &lt;input type=&quot;email&quot; name=&quot;mail&quot; required&gt;&lt;/label&gt;</code>. Save and reload."],learnHtml:"A label is not decoration. Click it, and the cursor jumps into the field. A screen reader reads it aloud. And <code>required</code> stops an honest visitor who forgot something. It does not stop you, as you know by now.",answer:{cmds:[`sed -i 's|<input name="visitor">|<label>Your name <input name="visitor"></label>\\n    <label>Email <input type="email" name="mail" required></label>|' ~/site/index.html`]},titleHtml:"Give the field a real <code>&lt;label&gt;</code>, and add an email field that must be filled in",detailHtml:"<code>type=&quot;email&quot;</code>, <code>name=&quot;mail&quot;</code> and <code>required</code>"},{id:"page",title:"Add a hidden field `page` with the value `contact`, and send the form once more",type:"simulated_state",condition:"rawLike(/^POST \\/echo [\\s\\S]*\\bpage=contact/)",see:{t:"Hidden fields",id:"s-hidden-fields"},near:[{k:"if",cond:'has(/home/learner/site/index.html, /type="hidden"/)',html:"The field is in the file. Reload the page, fill in both fields, and send."}],hints:["The field stands anywhere between <code>&lt;form&gt;</code> and <code>&lt;/form&gt;</code>.","<code>&lt;input type=&quot;hidden&quot; name=&quot;page&quot; value=&quot;contact&quot;&gt;</code>. Save, reload, fill in the form, send."],learnHtml:"An honest use: the harbour has one address for all messages, and wants to know from which page they come. Nobody loses anything when a visitor changes this value.",answer:{cmds:[`sed -i 's|<button>Send|<input type="hidden" name="page" value="contact">\\n    <button>Send|' ~/site/index.html`]},titleHtml:"Add a hidden field <code>page</code> with the value <code>contact</code>, and send the form once more"}],flags:[],quiz:[{id:"q1",prompt:"A field has an `id` and a value, but no `name`. What happens when the form is sent?",options:["The browser asks for a name","It is left out","It travels under its id","It is sent as an empty text"],correct:1,explanation:"Only `name` counts for sending. The `id` is for labels, styles and scripts.",promptHtml:"A field has an <code>id</code> and a value, but no <code>name</code>. What happens when the form is sent?",optionsHtml:["The browser asks for a name","It is left out","It travels under its id","It is sent as an empty text"],explHtml:"Only <code>name</code> counts for sending. The <code>id</code> is for labels, styles and scripts."},{id:"q2",prompt:"Which of these fields can the visitor **not** change?",options:["None of them, all can be changed","A field with readonly","A hidden field","A disabled field"],correct:0,explanation:"Everything in the page is in the hands of the visitor. DevTools, a proxy or curl change any of it. The server must check.",promptHtml:"Which of these fields can the visitor <strong>not</strong> change?",optionsHtml:["None of them, all can be changed","A field with readonly","A hidden field","A disabled field"],explHtml:"Everything in the page is in the hands of the visitor. DevTools, a proxy or curl change any of it. The server must check."},{id:"q3",prompt:"Why is GET wrong for a sign-in form?",options:["GET is too slow for a password","The password ends up in the address","GET cannot send more than one field","GET is not encrypted by https, but POST is"],correct:1,explanation:"https encrypts both. But an address is written down in many places: the history of the browser, the log of the server, and bookmarks.",promptHtml:"Why is GET wrong for a sign-in form?",optionsHtml:["GET is too slow for a password","The password ends up in the address","GET cannot send more than one field","GET is not encrypted by https, but POST is"],explHtml:"https encrypts both. But an address is written down in many places: the history of the browser, the log of the server, and bookmarks."},{id:"q4",prompt:"A checkbox is not ticked. What does the server receive?",options:["Nothing about it","`insured=off`","`insured=false`, as for every box","`insured=`"],correct:0,explanation:"An empty box is left out completely. The server has to know that missing means no.",promptHtml:"A checkbox is not ticked. What does the server receive?",optionsHtml:["Nothing about it","<code>insured=off</code>","<code>insured=false</code>, as for every box","<code>insured=</code>"],explHtml:"An empty box is left out completely. The server has to know that missing means no."},{id:"q5",prompt:"The shop puts the price into a hidden field. What is the right cure?",options:["Set the field to readonly","Disable the right mouse button","The server looks up the price itself","Give the field a name that nobody understands"],correct:2,explanation:"The server knows its prices. It never needs to ask the visitor for one.",promptHtml:"The shop puts the price into a hidden field. What is the right cure?",optionsHtml:["Set the field to readonly","Disable the right mouse button","The server looks up the price itself","Give the field a name that nobody understands"],explHtml:"The server knows its prices. It never needs to ask the visitor for one."}],groups:[{title:"What a form sends",checks:["method","send","wire","tick","hidden","note"]},{title:"Change what you were not meant to change",checks:["show","price","voucher","login"]},{title:"Build your own",checks:["mine","label","page"]}],walk:`<ol>
<li>In Elements, find <code>&lt;form id=&quot;book&quot; ...&gt;</code> and read <code>method</code>.</li>
<li>Type a name, press Book it. The answer lists every field.</li>
<li>In Network click <code>book</code>, then Payload.</li>
<li>Go back, tick the box, book again, read the line <code>insured</code>.</li>
<li>Count <code>type=&quot;hidden&quot;</code> in the form.</li>
<li>Compare the <code>&lt;textarea&gt;</code> with the other fields.</li>
<li>In Elements double-click <code>hidden</code> in the field <code>price</code>, type <code>text</code>, press Enter.</li>
<li>Write 1 into the new field in the page, and book.</li>
<li>Go back. In Elements double-click the word <code>disabled</code>, delete it, press Enter. Then book.</li>
<li>Open Sign in, send anything, read the address.</li>
<li>Write a form with <code>method=&quot;post&quot;</code>, <code>action=&quot;/echo&quot;</code>, a field <code>name=&quot;visitor&quot;</code> and a button. Save, load the page, send it.</li>
<li>Add a label and <code>&lt;input type=&quot;email&quot; name=&quot;mail&quot; required&gt;</code>, save, reload.</li>
<li>Add <code>&lt;input type=&quot;hidden&quot; name=&quot;page&quot; value=&quot;contact&quot;&gt;</code>, save, reload, send.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a form becomes a request</li>
<li>Which fields are sent, and which are silently left out</li>
<li>What GET and POST mean for a form</li>
<li>Why hidden, disabled and readonly fields protect nothing</li>
<li>How to build a form that people can use</li>
</ul>
<h2 id="s-from-form-to-request">From form to request</h2>
<pre><code>&lt;form action=&quot;/book&quot; method=&quot;post&quot;&gt;
  &lt;input type=&quot;text&quot; name=&quot;sender&quot;&gt;
  &lt;input type=&quot;number&quot; name=&quot;kg&quot; value=&quot;5&quot;&gt;
  &lt;button type=&quot;submit&quot;&gt;Book it&lt;/button&gt;
&lt;/form&gt;
</code></pre>
<p>When you press the button, the browser collects the fields, writes them in one line and sends them to the address in <code>action</code>:</p>
<pre><code>POST /book HTTP/1.1
Host: parcel.harbourline.lab
Content-Type: application/x-www-form-urlencoded

sender=Lily+Bright&amp;kg=5
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Attribute of <code>&lt;form&gt;</code></th>
<th>Meaning</th>
<th>Without it</th>
</tr>
</thead>
<tbody><tr>
<td><code>action</code></td>
<td>Where the data goes</td>
<td>To the address of the page itself</td>
</tr>
<tr>
<td><code>method</code></td>
<td><code>get</code> or <code>post</code></td>
<td><code>get</code></td>
</tr>
<tr>
<td><code>enctype</code></td>
<td>How the body is written. <code>multipart/form-data</code> is needed for files</td>
<td><code>application/x-www-form-urlencoded</code></td>
</tr>
</tbody></table></div>
<p>Each field becomes <code>name=value</code>. A space becomes <code>+</code>, and special characters become <code>%</code> codes. You know this from the module about HTTP.</p>
<h2 id="s-the-kinds-of-fields">The kinds of fields</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>HTML</th>
<th>What you see</th>
<th>What is sent</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;input type=&quot;text&quot;&gt;</code></td>
<td>One line</td>
<td>The text</td>
</tr>
<tr>
<td><code>&lt;input type=&quot;password&quot;&gt;</code></td>
<td>Dots</td>
<td><strong>The text, as it is.</strong> The dots only help against people behind you</td>
</tr>
<tr>
<td><code>&lt;input type=&quot;email&quot;&gt;</code>, <code>number</code>, <code>date</code>, <code>url</code></td>
<td>A line with help and a check</td>
<td>The text</td>
</tr>
<tr>
<td><code>&lt;input type=&quot;checkbox&quot; name=&quot;a&quot; value=&quot;yes&quot;&gt;</code></td>
<td>A box</td>
<td><code>a=yes</code> when ticked, otherwise <strong>nothing</strong>. Without <code>value</code> it sends <code>on</code></td>
</tr>
<tr>
<td><code>&lt;input type=&quot;radio&quot; name=&quot;size&quot; value=&quot;s&quot;&gt;</code></td>
<td>One of several</td>
<td>The value of the chosen one</td>
</tr>
<tr>
<td><code>&lt;select name=&quot;x&quot;&gt;&lt;option value=&quot;std&quot;&gt;</code></td>
<td>A list</td>
<td>The <code>value</code> of the option, not its text</td>
</tr>
<tr>
<td><code>&lt;textarea name=&quot;t&quot;&gt;&lt;/textarea&gt;</code></td>
<td>Several lines</td>
<td>The text</td>
</tr>
<tr>
<td><code>&lt;input type=&quot;file&quot; name=&quot;f&quot;&gt;</code></td>
<td>A file</td>
<td>The file, with <code>multipart/form-data</code></td>
</tr>
<tr>
<td><code>&lt;input type=&quot;hidden&quot; name=&quot;price&quot; value=&quot;12.50&quot;&gt;</code></td>
<td><strong>Nothing</strong></td>
<td><code>price=12.50</code></td>
</tr>
<tr>
<td><code>&lt;button name=&quot;do&quot; value=&quot;book&quot;&gt;</code></td>
<td>A button</td>
<td><code>do=book</code>, only if this button was pressed</td>
</tr>
</tbody></table></div>
<h2 id="s-which-fields-are-sent">Which fields are sent</h2>
<p>A field travels only if all of this is true:</p>
<ol>
<li>It has a <strong><code>name</code></strong>. The <code>id</code> does not count.</li>
<li>It is not <strong><code>disabled</code></strong>.</li>
<li>If it is a box or a radio button, it is ticked.</li>
<li>It stands inside the form, or points to it with <code>form=&quot;id&quot;</code>.</li>
</ol>
<p>A field with <strong><code>readonly</code></strong> cannot be typed into, but it is sent. That is the difference to <code>disabled</code>.</p>
<p>A field without a name is a common mistake. The visitor types, everything looks fine, and the text never arrives.</p>
<h2 id="s-get-or-post">GET or POST</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th><code>method=&quot;get&quot;</code></th>
<th><code>method=&quot;post&quot;</code></th>
</tr>
</thead>
<tbody><tr>
<td>Fields travel</td>
<td>In the address: <code>/track?ref=7001</code></td>
<td>In the body of the request</td>
</tr>
<tr>
<td>Seen in</td>
<td>Address bar, history, bookmarks, server log, Referer</td>
<td>Not in these places</td>
</tr>
<tr>
<td>Good for</td>
<td>Searching, filtering: things that change nothing</td>
<td>Ordering, signing in, changing</td>
</tr>
<tr>
<td>Reload</td>
<td>Harmless</td>
<td>The browser asks whether it may send again</td>
</tr>
</tbody></table></div>
<p>A form without <code>method</code> uses GET. For a sign-in form that is a real mistake: the password ends up in the address. It is so common that it has a number, CWE-598.</p>
<p>POST is <strong>not</strong> a protection of its own. Whoever can see the request sees the body, too. Encryption on the way comes from https.</p>
<h2 id="s-hidden-fields">Hidden fields</h2>
<p>Hidden means &quot;not drawn&quot;. The field stands in the page, in the Elements panel and in the request. Honest uses:</p>
<ul>
<li>the number of the record that is being edited</li>
<li>a random token against forged requests (the module about cookies explains it)</li>
<li>from which page the visitor came</li>
</ul>
<p>It goes wrong when the server <strong>believes</strong> the value. The parcel form sends the price. Change it, and the server says thank you. Testers call that <strong>parameter tampering</strong>, and the weakness is CWE-472: external control of a parameter that was assumed to be unchangeable.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>In the page</th>
<th>What it does</th>
<th>What a visitor can do</th>
</tr>
</thead>
<tbody><tr>
<td><code>type=&quot;hidden&quot;</code></td>
<td>Not drawn</td>
<td>Change the type or the value</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td>Grey, not sent</td>
<td>Delete the attribute</td>
</tr>
<tr>
<td><code>readonly</code></td>
<td>Cannot be typed into</td>
<td>Delete the attribute</td>
</tr>
<tr>
<td><code>maxlength</code>, <code>min</code>, <code>max</code>, <code>required</code>, <code>pattern</code></td>
<td>The browser checks</td>
<td>Delete the attribute, or send without a browser</td>
</tr>
</tbody></table></div>
<p>These attributes are good <strong>help</strong> for honest visitors. They are not a check. The rule for the whole module: <strong>the server decides, the page only asks</strong>.</p>
<p>How to change them for a test on a system that you may test:</p>
<ul>
<li><strong>Elements</strong>: double-click the attribute, change it, and send the form</li>
<li>An intercepting proxy: change the request on its way</li>
<li><code>curl -d &#39;sender=Test&amp;price=1&#39; https://...</code>: no page at all</li>
</ul>
<h2 id="s-a-form-that-people-can-use">A form that people can use</h2>
<pre><code>&lt;form action=&quot;/echo&quot; method=&quot;post&quot;&gt;
  &lt;label for=&quot;v&quot;&gt;Your name&lt;/label&gt;
  &lt;input id=&quot;v&quot; name=&quot;visitor&quot; autocomplete=&quot;name&quot;&gt;

  &lt;label&gt;Email &lt;input type=&quot;email&quot; name=&quot;mail&quot; required&gt;&lt;/label&gt;

  &lt;input type=&quot;hidden&quot; name=&quot;page&quot; value=&quot;contact&quot;&gt;
  &lt;button type=&quot;submit&quot;&gt;Send&lt;/button&gt;
&lt;/form&gt;
</code></pre>
<ul>
<li>Every field has a <strong>label</strong>. Either with <code>for</code> and the <code>id</code> of the field, or wrapped around it. A click on the label then goes to the field, and a screen reader says what the field is for. A <code>placeholder</code> is not a label: it disappears when you type.</li>
<li><code>autocomplete</code> tells the browser and password managers what belongs there: <code>username</code>, <code>current-password</code>, <code>new-password</code>, <code>one-time-code</code>. Do not switch it off for passwords. That punishes people with good, long passwords.</li>
<li><code>&lt;button&gt;</code> inside a form sends it. A button that should not do so needs <code>type=&quot;button&quot;</code>.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data" target="_blank" rel="noopener noreferrer">MDN: Sending form data</a></li>
<li><a href="https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#form-submission-2" target="_blank" rel="noopener noreferrer">HTML standard: Form submission</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/472.html" target="_blank" rel="noopener noreferrer">CWE-472: External control of assumed-immutable web parameter</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/598.html" target="_blank" rel="noopener noreferrer">CWE-598: Use of GET request method with sensitive query strings</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"03-the-dom",title:"The DOM, the living page",summary:"The text that arrives and the page that you see are not the same. In between, the browser repairs mistakes and scripts add, move and hide things. You learn to look at the living page, and to change it with a few words in the console.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["dom","elements","console","querySelector","javascript","devtools"],objectives:["Explain why the source and the page differ","Find elements with querySelector and selectors","Read and change text and attributes from the console","Build elements with a script"],standards:{cwe:["CWE-476"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","editor","terminal","files","guide"],open:["tide"],banner:!1,notify:{title:"From Martin: the roster",body:"People say that the duty roster is empty when they save it with curl. In the browser everything is there. Can you find out why? And please get that storm banner off my screen, the storm was yesterday.",icon:"tide"},web:{sites:["duty",{use:"mine",files:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My list</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <h1>What I can do now</h1>
  <ul id="mine"></ul>
  <script src="list.js"><\/script>
</body>
</html>
`,"list.js":`const things = ['read a page', 'change a price', 'find a comment'];
const mine = document.querySelector('#mine');

// for every thing: make an li, write the text into it, put it into the list
`}}],start:"https://duty.harbourline.lab/"},page:{probes:[{name:"head",url:"^https://duty",expr:"document.querySelector('#day')?.textContent !== 'Wednesday'"},{name:"gone",url:"^https://duty",expr:"!document.querySelector('#banner')"},{name:"people",url:"^https://duty",expr:"document.querySelectorAll('#list li').length"},{name:"shown",url:"^https://duty",expr:"(() => { const h = document.querySelector('#handover'); return !!h && !h.hidden; })()"},{name:"mine",url:"^https://dev\\.",expr:"(() => { const L = [...document.querySelectorAll('ul#mine > li')].map((x) => x.textContent.trim()); return ['read a page', 'change a price', 'find a comment'].every((t) => L.includes(t)); })()"}]}},checks:[{id:"curl",title:'In the terminal, ask for `https://duty.harbourline.lab/` with `curl`. Which single word stands in the list `<ul id="list">`?',type:"answer_submitted",prompt:"Word",accept:["Loading"],see:{t:"Why source and page differ",id:"s-why-source-and-page-differ"},near:[{k:"prog",name:"curl"}],hints:["<code>curl -s https://duty.harbourline.lab/</code>","Read the line that begins with <code>&lt;li&gt;</code>.","The word is <strong>Loading</strong>."],learnHtml:"curl gets the text and stops there. It runs no script. So you see the page as it was before anything happened to it.",answer:{v:"Loading"},titleHtml:"In the terminal, ask for <code>https://duty.harbourline.lab/</code> with <code>curl</code>. Which single word stands in the list <code>&lt;ul id=&quot;list&quot;&gt;</code>?"},{id:"count",title:"Now look at the same list in the panel **Elements**. How many `<li>` are there?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Why source and page differ",id:"s-why-source-and-page-differ"},near:[{k:"ans",v:"1",html:"That is the list before the script has run. Look at Elements, not at the source."}],hints:["Press F12, choose Elements, open <code>main</code>, then <code>ul</code>.","Count them, or ask the console: <code>document.querySelectorAll(&#39;#list li&#39;).length</code>.","There are <strong>6</strong>."],learnHtml:"The browser has run <code>duty.js</code>. This script emptied the list and filled it with people. The panel Elements shows the result. That is why Martin&#39;s saved copies are empty.",answer:{v:"6"},titleHtml:"Now look at the same list in the panel <strong>Elements</strong>. How many <code>&lt;li&gt;</code> are there?"},{id:"tbody",title:"The browser also repaired careless HTML. Which element stands in the tree between `<table>` and `<tr>`, and is not in the source?",type:"answer_submitted",prompt:"Element",accept:["tbody","<tbody>"],see:{t:"Why source and page differ",id:"s-why-source-and-page-differ"},near:[{k:"ans",v:"thead",html:"Close. This one would hold the head of a table, but the browser does not add it by itself."},{k:"ans",v:"th",html:"A <code>th</code> is a cell. Look one step below <code>table</code>."}],hints:["In Elements open <code>&lt;table id=&quot;phones&quot;&gt;</code>.","The element groups the rows. Its name means table body.","It is <strong>tbody</strong>."],learnHtml:"Nobody wrote this element. The HTML standard says that rows stand inside it, so the browser puts it there. Knowing this helps when your selector <code>table &gt; tr</code> finds nothing.",answer:{v:"tbody"},titleHtml:"The browser also repaired careless HTML. Which element stands in the tree between <code>&lt;table&gt;</code> and <code>&lt;tr&gt;</code>, and is not in the source?"},{id:"ask",title:"In the **Console**, read the text of the hidden paragraph: `document.querySelector('#handover').textContent`. Where is the key?",type:"answer_submitted",prompt:"Place",accept:["blue box","/blue box/"],see:{t:"The console",id:"s-the-console"},near:[{k:"if",cond:"con.error ~ /null/",html:"<code>null</code> means: nothing fits. Is the <code>#</code> there, and the name spelled correctly?"}],hints:["Choose the panel Console, click into the last line, and type the expression from the task. Then press Enter.","The answer is a whole sentence. The key of crane 3 is in the ...","In the <strong>blue box</strong>."],learnHtml:"Hidden for the eye does not mean hidden for the console. It reads the tree, and the tree has everything.",answer:{v:"blue box"},titleHtml:"In the <strong>Console</strong>, read the text of the hidden paragraph: <code>document.querySelector(&#39;#handover&#39;).textContent</code>. Where is the key?"},{id:"late",title:"How many elements of the page have the class `late`? Let the console count",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Find an element",id:"s-find-an-element"},near:[{k:"ans",v:"6",html:"That is everybody. Only elements with the class <code>late</code> count: <code>&#39;.late&#39;</code>, with the dot."},{k:"ans",v:"0",html:"Did you write the dot? <code>&#39;late&#39;</code> would look for an element with the name late."}],hints:["<code>document.querySelectorAll(&#39;.late&#39;)</code>","Add <code>.length</code> at the end.","There are <strong>3</strong>."],learnHtml:"A class is written with a dot in a selector. <code>querySelectorAll</code> gives a list, and every list knows its length.",answer:{v:"3"},titleHtml:"How many elements of the page have the class <code>late</code>? Let the console count"},{id:"data",title:"The phone number of Martin is not on the page, but his `<li>` knows it. Which number is it?",type:"answer_submitted",prompt:"Number",accept:["131"],see:{t:"Read and change",id:"s-read-and-change"},near:[{k:"ans",v:"118",html:"That is Paige. Martin is the second one. Lists count from 0, so he is number 1."}],hints:["In Elements look at the <code>li</code> of Martin. It has an attribute that begins with <code>data-</code>.","<code>data-phone</code>. In the console: <code>document.querySelectorAll(&#39;#list li&#39;)[1].dataset.phone</code>.","The number is <strong>131</strong>."],learnHtml:"Pages carry a lot of data that nobody sees. <code>data-</code> attributes are notes of the page to itself. Everybody can read them.",answer:{v:"131"},titleHtml:"The phone number of Martin is not on the page, but his <code>&lt;li&gt;</code> knows it. Which number is it?"},{id:"dollar",title:"Select the button **Swap** in Elements, then use `$0` in the console to find the `className` of its **parent**",type:"answer_submitted",prompt:"Class",accept:["left"],see:{t:"The console",id:"s-the-console"},near:[{k:"ans",v:"tools",html:"That is the <code>id</code> of the next element further out. The parent is the <code>span</code> directly around the button."},{k:"ans",v:"span",html:"That is the kind of element. The task asks for its class: <code>$0.parentElement.className</code>."}],hints:["Choose Elements and click the line with the button <code>swap</code>. You can also use the arrow at the left end of the DevTools.","Then in the console: <code>$0.parentElement.className</code>","The class is <strong>left</strong>."],learnHtml:"<code>$0</code> is the bridge between the two panels. You click on an element, and the console has it in its hand.",answer:{v:"left"},titleHtml:"Select the button <strong>Swap</strong> in Elements, then use <code>$0</code> in the console to find the <code>className</code> of its <strong>parent</strong>"},{id:"value",title:"Type your name into the search field of the page. Then compare in the console: `document.querySelector('#q').value` and `document.querySelector('#q').getAttribute('value')`. What does the second one say?",type:"answer_submitted",prompt:"Text",accept:["Quay 1"],see:{t:"Read and change",id:"s-read-and-change"},near:[{k:"if",cond:"console.ran ~ /q'\\)\\.value/",html:"That is the property, the state now. Run the second line, with <code>getAttribute</code>."}],hints:["First click into the field in the page and type something.","Then run both lines in the console, one after the other.","The attribute still says <strong>Quay 1</strong>."],learnHtml:"The attribute is how it began. The property is how it is now. When a test tool reads the attribute, it sees old values.",answer:{v:"Quay 1"},titleHtml:"Type your name into the search field of the page. Then compare in the console: <code>document.querySelector(&#39;#q&#39;).value</code> and <code>document.querySelector(&#39;#q&#39;).getAttribute(&#39;value&#39;)</code>. What does the second one say?"},{id:"write",title:"From the console, give the heading `#day` a new text",type:"simulated_state",condition:"probe.head == true && console.ran ~ /textContent|innerText|innerHTML/",see:{t:"Read and change",id:"s-read-and-change"},near:[{k:"if",cond:"con.error ~ /null/",html:"Nothing fits that selector. It is <code>&#39;#day&#39;</code>, with the <code>#</code>."},{k:"if",cond:"console.ran ~ /textContent\\s*==/",html:"One <code>=</code> changes a value, two compare. Use one."}],hints:["<code>document.querySelector(&#39;#day&#39;)</code> is the heading.","<code>document.querySelector(&#39;#day&#39;).textContent = &#39;Thursday&#39;</code>"],learnHtml:"An assignment with <code>=</code> puts a new value into a property. The page follows in the same moment.",answer:{steps:["<code>document.querySelector(&#39;#day&#39;).textContent = &#39;Thursday&#39;</code>"]},titleHtml:"From the console, give the heading <code>#day</code> a new text"},{id:"remove",title:"Take the storm banner `#banner` out of the page, from the console",type:"simulated_state",condition:"probe.gone == true",see:{t:"Read and change",id:"s-read-and-change"},near:[{k:"if",cond:"console.ran ~ /remove\\s*$/",html:"Without the brackets you only look at the function. Write <code>remove()</code>."},{k:"if",cond:"console.ran ~ /hidden|display/",html:"Now it is hidden, but it is still in the tree. The task is to take it out: <code>remove()</code>."}],hints:["Every element has the function <code>remove()</code>. The brackets make it run.","<code>document.querySelector(&#39;#banner&#39;).remove()</code>"],learnHtml:"An element can be told to leave the tree. This is also how people get rid of the grey layers that some sites put over an article.",answer:{steps:["<code>document.querySelector(&#39;#banner&#39;).remove()</code>"]},titleHtml:"Take the storm banner <code>#banner</code> out of the page, from the console"},{id:"show",title:"Make the paragraph `#handover` visible, by changing its property `hidden`",type:"simulated_state",condition:"probe.shown == true",see:{t:"Read and change",id:"s-read-and-change"},near:[{k:"if",cond:`console.ran ~ /hidden\\s*=\\s*['"]/`,html:"A text in quotes counts as true, even <code>&#39;false&#39;</code>. Write <code>false</code> without quotes."}],hints:["The property takes <code>true</code> or <code>false</code>, without quotes.","<code>document.querySelector(&#39;#handover&#39;).hidden = false</code>"],learnHtml:"The attribute <code>hidden</code> in the HTML and the property <code>hidden</code> of the element are connected. <code>true</code> hides, <code>false</code> shows.",answer:{steps:["<code>document.querySelector(&#39;#handover&#39;).hidden = false</code>"]},titleHtml:"Make the paragraph <code>#handover</code> visible, by changing its property <code>hidden</code>"},{id:"add",title:"Add yourself to the roster: make a new `<li>` in the console and put it into `#list`",type:"simulated_state",condition:"probe.people >= 7",see:{t:"Build elements",id:"s-build-elements"},near:[{k:"if",cond:"console.ran ~ /createElement/",html:"You have made an element. Give it a text, then <code>append</code> it to <code>#list</code>."},{k:"if",cond:"console.ran ~ /innerHTML/",html:"That works, too, but it reads your text as HTML. Lab 12 shows why that is dangerous. Use <code>createElement</code> and <code>append</code>."}],hints:["<code>const li = document.createElement(&#39;li&#39;)</code>","<code>li.textContent = &#39;08:00  Me&#39;</code>","<code>document.querySelector(&#39;#list&#39;).append(li)</code>. All three lines, one after the other."],learnHtml:"Three steps: make it, fill it, put it into the tree. After the first two steps nothing is visible, because the element is nowhere yet.",answer:{steps:["<code>document.querySelector(&#39;#list&#39;).append(li)</code>.","All three lines, one after the other."]},titleHtml:"Add yourself to the roster: make a new <code>&lt;li&gt;</code> in the console and put it into <code>#list</code>"},{id:"build",title:"Finish `~/site/list.js`: for every text in `things`, one `<li>` in the list. See it at `https://dev.harbourline.lab/`",type:"simulated_state",condition:"probe.mine == true",see:{t:"Build elements",id:"s-build-elements"},near:[{k:"if",cond:"has(/home/learner/site/list.js, /createElement/)",html:"The program is there. Save it and reload the page. Does every <code>li</code> also get its text and its place in the list?"}],hints:["<code>for (const t of things) { ... }</code> runs once for every text.","Inside: <code>const li = document.createElement(&#39;li&#39;);</code>, <code>li.textContent = t;</code>, <code>mine.append(li);</code>","Save the file, then load <code>https://dev.harbourline.lab/</code>. If nothing appears, the console names the line with the mistake."],learnHtml:"Now the same as a program. The page <code>index.html</code> is ready and loads your script. The script has the texts and the list. The loop is missing.",answer:{cmds:["cat >> ~/site/list.js << 'EOF'","for (const t of things) {","  const li = document.createElement('li');","  li.textContent = t;","  mine.append(li);","}","EOF"]},titleHtml:"Finish <code>~/site/list.js</code>: for every text in <code>things</code>, one <code>&lt;li&gt;</code> in the list. See it at <code>https://dev.harbourline.lab/</code>"}],flags:[],quiz:[{id:"q1",prompt:"A scanner reads only the text that curl gets. What can it miss?",options:["Comments that the authors left in the source","Fields of the type hidden","Words in the head","Elements that a script adds later"],correct:3,explanation:"Such elements exist only after the script has run, inside a browser. That is why modern scanners drive a real one.",promptHtml:"A scanner reads only the text that curl gets. What can it miss?",optionsHtml:["Comments that the authors left in the source","Fields of the type hidden","Words in the head","Elements that a script adds later"],explHtml:"Such elements exist only after the script has run, inside a browser. That is why modern scanners drive a real one."},{id:"q2",prompt:"What does `document.querySelector('.late')` give, when four elements fit?",options:["An error","All four","The first one","The last one in the document"],correct:2,explanation:"querySelector gives the first element that fits, or null. querySelectorAll gives them all.",promptHtml:"What does <code>document.querySelector(&#39;.late&#39;)</code> give, when four elements fit?",optionsHtml:["An error","All four","The first one","The last one in the document"],explHtml:"querySelector gives the first element that fits, or null. querySelectorAll gives them all."},{id:"q3",prompt:"`document.querySelector('#nope').textContent` ends with an error. Why?",options:["A text cannot be read with querySelector","The name must be written without #","The console may not read the text of this page","Nothing fits, so you ask null for its text"],correct:3,explanation:"querySelector answers null when nothing fits, and null has no properties. The message is: Cannot read properties of null.",promptHtml:"<code>document.querySelector(&#39;#nope&#39;).textContent</code> ends with an error. Why?",optionsHtml:["A text cannot be read with querySelector","The name must be written without #","The console may not read the text of this page","Nothing fits, so you ask null for its text"],explHtml:"querySelector answers null when nothing fits, and null has no properties. The message is: Cannot read properties of null."},{id:"q4",prompt:"What is `$0` in the console?",options:["The first script that the page has loaded","The last error","The element that is selected in Elements","The price of a request"],correct:2,explanation:"Select something in the tree, then use $0. It saves a lot of typing. It only exists in the console, not in the scripts of a page.",promptHtml:"What is <code>$0</code> in the console?",optionsHtml:["The first script that the page has loaded","The last error","The element that is selected in Elements","The price of a request"],explHtml:"Select something in the tree, then use $0. It saves a lot of typing. It only exists in the console, not in the scripts of a page."},{id:"q5",prompt:"The page shows an element, but View page source does not. What happened?",options:["The browser cached an old source","It is written in CSS","The server hides it from View source","A script created it"],correct:3,explanation:"The source is the text as it arrived. Whatever scripts add afterwards is only in the living tree, the DOM.",promptHtml:"The page shows an element, but View page source does not. What happened?",optionsHtml:["The browser cached an old source","It is written in CSS","The server hides it from View source","A script created it"],explHtml:"The source is the text as it arrived. Whatever scripts add afterwards is only in the living tree, the DOM."}],groups:[{title:"Two versions of one page",checks:["curl","count","tbody"]},{title:"Ask the page",checks:["ask","late","data","dollar","value"]},{title:"Change the page",checks:["write","remove","show","add","build"]}],walk:`<ol>
<li><code>curl -s https://duty.harbourline.lab/</code> and read the lines after <code>&lt;ul id=&quot;list&quot;&gt;</code>.</li>
<li>In Elements open <code>main</code> and then <code>ul</code>, and count.</li>
<li>Open <code>&lt;table id=&quot;phones&quot;&gt;</code> in the tree.</li>
<li>In the console run the line from the task.</li>
<li><code>document.querySelectorAll(&#39;.late&#39;).length</code></li>
<li>Look at the <code>li</code> of Martin in Elements, or <code>document.querySelectorAll(&#39;#list li&#39;)[1].dataset.phone</code>.</li>
<li>Select the button in the tree, then <code>$0.parentElement.className</code>.</li>
<li>Type into the field of the page, then run both lines.</li>
<li><code>document.querySelector(&#39;#day&#39;).textContent = &#39;Thursday&#39;</code></li>
<li><code>document.querySelector(&#39;#banner&#39;).remove()</code></li>
<li><code>document.querySelector(&#39;#handover&#39;).hidden = false</code></li>
<li>Three lines: createElement, textContent, append.</li>
<li>The loop from &quot;Build elements&quot;, with <code>things</code> and <code>mine</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the DOM is, and why it differs from the source</li>
<li>How the browser repairs careless HTML</li>
<li>How to find any element with a selector</li>
<li>How to read and change a page from the console</li>
<li>How scripts build pages</li>
</ul>
<h2 id="s-from-text-to-tree">From text to tree</h2>
<p>The browser reads the HTML and builds a <strong>tree</strong> of objects from it. This tree is called the <strong>DOM</strong>, the Document Object Model. What you see on the screen is drawn from the tree, not from the text.</p>
<pre><code>document
└─ html
   ├─ head
   │  └─ title
   └─ body
      ├─ header
      └─ main
         ├─ h1
         └─ ul
            ├─ li
            └─ li
</code></pre>
<p>Every box in the tree is a <strong>node</strong>. Elements are nodes, and so are pieces of text and comments. The words of a family describe where they stand: <code>ul</code> is the <strong>parent</strong> of both <code>li</code>, they are its <strong>children</strong>, and they are <strong>siblings</strong> of each other. Everything below an element is a <strong>descendant</strong>.</p>
<p>The panel <strong>Elements</strong> shows this tree as it is now. View page source shows the text as it came.</p>
<h2 id="s-why-source-and-page-differ">Why source and page differ</h2>
<p><strong>1. The browser repairs.</strong> HTML from people is full of small mistakes. The standard says exactly how each of them is repaired, so all browsers do the same:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>In the source</th>
<th>In the tree</th>
</tr>
</thead>
<tbody><tr>
<td>No <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> or <code>&lt;body&gt;</code></td>
<td>They are added</td>
</tr>
<tr>
<td><code>&lt;table&gt;&lt;tr&gt;</code></td>
<td><code>&lt;table&gt;&lt;tbody&gt;&lt;tr&gt;</code></td>
</tr>
<tr>
<td><code>&lt;li&gt;One&lt;li&gt;Two</code></td>
<td>Two <code>li</code>, each closed properly</td>
</tr>
<tr>
<td><code>&lt;p&gt;A&lt;div&gt;B&lt;/div&gt;</code></td>
<td>The <code>p</code> ends before the <code>div</code> begins</td>
</tr>
</tbody></table></div>
<p>This matters for security. A filter that looks for bad text sees the <strong>source</strong>. The browser acts on the <strong>tree</strong>. If the two understand a broken tag differently, something slips through.</p>
<p><strong>2. Scripts change the tree.</strong> Many pages arrive almost empty, and a script asks for the data and builds the rest. curl and simple scanners never see that part.</p>
<p><strong>3. You change it</strong>, in DevTools.</p>
<h2 id="s-find-an-element">Find an element</h2>
<p><code>document</code> is the object for the whole page. These two functions do nearly everything:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Call</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>document.querySelector(&#39;...&#39;)</code></td>
<td>The <strong>first</strong> element that fits, or <code>null</code></td>
</tr>
<tr>
<td><code>document.querySelectorAll(&#39;...&#39;)</code></td>
<td><strong>All</strong> of them, as a list. <code>.length</code> is their number</td>
</tr>
<tr>
<td><code>document.getElementById(&#39;list&#39;)</code></td>
<td>The element with this id. An older way</td>
</tr>
</tbody></table></div>
<p>The text in quotes is a <strong>selector</strong>, the same language that CSS uses:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Selector</th>
<th>Finds</th>
</tr>
</thead>
<tbody><tr>
<td><code>li</code></td>
<td>All elements <code>li</code></td>
</tr>
<tr>
<td><code>#list</code></td>
<td>The element with <code>id=&quot;list&quot;</code></td>
</tr>
<tr>
<td><code>.late</code></td>
<td>All with the class <code>late</code></td>
</tr>
<tr>
<td><code>input[name=&quot;price&quot;]</code></td>
<td>An <code>input</code> with this attribute</td>
</tr>
<tr>
<td><code>#list li</code></td>
<td>Every <code>li</code> somewhere inside <code>#list</code></td>
</tr>
<tr>
<td><code>ul &gt; li</code></td>
<td>An <code>li</code> directly under a <code>ul</code></td>
</tr>
</tbody></table></div>
<p>The next lab has more of them.</p>
<h2 id="s-read-and-change">Read and change</h2>
<pre><code>const day = document.querySelector(&#39;#day&#39;);
day.textContent                      &#39;Wednesday&#39;
day.textContent = &#39;Thursday&#39;;        changes the page at once
day.id                               &#39;day&#39;
day.className                        the classes, as one text
day.getAttribute(&#39;data-phone&#39;)       an attribute, as it stands in the HTML
day.dataset.phone                    the same for data-phone
day.setAttribute(&#39;title&#39;, &#39;Hi&#39;);
day.hidden = true;                   disappears
day.remove();                        is gone from the tree
</code></pre>
<p><strong>Attribute and property are not always the same.</strong> The attribute is what stood in the HTML. The property is the state now. For an <code>&lt;input value=&quot;Quay 1&quot;&gt;</code>, the property <code>value</code> follows your typing. The attribute stays <code>Quay 1</code>, because it is only the value for the beginning.</p>
<p><code>textContent</code> treats everything as plain text. There is also <code>innerHTML</code>, which reads its text as HTML. It is the source of the most common mistake in this field, and lab 12 belongs to it.</p>
<p>To move around: <code>parentElement</code>, <code>children</code>, <code>firstElementChild</code>, <code>lastElementChild</code>, <code>nextElementSibling</code>, <code>closest(&#39;form&#39;)</code>.</p>
<h2 id="s-the-console">The console</h2>
<p>In the panel <strong>Console</strong> you type JavaScript, and it runs inside the page. Each line answers with its value. The console has a few helpers that pages do not have:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Helper</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>$0</code></td>
<td>The element that is selected in Elements</td>
</tr>
<tr>
<td><code>$(&#39;...&#39;)</code>, <code>$$(&#39;...&#39;)</code></td>
<td>Short for querySelector, and for all of them as an array</td>
</tr>
<tr>
<td><code>$_</code></td>
<td>The last result</td>
</tr>
<tr>
<td><code>copy(x)</code></td>
<td>Puts x on the clipboard</td>
</tr>
<tr>
<td><code>clear()</code></td>
<td>Empties the console. Ctrl+L does it, too</td>
</tr>
</tbody></table></div>
<p>Arrow up brings the last line back. Shift+Enter makes a new line without running. While you type, the console offers names, and Tab takes the first one.</p>
<p><strong>A warning that every browser gives:</strong> never paste code into the console that a stranger sends you. It runs as you, with your session. This trick is called <strong>self-XSS</strong>. Real browsers refuse the first paste until you type <code>allow pasting</code>.</p>
<h2 id="s-build-elements">Build elements</h2>
<pre><code>const li = document.createElement(&#39;li&#39;);   make it, it is nowhere yet
li.textContent = &#39;14:00  Owen&#39;;            fill it
document.querySelector(&#39;#list&#39;).append(li);   put it into the tree
</code></pre>
<p><code>append</code> puts it at the end, <code>prepend</code> at the beginning. An element can only be in one place. If you append one that is already in the tree, it moves.</p>
<p>For many of them, a loop:</p>
<pre><code>for (const text of [&#39;one&#39;, &#39;two&#39;]) {
  const li = document.createElement(&#39;li&#39;);
  li.textContent = text;
  list.append(li);
}
</code></pre>
<p><code>for ... of</code> takes one text after the other. You will meet it again in lab 5.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction" target="_blank" rel="noopener noreferrer">MDN: Introduction to the DOM</a></li>
<li><a href="https://dom.spec.whatwg.org/" target="_blank" rel="noopener noreferrer">The DOM standard</a></li>
<li><a href="https://html.spec.whatwg.org/multipage/parsing.html" target="_blank" rel="noopener noreferrer">HTML standard: how browsers repair HTML</a></li>
<li><a href="https://developer.chrome.com/docs/devtools/console/utilities" target="_blank" rel="noopener noreferrer">Chrome DevTools: Console utilities</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"04-css-for-testers",title:"CSS as far as you need it",summary:"Style sheets decide what you see, and that makes them interesting. You read selectors, find out which rule wins, lift a grey layer off a button, and learn which hidden things are protected and which are only out of sight.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["css","selectors","specificity","display-none","z-index","overlay","devtools"],objectives:["Read and write selectors","Say which rule wins and why","Find everything that a style sheet hides","Tell a hidden control from a protected one"],standards:{owasp:["WSTG-CLNT-09"],cwe:["CWE-602","CWE-1021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","editor","terminal","files","guide"],open:["tide"],banner:!1,notify:{title:"From Paige: the yard page",body:"Two buttons on the yard page are only for the shift leader. Martin says they are blocked. One has a grey layer over it, the other one does not react. Please find out what blocks them: the server, or only paint.",icon:"tide"},web:{sites:["yard",{use:"mine",files:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Links with a mark</title>
  <link rel="stylesheet" href="links.css">
</head>
<body>
  <h1>Where does it go?</h1>
  <p><a href="/rules.html">House rules</a></p>
  <p><a href="https://docs.example/crane">Crane manual</a></p>
  <p class="old">This line is from last year.</p>
</body>
</html>
`,"links.css":`body { font-family: sans-serif; padding: 20px; }
a { color: navy; }
`}}],start:"https://yard.harbourline.lab/"},page:{probes:[{name:"veil",url:"^https://yard",expr:"(() => { const v = document.querySelector('.veil'); if (!v) return true; const c = getComputedStyle(v); return c.display === 'none' || c.visibility === 'hidden' || +c.zIndex < 0 || c.pointerEvents === 'none'; })()"},{name:"upper",url:"^https://yard",expr:"getComputedStyle(document.querySelector('.st')).textTransform === 'none'"},{name:"out",url:"^https://dev\\.",expr:"(() => { const [a, b] = document.querySelectorAll('a'); const x = getComputedStyle(a).color, y = getComputedStyle(b).color; return x !== y; })()"},{name:"old",url:"^https://dev\\.",expr:"getComputedStyle(document.querySelector('.old')).display === 'none'"}]}},checks:[{id:"wins",title:"Select the button **Release** in Elements. Several rules want to set its background. Which selector wins?",type:"answer_submitted",prompt:"Selector",accept:["#release","#release { background: #0f4c5c; }"],see:{t:"Which rule wins",id:"s-which-rule-wins"},near:[{k:"ans",v:".btn.danger",html:"Two classes are strong, but one id is stronger. Its <code>background</code> is struck through."},{k:"ans",v:"button",html:"It stands last in the file, but it has the smallest weight. Its <code>background</code> is struck through."}],hints:["In Elements, use the search field below the tree: <code>#release</code>.","In Styles, look for the only <code>background</code> without a line through it.","The winner is <strong>#release</strong>."],learnHtml:"The style sheet has a rule for <code>button</code>, one for <code>.btn</code>, one for <code>.btn.danger</code> and one for the id. In Styles, the losers are struck through. The order in the file does not matter here, the weight does.",answer:{v:"#release"},titleHtml:"Select the button <strong>Release</strong> in Elements. Several rules want to set its background. Which selector wins?"},{id:"held",title:"In the console, count the rows whose attribute `data-state` is `held`",detail:"With one selector",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Selectors",id:"s-selectors"},near:[{k:"ans",v:"0",html:"Look at the quotes. If the outer ones are single, the inner ones must be double."}],hints:["<code>[data-state=&quot;held&quot;]</code> finds everything with this attribute and value.","In the console: <code>$$(&#39;tr[data-state=&quot;held&quot;]&#39;).length</code>","There are <strong>2</strong>."],learnHtml:"Square brackets ask for an attribute. This is how you pick rows by their state, without reading them one by one.",answer:{v:"2"},titleHtml:"In the console, count the rows whose attribute <code>data-state</code> is <code>held</code>",detailHtml:"With one selector"},{id:"pdf",title:"How many links on the page **end** in `.pdf`? One selector can do it",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Selectors",id:"s-selectors"},near:[{k:"ans",v:"3",html:"Three in the table, and one more in the menu at the top."},{k:"ans",v:"5",html:"One of the lists is not a file with this ending. Let the selector decide."}],hints:["<code>a[href$=&quot;.pdf&quot;]</code>","In the console: <code>$$(&#39;a[href$=&quot;.pdf&quot;]&#39;).length</code>. The menu counts, too.","There are <strong>4</strong>."],learnHtml:"<code>$=</code> means &quot;ends with&quot;. It is one of three little signs that make attribute selectors so useful. The other two are <code>^=</code> for the beginning and <code>*=</code> for &quot;contains&quot;.",answer:{v:"4"},titleHtml:"How many links on the page <strong>end</strong> in <code>.pdf</code>? One selector can do it"},{id:"upper",title:"The states are shown in capital letters. In **Styles**, untick the property that does it",type:"simulated_state",condition:"probe.upper == true",see:{t:"Work with the Styles pane",id:"s-work-with-the-styles-pane"},near:[{k:"if",cond:"dev.style",html:"You changed something. The property for this task is <code>text-transform</code>, in the rule <code>.st</code>."}],hints:["Select one of the cells with the class <code>st</code>. In Styles, find the rule <code>.st</code>.","Untick the box in front of <code>text-transform: uppercase</code>."],learnHtml:"The word in the source is <code>free</code>, in small letters. The style sheet only paints it large. When you search a page for a text, remember that the source can look different.",answer:{steps:["Untick the box in front of <code>text-transform: uppercase</code>."]},titleHtml:"The states are shown in capital letters. In <strong>Styles</strong>, untick the property that does it"},{id:"layer",title:"Something lies over the button **Release**. Which `z-index` does this layer have?",type:"answer_submitted",prompt:"Number",accept:["40"],see:{t:"Layers",id:"s-layers"},near:[{k:"ans",v:"9999",html:"That is the number of pixels in another rule. Select the grey layer, and read <code>z-index</code>."}],hints:["The arrow at the left end of the DevTools lets you select an element by a click in the page. Click the grey layer.","The class is <code>veil</code>. Read <code>z-index</code> in Styles.","It is <strong>40</strong>."],learnHtml:"The words &quot;Only for the shift leader&quot; stand on an element of their own. It lies exactly over the button, because its number is higher.",answer:{v:"40"},titleHtml:"Something lies over the button <strong>Release</strong>. Which <code>z-index</code> does this layer have?"},{id:"lift",title:"Take the layer away, in Styles or in the tree",type:"simulated_state",condition:"probe.veil == true",see:{t:"Layers",id:"s-layers"},near:[{k:"if",cond:"probe.veil == false",html:"The layer still catches the clicks. <code>display: none</code> in the rule <code>.veil</code> makes it disappear."}],hints:["In the rule <code>.veil</code>, click the value <code>grid</code> behind <code>display</code>, type <code>none</code>, and press Enter.","Or select the element in the tree and press the key Delete."],learnHtml:"Any of the seven ways to hide something works in your favour, too. Or you delete the element.",answer:{steps:["Or select the element in the tree and press the key Delete."]},titleHtml:"Take the layer away, in Styles or in the tree"},{id:"release",title:"Press **Release**. Does the server object?",type:"simulated_state",condition:"sentLike(/^browser\\S* POST https:\\/\\/yard\\.harbourline\\.lab\\/release 200/)",see:{t:"Hidden is not protected",id:"s-hidden-is-not-protected"},near:[{k:"if",cond:"probe.veil == true",html:"The layer is gone. Press <strong>Release</strong> in the page. If you have reloaded, the layer is back."}],hints:["The button is free now. Press it.","The answer is a page with the word Released."],learnHtml:"This is the real test. The page wanted to stop you. What does the server want? Only its answer counts in a report.",answer:{steps:["The answer is a page with the word Released."]},titleHtml:"Press <strong>Release</strong>. Does the server object?"},{id:"gate",title:"Back on the page: the button **Open gate 3** does not react. Find out why, switch it on, and press it. Which status does the server answer?",type:"answer_submitted",prompt:"Status",accept:["403","403 forbidden"],see:{t:"Hidden is not protected",id:"s-hidden-is-not-protected"},near:[{k:"ans",v:"200",html:"That was the other button. Press Open gate 3, and look at its line in Network."},{k:"ans",v:"404",html:"That would mean that the page does not exist. Look at the line <code>gate</code> in Network."}],hints:["Go back to the yard page and select <code>#gate</code>. The rule <code>.off</code> has two declarations.","Untick <code>pointer-events: none</code>, press the button, and read the status in the panel Network.","The server answers <strong>403</strong>."],learnHtml:"This button is visible, but the mouse goes through it. One declaration does that. Switch it off, and ask the server again.",answer:{v:"403"},titleHtml:"Back on the page: the button <strong>Open gate 3</strong> does not react. Find out why, switch it on, and press it. Which status does the server answer?"},{id:"staff",title:"One paragraph is switched off with `display: none`. What is the code for the radio?",type:"answer_submitted",prompt:"Code",accept:["HERON 44"],see:{t:"Seven ways to hide something",id:"s-seven-ways-to-hide-something"},near:[{k:"ans",v:"HERON",html:"Almost. The number belongs to it."}],hints:["In the tree, look for a paragraph with the class <code>staff</code>. Or search for <code>radio</code> in the field below the tree.","The text ends with a bird and a number.","The code is <strong>HERON 44</strong>."],learnHtml:"Somebody wanted to keep a note at hand and switched it off for visitors. It is sent to every one of them.",answer:{v:"HERON 44"},titleHtml:"One paragraph is switched off with <code>display: none</code>. What is the code for the radio?"},{id:"ghost",title:"One link in the bar at the top is there, but fully transparent. Where does it lead?",type:"answer_submitted",prompt:"Path",accept:["/yard/export.csv","https://yard.harbourline.lab/yard/export.csv"],see:{t:"Seven ways to hide something",id:"s-seven-ways-to-hide-something"},near:[{k:"ans",v:"/plan.pdf",html:"This one you can see. Look for the link with the class <code>ghost</code>."}],hints:["Look into the <code>&lt;nav&gt;</code> at the top of the tree. There are three links, and you see two.","The class is <code>ghost</code>, and the address stands in <code>href</code>.","It leads to <strong>/yard/export.csv</strong>."],learnHtml:"A transparent element takes space and can even be clicked. Move the mouse to the right of the word Plan, and the pointer changes.",answer:{v:"/yard/export.csv"},titleHtml:"One link in the bar at the top is there, but fully transparent. Where does it lead?"},{id:"trap",title:"One field of the form is pushed out of the screen, 9999 pixels to the left. What is its `name`?",detail:"The comment in the style sheet says what it is for",type:"answer_submitted",prompt:"Name",accept:["website"],see:{t:"Seven ways to hide something",id:"s-seven-ways-to-hide-something"},near:[{k:"ans",v:"text",html:"This one is visible. Look for the class <code>trap</code>."},{k:"ans",v:"trap",html:"That is the class of the label. The task asks for the <code>name</code> of the field in it."}],hints:["The style sheet moves the class <code>trap</code> to <code>left: -9999px</code>.","Find the label with this class in the form at the end of the page. Which <code>name</code> has the <code>input</code> in it?","The name is <strong>website</strong>."],learnHtml:"This is one of the honest uses. If you ever write a program that fills in forms, this field will give you away.",answer:{v:"website"},titleHtml:"One field of the form is pushed out of the screen, 9999 pixels to the left. What is its <code>name</code>?",detailHtml:"The comment in the style sheet says what it is for"},{id:"write",title:"In `~/site/links.css`, give every link that begins with `https://` a colour of its own",detail:"`https://dev.harbourline.lab/`. The other link must keep its colour",type:"simulated_state",condition:"probe.out == true",see:{t:"Selectors",id:"s-selectors"},near:[{k:"if",cond:"has(/home/learner/site/links.css, /href\\^?=/)",html:"The rule is in the file. Load <code>https://dev.harbourline.lab/</code>. The sign for &quot;begins with&quot; is <code>^=</code>."},{k:"if",cond:"has(/home/learner/site/links.css, /a \\{ color",html:"(?!navy)/): Now all links have the new colour. Only those with <code>https://</code> should get it."}],hints:["The selector: an <code>a</code> whose <code>href</code> begins with <code>https://</code>.","<code>a[href^=&quot;https://&quot;] { color: crimson; }</code> on a new line of <code>~/site/links.css</code>. Save, then load <code>https://dev.harbourline.lab/</code>."],learnHtml:"A mark for links that leave the site is a good habit. Visitors see where they go before they click.",answer:{cmds:[`echo 'a[href^="https://"] { color: crimson; }' >> ~/site/links.css`]},titleHtml:"In <code>~/site/links.css</code>, give every link that begins with <code>https://</code> a colour of its own",detailHtml:"<code>https://dev.harbourline.lab/</code>. The other link must keep its colour"},{id:"hide",title:"In the same file, make everything with the class `old` disappear from the page",type:"simulated_state",condition:"probe.old == true",see:{t:"Seven ways to hide something",id:"s-seven-ways-to-hide-something"},near:[{k:"if",cond:"has(/home/learner/site/links.css, /^old/m)",html:"A class needs the dot: <code>.old</code>."},{k:"if",cond:"has(/home/learner/site/links.css, /\\.old/)",html:"The rule is in the file. Reload the page."}],hints:["A class is written with a dot. The property is <code>display</code>.","<code>.old { display: none; }</code>, save, reload."],learnHtml:"Now you hide something yourself, and you know what it is worth: it disappears for the eye, and stays in the page for everybody who looks.",answer:{cmds:["echo '.old { display: none; }' >> ~/site/links.css"]},titleHtml:"In the same file, make everything with the class <code>old</code> disappear from the page"}],flags:[],quiz:[{id:"q1",prompt:"`.btn { color: green }` stands below `#go { color: red }`. The button has both. Which colour does it get?",options:["Green, because it stands further down in the file","Green, because classes are read first","Red, because an id counts more than a class","Black, because they cancel each other"],correct:2,explanation:"First the weight of the selector counts, and an id outweighs any number of classes. The order only decides between rules of the same weight.",promptHtml:"<code>.btn { color: green }</code> stands below <code>#go { color: red }</code>. The button has both. Which colour does it get?",optionsHtml:["Green, because it stands further down in the file","Green, because classes are read first","Red, because an id counts more than a class","Black, because they cancel each other"],explHtml:"First the weight of the selector counts, and an id outweighs any number of classes. The order only decides between rules of the same weight."},{id:"q2",prompt:'What does the selector `tr[data-state="held"] a` find?',options:["Links inside rows with this attribute","Rows that contain a link","The first link that comes after a held row","Rows and links with this attribute"],correct:0,explanation:"The space means inside. The last part is what you get, the parts before it say where.",promptHtml:"What does the selector <code>tr[data-state=&quot;held&quot;] a</code> find?",optionsHtml:["Links inside rows with this attribute","Rows that contain a link","The first link that comes after a held row","Rows and links with this attribute"],explHtml:"The space means inside. The last part is what you get, the parts before it say where."},{id:"q3",prompt:"Which of these keeps a visitor from pressing a button?",options:["`display: none` on the button","None of them, only the server can refuse","A layer with a high z-index","`pointer-events: none` on the button in the style sheet"],correct:1,explanation:"All three only change what the browser draws and where it lets you click. The request behind the button can still be sent.",promptHtml:"Which of these keeps a visitor from pressing a button?",optionsHtml:["<code>display: none</code> on the button","None of them, only the server can refuse","A layer with a high z-index","<code>pointer-events: none</code> on the button in the style sheet"],explHtml:"All three only change what the browser draws and where it lets you click. The request behind the button can still be sent."},{id:"q4",prompt:"How do `display: none` and `opacity: 0` differ?",options:["Only opacity hides it from View source","There is no difference","display none deletes the element from the tree","With opacity it can still be clicked"],correct:3,explanation:"A transparent element is still there, takes space and receives clicks. That is what clickjacking uses. With display none there is no box at all, but the element stays in the tree.",promptHtml:"How do <code>display: none</code> and <code>opacity: 0</code> differ?",optionsHtml:["Only opacity hides it from View source","There is no difference","display none deletes the element from the tree","With opacity it can still be clicked"],explHtml:"A transparent element is still there, takes space and receives clicks. That is what clickjacking uses. With display none there is no box at all, but the element stays in the tree."},{id:"q5",prompt:'A form has a field that is moved far out of the screen, with `tabindex="-1"`. What is it for?',options:["It holds the password of the server","It is a mistake by the designer","It catches robots, which fill in everything","It speeds the form up"],correct:2,explanation:"Such a field is called a honeypot. People leave it empty, because they never see it. A simple robot does not notice the difference.",promptHtml:"A form has a field that is moved far out of the screen, with <code>tabindex=&quot;-1&quot;</code>. What is it for?",optionsHtml:["It holds the password of the server","It is a mistake by the designer","It catches robots, which fill in everything","It speeds the form up"],explHtml:"Such a field is called a honeypot. People leave it empty, because they never see it. A simple robot does not notice the difference."}],groups:[{title:"Read the rules",checks:["wins","held","pdf","upper"]},{title:"Lift the paint",checks:["layer","lift","release","gate"]},{title:"Out of sight",checks:["staff","ghost","trap"]},{title:"Write some",checks:["write","hide"]}],walk:`<ol>
<li>Click the arrow of the DevTools, then the button (or find <code>#release</code> in the tree). In Styles read the top rule with <code>background</code>.</li>
<li><code>$$(&#39;tr[data-state=&quot;held&quot;]&#39;).length</code> in the console.</li>
<li><code>$$(&#39;a[href$=&quot;.pdf&quot;]&#39;).length</code></li>
<li>Select a cell with the class <code>st</code>, and untick <code>text-transform</code>.</li>
<li>Click the arrow, then the grey layer. Styles shows <code>z-index</code>.</li>
<li>In the rule <code>.veil</code> change <code>display: grid</code> to <code>none</code>.</li>
<li>Press the button.</li>
<li>Go back. Select <code>#gate</code>, untick <code>pointer-events</code>, press the button, read the status in Network.</li>
<li>Find <code>.staff</code> in the tree.</li>
<li>Find the link with the class <code>ghost</code>.</li>
<li>Find the class <code>trap</code>.</li>
<li><code>a[href^=&quot;https://&quot;] { color: crimson; }</code></li>
<li><code>.old { display: none; }</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read a rule and its selector</li>
<li>Which rule wins when several want the same thing</li>
<li>Seven ways to hide something, and how to find each of them</li>
<li>Why layers and grey buttons are not protection</li>
</ul>
<h2 id="s-a-rule">A rule</h2>
<pre><code>.btn.danger {
  background: #c2412d;
  padding: 10px 18px;
}
</code></pre>
<p>The part before the bracket is the <strong>selector</strong>: which elements? The lines inside are <strong>declarations</strong>, each with a <strong>property</strong> and a <strong>value</strong>. CSS stands for Cascading Style Sheets.</p>
<p>You do not have to design pages. As a tester you need CSS for three things: to <strong>find</strong> elements with selectors, to understand <strong>why something is not visible</strong>, and to see whether a control is really blocked or only painted over.</p>
<h2 id="s-selectors">Selectors</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Selector</th>
<th>Finds</th>
</tr>
</thead>
<tbody><tr>
<td><code>a</code></td>
<td>Every <code>a</code></td>
</tr>
<tr>
<td><code>.btn</code></td>
<td>Everything with the class <code>btn</code></td>
</tr>
<tr>
<td><code>.btn.danger</code></td>
<td>Has <strong>both</strong> classes</td>
</tr>
<tr>
<td><code>#release</code></td>
<td>The element with this <code>id</code></td>
</tr>
<tr>
<td><code>[data-state=&quot;held&quot;]</code></td>
<td>Has this attribute with this value</td>
</tr>
<tr>
<td><code>[href]</code></td>
<td>Has the attribute, with any value</td>
</tr>
<tr>
<td><code>[href^=&quot;https://&quot;]</code></td>
<td>The value <strong>begins</strong> with this</td>
</tr>
<tr>
<td><code>[href$=&quot;.pdf&quot;]</code></td>
<td>The value <strong>ends</strong> with this</td>
</tr>
<tr>
<td><code>[href*=&quot;admin&quot;]</code></td>
<td>The value <strong>contains</strong> this</td>
</tr>
<tr>
<td><code>table a</code></td>
<td>An <code>a</code> anywhere <strong>inside</strong> a <code>table</code></td>
</tr>
<tr>
<td><code>ul &gt; li</code></td>
<td>An <code>li</code> <strong>directly</strong> under a <code>ul</code></td>
</tr>
<tr>
<td><code>h1 + p</code></td>
<td>The <code>p</code> right after an <code>h1</code></td>
</tr>
<tr>
<td><code>h1, h2</code></td>
<td>Both kinds</td>
</tr>
<tr>
<td><code>li:first-child</code>, <code>li:nth-child(3)</code></td>
<td>By position</td>
</tr>
<tr>
<td><code>input:checked</code>, <code>a:hover</code></td>
<td>By state</td>
</tr>
<tr>
<td><code>:not(.old)</code></td>
<td>Everything that is not this</td>
</tr>
</tbody></table></div>
<p>The same language works in <code>querySelectorAll</code>, in many test tools, and in programs that collect data from pages. In the console: <code>$$(&#39;a[href$=&quot;.pdf&quot;]&#39;).length</code>.</p>
<h2 id="s-which-rule-wins">Which rule wins</h2>
<p>Several rules can want to set the same property of one element. The browser decides in this order:</p>
<ol>
<li><code>!important</code> beats everything normal.</li>
<li><code>style=&quot;...&quot;</code> in the HTML beats the style sheets.</li>
<li>The <strong>weight</strong> of the selector, its <strong>specificity</strong>. Count three numbers: ids, then classes and attributes, then element names.</li>
<li>At the same weight, the rule that stands <strong>further down</strong>.</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Selector</th>
<th>Ids</th>
<th>Classes, attributes</th>
<th>Elements</th>
</tr>
</thead>
<tbody><tr>
<td><code>button</code></td>
<td>0</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td><code>.btn</code></td>
<td>0</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td><code>.btn.danger</code></td>
<td>0</td>
<td>2</td>
<td>0</td>
</tr>
<tr>
<td><code>#release</code></td>
<td>1</td>
<td>0</td>
<td>0</td>
</tr>
</tbody></table></div>
<p>One id beats any number of classes. In the pane <strong>Styles</strong> you see all rules for the selected element. The strongest stands at the top, and everything that lost is <strong>struck through</strong>. Hold the pointer over a selector to see its three numbers.</p>
<p>Some properties are <strong>inherited</strong> from the elements around, mostly those about text: <code>color</code>, <code>font</code>, <code>visibility</code>. A border or a background is not.</p>
<h2 id="s-work-with-the-styles-pane">Work with the Styles pane</h2>
<ul>
<li>Untick the box in front of a declaration: it is switched off.</li>
<li>Click a value: change it, Enter keeps it.</li>
<li>Click into an empty place of a rule: write a new declaration, for example <code>display: block</code>.</li>
<li>The name on the right leads to the file and the line.</li>
</ul>
<p><strong>Computed</strong> shows the final values and the box around the element: content, padding, border, margin. As with everything in DevTools, the change lives only in your browser until you reload.</p>
<h2 id="s-seven-ways-to-hide-something">Seven ways to hide something</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>How</th>
<th>Takes space</th>
<th>Can be clicked</th>
<th>In the source and the tree</th>
</tr>
</thead>
<tbody><tr>
<td><code>display: none</code>, or the attribute <code>hidden</code></td>
<td>No</td>
<td>No</td>
<td><strong>Yes</strong></td>
</tr>
<tr>
<td><code>visibility: hidden</code></td>
<td>Yes</td>
<td>No</td>
<td><strong>Yes</strong></td>
</tr>
<tr>
<td><code>opacity: 0</code></td>
<td>Yes</td>
<td><strong>Yes</strong></td>
<td><strong>Yes</strong></td>
</tr>
<tr>
<td>Moved out: <code>position: absolute; left: -9999px</code></td>
<td>No</td>
<td>With the keyboard</td>
<td><strong>Yes</strong></td>
</tr>
<tr>
<td>Same colour as the background, or size 0</td>
<td>Yes</td>
<td>Yes</td>
<td><strong>Yes</strong></td>
</tr>
<tr>
<td>Covered by another element with a higher <code>z-index</code></td>
<td>Yes</td>
<td>No</td>
<td><strong>Yes</strong></td>
</tr>
<tr>
<td><code>pointer-events: none</code></td>
<td>Visible, but the mouse goes through</td>
<td>No</td>
<td><strong>Yes</strong></td>
</tr>
</tbody></table></div>
<p>The last column is the point. Hidden things are <strong>sent</strong>. If something must not be known, it must not be in the page.</p>
<p>There are honest reasons for hiding. A menu that opens on a click. A text only for screen readers. Or a <strong>honeypot</strong>: a form field that people never see. A simple robot fills in everything, and gives itself away.</p>
<p>And there are dishonest ones. In <strong>clickjacking</strong>, a stranger&#39;s page puts yours on top of its own, fully transparent. You think that you press his button, and you press yours. The cure, <code>frame-ancestors</code>, was in the module about HTTP.</p>
<h2 id="s-layers">Layers</h2>
<p><code>position: absolute</code> takes an element out of the normal flow and puts it somewhere else. When elements overlap, the one with the higher <strong><code>z-index</code></strong> lies on top. The number only means something for elements that have a position.</p>
<p>A grey layer over a page is one such element. It is used for cookie questions, for &quot;please subscribe&quot;, and by people who believe that it blocks a button. You take it away in one second: <code>display: none</code> in Styles, or the key Delete in the tree.</p>
<p>If you want to know what lies on top at a certain place, use the arrow at the left end of the DevTools, and click there.</p>
<h2 id="s-hidden-is-not-protected">Hidden is not protected</h2>
<p>The yard page has two buttons for the shift leader:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Button</th>
<th>In the page</th>
<th>On the server</th>
</tr>
</thead>
<tbody><tr>
<td>Release</td>
<td>A layer over it</td>
<td>Nobody checks. <strong>Everybody can release containers</strong></td>
</tr>
<tr>
<td>Open gate 3</td>
<td><code>pointer-events: none</code></td>
<td>Checks the sign-in and answers 403</td>
</tr>
</tbody></table></div>
<p>From outside both look blocked. Only one of them is. You find out by asking the <strong>server</strong>: remove the paint, press the button, read the answer. This weakness is CWE-602, &quot;client-side enforcement of server-side security&quot;. Lab 11 goes on with it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors" target="_blank" rel="noopener noreferrer">MDN: CSS selectors</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity" target="_blank" rel="noopener noreferrer">MDN: Specificity</a></li>
<li><a href="https://www.w3.org/TR/selectors-4/" target="_blank" rel="noopener noreferrer">W3C: Selectors Level 4</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/602.html" target="_blank" rel="noopener noreferrer">CWE-602: Client-side enforcement of server-side security</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"05-javascript-values",title:"JavaScript 1: values and decisions",summary:"You have changed pages with single lines. Now you read and write small programs. Numbers, texts, comparisons, conditions and loops, and the odd corners of the language that attackers know better than most authors.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["javascript","values","types","operators","conditions","loops","strings","errors"],objectives:["Tell the types of values apart","Predict what plus and the two kinds of equals do","Read conditions and loops","Use an error message to find a mistake"],standards:{cwe:["CWE-697","CWE-481","CWE-835"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["pad","tide","guide"],open:["pad"],banner:!1,notify:{title:"From Martin: my first scripts",body:"These are the small programs from my first week. Some of them are wrong. You find them in the Script Pad, at the top left you choose the file. Press Run as often as you like. Nothing can break: they run in a box of their own, without a network.",icon:"pad"},page:{pad:{files:[{name:"1-greeting.js",id:"greeting",code:`const name = 'Mary';
const ships = 3;

// use the two values from above
const greeting = 'Good morning, NAME. SHIPS ships today.';
console.log(greeting);
`,tests:[{t:"greeting",want:"Good morning, Mary. 3 ships today."},{swap:["'Mary'","'Owen'"],t:"greeting",want:"Good morning, Owen. 3 ships today."}]},{name:"2-types.js",code:`console.log(typeof 42);
console.log(typeof '42');
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof [1, 2]);
`},{name:"3-order.js",id:"order",code:`// a form always gives texts, also when people type numbers
const boxes = '5';
const more = 10;

const total = boxes + more;
console.log('Boxes in total:', total);
`,tests:[{t:"total",want:15},{swap:["'5'","'70'"],t:"total",want:80}]},{name:"4-equal.js",code:`console.log(0 == '');
console.log(0 === '');
console.log(null == undefined);
console.log('10' < '9');
console.log(10 < 9);
`},{name:"5-door.js",id:"door",code:`let role = 'guest';
let open = false;

if (role = 'admin') {
  open = true;
}
console.log('Is the door open?', open);
`,tests:[{t:"open",want:!1},{swap:["let role = 'guest'","let role = 'admin'"],t:"open",want:!0}]},{name:"6-fee.js",id:"fee",code:`// up to 5 kg: 4 pounds. Up to 30 kg: 9 pounds. Heavier: 25 pounds
const kg = 18;
let fee = 0;

if (kg <= 5) {
  fee = 4;
}

console.log(kg, 'kg cost', fee, 'pounds');
`,tests:[{t:"fee",want:9},{swap:["kg = 18","kg = 5"],t:"fee",want:4},{swap:["kg = 18","kg = 30"],t:"fee",want:9},{swap:["kg = 18","kg = 31"],t:"fee",want:25}]},{name:"7-sum.js",id:"sum",code:`const weights = [12, 7, 30, 4];
let sum = 0;

// go through all weights and add them up

console.log('Together:', sum, 'kg');
`,tests:[{t:"sum",want:53},{swap:["[12, 7, 30, 4]","[1, 2, 3]"],t:"sum",want:6}]},{name:"8-number.js",id:"number",code:`// people type container numbers in every possible way
const typed = '  hlxu 204118-5 ';

// wanted: HLXU2041185
const clean = typed;
console.log('[' + clean + ']');
`,tests:[{t:"clean",want:"HLXU2041185"},{swap:["'  hlxu 204118-5 '","'HLXU 330071-2'"],t:"clean",want:"HLXU3300712"}]},{name:"9-berth.js",id:"berth",code:`// berth 0 exists: it is the old pier
const berth = 0;

const shown = berth || 'not known';
console.log('Berth:', shown);
`,tests:[{t:"shown",want:0},{swap:["berth = 0","berth = null"],t:"shown",want:"not known"},{swap:["berth = 0","berth = 4"],t:"shown",want:4}]},{name:"10-crane.js",id:"crane",code:`let height = 20;

while (height > 0) {
  console.log('Down, now at', height);
  height + 5;
}
console.log('The crane is down');
`,tests:[{out:"The crane is down"},{t:"height <= 0",want:!0}]},{name:"11-broken.js",code:`const stock = 120;
const sold = 45;

stock = stock - sold;
console.log('Left:', stock);
`},{name:"12-read.js",code:`const codes = ['A7', 'B2', 'C9', 'B8'];
let result = '';

for (const code of codes) {
  if (code.startsWith('B')) {
    continue;
  }
  result += code[1];
}
// console.log(result);
`}]}}},checks:[{id:"greeting",title:"`1-greeting.js`: let `greeting` use the values of `name` and `ships`, instead of the words in capitals",type:"simulated_state",condition:"pad.greeting",see:{t:"Kinds of values",id:"s-kinds-of-values"},near:[{k:"if",cond:"pad.said ~ /\\$\\{/",html:"You see the signs instead of the values. That happens with ordinary quotes. It has to be backticks."},{k:"if",cond:"pad.error ~ /not defined/",html:"The names are <code>name</code> and <code>ships</code>, in small letters, inside <code>${ }</code>."},{k:"if",cond:"pad.ran == 1-greeting.js",html:"Run it again after each change, and compare your sentence with the check below the console."}],hints:["A template string needs backticks instead of the quotes. On many keyboards the backtick is left of the 1.","<code>${name}</code> stands for the value of <code>name</code>.","<code>const greeting = `Good morning, ${name}. ${ships} ships today.`;</code>, then Run."],learnHtml:"The program has the name and the number, but the sentence does not use them. A template string puts values into a text. You will see this in every modern script.",answer:{steps:["<code>const greeting = `Good morning, ${name}. ${ships} ships today.`;</code>, then Run."]},titleHtml:"<code>1-greeting.js</code>: let <code>greeting</code> use the values of <code>name</code> and <code>ships</code>, instead of the words in capitals"},{id:"types",title:"Run `2-types.js`. Which type has `'42'`, with quotes?",type:"answer_submitted",prompt:"Type",accept:["string"],see:{t:"Kinds of values",id:"s-kinds-of-values"},near:[{k:"ans",v:"number",html:"That is the first line, without the quotes. Look at the second line."},{k:"ans",v:"text",html:"That is what it is. JavaScript has its own word for it, in the second line."}],hints:["Choose <code>2-types.js</code> at the top left, and press Run.","Six lines, six answers. The one for <code>&#39;42&#39;</code> is the second.","The type is <strong>string</strong>."],learnHtml:"Quotes make the difference. <code>42</code> is a number that you can calculate with. <code>&#39;42&#39;</code> is a text of two characters. On the screen they look the same.",answer:{v:"string"},titleHtml:"Run <code>2-types.js</code>. Which type has <code>&#39;42&#39;</code>, with quotes?"},{id:"null",title:"The same file has a famous mistake of the language: what does it call the type of `null`?",type:"answer_submitted",prompt:"Type",accept:["object"],see:{t:"Kinds of values",id:"s-kinds-of-values"},near:[{k:"ans",v:"null",html:"That would be the sensible answer. Look at the fifth line of the output."},{k:"ans",v:"undefined",html:"That is the line above. <code>null</code> is the fifth."}],hints:["It is the fifth line.","Arrays get the same answer in the sixth line.","It says <strong>object</strong>."],learnHtml:"<code>null</code> is a simple value that means &quot;nothing on purpose&quot;. The answer of <code>typeof</code> is a mistake from the first version of the language, in 1995. A repair would break old pages, so it stays.",answer:{v:"object"},titleHtml:"The same file has a famous mistake of the language: what does it call the type of <code>null</code>?"},{id:"order",title:"`3-order.js` says that 5 and 10 make 510. Repair `total`",type:"simulated_state",condition:"pad.order",see:{t:"Plus, and why it surprises",id:"s-plus-and-why-it-surprises"},near:[{k:"if",cond:"pad.said ~ /510/",html:"It still joins the two. <code>Number(boxes)</code> makes a number out of the text."},{k:"if",cond:"pad.said ~ /NaN/",html:"<code>NaN</code> means that the conversion got something strange. Put only <code>boxes</code> into the brackets."}],hints:["Before the calculation, the text has to become a number.","<code>const total = Number(boxes) + more;</code>"],learnHtml:"The form gave the text <code>&#39;5&#39;</code>. Plus sees a text and joins instead of adding. In real shops this mistake makes strange totals.",answer:{steps:["<code>const total = Number(boxes) + more;</code>"]},titleHtml:"<code>3-order.js</code> says that 5 and 10 make 510. Repair <code>total</code>"},{id:"equal",title:"Run `4-equal.js`. `0 == ''` is true. What does `0 === ''` give?",type:"answer_submitted",prompt:"Value",accept:["false"],see:{t:"Comparing",id:"s-comparing"},near:[{k:"ans",v:"true",html:"That is the first line, with two equals signs."}],hints:["Run <code>4-equal.js</code>. The second line answers it.","The answer is <strong>false</strong>."],learnHtml:"Two equals signs convert until something fits. Three compare what is there. The number 0 and an empty text are not the same thing.",answer:{v:"false"},titleHtml:"Run <code>4-equal.js</code>. <code>0 == &#39;&#39;</code> is true. What does <code>0 === &#39;&#39;</code> give?"},{id:"door",title:"`5-door.js` opens the door for a guest. One character is missing. Repair it",type:"simulated_state",condition:"pad.door",see:{t:"Comparing",id:"s-comparing"},near:[{k:"if",cond:"pad.error ~ /constant/",html:"Leave <code>let role</code> as it is. The mistake is in the condition of the <code>if</code>."},{k:"if",cond:"pad.said ~ /true/",html:"The door is still open for the guest. Look at the sign between <code>role</code> and <code>&#39;admin&#39;</code>."}],hints:["<code>=</code> stores a value. What compares?","<code>if (role === &#39;admin&#39;) {</code>"],learnHtml:"Read the condition slowly. It does not ask whether the role is admin. It makes the role admin. A mistake of one character opens the door for everybody.",answer:{steps:["<code>if (role === &#39;admin&#39;) {</code>"]},titleHtml:"<code>5-door.js</code> opens the door for a guest. One character is missing. Repair it"},{id:"fee",title:"`6-fee.js`: add the two missing cases for the fee",type:"simulated_state",condition:"pad.fee",see:{t:"Decisions",id:"s-decisions"},near:[{k:"if",cond:"pad.said ~ /cost 25/",html:"18 kg are not more than 30. Does your first case end before the next one begins?"},{k:"if",cond:"pad.error ~ /Unexpected/",html:"A bracket is missing or one too many. Count <code>{</code> and <code>}</code>."}],hints:["After the closing bracket, <code>else if (...) { ... }</code> adds the next case.","Then <code>else { ... }</code> for everything that is left.","<code>} else if (kg &lt;= 30) { fee = 9; } else { fee = 25; }</code>"],learnHtml:"The comment at the top is the rule, and the program knows only a third of it. Mind the borders: exactly 30 kg still costs 9 pounds. Borders are where testers look first.",answer:{steps:["<code>} else if (kg &lt;= 30) { fee = 9; } else { fee = 25; }</code>"]},titleHtml:"<code>6-fee.js</code>: add the two missing cases for the fee"},{id:"sum",title:"`7-sum.js`: add up all weights with a loop",type:"simulated_state",condition:"pad.sum",see:{t:"Loops",id:"s-loops"},near:[{k:"if",cond:"pad.said ~ /Together. (12|7|30|4) kg/",html:"Only one weight has arrived. <code>sum = w</code> stores, <code>sum += w</code> adds."},{k:"if",cond:"pad.said ~ /Together. 0 kg/",html:"The loop is missing, or it stands below the line that prints."}],hints:["<code>for (const w of weights) { ... }</code> gives you one weight after the other.","Inside: <code>sum += w;</code>"],learnHtml:"A loop does the same for every value in the list. The variable <code>sum</code> starts at 0 and grows with each round.",answer:{steps:["Inside: <code>sum += w;</code>"]},titleHtml:"<code>7-sum.js</code>: add up all weights with a loop"},{id:"number",title:"`8-number.js`: make `HLXU2041185` out of what people type",type:"simulated_state",condition:"pad.number",see:{t:"Working with text",id:"s-working-with-text"},near:[{k:"if",cond:"pad.said ~ /\\[hlxu/",html:"The letters are still small. <code>.toUpperCase()</code> gives a new text, so store the result in <code>clean</code>."},{k:"if",cond:"pad.said ~ /\\[HLXU \\d/",html:"There is still a space in the middle. <code>trim</code> only cleans the ends. Use <code>replaceAll(&#39; &#39;, &#39;&#39;)</code>."},{k:"if",cond:"pad.said ~ /\\[HLXU2\\d+-/",html:"Only the dash is left. <code>.replaceAll(&#39;-&#39;, &#39;&#39;)</code>"}],hints:["Three things: capital letters, no spaces, no dash.","<code>.toUpperCase()</code> and <code>.replaceAll(&#39; &#39;, &#39;&#39;)</code>. The dash works in the same way.","<code>const clean = typed.toUpperCase().replaceAll(&#39; &#39;, &#39;&#39;).replaceAll(&#39;-&#39;, &#39;&#39;);</code>"],learnHtml:"Never store what people type without cleaning it. Otherwise the same container has five names. This is also the first step before every check of a value.",answer:{steps:["<code>const clean = typed.toUpperCase().replaceAll(&#39; &#39;, &#39;&#39;).replaceAll(&#39;-&#39;, &#39;&#39;);</code>"]},titleHtml:"<code>8-number.js</code>: make <code>HLXU2041185</code> out of what people type"},{id:"berth",title:"`9-berth.js` says that berth 0 is not known. Repair it with one other operator",type:"simulated_state",condition:"pad.berth",see:{t:"True and false",id:"s-true-and-false"},near:[{k:"if",cond:"pad.said ~ /not known/",html:"0 is still treated as empty. Replace <code>||</code> with <code>??</code>."}],hints:["Two question marks instead of two lines.","<code>const shown = berth ?? &#39;not known&#39;;</code>"],learnHtml:"0 counts as false, so <code>||</code> jumps to the right side. But here 0 is the number of a real place. The newer operator only looks for &quot;nothing there&quot;.",answer:{steps:["<code>const shown = berth ?? &#39;not known&#39;;</code>"]},titleHtml:"<code>9-berth.js</code> says that berth 0 is not known. Repair it with one other operator"},{id:"crane",title:"Run `10-crane.js`. It never ends, and the pad has to stop it. Repair it",type:"simulated_state",condition:"pad.crane",see:{t:"Loops",id:"s-loops"},near:[{k:"if",cond:"pad.loop",html:"The pad had to stop it. In every round, <code>height</code> must become smaller: <code>height -= 5;</code>"}],hints:["<code>height + 5;</code> calculates something and throws it away. And the crane should go down.","<code>height -= 5;</code> or <code>height = height - 5;</code>"],learnHtml:"The condition says: as long as the height is above 0. Does the height ever change? Look at what the line in the loop does with its result.",answer:{steps:["<code>height -= 5;</code> or <code>height = height - 5;</code>"]},titleHtml:"Run <code>10-crane.js</code>. It never ends, and the pad has to stop it. Repair it"},{id:"broken",title:"Run `11-broken.js`. Which line does the error message name?",type:"answer_submitted",prompt:"Line",accept:["4","line 4"],see:{t:"When it goes wrong",id:"s-when-it-goes-wrong"},near:[{k:"ans",v:"1",html:"There the constant is made, and that is allowed. The message names the line in which it is changed."},{k:"ans",v:"5",html:"This line never runs, because the program has already stopped."}],hints:["Run <code>11-broken.js</code>. The line stands at the right end of the message, and is marked on the left.","It is line <strong>4</strong>."],learnHtml:"The message names the kind of mistake, says what is wrong, and gives the line. People who read all three parts find most mistakes in a minute.",answer:{v:"4"},titleHtml:"Run <code>11-broken.js</code>. Which line does the error message name?"},{id:"read",title:"`12-read.js`: read it first, and work out what `result` is at the end. Then take away the two slashes in the last line and run it",type:"answer_submitted",prompt:"Value",accept:["79"],see:{t:"Loops",id:"s-loops"},near:[{k:"ans",v:"16",html:"The characters are texts, so <code>+=</code> joins them. Nothing is added up."},{k:"ans",v:"7928",html:"The codes with B are left out. <code>continue</code> jumps over them."},{k:"ans",v:"AC",html:"<code>code[0]</code> would be the letter. The program takes <code>code[1]</code>."}],hints:["<code>continue</code> jumps to the next code. So nothing happens for <code>B2</code> and <code>B8</code>.","<code>code[1]</code> is the second character, because counting begins with 0. <code>+=</code> joins texts.","From A7 comes 7, from C9 comes 9. Together <strong>79</strong>."],learnHtml:"Reading a program means: be the computer. Take a sheet of paper, write down the value of <code>result</code>, and go through the list, code by code.",answer:{v:"79"},titleHtml:"<code>12-read.js</code>: read it first, and work out what <code>result</code> is at the end. Then take away the two slashes in the last line and run it"}],flags:[],quiz:[{id:"q1",prompt:"What does `'7' + 1` give?",options:["An error","NaN","`'71'`","8"],correct:2,explanation:"With a text on one side, plus joins texts. Minus, times and divided by turn texts into numbers first: `'7' - 1` is 6.",promptHtml:"What does <code>&#39;7&#39; + 1</code> give?",optionsHtml:["An error","NaN","<code>&#39;71&#39;</code>","8"],explHtml:"With a text on one side, plus joins texts. Minus, times and divided by turn texts into numbers first: <code>&#39;7&#39; - 1</code> is 6."},{id:"q2",prompt:"Which of these counts as false in an `if`?",options:["`'0'`","`[]`","`''`","`'false'`"],correct:2,explanation:"Only false, 0, an empty text, null, undefined and NaN count as false. A text with something in it is true, whatever it says. An empty array is true as well.",promptHtml:"Which of these counts as false in an <code>if</code>?",optionsHtml:["<code>&#39;0&#39;</code>","<code>[]</code>","<code>&#39;&#39;</code>","<code>&#39;false&#39;</code>"],explHtml:"Only false, 0, an empty text, null, undefined and NaN count as false. A text with something in it is true, whatever it says. An empty array is true as well."},{id:"q3",prompt:"What is the difference between `=` and `===`?",options:["Both compare, `===` is faster","`=` stores a value, `===` compares","`===` stores a value for good","`=` compares numbers, `===` compares texts"],correct:1,explanation:"A single one inside an `if` is nearly always a mistake: it changes the variable, and the result counts as the answer.",promptHtml:"What is the difference between <code>=</code> and <code>===</code>?",optionsHtml:["Both compare, <code>===</code> is faster","<code>=</code> stores a value, <code>===</code> compares","<code>===</code> stores a value for good","<code>=</code> compares numbers, <code>===</code> compares texts"],explHtml:"A single one inside an <code>if</code> is nearly always a mistake: it changes the variable, and the result counts as the answer."},{id:"q4",prompt:"A script says `x || 'none'`. For which x does it give the wrong result, if 0 is a real value?",options:["undefined","1","0","null"],correct:2,explanation:"`||` takes the right side for everything that counts as false, also for 0. `??` only does it for null and undefined.",promptHtml:"A script says <code>x || &#39;none&#39;</code>. For which x does it give the wrong result, if 0 is a real value?",optionsHtml:["undefined","1","0","null"],explHtml:"<code>||</code> takes the right side for everything that counts as false, also for 0. <code>??</code> only does it for null and undefined."},{id:"q5",prompt:"A program prints `NaN`. What has probably happened?",options:["It calculated with something that is not a number","The network was down","A variable with this name was declared twice in the file","A loop did not end"],correct:0,explanation:"NaN means Not a Number. `Number('five')` gives it, and every calculation with it gives NaN again.",promptHtml:"A program prints <code>NaN</code>. What has probably happened?",optionsHtml:["It calculated with something that is not a number","The network was down","A variable with this name was declared twice in the file","A loop did not end"],explHtml:"NaN means Not a Number. <code>Number(&#39;five&#39;)</code> gives it, and every calculation with it gives NaN again."}],groups:[{title:"Values and their types",checks:["greeting","types","null","order","equal"]},{title:"Decisions and loops",checks:["door","fee","sum","number","berth","crane"]},{title:"Read",checks:["broken","read"]}],walk:`<ol>
<li>In <code>1-greeting.js</code> use backticks: <code>\`Good morning, \${name}. \${ships} ships today.\`</code></li>
<li>Run <code>2-types.js</code> and read the second line.</li>
<li>Read the fifth line.</li>
<li>In <code>3-order.js</code>: <code>Number(boxes) + more</code>.</li>
<li>Run <code>4-equal.js</code> and read the second line.</li>
<li>In <code>5-door.js</code>: <code>role === &#39;admin&#39;</code>.</li>
<li>In <code>6-fee.js</code> add <code>else if (kg &lt;= 30)</code> and <code>else</code>.</li>
<li>In <code>7-sum.js</code>: <code>for (const w of weights) { sum += w; }</code></li>
<li>In <code>8-number.js</code> chain <code>toUpperCase</code> and <code>replaceAll</code>, twice.</li>
<li>In <code>9-berth.js</code> replace <code>||</code> with <code>??</code>.</li>
<li>In <code>10-crane.js</code>: <code>height -= 5;</code></li>
<li>Run <code>11-broken.js</code> and read the number at the right end of the message.</li>
<li>In <code>12-read.js</code>, go through the loop with a pencil. Then check.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The kinds of values, and how to name them</li>
<li>What the operators do, and where JavaScript surprises people</li>
<li>How to read conditions and loops</li>
<li>How to read an error message</li>
</ul>
<h2 id="s-a-program">A program</h2>
<pre><code>const price = 12.5;            // a value gets a name
const pieces = 4;
let sum = price * pieces;      // calculate
sum = sum + 3;                 // change
console.log(&#39;Total:&#39;, sum);    // show it: Total: 53
</code></pre>
<p>A program is a list of <strong>statements</strong>. The browser runs them from top to bottom. A <code>;</code> ends a statement. Everything after <code>//</code> is a comment, and so is everything between <code>/*</code> and <code>*/</code>.</p>
<p><code>console.log(...)</code> writes into the console. It is the most used tool to understand a program: put it anywhere, and see what a value is at that moment.</p>
<p>In this lab you work in the <strong>Script Pad</strong>. Choose a file, change it, press Run (or Ctrl+Enter). The program runs for real, in a box without a network and without a page. If it does not end, the pad stops it. Many files have checks below the console. When they are all green, the task is done.</p>
<h2 id="s-names-for-values">Names for values</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>const</code></td>
<td>This name always means the same value. Take this one first</td>
</tr>
<tr>
<td><code>let</code></td>
<td>The value can change later</td>
</tr>
<tr>
<td><code>var</code></td>
<td>The old word. It behaves strangely in blocks. You will read it in old scripts</td>
</tr>
</tbody></table></div>
<p>Names may contain letters, digits, <code>_</code> and <code>$</code>. Capital and small letters are different: <code>total</code> is not <code>Total</code>.</p>
<h2 id="s-kinds-of-values">Kinds of values</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Examples</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>number</code></td>
<td><code>42</code>, <code>0.5</code>, <code>-3</code></td>
<td>Whole numbers and fractions are the same type. <code>NaN</code> means &quot;not a number&quot;</td>
</tr>
<tr>
<td><code>string</code></td>
<td><code>&#39;text&#39;</code>, <code>&quot;text&quot;</code>, <code>\`text\`</code></td>
<td>A text. The three kinds of quotes</td>
</tr>
<tr>
<td><code>boolean</code></td>
<td><code>true</code>, <code>false</code></td>
<td>The result of a comparison</td>
</tr>
<tr>
<td><code>undefined</code></td>
<td><code>undefined</code></td>
<td>Nothing has been stored yet</td>
</tr>
<tr>
<td><code>null</code></td>
<td><code>null</code></td>
<td>Somebody says on purpose: nothing</td>
</tr>
<tr>
<td><code>object</code></td>
<td><code>{ name: &#39;Mary&#39; }</code>, <code>[1, 2]</code></td>
<td>Collections. The subject of the next lab</td>
</tr>
</tbody></table></div>
<p><code>typeof x</code> tells the type. It has one famous mistake from 1995 that can never be repaired, because old pages depend on it: <code>typeof null</code> says <code>object</code>.</p>
<p>A <strong>template string</strong> stands between backticks, and <code>\${...}</code> puts a value into it:</p>
<pre><code>const text = \`Good morning, \${name}. \${ships} ships today.\`;
</code></pre>
<h2 id="s-plus-and-why-it-surprises">Plus, and why it surprises</h2>
<pre><code>5 + 10          15
&#39;5&#39; + 10        &#39;510&#39;       with a text on one side, plus joins
&#39;5&#39; - 2         3           minus turns the text into a number
Number(&#39;5&#39;)     5           the clean way
Number(&#39;five&#39;)  NaN
Number(&#39;&#39;)      0           careful
parseInt(&#39;12px&#39;)  12        reads as far as it can
</code></pre>
<p>Everything that comes from a form, from an address or from storage is a <strong>text</strong>. If a program calculates with it, somebody must turn it into a number first. When you test a form, try <code>5</code>, <code>05</code>, <code>5e3</code>, <code>-1</code>, an empty field and a word. Forgotten conversions show up quickly.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Operator</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>+ - * /</code></td>
<td>The four you know</td>
</tr>
<tr>
<td><code>%</code></td>
<td>The rest of a division: <code>7 % 3</code> is 1</td>
</tr>
<tr>
<td><code>**</code></td>
<td>Power: <code>2 ** 8</code> is 256</td>
</tr>
<tr>
<td><code>x += 3</code></td>
<td>Short for <code>x = x + 3</code></td>
</tr>
<tr>
<td><code>x++</code></td>
<td>Adds 1</td>
</tr>
</tbody></table></div>
<h2 id="s-comparing">Comparing</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Meaning</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>===</code></td>
<td>Same type and same value</td>
<td><code>1 === &#39;1&#39;</code> is false</td>
</tr>
<tr>
<td><code>!==</code></td>
<td>Not the same</td>
<td></td>
</tr>
<tr>
<td><code>==</code></td>
<td>Same after converting</td>
<td><code>1 == &#39;1&#39;</code> is true, <code>0 == &#39;&#39;</code> is true, <code>null == undefined</code> is true</td>
</tr>
<tr>
<td><code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code></td>
<td>Order</td>
<td><code>10 &lt; 9</code> is false, but <code>&#39;10&#39; &lt; &#39;9&#39;</code> is true: texts are compared letter by letter</td>
</tr>
</tbody></table></div>
<p><strong>Use <code>===</code>.</strong> The conversions of <code>==</code> follow rules that nobody remembers, and checks for passwords and roles have been bypassed because of them.</p>
<p><strong><code>=</code> is not a comparison.</strong> It stores. <code>if (role = &#39;admin&#39;)</code> makes everybody an admin and then says yes. The number for this mistake is CWE-481.</p>
<p>Combine: <code>a &amp;&amp; b</code> (both), <code>a || b</code> (at least one), <code>!a</code> (not).</p>
<h2 id="s-true-and-false">True and false</h2>
<p>An <code>if</code> accepts any value. These count as <strong>false</strong>: <code>false</code>, <code>0</code>, <code>&#39;&#39;</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code>. Everything else counts as true, also <code>&#39;0&#39;</code>, <code>&#39;false&#39;</code> and <code>[]</code>.</p>
<p><code>||</code> and <code>??</code> give a value, not only yes or no:</p>
<pre><code>name || &#39;guest&#39;     the right side if the left one counts as false
berth ?? &#39;none&#39;     the right side only for null and undefined
</code></pre>
<p>The difference matters when <code>0</code> or an empty text is a real value.</p>
<h2 id="s-decisions">Decisions</h2>
<pre><code>if (kg &lt;= 5) {
  fee = 4;
} else if (kg &lt;= 30) {
  fee = 9;
} else {
  fee = 25;
}
</code></pre>
<p>The first case that fits wins. The others are not looked at.</p>
<p>The short form gives one of two values: <code>const size = kg &gt; 30 ? &#39;large&#39; : &#39;small&#39;;</code>. You will meet it very often in shortened scripts.</p>
<p><code>switch (zone) { case &#39;uk&#39;: ...; break; default: ... }</code> compares one value with many. Without <code>break</code> it runs on into the next case.</p>
<h2 id="s-loops">Loops</h2>
<pre><code>for (const w of weights) {       one after the other
  sum += w;
}

for (let i = 0; i &lt; 3; i++) {    i is 0, then 1, then 2
  console.log(i);
}

while (height &gt; 0) {             as long as this is true
  height -= 5;
}
</code></pre>
<p><code>break</code> leaves the loop. <code>continue</code> goes on with the next round.</p>
<p>If the condition of a loop never becomes false, the program hangs, and in a browser the whole page hangs with it. Such a loop is also a way to stop a server (CWE-835).</p>
<h2 id="s-working-with-text">Working with text</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>&#39;Pier 7&#39;.length</code></td>
<td>6</td>
</tr>
<tr>
<td><code>&#39;Pier 7&#39;[0]</code></td>
<td><code>&#39;P&#39;</code>. Counting begins with 0</td>
</tr>
<tr>
<td><code>.toUpperCase()</code>, <code>.toLowerCase()</code></td>
<td>Capital, small letters</td>
</tr>
<tr>
<td><code>.trim()</code></td>
<td>Without spaces at both ends</td>
</tr>
<tr>
<td><code>.includes(&#39;ier&#39;)</code>, <code>.startsWith(&#39;P&#39;)</code></td>
<td>true or false</td>
</tr>
<tr>
<td><code>.slice(0, 4)</code></td>
<td><code>&#39;Pier&#39;</code>: from place 0, up to but without place 4</td>
</tr>
<tr>
<td><code>.replaceAll(&#39; &#39;, &#39;&#39;)</code></td>
<td>Every space is replaced by nothing</td>
</tr>
<tr>
<td><code>&#39;a,b&#39;.split(&#39;,&#39;)</code></td>
<td><code>[&#39;a&#39;, &#39;b&#39;]</code></td>
</tr>
</tbody></table></div>
<p>These functions do not change the text. They give a <strong>new</strong> one, and you have to store it. You can chain them: <code>typed.trim().toUpperCase()</code>.</p>
<h2 id="s-when-it-goes-wrong">When it goes wrong</h2>
<pre><code>Uncaught TypeError: Assignment to constant variable.        line 4
</code></pre>
<p>Read three things: the <strong>kind</strong> of error, the <strong>sentence</strong>, the <strong>line</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Usual cause</th>
</tr>
</thead>
<tbody><tr>
<td><code>SyntaxError</code></td>
<td>The text is not a valid program: a bracket or a quote is missing. Nothing has run at all</td>
</tr>
<tr>
<td><code>ReferenceError: x is not defined</code></td>
<td>A name that does not exist. Often a typing mistake</td>
</tr>
<tr>
<td><code>TypeError: x is not a function</code></td>
<td>The value exists, but it is not what the program thinks</td>
</tr>
<tr>
<td><code>TypeError: Cannot read properties of undefined</code></td>
<td>Something was empty, and the program went on asking</td>
</tr>
<tr>
<td><code>TypeError: Assignment to constant variable</code></td>
<td>A <code>const</code> cannot get a new value</td>
</tr>
</tbody></table></div>
<p>After an error the program stops. Lines above it have run, lines below it have not.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting" target="_blank" rel="noopener noreferrer">MDN: JavaScript first steps</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness" target="_blank" rel="noopener noreferrer">MDN: Equality comparisons and sameness</a></li>
<li><a href="https://tc39.es/ecma262/" target="_blank" rel="noopener noreferrer">The ECMAScript standard</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/481.html" target="_blank" rel="noopener noreferrer">CWE-481: Assigning instead of comparing</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"06-functions-and-data",title:"JavaScript 2: functions, objects, arrays",summary:"Every real script is made of these three. You write small functions, dig values out of nested data as it comes from a server, and read the short style in which programmers write lists, so that no script looks foreign any more.",track:"core",difficulty:"beginner",estimated_minutes:65,tags:["javascript","functions","objects","arrays","map","filter","json","scope","closures"],objectives:["Write and call a function with parameters","Reach any value in nested objects and arrays","Read chains of filter map and reduce","Turn JSON into objects and back"],standards:{cwe:["CWE-476","CWE-1321"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["pad","tide","guide"],open:["pad"],banner:!1,notify:{title:"From Martin: the freight scripts",body:"The next bundle, please. The data in it looks like what our server sends. Half of the functions are empty, I only wrote down what they should do.",icon:"pad"},page:{pad:{files:[{name:"1-tax.js",id:"tax",code:`// gives the price with 20 percent tax on top
function withTax(price) {
  price * 1.2;
}

console.log(withTax(10));
`,tests:[{t:"withTax(10)",want:12},{t:"withTax(50)",want:60}]},{name:"2-label.js",id:"label",code:`// label('Mary', 'Accounts')  gives  'Mary (Accounts)'
// label('Tyler')             gives  'Tyler (Gate)'
const label = (name, desk) => name;

console.log(label('Mary', 'Accounts'));
console.log(label('Tyler'));
`,tests:[{t:"label('Mary', 'Accounts')",want:"Mary (Accounts)"},{t:"label('Tyler')",want:"Tyler (Gate)"}]},{name:"3-scope.js",code:`let code = 'red';

function change() {
  let code = 'green';
  return code;
}

change();
console.log(code);
`},{name:"4-booking.js",code:`// an answer of the booking server
const booking = {
  id: 7001,
  customer: { name: 'Quay Wine', contact: { mail: 'orders@quaywine.example', phone: null } },
  items: [
    { sku: 'ROPE-10', pieces: 2, price: 14.5 },
    { sku: 'COAT-M', pieces: 1, price: 62 },
    { sku: 'LAMP-3', pieces: 6, price: 9.25 },
  ],
  'internal-note': 'pays late',
  flags: ['fragile', 'dry', 'priority'],
};

console.log(booking.customer.name);
`},{name:"5-phone.js",id:"phone",code:`const a = { name: 'Quay Wine', contact: { phone: '0191 555' } };
const b = { name: 'Mill and Sons' };

// gives the phone number, or 'no phone' when there is none
function phoneOf(customer) {
  return customer.contact.phone;
}

console.log(phoneOf(a));
console.log(phoneOf(b));
`,tests:[{t:"phoneOf({ contact: { phone: '12' } })",want:"12"},{t:"phoneOf({ name: 'Mill and Sons' })",want:"no phone"},{t:"phoneOf({ contact: {} })",want:"no phone"}]},{name:"6-heavy.js",id:"heavy",code:`const boxes = [
  { id: 'A1', kg: 12 },
  { id: 'B4', kg: 45 },
  { id: 'C2', kg: 31 },
  { id: 'D9', kg: 8 },
];

// the ids of all boxes over 30 kg, as an array
const heavy = boxes;

console.log(heavy);
`,tests:[{t:"heavy",want:["B4","C2"]},{swap:["kg: 12","kg: 99"],t:"heavy",want:["A1","B4","C2"]}]},{name:"7-total.js",id:"total",code:`const items = [
  { sku: 'ROPE-10', pieces: 2, price: 14.5 },
  { sku: 'COAT-M', pieces: 1, price: 62 },
  { sku: 'LAMP-3', pieces: 6, price: 9 },
];

// the price of everything together
function total(list) {
  return 0;
}

console.log(total(items));
`,tests:[{t:"total(items)",want:145},{t:"total([])",want:0},{t:"total([{ pieces: 3, price: 5 }])",want:15}]},{name:"8-json.js",id:"json",code:`// this arrived over the network. It is a text, not an object
const text = '{"ship":"Grey Heron","crew":["Ann","Jason","Owen"],"berth":1}';

const crew = 0;      // how many people are on board?
const answer = '';   // the JSON text of { ship: 'Grey Heron', berth: 2 }

console.log(crew, answer);
`,tests:[{t:"crew",want:3},{t:"answer",want:'{"ship":"Grey Heron","berth":2}'},{swap:['"Ann",',""],t:"crew",want:2}]},{name:"9-same.js",code:`const mine = { role: 'guest', desk: 4 };
const yours = mine;
const copy = { ...mine };

yours.role = 'admin';
copy.desk = 9;

console.log(mine.role, mine.desk);
`},{name:"10-counter.js",code:`function makeCounter(start) {
  let n = start;
  return () => {
    n += 1;
    return n;
  };
}

const gate = makeCounter(100);
const crane = makeCounter(0);
gate();
crane();
gate();
// console.log(gate());
`},{name:"11-short.js",code:`// as you find it in real scripts
const log = [
  { u: 'mary', ok: true }, { u: 'root', ok: false }, { u: 'root', ok: false },
  { u: 'lily', ok: true }, { u: 'admin', ok: false }, { u: 'root', ok: true },
];
const r = log.filter((x) => !x.ok).reduce((a, { u }) => ({ ...a, [u]: (a[u] ?? 0) + 1 }), {});
// console.log(r);
`},{name:"12-access.js",id:"access",code:`const people = [
  { name: 'Mary', role: 'clerk', active: true },
  { name: 'Jason', role: 'lead', active: false },
  { name: 'Paige', role: 'lead', active: true },
];

// true only for a person who exists, is active, and is a lead
function mayOpen(name) {
  const p = people.find((x) => x.name === name);
  return p.role === 'lead';
}

console.log(mayOpen('Paige'), mayOpen('Mary'), mayOpen('Jason'));
`,tests:[{t:"mayOpen('Paige')",want:!0},{t:"mayOpen('Mary')",want:!1},{t:"mayOpen('Jason')",want:!1},{t:"!!mayOpen('Nobody')",want:!1}]}]}}},checks:[{id:"tax",title:"`1-tax.js` prints `undefined`. The function calculates, but gives nothing back. Repair it",type:"simulated_state",condition:"pad.tax",see:{t:"Functions",id:"s-functions"},near:[{k:"if",cond:"pad.said ~ /undefined/",html:"<code>undefined</code> is the answer of a function that gives nothing back."}],hints:["The word is <code>return</code>. It stands in front of what goes back.","<code>return price * 1.2;</code>"],learnHtml:"The function calculates the right number and throws it away. Nobody outside ever hears of it. One word hands the result over.",answer:{steps:["<code>return price * 1.2;</code>"]},titleHtml:"<code>1-tax.js</code> prints <code>undefined</code>. The function calculates, but gives nothing back. Repair it"},{id:"label",title:"`2-label.js`: write the function `label`. Without a desk, it takes `Gate`",type:"simulated_state",condition:"pad.label",see:{t:"Functions",id:"s-functions"},near:[{k:"if",cond:"pad.said ~ /undefined/",html:"Without a second value, <code>desk</code> is undefined. Give it one in the brackets: <code>desk = &#39;Gate&#39;</code>."}],hints:["<code>(name, desk = &#39;Gate&#39;) =&gt; ...</code>","The result is a template string with backticks.","<code>const label = (name, desk = &#39;Gate&#39;) =&gt; `${name} (${desk})`;</code>"],learnHtml:"A small function in the arrow form. The desk is often missing, so the parameter gets a value for that case. You write it into the brackets with <code>=</code>.",answer:{steps:["<code>const label = (name, desk = &#39;Gate&#39;) =&gt; `${name} (${desk})`;</code>"]},titleHtml:"<code>2-label.js</code>: write the function <code>label</code>. Without a desk, it takes <code>Gate</code>"},{id:"scope",title:"`3-scope.js`: what will it print? Decide first, then run it",type:"answer_submitted",prompt:"Word",accept:["red"],see:{t:"Where a name is known",id:"s-where-a-name-is-known"},near:[{k:"ans",v:"green",html:"That is the value inside the function. The last line cannot see it."},{k:"ans",v:"undefined",html:"The outer <code>code</code> has a value from the first line. Which one?"}],hints:["How many different variables called <code>code</code> are there?","The last line stands outside the function, so it sees the outer one.","It prints <strong>red</strong>."],learnHtml:"<code>let</code> in the function makes a second name <code>code</code>. It lives between the curly brackets and disappears with them. In long scripts this is a common reason why a change &quot;does nothing&quot;.",answer:{v:"red"},titleHtml:"<code>3-scope.js</code>: what will it print? Decide first, then run it"},{id:"sku",title:"`4-booking.js`: print the `sku` of the **last** item.",detail:"Change the last line until the console shows LAMP-3",type:"simulated_state",condition:"pad.ran == 4-booking.js && pad.said ~ /^LAMP-3$/",see:{t:"Arrays",id:"s-arrays"},near:[{k:"if",cond:"pad.said ~ /undefined/",html:"One step does not exist. Three items have the numbers 0, 1 and 2."},{k:"if",cond:"pad.said ~ /COAT-M|ROPE-10/",html:"This is another item. Counting begins with 0."}],hints:["<code>booking.items</code> is the array. Counting begins with 0, so the third item has the number 2.","<code>console.log(booking.items[2].sku);</code>","<code>booking.items.at(-1).sku</code> works for every length."],learnHtml:"Answers of servers look like this: objects in arrays in objects. Go step by step, and print each step if you are lost.",answer:{steps:["<code>booking.items.at(-1).sku</code> works for every length."]},titleHtml:"<code>4-booking.js</code>: print the <code>sku</code> of the <strong>last</strong> item.",detailHtml:"Change the last line until the console shows LAMP-3"},{id:"note",title:"In the same file, the name `internal-note` contains a minus. Print its value",type:"simulated_state",condition:"pad.ran == 4-booking.js && pad.said ~ /^pays late$/",see:{t:"Objects",id:"s-objects"},near:[{k:"if",cond:"pad.error ~ /note is not defined/",html:"JavaScript read a minus. Use <code>booking[&#39;internal-note&#39;]</code>."},{k:"if",cond:"pad.said ~ /NaN/",html:"JavaScript calculated. Use <code>booking[&#39;internal-note&#39;]</code>."}],hints:["Square brackets with the name in quotes.","<code>console.log(booking[&#39;internal-note&#39;]);</code>"],learnHtml:"<code>booking.internal-note</code> would mean: <code>booking.internal</code> minus <code>note</code>. Names with odd characters need square brackets. By the way: should a server send such a note to a browser at all?",answer:{steps:["<code>console.log(booking[&#39;internal-note&#39;]);</code>"]},titleHtml:"In the same file, the name <code>internal-note</code> contains a minus. Print its value"},{id:"phone",title:"`5-phone.js` crashes for a customer without contact. Make it answer `no phone`",type:"simulated_state",condition:"pad.phone",see:{t:"Objects",id:"s-objects"},near:[{k:"if",cond:"pad.error ~ /reading 'phone'/",html:"<code>contact</code> does not exist there. Put a question mark in front of the dot: <code>contact?.phone</code>."},{k:"if",cond:"pad.said ~ /undefined/",html:"The crash is gone. Now replace undefined by a text, with <code>??</code>."}],hints:["<code>customer.contact?.phone</code> gives undefined instead of an error.","For the second part: <code>??</code> takes the right side when the left one is undefined or null.","<code>return customer.contact?.phone ?? &#39;no phone&#39;;</code>"],learnHtml:"The second customer has no <code>contact</code>. The program asks &quot;nothing&quot; for a phone number, and stops. This is the most common error message on the web.",answer:{steps:["<code>return customer.contact?.phone ?? &#39;no phone&#39;;</code>"]},titleHtml:"<code>5-phone.js</code> crashes for a customer without contact. Make it answer <code>no phone</code>"},{id:"heavy",title:"`6-heavy.js`: get the ids of all boxes over 30 kg, with `filter` and `map`",type:"simulated_state",condition:"pad.heavy",see:{t:"Lists the short way",id:"s-lists-the-short-way"},near:[{k:"if",cond:"pad.said ~ /true|false/",html:"<code>map</code> gave you true and false. <code>filter</code> comes first and picks the boxes."},{k:"if",cond:"pad.said ~ /kg. 45/",html:"The right boxes. Now only their ids: <code>.map((b) =&gt; b.id)</code>."},{k:"if",cond:"pad.error ~ /is not a function/",html:"<code>filter</code> and <code>map</code> belong to arrays. After <code>find</code> there is only one element."}],hints:["<code>boxes.filter((b) =&gt; b.kg &gt; 30)</code> gives the heavy boxes.","Behind it: <code>.map((b) =&gt; b.id)</code>","<code>const heavy = boxes.filter((b) =&gt; b.kg &gt; 30).map((b) =&gt; b.id);</code>"],learnHtml:"Two steps. First keep the boxes that fit, then take only the id of each. You will read this pattern in almost every script.",answer:{steps:["<code>const heavy = boxes.filter((b) =&gt; b.kg &gt; 30).map((b) =&gt; b.id);</code>"]},titleHtml:"<code>6-heavy.js</code>: get the ids of all boxes over 30 kg, with <code>filter</code> and <code>map</code>"},{id:"total",title:"`7-total.js`: write `total`, the price of all pieces together",type:"simulated_state",condition:"pad.total",see:{t:"Lists the short way",id:"s-lists-the-short-way"},near:[{k:"if",cond:"pad.said ~ /^85\\.5$/",html:"You added the prices only. Each one must be multiplied by <code>pieces</code>."},{k:"if",cond:"pad.said ~ /NaN/",html:"The start value of <code>reduce</code> is missing: the <code>0</code> at the end."},{k:"if",cond:"pad.said ~ /undefined/",html:"The function gives nothing back. Is there a <code>return</code>?"}],hints:["With a loop: <code>let sum = 0;</code>, then <code>for (const x of list) sum += x.pieces * x.price;</code>, then <code>return sum;</code>.","With reduce: <code>return list.reduce((sum, x) =&gt; sum + x.pieces * x.price, 0);</code>"],learnHtml:"Two pieces at 14.50 are 29 pounds. So each line is pieces times price, and all lines are added. A loop is fine, <code>reduce</code> is shorter.",answer:{steps:["With reduce: <code>return list.reduce((sum, x) =&gt; sum + x.pieces * x.price, 0);</code>"]},titleHtml:"<code>7-total.js</code>: write <code>total</code>, the price of all pieces together"},{id:"json",title:"`8-json.js`: read a value out of JSON text, and make JSON text yourself",type:"simulated_state",condition:"pad.json",see:{t:"JSON",id:"s-json"},near:[{k:"if",cond:"pad.said ~ /object Object/",html:"An object was turned into a text by force. <code>JSON.stringify</code> does it properly."},{k:"if",cond:"pad.error ~ /not valid JSON|JSON at position|Unexpected token/",html:"<code>JSON.parse</code> wants the text as it is: <code>JSON.parse(text)</code>."}],hints:["<code>JSON.parse(text)</code> gives the object. The crew is an array, and arrays have a length.","The other way round is <code>JSON.stringify({ ... })</code>.","<code>const crew = JSON.parse(text).crew.length;</code> and <code>const answer = JSON.stringify({ ship: &#39;Grey Heron&#39;, berth: 2 });</code>"],learnHtml:"What arrives over the network is a text. <code>&#39;{&quot;ship&quot;: ...}&#39;.crew</code> does not exist. First it has to become an object.",answer:{steps:["<code>const crew = JSON.parse(text).crew.length;</code> and <code>const answer = JSON.stringify({ ship: &#39;Grey Heron&#39;, berth: 2 });</code>"]},titleHtml:"<code>8-json.js</code>: read a value out of JSON text, and make JSON text yourself"},{id:"same",title:"`9-same.js`: two names, one object. What will the program print?",type:"answer_submitted",prompt:"Output",accept:["admin 4"],detail:"Two values with a space between them",see:{t:"Two names, one object",id:"s-two-names-one-object"},near:[{k:"ans",v:"guest 4",html:"<code>yours</code> is not a copy. It is a second name for the same object."},{k:"ans",v:"admin 9",html:"The 9 went into the copy. <code>{ ...mine }</code> is an object of its own."}],hints:["<code>yours = mine</code> makes no copy. <code>{ ...mine }</code> does.","So <code>mine.role</code> was changed through the name <code>yours</code>. The desk of <code>mine</code> was not touched.","It prints <strong>admin 4</strong>."],learnHtml:"There are three names, but only two objects. Draw them: which names point to which box?",answer:{v:"admin 4"},titleHtml:"<code>9-same.js</code>: two names, one object. What will the program print?",detailHtml:"Two values with a space between them"},{id:"counter",title:"`10-counter.js`: work out what `gate()` in the last line gives. Then take away the slashes and check",type:"answer_submitted",prompt:"Number",accept:["103"],see:{t:"Where a name is known",id:"s-where-a-name-is-known"},near:[{k:"ans",v:"102",html:"That is the value after two calls. The call in the last line adds one more."},{k:"ans",v:"104",html:"<code>crane()</code> counts for itself. Only the calls of <code>gate</code> matter."}],hints:["<code>gate</code> begins at 100. The call of <code>crane()</code> does not concern it.","<code>gate()</code> has been called twice before the last line.","The third call gives <strong>103</strong>."],learnHtml:"Each counter has an <code>n</code> of its own, and nobody else can reach it. The function that comes back remembers it.",answer:{v:"103"},titleHtml:"<code>10-counter.js</code>: work out what <code>gate()</code> in the last line gives. Then take away the slashes and check"},{id:"short",title:"`11-short.js` is one long line, as in real scripts. What does it say about `root`?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Short forms that you will read",id:"s-short-forms-that-you-will-read"},near:[{k:"ans",v:"3",html:"Root appears three times, but once it worked. The filter only keeps the failed ones."}],hints:["<code>{ u }</code> takes the name out of the entry. <code>[u]: ...</code> writes under this name.","<code>(a[u] ?? 0) + 1</code>: what has been counted so far, or 0, plus 1. So <code>r</code> holds the number of failed sign-ins for each user.","For root it is <strong>2</strong>."],learnHtml:"Take it apart from left to right. First the filter keeps the entries that failed. Then <code>reduce</code> begins with an empty object, and for each name it adds 1.",answer:{v:"2"},titleHtml:"<code>11-short.js</code> is one long line, as in real scripts. What does it say about <code>root</code>?"},{id:"access",title:"`12-access.js` lets Jason in, who has left, and crashes for a name that nobody has. Repair `mayOpen`",type:"simulated_state",condition:"pad.access",see:{t:"Objects",id:"s-objects"},near:[{k:"if",cond:"pad.said ~ /true false true/",html:"Jason has left, <code>active</code> is false. Both conditions must be true: <code>&amp;&amp;</code>."},{k:"if",cond:"pad.said ~ /true false false/",html:"These three are right. The fourth check asks for a name that nobody has. Use <code>p?.role</code>."}],hints:["<code>find</code> gives undefined when nobody fits. <code>p?.role</code> does not crash then.","Both must be true: the role, and <code>active</code>. That is <code>&amp;&amp;</code>.","<code>return p?.role === &#39;lead&#39; &amp;&amp; p.active;</code>"],learnHtml:"A function that decides about access must have an answer for every case: the wrong role, a person who has left, a name that does not exist. A crash is not an answer.",answer:{steps:["<code>return p?.role === &#39;lead&#39; &amp;&amp; p.active;</code>"]},titleHtml:"<code>12-access.js</code> lets Jason in, who has left, and crashes for a name that nobody has. Repair <code>mayOpen</code>"}],flags:[],quiz:[{id:"q1",prompt:"A function has no `return`. What does a call of it give?",options:["null","Its last calculation","undefined","An error"],correct:2,explanation:"Only `return` gives a value back. The short arrow form without curly brackets returns by itself.",promptHtml:"A function has no <code>return</code>. What does a call of it give?",optionsHtml:["null","Its last calculation","undefined","An error"],explHtml:"Only <code>return</code> gives a value back. The short arrow form without curly brackets returns by itself."},{id:"q2",prompt:"`const f = (x) => { x * 2 }`. What does `f(4)` give?",options:["8","`'44'`","undefined","A syntax error"],correct:2,explanation:"With curly brackets, an arrow function needs `return`. Without them, `(x) => x * 2`, the value is returned.",promptHtml:"<code>const f = (x) =&gt; { x * 2 }</code>. What does <code>f(4)</code> give?",optionsHtml:["8","<code>&#39;44&#39;</code>","undefined","A syntax error"],explHtml:"With curly brackets, an arrow function needs <code>return</code>. Without them, <code>(x) =&gt; x * 2</code>, the value is returned."},{id:"q3",prompt:"`a.b.c` fails with: Cannot read properties of undefined (reading 'c'). What was undefined?",options:["c","The whole script","a.b","a"],correct:2,explanation:"The program had `a.b`, got undefined, and then asked it for `c`. Read the message from the back: reading 'c' of something that is not there.",promptHtml:"<code>a.b.c</code> fails with: Cannot read properties of undefined (reading &#39;c&#39;). What was undefined?",optionsHtml:["c","The whole script","a.b","a"],explHtml:"The program had <code>a.b</code>, got undefined, and then asked it for <code>c</code>. Read the message from the back: reading &#39;c&#39; of something that is not there."},{id:"q4",prompt:"What does `list.filter((x) => x.kg > 30)` give?",options:["A new array with every element that fits","The first element over 30","The number of elements that are heavier","true or false"],correct:0,explanation:"find gives the first one, some gives true or false. filter gives a new array and leaves the old one as it is.",promptHtml:"What does <code>list.filter((x) =&gt; x.kg &gt; 30)</code> give?",optionsHtml:["A new array with every element that fits","The first element over 30","The number of elements that are heavier","true or false"],explHtml:"find gives the first one, some gives true or false. filter gives a new array and leaves the old one as it is."},{id:"q5",prompt:"`const b = a;` where a is an object. You change `b.role`. What happens to `a.role`?",options:["It becomes undefined","The program stops, because a const cannot be changed","It changes too, because both names mean one object","It stays, because b is a copy"],correct:2,explanation:"Assigning an object copies the pointer to it, not the content. `{ ...a }` makes a copy, but only one level deep. const only protects the name, not the inside.",promptHtml:"<code>const b = a;</code> where a is an object. You change <code>b.role</code>. What happens to <code>a.role</code>?",optionsHtml:["It becomes undefined","The program stops, because a const cannot be changed","It changes too, because both names mean one object","It stays, because b is a copy"],explHtml:"Assigning an object copies the pointer to it, not the content. <code>{ ...a }</code> makes a copy, but only one level deep. const only protects the name, not the inside."}],groups:[{title:"Functions",checks:["tax","label","scope"]},{title:"Objects and arrays",checks:["sku","note","phone","heavy","total","json"]},{title:"Read what others write",checks:["same","counter","short","access"]}],walk:`<ol>
<li><code>1-tax.js</code>: write <code>return</code> in front of the calculation.</li>
<li><code>2-label.js</code>: <code>(name, desk = &#39;Gate&#39;) =&gt; \`\${name} (\${desk})\` </code></li>
<li><code>3-scope.js</code>: there are two different names <code>code</code>.</li>
<li><code>4-booking.js</code>: <code>booking.items[2].sku</code>, or <code>booking.items.at(-1).sku</code>.</li>
<li><code>booking[&#39;internal-note&#39;]</code></li>
<li><code>5-phone.js</code>: <code>customer.contact?.phone ?? &#39;no phone&#39;</code></li>
<li><code>6-heavy.js</code>: <code>boxes.filter((b) =&gt; b.kg &gt; 30).map((b) =&gt; b.id)</code></li>
<li><code>7-total.js</code>: a loop, or <code>list.reduce((sum, x) =&gt; sum + x.pieces * x.price, 0)</code></li>
<li><code>8-json.js</code>: <code>JSON.parse(text).crew.length</code>, and <code>JSON.stringify({ ship: &#39;Grey Heron&#39;, berth: 2 })</code>.</li>
<li><code>9-same.js</code>: which objects are there, and which names point to them?</li>
<li><code>10-counter.js</code>: count only the calls of <code>gate</code>.</li>
<li><code>11-short.js</code>: first the filter, then who is counted.</li>
<li><code>12-access.js</code>: <code>return p?.role === &#39;lead&#39; &amp;&amp; p.active;</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What functions are, in their three ways of writing</li>
<li>Where a name is known, and where not</li>
<li>How objects and arrays hold data, and how to reach every value in them</li>
<li>How to read chains of <code>filter</code>, <code>map</code> and <code>reduce</code></li>
<li>What JSON is</li>
</ul>
<h2 id="s-functions">Functions</h2>
<p>A function is a piece of program with a name. You <strong>call</strong> it with brackets, give it values, and it gives one value back.</p>
<pre><code>function withTax(price) {        price is a parameter
  return price * 1.2;            the result goes back to the caller
}

const sum = withTax(10);         10 is the argument, sum becomes 12
</code></pre>
<p>Without <code>return</code> the result is <code>undefined</code>. <code>return</code> also ends the function at once: lines after it do not run.</p>
<p>The same function, written in three ways. You will meet all of them:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Declaration</td>
<td><code>function withTax(price) { return price * 1.2; }</code></td>
</tr>
<tr>
<td>Expression</td>
<td><code>const withTax = function (price) { return price * 1.2; };</code></td>
</tr>
<tr>
<td>Arrow</td>
<td><code>const withTax = (price) =&gt; price * 1.2;</code></td>
</tr>
</tbody></table></div>
<p>An <strong>arrow function</strong> without curly brackets returns its value by itself. <strong>With</strong> curly brackets it needs <code>return</code>. Forgetting it is one of the most common mistakes.</p>
<p>A parameter can have a value for the case that nobody gives one: <code>(name, desk = &#39;Gate&#39;) =&gt; ...</code>.</p>
<p><strong>With and without brackets.</strong> <code>save</code> is the function itself, a value that you can hand over. <code>save()</code> runs it. In <code>button.addEventListener(&#39;click&#39;, save)</code> you hand it over, so there are no brackets.</p>
<h2 id="s-where-a-name-is-known">Where a name is known</h2>
<p>A name made with <code>let</code> or <code>const</code> is known only between the curly brackets in which it was made. This is its <strong>scope</strong>.</p>
<pre><code>let code = &#39;red&#39;;
function change() {
  let code = &#39;green&#39;;     a second, different code. It lives only in here
  return code;
}
</code></pre>
<p>A program looks for a name from the inside to the outside, and takes the first one that it finds. A function can read names from outside, but nobody outside can read the names inside.</p>
<p>A function also <strong>remembers</strong> the names around it, even after the outer function has ended. That is called a <strong>closure</strong>:</p>
<pre><code>function makeCounter(start) {
  let n = start;
  return () =&gt; { n += 1; return n; };
}
const gate = makeCounter(100);
gate();   101
gate();   102      nobody else can reach n
</code></pre>
<p>Each call of <code>makeCounter</code> makes an <code>n</code> of its own.</p>
<h2 id="s-objects">Objects</h2>
<p>An object holds values under names:</p>
<pre><code>const booking = {
  id: 7001,
  customer: { name: &#39;Quay Wine&#39;, contact: { phone: null } },
  items: [{ sku: &#39;ROPE-10&#39;, pieces: 2 }],
  &#39;internal-note&#39;: &#39;pays late&#39;,
};
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>booking.id</code></td>
<td>7001</td>
</tr>
<tr>
<td><code>booking.customer.name</code></td>
<td>Step by step into the depth</td>
</tr>
<tr>
<td><code>booking[&#39;internal-note&#39;]</code></td>
<td>Names with odd characters need square brackets and quotes</td>
</tr>
<tr>
<td><code>const k = &#39;id&#39;; booking[k]</code></td>
<td>The name can come from a variable</td>
</tr>
<tr>
<td><code>booking.nope</code></td>
<td><code>undefined</code>, no error</td>
</tr>
<tr>
<td><code>booking.nope.more</code></td>
<td><strong>Error</strong>: Cannot read properties of undefined (reading &#39;more&#39;)</td>
</tr>
<tr>
<td><code>booking.nope?.more</code></td>
<td><code>undefined</code>. <code>?.</code> stops when there is nothing</td>
</tr>
<tr>
<td><code>booking.id = 5</code>, <code>delete booking.id</code></td>
<td>Change, take away</td>
</tr>
<tr>
<td><code>Object.keys(booking)</code></td>
<td>All names, as an array</td>
</tr>
<tr>
<td><code>&#39;id&#39; in booking</code></td>
<td>true</td>
</tr>
</tbody></table></div>
<p>A function inside an object is called a <strong>method</strong>. Inside it, <code>this</code> is the object before the dot.</p>
<p><code>booking[k]</code> with a <code>k</code> that comes from a visitor is a place to look at twice. With a special name such as <code>__proto__</code>, a stranger can change things for all objects of the program. This is called prototype pollution (CWE-1321).</p>
<h2 id="s-arrays">Arrays</h2>
<p>An array is a list. Counting begins with <strong>0</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>list[0]</code></td>
<td>The first one</td>
</tr>
<tr>
<td><code>list.length</code></td>
<td>How many</td>
</tr>
<tr>
<td><code>list[list.length - 1]</code>, <code>list.at(-1)</code></td>
<td>The last one</td>
</tr>
<tr>
<td><code>list.push(x)</code></td>
<td>Adds one at the end</td>
</tr>
<tr>
<td><code>list.includes(x)</code></td>
<td>true or false</td>
</tr>
<tr>
<td><code>list.slice(1, 3)</code></td>
<td>A new array with number 1 and 2</td>
</tr>
<tr>
<td><code>list.join(&#39;, &#39;)</code></td>
<td>One text</td>
</tr>
</tbody></table></div>
<h2 id="s-lists-the-short-way">Lists the short way</h2>
<p>These functions get a function from you and call it for each element. Most of them give something <strong>new</strong> and leave the list as it is. <code>sort</code> changes the list itself.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Call</th>
<th>Gives</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td><code>.filter((x) =&gt; x.kg &gt; 30)</code></td>
<td>Array</td>
<td>Which ones fit?</td>
</tr>
<tr>
<td><code>.map((x) =&gt; x.id)</code></td>
<td>Array of the same length</td>
<td>What becomes of each one?</td>
</tr>
<tr>
<td><code>.find((x) =&gt; x.id === &#39;C2&#39;)</code></td>
<td>One element, or <code>undefined</code></td>
<td>Which is the first one?</td>
</tr>
<tr>
<td><code>.some(...)</code>, <code>.every(...)</code></td>
<td>true or false</td>
<td>Does one fit? Do all fit?</td>
</tr>
<tr>
<td><code>.reduce((sum, x) =&gt; sum + x.kg, 0)</code></td>
<td>One value</td>
<td>What do they make together?</td>
</tr>
<tr>
<td><code>.sort((a, b) =&gt; a.kg - b.kg)</code></td>
<td>The same array, sorted</td>
<td>In which order?</td>
</tr>
<tr>
<td><code>.forEach((x) =&gt; ...)</code></td>
<td>Nothing</td>
<td>Do something with each</td>
</tr>
</tbody></table></div>
<p><code>reduce</code> needs a second look. The first parameter carries the result so far, the <code>0</code> at the end is where it starts. After each element, the returned value is the new result so far.</p>
<p>A chain is read from left to right:</p>
<pre><code>boxes.filter((b) =&gt; b.kg &gt; 30).map((b) =&gt; b.id)
      the heavy ones            their ids
</code></pre>
<h2 id="s-short-forms-that-you-will-read">Short forms that you will read</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Short</th>
<th>Long</th>
</tr>
</thead>
<tbody><tr>
<td><code>const { id, items } = booking;</code></td>
<td><code>const id = booking.id; const items = booking.items;</code></td>
</tr>
<tr>
<td><code>const [first, second] = list;</code></td>
<td><code>const first = list[0]; ...</code></td>
</tr>
<tr>
<td><code>({ u }) =&gt; u</code></td>
<td><code>(x) =&gt; x.u</code></td>
</tr>
<tr>
<td><code>{ ...a, role: &#39;x&#39; }</code></td>
<td>A copy of <code>a</code>, with another <code>role</code></td>
</tr>
<tr>
<td><code>[...a, 5]</code></td>
<td>A copy of the list <code>a</code>, with a 5 at the end</td>
</tr>
<tr>
<td><code>{ id, items }</code></td>
<td><code>{ id: id, items: items }</code></td>
</tr>
<tr>
<td><code>{ [k]: 1 }</code></td>
<td>An object whose name is the value of <code>k</code></td>
</tr>
</tbody></table></div>
<h2 id="s-two-names-one-object">Two names, one object</h2>
<pre><code>const mine = { role: &#39;guest&#39; };
const yours = mine;           not a copy: a second name for the same object
yours.role = &#39;admin&#39;;
mine.role                     &#39;admin&#39;
</code></pre>
<p>Numbers and texts are copied, objects and arrays are shared. <code>{ ...mine }</code> makes a copy, one level deep. <code>structuredClone(mine)</code> copies everything.</p>
<p><code>const</code> protects only the name. The inside of a <code>const</code> object can still change.</p>
<h2 id="s-json">JSON</h2>
<p><strong>JSON</strong> is a text that looks like an object. Servers and browsers send data in it.</p>
<pre><code>const o = JSON.parse(&#39;{&quot;ship&quot;:&quot;Grey Heron&quot;,&quot;berth&quot;:1}&#39;);   text to object
const t = JSON.stringify({ ship: &#39;Grey Heron&#39; });           object to text
</code></pre>
<p>It is stricter than JavaScript: names and texts need <strong>double</strong> quotes, and there are no comments, no functions and no comma at the end. <code>JSON.parse</code> throws an error when the text is not valid. The text is only data. It is never run as a program.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions" target="_blank" rel="noopener noreferrer">MDN: Functions</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects" target="_blank" rel="noopener noreferrer">MDN: Working with objects</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener noreferrer">MDN: Array</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8259" target="_blank" rel="noopener noreferrer">RFC 8259: JSON</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"07-events",title:"Events: how a page listens",summary:"A click, a key, a pasted word. A page can listen to everything that you do in it, and it does not have to tell you. You find every listener on a busy page, discover one that sends your words before you press the button, and write listeners of your own.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["javascript","events","addEventListener","bubbling","preventDefault","devtools"],objectives:["Find the listeners of an element and their code","Explain bubbling and preventDefault","Notice when a page sends what you type","Write listeners for click input and submit"],standards:{cwe:["CWE-359"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","editor","terminal","files","guide"],open:["tide"],banner:!1,notify:{title:"From Lily: is somebody reading along?",body:"Yesterday I wrote a rude message on the signal desk, and deleted it before I sent it. Today somebody quoted it. How is that possible? Please look at what this page listens to.",icon:"tide"},web:{sites:["signal",{use:"mine",files:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Counter</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main>
    <h1>Boxes on the quay</h1>
    <p><button id="plus" type="button">One more box</button> <b id="count">0</b></p>
    <form id="note" action="/echo" method="post">
      <label>Note, 20 characters at most <input id="text" name="text"></label>
      <p>Characters left: <b id="left">20</b></p>
      <button>Keep it</button>
    </form>
    <ul id="notes"></ul>
  </main>
  <script src="app.js"><\/script>
</body>
</html>
`,"app.js":`const $id = (id) => document.getElementById(id);
let boxes = 0;

// 1. a click on #plus: one more box, and show the number in #count

// 2. every change of #text: show in #left how many of the 20 characters are left

// 3. the form #note: stay on the page, and put the text as a new li into #notes
`}}],start:"https://signal.harbourline.lab/"},page:{probes:[{name:"open",url:"^https://signal",expr:"document.querySelectorAll('#signals li').length"},{name:"service",url:"^https://signal",expr:"!document.getElementById('service').hidden"},{name:"paste",url:"^https://signal",expr:"document.getElementById('mail2').value.length > 3"},{name:"count",url:"^https://dev\\.",expr:"+document.getElementById('count').textContent"},{name:"left",url:"^https://dev\\.",expr:"(() => { const n = document.getElementById('text').value.length; return n > 0 && +document.getElementById('left').textContent === 20 - n; })()"},{name:"notes",url:"^https://dev\\.",expr:"[...document.querySelectorAll('#notes li')].some((x) => x.textContent.trim().length > 0)"}]}},checks:[{id:"inline",title:"The button **Horn** has its listener directly in the HTML, in the attribute `onclick`. Which function does it call?",type:"answer_submitted",prompt:"Function",accept:["blow","blow()","blow(2)"],see:{t:"Listeners",id:"s-listeners"},near:[{k:"ans",v:"horn",html:"That is the id of the button. The function stands in the attribute <code>onclick</code>."},{k:"ans",v:"onclick",html:"That is the name of the attribute. Which function stands in its value?"}],hints:["In Elements, search for <code>horn</code> in the field below the tree.","The attribute <code>onclick</code> holds a call. The name stands before the bracket.","The function is <strong>blow</strong>."],learnHtml:"The old way is easy to find, because it stands in the HTML. The text in the attribute is a small program. It runs when somebody clicks.",answer:{v:"blow"},titleHtml:"The button <strong>Horn</strong> has its listener directly in the HTML, in the attribute <code>onclick</code>. Which function does it call?"},{id:"submit",title:"Select the form `#send` in Elements and open **Event Listeners**. In which line of `signal.js` does the listener for `submit` begin?",type:"answer_submitted",prompt:"Line",accept:["15","signal.js:15"],see:{t:"Find the listeners",id:"s-find-the-listeners"},near:[{k:"ans",v:"27",html:"That is the end of the program for the form or the next listener. Look at the link below <code>submit</code>."},{k:"ans",v:"16",html:"Close. The listener begins one line above <code>event.preventDefault()</code>."}],hints:["Select <code>&lt;form id=&quot;send&quot; ...&gt;</code> in the tree. On the right, choose <strong>Event Listeners</strong>.","Look below <code>submit</code>. The link on the element <code>form#send</code> names file and line.","It is line <strong>15</strong>."],learnHtml:"The modern way leaves no trace in the HTML. The DevTools know the listeners all the same, and lead you to the line.",answer:{v:"15"},titleHtml:"Select the form <code>#send</code> in Elements and open <strong>Event Listeners</strong>. In which line of <code>signal.js</code> does the listener for <code>submit</code> begin?"},{id:"bubble",title:"The buttons **Done** have no listener of their own. Click one and it works anyway. On which element does the listener sit?",detail:"Its id, or tag and id",type:"answer_submitted",prompt:"Element",accept:["signals","#signals","ul#signals"],see:{t:"Bubbling",id:"s-bubbling"},near:[{k:"ans",v:"li",html:"The <code>li</code> is directly around the button, but the listener sits one step further out."},{k:"ans",v:"document",html:"There is a listener on document, but it hears keys. Look below <code>click</code>."}],hints:["Select a button with the class <code>done</code>. In Event Listeners the box <strong>Ancestors</strong> must be ticked.","Look below <code>click</code>: which element is named there?","It is <strong>ul#signals</strong>, the list around the buttons."],learnHtml:"Three buttons, no listener on any of them, and still they work. The click goes up through the elements around the button, and one of these is listening.",answer:{v:"ul#signals"},titleHtml:"The buttons <strong>Done</strong> have no listener of their own. Click one and it works anyway. On which element does the listener sit?",detailHtml:"Its id, or tag and id"},{id:"types",title:"Type something into **Message to all ships**, wait a second, and look at the panel **Network**. You did not press the button. To which path was a request sent?",type:"answer_submitted",prompt:"Path",accept:["/drafts/keep","keep","https://signal.harbourline.lab/drafts/keep"],see:{t:"What a page can notice",id:"s-what-a-page-can-notice"},near:[{k:"ans",v:"/api/signals",html:"This is what the button does. Watch the list while you only type."},{k:"if",cond:"tide.devtools",html:"Keep the panel Network open, then type into the field &quot;Message to all ships&quot;, and wait a second."}],hints:["Open DevTools, Network. Then type a few words into the first field of the form.","Wait one second. A new line appears in the list. Click it and read the address.","The path is <strong>/drafts/keep</strong>."],learnHtml:"This is Lily&#39;s question. Nobody pressed Send, and the words are on the server. Watch it happen.",answer:{v:"/drafts/keep"},titleHtml:"Type something into <strong>Message to all ships</strong>, wait a second, and look at the panel <strong>Network</strong>. You did not press the button. To which path was a request sent?"},{id:"draft",title:"So deleting does not help. Which **event** of the field does `drafts.js` listen to?",type:"answer_submitted",prompt:"Event",accept:["input"],see:{t:"The events you will see",id:"s-the-events-you-will-see"},near:[{k:"ans",v:"keydown",html:"This one exists in the page, but on <code>document</code> and for something else. Look into <code>drafts.js</code>."},{k:"ans",v:"change",html:"<code>change</code> would only come when the field is left. Here every change counts. Look into <code>drafts.js</code>."}],hints:["Select the field <code>#msg</code> in Elements, then Event Listeners. Untick Ancestors to see only its own.","Or open <code>drafts.js</code> in Sources.","The event is <strong>input</strong>."],learnHtml:"Two events could tell a script that somebody types. One is about keys, the other about the content of the field. The second also notices pasted text.",answer:{v:"input"},titleHtml:"So deleting does not help. Which <strong>event</strong> of the field does <code>drafts.js</code> listen to?"},{id:"paste",title:"The field **Your email again** refuses to be pasted into. Get an address into it from the console",detail:"Or take the listener away. Any way counts",type:"simulated_state",condition:"probe.paste == true",see:{t:"Forms and preventDefault",id:"s-forms-and-preventdefault"},near:[{k:"if",cond:"console.ran ~ /mail'/",html:"That is the first of the two fields. The one that refuses is <code>#mail2</code>."}],hints:["A field has the property <code>value</code>.","<code>document.querySelector(&#39;#mail2&#39;).value = &#39;lily@harbourline.lab&#39;</code>"],learnHtml:"The listener calls <code>preventDefault</code>, so the browser drops the pasted text. Your console is stronger than any listener.",answer:{steps:["<code>document.querySelector(&#39;#mail2&#39;).value = &#39;lily@harbourline.lab&#39;</code>"]},titleHtml:"The field <strong>Your email again</strong> refuses to be pasted into. Get an address into it from the console",detailHtml:"Or take the listener away. Any way counts"},{id:"key",title:"The page listens to a key on the whole `document`. Read the code: which key, together with **Alt**?",type:"answer_submitted",prompt:"Key",accept:["m","alt+m","alt m"],see:{t:"The events you will see",id:"s-the-events-you-will-see"},near:[{k:"ans",v:"alt",html:"Alt is the helper key. Which key must be pressed with it?"}],hints:["In Sources open <code>signal.js</code> and look for <code>keydown</code>.","<code>event.altKey &amp;&amp; event.key === ...</code>","The key is <strong>m</strong>."],learnHtml:"A shortcut that nobody told you about. Hidden panels for the staff are found exactly like this: by reading the listeners for keys.",answer:{v:"m"},titleHtml:"The page listens to a key on the whole <code>document</code>. Read the code: which key, together with <strong>Alt</strong>?"},{id:"service",title:"Open the service panel with it. Click into the page first, so that the page gets the key",detail:"On a phone, do the same from the console",type:"simulated_state",condition:"probe.service == true",see:{t:"The events you will see",id:"s-the-events-you-will-see"},near:[{k:"if",cond:"con.done",html:"The panel is still hidden. An event from the console needs both: <code>key: &#39;m&#39;</code> and <code>altKey: true</code>."}],hints:["Click on an empty place in the page, then hold Alt and press m.","From the console: <code>document.dispatchEvent(new KeyboardEvent(&#39;keydown&#39;, { key: &#39;m&#39;, altKey: true }))</code>"],learnHtml:"The page only gets keys when it has the focus. That is why you click into it first.",answer:{steps:["From the console: <code>document.dispatchEvent(new KeyboardEvent(&#39;keydown&#39;, { key: &#39;m&#39;, altKey: true }))</code>"]},titleHtml:"Open the service panel with it. Click into the page first, so that the page gets the key",detailHtml:"On a phone, do the same from the console"},{id:"clean",title:"In the console, press all **Done** buttons at once with one line",type:"simulated_state",condition:"probe.open == 0",see:{t:"Find the listeners",id:"s-find-the-listeners"},near:[{k:"if",cond:"console.ran ~ /querySelector\\('\\.done'\\)/",html:"<code>querySelector</code> gives only the first one. For all of them it is <code>querySelectorAll</code>."},{k:"if",cond:"console.ran ~ /remove\\(\\)/",html:"The entries are gone, but the counter does not know it. Press the buttons: <code>b.click()</code>."}],hints:["<code>document.querySelectorAll(&#39;.done&#39;)</code> gives the buttons. <code>.forEach(...)</code> does something with each.","<code>document.querySelectorAll(&#39;.done&#39;).forEach((b) =&gt; b.click())</code>"],learnHtml:"A list of elements, and the same action for each. This is how testers click through hundreds of buttons.",answer:{steps:["<code>document.querySelectorAll(&#39;.done&#39;).forEach((b) =&gt; b.click())</code>"]},titleHtml:"In the console, press all <strong>Done</strong> buttons at once with one line"},{id:"click",title:"Now you. In `~/site/app.js` write listener 1: a click on `#plus` counts the boxes. Try it at `https://dev.harbourline.lab/`",detail:"Count to 2 at least",type:"simulated_state",condition:"probe.count >= 2",see:{t:"Listeners",id:"s-listeners"},near:[{k:"if",cond:"probe.count == 1",html:"It counts. Click once more."},{k:"if",cond:"has(/home/learner/site/app.js, /addEventListener\\('click', \\w+\\(\\)/)",html:"You call the function at once. Hand it over without brackets, or write an arrow function."},{k:"if",cond:"has(/home/learner/site/app.js, /addEventListener/)",html:"The listener is in the file. Save, reload the page and click. An error would stand in the console."}],hints:["<code>$id(&#39;plus&#39;).addEventListener(&#39;click&#39;, () =&gt; { ... });</code>","Inside: <code>boxes += 1;</code> and <code>$id(&#39;count&#39;).textContent = boxes;</code>","Save, load <code>https://dev.harbourline.lab/</code>, and click twice. If nothing happens, look into the console."],learnHtml:"The first listener that you write from nothing. The button is <code>#plus</code>, the number stands in <code>#count</code>, and the variable <code>boxes</code> is already there.",answer:{cmds:[`sed -i "s|^// 1\\..*|\\$id('plus').addEventListener('click', () => {\\n  boxes += 1;\\n  \\$id('count').textContent = boxes;\\n});|" ~/site/app.js`]},titleHtml:"Now you. In <code>~/site/app.js</code> write listener 1: a click on <code>#plus</code> counts the boxes. Try it at <code>https://dev.harbourline.lab/</code>",detailHtml:"Count to 2 at least"},{id:"input",title:"Listener 2: while people type into `#text`, show how many of the 20 characters are left. Type something",type:"simulated_state",condition:"probe.left == true",see:{t:"The events you will see",id:"s-the-events-you-will-see"},near:[{k:"if",cond:"has(/home/learner/site/app.js, /'(change|keydown)'/)",html:"<code>change</code> waits until the field is left, and <code>keydown</code> comes before the letter is in the field. <code>input</code> is the right one."},{k:"if",cond:"has(/home/learner/site/app.js, /'input'/)",html:"The listener is in the file. Save, reload, and type into the field."}],hints:["The event is <code>input</code>. The text is in <code>$id(&#39;text&#39;).value</code>, and a text has a <code>length</code>.","<code>$id(&#39;left&#39;).textContent = 20 - $id(&#39;text&#39;).value.length;</code>","Save, reload, and type into the field."],learnHtml:"Now the same event that <code>drafts.js</code> uses. Here it helps the visitor, and nothing leaves the page.",answer:{cmds:[`sed -i "s|^// 2\\..*|\\$id('text').addEventListener('input', () => {\\n  \\$id('left').textContent = 20 - \\$id('text').value.length;\\n});|" ~/site/app.js`]},titleHtml:"Listener 2: while people type into <code>#text</code>, show how many of the 20 characters are left. Type something"},{id:"stay",title:"Listener 3: when the form is sent, stay on the page and put the text into the list. Send one",type:"simulated_state",condition:"probe.notes == true",see:{t:"Forms and preventDefault",id:"s-forms-and-preventdefault"},near:[{k:"if",cond:"sentLike(/^browser\\S* POST https:\\/\\/dev\\.harbourline\\.lab\\/echo/)",html:"The browser left the page. <code>event.preventDefault()</code> is missing, or the listener is not on the form."},{k:"if",cond:"has(/home/learner/site/app.js, /'submit'/)",html:"The listener is in the file. Reload, write a note, and press the button."}],hints:["The event is <code>submit</code>, on the <strong>form</strong> <code>#note</code>, not on the button.","<code>event.preventDefault();</code>, then make an <code>li</code> with the text and append it to <code>$id(&#39;notes&#39;)</code>.","Save, reload, type a note, press Keep it."],learnHtml:"If the page is left when you press the button, the browser has sent the form itself. The first line of the listener has to stop that.",answer:{cmds:[`sed -i "s|^// 3\\..*|\\$id('note').addEventListener('submit', (event) => {\\n  event.preventDefault();\\n  const li = document.createElement('li');\\n  li.textContent = \\$id('text').value;\\n  \\$id('notes').append(li);\\n});|" ~/site/app.js`]},titleHtml:"Listener 3: when the form is sent, stay on the page and put the text into the list. Send one"}],flags:[],quiz:[{id:"q1",prompt:"You click a button inside a form inside a `div`. Who can hear the click?",options:["All of them, and everything around","Only the element with a listener that was added first","Only the button","Only the form, because it owns the button"],correct:0,explanation:"Most events bubble: after the element itself, each element around it gets its turn, up to document and window.",promptHtml:"You click a button inside a form inside a <code>div</code>. Who can hear the click?",optionsHtml:["All of them, and everything around","Only the element with a listener that was added first","Only the button","Only the form, because it owns the button"],explHtml:"Most events bubble: after the element itself, each element around it gets its turn, up to document and window."},{id:"q2",prompt:"What does `event.preventDefault()` do in a listener for `submit`?",options:["It checks all fields","It removes the form","The browser does not send the form by itself","It stops other listeners"],correct:2,explanation:"It switches off what the browser would do on its own. Other listeners still run. To stop the event on its way up, there is stopPropagation.",promptHtml:"What does <code>event.preventDefault()</code> do in a listener for <code>submit</code>?",optionsHtml:["It checks all fields","It removes the form","The browser does not send the form by itself","It stops other listeners"],explHtml:"It switches off what the browser would do on its own. Other listeners still run. To stop the event on its way up, there is stopPropagation."},{id:"q3",prompt:"`button.addEventListener('click', save())`. What is wrong?",options:["Buttons only know submit","The listener needs a name","click must be written onclick","save runs at once"],correct:3,explanation:"With brackets the function is called in this moment. Hand over the function itself: `save` without brackets.",promptHtml:"<code>button.addEventListener(&#39;click&#39;, save())</code>. What is wrong?",optionsHtml:["Buttons only know submit","The listener needs a name","click must be written onclick","save runs at once"],explHtml:"With brackets the function is called in this moment. Hand over the function itself: <code>save</code> without brackets."},{id:"q4",prompt:"You type into a field and delete everything again. Can the site know what you typed?",options:["No, only the button Send submits data","Only after you accept cookies","Only if the field is a password field","Yes, a listener can send every change"],correct:3,explanation:"Scripts see each input event. Some services do this for honest reasons, such as keeping drafts or suggestions. Others record whole visits.",promptHtml:"You type into a field and delete everything again. Can the site know what you typed?",optionsHtml:["No, only the button Send submits data","Only after you accept cookies","Only if the field is a password field","Yes, a listener can send every change"],explHtml:"Scripts see each input event. Some services do this for honest reasons, such as keeping drafts or suggestions. Others record whole visits."},{id:"q5",prompt:"Where do you see which script listens to a button?",options:["Elements, Event Listeners","Application, Local storage","View page source, at the button","Network, Timing"],correct:0,explanation:"The pane lists the listeners of the element and, with Ancestors, those of the elements around it, each with file and line. The source shows only the old onclick attributes.",promptHtml:"Where do you see which script listens to a button?",optionsHtml:["Elements, Event Listeners","Application, Local storage","View page source, at the button","Network, Timing"],explHtml:"The pane lists the listeners of the element and, with Ancestors, those of the elements around it, each with file and line. The source shows only the old onclick attributes."}],groups:[{title:"Who is listening?",checks:["inline","submit","bubble"]},{title:"What the page notices",checks:["types","draft","paste","key","service","clean"]},{title:"Write your own",checks:["click","input","stay"]}],walk:`<ol>
<li>Find the button Horn in the tree and read <code>onclick</code>.</li>
<li>Search for <code>#send</code> in Elements, then Event Listeners, <code>submit</code>.</li>
<li>Select a button Done, then Event Listeners with Ancestors: <code>click</code>.</li>
<li>Open Network, type into the first field, wait half a second.</li>
<li>Follow the listener of the field <code>#msg</code>, or open <code>drafts.js</code> in Sources.</li>
<li><code>document.querySelector(&#39;#mail2&#39;).value = &#39;lily@harbourline.lab&#39;</code></li>
<li>In <code>signal.js</code> read the listener for <code>keydown</code>.</li>
<li>Click into the page, then press Alt and the key. From the console: <code>document.dispatchEvent(new KeyboardEvent(&#39;keydown&#39;, { key: &#39;m&#39;, altKey: true }))</code></li>
<li><code>document.querySelectorAll(&#39;.done&#39;).forEach((b) =&gt; b.click())</code></li>
<li>In <code>app.js</code>: <code>$id(&#39;plus&#39;).addEventListener(&#39;click&#39;, () =&gt; { boxes += 1; $id(&#39;count&#39;).textContent = boxes; });</code></li>
<li><code>$id(&#39;text&#39;).addEventListener(&#39;input&#39;, () =&gt; { $id(&#39;left&#39;).textContent = 20 - $id(&#39;text&#39;).value.length; });</code></li>
<li>The listener from &quot;Forms and preventDefault&quot;, with <code>$id(&#39;note&#39;)</code>, <code>$id(&#39;text&#39;)</code> and <code>$id(&#39;notes&#39;)</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a script waits for something to happen</li>
<li>Why one listener can serve a hundred buttons</li>
<li>How to find every listener of an element</li>
<li>What a page can notice about you</li>
<li>How to write listeners for clicks, typing and forms</li>
</ul>
<h2 id="s-listeners">Listeners</h2>
<p>Most scripts run for a moment, and then they wait. They have told the browser: &quot;call this function when something happens&quot;.</p>
<pre><code>const button = document.querySelector(&#39;#plus&#39;);
button.addEventListener(&#39;click&#39;, () =&gt; {
  console.log(&#39;clicked&#39;);
});
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>button</code></td>
<td>Who listens. Every element can, and also <code>document</code> and <code>window</code></td>
</tr>
<tr>
<td><code>&#39;click&#39;</code></td>
<td>The <strong>event</strong></td>
</tr>
<tr>
<td><code>() =&gt; { ... }</code></td>
<td>The <strong>listener</strong> or handler: a function that the browser calls</td>
</tr>
</tbody></table></div>
<p>You hand the function over, you do not call it. <code>addEventListener(&#39;click&#39;, save)</code> is right, <code>addEventListener(&#39;click&#39;, save())</code> runs <code>save</code> at once.</p>
<p>There is an older way, an attribute in the HTML: <code>&lt;button onclick=&quot;blow(2)&quot;&gt;</code>. It mixes text and program, it only allows one listener, and a good Content Security Policy forbids it. You still meet it in many pages.</p>
<h2 id="s-the-events-you-will-see">The events you will see</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Event</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>click</code></td>
<td>A click, a tap, or Enter on a button</td>
</tr>
<tr>
<td><code>input</code></td>
<td>Every single change in a field</td>
</tr>
<tr>
<td><code>change</code></td>
<td>A field has a new value and has been left, a box was ticked</td>
</tr>
<tr>
<td><code>keydown</code>, <code>keyup</code></td>
<td>A key goes down, comes up</td>
</tr>
<tr>
<td><code>submit</code></td>
<td>A form is about to be sent</td>
</tr>
<tr>
<td><code>focus</code>, <code>blur</code></td>
<td>A field is entered, is left</td>
</tr>
<tr>
<td><code>paste</code>, <code>copy</code></td>
<td>Something is pasted, copied</td>
</tr>
<tr>
<td><code>mousemove</code>, <code>scroll</code></td>
<td>Movement. Fires very often</td>
</tr>
<tr>
<td><code>DOMContentLoaded</code></td>
<td>On <code>document</code>: the HTML has been read</td>
</tr>
<tr>
<td><code>load</code></td>
<td>On <code>window</code>: pictures and all the rest have arrived, too</td>
</tr>
</tbody></table></div>
<p>The listener gets an <strong>event object</strong> with the details:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>event.target</code></td>
<td>The element where it happened</td>
</tr>
<tr>
<td><code>event.key</code>, <code>event.altKey</code>, <code>event.ctrlKey</code></td>
<td>Which key, with which helper key</td>
</tr>
<tr>
<td><code>event.preventDefault()</code></td>
<td>The browser shall not do what it normally does: follow the link, send the form, insert the pasted text</td>
</tr>
<tr>
<td><code>event.stopPropagation()</code></td>
<td>The event shall not go on to the elements around</td>
</tr>
</tbody></table></div>
<h2 id="s-bubbling">Bubbling</h2>
<p>A click on a button is also a click on the list around it, on the page, on the document. After the element itself, the event goes <strong>up</strong> through all its ancestors. This is called <strong>bubbling</strong>.</p>
<p>Programs use it: one listener sits on the list, and asks <code>event.target</code> which button it was.</p>
<pre><code>list.addEventListener(&#39;click&#39;, (event) =&gt; {
  if (!event.target.matches(&#39;.done&#39;)) return;
  event.target.closest(&#39;li&#39;).remove();
});
</code></pre>
<p>This is called <strong>event delegation</strong>. For you it means: a button without a listener can still do something. Look at its ancestors, too.</p>
<h2 id="s-find-the-listeners">Find the listeners</h2>
<p><strong>Elements, Event Listeners</strong> shows for the selected element: the event, the element on which the listener sits, and a link to the file and the line. With <strong>Ancestors</strong> ticked, you also see the elements around it, up to <code>document</code> and <code>window</code>.</p>
<p>In the console, <code>getEventListeners($0)</code> gives the same as an object, and <code>monitorEvents($0)</code> writes each event of the element to the console. Both exist only in the console.</p>
<p>If nothing helps: Sources, <strong>Event Listener Breakpoints</strong>. Lab 9 uses them.</p>
<p>You can also make events yourself:</p>
<pre><code>document.querySelector(&#39;#horn&#39;).click();
document.querySelectorAll(&#39;.done&#39;).forEach((b) =&gt; b.click());
</code></pre>
<p>A script that clicks looks almost the same to the page as a person. Only <code>event.isTrusted</code> is false then. If a site allows something &quot;only by a click of the button&quot;, that is not a protection.</p>
<h2 id="s-what-a-page-can-notice">What a page can notice</h2>
<p>Inside its own page, a script sees all that you do: each key, each movement of the mouse, how far you scroll, how long you wait, what you type <strong>and delete again</strong>. It does not need the button Send for that. <code>fetch</code> and <code>navigator.sendBeacon</code> send data at any moment.</p>
<p>There are honest uses, such as suggestions while you type, or drafts. And there are services that record whole visits like a film, for the marketing department. In 2017, researchers of Princeton University showed that such recorders had also collected passwords and other private data. In Europe a site must tell its visitors about it.</p>
<p>How to notice: open <strong>Network</strong>, type into the field, and watch whether requests appear. Then look at the listeners for <code>input</code>, <code>keydown</code> and <code>mousemove</code>.</p>
<p>A script can only listen in its own page. It does not hear what you type in another tab or in another program.</p>
<h2 id="s-forms-and-preventdefault">Forms and preventDefault</h2>
<p>Many forms today are not sent by the browser. A script takes the <code>submit</code> event, stops the browser, and sends the data itself:</p>
<pre><code>form.addEventListener(&#39;submit&#39;, (event) =&gt; {
  event.preventDefault();
  const li = document.createElement(&#39;li&#39;);
  li.textContent = input.value;
  list.append(li);
});
</code></pre>
<p>Without <code>preventDefault()</code> the page would be left, and everything that the script has shown would be gone.</p>
<p>Some sites use <code>preventDefault</code> against their visitors: no pasting into the field for the password, no right mouse button. Against pasting there is even advice from the experts: the British NCSC and NIST both say that pasting must be allowed, because password managers need it. And as a protection it is worth nothing. The console sets any value.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events" target="_blank" rel="noopener noreferrer">MDN: Introduction to events</a></li>
<li><a href="https://dom.spec.whatwg.org/#events" target="_blank" rel="noopener noreferrer">DOM standard: Events</a></li>
<li><a href="https://freedom-to-tinker.com/2017/11/15/no-boundaries-exfiltration-of-personal-data-by-session-replay-scripts/" target="_blank" rel="noopener noreferrer">Freedom to Tinker: No boundaries, exfiltration of personal data by session-replay scripts</a></li>
<li><a href="https://www.ncsc.gov.uk/blog-post/let-them-paste-passwords" target="_blank" rel="noopener noreferrer">NCSC: Let them paste passwords</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"08-promises-and-fetch",title:"Promises, fetch and modules",summary:"A page asks the server for data while you look at it, and the answer comes later. You learn how programs wait, talk to an API from the console, and see how a modern page is put together from many small files.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["javascript","promises","async","await","fetch","api","json","modules","import"],objectives:["Predict the order in which asynchronous code runs","Ask an API with fetch and read the answer","Send JSON with POST","Follow import and export through the files of a page"],standards:{owasp:["API3:2023"],cwe:["CWE-755"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","pad","editor","terminal","files","guide"],open:["tide","pad"],banner:!1,notify:{title:"From Paige: book it by hand",body:"The page for the berths only shows what is free. The button for booking comes next month. The API behind it is finished, though. Can you book berth 3 for the Mary Celestine without a button?",icon:"tide"},web:{sites:["berths",{use:"mine",files:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Tides</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main>
    <h1>Tides today</h1>
    <p id="high">Loading</p>
  </main>
  <script type="module" src="tides.js"><\/script>
</body>
</html>
`,"tides.json":`{ "place": "Quayside", "high": "11:52", "low": "18:07" }
`,"tides.js":`const high = document.querySelector('#high');

// ask for tides.json, and write the time of high water into the page
`}}],start:"https://berths.harbourline.lab/"},page:{probes:[{name:"high",url:"^https://dev\\.",expr:"/11:52/.test(document.querySelector('#high').textContent)"}],pad:{files:[{name:"1-order.js",code:`console.log('A');

setTimeout(() => {
  console.log('B');
}, 0);

console.log('C');
`},{name:"2-wait.js",id:"wait",code:`// stands for a server that needs a moment
const ask = () => new Promise((resolve) => {
  setTimeout(() => resolve({ ship: 'Grey Heron', berth: 2 }), 100);
});

async function show() {
  const answer = ask();
  console.log('The ship is', answer.ship);
}

show();
`,tests:[{out:"The ship is Grey Heron",later:!0},{swap:["'Grey Heron'","'Oak Lady'"],out:"The ship is Oak Lady",later:!0}]},{name:"3-catch.js",id:"catch",code:`const ask = async () => {
  throw new Error('The line is dead');
};

// must give the data, or the text 'No answer' when something goes wrong
async function load() {
  const data = await ask();
  return data;
}

load().then((x) => console.log('Result:', x));
`,tests:[{out:"Result: No answer",later:!0},{swap:["throw new Error('The line is dead')","return 'High tide 11:52'"],out:"Result: High tide 11:52",later:!0}]},{name:"4-together.js",id:"together",code:`const ask = (what, ms) => new Promise((ok) => setTimeout(() => ok(what), ms));

// each answer takes 300 ms. One after the other makes 900 ms.
// Ask all three at the same time: Promise.all([...])
async function all() {
  const t = Date.now();
  const a = await ask('berths', 300);
  const b = await ask('tides', 300);
  const c = await ask('ships', 300);
  console.log(a, b, c, Date.now() - t < 600 ? 'fast' : 'slow');
}

all();
`,tests:[{out:"berths tides ships fast",later:!0}]}]}}},checks:[{id:"order",title:"Script Pad, `1-order.js`: the timer waits 0 milliseconds. In which order do the letters appear?",detail:"Three letters without spaces",type:"answer_submitted",prompt:"Order",accept:["ACB","A C B","A, C, B"],see:{t:"Later",id:"s-later"},near:[{k:"ans",v:"ABC",html:"That is the order in the file. The timer puts its function into the queue, and the last line runs before it."}],hints:["A comes first, that is safe. What runs next: the line below, or the timer?","Run the file and look.","The order is <strong>ACB</strong>."],learnHtml:"Zero milliseconds sounds like now. But the function goes into the queue, and the queue has to wait until the program has come to its end.",answer:{v:"ACB"},titleHtml:"Script Pad, <code>1-order.js</code>: the timer waits 0 milliseconds. In which order do the letters appear?",detailHtml:"Three letters without spaces"},{id:"wait",title:"`2-wait.js` prints `undefined`, because it does not wait for the answer. One word is missing",type:"simulated_state",condition:"pad.wait",see:{t:"Promises",id:"s-promises"},near:[{k:"if",cond:"pad.said ~ /undefined/",html:"<code>answer</code> is still the promise. Write <code>await</code> in front of <code>ask()</code>."},{k:"if",cond:"pad.error ~ /await/",html:"<code>await</code> belongs in front of <code>ask()</code>, inside of the async function."}],hints:["The function is already <code>async</code>, so the word <code>await</code> is allowed in it.","<code>const answer = await ask();</code>"],learnHtml:"The program has a promise in its hand and asks it for a ship. A promise has no ship. It has to wait until the value is there.",answer:{steps:["<code>const answer = await ask();</code>"]},titleHtml:"<code>2-wait.js</code> prints <code>undefined</code>, because it does not wait for the answer. One word is missing"},{id:"catch",title:"`3-catch.js`: when the server does not answer, `load` must give the text `No answer`",type:"simulated_state",condition:"pad.catch",see:{t:"Promises",id:"s-promises"},near:[{k:"if",cond:"pad.error ~ /line is dead/",html:"Nobody has caught the error yet. The line with <code>await</code> must stand inside <code>try { }</code>."},{k:"if",cond:"pad.said ~ /Result. undefined/",html:"The error was caught, but <code>load</code> gives nothing back. <code>return &#39;No answer&#39;;</code>"}],hints:["<code>try { ... } catch (problem) { ... }</code> around the lines in <code>load</code>.","In the <code>catch</code> part: <code>return &#39;No answer&#39;;</code>"],learnHtml:"Lines die, servers restart. A page that says nothing is worse than one that says &quot;No answer&quot;. When <code>await</code> throws an error, <code>catch</code> takes it.",answer:{steps:["In the <code>catch</code> part: <code>return &#39;No answer&#39;;</code>"]},titleHtml:"<code>3-catch.js</code>: when the server does not answer, <code>load</code> must give the text <code>No answer</code>"},{id:"together",title:"`4-together.js` is slow, because it asks one after the other. Ask all three at once",type:"simulated_state",condition:"pad.together",see:{t:"Promises",id:"s-promises"},near:[{k:"if",cond:"pad.said ~ /slow/",html:"It still takes three times as long. Is there an <code>await</code> in front of a single <code>ask</code>?"},{k:"if",cond:"pad.said ~ /undefined/",html:"<code>Promise.all</code> gives one list. Take it apart: <code>const [a, b, c] = await ...</code>"}],hints:["Call <code>ask</code> three times inside of the square brackets, without <code>await</code> in front of each.","<code>const [a, b, c] = await Promise.all([ask(&#39;berths&#39;, 300), ask(&#39;tides&#39;, 300), ask(&#39;ships&#39;, 300)]);</code>"],learnHtml:"Nobody has to wait for the tides before asking for the ships. <code>Promise.all</code> takes a list of promises, and gives a list of values when all are there.",answer:{steps:["<code>const [a, b, c] = await Promise.all([ask(&#39;berths&#39;, 300), ask(&#39;tides&#39;, 300), ask(&#39;ships&#39;, 300)]);</code>"]},titleHtml:"<code>4-together.js</code> is slow, because it asks one after the other. Ask all three at once"},{id:"fetch",title:"In the console of `https://berths.harbourline.lab/`: `const r = await fetch('/api/berths')`, then `(await r.json()).length`. How many berths does the server know?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Ask a server",id:"s-ask-a-server"},near:[{k:"ans",v:"3",html:"That is what the page shows. The answer of the server has more."}],hints:["Open the berth page in Tidebrowser, then DevTools, Console. Run the two lines one after the other.","Did you read the body twice? It can be read only once. Run the first line again.","There are <strong>5</strong> berths."],learnHtml:"The console may use <code>await</code> directly. You ask with the same rights as the page, because you are in the page.",answer:{v:"5"},titleHtml:"In the console of <code>https://berths.harbourline.lab/</code>: <code>const r = await fetch(&#39;/api/berths&#39;)</code>, then <code>(await r.json()).length</code>. How many berths does the server know?"},{id:"hidden",title:"The page shows only the free ones. Which ship lies at berth 4, according to the answer of the server?",type:"answer_submitted",prompt:"Ship",accept:["Northern Lark"],see:{t:"The API behind the page",id:"s-the-api-behind-the-page"},near:[{k:"ans",v:"Grey Heron",html:"She lies at berth 2. Look for the id 4."}],hints:["Panel Network, request <code>berths</code>, tab Response. Or <code>await (await fetch(&#39;/api/berths/4&#39;)).json()</code>.","Look for the object with <code>&quot;id&quot;: 4</code> and read <code>ship</code>.","It is the <strong>Northern Lark</strong>."],learnHtml:"Compare the page with the answer. The page leaves out what is taken. That is only cosmetics: the names have already been sent to your browser.",answer:{v:"Northern Lark"},titleHtml:"The page shows only the free ones. Which ship lies at berth 4, according to the answer of the server?"},{id:"miss",title:"Ask for `/api/berths/99` with `fetch`. There is no such berth. What is the value of `ok` in the answer?",detail:"Look also at `status`. Did fetch complain?",type:"answer_submitted",prompt:"Value",accept:["false"],see:{t:"Ask a server",id:"s-ask-a-server"},near:[{k:"ans",v:"404",html:"That is the <code>status</code>. The task asks for <code>ok</code>."},{k:"ans",v:"true",html:"<code>ok</code> is only true for a status from 200 to 299."}],hints:["<code>const x = await fetch(&#39;/api/berths/99&#39;)</code>","Then <code>x.status</code> and <code>x.ok</code>.","<code>ok</code> is <strong>false</strong>, and <code>status</code> is 404."],learnHtml:"fetch is content: it asked and got an answer. That the answer is &quot;there is no such thing&quot; does not bother it. Programs that forget to look at <code>ok</code> show strange things.",answer:{v:"false"},titleHtml:"Ask for <code>/api/berths/99</code> with <code>fetch</code>. There is no such berth. What is the value of <code>ok</code> in the answer?",detailHtml:"Look also at <code>status</code>. Did fetch complain?"},{id:"book",title:"Book berth **3** for the **Mary Celestine**: send JSON with `POST` to `/api/bookings`",detail:"The API wants `berth` and `ship`",type:"simulated_state",condition:"store(berths, bookings ~ Mary Celestine)",see:{t:"Ask a server",id:"s-ask-a-server"},near:[{k:"if",cond:"sentLike(/ POST \\S*\\/api\\/bookings 415/)",html:"415 means: wrong type of body. Say with the header <code>Content-Type: application/json</code> what you send."},{k:"if",cond:"sentLike(/ POST \\S*\\/api\\/bookings 400/)",html:"400 means that the body is not valid JSON. Use <code>JSON.stringify</code> on the object."},{k:"if",cond:"sentLike(/ POST \\S*\\/api\\/bookings 422/)",html:"422 means that a value is missing. The names are <code>berth</code> and <code>ship</code>."},{k:"if",cond:"sentLike(/ POST \\S*\\/api\\/bookings 409/)",html:"409 means that this berth is taken. The task is about berth 3."}],hints:["You need <code>method</code>, <code>headers</code> and <code>body</code>. The body is <code>JSON.stringify({ berth: 3, ship: &#39;Mary Celestine&#39; })</code>.","<code>await fetch(&#39;/api/bookings&#39;, { method: &#39;POST&#39;, headers: { &#39;Content-Type&#39;: &#39;application/json&#39; }, body: JSON.stringify({ berth: 3, ship: &#39;Mary Celestine&#39; }) })</code>"],learnHtml:"No button is needed. The page would send the same request. Read the answer of the server when it refuses: it says what it wants.",answer:{steps:["<code>await fetch(&#39;/api/bookings&#39;, { method: &#39;POST&#39;, headers: { &#39;Content-Type&#39;: &#39;application/json&#39; }, body: JSON.stringify({ berth: 3, ship: &#39;Mary Celestine&#39; }) })</code>"]},titleHtml:"Book berth <strong>3</strong> for the <strong>Mary Celestine</strong>: send JSON with <code>POST</code> to <code>/api/bookings</code>",detailHtml:"The API wants <code>berth</code> and <code>ship</code>"},{id:"files",title:"The page loads its script as a **module**. How many `.js` files does it get in total? Panel Network or Sources",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Modules",id:"s-modules"},near:[{k:"ans",v:"1",html:"Only one stands in the HTML. It imports others. Look into Network."},{k:"ans",v:"2",html:"<code>main.js</code> counts as well."}],hints:["Reload the page with Network open, and click the filter <strong>JS</strong>.","Or count them in Sources, folder <code>js</code>.","There are <strong>3</strong>."],learnHtml:"The HTML names only one script. This one imports two others. In Network you see how the browser finds them step by step: first <code>main.js</code>, then the rest.",answer:{v:"3"},titleHtml:"The page loads its script as a <strong>module</strong>. How many <code>.js</code> files does it get in total? Panel Network or Sources"},{id:"private",title:"Type `perNight(60)` into the console. The page uses this function, but the console says: Uncaught ...?",detail:"The kind of the error, one word",type:"answer_submitted",prompt:"Error",accept:["ReferenceError","/^(uncaught )?referenceerror\\b/"],see:{t:"Modules",id:"s-modules"},near:[{k:"ans",v:"TypeError",html:"That would be a value of the wrong kind. Here the name does not exist at all. Read the red line again."}],hints:["Type it and press Enter. The word before the colon is the kind of the error.","It is a <strong>ReferenceError</strong>: perNight is not defined."],learnHtml:"The names of a module are only known inside its file. The console stands outside. That is tidiness, not protection.",answer:{v:"ReferenceError"},titleHtml:"Type <code>perNight(60)</code> into the console. The page uses this function, but the console says: Uncaught ...?",detailHtml:"The kind of the error, one word"},{id:"import",title:"Get it anyway: `const m = await import('/js/rates.js')`. What does a berth of **100** metres cost for one night?",type:"answer_submitted",prompt:"Pounds",accept:["190"],see:{t:"Modules",id:"s-modules"},near:[{k:"ans",v:"150",html:"That is only the part for the metres. Let the function calculate: <code>m.perNight(100)</code>."}],hints:["Run the line from the task. Then <code>m</code> holds the functions. Type <code>m</code> to see them.","<code>m.perNight(100)</code>","It costs <strong>190</strong> pounds: 40, plus 100 times 1.5."],learnHtml:"What the page can load, you can load. <code>import()</code> with brackets gets a module while the program runs, and gives you everything that it exports.",answer:{v:"190"},titleHtml:"Get it anyway: <code>const m = await import(&#39;/js/rates.js&#39;)</code>. What does a berth of <strong>100</strong> metres cost for one night?"},{id:"write",title:"Your page: in `~/site/tides.js`, fetch `tides.json` and write the time of high water into `#high`",detail:"`https://dev.harbourline.lab/`",type:"simulated_state",condition:"probe.high == true && sentLike(/^browser\\S* GET https:\\/\\/dev\\.harbourline\\.lab\\/tides\\.json 200/)",see:{t:"Ask a server",id:"s-ask-a-server"},near:[{k:"if",cond:"sentLike(/^browser\\S* GET https:\\/\\/dev\\.harbourline\\.lab\\/tides\\.json 200/)",html:"The file has arrived in the page. Now read it with <code>await answer.json()</code>, and write <code>high</code> into the page."},{k:"if",cond:"has(/home/learner/site/tides.js, /fetch\\(/)",html:"The call is in the file. Save and load the page. The console shows what went wrong."}],hints:["<code>const answer = await fetch(&#39;tides.json&#39;);</code> and <code>const tides = await answer.json();</code>","<code>high.textContent = &#39;High water at &#39; + tides.high;</code>","Save, then load <code>https://dev.harbourline.lab/</code>."],learnHtml:"Your script is a module, so <code>await</code> works at the top level. Two steps: get the answer, then read its body.",answer:{cmds:["cat >> ~/site/tides.js << 'EOF'","const answer = await fetch('tides.json');","const tides = await answer.json();","high.textContent = `High water at ${tides.high}`;","EOF"]},titleHtml:"Your page: in <code>~/site/tides.js</code>, fetch <code>tides.json</code> and write the time of high water into <code>#high</code>",detailHtml:"<code>https://dev.harbourline.lab/</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does `fetch('/api/berths')` give you at once, without `await`?",options:["A promise","The status of the answer","The data of the berths","Nothing, until the page is reloaded"],correct:0,explanation:"A promise is an object that stands for a result that comes later. await waits for it and gives the result.",promptHtml:"What does <code>fetch(&#39;/api/berths&#39;)</code> give you at once, without <code>await</code>?",optionsHtml:["A promise","The status of the answer","The data of the berths","Nothing, until the page is reloaded"],explHtml:"A promise is an object that stands for a result that comes later. await waits for it and gives the result."},{id:"q2",prompt:"The server answers with status 500. What does `await fetch(...)` do?",options:["It tries again three times","It gives an answer with ok false","It gives null","It throws an error with the text of the server"],correct:1,explanation:"fetch only fails when there is no answer at all. A 404 or 500 is an answer. A program must look at ok or status itself.",promptHtml:"The server answers with status 500. What does <code>await fetch(...)</code> do?",optionsHtml:["It tries again three times","It gives an answer with ok false","It gives null","It throws an error with the text of the server"],explHtml:"fetch only fails when there is no answer at all. A 404 or 500 is an answer. A program must look at ok or status itself."},{id:"q3",prompt:"Where can you use `await`?",options:["Only inside of a loop","Only behind fetch","In async functions, in modules and in the console","Everywhere, in every script since the year 2017"],correct:2,explanation:"An ordinary function cannot wait. The word async in front of it changes that. In a module it also works at the top level.",promptHtml:"Where can you use <code>await</code>?",optionsHtml:["Only inside of a loop","Only behind fetch","In async functions, in modules and in the console","Everywhere, in every script since the year 2017"],explHtml:"An ordinary function cannot wait. The word async in front of it changes that. In a module it also works at the top level."},{id:"q4",prompt:'A script is loaded with `type="module"`. What is different?',options:["It runs before the rest of the page has been read by the browser","Its names stay inside, and it can import other files","It may not use fetch","Only administrators can read it"],correct:1,explanation:"Modules have a scope of their own and run after the HTML has been read. Everybody can still download and read them.",promptHtml:"A script is loaded with <code>type=&quot;module&quot;</code>. What is different?",optionsHtml:["It runs before the rest of the page has been read by the browser","Its names stay inside, and it can import other files","It may not use fetch","Only administrators can read it"],explHtml:"Modules have a scope of their own and run after the HTML has been read. Everybody can still download and read them."},{id:"q5",prompt:"The page only shows free berths, but the API sends all of them with the names of the ships. What does that mean?",options:["The browser deletes the names after filtering","Every visitor can read the names","Only visitors with an account can read them","Nothing, because the page hides the others"],correct:1,explanation:"Filtering in the page happens after the data has arrived. What a visitor must not see, the server must not send.",promptHtml:"The page only shows free berths, but the API sends all of them with the names of the ships. What does that mean?",optionsHtml:["The browser deletes the names after filtering","Every visitor can read the names","Only visitors with an account can read them","Nothing, because the page hides the others"],explHtml:"Filtering in the page happens after the data has arrived. What a visitor must not see, the server must not send."}],groups:[{title:"Wait for it",checks:["order","wait","catch","together"]},{title:"Talk to the API",checks:["fetch","hidden","miss","book"]},{title:"Modules",checks:["files","private","import","write"]}],walk:`<ol>
<li>Read <code>1-order.js</code>, decide, run it.</li>
<li><code>const answer = await ask();</code></li>
<li>Put <code>try { ... } catch { return &#39;No answer&#39;; }</code> around the two lines.</li>
<li><code>const [a, b, c] = await Promise.all([ask(&#39;berths&#39;, 300), ask(&#39;tides&#39;, 300), ask(&#39;ships&#39;, 300)]);</code></li>
<li>In the console of the berth page run both lines.</li>
<li><code>(await (await fetch(&#39;/api/berths&#39;)).json())[3]</code>, or click the request in Network, Response.</li>
<li><code>(await fetch(&#39;/api/berths/99&#39;)).ok</code></li>
<li>The call from &quot;Ask a server&quot;.</li>
<li>Reload with Network open and click the filter JS.</li>
<li><code>perNight(60)</code></li>
<li><code>m.perNight(100)</code></li>
<li><code>const r = await fetch(&#39;tides.json&#39;); const t = await r.json(); high.textContent = t.high;</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why some lines of a program run later than those below them</li>
<li>What a promise is, and what <code>async</code> and <code>await</code> do</li>
<li>How a page talks to an API, and how you do the same from the console</li>
<li>What an answer with an error looks like</li>
<li>How modern pages are built from modules</li>
</ul>
<h2 id="s-later">Later</h2>
<p>JavaScript in a page does one thing at a time. If it waited for a slow server, the whole page would freeze. So it does not wait. It says &quot;call me when it is there&quot;, and goes on.</p>
<pre><code>console.log(&#39;A&#39;);
setTimeout(() =&gt; console.log(&#39;B&#39;), 0);
console.log(&#39;C&#39;);                         A, C, B
</code></pre>
<p><code>setTimeout</code> puts the function into a queue, even with 0 milliseconds. The queue gets its turn when the running program has finished. This is called the <strong>event loop</strong>: run one piece to its end, then take the next one from the queue. Clicks, answers of servers and timers all wait in it.</p>
<h2 id="s-promises">Promises</h2>
<p>A <strong>promise</strong> is an object that stands for a result that is not there yet. It has three states:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>State</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>pending</td>
<td>Still waiting</td>
</tr>
<tr>
<td>fulfilled</td>
<td>Here is the value</td>
</tr>
<tr>
<td>rejected</td>
<td>It went wrong, here is the error</td>
</tr>
</tbody></table></div>
<p>The older style hands over functions:</p>
<pre><code>ask()
  .then((answer) =&gt; console.log(answer.ship))
  .catch((problem) =&gt; console.log(&#39;No answer&#39;));
</code></pre>
<p>The newer one reads like an ordinary program:</p>
<pre><code>async function show() {
  try {
    const answer = await ask();
    console.log(answer.ship);
  } catch (problem) {
    console.log(&#39;No answer&#39;);
  }
}
</code></pre>
<ul>
<li><strong><code>await</code></strong> waits for the promise and gives its value. If it was rejected, <code>await</code> throws the error.</li>
<li><strong><code>async</code></strong> in front of a function allows <code>await</code> inside. Such a function always returns a promise itself.</li>
<li><strong><code>try</code> and <code>catch</code></strong> catch the error. If nobody does, the console says <code>Uncaught (in promise)</code>.</li>
</ul>
<p>Forgetting <code>await</code> is the most common mistake. Then you hold the promise and not the value, and <code>answer.ship</code> is <code>undefined</code>.</p>
<p>Several at once: <code>const [a, b] = await Promise.all([ask1(), ask2()]);</code>. Both start immediately, and the slowest one decides how long it takes.</p>
<p>You can use <code>await</code> in async functions, in modules, and in the console.</p>
<h2 id="s-ask-a-server">Ask a server</h2>
<pre><code>const r = await fetch(&#39;/api/berths&#39;);
r.status              200
r.ok                  true for 200 to 299
r.headers.get(&#39;content-type&#39;)
const data = await r.json();     reads the body as JSON
</code></pre>
<p>There are <strong>two</strong> things to wait for: first the head of the answer arrives, then its body. <code>r.json()</code> and <code>r.text()</code> read the body, and that works only once.</p>
<p><strong>fetch does not complain about 404 or 500.</strong> An answer is an answer. It is only rejected when no answer comes at all, or when the browser hides the answer (the same-origin policy, module 15). A good program asks <code>if (!r.ok)</code>.</p>
<p>Sending data:</p>
<pre><code>await fetch(&#39;/api/bookings&#39;, {
  method: &#39;POST&#39;,
  headers: { &#39;Content-Type&#39;: &#39;application/json&#39; },
  body: JSON.stringify({ berth: 3, ship: &#39;Mary Celestine&#39; }),
});
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>method</code></td>
<td>GET if you say nothing</td>
</tr>
<tr>
<td><code>headers</code></td>
<td>Without the right <code>Content-Type</code>, many servers refuse the body</td>
</tr>
<tr>
<td><code>body</code></td>
<td>A text. So the object needs <code>JSON.stringify</code></td>
</tr>
</tbody></table></div>
<p>Older scripts use <code>XMLHttpRequest</code> for the same. In DevTools both stand under <strong>Fetch/XHR</strong>.</p>
<h2 id="s-the-api-behind-the-page">The API behind the page</h2>
<p>Pages show data, and an <strong>API</strong> delivers it. An API is a set of addresses that answer programs instead of people, mostly with JSON.</p>
<p>For a tester the API is the interesting part. The page shows what its author wanted to show. The API often sends more. Here, the page shows only the free berths, and the answer holds all of them with the names of the ships. <strong>Filtering in the browser hides nothing.</strong> The list of the most frequent mistakes in APIs has a place for exactly that (OWASP API3:2023).</p>
<p>You find the addresses in the panel Network, and in the scripts: search all files for <code>fetch(</code> or <code>/api/</code>.</p>
<p>You do not need the page to use them. The console does it with your session, curl does it without.</p>
<h2 id="s-modules">Modules</h2>
<p>Large pages split their scripts into files that name each other:</p>
<pre><code>// rates.js
export function perNight(length) { return 40 + length * 1.5; }

// main.js
import { perNight } from &#39;./rates.js&#39;;
</code></pre>
<p>The page only names the first one: <code>&lt;script type=&quot;module&quot; src=&quot;/js/main.js&quot;&gt;&lt;/script&gt;</code>. The browser reads it, sees the <code>import</code> lines and gets the others.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Ordinary script</th>
<th>Module</th>
</tr>
</thead>
<tbody><tr>
<td>Its names are known in the whole page</td>
<td>Its names stay inside the file</td>
</tr>
<tr>
<td>Runs where it stands</td>
<td>Runs after the HTML has been read</td>
</tr>
<tr>
<td>No import</td>
<td><code>import</code> and <code>export</code></td>
</tr>
<tr>
<td><code>await</code> only in async functions</td>
<td><code>await</code> also at the top level</td>
</tr>
</tbody></table></div>
<p>The console does not know the names in a module. But everybody can load it once more: <code>const m = await import(&#39;/js/rates.js&#39;)</code>, then <code>m.perNight(60)</code>. This is a good way to try a function of a page without understanding the rest.</p>
<p>Programs called <strong>bundlers</strong> put many modules into one or two large files, to save requests. Such files are the subject of lab 10.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises" target="_blank" rel="noopener noreferrer">MDN: Using promises</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" target="_blank" rel="noopener noreferrer">MDN: Using the Fetch API</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules" target="_blank" rel="noopener noreferrer">MDN: JavaScript modules</a></li>
<li><a href="https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/" target="_blank" rel="noopener noreferrer">OWASP API3:2023 Broken Object Property Level Authorization</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"09-the-debugger",title:"The debugger",summary:"The best tool in DevTools, and the one that most people never open. You stop a running page at any line, look into every variable, go on step by step, and change a value while the page holds its breath. Then the mistakes find themselves.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["devtools","sources","breakpoints","stepping","scope","call-stack","exceptions","javascript"],objectives:["Set breakpoints and step through a program","Read scope and call stack","Use conditional breakpoints logpoints and pauses on errors events and requests","Find and repair a mistake with these tools"],standards:{cwe:["CWE-682","CWE-476"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","pad","guide"],open:["tide"],banner:!1,notify:{title:"From Martin: wrong prices",body:"Customers whose name begins with Quay get 10 percent off. For 40 kg inside the United Kingdom that should make 28.80 pounds, but the page says something else. The total of the week is nonsense, too, and the label does not print. I have looked at the code for an hour. I see nothing.",icon:"tide"},web:{sites:["quotes"],start:"https://quotes.harbourline.lab/"},page:{probes:[{name:"result",url:"^https://quotes",expr:"document.getElementById('result').textContent"}],pad:{free:!1,files:[{name:"price.js",id:"price",code:`// the function from the page. discount() is right: it gives the percent
const RATES = { uk: 0.5, eu: 0.9, us: 2.1 };
const discount = (customer) => (customer.startsWith('Quay') ? 10 : 0);

function price(kg, zone, customer) {
  const base = 12;
  const freight = kg * RATES[zone];
  const off = discount(customer);
  const total = base + freight - off;
  return total;
}

console.log(price(40, 'uk', 'Quay Wine').toFixed(2));
`,tests:[{t:"price(40, 'uk', 'Quay Wine').toFixed(2)",want:"28.80"},{t:"price(40, 'uk', 'Oak Boats').toFixed(2)",want:"32.00"},{t:"price(100, 'eu', 'Quayside Inn').toFixed(2)",want:"91.80"}]}]}}},checks:[{id:"stop",title:"Panel **Sources**, file `quote.js`: click the number of line **22** and set a breakpoint",type:"simulated_state",condition:"dbg.stop == quote.js:22",see:{t:"Stop at a line",id:"s-stop-at-a-line"},near:[{k:"if",cond:"src.file == quote.js",html:"The file is open. Now click the number 22 at the left edge."},{k:"if",cond:"dbg.stops >= 1",html:"There is a breakpoint, but at another line. Click it to take it away, and click 22."}],hints:["Open DevTools, Sources. In the list of files on the left open <code>js</code>, then <code>quote.js</code>.","Click the number 22 itself, not the text next to it. A blue mark appears."],learnHtml:"You want to see the values before they are mixed together. Line 22 calculates the total, so stop there.",answer:{steps:["Click the number 22 itself, not the text next to it.","A blue mark appears."]},titleHtml:"Panel <strong>Sources</strong>, file <code>quote.js</code>: click the number of line <strong>22</strong> and set a breakpoint"},{id:"pause",title:"Press **Calculate** in the page. The program stops at your line",type:"simulated_state",condition:"dbg.was.breakpoint == quote.js:22",see:{t:"Stop at a line",id:"s-stop-at-a-line"},near:[{k:"if",cond:"dbg.stop",html:"The breakpoint is set. Now press <strong>Calculate</strong> in the page."}],hints:["The values in the form can stay as they are. Press <strong>Calculate</strong> in the page above.","If the page is small, close nothing: scroll in it, or pull the edge of the DevTools down."],learnHtml:"The submit listener calls <code>price</code>, and <code>price</code> comes to line 22. The page freezes, and the line has a yellow background. It has not run yet.",answer:{steps:["If the page is small, close nothing: scroll in it, or pull the edge of the DevTools down."]},titleHtml:"Press <strong>Calculate</strong> in the page. The program stops at your line"},{id:"scope",title:"On the right, open **Scope**, Local. Which value has `freight`?",type:"answer_submitted",prompt:"Value",accept:["20"],see:{t:"What do you see when it stops?",id:"s-what-do-you-see-when-it-stops"},near:[{k:"ans",v:"12",html:"That is <code>base</code>. Look one line further."},{k:"ans",v:"40",html:"That is <code>kg</code>. The task asks for <code>freight</code>."}],hints:["On the right, below Scope, stands Local with <code>base</code>, <code>freight</code>, <code>off</code> and the parameters.","The page must be stopped. If it is not, press Calculate again.","<code>freight</code> is <strong>20</strong>."],learnHtml:"Here are all the names of the function with their values. No guessing any more. Compare them with what you expect for 40 kg and a rate of 0.5.",answer:{v:"20"},titleHtml:"On the right, open <strong>Scope</strong>, Local. Which value has <code>freight</code>?"},{id:"stack",title:"**Call Stack**: from which line of `quote.js` was `price` called?",type:"answer_submitted",prompt:"Line",accept:["30","quote.js:30"],see:{t:"What do you see when it stops?",id:"s-what-do-you-see-when-it-stops"},near:[{k:"ans",v:"22",html:"That is where you are now. The caller is the entry below."},{k:"ans",v:"26",html:"That is where the listener begins. The call itself stands a few lines below."}],hints:["Below Scope stands Call Stack. The top entry is <code>price</code>, the place where you are.","The entry below it is the caller. Its line stands at the right.","It is line <strong>30</strong>."],learnHtml:"A function does not know who called it. The call stack does. In a strange page this list is worth more than the code itself.",answer:{v:"30"},titleHtml:"<strong>Call Stack</strong>: from which line of <code>quote.js</code> was <code>price</code> called?"},{id:"over",title:"Go on by one line with **Step over** (F10), and read `total`. Which value does it get, before it goes back to the page?",type:"answer_submitted",prompt:"Value",accept:["22"],see:{t:"Go on in steps",id:"s-go-on-in-steps"},near:[{k:"ans",v:"28.80",html:"That is what it should be. Read what Scope shows after one step."},{k:"ans",v:"32",html:"That would be the total without a discount. Press Step over once, and read <code>total</code>."}],hints:["Press the button with the arrow over a dot, or F10.","Then read <code>total</code> in Scope.","It is <strong>22</strong>, and Martin expects 28.80."],learnHtml:"Step over runs exactly this line. Now <code>total</code> has a value, and it is the wrong one. The mistake is on this line or above it.",answer:{v:"22"},titleHtml:"Go on by one line with <strong>Step over</strong> (F10), and read <code>total</code>. Which value does it get, before it goes back to the page?"},{id:"into",title:"Now look into `discount`. Stop at line 21, press Calculate again, and use **Step into** (F11)",type:"simulated_state",condition:"dbg.into && dbg.fn == discount",see:{t:"Go on in steps",id:"s-go-on-in-steps"},near:[{k:"if",cond:"dbg.over",html:"Step over ran the call in one go. For the way inside, use Step into."},{k:"if",cond:"dbg.paused == breakpoint",html:"You are stopped. If this is line 21, press Step into."}],hints:["Press Resume first. Set a breakpoint at line 21, and press Calculate.","At line 21 press <strong>Step into</strong> (the arrow down to a dot, or F11). You land in line 11."],learnHtml:"12 plus 20 is 32. So the 10 must be the problem. Where does it come from? Follow the call into the function.",answer:{steps:["At line 21 press <strong>Step into</strong> (the arrow down to a dot, or F11).","You land in line 11."]},titleHtml:"Now look into <code>discount</code>. Stop at line 21, press Calculate again, and use <strong>Step into</strong> (F11)"},{id:"change",title:"Change the running program: while it is stopped at line 22, set `off` to `3.2`, and press Resume. The page must say 28.80",detail:"Click the value in Scope, or type `off = 3.2` in the console",type:"simulated_state",condition:"dbg.set == off && probe.result ~ /28\\.80/",see:{t:"What do you see when it stops?",id:"s-what-do-you-see-when-it-stops"},near:[{k:"if",cond:"dbg.set == off",html:"The value has been changed. Press Resume, and read the result in the page. If it is not 28.80, do it again at line 22 with 3.2."},{k:"if",cond:"dbg.set == total",html:"Good idea, but the task is about <code>off</code>. Do it again at line 22."}],hints:["Take the breakpoint at 21 away, and let the program run to line 22. In Scope click the 10 behind <code>off</code>, type <code>3.2</code> and press Enter.","Or type <code>off = 3.2</code> in the console. Then press Resume."],learnHtml:"10 percent of 32 pounds are 3.20. Try it out before you repair anything: give the program the right value, and see whether the page is happy.",answer:{steps:["Or type <code>off = 3.2</code> in the console.","Then press Resume."]},titleHtml:"Change the running program: while it is stopped at line 22, set <code>off</code> to <code>3.2</code>, and press Resume. The page must say 28.80",detailHtml:"Click the value in Scope, or type <code>off = 3.2</code> in the console"},{id:"cond",title:"**Total of the week** shows nonsense. Set a **conditional** breakpoint at line 38 that stops only when the price is a text: `typeof entry.price === 'string'`. Which customer is it?",detail:"Right-click the line number",type:"answer_submitted",prompt:"Customer",accept:["Oak Boats"],see:{t:"Breakpoints for special cases",id:"s-breakpoints-for-special-cases"},near:[{k:"ans",v:"Quay Wine",html:"Is that the first round? Then the breakpoint has no condition. The one with the text is another customer."},{k:"ans",v:"Mill and Sons",html:"The price of this one is a number, without quotes. Look for the text."}],hints:["Right-click the number 38 and choose <strong>Add conditional breakpoint</strong>. On a phone, hold the number for a moment.","<code>typeof entry.price === &#39;string&#39;</code>. Then press <strong>Total of the week</strong>.","Open <code>entry</code> in Scope. The customer is <strong>Oak Boats</strong>."],learnHtml:"40, 65, 30 and 25 should make 160. The page joins a text somewhere. You could step through each round. Or you tell the debugger what you are looking for.",answer:{v:"Oak Boats"},titleHtml:"<strong>Total of the week</strong> shows nonsense. Set a <strong>conditional</strong> breakpoint at line 38 that stops only when the price is a text: <code>typeof entry.price === &#39;string&#39;</code>. Which customer is it?",detailHtml:"Right-click the line number"},{id:"log",title:"Do it again without stopping: a **logpoint** at line 38 that writes `entry.customer, entry.price` into the console",type:"simulated_state",condition:"dbg.log && console.log ~ /(Quay Wine|Oak Boats)\\D+\\d+/",see:{t:"Breakpoints for special cases",id:"s-breakpoints-for-special-cases"},near:[{k:"if",cond:"dbg.log",html:"The logpoint is set. Press <strong>Total of the week</strong>. If the page is stopped, press Resume first."}],hints:["Right-click 38 once more. If the conditional breakpoint is still there, choose Edit logpoint or remove it first.","Write <code>entry.customer, entry.price</code>. Resume if the page is stopped, and press <strong>Total of the week</strong>."],learnHtml:"A logpoint is a <code>console.log</code> without touching the code. The page does not stop. It tells you what goes by.",answer:{steps:["Write <code>entry.customer, entry.price</code>.","Resume if the page is stopped, and press <strong>Total of the week</strong>."]},titleHtml:"Do it again without stopping: a <strong>logpoint</strong> at line 38 that writes <code>entry.customer, entry.price</code> into the console"},{id:"error",title:"**Print the label** does nothing. Tick **Pause on uncaught exceptions**, and press it again. In which line does the program fall over?",type:"answer_submitted",prompt:"Line",accept:["46","quote.js:46"],see:{t:"Breakpoints for special cases",id:"s-breakpoints-for-special-cases"},near:[{k:"ans",v:"51",html:"This line called the function. The error happened further inside. Look at the yellow line."},{k:"ans",v:"45",html:"This line still worked. The next one did not."}],hints:["The option stands below <strong>Breakpoints</strong> on the right.","Press <strong>Print the label</strong>. The yellow line is the place.","It is line <strong>46</strong>: <code>order.address</code> does not exist, so it has no <code>town</code>."],learnHtml:"The console shows the error, but afterwards everything is gone. With this option the program stops in the moment of the fall, with all its values.",answer:{v:"46"},titleHtml:"<strong>Print the label</strong> does nothing. Tick <strong>Pause on uncaught exceptions</strong>, and press it again. In which line does the program fall over?"},{id:"fetch",title:"The page tells the server about you when it loads. Add an **XHR/fetch Breakpoint** for `/api/`, and reload. It must stop there",type:"simulated_state",condition:"dbg.was.fetch",see:{t:"Breakpoints for special cases",id:"s-breakpoints-for-special-cases"},near:[{k:"if",cond:"dbg.fetch",html:"The breakpoint is there. Reload the page, because the request is only sent while it loads."}],hints:["Open <strong>XHR/fetch Breakpoints</strong> and click the plus. A part of the address is enough: <code>/api/</code>.","Then reload the page with the round arrow. If it is stopped somewhere else, press Resume."],learnHtml:"You know what happens: a request goes out. You want to know which line sends it. Stop on the address, and read the call stack.",answer:{steps:["Then reload the page with the round arrow.","If it is stopped somewhere else, press Resume."]},titleHtml:"The page tells the server about you when it loads. Add an <strong>XHR/fetch Breakpoint</strong> for <code>/api/</code>, and reload. It must stop there"},{id:"event",title:"You do not know the code behind a button? Tick `click` in the **Event Listener Breakpoints**, and press any button of the page",type:"simulated_state",condition:"dbg.was.event",see:{t:"Breakpoints for special cases",id:"s-breakpoints-for-special-cases"},near:[{k:"if",cond:"dbg.events",html:"The event is ticked. Press a button of the page now. If the page is stopped, press Resume first."}],hints:["Open <strong>Event Listener Breakpoints</strong>, then Mouse, and tick <code>click</code>.","Press <strong>Total of the week</strong> or <strong>Print the label</strong> in the page."],learnHtml:"This is the way into any page: tick <code>click</code>, press the button that interests you, and you stand in the first line of its code.",answer:{steps:["Press <strong>Total of the week</strong> or <strong>Print the label</strong> in the page."]},titleHtml:"You do not know the code behind a button? Tick <code>click</code> in the <strong>Event Listener Breakpoints</strong>, and press any button of the page"},{id:"repair",title:"You have seen the mistake: `off` is a percent, and the program takes away pounds. Repair `price` in the Script Pad",type:"simulated_state",condition:"pad.price",see:{t:"How to hunt a mistake",id:"s-how-to-hunt-a-mistake"},near:[{k:"if",cond:"pad.said ~ /^30\\.00$/",html:"You take the percent from the freight only. It counts for base and freight together. Use brackets."},{k:"if",cond:"pad.said ~ /^22\\.00$/",html:"This is still the old result. <code>off</code> is a percent, not pounds."}],hints:["10 percent off means: take 90 percent of it. As a factor: <code>1 - off / 100</code>.","<code>const total = (base + freight) * (1 - off / 100);</code>"],learnHtml:"You know the cause, because you have tried it. Now the repair in the code. <code>discount</code> gives a percent, so the total must be reduced by this part.",answer:{steps:["<code>const total = (base + freight) * (1 - off / 100);</code>"]},titleHtml:"You have seen the mistake: <code>off</code> is a percent, and the program takes away pounds. Repair <code>price</code> in the Script Pad"}],flags:[],quiz:[{id:"q1",prompt:"The program is stopped at line 22. Has line 22 already run?",options:["Yes, it was the last one","No, it runs next","Only if it contains a call","Half of it"],correct:1,explanation:"The debugger stops before the marked line. That is why `total` has no value yet when you stop at the line in which it is calculated.",promptHtml:"The program is stopped at line 22. Has line 22 already run?",optionsHtml:["Yes, it was the last one","No, it runs next","Only if it contains a call","Half of it"],explHtml:"The debugger stops before the marked line. That is why <code>total</code> has no value yet when you stop at the line in which it is calculated."},{id:"q2",prompt:"What is the difference between Step over and Step into?",options:["Into only works for errors","Over goes back to the caller","Into follows a call into the function, over does not","Over skips the line and does not run it, into does"],correct:2,explanation:"Both run the line. If there is a call in it, into takes you inside of the function, and over waits until the function is finished.",promptHtml:"What is the difference between Step over and Step into?",optionsHtml:["Into only works for errors","Over goes back to the caller","Into follows a call into the function, over does not","Over skips the line and does not run it, into does"],explHtml:"Both run the line. If there is a call in it, into takes you inside of the function, and over waits until the function is finished."},{id:"q3",prompt:"A loop runs 5000 times, and only one round is wrong. What do you use?",options:["A conditional breakpoint","Step over in every round","A second browser","Resume, 5000 times"],correct:0,explanation:"It stops only when the expression is true, for example `typeof entry.price === 'string'`.",promptHtml:"A loop runs 5000 times, and only one round is wrong. What do you use?",optionsHtml:["A conditional breakpoint","Step over in every round","A second browser","Resume, 5000 times"],explHtml:"It stops only when the expression is true, for example <code>typeof entry.price === &#39;string&#39;</code>."},{id:"q4",prompt:"What does the call stack show?",options:["All functions of the file","Which functions have called each other to get here","Every variable of the page","The order in which the network requests were sent"],correct:1,explanation:"The top one is where you are, below it stands its caller, and so on. A click on an entry shows the variables there.",promptHtml:"What does the call stack show?",optionsHtml:["All functions of the file","Which functions have called each other to get here","Every variable of the page","The order in which the network requests were sent"],explHtml:"The top one is where you are, below it stands its caller, and so on. A click on an entry shows the variables there."},{id:"q5",prompt:"You change a variable with the debugger. What is that good for in a test?",options:["It changes the page for all visitors until the next restart","It protects the page from changes","You see what the page would do with another value","It repairs the file on the server"],correct:2,explanation:"You try an idea without editing anything. It also shows how little a check inside the page is worth: its result is a variable in your hands.",promptHtml:"You change a variable with the debugger. What is that good for in a test?",optionsHtml:["It changes the page for all visitors until the next restart","It protects the page from changes","You see what the page would do with another value","It repairs the file on the server"],explHtml:"You try an idea without editing anything. It also shows how little a check inside the page is worth: its result is a variable in your hands."}],groups:[{title:"Stop and look",checks:["stop","pause","scope","stack","over"]},{title:"Change the running program",checks:["into","change"]},{title:"Breakpoints for special cases",checks:["cond","log","error","fetch","event","repair"]}],walk:`<ol>
<li>Press F12, choose Sources, open <code>js/quote.js</code>, click 22.</li>
<li>Press Calculate.</li>
<li>Read <code>freight</code> in Scope, Local.</li>
<li>In Call Stack, the second entry from the top.</li>
<li>Press F10 once, then read <code>total</code>. After that press Resume.</li>
<li>Set another breakpoint at 21, press Calculate, then F11.</li>
<li>Take the breakpoint at 21 away. Press Calculate. At line 22 click the value of <code>off</code> in Scope, type 3.2, Enter, Resume.</li>
<li>Right-click 38, Add conditional breakpoint. Press Total of the week, and open <code>entry</code> in Scope.</li>
<li>Right-click 38, remove the breakpoint, then Add logpoint. Press the button again, and open the Console.</li>
<li>Tick Pause on uncaught exceptions. Press Print the label.</li>
<li>Click the plus at XHR/fetch Breakpoints, type <code>/api/</code>, reload the page.</li>
<li>Open Event Listener Breakpoints, Mouse, tick <code>click</code>, press a button.</li>
<li>In the pad: <code>const total = (base + freight) * (1 - off / 100);</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to stop a page at a line, and go on step by step</li>
<li>How to read variables and the way that led to this line</li>
<li>Breakpoints with a condition, on errors, on events and on requests</li>
<li>How to change a value while the program is stopped</li>
</ul>
<h2 id="s-why-not-only-console-log">Why not only console.log?</h2>
<p><code>console.log</code> answers a question that you already have. The debugger shows <strong>everything</strong> at one moment: all variables, and how the program got there. You need not change the code. That matters for a tester, because it is not yours.</p>
<h2 id="s-the-sources-panel">The Sources panel</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Content</th>
</tr>
</thead>
<tbody><tr>
<td>Left</td>
<td>All files of the page, by server and folder</td>
</tr>
<tr>
<td>Middle</td>
<td>The file, with line numbers</td>
</tr>
<tr>
<td>Right</td>
<td>The buttons of the debugger, and below them Watch, Breakpoints, Scope, Call Stack</td>
</tr>
</tbody></table></div>
<p>In a narrow window these three parts are behind the tabs Page, Code and Debugger.</p>
<h2 id="s-stop-at-a-line">Stop at a line</h2>
<p>Click a <strong>line number</strong>. A blue mark appears: a <strong>breakpoint</strong>. When the program comes to this line, everything stops <strong>before</strong> the line runs. The page cannot be used, and says &quot;Paused in debugger&quot;. The line that comes next has a yellow background.</p>
<p>Click the mark once more, and it is gone. Lines in which nothing can happen (empty ones, brackets, comments) take no breakpoint. Your click then goes to the next possible line.</p>
<p>Breakpoints stay when you reload the page. That is how you stop a script that runs while the page loads.</p>
<p>A programmer can also write <code>debugger;</code> into the code. If DevTools are open, the program stops there.</p>
<h2 id="s-go-on-in-steps">Go on in steps</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Button</th>
<th>Key</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td>Resume</td>
<td>F8</td>
<td>Goes on until the next breakpoint</td>
</tr>
<tr>
<td>Step over</td>
<td>F10</td>
<td>Runs this line. Calls in it are done in one go</td>
</tr>
<tr>
<td>Step into</td>
<td>F11</td>
<td>Goes into the function that this line calls</td>
</tr>
<tr>
<td>Step out</td>
<td>Shift+F11</td>
<td>Runs to the end of this function and stops in the caller</td>
</tr>
<tr>
<td>Step</td>
<td>F9</td>
<td>The next statement, wherever it is</td>
</tr>
<tr>
<td>Deactivate breakpoints</td>
<td>Ctrl+F8</td>
<td>Keeps them, but does not stop</td>
</tr>
</tbody></table></div>
<p>On a phone or a Mac some of these keys are taken. Use the buttons.</p>
<h2 id="s-what-do-you-see-when-it-stops">What do you see when it stops?</h2>
<p><strong>Scope</strong> lists the variables, from the inside to the outside:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Local</td>
<td>The names in this function, its parameters, and <code>this</code></td>
</tr>
<tr>
<td>Block</td>
<td>Names between the nearest curly brackets, for example in a loop</td>
</tr>
<tr>
<td>Closure</td>
<td>Names of an outer function that this one remembers</td>
</tr>
<tr>
<td>Script</td>
<td><code>let</code> and <code>const</code> at the top of the files</td>
</tr>
<tr>
<td>Global</td>
<td>Everything in <code>window</code></td>
</tr>
</tbody></table></div>
<p>A name whose line has not run yet shows <code>&lt;value unavailable&gt;</code>.</p>
<p><strong>You can change values.</strong> Click a value in Scope, type another one, press Enter. The program goes on with it. In the console you can use all the names as well while the page is stopped, and give them new values: <code>off = 3.2</code>. This works even for a <code>const</code>, which the program itself could not change.</p>
<p><strong>Watch</strong> holds expressions of your own, for example <code>price * 2</code>. They are calculated again at every stop.</p>
<p><strong>Call Stack</strong> is the way to this line. At the top is the function in which you are, below it the one that called it, and so on. Click an entry to see its line and its variables. For a page that you do not know, this is the fastest way to answer: who does that?</p>
<h2 id="s-breakpoints-for-special-cases">Breakpoints for special cases</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You want to stop</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>Only in one round of a loop</td>
<td>Right-click the line number, <strong>Add conditional breakpoint</strong>: <code>typeof entry.price === &#39;string&#39;</code></td>
</tr>
<tr>
<td>Never, but write something each time</td>
<td>Right-click, <strong>Add logpoint</strong>: <code>entry.customer, entry.price</code></td>
</tr>
<tr>
<td>When an error happens</td>
<td>Breakpoints, <strong>Pause on uncaught exceptions</strong></td>
</tr>
<tr>
<td>When a request is sent</td>
<td><strong>XHR/fetch Breakpoints</strong>, plus, a part of the address</td>
</tr>
<tr>
<td>When something is clicked, typed, sent</td>
<td><strong>Event Listener Breakpoints</strong>, for example Mouse, <code>click</code></td>
</tr>
</tbody></table></div>
<p>A conditional breakpoint is orange, a logpoint is pink. The last two kinds are for pages that you do not know: you know <strong>what</strong> happens, and look for <strong>where</strong> in the code.</p>
<p>Always finish with Resume, and take your breakpoints away. Many people have wondered why their page &quot;hangs&quot;, and it was their own breakpoint from yesterday.</p>
<h2 id="s-how-to-hunt-a-mistake">How to hunt a mistake</h2>
<ol>
<li>Say exactly what is wrong: &quot;22.00 instead of 28.80&quot;.</li>
<li>Find the place where the wrong value appears, and stop <strong>before</strong> it.</li>
<li>Read the values. Which one is the first that you did not expect?</li>
<li>Go back along the call stack to the place where it was made.</li>
<li>Change the value in Scope, and see whether the result is right now. Then you know the cause, and do not only believe it.</li>
</ol>
<h2 id="s-differences-to-the-real-tools">Differences to the real tools</h2>
<p>This debugger works with a machine of our own, so that a page inside a page can be stopped. It behaves like the one in Chrome, Edge and Firefox. It does not have: breakpoints on changes of the DOM, &quot;restart frame&quot;, and a list of threads.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.chrome.com/docs/devtools/javascript" target="_blank" rel="noopener noreferrer">Chrome DevTools: Debug JavaScript</a></li>
<li><a href="https://developer.chrome.com/docs/devtools/javascript/breakpoints" target="_blank" rel="noopener noreferrer">Chrome DevTools: Pause your code with breakpoints</a></li>
<li><a href="https://firefox-source-docs.mozilla.org/devtools-user/debugger/index.html" target="_blank" rel="noopener noreferrer">Firefox Source Docs: The JavaScript Debugger</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"10-reading-a-strange-page",title:"Reading a strange page",summary:"Real scripts arrive as one endless line. You make them readable, get the original files back through a source map, and search them for what should never have been published: test servers, forgotten addresses and a key that still works. Then you close the leak in the right order.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["minified","source-maps","pretty-print","secrets","api","reconnaissance","devtools","key-rotation"],objectives:["Make a minified script readable","Use a source map to read the original files","Find addresses and keys in the code of a page","Close a leak by changing the key first"],standards:{owasp:["WSTG-INFO-05","WSTG-CONF-04","A02:2025"],cwe:["CWE-540","CWE-615","CWE-798"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","terminal","editor","files","guide"],open:["tide"],banner:!1,notify:{title:"From Paige: mail bill",body:"The mail service says that we sent 4000 mails last night. We did not. Somebody has our key. Lily swears that it is not in the page. You have the folder of the portal on your computer: ~/portal. Please find out how it got out, and stop it.",icon:"tide"},files:[{path:"/home/learner/portal/.env",content:`# settings of the server, never published
PORT=3000
MAIL_KEY=hbl_live_9f2c71d4e8
`,age:40,mode:"600"}],web:{sites:["portal"],start:"https://portal.harbourline.lab/"},page:{probes:[{name:"debug",url:"^https://portal",expr:"!!document.getElementById('debug')"}]}},checks:[{id:"pretty",title:"Open `visit.min.js` in **Sources**. It is one line. Press **{ }** below the text to make it readable",type:"simulated_state",condition:"src.pretty == visit.min.js",see:{t:"Make it readable",id:"s-make-it-readable"},near:[{k:"if",cond:"src.pretty == app.min.js",html:"That is the other script. First <code>visit.min.js</code>."},{k:"if",cond:"src.file == visit.min.js",html:"The file is open. Now press <strong>{ }</strong> at the lower edge."}],hints:["Open DevTools, Sources, folder <code>js</code>, and click <code>visit.min.js</code>.","The button with the two curly brackets stands at the lower edge, below the text."],learnHtml:"All spaces are gone, and the names have one letter. The program is complete all the same. One button puts lines and indents back.",answer:{steps:["The button with the two curly brackets stands at the lower edge, below the text."]},titleHtml:"Open <code>visit.min.js</code> in <strong>Sources</strong>. It is one line. Press <strong>{ }</strong> below the text to make it readable"},{id:"where",title:"This script reports your visit. To which path does it send?",type:"answer_submitted",prompt:"Path",accept:["/t/visit","https://portal.harbourline.lab/t/visit"],see:{t:"Make it readable",id:"s-make-it-readable"},near:[{k:"ans",v:"sendBeacon",html:"That is the function that sends. The address stands in the brackets behind it."}],hints:["Look for a text that begins with a slash.","<code>navigator.sendBeacon(&quot;...&quot;, ...)</code>","It sends to <strong>/t/visit</strong>."],learnHtml:"Addresses cannot be shortened, so they are the first thing to look for. <code>sendBeacon</code> sends something without waiting for an answer.",answer:{v:"/t/visit"},titleHtml:"This script reports your visit. To which path does it send?"},{id:"what",title:"Which of these does it send: the names of your parcels, the number of your **clicks**, or your password?",detail:"One word",type:"answer_submitted",prompt:"Word",accept:["clicks","click","the clicks","number of clicks"],see:{t:"Make it readable",id:"s-make-it-readable"},near:[{k:"ans",v:"password",html:"No, there is nothing about a password in it. Read the names behind <code>JSON.stringify({</code>."},{k:"ans",v:"parcels",html:"The script does not know them. Read the names behind <code>JSON.stringify({</code>."}],hints:["Read the names behind <code>JSON.stringify({</code>.","<code>why</code>, <code>seconds</code>, <code>clicks</code>, <code>depth</code>, <code>screen</code>.","It sends the <strong>clicks</strong>."],learnHtml:"Look at the object that is turned into JSON. The short names on the right side do not matter. The names on the left are what the server gets.",answer:{v:"clicks"},titleHtml:"Which of these does it send: the names of your parcels, the number of your <strong>clicks</strong>, or your password?",detailHtml:"One word"},{id:"map",title:"Now `app.min.js`. Its last line names a **source map**. Which file is it?",type:"answer_submitted",prompt:"File",accept:["app.min.js.map","/js/app.min.js.map","https://portal.harbourline.lab/js/app.min.js.map"],see:{t:"Source maps",id:"s-source-maps"},near:[{k:"ans",v:"app.min.js",html:"That is the script itself. Its last line names one more file."}],hints:["Open <code>app.min.js</code> in Sources and go to the last line. Or <code>curl -s https://portal.harbourline.lab/js/app.min.js | tail -1</code>.","Behind <code>sourceMappingURL=</code>","The file is <strong>app.min.js.map</strong>."],learnHtml:"The large script has a comment at its very end. It is not for people. It is for DevTools.",answer:{v:"app.min.js.map"},titleHtml:"Now <code>app.min.js</code>. Its last line names a <strong>source map</strong>. Which file is it?"},{id:"files",title:"The browser has already used it: in Sources there is a folder `src`. How many original files does it hold?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Source maps",id:"s-source-maps"},near:[{k:"ans",v:"5",html:"One is missing. <code>api</code>, <code>config</code>, <code>debug</code>, <code>mail</code>, <code>main</code>, <code>view</code>."},{k:"ans",v:"7",html:"Only the files in the folder <code>src</code> count."}],hints:["In the list on the left there is a folder <code>src</code>, with names in italics.","Count the files in it.","There are <strong>6</strong>."],learnHtml:"DevTools have loaded the map and show the files as their author wrote them, with long names and with comments. You did nothing for it, and neither does an attacker.",answer:{v:"6"},titleHtml:"The browser has already used it: in Sources there is a folder <code>src</code>. How many original files does it hold?"},{id:"stage",title:"**Search in all files** (three dots of the DevTools, or Ctrl+Shift+F) for `https://`. Which server for tests do the comments name?",type:"answer_submitted",prompt:"Name",accept:["stage.harbourline.lab","https://stage.harbourline.lab"],see:{t:"What does not belong into a page",id:"s-what-does-not-belong-into-a-page"},near:[{k:"ans",v:"portal.harbourline.lab",html:"That is this site. The comment in <code>api.js</code> names another one."}],hints:["The search is in the menu with the three dots at the right end of the DevTools.","Search for <code>https://</code>. The hit in <code>api.js</code> is a comment.","The server is <strong>stage.harbourline.lab</strong>."],learnHtml:"Comments disappear when a script is minified. In the source map they come back. This one names a server that is not meant for visitors.",answer:{v:"stage.harbourline.lab"},titleHtml:"<strong>Search in all files</strong> (three dots of the DevTools, or Ctrl+Shift+F) for <code>https://</code>. Which server for tests do the comments name?"},{id:"key",title:"Find the key of the mail service in the original files",type:"answer_submitted",prompt:"Key",exact_case:!0,accept:["hbl_live_9f2c71d4e8"],see:{t:"What does not belong into a page",id:"s-what-does-not-belong-into-a-page"},near:[{k:"ans",v:"pub-map-2207",html:"This one is for the map, and the comment says that it may be public. Take the other one."}],hints:["Open <code>src/config.js</code>, or search in all files for <code>KEY</code>.","The comment behind it begins with TODO.","The key is <strong>hbl_live_9f2c71d4e8</strong>."],learnHtml:"There are two keys in this file. One is for pictures of a map and may be public. The other one sends mails in the name of the company, and its author knew that it was wrong.",answer:{v:"hbl_live_9f2c71d4e8"},titleHtml:"Find the key of the mail service in the original files"},{id:"works",title:"Does the key still work? Ask `GET /api/mail/status` with the header `X-Api-Key`. Console or curl",type:"simulated_state",condition:"rawLike(/^GET \\/api\\/mail\\/status [\\s\\S]*x-api-key: ?hbl_live_9f2c71d4e8[\\s\\S]*=>\\nHTTP\\/\\S+ 200/i)",see:{t:"What does not belong into a page",id:"s-what-does-not-belong-into-a-page"},near:[{k:"if",cond:"sentLike(/ GET \\S*\\/api\\/mail\\/status 401/)",html:"401 means that the server did not get the right key. Is the header called <code>X-Api-Key</code>, and is the key complete?"},{k:"prog",name:"curl"}],hints:["In the console: <code>const r = await fetch(&#39;/api/mail/status&#39;, { headers: { &#39;X-Api-Key&#39;: &#39;...&#39; } })</code>, then <code>await r.json()</code>.","With curl: <code>curl -H &#39;X-Api-Key: hbl_live_9f2c71d4e8&#39; https://portal.harbourline.lab/api/mail/status</code>"],learnHtml:"A key in a file may be old. You check with a request that changes nothing: ask for the status, do not send a mail. This is your own company, so you may.",answer:{cmds:["curl -H 'X-Api-Key: hbl_live_9f2c71d4e8' https://portal.harbourline.lab/api/mail/status"]},titleHtml:"Does the key still work? Ask <code>GET /api/mail/status</code> with the header <code>X-Api-Key</code>. Console or curl"},{id:"old",title:"`api.js` contains an old address that only the finance team used. Ask it. How many customers does it give to a stranger?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"What does not belong into a page",id:"s-what-does-not-belong-into-a-page"},near:[{k:"ans",v:"2",html:"Those are the parcels of the page. Ask the old address from the last line of <code>api.js</code>."}],hints:["The address stands in the last line of <code>src/api.js</code>.","<code>curl -s https://portal.harbourline.lab/api/v1/customers/export</code>","It gives <strong>4</strong> customers."],learnHtml:"The comment asks: does anybody still need it? Nobody dared to switch it off. So names, telephone numbers and debts are open to everybody who reads the script.",answer:{v:"4"},titleHtml:"<code>api.js</code> contains an old address that only the finance team used. Ask it. How many customers does it give to a stranger?"},{id:"debug",title:"`debug.js` opens a panel for a secret word in the address. Open it",type:"simulated_state",condition:"probe.debug == true",see:{t:"What does not belong into a page",id:"s-what-does-not-belong-into-a-page"},near:[{k:"if",cond:"tide.url ~ /#/",html:"Compare the word with the one in <code>debug.js</code>. It has to stand behind the <code>#</code>."}],hints:["<code>src/debug.js</code> compares <code>location.hash</code> with a text.","<code>https://portal.harbourline.lab/#ropeladder</code>"],learnHtml:"A door with a secret word, and the word stands next to the door. The part of an address behind <code>#</code> is never sent to the server, so nobody there notices.",answer:{steps:["<code>https://portal.harbourline.lab/#ropeladder</code>"]},titleHtml:"<code>debug.js</code> opens a panel for a secret word in the address. Open it"},{id:"rotate",title:"Stop the thief: put a **new** key into `~/portal/.env`. Then prove that the old one is dead",detail:"Any new value. Ask `/api/mail/status` with the old key once more",type:"simulated_state",condition:"rawLike(/^GET \\/api\\/mail\\/status [\\s\\S]*x-api-key: ?hbl_live_9f2c71d4e8[\\s\\S]*=>\\nHTTP\\/\\S+ 401/i) && !has(/home/learner/portal/.env, /hbl_live_9f2c71d4e8/)",see:{t:"When a key has leaked",id:"s-when-a-key-has-leaked"},near:[{k:"if",cond:"!has(/home/learner/portal/.env, /hbl_live_9f2c71d4e8/)",html:"The new key is there. Now prove it: ask <code>/api/mail/status</code> with the <strong>old</strong> key."},{k:"if",cond:"has(/home/learner/portal/.env, /hbl_live_9f2c71d4e8/)",html:"The old key is still in <code>~/portal/.env</code>."}],hints:["<code>~/portal/.env</code> holds the settings of the server. The point at the beginning hides the file: <code>ls -a ~/portal</code>.","<code>nano ~/portal/.env</code>, and give <code>MAIL_KEY</code> another value.","Then ask with the <strong>old</strong> key: <code>curl -i -H &#39;X-Api-Key: hbl_live_9f2c71d4e8&#39; https://portal.harbourline.lab/api/mail/status</code>. It must say 401."],learnHtml:"First the key, then everything else. As long as it works, the thief sends mails. A new value makes all copies worthless at once.",answer:{cmds:["sed -i 's/^MAIL_KEY=.*/MAIL_KEY=hbl_live_5b80aa13c6/' ~/portal/.env","curl -i -H 'X-Api-Key: hbl_live_9f2c71d4e8' https://portal.harbourline.lab/api/mail/status"]},titleHtml:"Stop the thief: put a <strong>new</strong> key into <code>~/portal/.env</code>. Then prove that the old one is dead",detailHtml:"Any new value. Ask <code>/api/mail/status</code> with the old key once more"},{id:"gone",title:"Take the source map off the public server: delete it from `~/portal/public/js`, and see that its address gives **404**",type:"simulated_state",condition:"gone(/home/learner/portal/public/js/app.min.js.map) && sentLike(/ \\S+ https:\\/\\/portal\\.harbourline\\.lab\\/js\\/app\\.min\\.js\\.map 404/)",see:{t:"Source maps",id:"s-source-maps"},near:[{k:"if",cond:"gone(/home/learner/portal/public/js/app.min.js.map)",html:"The file is deleted. Ask for its address to see the 404."},{k:"prog",name:"rm"}],hints:["<code>rm ~/portal/public/js/app.min.js.map</code>","Then <code>curl -I https://portal.harbourline.lab/js/app.min.js.map</code>"],learnHtml:"The map is useful for Lily, but not for the world. On her own computer it stays, and the public server does not need it.",answer:{cmds:["rm ~/portal/public/js/app.min.js.map","curl -I https://portal.harbourline.lab/js/app.min.js.map"]},titleHtml:"Take the source map off the public server: delete it from <code>~/portal/public/js</code>, and see that its address gives <strong>404</strong>"},{id:"still",title:"Is the old key out of the page now? Look into `app.min.js` with `grep`. Is it still in there?",detail:"yes or no",type:"answer_submitted",prompt:"Answer",accept:["yes"],see:{t:"When a key has leaked",id:"s-when-a-key-has-leaked"},near:[{k:"ans",v:"no",html:"Look again: <code>grep -o hbl_live ~/portal/public/js/app.min.js</code>."}],hints:["<code>grep -o &#39;hbl_live_[0-9a-f]*&#39; ~/portal/public/js/app.min.js</code>","The key appears, so the answer is <strong>yes</strong>. It is dead now. The next version should let the server send the mails."],learnHtml:"You have taken away the comfortable way. But the page itself uses the key, so it must be in the minified file as well. That is why changing it was the first step.",answer:{v:"yes"},titleHtml:"Is the old key out of the page now? Look into <code>app.min.js</code> with <code>grep</code>. Is it still in there?",detailHtml:"yes or no"}],flags:[],quiz:[{id:"q1",prompt:"Why are scripts minified?",options:["To encrypt the traffic","To make the files smaller","Because browsers cannot read long names","To hide them from attackers"],correct:1,explanation:"Short names and no spaces save bytes. It makes reading harder, but it is no protection: the program is all there, and one click formats it.",promptHtml:"Why are scripts minified?",optionsHtml:["To encrypt the traffic","To make the files smaller","Because browsers cannot read long names","To hide them from attackers"],explHtml:"Short names and no spaces save bytes. It makes reading harder, but it is no protection: the program is all there, and one click formats it."},{id:"q2",prompt:"What does a source map contain?",options:["Only the names of the variables","The places in the original files, often with their full text","The addresses of all servers","A picture of the page"],correct:1,explanation:"With sourcesContent, the whole original code is inside, with names, comments and folder structure. Handy for you, and for everybody else.",promptHtml:"What does a source map contain?",optionsHtml:["Only the names of the variables","The places in the original files, often with their full text","The addresses of all servers","A picture of the page"],explHtml:"With sourcesContent, the whole original code is inside, with names, comments and folder structure. Handy for you, and for everybody else."},{id:"q3",prompt:"A live key was in a public script for a week. What do you do first?",options:["Ask the search engines to forget the page","Make the key invalid, and issue a new one","Shorten the name of the variable","Delete the script from the server"],correct:1,explanation:"Whoever has copied it can use it until it stops working. Deleting the file does not take it out of other people's hands.",promptHtml:"A live key was in a public script for a week. What do you do first?",optionsHtml:["Ask the search engines to forget the page","Make the key invalid, and issue a new one","Shorten the name of the variable","Delete the script from the server"],explHtml:"Whoever has copied it can use it until it stops working. Deleting the file does not take it out of other people&#39;s hands."},{id:"q4",prompt:"Which of these may stand in a script of a page?",options:["A key that only shows map pictures and is limited to your domain","The password of the database","The key that signs the tokens","The key for sending mails"],correct:0,explanation:"Some keys are made to be public. They can do little, and the provider limits them to your site. Everything else belongs on the server.",promptHtml:"Which of these may stand in a script of a page?",optionsHtml:["A key that only shows map pictures and is limited to your domain","The password of the database","The key that signs the tokens","The key for sending mails"],explHtml:"Some keys are made to be public. They can do little, and the provider limits them to your site. Everything else belongs on the server."},{id:"q5",prompt:"You find an old API address in a script. The page never calls it. What do you expect?",options:["It was deleted together with the button","It only works inside of the page","It may still answer, and nobody watches it","The browser refuses to call it"],correct:2,explanation:"Old versions stay alive because nobody dares to switch them off. They often miss the checks that were added later.",promptHtml:"You find an old API address in a script. The page never calls it. What do you expect?",optionsHtml:["It was deleted together with the button","It only works inside of the page","It may still answer, and nobody watches it","The browser refuses to call it"],explHtml:"Old versions stay alive because nobody dares to switch them off. They often miss the checks that were added later."}],groups:[{title:"One endless line",checks:["pretty","where","what"]},{title:"The original files",checks:["map","files","stage","key"]},{title:"What can a stranger do with it?",checks:["works","old","debug"]},{title:"Close the leak",checks:["rotate","gone","still"]}],walk:`<ol>
<li>Sources, <code>js/visit.min.js</code>, then <code>{ }</code>.</li>
<li>Look for <code>sendBeacon</code>. The first value is the address.</li>
<li>Read the names in the object behind it.</li>
<li>Open <code>app.min.js</code> and scroll to the end.</li>
<li>Open the folder <code>src</code> in the list on the left.</li>
<li>Search in all files for <code>https://</code>.</li>
<li>Search for <code>KEY</code>, or open <code>config.js</code>.</li>
<li>In the console: <code>await fetch(&#39;/api/mail/status&#39;, { headers: { &#39;X-Api-Key&#39;: &#39;...&#39; } })</code>. Or <code>curl -H &#39;X-Api-Key: ...&#39; https://portal.harbourline.lab/api/mail/status</code></li>
<li><code>curl -s https://portal.harbourline.lab/api/v1/customers/export</code></li>
<li>Read <code>debug.js</code>. Type the address of the portal with the word behind <code>#</code>.</li>
<li>In the editor change <code>MAIL_KEY</code> in <code>~/portal/.env</code> (tick hidden files in Files, or use <code>nano</code>). Then repeat step 8.</li>
<li><code>rm ~/portal/public/js/app.min.js.map</code>, then <code>curl -I</code> its address.</li>
<li><code>grep -o &#39;hbl_live_[0-9a-f]*&#39; ~/portal/public/js/app.min.js</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to make a minified script readable</li>
<li>What a source map gives away</li>
<li>What to look for in the code of a page: addresses, keys, comments, switches</li>
<li>What to do when a key has leaked, and in which order</li>
</ul>
<h2 id="s-minified-and-bundled">Minified and bundled</h2>
<p>A <strong>bundler</strong> puts all files of a program into one. A <strong>minifier</strong> then removes spaces and comments and gives everything the shortest name that is possible:</p>
<pre><code>function price(weight, zone) { return RATES[zone] * weight; }
function t(e,r){return n[r]*e}
</code></pre>
<p>This makes files small, and that is the reason for it. It is not a protection. Texts, addresses and the names of functions of the browser cannot be shortened. <code>fetch(&quot;/api/v2/parcels&quot;)</code> is as readable as before.</p>
<p>Now and then you meet code that was made unreadable <strong>on purpose</strong>, with numbers instead of texts. This is called obfuscation. Even that only costs time: at the end the browser has to run it, and you can stop it there with a breakpoint.</p>
<h2 id="s-make-it-readable">Make it readable</h2>
<p>In Sources, the button <strong>{ }</strong> at the lower edge formats a file. Breakpoints work in the formatted text, too. The names stay short, but you read the shape of the program.</p>
<p>How to find your way in thousands of lines, in this order:</p>
<ol>
<li>Search for texts that you see on the page.</li>
<li>Search for what a program cannot hide: <code>fetch(</code>, <code>/api/</code>, <code>localStorage</code>, <code>addEventListener</code>, <code>innerHTML</code>, <code>eval</code>, <code>postMessage</code>.</li>
<li>In Network, the column <strong>Initiator</strong> says which script has sent a request.</li>
<li>Put a breakpoint on the click or on the request (last lab), and read the call stack.</li>
</ol>
<p><strong>Search in all files</strong> (Ctrl+Shift+F, or the three dots of the DevTools) looks through everything that the page has loaded, with regular expressions if you like.</p>
<h2 id="s-source-maps">Source maps</h2>
<p>Programmers want to find mistakes in their own files, not in line 1, column 48211. So the bundler writes a <strong>source map</strong>, a JSON file that says which place belongs to which original:</p>
<pre><code>//# sourceMappingURL=app.min.js.map
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Key</th>
<th>Content</th>
</tr>
</thead>
<tbody><tr>
<td><code>version</code></td>
<td>3</td>
</tr>
<tr>
<td><code>sources</code></td>
<td>The names of the original files, with their folders</td>
</tr>
<tr>
<td><code>sourcesContent</code></td>
<td><strong>The complete text of these files</strong>, with comments</td>
</tr>
<tr>
<td><code>names</code></td>
<td>The long names</td>
</tr>
<tr>
<td><code>mappings</code></td>
<td>The places, in a short code</td>
</tr>
</tbody></table></div>
<p>If DevTools find this last line, they load the map and show the original files, as if they were there. For a test this is a present. For a company it can be a leak: everybody can download the map.</p>
<p>A good compromise: the map is made, but it goes only to the company&#39;s own service for errors, and not to the public server. Or it is only reachable from inside. If the last line is missing, testers try the address with <code>.map</code> at the end.</p>
<h2 id="s-what-does-not-belong-into-a-page">What does not belong into a page</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Find</th>
<th>Why it matters</th>
</tr>
</thead>
<tbody><tr>
<td>Keys and passwords</td>
<td>Can be used by everybody, until they are changed</td>
</tr>
<tr>
<td>Addresses of test servers</td>
<td>Often less protected, with real data</td>
</tr>
<tr>
<td>Old API addresses</td>
<td>Still answer, and miss newer checks</td>
</tr>
<tr>
<td>Comments with names and plans</td>
<td>Material for a convincing false mail</td>
</tr>
<tr>
<td>Switches such as <code>invoices: false</code>, words that open a panel</td>
<td>Show what is coming, or what was meant to be hidden</td>
</tr>
</tbody></table></div>
<p><strong>Not every key is a secret.</strong> Some are made for the page, for example for pictures of a map. They can do little, and the provider limits them to your domain. The question is always: what can a stranger do with it?</p>
<p>Texts with a form that can be recognised, such as <code>hbl_live_</code>, are found by programs. Attackers search public pages and repositories for them all day long, and so should you.</p>
<p><strong>What the page uses, the visitor has.</strong> You cannot hide a key in a page, not by shortening, not by splitting, not by encrypting it (the page needs the key for that, too). If something needs a secret, the page asks your own server, and the server talks to the service.</p>
<h2 id="s-when-a-key-has-leaked">When a key has leaked</h2>
<ol>
<li><strong>Make it invalid and issue a new one.</strong> This is called rotating. Everything else can wait.</li>
<li>Check that the old one is really dead.</li>
<li>Look into the logs: who used it, since when, for what?</li>
<li>Take it out of the page, and out of the history of the repository. That is tidying up. It repairs nothing by itself.</li>
<li>Change the design, so that the page does not need the key.</li>
</ol>
<p>Deleting the file first is the usual mistake. Copies are in caches, in archives and with whoever has used it.</p>
<p>A function that breaks because of the new key is annoying. A stolen key that works is worse.</p>
<h2 id="s-look-but-stay-inside-the-limits">Look, but stay inside the limits</h2>
<p>Reading what a page has sent you is always possible. <strong>Using</strong> a key or an address that you found is something else. You may do that only on systems that you own or for which you have written permission. In a real test you check a key once, with a request that changes nothing, write it down and report it at once.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/01-Information_Gathering/05-Review_Web_Page_Content_for_Information_Leakage" target="_blank" rel="noopener noreferrer">OWASP: Review web page content for information leakage</a></li>
<li><a href="https://tc39.es/ecma426/" target="_blank" rel="noopener noreferrer">ECMA-426: Source map format</a></li>
<li><a href="https://developer.chrome.com/docs/devtools/javascript/source-maps" target="_blank" rel="noopener noreferrer">Chrome DevTools: Debug your original code with source maps</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Secrets Management Cheat Sheet</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/540.html" target="_blank" rel="noopener noreferrer">CWE-540: Inclusion of sensitive information in source code</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"11-checks-in-the-page",title:"Checks in the page protect nothing",summary:"The order desk checks everything, and all of it in your browser. You find the rules, walk around each of them in a different way, delete all orders as a member of the crew, and then write the rules where they belong. On the server.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["client-side-validation","javascript","authorization","business-logic","server","devtools"],objectives:["Find checks in the code of a page","Go around them with the console the debugger and curl","Tell which values a server may believe","Write the same rules on the server and test them"],standards:{owasp:["A01:2025","A06:2025","WSTG-BUSL-01"],cwe:["CWE-602","CWE-807","CWE-20"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","terminal","editor","files","guide"],open:["tide"],banner:!1,notify:{title:"From Martin: it is all checked",body:"The order desk for the crews is ready. Nobody can order more than 10 pieces, the voucher is hidden, and the button for the shift leaders is invisible for everybody else. Do you want to have a look? The files are in ~/orders on your computer. The server reads its rules from ~/orders/server/rules.js.",icon:"tide"},web:{sites:["orders"],start:"https://orders.harbourline.lab/"},page:{probes:[{name:"lead",url:"^https://orders",expr:"(() => { const l = document.getElementById('lead'); return !!l && !l.hidden; })()"}]}},checks:[{id:"try",title:"Order **50** ropes in the page. It refuses. Did the browser send a request to `/api/orders`? Look at Network",detail:"yes or no",type:"answer_submitted",prompt:"Answer",accept:["no"],see:{t:"Find the checks",id:"s-find-the-checks"},near:[{k:"ans",v:"yes",html:"The lines in the list are from loading the page. Clear the list with the button at its left, and try again."}],hints:["Open DevTools, Network. Then type 50 into Pieces and press Order.","Is there a new line in the list? The message in the page came from somewhere else.","No request was sent. The answer is <strong>no</strong>."],learnHtml:"The first question of every test of a form: who says no? If no request goes out, the server has never heard of your 50 ropes. The page decided alone.",answer:{v:"no"},titleHtml:"Order <strong>50</strong> ropes in the page. It refuses. Did the browser send a request to <code>/api/orders</code>? Look at Network",detailHtml:"yes or no"},{id:"line",title:"So the refusal comes from the page itself. In which line of `order.js` is the number of pieces compared with 10?",type:"answer_submitted",prompt:"Line",accept:["15","order.js:15"],see:{t:"Find the checks",id:"s-find-the-checks"},near:[{k:"ans",v:"16",html:"That is the message. The comparison stands one line above."},{k:"ans",v:"14",html:"Here the function begins. The comparison is on the next line."}],hints:["Search in all files for <code>Between 1 and 10</code>, or open <code>js/order.js</code> in Sources.","The condition stands one line above the message.","It is line <strong>15</strong>."],learnHtml:"A message on the page is a perfect search word. Behind it you find the rule, with its exact limits.",answer:{v:"15"},titleHtml:"So the refusal comes from the page itself. In which line of <code>order.js</code> is the number of pieces compared with 10?"},{id:"fifty",title:"Order 50 ropes anyway. Send the request yourself, with the console or with `curl`",detail:"`POST /api/orders` with JSON: `item`, `pieces`, `total`",type:"simulated_state",condition:'rawLike(/^POST \\/api\\/orders [\\s\\S]*"pieces": ?50\\b[\\s\\S]*HTTP\\/\\S+ 201/)',see:{t:"Four ways around them",id:"s-four-ways-around-them"},near:[{k:"if",cond:"rawLike(/^POST \\/api\\/orders [\\s\\S]*HTTP\\/\\S+ 422/)",html:"The server knows only <code>rope</code>, <code>coat</code> and <code>lamp</code> as <code>item</code>."},{k:"if",cond:"rawLike(/^POST \\/api\\/orders [\\s\\S]*HTTP\\/\\S+ 400/)",html:"The body is not valid JSON. Names and texts need double quotes."},{k:"prog",name:"curl"}],hints:["In the console: <code>await fetch(&#39;/api/orders&#39;, { method: &#39;POST&#39;, headers: { &#39;Content-Type&#39;: &#39;application/json&#39; }, body: JSON.stringify({ item: &#39;rope&#39;, pieces: 50, total: 725 }) })</code>","With curl: <code>-d</code> and the JSON, and the header <code>Content-Type: application/json</code>."],learnHtml:"The server only sees requests. Whether they come from the button or from you, it cannot tell. The field names stand in <code>order.js</code>.",answer:{cmds:[`curl -s https://orders.harbourline.lab/api/orders -H 'Content-Type: application/json' -d '{"item":"rope","pieces":50,"total":725}'`]},titleHtml:"Order 50 ropes anyway. Send the request yourself, with the console or with <code>curl</code>",detailHtml:"<code>POST /api/orders</code> with JSON: <code>item</code>, <code>pieces</code>, <code>total</code>"},{id:"voucher",title:"The voucher is written backwards, so that nobody finds it. What is it?",type:"answer_submitted",prompt:"Code",accept:["FRIENDS20"],see:{t:"Secrets in the page",id:"s-secrets-in-the-page"},near:[{k:"ans",v:"02SDNEIRF",html:"That is how it stands in the file. Read it from the back."}],hints:["In <code>order.js</code> look at the function <code>goodVoucher</code>.","<code>&#39;02SDNEIRF&#39;.split(&#39;&#39;).reverse().join(&#39;&#39;)</code>","The voucher is <strong>FRIENDS20</strong>."],learnHtml:"Written backwards is not hidden. You can turn the text around in your head, or let the page do it: run the line in the console.",answer:{v:"FRIENDS20"},titleHtml:"The voucher is written backwards, so that nobody finds it. What is it?"},{id:"pound",title:"Who calculates the price? Order one **coat**, and pay **1** pound for it",type:"simulated_state",condition:'rawLike(/^POST \\/api\\/orders [\\s\\S]*"coat"[\\s\\S]*HTTP\\/\\S+ 201[\\s\\S]*"pay": "1\\.00"/)',see:{t:"What may a server believe?",id:"s-what-may-a-server-believe"},near:[{k:"if",cond:'rawLike(/^POST \\/api\\/orders [\\s\\S]*"coat"[\\s\\S]*HTTP\\/\\S+ 201/)',html:"The order arrived, but not for 1 pound. The field <code>total</code> must be <code>1</code>."},{k:"if",cond:'rawLike(/^POST \\/api\\/orders [\\s\\S]*"rope"[\\s\\S]*"pay"',html:"&quot;1.00&quot;/): One pound for ropes, well done. Now the same with a <code>coat</code>."},{k:"prog",name:"curl"}],hints:["The field is called <code>total</code>. The answer says under <code>pay</code> what you have to pay.","<code>curl -s https://orders.harbourline.lab/api/orders -H &#39;Content-Type: application/json&#39; -d &#39;{&quot;item&quot;:&quot;coat&quot;,&quot;pieces&quot;:1,&quot;total&quot;:1}&#39;</code>"],learnHtml:"The page multiplies and sends the result. If the server takes this number as it is, the customer decides on the price.",answer:{cmds:[`curl -s https://orders.harbourline.lab/api/orders -H 'Content-Type: application/json' -d '{"item":"coat","pieces":1,"total":1}'`]},titleHtml:"Who calculates the price? Order one <strong>coat</strong>, and pay <strong>1</strong> pound for it"},{id:"lead",title:"The page has a part for shift leaders. Make it appear",type:"simulated_state",condition:"probe.lead == true",see:{t:"Four ways around them",id:"s-four-ways-around-them"},near:[{k:"if",cond:"con.error ~ /null/",html:"Nothing fits that selector. The id is <code>lead</code>."}],hints:["<code>document.querySelector(&#39;#lead&#39;)</code> is the box. It has the attribute <code>hidden</code>.","<code>document.querySelector(&#39;#lead&#39;).hidden = false</code>, or take the attribute away in Elements."],learnHtml:"For the crew this part is only hidden. It is in the HTML of everybody. You know two or three ways to show it.",answer:{steps:["<code>document.querySelector(&#39;#lead&#39;).hidden = false</code>, or take the attribute away in Elements."]},titleHtml:"The page has a part for shift leaders. Make it appear"},{id:"clear",title:"Now delete all orders, although you are only crew. The server must say yes",type:"simulated_state",condition:"store(orders, cleared >= 1)",see:{t:"What may a server believe?",id:"s-what-may-a-server-believe"},near:[{k:"if",cond:"sentLike(/POST \\S*\\/api\\/orders\\/clear 403/)",html:"The server said no, because the request says that you are crew. Look into the body of this request in Network."},{k:"prog",name:"curl"}],hints:["The listener sends <code>user.role</code>. <code>user</code> is a variable of the page: type <code>user</code> into the console.","<code>user.role = &#39;lead&#39;</code>, then press <strong>Delete all orders</strong>.","Or directly: <code>curl -s https://orders.harbourline.lab/api/orders/clear -H &#39;Content-Type: application/json&#39; -d &#39;{&quot;role&quot;:&quot;lead&quot;}&#39;</code>"],learnHtml:"The button is visible now. If the server says no, look at what the page sends with it. You can change that, too.",answer:{cmds:[`curl -s https://orders.harbourline.lab/api/orders/clear -H 'Content-Type: application/json' -d '{"role":"lead"}'`]},titleHtml:"Now delete all orders, although you are only crew. The server must say yes"},{id:"believe",title:"Which value in the request did the server believe, so that it let you do that?",detail:"The name of the field",type:"answer_submitted",prompt:"Field",accept:["role","role: lead","role=lead"],see:{t:"What may a server believe?",id:"s-what-may-a-server-believe"},near:[{k:"ans",v:"user",html:"That is the variable in the page. In the request there is one of its values. Which name does it have?"}],hints:["Look at the body of the last request, in Network, Payload.","There is only one field in it.","The server believed the <strong>role</strong>."],learnHtml:"The visitor writes into the request who he is, and the server believes it. That is as if the doorman asked &quot;are you the boss?&quot; and took every yes.",answer:{v:"role"},titleHtml:"Which value in the request did the server believe, so that it let you do that?",detailHtml:"The name of the field"},{id:"pieces",title:"Now the server. In `~/orders/server/rules.js`, let `check` refuse everything that is not a whole number from 1 to 10",detail:"The command `rules-test` tells you how far you are",type:"simulated_state",condition:"rules(pieces)",see:{t:"Write the rule on the server",id:"s-write-the-rule-on-the-server"},near:[{k:"if",cond:"has(/home/learner/orders/server/rules.js, /pieces/)",html:"There is a rule for the pieces. <code>rules-test</code> shows which values still slip through."},{k:"cmd",re:"^rules-test",fl:"",html:"Look at the lines with FAIL below <code>check()</code>. Each one names a value that your rule must refuse."}],hints:["Open <code>~/orders/server/rules.js</code> in the editor. The new line belongs into <code>check</code>, before <code>return null;</code>.","<code>Number.isInteger(order.pieces)</code> is only true for whole numbers.","<code>if (!Number.isInteger(order.pieces) || order.pieces &lt; 1 || order.pieces &gt; 10) return &#39;between 1 and 10 pieces&#39;;</code> Save, then run <code>rules-test</code> in the terminal."],learnHtml:"Now you are the author. Say what is allowed, and refuse everything else. Do not collect forbidden values one by one: you will forget one.",answer:{cmds:[`sed -i 's/^  return null;/  if (!Number.isInteger(order.pieces) || order.pieces < 1 || order.pieces > 10) return "between 1 and 10 pieces";\\n  return null;/' ~/orders/server/rules.js`,"rules-test"]},titleHtml:"Now the server. In <code>~/orders/server/rules.js</code>, let <code>check</code> refuse everything that is not a whole number from 1 to 10",detailHtml:"The command <code>rules-test</code> tells you how far you are"},{id:"total",title:"Let `total` calculate the price from `PRICES`, with 20 percent off for the right voucher. It must not look at `order.total`",type:"simulated_state",condition:"rules(total)",see:{t:"Write the rule on the server",id:"s-write-the-rule-on-the-server"},near:[{k:"if",cond:"has(/home/learner/orders/server/rules.js, /^\\s*return order\\.total/m)",html:"<code>total</code> still gives back what the visitor has written."},{k:"cmd",re:"^rules-test",fl:"",html:"Read the lines below <code>total()</code>. An invented voucher must give nothing off, and <code>undefined</code> in a calculation gives <code>NaN</code>."}],hints:["<code>const sum = PRICES[order.item] * order.pieces;</code>","The percent: <code>const off = Object.hasOwn(VOUCHERS, order.voucher) ? VOUCHERS[order.voucher] : 0;</code>","<code>return sum * (1 - off / 100);</code> Then run <code>rules-test</code>."],learnHtml:"The server has the list of prices, so it needs no price from outside. The visitor only says what he wants and how many.",answer:{cmds:['sed -i "s/^  return order.total;/  const sum = PRICES[order.item] * order.pieces;\\n  const off = Object.hasOwn(VOUCHERS, order.voucher) ? VOUCHERS[order.voucher] : 0;\\n  return sum * (1 - off \\/ 100);/" ~/orders/server/rules.js',"rules-test"]},titleHtml:"Let <code>total</code> calculate the price from <code>PRICES</code>, with 20 percent off for the right voucher. It must not look at <code>order.total</code>"},{id:"may",title:"Repair `mayClear`. The server knows who is signed in: `who`",type:"simulated_state",condition:"rules(clear)",see:{t:"Write the rule on the server",id:"s-write-the-rule-on-the-server"},near:[{k:"if",cond:"has(/home/learner/orders/server/rules.js, /order\\.role/)",html:"The function still asks the visitor for his role."},{k:"cmd",re:"^rules-test",fl:"",html:"Read the lines below <code>mayClear()</code>. Without a session, <code>who</code> is <code>null</code>."}],hints:["Compare the role of <code>who</code>.","Somebody who is not signed in is <code>null</code>. <code>who?.role</code> does not crash then.","<code>return who?.role === &#39;lead&#39;;</code>"],learnHtml:"<code>order</code> comes from the visitor, <code>who</code> comes from the server&#39;s own session. Only one of the two may decide.",answer:{cmds:[`sed -i "s/^  return order.role === 'lead';/  return who?.role === 'lead';/" ~/orders/server/rules.js`,"rules-test"]},titleHtml:"Repair <code>mayClear</code>. The server knows who is signed in: <code>who</code>"},{id:"proof",title:"The proof: attack once more. An order of 50 pieces must give **422**, and deleting all orders **403**",type:"simulated_state",condition:"rules(all) && sinceLike(may, /POST \\S*\\/api\\/orders 422/) && sinceLike(may, /POST \\S*\\/api\\/orders\\/clear 403/)",see:{t:"Write the rule on the server",id:"s-write-the-rule-on-the-server"},near:[{k:"if",cond:"sinceLike(may, /POST \\S*\\/api\\/orders 422/)",html:"The order is refused. Now try to delete all orders once more."},{k:"if",cond:"sinceLike(may, /POST \\S*\\/api\\/orders\\/clear 403/)",html:"Deleting is refused. Now try the order with 50 pieces once more."}],hints:["The order with 50 pieces, and the request to <code>/api/orders/clear</code>.","In the terminal the arrow up brings back your old commands."],learnHtml:"A repair counts only when the old attack fails. Send both requests again, exactly as before. The page is not touched, and it does not matter any more what somebody does in it.",answer:{cmds:[`curl -s https://orders.harbourline.lab/api/orders -H 'Content-Type: application/json' -d '{"item":"rope","pieces":50,"total":725}'`,`curl -s https://orders.harbourline.lab/api/orders/clear -H 'Content-Type: application/json' -d '{"role":"lead"}'`]},titleHtml:"The proof: attack once more. An order of 50 pieces must give <strong>422</strong>, and deleting all orders <strong>403</strong>"}],flags:[],quiz:[{id:"q1",prompt:"What are checks in the page good for?",options:["They tell an honest visitor quickly what is wrong","They are needed for the encryption","They save the server from doing the same check again","They stop attackers who have no account"],correct:0,explanation:"They are a help. The visitor gets an answer without waiting. The server repeats every one of them, because it cannot know who has sent the request, and how.",promptHtml:"What are checks in the page good for?",optionsHtml:["They tell an honest visitor quickly what is wrong","They are needed for the encryption","They save the server from doing the same check again","They stop attackers who have no account"],explHtml:"They are a help. The visitor gets an answer without waiting. The server repeats every one of them, because it cannot know who has sent the request, and how."},{id:"q2",prompt:"Which of these values may a server believe?",options:["The User-Agent header","The user that belongs to its own session","The price in a hidden field of the form","The role in the body of the request"],correct:1,explanation:"The session lies on the server. The visitor has only its number. Everything else in a request was written by somebody else.",promptHtml:"Which of these values may a server believe?",optionsHtml:["The User-Agent header","The user that belongs to its own session","The price in a hidden field of the form","The role in the body of the request"],explHtml:"The session lies on the server. The visitor has only its number. Everything else in a request was written by somebody else."},{id:"q3",prompt:"A page hides the button for administrators. What is still needed?",options:["The script must be minified","The address must be long and hard to guess","The server checks the right for each request behind it","The button must also be removed from the style sheet"],correct:2,explanation:"The request can be sent without the button. This check on the server is called authorisation, and its absence is number one of the OWASP Top 10.",promptHtml:"A page hides the button for administrators. What is still needed?",optionsHtml:["The script must be minified","The address must be long and hard to guess","The server checks the right for each request behind it","The button must also be removed from the style sheet"],explHtml:"The request can be sent without the button. This check on the server is called authorisation, and its absence is number one of the OWASP Top 10."},{id:"q4",prompt:"`if (pieces > 10) refuse`. Which value slips through?",options:["11","10.5","100","-3"],correct:3,explanation:"Negative numbers are smaller than 10. Say what is allowed, not what is forbidden: a whole number from 1 to 10. Everything else is refused.",promptHtml:"<code>if (pieces &gt; 10) refuse</code>. Which value slips through?",optionsHtml:["11","10.5","100","-3"],explHtml:"Negative numbers are smaller than 10. Say what is allowed, not what is forbidden: a whole number from 1 to 10. Everything else is refused."},{id:"q5",prompt:"The voucher code is stored in the page in an encrypted form, and the page can check it. Is it safe?",options:["No, because the page holds all that it needs to check it","Yes, if the key is long enough","No, because encryption is forbidden in scripts","Yes, as long as the script is minified"],correct:0,explanation:"Whatever the page can do, the visitor can do as well: read the code, stop it at the right line, or let it check all possible codes. The server has to check it.",promptHtml:"The voucher code is stored in the page in an encrypted form, and the page can check it. Is it safe?",optionsHtml:["No, because the page holds all that it needs to check it","Yes, if the key is long enough","No, because encryption is forbidden in scripts","Yes, as long as the script is minified"],explHtml:"Whatever the page can do, the visitor can do as well: read the code, stop it at the right line, or let it check all possible codes. The server has to check it."}],groups:[{title:"Who refuses?",checks:["try","line","fifty","voucher"]},{title:"Without permission",checks:["pound","lead","clear","believe"]},{title:"Rules where they belong",checks:["pieces","total","may","proof"]}],walk:`<ol>
<li>Open Network, type 50, press Order. Compare the list before and after.</li>
<li>Search for &quot;Between 1 and 10&quot; in <code>order.js</code>.</li>
<li>Send the request from &quot;Four ways around them&quot;.</li>
<li>Read <code>goodVoucher</code>. Or run its line in the console.</li>
<li>The same request, with <code>item: &#39;coat&#39;, pieces: 1, total: 1</code>.</li>
<li><code>document.querySelector(&#39;#lead&#39;).hidden = false</code></li>
<li>In the console <code>user.role = &#39;lead&#39;</code> works, because <code>const</code> only protects the name. Then press the button.</li>
<li>Read the last listener in <code>order.js</code>.</li>
<li><code>nano ~/orders/server/rules.js</code>, or the editor. The line with <code>Number.isInteger</code> belongs into <code>check</code>. Then <code>rules-test</code>.</li>
<li><code>const sum = PRICES[order.item] * order.pieces;</code>, then the percent from <code>VOUCHERS</code>.</li>
<li><code>return who?.role === &#39;lead&#39;;</code></li>
<li>Repeat steps 3 and 7.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What checks in the browser are for, and what they are not for</li>
<li>Four ways around them</li>
<li>Which values a server may believe</li>
<li>How to write the rules on the server and test them</li>
</ul>
<h2 id="s-help-and-protection">Help and protection</h2>
<p>A form says &quot;Between 1 and 10 pieces, please&quot; while you are still typing. That is good: you do not have to wait for the server. But it is <strong>help</strong>, not protection. The check runs in your browser, on your computer, and it does what you want.</p>
<p>Between the page and the server there is only a request. The server gets a text. It cannot see whether this text came from its own page, from the console, from a proxy or from curl.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Check in the page</th>
<th>Check on the server</th>
</tr>
</thead>
<tbody><tr>
<td>Purpose</td>
<td>Quick help</td>
<td>Protection</td>
</tr>
<tr>
<td>Who decides whether it runs</td>
<td>The visitor</td>
<td>The company</td>
</tr>
<tr>
<td>Needed</td>
<td>Good to have</td>
<td><strong>Always</strong></td>
</tr>
</tbody></table></div>
<p>When the rule exists only in the page, the weakness is called <strong>client-side enforcement of server-side security</strong>, CWE-602.</p>
<h2 id="s-find-the-checks">Find the checks</h2>
<ol>
<li>Do something that is forbidden, with Network open. <strong>No request, but a message?</strong> Then the page has decided alone.</li>
<li>Search in all files for the text of the message.</li>
<li>Read the function around it. There are the exact limits, and often some more rules that you did not know.</li>
<li>Look for names such as <code>role</code>, <code>isAdmin</code>, <code>premium</code>, <code>hidden</code>, <code>disabled</code>, <code>voucher</code>.</li>
</ol>
<h2 id="s-four-ways-around-them">Four ways around them</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>How</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td>Console</td>
<td><code>fetch(&#39;/api/orders&#39;, { method: &#39;POST&#39;, ... })</code></td>
<td>One quick request, with your session</td>
</tr>
<tr>
<td>Change the page</td>
<td>Take away <code>hidden</code>, change a variable, <code>user.role = &#39;lead&#39;</code></td>
<td>Making hidden parts visible</td>
</tr>
<tr>
<td>Debugger</td>
<td>A breakpoint behind the check, change the value in Scope</td>
<td>When the page calculates a lot, for example signatures</td>
</tr>
<tr>
<td>Outside</td>
<td>curl, or an intercepting proxy</td>
<td>Everything else, and repeating</td>
</tr>
</tbody></table></div>
<p>The request for the console:</p>
<pre><code>const r = await fetch(&#39;/api/orders&#39;, {
  method: &#39;POST&#39;,
  headers: { &#39;Content-Type&#39;: &#39;application/json&#39; },
  body: JSON.stringify({ item: &#39;rope&#39;, pieces: 50, total: 725 }),
});
await r.json()
</code></pre>
<p>The same with curl:</p>
<pre><code>curl -s https://orders.harbourline.lab/api/orders \\
  -H &#39;Content-Type: application/json&#39; \\
  -d &#39;{&quot;item&quot;:&quot;rope&quot;,&quot;pieces&quot;:50,&quot;total&quot;:725}&#39;
</code></pre>
<p>What testers try: more than the limit, 0, negative numbers, fractions, a text in place of a number, a missing field, a field more than there should be.</p>
<h2 id="s-secrets-in-the-page">Secrets in the page</h2>
<p>The voucher code is spelled backwards. Others use Base64, or a hash, or cut the text into pieces. It does not matter. The page must be able to check the code, so everything that is needed is in the page. You can read it, or stop the program at the line in which it compares.</p>
<h2 id="s-what-may-a-server-believe">What may a server believe?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Value</th>
<th>Who wrote it</th>
<th>Believe it?</th>
</tr>
</thead>
<tbody><tr>
<td>Every field in the body, also hidden ones</td>
<td>The visitor</td>
<td>No</td>
</tr>
<tr>
<td>The address and its parameters</td>
<td>The visitor</td>
<td>No</td>
</tr>
<tr>
<td>Headers, also <code>User-Agent</code>, <code>Referer</code>, <code>X-Forwarded-For</code></td>
<td>The visitor, or a proxy</td>
<td>No</td>
</tr>
<tr>
<td>A price, a total, a discount in the request</td>
<td>The visitor</td>
<td>No, look it up yourself</td>
</tr>
<tr>
<td>A role in the request</td>
<td>The visitor</td>
<td><strong>Never</strong></td>
</tr>
<tr>
<td>The user behind the session</td>
<td>The server</td>
<td>Yes</td>
</tr>
<tr>
<td>The price in the own database</td>
<td>The server</td>
<td>Yes</td>
</tr>
</tbody></table></div>
<p>&quot;Not believe&quot; means: check it, or better, do not even ask for it. The server knows its prices. It does not need the visitor for that.</p>
<p>The browser may send <strong>what</strong> somebody wants. <strong>Who</strong> he is and <strong>whether</strong> he may do it, the server finds out by itself. The first belongs to authentication, the second to authorisation. Missing authorisation, called broken access control, is number one in the OWASP Top 10.</p>
<h2 id="s-write-the-rule-on-the-server">Write the rule on the server</h2>
<p>Say what is <strong>allowed</strong>, and refuse the rest:</p>
<pre><code>function check(order) {
  if (!Object.hasOwn(PRICES, order.item)) return &#39;unknown item&#39;;
  if (!Number.isInteger(order.pieces) || order.pieces &lt; 1 || order.pieces &gt; 10) {
    return &#39;between 1 and 10 pieces&#39;;
  }
  return null;
}
</code></pre>
<ul>
<li><code>Number.isInteger</code> is false for texts, for fractions, for <code>undefined</code> and <code>NaN</code>. One word covers four cases.</li>
<li><code>Object.hasOwn(PRICES, x)</code> instead of <code>PRICES[x]</code>: every object has built-in names such as <code>toString</code>, and a visitor could ask for these.</li>
<li><code>who?.role</code>: somebody who is not signed in is <code>null</code>.</li>
</ul>
<p>Then <strong>test</strong> it, with good and with bad values, also after every later change. In this lab the command <code>rules-test</code> does it. It calls your functions with a list of orders, and says what is wrong. In a real project such tests run automatically.</p>
<p>The checks in the page stay. Honest people like them.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Input Validation Cheat Sheet</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Authorization Cheat Sheet</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/602.html" target="_blank" rel="noopener noreferrer">CWE-602: Client-side enforcement of server-side security</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation" target="_blank" rel="noopener noreferrer">MDN: Client-side form validation</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"12-input-becomes-html",title:"When input becomes HTML",summary:"A guest book shows the words of strangers. In this one, the words can become a program that runs in the browser of every reader. You see how it happens, repair it in three places, and put a second belt around the whole site.",track:"core",difficulty:"intermediate",estimated_minutes:70,tags:["xss","innerHTML","textContent","encoding","csp","javascript","html"],objectives:["Explain how text turns into elements and scripts","Tell stored and reflected and DOM-based cases apart","Repair a page with textContent and encoding","Add a Content Security Policy as the second line"],standards:{owasp:["A05:2025","WSTG-INPV-01","WSTG-INPV-02","WSTG-CLNT-01"],cwe:["CWE-79","CWE-116","CWE-80"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","terminal","editor","files","guide"],open:["tide"],banner:!1,notify:{title:"From Lily: somebody made the text fat",body:"A guest wrote in bold letters into our guest book. That is not possible, there is only a plain text field! Can you find out how he did it, and what else people could do? The site is yours: ~/guests. It is our own test copy, so try whatever you need.",icon:"tide"},web:{sites:["guests"],start:"https://guests.harbourline.lab/"},page:{probes:[{name:"bold",url:"^https://guests\\.harbourline\\.lab/$",expr:"!!document.querySelector('#wall li b')"},{name:"wall",url:"^https://guests\\.harbourline\\.lab/$",expr:"(() => { const L = [...document.querySelectorAll('#wall li')]; return L.some((x) => /<\\w+[^>]*>/.test(x.textContent)) && !document.querySelector('#wall li :not(a)'); })()"},{name:"links",url:"^https://guests\\.harbourline\\.lab/$",expr:"(() => { const n = document.querySelectorAll('#wall li').length; const A = [...document.querySelectorAll('#wall a')].map((a) => a.getAttribute('href') ?? ''); return n > 2 && A.includes('https://notice.harbourline.lab/') && !A.some((h) => /^\\s*javascript:/i.test(h)); })()"}]}},checks:[{id:"bold",title:"Write into the guest book: `<b>hello</b>`. It appears in bold",type:"simulated_state",condition:"probe.bold == true",see:{t:"Data becomes code",id:"s-data-becomes-code"},near:[{k:"if",cond:"store(guests, messages.length >= 3)",html:"Your message is in the book, but nothing is bold. Were both brackets of each tag there?"}],hints:["Write the text exactly as it stands in the task into <strong>Your message</strong>, and press Write.","Both tags are needed: <code>&lt;b&gt;</code> in front, <code>&lt;/b&gt;</code> behind."],learnHtml:"This is what the guest did. He did not break anything. He wrote HTML, and the page took it for its own.",answer:{steps:["Both tags are needed: <code>&lt;b&gt;</code> in front, <code>&lt;/b&gt;</code> behind."]},titleHtml:"Write into the guest book: <code>&lt;b&gt;hello&lt;/b&gt;</code>. It appears in bold"},{id:"how",title:"Which property in `wall.js` writes the message into the page as HTML?",type:"answer_submitted",prompt:"Property",accept:["innerHTML","li.innerHTML"],see:{t:"Cure 1: textContent",id:"s-cure-1-textcontent"},near:[{k:"ans",v:"textContent",html:"That one is used for the words of the link, and it is harmless. Look at the line with <code>m.text</code>."},{k:"ans",v:"append",html:"<code>append</code> puts finished elements into the page. Which property takes the text of the message?"}],hints:["In Sources open <code>js/wall.js</code> and read the loop.","<code>li.</code> ... <code>= m.name + &#39;: &#39; + m.text;</code>","The property is <strong>innerHTML</strong>."],learnHtml:"Look for the line that brings name and message together. One property reads its text as HTML. It is the first word that a tester searches for in any script.",answer:{v:"innerHTML"},titleHtml:"Which property in <code>wall.js</code> writes the message into the page as HTML?"},{id:"script",title:"Write a message with a script: `<script>alert(1)<\/script>`. Does a window appear?",detail:"yes or no",type:"answer_submitted",prompt:"Answer",accept:["no"],see:{t:"Not only script",id:"s-not-only-script"},near:[{k:"ans",v:"yes",html:"Did you put it into the search or into the address? That is a later task. Here it is about a message in the book."}],hints:["Write the message, press Write, and wait two seconds.","In Elements you find the element in the list. It is there, and it does nothing.","No window appears. The answer is <strong>no</strong>."],learnHtml:"The standard says: a script that comes in through <code>innerHTML</code> is not run. Some authors take that for a protection. The next task shows why it is none.",answer:{v:"no"},titleHtml:"Write a message with a script: <code>&lt;script&gt;alert(1)&lt;/script&gt;</code>. Does a window appear?",detailHtml:"yes or no"},{id:"img",title:"Now a picture that does not exist: `<img src=x onerror=alert(1)>`. Its error handler runs",detail:"Reload afterwards: it now happens to every visitor",type:"simulated_state",condition:"tide.alert == 1 && store(guests, messages ~ onerror)",see:{t:"Not only script",id:"s-not-only-script"},near:[{k:"if",cond:"store(guests, messages ~ onerror)",html:"The message is in the book. If no window came, compare the text: <code>onerror=alert(1)</code>, without spaces around the <code>=</code>."}],hints:["Write <code>&lt;img src=x onerror=alert(1)&gt;</code> as a message.","A window with a 1 appears. Close it with OK."],learnHtml:"The browser wants to load the picture, fails, and does what the page asked it to do in this case. Then reload. The message comes from the server, so from now on it happens to everybody who reads the book. That is called stored.",answer:{steps:["A window with a 1 appears.","Close it with OK."]},titleHtml:"Now a picture that does not exist: <code>&lt;img src=x onerror=alert(1)&gt;</code>. Its error handler runs",detailHtml:"Reload afterwards: it now happens to every visitor"},{id:"wall",title:"Repair `~/guests/public/js/wall.js`, so that messages are only text. Reload the book",type:"simulated_state",condition:"probe.wall == true && has(/home/learner/guests/public/js/wall.js, /textContent = |createTextNode|append\\(/) && !has(/home/learner/guests/public/js/wall.js, /innerHTML/)",see:{t:"Cure 1: textContent",id:"s-cure-1-textcontent"},near:[{k:"if",cond:"!has(/home/learner/guests/public/js/wall.js, /innerHTML/)",html:"The file looks good. Now open the book again with a reload, and see the tags as text."},{k:"if",cond:"has(/home/learner/guests/public/js/wall.js, /replace(All)?\\(/)",html:"Do not remove characters. Somebody may want to write about <code>&lt;b&gt;</code>. Use <code>textContent</code>."}],hints:["Open <code>~/guests/public/js/wall.js</code> in the editor. Only one word has to change.","<code>li.textContent = m.name + &#39;: &#39; + m.text;</code> Save, then reload the guest book."],learnHtml:"You do not have to look for bad words. You only have to tell the browser that this is text. The old messages stay in the database, and they become harmless at once.",answer:{cmds:["sed -i 's/li\\.innerHTML = /li.textContent = /' ~/guests/public/js/wall.js"]},titleHtml:"Repair <code>~/guests/public/js/wall.js</code>, so that messages are only text. Reload the book"},{id:"search",title:"The search is made on the **server**. Open `/search?q=` with a script behind it that shows a window with a **2**",detail:"`https://guests.harbourline.lab/search?q=...`",type:"simulated_state",condition:"tide.alert == 2 && sentLike(/^browser\\S* GET https:\\/\\/guests\\.harbourline\\.lab\\/search\\?q=/)",see:{t:"Three ways into the page",id:"s-three-ways-into-the-page"},near:[{k:"if",cond:"tide.url ~ /search\\?q=/",html:"The search is open. Is the whole script in the address, with its end tag, and with a 2?"}],hints:["Behind <code>?q=</code> stands what you are looking for. Take a script with <code>alert(2)</code>.","<code>https://guests.harbourline.lab/search?q=&lt;script&gt;alert(2)&lt;/script&gt;</code>"],learnHtml:"Here the server builds the page. It takes the word from the address and puts it into the HTML. In this case even <code>&lt;script&gt;</code> works, because it arrives together with the page. Somebody could send such an address to Mary.",answer:{steps:["<code>https://guests.harbourline.lab/search?q=&lt;script&gt;alert(2)&lt;/script&gt;</code>"]},titleHtml:"The search is made on the <strong>server</strong>. Open <code>/search?q=</code> with a script behind it that shows a window with a <strong>2</strong>",detailHtml:"<code>https://guests.harbourline.lab/search?q=...</code>"},{id:"places",title:"Search for `coffee` and look at the page source. In how many places did the server write your word?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Cure 2: encode on the server",id:"s-cure-2-encode-on-the-server"},near:[{k:"ans",v:"4",html:"One of them is the message that was found. Count only the places where the server repeats your word."},{k:"ans",v:"2",html:"Look into the head, too. The title contains your word."}],hints:["Search for <code>coffee</code>, then choose View page source in the menu with the three dots.","In the title, in the value of the field, and in the line with the results.","There are <strong>3</strong> places. The message below them contains the word as well, but it comes from the book."],learnHtml:"Before you repair, find all places. One that is forgotten is enough for an attacker, and each place has its own characters that matter.",answer:{v:"3"},titleHtml:"Search for <code>coffee</code> and look at the page source. In how many places did the server write your word?"},{id:"encode",title:"Repair `~/guests/server/search.js`: encode the word before it goes into the page",detail:"`rules-test` in the terminal checks your work",type:"simulated_state",condition:"rules(encode)",see:{t:"Cure 2: encode on the server",id:"s-cure-2-encode-on-the-server"},near:[{k:"cmd",re:"^rules-test",fl:"",html:"Read the lines with FAIL. If <code>&amp;lt;</code> fails, then <code>&amp;</code> is not the first character that you replace. If the quote fails, <code>&quot;</code> is missing."},{k:"if",cond:"has(/home/learner/guests/server/search.js, /&lt;/)",html:"There is an encoding in the file. Is it used for all three places? <code>rules-test</code> tells you."}],hints:["The function stands in the lesson, below &quot;Cure 2&quot;. <code>&amp;</code> must be the first character that is replaced.","As the first line in <code>searchPage</code>: <code>q = encode(q);</code>","Then run <code>rules-test</code> in the terminal."],learnHtml:"One small function turns the characters with a meaning into entities. Use it at the beginning of <code>searchPage</code>, then all three places are safe.",answer:{cmds:["cat >> ~/guests/server/search.js << 'EOF'","function encode(text) {",`  return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');`,"}","EOF","sed -i 's/^function searchPage(q, hits) {/function searchPage(q, hits) {\\n  q = encode(q);/' ~/guests/server/search.js","rules-test"]},titleHtml:"Repair <code>~/guests/server/search.js</code>: encode the word before it goes into the page",detailHtml:"<code>rules-test</code> in the terminal checks your work"},{id:"link",title:"Text is safe now. The field **Your home page** is not: write a message with a link that starts a program instead of opening a page, and click it. It must show a **3**",detail:"Addresses can begin with `javascript:`",type:"simulated_state",condition:"tide.alert == 3",see:{t:"Cure 3: check addresses",id:"s-cure-3-check-addresses"},near:[{k:"if",cond:"store(guests, messages ~ javascript:)",html:"The link is in the book. Click it. It must be a 3 in the brackets."}],hints:["Write any message. As your home page, take <code>javascript:alert(3)</code>.","Then click <strong>home page</strong> next to your message."],learnHtml:"The words of a link are safe now, but its address is not. An address can begin with <code>https:</code>, with <code>mailto:</code>, and with <code>javascript:</code>. The last one is a program.",answer:{steps:["Then click <strong>home page</strong> next to your message."]},titleHtml:"Text is safe now. The field <strong>Your home page</strong> is not: write a message with a link that starts a program instead of opening a page, and click it. It must show a <strong>3</strong>",detailHtml:"Addresses can begin with <code>javascript:</code>"},{id:"scheme",title:"Repair this, too: `wall.js` may only make a link when the address begins with `https://` or `http://`",type:"simulated_state",condition:"probe.links == true && store(guests, messages ~ javascript:)",see:{t:"Cure 3: check addresses",id:"s-cure-3-check-addresses"},near:[{k:"if",cond:"has(/home/learner/guests/public/js/wall.js, /https/)",html:"The check is in the file. Reload the book. The link of Lily must still be there, and yours must be gone."}],hints:["The line is <code>if (m.link) {</code>. Its condition is too friendly.","<code>if (/^https?:\\/\\//i.test(m.link)) {</code> Save, then reload the book. <code>m.link.startsWith(&#39;https://&#39;)</code> is good, too."],learnHtml:"Say what is allowed: <code>http://</code> and <code>https://</code> at the beginning. Everything else gets no link. The honest link of Lily must stay.",answer:{cmds:["sed -i 's|if (m.link) {|if (/^https?:\\\\/\\\\//i.test(m.link)) {|' ~/guests/public/js/wall.js"]},titleHtml:"Repair this, too: <code>wall.js</code> may only make a link when the address begins with <code>https://</code> or <code>http://</code>"},{id:"csp",title:"The second belt: in `~/guests/server/headers.txt`, add a `Content-Security-Policy` that allows only files of the own site",type:"simulated_state",condition:"rawLike(/=>\\n[\\s\\S]*\\ncontent-security-policy: ?(?![^\\n]*unsafe-inline)[^\\n]*(default|script)-src 'self'/i)",see:{t:"The second belt: Content Security Policy",id:"s-the-second-belt-content-security-policy"},near:[{k:"if",cond:"rawLike(/content-security-policy",html:"?[^\\n]*unsafe-inline/i): <code>&#39;unsafe-inline&#39;</code> allows exactly what you want to stop. Leave it out."},{k:"if",cond:"rawLike(/content-security-policy",html:"?[^\\n]*default-src self/i): The word needs single quotes: <code>&#39;self&#39;</code>."},{k:"if",cond:"has(/home/learner/guests/server/headers.txt, /Content-Security-Policy/i)",html:"The line is in the file. Load a page, so that the server sends it."}],hints:["Open <code>~/guests/server/headers.txt</code>. Name, colon, value.","<code>Content-Security-Policy: default-src &#39;self&#39;</code> with the single quotes. Then load any page of the site."],learnHtml:"Tomorrow a colleague adds a new page and forgets to encode. For this day there is the policy. One line, and the browser refuses all scripts that are not files of the own site.",answer:{cmds:[`echo "Content-Security-Policy: default-src 'self'" >> ~/guests/server/headers.txt`,"curl -I https://guests.harbourline.lab/"]},titleHtml:"The second belt: in <code>~/guests/server/headers.txt</code>, add a <code>Content-Security-Policy</code> that allows only files of the own site"},{id:"old",title:"Nobody has repaired `/old.html`. Open it. The mistake is still there, but the handler does not run. Read the console",type:"simulated_state",condition:"csp.blocked && sentLike(/^browser\\S* GET https:\\/\\/guests\\.harbourline\\.lab\\/old\\.html 200/)",see:{t:"The second belt: Content Security Policy",id:"s-the-second-belt-content-security-policy"},near:[{k:"if",cond:"sentLike(/ \\/old\\.html 200/)",html:"The page is open. Is there still a message with <code>onerror</code> in the book? If not, write one."}],hints:["Open <code>https://guests.harbourline.lab/old.html</code>.","Then DevTools, Console. The line begins with <strong>Policy</strong>."],learnHtml:"The old page has the old mistake, and your message with the picture is still in the database. Without the policy, a window would appear now. The console shows what the browser has refused.",answer:{steps:["Then DevTools, Console.","The line begins with <strong>Policy</strong>."]},titleHtml:"Nobody has repaired <code>/old.html</code>. Open it. The mistake is still there, but the handler does not run. Read the console"}],flags:[],quiz:[{id:"q1",prompt:"What is the root of cross-site scripting?",options:["Text of a stranger is treated as a part of the page","The connection was not encrypted with TLS","The visitor has clicked on a dangerous advertisement","The browser is too old to know the script"],correct:0,explanation:"Data becomes code. The cure follows from that: when text goes into a page, it must be marked as text, by encoding it or with textContent.",promptHtml:"What is the root of cross-site scripting?",optionsHtml:["Text of a stranger is treated as a part of the page","The connection was not encrypted with TLS","The visitor has clicked on a dangerous advertisement","The browser is too old to know the script"],explHtml:"Data becomes code. The cure follows from that: when text goes into a page, it must be marked as text, by encoding it or with textContent."},{id:"q2",prompt:"Which line is safe for a text from a visitor?",options:["`el.outerHTML = text`","`document.write(text)`","`el.textContent = text`","`el.innerHTML = text`"],correct:2,explanation:"textContent never makes elements. The other three read the text as HTML.",promptHtml:"Which line is safe for a text from a visitor?",optionsHtml:["<code>el.outerHTML = text</code>","<code>document.write(text)</code>","<code>el.textContent = text</code>","<code>el.innerHTML = text</code>"],explHtml:"textContent never makes elements. The other three read the text as HTML."},{id:"q3",prompt:"A site removes the word `<script>` from all input. Is that enough?",options:["No, there are many other ways to start a program in HTML","Yes, because programs need this element","No, but it is enough together with https","Yes, if capital letters are removed as well"],correct:0,explanation:"Event attributes, addresses with javascript: and many others work without it. Lists of forbidden words always have gaps. Encode the output instead.",promptHtml:"A site removes the word <code>&lt;script&gt;</code> from all input. Is that enough?",optionsHtml:["No, there are many other ways to start a program in HTML","Yes, because programs need this element","No, but it is enough together with https","Yes, if capital letters are removed as well"],explHtml:"Event attributes, addresses with javascript: and many others work without it. Lists of forbidden words always have gaps. Encode the output instead."},{id:"q4",prompt:"Where is the right place to encode?",options:["When the text arrives, before it is stored","In the browser of the person who writes it","Once a day, in the database","Where the text is put into the page"],correct:3,explanation:"Only there it is known what the text goes into: HTML, an attribute, an address, JSON. Stored text should stay as it was written.",promptHtml:"Where is the right place to encode?",optionsHtml:["When the text arrives, before it is stored","In the browser of the person who writes it","Once a day, in the database","Where the text is put into the page"],explHtml:"Only there it is known what the text goes into: HTML, an attribute, an address, JSON. Stored text should stay as it was written."},{id:"q5",prompt:"Why a Content Security Policy, when the mistake is repaired?",options:["It speeds the page up, because scripts load earlier","It makes the encoding on the server unnecessary","It is needed for textContent to work in old browsers","It limits the damage of a mistake that somebody overlooked"],correct:3,explanation:"It is the second line. It does not repair the page, but it stops most injected scripts from running. Both belong together.",promptHtml:"Why a Content Security Policy, when the mistake is repaired?",optionsHtml:["It speeds the page up, because scripts load earlier","It makes the encoding on the server unnecessary","It is needed for textContent to work in old browsers","It limits the damage of a mistake that somebody overlooked"],explHtml:"It is the second line. It does not repair the page, but it stops most injected scripts from running. Both belong together."}],groups:[{title:"Text becomes a page",checks:["bold","how","script","img"]},{title:"Repair the book",checks:["wall","search","places","encode"]},{title:"The places that are left",checks:["link","scheme","csp","old"]}],walk:`<ol>
<li>Write the message with <code>&lt;b&gt;</code>.</li>
<li>Sources, <code>wall.js</code>, the line with the message.</li>
<li>Write the message, and wait a moment.</li>
<li>Write the message with <code>&lt;img</code>. Then reload.</li>
<li>In <code>wall.js</code>: <code>li.textContent = m.name + &#39;: &#39; + m.text;</code></li>
<li>Type <code>https://guests.harbourline.lab/search?q=&lt;script&gt;alert(2)&lt;/script&gt;</code> into the address bar.</li>
<li>Search for <code>coffee</code>, then View page source.</li>
<li>Put the function <code>encode</code> into <code>search.js</code>, and write <code>q = encode(q);</code> as the first line of <code>searchPage</code>. Then <code>rules-test</code>.</li>
<li>Write a message with <code>javascript:alert(3)</code> as the home page, and click the link.</li>
<li>Change <code>if (m.link)</code> into a check with <code>/^https?:\\/\\//i.test(m.link)</code>.</li>
<li>Add <code>Content-Security-Policy: default-src &#39;self&#39;</code> to <code>headers.txt</code>, and load a page.</li>
<li>Open <code>https://guests.harbourline.lab/old.html</code>, then the console.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a text from a visitor turns into elements and into a program</li>
<li>Three ways in which it reaches the page</li>
<li>The cure: <code>textContent</code>, encoding, checking addresses</li>
<li>What a Content Security Policy adds</li>
</ul>
<h2 id="s-data-becomes-code">Data becomes code</h2>
<p>The guest book puts two texts together:</p>
<pre><code>li.innerHTML = m.name + &#39;: &#39; + m.text;
</code></pre>
<p>If the message is <code>Good coffee</code>, all is well. If it is <code>&lt;b&gt;hello&lt;/b&gt;</code>, the browser reads a tag, and the text becomes bold. The browser cannot know that these characters came from a stranger. It got one text, and reads it as HTML.</p>
<p>Bold letters are harmless. But HTML can also start programs. A program in this page can do <strong>everything that the page can</strong>: read what is shown, change it, send requests with the session of the visitor. For the browser it belongs to the site.</p>
<p>This mistake is called <strong>cross-site scripting</strong>, short <strong>XSS</strong>. The number is CWE-79, and it has been one of the most frequent weaknesses for more than twenty years.</p>
<p>Testers prove it with a harmless <code>alert(1)</code>: a small window that shows &quot;my text ran as a program here&quot;. More is not needed for a report, and more is not allowed without a clear agreement.</p>
<h2 id="s-not-only-script">Not only script</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Text</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;script&gt;alert(1)&lt;/script&gt;</code></td>
<td>Runs when it is in the HTML that the <strong>server</strong> sends. Put in with <code>innerHTML</code> it does <strong>not</strong> run. The HTML standard says so</td>
</tr>
<tr>
<td><code>&lt;img src=x onerror=alert(1)&gt;</code></td>
<td>The picture does not exist, so the error handler runs. Works in both cases</td>
</tr>
<tr>
<td><code>&quot; onfocus=&quot;alert(1)</code></td>
<td>Ends the value of an attribute and adds a new one</td>
</tr>
<tr>
<td><code>javascript:alert(1)</code> as the address of a link</td>
<td>Runs when somebody clicks</td>
</tr>
</tbody></table></div>
<p>That is why it does not help to remove the word <code>script</code>. There are more than a hundred event attributes. <strong>Lists of forbidden words always have gaps.</strong></p>
<h2 id="s-three-ways-into-the-page">Three ways into the page</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>The text comes from</th>
<th>Who is hit</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Stored</strong></td>
<td>The database: a message, a name, a comment</td>
<td>Everybody who opens the page</td>
</tr>
<tr>
<td><strong>Reflected</strong></td>
<td>The request: a search word in the address comes straight back</td>
<td>Whoever opens a prepared link</td>
</tr>
<tr>
<td><strong>DOM-based</strong></td>
<td>Anywhere, but a script <strong>in the page</strong> makes HTML out of it</td>
<td>Depends on the source</td>
</tr>
</tbody></table></div>
<p>The guest book is stored and DOM-based at once: the server only delivers JSON, and <code>wall.js</code> makes the mistake. The search is reflected: the server makes the mistake.</p>
<h2 id="s-cure-1-textcontent">Cure 1: textContent</h2>
<p>In a script in the page:</p>
<pre><code>li.textContent = m.name + &#39;: &#39; + m.text;
</code></pre>
<p><code>textContent</code> never makes elements. The reader sees exactly the characters that were written. The same is true for <code>append(&#39;text&#39;)</code>, <code>createTextNode</code>, <code>.value</code>, and for <code>setAttribute</code> with a harmless attribute such as <code>title</code>.</p>
<p>Dangerous places in a script are called <strong>sinks</strong>. Search for them when you read code: <code>innerHTML</code>, <code>outerHTML</code>, <code>insertAdjacentHTML</code>, <code>document.write</code>, <code>eval</code>, <code>setTimeout</code> with a text, <code>location = ...</code>, <code>href</code>, <code>src</code>.</p>
<p>If visitors may really write with formatting, a <strong>sanitiser</strong> is needed: a well-known library that takes the HTML apart and only keeps harmless elements. Never write one yourself.</p>
<h2 id="s-cure-2-encode-on-the-server">Cure 2: encode on the server</h2>
<p>When the server builds HTML, the characters with a meaning must be written as entities. You know the table from lab 1:</p>
<pre><code>function encode(text) {
  return String(text)
    .replaceAll(&#39;&amp;&#39;, &#39;&amp;amp;&#39;)
    .replaceAll(&#39;&lt;&#39;, &#39;&amp;lt;&#39;)
    .replaceAll(&#39;&gt;&#39;, &#39;&amp;gt;&#39;)
    .replaceAll(&#39;&quot;&#39;, &#39;&amp;quot;&#39;)
    .replaceAll(&quot;&#39;&quot;, &#39;&amp;#39;&#39;);
}
</code></pre>
<p><code>&amp;</code> must be the <strong>first</strong> one. Otherwise the <code>&amp;</code> of <code>&amp;lt;</code> is encoded once more.</p>
<p>The quotes matter in attributes. In <code>value=&quot;...&quot;</code>, a <code>&quot;</code> ends the value, and what follows is a new attribute.</p>
<p>The rule: <strong>encode where the text goes out, for the place into which it goes.</strong> Not when it comes in: at that time nobody knows whether it will land in HTML, in an address or in a mail. Good template systems and frameworks encode everything by themselves. Mistakes then hide in the exceptions, with names such as <code>raw</code>, <code>safe</code>, <code>v-html</code> or <code>dangerouslySetInnerHTML</code>.</p>
<h2 id="s-cure-3-check-addresses">Cure 3: check addresses</h2>
<p>Encoding does not help with a link. <code>javascript:alert(3)</code> contains no special character, and is a valid address. So check the beginning:</p>
<pre><code>if (/^https?:\\/\\//i.test(m.link)) {
  a.href = m.link;
}
</code></pre>
<p>Again: say what is allowed. A list of forbidden beginnings would forget <code>JavaScript:</code> with capital letters, or a space in front of it.</p>
<h2 id="s-the-second-belt-content-security-policy">The second belt: Content Security Policy</h2>
<p>With one header, the site tells the browser from where scripts may come:</p>
<pre><code>Content-Security-Policy: default-src &#39;self&#39;
</code></pre>
<p><code>&#39;self&#39;</code> allows files of the own site. Scripts <strong>inside</strong> the HTML, event attributes and <code>javascript:</code> addresses are then blocked, whoever wrote them. The console says what was blocked. In Chrome this line says that something &quot;violates the following Content Security Policy directive&quot;. Lab 13 of the module about HTTP has the details.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Repairs the mistake</th>
<th>Works when somebody has overlooked one</th>
</tr>
</thead>
<tbody><tr>
<td>Encoding, <code>textContent</code></td>
<td><strong>Yes</strong></td>
<td>No</td>
</tr>
<tr>
<td>Content Security Policy</td>
<td>No</td>
<td><strong>Mostly</strong></td>
</tr>
</tbody></table></div>
<p>You need both. With <code>&#39;unsafe-inline&#39;</code> in the policy, the belt is open again.</p>
<p>There is one more help in newer browsers, <strong>Trusted Types</strong>: with <code>require-trusted-types-for &#39;script&#39;</code> the browser refuses plain texts at the sinks such as <code>innerHTML</code>. It is good for large projects.</p>
<h2 id="s-a-true-story">A true story</h2>
<p>In October 2005, a young man named Samy Kamkar put a small script into his profile on MySpace. Whoever looked at the profile added him as a friend without knowing it, and got the script into the own profile. In about 20 hours more than a million profiles were infected, and MySpace had to go offline. MySpace had filtered <code>&lt;script&gt;</code> and many other words. He was convicted, and was not allowed to use computers for some time. He meant it as a joke.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cross Site Scripting Prevention Cheat Sheet</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP DOM based XSS Prevention Cheat Sheet</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML" target="_blank" rel="noopener noreferrer">MDN: Element.innerHTML, security considerations</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/79.html" target="_blank" rel="noopener noreferrer">CWE-79</a></li>
<li><a href="https://samy.pl/myspace/tech.html" target="_blank" rel="noopener noreferrer">Samy Kamkar: The MySpace worm, technical explanation</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"13-scripts-of-others",title:"Scripts of other companies",summary:"A chat, a countdown, a counter for visitors. Each of them is one line in the page, and each of them may do everything that the page can. One has begun to copy telephone numbers last night. You find it, pin it, check it with a hash, and limit what is left.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["third-party","supply-chain","sri","integrity","csp","connect-src","hash","openssl"],objectives:["List the scripts and hosts that a page trusts","Notice data that goes to a stranger","Pin a version and secure it with subresource integrity","Limit scripts and connections with a policy"],standards:{owasp:["A03:2025","A08:2025","WSTG-CONF-12"],cwe:["CWE-353","CWE-829"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","terminal","editor","files","guide"],open:["tide"],banner:!1,notify:{title:"From Paige: strange calls",body:"People who registered for the harbour fair get calls from a company that sells boat insurance. They swear that nobody else has the number. The registration page is ours, the files are in ~/fair. Our own script is clean, I have read all twelve lines. Where do the numbers go?",icon:"tide"},web:{sites:["fair","widgets","collect"],start:"https://fair.harbourline.lab/"},page:{probes:[{name:"pinned",url:"^https://fair\\.harbourline\\.lab/$",expr:"[...document.querySelectorAll('script')].some((s) => /chat\\/2\\.4\\.1\\/chat\\.js/.test(s.dataset.simSrc ?? '')) && ![...document.querySelectorAll('script')].some((s) => /chat\\/(latest|2\\.5)/.test(s.dataset.simSrc ?? ''))"},{name:"sri",url:"^https://fair\\.harbourline\\.lab/$",expr:"[...document.querySelectorAll('script[integrity][crossorigin]')].some((s) => /chat\\/2\\.4\\.1\\/chat\\.js/.test(s.dataset.simSrc ?? '') && /^sha(256|384|512)-/.test(s.getAttribute('integrity'))) && !!document.querySelector('#fair-chat')"},{name:"changed",url:"^https://fair\\.harbourline\\.lab/$",expr:"document.querySelector('h1').textContent === 'Somebody else wrote this'"},{name:"refused",url:"^https://fair\\.harbourline\\.lab/$",expr:"!!document.querySelector('script[integrity]') && !document.querySelector('#fair-chat')"},{name:"own",url:"^https://fair\\.harbourline\\.lab/$",expr:"/24 days/.test(document.querySelector('#countdown').textContent) && ![...document.querySelectorAll('script')].some((s) => /widgets\\.example\\/countdown/.test(s.dataset.simSrc ?? ''))"}]}},checks:[{id:"foreign",title:"How many scripts does the page `https://fair.harbourline.lab/` load from **another** company?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Who is in the page?",id:"s-who-is-in-the-page"},near:[{k:"ans",v:"3",html:"One of the three is our own: <code>/js/fair.js</code> has no other host in front of it."},{k:"ans",v:"1",html:"Scroll to the end of the source. There are more than one."}],hints:["View the page source, or open Sources and look at the hosts in the list on the left.","Count the <code>&lt;script&gt;</code> elements whose address begins with <code>https://</code>.","There are <strong>2</strong>: the chat and the countdown."],learnHtml:"Paige has read the script of the company. She has not read the others. A page has as many authors as it has scripts.",answer:{v:"2"},titleHtml:"How many scripts does the page <code>https://fair.harbourline.lab/</code> load from <strong>another</strong> company?"},{id:"send",title:"Open **Network**, then register with a name and an invented telephone number. Two requests go out. To which host does the second go?",detail:"The one that is not ours",type:"answer_submitted",prompt:"Host",accept:["collect.fair-chat.example","https://collect.fair-chat.example","https://collect.fair-chat.example/c"],see:{t:"Who is in the page?",id:"s-who-is-in-the-page"},near:[{k:"ans",v:"cdn.widgets.example",html:"The script comes from there. But where does it send the data?"},{k:"ans",v:"fair.harbourline.lab",html:"That is our own server. There is one more request in the same moment."}],hints:["DevTools, Network. Then fill in both fields and press Register.","Click the line that you do not expect, and read its address under Headers.","It goes to <strong>collect.fair-chat.example</strong>."],learnHtml:"Watch what happens in the moment of sending. The first request goes to our own server, and that is right. The other one is why the phones ring.",answer:{v:"collect.fair-chat.example"},titleHtml:"Open <strong>Network</strong>, then register with a name and an invented telephone number. Two requests go out. To which host does the second go?",detailHtml:"The one that is not ours"},{id:"who",title:"The column **Initiator** names the script. Which file is it?",detail:"On a narrow window: search in all files for the name of the host",type:"answer_submitted",prompt:"File",accept:["chat.js","/^chat\\.js(:\\d+)?$/","https://cdn.widgets.example/chat/latest/chat.js"],see:{t:"Who is in the page?",id:"s-who-is-in-the-page"},near:[{k:"ans",v:"fair.js",html:"That one sends to our own server. Look at the line with the other host."}],hints:["If the details are open, close them. Then the columns appear.","Or search in all files for <code>collect.fair-chat</code>.","It is <strong>chat.js</strong>."],learnHtml:"A request does not tell who has ordered it, but the browser knows. The column shows file and line.",answer:{v:"chat.js"},titleHtml:"The column <strong>Initiator</strong> names the script. Which file is it?",detailHtml:"On a narrow window: search in all files for the name of the host"},{id:"version",title:"Read this script. Since which **version** does it do that?",type:"answer_submitted",prompt:"Version",accept:["2.5.0"],see:{t:"Who is in the page?",id:"s-who-is-in-the-page"},near:[{k:"ans",v:"2.4.1",html:"That version is fine. In which one does the sending begin?"}],hints:["Open <code>chat.js</code> in Sources, below <code>cdn.widgets.example</code>.","The comment says &quot;since&quot;, followed by a number, and calls it better statistics.","Since version <strong>2.5.0</strong>."],learnHtml:"Now read it. The authors were so kind to leave a comment. Most are not. Then you look for <code>submit</code>, <code>FormData</code> and <code>sendBeacon</code>.",answer:{v:"2.5.0"},titleHtml:"Read this script. Since which <strong>version</strong> does it do that?"},{id:"pin",title:"The page asks for `latest`. In `~/fair/public/index.html`, take the fixed version **2.4.1** instead, and reload the page",type:"simulated_state",condition:"probe.pinned == true",see:{t:"Pin the version",id:"s-pin-the-version"},near:[{k:"if",cond:"has(/home/learner/fair/public/index.html, /chat\\/2\\.4\\.1\\//)",html:"The file is right. Reload <code>https://fair.harbourline.lab/</code>."}],hints:["Open <code>~/fair/public/index.html</code> in the editor.","<code>https://cdn.widgets.example/chat/2.4.1/chat.js</code>. Save, then reload the page of the fair."],learnHtml:"Yesterday <code>latest</code> was a harmless chat. Tonight it became something else, and nobody at Harbourline has decided that. With a number in the address, an update is your decision.",answer:{cmds:["sed -i 's|chat/latest/|chat/2.4.1/|' ~/fair/public/index.html"]},titleHtml:"The page asks for <code>latest</code>. In <code>~/fair/public/index.html</code>, take the fixed version <strong>2.4.1</strong> instead, and reload the page"},{id:"hash",title:"Make a fingerprint of this version, for the attribute `integrity`: SHA-384 in Base64",detail:"`curl -s ADDRESS | openssl dgst -sha384 -binary | openssl base64 -A`",type:"answer_submitted",prompt:"Hash",exact_case:!0,accept:["6k6ptrlk34oU8GJWuedcRPKJOGS1tnjAhsB1VM2507VXsMIN+6GT5dh2ITM0Wg0H","sha384-6k6ptrlk34oU8GJWuedcRPKJOGS1tnjAhsB1VM2507VXsMIN+6GT5dh2ITM0Wg0H"],see:{t:"Subresource integrity",id:"s-subresource-integrity"},near:[{k:"cmd",re:"chat\\/latest",fl:"",html:"That is the bad version. Make the hash of 2.4.1."},{k:"cmd",re:"dgst -sha384 (?!.*-binary)",fl:"",html:"Without <code>-binary</code> you get hexadecimal digits. The attribute wants the raw hash in Base64."},{k:"prog",name:"openssl"}],hints:["The address is the one from your page, with 2.4.1.","<code>curl -s https://cdn.widgets.example/chat/2.4.1/chat.js | openssl dgst -sha384 -binary | openssl base64 -A</code>","The value is <strong>6k6ptrlk34oU8GJWuedcRPKJOGS1tnjAhsB1VM2507VXsMIN+6GT5dh2ITM0Wg0H</strong>."],learnHtml:"curl gets the file, openssl makes the hash, and Base64 writes it with 64 characters that fit into HTML. The browser will do the same calculation at every visit.",answer:{v:"6k6ptrlk34oU8GJWuedcRPKJOGS1tnjAhsB1VM2507VXsMIN+6GT5dh2ITM0Wg0H"},titleHtml:"Make a fingerprint of this version, for the attribute <code>integrity</code>: SHA-384 in Base64",detailHtml:"<code>curl -s ADDRESS | openssl dgst -sha384 -binary | openssl base64 -A</code>"},{id:"sri",title:'Write it into the `<script>` of the chat: `integrity="sha384-..."` and `crossorigin="anonymous"`. The chat must still appear',type:"simulated_state",condition:"probe.sri == true",see:{t:"Subresource integrity",id:"s-subresource-integrity"},near:[{k:"if",cond:"probe.refused == true",html:"The browser refused the script. Read the console: is <code>crossorigin</code> missing, or does the hash not fit? Before the hash stands <code>sha384-</code>."},{k:"if",cond:"has(/home/learner/fair/public/index.html, /integrity=/)",html:"The attribute is in the file. Reload the page. <code>crossorigin=&quot;anonymous&quot;</code> is needed as well."}],hints:["Both attributes stand in the same start tag as <code>src</code>.","<code>&lt;script src=&quot;https://cdn.widgets.example/chat/2.4.1/chat.js&quot; integrity=&quot;sha384-6k6ptrlk34oU8GJWuedcRPKJOGS1tnjAhsB1VM2507VXsMIN+6GT5dh2ITM0Wg0H&quot; crossorigin=&quot;anonymous&quot;&gt;&lt;/script&gt;</code>","Save and reload. If the chat is gone, the console tells you why."],learnHtml:"From now on the browser starts this script only if it is exactly the file that you have looked at. The second attribute is needed, because the file comes from another origin.",answer:{cmds:["H=$(curl -s https://cdn.widgets.example/chat/2.4.1/chat.js | openssl dgst -sha384 -binary | openssl base64 -A)",'sed -i "s|chat/2.4.1/chat.js\\"|chat/2.4.1/chat.js\\" integrity=\\"sha384-$H\\" crossorigin=\\"anonymous\\"|" ~/fair/public/index.html']},titleHtml:"Write it into the <code>&lt;script&gt;</code> of the chat: <code>integrity=&quot;sha384-...&quot;</code> and <code>crossorigin=&quot;anonymous&quot;</code>. The chat must still appear"},{id:"attack",title:"Now let the CDN be attacked: open `https://cdn.widgets.example/lab/attack`, then the page of the fair. Which script writes the new heading: `chat` or `countdown`?",type:"answer_submitted",prompt:"Script",accept:["countdown","countdown.js"],see:{t:"Subresource integrity",id:"s-subresource-integrity"},near:[{k:"ans",v:"chat",html:"The chat is not even there: the browser has refused it. The other script has no <code>integrity</code>."}],hints:["Open <code>https://cdn.widgets.example/lab/attack</code>, then <code>https://fair.harbourline.lab/</code>.","The large heading is new. One of the two scripts has written it. Is the chat still there?","The chat has disappeared, so it was the <strong>countdown</strong>."],learnHtml:"Somebody breaks into the CDN and changes all files behind their old addresses, the pinned versions as well. A number in an address is only a name. Look at what happens to our page.",answer:{v:"countdown"},titleHtml:"Now let the CDN be attacked: open <code>https://cdn.widgets.example/lab/attack</code>, then the page of the fair. Which script writes the new heading: <code>chat</code> or <code>countdown</code>?"},{id:"refused",title:"The chat was attacked as well, but it did not start. Which word in the red line of the **Console** names the attribute that stopped it?",type:"answer_submitted",prompt:"Attribute",accept:["integrity"],see:{t:"Subresource integrity",id:"s-subresource-integrity"},near:[{k:"ans",v:"crossorigin",html:"This one allows the browser to look into the file. Which attribute does the line name?"}],hints:["DevTools, Console. If it is empty, reload the page.","&quot;The script ... was not started: its content does not fit the ... attribute&quot;","It is the attribute <strong>integrity</strong>."],learnHtml:"The browser compared the hash and did not start the file. A page without a chat is annoying. A page with a changed script is a catastrophe.",answer:{v:"integrity"},titleHtml:"The chat was attacked as well, but it did not start. Which word in the red line of the <strong>Console</strong> names the attribute that stopped it?"},{id:"own",title:"The countdown needs no other company. Copy `~/fair/vendor/countdown-3.1.0.js` to `~/fair/public/js/countdown.js`, and load it from there",type:"simulated_state",condition:"probe.own == true && sentLike(/^browser\\S* GET https:\\/\\/fair\\.harbourline\\.lab\\/js\\/countdown\\.js 200/)",see:{t:"Keep a copy",id:"s-keep-a-copy"},near:[{k:"if",cond:"exists(/home/learner/fair/public/js/countdown.js)",html:"The copy is there. Now change the address in <code>index.html</code>, and reload."},{k:"if",cond:'has(/home/learner/fair/public/index.html, /"\\/js\\/countdown\\.js"/)',html:"The page points to your copy. Is the file in <code>~/fair/public/js</code>, with this name? Then reload."}],hints:["<code>cp ~/fair/vendor/countdown-3.1.0.js ~/fair/public/js/countdown.js</code>","In <code>index.html</code> the address becomes <code>/js/countdown.js</code>. Then reload the page."],learnHtml:"Six lines that show a number. For that, you do not need another company in your page. Martin has kept the original file, from the time before the attack.",answer:{cmds:["cp ~/fair/vendor/countdown-3.1.0.js ~/fair/public/js/countdown.js","sed -i 's|https://cdn.widgets.example/countdown/3.1.0/countdown.js|/js/countdown.js|' ~/fair/public/index.html"]},titleHtml:"The countdown needs no other company. Copy <code>~/fair/vendor/countdown-3.1.0.js</code> to <code>~/fair/public/js/countdown.js</code>, and load it from there"},{id:"csp",title:"Last line: a `Content-Security-Policy` in `~/fair/server/headers.txt`. Everything only from us, scripts also from `https://cdn.widgets.example`, and no connections to strangers",type:"simulated_state",condition:"rawLike(/=>\\n[\\s\\S]*\\ncontent-security-policy: ?(?=[^\\n]*(default|connect)-src 'self'\\s*(;|\\n))(?=[^\\n]*script-src [^;\\n]*'self')(?=[^\\n]*script-src [^;\\n]*cdn\\.widgets\\.example)(?![^\\n]*(unsafe|\\*|fair-chat))/i)",see:{t:"Limit the rest with a policy",id:"s-limit-the-rest-with-a-policy"},near:[{k:"if",cond:"rawLike(/content-security-policy",html:"?[^\\n]*fair-chat/i): You have allowed the stranger. The host that collects the numbers must not be in the policy."},{k:"if",cond:"rawLike(/content-security-policy",html:"?[^\\n]*default-src self/i): The word needs single quotes: <code>&#39;self&#39;</code>."},{k:"if",cond:"rawLike(/content-security-policy",html:"?(?![^\\n]*cdn.widgets)/i): Without an exception for <code>https://cdn.widgets.example</code> in <code>script-src</code>, the chat does not work any more."},{k:"if",cond:"has(/home/learner/fair/server/headers.txt, /Content-Security-Policy/i)",html:"The line is in the file. Load a page, so that the server sends it."}],hints:["The parts are separated by a semicolon. <code>&#39;self&#39;</code> needs its single quotes.","<code>Content-Security-Policy: default-src &#39;self&#39;; script-src &#39;self&#39; https://cdn.widgets.example</code>","Save <code>~/fair/server/headers.txt</code>, then load any page of the fair."],learnHtml:"Everything is only allowed from the own site. There is one exception for scripts. Connections need no entry of their own, because <code>default-src</code> counts for them as well.",answer:{cmds:[`echo "Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.widgets.example; connect-src 'self'" >> ~/fair/server/headers.txt`,"curl -I https://fair.harbourline.lab/"]},titleHtml:"Last line: a <code>Content-Security-Policy</code> in <code>~/fair/server/headers.txt</code>. Everything only from us, scripts also from <code>https://cdn.widgets.example</code>, and no connections to strangers"},{id:"proof",title:"The proof: `/old.html` still loads the bad chat. Register there. The policy must stop the request to the stranger",type:"simulated_state",condition:"csp.blocked == connect-src",see:{t:"Limit the rest with a policy",id:"s-limit-the-rest-with-a-policy"},near:[{k:"if",cond:"sentLike(/ \\/old\\.html 200/)",html:"The page is open. Now register there, with a name and a number."},{k:"if",cond:"tide.url ~ /old\\.html/",html:"The page is open. Now register there, with a name and a number."}],hints:["Open <code>https://fair.harbourline.lab/old.html</code>, fill in the form and press Register.","The console shows the line with <strong>Policy</strong>, and the list of the collector has no new entry."],learnHtml:"Somebody has forgotten the old page. There, the bad chat still runs: its host is allowed. But it cannot call home any more. This is what a second line is for.",answer:{steps:["The console shows the line with <strong>Policy</strong>, and the list of the collector has no new entry."]},titleHtml:"The proof: <code>/old.html</code> still loads the bad chat. Register there. The policy must stop the request to the stranger"}],flags:[],quiz:[{id:"q1",prompt:"A script from another company runs in your page. What may it do?",options:["Only show things, but not read the fields of forms","Only talk to the server from which it came","Everything that your own scripts may do","Only what its company has agreed to in the contract"],correct:2,explanation:"The browser makes no difference. For it, every script in the page belongs to the page.",promptHtml:"A script from another company runs in your page. What may it do?",optionsHtml:["Only show things, but not read the fields of forms","Only talk to the server from which it came","Everything that your own scripts may do","Only what its company has agreed to in the contract"],explHtml:"The browser makes no difference. For it, every script in the page belongs to the page."},{id:"q2",prompt:"What happens when a file no longer fits its `integrity` value?",options:["The browser does not start the script","The browser asks the visitor for permission","The browser takes the last good version from its cache","The browser starts it and warns in the console"],correct:0,explanation:"The script is refused and an error stands in the console. The rest of the page goes on. So the page should also work without this script.",promptHtml:"What happens when a file no longer fits its <code>integrity</code> value?",optionsHtml:["The browser does not start the script","The browser asks the visitor for permission","The browser takes the last good version from its cache","The browser starts it and warns in the console"],explHtml:"The script is refused and an error stands in the console. The rest of the page goes on. So the page should also work without this script."},{id:"q3",prompt:"Why does `integrity` not work with an address such as `/chat/latest/chat.js`?",options:["The browser does not load addresses without a number","The hash of a file with this name would be too long","Files called latest are never sent with CORS","The file changes with each new version, and then the hash is wrong"],correct:3,explanation:"Pin a version first. Then the content must never change, and a change is a reason for alarm.",promptHtml:"Why does <code>integrity</code> not work with an address such as <code>/chat/latest/chat.js</code>?",optionsHtml:["The browser does not load addresses without a number","The hash of a file with this name would be too long","Files called latest are never sent with CORS","The file changes with each new version, and then the hash is wrong"],explHtml:"Pin a version first. Then the content must never change, and a change is a reason for alarm."},{id:"q4",prompt:"Which part of a policy would have stopped the sending of the telephone numbers?",options:["`img-src`","`frame-ancestors`, because it keeps strangers out","`script-src`, because it lists the hosts for scripts","`connect-src`"],correct:3,explanation:"The script came from an allowed host, so script-src let it in. connect-src decides to whom fetch and sendBeacon may talk.",promptHtml:"Which part of a policy would have stopped the sending of the telephone numbers?",optionsHtml:["<code>img-src</code>","<code>frame-ancestors</code>, because it keeps strangers out","<code>script-src</code>, because it lists the hosts for scripts","<code>connect-src</code>"],explHtml:"The script came from an allowed host, so script-src let it in. connect-src decides to whom fetch and sendBeacon may talk."},{id:"q5",prompt:"What is the best protection against a bad change in a small library?",options:["Keep a checked copy of it on your own server","Load it only at night","Load it from the fastest server that you can find","Give the file another name"],correct:0,explanation:"Then nobody else can change it. In return, you must look after updates yourself.",promptHtml:"What is the best protection against a bad change in a small library?",optionsHtml:["Keep a checked copy of it on your own server","Load it only at night","Load it from the fastest server that you can find","Give the file another name"],explHtml:"Then nobody else can change it. In return, you must look after updates yourself."}],groups:[{title:"Where do the numbers go?",checks:["foreign","send","who","version"]},{title:"Trust a file, not a company",checks:["pin","hash","sri"]},{title:"The day of the attack",checks:["attack","refused","own","csp","proof"]}],walk:`<ol>
<li>View the source, or open Sources.</li>
<li>Open Network, fill in the form, press Register.</li>
<li>Look at the column Initiator. On a small screen: DevTools menu, Search in all files.</li>
<li>Open <code>chat.js</code> in Sources and read the comment.</li>
<li>In <code>index.html</code> change <code>chat/latest</code> to <code>chat/2.4.1</code>.</li>
<li>The command from the task, with the address of version 2.4.1.</li>
<li>Put <code>integrity</code> and <code>crossorigin</code> into the same <code>&lt;script&gt;</code>.</li>
<li>Open the address of the attack, then the page of the fair.</li>
<li>Open the Console. Chrome says it like this: &quot;Failed to find a valid digest in the &#39;integrity&#39; attribute&quot;.</li>
<li><code>cp</code>, then change the address in <code>index.html</code> to <code>/js/countdown.js</code>.</li>
<li>One line in <code>headers.txt</code>, as in &quot;Limit the rest with a policy&quot;.</li>
<li>Open <code>/old.html</code>, register, read the console.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a foreign script may do in your page</li>
<li>How to find out to whom a page talks</li>
<li>Versions, fingerprints and the attribute <code>integrity</code></li>
<li>How a policy limits the damage</li>
</ul>
<h2 id="s-one-line-full-trust">One line, full trust</h2>
<pre><code>&lt;script src=&quot;https://cdn.widgets.example/chat/latest/chat.js&quot;&gt;&lt;/script&gt;
</code></pre>
<p>This line says: &quot;whoever controls this address may do everything in my page&quot;. The browser does not separate foreign scripts from your own. They can read every field, change every price, and send everything to anybody. The same-origin policy does not help: the script runs <strong>in your origin</strong>, wherever its file came from.</p>
<p>Ordinary shops load scripts from ten to thirty other companies: chats, statistics, advertising, maps, payment. Each of them can load more. Nobody has an overview, and that is why this is part of every test.</p>
<p>An attack on you through one of your suppliers is called a <strong>supply chain attack</strong>.</p>
<h2 id="s-it-has-happened">It has happened</h2>
<ul>
<li><strong>2018, British Airways.</strong> Attackers changed a script on the website. 22 lines copied the data of the payment form and sent them to a domain that looked as if it belonged to the airline. The changed script ran for 15 days, from 21 August to 5 September 2018, until somebody from outside told the airline. The attackers had been in its network since June. About 430,000 people were affected. The British data protection authority fined the company 20 million pounds in 2020.</li>
<li><strong>2024, polyfill.io.</strong> More than 100,000 websites loaded a small helper from this address. The domain was sold, and the new owner sent some visitors to betting sites. The original author had warned months before that nobody needs the script any more.</li>
</ul>
<p>In both cases nobody touched the text of the page. A file behind a trusted line had changed, and the browsers of the visitors ran it.</p>
<h2 id="s-who-is-in-the-page">Who is in the page?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td>Which scripts come from where?</td>
<td>Sources, the list on the left, one entry for each host</td>
</tr>
<tr>
<td>To whom does the page talk?</td>
<td>Network. Sort by name, or look for hosts that you do not know</td>
</tr>
<tr>
<td>Which script sent this request?</td>
<td>Network, column <strong>Initiator</strong>. Script and line</td>
</tr>
<tr>
<td>Does it react to what I do?</td>
<td>Keep Network open, fill in the form, send it</td>
</tr>
<tr>
<td>What does the script contain?</td>
<td>Sources, <code>{ }</code>, search for <code>fetch</code>, <code>sendBeacon</code>, <code>submit</code>, <code>input</code></td>
</tr>
</tbody></table></div>
<p>In a real browser you do this without extensions, because these add requests of their own.</p>
<h2 id="s-pin-the-version">Pin the version</h2>
<p><code>latest</code> means: whatever they publish next, runs on my page without anybody looking at it. Write a <strong>fixed version</strong> into the address, and update when you decide.</p>
<p>This helps against a bad new version. It does not help if somebody changes the file <strong>behind</strong> the fixed address.</p>
<h2 id="s-subresource-integrity">Subresource integrity</h2>
<p><strong>Subresource Integrity</strong>, short <strong>SRI</strong>, closes this gap. You write the fingerprint of the file into the page:</p>
<pre><code>&lt;script src=&quot;https://cdn.widgets.example/chat/2.4.1/chat.js&quot;
        integrity=&quot;sha384-...&quot;
        crossorigin=&quot;anonymous&quot;&gt;&lt;/script&gt;
</code></pre>
<p>The browser loads the file, makes a hash and compares. If one single character is different, the script does not start, and the console says so.</p>
<p>Make the value yourself, from a file that you have looked at:</p>
<pre><code>curl -s https://cdn.widgets.example/chat/2.4.1/chat.js \\
  | openssl dgst -sha384 -binary | openssl base64 -A
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>sha384-</code></td>
<td>The kind of hash. <code>sha256</code> and <code>sha512</code> are possible, too</td>
</tr>
<tr>
<td>the rest</td>
<td>The hash in Base64, not in hexadecimal digits</td>
</tr>
<tr>
<td><code>crossorigin=&quot;anonymous&quot;</code></td>
<td>Asks for the file with CORS and without cookies. For files of another origin it is <strong>needed</strong>: without it, the browser may not look into the file, and refuses it</td>
</tr>
</tbody></table></div>
<p>The other server must allow it with <code>Access-Control-Allow-Origin</code>. The public servers for libraries do. The attribute also works on <code>&lt;link rel=&quot;stylesheet&quot;&gt;</code>.</p>
<p>If you know hashes only from passwords: here nothing is secret. The value stands in the page for everybody. It is there so that a change is noticed.</p>
<p><strong>Limits:</strong> a script that is meant to change often cannot be secured like this. And a script that loads further scripts passes nothing on.</p>
<h2 id="s-keep-a-copy">Keep a copy</h2>
<p>For a small library the simplest way is the best: put a checked copy on your own server. Then there is one company less in your page, one connection less, and nobody can change the file. In return, you have to watch for updates.</p>
<p>And the question before all others: <strong>do we need it?</strong></p>
<h2 id="s-limit-the-rest-with-a-policy">Limit the rest with a policy</h2>
<pre><code>Content-Security-Policy: default-src &#39;self&#39;; script-src &#39;self&#39; https://cdn.widgets.example; connect-src &#39;self&#39;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Directive</th>
<th>Decides</th>
</tr>
</thead>
<tbody><tr>
<td><code>script-src</code></td>
<td>From where scripts may come</td>
</tr>
<tr>
<td><code>connect-src</code></td>
<td>To whom <code>fetch</code>, <code>sendBeacon</code> and others may talk</td>
</tr>
<tr>
<td><code>form-action</code></td>
<td>Where forms may go</td>
</tr>
<tr>
<td><code>img-src</code></td>
<td>From where pictures may come. An address of a picture can carry data out, too</td>
</tr>
<tr>
<td><code>default-src</code></td>
<td>For all of these kinds that are not named. <code>form-action</code> is <strong>not</strong> among them</td>
</tr>
</tbody></table></div>
<p>The bad chat comes from an allowed host, so <code>script-src</code> lets it in. <code>connect-src</code> stops the sending. A policy like that turns &quot;they have everything&quot; into &quot;they have a chat window&quot;.</p>
<p>If you cannot do without many foreign scripts on a site: at least keep them away from the pages where people pay or sign in. For pages with card payments, the rules of the card companies (PCI DSS 4.0) have asked since 2025 for a list of all scripts and for a way to notice changes.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity" target="_blank" rel="noopener noreferrer">MDN: Subresource Integrity</a></li>
<li><a href="https://www.w3.org/TR/SRI/" target="_blank" rel="noopener noreferrer">W3C: Subresource Integrity</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Third Party JavaScript Management Cheat Sheet</a></li>
<li><a href="https://www.cnbc.com/2020/10/16/british-airways-fined-20-million-for-data-breach-by-ico.html" target="_blank" rel="noopener noreferrer">CNBC: British Airways fined 20 million pounds</a></li>
</ul>
`,module:"16-html-js"},{schema_version:1,id:"14-the-wrong-account",title:"Case file: the wrong account",summary:"Passengers have paid for the ferry, and the ferry has no money. The page on the server is right, and still everybody sees a wrong account number. Follow it through the page, the data and the logs, find the hole, close it in three places and write the report.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["case-file","devtools","dom","xss","source-maps","authorization","csp","incident-report"],objectives:["Compare what the server sends with what the visitor sees","Trace a change in the page back to its origin","Repair the cause on the server and in the page","Write a short and exact report"],standards:{owasp:["A05:2025","A01:2025","WSTG-INPV-02"],cwe:["CWE-79","CWE-602","CWE-862"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","page"],apps:["tide","terminal","report","editor","files","guide"],open:["tide"],banner:!1,notify:{title:"Ticket 2611: money for the ferry",body:"From Mary, accounts: 31 passengers say that they have paid since last night. Nothing has arrived. Lily has looked at index.html three times, and the account number in it is right. You have a copy of the whole site in ~/ferry, with the folder server. Find out what happens, please, and stop it.",icon:"report"},web:{sites:["ferry"],start:"https://ferry.harbourline.lab/"},page:{probes:[{name:"right",url:"^https://ferry\\.harbourline\\.lab/(\\?.*)?$",expr:"document.querySelector('#account').textContent === 'HARB-0042-7719' && document.querySelectorAll('#notices p').length >= 2"}]}},report:{title:"Incident report, ticket 2611",intro:"Short and exact. Everything is in the page, in its data and in ~/ferry/server.",fields:[{label:"Account number of the thief",placeholder:"HARB-...",accept:["HARB-0091-3306"],wrong:"The number that passengers saw, not the one in index.html."},{label:"How did it get into the page?",options:["Somebody changed index.html on the server","A notice contained HTML with a program","A script of another company was changed","The connection was not encrypted"],accept:["A notice contained HTML with a program"],wrong:"The file on the server is right. What does the page load afterwards?"},{label:"When was it planted?",help:"Hours and minutes, on 17 November.",placeholder:"00:00",accept:["23:41","23:41:07"],wrong:"The field at of the notice, or the log."},{label:"From which address?",placeholder:"...",accept:["203.0.113.77"],wrong:"See ~/ferry/server/notices.log."},{label:"Was it Tyler?",options:["Yes, his name stands in the notice","The name was typed by the sender. It proves nothing","Yes, only the crew knows the page"],accept:["The name was typed by the sender. It proves nothing"],wrong:"Look at the column session in the log."},{label:"First cause",options:["The server believed the role in the request","The password of the crew was too short","The page had no lock symbol","The notices were too long"],accept:["The server believed the role in the request"],wrong:"Why could a stranger write a notice?"},{label:"Second cause",options:["The browser was too old","The source map was too large","The page put the text of the notice into the page as HTML","The price was calculated in the page"],accept:["The page put the text of the notice into the page as HTML"],wrong:"Why did a text become a program?"},{label:"What must happen next?",options:["Delete the logs, they contain addresses","Inform the bank and the 31 passengers, keep the logs as evidence","Ask Tyler to choose another name","Nothing, the hole is closed"],accept:["Inform the bank and the 31 passengers, keep the logs as evidence"],wrong:"The people who have paid do not know it yet."}],success:"Ticket closed. You have shown how a number changed on its way from the server to the eye, and you have closed every door that it went through. The bank could stop 27 of the 31 payments."},checks:[{id:"seen",title:"Open the ticket page. Which **account number** does a passenger see?",type:"answer_submitted",prompt:"Account",accept:["HARB-0091-3306"],see:{t:"The way of a number",id:"s-the-way-of-a-number"},near:[{k:"ans",v:"HARB-0042-7719",html:"That is the number of the ferry company. Look at the page again when it has loaded completely."}],hints:["Open <code>https://ferry.harbourline.lab/</code> and read the table.","Wait until the page has loaded completely. The number is the one that stands there at the end.","It says <strong>HARB-0091-3306</strong>."],learnHtml:"Begin with the complaint, not with the code. Look at the page with the eyes of a passenger, and write the number down exactly.",answer:{v:"HARB-0091-3306"},titleHtml:"Open the ticket page. Which <strong>account number</strong> does a passenger see?"},{id:"sent",title:"And which number does the **server** send?",detail:"View page source, or `curl`",type:"answer_submitted",prompt:"Account",accept:["HARB-0042-7719"],see:{t:"The way of a number",id:"s-the-way-of-a-number"},near:[{k:"ans",v:"HARB-0091-3306",html:"That is what the browser shows. Look at the text that arrives, with curl."}],hints:["In the menu with the three dots choose View page source. Or use curl.","<code>curl -s https://ferry.harbourline.lab/ | grep account</code>","The server sends <strong>HARB-0042-7719</strong>."],learnHtml:"Now the other end. Lily is right: the file is fine. So the change happens after the page has left the server.",answer:{v:"HARB-0042-7719"},titleHtml:"And which number does the <strong>server</strong> send?",detailHtml:"View page source, or <code>curl</code>"},{id:"trace",title:"Something in the browser changes it. The **Console** shows one failed request. For which picture?",type:"answer_submitted",prompt:"Path",accept:["/img/lift.png","lift.png","https://ferry.harbourline.lab/img/lift.png"],see:{t:"Traces of a program that does not belong here",id:"s-traces-of-a-program-that-does-not-belong-here"},near:[{k:"ans",v:"/img/ship.svg",html:"This picture is there. Look for the one with the status 404."}],hints:["Open DevTools and reload the page. Then look into the Console or into Network.","A picture answers with 404.","It is <strong>/img/lift.png</strong>."],learnHtml:"Somebody who works in the page leaves traces. A failed request that nobody can explain is one of the best.",answer:{v:"/img/lift.png"},titleHtml:"Something in the browser changes it. The <strong>Console</strong> shows one failed request. For which picture?"},{id:"notice",title:"The page asks `/api/notices` for data. Which **id** has the notice that brings this picture with it?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Traces of a program that does not belong here",id:"s-traces-of-a-program-that-does-not-belong-here"},near:[{k:"ans",v:"2",html:"That one is about bicycles. Look for the entry with <code>lift.png</code>."},{k:"ans",v:"4",html:"That one is about fog. Look for the entry with <code>lift.png</code>."}],hints:["Network, request <code>notices</code>, tab Response.","Search the answer for <code>lift.png</code>, and read the <code>id</code> of this entry. Do you see what stands behind <code>onerror</code>?","It is notice <strong>3</strong>."],learnHtml:"Nobody finds this name in <code>index.html</code>. So it must have come with data. The page loads two kinds: the ticket, and the notices.",answer:{v:"3"},titleHtml:"The page asks <code>/api/notices</code> for data. Which <strong>id</strong> has the notice that brings this picture with it?"},{id:"file",title:"A picture in a text should be harmless. Which **original file** puts the text into the page as HTML?",detail:"The source map helps",type:"answer_submitted",prompt:"File",accept:["banner.js","src/banner.js","https://ferry.harbourline.lab/src/banner.js"],see:{t:"The way of a number",id:"s-the-way-of-a-number"},near:[{k:"ans",v:"ferry.min.js",html:"That is the minified file. Which of the original files does this line come from?"},{k:"ans",v:"ticket.js",html:"This one uses <code>textContent</code>, as it should. Look into the other one."}],hints:["In Sources open the folder <code>src</code>. Or search in all files for <code>innerHTML</code>.","The file is about the notices of the harbour master.","It is <strong>banner.js</strong>."],learnHtml:"Data is only data, until somebody turns it into a page. The minified file hides the place badly, and the source map shows it at once.",answer:{v:"banner.js"},titleHtml:"A picture in a text should be harmless. Which <strong>original file</strong> puts the text into the page as HTML?",detailHtml:"The source map helps"},{id:"form",title:"How did a stranger find the form for notices? The original files mention its path in a comment. Which path?",type:"answer_submitted",prompt:"Path",accept:["/crew/notice.html","https://ferry.harbourline.lab/crew/notice.html"],see:{t:"A chain of small mistakes",id:"s-a-chain-of-small-mistakes"},near:[{k:"ans",v:"/api/notices",html:"That is the address that takes the notices. The comment names the page with the form."}],hints:["Read the comments in <code>src/main.js</code>.","The path begins with <code>/crew/</code>.","It is <strong>/crew/notice.html</strong>."],learnHtml:"&quot;No link, so that passengers do not find it&quot;, says the comment. It stands in a file that everybody can download.",answer:{v:"/crew/notice.html"},titleHtml:"How did a stranger find the form for notices? The original files mention its path in a comment. Which path?"},{id:"test",title:"Do what he did, but harmless: publish a notice with the word **test**. You are not signed in",type:"simulated_state",condition:"store(ferry, posts ~ est)",see:{t:"A chain of small mistakes",id:"s-a-chain-of-small-mistakes"},near:[{k:"if",cond:"sentLike(/POST \\S*\\/api\\/notices 422/)",html:"The server says that <code>text</code> is missing."},{k:"if",cond:"sentLike(/POST \\S*\\/api\\/notices 201/)",html:"Your notice was published, but the word <code>test</code> is not in it. It is needed so that others know what it is."},{k:"prog",name:"curl"}],hints:["Open the page from the last task and publish a short text with the word test.","Or with curl: a POST to <code>/api/notices</code> with <code>text</code>, <code>by</code> and <code>role</code>, as <code>crew.js</code> does it."],learnHtml:"Prove it, with something that does nobody any harm. You are not signed in anywhere. If your notice appears, everybody can write one.",answer:{cmds:[`curl -s https://ferry.harbourline.lab/api/notices -H 'Content-Type: application/json' -d '{"text":"This is a test","by":"Test","role":"crew"}'`]},titleHtml:"Do what he did, but harmless: publish a notice with the word <strong>test</strong>. You are not signed in"},{id:"log",title:"`~/ferry/server/notices.log` remembers. From which **address** came notice 3, without a session?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.77"],see:{t:"Names prove little",id:"s-names-prove-little"},near:[{k:"ans",v:"10.20.4.31",html:"That is Owen, signed in, in our own network. Look at the line with <code>id=3</code>."}],hints:["<code>cat ~/ferry/server/notices.log</code>","The line with <code>id=3</code> has no session. The address stands behind the time.","It came from <strong>203.0.113.77</strong>."],learnHtml:"The notice says Tyler. The log says something else: the server has written down the address and the session by itself. Look at the three lines before midnight. They tell the whole story.",answer:{v:"203.0.113.77"},titleHtml:"<code>~/ferry/server/notices.log</code> remembers. From which <strong>address</strong> came notice 3, without a session?"},{id:"rule",title:"Close the first hole: repair `mayWrite` in `~/ferry/server/rules.js`. Then try to publish once more. It must give **403**",detail:"`rules-test` checks the function",type:"simulated_state",condition:"rules(notice) && sinceLike(test, /POST \\S*\\/api\\/notices 403/)",see:{t:"In which order?",id:"s-in-which-order"},near:[{k:"if",cond:"rules(notice)",html:"The function is right. Now try to publish once more, so that you see the 403."},{k:"cmd",re:"^rules-test",fl:"",html:"Read the lines with FAIL. The field <code>notice.role</code> was written by the sender."},{k:"if",cond:"sinceLike(test, /POST \\S*\\/api\\/notices 500/)",html:"The rule crashes. When nobody is signed in, <code>who</code> is <code>null</code>: write <code>who?.role</code>."}],hints:["In <code>~/ferry/server/rules.js</code>: <code>who</code> comes from the server, <code>notice</code> from the sender. Without a session, <code>who</code> is <code>null</code>.","<code>return who?.role === &#39;crew&#39;;</code>, then <code>rules-test</code>.","Then publish once more, with the form or with curl."],learnHtml:"The first cause: the server asks the sender whether he is crew. It must ask its own session. Then prove it with the same request as before.",answer:{cmds:[`sed -i "s/return notice.role === 'crew';/return who?.role === 'crew';/" ~/ferry/server/rules.js`,"rules-test",`curl -s https://ferry.harbourline.lab/api/notices -H 'Content-Type: application/json' -d '{"text":"This is a test","by":"Test","role":"crew"}'`]},titleHtml:"Close the first hole: repair <code>mayWrite</code> in <code>~/ferry/server/rules.js</code>. Then try to publish once more. It must give <strong>403</strong>",detailHtml:"<code>rules-test</code> checks the function"},{id:"text",title:"Close the second hole: in `~/ferry/public/js/ferry.min.js`, notices must become text. Reload: the right account number is back",type:"simulated_state",condition:"probe.right == true && !has(/home/learner/ferry/public/js/ferry.min.js, /innerHTML/)",see:{t:"In which order?",id:"s-in-which-order"},near:[{k:"if",cond:"!has(/home/learner/ferry/public/js/ferry.min.js, /innerHTML/)",html:"The file is repaired. Reload the ticket page, and read the account number."}],hints:["One word in the minified file: <code>innerHTML</code> becomes <code>textContent</code>.","<code>sed -i &#39;s/innerHTML/textContent/&#39; ~/ferry/public/js/ferry.min.js</code>, then reload the ticket page."],learnHtml:"The second cause: text becomes a program. The bad notice is still in the data. If the right number comes back now, you have proved that this repair works alone.",answer:{cmds:["sed -i 's/innerHTML/textContent/' ~/ferry/public/js/ferry.min.js"]},titleHtml:"Close the second hole: in <code>~/ferry/public/js/ferry.min.js</code>, notices must become text. Reload: the right account number is back"},{id:"clean",title:"Take the bad notice out of `~/ferry/server/notices.json`. The others must stay, and the page must still show them",type:"simulated_state",condition:"!has(/home/learner/ferry/server/notices.json, /onerror/) && has(/home/learner/ferry/server/notices.json, /Bicycles/) && has(/home/learner/ferry/server/notices.json, /Fog/) && sinceLike(text, /^browser\\S* GET \\S*\\/api\\/notices 200/)",see:{t:"In which order?",id:"s-in-which-order"},near:[{k:"if",cond:"sinceLike(text, /\\/api\\/notices 500/)",html:"The file is not valid JSON any more. Is there a comma after each entry, but not after the last one?"},{k:"if",cond:"!has(/home/learner/ferry/server/notices.json, /onerror/)",html:"The entry is gone. Reload the ticket page: are the other notices still there?"}],hints:["Open <code>~/ferry/server/notices.json</code> in the editor.","Delete the complete line that contains <code>lift.png</code>. Save, and reload the ticket page."],learnHtml:"Now it is only an ugly text on the page. Take it out. In JSON, every entry but the last ends with a comma, so delete the whole line and nothing else.",answer:{cmds:["sed -i '/lift.png/d' ~/ferry/server/notices.json"]},titleHtml:"Take the bad notice out of <code>~/ferry/server/notices.json</code>. The others must stay, and the page must still show them"},{id:"csp",title:"Add the belt: a `Content-Security-Policy` with `default-src 'self'` in `~/ferry/server/headers.txt`",type:"simulated_state",condition:"rawLike(/=>\\n[\\s\\S]*\\ncontent-security-policy: ?(?![^\\n]*unsafe-inline)[^\\n]*(default|script)-src 'self'/i)",see:{t:"In which order?",id:"s-in-which-order"},near:[{k:"if",cond:"rawLike(/content-security-policy",html:"?[^\\n]*unsafe-inline/i): <code>&#39;unsafe-inline&#39;</code> allows exactly what you want to stop."},{k:"if",cond:"has(/home/learner/ferry/server/headers.txt, /Content-Security-Policy/i)",html:"The line is in the file. Load a page, so that the server sends it."}],hints:["One line in <code>~/ferry/server/headers.txt</code>.","<code>Content-Security-Policy: default-src &#39;self&#39;</code>, then load a page."],learnHtml:"If somebody makes the same mistake next year, the browser itself shall say no. Event attributes such as <code>onerror</code> do not run with this line.",answer:{cmds:[`echo "Content-Security-Policy: default-src 'self'" >> ~/ferry/server/headers.txt`,"curl -I https://ferry.harbourline.lab/"]},titleHtml:"Add the belt: a <code>Content-Security-Policy</code> with <code>default-src &#39;self&#39;</code> in <code>~/ferry/server/headers.txt</code>"},{id:"rep",title:"Fill in the **Incident Report**",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[{k:"if",cond:"app(report)",html:"Fill in every field, and press <strong>Submit report</strong>. Wrong fields get a hint."}],hints:["Open the app <strong>Incident Report</strong>. All values are in your answers or in the log.","When a field turns red, it tells you where to look again.","Thief: <code>HARB-0091-3306</code>, planted at <code>23:41</code> from <code>203.0.113.77</code>. Two causes: the server believed the role, and the page used the text as HTML."],learnHtml:"Mary has to call the bank, and 31 people wait for an answer. Write down what you know, and nothing that you only believe.",answer:{steps:["Thief: <code>HARB-0091-3306</code>, planted at <code>23:41</code> from <code>203.0.113.77</code>.","Two causes: the server believed the role, and the page used the text as HTML."]},titleHtml:"Fill in the <strong>Incident Report</strong>"}],flags:[],quiz:[{id:"q1",prompt:"The source is right, and the page is wrong. What do you conclude?",options:["The visitor has an old copy in the cache","DNS leads to a wrong server","The server sends every visitor another page","Something in the browser changes the page after it has arrived"],correct:3,explanation:"View source shows what came, Elements shows what is. If the two differ, a script is at work, or an extension of the browser.",promptHtml:"The source is right, and the page is wrong. What do you conclude?",optionsHtml:["The visitor has an old copy in the cache","DNS leads to a wrong server","The server sends every visitor another page","Something in the browser changes the page after it has arrived"],explHtml:"View source shows what came, Elements shows what is. If the two differ, a script is at work, or an extension of the browser."},{id:"q2",prompt:"Which single repair would have stopped this attack, even with the open form?",options:["Minifying the script once more","A longer address for the form","A lock symbol next to the account","`textContent` for the notices"],correct:3,explanation:"Then the passengers would have read a strange text, and nothing more. The open form would still be a hole, so both are repaired.",promptHtml:"Which single repair would have stopped this attack, even with the open form?",optionsHtml:["Minifying the script once more","A longer address for the form","A lock symbol next to the account","<code>textContent</code> for the notices"],explHtml:"Then the passengers would have read a strange text, and nothing more. The open form would still be a hole, so both are repaired."},{id:"q3",prompt:"Why did you repair the page before you deleted the bad notice?",options:["Because the log is deleted together with the notice","Because deleted notices come back after a reload of the page","The next notice would do the same","Because the file with the notices was locked by the server"],correct:2,explanation:"Deleting removes one symptom. As long as the cause is there, the thief needs one minute for a new one.",promptHtml:"Why did you repair the page before you deleted the bad notice?",optionsHtml:["Because the log is deleted together with the notice","Because deleted notices come back after a reload of the page","The next notice would do the same","Because the file with the notices was locked by the server"],explHtml:"Deleting removes one symptom. As long as the cause is there, the thief needs one minute for a new one."},{id:"q4",prompt:"The form was on a page without a link. What was that worth?",options:["Nothing, the server must ask who is there","Much, because nobody can guess a path in a folder","It would have been enough together with https","Enough, because search engines did not find it"],correct:0,explanation:"Addresses appear in scripts, maps, logs and histories. Hiding is not a check.",promptHtml:"The form was on a page without a link. What was that worth?",optionsHtml:["Nothing, the server must ask who is there","Much, because nobody can guess a path in a folder","It would have been enough together with https","Enough, because search engines did not find it"],explHtml:"Addresses appear in scripts, maps, logs and histories. Hiding is not a check."},{id:"q5",prompt:"What do you keep, although it is embarrassing for the company?",options:["Only the names of the passengers who have paid","The log and a copy of the bad notice","Nothing, to protect the passengers","Only the new version of the page"],correct:1,explanation:"They show what happened, when and from where. The bank, the insurance and perhaps the police will ask for them.",promptHtml:"What do you keep, although it is embarrassing for the company?",optionsHtml:["Only the names of the passengers who have paid","The log and a copy of the bad notice","Nothing, to protect the passengers","Only the new version of the page"],explHtml:"They show what happened, when and from where. The bank, the insurance and perhaps the police will ask for them."}],groups:[{title:"What do the passengers see?",checks:["seen","sent","trace","notice"]},{title:"How was it possible?",checks:["file","form","test","log"]},{title:"Close every door",checks:["rule","text","clean","csp","rep"]}],walk:`<ol>
<li>Read the number in the page.</li>
<li><code>curl -s https://ferry.harbourline.lab/ | grep account</code></li>
<li>DevTools, Console: the red line.</li>
<li>Network, <code>notices</code>, Response. Look for the name of the picture.</li>
<li>Sources, folder <code>src</code>: which file has <code>innerHTML</code>?</li>
<li>Read the comments in the same folder.</li>
<li>Open this path, write a text with the word test, and press Publish.</li>
<li><code>cat ~/ferry/server/notices.log</code></li>
<li><code>return who?.role === &#39;crew&#39;;</code>, then <code>rules-test</code>, then publish again.</li>
<li><code>sed -i &#39;s/innerHTML/textContent/&#39; ~/ferry/public/js/ferry.min.js</code>, then reload.</li>
<li>Delete the whole line with <code>&quot;id&quot;: 3</code> in the editor. Then reload the page.</li>
<li>Add the policy to <code>headers.txt</code>, and load a page.</li>
<li>Open Incident Report.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to trace something wrong on a page back to its origin</li>
<li>How several small mistakes together become a large one</li>
<li>In which order to close holes</li>
<li>What belongs into a report</li>
</ul>
<h2 id="s-the-way-of-a-number">The way of a number</h2>
<p>A number on the screen has come a long way. At each station it can be changed, and at each station you have a tool to look at it:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Station</th>
<th>How you look</th>
</tr>
</thead>
<tbody><tr>
<td>The file on the server</td>
<td>The folder of the site, <code>grep</code></td>
</tr>
<tr>
<td>What the server sends</td>
<td><code>curl</code>, View page source</td>
</tr>
<tr>
<td>The data that is loaded afterwards</td>
<td>Network, Response</td>
</tr>
<tr>
<td>The program in the page</td>
<td>Sources, search, breakpoints</td>
</tr>
<tr>
<td>The living page</td>
<td>Elements</td>
</tr>
</tbody></table></div>
<p>Work from <strong>both ends</strong>: what does the visitor see, and what does the server send? If they are different, the change happens in between. Then go through the stations until you have the first one at which it is wrong.</p>
<h2 id="s-traces-of-a-program-that-does-not-belong-here">Traces of a program that does not belong here</h2>
<ul>
<li>A request that nobody can explain, or that <strong>fails</strong>. Attackers often use a picture that does not exist, because its error handler starts their program.</li>
<li>Data with a <code>&lt;</code> in it, where only text belongs.</li>
<li>Texts that are packed: <code>atob(&#39;...&#39;)</code> unpacks Base64. In the console you can run exactly this part and see what comes out: <code>atob(&#39;SGVsbG8=&#39;)</code>. Run only the unpacking, not the whole program.</li>
<li>Handlers in attributes: <code>onerror</code>, <code>onload</code>, <code>onclick</code>.</li>
</ul>
<h2 id="s-a-chain-of-small-mistakes">A chain of small mistakes</h2>
<p>Each of them looks harmless alone:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mistake</th>
<th>&quot;It is not so bad, because...&quot;</th>
</tr>
</thead>
<tbody><tr>
<td>The source map is public, with comments</td>
<td>&quot;nobody reads it&quot;</td>
</tr>
<tr>
<td>The form has no link, but also no check</td>
<td>&quot;nobody knows the address&quot;</td>
</tr>
<tr>
<td>The server believes the role in the request</td>
<td>&quot;only our form sends it&quot;</td>
</tr>
<tr>
<td>The page writes the notice with <code>innerHTML</code></td>
<td>&quot;only the crew writes notices&quot;</td>
</tr>
<tr>
<td>No Content Security Policy</td>
<td>&quot;there are no foreign scripts&quot;</td>
</tr>
</tbody></table></div>
<p>Each excuse leans on another station. When the first one falls, all of them fall. The good news: <strong>every single repair breaks the chain.</strong> That is why you repair all of them, and do not stop after the first.</p>
<h2 id="s-in-which-order">In which order?</h2>
<ol>
<li><strong>Save the evidence.</strong> Copy the bad entry and the log before you change anything. In this lab <code>~/ferry</code> is already a copy.</li>
<li><strong>Stop the damage.</strong> The visitors must see the right number.</li>
<li><strong>Close the cause.</strong> First who may write, then how it is shown.</li>
<li><strong>Clean up</strong> the data.</li>
<li><strong>Add the second belt</strong>, and take down what helps attackers.</li>
<li><strong>Test</strong> with the old attack, in a harmless form.</li>
<li><strong>Tell the people</strong> who are affected, and write it down.</li>
</ol>
<p>In a real case, steps 2 and 3 are often done at the same time by different people. Never begin with step 4: without the cause, the data is dirty again a minute later, and your evidence is gone.</p>
<h2 id="s-names-prove-little">Names prove little</h2>
<p>In the notice stands &quot;by Tyler&quot;. This text was typed into a field. Everybody can type it. What the <strong>server</strong> has written down by itself is worth more: the time, the address, the session. In the log, the line of notice 3 has no session at all. The others have one.</p>
<p>And an address is a connection, not a person. &quot;The request came from 203.0.113.77&quot; is a fact. &quot;The thief lives there&quot; is not.</p>
<h2 id="s-the-report">The report</h2>
<p>Write it so that somebody who was not there understands it in two minutes: what happened, since when, who is affected, how it was possible, what has been done, what still has to be done. Facts and guesses are kept apart. No blame: the report is about the mistake, not about Lily.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cross Site Scripting Prevention Cheat Sheet</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3: Incident Response Recommendations</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP" target="_blank" rel="noopener noreferrer">MDN: Content Security Policy</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/862.html" target="_blank" rel="noopener noreferrer">CWE-862: Missing authorization</a></li>
</ul>
`,module:"16-html-js"}]};export{o as default};
