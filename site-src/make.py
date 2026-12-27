"""Builds the home page and one page for every main module.   python3 site-src/make.py
base.html: the parts every page shares (head, colours, top bar, lab clips, footer). pages.css, wall.js, find.js: the rest."""
import re,json,os,html,hashlib
D=os.path.dirname(os.path.abspath(__file__))+'/'; H=os.path.dirname(D[:-1])+'/'
rd=lambda f:open(f,encoding='utf-8').read(); e=lambda s:html.escape(s,quote=True)
def wr(f,s): os.makedirs(os.path.dirname(f),exist_ok=True); open(f,'w',encoding='utf-8').write(s)
o=rd(D+'base.html'); css=rd(D+'pages.css'); wall=rd(D+'wall.js'); J=json.load(open(H+'assets/modules.json')); T=lambda k:J['shellschool-'+k]
cur=rd(H+'index.html'); V=re.search(r'modules\.json\?v=(\d+)',cur)[1]; wall=wall.replace('modules.json?v=16','modules.json?v='+V)
F=T('foundations')['modules']; labs=sum(m['labs'] for m in F if m.get('url'))
st=o[o.index('<style>')+7:o.index('</style>')]
c=rd(H+'certifications/index.html'); cs=c[c.index('<style>')+7:c.index('</style>')]; base=cs[:cs.index('  .hero{')]; tail=cs[cs.index('  .topbar{min-height:68px'):]
base=re.sub(r"  header, \.how-card.*?\n  \}\n","  header,.btn-secondary,.theme-toggle{transition:background-color .3s var(--ease),border-color .3s var(--ease),color .3s var(--ease),transform .2s var(--ease);}\n",base,flags=re.S)
pl=[l for l in st.split('\n') if re.match(r"  (\.show-tabs|\.player|\.screen|\.big-play|\.player-bar|html\[data-theme=\"light\"\] \.player)",l)]
pl.append("  @media (max-width:480px){ .show-tabs{display:grid;grid-template-columns:repeat(3,1fr);border-radius:16px;} .show-tabs button{padding:6px 4px;font-size:13px;line-height:1.25;border-radius:12px;min-height:46px;} .show-tabs i{left:14px;right:14px;bottom:4px;} .player{border-radius:14px;} .screen{aspect-ratio:741/700;} .screen video{object-position:100% 50%;} .big-play{width:68px;height:68px;margin:-34px 0 0 -34px;} .player-bar{gap:8px;padding:8px;} .player-bar p{display:none;} .player-bar button,.player-bar a{flex:1;justify-content:center;min-height:44px;padding:0 6px;font-size:13px;gap:6px;min-width:0;} }")
S=base+css+'\n'.join(pl)+'\n'+tail
wr(H+'assets/pages.css',S); wr(H+'assets/find.js',rd(D+'find.js')); hv=lambda s:hashlib.sha1(s.encode()).hexdigest()[:8]; CV,FV=hv(S),hv(rd(D+'find.js'))
head=o[:o.index('<style>')]; header=o[o.index('</style>')+8:o.index('</header>')+9]; foot=o[o.index('  <footer>'):o.index('</footer>')+9]
s=o[o.rindex('<script>'):]; s=s[:s.index('  // ---- Pick a goal ----')]; plain=s[:s.index('  // ---- Watch a lab')]
tabs=re.search(r'      <div class="show-tabs".*?</div>\n',o,re.S)[0]; i=o.index('        <div class="player" id="player">'); player=o[i:o.index('        <img class="stick s1"')]
find=f'<script src="/assets/find.js?v={FV}" defer></script>'; link=f'<link rel="stylesheet" href="/assets/pages.css?v={CV}">\n</head>'
JOBS=[('break','Break into systems','web api network ad privesc wireless thickclient thinclient redteam'),('cloud','Cloud and AI','cloud k8s llm'),('devices','Phones and gadgets','android ios iot firmware'),('software','Take software apart','re binexp malware'),('catch','Catch attackers','detection dfir threatintel osint darknet'),('zones','Practise','tools cves field')]
KEYS=[k for _,_,x in JOBS for k in x.split()]; assert len(KEYS)==27 and len(J)==28
EX=[('root-web','web api'),('root-net','network privesc'),('root-ad','ad'),('root-cloud','cloud k8s'),('root-mobile','android ios'),('root-device','iot firmware wireless'),('root-client','thickclient thinclient'),('root-ai','llm'),('root-red','redteam')]
hours=lambda n:'About '+str(5*int(n*.75/5+.5) if n*.75<40 else 10*int(n*.75/10+.5))+' hours'
href=lambda k:'/foundations/' if k=='foundations' else f'/tracks/{k}/'
def sticker(k,j): return f'<li data-k="{k}" data-j="{j}"'+(' class="live"' if k=='foundations' else '')+f'><a href="{href(k)}"><img src="/assets/stickers/{k}.svg" width="320" height="320" alt=""><b>{e(T(k)["name"])}</b><small>'+(f'<span id="fLabs">{labs}</span> labs open' if k=='foundations' else f'{len(T(k)["modules"])} modules')+'</small></a></li>\n'
GRID=sticker('foundations','start')+''.join(sticker(k,j) for j,_,x in JOBS for k in x.split())
news='''<form action="https://buttondown.com/api/emails/embed-subscribe/shellschool" method="post" target="popupwindow" onsubmit="window.open('https://buttondown.com/shellschool', 'popupwindow')" class="subscribe-form" id="notify">
      <label for="bd-email" class="subscribe-label">Get an email when a new module or track opens</label>
      <div class="subscribe-row"><input type="email" name="email" id="bd-email" placeholder="you@example.com" required><input type="hidden" value="1" name="embed"><button type="submit" class="btn btn-primary">Subscribe</button></div>
    </form>'''
