// ---------- rain
EPS.rain=()=>{const wet='n5c.s',done=t('b8.s');
 const st0=(T)=>({up:cl((T-t('b6.e',.2))/1.2)});
 return{shots:[[0,[960,gy(1.0),1.0],[960,gy(1.05),1.05]],['a1.s',-.1,[620,700,1.7],[620,700,1.8]],['b1.s',-.1,[1050,420,1.35],[1050,420,1.4]],['h1.0',-.35,[940,gy(1.05),1.05],[940,gy(1.0),1.0]],['b2.s',-.1,[1050,400,1.4],[1050,390,1.5]],['h2.0',-.35,[940,gy(1.05),1.05],[940,gy(1.0),1.0]],['b4.s',-.1,[1050,400,1.45],[1050,390,1.55]],['h3.0',-.35,[940,gy(1.05),1.05],[940,gy(1.0),1.0]],['b5.s',-.1,[1050,400,1.45],[1050,400,1.55]],['b6.s',-.2,[1050,440,1.5],[1050,440,1.6]],['n3.p1',-.1,[1240,640,1.35],[1290,660,1.6]],['b7.s',-.15,[1050,390,1.45],[1050,390,1.6]],['n5.s',-.1,[930,gy(1.0),1.0],[900,gy(1.0),1.0]],['b8.s',-.1,[1050,400,1.4],[1050,400,1.45]],['a2.s',-.3,[700,540,1.05],[760,520,1.0]],['h4.0',-.3,[900,520,.98],[900,520,.98]]],
 scene(T){const lush=ease(T,t(wet,.2),4),rk=ease(T,t(wet,0),.8)*(1-ease(T,t('n6.s'),1)),sad=ease(T,t('b6.s',-.2),.6)*(1-ease(T,t('n3.s',1),.6));world(T,sad,{lush,rk,rb:ease(T,t('a2.s'),1.6)});
  const g=sm((T-t('b8.s',.6))/2),dry=1-lush;if(g<.62)ambi(600,G+4,T,{dry,grow:g/.62,open:op(T,'A'),mood:T<t(wet)?(btw(T,'a1.s','h1.0',.8)?'happy':'sad'):'laugh'});tree(520,G+8,T,back((g-.55)/.45)*(g>.55?.82:0),{open:op(T,'A'),mood:aft(T,'h4',.8)?'wow':'laugh'});
  const p=[1080,290],w=[2,3,4].map(k=>cl((T-t('n3.p'+k,.1))/.45)),land=aft(T,'h3',1.1);
  many(T,t('h3',.2),7,1.0,p,i=>[1230+(i%4)*85,G+30-Math.floor(i/4)*34],i=>pillow(i),{s:.85});
  E(T,1335,G+10-(land?45:0)-(aft(T,'b8.s')?jump(T):0),.82,{wear:w,mood:seq(T,'happy',[[['h1',0],'wow'],[['h2',-.6],'happy'],[['h3'],'wow'],[['b6.s'],'happy'],[['b7.s'],'laugh']]),happy:aft(T,'b8.s')?1:0});
  many(T,t('h1',.2),9,1.0,p,i=>[760+i*72,G+45+rnd(i)*60],i=>banana(),{s:1,gone:i=>i==4?t('n3.p3',-.1):1e9});
  many(T,t('h2',.2),12,1.1,p,i=>[720+i*62,G+50+rnd(i+5)*70],i=>sock(i),{s:.95});
  if(aft(T,'n6.s'))0;
  if(rk>0)rain(T,rk);for(const[z,X]of[['n5.s',1010],['n5b.s',1140]]){const u=T-t(z);if(u>0&&u<.8)dropl(X,470+720*u*u,26)}
  const gig=btw(T,'b7.s','b8.s');B(T,...mv(T,[1080,330],[[['a2.s',-.3],[1080,250],1]]),.88,{mood:seq(T,'sad',[[['b1.s',-.2],'happy'],[['b2.s'],'wow'],[['b3.s'],'happy'],[['b4.s'],'wow'],[['n2.s'],'happy'],[['b5.s'],'wow'],[['b6.s',-.1],'sad'],[['n3.s',1],'wow'],[['b8.s'],'laugh']]),giggle:gig||btw(T,'n6.s','h4.0',.6,-.5),sad,rain:ease(T,t('n4.s'),2)*(1-ease(T,t('n6.s'),1)),arms:btw(T,'b1.s','b1.e')||btw(T,'b8.s','n6.s')?1:0,lx:btw(T,'a1.s','h1.0')?-1:btw(T,'n3.s','b7.s',1)?1:0,ly:seq(T,.4,[[['b8.s'],0]])});
  if(gig)for(let i=0;i<7;i++){const k=(T*.8+i/7)%1;c.globalAlpha=S(k*PI);tx('ha!',1060+C(i*2.4)*(230+k*90),330+S(i*2.4)*(130+k*80),54,['#ffd23f','#ff7d9c','#7fe3a3'][i%3],'center',NAVY,12);c.globalAlpha=1}
  pop1(T,t('h4',.2),[1050,250],[540,G-560],()=>sock(0),{s:1.6,h:120});
 },words:[['n2.s',.3,2.3,'?',860,1240,260,'#ffe04a'],['n5.s',0,.95,'DRIP!',300,560,130,'#5cc2ff'],['n5b.s',0,1.0,'DROP!',760,700,130,'#7fe3a3'],['n5c.s',0,1.4,'SPLASH!',540,860,190,'#ffe04a']]}};
