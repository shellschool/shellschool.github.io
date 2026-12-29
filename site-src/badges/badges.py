# One badge for every Foundations module. Same medal, own glyph. python3 badges.py
import json, os
from logos import text, width, pt, P, D, W
SITE=os.environ.get('SITE','/home/claude/w/accounts'); OUT=SITE+'/assets/badges'; os.makedirs(OUT,exist_ok=True)
G,T,B,V,K,O_,Y,R_,M='#34E27A','#2ED3B7','#4FC3F7','#8FA8FF','#FF8FB8','#FF9A4D','#FFC53D','#FF6B63','#C792FF'; Lm='#C9E64A'
w=lambda d,c=W,s=8,x='': f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{s}" {x}/>'
f=lambda d,c=W: f'<path d="{d}" fill="{c}"/>'
r=lambda x,y,a,b,q=4,c=W,s=8: f'<rect x="{x}" y="{y}" width="{a}" height="{b}" rx="{q}" fill="none" stroke="{c}" stroke-width="{s}"/>'
R=lambda x,y,a,b,q=3,c=W: f'<rect x="{x}" y="{y}" width="{a}" height="{b}" rx="{q}" fill="{c}"/>'
o=lambda x,y,q,c=W: f'<circle cx="{x}" cy="{y}" r="{q}" fill="{c}"/>'
c_=lambda x,y,q,c=W,s=8: f'<circle cx="{x}" cy="{y}" r="{q}" fill="none" stroke="{c}" stroke-width="{s}"/>'
tx=lambda s,x,y,z,c=W: text(s,x-width(s,z)/2,y,z,c)[0]
C='C'
def bricks():
    s=''
    for j in range(4):
        for i in range(-1,4):
            x=6+i*30+(15 if j%2 else 0); a=max(x,8); b=min(x+25,92)
            if b-a>6: s+=R(a,14+j*19,b-a,14,3,C if (i,j) in((1,1),(0,2),(2,0)) else W)
    return s
