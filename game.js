'use strict';
// DARKSTICK ANIME - impact frame'li, gacha'lı, tırmanmalı anime platformer
(()=>{
const cv=document.getElementById('screen'),g=cv.getContext('2d'),VW=960,VH=540;
let sc=1,ox=0,oy=0,mx=0,my=0,mm=0;
function rs(){cv.width=innerWidth;cv.height=innerHeight;sc=Math.min(cv.width/VW,cv.height/VH);ox=(cv.width-VW*sc)/2;oy=(cv.height-VH*sc)/2}
addEventListener('resize',rs);rs();
const R=(a,b)=>a+Math.random()*(b-a),C=(v,a,b)=>Math.max(a,Math.min(b,v)),sg_=v=>v<0?-1:1;
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let S={xp:0,lv:1,chests:2,own:{0:1},sel:0,mv:.6,sv:.8,best:1};
try{Object.assign(S,JSON.parse(localStorage.getItem('dsSurv')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('dsSurv',JSON.stringify(S))}catch(e){}};
const KD={},PR={};
addEventListener('keydown',e=>{if(!KD[e.code])PR[e.code]=1;KD[e.code]=1;initA();if(e.code.startsWith('Arrow')||e.code=='Space'||e.code=='Tab')e.preventDefault()});
addEventListener('keyup',e=>KD[e.code]=0);
addEventListener('mousedown',()=>{PR.Click=1;KD.Click=1;initA()});addEventListener('mouseup',()=>KD.Click=0);
addEventListener('mousemove',e=>{mx=(e.clientX-ox)/sc;my=(e.clientY-oy)/sc;mm=1});
addEventListener('blur',()=>{for(const k in KD)KD[k]=0;if(scr=='play')scr='pause'});
const dn=(...c)=>c.some(k=>KD[k]),pr=(...c)=>c.some(k=>PR[k]);
// ---------------- SES + MÜZİK (sentezlenmiş, chiptune/Undertale tarzı)
let AC,mg,sgn,mus,nb;
function initA(){if(AC){if(AC.state=='suspended')AC.resume();return}
 AC=new AudioContext();mg=AC.createGain();mg.connect(AC.destination);mus=AC.createGain();sgn=AC.createGain();mus.connect(mg);sgn.connect(mg);
 nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;vol()}
function vol(){if(AC){mus.gain.value=S.mv*.55;sgn.gain.value=S.sv*.8}}
function tn(f,d,ty='square',v=.1,t=0,dest,f2){if(!AC)return;const T=AC.currentTime+t,o=AC.createOscillator(),gn=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);gn.gain.setValueAtTime(v,T);gn.gain.exponentialRampToValueAtTime(.001,T+d);o.connect(gn);gn.connect(dest||sgn);o.start(T);o.stop(T+d+.05)}
function nz(d,v,f,t=0,dest){if(!AC)return;const T=AC.currentTime+t,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=nb;fl.type='highpass';fl.frequency.value=f;gn.gain.setValueAtTime(v,T);gn.gain.exponentialRampToValueAtTime(.001,T+d);s.connect(fl);fl.connect(gn);gn.connect(dest||sgn);s.start(T);s.stop(T+d+.05)}
function sfx(n){if(!AC)return;({hit(){nz(.08,.2,1500);tn(300,.08,'square',.1,0,0,100)},big(){nz(.25,.4,500);tn(120,.3,'sawtooth',.25,0,0,40)},jump(){tn(300,.12,'square',.07,0,0,600)},dash(){nz(.15,.2,3000)},hurt(){tn(200,.3,'sawtooth',.2,0,0,50)},gem(){tn(900,.08,'triangle',.1);tn(1400,.1,'triangle',.1,.06)},ult(){tn(80,1,'sawtooth',.3,0,0,500);nz(.6,.3,300)},ui(){tn(700,.05,'square',.07)},ok(){tn(500,.07,'square',.1);tn(800,.1,'square',.1,.07)},chest(){[523,659,784,1047,1319,1568].forEach((f,i)=>tn(f,.5,'triangle',.12,i*.08));nz(.5,.3,4000)},lv(){[523,659,784,1047].forEach((f,i)=>tn(f,.2,'square',.07,i*.07))},boing(){tn(200,.3,'sine',.25,0,0,900)},swing(){nz(.08,.1,3500)}})[n]()}
const mf=n=>440*Math.pow(2,(n-69)/12);
function mkTh(o){const r=rng(o.seed),sc=o.m?[0,3,5,7,10,12,15,17]:[0,2,4,7,9,12,14,16];let i=3;const mk=()=>{const a=[];for(let k=0;k<8;k++){i=C(i+Math.floor(R(-2,3)),0,7);a.push(r()<.3?-1:i)}return a};const A=mk(),B=mk();o.sc=sc;o.mel=[...A,...A,...A,...B];o.prog=o.m?[0,-4,-2,-5]:[0,-3,-7,-5];return o}
const TH=[
 {n:'SAKURA DUSK',a:'#2a1040',b:'#ff9ac0',p:'#4a2058',e:'#ff7ab8',bpm:96,root:62,m:0,pt:'petal',sun:'#fff3c4',seed:1},
 {n:'NEON CITY',a:'#050520',b:'#3a1a8a',p:'#15153f',e:'#00f0ff',bpm:116,root:57,m:1,pt:'rain',sun:'#f0f',seed:2},
 {n:'FROZEN PEAK',a:'#0a2a50',b:'#bfe8ff',p:'#2f5f8f',e:'#ffffff',bpm:104,root:64,m:0,pt:'snow',sun:'#fff',seed:3},
 {n:'LAVA TEMPLE',a:'#200404',b:'#ff5a1a',p:'#3a140c',e:'#ffc400',bpm:124,root:59,m:1,pt:'ember',sun:'#f33',seed:4},
 {n:'VOID SKY',a:'#000010',b:'#40206a',p:'#1c0e3a',e:'#c8a0ff',bpm:108,root:60,m:1,pt:'star',sun:'#a0f',seed:5}].map(mkTh);
const MENU=mkTh({bpm:70,root:60,m:0,menu:1,seed:9});
let mt,ms=0,mT=0;
function music(th){if(!AC)return;if(th!==mt){mt=th;ms=0;mT=AC.currentTime+.15}
 const sd=60/th.bpm/2;
 while(mT<AC.currentTime+.25){const t=mT-AC.currentTime,s=ms%32,b=s>>3,ch=th.root+th.prog[b],ci=th.m?[0,3,7]:[0,4,7];
  if(s%4==0)tn(mf(ch-12),sd*3.6,'triangle',.26,t,mus);
  if(!th.menu||s%2==0)tn(mf(ch+ci[s%3]+12),sd*.8,'square',.03,t,mus);
  const mi=th.mel[s];if(mi>=0)tn(mf(ch+th.sc[mi]+12),sd*(th.menu?2.5:1.4),th.menu?'triangle':'square',th.menu?.12:.05,t,mus);
  if(!th.menu){if(s%4==0)tn(160,.12,'sine',.3,t,mus,40);if(s%8==4)nz(.12,.12,2500,t,mus);if(s%2==1)nz(.03,.04,8000,t,mus)}
  mT+=sd;ms++}}
// ---------------- KARAKTERLER (orijinal, arketip-esinli - isimleri/gorunumleri CH tablosundan degistirebilirsin)
const CH=[
 {n:'HAYATE',r:1,hair:'#ffd23a',hs:'spike',eye:'#4af',cl:'#ff8a1e',tr:'#1b2a6a',col:'#ff9a3a',acc:['band','mark'],w:'proj',u:'RASEN-DAMA',d:'Dev girdap kuresi ilerler ve patlar'},
 {n:'SAKURA',r:1,hair:'#ff9ac8',hs:'long',eye:'#5e5',cl:'#fff',tr:'#e04a80',col:'#f8a',acc:[],w:'orbit',u:'HANAFUBUKI',d:'Dusmani kovalayan petal firtinasi'},
 {n:'RIN',r:1,hair:'#e22',hs:'tail',eye:'#fb0',cl:'#c22',tr:'#ffcf4a',col:'#f63',acc:[],w:'aura',u:'HIEN BAKUHA',d:'Etrafta uc katli alev patlamasi'},
 {n:'KURO',r:2,hair:'#15152a',hs:'spike',eye:'#f22',cl:'#1d2450',tr:'#ccd',col:'#a6f',acc:['cape'],w:'bolt',u:'KARA SIMSEK',d:'Yildirim yagmuru'},
 {n:'ICHIGA',r:2,hair:'#ff9a2e',hs:'spike',eye:'#c80',cl:'#111',tr:'#e22',col:'#f50',acc:['sword'],w:'slash',u:'GETSUGA',d:'Dev kara kilic dalgasi'},
 {n:'LUNA',r:2,hair:'#aef',hs:'long',eye:'#fff',cl:'#5a6aff',tr:'#fff',col:'#9cf',acc:[],w:'proj',u:'MOONFALL',d:'Gokten ay isinlari yagar'},
 {n:'MUGEN',r:3,hair:'#f4f8ff',hs:'spike',eye:'#7df',cl:'#1a1f3a',tr:'#7df',col:'#6df',acc:['blind'],w:'aura',u:'HOLLOW PURPLE',d:'Her seyi silen dev mor isin'},
 {n:'RYOMEN',r:3,hair:'#ff8aa8',hs:'short',eye:'#d22',cl:'#f4f0e8',tr:'#222',col:'#f33',acc:['mark'],w:'slash',u:'DISMANTLE',d:'Etrafta sayisiz kesik'},
 {n:'ITARU',r:3,hair:'#1a1020',hs:'tail',eye:'#f22',cl:'#111',tr:'#c22',col:'#f33',acc:['cape'],w:'orbit',u:'KARA ALEV',d:'Sondurulemez kara alev alani'},
 {n:'ZERO',r:3,hair:'#ddd',hs:'long',eye:'#f0f',cl:'#9a6aff',tr:'#fff',col:'#c8f',acc:[],w:'bolt',u:'THE WORLD',d:'Zamani durdurur, hasar x2'},
 {n:'JIN-U',r:4,hair:'#101018',hs:'short',eye:'#a6f',cl:'#14101e',tr:'#6a3aff',col:'#8a4aff',acc:['cape'],w:'orbit',u:'ARISE',d:'Golge ordusu 9 sn savasir'},
 {n:'YHARU',r:4,hair:'#e8e0c0',hs:'long',eye:'#fe6',cl:'#f4f0e0',tr:'#fe6',col:'#fe6',acc:['cape','crown'],w:'proj',u:'ALMIGHTY',d:'Donen kutsal isin carkı'}];
const RC=['','#9ab','#6f9','#c6f','#fc3'];
const stars=n=>'★'.repeat(n);
function P(pts,fill,sil){g.fillStyle=fill;g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fill();if(!sil){g.strokeStyle='rgba(10,5,20,.85)';g.lineWidth=1.8;g.stroke()}}
function Ln(x1,y1,x2,y2,w,col,sil){if(!sil){g.strokeStyle='rgba(10,5,20,.85)';g.lineWidth=w+3;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function fig(x,y,ci,f,o,k,sil){o=o||{};k=(k||1)*.92;const c=CH[ci],run=o.run||0,at=o.at||0,air=o.air,tt=gt,ac=c.acc,
 bob=Math.sin(tt*14)*run*2.5,sw=Math.sin(tt*14)*run*12,cl=sil||c.cl,tr=sil||c.tr,hr=sil||c.hair,sk=sil||'#f4d2b8',gl=sil||c.col;
 g.save();g.translate(x,y);
 if(!sil&&!o.ns){g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,0,22*k*(1-(o.z||0)/300),7*k,0,0,7);g.fill()}
 g.translate(0,-(o.z||0));g.scale(f*k,k);g.lineCap='round';g.lineJoin='round';
 if(!sil&&c.r>=3){g.globalAlpha=.25+.1*Math.sin(tt*4);g.fillStyle=gl;g.beginPath();g.ellipse(0,-42,34,52,0,0,7);g.fill();g.globalAlpha=1}
 if(ac.includes('cape'))P([-4,-54+bob,-16-run*10,-40+bob,-30-run*14,-8+Math.sin(tt*8)*6,-8,-14,6,-52],sil||tr,sil);
 Ln(-1,-52+bob,-12-sw*.4,-36+bob,6,cl,sil);
 Ln(-2,-32+bob,-sw-(air?8:0),-2,7,sil||'#1a1a28',sil);
 P([-10,-30+bob,10,-30+bob,15+run*3,-12+bob,-15-run*3,-12+bob],cl,sil);
 P([-11,-54+bob,11,-54+bob,10,-30+bob,-10,-30+bob],cl,sil);
 if(!sil){g.fillStyle=tr;g.fillRect(-10,-33+bob,20,4);g.fillRect(-5,-54+bob,10,3);g.globalAlpha=.2;g.fillStyle='#fff';g.fillRect(-9,-52+bob,5,20);g.globalAlpha=1}
 Ln(2,-32+bob,sw+(air?8:0),-2,7,sil||'#1a1a28',sil);
 if(ac.includes('sword')&&!at)P([-12,-64,8,-30,12,-34,-6,-68],sil||'#cde',sil);
 const hx=at>0?16+at*22:10+sw*.3,hy=at>0?-46:-36+bob;
 Ln(3,-52+bob,hx,hy,6,cl,sil);
 g.fillStyle=sk;g.beginPath();g.arc(hx,hy,3.6,0,7);g.fill();
 if(at>0){if(ac.includes('sword')){g.save();g.translate(hx,hy);g.rotate(-1.1+at*2);P([0,-4,64,-3,72,0,64,3,0,4],sil||'#e8f4ff',sil);g.restore()}else if(!sil){g.fillStyle='#fff';g.globalAlpha=.8;g.beginPath();g.arc(hx+8,hy,9,0,7);g.fill();g.globalAlpha=1}}
 const hy0=-62+bob;
 g.fillStyle=hr;const hs=c.hs;
 if(hs=='long')P([-11,hy0-6,-17,hy0+18,-13,hy0+34,-5,hy0+22,3,hy0+10],hr,sil);
 if(hs=='tail')P([-9,hy0-8,-26,hy0-10,-34,hy0+10,-22,hy0+2,-12,hy0],hr,sil);
 if(hs=='spike'||hs=='long'||hs=='tail')P([-11,hy0-4,-24,hy0+2,-16,hy0-10,-27,hy0-22,-9,hy0-16,-7,hy0-34,1,hy0-18,11,hy0-32,13,hy0-14,24,hy0-20,15,hy0-4,12,hy0+4],hr,sil);
 else P([-12,hy0,-11,hy0-14,2,hy0-22,14,hy0-14,13,hy0+2],hr,sil);
 P([-5,hy0+6,-3,hy0+10,0,hy0+6,3,hy0+10,5,hy0+6,5,hy0+14,-5,hy0+14],sk,sil);
 g.fillStyle=sk;g.beginPath();g.arc(0,hy0,10.5,0,7);g.fill();if(!sil){g.strokeStyle='rgba(10,5,20,.85)';g.lineWidth=1.6;g.stroke();g.fillStyle='rgba(120,60,60,.18)';g.beginPath();g.arc(-2,hy0+2,9,.2,2.9);g.fill()}
 P(hs=='short'?[-12,hy0-2,-10,hy0-14,3,hy0-17,13,hy0-9,12,hy0-2,7,hy0-8,3,hy0-1,-1,hy0-8,-5,hy0-1,-9,hy0-8]:[-11,hy0-3,-2,hy0-16,13,hy0-5,9,hy0+4,4,hy0-5,0,hy0+4,-4,hy0-5,-9,hy0+4],hr,sil);
 if(!sil){if(ac.includes('blind')){P([-11,hy0-2,12,hy0-2,12,hy0+5,-11,hy0+5],'#0a0a12');}else{g.fillStyle=c.eye;g.shadowColor=c.eye;g.shadowBlur=c.r>=3?8:0;g.beginPath();g.ellipse(5,hy0+1.5,3.3,4.2,0,0,7);g.fill();g.shadowBlur=0;g.fillStyle='#fff';g.beginPath();g.arc(6,hy0-.5,1.4,0,7);g.fill()}
  if(ac.includes('mark')){g.strokeStyle=c.col;g.lineWidth=1.4;g.beginPath();g.moveTo(3,hy0+6);g.lineTo(10,hy0+7);g.moveTo(3,hy0+8);g.lineTo(10,hy0+10);g.stroke()}
  if(ac.includes('band')){g.fillStyle='#223';g.fillRect(-11,hy0-8,23,4);g.fillStyle='#cde';g.fillRect(0,hy0-8,9,4)}
  if(ac.includes('crown')){g.fillStyle='#fd4';g.beginPath();g.moveTo(-8,hy0-14);g.lineTo(-6,hy0-24);g.lineTo(-2,hy0-16);g.lineTo(2,hy0-26);g.lineTo(6,hy0-16);g.lineTo(9,hy0-22);g.lineTo(10,hy0-14);g.fill()}}
 g.restore()}
const F=s=>`${s}px Impact,"Arial Black",sans-serif`;
function T(s,x,y,z,c,a,o){g.font=F(z||24);g.textAlign=a||'center';g.textBaseline='middle';if(o){g.lineWidth=o;g.strokeStyle='#000';g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=c||'#fff';g.fillText(s,x,y)}
function rays(cx,cy,col,t,n){g.fillStyle=col;for(let i=0;i<(n||70);i++){const a=(i*2.399+Math.floor(t*24)*.7)%6.283,w=.012+((i*7919)%10)/700,r=40+((i*131)%80);g.beginPath();g.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.lineTo(cx+Math.cos(a-w)*1400,cy+Math.sin(a-w)*1400);g.lineTo(cx+Math.cos(a+w)*1400,cy+Math.sin(a+w)*1400);g.fill()}}
function bg(th,cx,cy){const gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,th.a);gr.addColorStop(1,th.b);g.fillStyle=gr;g.fillRect(0,0,VW,VH);
 g.fillStyle=th.sun;g.globalAlpha=.9;g.beginPath();g.arc(700,170,80,0,7);g.fill();g.globalAlpha=.15;g.beginPath();g.arc(700,170,130,0,7);g.fill();g.globalAlpha=1;
 for(let k=0;k<3;k++){g.fillStyle=th.p;g.globalAlpha=.35+k*.25;g.beginPath();g.moveTo(0,VH);const off=cx*(.05+k*.08),oyv=cy*(.03+k*.04);
  for(let x=0;x<=VW+20;x+=20){const X=x+off;g.lineTo(x,VH-70-k*45+oyv*.5-(Math.sin(X*.006+k*3)*40+Math.sin(X*.017+k)*18)-(th.pt=='rain'?Math.abs(Math.sin(X*.02+k))*90:0))}
  g.lineTo(VW,VH);g.fill()}g.globalAlpha=1;
 for(const q of bgp){const t=th.pt;let X=q.x,Y=q.y;g.fillStyle=t=='rain'?'#8ff':t=='ember'?'#fa3':t=='star'?'#fff':t=='petal'?'#ffc0dc':'#fff';
  if(t=='rain'){q.y+=14*q.s;q.x-=2;g.fillRect(X,Y,1.5,14)}else if(t=='star'){g.globalAlpha=.4+.6*Math.abs(Math.sin(gt*2+X));g.fillRect(X,Y,2*q.s,2*q.s);g.globalAlpha=1}
  else if(t=='ember'){q.y-=40*q.s*.016;q.x+=Math.sin(gt+Y*.05)*.5;g.fillRect(X,Y,3,3)}else{q.y+=(t=='snow'?30:45)*q.s*.016;q.x+=Math.sin(gt+Y*.03)*.6+.4;g.beginPath();g.ellipse(X,Y,t=='snow'?3:5,3,gt+X,0,7);g.fill()}
  if(q.y>VH)q.y=-5;if(q.y<-5)q.y=VH;if(q.x>VW)q.x=0;if(q.x<0)q.x=VW}}
function drawImp(){if(!imp)return;const k=imp.t/imp.d,fr=Math.floor((1-k)*imp.d*50)%2;g.fillStyle=fr?'#000':'#fff';g.fillRect(0,0,VW,VH);rays(imp.x,imp.y,fr?'#fff':'#000',gt,90)}
function drawCut(){const t=cut.t,c=CH[cut.ci];
 if(t<.12){g.fillStyle='#fff';g.fillRect(0,0,VW,VH);return}
 if(t<.42){const fr=Math.floor((t-.12)/.07)%2;g.fillStyle=fr?'#000':'#fff';g.fillRect(0,0,VW,VH);rays(VW/2,VH/2,fr?'#fff':'#000',gt,100);
  g.fillStyle=fr?'#fff':'#000';g.beginPath();g.ellipse(VW/2,VH/2,260,90,0,0,7);g.fill();g.fillStyle=fr?'#000':c.eye;g.beginPath();g.ellipse(VW/2,VH/2,70,86,0,0,7);g.fill();g.fillStyle=fr?'#fff':'#fff';g.beginPath();g.arc(VW/2+24,VH/2-26,18,0,7);g.fill();return}
 const k=Math.min(1,(t-.42)*6);g.fillStyle='#000';g.fillRect(0,0,VW,VH);g.save();g.translate(VW/2,VH/2);g.rotate(-.18);g.fillStyle=c.col;g.fillRect(-900,-150*k,1800,300*k);
 g.fillStyle='#fff';for(let i=-9;i<10;i++)g.fillRect(i*110+((t*900)%110),-150*k,26,300*k);g.restore();
 rays(250,300,'rgba(255,255,255,.5)',gt,50);fig(250+(1-k)*-300,500,cut.ci,1,{at:.7},5.2);
 T(c.u,VW-40+(1-k)*500,230,64,'#fff','right',12);T(c.n+'  ·  '+stars(S.own[cut.ci]||1),VW-40+(1-k)*500,300,32,c.col,'right',8)}
function box(){g.fillStyle='rgba(0,0,0,.7)';g.fillRect(0,0,VW,VH)}
function menu(list,y0,gap,x){let go=0;list.forEach((s,i)=>{const y=y0+i*gap;if(mm&&Math.abs(my-y)<gap/2&&Math.abs(mx-(x||VW/2))<230)sel=i;
  if(pr('Click')&&i==sel&&Math.abs(my-y)<gap/2&&Math.abs(mx-(x||VW/2))<230)go=1;
  T((i==sel?'► ':'')+s,x||VW/2,y,i==sel?40:32,i==sel?'#fe6':'#fff','center',7)});
 if(pr('KeyS','ArrowDown')){sel=(sel+1)%list.length;sfx('ui')}if(pr('KeyW','ArrowUp')){sel=(sel+list.length-1)%list.length;sfx('ui')}
 if(pr('Enter','Space'))go=1;if(go)sfx('ok');return go}
function roll(){const r=Math.random()*100,rar=r<8?4:r<25?3:r<55?2:1,pool=CH.map((c,i)=>i).filter(i=>CH[i].r==rar);return pool[Math.floor(Math.random()*pool.length)]}
function chestG(x,y,s,open,shk){g.save();g.translate(x+(shk?R(-shk,shk):0),y);g.scale(s,s);g.fillStyle='#6b3b1a';g.fillRect(-60,-50,120,50);g.fillStyle='#ffcf4a';g.fillRect(-60,-34,120,8);g.fillRect(-8,-40,16,22);g.fillStyle='#8a4b22';g.beginPath();g.moveTo(-60,-50);g.quadraticCurveTo(0,-110-(open?70:0),60,-50);g.fill();g.restore()}
// ---------------- OYUN
let scr='menu',sel=0,gt=0,hs=0,sh=0,imp=null,cut=null,back='menu',gc={ph:0,t:0,res:0,nw:0},pr0=0,G=null,cam={x:0,y:0},bgp=[],lu=null;
for(let i=0;i<70;i++)bgp.push({x:R(0,VW),y:R(0,VH),s:R(.5,1.5)});
const TS=110,hsh=(a,b)=>{let h=a*374761393+b*668265263;h=(h^(h>>13))*1274126177;return((h^(h>>16))>>>0)/4294967296};
function flash(d,x,y){imp={t:d,d,x:x==null?VW/2:x,y:y==null?VH/2:y}}
function pf(x,y,n,c,sp,life){for(let i=0;i<n;i++){const a=R(0,6.3),s=R(.2,1)*sp;G.pt.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:life||.5,m:life||.5,c})}}
function Z(o){G.z.push(Object.assign({t:0,life:.5,dl:0,hit:new Set(),dmg:5,s:'c',r:0,gr:0,vx:0,vy:0,a:0,len:0,gl:0,w:0,spin:0,col:'#fff',v:'circ',lh:0,lt:0},o))}
const need=l=>8+l*7;
function startRun(){const th=TH[(S.runs||0)%5],c=CH[S.sel];S.runs=(S.runs||0)+1;save();
 G={th,t:0,p:{x:0,y:0,z:0,vz:0,f:1,fx:1,fy:0,dx:1,dy:0,hp:110,mhp:110,inv:0,dash:0,dcd:0,xp:0,lv:1,en:0,kills:0,at:0,st:{dmg:1,rate:1,area:1,proj:0,mag:1,reg:0,crit:.06,spd:1},wp:[{k:c.w,l:1,cd:.3,a:0}]},
  E:[],S1:[],EB:[],gm:[],z:[],pt:[],fl:[],sp:0,fz:0,el:40,chests:0,boss:0,msg:0,rew:0};
 scr='play';cut=null;imp=null;mt=null;cam.x=0;cam.y=0;lu=null}
function endRun(win){const r=Math.floor(G.t/90)+G.chests+(win?2:0);G.rew=r;S.chests+=r;S.best=Math.max(S.best,Math.floor(G.t));save();scr=win?'win':'over';sel=0;flash(.15)}
const ED={g:{hp:12,sp:62,r:13,dmg:8,xp:1},b:{hp:7,sp:112,r:11,dmg:6,xp:1},t:{hp:70,sp:44,r:23,dmg:15,xp:5},h:{hp:20,sp:52,r:14,dmg:7,xp:3,rng:1}};
function spawn(t,el,boss){const p=G.p,a=R(0,6.28),D=ED[t]||ED.g,k=1+G.t/50,m=boss?90:el?14:1;
 G.E.push({t:boss?'x':t,boss,x:p.x+Math.cos(a)*600,y:p.y+Math.sin(a)*430,hp:D.hp*k*m,mhp:D.hp*k*m,sp:D.sp*(boss?.8:1)*R(.9,1.1),r:D.r*(boss?3:el?1.8:1),dmg:D.dmg*(el||boss?1.5:1),xp:D.xp*(boss?60:el?8:1),el,fl:0,kx:0,ky:0,cd:R(1,2.5),ph:R(0,6),rng:D.rng})}
function nearest(x,y,r){let b=null,bd=r||1e9;for(const e of G.E){const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;b=e}}return b}
function hurtE(e,d,kb,big,ang){const st=G.p.st;if(Math.random()<st.crit){d*=2;big=1}if(G.fz>0)d*=2;e.hp-=d;e.fl=.1;if(kb&&!e.boss){e.kx+=Math.cos(ang||0)*kb;e.ky+=Math.sin(ang||0)*kb}
 G.p.en=Math.min(100,G.p.en+.35);pf(e.x,e.y,big?9:3,'#fff',220);G.fl.push({x:e.x+R(-8,8),y:e.y-e.r-8,t:.6,v:Math.round(d),c:big?'#fe6':'#fff'});sfx(big?'big':'hit');
 if(e.hp<=0&&!e.dead){e.dead=1;G.p.kills++;G.p.en=Math.min(100,G.p.en+(e.el||e.boss?25:1.2));G.gm.push({x:e.x,y:e.y,v:e.xp});
  if(e.el||e.boss){for(let i=0;i<8;i++)G.gm.push({x:e.x+R(-50,50),y:e.y+R(-50,50),v:e.xp/4});G.chests++;hs=.12;sh=16;flash(.1)}
  if(e.boss)endRun(1)}}
