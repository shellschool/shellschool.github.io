"""Builds the home page and one page for every main module.   python3 site-src/make.py
base.html: the parts every page shares (head, colours, top bar, lab clips, footer). pages.css, wall.js, find.js: the rest."""
import re,json,os,sys,html,hashlib
D=os.path.dirname(os.path.abspath(__file__))+'/'; H=os.path.dirname(D[:-1])+'/'
rd=lambda f:open(f,encoding='utf-8').read(); e=lambda s:html.escape(s,quote=True)
def wr(f,s): os.makedirs(os.path.dirname(f),exist_ok=True); open(f,'w',encoding='utf-8').write(s)
o=rd(D+'base.html'); css=rd(D+'pages.css'); wall=rd(D+'wall.js'); J=json.load(open(H+'assets/modules.json')); T=lambda k:J['shellschool-'+k]
cur=rd(H+'index.html'); V=re.search(r'modules\.json\?v=(\d+)',cur)[1]; wall=wall.replace('modules.json?v=16','modules.json?v='+V)
F=T('foundations')['modules']; labs=sum(m['labs'] for m in F if m.get('url'))
# the open modules of every track. A track with one has its app at /tracks/<key>/ (web/scripts/deploy.mjs puts it there); all others get a "Coming soon" page here
OPEN={k[12:]:[m for m in t['modules'] if m.get('url')] for k,t in J.items()}; MORE=[k for k in OPEN if k!='foundations' and OPEN[k]]
for k in MORE:
    if not (os.path.exists(H+f'tracks/{k}/index.html') and os.path.isdir(H+f'tracks/{k}/assets')): sys.exit(f'STOP: {k} has open modules in assets/modules.json, but no app in tracks/{k}/')
st=o[o.index('<style>')+7:o.index('</style>')]
c=rd(H+'site-src/certs-base.html'); cs=c[c.index('<style>')+7:c.index('</style>')]; base=cs[:cs.index('  .hero{')]; tail=cs[cs.index('  .topbar{min-height:68px'):]
base=re.sub(r"  header, \.how-card.*?\n  \}\n","  header,.btn-secondary,.theme-toggle{transition:background-color .3s var(--ease),border-color .3s var(--ease),color .3s var(--ease),transform .2s var(--ease);}\n",base,flags=re.S)
pl=[l for l in st.split('\n') if re.match(r"  (\.show-tabs|\.player|\.screen|\.big-play|\.player-bar|html\[data-theme=\"light\"\] \.player)",l)]
pl.append("  @media (max-width:480px){ .show-tabs{display:grid;grid-template-columns:repeat(3,1fr);border-radius:16px;} .show-tabs button{padding:6px 4px;font-size:13px;line-height:1.25;border-radius:12px;min-height:46px;} .show-tabs i{left:14px;right:14px;bottom:4px;} .player{border-radius:14px;} .screen{aspect-ratio:741/700;} .screen video{object-position:100% 50%;} .big-play{width:68px;height:68px;margin:-34px 0 0 -34px;} .player-bar{gap:8px;padding:8px;} .player-bar p{display:none;} .player-bar button,.player-bar a{flex:1;justify-content:center;min-height:44px;padding:0 6px;font-size:13px;gap:6px;min-width:0;} }")
S=base+css+'\n'.join(pl)+'\n'+tail
hv=lambda s:hashlib.sha1(s.encode()).hexdigest()[:8]
# shell/: the top bar, the footer, the falling characters and the search box, the same on every page
sh=lambda f:rd(D+'shell/'+f); foot=sh('foot.html').strip(); footcss=sh('me.css')+sh('foot.css'); fjs=rd(D+'find.js').replace('find.css?v=0','find.css?v='+hv(sh('find.css')))+sh('chip.js')
for f,x in {'pages.css':S,'find.js':fjs,'find.css':sh('find.css'),'shell.css':sh('shell.css'),'foot.css':footcss,'shell.js':sh('shell.js'),'lines.js':sh('lines.js')}.items(): wr(H+'assets/'+f,x)
CV,FV,QV=hv(S),hv(fjs),hv(footcss); RAIN=f'<script src="/assets/lines.js?v={hv(sh("lines.js"))}" defer></script>'
head=o[:o.index('<style>')]; header=o[o.index('</style>')+8:o.index('</header>')+9]
s=o[o.rindex('<script>'):]; s=s[:s.index('  // ---- Pick a goal ----')]; plain=s[:s.index('  // ---- Watch a lab')]
tabs=re.search(r'      <div class="show-tabs".*?</div>\n',o,re.S)[0]; i=o.index('        <div class="player" id="player">'); player=o[i:o.index('        <img class="stick s1"')]
find=f'<script src="/assets/find.js?v={FV}" defer></script>'; fl=f'<link rel="stylesheet" href="/assets/foot.css?v={QV}">'; foot+='\n'+RAIN; link=f'<link rel="stylesheet" href="/assets/pages.css?v={CV}">\n{fl}\n</head>'
JOBS=[('break','Break into systems','web api network ad privesc wireless thickclient thinclient redteam'),('cloud','Cloud and AI','cloud k8s llm'),('devices','Phones and gadgets','android ios iot firmware'),('software','Take software apart','re binexp malware'),('catch','Catch attackers','detection dfir threatintel osint darknet'),('zones','Practise','tools cves field')]
KEYS=[k for _,_,x in JOBS for k in x.split()]; assert len(KEYS)==27 and len(J)==28
EX=[('root-web','web api'),('root-net','network privesc'),('root-ad','ad'),('root-cloud','cloud k8s'),('root-mobile','android ios'),('root-device','iot firmware wireless'),('root-client','thickclient thinclient'),('root-ai','llm'),('root-red','redteam')]
hours=lambda n:'About '+str(5*int(n*.75/5+.5) if n*.75<40 else 10*int(n*.75/10+.5))+' hours'
href=lambda k:'/tracks/foundations/' if k=='foundations' else f'/tracks/{k}/'
COL={'tools':'#34E27A','cves':'#FF5A52','field':'#C792FF','web':'#34E27A','network':'#4FC3F7','ad':'#FFC53D','cloud':'#8FA8FF','api':'#FF8FB8','llm':'#C792FF','privesc':'#FF9A4D','redteam':'#FF5A52','android':'#FF8FB8','ios':'#8FA8FF','thickclient':'#2ED3B7','thinclient':'#C9E64A','k8s':'#4FC3F7','wireless':'#FFC53D','iot':'#FF9A4D','firmware':'#34E27A','re':'#C792FF','binexp':'#FF5A52','malware':'#C9E64A','dfir':'#4FC3F7','detection':'#34E27A','osint':'#FFC53D','threatintel':'#FF9A4D','darknet':'#C792FF'}
CAT={'break':('#34E27A','The work of a penetration tester, from one web page to a whole company.'),'cloud':('#8FA8FF','What companies build today, and how it breaks.'),'devices':('#FF9A4D','Take apart what people carry and plug in.'),'software':('#C792FF','Read programs without their source code.'),'catch':('#4FC3F7','Find attackers, follow them and stop them.'),'zones':('#FFC53D','Three zones for real tools, famous holes and work with your hands.')}
sys.path.insert(0,D+'badges'); from subbadges import MAP
short=lambda k:[x.rsplit(':',1)[0].replace('_',' ') for x in MAP[k].split()]
nl=lambda k:sum(m['labs'] for m in T(k)['modules'])
state=lambda k:'Open now' if len(OPEN[k])==len(T(k)['modules']) else f'{len(OPEN[k])} module{"" if len(OPEN[k])==1 else "s"} open'
def card(k,j):
    t=T(k); s3=short(k); x=next((a for a,b in EX if k in b.split()),None)
    return f'<li data-k="{k}" data-j="{j}"{" class="+chr(34)+"now"+chr(34) if OPEN[k] else ""} style="--c:{COL[k]}"'+('' if j=='break' else ' hidden')+f'><a href="{href(k)}"><span class="pic"><img src="/assets/stickers/{k}.svg" width="320" height="320" alt="" loading="lazy">'+(f'<em>{state(k)}</em>' if OPEN[k] else '')+f'</span><span class="tb"><b>{e(t["name"])}</b><p>{e(t["description"])}.</p><ul class="top3">'+''.join(f'<li>{e(y)}</li>' for y in s3[:2])+f'<li>{len(s3)-2} more</li></ul><span class="tm"><i><strong>{len(t["modules"])}</strong> modules</i><i><strong>{nl(k)}</strong> labs</i><i class="h">{hours(nl(k)).replace("About ","")}</i>'+(lambda p:f'<span class="ptag {p[0]}" title="Modules 1 and 2 are free. The {p[1]} plan opens the rest."><span class="s">{p[2]}</span>{p[1]}</span>')(('shell','Shell','$') if t['tier']=='core' else ('root','Root','#'))+'</span></span></a></li>\n'
