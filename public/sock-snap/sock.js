'use strict';
const ink='153C46',green='20B980',mint='9DEA76',cream='FFF9DF',COL=['FF5066','3864EA','FFAD19'],K=kit(),{o,b}=K;
for(const s of[1,-1]){
 K.to(s>0?'top':'base');const f=(k,c,x,y,z,w,h,a=0,d=.22)=>k(c,x,y*s,z,w,h,d,a*s);
 f(b,ink,2,-.85,-.4,5.2,1.22);f(b,green,2,-.85,-.08,5,1);
 for(let i=1;i<5;i++)f(b,mint,2.1+i*.49,-.85,.12,.17,.74);
 for(let i=0;i<6;i++)f(o,cream,-7.75+i*1.12+(s+1)*.24,.46,.04,.57,1.04);
 f(b,ink,-3.94,1.06,0,8.2,1.7,0,.65);f(o,ink,-7.93,1.06,0,1.72,1.7,0,.65);
 f(b,s>0?green:mint,-3.94,1.06,.38,8.16,1.48);f(o,s>0?green:mint,-7.93,1.06,.38,1.5,1.48);f(o,green,-.1,1,.39,2,1.56);
 for(let i=1;i<4;i++)f(o,s>0?mint:green,-6.8+i*.78,1.2,.56,.47,.34);
}
K.to('top');
for(const x of[-2.37,-.64]){o(ink,x,2.02,0,2.02,2.36);o(green,x,2.02,.33,1.84,2.17)}
o('FF8F80',-2.7,.91,.67,1,.44);o(green,-7.85,1.7,.24,1.15,.87);o(ink,-7.93,1.7,.65,.49,.37);
K.to('open');for(const x of[-2.37,-.64]){o(cream,x,2.06,.57,1.53,1.72);o(ink,x-.22,1.94,.8,.85,1.08);o('FFFFFF',x-.36,2.18,1,.26,.28)}
K.to('ouch');for(const x of[-2.37,-.64])for(const q of[-1,1])o(ink,x-.1,2+q*.2,.8,1,.2,.1,-q*24);
K.to('pin');[ink,'E1F6F8','6895A9',ink,'FFCE44'].forEach((c,i)=>{const r=2.74-i*.48;o(c,0,0,.92+i*.17,r,r)});
for(let i=1;i<4;i++)b(ink,-1.28+i*.6,-.15,1.68,.14,.66,.22,21);
// くつ下。色は下の sock() で入れる
K.to('sock');b('MAIN',.34,.12,0,1.18,2.18);o('MAIN',-.18,-.9,.04,2.27,1.19);o('MAIN',.32,-.8,.07,1.23,1.29);o(cream,-.96,-.91,.15,.8,.99);b(cream,.35,1.2,.15,1.5,.5);
for(let i=1;i<4;i++){K.to('line'+i);b(cream,.34,.91-i*.34,.19,1.19,.17)}
const put1=(k,x,y,z,a,m)=>{const p={sock:[x,y,z,a,m]};for(let i=1;i<=k[1];i++)p['line'+i]=[x,y,z,a,m];return put(K.list,p,{MAIN:COL[k[0]]})};
const svg=k=>`<svg viewBox="-1.55 -1.6 2.85 3.2" aria-hidden="true"><g fill="#${COL[k[0]]}"><rect x="-.25" y="-1.21" width="1.18" height="2.18"/><ellipse cx="-.18" cy=".9" rx="1.135" ry=".595"/><ellipse cx=".32" cy=".8" rx=".615" ry=".645"/></g><g fill="#${cream}" stroke="#${ink}" stroke-width=".05"><ellipse cx="-.96" cy=".91" rx=".4" ry=".495"/><rect x="-.4" y="-1.45" width="1.5" height=".5"/></g><g fill="#${cream}">${Array.from({length:k[1]},(_,i)=>`<rect x="-.25" y="${-.655+i*.34}" width="1.18" height=".17"/>`).join('')}</g></svg>`;
const word=k=>L(['赤','青','黄色'][k[0]]+`、線${k[1]}本`,['Red','Blue','Yellow'][k[0]]+`, ${k[1]} stripe${k[1]>1?'s':''}`);
// ルール: 口は、だんだん速く閉じる。違う柄で開き、同じ柄で閉じる。閉じきったら終わり
// まちがいが続くと、閉じる幅が大きくなる（見ないで連打しても続かないように）
const drain=t=>.036*Math.exp(t/23),UP=.17,DOWN=.07,LOCK=.45,EASY=12;
let mode='ready',s,clock=0;
const same=(a,c)=>a[0]===c[0]&&a[1]===c[1];
function other(k,n){if(n<EASY){const i=(k[0]+1+rnd(2))%3;return[i,i+1]}
 for(;;){const v=rnd(2)?[k[0],1+rnd(3)]:[rnd(3),k[1]];if(!same(v,k))return v}}
