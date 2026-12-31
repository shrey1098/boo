import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import sys,json,numpy as np,soundfile as sf

from hear import asr
from cast import wer,R
for n in sys.argv[1:]:
  o,r=sf.read(n+'.wav');m=o.mean(1);T=json.load(open(n+'.tl.json'));sp=np.zeros(len(m),bool)
  for l in T['L']:
    if l['text']:sp[int(l['s']*r):int(l['e']*r)]=1
  db=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1)
  print('==',n,'speech',db(m[sp]),'dB  gaps',db(m[~sp]),'dB  peak',round(abs(o).max(),2))
  bad=0
  for l in T['L']:
    if not l['text']:continue
    best=None
    for x,y,pd in((.05,.12,0),(.02,.05,.4),(.3,.3,.2)):   # the transcriber sometimes loops on short clips, so try three cuts
      c=np.concatenate([np.zeros(int(pd*r)),m[max(0,int((l['s']-x)*r)):int((l['e']+y)*r)],np.zeros(int(pd*r))]);h=asr(c,r);w=wer(h,l['text'])
      if best is None or w<best[0]:best=(w,h)
      if w<=.25:break
    w,h=best
    if w>.25:bad+=1;print('  ?',l['id'],l['who'],'said:',l['text'],'| heard:',h)
  print('  lines unclear in the full mix:',bad,'of',sum(1 for l in T['L'] if l['text']))
