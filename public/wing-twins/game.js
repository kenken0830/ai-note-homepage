'use strict';
const game={
 id:'wing-twins',levels:[3,9,16],count:6,win:.77,loss:.86,
 tip:L('同じ羽を2匹タッチ','Tap two matching wings'),missed:L('ちがう羽','No match'),
 reset(n,seed){
  const rand=randomFor(n,seed),wings=[0,1,2,1,2,0];
  if(n)for(let i=5;i>0;i--){const j=Math.floor(rand()*(i+1));[wings[i],wings[j]]=[wings[j],wings[i]]}
  Object.assign(s,{wings,show:max(.76,1.65-.047*n),limit:max(1.8,3.1-.063*n)})
 },
 demo(){s.a=s.t>.63?0:null;s.b=s.t>1.55?5:null;if(s.b!==null&&!s.feedback)resolveRound(true)},
 hit(i){
  if(i===s.a)return;
  if(s.a===null){s.a=i;tone(600,0,.1,.03,740)}
  else{s.b=i;resolveRound(s.wings[i]===s.wings[s.a])}
 },
 key:k=>/^[1-6]$/.test(k)?+k-1:-1,timeout(){},view:()=>({open:s.t<s.show}),
 hint:()=>s.a===null?L('同じ羽を2匹','Find a pair'):L('もう1匹','Find its twin'),
 draw(x,top,end){
  field('D1EFBB','85CC92');
  const cols=W<520&&end-top>W?2:3,rows=6/cols;
  const u=min((end-top)/rows,W/cols,254),y0=(end+top-u*rows)/2;
  let hand;
  s.wings.forEach((kind,i)=>{
   const X=x+(i%cols-(cols-1)/2)*u,Y=y0+(Math.floor(i/cols)+.5)*u;
   const chosen=s.a===i||s.b===i,open=s.t<s.show||chosen||s.feedback||s.mode!=='play';
   const r=u*.44;
   if(chosen)disc(X,Y,r*1.09,s.feedback<0?'F66B59':gold);
   disc(X,Y,r,chosen?'FFF7CE':'A6DC96');
   const color=['FF684B','4386E9','FFB409'][kind],v=Y-.06*u+sin(s.t*4+i)*u*.015;
   for(const d of [-1,1]){
    const a=open?.39+.034*cos(5*s.t+i):.11;
    for(const [h,k] of [[.24,.72],[-.19,1]]){
     const xx=X+d*r*a,yy=v+r*h;
     oval(xx,yy,r*a*2.15*k,r*.86*k,ink);
     oval(xx,yy,r*a*1.88*k,r*.74*k,open?color:'567563');
     if(open){
      if(kind===0)disc(xx,yy,r*.15*k,cream);
      if(kind===1)for(const m of [-1,1])disc(xx+m*r*.13*k,yy,r*.088*k,cream);
      if(kind===2)sparkle(xx,yy,r*.25*k)
     }
    }
    poly(ink,[X,v-r*.2],[X+d*r*.22,v-r*.68],[X+d*r*.05,v-r*.2]);
    disc(X+d*r*.22,v-r*.68,r*.062,ink)
   }
   oval(X,v+.15*r,r*.29,r*.89,ink);oval(X,v+.2*r,r*.18,r*.62,coat('774736'));
   disc(X,v-r*.2,r*.24,ink);disc(X,v-r*.2,r*.205,'FFD393');face(X,v-r*.23,r*.2);
   disc(X,Y+r*.74,r*.2,ink);label(X,Y+r*.74,i+1,max(11,r*.29),cream);
   if(chosen)burst(X,Y,r*.94);
   const b=max(44,u*.93);pad(i,X,Y,b,b,L('チョウ','Butterfly ')+(i+1));
   if(i===(s.t<1.08?0:5))hand=[X+8,Y+8,s.t-(i?1.55:.63)]
  });
  demoTap(...hand)
 }
};
