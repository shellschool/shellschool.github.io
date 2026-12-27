# A badge for every sub-module of every track except Foundations. SITE=... python3 subbadges.py  ->  assets/badges/<track>/NN.svg
import json,os
from badges import text,width,pt,P,D,W,hexa,rim,G,T,B,V,K,O_,Y,R_,M,Lm
from icons import I
SITE=os.environ.get('SITE','/home/claude/shellschool.github.io')
MAP=dict(
web='Recon:glass Logins:door Sessions:clock JWT_and_SSO:token IDOR:idcard SQL_injection:dbinj XSS:script Clickjacking:frames SSRF:loop XXE:xml File_upload:folderup Injection:syringe Templates:template Logic_flaws:flow Smuggling:layers Redirects:redirect DOM_attacks:tree Race:race WebSockets:sockets CMS_testing:blocks Misconfig:sliders Code_review:codelook WAF_bypass:wallhole',
network='Port_scanning:radar Services:server SMB:folders SNMP_and_FTP:files DNS_attacks:dnssign Vuln_scanning:scan Passwords:padcrack Exploitation:rocket ARP_spoofing:middle Pivoting:tunnel VPN_and_VLAN:firewall IPv6:ipv6 Mail_and_data:datamail IDS_evasion:eyeoff Remote_access:remote After_access:flag Reporting:report',
ad='AD_basics:domain Enumeration:people Spraying:spray Kerberoasting:roast NTLM_relay:relay Credentials:dump Lateral_moves:sideways ACL_abuse:acl Delegation:delegate AD_CS:cert GPO_and_trust:policy Domain_admin:crown Persistence:anchor Hybrid_ID:hybrid SQL_and_mail:mssql Shadow_keys:shadowkey Reporting:report Detection:shieldeye',
cloud='Cloud_basics:cloud AWS_IAM:key S3_storage:bucket Lambda:lambda_ AWS_privesc:cloudup Entra_ID:tenant Azure_RBAC:people Key_Vault:vault GCP_IAM:cloudeye GCP_storage:cloudbox CI/CD_secrets:pipeline Cloud_tools:toolbox Cloud_networks:boxnet M365_attacks:office Cloud_logs:log Response:siren Hardening:cloudshield',
api='API_docs:apidoc REST_testing:rest Object_access:objects Tokens:token Mass_assign:mass Rate_limits:gauge GraphQL:graph SOAP_and_gRPC:soap API_injection:syringe Functions:funcs JWT_and_OIDC:jwt Gateways:gateway Shadow_APIs:ghost Business_flow:cart Third_parties:plugins Webhooks:sockets Automation:gear',
llm='LLM_basics:brain Injection:prompt Jailbreaks:jail RAG:rag Tool_abuse:toolplug Agents:robotup Model_attacks:poison LLM_Top_10:top10 Data_leaks:leakdrop Supply_chain:chain AI_red_team:swords Defences:shield',
privesc='Enumeration:checklist SUID:suid sudo_and_cron:cron Linux_kernel:kernel Containers:container Win_services:svc Win_tokens:tokenswap Registry:registry Credentials:creds Libraries:books Drivers:driver Domain_paths:domain macOS:laptop Automation:auto',
redteam='Planning:mapx Emulation:masks Initial_access:door Phishing:hook C2:tower Evasion:cloak Persistence:anchor Credentials:key Pivoting:tunnel Domain:crown Exfiltration:exfil Rules:rules Physical:badgewalk Cloud_red:cloudkey Adversaries:ghost Purple_team:purple',
tools='Command_line:plugin Netcat:plugins Nmap:sonar Wireshark:wave tcpdump:dumpt Burp_Suite:proxy ZAP:bolt ffuf:fuzz Nuclei:atom sqlmap:dbmap Amass:subs Shodan:globelook Maltego:webpeople Metasploit:missile Hydra:keys Hashcat:hash John:wordlist BloodHound:graphnodes Impacket:pack NetExec:netrun Responder:mega Chisel:chisel Aircrack-ng:aircrack Bettercap:middle Nessus:beetle OpenVAS:leaf Splunk:bars Kibana:indexx Sentinel_KQL:kql Wazuh:wolfeye Suricata:pig Zeek:zeek Sigma:sigma YARA:pattern Velociraptor:raptor Volatility:ram Autopsy:disklook CyberChef:whisk Ghidra:disasm GDB:breakpt x64dbg:hexv Frida:syringephone JADX:javaapk MobSF:phonescan Semgrep:regexcode Gitleaks:leakgit Trivy:boxlook Prowler:cloudcheck kubectl:cluster MISP:share',
cves='Read_a_CVE:cve Affected?:question Patching:patch Year_2026:y26 Year_2025:y25 Year_2024:y24 Year_2023:y23 Year_2022:y22 Year_2021:y21 2017_to_2020:y17 Classics:heart Zero-day_night:moon',
field='Rack_and_stack:rack Cabling:cable Power:power Emergency:fireroom Dead_server:dead RAID_rebuild:raid Switches:switch Door_access:cctv Phone_teardown:phonebits Flashing:flash Rooting:root iPhone_rescue:recover Phone_desk:phonelook Circuit_boards:board UART:uart JTAG:pins Flash_chips:flashchip Firmware:unpack Soldering:solder Logic_signals:logic Router_rescue:router Smart_lock:smartlock RFID_badges:rfid Locks:locks Radio:sdr Wi-Fi_survey:survey Car_network:car Factory:factory Card_reader:card Found_USB:usb Office_walk:walk Crime_scene:tape Disk_imaging:blocker Destruction:shred SOC_night:night Ransomware:ransom',
android='Architecture:android Lab_setup:bench APK_reversing:javaapk Code_analysis:codelook App_storage:phonedb SSL_pinning:pin Components:component Frida:syringephone Root_checks:rooted WebViews:webview Biometrics:finger App_backends:phoneapi App_malware:phonebug Reporting:report',
ios='iOS_basics:layers Jailbreaking:unlockx IPA_analysis:boxlook Keychain:keychain SSL_pinning:pin Runtime:hooks URL_schemes:urls Data_locks:protect Jail_checks:rooted Extensions:extension Reporting:report',
thickclient='App_recon:glass Interception:intercept Decompiling:decomp Local_storage:registry DLL_hijack:dll Memory:memory Database_API:db_api Electron:electron Licences:licence Reporting:report',
thinclient='Citrix_and_RDP:remote Kiosk_escape:kioskb App_escape:escape Restrictions:restricted Gateways:gate Locking_down:kiosklock Reporting:report',
k8s='Containers:container Escapes:unpack Images:image Kubernetes:cluster RBAC:key Pods:pod Node_escape:node Supply_chain:chain Admission:admission Runtime:runtime Secrets:vaultk Hardening:shield',
wireless='Wi-Fi_basics:wifi Capture:antenna WPA_attacks:wpa WPA3:wpa3 Evil_twin:evil Bluetooth:ble RFID_and_NFC:rfid Zigbee:lora Wireless_IDS:shieldeye Reporting:report',
iot='IoT_basics:bulb Hardware:chip Protocols:logic App_partners:appphone Firmware:unpack Defaults:default BLE_radio:ble IoT_cloud:broker Factory_nets:factory IoT_Top_10:top10 Reporting:report',
firmware='Extraction:flashchip Unpacking:unpack Static_look:static Emulation:emulate Backdoors:backdoor Bootloaders:boot Weak_spots:bug Secure_boot:signed RTOS:rtos Reporting:report',
re='Assembly:asm RE_tools:tools3 Static_RE:static Debugging:debug Control_flow:cfg Crackmes:crack Anti-debug:maze .NET_and_Java:bytecode ELF_files:elf Go_and_Rust:langs Symbolic:solve Unpacking:packer Writeups:writeup',
binexp='Memory:memory GDB:breakpt Overflows:overflow Shellcode:shellcode Formats:fmt ROP:rop ASLR:dice Heap:heap Windows:winexp Mitigations:shield Fuzzing:fuzzer Kernel:kernel Heap_tricks:heap2 Workflow:lifecycle',
malware='Basics:virus Static:static Dynamic:sandbox Behaviour:behaviour Network_signs:network Packers:packer Scripts:scriptm Documents:docbad Ransomware:ransom Memory:ram2 Linux_and_Mac:linf Fileless:fileless YARA:pattern',
dfir='Response:cycle Evidence:evidence Disk_imaging:disk Windows:winf Linux:linf Memory:ram2 Log_analysis:log PCAP:wave Mail_and_web:mail Timelines:timeline Malware_triage:beetle Cloud:cloudeye Phones:phonefin Ransomware:ransom Lessons:bulbidea',
detection='Basics:radar Telemetry:funnel Sigma:sigma SIEM_queries:siem YARA_and_IDS:pattern EDR:edr Coverage:matrix Threat_hunt:hunt Rule_tests:codetest Windows:alarmwin Cloud:cloudeye SOC_robots:robot Purple_team:purple',
osint='Mindset:compass Dorking:dork Social_media:chat People:idcard Domains:whois Geolocation:photo Companies:building Leaks:leak Maps:sat Crypto_trail:coin Automation:gear Verifying:verify Case_building:folderpins',
threatintel='Lifecycle:cycle Threat_actors:actor IOCs:stix Feeds:feed Pivoting:pivot Vuln_intel:cve Reporting:report Tradecraft:balance Strategy:chess Hunting:hunt',
darknet='Dark_web:mapx Tor:onion Monitoring:eye_ Leak_sites:leak Law:gavel Markets:market Briefings:present')
import icons
for _k,_v in vars(icons).items():
    if isinstance(_v,str) and _v.startswith('<'): I.setdefault(_k,_v)
