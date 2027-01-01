var e=String.raw`
#The terminal
tmux|keep terminals alive and split them|tmux [command [flags]]|new -s NAME~start a session with a name;ls~list the sessions;attach -t NAME~go back into a session;detach~leave it, it goes on working (Ctrl+b d);split-window -h~a second pane beside this one (Ctrl+b %);split-window -v~a second pane below (Ctrl+b ");new-window -n NAME~one more window (Ctrl+b c);send-keys -t NAME 'cmd' Enter~type into a session from outside;pipe-pane -o 'cat >> FILE'~write everything into a file;kill-session -t NAME~end a session;source-file FILE~read settings again|tmux new -s work~Start;tmux attach -t work~Come back
script|write a terminal session into a file|script [option]... [file]|-a~add to the file;-q~say nothing;-c CMD~run one command and end;-T FILE~also write the timing, for scriptreplay;-O FILE~name of the log|script -T day1.tm day1.log~Record until you type exit
scriptreplay|play a recorded session again|scriptreplay -T timing [-O] log [divisor]|-T FILE~the timing file;-d N~N times faster;-m SECONDS~longest pause|scriptreplay -T day1.tm day1.log 5
ts|put the time in front of every line|ts [format]||ping web01 | ts '%F %T'
#Installing tools
pipx|install Python programs, each in a box of its own|pipx command [option]...|install NAME==VERSION~install exactly this version;list~what is installed;upgrade NAME~a newer version;uninstall NAME~remove it and its libraries;ensurepath~put ~/.local/bin into PATH;run NAME~use it once without installing;runpip NAME list~the libraries in its box|pipx install tidescan==2.3.1
pip|the package tool of Python|pip command [option]...|install NAME~into a virtual environment;index versions NAME~which versions exist;download NAME~only fetch the file;hash FILE~checksum of a package file;show NAME~who made it|pip index versions tidescan
go|the tools of the Go language|go command [argument]...|install MODULE@VERSION~build and install a program into ~/go/bin;version -m FILE~from which module and version was it built;env GOPATH~where Go keeps things;clean -modcache~remove downloaded sources|go install boatyard.example/harbour/keel@v1.4.2
minisign|small, simple signatures for files|minisign -V -p key.pub -m FILE|-V~verify;-m FILE~the file;-p FILE~public key in a file;-P KEY~public key as text;-x FILE~the signature, if it is not FILE.minisig;-G~make a key pair;-S~sign|minisign -Vm tool.tar.gz -p maker.pub
#Evidence
exiftool|read and remove the hidden data of pictures and documents|exiftool [option]... file...|-TAG~show only this one, for example -Author;-all=~remove everything that can go;-overwrite_original~keep no copy;-s~short names of the tags;-csv~a table;-r~folders too|exiftool -all= photo.jpg~Keeps the old one as photo.jpg_original
#Secrets
pass|the standard unix password manager|pass [command] [name]|insert NAME~store a password that you have;generate NAME LENGTH~make a new one;show NAME~print it;-c NAME~copy it for 45 seconds;ls~the tree;rm NAME~delete;edit NAME~change it;find TEXT~search the names|pass generate client/portal 24
oathtool|one-time codes, as an authenticator app shows them|oathtool --totp -b SECRET|--totp~codes that change with the time;-b~the secret is written in base32;-d N~N digits|oathtool --totp -b JBSWY3DPEHPK3PXP
gitleaks|look for passwords and keys in files|gitleaks dir [path] [option]...|-v~show every finding;--redact~hide the secret itself;-r FILE~write a report;--no-banner~without the picture|gitleaks dir ~/notes -v --redact
#Unknown files
7z|pack and unpack archives, also with a password|7z command [switch]... archive [file]...|a~add files;l~list;x~unpack with folders;t~test;-pTEXT~password;-mhe=on~hide the names of the files too;-oDIR~unpack into DIR (no space)|7z a -pinfected -mhe=on sample.7z sample.bin
clamscan|look for known malware|clamscan [option]... [file]...|-r~folders too;-i~print only what was found;-d FILE~use this list of signatures;--alert-encrypted=yes~report archives that nobody can look into;--no-summary~only the lines|clamscan -r ~/incoming
sigtool|make signatures for clamscan|sigtool --md5 FILE||sigtool --sha256 sample.bin > own.hsb
#Data that must disappear
fstrim|tell an SSD which pages are free|fstrim [-v] mountpoint|-v~say how much;-a~all file systems|sudo fstrim -v /mnt/work
blkdiscard|throw away everything on an SSD|blkdiscard [-f] [-s] device|-f~really;-s~secure, if the drive can|sudo blkdiscard -f /dev/nvme1n1
#Backups
restic|encrypted backups with snapshots|restic -r REPO command [option]...|init~make a repository;backup PATH~save;snapshots~list;ls ID~what is inside;restore ID --target DIR~bring it back;check --read-data~read and verify every byte;forget --keep-daily N --prune~throw away old ones;diff ID ID~what changed;-r sftp:user@host:/path~a repository on another server;--exclude PATTERN~leave this out;--tag NAME~a label|restic -r /mnt/usb/repo backup ~/work;restic -r /mnt/usb/repo restore latest --target /tmp/back
#The way out
wg|show WireGuard tunnels, make keys|wg [show|genkey|pubkey]|show~tunnels, peers, last handshake;genkey~a new private key;pubkey~the public key for a private key from stdin|sudo wg show;wg genkey | tee private.key | wg pubkey > public.key
wg-quick|switch a tunnel on or off|wg-quick up|down NAME||sudo wg-quick up wg0~Uses /etc/wireguard/wg0.conf
tidescan|find pages on a web server (invented tool)|tidescan -w WORDLIST [option]... URL|-w FILE~list of words;-r N~requests in a second (without it: 200);-A TEXT~User-Agent;-x EXT~also try this ending;-o FILE~write the results into a file;-V~version|tidescan -w words.txt -r 10 https://test.example/
keel|ask a few ports (invented tool)|keel -host NAME -ports LIST|-host NAME~computer;-ports LIST~for example 22,80,443;-version~version|keel -host range.example -ports 22,443
`;export{e as a};
