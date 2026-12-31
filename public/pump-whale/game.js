'use strict';
let drag=null,x0,y0,radius,handle;
const game={
 id:'pump-whale',levels:[5,12,23],count:1,win:.56,loss:.55,
 tip:L('金の取っ手を上下に動かそう','Pump the gold handle up and down'),
 reset(n,seed){
  drag=null;const rnd=randomFor(n*97,seed);
  s.total=n<2?2:2+Math.floor(rnd()*(n<6?2:4));
  s.dir=n<2?-1:rnd()<.5?-1:1;s.pos=-s.dir;
  s.limit=max(1.65,3.35-n*.085)+s.total*.33
 },
 key:k=>['ArrowUp','ArrowDown'].indexOf(k),
 hint:()=>s.dir>0?L('下まで','Pull down'):L('上まで','Pull up'),
 hit(i){this.slide(i?1:-1)},
 slide(p){
  s.pos=clamp(p,-1,1);
  if(s.dir*s.pos>=.92){
   s.pos=s.dir;s.dir*=-1;s.n++;
   if(s.n===s.total){drag=null;resolveRound(true)}
   else tone(315+s.n*55,0,.09,.035,530)
  }
 },
 timeout:()=>false,cancel(){drag=null},
 demo(){s.pos=cos(s.t*PI/1.1);s.n=Math.floor(s.t/1.1)%3;s.dir=sin(s.t*PI/1.1)>=0?-1:1},
 view:()=>({x0,y0,radius,handle,dragging:drag!==null,origin:'canvas top left, px right/down'}),
 bind(){
  const b=buttons[0];
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button||paused||document.hidden)return;
   e.preventDefault();if(s.mode==='demo')begin();
   if(s.mode!=='play'||s.feedback)return;
   drag={id:e.pointerId,y:e.clientY,pos:s.pos};b.setPointerCapture?.(e.pointerId)
  };
  b.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId||s.feedback)return;
   const p=drag.pos+(e.clientY-drag.y)/radius;
   this.slide(p);
   if(drag&&abs(p)>=1){drag.y=e.clientY;drag.pos=s.pos}
   draw()
  };
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
  b.onclick=()=>{}
 },
 draw(x,top,bottom){
  field('99E4EC','3AAFBF');
  if(s.mode==='demo')bottom-=32;
  const y=(top+bottom)/2,r=min(W*.215,(bottom-top)*.292,150);
  x0=x-r*1.23;y0=y;radius=r;handle=y+r*s.pos;
  pad(0,W/2,H/2,W,H,this.tip);
  function bar(u,v,w,h,c){cx.fillStyle='#'+c;cx.beginPath();cx.roundRect(u-w/2,v-h/2,w,h,min(w,h)/2);cx.fill()}
  for(let i=0;i<13;i++){
   const u=(i%2?.93:.07)*W+sin(i)*W*.043,v=H*(.15+.12*Math.floor(i/2));
   disc(u,v,7+i%4,'DAFBED');disc(u+1,v+2,4+i%4,'99E4EC')
  }
  const u=x+.62*r,v=y+.42*r,blue=coat('3767CA');
  for(let i=0;i<9;i++){
   const a=(i-4)*.19,k=.35+1.06*s.n/s.total;
   for(let j=1;j<=9;j++){
    const f=j/9;
    disc(u+r*a*f*k,v-r*(.64+k*f*(1-a*a)),r*(j===9?.092:.041),i%2?'FAFFEE':'28A8CE')
   }
  }
  poly(blue,[u+.5*r,v],[u+1.42*r,v-.36*r],[u+1.18*r,v+.24*r],[u+.66*r,v+.42*r]);
  oval(u+r*1.27,v-r*.4,r*.52,r*.29,blue);oval(u+r*1.52,v-r*.16,r*.38,r*.55,blue);
  oval(u,v,r*2.16,r*1.5,blue);oval(u-.13*r,v+.29*r,r*1.74,r*.86,cream);
  for(const d of [-1,1])oval(u+d*r*.86,v+r*.43,r*.57,r*.31,blue);
  face(u-.13*r,v-.06*r,.74*r);
  oval(u-.46*r,v-.52*r,r*.33,r*.09,'A6E3FF');
  for(let i=0;i<s.total;i++){
   const z=u+(i-(s.total-1)/2)*r*.35;
   disc(z,y+1.42*r,r*.15,ink);disc(z,y+1.42*r,r*.104,i<s.n?gold:cream)
  }
  bar(x0,y,r*.36,r*2.48,ink);bar(x0,y,r*.19,r*2.3,'FFF2CA');
  for(const d of [-1,1]){
   disc(x0,y+d*r,r*.31,ink);disc(x0,y+d*r,r*.244,d===s.dir?'FF6545':'73BDD3');
   if(d===s.dir)poly(cream,[x0,y+d*r*1.17],[x0-r*.16,y+d*r*.93],[x0+r*.16,y+d*r*.93])
  }
  bar(x0,handle,r*1.36,r*.48,ink);bar(x0,handle,r*1.24,r*.36,gold);
  for(let i=-2;i<=2;i++)bar(x0+i*r*.16,handle,r*.065,r*.2,'DA6B20');
  burst(u,v,r*1.1);demoTap(x0,handle,0)
 }
};