function hurtP(d){const p=G.p;if(p.inv>0||p.dash>0||p.z>22)return;p.hp-=d;p.inv=.55;sh=10;sfx('hurt');if(p.hp<=0)endRun(0)}
function wpns(dt){const p=G.p,st=p.st,col=CH[S.sel].col;for(const w of p.wp){w.cd-=dt;const L_=w.l;
 if(w.k=='proj'){if(w.cd<=0){const t=nearest(p.x,p.y,700);if(t){const n=1+(L_>>1)+st.proj,a0=Math.atan2(t.y-p.y,t.x-p.x);for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*.17;G.S1.push({x:p.x,y:p.y-20,vx:Math.cos(a)*640,vy:Math.sin(a)*640,dmg:7*(1+.35*L_)*st.dmg,pr:1+(L_>3?1:0),l:1.2,col,h:new Set()})}sfx('swing');w.cd=.55/st.rate}else w.cd=.1}}
 else if(w.k=='slash'){if(w.cd<=0){const t=nearest(p.x,p.y,340);if(t){const a=Math.atan2(t.y-p.y,t.x-p.x);Z({v:'slash',s:'r',x:p.x,y:p.y,a,len:140*st.area+L_*10,w:120*st.area,life:.15,dmg:14*(1+.4*L_)*st.dmg,col,follow:1});p.at=1;p.f=Math.cos(a)>=0?1:-1;sfx('swing');w.cd=.95/st.rate}else w.cd=.1}}
 else if(w.k=='aura'){w.vis=(90+L_*12)*st.area;if(w.cd<=0){w.cd=.45/st.rate;for(const e of G.E)if(Math.hypot(e.x-p.x,e.y-p.y)<w.vis+e.r)hurtE(e,5*(1+.4*L_)*st.dmg,60,0,Math.atan2(e.y-p.y,e.x-p.x))}}
 else if(w.k=='orbit'){w.a+=dt*3.2;const n=2+(L_>>1)+st.proj,R_=(85+L_*6)*st.area;w.pos=[];for(let i=0;i<n;i++){const a=w.a+i*6.283/n,x=p.x+Math.cos(a)*R_,y=p.y+Math.sin(a)*R_;w.pos.push([x,y]);for(const e of G.E)if(Math.hypot(e.x-x,e.y-y)<e.r+16&&(e.oc||0)<G.t){e.oc=G.t+.35;hurtE(e,8*(1+.4*L_)*st.dmg,100,0,a)}}}
 else if(w.k=='bolt'){if(w.cd<=0&&G.E.length){const n=1+(L_>>1)+st.proj;for(let i=0;i<n;i++){const t=G.E[Math.floor(Math.random()*G.E.length)];Z({v:'bolt',x:t.x,y:t.y,r:60*st.area,dl:.08+i*.1,life:.18,dmg:16*(1+.4*L_)*st.dmg,col:'#bdf'})}w.cd=1.4/st.rate}}}}
