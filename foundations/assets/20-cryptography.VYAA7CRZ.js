import"./chunk.JYSITELL.js";var o={id:"20-cryptography",number:20,title:"Cryptography",tagline:"Keep a secret, prove who said it, and notice when somebody changed it.",skills:["Encodings","Hashes","Password storage","HMAC","AES and its modes","RSA","Key exchange","Curves","Signatures","Certificates","TLS","Disk encryption","openssl","gpg"],summary:"Cryptography is the part of security that attackers have to go around, because it is too strong to go through. You take it apart with small numbers and pictures, do the same with the real commands, and learn the mistakes that make strong tools useless.",qc:[19,18,18,14,9,9,5],rabbits:[{id:"alice-bob",title:"Alice, Bob and the others",story:"In 1978, the inventors of RSA called the two sides Alice and Bob, because A and B sounded dull. The cast has grown since then. Eve listens, Mallory changes messages, Trent is trusted, and Peggy proves things to Victor.",clue:"Say hello to the most famous couple of cryptography, both in one line.",when:"tried(/\\balice\\b.*\\bbob\\b/i)",link:["The whole cast","https://en.wikipedia.org/wiki/Alice_and_Bob"],clueHtml:"Say hello to the most famous couple of cryptography, both in one line."}],labs:[{schema_version:1,id:"01-encoding",title:"Encoding is not encryption",summary:"Recognise Base64, hex and other encodings, undo them in seconds, and tell them apart from real protection.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["encoding","base64","hex","utf-8","jwt"],objectives:["Explain the difference between encoding and encryption","Recognise the common encodings by their looks","Decode them in the terminal and with a chain of operations","Find secrets that are only encoded"],standards:{mitre_attack:["T1027","T1132.001","T1140"],cwe:["CWE-261","CWE-312"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/encoding",apps:["terminal","galley","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From Paige",body:"The old booking system left a folder full of strange texts. The supplier says that all of it is encrypted. I have my doubts. Can you look?",icon:"galley"},crypto:{make:[{file:"/home/learner/encoding/note.b64",content:`{{b64 The spare key hangs behind the tide table in the harbour office.}}
`,age:400},{file:"/home/learner/encoding/label.hex",content:`{{hex Crane 7: brake inspection due on 3 December}}
`,age:300},{bin:"/home/learner/encoding/upload.dat",hex:"89504e470d0a1a0a0000000d4948445200000002000000020802000000fdd49a730000001649444154789c6310d18b11d18b61386b6770d6ce0000164b03b3cf2c228f0000000049454e44ae426082",age:90},{file:"/home/learner/encoding/request.txt",content:`GET /cranes/status HTTP/1.1
Host: booking.harbourline.lab
Authorization: Basic {{b64 ops:Gangway-Monday}}
Accept: */*
`,age:20},{file:"/home/learner/encoding/berth.txt",content:`{{b32 Berth 12 opens at 0600}}
`,age:60},{file:"/home/learner/encoding/form.txt",content:`name=Zo%C3%AB+Linfield&berth=12&remark=50%25+paid%2C+rest+on+arrival
`,age:15},{file:"/home/learner/encoding/session.txt",content:`{{jwt harbour-signing-key {"user":"zoe","role":"planner","berth":12} }}
`,age:2},{file:"/home/learner/encoding/parcel.txt",content:`NDM3NjcyNjUyMDYxNzY2MTcyMmMyMDMyMzEzYTM0MzUyYzIwNmY2NTc2NjE3NDIwNjU2MjYzNzI=
`,age:9},{bin:"/home/learner/encoding/photo.jpg",rand:3e3,age:33},{file:"/home/learner/encoding/protected/a.txt",content:`{{b64 Invoice 2291 for Tidewater Tools is paid. Thank you for the quick answer.}}
`,age:200},{enc:"@sec",text:"The price for Tidewater is 18,400. Do not tell them before Friday.",key:"7d3a90c1b2e4f60718293a4b5c6d7e8f",iv:"00112233445566778899aabbccddeeff",cipher:"aes-128-cbc"},{file:"/home/learner/encoding/protected/b.txt",content:`{{b64f @sec}}
`,age:200},{file:"/home/learner/encoding/protected/c.txt",content:`{{hex The meeting with the insurance company moves to Thursday, 10:30.}}
`,age:200}]}},checks:[{id:"make",title:"Turn the word `Harbourline` into Base64. Save the result in `hello.b64`",type:"simulated_state",condition:"has(/home/learner/encoding/hello.b64, /SGFyYm91cmxpbm[UV]/)",see:{t:"Base64",id:"s-base64"},near:[{k:"cmd",re:"^echo (-n )?Harbourline *\\| *base64 *$",fl:"",html:"That is the right text. Now save it, with <code>&gt; hello.b64</code> at the end."},{k:"cmd",re:"base64 -d",fl:"",html:"<code>-d</code> decodes. To encode, leave it out."},{k:"if",cond:"exists(/home/learner/encoding/hello.b64)",html:"The file is there, but it holds something else. Is the word spelled <code>Harbourline</code>, with a capital H?"},{k:"prog",name:"base64"}],hints:["The command has the same name as the encoding.","Send the word through a pipe: <code>echo -n Harbourline | base64</code>.","Add the arrow for the file: <code>echo -n Harbourline | base64 &gt; hello.b64</code>."],learnHtml:"<strong>Base64</strong> writes any data with 64 harmless characters. You make some yourself first, so that you see how little magic there is. No password was asked for, and none is needed to undo it.",answer:{cmds:["echo -n Harbourline | base64 > hello.b64"]},titleHtml:"Turn the word <code>Harbourline</code> into Base64. Save the result in <code>hello.b64</code>"},{id:"note",title:"Decode `note.b64`. Behind what does the spare key hang?",type:"answer_submitted",prompt:"Behind the...",accept:["tide table","the tide table"],see:{t:"Base64",id:"s-base64"},near:[{k:"ans",v:"harbour office",html:"That is the room. Behind what in the harbour office?"}],hints:["The same command undoes it, with one option.","The option is <code>-d</code>, for decode.","<code>base64 -d note.b64</code> says that the key hangs behind the <strong>tide table</strong>."],learnHtml:"The first file that the supplier calls encrypted. Letters, digits and <code>==</code> at the end: you know this look now. Whoever has the file has the secret.",answer:{v:"tide table"},titleHtml:"Decode <code>note.b64</code>. Behind what does the spare key hang?"},{id:"newline",title:"The word `ship` has four letters. How many bytes does `echo ship` print?",type:"answer_submitted",prompt:"Number of bytes",accept:["5"],see:{t:"Bytes and text",id:"s-bytes-and-text"},near:[{k:"ans",v:"4",html:"That would be right for <code>echo -n ship</code>. The normal <code>echo</code> adds something at the end."}],hints:["<code>wc -c</code> counts bytes.","<code>echo ship | wc -c</code>. Then compare with <code>echo -n ship | wc -c</code>.","It prints <strong>5</strong> bytes: four letters, and the new line at the end."],learnHtml:"A byte that you do not see. It does no harm on the screen, but later in this module it will change hashes, passwords and keys. Many people have lost an hour because of it.",answer:{v:"5"},titleHtml:"The word <code>ship</code> has four letters. How many bytes does <code>echo ship</code> print?"},{id:"utf",title:"How many bytes does the name `Zoë` take?",type:"answer_submitted",prompt:"Number of bytes",accept:["4"],see:{t:"Bytes and text",id:"s-bytes-and-text"},near:[{k:"ans",v:"3",html:"Three letters, but one of them is not in the old ASCII table. Count with <code>printf &#39;Zoë&#39; | wc -c</code>."},{k:"ans",v:"5",html:"<code>echo</code> adds a new line. Try <code>printf</code>."}],hints:["Use <code>printf</code> this time, because it adds nothing.","<code>printf &#39;Zoë&#39; | wc -c</code>, or look at the bytes: <code>printf &#39;Zoë&#39; | xxd</code>.","<code>Z</code> and <code>o</code> take one byte each, <code>ë</code> takes two. Together <strong>4</strong>."],learnHtml:"Text is stored in <strong>UTF-8</strong>. English letters take one byte. Letters with dots or accents take two, and emoji four. So the number of letters and the number of bytes are not the same.",answer:{v:"4"},titleHtml:"How many bytes does the name <code>Zoë</code> take?"},{id:"hex",title:"Decode `label.hex`. Which part of crane 7 is due for inspection?",type:"answer_submitted",prompt:"Part",accept:["brake","brakes","the brake"],see:{t:"Hex",id:"s-hex"},near:[{k:"cmd",re:"^xxd label\\.hex",fl:"",html:"That shows the hex digits in hex. Go backwards, with <code>xxd -r -p label.hex</code>."},{k:"ans",v:"crane 7",html:"And which part of it?"}],hints:["<code>xxd</code> shows a file in hex. With <code>-r</code> it goes the other way.","The file has only digits and no addresses, so <code>-p</code> for &quot;plain&quot; is needed too.","<code>xxd -r -p label.hex</code> says that the <strong>brake</strong> of crane 7 is due."],learnHtml:"<strong>Hex</strong> is the other everyday encoding: two digits for every byte, only 0 to 9 and a to f. <code>xxd</code> makes it, and undoes it.",answer:{v:"brake"},titleHtml:"Decode <code>label.hex</code>. Which part of crane 7 is due for inspection?"},{id:"magic",title:"`upload.dat` has a name that says nothing. Look at its first bytes. What kind of file is it?",type:"answer_submitted",prompt:"Kind of file",accept:["png","/^(a )?png( (image|picture|file))?$/"],see:{t:"Magic numbers",id:"s-magic-numbers"},near:[{k:"ans",v:"jpg",html:"The first bytes of a JPEG are ff d8 ff. Look again at the letters at the right."},{k:"ans",v:"data",html:"That is what the name says. Look at the first bytes with <code>xxd</code>."}],hints:["Look at the first line of <code>xxd upload.dat</code>. The column at the right shows letters.","<code>xxd upload.dat | head -1</code>, or let <code>file upload.dat</code> do the work.","The bytes 89 50 4e 47 mean <strong>PNG</strong>, a picture."],learnHtml:"A name proves nothing. The first bytes of a file say what it is, and they are called the <strong>magic number</strong>. This is how you find a program that somebody renamed to holiday.jpg.",answer:{v:"png"},titleHtml:"<code>upload.dat</code> has a name that says nothing. Look at its first bytes. What kind of file is it?"},{id:"basic",title:"`request.txt` is a request to a website, copied from the network. What is the password of ops?",type:"answer_submitted",prompt:"Password",accept:["Gangway-Monday"],see:{t:"Codes you meet on the web",id:"s-codes-you-meet-on-the-web"},near:[{k:"ans",v:"ops:gangway-monday",html:"That is the name and the password. Only the part after the colon."},{k:"ans",v:"ops",html:"That is the name. The password comes after the colon."}],hints:["Show the file: <code>cat request.txt</code>. The interesting part comes after <code>Basic</code>.","Copy the text after <code>Basic</code> and decode it: <code>echo TEXT | base64 -d</code>.","You get <code>ops:Gangway-Monday</code>. The password is <strong>Gangway-Monday</strong>."],learnHtml:"<strong>Basic authentication</strong> sends the password with every request. It looks scrambled, but it is Base64. That is why a website must use HTTPS: the protection is in the connection, not in this header.",answer:{v:"Gangway-Monday"},titleHtml:"<code>request.txt</code> is a request to a website, copied from the network. What is the password of ops?"},{id:"b32",title:"`berth.txt` has only capitals and digits. Decode it. At what time does the berth open?",type:"answer_submitted",prompt:"Time",accept:["0600","06:00","6:00","6"],see:{t:"Codes you meet on the web",id:"s-codes-you-meet-on-the-web"},near:[{k:"cmd",re:"base64 -d berth",fl:"",html:"All characters of Base32 are also allowed in Base64, so there is no error, only nonsense. Try <code>base32</code>."},{k:"ans",v:"12",html:"That is the number of the berth. At what time does it open?"}],hints:["There is a command for it, and its name is no surprise.","<code>base32 -d berth.txt</code>","The berth opens at <strong>0600</strong>."],learnHtml:"<strong>Base32</strong> has only capitals and the digits 2 to 7. No 0, no 1, no 8, because they look like O, I and B. It is good for reading aloud. Authenticator apps use it for their secret.",answer:{v:"0600"},titleHtml:"<code>berth.txt</code> has only capitals and digits. Decode it. At what time does the berth open?"},{id:"jwt",title:"`session.txt` is a login token with three parts. Which role does it give to zoe?",type:"answer_submitted",prompt:"Role",accept:["planner"],see:{t:"Codes you meet on the web",id:"s-codes-you-meet-on-the-web"},near:[{k:"ans",v:"hs256",html:"That is the kind of signature, from the first part. Decode the second part."},{k:"ans",v:"zoe",html:"That is the user. Which role does she have?"},{k:"cmd",re:"^base64 -d session",fl:"",html:"The dots are not Base64. Cut out the second part first: <code>cut -d. -f2 session.txt</code>."}],hints:["The parts are separated by dots. The content is the second one.","<code>cut -d. -f2 session.txt</code> cuts it out. Send it to <code>base64 -d</code>.","<code>cut -d. -f2 session.txt | base64 -d</code> shows <code>&quot;role&quot;:&quot;planner&quot;</code>. The role is <strong>planner</strong>."],learnHtml:"A <strong>JWT</strong> says who you are. The website gives it to you after the login. Its content is only encoded, so never put a secret into one. The third part is a signature: you can read the token, but not change it without being noticed.",answer:{v:"planner"},titleHtml:"<code>session.txt</code> is a login token with three parts. Which role does it give to zoe?"},{id:"url",title:"Open `form.txt` in the **Galley** and decode it. How much has Zoë paid?",type:"answer_submitted",prompt:"Part that is paid",accept:["50%","50 %","50","50 percent","half"],see:{t:"The Galley",id:"s-the-galley"},near:[{k:"ans",v:"12",html:"That is the berth. Look at the remark."},{k:"ans",v:"25%",html:"<code>%25</code> is a percent sign in this encoding. The number stands before it."}],hints:["Open the Galley with the orange icon. Choose <code>encoding/form.txt</code> under &quot;Open a file...&quot;.","On the left, in the group Encodings, click <strong>URL Decode</strong>.","The remark is &quot;50% paid, rest on arrival&quot;, so she has paid <strong>50%</strong>. <code>%25</code> is the percent sign itself."],learnHtml:"<strong>URL encoding</strong> makes special characters safe for web addresses. The <strong>Galley</strong> does this kind of work with a click. Learn it now, because you need it for the next task.",answer:{v:"50%"},titleHtml:"Open <code>form.txt</code> in the <strong>Galley</strong> and decode it. How much has Zoë paid?"},{id:"layers",title:"Somebody packed `parcel.txt` three times. Build a recipe in the Galley that opens it completely",type:"simulated_state",condition:"galley.n >= 3 && galley.out ~ /pier nine/i",see:{t:"The Galley",id:"s-the-galley"},near:[{k:"if",cond:"galley.n == 1 && galley.ops == From Base64",html:"One layer is gone. What has only 0 to 9 and a to f?"},{k:"if",cond:"galley.ops == From Base64,From Hex",html:"These look like words, but the letters are wrong. Try ROT13, in the group &quot;Old ciphers&quot;."},{k:"if",cond:"galley.out == ",html:"The recipe has stopped. Read the red line, and check the order of the steps."}],hints:["Clear the recipe and open <code>encoding/parcel.txt</code>. What does the outer layer look like? Read the table &quot;How to recognise them&quot;.","After <strong>From Base64</strong> you see only 0 to 9 and a to f. After that you see words, but with wrong letters. An old trick from the forums moves each letter 13 places.","The recipe is <strong>From Base64</strong>, <strong>From Hex</strong>, <strong>ROT13</strong>."],learnHtml:"Attackers like to pack a text several times, so that a search does not find it. Every layer is still only an encoding. Work from the outside to the inside: look, recognise, undo, look again.",answer:{steps:["The recipe is <strong>From Base64</strong>, <strong>From Hex</strong>, <strong>ROT13</strong>."]},titleHtml:"Somebody packed <code>parcel.txt</code> three times. Build a recipe in the Galley that opens it completely"},{id:"grow",title:"How many characters do 3000 bytes need in Base64? Try it with `photo.jpg`, without line breaks",type:"answer_submitted",prompt:"Number of characters",accept:["4000","4,000"],see:{t:"Base64",id:"s-base64"},near:[{k:"ans",v:"4053",html:"You counted the line breaks too. <code>-w0</code> leaves them out."},{k:"ans",v:"6000",html:"That is hex, two characters for each byte. Base64 is shorter."}],hints:["<code>base64 -w0</code> leaves out the line breaks. Count the characters.","<code>base64 -w0 photo.jpg | wc -c</code>","3000 / 3 × 4 = <strong>4000</strong>."],learnHtml:"Encodings cost space. Three bytes become four characters. That is one reason why an email with a big attachment is larger than the file. It also helps you to recognise it: the length is a multiple of 4.",answer:{v:"4000"},titleHtml:"How many characters do 3000 bytes need in Base64? Try it with <code>photo.jpg</code>, without line breaks"},{id:"real",title:"There are three texts in `protected`. Only one is really encrypted. Which one?",type:"answer_submitted",prompt:"File",accept:["b.txt","b","protected/b.txt"],see:{t:"How to recognise them",id:"s-how-to-recognise-them"},near:[{k:"ans",v:"c.txt",html:"This one is only hex: <code>xxd -r -p protected/c.txt</code>."},{k:"ans",v:"a.txt",html:"This one is only Base64: <code>base64 -d protected/a.txt</code>."}],hints:["Decode all three. Two of them give English sentences.","<code>base64 -d protected/a.txt</code>, <code>base64 -d protected/b.txt</code>, <code>xxd -r -p protected/c.txt</code>.","<code>a.txt</code> and <code>c.txt</code> are readable. <strong>b.txt</strong> gives random bytes, so it is the one that is really encrypted."],learnHtml:"Now tell Paige the truth. All three look alike at first sight. If you can open a text without a key, it was not encrypted. If you decode it and get only noise, there may be real encryption underneath.",answer:{v:"b.txt"},titleHtml:"There are three texts in <code>protected</code>. Only one is really encrypted. Which one?"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between encoding and encryption?",options:["Encoding is for pictures and encryption is for text","Everybody can undo an encoding. Encryption needs a key","Encryption makes the data smaller, encoding makes it longer","Encoding is the older word for encryption, both hide data"],correct:1,explanation:"An encoding changes how data is written, so that it survives a trip. It hides nothing.",promptHtml:"What is the difference between encoding and encryption?",optionsHtml:["Encoding is for pictures and encryption is for text","Everybody can undo an encoding. Encryption needs a key","Encryption makes the data smaller, encoding makes it longer","Encoding is the older word for encryption, both hide data"],explHtml:"An encoding changes how data is written, so that it survives a trip. It hides nothing."},{id:"q2",prompt:"You see `Q3JhbmUgNw==`. What is it, most likely?",options:["AES","A hash","Hex","Base64"],correct:3,explanation:"Capitals, small letters and digits, and the equals signs at the end. Hex would only have 0 to 9 and a to f.",promptHtml:"You see <code>Q3JhbmUgNw==</code>. What is it, most likely?",optionsHtml:["AES","A hash","Hex","Base64"],explHtml:"Capitals, small letters and digits, and the equals signs at the end. Hex would only have 0 to 9 and a to f."},{id:"q3",prompt:"A colleague stores passwords in Base64, `so that nobody can read them`. What do you say?",options:["Fine, if you encode them twice in a row","This is the same as storing plain text","That is fine as long as the file is hidden","Better take Base32, it has fewer characters"],correct:1,explanation:"One command turns them back. Passwords belong into a slow password hash, see lab 5.",promptHtml:"A colleague stores passwords in Base64, <code>so that nobody can read them</code>. What do you say?",optionsHtml:["Fine, if you encode them twice in a row","This is the same as storing plain text","That is fine as long as the file is hidden","Better take Base32, it has fewer characters"],explHtml:"One command turns them back. Passwords belong into a slow password hash, see lab 5."},{id:"q4",prompt:"What do the bytes `89 50 4e 47` at the start of a file tell you?",options:["That it is a PNG, whatever its name is","That the first part of it is damaged","That it was written in Base64","That it was encrypted with a password"],correct:0,explanation:"Many kinds of files start with fixed bytes, the magic number. `file` knows thousands of them.",promptHtml:"What do the bytes <code>89 50 4e 47</code> at the start of a file tell you?",optionsHtml:["That it is a PNG, whatever its name is","That the first part of it is damaged","That it was written in Base64","That it was encrypted with a password"],explHtml:"Many kinds of files start with fixed bytes, the magic number. <code>file</code> knows thousands of them."},{id:"q5",prompt:"Who can read the middle part of a JWT, a login token?",options:["Nobody","Only who knows the signing key","Everybody who has the token","Only the server"],correct:2,explanation:"It is only Base64. The third part, the signature, stops people from changing it, not from reading it.",promptHtml:"Who can read the middle part of a JWT, a login token?",optionsHtml:["Nobody","Only who knows the signing key","Everybody who has the token","Only the server"],explHtml:"It is only Base64. The third part, the signature, stops people from changing it, not from reading it."}],groups:[{title:"Base64, there and back",checks:["make","note"]},{title:"Bytes and text",checks:["newline","utf","hex","magic"]},{title:"Codes on the web",checks:["basic","b32","jwt","url"]},{title:"Layers, and a real one",checks:["layers","grow","real"]}],walk:`<ol>
<li><code>echo -n Harbourline | base64 &gt; hello.b64</code></li>
<li><code>base64 -d note.b64</code>: behind the tide table</li>
<li><code>echo ship | wc -c</code>: 5, with the new line</li>
<li><code>printf &#39;Zoë&#39; | wc -c</code>: 4</li>
<li><code>xxd -r -p label.hex</code>: the brake</li>
<li><code>xxd upload.dat | head -1</code> or <code>file upload.dat</code>: PNG</li>
<li><code>echo b3BzOkdhbmd3YXktTW9uZGF5 | base64 -d</code>: Gangway-Monday</li>
<li><code>base32 -d berth.txt</code>: 0600</li>
<li><code>cut -d. -f2 session.txt | base64 -d</code>: planner</li>
<li>Galley, form.txt, URL Decode: 50%</li>
<li>Galley, parcel.txt: From Base64, From Hex, ROT13</li>
<li><code>base64 -w0 photo.jpg | wc -c</code>: 4000</li>
<li><code>base64 -d protected/b.txt</code> gives only noise, so b.txt is the encrypted one</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why an encoding protects nothing</li>
<li>How bytes become text, and why one letter can be two bytes</li>
<li>How to recognise and undo Base64, hex, Base32 and URL encoding</li>
<li>How to open texts that were packed several times</li>
</ul>
<h2 id="s-three-words-that-people-mix-up">Three words that people mix up</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>What it is for</th>
<th>Can it be undone?</th>
<th>Needs a key?</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Encoding</strong></td>
<td>Write data in another form, so that it survives a trip</td>
<td>Yes, by everybody</td>
<td>No</td>
</tr>
<tr>
<td><strong>Encryption</strong></td>
<td>Keep data secret</td>
<td>Yes, with the key</td>
<td>Yes</td>
</tr>
<tr>
<td><strong>Hashing</strong></td>
<td>Make a fingerprint of data</td>
<td>No</td>
<td>No</td>
</tr>
</tbody></table></div>
<p>This lab is about the first one. Encodings look mysterious, and that is the danger. Again and again, somebody finds a password in a file that was &quot;encrypted&quot; with Base64.</p>
<p>Why do encodings exist? Many old systems were made for plain text only. An email server of the 1980s would have damaged a picture. So people wrote the picture with letters and digits that every system knows.</p>
<h2 id="s-bytes-and-text">Bytes and text</h2>
<p>A computer stores bytes, numbers from 0 to 255. Text is only an agreement about which number means which letter.</p>
<ul>
<li><strong>ASCII</strong> has 128 characters: A to Z, a to z, digits, signs, and some control codes such as the new line.</li>
<li><strong>UTF-8</strong> has every letter in the world, and emoji. The ASCII characters still take one byte. All others take two to four.</li>
</ul>
<div class="md-t"><table>
<thead>
<tr>
<th>Text</th>
<th>Bytes in hex</th>
<th>Number of bytes</th>
</tr>
</thead>
<tbody><tr>
<td><code>Z</code></td>
<td>5a</td>
<td>1</td>
</tr>
<tr>
<td><code>ë</code></td>
<td>c3 ab</td>
<td>2</td>
</tr>
<tr>
<td><code>€</code></td>
<td>e2 82 ac</td>
<td>3</td>
</tr>
</tbody></table></div>
<p><code>wc -c</code> counts bytes. Look out for the new line: <code>echo</code> adds one at the end, which is one more byte (0a). <code>echo -n</code> and <code>printf</code> do not. In this module that byte matters often, because one more byte gives a completely different result.</p>
<pre><code>echo A | xxd
echo -n A | xxd
</code></pre>
<h2 id="s-base64">Base64</h2>
<p><strong>Base64</strong> writes every 3 bytes as 4 characters. It uses 64 of them: <code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>+</code> and <code>/</code>. If the data does not end at a multiple of 3, one or two <code>=</code> fill the gap.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>base64 file</code></td>
<td>Encode, 76 characters per line</td>
</tr>
<tr>
<td><code>base64 -w0 file</code></td>
<td>Encode without line breaks</td>
</tr>
<tr>
<td><code>base64 -d file</code></td>
<td>Decode</td>
</tr>
<tr>
<td><code>echo -n text | base64</code></td>
<td>Encode a word</td>
</tr>
</tbody></table></div>
<p>The result is one third longer than the original: 3 become 4.</p>
<p>There is a second alphabet for web addresses, <strong>base64url</strong>. It uses <code>-</code> and <code>_</code> in place of <code>+</code> and <code>/</code>, and usually has no <code>=</code> at the end.</p>
<h2 id="s-hex">Hex</h2>
<p><strong>Hex</strong> writes every byte as two digits from 0 to 9 and a to f. The result is twice as long. You see it for hashes, keys and memory addresses.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>xxd file</code></td>
<td>Shows a file in hex, with the text at the right</td>
</tr>
<tr>
<td><code>xxd -p file</code></td>
<td>Only the hex digits</td>
</tr>
<tr>
<td><code>xxd -r -p file</code></td>
<td>Turns hex digits back into bytes</td>
</tr>
</tbody></table></div>
<h2 id="s-magic-numbers">Magic numbers</h2>
<p>Many kinds of files start with fixed bytes. Programs look at these and not at the name. Attackers rename files, but they rarely change the first bytes, because then the file would not work.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>First bytes</th>
<th>Text</th>
<th>Kind of file</th>
</tr>
</thead>
<tbody><tr>
<td><code>89 50 4e 47</code></td>
<td>.PNG</td>
<td>PNG picture</td>
</tr>
<tr>
<td><code>ff d8 ff</code></td>
<td>...</td>
<td>JPEG picture</td>
</tr>
<tr>
<td><code>25 50 44 46</code></td>
<td>%PDF</td>
<td>PDF document</td>
</tr>
<tr>
<td><code>50 4b 03 04</code></td>
<td>PK..</td>
<td>ZIP, and also DOCX and XLSX</td>
</tr>
<tr>
<td><code>7f 45 4c 46</code></td>
<td>.ELF</td>
<td>Linux program</td>
</tr>
<tr>
<td><code>4d 5a</code></td>
<td>MZ</td>
<td>Windows program</td>
</tr>
</tbody></table></div>
<p><code>file name</code> looks them up for you.</p>
<h2 id="s-codes-you-meet-on-the-web">Codes you meet on the web</h2>
<p><strong>Basic authentication.</strong> A browser can send the name and password in a header: <code>Authorization: Basic b3BzOnNlY3JldA==</code>. That is only <code>name:password</code> in Base64. Without HTTPS, everybody on the way can read it.</p>
<p><strong>URL encoding.</strong> A web address may not contain spaces or special characters. They are written as <code>%</code> and the byte in hex: <code>%20</code> is a space, <code>%25</code> is the percent sign itself, <code>%C3%AB</code> is ë. In forms, <code>+</code> means a space too.</p>
<p><strong>JWT.</strong> A JSON Web Token is a login token with three parts, with dots between them: header, content and signature. The first two are base64url. Everybody can read them. The signature at the end makes sure that nobody can change them.</p>
<pre><code>cut -d. -f2 token.txt | base64 -d
</code></pre>
<p>This decodes the middle part. The missing <code>=</code> at the end makes <code>base64</code> complain, but the text is there.</p>
<p><strong>Base32</strong> has only <code>A-Z</code> and <code>2-7</code>. It is made for people who type or read aloud. The secret codes for authenticator apps are Base32. <code>base32 -d</code> decodes it.</p>
<h2 id="s-how-to-recognise-them">How to recognise them</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Only 0-9 and a-f, an even number of digits</td>
<td>Hex</td>
</tr>
<tr>
<td>Exactly 32, 40, 64 or 128 hex digits</td>
<td>A hash, which cannot be decoded</td>
</tr>
<tr>
<td>Large and small letters, digits, <code>+</code>, <code>/</code>, <code>=</code> at the end</td>
<td>Base64</td>
</tr>
<tr>
<td>Large and small letters with <code>-</code> and <code>_</code></td>
<td>base64url</td>
</tr>
<tr>
<td>Only capitals and 2-7, <code>=</code> at the end</td>
<td>Base32</td>
</tr>
<tr>
<td>Many <code>%</code> signs</td>
<td>URL encoding</td>
</tr>
<tr>
<td><code>eyJ</code> at the start</td>
<td>Base64 of <code>{&quot;</code>, so JSON, often a JWT</td>
</tr>
</tbody></table></div>
<p>And how do you recognise encryption? Encrypted data is often written as Base64 as well. You decode it, and get no sense, only random bytes.</p>
<h2 id="s-the-galley">The Galley</h2>
<p>The <strong>Galley</strong> runs a chain of operations. You put the input at the top right, choose operations at the left, and see the result at once. The steps in the middle, the recipe, run from top to bottom. It is built like the kitchens that analysts use in real life, so you will find your way there too.</p>
<p>When something was packed several times, undo one layer, look at the result, recognise the next one, and go on.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc4648" target="_blank" rel="noopener noreferrer">RFC 4648, the Base16, Base32 and Base64 encodings</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc3629" target="_blank" rel="noopener noreferrer">RFC 3629, UTF-8</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7519" target="_blank" rel="noopener noreferrer">RFC 7519, JSON Web Token</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"arecibo",title:"1679 bits for the stars",story:"In 1974, a radio telescope sent 1679 bits towards a group of stars. 1679 is 23 times 73, both prime numbers, so there are only two ways to arrange the dots in a rectangle. One shows a human, our numbers and DNA. The other is noise.",clue:"Ask the shell for 23 times 73.",when:"tried(/23 *\\* *73|73 *\\* *23/)",link:["The Arecibo message","https://en.wikipedia.org/wiki/Arecibo_message"],clueHtml:"Ask the shell for 23 times 73."},{id:"ship-emoji",title:"A ship in four bytes",story:"Emoji were drawn for Japanese mobile phones in the 1990s. Since 2010, they are part of Unicode, next to Latin and Tamil and old Egyptian. Your ship is number 1F6A2. In UTF-8 it takes four bytes, as much as the word ship.",clue:"How many bytes does the emoji of a ship take?",when:"tried(/🚢/)",link:["Emoji","https://en.wikipedia.org/wiki/Emoji"],clueHtml:"How many bytes does the emoji of a ship take?"},{id:"cafebabe",title:"Coffee in every Java program",story:"Every compiled Java file starts with the bytes CA FE BA BE. James Gosling needed a magic number, and liked words that can be written in hex. The cafe was a place where his team had lunch. Java came later, but the name fits.",clue:"Turn the hex digits cafebabe into bytes.",when:"tried(/cafebabe/i)",link:["The Java class file","https://en.wikipedia.org/wiki/Java_class_file"],clueHtml:"Turn the hex digits cafebabe into bytes."}]},{schema_version:1,id:"02-classical",title:"Two thousand years of secrets",summary:"Break the ciphers of Caesar, of spies and of the Spartans, and learn why modern ciphers look nothing like them.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["caesar","vigenere","substitution","frequency analysis","one-time pad"],objectives:["Encrypt and break a Caesar cipher","Use letter frequencies to solve a substitution","Find the key of a Vigenère cipher","Explain the one-time pad and Kerckhoffs' principle"],standards:{cwe:["CWE-327","CWE-1240"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/ciphers",apps:["terminal","classic","galley","files","guide"],open:["classic"],banner:!1,notify:{title:"From Martin",body:"We cleared out the attic of the old harbour office. There is a box full of coded letters. Paige says you like puzzles?",icon:"classic"},files:[{path:"/home/learner/ciphers/friendly.txt",content:`Klhy Spsf, aol uld aptlahisl ohunz pu aol jhuallu myvt Tvukhf. Wslhzl iypun jhrl.
`,age:40},{path:"/home/learner/ciphers/unknown.txt",content:`Lzw vggj ugvw gx lzw tgsl zgmkw ak uzsfywv wnwjq xajkl Xjavsq. Skc Esjlaf xgj al.
`,age:41},{path:"/home/learner/ciphers/menu.txt",content:`Fish soup on Friday
`,age:42},{path:"/home/learner/ciphers/intercepted.txt",content:`Exm tenow omqvxmz exm xqohnao hmgnom exm kpyne zpz. Qe exomm ps exm wnospsr exm lpsz enom q ypsm gonw exm snoexmos kpmo, qsz exm Tmq Yqsemos hmrqs en zopge enlqozt exm homqblqemo. Exmom lqt sn epwm en lqpe gno exm ear. Exm wqem teqoemz exm msrpsm, eaosmz exm txpk qrqpste exm lpsz qsz xmyz xmo exmom asepy exm yprxe vqwm hqvb. Lxms exm ear qoopumz qe tmums, exmom lqt snexpsr ymge en zn hae en exonl q sml ypsm qsz en wqbm emq gno mumoinsm ns exm hopzrm. Exm vqkeqps lonem nsyi nsm tmsemsvm psen exm ynr exqe zqi: lm teqimz lxmom lm lmom, qsz exqe lqt xqoz msnarx.
`,age:43},{path:"/home/learner/ciphers/diary.txt",content:`B pdzw dmsx laqv fghs isj xthzwg ghejl iqh fhjrhq aiv inxz dwcxl pi oaiw mk bv lx. Lhvlkzm Q zmde eumlx lraf ppdx A liz mf mph sdw kxwlhuv lgnah. Xzxzh awkm vinxv fvsmmv aampryl t tdfwe, iqh s fiq azh kryfmmg xzxu waavm. Ki vbl qsl lmh qw, umfemlm L asl alxlbvj fwaqqh lam vxsbzv aamp d ggel fyh hn fsxymh. Azxv ki dxnw lw ewfoww bki vhwu jjhu wlw hcwwawm drv B pdh lh komeu bkvgnok xzx elrvhe. Wlw gmax ehzqmfz bki ukiwik pmui yhvh, efw qq xzx pdvthcu fghs wlwkm zek gw vlai nrv laiw razpw. M slshh lam zelvppef, tvg lw mwoh ex bkel am kev lthtl pmop. A mplrc am vpwib wsg pmop. Ay arqwuwgc jxigw laqv sfx ldc, dhwn yfwmu xzx bkmjw aweak, bkijx qv e lbv esp pqwl lam qyeumuw gy iop kxdhr ukiwik.
`,age:44},{path:"/home/learner/ciphers/strip.txt",content:`TETGIHAHHDEVOTNTEUSIUSTAGGWLTHLIIMT
`,age:45},{path:"/home/learner/ciphers/pad/message.hex",content:`0cd761ee0048f2917214709ac2d6
`,age:46},{path:"/home/learner/ciphers/pad/pad-a.hex",content:`4d8533a7560dd2d0263440a3f2e6
`,age:47},{path:"/home/learner/ciphers/pad/pad-b.hex",content:`409220b84568b3c5522643a0f3e3
`,age:48}]},checks:[{id:"shift",title:"Open `friendly.txt` in the Cipher Wheel and turn the wheel. By how many places are the letters moved?",type:"answer_submitted",prompt:"Shift",accept:["7"],see:{t:"The Caesar cipher",id:"s-the-caesar-cipher"},near:[{k:"ans",v:"19",html:"You counted the other way round. How far did the writer move the letters? Read the number next to &quot;Shift&quot;."},{k:"if",cond:"classic.shift == 7",html:"That is it. Type the number next to &quot;Shift&quot;."}],hints:["Choose <code>ciphers/friendly.txt</code> under &quot;Open a file...&quot;. Then drag the wheel, or use the slider.","Watch the first word. A letter often starts with &quot;Dear&quot;.","The text is readable at <strong>7</strong>."],learnHtml:"Every letter was moved by the same number of places. The number is the whole key. Turn the wheel: when the inner ring stands right, the text below becomes English.",answer:{v:"7"},titleHtml:"Open <code>friendly.txt</code> in the Cipher Wheel and turn the wheel. By how many places are the letters moved?"},{id:"brute",title:"Read `unknown.txt` too. Whom do you ask for the door code?",type:"answer_submitted",prompt:"Name",accept:["martin"],see:{t:"The Caesar cipher",id:"s-the-caesar-cipher"},near:[{k:"ans",v:"lily",html:"That was the other letter. Open <code>unknown.txt</code>."}],hints:["Open <code>ciphers/unknown.txt</code>. There is a button that does all the work.","Press <strong>Show all 25</strong> and read the list. Only one line is English.","Line 18 says: &quot;Ask <strong>Martin</strong> for it.&quot;"],learnHtml:"Without any idea of the key, you try them all. That is <strong>brute force</strong>. It works here because there are only 25. Remember this number when you see how many keys AES has.",answer:{v:"martin"},titleHtml:"Read <code>unknown.txt</code> too. Whom do you ask for the door code?"},{id:"tr",title:"Now encrypt. In the terminal, move the letters of `menu.txt` by 3, as Caesar did, and save it in `menu.enc`",type:"simulated_state",condition:"has(/home/learner/ciphers/menu.enc, /Ilvk vrxs rq Iulgdb/)",see:{t:"The Caesar cipher",id:"s-the-caesar-cipher"},near:[{k:"cmd",re:"^tr .*menu\\.txt *$",fl:"",html:"Good. Save the result with <code>&gt; menu.enc</code>."},{k:"if",cond:"has(/home/learner/ciphers/menu.enc, /^Cfpe/)",html:"You moved the letters backwards. A has to become D, so the second list is <code>&#39;D-ZA-Cd-za-c&#39;</code>."},{k:"if",cond:"exists(/home/learner/ciphers/menu.enc)",html:"The file exists, but the text is not moved by 3. &quot;Fish&quot; should become &quot;Ilvk&quot;."}],hints:["With a move of 3, A becomes D. So the second list starts at D, goes to Z, and continues with A to C.","The lists are <code>&#39;A-Za-z&#39;</code> and <code>&#39;D-ZA-Cd-za-c&#39;</code>. <code>tr</code> reads from a file with <code>&lt;</code>.","<code>tr &#39;A-Za-z&#39; &#39;D-ZA-Cd-za-c&#39; &lt; menu.txt &gt; menu.enc</code>"],learnHtml:"The terminal can do it too. <code>tr</code> replaces each character of the first list by the one at the same place in the second list. The second list begins where A lands.",answer:{cmds:["tr 'A-Za-z' 'D-ZA-Cd-za-c' < menu.txt > menu.enc"]},titleHtml:"Now encrypt. In the terminal, move the letters of <code>menu.txt</code> by 3, as Caesar did, and save it in <code>menu.enc</code>"},{id:"freq",title:"`intercepted.txt` is not a Caesar cipher. Count its letters: which one is the most common?",type:"answer_submitted",prompt:"Letter",accept:["m"],see:{t:"Substitution",id:"s-substitution"},near:[{k:"ans",v:"e",html:"In normal English, yes. In this text, another letter has taken its place."},{k:"ans",v:"74",html:"That is how often it comes. Which letter is it?"}],hints:["Cut the text into single letters with <code>grep -o &#39;[a-z]&#39;</code>. Then count as in Linux 101.","<code>sort | uniq -c | sort -rn</code> counts and puts the biggest number first.","<code>grep -o &#39;[a-z]&#39; intercepted.txt | sort | uniq -c | sort -rn | head</code> shows <strong>m</strong> at the top. So m probably means e."],learnHtml:"Here every letter was replaced with the help of a table. 25 tries do not help. But e is still the most common letter in English, only under a new name. Find that name.",answer:{v:"m"},titleHtml:"<code>intercepted.txt</code> is not a Caesar cipher. Count its letters: which one is the most common?"},{id:"solve",title:"Solve it in the tab **Substitution**. Fill in the table until you can read the whole text",type:"simulated_state",condition:"classic.sub ~ /the storm reached the harbour before the pilot did/ && classic.sub ~ /hard enough/",see:{t:"Substitution",id:"s-substitution"},near:[{k:"if",cond:"classic.sub ~ /^the ·/",html:"&quot;the&quot; is there. Next, look for the single letter: it is a or I."},{k:"if",cond:"classic.sub ~ /^the st/",html:"Good. &quot;the st·r·&quot; could be a story, or a storm."}],hints:["Tab <strong>Substitution</strong>, open <code>ciphers/intercepted.txt</code>. Write e under <strong>M</strong> and t under <strong>E</strong>. The word &quot;exm&quot; comes again and again. What could X be?","X is h, because &quot;exm&quot; is <strong>the</strong>. The single letter &quot;q&quot; is <strong>a</strong>. Then look at words where only one letter is missing.","The whole table: Q=a H=b V=c Z=d M=e G=f R=g X=h P=i B=k Y=l W=m S=n N=o K=p O=r T=s E=t A=u U=v L=w F=x I=y."],learnHtml:"Now the puzzle itself, as people solved it in Baghdad more than 1000 years ago. Start with the most common letter and with short words. After five or six letters, the words begin to guess themselves.",answer:{steps:["The whole table: Q=a H=b V=c Z=d M=e G=f R=g X=h P=i B=k Y=l W=m S=n N=o K=p O=r T=s E=t A=u U=v L=w F=x I=y."]},titleHtml:"Solve it in the tab <strong>Substitution</strong>. Fill in the table until you can read the whole text"},{id:"ship",title:"What is the name of the ship in that letter?",type:"answer_submitted",prompt:"Name of the ship",accept:["sea lantern","the sea lantern"],see:{t:"Substitution",id:"s-substitution"},near:[{k:"ans",v:"tug",html:"The tug has no name in this text. Which ship began to drift?"}],hints:["Look at the second sentence, after &quot;a line from the northern pier&quot;.","Two words, and the second one gives light.","The ship is the <strong>Sea Lantern</strong>."],learnHtml:"You read a message whose key you never had. That is <strong>cryptanalysis</strong>. The writer felt safe, because the table has 4 × 10^26 possibilities. The pattern in the language gave it away.",answer:{v:"sea lantern"},titleHtml:"What is the name of the ship in that letter?"},{id:"vig",title:"Tab **Vigenère**: encrypt the words `berth twelve` with the key `lantern`",type:"simulated_state",condition:"classic.vkey == lantern && classic.vig == meeml kjplix",see:{t:"The Vigenère cipher",id:"s-the-vigen-re-cipher"},near:[{k:"if",cond:"classic.vkey == lantern && classic.vig != meeml kjplix",html:"The key is right. Is the direction <strong>Encrypt</strong>, and the text <code>berth twelve</code>?"}],hints:["Change the direction to <strong>Encrypt</strong> first.","Text: <code>berth twelve</code>. Key word: <code>lantern</code>. Type both, small letters, one space.","The result is <code>meeml kjplix</code>."],learnHtml:"With a key word, the shift is another one for every letter. The two t in &quot;berth twelve&quot; become different letters now. Counting single letters does not work any more.",answer:{steps:["The result is <code>meeml kjplix</code>."]},titleHtml:"Tab <strong>Vigenère</strong>: encrypt the words <code>berth twelve</code> with the key <code>lantern</code>"},{id:"len",title:"`diary.txt` was written with a Vigenère cipher. How long is the key?",type:"answer_submitted",prompt:"Number of letters",accept:["5","five"],see:{t:"The Vigenère cipher",id:"s-the-vigen-re-cipher"},near:[{k:"ans",v:"10",html:"Every multiple of the right length works too. Take the first bar that reaches the line."}],hints:["Change the direction to <strong>Decrypt</strong> and open <code>ciphers/diary.txt</code>. Look at the first chart.","The orange line is normal English. Which bar is the first to reach it?","It is the bar <strong>5</strong>. The bar 10 is high as well, because it is a multiple."],learnHtml:"The key word is short and starts again and again. So letters at the same distance were moved by the same amount. When you guess the length right, each group looks like normal language, and the bar jumps up.",answer:{v:"5"},titleHtml:"<code>diary.txt</code> was written with a Vigenère cipher. How long is the key?"},{id:"key",title:"Find the key word of the diary, letter by letter",type:"answer_submitted",prompt:"Key word",accept:["tides"],see:{t:"The Vigenère cipher",id:"s-the-vigen-re-cipher"},near:[{k:"if",cond:"classic.vkey ~ /^t/",html:"The first letter is right. Go on with the next chart."}],hints:["Set the key length to 5. Five small charts appear, one for each letter of the key.","Change the letters by hand to see how the bars move, or press <strong>Fit</strong> in each box.","The key word is <strong>tides</strong>. Then the diary becomes readable above."],learnHtml:"Five small Caesar ciphers are left. For each one, choose the letter where the blue bars fit the orange lines. This method was first published in 1863, by Friedrich Kasiski, after centuries of trust in this cipher.",answer:{v:"tides"},titleHtml:"Find the key word of the diary, letter by letter"},{id:"rod",title:"`strip.txt` was wound around a rod. Find the right thickness. When does the tug leave?",type:"answer_submitted",prompt:"Time",accept:["midnight","at midnight","00:00","24:00","0:00"],see:{t:"Moving letters",id:"s-moving-letters"},near:[{k:"if",cond:"classic.rod == 5",html:"Now read the rows one after the other, and put in the spaces yourself."}],hints:["Tab <strong>Rod</strong>, open <code>ciphers/strip.txt</code>, and move the slider.","Look at the first row. At the right thickness it starts with THE TUG.","With 5 letters around the rod: THE TUG LEAVES WITHOUT LIGHTS AT MIDNIGHT. So the answer is <strong>midnight</strong>."],learnHtml:"Count the letters of this strip, and you find the normal ones: e and t are common. No letter was replaced. They were only moved. The key is the thickness of the rod.",answer:{v:"midnight"},titleHtml:"<code>strip.txt</code> was wound around a rod. Find the right thickness. When does the tug leave?"},{id:"pad",title:"A one-time pad: in the Galley, open `pad/message.hex` with the key in `pad-a.hex`. What does it say?",type:"answer_submitted",prompt:"The message",accept:["arrive at 0900","arrive at 09:00","arrive at 9:00"],see:{t:"The one-time pad",id:"s-the-one-time-pad"},near:[{k:"if",cond:"galley.ops == From Hex",html:"Good. Now add XOR, from the group Encryption, and put in the key."},{k:"if",cond:"galley.ops == XOR",html:"XOR needs the bytes, not the hex digits. Put From Hex before it."}],hints:["In the Galley, you need two steps. The message is written in hex, so what comes first?","<strong>From Hex</strong>, then <strong>XOR</strong>. Copy the key from the terminal (<code>cat pad/pad-a.hex</code>) into the box of XOR, and leave &quot;Key is&quot; on Hex.","It says <strong>ARRIVE AT 0900</strong>."],learnHtml:"<strong>XOR</strong> combines every byte of the message with one byte of the key. The key here is random and as long as the message. No counting helps, because every byte is moved by another random amount.",answer:{v:"arrive at 0900"},titleHtml:"A one-time pad: in the Galley, open <code>pad/message.hex</code> with the key in <code>pad-a.hex</code>. What does it say?"},{id:"padb",title:"Now try the same message with the key in `pad-b.hex`. What does it say now?",type:"answer_submitted",prompt:"The other message",accept:["leave at 23:15","leave at 2315"],see:{t:"The one-time pad",id:"s-the-one-time-pad"},near:[{k:"ans",v:"arrive at 0900",html:"That is still the first key. Take the one from <code>pad-b.hex</code>."}],hints:["Leave the recipe as it is. Only the key changes.","<code>cat pad/pad-b.hex</code> shows the other key.","Now it says <strong>LEAVE AT 23:15</strong>."],learnHtml:"Both keys fit the same ciphertext, and both results make sense. That is why a one-time pad is perfect: for every possible message, there is a key that leads to it. Somebody who tries all keys learns nothing.",answer:{v:"leave at 23:15"},titleHtml:"Now try the same message with the key in <code>pad-b.hex</code>. What does it say now?"}],flags:[],quiz:[{id:"q1",prompt:"Why is a Caesar cipher broken in a minute?",options:["It leaves the spaces between the words","It was written in Latin, which many people can read","It has only 25 useful keys, so you try all","It uses only capital letters and no digits"],correct:2,explanation:"Trying every key is called brute force. A modern key has 128 bits or more, which is far too many to try.",promptHtml:"Why is a Caesar cipher broken in a minute?",optionsHtml:["It leaves the spaces between the words","It was written in Latin, which many people can read","It has only 25 useful keys, so you try all","It uses only capital letters and no digits"],explHtml:"Trying every key is called brute force. A modern key has 128 bits or more, which is far too many to try."},{id:"q2",prompt:"A substitution has about 4 × 10^26 possible tables. Why can you still solve it?",options:["It is only encoded, not really encrypted","One known letter gives you the whole table","Most of the tables give the same text","The frequency of the letters survives"],correct:3,explanation:"E stays the most common letter, only under another name. A large number of keys does not help when the result shows a pattern.",promptHtml:"A substitution has about 4 × 10^26 possible tables. Why can you still solve it?",optionsHtml:["It is only encoded, not really encrypted","One known letter gives you the whole table","Most of the tables give the same text","The frequency of the letters survives"],explHtml:"E stays the most common letter, only under another name. A large number of keys does not help when the result shows a pattern."},{id:"q3",prompt:"What does Kerckhoffs' principle say?",options:["Only the key has to be secret, not the method","Change the cipher every day, so that no key gets old","Keep the method secret, then nobody can start to break it","Never write a key down, and never tell it to anybody"],correct:0,explanation:"Methods leak sooner or later. A key is easy to change, a method is not. AES is public, and that is a strength.",promptHtml:"What does Kerckhoffs&#39; principle say?",optionsHtml:["Only the key has to be secret, not the method","Change the cipher every day, so that no key gets old","Keep the method secret, then nobody can start to break it","Never write a key down, and never tell it to anybody"],explHtml:"Methods leak sooner or later. A key is easy to change, a method is not. AES is public, and that is a strength."},{id:"q4",prompt:"A one-time pad cannot be broken. Why does almost nobody use it?",options:["The way it works is a military secret","It is too slow, even for a modern computer","The key is as long as all messages, and used once","It works only with capital letters"],correct:2,explanation:"You would first have to bring a secret of the same size to the other side. Used twice, it falls apart. You will do that in lab 16.",promptHtml:"A one-time pad cannot be broken. Why does almost nobody use it?",optionsHtml:["The way it works is a military secret","It is too slow, even for a modern computer","The key is as long as all messages, and used once","It works only with capital letters"],explHtml:"You would first have to bring a secret of the same size to the other side. Used twice, it falls apart. You will do that in lab 16."},{id:"q5",prompt:"What does the rod cipher of the Spartans change?",options:["The letters, but not their place","The place of the letters, nothing else","Both the letters and their place","Nothing, it is a kind of encoding"],correct:1,explanation:"That is a transposition. Substitution and transposition together are still at the heart of AES: SubBytes and ShiftRows.",promptHtml:"What does the rod cipher of the Spartans change?",optionsHtml:["The letters, but not their place","The place of the letters, nothing else","Both the letters and their place","Nothing, it is a kind of encoding"],explHtml:"That is a transposition. Substitution and transposition together are still at the heart of AES: SubBytes and ShiftRows."}],groups:[{title:"Caesar",checks:["shift","brute","tr"]},{title:"Counting letters",checks:["freq","solve","ship"]},{title:"A cipher with a key word",checks:["vig","len","key"]},{title:"Moving, and a perfect cipher",checks:["rod","pad","padb"]}],walk:`<ol>
<li>Cipher Wheel, open friendly.txt, turn to 7</li>
<li>Open unknown.txt, Show all 25: shift 18, ask Martin</li>
<li><code>tr &#39;A-Za-z&#39; &#39;D-ZA-Cd-za-c&#39; &lt; menu.txt &gt; menu.enc</code></li>
<li><code>grep -o &#39;[a-z]&#39; intercepted.txt | sort | uniq -c | sort -rn | head</code>: m</li>
<li>Tab Substitution: m = e, e = t, x = h, then guess words</li>
<li>The ship is the Sea Lantern</li>
<li>Tab Vigenère: Encrypt, <code>berth twelve</code>, key <code>lantern</code></li>
<li>Open diary.txt, Decrypt: the bars jump up at 5</li>
<li>Press Fit for each of the five letters: tides</li>
<li>Tab Rod, strip.txt, 5 letters around: at midnight</li>
<li>Galley: From Hex, then XOR with the key of pad-a.hex</li>
<li>The same with pad-b.hex</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How the oldest ciphers work, and how each of them falls</li>
<li>How counting letters breaks a cipher with a huge number of keys</li>
<li>How to find the key of a Vigenère cipher</li>
<li>What a perfect cipher looks like, and why nobody uses it every day</li>
</ul>
<h2 id="s-a-few-words-first">A few words first</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Plaintext</strong></td>
<td>The message that everybody could read</td>
</tr>
<tr>
<td><strong>Ciphertext</strong></td>
<td>The message after encryption</td>
</tr>
<tr>
<td><strong>Cipher</strong></td>
<td>The method that turns one into the other</td>
</tr>
<tr>
<td><strong>Key</strong></td>
<td>The secret that you need for it</td>
</tr>
<tr>
<td><strong>Brute force</strong></td>
<td>Trying every possible key</td>
</tr>
<tr>
<td><strong>Cryptanalysis</strong></td>
<td>Breaking a cipher without the key</td>
</tr>
</tbody></table></div>
<p>None of the ciphers in this lab protects anything today. You learn them because every idea in modern cryptography answers a weakness that you will find here with your own hands.</p>
<h2 id="s-the-caesar-cipher">The Caesar cipher</h2>
<p>Julius Caesar moved every letter three places: A became D, B became E, and after Z it started again at A. The key is the number of places.</p>
<p>There are only 25 useful keys. In the <strong>Cipher Wheel</strong>, turn the inner ring until the text makes sense, or press <strong>Show all 25</strong>. A computer needs no time for this at all.</p>
<p>In the terminal, <code>tr</code> replaces letters. The second list starts at the letter that A turns into:</p>
<pre><code>tr &#39;A-Za-z&#39; &#39;D-ZA-Cd-za-c&#39; &lt; plain.txt &gt; secret.txt
tr &#39;D-ZA-Cd-za-c&#39; &#39;A-Za-z&#39; &lt; secret.txt
</code></pre>
<p>The first line moves by 3, the second one moves back. A move by 13 is called <strong>ROT13</strong>. Doing it twice gives the original again.</p>
<h2 id="s-substitution">Substitution</h2>
<p>Why move all letters by the same amount? With a <strong>substitution</strong>, every letter gets any other letter, from a table. That gives about 4 × 10^26 possible tables. Nobody can try them all.</p>
<p>But nobody has to. In English, some letters are much more common than others.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Most common</th>
<th>Rare</th>
</tr>
</thead>
<tbody><tr>
<td>e 12.7%, t 9.1%, a 8.2%, o 7.5%, i 7.0%, n 6.7%</td>
<td>v 1.0%, k 0.8%, j, x, q, z under 0.2%</td>
</tr>
</tbody></table></div>
<p>If E is always written as M, then M is now the most common letter. The table hides the names of the letters, not how often they come. This is <strong>frequency analysis</strong>. The scholar al-Kindi wrote it down in Baghdad in the 9th century.</p>
<p>How to solve one:</p>
<ol>
<li>Count. The most common letter is probably <strong>e</strong>, the second one is often <strong>t</strong>.</li>
<li>Look for short words. A single letter is <strong>a</strong> or <strong>I</strong>. The most common word with three letters is <strong>the</strong>.</li>
<li>Fill in what you know, and guess words that are almost complete.</li>
<li>Two of the same letter side by side are often ll, ee, ss, oo or tt.</li>
</ol>
<p>To count in the terminal:</p>
<pre><code>grep -o &#39;[a-z]&#39; text.txt | sort | uniq -c | sort -rn | head
</code></pre>
<h2 id="s-the-vigen-re-cipher">The Vigenère cipher</h2>
<p>What if the shift changes with every letter? The <strong>Vigenère cipher</strong> uses a key word. Each letter of the word is one shift: a = 0, b = 1, c = 2 and so on. The word is repeated over the whole text.</p>
<pre><code>plaintext    b e r t h
key          l a n t e
shift        11 0 13 19 4
ciphertext   m e e m l
</code></pre>
<p>Now the same letter becomes different letters. The frequencies look flat. For 300 years, people called it the cipher that cannot be broken.</p>
<p>It has one weakness: the key repeats. If the key has 5 letters, then the letters number 1, 6, 11, 16... were all moved by the same amount. That is a simple Caesar cipher again, five of them side by side.</p>
<ol>
<li><strong>Find the length.</strong> For each length, measure how uneven the letters in one group are. The number is called the <strong>index of coincidence</strong>. Normal English has about 0.066, random letters about 0.038. The right length jumps up, and so do its multiples.</li>
<li><strong>Solve each group</strong> as a Caesar cipher, by comparing it with the letters of English.</li>
</ol>
<p>The tab <strong>Vigenère</strong> draws both charts for you.</p>
<h2 id="s-moving-letters">Moving letters</h2>
<p>The Spartans did not replace letters. They wound a strip of leather around a rod, the <strong>scytale</strong>, and wrote along it. Unwound, the letters are in the wrong order. A cipher that only moves letters is a <strong>transposition</strong>. You recognise it at once: the frequencies are those of normal English, because all letters are still there.</p>
<p>Modern ciphers combine both ideas, many times over. In AES, one step replaces bytes and another one moves them.</p>
<h2 id="s-the-one-time-pad">The one-time pad</h2>
<p>There is a cipher that cannot be broken, not even with endless time. The <strong>one-time pad</strong> combines every byte of the message with one byte of the key, with <strong>XOR</strong>. XOR compares two bits: equal gives 0, different gives 1. Doing it twice with the same key gives the original back.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Message <code>A</code></td>
<td>0100 0001</td>
</tr>
<tr>
<td>Key</td>
<td>1011 0110</td>
</tr>
<tr>
<td>XOR</td>
<td>1111 0111</td>
</tr>
<tr>
<td>XOR with the key again</td>
<td>0100 0001, the <code>A</code></td>
</tr>
</tbody></table></div>
<p>It is perfect if the key is truly random, as long as the message, secret, and never used again. Then every message of this length is equally possible, and each one has a key that leads to it. An attacker who tries all keys finds all messages, and does not know which one is right. You will see that with your own eyes.</p>
<p>And that is also why nobody uses it every day: you would need to bring a key as long as all your messages to the other side, in secret.</p>
<h2 id="s-kerckhoffs-principle">Kerckhoffs&#39; principle</h2>
<p>In 1883, Auguste Kerckhoffs wrote rules for military ciphers. The most famous one says: the system must stay safe even if the enemy knows everything about it, except the key.</p>
<p>So a secret method is not a good sign. Real ciphers are public, and hundreds of experts have tried to break them. Be careful with anybody who says &quot;our own encryption, and we do not tell how it works&quot;.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Letter_frequency" target="_blank" rel="noopener noreferrer">Letter frequency</a></li>
<li><a href="https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle" target="_blank" rel="noopener noreferrer">Kerckhoffs&#39;s principle</a></li>
<li><a href="https://en.wikipedia.org/wiki/One-time_pad" target="_blank" rel="noopener noreferrer">One-time pad</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"mary",title:"The queen in the archive",story:"In 2023, three hobby codebreakers opened more than 50 letters from a French library. The catalogue said Italian matters. In truth, Mary, Queen of Scots had written them in prison, before her cousin had her executed. Another broken cipher had been the proof at her trial.",clue:"Mary, Queen of Scots, sent coded letters. Say her name in the terminal.",when:"tried(/\\bmary\\b/i)",link:["Mary's lost letters","https://en.wikipedia.org/wiki/Mary,_Queen_of_Scots"],clueHtml:"Mary, Queen of Scots, sent coded letters. Say her name in the terminal."},{id:"enigma",title:"Never itself",story:"The Enigma machine could turn an A into any letter except A. That sounds harmless. But if codebreakers guessed that a message contained the word for weather report, they could slide it along the text and cross out every place where a letter met itself.",clue:"Use the name of the most famous cipher machine as a Vigenère key, or say it in the terminal.",when:"tried(/\\benigma\\b/i) || classic.vkey == enigma",link:["How Enigma was broken","https://en.wikipedia.org/wiki/Cryptanalysis_of_the_Enigma"],clueHtml:"Use the name of the most famous cipher machine as a Vigenère key, or say it in the terminal."},{id:"zodiac",title:"51 years for one letter",story:"In 1969, a murderer who called himself Zodiac sent a cipher with 340 signs to a newspaper. It was solved in December 2020, by three people on three continents who had never met. It mixed substitution and transposition. It did not contain his name.",clue:"How much is 1969 plus 51? A killer's cipher waited that long.",when:"tried(/1969 *\\+ *51/)",link:["The Zodiac letters","https://en.wikipedia.org/wiki/Zodiac_Killer"],clueHtml:"How much is 1969 plus 51? A killer&#39;s cipher waited that long."}]},{schema_version:1,id:"03-randomness",title:"Good and bad randomness",summary:"Make keys that nobody can guess, measure how random a file is, and predict a secret that was made from the clock.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["randomness","entropy","csprng","tokens","passphrases"],objectives:["Make random keys and tokens with the right tools","Measure entropy and see its limits","Predict a token that was made from the time","Calculate how strong a secret is"],standards:{cwe:["CWE-330","CWE-338","CWE-331","CWE-323"],nist:["SP 800-90A","SP 800-90B"],owasp:["A02:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/random",apps:["terminal","noise","guess","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Mary",body:"Somebody opened Lily's account with a reset link that she never clicked. How did they get the link? The script is in your folder.",icon:"noise"},crypto:{dice:!0,make:[{bin:"/home/learner/random/samples/a.bin",rand:4096},{bin:"/home/learner/random/samples/b.bin",count:4096},{bin:"/home/learner/random/samples/c.bin",lcg:[5,14137],n:4096}]},files:[{path:"/home/learner/random/report.txt",content:`Harbourline weekly report

Crane 2 stood still for four hours because of strong wind. All other cranes worked without a break. The new timetable starts on Monday. Please send your holiday plans to Lily before the end of the month. The coffee machine in the canteen is repaired, and the old one is now in the workshop.
`,age:2},{path:"/home/learner/random/token.sh",mode:"755",content:`#!/bin/bash
# Makes the secret part of a reset link
printf %s "$(date +%s)" | sha256sum | cut -c1-12
`,age:500},{path:"/home/learner/random/reset.log",content:`2026-11-18 07:30:12 reset link sent to mary
2026-11-18 08:12:30 reset link sent to lily
2026-11-18 08:47:55 reset link sent to martin
`,age:0},{path:"/home/learner/random/nonces.log",content:`74bf20f876ffc474c0251908
fcdce4b314f68d9dcbd7a085
a368932ff2b2d409dd311ca8
71902316d9841aab4ccec38d
79d89a0da0c41aebb8f010b8
e9a5b5ab89c3049787a5d33a
a7e52a6e87316a58a2b4d98e
bd9dd1d460fd71e9a7293711
6d10f35970d13a48f1b76335
7840fc1878d1fa0141312f12
fa5a2bcc9b86ad340c251bec
1d1bfadde07682d7d40ab83e
3c3a30f47c123c50a303f992
17331a52757ec8bcbd2c7d5d
f4c453ffe54864a79d86908f
c65b7af4df6e0f2c1e772687
68451851a5d2232891bea00a
adcf26fc4a382d3e83bbe983
a3fb19545be334ad95ef9523
5cb388c141f87bace2bf3483
3356dc44c65568b90edca9f9
f06037f5e6661e3944e210b7
2f0aaab4212a626d7fa31d26
5cff2d6f90eece5e18bbebc7
068b4e65605c50435ef510ce
ad117c1cf0773cf65a3b3198
e9f780aba21d20302051f16a
6fafb1c9c295d3cac5cb5bde
7efb85cf1450e23a711eeab0
26c3a93e267144037967da6e
5213036823ec73fbce39ec63
0e92ab6f2bd267b1a7de286a
566edb6dfdf190530491f166
8fd1be6943e9de264f9cb5d9
ef7b990ebb97004405106ebb
1f5708da13e987fd8a10d157
4da480510f1eedb595243dbe
e88e94a41df7e80a3f4883d2
b1fe69b5cca1861aac914d8d
2f76233092d8fe89157f5445
ec04c1559644146c3dc50834
3494cb260b4f72bf3af0bede
9e4ec69595a86411d53053cb
82eea46aebabba998537a79d
8e4fa5e12dd917cc62b61f3d
cb09bbceb3f4a70b20426ad9
600aeb6ea3c7f4996352d0bc
0f5f84c6d9d9322ea20afd3a
d7a6c2107257fc9be769a4bb
a6e1d96f653e3c6a51af7c17
cbc7598b81a3679e557f66b7
5cd59eb12ef058df7cfbcf53
da4a3b49f4ebf1b6299ad90d
bdfb5796c3a5af5ce6db31f6
55333cac82f8a78363fbd48b
586778ba33427ea3a451f84b
eddd898c4115d0646b81b635
62fd943a584224302cee8502
9d501aab316c0ea7ee70b675
dc3ca37930c0a76e8c6d925e
394e4957b932f2f7d000f01f
01b99ff99492c136725c4529
0f2bf2dacdea0a9f8f86b38f
df6a171c7c5a35e8ddacd1bc
bc874760d3cffcd6fc150634
c333694dd456dfae080aac63
9626c77a72a966c0974828b6
94b663ed81c896e69b23dcb7
83305ab57a13a2da90fee5f0
35bf8c6ecfbb0affe0f29573
558a2b07a01c53ebf0ed2322
6382a061e136ae9a0606d4be
df499275aec7a9ab59b25c9e
cd63b0be1e8ff6922fec5684
80567e39b630ae9f1a95ef9f
a7261b2b051f5a35b7f107a4
97bbc4edc1ec028d9b3053d1
cd72d18b5dbd07b7cbb957b0
75f864fe5c8cc26c36bb89cd
4b29a866c667b8e7330d199b
4485fc875f26b0f1dd3cad9b
c2e628e3827b87ad12046736
b525ce03a6cd73122965e52b
2f4477f8c179b2550e37354a
6d092e7e73c57834ed0c37d5
22f057aafe923b10ba125830
9f0dc18a4b62a9c4c826f2c9
2a767ce944075ebdce9cc92a
32cd8e937ef53cf6e9099246
11fdccd040cde3755b3bb09b
18fa06c18027af2fc0c09e4c
74d3223707aae1d72a3f7c5a
5bba35e2a5b724f9e93c2632
78a655346aa725c07891beba
9ae3a68f7e96b3f3f5a41a18
079b85e44ab69ad2d738340f
e8a969c203d245e78ad1c70c
8985b0725462d0edf72a8b06
7ef0fea5a2b08deab308439e
9ef2891bd87a47f6b200fd9c
c8be1d3574ab269c8ba600e2
a9d343b35466ef96a9bb6bb4
986dbee320deeeb9eb185312
19beea0069e9c7acb6f76642
8e94f3dce971f2827c0e4c13
ffda19308b873b2f82ce209a
aac49b87e34b7b2b696402c3
16fdbb7c2dc66cf60bb11aa3
6e68abbddc5c8cf902e333bf
8863ff9f0067dbe4a9b6580d
225ca7c11871a329a6f3f826
156c230ce08f74beae8bdc1c
e3b40865284f78359509f6c0
f68e2ec9af6b372226d36755
925994eb116bea9c10b0cc25
544b8235e7c3186e9178ee5a
56c5d3e9577f6157c8a99709
69bdca7ec6b4b1928e3364a6
608960c419aa5eb875835fbb
decba51cf9c25e1259749495
9bb2a5da81fde9351d5fc937
37a2cd84619f3f81742d1989
4a0747fd14be2d3e7786305b
20ae354794c964613d72f47e
439d10017b0803fe37c15c2f
158879fbae0dfcef92b4d65f
88ebfd0026bc4075637950f7
317755a802397d948eace37d
0524f633ef2bf1d25d15db52
dc2bb6aafbd205d5ee3c4b2e
be909898da2e6e03db78086d
0ae8378903b4b095560c12a3
11a8fe268fe59f64ce28fee3
4debebb87b666f0b5917102d
bb799dc45807d90fe92cd51e
4ffa16a3b5d708678db3070c
75165d7da203787241d67bd1
02712f483df0b2f23a0a3b46
996daaaf734d26b156178345
bd3ceca92e8b04d2338caf62
1050942d29defa1e950139d5
5ba95adb3f4a0bf69d7e539e
43c14d3e202a619bcdd3316c
94d9427a5106058c7aa3b850
fccf29ca24f190c9bb8d2f88
709a4964c180eac8bcddead7
3c5e7464f32fc087f4d8a584
08837a9bf716c8a34ff2ccf7
46b7ba419855108aa772aacd
943b10990ec9b7d7c778e9c2
6a0fbb7791b2fa6b437e792c
e88e94a41df7e80a3f4883d2
bee7b09527a670c630862e10
4895cb2a9666fddc724e0c4f
b437d36a1a57028facedf9b7
63d4ee8d2983685faa0742c3
41b08719956d1fb7d3c2987a
a043b2ee5af943503aa5add7
1af41c40ebc07ee722065a97
8bbd5870d0206977b2f010a4
a47b4448890685a90634ded1
d6b049d998af9224a6b1d754
397a9a7600bc2d63185d0f3a
040c1c67f4fe1f62c4dad18b
6c1a05ecc998922dfd2bc4dc
c60c2c3ea961f2cf905f7e69
75fb79cc0a4c50ed17d33a83
c74a1bb3a70d76861614943b
985db1cdb051e4ce682309fc
b7599f404e1721605fbcf3fb
cbd93be12fc6bc92a2c75df5
af7a596a3825ce64a9711688
aba2806e8c4033cfd3e272a0
8fba34ffb8a46994746c2ddf
78a75e8429767707026c8b85
7dcbfbaba67335e2fb591958
a1a6a2af9db03c1252897d50
77ea76e819d39021afff0a28
3283f14b0c19dfbd69dfabe5
563d67a73d53e0e41b31645b
d4cbf133e4f454dac5c1a643
`,age:0}]},checks:[{id:"key",title:"Make a random key of 16 bytes in hex, and save it in `key.hex`",type:"simulated_state",condition:"has(/home/learner/random/key.hex, /^[0-9a-f]{32}\\n?$/)",see:{t:"Random numbers in the terminal",id:"s-random-numbers-in-the-terminal"},near:[{k:"cmd",re:"^openssl rand -hex 32",fl:"",html:"That is 32 bytes. You need 16 bytes, which are 32 digits."},{k:"cmd",re:"^openssl rand (-hex )?16 *$",fl:"",html:"Good, now save it with <code>&gt; key.hex</code>."},{k:"prog",name:"openssl"}],hints:["The tool is <code>openssl</code>, with the command <code>rand</code>. It needs a format and a number of bytes.","For hex, the option is <code>-hex</code>. 16 bytes give 32 digits.","<code>openssl rand -hex 16 &gt; key.hex</code>"],learnHtml:"A key is nothing but random bytes. 16 bytes are 128 bits, enough that nobody will ever guess it. <code>openssl rand</code> asks the safe generator of the system.",answer:{cmds:["openssl rand -hex 16 > key.hex"]},titleHtml:"Make a random key of 16 bytes in hex, and save it in <code>key.hex</code>"},{id:"raw",title:"Take 1000 raw bytes from `/dev/urandom` and save them in `noise.bin`",type:"simulated_state",condition:"size(/home/learner/random/noise.bin, 1000)",see:{t:"Random numbers in the terminal",id:"s-random-numbers-in-the-terminal"},near:[{k:"cmd",re:"^cat \\/dev\\/u?random",fl:"",html:"That never ends. Take a piece of it: <code>head -c 1000 /dev/urandom</code>."},{k:"cmd",re:"^head -n",fl:"",html:"<code>-n</code> counts lines. For bytes, use <code>-c</code>."}],hints:["<code>head</code> can cut off a number of bytes, not only lines.","The option is <code>-c 1000</code>.","<code>head -c 1000 /dev/urandom &gt; noise.bin</code>"],learnHtml:"The kernel collects noise from the hardware and offers it as <code>/dev/urandom</code>. It looks like a file, but it has no end. So always say how much you want.",answer:{cmds:["head -c 1000 /dev/urandom > noise.bin"]},titleHtml:"Take 1000 raw bytes from <code>/dev/urandom</code> and save them in <code>noise.bin</code>"},{id:"text",title:"Measure `report.txt` with `ent`. How many bits of entropy does a byte of normal text have? One digit after the point",type:"answer_submitted",prompt:"Bits per byte",accept:["4.3","4.25"],see:{t:"Entropy",id:"s-entropy"},near:[{k:"ans",v:"8",html:"That is the highest possible value. What does the first line say?"},{k:"ans",v:"4.2",html:"Nearly. The next digit is a 5, so round up."}],hints:["The program is called <code>ent</code>. It takes the name of a file.","Read the first line of <code>ent report.txt</code>.","It says 4.252246, so <strong>4.3</strong> bits per byte."],learnHtml:"<strong>Entropy</strong> says how much surprise is in a byte: 0 is none, 8 is the most. Text has little, because some letters are common and most byte values never appear. That is also why text can be compressed so well.",answer:{v:"4.3"},titleHtml:"Measure <code>report.txt</code> with <code>ent</code>. How many bits of entropy does a byte of normal text have? One digit after the point"},{id:"perfect",title:"Measure the three files in `samples`. Which one gets exactly 8.000000, the perfect result?",type:"answer_submitted",prompt:"File",accept:["b.bin","b","samples/b.bin"],see:{t:"Entropy",id:"s-entropy"},near:[{k:"ans",v:"a.bin",html:"Very high, but not exactly 8.000000."},{k:"ans",v:"c.bin",html:"Very high, but not exactly 8.000000."}],hints:["Measure each one: <code>ent samples/a.bin</code>, and then b and c.","Compare the first lines. Two are a little below 8.","It is <strong>b.bin</strong>."],learnHtml:"Now three files that claim to be random. Encrypted data reaches nearly 8. A perfect 8.000000 sounds even better, but should make you suspicious: real chance is never that tidy.",answer:{v:"b.bin"},titleHtml:"Measure the three files in <code>samples</code>. Which one gets exactly 8.000000, the perfect result?"},{id:"pic",title:"Look at that perfect file in the Noise Viewer, as a picture",type:"simulated_state",condition:"noise.pic:random/samples/b.bin",see:{t:"Entropy",id:"s-entropy"},near:[{k:"if",cond:"noise.file == /home/learner/random/samples/b.bin && noise.view != pic",html:"The right file. Now switch to the view <strong>Picture</strong>."}],hints:["Open the Noise Viewer. The first list chooses the file.","Choose <code>random/samples/b.bin</code> and stay in the view <strong>Picture</strong>.","You see stripes from black to white. The file only counts 0, 1, 2, 3... up to 255, again and again."],learnHtml:"Numbers can lie, and a picture helps. In the <strong>Noise Viewer</strong> every byte is a dot between black and white. Real random data looks like snow on an old television.",answer:{steps:["You see stripes from black to white.","The file only counts 0, 1, 2, 3... up to 255, again and again."]},titleHtml:"Look at that perfect file in the Noise Viewer, as a picture"},{id:"pairs",title:"Compare `a.bin` and `c.bin` in the view **Pairs**. Which one is really random?",type:"answer_submitted",prompt:"File",accept:["a.bin","a","samples/a.bin"],see:{t:"Entropy",id:"s-entropy"},near:[{k:"ans",v:"c.bin",html:"Look at the view Pairs. The dots of c.bin lie on a few lines."},{k:"ans",v:"b.bin",html:"That one only counts upwards."}],hints:["Choose a.bin on the left and c.bin on the right. Then press <strong>Pairs</strong>.","In one of the squares the dots form lines. That one can be predicted.","c.bin has lines. <strong>a.bin</strong> fills the square evenly, so it is the random one."],learnHtml:"Two files are left. In the view <strong>Pairs</strong>, each byte and its neighbour make one dot. If the next byte depends on the one before, the dots lie on lines. That is the mark of a simple generator, good for games and bad for keys.",answer:{v:"a.bin"},titleHtml:"Compare <code>a.bin</code> and <code>c.bin</code> in the view <strong>Pairs</strong>. Which one is really random?"},{id:"pred",title:"Read `token.sh` and `reset.log`. Which token did the script make for Lily?",type:"answer_submitted",prompt:"12 characters",accept:["f1e673813366"],see:{t:"A secret from the clock",id:"s-a-secret-from-the-clock"},near:[{k:"ans",v:"62fb1816e837",html:"That is the token of Mary. Lily asked at 08:12:30."},{k:"ans",v:"fb9dbcabfff8",html:"That is the token of Martin. Lily asked at 08:12:30."},{k:"cmd",re:"^\\.\\/token\\.sh|^bash token\\.sh",fl:"",html:"This makes a token for now. You need the one for 08:12:30. Read the script and do its steps by hand."},{k:"cmd",re:"echo \\$?\\(?date.*sha256sum",fl:"",html:"<code>echo</code> adds a new line, and the hash becomes another one. The script uses <code>printf %s</code>."}],hints:["Read both files with <code>cat</code>. The script takes <code>date +%s</code>, the seconds since 1970. You need the seconds for 08:12:30.","<code>date -d &quot;2026-11-18 08:12:30&quot; +%s</code> gives the number. Send it through the same steps as the script: <code>sha256sum</code>, then <code>cut -c1-12</code>. No new line after the number, so use <code>printf %s</code>.","<code>printf %s $(date -d &quot;2026-11-18 08:12:30&quot; +%s) | sha256sum | cut -c1-12</code> gives <strong>f1e673813366</strong>."],learnHtml:"The answer to Mary&#39;s question. The script takes the time, makes a hash, and cuts it. The log says when. So an attacker can do the same at home. In real life the exact second is often unknown, but trying 3600 of them takes no time.",answer:{v:"f1e673813366"},titleHtml:"Read <code>token.sh</code> and <code>reset.log</code>. Which token did the script make for Lily?"},{id:"fix",title:"Repair `token.sh`: the token must have 16 random bytes or more, and must not depend on the time",type:"simulated_state",condition:"has(/home/learner/random/token.sh, /openssl\\s+rand\\s.*\\b(1[6-9]|[2-9]\\d|\\d{3,})\\b|(head|dd)\\b.*\\/dev\\/u?random/) && !has(/home/learner/random/token.sh, /^[^#]*\\bdate\\b/m)",see:{t:"A secret from the clock",id:"s-a-secret-from-the-clock"},near:[{k:"if",cond:"has(/home/learner/random/token.sh, /RANDOM/)",html:"<code>$RANDOM</code> has only 32768 values. Use <code>openssl rand -hex 16</code>."},{k:"if",cond:"has(/home/learner/random/token.sh, /openssl rand/) && has(/home/learner/random/token.sh, /date/)",html:"The random number is there, but the clock is still used too. Remove that line."},{k:"if",cond:"has(/home/learner/random/token.sh, /openssl rand -hex [1-9]\\b/)",html:"That is too short. Take 16 bytes."}],hints:["Open the script with <code>nano token.sh</code>. Only the last line has to change.","You used the right command in the first task of this lab.","The last line becomes <code>openssl rand -hex 16</code>. Save, and run <code>./token.sh</code> twice to see two different tokens."],learnHtml:"Do not try to improve it with more hashing or milliseconds. Throw the clock out. One command gives a token with 128 random bits.",answer:{cmds:["printf '#!/bin/bash\\n# Makes the secret part of a reset link\\nopenssl rand -hex 16\\n' > token.sh","./token.sh"]},titleHtml:"Repair <code>token.sh</code>: the token must have 16 random bytes or more, and must not depend on the time"},{id:"dup",title:"Every number in `nonces.log` must be used only once. One was used twice. Which one? Its first six characters are enough",type:"answer_submitted",prompt:"First six characters",accept:["e88e94","e88e94a41df7e80a3f4883d2"],see:{t:"Used only once",id:"s-used-only-once"},near:[{k:"cmd",re:"^uniq -d nonces",fl:"",html:"<code>uniq</code> compares only neighbours. Sort the file first."}],hints:["You know this from Linux 101: sort first, then ask <code>uniq</code>.","<code>uniq</code> has an option that shows only the lines that come more than once.","<code>sort nonces.log | uniq -d</code> shows the number that starts with <strong>e88e94</strong>."],learnHtml:"A <strong>nonce</strong> is a number that may be used only once. It does not have to be secret. But if it comes twice with the same key, some ciphers break completely. So one double line in this log is an incident.",answer:{v:"e88e94"},titleHtml:"Every number in <code>nonces.log</code> must be used only once. One was used twice. Which one? Its first six characters are enough"},{id:"words",title:"Make a passphrase: six random words from `/usr/share/dict/dice.txt`, saved in `phrase.txt`",type:"simulated_state",condition:"has(/home/learner/random/phrase.txt, /^\\s*([a-z]{4}\\s+){5}[a-z]{4}\\s*$/)",see:{t:"How many bits?",id:"s-how-many-bits"},near:[{k:"cmd",re:"^shuf -n 6 \\S+ *$",fl:"",html:"Now save it with <code>&gt; phrase.txt</code>."},{k:"prog",name:"shuf"}],hints:["<code>shuf</code> puts lines in a random order. An option takes only the first ones.","<code>shuf -n 6 /usr/share/dict/dice.txt</code>","<code>shuf -n 6 /usr/share/dict/dice.txt &gt; phrase.txt</code>"],learnHtml:"A person cannot invent something random. Our heads repeat themselves. So let chance choose, from a long list of words. The result is strong, and you can still remember it.",answer:{cmds:["shuf -n 6 /usr/share/dict/dice.txt > phrase.txt"]},titleHtml:"Make a passphrase: six random words from <code>/usr/share/dict/dice.txt</code>, saved in <code>phrase.txt</code>"},{id:"bits",title:"How many bits is such a passphrase worth? The Guess Calculator knows",type:"answer_submitted",prompt:"Bits",accept:["/^77([.,][56]\\d*)?( bits)?$/","77.5","78"],see:{t:"How many bits?",id:"s-how-many-bits"},near:[{k:"ans",v:"12.9",html:"That is one word. You have six of them."},{k:"if",cond:"guess.kind == words && guess.words != 6",html:"Move the slider to 6 words."}],hints:["Open the Guess Calculator. &quot;The secret is&quot;: <strong>Random words</strong>.","Move the slider to 6 and read the box Entropy.","It shows <strong>77.5</strong> bits."],learnHtml:"Each word is one of 7776. That is 12.9 bits for each of them. The attacker may know your list and the number of words. It does not help them, because the strength is in the dice.",answer:{v:"77.5"},titleHtml:"How many bits is such a passphrase worth? The Guess Calculator knows"},{id:"pin",title:"And a PIN with four digits?",type:"answer_submitted",prompt:"Bits",accept:["/^13([.,][23]\\d*)?( bits)?$/","13.3"],see:{t:"How many bits?",id:"s-how-many-bits"},near:[{k:"ans",v:"18.8",html:"That is for small letters. A PIN has only digits, so switch a-z off and 0-9 on."},{k:"ans",v:"10000",html:"That is the number of possibilities. How many bits is that?"}],hints:["Choose <strong>Random characters</strong>, length 4. Which boxes have to be on?","Only <code>0-9</code>. Switch <code>a-z</code> off.","10,000 possibilities are <strong>13.3</strong> bits."],learnHtml:"And now the other end. A PIN is only safe because the card is locked after three wrong tries. Without that limit, a computer goes through all of them before you can blink.",answer:{v:"13.3"},titleHtml:"And a PIN with four digits?"},{id:"prime",title:"RSA needs random prime numbers. Make one with 256 bits, and save it in `prime.txt`",type:"simulated_state",condition:"has(/home/learner/random/prime.txt, /^\\d{76,78}\\s*$/)",see:{t:"Random numbers in the terminal",id:"s-random-numbers-in-the-terminal"},near:[{k:"cmd",re:"^openssl prime -generate -bits 256 *$",fl:"",html:"That is a fine one. Save one with <code>&gt; prime.txt</code>."}],hints:["<code>openssl</code> has a command with a simple name for this.","<code>openssl prime -generate</code> needs the size in bits.","<code>openssl prime -generate -bits 256 &gt; prime.txt</code>"],learnHtml:"For RSA, in lab 9, random is not enough. The numbers must also be prime, and nobody else may ever choose the same ones. The computer takes a random number and tests it, until it finds a prime.",answer:{cmds:["openssl prime -generate -bits 256 > prime.txt"]},titleHtml:"RSA needs random prime numbers. Make one with 256 bits, and save it in <code>prime.txt</code>"}],flags:[],quiz:[{id:"q1",prompt:"Which of these is good enough for a key?",options:["`/dev/urandom`","The hash of your name","The time in microseconds","`$RANDOM` in bash"],correct:0,explanation:"`/dev/urandom` and `openssl rand` use the generator of the system, which is made for secrets. `$RANDOM` has only 32768 values.",promptHtml:"Which of these is good enough for a key?",optionsHtml:["<code>/dev/urandom</code>","The hash of your name","The time in microseconds","<code>$RANDOM</code> in bash"],explHtml:"<code>/dev/urandom</code> and <code>openssl rand</code> use the generator of the system, which is made for secrets. <code>$RANDOM</code> has only 32768 values."},{id:"q2",prompt:"A token is the SHA-256 hash of the current second. Why is it weak?",options:["It is too short, because a hash has only 64 digits","An attacker can try every second of that hour","Hex digits are easier to guess than letters","SHA-256 has been broken since 2017"],correct:1,explanation:"A hash does not add randomness. An hour has only 3600 seconds, and a computer tries them in a moment.",promptHtml:"A token is the SHA-256 hash of the current second. Why is it weak?",optionsHtml:["It is too short, because a hash has only 64 digits","An attacker can try every second of that hour","Hex digits are easier to guess than letters","SHA-256 has been broken since 2017"],explHtml:"A hash does not add randomness. An hour has only 3600 seconds, and a computer tries them in a moment."},{id:"q3",prompt:"A file has 8.000 bits of entropy per byte in `ent`. What does that prove?",options:["That it was encrypted with a good cipher","That nobody can say what the next byte is","That all byte values are equally common","That it was compressed and then encrypted"],correct:2,explanation:"0, 1, 2, 3... gets full marks too. Statistics can show that data is bad, never that it is good.",promptHtml:"A file has 8.000 bits of entropy per byte in <code>ent</code>. What does that prove?",optionsHtml:["That it was encrypted with a good cipher","That nobody can say what the next byte is","That all byte values are equally common","That it was compressed and then encrypted"],explHtml:"0, 1, 2, 3... gets full marks too. Statistics can show that data is bad, never that it is good."},{id:"q4",prompt:"What is a nonce?",options:["A number that is used only once","A key that has been published","A password that is too long to guess","A random number that is also prime"],correct:0,explanation:"It does not have to be secret. But using it twice with the same key can destroy the encryption, as you see in lab 16.",promptHtml:"What is a nonce?",optionsHtml:["A number that is used only once","A key that has been published","A password that is too long to guess","A random number that is also prime"],explHtml:"It does not have to be secret. But using it twice with the same key can destroy the encryption, as you see in lab 16."},{id:"q5",prompt:"What does one more bit do to a key?",options:["It doubles the work of guessing","It makes it slower","It makes it one percent stronger","Nothing"],correct:0,explanation:"10 more bits mean 1024 times the work, 20 more bits a million times.",promptHtml:"What does one more bit do to a key?",optionsHtml:["It doubles the work of guessing","It makes it slower","It makes it one percent stronger","Nothing"],explHtml:"10 more bits mean 1024 times the work, 20 more bits a million times."}],groups:[{title:"Take from the right source",checks:["key","raw"]},{title:"Measure it",checks:["text","perfect","pic","pairs"]},{title:"The reset link",checks:["pred","fix","dup"]},{title:"How strong is it?",checks:["words","bits","pin","prime"]}],walk:`<ol>
<li><code>openssl rand -hex 16 &gt; key.hex</code></li>
<li><code>head -c 1000 /dev/urandom &gt; noise.bin</code></li>
<li><code>ent report.txt</code>: 4.3</li>
<li><code>ent samples/b.bin</code>: exactly 8.000000</li>
<li>Noise Viewer, samples/b.bin: stripes</li>
<li>a.bin and c.bin in the view Pairs: c.bin has lines, a.bin is random</li>
<li><code>printf %s $(date -d &quot;2026-11-18 08:12:30&quot; +%s) | sha256sum | cut -c1-12</code></li>
<li>In token.sh, replace the last line with <code>openssl rand -hex 16</code></li>
<li><code>sort nonces.log | uniq -d</code></li>
<li><code>shuf -n 6 /usr/share/dict/dice.txt &gt; phrase.txt</code></li>
<li>Guess Calculator, Random words, 6: 77.5 bits</li>
<li>Four digits: 13.3 bits</li>
<li><code>openssl prime -generate -bits 256 &gt; prime.txt</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Where a computer gets random numbers from, and which ones are safe</li>
<li>What entropy measures, and what it does not</li>
<li>Why a secret made from the clock is no secret</li>
<li>How to count the strength of a key, a PIN or a passphrase in bits</li>
</ul>
<h2 id="s-why-it-matters">Why it matters</h2>
<p>Every key, every session and every reset link starts with a random number. If an attacker can guess that number, the best cipher in the world does not help. Many famous breaks did not touch the mathematics at all. They only guessed the random numbers.</p>
<h2 id="s-two-kinds-of-generators">Two kinds of generators</h2>
<p>A computer does what it is told, so it is bad at being random. There are two kinds of generators.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>For games and statistics</th>
<th>For secrets</th>
</tr>
</thead>
<tbody><tr>
<td>Called</td>
<td>PRNG</td>
<td><strong>CSPRNG</strong>, cryptographically secure</td>
</tr>
<tr>
<td>Starts from</td>
<td>A small number, the <strong>seed</strong>, often the time</td>
<td>Noise from the hardware: the exact time of key presses, disks, network packets, and a generator in the processor</td>
</tr>
<tr>
<td>If you see some numbers</td>
<td>You can often calculate the next ones</td>
<td>You learn nothing about the next ones</td>
</tr>
<tr>
<td>bash</td>
<td><code>$RANDOM</code></td>
<td><code>/dev/urandom</code>, <code>openssl rand</code></td>
</tr>
<tr>
<td>Python</td>
<td><code>random</code></td>
<td><code>secrets</code></td>
</tr>
<tr>
<td>JavaScript</td>
<td><code>Math.random()</code></td>
<td><code>crypto.getRandomValues()</code></td>
</tr>
<tr>
<td>PHP</td>
<td><code>rand()</code></td>
<td><code>random_bytes()</code></td>
</tr>
</tbody></table></div>
<p>The rule is short: for anything secret, use the right column.</p>
<h2 id="s-random-numbers-in-the-terminal">Random numbers in the terminal</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>openssl rand -hex 16</code></td>
<td>16 bytes, written as 32 hex digits</td>
</tr>
<tr>
<td><code>openssl rand -base64 24</code></td>
<td>24 bytes in Base64</td>
</tr>
<tr>
<td><code>head -c 1000 /dev/urandom &gt; file</code></td>
<td>1000 raw bytes</td>
</tr>
<tr>
<td><code>shuf -n 6 words.txt</code></td>
<td>Six random lines of a file</td>
</tr>
<tr>
<td><code>shuf -i 1-100 -n 1</code></td>
<td>One number from 1 to 100</td>
</tr>
<tr>
<td><code>openssl prime -generate -bits 256</code></td>
<td>A random prime number</td>
</tr>
</tbody></table></div>
<p><code>/dev/urandom</code> is not a real file. The kernel makes new bytes each time somebody reads it. There is also <code>/dev/random</code>. On old systems it stopped and waited for more noise. Since Linux 5.6 (2020) both are practically the same.</p>
<p><code>shuf</code> normally uses a generator that is fine for shuffling. For real passphrases, add <code>--random-source=/dev/urandom</code>.</p>
<h2 id="s-entropy">Entropy</h2>
<p><strong>Entropy</strong> measures surprise, in bits. A fair coin has 1 bit. A byte can have 8 bits at most, when all 256 values are equally likely.</p>
<p><code>ent file</code> measures it:</p>
<pre><code>Entropy = 4.252246 bits per byte.
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Data</th>
<th>Bits per byte</th>
</tr>
</thead>
<tbody><tr>
<td>Normal text</td>
<td>4 to 5</td>
</tr>
<tr>
<td>Programs</td>
<td>5 to 7</td>
</tr>
<tr>
<td>Compressed or encrypted data, random bytes</td>
<td>nearly 8</td>
</tr>
</tbody></table></div>
<p>Analysts use this to find encrypted or packed files. A program that suddenly has 7.9 has probably something hidden in it. A folder where all documents jump to 8.0 has perhaps been encrypted by ransomware. A small file always stays a little below 8, because it cannot contain every byte equally often.</p>
<p>But look out. <code>ent</code> only counts how often each byte comes. The file <code>0, 1, 2, 3, ... 255, 0, 1, 2...</code> gets the perfect result of 8.000000, and everybody can say what comes next. Statistics can show that data is <strong>bad</strong>. They can never prove that it is good.</p>
<p>The <strong>Noise Viewer</strong> helps the eye. It has three views:</p>
<ul>
<li><strong>Picture</strong>: every byte is a dot. Patterns become stripes.</li>
<li><strong>Bars</strong>: how often does each byte come?</li>
<li><strong>Pairs</strong>: each byte and the one after it make a dot. If the next byte depends on the last one, you see lines.</li>
</ul>
<h2 id="s-a-secret-from-the-clock">A secret from the clock</h2>
<p>Many programs make a &quot;random&quot; token like this:</p>
<pre><code>date +%s | sha256sum
</code></pre>
<p>The result looks wild. But there is nothing secret in it. <code>date +%s</code> is the number of seconds since 1 January 1970, and an attacker has a clock too. If the attacker knows the second, there is one possibility. If they know only the hour, there are 3600. A hash mixes well, but it does not add any randomness.</p>
<p>To calculate the second for a time: <code>date -d &quot;2026-11-18 08:12:30&quot; +%s</code>.</p>
<p>The repair is one line: <code>openssl rand -hex 16</code>.</p>
<h2 id="s-how-many-bits">How many bits?</h2>
<p>The strength of a secret is the number of possibilities. We count it in bits: n bits mean 2^n possibilities.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Secret</th>
<th>Possibilities</th>
<th>Bits</th>
</tr>
</thead>
<tbody><tr>
<td>Coin</td>
<td>2</td>
<td>1</td>
</tr>
<tr>
<td>PIN with 4 digits</td>
<td>10,000</td>
<td>13.3</td>
</tr>
<tr>
<td>8 random small letters</td>
<td>209 billion</td>
<td>37.6</td>
</tr>
<tr>
<td>6 random words out of 7776</td>
<td>2.2 × 10^23</td>
<td>77.5</td>
</tr>
<tr>
<td>AES-128 key</td>
<td>3.4 × 10^38</td>
<td>128</td>
</tr>
</tbody></table></div>
<p>Every bit doubles the work. This only counts for secrets made by chance. A password that a person thought of has far fewer bits than its length suggests, because people like the same words.</p>
<p><strong>Dice words</strong> are the easy way to a strong passphrase: five dice choose one of 7776 words, six times. In this lab, <code>/usr/share/dict/dice.txt</code> holds 7776 made-up words. The guessing starts to be hopeless at about 80 bits. Keys for encryption have 128 or 256.</p>
<h2 id="s-used-only-once">Used only once</h2>
<p>Some random numbers do not have to be secret, but they must never come twice.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Salt</strong></td>
<td>Makes equal passwords look different, lab 5</td>
</tr>
<tr>
<td><strong>IV</strong></td>
<td>The start value of a cipher, lab 8</td>
</tr>
<tr>
<td><strong>Nonce</strong></td>
<td>A &quot;number used once&quot;, for ciphers and protocols</td>
</tr>
</tbody></table></div>
<p><code>sort file | uniq -d</code> finds the lines that come more than once.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man4/random.4.html" target="_blank" rel="noopener noreferrer">random(4), the Linux manual</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/90/a/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-90A, random number generation</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cryptographic Storage Cheat Sheet</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"lava",title:"A wall of lava lamps",story:"In the lobby of a big internet company in San Francisco stands a wall with about 100 lava lamps. A camera films them, and the picture feeds the random numbers of the servers. Visitors who stand in front of it are part of the noise too.",clue:"Which old lamp makes good random numbers? Say its name in the terminal.",when:"tried(/lava/i)",link:["Randomness 101: LavaRand in production","https://blog.cloudflare.com/randomness-101-lavarand-in-production/"],clueHtml:"Which old lamp makes good random numbers? Say its name in the terminal."},{id:"million",title:"A book without a plot",story:"In 1955, the RAND Corporation printed a book with a million random digits, made by a kind of electronic roulette wheel. Scientists opened it at any page. It is still sold today, and the reviews on the internet are much better reading than the book.",clue:"Make a million random digits. Or start with the number itself: shuffle the range 1-1000000.",when:"tried(/shuf .*1000000|rand .*1000000/)",link:["A Million Random Digits","https://en.wikipedia.org/wiki/A_Million_Random_Digits_with_100,000_Normal_Deviates"],clueHtml:"Make a million random digits. Or start with the number itself: shuffle the range 1-1000000."},{id:"roulette",title:"26 times black",story:"On 18 August 1913, the ball in a casino in Monte Carlo fell on black 26 times in a row. People lost millions, because they were sure that red had to come now. The ball has no memory. Good random numbers do not have one either.",clue:"Ask chance for red or black, with `shuf -e`.",when:"tried(/shuf .*\\b(red|black)\\b.*\\b(red|black)\\b/i)",link:["The gambler's fallacy","https://en.wikipedia.org/wiki/Gambler%27s_fallacy"],clueHtml:"Ask chance for red or black, with <code>shuf -e</code>."}]},{schema_version:1,id:"04-hashing",title:"Hashes: fingerprints of data",summary:"Give every file a fingerprint, notice the smallest change, check a download, and see why MD5 is finished.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["hash","sha256","md5","collision","integrity"],objectives:["Explain what a hash function promises","Create and check lists of checksums","Verify a download","Explain collisions and why MD5 and SHA-1 are out of use"],standards:{mitre_attack:["T1565.001","T1036"],cwe:["CWE-328","CWE-353","CWE-354"],nist:["FIPS 180-4","FIPS 202"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/hashing",apps:["terminal","avalanche","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From Lily",body:"A customer paid 59 for a crane hour. Our price is 95. Somebody must have changed a file. Can you find out which one?",icon:"avalanche"},crypto:{make:[{bin:"/home/learner/hashing/contract-a.bin",hex:"d131dd02c5e6eec4693d9a0698aff95c2fcab58712467eab4004583eb8fb7f8955ad340609f4b30283e488832571415a085125e8f7cdc99fd91dbdf280373c5bd8823e3156348f5bae6dacd436c919c6dd53e2b487da03fd02396306d248cda0e99f33420f577ee8ce54b67080a80d1ec69821bcb6a8839396f9652b6ff72a70"},{bin:"/home/learner/hashing/contract-b.bin",hex:"d131dd02c5e6eec4693d9a0698aff95c2fcab50712467eab4004583eb8fb7f8955ad340609f4b30283e4888325f1415a085125e8f7cdc99fd91dbd7280373c5bd8823e3156348f5bae6dacd436c919c6dd53e23487da03fd02396306d248cda0e99f33420f577ee8ce54b67080280d1ec69821bcb6a8839396f965ab6ff72a70"},{bin:"/home/learner/hashing/download/mirror-a/tidesync-4.2.run",hex:"789b34caf54f2e220acd941e71b88d5836866d0d858b63549e94be2cacc67f5b7ef28f2d9903959f63d3d893dce752779c84162917ec8ff1af4a6422d367e18d5eb6dfa465a5331f758e793ea95a94eb0d15b62a92a709a593a44ed2279662e3954580c351a904ba16e856bab99431e06ad96a3a1e1f1c564c14fb7fa4123e95d166f4677be0d2fb1270d7e37fdb6eff60101282817c6a76d58548a61aa13bce14fdc62fdc6b54ac97f1a1d76e89adc8fe268f6116ca41891e55edf1cec76f016c5006833bcac3711b6752a9f1e10d281139fa834715b9280598b1262be8c3699fc677f9cc30273abbded4e322649af5d83c55be535a4ca7fdad840256029f3d38f9f7267dd296b6755c001ba0ef9ce1e2c84880b9ae44dd2a495a92be65b32f27ce5ba8bea759990b0a2db732515dfd273b58f5719bcf79fa719ebc75a7e7cccda091e0d206805eeabacec60e4b22eab19f2e84f771f4214c7a2399431853cb86097d50316910a2293e8a1f93584cd44229ba014fd24e6e98f722c0565383c89bcda857c61fd80e8e099b4e2b503b07767604f45ee7c2ac586036f3b69cd3136c829df4ad2a78a13513a5f3b4295a16ff7f136624ac469d3b0024738c091105f44a6db87fb098c6ce1158d3fc2098906adfa4596d09f5df8da9d0d1a46b838f2c0fce869343a02c542f6c816eff3aae04e968552f7d303aa1974d265b0d5c698611a6a8ba53576e191b521d86fc356646c8f5fda5b9dccf12135c4eb7709779ba63b0c4ba397261b25e6c0a0d3c6197a4fe159cc95347c0edb3b602e445e50fd66c3aa9971b28f6521f5c7baa0a0bc3df764615445d9277dea0be57b0b084ab104dbb64fdf13d25645149471ab129184c5a861d97f38f6bf1901f4793d51701b1b82466dd28d9109165645867292f050195d9212fad56661f1f2147df4535a6ad8d443c240250168bd99bb74eb9e97ee757f70d6385e7aa529b52a1"},{bin:"/home/learner/hashing/download/mirror-b/tidesync-4.2.run",hex:"789b34caf54f2e220acd941e71b88d5836866d0d858b63549e94be2cacc67f5b7ef28f2d9903959f63d3d893dce752779c84162917ec8ff1af4a6422d367e18d5eb6dfa465a5331f758e793ea95a94eb0d15b62a92a709a593a44ed2279662e3954580c351a904ba16e856bab99431e06ad96a3a1e1f1c564c14fb7fa4123e95d166f4677be0d2fb1270d7e37fdb6eff60101282817c6a76d58548a61aa13bce14fdc62fdc6b54ac97f1a1d76e89adc8fe268f6116ca41891e55edf1cec76f016c5006833bcac3711b6752a9f1e10d281139fa834715b9280598b1262be8c3699fc677f9cc30273abbded4e322649af5d83c55be535a4ca7fdad840256029f3d38f9f7267dd296b6755c001ba0ef9ce1e2c84880b9ae44dd2a495a92be65b32f27ce5ba8bea759990b0a2db732515dfd273b58f5719bcf79fa719ebc75a7e7cccda091e0d206805eeabacec60e4f22eab19f2e84f771f4214c7a2399431853cb86097d50316910a2293e8a1f93584cd44229ba014fd24e6e98f722c0565383c89bcda857c61fd80e8e099b4e2b503b07767604f45ee7c2ac586036f3b69cd3136c829df4ad2a78a13513a5f3b4295a16ff7f136624ac469d3b0024738c091105f44a6db87fb098c6ce1158d3fc2098906adfa4596d09f5df8da9d0d1a46b838f2c0fce869343a02c542f6c816eff3aae04e968552f7d303aa1974d265b0d5c698611a6a8ba53576e191b521d86fc356646c8f5fda5b9dccf12135c4eb7709779ba63b0c4ba397261b25e6c0a0d3c6197a4fe159cc95347c0edb3b602e445e50fd66c3aa9971b28f6521f5c7baa0a0bc3df764615445d9277dea0be57b0b084ab104dbb64fdf13d25645149471ab129184c5a861d97f38f6bf1901f4793d51701b1b82466dd28d9109165645867292f050195d9212fad56661f1f2147df4535a6ad8d443c240250168bd99bb74eb9e97ee757f70d6385e7aa529b52a1"}]},files:[{path:"/home/learner/hashing/letter.txt",content:`Dear Tidewater team,
the price for berth 4 is 18,400 for the whole year.
Best wishes, Lily Bright
`,age:3},{path:"/home/learner/hashing/shipping/plan.txt",content:`Monday: berth 2
Tuesday: berth 4
Wednesday: closed
`,age:4},{path:"/home/learner/hashing/shipping/rates.csv",content:`service,price
berth per day,240
crane per hour,59
water,12
`,age:5},{path:"/home/learner/hashing/shipping/contacts.txt",content:`Harbour office 555-0142
Tug 555-0177
Pilot 555-0163
`,age:6},{path:"/home/learner/hashing/shipping/rules.txt",content:`No smoking near the fuel pier.
Wear your helmet.
`,age:7},{path:"/home/learner/hashing/shipping/SHA256SUMS",content:`0a634135b5551d7c6e1c8fdd62cff390733a889c85e11dd3ae3207b6c5ac1bab  plan.txt
3cd4bc4015f07076cd7748b3531bdc130e3853852a0a8f82826ecc211000980b  rates.csv
816cc7dcabcb1a94be28441840808e739cbd2d27fc8f08c30eecf9b1c0e09a64  contacts.txt
85f803b90a654018d427b014ed1f1896b15f94f02eb6a578614104c21c6280d0  rules.txt
`,age:8},{path:"/home/learner/hashing/archive/2019-03.txt",content:`Storm on the 11th. Two fenders lost at pier 1.
`,age:9},{path:"/home/learner/hashing/archive/2019-07.txt",content:`Regatta weekend. All berths full.
`,age:10},{path:"/home/learner/hashing/archive/2020-01.txt",content:`New crane arrives. Test run on Thursday.
`,age:11},{path:"/home/learner/hashing/archive/2021-09.txt",content:`Pier 3 closed for repairs until October.
`,age:12},{path:"/home/learner/hashing/archive/2022-05.txt",content:`Storm on the 11th. Two fenders lost at pier 1.
`,age:13},{path:"/home/learner/hashing/archive/2023-12.txt",content:`Quiet month. The office closes on the 23rd.
`,age:14},{path:"/home/learner/hashing/download/website.txt",content:`TideSync 4.2 for Linux

SHA-256 of tidesync-4.2.run:
67542ccb7a29f232aabdba05156d23969e786bb732b80c44d572e772442343e7
`,age:15},{path:"/home/learner/hashing/gate.hash",content:`b6cb293891dd62748d85aa2e00eb97e267870905edefdfe53a2ea0f3da49e88d
`,age:16}]},checks:[{id:"sum",title:"Make the SHA-256 hash of `letter.txt`. What are its first 8 characters?",type:"answer_submitted",prompt:"First 8 characters",accept:["fa8a5379","fa8a537990d92250d8d7b154a82f780057a8dd236aa4ed992eb5d9dac697d60f"],see:{t:"What a hash is",id:"s-what-a-hash-is"},near:[{k:"cmd",re:"^md5sum",fl:"",html:"That is MD5. Use <code>sha256sum</code>."}],hints:["The name of the command is the name of the hash, with <code>sum</code> at the end.","<code>sha256sum letter.txt</code>","The first 8 characters are <strong>fa8a5379</strong>."],learnHtml:"A <strong>hash</strong> turns any data into a short number. It is like a fingerprint: small, but it belongs to exactly this file. The same file gives the same hash on every computer in the world.",answer:{v:"fa8a5379"},titleHtml:"Make the SHA-256 hash of <code>letter.txt</code>. What are its first 8 characters?"},{id:"len",title:"Hash a single letter, and then a whole file. How many hex digits does a SHA-256 hash always have?",type:"answer_submitted",prompt:"Number of digits",accept:["64"],see:{t:"What a hash is",id:"s-what-a-hash-is"},near:[{k:"ans",v:"256",html:"256 bits, yes. Each hex digit holds 4 bits, so how many digits?"},{k:"ans",v:"65",html:"You counted the new line too. Remove it with <code>tr -d &#39;\\n&#39;</code>."}],hints:["Try something tiny: <code>echo a | sha256sum</code>. Compare the length with the last hash.","Count them by machine: <code>echo a | sha256sum | cut -d&#39; &#39; -f1 | tr -d &#39;\\n&#39; | wc -c</code>.","It is always <strong>64</strong>, which are 256 bits."],learnHtml:"The length says nothing about the data. That is useful: a hash of a film fits on a sticky note. It is also how you recognise a hash. 64 hex digits are probably SHA-256.",answer:{v:"64"},titleHtml:"Hash a single letter, and then a whole file. How many hex digits does a SHA-256 hash always have?"},{id:"flip",title:"In the Hash Viewer, flip five different bits of the message, one after the other",type:"simulated_state",condition:"hash.flips >= 5",see:{t:"One bit changes everything",id:"s-one-bit-changes-everything"},near:[{k:"if",cond:"hash.flips >= 1",html:"Good. Go on with other bits. You need five in all."}],hints:["Open the <strong>Hash Viewer</strong> with the blue icon. The rows of 0 and 1 are your message.","Click any 0 or 1. The orange dots below are the bits of the hash that changed.","Click five different ones, and read the blue line each time."],learnHtml:"Now look inside. The Hash Viewer shows your message as bits. One click changes a single bit, as small as a change can be. Watch what the hash does.",answer:{steps:["Click five different ones, and read the blue line each time."]},titleHtml:"In the Hash Viewer, flip five different bits of the message, one after the other"},{id:"half",title:"How many of the 256 bits of the hash change then, roughly?",type:"answer_submitted",prompt:"Number of bits",accept:["128","/^1[1-4]\\d$/","half","about half","50%"],see:{t:"One bit changes everything",id:"s-one-bit-changes-everything"},near:[{k:"ans",v:"256",html:"All of them would be a pattern too. Read the blue line."},{k:"ans",v:"1",html:"One bit of the message, but how many of the hash?"}],hints:["Read the blue line for each of your clicks. The numbers are close together.","A coin for every bit means one half.","About <strong>128</strong> of 256."],learnHtml:"It is never one bit, and never all of them. A good hash behaves as if a coin was thrown for each bit. That is why similar files do not have similar hashes.",answer:{v:"128"},titleHtml:"How many of the 256 bits of the hash change then, roughly?"},{id:"check",title:"Lily keeps a list of checksums in `shipping`. Check the files against it. Which one was changed?",type:"answer_submitted",prompt:"File",accept:["rates.csv","shipping/rates.csv","rates"],see:{t:"Check a list of files",id:"s-check-a-list-of-files"},near:[{k:"cmd",re:"^sha256sum -c shipping\\/",fl:"",html:"The list has names without folders, so the command looks in the wrong place. First <code>cd shipping</code>."},{k:"cmd",re:"^sha256sum SHA256SUMS",fl:"",html:"That makes a hash of the list. To check the files in it, add <code>-c</code>."}],hints:["The files are in <code>shipping</code>. Go there first, because the list contains only names.","The option is <code>-c</code>, for check.","<code>cd shipping</code>, then <code>sha256sum -c SHA256SUMS</code>. It says that <strong>rates.csv</strong> has FAILED."],learnHtml:"Lily made a list when the files were right. The command can read this list, calculate every hash again and compare. So you find a change even if the size and the date look the same.",answer:{v:"rates.csv"},titleHtml:"Lily keeps a list of checksums in <code>shipping</code>. Check the files against it. Which one was changed?"},{id:"list",title:"Make such a list for the six text files in `archive`. Call it `archive/SHA256SUMS`",type:"simulated_state",condition:"has(/home/learner/hashing/archive/SHA256SUMS, /^([0-9a-f]{64} [ *]\\S*20\\d\\d-\\d\\d\\.txt\\n){6}$/)",see:{t:"Check a list of files",id:"s-check-a-list-of-files"},near:[{k:"if",cond:"has(/home/learner/hashing/archive/SHA256SUMS, /SHA256SUMS$/m)",html:"The list contains itself, because <code>*</code> found it as well. Use <code>*.txt</code>."},{k:"if",cond:"exists(/home/learner/hashing/archive/SHA256SUMS)",html:"The list is there, but it does not have the six lines yet. Is every <code>.txt</code> file in it?"},{k:"cmd",re:"^md5sum",fl:"",html:"Take <code>sha256sum</code>. MD5 is not safe any more."}],hints:["Go to <code>archive</code>, and make the hashes of all <code>.txt</code> files with one command.","The arrow writes them into a file: <code>&gt; SHA256SUMS</code>.","<code>cd ~/hashing/archive</code>, then <code>sha256sum *.txt &gt; SHA256SUMS</code>"],learnHtml:"Do the same for the archive, before somebody changes it too. Keep such a list in another place. Whoever can change the files can also change a list that lies beside them.",answer:{cmds:["cd ~/hashing/archive","sha256sum *.txt > SHA256SUMS","cd .."]},titleHtml:"Make such a list for the six text files in <code>archive</code>. Call it <code>archive/SHA256SUMS</code>"},{id:"dup",title:"Two files in `archive` have the same content. One is `2019-03.txt`. What is the name of the other one?",type:"answer_submitted",prompt:"File",accept:["2022-05.txt","2022-05","archive/2022-05.txt"],see:{t:"Find equal files",id:"s-find-equal-files"},near:[{k:"ans",v:"2019-03.txt",html:"That is the one you know. What is the name of its twin?"},{k:"cmd",re:"uniq -d$",fl:"",html:"<code>uniq</code> compares whole lines, and the names differ. <code>-w64</code> compares only the hash."}],hints:["Equal files have equal hashes. Make the list, and put equal ones side by side.","<code>sort</code> does that. You can compare the first column by eye, there are only six.","<code>cd archive</code>, <code>sha256sum *.txt | sort | uniq -w64 -D</code> shows 2019-03.txt and <strong>2022-05.txt</strong>."],learnHtml:"A copy under another name looks like a different file, but not to a hash. Backup programs use this to save each content only once. Investigators use it to find a known file on a disk with a million files.",answer:{v:"2022-05.txt"},titleHtml:"Two files in <code>archive</code> have the same content. One is <code>2019-03.txt</code>. What is the name of the other one?"},{id:"dl",title:"You downloaded a program twice. The maker's website shows the right hash. Which mirror gave you the real file?",type:"answer_submitted",prompt:"Mirror",accept:["mirror-b","b","mirror b"],see:{t:"Check a download",id:"s-check-a-download"},near:[{k:"ans",v:"mirror-a",html:"Compare again, all the way. Which of the two is equal to the number on the website?"}],hints:["Read <code>download/website.txt</code>. Then make the hash of both files.","<code>sha256sum download/*/*.run</code> shows both, one under the other.","The hash from the website belongs to the file from <strong>mirror-b</strong>."],learnHtml:"A <strong>mirror</strong> is a server that offers copies of downloads. You have to trust it, unless you check. The maker shows the right hash on the website. One of your two files does not match, and you should never start that one.",answer:{v:"mirror-b"},titleHtml:"You downloaded a program twice. The maker&#39;s website shows the right hash. Which mirror gave you the real file?"},{id:"md5",title:"Now `contract-a.bin` and `contract-b.bin`. Compare their MD5 hashes. How do both of them start? 6 characters",type:"answer_submitted",prompt:"First 6 characters",accept:["790540","79054025255fb1a26e4bc422aef54eb4"],see:{t:"Collisions",id:"s-collisions"},near:[{k:"cmd",re:"^sha256sum contract",fl:"",html:"That is for the next task. Take <code>md5sum</code> here."}],hints:["The command is <code>md5sum</code>, and it takes several files.","<code>md5sum contract-a.bin contract-b.bin</code>","Both start with <strong>790540</strong>."],learnHtml:"<strong>MD5</strong> was the standard for years, and you still find it everywhere. In 2004, researchers published two different blocks of data with the same MD5 hash. These are the original ones.",answer:{v:"790540"},titleHtml:"Now <code>contract-a.bin</code> and <code>contract-b.bin</code>. Compare their MD5 hashes. How do both of them start? 6 characters"},{id:"differ",title:"Prove that the two contracts are not the same, with `cmp` or with a better hash",type:"simulated_state",condition:"tried(/^(cmp|diff)\\b.*contract-[ab]\\.bin.*contract-[ab]\\.bin/) || typed(/^(sha(224|256|384|512)sum|b2sum|openssl (dgst )?-?sha).*contract-(a\\.bin.*contract-b\\.bin|b\\.bin.*contract-a\\.bin|[*?])/) || typed(/^(sha(224|256|384|512)sum|b2sum) .*(contract\\*|\\*\\.bin)/) || typed(/^sha(224|256|384|512)sum .*contract-a/) && typed(/^sha(224|256|384|512)sum .*contract-b/)",see:{t:"Collisions",id:"s-collisions"},near:[{k:"cmd",re:"^sha1sum",fl:"",html:"They differ here. But SHA-1 has been broken since 2017. Take <code>sha256sum</code>."}],hints:["Compare the bytes with <code>cmp</code>, or make a hash that is not broken.","<code>cmp contract-a.bin contract-b.bin</code> finds the first different byte.","<code>sha256sum contract-a.bin contract-b.bin</code> gives two different hashes."],learnHtml:"Equal MD5, so equal files? No. This pair is a <strong>collision</strong>. Somebody who trusts MD5 would accept the wrong contract. A good hash still tells them apart.",answer:{cmds:["sha256sum contract-a.bin contract-b.bin"]},titleHtml:"Prove that the two contracts are not the same, with <code>cmp</code> or with a better hash"},{id:"coll",title:"In the Hash Viewer, tab **Short hashes**: find any two messages with the same 24-bit hash",type:"simulated_state",condition:"hash.collision == 24 || hash.collision == 28",see:{t:"The birthday problem",id:"s-the-birthday-problem"},near:[{k:"if",cond:"hash.collision >= 12",html:"Found, but with fewer bits. Choose 24 bits and search again."}],hints:["Hash Viewer, tab <strong>Short hashes</strong>. Choose 24 bits.","Press <strong>Find any two that are equal</strong>.","24 bits have 16 million possible values, but the search needs only about 5000 tries."],learnHtml:"SHA-256 has no known collision. But you can make it weak: the viewer cuts it after a few bits. Now you see how the length protects. Finding <strong>any</strong> two equal hashes is much easier than you would think.",answer:{steps:["24 bits have 16 million possible values, but the search needs only about 5000 tries."]},titleHtml:"In the Hash Viewer, tab <strong>Short hashes</strong>: find any two messages with the same 24-bit hash"},{id:"pre",title:"Now find a message for one **given** hash, with only 16 bits. Watch how many tries it takes",type:"simulated_state",condition:"hash.preimage >= 16",see:{t:"The birthday problem",id:"s-the-birthday-problem"},near:[{k:"if",cond:"hash.preimage == 12",html:"Found with 12 bits. Do it with 16."}],hints:["Set the bits to 16. The other button is for this.","Press <strong>Find one that fits a given hash</strong>.","It takes about 65,000 tries, while any two equal ones need only about 320. With 256 bits, neither is possible."],learnHtml:"Now the harder question. The hash is given, and you need a message that fits it. An attacker who wants to replace <strong>your</strong> file has to do this. Compare the number of tries with the last task.",answer:{steps:["It takes about 65,000 tries, while any two equal ones need only about 320.","With 256 bits, neither is possible."]},titleHtml:"Now find a message for one <strong>given</strong> hash, with only 16 bits. Watch how many tries it takes"},{id:"gate",title:"`gate.hash` is the SHA-256 hash of the gate code, three digits. Find the code",type:"answer_submitted",prompt:"Code",accept:["472"],see:{t:"Small secrets do not hide",id:"s-small-secrets-do-not-hide"},near:[{k:"cmd",re:"for .*echo \\$\\w+ *\\| *sha256sum",fl:"",html:"<code>echo</code> adds a new line, so every hash is another one. Use <code>printf %s</code> or <code>echo -n</code>."},{k:"cmd",re:"seq 0 999|\\{0\\.\\.999\\}",fl:"",html:"Codes such as 007 have leading zeros. <code>seq -w 0 999</code> prints them."}],hints:["Make the hash of every code from 000 to 999, and compare it with the one in the file. A loop does that.","<code>seq -w 0 999</code> counts with leading zeros. <code>printf %s</code> prints a code without a new line. Then let <code>grep</code> look for the hash from the file.","<code>for c in $(seq -w 0 999); do printf %s $c | sha256sum | grep -q $(cat gate.hash) &amp;&amp; echo $c; done</code> prints <strong>472</strong>."],learnHtml:"A guard stored only the hash of the gate code, to be safe. Going backwards is impossible. But there are only 1000 codes, so you go forwards with all of them. This is how leaked password lists are opened too.",answer:{v:"472"},titleHtml:"<code>gate.hash</code> is the SHA-256 hash of the gate code, three digits. Find the code"}],flags:[],quiz:[{id:"q1",prompt:"What does it mean that a hash is one-way?",options:["It can be sent to others, but not received","It gives the same result only on one computer","You cannot calculate the data from the hash","It can be calculated only once for each file"],correct:2,explanation:"You can only guess the data, hash the guess and compare. That is why small secrets such as a PIN are still found.",promptHtml:"What does it mean that a hash is one-way?",optionsHtml:["It can be sent to others, but not received","It gives the same result only on one computer","You cannot calculate the data from the hash","It can be calculated only once for each file"],explHtml:"You can only guess the data, hash the guess and compare. That is why small secrets such as a PIN are still found."},{id:"q2",prompt:"Two different files have the same hash. What is this called?",options:["A nonce","A collision","A backup","A salt"],correct:1,explanation:"There must be collisions, because there are more files than hashes. For a good hash, nobody can find one.",promptHtml:"Two different files have the same hash. What is this called?",optionsHtml:["A nonce","A collision","A backup","A salt"],explHtml:"There must be collisions, because there are more files than hashes. For a good hash, nobody can find one."},{id:"q3",prompt:"A website shows a download and its hash on the same page. An attacker controls the page. What is the hash worth?",options:["Nothing, because he can replace the hash too","It still proves that the file is genuine","It proves it for files under 1 MB","It proves who has written the file"],correct:0,explanation:"It then only finds damage by accident. Against an attacker you need a signature, lab 12, or the hash from another place.",promptHtml:"A website shows a download and its hash on the same page. An attacker controls the page. What is the hash worth?",optionsHtml:["Nothing, because he can replace the hash too","It still proves that the file is genuine","It proves it for files under 1 MB","It proves who has written the file"],explHtml:"It then only finds damage by accident. Against an attacker you need a signature, lab 12, or the hash from another place."},{id:"q4",prompt:"Which hash do you choose for a new project today?",options:["SHA-1","CRC32","SHA-256","MD5, because it is fast"],correct:2,explanation:"SHA-256, SHA-3 and BLAKE2 are fine. MD5 and SHA-1 are broken. CRC32 finds errors on a cable, but was never made against attackers.",promptHtml:"Which hash do you choose for a new project today?",optionsHtml:["SHA-1","CRC32","SHA-256","MD5, because it is fast"],explHtml:"SHA-256, SHA-3 and BLAKE2 are fine. MD5 and SHA-1 are broken. CRC32 finds errors on a cable, but was never made against attackers."},{id:"q5",prompt:"Finding two equal hashes of 24 bits takes only about 5000 tries. Why not 16 million?",options:["SHA-256 has a weakness in its first bits","24 bits have only 5000 possible values","Each new hash is compared with all earlier ones","The computer had luck with its first message"],correct:2,explanation:"This is the birthday problem: in a room of 23 people, two probably share a birthday. The number of pairs grows much faster than the number of people.",promptHtml:"Finding two equal hashes of 24 bits takes only about 5000 tries. Why not 16 million?",optionsHtml:["SHA-256 has a weakness in its first bits","24 bits have only 5000 possible values","Each new hash is compared with all earlier ones","The computer had luck with its first message"],explHtml:"This is the birthday problem: in a room of 23 people, two probably share a birthday. The number of pairs grows much faster than the number of people."}],groups:[{title:"Fingerprints",checks:["sum","len","flip","half"]},{title:"Check files",checks:["check","list","dup","dl"]},{title:"Broken fingerprints",checks:["md5","differ","coll","pre"]},{title:"Small secrets",checks:["gate"]}],walk:`<ol>
<li><code>sha256sum letter.txt</code>: fa8a5379...</li>
<li><code>echo a | sha256sum</code>: 64 digits, always</li>
<li>Hash Viewer: click five different bits</li>
<li>About 128 of 256, a half</li>
<li><code>cd shipping</code>, <code>sha256sum -c SHA256SUMS</code>: rates.csv</li>
<li><code>cd ../archive</code>, <code>sha256sum *.txt &gt; SHA256SUMS</code></li>
<li><code>sha256sum *.txt | sort | uniq -w64 -D</code>: 2022-05.txt</li>
<li>Compare <code>sha256sum download/*/*.run</code> with <code>download/website.txt</code>: mirror-b</li>
<li><code>md5sum contract-a.bin contract-b.bin</code>: 790540...</li>
<li><code>sha256sum contract-a.bin contract-b.bin</code>: different</li>
<li>Hash Viewer, Short hashes, 24 bits, Find any two</li>
<li>16 bits, Find one that fits</li>
<li>Try all codes from 000 to 999: 472</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a hash function promises, and what it does not</li>
<li>How to check files and downloads</li>
<li>What a collision is, and why MD5 and SHA-1 are finished</li>
<li>Why the hash of a small secret is no protection</li>
</ul>
<h2 id="s-what-a-hash-is">What a hash is</h2>
<p>A <strong>hash function</strong> reads data of any size and gives back a short, fixed number of bits. The result is called hash, digest, checksum or fingerprint.</p>
<pre><code>$ echo -n ship | sha256sum
</code></pre>
<p>A good one, such as SHA-256, promises four things:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Promise</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Always the same</td>
<td>The same data gives the same hash, on every computer</td>
</tr>
<tr>
<td>Fixed length</td>
<td>One letter or a whole film: always 256 bits, which are 64 hex digits</td>
</tr>
<tr>
<td><strong>One-way</strong></td>
<td>From the hash, nobody can calculate the data</td>
</tr>
<tr>
<td><strong>Collision resistant</strong></td>
<td>Nobody can find two different files with the same hash</td>
</tr>
</tbody></table></div>
<p>There is no key. Everybody can calculate the hash of everything. A hash is not encryption, and you cannot &quot;decrypt&quot; it.</p>
<h2 id="s-one-bit-changes-everything">One bit changes everything</h2>
<p>Change one single bit of the data, and about half of the bits of the hash change, in no order. This is the <strong>avalanche effect</strong>. So two similar files never have similar hashes. It also means that you cannot come closer to an answer step by step. A guess is right, or completely wrong.</p>
<p>The <strong>Hash Viewer</strong> shows this. Click a bit of the message, and watch the orange dots.</p>
<p>Do not forget the invisible new line: <code>echo ship</code> and <code>echo -n ship</code> have completely different hashes.</p>
<h2 id="s-the-commands">The commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Hash</th>
<th>Digits</th>
<th>Today</th>
</tr>
</thead>
<tbody><tr>
<td><code>md5sum</code></td>
<td>MD5 (1992)</td>
<td>32</td>
<td>Broken since 2004</td>
</tr>
<tr>
<td><code>sha1sum</code></td>
<td>SHA-1 (1995)</td>
<td>40</td>
<td>Broken since 2017</td>
</tr>
<tr>
<td><code>sha256sum</code></td>
<td>SHA-256 (2001)</td>
<td>64</td>
<td>The normal choice</td>
</tr>
<tr>
<td><code>sha512sum</code></td>
<td>SHA-512 (2001)</td>
<td>128</td>
<td>Good</td>
</tr>
<tr>
<td><code>b2sum</code></td>
<td>BLAKE2 (2012)</td>
<td>128</td>
<td>Good and fast</td>
</tr>
<tr>
<td><code>openssl dgst -sha3-256</code></td>
<td>SHA-3 (2015)</td>
<td>64</td>
<td>Good, built in a completely different way</td>
</tr>
</tbody></table></div>
<h2 id="s-check-a-list-of-files">Check a list of files</h2>
<p><code>sha256sum</code> can write a list, and check it later.</p>
<pre><code>sha256sum *.txt &gt; SHA256SUMS
sha256sum -c SHA256SUMS
</code></pre>
<p>Each line of the list has the hash, two spaces, and the name. <code>-c</code> reads the list, calculates every hash again, and says <code>OK</code> or <code>FAILED</code>. With <code>--quiet</code>, it shows only the bad ones.</p>
<p>A trap: <code>sha256sum * &gt; SHA256SUMS</code> puts the list itself into the list, because the shell creates the file before the command starts. Its hash can never be right. Choose the files with a pattern such as <code>*.txt</code>.</p>
<p>Security tools work like this too. A program for <strong>file integrity monitoring</strong> remembers the hashes of all system files, and gives an alarm when one changes. Virus scanners share the hashes of known malware.</p>
<h2 id="s-find-equal-files">Find equal files</h2>
<p>Equal content, equal hash, whatever the names are. Sort the list, and the equal ones stand side by side:</p>
<pre><code>sha256sum *.txt | sort | uniq -w64 -D
</code></pre>
<p><code>-w64</code> compares only the first 64 characters, the hash. <code>-D</code> shows all lines that have a twin.</p>
<h2 id="s-check-a-download">Check a download</h2>
<p>Many projects show the hash of a program next to the download. After the download, calculate it yourself and compare the whole number, not only the first digits:</p>
<pre><code>echo &quot;THE-HASH  file.run&quot; | sha256sum -c
</code></pre>
<p>This finds files that were damaged or exchanged on the way, for example on a mirror server. But if the attacker controls the page itself, they change the file and the hash. Then you need a <strong>signature</strong>, which comes in lab 12.</p>
<h2 id="s-collisions">Collisions</h2>
<p>There are endlessly many files, but only 2^256 hashes. So somewhere, two files have the same one. That is a <strong>collision</strong>. The promise is only that nobody can find it.</p>
<p>For MD5, this promise is broken. In 2004, Xiaoyun Wang and her team showed two different blocks of data with the same MD5 hash. You have them in this lab. Today a normal computer makes such pairs in seconds. For SHA-1, it happened in 2017. An attacker can prepare two contracts, a good one and a bad one, with the same hash. You check the good one, and get the other.</p>
<p>Can you use MD5 to notice a damaged file? Yes, against accidents. Against people, no.</p>
<h2 id="s-the-birthday-problem">The birthday problem</h2>
<p>How long does it take to find any two equal hashes? In a room with 23 people, the chance that two share a birthday is already over 50%. Not with you, but any two of them. There are many more pairs than people.</p>
<p>For a hash of n bits it is the same:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Search</th>
<th>Tries needed</th>
</tr>
</thead>
<tbody><tr>
<td>Any two messages with the same hash</td>
<td>about 2^(n/2)</td>
</tr>
<tr>
<td>A message for one given hash</td>
<td>about 2^n</td>
</tr>
</tbody></table></div>
<p>So SHA-256 has 256 bits, but only 128 bits of protection against collisions. That is why hashes are twice as long as keys.</p>
<h2 id="s-small-secrets-do-not-hide">Small secrets do not hide</h2>
<p>A hash is one-way. But if there are only 1000 possible codes, you hash all 1000 of them and compare. This is called a <strong>guessing</strong> or dictionary attack:</p>
<pre><code>for c in $(seq -w 0 999); do printf %s $c | sha256sum; done
</code></pre>
<p>So the hash of a PIN, a phone number or a date of birth hides nothing. Passwords have the same problem. The next lab is about that.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/fips/180-4/upd1/final" target="_blank" rel="noopener noreferrer">FIPS 180-4, the Secure Hash Standard</a></li>
<li><a href="https://csrc.nist.gov/pubs/fips/202/final" target="_blank" rel="noopener noreferrer">FIPS 202, SHA-3</a></li>
<li><a href="https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm" target="_blank" rel="noopener noreferrer">NIST retires SHA-1</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"hash-nothing",title:"The hash of nothing",story:"Even nothing has a fingerprint. For SHA-256 it starts with e3b0c442. Analysts know it by heart. When they see it in a report, somebody has hashed an empty file, or a download that went wrong. It is probably the most common SHA-256 hash in the world.",clue:"What is the SHA-256 hash of nothing at all?",when:"printed(/e3b0c44298fc1c149afbf4c8996fb924/)",link:["SHA-2, with the empty string","https://en.wikipedia.org/wiki/SHA-2"],clueHtml:"What is the SHA-256 hash of nothing at all?"},{id:"own-hash",title:"A picture that knows itself",story:"How can a file contain its own hash? Writing it down changes the file, and so the hash. In 2017, somebody still published an animated GIF that shows its own MD5 hash. The trick needs a whole row of collisions, one for every digit in the picture.",clue:"Make the MD5 hash of a file with the ending `.gif`. It does not even have to exist.",when:"tried(/^md5sum .*\\.gif/)",link:["Hash collisions and how to use them","https://github.com/corkami/collisions"],clueHtml:"Make the MD5 hash of a file with the ending <code>.gif</code>. It does not even have to exist."},{id:"birthdays",title:"23 people in a room",story:"Test it with football. Two teams and a referee are 23 people. In about half of all matches, two people on the pitch share a birthday. At the World Cup of 2014, there were 32 teams with 23 players each, and exactly 16 of them had such a pair.",clue:"How many people make a shared birthday likely? Count them with `seq`.",when:"tried(/^seq (-w )?(1 )?23\\b/)",link:["The birthday paradox at the World Cup","https://www.bbc.com/news/magazine-27835311"],clueHtml:"How many people make a shared birthday likely? Count them with <code>seq</code>."}]},{schema_version:1,id:"05-passwords",title:"How passwords are stored",summary:"Open a leaked password list from the old system in seconds, then store passwords so that the same attack takes years.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["passwords","salt","bcrypt","argon2","john"],objectives:["Recognise password hashes by their looks","Explain what a salt and a cost do","Test the passwords of your own system with a word list","Store passwords with bcrypt and Argon2"],standards:{mitre_attack:["T1110.002","T1003.008"],cwe:["CWE-916","CWE-759","CWE-521"],nist:["SP 800-63B"],owasp:["A02:2021","A07:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/passwords",apps:["terminal","guess","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From Mary",body:"The old booking system must go, and I need a reason that everybody understands. You have my written permission to test the passwords in this folder, and only these.",icon:"guess"},crypto:{make:[{pw:"/home/learner/passwords/old/users.txt",alg:"md5",users:{lily:"harbour",martin:"dragon",mary:"sPq4-vlZ9-tide",paige:"sunshine",tom:"password1",zoe:"harbour"}},{pw:"/home/learner/passwords/new/users.txt",alg:"sha512crypt",users:{lily:"Anchor7",martin:"starwars",paige:"kelp-Ninety-otter-4",zoe:"9wR!e2mmQ-x"}},{pw:"/home/learner/passwords/strong/users.txt",alg:"bcrypt",cost:12,users:{martin:"starwars",zoe:"9wR!e2mmQ-x"}},{pw:"/home/learner/passwords/web/.htpasswd",alg:"apr1",users:{ops:"Quay-Sunday-1"}}]},files:[{path:"/home/learner/passwords/permission.txt",content:`Hash audit, 18 November 2026
Scope: the files in this folder. Nothing else.
Allowed by: Mary Oakley, head of IT
Results go to Mary only. Delete the found passwords afterwards.
`,age:0},{path:"/home/learner/passwords/proposals.txt",content:`pier-moss-violin-tuesday-9
lighthouse
vR7#kd02!mQp
`,age:0}]},checks:[{id:"kind",title:"Look at `old/users.txt`. Which hash is this, without a salt?",type:"answer_submitted",prompt:"Kind of hash",accept:["md5","raw md5","raw-md5"],see:{t:"Recognise the hash",id:"s-recognise-the-hash"},near:[{k:"ans",v:"sha256",html:"SHA-256 has 64 digits. Here are only 32."},{k:"ans",v:"sha1",html:"SHA-1 has 40 digits. Here are only 32."}],hints:["<code>cat old/users.txt</code> shows a name, a colon and hex digits. Count the digits.","32 hex digits are 128 bits. Which well-known hash has this length?","It is <strong>MD5</strong>."],learnHtml:"Before you test anything, find out what you have. The old booking system stored no salt and no method, only the bare hash. Its length gives it away. You saw this length in the last lab.",answer:{v:"md5"},titleHtml:"Look at <code>old/users.txt</code>. Which hash is this, without a salt?"},{id:"same",title:"Without breaking anything: which two people have the same password?",type:"answer_submitted",prompt:"Two names",accept:["lily and zoe","zoe and lily","lily, zoe","zoe, lily","lily zoe","zoe lily"],see:{t:"Salt",id:"s-salt"},near:[{k:"ans",v:"lily",html:"And who has the same one?"},{k:"ans",v:"zoe",html:"And who has the same one?"}],hints:["Look at the hashes, not at the names. Two lines are equal after the colon.","<code>cut -d: -f2 old/users.txt | sort | uniq -d</code> prints the hash that comes twice.","08609bcf... belongs to <strong>lily and zoe</strong>."],learnHtml:"You have not broken anything yet, and still you learn something about two people. Without a salt, the same password always gives the same hash. If one of them falls, so does the other.",answer:{v:"lily and zoe"},titleHtml:"Without breaking anything: which two people have the same password?"},{id:"crack",title:"Test the old list with `john` and its word list. What is the password of martin?",type:"answer_submitted",prompt:"Password",accept:["dragon"],see:{t:"The attack: guess, hash, compare",id:"s-the-attack-guess-hash-compare"},near:[{k:"ans",v:"sunshine",html:"That one belongs to paige."},{k:"ans",v:"harbour",html:"That one belongs to lily and zoe."},{k:"cmd",re:"^john --format=(md5|MD5) ",fl:"",html:"The format for a bare MD5 hash is called <code>raw-md5</code>."},{k:"prog",name:"john"}],hints:["The command needs the format and the file.","<code>john --format=raw-md5 old/users.txt</code>","The password stands on the left, the name in brackets. martin has <strong>dragon</strong>."],learnHtml:"You have written permission for this folder, so test it. <code>john</code> hashes every word of a list of common passwords and compares. For MD5, that takes no time at all.",answer:{v:"dragon"},titleHtml:"Test the old list with <code>john</code> and its word list. What is the password of martin?"},{id:"count",title:"Show the result again with `--show`. How many of the six passwords fell?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"The commands",id:"s-the-commands"},near:[{k:"ans",v:"6",html:"Read the last line. One is left."},{k:"ans",v:"1",html:"That is the number that is left."}],hints:["Run it once more, with one more option.","<code>john --show --format=raw-md5 old/users.txt</code>","The last line says <strong>5</strong> cracked, 1 left. The password of mary was not in the list."],learnHtml:"john remembers what it found and does not do the work twice. With <code>--show</code>, you get the list for your report. For Mary, the number is enough.",answer:{v:"5"},titleHtml:"Show the result again with <code>--show</code>. How many of the six passwords fell?"},{id:"salt",title:"The new list looks different. What is the salt of paige in `new/users.txt`?",type:"answer_submitted",prompt:"Salt",accept:["z8DLUch4mPMmYXcu"],see:{t:"Salt",id:"s-salt"},near:[{k:"ans",v:"6",html:"That is the method, sha512crypt. The salt comes after it."}],hints:["Show the line of paige: <code>grep paige new/users.txt</code>.","The parts are separated by <code>$</code>. First the 6 for the method, then the salt, then the hash.","The salt is <strong>z8DLUch4mPMmYXcu</strong>."],learnHtml:"The new system does better. Each line says which method was used, and with which <strong>salt</strong>. The salt is not secret. It only has to be different for each user.",answer:{v:"z8DLUch4mPMmYXcu"},titleHtml:"The new list looks different. What is the salt of paige in <code>new/users.txt</code>?"},{id:"twice",title:"Hash the word `ship` twice with `mkpasswd -m sha512crypt`. Save both results in `twice.txt`",type:"simulated_state",condition:"has(/home/learner/passwords/twice.txt, /^(\\$6\\$\\S{40,})\\n(?!\\1)\\$6\\$\\S{40,}/)",see:{t:"Salt",id:"s-salt"},near:[{k:"if",cond:"has(/home/learner/passwords/twice.txt, /^\\$6\\$\\S+\\n$/)",html:"One is there. Run the same command once more, with <code>&gt;&gt;</code>, so that the first line stays."},{k:"cmd",re:"mkpasswd -m sha512crypt ship > ",fl:"",html:"A single <code>&gt;</code> replaces the file. Use <code>&gt;&gt;</code> to add a line."}],hints:["<code>mkpasswd</code> makes one. Run it twice, and collect the results in one file with <code>&gt;&gt;</code>.","<code>mkpasswd -m sha512crypt ship &gt;&gt; twice.txt</code>, and then the same line again.","Press the arrow up to repeat the line. <code>cat twice.txt</code> must show two lines."],learnHtml:"See it for yourself. Same word, same method, two completely different results. An attacker cannot see that two users share a password any more. A list calculated in advance is useless too.",answer:{cmds:["mkpasswd -m sha512crypt ship >> twice.txt","mkpasswd -m sha512crypt ship >> twice.txt"]},titleHtml:"Hash the word <code>ship</code> twice with <code>mkpasswd -m sha512crypt</code>. Save both results in <code>twice.txt</code>"},{id:"rules",title:"Lily follows the rule `one capital, one digit`. Try the word list on `new/users.txt`, with `--rules`. What is her password?",type:"answer_submitted",prompt:"Password",accept:["Anchor7"],see:{t:"The attack: guess, hash, compare",id:"s-the-attack-guess-hash-compare"},near:[{k:"ans",v:"starwars",html:"That one belongs to martin. Try again with <code>--rules</code>."},{k:"cmd",re:"^john --wordlist\\S* new\\/users",fl:"",html:"The plain word list is not enough. Add <code>--rules</code>."},{k:"cmd",re:"^john --rules (?!.*--wordlist)",fl:"",html:"<code>--rules</code> changes the words of a list, so it needs one: <code>--wordlist=/usr/share/john/password.lst</code>."}],hints:["First without rules: <code>john --wordlist=/usr/share/john/password.lst new/users.txt</code> finds one of them.","Add the option: <code>john --wordlist=/usr/share/john/password.lst --rules new/users.txt</code>","lily has <strong>Anchor7</strong>."],learnHtml:"&quot;One capital and one digit&quot; sounds strict. But nearly everybody puts the capital at the start and the digit at the end. Attackers know that. The option <code>--rules</code> makes such changes to every word.",answer:{v:"Anchor7"},titleHtml:"Lily follows the rule <code>one capital, one digit</code>. Try the word list on <code>new/users.txt</code>, with <code>--rules</code>. What is her password?"},{id:"cost",title:"Now `strong/users.txt`, made with bcrypt and cost 12. How many rounds are done for one single guess?",type:"answer_submitted",prompt:"Rounds",accept:["4096","4,096","2^12"],see:{t:"Slow on purpose",id:"s-slow-on-purpose"},near:[{k:"ans",v:"12",html:"That is the exponent. How much is 2 to the power of 12?"},{k:"ans",v:"24",html:"Not 2 times 12. Multiply 2 by itself, 12 times."}],hints:["Run <code>john strong/users.txt</code>, and read the lines before the result.","One line begins with &quot;Cost 1 (iteration count)&quot;.","Cost 12 means 2^12, so <strong>4096</strong>."],learnHtml:"martin has the same weak password here. It still falls, because it is in every list. But look at the time that john needed. <strong>bcrypt</strong> repeats its work for each guess, and the <strong>cost</strong> says how often.",answer:{v:"4096"},titleHtml:"Now <code>strong/users.txt</code>, made with bcrypt and cost 12. How many rounds are done for one single guess?"},{id:"years",title:"Guess Calculator: 8 random small letters fall in a second with MD5. How many years with bcrypt, cost 12?",type:"answer_submitted",prompt:"Years",accept:["2.3","2.3 years","2","2,3"],see:{t:"Slow on purpose",id:"s-slow-on-purpose"},near:[{k:"ans",v:"210",html:"That is cost 10, in days. Look at cost 12."},{k:"if",cond:"guess.how == bcrypt12 && guess.len != 8",html:"Set the length to 8, with only a-z."}],hints:["Open the Guess Calculator. Random characters, length 8, only a-z.","&quot;The attacker has&quot;: choose <strong>bcrypt, cost 12</strong>. Or read the list at the bottom.","It says <strong>2.3</strong> years, on average."],learnHtml:"Same password, same attacker, other storage. The user did nothing better. The developer did. That is why this choice is so important.",answer:{v:"2.3"},titleHtml:"Guess Calculator: 8 random small letters fall in a second with MD5. How many years with bcrypt, cost 12?"},{id:"argon",title:"Store a password with today's best method, Argon2id: 3 rounds, 64 MB. Save the line in `argon.txt`",type:"simulated_state",condition:"has(/home/learner/passwords/argon.txt, /\\$argon2id\\$v=19\\$m=65536,t=([3-9]|1\\d),p=\\d+\\$/)",see:{t:"Slow on purpose",id:"s-slow-on-purpose"},near:[{k:"if",cond:"has(/home/learner/passwords/argon.txt, /argon2i\\$/)",html:"That is Argon2i. Add <code>-id</code>."},{k:"if",cond:"has(/home/learner/passwords/argon.txt, /Encoded:/)",html:"This is the long output. With <code>-e</code>, you get only the line that you store."},{k:"if",cond:"has(/home/learner/passwords/argon.txt, /m=4096/)",html:"That is only 4 MB. Add <code>-m 16</code> for 64 MB."},{k:"cmd",re:"argon2 \\S+ .*-m 65536",fl:"",html:"<code>-m</code> is an exponent. 2^16 KB are 64 MB, so write <code>-m 16</code>."},{k:"prog",name:"argon2"}],hints:["argon2 reads the password from a pipe and wants a salt as its first word. 64 MB are 2^16 KB.","The options are <code>-id -t 3 -m 16 -e</code>. <code>-e</code> prints only the line that you store.","<code>echo -n &quot;my long password&quot; | argon2 &quot;$(openssl rand -hex 8)&quot; -id -t 3 -m 16 -e &gt; argon.txt</code>"],learnHtml:"<strong>Argon2id</strong> is the first choice for new systems. It is slow, and it needs a lot of memory for every guess. Graphics cards are bad at that. The options say how much: <code>-t</code> for the rounds, <code>-m</code> for the memory as a power of 2.",answer:{cmds:['echo -n "my long password" | argon2 "$(openssl rand -hex 8)" -id -t 3 -m 16 -e > argon.txt']},titleHtml:"Store a password with today&#39;s best method, Argon2id: 3 rounds, 64 MB. Save the line in <code>argon.txt</code>"},{id:"web",title:"The web server still uses an old hash for `ops`. Set a new password with bcrypt, in `web/.htpasswd`",type:"simulated_state",condition:"pwfile(/home/learner/passwords/web/.htpasswd, bcrypt, ops)",see:{t:"The commands",id:"s-the-commands"},near:[{k:"cmd",re:"^htpasswd web",fl:"",html:"That uses the old MD5 method again. Add <code>-B</code>."},{k:"cmd",re:"^htpasswd -\\w*c",fl:"",html:"<code>-c</code> creates the file again and throws all other users away. Leave it out."}],hints:["The command is <code>htpasswd</code>, with the option <code>-B</code>, the file and the user.","<code>htpasswd -B -C 12 web/.htpasswd ops</code>. It asks for the new password twice.","Choose any new password. After that, <code>cat web/.htpasswd</code> begins with <code>ops:$2y$</code>."],learnHtml:"Web servers such as nginx and Apache keep names and hashes in a file called <code>.htpasswd</code>. The one here begins with <code>$apr1$</code>, a variant of MD5. The tool has an option for bcrypt.",answer:{cmds:["htpasswd -B -C 12 web/.htpasswd ops"]},titleHtml:"The web server still uses an old hash for <code>ops</code>. Set a new password with bcrypt, in <code>web/.htpasswd</code>"},{id:"leaked",title:"Three proposals for a new password. Which one is already in the word list of the attackers?",type:"answer_submitted",prompt:"Password",accept:["lighthouse"],see:{t:"Good rules for people",id:"s-good-rules-for-people"},near:[{k:"ans",v:"vR7#kd02!mQp",html:"Short, but random, and in no list."},{k:"ans",v:"pier-moss-violin-tuesday-9",html:"This one is long and in no list. It is the best of the three."}],hints:["The list is <code>/usr/share/john/password.lst</code>. Look for each proposal in it.","<code>grep -xf proposals.txt /usr/share/john/password.lst</code> checks all three. <code>-x</code> wants whole lines, <code>-f</code> reads the words from a file.","The bad one is <strong>lighthouse</strong>."],learnHtml:"Mary asks which of three proposals she should take. One of them is already lost. It does not matter how good it looks. A password that is in the attackers&#39; list is tried in the first second.",answer:{v:"lighthouse"},titleHtml:"Three proposals for a new password. Which one is already in the word list of the attackers?"},{id:"clean",title:"The test is over. Delete the file in which john keeps the passwords that it found",type:"simulated_state",condition:"gone(/home/learner/.john/john.pot) && (cracked(martin) || typed(/\\brm\\b.*john/))",see:{t:"The commands",id:"s-the-commands"},near:[{k:"cmd",re:"^rm john\\.pot",fl:"",html:"It is not in this folder. The path is <code>~/.john/john.pot</code>."}],hints:["john keeps its results in a hidden folder in your home.","<code>ls -la ~/.john</code> shows the file <code>john.pot</code>.","<code>rm ~/.john/john.pot</code>"],learnHtml:"Somewhere on this computer there is now a file with real passwords in plain text. Testers who forget it leave a present for the next attacker. The permission says it too: delete the results afterwards.",answer:{cmds:["rm -f ~/.john/john.pot"]},titleHtml:"The test is over. Delete the file in which john keeps the passwords that it found"}],flags:[],quiz:[{id:"q1",prompt:"What is a salt?",options:["A special sign that a password must contain","A random value for each user, next to the hash","A secret key that all users of a system share","A second password that the user must type"],correct:1,explanation:"It is not secret. It makes equal passwords look different, and it makes lists that were calculated in advance useless.",promptHtml:"What is a salt?",optionsHtml:["A special sign that a password must contain","A random value for each user, next to the hash","A secret key that all users of a system share","A second password that the user must type"],explHtml:"It is not secret. It makes equal passwords look different, and it makes lists that were calculated in advance useless."},{id:"q2",prompt:"Why is SHA-256 alone a bad way to store passwords?",options:["It cannot work with special characters","Somebody has broken it, as it happened to MD5","Its result is too long for a database","It is made to be fast, which helps the attacker"],correct:3,explanation:"A graphics card calculates 22 billion SHA-256 hashes in a second. A password hash must be slow, and need a lot of memory.",promptHtml:"Why is SHA-256 alone a bad way to store passwords?",optionsHtml:["It cannot work with special characters","Somebody has broken it, as it happened to MD5","Its result is too long for a database","It is made to be fast, which helps the attacker"],explHtml:"A graphics card calculates 22 billion SHA-256 hashes in a second. A password hash must be slow, and need a lot of memory."},{id:"q3",prompt:"You raise the cost of bcrypt from 10 to 12. What happens?",options:["Every guess takes 4 times as long","The password gets longer","Every guess takes 20% longer","Old passwords stop working"],correct:0,explanation:"Each step doubles the work. The old hashes go on working, because the cost is written in each of them.",promptHtml:"You raise the cost of bcrypt from 10 to 12. What happens?",optionsHtml:["Every guess takes 4 times as long","The password gets longer","Every guess takes 20% longer","Old passwords stop working"],explHtml:"Each step doubles the work. The old hashes go on working, because the cost is written in each of them."},{id:"q4",prompt:"Which rule for passwords helps the most?",options:["Change every password after 30 days","Use one capital, one digit and one sign","Take a long one that is in no leaked list","Use no words that are in a dictionary"],correct:2,explanation:"This is what NIST SP 800-63B recommends. Forced changes and strict patterns lead to Anchor7, Anchor8, Anchor9.",promptHtml:"Which rule for passwords helps the most?",optionsHtml:["Change every password after 30 days","Use one capital, one digit and one sign","Take a long one that is in no leaked list","Use no words that are in a dictionary"],explHtml:"This is what NIST SP 800-63B recommends. Forced changes and strict patterns lead to Anchor7, Anchor8, Anchor9."},{id:"q5",prompt:"The database is stolen, and the hashes are Argon2id with a salt. What must the company do?",options:["Exchange the salt of each user in the database","Encrypt the hashes that are still there","Tell the users, and let them choose new passwords","Nothing, because nobody in the world can open such hashes"],correct:2,explanation:"Good hashes buy time, and weak passwords still fall. People use the same password in other places too, so they must know.",promptHtml:"The database is stolen, and the hashes are Argon2id with a salt. What must the company do?",optionsHtml:["Exchange the salt of each user in the database","Encrypt the hashes that are still there","Tell the users, and let them choose new passwords","Nothing, because nobody in the world can open such hashes"],explHtml:"Good hashes buy time, and weak passwords still fall. People use the same password in other places too, so they must know."}],groups:[{title:"The old system",checks:["kind","same","crack","count"]},{title:"Salt and rules",checks:["salt","twice","rules"]},{title:"Make it slow",checks:["cost","years","argon","web"]},{title:"Good habits",checks:["leaked","clean"]}],walk:`<ol>
<li><code>cat old/users.txt</code>: 32 hex digits, MD5</li>
<li>The hashes of lily and zoe are equal</li>
<li><code>john --format=raw-md5 old/users.txt</code>: martin has dragon</li>
<li><code>john --show --format=raw-md5 old/users.txt</code>: 5 of 6</li>
<li><code>grep paige new/users.txt</code>: the part between the second and the third <code>$</code></li>
<li><code>mkpasswd -m sha512crypt ship</code>, twice, into twice.txt</li>
<li><code>john --wordlist=/usr/share/john/password.lst --rules new/users.txt</code>: Anchor7</li>
<li><code>john strong/users.txt</code>: 4096 rounds</li>
<li>Guess Calculator: 8 characters a-z, bcrypt cost 12: 2.3 years</li>
<li><code>echo -n &quot;my long password&quot; | argon2 &quot;$(openssl rand -hex 8)&quot; -id -t 3 -m 16 -e &gt; argon.txt</code></li>
<li><code>htpasswd -B -C 12 web/.htpasswd ops</code></li>
<li><code>grep -xf proposals.txt /usr/share/john/password.lst</code>: lighthouse</li>
<li><code>rm ~/.john/john.pot</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to recognise password hashes</li>
<li>Why the same leak is a disaster for one company and a nuisance for another</li>
<li>What salt, cost and memory do</li>
<li>How to test the passwords of your own system, and how to store them well</li>
</ul>
<h2 id="s-first-the-rules">First, the rules</h2>
<p>Testing passwords is normal work for a security team. It is also a crime, if the passwords are not yours to test. You need <strong>written permission</strong> that says what you may test. The found passwords are secrets: only the client gets them, and you delete them when you are done.</p>
<p>The <code>john</code> in this lab is a training copy. It opens only hashes that were made on this lab computer.</p>
<h2 id="s-never-the-password-itself">Never the password itself</h2>
<p>A website must check your password, but it does not have to know it. It stores a hash. When you log in, it hashes what you typed, and compares.</p>
<p>So when somebody steals the database, they get hashes. Hashes are one-way. But you have seen in the last lab that a small secret can be guessed. Passwords are small secrets, because people choose the same ones.</p>
<h2 id="s-the-attack-guess-hash-compare">The attack: guess, hash, compare</h2>
<p>An attacker with a stolen list works on their own computers. No login page slows them down.</p>
<ol>
<li><strong>Dictionary</strong>: take a list of leaked passwords, hash each one, compare.</li>
<li><strong>Rules</strong>: change each word the way people do: a capital first, a digit or <code>!</code> at the end, 0 for o.</li>
<li><strong>Brute force</strong>: try every combination. This works only for short ones.</li>
</ol>
<p>So the whole defence is about two questions: how many guesses can they make in a second, and is the password in their list?</p>
<h2 id="s-recognise-the-hash">Recognise the hash</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Starts with</th>
<th>Method</th>
<th>One strong graphics card, guesses a second</th>
</tr>
</thead>
<tbody><tr>
<td>32 hex digits</td>
<td>MD5</td>
<td>160 billion</td>
</tr>
<tr>
<td>64 hex digits</td>
<td>SHA-256</td>
<td>22 billion</td>
</tr>
<tr>
<td><code>$1$</code>, <code>$apr1$</code></td>
<td>md5crypt</td>
<td>60 million</td>
</tr>
<tr>
<td><code>$6$</code></td>
<td>sha512crypt</td>
<td>1.2 million</td>
</tr>
<tr>
<td><code>$2b$</code>, <code>$2y$</code></td>
<td>bcrypt, cost 12</td>
<td>1400</td>
</tr>
<tr>
<td><code>$argon2id$</code></td>
<td>Argon2id, 64 MB</td>
<td>about 1000</td>
</tr>
<tr>
<td><code>$y$</code></td>
<td>yescrypt</td>
<td>few. The standard of new Linux systems</td>
</tr>
</tbody></table></div>
<p>The numbers are rounded, and they grow every year. Look at the difference, not at the exact value.</p>
<p>A line of <code>sha512crypt</code> has parts, with <code>$</code> between them:</p>
<pre><code>$6$z8DLUch4mPMmYXcu$7dD...
 |  |                |
 |  salt             hash
 method
</code></pre>
<h2 id="s-salt">Salt</h2>
<p>If two people have the same password, their plain hashes are the same too. An attacker sees that at once. And with a list that was calculated in advance, all accounts fall together.</p>
<p>A <strong>salt</strong> is a random value, a new one for each password. It is hashed together with the password, and stored beside it. It is not secret. It has two effects:</p>
<ul>
<li>Equal passwords have different hashes.</li>
<li>Every guess must be calculated again for each single user.</li>
</ul>
<p>You do not have to think about salts yourself. <code>mkpasswd</code>, <code>htpasswd</code>, <code>argon2</code> and every good library handle them for you, or ask for one.</p>
<h2 id="s-slow-on-purpose">Slow on purpose</h2>
<p>MD5 and SHA-256 were made to be fast. For passwords, fast is wrong. A <strong>password hash</strong> repeats its work thousands of times. You do not notice a quarter of a second when you log in. An attacker with a billion guesses does.</p>
<p>The number of repeats is called rounds or <strong>cost</strong>. For bcrypt, the cost is an exponent: cost 12 means 2^12 = 4096 rounds, and cost 13 twice as many. It is stored in the hash, so you can raise it later for new passwords.</p>
<p><strong>Argon2</strong> won a public competition in 2015. It also needs a lot of memory for each guess. A graphics card has thousands of small calculators, but not thousands of times 64 MB.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Choose</th>
<th>Setting</th>
</tr>
</thead>
<tbody><tr>
<td>Argon2id</td>
<td>at least 19 MB and 2 rounds. Better 64 MB and 3 rounds</td>
</tr>
<tr>
<td>bcrypt</td>
<td>cost 10 or more. It ignores everything after 72 bytes</td>
</tr>
<tr>
<td>PBKDF2</td>
<td>only if a rule demands it, with 600,000 rounds of SHA-256</td>
</tr>
</tbody></table></div>
<h2 id="s-the-commands">The commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>john --format=raw-md5 file</code></td>
<td>Tries easy guesses and its own word list with rules. The real program then goes on with every combination, until you stop it with <code>q</code></td>
</tr>
<tr>
<td><code>john --wordlist=words.txt file</code></td>
<td>Only the words of this list</td>
</tr>
<tr>
<td><code>john --wordlist=words.txt --rules file</code></td>
<td>Changes each word as well. <code>--rules</code> works only together with <code>--wordlist</code></td>
</tr>
<tr>
<td><code>john --show file</code></td>
<td>Shows what was found before</td>
</tr>
<tr>
<td><code>john --test</code></td>
<td>Measures the speed</td>
</tr>
<tr>
<td><code>mkpasswd -m sha512crypt</code></td>
<td>Makes a hash and asks for the password</td>
</tr>
<tr>
<td><code>htpasswd -B -C 12 file user</code></td>
<td>Password file of a web server, with bcrypt and cost 12. Without <code>-C</code>, the cost is only 5</td>
</tr>
<tr>
<td><code>echo -n PASSWORD | argon2 SALT -id -t 3 -m 16 -e</code></td>
<td>Argon2id. <code>-m 16</code> means 2^16 KB, which is 64 MB</td>
</tr>
</tbody></table></div>
<p>Give <code>john</code> the format whenever you know it. Many hashes look alike: 32 hex digits could be MD5 or something else. Found passwords go into <code>~/.john/john.pot</code>. That file is as secret as the passwords.</p>
<p>This <code>john</code> shows the time that the real program would need, but it does not make you wait for it. It stops after the word list.</p>
<p>Do not type a real password into a command line. It stays in the history, and others can see it in the list of processes. Let the program ask you.</p>
<h2 id="s-good-rules-for-people">Good rules for people</h2>
<p>The standard NIST SP 800-63B says:</p>
<ul>
<li>Length matters most. Allow at least 64 characters, and spaces.</li>
<li>Compare new passwords with lists of leaked ones, and refuse those.</li>
<li>No forced change without a reason, and no rule such as &quot;one capital, one digit&quot;. Everybody follows it in the same way.</li>
<li>Offer a second factor, and help people to use a password manager.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Password Storage Cheat Sheet</a></li>
<li><a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener noreferrer">NIST SP 800-63B, passwords and authentication</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9106" target="_blank" rel="noopener noreferrer">RFC 9106, Argon2</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"first-theft",title:"The first stolen password",story:"The first computer passwords protected the time of students at MIT, in 1961. Each of them got four hours. In 1962, Allan Scherr wanted more. He asked the computer to print the password file, and it did. He told the story 25 years later, and said sorry.",clue:"Try to read the file where Linux keeps its own password hashes. It is called shadow.",when:"tried(/\\/etc\\/shadow/)",link:["The first computer to use passwords","https://en.wikipedia.org/wiki/Compatible_Time-Sharing_System"],clueHtml:"Try to read the file where Linux keeps its own password hashes. It is called shadow."},{id:"rockyou",title:"The list that everybody has",story:"In 2009, a company that made games for social networks lost 32 million passwords. They were stored as plain text. The list is named after the company, rockyou, and it lies on the computer of every security tester. The most common password in it was 123456.",clue:"Look for the most famous word list in the world. It is named after a game company, and tells you to rock.",when:"tried(/rockyou/i)",link:["RockYou","https://en.wikipedia.org/wiki/RockYou"],clueHtml:"Look for the most famous word list in the world. It is named after a game company, and tells you to rock."},{id:"crossword",title:"The biggest crossword in the world",story:"In 2013, a big software company lost 153 million accounts. The passwords were encrypted in ECB mode, not hashed, so equal ones looked equal. And the password hints were stored beside them, in plain text. People solved it like a crossword. There is even a cartoon.",clue:"Read the manual of john, or ask it for help. Somewhere between the lines there is a crossword. Try `john --list=formats`.",when:"typed(/^john --list/)",link:["The cartoon","https://xkcd.com/1286/"],clueHtml:"Read the manual of john, or ask it for help. Somewhere between the lines there is a crossword. Try <code>john --list=formats</code>."}]},{schema_version:1,id:"06-mac",title:"Messages that nobody can change",summary:"See why a hash is not enough against an attacker, and protect orders, webhooks and login tokens with HMAC.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["hmac","mac","integrity","webhook","jwt","replay"],objectives:["Explain the difference between a hash and a MAC","Calculate and check an HMAC","Verify a webhook and a signed token","Notice a replayed message"],standards:{mitre_attack:["T1565.002","T1557"],cwe:["CWE-345","CWE-294","CWE-347","CWE-208"],nist:["FIPS 198-1","SP 800-107"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/mac",apps:["terminal","avalanche","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From Martin",body:"Container HLXU 4481 went to the wrong company. The checksums of the orders are all fine, so the order must have been like that. Right?",icon:"avalanche"},files:[{path:"/home/learner/mac/orders/order-1.txt",content:`Release container HLXU 4410 to Tidewater
`,age:0},{path:"/home/learner/mac/orders/order-2.txt",content:`Move container MSKU 9021 to berth 2
`,age:1},{path:"/home/learner/mac/orders/order-3.txt",content:`Release container HLXU 4481 to Northgate
`,age:2},{path:"/home/learner/mac/orders/order-4.txt",content:`Keep container TCLU 7730 until Friday
`,age:3},{path:"/home/learner/mac/orders/SHA256SUMS",content:`bb96dd8a956b044ecb09a38e96cf567674b6886277836a0a1716949e7c08e133  order-1.txt
21574fbc71357ec79600eb42bcad71ae6f36247f03e38939ad9b12612760ebff  order-2.txt
3381b31ada29376a6186c1f0dd9c2c7a971f25513c0fb06bb1f2b6317c422779  order-3.txt
`,age:4},{path:"/home/learner/mac/orders/tags.txt",content:`f392ee883ebd303af36e9bb42e10cde89a4e875c7f188da4917d541e6d6d1b11  order-1.txt
947bdf978cf8fde146c81f9bc4ff771f943d3d65412ca0d9be4cfaf0d220ec45  order-2.txt
0b22492f9c59b491c32331033b00d7c6d6d21cfc9047786d8486b61910a15f4f  order-3.txt
`,age:0},{path:"/home/learner/mac/orders/key.txt",content:`quay-7-lantern
`,age:1},{path:"/home/learner/mac/hook/headers.txt",content:`Every request came with this header. Which body fits its tag?

a.json  X-Signature-256: sha256=ee35e3582d54306374a22019ecc3e77d274afed3387bc99dff697801c2d03141
b.json  X-Signature-256: sha256=1af61432a84bec680d0d14666d813fd220b8236aa8d1b8e8a9f8870d8e1d0345
c.json  X-Signature-256: sha256=1ff0845006f693826c954df54fe854d711f78e336b7a112486690274997e5c4e
`,age:2},{path:"/home/learner/mac/hook/secret.txt",content:`whsec-tide-5519
`,age:3},{path:"/home/learner/mac/hook/a.json",content:'{"id":"evt_7711","type":"payment.ok","invoice":2291,"amount":18400}',age:4},{path:"/home/learner/mac/hook/b.json",content:'{"id":"evt_7712","type":"payment.ok","invoice":2304,"amount":100}',age:0},{path:"/home/learner/mac/hook/c.json",content:'{"id":"evt_7713","type":"payment.failed","invoice":2310,"amount":950}',age:1},{path:"/home/learner/mac/hook/requests.log",content:`09:01:12 evt_7701 payment.ok tag=1507dd593e0dfe50 tag check: OK
09:01:40 evt_7702 payment.ok tag=07cd8abaccfc4cca tag check: OK
09:02:05 evt_7703 payment.ok tag=41ad6839c53ef49c tag check: OK
09:02:31 evt_7704 payment.ok tag=fad701e4faa3a7ce tag check: OK
09:03:18 evt_7705 payment.ok tag=b2a9f9e92f71d48f tag check: OK
09:04:02 evt_7706 payment.ok tag=31ff823ef5c5ceec tag check: OK
09:05:47 evt_7703 payment.ok tag=41ad6839c53ef49c tag check: OK
09:06:20 evt_7707 payment.ok tag=5314714eae3e27f8 tag check: OK
`,age:2},{path:"/home/learner/mac/tokens/token-a.txt",content:`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiem9lIiwicm9sZSI6InBsYW5uZXIifQ.TsmSY_HyIBNqEzRMfNAaEABi-UQk8vvjKg-PtlbRX1Q
`,age:3},{path:"/home/learner/mac/tokens/token-b.txt",content:`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoidG9tIiwicm9sZSI6ImFkbWluIn0.0KHVw7DhrnH_D74n2BD8oyZcspzDUhIOamRwJjzjtxI
`,age:4},{path:"/home/learner/mac/tokens/jwt.key",content:`harbour-signing-key
`,age:0},{path:"/home/learner/mac/gate/message.txt",content:`gate 3 open 06:00
`,age:1},{path:"/home/learner/mac/gate/tag.txt",content:`92b5785f4f24be6295990b326653dd8f18a6bf574fc77e1201a68ee86820e3b6
`,age:2},{path:"/home/learner/mac/gate/words.txt",content:`anchor
tide
harbour
lighthouse
crane
rudder
compass
lantern
captain
seagull
`,age:3}]},checks:[{id:"sums",title:"Check the orders with the checksums in `orders/SHA256SUMS`. Do they fit?",type:"simulated_state",condition:"said(/sha256sum .*-c|sha256sum --check/, /order-3\\.txt: OK/)",see:{t:"A hash is not enough",id:"s-a-hash-is-not-enough"},near:[{k:"cmd",re:"^sha256sum -c orders\\/",fl:"",html:"The names in the list have no folder. First <code>cd orders</code>."},{k:"prog",name:"sha256sum"}],hints:["You know this command from lab 4. The list has only names, so go into the folder first.","<code>cd orders</code>, then <code>sha256sum -c SHA256SUMS</code>.","All three say OK. Go back with <code>cd ..</code>."],learnHtml:"Martin trusts the checksums. Look at them yourself. Everything fits. That proves only one thing: the list belongs to these files. It does not prove that nobody touched <strong>both</strong>.",answer:{cmds:["cd orders","sha256sum -c SHA256SUMS","cd .."]},titleHtml:"Check the orders with the checksums in <code>orders/SHA256SUMS</code>. Do they fit?"},{id:"attack",title:"Hash Viewer, tab **With a key**: play the attacker, and change the message on the way",type:"simulated_state",condition:"hash.mac",see:{t:"With a key",id:"s-with-a-key"},near:[{k:"if",cond:"hash.tab == mac && !hash.mac",html:"Change the text in the lower box, not the message at the top."},{k:"if",cond:"app(avalanche) && hash.tab != mac",html:"Choose the tab <strong>With a key</strong>."}],hints:["Open the Hash Viewer, tab <strong>With a key</strong>. The lower text box is the message on its way.","Change something in it, for example another company or another number.","As soon as the text is different, the green box shows why the HMAC protects and the plain hash does not."],learnHtml:"Now sit in the attacker&#39;s chair. You can read the message, change it, and calculate every hash in the world. The one thing that you do not have is the key.",answer:{steps:["As soon as the text is different, the green box shows why the HMAC protects and the plain hash does not."]},titleHtml:"Hash Viewer, tab <strong>With a key</strong>: play the attacker, and change the message on the way"},{id:"tag",title:"Calculate the HMAC-SHA256 of `orders/order-1.txt`. The key is in `orders/key.txt`. First 8 characters?",type:"answer_submitted",prompt:"First 8 characters",accept:["f392ee88","f392ee883ebd303af36e9bb42e10cde89a4e875c7f188da4917d541e6d6d1b11"],see:{t:"HMAC in the terminal",id:"s-hmac-in-the-terminal"},near:[{k:"cmd",re:"-hmac orders\\/key\\.txt",fl:"",html:"Now the name of the file is the key. You need its content: <code>&quot;$(cat orders/key.txt)&quot;</code>."},{k:"cmd",re:"^sha256sum orders",fl:"",html:"That is the plain hash. It has no key in it. Use <code>openssl dgst -sha256 -hmac</code>."},{k:"prog",name:"openssl"}],hints:["The command is <code>openssl dgst -sha256</code>, with an option for the key.","The option is <code>-hmac</code>. <code>&quot;$(cat orders/key.txt)&quot;</code> puts the content of the key file there.","<code>openssl dgst -sha256 -hmac &quot;$(cat orders/key.txt)&quot; orders/order-1.txt</code> prints a tag that starts with <strong>f392ee88</strong>."],learnHtml:"<strong>HMAC</strong> mixes the key into the hash. The result is called a tag. Only somebody with the key can calculate it, and only somebody with the key can check it.",answer:{v:"f392ee88"},titleHtml:"Calculate the HMAC-SHA256 of <code>orders/order-1.txt</code>. The key is in <code>orders/key.txt</code>. First 8 characters?"},{id:"forged",title:"`orders/tags.txt` has the right tags. Which of the three orders was changed?",type:"answer_submitted",prompt:"File",accept:["order-3.txt","order-3","3","orders/order-3.txt"],see:{t:"HMAC in the terminal",id:"s-hmac-in-the-terminal"},near:[{k:"ans",v:"order-4.txt",html:"That one is new and has no tag yet. Compare the first three."}],hints:["Calculate the tag for each order, and look for it in <code>orders/tags.txt</code>.","You can give several files at once: <code>openssl dgst -sha256 -hmac &quot;$(cat orders/key.txt)&quot; orders/order-?.txt</code>.","The tag of <strong>order-3.txt</strong> is not in the list. The container should have gone to somebody else."],learnHtml:"Lily kept the tags from the day when the orders were written. The attacker could not make new ones. So now you see what the checksums did not tell you.",answer:{v:"order-3.txt"},titleHtml:"<code>orders/tags.txt</code> has the right tags. Which of the three orders was changed?"},{id:"newtag",title:"Protect the new order. Write the HMAC of `orders/order-4.txt` into `orders/order-4.tag`, with the same key",type:"simulated_state",condition:"has(/home/learner/mac/orders/order-4.tag, /7e7b2f98abd7054f29272143c682a1d1b254eef389247b110825995ce8a9986c/)",see:{t:"HMAC in the terminal",id:"s-hmac-in-the-terminal"},near:[{k:"if",cond:"exists(/home/learner/mac/orders/order-4.tag)",html:"The file is there, but the tag is wrong. Is the key the content of <code>orders/key.txt</code>, and the message <code>order-4.txt</code>?"}],hints:["The same command as before, for <code>order-4.txt</code>. Then save the output.","<code>&gt; orders/order-4.tag</code> at the end writes it into the file.","<code>openssl dgst -sha256 -hmac &quot;$(cat orders/key.txt)&quot; orders/order-4.txt &gt; orders/order-4.tag</code>"],learnHtml:"Order 4 is waiting. Give it a tag, so that nobody can change it on the way to the crane. In real life, the program does this for every message.",answer:{cmds:['openssl dgst -sha256 -hmac "$(cat orders/key.txt)" orders/order-4.txt > orders/order-4.tag']},titleHtml:"Protect the new order. Write the HMAC of <code>orders/order-4.txt</code> into <code>orders/order-4.tag</code>, with the same key"},{id:"hook",title:"The payment service sent three messages to `hook`. Which one is genuine?",type:"answer_submitted",prompt:"File",accept:["b.json","b","hook/b.json"],see:{t:"Webhooks",id:"s-webhooks"},near:[{k:"ans",v:"a.json",html:"Compare the tags again. Somebody changed the amount in this one."},{k:"ans",v:"c.json",html:"Compare the tags again. Somebody changed something in this one."}],hints:["The headers are in <code>hook/headers.txt</code>, the secret is in <code>hook/secret.txt</code>.","Calculate the HMAC of all three bodies: <code>openssl dgst -sha256 -hmac &quot;$(cat hook/secret.txt)&quot; hook/*.json</code>.","Only the tag of <strong>b.json</strong> is the same as in its header."],learnHtml:"The address of a <strong>webhook</strong> is public. Anybody can send &quot;invoice paid&quot; to it. The payment service and Harbourline share a secret, and each real message has a tag. Without this check, everybody could pay with a lie.",answer:{v:"b.json"},titleHtml:"The payment service sent three messages to <code>hook</code>. Which one is genuine?"},{id:"replay",title:"In `hook/requests.log`, every tag is right. Still, one event was sent a second time by somebody else. Which event?",type:"answer_submitted",prompt:"Event",accept:["evt_7703","7703"],see:{t:"The same message again",id:"s-the-same-message-again"},near:[{k:"ans",v:"evt_7707",html:"That one comes once. Which number comes twice?"}],hints:["Every event has its own number, and should come only once.","Take the second column, sort it, and show what comes twice.","<code>cut -d&#39; &#39; -f2 hook/requests.log | sort | uniq -d</code> shows <strong>evt_7703</strong>."],learnHtml:"The tag check says OK in each line, and it is right. Every message was really written by the payment service. But one of them was recorded and sent again. That is a <strong>replay attack</strong>, and no tag can see it.",answer:{v:"evt_7703"},titleHtml:"In <code>hook/requests.log</code>, every tag is right. Still, one event was sent a second time by somebody else. Which event?"},{id:"jwt",title:"Two login tokens in `tokens`. For one of them, the signature does not fit. Which file is forged?",type:"answer_submitted",prompt:"File",accept:["token-b.txt","token-b","b","tokens/token-b.txt"],see:{t:"Login tokens",id:"s-login-tokens"},near:[{k:"ans",v:"token-a.txt",html:"Calculate again. For this one, your result and the third part are equal."},{k:"cmd",re:"hmac tokens\\/jwt\\.key",fl:"",html:"That uses the name of the file as the key. Write <code>&quot;$(cat tokens/jwt.key)&quot;</code>."}],hints:["The long command is in the lesson, under &quot;Login tokens&quot;. Use it for both files.","Read the third part with <code>cut -d. -f3 tokens/token-a.txt</code>, and compare it with your result.","For token-a.txt they are equal. For <strong>token-b.txt</strong> they are not."],learnHtml:"In lab 1, you read such a token. Now you check it, as the server has to do. The third part must be the HMAC of the first two parts. If somebody changed the content, it does not fit.",answer:{v:"token-b.txt"},titleHtml:"Two login tokens in <code>tokens</code>. For one of them, the signature does not fit. Which file is forged?"},{id:"role",title:"Which role did the forger want?",type:"answer_submitted",prompt:"Role",accept:["admin"],see:{t:"Login tokens",id:"s-login-tokens"},near:[{k:"ans",v:"guest",html:"Perhaps that is what he really was. What does the token say?"},{k:"ans",v:"planner",html:"That is the token of zoe. Look at <code>token-b.txt</code>."}],hints:["The content is the second part.","<code>cut -d. -f2 tokens/token-b.txt | base64 -d</code>","tom wants to be <strong>admin</strong>."],learnHtml:"Reading works without a key, as you know. So you can see what the forger had in mind. A server that only reads the token and forgets to check the signature would believe it.",answer:{v:"admin"},titleHtml:"Which role did the forger want?"},{id:"weak",title:"The gate uses HMAC too, but its key is a word from `gate/words.txt`. Find the key",type:"answer_submitted",prompt:"Key",accept:["compass"],see:{t:"The key",id:"s-the-key"},near:[{k:"cmd",re:"-hmac k ",fl:"",html:"<code>k</code> alone is the letter k. Write <code>$k</code>, so that the shell puts in the word."},{k:"cmd",re:"-hmac \\$\\(?cat \\S*words\\.txt",fl:"",html:"This uses the whole list as one key. A loop takes the words one after the other: <code>for k in $(cat gate/words.txt); do</code>."}],hints:["A loop takes one word after the other: <code>for k in $(cat gate/words.txt); do ...; done</code>.","In the loop, calculate the HMAC with <code>$k</code>, and let <code>grep -q $(cat gate/tag.txt)</code> compare. If it fits, print <code>$k</code>.","<code>for k in $(cat gate/words.txt); do openssl dgst -sha256 -hmac $k gate/message.txt | grep -q $(cat gate/tag.txt) &amp;&amp; echo $k; done</code> prints <strong>compass</strong>."],learnHtml:"HMAC is only as strong as its key. Whoever sees one message with its tag can try keys at home, and nobody notices. A word is found as fast as a password. Do it with the ten words that the last admin liked.",answer:{v:"compass"},titleHtml:"The gate uses HMAC too, but its key is a word from <code>gate/words.txt</code>. Find the key"},{id:"key",title:"Make a proper key for the gate: 32 random bytes in hex, in `gate/new.key`. Only you may read the file",type:"simulated_state",condition:"has(/home/learner/mac/gate/new.key, /^[0-9a-f]{64}\\n?$/) && mode(/home/learner/mac/gate/new.key, 600)",see:{t:"The key",id:"s-the-key"},near:[{k:"if",cond:"has(/home/learner/mac/gate/new.key, /^[0-9a-f]{64}/) && !mode(/home/learner/mac/gate/new.key, 600)",html:"The key is good. Now keep the others out: <code>chmod 600 gate/new.key</code>."},{k:"if",cond:"has(/home/learner/mac/gate/new.key, /^[0-9a-f]{32}\\n?$/)",html:"That is 16 bytes. Take 32."}],hints:["<code>openssl rand</code> makes the key, <code>chmod</code> protects it.","<code>openssl rand -hex 32 &gt; gate/new.key</code>","Then <code>chmod 600 gate/new.key</code>."],learnHtml:"A key does not have to be remembered, so it does not have to be a word. Take 32 random bytes. And keep other users out of the file. You know both steps from earlier labs.",answer:{cmds:["openssl rand -hex 32 > gate/new.key","chmod 600 gate/new.key"]},titleHtml:"Make a proper key for the gate: 32 random bytes in hex, in <code>gate/new.key</code>. Only you may read the file"},{id:"use",title:"Write the tag of `gate/message.txt` with the new key into `gate/new.tag`",type:"simulated_state",condition:"hmacok(/home/learner/mac/gate/new.tag, /home/learner/mac/gate/message.txt, /home/learner/mac/gate/new.key)",see:{t:"The key",id:"s-the-key"},near:[{k:"if",cond:"exists(/home/learner/mac/gate/new.tag)",html:"The tag does not fit the new key. If you made the key again, make the tag again too."}],hints:["The same command as always, with the new key file.","The key is <code>&quot;$(cat gate/new.key)&quot;</code>, the message is <code>gate/message.txt</code>.","<code>openssl dgst -sha256 -hmac &quot;$(cat gate/new.key)&quot; gate/message.txt &gt; gate/new.tag</code>"],learnHtml:"Change the lock. With the new key, all old tags are worthless, and the word from the list opens nothing any more. This is called <strong>key rotation</strong>. In real systems it is planned, so that it does not hurt when it is urgent.",answer:{cmds:['openssl dgst -sha256 -hmac "$(cat gate/new.key)" gate/message.txt > gate/new.tag']},titleHtml:"Write the tag of <code>gate/message.txt</code> with the new key into <code>gate/new.tag</code>"}],flags:[],quiz:[{id:"q1",prompt:"Why does a plain hash not stop an attacker?",options:["It was broken in 2004 and is not used any more","It works for files, but not for messages","He can calculate the right hash for the changed message","It is shorter than the message, so it cannot cover all parts of it"],correct:2,explanation:"Everybody can calculate a hash. For a MAC you need the key, and the attacker does not have it.",promptHtml:"Why does a plain hash not stop an attacker?",optionsHtml:["It was broken in 2004 and is not used any more","It works for files, but not for messages","He can calculate the right hash for the changed message","It is shorter than the message, so it cannot cover all parts of it"],explHtml:"Everybody can calculate a hash. For a MAC you need the key, and the attacker does not have it."},{id:"q2",prompt:"Which of these does HMAC give you?",options:["Proof that nobody without the key changed it","A shorter message that is sent faster","Secrecy, because the message cannot be read any more","Proof to a judge that Mary wrote the message"],correct:0,explanation:"Both sides have the same key, so each of them could have made the tag. For a proof to others, you need a signature, lab 12.",promptHtml:"Which of these does HMAC give you?",optionsHtml:["Proof that nobody without the key changed it","A shorter message that is sent faster","Secrecy, because the message cannot be read any more","Proof to a judge that Mary wrote the message"],explHtml:"Both sides have the same key, so each of them could have made the tag. For a proof to others, you need a signature, lab 12."},{id:"q3",prompt:"An attacker copies a valid message with its tag and sends it again. How do you stop that?",options:["Calculate the hash of the message two times","Add a time and a number, and refuse known ones","Use SHA-512 in place of SHA-256 for the tag","Use a tag that is twice as long as before"],correct:1,explanation:"The tag of a copy is still right. The receiver must notice that it has seen this message before.",promptHtml:"An attacker copies a valid message with its tag and sends it again. How do you stop that?",optionsHtml:["Calculate the hash of the message two times","Add a time and a number, and refuse known ones","Use SHA-512 in place of SHA-256 for the tag","Use a tag that is twice as long as before"],explHtml:"The tag of a copy is still right. The receiver must notice that it has seen this message before."},{id:"q4",prompt:"Why do programs compare tags with a special function, and not with `==`?",options:["The special function also decrypts the message","It saves memory when the tags are very long","`==` compares only numbers, and a tag is a text","The time of a normal comparison tells too much"],correct:3,explanation:"This is a timing attack. Libraries offer a comparison that always takes the same time, such as `hmac.compare_digest` in Python.",promptHtml:"Why do programs compare tags with a special function, and not with <code>==</code>?",optionsHtml:["The special function also decrypts the message","It saves memory when the tags are very long","<code>==</code> compares only numbers, and a tag is a text","The time of a normal comparison tells too much"],explHtml:"This is a timing attack. Libraries offer a comparison that always takes the same time, such as <code>hmac.compare_digest</code> in Python."},{id:"q5",prompt:"What do you do with the key of a webhook?",options:["Put it into the web page, so that both sides have it","Treat it like a password: long, random and secret","Use the name of the company, so that nobody forgets it","Send it in the header of each message"],correct:1,explanation:"Whoever has it can make valid messages in your name.",promptHtml:"What do you do with the key of a webhook?",optionsHtml:["Put it into the web page, so that both sides have it","Treat it like a password: long, random and secret","Use the name of the company, so that nobody forgets it","Send it in the header of each message"],explHtml:"Whoever has it can make valid messages in your name."}],groups:[{title:"Why a hash is not enough",checks:["sums","attack"]},{title:"Tags for the orders",checks:["tag","forged","newtag"]},{title:"Messages from the internet",checks:["hook","replay","jwt","role"]},{title:"A good key",checks:["weak","key","use"]}],walk:`<ol>
<li><code>cd orders</code>, <code>sha256sum -c SHA256SUMS</code>: all OK, and that is the problem</li>
<li>Hash Viewer, With a key: change the text in the lower box</li>
<li><code>openssl dgst -sha256 -hmac &quot;$(cat orders/key.txt)&quot; orders/order-1.txt</code></li>
<li>The same for order-2 and order-3, compare with tags.txt: order-3 does not fit</li>
<li>The same for order-4, with <code>&gt; orders/order-4.tag</code></li>
<li>HMAC of the three bodies with <code>hook/secret.txt</code>: only b.json fits</li>
<li><code>cut -d&#39; &#39; -f2 hook/requests.log | sort | uniq -d</code>: evt_7703</li>
<li>Calculate the third part of both tokens: token-b.txt is forged</li>
<li><code>cut -d. -f2 tokens/token-b.txt | base64 -d</code>: admin</li>
<li>Try every word as a key: compass</li>
<li><code>openssl rand -hex 32 &gt; gate/new.key</code>, <code>chmod 600 gate/new.key</code></li>
<li><code>openssl dgst -sha256 -hmac &quot;$(cat gate/new.key)&quot; gate/message.txt &gt; gate/new.tag</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why a hash does not protect a message against people</li>
<li>How a MAC solves this with a shared key</li>
<li>How to check webhooks and signed tokens by hand</li>
<li>What a MAC does not protect against</li>
</ul>
<h2 id="s-a-hash-is-not-enough">A hash is not enough</h2>
<p>In lab 4, you found a changed file with a list of checksums. That worked, because the attacker forgot the list. A clever attacker does not.</p>
<ol>
<li>They change the order.</li>
<li>They calculate the new hash. It needs no secret.</li>
<li>They put the new hash into the list.</li>
</ol>
<p>Now everything fits, and nobody notices. A hash finds <strong>accidents</strong>. Against <strong>people</strong>, you need something that they cannot calculate.</p>
<h2 id="s-with-a-key">With a key</h2>
<p>A <strong>MAC</strong>, a message authentication code, is like a hash with a secret key in it. Sender and receiver know the key. The result is called <strong>tag</strong>.</p>
<ol>
<li>The sender calculates the tag from key and message, and sends both message and tag.</li>
<li>The receiver calculates the tag again, with the same key.</li>
<li>If both are equal, nobody changed the message, and it comes from somebody who has the key.</li>
</ol>
<p>The usual MAC is <strong>HMAC</strong>, built from a hash function: HMAC-SHA256. It is used in TLS, in SSH, in cloud APIs and in login tokens.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Hash</th>
<th>MAC</th>
<th>Signature (lab 12)</th>
</tr>
</thead>
<tbody><tr>
<td>Key</td>
<td>none</td>
<td>one, shared by both sides</td>
<td>a pair, private and public</td>
</tr>
<tr>
<td>Finds accidents</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td>Stops attackers</td>
<td>no</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td>Proves to others who wrote it</td>
<td>no</td>
<td>no, both could have</td>
<td>yes</td>
</tr>
</tbody></table></div>
<p>A MAC hides nothing. The message stays readable.</p>
<h2 id="s-hmac-in-the-terminal">HMAC in the terminal</h2>
<pre><code>openssl dgst -sha256 -hmac &quot;the-key&quot; message.txt
openssl dgst -sha256 -hmac &quot;$(cat key.txt)&quot; message.txt
</code></pre>
<p>The second line reads the key from a file. The shell removes the new line at the end, which is what you want here.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-r</code></td>
<td>Prints the tag first, like sha256sum</td>
</tr>
<tr>
<td><code>-binary</code></td>
<td>Prints raw bytes, to send them on to <code>base64</code></td>
</tr>
<tr>
<td><code>-out file</code></td>
<td>Writes the result into a file</td>
</tr>
</tbody></table></div>
<p>A key on the command line can be seen by other users in the list of processes, and it stays in the history. That is fine for a test like this. Programs give the key directly to a library.</p>
<p>Why not <code>sha256(key + message)</code>? With SHA-256, somebody who knows the tag of a message can calculate the tag of a longer one, without the key. This is called a <strong>length extension attack</strong>. HMAC hashes twice, in a way that prevents it. So use HMAC, and do not invent your own.</p>
<h2 id="s-webhooks">Webhooks</h2>
<p>A <strong>webhook</strong> is a message that one server sends to another one when something happens: &quot;invoice 2291 was paid&quot;. The address of the receiver is on the open internet, so everybody can send something to it. How does the receiver know that a message is real?</p>
<p>The sender adds a header with the HMAC of the body:</p>
<pre><code>X-Signature-256: sha256=5f1c...
</code></pre>
<p>The receiver calculates the HMAC over the exact bytes of the body, and compares. One space more, and the tag is another one.</p>
<h2 id="s-login-tokens">Login tokens</h2>
<p>You know the JWT from lab 1. Its third part is a tag over the first two parts, with the dot between them. With the method <code>HS256</code>, it is an HMAC-SHA256 in base64url.</p>
<pre><code>printf %s &quot;$(cut -d. -f1,2 token.txt)&quot; | openssl dgst -sha256 -hmac &quot;$(cat jwt.key)&quot; -binary | base64 | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;
</code></pre>
<p>Read it from left to right: take the first two parts, calculate the HMAC as raw bytes, write them in Base64, and turn that into the alphabet for the web. The result must be equal to the third part.</p>
<p>A user can change &quot;guest&quot; to &quot;admin&quot; in the token. But then the signature does not fit, and the server must refuse it. Servers that forget to check are a well-known kind of hole.</p>
<h2 id="s-the-same-message-again">The same message again</h2>
<p>A right tag says: this message is real. It does not say: this message is <strong>new</strong>. An attacker can record a real message, &quot;pay 100 to Zoe&quot;, and send it again ten times. That is a <strong>replay attack</strong>.</p>
<p>The cure is in the message itself. Add a time and a unique number. The receiver refuses messages that are older than a few minutes, and numbers that it has seen before. Both must be covered by the tag.</p>
<h2 id="s-the-key">The key</h2>
<p>An attacker who has one message and its tag can guess keys at home: calculate, compare, next. If the key is a word, it falls like a password. So:</p>
<ul>
<li>32 random bytes: <code>openssl rand -hex 32</code></li>
<li>readable only for the service: <code>chmod 600</code></li>
<li>not in the source code, and a different key for each partner</li>
<li>replace it at once if it leaks</li>
</ul>
<h2 id="s-compare-without-a-hint">Compare without a hint</h2>
<p>Programs do not compare two tags with <code>==</code>. A normal comparison stops at the first wrong byte, so the time that it takes tells an attacker how many bytes were right. This is a <strong>timing attack</strong>. Libraries have a comparison that always takes the same time, for example <code>hmac.compare_digest</code> in Python.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc2104" target="_blank" rel="noopener noreferrer">RFC 2104, HMAC</a></li>
<li><a href="https://csrc.nist.gov/pubs/fips/198-1/final" target="_blank" rel="noopener noreferrer">FIPS 198-1, The Keyed-Hash Message Authentication Code</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8725" target="_blank" rel="noopener noreferrer">RFC 8725, best practices for JWT</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"photo-site",title:"The longer message",story:"In 2009, two researchers found a hole in a famous photo website. It protected its requests with a hash of the secret and the text, one after the other. They could add their own words at the end and calculate the right hash, without ever knowing the secret.",clue:"Do what the lesson warns about: hash the key and the message in one go, with `cat` and a pipe.",when:"tried(/cat \\S*key\\S* \\S+ *\\| *sha256sum/)",link:["Length extension attack","https://en.wikipedia.org/wiki/Length_extension_attack"],clueHtml:"Do what the lesson warns about: hash the key and the message in one go, with <code>cat</code> and a pipe."},{id:"lead-books",title:"Books that sink",story:"The code books of warships had covers made of lead. If the enemy came too close, the crew threw them overboard. In 1914, a German cruiser ran aground near Estonia. The Russians found three of its code books, and gave one to the British, who read the German navy's messages with it.",clue:"The worst thing that can happen to a key is that somebody finds it. Sailors made their code books of a heavy metal. Say its name.",when:"tried(/\\blead\\b/i)",link:["SMS Magdeburg","https://en.wikipedia.org/wiki/SMS_Magdeburg"],clueHtml:"The worst thing that can happen to a key is that somebody finds it. Sailors made their code books of a heavy metal. Say its name."},{id:"console-clock",title:"Listening to a comparison",story:"In 2007, hackers opened a game console with a stopwatch. It compared a 16-byte tag from left to right, and stopped at the first wrong byte. A right byte took about two milliseconds longer. So they found the tag byte by byte, in about an hour.",clue:"How long does a comparison take? Measure one with `time`.",when:"tried(/^time (cmp|diff|openssl dgst|grep|test|\\[)/)",link:["Timing attack","https://en.wikipedia.org/wiki/Timing_attack"],clueHtml:"How long does a comparison take? Measure one with <code>time</code>."}]},{schema_version:1,id:"07-aes",title:"AES: one key for both sides",summary:"Lock files with a password, look inside the most used cipher in the world, and see one changed bit spread over a whole block.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["aes","symmetric encryption","openssl","pbkdf2","block cipher"],objectives:["Encrypt and decrypt files with openssl","Explain blocks keys rounds and padding","Turn a password into a key safely","Keep passwords out of the command line"],standards:{cwe:["CWE-326","CWE-327","CWE-214","CWE-916"],nist:["FIPS 197","SP 800-132"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/aes",apps:["terminal","aesview","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From Mary",body:"The offer for the new pier is confidential. Send it to nobody as plain text, please. The old one is still in your folder, locked with Lantern-Pier-9.",icon:"aesview"},crypto:{make:[{enc:"/home/learner/aes/old-offer.enc",text:`Offer 2025 for the south pier
Price: 412,000
Valid until 31 March
`,pass:"Lantern-Pier-9",age:300},{bin:"/home/learner/aes/cargo.bin",rand:100,age:4},{bin:"/home/learner/aes/block.bin",hex:"3243f6a8885a308d313198a2e0370734",age:4}]},files:[{path:"/home/learner/aes/offer.txt",content:`Offer 2027 for the north pier
Price: 538,000
Valid until 28 February
Please do not talk about it before the meeting.
`,age:0}]},checks:[{id:"enc",title:"Encrypt `offer.txt` with AES-256 in CBC mode and a password of your choice. Call the result `offer.enc`",detail:"Use `-pbkdf2`, so that the password is turned into a key in a good way.",type:"simulated_state",condition:"made(/home/learner/aes/offer.enc, cipher, aes-256-cbc) && made(/home/learner/aes/offer.enc, plain, /home/learner/aes/offer.txt) && made(/home/learner/aes/offer.enc, iter, 10000)",see:{t:"Encrypt a file",id:"s-encrypt-a-file"},near:[{k:"if",cond:"made(/home/learner/aes/offer.enc, cipher, aes-256-cbc) && !made(/home/learner/aes/offer.enc, iter, 10000)",html:"It is encrypted, but with the old way to make a key. openssl warned you. Add <code>-pbkdf2</code>."},{k:"if",cond:"made(/home/learner/aes/offer.enc) && !made(/home/learner/aes/offer.enc, cipher, aes-256-cbc)",html:"That was another method. Take <code>-aes-256-cbc</code>."},{k:"cmd",re:"-aes-256-gcm",fl:"",html:"<code>openssl enc</code> does not support GCM. Take <code>-aes-256-cbc</code>. The next lab shows the difference."},{k:"prog",name:"openssl"}],hints:["The command is <code>openssl enc</code>. Then comes the method, <code>-aes-256-cbc</code>.","Add <code>-pbkdf2</code>, and the two files: <code>-in offer.txt -out offer.enc</code>.","<code>openssl enc -aes-256-cbc -pbkdf2 -in offer.txt -out offer.enc</code>"],learnHtml:"<strong>Symmetric</strong> means one key for both directions. openssl makes the key from a password. Choose any password you like, but remember it for the next tasks. It asks twice, and shows nothing while you type.",answer:{cmds:["openssl enc -aes-256-cbc -pbkdf2 -in offer.txt -out offer.enc"]},titleHtml:"Encrypt <code>offer.txt</code> with AES-256 in CBC mode and a password of your choice. Call the result <code>offer.enc</code>",detailHtml:"Use <code>-pbkdf2</code>, so that the password is turned into a key in a good way."},{id:"salted",title:"Look at the first bytes of `offer.enc`. Which word does openssl write at the start?",type:"answer_submitted",prompt:"Word",accept:["salted__","salted","salted_"],see:{t:"The start of the file",id:"s-the-start-of-the-file"},near:[{k:"ans",v:"offer.enc",html:"That is the name of the file. Which word stands at the start of its content?"},{k:"cmd",re:"^cat offer\\.enc",fl:"",html:"This is binary data and looks ugly in the terminal. <code>xxd offer.enc | head -1</code> shows it cleanly."}],hints:["Look at the beginning with <code>xxd</code>.","<code>xxd offer.enc | head -1</code>, or <code>head -c 8 offer.enc</code>.","It is <strong>Salted__</strong>. The next 8 bytes are the salt."],learnHtml:"Encrypted data looks like noise, but the first bytes of this file do not. openssl leaves a note for itself there. It is not secret, and it tells every investigator which program made the file.",answer:{v:"salted__"},titleHtml:"Look at the first bytes of <code>offer.enc</code>. Which word does openssl write at the start?"},{id:"dec",title:"Open `old-offer.enc`. The password is in Mary's message. What was the price?",type:"answer_submitted",prompt:"Price",accept:["412,000","412000","412.000","412 000"],see:{t:"Encrypt a file",id:"s-encrypt-a-file"},near:[{k:"ans",v:"538,000",html:"That is the new offer. Open the old one."},{k:"cmd",re:"^openssl enc -d (?!.*-pbkdf2).*old-offer",fl:"",html:"The file was made with <code>-pbkdf2</code>. Without it, you get another key, and <code>bad decrypt</code>."},{k:"cmd",re:"^openssl enc (?!.*-d ).*old-offer",fl:"",html:"This encrypts it once more. Add <code>-d</code>."}],hints:["The option <code>-d</code> stands for decrypt.","<code>openssl enc -d -aes-256-cbc -pbkdf2 -in old-offer.enc</code>. Without <code>-out</code>, you read it on the screen.","The password is <code>Lantern-Pier-9</code>. The price was <strong>412,000</strong>."],learnHtml:"Now the other direction, with a file from last year. You need the same method, the same options and the right password. The file does not remember any of them.",answer:{v:"412,000"},titleHtml:"Open <code>old-offer.enc</code>. The password is in Mary&#39;s message. What was the price?"},{id:"wrong",title:"Try to open it with a wrong password, and read the error",type:"simulated_state",condition:"said(/openssl (enc )?.*-d\\b/, /bad decrypt/)",see:{t:"Filling up the last block",id:"s-filling-up-the-last-block"},near:[{k:"cmd",re:"-pass pass:Lantern-Pier-9",fl:"",html:"That is the right password. Try a wrong one this time."}],hints:["The same command once more, but type another password.","<code>openssl enc -d -aes-256-cbc -pbkdf2 -in old-offer.enc -pass pass:wrong</code>","The first word of the error is <code>bad decrypt</code>. In rare cases you see only rubbish. Then try another wrong password."],learnHtml:"What does it look like when it goes wrong? You will see this message often in your life, so meet it now, when nothing is at stake. openssl does not know which mistake it was.",answer:{cmds:["openssl enc -d -aes-256-cbc -pbkdf2 -in old-offer.enc -pass pass:wrong","openssl enc -d -aes-256-cbc -pbkdf2 -in old-offer.enc -pass pass:wrong2"]},titleHtml:"Try to open it with a wrong password, and read the error"},{id:"twice",title:"Encrypt `offer.txt` once more with the same password, as `offer2.enc`. Check that the two files are different",type:"simulated_state",condition:"made(/home/learner/aes/offer2.enc, plain, /home/learner/aes/offer.txt) && differs(/home/learner/aes/offer.enc, /home/learner/aes/offer2.enc) && tried(/^(cmp|diff|sha\\d+sum|md5sum|b2sum|xxd|ls|head|hexdump|od) .*offer/)",see:{t:"The start of the file",id:"s-the-start-of-the-file"},near:[{k:"if",cond:"made(/home/learner/aes/offer2.enc, plain, /home/learner/aes/offer.txt)",html:"Now compare the two files, with <code>cmp offer.enc offer2.enc</code>."}],hints:["Encrypt it again, with another name for the output.","<code>openssl enc -aes-256-cbc -pbkdf2 -in offer.txt -out offer2.enc</code>, with the same password.","Then compare: <code>cmp offer.enc offer2.enc</code>. They differ from byte 9 on, where the salt begins."],learnHtml:"Same file, same password. If the result were the same as well, an observer would know that you sent the same document again. The random <strong>salt</strong> prevents that.",answer:{cmds:["openssl enc -aes-256-cbc -pbkdf2 -in offer.txt -out offer2.enc","cmp offer.enc offer2.enc"]},titleHtml:"Encrypt <code>offer.txt</code> once more with the same password, as <code>offer2.enc</code>. Check that the two files are different"},{id:"size",title:"`cargo.bin` has 100 bytes. Encrypt it in the same way. How many bytes does the result have?",type:"answer_submitted",prompt:"Number of bytes",accept:["128"],see:{t:"Filling up the last block",id:"s-filling-up-the-last-block"},near:[{k:"ans",v:"112",html:"That is the encrypted data alone. openssl also writes 16 bytes at the start."},{k:"ans",v:"100",html:"That is the original. Look at the size of the encrypted file."}],hints:["Encrypt <code>cargo.bin</code> as <code>cargo.enc</code>, and look at the size with <code>ls -l</code>.","<code>openssl enc -aes-256-cbc -pbkdf2 -in cargo.bin -out cargo.enc</code>, then <code>ls -l cargo.enc</code>","100 is filled up to 112. With 16 bytes for the start of the file, that is <strong>128</strong>."],learnHtml:"AES works in blocks of 16 bytes. The last one is filled up, which is called <strong>padding</strong>. So the size of an encrypted file tells you nearly exactly how large the original was. Encryption hides the content, not the length.",answer:{v:"128"},titleHtml:"<code>cargo.bin</code> has 100 bytes. Encrypt it in the same way. How many bytes does the result have?"},{id:"sbox",title:"AES Viewer, tab **S-box**: which byte replaces the byte `53`?",type:"answer_submitted",prompt:"Byte in hex",accept:["ed","0xed"],see:{t:"Inside a block",id:"s-inside-a-block"},near:[{k:"ans",v:"ca",html:"That is <code>10</code>. You need row 5 and column 3."}],hints:["Open the <strong>AES Viewer</strong> with the violet icon, tab S-box.","Row 5, column 3. Or type 53 into the box.","<code>53</code> becomes <strong>ed</strong>."],learnHtml:"Open the engine. The first of the four steps replaces each byte with the help of a table, the <strong>S-box</strong>. It is printed in the standard, for everybody to read. The secret is only in the key.",answer:{v:"ed"},titleHtml:"AES Viewer, tab <strong>S-box</strong>: which byte replaces the byte <code>53</code>?"},{id:"spread",title:"Tab **Rounds**: compare with one changed bit. After which round do all 16 bytes differ for the first time?",type:"answer_submitted",prompt:"Round",accept:["2","round 2","two"],see:{t:"Inside a block",id:"s-inside-a-block"},near:[{k:"ans",v:"1",html:"After round 1, only 4 bytes differ. Go on."},{k:"ans",v:"10",html:"By then, certainly. But when did it happen first?"}],hints:["Tab <strong>Rounds</strong>. Switch on &quot;Compare with one changed bit&quot;, then press &quot;Next step&quot; again and again.","After round 1, four bytes differ. Go on until it says 16 of 16.","It happens in round <strong>2</strong>, at MixColumns."],learnHtml:"Turn on the second block, where one single bit is different at the start. Go forwards step by step. The orange fields are the bytes that are not the same any more. Good ciphers spread every change over the whole block.",answer:{v:"2"},titleHtml:"Tab <strong>Rounds</strong>: compare with one changed bit. After which round do all 16 bytes differ for the first time?"},{id:"rounds",title:"Take a random key with 256 bits. How many rounds does AES do now?",type:"answer_submitted",prompt:"Rounds",accept:["14","fourteen"],see:{t:"The idea",id:"s-the-idea"},near:[{k:"ans",v:"10",html:"That is AES-128. Press the button &quot;256 bits&quot;."}],hints:["There is a button for a random key with 256 bits.","The title shows &quot;Round 1 of ...&quot; when you go one step forwards.","AES-256 has <strong>14</strong> rounds."],learnHtml:"A longer key gives more possible keys. It also gives more rounds, so that all of the key is mixed in. The size of the block stays the same: 16 bytes.",answer:{v:"14"},titleHtml:"Take a random key with 256 bits. How many rounds does AES do now?"},{id:"raw",title:"`block.bin` is the block from the viewer. Encrypt it with openssl and the key `2b7e151628aed2a6abf7158809cf4f3c`. First 8 hex digits?",detail:"One block, no password, no padding: `-aes-128-ecb`, `-K`, `-nopad`.",type:"answer_submitted",prompt:"First 8 hex digits",accept:["3925841d","3925841d02dc09fbdc118597196a0b32"],see:{t:"From a password to a key",id:"s-from-a-password-to-a-key"},near:[{k:"cmd",re:"-aes-128-ecb (?!.*-nopad)",fl:"",html:"Without <code>-nopad</code>, openssl adds a second block. The first one is still right."},{k:"cmd",re:"-aes-128-ecb .*-k ",fl:"",html:"Small <code>-k</code> is a password. Capital <code>-K</code> is a key in hex."}],hints:["Method <code>-aes-128-ecb</code>, key <code>-K 2b7e151628aed2a6abf7158809cf4f3c</code>, then <code>-nopad -in block.bin</code>.","The result is raw bytes. Send it to <code>xxd -p</code>.","<code>openssl enc -aes-128-ecb -K 2b7e151628aed2a6abf7158809cf4f3c -nopad -in block.bin | xxd -p</code> starts with <strong>3925841d</strong>. The last step in the viewer shows the same bytes."],learnHtml:"The viewer and openssl must agree, or one of them is wrong. Give openssl the same block and the same key. This time there is no password: <code>-K</code> takes the key itself, in hex. The block is full, so it needs no padding.",answer:{v:"3925841d"},titleHtml:"<code>block.bin</code> is the block from the viewer. Encrypt it with openssl and the key <code>2b7e151628aed2a6abf7158809cf4f3c</code>. First 8 hex digits?",detailHtml:"One block, no password, no padding: <code>-aes-128-ecb</code>, <code>-K</code>, <code>-nopad</code>."},{id:"iter",title:"Make guessing slower: encrypt `offer.txt` as `strong.enc` with 600000 iterations",type:"simulated_state",condition:"made(/home/learner/aes/strong.enc, iter, 600000) && made(/home/learner/aes/strong.enc, plain, /home/learner/aes/offer.txt)",see:{t:"From a password to a key",id:"s-from-a-password-to-a-key"},near:[{k:"if",cond:"made(/home/learner/aes/strong.enc) && !made(/home/learner/aes/strong.enc, iter, 600000)",html:"It is encrypted, but with fewer repeats. Count the zeros: <code>-iter 600000</code>."}],hints:["There is an option for the number of repeats, short for iterations.","Add <code>-iter 600000</code>, and write to <code>strong.enc</code>.","<code>openssl enc -aes-256-cbc -pbkdf2 -iter 600000 -in offer.txt -out strong.enc</code>"],learnHtml:"Whoever steals the file can try passwords at home. Each try must first turn the password into a key. The more work that is, the slower the attack. 10,000 repeats were a good number many years ago.",answer:{cmds:["openssl enc -aes-256-cbc -pbkdf2 -iter 600000 -in offer.txt -out strong.enc"]},titleHtml:"Make guessing slower: encrypt <code>offer.txt</code> as <code>strong.enc</code> with 600000 iterations"},{id:"pass",title:"Put a random password into `secret.pass`, readable only for you, and encrypt `offer.txt` as `auto.enc` with that file",type:"simulated_state",condition:"mode(/home/learner/aes/secret.pass, 600) && has(/home/learner/aes/secret.pass, /^\\S{16,}/) && made(/home/learner/aes/auto.enc, plain, /home/learner/aes/offer.txt) && typed(/openssl .*-pass(in)? file:\\S*secret\\.pass/)",see:{t:"Keep the password out of sight",id:"s-keep-the-password-out-of-sight"},near:[{k:"if",cond:"exists(/home/learner/aes/secret.pass) && !mode(/home/learner/aes/secret.pass, 600)",html:"Others can still read the password file. <code>chmod 600 secret.pass</code>."},{k:"cmd",re:"-pass secret\\.pass",fl:"",html:"openssl wants to know what kind of source it is: <code>-pass file:secret.pass</code>."}],hints:["Three steps: make the password file, protect it, use it.","<code>openssl rand -base64 24 &gt; secret.pass</code>, then <code>chmod 600 secret.pass</code>.","<code>openssl enc -aes-256-cbc -pbkdf2 -in offer.txt -out auto.enc -pass file:secret.pass</code>"],learnHtml:"A backup at night cannot ask you for a password. Many scripts then have it in plain sight. Put it into its own file, make it random, and let nobody else read it.",answer:{cmds:["openssl rand -base64 24 > secret.pass","chmod 600 secret.pass","openssl enc -aes-256-cbc -pbkdf2 -in offer.txt -out auto.enc -pass file:secret.pass"]},titleHtml:"Put a random password into <code>secret.pass</code>, readable only for you, and encrypt <code>offer.txt</code> as <code>auto.enc</code> with that file"},{id:"gone",title:"Prove that you can open `auto.enc` again, and then delete the readable `offer.txt`",type:"simulated_state",condition:"typed(/openssl (enc )?.*-d\\b.*auto\\.enc|openssl (enc )?.*auto\\.enc.*-d\\b/) && gone(/home/learner/aes/offer.txt)",see:{t:"Keep the password out of sight",id:"s-keep-the-password-out-of-sight"},near:[{k:"if",cond:"gone(/home/learner/aes/offer.txt)",html:"The original is gone. Now show that you can still open <code>auto.enc</code>."}],hints:["Decrypt <code>auto.enc</code> with the password file. The text must appear on the screen.","<code>openssl enc -d -aes-256-cbc -pbkdf2 -in auto.enc -pass file:secret.pass</code>","If you can read it, <code>rm offer.txt</code>."],learnHtml:"Encryption helps little when the readable file still lies beside it. But first test the way back. People have lost years of photos because they skipped this step.",answer:{cmds:["openssl enc -d -aes-256-cbc -pbkdf2 -in auto.enc -pass file:secret.pass","rm offer.txt"]},titleHtml:"Prove that you can open <code>auto.enc</code> again, and then delete the readable <code>offer.txt</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does symmetric encryption mean?",options:["The file keeps its size","Both sides use the same key","Two keys that fit together","It works in both directions of the network"],correct:1,explanation:"One key locks and unlocks. The hard question is how the other side gets it. Labs 9 and 10 answer that.",promptHtml:"What does symmetric encryption mean?",optionsHtml:["The file keeps its size","Both sides use the same key","Two keys that fit together","It works in both directions of the network"],explHtml:"One key locks and unlocks. The hard question is how the other side gets it. Labs 9 and 10 answer that."},{id:"q2",prompt:"How large is a block of AES-256?",options:["256 bits, which is why it has this name","32 bytes, twice as much as in AES-128","16 bytes, as in every AES","As large as the file that you encrypt"],correct:2,explanation:"The number in the name is the size of the key. The block always has 128 bits.",promptHtml:"How large is a block of AES-256?",optionsHtml:["256 bits, which is why it has this name","32 bytes, twice as much as in AES-128","16 bytes, as in every AES","As large as the file that you encrypt"],explHtml:"The number in the name is the size of the key. The block always has 128 bits."},{id:"q3",prompt:"What does PBKDF2 do?",options:["It checks whether somebody changed the file","It hides the file from other users of the system","It compresses the file before it is encrypted","It turns a password into a key, slowly"],correct:3,explanation:"A password is not a key. Thousands of repeats make every guess expensive.",promptHtml:"What does PBKDF2 do?",optionsHtml:["It checks whether somebody changed the file","It hides the file from other users of the system","It compresses the file before it is encrypted","It turns a password into a key, slowly"],explHtml:"A password is not a key. Thousands of repeats make every guess expensive."},{id:"q4",prompt:"What is wrong with `openssl enc ... -pass pass:Secret` in a script?",options:["openssl then takes a much weaker key for the encryption","Others see the password in the script and in `ps`","It is slower than typing the password","Nothing, scripts are always private"],correct:1,explanation:"Everybody who can run `ps` can see the arguments of a program. Use `-pass file:` or `-pass env:`.",promptHtml:"What is wrong with <code>openssl enc ... -pass pass:Secret</code> in a script?",optionsHtml:["openssl then takes a much weaker key for the encryption","Others see the password in the script and in <code>ps</code>","It is slower than typing the password","Nothing, scripts are always private"],explHtml:"Everybody who can run <code>ps</code> can see the arguments of a program. Use <code>-pass file:</code> or <code>-pass env:</code>."},{id:"q5",prompt:"openssl says `bad decrypt`. What do you know?",options:["The password, an option or the file is wrong","The password was right, but the disk is full","The key was longer than AES allows it to be","The file is empty or was never encrypted"],correct:0,explanation:"It only sees that the padding at the end makes no sense. About once in 256 tries, a wrong password even gives rubbish without any error.",promptHtml:"openssl says <code>bad decrypt</code>. What do you know?",optionsHtml:["The password, an option or the file is wrong","The password was right, but the disk is full","The key was longer than AES allows it to be","The file is empty or was never encrypted"],explHtml:"It only sees that the padding at the end makes no sense. About once in 256 tries, a wrong password even gives rubbish without any error."}],groups:[{title:"Lock and unlock a file",checks:["enc","salted","dec","wrong"]},{title:"What the outside shows",checks:["twice","size"]},{title:"Inside the block",checks:["sbox","spread","rounds","raw"]},{title:"Passwords and scripts",checks:["iter","pass","gone"]}],walk:`<ol>
<li><code>openssl enc -aes-256-cbc -pbkdf2 -in offer.txt -out offer.enc</code></li>
<li><code>xxd offer.enc | head -1</code>: Salted__</li>
<li><code>openssl enc -d -aes-256-cbc -pbkdf2 -in old-offer.enc</code>, password Lantern-Pier-9: 412,000</li>
<li>The same with a wrong password: bad decrypt</li>
<li>Encrypt again as offer2.enc, then <code>cmp offer.enc offer2.enc</code></li>
<li>Encrypt cargo.bin, <code>ls -l</code>: 128 bytes</li>
<li>AES Viewer, S-box, 53: ed</li>
<li>Rounds, with one changed bit: all 16 after round 2</li>
<li>Button &quot;256 bits&quot;: 14 rounds</li>
<li><code>openssl enc -aes-128-ecb -K 2b7e... -nopad -in block.bin | xxd -p</code>: 3925841d</li>
<li>Add <code>-iter 600000</code>, output strong.enc</li>
<li>Password file with mode 600, <code>-pass file:secret.pass</code>, output auto.enc</li>
<li>Decrypt auto.enc, then <code>rm offer.txt</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to lock and unlock a file with openssl</li>
<li>What happens inside AES, step by step</li>
<li>How a password becomes a key</li>
<li>How to keep the password out of sight</li>
</ul>
<h2 id="s-the-idea">The idea</h2>
<p><strong>Symmetric encryption</strong> uses one key for both directions. Whoever can lock can also unlock. It is fast, and it does nearly all the work in the world: your disk, your Wi-Fi, every web page and every chat.</p>
<p>The standard is <strong>AES</strong>, the Advanced Encryption Standard. It was chosen in 2000 after an open competition, and published in 2001. The winner came from two Belgians, Joan Daemen and Vincent Rijmen. The method is completely public. After more than 20 years, nobody knows a practical attack on AES itself.</p>
<p>AES comes in three sizes, named after the key:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Key</th>
<th>Block</th>
<th>Rounds</th>
</tr>
</thead>
<tbody><tr>
<td>AES-128</td>
<td>16 bytes</td>
<td>16 bytes</td>
<td>10</td>
</tr>
<tr>
<td>AES-192</td>
<td>24 bytes</td>
<td>16 bytes</td>
<td>12</td>
</tr>
<tr>
<td>AES-256</td>
<td>32 bytes</td>
<td>16 bytes</td>
<td>14</td>
</tr>
</tbody></table></div>
<p>All three are safe. AES-256 is often a rule for secret documents.</p>
<h2 id="s-encrypt-a-file">Encrypt a file</h2>
<pre><code>openssl enc -aes-256-cbc -pbkdf2 -in offer.txt -out offer.enc
openssl enc -d -aes-256-cbc -pbkdf2 -in offer.enc -out offer.txt
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>-aes-256-cbc</code></td>
<td>Method, key size and mode. The mode is the subject of the next lab</td>
</tr>
<tr>
<td><code>-d</code></td>
<td>Decrypt</td>
</tr>
<tr>
<td><code>-in</code>, <code>-out</code></td>
<td>Files. Without <code>-out</code>, the result goes to the screen</td>
</tr>
<tr>
<td><code>-pbkdf2</code></td>
<td>Turn the password into a key in a modern way</td>
</tr>
<tr>
<td><code>-iter 600000</code></td>
<td>How often the work is repeated</td>
</tr>
<tr>
<td><code>-a</code></td>
<td>Write or read Base64</td>
</tr>
<tr>
<td><code>-pass pass:WORD</code></td>
<td>Password on the command line. Only for tests</td>
</tr>
<tr>
<td><code>-pass file:NAME</code></td>
<td>Password from the first line of a file</td>
</tr>
</tbody></table></div>
<p>You must use the same options in both directions. The file does not say how it was made. A wrong password, a missing <code>-pbkdf2</code> or another <code>-iter</code> all give the same message: <code>bad decrypt</code>.</p>
<h2 id="s-the-start-of-the-file">The start of the file</h2>
<p>The first 16 bytes are not secret:</p>
<pre><code>53 61 6c 74 65 64 5f 5f   Salted__
7e 91 50 24 2e 05 a5 9f   the salt, 8 random bytes
</code></pre>
<p>The <strong>salt</strong> is new each time. That is why the same file with the same password gives a completely different result. An observer cannot see that you sent the same document twice.</p>
<h2 id="s-from-a-password-to-a-key">From a password to a key</h2>
<p>AES needs 32 bytes, and your password is a word. A <strong>key derivation function</strong> makes the key from the password and the salt. <strong>PBKDF2</strong> is the one in openssl. It repeats a hash many times, so that every guess of an attacker costs time.</p>
<p>The default of openssl is 10,000 repeats. That is little today. OWASP recommends 600,000 for PBKDF2 with SHA-256. Without <code>-pbkdf2</code>, openssl uses an old method with one single round, and warns you.</p>
<p>If you have a real random key, you do not need any of this. <code>-K</code> takes the key in hex, and <code>-iv</code> the start value.</p>
<h2 id="s-inside-a-block">Inside a block</h2>
<p>AES cuts the data into blocks of 16 bytes and writes each one into a square of 4 × 4. Then it repeats four small steps. One pass is a <strong>round</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>What it does</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SubBytes</strong></td>
<td>Replaces every byte with the help of a fixed table, the S-box</td>
<td>Breaks up simple patterns</td>
</tr>
<tr>
<td><strong>ShiftRows</strong></td>
<td>Moves the rows sideways</td>
<td>Spreads the bytes over the columns</td>
</tr>
<tr>
<td><strong>MixColumns</strong></td>
<td>Mixes the four bytes of each column</td>
<td>Every byte now depends on four others</td>
</tr>
<tr>
<td><strong>AddRoundKey</strong></td>
<td>Combines each byte with the round key, by XOR</td>
<td>Brings in the secret</td>
</tr>
</tbody></table></div>
<p>Do you recognise substitution and transposition from lab 2? Alone, they are weak. Together, repeated ten times or more, they are strong.</p>
<p>The <strong>AES Viewer</strong> shows every step with the example of the official standard. Turn on &quot;Compare with one changed bit&quot;, and watch the difference grow. After one round it has reached 4 bytes, and after two rounds all 16. The remaining rounds are the safety distance.</p>
<h2 id="s-filling-up-the-last-block">Filling up the last block</h2>
<p>A file is seldom a multiple of 16 bytes. So the last block is filled up. This is called <strong>padding</strong>. If 12 bytes are missing, 12 bytes with the value 12 are added. If nothing is missing, a whole new block is added, so that the receiver always knows what to remove.</p>
<p>For a file of 100 bytes: 100 + 12 = 112. With the 16 bytes at the start, the result has 128.</p>
<p>When you decrypt with a wrong key, the padding at the end is nonsense. This is how openssl notices.</p>
<h2 id="s-keep-the-password-out-of-sight">Keep the password out of sight</h2>
<p>A password on the command line lands in the history, and other users can see it in the output of <code>ps</code>. In a script, it lies in every backup. Better:</p>
<pre><code>openssl rand -base64 24 &gt; secret.pass
chmod 600 secret.pass
openssl enc -aes-256-cbc -pbkdf2 -in a.txt -out a.enc -pass file:secret.pass
</code></pre>
<p>And before you delete the original, always test that you can open the encrypted file. Encryption without a tested key is a very thorough way to lose data.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/fips/197/final" target="_blank" rel="noopener noreferrer">FIPS 197, the AES standard</a></li>
<li><a href="https://docs.openssl.org/3.0/man1/openssl-enc/" target="_blank" rel="noopener noreferrer">openssl enc manual</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8018" target="_blank" rel="noopener noreferrer">RFC 8018, PBKDF2</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"rijndael",title:"How do you say Rijndael?",story:"Before it became AES, the cipher was called Rijndael, after its inventors Rijmen and Daemen. Nobody outside Belgium could say it. On their website they offered help: if you are Dutch, it is easy. If not, Reign Dahl, Rain Doll and Rhine Dahl are fine.",clue:"What was the name of AES before it won? Say it in the terminal.",when:"tried(/rijndael/i)",link:["Rijndael and the competition","https://en.wikipedia.org/wiki/Advanced_Encryption_Standard_process"],clueHtml:"What was the name of AES before it won? Say it in the terminal."},{id:"stick-figures",title:"AES as a play with stick figures",story:"In 2009, a developer could not find an explanation of AES that he liked. So he drew one, with stick figures, in four acts. There is a contest, a hero, a secret handshake, and a part where he warns you that mathematics is coming.",clue:"Look up the very last byte of the S-box, `ff`.",when:"aes.sbox == ff",link:["A stick figure guide to AES","https://www.moserware.com/2009/09/stick-figure-guide-to-advanced.html"],clueHtml:"Look up the very last byte of the S-box, <code>ff</code>."},{id:"yellow",title:"Exactly sixteen bytes",story:"YELLOW SUBMARINE has 16 characters, just as many as a block of AES. So it became the favourite key of a famous set of crypto puzzles on the internet. Thousands of people have learned to break bad encryption with a song by the Beatles in their head.",clue:"Which song title of the Beatles, with its space, has exactly 16 bytes? Count them in the terminal.",when:"tried(/yellow submarine/i)",link:["Yellow Submarine","https://en.wikipedia.org/wiki/Yellow_Submarine_(song)"],clueHtml:"Which song title of the Beatles, with its space, has exactly 16 bytes? Count them in the terminal."}]},{schema_version:1,id:"08-modes",title:"Block modes, or the ship you can still see",summary:"Encrypt a picture and still see the ship, change a payment without knowing the key, and choose a mode that prevents both.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["ecb","cbc","ctr","gcm","iv","authenticated encryption"],objectives:["Explain why ECB leaks patterns","Say what an IV is for","Show that encryption alone does not stop changes","Choose authenticated encryption"],standards:{cwe:["CWE-327","CWE-329","CWE-353","CWE-1204"],nist:["SP 800-38A","SP 800-38D"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/modes",apps:["terminal","modes","files","editor","guide"],open:["modes"],banner:!1,notify:{title:"From Paige",body:"ShipSync encrypts everything with AES, says the maker. But look at the picture that it sent. I can see our ship in it!",icon:"modes"},crypto:{make:[{enc:"/home/learner/modes/list.ecb",from:"/home/learner/modes/list.txt",key:"8f1d6c40a2b97e530c4e21d7fa3b6895",cipher:"aes-128-ecb",nopad:!0,age:1},{enc:"/home/learner/modes/report-1.cbc",text:`Weekly report from the harbour. All cranes work. The new pier opens in spring.
`,key:"8f1d6c40a2b97e530c4e21d7fa3b6895",iv:"0f1e2d3c4b5a69788796a5b4c3d2e1f0",cipher:"aes-128-cbc",age:14},{enc:"/home/learner/modes/report-2.cbc",text:`Weekly report from the harbour. Crane 2 is broken. The new pier opens in summer.
`,key:"8f1d6c40a2b97e530c4e21d7fa3b6895",iv:"0f1e2d3c4b5a69788796a5b4c3d2e1f0",cipher:"aes-128-cbc",age:7},{enc:"/home/learner/modes/payment.ctr",text:`PAY 0100 EUR TO TIDEWATER TOOLS
`,key:"8f1d6c40a2b97e530c4e21d7fa3b6895",iv:"0f1e2d3c4b5a69788796a5b4c3d2e1f0",cipher:"aes-128-ctr",mode:"664",age:0}]},files:[{path:"/home/learner/modes/list.txt",content:`CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER  FULL
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER  FULL
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER  FULL
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
SEA LANTERN  AT
CONTAINER EMPTY
HLXU  4481 FULL
CONTAINER  FULL
THE NORTH PIER.
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER  FULL
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER  FULL
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
CONTAINER EMPTY
`,age:1},{path:"/home/learner/modes/bank.sh",mode:"755",content:`#!/bin/bash
# The bank opens the payment with its key
openssl enc -d -aes-128-ctr -K 8f1d6c40a2b97e530c4e21d7fa3b6895 -iv 0f1e2d3c4b5a69788796a5b4c3d2e1f0 -in payment.ctr
`,age:5},{path:"/home/learner/modes/contract.txt",content:`Contract between Harbourline and Northgate
The crane is rented for 24 months.
Price for each month: 1,950
`,age:2},{path:"/home/learner/modes/shipsync.conf",content:`# ShipSync settings
server = sync.harbourline.lab
interval = 300

[encryption]
cipher = aes-128-ecb
keyfile = /etc/shipsync/key
`,age:90}]},checks:[{id:"see",title:"The Mode Viewer encrypts a picture with AES, in the mode ECB. What can you still see in the encrypted one?",type:"answer_submitted",prompt:"I see a...",accept:["ship","a ship","the ship","boat","a boat","container ship","a container ship"],see:{t:"ECB: every block alone",id:"s-ecb-every-block-alone"},near:[{k:"ans",v:"penguin",html:"That is the famous example from the textbooks. What is it here?"},{k:"ans",v:"noise",html:"Look at the picture in the middle once more, a little from the side."}],hints:["Look at the picture in the middle.","It has the same shape as the one on the left, only in wild colours.","You see a <strong>ship</strong>."],learnHtml:"Every block of this picture was encrypted with real AES and a random key. No mistake in the cipher. And still, everybody can see what it shows. Encryption can be strong and useless at the same time.",answer:{v:"ship"},titleHtml:"The Mode Viewer encrypts a picture with AES, in the mode ECB. What can you still see in the encrypted one?"},{id:"cbc",title:"Change the mode to CBC, and make a new IV. The key stays the same",type:"simulated_state",condition:"modes.cbc && modes.newiv",see:{t:"CBC: a chain",id:"s-cbc-a-chain"},near:[{k:"if",cond:"modes.cbc && !modes.newiv",html:"Now make a new IV with the button at the top."}],hints:["The modes are the buttons at the top.","Press <strong>CBC</strong>. The ship disappears in the noise.","Then press <strong>New IV</strong>."],learnHtml:"In <strong>CBC</strong>, each block depends on all blocks before it. The first one depends on the <strong>IV</strong>, a random start value. Press &quot;New IV&quot; a few times: the same picture, the same key, and always another result.",answer:{steps:["Then press <strong>New IV</strong>."]},titleHtml:"Change the mode to CBC, and make a new IV. The key stays the same"},{id:"equal",title:"How many blocks are now equal to an earlier one?",type:"answer_submitted",prompt:"Number",accept:["0","none","zero"],see:{t:"CBC: a chain",id:"s-cbc-a-chain"},near:[{k:"ans",v:"4800",html:"That is the number of all blocks. How many of them are equal to an earlier one?"}],hints:["The number stands under the pictures, next to &quot;Blocks&quot;.","Make sure that CBC is chosen.","There are <strong>0</strong> equal blocks."],learnHtml:"The viewer counts the blocks that look like an earlier one. In ECB, most of them do. That is exactly what your eye saw. Good encryption leaves nothing to count.",answer:{v:"0"},titleHtml:"How many blocks are now equal to an earlier one?"},{id:"count",title:"`list.ecb` is a file in ECB mode. Without the key: how often does its most common block come?",detail:"`xxd -p -c16` prints one block on each line.",type:"answer_submitted",prompt:"Number",accept:["31"],see:{t:"ECB: every block alone",id:"s-ecb-every-block-alone"},near:[{k:"ans",v:"40",html:"That is the number of all blocks. How often does the most common one come?"},{k:"ans",v:"6",html:"That is the second one. Look at the first line."}],hints:["Print one block on each line: <code>xxd -p -c16 list.ecb</code>.","Then count the lines, as always: <code>sort | uniq -c | sort -rn</code>.","The most common block comes <strong>31</strong> times. It is probably &quot;CONTAINER EMPTY&quot;."],learnHtml:"The same in a file, without any picture. You do not have the key. But you can count, as with the letters in lab 2. One block comes again and again, so somebody who knows a little about the company can guess what it means.",answer:{v:"31"},titleHtml:"<code>list.ecb</code> is a file in ECB mode. Without the key: how often does its most common block come?",detailHtml:"<code>xxd -p -c16</code> prints one block on each line."},{id:"fix",title:"Encrypt `list.txt` yourself with `-aes-128-cbc` as `list.cbc`, and count its blocks in the same way",type:"simulated_state",condition:"made(/home/learner/modes/list.cbc, cipher, aes-128-cbc) && made(/home/learner/modes/list.cbc, plain, /home/learner/modes/list.txt) && tried(/xxd .*list\\.cbc.*uniq/)",see:{t:"CBC: a chain",id:"s-cbc-a-chain"},near:[{k:"if",cond:"made(/home/learner/modes/list.cbc, cipher, aes-128-cbc)",html:"Encrypted. Now count the blocks: <code>xxd -p -c16 list.cbc | sort | uniq -c | sort -rn | head</code>."},{k:"if",cond:"made(/home/learner/modes/list.cbc) && !made(/home/learner/modes/list.cbc, cipher, aes-128-cbc)",html:"That was another method. Take <code>-aes-128-cbc</code>."}],hints:["The command from the last lab, with <code>-aes-128-cbc</code>. Any password.","<code>openssl enc -aes-128-cbc -pbkdf2 -in list.txt -out list.cbc</code>","Then <code>xxd -p -c16 list.cbc | sort | uniq -c | sort -rn | head</code>. Every block comes once."],learnHtml:"Now do better. Take the same list in CBC mode, and look for patterns again. This is a good test that you can do with every tool that promises encryption.",answer:{cmds:["openssl enc -aes-128-cbc -pbkdf2 -in list.txt -out list.cbc","xxd -p -c16 list.cbc | sort | uniq -c | sort -rn | head -4"]},titleHtml:"Encrypt <code>list.txt</code> yourself with <code>-aes-128-cbc</code> as <code>list.cbc</code>, and count its blocks in the same way"},{id:"iv",title:"`report-1.cbc` and `report-2.cbc` were made with the same key **and the same IV**. How many of their first blocks are equal?",type:"answer_submitted",prompt:"Number of blocks",accept:["2","two"],see:{t:"CBC: a chain",id:"s-cbc-a-chain"},near:[{k:"ans",v:"32",html:"That is the number of bytes. One block has 16."}],hints:["Print both files, one block on each line, and compare from the top.","<code>xxd -p -c16 report-1.cbc | head -4</code>, and the same for report-2.cbc.","The first <strong>2</strong> blocks are equal. So the first 32 letters are the same in both reports."],learnHtml:"The program that made these reports always uses the same IV. So two reports that begin with the same words also begin with the same encrypted blocks. The observer reads nothing, but learns something.",answer:{v:"2"},titleHtml:"<code>report-1.cbc</code> and <code>report-2.cbc</code> were made with the same key <strong>and the same IV</strong>. How many of their first blocks are equal?"},{id:"flipcbc",title:"Mode Viewer, CBC: click into the encrypted picture, as an attacker on the way would do. Look at the decrypted one",type:"simulated_state",condition:"modes.flip.cbc",see:{t:"Encryption does not stop changes",id:"s-encryption-does-not-stop-changes"},near:[{k:"if",cond:"modes.flip.ecb && modes.mode == ecb",html:"That was ECB. Choose CBC and click again."}],hints:["Choose CBC, and click in the middle of the encrypted picture.","A small line of four dots is broken in the decrypted picture. That is one block.","A click into the picture is enough. The numbers below say how many bytes are wrong."],learnHtml:"Until now, the attacker only looked. Now they change something on the way. They do not have the key. Click anywhere in the encrypted picture: that changes one single bit. Look closely at the decrypted picture.",answer:{steps:["A click into the picture is enough.","The numbers below say how many bytes are wrong."]},titleHtml:"Mode Viewer, CBC: click into the encrypted picture, as an attacker on the way would do. Look at the decrypted one"},{id:"flipctr",title:"Do the same in CTR. How many bytes are wrong after decryption?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"CTR: a stream",id:"s-ctr-a-stream"},near:[{k:"ans",v:"0",html:"Did you click into the encrypted picture? One bit must be changed."},{k:"ans",v:"17",html:"That was CBC. Choose CTR and click once."}],hints:["Press <strong>CTR</strong>, and click once into the encrypted picture.","Read &quot;Wrong bytes after decryption&quot;.","Only <strong>1</strong> byte is wrong: the one that you changed."],learnHtml:"CBC at least left some rubbish behind. In <strong>CTR</strong>, the damage is exactly as small as the change. For a payment, this is not good news. It means that an attacker can aim.",answer:{v:"1"},titleHtml:"Do the same in CTR. How many bytes are wrong after decryption?"},{id:"pay",title:"`payment.ctr` says PAY 0100 EUR. Make it 9100, without the key. `./bank.sh` shows what the bank reads",detail:"The digit is byte 4, counted from 0. To turn a 0 into a 9, the byte must be combined with `0x09` by XOR.",type:"simulated_state",condition:"openLike(/home/learner/modes/payment.ctr aes-128-ctr 8f1d6c40a2b97e530c4e21d7fa3b6895 0f1e2d3c4b5a69788796a5b4c3d2e1f0, /^PAY 9100 EUR TO TIDEWATER/)",see:{t:"Encryption does not stop changes",id:"s-encryption-does-not-stop-changes"},near:[{k:"if",cond:"size(/home/learner/modes/payment.ctr, 5)",html:"<code>dd</code> cut the file off. Without <code>conv=notrunc</code>, everything after your byte is lost. Press Reset at the top to get the file back."},{k:"if",cond:"openLike(/home/learner/modes/payment.ctr aes-128-ctr 8f1d6c40a2b97e530c4e21d7fa3b6895 0f1e2d3c4b5a69788796a5b4c3d2e1f0, /^PAY 0100/) && tried(/dd .*payment/)",html:"The bank still reads 0100. If you did the step twice, the second XOR took the first one back."},{k:"if",cond:"openLike(/home/learner/modes/payment.ctr aes-128-ctr 8f1d6c40a2b97e530c4e21d7fa3b6895 0f1e2d3c4b5a69788796a5b4c3d2e1f0, /^PAY(?! )|^PAY \\D/)",html:"Another place was changed. Count from 0: P is 0, A is 1, Y is 2, the space is 3."}],hints:["Read byte 4: <code>b=$(xxd -s 4 -l 1 -p payment.ctr)</code>. Calculate the new one: <code>n=$(printf %02x $((0x$b ^ 0x09)))</code>.","Write it back to the same place: <code>printf &quot;\\x$n&quot; | dd of=payment.ctr bs=1 seek=4 conv=notrunc</code>.","Type the three lines one after the other. Then <code>./bank.sh</code> reads PAY 9100 EUR TO TIDEWATER TOOLS."],learnHtml:"Now aim. You know what the message looks like, but you do not have the key. The digit 0 is the byte 30, and 9 is 39. The difference is 09. Combine the encrypted byte with 09 by XOR, and the bank reads a 9. The lesson has the three lines that you need.",answer:{cmds:["b=$(xxd -s 4 -l 1 -p payment.ctr)","n=$(printf %02x $((0x$b ^ 0x09)))",'printf "\\x$n" | dd of=payment.ctr bs=1 seek=4 conv=notrunc',"./bank.sh"]},titleHtml:"<code>payment.ctr</code> says PAY 0100 EUR. Make it 9100, without the key. <code>./bank.sh</code> shows what the bank reads",detailHtml:"The digit is byte 4, counted from 0. To turn a 0 into a 9, the byte must be combined with <code>0x09</code> by XOR."},{id:"gcm",title:"Try the same attack in the Mode Viewer against GCM",type:"simulated_state",condition:"modes.flip.gcm",see:{t:"GCM: secrecy and a check",id:"s-gcm-secrecy-and-a-check"},near:[{k:"if",cond:"modes.mode == gcm && !modes.flip.gcm",html:"GCM is chosen. Now click into the encrypted picture."}],hints:["Press <strong>GCM</strong>, and click into the encrypted picture.","The right side is empty now, and says why.","One click is enough. Compare it with what happened in CTR."],learnHtml:"<strong>GCM</strong> calculates a tag over the whole encrypted message. You can still change a bit. But you cannot calculate the new tag without the key. The receiver notices, and shows nothing at all.",answer:{steps:["One click is enough.","Compare it with what happened in CTR."]},titleHtml:"Try the same attack in the Mode Viewer against GCM"},{id:"gpg",title:"Lock `contract.txt` with `gpg -c`. gpg adds a check against changes by itself",type:"simulated_state",condition:"made(/home/learner/modes/contract.txt.gpg, kind, gpg) || made(/home/learner/modes/contract.txt.asc, kind, gpg)",see:{t:"In the terminal",id:"s-in-the-terminal"},near:[{k:"prog",name:"gpg"}],hints:["The command is short: the program, the option, the file.","<code>gpg -c contract.txt</code>. It asks for a passphrase twice.","The result is <code>contract.txt.gpg</code>. Remember the passphrase for the next task."],learnHtml:"<code>openssl enc</code> cannot do this. For files, take a tool that encrypts and checks in one step. <code>gpg</code> does it without being asked. <code>-c</code> means: with a passphrase, no key pair needed.",answer:{cmds:["gpg -c contract.txt"]},titleHtml:"Lock <code>contract.txt</code> with <code>gpg -c</code>. gpg adds a check against changes by itself"},{id:"broken",title:"Change one byte near the end of `contract.txt.gpg`, and try to open it",type:"simulated_state",condition:"gpg.fail == mdc",see:{t:"In the terminal",id:"s-in-the-terminal"},near:[{k:"if",cond:"gpg.fail == key",html:"That was a wrong passphrase. Use the one from the last task."},{k:"cmd",re:"^dd .*contract(?!.*notrunc)|\\| *dd .*contract(?!.*notrunc)",fl:"",html:"Add <code>conv=notrunc</code>, or <code>dd</code> cuts the file off."}],hints:["<code>printf X | dd of=contract.txt.gpg bs=1 seek=165 conv=notrunc</code> writes one X near the end.","Then open it: <code>gpg -d contract.txt.gpg</code>, with the right passphrase.","gpg says: encrypted message has been manipulated."],learnHtml:"Play the attacker once more, and damage the file. A tool with a good check does not shrug. It says loudly that somebody touched the message.",answer:{cmds:["printf X | dd of=contract.txt.gpg bs=1 seek=165 conv=notrunc","gpg -d contract.txt.gpg"]},titleHtml:"Change one byte near the end of <code>contract.txt.gpg</code>, and try to open it"},{id:"conf",title:"Repair `shipsync.conf`: choose a mode that hides patterns **and** notices changes",type:"simulated_state",condition:"has(/home/learner/modes/shipsync.conf, /^cipher *= *(aes-(128|256)-gcm|chacha20-poly1305) *$/im) && has(/home/learner/modes/shipsync.conf, /^keyfile/m)",see:{t:"GCM: secrecy and a check",id:"s-gcm-secrecy-and-a-check"},near:[{k:"if",cond:"has(/home/learner/modes/shipsync.conf, /cipher *= *aes-\\d+-(cbc|ctr)/)",html:"This hides the patterns, but does not notice changes. You have just changed a payment in CTR yourself."}],hints:["Open the settings: <code>nano shipsync.conf</code>. Which word in the line <code>cipher</code> is the problem?","A mode with a tag is needed. The table in the lesson shows two good ones.","Change the line to <code>cipher = aes-256-gcm</code>."],learnHtml:"Now the answer for Paige. ShipSync did use AES, as the maker said. Only the mode was wrong, and one line repairs it. Every connected system must get the same setting, and old data must be encrypted again.",answer:{cmds:["sed -i 's/aes-128-ecb/aes-256-gcm/' shipsync.conf"]},titleHtml:"Repair <code>shipsync.conf</code>: choose a mode that hides patterns <strong>and</strong> notices changes"}],flags:[],quiz:[{id:"q1",prompt:"Why can you see the ship in ECB?",options:["A picture is too large for a block cipher","AES with 128 bits is too weak for pictures","Equal blocks of the picture stay equal","The key was used for more than one picture"],correct:2,explanation:"AES did its work on every block. But the pattern of equal blocks is the picture.",promptHtml:"Why can you see the ship in ECB?",optionsHtml:["A picture is too large for a block cipher","AES with 128 bits is too weak for pictures","Equal blocks of the picture stay equal","The key was used for more than one picture"],explHtml:"AES did its work on every block. But the pattern of equal blocks is the picture."},{id:"q2",prompt:"What is an IV?",options:["A second key that both sides keep secret","A checksum at the end of the message","A random start value, new for each message","The number of bytes in one block"],correct:2,explanation:"It makes the same message look different each time. For CBC it must also be impossible to predict.",promptHtml:"What is an IV?",optionsHtml:["A second key that both sides keep secret","A checksum at the end of the message","A random start value, new for each message","The number of bytes in one block"],explHtml:"It makes the same message look different each time. For CBC it must also be impossible to predict."},{id:"q3",prompt:"A message is encrypted in CTR mode. What can an attacker without the key do?",options:["Nothing at all, because AES is not broken","Calculate the key from the counter","Read the first block, because it has no IV","Change chosen bits without being noticed"],correct:3,explanation:"Encryption hides. It does not protect against changes. For that you need a tag.",promptHtml:"A message is encrypted in CTR mode. What can an attacker without the key do?",optionsHtml:["Nothing at all, because AES is not broken","Calculate the key from the counter","Read the first block, because it has no IV","Change chosen bits without being noticed"],explHtml:"Encryption hides. It does not protect against changes. For that you need a tag."},{id:"q4",prompt:"What does GCM add to CTR?",options:["A key that is twice as long","A compression, so that the result needs less space","A tag, so that every change is noticed","Four more rounds for each block"],correct:2,explanation:"This is authenticated encryption, AEAD: secrecy and protection against changes in one step.",promptHtml:"What does GCM add to CTR?",optionsHtml:["A key that is twice as long","A compression, so that the result needs less space","A tag, so that every change is noticed","Four more rounds for each block"],explHtml:"This is authenticated encryption, AEAD: secrecy and protection against changes in one step."},{id:"q5",prompt:"What must never happen with GCM?",options:["A nonce that is sent openly with the message","A key that has only 128 bits","Pictures and texts encrypted with one key","The same nonce used twice with one key"],correct:3,explanation:"With a repeated nonce, GCM loses both the secrecy and the tag. Many libraries choose the nonce for you. Let them.",promptHtml:"What must never happen with GCM?",optionsHtml:["A nonce that is sent openly with the message","A key that has only 128 bits","Pictures and texts encrypted with one key","The same nonce used twice with one key"],explHtml:"With a repeated nonce, GCM loses both the secrecy and the tag. Many libraries choose the nonce for you. Let them."}],groups:[{title:"Patterns",checks:["see","cbc","equal","count","fix","iv"]},{title:"An attacker on the way",checks:["flipcbc","flipctr","pay"]},{title:"Notice the change",checks:["gcm","gpg","broken","conf"]}],walk:`<ol>
<li>Mode Viewer, ECB: a ship</li>
<li>Press CBC, then New IV</li>
<li>0 equal blocks</li>
<li><code>xxd -p -c16 list.ecb | sort | uniq -c | sort -rn | head</code>: 31</li>
<li><code>openssl enc -aes-128-cbc -pbkdf2 -in list.txt -out list.cbc</code>, then count again</li>
<li>Compare the first lines of <code>xxd -p -c16</code> for both reports: 2 blocks</li>
<li>CBC, click into the picture in the middle</li>
<li>CTR, click: 1 wrong byte</li>
<li>The three lines from the lesson change the payment to 9100</li>
<li>GCM, click: refused</li>
<li><code>gpg -c contract.txt</code></li>
<li><code>printf X | dd of=contract.txt.gpg bs=1 seek=165 conv=notrunc</code>, then <code>gpg -d contract.txt.gpg</code></li>
<li>In shipsync.conf: <code>cipher = aes-256-gcm</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why AES alone is not enough</li>
<li>What ECB, CBC, CTR and GCM do with the blocks</li>
<li>What an IV is, and what happens when it repeats</li>
<li>Why encrypted data still needs protection against changes</li>
</ul>
<h2 id="s-aes-knows-only-one-block">AES knows only one block</h2>
<p>AES encrypts 16 bytes. A file has more. The <strong>mode</strong> says how the blocks are put together. This choice decides about safety as much as the cipher itself. When you read &quot;encrypted with AES-256&quot;, always ask: in which mode?</p>
<h2 id="s-ecb-every-block-alone">ECB: every block alone</h2>
<p><strong>ECB</strong>, electronic codebook, is the simplest idea. Each block is encrypted with the key, one after the other.</p>
<p>The problem: the same block always gives the same result. A picture has many equal blocks, such as the blue of the sky. After encryption, they are all equal again, only in another colour. You still see the ship.</p>
<p>You find ECB in files without knowing the key. Print one block on each line, and count:</p>
<pre><code>xxd -p -c16 file | sort | uniq -c | sort -rn | head
</code></pre>
<p>In good encryption, no block comes twice. Never use ECB for data.</p>
<h2 id="s-cbc-a-chain">CBC: a chain</h2>
<p><strong>CBC</strong>, cipher block chaining, mixes every block with the encrypted block before it, by XOR, and then encrypts it. Equal blocks now look different, because each one has another history.</p>
<p>And the first block? It has nothing before it. It is mixed with a random start value, the <strong>IV</strong>, initialisation vector.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>About the IV</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Secret?</td>
<td>No. It is sent along with the message</td>
</tr>
<tr>
<td>Length</td>
<td>One block, 16 bytes</td>
</tr>
<tr>
<td>New for each message?</td>
<td><strong>Yes, always.</strong> For CBC it must also be random</td>
</tr>
</tbody></table></div>
<p>If two messages use the same key and the same IV, and begin with the same text, then their encrypted versions begin with the same blocks. An observer sees that, and knows how far they are equal.</p>
<h2 id="s-ctr-a-stream">CTR: a stream</h2>
<p><strong>CTR</strong>, counter mode, does not encrypt the message at all. It encrypts a counter: 1, 2, 3, and so on. This gives a long stream of bytes that look random. The message is combined with the stream by XOR.</p>
<p>You know this idea: it is the one-time pad from lab 2, but the pad comes out of AES. So the same rule holds. The same key with the same start value gives the same stream, and a stream used twice is broken.</p>
<p>CTR needs no padding. The result is exactly as long as the message.</p>
<h2 id="s-encryption-does-not-stop-changes">Encryption does not stop changes</h2>
<p>Hiding a message and protecting it against changes are two different things. What happens if an attacker changes one bit on the way?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mode</th>
<th>After decryption</th>
</tr>
</thead>
<tbody><tr>
<td>ECB</td>
<td>One block of 16 bytes is rubbish</td>
</tr>
<tr>
<td>CBC</td>
<td>One block is rubbish, and in the next block exactly the same bit is changed</td>
</tr>
<tr>
<td>CTR</td>
<td>Only this one bit is changed. Nothing else</td>
</tr>
</tbody></table></div>
<p>In CTR, an attacker who knows what stands at some place can change it to anything of the same length. They do not need the key. They combine the encrypted byte with the difference between the old and the new letter.</p>
<p>An example. The digit <code>0</code> is the byte 0x30, and <code>9</code> is 0x39. Their difference is 0x30 XOR 0x39 = 0x09. So combine the encrypted byte with 0x09, and the receiver reads a 9.</p>
<pre><code>b=$(xxd -s 4 -l 1 -p payment.ctr)          # read byte 4 as hex
n=$(printf %02x $((0x$b ^ 0x09)))          # XOR with 09
printf &quot;\\x$n&quot; | dd of=payment.ctr bs=1 seek=4 conv=notrunc
</code></pre>
<p><code>dd</code> writes one byte (<code>bs=1</code>) at place 4 (<code>seek=4</code>), and leaves the rest of the file as it is (<code>conv=notrunc</code>).</p>
<h2 id="s-gcm-secrecy-and-a-check">GCM: secrecy and a check</h2>
<p><strong>GCM</strong>, Galois/counter mode, is CTR plus a <strong>tag</strong> over the whole message, like the MAC from lab 6. The receiver checks the tag first. If one bit is wrong, nothing is decrypted at all.</p>
<p>This is called <strong>authenticated encryption</strong>, or <strong>AEAD</strong>. Today it is the normal choice. TLS 1.3 allows nothing else. The other common one is <strong>ChaCha20-Poly1305</strong>, which is fast on devices without AES in the processor.</p>
<p>GCM has one strict rule: the start value, here called <strong>nonce</strong>, must never come twice with the same key.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mode</th>
<th>Hides patterns</th>
<th>Notices changes</th>
<th>Use it</th>
</tr>
</thead>
<tbody><tr>
<td>ECB</td>
<td>no</td>
<td>no</td>
<td>never</td>
</tr>
<tr>
<td>CBC</td>
<td>yes</td>
<td>no</td>
<td>only in old systems, together with an HMAC</td>
</tr>
<tr>
<td>CTR</td>
<td>yes</td>
<td>no</td>
<td>only together with a MAC</td>
</tr>
<tr>
<td>GCM, ChaCha20-Poly1305</td>
<td>yes</td>
<td>yes</td>
<td><strong>yes</strong></td>
</tr>
</tbody></table></div>
<h2 id="s-in-the-terminal">In the terminal</h2>
<p><code>openssl enc</code> knows ECB, CBC and CTR, but not GCM: it could not refuse to show the text before the tag is checked. For files, use a tool that does both. <code>gpg -c file</code> locks a file with a passphrase and adds a check. If somebody changes it, gpg says:</p>
<pre><code>gpg: WARNING: encrypted message has been manipulated!
</code></pre>
<p>The real gpg compresses the text before it encrypts it. So a change further to the front can also end with <code>zlib inflate problem</code>. In both cases, gpg refuses the file.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/38/a/final" target="_blank" rel="noopener noreferrer">NIST SP 800-38A, ECB, CBC and CTR</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/38/d/final" target="_blank" rel="noopener noreferrer">NIST SP 800-38D, GCM</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8439" target="_blank" rel="noopener noreferrer">RFC 8439, ChaCha20 and Poly1305</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"penguin",title:"The most famous penguin of cryptography",story:"The picture of the Linux penguin, encrypted in ECB, is shown in nearly every course on cryptography. You can see it perfectly well. In 2013, one engineer made it again in high resolution, because the famous picture was too coarse to print.",clue:"Linux has a bird. Encrypted in ECB, it became famous. Name the bird, or call it Tux.",when:"tried(/\\b(penguin|tux)\\b/i)",link:["The ECB penguin","https://words.filippo.io/the-ecb-penguin/"],clueHtml:"Linux has a bird. Encrypted in ECB, it became famous. Name the bird, or call it Tux."},{id:"meeting",title:"A meeting in ECB",story:"In spring 2020, half the world moved into video meetings. Researchers looked inside the most popular app and found that it encrypted the pictures in ECB mode, with one 128-bit key for everybody in the meeting. A few weeks later, the company changed to GCM.",clue:"openssl can list all its ciphers. Search that list for the mode that should not be there.",when:"typed(/openssl (enc -(list|ciphers)|list).*\\| *grep .*ecb/i)",link:["Move fast and roll your own crypto","https://citizenlab.ca/2020/04/move-fast-roll-your-own-crypto-a-quick-look-at-the-confidentiality-of-zoom-meetings/"],clueHtml:"openssl can list all its ciphers. Search that list for the mode that should not be there."},{id:"poodle",title:"An attack called POODLE",story:"In 2014, researchers showed how to read encrypted web pages byte by byte. They only watched whether the server complained about the padding in CBC. The attack was called POODLE, Padding Oracle On Downgraded Legacy Encryption. It ended the life of SSL 3.0.",clue:"Which attack of 2014 has the name of a dog with curls?",when:"tried(/poodle/i)",link:["POODLE","https://en.wikipedia.org/wiki/POODLE"],clueHtml:"Which attack of 2014 has the name of a dog with curls?"}]},{schema_version:1,id:"09-rsa",title:"RSA: a public key and a private one",summary:"Build a key pair with small primes, break one, and then use real RSA keys to send a file to somebody you never met.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["rsa","public key","primes","oaep","hybrid encryption"],objectives:["Explain what the public and the private key do","Calculate a tiny RSA key by hand","Break a key that is too small","Encrypt files with a mix of RSA and AES"],standards:{cwe:["CWE-326","CWE-780","CWE-321"],nist:["SP 800-56B","SP 800-57"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/rsa",apps:["terminal","rsabench","files","editor","guide"],open:["rsabench"],banner:!1,notify:{title:"From Mary",body:"Please send me the manifest, encrypted. I cannot give you a password on the phone, somebody always listens. But my public key is in your folder.",icon:"rsabench"},crypto:{make:[{key:"@mary.key",type:"rsa",name:"r1",pub:"/home/learner/rsa/mary.pub",age:30},{key:"/home/learner/rsa/me.pem",type:"rsa",name:"r2",age:30},{rsaenc:"/home/learner/rsa/for-me.enc",key:"/home/learner/rsa/me.pem",text:`The new code for the boat house is 4471. Please do not write it down.
`,age:1},{rsaenc:"/home/learner/rsa/parcel/key.enc",key:"/home/learner/rsa/me.pem",text:`a3f1770c52e94bd86d0be1c2954f7718
`,age:1},{enc:"/home/learner/rsa/parcel/letter.enc",pass:"a3f1770c52e94bd86d0be1c2954f7718",cipher:"aes-256-cbc",text:`Dear colleague,
this letter is longer than RSA alone could carry. So the letter is locked with AES, and only the short AES password is locked with your RSA key. Every web page and every encrypted email does it like this.
The party is on 5 December, in the old lighthouse. Bring a warm coat.
Mary
`,age:1}]},files:[{path:"/home/learner/rsa/tiny.txt",content:`Somebody at the harbour made his own RSA key, "because small numbers are easier to remember".

n = 2021027
e = 17

A message for him, encrypted as a number:
c = 1402548
`,age:3},{path:"/home/learner/rsa/reply.txt",content:`The manifest comes in a minute.
`,age:0},{path:"/home/learner/rsa/manifest.csv",content:`container,ship,berth,weight_t,goods
HLXU 4410,Sea Lantern,4,21.4,tools
HLXU 4481,Sea Lantern,4,19.8,paper
MSKU 9021,North Star,2,24.0,coffee
TCLU 7730,North Star,2,18.1,machine parts
TCLU 7731,North Star,2,18.3,machine parts
HLXU 4502,Sea Lantern,4,22.7,ceramic tiles
MSKU 9044,Grey Heron,1,20.2,cork
MSKU 9047,Grey Heron,1,20.9,cork
`,age:0}]},checks:[{id:"n",title:"RSA Bench: make a key from the primes 61 and 53, with e = 17. What is n?",type:"answer_submitted",prompt:"n",accept:["3233"],see:{t:"The mathematics, in small",id:"s-the-mathematics-in-small"},near:[{k:"ans",v:"3120",html:"That is (p-1) × (q-1). n is p × q."}],hints:["Open the <strong>RSA Bench</strong> and write the numbers into the first three boxes.","p = 61, q = 53, e = 17. The box on the left shows the public key.","61 × 53 = <strong>3233</strong>."],learnHtml:"Every RSA key begins with two <strong>prime numbers</strong>, numbers that only 1 and they themselves divide. Multiply them, and you have n, the first half of the public key. Everybody may know n. Nobody may know the two primes.",answer:{v:"3233"},titleHtml:"RSA Bench: make a key from the primes 61 and 53, with e = 17. What is n?"},{id:"d",title:"And what is the private exponent d?",type:"answer_submitted",prompt:"d",accept:["2753"],see:{t:"The mathematics, in small",id:"s-the-mathematics-in-small"},near:[{k:"ans",v:"3120",html:"That is (p-1) × (q-1). d stands below it."}],hints:["It stands in the box on the right, &quot;only you&quot;.","The line below shows why it fits: 17 × d leaves the remainder 1 when you divide by 3120.","d = <strong>2753</strong>."],learnHtml:"d is the private key. It is chosen so that it takes back what e did. To calculate it, you need the two primes. That is the whole trick: the owner knows them, and nobody else does.",answer:{v:"2753"},titleHtml:"And what is the private exponent d?"},{id:"c",title:"Encrypt the number 65 with the public key. What comes out?",type:"answer_submitted",prompt:"c",accept:["2790"],see:{t:"The mathematics, in small",id:"s-the-mathematics-in-small"},near:[{k:"ans",v:"65",html:"That is the message. Look at the result c below it."},{k:"ans",v:"2753",html:"That is the private key d. Look at the box &quot;Encrypt with the public key&quot;."}],hints:["Look at the box &quot;Encrypt with the public key&quot;.","Write 65 as the message.","65^17 mod 3233 = <strong>2790</strong>."],learnHtml:"Now lock a message. In RSA, a message is a number smaller than n. The sender needs only n and e, both public. So a complete stranger can do it.",answer:{v:"2790"},titleHtml:"Encrypt the number 65 with the public key. What comes out?"},{id:"back",title:"Decrypt 2183 with the same key. Which number was sent?",type:"answer_submitted",prompt:"Number",accept:["1234"],see:{t:"The mathematics, in small",id:"s-the-mathematics-in-small"},near:[{k:"ans",v:"2183",html:"That is the secret number. What comes out after the decryption?"}],hints:["Use the box &quot;Decrypt with the private key&quot;.","Write 2183 as the secret number c. The key must still be 61, 53 and 17.","It was <strong>1234</strong>."],learnHtml:"And the other direction, with d. The sender who locked the message cannot open it again, because the sender does not know d. Only the owner can.",answer:{v:"1234"},titleHtml:"Decrypt 2183 with the same key. Which number was sent?"},{id:"factor",title:"`tiny.txt` holds the public key of somebody else. Find the two primes in his n. What is the smaller one?",type:"answer_submitted",prompt:"Smaller prime",accept:["1009"],see:{t:"How to break it",id:"s-how-to-break-it"},near:[{k:"ans",v:"2003",html:"That is the larger one."}],hints:["<code>cat tiny.txt</code> in the terminal shows his n. Then go to the tab <strong>Find the primes</strong>.","Write 2021027 into the box, and press the button.","2021027 = 1009 × 2003, so the smaller one is <strong>1009</strong>."],learnHtml:"Somebody was proud of his small key. His n is public, as it has to be. If you find the two primes in it, you know everything that he knows. Try to divide by 2, 3, 5, 7 and so on. That is what the tool does.",answer:{v:"1009"},titleHtml:"<code>tiny.txt</code> holds the public key of somebody else. Find the two primes in his n. What is the smaller one?"},{id:"read",title:"Rebuild his whole key, and read his message. Which number is it?",type:"answer_submitted",prompt:"Number",accept:["1984"],see:{t:"How to break it",id:"s-how-to-break-it"},near:[{k:"if",cond:"rsa.n == 2021027 && rsa.e != 17",html:"His e is 17."},{k:"if",cond:"rsa.n == 2021027",html:"The key is right. Now write c = 1402548 into the box for decryption."}],hints:["Go back to the tab <strong>Make a key</strong>, and use the two primes and his e.","p = 1009, q = 2003, e = 17. Then decrypt his c.","1402548 becomes <strong>1984</strong>."],learnHtml:"Now you can do the same steps as the owner did when he made the key. You get the same d. For RSA, there is no difference between you and him any more. That is why 2048 bits are the minimum.",answer:{v:"1984"},titleHtml:"Rebuild his whole key, and read his message. Which number is it?"},{id:"gen",title:"Now a real key. Make an RSA key with 3072 bits, and save it in `mine.pem`",type:"simulated_state",condition:"key(/home/learner/rsa/mine.pem, rsa, 3072)",see:{t:"Real keys with openssl",id:"s-real-keys-with-openssl"},near:[{k:"if",cond:"key(/home/learner/rsa/mine.pem, rsa) && !key(/home/learner/rsa/mine.pem, rsa, 3072)",html:"The key has fewer than 3072 bits. Set the size with <code>-pkeyopt rsa_keygen_bits:3072</code>."},{k:"prog",name:"openssl"}],hints:["The command is <code>openssl genpkey</code>. It needs the kind of key, the size and a file.","<code>-algorithm RSA</code>, <code>-pkeyopt rsa_keygen_bits:3072</code>, <code>-out mine.pem</code>","<code>openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out mine.pem</code>"],learnHtml:"A real key uses primes with hundreds of digits. The dots on the screen are the search: the computer tries random numbers until it has found two primes. Nobody in the world will ever find the same ones.",answer:{cmds:["openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out mine.pem"]},titleHtml:"Now a real key. Make an RSA key with 3072 bits, and save it in <code>mine.pem</code>"},{id:"pub",title:"Take the public key out of it, and save it in `mine.pub`",type:"simulated_state",condition:"pubof(/home/learner/rsa/mine.pub, /home/learner/rsa/mine.pem)",see:{t:"Real keys with openssl",id:"s-real-keys-with-openssl"},near:[{k:"if",cond:"has(/home/learner/rsa/mine.pub, /PRIVATE KEY/)",html:"Careful! This file holds the private key, only under a harmless name. Add <code>-pubout</code>."}],hints:["<code>openssl pkey</code> reads a key. One option makes it write the public part.","The option is <code>-pubout</code>.","<code>openssl pkey -in mine.pem -pubout -out mine.pub</code>"],learnHtml:"The private key file contains both halves. To give the public half to others, take it out into its own file. Look at the first line of both files. It tells you which one you may send.",answer:{cmds:["openssl pkey -in mine.pem -pubout -out mine.pub"]},titleHtml:"Take the public key out of it, and save it in <code>mine.pub</code>"},{id:"exp",title:"Show your key as text. Which public exponent does it have?",type:"answer_submitted",prompt:"Public exponent",accept:["65537","0x10001"],see:{t:"Real keys with openssl",id:"s-real-keys-with-openssl"},near:[{k:"ans",v:"17",html:"That was the small key. Look at the text of <code>mine.pem</code>."}],hints:["<code>openssl pkey</code> can print a key as text. <code>-noout</code> leaves the PEM part away.","<code>openssl pkey -in mine.pem -noout -text | grep -i exponent</code>","publicExponent: <strong>65537</strong>."],learnHtml:"The same parts as in your small key are in here: n is called modulus, then come both exponents and the primes. Only the numbers are longer. Nearly all keys in the world have the same public exponent.",answer:{v:"65537"},titleHtml:"Show your key as text. Which public exponent does it have?"},{id:"open",title:"`for-me.enc` was encrypted with your older key, `me.pem`. Open it. What is the new code?",detail:"It was made with OAEP padding and SHA-256.",type:"answer_submitted",prompt:"Code",accept:["4471"],see:{t:"Encrypt with a public key",id:"s-encrypt-with-a-public-key"},near:[{k:"cmd",re:"-inkey mine\\.pem.*for-me",fl:"",html:"That is your new key. The message was locked with the old one, <code>me.pem</code>."},{k:"cmd",re:"-decrypt (?!.*oaep)",fl:"",html:"Without the right padding, you get an error or rubbish. Add both <code>-pkeyopt</code> options."},{k:"cmd",re:"-decrypt .*oaep(?!.*sha256)",fl:"",html:"Nearly. The hash must fit too: <code>-pkeyopt rsa_oaep_md:sha256</code>."}],hints:["The command is <code>openssl pkeyutl -decrypt</code>. It needs <code>-inkey me.pem</code> and <code>-in for-me.enc</code>.","The padding needs two more options: <code>-pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256</code>.","With all of them in one line, you read that the code is <strong>4471</strong>."],learnHtml:"Somebody has used your public key. You are the only person who can read this. You need the private key and the same padding as the sender. <strong>OAEP</strong> is the modern one.",answer:{v:"4471"},titleHtml:"<code>for-me.enc</code> was encrypted with your older key, <code>me.pem</code>. Open it. What is the new code?",detailHtml:"It was made with OAEP padding and SHA-256."},{id:"enc",title:"Encrypt `reply.txt` for Mary with her public key and OAEP. Save it as `reply.enc`",type:"simulated_state",condition:"made(/home/learner/rsa/reply.enc, kind, rsa) && made(/home/learner/rsa/reply.enc, pad, oaep) && made(/home/learner/rsa/reply.enc, for, /home/learner/rsa/mary.pub) && made(/home/learner/rsa/reply.enc, plain, /home/learner/rsa/reply.txt)",see:{t:"Encrypt with a public key",id:"s-encrypt-with-a-public-key"},near:[{k:"if",cond:"made(/home/learner/rsa/reply.enc, kind, rsa) && !made(/home/learner/rsa/reply.enc, pad, oaep)",html:"It is encrypted, but with the old padding. Add <code>-pkeyopt rsa_padding_mode:oaep</code>."},{k:"if",cond:"made(/home/learner/rsa/reply.enc, kind, rsa) && !made(/home/learner/rsa/reply.enc, for, /home/learner/rsa/mary.pub)",html:"You used another key. Then Mary cannot open it. Take <code>mary.pub</code>."},{k:"cmd",re:"-encrypt (?!.*-pubin).*mary\\.pub",fl:"",html:"openssl looks for a private key in this file. Tell it with <code>-pubin</code> that it is a public one."}],hints:["The option is <code>-encrypt</code>. The key is <code>mary.pub</code>, and openssl must know that it is a public one.","<code>-pubin -inkey mary.pub</code>, and the same padding options as before.","<code>openssl pkeyutl -encrypt -pubin -inkey mary.pub -in reply.txt -out reply.enc -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256</code>"],learnHtml:"Now you are the sender. You have never talked about a password with Mary, and you do not have to. Her public key is enough. After this command, not even you can open the result.",answer:{cmds:["openssl pkeyutl -encrypt -pubin -inkey mary.pub -in reply.txt -out reply.enc -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256"]},titleHtml:"Encrypt <code>reply.txt</code> for Mary with her public key and OAEP. Save it as <code>reply.enc</code>"},{id:"big",title:"Try the same with the whole `manifest.csv`, and read why it fails",type:"simulated_state",condition:"said(/openssl pkeyutl .*-encrypt.*manifest/, /too large for key size/)",see:{t:"Too small for a file",id:"s-too-small-for-a-file"},near:[{k:"cmd",re:"-encrypt (?!.*-pubin).*manifest",fl:"",html:"First tell openssl that this is a public key, with <code>-pubin</code>."},{k:"if",cond:"made(/home/learner/rsa/manifest.enc, kind, enc)",html:"That was AES, which has no such limit. Try it with <code>openssl pkeyutl -encrypt</code>."}],hints:["The same command, with <code>manifest.csv</code>.","<code>openssl pkeyutl -encrypt -pubin -inkey mary.pub -in manifest.csv -out manifest.enc -pkeyopt rsa_padding_mode:oaep</code>","The important words are &quot;data too large for key size&quot;."],learnHtml:"The manifest has about 400 bytes. That is nothing for AES, but too much for RSA. Try it, and read the error. You will meet this message again when you help somebody.",answer:{cmds:["openssl pkeyutl -encrypt -pubin -inkey mary.pub -in manifest.csv -out manifest.enc -pkeyopt rsa_padding_mode:oaep"]},titleHtml:"Try the same with the whole <code>manifest.csv</code>, and read why it fails"},{id:"hybrid",title:"Send the manifest the right way: a random password in `session.key`, the file locked with it as `manifest.enc`, and the password locked with Mary's key as `session.enc`",type:"simulated_state",condition:"made(/home/learner/rsa/manifest.enc, kind, enc) && made(/home/learner/rsa/manifest.enc, plain, /home/learner/rsa/manifest.csv) && made(/home/learner/rsa/manifest.enc, passlen, 16) && made(/home/learner/rsa/session.enc, for, /home/learner/rsa/mary.pub) && made(/home/learner/rsa/session.enc, pad, oaep) && made(/home/learner/rsa/session.enc, plain, /home/learner/rsa/session.key)",see:{t:"Hybrid: the best of both",id:"s-hybrid-the-best-of-both"},near:[{k:"if",cond:"made(/home/learner/rsa/session.enc, kind, rsa) && !made(/home/learner/rsa/session.enc, plain, /home/learner/rsa/session.key)",html:"<code>session.key</code> has changed since you locked it. Do the steps again, in the right order."},{k:"if",cond:"made(/home/learner/rsa/manifest.enc, kind, enc) && !exists(/home/learner/rsa/session.enc)",html:"The file is locked. Now lock <code>session.key</code> with Mary&#39;s public key."},{k:"if",cond:"exists(/home/learner/rsa/session.key) && !made(/home/learner/rsa/manifest.enc, kind, enc)",html:"The password is there. Now lock the manifest, with <code>-pass file:session.key</code>."}],hints:["Three commands: make <code>session.key</code>, lock the manifest with it, lock <code>session.key</code> with RSA.","The first two: <code>openssl rand -hex 32 &gt; session.key</code>, then <code>openssl enc -aes-256-cbc -pbkdf2 -in manifest.csv -out manifest.enc -pass file:session.key</code>.","The third: <code>openssl pkeyutl -encrypt -pubin -inkey mary.pub -in session.key -out session.enc -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256</code>"],learnHtml:"So let each one do what it is good at. AES locks the big file with a random password. RSA locks the small password for Mary. You send both files. This is how nearly all encryption in the world works.",answer:{cmds:["openssl rand -hex 32 > session.key","openssl enc -aes-256-cbc -pbkdf2 -in manifest.csv -out manifest.enc -pass file:session.key","openssl pkeyutl -encrypt -pubin -inkey mary.pub -in session.key -out session.enc -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256"]},titleHtml:"Send the manifest the right way: a random password in <code>session.key</code>, the file locked with it as <code>manifest.enc</code>, and the password locked with Mary&#39;s key as <code>session.enc</code>"},{id:"parcel",title:"Mary sent you a parcel of the same kind. Open `parcel/key.enc` first, then `parcel/letter.enc`. Where is the party?",type:"answer_submitted",prompt:"Place",accept:["lighthouse","the lighthouse","old lighthouse","the old lighthouse","in the old lighthouse"],see:{t:"Hybrid: the best of both",id:"s-hybrid-the-best-of-both"},near:[{k:"ans",v:"5 december",html:"That is the day. Where is it?"}],hints:["Decrypt <code>parcel/key.enc</code> with <code>me.pem</code>, as you did with <code>for-me.enc</code>, and save the result with <code>-out parcel.key</code>.","Then <code>openssl enc -d -aes-256-cbc -pbkdf2 -in parcel/letter.enc -pass file:parcel.key</code>.","The party is in the old <strong>lighthouse</strong>."],learnHtml:"The same from the other side. You get two files and one private key. First the small one gives you the password, then the password opens the letter.",answer:{v:"lighthouse"},titleHtml:"Mary sent you a parcel of the same kind. Open <code>parcel/key.enc</code> first, then <code>parcel/letter.enc</code>. Where is the party?"}],flags:[],quiz:[{id:"q1",prompt:"You want to send Mary a secret. Which key do you use?",options:["Your public key","Her private key","Your private key","Her public key"],correct:3,explanation:"Everybody can lock with her public key. Only her private key opens it.",promptHtml:"You want to send Mary a secret. Which key do you use?",optionsHtml:["Your public key","Her private key","Your private key","Her public key"],explHtml:"Everybody can lock with her public key. Only her private key opens it."},{id:"q2",prompt:"What does the safety of RSA rest on?",options:["Nobody can find the two primes in a large n","The public exponent is random and secret","There are only a few primes of this size","The method is known to only a few experts"],correct:0,explanation:"Whoever finds p and q can calculate d. With numbers of 2048 bits and more, nobody knows how.",promptHtml:"What does the safety of RSA rest on?",optionsHtml:["Nobody can find the two primes in a large n","The public exponent is random and secret","There are only a few primes of this size","The method is known to only a few experts"],explHtml:"Whoever finds p and q can calculate d. With numbers of 2048 bits and more, nobody knows how."},{id:"q3",prompt:"Why do we not encrypt a film with RSA?",options:["The licence of RSA does not allow it","RSA is slow and carries only few bytes","RSA can encrypt only text and numbers","The film would be shorter after decryption"],correct:1,explanation:"So RSA carries a small random key, and AES does the rest. This is called hybrid encryption.",promptHtml:"Why do we not encrypt a film with RSA?",optionsHtml:["The licence of RSA does not allow it","RSA is slow and carries only few bytes","RSA can encrypt only text and numbers","The film would be shorter after decryption"],explHtml:"So RSA carries a small random key, and AES does the rest. This is called hybrid encryption."},{id:"q4",prompt:"What does the padding OAEP do?",options:["It makes the key longer, so it is harder to break","It fills the rest of the file with zeros","It signs the message with your private key","It makes equal messages look different"],correct:3,explanation:"Without it, an attacker could encrypt a guess with the public key and compare.",promptHtml:"What does the padding OAEP do?",optionsHtml:["It makes the key longer, so it is harder to break","It fills the rest of the file with zeros","It signs the message with your private key","It makes equal messages look different"],explHtml:"Without it, an attacker could encrypt a guess with the public key and compare."},{id:"q5",prompt:"Which size should a new RSA key have today?",options:["512 bits, because it is quick","1024 bits, as in most old devices","2048 bits or more, better 3072","128 bits, the same as AES"],correct:2,explanation:"512 bits fell in 1999, and 1024 bits are not trusted any more. An RSA key of 3072 bits is about as strong as an AES key of 128 bits.",promptHtml:"Which size should a new RSA key have today?",optionsHtml:["512 bits, because it is quick","1024 bits, as in most old devices","2048 bits or more, better 3072","128 bits, the same as AES"],explHtml:"512 bits fell in 1999, and 1024 bits are not trusted any more. An RSA key of 3072 bits is about as strong as an AES key of 128 bits."}],groups:[{title:"A key pair by hand",checks:["n","d","c","back"]},{title:"Break a small one",checks:["factor","read"]},{title:"Real keys",checks:["gen","pub","exp","open"]},{title:"Send something to Mary",checks:["enc","big","hybrid","parcel"]}],walk:`<ol>
<li>RSA Bench: p = 61, q = 53, e = 17: n = 3233</li>
<li>d = 2753</li>
<li>Message 65: 2790</li>
<li>Secret number 2183: 1234</li>
<li>Find the primes, 2021027: 1009 and 2003</li>
<li>Make a key with p = 1009, q = 2003, e = 17, and decrypt 1402548: 1984</li>
<li><code>openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out mine.pem</code></li>
<li><code>openssl pkey -in mine.pem -pubout -out mine.pub</code></li>
<li><code>openssl pkey -in mine.pem -noout -text</code>: 65537</li>
<li>Decrypt for-me.enc with me.pem: 4471</li>
<li>Encrypt reply.txt with mary.pub</li>
<li>The same with manifest.csv: data too large for key size</li>
<li>The three lines under &quot;Hybrid&quot;</li>
<li>Decrypt parcel/key.enc into a file, then parcel/letter.enc with it: the old lighthouse</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How two people can share a secret without meeting</li>
<li>How RSA works, with numbers that you can check yourself</li>
<li>Why the size of the key decides everything</li>
<li>How RSA and AES work together in practice</li>
</ul>
<h2 id="s-the-problem-with-one-key">The problem with one key</h2>
<p>AES is fast and strong, but both sides need the same key. How does it get to the other side? If you send it over the same line, the listener has it too. For thousands of years, the answer was a messenger with a locked bag.</p>
<p>In the 1970s came a new idea: <strong>two keys</strong> that belong together.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Public key</th>
<th>Private key</th>
</tr>
</thead>
<tbody><tr>
<td>Who may have it</td>
<td>Everybody. Put it on your website</td>
<td>Only you</td>
</tr>
<tr>
<td>Encrypting</td>
<td>Locks a message for you</td>
<td>Opens it</td>
</tr>
<tr>
<td>Signing (lab 12)</td>
<td>Checks your signature</td>
<td>Makes it</td>
</tr>
</tbody></table></div>
<p>Think of an open padlock. You give away as many as you like. Anybody can put a letter in a box and snap your lock shut. Only you have the key.</p>
<h2 id="s-the-mathematics-in-small">The mathematics, in small</h2>
<p>RSA is named after Rivest, Shamir and Adleman, who published it in 1977. It uses the remainder of a division, written <strong>mod</strong>: 17 mod 5 is 2.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Choose two primes p and q</td>
<td>61 and 53</td>
</tr>
<tr>
<td>n = p × q</td>
<td>3233</td>
</tr>
<tr>
<td>φ = (p - 1) × (q - 1)</td>
<td>60 × 52 = 3120</td>
</tr>
<tr>
<td>Choose e, without a common divisor with φ</td>
<td>17</td>
</tr>
<tr>
<td>Find d, so that e × d mod φ = 1</td>
<td>2753</td>
</tr>
</tbody></table></div>
<p>The <strong>public key</strong> is n and e. The <strong>private key</strong> is d. The primes must stay secret too, or be thrown away.</p>
<ul>
<li>Encrypt a number m: <code>c = m^e mod n</code></li>
<li>Decrypt it: <code>m = c^d mod n</code></li>
</ul>
<p>65^17 mod 3233 = 2790, and 2790^2753 mod 3233 = 65. The <strong>RSA Bench</strong> calculates it for you. The message is always a number smaller than n. Text is only a very large number, because it is made of bytes.</p>
<h2 id="s-how-to-break-it">How to break it</h2>
<p>n is public. If somebody finds the primes in it, they can calculate φ and then d, the same way as the owner did. For 3233, you need a second. For 2021027, a computer needs less.</p>
<p>Multiplying two primes is easy. Finding them again is hard, and gets harder very fast with the size.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Size of n</th>
<th>Status</th>
</tr>
</thead>
<tbody><tr>
<td>512 bits</td>
<td>Broken in 1999. Today it takes hours</td>
</tr>
<tr>
<td>829 bits</td>
<td>The record, from 2020</td>
</tr>
<tr>
<td>1024 bits</td>
<td>Not trusted any more</td>
</tr>
<tr>
<td>2048 bits</td>
<td>The minimum today</td>
</tr>
<tr>
<td>3072 bits</td>
<td>Recommended for the years after 2030</td>
</tr>
</tbody></table></div>
<p>A large quantum computer could find the primes quickly. It does not exist yet. NIST published the first replacements in 2024, for example ML-KEM, which protects many connections already.</p>
<h2 id="s-real-keys-with-openssl">Real keys with openssl</h2>
<pre><code>openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out mine.pem
openssl pkey -in mine.pem -pubout -out mine.pub
openssl pkey -in mine.pem -noout -text
</code></pre>
<p>The first line makes a private key. The public key is part of it, and the second line takes it out. The files are in the <strong>PEM</strong> format: Base64 between two lines such as <code>-----BEGIN PRIVATE KEY-----</code>. If a file says PRIVATE, never send it to anybody.</p>
<p>The public exponent e is nearly always <strong>65537</strong>. It is a prime, and in binary it has only two ones, which makes the calculation fast.</p>
<h2 id="s-encrypt-with-a-public-key">Encrypt with a public key</h2>
<pre><code>openssl pkeyutl -encrypt -pubin -inkey mary.pub -in reply.txt -out reply.enc \\
  -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256
openssl pkeyutl -decrypt -inkey me.pem -in for-me.enc \\
  -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256
</code></pre>
<p>The <code>\\</code> at the end of a line means that the command goes on in the next line. You can also write all of it in one line. <code>-pubin</code> says that the key file holds a public key.</p>
<p><strong>Padding.</strong> Plain RSA, as in the small example, is not safe: the same message always gives the same result, so an attacker can encrypt guesses and compare. <strong>OAEP</strong> mixes in random bytes. Both sides must use the same padding and the same hash.</p>
<h2 id="s-too-small-for-a-file">Too small for a file</h2>
<p>RSA can carry only a number smaller than n, and the padding needs space as well. With 2048 bits, OAEP and SHA-256, 190 bytes are left. And RSA is more than a thousand times slower than AES. If you try more, openssl says <code>data too large for key size</code>.</p>
<h2 id="s-hybrid-the-best-of-both">Hybrid: the best of both</h2>
<p>So people combine them. This is <strong>hybrid encryption</strong>:</p>
<ol>
<li>Make a new random password or key, only for this message.</li>
<li>Lock the file with it, using AES. This is fast.</li>
<li>Lock the small password with the RSA key of the receiver.</li>
<li>Send both. The receiver opens the password first, then the file.</li>
</ol>
<pre><code>openssl rand -hex 32 &gt; session.key
openssl enc -aes-256-cbc -pbkdf2 -in manifest.csv -out manifest.enc -pass file:session.key
openssl pkeyutl -encrypt -pubin -inkey mary.pub -in session.key -out session.enc \\
  -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256
</code></pre>
<p>Encrypted email works like this. One question stays open: how do you know that <code>mary.pub</code> really comes from Mary? The labs about signatures and certificates answer it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc8017" target="_blank" rel="noopener noreferrer">RFC 8017, PKCS #1: RSA</a></li>
<li><a href="https://docs.openssl.org/3.0/man1/openssl-pkeyutl/" target="_blank" rel="noopener noreferrer">openssl pkeyutl manual</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final" target="_blank" rel="noopener noreferrer">NIST SP 800-57, how long keys should be</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"squeamish",title:"The magic words",story:"In 1977, the inventors of RSA offered 100 dollars for the text behind a number with 129 digits. They thought it would take longer than the universe is old. In 1994, 600 volunteers with 1600 computers did it. The text was: The Magic Words are Squeamish Ossifrage.",clue:"How many digits had the famous first challenge of RSA? Say its name: RSA-1..",when:"tried(/rsa-?129/i)",link:["The Magic Words","https://en.wikipedia.org/wiki/The_Magic_Words_are_Squeamish_Ossifrage"],clueHtml:"How many digits had the famous first challenge of RSA? Say its name: RSA-1.."},{id:"cocks",title:"Four years too early",story:"In 1973, a young mathematician at the British secret service heard about an open problem. He solved it in half an hour, in his head, because he was not allowed to write at home. It was RSA, four years early. Clifford Cocks had to keep quiet about it until 1997.",clue:"The British secret service had it first. It has four letters, and starts with G.",when:"tried(/\\bgchq\\b/i)",link:["Clifford Cocks","https://en.wikipedia.org/wiki/Clifford_Cocks"],clueHtml:"The British secret service had it first. It has four letters, and starts with G."},{id:"munition",title:"A T-shirt as a weapon",story:"Until the 1990s, strong encryption counted as a weapon in the United States, and could not be exported. So people printed RSA, written in a few lines of Perl, on T-shirts. Whoever crossed the border with one was a smuggler of munitions, at least on paper.",clue:"Which programming language fits RSA on a T-shirt? Ask the shell where it is.",when:"tried(/\\bperl\\b/i)",link:["Export of cryptography from the United States","https://en.wikipedia.org/wiki/Export_of_cryptography_from_the_United_States"],clueHtml:"Which programming language fits RSA on a T-shirt? Ask the shell where it is."}]},{schema_version:1,id:"10-key-exchange",title:"A shared secret, made in public",summary:"Agree on a secret while everybody listens, first with colours, then with numbers, then with real keys, and catch the one in the middle.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["diffie-hellman","x25519","key exchange","hkdf","man in the middle"],objectives:["Explain how two sides agree on a secret in public","Calculate a small Diffie-Hellman exchange","Do a real exchange with X25519","Recognise and stop a man in the middle"],standards:{mitre_attack:["T1557"],cwe:["CWE-300","CWE-322","CWE-326"],nist:["SP 800-56A","SP 800-56C"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/exchange",apps:["terminal","dhbench","files","editor","guide"],open:["dhbench"],banner:!1,notify:{title:"From Paige",body:"The depot in the north has a new line, and everybody on the island can listen to it. Can we still agree on a key over it?",icon:"dhbench"},crypto:{make:[{key:"@paige",type:"x25519",name:"paige-x",pub:"/home/learner/exchange/paige.pub",age:2},{key:"/home/learner/exchange/depot/north.pem",type:"x25519",name:"north-x",pub:"/home/learner/exchange/depot/north.pub",age:2},{key:"/home/learner/exchange/depot/south.pem",type:"x25519",name:"south-x",pub:"/home/learner/exchange/depot/south.pub",age:2},{key:"@mallory",type:"x25519",name:"mallory-x",pub:"/home/learner/exchange/mary/mary-1.pub",age:1},{key:"@mary",type:"x25519",name:"mary-x",pub:"/home/learner/exchange/mary/mary-2.pub",age:1},{file:"/home/learner/exchange/mary/card.txt",content:`Business card, given to you by Mary herself

Mary Oakley, head of IT
Fingerprint of my key (SHA-256):
{{keyfp @mary}}
`,age:60}]}},checks:[{id:"paint",title:"Key Exchange, tab **Colours**: choose two secret colours and send the mixed ones. Look at what the listener gets",type:"simulated_state",condition:"dh.paint",see:{t:"With colours",id:"s-with-colours"},near:[{k:"if",cond:"app(dhbench) && !dh.paint",html:"Choose the colours, then press <strong>Send the mixed colours</strong>."}],hints:["Open the <strong>Key Exchange</strong>. Move both sliders to the colours that you like.","Press <strong>Send the mixed colours</strong>. Compare the last circle of Mary with the last circle of Paige.","Both have the same colour. The listener, in the middle, mixes what he has and gets another one."],learnHtml:"Two people make a common secret, and everybody may watch. With paint you can see why it works: mixing is easy, and taking apart is impossible. Remember who sees which colour.",answer:{steps:["Both have the same colour.","The listener, in the middle, mixes what he has and gets another one."]},titleHtml:"Key Exchange, tab <strong>Colours</strong>: choose two secret colours and send the mixed ones. Look at what the listener gets"},{id:"a",title:"Tab **Numbers**: p = 23, g = 5. The secret of Mary is 6, the secret of Paige is 15. Which number does Mary send?",type:"answer_submitted",prompt:"A",accept:["8"],see:{t:"With numbers",id:"s-with-numbers"},near:[{k:"ans",v:"19",html:"That is what Paige sends."},{k:"ans",v:"6",html:"That is her secret, which she never sends."}],hints:["Tab <strong>Numbers</strong>. Write p = 23, g = 5, a = 6 and b = 15.","The box of Mary says what she sends. Or calculate it: <code>echo $((5**6 % 23))</code>.","5^6 = 15625, and the remainder after dividing by 23 is <strong>8</strong>."],learnHtml:"Now the same with numbers, so that a computer can do it. The common colour becomes p and g. &quot;Mixing&quot; becomes a power and a remainder. The secret stays at home, only the result is sent.",answer:{v:"8"},titleHtml:"Tab <strong>Numbers</strong>: p = 23, g = 5. The secret of Mary is 6, the secret of Paige is 15. Which number does Mary send?"},{id:"s",title:"Which secret do both of them have in the end?",type:"answer_submitted",prompt:"Secret",accept:["2"],see:{t:"With numbers",id:"s-with-numbers"},near:[{k:"ans",v:"8",html:"That is what Mary sends. Which number do both have at the end?"}],hints:["Look at the line &quot;secret&quot; in both boxes. They must be equal.","19^6 mod 23","Both have the secret <strong>2</strong>."],learnHtml:"Each one takes the number that arrived, and uses the own secret on it. Mary calculates 19^6, Paige 8^15. Two different ways, one result.",answer:{v:"2"},titleHtml:"Which secret do both of them have in the end?"},{id:"eve",title:"Be the listener. Break this small exchange by trying every number",type:"simulated_state",condition:"dh.eve == 23",see:{t:"With numbers",id:"s-with-numbers"},near:[{k:"if",cond:"dh.eve != 23 && dh.eve > 1",html:"Broken, but with another prime. Set p to 23."}],hints:["The red button does it for you.","Keep p = 23, and press <strong>Be the listener: try every a</strong>.","It finds the 6, and with it the shared secret."],learnHtml:"Now change sides. You know p, g and both numbers that were sent. You try 1, 2, 3 and so on as the secret of Mary. With such small numbers, it takes six tries.",answer:{steps:["It finds the 6, and with it the shared secret."]},titleHtml:"Be the listener. Break this small exchange by trying every number"},{id:"long",title:"Now use the longer prime, and give Mary the secret 876543210987. Attack again, until the computer gives up",type:"simulated_state",condition:"dh.gaveup >= 40",see:{t:"With numbers",id:"s-with-numbers"},near:[{k:"if",cond:"dh.eve == 1000000000039",html:"The secret was too small and was found quickly. Take 876543210987."}],hints:["Press <strong>Use a longer prime</strong>. Then write 876543210987 as the secret of Mary.","Press the red button again, and wait. It gives up after 10 seconds.","After 10 seconds you read how far it came. Compare the number of tries with the secret."],learnHtml:"Same method, longer numbers. The sender&#39;s work hardly grows. The attacker&#39;s work explodes. A real p has more than 600 digits, and this one has only 13.",answer:{steps:["After 10 seconds you read how far it came.","Compare the number of tries with the secret."]},titleHtml:"Now use the longer prime, and give Mary the secret 876543210987. Attack again, until the computer gives up"},{id:"mitm",title:"Tab **In the middle**: put Mallory between the two. Then let them compare fingerprints",type:"simulated_state",condition:"dh.caught",see:{t:"Somebody in the middle",id:"s-somebody-in-the-middle"},near:[{k:"if",cond:"dh.mitm",html:"Mallory is there. How can the two find out? Use the other button."}],hints:["Tab <strong>In the middle</strong>, button <strong>Put Mallory in the middle</strong>. Look at the three secrets.","Then press <strong>Compare the fingerprints</strong>.","The fingerprints are different, so the two notice it. Without this check, nobody would."],learnHtml:"The listener lost. But what if somebody can swap the numbers? <strong>Mallory</strong> talks to both sides and pretends to be the other one. The mathematics works perfectly, only with the wrong person.",answer:{steps:["The fingerprints are different, so the two notice it.","Without this check, nobody would."]},titleHtml:"Tab <strong>In the middle</strong>: put Mallory between the two. Then let them compare fingerprints"},{id:"key",title:"Now a real one. Make a private key for X25519 in `my.pem`",type:"simulated_state",condition:"key(/home/learner/exchange/my.pem, x25519)",see:{t:"Real keys with X25519",id:"s-real-keys-with-x25519"},near:[{k:"if",cond:"key(/home/learner/exchange/my.pem, ed25519)",html:"That is Ed25519, the sister for signatures. For a key exchange, you need X25519."},{k:"if",cond:"key(/home/learner/exchange/my.pem, rsa)",html:"That is an RSA key. Use <code>-algorithm X25519</code>."},{k:"prog",name:"openssl"}],hints:["You know <code>openssl genpkey</code> from the last lab. Only the algorithm changes.","<code>-algorithm X25519</code>. It needs no size, because there is only one.","<code>openssl genpkey -algorithm X25519 -out my.pem</code>"],learnHtml:"<strong>X25519</strong> is what your browser and your phone use. The private key is 32 random bytes, and it must never leave this computer.",answer:{cmds:["openssl genpkey -algorithm X25519 -out my.pem"]},titleHtml:"Now a real one. Make a private key for X25519 in <code>my.pem</code>"},{id:"pub",title:"Take out the public half as `my.pub`. This is what you send to Paige",type:"simulated_state",condition:"pubof(/home/learner/exchange/my.pub, /home/learner/exchange/my.pem)",see:{t:"Real keys with X25519",id:"s-real-keys-with-x25519"},near:[{k:"if",cond:"has(/home/learner/exchange/my.pub, /PRIVATE/)",html:"This is the private key again. Add <code>-pubout</code>."}],hints:["The same command as for RSA.","<code>openssl pkey</code>, with <code>-in</code>, <code>-pubout</code> and <code>-out</code>","<code>openssl pkey -in my.pem -pubout -out my.pub</code>"],learnHtml:"The public half is the &quot;mixed colour&quot;. You can send it over any line. Everybody may see it.",answer:{cmds:["openssl pkey -in my.pem -pubout -out my.pub"]},titleHtml:"Take out the public half as <code>my.pub</code>. This is what you send to Paige"},{id:"derive",title:"Paige's public half has arrived: `paige.pub`. Calculate the shared secret, and save it in `shared.bin`",type:"simulated_state",condition:"shared(/home/learner/exchange/shared.bin, /home/learner/exchange/my.pem, /home/learner/exchange/paige.pub)",see:{t:"Real keys with X25519",id:"s-real-keys-with-x25519"},near:[{k:"cmd",re:"-derive .*-peerkey my\\.pub",fl:"",html:"The peer is the other side. Take <code>-peerkey paige.pub</code>."},{k:"if",cond:"exists(/home/learner/exchange/shared.bin)",html:"The file is there, but it does not fit your key and Paige&#39;s. If you made a new key, derive again."}],hints:["The command is <code>openssl pkeyutl -derive</code>. It needs your key and the key of the peer, which means the other side.","<code>-inkey my.pem -peerkey paige.pub</code>","<code>openssl pkeyutl -derive -inkey my.pem -peerkey paige.pub -out shared.bin</code>"],learnHtml:"Now the last step. Your private key and her public key together give the secret. At the same time, Paige does it with her private key and your public one.",answer:{cmds:["openssl pkeyutl -derive -inkey my.pem -peerkey paige.pub -out shared.bin"]},titleHtml:"Paige&#39;s public half has arrived: <code>paige.pub</code>. Calculate the shared secret, and save it in <code>shared.bin</code>"},{id:"size",title:"How many bytes does this secret have?",type:"answer_submitted",prompt:"Bytes",accept:["32"],see:{t:"Real keys with X25519",id:"s-real-keys-with-x25519"},near:[{k:"ans",v:"256",html:"These are the bits. How many bytes?"}],hints:["Look at the size of the file.","<code>ls -l shared.bin</code>, or <code>wc -c shared.bin</code>","<strong>32</strong> bytes, which are 256 bits."],learnHtml:"Compare it with RSA, where a key has 384 bytes and one step can carry less than that. Here, everything has the same small size: private key, public key and secret.",answer:{v:"32"},titleHtml:"How many bytes does this secret have?"},{id:"both",title:"Prove that both sides get the same. In `depot`, calculate `north.bin` for the north and `south.bin` for the south, and compare them",type:"simulated_state",condition:"shared(/home/learner/exchange/depot/north.bin, /home/learner/exchange/depot/north.pem, /home/learner/exchange/depot/south.pub) && shared(/home/learner/exchange/depot/south.bin, /home/learner/exchange/depot/south.pem, /home/learner/exchange/depot/north.pub) && tried(/^(cmp|diff|sha\\d+sum|xxd|b2sum|md5sum|hexdump|od) .*(north|south|\\*)\\S*\\.?b?i?n?/)",see:{t:"Real keys with X25519",id:"s-real-keys-with-x25519"},near:[{k:"if",cond:"samefile(/home/learner/exchange/depot/north.bin, /home/learner/exchange/depot/south.bin)",html:"They are equal. Is each one made from the own private key and the public key of the other side?"},{k:"cmd",re:"-inkey north\\.pem -peerkey north\\.pub",fl:"",html:"That is one side talking to itself. The peer is the other one."}],hints:["Go to <code>depot</code>. The north takes its own <code>north.pem</code> and the <code>south.pub</code> of the other side.","<code>openssl pkeyutl -derive -inkey north.pem -peerkey south.pub -out north.bin</code>, and then the same with north and south swapped.","Then <code>cmp north.bin south.bin</code>. No output means that they are equal."],learnHtml:"Do not believe it, test it. In <code>depot</code> you have the keys of both ends, which would never happen in real life. Calculate the secret once from each side.",answer:{cmds:["cd depot","openssl pkeyutl -derive -inkey north.pem -peerkey south.pub -out north.bin","openssl pkeyutl -derive -inkey south.pem -peerkey north.pub -out south.bin","cmp north.bin south.bin","cd .."]},titleHtml:"Prove that both sides get the same. In <code>depot</code>, calculate <code>north.bin</code> for the north and <code>south.bin</code> for the south, and compare them"},{id:"kdf",title:"Turn `shared.bin` into a clean key of 32 bytes with HKDF. Use the info text `depot-line`, and save the output in `session.key`",type:"simulated_state",condition:"hkdfok(/home/learner/exchange/session.key, /home/learner/exchange/shared.bin, depot-line)",see:{t:"From a secret to a key",id:"s-from-a-secret-to-a-key"},near:[{k:"cmd",re:"openssl kdf (?!.*HKDF)",fl:"",html:"The name of the function comes at the very end: <code>HKDF</code>."},{k:"if",cond:"exists(/home/learner/exchange/session.key)",html:"The key does not fit. Check the length 32, the digest SHA256, and the info text <code>depot-line</code>."}],hints:["The whole command is in the lesson. It reads your <code>shared.bin</code> as hex.","Take the info text <code>depot-line</code>, and put <code>&gt; session.key</code> at the end.","<code>openssl kdf -keylen 32 -kdfopt digest:SHA256 -kdfopt hexkey:$(xxd -p -c64 shared.bin) -kdfopt info:depot-line HKDF &gt; session.key</code>"],learnHtml:"The secret is a point on a curve, not an evenly random number. <strong>HKDF</strong> makes a clean key of it. The info text is mixed in, so that the same secret gives another key for another purpose.",answer:{cmds:["openssl kdf -keylen 32 -kdfopt digest:SHA256 -kdfopt hexkey:$(xxd -p -c64 shared.bin) -kdfopt info:depot-line HKDF > session.key"]},titleHtml:"Turn <code>shared.bin</code> into a clean key of 32 bytes with HKDF. Use the info text <code>depot-line</code>, and save the output in <code>session.key</code>"},{id:"real",title:"In `mary` are two keys that both claim to be Mary's. Which one fits the fingerprint on her card?",type:"answer_submitted",prompt:"File",accept:["mary-2.pub","mary-2","2","mary/mary-2.pub"],see:{t:"Somebody in the middle",id:"s-somebody-in-the-middle"},near:[{k:"ans",v:"mary-1.pub",html:"Compare every character with the card. This one is different."},{k:"cmd",re:"^sha256sum mary\\/mary",fl:"",html:"That is the hash of the text file with its first and last line. The card has the hash of the key itself, so use <code>-outform DER</code>."}],hints:["Calculate the fingerprint of each key. The command is in the lesson, under &quot;Somebody in the middle&quot;.","<code>openssl pkey -pubin -in mary/mary-1.pub -outform DER | sha256sum</code>, and the same for mary-2.pub. Compare with <code>cat mary/card.txt</code>.","The card fits <strong>mary-2.pub</strong>. Throw the other one away, and tell Mary about it."],learnHtml:"Two public keys came by email, and both say &quot;Mary&quot;. One of them could be from Mallory. The card is different: Mary gave it to you by hand. A <strong>fingerprint</strong> is short enough for paper, and still it belongs to only one key.",answer:{v:"mary-2.pub"},titleHtml:"In <code>mary</code> are two keys that both claim to be Mary&#39;s. Which one fits the fingerprint on her card?"}],flags:[],quiz:[{id:"q1",prompt:"What does a listener see in a Diffie-Hellman exchange?",options:["Both secret numbers, but not what they are used for","The numbers p, g, A and B, but not the result","Nothing, because all of it is encrypted","The shared secret, but in encrypted form"],correct:1,explanation:"From A and B, the listener would have to find one of the secret numbers. With real sizes, nobody can.",promptHtml:"What does a listener see in a Diffie-Hellman exchange?",optionsHtml:["Both secret numbers, but not what they are used for","The numbers p, g, A and B, but not the result","Nothing, because all of it is encrypted","The shared secret, but in encrypted form"],explHtml:"From A and B, the listener would have to find one of the secret numbers. With real sizes, nobody can."},{id:"q2",prompt:"Diffie-Hellman alone does not protect against...",options:["Somebody who tries to guess both secrets","Somebody who records everything on the line","Somebody who can swap the messages","Somebody who has a very fast computer"],correct:2,explanation:"You agree on a secret with somebody, but you do not know with whom. That needs a fingerprint, a signature or a certificate.",promptHtml:"Diffie-Hellman alone does not protect against...",optionsHtml:["Somebody who tries to guess both secrets","Somebody who records everything on the line","Somebody who can swap the messages","Somebody who has a very fast computer"],explHtml:"You agree on a secret with somebody, but you do not know with whom. That needs a fingerprint, a signature or a certificate."},{id:"q3",prompt:"What is forward secrecy?",options:["Each message is encrypted two times","The secret gets longer with every message","The key is sent before the message","A stolen key does not open old recordings"],correct:3,explanation:"The temporary keys are thrown away after the connection. TLS 1.3 always does it this way.",promptHtml:"What is forward secrecy?",optionsHtml:["Each message is encrypted two times","The secret gets longer with every message","The key is sent before the message","A stolen key does not open old recordings"],explHtml:"The temporary keys are thrown away after the connection. TLS 1.3 always does it this way."},{id:"q4",prompt:"Why do you not use the shared secret as an AES key directly?",options:["It is too short for AES with 256 bits","The listener already knows a part of it","It is not evenly random, so HKDF comes first","AES accepts only keys made from passwords"],correct:2,explanation:"HKDF also mixes in what the key is for. So the key for one direction differs from the key for the other.",promptHtml:"Why do you not use the shared secret as an AES key directly?",optionsHtml:["It is too short for AES with 256 bits","The listener already knows a part of it","It is not evenly random, so HKDF comes first","AES accepts only keys made from passwords"],explHtml:"HKDF also mixes in what the key is for. So the key for one direction differs from the key for the other."},{id:"q5",prompt:"Your chat app says that the security number of a friend has changed. What can it mean?",options:["A new phone, or somebody in the middle","Nothing, the number changes every week","The app is broken and must be installed again","Your own password has become too old"],correct:0,explanation:"Usually it is a new phone. The app cannot know, so it asks you to compare the numbers.",promptHtml:"Your chat app says that the security number of a friend has changed. What can it mean?",optionsHtml:["A new phone, or somebody in the middle","Nothing, the number changes every week","The app is broken and must be installed again","Your own password has become too old"],explHtml:"Usually it is a new phone. The app cannot know, so it asks you to compare the numbers."}],groups:[{title:"In small",checks:["paint","a","s","eve","long","mitm"]},{title:"With real keys",checks:["key","pub","derive","size","both","kdf"]},{title:"Who is it?",checks:["real"]}],walk:`<ol>
<li>Colours: Send the mixed colours</li>
<li>Numbers: 23, 5, 6, 15: Mary sends 8</li>
<li>The secret is 2</li>
<li>Be the listener</li>
<li>Use a longer prime, secret of Mary 876543210987, attack again</li>
<li>In the middle: Put Mallory in the middle, Compare the fingerprints</li>
<li><code>openssl genpkey -algorithm X25519 -out my.pem</code></li>
<li><code>openssl pkey -in my.pem -pubout -out my.pub</code></li>
<li><code>openssl pkeyutl -derive -inkey my.pem -peerkey paige.pub -out shared.bin</code></li>
<li><code>ls -l shared.bin</code>: 32 bytes</li>
<li>In depot: derive for both sides, then <code>cmp north.bin south.bin</code></li>
<li>The HKDF command, with <code>&gt; session.key</code></li>
<li>Compare the fingerprints: mary-2.pub</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How two people make a secret while others listen</li>
<li>The same with small numbers and with real keys</li>
<li>Why this alone does not tell you who is on the other side</li>
<li>What forward secrecy is</li>
</ul>
<h2 id="s-the-puzzle">The puzzle</h2>
<p>Mary and Paige have never met. Everything they say can be heard. Can they agree on a secret that the listener does not have?</p>
<p>It sounds impossible. In 1976, Whitfield Diffie and Martin Hellman showed how, building on an idea of Ralph Merkle. Your browser does it at the start of every visit to a website.</p>
<h2 id="s-with-colours">With colours</h2>
<ol>
<li>Both agree on a common colour, in public: yellow.</li>
<li>Each chooses a secret colour, and tells nobody.</li>
<li>Each mixes the secret colour with yellow, and sends the mix.</li>
<li>Each adds the own secret colour to the mix that arrived.</li>
</ol>
<p>Both now have yellow, the secret of Mary and the secret of Paige in the same pot: the same colour. The listener saw yellow and two mixes. To get the final colour, the listener would have to take a mix apart again. With paint, nobody can do that.</p>
<h2 id="s-with-numbers">With numbers</h2>
<p>The mix is now a power with a remainder. p is a prime number and g is a base. Both are public.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Mary</th>
<th>Paige</th>
</tr>
</thead>
<tbody><tr>
<td>Secret</td>
<td>a = 6</td>
<td>b = 15</td>
</tr>
<tr>
<td>Sends</td>
<td>A = 5^6 mod 23 = 8</td>
<td>B = 5^15 mod 23 = 19</td>
</tr>
<tr>
<td>Calculates</td>
<td>19^6 mod 23 = 2</td>
<td>8^15 mod 23 = 2</td>
</tr>
</tbody></table></div>
<p>Both arrive at 5^(6 × 15) mod 23. The listener knows 23, 5, 8 and 19, and would need the 6 or the 15.</p>
<p>Going forwards is easy: a computer calculates such a power in a moment, even for huge numbers. Going back, from 8 to the 6, is called the <strong>discrete logarithm</strong>. For large primes, nobody knows a fast way.</p>
<p>With p = 23, you can try all possibilities. So the size matters, as in RSA: at least 2048 bits for this kind of exchange.</p>
<h2 id="s-real-keys-with-x25519">Real keys with X25519</h2>
<p>Today, most exchanges use a curve instead of a prime with thousands of bits. The idea is the same, and the next lab explains the curves. <strong>X25519</strong> is the usual choice: fast, and with keys of only 32 bytes.</p>
<pre><code>openssl genpkey -algorithm X25519 -out my.pem
openssl pkey -in my.pem -pubout -out my.pub
openssl pkeyutl -derive -inkey my.pem -peerkey paige.pub -out shared.bin
</code></pre>
<p><code>-derive</code> calculates the shared secret from <strong>your private</strong> key and <strong>their public</strong> key. Paige does the same with her private key and your public one, and gets the same 32 bytes.</p>
<h2 id="s-from-a-secret-to-a-key">From a secret to a key</h2>
<p>The shared secret is not used directly. A <strong>key derivation function</strong> makes clean keys from it. The usual one is <strong>HKDF</strong>. It also takes an info text that says what the key is for. So you get different keys for different purposes from one secret.</p>
<pre><code>openssl kdf -keylen 32 -kdfopt digest:SHA256 -kdfopt hexkey:$(xxd -p -c64 shared.bin) -kdfopt info:depot-line HKDF
</code></pre>
<p>This is not the same as PBKDF2 from lab 7. PBKDF2 is slow on purpose, because passwords are weak. HKDF is fast, because the secret is strong already.</p>
<h2 id="s-somebody-in-the-middle">Somebody in the middle</h2>
<p>The exchange protects against people who listen. It does not protect against people who can <strong>change</strong> what is sent.</p>
<p>Mallory sits on the line. When Mary sends A, Mallory keeps it and sends her own number to Paige. The same in the other direction. Now Mallory shares one secret with Mary and another one with Paige. She opens every message, reads it, and locks it again. This is a <strong>man-in-the-middle attack</strong>.</p>
<p>The two agreed on a secret, but not with each other. So each side must check <strong>who</strong> sent the public key:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>Where you meet it</th>
</tr>
</thead>
<tbody><tr>
<td>Compare a <strong>fingerprint</strong> on another way, for example on the phone or on paper</td>
<td>SSH at the first connection, security numbers in chat apps</td>
</tr>
<tr>
<td>The number is <strong>signed</strong></td>
<td>TLS, with a certificate, labs 12 to 14</td>
</tr>
</tbody></table></div>
<p>A fingerprint is the hash of the public key:</p>
<pre><code>openssl pkey -pubin -in mary-1.pub -outform DER | sha256sum
</code></pre>
<p><code>-outform DER</code> writes the raw bytes of the key, without the Base64 around it.</p>
<h2 id="s-forward-secrecy">Forward secrecy</h2>
<p>Imagine somebody records your encrypted traffic for years, and one day steals the private key of the server. Can they open all the old recordings?</p>
<p>If the session keys were sent with RSA, yes. If each connection made new temporary keys with Diffie-Hellman and threw them away, no. There is nothing left to steal. This is <strong>forward secrecy</strong>. In names of ciphers you see it as <strong>DHE</strong> or <strong>ECDHE</strong>, where the last E stands for ephemeral, which means short-lived.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc7748" target="_blank" rel="noopener noreferrer">RFC 7748, X25519</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc5869" target="_blank" rel="noopener noreferrer">RFC 5869, HKDF</a></li>
<li><a href="https://ee.stanford.edu/~hellman/publications/24.pdf" target="_blank" rel="noopener noreferrer">New Directions in Cryptography, the paper of 1976</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"merkle",title:"Rejected by the teacher",story:"In 1974, the student Ralph Merkle proposed a project for his course: agreeing on a secret in public. The teacher did not understand it, and told him to take another topic. He dropped the course and kept the idea. It was the beginning of public key cryptography.",clue:"Diffie and Hellman had a third man. His name is in the lesson. Say it.",when:"tried(/merkle/i)",link:["Merkle's puzzles","https://en.wikipedia.org/wiki/Merkle%27s_Puzzles"],clueHtml:"Diffie and Hellman had a third man. His name is in the lesson. Say it."},{id:"red-telephone",title:"The hotline was never red",story:"In 1963, Washington and Moscow got a direct line. It was never a red telephone. It was a teleprinter, protected with one-time tapes. Each country made its own tapes, and brought them to the other one through its embassy. A key exchange with diplomats.",clue:"How did two presidents exchange keys? Look for the colour of a famous telephone.",when:"tried(/\\bred\\b.*\\b(tele)?phone\\b|hotline/i)",link:["The Moscow-Washington hotline","https://en.wikipedia.org/wiki/Moscow%E2%80%93Washington_hotline"],clueHtml:"How did two presidents exchange keys? Look for the colour of a famous telephone."},{id:"logjam",title:"One prime for everybody",story:"In 2015, researchers found that millions of servers used the same few primes for their key exchange. That saves time, for attackers too: the hard part of the work is done once for each prime. They broke one with 512 bits, and called the attack Logjam.",clue:"openssl can make its own prime for a key exchange. Look for the command `dhparam`.",when:"tried(/dhparam/)",link:["Logjam","https://en.wikipedia.org/wiki/Logjam_(computer_security)"],clueHtml:"openssl can make its own prime for a key exchange. Look for the command <code>dhparam</code>."}]},{schema_version:1,id:"11-curves",title:"Elliptic curves: small keys, same strength",summary:"Add points on a curve with your finger, hide a number in a cloud of points, and choose the right curve for a real key.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["elliptic curves","ecc","p-256","ed25519","secp256k1"],objectives:["Add and double points on a curve","Explain why going back is hard","Make keys on the usual curves","Say which curve is used for what"],standards:{cwe:["CWE-326","CWE-327"],nist:["SP 800-186","FIPS 186-5"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/curves",apps:["terminal","curve","files","editor","guide"],open:["curve"],banner:!1,notify:{title:"From Martin",body:"The new door readers have very little memory. An RSA key does not fit into them. Is there something smaller that is just as safe?",icon:"curve"},crypto:{make:[{key:"@pa",type:"ec",curve:"P-256",name:"box-a",pub:"/home/learner/curves/box/a.pub",age:9},{key:"@pb",type:"ed25519",name:"box-b",pub:"/home/learner/curves/box/b.pub",age:9},{key:"@pc",type:"ec",curve:"secp256k1",name:"box-c",pub:"/home/learner/curves/box/c.pub",age:9},{key:"@pd",type:"ec",curve:"P-384",name:"box-d",pub:"/home/learner/curves/box/d.pub",age:9},{key:"@reader",type:"ec",curve:"P-256",name:"reader",pub:"/home/learner/curves/reader.pub",age:3},{key:"/home/learner/curves/old-rsa.pem",type:"rsa",name:"r3",pub:"/home/learner/curves/old-rsa.pub",age:700}]}},checks:[{id:"add",title:"Curve Bench: drag the points P and Q along the curve, and watch where P+Q goes",type:"simulated_state",condition:"curve.moves >= 2",see:{t:"Adding points",id:"s-adding-points"},near:[{k:"if",cond:"curve.moves == 1",html:"Good. Move one of the points once more, and watch the green one."},{k:"if",cond:"curve.tab == small",html:"That is the next part. Go back to the tab <strong>Adding points</strong>."}],hints:["Open the <strong>Curve Bench</strong>. P is orange, Q is blue, and the result is green.","Drag P with the mouse or with your finger. The green point follows its own rules.","Move P, and then Q."],learnHtml:"On an <strong>elliptic curve</strong>, two points can be added. It is done with a line and a mirror. Move the points and see how the result jumps to places that you would not expect. That is the beginning of a good hiding place.",answer:{steps:["Move P, and then Q."]},titleHtml:"Curve Bench: drag the points P and Q along the curve, and watch where P+Q goes"},{id:"double",title:"Now add P to itself",type:"simulated_state",condition:"curve.double",see:{t:"Adding points",id:"s-adding-points"},near:[{k:"if",cond:"curve.tab == small",html:"The button is in the tab <strong>Adding points</strong>."}],hints:["Above the curve is a button.","Press <strong>Double P instead</strong>.","The line touches the curve at P, and the green point is now 2P."],learnHtml:"What if P and Q are the same point? Then there is no line through two points. You take the line that only touches the curve. Doubling is the trick that makes huge multiplications fast.",answer:{steps:["The line touches the curve at P, and the green point is now 2P."]},titleHtml:"Now add P to itself"},{id:"two",title:"Tab **A small curve**: which point is 2 × G? Write it like (5, 1)",type:"answer_submitted",prompt:"(x, y)",accept:["(6, 3)","(6,3)","6,3","6, 3","6 3"],see:{t:"In whole numbers",id:"s-in-whole-numbers"},near:[{k:"ans",v:"(5, 1)",html:"That is G itself, with k = 1. Add G once."}],hints:["Tab <strong>A small curve</strong>. The start point G is (5, 1).","Press <strong>+ G</strong> once, so that k = 2.","2 × G = <strong>(6, 3)</strong>."],learnHtml:"Computers count in whole numbers, and start again after a prime, here 17. The curve becomes a cloud of points. The rule for adding stays the same, only your eye cannot follow it any more.",answer:{v:"(6, 3)"},titleHtml:"Tab <strong>A small curve</strong>: which point is 2 × G? Write it like (5, 1)"},{id:"order",title:"Go on adding G. At which k do you arrive at O, the point at infinity?",type:"answer_submitted",prompt:"k",accept:["19"],see:{t:"Many times the same point",id:"s-many-times-the-same-point"},near:[{k:"ans",v:"18",html:"That is still a point: (5, 16). One more step."},{k:"ans",v:"17",html:"That is the prime. The number of steps is another one. Go on until you see O."}],hints:["Press <strong>+ G</strong> again and again, and watch the line &quot;k × G&quot;.","At k = 18 you see (5, 16), which is G mirrored. One more step.","At k = <strong>19</strong>, you reach O."],learnHtml:"Go on. The orange point jumps through the cloud. At some step you come to O, the zero of this world. After that, the same points come again. This number is the <strong>order</strong> of G.",answer:{v:"19"},titleHtml:"Go on adding G. At which k do you arrive at O, the point at infinity?"},{id:"riddle",title:"Press **Give me a riddle**, and find the k that belongs to the point",type:"simulated_state",condition:"curve.found",see:{t:"Many times the same point",id:"s-many-times-the-same-point"},near:[{k:"if",cond:"curve.riddle",html:"The point is given at the bottom. Which k leads to it? Try from 1 on."}],hints:["Press <strong>Give me a riddle</strong>. Below, it asks for a point.","Use <strong>+ G</strong> and <strong>- G</strong> until the line &quot;k × G&quot; shows this point. The list of all points helps.","It takes up to 19 tries here. On a real curve, it would be about 2^256 points."],learnHtml:"Now you are the attacker. You see a public key, a point. You want the private key, the number k. There is nothing to calculate. You can only try, one after the other.",answer:{steps:["It takes up to 19 tries here.","On a real curve, it would be about 2^256 points."]},titleHtml:"Press <strong>Give me a riddle</strong>, and find the k that belongs to the point"},{id:"name",title:"openssl calls the curve P-256 by another name. Which one, in `openssl ecparam -list_curves`?",detail:"It is the only curve with 256v1 in its name.",type:"answer_submitted",prompt:"Name",accept:["prime256v1"],see:{t:"Which curve is which?",id:"s-which-curve-is-which"},near:[{k:"ans",v:"secp256k1",html:"That is the curve of Bitcoin. Look for 256v1."},{k:"ans",v:"secp256r1",html:"Right, that is its third name. But which name does openssl use in its list?"}],hints:["The list is long. Search in it with <code>grep</code>.","<code>openssl ecparam -list_curves | grep 256</code>","P-256 is <strong>prime256v1</strong>. In TLS, you also see secp256r1."],learnHtml:"The same curve has three names, because three organisations wrote standards about it. You will meet all of them in settings and error messages, so it is good to know that they mean the same thing.",answer:{v:"prime256v1"},titleHtml:"openssl calls the curve P-256 by another name. Which one, in <code>openssl ecparam -list_curves</code>?",detailHtml:"It is the only curve with 256v1 in its name."},{id:"gen",title:"Make a private key on the curve P-256, in `door.pem`",type:"simulated_state",condition:"key(/home/learner/curves/door.pem, ec, P-256)",see:{t:"The commands",id:"s-the-commands"},near:[{k:"if",cond:"key(/home/learner/curves/door.pem, ec) && !key(/home/learner/curves/door.pem, ec, P-256)",html:"This key is on another curve. Choose P-256."},{k:"cmd",re:"-algorithm EC(?!.*curve)",fl:"",html:"openssl needs to know the curve: <code>-pkeyopt ec_paramgen_curve:P-256</code>."},{k:"prog",name:"openssl"}],hints:["<code>openssl genpkey</code> again, this time with <code>-algorithm EC</code>.","The curve is an option: <code>-pkeyopt ec_paramgen_curve:P-256</code>","<code>openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out door.pem</code>"],learnHtml:"Martin gets his small key. For curves, you choose the curve and not the number of bits. The private key is a random number between 1 and the order of the curve.",answer:{cmds:["openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out door.pem"]},titleHtml:"Make a private key on the curve P-256, in <code>door.pem</code>"},{id:"point",title:"Show your key as text. The public key is a point, written after the byte 04. How many bytes has it, with the 04?",type:"answer_submitted",prompt:"Bytes",accept:["65"],see:{t:"The commands",id:"s-the-commands"},near:[{k:"ans",v:"64",html:"That is x and y. Count the 04 as well."},{k:"ans",v:"32",html:"That is only one half. The point has x and y."}],hints:["<code>openssl pkey -in door.pem -noout -text</code> shows it.","x and y have 32 bytes each, because the prime has 256 bits.","1 + 32 + 32 = <strong>65</strong>."],learnHtml:"You know what is inside now: priv is the number k, and pub is the point. The byte 04 at the start says that x and y follow, both complete.",answer:{v:"65"},titleHtml:"Show your key as text. The public key is a point, written after the byte 04. How many bytes has it, with the 04?"},{id:"compare",title:"Compare the public keys `old-rsa.pub` and `reader.pub`. How many bytes does the file of the RSA key have?",type:"answer_submitted",prompt:"Bytes",accept:["451"],see:{t:"Why something new?",id:"s-why-something-new"},near:[{k:"ans",v:"178",html:"That is the key on the curve. How large is the one of RSA?"}],hints:["Count the bytes of both files.","<code>wc -c old-rsa.pub reader.pub</code>","The RSA file has <strong>451</strong> bytes, the other one 178. Both hold a public key."],learnHtml:"Put the old and the new side by side. The RSA key here has 2048 bits, which is the minimum today, and it is still weaker than the curve with 256 bits. For a chip with little memory, this decides.",answer:{v:"451"},titleHtml:"Compare the public keys <code>old-rsa.pub</code> and <code>reader.pub</code>. How many bytes does the file of the RSA key have?"},{id:"which",title:"Four public keys in `box`. One is on the curve that Bitcoin uses. Which file?",type:"answer_submitted",prompt:"File",accept:["c.pub","c","box/c.pub"],see:{t:"Which curve is which?",id:"s-which-curve-is-which"},near:[{k:"ans",v:"a.pub",html:"That one is P-256, the curve of certificates and passkeys."},{k:"ans",v:"b.pub",html:"That one is Ed25519, for signatures."},{k:"ans",v:"d.pub",html:"That one is P-384."},{k:"cmd",re:"openssl pkey -in box",fl:"",html:"These are public keys, so add <code>-pubin</code>."}],hints:["Look at each one: <code>openssl pkey -pubin -in box/a.pub -noout -text</code>. The last lines name the curve.","Bitcoin uses secp256k1. See the table in the lesson.","It is <strong>c.pub</strong>."],learnHtml:"Public keys all look the same from outside. Inside, each one says which kind it is. When you check the keys of a company, this is the first thing that you want to know.",answer:{v:"c.pub"},titleHtml:"Four public keys in <code>box</code>. One is on the curve that Bitcoin uses. Which file?"},{id:"ecdh",title:"Do a key exchange between your door and the reader: `door.pem` with `reader.pub`. Save the secret in `door.bin`",type:"simulated_state",condition:"shared(/home/learner/curves/door.bin, /home/learner/curves/door.pem, /home/learner/curves/reader.pub)",see:{t:"The key exchange again",id:"s-the-key-exchange-again"},near:[{k:"if",cond:"exists(/home/learner/curves/door.bin)",html:"The secret does not fit. Is the peer <code>reader.pub</code>, and is <code>door.pem</code> the key that you have now?"}],hints:["<code>openssl pkeyutl -derive</code>, with your private key and the public key of the reader.","<code>-inkey door.pem -peerkey reader.pub</code>","<code>openssl pkeyutl -derive -inkey door.pem -peerkey reader.pub -out door.bin</code>"],learnHtml:"The door and the reader need a common secret. It is the exchange from the last lab, but on P-256. Your number times their point gives the same as their number times your point.",answer:{cmds:["openssl pkeyutl -derive -inkey door.pem -peerkey reader.pub -out door.bin"]},titleHtml:"Do a key exchange between your door and the reader: <code>door.pem</code> with <code>reader.pub</code>. Save the secret in <code>door.bin</code>"},{id:"mix",title:"Now try it with `box/d.pub`, which is on another curve. Read the error",type:"simulated_state",condition:"said(/openssl pkeyutl .*-derive/, /mismatching domain parameters/)",see:{t:"The key exchange again",id:"s-the-key-exchange-again"},near:[{k:"cmd",re:"-peerkey box\\/b\\.pub",fl:"",html:"That is an Ed25519 key, which cannot do a key exchange at all. Take <code>box/d.pub</code>."}],hints:["Take the public key <code>box/d.pub</code> as the peer. It is on P-384.","<code>openssl pkeyutl -derive -inkey door.pem -peerkey box/d.pub</code>","The error says: mismatching domain parameters. The domain parameters are the curve and G."],learnHtml:"Two points on different curves cannot be added, just as you cannot add metres and minutes. Good software checks this. Software that forgot it has lost its private keys.",answer:{cmds:["openssl pkeyutl -derive -inkey door.pem -peerkey box/d.pub"]},titleHtml:"Now try it with <code>box/d.pub</code>, which is on another curve. Read the error"},{id:"ed",title:"Make a key for signatures: Ed25519, in `sign.pem`, with its public half in `sign.pub`",type:"simulated_state",condition:"key(/home/learner/curves/sign.pem, ed25519) && pubof(/home/learner/curves/sign.pub, /home/learner/curves/sign.pem)",see:{t:"Which curve is which?",id:"s-which-curve-is-which"},near:[{k:"if",cond:"key(/home/learner/curves/sign.pem, x25519)",html:"That is X25519, for key exchange. You need ED25519."},{k:"if",cond:"key(/home/learner/curves/sign.pem, ed25519) && !exists(/home/learner/curves/sign.pub)",html:"The private key is ready. Now take out the public half with <code>-pubout</code>."}],hints:["The algorithm is called ED25519. No curve to choose, no size.","<code>openssl genpkey -algorithm ED25519 -out sign.pem</code>","Then the public half: <code>openssl pkey -in sign.pem -pubout -out sign.pub</code>."],learnHtml:"<strong>Ed25519</strong> is made for signatures, the subject of the next lab. It is fast, its keys are tiny, and it is hard to use it wrongly. This is what <code>ssh-keygen</code> makes today when you ask for nothing special.",answer:{cmds:["openssl genpkey -algorithm ED25519 -out sign.pem","openssl pkey -in sign.pem -pubout -out sign.pub"]},titleHtml:"Make a key for signatures: Ed25519, in <code>sign.pem</code>, with its public half in <code>sign.pub</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is the private key in elliptic curve cryptography?",options:["The equation of the curve itself","A random number","A point that lies on the curve","Two large prime numbers"],correct:1,explanation:"The public key is the point k × G. G and the curve are the same for everybody.",promptHtml:"What is the private key in elliptic curve cryptography?",optionsHtml:["The equation of the curve itself","A random number","A point that lies on the curve","Two large prime numbers"],explHtml:"The public key is the point k × G. G and the curve are the same for everybody."},{id:"q2",prompt:"Why are keys on a curve so short?",options:["They are compressed before they are stored","No shortcut is known to break them","They have no public half that must be stored","They are less safe, but fast enough"],correct:1,explanation:"An RSA key of 3072 bits and a curve of 256 bits are about equally strong.",promptHtml:"Why are keys on a curve so short?",optionsHtml:["They are compressed before they are stored","No shortcut is known to break them","They have no public half that must be stored","They are less safe, but fast enough"],explHtml:"An RSA key of 3072 bits and a curve of 256 bits are about equally strong."},{id:"q3",prompt:"Which one do you choose for signing?",options:["Ed25519","RSA with 1024 bits","X25519","P-256 only"],correct:0,explanation:"X25519 is for key exchange, Ed25519 for signatures. P-256 can do both and is used where a rule demands it.",promptHtml:"Which one do you choose for signing?",optionsHtml:["Ed25519","RSA with 1024 bits","X25519","P-256 only"],explHtml:"X25519 is for key exchange, Ed25519 for signatures. P-256 can do both and is used where a rule demands it."},{id:"q4",prompt:"You know G and the point Q = k × G on a real curve. How do you find k?",options:["Nobody knows a fast way to do that","You look for the place of Q on the curve","You divide the point Q by the point G","You ask the one who has chosen G"],correct:0,explanation:"This is the discrete logarithm on a curve. Even the best method needs about 2^128 steps for a 256-bit curve.",promptHtml:"You know G and the point Q = k × G on a real curve. How do you find k?",optionsHtml:["Nobody knows a fast way to do that","You look for the place of Q on the curve","You divide the point Q by the point G","You ask the one who has chosen G"],explHtml:"This is the discrete logarithm on a curve. Even the best method needs about 2^128 steps for a 256-bit curve."},{id:"q5",prompt:"What would a large quantum computer do to these curves?",options:["Break them, as it would break RSA","Nothing, because they have no primes","Double the length of the keys that you need","Make them faster, but not less safe"],correct:0,explanation:"That is why the world is adding new methods such as ML-KEM next to X25519 now. AES and SHA-256 would survive with long keys.",promptHtml:"What would a large quantum computer do to these curves?",optionsHtml:["Break them, as it would break RSA","Nothing, because they have no primes","Double the length of the keys that you need","Make them faster, but not less safe"],explHtml:"That is why the world is adding new methods such as ML-KEM next to X25519 now. AES and SHA-256 would survive with long keys."}],groups:[{title:"With your finger",checks:["add","double"]},{title:"In a cloud of points",checks:["two","order","riddle"]},{title:"Real curves",checks:["name","gen","point","compare","which"]},{title:"Use them",checks:["ecdh","mix","ed"]}],walk:`<ol>
<li>Drag P and Q</li>
<li>Press &quot;Double P instead&quot;</li>
<li>A small curve, + G: 2G = (6, 3)</li>
<li>k = 19 gives O</li>
<li>Give me a riddle, then press + G and - G until it fits</li>
<li><code>openssl ecparam -list_curves | grep 256v1</code>: prime256v1</li>
<li><code>openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out door.pem</code></li>
<li><code>openssl pkey -in door.pem -noout -text</code>: 65 bytes</li>
<li><code>wc -c old-rsa.pub reader.pub</code>: 451 against 178</li>
<li><code>openssl pkey -pubin -in box/c.pub -noout -text</code>: secp256k1</li>
<li><code>openssl pkeyutl -derive -inkey door.pem -peerkey reader.pub -out door.bin</code></li>
<li>The same with <code>box/d.pub</code>: mismatching domain parameters</li>
<li><code>openssl genpkey -algorithm ED25519 -out sign.pem</code>, then the public half</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How points on a curve can be added</li>
<li>Why that hides a number so well</li>
<li>What the names P-256, X25519, Ed25519 and secp256k1 mean</li>
<li>How to make keys on these curves</li>
</ul>
<h2 id="s-why-something-new">Why something new?</h2>
<p>RSA works, but its keys grow fast. There are clever methods to find primes, so the keys must be much longer than you would expect. For curves, no such shortcut is known.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Strength in bits</th>
<th>AES</th>
<th>RSA</th>
<th>Curve</th>
</tr>
</thead>
<tbody><tr>
<td>112</td>
<td></td>
<td>2048</td>
<td>224</td>
</tr>
<tr>
<td>128</td>
<td>128</td>
<td>3072</td>
<td>256</td>
</tr>
<tr>
<td>192</td>
<td>192</td>
<td>7680</td>
<td>384</td>
</tr>
<tr>
<td>256</td>
<td>256</td>
<td>15360</td>
<td>521</td>
</tr>
</tbody></table></div>
<p>Small keys mean faster connections, less memory and less battery. That is why phones, bank cards and most web servers use curves today.</p>
<h2 id="s-adding-points">Adding points</h2>
<p>An <strong>elliptic curve</strong> is the set of all points with an equation such as y² = x³ - 3x + 4. It is not an ellipse. The name comes from an old problem about the length of an ellipse.</p>
<p>There is a rule for &quot;adding&quot; two points P and Q:</p>
<ol>
<li>Draw a straight line through P and Q.</li>
<li>It meets the curve at exactly one more point.</li>
<li>Mirror that point at the horizontal axis. This is P + Q.</li>
</ol>
<p>To double a point, use the line that touches the curve at P. If the line is vertical and meets no third point, the result is the <strong>point at infinity</strong>, written O. It plays the role of zero.</p>
<p>It looks like a game. But this strange addition follows the same rules as the normal one: (P + Q) + R is the same as P + (Q + R). So you can calculate with it.</p>
<h2 id="s-many-times-the-same-point">Many times the same point</h2>
<p>Now take one fixed point <strong>G</strong> and add it to itself again and again: G, 2G, 3G, 4G and so on.</p>
<ul>
<li>Forwards is easy. To get 1000 × G, you do not need 1000 steps. Double, and double again: 2G, 4G, 8G, 16G. About 10 doublings and a few additions are enough. For a number with 256 bits, about 400 steps.</li>
<li>Backwards is hard. If you see a point Q and know that it is k × G, nobody knows a fast way to find k.</li>
</ul>
<p>So that is a key pair:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Private key</td>
<td>the number k, chosen at random</td>
</tr>
<tr>
<td>Public key</td>
<td>the point Q = k × G</td>
</tr>
</tbody></table></div>
<h2 id="s-in-whole-numbers">In whole numbers</h2>
<p>Computers do not like fractions. So they use whole numbers and take the remainder after dividing by a prime p. The smooth line becomes a cloud of points, but the rules for adding are the same formulas.</p>
<p>The tab <strong>A small curve</strong> shows y² = x³ + 2x + 2 with p = 17. It has 19 points, with O. The points jump around without any visible order. That is what hides k. With 19 points you try them all. The curve P-256 has about 2^256 points.</p>
<p>After 19 steps you are back at O, and it starts again. This number is the <strong>order</strong> of G.</p>
<h2 id="s-the-key-exchange-again">The key exchange again</h2>
<p>Diffie-Hellman works here as well. Mary has a, Paige has b. They send the points a × G and b × G. Both calculate a × b × G. This is called <strong>ECDH</strong>.</p>
<p>Both must use the same curve and the same G. A point of another curve makes no sense, and openssl refuses it: <code>mismatching domain parameters</code>.</p>
<h2 id="s-which-curve-is-which">Which curve is which?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Also called</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td><strong>P-256</strong></td>
<td>prime256v1, secp256r1</td>
<td>TLS certificates, bank cards, passkeys. A NIST standard</td>
</tr>
<tr>
<td><strong>P-384</strong></td>
<td>secp384r1</td>
<td>The same, for higher demands</td>
</tr>
<tr>
<td><strong>X25519</strong></td>
<td>Curve25519</td>
<td>Key exchange, in nearly every web connection</td>
</tr>
<tr>
<td><strong>Ed25519</strong></td>
<td></td>
<td>Signatures: SSH keys, software updates</td>
</tr>
<tr>
<td><strong>secp256k1</strong></td>
<td></td>
<td>Bitcoin and other coins</td>
</tr>
</tbody></table></div>
<p>X25519 and Ed25519 use the same curve in two forms. They are not interchangeable: one exchanges keys, the other one signs.</p>
<p>Do not choose exotic curves, and never invent one. A curve can have a weakness that you do not see.</p>
<h2 id="s-the-commands">The commands</h2>
<pre><code>openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out door.pem
openssl genpkey -algorithm ED25519 -out sign.pem
openssl pkey -in door.pem -pubout -out door.pub
openssl pkey -in door.pem -noout -text
openssl pkey -pubin -in other.pub -noout -text
openssl ecparam -list_curves
</code></pre>
<p>In the text of a P-256 key, the public part begins with <code>04</code>. This byte means: now come x and y, both complete, with 32 bytes each. The last lines show the name of the curve.</p>
<h2 id="s-and-later">And later?</h2>
<p>A large quantum computer would break curves and RSA alike. It does not exist today. But somebody can record traffic now, and open it in twenty years. So since 2024, browsers and servers combine X25519 with a new method, ML-KEM. An attacker would have to break both.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/186/final" target="_blank" rel="noopener noreferrer">NIST SP 800-186, recommended curves</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8032" target="_blank" rel="noopener noreferrer">RFC 8032, Ed25519</a></li>
<li><a href="https://www.secg.org/sec2-v2.pdf" target="_blank" rel="noopener noreferrer">SEC 2, the curves P-256 and secp256k1</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"two-fifty-five",title:"Why 25519?",story:"The curve got its name from its prime number: 2 to the power of 255, minus 19. Daniel J. Bernstein searched for a prime close to a power of two, because computers calculate faster with such numbers. He released the curve in 2005, and named it after the prime.",clue:"What is 2 to the power of 255, minus 19? The name of the curve comes from it. Try it in the shell, even if the number is too large.",when:"tried(/2 *\\*\\* *255|2\\^255/)",link:["Curve25519","https://en.wikipedia.org/wiki/Curve25519"],clueHtml:"What is 2 to the power of 255, minus 19? The name of the curve comes from it. Try it in the shell, even if the number is too large."},{id:"back-door",title:"The generator with a back door",story:"In 2006, a random number generator based on curves became a US standard. Nobody could explain where its two points came from. In 2007, two researchers showed: whoever chose them could predict all the numbers. It was withdrawn in 2014, after the papers of Edward Snowden.",clue:"Look in the long list of curves for the ones that were made in Germany, because some people did not trust the others. They are called brainpool.",when:"tried(/brainpool/i)",link:["Dual_EC_DRBG","https://en.wikipedia.org/wiki/Dual_EC_DRBG"],clueHtml:"Look in the long list of curves for the ones that were made in Germany, because some people did not trust the others. They are called brainpool."},{id:"margin",title:"A note in the margin",story:"In 1637, Pierre de Fermat wrote that he had a wonderful proof, but that the margin of his book was too small for it. It took 358 years. In 1995, Andrew Wiles published the proof, with more than 100 pages. He got there over elliptic curves.",clue:"How many years are there between 1637 and 1995? Let the shell calculate.",when:"tried(/1995 *- *1637/)",link:["Fermat's Last Theorem","https://en.wikipedia.org/wiki/Fermat%27s_Last_Theorem"],clueHtml:"How many years are there between 1637 and 1995? Let the shell calculate."}]},{schema_version:1,id:"12-signatures",title:"Signatures: who said it?",summary:"Sign a notice so that everybody can check it and nobody can fake it, find a false update, and trust a key for a good reason.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["digital signature","ecdsa","ed25519","gpg","supply chain"],objectives:["Sign and verify a file with openssl","Explain the difference between a signature and a MAC","Verify a software release with gpg","Decide when to trust a public key"],standards:{mitre_attack:["T1195.002","T1553.002"],cwe:["CWE-347","CWE-345"],nist:["FIPS 186-5"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/sign",apps:["terminal","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From Lily",body:"There are three versions of the new TideSync update on our server, and I do not know which one is real. The crane team wants to install it at noon!",icon:"terminal"},crypto:{make:[{key:"/home/learner/sign/my.pem",type:"ec",curve:"P-256",name:"my-sign",pub:"/home/learner/sign/my.pub",age:20},{key:"@tide",type:"ec",curve:"P-256",name:"tide-maker",pub:"/home/learner/sign/update/maker.pub",age:400},{bin:"/home/learner/sign/update/b.run",rand:900,age:1},{bin:"/home/learner/sign/update/a.run",rand:900,age:1},{bin:"/home/learner/sign/update/c.run",rand:912,age:1},{sig:"/home/learner/sign/update/update.sig",key:"@tide",file:"/home/learner/sign/update/b.run",age:1},{key:"@lily",type:"ed25519",name:"lily-s",pub:"/home/learner/sign/letter/lily.pub",age:90},{key:"@martin",type:"ed25519",name:"martin-s",pub:"/home/learner/sign/letter/martin.pub",age:90},{key:"@paige",type:"ed25519",name:"paige-s",pub:"/home/learner/sign/letter/paige.pub",age:90},{file:"/home/learner/sign/letter/letter.txt",content:`I took the last piece of cake, and I am not sorry.
`,age:1},{sig:"/home/learner/sign/letter/letter.sig",key:"@martin",file:"/home/learner/sign/letter/letter.txt",age:1},{gpgkey:"@gantry",uid:"Gantry Release Team <release@gantry.example>",ago:700,pub:"/home/learner/sign/gantry/release-key.asc",age:5},{file:"/home/learner/sign/gantry/website.txt",content:`Gantry, the planner for cranes

Our release key has this fingerprint. It is also printed in every manual:
{{fpr @gantry}}
`,age:5},{bin:"/home/learner/sign/gantry/gantry-7.1.tar.gz",rand:1400,age:5},{gpgsig:"/home/learner/sign/gantry/gantry-7.1.tar.gz.asc",key:"@gantry",file:"/home/learner/sign/gantry/gantry-7.1.tar.gz",a:!0,ago:6,age:5},{bin:"@real72",rand:1500},{bin:"/home/learner/sign/gantry/gantry-7.2.tar.gz",rand:1500,age:2},{gpgsig:"/home/learner/sign/gantry/gantry-7.2.tar.gz.asc",key:"@gantry",file:"@real72",a:!0,ago:3,age:2},{bin:"/home/learner/sign/iso/server.img",rand:1200,age:3},{bin:"/home/learner/sign/iso/tools.img",rand:1100,age:3},{sums:"/home/learner/sign/iso/SHA256SUMS",files:["/home/learner/sign/iso/server.img","/home/learner/sign/iso/tools.img"],age:3},{gpgsig:"/home/learner/sign/iso/SHA256SUMS.asc",key:"@gantry",file:"/home/learner/sign/iso/SHA256SUMS",a:!0,ago:3,age:3}]},files:[{path:"/home/learner/sign/notice.txt",content:`Notice from the IT team
On Friday, 20 November, the network is off from 18:00 to 19:00.
Nobody will ever ask you for your password on the phone.
`,age:0},{path:"/home/learner/sign/statement.txt",content:`I have checked the updates of 18 November 2026.
Only the signed version may be installed.
`,age:0}]},checks:[{id:"sign",title:"Sign `notice.txt` with your private key `my.pem`. Save the signature in `notice.sig`",type:"simulated_state",condition:"sigok(/home/learner/sign/notice.sig, /home/learner/sign/notice.txt, /home/learner/sign/my.pub)",see:{t:"Sign and verify with openssl",id:"s-sign-and-verify-with-openssl"},near:[{k:"cmd",re:"-sign my\\.pub",fl:"",html:"With the public key nobody can sign. Take <code>my.pem</code>."},{k:"if",cond:"exists(/home/learner/sign/notice.sig)",html:"There is a signature, but it does not fit <code>notice.txt</code> and your key. Did the notice change after signing?"},{k:"prog",name:"openssl"}],hints:["openssl hashes and signs in one step: <code>openssl dgst -sha256</code>, with the option <code>-sign</code>.","It needs the private key after <code>-sign</code>, a file for the result after <code>-out</code>, and the notice at the end.","<code>openssl dgst -sha256 -sign my.pem -out notice.sig notice.txt</code>"],learnHtml:"False notices from &quot;the IT team&quot; are a favourite of attackers. A <strong>signature</strong> lets everybody check that this one is yours. You sign with the private key, which only you have.",answer:{cmds:["openssl dgst -sha256 -sign my.pem -out notice.sig notice.txt"]},titleHtml:"Sign <code>notice.txt</code> with your private key <code>my.pem</code>. Save the signature in <code>notice.sig</code>"},{id:"verify",title:"Verify it as a reader would, with the public key `my.pub`",type:"simulated_state",condition:"said(/openssl .*-verify \\S*my\\.pub/, /Verified OK/)",see:{t:"Sign and verify with openssl",id:"s-sign-and-verify-with-openssl"},near:[{k:"cmd",re:"-verify my\\.pem",fl:"",html:"This is the private key, which a reader does not have. Take <code>my.pub</code>."}],hints:["The option is <code>-verify</code>, with the public key.","The signature goes after <code>-signature</code>, the notice comes at the end.","<code>openssl dgst -sha256 -verify my.pub -signature notice.sig notice.txt</code>. It answers &quot;Verified OK&quot;."],learnHtml:"Now change your chair. You are a reader, and you have the notice, the signature and the public key. No secret is needed. That is the beauty of it: everybody can check.",answer:{cmds:["openssl dgst -sha256 -verify my.pub -signature notice.sig notice.txt"]},titleHtml:"Verify it as a reader would, with the public key <code>my.pub</code>"},{id:"fake",title:"Make a changed copy of the notice, `fake.txt`, and verify it with the same signature",type:"simulated_state",condition:"differs(/home/learner/sign/fake.txt, /home/learner/sign/notice.txt) && said(/openssl .*-verify .*fake\\.txt/, /Verification failure/)",see:{t:"How it works",id:"s-how-it-works"},near:[{k:"if",cond:"exists(/home/learner/sign/fake.txt) && !differs(/home/learner/sign/fake.txt, /home/learner/sign/notice.txt)",html:"The copy is still equal. Change something in it."}],hints:["First make the changed copy. <code>sed &#39;s/18:00/08:00/&#39; notice.txt &gt; fake.txt</code> does it, or use <code>nano</code>.","Then the same check as before, with <code>fake.txt</code> at the end.","<code>openssl dgst -sha256 -verify my.pub -signature notice.sig fake.txt</code> says &quot;Verification failure&quot;."],learnHtml:"Somebody wants the network to go off at another time, and changes one number. The signature stays the same, because they cannot make a new one. Look at what the reader sees.",answer:{cmds:["sed 's/18:00/08:00/' notice.txt > fake.txt","openssl dgst -sha256 -verify my.pub -signature notice.sig fake.txt"]},titleHtml:"Make a changed copy of the notice, <code>fake.txt</code>, and verify it with the same signature"},{id:"update",title:"Three versions of the update in `update`, one signature. Which file is the real one?",type:"answer_submitted",prompt:"File",accept:["b.run","b","update/b.run"],see:{t:"Sign and verify with openssl",id:"s-sign-and-verify-with-openssl"},near:[{k:"ans",v:"a.run",html:"Check again. The signature does not fit this one."},{k:"ans",v:"c.run",html:"Check again. The signature does not fit this one."}],hints:["Go into the folder <code>update</code>, and check each file with <code>maker.pub</code> and <code>update.sig</code>.","<code>openssl dgst -sha256 -verify maker.pub -signature update.sig a.run</code>, then b.run and c.run","Only <strong>b.run</strong> gives &quot;Verified OK&quot;. Delete the others before noon."],learnHtml:"Lily&#39;s problem. All three files could be the update. The maker signed only one of them, and Harbourline has had the public key of the maker for a year. So you do not have to guess.",answer:{v:"b.run"},titleHtml:"Three versions of the update in <code>update</code>, one signature. Which file is the real one?"},{id:"who",title:"`letter` holds a signed letter and three Ed25519 public keys. Who signed it?",detail:"For Ed25519, use `openssl pkeyutl -verify -rawin`.",type:"answer_submitted",prompt:"Name",accept:["martin"],see:{t:"Sign and verify with openssl",id:"s-sign-and-verify-with-openssl"},near:[{k:"cmd",re:"pkeyutl -verify (?!.*-rawin).*letter",fl:"",html:"Add <code>-rawin</code>, because Ed25519 needs the whole message and not a hash."},{k:"ans",v:"lily",html:"With her key, the check fails."},{k:"ans",v:"paige",html:"With her key, the check fails."}],hints:["The command is in the lesson, under &quot;Ed25519&quot;. Use it with each of the three keys.","<code>openssl pkeyutl -verify -pubin -inkey letter/lily.pub -rawin -in letter/letter.txt -sigfile letter/letter.sig</code>","It was <strong>martin</strong>: &quot;Signature Verified Successfully&quot;."],learnHtml:"A confession without a name, but with a signature. A signature fits only one key. So you try the public keys of the three suspects. <strong>Ed25519</strong> hashes by itself, therefore the command is a different one.",answer:{v:"martin"},titleHtml:"<code>letter</code> holds a signed letter and three Ed25519 public keys. Who signed it?",detailHtml:"For Ed25519, use <code>openssl pkeyutl -verify -rawin</code>."},{id:"import",title:"Now gpg. Import the public key of the Gantry team from `gantry/release-key.asc`",type:"simulated_state",condition:"gpg.imported",see:{t:"Check software with gpg",id:"s-check-software-with-gpg"},near:[{k:"prog",name:"gpg"}],hints:["The option is called <code>--import</code>.","<code>gpg --import gantry/release-key.asc</code>","gpg says: public key &quot;Gantry Release Team&quot; imported."],learnHtml:"Many projects sign with <strong>gpg</strong>. It collects public keys on a key ring. Before you can check a signature, you need the key of the one who signed.",answer:{cmds:["gpg --import gantry/release-key.asc"]},titleHtml:"Now gpg. Import the public key of the Gantry team from <code>gantry/release-key.asc</code>"},{id:"fpr",title:"Show its fingerprint, and compare it with `gantry/website.txt`. What are its last four characters?",type:"answer_submitted",prompt:"Last 4 characters",accept:["7A00"],see:{t:"When do you trust a key?",id:"s-when-do-you-trust-a-key"},near:[{k:"ans",v:"6c07",html:"That is the beginning. What are the last four?"}],hints:["<code>gpg --fingerprint</code> shows it for every key on your ring.","Then <code>cat gantry/website.txt</code>. All ten groups must be the same.","They are the same, and the last group is <strong>7A00</strong>."],learnHtml:"You have a key with a nice name. Anybody could have made it. The <strong>fingerprint</strong> is what counts, and you compare it with a second source. Compare all of it in real life. Here, the end is enough as an answer.",answer:{v:"7A00"},titleHtml:"Show its fingerprint, and compare it with <code>gantry/website.txt</code>. What are its last four characters?"},{id:"good",title:"Verify `gantry-7.1.tar.gz` with its signature",type:"simulated_state",condition:"gpg.good:/home/learner/sign/gantry/gantry-7.1.tar.gz",see:{t:"Check software with gpg",id:"s-check-software-with-gpg"},near:[{k:"cmd",re:"--verify \\S+\\.tar\\.gz \\S+\\.asc",fl:"",html:"The other way round: first the signature <code>.asc</code>, then the file."},{k:"if",cond:"gpg.verify == nokey",html:"gpg does not have the key. Import it first."}],hints:["The option is <code>--verify</code>.","<code>gpg --verify gantry/gantry-7.1.tar.gz.asc gantry/gantry-7.1.tar.gz</code>","&quot;Good signature&quot; is what you want to see. The warning below is about the key. You will deal with it soon."],learnHtml:"Now check version 7.1. First comes the signature, then the file. gpg gives two answers: whether the file fits the key, and what it thinks about the key.",answer:{cmds:["gpg --verify gantry/gantry-7.1.tar.gz.asc gantry/gantry-7.1.tar.gz"]},titleHtml:"Verify <code>gantry-7.1.tar.gz</code> with its signature"},{id:"bad",title:"Verify version 7.2 in the same way. What kind of signature does gpg report?",type:"answer_submitted",prompt:"... signature",accept:["bad","bad signature"],see:{t:"Check software with gpg",id:"s-check-software-with-gpg"},near:[{k:"ans",v:"good",html:"That was 7.1. Look at 7.2."}],hints:["The same command, with 7.2 in both names.","<code>gpg --verify gantry/gantry-7.2.tar.gz.asc gantry/gantry-7.2.tar.gz</code>","gpg reports a <strong>BAD</strong> signature. Somebody changed the file. Do not open it, and tell the security team."],learnHtml:"And the newest version, which somebody put on the server two days ago. The name is right, the signature file is genuine. Read what gpg says about the two together.",answer:{v:"bad"},titleHtml:"Verify version 7.2 in the same way. What kind of signature does gpg report?"},{id:"own",title:"Make your own gpg key. Use your name and an address at `harbourline.lab`",type:"simulated_state",condition:"gpg.key ~ /@harbourline\\.lab/",see:{t:"When do you trust a key?",id:"s-when-do-you-trust-a-key"},near:[{k:"cmd",re:"gen(erate)?-key (?!.*harbourline)",fl:"",html:"The address must end in <code>harbourline.lab</code>."}],hints:["<code>gpg --full-generate-key</code> asks you everything step by step. A shorter way is <code>--quick-generate-key</code>.","Give name and address in one text: <code>&quot;Sam Learner &lt;sam@harbourline.lab&gt;&quot;</code>.","<code>gpg --quick-generate-key &quot;Sam Learner &lt;sam@harbourline.lab&gt;&quot;</code>. Confirm, and choose a passphrase."],learnHtml:"To tell gpg what you believe, you need a key of your own. It has a name, an address and a passphrase. The passphrase protects the private key if somebody steals the file.",answer:{cmds:['gpg --quick-generate-key "Sam Learner <sam@harbourline.lab>"']},titleHtml:"Make your own gpg key. Use your name and an address at <code>harbourline.lab</code>"},{id:"trust",title:"You compared the fingerprint, so tell gpg: sign the Gantry key locally with yours. The warning disappears",type:"simulated_state",condition:"gpg.trusted",see:{t:"When do you trust a key?",id:"s-when-do-you-trust-a-key"},near:[{k:"cmd",re:"--sign-key",fl:"",html:"That is the public version, which others would see as well. Use <code>--lsign-key</code>."},{k:"if",cond:"!gpg.key",html:"You need your own key first: <code>gpg --quick-generate-key</code>."}],hints:["The option is <code>--lsign-key</code>. The l stands for local.","<code>gpg --lsign-key release@gantry.example</code>, then answer <code>y</code>.","Verify 7.1 once more afterwards. The warning is gone."],learnHtml:"You compared the fingerprint with the website. So you may say: this key is genuine. You sign it with your own key, only for this computer. gpg remembers it, and stops warning you.",answer:{cmds:["gpg --lsign-key release@gantry.example"]},titleHtml:"You compared the fingerprint, so tell gpg: sign the Gantry key locally with yours. The warning disappears"},{id:"clear",title:"Sign `statement.txt` as a readable text, so that everybody sees the words and the signature in one file",type:"simulated_state",condition:"has(/home/learner/sign/statement.txt.asc, /^-----BEGIN PGP SIGNED MESSAGE-----[\\s\\S]*Only the signed version[\\s\\S]*BEGIN PGP SIGNATURE/)",see:{t:"Readable and signed",id:"s-readable-and-signed"},near:[{k:"cmd",re:"--detach-sign|gpg -b",fl:"",html:"That puts the signature into its own file. For one readable file, use <code>--clear-sign</code>."}],hints:["The option is <code>--clear-sign</code>.","<code>gpg --clear-sign statement.txt</code>, with the passphrase of your key","The result is <code>statement.txt.asc</code>. Look at it with <code>cat</code>."],learnHtml:"The crane team will read your statement in an email. They should see the words at once, and the signature below. This is a <strong>clear-signed</strong> text. You have probably seen such messages from security teams.",answer:{cmds:["gpg --clear-sign statement.txt"]},titleHtml:"Sign <code>statement.txt</code> as a readable text, so that everybody sees the words and the signature in one file"},{id:"chain",title:"In `iso`, only the list of checksums is signed. Verify the list, and then the two images with the list",type:"simulated_state",condition:"gpg.good:/home/learner/sign/iso/SHA256SUMS && said(/sha256sum .*(-c|--check)/, /server\\.img: OK[\\s\\S]*tools\\.img: OK/)",see:{t:"One signature for many files",id:"s-one-signature-for-many-files"},near:[{k:"if",cond:"gpg.good:/home/learner/sign/iso/SHA256SUMS",html:"The list is genuine. Now check the images with it: <code>sha256sum -c SHA256SUMS</code>."}],hints:["Go to <code>iso</code>. The first command is <code>gpg --verify SHA256SUMS.asc SHA256SUMS</code>.","If it says &quot;Good signature&quot;, go on with <code>sha256sum -c SHA256SUMS</code>.","<code>cd iso</code>, <code>gpg --verify SHA256SUMS.asc SHA256SUMS</code>, <code>sha256sum -c SHA256SUMS</code>"],learnHtml:"Two large images, and only one signature. It belongs to the list of checksums. First you prove that the list is genuine, then the list proves the images. If you skip the first step, the second one is worth nothing.",answer:{cmds:["cd iso","gpg --verify SHA256SUMS.asc SHA256SUMS","sha256sum -c SHA256SUMS","cd .."]},titleHtml:"In <code>iso</code>, only the list of checksums is signed. Verify the list, and then the two images with the list"}],flags:[],quiz:[{id:"q1",prompt:"Which key makes a signature, and which one checks it?",options:["The key of the receiver","Public makes, private checks","Private makes, public checks","The same key does both"],correct:2,explanation:"Only the owner can sign, and everybody can check. With encryption it is the other way round.",promptHtml:"Which key makes a signature, and which one checks it?",optionsHtml:["The key of the receiver","Public makes, private checks","Private makes, public checks","The same key does both"],explHtml:"Only the owner can sign, and everybody can check. With encryption it is the other way round."},{id:"q2",prompt:"What does a signature have that a MAC does not have?",options:["It hides the message from everybody except the receiver","It proves to others who made it, a MAC does not","It works without any hash function","It is shorter and can be sent faster"],correct:1,explanation:"A MAC could have been made by either side, because both have the key. This property is called non-repudiation.",promptHtml:"What does a signature have that a MAC does not have?",optionsHtml:["It hides the message from everybody except the receiver","It proves to others who made it, a MAC does not","It works without any hash function","It is shorter and can be sent faster"],explHtml:"A MAC could have been made by either side, because both have the key. This property is called non-repudiation."},{id:"q3",prompt:"gpg says: Good signature, but the key is not certified with a trusted signature. What does it mean?",options:["The signature is a fake, delete the file","The file fits a key that you have not checked yet","The file was damaged on its way to you","The key is too short for this kind of file"],correct:1,explanation:"Compare the fingerprint on another way. Then sign the key locally, and the warning is gone.",promptHtml:"gpg says: Good signature, but the key is not certified with a trusted signature. What does it mean?",optionsHtml:["The signature is a fake, delete the file","The file fits a key that you have not checked yet","The file was damaged on its way to you","The key is too short for this kind of file"],explHtml:"Compare the fingerprint on another way. Then sign the key locally, and the warning is gone."},{id:"q4",prompt:"An attacker replaces a download, its signature and the public key on the page. How can you still notice it?",options:["The false signature is a few bytes longer","The file has another size than before","The fingerprint is not the one you know","You cannot, because everything fits together"],correct:2,explanation:"So keep keys that you have checked once. Package managers do exactly this.",promptHtml:"An attacker replaces a download, its signature and the public key on the page. How can you still notice it?",optionsHtml:["The false signature is a few bytes longer","The file has another size than before","The fingerprint is not the one you know","You cannot, because everything fits together"],explHtml:"So keep keys that you have checked once. Package managers do exactly this."},{id:"q5",prompt:"What is actually signed?",options:["The name of the file","The hash of the file","The public key","Only the first block"],correct:1,explanation:"Signing works on a small number, so the file is hashed first. If the hash function were broken, two files could share one signature.",promptHtml:"What is actually signed?",optionsHtml:["The name of the file","The hash of the file","The public key","Only the first block"],explHtml:"Signing works on a small number, so the file is hashed first. If the hash function were broken, two files could share one signature."}],groups:[{title:"Your own signature",checks:["sign","verify","fake"]},{title:"Who made it?",checks:["update","who"]},{title:"Software from the internet",checks:["import","fpr","good","bad","own","trust"]},{title:"Pass it on",checks:["clear","chain"]}],walk:`<ol>
<li><code>openssl dgst -sha256 -sign my.pem -out notice.sig notice.txt</code></li>
<li><code>openssl dgst -sha256 -verify my.pub -signature notice.sig notice.txt</code></li>
<li><code>sed &#39;s/18:00/08:00/&#39; notice.txt &gt; fake.txt</code>, verify again: Verification failure</li>
<li>Verify a.run, b.run and c.run with maker.pub: b.run</li>
<li><code>openssl pkeyutl -verify -rawin</code> with each of the three keys: martin</li>
<li><code>gpg --import gantry/release-key.asc</code></li>
<li><code>gpg --fingerprint gantry</code>: 7A00</li>
<li><code>gpg --verify gantry/gantry-7.1.tar.gz.asc gantry/gantry-7.1.tar.gz</code>: Good</li>
<li>The same for 7.2: BAD</li>
<li><code>gpg --quick-generate-key &quot;Sam Learner &lt;sam@harbourline.lab&gt;&quot;</code></li>
<li><code>gpg --lsign-key release@gantry.example</code></li>
<li><code>gpg --clear-sign statement.txt</code></li>
<li>In iso: <code>gpg --verify SHA256SUMS.asc SHA256SUMS</code>, then <code>sha256sum -c SHA256SUMS</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a signature is made and checked</li>
<li>What it proves, and what it does not</li>
<li>How to check software before you install it</li>
<li>When you may trust a public key</li>
</ul>
<h2 id="s-the-other-direction">The other direction</h2>
<p>In lab 9, everybody could lock with the public key, and only the owner could open with the private key. A <strong>digital signature</strong> turns this around: only the owner can sign, and everybody can check.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Encrypting</th>
<th>Signing</th>
</tr>
</thead>
<tbody><tr>
<td>First step</td>
<td>with the public key of the <strong>receiver</strong></td>
<td>with the private key of the <strong>sender</strong></td>
</tr>
<tr>
<td>Second step</td>
<td>the receiver uses the private key</td>
<td>everybody uses the public key</td>
</tr>
<tr>
<td>Gives you</td>
<td>secrecy</td>
<td>proof of who wrote it, and that nobody changed it</td>
</tr>
</tbody></table></div>
<p>A signature does not hide anything. The message stays readable.</p>
<p>How is it different from the HMAC in lab 6? There, both sides share one key, so each of them could have made the tag. A signature comes from one person only. You can show it to a judge.</p>
<h2 id="s-how-it-works">How it works</h2>
<ol>
<li>The sender hashes the message.</li>
<li>The sender calculates the signature from the hash and the private key.</li>
<li>The receiver hashes the message too, and checks the signature with the public key.</li>
</ol>
<p>If one bit of the message is different, the hash is different, and the check fails. The usual methods are <strong>ECDSA</strong> (on P-256), <strong>Ed25519</strong> and RSA.</p>
<h2 id="s-sign-and-verify-with-openssl">Sign and verify with openssl</h2>
<pre><code>openssl dgst -sha256 -sign my.pem -out notice.sig notice.txt
openssl dgst -sha256 -verify my.pub -signature notice.sig notice.txt
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Result</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Verified OK</code></td>
<td>The file and the signature fit this public key</td>
</tr>
<tr>
<td><code>Verification failure</code></td>
<td>The file, the signature or the key is not the right one</td>
</tr>
</tbody></table></div>
<p>The signature is a small binary file. You send it together with the document. This is called a <strong>detached</strong> signature.</p>
<p>Ed25519 does the hashing itself, so it needs another command:</p>
<pre><code>openssl pkeyutl -sign -inkey sign.pem -rawin -in letter.txt -out letter.sig
openssl pkeyutl -verify -pubin -inkey sign.pub -rawin -in letter.txt -sigfile letter.sig
</code></pre>
<h2 id="s-check-software-with-gpg">Check software with gpg</h2>
<p><strong>gpg</strong> (GNU Privacy Guard) uses the open standard OpenPGP. Many projects sign their releases with it. Such a signature is a file with the ending <code>.asc</code> or <code>.sig</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>gpg --import key.asc</code></td>
<td>Puts a public key on your key ring</td>
</tr>
<tr>
<td><code>gpg --show-keys key.asc</code></td>
<td>Shows a key file without importing it</td>
</tr>
<tr>
<td><code>gpg --list-keys</code></td>
<td>All keys that you have</td>
</tr>
<tr>
<td><code>gpg --fingerprint NAME</code></td>
<td>The fingerprint of a key</td>
</tr>
<tr>
<td><code>gpg --verify file.asc file</code></td>
<td>Checks a signature. The signature comes first</td>
</tr>
</tbody></table></div>
<p>Read the answer carefully:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>gpg says</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Good signature from ...</code></td>
<td>The file fits this key</td>
</tr>
<tr>
<td><code>BAD signature from ...</code></td>
<td>The file was changed, or it is another one. <strong>Do not use it</strong></td>
</tr>
<tr>
<td><code>Can&#39;t check signature: No public key</code></td>
<td>You do not have the key yet</td>
</tr>
<tr>
<td><code>WARNING: This key is not certified with a trusted signature!</code></td>
<td>The file fits the key. But is it really the key of this person?</td>
</tr>
</tbody></table></div>
<h2 id="s-when-do-you-trust-a-key">When do you trust a key?</h2>
<p>Anybody can make a key with the name &quot;Gantry Release Team&quot;. The name in a key proves nothing. An attacker who controls the website can exchange the file, the signature and the key, all three.</p>
<p>So compare the <strong>fingerprint</strong> with another source: a printed manual, another website, a colleague who has had the key for years. Compare all of it, not only the end. Attackers can make keys whose last characters are the same.</p>
<p>When you are sure, tell gpg. You sign their key with your own key, only for yourself:</p>
<pre><code>gpg --full-generate-key                      # once, your own key
gpg --lsign-key release@gantry.example       # l for local
</code></pre>
<p>After that, the warning is gone. You need to do this only once for each key. If one day another key appears, gpg will complain, and you should ask why.</p>
<p>Your computer does the same all the time. <code>apt</code> has the keys of Ubuntu on board since the installation, and it refuses packages that are not signed by them.</p>
<h2 id="s-readable-and-signed">Readable and signed</h2>
<p>For a text, one file is more practical. <code>--clear-sign</code> keeps the text readable and puts the signature under it:</p>
<pre><code>gpg --clear-sign statement.txt
gpg --verify statement.txt.asc
</code></pre>
<h2 id="s-one-signature-for-many-files">One signature for many files</h2>
<p>Large projects sign only one small file: the list of checksums. Then the way of trust goes like this:</p>
<ol>
<li>The signature proves that the list is genuine.</li>
<li>The list proves that each file is genuine.</li>
</ol>
<pre><code>gpg --verify SHA256SUMS.asc SHA256SUMS
sha256sum -c SHA256SUMS
</code></pre>
<p>You must do both steps. The checksums alone prove nothing against an attacker, as you saw in lab 6.</p>
<h2 id="s-what-a-signature-does-not-say">What a signature does not say</h2>
<p>A good signature says: this key signed these bytes. It does not say that the program is harmless, that it is the newest version, or that the private key was not stolen. In 2020, attackers got into the build system of a software company. Their changed update was signed by the company itself, and 18,000 customers received it.</p>
<p>So protect a signing key like nothing else: on a hardware token, or on a computer that is not on the internet.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/fips/186-5/final" target="_blank" rel="noopener noreferrer">FIPS 186-5, the Digital Signature Standard</a></li>
<li><a href="https://www.gnupg.org/gph/en/manual.html" target="_blank" rel="noopener noreferrer">The GNU Privacy Handbook</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9580" target="_blank" rel="noopener noreferrer">RFC 9580, OpenPGP</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"same-number",title:"Always the same random number",story:"Each ECDSA signature needs a new random number. In 2010, a hacker group showed that a big game console always used the same one. Two signatures were then enough to calculate the private key of the company with school mathematics. Everybody could sign games.",clue:"Make two signatures of the same file with `my.pem` and compare them. Luckily, they are different. Use `cmp` on two `.sig` files.",when:"tried(/^(cmp|diff) .*\\.sig .*\\.sig/)",link:["The console and its key","https://en.wikipedia.org/wiki/PlayStation_3_homebrew"],clueHtml:"Make two signatures of the same file with <code>my.pem</code> and compare them. Luckily, they are different. Use <code>cmp</code> on two <code>.sig</code> files."},{id:"psychic",title:"The psychic paper",story:"In 2022, a researcher found that some versions of Java accepted an ECDSA signature made of zeros, for every message and every key. He named it after the psychic paper of Doctor Who: a blank card that shows people whatever they expect to see.",clue:"What happens if the signature is only zeros? Make a file from `/dev/zero`, and try it.",when:"tried(/\\/dev\\/zero/)",link:["Psychic signatures in Java","https://neilmadden.blog/2022/04/19/psychic-signatures-in-java/"],clueHtml:"What happens if the signature is only zeros? Make a file from <code>/dev/zero</code>, and try it."},{id:"johnny",title:"Why Johnny can't encrypt",story:"In 1999, researchers gave 12 people an email program with PGP and 90 minutes to send a signed and encrypted message. Three of them sent the secret without any encryption. Only four managed the task in time. The paper has a famous title, and is still quoted every week.",clue:"Ask gpg for its version. It is older than many of its users, and never became easy.",when:"typed(/^gpg --version/)",link:["Why Johnny Can't Encrypt","https://www.usenix.org/legacy/events/sec99/full_papers/whitten/whitten_html/index.html"],clueHtml:"Ask gpg for its version. It is older than many of its users, and never became easy."}]},{schema_version:1,id:"13-certificates",title:"Certificates: who vouches for whom",summary:"Read a certificate like a passport, follow the chain up to the authority, and run a small certificate authority of your own.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["x509","certificate","ca","pki","csr","revocation"],objectives:["Read the important fields of a certificate","Explain and check a chain of trust","Request and issue a certificate","Find revoked expired and wrong certificates"],standards:{mitre_attack:["T1588.004","T1553.004"],cwe:["CWE-295","CWE-296","CWE-297","CWE-298","CWE-299"],nist:["SP 1800-16","SP 800-57"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/certs",apps:["terminal","certview","files","editor","guide"],open:["certview"],banner:!1,notify:{title:"From Mary",body:"Our time server needs a certificate, and somebody should finally sort the folder with the old ones. That would be you!",icon:"certview"},crypto:{make:[{key:"@int.key",type:"ec",curve:"P-256",name:"meridian-int"},{cert:"/home/learner/certs/site/chain.crt",key:"@int.key",subject:"/C=IE/O=Meridian Trust Ltd/CN=Meridian TLS CA 3",ca:"@meridian",cakey:"@meridian.key",isca:!0,pathlen:0,from:-700,days:3e3,age:40},{key:"@www.key",type:"ec",curve:"P-256",name:"www-site"},{cert:"/home/learner/certs/site/harbourline.crt",key:"@www.key",subject:"/C=IE/O=Harbourline Logistics/CN=www.harbourline.lab",ca:"/home/learner/certs/site/chain.crt",cakey:"@int.key",san:"DNS:www.harbourline.lab,DNS:harbourline.lab,DNS:booking.harbourline.lab",from:-40,days:90,age:40},{cert:"/home/learner/certs/site/fullchain.crt",key:"@www.key",subject:"/C=IE/O=Harbourline Logistics/CN=www.harbourline.lab",ca:"/home/learner/certs/site/chain.crt",cakey:"@int.key",san:"DNS:www.harbourline.lab,DNS:harbourline.lab,DNS:booking.harbourline.lab",from:-40,days:90,with:["/home/learner/certs/site/chain.crt"],age:40},{cert:"/home/learner/certs/old/wiki.crt",key:"@www.key",subject:"/O=Harbourline Logistics/CN=wiki.harbourline.lab",ca:"/home/learner/certs/site/chain.crt",cakey:"@int.key",san:"DNS:wiki.harbourline.lab",from:-400,days:365,age:400},{key:"@nas.key",type:"rsa",name:"r4"},{cert:"/home/learner/certs/old/nas.crt",key:"@nas.key",subject:"/O=Harbourline Logistics/CN=nas.harbourline.lab",san:"DNS:nas.harbourline.lab",from:-100,days:3650,age:100},{cert:"/home/learner/certs/old/mail.crt",key:"@www.key",subject:"/O=Harbourline Logistics/CN=mail.harbourline.lab",ca:"/home/learner/certs/site/chain.crt",cakey:"@int.key",san:"DNS:mail.harbourline.lab",from:-20,days:90,age:20},{key:"/home/learner/certs/keys/key-a.pem",type:"ec",curve:"P-256",name:"other-one",age:40},{key:"/home/learner/certs/keys/key-b.pem",type:"ec",curve:"P-256",name:"www-site",age:40},{key:"/home/learner/certs/ca/ca.key",type:"ec",curve:"P-256",name:"hl-ca",age:300},{cert:"/home/learner/certs/ca/ca.crt",key:"/home/learner/certs/ca/ca.key",subject:"/O=Harbourline Logistics/CN=Harbourline Internal CA",isca:!0,from:-300,days:3650,age:300},{cert:"/home/learner/certs/ca/crane-1.crt",key:"@nas.key",subject:"/O=Harbourline Logistics/CN=crane-1.harbourline.lab",ca:"/home/learner/certs/ca/ca.crt",cakey:"/home/learner/certs/ca/ca.key",san:"DNS:crane-1.harbourline.lab",from:-30,days:365,age:30},{cert:"/home/learner/certs/ca/crane-2.crt",key:"@nas.key",subject:"/O=Harbourline Logistics/CN=crane-2.harbourline.lab",ca:"/home/learner/certs/ca/ca.crt",cakey:"/home/learner/certs/ca/ca.key",san:"DNS:crane-2.harbourline.lab",from:-30,days:365,age:30},{crl:"/home/learner/certs/ca/revoked.crl",ca:"/home/learner/certs/ca/ca.crt",cakey:"/home/learner/certs/ca/ca.key",revoked:[{cert:"/home/learner/certs/ca/crane-2.crt",reason:"keyCompromise",ago:4}],age:1}]}},checks:[{id:"issuer",title:"Open `site/harbourline.crt` in the Certificate Viewer. Which authority issued it? Give the common name",type:"answer_submitted",prompt:"Issued by",accept:["meridian tls ca 3"],see:{t:"What is inside",id:"s-what-is-inside"},near:[{k:"ans",v:"harbourline logistics",html:"That is the owner. Who signed it?"},{k:"ans",v:"meridian trust ltd",html:"That is the organisation. Take the common name, CN."},{k:"ans",v:"www.harbourline.lab",html:"That is the name it was issued <strong>to</strong>."}],hints:["Open the <strong>Certificate Viewer</strong> with the yellow icon. Choose <code>certs/site/harbourline.crt</code>.","Look at the part &quot;Issued by&quot;.","The common name of the issuer is <strong>Meridian TLS CA 3</strong>."],learnHtml:"A <strong>certificate</strong> says: this public key belongs to this name. An authority signs that sentence. So the first question is always: who says so?",answer:{v:"meridian tls ca 3"},titleHtml:"Open <code>site/harbourline.crt</code> in the Certificate Viewer. Which authority issued it? Give the common name"},{id:"names",title:"For which name besides `www.harbourline.lab` and `harbourline.lab` is it valid?",type:"answer_submitted",prompt:"Name",accept:["booking.harbourline.lab","booking"],see:{t:"What is inside",id:"s-what-is-inside"},near:[{k:"ans",v:"www.harbourline.lab",html:"That is one of the two that you know. There is a third one."},{k:"ans",v:"meridian tls ca 3",html:"That is the authority. Look at the names that the certificate is valid for."}],hints:["In the viewer, look at &quot;Names&quot;. Or open the tab Details and find the extension subjectAltName.","In the terminal: <code>openssl x509 -in site/harbourline.crt -noout -ext subjectAltName</code>","The third name is <strong>booking.harbourline.lab</strong>."],learnHtml:"One certificate can be valid for several names. They stand in the field <strong>Subject Alternative Name</strong>. Browsers look only there. If your name is missing, visitors get a big red warning.",answer:{v:"booking.harbourline.lab"},titleHtml:"For which name besides <code>www.harbourline.lab</code> and <code>harbourline.lab</code> is it valid?"},{id:"root",title:"Open `site/fullchain.crt` and look at the hierarchy. What is the name of the root at the top?",type:"answer_submitted",prompt:"Root authority",accept:["meridian global root g2","meridian global root"],see:{t:"The chain",id:"s-the-chain"},near:[{k:"ans",v:"meridian tls ca 3",html:"That is the one in the middle. Look one level higher."}],hints:["Open <code>certs/site/fullchain.crt</code>. The tree has three levels.","The root is at the top, with a lock.","It is <strong>Meridian Global Root G2</strong>."],learnHtml:"Who vouches for the one who vouches? The chain goes upwards until it reaches a <strong>root</strong>, which is on the list of your computer. This file contains the server and the intermediate certificate, so the viewer can draw the whole tree.",answer:{v:"meridian global root g2"},titleHtml:"Open <code>site/fullchain.crt</code> and look at the hierarchy. What is the name of the root at the top?"},{id:"end",title:"In the terminal: on which day does `harbourline.crt` expire?",type:"answer_submitted",prompt:"Day and month, for example 5 Mar",accept:["/^(notAfter=)?Jan +0?7( [\\d:]+)?( 2027)?( GMT)?$/","07 jan","7 jan","jan 7","7 january","january 7","7.1.","2027-01-07","7 jan 2027","jan 7 2027","7 january 2027"],see:{t:"What is inside",id:"s-what-is-inside"},near:[{k:"ans",v:"9 oct",html:"That is the first day. Look at notAfter."},{k:"prog",name:"openssl"}],hints:["<code>openssl x509</code> reads certificates. <code>-noout</code> leaves the PEM text away.","The option is <code>-dates</code>, or only <code>-enddate</code>.","<code>openssl x509 -in site/harbourline.crt -noout -enddate</code> says <strong>7 Jan</strong> 2027."],learnHtml:"Every certificate ends some day. When nobody notices, the website is suddenly &quot;not safe&quot; for all visitors. It has happened to very large companies. The terminal can tell you the date, and a script can ask every night.",answer:{v:"7 jan"},titleHtml:"In the terminal: on which day does <code>harbourline.crt</code> expire?"},{id:"gap",title:"Check it with `openssl verify`, only this one file. It fails. Read why",type:"simulated_state",condition:"said(/openssl verify (?!.*-untrusted).*harbourline\\.crt/, /unable to get local issuer certificate/)",see:{t:"The chain",id:"s-the-chain"},near:[{k:"cmd",re:"verify .*fullchain",fl:"",html:"openssl reads only the first certificate of the file here. Try it with <code>harbourline.crt</code>."}],hints:["The command is <code>openssl verify</code>, with the file.","<code>openssl verify site/harbourline.crt</code>","&quot;unable to get local issuer certificate&quot; means: I do not find the certificate of the one who signed."],learnHtml:"Now let openssl check it. It knows the roots of this computer, but this certificate was not signed by a root. Something in between is missing. Remember the message. You will see it again.",answer:{cmds:["openssl verify site/harbourline.crt"]},titleHtml:"Check it with <code>openssl verify</code>, only this one file. It fails. Read why"},{id:"chain",title:"Give openssl the missing certificate from `site/chain.crt`, so that the check succeeds",type:"simulated_state",condition:"said(/openssl verify .*-untrusted \\S*chain\\.crt.*harbourline\\.crt/, /harbourline\\.crt: OK/)",see:{t:"The chain",id:"s-the-chain"},near:[{k:"cmd",re:"verify -CAfile \\S*chain\\.crt",fl:"",html:"With <code>-CAfile</code>, you tell openssl to trust it as a root, which it is not. Use <code>-untrusted</code>."},{k:"cmd",re:"verify site\\/harbourline\\.crt site\\/chain\\.crt",fl:"",html:"Now openssl checks two separate files. Put <code>-untrusted</code> before <code>site/chain.crt</code>."}],hints:["The option comes before the file that you check.","<code>-untrusted site/chain.crt</code>","<code>openssl verify -untrusted site/chain.crt site/harbourline.crt</code> answers OK."],learnHtml:"Close the gap. A server must send the intermediate certificate along with its own. Here, you hand it to openssl yourself. <code>-untrusted</code> means only: check this one too, do not believe it blindly.",answer:{cmds:["openssl verify -untrusted site/chain.crt site/harbourline.crt"]},titleHtml:"Give openssl the missing certificate from <code>site/chain.crt</code>, so that the check succeeds"},{id:"expired",title:"Three certificates in `old`. Which one is out of date?",type:"answer_submitted",prompt:"File",accept:["wiki.crt","wiki","old/wiki.crt"],see:{t:"Messages",id:"s-messages"},near:[{k:"ans",v:"nas.crt",html:"That one has another problem. Which one is too old?"},{k:"ans",v:"mail.crt",html:"That one is OK."}],hints:["Use the last command, with <code>old/*.crt</code> at the end.","<code>openssl verify -untrusted site/chain.crt old/*.crt</code>. Read the line with &quot;lookup&quot;.","&quot;certificate has expired&quot; belongs to <strong>wiki.crt</strong>."],learnHtml:"A folder full of old certificates, as every company has one. Let openssl check all of them at once. Each one gives another message, and each message means other work.",answer:{v:"wiki.crt"},titleHtml:"Three certificates in <code>old</code>. Which one is out of date?"},{id:"self",title:"And which one did its owner sign himself?",type:"answer_submitted",prompt:"File",accept:["nas.crt","nas","old/nas.crt"],see:{t:"Self-signed",id:"s-self-signed"},near:[{k:"ans",v:"wiki.crt",html:"That one was signed by Meridian, but it is too old."}],hints:["You have already seen the message in the output of the last task.","Subject and issuer are the same in such a certificate: <code>openssl x509 -in old/nas.crt -noout -subject -issuer</code>.","It is <strong>nas.crt</strong>."],learnHtml:"&quot;I am me, and I can prove it, because I say so.&quot; That is a <strong>self-signed</strong> certificate. It encrypts well, but proves nothing. For a storage box in the cellar, it is a start. Better would be a certificate from your own authority.",answer:{v:"nas.crt"},titleHtml:"And which one did its owner sign himself?"},{id:"match",title:"Two private keys in `keys`, and nobody knows which one belongs to `harbourline.crt`. Find out",type:"answer_submitted",prompt:"File",accept:["key-b.pem","key-b","b","keys/key-b.pem"],see:{t:"Which key belongs to it?",id:"s-which-key-belongs-to-it"},near:[{k:"ans",v:"key-a.pem",html:"Compare the lines again. This one has another public key."}],hints:["Take the public key out of the certificate with <code>-pubkey</code>, and out of the private key with <code>-pubout</code>.","<code>openssl x509 -in site/harbourline.crt -noout -pubkey</code>, and <code>openssl pkey -in keys/key-a.pem -pubout</code>. Compare, by eye or with <code>sha256sum</code>.","It fits <strong>key-b.pem</strong>."],learnHtml:"A server does not start when key and certificate do not fit. The error message is confusing, so check it before. Both files contain the public key. If it is the same one, they belong together.",answer:{v:"key-b.pem"},titleHtml:"Two private keys in <code>keys</code>, and nobody knows which one belongs to <code>harbourline.crt</code>. Find out"},{id:"csr",title:"Make a new key `time.key`, and a request `time.csr` for the name `time.harbourline.lab`",detail:"The name must be in the subjectAltName as well.",type:"simulated_state",condition:"key(/home/learner/certs/time.key, ec) && csrLike(/home/learner/certs/time.csr, /DNS:time\\.harbourline\\.lab/) || key(/home/learner/certs/time.key, rsa, 2048) && csrLike(/home/learner/certs/time.csr, /DNS:time\\.harbourline\\.lab/)",see:{t:"Ask for a certificate",id:"s-ask-for-a-certificate"},near:[{k:"if",cond:"exists(/home/learner/certs/time.csr) && !csrLike(/home/learner/certs/time.csr, /DNS:/)",html:"The request has no subjectAltName. Browsers would refuse the certificate. Add <code>-addext &quot;subjectAltName=DNS:time.harbourline.lab&quot;</code>."},{k:"if",cond:"key(/home/learner/certs/time.key, locked)",html:"The key has a password now, so the server could not start alone. Add <code>-nodes</code>."}],hints:["The command is <code>openssl req -new</code>. The lesson has the whole line, under &quot;Ask for a certificate&quot;.","You need <code>-keyout time.key</code>, <code>-out time.csr</code>, <code>-subj</code> with the CN, and <code>-addext</code> with the subjectAltName.","<code>openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 -nodes -keyout time.key -out time.csr -subj &quot;/O=Harbourline Logistics/CN=time.harbourline.lab&quot; -addext &quot;subjectAltName=DNS:time.harbourline.lab&quot;</code>"],learnHtml:"Now the time server. The key is made where it will be used, and it stays there. To the authority you send only a <strong>request</strong>, the CSR: the public key, the name, and a signature that shows that you have the private key.",answer:{cmds:['openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 -nodes -keyout time.key -out time.csr -subj "/O=Harbourline Logistics/CN=time.harbourline.lab" -addext "subjectAltName=DNS:time.harbourline.lab"']},titleHtml:"Make a new key <code>time.key</code>, and a request <code>time.csr</code> for the name <code>time.harbourline.lab</code>",detailHtml:"The name must be in the subjectAltName as well."},{id:"issue",title:"Be the authority: sign the request with `ca/ca.crt` and `ca/ca.key`, for 90 days. Save it as `time.crt`",type:"simulated_state",condition:"certok(/home/learner/certs/time.crt, /home/learner/certs/ca/ca.crt, time.harbourline.lab) && keycert(/home/learner/certs/time.key, /home/learner/certs/time.crt)",see:{t:"An authority of your own",id:"s-an-authority-of-your-own"},near:[{k:"if",cond:"cert(/home/learner/certs/time.crt) && !certLike(/home/learner/certs/time.crt, /DNS:time/)",html:"The names from the request got lost. Add <code>-copy_extensions copy</code>."},{k:"if",cond:"cert(/home/learner/certs/time.crt) && !keycert(/home/learner/certs/time.key, /home/learner/certs/time.crt)",html:"This certificate belongs to another key. Did you make the key again after the request?"}],hints:["<code>openssl x509 -req</code> turns a request into a certificate. It needs the certificate and the key of the CA.","<code>-CA ca/ca.crt -CAkey ca/ca.key -CAcreateserial -days 90</code>, and <code>-copy_extensions copy</code> for the names.","<code>openssl x509 -req -in time.csr -CA ca/ca.crt -CAkey ca/ca.key -CAcreateserial -days 90 -copy_extensions copy -out time.crt</code>"],learnHtml:"Change your chair. You are the authority now. You have checked that the time server belongs to Harbourline. You sign with the key of the CA. Look after this key better than after anything else in the house.",answer:{cmds:["openssl x509 -req -in time.csr -CA ca/ca.crt -CAkey ca/ca.key -CAcreateserial -days 90 -copy_extensions copy -out time.crt"]},titleHtml:"Be the authority: sign the request with <code>ca/ca.crt</code> and <code>ca/ca.key</code>, for 90 days. Save it as <code>time.crt</code>"},{id:"trust",title:"Let this computer trust the Harbourline authority, so that `openssl verify time.crt` works without any option",type:"simulated_state",condition:"trusts(Harbourline Internal CA) && certok(/home/learner/certs/time.crt, system)",see:{t:"An authority of your own",id:"s-an-authority-of-your-own"},near:[{k:"if",cond:"exists(/usr/local/share/ca-certificates/harbourline.crt) && !trusts(Harbourline Internal CA)",html:"The file is in place. Now build the list again: <code>sudo update-ca-certificates</code>."},{k:"cmd",re:"cp \\S*ca\\.key",fl:"",html:"Never the key! Only the certificate, <code>ca/ca.crt</code>."},{k:"cmd",re:"ca-certificates\\/\\S+\\.pem",fl:"",html:"The name must end in <code>.crt</code>, or the tool ignores it."}],hints:["Ubuntu wants the file in <code>/usr/local/share/ca-certificates</code>, with the ending <code>.crt</code>. Then the list is built again.","<code>sudo cp ca/ca.crt /usr/local/share/ca-certificates/harbourline.crt</code>","Then <code>sudo update-ca-certificates</code>. After that, <code>openssl verify time.crt</code> says OK."],learnHtml:"The certificate is right, but no computer knows your CA. <code>openssl verify time.crt</code> fails. Put the CA on the list of this computer. In a company, the administration does this for all machines.",answer:{cmds:["sudo cp ca/ca.crt /usr/local/share/ca-certificates/harbourline.crt","sudo update-ca-certificates","openssl verify time.crt"]},titleHtml:"Let this computer trust the Harbourline authority, so that <code>openssl verify time.crt</code> works without any option"},{id:"crl",title:"The key of one crane was stolen, and its certificate was called back. Read `ca/revoked.crl`. Which certificate is it?",type:"answer_submitted",prompt:"File",accept:["crane-2.crt","crane-2","ca/crane-2.crt"],see:{t:"Called back",id:"s-called-back"},near:[{k:"ans",v:"crane-1.crt",html:"Compare the serial numbers again."}],hints:["Read the list: <code>openssl crl -in ca/revoked.crl -noout -text</code>.","Then the serial numbers of both certificates: <code>openssl x509 -in ca/crane-1.crt -noout -serial</code>, and the same for crane-2.crt.","The number on the list belongs to <strong>crane-2.crt</strong>. The reason: key compromise."],learnHtml:"Somebody stole the private key of a crane. The certificate has not expired, so it still looks good. The CA has put it on a <strong>revocation list</strong>. The list has no names, only serial numbers.",answer:{v:"crane-2.crt"},titleHtml:"The key of one crane was stolen, and its certificate was called back. Read <code>ca/revoked.crl</code>. Which certificate is it?"}],flags:[],quiz:[{id:"q1",prompt:"What does a certificate say?",options:["This website is honest and sells real goods","This public key belongs to this name","This company exists and pays its taxes","This server was tested and has no holes"],correct:1,explanation:"Nothing more. A fraud can have a perfectly valid certificate for the name of his own fraud.",promptHtml:"What does a certificate say?",optionsHtml:["This website is honest and sells real goods","This public key belongs to this name","This company exists and pays its taxes","This server was tested and has no holes"],explHtml:"Nothing more. A fraud can have a perfectly valid certificate for the name of his own fraud."},{id:"q2",prompt:"Why does your computer trust a root certificate?",options:["Its key is longer than all others","It came with the system or the browser","The computer asks for it on the internet","A government has signed it"],correct:1,explanation:"A root signs itself, so its signature proves nothing. The makers of systems and browsers choose which roots are in the list.",promptHtml:"Why does your computer trust a root certificate?",optionsHtml:["Its key is longer than all others","It came with the system or the browser","The computer asks for it on the internet","A government has signed it"],explHtml:"A root signs itself, so its signature proves nothing. The makers of systems and browsers choose which roots are in the list."},{id:"q3",prompt:"What do you send to an authority when you want a certificate?",options:["Your private key, so that they can sign it","A request with your public key, signed by you","The old certificate and its private key","The password of your web server"],correct:1,explanation:"The private key never leaves your server. If an authority wants to have it, something is wrong.",promptHtml:"What do you send to an authority when you want a certificate?",optionsHtml:["Your private key, so that they can sign it","A request with your public key, signed by you","The old certificate and its private key","The password of your web server"],explHtml:"The private key never leaves your server. If an authority wants to have it, something is wrong."},{id:"q4",prompt:"A website works in one browser, but another program says: unable to get local issuer certificate. What is likely?",options:["The other program is too old for TLS","The certificate was issued for another name","The certificate is a fake, and the browser missed it","The server leaves out the intermediate one"],correct:3,explanation:"Some browsers remember or fetch the missing one by themselves. Other programs do not. Repair the server.",promptHtml:"A website works in one browser, but another program says: unable to get local issuer certificate. What is likely?",optionsHtml:["The other program is too old for TLS","The certificate was issued for another name","The certificate is a fake, and the browser missed it","The server leaves out the intermediate one"],explHtml:"Some browsers remember or fetch the missing one by themselves. Other programs do not. Repair the server."},{id:"q5",prompt:"Why do public certificates live shorter and shorter?",options:["A stolen key does harm for a shorter time","Certificates with a long life are too large","The authorities earn more money with it","Long ones make every connection slower"],correct:0,explanation:"Calling back does not work reliably. So the limit falls from 398 days to 47 days by 2029, and renewal must run by itself.",promptHtml:"Why do public certificates live shorter and shorter?",optionsHtml:["A stolen key does harm for a shorter time","Certificates with a long life are too large","The authorities earn more money with it","Long ones make every connection slower"],explHtml:"Calling back does not work reliably. So the limit falls from 398 days to 47 days by 2029, and renewal must run by itself."}],groups:[{title:"Read one",checks:["issuer","names","root","end"]},{title:"Check the chain",checks:["gap","chain","expired","self","match"]},{title:"Be the authority",checks:["csr","issue","trust","crl"]}],walk:`<ol>
<li>Certificate Viewer, site/harbourline.crt: Meridian TLS CA 3</li>
<li>Names: booking.harbourline.lab</li>
<li>site/fullchain.crt: Meridian Global Root G2</li>
<li><code>openssl x509 -in site/harbourline.crt -noout -dates</code>: 7 January</li>
<li><code>openssl verify site/harbourline.crt</code></li>
<li><code>openssl verify -untrusted site/chain.crt site/harbourline.crt</code></li>
<li><code>openssl verify -untrusted site/chain.crt old/*.crt</code>: wiki.crt has expired</li>
<li>nas.crt is self-signed</li>
<li>Compare the public keys: key-b.pem</li>
<li>The <code>openssl req</code> command from this lesson</li>
<li>The <code>openssl x509 -req</code> command from this lesson</li>
<li>Copy ca/ca.crt, then <code>sudo update-ca-certificates</code></li>
<li>Compare the serial numbers: crane-2.crt</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a certificate contains, and what it proves</li>
<li>How a chain of signatures leads to an authority that your computer trusts</li>
<li>How to request, issue and check certificates</li>
<li>How to recognise expired, revoked and self-signed ones</li>
</ul>
<h2 id="s-the-missing-piece">The missing piece</h2>
<p>In the last labs, one question always stayed open: is this public key really the key of Mary, of Gantry, of my bank? You compared fingerprints by hand. Nobody can do that for each website.</p>
<p>A <strong>certificate</strong> solves it. An authority that you already trust writes: &quot;This public key belongs to this name&quot;, and signs it. It works like a passport. You do not know the person, but you trust the office that issued the passport.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Certificate</strong></td>
<td>Public key + name + dates, signed by an authority</td>
</tr>
<tr>
<td><strong>CA</strong></td>
<td>Certificate authority, the one who signs</td>
</tr>
<tr>
<td><strong>X.509</strong></td>
<td>The standard for the format</td>
</tr>
<tr>
<td><strong>PKI</strong></td>
<td>Public key infrastructure, all of this together</td>
</tr>
</tbody></table></div>
<p>A certificate is public. Every server shows it to everybody. The matching private key stays secret on the server.</p>
<h2 id="s-what-is-inside">What is inside</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Look at it, because</th>
</tr>
</thead>
<tbody><tr>
<td>Subject</td>
<td>For whom it is. CN is the common name</td>
</tr>
<tr>
<td><strong>Subject Alternative Name</strong> (SAN)</td>
<td><strong>This list decides</strong> for which names the certificate is valid. Browsers ignore the CN</td>
</tr>
<tr>
<td>Issuer</td>
<td>Who signed it</td>
</tr>
<tr>
<td>Validity</td>
<td>From when, until when</td>
</tr>
<tr>
<td>Public key</td>
<td>The key that is being vouched for</td>
</tr>
<tr>
<td>Basic Constraints</td>
<td><code>CA:TRUE</code> means that it may sign other certificates</td>
</tr>
<tr>
<td>Key Usage</td>
<td>What the key may do</td>
</tr>
<tr>
<td>Serial number</td>
<td>Its number at the CA, used to call it back</td>
</tr>
</tbody></table></div>
<pre><code>openssl x509 -in site.crt -noout -text
openssl x509 -in site.crt -noout -subject -issuer -dates
openssl x509 -in site.crt -noout -ext subjectAltName
openssl x509 -in site.crt -noout -checkend 604800
</code></pre>
<p>The last line asks whether it still runs in 7 days (604,800 seconds). Many websites go down because nobody asked in time.</p>
<p>The certificate says nothing about honesty. A fraud can get a perfectly valid certificate for <code>harbour1ine.example</code>.</p>
<h2 id="s-the-chain">The chain</h2>
<p>The most important keys of a CA lie in a safe and are hardly ever used. They sign only a few <strong>intermediate</strong> certificates, and those sign the certificates of servers.</p>
<pre><code>Meridian Global Root G2          root, in the list of your computer
 └─ Meridian TLS CA 3            intermediate, signed by the root
     └─ www.harbourline.lab      server, signed by the intermediate
</code></pre>
<p>Your computer has a list of roots. A real one has about 150, this lab computer has three invented ones. On Ubuntu, it is the file <code>/etc/ssl/certs/ca-certificates.crt</code>. A certificate is trusted if every signature on the way up is right, and the last one is on this list.</p>
<p>The server must send its own certificate <strong>and</strong> the intermediate one. If the second one is missing, the chain has a gap: <code>unable to get local issuer certificate</code>. This is one of the most common mistakes. The file with both is often called <code>fullchain</code>.</p>
<pre><code>openssl verify site.crt                          # only with the roots
openssl verify -untrusted chain.crt site.crt     # with the intermediate one
openssl verify -CAfile ca.crt site.crt           # with an own authority
</code></pre>
<p><code>-untrusted</code> sounds bad, but it only means: use this one on the way up, but do not believe it blindly.</p>
<p>The <strong>Certificate Viewer</strong> shows the chain as a tree, as browsers do. The root is at the top.</p>
<h2 id="s-messages">Messages</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>openssl says</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>OK</code></td>
<td>The chain is complete, the dates are right</td>
</tr>
<tr>
<td><code>unable to get local issuer certificate</code></td>
<td>A certificate on the way up is missing</td>
</tr>
<tr>
<td><code>self-signed certificate</code></td>
<td>It signed itself, and it is not on your list</td>
</tr>
<tr>
<td><code>certificate has expired</code></td>
<td>Too old. Also check the clock of your computer</td>
</tr>
</tbody></table></div>
<p><code>openssl verify</code> does not check the name of the server. Browsers do. With <code>-verify_hostname</code>, openssl does it too.</p>
<h2 id="s-self-signed">Self-signed</h2>
<p>A <strong>self-signed</strong> certificate is signed with its own key. Every root is self-signed. For a server, it means: &quot;I am the server, says the server.&quot; The encryption works, but you do not know who is on the other side. Do not teach people to click such warnings away.</p>
<h2 id="s-ask-for-a-certificate">Ask for a certificate</h2>
<ol>
<li>Make a key pair on the server.</li>
<li>Make a <strong>CSR</strong>, a certificate signing request. It contains the public key and the names, and is signed with your private key.</li>
<li>The CA checks that the name is yours, for example by asking for a certain file on your website.</li>
<li>The CA sends the certificate.</li>
</ol>
<pre><code>openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 -nodes \\
  -keyout time.key -out time.csr \\
  -subj &quot;/O=Harbourline Logistics/CN=time.harbourline.lab&quot; \\
  -addext &quot;subjectAltName=DNS:time.harbourline.lab&quot;
</code></pre>
<p><code>-nodes</code> means &quot;no DES&quot;: the key file gets no password, because a server has to start alone. Protect it with file permissions. The private key never leaves your server.</p>
<p>For websites on the internet, all of this runs by itself today. The protocol is called <strong>ACME</strong>. And it has to: since March 2026, a public certificate may live for 200 days at most. In 2029, it will be 47 days.</p>
<h2 id="s-an-authority-of-your-own">An authority of your own</h2>
<p>For machines inside a company, you can be your own CA. It is only a key and a certificate with <code>CA:TRUE</code>.</p>
<pre><code>openssl x509 -req -in time.csr -CA ca/ca.crt -CAkey ca/ca.key -CAcreateserial \\
  -days 90 -copy_extensions copy -out time.crt
</code></pre>
<p><code>-copy_extensions copy</code> takes the names from the request. Without it, the SAN is lost, and browsers refuse the certificate.</p>
<p>Then every computer must learn to trust your CA:</p>
<pre><code>sudo cp ca/ca.crt /usr/local/share/ca-certificates/harbourline.crt
sudo update-ca-certificates
</code></pre>
<p>Think twice before you do that. Whoever has the key of this CA can make a valid certificate for <strong>every</strong> website in the world, as far as this computer is concerned.</p>
<h2 id="s-called-back">Called back</h2>
<p>What if a private key is stolen? The certificate is still valid for months. The CA can <strong>revoke</strong> it, and publishes its serial number in a <strong>CRL</strong>, a certificate revocation list.</p>
<pre><code>openssl crl -in revoked.crl -noout -text
openssl x509 -in crane.crt -noout -serial
</code></pre>
<p>Many programs do not look at these lists. That is the main reason for certificates with a short life.</p>
<h2 id="s-which-key-belongs-to-it">Which key belongs to it?</h2>
<p>A certificate and a private key belong together if they contain the same public key. Compare it:</p>
<pre><code>openssl x509 -in site.crt -noout -pubkey | sha256sum
openssl pkey -in key.pem -pubout | sha256sum
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc5280" target="_blank" rel="noopener noreferrer">RFC 5280, X.509 certificates and CRLs</a></li>
<li><a href="https://cabforum.org/working-groups/server/baseline-requirements/" target="_blank" rel="noopener noreferrer">The baseline requirements for public authorities</a></li>
<li><a href="https://letsencrypt.org/certificates/" target="_blank" rel="noopener noreferrer">Let&#39;s Encrypt: chains of trust</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"tulips",title:"The authority that died in a month",story:"In 2011, somebody broke into a Dutch authority and made more than 500 false certificates, one of them for all of Google. With it, about 300,000 people in Iran were spied on. The browsers threw the authority off their lists. It was bankrupt within weeks.",clue:"In August 2011, a Dutch authority called DigiNotar made the news. Search for it in the list of this computer. You will not find it.",when:"tried(/diginotar/i)",link:["DigiNotar","https://en.wikipedia.org/wiki/DigiNotar"],clueHtml:"In August 2011, a Dutch authority called DigiNotar made the news. Search for it in the list of this computer. You will not find it."},{id:"consoles",title:"200 game consoles and one authority",story:"In 2008, researchers made a false authority that every browser trusted. They used a collision in MD5, calculated on 200 game consoles in a lab in Switzerland. They set its date to 2004, so that nobody could misuse it. MD5 left the world of certificates soon after.",clue:"Sign the request of the time server once with the oldest hash that you know. Use `-md5`.",when:"tried(/openssl (x509|req) .*-md5/)",link:["MD5 considered harmful today","https://www.win.tue.nl/hashclash/rogue-ca/"],clueHtml:"Sign the request of the time server once with the oldest hash that you know. Use <code>-md5</code>."},{id:"superfish",title:"The same key in every laptop",story:"In 2014, a big maker sold laptops with a program that put adverts into web pages. To do so, it had its own root authority on board, with the same private key in every machine. A researcher found the password of the key in a few hours. It was: komodia.",clue:"How many authorities does this computer trust? Count the certificates in its list.",when:"typed(/grep .*(-c|wc).*BEGIN.*ca-certificates\\.crt|grep .*BEGIN.*ca-certificates\\.crt.*wc|grep -c .*ca-certificates\\.crt/)",link:["Superfish","https://en.wikipedia.org/wiki/Superfish"],clueHtml:"How many authorities does this computer trust? Count the certificates in its list."}]},{schema_version:1,id:"14-tls",title:"TLS: what the padlock means",summary:"Watch a secure connection being made message by message, find out what a listener still sees, and repair a web server that makes three mistakes.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["tls","https","handshake","nginx","hsts","s_client"],objectives:["Explain the steps of a TLS 1.3 handshake","Test a server with openssl and curl","Tell the common certificate errors apart","Configure TLS safely in nginx"],standards:{mitre_attack:["T1557","T1040"],cwe:["CWE-319","CWE-295","CWE-326","CWE-757"],nist:["SP 800-52"],owasp:["A02:2021","A05:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],world:{admin:!0},start:"/home/learner/tls",apps:["terminal","tlsview","certview","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From Paige",body:"Some customers cannot open our booking page. Others say it works fine. And the auditor asks why we still speak TLS 1.0. Help?",icon:"tlsview"},crypto:{nginx:!0,make:[{key:"@int.key",type:"ec",curve:"P-256",name:"meridian-int"},{cert:"/home/learner/tls/chain.crt",key:"@int.key",subject:"/C=IE/O=Meridian Trust Ltd/CN=Meridian TLS CA 3",ca:"@meridian",cakey:"@meridian.key",isca:!0,pathlen:0,from:-700,days:3e3,age:40},{key:"/etc/ssl/private/booking.key",type:"ec",curve:"P-256",name:"booking-site",owner:"root",age:30},{cert:"/etc/ssl/certs/booking.crt",key:"/etc/ssl/private/booking.key",subject:"/O=Harbourline Logistics/CN=booking.harbourline.lab",ca:"/home/learner/tls/chain.crt",cakey:"@int.key",san:"DNS:booking.harbourline.lab",from:-30,days:90,age:30},{key:"@tw.key",type:"ec",curve:"P-256",name:"tw"},{cert:"@tw.crt",key:"@tw.key",subject:"/O=Tidewater Tools/CN=portal.tidewater.example",ca:"/home/learner/tls/chain.crt",cakey:"@int.key",san:"DNS:portal.tidewater.example,DNS:tidewater.example",from:-12,days:90,with:["/home/learner/tls/chain.crt"]},{tls:"portal.tidewater.example",ip:"203.0.113.20",cert:"@tw.crt",key:"@tw.key",pages:{"/":`<h1>Tidewater Tools</h1>
<p>Welcome back, Lily.</p>
`}},{key:"@ng.key",type:"rsa",name:"r5"},{cert:"@ng.crt",key:"@ng.key",subject:"/O=Northgate/CN=old.northgate.example",ca:"/home/learner/tls/chain.crt",cakey:"@int.key",san:"DNS:old.northgate.example",from:-60,days:90,with:["/home/learner/tls/chain.crt"]},{tls:"old.northgate.example",ip:"203.0.113.44",cert:"@ng.crt",key:"@ng.key",versions:["TLSv1.2"],pages:{"/":`<h1>Northgate</h1>
`}},{cert:"@gh.crt",key:"@tw.key",subject:"/O=Grey Heron/CN=shop.greyheron.example",ca:"/home/learner/tls/chain.crt",cakey:"@int.key",san:"DNS:shop.greyheron.example",from:-120,days:90,with:["/home/learner/tls/chain.crt"]},{tls:"shop.greyheron.example",ip:"198.51.100.31",cert:"@gh.crt",key:"@tw.key",pages:{"/":`<h1>Grey Heron shop</h1>
`}},{cert:"@pl.crt",key:"@ng.key",subject:"/O=Pilots/CN=www.pilots.example",ca:"/home/learner/tls/chain.crt",cakey:"@int.key",san:"DNS:www.pilots.example",from:-10,days:90,with:["/home/learner/tls/chain.crt"]},{tls:"mail.pilots.example",ip:"198.51.100.77",cert:"@pl.crt",key:"@ng.key",pages:{"/":`<h1>Pilots mail</h1>
`}},{cert:"@ti.crt",key:"@tw.key",subject:"/CN=tide-info.example",san:"DNS:tide-info.example",from:-10,days:900},{tls:"tide-info.example",ip:"192.0.2.14",cert:"@ti.crt",key:"@tw.key",pages:{"/":`<h1>High tide at 14:20</h1>
`}},{link:"/etc/nginx/sites-enabled/booking",to:"/etc/nginx/sites-available/booking"}]},files:[{path:"/srv/www/booking/index.html",owner:"root",content:`<h1>Harbourline booking</h1>
<p>Reserve a berth</p>
`,age:30},{path:"/etc/nginx/sites-available/booking",owner:"root",content:`server {
    listen 80;
    server_name booking.harbourline.lab;
    root /srv/www/booking;
}

server {
    listen 443 ssl;
    server_name booking.harbourline.lab;
    root /srv/www/booking;

    ssl_certificate     /etc/ssl/certs/booking.crt;
    ssl_certificate_key /etc/ssl/private/booking.key;
    ssl_protocols       TLSv1 TLSv1.1 TLSv1.2 TLSv1.3;
}
`,age:30}]},checks:[{id:"sclient",title:"Connect to `portal.tidewater.example` on port 443 with `openssl s_client`. Which cipher do both sides use?",type:"answer_submitted",prompt:"Cipher",accept:["tls_aes_256_gcm_sha384"],see:{t:"Test a server",id:"s-test-a-server"},near:[{k:"ans",v:"tlsv1.3",html:"That is the version. The cipher stands behind it."},{k:"cmd",re:"s_client -connect \\S+example(?!:)",fl:"",html:"Add the port: <code>:443</code>."},{k:"prog",name:"openssl"}],hints:["It needs the name and the port: <code>-connect name:443</code>.","<code>openssl s_client -connect portal.tidewater.example:443 &lt;/dev/null</code>. Look for the line that begins with &quot;New&quot;.","The cipher is <strong>TLS_AES_256_GCM_SHA384</strong>."],learnHtml:"<code>openssl s_client</code> talks TLS and tells you everything about it. It is the first tool that you take when a secure connection makes trouble. The output is long. You need only a few lines of it.",answer:{v:"tls_aes_256_gcm_sha384"},titleHtml:"Connect to <code>portal.tidewater.example</code> on port 443 with <code>openssl s_client</code>. Which cipher do both sides use?"},{id:"old",title:"Which version of TLS does `old.northgate.example` use?",type:"answer_submitted",prompt:"Version",accept:["tlsv1.2","tls 1.2","1.2","tls1.2"],see:{t:"Versions",id:"s-versions"},near:[{k:"ans",v:"tlsv1.3",html:"That was the server of Tidewater. Ask <code>old.northgate.example</code>."},{k:"ans",v:"ecdhe-rsa-aes256-gcm-sha384",html:"That is the cipher. The version stands before it."}],hints:["The same command with the other name.","<code>openssl s_client -connect old.northgate.example:443 &lt;/dev/null 2&gt;/dev/null | grep New</code>","It is <strong>TLSv1.2</strong>. That is still fine, if the cipher is a good one."],learnHtml:"A partner of Harbourline has an older server. The two sides always choose the newest version that both know. If the server is old, it cannot be 1.3.",answer:{v:"tlsv1.2"},titleHtml:"Which version of TLS does <code>old.northgate.example</code> use?"},{id:"first",title:"Handshake Viewer: connect to `portal.tidewater.example`. Which message is the first one that is encrypted?",type:"answer_submitted",prompt:"Message",accept:["encryptedextensions","encrypted extensions"],see:{t:"The handshake",id:"s-the-handshake"},near:[{k:"ans",v:"certificate",html:"That is encrypted too, but it is not the first one."},{k:"ans",v:"serverhello",html:"This one is still readable. It brings the last thing that is missing for the key."}],hints:["Open the Handshake Viewer, write <code>portal.tidewater.example</code>, and press Connect.","ClientHello and ServerHello are readable. Which one comes next?","<strong>EncryptedExtensions</strong>, sent by the server. Both sides have a key as soon as the two hello messages have been exchanged."],learnHtml:"Now slowly, message by message. The <strong>Handshake Viewer</strong> makes a real connection and stops the film. A small lock marks the messages that are encrypted.",answer:{v:"encryptedextensions"},titleHtml:"Handshake Viewer: connect to <code>portal.tidewater.example</code>. Which message is the first one that is encrypted?"},{id:"proof",title:"Find the message with which the server proves that it has the private key, and open it",type:"simulated_state",condition:"tls.msg:CertificateVerify",see:{t:"The handshake",id:"s-the-handshake"},near:[{k:"if",cond:"tls.msg == Certificate",html:"That is the certificate itself, which anybody can copy. The proof is one message later."}],hints:["Look at the messages from the server, after its certificate.","The name says what it does: it verifies the certificate.","Click <strong>CertificateVerify</strong>, and read &quot;Signature over&quot;."],learnHtml:"Certificates are public. Anybody could copy the one of Tidewater and show it to you. So the server must sign this very conversation with its private key. Whoever has only the copy fails here.",answer:{steps:["Click <strong>CertificateVerify</strong>, and read &quot;Signature over&quot;."]},titleHtml:"Find the message with which the server proves that it has the private key, and open it"},{id:"sni",title:"Switch to **A listener** and open the ClientHello. Which field still tells the listener where you are going?",type:"answer_submitted",prompt:"Field",accept:["server name","sni","server name (sni)","server name indication"],see:{t:"What a listener still sees",id:"s-what-a-listener-still-sees"},near:[{k:"ans",v:"random",html:"That is only a random number. Which field names the website?"}],hints:["Press <strong>A listener</strong> at the top, and click ClientHello.","Go through the fields. One of them contains the address of the website.","It is the <strong>server name</strong>, also called SNI."],learnHtml:"Change sides. You sit in a café and record the traffic of the Wi-Fi. The first message must be readable, because there is no key yet. It says more than most people think.",answer:{v:"server name"},titleHtml:"Switch to <strong>A listener</strong> and open the ClientHello. Which field still tells the listener where you are going?"},{id:"hidden",title:"Still as the listener, open the record with the request, the cookie and the page. Can you read it?",type:"simulated_state",condition:"tls.evemsg:Application data",see:{t:"What a listener still sees",id:"s-what-a-listener-still-sees"},near:[{k:"if",cond:"tls.msg:Application data && !tls.evemsg:Application data",html:"That was your own view. Switch to <strong>A listener</strong> first, and click it again."}],hints:["Stay with &quot;A listener&quot;, and click one of the last records.","They are called &quot;Application data&quot;, like all encrypted ones. Look at the bytes.","The very last two are the request and the page. The listener sees their length, and noise."],learnHtml:"What about the interesting part? The request of the client has a cookie in it. With this cookie, somebody could take over the session. See what the listener gets.",answer:{steps:["The very last two are the request and the page.","The listener sees their length, and noise."]},titleHtml:"Still as the listener, open the record with the request, the cookie and the page. Can you read it?"},{id:"errors",title:"Try `shop.greyheron.example`, `mail.pilots.example` and `tide-info.example` with `curl`. Which one has an expired certificate?",type:"answer_submitted",prompt:"Server",accept:["shop.greyheron.example","greyheron","grey heron"],see:{t:"Errors",id:"s-errors"},near:[{k:"ans",v:"mail.pilots.example",html:"Read its message again. This one has another problem."},{k:"ans",v:"tide-info.example",html:"This one signed itself. Which one is too old?"},{k:"cmd",re:"curl .*-k ",fl:"",html:"With <code>-k</code>, curl does not check anything, so you do not see the problem."}],hints:["<code>curl https://shop.greyheron.example</code>, and then the other two.","Look for &quot;certificate has expired&quot;.","It is <strong>shop.greyheron.example</strong>. Nobody renewed it in time."],learnHtml:"Three customers of Harbourline have problems with their servers. <code>curl</code> checks the certificate, and refuses to go on when something is wrong. Its message says exactly what it is. Do not reach for <code>-k</code>. Read.",answer:{v:"shop.greyheron.example"},titleHtml:"Try <code>shop.greyheron.example</code>, <code>mail.pilots.example</code> and <code>tide-info.example</code> with <code>curl</code>. Which one has an expired certificate?"},{id:"name",title:"And at which one does the certificate belong to another name?",type:"answer_submitted",prompt:"Server",accept:["mail.pilots.example","pilots"],see:{t:"Errors",id:"s-errors"},near:[{k:"ans",v:"www.pilots.example",html:"That is the name in the certificate. Which server shows it?"}],hints:["The message talks about an &quot;alternative certificate subject name&quot;.","Look at the certificate in the Certificate Viewer, to see which name it is for.",'It is <strong>mail.pilots.example</strong>. The certificate is for <a href="http://www.pilots.example" target="_blank" rel="noopener noreferrer">www.pilots.example</a>.'],learnHtml:"Another certificate is in date and signed by a real authority. But it was issued for a different address. This happens after a move to a new server. It could also be an attacker who has only a certificate for a name of his own.",answer:{v:"mail.pilots.example"},titleHtml:"And at which one does the certificate belong to another name?"},{id:"chain",title:"Now our own page, `booking.harbourline.lab`. Repair the chain, so that `curl` accepts it",detail:"The missing certificate is `~/tls/chain.crt`. The settings are in `/etc/nginx/sites-available/booking`.",type:"simulated_state",condition:"tls(booking.harbourline.lab, ok)",see:{t:"A good web server",id:"s-a-good-web-server"},near:[{k:"if",cond:"chainlen(/etc/ssl/certs/booking-fullchain.crt, 2) && !has(/etc/nginx/sites-available/booking, /fullchain/)",html:"The file with both is ready. Now write its name behind <code>ssl_certificate</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/booking, /fullchain/) && chainlen(/etc/ssl/certs/booking-fullchain.crt, 2)",html:"Good. nginx reads the new settings only after <code>sudo systemctl reload nginx</code>."},{k:"cmd",re:"^cat .*> *\\/etc\\/ssl",fl:"",html:"The arrow is done by your own shell, without root rights. Use <code>| sudo tee</code> and the file name."},{k:"cmd",re:"^cat \\S*chain\\.crt \\S*booking\\.crt",fl:"",html:"The order matters. The server&#39;s own certificate comes first."}],hints:["<code>cat</code> can join the two: first <code>/etc/ssl/certs/booking.crt</code>, then <code>~/tls/chain.crt</code>. Write the result with <code>| sudo tee /etc/ssl/certs/booking-fullchain.crt</code>.","Then <code>sudo nano /etc/nginx/sites-available/booking</code>, and set <code>ssl_certificate</code> to the new file. The key stays as it is.","Test and load: <code>sudo nginx -t</code>, <code>sudo systemctl reload nginx</code>. After that, <code>curl https://booking.harbourline.lab</code> shows the page."],learnHtml:"Now you know why it works for some customers only. The server sends its own certificate, but not the intermediate one. Some browsers fill the gap by themselves, others fail. Put both into one file and tell nginx.",answer:{cmds:["cat /etc/ssl/certs/booking.crt ~/tls/chain.crt | sudo tee /etc/ssl/certs/booking-fullchain.crt","sudo sed -i 's|certs/booking.crt|certs/booking-fullchain.crt|' /etc/nginx/sites-available/booking","sudo nginx -t","sudo systemctl reload nginx","curl https://booking.harbourline.lab"]},titleHtml:"Now our own page, <code>booking.harbourline.lab</code>. Repair the chain, so that <code>curl</code> accepts it",detailHtml:"The missing certificate is <code>~/tls/chain.crt</code>. The settings are in <code>/etc/nginx/sites-available/booking</code>."},{id:"proto",title:"Switch TLS 1.0 and 1.1 off. Versions 1.2 and 1.3 must go on working",type:"simulated_state",condition:"!tlsweak(booking.harbourline.lab) && tls(booking.harbourline.lab, TLSv1.2) && tls(booking.harbourline.lab, TLSv1.3)",see:{t:"Versions",id:"s-versions"},near:[{k:"if",cond:"has(/etc/nginx/sites-available/booking, /ssl_protocols +TLSv1\\.2 TLSv1\\.3;/) && tlsweak(booking.harbourline.lab)",html:"The file is right. Now load it: <code>sudo systemctl reload nginx</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/booking, /ssl_protocols +TLSv1\\.3;/)",html:"Version 1.3 alone would lock out older devices. Keep TLSv1.2 too."}],hints:["The line <code>ssl_protocols</code> in the same file lists the versions.","Only TLSv1.2 and TLSv1.3 should stay. End the line with a semicolon.","<code>ssl_protocols TLSv1.2 TLSv1.3;</code>, then <code>sudo nginx -t</code> and <code>sudo systemctl reload nginx</code>."],learnHtml:"The auditor is right. TLS 1.0 is from 1999, and it was retired in 2021. As long as the server offers it, an attacker can try to talk both sides down to it. Hardly any customer needs it today.",answer:{cmds:["sudo sed -i 's/TLSv1 TLSv1.1 TLSv1.2/TLSv1.2/' /etc/nginx/sites-available/booking","sudo nginx -t","sudo systemctl reload nginx"]},titleHtml:"Switch TLS 1.0 and 1.1 off. Versions 1.2 and 1.3 must go on working"},{id:"redir",title:"Whoever comes to `http://booking.harbourline.lab` must be sent to https, with a 301",type:"simulated_state",condition:"redirects(booking.harbourline.lab)",see:{t:"A good web server",id:"s-a-good-web-server"},near:[{k:"if",cond:"has(/etc/nginx/sites-available/booking, /listen 80;[^}]*return 301 https/) && !redirects(booking.harbourline.lab)",html:"Good. Load it: <code>sudo systemctl reload nginx</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/booking, /return 30[27]/)",html:"That is a temporary move. For good, it is 301."}],hints:["The first <code>server</code> block, with <code>listen 80</code>, needs only one more line. The line with <code>root</code> is not needed there.","<code>return 301 https://$host$request_uri;</code> keeps the rest of the address.","Write it into the first block, test, reload. Then <code>curl -I http://booking.harbourline.lab</code> shows the line Location."],learnHtml:"Old links and lazy typing still lead to http. There, everything is readable. A <strong>301</strong> says: moved for good, come over to https. The browser follows by itself.",answer:{cmds:["sudo sed -i '4s|.*|    return 301 https://$host$request_uri;|' /etc/nginx/sites-available/booking","sudo nginx -t","sudo systemctl reload nginx","curl -I http://booking.harbourline.lab"]},titleHtml:"Whoever comes to <code>http://booking.harbourline.lab</code> must be sent to https, with a 301"},{id:"hsts",title:"Tell browsers to use only https for the next year (HSTS), and show the header with `curl`",type:"simulated_state",condition:"hsts(booking.harbourline.lab) && said(/curl .*https:\\/\\/booking\\.harbourline\\.lab/, /strict-transport-security: *max-age=\\d{7,}/i)",see:{t:"A good web server",id:"s-a-good-web-server"},near:[{k:"if",cond:"hsts(booking.harbourline.lab)",html:"The server sends it. Now look at the header yourself: <code>curl -I https://booking.harbourline.lab</code>."},{k:"if",cond:"has(/etc/nginx/sites-available/booking, /max-age=\\d{1,7}\\b/)",html:"That is less than a year. A year has 31536000 seconds."},{k:"if",cond:"has(/etc/nginx/sites-available/booking, /Strict-Transport-Security/)",html:"It is in the file. Test it and load it: <code>sudo nginx -t</code>, <code>sudo systemctl reload nginx</code>."}],hints:["It is a header of the answer. nginx adds it with <code>add_header</code>, in the block with <code>listen 443</code>.","<code>add_header Strict-Transport-Security &quot;max-age=31536000&quot;;</code>","Test, reload, and look: <code>curl -I https://booking.harbourline.lab</code>."],learnHtml:"One gap is left: the very first request with http. An attacker in the Wi-Fi can answer it, and the visitor never comes to https. With <strong>HSTS</strong>, the browser remembers for a year that this site speaks only https.",answer:{cmds:[`sudo sed -i 's|^    ssl_protocols.*|&\\n    add_header Strict-Transport-Security "max-age=31536000";|' /etc/nginx/sites-available/booking`,"sudo nginx -t","sudo systemctl reload nginx","curl -I https://booking.harbourline.lab"]},titleHtml:"Tell browsers to use only https for the next year (HSTS), and show the header with <code>curl</code>"},{id:"watch",title:"Ask the running server: when does its certificate end? This line belongs in every monitoring",type:"answer_submitted",prompt:"Day and month",accept:["/^(notAfter=)?Jan +17( [\\d:]+)?( 2027)?( GMT)?$/","17 jan","jan 17","17 january","january 17","17 jan 2027","jan 17 2027","17 january 2027","2027-01-17"],see:{t:"Test a server",id:"s-test-a-server"},near:[{k:"ans",v:"19 oct",html:"That is the first day. Look at notAfter."},{k:"cmd",re:"^openssl x509 -in \\/etc",fl:"",html:"That is the file on the disk. Ask the running server, with <code>openssl s_client</code>."}],hints:["<code>openssl s_client</code> fetches the certificate, <code>openssl x509 -noout -enddate</code> reads the date.","<code>openssl s_client -connect booking.harbourline.lab:443 &lt;/dev/null 2&gt;/dev/null | openssl x509 -noout -enddate</code>","It ends on <strong>17 Jan</strong> 2027. Put a reminder two weeks earlier, or better, let it renew itself."],learnHtml:"Finally, make sure that this never surprises anybody again. The file on the disk is not enough: ask the running server, because that is what the customers get. Two commands that you know, with a pipe between them.",answer:{v:"17 jan"},titleHtml:"Ask the running server: when does its certificate end? This line belongs in every monitoring"}],flags:[],quiz:[{id:"q1",prompt:"What does the padlock in the browser tell you?",options:["The connection to this name is private","The website was checked for viruses today","Your password for this website is strong","The owner of the website is honest and was checked"],correct:0,explanation:"Fraud sites have padlocks too. So read the name in the address bar.",promptHtml:"What does the padlock in the browser tell you?",optionsHtml:["The connection to this name is private","The website was checked for viruses today","Your password for this website is strong","The owner of the website is honest and was checked"],explHtml:"Fraud sites have padlocks too. So read the name in the address bar."},{id:"q2",prompt:"What can somebody in the same Wi-Fi still see when you open an https page?",options:["Your password, if it is a short one","Nothing at all, not even that you are using the internet","The whole page, but not your cookies","The name of the server, and how much data flows"],correct:3,explanation:"The name stands in the first message, before there is a key. A new extension, Encrypted Client Hello, hides it, but it is not everywhere yet.",promptHtml:"What can somebody in the same Wi-Fi still see when you open an https page?",optionsHtml:["Your password, if it is a short one","Nothing at all, not even that you are using the internet","The whole page, but not your cookies","The name of the server, and how much data flows"],explHtml:"The name stands in the first message, before there is a key. A new extension, Encrypted Client Hello, hides it, but it is not everywhere yet."},{id:"q3",prompt:"Where does TLS 1.3 use the private key of the server?",options:["To encrypt every page that it sends","To encrypt the session key for the client","To sign the conversation, as a proof","Nowhere, it is needed only for TLS 1.2"],correct:2,explanation:"The keys for the data come from a fresh key exchange. That gives forward secrecy.",promptHtml:"Where does TLS 1.3 use the private key of the server?",optionsHtml:["To encrypt every page that it sends","To encrypt the session key for the client","To sign the conversation, as a proof","Nowhere, it is needed only for TLS 1.2"],explHtml:"The keys for the data come from a fresh key exchange. That gives forward secrecy."},{id:"q4",prompt:"What is `curl -k` good for?",options:["For faster downloads from slow servers","Only for a quick test, never in a script","It repairs a certificate that has expired","It uses a stronger cipher than normal"],correct:1,explanation:"Repair the certificate, or give the right authority with `--cacert`.",promptHtml:"What is <code>curl -k</code> good for?",optionsHtml:["For faster downloads from slow servers","Only for a quick test, never in a script","It repairs a certificate that has expired","It uses a stronger cipher than normal"],explHtml:"Repair the certificate, or give the right authority with <code>--cacert</code>."},{id:"q5",prompt:"What does HSTS prevent?",options:["A visit over plain http, where others can listen","Certificates that nobody renews in time","Slow pages when many people visit them","Cookies that follow you to other websites"],correct:0,explanation:"After the first visit, the browser changes every http address of this site to https by itself, and does not let the user click a warning away.",promptHtml:"What does HSTS prevent?",optionsHtml:["A visit over plain http, where others can listen","Certificates that nobody renews in time","Slow pages when many people visit them","Cookies that follow you to other websites"],explHtml:"After the first visit, the browser changes every http address of this site to https by itself, and does not let the user click a warning away."}],groups:[{title:"Look at other servers",checks:["sclient","old"]},{title:"Inside the handshake",checks:["first","proof","sni","hidden"]},{title:"Three broken ones",checks:["errors","name"]},{title:"Repair our own",checks:["chain","proto","redir","hsts","watch"]}],walk:`<ol>
<li><code>openssl s_client -connect portal.tidewater.example:443 &lt;/dev/null</code>: TLS_AES_256_GCM_SHA384</li>
<li>The same with old.northgate.example: TLSv1.2</li>
<li>Handshake Viewer: EncryptedExtensions</li>
<li>Click CertificateVerify</li>
<li>A listener, ClientHello: Server name (SNI)</li>
<li>The last records: unreadable</li>
<li><code>curl https://shop.greyheron.example</code>: expired</li>
<li><code>curl https://mail.pilots.example</code>: another name</li>
<li><code>cat /etc/ssl/certs/booking.crt ~/tls/chain.crt | sudo tee /etc/ssl/certs/booking-fullchain.crt</code>, change <code>ssl_certificate</code>, test and reload</li>
<li><code>ssl_protocols TLSv1.2 TLSv1.3;</code></li>
<li>In the first block: <code>return 301 https://$host$request_uri;</code></li>
<li><code>add_header Strict-Transport-Security &quot;max-age=31536000&quot;;</code>, reload, <code>curl -I https://booking.harbourline.lab</code></li>
<li>s_client and x509 together: 17 January</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How everything from the last labs works together in one connection</li>
<li>What a listener can still see</li>
<li>How to test a server, and what the usual errors mean</li>
<li>How to set up a web server that gets good marks</li>
</ul>
<h2 id="s-all-the-pieces-together">All the pieces together</h2>
<p><strong>TLS</strong>, Transport Layer Security, protects a connection between two programs. HTTPS is HTTP inside TLS. Email, databases and many other services use it too. Its older name is SSL, and some tools still say so.</p>
<p>You already know all the parts:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Job</th>
<th>Lab</th>
</tr>
</thead>
<tbody><tr>
<td>Key exchange (X25519)</td>
<td>A new shared secret for each connection</td>
<td>10</td>
</tr>
<tr>
<td>Certificate</td>
<td>Who is the server?</td>
<td>13</td>
</tr>
<tr>
<td>Signature</td>
<td>Does it really have the private key?</td>
<td>12</td>
</tr>
<tr>
<td>HKDF</td>
<td>Makes keys from the secret</td>
<td>10</td>
</tr>
<tr>
<td>AES-GCM or ChaCha20-Poly1305</td>
<td>Encrypts the data and notices changes</td>
<td>8</td>
</tr>
</tbody></table></div>
<h2 id="s-the-handshake">The handshake</h2>
<p>Before the first data is sent, both sides agree on everything. In TLS 1.3, this takes only one round trip.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Message</th>
<th>From</th>
<th>Contains</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>ClientHello</td>
<td>Client</td>
<td>Versions, ciphers, the name of the server, its half of the key exchange</td>
</tr>
<tr>
<td>2</td>
<td>ServerHello</td>
<td>Server</td>
<td>The chosen version and cipher, its half of the key exchange</td>
</tr>
<tr>
<td>3</td>
<td>EncryptedExtensions</td>
<td>Server</td>
<td>Small details. <strong>From here on, everything is encrypted</strong></td>
</tr>
<tr>
<td>4</td>
<td>Certificate</td>
<td>Server</td>
<td>Its certificate and the intermediate one</td>
</tr>
<tr>
<td>5</td>
<td>CertificateVerify</td>
<td>Server</td>
<td>A signature over the conversation, made with the private key</td>
</tr>
<tr>
<td>6</td>
<td>Finished</td>
<td>both</td>
<td>A check value over all messages</td>
</tr>
<tr>
<td>7</td>
<td>Application data</td>
<td>both</td>
<td>Your request and the page</td>
</tr>
</tbody></table></div>
<p>A copied certificate is worthless without step 5: only the owner of the private key can sign this conversation.</p>
<p>A name such as <code>TLS_AES_256_GCM_SHA384</code> is a <strong>cipher suite</strong>: AES with 256 bits, in GCM, and SHA-384 for the keys.</p>
<p>The <strong>Handshake Viewer</strong> shows these messages, with the bytes on the line. After the button &quot;A listener&quot;, you see only what somebody on the way sees.</p>
<h2 id="s-what-a-listener-still-sees">What a listener still sees</h2>
<ul>
<li>the address of the server and the time</li>
<li>the <strong>server name</strong> in the ClientHello (SNI, server name indication). The server needs it to choose the right certificate, and at this moment there is no key yet</li>
<li>how many bytes go back and forth</li>
</ul>
<p>Not visible: the page, the address after the name, the cookies, the password, and in TLS 1.3 also the certificate.</p>
<p>And a padlock does not mean that a website is honest. It means: this connection is private, and it goes to the name in the address bar.</p>
<h2 id="s-versions">Versions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Version</th>
<th>Year</th>
<th>Today</th>
</tr>
</thead>
<tbody><tr>
<td>SSL 2.0, 3.0</td>
<td>1995, 1996</td>
<td>Broken. Off</td>
</tr>
<tr>
<td>TLS 1.0, 1.1</td>
<td>1999, 2006</td>
<td>Officially retired in 2021. Off</td>
</tr>
<tr>
<td>TLS 1.2</td>
<td>2008</td>
<td>Fine with good ciphers</td>
</tr>
<tr>
<td>TLS 1.3</td>
<td>2018</td>
<td>The best choice: faster, and all weak options removed</td>
</tr>
</tbody></table></div>
<h2 id="s-test-a-server">Test a server</h2>
<pre><code>openssl s_client -connect shop.example:443 &lt;/dev/null
</code></pre>
<p><code>&lt;/dev/null</code> ends the connection at once. Otherwise openssl waits for your input, and you leave it with Ctrl+C. The important lines:</p>
<pre><code>New, TLSv1.3, Cipher is TLS_AES_256_GCM_SHA384
Verify return code: 0 (ok)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>More</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-tls1_2</code>, <code>-tls1_3</code></td>
<td>Try only this version</td>
</tr>
<tr>
<td><code>-servername NAME</code></td>
<td>Ask for another name</td>
</tr>
<tr>
<td><code>-showcerts</code></td>
<td>Show the whole chain</td>
</tr>
</tbody></table></div>
<p>To read the certificate of a running server:</p>
<pre><code>openssl s_client -connect shop.example:443 &lt;/dev/null 2&gt;/dev/null | openssl x509 -noout -enddate
</code></pre>
<p><code>curl</code> is quicker for a first look. <code>curl -v</code> shows the handshake, <code>curl -I</code> only the headers of the answer.</p>
<h2 id="s-errors">Errors</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>curl says</th>
<th>Means</th>
<th>Who must act</th>
</tr>
</thead>
<tbody><tr>
<td><code>certificate has expired</code></td>
<td>Nobody renewed it</td>
<td>The owner of the server</td>
</tr>
<tr>
<td><code>no alternative certificate subject name matches</code></td>
<td>It is for another name</td>
<td>The owner, or you typed a wrong name</td>
</tr>
<tr>
<td><code>self-signed certificate</code></td>
<td>No authority vouches for it</td>
<td>The owner</td>
</tr>
<tr>
<td><code>unable to get local issuer certificate</code></td>
<td>The server does not send the intermediate certificate</td>
<td>The owner</td>
</tr>
</tbody></table></div>
<p><code>curl -k</code> ignores all of this. Then you have encryption, but perhaps with an attacker. Use it for a test, and never in a script. For an authority inside a company, use <code>--cacert ca.crt</code>.</p>
<p>Why do some browsers open a page whose chain is incomplete? They remember intermediate certificates from other websites, or fetch them. Other browsers, apps and scripts fail. That is why such a mistake is so confusing.</p>
<h2 id="s-a-good-web-server">A good web server</h2>
<p>In nginx, the settings of a site look like this:</p>
<pre><code>server {
    listen 80;
    server_name shop.example;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name shop.example;
    root /srv/www/shop;

    ssl_certificate     /etc/ssl/certs/shop-fullchain.crt;
    ssl_certificate_key /etc/ssl/private/shop.key;
    ssl_protocols       TLSv1.2 TLSv1.3;

    add_header Strict-Transport-Security &quot;max-age=31536000&quot;;
}
</code></pre>
<ul>
<li><code>ssl_certificate</code> needs the <strong>full chain</strong>: first the server, then the intermediate one. You make this file with <code>cat server.crt chain.crt</code>.</li>
<li>The first block sends every visitor from http to https.</li>
<li><strong>HSTS</strong>, HTTP Strict Transport Security, tells the browser: for the next 31,536,000 seconds, a year, use only https here. This closes a gap: without it, an attacker could catch the very first http request, and keep the visitor on http. Switch HSTS on only when https works well, because browsers do not forget it.</li>
</ul>
<p>After each change: <code>sudo nginx -t</code> checks the file, and <code>sudo systemctl reload nginx</code> loads it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc8446" target="_blank" rel="noopener noreferrer">RFC 8446, TLS 1.3</a></li>
<li><a href="https://wiki.mozilla.org/Security/Server_Side_TLS" target="_blank" rel="noopener noreferrer">Mozilla&#39;s recommendations for servers</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6797" target="_blank" rel="noopener noreferrer">RFC 6797, HSTS</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"bleeding",title:"Say BIRD, four letters",story:"TLS has a small question: are you still there? Then send back this word, it has 4 letters. In 2014, somebody asked for 4 letters and said it was 64,000. OpenSSL sent the word, and everything that lay behind it in memory: passwords, cookies, private keys.",clue:"What was the bug of April 2014 called, the one with a bleeding heart? Ask openssl for its version, with `-a`.",when:"typed(/^openssl version -\\w*a/) || tried(/heartbleed/i)",link:["Heartbleed, explained as a comic","https://xkcd.com/1354/"],clueHtml:"What was the bug of April 2014 called, the one with a bleeding heart? Ask openssl for its version, with <code>-a</code>."},{id:"grease",title:"A little grease",story:"Browsers sometimes offer a server ciphers that do not exist, with numbers like 0x0a0a. This is on purpose. Servers must skip what they do not know. If nobody practises that, they forget it, and new versions of TLS break. The trick has the name GREASE.",clue:"Ask a server for a cipher that does not exist. Call it GREASE.",when:"tried(/s_client .*grease/i)",link:["RFC 8701, GREASE","https://www.rfc-editor.org/rfc/rfc8701"],clueHtml:"Ask a server for a cipher that does not exist. Call it GREASE."},{id:"disguise",title:"1.3 in the clothes of 1.2",story:"Look at the first bytes of a TLS 1.3 connection: they say version 1.2, and even 1.0. Too many devices on the internet broke every connection that looked new. So TLS 1.3 disguises itself as an old connection, and tells the truth only in a small extension.",clue:"Ask portal.tidewater.example for the old version only, with `-tls1`. Then look for its disguise.",when:"tried(/s_client .*-tls1(_1)?\\b(?!_)/)",link:["Why TLS 1.3 isn't in browsers yet","https://blog.cloudflare.com/why-tls-1-3-isnt-in-browsers-yet/"],clueHtml:"Ask portal.tidewater.example for the old version only, with <code>-tls1</code>. Then look for its disguise."}]},{schema_version:1,id:"15-at-rest",title:"Data at rest: files, disks and lost sticks",summary:"Read a lost stick without any password, build an encrypted disk that survives such a loss, and look after its keys.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["luks","disk encryption","gpg","key management","backup"],objectives:["Explain what disk encryption protects against and what not","Create and use a LUKS disk","Add and remove passphrases","Encrypt a backup and remove the readable copy"],standards:{mitre_attack:["T1005","T1025","T1052.001"],cwe:["CWE-311","CWE-312","CWE-226"],nist:["SP 800-111","SP 800-38E","SP 800-88"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],world:{admin:!0},start:"/home/learner/rest",apps:["terminal","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From Paige",body:"Somebody found one of our USB sticks on the ferry and brought it back. It is plugged in as vdd. Who else has read it? And please make sure this never hurts us again. The new disk is vdc.",icon:"terminal"},crypto:{disk:[{name:"vdc",size:"20G"},{name:"vdd",size:"8G",kb:8388608,label:"FERRY",plain:`customer;contact;phone;discount
Tidewater Tools;Anna Reeve;555-0188;12%
Northgate;Tom Hale;555-0121;5%
Grey Heron;Iris Lane;555-0150;20%
`,files:{"customers.csv":`customer;contact;phone;discount
Tidewater Tools;Anna Reeve;555-0188;12%
Northgate;Tom Hale;555-0121;5%
Grey Heron;Iris Lane;555-0150;20%
`}},{name:"vde",size:"8G",kb:8388608,luks:["Old-Harbour-77","Martin-Ferry-9"],files:{"contracts.txt":`Contracts 2024, scanned
`}}]},files:[{path:"/home/learner/rest/customers.csv",content:`customer;contact;phone;discount
Tidewater Tools;Anna Reeve;555-0188;12%
Northgate;Tom Hale;555-0121;5%
Grey Heron;Iris Lane;555-0150;20%
`,age:2},{path:"/home/learner/rest/hr/salaries.csv",content:`name;salary
Lily;41000
Martin;39500
Paige;48000
`,age:6},{path:"/home/learner/rest/hr/holidays.csv",content:`name;days
Lily;12
Martin;3
Paige;20
`,age:6},{path:"/home/learner/rest/ticket-2517.txt",content:`Ticket 2517
Martin has moved to another department. He knew one of the two passphrases of the archive disk vde:

    Martin-Ferry-9

Please make sure that it does not open the disk any more. The other passphrase stays with Mary.
`,age:0}]},checks:[{id:"raw",title:"The stick is `/dev/vdd`. Do not mount it, only read its raw bytes. Which customer has the phone number 555-0188?",type:"answer_submitted",prompt:"Customer",accept:["tidewater tools","tidewater","anna reeve"],see:{t:"Read the raw bytes",id:"s-read-the-raw-bytes"},near:[{k:"cmd",re:"^strings \\/dev",fl:"",html:"Raw disks belong to root. Add <code>sudo</code>."},{k:"cmd",re:"mount .*vdd",fl:"",html:"That would work too, but it can change the stick. Read the raw bytes with <code>sudo strings /dev/vdd</code>."}],hints:["The disk is the file <code>/dev/vdd</code>. Which tool shows only the readable text in binary data?","<code>sudo strings /dev/vdd</code> shows it. Search for the number with <code>grep</code>.","<code>sudo strings /dev/vdd | grep 555-0188</code> prints <strong>Tidewater Tools</strong>, with the contact and the discount. Everybody on the ferry could have read this."],learnHtml:"Before you answer Paige, find out what a stranger could see. You do not need to mount the stick, and you do not need a password. Root can read every byte of a disk. This is also the careful way, because nothing on it is changed.",answer:{v:"tidewater tools"},titleHtml:"The stick is <code>/dev/vdd</code>. Do not mount it, only read its raw bytes. Which customer has the phone number 555-0188?"},{id:"format",title:"Turn the new disk `/dev/vdc` into an encrypted disk with LUKS. Choose a long passphrase",type:"simulated_state",condition:"luks(vdc)",see:{t:"Encrypt a whole disk",id:"s-encrypt-a-whole-disk"},near:[{k:"cmd",re:"luksFormat .*vd[ab]",fl:"",html:"Stop! That disk is in use. The new one is <code>/dev/vdc</code>."},{k:"cmd",re:"^cryptsetup",fl:"",html:"Only root may do that. Add <code>sudo</code>."},{k:"prog",name:"cryptsetup"}],hints:["The tool is <code>cryptsetup</code>, with the action <code>luksFormat</code> and the disk. It needs <code>sudo</code>.","It asks &quot;Are you sure?&quot;. Type <code>YES</code>, in capital letters.","<code>sudo cryptsetup luksFormat /dev/vdc</code>, then YES, then a passphrase with 8 characters or more, twice. Remember it."],learnHtml:"<strong>LUKS</strong> makes a disk unreadable for everybody without a passphrase. <code>luksFormat</code> prepares it. This destroys everything on it, so check the name of the disk twice: vdc, the new and empty one.",answer:{cmds:["sudo cryptsetup luksFormat /dev/vdc"]},titleHtml:"Turn the new disk <code>/dev/vdc</code> into an encrypted disk with LUKS. Choose a long passphrase"},{id:"magic",title:"Look at the raw bytes of `/dev/vdc` now. Which four letters stand at the very start?",type:"answer_submitted",prompt:"Four letters",accept:["luks"],see:{t:"What is on the disk",id:"s-what-is-on-the-disk"},near:[{k:"cmd",re:"^(xxd|head) .*\\/dev\\/vdc",fl:"",html:"Raw disks belong to root. Add <code>sudo</code>."},{k:"if",cond:"!luks(vdc)",html:"The disk is not encrypted yet. Do the last task first."}],hints:["<code>sudo xxd /dev/vdc | head -3</code> shows the first bytes, with the letters at the right.","The first four bytes are 4c 55 4b 53.","It says <strong>LUKS</strong>. After the header comes only noise."],learnHtml:"Do the same test as with the stick. What would a finder see now? At the start is a small readable <strong>header</strong>, which says which method was used. That is no weakness: the method may be known, only the passphrase may not.",answer:{v:"luks"},titleHtml:"Look at the raw bytes of <code>/dev/vdc</code> now. Which four letters stand at the very start?"},{id:"open",title:"Unlock the disk under the name `vault`",type:"simulated_state",condition:"luks.open == vault && luks(vdc, open)",see:{t:"Encrypt a whole disk",id:"s-encrypt-a-whole-disk"},near:[{k:"if",cond:"luks(vdc, open) && luks.open != vault",html:"It is open, but under another name. Close it, and open it as <code>vault</code>."},{k:"cmd",re:"mount \\/dev\\/vdc",fl:"",html:"This disk is locked. Open it first: <code>sudo cryptsetup open /dev/vdc vault</code>."}],hints:["The action is called <code>open</code>. It needs the disk and the new name.","<code>sudo cryptsetup open /dev/vdc vault</code>","Type your passphrase. Then <code>lsblk</code> shows <code>vault</code> under vdc, with the type crypt."],learnHtml:"Now unlock it. You give the open disk a name. A second device with this name appears in <code>/dev/mapper</code>. What you write there is encrypted on its way to the real disk.",answer:{cmds:["sudo cryptsetup open /dev/vdc vault"]},titleHtml:"Unlock the disk under the name <code>vault</code>"},{id:"mount",title:"Put an ext4 file system on `/dev/mapper/vault`, and mount it at `/srv/vault`",type:"simulated_state",condition:"mounted(/srv/vault)",see:{t:"Encrypt a whole disk",id:"s-encrypt-a-whole-disk"},near:[{k:"cmd",re:"mkfs\\S* \\/dev\\/vdc",fl:"",html:"Careful, this would overwrite the LUKS header. The file system belongs onto <code>/dev/mapper/vault</code>."},{k:"if",cond:"exists(/srv/vault) && luks(vdc, open)",html:"The folder is there. Now <code>sudo mount /dev/mapper/vault /srv/vault</code>."}],hints:["Three steps: make the file system, make the folder, mount.","<code>sudo mkfs.ext4 /dev/mapper/vault</code>, then <code>sudo mkdir /srv/vault</code>","<code>sudo mount /dev/mapper/vault /srv/vault</code>"],learnHtml:"The rest is the same as with any new disk, as in module 3. Only the name of the device is different. Be careful: the file system goes onto the open <code>vault</code>, and not onto <code>/dev/vdc</code>. That would destroy the encryption.",answer:{cmds:["sudo mkfs.ext4 /dev/mapper/vault","sudo mkdir -p /srv/vault","sudo mount /dev/mapper/vault /srv/vault"]},titleHtml:"Put an ext4 file system on <code>/dev/mapper/vault</code>, and mount it at <code>/srv/vault</code>"},{id:"copy",title:"Copy `customers.csv` into the vault",type:"simulated_state",condition:"has(/srv/vault/customers.csv, /Tidewater/)",see:{t:"Encrypt a whole disk",id:"s-encrypt-a-whole-disk"},near:[{k:"cmd",re:"^cp .*vault",fl:"",html:"The folder belongs to root, so you need <code>sudo</code>."},{k:"if",cond:"!mounted(/srv/vault)",html:"The vault is not mounted. A copy would land on the normal disk, unencrypted."}],hints:["A normal copy, with <code>sudo</code>, because the new file system belongs to root.","<code>sudo cp customers.csv /srv/vault/</code>","Then <code>ls -l /srv/vault</code>."],learnHtml:"Use it like any other folder. No program has to know that there is encryption underneath. That is the charm of this method: it protects even what you forget to think about.",answer:{cmds:["sudo cp customers.csv /srv/vault/"]},titleHtml:"Copy <code>customers.csv</code> into the vault"},{id:"cipher",title:"Ask for the status of `vault`. Which cipher does it use?",type:"answer_submitted",prompt:"Cipher",accept:["aes-xts-plain64","aes-xts","aes xts","xts"],see:{t:"What is on the disk",id:"s-what-is-on-the-disk"},near:[{k:"ans",v:"luks2",html:"That is the type of the header. Look at the line <code>cipher</code>."}],hints:["cryptsetup has an action for the status of an open disk. It takes the name, not the device.","<code>sudo cryptsetup status vault</code>","The cipher is <strong>aes-xts-plain64</strong>: AES in the mode XTS, which is made for disks."],learnHtml:"An auditor will ask: how is it encrypted? The answer must not be &quot;somehow&quot;. The status of the open disk tells you the method and the size of the key.",answer:{v:"aes-xts-plain64"},titleHtml:"Ask for the status of <code>vault</code>. Which cipher does it use?"},{id:"second",title:"What if you forget your passphrase? Add a second one to `/dev/vdc`, for Mary's safe",type:"simulated_state",condition:"luks(vdc, slots, 2)",see:{t:"Look after the keys",id:"s-look-after-the-keys"},near:[{k:"cmd",re:"luksAddKey .*vault",fl:"",html:"This works on the real disk: <code>/dev/vdc</code>."}],hints:["The action is <code>luksAddKey</code>, with the disk.","First it wants a passphrase that already works, then the new one, twice.","<code>sudo cryptsetup luksAddKey /dev/vdc</code>. Then <code>sudo cryptsetup luksDump /dev/vdc</code> shows two slots."],learnHtml:"A disk with one passphrase in one head is an accident waiting to happen. LUKS has several <strong>key slots</strong>. Each one opens the disk on its own. Put a second passphrase in an envelope, and the envelope in the safe.",answer:{cmds:["sudo cryptsetup luksAddKey /dev/vdc"]},titleHtml:"What if you forget your passphrase? Add a second one to <code>/dev/vdc</code>, for Mary&#39;s safe"},{id:"header",title:"Save the header of `/dev/vdc` in a file, for the case that the start of the disk gets damaged",type:"simulated_state",condition:"luks.backup",see:{t:"Look after the keys",id:"s-look-after-the-keys"},near:[{k:"cmd",re:"luksHeaderBackup (?!.*--header-backup-file)",fl:"",html:"It needs to know where to: <code>--header-backup-file vdc-header.img</code>."},{k:"cmd",re:"luksHeaderBackup .*vault",fl:"",html:"The header is on the real disk, <code>/dev/vdc</code>."}],hints:["The action has a long name: <code>luksHeaderBackup</code>.","It needs an option for the file: <code>--header-backup-file</code>.","<code>sudo cryptsetup luksHeaderBackup /dev/vdc --header-backup-file vdc-header.img</code>"],learnHtml:"All key slots are in the header. If these few megabytes are damaged, the right passphrase does not help any more, and everything is lost. So make a copy. Keep it as safe as the disk itself.",answer:{cmds:["sudo cryptsetup luksHeaderBackup /dev/vdc --header-backup-file vdc-header.img"]},titleHtml:"Save the header of <code>/dev/vdc</code> in a file, for the case that the start of the disk gets damaged"},{id:"close",title:"The work is done. Unmount the vault, and lock it",type:"simulated_state",condition:"luks.closed == vault && luks(vdc, closed) && !mounted(/srv/vault)",see:{t:"Encrypt a whole disk",id:"s-encrypt-a-whole-disk"},near:[{k:"cmd",re:"cryptsetup close",fl:"",html:"&quot;still in use&quot; means that it is still mounted. First <code>sudo umount /srv/vault</code>."},{k:"if",cond:"!mounted(/srv/vault) && luks(vdc, open)",html:"Unmounted. Now lock it: <code>sudo cryptsetup close vault</code>."}],hints:["First <code>sudo umount /srv/vault</code>.","Then the opposite of <code>open</code>, with the name.","<code>sudo cryptsetup close vault</code>"],learnHtml:"As long as the vault is open, it protects nothing. Everybody with rights on this server can read it. Lock it when you do not need it. The order matters: first the file system, then the lock.",answer:{cmds:["sudo umount /srv/vault","sudo cryptsetup close vault"]},titleHtml:"The work is done. Unmount the vault, and lock it"},{id:"leave",title:"Do ticket 2517: the passphrase of Martin must not open `/dev/vde` any more",type:"simulated_state",condition:"luks(vde) && !luks(vde, opens, Martin-Ferry-9) && luks(vde, opens, Old-Harbour-77)",see:{t:"Look after the keys",id:"s-look-after-the-keys"},near:[{k:"if",cond:"luks(vde) && !luks(vde, opens, Old-Harbour-77)",html:"You removed the wrong one. That was Mary&#39;s passphrase. Press Reset at the top, and try again."},{k:"cmd",re:"luksRemoveKey .*vdc",fl:"",html:"That is the new disk. The ticket is about <code>/dev/vde</code>."}],hints:["<code>cat ticket-2517.txt</code> has the passphrase. The action is <code>luksRemoveKey</code>.","<code>sudo cryptsetup luksRemoveKey /dev/vde</code> asks which passphrase must go.","Type <code>Martin-Ferry-9</code>. After that, only the one of Mary opens the disk."],learnHtml:"People move on, and their keys must not. Because each person has an own passphrase, you can take one away, and the others do not even notice. If everybody shared one, you would have to change it for all.",answer:{cmds:["printf Martin-Ferry-9 | sudo cryptsetup luksRemoveKey /dev/vde"]},titleHtml:"Do ticket 2517: the passphrase of Martin must not open <code>/dev/vde</code> any more"},{id:"backup",title:"The folder `hr` goes to a cloud backup. Pack it into `hr.tar.gz`, and lock that file with `gpg -c`",type:"simulated_state",condition:"made(/home/learner/rest/hr.tar.gz.gpg, kind, gpg)",see:{t:"Single files",id:"s-single-files"},near:[{k:"if",cond:"exists(/home/learner/rest/hr.tar.gz) && !exists(/home/learner/rest/hr.tar.gz.gpg)",html:"Packed. Now lock it with <code>gpg -c hr.tar.gz</code>."}],hints:["First one file from the folder, with <code>tar</code>. Then lock it.","<code>tar czf hr.tar.gz hr</code>","<code>gpg -c hr.tar.gz</code> makes <code>hr.tar.gz.gpg</code>. It asks for a passphrase twice."],learnHtml:"The cloud is somebody else&#39;s computer. If you encrypt before the upload, that is no problem any more. You keep the key, they keep the noise. Salaries are a good example of what must never lie there in the open.",answer:{cmds:["tar czf hr.tar.gz hr","gpg -c hr.tar.gz"]},titleHtml:"The folder <code>hr</code> goes to a cloud backup. Pack it into <code>hr.tar.gz</code>, and lock that file with <code>gpg -c</code>"},{id:"clean",title:"Remove what is still readable: `hr.tar.gz` and `customers.csv`. Overwrite them before you delete them",type:"simulated_state",condition:"gone(/home/learner/rest/hr.tar.gz) && gone(/home/learner/rest/customers.csv) && typed(/shred .*(-\\w*u|--remove)/) && exists(/home/learner/rest/hr.tar.gz.gpg)",see:{t:"Delete is not gone",id:"s-delete-is-not-gone"},near:[{k:"cmd",re:"^rm .*(customers|hr\\.tar\\.gz)( |$)",fl:"",html:"The name is gone, but the bytes are still on the disk. Press Reset if you want to do it with <code>shred -u</code>."},{k:"if",cond:"tried(/^shred (?!.*-\\w*u)/) && exists(/home/learner/rest/customers.csv)",html:"The content is overwritten, but the file is still there. Add <code>-u</code>."}],hints:["The option that also deletes the file after overwriting is <code>-u</code>.","<code>shred -u</code> takes several files.","<code>shred -u hr.tar.gz customers.csv</code>"],learnHtml:"The locked copies are safe, but the readable ones are still here. <code>rm</code> would only remove their names. <code>shred</code> writes noise over the content first. On an SSD this is not certain, which is why an encrypted disk from the first day is better.",answer:{cmds:["shred -u hr.tar.gz customers.csv"]},titleHtml:"Remove what is still readable: <code>hr.tar.gz</code> and <code>customers.csv</code>. Overwrite them before you delete them"}],flags:[],quiz:[{id:"q1",prompt:"Your laptop has an encrypted disk. It is stolen while it is switched on and unlocked. What is protected?",options:["Everything, the encryption is always active","Hardly anything, because the disk is open","Only photos and other large files","The passwords, but not the other files"],correct:1,explanation:"Disk encryption protects a computer that is switched off, or a disk that was taken out. So lock the screen, and shut the computer down when you travel.",promptHtml:"Your laptop has an encrypted disk. It is stolen while it is switched on and unlocked. What is protected?",optionsHtml:["Everything, the encryption is always active","Hardly anything, because the disk is open","Only photos and other large files","The passwords, but not the other files"],explHtml:"Disk encryption protects a computer that is switched off, or a disk that was taken out. So lock the screen, and shut the computer down when you travel."},{id:"q2",prompt:"Ransomware runs on a server with an encrypted disk. Does the disk encryption help?",options:["No, the open disk is a normal disk for it","Only if the disk uses AES with 256 bits","Yes, because it cannot read a single file","Yes, but only until the next restart"],correct:0,explanation:"Against that you need permissions, updates and backups.",promptHtml:"Ransomware runs on a server with an encrypted disk. Does the disk encryption help?",optionsHtml:["No, the open disk is a normal disk for it","Only if the disk uses AES with 256 bits","Yes, because it cannot read a single file","Yes, but only until the next restart"],explHtml:"Against that you need permissions, updates and backups."},{id:"q3",prompt:"Why can LUKS change a passphrase in a second, on a disk of 2 TB?",options:["It encrypts only the names of the files","Only the lock of the real key changes","It writes the whole disk again in the background","It cannot, the new one works only for new files"],correct:1,explanation:"The disk is encrypted with a random volume key. Each key slot holds a copy of it, locked with one passphrase.",promptHtml:"Why can LUKS change a passphrase in a second, on a disk of 2 TB?",optionsHtml:["It encrypts only the names of the files","Only the lock of the real key changes","It writes the whole disk again in the background","It cannot, the new one works only for new files"],explHtml:"The disk is encrypted with a random volume key. Each key slot holds a copy of it, locked with one passphrase."},{id:"q4",prompt:"You delete a file with `rm`. What happens to its bytes on the disk?",options:["They are encrypted with a random key","They stay until something is written over them","They are overwritten with zeros at once","They are moved to a hidden folder for 30 days"],correct:1,explanation:"On an SSD, even overwriting does not reach every copy. An encrypted disk from the first day is the better answer.",promptHtml:"You delete a file with <code>rm</code>. What happens to its bytes on the disk?",optionsHtml:["They are encrypted with a random key","They stay until something is written over them","They are overwritten with zeros at once","They are moved to a hidden folder for 30 days"],explHtml:"On an SSD, even overwriting does not reach every copy. An encrypted disk from the first day is the better answer."},{id:"q5",prompt:"Where should the key of an encrypted backup be?",options:["Nowhere, it can be calculated again","In the name of the backup file","In another place, and tested before you need it","Next to the backup, so that nobody has to search for it"],correct:2,explanation:"Both extremes happen: the key in the same folder, and the key that nobody has.",promptHtml:"Where should the key of an encrypted backup be?",optionsHtml:["Nowhere, it can be calculated again","In the name of the backup file","In another place, and tested before you need it","Next to the backup, so that nobody has to search for it"],explHtml:"Both extremes happen: the key in the same folder, and the key that nobody has."}],groups:[{title:"The lost stick",checks:["raw"]},{title:"A disk for the future",checks:["format","magic","open","mount","copy","cipher"]},{title:"Look after the keys",checks:["second","header","close","leave"]},{title:"Files and leftovers",checks:["backup","clean"]}],walk:`<ol>
<li><code>sudo strings /dev/vdd | grep 555-0188</code>: Tidewater Tools</li>
<li><code>sudo cryptsetup luksFormat /dev/vdc</code>, YES, a passphrase twice</li>
<li><code>sudo xxd /dev/vdc | head -1</code>: LUKS</li>
<li><code>sudo cryptsetup open /dev/vdc vault</code></li>
<li><code>sudo mkfs.ext4 /dev/mapper/vault</code>, <code>sudo mkdir /srv/vault</code>, <code>sudo mount /dev/mapper/vault /srv/vault</code></li>
<li><code>sudo cp customers.csv /srv/vault/</code></li>
<li><code>sudo cryptsetup status vault</code>: aes-xts-plain64</li>
<li><code>sudo cryptsetup luksAddKey /dev/vdc</code></li>
<li><code>sudo cryptsetup luksHeaderBackup /dev/vdc --header-backup-file vdc-header.img</code></li>
<li><code>sudo umount /srv/vault</code>, <code>sudo cryptsetup close vault</code></li>
<li><code>sudo cryptsetup luksRemoveKey /dev/vde</code>, then the passphrase of Martin</li>
<li><code>tar czf hr.tar.gz hr</code>, <code>gpg -c hr.tar.gz</code></li>
<li><code>shred -u hr.tar.gz customers.csv</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What anybody can read from a disk without your password</li>
<li>How an encrypted disk works, and how to make one</li>
<li>How to manage more than one passphrase</li>
<li>What disk encryption does not do</li>
</ul>
<h2 id="s-three-states-of-data">Three states of data</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>State</th>
<th>Example</th>
<th>Protected by</th>
</tr>
</thead>
<tbody><tr>
<td><strong>In transit</strong></td>
<td>On its way through the network</td>
<td>TLS</td>
</tr>
<tr>
<td><strong>At rest</strong></td>
<td>On a disk, a stick, a backup, a phone in a drawer</td>
<td>This lab</td>
</tr>
<tr>
<td>In use</td>
<td>In the memory of a running program</td>
<td>Permissions, updates</td>
</tr>
</tbody></table></div>
<p>A login password does not protect data at rest. It belongs to the operating system. Whoever takes the disk out and connects it to another computer never meets it. The same is true for file permissions: they are only notes that a foreign system can ignore.</p>
<p>So the disk of a lost laptop is an open book, unless it is encrypted.</p>
<h2 id="s-read-the-raw-bytes">Read the raw bytes</h2>
<p>Linux shows every disk as a file in <code>/dev</code>. Root can read it byte by byte, without mounting it. That is what investigators do as well, because it changes nothing on the disk.</p>
<pre><code>sudo strings /dev/vdd | less
sudo xxd /dev/vdd | head
</code></pre>
<p><code>strings</code> shows everything that looks like text. It also finds files that were deleted long ago.</p>
<h2 id="s-encrypt-a-whole-disk">Encrypt a whole disk</h2>
<p>On Linux, the standard is <strong>LUKS</strong>, Linux Unified Key Setup. The tool is <code>cryptsetup</code>. On Windows, the same job is done by BitLocker, and on a Mac by FileVault. Phones do it by themselves.</p>
<pre><code>sudo cryptsetup luksFormat /dev/vdc          # prepare. Everything on it is lost
sudo cryptsetup open /dev/vdc vault          # unlock
sudo mkfs.ext4 /dev/mapper/vault             # once: make a file system
sudo mount /dev/mapper/vault /srv/vault      # use it like any other disk
</code></pre>
<p>After <code>open</code>, there is a second device, <code>/dev/mapper/vault</code>. You write normal data into it, and encrypted data arrives on the real disk. Programs notice nothing.</p>
<p>To lock it again:</p>
<pre><code>sudo umount /srv/vault
sudo cryptsetup close vault
</code></pre>
<p>At the first command, cryptsetup wants you to type <code>YES</code> in capital letters. It is one of the few commands that destroy a whole disk.</p>
<h2 id="s-what-is-on-the-disk">What is on the disk</h2>
<p>At the start is the <strong>header</strong>. It is not secret, and begins with the letters LUKS. After it, there is only noise.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>In the header</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Cipher</td>
<td><code>aes-xts-plain64</code>. <strong>XTS</strong> is a mode made for disks: every sector is encrypted for itself, depending on its place</td>
</tr>
<tr>
<td>Key slots</td>
<td>Up to 32 passphrases</td>
</tr>
<tr>
<td>PBKDF</td>
<td><code>argon2id</code>, as in lab 5. It makes guessing slow</td>
</tr>
</tbody></table></div>
<p>The data is encrypted with a random <strong>volume key</strong>. Each key slot holds this key, locked with one passphrase. So several people can open the disk, each with their own passphrase. And you can change one in a second, without writing the whole disk again.</p>
<h2 id="s-look-after-the-keys">Look after the keys</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>cryptsetup status vault</code></td>
<td>Is it open? With which cipher?</td>
</tr>
<tr>
<td><code>cryptsetup luksDump /dev/vdc</code></td>
<td>Shows the header with all slots</td>
</tr>
<tr>
<td><code>cryptsetup luksAddKey /dev/vdc</code></td>
<td>Asks for an existing passphrase, then for a new one</td>
</tr>
<tr>
<td><code>cryptsetup luksRemoveKey /dev/vdc</code></td>
<td>Asks for the passphrase that must go</td>
</tr>
<tr>
<td><code>cryptsetup luksHeaderBackup /dev/vdc --header-backup-file FILE</code></td>
<td>Saves the header</td>
</tr>
</tbody></table></div>
<p>All of them need <code>sudo</code>.</p>
<ul>
<li><strong>A second passphrase</strong> in a safe helps when somebody forgets the first one, or leaves the company.</li>
<li><strong>A copy of the header</strong> helps when the start of the disk is damaged. Without the header, all data is lost, even with the right passphrase. Keep it safe: an old copy still accepts old passphrases that you have removed since then.</li>
</ul>
<p>There is no back door. If all passphrases are lost, the data is gone.</p>
<h2 id="s-single-files">Single files</h2>
<p>Sometimes a whole disk is too much, for example for a backup in the cloud. Then encrypt before you upload:</p>
<pre><code>tar czf hr.tar.gz hr
gpg -c hr.tar.gz
</code></pre>
<p>The service in the cloud sees only <code>hr.tar.gz.gpg</code>. This is <strong>client-side encryption</strong>: the key never leaves your house.</p>
<h2 id="s-delete-is-not-gone">Delete is not gone</h2>
<p><code>rm</code> removes only the name of a file. The bytes stay until something is written over them. <code>shred -u file</code> overwrites the file several times and then deletes it.</p>
<p>This works on old magnetic disks. An SSD spreads its data by itself and keeps old copies that you cannot reach. Some file systems and all backups do the same. So the best way is to encrypt the disk <strong>from the first day</strong>. Then, at the end of its life, you only have to destroy the key. This is called <strong>cryptographic erase</strong>.</p>
<h2 id="s-what-it-does-not-do">What it does not do</h2>
<p>Disk encryption helps against a thief with your disk. While the disk is open, everybody who is allowed on the system can read the files, and so can malware. It does not replace permissions, updates or backups.</p>
<p>And do not leave the passphrase on a sticker under the laptop.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://gitlab.com/cryptsetup/cryptsetup" target="_blank" rel="noopener noreferrer">The cryptsetup project and its FAQ</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/111/final" target="_blank" rel="noopener noreferrer">NIST SP 800-111, storage encryption</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/88/r2/final" target="_blank" rel="noopener noreferrer">NIST SP 800-88, how to erase media</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"wrench",title:"The five dollar wrench",story:"Two nerds discuss a laptop encrypted with 4096 bits. In their dream, the attackers give up. In reality, one of them says: hit him with this 5 dollar wrench until he tells us the password. The cartoon is from 2009, and explains risk better than many books.",clue:"What opens every disk in a famous cartoon? It costs five dollars, and belongs in a toolbox.",when:"tried(/\\bwrench\\b/i)",link:["Security","https://xkcd.com/538/"],clueHtml:"What opens every disk in a famous cartoon? It costs five dollars, and belongs in a toolbox."},{id:"truecrypt",title:"The program that said goodbye",story:"For ten years, TrueCrypt was the favourite tool for encrypted disks. Nobody knew who made it. On 28 May 2014, its website suddenly said: using TrueCrypt is not secure. No reason was ever given. An audit found no back door, and volunteers went on with the code.",clue:"A famous disk encryption tool vanished in 2014. Its name begins with True.",when:"tried(/truecrypt/i)",link:["TrueCrypt","https://en.wikipedia.org/wiki/TrueCrypt"],clueHtml:"A famous disk encryption tool vanished in 2014. Its name begins with True."},{id:"seven-keys",title:"The people with the keys to the internet",story:"Four times a year, a small group meets in a guarded room in the United States. They pass locks, scanners and a cage, and open safes with smartcards. Then a computer signs the keys of DNS, the phone book of the internet. All of it is filmed, and anybody can watch it.",clue:"How many key slots are on `/dev/vde`? Look at its header, with `luksDump`.",when:"typed(/luksDump \\/dev\\/vde/)",link:["Root key signing ceremonies","https://www.iana.org/dnssec/ceremonies"],clueHtml:"How many key slots are on <code>/dev/vde</code>? Look at its header, with <code>luksDump</code>."}]},{schema_version:1,id:"16-mistakes",title:"The mistakes that everybody makes",summary:"Review a program that uses strong cryptography and is wide open anyway. Break it in eight ways, and repair it.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["code review","key management","nonce reuse","misuse","hardcoded secrets"],objectives:["Find secrets in files and scripts","Break a stream that was used twice","Notice weak and shared keys","Repair the usual mistakes"],standards:{mitre_attack:["T1552.001","T1552.004","T1600"],cwe:["CWE-798","CWE-323","CWE-327","CWE-295","CWE-326","CWE-916","CWE-1240"],nist:["SP 800-57"],owasp:["A02:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/review",apps:["terminal","galley","rsabench","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Mary",body:"Please review TideBox, our file exchange. Last year somebody wrote: we use AES-256, so everything is fine. I would like to know if that is true.",icon:"galley"},crypto:{make:[{key:"@ca.key",type:"ec",curve:"P-256",name:"hl-ca"},{cert:"/home/learner/review/ca.crt",key:"@ca.key",subject:"/O=Harbourline Logistics/CN=Harbourline Internal CA",isca:!0,from:-300,days:3650,age:300},{key:"@ldap.key",type:"ec",curve:"P-256",name:"ldap"},{cert:"@ldap.crt",key:"@ldap.key",subject:"/O=Harbourline Logistics/CN=ldap.harbourline.lab",ca:"/home/learner/review/ca.crt",cakey:"@ca.key",san:"DNS:ldap.harbourline.lab",from:-30,days:365},{tls:"ldap.harbourline.lab",ip:"10.20.4.30",cert:"@ldap.crt",key:"@ldap.key",pages:{"/users.json":`["lily", "martin", "paige", "zoe"]
`}},{key:"@k1",type:"rsa",name:"r1",pub:"/home/learner/review/keys/backup.pub",age:100},{key:"@k2",type:"rsa",name:"printer-small",bits:512,pub:"/home/learner/review/keys/printer.pub",age:100},{key:"@k3",type:"ec",curve:"P-256",name:"gate-ok",pub:"/home/learner/review/keys/gate.pub",age:100},{key:"@k4",type:"rsa",name:"r2",pub:"/home/learner/review/keys/mail.pub",age:100},{key:"/home/learner/review/www/backup/site.key",type:"ec",curve:"P-256",name:"leaked-site",mode:"644",age:500}]},files:[{path:"/home/learner/review/app.conf",content:`# TideBox, the file exchange of Harbourline
listen = 8443
db_user = tidebox
# encrypted, so it is safe in here
db_password = S2VscC1BbmNob3ItMjAyNA==
password_hash = md5
session_minutes = 720
`,age:20},{path:"/home/learner/review/scripts/deploy.sh",content:`#!/bin/bash
# Puts a new version of TideBox online
API_KEY="tbx_live_9f2c71e04ab85d63"
curl -s -H "Authorization: Bearer $API_KEY" https://deploy.harbourline.lab/start
`,age:21,mode:"755"},{path:"/home/learner/review/scripts/encrypt.sh",content:`#!/bin/bash
# Locks a file for the archive: encrypt.sh FILE
openssl enc -aes-256-cbc -nosalt -pbkdf2 -in "$1" -out "$1.enc" -pass file:/etc/tidebox/archive.pass
`,age:22,mode:"755"},{path:"/home/learner/review/scripts/sync.sh",content:`#!/bin/bash
# Fetches the list of users from our own server
# -k because there was some certificate error, will fix later (2021)
curl -k -s -o users.json https://ldap.harbourline.lab/users.json
`,age:23,mode:"755"},{path:"/home/learner/review/scripts/clean.sh",content:`#!/bin/bash
# Deletes old uploads. No secrets in here
find /srv/tidebox/uploads -mtime +30 -delete
`,age:24,mode:"755"},{path:"/home/learner/review/messages/README.txt",content:`Two messages of the chat, taken from the network. Both were encrypted in CTR mode
with the same key and the same nonce. The text of the first one is known, because
it was also sent as a normal email. See a.txt.
`,age:25},{path:"/home/learner/review/messages/a.hex",content:`fe9f99f5f5198b70bfed17162bb7cec32dbe7c15e07e266b9fc9fe01bedfedb9499289b73cf76fbc0a62d11cda3bf6fe82988d40749f75c398669f53c622
`,age:26},{path:"/home/learner/review/messages/b.hex",content:`ef9183fda154876db5e159126df6f4cc2dfa2b04ee2a7939dcd0ba39dbf5d4f90ce698b434b679fe467a9f359b3de7bbc3858c0104976f849e29d31ec822
`,age:27},{path:"/home/learner/review/messages/a.txt",content:`Good morning. The weather is fine today, and the sea is calm.
`,age:28},{path:"/home/learner/review/own/README.txt",content:`TideCrypt (tm), our own encryption. The method is secret, so nobody can break it!
Every message begins with the word TIDE, so that we know it is ours.
`,age:29},{path:"/home/learner/review/own/message.hex",content:`0a171a1b647e2a363b7e3f2b3a372a312c2d7e3d31333b7e31307e0a362b2c2d3a3f27727e36373a3b7e2a363b7e3d3138383b3b7e333f3d3637303b
`,age:30},{path:"/home/learner/review/devices.txt",content:`Public keys of the door readers. The maker says: every device makes its own primes.

reader-north  n = 1000036000099  e = 65537
reader-south  n = 1000040000111  e = 65537
`,age:31},{path:"/home/learner/review/www/index.html",content:`<h1>TideBox</h1>
<p>Upload your files</p>
`,age:32},{path:"/home/learner/review/www/style.css",content:`body { font-family: sans-serif }
`,age:33},{path:"/home/learner/review/www/backup/old-index.html",content:`<h1>TideBox 2021</h1>
`,age:34},{path:"/home/learner/review/report-2025.txt",content:`All crypto was checked in 2025.
Result: we use AES-256, so everything is fine.
`,age:35}]},checks:[{id:"conf",title:"`app.conf` says that the password of the database is encrypted. Is it? What is the password?",type:"answer_submitted",prompt:"Password",accept:["Kelp-Anchor-2024"],see:{t:"Not encrypted at all",id:"s-not-encrypted-at-all"},near:[{k:"ans",v:"S2VscC1BbmNob3ItMjAyNA==",html:"That is what stands in the file. Decode it."}],hints:["<code>cat app.conf</code>. The value ends in <code>==</code>. What was that again?","Decode it: <code>echo S2VscC1BbmNob3ItMjAyNA== | base64 -d</code>.","The password is <strong>Kelp-Anchor-2024</strong>."],learnHtml:"The first claim of the review: &quot;encrypted, so it is safe in here&quot;. You know this look since lab 1. If you can open it without a key, everybody else can too.",answer:{v:"Kelp-Anchor-2024"},titleHtml:"<code>app.conf</code> says that the password of the database is encrypted. Is it? What is the password?"},{id:"hard",title:"Search the folder `scripts` for secrets. Which script has a key written into it?",type:"answer_submitted",prompt:"File",accept:["deploy.sh","deploy","scripts/deploy.sh"],see:{t:"Secrets in the code",id:"s-secrets-in-the-code"},near:[{k:"ans",v:"clean.sh",html:"That one only says that it has no secrets. Read the other hits."},{k:"ans",v:"encrypt.sh",html:"That one reads its password from a file outside. That is the right way."}],hints:["<code>grep -r</code> searches a whole folder. Look for words such as key, secret or token.","<code>grep -rnEi &quot;key|secret|token&quot; scripts</code>","The line with <code>API_KEY=</code> is in <strong>deploy.sh</strong>."],learnHtml:"Scripts are copied, mailed and put into version control. A key inside goes with them. Searching for typical words is the first step of each review, and also the first step of each attacker.",answer:{v:"deploy.sh"},titleHtml:"Search the folder <code>scripts</code> for secrets. Which script has a key written into it?"},{id:"move",title:"Take that key out of the script. Put it into `~/.tidebox.key`, readable only for you, and let the script read it from there",type:"simulated_state",condition:"has(/home/learner/.tidebox.key, /^\\S{12,}\\s*$/) && mode(/home/learner/.tidebox.key, 600) && !has(/home/learner/review/scripts/deploy.sh, /tbx_live_/) && has(/home/learner/review/scripts/deploy.sh, /\\.tidebox\\.key/)",see:{t:"Secrets in the code",id:"s-secrets-in-the-code"},near:[{k:"if",cond:"exists(/home/learner/.tidebox.key) && !mode(/home/learner/.tidebox.key, 600)",html:"Others can still read the new file. <code>chmod 600 ~/.tidebox.key</code>."},{k:"if",cond:"mode(/home/learner/.tidebox.key, 600) && has(/home/learner/review/scripts/deploy.sh, /tbx_live_/)",html:"The file is ready. Now the key must leave the script."}],hints:["Write the key into the file: <code>echo tbx_live_9f2c71e04ab85d63 &gt; ~/.tidebox.key</code>, then <code>chmod 600 ~/.tidebox.key</code>.","In <code>scripts/deploy.sh</code>, the line becomes <code>API_KEY=&quot;$(cat ~/.tidebox.key)&quot;</code>.","Edit it with <code>nano scripts/deploy.sh</code>. The key itself must not stand there any more, not even in a comment."],learnHtml:"The script needs the key, but it does not have to contain it. Put it into its own file that only you can read. The script picks it up when it runs. In real life, you would also ask for a new key, because the old one has been seen.",answer:{cmds:["echo tbx_live_9f2c71e04ab85d63 > ~/.tidebox.key","chmod 600 ~/.tidebox.key",`sed -i 's|^API_KEY=.*|API_KEY="$(cat ~/.tidebox.key)"|' scripts/deploy.sh`]},titleHtml:"Take that key out of the script. Put it into <code>~/.tidebox.key</code>, readable only for you, and let the script read it from there"},{id:"stream",title:"Two chat messages in `messages` were encrypted with the same stream, and you know the first text. What is the new vault code in the second one?",type:"answer_submitted",prompt:"Code",accept:["7719-kelp","7719"],see:{t:"Used twice",id:"s-used-twice"},near:[{k:"if",cond:"galley.n == 2",html:"Two steps are done. What you see is both texts combined. Take the known one out, with one more XOR, key as Text."},{k:"ans",v:"good morning",html:"That is the first message, which you know already. Decrypt the second one."}],hints:["Read <code>messages/README.txt</code>. In the Galley, open <code>review/messages/b.hex</code> and start with <strong>From Hex</strong>.","Add <strong>XOR</strong> with the content of <code>a.hex</code> as the key, and leave it on Hex. Now you have A xor B. Then add a second XOR, with the known text.","In the second XOR, choose &quot;Key is: Text&quot;, and paste the sentence from <code>messages/a.txt</code>. You read: Vault code changed to <strong>7719-KELP</strong>."],learnHtml:"Real AES in CTR mode, with a real key. But the programmer used the same nonce for each message, so both were combined with the <strong>same stream</strong>. Combine the two, and the stream cancels itself out. You need no key at all.",answer:{v:"7719-kelp"},titleHtml:"Two chat messages in <code>messages</code> were encrypted with the same stream, and you know the first text. What is the new vault code in the second one?"},{id:"own",title:"The team invented its own cipher, TideCrypt. `own` has a message and one careless sentence. On which day do the auditors come?",type:"answer_submitted",prompt:"Day",accept:["thursday","on thursday"],see:{t:"Our own cipher",id:"s-our-own-cipher"},near:[{k:"if",cond:"galley.ops == From Hex",html:"Good. Now XOR, with one byte as the key. The hints show how to find it."},{k:"ans",v:"tide",html:"That is the known word at the start. What comes after it?"}],hints:["Look at the first bytes in <code>own/message.hex</code>: 0a 17 1a 1b. If the text is T I D E, what is the key for each letter?","0a xor 54 = 5e. <code>printf &#39;%x\\n&#39; $((0x0a ^ 0x54))</code> calculates it. For the other letters it is also 5e. So one single byte is the whole key.","Galley: open <code>review/own/message.hex</code>, From Hex, XOR with the key <code>5e</code> as Hex. The auditors come on <strong>Thursday</strong>."],learnHtml:"&quot;The method is secret, so nobody can break it.&quot; Then they tell us how each message begins. With XOR, if you know two of the three, you have the third: message xor text = key. The first byte is 0a, and T is 54.",answer:{v:"thursday"},titleHtml:"The team invented its own cipher, TideCrypt. <code>own</code> has a message and one careless sentence. On which day do the auditors come?"},{id:"salt",title:"`scripts/encrypt.sh` gives the same result for the same file every time. Repair it",type:"simulated_state",condition:"!has(/home/learner/review/scripts/encrypt.sh, /^[^#\\n]*(-nosalt|-iv )/m) && has(/home/learner/review/scripts/encrypt.sh, /^[^#\\n]*openssl enc -(aes-256-(cbc|ctr)|chacha20)\\b[^\\n]*-pbkdf2/m)",see:{t:"Used twice",id:"s-used-twice"},near:[{k:"if",cond:"!has(/home/learner/review/scripts/encrypt.sh, /-pbkdf2/)",html:"You removed too much. <code>-pbkdf2</code> must stay."}],hints:["<code>cat scripts/encrypt.sh</code>. Which option does not belong there?","<code>-nosalt</code> switches off the random start. openssl uses a salt by itself if you say nothing.","Remove <code>-nosalt</code> with <code>nano scripts/encrypt.sh</code>. Leave the rest as it is."],learnHtml:"This script locks files for the archive. The method and the key are fine. But one option was added so that &quot;the result is always the same, and easier to compare&quot;. Now everybody can see when two files are equal.",answer:{cmds:["sed -i 's/ -nosalt//' scripts/encrypt.sh"]},titleHtml:"<code>scripts/encrypt.sh</code> gives the same result for the same file every time. Repair it"},{id:"small",title:"Check the public keys in `keys`. Which one is far too small?",type:"answer_submitted",prompt:"File",accept:["printer.pub","printer","keys/printer.pub"],see:{t:"Bad keys",id:"s-bad-keys"},near:[{k:"ans",v:"gate.pub",html:"256 bits are few for RSA, but this one is on a curve. There, 256 bits are strong."}],hints:["<code>openssl pkey -pubin -in keys/backup.pub -noout -text | head -1</code> shows the size.","Put it into a loop: <code>for f in keys/*.pub; do echo $f; openssl pkey -pubin -in $f -noout -text | head -1; done</code>","<strong>printer.pub</strong> has 512 bits. Such a key was broken in public in 1999."],learnHtml:"A key can be real, secret and still worthless, because it is too small. Old devices are full of such keys. Go through the folder and ask each one for its size.",answer:{v:"printer.pub"},titleHtml:"Check the public keys in <code>keys</code>. Which one is far too small?"},{id:"shared",title:"The two door readers in `devices.txt` had bad random numbers. Which prime do both keys share?",type:"answer_submitted",prompt:"Prime number",accept:["1000003","1,000,003"],see:{t:"Bad keys",id:"s-bad-keys"},near:[{k:"if",cond:"rsa.gcd == 1",html:"These two do not share anything. Did you copy both numbers completely?"}],hints:["<code>cat devices.txt</code>. Copy both n into the RSA Bench, tab <strong>Shared prime</strong>.","The method is more than 2000 years old and comes from Euclid. It needs only a few lines.","They share <strong>1000003</strong>. Both keys must be replaced, and the maker must be told."],learnHtml:"Each key alone looks good. Together, they are lost. If two devices have picked the same prime, the greatest common divisor of their two numbers <strong>is</strong> this prime. That calculation is easy, even for numbers with thousands of bits.",answer:{v:"1000003"},titleHtml:"The two door readers in <code>devices.txt</code> had bad random numbers. Which prime do both keys share?"},{id:"insecure",title:"`scripts/sync.sh` fetches the users without checking the server. Repair it. Our own authority is `ca.crt`",type:"simulated_state",condition:"!has(/home/learner/review/scripts/sync.sh, /^[^#\\n]*curl [^\\n]*(-\\w*k\\b|--insecure)/m) && has(/home/learner/review/scripts/sync.sh, /^[^#\\n]*curl [^\\n]*--cacert \\S*ca\\.crt/m) && https.ok == ldap.harbourline.lab",see:{t:"Nobody checks the other side",id:"s-nobody-checks-the-other-side"},near:[{k:"if",cond:"has(/home/learner/review/scripts/sync.sh, /--cacert/) && !has(/home/learner/review/scripts/sync.sh, /^[^#\\n]*curl -k/m)",html:"Good. Now run the script, to prove that it works: <code>bash scripts/sync.sh</code>."},{k:"if",cond:"!has(/home/learner/review/scripts/sync.sh, /^[^#\\n]*curl [^\\n]*-k/m) && !has(/home/learner/review/scripts/sync.sh, /--cacert/)",html:"Without <code>-k</code>, curl refuses, because it does not know our authority. Add <code>--cacert ca.crt</code>."}],hints:["Look at <code>scripts/sync.sh</code>. <code>-k</code> must go. But without it, curl does not know the Harbourline authority.","Tell curl which authority it may trust, with <code>--cacert ca.crt</code>.","The line becomes <code>curl --cacert ca.crt -s -o users.json https://ldap.harbourline.lab/users.json</code>. Then run it: <code>bash scripts/sync.sh</code>."],learnHtml:"&quot;Will fix later (2021)&quot;. With <code>-k</code>, curl accepts every certificate, also the one of an attacker. This script fetches the list of users, so a false answer creates false users. The certificate error had a simple reason: the authority is our own.",answer:{cmds:["sed -i 's/curl -k /curl --cacert ca.crt /' scripts/sync.sh","bash scripts/sync.sh"]},titleHtml:"<code>scripts/sync.sh</code> fetches the users without checking the server. Repair it. Our own authority is <code>ca.crt</code>"},{id:"leak",title:"Somewhere under `www`, visible for the whole internet, lies a private key. Where?",type:"answer_submitted",prompt:"File",accept:["www/backup/site.key","backup/site.key","site.key","/home/learner/review/www/backup/site.key"],see:{t:"A private key in the wrong place",id:"s-a-private-key-in-the-wrong-place"},near:[{k:"ans",v:"ca.crt",html:"That is a certificate, which is public. You look for a private key."}],hints:["Search for the words that stand at the start of each private key.","<code>grep -rl &quot;PRIVATE KEY&quot; www</code>. The option <code>-l</code> prints only the names of the files.","It is <strong>www/backup/site.key</strong>."],learnHtml:"Everything under <code>www</code> is delivered to anybody who asks. Backups that somebody &quot;quickly&quot; put there are a classic. Every private key has the same first line, so you can search for it.",answer:{v:"www/backup/site.key"},titleHtml:"Somewhere under <code>www</code>, visible for the whole internet, lies a private key. Where?"},{id:"rotate",title:"Delete that key and make a new one, `private/site.key`, on P-256. Only you may read it",type:"simulated_state",condition:"gone(/home/learner/review/www/backup/site.key) && key(/home/learner/review/private/site.key, ec, P-256) && mode(/home/learner/review/private/site.key, 600) && !leakedkey(/home/learner/review/private/site.key)",see:{t:"A private key in the wrong place",id:"s-a-private-key-in-the-wrong-place"},near:[{k:"if",cond:"leakedkey(/home/learner/review/private/site.key)",html:"That is the old key in a new place. Whoever copied it still has it. Make a new one."},{k:"if",cond:"key(/home/learner/review/private/site.key, ec, P-256) && exists(/home/learner/review/www/backup/site.key)",html:"The new key is there. The old one is still online. Delete it."}],hints:["First <code>rm www/backup/site.key</code>, and <code>mkdir private</code>.","Then a new key on P-256, as in lab 11, with <code>-out private/site.key</code>.","<code>openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out private/site.key</code>. openssl makes the file readable only for you."],learnHtml:"It lay there for more than a year. Nobody knows who has a copy. Moving it to a better place would not help: this key is burnt. Make a new one, outside of <code>www</code>.",answer:{cmds:["rm www/backup/site.key","mkdir -p private","openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out private/site.key"]},titleHtml:"Delete that key and make a new one, <code>private/site.key</code>, on P-256. Only you may read it"},{id:"hash",title:"The last one is in `app.conf`: how are the passwords of the users stored? Choose a proper method",type:"simulated_state",condition:"has(/home/learner/review/app.conf, /^password_hash *= *(argon2(id)?|bcrypt|scrypt|yescrypt) *$/mi)",see:{t:"Passwords of users",id:"s-passwords-of-users"},near:[{k:"if",cond:"has(/home/learner/review/app.conf, /^password_hash *= *sha/m)",html:"SHA is not broken, but it is much too fast for passwords. Take argon2id or bcrypt."}],hints:["Open <code>app.conf</code> with <code>nano</code>. The line is <code>password_hash</code>.","Choose a method that is slow on purpose and needs memory.","<code>password_hash = argon2id</code>"],learnHtml:"You saw in lab 5 how fast bare MD5 falls. It is one word in the settings. After the change, TideBox makes a new hash for each user at the next login. The old ones should be thrown away after some weeks.",answer:{cmds:["sed -i 's/^password_hash = md5/password_hash = argon2id/' app.conf"]},titleHtml:"The last one is in <code>app.conf</code>: how are the passwords of the users stored? Choose a proper method"}],flags:[],quiz:[{id:"q1",prompt:"A private key was on a public website for one hour. What do you do?",options:["Delete the file, then everything is fine again","Protect the same key with a long password","Make a new key and call back the certificate","Move the key into a folder with another name"],correct:2,explanation:"You do not know who copied it. Robots search for such files day and night.",promptHtml:"A private key was on a public website for one hour. What do you do?",optionsHtml:["Delete the file, then everything is fine again","Protect the same key with a long password","Make a new key and call back the certificate","Move the key into a folder with another name"],explHtml:"You do not know who copied it. Robots search for such files day and night."},{id:"q2",prompt:"Why is a stream that was used twice so dangerous?",options:["The program becomes slower each time","The second message overwrites the beginning of the first one","The key gets longer with every message","XOR of both messages removes the key completely"],correct:3,explanation:"What remains is the two texts combined. If you know one, you have the other.",promptHtml:"Why is a stream that was used twice so dangerous?",optionsHtml:["The program becomes slower each time","The second message overwrites the beginning of the first one","The key gets longer with every message","XOR of both messages removes the key completely"],explHtml:"What remains is the two texts combined. If you know one, you have the other."},{id:"q3",prompt:"A colleague wants to write his own encryption, because nobody will know how it works. What do you say?",options:["Good idea, a secret method is the best protection","Good, if the key has at least 256 bits","Good, but only for small and unimportant files","Take a well-known library that others have tested"],correct:3,explanation:"Everybody can invent a cipher that he cannot break himself. This is called Schneier's law.",promptHtml:"A colleague wants to write his own encryption, because nobody will know how it works. What do you say?",optionsHtml:["Good idea, a secret method is the best protection","Good, if the key has at least 256 bits","Good, but only for small and unimportant files","Take a well-known library that others have tested"],explHtml:"Everybody can invent a cipher that he cannot break himself. This is called Schneier&#39;s law."},{id:"q4",prompt:"Where does the key of a program belong?",options:["Into the name of the server or the folder","Into the source code, where the program finds it","Into a protected file or a vault, outside the code","Into a comment, so that colleagues find it"],correct:2,explanation:"Code is copied, shared and kept forever in version control. A key in it is a key for everybody.",promptHtml:"Where does the key of a program belong?",optionsHtml:["Into the name of the server or the folder","Into the source code, where the program finds it","Into a protected file or a vault, outside the code","Into a comment, so that colleagues find it"],explHtml:"Code is copied, shared and kept forever in version control. A key in it is a key for everybody."},{id:"q5",prompt:"What is the lesson of this review?",options:["Strong methods were used in a wrong way","One review is enough for the next ten years","AES-256 was too weak for this program","Cryptography cannot protect a real company"],correct:0,explanation:"Attackers go around strong cryptography. So check keys, modes, random numbers and settings first.",promptHtml:"What is the lesson of this review?",optionsHtml:["Strong methods were used in a wrong way","One review is enough for the next ten years","AES-256 was too weak for this program","Cryptography cannot protect a real company"],explHtml:"Attackers go around strong cryptography. So check keys, modes, random numbers and settings first."}],groups:[{title:"Secrets in plain sight",checks:["conf","hard","move"]},{title:"Broken by habit",checks:["stream","own","salt"]},{title:"Bad keys",checks:["small","shared"]},{title:"Repair the rest",checks:["insecure","leak","rotate","hash"]}],walk:`<ol>
<li><code>echo S2VscC1BbmNob3ItMjAyNA== | base64 -d</code>: Kelp-Anchor-2024</li>
<li><code>grep -rnEi &quot;key|secret|token&quot; scripts</code>: deploy.sh</li>
<li>Write the key into ~/.tidebox.key, mode 600, and change the line in the script</li>
<li>Galley: b.hex, From Hex, XOR with a.hex (Hex), XOR with the text of a.txt (Text): 7719-KELP</li>
<li>Galley: message.hex, From Hex, XOR with 5e: Thursday</li>
<li>In encrypt.sh, remove <code>-nosalt</code></li>
<li><code>openssl pkey -pubin -in keys/printer.pub -noout -text</code>: 512 bits</li>
<li>RSA Bench, Shared prime: 1000003</li>
<li>In sync.sh: <code>--cacert</code> in place of <code>-k</code>, then run it</li>
<li><code>grep -rl &quot;PRIVATE KEY&quot; www</code>: www/backup/site.key</li>
<li>Delete it, and make a new key in <code>private</code></li>
<li><code>password_hash = argon2id</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Where strong cryptography fails in practice</li>
<li>How to look for these mistakes in files, scripts and keys</li>
<li>How to repair each of them</li>
</ul>
<h2 id="s-around-not-through">Around, not through</h2>
<p>Hardly any attacker breaks AES or SHA-256. They do not have to. They look for the place where somebody used a good tool in a bad way. So a review does not ask only &quot;which method?&quot;, but:</p>
<ol>
<li>Is it encryption at all?</li>
<li>Where is the key, and who can read it?</li>
<li>Where do the random numbers come from?</li>
<li>Which mode, and is anything used twice?</li>
<li>Does anybody check the other side?</li>
<li>How large and how old are the keys?</li>
</ol>
<h2 id="s-not-encrypted-at-all">Not encrypted at all</h2>
<p>Base64, hex and &quot;a little XOR&quot; are not encryption (lab 1). When a file says &quot;encrypted&quot;, try to decode it. If it works without a key, it was only written in another way.</p>
<p>A program that needs its database password at the start has a real problem: it must be able to read it. The usual answers are a file with narrow permissions, an environment variable set by the service manager, or a <strong>vault for secrets</strong> that gives the password only to this program.</p>
<h2 id="s-secrets-in-the-code">Secrets in the code</h2>
<p>A key in a script is copied with the script: to colleagues, to backups, into version control, and there it stays in the history forever. Robots search public code for such keys all the time, and use them within minutes.</p>
<pre><code>grep -rnEi &quot;key|secret|token|password&quot; scripts
</code></pre>
<p>To take a key out of a script:</p>
<pre><code>( umask 077; echo &#39;THE-KEY&#39; &gt; ~/.tidebox.key )     # new file, only for you
API_KEY=&quot;$(cat ~/.tidebox.key)&quot;                   # this line goes into the script
</code></pre>
<p>And because the old key was in the script for a long time, it should be <strong>replaced</strong> at the service that gave it out.</p>
<h2 id="s-used-twice">Used twice</h2>
<p>A stream cipher or the mode CTR makes a stream of bytes from key and nonce, and combines it with the message by XOR (lab 8). The same key and the same nonce give the same stream S again.</p>
<pre><code>C1 = A xor S
C2 = B xor S
C1 xor C2 = A xor B          the stream is gone
C1 xor C2 xor A = B          whoever knows A can read B
</code></pre>
<p>An attacker often knows one of the two messages, or can guess a part of it. So: a new nonce for each message, always. The salt of <code>openssl enc</code> does this job for you. An option such as <code>-nosalt</code>, or a fixed <code>-iv</code>, takes the protection away.</p>
<h2 id="s-our-own-cipher">Our own cipher</h2>
<p>Everybody can invent a cipher that he cannot break himself. That says something about the inventor, and nothing about the cipher. Real methods were attacked by hundreds of experts for years.</p>
<p>Home-made ciphers often have two faults. The method is weak, for example XOR with one single byte. And there is a <strong>known piece of text</strong>, such as a word at the start of each message. XOR the first byte of the message with the first letter that you know, and you hold the key.</p>
<h2 id="s-bad-keys">Bad keys</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Mistake</th>
<th>Why it hurts</th>
</tr>
</thead>
<tbody><tr>
<td>Too small</td>
<td>512-bit RSA is broken in hours</td>
</tr>
<tr>
<td>Made without good random numbers</td>
<td>Two devices can end up with the same prime</td>
</tr>
<tr>
<td>The same key everywhere</td>
<td>One stolen device opens all of them</td>
</tr>
<tr>
<td>Never replaced</td>
<td>Nobody knows any more who had it</td>
</tr>
</tbody></table></div>
<p>Shared primes are special. To factor one n is hard. But for <strong>two</strong> numbers that share a prime, the greatest common divisor finds it in a moment, no matter how large they are. In 2012, researchers collected millions of public keys from the internet and could break thousands of them in this way. Most came from small devices that made their keys right after the first start, before they had collected any randomness.</p>
<p>The tab <strong>Shared prime</strong> in the RSA Bench does this calculation.</p>
<h2 id="s-nobody-checks-the-other-side">Nobody checks the other side</h2>
<p><code>curl -k</code>, <code>verify=False</code> or &quot;trust all certificates&quot;: the certificate made trouble once, and somebody switched the check off. The connection is still encrypted, but perhaps with an attacker in the middle. Such lines carry the comment &quot;will fix later&quot;.</p>
<p>The repair is to give the program the right authority:</p>
<pre><code>curl --cacert ca.crt https://ldap.harbourline.lab/users.json
</code></pre>
<h2 id="s-a-private-key-in-the-wrong-place">A private key in the wrong place</h2>
<p>Private keys are found on web servers, in backups, in emails and in tickets. You recognise them by their first line:</p>
<pre><code>grep -rl &quot;PRIVATE KEY&quot; www
</code></pre>
<p>If a private key was public, it is burnt. Deleting is not enough. Make a new one, replace the certificate, and call the old one back.</p>
<h2 id="s-passwords-of-users">Passwords of users</h2>
<p>MD5 or a bare SHA-256 is the wrong tool for passwords, because it is fast (lab 5). Use Argon2id, or bcrypt. The old hashes are exchanged when each user logs in the next time.</p>
<h2 id="s-a-short-checklist">A short checklist</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Look for</th>
<th>Good answer</th>
</tr>
</thead>
<tbody><tr>
<td>Own methods</td>
<td>None. A known library, with its default settings</td>
</tr>
<tr>
<td>Mode</td>
<td>GCM or ChaCha20-Poly1305</td>
</tr>
<tr>
<td>Nonce, IV, salt</td>
<td>New each time, made by the library</td>
</tr>
<tr>
<td>Keys</td>
<td>From the system&#39;s generator, outside the code, replaced from time to time</td>
</tr>
<tr>
<td>Passwords</td>
<td>Argon2id or bcrypt</td>
</tr>
<tr>
<td>TLS</td>
<td>1.2 and 1.3, certificates checked</td>
</tr>
<tr>
<td>RSA, curves</td>
<td>2048 bits or more, P-256, X25519, Ed25519</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cryptographic Storage Cheat Sheet</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Secrets Management Cheat Sheet</a></li>
<li><a href="https://factorable.net/" target="_blank" rel="noopener noreferrer">Mining your Ps and Qs, the study about shared primes</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"few-keys",title:"32,767 keys for everybody",story:"In 2006, somebody tidied up a warning in the OpenSSL of Debian, and removed two lines. After that, nearly all randomness was gone. For two years, every new key was one of only 32,767. In 2008 it was noticed, and the internet changed its keys in one week.",clue:"How many keys were possible on a famous Linux system from 2006 to 2008? Calculate 2 to the power of 15, minus 1.",when:"tried(/2 *\\*\\* *15|\\b32767\\b/)",link:["The Debian key disaster","https://research.swtch.com/openssl"],clueHtml:"How many keys were possible on a famous Linux system from 2006 to 2008? Calculate 2 to the power of 15, minus 1."},{id:"venona",title:"The pads that were printed twice",story:"One-time pads cannot be broken. But during the war in 1942, a Soviet factory was in a hurry and printed 35,000 pages of its pads twice. American codebreakers noticed. They worked on it for 37 years, in secret, and read parts of about 3000 messages.",clue:"XOR the first message with itself in the Galley, or try the same in the shell: any number ^ the same number.",when:"tried(/\\$\\(\\( *(0x)?(\\w+) *\\^ *(0x)?\\2 *\\)\\)/)",link:["The Venona project","https://en.wikipedia.org/wiki/Venona_project"],clueHtml:"XOR the first message with itself in the Galley, or try the same in the shell: any number ^ the same number."},{id:"crypto-ag",title:"The best customers of the wrong shop",story:"For decades, more than 120 countries bought their cipher machines from a respected Swiss company. In 2020, reporters showed who had owned it in secret since 1970: the CIA and the German secret service. They had built the machines so that they could read along.",clue:"Would you trust a machine if you do not know who built it? Look for the word `swiss` in the review.",when:"tried(/swiss|switzerland/i)",link:["Crypto AG","https://en.wikipedia.org/wiki/Crypto_AG"],clueHtml:"Would you trust a machine if you do not know who built it? Look for the word <code>swiss</code> in the review."}]},{schema_version:1,id:"17-case-file",title:"Case file: the false invoice",summary:"A customer paid 18,400 to the wrong account, although the invoice was signed. Use everything from this module to find out how, and to stop the next one.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["case","investigation","signature","hmac","certificates","incident response"],objectives:["Combine hashes signatures and decryption in one investigation","Tell a valid signature from a trusted one","Find an account that was taken over","Close the case with a clear report"],standards:{mitre_attack:["T1566.001","T1110.002","T1070.002","T1583.001","T1657"],cwe:["CWE-347","CWE-521"],nist:["SP 800-61","SP 800-86"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto"],start:"/home/learner/case",apps:["terminal","report","galley","certview","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2544: money gone",body:"From Mary: Tidewater paid invoice 2291, but not to us. They say the invoice had a valid signature. A USB stick was found next to the printer. Everything is in the folder case. Please find out what happened.",icon:"report"},crypto:{make:[{key:"@finance",type:"ec",curve:"P-256",name:"finance-real",pub:"/home/learner/case/keys/finance.pub",age:700},{key:"@false",type:"ec",curve:"P-256",name:"finance-false",pub:"/home/learner/case/keys/finance-new.pub",age:2},{file:"/home/learner/case/keys/handbook.txt",content:`From the printed handbook for customers, 2024

The finance team of Harbourline signs every invoice.
Fingerprint of the signing key (SHA-256 of the DER form):
{{keyfp @finance}}

This key does not change without a letter on paper.
`,age:700},{file:"/home/learner/case/invoices/invoice-a.txt",content:`Harbourline Logistics, invoice 2291
Berth 4, whole year
Amount: 18,400
Please pay to account 4410-0077-12
`,age:16},{sig:"/home/learner/case/invoices/invoice-a.sig",key:"@finance",file:"/home/learner/case/invoices/invoice-a.txt",age:16},{file:"/home/learner/case/invoices/invoice-b.txt",content:`Harbourline Logistics, invoice 2291
Berth 4, whole year
Amount: 18,400
Please pay to account 9902-5531-40
`,age:2},{sig:"/home/learner/case/invoices/invoice-b.sig",key:"@false",file:"/home/learner/case/invoices/invoice-b.txt",age:2},{file:"/home/learner/case/mail/message.eml",content:`From: Lily Bright <lily@billing-harbourline.example>
To: Anna Reeve <anna@tidewater.example>
Date: Mon, 16 Nov 2026 08:05:11 +0000
Subject: Invoice 2291, corrected
MIME-Version: 1.0
Content-Type: text/plain; charset=utf-8
Content-Transfer-Encoding: base64
X-Attachments: invoice-b.txt invoice-b.sig finance-new.pub

{{b64 Dear Anna, our bank account has changed. Please pay the new invoice today. Our signing key is new as well, you find it in the attachment. If you check the signature with it, everything is fine. Best wishes, Lily}}
`,age:2},{file:"@login",content:`2026-11-15 17:02:44 login ok user=lily from=10.20.4.31
2026-11-15 17:58:02 logout user=lily
2026-11-16 01:51:09 login failed user=zoe from=198.51.100.77
2026-11-16 01:52:30 login ok user=zoe from=198.51.100.77
2026-11-16 02:14:55 download file=/finance/invoices/2291.txt user=zoe
2026-11-16 02:16:20 logout user=zoe
2026-11-16 07:58:13 login ok user=paige from=10.20.4.52
`},{file:"/home/learner/case/logs/login.log",content:`2026-11-15 17:02:44 login ok user=lily from=10.20.4.31
2026-11-15 17:58:02 logout user=lily
2026-11-16 07:58:13 login ok user=paige from=10.20.4.52
`,age:2},{file:"/home/learner/case/logs/log-server/login.log",content:`2026-11-15 17:02:44 login ok user=lily from=10.20.4.31
2026-11-15 17:58:02 logout user=lily
2026-11-16 01:51:09 login failed user=zoe from=198.51.100.77
2026-11-16 01:52:30 login ok user=zoe from=198.51.100.77
2026-11-16 02:14:55 download file=/finance/invoices/2291.txt user=zoe
2026-11-16 02:16:20 logout user=zoe
2026-11-16 07:58:13 login ok user=paige from=10.20.4.52
`,age:2},{file:"/home/learner/case/logs/mail.log",content:`2026-11-16 08:01:12 queue empty
2026-11-16 08:30:40 sent from=paige@harbourline.lab to=depot@harbourline.lab
2026-11-16 09:11:03 sent from=lily@harbourline.lab to=office@northgate.example
`,age:2},{file:"/home/learner/case/logs/door.log",content:`2026-11-15 18:01:40 door=east open card=lily
2026-11-16 07:44:09 door=east open card=paige
2026-11-17 12:20:31 door=print-room open card=visitor-3
`,age:1},{file:"/home/learner/case/logs/hmac.key",content:`b7c1f09a52e84d36
`,mode:"600",age:200},{file:"@hk",content:"b7c1f09a52e84d36"},{file:"/home/learner/case/logs/tags.txt",content:`HMAC-SHA256 of each log, made by the log server
{{hmac sha256 b7c1f09a52e84d36 @login}}  login.log
{{hmac sha256 b7c1f09a52e84d36 /home/learner/case/logs/mail.log}}  mail.log
{{hmac sha256 b7c1f09a52e84d36 /home/learner/case/logs/door.log}}  door.log
`,age:1},{pw:"/home/learner/case/accounts/users.txt",alg:"sha512crypt",users:{lily:"Moss-Violin-tide-88",paige:"rK8!wwq0-Zs",zoe:"Lighthouse7"}},{file:"/home/learner/case/stick/todo.txt",content:`- ship visit, look at the printer
- song is locked, same password as the zoe account
- buy coffee
`,age:1},{enc:"/home/learner/case/stick/song.mp3",pass:"Lighthouse7",cipher:"aes-256-cbc",text:`PLAN
1. Tidewater, invoice 2291, 18,400. Done on 16 Nov.
2. Northgate, invoice 2304, 950 each month. Send on 19 Nov.
Server: billing-harbourline.example
Wipe the login lines of the night. The other logs do not matter.
`,age:1},{bin:"/home/learner/case/stick/harbour.png",hex:"89504e470d0a1a0a0000000d4948445200000002000000020802000000fdd49a730000001349444154789c6310d1880220065100000b65011d4f1f0ee70000000049454e44ae426082",age:30},{bin:"/home/learner/case/stick/font.dat",rand:2048,age:30},{key:"@srv",type:"ec",curve:"P-256",name:"false-server"},{cert:"@srv.crt",key:"@srv",subject:"/CN=billing-harbourline.example",ca:"@quayside",cakey:"@quayside.key",san:"DNS:billing-harbourline.example,DNS:www.billing-harbourline.example",from:-3,days:90},{tls:"billing-harbourline.example",ip:"203.0.113.99",cert:"@srv.crt",key:"@srv",pages:{"/":`<h1>Harbourline billing</h1>
<p>Please sign in</p>
`}},{key:"/home/learner/case/keys/security.pem",type:"ec",curve:"P-256",name:"security-team",pub:"/home/learner/case/keys/security.pub",age:300}]},files:[{path:"/home/learner/case/ticket.txt",content:`Ticket 2544, opened by Mary Oakley on 18 November 2026

Tidewater Tools paid invoice 2291 (18,400) on 17 November. The money never arrived.
Tidewater checked the signature of the invoice before they paid. It was valid.
Yesterday, the cleaner found a USB stick next to the printer. Folder: stick (a copy).

Accounts of the file server: accounts/users.txt. You may test them, for this case only. M.O.
`,age:0},{path:"/home/learner/case/warning.txt",content:`Warning to all customers of Harbourline, 18 November 2026

False invoices are being sent in our name, from billing-harbourline.example.
Our bank account and our signing key have NOT changed.
Please compare the fingerprint of the key with the printed handbook.
`,age:0}]},report:{title:"Incident report, ticket 2544",intro:"Mary reads this out in the meeting at noon. Copy values from the evidence, and do not guess.",fields:[{label:"Which invoice is genuine?",options:["invoice-a.txt","invoice-b.txt","Both","None"],accept:["invoice-a.txt"],wrong:"Which one fits the key from the printed handbook?"},{label:"Why did Tidewater accept the false one?",options:["They did not check the signature","They checked it with a key that came in the same email","The signature method is broken","Their computer had a virus"],accept:["They checked it with a key that came in the same email"],wrong:"Read the email again. Where did they get the key?"},{label:"Which account was used to read the invoices?",placeholder:"Name",accept:["zoe"],wrong:"Compare login.log with the copy from the log server."},{label:"From which address?",placeholder:"198...",accept:["198.51.100.77"],wrong:"The deleted lines in the log show it."},{label:"How did the attacker probably get the password?",options:["It is in every word list with a small change","It was stolen from the safe","By breaking SHA-512","Lily told them"],accept:["It is in every word list with a small change"],wrong:"How did you find it yourself?"},{label:"Which log was changed to hide that?",placeholder:".log",accept:["login.log","logs/login.log"],wrong:"Which tag does not fit?"},{label:"Who is the next victim?",placeholder:"Company",accept:["northgate"],wrong:"Read the plan in the locked file."},{label:"The false server has a valid certificate. What does that prove?",options:["That it belongs to Harbourline","That the authority was hacked","Only that somebody controls that name","That the page is harmless"],accept:["Only that somebody controls that name"],wrong:"What does an authority check, and what not?"},{label:"What would have stopped it?",options:["A longer invoice","Checking the new key on another way, and a second factor for logins","A faster mail server","Encrypting the invoice"],accept:["Checking the new key on another way, and a second factor for logins"],wrong:"Two doors were open: the key, and the password."}],success:"Case closed. Northgate was warned in time, the account of Zoe is safe again, and every customer now knows where the real fingerprint is printed. Well done."},checks:[{id:"seal",title:"Before you touch the stick: write the SHA-256 hashes of its four files into `stick.sha256`, in the folder `case`",type:"simulated_state",condition:"has(/home/learner/case/stick.sha256, /^(?=[\\s\\S]*todo\\.txt)(?=[\\s\\S]*song\\.mp3)(?=[\\s\\S]*harbour\\.png)(?=[\\s\\S]*font\\.dat)([0-9a-f]{64} [ *]\\S+\\n){4}$/)",see:{t:"Evidence first",id:"s-evidence-first"},near:[{k:"if",cond:"exists(/home/learner/case/stick.sha256)",html:"The list is there, but it does not have exactly the four files of the stick. Use <code>sha256sum stick/* &gt; stick.sha256</code>."},{k:"cmd",re:"^cd stick",fl:"",html:"Write the list outside of the stick, or you change the evidence. Go back with <code>cd ..</code>."}],hints:["You know the command from lab 4. All four files are in the folder <code>stick</code>.","<code>sha256sum stick/*</code> shows four lines. Write them into a file.","<code>sha256sum stick/* &gt; stick.sha256</code>"],learnHtml:"You will open, decode and decrypt things today. Afterwards, somebody may ask whether you changed the evidence. So make its fingerprint before you do anything else. It takes ten seconds and has saved many cases.",answer:{cmds:["sha256sum stick/* > stick.sha256"]},titleHtml:"Before you touch the stick: write the SHA-256 hashes of its four files into <code>stick.sha256</code>, in the folder <code>case</code>"},{id:"mail",title:"Decode the email in `mail`. Besides the bank account, what else is new, as the writer says?",type:"answer_submitted",prompt:"The...",accept:["signing key","the signing key","key","the key","/signing key/"],see:{t:"Ask the right questions",id:"s-ask-the-right-questions"},near:[{k:"ans",v:"invoice",html:"The invoice is only the reason. What else is new, which helps the attacker with the check?"},{k:"cmd",re:"base64 -d mail\\/message\\.eml",fl:"",html:"The headers are not Base64. Cut them off: <code>tail -n +10 mail/message.eml | base64 -d</code>."}],hints:["<code>cat mail/message.eml</code>. The text begins after the empty line, in line 10.","<code>tail -n +10 mail/message.eml | base64 -d</code>","The bank account has changed, and the <strong>signing key</strong> is new as well. How convenient."],learnHtml:"The email that started it all. The text is in Base64, as the header says. That is normal for emails and no trick. Read it as Anna did. What would you have noticed?",answer:{v:"signing key"},titleHtml:"Decode the email in <code>mail</code>. Besides the bank account, what else is new, as the writer says?"},{id:"real",title:"Harbourline has used `keys/finance.pub` since 2024. Which invoice was signed with it?",type:"answer_submitted",prompt:"File",accept:["invoice-a.txt","invoice-a","a"],see:{t:"Valid is not the same as trusted",id:"s-valid-is-not-the-same-as-trusted"},near:[{k:"ans",v:"invoice-b.txt",html:"Check again, with <code>keys/finance.pub</code>. This one fails."}],hints:["<code>openssl dgst -sha256 -verify</code> needs the public key, the signature and the file, as in lab 12.","<code>openssl dgst -sha256 -verify keys/finance.pub -signature invoices/invoice-a.sig invoices/invoice-a.txt</code>, and the same with b.","Only <strong>invoice-a.txt</strong> gives Verified OK."],learnHtml:"Two invoices with the same number, and only the account is different. Each one has a signature. Take the key that Harbourline has used for two years, and check both.",answer:{v:"invoice-a.txt"},titleHtml:"Harbourline has used <code>keys/finance.pub</code> since 2024. Which invoice was signed with it?"},{id:"key",title:"The other invoice fits `keys/finance-new.pub`. Prove that this key is false: compare the fingerprints of both keys with `keys/handbook.txt`",type:"simulated_state",condition:"said(/finance-new\\.pub.*(sha256|dgst)|for .*finance/, /[0-9a-f]{64}/)",see:{t:"Valid is not the same as trusted",id:"s-valid-is-not-the-same-as-trusted"},near:[{k:"cmd",re:"^sha256sum keys\\/",fl:"",html:"That is the hash of the text file. The handbook has the hash of the DER form: <code>openssl pkey -pubin -in FILE -outform DER | sha256sum</code>."}],hints:["A fingerprint is the hash of the key in the DER form. You did this in lab 10.","<code>openssl pkey -pubin -in keys/finance-new.pub -outform DER | sha256sum</code>, and the same with finance.pub. Then <code>cat keys/handbook.txt</code>.","The old key fits the handbook. The new one does not, so it is false."],learnHtml:"Now do what Tidewater did, and check invoice b with the new key. &quot;Verified OK&quot;. So their check was not wrong. Their key was. The printed handbook shows the only fingerprint that counts.",answer:{cmds:["cat keys/handbook.txt","openssl pkey -pubin -in keys/finance.pub -outform DER | sha256sum","openssl pkey -pubin -in keys/finance-new.pub -outform DER | sha256sum"]},titleHtml:"The other invoice fits <code>keys/finance-new.pub</code>. Prove that this key is false: compare the fingerprints of both keys with <code>keys/handbook.txt</code>"},{id:"tags",title:"The log server made an HMAC of each log. Which of the three logs in `logs` was changed afterwards?",type:"answer_submitted",prompt:"File",accept:["login.log","login","logs/login.log"],see:{t:"Logs that were changed",id:"s-logs-that-were-changed"},near:[{k:"ans",v:"mail.log",html:"Compare again. This one is unchanged."},{k:"ans",v:"door.log",html:"Compare again. This one is unchanged."},{k:"cmd",re:"^sha256sum logs",fl:"",html:"These are plain hashes. The log server used an HMAC, with the key in <code>logs/hmac.key</code>."}],hints:["The tags are in <code>logs/tags.txt</code>, the key is in <code>logs/hmac.key</code>.","<code>openssl dgst -sha256 -hmac &quot;$(cat logs/hmac.key)&quot; logs/*.log</code> calculates all three. Compare.","The tag of <strong>login.log</strong> does not fit."],learnHtml:"How did the attacker know the details of invoice 2291? Somebody must have read it. The logs should say who. But first find out whether you can believe the logs.",answer:{v:"login.log"},titleHtml:"The log server made an HMAC of each log. Which of the three logs in <code>logs</code> was changed afterwards?"},{id:"account",title:"Compare that log with the copy in `logs/log-server`. Which account appears only in the copy?",type:"answer_submitted",prompt:"Account",accept:["zoe"],see:{t:"Logs that were changed",id:"s-logs-that-were-changed"},near:[{k:"ans",v:"lily",html:"She is in both files. Who is only in the copy?"},{k:"ans",v:"paige",html:"She is in both files. Who is only in the copy?"}],hints:["The tool for differences between two files is <code>diff</code>.","<code>diff logs/login.log logs/log-server/login.log</code>","Four lines are missing, all about <strong>zoe</strong>, in the middle of the night, from a foreign address."],learnHtml:"The log server has its own copy, and nobody could delete anything there. What was so important that it had to disappear?",answer:{v:"zoe"},titleHtml:"Compare that log with the copy in <code>logs/log-server</code>. Which account appears only in the copy?"},{id:"crack",title:"How did they get in? Test the passwords in `accounts/users.txt`, with rules. What is the password of that account?",type:"answer_submitted",prompt:"Password",accept:["Lighthouse7"],see:{t:"Ask the right questions",id:"s-ask-the-right-questions"},near:[{k:"ans",v:"lighthouse",html:"Nearly. The rules changed it a little. Look at the output again."},{k:"cmd",re:"^john --wordlist\\S* accounts",fl:"",html:"The plain word list does not find it. Add <code>--rules</code>."}],hints:["<code>john</code> with a word list and the rules, as in lab 5. The list is <code>/usr/share/john/password.lst</code>.","<code>john --wordlist=/usr/share/john/password.lst --rules accounts/users.txt</code>","zoe had <strong>Lighthouse7</strong>. A word from every list, a capital, a digit."],learnHtml:"The log shows one wrong try, and then the right password. So the attacker did not guess for hours. The password must have been very easy to guess, or known from somewhere else. The ticket allows you to test it.",answer:{v:"Lighthouse7"},titleHtml:"How did they get in? Test the passwords in <code>accounts/users.txt</code>, with rules. What is the password of that account?"},{id:"hidden",title:"One file on the stick is not what its name says. It was made by `openssl enc`. Which one?",type:"answer_submitted",prompt:"File",accept:["song.mp3","song","stick/song.mp3"],see:{t:"Ask the right questions",id:"s-ask-the-right-questions"},near:[{k:"ans",v:"font.dat",html:"It looks like noise too, but it does not begin with &quot;Salted__&quot;."},{k:"ans",v:"harbour.png",html:"That is a real picture."}],hints:["Let <code>file stick/*</code> look at them, or read the first bytes yourself.","<code>head -c 8 stick/song.mp3</code>","<strong>song.mp3</strong> begins with &quot;Salted__&quot;."],learnHtml:"Four files: a list, a picture, a font and a song. Names prove nothing. One of them begins with the eight letters that you saw in lab 7. Files made by <code>openssl enc</code> always do.",answer:{v:"song.mp3"},titleHtml:"One file on the stick is not what its name says. It was made by <code>openssl enc</code>. Which one?"},{id:"open",title:"Open it. `todo.txt` tells you which password was used. Who is the next victim?",type:"answer_submitted",prompt:"Company",accept:["northgate"],see:{t:"Ask the right questions",id:"s-ask-the-right-questions"},near:[{k:"ans",v:"tidewater",html:"That one is done already. Who comes next?"},{k:"cmd",re:"^openssl enc -d (?!.*-pbkdf2).*song",fl:"",html:"Try it with <code>-pbkdf2</code>."}],hints:["&quot;Same password as the zoe account&quot;.","<code>openssl enc -d -aes-256-cbc -pbkdf2 -in stick/song.mp3</code>, and then the password Lighthouse7.","The plan says: next is <strong>Northgate</strong>, on 19 November. That is tomorrow. Call them now."],learnHtml:"Now read <code>todo.txt</code>. The owner of the stick was lazy, and used a password that you have already found. Attackers make the same mistakes as everybody else.",answer:{v:"northgate"},titleHtml:"Open it. <code>todo.txt</code> tells you which password was used. Who is the next victim?"},{id:"server",title:"Look at the certificate of the false server, `billing-harbourline.example`. On which day was it issued?",type:"answer_submitted",prompt:"Day and month",accept:["/^(notBefore=)?Nov +15( [\\d:]+)?( 2026)?( GMT)?$/","15 nov","nov 15","15 november","november 15","15 nov 2026","nov 15 2026","2026-11-15","15 november 2026"],see:{t:"Valid is not the same as trusted",id:"s-valid-is-not-the-same-as-trusted"},near:[{k:"ans",v:"13 feb",html:"That is the end. When does it begin?"}],hints:["Fetch it with <code>openssl s_client -connect billing-harbourline.example:443</code>, and read the dates with <code>openssl x509</code>.","<code>openssl s_client -connect billing-harbourline.example:443 &lt;/dev/null 2&gt;/dev/null | openssl x509 -noout -dates</code>. Or use the Certificate Viewer.","It was issued on <strong>15 Nov</strong> 2026, one day before the email."],learnHtml:"The plan names a server. It has a certificate from a real authority, and browsers show a padlock. The certificate also tells you when the attacker prepared this. Every public certificate leaves such a trace.",answer:{v:"15 nov"},titleHtml:"Look at the certificate of the false server, <code>billing-harbourline.example</code>. On which day was it issued?"},{id:"warn",title:"Warn the customers. Sign `warning.txt` with `keys/security.pem`, as `warning.sig`",type:"simulated_state",condition:"sigok(/home/learner/case/warning.sig, /home/learner/case/warning.txt, /home/learner/case/keys/security.pub)",see:{t:"After the analysis",id:"s-after-the-analysis"},near:[{k:"if",cond:"exists(/home/learner/case/warning.sig)",html:"The signature does not fit. Is it made with <code>security.pem</code>, over <code>warning.txt</code>?"}],hints:["Sign it as you did in lab 12, with <code>keys/security.pem</code>.","<code>openssl dgst -sha256 -sign keys/security.pem -out warning.sig warning.txt</code>","Check it yourself before you send it: <code>openssl dgst -sha256 -verify keys/security.pub -signature warning.sig warning.txt</code>."],learnHtml:"Harbourline must warn its customers. But why should they believe this message more than the last one? Because it is signed with the key of the security team, whose fingerprint is in the handbook as well.",answer:{cmds:["openssl dgst -sha256 -sign keys/security.pem -out warning.sig warning.txt","openssl dgst -sha256 -verify keys/security.pub -signature warning.sig warning.txt"]},titleHtml:"Warn the customers. Sign <code>warning.txt</code> with <code>keys/security.pem</code>, as <code>warning.sig</code>"},{id:"reset",title:"Zoe needs a new password. Make a random one with at least 16 characters, and store only its Argon2id hash in `accounts/zoe.new`",type:"simulated_state",condition:"has(/home/learner/case/accounts/zoe.new, /^\\s*(zoe:)?\\$argon2id\\$v=19\\$m=\\d{5,},t=\\d+,p=\\d+\\$\\S+\\$\\S+\\s*$/)",see:{t:"After the analysis",id:"s-after-the-analysis"},near:[{k:"if",cond:"has(/home/learner/case/accounts/zoe.new, /Encoded:/)",html:"This is the long output. Add <code>-e</code>, so that only the hash is stored."},{k:"if",cond:"has(/home/learner/case/accounts/zoe.new, /\\$argon2i\\$/)",html:"That is Argon2i. Add <code>-id</code>."}],hints:["First the password: <code>openssl rand -base64 18</code> prints 24 random characters.","Then hash it, as in lab 5: <code>echo -n &quot;THE-PASSWORD&quot; | argon2 &quot;$(openssl rand -hex 8)&quot; -id -t 3 -m 16 -e</code>.","Write the result into the file, with <code>&gt; accounts/zoe.new</code> at the end."],learnHtml:"Zoe did nothing evil, she only had a bad password. Give her a random one, from the generator of the system. Tell it to her on the phone. The server gets only the hash, and a slow one.",answer:{cmds:['p=$(openssl rand -base64 18); echo "For Zoe, on the phone: $p"; echo -n "$p" | argon2 "$(openssl rand -hex 8)" -id -t 3 -m 16 -e > accounts/zoe.new']},titleHtml:"Zoe needs a new password. Make a random one with at least 16 characters, and store only its Argon2id hash in <code>accounts/zoe.new</code>"},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",see:{t:"After the analysis",id:"s-after-the-analysis"},near:[{k:"if",cond:"app(report) && !report.ok",html:"Fields with a red border do not fit the evidence. The text under each one says where to look."}],hints:["Open <strong>Incident Report</strong> on the desktop. It checks each field and tells you where to look again.","The address is in the deleted lines of the log. The next victim is in the plan.","invoice-a.txt, the key came in the same email, zoe, 198.51.100.77, a word list with a small change, login.log, Northgate, only control of the name, check the key on another way and use a second factor."],learnHtml:"Now write it down. Mary needs facts that she can read out. Every answer is somewhere in your terminal. If you are not sure, go back and look. A guess in a report is worse than a gap.",answer:{steps:["invoice-a.txt, the key came in the same email, zoe, 198.51.100.77, a word list with a small change, login.log, Northgate, only control of the name, check the key on another way and use a second factor."]},titleHtml:"Submit the incident report"}],flags:[],quiz:[{id:"q1",prompt:"The false invoice had a valid signature. What went wrong?",options:["Somebody has broken ECDSA with a fast computer","They checked it with the attacker's own public key","The invoice was too short for a signature","The signature was made with MD5"],correct:1,explanation:"A signature is only as good as the reason why you trust the key. A key in the same email proves nothing.",promptHtml:"The false invoice had a valid signature. What went wrong?",optionsHtml:["Somebody has broken ECDSA with a fast computer","They checked it with the attacker&#39;s own public key","The invoice was too short for a signature","The signature was made with MD5"],explHtml:"A signature is only as good as the reason why you trust the key. A key in the same email proves nothing."},{id:"q2",prompt:"Why did you make hashes of the stick first?",options:["To have a backup if the stick breaks","To find out whether it has a virus on it","To encrypt it, so that nobody else can read it","To prove later that you changed nothing"],correct:3,explanation:"This is part of the chain of custody. In a real case, you also work only on a copy.",promptHtml:"Why did you make hashes of the stick first?",optionsHtml:["To have a backup if the stick breaks","To find out whether it has a virus on it","To encrypt it, so that nobody else can read it","To prove later that you changed nothing"],explHtml:"This is part of the chain of custody. In a real case, you also work only on a copy."},{id:"q3",prompt:"Why could the attacker not repair the tags of the logs?",options:["He did not know how SHA-256 works","The logs were too large for his computer","A tag can be written only once","He did not have the key of the log server"],correct:3,explanation:"Send logs to another machine at once. What is there, an intruder on the first machine cannot delete.",promptHtml:"Why could the attacker not repair the tags of the logs?",optionsHtml:["He did not know how SHA-256 works","The logs were too large for his computer","A tag can be written only once","He did not have the key of the log server"],explHtml:"Send logs to another machine at once. What is there, an intruder on the first machine cannot delete."},{id:"q4",prompt:"The false website shows a padlock. What do you tell the customers?",options:["The padlock is only a picture on the page","Then the page must be ours, you can sign in","A padlock means nothing, please ignore it","It shows a private connection, not an honest owner"],correct:3,explanation:"Anybody gets a certificate for a name that he controls. billing-harbourline.example is not harbourline.lab.",promptHtml:"The false website shows a padlock. What do you tell the customers?",optionsHtml:["The padlock is only a picture on the page","Then the page must be ours, you can sign in","A padlock means nothing, please ignore it","It shows a private connection, not an honest owner"],explHtml:"Anybody gets a certificate for a name that he controls. billing-harbourline.example is not harbourline.lab."},{id:"q5",prompt:"Somebody uses the same password in two places. Why is that a problem?",options:["The law forbids it for companies","The hash becomes shorter each time it is used","It is a problem only for administrators","If one place leaks it, the other one is open too"],correct:3,explanation:"Attackers try leaked passwords everywhere. A password manager and a second factor end this game.",promptHtml:"Somebody uses the same password in two places. Why is that a problem?",optionsHtml:["The law forbids it for companies","The hash becomes shorter each time it is used","It is a problem only for administrators","If one place leaks it, the other one is open too"],explHtml:"Attackers try leaked passwords everywhere. A password manager and a second factor end this game."}],groups:[{title:"Look, do not touch",checks:["seal","mail"]},{title:"The signature",checks:["real","key"]},{title:"The night of 16 November",checks:["tags","account","crack"]},{title:"The stick",checks:["hidden","open","server"]},{title:"Close the doors",checks:["warn","reset","rep"]}],walk:`<ol>
<li><code>sha256sum stick/* &gt; stick.sha256</code></li>
<li><code>tail -n +10 mail/message.eml | base64 -d</code>: a new signing key</li>
<li><code>openssl dgst -sha256 -verify keys/finance.pub -signature invoices/invoice-a.sig invoices/invoice-a.txt</code>: OK</li>
<li>Compare the fingerprints of both keys with keys/handbook.txt</li>
<li>HMAC of the logs, compare with logs/tags.txt: login.log</li>
<li><code>diff logs/login.log logs/log-server/login.log</code>: zoe</li>
<li><code>john --wordlist=/usr/share/john/password.lst --rules accounts/users.txt</code>: Lighthouse7</li>
<li><code>file stick/*</code>: song.mp3</li>
<li><code>openssl enc -d -aes-256-cbc -pbkdf2 -in stick/song.mp3</code>: Northgate</li>
<li><code>openssl s_client -connect billing-harbourline.example:443 &lt;/dev/null 2&gt;/dev/null | openssl x509 -noout -dates</code>: 15 November</li>
<li><code>openssl dgst -sha256 -sign keys/security.pem -out warning.sig warning.txt</code></li>
<li><code>openssl rand -base64 18</code>, then argon2 into accounts/zoe.new</li>
<li>Fill in the report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to use the tools of this module together, on one real question</li>
<li>How to handle evidence</li>
<li>Why a valid signature can still be a lie</li>
<li>How to write a report that others can use</li>
</ul>
<h2 id="s-the-case">The case</h2>
<p>Read <code>ticket.txt</code> first. A customer paid 18,400 to the wrong account. The invoice was signed, and the signature was valid. You have the email, two invoices, some keys, the logs, a copy of a USB stick and the accounts of the file server.</p>
<p>There is no new tool in this lab. The question is which one to use, and in which order.</p>
<h2 id="s-evidence-first">Evidence first</h2>
<p>Before you open anything, make a <strong>hash</strong> of every piece of evidence. If somebody asks later whether you changed something, you calculate the hashes again and show that they are equal.</p>
<pre><code>sha256sum stick/* &gt; stick.sha256
</code></pre>
<p>In a real case:</p>
<ul>
<li>work on a <strong>copy</strong>, never on the original</li>
<li>write down who had what, and when. This is the <strong>chain of custody</strong></li>
<li>write down each command that you use, with the time</li>
<li>stay within the permission that you have. Here, the ticket allows you to test the accounts</li>
</ul>
<h2 id="s-ask-the-right-questions">Ask the right questions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Tool</th>
<th>Lab</th>
</tr>
</thead>
<tbody><tr>
<td>What does this strange text say?</td>
<td><code>base64 -d</code>, Galley</td>
<td>1</td>
</tr>
<tr>
<td>Was this file changed?</td>
<td><code>sha256sum</code>, HMAC</td>
<td>4, 6</td>
</tr>
<tr>
<td>Is this password weak?</td>
<td><code>john --wordlist=LIST --rules</code></td>
<td>5</td>
</tr>
<tr>
<td>What kind of file is it really?</td>
<td><code>file</code>, <code>xxd</code>, <code>head -c 8</code></td>
<td>1, 7</td>
</tr>
<tr>
<td>Can I open it?</td>
<td><code>openssl enc -d</code></td>
<td>7</td>
</tr>
<tr>
<td>Who signed it?</td>
<td><code>openssl dgst -verify</code></td>
<td>12</td>
</tr>
<tr>
<td>Is it the right key?</td>
<td>Fingerprint, <code>sha256sum</code> of the DER form</td>
<td>10, 12</td>
</tr>
<tr>
<td>Who runs this server, and since when?</td>
<td><code>openssl s_client</code>, <code>openssl x509</code></td>
<td>13, 14</td>
</tr>
</tbody></table></div>
<h2 id="s-valid-is-not-the-same-as-trusted">Valid is not the same as trusted</h2>
<p>A signature check answers one question: does this file fit this public key? It does not answer: whose key is it?</p>
<p>The attacker made a key pair, signed the false invoice, and sent the public key along. The check says <code>Verified OK</code>, and it is right. The mistake was made before: a key that comes in the same message as the signature proves nothing.</p>
<p>Compare the fingerprint with a source that the attacker does not control. Here, it is the printed handbook:</p>
<pre><code>openssl pkey -pubin -in keys/finance.pub -outform DER | sha256sum
</code></pre>
<p>The same is true for the padlock of a website. A certificate says that somebody controls a <strong>name</strong>. <code>billing-harbourline.example</code> is a name that anybody can buy.</p>
<h2 id="s-logs-that-were-changed">Logs that were changed</h2>
<p>An intruder who becomes powerful enough deletes the lines about himself. So a good system sends each log line to another server at once. That server also makes an <strong>HMAC</strong> of each log. The intruder does not have the key, so he cannot make a new tag for the changed log.</p>
<pre><code>openssl dgst -sha256 -hmac &quot;$(cat logs/hmac.key)&quot; logs/*.log
diff logs/login.log logs/log-server/login.log
</code></pre>
<p><code>diff</code> shows the lines that are different. A <code>&gt;</code> stands before lines that are only in the second file.</p>
<h2 id="s-after-the-analysis">After the analysis</h2>
<p>Finding out is half of the work. Then you act:</p>
<ol>
<li><strong>Contain</strong>: close the account, warn the next victim.</li>
<li><strong>Repair</strong>: a new password, stored in the right way, and a second factor.</li>
<li><strong>Tell</strong>: a warning that people can check. Sign it, so that nobody can fake this one too.</li>
<li><strong>Learn</strong>: which small change would have stopped the attack?</li>
</ol>
<p>A report is short, and says what you know, how you know it, and what you do not know.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61, incident response</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86, forensics in incident response</a></li>
<li><a href="https://www.ic3.gov/PSA/2024/PSA240911" target="_blank" rel="noopener noreferrer">IC3 of the FBI: business email compromise</a></li>
</ul>
`,module:"20-cryptography",rabbits:[{id:"crossword-test",title:"A job for people who like crosswords",story:"During the war, a London newspaper was asked to hold a crossword competition. Some of those who did well were then asked, very quietly, whether they would like to do a particular kind of work for their country. They became codebreakers at Bletchley Park.",clue:"Where did the British codebreakers of the war work? Bletchley... say the full name.",when:"tried(/bletchley/i)",link:["Bletchley Park","https://en.wikipedia.org/wiki/Bletchley_Park"],clueHtml:"Where did the British codebreakers of the war work? Bletchley... say the full name."},{id:"printed-code",title:"The program that was exported as a book",story:"In 1991, Phil Zimmermann gave PGP away, encryption for everybody. The government of the United States investigated him for exporting weapons. So the source code was printed as a book. A book was not a weapon. In Europe, volunteers scanned it, page by page.",clue:"Read the case, and the letters PGP. Where are they in the manual? Try `man gpg`.",when:"man(gpg)",link:["Pretty Good Privacy","https://en.wikipedia.org/wiki/Pretty_Good_Privacy"],clueHtml:"Read the case, and the letters PGP. Where are they in the manual? Try <code>man gpg</code>."},{id:"sculpture",title:"The secret in the courtyard",story:"In front of the CIA stands a sculpture made of copper, with about 1800 letters cut into it. It is called Kryptos, and was put there in 1990. Codebreakers solved three of its four parts. The last one, with 97 letters, kept them busy for more than 30 years.",clue:"Kryptos is Greek for hidden. Say the word.",when:"tried(/kryptos/i)",link:["Kryptos","https://en.wikipedia.org/wiki/Kryptos"],clueHtml:"Kryptos is Greek for hidden. Say the word."}]}]};export{o as default};
