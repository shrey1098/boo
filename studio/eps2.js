const confetti=(T,t0,cx=930,w=1100)=>{if(T<t0)return;for(let i=0;i<70;i++){const u=T-t0,y=-420+((rnd(i)*1300+u*300*(.6+rnd(i+9)))%1400);if(u*300<y+420&&u<3&&(rnd(i)*1300+u*300*(.6+rnd(i+9)))<1400&&u<rnd(i))continue;at(cx-w/2+rnd(i+3)*w+S(T*2+i)*20,y,1,T*4+i,()=>rr(-12,-8,24,16,4,['#5cc2ff','#fff','#7fe3a3','#ff7d9c','#ffe04a'][i%5]))}};
// ---------- shh
EPS.shh=()=>{const z=t('z1.s'),TX=1120;
 return{shots:[[0,[930,gy(1.05),1.05],[930,gy(1.1),1.1]],['b1.s',-.1,[800,380,1.45],[800,380,1.55]],['l1.s',-.1,[700,690,1.7],[700,690,1.75]],['h1.0',-.35,[850,gy(1.15),1.15],[850,gy(1.15),1.15]],['l2.s',-.1,[700,640,1.55],[700,640,1.6]],['h2.0',-.35,[850,gy(1.12),1.12],[850,gy(1.12),1.12]],['h3.0',-.35,[840,400,1.3],[830,400,1.35]],['n5.s',-.1,[1010,680,1.35],[1050,690,1.45]],['h4.0',-.3,[880,480,1.2],[960,560,1.25]],['t1.s',-.1,[TX,680,1.6],[TX,650,2.0]],[z,0,[860,gy(1.02),1.02],[760,gy(.94),.94]],['t2.s',-.1,[750,gy(.94),.94],[745,gy(.95),.95]]],
 scene(T){world(T,0,{sky:['#7fa4f0','#ffd9c2'],nosun:0});tree(440,G+4,T,1.0,{open:0,mood:T<z?'sleep':'wow'});
  const f=T>z?sm((T-z-.05)/.8):0,arc=S(f*PI)*-260;const up=T>=z+.1;
  for(const[a,b,r]of[[TX-90,G+20,-.1],[TX+90,G+24,.1],[TX,G+4,0]])at(a,b,1.15,r,()=>pillow(a%5|0));
  const wake=T>z,ach=btw(T,'t1.s','z1.s'),k=ach?(T-t('t1.s'))/(z-t('t1.s')):0;at(TX,G-30,1.05+k*.06,-k*.1+(T>z&&T<z+.5?.14:0),()=>E(T,0,0,1,{sleep:wake||ach?0:1,mood:ach?(k>.55?'squeeze':'wow'):T<z+.7&&wake?'squeeze':'happy',open:wake&&T<z+.6?1:0}));
  if(T>z&&T<z+.9){const u=(T-z)/.9;for(let i=0;i<14;i++){c.globalAlpha=1-u;const y=G-260+(i-7)*34;st([TX-120-u*300-rnd(i)*120,y,TX-260-u*500,y+S(i)*30,TX-420-u*620,y+S(i)*50],'#fff',12);c.globalAlpha=1}}
  // friends, then blown into the tree
  const m0=[700,G+30],mt=[290,G-400],k0=[900,G+150],kt=[640,G-330],b0=[800,250],bt=[470,G-760];
  const P2=(a,b)=>[lerp(a[0],b[0],f),lerp(a[1],b[1],f)+arc];
  const[mx,my]=P2(m0,mt),[kx,ky]=P2(k0,kt),[bx,by]=P2(b0,bt),sp=(1-f)*f*4*PI;
  const hold=(id,x,y,draw,s)=>pop1(T,t(id,.2),[800,320],[x,y],draw,{s,d:.55,b:0,spin:4,h:60});
  at(mx,my,.95,sp,()=>M(T,0,0,1,{mood:f>0?'wow':btw(T,'h1','l2.s')?'wow':btw(T,'l2.s','h2.0')||btw(T,'n5.s','h4.0')?'laugh':'happy',arm:aft(T,'h1',.5)?1:0,lx:1,ly:T<t('h1')?-1:.2}));
  at(kx,ky,.95,sp*.7+f*.15,()=>K(T,0,0,1,{mood:f>0?'wow':btw(T,'h2','c1.s')?'wow':btw(T,'c1.s','h3.0')?'laugh':'happy'}));
  if(aft(T,'h1',.2))T<t('h1',.75)?hold('h1',700,G-300,P.drum,.95):at(mx,my-330,.95,sp,P.drum);
  if(aft(T,'h2',.2))T<t('h2',.75)?hold('h2',914,G-30,P.bell,.9):at(kx+14,ky-185,.9,sp+S(T*3)*.06,P.bell);
  B(T,bx,by,.84,{r:sp,mood:f>0?'wow':seq(T,'happy',[['b1.s','wow'],['l2.s','happy'],['h2','wow'],['c1.s','happy'],['n4.s','wow'],[['b2.s'],'laugh'],['n6.s','happy']]),lx:1,ly:.9,calm:1,arms:aft(T,'h3',.5)&&f<.1?.4:0});
  if(aft(T,'h3',.2))at(lerp(bx,bx,1),by+lerp(130,205,ease(T,t('h3',.2),.4)),.95*back((T-t('h3',.2))/.3),sp+(T<t('b2.s')?S(T*60)*.12:0),P.clock);
  if(aft(T,'h4',.1)&&T<z+.4){const u=cl((T-t('h4',.1))/(t('n6.e',.3)-t('h4',.1))),x=lerp(830,TX-6,sm(u))+S(u*13)*70*(1-u),y=lerp(330,G-140,u);at(x+(T>z?-(T-z)*1500:0),y-(T>z?(T-z)*700:0),1.1,S(u*13+1)*.5*(1-u*.6)+(ach?S(T*20)*.08:0),P.feather)}
 },words:[['z1.s',.02,1.7,'ACHOO!',540,900,260,'#ffe04a']]}};
