var v=["Getting around","Files and folders","Reading files","Editing","Searching","Text processing","Permissions and users","Processes and jobs","Shell and scripting","Archives","Packages","Network","Services and logs","Accounts and access","Remote access","Disks","System info","Help"],g=String.raw`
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
grep|print lines that match a pattern|grep [option]... pattern [file]...|-i~ignore case;-r~search folders;-n~show line numbers;-v~lines that do NOT match;-c~count matching lines;-l~only the file names;-w~whole words only;-o~only the part that matched;-E~extended patterns: + ? | ( );-F~plain text, no pattern;-A N~N lines after each match;-B N~N lines before;-C N~N lines around;-q~print nothing, just set the exit code;--include=GLOB~with -r, only these files;-e PATTERN~another pattern, any of them may match;-f FILE~read the patterns from a file;-P~Perl patterns: \d, \K, look-around;-x~the whole line must match;-L~files without a match;-m N~stop after N matches;-H -h~always or never show the file name;-s~no messages about missing files;-a~treat a binary file as text;--color=always~keep the colours in a pipe|grep -i error syslog~Any case;grep -rn password /etc~Search a folder, with line numbers;grep -v '^#' config~Hide comment lines;grep -Eo '[0-9.]{7,15}' log~Pull out things that look like IP addresses
which|show which program a command runs|which command...||which python3~The first match in your PATH
whereis|find a program and its manual|whereis command...||whereis ls~Program and manual page
xargs|turn input into arguments for a command|xargs [option]... [command]|-n N~at most N arguments each time;-I {}~put each line where {} is;-0~read names from find -print0;-L N~N lines each time;-d CHAR~the arguments are separated by CHAR;-P N~up to N commands at the same time;-r~do nothing if there is no input;-t~show each command|find . -name '*.log' | xargs wc -l~Count lines in every match;cat hosts | xargs -I {} ping -c 1 {}~One command for each line
#Text processing
sort|sort lines|sort [option]... [file]...|-n~by number;-r~reverse;-u~remove duplicates;-h~understand sizes like 2K and 1G;-k N~by field N;-t CHAR~fields are separated by CHAR;-V~version and IP address order;-k N,M~by field N to M. Letters behind it count only for this key: -k2,2nr;-s~keep the order of equal lines;-c~only check whether the file is sorted;-M~by the name of the month;-g~numbers such as 1e3;-b~ignore blanks in front;-f~upper and lower case are the same;-o FILE~write to FILE, which may be the input;-R~shuffle|sort -n sizes.txt~10 comes after 9;sort -t: -k3 -n /etc/passwd~By user ID;du -h * | sort -h~By size
uniq|collapse repeated neighbouring lines|uniq [option]... [file]|-c~count how many;-d~only repeated lines;-u~only lines that appear once;-i~ignore case;-D~print all repeated lines;-f N~do not compare the first N fields;-s N~do not compare the first N characters;-w N~compare only N characters|sort names | uniq -c | sort -rn~The classic top list. Always sort first
cut|print parts of each line|cut option... [file]...|-d CHAR~the character between fields;-f LIST~which fields, for example 1,3 or 2-;-c LIST~which characters;-b LIST~which bytes;-s~leave out lines without the separator;--complement~everything except these fields;--output-delimiter=TEXT~what to print between fields|cut -d: -f1 /etc/passwd~Every user name;cut -c1-15 syslog~The first 15 characters
tr|swap or delete characters|tr [option]... set1 [set2]|-d~delete the characters in set1;-s~squeeze repeats into one;-c~everything except set1;[:upper:] [:lower:] [:digit:] [:punct:] [:space:]~names for groups of characters;\n \t \r~line end, tab and carriage return|tr a-z A-Z < notes.txt~To upper case;tr -d '\r' < dos.txt > unix.txt~Fix Windows line ends;tr -s ' '~Squeeze spaces
paste|join files side by side|paste [option]... file...|-d CHAR~use CHAR between columns;-s~one file per line;- -~read standard input as two columns|paste -d, names.txt ages.txt~Build a CSV
tee|write to a file and the screen|tee [option]... file...|-a~add to the file instead of replacing it|make | tee build.log~See it and save it;echo x | sudo tee -a /etc/hosts~Write a protected file
column|line text up in columns|column [option]... [file]|-t~make a table;-s CHAR~fields are separated by CHAR;-o TEXT~text between the columns of the output;-N NAMES~names for the header;-R LIST~these columns to the right|column -t -s, users.csv~Read a CSV comfortably
sed|edit text as it flows past|sed [option]... 'script' [file]...|s/old/new/~replace the first match on each line;s/old/new/g~replace every match;Nd~delete line N;/text/d~delete matching lines;-n 'Np'~print only line N;-i~change the file itself;-E~extended patterns;-e SCRIPT~several scripts;-f FILE~read the script from a file;-i.bak~change the file, and keep a copy;-s~treat each file on its own;p~print the line;a TEXT, i TEXT, c TEXT~append, insert or change a line;y/abc/xyz/~swap characters;q~stop here;n, N, h, H, g, G, x, D, P~the next line and the hold space;b, t, :label~jump|sed 's/http/https/g' links.txt~Print with replacements;sed -n '10,20p' app.log~Lines 10 to 20;sed -i 's/8080/80/' app.conf~Change the file
awk|work with columns and totals|awk [option]... 'pattern { action }' [file]...|$1 $2 ... $NF~the first, second and last field;NR~line number;-F CHAR~fields are separated by CHAR;BEGIN END~run before the first or after the last line;-v NAME=VALUE~give the program a value;-f FILE~read the program from a file;FS OFS RS ORS~separators for input and output;length substr index split sub gsub match sprintf tolower~the most useful functions;FPAT~describe the fields instead of the separators (GNU awk)|awk '{print $1, $3}' data~Two columns;awk -F: '$3 >= 1000 {print $1}' /etc/passwd~Rows that pass a test;awk '{s+=$5} END {print s}' sizes~Add up a column
jq|filter and change JSON|jq [option]... filter [file]...|.name~the value of a key;.[]~every element;select(TEST)~keep only what passes the test;-r~plain text, without quotes;-c~one result per line;-s~read everything into one array;-n~start without input;-R~read lines of text, not JSON;--arg NAME VALUE~give the filter a text;-e~exit code 1 if the result is null or false|jq . events.json~Pretty print;jq -r '.user' events.json~One value per event;jq 'select(.status >= 500)' log.json~Only some events;jq -r '[.ts, .user] | @csv' events.json~JSON to CSV
join|join two sorted files on a common field|join [option]... file1 file2|-t CHAR~the character between fields;-1 N~the common field is field N in file 1;-2 N~and in file 2;-a N~also print lines of file N without a partner;-v N~only the lines of file N without a partner;-o LIST~which fields, for example 1.1,2.2;-e TEXT~text for missing fields;--header~the first lines are headers|join -t, users.csv depts.csv~Both must be sorted by the common field;join -v1 seen.txt known.txt~What is not known
split|cut a file into pieces|split [option]... [file [prefix]]|-l N~N lines per piece;-b SIZE~SIZE bytes per piece, for example 10M;-n N~N pieces;-d~number the pieces;-a N~length of the suffix;--additional-suffix=TEXT~text at the end of each name|split -l 10000 big.log part_~part_aa, part_ab and so on
shuf|shuffle lines|shuf [option]... [file]|-n N~at most N lines;-i A-B~numbers from A to B;-e~use the arguments as lines|shuf -n 20 big.log~A fair sample of a big file
iconv|change the encoding of a text|iconv -f FROM -t TO [file]...|-f NAME~the encoding of the input;-t NAME~the encoding of the output;-c~leave out what cannot be shown;-o FILE~write to FILE;-l~list the encodings|iconv -f UTF-16 -t UTF-8 export.txt > clean.txt~A file from Windows;iconv -f WINDOWS-1252 -t UTF-8 old.csv~An old spreadsheet export
dos2unix|change Windows line ends to Unix|dos2unix [option]... [file]...|-n~keep the input, write to a new file;-q~no messages|dos2unix export.csv~Changes the file itself;dos2unix -n in.csv out.csv~Into a new file
unix2dos|change Unix line ends to Windows|unix2dos [option]... [file]...|-n~keep the input, write to a new file|unix2dos -n list.txt for-windows.txt~For an old Windows program
od|show the bytes of a file|od [option]... [file]...|-c~as characters, with \n and \r;-t x1~as hexadecimal bytes;-A x~addresses in hexadecimal;-A n~no addresses;-N N~only N bytes|od -c notes.txt~See what is really there;head -c 4 file | od -An -tx1~The first four bytes
numfmt|convert numbers to and from K, M and G|numfmt [option]... [number]...|--to=iec~units of 1024;--to=si~units of 1000;--from=iec~understand 2K and 1M;--field=N~change field N|numfmt --to=iec 1536000~1.5M
expand|change tabs to spaces|expand [option]... [file]...|-t N~a tab every N columns|expand -t 4 code.txt~For tools that count columns
unexpand|change spaces to tabs|unexpand [option]... [file]...|-a~everywhere, not only at the start;-t N~a tab every N columns|unexpand -a table.txt~Spaces become tabs
gawk|GNU awk, the same as awk on this server|gawk [option]... 'pattern { action }' [file]...||gawk --version~Which awk is this?
zgrep|grep in compressed files|zgrep [option]... pattern [file]...|-i -c -n -E~all options of grep|zgrep -c 'Failed password' auth.log.2.gz~No need to unpack it first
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
`;function w(t){let e={},n="";for(let o of t.trim().split(`
`)){if(o[0]==="#"){n=o.slice(1);continue}let i=o.split("|"),[r,p,u]=i,a=i.slice(3).join("|"),l=y(a),m=a.slice(0,l),f=a.slice(l+1),d=h=>h?h.split(new RegExp("(?<=~[^;]*);(?=[^;]*~)")).map(s=>{let c=s.startsWith("~~")?1:s.indexOf("~",s[0]==="~"?1:0);return[s.slice(0,c),s.slice(c+1)]}):[];e[r]={cat:n,sum:p,syn:u,opts:d(m),ex:d(f),sec:["apt","dpkg","ip","ss","ping","sudo","updatedb","traceroute","logrotate","dmesg","run-parts","useradd","adduser","usermod","userdel","groupadd","groupdel","chpasswd","visudo","sshd","mount","umount","findmnt","fdisk","mkfs.ext4","blkid","lsof","swapon","nginx","service","netplan","ufw","auditctl","augenrules","ausearch","pvcreate","pvs","vgcreate","vgextend","vgs","lvcreate","lvextend","lvs","lvremove","resize2fs","mkswap","swapoff","fsck","vmstat","iotop","sysctl","lsmod","modprobe","modinfo","update-grub","lynis","apt-cache","apt-mark"].includes(r)?8:1}}return e}function y(t){for(let e=0;e<t.length;e++)if(t[e]==="|"&&!(t[e-1]===" "&&t[e+1]===" "))return e;return t.length}var b=w(g);export{v as a,w as b,b as c};