CARDS=''.join(card(k,j) for j,_,x in JOBS for k in x.split())
FAN={'break':'network web redteam','cloud':'k8s cloud llm','devices':'android iot firmware','software':'re malware binexp','catch':'dfir detection darknet','zones':'cves tools field'}
CATS=''.join(f'<button class="cat" type="button" data-j="{j}" data-d="{e(CAT[j][1])}" style="--c:{CAT[j][0]}" aria-pressed="{"true" if j=="break" else "false"}"><span class="fan">'+''.join(f'<img src="/assets/stickers/{k}.svg" width="320" height="320" alt="">' for k in FAN[j].split())+f'</span><b>{n}</b><small>{len(x.split())} tracks</small></button>\n' for j,n,x in JOBS)
FB=''.join(f'<li data-n="{e(m["n"])}, {m["labs"]} labs"><a href="{m["url"]}" aria-label="{e(m["n"])}"><img src="/assets/badges/{i:02d}.svg" width="160" height="148" alt=""></a></li>' if m.get('url') else f'<li data-n="{e(m["n"])}, coming"><span class="off"><img src="/assets/badges/{i:02d}.svg" width="160" height="148" alt="{e(m["n"])}, coming"></span></li>' for i,m in enumerate(F,1))
ROUTES=[('Penetration tester','Companies pay you to break in before criminals do, and to explain how to stop it.','network web privesc ad'),('Web and API tester','You look for holes in websites, apps and the APIs behind them.','web api tools'),('SOC analyst','You watch the alarms of a company, decide what is real and act first.','detection dfir threatintel'),('Cloud security engineer','You build and test cloud accounts, containers and clusters.','cloud k8s detection'),('Red teamer','You play a real attacker against a whole company, quietly, to train its defenders.','network privesc ad redteam'),('AI security tester','You test chatbots, agents and the tools they are trusted with.','web api llm'),('Mobile app tester','You take Android and iPhone apps apart, on the device and on the wire.','android ios api'),('Malware analyst','You take hostile programs apart and tell others how to find them.','re malware dfir'),('Hardware hacker','You open gadgets, read their chips and test their radio.','iot firmware wireless')]
RJ=json.dumps({'t':{k:[T(k)['name'],nl(k)]+([state(k)] if OPEN[k] else []) for k in ['foundations']+KEYS},'x':[[a,b.split()] for a,b in EX],'jobs':[{'d':d,'t':t.split()} for _,d,t in ROUTES]},separators=(',',':')).replace('</','<\\/')
RB=''.join(f'<button type="button" aria-pressed="{"true" if i==0 else "false"}">{n}</button>' for i,(n,_,_) in enumerate(ROUTES))
news='''<form action="https://buttondown.com/api/emails/embed-subscribe/shellschool" method="post" target="popupwindow" onsubmit="window.open('https://buttondown.com/shellschool', 'popupwindow')" class="subscribe-form" id="notify">
      <label for="bd-email" class="subscribe-label">Get an email when a new module or track opens</label>
      <div class="subscribe-row"><input type="email" name="email" id="bd-email" placeholder="you@example.com" required><input type="hidden" value="1" name="embed"><button type="submit" class="btn btn-primary">Subscribe</button></div>
    </form>'''
