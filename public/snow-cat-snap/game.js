'use strict';
function exposure(){
 const t=s.shot??s.t;
 return abs(t-s.jump)<.24?3:t>=.45&&t<1.75?2:1
}
const game={
 id:'snow-cat-snap',count:1,levels:[10,19,26],tip:L('金の枠でカメラを押そう','Tap the camera on gold'),
 reset(n,k){const rng=randomFor(n,k);s.jump=n?2.16+rng()*1.23:1.99;s.shot=null;s.reward=0;s.limit=3.999;s.fur=n%3},
 hit(){s.reward=exposure();s.shot=s.t;resolveRound(true)},
 get win(){return 4-s.at},get loss(){return 4-s.at},
 timeout(){return false},key:k=>k===' '?0:-1,
 demo(){if(s.t>=s.jump&&s.shot===null)game.hit()},
 hint:()=>L('撮ろう','Snap!'),view:()=>({value:exposure()}),
 draw(x,top,end){
  field('A1E5FA','FFFDF5');
  const h=end-top,r=min(W*.285,h*.245,147),y=top+h*.405;
  const v=exposure(),color=[null,'FFFFFF','26C5FF','FFBD15'][v];
  for(let i=-3;i<=3;i++){
   const a=x+i*W*.21,b=y-r*(i%2?.9:1.38),w=W*.28;
   poly('77A6D0',[a-w,y+r],[a,b],[a+w,y+r]);
   poly('F8FFFF',[a,b],[a+w*.35,b+(y+r-b)*.35],[a+w*.07,b+r*.45],[a-w*.09,b+r*.65],[a-w*.35,b+(y+r-b)*.35])
  }
  oval(x,y+r*1.8,W*2,r*2.45,'F5FCFF');
  for(const d of [-1,1]){
   const a=x+d*r*1.45;
   for(let j=0;j<3;j++)poly('24677C',[a,y-r*.56+j*r*.34],[a-r*(.24+j*.09),y+r*(.1+j*.34)],[a+r*(.24+j*.09),y+r*(.1+j*.34)])
  }
  const b=y+r*(v===3?-.19:.12),fur=['FFAC51','F7F3E9','98A4C2'][s.fur];
  oval(x,b+r*.49,1.09*r,1.01*r,ink);oval(x,b+r*.49,r,.94*r,fur);
  for(const d of [-1,1]){
   const a=x+d*r*.47;
   poly(ink,[a-d*.36*r,b-.29*r],[a+d*r*.18,b-.93*r],[a+d*r*.28,b-.03*r]);
   poly(fur,[a-d*.27*r,b-.25*r],[a+d*r*.15,b-.81*r],[a+d*r*.22,b-.07*r]);
   poly('F88387',[a-d*.13*r,b-.31*r],[a+d*r*.12,b-.66*r],[a+d*r*.16,b-.21*r]);
   const py=b+r*(v===3||v===2&&d===1?-.18:.49);
   disc(x+d*r*.73,py,.198*r,ink);disc(x+d*r*.73,py,.16*r,cream);disc(x+d*r*.73,py,.08*r,'F68585');
   oval(x+d*r*.34,b+r*.87,.44*r,.28*r,ink);oval(x+d*r*.34,b+r*.85,.38*r,.24*r,cream)
  }
  oval(x,b,1.52*r,1.21*r,ink);oval(x,b,1.43*r,1.13*r,fur);
  oval(x,b+.24*r,.88*r,.58*r,cream);face(x,b,.71*r);
  for(let i=-1;i<=1;i++)oval(x+i*r*.16,b-r*.45,.075*r,.19*r,ink);
  oval(x,b+r*.54,1.25*r,.24*r,coat('ED4945'));
  for(const d of [-1,1])for(const e of [-1,1]){
   const a=x+d*r*1.09,c=y+e*r*1.16;
   for(const [col,z] of [[ink,.14],[color,.087]]){
    cx.fillStyle='#'+col;cx.fillRect(a-z*r/2,c-z*r/2-max(0,e*r*.39),z*r,r*(.39+z));
    cx.fillRect(a-z*r/2-max(0,d*r*.39),c-z*r/2,r*(.39+z),z*r)
   }
  }
  label(x,y-r*1.32,'+'+v,max(12,.24*r));burst(x,y,1.02*r);
  const cy=top+h*.84,q=min(h*.126,68);
  disc(x,cy,q,ink);disc(x,cy,q*.89,color);disc(x,cy,q*.62,ink);disc(x,cy,q*.42,'609EBF');disc(x-q*.15,cy-q*.15,q*.13,cream);
  pad(0,x,cy,max(66,q*2),max(44,q*2),L('撮る','Snap'));demoTap(x,cy,s.t-s.jump)
 }
};
