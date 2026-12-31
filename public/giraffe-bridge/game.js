'use strict';
function height(n,t){return 1.67+.86*Math.cos(t*(3.1+.23*(n%4))+n*1.7)}
function heads(){
 const a=s.a??height(s.index,s.t*s.speed),b=s.b??height(s.index+1,s.t*s.speed);
 return {left:a,right:b,aligned:abs(a-b)<=s.radius}
}
const game={
 levels:[3,7,12],tip:L('2回押して首をそろえよう','Tap twice to match heights'),costume:p=>p.group==='kid'&&p.c==='FFE688',
 id:'giraffe-bridge',count:1,win:1.26,loss:1.36,bg:'#FFE6B2',
 center:.64,height:7.55,width:wide=>wide?8:5.4,bottom:()=>min(115,max(62,H*.16)),
 get missed(){return s.b>s.a?L('右が高い','Too high'):L('右が低い','Too low')},
 hint:()=>s.a===null?L('左を止める','Stop left'):L('輪に合わせる','Match right'),
 reset(n,id){
  s.index=n?n+(id-1)%9:0;s.speed=1+min(.46,.035*s.score);
  s.radius=max(.19,.39-.016*s.score);s.limit=2.74
 },
 view:heads,key:k=>k===' '?0:-1,
 hit(){
  const h=heads();
  if(s.a===null){s.a=h.left;s.lock=s.t+.12;tone(330,0,.12,.035,550)}
  else{s.b=h.right;resolveRound(h.aligned)}
 },
 timeout(){const h=heads();s.a=h.left;s.b=h.right},
 demo(){
  if(s.t>=.72)s.a=height(0,.72);
  if(s.t>=2){s.b=height(1,2);s.at=2;s.feedback=1}
 },
 draw(wide,span,up){
  const {left,right,aligned}=heads(),u=s.t-s.at,dx=wide?2.79:1.63,won=s.feedback>0,flop=s.feedback<0;
  const g={bank:[0,0]};
  function path(q,r){
   let y=q<0?left:right;
   if(won)y+=(left+right-2*y)*.5*min(1,u*5);
   if(flop)y+=.24*sin(u*15)*Math.exp(-2*u);
   return [q*(dx+(.6-dx)*r),-1.51+(y+1.51)*r**.86]
  }
  for(const q of [-1,1]){
   g['body'+q]=[dx*q,-1.51];
   for(let i=0;i<=10;i++)g['neck'+q+'/'+i]=[...path(q,i/11),.04];
   const [x,y]=path(q,1);
   g['face'+q]=[x,y,.11,flop?q*26:-q*5];
   if(!s.feedback&&q===(s.a===null?-1:1)){
    // The rim passes through the dot centre at the scoring boundary.
    if(q>0)g.target=[x+q*.96,left,.66,0,2*s.radius/.57];
    g['mark'+q]=[x+q*.96,y,.66,0,max(.64,s.radius/.39)]
   }
  }
  const a=won?clamp(u/1.15,0,1):0,r=min(1,2.6*min(a,1-a))**1.15;
  let [x,y]=path(a<.5?-1:1,r);
  if(r===1)x=.6*(a-.5)/(.5-1/2.6);
  g.kid=[x,y+1.12+.24*abs(sin(a*PI*6))+.38*r,1.18,-12*sin(a*PI*6)];
  if(flop){
   const t=clamp(u/.79,0,1),b=max(0,u-.79),f=b/.46;
   g.kid=[-dx*(1-t)**2,-.39+.72*sin(t*PI)-1.95*t*t+.78*abs(sin(b*9))*Math.exp(-2.7*b),1.74,-540*t];
   g.splash=[0,0];
   if(f>0&&f<1)for(let j=1;j<=6;j++){
    const side=j%2?-1:1;g['drop'+j]=[side*(.29+f*(.32+.09*j)),-2.7+(.6+.15*j)*4*f*(1-f),1.64,-side*32]
   }
  }
  if(won)for(let j=1;j<=12;j++)g['petal'+j]=[2.39*sin(j*13),4.44-(j*.67+u*3)%6.5,.91,j*45+u*167];
  scene(g,span,up);
  const w=min(340,W*.78),h=min(84,max(48,H*.114)),cy=H-game.bottom()*.53,match=s.a!==null;
  pad(0,W/2,cy,w,h,game.hint());
  if(s.mode==='end')return;
  buttons[0].style.borderRadius=h+'px';
  for(const d of [0,4]){
   cx.fillStyle='#'+(d===0?ink:won||!flop&&match&&aligned&&s.t>=s.lock?'75F4B0':match?'FF8054':'FFCA38');
   cx.beginPath();cx.roundRect(W/2-w/2+d,cy-h/2+d,w-2*d,h-2*d,h/2);cx.fill()
  }
  for(const q of [-1,1]){
   const yy=cy-((q<0?left:right)-1.67)*h*.29;
   cx.fillStyle='#'+ink;cx.fillRect(W/2-w*.32+q*9-7,yy-3,14,6)
  }
  const ready=match&&aligned&&s.t>=s.lock;
  label(W/2+18,cy,s.feedback?(won?'+1':L('ざぶん！','Splash!')):ready?L('今！','Tap now!'):game.hint(),min(31,h*.39));
  for(const t of [.72,2])demoTap(W/2+w*.36,cy+6,s.t-t)
 }
};