ex=''.join(f'<li><a href="/certifications/#root-{k}"><img src="/assets/certs/root-{k}.svg" width="320" height="320" alt="ROOT-{k.upper()}" loading="lazy"></a></li>' for k in ('web','net','ad','cloud','mobile','device','client','ai','red'))
glass='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.3-4.3"/></svg>'
# the school in numbers: stickers with the whole plan, and what is open today under each
ST=T('foundations')['stats']; ALLM=sum(len(t['modules']) for t in J.values()); ALLL=sum(m['labs'] for t in J.values() for m in t['modules']); OPM=len(OPEN['foundations']); OPT=1+len(MORE); OPA=sum(map(len,OPEN.values())); OPL=sum(m['labs'] for x in OPEN.values() for m in x); PAID=any(m.get('paid') for x in OPEN.values() for m in x)
add=lambda k:sum(t.get('stats',{}).get(k,0) for t in J.values())
NUM=[('Tracks',len(J),'#34E27A',f'{OPT} open today','#tracks'),('Modules',ALLM,'#4FC3F7',f'{OPA} open today','/tracks/foundations/'),('Labs',ALLL,'#FFC53D',f'{OPL} open today','/tracks/foundations/'),('Tasks',add('tasks'),'#FF9A4D','all open today','/tracks/foundations/'),('Quiz',add('quiz'),'#FF8FB8','questions, all open today','/tracks/foundations/'),('Exams',len(EX),'#C792FF','planned','/certifications/root-web/')]
STATS=''.join(f'<li style="--c:{c}"><a href="{u}"><span class="tl"><span class="sk"><b data-n="{n}">{n:,}</b></span><span class="pl"><i>#</i> {t}</span></span><small>{d}</small></a></li>' for t,n,c,d,u in NUM)
stick=lambda k,c,t:f'<a class="{c}" href="{href(k)}"><img src="/assets/stickers/{k}.svg" width="320" height="320" alt="{t}"></a>'
home=f'''
<div class="wrap">

  <main>
  <section class="h-hero">
    <div>
      <h1>Learn hacking in your browser.</h1>
      <p class="lede">Real computers, simulated in a browser tab. You read a short lesson, solve a real problem and earn a badge. Start from your very first command.</p>
      <div class="cta-row"><a class="btn btn-primary" id="heroGo" href="/tracks/foundations/">Start learning free</a><a class="btn btn-secondary" href="#tracks">See all tracks</a></div>
      <ul class="note" id="heroNote"><li>No install</li><li>No card</li><li>No experience needed</li></ul>
    </div>
    <div class="rig" aria-label="Watch a lab">
{tabs}{player}{stick('web','s1','Web Application Security')}{stick('malware','s2','Malware Analysis')}{stick('wireless','s3','Wireless')}{stick('redteam','s4','Red Teaming')}
    </div>
  </section>

  <section class="num" aria-labelledby="num-h">
    <div class="num-h"><h2 id="num-h">Shell School in numbers</h2><p>The whole plan, and what is open today.</p></div>
    <ul>{STATS}</ul>
    <p class="num-f">Open today: about {round(OPL*.75/10)*10} hours of practice and {ST['commands']} commands to look up{'. All of Foundations is free' if PAID else ', all free'}.</p>
  </section>

  <section class="f1" id="start">
    <div class="f1-t">
      <a href="/tracks/foundations/" tabindex="-1" aria-hidden="true"><img src="/assets/stickers/foundations.svg" width="320" height="320" alt=""></a>
      <div>
        <h2>Everybody starts with Foundations</h2>
        <p>Computers, Linux, Windows, networks, code, web and cryptography. Every other track builds on it, and it is free.</p>
        <div class="f1-n"><div><b>{len(F) if OPM==len(F) else f'{OPM} of {len(F)}'}</b><span>modules open</span></div><div><b id="fLabs">{labs}</b><span>labs open</span></div><div><b>{hours(labs).replace("About ","").replace(" hours","")}</b><span>hours of practice</span></div></div>
      </div>
      <div class="f1-c"><a class="btn" id="fGo" href="/tracks/foundations/">Open Foundations</a><small id="fNote"></small></div>
    </div>
    <ul class="f1-b" aria-label="Foundations modules">{FB}</ul>
    <p class="f1-l" id="fLine">{"Pick a badge." if OPM==len(F) else "Pick a badge. The grey ones are being built."}</p>
  </section>

  <section class="ex2" id="tracks">
    <div class="ex2-h"><div><h2>Then choose what you want to do</h2><p>{len(KEYS)} tracks in six groups. {'They open one after another.' if OPM==len(F) else 'They open one after another when Foundations is complete.'}</p></div>
      <div class="find">{glass}<input type="search" id="moduleSearch" placeholder="Try XSS or Wi-Fi" aria-label="Search tracks and modules" autocomplete="off"></div></div>
    <div class="cats" role="group" aria-label="Groups">
{CATS}    </div>
    <p class="cat-d" id="found" role="status">{e(CAT['break'][1])}</p>
    <ul class="tcs" id="grid">
{CARDS}    </ul>
    <p class="none" id="none" hidden>Nothing matches. <button type="button">Clear the search</button></p>
  </section>

  <section class="rt" id="jobs">
    <h2>Which job do you want?</h2>
    <p>Pick one and see the way there.</p>
    <div class="rt-j" role="group" aria-label="Jobs">{RB}</div>
    <p class="rt-s" id="jobText" role="status"></p>
    <ol class="rt-l" id="route"></ol>
    <div class="rt-e"><div><b id="jobLabs"></b><small>labs, open and planned</small></div><div><b id="jobHours"></b><small>hours of practice</small></div><div class="rt-x" id="jobExams"></div><a class="btn btn-primary" href="/tracks/foundations/">Start this way</a></div>
    <script type="application/json" id="routes">{RJ}</script>
  </section>

  <section class="lab4" id="how-it-works">
    <h2>What happens in a lab</h2>
    <ol>
      <li><span class="shot"><img src="/assets/home/lesson.webp" width="744" height="680" alt="A lesson: the situation on a server that was broken into" loading="lazy"></span><b>1. Read a short lesson</b><p>Plain words, one idea at a time.</p></li>
      <li><span class="shot m"><img src="/assets/home/mission.webp" width="744" height="860" alt="A task with its first hint open" loading="lazy"></span><b>2. Solve the mission</b><p>On a computer that answers back. Stuck? Every task has hints, then the full answer.</p></li>
      <li><span class="shot"><img src="/assets/home/quiz.webp" width="744" height="628" alt="A quiz question with the right answer chosen" loading="lazy"></span><b>3. Take the quiz</b><p>A few questions, and the reason behind every answer.</p></li>
      <li><span class="shot c"><img src="/assets/home/cert.webp" width="744" height="389" alt="The certificate picture of the module Linux 101" loading="lazy"></span><b>4. Earn the badge</b><p>Finish all labs of a module and its badge is yours.</p></li>
    </ol>
  </section>

  <section class="nine">
    <div class="nine-h"><div><h2>Then prove it</h2><p>Nine hands-on pentest exams are planned, each with its own badge.</p></div><a class="btn btn-secondary" href="/pricing/">Exam pass and plans</a></div>
    <ul>{ex}</ul>
  </section>

  <section class="end">
    <div><h2>Your first lab takes a few minutes</h2><p>Join free with your email. Your progress is saved to your account, so you can go on from any device.</p><div class="cta-row"><a class="btn btn-primary" href="/tracks/foundations/">Start learning free</a><a class="btn btn-secondary" href="/signup/" data-out>Join free</a></div></div>
    {news}
  </section>
  </main>

</div>
{foot}
'''
out=head+link.replace('\n</head>','\n<style>\n'+rd(D+'home.css')+'</style>\n</head>')+header[header.index('<body>'):].replace('href="/#tracks"','href="#tracks"')+home+'\n'+s+wall+'})();\n</script>\n'+find+'\n\n</body>\n</html>\n'
out=re.sub(r'(/assets/film/\w+\.(?:mp4|webp))"',r'\1?v=2"',out); wr(H+'index.html',out)
hdr=header[header.index('<body>'):]
def page(k):
    t=T(k); M=t['modules']; n=sum(m['labs'] for m in M); u=f'https://shellschool.net/tracks/{k}/'; N=e(t['name']); desc=e(f"{t['name']}: {t['description']}. {len(M)} modules with {n} hands-on labs planned.")
    h=re.sub(r'<title>.*?</title>',f'<title>{N} | Shell School</title>',head)
    for a in ('name="description"','property="og:description"','name="twitter:description"'): h=re.sub(rf'(<meta {a} content=")[^"]*',lambda m:m[1]+desc,h)
    for a in ('property="og:title"','name="twitter:title"'): h=re.sub(rf'(<meta {a} content=")[^"]*',lambda m:m[1]+N+' | Shell School',h)
    h=re.sub(r'(<link rel="canonical" href=")[^"]*',r'\1'+u,h); h=re.sub(r'(<meta property="og:url" content=")[^"]*',r'\1'+u,h)
    def li(i,m): return f'<li id="m{i+1}"'+('' if m.get('url') else ' class="off"')+(f' title="{e(m["d"])}"' if m.get('d') and m['d']!=m['n'] else '')+f'><img src="/assets/badges/{k}/{i+1:02d}.svg" width="160" height="148" alt="" loading="lazy"><b>{e(m["n"])}</b><small>{str(m["labs"])+" labs" if m.get("url") else "Coming"}</small></li>\n'
    x=next((a for a,b in EX if k in b.split()),None); xs=''
    if x:
        b=re.search(rf'id="{x}">.*?<h3>(.*?)</h3>.*?<p class="sum">(.*?)</p>',c,re.S); other=[T(z)['name'] for z in next(b2 for a,b2 in EX if a==x).split() if z!=k]
        xs=f'''  <section class="ex"><img src="/assets/certs/{x}.svg" width="320" height="320" alt="" loading="lazy"><div><h2>{x.upper()} exam</h2><p>{b[2]} It covers this track{" and "+e(" and ".join(other)) if other else ""}. The exam is planned.</p></div><a class="btn btn-secondary" href="/certifications/#{x}">See the exam</a></section>\n'''
    A=['foundations']+KEYS; j=next(q for q in JOBS if k in q[2].split()); near=[z for z in j[2].split() if z!=k]; rest=[z for z in A if z!=k and z not in near]
    strip=''.join(f'<a href="{href(z)}"><img src="/assets/stickers/{z}.svg" width="320" height="320" alt="" loading="lazy">{e(T(z)["name"])}</a>' for z in near+rest)
    body=f'''
<div class="wrap">

  <main>
  <nav class="crumb" aria-label="You are here"><a href="/#tracks">All tracks</a></nav>
  <section class="th">
    <img src="/assets/stickers/{k}.svg" width="320" height="320" alt="{N} badge">
    <div>
      <div class="top"><h1>{N}</h1><span class="tag">Coming soon</span></div>
      <p class="sum">{e(t["description"])}.</p>
      <dl class="facts"><div><dt>Modules</dt><dd>{len(M)}<small>one topic each</small></dd></div><div><dt>Labs</dt><dd>{n}<small>planned, all hands-on</small></dd></div><div><dt>Study time</dt><dd>{hours(n)}<small>at 45 minutes for each lab</small></dd></div></dl>
      <div class="cta-row"><a class="btn btn-primary" href="/tracks/foundations/">Start with Foundations</a><a class="btn btn-secondary" href="#notify">Tell me when it opens</a></div>
    </div>
  </section>
  <section class="sub">
    <div class="sub-h"><h2>What you will learn</h2><p>{len(M)} modules, in this order. Grey ones are still to come.</p></div>
    <ol class="bwall">
{"".join(li(i,m) for i,m in enumerate(M))}    </ol>
  </section>
{xs}  <section class="more">
    <h2>More tracks</h2>
    <div class="strip" tabindex="0" role="group" aria-label="More tracks">{strip}</div>
  </section>
  <section class="end">
    <div><h2>Not open yet</h2><p>Foundations is open and free. {N} builds on it, so it is the right place to start.</p></div>
    {news}
  </section>
  </main>

</div>
{foot}
'''
    wr(H+f'tracks/{k}/index.html',h+link+hdr+body+'\n'+plain+'})();\n</script>\n'+find+'\n\n</body>\n</html>\n')
