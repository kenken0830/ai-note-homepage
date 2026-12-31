'use strict';
const patterns=['123','231','312','213','321','132'];
const diameter=()=>min(121,W*.26,max(49,H*.166));
const game={
 levels:[5,12,19],tip:L('太鼓を1、2、3の順に押そう','Tap drums 1, 2, 3'),costume:p=>p.group.startsWith('shirt')&&p.c==='285486',
 id:'thunder-laundry',count:3,win:.8,loss:1,bg:'#9BE7F2',
 center:.81,height:7.4,width:wide=>wide?7:5.2,bottom:()=>diameter()*1.34+10,
 missed:L('雨だ！','Soaked!'),hint:()=>s.t<s.lock&&s.wrong>=0?L('順番が違う','Wrong beat'):L('次は ','Tap ')+(s.n+1),
 reset(n,id){s.order=n?patterns[(n+id-2)%6]:'123';s.limit=max(1.24,3.2-.11*s.score)},
 view:()=>({pads:[1,2,3].map(i=>s.order.indexOf(String(i))+1),next:s.feedback?null:Number(s.order[s.n])}),
 key:k=>/^[123]$/.test(k)?Number(s.order[Number(k)-1])-1:-1,
 hit(i){
  if(i+1!==Number(s.order[s.n])){s.wrong=i;s.lock=s.t+.38;tone(135,0,.17,.04,63);return}
  s.wrong=-1;
  s.at=s.t;s.n++;s.lock=s.t+.075;
  tone(185+s.n*45,0,.18,.055,54);
  if(s.n===3)resolveRound(true)
 },
 timeout(){},
 demo(){s.n=min(3,Math.floor(s.t/.92));s.at=s.n*.92;if(s.n===3)s.feedback=1},
 draw(wide,span,up){
  const t=s.t,wet=s.feedback<0,dry=s.feedback>0,step=clamp((t-s.at)/.32,0,1);
  const beat=s.n?sin(step*PI):0,hop=abs(sin(t*5)),g={town:[0,0],line:[0,-1.33]};
  g.hero=[0,2.18+.08*hop+beat*.13+(dry?.17*hop:0),0,wet?-18:4*sin(t*4)+beat*9];
  const x=dry?1.25+step*6:wet?0:s.n*.64+beat*.16;
  g.cloud=[x,wet?-.64:-.05+.08*sin(t*6),1];
  for(let j=-1;j<=1;j++)g['shirt'+j]=[j*(wide?2.23:1.57),-1.33,1.6,dry?sin(8*t+j)*12:0];
  if(wet)g.sock=[.17,1.28+2.15*step,2.4,step*380];
  for(let i=1;i<=15;i++){
   if(dry)g['spark'+i]=[(-1)**i*(1.55+.63*sin(i*8+t)),3.98-(i*.61+t*2)%5,2.6,i*47+t*180];
   else if(wet||i<=7)g['rain'+i]=[x+(i*1.37%3.8)-1.9,-.41-(t*3+i*.41)%(wet?2.67:.65),2.7,-12]
  }
  scene(g,span,up);
  const d=diameter(),gap=min(W*.3,d*1.65),locked=!wet&&t<s.lock&&s.wrong>=0;
  for(let i=0;i<3;i++){
   const num=s.order.indexOf(String(i+1))+1,next=!wet&&!locked&&num===s.n+1;
   const x=W/2+(i-1)*gap,y=H-9-d*(next?.77+.045*sin(t*8):.5);
   pad(i,x,y,d,d,String(num));
   if(s.mode==='end')continue;
   oval(x,y,d,d,ink);oval(x,y,.92*d,.92*d,['EB5347','2184C4','9959CE'][i]);
   const cy=y-.07*d;
   oval(x,cy,.84*d,.74*d,wet?'9CCFFF':next?gold:num<=s.n?'75F4B0':locked?'FFA08A':cream);
   for(let j=0;j<8;j++)oval(x+d*.357*cos(j*PI/4),cy+d*.303*sin(j*PI/4),d*.051,d*.051,ink);
   label(x,cy,wet?'×':num<=s.n?'✓':num,d*.44);
   if(locked&&i===s.wrong){
    label(x,cy-d*.55,'×',d*.34);
    cx.fillStyle='#'+ink;cx.fillRect(x-d*.32,y+d*.24,d*.64*clamp((s.lock-t)/.38,0,1),4)
   }else if(next)label(x,cy-d*.53,'▼',d*.24);
   demoTap(x+d*.23,cy+d*.2,t-num*.92)
  }
 }
};
