'use strict';
const game={
 id:'crab-leap',count:1,levels:[6,15,28],win:.61,loss:.84,
 tip:L('真珠の方へカニをはじく','Swipe the crab toward the pearl'),missed:L('空ぶり','Miss'),
 reset(n,seed){Object.assign(s,{target:n?Math.floor(randomFor(n*n+17*n,seed)()*3):2,limit:max(.78,2.2-n*.06),jump:null,origin:null})},
 demo(){if(s.t>1.36&&!s.feedback)this.hit(2)},
 hit(i){s.jump=i;resolveRound(i===s.target)},
 key:k=>['ArrowLeft','ArrowUp','ArrowRight'].indexOf(k),
 cancel(){s.origin=null},
 bind(){
  const b=buttons[0];b.onclick=()=>{};
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||paused||document.hidden)return;
   e.preventDefault();
   if(s.mode==='demo')begin();
   if(s.mode!=='play'||s.feedback)return;
   b.setPointerCapture?.(e.pointerId);s.origin=[e.clientX,e.clientY,e.pointerId]
  };
  b.onpointercancel=()=>game.cancel();
  b.onpointerup=e=>{
   if(!s.origin||s.origin[2]!==e.pointerId)return;
   const dx=e.clientX-s.origin[0],dy=e.clientY-s.origin[1];game.cancel();
   if(max(abs(dx),abs(dy))<18)return;
   if(abs(dx)>abs(dy))press(dx<0?0:2);
   else if(dy<0)press(1)
  }
 },
 timeout(){return false},view:()=>({directions:['left','up','right']}),
 hint:()=>L('真珠へはじく','Swipe to pearl'),
 draw(x,top,end){
  field('FFE3A8','EDB671');
  const u=min(W*.48,(end-top)*.47,306),y=(top+end)/2+.28*u;
  const dest=i=>[x+(i-1)*u*.72,y-(i===1?.97:.045)*u];
  for(let i=0;i<3;i++){
   const [X,Y]=dest(i),r=u*.226;
   for(let j=-2;j<=2;j++){
    const d=j*.35;
    disc(X+r*1.02*sin(d),Y+r*(.8-cos(d)),r*.545,ink)
   }
   for(let j=-2;j<=2;j++){
    const d=j*.35;
    disc(X+r*1.02*sin(d),Y+r*(.8-cos(d)),r*.47,i===s.target?'ED6490':'BF8E70')
   }
   oval(X,Y+.52*r,r*2.53,r*.97,ink);oval(X,Y+.52*r,r*2.33,r*.79,'754454');
   oval(X,Y+.84*r,r*2.07,r*.48,'FF9096');
   if(i===s.target){
    const cy=Y-r*(.35+.08*sin(6*s.t));
    disc(X,cy,.88*r,ink);disc(X,cy,.81*r,'50DACC');disc(X,cy-.17*r,.64*r,cream);
    sparkle(X+r*.72,cy-r*.76,r*.49,'FFFFFF');sparkle(X-.86*r,cy-.45*r,.28*r,'FFFFFF')
   }
  }
  const t=s.jump===null?0:clamp((s.t-s.at)/.42,0,1),[dx,dy]=dest(s.jump??1);
  const X=x+(dx-x)*t,Y=y+(dy-y)*t-u*.21*sin(t*PI),r=u*.25,c=coat('EF5036');
  for(const d of [-1,1]){
   for(let i=0;i<3;i++){
    const k=.5+i*.3;
    poly(ink,[X+d*r*k,Y],[X+d*r*(k+.42),Y+r*.52],[X+d*r*(k+.31),Y+r*(.86-.13*i)],[X+d*r*(k+.23),Y+r*.58],[X+d*r*(k-.2),Y])
   }
   const A=X+d*r*1.27,B=Y-r*(.45+.1*sin(s.t*6));
   oval(X+d*r,Y,r*.8,r*.29,ink);disc(A,B,r*.51,ink);disc(A,B,r*.45,c);
   poly(ink,[A-.25*r,B-.43*r],[A,B],[A+.22*r,B-.45*r]);
   disc(X+d*r*.48,Y-.57*r,r*.355,ink);disc(X+d*r*.48,Y-.57*r,r*.3,cream);
   disc(X+d*r*.48,Y-.57*r,r*.172,ink);disc(X+d*r*.45,Y-.63*r,r*.05,cream)
  }
  oval(X,Y+.12*r,2.2*r,1.27*r,ink);oval(X,Y+.12*r,2.08*r,1.14*r,c);
  oval(X,Y+.34*r,1.47*r,.63*r,'FFB780');oval(X,Y+.22*r,.46*r,.29*r,ink);
  for(const d of [-1,1])oval(X+d*r*.61,Y+.05*r,.33*r,.145*r,'FFC8AB');
  burst(X,Y,1.4*r);
  const b=max(44,u*.94);pad(0,x,y,b,b,game.tip);
  if(s.t<1.68)demoTap(x+u*.61*clamp((s.t-.58)/.78,0,1),y+8,max(0,.58-s.t,s.t-1.36))
 }
};