function hit(z,e){if(z.s=='c')return Math.hypot(e.x-z.x,e.y-z.y)<z.r+e.r;const ax=Math.cos(z.a),ay=Math.sin(z.a),t=C((e.x-z.x)*ax+(e.y-z.y)*ay,0,z.len);return Math.hypot(e.x-(z.x+ax*t),e.y-(z.y+ay*t))<z.w/2+e.r}
function updZ(dt){const p=G.p;for(const z of G.z){z.t+=dt;if(z.t<z.dl)continue;z.x+=z.vx*dt;z.y+=z.vy*dt;z.r+=z.gr*dt;z.len+=z.gl*dt;z.a+=z.spin*dt;if(z.follow){z.x=p.x;z.y=p.y}
 if(z.home){const b=nearest(z.x,z.y);if(b){const a=Math.atan2(b.y-z.y,b.x-z.x);z.vx+=(Math.cos(a)*600-z.vx)*Math.min(1,dt*5);z.vy+=(Math.sin(a)*600-z.vy)*Math.min(1,dt*5)}else{z.vx+=(p.x-z.x)*dt;z.vy+=(p.y-z.y)*dt}}
 if(z.lh&&z.t-z.lt>z.lh){z.hit.clear();z.lt=z.t}
 if(z.dmg>0)for(const e of G.E){if(e.dead||z.hit.has(e))continue;if(hit(z,e)){z.hit.add(e);hurtE(e,z.dmg,160,1,Math.atan2(e.y-z.y,e.x-z.x));if(z.one)z.life=0}}
 if(z.t>=z.life+z.dl){z.dead=1;if(z.end)z.end(z)}}
 G.z=G.z.filter(z=>!z.dead)}