ex=''.join(f'<a href="/certifications/#root-{k}"><img src="/assets/certs/root-{k}.svg" width="320" height="320" alt="ROOT-{k.upper()}" loading="lazy"></a>' for k in ('web','net','ad','cloud','red'))
glass='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.3-4.3"/></svg>'
home=f'''
<div class="wrap">

  <main>
  <section class="hero">
    <div class="hero-t">
      <h1>Learn hacking in your browser.</h1>
      <div>
        <p class="lede">You get simulated Linux and Windows computers and real problems to solve. <b>Foundations is open: {labs} labs.</b> Start from your very first command.</p>
        <div class="cta-row"><a class="btn btn-primary" id="heroGo" href="/foundations/">Start learning free</a></div>
        <ul class="note" id="heroNote"><li>No install</li><li>No card</li><li>No experience needed</li></ul>
      </div>
    </div>
    <div class="wall" id="tracks">
      <div class="bar">
        <div class="find">{glass}<input type="search" id="moduleSearch" placeholder="Try XSS or Wi-Fi" aria-label="Search tracks and modules" autocomplete="off"></div>
        <span id="found" role="status" class="found"></span>
        <div class="jobs" role="group" aria-label="Show">
          <button type="button" data-j="all" aria-pressed="true">All</button>{''.join(f'<button type="button" data-j="{j}" aria-pressed="false">{n}</button>' for j,n,_ in JOBS)}
        </div>
      </div>
      <ul class="grid" id="grid">
{GRID}      </ul>
      <p class="none" id="none" hidden>Nothing matches. <button type="button">Clear the search</button></p>
    </div>
  </section>

  <section class="every" id="how-it-works">
    <h2>What every lab gives you</h2>
    <ul>
      <li><b>A computer that answers back</b>Open windows, type commands, break things. Reset brings it all back.</li>
      <li><b>A short lesson first</b>Plain words, one idea at a time. Then you use it.</li>
      <li><b>Help when you are stuck</b>Every task has its own hints, and the full answer at the end.</li>
      <li><b>Any screen</b>Every lab works on a computer, a tablet and a phone.</li>
    </ul>
  </section>

  <section class="watch" aria-label="Watch a lab">
{tabs}{player}  </section>

  <section class="prove">
    <div><h2>Then prove it</h2><p>Nine hands-on pentest exams are planned, each with its own badge.</p><a class="btn btn-secondary" href="/certifications/">See the nine exams</a></div>
    <div class="lid">{ex}</div>
  </section>

  <section class="end">
    <div><h2>Your first lab takes a few minutes</h2><p>Start without an account. Your progress is saved in your browser.</p><div class="cta-row"><a class="btn btn-primary" href="/foundations/">Start learning free</a><a class="btn btn-secondary" href="/signup/" data-out>Join free</a></div></div>
    {news}
  </section>
  </main>

{foot}
</div>
'''
out=head+link+header[header.index('<body>'):]+home+'\n'+s+wall+'})();\n</script>\n'+find+'\n\n</body>\n</html>\n'
out=re.sub(r'(/assets/film/\w+\.(?:mp4|webp))"',r'\1?v=2"',out); wr(H+'index.html',out)
hdr=header[header.index('<body>'):].replace('href="#tracks"','href="/#tracks"').replace('<div class="brand">\n      <span class="glyph">&gt;_</span><span>Shell<span class="school">School</span></span>\n    </div>','<a class="brand" href="/"><span class="glyph">&gt;_</span><span>Shell<span class="school">School</span></span></a>')
assert '<a class="brand" href="/">' in hdr
def page(k):
    t=T(k); M=t['modules']; n=sum(m['labs'] for m in M); u=f'https://shellschool.net/tracks/{k}/'; N=e(t['name']); desc=e(f"{t['name']}: {t['description']}. {len(M)} modules with {n} hands-on labs planned.")
    h=re.sub(r'<title>.*?</title>',f'<title>{N} | Shell School</title>',head)
    for a in ('name="description"','property="og:description"','name="twitter:description"'): h=re.sub(rf'(<meta {a} content=")[^"]*',lambda m:m[1]+desc,h)
    for a in ('property="og:title"','name="twitter:title"'): h=re.sub(rf'(<meta {a} content=")[^"]*',lambda m:m[1]+N+' | Shell School',h)
    h=re.sub(r'(<link rel="canonical" href=")[^"]*',r'\1'+u,h); h=re.sub(r'(<meta property="og:url" content=")[^"]*',r'\1'+u,h)
    def li(i,m):
        d=m.get('d',''); d=d[d.index('(')+1:d.rindex(')')] if '(' in d and d.endswith(')') else ''
        return f'<li id="m{i+1}"><span>{i+1:02d}</span><div><b>{e(m["n"])}</b>'+(f'<p>{e(d)}</p>' if d else '')+f'</div><small>{m["labs"]} labs</small></li>\n'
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
      <div class="cta-row"><a class="btn btn-primary" href="/foundations/">Start with Foundations</a><a class="btn btn-secondary" href="#notify">Tell me when it opens</a></div>
    </div>
  </section>
  <section class="sub">
    <div class="sub-h"><h2>What you will learn</h2><p>{len(M)} modules, in this order</p></div>
    <ol class="subs">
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

{foot}
</div>
'''
    wr(H+f'tracks/{k}/index.html',h+link+hdr+body+'\n'+plain+'})();\n</script>\n'+find+'\n\n</body>\n</html>\n')
for k in KEYS: page(k)
wr(H+'tracks/index.html','<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>All tracks | Shell School</title><link rel="canonical" href="https://shellschool.net/"><meta http-equiv="refresh" content="0;url=/#tracks"></head><body><p><a href="/#tracks">See all main modules</a></p></body></html>\n')
# the finder on the certifications page
if 'find.js' in c: c2=re.sub(r'find\.js\?v=\w+','find.js?v='+FV,c)
else: c2=c.replace('</body>',find+'\n</body>')
wr(H+'certifications/index.html',c2); print(len(out),V,labs,CV,FV)