// ---------- colour
EPS.colour=()=>{const C5={r:'#ff5555',y:'#ffd21f',b:'#3f8cff',g:'#4cc257',br:'#8a5a3c'},rev=[['b1.s',C5.r],['b2.s',C5.y],['b3.s',C5.b],['b4.s',C5.g],['b6.s',C5.br]];
 const gl=[['n1','b1',C5.r,.2],['n2','b2',C5.y,1.2],['n3','b3',C5.b,1.2],['n4','b4',C5.g,1.2]];
 return{shots:[[0,[930,gy(1.15),1.15],[930,480,1.3]],['b1.s',-.12,[930,400,1.45],[930,400,1.55]],['n2.s',-.1,[930,470,1.25],[930,450,1.35]],['b2.s',-.12,[930,400,1.5],[930,400,1.55]],['n3.s',-.1,[930,470,1.25],[930,450,1.35]],['b3.s',-.12,[930,400,1.5],[930,400,1.55]],['n4.s',-.1,[930,470,1.25],[930,450,1.35]],['b4.s',-.12,[930,400,1.5],[930,400,1.55]],['b5.s',-.05,[930,gy(1.1),1.1],[930,gy(1.15),1.15]],['b6.s',-.12,[930,400,1.4],[930,400,1.5]],['l1.s',-.1,[930,gy(1.1),1.1],[930,gy(1.12),1.12]],['h1.0',-.35,[930,gy(1.05),1.05],[930,gy(1.0),1.0]],['b8.s',-.1,[930,390,1.4],[930,390,1.45]],['l2.s',-.1,[650,680,1.6],[650,680,1.75]]],
 scene(T){world(T,0,{sky:['#ff9ec4','#fff0d2'],rb:ease(T,t('h1',.25),1.2)});
  const drunk=aft(T,'l3.s',-.15),mk=()=>M(T,0,0,1.1,{mood:drunk?'wow':aft(T,'n6.s')?'laugh':btw(T,'b6.s','h1')?'sad':'happy',lx:.7,ly:-.9});const mp=[650,G+34];drunk?at(...mp,1,0,()=>{tinted(mk,460,470,'#a24de0',.62)}):at(...mp,1,0,mk);
  if(aft(T,'l2.s',-.2))at(790,G-160,1.15*back((T-t('l2.s',-.2))/.3),-.12,()=>P.glass(drunk?'rgba(255,255,255,.2)':'#a24de0'));
  E(T,1290,G+16,.82,{mood:btw(T,'b6.s','h1')?'wow':aft(T,'n6.s')?'laugh':'happy'});
  const h=aft(T,'h1',.25);let from=null,to=null,k=1;for(const[a,col]of rev)if(T>=t(a,-.12)){from=to;to=col;k=ease(T,t(a,-.12),.25)}
  const tint=h||!to?null:from?mix(from,to,k):to,tk=h?0:from?1:k;
  if(h){const u=T-t('h1',.25);if(u<1.6)for(let i=0;i<46;i++){const a=-PI/2+(rnd(i)-.5)*2.6,v=500+rnd(i+4)*700;c.globalAlpha=1-cl(u/1.6);ci(930+C(a)*v*u,300+S(a)*v*u+500*u*u,16+rnd(i+8)*16,['#ff5555','#ffb25c','#ffd21f','#4cc257','#3f8cff','#b49bff'][i%6]);c.globalAlpha=1}}
  const near=gl.find(([a,b])=>btw(T,a+'.s',b+'.s',.1,-.12));const slurp=near&&aft(T,near[0]+'.e',near[3]);const all=btw(T,'b5.s','b6.s',.1,-.12),sl2=all&&aft(T,'n5.e',.2);
  B(T,930,300,.98,{tint,tk,fs:1.1,mood:slurp||sl2?'squeeze':seq(T,'happy',[['b1.s','laugh'],['n2.s','happy'],['b2.s','laugh'],['n3.s','happy'],['b3.s','laugh'],['n4.s','happy'],[['b4.s',.7],'squeeze'],['b5.s','happy'],['b6.s','sad'],[['h1',.2],'wow'],['n6.s','happy'],['b8.s','laugh'],['l2.s','happy'],['l3.s','wow']]),lx:aft(T,'l2.s')?-1:0,ly:aft(T,'l2.s')?1:0,arms:btw(T,'b8.s','b8.e')?1:0});
  if(near){const j=slurp?S(T*50)*3:0,u=slurp?cl((T-t(near[0]+'.e',near[3]))/.6):0;at(930+j,530,1.3*back((T-t(near[0]+'.s',.1))/.35)*(1-ease(T,t(near[1]+'.s',-.3),.15)),0,()=>{P.glass('rgba(255,255,255,.12)');c.save();c.beginPath();c.rect(-60,-50+120*u,120,130);c.clip();P.glass(near[2]);c.restore()})}
  if(all)gl.forEach(([,,col],i)=>at(930+(i-1.5)*118+(sl2?S(T*50+i)*3:0),545,1.15*back((T-t('b5.s',.1)-i*.1)/.3)*(1-ease(T,t('b6.s',-.35),.2)),0,()=>P.glass(col)));
 },words:[['n2.e',.1,1.5,'?',800,1150,260,'#ffd21f'],['n3.e',.1,1.5,'?',800,1150,260,'#5cc2ff'],['n4.e',.1,1.5,'?',800,1150,260,'#7fe3a3'],['b1.s',-.1,1.6,'RED!',540,1240,200,'#ff7070'],['b2.s',-.1,1.4,'YELLOW!',540,1240,190,'#ffd21f'],['b3.s',-.1,1.3,'BLUE!',540,1240,200,'#5cb0ff'],['b4.s',-.1,1.5,'GREEN!',540,1240,200,'#6fe07a'],['b6.s',-.1,1.6,'BROWN!',540,1240,200,'#d9a06a']]}};