# An app brings its own page. Its title and address must be right, and it gets the share picture of its track.
def app(k):
    f=H+f'tracks/{k}/index.html'; h=rd(f); u=f'https://shellschool.net/tracks/{k}/'; N=e(T(k)['name']); pic=f'assets/share/track-{k}.png'
    for x in (f'<title>{N} | Shell School</title>',f'<link rel="canonical" href="{u}">',f'<meta property="og:url" content="{u}">','<meta name="description" content="','<meta property="og:title" content="','<meta property="og:description" content="'):
        if x not in h: sys.exit(f'STOP: tracks/{k}/index.html has no {x}')
    if not os.path.exists(H+pic): sys.exit(f'STOP: no {pic}. Run site-src/badges/share.cjs {k} first')
    h=re.sub(r'\n<meta (property="og:image:(width|height)"|name="twitter:card")[^>]*>','',h); wr(f,re.sub(r'<meta property="og:image" content="[^"]*">',f'<meta property="og:image" content="https://shellschool.net/{pic}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="627">\n<meta name="twitter:card" content="summary_large_image">',h))
for k in KEYS: (app if k in MORE else page)(k)

# ---- the pricing page: plans follow the groups of the catalogue (tier: core, practice, optional) ----
def pricing():
    u='https://shellschool.net/pricing/'; desc='Start free: all of Foundations and the first two modules of every track. The Shell plan opens the core tracks, the Root plan opens everything.'
    h=re.sub(r'<title>.*?</title>','<title>Pricing | Shell School</title>',head)
    for a in ('name="description"','property="og:description"','name="twitter:description"'): h=re.sub(rf'(<meta {a} content=")[^"]*',lambda m:m[1]+desc,h)
    for a in ('property="og:title"','name="twitter:title"'): h=re.sub(rf'(<meta {a} content=")[^"]*',lambda m:m[1]+'Pricing | Shell School',h)
    h=re.sub(r'(<link rel="canonical" href=")[^"]*',r'\1'+u,h); h=re.sub(r'(<meta property="og:url" content=")[^"]*',r'\1'+u,h)
    tier=lambda x:[k for k in ['foundations']+KEYS if T(k)['tier']==x]; core=[k for k in tier('core') if k!='foundations']; zones=tier('practice'); spec=tier('optional')
    nm=lambda ks:sum(len(T(k)['modules']) for k in ks); nlabs=lambda ks:sum(nl(k) for k in ks); isopen=lambda k:any(m.get('url') for m in T(k)['modules'])
    chip=lambda k:f'<li><a href="{href(k)}"><img src="/assets/stickers/{k}.svg" width="320" height="320" alt="" loading="lazy"><b>{e(T(k)["name"])}</b><small>'+('<em>Open</em>, ' if isopen(k) else '')+f'{len(T(k)["modules"])} modules</small></a></li>'
    chips=lambda ks:''.join(chip(k) for k in ks); names=lambda ks:', '.join(e(T(k)['name']) for k in ks)
    body=f"""
<div class="wrap">

  <main class="pr">
  <section class="pr-hero">
    <h1>Start free. Pay when you go deeper.</h1>
    <p class="pr-lede"><b>All of Foundations is free, and so are the first two modules of every other track.</b> A plan opens the rest: Shell for the core tracks, Root for everything.</p>
    <div class="pr-ctl">
      <div class="pr-seg" role="group" aria-label="How often you pay"><button type="button" data-p="m" aria-pressed="false">Monthly</button><button type="button" data-p="y" aria-pressed="true">Yearly <span>2 months free</span></button></div>
      <label class="pr-cur"><span>Currency</span><select id="prCur" aria-label="Currency"><option value="INR">INR, Indian rupee</option><option value="USD">USD, US dollar</option><option value="EUR">EUR, euro</option><option value="GBP">GBP, British pound</option><option value="AUD">AUD, Australian dollar</option><option value="CAD">CAD, Canadian dollar</option><option value="SGD">SGD, Singapore dollar</option><option value="AED">AED, UAE dirham</option></select></label>
    </div>
  </section>

  <section class="pr-plans" aria-label="Plans">
    <article class="pr-plan guest">
      <p class="pr-prompt">guest@shellschool:~$<i></i></p>
      <h2>Guest <span class="ptag guest"><span class="s">&gt;</span>Guest</span></h2>
      <p class="pr-for">Find out whether security is for you, and build the basics properly.</p>
      <p class="pr-price"><b>Free</b><span>no card needed</span></p>
      <p class="pr-note">Free stays free. There is no trial that runs out.</p>
      <a class="btn btn-secondary" href="/signup/" data-out>Join free</a><a class="btn btn-secondary" href="/tracks/foundations/" data-in hidden>Open Foundations</a>
      <ul class="pr-list">
        <li>All of Foundations<small>{len(F)} modules, {nl('foundations')} labs</small></li>
        <li>Modules 1 and 2 of every other track<small>as each track opens</small></li>
        <li>A badge and a certificate for every module you finish</li>
        <li>Your progress is saved, on computer and phone</li>
      </ul>
    </article>
    <article class="pr-plan shell">
      <p class="pr-prompt">you@shellschool:~$<i></i></p>
      <h2>Shell <span class="ptag shell"><span class="s">$</span>Shell</span></h2>
      <p class="pr-for">The main path of a penetration tester, from the first web page to a whole company.</p>
      <p class="pr-price"><b>&nbsp;</b><span></span></p>
      <p class="pr-note"></p>
      <button class="btn btn-secondary" type="button" data-buy="shell">Choose Shell</button>
      <ul class="pr-list">
        <li>Everything in Guest</li>
        <li>All {len(core)} core tracks, every module<small>{names(core)}</small></li>
        <li>{nm(core)} modules and {nlabs(core):,} labs when all are open</li>
        <li>New modules of these tracks on the day they open</li>
      </ul>
    </article>
    <article class="pr-plan root">
      <p class="pr-prompt">root@shellschool:~#<i></i></p>
      <h2>Root <span class="ptag root"><span class="s">#</span>Root</span></h2>
      <p class="pr-for">Every track, every practice zone. Nothing on Shell School stays locked.</p>
      <p class="pr-price"><b>&nbsp;</b><span></span></p>
      <p class="pr-note"></p>
      <button class="btn btn-primary" type="button" data-buy="root">Choose Root</button>
      <ul class="pr-list">
        <li>Everything in Shell</li>
        <li>All {len(spec)} specialist tracks<small>phones, devices, cloud containers, malware, forensics, detection and more</small></li>
        <li>The {len(zones)} practice zones<small>{names(zones)}</small></li>
        <li>{nm(core+spec+zones)} modules and {nlabs(core+spec+zones):,} labs when all are open</li>
      </ul>
    </article>
  </section>

  <section>
    <div class="pr-h"><h2>What each plan opens</h2><p>Tracks open one after another. A plan always includes every open module of its tracks, and the first two modules of each track stay free for everybody.</p></div>
    <div class="pr-rows">
      <div class="pr-row guest"><div><h3><span class="ptag big guest"><span class="s">&gt;</span>Guest</span></h3><p>Free with an account.</p></div><ul class="pr-chips">{chip('foundations')}<li class="plus"><span><b>+ 2 modules</b><small>the first two of each of the {len(core+spec+zones)} other tracks</small></span></li></ul></div>
      <div class="pr-row shell"><div><h3><span class="ptag big shell"><span class="s">$</span>Shell</span></h3><p>Guest, and the {len(core)} core tracks complete.</p></div><ul class="pr-chips">{chips(core)}</ul></div>
      <div class="pr-row root"><div><h3><span class="ptag big root"><span class="s">#</span>Root</span></h3><p>Shell, and the {len(spec)} specialist tracks and {len(zones)} practice zones.</p></div><ul class="pr-chips">{chips(zones+spec)}</ul></div>
    </div>
  </section>

  <section>
    <div class="pr-h"><h2>Compare the plans</h2></div>
    <div class="pr-acc">
      <p class="pr-prompt">you@shellschool:~$ ls -l access/<i></i></p>
      <p class="pr-key" aria-hidden="true"><em>A lit sign means the plan opens it.</em><span class="ac"><span class="ptag guest"><span class="s">&gt;</span>Guest</span><span class="ptag shell"><span class="s">$</span>Shell</span><span class="ptag root"><span class="s">#</span>Root</span></span></p>
      <ul>{"".join('<li><div><b>'+r[0]+'</b>'+(f'<small>{r[1]}</small>' if r[1] else '')+'</div><span class="ac">'+''.join((lambda k,sg,nm,v:f'<i class="{k}{" on" if v else ""}{" txt" if isinstance(v,str) else ""}" title="{nm}: {"yes" if v is True else "no" if v is False else v}"><span class="sr-only">{nm}: {"yes" if v is True else "no" if v is False else v}</span><span aria-hidden="true">{sg if not isinstance(v,str) else sg+" "+v}</span></i>')(k,sg,nm,v) for (k,sg,nm),v in zip((('g','&gt;','Guest'),('s','$','Shell'),('r','#','Root')),r[2:]))+'</span></li>' for r in [
        ('All of Foundations',f'{len(F)} modules, {nl("foundations")} labs',True,True,True),
        ('Modules 1 and 2 of every track','a free start in all 27 other tracks',True,True,True),
        (f'The {len(core)} core tracks, complete',f'{nm(core)} modules',False,True,True),
        (f'The {len(spec)} specialist tracks, complete',f'{nm(spec)} modules',False,False,True),
        (f'The {len(zones)} practice zones',names(zones),False,False,True),
        ('Badges and certificates for modules','with an ID anybody can check',True,True,True),
        ('Commands and methodology','Foundations and Web today, more with each track',True,True,True),
        ('Pentest checklists','two today, more with each track','Foundations','+ Web','+ Web'),
        ('Saved progress, on computer and phone','nothing to install',True,True,True),
        ('Discount on exam passes','with a yearly plan',False,'15%','30%')])}</ul>
    </div>
  </section>

  <section>
    <div class="pr-h"><h2>Only here for a certificate?</h2><p>Buy an exam pass and skip the subscription. One price for each of the nine exams.</p></div>
    <div class="pr-pass">
      <div class="pr-pass-t"><p class="pr-prompt">exam@shellschool:~$<i></i></p><h3>Exam pass</h3><p class="pr-price"><b id="prPass">&nbsp;</b><span>once, for one exam</span></p>
        <ul class="pr-list"><li>Every module the exam asks for<small>open for 6 months from the day you buy</small></li><li>One exam attempt<small>private targets, a clock and a report</small></li><li>Cheaper with a yearly plan<small>15% off with Shell, 30% off with Root</small></li><li>A certificate with an ID anybody can check<small>when you pass</small></li></ul>
        <p class="pr-soon">Exams are not open yet. Nothing can be bought today.</p></div>
      <div class="pr-pass-x">{"".join(f'<a href="/certifications/{i}/"><img src="/assets/certs/{i}.svg" width="320" height="320" alt="" loading="lazy"><b>{i.upper()}</b></a>' for i,_ in EX)}</div>
    </div>
  </section>

  <section>
    <div class="pr-h"><h2>Good to know</h2></div>
    <dl class="pr-faq">
      <div><dt>What is open today?</dt><dd>Foundations is complete and free. Web Application Security is opening module by module, and the other tracks follow one by one.</dd></div>
      <div><dt>How does the yearly price work?</dt><dd>You pay for 10 months and learn for 12. It is one payment for the whole year.</dd></div>
      <div><dt>Which currencies can I pay in?</dt><dd>Indian rupees, US, Australian, Canadian and Singapore dollars, euros, British pounds and UAE dirhams. Cards, UPI, net banking, wallets and PayPal are planned.</dd></div>
      <div><dt>I have a coupon. Where does it go?</dt><dd>Choose a plan and enter the code on the order sheet. It is checked and taken off when you pay.</dd></div>
      <div><dt>Plan or exam pass?</dt><dd>A plan is for learning across many tracks, month by month. An exam pass is for one certificate: its modules for 6 months and one attempt.</dd></div>
      <div><dt>Can I move from Shell to Root later?</dt><dd>Yes. Shell is a part of Root, so nothing you have done is lost.</dd></div>
      <div><dt>What happens to my progress if I stop paying?</dt><dd>It stays. Your progress, badges and certificates belong to your account, and the free parts stay open.</dd></div>
    </dl>
  </section>

  <section class="pr-end">
    <div><h2>Payments open soon</h2><p>You can already pick a plan and see your order. Leave your email and we tell you on the day paying works.</p></div>
    {news}
  </section>
  </main>

</div>
<dialog class="pr-pay" id="prPay" aria-labelledby="prPayH">
  <form method="dialog">
    <header><div><p id="prPayP"></p><h2 id="prPayH">Your order</h2></div><button class="pr-x" type="button" data-close aria-label="Close">&times;</button></header>
    <dl class="pr-sum" id="prSum"></dl>
    <h3><label for="prCode">Coupon</label></h3>
    <div class="pr-code"><input type="text" id="prCode" autocomplete="off" spellcheck="false" maxlength="20" placeholder="Code"><button class="btn btn-secondary" type="button" id="prApply">Apply</button></div>
    <p class="pr-msg" id="prCodeMsg" role="status"></p>
    <h3>How you pay</h3>
    <fieldset class="pr-ways" id="prWays"></fieldset>
    <button class="btn btn-primary pr-go" type="button" disabled>Payments open soon</button>
    <p class="pr-fine">Nothing is charged today. <a href="#notify" data-close>Tell me when payments open</a></p>
  </form>
</dialog>
{foot}
"""
    pc=rd(D+'pricing.css'); pj=rd(D+'pricing.js'); wr(H+'assets/pricing.css',pc); wr(H+'assets/pricing.js',pj)
    hd=hdr.replace('<a href="/pricing/">','<a href="/pricing/" aria-current="page">')
    wr(H+'pricing/index.html',h+link.replace('\n</head>',f'\n<link rel="stylesheet" href="/assets/pricing.css?v={hv(pc)}">\n</head>')+hd+body+'\n'+plain+'})();\n</script>\n'+f'<script src="/assets/pricing.js?v={hv(pj)}" defer></script>\n'+find+'\n\n</body>\n</html>\n')
