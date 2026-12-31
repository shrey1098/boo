import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import sys,re,os,json,hashlib;
from eng import *
from t2 import shift
from hear import asr
import parselmouth,scipy.signal as ss
TT=None
def tts():
  global TT
  if TT is None:TT=supertonic()
  return TT
R=44100
# voice, (formant shift, median pitch Hz or 0 = leave, pitch range), speed, high-pass
CAST=dict(   # voice, (mouth size, median pitch Hz or 0 = natural, pitch range), engine speed, low cut
 N =(4,(1.0,0,1.35),1.0,80),
 B =(1,(1.07,0,1.05),1.0,110), A =(4,(1.14,325,1.35),1.0,120), L=(5,(1.12,222,1.0),1.0,95), C=(3,(1.02,0,.9),1.0,100),
 T =(8,(.94,0,1.4),1.0,55), G=(6,(.88,0,1.1),1.0,45))
BMED=1.03
# words a minute, pauses included. Young children follow about 125 comfortably.
WPM=dict(N=122,B=128,A=118,L=130,C=126,T=108,G=108,H=120)
NAMES=[('Laddoo','Luddoo'),('Tuktuk','Took-took'),('Kanku','Kun-koo'),('Gudgud','Good-good')]
FUZZ=[(r"\b(boon ?d(i|ie|ee|y|e)|bundi|bundy|bondi|boundy|boondy|bringing|bring tea|moondi)\b",'boondi'),(r"\b(lud+u|lad+u|lad+o|ladoo|lud+oo|luddo|la do|let do|lou do)\b",'laddoo'),(r"\b(tuck ?tuck|took ?took|tuktuk|tuk tuk|talk talk)\b",'tuktuk'),(r"\b(kun ?koo|kunku|kung ku|kanku|cun ku|conku|kunkoo|kun ku|cuncu)\b",'kanku'),(r"\b(good ?good|gudgud|good god)\b",'gudgud'),(r"\b(amb(y|ie|i)|mb|ombi|umbi)\b",'ambi')]
def nrm(t):
  t=re.sub(r"<[^>]+>",' ',t.lower());t=t.replace('100','one hundred').replace('1.4','one point four');t=t.replace('-',' ');t=re.sub(r"[^a-z' ]",' ',t);t=re.sub(r'\s+',' ',t).strip()
  for p,q in FUZZ:t=re.sub(p,q,t)
  return t.split()
def wer(h,ref):
  h,ref=nrm(h),nrm(ref);d=np.zeros((len(ref)+1,len(h)+1));d[:,0]=range(len(ref)+1);d[0]=range(len(h)+1)
  for i in range(1,len(ref)+1):
    for j in range(1,len(h)+1):d[i,j]=min(d[i-1,j]+1,d[i,j-1]+1,d[i-1,j-1]+(ref[i-1]!=h[j-1]))
  return d[-1,-1]/max(1,len(ref))
def pitch(a):
  f=parselmouth.Sound(a,sampling_frequency=R).to_pitch_ac(time_step=.01,pitch_floor=60,pitch_ceiling=750).selected_array['frequency'];f=f[f>0]
  if len(f)<5:return 0,0
  s=12*np.log2(f/np.median(f));s=s[abs(s)<14];return float(np.median(f)),float(s.std())
def trim(a,db=-42,pre=.03,post=.09):
  e=np.sqrt(np.convolve(a**2,np.ones(441)/441,'same'));t=e.max()*10**(db/20);n=np.where(e>t)[0];i=max(0,n[0]-int(pre*R));j=min(len(a),n[-1]+int(post*R));a=a[i:j].copy()
  k=int(.006*R);a[:k]*=np.linspace(0,1,k);k=int(.04*R);a[-k:]*=np.linspace(1,0,k);return a
