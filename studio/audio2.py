import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import sys,json,numpy as np,soundfile as sf,re,librosa

from cast import voice,level,whisper,trim,shift,parts,paced,split,bounds,R
from act import D as ACT
import scipy.signal as ss
SR=24000;FPS=30
T=lambda d:np.arange(int(d*SR))/SR
def lp(a,n):return np.convolve(a,np.ones(n)/n,'same')
from sfx import *
def hic(f,big):
  d=.34 if big else .17;x=T(d);p=x/d;fr=(330+(900 if big else 520)*p**1.6)*f;ph=2*np.pi*np.cumsum(fr)/SR
  return (np.sin(ph)+.5*np.sin(2*ph)+.25*np.sin(3*ph))*np.minimum(1,p*12)*(1-p)**.6*.42*.3
def up(a):return librosa.resample(np.asarray(a,dtype=np.float32),orig_sr=SR,target_sr=R).astype(float)
def air(side,seed):
  """a little outdoor space, so voices are not bone dry"""
  g=np.random.default_rng(seed);h=np.zeros(int(.32*R))
  for ms,a in zip([13,21,31,44,61] if side==0 else [16,24,35,49,67],[.16,.12,.09,.06,.04]):h[int(ms/1000*R)]+=a
  n=g.normal(size=len(h))*np.exp(-np.arange(len(h))/R*17)*.0042;n[:int(.03*R)]=0;h+=n
  return ss.sosfilt(ss.butter(1,5200,'lp',fs=R,output='sos'),h)
IR=[air(0,1),air(1,2)]
PAN=dict(N=0,B=.12,A=-.2,L=-.16,C=.1,T=.22,G=.16,H=.1)
def giggle():
  g=lambda x,n:voice('B',x,takes=n,check=False,sp=.84)
  return [level(g("Teehee! Hahahaha!",5)),level(g("Ha ha ha! Hee hee hee hee!",5),-21),level(g("Ha ha ha! Hee hee hee!",5),-22)]