const ULT=[
 (p,m)=>Z({v:'sph',x:p.x+p.fx*80,y:p.y+p.fy*80,r:50,gr:60,vx:p.fx*230,vy:p.fy*230,life:1.4,lh:.1,dmg:3*m,col:'#4af',end:z=>Z({v:'circ',x:z.x,y:z.y,r:30,gr:1100,life:.35,dmg:16*m,col:'#7cf'})}),
 (p,m)=>{for(let i=0;i<18;i++)Z({v:'petal',r:16,x:p.x,y:p.y,vx:R(-500,500),vy:R(-500,500),dl:i*.04,life:2.4,dmg:4*m,home:1,one:1,col:'#f8a'})},
 (p,m)=>{for(let i=0;i<3;i++)Z({v:'circ',x:p.x,y:p.y,r:20,gr:620+i*160,life:.45,dl:i*.14,dmg:8*m,col:i%2?'#fc4':'#f63'})},
 (p,m)=>{for(let i=0;i<14;i++){const t=G.E[Math.floor(Math.random()*G.E.length)],a=R(0,6.28);Z({v:'bolt',x:t?t.x:p.x+Math.cos(a)*250,y:t?t.y:p.y+Math.sin(a)*250,r:75,dl:.1+i*.07,life:.2,dmg:12*m,col:'#c9f'})}},
 (p,m)=>{const a=Math.atan2(p.fy,p.fx);Z({v:'wave',s:'r',x:p.x,y:p.y,a,len:150,gl:2800,w:170,life:.6,dmg:16*m,col:'#f40'});Z({v:'wave',s:'r',x:p.x,y:p.y,a,len:150,gl:2400,w:110,life:.6,dl:.12,dmg:10*m,col:'#fc4'})},
 (p,m)=>{for(let i=0;i<12;i++){const t=G.E[Math.floor(Math.random()*G.E.length)],a=R(0,6.28);Z({v:'bolt',x:t?t.x:p.x+Math.cos(a)*300,y:t?t.y:p.y+Math.sin(a)*300,r:80,dl:.15+i*.08,life:.2,dmg:11*m,col:'#9cf'})}},
 (p,m)=>Z({v:'beam',s:'r',x:p.x,y:p.y,a:Math.atan2(p.fy,p.fx),len:1600,w:190,dl:.4,life:.9,lh:.15,dmg:8*m,col:'#b4f'}),
 (p,m)=>{for(let i=0;i<22;i++)Z({v:'beam',s:'r',x:p.x,y:p.y,a:R(0,6.28),len:420,w:46,dl:i*.035,life:.1,dmg:11*m,follow:1,col:'#f33'})},
 (p,m)=>Z({v:'flame',r:300,follow:1,life:5,lh:.25,dmg:2.8*m,col:'#a22'}),
 (p,m)=>{G.fz=5;Z({v:'circ',x:p.x,y:p.y,r:10,gr:1800,life:.6,dmg:0,col:'#c8f'})},
 (p,m)=>{for(let i=0;i<7;i++)Z({v:'shade',r:18,x:p.x,y:p.y,vx:R(-300,300),vy:R(-300,300),life:9,lh:.3,dmg:4*m,home:1,col:'#8a4aff'});Z({v:'circ',x:p.x,y:p.y,r:10,gr:1400,life:.5,dmg:0,col:'#6a3aff'})},
 (p,m)=>{for(let i=0;i<4;i++)Z({v:'beam',s:'r',x:p.x,y:p.y,a:i*1.5708,len:1000,w:80,spin:1.7,follow:1,life:2.4,lh:.12,dmg:5*m,col:'#fe6'})}];