// ---------- mine
EPS.mine=()=>{const pile=[];for(let r=0;r<8;r++)for(let i=0;i<9-r;i++)pile.push([870+(i-(8-r)/2)*74+(rnd(r*9+i)-.5)*24,G+30-r*42+(rnd(i+r*5)-.5)*12]);const cr=t('n2.e',.55);
 return{shots:[[0,[900,gy(1.05),1.05],[900,gy(1.1),1.1]],['l1.s',-.1,[870,610,1.7],[870,600,1.8]],['t1.s',-.1,[1080,gy(1.1),1.1],[1090,gy(1.12),1.12]],['l2.s',-.1,[870,600,1.75],[870,595,1.85]],['c1.s',-.1,[720,640,1.45],[710,650,1.5]],['l3.s',-.1,[870,595,1.8],[870,590,2.0]],['n2.s',-.1,[880,gy(1.1),1.1],[880,gy(1.2),1.2]],['n3.s',-.1,[880,700,1.35],[880,720,1.5]],['b1.s',-.1,[1010,gy(1.05),1.05],[1010,gy(1.08),1.08]],['t2.s',-.1,[1300,690,1.6],[1300,690,1.7]],['n4.s',-.1,[930,gy(1.05),1.05],[930,gy(1.08),1.08]],['l5.s',-.1,[930,gy(1.15),1.15],[930,gy(1.2),1.2]],['b2.s',-.1,[1010,gy(1.1),1.1],[1000,gy(1.1),1.1]],['h1.0',-.3,[950,gy(1.0),1.0],[950,gy(1.0),1.0]],['l7.s',-.15,[880,720,1.35],[880,730,1.45]]],
 scene(T){world(T,0,{sky:['#57c3f0','#fff0c9']});tree(330,G+4,T,.8,{open:0,mood:aft(T,'n3.s')&&T<t('n4.s')?'wow':'happy'});
  const wob=btw(T,'n2.p2','n2.e',-.05,.55)?S(T*12)*18:0,eat=cl((T-t('n4.s',.1))/(t('n4.e')-t('n4.s'))),fell=T>cr&&T<t('l5.s',-.2),fall2=aft(T,'h1',1.3);
  const by=fell?G+40:G-300;const tp=E(T,1370-ease(T,t('t2.s'),.8)*70,G+20-(aft(T,'l5.s')&&!fall2?jump(T,.6):0),.85,{mood:fell&&T<t('t2.s')?'wow':fall2?'wow':aft(T,'t2.s')?'laugh':btw(T,'l2.s','n2.s')?'sad':'happy'});
  if(!fell&&T<cr)M(T,870+wob,G-300,1.0,{mood:seq(T,'happy',[['l1.s','laugh'],['t1.s','angry'],[['l2.e',.2],'happy'],['c1.s','angry'],['n2.s','laugh'],[['n2.e',.0],'wow']]),arm:btw(T,'n1.s','t1.s')?1:0,lx:seq(T,.3,[['t1.s',1],['c1.s',-1]])});
  if(aft(T,'l5.s',-.3)&&!fall2)M(T,870,G+34-(aft(T,'l5.s')?0:0),1.12,{mood:'laugh',arm:0,food:btw(T,'l5.s','b2.s',.7)?1:0});
  pile.forEach(([x,y],i)=>{if(aft(T,'n4.s')&&eat>=(i*.618%1)*.98+.01)return;let X=x+wob*(1-(y-G+300)/330)*.8,Y=y,r=rnd(i)*6;if(T>cr){const k=ease(T,cr,.35);X=lerp(X,870+(x-870)*1.25,k);Y=lerp(Y,Y+Math.max(0,G-190-y)*.6-Math.abs(S(k*PI))*70,k);r+=k*2}at(X,Y,1.18,r,()=>banana())});
  if(fell&&eat<.95){const k=S(T*9)*.25;for(const q of[-1,1]){st([870+q*46,G-215,870+q*(70+k*40),G-290,870+q*(58+k*60),G-340],'#93502a',20);ci(870+q*(58+k*60),G-344,15,'#c97b45')}st([960,G-120,1060,G-150+k*60,1050,G-230,1040,G-260,1010,G-240],'#93502a',16)}
  K(T,640,G+62,.95,{mood:fell&&T<t('n4.s')?'wow':btw(T,'l3.s','n2.s')?'sad':aft(T,'n4.s')?'laugh':'happy',open:btw(T,'n4.s','n4.e')?Math.abs(S(T*12)):0});
  B(T,...mv(T,[1190,300],[['b2.s',[1080,330],.8]]),.82,{mood:fell&&T<t('b1.s')?'wow':btw(T,'l3.s','n2.s')?'wow':aft(T,'l7.s')?'wow':'happy',lx:-1,ly:.8,open:btw(T,'n4.s','n4.e')?Math.abs(S(T*12)):0});
  if(aft(T,'h1')){for(let i=0;i<34;i++)pop1(T,t('h1',.2)+i*.045,[1060,360],[870+(i%9-4)*62+(rnd(i)-.5)*30,G+34-Math.floor(i/9)*44],()=>banana(),{s:1.15,r:rnd(i)*6,h:200});if(fall2){const k=S(T*9)*.25;for(const q of[-1,1])st([870+q*46,G-130,870+q*(70+k*40),G-210,870+q*(58+k*60),G-260],'#93502a',20)}}
  if(aft(T,'h1',.2)&&!fall2)0;
 },words:[['n2.e',.55,1.2,'CRASH!',540,700,220,'#ff7d9c'],['n4.s',.1,1.2,'MUNCH!',420,560,150,'#ffe04a'],['n4.p2',0,1.2,'MUNCH!',640,620,150,'#7fe3a3']]}};
