'use strict';
const toggle=(m,i)=>m^(1<<i)^(1<<((i+1)%7))^(1<<((i+6)%7));
const moves=[];
for(let m=1;m<128;m++){
 let b=127;
 for(let i=0;i<7;i++)if(m>>i&1)b=toggle(b,i);
 moves[b]=Math.log2(m&-m)
}
const game={
 id:'moon-to-sun',count:7,levels:[3,8,15],tip:L('真ん中の月を押して太陽に','Tap the middle moon of three'),
 reset(n,k){
  let b=127,pool=[0,1,2,3,4,5,6],rng=randomFor(n,k);
  for(let i=0;i<min(4,1+Math.floor(n/2));i++){
   const j=n<2?0:Math.floor(rng()*pool.length);b=toggle(b,pool.splice(j,1)[0])
  }
  s.bits=b;s.last=-1;s.limit=41;s.help=n<2?0:2.4;s.reward=1
 },
 hit(i){
  s.bits=toggle(s.bits,i);s.last=i;s.lock=s.t+.13;s.help=s.t+2.4;
  if(s.bits===127)resolveRound(true);else tone(365,0,.09,.026,510)
 },
 win:.55,loss:.4,key:k=>['1','2','3','4','5','6','7'].indexOf(k),
 demo(){if(s.t>1.19&&!s.feedback)game.hit(0)},
 hint:()=>L('全部太陽に','All suns!'),view:()=>({hint:s.t>=s.help?moves[s.bits]:null}),
 draw(x,top,end){
  const h=end-top,y=top+h*.5,r=min(W*.343,h*.356,203),q=r*.319;
  field('30305F','454886');
  for(let i=0;i<44;i++){
   const a=i*2.39,d=r*(1.46+(i%8)*.19);sparkle(x+d*cos(a),y+d*sin(a),3+i%4,'9195D6')
  }
  disc(x,y,r*1.035,'777FC1');disc(x,y,r*.965,'30305F');
  disc(x,y,r*.515,'52508E');disc(x,y,r*.468,coat('7567B4'));
  let count=0;
  for(let i=0;i<7;i++){
   const a=2*PI*i/7-PI/2,u=x+r*cos(a),v=y+r*sin(a),sun=(s.bits>>i)&1;
   count+=sun;
   if(s.t>=s.help&&moves[s.bits]===i)disc(u,v,q*1.28,'67F7F5');
   disc(u,v,q*1.1,ink);
   if(sun){
    for(let j=0;j<10;j++){
     const z=j*PI/5;
     poly('FF9A3C',[u+q*cos(z),v+q*sin(z)],[u+.66*q*cos(z-.35),v+.66*q*sin(z-.35)],[u+.66*q*cos(z+.35),v+.66*q*sin(z+.35)])
    }
    disc(u,v,q*.72,gold);face(u,v,q*.61)
   }else{
    disc(u,v,q*.9,'E6F3FF');disc(u+q*.34,v-q*.24,q*.69,ink);
    sparkle(u+q*.37,v-q*.2,q*.36,cream)
   }
   const z=max(44,q*2.12);
   pad(i,u,v,z,z,(i+1)+L(sun?' 太陽':' 月',sun?' Sun':' Moon'));
   if(s.mode!=='end')label(x+r*.525*cos(a),y+r*.525*sin(a),i+1,max(11,q*.36),cream)
  }
  label(x,y,count+'/7',q*.79,cream);burst(x,y,r*.77);demoTap(x,y-r,s.t-1.19)
 }
};