def voice(who,text,lively=1.0,takes=6,sp=1.0,check=True,keep=1,med=None,verbose=False):
  """several takes of one line; keep the clearest, liveliest one"""
  sid,(fm,md,rg),spd,hp=CAST[who];x=text
  for p,q in NAMES:x=x.replace(p,q)
  key=hashlib.md5(json.dumps([who,x,lively,takes,sp,keep,CAST[who],med,BMED]).encode()).hexdigest()[:16];fn=f'{HERE}/cache/{key}.npz';os.makedirs(os.path.dirname(fn),exist_ok=True)
  if os.path.exists(fn):
    z=np.load(fn,allow_pickle=True);return [z[f'a{i}'] for i in range(keep)] if keep>1 else z['a0']
  L=[]
  for k in range(takes):
    w,r=st_say(tts(),x,sid,spd*sp,16);w=trim(w);m,s=pitch(w)
    if m==0:continue
    target=med or md or (m*BMED if who=='B' else m)
    try:y=shift(w,R,fm,target,rg*lively) if (fm,rg*lively)!=(1.0,1.0) or target!=m else w
    except Exception:continue
    y=trim(y);hd=asr(y,R) if check else '';err=wer(hd,text) if check else 0;L.append((err,s,len(y)/R,y,hd))
    if check and takes<=6 and sum(l[0]==0 for l in L)>=3:break
  ds=np.median([l[2] for l in L]);best=[]
  for err,s,d,y,hd in L:best.append((err*6+abs(d-ds)/ds*2-min(s*rg*lively,7)*.12,err,s,d,y,hd))
  best.sort(key=lambda b:b[0])
  if verbose:print(f"{who} [{text[:46]}] miss={best[0][1]:.2f} pitch={best[0][2]:.1f} {best[0][3]:.2f}s  takes ok {sum(b[1]==0 for b in best)}/{len(best)}"+(f'   HEARD: {best[0][5]}' if best[0][1]>0 else ''),flush=True)
  sos=ss.butter(2,hp,'hp',fs=R,output='sos');out=[ss.sosfiltfilt(sos,b[4]) for b in best[:keep]]
  np.savez(fn,**{f'a{i}':a for i,a in enumerate(out)});return out if keep>1 else out[0]
def level(a,db=-20):
  e=a**2;w=int(.05*R);m=np.convolve(e,np.ones(w)/w,'same');g=m>m.max()*.03;return a*10**(db/20)/np.sqrt(e[g].mean())
def whisper(a,mix=.7):
  """turn a spoken line into a stage whisper: same mouth shapes, breath instead of buzz"""
  import pyworld as pw
  x=a.astype(np.float64);f,t=pw.harvest(x,R,f0_floor=70,f0_ceil=700);sp=pw.cheaptrick(x,f,t,R);ap=np.ones_like(sp);y=pw.synthesize(np.zeros_like(f),sp,ap,R)[:len(x)];y=np.pad(y,(0,len(x)-len(y)));y=ss.sosfiltfilt(ss.butter(2,350,'hp',fs=R,output='sos'),y)
  y*=np.sqrt((x**2).mean()/((y**2).mean()+1e-12));return y*mix+x*(1-mix)

def shh(d=.6,seed=3):
  g=np.random.default_rng(seed);n=g.normal(size=int(d*R));y=ss.sosfiltfilt(ss.butter(2,[2100,6800],'bp',fs=R,output='sos'),n)+.35*ss.sosfiltfilt(ss.butter(2,[1200,2600],'bp',fs=R,output='sos'),n)
  t=np.arange(len(y))/len(y);return y*np.minimum(1,t*9)*(1-t)**.55*(1+.12*np.sin(2*np.pi*5*t*d))
def parts(who,ps):
  out=[];T=[];q=0
  for p in ps:
    if 'shh' in p:a=level(shh(p['shh']),-23)
    else:
      a=voice(who,p['x'],lively=p.get('lv',1.0),sp=p.get('sp',1.0),takes=p.get('tk',5),check=p.get('ck',True),verbose=True)
      if p.get('up'):
        m,_=pitch(a);a=shift(a,R,1.0,m*p['up'],1.0) if m else a
      if p.get('wh'):a=whisper(a,p['wh'])
      a=level(a,-20+p.get('db',0))
    out+=[a,np.zeros(int(p.get('gap',.12)*R))];T.append([q,q+len(a)/R]);q+=len(a)/R+int(p.get('gap',.12)*R)/R
  return np.concatenate(out[:-1]),T

SENT=dict(s=.44,c=.26,e=.62)
def bounds(text):
  """phrases of a line, with the kind of pause that follows each"""
  t=re.sub(r'<[^>]+>',' ',text).strip();ph=[p for p in re.split(r'(?<=[,.!?]) +',t) if p];k=[('e' if p.endswith('...') else 'c' if p.endswith(',') else 's') for p in ph];return ph,k