// ---------- sock
EPS.sock=()=>{const HX=1120,s=1.45,hy=G+60;const head=T=>[HX+S(T*.5)*8,hy];
 return{shots:[[0,[930,gy(1.1),1.1],[930,gy(1.16),1.16]],['c1.s',-.1,[1040,790,1.7],[1050,785,1.8]],['n2.s',-.1,[1060,760,1.75],[1110,745,2.2]],['b1.s',-.1,[950,gy(1.05),1.05],[950,gy(1.08),1.08]],['n3.s',-.1,[1330,690,1.4],[1330,690,1.5]],['n4.s',-.1,[470,480,1.3],[470,470,1.4]],['b2.s',-.1,[900,430,1.35],[900,430,1.4]],['h1.0',-.35,[930,gy(1.1),1.1],[930,gy(1.1),1.1]],['c2.s',-.1,[1060,770,1.75],[1070,765,1.85]],['n5.s',-.1,[930,gy(1.15),1.15],[1000,gy(1.35),1.35]],['b4.s',-.1,[960,gy(1.1),1.1],[960,gy(1.12),1.12]],['c3.s',-.1,[1080,770,1.75],[1085,765,1.85]],['c4.e',.05,[800,720,1.2],[780,720,1.22]]],
 scene(T){const sad=ease(T,t('c2.s',-.1),.5)*(1-ease(T,t('n5.s'),.5));world(T,sad,{sky:['#8f9cf5','#ffe6ef']});tree(440,G+4,T,.95,{open:0,mood:'happy'});
  const pk=btw(T,'n4.s','b2.s',.2)?back((T-t('l1.s',-.3))/.35):0;if(pk>0&&T<t('b2.s'))at(520,520,pk*.85,.25,()=>M(T,0,120,1,{arm:1}));if(pk>0&&T<t('b2.s'))at(610,430,pk*1.1,0,()=>P.mango());
  const lift=Math.max(0,S(cl((T-t('t1.s',-.35))/2.7)*PI))*70;E(T,1400,G-30-lift,.9,{mood:btw(T,'t1.s','n4.s',-.3)?'laugh':aft(T,'c3.s')?'laugh':'happy'});if(T<t('n4.s')&&T>t('n3.s'))for(let i=0;i<2;i++)0;
  if(!(pk>0&&T<t('b2.s')))M(T,640,G-20,.9,{mood:aft(T,'b4.s')?'laugh':btw(T,'c1.s','n2.s')?'wow':'happy',lx:1,ly:.7,arm:btw(T,'n5.s','b4.s',.8)?1:0});
  const [x,y]=head(T);K(T,x,y,s,{mood:seq(T,'happy',[['c1.s','sad'],['b1.s','happy'],['c2.s','sad'],[['b4.s',.4],'wow'],['c3.s','laugh'],['c4.s','wow']])});
  const hx=x+10*s,hh=y+(-92+S(T*4)*5)*s; // sock flopped on her head
  if(T<t('c3.s'))at(hx+4,hh-92,1.25,-.35+S(T*4)*.06,()=>sock(0));else if(T<t('c4.e',.1))at(hx+150,hh-40,1.3,S(T*7)*.2,()=>sock(0));else at(hx+150,hh+60,1.3,.1,()=>sock(0));
  if(aft(T,'c4.s',-.2))at(x-8*54*s-14,y-100*s+S(T*4-6)*8,1.0,-.15,()=>P.hat());
  pop1(T,t('h1',.2),[880,330],[870,G+80],()=>P.spoon(),{s:1.3,r:1.2});
  B(T,880,310,.85,{mood:seq(T,'happy',[['c1.s','wow'],['b1.s','happy'],['b3.s','wow'],['c2.s','sad'],['n5.s','happy'],['c3.s','laugh'],[['c4.s',.5],'laugh']]),arms:btw(T,'b1.s','b1.e')?1:btw(T,'b4.s','b4.e')?.7:0,lx:.7,ly:1});
  if(btw(T,'n2.s','b1.s',.3))at(hx-150,hh-150,back((T-t('n2.s',.3))/.4),0,()=>{});
 },words:[['n5.e',.9,1.85,'ON HER HEAD!',540,560,135,'#ffe04a']]}};
