
const G=905,gy=(z,g=1400)=>905-(g-960)/z,TF=JSON.parse(fs.readFileSync('lines.json'))[NAME];
const t=(r,o=0)=>{if(typeof r=='number')return r+o;const[a,b]=r.split('.');const d=D[a];if(!d)throw Error('ref '+r);if(b===undefined)return (d.hic?d.hic.at(-1):d.s)+o;return(b=='s'?d.s:b=='e'?d.e:b[0]=='p'?(d.seg?d.seg[Math.min(+b.slice(1),d.seg.length-1)][0]:d.s):d.hic[+b])+o};
const aft=(T,r,o=0)=>T>=t(r,o),btw=(T,a,b,oa=0,ob=0)=>T>=t(a,oa)&&T<t(b,ob);
const seq=(T,def,L)=>{let v=def;for(const[a,b]of L)if(T>=(Array.isArray(a)?t(...a):t(a)))v=b;return v};
const mv=(T,p,L)=>{let v=[...p];for(const[a,q,d=.8]of L){const k=ease(T,Array.isArray(a)?t(...a):t(a),d);v=v.map((x,i)=>lerp(x,q[i]??x,k))}return v};
const env=T=>TL.env[Math.round(T*FPS)]||0,spk=T=>TL.L.find(l=>l.text&&T>=l.s-.02&&T<l.e+.05),op=(T,w)=>{const a=spk(T);return a&&a.who==w?cl(env(T)*1.1):0};
const HICS=TL.L.filter(l=>l.hic);
const jump=(T,k=1)=>Math.abs(S(T*4))*18*k;
// Boondi with automatic hiccups and talking
function B(T,x,y,s,o={}){let{mood='happy',open=0,arms=0,r=0,lx=0,ly=0}=o,puff=0,sq=0,ex=Math.max(op(T,'B'),open);r+=S(T*1.3)*.03;
 for(const h of HICS){const q=h.hic,last=q.at(-1);if(o.nohic?.includes(h.id))continue;for(const z of q){const u=T-z;if(u>=0&&u<.5){sq=-S(u/.5*PI*2)*Math.exp(-u*3)*2;y-=S(cl(u/.3)*PI)*(z==last?64:26);mood='wow';ex=.7}}
  const p0=q[0]-.4;if(T>p0&&T<last){puff=q.length>1?.45+.55*cl((T-p0)/(last-p0)):ease(T,p0,.35);if(q.some(z=>T-z>=0&&T-z<.3))puff*=.3}if(T>last+.3&&T<last+1.3&&!o.calm)mood='wow'}
 if(o.giggle){mood='laugh';ex=.45+.4*S(T*16);r+=S(T*15)*.05;sq+=S(T*17)*.45}
 boondi(x,y+S(T*1.9)*10,s,{T:T*.8,mood,open:ex,puff,sq,arms,r,sad:o.sad||0,rain:o.rain||0,lx,ly,tint:o.tint,tk:o.tk,fs:o.fs});return[x,y]}
const M=(T,x,y,s,o={})=>monkey(x,y,s,T*.8,{mood:'happy',lx:.6,ly:-.6,...o,open:Math.max(o.open||0,op(T,'L'))});
const E=(T,x,y,s,o={})=>eleph(x,y,s,T*.8,{mood:'happy',...o,open:Math.max(o.open||0,op(T,'T'))});
const K=(T,x,y,s,o={})=>kanku(x,y,s,T*.8,{mood:'happy',socks:1,...o,open:Math.max(o.open||0,op(T,'C'))});
function gud(T,x,y,s,o={}){const k=o.soft||0;at(x,y+S(T*1.4)*8,s,(o.r||0)+S(T*1.1)*.02,()=>{const a=mix('#8b8fae','#c9cdf0',k),b=mix('#54587f','#959cd6',k);cloudP(.35,T+3);c.fillStyle=lg(-190,180,a,b);c.fill();c.save();cloudP(.35,T+3);c.clip();el(0,205,290,84,mix('#454a72','#828ac9',k));el(-60,-90,130,60,'rgba(255,255,255,.14)');c.restore();
 for(const q of[-1,1]){st([q*222,60,q*262,60-(o.arms||0)*30,q*262,86-(o.arms||0)*100],b,34);ci(q*262,86-(o.arms||0)*100,22,a)}
 st([-14,-196,-40,-232,-14,-250],b,16);st([18,-198,44,-236,20,-262],b,16);
 face({d:66,r:27,y:-4,T,ph:1.7,mood:o.mood||'angry',open:Math.max(op(T,'G'),o.open||0),mw:36,my:56,lx:o.lx||0,ly:o.ly||0,cd:1.95,ch:mix('#a07aa8','#ff9fb2',k)})})}
