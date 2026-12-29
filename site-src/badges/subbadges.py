# A badge for every sub-module of every track except Foundations. SITE=... python3 subbadges.py  ->  assets/badges/<track>/NN.svg
import json,os
from badges import text,width,pt,P,D,W,hexa,rim,G,T,B,V,K,O_,Y,R_,M,Lm
from icons import I
SITE=os.environ.get('SITE','/home/claude/shellschool.github.io')
MAP=dict(
web='Recon:glass Logins:door Sessions:clock JWT_and_SSO:token IDOR:idcard SQL_injection:dbinj XSS:script Clickjacking:frames SSRF:loop XXE:xml File_upload:folderup Injection:syringe Templates:template Logic_flaws:flow Smuggling:layers Redirects:redirect DOM_attacks:tree Race:race WebSockets:sockets CMS_testing:blocks Misconfig:sliders Weak_crypto:key Supply_chain:chain Error_logs:log Code_review:codelook WAF_bypass:wallhole Reporting:report',
network='Port_scanning:radar Perimeter:globe Services:server SMB:folders SNMP_and_FTP:files DNS_attacks:dnssign Vuln_scanning:scan TLS_and_SSH:locks Passwords:padcrack Exploitation:rocket ARP_spoofing:middle Pivoting:tunnel VPN_and_VLAN:firewall Devices:router IPv6:ipv6 Mail_and_data:datamail IDS_evasion:eyeoff Remote_access:remote After_access:flag Reporting:report',
ad='AD_basics:domain Enumeration:people Spraying:spray Kerberoasting:roast NTLM_relay:relay Credentials:dump Lateral_moves:sideways ACL_abuse:acl Delegation:delegate AD_CS:cert GPO_and_trust:policy Known_flaws:cve Domain_admin:crown Persistence:anchor Hybrid_ID:hybrid SQL_and_mail:mssql Shadow_keys:shadowkey Hardening:shield Reporting:report Detection:shieldeye Recovery:recover',
cloud='Cloud_basics:cloud First_access:door AWS_IAM:key S3_storage:bucket Lambda:lambda_ AWS_data:dbs AWS_privesc:cloudup Federation:idcard Entra_ID:tenant Azure_RBAC:people Key_Vault:vault GCP_IAM:cloudeye GCP_storage:cloudbox CI/CD_secrets:pipeline Cloud_tools:toolbox Cloud_networks:boxnet M365_attacks:office Cloud_logs:log Response:siren Guardrails:policy Hardening:cloudshield',
api='API_docs:apidoc REST_testing:rest Object_access:objects Tokens:token Mass_assign:mass Rate_limits:gauge GraphQL:graph SOAP_and_gRPC:soap API_injection:syringe Functions:funcs JWT_and_OIDC:jwt API_keys:key Gateways:gateway Shadow_APIs:ghost Business_flow:cart Third_parties:plugins Webhooks:sockets Safe_design:shieldeye Automation:gear',
llm='LLM_basics:brain Injection:prompt Jailbreaks:jail Multimodal:photo RAG:rag Tool_abuse:toolplug Agents:robotup Multi-agent:cluster Coding_agents:webview Model_attacks:poison Adversarial_ML:target LLM_Top_10:top10 Data_leaks:leakdrop Supply_chain:chain AI_platforms:server AI_red_team:swords AI_response:siren Defences:shield',
privesc='Enumeration:checklist SUID:suid sudo_and_cron:cron Linux_groups:roles Linux_secrets:keys Linux_kernel:kernel Containers:container Win_services:svc Win_tokens:tokenswap Registry:registry Credentials:creds Libraries:books Drivers:driver Domain_paths:domain macOS:laptop Detection:shieldeye Automation:auto',
redteam='Planning:mapx Emulation:masks Reconnaissance:glass Initial_access:door Phishing:hook C2:tower Evasion:cloak Discovery:compass Persistence:anchor Credentials:key Pivoting:tunnel Domain:crown Exfiltration:exfil Rules:rules Physical:badgewalk Cloud_red:cloudkey Adversaries:ghost Purple_team:purple',
tools='Command_line:plugin Netcat:plugins Nmap:sonar Wireshark:wave tcpdump:dumpt Burp_Suite:proxy ZAP:bolt ffuf:fuzz Nuclei:atom sqlmap:dbmap Amass:subs Shodan:globelook Maltego:webpeople Metasploit:missile Hydra:keys Hashcat:hash John:wordlist BloodHound:graphnodes Impacket:pack NetExec:netrun Responder:mega Chisel:chisel Aircrack-ng:aircrack Bettercap:middle Nessus:beetle OpenVAS:leaf Splunk:bars Kibana:indexx Sentinel_KQL:kql Wazuh:wolfeye Suricata:pig Zeek:zeek Sigma:sigma YARA:pattern Velociraptor:raptor Volatility:ram Autopsy:disklook CyberChef:whisk Ghidra:disasm GDB:breakpt x64dbg:hexv Frida:syringephone JADX:javaapk MobSF:phonescan Semgrep:regexcode Gitleaks:leakgit Trivy:boxlook Prowler:cloudcheck kubectl:cluster MISP:share',
cves='Read_a_CVE:cve Affected?:question Patching:patch Year_2026:y26 Year_2025:y25 Year_2024:y24 Year_2023:y23 Year_2022:y22 Year_2021:y21 2017_to_2020:y17 Classics:heart Supply_chain:chain Disclosure:megaphone Zero-day_night:moon',
field='Rack_and_stack:rack Cabling:cable Power:power Emergency:fireroom Dead_server:dead RAID_rebuild:raid Switches:switch Door_access:cctv Laptop_bench:laptop Phone_teardown:phonebits Flashing:flash Rooting:root iPhone_rescue:recover Phone_desk:phonelook Circuit_boards:board UART:uart JTAG:pins Glitching:bolt Flash_chips:flashchip Firmware:unpack Soldering:solder Logic_signals:logic Router_rescue:router Smart_lock:smartlock RFID_badges:rfid Locks:locks Radio:sdr Bug_sweep:antenna Wi-Fi_survey:survey Car_network:car Factory:factory Card_reader:card Found_USB:usb Office_walk:walk Crime_scene:tape Disk_imaging:blocker Backup,_tapes:cycle Destruction:shred SOC_night:night Ransomware:ransom',
android='Architecture:android Lab_setup:bench APK_reversing:javaapk Code_analysis:codelook Native_code:chip App_storage:phonedb SSL_pinning:pin Components:component Frida:syringephone Root_checks:rooted WebViews:webview Hybrid_apps:layers Biometrics:finger App_backends:phoneapi Privacy:eyeoff App_malware:phonebug Reporting:report',
ios='iOS_basics:layers Jailbreaking:unlockx IPA_analysis:boxlook Code_reversing:disasm Keychain:keychain Biometrics:finger SSL_pinning:pin Runtime:hooks URL_schemes:urls Data_locks:protect Jail_checks:rooted Extensions:extension Privacy:eyeoff iOS_malware:phonebug Reporting:report',
thickclient='App_recon:glass Installer:parcel Interception:intercept Decompiling:decomp Native_code:asm Client_checks:sliders Local_storage:registry DLL_hijack:dll Local_services:pipeline Memory:memory Database_API:db_api Electron:electron Licences:licence Reporting:report',
thinclient='Citrix_and_RDP:remote Kiosk_escape:kioskb App_escape:escape Restrictions:restricted Data_leaks:exfil Golden_images:image Terminals:boot Gateways:gate Locking_down:kiosklock Monitoring:log Reporting:report',
k8s='Containers:container Escapes:unpack Images:image Kubernetes:cluster Control_plane:server RBAC:key Pods:pod Node_escape:node Service_mesh:graph Supply_chain:chain Admission:admission Runtime:runtime Response:siren Secrets:vaultk Hardening:shield',
wireless='Wi-Fi_basics:wifi Capture:antenna WPA_attacks:wpa WPA3:wpa3 Evil_twin:evil Guest_networks:globe Bluetooth:ble RFID_and_NFC:rfid Zigbee:lora Cellular:tower Wireless_IDS:shieldeye Reporting:report',
iot='IoT_basics:bulb Hardware:chip Protocols:logic App_partners:appphone Firmware:unpack Setup_&_update:cycle Defaults:default Device_classes:cctv BLE_radio:ble IoT_cloud:broker Botnets:robot0 Factory_nets:factory OT_defence:shieldeye IoT_Top_10:top10 Reporting:report',
firmware='Extraction:flashchip Debug_ports:uart Unpacking:unpack Static_look:static Emulation:emulate Backdoors:backdoor Bootloaders:boot UEFI:laptop Weak_spots:bug Fuzzing:fuzzer Secure_boot:signed Side_channels:pulse RTOS:rtos Reporting:report',
re='Assembly:asm ARM_and_MIPS:chip RE_tools:tools3 Static_RE:static Debugging:debug Control_flow:cfg C++_objects:objects Crackmes:crack Anti-debug:maze .NET_and_Java:bytecode PE_and_drivers:driver ELF_files:elf Go_and_Rust:langs Formats:files Symbolic:solve Diffing:patch Unpacking:packer Writeups:writeup',
binexp='Memory:memory GDB:breakpt Code_review:codelook Overflows:overflow Number_bugs:balance Shellcode:shellcode Formats:fmt ROP:rop ASLR:dice Sandboxes:sandbox Heap:heap Windows:winexp ARM64:chip Mitigations:shield Fuzzing:fuzzer Kernel:kernel Heap_tricks:heap2 Browser_bugs:globe Workflow:lifecycle',
malware='Basics:virus Static:static Code_reading:disasm Dynamic:sandbox Behaviour:behaviour Injection:syringe Network_signs:network Config_data:gear Packers:packer Scripts:scriptm Documents:docbad Stealers:creds Ransomware:ransom Memory:ram2 Rootkits:cloak Linux_and_Mac:linf Fileless:fileless YARA:pattern',
dfir='Response:cycle Evidence:evidence Disk_imaging:disk File_systems:files Windows:winf Linux:linf macOS:laptop Live_response:remote Memory:ram2 Log_analysis:log PCAP:wave Mail_and_web:mail Timelines:timeline Malware_triage:beetle Cloud:cloudeye Phones:phonefin Insider_cases:exfil Ransomware:ransom Lessons:bulbidea',
detection='Basics:radar Telemetry:funnel Sigma:sigma SIEM_queries:siem YARA_and_IDS:pattern EDR:edr Coverage:matrix Threat_hunt:hunt Rule_tests:codetest Windows:alarmwin Linux_and_Mac:linf Network:network Identity,_mail:idcard Cloud:cloudeye Anomalies:behaviour Deception:theatre SOC_robots:robot Purple_team:purple',
osint='Mindset:compass Safe_set-up:laptop Dorking:dork Documents:glassdoc Social_media:chat Communities:megaphone People:idcard Domains:whois Geolocation:photo Video,_audio:cctv Companies:building Leaks:leak Maps:sat Crypto_trail:coin Automation:gear Verifying:verify Case_building:folderpins Footprint:eyeoff',
threatintel='Lifecycle:cycle Threat_actors:actor Attribution:graphnodes IOCs:stix Feeds:feed Pivoting:pivot Vuln_intel:cve Phishing_intel:hook Reporting:report Sharing:share Tradecraft:balance Strategy:chess Hunting:hunt Programme:gauge',
darknet='Dark_web:mapx Safe_set-up:sandbox Tor:onion Other_networks:network Onion_service:server Anonymity:masks OPSEC_failures:finger Forums:chat Stealer_logs:creds Monitoring:eye_ Leak_sites:leak Law:gavel Markets:market Tor_at_work:radar Briefings:present')
import icons
for _k,_v in vars(icons).items():
    if isinstance(_v,str) and _v.startswith('<'): I.setdefault(_k,_v)
