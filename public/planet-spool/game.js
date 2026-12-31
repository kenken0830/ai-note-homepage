'use strict';
const game={
 id:'planet-spool',count:3,levels:[8,24,50],win:.55,loss:.72,
 tip:L('光る端を押して、中央で巻く','Tap the lit end, then the spool'),
 missed:L('帯が切れた','Snapped!'),key:k=>['ArrowLeft',' ','ArrowRight'].indexOf(k),
 reset(n,z){
  const r=randomFor(n,z);
  s.ends=Array.from({length:4},()=>r()<.5?0:2);
  s.limit=5;s.target=s.ends[0]
 },
 hint:()=>s.n?L('巻く +','Bank +')+s.n*(s.n+1)/2:L('光る端','Lit end'),
 hit(i){
  if(i===1&&!s.n)return;
  if(i===1){s.gain=s.n*(s.n+1)/2;resolveRound(true);return}
  if(i!==s.target){resolveRound(false);return}
  s.n++;s.lock=s.t+.23;s.target=s.ends[s.n]??1;
  if(s.n===4)this.hit(1);else tone(360+s.n*80,0,.1,.03,710)
 },
 timeout(){return false},view:()=>({bank:s.n*(s.n+1)/2}),
 demo(){s.n=min(2,Math.floor(s.t/.84));s.target=s.n===2?1:s.ends[s.n];if(s.t>2.5)s.feedback=1},
 draw(x,top,b){
  field('B7B9FF','8887DA');
  const u=min(W/3.35,(b-top)/3.55,172),y=(top+b)/2-.34*u,r=u*(1.14-s.n*.09);
  for(let i=0;i<21;i++)sparkle((i*163)%W,top+(i*97)%(b-top),4+3*sin(i+s.t),cream);
  const a=coat('4576CD');
  disc(x,y,r+5,ink);disc(x,y,r,a);
  for(let j=-2;j<=2;j++){
   const v=j*.32;
   oval(x,y+v*r,1.92*r*Math.sqrt(1-v*v),.24*r,j%2?'74E1CC':'AFEAA8')
  }
  oval(x,y,r*1.47,r*.87,a);face(x,y-.08*r,r*.85);
  for(let i=0;i<3;i++){
   const d=i-1,X=x+d*1.12*u,Y=y+u*(d?.84:1.41),lit=s.target===i;
   if(d){
    const k=lit?gold:'777CBC';
    poly(ink,[x+d*r*.7,y+.29*r],[X+d*u*.28,Y-.1*u],[X,Y+.28*u],[x+d*r*.38,y+.56*r]);
    poly(k,[x+d*r*.69,y+.34*r],[X+d*u*.22,Y-.1*u],[X,Y+.2*u],[x+d*r*.44,y+.55*r]);
    disc(X,Y,.36*u+3,ink);disc(X,Y,.36*u,k);
    if(lit)sparkle(X,Y,u*.27);else disc(X,Y,.12*u,ink)
   }else{
    disc(X,Y,.39*u+3,ink);disc(X,Y,.39*u,s.n?gold:cream);
    for(let j=0;j<s.n;j++)oval(X,Y-u*.34-j*5,u*.54,9,'F67555');
    label(X,Y,s.n?'+'+s.n*(s.n+1)/2:L('巻く','Roll'),min(26,u*.29))
   }
   pad(i,X,Y,max(44,u*.87),max(44,u*.86),[L('左','Left'),L('巻く','Roll'),L('右','Right')][i]);
   if(lit)demoTap(X,Y,s.t-s.n*.84-.54)
  }
  burst(x,y,r*1.22)
 }
};