// things that fly out of Boondi
function pop1(T,t0,from,to,draw,o={}){const u=T-t0;if(u<0)return false;const d=o.d||1.0,k=cl(u/d);let x,y;if(o.float){const m=sm(k);x=lerp(from[0],to[0],m)+S(T*1.3+to[0])*(o.sway??10);y=lerp(from[1],to[1],m)+S(T*1.7+to[0])*(o.sway??10)}else{x=lerp(from[0],to[0],k);const h=o.h??170;y=from[1]-h*k+(to[1]-from[1]+h)*k*k;if(k>=1)y-=Math.abs(S((u-d)*9))*(o.b??40)*Math.exp(-(u-d)*5)}
 const g=o.gone!==undefined?1-ease(T,o.gone,.3):1;if(g<=0)return true;at(x,y,cl(u/.12)*(o.s||1)*g,(1-k)*(o.spin??6)+(o.r||0),draw);return true}
const many=(T,t0,n,span,from,fn,draw,o={})=>{for(let i=0;i<n;i++)pop1(T,t0+i*span/n,from,fn(i),()=>draw(i),{...o,r:(o.r||0)+(rnd(i+3)-.5)*1.4,gone:typeof o.gone=='function'?o.gone(i):o.gone})};
// extra props
const P={
 mango:()=>{st([0,-30,2,-18,0,-10],'#2b7a3b',6);ball(0,16,30,37,'#ffd84f','#ff8a2e',.25);el(14,-24,14,6,'#4fb95c',-.4)},
 ladoo:()=>{ball(0,0,34,33,'#ffd76a','#f39a1f');for(let i=0;i<9;i++)ci(C(i*2.4)*(8+i*2),S(i*2.4)*(8+i*2),3.4,'#e07f10')},
 spoon:()=>{ball(0,-52,26,34,'#eef2ff','#aab4d8');rr(-6,-24,12,100,6,'#aab4d8')},
 pancake:()=>{el(0,10,74,22,'#c9803f');el(0,2,74,22,'#f2bd6b');el(4,-2,40,11,'#d98a2b');rr(-14,-16,28,16,4,'#fff0a8')},
 drum:()=>{rr(-62,-40,124,84,14,lg(0,0,'#ff6f8e','#e8486b',-60,60));for(let i=0;i<5;i++)st([-54+i*24,-34,-42+i*24,0,-54+i*24+12,38],'#ffe04a',5);el(0,-40,62,20,'#fff6e0');el(0,44,62,14,'#d63e60');for(const q of[-1,1])at(q*30,-78,1,q*.5,()=>{rr(-4,-30,8,60,4,'#b5803f');ci(0,30,9,'#fff')})},
 bell:()=>{c.beginPath();c.moveTo(-54,34);c.quadraticCurveTo(-34,20,-34,-20);c.bezierCurveTo(-34,-70,34,-70,34,-20);c.quadraticCurveTo(34,20,54,34);c.closePath();c.fillStyle=lg(0,0,'#ffe37a','#f0a52a',-50,50);c.fill();ci(0,46,14,'#c97b20');rr(-60,28,120,14,7,'#f7b93a');ci(0,-64,12,'#f0a52a')},
 clock:()=>{for(const q of[-1,1]){ball(q*38,-62,24,18,'#ffd84a','#f0a52a',q*.6);st([q*34,52,q*40,66,q*46,74],'#7a3b57',11)}ball(0,0,66,66,'#ff7d9c','#e0486e');ci(0,0,50,'#fff');for(let i=0;i<12;i++)ci(40*C(i*PI/6),40*S(i*PI/6),3,NAVY);st([0,0,0,-14,0,-28],NAVY,7);st([0,0,10,6,20,12],NAVY,7);ci(0,0,6,'#ff7d9c')},
 feather:()=>{c.beginPath();c.moveTo(-60,10);c.bezierCurveTo(-30,-34,40,-34,70,-8);c.bezierCurveTo(40,30,-20,34,-60,10);c.fillStyle=lg(0,0,'#ffffff','#9fd8ff',-60,70);c.fill();st([-84,18,0,0,62,-8],'#5cb0e8',5)},
 peel:()=>{for(const a of[-1.25,-.1,1.15])at(0,0,1,a,()=>{c.beginPath();c.moveTo(-13,0);c.quadraticCurveTo(-24,34,4,74);c.quadraticCurveTo(22,34,13,0);c.closePath();c.fillStyle=lg(0,74,'#ffe867','#ffb92e');c.fill()});rr(-9,-26,18,30,8,'#ffd23f');rr(-6,-34,12,12,4,'#8a5a2b')},
 cake:(cn=1,T=0)=>{el(0,96,150,20,'rgba(40,40,60,.15)');rr(-130,10,260,84,20,lg(10,94,'#ffc2d6','#ff93b6'));rr(-92,-62,184,84,20,lg(-62,22,'#fff3d6','#ffdc9a'));for(let i=0;i<7;i++)el(-108+i*36,18,20,17,'#fff');for(let i=0;i<5;i++)el(-72+i*36,-56,20,16,'#ff6f8e');for(let i=0;i<6;i++)ci(-100+i*40,64,8,['#5cc2ff','#ffe04a','#7fe3a3'][i%3]);for(const q of[-48,0,48]){rr(q-6,-112,12,48,4,'#5cc2ff');if(cn){el(q,-126-S(T*13+q)*2,9,16,'#ffb02e');el(q,-122,4,8,'#fff3a0')}}},
 glass:(col)=>{c.beginPath();c.moveTo(-48,-70);c.lineTo(48,-70);c.lineTo(36,70);c.lineTo(-36,70);c.closePath();c.fillStyle='rgba(255,255,255,.55)';c.fill();c.beginPath();c.moveTo(-44,-44);c.lineTo(44,-44);c.lineTo(34,64);c.lineTo(-34,64);c.closePath();c.fillStyle=col;c.fill();at(26,-84,1,.3,()=>rr(-6,-60,12,110,5,'#ff7d9c'));rr(-34,-60,10,100,5,'rgba(255,255,255,.55)')},
 splat:(i=0)=>{const k=['#ffffff','#ffc2d6','#fff0cc'][i%3],d=['#e6e2f5','#ff9dbd','#f7d08f'][i%3];const sh=(o,f)=>{ci(0,o,42,f);for(let q=0;q<9;q++){const a=q*.7+i;ci(C(a)*40,S(a)*34+o,13+rnd(q+i*4)*12,f)}for(const[x,h]of[[-26,30],[6,50],[32,24]]){rr(x-9,o,18,40+h,9,f)}};sh(5,d);sh(0,k);ci(4,-14,12,'#ff6f8e');for(let q=0;q<5;q++)at(-28+q*14,6+(q%2)*14,1,q,()=>rr(-6,-2,12,5,2,['#5cc2ff','#ffe04a','#7fe3a3'][q%3]))},
 fly:(T,i)=>{const g=.6+.4*S(T*5+i*2);ci(0,0,44,'rgba(255,236,120,'+(.22*g)+')');ci(0,0,24,'rgba(255,240,140,'+(.45*g)+')');for(const q of[-1,1])el(q*9,-9,10,6,'rgba(255,255,255,.8)',q*.6+S(T*30+i)*.3);ball(0,0,9,12,'#fffbd0','#ffc93c')},
 hat:()=>{c.beginPath();c.moveTo(-44,20);c.lineTo(0,-84);c.lineTo(44,20);c.closePath();c.fillStyle=lg(-84,20,'#5cc2ff','#8d7bf2');c.fill();for(const[a,b]of[[-14,-2],[14,-10],[0,-38]])ci(a,b,7,'#ffe04a');ci(0,-86,14,'#ff7d9c')},
 bow:(k='#ff6f8e')=>{for(const q of[-1,1]){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(q*30,-34,q*52,-22);c.quadraticCurveTo(q*58,0,q*52,22);c.quadraticCurveTo(q*30,34,0,0);c.fillStyle=k;c.fill()}ci(0,0,13,'#ffe04a')},
};
function sil(fn,w,h,col,s=1){const o=createCanvas(w,h),keep=c;c=o.getContext('2d');c.lineCap=c.lineJoin='round';c.translate(w/2,h*.85);fn();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,w,h);c=keep;c.drawImage(o,-w/2,-h*.85)}
function tinted(fn,w,h,col,a){const o=createCanvas(w,h),keep=c;c=o.getContext('2d');c.lineCap=c.lineJoin='round';c.translate(w/2,h*.85);fn();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha=a;c.fillStyle=col;c.fillRect(0,0,w,h);c=keep;c.drawImage(o,-w/2,-h*.85)}
function rain(T,k){for(let i=0;i<110;i++){if(rnd(i+500)>k)continue;const u=(T*(1.1+rnd(i)*.5)+rnd(i+77))%1;c.globalAlpha=.85;dropl(250+rnd(i+200)*1400,lerp(-500,G+40+rnd(i)*120,u),9+rnd(i+9)*5);c.globalAlpha=1}}
const qm=(T,r,o,x,y,s=1)=>at(x,y+S(T*4)*10,back((T-t(r,o))/.35)*s,S(T*3)*.15,()=>tx('?',0,40,130,'#ffe04a','center',NAVY,26));
const EPS={};
