"""Badges and certificate texts for the open modules of every track except Foundations.   SITE=<public site> python3 site-src/badges/open.py
Writes assets/badges/<track>/NN.svg again (one dot for every lab) and the entries "web-01" in assets/badges/modules.json. An entry never goes away: certificates of it may exist."""
import json,os,re,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from subbadges import MAP,I,badge,looks
SITE=os.environ.get('SITE') or sys.exit('SITE=<public site>, please'); J=json.load(open(SITE+'/assets/modules.json')); f=SITE+'/assets/badges/modules.json'; B=json.load(open(f)); n=[]
for k in MAP:
    t=J['shellschool-'+k]
    for i,(short,ico,c,m) in enumerate(looks(k,t['modules']),1):
        if not (m.get('url') and m.get('p')): continue
        d=m.get('d') or ''; q=re.search(r'\((.*)\)$',d); no=f'{k}-{i:02d}'; n.append(no)
        B[no]=dict(name=m['n'],short=short,color=c,skills=(q[1] if q else d if d and d!=m['n'] else t['description']).rstrip('.')+'.',labs=m['labs'],tasks=sum(x[1] for x in m['p']),id=m['url'].split('/m/')[1],track=t['name'])
        open(f'{SITE}/assets/badges/{k}/{i:02d}.svg','w').write(badge(short,c,I[ico],m['labs']))
if n: json.dump(B,open(f,'w'),indent=0)
print('badges:',' '.join(n) or 'no open module in another track')
