'use strict';
const game={
 id:'beat-buddies',count:2,levels:[5,14,25],win:.5,loss:.57,
 tip:L('太鼓を押して輪が重なったら離す','Hold a drum. Release as rings meet'),
 get missed(){return s.at<s.goal?L('早い','Early'):L('遅い','Late')},
 key:k=>['a','d'].indexOf(k.toLowerCase()),
 reset(n,seed){
  s.goal=n?1.05+randomFor(n,seed)()*.51:1.33;
  s.limit=s.goal+.42;s.side=-1;s.holding=false;s.owner=null
 },
 bind(){
  buttons.forEach((b,i)=>{
   b.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    e.preventDefault();press(i);
    if(s.holding&&s.side===i&&s.owner==='key'&&!s.keyboard){
     s.owner=e.pointerId;b.setPointerCapture?.(e.pointerId)
    }
   };
   b.onpointerup=e=>this.release(i,e.pointerId);
   b.onpointercancel=b.onlostpointercapture=e=>{if(s.owner===e.pointerId&&s.holding)this.cancel()};
   b.onclick=()=>{}
  });
  addEventListener('keyup',e=>this.release(this.key(e.key),'key'))
 },
 cancel(){s.holding=false;s.owner=null;s.side=-1},
 hit(i){if(!s.holding){s.holding=true;s.side=i;s.owner='key'}},
 release(i,id){
  if(!s.holding||s.mode!=='play'||i!==s.side||id!==s.owner||paused||document.hidden)return;
  s.holding=false;s.award=1+i;resolveRound(abs(s.t-s.goal)<=[.24,.105][i]+1e-8);draw()
 },
 timeout(){this.cancel()},view(){return {secondsToBeat:s.goal-s.t}},
 hint:()=>s.holding?L('輪で離す','Match rings'):L('長押し','Hold'),
 demo(){if(s.t>2)reset();s.side=0;s.holding=s.t>.22&&s.t<s.goal},
 draw(x,top,end){
  field('FFDFAB','FFAC80');
  const u=min(W/4.45,(end-top)/4.04,175),y=(top+end)/2+.64*u;
  const ring=(a,b,r,w,col)=>{
   const points=Array.from({length:81},(_,k)=>[cos(k*PI/40),sin(k*PI/40)]);
   poly(col,...[...points.map(([p,q])=>[a+p*(r+w),b+q*(r+w)]),...points.reverse().map(([p,q])=>[a+p*(r-w),b+q*(r-w)])])
  };
  const v=y-u*1.74;
  for(const d of [-1,1]){
   disc(x+d*u*.62,v-u*.41,u*.225,ink);disc(x+d*u*.62,v-u*.41,u*.164,'F58466')
  }
  oval(x,v,u*1.78,u*1.39,ink);oval(x,v,u*1.65,u*1.26,'AD6041');
  oval(x,v+u*.21,u*1.38,u*.78,cream);face(x,v-u*.09,u*.88);
  oval(x,v+u*.02,u*.28,u*.16,ink);
  for(let i=0;i<2;i++){
   const d=i?1:-1,a=x+d*u*1.08,held=s.holding&&s.side===i;
   const col=i?'3A77CD':coat('D83847');
   const r=.615,band=(i?.105:.24)*.62;
   disc(a,y+u*.18,u*.88,ink);disc(a,y+u*.18,u*.825,col);
   disc(a,y,u*.895,ink);disc(a,y,u*.83,'50284D');
   disc(a,y,u*(r+band),gold);disc(a,y,u*(r-band),col);
   const dt=s.feedback?s.at-s.goal:s.t-s.goal;
   const R=u*clamp(r-.62*dt,.22,.99);
   ring(a,y,R,u*.063,ink);ring(a,y,R,u*.036,'FFFFFF');
   label(a,y,(i?'D':'A'),u*.35,cream);label(a,y+.273*u,'+'+(i+1),u*.19,cream);
   const b=y-u*(held?.85:1.14);
   oval(a,b,u*.33,u*.47,ink);oval(a,b,u*.246,u*.39,'AD6041');
   if(held)disc(a,b,u*.084,cream);
   if(s.side===i)burst(a,y,u*.96);
   pad(i,a,y,u*1.98,u*2,i?L('右 2点','Right 2'):L('左 1点','Left 1'));
   if(!i&&s.mode==='demo')demoTap(a,y+.23*u,s.holding?0:s.t-s.goal)
  }
 }
};