g={
1:('Computers',T,r(24,24,52,52,7)+R(38,38,24,24,4,C)+w('M38 24V10M62 24V10M38 90V76M62 90V76M24 38H10M24 62H10M90 38H76M90 62H76')),
2:('Linux 101',G,w('M14 24L42 50L14 76',W,11)+w('M52 78H88',C,11)),
3:('Linux admin',B,''.join(r(12,12+27*i,76,21,5)+o(26,22.5+27*i,4.5,C)+w(f'M44 {22.5+27*i}H74',W,6) for i in range(3))),
4:('Windows 101',V,r(8,14,84,72,7)+w('M8 34H92',W,8)+o(20,24.5,3.5,C)+o(31,24.5,3.5,C)+w('M26 46V72H40M26 56H40',C,6)+w('M50 56H78M50 72H70',W,7)),
5:('Scripting',Lm,w('M20 8H60L82 30V92H20Z')+w('M60 8V30H82',W,6)+tx('#!',50,74,44,C)),
6:('Python',Y,w('M16 84H62A17 17 0 0 0 62 50H40A17 17 0 0 1 40 16H66',W,15)+o(72,16,13)+o(75,12.5,3.6,D)+w('M84 18L96 14M84 18L95 23',C,4)),
7:('Cloud basics',B,w('M26 72A20 20 0 0 1 24 33A28 28 0 0 1 76 28A22 22 0 0 1 78 72Z')+r(38,46,24,24,4,C,7)+w('M50 82V94M30 82V90M70 82V90',W,7)),
8:('Networking',G,w('M50 32V52M20 68V52H80V68',C,7)+r(35,8,30,24,5)+r(6,68,28,22,5)+r(66,68,28,22,5)),
9:('TCP and UDP',O_,w('M12 8V92M88 8V92',W,9)+w('M22 24H74M64 15L74 24L64 33',C,7)+w('M78 50H26M36 41L26 50L36 59',W,7)+w('M22 76H74M64 67L74 76L64 85',C,7)),
10:('DNS and DHCP',M,w('M50 6V94',W,9)+f('M22 14H78L92 27L78 40H22Z')+f('M78 48H22L8 61L22 74H78Z',C)+w('M32 27H66',D,6)+w('M34 61H68',D,6)),
11:('Protocols',K,w('M12 10H62A7 7 0 0 1 69 17V42A7 7 0 0 1 62 49H34L18 62V49H12A7 7 0 0 1 5 42V17A7 7 0 0 1 12 10Z')+f('M84 38H78V42A16 16 0 0 1 62 58H38V72A7 7 0 0 0 45 79H66L82 92V79H88A7 7 0 0 0 95 72V45A7 7 0 0 0 88 38Z',C)+w('M20 30H54',W,6)),
12:('Packets',B,c_(42,42,32,W,9)+w('M66 66L90 90',W,13)+w('M20 42H30L36 28L46 56L53 42H64',C,7)),
13:('Firewalls',R_,bricks()),
14:('HTTP',G,tx('GET',50,42,38,W)+tx('200',50,88,38,C)+w('M12 53H88',W,5,'stroke-dasharray="1 10"')),
15:('Sessions',O_,'<path d="M52 8A42 42 0 1 0 92 50A15 15 0 0 1 74 34A15 15 0 0 1 58 20A15 15 0 0 1 52 8Z" fill="W"/>'.replace('"W"',f'"{W}"')+o(34,38,6.5,D)+o(30,62,5.5,D)+o(54,54,7,D)+o(52,78,5.5,D)+o(73,66,6,D)+o(80,16,5,C)+o(94,24,3.6,C)),
16:('HTML and JS',Y,w('M28 24L6 50L28 76M72 24L94 50L72 76',W,10)+w('M60 14L40 86',C,10)),
17:('Architecture',V,f('M50 6L92 26L50 46L8 26Z',C)+w('M10 48L50 67L90 48',W,9)+w('M10 70L50 89L90 70',W,9)),
18:('SQL basics',T,'<ellipse cx="50" cy="20" rx="36" ry="12" fill="C"/>'+w('M14 20V80C14 96 86 96 86 80V20')+w('M14 40C14 56 86 56 86 40M14 60C14 76 86 76 86 60',W,7)),
19:('Security',G,w('M50 6L86 18V48C86 72 70 86 50 95C30 86 14 72 14 48V18Z',W,9)+w('M32 50L45 63L69 36',C,10)),
20:('Cryptography',Y,w('M28 44V30A22 22 0 0 1 72 30V44',W,10)+R(14,44,72,50,8)+o(50,63,8,D)+w('M50 66V80',D,7)+w('M4 58V80M96 58V80',C,6)),
21:('Identity',O_,c_(28,50,20,W,11)+w('M48 50H92M76 50V68M90 50V64',W,11)+o(28,50,6,C)),
22:('OWASP Top 10',R_,''.join(R(28,8+18*i,64-13*i,12,3,C if i<2 else W) for i in range(5))+''.join(o(13,14+18*i,5.5,C if i<2 else W) for i in range(5))),
23:('Vulnerabilities',Lm,'<ellipse cx="50" cy="58" rx="24" ry="30" fill="C"/>'+w('M50 30V86',D,6)+o(50,22,13)+w('M26 48L8 38M26 62H6M28 76L12 88M74 48L92 38M74 62H94M72 76L88 88M42 12L34 3M58 12L66 3',W,7)),
24:('Frameworks',V,''.join(R(6+23*i,12+20*j,19,15,3,C if (i,j) in((0,0),(1,1),(1,2),(2,2),(3,3)) else W) for i in range(4) for j in range(4))),
25:('Methodology',T,r(16,14,68,78,7)+R(34,5,32,18,5,C)+w('M28 42L34 48L44 36M28 68L34 74L44 62',C,7)+w('M56 43H72M56 69H72',W,7)),
26:('Git',O_,w('M28 24V78M28 58C28 44 72 54 72 32',W,8)+o(28,18,11,W)+o(28,82,11,W)+o(72,24,11,C)),
27:('Data',M,f('M8 12H92L60 50V84L40 94V50Z')+w('M26 26H74',C,8)),
28:('AD basics',Y,r(20,8,66,84,7)+w('M12 26H26M12 50H26M12 74H26',C,8)+o(54,38,11)+f('M34 72C34 50 74 50 74 72Z')),
29:('Threat models',R_,c_(18,50,13,W)+r(70,37,26,26,4)+w('M50 6V94',C,7,'stroke-dasharray="9 11"')+w('M31 50H60M52 41L62 50L52 59',W,7)),
30:('SOC basics',B,r(6,12,88,60,7)+w('M50 72V90M30 92H70')+w('M16 44H32L39 28L50 58L58 44H84',C,7)),
31:('Compliance',Lm,w('M50 10V88M30 90H70M18 22H82')+w('M18 24L5 58H31ZM82 24L69 58H95Z',W,6)+f('M3 58H33A15 14 0 0 1 3 58ZM67 58H97A15 14 0 0 1 67 58Z',C)),
32:('Toolkit',O_,w('M34 26V16A7 7 0 0 1 41 9H59A7 7 0 0 1 66 16V26')+R(6,26,88,60,8)+w('M6 52H94',D,6)+R(40,44,20,17,3,C)),
}
mods=json.load(open(SITE+'/assets/modules.json'))['shellschool-foundations']['modules']
hexa=lambda q: P([pt(160,136,q,-90+60*i) for i in range(6)])
def badge(i):
    n,c,gl=g[i]; z=25 if len(n)<15 else 23; tw=width(n,z); W2=232; x0=160-W2/2; x1=160+W2/2
    rib=f'M{x0:.0f} 212H{x1:.0f}V262H{x0:.0f}Z'; tail=f'M{x0+14:.0f} 226H{x0-22:.0f}L{x0-10:.0f} 249L{x0-22:.0f} 272H{x0+14:.0f}ZM{x1-14:.0f} 226H{x1+22:.0f}L{x1+10:.0f} 249L{x1+22:.0f} 272H{x1-14:.0f}Z'
    sil=f'<path d="{hexa(112)}" stroke-width="42"/><path d="{tail}{rib}" stroke-width="24"/>'
    dark={'#34E27A':'#159A4C','#2ED3B7':'#14897A','#4FC3F7':'#1C7FB0','#8FA8FF':'#4A62C4','#FF8FB8':'#C24A79','#FF9A4D':'#C05F16','#FFC53D':'#B4810A','#FF6B63':'#B8322B','#C792FF':'#8147C2','#C9E64A':'#7D9612'}[c]
    s=f'<g fill="{W}" stroke="{W}" stroke-linejoin="round">{sil}</g><path d="{hexa(112)}" fill="{c}" stroke="{c}" stroke-width="22" stroke-linejoin="round"/><path d="{hexa(103)}" fill="{D}" stroke="{D}" stroke-width="12" stroke-linejoin="round"/>'
    # rim ticks: one for every lab in the module
    k=mods[i-1]['labs']; s+=''.join(f'<circle cx="{pt(160,136,q,a)[0]:.1f}" cy="{pt(160,136,q,a)[1]:.1f}" r="2.6" fill="{c}"/>' for q,a in rim(k))
    s+=f'<g transform="translate(108 68) scale(1.04)" stroke-linecap="round" stroke-linejoin="round">{gl.replace(chr(34)+"C"+chr(34),chr(34)+c+chr(34))}</g>'
    s+=f'<path d="{tail}" fill="{dark}"/><path d="{rib}" fill="{c}" stroke="{c}" stroke-width="4" stroke-linejoin="round"/>'+text(n,160-tw/2,237+z*.35,z,D)[0]
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 320 296">{s}</svg>'
def rim(k):
    import math
    out=[]
    for j in range(k): # even steps along the upper edge, left to right
        a=-90-88+176*(j+.5)/k; m=((a+90)%60)-30; out.append((97*math.cos(math.radians(30))/math.cos(math.radians(m)),a))
    return out
