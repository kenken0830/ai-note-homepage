'use strict';
const trains=[[3,3,4,2],[1,1,5,5],[3,2,4,3],[2,3,4,3],[2,3,4,2,1],[3,3,3,2,1],[1,3,4,2,2],[2,3,2,1,3,1],[1,3,1,3,2,2],[2,2,3,4,1]];
const game={
 id:'twin-freight',levels:[1,5,10],count:3,win:.66,loss:.6,
 tip:L('荷物を分けて左右を6にしよう','Fill both cars to six'),
 missed:L('積み直そう','Try again'),hint:()=>s.stuck?L('戻そう','Undo'):s.t<s.warn?L('入りません','Too big'):L('両方を6に','Six each'),
 key:k=>['ArrowLeft','ArrowRight','ArrowDown'].indexOf(k),
 reset(n,z){
  const r=randomFor(n,z);
  s.queue=trains[n<2?0:Math.floor(r()*min(10,n+3))].slice();
  s.moves=[];s.loads=[0,0];s.limit=16;s.warn=0;s.stuck=false
 },
 demo(){
  const k=s.t<.74?0:s.t<1.44?1:s.t<2.14?2:3;
  s.moves=[0,0,1].slice(0,k);s.loads=[min(k,2)*3,k>2?4:0]
 },
 hit(i){
  const v=s.queue[s.moves.length];s.warn=0;
  if(i===2){
   if(!s.moves.length)return;
   s.loads[s.moves.pop()]-=s.queue[s.moves.length]
  }else if(s.loads[i]+v>6)s.warn=s.t+.5;
  else{s.loads[i]+=v;s.moves.push(i)}
  s.lock=s.t+.19;
  s.stuck=s.loads.every(q=>q+s.queue[s.moves.length]>6);
  if(s.moves.length===s.queue.length)resolveRound(true)
 },
 timeout(){return false},view(){return {}},
 draw(x,top,bot){
  field('FFDBA5','7CC583');
  const u=min(W/360,(bot-top)/288,2.3),y=(top+bot)/2;
  function box(a,b,w,h,c,r=0){
   cx.fillStyle='#'+c;cx.beginPath();cx.roundRect(a-w/2,b-h/2,w,h,r);cx.fill()
  }
  for(let i=0;i<7;i++)oval(W*i/6,y+112*u,150*u,(i%2?105:156)*u,i%2?'9CD884':'72BF91');
  box(x,y+84*u,W,60*u,'72BF91');
  box(x,y+71*u,W,8*u,ink);
  for(let i=-12;i<=12;i++)box(x+i*41*u,y+78*u,26*u,6*u,'836054');
  const k=s.moves.length;
  s.queue.forEach((v,j)=>{
   const a=x+(j-(s.queue.length-1)/2)*54*u,b=y-94*u;
   if(j<k){disc(a,b,6*u,ink);return}
   const q=(j===k?24:19)*u;
   box(a,b,q*2,q*2,ink,5*u);box(a,b,q*2-5*u,q*2-5*u,j===k?gold:cream,3*u);
   box(a,b-q*.73,7*u,q*.45,'E98747');
   label(a,b+3*u,v,q*1.2);
   if(j===k)poly(ink,[a-7*u,b+29*u],[a+7*u,b+29*u],[a,b+37*u])
  });
  const off=s.mode==='play'&&s.feedback===1?W*Math.pow(clamp((s.t-s.at)/.65,0,1),2):0;
  box(x+off,y+41*u,72*u,9*u,ink);
  for(let i=0;i<2;i++){
   const a=x+(i*2-1)*86*u+off,b=y+20*u;
   for(const d of [-1,1]){
    disc(a+d*44*u,b+32*u,16*u,ink);disc(a+d*44*u,b+32*u,9*u,cream);disc(a+d*44*u,b+32*u,5*u,'77628C')
   }
   box(a,b,152*u,61*u,ink,9*u);box(a,b,145*u,54*u,i?coat('408BC1'):'EB6345',6*u);
   box(a,b,86*u,37*u,cream,17*u);label(a,b,s.loads[i]+' / 6',23*u);
   for(let j=0;j<6;j++){
    const l=a+(j-2.5)*24*u;
    if(j>=s.loads[i]){disc(l,b-45*u,6*u,ink);disc(l,b-45*u,4*u,cream)}
    else{box(l,b-45*u,24*u,28*u,ink,2*u);box(l,b-45*u,20*u,24*u,gold);box(l,b-53*u,6*u,9*u,cream)}
   }
   if(s.mode!=='end')pad(i,a-off,b-8*u,159*u,max(44,119*u),i?L('右','Right'):L('左','Left'));
   else buttons[i].hidden=true;
   burst(a,b,57*u);
   if(!i){demoTap(a,b,s.t-.74);demoTap(a,b,s.t-1.44)}else demoTap(a,b,s.t-2.14)
  }
  if(s.mode==='end'){buttons[2].hidden=true;return}
  const name=L('戻す','Undo'),by=y+111*u;
  box(x,by,113*u,45*u,ink,22*u);label(x,by,name,20*u,s.stuck?gold:cream);
  if(s.mode!=='end')pad(2,x,by,113*u,max(44,46*u),name);else buttons[2].hidden=true
 }
};
