'use strict';
const game={
 id:'puff-brake',count:1,levels:[3,8,14],win:.67,loss:.75,
 tip:L('長押しして金の輪で離す','Hold, then release at the gold ring'),missed:L('輪の外','Off target'),
 reset(n,seed){
  const rand=randomFor(n,seed);
  Object.assign(s,{goal:n?.68+rand()*.73:1.18,margin:max(.105,.18-.005*n),limit:2.75,holding:false,start:0,size:0})
 },
 demo(){s.holding=s.t>.35&&s.t<1.53;s.start=.35;if(s.t>=1.53&&!s.feedback){s.size=s.goal;resolveRound(true)}},
 key:k=>k===' '?0:-1,
 hit(){if(!s.holding){s.holding=true;s.start=s.t;tone(225,0,.15,.025,330)}},
 cancel(){s.holding=false},
 release(){
  if(!s.holding||paused||s.mode!=='play'||s.feedback)return;
  s.size=s.t-s.start;s.holding=false;resolveRound(abs(s.size-s.goal)<=s.margin);draw()
 },
 bind(){
  const b=buttons[0],down=b.onpointerdown;
  b.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;b.setPointerCapture?.(e.pointerId);down(e)};
  b.onpointerup=e=>{if(e.isPrimary)game.release()};
  b.onpointercancel=()=>game.cancel();b.onclick=()=>{};
  addEventListener('keyup',e=>{if(e.key===' ')game.release()})
 },
 timeout(){game.cancel();return false},
 view:()=>({radiusTime:s.holding?s.t-s.start:s.size}),
 hint:()=>!s.holding?L('長押し','Hold'):s.t-s.start<s.goal-s.margin?L('そのまま','Keep holding'):s.t-s.start<=s.goal+s.margin?L('離す！','Let go!'):L('大きすぎ','Too big'),
 draw(x,top,end){
  field('99E4EC','35B4B9');
  const y=(top+end)/2,u=min(W*.46,(end-top)*.47,253);
  for(let i=0;i<12;i++){
   const X=x+(i%2?1:-1)*(u*1.08+(i%3)*24),Y=top+((i*.277-s.t*.073+2)%1)*(end-top);
   disc(X,Y,6+i,cream);disc(X,Y,4+i,'99E4EC')
  }
  const R=t=>u*(.31+.38*t),v=s.holding?s.t-s.start:s.size,r=R(min(1.76,v));
  disc(x,y,R(s.goal+s.margin)+3,ink);disc(x,y,R(s.goal+s.margin),gold);
  disc(x,y,R(s.goal-s.margin),'BAF4F1');
  for(let i=0;i<12;i++){
   const a=i*PI/6;disc(x+cos(a)*R(s.goal),y+sin(a)*R(s.goal),u*.012,cream)
  }
  const c=coat('F57F30');
  for(let i=0;i<14;i++){
   const a=i*PI/7;
   poly(ink,...[[-.13,.92],[0,1.09],[.13,.92]].map(([d,k])=>[x+cos(a+d)*r*k,y+sin(a+d)*r*k]))
  }
  for(const d of [-1,1]){
   oval(x+d*r*.92,y+r*.14,r*.59,r*.42,ink);oval(x+d*r*.92,y+r*.14,r*.5,r*.34,c);
   oval(x+d*r*.99,y+r*.14,r*.28,r*.055,cream)
  }
  disc(x,y,r,ink);disc(x,y,r*.97,c);oval(x,y+.28*r,1.77*r,1.32*r,'FFF1B9');
  for(const d of [-1,1]){
   disc(x+d*r*.44,y-r*.19,.239*r,ink);disc(x+d*r*.44,y-r*.19,.20*r,cream);
   disc(x+d*r*.4,y-r*.18,.131*r,ink);disc(x+d*r*.43,y-r*.215,.04*r,cream);
   oval(x+d*r*.57,y+.117*r,.27*r,.137*r,'FF926F');
   for(let i=0;i<3;i++)disc(x+d*r*(.12+i*.19),y-r*(.75-i*.064),r*.061,cream)
  }
  disc(x,y+.12*r,.165*r,'D14742');disc(x,y+.12*r,.091*r,ink);
  burst(x,y,r*1.04);
  const b=max(46,u*2);pad(0,x,y,b,b,game.tip);
  if(s.t<2.01)demoTap(x+.19*r,y+.61*r,s.t<.35?s.t-.35:max(0,s.t-1.53))
 }
};