function ask(){s.side=s.n<1?1:rnd(2);s.pair=[];s.pair[s.side]=other(s.held,s.n);s.pair[1-s.side]=s.held.slice();s.asked=s.t;buttons()}
function fresh(){s={t:0,guide:novice('sock'),n:0,miss:0,heat:0,open:1,held:[0,1],lock:-9,hit:-9,bad:-9,asked:0}}
const btn=[$('#l'),$('#r')];
function buttons(){btn.forEach((e,i)=>{e.innerHTML=svg(s.pair[i]);e.setAttribute('aria-label',word(s.pair[i]))})}
function pick(i){
 if(mode!=='play'||s.t<s.lock||s.t-s.hit<.2)return;
 if(i===s.side){s.guide=false;s.n++;s.heat=Math.max(0,s.heat-.34);s.open=Math.min(1,s.open+UP);s.held=s.pair[i];s.hit=s.t;tone(520+Math.min(12,s.n%13)*35,0,.09,.09,820);ask()}
 else{s.miss++;s.open=Math.max(0,s.open-(s.n<EASY?.5:1)*DOWN*(1+Math.max(0,s.heat-1.5)));s.heat++;s.lock=s.t+LOCK;s.bad=s.t;s.wrong=i;tone(190,0,.2,.12,90,'triangle')}
}
function scene(){
 const t=clock,op=s.open,j=calm?0:1,h=s.t-s.hit,chew=mode==='play'&&h<.2?.14*sin(PI*h/.2):0,shake=mode==='play'&&s.t-s.bad<.3?.12*j*sin((s.t-s.bad)*50):0,x=3.35+shake,ang=19.8*(op*.94+.02+chew*.5)+(op<.3&&mode==='play'?j*.7*sin(t*30):0);
 const p={pin:[x,0,0,0],top:[x,0,0,-ang],base:[x,0,0,ang]};p[mode==='over'||s.t-s.bad<.3&&mode==='play'?'ouch':'open']=p.top;
 // 元の絵は、ばねを 1.92 の所に置いていた
 const list=put(K.list.map(q=>/pin/.test(q[0])?q:q),p),k=mode==='play'&&h<.16?1-h/.16:0;
 if(op>.03)list.push(...put1(s.held,x-6.05,-k*4,2,11+(calm?0:4*sin(t*5)),1.02));
 for(let i=1;i<15;i++){const d=.5+i%5*.3,bx=(i*37%101)/101*16-8,by=((i*5.3+(calm?0:t*.4))%18)-9;list.push(['D9FFFA',bx,by,-8,d,d,.1,0,false],['FFFFFF',bx-d*.2,by+d*.22,-7.9,d*.24,d*.2,.1,0,false])}
 return list;
}
const span=()=>Math.max(W<H?11:mode==='play'?(H<480?12.5:14):18,12.3*H/W);
const fill=$('#meter i');
function start(){mode='play';fresh();ask();btn[1].focus({preventScroll:true})}
function finish(){
 mode='over';s.open=0;tone(150,0,.25,.16,60,'square');
 fin({key:'sock',name:L('くつ下ワニ','Sock Snap'),h:L('パクッ！','Snap!'),score:s.n,big:L(`${s.n}足`,pl(s.n,'sock')),sub:L(`${Math.round(s.t-(s.idle||0))}秒、口を開けておけました。`,`You held the jaws open for ${Math.round(s.t-(s.idle||0))} seconds.`),stars:[20,45,80],share:L(`くつ下ワニから${s.n}足とりかえした。`,`I got ${s.n} socks past the crocodile in Sock Snap. Your turn.`),pic:[(s.open=.8,scene()),10.5,'#B7F2EB',.1]});s.open=0;
}
function step(dt){
 clock+=dt;
 if(mode==='play'){s.t+=dt;if(s.guide)s.idle=(s.idle||0)+dt;else s.open-=drain(s.t-(s.idle||0))*dt;if(s.open<=0)finish()}
 else if(mode==='ready'){ // 見本: 指が違う方を押す
  s.t+=dt;s.open=.75+.2*cos(clock*1.6);
 }
 draw();
}
function draw(){
 const play=mode==='play';paint(scene(),span(),'#B7F2EB',play?(W<H?-span()*.1:H<480?.6:-1.2):-span()*.2);
 $('.hud').hidden=$('.pads').hidden=!play;if(!play)return;
 hud(L(`${Math.floor(s.t-(s.idle||0))}秒`,`${Math.floor(s.t-(s.idle||0))}s`),s.t<s.lock?L('それは同じ','Same one!'):s.n===EASY||s.n===EASY+1?L('線も見て','Count stripes'):L('違うのは？','Different?'),s.n);
 fill.style.width=s.open*100+'%';fill.style.background=s.open>.5?'#2ad38f':s.open>.25?'#ffaa35':'#ff5066';
 btn.forEach((e,i)=>{e.className=(s.t<s.lock&&i===s.wrong?'no ':'')+(s.n<2&&i===s.side?'cue'+(s.guide?' point':''):'')});
}
btn.forEach((e,i)=>{e.onpointerdown=v=>{v.preventDefault();pick(i)};e.onclick=v=>{if(!v.detail)pick(i)}});
onkeydown=e=>{if(mode!=='play'||e.repeat)return;const i=e.key==='ArrowLeft'?0:e.key==='ArrowRight'?1:-1;if(i>=0){e.preventDefault();pick(i)}};
fresh();onGo(start);looks('sock',[20,45,80],[{c:'#20B980'},{c:'#F2578E',m:{'20B980':'F2578E','9DEA76':'FFB3CE'}},{c:'#4C8DF5',m:{'20B980':'4C8DF5','9DEA76':'A9D2FF'}},{c:'#F0A71B',m:{'20B980':'F0A71B','9DEA76':'FFE27A'}}]);
card({h:L('くつ下ワニ','Sock Snap'),sub:L('違うくつ下をタッチ。口を閉じさせないで！','Tap the other sock. Keep his mouth open!'),go:L('遊ぶ','Play')});
window.state=()=>({mode,...s,best:store.get('sock')});
loop(step);showStart('sock');
