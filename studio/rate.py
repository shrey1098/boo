import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import json,re,sys
for n in sys.argv[1:]:
  d=json.load(open(n+'.tl.json'));L=[l for l in d['L'] if l['text'] and l['who']!='H'];w=lambda l:len(re.findall(r"[A-Za-z']+",l['text']))
  W=sum(map(w,L));S=sum(l['e']-l['s'] for l in L);NL=[l for l in L if l['who']=='N'];g=sorted(b['s']-a['e'] for a,b in zip(d['L'],d['L'][1:]) if a['text'] and b['text'])
  f=max((w(l)/(l['e']-l['s'])*60,l['text']) for l in L if w(l)>3)
  print(f"{n:8} {d['dur']:.0f}s  talking {W/S*60:.0f} wpm  narrator {sum(map(w,NL))/sum(l['e']-l['s'] for l in NL)*60:.0f}  whole video {W/d['dur']*60:.0f}  usual gap {g[len(g)//2]:.2f}s  fastest {f[0]:.0f}: {f[1]}")