pricing()
import resources; resources.build(globals())
wr(H+'tracks/index.html','<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>All tracks | Shell School</title><link rel="canonical" href="https://shellschool.net/"><meta http-equiv="refresh" content="0;url=/#tracks"></head><body><p><a href="/#tracks">See all main modules</a></p></body></html>\n')
# Foundations used to live at /foundations/. Old links keep working, with the lab they point to.
wr(H+'foundations/index.html','<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>Foundations | Shell School</title><link rel="canonical" href="https://shellschool.net/tracks/foundations/"><meta name="robots" content="noindex"><script>location.replace("/tracks/foundations/"+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url=/tracks/foundations/"></noscript></head><body><p><a href="/tracks/foundations/">Foundations has moved here</a></p></body></html>\n')
# the numbers and module lists of the exams follow modules.json
def exam(m):
    k=m[1]; T2=[T(z) for z in next(b for a,b in EX if a=='root-'+k).split()]; n=sum(len(t['modules']) for t in T2); lb=sum(x['labs'] for t in T2 for x in t['modules']); h=m[0]
    h=re.sub(r'(<dt>Study time</dt><dd>)About \d+ hours<small>\d+ labs',lambda q:q[1]+f'About {round(lb*.75/10)*10} hours<small>{lb} labs',h)
    h=re.sub(r'(<dt>Modules to complete</dt><dd>)\d+ modules',lambda q:q[1]+f'{n} modules',h); h=re.sub(r'Show all \d+ modules',f'Show all {n} modules',h)
    box=''.join(f'<h4>{e(t["name"])}<span>{len(t["modules"])} modules, {sum(x["labs"] for x in t["modules"])} labs</span></h4><ul class="mods">'+''.join(f'<li title="{e(x.get("d") or x["n"])}">{e(x["n"])}</li>' for x in t['modules'])+'</ul>' for t in T2)
    return re.sub(r'<div class="modbox">.*?</div></details>',lambda q:f'<div class="modbox">{box}</div></details>',h,flags=re.S)