from icons import w as _w,o as _o,r as _r,R as _R,f as _f,c_ as _c,tx as _t,sm as _s
# own drawings where the usual sign is somebody's logo
I.update(ble=_r(4,22,30,56,6)+_R(66,34,30,32,6)+_w('M42 38C48 46 48 54 42 62M52 30C62 42 62 58 52 70','C',7),
 graph=_t('{',14,64,56)+_t('}',86,64,56)+_w('M34 66L50 30L66 66Z','C',6)+_o(50,30,7)+_o(34,66,7)+_o(66,66,7),
 electron=icons.win+_s(icons.globe,30,40,.42), lambda_=_t('f()',50,58,44)+_w('M20 78H80','C',8),
 indexx=icons.glass()+_w('M30 54V44M42 54V30M54 54V38','C',8), bolt=icons.win+_w('M54 40L38 62H52L46 82L66 56H52Z','C',5))
# the tools: what each one does, drawn by us (their real logos belong to their makers)
_mon=_r(6,10,88,58,7)+_w('M50 68V88M30 90H70')
I.update(sonar=_c(26,74,10,'C',8)+_w('M26 46A28 28 0 0 1 54 74M26 20A54 54 0 0 1 80 74')+_R(62,8,30,22,4,'C')+_w('M70 19H84','#0A0E0C',5),
 wave=_w('M4 40C12 12 22 12 30 40C38 68 48 68 56 40C64 12 74 12 82 40')+_R(6,76,20,14,3,'C')+_R(32,76,20,14,3)+_R(58,76,36,14,3,'C'),
 proxy=_r(4,22,30,24,4)+_r(66,54,30,24,4)+_w('M34 34H76V54M66 66H24V46','C',7)+_o(50,34,7)+_o(50,66,7),
 fuzz=_t('/???',50,40,34)+_w('M10 60H52M10 76H70M10 92H36','C',8)+_o(84,76,7),
 atom=_f('M50 4L92 26V52C92 74 74 88 50 96C26 88 8 74 8 52V26Z')+_w('M30 38H70M30 54H70M30 70H52','#0A0E0C',7)+_o(68,70,7,'C'),
 dbmap=icons.dbs+_t("'",74,56,60,'C')+_w('M62 78H92','C',8),
 globelook=_s(icons.globe,0,0,.8)+_s(icons.glass('C'),46,46,.52),
 missile=_c(50,50,40)+_w('M50 2V24M50 76V98M2 50H24M76 50H98','C',9)+_o(50,50,9),
 keys=_r(4,30,92,50,7)+''.join(_o(18+16*i,46,4.5,'C' if i==2 else icons.W) for i in range(5))+_w('M30 64H70')+_t('***',50,26,30,'C'),
 wordlist=icons.doc+_t('123',51,52,24,'C')+_t('abc',51,78,24),
 pack=_r(8,12,36,28,5)+_r(56,60,36,28,5,'C')+_w('M44 26H74V48M64 40L74 50L84 40M56 74H26V52M16 60L26 50L36 60','C',7),
 mega=_c(50,50,12,'C',8)+_w('M50 38V8M50 62V92M38 50H8M62 50H92M42 42L22 22M58 42L78 22M42 58L22 78M58 58L78 78',icons.W,6),
 beetle=_r(12,6,76,88,8)+_w('M28 28L34 34L44 22M28 52L34 58L44 46','C',7)+_w('M56 28H74M56 52H74')+_w('M28 74L40 82M40 74L28 82M56 78H74','C',7),
 leaf=_w('M50 6L86 18V48C86 72 70 86 50 95C30 86 14 72 14 48V18Z',icons.W,9)+_s(icons.glass('C'),28,26,.48),
 wolfeye=_mon+_s(icons.eye.replace(f'"{icons.W}"','"C"'),26,16,.48).replace('"#0A0E0C"','"C"'),
 pig=_w('M4 30H30M70 30H96M4 50H30M70 50H96M4 70H30M70 70H96',icons.W,8)+_w('M50 8L74 20V48C74 66 64 76 50 84C36 76 26 66 26 48V20Z','C',9),
 zeek=_r(6,8,88,84,7)+_w('M20 28H60M20 44H80M20 60H48','C',7)+_w('M20 76H36L42 66L52 84L58 76H80',icons.W,6),
 raptor=_r(4,8,40,30,4)+_r(56,8,40,30,4)+_r(4,54,40,30,4)+_s(icons.glass('C'),48,46,.54),
 whisk=_R(4,20,26,22,4,'C')+_R(37,20,26,22,4)+_R(70,20,26,22,4,'C')+_w('M17 42V60H83V42M50 42V80M38 70L50 82L62 70',icons.W,7),
 disasm=_t('01',26,40,34)+_w('M50 28H88M76 16L88 28L76 40','C',8)+_t('if()',50,88,34,'C'),
 hexv=_r(6,8,88,84,7)+_t('4D 5A',50,44,24)+_t('EB FE',50,76,24,'C'),
 boxlook=_s(icons.box,2,0,.78)+_w('M58 70L70 82L94 54','C',10))
