import math, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
OUT='/home/claude/shellschool.github.io/assets/certs'; os.makedirs(OUT,exist_ok=True)
F=TTFont('/home/claude/shellschool-brand/fonts/JetBrainsMono.ttf')
if 'fvar' in F: F=instantiateVariableFont(F,{'wght':700})
gs=F.getGlyphSet(); cm=F.getBestCmap(); U=F['head'].unitsPerEm
def text(s,x,y,size,fill):
    k=size/U; o=[]
    for ch in s:
        g=cm[ord(ch)]; p=SVGPathPen(gs,ntos=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')); gs[g].draw(TransformPen(p,(k,0,0,-k,x,y))); o.append(p.getCommands()); x+=gs[g].width*k
    return f'<path fill="{fill}" d="{"".join(o)}"/>', x
def width(s,size): return sum(gs[cm[ord(c)]].width for c in s)*size/U
D='#0A0E0C'; W='#FFFFFF'
def pt(cx,cy,r,a): a=math.radians(a); return cx+r*math.cos(a), cy+r*math.sin(a)
def P(pts,close=True): return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+('Z' if close else '')
def ln(d,c,w,extra=''): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'

def web():
    cx,cy=160,132
    sil=f'<path d="{P([pt(cx,cy,114,22.5+45*i) for i in range(8)])}"/>'
    inn=''
    for i in range(8):
        x,y=pt(cx,cy,104,22.5+45*i); inn+=ln(f'M{cx} {cy}L{x:.1f} {y:.1f}',D,5)
    for r in (34,64,94):
        d=''
        for i in range(8):
            a=pt(cx,cy,r,22.5+45*i); b=pt(cx,cy,r,67.5+45*i); q=pt(cx,cy,r*.74,45+45*i)
            d+=(f'M{a[0]:.1f} {a[1]:.1f}' if i==0 else '')+f'Q{q[0]:.1f} {q[1]:.1f} {b[0]:.1f} {b[1]:.1f}'
        inn+=ln(d+'Z',D,5)
    cur='M148 92L148 186L171 165L187 199L206 190L190 157L221 155Z'
    inn+=f'<path d="{cur}" fill="{W}" stroke="{D}" stroke-width="8" stroke-linejoin="round"/>'
    return sil,inn
def net():
    cx,cy=160,132; N=[pt(cx,cy,88,-90+60*i) for i in range(6)]
    sil=f'<circle cx="{cx}" cy="{cy}" r="88"/>'+''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="27"/>' for x,y in N)
    inn=''
    for i in range(6):
        a,b=N[i],N[(i+1)%6]; inn+=ln(P([a,b],0),D,5)+ln(P([a,(cx,cy)],0),D,5)
    inn+=ln(P([N[4],N[5],(cx,cy),N[2],N[1]],0),D,17)+ln(P([N[4],N[5],(cx,cy),N[2],N[1]],0),W,8)
    lit={4,5,2,1}
    for i,(x,y) in enumerate(N): inn+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="16" fill="{D}"/><circle cx="{x:.1f}" cy="{y:.1f}" r="7" fill="{W if i in lit else "C"}"/>'
    inn+=f'<circle cx="{cx}" cy="{cy}" r="20" fill="{D}"/><circle cx="{cx}" cy="{cy}" r="9" fill="{W}"/>'
    return sil,inn
def ad():
    t='transform="rotate(-9 160 132)"'
    sil=f'<path {t} d="M50 58H270A10 10 0 0 1 280 68V108A24 24 0 0 0 280 156V196A10 10 0 0 1 270 206H50A10 10 0 0 1 40 196V156A24 24 0 0 0 40 108V68A10 10 0 0 1 50 58Z"/>'
    inn=f'<g {t}>'+ln('M78 74V192',D,5,'stroke-dasharray="1 13"')+ln('M242 74V192',D,5,'stroke-dasharray="1 13"')
    inn+=f'<path d="M104 164L96 100L128 124L160 80L192 124L224 100L216 164Z" fill="{D}" stroke="{D}" stroke-width="8" stroke-linejoin="round"/><path d="M103 184H217" stroke="{D}" stroke-width="13" stroke-linecap="round"/>'
    for x,y in((96,96),(160,76),(224,96)): inn+=f'<circle cx="{x}" cy="{y}" r="9" fill="{W}" stroke="{D}" stroke-width="5"/>'
    inn+=f'<path d="M160 122L173 141L160 160L147 141Z" fill="{W}"/></g>'
    return sil,inn
def cloud():
    sil='<path d="M92 214A50 50 0 0 1 82 115A72 72 0 0 1 218 88A64 64 0 0 1 228 214Z"/>'
    def box(x,y,f,r,tr=''): return f'<g {tr}><rect x="{x}" y="{y}" width="72" height="44" rx="4" fill="{f}" stroke="{D}" stroke-width="6"/>'+''.join(f'<path d="M{x+18+12*i} {y+12}v20" stroke="{r}" stroke-width="5" stroke-linecap="round"/>' for i in range(4))+'</g>'
    inn=box(84,156,D,'C')+box(164,156,D,'C')+box(124,92,W,D,'transform="rotate(-14 160 114)"')
    return sil,inn
def mobile():
    sil='<rect x="90" y="14" width="140" height="232" rx="26"/>'
    inn=f'<rect x="102" y="28" width="116" height="194" rx="15" fill="{D}"/><rect x="143" y="36" width="34" height="8" rx="4" fill="C"/>'
    X=(126,160,194);Y=(84,122,160)
    p=[(X[2],Y[0]),(X[0],Y[0]),(X[0],Y[1]),(X[2],Y[1]),(X[2],Y[2]),(X[0],Y[2])]
    inn+=ln(P(p,0),'C',11)
    for y in Y:
        for x in X: inn+=f'<circle cx="{x}" cy="{y}" r="7.5" fill="{W}"/>'
    inn+=ln('M126 198l8 7l-8 7M142 212h16',W,5)
    return sil,inn
def device():
    sil='<rect x="78" y="50" width="164" height="164" rx="16"/>'
    for i in range(4):
        q=92+i*38
        sil+=f'<rect x="{q}" y="26" width="22" height="212" rx="5"/><rect x="54" y="{q-28}" width="212" height="22" rx="5"/>'
    inn=f'<rect x="96" y="68" width="128" height="128" rx="8" fill="{D}"/><circle cx="112" cy="84" r="6" fill="C"/>'
    for r,c in((26,W),(48,W),(70,'C')):
        a=pt(160,170,r,-135);b=pt(160,170,r,-45); inn+=ln(f'M{a[0]:.1f} {a[1]:.1f}A{r} {r} 0 0 1 {b[0]:.1f} {b[1]:.1f}',c,10)
    inn+=f'<circle cx="160" cy="170" r="10" fill="{W}"/>'
    return sil,inn
def client():
    ar='M112 178L203 87L178 62L268 40L246 130L221 105L130 196Z'
    sil=f'<rect x="42" y="62" width="206" height="158" rx="14"/><path d="{ar}"/>'
    inn=f'<path d="M54 104H236V200A8 8 0 0 1 228 208H62A8 8 0 0 1 54 200Z" fill="{D}"/>'
    for i in range(3): inn+=f'<circle cx="{66+20*i}" cy="83" r="6.5" fill="{D}"/>'
    inn+=ln('M74 128h34M74 146h22',"C",7)+f'<path d="{ar}" fill="{W}" stroke="{D}" stroke-width="8" stroke-linejoin="round"/>'
    return sil,inn
def ai():
    sil='<path d="M78 66H242A26 26 0 0 1 268 92V178A26 26 0 0 1 242 204H132L88 240L94 204H78A26 26 0 0 1 52 178V92A26 26 0 0 1 78 66Z"/><rect x="153" y="34" width="14" height="40"/><circle cx="160" cy="30" r="15"/><rect x="34" y="110" width="30" height="50" rx="9"/><rect x="256" y="110" width="30" height="50" rx="9"/>'
    inn=f'<circle cx="160" cy="30" r="7" fill="{D}"/><rect x="74" y="86" width="172" height="98" rx="18" fill="{D}"/>'+ln('M106 112L132 134L106 156',W,13)+ln('M164 156H212',"C",13)
    return sil,inn
def red():
    tw='M92 78H118V94H146V78H174V94H202V78H228V126L210 140V204H232V240H88V204H110V140L92 126Z'
    sil=f'<path d="{tw}"/><path d="M155 14H165V90H155Z"/><path d="M160 14L244 38L160 64Z"/>'
    inn=f'<path d="M160 14L244 38L160 64Z" fill="{D}"/><path d="M160 16V92" stroke="{D}" stroke-width="8" stroke-linecap="round"/>'+text('#',168,50,30,W)[0]
    inn+=f'<path d="M142 204V172A18 18 0 0 1 178 172V204Z" fill="{D}"/>'+ln('M98 126H222M110 206H210',D,6)+ln('M124 150h18M178 150h18M124 184h8M188 184h8',D,6)
    return sil,inn
C={'web':('#34E27A',web),'net':('#4FC3F7',net),'ad':('#FFC53D',ad),'cloud':('#8FA8FF',cloud),'mobile':('#FF8FB8',mobile),'device':('#FF9A4D',device),'client':('#C9E64A',client),'ai':('#C792FF',ai),'red':('#FF5A52',red)}
def svg(k):
    c,f=C[k]; sil,inn=f(); inn=inn.replace('"C"',f'"{c}"')
    s=f'ROOT-{k.upper()}'; w=width('# '+s,26)+34; x=160-w/2
    strip=f'<rect x="{x:.1f}" y="246" width="{w:.1f}" height="46" rx="10"/>'
    a,nx=text('# ',x+17,278,26,c); b,_=text(s,nx,278,26,W)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img"><title>{s} badge</title><g fill="{W}" stroke="{W}" stroke-width="18" stroke-linejoin="round">{sil}{strip}</g><g fill="{c}">{sil}</g>{inn}<g fill="{D}">{strip}</g>{a}{b}</svg>'
if __name__=='__main__':
    for k in C: open(f'{OUT}/root-{k}.svg','w').write(svg(k))
    open('/home/claude/certs-build/sheet.html','w').write('<body style="margin:0"><div style="background:#0A0E0C;padding:20px;width:1160px">'+''.join(f'<img src="{OUT}/root-{k}.svg" width="230">' for k in C)+'</div><div style="background:#fff;padding:20px;width:1160px">'+''.join(f'<img src="{OUT}/root-{k}.svg" width="96" style="filter:drop-shadow(0 1px 3px #0006)">' for k in C)+'</div>')