c=re.sub(r'<article class="cert" id="root-(\w+)">.*?</article>',exam,c,flags=re.S)
# ---- one page for each exam ----
CH={'web':['A shop with accounts, a cart and an admin area','A REST and a GraphQL API behind a mobile app','A single sign-on that joins both','One chain from an anonymous visitor to another customer\'s data'],
 'net':['An outside perimeter with a handful of services','A foothold on one Linux and one Windows host','Privilege escalation to root and to SYSTEM','A pivot into a second network'],
 'ad':['A domain with users, groups and trusts','A low-rights account as your only start','Kerberos, relay and certificate paths to find','Domain admin, proved without breaking anything'],
 'cloud':['A cloud account and one leaked low-rights key','Storage, functions and roles that are set up loosely','A Kubernetes cluster with one exposed workload','A path from a container to the cloud account'],
 'mobile':['An Android app and an iOS app of the same bank','Storage, traffic and login to inspect','Certificate pinning and root checks to get past','The API behind both apps'],
 'device':['A smart camera and its firmware file','A serial console and a flash chip to read','Its Wi-Fi and Bluetooth set-up','The cloud service it reports to'],
 'client':['A Windows desktop app with a local database','Its traffic to the server','A kiosk you have to break out of','A published app on a shared desktop'],
 'ai':['A support chatbot that can use tools','A document search that reads what users upload','An agent that sends mail and calls APIs','Guardrails to test, and then to improve'],
 'red':['A company with staff, mail and a defended network','A goal set by the client, not a list of hosts','A blue team that is watching','A report of what was seen and what was missed']}
