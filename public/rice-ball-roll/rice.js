'use strict';
const parts=[],ink='302037',rice='FFFEF0',red='F44439',PI=Math.PI,rad=PI/180,GOAL=6;
let g='bank';
function oval(c,x,y,z,w,h,d,a=0,block=false){parts.push([g,c,x,y,z,w,h,d,a*rad,block])}
oval('FFA547',1.55,3.42,-12,2.7,2.7,.3);
for(let i=-5;i<6;i++){
 const x=i*3.6;oval('EA9389',x,.3+Math.sin(i*4),-10,6,5,2);oval('BA6783',x+1.4,-.68,-8,5,4.4,2);
 for(let j=0;j<3;j++)oval('FFF3D2',x+j*.61,3.55+.6*Math.cos(i*3)+j*.13,-9,1.65,.44+j*.14,.4);
 oval('83434C',x,-2.4,-6,.24,6.3,.3);
 for(let j=-1;j<2;j++)oval(j?'D83D42':'FF6937',x+j*.67,.32-Math.abs(j)*.59,-5.6,1.9,1.88,.75);
}
for(const[c,y,z,h]of[['A14A39',-7.09,-2,10],['FFAD38',-2.34,-1.7,.54],['FFDC69',-2.04,-1.46,.21]])oval(c,0,y,z,44,h,.32,-8,true);
for(let i=1;i<19;i++){g='seed'+i;oval('FFCE5F',0,0,0,.51,.16,.14,-8)}
g='ball';
for(let j=0;j<13;j++){const w=4.04-j*.193;oval(rice,0,-1.15+j*.217,0,w,1.24,Math.min(2.42,w*.77))}
const rim=parts.filter(p=>p[0]==='ball').slice();
for(const q of[-1,1]){
 for(let j=0;j<6;j++){oval(rice,q*(1.89-j*.226),-1.12+j*.46,0,.37,.59,.55,-q*26);rim.push(parts[parts.length-1])}
 oval(ink,q*.66,.12,1.17,.34,.54,.32);oval('FFFFFF',q*.66-.045,.208,1.31,.11,.14,.09);oval('FF8875',q*1.06,-.27,1.02,.53,.25,.36);
 for(let j=1;j<4;j++)oval('A16846',q*(.18+j*.19),1.38-j*.14,1.3,.093,.21,.1,36*q*(-1)**j);
}
oval(ink,0,-.26,1.19,.53,.39,.31);oval('FF695A',0,-.35,1.32,.34,.16,.14);
for(let j=-3;j<4;j++)oval(j%2?'204648':'16383A',j*.18,-1.17,1.04,.33,1.25,.64);
g='thorn';
for(let i=-2;i<3;i++)oval(red,i*.19,.33-Math.abs(i)*.05,0,.26,.83,.32,-i*28);
oval('B71E36',0,.15,.11,1.25,.72,.55);for(const q of[-1,1])oval('FFF6D7',q*.21,.2,.36,.25,.125,.14,q*25);
for(let i=1;i<13;i++){g='crumb'+i;oval(rice,0,0,0,.18,.33,.21,i*43)}
g='mouth';oval('F75239',0,0,0,5.62,5.26,1.8);oval('FF9260',0,-.4,.83,5.07,3.72,.68);oval(ink,0,-.4,1.11,4.64,3.33,.54);oval('FF606C',0,-1.42,1.31,2.96,1.04,.34);
for(const q of[-1,1]){oval(rice,q*.92,1.82,.48,1.17,1.46,.9);oval(ink,q*.84,1.66,.88,.48,.69,.38);oval(rice,q*1.06,.76,1.31,.54,.65,.34)}
g='full';oval('F75239',0,0,0,5.62,5.26,1.8);
for(const q of[-1,1]){oval('FF9260',q*1.66,-.38,.6,2.18,2.06,.74);oval('FFBBB0',q*1.87,-.18,.94,.82,.35,.22);for(let i=-3;i<4;i++)oval(ink,q*1.04+i*.16,.94-.038*i*i,.91,.32,.22,.45,-i*22)}
for(let i=-5;i<6;i++)oval(ink,i*.17,-.77+.017*i*i,.94,.31,.18,.36,i*10);
g='sneeze';for(let j=-1;j<2;j++)oval('FFF6D7',j*.69,0,0,1.68,1.31,.4);
function bottom(deg){
 const s=Math.sin(deg*rad),c=Math.cos(deg*rad);let low=0;
 for(const b of rim){const a=deg*rad+b[8];low=Math.max(low,Math.hypot(b[5]*Math.sin(a),b[6]*Math.cos(a))/2-b[2]*s-b[3]*c)}
 return low;
}
// 1つの坂 = 30秒ぶん。トゲは8個。3秒ごとに1つ
const HIT=[1.94,1.66,2.12,1.79,2.04,1.62,1.89,2.1];
let mode='ready',slope=1,time=0,s,points=8,total=0,best=store.get('rice')||{score:0,slope:0};
const speed=()=>Math.min(2.4,1+.18*(slope-1)),helped=()=>slope<3;
function begin(n){s={round:n,phase:n===0?'demo':n===9?'result':'roll',hit:n===0?1.91:HIT[(n+slope-2)%8],at:-5,t:0}}
begin(0);
const clears=()=>{const d=s.hit-s.at;return d>=.2-1e-9&&d<=.96+1e-9};
function pose(edge){
 const t=s.t,out={bank:[0,0,0,0]};let x=-Math.min(edge*.155,1.75),k=Math.min(1,edge*.331)*(.42+.58*points/8);
 const delta=t-s.hit,el=s.round*3+t,travel=el*4.15;
 for(let i=1;i<19;i++){const u=(((i*1.13-travel)%20.34)+20.34)%20.34-10.17;out['seed'+i]=[u,-2.67-u*.14-(i%3)*.29,-1,0]}
 let rot=-120*el;const jump=clamp((t-s.at)/1.16,0,1);let lift=1.94*4*jump*(1-jump);const broke=s.phase==='chip';
 if(broke){rot-=delta*350;lift=.74*Math.abs(Math.sin(delta*6))*Math.max(0,1-delta)}
 if(s.phase==='result'){
  const a=Math.min(1,t/1.12),win=points>=GOAL;
  out[win&&a>=1?'full':'mouth']=[0,.56+.14*Math.sin(t*8),-2,win?0:Math.sin(t*13)*7,Math.min(1,edge*.326)];
  x*=1-a;k*=1-.89*a;const y=.18+Math.sin(a*PI)*1.94;
  if(a<1)out.ball=[x,y,1,rot,k];
  else if(!win){const b=Math.min(1,(t-1.12)/.82);out.sneeze=[0,.2+1.4*b,1,0,.38+b*.29];out.ball=[-b*.72,1.1+Math.sin(b*PI)*2.18,2,rot*2,.31]}
 }else{
  const u=x-delta*4.15;if(s.round||slope===1)out.thorn=[u,-1.96-u*.14,1,-8,.87];
  out.ball=[x,-1.98-x*.14+k*bottom(rot)*1.01+lift,0,rot-8,k];
 }
 if(broke||s.phase==='result')for(let i=1;i<13;i++){const a=s.phase==='result'?t-1.06:delta;if(a>=0&&a<1.65)out['crumb'+i]=[x+Math.cos(i*4)*a*4.6,-.45+(4+i%5)*a-6*a*a,2.5,i*26+a*395]}
 return out;
}
function shapes(a){
 const o=[];
 for(const[n,c,x,y,z,w,h,d,r,bl]of parts){const p=a[n];if(!p)continue;const q=p[3]*rad,S=Math.sin(q),C=Math.cos(q),k=p[4]||1;o.push([c,p[0]+(x*C-y*S)*k,p[1]+(x*S+y*C)*k,p[2]+z*k,w*k,h*k,d*k,r+q,bl])}
 return o;
}
const jumpB=$('#jump'),meter=$('#meter i');
function press(){
 if(mode!=='play'||s.phase!=='roll'||s.at>=0)return;
 s.at=s.t;tone(330,0,.2,.09,760);
}
function startSlope(n){slope=n;points=8;time=n===1?0:1.5;begin(0);s.t=time}
function start(){mode='play';total=0;startSlope(1);card(null);tone(440,0,.1,.08,660);jumpB.focus({preventScroll:true})}
function finish(){
 mode='over';const top=total>best.score;if(top){best={score:total,slope};store.set('rice',best)}
 card({h:L('小さくなっちゃった','Too tiny to eat!'),big:L(`お米 ${total}点`,`${total} points`),sub:L(`${slope}つ目の坂まで来ました。`,`You reached slope ${slope}.`)+' '+(top?L('新しい記録です。','That is your new best.'):L(`これまでの記録は${best.score}点。`,`Your best is ${best.score}.`)),go:L('もう一度','Play again'),share:L(`おにぎり坂で${total}点。${slope}つ目の坂まで転がった。`,`My rice ball rolled to slope ${slope} and scored ${total}. Can yours go farther?`)});
 $('#go').focus({preventScroll:true});
}
function step(dt){
 if(mode==='play'){
  time+=dt*speed();
  while(mode==='play'&&s.round<9&&time>=(s.round+1)*3){begin(s.round+1);if(s.round===9){total+=points;if(points>=GOAL){tone(520,.3,.16,.1);tone(780,.42,.3,.1)}}}
  s.t=time-s.round*3;
  if(s.round===0&&slope===1&&s.at<0&&s.t>=s.hit-.58)s.at=s.hit-.58;
  if(s.phase==='roll'&&s.t>=s.hit){if(clears())s.phase='clear';else{s.phase='chip';points--;tone(200,0,.22,.12,90,'triangle')}}
  if(s.round===9&&s.t>=3){if(points>=GOAL)startSlope(slope+1);else finish()}
 }else if(mode==='ready'){s.t=0;s.round=0;s.phase='idle';s.hit=99;time+=dt;s.t=time%30}
 draw();
}
function draw(){
 paint(shapes(pose(clamp(W/H*6,2.55,8))),12,'#FFE2AF',mode==='play'?0:W<H?-1:-1.6);
 const play=mode==='play';$('.hud').hidden=$('.pads').hidden=!play;if(!play)return;
 const d=s.hit-s.t,active=s.phase==='roll'&&s.at<0,demo=s.round===0&&slope===1,cue=(active||demo)&&d<=.9&&d>=.36&&helped();
 hud(L(`坂 ${slope}`,`Slope ${slope}`),s.phase==='result'?(points>=GOAL?L('ぱくっ！','Yum!'):L('小さい！','Too tiny!')):demo?L('お手本','Watch'):s.round===0?(slope===3?L('緑の合図は、ここまで','No more green light'):L('速くなるよ','Faster now')):s.phase==='chip'?L('ぽろっ','Oops!'):`${s.round}/8`,`${total+(s.round===9?0:points)}`);
 meter.style.width=points/8*100+'%';meter.style.background=points>=GOAL?'#63e3ad':'#ff6755';
 jumpB.className=cue?'cue':active?'':'off';jumpB.textContent=L('ジャンプ','Jump');
}
jumpB.onpointerdown=e=>{e.preventDefault();press()};jumpB.onclick=e=>{if(!e.detail)press()};
cv.onpointerdown=press;
onkeydown=e=>{if(mode==='play'&&(e.code==='Space'||e.key==='ArrowUp')){e.preventDefault();if(!e.repeat)press()}};
$('#go').onclick=start;
card({h:L('おにぎり坂','Rice Ball Roll'),sub:L('トゲをとび越えて、坂の下へ。8つのお米のうち6つ残せば、次の坂に進めます。','Jump the spikes and roll to the bottom. Keep 6 of your 8 points to reach the next slope.'),go:L('遊ぶ','Play')});
window.state=()=>({mode,slope,round:s.round,phase:s.phase,t:s.t,hit:s.hit,at:s.at,points,total,best,speed:speed()});
loop(step);
