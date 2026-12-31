const game={
 id:'pie-pals',levels:[8,30,62],count:3,win:.54,loss:1.12,
 tip:L('ねこの手がないパイを押そう','Tap a pie away from the paw'),
 missed:L('手がごっつん','Same pie!'),hint:()=>L('大きい数は？','Biggest free?'),
 key:k=>['1','2','3'].indexOf(k),view:()=>({}),
 reset(n,z){
  const r=randomFor(n,z),v=[1,2,3];
  for(let i=2;i;i--){let j=Math.floor(r()*(i+1));[v[i],v[j]]=[v[j],v[i]]}
  s.pies=n?v:[2,1,3];s.paw=n?Math.floor(r()*3):1;s.switchAt=n>3&&r()<.6?.55+r()*.45:10;
  s.other=(s.paw+1+Math.floor(r()*2))%3;s.limit=max(1.25,2.65-n*.044)
 },
 update(){if(!s.feedback&&s.t>=s.switchAt)s.paw=s.other},
 hit(i){s.a=i;s.reward=s.pies[i];resolveRound(i!==s.paw)},timeout(){return false},
 demo(){if(s.t>=.96&&!s.feedback)this.hit(2)},
 draw(m,t,b){
  const {o,p,text,button,hand,paw,cat,X,Y,k}=stage(m,t,b,'FFD9B1','FAB18B')
  for(let i=-3;i<=3;i++){o(i*58,7,59,40,i%2?'FF7166':cream)}
  cat(0,98,coat('F59B44'))
  const a=(s.paw-1)*110;
  p('F59B44',[-22,124],[19,124],[a+16,192],[a-16,192])
  for(let i=0;i<3;i++){
   let x=(i-1)*110,y=216-(s.feedback>0&&s.a===i?18:0)
   o(x,y,108,100,s.a===i?(s.feedback>0?'1DBF97':'FF4354'):cream)
   o(x,y,96,87,'BB592F');o(x,y,93,79,gold)
   for(let j=0;j<16;j++)o(x+39*cos(j*PI/8),y+33*sin(j*PI/8),13,13,'FFE095')
   o(x,y,72,60,['D83B62','834D98','CF4C28'][s.pies[i]-1])
   for(let j=-1;j<=1;j++)p('FFCA67',[x+j*16-12,y-19],[x+j*16-6,y-23],[x+j*16+12,y+19],[x+j*16+6,y+23])
   o(x,y,44,44,ink);text(x,y,s.pies[i],31,cream)
   text(x,284,i+1,16)
   button(i,x,224,105,127,L('パイ','Pie ')+(i+1))
   if(s.a===i)burst(X(x),Y(y),53*k)
  }
  paw(a,184,'FA9A41');if(s.a!=null)paw((s.a-1)*110,245,coat('77BFFF'))
  hand(110,229,.96)
 }
}
