'use strict';
const game={
 id:'bird-balance',levels:[5,13,22],count:2,win:.46,loss:.6,timedChoice:true,
 tip:L('鳥が少ない方のお皿を押そう','Tap the plate with fewer birds'),
 missed:L('多い方だよ','Too many'),hint:()=>L('少ない方へ','Fewer birds'),
 key:k=>['ArrowLeft','ArrowRight'].indexOf(k),
 reset(n,z){
  const r=randomFor(n,z);
  s.target=n<2?0:Math.floor(r()*2);s.sun=n<2?0:Math.floor(r()*2);
  s.flip=n>1&&r()<.63;s.limit=max(1.22,2.35-n*.064);s.pick=-1;
  s.reward=s.sun===s.target?2:1
 },
 demo(){s.pick=s.t>.85?0:-1},
 hit(i){s.pick=i},timeout(){return s.pick===s.target},
 view(){return {few:s.flip&&s.t<s.limit*.53?1-s.target:s.target}},
 draw(x,top,bot){
  field('A5E4FA','71CACB');
  const u=min(W/360,(bot-top)/265,2.3),y=(top+bot)/2+12*u;
  const {few}=game.view();
  for(const d of [-1,1]){
   const a=x+d*145*u,b=y-98*u;
   oval(a,b,102*u,22*u,cream);disc(a-11*u,b-10*u,18*u,cream);disc(a+13*u,b-4*u,13*u,cream)
  }
  function chick(a,b,r,c){
   for(const d of [-1,1])oval(a+d*.35*r,b+r,r*.54,r*.23,ink);
   oval(a,b,2.22*r,2.12*r,ink);oval(a,b,2*r,1.9*r,c);
   oval(a,b+r*.42,1.48*r,r,cream);
   oval(a-r*.22,b-r*.87,r*.32,r*.64,c);
   for(const d of [-1,1]){
    disc(a+d*.4*r,b-r*.14,r*.13,ink);
    oval(a+d*.66*r,b+r*.12,r*.32,r*.16,'FF977B');
    oval(a+d*.97*r,b+r*.26,r*.38,r*.68,c)
   }
   poly('F26037',[a-r*.24,b],[a,b-r*.13],[a+r*.24,b],[a,b+r*.22])
  }
  poly(ink,[x,y+22*u],[x-32*u,y+102*u],[x+32*u,y+102*u]);
  const tilt=(few?1:-1)*17*u;
  poly(ink,[x-102*u,y+32*u+tilt],[x+102*u,y+32*u-tilt],[x+102*u,y+42*u-tilt],[x-102*u,y+42*u+tilt]);
  disc(x,y+37*u,14*u,ink);disc(x,y+37*u,8*u,gold);
  for(let i=0;i<2;i++){
   const a=x+(2*i-1)*89*u,b=y+(i===few?-17:17)*u;
   if(s.pick===i)oval(a,b+19*u,171*u,68*u,'FFFFFF');
   oval(a,b+18*u,157*u,51*u,ink);oval(a,b+15*u,149*u,45*u,i===s.sun?gold:'65B4EB');
   oval(a,b+10*u,138*u,27*u,cream);
   if(few!==i)for(const d of [-1,1])chick(a+d*38*u,b-14*u,23*u,'FA8978');
   chick(a,b-(few===i?20:57)*u,28*u,coat('FFCE40'));
   if(s.pick===i){disc(a,b+28*u,13*u,ink);disc(a,b+28*u,9*u,'FFFFFF')}
   burst(a,b-25*u,69*u);
   pad(i,a,y,165*u,max(44,195*u),i?L('右','Right'):L('左','Left'));
   if(i===few)demoTap(a,b+25*u,s.t-.85)
  }
 }
};
