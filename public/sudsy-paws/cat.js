'use strict';
const ink='392538',pink='FF7981',ice='B5F4FF',white='FFFFFF',PAW=['137CDD','EF4467'],TIME=40;
// 毛の色: 地・影・しま・顔の下
const FUR=[['FF983D','D9602B','E26424','FFF1CE'],['A9B4C8','76829C','6D7A95','F7FAFF'],['5B4C6E','40334F','40334F','E9DDF2'],['FFE3B0','DDAF72','E0A860','FFFBEF'],['C98A5B','99603A','8B5230','FFE9CF']];
const EYE=[[-1.41,1.15],[1.41,1.15]],EYER=.44,LOCK=.7;
const SLOT=[[-1.05,.3],[-1.95,-.5],[-2.66,-1.3],[1.05,.3],[1.95,-.5],[2.66,-1.3],[-2.6,.45],[2.6,.45],[-1.15,-1.5],[1.15,-1.5],[0,1.9],[-2.72,1.45],[2.72,1.45],[0,-2.25]];
let mode='ready',s,clock=0;
// 泥の数は 5 から 10 へ。隣と近すぎない所を選ぶ
function face(n){const want=n<2?5:Math.min(10,5+Math.floor(n/2)),pool=n<1?[0,1,2,4,5]:SLOT.map((_,i)=>i).map(v=>[rng(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]),out=[];
 for(const i of pool){if(out.length>=want)break;if(out.every(j=>Math.hypot(SLOT[i][0]-SLOT[j][0],SLOT[i][1]-SLOT[j][1])>.9))out.push(i)}
 return out.map(i=>({x:SLOT[i][0],y:SLOT[i][1],on:true}))}
function fresh(){s={t:0,end:TIME,guide:novice('cat'),n:0,cats:0,points:0,one:0,poke:0,mud:face(0),since:0,done:-9,lock:-9,hurt:0,stroke:0,strokes:new Set,paw:[null,null],mark:0,trail:[]}}
const span=()=>Math.max(12.6,8.3*H/W),lift=()=>mode==='play'?0:W<H?-1.4:-2.2;
const washing=()=>mode==='play'&&s.done<s.since;
function wipe(i){s.guide=false;const m=s.mud[i];m.on=false;s.strokes.add(s.stroke);s.paw[m.x<0?0:1]={x:m.x,y:m.y,t:s.t};tone(480+90*s.mud.filter(v=>!v.on).length,0,.08,.08,900);
 if(s.mud.some(v=>v.on))return;
 const one=s.strokes.size===1&&!s.poked&&s.stroke>0;s.gain=one?2:1;s.points+=s.gain;s.cats++;if(one)s.one++;s.done=s.t;tone(700,.05,.12,.09);tone(one?1200:940,.15,.25,.09)}
function poke(k){s.lock=s.t+LOCK;s.hurt=k;s.poke++;s.poked=true;s.last=null;tone(240,0,.22,.12,120,'triangle')}
// なぞった線と、泥・目の近さを見る。目は小さめ、泥は大きめに取る
function sweep(x,y){
 if(!washing()||s.t<s.lock)return;const a=s.last||[x,y],dx=x-a[0],dy=y-a[1],q=dx*dx+dy*dy;s.last=[x,y];s.trail.push([x,y,s.t]);
 const near=(u,v)=>{const m=q?clamp(((u-a[0])*dx+(v-a[1])*dy)/q,0,1):0;return[Math.hypot(a[0]+m*dx-u,a[1]+m*dy-v),m]};
 const ev=[],kk=60*H/(span()*60),R=clamp(26/kk,.62,.95);
 EYE.forEach((e,i)=>{const[d,m]=near(...e);if(d<EYER)ev.push([m,'eye',i])});
 s.mud.forEach((e,i)=>{if(!e.on)return;const[d,m]=near(e.x,e.y);if(d<R)ev.push([m,'mud',i])});
 for(const[,k,i]of ev.sort((a,b)=>a[0]-b[0])){if(k==='eye'){poke(i);return}wipe(i);if(!washing())return}
}
function scene(){
 const l=[],t=clock,tt=s.t,o=(c,x,y,z,w,h=w,r=0)=>l.push([c,x,y,z,w,h,.055,r*rad,false]),[fur,dark,stripe,cream]=FUR[s.n%FUR.length],mv=calm?0:1,age=tt-s.done,happy=mode==='over'||mode==='play'&&!washing(),pop=happy&&mv?sin(PI*Math.min(1,age/.6)):0,ouch=mode==='play'&&tt<s.lock;
 const bubble=(x,y,z,d)=>{o('52BBD3',x,y,z,d);o(ice,x,y,z+.09,d*.88);o(white,x-d*.14,y+d*.2,z+.18,d*.25,d*.15,32)};
 for(let k=1;k<17;k++)bubble((k%2?-1:1)*(3.3+k%5*.72),((k*4.1+t*.55*mv)%18)-9,-2,.24+k%4*.17);
 o('159FBC',0,-6,-1,36,6);o(fur,0,-3,0,5,4);
 for(const a of[-1,1])for(let j=0;j<9;j++){const d=2.32-j*.21;o(dark,a*(2.1+j*.09),2+j*.22,.1,d);o(fur,a*(2.1+j*.09),2+j*.215,.22,d*.92);o(pink,a*(2.14+j*.077),2.18+j*.155,.35,d*.62)}
 o(dark,0,-.1,.5,7.25,6.06);o(fur,0,0,.61,7.2,6);for(let a=-1;a<2;a++)o(stripe,a*.55,2.52-Math.abs(a)*.07,.8,.29,.82,a*14);o(cream,0,-1.24,.9,5.84,3.12);
 [-1,1].forEach((a,k)=>{
  for(let j=1;j<3;j++){o(stripe,a*3.23,1.03-j*.41,1,.61,.2,a*10);o(ink,a*3.33,-1.1+j*.4,1.1,1.28,.075,a*(j*17-26))}
  o(pink,a*2.1,-.21,1.2,1.19,.54);for(let j=-1;j<2;j++)o('EA515A',a*2.1+j*.22,-.21,1.3,.07,.23,-24);
  const x=a*1.41;
  if(happy)for(const j of[-1,1])o(ink,x+j*.21,1,1.5,.65,.2,-j*35);
  else if(ouch){for(const j of[-1,1])o(ink,x,1.1+j*.17,1.5,.85,.2,-a*j*26);if(k===s.hurt)for(let j=0;j<3;j++)o('4FC3F7',x+a*(.2+j*.32),.55-j*.34,1.6,.24,.36,a*20)}
  else{o(ink,x,1.15,1.55,1.05,1.29);o('854239',x,.86,1.65,.79,.53);o(white,x-.17,1.39,1.8,.38);o(white,x+.22,1.02,1.8,.14)}
  o(ink,x+a*.12,1.99,1.5,.57,.15,a*(ouch?-26:18));
 });
 o(ink,0,-.93,1.6,happy?1.4:.65,happy?1.41:.78);o(pink,0,happy?-1.31:-1.1,1.72,happy?.93:.38,happy?.52:.26);
 for(const a of[-1,1]){o(ink,.4*a,-.39,1.84,.98,.73);o(cream,.4*a,-.32,1.95,1,.72)}
 o(ink,0,.01,2.1,.62,.41);o('FF9792',0,.06,2.22,.44,.22);
 for(let k=-7;k<8;k++){const x=k*.6;o(ice,x,-3.69+.13*cos(k*3+t*mv),2.4,1.44);o(white,x,-3.59+.13*cos(k*3+t*mv),2.5,1.23)}
 o('166989',0,-5,2.6,13,2.45);o('29CDCD',0,-5.14,2.7,13,2.46);for(let k=-3;k<4;k++)o(white,k*.37,2.88+.26*cos(k),2.8,.86);
 const dy=3.45+pop*.83+.06*mv*sin(t*4),dx=.22*mv*sin(t*3);
 o('FFB111',dx,dy,3,1.64,.83);o('FFDC36',dx+.39,dy+.46,3.12,.94);o('FF812D',dx+.86,dy+.4,3.25,.52,.24);o(ink,dx+.54,dy+.55,3.36,.16);o('FFE867',dx-.19,dy+.07,3.38,.84,.46,-16);
 if(happy)for(const a of[-1,1])for(let j=0;j<8;j++){const d=(.69+.28*sin(j*.7))*(1+.36*pop);o(ice,a*(.32+j*.34),-.65+.047*(j-2)**2,3.6,d);o(white,a*(.32+j*.34),-.56+.047*(j-2)**2,3.7,d*.93);if(mv)bubble(a*(1+j*.47),-.6+((j*2.4+Math.max(0,age)*4)%6),3.88,.32+j%3*.12)}
 else s.mud.forEach((m,i)=>{
  if(!m.on)return bubble(m.x,m.y,3,.42);
  o(PAW[m.x<0?0:1],m.x,m.y,5,1.21+.06*mv*sin(t*7+i));o(white,m.x,m.y,5.1,1.04);
  for(let j=1;j<6;j++)o('73372E',m.x+.22*sin(j*5),m.y+.21*cos(j*5),5.2,.51);
  o('B7673D',m.x-.11,m.y+.14,5.3,.29,.13,27);
  if(mode==='play'&&keyed&&i===s.mark){o(ink,m.x,m.y,5.4,.6);o(white,m.x,m.y,5.5,.46)}
 });
 // 前足は、いまふいた所へ伸びて戻る
 [-1,1].forEach((a,k)=>{
  let x=a*2.21,y=-2.92+.09*mv*sin(t*5+k);const p=s.paw[k];
  if(p&&!happy){const u=1-clamp((tt-p.t-.12)/.18,0,1);x+=u*(p.x-x);y+=u*(p.y-.41-y)}
  if(happy){x=a*(2.95+.3*pop);y=-1.97+pop}
  for(let j=0;j<6;j++){const u=j/5;o(fur,a*1.85*(1-u)+u*x,-3.06*(1-u)+u*y,3.45,1.05)}
  o(PAW[k],x,y-.35,4,1.35,.62);o(cream,x,y,4.12,1.29,1.12);for(let j=-1;j<2;j++){o(cream,x+j*.39,y+.38-.1*Math.abs(j),4.23,.52);o(PAW[k],x+j*.36,y+.39-.1*Math.abs(j),4.35,.24)}o(PAW[k],x,y-.06,4.35,.61,.44);
 });
 for(const[x,y,a]of s.trail)if(tt-a<.35)bubble(x,y,5.8,.55*(1-(tt-a)/.4));
 return l;
}
// 見本: 指が1筆でなぞる道
const PATH=[[-2.66,-1.3],[-1.95,-.5],[-1.05,.3],[0,-.9],[1.95,-.5],[2.66,-1.3]];
function demo(show){const u=(clock%3.6)/2.6,k=Math.min(4.999,Math.max(0,u*5)),i=Math.floor(k),f=k-i,a=PATH[i],c=PATH[i+1],x=a[0]+(c[0]-a[0])*f,y=a[1]+(c[1]-a[1])*f;
 if(show)return u<1.1?finger(x,y,7,true,1.1):[];if(clock%3.6<.05)s.mud.forEach(m=>m.on=true);s.mud.forEach(m=>{if(Math.hypot(m.x-x,m.y-y)<.6)m.on=false});return u<1.1?finger(x,y,7,true,1.1):[]}
let keyed=false;
function start(){mode='play';fresh();keyed=false;cv.focus({preventScroll:true})}
function finish(){
 mode='over';const c=s.cats;
 fin({key:'cat',name:L('ねこの顔あらい','Sudsy Paws'),h:L('ぴかぴか！','Squeaky clean!'),score:s.points,big:L(`${s.points}点`,pl(s.points,'point')),sub:L(`${c}ひき洗って、1筆は${s.one}回。`,`${pl(c,'cat')} washed, ${s.one} in a single wipe.`)+(s.poke?L(` 目に${s.poke}回あたりました。`,` ${s.poke} poked eye${s.poke>1?'s':''}. Ouch.`):''),stars:[6,18,32],share:L(`40秒で、ねこの顔を${c}ひき洗って${s.points}点。`,`I washed ${c} muddy cat${c===1?'':'s'} in 40 seconds and scored ${s.points} in Sudsy Paws. Your turn.`),pic:[scene(),11.4,'#81E6E4',.2]});
}
function next(){s.n++;s.mud=face(s.n);s.since=s.t;s.strokes=new Set;s.poked=false;s.paw=[null,null];s.mark=0;s.stroke++;s.trail=[]}
function step(dt){
 clock+=dt;
 if(mode==='play'){s.t+=dt;if(s.guide)s.end+=dt;s.trail=s.trail.filter(p=>s.t-p[2]<.35);if(s.t>=s.end){s.t=s.end;finish()}else if(!washing()&&s.t-s.done>=.55)next()}
 draw();
}
const fill=$('#meter i');
function draw(){
 const play=mode==='play',extra=mode==='ready'?demo():play&&s.guide?demo(true):[];paint([...scene(),...extra],span(),'#81E6E4',lift());cv.style.touchAction=play?'none':'';
 $('.hud').hidden=$('.pads').hidden=!play;if(!play)return;
 const left=s.end-s.t-1e-6;hud(L(`${Math.ceil(left)}秒`,`${Math.ceil(left)}s`),s.guide?L('泥をなぞって','Rub the mud'):!washing()?(s.gain===2?L('1筆！ +2','One wipe! +2'):L('きれい +1','Clean! +1')):s.t<s.lock?L('目はだめ！','Not the eye!'):s.n<2?L('1筆で +2','One wipe = +2'):L(`${s.cats}ひき`,pl(s.cats,'cat')),s.points);
 fill.style.width=left/TIME*100+'%';
}
const at=e=>{const r=cv.getBoundingClientRect(),k=H/span();return[(e.clientX-r.left-W/2)/k,(H/2-(e.clientY-r.top))/k+lift()]};
let held=null;
cv.onpointerdown=e=>{if(mode!=='play'||held!==null)return;held=e.pointerId;try{cv.setPointerCapture(held)}catch{}s.stroke++;s.last=null;keyed=false;sweep(...at(e))};
cv.onpointermove=e=>{if(e.pointerId!==held||mode!=='play')return;for(const v of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])sweep(...at(v))};
cv.onpointerup=cv.onpointercancel=e=>{if(e.pointerId===held){held=null;if(s)s.last=null}};
// キーボード: 矢印で泥を選び、空白キーでふく
onkeydown=e=>{
 if(mode!=='play')return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
 if(d||e.code==='Space'){e.preventDefault();if(!s.mud[s.mark]?.on)s.mark=s.mud.findIndex(m=>m.on);if(!keyed){keyed=true;if(d)return}}
 const m=s.mud[s.mark];if(!m)return;
 if(d){let bestI=-1,bv=1e9;s.mud.forEach((v,i)=>{if(!v.on||i===s.mark)return;const a=(v.x-m.x)*d[0]+(v.y-m.y)*d[1],c=Math.abs((v.x-m.x)*d[1])+Math.abs((v.y-m.y)*d[0]);if(a>.1&&a+2*c<bv){bv=a+2*c;bestI=i}});if(bestI>=0)s.mark=bestI}
 else if(e.code==='Space'&&!e.repeat&&washing()&&s.t>=s.lock){s.stroke++;wipe(s.mark);s.mark=s.mud.findIndex(v=>v.on)}
};
fresh();onGo(start);looks('cat',[6,18,32],[{c:'#FFDC36'},{c:'#FF8FC4',m:{FFB111:'F0609F',FFDC36:'FF8FC4',FFE867:'FFC4E0'}},{c:'#6FB8FF',m:{FFB111:'3488DE',FFDC36:'6FB8FF',FFE867:'BCDFFF','81E6E4':'81E6E4'}},{c:'#B28CFF',m:{FFB111:'8253E0',FFDC36:'B28CFF',FFE867:'DCCBFF','29CDCD':'F58AB8','159FBC':'D9568F','166989':'9B2F66'}}]);
card({h:L('ねこの顔あらい','Sudsy Paws'),sub:L('泥をなぞって落とそう。目はだめ！','Rub off the mud. Not the eyes!'),go:L('遊ぶ','Play')});
window.state=()=>({mode,...s,washing:washing(),best:store.get('cat')});
loop(step);showStart('cat');