SK=dict(enumerate('''Processors, memory, storage, processes and how an operating system starts.
The filesystem, commands, permissions and pipes, ending with a full break-in investigation.
Services, scheduled jobs, logs, disks, accounts and SSH on a running server.
Files, the registry, services, accounts, PowerShell and event logs.
Variables, loops, functions and everyday automation in Bash and PowerShell.
Scripts that read files, talk to the network and speed up security work.
Virtual machines, containers and the building blocks of the cloud.
The network layers, IP addresses, subnets and ARP.
Ports, connections and the three-way handshake.
How names, addresses and routes get traffic to the right place.
FTP, SSH, SMTP, SMB, SNMP, LDAP and RDP, and how each one is attacked and protected.
Capturing traffic, filtering it and reading what happened.
Firewall rules, VPNs, proxies and network devices.
Methods, headers, status codes and what a browser really sends.
Cookies, sessions, tokens and the rules browsers use to keep sites apart.
Reading pages and scripts with the browser developer tools.
Clients, servers, APIs and how web applications fit together.
Tables, queries and the SQL behind most applications.
Confidentiality, integrity, availability, threats and risk.
Hashing, encryption, certificates and TLS.
Passwords, multi-factor login, OAuth and access control.
The ten most serious web risks and how to write code that avoids them.
CVE, CVSS, scanners and patching in the right order.
ATT&CK, the kill chain, PTES and NIST, and the jobs that use them.
Scope, ethics, law and reporting for authorised testing.
Commits, branches, pull requests and finding secrets in history.
grep, sed, awk, jq and regular expressions on real log data.
Domains, users, groups and policies in a Windows network.
Finding design flaws early with STRIDE and data flow diagrams.
Monitoring, alerts, triage and the daily work of a SOC.
ISO 27001, PCI DSS, SOC 2, GDPR and the Indian DPDP Act.
A clean testing machine, good notes and safe habits.'''.split('\n'),1))
if __name__=='__main__':
    old=json.load(open(OUT+'/modules.json')) if os.path.exists(OUT+'/modules.json') else {} # the modules of other tracks (web-01) come from open.py and stay
    json.dump({**{f'{i:02d}':dict(name=m['n'],short=g[i][0],color=g[i][1],skills=SK[i],labs=m['labs'],**({'tasks':sum(x[1] for x in m['p']),'id':m['url'].split('/m/')[1]} if m.get('p') else {})) for i,m in enumerate(mods,1)},**{k:v for k,v in old.items() if '-' in k}},open(OUT+'/modules.json','w'),indent=0)
    for i in g: open(f"{OUT}/{i:02d}.svg",'w').write(badge(i))
    row=lambda px:''.join(f'<img src="{OUT}/{i:02d}.svg" width="{px}" style="margin:4px">' for i in g)
    open('/tmp/b.html','w').write(f'<body style="margin:0"><div style="background:#0A0E0C;width:1480px;padding:10px">{row(174)}<br>{row(56)}</div><div style="background:#fff;width:1480px;padding:10px"><div style="filter:drop-shadow(0 1px 2px #0008)">{row(80)}</div></div>')
    json.dump({f'{i:02d}':[g[i][0],g[i][1]] for i in g},open('/tmp/badges.json','w'))