PRICE=('&#8377;4,999','$79')
def certpage(m):
    k=m[1]; cid='root-'+k; a=m[0]; N=re.sub(r'<.*?>','',re.search(r'<h3>(.*?)</h3>',a,re.S)[1]); sm=re.search(r'<p class="sum">(.*?)</p>',a,re.S)[1]; F=re.findall(r'<div><dt>(.*?)</dt><dd>(.*?)</dd></div>',a,re.S); syl=re.findall(r'<li>(.*?)</li>',re.search(r'<ul class="syl">(.*?)</ul>',a,re.S)[1])
    ks=next(b for x,b in EX if x==cid).split(); u=f'https://shellschool.net/certifications/{cid}/'; ttl=f'{cid.upper()}: {html.unescape(N)}'; desc=e(f'{ttl}. {html.unescape(sm)} Syllabus, exam time, targets and price.')
    h=re.sub(r'<title>.*?</title>',f'<title>{e(ttl)} | Shell School</title>',head)
    for x in ('name="description"','property="og:description"','name="twitter:description"'): h=re.sub(rf'(<meta {x} content=")[^"]*',lambda q:q[1]+desc,h)
    for x in ('property="og:title"','name="twitter:title"'): h=re.sub(rf'(<meta {x} content=")[^"]*',lambda q:q[1]+e(ttl)+' | Shell School',h)
    h=re.sub(r'(<link rel="canonical" href=")[^"]*',r'\1'+u,h); h=re.sub(r'(<meta property="og:url" content=")[^"]*',r'\1'+u,h)
    plan=('shell','Shell','$') if all(T(z)['tier']=='core' for z in ks) else ('root','Root','#'); et=F[0][1].split('<small>'); hours=et[0]
    sats=''.join(f'<img class="sat" style="--i:{i};--n:{max(3,len(ks)*3)}" src="/assets/badges/{z}/{j:02d}.svg" width="160" height="148" alt="" loading="lazy">' for i,(z,j) in enumerate([(z,j) for j in (1,2,3) for z in ks]))
    mods=''.join(f'<h3><img src="/assets/stickers/{z}.svg" width="320" height="320" alt="" loading="lazy"><a href="{href(z)}">{e(T(z)["name"])}</a><span>{len(T(z)["modules"])} modules, {nl(z)} labs</span></h3><ul>'+''.join(f'<li>{e(x["n"])}</li>' for x in T(z)['modules'])+'</ul>' for z in ks)
    more=''.join(f'<a href="/certifications/{i}/"><img src="/assets/certs/{i}.svg" width="320" height="320" alt="" loading="lazy">{i.upper()}</a>' for i,_ in EX if i!=cid)
    body=f"""
<div class="wrap">

  <main class="cx">
  <section class="cx-hero">
    <div>
      <p class="cx-code">{cid.upper()} <span class="tag">Coming soon</span></p>
      <h1>{N}</h1>
      <p class="cx-sum">{sm}</p>
      <div class="cta-row"><a class="btn btn-primary" href="{href(ks[0])}">Start the {e(T(ks[0])["name"])} track</a><a class="btn btn-secondary" href="#notify">Tell me when it opens</a></div>
    </div>
    <div class="cx-art" aria-hidden="true"><span class="ring"></span>{sats}<img class="main" src="/assets/certs/{cid}.svg" width="320" height="320" alt=""></div>
  </section>
  <dl class="cx-facts">
    <div><dt>Exam time</dt><dd>{F[0][1]}</dd></div><div><dt>Study time</dt><dd>{F[1][1]}</dd></div><div><dt>Modules to complete</dt><dd>{F[2][1]}</dd></div>
    <div><dt>Price</dt><dd>{PRICE[0]}<small>or {PRICE[1]}. 6 months of training and one attempt</small></dd></div>
  </dl>

  <section>
    <div class="cx-h"><h2>What you face</h2><p>Private targets that never appear in the lessons. All of them are fictional and run in your browser.</p></div>
    <ol class="cx-ch">{"".join(f'<li class="rv" style="--d:{i}">{e(x)}</li>' for i,x in enumerate(CH[k]))}</ol>
  </section>

  <section class="cx-two">
    <div><div class="cx-h"><h2>Syllabus</h2><p>What the exam can ask of you.</p></div><ol class="cx-syl">{"".join(f'<li class="rv" style="--d:{i}">{x}</li>' for i,x in enumerate(syl))}</ol></div>
    <div><div class="cx-h"><h2>How the exam runs</h2><p>Like a real client job, with a clock.</p></div>
      <ol class="cx-run"><li><b>Briefing</b><span>You read the scope and the rules. The clock starts when you say so.</span></li><li><b>{hours} of testing</b><span>You work alone. The hint lamp is off, and your notes are yours.</span></li><li><b>The report</b><span>{re.sub("<.*?>","",et[1]).strip().capitalize() if len(et)>1 else "You write the report"}. You write what you found, the risk and the fix.</span></li><li><b>The result</b><span>A person reads your report. If you pass, you get a certificate with an ID that anybody can check.</span></li></ol></div>
  </section>

  <section>
    <div class="cx-h"><h2>Price</h2></div>
    <div class="cx-price"><div><h2>The exam pass: training and one attempt</h2><p>No subscription is needed. The pass opens every module this exam asks for, for 6 months, and includes one exam attempt. If you already have the <span class="ptag {plan[0]}"><span class="s">{plan[2]}</span>{plan[1]}</span> plan, you have the modules anyway and the pass adds the attempt. Exams are not open yet, so nothing can be bought today.</p></div><p class="n">{PRICE[0]}<small>or {PRICE[1]}. Planned price.</small></p></div>
  </section>

  <section class="cx-mods">
    <div class="cx-h"><h2>Modules to complete first</h2><p>Finish every module of {"these tracks" if len(ks)>1 else "this track"} to unlock the exam.</p></div>
    {mods}
  </section>

  <section>
    <div class="cx-h"><h2>The other exams</h2></div>
    <div class="cx-more">{more}</div>
  </section>

  <section class="cx-end">
    <div><h2>Good to know</h2><p>This is Shell School's own exam. No outside body accredits it, and it does not promise a job. Times, modules and the price may change before it opens.</p></div>
    {news}
  </section>
  </main>

</div>
{foot}
"""
    cc=rd(D+'certs.css'); js="<script>(function(){var E=[].slice.call(document.querySelectorAll('.rv,.cx-run'));if(!('IntersectionObserver' in window)){E.forEach(function(x){x.classList.add('in')});return;}var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target);}});},{threshold:.2});E.forEach(function(x){o.observe(x)});})();</script>\n"
    wr(H+'assets/certs.css',cc); wr(H+f'certifications/{cid}/index.html',h+link.replace('\n</head>',f'\n<link rel="stylesheet" href="/assets/certs.css?v={hv(cc)}">\n</head>')+hdr+body+'\n'+plain+'})();\n</script>\n'+js+find+'\n\n</body>\n</html>\n')
    return m[0]