// ---------- dark
EPS.dark=()=>{const br=T=>ease(T,t('h2',.6),1.4);
 return{hookc:'#ffe04a',shots:[[0,[870,gy(.95),.95],[870,gy(.97),.97]],['t1.s',-.1,[1180,680,1.45],[1180,680,1.55]],['n2.s',-.1,[660,560,1.35],[660,540,1.45]],['t2.s',-.1,[870,gy(.96),.96],[870,gy(.96),.96]],['b1.s',-.1,[800,480,1.2],[760,480,1.25]],['t3.s',-.1,[1160,560,1.2],[1160,540,1.25]],['h1.0',-.35,[1000,gy(1.12),1.12],[1000,gy(1.12),1.12]],['h2.0',-.35,[960,gy(1.08),1.08],[950,gy(1.0),1.0]],['b4.s',-.1,[870,gy(.95),.95],[870,gy(.97),.97]],['t4.s',-.1,[870,gy(.98),.98],[870,gy(.98),.98]],['n4.s',-.1,[640,480,1.15],[660,480,1.2]],['b5.s',-.1,[900,440,1.1],[930,440,1.12]]],
 scene(T){const b=br(T);world(T,0,{night:1,glow:b,nosun:1,sky:['#3a4fae','#8fb0ea'],moon:[1290,-230]});
  // pale rock wall where the shadow falls
  c.beginPath();c.moveTo(150,G+20);c.bezierCurveTo(130,40,330,-150,620,-140);c.bezierCurveTo(930,-130,1010,60,1000,G+20);c.closePath();c.fillStyle=lg(-150,G,mix('#8f97cf','#f4dcae',b),mix('#6f77b8','#d9b478',b));c.fill();
  const wave=btw(T,'t2.s','b1.e',.1)||btw(T,'t4.s','n4.s')?1:0,col=mix('#262a66','#5a4478',b);
  const shape=aft(T,'n4b.s',-.1)?(aft(T,'n4d.p1',-.05)?3:aft(T,'n4c.s',-.1)?2:1):0;c.save();c.globalAlpha=.9;
  if(!shape)at(615,G-30,1.6,0,()=>sil(()=>eleph(0,0,1,T,{open:0,mood:'happy',happy:wave}),620,640,col));
  else at(590,shape==3?G-330:G-300,1.9*back((T-t(...[0,['n4b.s',-.1],['n4c.s',-.1],['n4d.p1',-.05]][shape]))/.3),0,()=>{c.fillStyle=col;if(shape==1){const f=S(T*8)*.35;for(const q of[-1,1])at(0,0,1,q*f*.5,()=>{c.beginPath();c.moveTo(0,20);c.bezierCurveTo(q*60,-90,q*150,-70,q*190,-10);c.bezierCurveTo(q*130,-20,q*80,10,0,60);c.fillStyle=col;c.fill()});el(0,30,34,50,col);ci(0,-30,26,col);po2([[14,-34],[52,-24],[14,-14]],col)}else if(shape==2){el(0,70,80,90,col);ci(0,-30,58,col);for(const q of[-1,1])el(q*28,-120+S(T*5)*4,18,70,col,q*(.18+S(T*4)*.05));ci(84,90,22,col)}else sil(()=>boondi(0,-200,1,{T,mood:'happy',open:0}),640,560,col)});
  c.restore();
  E(T,1270,G+24,.95,{mood:seq(T,'wow',[['t1.s','sad'],['n2.s','wow'],['t2.s','sad'],['t3.s','sad'],['h2','wow'],['t4.s','laugh'],['b5.s','laugh']]),happy:wave});
  const fr=[1130,300];pop1(T,t('h1',.2),fr,[1060,G+70],()=>P.pancake(),{s:1.15});
  if(aft(T,'h2'))for(let i=0;i<26;i++)pop1(T,t('h2',.2)+i*.05,fr,[430+((i*.618)%1)*1050,-260+rnd(i+4)*930],()=>P.fly(T,i),{float:1,sway:34,s:1.1,d:1.3,spin:0});
  B(T,...mv(T,[1130,270],[[['n4.s'],[1130,250],.8]]),.8,{mood:seq(T,'wow',[['b1.s','happy'],['b3.s','wow'],['n3.s','happy'],['b5.s',"wow"]]),lx:-1,ly:btw(T,'t3.s','h1.0')?1:.2,arms:btw(T,'b4.s','b4.e')?.8:0});
 },words:[]}};
