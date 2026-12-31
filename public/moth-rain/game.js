'use strict';
const game={
 id:'moth-rain',count:3,levels:[8,23,48],win:.58,loss:.75,
 tip:L('蛾の下のキノコを押そう','Tap the mushroom below the moth'),
 missed:L('蛾の下だよ','Find the moth'),key:k=>['1','2','3'].indexOf(k),
 reset(n,z){
  if(n<=1)s.growth=[0,0,0];
  const r=randomFor(n,z);
  s.target=Math.floor(r()*3);s.flash=.24+r()*.34;s.limit=2.3
 },
 view(){const t=s.feedback?s.at:s.t;return {bonus:t>=s.flash&&t<s.flash+.37}},
 hint(){return this.view().bonus?L('金の羽 +2','Gold +2'):L('蛾の下','Below moth')},
 hit(i){
  if(i===s.target){
   s.gain=this.view().bonus?2:1;
   s.growth[i]=s.growth[i]%3+1
  }
  resolveRound(i===s.target)
 },
 timeout(){return false},
 demo(){
  if(s.t>.68&&!s.feedback){s.feedback=1;s.at=.68;s.growth[s.target]=2}
  if(s.t>1.7){s.t=0;s.feedback=0;s.target=(s.target+1)%3}
 },
 draw(x,top,b){
  const u=min(W/3.32,(b-top)/3.25,194),y=(top+b)/2+.64*u;
  field('BBE9BB','65BB85');
  for(let i=0;i<11;i++){
   const l=(i*203)%W;
   oval(l,b,u*1.3,u*(.87+.47*sin(i)),'80CA86');
   for(let j=0;j<3;j++)oval(l+j*14,b-10-j*6,8,23,'388D78')
  }
  for(let i=0;i<3;i++){
   const X=x+(i-1)*1.08*u,chosen=i===s.target,k=chosen&&s.feedback===1?clamp((s.t-s.at)/.35,0,1):1;
   const h=.12*u*(s.growth[i]-(1-k)),Y=y-h;
   oval(X,y+.15*u,.56*u,.79*u,ink);oval(X,y+.15*u,.5*u,.73*u,cream);
   oval(X,y-h/2,.51*u,.76*u+h,cream);
   face(X,y+.22*u,.255*u);
   const c=coat(['ED6148','CF5392','D98B23'][i]);
   oval(X,Y,.99*u,.31*u,ink);oval(X,Y-.16*u,.92*u,.68*u,ink);
   oval(X,Y-.14*u,.87*u,.61*u,c);oval(X,Y,.93*u,.22*u,c);
   for(let j=-1;j<=1;j++)disc(X+j*.24*u,Y-(j?.16:.31)*u,u*(j?.062:.095),cream);
   label(X,y+.72*u,i+1,min(23,u*.22));
   pad(i,X,y-.09*u,.99*u,1.38*u,L('キノコ','Mushroom ')+(i+1));
   if(!chosen)continue;
   const m=y-1.65*u+.045*u*sin(s.t*7),g=this.view().bonus;
   for(let j=-1;j<=1;j++)oval(X+j*.25*u,m-.21*u,.58*u,(j?.31:.54)*u,'F9FCF0');
   for(let j=0;j<8;j++){
    const f=(s.t*1.8+j*.37)%1;
    oval(X+u*(j-3.5)*.103,m+u*.27+f*(Y-m-.74*u),.036*u,.114*u,'3288C4')
   }
   for(const d of [-1,1]){
    const v=.3+.09*cos(s.t*14);
    oval(X+d*.19*u,m,v*u,.43*u,ink);oval(X+d*.19*u,m,v*u*.84,.37*u,g?gold:'AD94F8');
    disc(X+d*.21*u,m-.04*u,.053*u,cream)
   }
   oval(X,m,.15*u,.42*u,ink);disc(X,m-.14*u,.105*u,ink);
   if(g)sparkle(X,m,.15*u);
   burst(X,Y,.54*u);demoTap(X,Y,s.t-.68)
  }
 }
};