from icons import w as _w,o as _o,r as _r,R as _R,f as _f,c_ as _c,tx as _t,sm as _s
# own drawings where the usual sign is somebody's logo
I.update(ble=_r(4,22,30,56,6)+_R(66,34,30,32,6)+_w('M42 38C48 46 48 54 42 62M52 30C62 42 62 58 52 70','C',7),
 graph=_t('{',14,64,56)+_t('}',86,64,56)+_w('M34 66L50 30L66 66Z','C',6)+_o(50,30,7)+_o(34,66,7)+_o(66,66,7),
 electron=icons.win+_s(icons.globe,30,40,.42), lambda_=_t('f()',50,58,44)+_w('M20 78H80','C',8),
 indexx=icons.glass()+_w('M30 54V44M42 54V30M54 54V38','C',8), bolt=icons.win+_w('M54 40L38 62H52L46 82L66 56H52Z','C',5),
 eye_=icons.eye,db_api=icons.dbs+icons.tx('{}',78,70,38,'C'))
PAL=[T,G,B,V,Lm,Y,O_,K,M,R_]
dark={'#34E27A':'#159A4C','#2ED3B7':'#14897A','#4FC3F7':'#1C7FB0','#8FA8FF':'#4A62C4','#FF8FB8':'#C24A79','#FF9A4D':'#C05F16','#FFC53D':'#B4810A','#FF6B63':'#B8322B','#C792FF':'#8147C2','#C9E64A':'#7D9612'}
def badge(n,c,gl,labs):
    z=25 if len(n)<15 else 23; tw=width(n,z); x0,x1=44,276
    rib=f'M{x0} 212H{x1}V262H{x0}Z'; tail=f'M{x0+14} 226H{x0-22}L{x0-10} 249L{x0-22} 272H{x0+14}ZM{x1-14} 226H{x1+22}L{x1+10} 249L{x1+22} 272H{x1-14}Z'
    s=f'<g fill="{W}" stroke="{W}" stroke-linejoin="round"><path d="{hexa(112)}" stroke-width="42"/><path d="{tail}{rib}" stroke-width="24"/></g><path d="{hexa(112)}" fill="{c}" stroke="{c}" stroke-width="22" stroke-linejoin="round"/><path d="{hexa(103)}" fill="{D}" stroke="{D}" stroke-width="12" stroke-linejoin="round"/>'
    s+=''.join(f'<circle cx="{pt(160,136,q,a)[0]:.1f}" cy="{pt(160,136,q,a)[1]:.1f}" r="2.6" fill="{c}"/>' for q,a in rim(labs))
    s+=f'<g transform="translate(108 68) scale(1.04)" stroke-linecap="round" stroke-linejoin="round">{gl.replace(chr(34)+"C"+chr(34),chr(34)+c+chr(34))}</g><path d="{tail}" fill="{dark[c]}"/><path d="{rib}" fill="{c}" stroke="{c}" stroke-width="4" stroke-linejoin="round"/>'+text(n,160-tw/2,237+z*.35,z,D)[0]
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 320 296">{s}</svg>'
if __name__=='__main__':
    J=json.load(open(SITE+'/assets/modules.json')); H=[]
    for q,(k,v) in enumerate(MAP.items()):
        L=[x.rsplit(':',1) for x in v.split()]; mods=J['shellschool-'+k]['modules']; assert len(L)==len(mods),(k,len(L),len(mods)); ic=[i for _,i in L]; dup={i for i in ic if ic.count(i)>1}; assert not dup,(k,dup); os.makedirs(f'{SITE}/assets/badges/{k}',exist_ok=True)
        for i,((n,ico),m) in enumerate(zip(L,mods)):
            n=n.replace('_',' '); assert width(n,25 if len(n)<15 else 23)<228,(k,n); open(f'{SITE}/assets/badges/{k}/{i+1:02d}.svg','w').write(badge(n,M if n=='Purple team' else PAL[(i+q)%10],I[ico],m['labs'])); H.append(f'<img src="{SITE}/assets/badges/{k}/{i+1:02d}.svg" width="150">')
    for a in range(0,len(H),72): open(f'/tmp/pub/sb{a//72}.html','w').write('<body style="margin:0;background:#0A0E0C;width:1360px">'+''.join(H[a:a+72]))
    print(len(H))
