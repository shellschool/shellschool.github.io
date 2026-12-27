import{a as T,d as P,e as z,f as I,h as R,i as Y,m as S,s as W,t as V,v as E,w as $,y as q}from"./chunk.ZKNAJVJ4.js";var ge=["Getting around","Files and folders","Reading files","Editing","Searching","Text processing","Permissions and users","Processes and jobs","Shell and scripting","Archives","Packages","Network","Services and logs","Accounts and access","Remote access","Disks","System info","Help"],oe=String.raw`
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
ps|list processes|ps [option]...|aux~every process, with CPU and memory;-ef~every process, with its parent (PPID);-u USER~only one user;-p PID~only this process;-C NAME~only programs with this name;-eo COLUMNS~choose the columns: pid, user, comm, %cpu, rss, stat;--sort=-%cpu~busiest first|ps aux~Everything that is running;ps aux --sort=-%cpu | head -5~The busiest five;ps -ef | grep ssh~Find one by name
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
ionice|decide who may use the disk first|ionice [option]... [command]|-c 3~the class idle, only when nobody else needs the disk;-c 2~normal;-p PID~a running program|sudo ionice -c 3 -p 4711~A quiet backup;ionice -c 3 ./copy.sh~Start it politely
strace|show what a program asks the kernel|strace [option]... command|-p PID~a program that is already running;-f~also programs that it starts;-e trace=file~only about files|sudo strace -p 4711~Why does it hang? Stop with Ctrl+C;strace cat notes.txt~Which files does it open?
ulimit|show or set limits of this shell|ulimit [option] [number]|-a~all limits;-n~number of open files|ulimit -a~All of them;ulimit -n 4096~Allow more open files
nproc|print the number of processor cores|nproc||nproc~Compare it with the load average
#Shell and scripting
echo|print text|echo [option]... [text]...|-n~no new line at the end;-e~understand \n and \t|echo "Hello, $USER"~Double quotes expand variables;echo '$USER'~Single quotes do not
printf|print text in an exact format|printf format [value]...|%s~text;%d~whole number;%-10s~pad to 10 columns|printf '%-10s %5d\n' logs 42~Neat columns
export|give a variable to the programs you start|export NAME[=value]||export EDITOR=vim~Child programs can now see it;export PATH="$HOME/bin:$PATH"~Add a folder to the search path
declare|set variables and their attributes|declare [-aAilrux] [-p] [name[=value]]...|-a~an indexed array;-A~an associative array, with text as keys;-i~an integer: assignments are calculated;-r~read-only;-x~export it;-l~store in lower case;-u~store in upper case;-p~print the variable the way bash would recreate it;-f~print functions|declare -A owner=([web01]=Paige)~A table from host to person;declare -i n=2*8~n is 16;declare -p owner~Show a variable exactly
local|make a variable that only lives inside a function|local [option] name[=value]...|-a~an array;-r~read-only|f() { local tmp="$1"; }~tmp vanishes when f returns
readonly|make a variable that cannot change|readonly name[=value]...|-p~list read-only variables|readonly LOG=/var/log/app.log~Protect a setting from a typo later
getopts|read options like -v or -f file in a script|getopts optstring name [arg...]|:~at the start: report errors yourself through name;a:~a colon after a letter: the option takes a value in $OPTARG|while getopts "vf:" o; do case $o in v) v=1;; f) file=$OPTARG;; esac; done~The usual loop;shift $((OPTIND - 1))~Drop the options, keep the rest
trap|run a command when the script ends or gets a signal|trap [command] signal...|EXIT~when the script ends, for any reason;ERR~after a command fails;INT~when stopped with Ctrl+C;TERM~when stopped with kill;-~reset to normal;-p~list the traps|trap 'rm -f "$tmp"' EXIT~Always clean up a temporary file;trap 'echo "stopped"; exit 1' INT~React to Ctrl+C
let|calculate with whole numbers|let expression...||let n=n+1~Same as (( n++ ));let "a = 4 * 5"~Quote it when it has spaces
mapfile|read lines into an array|mapfile [-t] [-n count] [-d delim] array|-t~remove the new line at the end of each line;-n N~only the first N lines|mapfile -t hosts < servers.txt~One host per element;mapfile -t L < <(grep -c x *.log)~The output of a command
readarray|another name for mapfile|readarray [-t] array||readarray -t lines < file~One line per element
shopt|switch shell options on and off|shopt [-s|-u] [option]...|-s~switch on;-u~switch off;nullglob~a pattern that matches nothing becomes nothing;nocasematch~ignore case in [[ == ]] and case;dotglob~patterns also match hidden files|shopt -s nullglob~Loops over *.log are safe when there are none
exec|replace the shell with a command|exec command [arg]...||exec bash~Start a fresh shell in the same window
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
apt-cache|ask about packages, without changing anything|apt-cache [action] [package]|policy NAME~which versions exist, and from where;depends NAME~what it needs;rdepends NAME~who needs it;search WORD~find packages|apt-cache policy nginx~Installed and newest version
apt-mark|hold packages back from updates|apt-mark [action] [package]|hold NAME~never update it;unhold NAME~update it again;showhold~list them;auto NAME~may be removed when nobody needs it;manual NAME~you want it yourself|sudo apt-mark hold postgresql-16~Keep this version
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
netplan|network settings that survive a restart|netplan [action]|apply~use the files in /etc/netplan;try~use them, and go back if you do not confirm;generate~only check them;get~show the settings|sudo netplan try~The safe way, for servers far away;sudo netplan apply~Use the settings
resolvectl|show and test DNS settings|resolvectl [action]|status~which DNS servers are used;query NAME~ask for an address;flush-caches~forget old answers|resolvectl~Which DNS server do I use?;resolvectl query web01~Test one name
ufw|a simple firewall|ufw [action]|enable~switch it on;disable~switch it off;status verbose~show the rules;status numbered~with numbers, for deleting;allow PORT~let connections in;deny PORT~forbid them;limit PORT~block addresses that try too often;delete RULE~remove a rule|sudo ufw allow ssh~Always first!;sudo ufw enable~Then switch it on;sudo ufw allow from 10.20.4.60 to any port 3306~Only for one address
telnet|connect without encryption|telnet host [port]||telnet web01 80~Is this port open? Never log in with it
#Services and logs
systemctl|start, stop and inspect services|systemctl [option]... command [unit]...|--now~with enable or disable, also start or stop it;--failed~list units that failed;--type=service~only services;--no-pager~print everything at once|systemctl status nginx~Is it running? What did it say last?;systemctl restart nginx~Stop and start;systemctl enable --now nginx~Start now and at every boot;systemctl --failed~What is broken?;systemctl daemon-reload~Read changed unit files again
service|the older way to control a service|service name command||service nginx status~Same as systemctl status nginx
systemd-analyze|check unit files, timers and start-up time|systemd-analyze command [argument]||systemd-analyze verify /etc/systemd/system/app.service~Find mistakes in a unit file;systemd-analyze calendar "Mon 08:00"~When will this timer run?;systemd-analyze blame~What slows down the boot?
journalctl|read the system journal|journalctl [option]...|-u UNIT~only this service;-p LEVEL~only this level and worse, like err or warning;-n N~the newest N lines;-f~follow new lines;-b~since the last boot, -b -1 is the boot before;-k~only the kernel;-g WORD~only lines that match;-o FORMAT~short-iso, json, cat;-r~newest first;-x~add explanations;--since TEXT~from this time;--until TEXT~up to this time;--disk-usage~how big is the journal?;--vacuum-size=SIZE~delete old entries;--list-boots~every start of this computer|journalctl -u ssh -n 20~The last 20 lines from ssh;journalctl -p err --since today~Errors since midnight;journalctl -u nginx -f~Watch it live;journalctl -b -1 -n 30~The last words before the restart
logger|write a line into the log|logger [option]... message|-t TAG~the name in front of the message;-p FACILITY.LEVEL~like user.err or local3.info|logger -t backup "finished"~A script can leave a note
logrotate|move full log files out of the way|logrotate [option] config|-d~only say what would happen;-f~do it now;-v~explain every step|logrotate -d /etc/logrotate.d/nginx~Test a rule safely
dmesg|show messages from the kernel|dmesg [option]|-T~readable times;-l LEVEL~only these levels, like err,warn|sudo dmesg -T~Disks, network cards, memory problems
crontab|edit your scheduled jobs|crontab [option]|-e~edit;-l~list;-r~remove all of them;-u USER~somebody else, as root|crontab -e~Open your schedule in an editor;crontab -l~What have I planned?
run-parts|run every script in a folder|run-parts [option] folder|--test~only list what would run|run-parts --test /etc/cron.daily~Which daily scripts really run?
at|run something once, later|at time|-f FILE~take the commands from a file;-l~list, like atq;-d N~remove, like atrm|echo "sync.sh" | at 22:00~Tonight at ten;at now + 5 minutes~Type the commands, then Ctrl+D
atq|list the jobs waiting in at|atq||atq~What is planned?
atrm|remove a job from at|atrm number||atrm 7~Forget job 7
timedatectl|show and set the time zone and clock|timedatectl [command]||timedatectl~Is the clock synchronised?;sudo timedatectl set-timezone Asia/Kolkata~Change the time zone
hostnamectl|show and set the name of the computer|hostnamectl [command]||hostnamectl~Name, system and kernel
nginx|web server, and a checker for its own configuration|nginx [option]|-t~test the configuration;-v~show the version|sudo nginx -t~Always run this before a reload
auditctl|control the audit rules of the kernel|auditctl [option]...|-l~list the rules;-w PATH~watch a file;-p wa~writing and changes of attributes;-k NAME~a name for searching;-D~delete all rules|sudo auditctl -l~What is watched?;sudo auditctl -w /etc/passwd -p wa -k accounts~Until the next restart
augenrules|load the audit rules from the files|augenrules [option]|--load~read /etc/audit/rules.d|sudo augenrules --load~After you changed a file there
ausearch|search the audit log|ausearch [option]...|-k NAME~by the name of the rule;-f PATH~by file;-i~names instead of numbers|sudo ausearch -k accounts -i~Who changed the accounts?
#Accounts and access
useradd|create an account|useradd [option]... name|-m~create the home folder;-s SHELL~login shell;-G GROUPS~extra groups;-r~a system account for a service;-e DATE~stops working on this day;-c TEXT~full name|useradd -m -s /bin/bash -G analysts mary~A normal account;useradd -r -s /usr/sbin/nologin svc-app~For a service, nobody can log in
adduser|create an account and ask for the details|adduser name [group]||adduser mary~Asks for a password and a name;adduser mary analysts~Add mary to a group
usermod|change an account|usermod [option]... name|-aG GROUPS~add to groups and keep the others;-L~lock the password;-U~unlock it;-s SHELL~change the shell;-e DATE~account ends on this day|usermod -aG sudo mary~The -a matters: without it, all other groups are lost;usermod -L martin~Lock the password
userdel|delete an account|userdel [option] name|-r~also delete the home folder|userdel -r tempuser~Account and files
groupadd|create a group|groupadd name||groupadd project~A new team
groupdel|delete a group|groupdel name||groupdel project~The files keep the number
gpasswd|add or remove group members|gpasswd option group|-a USER~add;-d USER~remove|gpasswd -d martin sudo~Take martin out of sudo
chage|control when passwords and accounts expire|chage [option]... name|-l~show;-E DATE~account ends;-M DAYS~password lasts this long;-d 0~must choose a new password at the next login|chage -l mary~What applies to mary?
chpasswd|set many passwords at once|chpasswd||echo "mary:New-Pass-42" | chpasswd~From a script
getent|look something up in a system list|getent list [name]||getent passwd mary~One account;getent group analysts~Who is in the group?
visudo|edit the sudo rules safely|visudo [option]|-c~check only;-f FILE~another file, like one in /etc/sudoers.d|visudo -f /etc/sudoers.d/mary~Checks the rules before it saves;visudo -c~Are all files correct?
setfacl|give one more person access to a file|setfacl option file|-m u:NAME:rw~add a person;-m g:NAME:r~add a group;-x u:NAME~remove;-b~remove all extras;-R~all files inside|setfacl -m u:paige:r report.txt~paige may read it, nothing else changes
getfacl|show the extra permissions of a file|getfacl file||getfacl report.txt~Look for this when ls shows a +
fail2ban-client|block addresses that guess passwords|fail2ban-client [action]|status~which jails are active;status sshd~who is blocked;set sshd unbanip ADDRESS~let somebody in again;set sshd banip ADDRESS~block an address;reload~read the settings again|sudo fail2ban-client status sshd~The list of blocked addresses
lynis|check how safe a computer is|lynis audit system|--quick~do not wait for a key|sudo lynis audit system~Look for the hardening index at the end
gpg|encrypt and decrypt files|gpg [option]... [file]|-c~encrypt with a passphrase;-d~decrypt;-o FILE~where the result goes|gpg -c backup.tar.gz~Makes backup.tar.gz.gpg;gpg -o backup.tar.gz -d backup.tar.gz.gpg~Open it again
#Remote access
ssh-keygen|make and manage SSH keys|ssh-keygen [option]...|-t TYPE~ed25519 is a good choice;-C TEXT~a comment;-f FILE~where to save it;-p~change the passphrase;-l~show the fingerprint;-R HOST~forget the key of a server|ssh-keygen -t ed25519~A new key pair;ssh-keygen -lf ~/.ssh/id_ed25519.pub~The short fingerprint;ssh-keygen -R web01~After a server was reinstalled
ssh-copy-id|put your public key on a server|ssh-copy-id [-i key] user@host||ssh-copy-id learner@web01~After this, the key opens the door
ssh-agent|keep unlocked keys in memory|ssh-agent||eval "$(ssh-agent)"~Start it in this shell
ssh-add|give a key to the agent|ssh-add [option] [key]|-l~list;-D~forget all|ssh-add~Type the passphrase once
ssh-keyscan|fetch the public key of a server|ssh-keyscan host||ssh-keyscan web01~Compare it with what the admin told you
sshd|the SSH server, and a checker for its configuration|sshd option|-t~test the configuration;-T~print the settings that really apply|sudo sshd -t~Always before a restart;sudo sshd -T | grep password~What is really in force?
rsync|copy only what changed|rsync [option]... source target|-a~keep permissions, times and folders;-v~say what is copied;-z~compress on the way;-n~only show what would happen;--delete~remove files that are gone at the source;--exclude=NAME~skip these;-e "ssh -p 2222"~use other ssh settings|rsync -av --delete /srv/share/ learner@backup01:share/~An exact copy;rsync -avn a/ b/~Test first
#Disks
mount|connect a disk to a folder|mount [option] device folder|-a~everything in /etc/fstab|sudo mount /dev/vdc1 /data~Now it is there;sudo mount -a~Test your fstab before you restart
umount|disconnect a disk|umount folder||sudo umount /data~Leave the folder first
findmnt|show what is mounted where|findmnt [option] [folder]|--verify~check /etc/fstab|findmnt /srv~Which disk is this?;findmnt --verify~Find mistakes in fstab
fdisk|create partitions|fdisk [option] device|-l~only list|sudo fdisk -l~All disks;sudo fdisk /dev/vdc~g, n, Enter, Enter, Enter, w
mkfs.ext4|create a file system. Everything on it is lost|mkfs.ext4 [option] device|-L NAME~a label|sudo mkfs.ext4 -L data /dev/vdc1~Ready to mount
blkid|show the UUID of every file system|blkid [device]||sudo blkid /dev/vdc1~Use the UUID in fstab
truncate|cut a file to a size|truncate -s size file|-s SIZE~the new size, 0 empties it|sudo truncate -s 0 /var/log/debug.log~Empty a log that is still in use
lsof|show open files|lsof [option] [path]|-i :PORT~who uses this port?;+L1~deleted, but still open|sudo lsof -i :80~Who is on port 80?;sudo lsof +L1~Where did my disk space go?
fuser|show which process uses a file|fuser file||fuser /var/log/app.log~Prints the PID
swapon|show swap space|swapon --show||swapon --show~Is there any?
pvcreate|prepare a disk for LVM|pvcreate device||sudo pvcreate /dev/vdc~The first of three steps
pvs|list the disks that LVM uses|pvs||sudo pvs~Disks, their group and free space
vgcreate|make a group of disks|vgcreate name device...||sudo vgcreate data /dev/vdc~One storage pool
vgextend|add a disk to a group|vgextend name device||sudo vgextend data /dev/vdd~More space for the group
vgs|list the groups of LVM|vgs||sudo vgs~VFree is what you can still give away
lvcreate|make a logical volume|lvcreate [option]... group|-n NAME~its name;-L 10G~its size;-l 100%FREE~everything that is left|sudo lvcreate -n photos -L 20G data~A volume of 20 GB
lvextend|make a logical volume larger|lvextend [option]... volume|-L +10G~10 GB more;-l +100%FREE~everything that is left;-r~also make the file system larger|sudo lvextend -r -L +10G /dev/data/photos~While it is in use
lvs|list logical volumes|lvs||sudo lvs~Names and sizes
lvremove|delete a logical volume|lvremove volume||sudo lvremove /dev/data/old~The data is gone
resize2fs|make an ext4 file system as large as its disk|resize2fs device||sudo resize2fs /dev/data/photos~After lvextend without -r
fallocate|make a file of a certain size at once|fallocate -l size file|-l SIZE~for example 2G|sudo fallocate -l 2G /swapfile~Space for swap
mkswap|prepare a file or disk as swap space|mkswap file||sudo mkswap /swapfile~Then swapon
swapoff|stop using swap space|swapoff file|-a~all of it|sudo swapoff /swapfile~Then you can delete the file
fsck|check and repair a file system|fsck [option]... device|-n~only look;-y~repair everything|sudo fsck -n /dev/vdc1~Only when it is not mounted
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
vmstat|show CPU, memory and disk on one line|vmstat [seconds] [times]||vmstat 1 5~Five lines, one each second. wa means waiting for disks
iostat|show how busy the disks are|iostat [option]|-x~more columns, like %util|iostat -x~Close to 100 in %util means busy
iotop|show which program reads and writes|iotop [option]...|-o~only active programs;-b~as text;-n1~only one time|sudo iotop -bon1~Who writes so much?
sysctl|show and change settings of the kernel|sysctl [option]... [name[=value]]|-a~all of them;-w~change one, until the restart;--system~read all files in /etc/sysctl.d;-p~read /etc/sysctl.conf|sysctl net.ipv4.ip_forward~Show one;sudo sysctl -w net.ipv4.ip_forward=0~Change it now
lsmod|list the loaded kernel modules|lsmod||lsmod | grep usb~Is this driver loaded?
modprobe|load or unload a kernel module|modprobe [option] name|-r~unload it|sudo modprobe -r usb_storage~No more USB sticks
modinfo|describe a kernel module|modinfo name||modinfo usb_storage~What is it, and where is the file?
update-grub|write the boot menu again|update-grub||sudo update-grub~After a change in /etc/default/grub
#Help
man|read the manual|man [option] page|-k WORD~search all the descriptions|man ls~q to quit, / to search;man -k password~Which commands deal with passwords?
apropos|search the manual descriptions|apropos word||apropos copy~Same as man -k
whatis|show one line about a command|whatis command...||whatis grep tar~A quick reminder
help|show help for the shell itself|help||help~Commands built into the shell
updatedb|refresh the index that locate uses|updatedb||sudo updatedb~Then try locate again
`;function re(e){let t={},s="";for(let o of e.trim().split(`
`)){if(o[0]==="#"){s=o.slice(1);continue}let n=o.split("|"),[r,a,i]=n,l=n.slice(3).join("|"),h=ae(l),p=l.slice(0,h),c=l.slice(h+1),f=g=>g?g.split(new RegExp("(?<=~[^;]*);(?=[^;]*~)")).map(m=>{let u=m.startsWith("~~")?1:m.indexOf("~",m[0]==="~"?1:0);return[m.slice(0,u),m.slice(u+1)]}):[];t[r]={cat:s,sum:a,syn:i,opts:f(p),ex:f(c),sec:["apt","dpkg","ip","ss","ping","sudo","updatedb","traceroute","logrotate","dmesg","run-parts","useradd","adduser","usermod","userdel","groupadd","groupdel","chpasswd","visudo","sshd","mount","umount","findmnt","fdisk","mkfs.ext4","blkid","lsof","swapon","nginx","service","netplan","ufw","auditctl","augenrules","ausearch","pvcreate","pvs","vgcreate","vgextend","vgs","lvcreate","lvextend","lvs","lvremove","resize2fs","mkswap","swapoff","fsck","vmstat","iotop","sysctl","lsmod","modprobe","modinfo","update-grub","lynis","apt-cache","apt-mark"].includes(r)?8:1}}return t}function ae(e){for(let t=0;t<e.length;t++)if(e[t]==="|"&&!(e[t-1]===" "&&e[t+1]===" "))return t;return e.length}var A=re(oe);var Se={},x={r:"\x1B[0m",b:"\x1B[1m",dir:"\x1B[1;34m",exe:"\x1B[1;32m",link:"\x1B[1;36m",arc:"\x1B[1;31m",img:"\x1B[1;35m",red:"\x1B[1;31m",grn:"\x1B[32m",cyn:"\x1B[36m",mag:"\x1B[35m",yel:"\x1B[33m",dim:"\x1B[2m",bad:"\x1B[40;31;1m",stk:"\x1B[30;42m",suid:"\x1B[37;41m"},d=Object.create(null),K=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ie=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],C=e=>String(e).padStart(2,"0"),Ee=e=>{if(e==="")return[];let t=e.split(`
`);return t.at(-1)===""&&t.pop(),t},J=e=>{if(e<1024)return String(e);let t="KMGTP",s=-1;do e/=1024,s++;while(e>=1024&&s<4);return(e<10?(Math.ceil(e*10)/10).toFixed(1):String(Math.ceil(e)))+t[s]},Q=(e,t,s,o)=>{e.err(`${e.name}: ${t} '${s}': ${o.message}
`)};function D(e,t){let s=new Date(t),o=s.getUTCFullYear(),n=s.getUTCMonth(),r=s.getUTCDate(),a=s.getUTCHours(),i=s.getUTCMinutes(),l=s.getUTCSeconds(),h=s.getUTCDay(),p=Math.floor((Date.UTC(o,n,r)-Date.UTC(o,0,1))/864e5)+1,c=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],f=["January","February","March","April","May","June","July","August","September","October","November","December"],g={Y:o,m:C(n+1),d:C(r),e:String(r).padStart(2),H:C(a),I:C(a%12||12),M:C(i),S:C(l),y:C(o%100),a:ie[h],A:c[h],b:K[n],h:K[n],B:f[n],j:String(p).padStart(3,"0"),p:a<12?"AM":"PM",Z:"UTC",z:"+0000",u:h||7,w:h,s:Math.floor(t/1e3),n:`
`,t:"	","%":"%",N:String(t%1e3).padStart(3,"0")+"000000"};return e.replace(/%F/g,"%Y-%m-%d").replace(/%T/g,"%H:%M:%S").replace(/%R/g,"%H:%M").replace(/%D/g,"%m/%d/%y").replace(/%c/g,"%a %b %e %H:%M:%S %Y").replace(/%x/g,"%m/%d/%Y").replace(/%X/g,"%H:%M:%S").replace(/%(.)/g,(m,u)=>g[u]??"%"+u)}var le=(e,t)=>t-e>15778476e3||e>t+864e5?D("%b %e  %Y",e):D("%b %e %H:%M",e);d.pwd=e=>{e.out(e.sh.cwd+`
`)};d.cd=e=>{let t=e.args.filter(r=>r!=="-P"&&r!=="-L");if(t.length>1)return e.err(`bash: cd: too many arguments
`),1;let s=t[0]??e.sh.vars.HOME,o=s==="-";if(o&&(s=e.sh.vars.OLDPWD,!s))return e.err(`bash: cd: OLDPWD not set
`),1;let n=e.abs(s||".");try{let r=e.vfs.get(n,{who:e.who});if(r.t!=="d")throw new T("ENOTDIR");if(!e.vfs.can(r,"x",e.who))throw new T("EACCES")}catch(r){return e.err(`bash: cd: ${s}: ${r.message}
`),e.sh.note("denied",n),1}e.sh.vars.OLDPWD=e.sh.cwd,e.sh.cwd=n,e.sh.vars.PWD=n,o&&e.out(n+`
`),e.sh.note("cwd",n,t[0]??"~")};d.pushd=e=>{let t=e.sh.cwd,s=d.cd(e);if(s)return s;e.sh.dirs.unshift(t),d.dirs(e)};d.popd=e=>{let t=e.sh.dirs.shift();if(!t)return e.err(`bash: popd: directory stack empty
`),1;e.sh.vars.OLDPWD=e.sh.cwd,e.sh.cwd=t,e.sh.note("cwd",t),d.dirs(e)};d.dirs=e=>{e.out([e.sh.cwd,...e.sh.dirs].map(t=>t.startsWith(e.who.home)?"~"+t.slice(e.who.home.length):t).join(" ")+`
`)};d.whoami=e=>{e.out(e.who.name+`
`)};d.hostname=e=>{e.out((e.args[0]==="-I"?(e.sh.net.ip??"10.20.4.17")+" ":e.sh.host+(e.args[0]==="-f"?"."+(e.sh.net.domain??"harbourline.lab"):""))+`
`)};d.id=e=>{let[t,s]=$(e,"unGg"),o=s[0]??e.who.name,n=e.sh.users[o];if(!n)return e.err(`id: '${s[0]}': no such user
`),1;let r=a=>e.sh.users._groups?.[a]??n.gid;t.u?e.out((t.n?o:n.uid)+`
`):t.G?e.out(n.groups.map(a=>t.n?a:r(a)).join(" ")+`
`):t.g?e.out((t.n?n.group:n.gid)+`
`):e.out(`uid=${n.uid}(${o}) gid=${n.gid}(${n.group}) groups=${n.groups.map(a=>`${r(a)}(${a})`).join(",")}
`)};d.groups=e=>{let t=e.args[0],s=e.sh.users[t??e.who.name];if(!s||t==="_groups")return e.err(`groups: '${t}': no such user
`),1;e.out((t?t+" : ":"")+s.groups.join(" ")+`
`)};d.uname=e=>{let[t]=$(e,"asnrmovpi"),s={s:"Linux",n:e.sh.host,r:"6.8.0-49-generic",v:"#49-Ubuntu SMP PREEMPT_DYNAMIC",m:"x86_64",o:"GNU/Linux"};e.out((t.a?Object.values(s):(Object.keys(t).length?Object.keys(s).filter(o=>t[o]):["s"]).map(o=>s[o])).join(" ")+`
`)};d.date=e=>{let[t,s]=$(e,"uId:R",{utc:"u","date:":"d","iso-8601":"I"}),o=e.sh.now();if(t.d){let n=t.d.startsWith("@")?+t.d.slice(1)*1e3:Date.parse(/\d:\d/.test(t.d)?t.d+" UTC":t.d),r=/^(yesterday|tomorrow|now|today)$/.exec(t.d);if(r)o+={yesterday:-864e5,tomorrow:864e5}[r[1]]??0;else if(X(t.d,o))o=X(t.d,o);else{if(Number.isNaN(n))return e.err(`date: invalid date '${t.d}'
`),1;o=n}}e.out(D(s[0]?.startsWith("+")?s[0].slice(1):t.I?"%F":"%a %b %e %H:%M:%S %Z %Y",o)+`
`)};d.cal=e=>{let t=new Date(e.sh.now()),s=t.getUTCFullYear(),o=t.getUTCMonth(),n=!1,r=e.args.filter(h=>h!=="-1"),a=["january","february","march","april","may","june","july","august","september","october","november","december"],i=h=>{let p=/^\d+$/.test(h)?+h-1:a.findIndex(c=>h.length>2&&c.startsWith(h.toLowerCase()));if(p<0||p>11)throw new E(`cal: ${h} is neither a month number (1..12) nor a name`,1);return p};if(r.length>2)throw new E(`cal: bad usage
Try 'cal --help' for more information.`,1);if(r.length===2?(o=i(r[0]),s=+r[1]):r[0]==="-y"?n=!0:r.length&&(/^\d{3,4}$/.test(r[0])?(s=+r[0],n=!0):o=i(r[0])),!(s>=1&&s<=9999))throw new E("cal: year is not in the range 1..9999",1);let l=h=>{let p=new Date(Date.UTC(s,h,1)).getUTCDay(),c=new Date(Date.UTC(s,h+1,0)).getUTCDate(),f=`${a[h][0].toUpperCase()}${a[h].slice(1)} ${s}`;if(s===1752&&h===8)return" ".repeat(3)+f+`
Su Mo Tu We Th Fr Sa
       1  2 14 15 16
17 18 19 20 21 22 23
24 25 26 27 28 29 30
`;let g=" ".repeat(Math.floor((20-f.length)/2))+f+`
Su Mo Tu We Th Fr Sa
`+"   ".repeat(p);for(let m=1;m<=c;m++)g+=(m===t.getUTCDate()&&h===t.getUTCMonth()&&s===t.getUTCFullYear()&&e.tty?`\x1B[7m${String(m).padStart(2)}\x1B[0m`:String(m).padStart(2))+((m+p)%7===0||m===c?`
`:" ");return g};e.out(n?a.map((h,p)=>l(p)).join(`
`):l(o))};d.uptime=e=>{e.out(` ${D("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: 0.18, 0.22, 0.19
`)};d.clear=e=>{e.term.clear()};d.reset=d.clear;d.tty=e=>{e.out(`/dev/pts/0
`)};function B(e,t,s,o){return e.t==="d"?e.mode&512&&e.mode&2?x.stk:x.dir:e.t==="l"?s&&!s.exists(o)?x.bad:x.link:e.mode&2048?x.suid:e.mode&73?x.exe:/\.(tar|gz|tgz|zip|bz2|xz|deb|7z)$/.test(t)?x.arc:/\.(png|jpe?g|gif|svg|webp)$/.test(t)?x.img:""}function ee(e,t){if(!e.length)return"";let s=e.length;for(let o=Math.min(s,12);o>1;o--){let n=Math.ceil(s/o),r=[];for(let a=0;a<o;a++){let i=e.slice(a*n,(a+1)*n);if(!i.length)break;r.push(Math.max(...i.map(l=>l.w)))}if(r.reduce((a,i)=>a+i,0)+2*(r.length-1)<=t&&r.length>1){let a="";for(let i=0;i<n;i++){let l="";for(let h=0;h<r.length;h++){let p=e[h*n+i];p&&(l+=p.s+((h+1)*n+i<s?" ".repeat(r[h]-p.w+2):""))}a+=l+`
`}return a}}return e.map(o=>o.s+`
`).join("")}d.ls=e=>{let[t,s]=$(e,"laA1htSrRdiFsnpcoGgU",{all:"a","almost-all":"A","human-readable":"h",reverse:"r",recursive:"R",directory:"d",inode:"i",classify:"F",color:"color","color:":"color","time-style:":"ts"},{code:2}),o=t.color?t.color!=="never"&&(t.color!=="auto"||e.tty)&&(t.color!==!0||!0):e.tty,n=0,r=e.sh.now();(t.n||t.o||t.g)&&(t.l=!0);let a=(u,w,y)=>{let v=o?B(w,u,e.vfs,y):"",k=e.tty&&/[\s'"()&;$*?]/.test(u)?u.includes("'")?`"${u}"`:`'${u}'`:u,b=t.F?w.t==="d"?"/":w.t==="l"?"@":w.mode&73?"*":"":t.p&&w.t==="d"?"/":"";return{s:(t.i?w.ino+" ":"")+(v?v+k+x.r:k)+b,w:(t.i?String(w.ino).length+1:0)+k.length+b.length}},i=u=>{let w=t.t?(k,b)=>b[1].m-k[1].m:t.S?(k,b)=>e.vfs.size(b[1])-e.vfs.size(k[1]):()=>0;if(u=[...u].sort(w),t.r&&u.reverse(),!t.l){let k=u.map(([b,O,L])=>a(b,O,L));e.out(e.tty&&!t[1]?ee(k,e.term?.cols??80):k.map(b=>b.s+`
`).join(""));return}let y=u.map(([k,b,O])=>{let L=e.vfs.size(b);return[(t.i?b.ino+" ":"")+R(b)+(b.acl?"+":""),String(b.t==="d"?2+[...b.c.values()].filter(ne=>ne.t==="d").length:b.links??1),t.g?null:t.n?String(e.sh.users[b.u]?.uid??0):b.u,t.o?null:t.n?String(e.sh.users._groups?.[b.g]??0):b.g,t.h?J(L):String(L),le(b.m,r),(t.i?a(k,b,O).s.replace(/^\d+ /,""):a(k,b,O).s)+(b.t==="l"?" -> "+(o&&e.vfs.exists(O)?B(e.vfs.get(O),I(b.target))+b.target+x.r:b.target):"")]}),v=[0,1,2,3,4].map(k=>Math.max(0,...y.map(b=>b[k]?.length??0)));e.out(y.map(k=>[k[0],k[1].padStart(v[1]),k[2]?.padEnd(v[2]),k[3]?.padEnd(v[3]),k[4].padStart(v[4]),k[5],k[6]].filter(b=>b!=null).join(" ")+`
`).join(""))},l=u=>{let w=u.reduce((y,[,v])=>y+(v.t==="l"?0:Math.ceil(e.vfs.size(v)/4096)*4),0);return t.h?J(w*1024):w},h=u=>{let w=e.vfs.list(u,e.who).map(([y,v])=>[y,v,P(y,u)]);if(!t.a&&!t.A&&(w=w.filter(([y])=>!y.startsWith("."))),t.a){let y=e.vfs.get(u),v=e.vfs.get(z(u));w=[[".",y,u],["..",v,z(u)],...w]}return w},p=[],c=[];for(let u of s.length?s:["."]){let w=e.abs(u);try{let y=e.vfs.get(w,{who:e.who,follow:!t.l&&!t.d}),v=y.t==="l"&&u.endsWith("/");(y.t==="d"||v)&&!t.d?c.push([u,w]):p.push([u,y,w])}catch(y){e.err(`ls: cannot access '${u}': ${y.message}
`),n=2}}p.length&&i(p);let f=c.length>1||p.length||s.length>1||t.R,g=!p.length,m=(u,w)=>{g||e.out(`
`),g=!1,f&&e.out(u+`:
`);let y;try{y=h(w)}catch(v){e.err(`ls: cannot open directory '${u}': ${v.message}
`),e.sh.note("denied",w),n=2;return}if(t.l&&e.out(`total ${l(y)}
`),i(y),e.sh.note("listed",w),t.R)for(let[v,k,b]of y)k.t==="d"&&v!=="."&&v!==".."&&m(u.replace(/\/$/,"")+"/"+v,b)};for(let[u,w]of c)m(u,w);return n};d.dir=d.ls;d.tree=e=>{let[t,s]=$(e,"adL:fph",{}),o=0,n=0,r=t.L?+t.L:99;for(let a of s.length?s:["."]){let i=e.abs(a);if(!e.vfs.exists(i)){e.out(`${a}  [error opening dir]
`);continue}e.out((e.tty?x.dir+a+x.r:a)+`
`);let l=(h,p,c)=>{if(c>r)return;let f;try{f=e.vfs.list(h,e.who)}catch{return}f=f.filter(([g,m])=>(t.a||!g.startsWith("."))&&(!t.d||m.t==="d")),f.forEach(([g,m],u)=>{let w=u===f.length-1,y=e.tty?B(m,g,e.vfs,P(g,h)):"";e.out(`${p}${w?"└── ":"├── "}${t.p?`[${R(m)}]  `:""}${y}${g}${y?x.r:""}${m.t==="l"?" -> "+m.target:""}
`),m.t==="d"?(o++,l(P(g,h),p+(w?"    ":"│   "),c+1)):n++})};l(i,"",1)}e.out(`
${o} director${o===1?"y":"ies"}${t.d?"":`, ${n} file${n===1?"":"s"}`}
`)};d.stat=e=>{let[t,s]=$(e,"c:L",{"format:":"c"});if(!s.length)throw new E(`stat: missing operand
Try 'stat --help' for more information.`);let o=0;for(let n of s){let r;try{r=e.vfs.get(e.abs(n),{who:e.who,follow:!!t.L})}catch(c){e.err(`stat: cannot statx '${n}': ${c.message}
`),o=1;continue}let a=e.vfs.size(r),i={d:"directory",f:a?"regular file":"regular empty file",l:"symbolic link"}[r.t],l=e.sh.users[r.u]?.uid??0,h=e.sh.users._groups?.[r.g]??0,p=D("%F %T.000000000 +0000",r.m);if(t.c){e.out(t.c.replace(/%(.)/g,(c,f)=>({a:Y(r),A:R(r),U:r.u,G:r.g,u:l,g:h,s:a,n,F:i,y:p,Y:Math.floor(r.m/1e3),i:r.ino,h:r.links??2})[f]??"%"+f)+`
`);continue}e.out(`  File: ${n}${r.t==="l"?" -> "+r.target:""}
  Size: ${String(a).padEnd(10)}	Blocks: ${String(Math.ceil(a/4096)*8).padEnd(10)} IO Block: 4096   ${i}
Device: 252,1	Inode: ${r.ino}      Links: ${r.links??2}
Access: (${r.mode.toString(8).padStart(4,"0")}/${R(r)})  Uid: (${String(l).padStart(5)}/${r.u.padStart(8)})   Gid: (${String(h).padStart(5)}/${r.g.padStart(8)})
Access: ${p}
Modify: ${p}
Change: ${p}
 Birth: ${p}
`)}return o};var de=[[/^\x7fELF/,"ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, for GNU/Linux 3.2.0, stripped"],[/^MZ/,"PE32+ executable (GUI) x86-64, for MS Windows, 6 sections"],[/^\x89PNG/,"PNG image data, 1280 x 720, 8-bit/color RGBA, non-interlaced"],[/^\xff\xd8\xff/,"JPEG image data, JFIF standard 1.01, aspect ratio, density 72x72, segment length 16, baseline, precision 8, 1600x1200, components 3"],[/^GIF8/,"GIF image data, version 89a, 480 x 270"],[/^%PDF-(\d\.\d)/,e=>`PDF document, version ${e[1]}`],[/^PK\x03\x04/,"Zip archive data, at least v2.0 to extract, compression method=store"],[/^\x1f\x8b/,"gzip compressed data, from Unix"],[/^SQLite format 3/,"SQLite 3.x database"]];function he(e){if(e.t==="d")return e.mode&512?"sticky, directory":"directory";if(e.t==="l")return`symbolic link to ${e.target}`;let t=e.dyn?e.dyn():e.data;if(!t.length)return"empty";for(let[s,o]of de){let n=s.exec(t);if(n)return typeof o=="function"?o(n):o}return t.slice(257,262)==="ustar"?"POSIX tar archive (GNU)":/^#!\s*\/(usr\/)?bin\/(env )?(ba)?sh/.test(t)?"Bourne-Again shell script, ASCII text executable":/^#!.*python/.test(t)?"Python script, ASCII text executable":/^<\?php/.test(t)?"PHP script, ASCII text":/^\s*<!doctype html|^\s*<html/i.test(t)?"HTML document, ASCII text":/^\s*[[{]/.test(t)&&/[\]}]\s*$/.test(t)?"JSON text data":/^-----BEGIN OPENSSH PRIVATE KEY/.test(t)?"OpenSSH private key":e.bin?"data":/\.csv$/.test("")?"CSV text":(/[^\x00-\x7f]/.test(t)?"Unicode text, UTF-8 text":"ASCII text")+(t.split(`
`).some(s=>s.length>300)?", with very long lines":"")}d.file=e=>{let[t,s]=$(e,"bi",{brief:"b"});if(!s.length)throw new E("Usage: file [-b] [file ...]");let o=Math.max(...s.map(n=>n.length));for(let n of s){let r;try{let a=e.vfs.get(e.abs(n),{who:e.who,follow:!1});r=a.t==="f"&&!e.vfs.can(a,"r",e.who)?"regular file, no read permission":he(a),e.sh.note("filetype",e.abs(n))}catch{r=`cannot open \`${n}' (No such file or directory)`}e.out((t.b?"":`${n}:`.padEnd(o+2))+r+`
`)}};var N=(e,t,s=1)=>{if(t.length<s)throw new E(`${e.name}: missing ${t.length?`destination file operand after '${t[0]}'`:e.name==="mkdir"||e.name==="rm"||e.name==="rmdir"||s===1?"operand":"file operand"}
Try '${e.name} --help' for more information.`)},X=(e,t)=>{let s=/^(\d+)\s+(minute|hour|day|week|month|year)s?\s+ago$/.exec(String(e).trim());return s?t-s[1]*{minute:6e4,hour:36e5,day:864e5,week:6048e5,month:2592e6,year:31536e6}[s[2]]:/^yesterday$/.test(e)?t-864e5:NaN};d.touch=e=>{let[t,s]=$(e,"acmd:t:r:",{"date:":"d"});if(!s.length)throw new E(`touch: missing file operand
Try 'touch --help' for more information.`);let o=0;for(let n of s){let r=e.abs(n);try{let a=e.vfs.tryGet(r,{who:e.who});if(a){if(!e.vfs.can(a,"w",e.who))throw new T("EACCES");a.m=t.d&&(X(t.d,e.sh.now())||Date.parse(t.d+" UTC"))||e.sh.now(),e.vfs.changed("meta",r)}else t.c||e.vfs.write(r,"",e.who)}catch(a){e.err(`touch: cannot touch '${n}': ${a.message}
`),o=1}}return o};d.mkdir=e=>{let[t,s]=$(e,"pvm:",{parents:"p",verbose:"v","mode:":"m"});N(e,s);let o=0;for(let n of s)try{for(let r of e.vfs.mkdir(e.abs(n),e.who,{parents:t.p,mode:t.m?parseInt(t.m,8):void 0}))t.v&&e.out(`mkdir: created directory '${e.sh.pretty(r)}'
`)}catch(r){Q(e,"cannot create directory",n,r),e.err("",o=1)}return o};d.rmdir=e=>{let[t,s]=$(e,"pv",{verbose:"v"});N(e,s);let o=0;for(let n of s)try{e.vfs.rmdir(e.abs(n),e.who),t.v&&e.out(`rmdir: removing directory, '${n}'
`)}catch(r){e.err(`rmdir: failed to remove '${n}': ${r.message}
`),o=1}return o};d.rm=async e=>{let[t,s]=$(e,"rRfivdI",{recursive:"r",force:"f",verbose:"v",interactive:"i","no-preserve-root":"npr"});if(!s.length){if(t.f)return 0;N(e,s)}let o=t.r||t.R,n=0;for(let r of s){let a=e.abs(r);if(a==="/"||r==="/*")return e.sh.note("rmroot",!!t.npr),t.npr&&e.who.name==="root"?(await e.term?.meltdown?.(),0):(e.err(`rm: it is dangerous to operate recursively on '/'
rm: use --no-preserve-root to override this failsafe
`),1);if(/(^|\/)\.\.?$/.test(r)){e.err(`rm: refusing to remove '.' or '..' directory: skipping '${r}'
`),n=1;continue}try{let i=e.vfs.get(a,{who:e.who,follow:!1});if(i.t==="d"&&!o)if(t.d&&!i.c.size)e.vfs.rmdir(a,e.who);else throw new T("EISDIR");if(t.i||!t.f&&i.t==="f"&&!e.vfs.can(i,"w",e.who)&&e.term){let l=t.i?`rm: remove ${i.t==="d"?"directory":e.vfs.size(i)?"regular file":"regular empty file"} '${r}'? `:`rm: remove write-protected regular file '${r}'? `;if(!/^y/i.test(await e.term.ask(l)))continue}if(t.v)for(let l of[...e.vfs.descend(a,e.who)].reverse())e.out(`removed ${l.node.t==="d"?"directory ":""}'${r+l.path.slice(a.length)}'
`);e.vfs.tryGet(a,{follow:!1})&&e.vfs.remove(a,e.who,{recursive:o})}catch(i){if(!(i instanceof T))throw i;if(t.f&&i.code==="ENOENT")continue;Q(e,"cannot remove",r,i),n=1}}return n};d.unlink=e=>{N(e,e.args),e.vfs.remove(e.abs(e.args[0]),e.who)};function te(e,t,s){let o=e.name==="mv",[n,r]=$(e,o?"finvut:":"rRapfinvut:",{recursive:"r",archive:"a",force:"f",interactive:"i","no-clobber":"n",verbose:"v",preserve:"p",update:"u","target-directory:":"t"}),a=n.t?[...r,n.t]:r;N(e,a,2);let i=a.at(-1),l=a.slice(0,-1),h=e.abs(i),p=e.vfs.tryGet(h,{who:e.who}),c=0;return l.length>1&&p?.t!=="d"?(e.err(`${e.name}: target '${i}'${p?" is not a directory":": No such file or directory"}
`),1):(async()=>{for(let f of l){let g=e.abs(f),m=h,u=i;try{let w=e.vfs.get(g,{who:e.who,follow:!o});if(p?.t==="d")m=P(I(g),h),u=i.replace(/\/$/,"")+"/"+I(g);else if(i.endsWith("/"))throw Object.assign(new T("ENOTDIR"),{cr:!0});if(w.t==="d"&&!o&&!(n.r||n.R||n.a)){e.err(`cp: -r not specified; omitting directory '${f}'
`),c=1;continue}if(g===m){e.err(`${e.name}: '${f}' and '${u}' are the same file
`),c=1;continue}if(w.t==="d"&&(m+"/").startsWith(g+"/")){e.err(`${e.name}: cannot ${o?"move":"copy"} ${o?`'${f}' to a subdirectory of itself, '${u}'`:`a directory, '${f}', into itself, '${u}'`}
`),c=1;continue}let y=e.vfs.tryGet(m,{who:e.who});if(y){if(n.n||n.i&&!/^y/i.test(await e.term.ask(`${e.name}: overwrite '${u}'? `)))continue;if(y.t==="d"&&w.t!=="d"){e.err(`${e.name}: cannot overwrite directory '${u}' with non-directory
`),c=1;continue}}o||e.sh.note("read",g),t(g,m,n),n.v&&e.out(o?`renamed '${f}' -> '${u}'
`:`'${f}' -> '${u}'
`)}catch(w){if(!(w instanceof T))throw w;let y=!e.vfs.tryGet(g,{who:e.who,follow:!1});e.err(w.code==="EACCES"&&!y&&!o&&!e.vfs.can(e.vfs.get(g),"r",e.who)?`cp: cannot open '${f}' for reading: Permission denied
`:y?`${e.name}: cannot stat '${f}': ${w.message}
`:o?`mv: cannot move '${f}' to '${u}': ${w.message}
`:`cp: cannot create regular file '${u}': ${w.message}
`),c=1}}return c})()}d.cp=e=>te(e,(t,s,o)=>e.vfs.copy(t,s,e.who,!!(o.p||o.a)));d.mv=e=>te(e,(t,s)=>e.vfs.move(t,s,e.who));d.ln=e=>{let[t,s]=$(e,"sfv",{symbolic:"s",force:"f"});N(e,s);let o=s[0],n=s[1]??I(o);e.vfs.tryGet(e.abs(n),{who:e.who})?.t==="d"&&(n=n.replace(/\/$/,"")+"/"+I(o));try{t.f&&e.vfs.tryGet(e.abs(n),{follow:!1})&&e.vfs.remove(e.abs(n),e.who),e.vfs.link(t.s?o:e.abs(o),e.abs(n),e.who,{hard:!t.s}),t.v&&e.out(`'${n}' ${t.s?"->":"=>"} '${o}'
`)}catch(r){return e.err(r.code==="EPERM"?`ln: ${o}: hard link not allowed for directory
`:`ln: failed to ${r.code==="ENOENT"?"access":"create "+(t.s?"symbolic":"hard")+" link"} '${r.code==="ENOENT"?o:n}': ${r.message}
`),1}};d.readlink=e=>{let[t,s]=$(e,"fn"),o=e.abs(s[0]??""),n=e.vfs.tryGet(o,{follow:!1});if(t.f)return e.out(e.vfs.real(o)+`
`),0;if(n?.t!=="l")return 1;e.out(n.target+`
`)};d.realpath=e=>{N(e,e.args);let t=0;for(let s of e.args)try{e.out(e.vfs.real(e.abs(s),{who:e.who})+`
`)}catch(o){e.err(`realpath: ${s}: ${o.message}
`),t=1}return t};d.basename=e=>{N(e,e.args);let t=I(e.args[0].replace(/\/+$/,"")||"/"),s=e.args[1];s&&t.endsWith(s)&&t!==s&&(t=t.slice(0,-s.length)),e.out(t+`
`)};d.dirname=e=>{N(e,e.args);let t=e.args[0].replace(/\/+$/,"");e.out((t.includes("/")?z(t):".")+`
`)};d.mktemp=e=>{let[t,s]=$(e,"dqtup:",{directory:"d",quiet:"q",tmpdir:"p","dry-run":"u"}),o=l=>Array.from({length:l},()=>"abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*56)]).join(""),n=s[0]??"tmp.XXXXXXXXXX",r=/(X{3,})(\.[^/X]*)?$/.exec(n);if(!r)return e.err(`mktemp: too few X's in template '${n}'
`),1;n=n.slice(0,r.index)+o(r[1].length)+(r[2]??"");let a=s[0]===void 0||t.t||t.p!==void 0?t.p||e.sh.get("TMPDIR")||"/tmp":"",i=e.abs(a?a.replace(/\/$/,"")+"/"+n:n);if(t.u)return e.out(i+`
`),0;try{t.d?e.vfs.mkdir(i,e.who,{mode:448}):e.vfs.write(i,"",e.who,{mode:384})}catch(l){return t.q||e.err(`mktemp: failed to create ${t.d?"directory":"file"} via template '${s[0]??n}': ${l.message}
`),1}e.out(i+`
`)};d.shred=e=>{let[t,s]=$(e,"uvzn:");N(e,s);for(let o of s){let n=e.abs(o),r=e.vfs.get(n,{who:e.who});if(t.v)for(let a=1;a<=+(t.n??3);a++)e.err(`shred: ${o}: pass ${a}/${t.n??3} (random)...
`);e.vfs.write(n,Array.from({length:e.vfs.size(r)},()=>String.fromCharCode(Math.random()*256)).join(""),e.who,{bin:!0}),t.u&&e.vfs.remove(n,e.who)}};function ue(e,t,s){if(/^[0-7]{1,4}$/.test(e))return parseInt(e,8);let o=t.mode;for(let n of e.split(",")){let r=/^([ugoa]*)((?:[+\-=](?:[rwxXst]*|[ugo]))+)$/.exec(n);if(!r)return null;let a=r[1]||"a",i=r[1]?511:511&~s;for(let[,l,h]of r[2].matchAll(/([+\-=])([rwxXst]*|[ugo])/g)){let p=0;if(/^[ugo]$/.test(h)){let m=o>>{u:6,g:3,o:0}[h]&7;p=m|m<<3|m<<6}else h.includes("r")&&(p|=292),h.includes("w")&&(p|=146),(h.includes("x")||h.includes("X")&&(t.t==="d"||o&73))&&(p|=73);let c=0;/[ua]/.test(a)&&(c|=448),/[ga]/.test(a)&&(c|=56),/[oa]/.test(a)&&(c|=7);let f=0;h.includes("s")&&(/[ua]/.test(a)&&(f|=2048),/[ga]/.test(a)&&(f|=1024)),h.includes("t")&&(f|=512);let g=p&c&i|f;l==="+"?o|=g:l==="-"?o&=~g:o=o&~c|g}}return o}var se=(e,t,s,o)=>{let n=e.abs(t);if(!s.R)return o(n,e.vfs.get(n,{who:e.who}));for(let r of e.vfs.descend(n,e.who))r.node.t!=="l"&&o(r.path,r.node)};d.chmod=e=>{let t=e.args.filter(r=>/^-[Rvcf]+$/.test(r)||r.startsWith("--")).join(""),s=e.args.filter(r=>!(/^-[Rvcf]+$/.test(r)||r.startsWith("--"))),o={R:/R|recursive/.test(t),v:/v/.test(t.replace("recursive",""))};if(s.length<2)throw new E(`chmod: missing operand${s.length?` after '${s[0]}'`:""}
Try 'chmod --help' for more information.`);let n=0;for(let r of s.slice(1))try{se(e,r,o,(a,i)=>{let l=ue(s[0],i,e.vfs.umask);if(l==null)throw new E(`chmod: invalid mode: '${s[0]}'
Try 'chmod --help' for more information.`);let h=i.mode;e.vfs.chmod(a,l,e.who),o.v&&e.out(`mode of '${e.sh.pretty(a)}' ${h===l?"retained as":"changed from "+h.toString(8).padStart(4,"0")+" ("+R({...i,mode:h}).slice(1)+") to"} ${l.toString(8).padStart(4,"0")} (${R(i).slice(1)})
`)})}catch(a){if(!(a instanceof T))throw a;e.err(a.code==="EPERM"?`chmod: changing permissions of '${r}': ${a.message}
`:`chmod: cannot access '${r}': ${a.message}
`),n=1}return n};d.chown=e=>{let[t,s]=$(e,"Rv",{recursive:"R"});if(s.length<2)throw new E(`${e.name}: missing operand${s.length?` after '${s[0]}'`:""}
Try '${e.name} --help' for more information.`);let[o,n]=e.name==="chgrp"?["",s[0]]:s[0].split(/[:.]/),r=e.sh.users._groups??{};if(o&&!e.sh.users[o])return e.err(`chown: invalid user: '${s[0]}'
`),1;if(n&&!(n in r))return e.err(`${e.name}: invalid group: '${s[0]}'
`),1;n===""&&o&&(n=e.sh.users[o].group);let a=0;for(let i of s.slice(1))try{se(e,i,t,l=>e.vfs.chown(l,o,n,e.who))}catch(l){if(!(l instanceof T))throw l;e.err(l.code==="EPERM"?`${e.name}: changing ${o?"ownership":"group"} of '${i}': ${l.message}
`:`${e.name}: cannot access '${i}': ${l.message}
`),a=1}return a};d.chgrp=d.chown;d.umask=e=>{let t=e.args[0];if(!t)return e.out(e.vfs.umask.toString(8).padStart(4,"0")+`
`),0;if(t==="-S"){let s=511&~e.vfs.umask;return e.out(["u","g","o"].map((o,n)=>`${o}=${["r","w","x"].filter((r,a)=>s>>(2-n)*3&4>>a).join("")}`).join(",")+`
`),0}if(!/^[0-7]{1,4}$/.test(t))return e.err(`bash: umask: ${t}: octal number out of range
`),1;e.vfs.umask=parseInt(t,8)};var _=e=>e.replace(/\\(n|t|r|a|b|e|\\|0?[0-7]{1,3}|x[0-9a-fA-F]{1,2})/g,(t,s)=>({n:`
`,t:"	",r:"\r",a:"",b:"\b",e:"\x1B","\\":"\\"})[s]??String.fromCharCode(s[0]==="x"?parseInt(s.slice(1),16):parseInt(s,8)));d.echo=e=>{let t=[...e.args],s=!0,o=!1;for(;/^-[neE]+$/.test(t[0]??"");){let r=t.shift();r.includes("n")&&(s=!1),r.includes("e")&&(o=!0)}let n=t.join(" ");e.out((o?_(n):n)+(s?`
`:""))};function fe(e,t){let s="",o=0,n=_(e),r=()=>{s+=n.replace(/%([-+ 0#]*)(\*|\d+)?(?:\.(\d+))?([sdiufxXocbeq%])/g,(a,i,l,h,p)=>{if(p==="%")return"%";l==="*"&&(l=t[o++]);let c=t[o++]??"",f;if(p==="s"||p==="b"||p==="q")f=p==="b"?_(c):p==="q"?c===""?"''":/[\x00-\x1f\x7f]/.test(c)?`$'${c.replace(/[\\']/g,"\\$&").replace(/[\x00-\x1f\x7f]/g,g=>({"	":"\\t","\n":"\\n","\r":"\\r","\x1B":"\\E"})[g]??"\\"+g.charCodeAt(0).toString(8).padStart(3,"0"))}'`:c.replace(/[^\w@%+=:,./-]/g,"\\$&"):c,h&&(f=f.slice(0,+h));else if(p==="c")f=c[0]??"";else{let g=c.startsWith("'")||c.startsWith('"')?c.charCodeAt(1):Number(c)||0;f=p==="f"?g.toFixed(+(h??6)):p==="e"?g.toExponential(+(h??6)):p==="x"?Math.trunc(g).toString(16):p==="X"?Math.trunc(g).toString(16).toUpperCase():p==="o"?Math.trunc(g).toString(8):String(Math.trunc(g)),i.includes("+")&&g>=0&&(f="+"+f)}return l=+(l||0),i.includes("-")?f.padEnd(l):i.includes("0")&&p!=="s"?f[0]==="-"?"-"+f.slice(1).padStart(l-1,"0"):f.padStart(l,"0"):f.padStart(l)})};do r();while(o<t.length&&o>0&&/%[^%]/.test(n));return s}d.printf=e=>{let t=[...e.args],s=null;if(t[0]==="-v"&&(s=t[1],t=t.slice(2),!s||!/^[A-Za-z_]\w*(\[.*\])?$/.test(s)))return e.err(`bash: printf: \`${s??""}': not a valid identifier
`),1;if(t[0]==="--"&&t.shift(),!t.length)return e.err(`printf: usage: printf [-v var] format [arguments]
`),2;let o=fe(t[0],t.slice(1));s?e.sh.set(s,o):e.out(o)};d.true=()=>0;d[":"]=()=>0;d.false=()=>1;d.export=e=>{if(e.args[0]==="-n"){for(let t of e.args.slice(1))e.sh.exported.delete(t.split("=")[0]);return 0}if(e.args[0]==="-f"){for(let t of e.args.slice(1)){if(!e.sh.funcs[t])return e.err(`bash: export: ${t}: not a function
`),1;e.sh.note("exported-func",t)}return 0}if(!e.args.length||e.args[0]==="-p"){e.out([...e.sh.exported].sort().map(t=>`declare -x ${t}="${e.sh.vars[t]??""}"
`).join(""));return}for(let t of e.args){let s=t.indexOf("="),o=s<0?t:t.slice(0,s);if(!/^[A-Za-z_]\w*$/.test(o))return e.err(`bash: export: \`${t}': not a valid identifier
`),1;s>=0&&e.sh.set(o,t.slice(s+1)),e.sh.exported.add(o),e.sh.note("exported",o)}};var G=e=>`"${String(e).replace(/(["\\$`])/g,"\\$1")}"`;function Z(e,t){let s=e.vars[t],o=e.attr[t]??"",n=(s instanceof S?s.assoc?"A":"a":"")+[..."ilurx"].filter(r=>o.includes(r)||r==="x"&&e.exported.has(t)).join("");return n=n||"-",s===void 0?`declare -${n} ${t}`:s instanceof S?`declare -${n} ${t}=(${s.keys().map(r=>`[${r}]=${G(s.get(r))}`).join(" ")}${s.assoc&&s.m.size?" ":""})`:`declare -${n} ${t}=${G(s)}`}function F(e,t){let s=e.sh,o=new Set,n=new Set,r=[],a=!1,i=0,l=t==="g";for(let c of e.args)if(/^[-+][aAirxlupfFgn]+$/.test(c)&&!r.length)for(let f of c.slice(1))f==="p"?a=!0:f==="f"?i=1:f==="F"?i=2:f==="g"?l=!0:(c[0]==="-"?o:n).add(f);else{if(/^-/.test(c)&&!r.length)return e.err(`bash: ${e.name}: ${c}: invalid option
${e.name}: usage: ${e.name} [-aAfFgiIlnrtux] [name[=value] ...]
`),2;r.push(c)}if(t==="r"&&o.add("r"),t==="x"&&o.add("x"),i){let c=r.length?r:Object.keys(s.funcs).sort(),f=0;for(let g of c){if(!s.funcs[g]){f=1;continue}e.out(i===2?r.length?`${g}
`:`declare -f ${g}
`:`${s.funcSrc?.[g]??g+" ()"}
`)}return f}if(!r.length&&(a||!o.size)){let c=Object.keys(s.vars).filter(f=>!o.size||[...o].every(g=>g==="a"?s.vars[f]instanceof S&&!s.vars[f].assoc:g==="A"?s.vars[f]instanceof S&&s.vars[f].assoc:g==="x"?s.exported.has(f):(s.attr[f]??"").includes(g))).sort();return e.out(c.map(f=>(a||o.size?Z(s,f):`${f}=${s.vars[f]instanceof S?"("+s.vars[f].vals().map(G).join(" ")+")":/[\s$"'|&;()<>]/.test(s.vars[f])?`'${s.vars[f]}'`:s.vars[f]}`)+`
`).join("")),0}let h=t==="l"||s.scopes.length&&!l&&t!=="x"&&t!=="r";if(t==="l"&&!s.scopes.length)return e.err(`bash: local: can only be used in a function
`),1;let p=0;for(let c of r){let f=c.startsWith("\0ARR")?s.stash.get(c):null,g=c.indexOf("="),m=f?f.name:g>0?c.slice(0,g):c,u=m.replace(/\[.*$/,"");if(!/^[A-Za-z_]\w*$/.test(u)){e.err(`bash: ${e.name}: \`${c}': not a valid identifier
`),p=1;continue}if(a){s.vars[u]===void 0&&!s.attr[u]?(e.err(`bash: ${e.name}: ${u}: not found
`),p=1):e.out(Z(s,u)+`
`);continue}if((s.attr[u]??"").includes("r")&&(f||g>0)){e.err(`bash: ${u}: readonly variable
`),p=1;continue}if(h){let v=s.scopes.at(-1);v.has(u)||(v.set(u,s.vars[u]),v.set("\0a:"+u,s.attr[u])),!f&&g<0&&!o.has("a")&&!o.has("A")&&delete s.vars[u]}let w=s.attr[u]??"";for(let v of o)("ilur".includes(v)||v==="A")&&(w=w.includes(v)?w:w+v);for(let v of n)w=w.replace(v,"");o.has("l")&&(w=w.replace("u","")),o.has("u")&&(w=w.replace("l",""));let y=w.includes("r");if(s.attr[u]=w.replace("r",""),s.attr[u]||delete s.attr[u],o.has("A")&&!(s.vars[u]instanceof S&&s.vars[u].assoc)){if(s.vars[u]instanceof S&&s.vars[u].m.size){e.err(`bash: ${e.name}: ${u}: cannot convert indexed to associative array
`),p=1;continue}s.vars[u]=new S(!0)}o.has("a")&&!(s.vars[u]instanceof S)&&(s.vars[u]=s.vars[u]===void 0?new S:S.of([s.vars[u]]));try{if(f)s.setArr(u,f.vals,f.add);else if(g>0){let v=c.slice(g+1);if(m.endsWith("+")){let k=m.slice(0,-1);s.set(k,(s.attr[k]??"").includes("i")?String(W(`(${s.get(k)||0})+(${v||0})`,b=>s.get(b),()=>{})):s.get(k)+v)}else s.set(m,v)}else o.has("i")&&s.vars[u]!==void 0&&!(s.vars[u]instanceof S)&&s.set(u,s.vars[u])}catch(v){e.err(`bash: ${v.message}
`),p=1;continue}y&&(s.attr[u]=(s.attr[u]??"")+"r"),o.has("x")&&(s.exported.add(u),s.note("exported",u)),n.has("x")&&s.exported.delete(u),s.note("declared",u,[...o].join(""))}return p}d.declare=e=>F(e);d.typeset=e=>F(e);d.local=e=>F(e,"l");d.readonly=e=>F(e,"r");d.unset=e=>{let[t,s]=$(e,"vfn"),o=0;for(let n of s){let r=/^([A-Za-z_]\w*)\[(.*)\]$/.exec(n),a=r?r[1]:n;if(!/^[A-Za-z_]\w*$/.test(a)){e.err(`bash: unset: \`${n}': not a valid identifier
`),o=1;continue}if((e.sh.attr[a]??"").includes("r")&&!t.f){e.err(`bash: unset: ${a}: cannot unset: readonly variable
`),o=1;continue}if(r){let i=e.sh.vars[a];i instanceof S&&(r[2]==="@"||r[2]==="*"?delete e.sh.vars[a]:e.sh.vars[a]=i.without(e.sh.key(a,r[2])));continue}!t.f&&(e.sh.vars[a]!==void 0||t.v)?(delete e.sh.vars[a],delete e.sh.attr[a],e.sh.exported.delete(a),e.sh.note("unset",a)):t.v||delete e.sh.funcs[a]}return o};var j={errexit:"e",nounset:"u",xtrace:"x",pipefail:"pipefail",noclobber:"C",verbose:"v",noglob:"f",noexec:"n",allexport:"a",monitor:"m",emacs:"emacs",vi:"vi",hashall:"h",braceexpand:"B",history:"H"};d.set=e=>{let t=e.sh.flags??={};if(!e.args.length){e.out(Object.entries(e.sh.vars).sort().map(([s,o])=>`${s}=${o instanceof S?"("+o.keys().map(n=>`[${n}]=${G(o.get(n))}`).join(" ")+")":/[\s$"']/.test(o)?`'${o}'`:o}
`).join(""));return}if(e.args[0]==="--"){e.sh.pos=e.args.slice(1);return}for(let s=0;s<e.args.length;s++){let o=e.args[s];if(!/^[-+]/.test(o)||o==="-"){e.sh.pos=e.args.slice(o==="-"?s+1:s);break}if(o==="--"){e.sh.pos=e.args.slice(s+1);break}for(let n of o.slice(1)){if(n==="o"){let r=e.args[s+1];if(r===void 0||/^[-+]/.test(r)){let a=i=>!!t[j[i]]||i==="braceexpand"||i==="hashall"||i==="history"||i==="emacs"||i==="monitor";e.out(Object.keys(j).sort().map(i=>(o[0]==="-"?`${i.padEnd(15)}	${a(i)?"on":"off"}`:`set ${a(i)?"-":"+"}o ${i}`)+`
`).join(""));continue}if(s++,!j[r])return e.err(`bash: set: ${r}: invalid option name
`),2;t[j[r]]=o[0]==="-",e.sh.note("set-option",r,o[0]==="-");continue}if(!"euxvnfaCmhBH".includes(n))return e.err(`bash: set: ${o[0]}${n}: invalid option
set: usage: set [-abefhkmnptuvxBCEHPT] [-o option-name] [--] [-] [arg ...]
`),2;t[n]=o[0]==="-",e.sh.note("set-option",n,o[0]==="-")}}};d.getopts=e=>{let[t,s,...o]=e.args;if(!t||!s)return e.err(`getopts: usage: getopts optstring name [arg ...]
`),2;let n=e.sh,r=o.length?o:n.pos,a=t.startsWith(":"),i=t.replace(/^:/,""),l=+(n.get("OPTIND")||1),h=n.optState&&n.optState.ind===l?n.optState:n.optState={ind:l,ch:1},p=()=>(n.set(s,"?"),delete n.vars.OPTARG,n.optState=null,1),c=r[l-1];if(c===void 0||c==="-"||!c.startsWith("-"))return p();if(c==="--")return n.set("OPTIND",l+1),p();let f=c[h.ch],g=()=>{h.ch++,h.ch>=c.length&&(h.ind=++l,h.ch=1),n.set("OPTIND",l)},m=i.indexOf(f);if(n.note("getopts",f),m<0||f===":")return g(),a?(n.set(s,"?"),n.set("OPTARG",f)):(e.err(`${n.scriptName??"bash"}: illegal option -- ${f}
`),n.set(s,"?"),delete n.vars.OPTARG),0;if(i[m+1]===":"){let u;return h.ch+1<c.length?(u=c.slice(h.ch+1),h.ind=++l,h.ch=1):(u=r[l],h.ind=l+=2,h.ch=1),n.set("OPTIND",l),u===void 0?(a?(n.set(s,":"),n.set("OPTARG",f)):(e.err(`${n.scriptName??"bash"}: option requires an argument -- ${f}
`),n.set(s,"?"),delete n.vars.OPTARG),0):(n.set(s,f),n.set("OPTARG",u),0)}return g(),n.set(s,f),delete n.vars.OPTARG,0};var H={0:"EXIT",1:"HUP",2:"INT",3:"QUIT",6:"ABRT",9:"KILL",10:"USR1",12:"USR2",13:"PIPE",14:"ALRM",15:"TERM",17:"CHLD",18:"CONT",19:"STOP",20:"TSTP"};d.trap=e=>{let t=[...e.args],s=e.sh.traps,o=a=>{let i=String(a).toUpperCase().replace(/^SIG/,"");return/^\d+$/.test(i)?H[i]:["EXIT","ERR","DEBUG","RETURN",...Object.values(H)].includes(i)?i:null};if(!t.length||t[0]==="-p"){let a=t.slice(1).map(o);return e.out(Object.entries(s).filter(([i])=>!a.length||a.includes(i)).map(([i,l])=>`trap -- '${l.replace(/'/g,"'\\''")}' ${i==="EXIT"||i==="ERR"||i==="DEBUG"||i==="RETURN"?i:"SIG"+i}
`).join("")),0}if(t[0]==="-l")return e.out(Object.entries(H).filter(([a])=>+a).map(([a,i])=>` ${a}) SIG${i}`).join("	").replace(/((?:[^\t]*\t){4}[^\t]*)\t/g,`$1
`)+`
`),0;let n=t.shift();if(/^\d+$/.test(n)&&!t.length&&(t.push(n),n="-"),!t.length)return e.err(`trap: usage: trap [-lp] [[arg] signal_spec ...]
`),2;let r=0;for(let a of t){let i=o(a);if(!i){e.err(`bash: trap: ${a}: invalid signal specification
`),r=1;continue}i==="KILL"||i==="STOP"||(n==="-"?delete s[i]:s[i]=n,e.sh.note("trap-set",i,n))}return r};d.let=e=>{if(!e.args.length)return e.err(`bash: let: expression expected
`),1;let t=0;for(let s of e.args)t=W(s,o=>e.sh.get(o),(o,n)=>e.sh.set(o,n));return e.sh.note("arith",e.args.join(" ")),t?0:1};d.mapfile=e=>{let[t,s]=$(e,"td:n:s:O:"),o=s[0]??"MAPFILE",n=(e.stdin??"").split(t.d===void 0?`
`:t.d||"\0");n.at(-1)===""?n.pop():!t.t&&n.length;let r=t.d===void 0?`
`:t.d||"\0";n=n.map((a,i,l)=>t.t?a:a+(i<l.length-1||(e.stdin??"").endsWith(r)?r:"")),t.s&&(n=n.slice(+t.s)),t.n&&+t.n&&(n=n.slice(0,+t.n));try{e.sh.setArr(o,t.O?n.map((a,i)=>[String(+t.O+i),a]):n,!!t.O)}catch(a){return e.err(`bash: ${e.name}: ${a.message}
`),1}e.sh.note("mapfile",o,n.length)};d.readarray=d.mapfile;var U=["autocd","cdspell","checkwinsize","cmdhist","dotglob","expand_aliases","extglob","failglob","globstar","histappend","lastpipe","nocaseglob","nocasematch","nullglob","progcomp","sourcepath"],pe=new Set(["checkwinsize","cmdhist","expand_aliases","histappend","progcomp","sourcepath","extglob"]);d.shopt=e=>{let[t,s]=$(e,"supqo"),o=e.sh.shopt,n=i=>o[i]??pe.has(i);if(t.s||t.u){for(let i of s){if(!U.includes(i))return e.err(`bash: shopt: ${i}: invalid shell option name
`),1;o[i]=!!t.s,e.sh.note("shopt",i,!!t.s)}return s.length||e.out(U.filter(i=>n(i)===!!t.s).map(i=>`${i.padEnd(15)}	${t.s?"on":"off"}
`).join("")),0}let r=s.length?s:U,a=0;for(let i of r){if(!U.includes(i)){e.err(`bash: shopt: ${i}: invalid shell option name
`),a=1;continue}n(i)||(a=s.length?1:a),t.q||e.out(t.p?`shopt ${n(i)?"-s":"-u"} ${i}
`:`${i.padEnd(15)}	${n(i)?"on":"off"}
`)}return a};d.caller=e=>{let t=e.sh.vars.FUNCNAME,s=t instanceof S?t.vals():[];return s.length<2?1:(e.out(`1 ${s[1]}
`),0)};d.exec=async e=>{if(!e.args.length)return 0;let t=await e.sh.invoke(e.args,e.io);e.exit(t)};d.builtin=e=>{let[t,...s]=e.args;return t?q.has(t)?d[t]({...e,name:t,args:s}):(e.err(`bash: builtin: ${t}: not a shell builtin
`),1):0};d.hash=e=>(e.args[0]==="-r"||e.out(`hash: hash table empty
`),0);d.disown=e=>{let t=e.sh.jobs.at(-1);return t?(e.sh.jobs=e.sh.jobs.filter(s=>s!==t),0):(e.err(`bash: disown: current: no such job
`),1)};d.times=e=>{e.out(`0m0.041s 0m0.018s
0m0.312s 0m0.107s
`)};d.bash=async e=>{let t={forced:!0},s=[...e.args],o=null;for(;s.length&&/^-[a-z]/.test(s[0]);){let i=s.shift().slice(1);for(let l of i)if(l==="c")o=s.shift()??"";else if("xeuvn".includes(l))t[l]=!0;else if(!"il".includes(l))return e.err(`bash: -${l}: invalid option
`),2}if(s[0]==="--version")return e.out(`GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)
`),0;if(o!==null)return e.sh.script(o,s[0]??"bash",s.slice(1),e.io,"bash -c",t);if(s.length){let i=e.abs(s[0]),l;try{l=e.vfs.get(i,{who:e.who})}catch(p){return e.err(`bash: ${s[0]}: ${p.message}
`),127}if(l.t==="d")return e.err(`bash: ${s[0]}: Is a directory
`),126;let h=e.vfs.read(i,e.who);return e.sh.note("read",i),l.bin?(e.err(`${s[0]}: ${s[0]}: cannot execute binary file
`),126):t.n?e.sh.checkSyntax(h,s[0],e.io):e.sh.script(h,s[0],s.slice(1),e.io,i,t)}if(e.io.in!=null&&!e.tty)return e.sh.script(e.io.in,"bash",[],e.io,"bash",t);if(e.io.in)return e.sh.script(e.io.in,"bash",[],e.io,"bash",t);let n=e.sh.cwd,r=Object.fromEntries([...e.sh.exported].map(i=>[i,e.sh.vars[i]])),a=e.sh.user.name;return e.sh.pushFrame("bash",()=>{e.sh.login(a),e.sh.cwd=n,Object.assign(e.sh.vars,r);for(let i of Object.keys(r))e.sh.exported.add(i);e.sh.vars.PWD=n}),0};d.sh=d.dash=d.bash;d.env=async e=>{let t=[...e.args],s={...e.sh.vars};for(;/^\w+=/.test(t[0]??"");){let o=t.shift();e.sh.set(o.split("=")[0],o.slice(o.indexOf("=")+1)),e.sh.exported.add(o.split("=")[0])}if(t.length){let o=await e.sh.invoke(t,e.io);return e.sh.vars=s,o}e.out([...e.sh.exported].map(o=>`${o}=${e.sh.get(o)}
`).join("")),e.sh.vars=s};d.printenv=e=>{if(!e.args.length)return d.env(e);let t=0;for(let s of e.args)e.sh.exported.has(s)?e.out(e.sh.get(s)+`
`):t=1;return t};d.alias=e=>{let t=e.sh.aliases;if(!e.args.length){e.out(Object.entries(t).sort().map(([o,n])=>`alias ${o}='${n}'
`).join(""));return}let s=0;for(let o of e.args){let n=o.indexOf("=");n>0?(t[o.slice(0,n)]=o.slice(n+1),e.sh.note("alias-set",o.slice(0,n))):t[o]!==void 0?e.out(`alias ${o}='${t[o]}'
`):(e.err(`bash: alias: ${o}: not found
`),s=1)}return s};d.unalias=e=>{if(e.args[0]==="-a"){e.sh.aliases={};return}for(let t of e.args){if(e.sh.aliases[t]===void 0)return e.err(`bash: unalias: ${t}: not found
`),1;delete e.sh.aliases[t]}};d.history=e=>{if(e.args[0]==="-c"){e.sh.history.length=0;return}let t=+e.args[0]||1e9,s=e.sh.history;e.out(s.map((o,n)=>`${String(n+1).padStart(5)}  ${o}
`).slice(-t).join(""))};var ce=new Set(["if","then","else","elif","fi","case","esac","for","select","while","until","do","done","in","function","time","{","}","!","[[","]]","coproc"]);d.type=e=>{let[t,s]=$(e,"atf"),o=0;for(let n of s){if(ce.has(n)){e.out(t.t?`keyword
`:`${n} is a shell keyword
`);continue}if(e.sh.funcs[n]&&!t.t){e.out(`${n} is a function
${e.sh.funcSrc?.[n]??n+" ()"}
`);continue}let r=e.sh.aliases[n],a=e.sh.find(n);r!==void 0?e.out(t.t?`alias
`:`${n} is aliased to \`${r}'
`):!a||a.kind==="path"&&!e.vfs.exists(a.path)?(e.err(`bash: type: ${n}: not found
`),o=1):e.out(t.t?{builtin:"builtin",func:"function",path:"file"}[a.kind]+`
`:a.kind==="builtin"?`${n} is a shell builtin
`:a.kind==="func"?`${n} is a function
`:`${n} is ${a.path}
`)}return o};d.command=async e=>{let[t,s]=$(e,"vV",{},{stopAtFirst:!0});if(t.v||t.V){let o=e.sh.find(s[0]);return o?(e.out((o.path??s[0])+`
`),0):1}return e.sh.invoke(s,e.io)};d.which=e=>{let[,t]=$(e,"a"),s=0;for(let o of t){let n=e.sh.vars.PATH.split(":").map(r=>r+"/"+o).find(r=>{let a=e.vfs.tryGet(r);return a?.t==="f"&&e.vfs.can(a,"x",e.who)});n?e.out(n+`
`):s=1}return s};d.whereis=e=>{for(let t of e.args)e.out(`${t}:${["/usr/bin/","/usr/sbin/","/usr/local/bin/","/etc/"].map(s=>s+t).filter(s=>e.vfs.exists(s)).map(s=>" "+s).join("")}${A[t]?` /usr/share/man/man1/${t}.1.gz`:""}
`)};d.exit=e=>{let t=e.args[0];return t!==void 0&&!/^-?\d+$/.test(t)?(e.err(`bash: exit: ${t}: numeric argument required
`),e.exit(2)):e.exit(((+(t??e.sh.code)||0)%256+256)%256)};d.logout=d.exit;d.return=e=>!e.sh.scopes.length&&!e.sh.sourcing?(e.err("bash: return: can only `return' from a function or sourced script\n"),1):e.loop("return",((+(e.args[0]??e.sh.code)||0)%256+256)%256);d.break=e=>e.loop("break",0,+(e.args[0]??1));d.continue=e=>e.loop("continue",0,+(e.args[0]??1));d.shift=e=>{let t=e.args[0]??"1";if(!/^\d+$/.test(t))return e.err(/^-\d+$/.test(t)?`bash: shift: ${t}: shift count out of range
`:`bash: shift: ${t}: numeric argument required
`),1;let s=+t;if(s>e.sh.pos.length)return 1;e.sh.pos=e.sh.pos.slice(s)};d.eval=e=>e.sub(e.args.join(" "));d.source=async e=>{if(!e.args[0])return e.err(`bash: source: filename argument required
`),2;let t=e.abs(e.args[0]),s=e.vfs.read(t,e.who);e.sh.note("sourced",t);let o=e.sh,n=o.vars.BASH_SOURCE,r=o.pos;o.vars.BASH_SOURCE=S.of([e.args[0],...n instanceof S?n.vals():[]]),e.args.length>1&&(o.pos=e.args.slice(1)),o.sourcing=(o.sourcing??0)+1;try{return await e.sub(s)}catch(a){if(a?.constructor?.name==="LoopSig"&&a.kind==="return")return a.code??0;throw a}finally{o.sourcing--,n===void 0?delete o.vars.BASH_SOURCE:o.vars.BASH_SOURCE=n,e.args.length>1&&(o.pos=r)}};d["."]=d.source;d.read=async e=>{let[t,s]=$(e,"rsep:n:N:t:a:d:u:i:"),o=t.d===void 0?`
`:t.d===""?"\0":t.d[0],n,r=!1,a=m=>{if(t.n||t.N){let w=Math.min(+(t.n??t.N),m.length),y=t.N?w:Math.min(w,m.indexOf(o)<0?w:m.indexOf(o));return[m.slice(0,y),m.slice(y+(m[y]===o&&!t.N?1:0)),!1]}let u=m.indexOf(o);return u<0?[m,"",!0]:[m.slice(0,u),m.slice(u+1),!1]};if(e.io.feed){if(!e.io.feed.s)return 1;[n,e.io.feed.s,r]=a(e.io.feed.s)}else if(e.stdin!=null){if(!e.stdin)return 1;[n,,r]=a(e.stdin)}else{if(t.t!==void 0&&+t.t==0)return 0;if(n=await e.term.ask(t.p??"",{secret:!!t.s}),n==null)return 1;t.n&&(n=n.slice(0,+t.n))}t.r||(n=n.replace(/\\(.)/g,"$1").replace(/\\$/,""));let i=e.sh.ifs(),l=[...i].filter(m=>` 	
`.includes(m)).join(""),h=m=>l?m.replace(new RegExp(`^[${l}]+|[${l}]+$`,"g"),""):m;if(t.a!==void 0)return e.sh.setArr(t.a,V(n,i).ws),e.sh.note("read","array"),r&&n===""?1:0;let p=s.length?s:["REPLY"];if(p.length===1&&!s.length)return e.sh.set("REPLY",n),r&&n===""?1:0;let c=h(n),f=[...i].filter(m=>!` 	
`.includes(m)),g=new RegExp(l&&f.length?`[${l.replace(/[\]\\^-]/g,"\\$&")}]*[${f.join("").replace(/[\]\\^-]/g,"\\$&")}][${l.replace(/[\]\\^-]/g,"\\$&")}]*|[${l.replace(/[\]\\^-]/g,"\\$&")}]+`:f.length?`[${f.join("").replace(/[\]\\^-]/g,"\\$&")}]`:`[${(l||" ").replace(/[\]\\^-]/g,"\\$&")}]+`);for(let m=0;m<p.length;m++){if(m===p.length-1){let w=c;f.length&&new RegExp(`[${f.join("").replace(/[\]\\^-]/g,"\\$&")}]$`).test(w)&&!w.slice(0,-1).match(g)&&(w=w.slice(0,-1)),e.sh.set(p[m],w);break}let u=g.exec(c);if(!u){e.sh.set(p[m],c),c="";continue}e.sh.set(p[m],c.slice(0,u.index)),c=c.slice(u.index+u[0].length)}return r&&n===""||r?1:0};function M(e,t){let s=r=>{if(!/^\s*-?\d+\s*$/.test(r))throw new E(`bash: ${t.name}: ${r}: integer expression expected`,2);return+r},o=e.indexOf("-o");if(o>0)return M(e.slice(0,o),t)||M(e.slice(o+1),t);let n=e.indexOf("-a");if(n>0)return M(e.slice(0,n),t)&&M(e.slice(n+1),t);if(e[0]==="!")return!M(e.slice(1),t);if(!e.length)return!1;if(e.length===1)return e[0]!=="";if(e.length===2){let[r,a]=e;if(r==="-z")return a==="";if(r==="-n")return a!=="";let i=t.abs(a),l=t.vfs.tryGet(i,{who:t.who}),h=t.vfs.tryGet(i,{follow:!1}),p={e:()=>!!l,f:()=>l?.t==="f",d:()=>l?.t==="d",L:()=>h?.t==="l",h:()=>h?.t==="l",r:()=>l&&t.vfs.can(l,"r",t.who),w:()=>l&&t.vfs.can(l,"w",t.who),x:()=>l&&t.vfs.can(l,"x",t.who),s:()=>l&&t.vfs.size(l)>0,u:()=>l&&!!(l.mode&2048),g:()=>l&&!!(l.mode&1024),k:()=>l&&!!(l.mode&512),O:()=>l&&l.u===t.who.name,G:()=>l&&l.g===(t.who.group??t.who.name),p:()=>!1,S:()=>!1,b:()=>!1,c:()=>!!l&&/^\/dev\/(null|tty|zero|random|urandom)$/.test(i),t:()=>!1,N:()=>!!l}[r[1]];if(r.length===2&&p)return!!p();throw new E(`bash: ${t.name}: ${r}: unary operator expected`,2)}if(e.length===3){let[r,a,i]=e,l={"=":()=>r===i,"==":()=>r===i,"!=":()=>r!==i,"-eq":()=>s(r)===s(i),"-ne":()=>s(r)!==s(i),"-lt":()=>s(r)<s(i),"-le":()=>s(r)<=s(i),"-gt":()=>s(r)>s(i),"-ge":()=>s(r)>=s(i),"<":()=>r<i,">":()=>r>i,"-nt":()=>{let h=t.vfs.tryGet(t.abs(r)),p=t.vfs.tryGet(t.abs(i));return!!h&&(!p||h.m>p.m)},"-ot":()=>{let h=t.vfs.tryGet(t.abs(r)),p=t.vfs.tryGet(t.abs(i));return!!p&&(!h||h.m<p.m)},"-ef":()=>{let h=t.vfs.tryGet(t.abs(r)),p=t.vfs.tryGet(t.abs(i));return!!h&&h===p}}[a];if(l)return l();throw new E(`bash: ${t.name}: ${a}: binary operator expected`,2)}throw new E(`bash: ${t.name}: too many arguments`,2)}d.test=e=>+!M(e.args,e);d["["]=e=>e.args.at(-1)!=="]"?(e.err("bash: [: missing `]'\n"),2):+!M(e.args.slice(0,-1),e);d.help=e=>{if(e.args[0])return d.man(e);let t=[...q].filter(s=>/^[a-z]/.test(s)&&!s.includes("_")).sort();e.out(`Shell School bash, a simulated shell. These commands are built in:

${ee(t.map(s=>({s:"  "+s,w:s.length+2})),e.term?.cols??80)}
Try 'man ls' for a manual page, 'type cd' to see what a command is,
or open the Command Guide app for every command with examples.
`)};d.sleep=async e=>{if(!e.args.length)throw new E(`sleep: missing operand
Try 'sleep --help' for more information.`);let t=/^(\d*\.?\d+)([smhd]?)$/.exec(e.args[0]);if(!t)throw new E(`sleep: invalid time interval '${e.args[0]}'
Try 'sleep --help' for more information.`);await e.wait(+t[1]*({m:60,h:3600,d:86400}[t[2]]??1)*1e3)};d.seq=e=>{let[t,s]=$({...e,args:e.args.map(h=>/^-\d/.test(h)?"\0"+h:h)},"s:w",{}),o=s.map(h=>Number(h.replace("\0","")));if(!o.length||o.some(Number.isNaN))throw new E(o.length?`seq: invalid floating point argument: '${s[o.findIndex(Number.isNaN)]}'`:"seq: missing operand");let[n,r,a]=o.length===1?[1,1,o[0]]:o.length===2?[o[0],1,o[1]]:o,i=[];for(let h=n;(r>0?h<=a+1e-9:h>=a-1e-9)&&(i.push(String(+h.toFixed(10))),!(i.length>1e5||!r));h+=r);let l=t.w?Math.max(...i.map(h=>h.length)):0;i.length&&e.out(i.map(h=>h.padStart(l,"0")).join(t.s??`
`)+`
`)};d.yes=async e=>{let t=(e.args.join(" ")||"y")+`
`;if(!e.tty){e.out(t.repeat(2e3));return}for(;;)e.out(t.repeat(4)),await e.wait(30)};function me(e){let t=A[e];if(!t)return null;let s=(a,i,l=74)=>{let h=[],p="";for(let c of a.split(" "))(p+" "+c).length>l-i?(h.push(p),p=c):p=p?p+" "+c:c;return h.push(p),h.map(c=>" ".repeat(i)+c).join(`
`)},o=e.toUpperCase()+`(${t.sec??1})`,n=a=>`${x.b}${a}${x.r}
`,r=`${o}${"User Commands".padStart(Math.floor(91/2)-o.length)}${o.padStart(78-Math.floor(91/2))}

${n("NAME")}       ${e} - ${t.sum}

${n("SYNOPSIS")}${t.syn.split(`
`).map(a=>"       "+a).join(`
`)}

${n("DESCRIPTION")}${s(t.desc??t.sum[0].toUpperCase()+t.sum.slice(1)+".",7)}
`;return t.opts?.length&&(r+=`
${n("OPTIONS")}`+t.opts.map(([a,i])=>`       ${x.b}${a}${x.r}
${s(i,14)}
`).join(`
`)),t.ex?.length&&(r+=`
${n("EXAMPLES")}`+t.ex.map(([a,i])=>`       ${x.grn}${a}${x.r}
${s(i,14)}
`).join(`
`)),t.see&&(r+=`
${n("SEE ALSO")}       ${t.see}
`),r+`
Shell School${o.padStart(66)}
`}d.man=async e=>{let[t,s]=$(e,"kf");if(t.f&&s.length)return d.whatis({...e,args:s});if(!s.length)return e.out(`What manual page do you want?
For example, try 'man man'.
`),1;if(t.k){let r=s[0].toLowerCase(),a=Object.entries(A).filter(([i,l])=>i.includes(r)||l.sum.toLowerCase().includes(r));return a.length?(e.out(a.map(([i,l])=>`${i} (${l.sec??1})`.padEnd(21)+`- ${l.sum}
`).join("")),0):(e.out(`${s[0]}: nothing appropriate.
`),16)}let o=/^\d$/.test(s[0])?s[1]:s[0],n=me(o);if(!n)return e.err(`No manual entry for ${o}
`),16;e.sh.note("man",o),e.tty?await e.term.pager(n,{title:`Manual page ${o}(${A[o].sec??1})`,man:!0}):e.out(n.replace(/\x1b\[[\d;]*m/g,""))};d.apropos=e=>d.man({...e,args:["-k",...e.args]});d.whatis=e=>{let t=0;for(let s of e.args)A[s]?e.out(`${s} (${A[s].sec??1})`.padEnd(21)+`- ${A[s].sum}
`):(e.err(`${s}: nothing appropriate.
`),t=16);return t};function Te(){for(let e of Object.keys(d)){let t=d[e];["echo","printf","[","test","cowsay"].includes(e)||(d[e]=s=>{if(s.args.includes("--help")&&A[e]&&s.args.indexOf("--help")===s.args.length-1&&(e!=="sudo"&&e!=="xargs"||s.args.length===1)){let o=A[e];return s.out(`Usage: ${o.syn.replace(/\n/g,`
  or:  `)}
${o.sum[0].toUpperCase()+o.sum.slice(1)}.

`+(o.opts??[]).map(([n,r])=>(n.length>21?`  ${n}
${" ".repeat(26)}`:`  ${n}`.padEnd(26))+r+`
`).join("")),s.sh.note("help",e),0}return s.args[0]==="--version"&&!t.ownVersion?(s.out(`${e} (Shell School simulation) 1.0
`),0):t(s)})}}export{ge as a,re as b,A as c,Se as d,x as e,d as f,Ee as g,J as h,D as i,le as j,B as k,ee as l,he as m,ue as n,fe as o,Z as p,M as q,me as r,Te as s};