function cards(){const p=G.p,pool=[],W={proj:['KUNAI','Otomatik mermi'],orbit:['ORBIT','Etrafta donen bicaklar'],aura:['AURA','Etrafi yakan halka'],slash:['KILIC','Kesici hamle'],bolt:['SIMSEK','Rastgele yildirim']};
 for(const k in W){const w=p.wp.find(x=>x.k==k);if(w)pool.push({n:W[k][0]+' LV'+(w.l+1),d:'Guclenir',f:()=>w.l++,c:'#fe6'});else if(p.wp.length<4)pool.push({n:'YENI: '+W[k][0],d:W[k][1],f:()=>p.wp.push({k,l:1,cd:.2,a:0}),c:'#6f9'})}
 const A=[['GUC','Hasar +20%',s=>s.dmg*=1.2],['HIZ','Saldiri hizi +15%',s=>s.rate*=1.15],['ALAN','Saldiri alani +15%',s=>s.area*=1.15],['COKLU','+1 mermi/bicak',s=>s.proj++],['CEVIKLIK','Hareket +10%',s=>s.spd*=1.1],['MIKNATIS','Cekim alani +40%',s=>s.mag*=1.4],['YENILENME','+1.5 HP/sn',s=>s.reg+=1.5],['KRITIK','Kritik sansi +8%',s=>s.crit+=.08]];
 for(const a of A)pool.push({n:a[0],d:a[1],f:()=>a[2](p.st),c:'#9cf'});pool.push({n:'CAN',d:'+30 max HP ve iyilesme',f:()=>{p.mhp+=30;p.hp=p.mhp},c:'#f66'});
 const o=[];while(o.length<3&&pool.length)o.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);return o}
function upd(dt){const p=G.p,st=p.st;G.t+=dt;if(G.fz>0)G.fz-=dt;p.inv-=dt;p.dcd-=dt;p.at=Math.max(0,p.at-dt*4);
 const ix=(dn('KeyD','ArrowRight')?1:0)-(dn('KeyA','ArrowLeft')?1:0),iy=(dn('KeyS','ArrowDown')?1:0)-(dn('KeyW','ArrowUp')?1:0),l=Math.hypot(ix,iy);
 if(l){p.fx=p.dx=ix/l;p.fy=p.dy=iy/l;if(ix)p.f=ix>0?1:-1}
 if(p.dash>0){p.dash-=dt;p.x+=p.dx*640*dt;p.y+=p.dy*640*dt;G.pt.push({x:p.x,y:p.y-20,vx:0,vy:0,l:.3,m:.3,c:CH[S.sel].col})}else if(l){p.x+=ix/l*250*st.spd*dt;p.y+=iy/l*250*st.spd*dt}
 if(pr('KeyK','ShiftLeft','Click')&&p.dcd<=0&&(l||p.dash<=0)){p.dash=.17;p.dcd=1;p.inv=.25;sfx('dash')}
 if(pr('Space')&&p.z<=.5){p.vz=470;sfx('jump')}
 const wz=p.z>0||p.vz>0;p.vz-=1500*dt;p.z+=p.vz*dt;if(p.z<=0){if(wz&&p.vz<-300){Z({v:'circ',x:p.x,y:p.y,r:20,gr:420,life:.2,dmg:12*st.dmg,col:'#fff'});sh=Math.max(sh,6);sfx('big')}p.z=0;p.vz=0}
 p.hp=Math.min(p.mhp,p.hp+st.reg*dt);
 if(pr('KeyQ','KeyL','KeyE')&&p.en>=100){p.en=0;cut={t:0,ci:S.sel};sfx('ult');return}
 wpns(dt);
 G.sp-=dt;if(G.sp<=0&&G.E.length<300){G.sp=Math.max(.1,.65-G.t/280);const n=1+Math.floor(G.t/35);for(let i=0;i<n;i++){const r=Math.random(),t=G.t;spawn(t<20||r<.5?'g':r<.72?'b':t>80&&r<.86?'t':t>50?'h':'g')}}
 G.el-=dt;if(G.el<=0){G.el=50;spawn(Math.random()<.5?'t':'h',1);G.msg=2.5}
 if(G.t>=300&&!G.boss){G.boss=1;spawn('g',0,1);G.msg=3;flash(.2);sfx('ult')}
 const gr={};for(const e of G.E){const k=Math.floor(e.x/36)+','+Math.floor(e.y/36);(gr[k]=gr[k]||[]).push(e)}
 for(const e of G.E){if(e.fl>0)e.fl-=dt;if(G.fz>0)continue;const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;let sp=e.sp;
  if(e.rng){if(d<250)sp=-e.sp*.7;else if(d<330)sp=0}
  e.x+=(dx/d*sp+e.kx)*dt;e.y+=(dy/d*sp+e.ky)*dt;e.kx*=.9;e.ky*=.9;
  const c=gr[Math.floor(e.x/36)+','+Math.floor(e.y/36)];if(c&&!e.boss)for(const o of c)if(o!==e&&!o.boss){const ox=e.x-o.x,oy=e.y-o.y,od=Math.hypot(ox,oy)||1,mn=(e.r+o.r)*.8;if(od<mn){e.x+=ox/od*60*dt;e.y+=oy/od*60*dt}}
  e.cd-=dt;if(e.rng&&e.cd<=0&&d<540){e.cd=2.2;G.EB.push({x:e.x,y:e.y,vx:dx/d*230,vy:dy/d*230,l:5})}
  if(e.boss&&e.cd<=0){e.cd=2.4;const n=18,o=R(0,6);for(let i=0;i<n;i++){const a=o+i*6.283/n;G.EB.push({x:e.x,y:e.y,vx:Math.cos(a)*220,vy:Math.sin(a)*220,l:6})}for(let i=0;i<4;i++)spawn('g')}
  if(d<e.r+13&&e.cd!==-9)hurtP(e.dmg)}
 G.E=G.E.filter(e=>!e.dead);
 for(const s of G.S1){s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;for(const e of G.E){if(s.l<=0)break;if(e.dead||s.h.has(e))continue;if(Math.hypot(e.x-s.x,e.y-s.y)<e.r+8){s.h.add(e);hurtE(e,s.dmg,120,0,Math.atan2(s.vy,s.vx));if(--s.pr<=0)s.l=0}}}
 G.S1=G.S1.filter(s=>s.l>0);
 for(const b of G.EB){b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(Math.hypot(b.x-p.x,b.y-p.y)<18){b.l=0;hurtP(9)}}G.EB=G.EB.filter(b=>b.l>0);
 for(const m of G.gm){const d=Math.hypot(p.x-m.x,p.y-m.y);if(d<110*st.mag||m.f){m.f=1;m.x+=(p.x-m.x)/d*Math.max(380,d*5)*dt;m.y+=(p.y-m.y)/d*Math.max(380,d*5)*dt}if(d<18){m.d=1;p.xp+=m.v;sfx('gem')}}
 G.gm=G.gm.filter(m=>!m.d);
 if(p.xp>=need(p.lv)){p.xp-=need(p.lv);p.lv++;lu=cards();scr='lvl';sel=0;sfx('lv');flash(.08)}
 updZ(dt);
 for(const q of G.pt){q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt}G.pt=G.pt.filter(q=>q.l>0);
 for(const f of G.fl){f.y-=45*dt;f.t-=dt}G.fl=G.fl.filter(f=>f.t>0);G.msg=Math.max(0,G.msg-dt);
 cam.x+=(p.x-cam.x)*Math.min(1,dt*8);cam.y+=(p.y-cam.y)*Math.min(1,dt*8);sh*=.88}