I.update(eye_=icons.eye,db_api=icons.dbs+icons.tx('{}',78,70,38,'C'))
PAL=[T,G,B,V,Lm,Y,O_,K,M,R_]
dark={'#34E27A':'#159A4C','#2ED3B7':'#14897A','#4FC3F7':'#1C7FB0','#8FA8FF':'#4A62C4','#FF8FB8':'#C24A79','#FF9A4D':'#C05F16','#FFC53D':'#B4810A','#FF6B63':'#B8322B','#C792FF':'#8147C2','#C9E64A':'#7D9612'}
def badge(n,c,gl,labs):
    z=25 if len(n)<15 else 23; tw=width(n,z); x0,x1=44,276
    rib=f'M{x0} 212H{x1}V262H{x0}Z'; tail=f'M{x0+14} 226H{x0-22}L{x0-10} 249L{x0-22} 272H{x0+14}ZM{x1-14} 226H{x1+22}L{x1+10} 249L{x1+22} 272H{x1-14}Z'
    s=f'<g fill="{W}" stroke="{W}" stroke-linejoin="round"><path d="{hexa(112)}" stroke-width="42"/><path d="{tail}{rib}" stroke-width="24"/></g><path d="{hexa(112)}" fill="{c}" stroke="{c}" stroke-width="22" stroke-linejoin="round"/><path d="{hexa(103)}" fill="{D}" stroke="{D}" stroke-width="12" stroke-linejoin="round"/>'
    s+=''.join(f'<circle cx="{pt(160,136,q,a)[0]:.1f}" cy="{pt(160,136,q,a)[1]:.1f}" r="2.6" fill="{c}"/>' for q,a in rim(labs))
    s+=f'<g transform="translate(108 68) scale(1.04)" stroke-linecap="round" stroke-linejoin="round">{gl.replace(chr(34)+"C"+chr(34),chr(34)+c+chr(34))}</g><path d="{tail}" fill="{dark[c]}"/><path d="{rib}" fill="{c}" stroke="{c}" stroke-width="4" stroke-linejoin="round"/>'+text(n,160-tw/2,237+z*.35,z,D)[0]
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 320 296">{s}</svg>'
def looks(k,mods):
    """(short name, icon, colour, module) for every module of a track, in order"""
    L=[x.rsplit(':',1) for x in MAP[k].split()]; q=list(MAP).index(k); assert len(L)==len(mods),(k,len(L),len(mods)); ic=[i for _,i in L]; dup={i for i in ic if ic.count(i)>1}; assert not dup,(k,dup); out=[]
    for i,((n,ico),m) in enumerate(zip(L,mods)): n=n.replace('_',' '); assert width(n,25 if len(n)<15 else 23)<228,(k,n); out.append((n,ico,M if n=='Purple team' else PAL[(i+q)%10],m))
    return out
if __name__=='__main__':
    J=json.load(open(SITE+'/assets/modules.json')); H=[]
    for k in MAP:
        os.makedirs(f'{SITE}/assets/badges/{k}',exist_ok=True)
        for i,(n,ico,c,m) in enumerate(looks(k,J['shellschool-'+k]['modules'])):
            open(f'{SITE}/assets/badges/{k}/{i+1:02d}.svg','w').write(badge(n,c,I[ico],m['labs'])); H.append(f'<img src="{SITE}/assets/badges/{k}/{i+1:02d}.svg" width="150">')
    for a in range(0,len(H),72): open(f'/tmp/pub/sb{a//72}.html','w').write('<body style="margin:0;background:#0A0E0C;width:1360px">'+''.join(H[a:a+72]))
    print(len(H))
