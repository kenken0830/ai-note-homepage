'use strict';
const ink='192947',ice='ADF0FF',white='FFFEF6',TIME=45,FALL=.68,RAD=.58,GROW=1.3,K=kit(),{o,b,to}=K;
to('town');b('B2D7EB',0,-6,-3,50,9);b('E1F6F8',0,-5.4,-2.9,50,2.2);
for(let i=-11;i<12;i++){const x=i*1.8,h=3+sin(i*13)*1.4;b('52749B',x,h/2-1.7,-6,1.74,h);b('E1F6F8',x,h-1.7,-5.8,1.8,.18);for(let j=-1;j<2;j++)b('FFE9A1',x+j*.48,h-2.25,-5.6,.22,.4)}
o('FFE7A3',1.43,4.6,-7,1.68,1.68);
b('B2D7EB',0,-2.1,-.4,50,1.08);b('E1F6F8',0,-1.58,-.3,50,.12);
['DC4947','147E87','BC5345'].forEach((c,i)=>{
 to('house'+i);b(c,0,-.38,-1.5,1.97,3.88);b(ink,0,1.24,-1.3,2.04,.23);b('F58B56',0,1.48,-1.1,2.04,.26);b(ink,0,-1.38,-1.3,.67,1.84);o('FFD163',.19,-1.48,-1,.09,.09);
 for(const x of[-.64,.64]){b(ink,x,.21,-1.24,.55,1.07);b('FFD670',x,.21,-1.1,.44,.91);b(ink,x,.21,-.99,.55,.08);b(white,x,-.35,-.88,.65,.1);o(ice,x,1.13,-.64,.12,.54)}
 b('92383A',.55,2.39,-1.7,.42,2.26);b(white,.55,3.54,-1.55,.59,.2);
 to('snow'+i);o(ice,0,-.34,0,1.93,1.03);o(white,0,.21,.1,1.44,1.92);for(const d of[-1,1]){o(white,d*.55,-.18,.2,.8,1.08);o(ink,d*.26,.07,.32,.104,.23);o('FF9B90',d*.44,-.12,.31,.2,.13)}o('F98930',.03,-.12,.42,.25,.16,.1,12);
 for(const n of['mark','far']){to(n+i);o('49668B',0,0,0,1,.36)}
 to('pile'+i);o(white,0,0,0,1.72,.65);for(let d=-1;d<2;d++)o(white,d*.47,.16,.11,.65,.62);
 to('spray'+i);for(let j=1;j<12;j++)o(white,cos(j*4)*1.05,.34+(j*.39)%1.24,0,.14,.14);
});
const COAT=[['FFAC16','CD794D'],['F15B9C','FFBC8B'],['33A66A','8A5A3C']];
COAT.forEach(([coat,sk],j)=>{
 to('kid'+j);for(const d of[-1,1]){o(ink,d*.19,.17,0,.35,.35);o(coat,d*.35,.68,.1,.28,.63,.1,d*30);o(ink,d*.46,.49,.2,.23,.29)}
 o(coat,0,.65,.3,.84,1);o(ink,0,1.37,.4,1.09,1.18);o(sk,0,1.32,.5,.97,.89);for(const d of[-1,1]){o(ink,d*.19,1.34,.6,.094,.17);o('F67C66',d*.31,1.2,.6,.16,.09)}
 o('AF2852',0,.92,.7,.91,.24);o(coat,0,1.82,.71,1.12,.71);o(white,0,2.24,.72,.32,.32);o(ink,0,1.63,.84,1.22,.26);
 to('oops'+j);o(white,0,1.92,.98,1.42,.76);for(const d of[-1,1])b('BC1640',0,1.94,1.1,.17,.72,.1,d*45);
});
// ルール: 歩く人は左右に行き来する。雪は押してから 0.68 秒で落ちる。幅は元のゲームと同じ
let mode='ready',s,clock=0;
const JOIN=[0,9,24];
function fresh(){s={t:0,end:TIME,guide:novice('snow'),points:0,clear:0,hits:0,run:0,top:0,roof:[0,1,2].map(()=>({at:-9,out:0,full:true})),kids:JOIN.map((a,i)=>({from:a,v:.62+.1*i+rng()*.14,p:rng()*4.68,row:i===1?1:0,hit:-9})),pop:null}}
const wave=u=>{u=((u%4.68)+4.68)%4.68;return u<2.34?u-1.17:3.51-u};
// 後から来る人は、端から歩いて入る
function kidX(k,t){const a=t-k.from;if(a<0)return null;const v=k.v*(1+.006*t),x=wave(k.p+a*v),in1=Math.max(0,1-a/1.4);return k.from?x+(x<0?-1:1)*in1*3:x}
function tap(i){if(mode!=='play')return;const r=s.roof[i];if(!r.full)return;r.full=false;r.at=s.t;r.out=0;tone(620,0,FALL,.05,240)}
const mult=n=>n>=10?3:n>=5?2:1;
function land(i,when){
 const r=s.roof[i],hit=s.kids.filter(k=>{const x=kidX(k,when);return x!==null&&Math.abs(x-(i-1))<=RAD});
 r.out=hit.length?2:1;
 if(hit.length){hit.forEach(k=>k.hit=when);s.hits+=hit.length;s.run=0;s.pop={i,t:s.t,x:0};tone(170,0,.25,.16,80,'triangle')}
 else{if(s.guide)s.guide=false;s.run++;s.top=Math.max(s.top,s.run);const g=mult(s.run);s.points+=g;s.clear++;s.pop={i,t:s.t,x:g};tone(440+Math.min(10,s.run)*40,0,.1,.09,300)}
}
const span=()=>mode!=='play'&&W<H?18.5:12.6,gapOf=()=>Math.min(5.2,span()*W/H/2)*.646;
function scene(){
 const t=mode==='play'||mode==='over'?s.t:clock,mv=calm?0:1,gap=gapOf(),p={town:[0,0,0,0]},kids=mode==='ready'?s.kids.slice(0,1):s.kids;
 s.roof.forEach((r,i)=>{
  const x=(i-1)*gap,a=t-r.at,f=clamp(a/FALL,0,1);p['house'+i]=[x,0,0,0,gap*.493,1];
  if(r.full)p['snow'+i]=[x,2.42+.022*mv*sin(t*4+i),0,0,gap*.483,1];
  else if(!r.out)p['snow'+i]=[x,2.42-5.63*f*f,2,5*mv*sin(f*6),gap*.483,1];
  else{const g=clamp((a-FALL)/GROW,.05,1);p['snow'+i]=[x,1.6+.82*g,0,0,gap*.483*g,g]}
  if(!r.out){const w=gap*2*RAD;p['mark'+i]=[x,-3.85,.1,0,w,1+f*.6];if(kids.some(k=>k.row&&kidX(k,t)!==null))p['far'+i]=[x,-1.98,.1,0,w,.9+f*.6]}
  else{const q=a-FALL;if(q<GROW){p['pile'+i]=[x,-3.84-q*.3,.2,0,gap*.5*(1-q/GROW*.5),1-q/GROW*.8];if(q<.45&&mv)p['spray'+i]=[x,-3.65+q*2,2,0,.9*(.45+q*2)]}}
 });
 kids.forEach((k,j)=>{const u=kidX(k,t);if(u===null)return;const z=Math.min(1.12,gap*.5)*(k.row?.72:1),q=[u*gap,(k.row?-1.98:-3.88)+Math.abs(sin(9*t+j))*.09*mv,k.row?1:3+j*.3,sin(t*9+j)*4*mv,z];p['kid'+j]=q;if(t-k.hit<1.1)p['oops'+j]=q});
 const l=put(K.list,p);if(mv)for(let i=1;i<50;i++)l.push([white,(i*7.234)%24-12,7-((i*1.317+t*(.5+i%3*.2))%13),i%5?-5:4,.08,.08,.05,0,false]);
 return l;
}
const btn=[...document.querySelectorAll('#cols button')],fill=$('#meter i'),gain=$('#gain');
function start(){mode='play';fresh();btn[1].focus({preventScroll:true})}
function finish(){
 mode='over';
 fin({key:'snow',name:L('屋根の雪おろし','Snow Drop'),h:L('おしまい！','Shift over!'),score:s.points,big:L(`${s.points}点`,pl(s.points,'point')),sub:L(`雪は${s.clear}こ。${s.hits?`頭にのせたのは${s.hits}回。`:'一度も当てませんでした。'}続けて${s.top}こ。`,`${pl(s.clear,'clean drop')}, ${s.hits?pl(s.hits,'snowy hat'):'nobody hit'}, best streak ${s.top}.`),stars:[15,35,65],share:L(`屋根の雪を${s.clear}こおろして${s.points}点。${s.hits?`通る人の頭に${s.hits}回のせた。`:'通る人には一度も当てなかった。'}`,`I scored ${s.points} in Snow Drop and ${s.hits?`buried ${pl(s.hits,'hat')}`:'hit nobody'}. Your turn.`),pic:[scene(),12.6,'#729ACA',0]});
}
function step(dt){
 clock+=dt;
 if(mode==='play'){
  if(s.guide){if(today&&s.roof.every(r=>r.full))dt=0;s.end+=dt;s.kids.forEach(k=>{if(k.from)k.from+=dt})}s.t=Math.min(s.end,s.t+dt);s.roof.forEach((r,i)=>{if(!r.full&&!r.out&&s.t>=r.at+FALL)land(i,r.at+FALL);if(r.out&&s.t>=r.at+FALL+GROW){r.full=true;r.out=0;r.at=-9}});
  if(s.t>=s.end)finish()
 }else if(mode==='ready'){ // 見本: 人のいない屋根を落とす
  const r=s.roof,u=clock%2.6;s.t=clock;if(u<dt+.001){const x=kidX(s.kids[0],clock+FALL);s.demo=x>0?0:2;r.forEach(v=>{v.full=true;v.out=0;v.at=-9});r[s.demo].full=false;r[s.demo].at=clock}
  if(s.demo!==undefined&&u>=FALL)r[s.demo].out=1;if(s.demo!==undefined&&u>=FALL+GROW){r[s.demo].full=true;r[s.demo].out=0}
 }
 draw();
}
function draw(){
 const play=mode==='play',l=scene();if(mode==='ready'&&s.demo!==undefined&&clock%2.6<.6)l.push(...finger((s.demo-1)*gapOf(),2.6,8,true,1.3));
 if(play&&s.guide&&s.roof.every(r=>r.full)){const x=kidX(s.kids[0],s.t+FALL);l.push(...finger((x>0?-1:1)*gapOf(),2.6,8,clock%.9<.45,1.3))}
 const up=play?-1:W<H?-4.3:-1.6;paint(l,span(),'#729ACA',up);
 $('.hud').hidden=$('.pads').hidden=!play;gain.hidden=!play||!s.pop||s.t-s.pop.t>.7;if(!play)return;
 const lo=s.end-s.t-1e-6,m=mult(s.run+1),k=H/span();hud(L(`${Math.ceil(lo)}秒`,`${Math.ceil(lo)}s`),s.guide?L('屋根をタッチ','Tap the roof'):m>1?L(`${m}倍`,`x${m}`):s.hits&&!s.run?L('ごめん！','Sorry!'):L(`あと${5-s.run}こで2倍`,`${5-s.run} to x2`),s.points);
 fill.style.width=lo/TIME*100+'%';const g=gapOf()*k;
 btn.forEach((e,i)=>{e.style.width=Math.max(62,g*.86)+'px';e.disabled=false;e.className=s.roof[i].full?'':'off'});$('#cols').style.gap=Math.max(6,g-Math.max(62,g*.86))+'px';
 if(!gain.hidden){gain.textContent=s.pop.x?'+'+s.pop.x:L('ぽすっ','Plop');gain.style.left=W/2+(s.pop.i-1)*g+'px';gain.className=s.pop.x?'':'bad'}
}
btn.forEach((e,i)=>{e.onpointerdown=v=>{v.preventDefault();tap(i)};e.onclick=v=>{if(!v.detail)tap(i)}});
cv.onpointerdown=e=>{if(mode!=='play')return;const g=gapOf()*H/span(),i=Math.round((e.clientX-cv.getBoundingClientRect().left-W/2)/g)+1;if(i>=0&&i<3)tap(i)};
onkeydown=e=>{if(mode!=='play'||e.repeat)return;const i={1:0,2:1,3:2,ArrowLeft:0,ArrowDown:1,ArrowUp:1,ArrowRight:2}[e.key];if(i!==undefined){e.preventDefault();tap(i)}};
fresh();onGo(start);looks('snow',[15,35,65],[{c:'#ADF0FF'},{c:'#FFB7D5',m:{ADF0FF:'FFB7D5',FFFEF6:'FFF0F6'}},{c:'#B9F27C',m:{ADF0FF:'8FD94A',FFFEF6:'DFF9BE',F98930:'E8468A'}},{c:'#FFC94D',m:{ADF0FF:'F5A81C',FFFEF6:'FFE58A',F98930:'D8432F'}}]);
card({h:L('屋根の雪おろし','Snow Drop'),sub:L('雪を落とそう。人には当てないで！','Drop the snow. Miss the people!'),go:L('遊ぶ','Play')});
window.state=()=>({mode,...s,mult:mult(s.run),best:store.get('snow')});
loop(step);showStart('snow');