// ---------- race
EPS.race=()=>{const g2=z=>gy(z,1225);const go=t('n1.e',-.1),slip=t('l2.s',.05),FIN=2500;
 const kk=t('n3.s',-.1),bb=t('b1.s',-.1),fall=t('l2.e',.1)-slip;const run=T=>T<kk?lerp(330,1180,cl((T-go)/(kk-go))):T<bb?1180:T<slip?lerp(900,1690,(T-bb)/(slip-bb)):lerp(1690,2010,ease(T,slip,fall));
 const kx=T=>{let x=lerp(330,560,cl((T-go)/(t('b1.s')-go)));x=lerp(x,1650,ease(T,t('l3.s'),.01));x=lerp(x,2270,cl((T-t('n5.s',-.3))/(t('n6.s',.2)-t('n5.s',-.3)))*(T>t('n5.s',-.3)?1:0));x=lerp(x,2760,cl((T-t('n7.s'))/(t('n7.e')-t('n7.s'))));return x};
 const line=(x,fin)=>{for(let i=0;i<9;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?NAVY:'#fff';c.fillRect(x+j*26,G+6+i*24,26,24)}if(fin){for(const q of[-1,1])rr(x+26+q*0-8+(q>0?120:-120),G-470,18,480,8,'#ff7d9c');rr(x-150,G-520,350,110,20,'#ffe04a');tx('FINISH',x+25,G-440,84,NAVY)}else{rr(x-130,G-420,310,92,18,'#7fe3a3');rr(x+16,G-340,18,350,8,'#5bb48a');tx('START',x+25,G-352,74,NAVY)}};
 const fol=(fn,cy,z,dx=0)=>T=>[fn(T)+dx,cy,z];
 return{shots:[[0,[420,g2(1.05),1.05],[430,g2(1.12),1.12]],['n2.s',-.2,fol(run,g2(1.1),1.1,-40)],['l1.s',-.1,fol(run,690,1.6)],['n3.s',-.1,[440,g2(1.15),1.15],[470,g2(1.25),1.25]],['c1.s',-.1,fol(kx,930,1.7,-40)],['b1.s',-.1,fol(run,g2(1.05),1.05,140)],['n4.s',-.1,[1690,840,1.45],[1690,850,1.6]],['l2.s',-.05,fol(run,g2(1.1),1.1)],['l3.s',-.1,[2010,740,1.7],[2010,740,1.75]],['n5.s',-.1,[2220,g2(1.0),1.0],[2300,g2(1.0),1.0]],['n6.s',-.1,[2230,930,1.5],[2230,930,1.6]],['c2.s',-.1,[2140,g2(1.15),1.15],[2140,g2(1.15),1.15]],['n7.s',-.1,T=>[kx(T)-60,g2(1.05),1.05]],['b2.s',-.1,[2620,g2(1.0),1.0],[2620,g2(1.04),1.04]],['t1.s',-.35,[390,g2(1.1),1.1],[400,g2(1.2),1.2]]],
 scene(T){world(T,0,{sky:['#46c0c8','#f3ffd6']});c.fillStyle='#e9b873';c.fillRect(-600,G+6,4200,216);for(let i=0;i<40;i++){c.fillStyle='rgba(255,255,255,.75)';c.fillRect(-500+i*105,G+110,56,8)}line(400,0);line(FIN,1);
  const x=run(T),fast=T>go&&T<slip,sl=T>=slip,hopk=t('c2.e',-.25),ride=T>hopk,K0=kx(T);
  if(aft(T,'h1',.15))pop1(T,t('h1',.15),[1560,300],[1700,G+40],()=>P.peel(),{s:1.0,d:.6,b:20,spin:0});
  if(fast)for(let i=0;i<5;i++){const u=(T*3+i/5)%1;c.globalAlpha=(1-u)*.8;ci(x-90-u*160,G+30-u*40,14+u*26,'#fff3d8');c.globalAlpha=1}
  if(!ride){if(sl){const u=cl((T-slip)/fall);at(x,G+20-S(u*PI)*230,1.05,u*PI*2*1,()=>{c.translate(0,0);M(T,0,0,1,{mood:u<1?'wow':aft(T,'c2.s')?'happy':'sad',arm:u<1?1:0,lx:1})});if(u>=1&&T<t('c2.s'))for(let i=0;i<4;i++)at(x+C(T*4+i*1.57)*100,G-310+S(T*4+i*1.57)*22,.9,T*3,()=>po2([[0,-26],[7,-7],[26,0],[7,7],[0,26],[-7,7],[-26,0],[-7,-7]],'#ffe04a'))}
   else at(x,G+20-(fast?Math.abs(S(T*16))*34:0),1.05,fast?.16+S(T*16)*.08:0,()=>M(T,0,0,1,{mood:aft(T,'l1.s',-.2)?'laugh':'happy',arm:fast?1:0,lx:1,ly:0}))}
  const mv2=(T>go&&T<t('b1.s'))||(T>t('n5.s',-.3)&&T<t('n6.s',.2))||(T>t('n7.s')&&T<t('b2.s'));K(mv2?T*2.4:T,K0,G+165,1.05,{mood:seq(T,'happy',[['n6.s','wow'],['c2.s','happy'],['n7.s','laugh']]),open:op(T,'C')});
  if(ride){const u=ease(T,hopk,.45);at(lerp(2010,K0-190,u),lerp(G+20,G+88,u)-S(u*PI)*170,.95,0,()=>M(T,0,0,1,{mood:'laugh',arm:aft(T,'n7.s')?1:0,lx:1}))}
  E(T,aft(T,'t1.s',-.6)?lerp(130,270,ease(T,t('t1.s',-.6),1)):30,G+20-(aft(T,'t1.s',-.6)?Math.abs(S(T*5))*8:0),.9,{mood:'happy'});
  const bx=aft(T,'c2.s')?mv(T,[2330,240],[['n7.s',[2790,230],t('n7.e')-t('n7.s')]]):aft(T,'l3.s')?[2330,230]:aft(T,'b1.s',-.2)?[lerp(x,1560,ease(T,t('h1',-.4),.4)),250]:[700,210];if(T<t('t1.s',-.35))B(T,bx[0],bx[1],.8,{mood:btw(T,'n4.s','n5.s')?'wow':aft(T,'n7.s')?'laugh':'happy',lx:-.5,ly:1,arms:btw(T,'b1.s','b1.e')||aft(T,'n7.s')?1:0});
  if(aft(T,'n7.e',-.3)&&T<t('t1.s',-.35))confetti(T,t('n7.e',-.3),2620);
 },words:[['n1.p2',0,1.2,'GO!',540,620,280,'#7fe3a3'],['l2.e',.1,1.2,'BONK!',540,700,210,'#ff7d9c']]}};
