'use strict';
const pink='FF5687',blue='30DBE2',ink='302044',wool='FFF5D9',peach='FFAC77',{sin,cos,PI}=Math;
// ルール（元のゲームと同じ）。盤は横4×縦3、0番が左下
const patterns=['111122221111','112211222222','121122211111','122121121221','211222221112','121221212121','222112211111','112122122222'];
const board=(round,n)=>[...patterns[n===1?0:(((n-2+round)%7)+7)%7+1]].map(Number);
function pop(a,i){
 const b=a.slice(),removed=[],go=j=>{if(j<0||j>11||!b[j]||b[j]!==a[i])return;b[j]=0;removed.push(j);if(j%4)go(j-1);if(j%4!==3)go(j+1);go(j+4);go(j-4)};
 go(i);const from=Array(12).fill(-1);
 for(let x=0;x<4;x++){let k=x;for(let j=x;j<12;j+=4)if(b[j]>0){from[k]=j;b[k]=b[j];if(k!==j)b[j]=0;k+=4}}
 return[b,removed,from];
}
function guide(){
 if(s.phase!=='play')return;
 if(s.n===1&&s.rev===1&&s.a[0]===1&&s.a[4]===1){s.target=6;s.group=pop(s.a,6)[1];return}
 let target=-1,group=[];
 for(const i of[5,6,4,7,1,2,0,3,9,10,8,11]){if(!s.a[i]||group.includes(i))continue;const c=pop(s.a,i)[1];if(c.length>group.length){target=i;group=c}if(s.rev===0)break}
 s.target=target;s.group=group;
}
let mode='ready',round=1,s,best=store.get('sheep')||0;
function fresh(){s={n:1,a:board(round,1),rev:0,points:0,t:0,last:-10,phase:'play',gain:0,sheep:0,big:0};guide()}
fresh();
const empty=()=>!s.a.some(Boolean),ready=()=>s.phase==='play'&&s.t-s.last>=.36;
function hit(i){
 if(mode!=='play'||!ready()||!s.a[i])return;
 s.old=s.a;[s.a,s.removed,s.from]=pop(s.a,i);s.last=s.t;s.rev++;s.gain=s.removed.length**2;s.big=Math.max(s.big,s.removed.length);
 s.removed.forEach((_,k)=>tone(420+k*70,k*.025,.09,.07,620+k*90));
 if(empty()){s.phase='burst';s.gain+=25;s.sheep++;tone(780,.2,.3,.1,1170)}
 s.points+=s.gain;guide();
}
const xy=i=>[(i%4-1.5)*1.2,Math.floor(i/4)*1.2-2.38];
function scene(){
 const o=[],d=(c,x,y,z,w,h,l,r=0)=>o.push([c,x,y,z,w,h,l,r]),t=s.t,age=t-s.last,burst=s.phase==='burst',u=clamp(age/1.15,0,1),jump=burst?sin(PI*u):0,bounce=Math.max(0,1-age*3)*sin(age*18),y=1.58+.065*sin(t*3)+.14*bounce+.7*jump;
 for(const k of[-1,1]){
  for(let j=1;j<4;j++)d('FFF4DE',k*(3.5+j*.78),2.2+k*.85+sin(j*2)*.27,-6,2.5,1.25,.2);
  d('ADE7BE',k*4,-6.3,-5,15,8,.35,k*.16);d('67CFB0',k*5,-7.5,-4,18,8,.35,-k*.13);
  for(let i=1;i<6;i++)d(wool,k*(2.8+i*.86),-3.2+.38*sin(i*4),-3,.22,.11,.1,.7);
 }
 const b=-1.14+jump*.87;d(wool,0,b,-.9,4.95,4.08,1.5);
 for(let j=1;j<15;j++){const a=2*PI*j/14;d(wool,2.12*cos(a),b+1.64*sin(a),-.64,1.18,1.13,.95)}
 for(const k of[-1,1]){
  d(ink,k*1.14,b-1.94,-.9,.73,.99,.64,k*(.13+.5*jump));d(ink,k*2.28,b+.35+jump*.55,-.58,.73,1.38,.6,-k*(.63+jump));
  const e=k*(.28+.14*sin(5*t));d(ink,k*1.82,y+.22,-.35,1.72,.79,.62,e);d('FC8790',k*1.95,y+.23,.03,1.06,.42,.15,e);
  d('E97846',k*1.26,y+.64,.12,1.53,1.65,.86);d('FFCD59',k*1.26,y+.72,.36,1.45,1.48,.62);d('EE8642',k*1.32,y+.65,.71,.84,.89,.15);d('FFDE77',k*1.38,y+.59,.82,.49,.52,.12);
 }
 d(ink,0,y,.56,2.96,2.46,1.22);
 for(const k of[-1,1]){
  const blink=(t%3.6<.11&&t>.2)||burst;d(wool,k*.62,y+.04,1.22,.57,blink?.11:.76,.14,k*(burst?-.36:0));
  if(!blink){d(ink,k*.59,y-.04,1.32,.34,.49,.08);d('FFFFFF',k*.59-.06,y+.08,1.39,.13,.15,.06)}
  d('FF8591',k*.94,y-.36,1.21,.46,.22,.11,k*.12);d(wool,k*.66,y+1.02,1.12,1.04,.83,.67,-k*.29);
 }
 d(wool,0,y+1.2,1.24,1.09,1,.7);d('180F30',0,y-.52,1.23,burst?.91:.49,burst?.85:.4,.14);d(pink,0,y-(burst?.71:.61),1.34,burst?.67:.33,burst?.38:.16,.09);d(peach,0,y-.23,1.4,.31,.19,.1);
 const rd=ready(),help=mode==='play'&&rd&&s.target>=0&&(s.n===1||age>=2.65);
 s.a.forEach((c,i)=>{
  if(!c)return;let[x,h]=xy(i);if(s.from&&s.from[i]>=0)h+=(s.from[i]-i)*.3*(1-clamp((age-.08)/.22,0,1)**2);
  const r=(rd?1.22:1.06)+(help&&s.group.includes(i)?.11*sin(6*t):0);
  d(c===1?'B62C70':'167AA8',x,h,1.5,r+.07,r+.07,.52);d(c===1?pink:blue,x,h+.035,1.65,r,r,.52);
  if(rd){d('FFFFFF',x-.23,h+.32,1.94,.35,.15,.06,.55);d('FFFFFF',x-.4,h+.12,1.94,.105,.105,.06)}
  if(c===1)d('FFE5CF',x+.08,h-.08,1.95,.37,.37,.07);else for(const k of[-1,1])d(ink,x+.055+k*.13,h-.065,1.95,.115,.48,.07,-.38);
 });
 if(help){const[x,h]=xy(s.target),p=.15+.25*(1+cos(t*6));d(ink,x+.12,h-p,2.3,.4,.83,.15,.16);d('FFFFFF',x+.12,h-p,2.41,.31,.75,.1,.16);d(ink,x+.29,h-p-.42,2.31,.83,.69,.18,.15);d('FFFFFF',x+.29,h-p-.42,2.44,.73,.58,.12,.15)}
 if(age<.34&&s.removed)for(const i of s.removed){const[x,h]=xy(i);for(let j=1;j<7;j++){const a=j*PI/3+i,r=.28+age*2.3,z=Math.max(.06,.27*(1-age/.34));d(j%2?(s.old[i]===1?pink:blue):'FFFFFF',x+r*cos(a),h+r*sin(a),2.6,z,z,.1)}}
 if(burst){
  for(let j=1;j<25;j++){const a=2*PI*j/24,r=1.3+u*4;d([pink,blue,'FFB525'][j%3],r*cos(a),b+r*sin(a)+u*2-u*u*3,2,.17,.43,.12,a+t*8)}
  const h=b-.44+.4*sin(u*PI*3+1);d(pink,0,h,2,1.88,1.68,.65);
  for(const l of[-1,1]){d(ink,l*.69,h+.19,2.3,.62,.34,.18,l*.33);d(ink,l*.33,h-.67,2.16,.3,.45,.25,l*.29)}
  d(ink,0,h,2.42,1.26,1.08,.45);for(const l of[-1,1])d(wool,l*.24,h,2.7,.16,.23,.08);d(peach,0,h-.21,2.71,.18,.12,.08);d(wool,0,h+.47,2.76,.81,.42,.16);
 }
 return o;
}
const cells=$('#cells'),gain=$('#gain'),span=()=>Math.max(9.8,6.45*H/W);
for(let i=0;i<12;i++){const b=document.createElement('button');b.onpointerdown=e=>{e.preventDefault();hit(i)};b.onclick=e=>{if(!e.detail)hit(i)};cells.append(b)}
function start(){mode='play';round++;fresh();card(null);tone(440,0,.1,.08,660)}
function finish(){
 mode='over';const top=s.points>best;if(top){best=s.points;store.set('sheep',best)}
 card({h:L('時間です','Time!'),big:L(`${s.points}点`,`${s.points} points`),sub:L(`ひつじ${s.sheep}ひき。いちばん大きいかたまりは${s.big}個。`,`${s.sheep} sheep popped clean. Biggest pop: ${s.big}.`)+' '+(top?L('新しい記録です。','That is your new best.'):L(`これまでの記録は${best}点。`,`Your best is ${best}.`)),go:L('もう一度','Play again'),share:L(`泡ひつじ、30秒で${s.points}点。`,`I scored ${s.points} in 30 seconds of Pop the Flock. Your turn.`)});
 $('#go').focus({preventScroll:true});
}
function step(dt){
 s.t+=dt;
 if(mode==='play'){
  if(s.t>=30){s.t=30;finish()}
  else if(s.phase==='burst'&&s.t-s.last>=1.15){s.n++;s.rev++;s.a=board(round,s.n);s.phase='play';s.from=s.removed=null;s.gain=0;guide()}
 }else if(mode==='over'&&s.phase==='burst'&&s.t-s.last>=1.15)s.last=s.t;
 draw();
}
function draw(){
 const sp=span(),up=mode==='play'?0:W<H?-.9:-1.75;paint(scene(),sp,'#A2E7FA',up);
 const play=mode==='play';$('.hud').hidden=cells.hidden=!play;gain.hidden=!play||!s.gain||s.t-s.last>.78;if(!play)return;
 const left=Math.ceil(30-s.t);hud(L(`${left}秒`,`${left}s`),L(`${s.sheep}ひき`,`${s.sheep} sheep`),s.points);gain.textContent='+'+s.gain;
 const k=60*H/(sp*58.35),w=Math.max(44,1.2*k);
 [...cells.children].forEach((b,i)=>{const[x,y]=xy(i);b.disabled=!s.a[i]||!ready();b.style.cssText=`left:${W/2+x*k-w/2}px;top:${H/2-y*k-w/2}px;width:${w}px;height:${w}px`;b.setAttribute('aria-label',L(s.a[i]===1?'桃色':'水色',s.a[i]===1?'Pink':'Blue')+` ${i%4+1}-${Math.floor(i/4)+1}`)});
}
$('#go').onclick=start;
card({h:L('泡ひつじ','Pop the Flock'),sub:L('同じ色がつながった泡を、まとめて割ります。大きいほど高得点。30秒で何点？','Tap bubbles of the same color to pop them together. Bigger groups score more. You have 30 seconds.'),go:L('遊ぶ','Play')});
window.state=()=>({mode,...s,best,round,left:30-s.t});
loop(step);