// ---- cizim
function sx(x){return x-cam.x+VW/2+R(-sh,sh)*.0}
function eDraw(e){const X=e.x-cam.x+VW/2,Y=e.y-cam.y+VH/2,r=e.r,w=e.fl>0,th=G.th,bob=Math.sin(gt*8+e.ph)*2;
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(X,Y+r*.8,r*1.1,r*.35,0,0,7);g.fill();
 if(e.el||e.boss){g.fillStyle=e.boss?'#f33':'#fc3';g.globalAlpha=.25+.15*Math.sin(gt*6);g.beginPath();g.arc(X,Y,r*1.5,0,7);g.fill();g.globalAlpha=1}
 g.fillStyle=w?'#fff':'#0c0914';g.strokeStyle=th.e;g.lineWidth=2;g.save();g.translate(X,Y+bob);
 if(e.t=='b'){const f=Math.sin(gt*20+e.ph)*9;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-r,-2);g.lineTo(-r*2.2,-8+f);g.lineTo(-r*.8,6);g.moveTo(r,-2);g.lineTo(r*2.2,-8+f);g.lineTo(r*.8,6);g.fill();g.stroke()}
 else if(e.t=='h'){g.beginPath();g.moveTo(-r,r);g.quadraticCurveTo(-r*1.2,-r,0,-r*1.3);g.quadraticCurveTo(r*1.2,-r,r,r);g.lineTo(r*.5,r*.6);g.lineTo(0,r);g.lineTo(-r*.5,r*.6);g.fill();g.stroke()}
 else if(e.t=='t'||e.t=='x'){g.beginPath();g.roundRect(-r,-r,r*2,r*2,r*.4);g.fill();g.stroke();g.fillStyle=w?'#fff':'#1a1228';g.fillRect(-r,-r*.2,r*2,r*.3);if(e.t=='x'){g.fillStyle='#f33';for(let i=-2;i<=2;i++){g.beginPath();g.arc(i*r*.35,-r*.4,r*.1,0,7);g.fill()}}}
 else{g.beginPath();g.moveTo(-r,r*.8);g.quadraticCurveTo(-r*1.1,-r,0,-r);g.quadraticCurveTo(r*1.1,-r,r,r*.8);g.lineTo(r*.4,r*.5);g.lineTo(0,r*.8);g.lineTo(-r*.4,r*.5);g.fill();g.stroke()}
 if(e.t!='x'){g.fillStyle=w?'#000':'#f33';g.shadowColor='#f00';g.shadowBlur=w?0:6;g.fillRect(-r*.45,-r*.3,r*.25,r*.25);g.fillRect(r*.2,-r*.3,r*.25,r*.25);g.shadowBlur=0}
 g.restore();if(e.el||e.boss){g.fillStyle='#000a';g.fillRect(X-r,Y-r-14,r*2,5);g.fillStyle=e.boss?'#f33':'#fc3';g.fillRect(X-r,Y-r-14,r*2*Math.max(0,e.hp/e.mhp),5)}}
