'use strict';
let drag=null,x0,y0,radius;
const game={
 id:'wind-hamster',levels:[4,11,21],count:1,win:.48,loss:.58,
 tip:L('矢印にそって風車をぐるっと回そう','Spin the wheel along the arrows'),
 reset(n,seed){
  drag=null;s.dir=n<2?1:randomFor(n,seed)()<.5?-1:1;
  s.limit=max(2.2,4.3-n*.09);s.turn=0
 },
 key:k=>['ArrowLeft','ArrowRight'].indexOf(k),
 hint:()=>s.dir>0?L('右回り','Clockwise'):L('左回り','Turn left'),
 hit(i){this.rotate((i?1:-1)*PI/2)},
 rotate(a){
  s.turn=clamp(s.turn+a*s.dir,0,2*PI);
  if(s.turn>=2*PI-1e-6){drag=null;resolveRound(true)}
 },
 timeout:()=>false,cancel(){drag=null},
 demo(){s.turn=2*PI*min(1,s.t/2.65)},
 view:()=>({x0,y0,radius,dragging:drag!==null,origin:'canvas top left, px right/down'}),
 bind(){
  const b=buttons[0];
  function angle(e){
   const box=cv.getBoundingClientRect(),x=e.clientX-box.left-x0,y=e.clientY-box.top-y0;
   return Math.hypot(x,y)<radius*.36?null:Math.atan2(y,x)
  }
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button||paused||document.hidden)return;
   e.preventDefault();if(s.mode==='demo')begin();
   if(s.mode!=='play'||s.feedback)return;
   drag={id:e.pointerId,a:angle(e)};b.setPointerCapture?.(e.pointerId)
  };
  b.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId||s.feedback)return;
   const a=angle(e),last=drag.a;drag.a=a;
   if(a==null||last==null)return;
   const d=Math.atan2(sin(a-last),cos(a-last));
   if(abs(d)<=PI*.56)this.rotate(d);draw()
  };
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
  b.onclick=()=>{}
 },
 draw(x,top,bottom){
  field('D1EFBB','77C99B');
  if(s.mode==='demo')bottom-=32;
  const y=(top+bottom)/2,r=min(W*.417,(bottom-top)*.425,240);
  x0=x;y0=y;radius=r;
  pad(0,W/2,H/2,W,H,this.tip);
  for(let i=0;i<8;i++){
   const u=(i%2?W*.91:W*.09)+sin(i*2)*W*.04,v=H*(.24+.17*Math.floor(i/2));
   for(let j=0;j<5;j++)disc(u+cos(j*1.257)*9,v+sin(j*1.257)*9,7,cream);
   disc(u,v,6,'FF9165')
  }
  disc(x,y,r*1.09,ink);disc(x,y,r*1.055,'327C79');disc(x,y,r*.88,cream);
  function pt(a,k){return [x+r*k*cos(a),y+r*k*sin(a)]}
  for(let i=0;i<40;i++)disc(...pt(i*PI/20-PI/2,.97),r*.037,i<s.turn*20/PI?gold:'94D5BB');
  for(let i=0;i<6;i++){
   const a=i*PI/3+s.dir*s.turn;
   poly(i%2?'FF7359':'FFB329',[x,y],pt(a,.81),pt(a+.59,.8),pt(a+1.04,.56));
   poly(i%2?'CB3956':'EE652E',[x,y],pt(a,.81),pt(a+.59,.8));
   const m=a-s.dir*.08;
   poly(ink,pt(a+s.dir*.16,.965),pt(m,1.065),pt(m,.855))
  }
  for(const d of [-1,1]){
   disc(x+d*.28*r,y-.26*r,.158*r,ink);disc(x+d*.28*r,y-.26*r,.13*r,'FFA979');
   disc(x+d*.28*r,y-.26*r,.082*r,'F97874')
  }
  disc(x,y,.395*r,ink);disc(x,y,.365*r,coat('EB9146'));
  oval(x,y+.095*r,.68*r,.49*r,cream);face(x,y-.04*r,.31*r);
  for(const d of [-1,1])oval(x+d*r*.21,y+r*.285,r*.14,r*.11,'FFB77B');
  burst(x,y,r*.77);
  const a=s.turn-PI/2;
  demoTap(...pt(a,.96),0)
 }
};