// ---------- birthday
EPS.bday=()=>{const sur=t('l2.s',-.1),bang=t('h1',.2);
 const ball2=(x,y,k,T,i)=>at(x,y+S(T*1.3+i)*12,1,S(T+i)*.08,()=>{st([0,70,8,150,-4,230],'#fff',4);ball(0,0,56,68,mix(k,'#ffffff',.35),k);po2([[-10,64],[10,64],[0,80]],k);el(-20,-24,10,18,'rgba(255,255,255,.6)',.4)});
 return{shots:[[0,[900,gy(1.05),1.05],[900,gy(1.12),1.12]],['b1.s',-.1,[780,480,1.25],[770,500,1.3]],['l1.s',-.1,[640,700,1.7],[620,700,1.7]],['b2.s',-.1,[820,480,1.2],[820,520,1.25]],['c1.s',-.1,[820,860,1.7],[830,860,1.75]],['b3.s',-.2,[900,370,1.4],[900,370,1.55]],['n2.s',-.1,[1230,680,1.4],[1260,700,1.75]],['b4.s',-.1,[900,370,1.45],[900,370,1.5]],[sur,0,[930,gy(.95),.95],[930,gy(1.0),1.0]],['n3.s',-.1,[930,600,1.3],[930,560,1.35]],['h1.0',-.35,[930,gy(1.1),1.1],[930,gy(1.1),1.1]],['n4.s',-.35,[930,gy(1.12),1.12],[930,gy(1.18),1.18]],['b5.s',-.1,[930,gy(1.05),1.05],[930,gy(1.0),1.0]]],
 scene(T){const sad=ease(T,t('b3.s',-.2),.6)*(1-ease(T,t('n2.s'),.5)),party=T>sur,boom=T>bang;world(T,sad,{sky:['#8a7cf0','#ffe3ea']});tree(360,G+4,T,.8,{open:0,mood:party?'laugh':'happy'});
  if(party){const u=back((T-sur)/.4);[[520,-60,'#ff7d9c'],[660,-200,'#5cc2ff'],[1180,-220,'#ffe04a'],[1330,-70,'#7fe3a3'],[930,-330,'#b79bff']].forEach(([x,y,k],i)=>ball2(x,lerp(900,y,cl(u)),k,T,i))}
  const l1=ease(T,t('l1.e',-.05),.95),c1=ease(T,t('c1.e',-.05),1.4);const bk=ease(T,sur,.3);
  if(!party)at(1420,G-10,1.45,0,()=>P.cake(1,T));
  E(T,1290,G+16-(aft(T,'b5.s')?jump(T,.6):0),.88,{mood:boom?(aft(T,'l3.s')?'laugh':'wow'):party?'laugh':btw(T,'t1.s','b4.s')?'wow':'happy',happy:party&&!boom||aft(T,'b5.s')?1:0});
  const mx=lerp(lerp(620,120,l1),570,bk);M(T,mx,G+30-(l1>0&&l1<1&&!party?Math.abs(S(T*16))*30:0)-(aft(T,'b5.s')?jump(T):0),1.0,{mood:boom?(aft(T,'l3.s')?'laugh':'wow'):party?'laugh':btw(T,'l1.s','l1.e')?'wow':'happy',arm:party&&!boom||aft(T,'b5.s')?1:0,lx:btw(T,'l1.s','l1.e')?-1:1});
  const kx=lerp(lerp(840,60,c1),800,bk);K(c1>0&&c1<1?T*2.4:T,party?860:kx,G+(party?165:62),party?.95:1.05,{mood:boom?(aft(T,'l3.s')?'laugh':'wow'):party?'laugh':btw(T,'c1.s','c1.e')?'wow':'happy'});
  if(party&&!boom)at(930,G-60,1.35*back((T-sur)/.35),0,()=>P.cake(1,T));
  B(T,...mv(T,[900,300],[[sur+.2,[930,250],.6]]),.9,{mood:boom?(aft(T,'b5.s')?'laugh':'wow'):seq(T,'happy',[['b3.s','sad'],[['b4.s',-.25],'wow'],[sur,'wow'],['c2.s','laugh'],['n3.s','happy']]),sad,lx:btw(T,'b1.s','b2.s')?-1:btw(T,'b4.s','l2.s')?1:0,ly:btw(T,'b1.s','b3.s')?1:party&&!boom?1:btw(T,'b4.s','l2.s')?.8:0,arms:aft(T,'c2.s')&&!boom||aft(T,'b5.s')||btw(T,'n1.s','n1.e')?.8:0});
  at(...(()=>{const p=mv(T,[900,300],[[sur+.2,[930,250],.6]]);return[p[0]+30,p[1]-175+S(T*1.9)*10]})(),aft(T,'c2.s',-.1)?.95*back((T-t('c2.s',-.1))/.3):0,.12,()=>P.hat());
  if(boom){const S2=[[560,G-200,1.15,0],[640,G-90,.7,2],[1230,G-330,1.3,1],[1370,G-150,.9,2],[880,G+20,.95,1],[830,170,.9,0],[1010,330,.8,2],[420,G-330,1,1],[1120,G+60,.7,0]];S2.forEach(([x,y,s,i],j)=>{const u=cl((T-bang)/(.25+j*.03));if(u<1)at(lerp(930,x,u),lerp(G-100,y,u)-S(u*PI)*90,.5*s,u*6,()=>P.splat(i));else at(x,y+Math.min(26,(T-bang-.3)*7),s,j,()=>P.splat(i))})}
  if(party&&!boom)confetti(T,sur,930);if(aft(T,'b5.s'))confetti(T,t('b5.s'),930);
 },words:[['h1',.25,1.5,'SPLAT!',540,820,240,'#ff9dbb']]}};
