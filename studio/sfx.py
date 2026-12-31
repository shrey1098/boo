# music notes and sound effects
import numpy as np
SR=24000
T=lambda d:np.arange(int(d*SR))/SR
def lp(a,n):return np.convolve(a,np.ones(n)/n,'same')
def bell(f,d=.9):x=T(d);return (np.sin(2*np.pi*f*x)+.35*np.sin(2*np.pi*f*3.93*x)*np.exp(-x*14)+.2*np.sin(4*np.pi*f*x))*np.exp(-x*5.5)*np.minimum(1,x*400)
def mar(f,d=.45):x=T(d);return (np.sin(2*np.pi*f*x)+.25*np.sin(8*np.pi*f*x)*np.exp(-x*30))*np.exp(-x*9)*np.minimum(1,x*500)
def plk(f,d=.4):x=T(d);return sum(np.sin(2*np.pi*f*h*x)/h**1.4 for h in range(1,6))*np.exp(-x*8)*np.minimum(1,x*600)
def pop(f):x=T(.09);return np.sin(2*np.pi*np.cumsum(f*(1+2.2*x/.09))/SR)*np.exp(-x*35)
def sw(f0,f1,d):x=T(d);return np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*x/d)/SR)
F=lambda n:440*2**((n-69)/12)
def fxs(kind,a,rng):
  N=lambda d:rng.normal(size=int(d*SR));o=[];p=lambda t,s,g:o.append((t,s,g))
  if kind=='pop':p(0,pop(a[0]),.3)
  elif kind=='pops':
    for i in range(a[0]):p(.95+i*1.25/a[0]+rng.random()*.05,pop(a[1]*(1+rng.random()*.5)),.2)
    p(0,sw(1200,300,.7)*np.sin(np.pi*T(.7)/.7)**.7,.07)
  elif kind=='drip':x=T(.16);p(0,np.sin(2*np.pi*np.cumsum(760*(1+.9*np.exp(-((x-.05)/.03)**2)))/SR)*np.exp(-x*22),.4)
  elif kind=='rain':
    d=a[0];x=T(d);p(0,lp(N(d),5)[:len(x)]*np.minimum(1,x/1.5)*np.minimum(1,(d-x)/1.5),.1)
    t=0
    while t<d-1:y=T(.12);p(t,np.sin(2*np.pi*(600+rng.random()*700)*y)*np.exp(-y*26),.05);t+=.07+rng.random()*.15
  elif kind=='sparkle':
    for i,f in enumerate([1047,1319,1568,2093]):p(i*.07,bell(f,.7),.1)
  elif kind=='tada':
    for i,f in enumerate([523,659,784]):p(0,plk(f,.2),.16);p(.18,plk(f*1.335 if i else 523,.9),.18)
    p(.18,bell(1568),.1)
  elif kind=='ding':p(0,bell(1319,1.1),.22)
  elif kind=='uhoh':p(0,mar(392),.3);p(.2,mar(294),.3)
  elif kind=='slide':x=T(.5);p(0,sw(900,300,.5)*np.sin(np.pi*x/.5)**.5,.14)
  elif kind=='crash':
    x=T(.7);p(0,lp(N(.7),7)[:len(x)]*np.exp(-x*7),.55);p(0,sw(150,50,.4)*np.exp(-T(.4)*8),.6)
    for i in range(6):p(.1+i*.07,mar(200+rng.random()*300,.2),.14)
  elif kind=='munch':
    for i in range(a[0]):x=T(.13);p(i*(a[1] if len(a)>1 else .36),lp(N(.13),4)[:len(x)]*np.exp(-x*24)*(1+np.sign(np.sin(2*np.pi*45*x))),.2)
  elif kind=='splat':x=T(.3);p(0,lp(N(.3),14)[:len(x)]*np.exp(-x*16),.9);p(0,sw(300,90,.2)*np.exp(-T(.2)*14),.4)
  elif kind=='boom':x=T(1.5);p(0,lp(N(1.5),70)[:len(x)]*np.exp(-x*2.6)*np.minimum(1,x*60),2.4);p(0,sw(85,38,1.0)*np.exp(-T(1.0)*4),.5)
  elif kind=='rumble':x=T(1.2);p(0,np.sin(2*np.pi*(62+14*np.sin(2*np.pi*3.2*x))*x)*(1+.8*np.sin(2*np.pi*13*x))*np.sin(np.pi*x/1.2)**.8,.36);p(.1,np.sin(2*np.pi*np.cumsum(170+70*np.sin(2*np.pi*4*x))/SR)*np.sin(np.pi*x/1.2)**2,.14)
  elif kind=='low':x=T(.9);p(0,(np.sin(2*np.pi*98*x)+np.sin(2*np.pi*104*x))*np.sin(np.pi*x/.9)**2,.12)
  elif kind=='slurp':x=T(.55);p(0,np.diff(N(.55),prepend=0)[:len(x)]*0+np.sin(2*np.pi*np.cumsum(260+900*(x/.55)**2+60*np.sin(2*np.pi*28*x))/SR)*(1+np.sin(2*np.pi*28*x))*np.sin(np.pi*x/.55)**.6,.11);p(0,lp(N(.55),3)[:len(x)]*(1+np.sin(2*np.pi*28*x))*np.sin(np.pi*x/.55),.07)
  elif kind=='whoosh':x=T(.55);p(0,lp(N(.55),8)[:len(x)]*np.sin(np.pi*x/.55)**2,.4)
  elif kind=='taps':
    for i in range(a[0]):p(i*(a[1] if len(a)>1 else .15),mar(900 if i%2 else 760,.06),.12)
  elif kind=='snore':x=T(1.1);p(0,np.sin(2*np.pi*(92+24*np.sin(np.pi*x))*x)*np.sin(np.pi*x/1.1)**2*(1+.5*np.sin(2*np.pi*24*x)),.13)
  elif kind=='drum1':p(0,sw(180,90,.25)*np.exp(-T(.25)*12),.4)
  elif kind=='ringshort':
    for i in range(6):p(i*.05,bell(2100,.12),.09)
  elif kind=='achoo':
    x=T(.7);p(0,lp(N(.7),3)[:len(x)]*np.exp(-x*5)*np.minimum(1,x*80),.5);p(0,sw(520,140,.45)*np.exp(-T(.45)*5)*(1+.5*np.sin(2*np.pi*30*T(.45))),.45);p(.05,lp(N(1.0),12)*np.sin(np.pi*T(1.0))**2,.6)
  elif kind=='crickets':
    t=0
    while t<a[0]:
      for j in range(3):y=T(.035);p(t+j*.055,np.sin(2*np.pi*4300*y)*np.sin(np.pi*y/.035),.018)
      t+=.62
  return o
MEL=[[[76,79,84,79],[72,76,81,76],[77,81,84,81],[79,83,86,83]],[[84,83,81,79],[76,79,81,84],[81,79,77,76],[74,76,79,83]],[[79,76,72,76],[76,72,69,72],[77,76,72,69],[74,71,67,71]],[[72,79,76,79],[69,76,72,76],[65,72,69,72],[67,74,71,74]],[[72,72,79,76],[81,79,76,72],[77,77,84,81],[83,79,74,79]],[[84,79,76,72],[81,76,72,69],[77,72,69,65],[79,74,71,67]],[[72,74,76,79],[81,79,76,74],[77,79,81,84],[86,83,79,74]],[[79,79,84,84],[81,81,76,76],[84,81,77,81],[83,86,83,79]]]
CH=[[[60,64,67],[57,60,64],[65,69,72],[67,71,74]],[[60,64,67],[65,69,72],[67,71,74],[60,64,67]],[[60,64,67],[64,67,71],[65,69,72],[67,71,74]]]
