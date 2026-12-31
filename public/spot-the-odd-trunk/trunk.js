'use strict';
const ink='171638',cream='FFF2CD',red='FF4937',gold='FFCE38',skin='889BFF',light='ACBDFF',K=kit(),{o,to}=K;
to('base');o('273594',0,-.94,-.55,3.85,2.1,1.6);o('51DFFF',0,-.74,-.39,3.89,1.78,1.45);o(ink,0,-.74,-.26,3.54,1.54,1.42);o(cream,0,-.79,0,2.18,1.87,1.65);o(red,0,-.64,.74,1.45,1.1,.42);o(gold,0,-.94,.96,.39,.39,.18);
for(const q of[-1,1]){o(skin,q*1.19,.26,-.03,1.53,1.91,.77);o('FF96AC',q*1.33,.29,.26,1.02,1.35,.32);o(cream,q*1.08,-.8,.35,.72,1.04,.93);o(red,q*1.1,-1.01,.72,.68,.62,.59);o(skin,q*.57,-1.46,.6,.87,.8,.91);o(light,q*.57,-1.5,.99,.61,.49,.24);for(let j=-1;j<2;j++)o(cream,q*.57+j*.175,-1.36,.99,.15,.17,.17)}
o(light,0,.24,.3,2.72,2.22,1.92);o(red,0,1.1,.08,2.07,1.06,1.47);o(cream,0,1.1,.71,2.16,.29,.62);
to('lamp');for(let i=0;i<5;i++)o(gold,.19*i,1.46+i*.111,.35,.31,.29,.28);o(gold,.94,1.94,.36,.76,.76,.76);o(cream,.86,2.08,.64,.24,.24,.15);
for(const q of[-1,1]){to('open');o(ink,q*.608,.34,1.14,.44,.59,.26);o('FFFFFF',q*.608-.061,.45,1.265,.148,.16);to('joy');for(const j of[-1,1])o(ink,q*.608+j*.11,.36,1.32,.34,.12,.1,-j*38);to('base');o('FF8091',q*.89,-.035,1.02,.42,.225,.16)}
to('nose');for(let i=0;i<10;i++){const u=i/9;o(skin,.95*u*u,.1-.95*sin(u*2.65),1.24+.22*u,.55-.13*u,.55-.13*u,.52);if(i%3===1)o('6F83EC',.95*u*u,.1-.95*sin(u*2.65),1.55+.22*u,.4-.1*u,.05,.1,-20*u)}
o(ink,1,-.32,1.46,.84,.78,.54);o(gold,1,-.32,1.62,.71,.65,.56);o('49408C',1.03,-.27,1.88,.35,.29,.12);
// 影になる丸い窓
const PODS=['2E3A8C','34429B'];
// ルール: 灯りと鼻は同じ側。1頭だけ、鼻が反対。はじめは灯りが全部同じ側、7問目から灯りもばらばら
const MIX=6,FIRST=27,plus=n=>Math.max(.2,2.3-.11*n),MISS=1.5,HOLD=.32;
const count=n=>n<2?4:n<MIX?6:n<MIX+2?4:n<16?6:9;
let mode='ready',s,clock=0;
function deal(n){const c=count(n),side=rnd(2)?1:-1,lamp=Array.from({length:c},()=>n<MIX?side:rnd(2)?1:-1);if(n>=MIX&&lamp.every(v=>v===lamp[0]))lamp[rnd(c)]*=-1;const odd=rnd(c);s.lamp=lamp;s.odd=odd;s.nose=lamp.map((v,i)=>i===odd?-v:v);s.out=lamp.map(()=>false);s.asked=s.t;s.won=false}
function fresh(){s={t:0,guide:novice('trunk')&&mode==='play',n:0,left:FIRST,miss:0,hit:-9,bad:-9,wrong:-1};deal(0)}
fresh();
function pick(i){
 if(mode!=='play'||s.won||s.out[i]||i>=s.lamp.length||s.t-s.bad<.4)return;
 if(i===s.odd){s.guide=false;s.won=true;s.hit=s.t;s.n++;s.left=Math.min(40,s.left+plus(s.n-1));tone(560,0,.1,.1,840);tone(900,.09,.16,.09)}
 else{s.out[i]=true;s.bad=s.t;s.wrong=i;s.miss++;s.left-=MISS;tone(190,0,.22,.13,100,'triangle')}
}
// ならべ方。画面の縦横で列の数を変える
function grid(){
 const c=s.lamp.length,sp=span(),k=H/sp,w=W/k,play=mode==='play',top=play?sp/2-(H<480?46:66)/k:sp/2-.2,bot=framed?-sp/2+.2:play?-sp/2+(H<480?.2:.5):-sp/2+(W<H?$('.card').offsetHeight+30:$('.card').offsetHeight*(mode==='over'?1.05:.6))/k,h=top-bot;
 let best=null;for(let col=1;col<=c;col++){const row=Math.ceil(c/col);if(col*row-c>0)continue;const z=Math.min(w/col,h/row/1.02);if(!best||z>best.z)best={z,col,row}}
 const{z,col,row}=best;return{z,k,at:s.lamp.map((_,i)=>[((i%col)-(col-1)/2)*Math.min(w/col,z*1.25),(top+bot)/2-(Math.floor(i/col)-(row-1)/2)*z])};
}
const span=()=>12;
function scene(gr=grid(),mv=calm?0:1){
 const l=[],t=clock;
 for(let i=1;i<70;i++){const d=i%6?.06:.13;l.push([i%3?'879BFA':'FFDA74',((i*7.31)%26)-13,((i*4.17)%14)-7,-9,d,d,.02,0,false])}
 l.push(['FF663A',W/H*6-.4,4.9,-8.9,2.8,2.8,.02,0,false],['FF8437',W/H*6-.4,5.1,-8.8,2.6,2.3,.02,0,false],['FFB536',W/H*6-.4,4.9,-8.7,4.6,.42,.02,.36,false]);
 gr.at.forEach(([x,y],i)=>{
  const z=gr.z/4.7,won=s.won&&i===s.odd,out=s.out[i],a=s.t-s.hit,shake=mode==='play'&&i===s.wrong&&s.t-s.bad<.4&&mv?.12*sin((s.t-s.bad)*45):0,up=won&&mode==='play'?.35*mv*Math.abs(sin(a*12)):.05*mv*sin(t*2.4+i*1.7),show=(mode==='ready'||s.guide)&&i===s.odd;
  const halo=won||show?'60F4BF':i===s.wrong&&s.t-s.bad<.5?'FF5463':null;
  if(halo)l.push([halo,x,y,-3,gr.z*.99,gr.z*.99,.01,0,false]);l.push([out?'1A1E52':PODS[i%2],x,y,-2.9,gr.z*.92,gr.z*.92,.01,0,false]);
  const c=[x+shake,y-.12*z+up*z,0,0,z],base=put(K.list.filter(p=>p[0]==='base'||p[0]===(won||show?'joy':'open')),{base:c,open:c,joy:c});
  l.push(...base);
  for(const[g,d]of[['lamp',s.lamp[i]],['nose',s.nose[i]]])for(const p of K.list)if(p[0]===g)l.push([p[1],c[0]+p[2]*z*d,c[1]+p[3]*z,p[4]*z,p[5]*z,p[6]*z,p[7]*z,p[8]*d,false]);
  if(out)for(const q of[-1,1])l.push(['FF7866',x+gr.z*.3,y-gr.z*.32,6,gr.z*.3,gr.z*.07,.1,q*PI/4,true]);
  if(won&&mode==='play'&&mv)for(let j=0;j<12;j++){const g=j*PI/6,q=gr.z*(.4+a*1.1);l.push([['FFDA41','91FFFF','FF7866'][j%3],x+q*cos(g),y+q*sin(g),7,.2*z,.34*z,.1,g+a*9,true])}
 });
 return l;
}
const cells=$('#cells'),fill=$('#meter i');
for(let i=0;i<9;i++){const e=document.createElement('button');e.onpointerdown=v=>{v.preventDefault();pick(i)};e.onclick=v=>{if(!v.detail)pick(i)};cells.append(e)}
function start(){mode='play';fresh();draw();cells.children[0].focus({preventScroll:true})}
function finish(){
 mode='over';s.won=true;const n=s.n;
 Object.assign(s,{lamp:[1,1],nose:[1,-1],odd:1,out:[false,false],wrong:-1});
 const list=scene({z:5.4,at:[[-2.9,0],[2.9,0]]},0);
 fin({key:'trunk',name:L('ゾウの鼻さがし','Spot the Odd Trunk'),h:L('時間です','Time!'),score:n,big:L(`${n}頭`,`${n} found`),sub:L(`${Math.round(s.t-(s.idle||0))}秒、続きました。${s.miss?`まちがいは${s.miss}回。`:'まちがいなし。'}`,`You lasted ${Math.round(s.t-(s.idle||0))} seconds with ${s.miss?pl(s.miss,'wrong tap'):'no wrong taps'}.`),stars:[8,20,36],share:L(`鼻が反対のゾウを${n}頭見つけた。`,`I found ${n} elephants with their trunks on backwards in Spot the Odd Trunk. Your turn.`),pic:[list,8.6,'#101346',.1]});
}
function step(dt){
 clock+=dt;
 if(mode==='play'){s.t+=dt;if(s.won){if(s.t-s.hit>=HOLD)deal(s.n)}else{if(s.guide)s.idle=(s.idle||0)+dt;else s.left-=dt;if(s.left<=0){s.left=0;finish()}}}
 else if(mode==='ready')s.t+=dt;
 draw();
}
function draw(){
 const gr=grid(),play=mode==='play';{const l=scene(gr);if(play&&s.guide&&!s.won){const p=gr.at[s.odd];l.push(...finger(p[0]+gr.z*.1,p[1]-gr.z*.1,8,s.t%.9<.45,1.1))}paint(l,span(),'#101346',0)}
 $('.hud').hidden=cells.hidden=$('.meter').hidden=!play;if(!play)return;
 hud(L(`${Math.ceil(s.left)}秒`,`${Math.ceil(s.left)}s`),s.t-s.bad<.8?L(`ちがう −${MISS}秒`,`No! −${MISS}s`):s.n>=MIX&&s.n<MIX+3?L('灯りの反対に鼻','Lamp ≠ trunk'):L('鼻が反対の子','Odd trunk?'),s.n);
 fill.style.width=s.left/40*100+'%';fill.style.background=s.left<6?'#ff7866':'#ffca43';
 [...cells.children].forEach((e,i)=>{const p=gr.at[i];e.hidden=!p;if(!p)return;const w=Math.max(44,gr.z*gr.k*.96);e.style.cssText=`left:${W/2+p[0]*gr.k-w/2}px;top:${H/2-p[1]*gr.k-w/2}px;width:${w}px;height:${w}px`;const d=v=>v<0?L('左','left'):L('右','right');e.setAttribute('aria-label',L(`灯り${d(s.lamp[i])}、鼻${d(s.nose[i])}`,`Lamp ${d(s.lamp[i])}, trunk ${d(s.nose[i])}`))});
}
onkeydown=e=>{
 if(mode!=='play')return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!d)return;e.preventDefault();
 const at=grid().at,i=Math.max(0,[...cells.children].indexOf(document.activeElement)),m=at[i]||at[0];let b=-1,bv=1e9;at.forEach((p,j)=>{if(j===i)return;const a=(p[0]-m[0])*d[0]+(p[1]-m[1])*d[1],c=Math.abs((p[0]-m[0])*d[1])+Math.abs((p[1]-m[1])*d[0]);if(a>.1&&a+3*c<bv){bv=a+3*c;b=j}});if(b>=0)cells.children[b].focus({preventScroll:true});
};
onGo(start);looks('trunk',[8,20,36],[{c:'#889BFF'},{c:'#FF9EC2',m:{'889BFF':'FF8DB8',ACBDFF:'FFC2DA','6F83EC':'E8649A'}},{c:'#63D6A4',m:{'889BFF':'4FC795',ACBDFF:'9BEBC8','6F83EC':'2FA073'}},{c:'#DCE3F7',m:{'889BFF':'CBD5F0',ACBDFF:'F4F7FF','6F83EC':'A6B4DB'}}]);
card({h:L('ゾウの鼻さがし','Spot the Odd Trunk'),sub:L('1頭だけ、鼻が灯りと反対。見つけよう！','One trunk points away from its lamp. Find it!'),go:L('遊ぶ','Play')});
window.state=()=>({mode,...s,best:store.get('trunk')});
loop(step);showStart('trunk');