// ---------- echo
EPS.echo=()=>{const HX=1110,HY=G+20;
 return{shots:[[0,[900,gy(1.0),1.0],[900,gy(1.05),1.05]],['b1.s',-.1,[660,450,1.3],[660,450,1.35]],['e1.s',-.05,[1060,480,1.15],[1060,470,1.2]],['b2.s',-.05,[700,465,1.4],[700,465,1.45]],['e2.s',-.05,[1060,480,1.2],[1060,470,1.25]],['b3.s',-.05,[680,465,1.5],[680,465,1.6]],['e3.s',-.05,[1060,480,1.25],[1060,460,1.35]],['b4.s',-.05,[680,465,1.6],[680,465,1.7]],['e4.s',-.05,[1060,480,1.3],[1060,450,1.45]],['n2.s',-.1,[680,470,1.35],[690,470,1.35]],['t1.s',-.1,[720,gy(1.2),1.2],[730,gy(1.25),1.25]],['b5.s',-.05,[680,465,1.45],[680,465,1.5]],['e5.s',-.05,[1060,480,1.2],[1060,460,1.3]],['b6.s',-.05,[900,gy(1.05),1.05],[900,gy(1.05),1.05]],['n3.s',-.1,[1000,450,1.1],[1030,450,1.2]],['h1.0',-.35,[900,gy(1.05),1.05],[900,gy(1.05),1.05]]],
 scene(T){world(T,0,{sky:['#ff9d7a','#ffeeb8']});
  const nice=ease(T,t('e5.s'),.8),H=spk(T)?.who=='H'||TL.L.some(l=>l.who=='H'&&T>=l.s&&T<l.e+l.echo*1.6),e=op(T,'H'),sh=H?S(T*40)*3*e:0;
  at(HX+sh,HY,1+e*.015,0,()=>{const a=mix('#8f86d8','#8bd07a',nice),b=mix('#5a4fa8','#3f9a5b',nice);el(0,10,560,34,'rgba(40,40,60,.18)');c.beginPath();c.moveTo(-540,20);c.bezierCurveTo(-420,-120,-330,-520,-190,-780);c.bezierCurveTo(-120,-900,60,-930,140,-800);c.bezierCurveTo(300,-560,420,-150,560,20);c.closePath();c.fillStyle=lg(-880,20,a,b);c.fill();
   c.save();c.clip();el(-300,-200,120,420,'rgba(255,255,255,.08)',.35);c.beginPath();c.moveTo(-400,-960);c.lineTo(400,-960);c.lineTo(300,-690);c.quadraticCurveTo(200,-620,130,-690);c.quadraticCurveTo(60,-610,-10,-690);c.quadraticCurveTo(-90,-610,-150,-690);c.quadraticCurveTo(-220,-640,-300,-690);c.closePath();c.fillStyle='#fff';c.fill();c.restore();
   for(const[x,y,s]of[[-330,-40,1],[330,-60,1.1],[420,-10,.8]]){rr(x-7*s,y-40*s,14*s,56*s,6,'#7a5b46');ball(x,y-74*s,42*s,52*s,'#82d47c','#2f8a4c')}
   at(-10,-430,2.1,0,()=>face({d:58,r:24,T:H?1:T,ph:.4,mood:H?(btw(T,'e3.s','n2.s')?'angry':nice>.4?'laugh':'happy'):nice>.4?'happy':'sleep',open:H?.35+e*.65:0,mw:44,my:62,cd:1.8,ch:'#ff9fb2'}))});
  if(H)for(let i=0;i<3;i++){const u=(T*1.1+i/3)%1;c.globalAlpha=(1-u)*.8;c.beginPath();c.arc(HX-10,HY-300,330+u*380,PI*.86,PI*1.14);c.strokeStyle=nice>.4?'#fff6b0':'#fff';c.lineWidth=14;c.stroke();c.globalAlpha=1}
  if(nice>.2&&T<t('h1.0'))for(let i=0;i<9;i++){const u=(T*.35+i/9)%1;c.globalAlpha=S(u*PI)*nice;const x=700+rnd(i)*560,y=700-u*900;at(x,y,.8+rnd(i+2)*.5,S(T*2+i)*.2,()=>{c.beginPath();c.moveTo(0,26);c.bezierCurveTo(-50,-8,-26,-44,0,-18);c.bezierCurveTo(26,-44,50,-8,0,26);c.fillStyle=['#ff7d9c','#ffb3c7','#ff5f86'][i%3];c.fill()});c.globalAlpha=1}
  E(T,650,G+24,.82,{mood:H&&T<t('n2.s')?'wow':aft(T,'e5.s')?'laugh':'happy'});
  B(T,660,300,.86,{mood:seq(T,'happy',[['e1.s','wow'],['b3.s','angry'],['e3.s','wow'],['b4.s','angry'],['e4.s','wow'],['n2.s','angry'],['b5.s','happy'],['e5.s','laugh'],['h1','wow'],[['e8.s',1.2],'laugh']]),lx:1,ly:-.1,arms:btw(T,'b1.s','b1.e')||btw(T,'b6.s','b6.e')?1:0});
  {const a=t('h1',.15),u=(T-a)/.95;if(u>0&&u<1)at(lerp(760,HX-20,u),lerp(330,HY-300,u)-S(u*PI)*130,1.3*(1-.4*u),u*8,()=>sock(2))}
  for(let i=0;i<3;i++){const a=t('e8.s',.55+i*.4),u=cl((T-a)/.8);if(T<a)continue;const X=[655,560,760][i],Y=[95,190,200][i];at(lerp(HX-20,X,u),lerp(HY-300,Y,u)-S(u*PI)*160+(u>=1?S(T*1.9)*10:0),1.25,(1-u)*8+[.1,-.6,.6][i],()=>sock([2,0,3][i]))}
 },words:[['n3.e',.1,2.6,'I LIKE YOU!',540,1240,150,'#ffe04a']]}};

EPS.vpick=()=>({shots:[[0,[930,gy(1.05),1.05],[930,gy(1.1),1.1]]],scene(T){world(T,0,{});E(T,1290,G+16,.85,{mood:'happy'});B(T,930,360,1.0,{mood:'happy',lx:0,ly:.1})},
 over(T){['1','2','3','4'].forEach((n,i)=>{if(btw(T,'n'+n+'.s','b'+n+'.e',-.5,.5)){const z=back((T-t('n'+n+'.s',-.5))/.25);at(540,330,z,0,()=>tx(n,0,90,330,['#ffe04a','#7fe3a3','#5cc2ff','#ffb3c7'][i],'center',NAVY,54))}})}});