def gaps(a,lo=.07,db=-33):
  w=int(.012*R);e=np.sqrt(np.convolve(a**2,np.ones(w)/w,'same'));q=e<np.percentile(e,97)*10**(db/20);out=[];i=0;n=len(a)
  while i<n:
    if q[i]:
      j=i
      while j<n and q[j]:j+=1
      if i>int(.08*R) and j<n-int(.08*R) and (j-i)/R>=lo:out.append((i,j))
      i=j
    else:i+=1
  return out
def breathe(a,text,k=1.0):
  """give each phrase room: find the pauses the voice already makes and lengthen them. Returns audio + phrase times"""
  ph,kd=bounds(text);n=len(ph);
  if n<2:return a,[[0,len(a)/R,ph[0] if ph else text]]
  L=np.cumsum([len(p) for p in ph]);frac=L[:-1]/L[-1];g=gaps(a);used={};lo=0
  for b in range(n-1): # nearest long pause to where the phrase should end
    best=None
    for gi,(i,j) in enumerate(g):
      if gi<lo:continue
      m=(i+j)/2/len(a);sc=abs(m-frac[b])-min((j-i)/R,.35)*.55
      if abs(m-frac[b])<.2 and (best is None or sc<best[0]):best=(sc,gi)
    if best:used[b]=best[1];lo=best[1]+1
  out=[];seg=[];pos=0;t=0;start=0;pend=[]
  for b in range(n):
    pend.append(ph[b])
    if b in used:
      i,j=g[used[b]];cut=(i+j)//2;have=(j-i)/R;want=SENT[kd[b]]*k;p=a[pos:cut].copy();f=int(.006*R);p[-f:]*=np.linspace(1,0,f)
      if pos:p[:f]*=np.linspace(0,1,f)
      out.append(p);t+=len(p)/R;e=t-(cut-i)/R;seg+=split(start,e,pend);pend=[]
      add=max(0,want-have);out.append(np.zeros(int(add*R)));t+=add;start=t+(j-cut)/R;pos=cut
  p=a[pos:].copy();f=int(.006*R)
  if pos:p[:f]*=np.linspace(0,1,f)
  out.append(p);t+=len(p)/R;seg+=split(start,t,pend);return np.concatenate(out),seg
def split(s,e,ps):
  n=sum(len(p) for p in ps);o=[];q=s
  for p in ps:d=(e-s)*len(p)/n;o.append([q,q+d,p]);q+=d
  return o

from syl import count as syll
def words(x):return max(1,len(re.findall(r"[A-Za-z']+",re.sub(r'<[^>]+>',' ',x))))
def paced(who,spoken,shown,wpm=None,k=1.0,**kw):
  """speak a line at a child-friendly pace: slower delivery, then real pauses between phrases"""
  wpm=wpm or WPM[who];base=kw.pop('sp',1.0);probe=voice(who,spoken,takes=2,check=False,sp=1.0,lively=kw.get('lively',1.0));b,_=breathe(probe,spoken,k);w=words(spoken);pause=len(b)/R-len(probe)/R
  need=60*w/wpm-pause;sp=np.clip(len(probe)/R/max(need,.05),.70,.92 if w>3 else .86)*(1 if base>=1 else max(base,.92));sp=max(sp,.68)
  # long words in short lines: also keep syllables a second down (3.4, big slow friends 3.1)
  inner=sum((j-i)/R for i,j in gaps(probe) if (j-i)/R>=.12);tgt=3.1 if who in 'TG' else 3.4;sp=float(np.round(min(sp,max(.60,(len(probe)/R-inner)*tgt/max(1,syll(spoken)))),2))
  a=voice(who,spoken,sp=sp,**kw);y,seg=breathe(a,spoken,k);ph,_=bounds(shown)
  if len(ph)==len(seg):seg=[[s,e,p] for (s,e,_),p in zip(seg,ph)]
  else:seg=split(0,len(y)/R,ph)
  if kw.get('verbose'):print(f'     pace {sp:.2f} -> {w/(len(y)/R)*60:.0f} words/min, {len(y)/R:.1f}s, {len(seg)} phrases',flush=True)
  return y,seg
