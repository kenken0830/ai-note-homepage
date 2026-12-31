'use strict';
const game={
 id:'duck-dock',count:1,levels:[5,15,27],win:.68,loss:.8,
 tip:L('水路がそろったらアヒルを押す','Tap the duck when the paths meet'),
 missed:L('岸にごつん','On land!'),key:k=>k===' '?0:-1,
 reset(n,z){
  const r=randomFor(n,z);
  s.golden=n>1&&r()<.29;s.speed=n===0?2.45:1.6+r()*1.1+min(.9,s.score*.035);
  s.side=r()<.5?1:-1;s.limit=3.5
 },
 offset(){return cos((s.feedback?s.at:s.t)*s.speed)*s.side},
 view(){return {offset:this.offset(),aligned:abs(this.offset())<=(s.golden?.2:.31)}},
 hint(){return this.view().aligned?L('今！','Now!'):L('水路を待つ','Wait')},
 hit(){s.gain=s.golden?2:1;resolveRound(this.view().aligned)},
 timeout(){return false},
 demo(){if(s.t>=.64){s.at=.64;s.feedback=1}if(s.t>1.85)s.t=0,s.feedback=0},
 draw(x,top,b){
  const u=min(W/4.25,(b-top)/3.95,145),y=(b+top)/2-.77*u;
  const X=x+this.offset()*1.38*u,Y=y+1.65*u,ok=this.view().aligned;
  field('9CE6EF','3FB2C8');
  for(let i=0;i<13;i++)oval((i*179+11)%W,top+(i*47)%(b-top),u*.35,5,cream);
  for(let i=-3;i<=3;i++){
   const l=x+i*u*.98;
   oval(l,Y,u*1.32,u*1.37,'347F79');oval(l,Y-.06*u,u*1.29,u*1.31,'86CE72');
   for(let j=-1;j<=1;j++)disc(l+.15*u*j,Y+.27*u,.033*u,'438F64')
  }
  for(const [r,c] of [[.73,ink],[.68,ok?gold:cream],[.56,'299BCB'],[.42,'55D8EB']])oval(X,Y,2*r*u,1.77*r*u,c);
  for(let i=-1;i<=1;i++)oval(x,y+(.77+i*.15)*u,.09*u,.09*u,ink);
  const t=clamp((s.t-s.at)/.42,0,1),k=s.feedback===1?t:0;
  const v=y+k*k*1.65*u-(s.feedback?sin(PI*t)*.52*u:0),r=u*(1-.36*k);
  oval(x,y+.58*u,1.89*u,.32*u,ink);oval(x,y+.55*u,1.86*u,.28*u,'DD8B50');
  const body=s.golden?'FFD133':'FFFCED';
  for(const [c,e] of [[ink,4],[body,0]]){
   oval(x,v+.16*r,1.75*r+e*2,.96*r+e*2,c);disc(x+.18*r,v-.36*r,.56*r+e,c)
  }
  oval(x-.32*r,v+.14*r,.83*r,.55*r,s.golden?'F2A329':'D6E5FF');
  for(const d of [-1,1]){
   disc(x+(.19+d*.28)*r,v-.41*r,.074*r,ink);
   oval(x+(.19+d*.39)*r,v-.27*r,.15*r,.09*r,'FF9278')
  }
  oval(x+.2*r,v-.19*r,.55*r,.23*r,ink);oval(x+.2*r,v-.2*r,.52*r,.19*r,'FF9139');
  oval(x+.16*r,v-.84*r,.8*r,.17*r,ink);oval(x+.16*r,v-.95*r,.59*r,.28*r,coat('E84846'));
  if(s.golden)sparkle(x-.33*r,v+.1*r,r*.25);
  if(k)for(let j=-4;j<=4;j++)oval(x+sin(j)*k*u,Y-cos(j*.4)*k*u,.1*u,.2*u,cream);
  burst(x,v,r);pad(0,x,y,u*1.96,1.72*u,L('押す','Push'));demoTap(x,y,s.t-.64)
 }
};