const po2=(p,f)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=f;c.fill()};
// ---------- grumpy
EPS.grumpy=()=>{const soft=T=>ease(T,t('g4.s',-.2),1.2);
 return{shots:[[0,[980,gy(1.0),1.0],[980,gy(1.05),1.05]],['g1.s',-.1,[1180,330,1.35],[1180,330,1.6]],['n2.s',-.1,[930,gy(1.1),1.1],[900,gy(1.15),1.15]],['b1.s',-.1,[940,330,1.1],[950,330,1.15]],['g2.s',-.1,[1180,330,1.35],[1180,330,1.6]],['n3.s',-.1,[950,380,1.1],[980,380,1.15]],['b2.s',-.1,[760,380,1.45],[760,380,1.5]],['g3.s',-.1,[1180,350,1.4],[1180,360,1.5]],['b3.s',-.1,[930,380,1.12],[930,390,1.15]],['g4.s',-.4,[1180,350,1.35],[1180,350,1.45]],['b4.s',-.1,[950,gy(1.02),1.02],[950,gy(1.04),1.04]],['n4.s',-.1,[960,gy(1.05),1.05],[1000,gy(1.1),1.1]]],
 scene(T){const k=soft(T),dk=ease(T,.2,1.2)*(1-k);world(T,0,{sky:[mix('#4fb0ee','#59648f',dk),mix('#dff4ff','#c3c4dc',dk)],rb:ease(T,t('g5.e'),2)*.0});
  const hd=btw(T,'g1.e','b4.s',.1,-.3)?ease(T,t('g1.e',.1),.4):0,bk2=ease(T,t('b4.s',-.2),.5),hh=T<t('b4.s',-.2)?hd:1-bk2;const mon=()=>M(T,lerp(700,478,hh),G+lerp(30,2,hh),1.0,{mood:hh>.5?'wow':aft(T,'l1.s',-.1)?'laugh':'happy',lx:1,ly:-1,arm:btw(T,'l1.s','n4.s')?1:0});if(hh>.4)mon();
  tree(380,G+4,T,.85,{open:0,mood:btw(T,'g1.s','b4.s')&&k<.5?'wow':'happy'});
  const hid=btw(T,'g1.e','b4.s',.1,-.3)?ease(T,t('g1.e',.1),.4):0,back2=ease(T,t('b4.s',-.2),.5),h=T<t('b4.s',-.2)?hid:1-back2;
  c.save();if(h>0){c.beginPath();c.rect(-500,-2000,4000,2000+G+34);c.clip()}E(T,1330,G+20+h*330-(aft(T,'t1.s')?jump(T,.5):0),.85,{mood:hid&&h>.5?'wow':aft(T,'b4.s')?'laugh':'happy'});c.restore();if(hh<=.4)mon();if(h>.05)K(T,lerp(1090,1270,h),lerp(G+140,G+30,h),.85,{mood:'wow'});
  if(h>.05)for(let i=0;i<5;i++)ball(1190+i*72,G+30+(i%2)*14,66,60*Math.min(1,h*1.6),'#7fdc62','#2f9a4c');if(h>.5&&h<=1)at(1330,G-20,1,0,()=>{for(const q of[-1,1])ci(q*26,0,16,'#fff'),ci(q*26-3,2,8,NAVY)});
  if(h<=.05)K(T,1090,G+140,.85,{mood:'happy'});
  const boom=btw(T,'g1.e','n2.s',0,-.2)||btw(T,'g2.e','n3.s',0,-.2),sh=boom?S(T*50)*10:0,rum=btw(T,'n3.e','b2.s',.1,-.2)||btw(T,'n4.e','b5.s',0,0);
  const gx=1210+(1-ease(T,.1,1.6))*620+sh,gyy=230;gud(T,gx,gyy+(rum?S(T*26)*7:0),1.02,{soft:k,mood:seq(T,'angry',[['n3.s','angry'],[['n3.e',.15],'wow'],['g3.s','sad'],['h1','wow'],['g4.s','laugh'],['g5.s','happy'],['b4.s','laugh'],[['n4.e',.1],'wow'],['b5.s','laugh']]),lx:-1,ly:.2,arms:aft(T,'b4.s')?1:0,open:btw(T,'h1','g4.s',.9)?Math.abs(S(T*12)):0});
  if(rum)for(let i=0;i<3;i++){c.globalAlpha=.8;st([gx-90+i*70,gyy+175+i%2*14,gx-70+i*70,gyy+195,gx-50+i*70,gyy+175,gx-35+i*70,gyy+160,gx-20+i*70,gyy+178],'#ffe04a',9);c.globalAlpha=1}
  if(boom)for(const q of[-1,1])at(gx+q*150,gyy+230,1.5,q*.2,()=>po2([[0,-70],[-34,10],[-6,10],[-20,74],[36,-14],[8,-14],[26,-70]],'#ffe04a'));
  if(aft(T,'h1'))for(let i=0;i<9;i++){const a=t('h1',.2)+i*.16,u=T-a;if(u<0||u>.85)continue;const q=u/.85;at(lerp(800,gx-30,q),lerp(320,gyy+60,q)-S(q*PI)*150,1.25*(1-.4*q),q*5,()=>P.ladoo())}
  B(T,...mv(T,[730,350],[['b1.s',[740,330],.7]]),.8,{mood:seq(T,'happy',[['g1.s','wow'],['b1.s','happy'],[['g2.e'],'wow'],['b2.s','wow'],['b3.s','happy'],['b4.s','laugh']]),lx:1,ly:-.2,arms:btw(T,'b1.s','b1.e')||btw(T,'b4.s','n4.s')?1:0});
 },words:[['g1.e',0,1.2,'BOOM!',540,1330,250,'#ffe04a'],['g2.e',0,1.2,'BOOM!',540,1330,250,'#ffe04a'],['n3.e',.15,2.0,'GRRRUMBLE...',540,1260,130,'#b79bff'],['n4.e',.1,1.6,'GRRRUMBLE...',540,1260,130,'#b79bff']]}};

