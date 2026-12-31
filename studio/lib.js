const {createCanvas,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),{spawn}=require('child_process');
for(const w of[700,800])GlobalFonts.registerFromPath(`node_modules/@fontsource/baloo-2/files/baloo-2-latin-${w}-normal.woff2`,'B'+w);
const TL=JSON.parse(fs.readFileSync(NAME+'.tl.json')),W=1080,H=1920,FPS=30,D={};TL.L.forEach(l=>D[l.id]=l);
const cv=createCanvas(W,H),c0=cv.getContext('2d');let c=c0;c.lineCap=c.lineJoin='round';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},lerp=(a,b,k)=>a+(b-a)*k,S=Math.sin,C=Math.cos,PI=Math.PI;
const back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},rnd=i=>{const x=S(i*127.1+11.7)*43758.5;return x-Math.floor(x)};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>{a=hx(a);b=hx(b);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],cl(k))).toString(16).padStart(2,'0')).join('')};
const ease=(T,a,d=.8)=>sm((T-a)/d);
function lg(y0,y1,a,b,x0=0,x1=0){const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function rg(x,y,r,a,b){const g=c.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r*1.15);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function el(x,y,a,b,f,rot=0){c.beginPath();c.ellipse(x,y,a,b,rot,0,7);c.fillStyle=f;c.fill()}
function ball(x,y,a,b,f1,f2,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(1,b/a);el(0,0,a,a,rg(0,0,a,f1,f2));c.restore()}
function at(x,y,s,r,fn){if(s<.002)return;c.save();c.translate(x,y);c.rotate(r||0);c.scale(s,s);fn();c.restore()}
function st(p,col,w){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)c.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function rr(x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function tx(s,x,y,sz,f,al='center',o,lw,ff='B800'){c.font=`${sz}px ${ff}`;c.textAlign=al;if(o){c.strokeStyle=o;c.lineWidth=lw;c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
const NAVY='#2b2a5c';
// face: r eye radius, d half distance
function face(o){const {d=50,r=20,y=0,T=0,ph=0,mood='happy',open=0,lx=0,ly=0,col=NAVY,mw=26,my=46,ch='#ff9fb2',cd=1.75}=o;const bl=((T+ph)%3.7)<.13;
 el(-d*cd,y+r*1.35,r*.95,r*.62,ch);el(d*cd,y+r*1.35,r*.95,r*.62,ch);
 for(const q of[-1,1]){const x=q*d;
  if(mood=='laugh')st([x-r,y+r*.35,x,y-r*1.1,x+r,y+r*.35],col,r*.42);
  else if(mood=='sleep'||bl)st([x-r,y-r*.1,x,y+r*.9,x+r,y-r*.1],col,r*.4);
  else if(mood=='squeeze')st([x-q*-r*.9,y-r*.7,x-q*r*.2,y,x-q*r*.2,y,x-q*r*.2,y,x-q*-r*.9,y+r*.7],col,r*.42);
  else{const R=mood=='wow'?1.25:1;el(x+lx*r*.25,y+ly*r*.25,r*.86*R,r*1.08*R,col);el(x+lx*r*.4-r*.26,y+ly*r*.35-r*.4,r*.32*R,r*.34*R,'#fff');el(x+lx*r*.4+r*.26,y+ly*r*.35+r*.38,r*.15,r*.15,'#fff')}
  if(mood=='sad')st([x-q*r*.9,y-r*2,x,y-r*1.75,x+q*r*.9,y-r*1.35],col,r*.3);
  if(mood=='angry')st([x-q*r*1.0,y-r*1.15,x,y-r*1.6,x+q*r*1.1,y-r*2.1],col,r*.36);
  if(mood=='wow')st([x-r*.8,y-r*2,x,y-r*2.6,x+r*.8,y-r*2],col,r*.28)}
 const m=y+my;if(o.nomouth)return;if(mood=='squeeze'){el(0,m,mw*.35,mw*.3,'#8c2f4d');return}
 if(open>.12){const h=mw*(.35+.85*open);c.save();c.beginPath();if(mood=='wow'||mood=='sad'||mood=='angry')c.ellipse(0,m+4,mw*.6,h*.75,0,0,7);else{c.moveTo(-mw,m-4);c.quadraticCurveTo(0,m+3,mw,m-4);c.bezierCurveTo(mw,m+h*1.35,-mw,m+h*1.35,-mw,m-4)}c.fillStyle='#8c2f4d';c.fill();c.clip();el(0,m+h*1.02,mw*.62,h*.5,'#ff7d96');c.restore()}
 else if(mood=='sad'||mood=='angry')st([-mw*.7,m+8,0,m-10,mw*.7,m+8],col,r*.34);else if(mood=='wow')el(0,m+2,mw*.38,mw*.46,'#8c2f4d');else st([-mw*.8,m-4,0,m+mw*.7,mw*.8,m-4],col,r*.34)}
const LOB=[[-165,42,78],[-92,-38,98],[28,-72,118],[138,2,92],[182,52,66],[0,52,118],[-92,66,84],[98,66,84]];
function cloudP(k=0,T=0){c.beginPath();LOB.forEach(([x,y,r],i)=>{const q=r*(1+k*.1)+S(T*2+i)*2;c.moveTo(x+q,y);c.arc(x,y,q,0,7)})}
function boondi(x,y,s,o){const {T,mood,open,puff=0,rain=0,sad=0,sq=0,arms=0,r=0,lx=0,ly=0}=o;at(x,y,s,r,()=>{
 // boots
 for(const q of[-1,1]){const sw=S(T*3+q)*7;st([q*48,140,q*50,165,q*50+sw,186],'#aab6ee',17);at(q*50+sw,192,1,sw*.012,()=>{rr(-23,-22,46,44,12,lg(-22,22,'#ffd84a','#ffb52e'));rr(q>0?-23:-45,2,68,32,16,lg(2,34,'#ffc93c','#f79a1f'));rr(-26,-26,52,13,6,'#fff0a8')})}
 c.save();c.scale(1+sq*.12+puff*.08,1-sq*.12+puff*.08);
 const tn=o.tint,top=tn?mix('#ffffff',tn,.45*(o.tk??1)):mix(mix('#ffffff','#e3e8fb',sad),'#dff1ff',rain),bot=tn?mix('#cdd6ff',tn,(o.tk??1)):mix(mix('#cdd6ff','#a9b2dc',sad),'#8fc4f5',rain);
 for(const q of[-1,1]){const a=arms*(.8+.2*S(T*9+q));st([q*205,58,q*(240),58-a*26,q*(248+a*10),66-a*92],bot,28);ci(q*(248+a*10),66-a*92,18,top)}
 cloudP(puff,T);c.fillStyle=lg(-170,150,top,bot);c.fill();c.save();cloudP(puff,T);c.clip();
 for(const [X,Y,R] of[[-92,-38,98],[28,-72,118],[138,2,92]])el(X-R*.25,Y-R*.3,R*.62,R*.5,tn?'rgba(255,255,255,.3)':'rgba(255,255,255,.55)');el(0,190,250,74,tn?mix('#b9c4fb',mix(tn,'#3a2a5c',.18),(o.tk??1)):mix('#b9c4fb','#79b4ef',rain));c.restore();
 // curl
 st([20,-182,20,-222,52,-226],top,20);st([52,-226,78,-226,70,-204,62,-190,50,-200],top,17);
 const pk=puff>.3;if(pk){ball(-104,36,42+puff*14,38+puff*12,'#ffd0dc','#ffa9bd');ball(104,36,42+puff*14,38+puff*12,'#ffd0dc','#ffa9bd')}
 const F=o.fs||1;face({d:58*F,r:25*F,y:-8,T,mood:pk&&puff>.6?'squeeze':mood,open,lx,ly,mw:30*F,my:50*F,cd:1.95-(F-1)*.6});
 c.restore()})}
function ci(x,y,r,f){el(x,y,r,r,f)}
function bigcloud(x,y,s,T,ph,drop){at(x,y,s,0,()=>{if(drop)for(let i=0;i<16;i++){const k=(T*.9+rnd(i+ph))%1;c.globalAlpha=1-k;dropl(-190+rnd(i*3+ph)*380,140+k*330,11)}c.globalAlpha=1;cloudP(.3,T+ph);c.fillStyle=lg(-170,170,'#e8edff','#8f9fdc');c.fill();c.save();cloudP(.3,T+ph);c.clip();el(0,190,270,80,'#7c8dd0');c.restore();face({d:62,r:20,y:0,T,ph,mood:'laugh',open:0,mw:34,my:44,ch:'#b9a5e8'})})}
function dropl(x,y,r){c.beginPath();c.moveTo(x,y-r*2);c.bezierCurveTo(x+r*.4,y-r,x+r,y-r*.4,x+r,y+r*.1);c.arc(x,y+r*.1,r,0,PI);c.bezierCurveTo(x-r,y-r*.4,x-r*.4,y-r,x,y-r*2);c.fillStyle='#4fb3f6';c.fill();el(x-r*.35,y,r*.22,r*.35,'#dff4ff')}
function banana(s=1){c.save();c.scale(s,s);c.beginPath();c.moveTo(-46,-22);c.quadraticCurveTo(-10,30,48,-14);c.quadraticCurveTo(54,-6,48,4);c.quadraticCurveTo(-6,62,-58,-10);c.closePath();c.fillStyle=lg(-22,40,'#ffe867','#ffb92e');c.fill();rr(-60,-30,15,16,5,'#8a5a2b');ci(50,-5,6,'#8a5a2b');c.restore()}
const SK=['#ff6f8e','#5cc2ff','#ffb03a','#8d7bf2','#4fcf9a'];
function sock(i,s=1){const k=SK[i%5],w=SK[(i+2)%5];c.save();c.scale(s,s);c.beginPath();c.moveTo(-18,-44);c.lineTo(18,-44);c.lineTo(19,6);c.quadraticCurveTo(52,10,52,28);c.quadraticCurveTo(50,42,30,42);c.lineTo(0,42);c.quadraticCurveTo(-19,40,-18,14);c.closePath();c.fillStyle=k;c.fill();c.save();c.clip();if(i%2)for(let j=0;j<4;j++)c.fillStyle='#fff',c.fillRect(-30,-24+j*19,100,8);else for(const[a,b]of[[-6,-22],[9,-8],[-7,8],[10,24],[34,28]])ci(a,b,5,'#fff');c.restore();rr(-23,-54,46,17,8,w);c.restore()}
function pillow(i,s=1){const k=['#ffb3c7','#bfe3ff','#fff0b3','#d3c6ff','#c4f2d5'][i%5];c.save();c.scale(s,s);c.beginPath();c.moveTo(-92,-46);c.quadraticCurveTo(0,-72,92,-46);c.quadraticCurveTo(76,0,92,46);c.quadraticCurveTo(0,72,-92,46);c.quadraticCurveTo(-76,0,-92,-46);c.closePath();c.fillStyle=lg(-60,60,'#ffffff',k,0,0);c.fill();c.strokeStyle=k;c.lineWidth=6;c.stroke();for(const[a,b]of[[-34,-10],[30,-18],[-4,20],[46,20],[-54,22]])ci(a,b,6,k);c.restore()}
function sproutFace(T,o){face({d:20,r:9.5,y:0,T,ph:1,mw:12,my:19,cd:1.7,...o})}
function ambi(x,y,T,o){const {dry,grow,open,mood}=o; // grow 0..1
 const g=grow;if(g<1){const s=1+g*2.1;at(x,y,s,S(T*1.6)*.03+dry*.05,()=>{el(0,4,62,15,mix('#8f5f3c','#7a4d30',1-dry));st([0,0,-4,-34,0,-62],mix('#6fbf4b','#b2b45a',dry*.8),13);
   const dr=dry*.75,lf=mix('#5fce58','#c0bd5c',dry*.7),lf2=mix('#38a44c','#9da04a',dry*.7);
   for(const q of[-1,1])at(0,-112,1,q*(.55+dr+S(T*2+q)*.05),()=>{c.beginPath();c.moveTo(0,4);c.bezierCurveTo(-30,-30,-24,-70,0,-88);c.bezierCurveTo(24,-70,30,-30,0,4);c.fillStyle=lg(-88,0,lf,lf2);c.fill();st([0,0,2,-30,0,-64],'rgba(255,255,255,.35)',4)});
   ball(0,-88,44,42,mix('#a8ec7c','#dcdc8c',dry*.8),mix('#5cc255','#b4b758',dry*.8));at(0,-92,1,0,()=>sproutFace(T,{open,mood}))})}
}
function tree(x,y,T,k,o){if(k<=0)return;at(x,y,k,S(T*1.1)*.008,()=>{el(0,6,170,26,'rgba(40,80,50,.25)');c.beginPath();c.moveTo(-105,8);c.quadraticCurveTo(-50,-30,-62,-150);c.lineTo(-90,-360);c.lineTo(90,-360);c.lineTo(62,-150);c.quadraticCurveTo(50,-30,105,8);c.closePath();c.fillStyle=lg(0,0,'#a8683d','#7d4829',-90,90);c.fill();
 const L=[[-210,-380,130],[210,-380,130],[-110,-500,150],[110,-500,150],[0,-590,130],[0,-400,170]];L.forEach(([a,b,r],i)=>ball(a+S(T*1.4+i)*4,b,r,r*.94,'#7fdc62','#2f9a4c'));
 for(let i=0;i<13;i++){const a=-270+rnd(i+2)*540,b=-600+rnd(i+50)*310+Math.abs(a)*.25;at(a,b,1,S(T*2+i)*.12,()=>{st([0,-26,2,-14,0,-6],'#2b7a3b',5);ball(0,16,23,29,'#ffd84f','#ff8a2e',.25)})}
 ball(0,-186,66,62,'#ffe3bd','#e9b483');at(0,-196,1.75,0,()=>sproutFace(T,{...o,cd:1.45}))})}
function monkey(x,y,s,T,o){const {open,mood,arm=0,food}=o;at(x,y+Math.abs(S(T*(arm?7:2)))*-(arm?14:3),s,S(T*2)*.02,()=>{const a='#c97b45',b='#93502a';el(0,6,80,14,'rgba(40,40,60,.18)');
 st([50,-40,130,-40,125,-110,120,-150,92,-140],b,14);ball(0,-62,58,66,a,b);ball(0,-54,38,46,'#ffe0b8','#f5c38d');for(const q of[-1,1]){ball(q*32,-2,26,15,a,b);if(!(food&&q>0))st([q*48,-86,q*92,-70-arm*30,q*84,-52-arm*110],b,18)}
 for(const q of[-1,1]){ball(q*78,-172,28,30,a,b);ball(q*78,-172,16,18,'#ffd0b0','#f5a98d')}ball(0,-178,76,70,a,b);ball(-24,-184,34,36,'#ffe6c4','#ffdab0');ball(24,-184,34,36,'#ffe6c4','#ffdab0');ball(0,-156,48,34,'#ffe6c4','#f8cb98');
 st([-12,-246,-16,-268,-2,-272],b,10);st([4,-246,10,-266,22,-262],b,10);at(0,-188,1,0,()=>face({d:25,r:12.5,T,ph:2,open,mood,lx:o.lx||0,ly:o.ly||0,mw:20,my:32,cd:2,ch:'#ff9f8a'}));
 if(food){st([48,-86,96,-90,62,-132],b,18);at(56,-146,.9,-.8+S(T*9)*.1,()=>banana())}})}
function eleph(x,y,s,T,o){const {open,mood,wear=0,sleep=0,happy=0}=o;at(x,y,s,S(T*1.6)*.015,()=>{const a='#a9b8f2',b='#6f7fce';el(0,8,190,24,'rgba(40,40,60,.18)');
 for(const q of[-1,1])ball(q*82,-26,46,44,a,b);ball(0,-120,150,130+S(T*1.8)*4,a,b);ball(0,-96,96,88,'#d9e0ff','#a9b6ee');for(const q of[-1,1]){st([q*112,-150,q*160,-110,q*(138+happy*40),-70-happy*120],b,40)}
 for(const q of[-1,1])ci(q*82-16,-6,7,'#fff'),ci(q*82,-3,7,'#fff'),ci(q*82+16,-6,7,'#fff');
 at(0,-270+sleep*18,1,sleep*.12+S(T*1.8)*.015,()=>{for(const q of[-1,1]){const fl=S(T*(happy?7:2)+q)*.08*q;ball(q*142,-6,78,96,a,b,fl);ball(q*142,2,52,68,'#ffcfe0','#f5a3c4',fl)}ball(0,0,116,106,a,b);
 at(0,-14,1,0,()=>face({d:52,r:18,T,ph:3,mood:sleep>.5?'sleep':mood,nomouth:1,cd:1.45}));
 const w=S(T*2)*14;if(open>.1)el(26,78,20,8+16*open,'#8c2f4d');st([0,20,-2+w*.2,84,-14+w,130],b,46);st([-14+w,130,-20+w,164,14+w,166],b,38);st([0,20,-2+w*.2,80,-14+w,122],a,34);for(let i=0;i<3;i++)st([-15+w*(.3+i*.2),58+i*24,0+w*.3,64+i*24,13+w*(.3+i*.2),58+i*24],'rgba(80,90,170,.45)',4);
 st([-8,-104,-16,-130,-2,-138],b,9);st([6,-104,10,-128,24,-128],b,9);
 const WR=Array.isArray(wear)?wear:[wear,wear*1.2-.1,wear*1.3-.2];if(WR[0]>0){at(0,-128,back(WR[0]),.06+S(T*3)*.05,()=>pillow(0,1.15));at(118,-88,1.25*(WR[1]>0?back(WR[1]):0),.5+S(T*3.4)*.08,()=>banana());at(12+w,176,1.05*(WR[2]>0?back(WR[2]):0),.1,()=>{c.scale(1,1);sock(1)})}});
 if(sleep>.5)for(let i=0;i<3;i++){const k=(T*.45+i/3)%1;c.globalAlpha=S(k*PI);tx('z',150+k*90+S(k*8)*12,-330-k*170,40+k*50,'#fff','center','#6f7fce',10);c.globalAlpha=1}})}
function kanku(x,y,s,T,o){const {open,mood,socks}=o;at(x,y,s,0,()=>{const n=8;el(-190,10,270,13,'rgba(40,40,60,.16)');for(let i=n;i>=0;i--){const X=-i*54,Y=-46+S(T*5-i*.8)*7,pal=['#ff8fb1','#ffb05c'][i%2],p2=['#e85f90','#f08a30'][i%2];if(i>0){for(const q of[-1,1]){const X2=X+q*13,ft=S(T*7+i*1.3+q)*6;st([X2,Y+18,X2,Y+36,X2+ft,4],'#7a4a86',8);const k=back(cl(socks*1.6-i*.07-(q>0?.04:0)));if(k>0)at(X2+ft,-8,.42*k,0,()=>sock(i*2+(q>0?1:0)));else ci(X2+ft,4,7,'#7a4a86')}ball(X,Y,34,32,pal,p2)}
 else at(10,-92+S(T*5)*5,1,S(T*2)*.05,()=>{st([-18,-44,-30,-74,-44,-78],'#7a4a86',7);st([18,-44,30,-74,44,-78],'#7a4a86',7);ci(-46,-80,10,'#ffd23f');ci(46,-80,10,'#ffd23f');ball(0,0,58,54,'#ffa9c4','#e85f90');face({d:22,r:11.5,y:-6,T,ph:.8,open,mood,mw:17,my:26,cd:1.8,ch:'#ff6f8e'})})}})}
function world(T,sadk=0,o={}){const lush=o.lush??1,rk=o.rk||0;c.fillStyle=lg(-300,900,mix(mix('#4fb4f2','#7fa6d8',sadk),'#5fa3df',rk),mix(mix('#ffe9b8','#dfe0ea',sadk),'#e3f6ff',lush));c.fillRect(-1200,-1500,4400,3800);if(o.sky){c.fillStyle=lg(-600,900,o.sky[0],o.sky[1]);c.fillRect(-1200,-1500,4400,3800)}if(!o.nosun){
 // sun
 const sx=1330,sy=-90;for(let i=0;i<12;i++)at(sx,sy,1,i*PI/6+T*.12,()=>{c.beginPath();c.moveTo(-20,-140);c.lineTo(20,-140);c.lineTo(0,-196-S(T*3+i)*10);c.closePath();c.fillStyle='rgba(255,214,90,.8)';c.fill()});ball(sx,sy,120,120,'#fff3a0','#ffc23a');
 }
 // rainbow
 const rb=o.rb||0;if(rb>0){c.globalAlpha=.75;['#ff7d8c','#ffb25c','#ffe46b','#86e08a','#6fc3ff','#b49bff'].forEach((k,i)=>{c.beginPath();c.arc(1000,1000,860-i*30,PI,PI+PI*rb);c.strokeStyle=k;c.lineWidth=31;c.lineCap='butt';c.stroke();c.lineCap='round'});c.globalAlpha=1}
 if(!o.night)for(let i=0;i<5;i++){const x=((i*560+T*9)%3000)-600;at(x,-420+i*150+rnd(i)*60,.5+rnd(i+4)*.4,0,()=>{c.globalAlpha=.6;cloudP(0,0);c.fillStyle='#fff';c.fill();c.globalAlpha=1})}
 const hill=(y,a,f,p,k1,k2)=>{c.beginPath();c.moveTo(-1200,2000);for(let x=-1200;x<=3200;x+=40)c.lineTo(x,y+S(x*f+p)*a+S(x*f*2.3+p*2)*a*.3);c.lineTo(3200,2000);c.closePath();c.fillStyle=lg(y-a,y+320,k1,k2);c.fill()};
 hill(700,70,.0032,1,mix('#e4d79a','#a6e0a0',lush),mix('#cfc27c','#7bc98a',lush));
 for(let i=0;i<9;i++){const x=-300+i*310+rnd(i)*120,y=705+S(x*.0032+1)*70;rr(x-7,y-50,14,66,6,'#9b7350');ball(x,y-78,44,54,mix('#cfcb78','#82d47c',lush),mix('#a6a552','#46a765',lush))}
 hill(790,40,.0046,3,mix('#dcc876','#8fdc7c',lush),mix('#c3ac5c','#5bbd68',lush));
 hill(872,10,.006,0,mix('#e8cf7d','#86dd6c',lush),mix('#b98f4b','#3fa25a',lush));
 for(let i=0;i<88;i++){const x=-500+i*44+rnd(i)*30,y=900+rnd(i+90)*170,k=mix('#c9a552','#4fb95c',lush),h=16+rnd(i+7)*16,w=S(T*2+i)*3;st([x-8,y,x-9,y-h*.6,x-12+w,y-h],k,5);st([x,y,x,y-h*.7,x+w,y-h*1.3],k,5);st([x+8,y,x+9,y-h*.6,x+13+w,y-h],k,5)}
 if(lush>.4)for(let i=0;i<34;i++){const x=-300+rnd(i+13)*3400,y=915+rnd(i+31)*150,s=back((lush-.4-rnd(i)*.3)/.3)*(.7+rnd(i+3)*.5);at(x,y,s,S(T*2+i)*.1,()=>{st([0,0,2,-14,0,-28],'#3c9a4c',5);for(let j=0;j<5;j++)ci(C(j*1.257)*10,-32+S(j*1.257)*10,8,['#ff8fb1','#fff','#b79bff'][i%3]);ci(0,-32,6,'#ffd23f')})}
 
 if(o.night){c.fillStyle='rgba(20,18,84,'+(.55-.2*(o.glow||0))+')';c.fillRect(-1200,-1500,4400,3800);for(let i=0;i<70;i++){c.globalAlpha=.5+.5*S(T*2+i*3);ci(-200+rnd(i)*2300,-650+rnd(i+60)*1150,2+rnd(i+9)*4,'#fff6cf')}c.globalAlpha=1;const mx=o.moon?.[0]??1300,my=o.moon?.[1]??-150;ci(mx,my,150,'rgba(255,246,200,.16)');ball(mx,my,95,95,'#fffbe0','#ffe9a0')}}
function kite(i,s,T,o={}){const K=[['#ff6f8e','#ffe04a'],['#5cc2ff','#ffffff'],['#ffb03a','#8d7bf2'],['#4fcf9a','#ffe04a'],['#a58bff','#ffb3c7']][i%5];c.save();c.scale(s,s);
 // tail
 const tl=o.sock?3:4;c.beginPath();c.moveTo(0,118);for(let k=1;k<=12;k++)c.lineTo(S(T*4-k*.55+i)*k*2.2,118+k*13);c.strokeStyle='#fff';c.lineWidth=6;c.stroke();
 for(let k=1;k<=tl;k++){const j=k*3,x=S(T*4-j*.55+i)*j*2.2,y=118+j*13;if(o.sock&&k==3)at(x,y+34,1.15,S(T*4-6)*.3,()=>sock(1));else at(x,y,1,S(T*4-j*.5)*.4,()=>{for(const q of[-1,1]){c.beginPath();c.moveTo(0,0);c.lineTo(q*24,-13);c.lineTo(q*24,13);c.closePath();c.fillStyle=K[k%2];c.fill()}})}
 const P=[[0,-120],[88,-16],[0,120],[-88,-16]];const half=(a,b,k,dx,r)=>{c.save();c.translate(dx,0);c.rotate(r);c.beginPath();c.moveTo(...P[0]);
   if(o.torn){c.lineTo(...P[a]);c.lineTo(...P[2]);c.lineTo(b*14,70);c.lineTo(-b*8,34);c.lineTo(b*16,0);c.lineTo(-b*8,-40);c.lineTo(b*12,-78)}else{c.lineTo(...P[a]);c.lineTo(...P[2])}
   c.closePath();c.fillStyle=k;c.fill();c.clip();el(b*44,-16,30,30,b>0?K[0]:K[1]);c.restore()};
 half(3,-1,K[0],o.torn?-13:0,o.torn?-.13:0);half(1,1,K[1],o.torn?13:0,o.torn?.13:0);
 if(!o.torn){st([0,-116,0,0,0,116],'rgba(43,42,92,.35)',5);st([-84,-16,0,-30,84,-16],'rgba(43,42,92,.35)',5)}
 if(o.sock)for(const[y,r]of[[-50,.5],[6,-.4],[58,.45]])at(0,y,1,r,()=>{rr(-34,-11,68,22,11,'#ffd9b0');rr(-10,-11,20,22,3,'#f2b98a')});
 c.restore()}