re.sub(r'<article class="cert" id="root-(\w+)">.*?</article>',certpage,c,flags=re.S)
# on the overview every exam links to its page
c=re.sub(r'(<article class="cert" id="(root-\w+)">.*?<h3>)(?!<a)(.*?)(</h3>)',lambda q:f'{q[1]}<a href="/certifications/{q[2]}/">{q[3]}</a>{q[4]}',c,flags=re.S)
# the parts of shell/ on the pages that are not made here
def put(s,k,x): return re.sub(rf'<!--{k}-->.*?<!--/{k}-->',lambda _:f'<!--{k}-->{x}<!--/{k}-->',s,flags=re.S)
top=sh('top.html').strip(); SH=f'<link rel="stylesheet" href="/assets/shell.css?v={hv(sh("shell.css"))}">\n{fl}'; TOP=f'<div class="bg-grid"></div>\n{top}'; END=f'{foot}\n<script src="/assets/shell.js?v={hv(sh("shell.js"))}" defer></script>\n{find}'
c=re.sub(r'<header>.*?</header>',lambda _:top.replace('<a href="/certifications/">','<a href="/certifications/" aria-current="page">'),c,flags=re.S); c=re.sub(r'\n?<link rel="stylesheet" href="/assets/foot.css[^>]*>','',c).replace('</head>','\n'+fl+'</head>',1)
c=re.sub(r'\n?<script src="/assets/find\.js[^>]*></script>','',c).replace('</body>',find+'\n</body>'); wr(H+'site-src/certs-base.html',put(c,'foot',foot)); wr(H+'certifications/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Certifications | Shell School</title><meta name="robots" content="noindex"><link rel="canonical" href="https://shellschool.net/certifications/root-web/"><meta http-equiv="refresh" content="0; url=/certifications/root-web/"></head><body><p><a href="/certifications/root-web/">The exams have their own pages now.</a></p></body></html>')
import glob
for f in [H+x+'.html' for x in ('terms','privacy','disclaimer','certificate-policy')]+[p for d in ('login','signup','account','admin','verify','demo') for p in glob.glob(H+d+'/**/index.html',recursive=True)]:
    x=rd(f); wr(f,put(put(put(x,'css',SH),'top',TOP),'foot',END))
# the footer inside the Foundations app is the same file. It goes there when that repository is next door, or named in FND.
FND=os.environ.get('FND',H+'../shellschool-foundations')+'/src/shell/'
if os.path.isdir(FND): wr(FND+'foot.css',sh('foot.css')); wr(FND+'lines.js',sh('lines.js')); wr(FND+'foot.js','// Made by shellschool.github.io/site-src/make.py from shell/foot.html\nexport default '+json.dumps(foot.split('\n<script')[0])+';\n')
print(len(out),V,labs,CV,FV)