def make(name,ep,cues=None):
  act=ACT.get(name,{});rng=np.random.default_rng(sum(map(ord,name)));t=.25;L=[];P=[];FX=[];clips={};G=None
  room=lambda g:g*1.5 if g>=1 else g*1.45+.2
  hz=np.load(HERE+'/hic_B.npz');hs=level(hz['hs'],-19);hb=level(hz['hb'],-18)
  for ln in ep['L']:
    i,who=ln[0],ln[1];a_=act.get(i,{})
    if who=='hic':
      n,d=ln[2],ln[3]*1.32;a=t+(.35 if n==3 else .5);ts=[a,a+1.05,a+2.15] if n==3 else [a]
      for j,q in enumerate(ts):
        b=j==n-1;tiny=ep.get('quiet') and i=='h4';g=.3 if tiny else 1
        FX.append((q,hic([1,1.12,1][j] if n==3 else (1.7 if tiny else 1.08),b and not tiny),g));P.append((q+.01,(hb if b and n==3 else hs)*g,'B'))
      clips[i]=hs;L.append(dict(id=i,who='B',s=t,e=t+d,hic=ts,text=''));t+=d;continue
    if who=='fx':
      if a_.get('say'):w_,x_,kw=a_['say'];P.append((t+a_.get('at',.05),level(voice(w_,x_,check=False,**kw),-20+a_.get('db',0)),w_))
      L.append(dict(id=i,who='',s=t,e=t+ln[3],text=''));t+=ln[3];continue
    if who=='H':
      ref=ln[2][1:] if ln[2][0]=='@' else None;src=clips[ref] if ref else level(voice('B',ln[2]))
      a=ss.sosfiltfilt(ss.butter(2,4200,'lp',fs=R,output='sos'),shift(src,R,.94,0,1.0));txt=next((x[2] for x in ep['L'] if x[0]==ref),ln[2]) if ref else ln[2]
      if not isinstance(txt,str):txt='Hic! Hic! Hic!'
      st=max(.42,len(a)/R*.62)
      for j,g in enumerate((.8,.4,.19)):P.append((t+j*st,a*g,'H'))
      d=len(a)/R;L.append(dict(id=i,who='H',s=t,e=t+d,text=txt,echo=st));t+=d+st*1.1+room(ln[3]);continue
    if a_.get('gig'):
      G=giggle();q=t
      for k,g in enumerate(G[:2]):P.append((q,g,'B'));q+=len(g)/R+.05
      L.append(dict(id=i,who='B',s=t,e=q,text=ln[2],seg=[[t+x,t+y,p] for x,y,p in split(0,q-t,bounds(ln[2])[0])]));t=q+room(ln[3]);continue
    if a_.get('parts'):
      a,pt=parts(who,a_['parts']);bp=bounds(ln[2])[0];seg=[[x,y,p] for (x,y),p in zip(pt,bp)] if len(pt)==len(bp) else split(0,len(a)/R,bp)
    else:a,seg=paced(who,a_.get('x',ln[2]),ln[2],wpm=a_.get('wpm'),k=a_.get('k',1.0),lively=a_.get('lv',1.0),sp=a_.get('sp',1.0),takes=a_.get('tk',6),med=a_.get('med'),verbose=True)
    if a_.get('wh'):a=whisper(a,a_['wh'])
    if a_.get('muf'):a=ss.sosfilt(ss.butter(3,a_['muf'],'lp',fs=R,output='sos'),a)
    if a_.get('lol'):
      g=giggle()[a_['lol']-1] if who=='B' else level(voice(who,"<laugh> Ha ha ha!",takes=4,check=False));a=level(a);a=np.concatenate([a,np.zeros(int(.05*R)),g*.8])
    for w_,o_ in a_.get('cho',[]):P.append((t+o_,level(voice(w_,ln[2],lively=1.2,takes=5),-22),w_))
    a=level(a,-20+a_.get('db',0));clips[i]=a;w1=who[0]
    if a_.get('under')=='gig' and G:P.append((t+.25,G[2]*.4,'B'));P.append((t+.25+len(G[2])/R+.25,G[0]*.33,'B'))
    L.append(dict(id=i,who=w1,s=t,e=t+len(a)/R,text=ln[2],seg=[[t+x,t+y,p] for x,y,p in seg]));P.append((t,a,w1));t+=len(a)/R+room(ln[3])
  dur=np.ceil(t*FPS)/FPS;N=int(dur*SR);NR=int(round(dur*R));D={l['id']:l for l in L}
  for q,x,w in P:
    f_,p_=ss.welch(x,R,nperseg=2048);hs_=10*np.log10(p_[f_>4000].sum()/(p_.sum()+1e-20))
    if hs_>-11:print(f'  HISSY {q:.1f}s {w} {hs_:.0f} dB {len(x)/R:.2f}s',flush=True)
  dry=np.zeros(NR+4*R);st=[np.zeros(NR+4*R),np.zeros(NR+4*R)]
  for q,a,w in P:
    i=int(q*R);dry[i:i+len(a)]+=a;p=PAN.get(w,0);wet=2.6 if w=='H' else 1
    for s in(0,1):
      g=np.sqrt((1+(p if s else -p))/2)*1.41421/1.0;y=a*g;st[s][i:i+len(a)]+=y;r=ss.fftconvolve(a,IR[s])*wet;st[s][i:i+len(r)]+=r
  hop=R//FPS;env=np.sqrt((dry[:NR//hop*hop].reshape(-1,hop)**2).mean(1));env=np.minimum(1,env/np.percentile(env[env>.012],85))
  def ref(r):
    a,_,b=r.partition('.')
    if b[:1]=='p':sg=D[a]['seg'];return sg[min(int(b[1:]),len(sg)-1)][0]
    return D[a][b] if b else D[a]['hic'][-1]
  fx=np.zeros(N)
  def add(b,t0,s,g):
    i=int(t0*SR)
    if 0<=i<len(b):s=s[:len(b)-i];b[i:i+len(s)]+=s*g
  for q,s,g in FX:add(fx,q,s,g)
  for r,o,kd,*a in ep['fx']:
    for q,s,g in fxs(kd,a,rng):add(fx,ref(r)+o+q,s,g)
  M=ep['mus'];m=np.zeros(N);b=60/(M['bpm']*.84);tr=M['tr'];mel=MEL[M['pat']];ch=CH[M['pat']%3];soft=M.get('soft');sad=[(ref(a)+x,ref(c)+y) for a,x,c,y in ep.get('sad',[])];inst=[mar,plk,bell][M['pat']%3];i=0
  while i*b<dur-.25:
    q=i*b;bar=i//4;c=ch[bar%4];p=i%4;sd=any(a<q<z for a,z in sad);hush=any(l.get('hic') and l['s']-.1<q<l['hic'][-1]+.1 for l in L)
    if sd:
      if p%2==0:add(m,q,bell(F([69,72,65,64][bar%4]+tr+(0 if p else 12)),1.6),.1);add(m,q,mar(F([57,53,50,52][bar%4]+tr),.9),.13)
    elif hush:add(m,q,mar(F(43+tr),.3),.1)
    elif soft:
      if p==0:add(m,q,mar(F(c[0]-12+tr),.9),.2)
      add(m,q,bell(F(mel[bar%4][p]+tr-(0 if (bar//4)%2 else 12)),1.1),.05);add(m,q+b/2,mar(F(c[1+p%2]+tr)),.06)
    else:
      if p in(0,2):add(m,q,mar(F(c[0 if p==0 else 2]-24+tr),.6),.33)
      for n in c[1:]:add(m,q+b/2,inst(F(n+tr),.35),.06)
      if (bar//2)%2 or q<4 or M['pat']%2:add(m,q,bell(F(mel[bar%4][p]+tr)),.06)
      if p%2:x=T(.05);add(m,q,rng.normal(size=len(x))*np.exp(-x*110),.022)
    i+=1
  sm=np.repeat(env,hop);sm=np.pad(sm,(0,max(0,NR-len(sm))))[:NR];sm=ss.sosfiltfilt(ss.butter(1,3.0,'lp',fs=R,output='sos'),np.minimum(1,sm*1.6))
  bed=up(fx)*.9;mu=up(m);bed=np.pad(bed,(0,max(0,NR-len(bed))))[:NR];mu=np.pad(mu,(0,max(0,NR-len(mu))))[:NR]
  k=np.clip(sm*1.7,0,1);duck=.82*(1-.68*k);fd=1-.42*k;vs=5.9;out=[]
  for s in(0,1):
    mm=np.roll(mu,int(.007*R)*s);y=st[s][:NR]*vs*.42+bed*fd+mm*duck;out.append(y)
  o=np.stack(out,1);e=int(.3*R);o[-e:]*=np.linspace(1,0,e)[:,None];o=np.tanh(o*.95)*.9
  sf.write(f'{name}.wav',o,R);json.dump(dict(L=L,env=[round(float(z),3) for z in env],dur=dur),open(f'{name}.tl.json','w'));print('==',name,round(dur,1),'s',flush=True)
if __name__=='__main__':
  E=json.load(open('lines.json'))
  for n in sys.argv[1:]:make(n,E[n])