function drawRun(){const th=G.th,p=G.p,cx=cam.x+R(-sh,sh),cy=cam.y+R(-sh,sh),ox_=VW/2-cx,oy_=VH/2-cy;
 const gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,th.a);gr.addColorStop(1,th.p);g.fillStyle=gr;g.fillRect(0,0,VW,VH);
 const x0=Math.floor((cx-VW/2)/TS)-1,y0=Math.floor((cy-VH/2)/TS)-1;
 for(let ty=y0;ty<=y0+VH/TS+3;ty++)for(let tx=x0;tx<=x0+VW/TS+3;tx++){const X=tx*TS+ox_,Y=ty*TS+oy_,h=hsh(tx,ty);g.fillStyle=(tx+ty)&1?'rgba(255,255,255,.04)':'rgba(0,0,0,.1)';g.fillRect(X,Y,TS,TS);
  if(h<.07){const q=h*14;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(X+55,Y+70,26,8,0,0,7);g.fill();g.fillStyle=th.p;g.strokeStyle=th.e;g.lineWidth=2;
   if(q<.4){g.beginPath();g.roundRect(X+40,Y+20,30,52,[14,14,2,2]);g.fill();g.stroke()}else if(q<.7){g.beginPath();g.moveTo(X+55,Y+20);g.lineTo(X+72,Y+62);g.lineTo(X+55,Y+74);g.lineTo(X+38,Y+62);g.closePath();g.fillStyle=th.e;g.globalAlpha=.7;g.fill();g.globalAlpha=1;g.stroke()}else{g.fillRect(X+35,Y+10,12,62);g.fillRect(X+63,Y+22,12,50);g.strokeRect(X+35,Y+10,12,62);g.strokeRect(X+63,Y+22,12,50)}}
  else if(h>.93){g.fillStyle=th.e;g.globalAlpha=.4;g.fillRect(X+hsh(tx,5)*80,Y+hsh(5,ty)*80,3,3);g.globalAlpha=1}}
 for(const m of G.gm){const X=m.x+ox_,Y=m.y+oy_;g.fillStyle='#5ff';g.globalAlpha=.9;g.save();g.translate(X,Y+Math.sin(gt*5+m.x)*2);g.rotate(.785);g.fillRect(-4,-4,8,8);g.restore();g.globalAlpha=1}
 for(const z of G.z){if(z.t<z.dl){if(z.v=='bolt'){g.strokeStyle=z.col;g.globalAlpha=.6;g.lineWidth=2;g.beginPath();g.arc(z.x+ox_,z.y+oy_,z.r,0,7);g.stroke();g.globalAlpha=1}continue}
  const a=C(1-(z.t-z.dl)/Math.max(.01,z.life),0,1),X=z.x+ox_,Y=z.y+oy_;g.save();g.translate(X,Y);
  if(z.s=='r'){g.rotate(z.a);if(z.v=='slash'){g.strokeStyle='#fff';g.shadowColor=z.col;g.shadowBlur=24;g.lineWidth=30*a+3;g.beginPath();g.arc(0,0,z.len*.62,-.95,.95);g.stroke();g.shadowBlur=0}
   else{g.fillStyle=z.col;g.globalAlpha=.55;g.fillRect(0,-z.w/2*a,z.len,z.w*a);g.fillStyle='#fff';g.globalAlpha=1;g.fillRect(0,-z.w/5*a,z.len,z.w*.4*a)}}
  else if(z.v=='bolt'){g.fillStyle=z.col;g.globalAlpha=.6*a;g.beginPath();g.arc(0,0,z.r,0,7);g.fill();g.globalAlpha=1;g.fillStyle='#fff';g.fillRect(-z.r*.25,-700,z.r*.5*a+2,700);g.beginPath();g.arc(0,0,z.r*.4,0,7);g.fill()}
  else if(z.v=='petal'||z.v=='shade'){g.rotate(gt*10);g.fillStyle=z.col;g.shadowColor=z.col;g.shadowBlur=14;g.beginPath();g.ellipse(0,0,z.r*.9,z.r*.45,0,0,7);g.fill();g.shadowBlur=0}
  else if(z.v=='sph'){g.fillStyle=z.col;g.globalAlpha=.5;g.beginPath();g.arc(0,0,z.r,0,7);g.fill();g.globalAlpha=1;g.strokeStyle='#fff';g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();g.arc(0,0,z.r*(.3+i*.2),gt*9+i,gt*9+i+3);g.stroke()}}
  else if(z.v=='flame'){const gg=g.createRadialGradient(0,0,0,0,0,z.r);gg.addColorStop(0,'rgba(20,0,10,.8)');gg.addColorStop(.8,'rgba(60,0,20,.5)');gg.addColorStop(1,'rgba(255,40,40,.7)');g.fillStyle=gg;g.beginPath();g.arc(0,0,z.r,0,7);g.fill()}
  else{g.globalAlpha=a*.8;g.fillStyle=z.col;g.beginPath();g.arc(0,0,z.r,0,7);g.fill();g.fillStyle='#fff';g.globalAlpha=a;g.beginPath();g.arc(0,0,z.r*.72,0,7);g.fill()}
  g.restore();g.globalAlpha=1}
 for(const w of p.wp){if(w.k=='aura'){g.strokeStyle=CH[S.sel].col;g.globalAlpha=.5+.2*Math.sin(gt*8);g.lineWidth=4;g.beginPath();g.ellipse(p.x+ox_,p.y+oy_,w.vis,w.vis*.75,0,0,7);g.stroke();g.globalAlpha=.08;g.fillStyle=CH[S.sel].col;g.fill();g.globalAlpha=1}
  if(w.k=='orbit'&&w.pos)for(const q of w.pos){g.fillStyle='#fff';g.shadowColor=CH[S.sel].col;g.shadowBlur=14;g.save();g.translate(q[0]+ox_,q[1]+oy_);g.rotate(gt*12);g.fillRect(-12,-3,24,6);g.restore();g.shadowBlur=0}}
 const dr=[...G.E.map(e=>({y:e.y,f:()=>eDraw(e)})),{y:p.y,f:()=>{if(!(p.inv>0&&Math.floor(gt*20)%2))fig(p.x+ox_,p.y+oy_,S.sel,p.f,{run:p.dash>0?1:Math.min(1,Math.hypot(KD.KeyD-KD.KeyA||0,0)||(dn('KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight')?1:0)),z:p.z,at:p.at,air:p.z>0})}}].sort((a,b)=>a.y-b.y);
 for(const d of dr)d.f();
 for(const s of G.S1){g.fillStyle=s.col;g.shadowColor=s.col;g.shadowBlur=10;g.beginPath();g.arc(s.x+ox_,s.y+oy_,6,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(s.x+ox_,s.y+oy_,3,0,7);g.fill();g.shadowBlur=0}
 for(const b of G.EB){g.fillStyle='#f4a';g.beginPath();g.arc(b.x+ox_,b.y+oy_,8,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(b.x+ox_,b.y+oy_,3.5,0,7);g.fill()}
 for(const q of G.pt){g.globalAlpha=q.l/q.m;g.fillStyle=q.c;g.fillRect(q.x+ox_-2,q.y+oy_-2,4,4)}g.globalAlpha=1;
 for(const f of G.fl)T(f.v,f.x+ox_,f.y+oy_,f.c=='#fe6'?26:18,f.c,'center',4);
 const vg=g.createRadialGradient(VW/2,VH/2,200,VW/2,VH/2,620);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,VW,VH);
 if(G.fz>0){g.globalCompositeOperation='difference';g.fillStyle='#fff';g.globalAlpha=Math.min(.9,G.fz);g.fillRect(0,0,VW,VH);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
function hud(){const c=CH[S.sel],p=G.p,m=Math.floor(G.t/60),s=Math.floor(G.t%60);
 g.fillStyle='#0008';g.fillRect(0,0,VW,16);g.fillStyle='#5ff';g.fillRect(0,0,VW*p.xp/need(p.lv),16);T('LV '+p.lv,8,8,13,'#fff','left',3);T(m+':'+(s<10?'0':'')+s,VW/2,40,34,'#fff','center',6);T('☠ '+p.kills,VW-12,36,22,'#fff','right',5);
 g.fillStyle='#0009';g.fillRect(14,VH-52,300,24);g.fillStyle='#e33';g.fillRect(16,VH-50,296*Math.max(0,p.hp/p.mhp),20);T(Math.ceil(p.hp)+' / '+p.mhp,164,VH-39,16,'#fff','center',4);
 g.fillStyle='#0009';g.fillRect(14,VH-24,300,12);g.fillStyle=p.en>=100&&Math.floor(gt*8)%2?'#fff':c.col;g.fillRect(16,VH-22,296*p.en/100,8);T(p.en>=100?'Q = '+c.u:'ULTİ '+Math.floor(p.en)+'%',320,VH-18,14,c.col,'left',4);
 p.wp.forEach((w,i)=>{g.fillStyle='#0009';g.fillRect(14+i*58,48,54,22);T(w.k.toUpperCase().slice(0,5)+' '+w.l,41+i*58,59,12,'#fff','center',3)});
 const b=G.E.find(e=>e.boss);if(b){g.fillStyle='#000a';g.fillRect(180,60,600,16);g.fillStyle='#f33';g.fillRect(182,62,596*Math.max(0,b.hp/b.mhp),12);T('DEVOURER',VW/2,90,20,'#f66','center',5)}
 if(G.msg>0)T(G.boss&&G.t>=300&&G.t<306?'BOSS GELDI!':'ELIT DUSMAN!',VW/2,150,46,'#f66','center',8);
 if(G.t<8)T('WASD hareket · BOŞLUK zıpla (inişte dalga) · SHIFT dash · Q ULTİ · saldırı otomatik · ESC durdur',VW/2,VH-84,14,'#fff','center',4)}
function tick(dt){gt+=dt;const inRun=['play','pause','lvl','over','win'].includes(scr);music(inRun?G.th:MENU);
 if(scr=='play'){if(pr('Escape')){scr='pause';sel=0;sfx('ui')}
  else if(cut){cut.t+=dt;if(cut.t>=1.35){ULT[cut.ci](G.p,1+.25*((S.own[cut.ci]||1)-1));flash(.12);sh=16;cut=null}}
  else if(hs>0)hs-=dt;else upd(dt);
  if(imp){imp.t-=dt;if(imp.t<=0)imp=null}
  drawRun();if(scr=='play'||scr=='lvl')hud();drawImp();if(cut)drawCut();return}
 if(inRun){drawRun();box();hud()}
 else{bg(TH[0],gt*40,0);fig(790,480,S.sel,-1,{},4.2)}
 if(scr=='lvl'){T('LEVEL UP!',VW/2,70,70,'#fe6','center',12);
  lu.forEach((c,i)=>{const X=60+i*290,Y=140,hv=mm&&mx>X&&mx<X+260&&my>Y&&my<Y+300;if(hv)sel=i;g.fillStyle=i==sel?'rgba(255,255,255,.25)':'rgba(0,0,0,.6)';g.fillRect(X,Y,260,300);g.strokeStyle=c.c;g.lineWidth=i==sel?6:2;g.strokeRect(X,Y,260,300);T(c.n,X+130,Y+90,32,c.c,'center',6);T(c.d,X+130,Y+170,20,'#fff','center',4);T(String(i+1),X+130,Y+260,36,'#aaa','center',4);
   if(pr('Digit'+(i+1))||(hv&&pr('Click')))sel=i,pr0=1});
  if(pr('KeyD','ArrowRight'))sel=(sel+1)%lu.length;if(pr('KeyA','ArrowLeft'))sel=(sel+lu.length-1)%lu.length;
  if(pr('Enter','Space')||pr0){pr0=0;lu[sel].f();lu=null;scr='play';sfx('ok')}}
 else if(scr=='pause'){T('DURAKLATILDI',VW/2,120,60,'#fff','center',10);
  if(menu(['DEVAM','AYARLAR','ANA MENÜ'],240,60)){if(sel==0)scr='play';else if(sel==1){back='pause';scr='set';sel=0}else{scr='menu';sel=0}}
  if(pr('Escape'))scr='play'}
 else if(scr=='over'||scr=='win'){const w=scr=='win';T(w?'BOSS YENİLDİ!':'YENİLDİN',VW/2,110,80,w?'#fe6':'#f45','center',12);T('SÜRE '+Math.floor(G.t)+' sn  ·  ÖLDÜRME '+G.p.kills+'  ·  SEVİYE '+G.p.lv,VW/2,185,26,'#fff','center',6);T('+'+G.rew+' SANDIK KAZANDIN  (toplam '+S.chests+')',VW/2,225,26,'#fe6','center',6);
  if(menu(['TEKRAR OYNA','SANDIK AÇ','ANA MENÜ'],300,58)){if(sel==0)startRun();else if(sel==1){scr='gacha';gc={ph:0,t:0,res:0,nw:0};back='menu'}else{scr='menu';sel=0}}}
 else if(scr=='menu'){T('DARKSTICK',VW/2-140,100,104,'#fff','center',14);T('S U R V I V O R',VW/2-140,175,34,'#f8a','center',8);
  if(menu(['OYNA','KARAKTERLER','SANDIK AÇ  ('+S.chests+')','AYARLAR','ÇIKIŞ'],250,58,330)){if(sel==0)startRun();else if(sel==1){scr='chars';sel=S.sel}else if(sel==2){scr='gacha';gc={ph:0,t:0,res:0,nw:0};back='menu'}else if(sel==3){back='menu';scr='set';sel=0}else window.close()}
  T('EN İYİ SÜRE: '+S.best+' sn  ·  '+CH[S.sel].n+' ('+CH[S.sel].u+')',VW/2,VH-24,16,'#fff','center',4)}
 else if(scr=='set'){T('AYARLAR',VW/2,90,60,'#fff','center',10);
  const it=['MÜZİK','SES EFEKTLERİ','GERİ'];it.forEach((s,i)=>{const y=210+i*80;if(mm&&Math.abs(my-y)<40)sel=i;T((i==sel?'► ':'')+s,260,y,32,i==sel?'#fe6':'#fff','left',7);
   if(i<2){const v=i?S.sv:S.mv;g.fillStyle='#223';g.fillRect(500,y-10,300,20);g.fillStyle='#fe6';g.fillRect(500,y-10,300*v,20);T(Math.round(v*100)+'%',830,y,24,'#fff','left',4);
    if(KD.Click&&sel==i&&mx>500&&mx<800){const nv=C((mx-500)/300,0,1);if(i)S.sv=nv;else S.mv=nv;vol()}}});
  if(pr('KeyS','ArrowDown')){sel=(sel+1)%3;sfx('ui')}if(pr('KeyW','ArrowUp')){sel=(sel+2)%3;sfx('ui')}
  if(sel<2){const d=(pr('KeyD','ArrowRight')?.1:0)-(pr('KeyA','ArrowLeft')?.1:0);if(d){const k=sel?'sv':'mv';S[k]=C(Math.round((S[k]+d)*10)/10,0,1);vol();sfx('ui')}}
  if((pr('Enter','Space')||pr('Click'))&&sel==2||pr('Escape')){save();scr=back;sel=0;sfx('ok')}}
 else if(scr=='chars'){T('KARAKTERLER',VW/2,40,46,'#fff','center',8);
  for(let i=0;i<12;i++){const X=125+(i%4)*237,Y=75+(i>>2)*135,o=S.own[i],c=CH[i],ov_=mm&&Math.abs(mx-X)<105&&my>Y&&my<Y+125;if(ov_)sel=i;if(ov_&&pr('Click'))pr0=1;
   g.fillStyle=i==sel?'rgba(255,255,255,.25)':'rgba(0,0,0,.5)';g.fillRect(X-105,Y,210,125);g.strokeStyle=RC[c.r];g.lineWidth=i==S.sel?6:2;g.strokeRect(X-105,Y,210,125);
   g.save();g.beginPath();g.rect(X-105,Y,210,125);g.clip();fig(X,Y+122,i,1,{ns:1},1.05,o?null:'#111');g.restore();T(o?c.n:'???',X-98,Y+14,18,o?'#fff':'#777','left',4);T(stars(c.r),X+98,Y+14,14,RC[c.r],'right',3);if(o>1)T('x'+o,X+95,Y+112,18,'#fe6','right',4)}
  const c=CH[sel];T(S.own[sel]?c.u+' — '+c.d:'Sandıktan çıkabilir',VW/2,VH-22,20,S.own[sel]?c.col:'#aaa','center',5);
  if(pr('KeyD','ArrowRight'))sel=(sel+1)%12;if(pr('KeyA','ArrowLeft'))sel=(sel+11)%12;if(pr('KeyS','ArrowDown'))sel=(sel+4)%12;if(pr('KeyW','ArrowUp'))sel=(sel+8)%12;
  if((pr('Enter','Space')||pr0)&&S.own[sel]){S.sel=sel;save();sfx('ok')}pr0=0;if(pr('Escape')){scr='menu';sel=1}}
 else if(scr=='gacha'){gc.t+=dt;bg(TH[4],gt*30,0);if(gc.ph<2)box();
  if(gc.ph==0){chestG(VW/2,380,2.2,0,0);T('SANDIK: '+S.chests,VW/2,70,44,'#fe6','center',8);T(S.chests>0?'ENTER = AÇ':'Sandık yok! Level atla ve düşman kes.',VW/2,470,28,'#fff','center',6);
   if(pr('Enter','Space','Click')&&S.chests>0){S.chests--;gc.res=roll();gc.nw=!S.own[gc.res];S.own[gc.res]=(S.own[gc.res]||0)+1;save();gc.ph=1;gc.t=0;sfx('ui')}}
  else if(gc.ph==1){const k=gc.t/1.6;rays(VW/2,330,'rgba(255,255,255,'+(.15+k*.5)+')',gt,60);chestG(VW/2,380,2.2,k>.85,k*14);if(gc.t>.5&&Math.floor(gc.t*8)%2==0)sfx('hit');
   if(gc.t>1.6){gc.ph=2;gc.t=0;flash(.4);sfx('chest')}}
  else{const c=CH[gc.res],sil=gc.t<.7;g.fillStyle=sil?'#fff':'#14102a';g.fillRect(0,0,VW,VH);rays(VW/2,300,sil?'#000':RC[c.r]+'55',gt,80);
   fig(VW/2,470,gc.res,1,{at:.3},5.5,sil?'#000':null);
   if(!sil){T(c.n,VW/2,60,70,'#fff','center',12);T(stars(c.r),VW/2,120,44,RC[c.r],'center',8);T(gc.nw?'YENİ KARAKTER!':'TEKRAR!  ULTİ GÜCÜ +%25  ('+stars(S.own[gc.res])+')',VW/2,170,26,gc.nw?'#fe6':'#9ef','center',6);T(c.u+' — '+c.d,VW/2,VH-24,20,c.col,'center',5);
    if(gc.t>.8&&pr('Enter','Space','Click')){gc.ph=0;gc.t=0}}}
  if(pr('Escape')){scr=back;sel=0}
  if(imp){imp.t-=dt;if(imp.t<=0)imp=null}else{}drawImp()}
 if(imp&&scr!='play'&&scr!='gacha'){imp.t-=dt;if(imp.t<=0)imp=null}}
let last=performance.now();
function loop(n){const dt=Math.min(.033,(n-last)/1000);last=n;g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,cv.width,cv.height);g.setTransform(sc,0,0,sc,ox,oy);g.save();g.beginPath();g.rect(0,0,VW,VH);g.clip();
 try{tick(dt)}catch(e){console.error(e)}g.restore();for(const k in PR)delete PR[k];mm=0;requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