// ---------- voice audition
EPS.vtest=()=>{const lab=[['n1','NARRATOR 1','#ffe04a'],['n2','NARRATOR 2','#7fe3a3'],['n3','NARRATOR 3','#5cc2ff'],['b1','BOONDI 1','#ffe04a'],['b2','BOONDI 2','#7fe3a3'],['b3','BOONDI 3','#5cc2ff'],['a1','AMBI','#ffb3c7'],['l1','LADDOO','#ffb3c7'],['c1','KANKU','#ffb3c7'],['t1','TUKTUK','#ffb3c7'],['g1','GUDGUD','#ffb3c7']];
 return{shots:[[0,[930,gy(1.05),1.05],[930,gy(1.08),1.08]],['b1.s',-.3,[930,400,1.4],[930,400,1.5]],['a1.s',-.2,[560,720,1.7],[560,720,1.75]],['l1.s',-.2,[760,700,1.7],[760,700,1.75]],['c1.s',-.2,[1020,930,1.6],[1020,930,1.65]],['t1.s',-.2,[1290,700,1.55],[1290,700,1.6]],['g1.s',-.2,[930,300,1.25],[930,300,1.3]]],
 scene(T){world(T,0,{});ambi(560,G+4,T,{dry:0,grow:.12,open:op(T,'A'),mood:'happy'});const g=aft(T,'g1.s',-.25);
  E(T,1290,G+16,.85,{mood:'happy'});M(T,760,G+28,1,{mood:'happy',food:btw(T,'l1.s','l1.e')?1:0});K(T,1100,G+150,.95,{mood:'happy'});
  if(!g)B(T,930,300,.95,{mood:btw(T,'n1.s','b1.s')?'happy':'happy',arms:btw(T,'b1.s','a1.s')?.5:0,lx:0,ly:.1});else gud(T,930,250,1.05,{soft:.7,mood:'happy'})},
 over(T){for(const[id,s,k]of lab)if(btw(T,id+'.s',id+'.e',-.25,.3)){const z=back((T-t(id+'.s',-.25))/.25);at(540,330,z,-.02,()=>{c.font='150px B800';const w=Math.min(150,150*940/c.measureText(s).width);tx(s,0,0,w,k,'center',NAVY,36)})}}}};
