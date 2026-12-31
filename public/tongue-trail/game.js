'use strict';
const near=(a,b)=>Math.abs(a%3-b%3)+Math.abs(Math.floor(a/3)-Math.floor(b/3))===1;
const game={
 id:'tongue-trail',count:9,levels:[3,8,15],win:.48,loss:.6,
 tip:L('となりの虫をつないで金まで','Link nearby bugs to reach gold'),
 missed:L('もう一歩','Try again'),key:k=>/^[1-9]$/.test(k)?+k-1:-1,
 reset(n,seed){
  const rand=randomFor(n,seed);
  s.limit=max(2.45,5-s.score*.13);s.path=[7];s.error=-1;
  const boards=[[0,4,8],[2,4,6],[1,3,5],[6,4,5],[8,4,3],[0,3,5],[2,3,5],[1,4,8],[1,4,6]];
  const [goal,...thorns]=boards[n>1?Math.floor(rand()*boards.length):5];
  s.goal=goal;s.thorns=thorns
 },
 hint:()=>s.t<s.lock?L('1つ戻そう','Undo one'):L('あと','Moves ')+(5-s.path.length),
 timeout(){},view:()=>({grid:'1–9, top left to bottom right; state indices 0–8'}),
 hit(i){
  const p=s.path;
  if(i===p.at(-1)&&p.length>1){p.pop();return}
  if(!near(i,p.at(-1))||s.thorns.includes(i)||p.includes(i)||p.length>=5){s.error=i;s.lock=s.t+.28;return}
  p.push(i);if(i===s.goal)resolveRound(true);else tone(380+55*p.length,0,.07,.025,640)
 },
 demo(){s.path=[7,4,1,0].slice(0,1+min(3,Math.floor(s.t/.75)))},
 draw(x,top,end){
  field('BDEBD8','68C5A3');
  const u=min(W/3.22,(end-top)/3.2,178),y=(top+end)/2;
  const at=i=>[x+(i%3-1)*u,y+(Math.floor(i/3)-1)*u];
  for(let i=0;i<9;i++){
   const [a,b]=at(i);
   disc(a,b,u*.46,'70CBA1');disc(a,b,u*.425,'E1F7AE');
   poly('BDEBD8',[a,b],[a+u*.48,b-u*.09],[a+u*.48,b+u*.06]);
   pad(i,a,b,max(44,u*.96),max(44,u*.96),String(i+1))
  }
  for(let j=1;j<s.path.length;j++){
   const [a,b]=at(s.path[j-1]),[c,d]=at(s.path[j]);
   for(const [r,col] of [[.11,ink],[.075,'F85479']]){
    cx.fillStyle='#'+col;cx.fillRect(min(a,c)-u*r,min(b,d)-u*r,abs(a-c)+2*u*r,abs(b-d)+2*u*r)
   }
  }
  for(let i=0;i<9;i++){
   const [a,b]=at(i),r=u*.32;
   if(i===7){
    for(const d of [-1,1]){disc(a+d*r*.63,b-r*.57,r*.53,ink);disc(a+d*r*.63,b-r*.57,r*.43,cream);disc(a+d*r*.58,b-r*.6,r*.24,ink)}
    oval(a,b+r*.17,2.36*r,r*1.55,ink);oval(a,b+r*.17,2.16*r,r*1.34,coat('51B952'));
    oval(a,b+r*.26,r*1.45,r*.66,ink);oval(a,b+r*.38,r*.84,r*.32,'F85479')
   }else if(s.thorns.includes(i)){
    for(let k=0;k<8;k++){
     const v=k*PI/4;poly(ink,...[-.42,0,.42].map(h=>[a+r*cos(v+h)*(h?.58:1),b+r*sin(v+h)*(h?.58:1)]))
    }
    disc(a,b,r*.58,ink);for(const d of [-1,1])disc(a+d*r*.23,b,r*.105,'FF815C')
   }else if(s.path.includes(i)){
    disc(a,b,r*.55,ink);disc(a,b,r*.43,'F85479');sparkle(a,b,r*.31)
   }else{
    const g=i===s.goal;
    if(g){disc(a,b,r*1.22,gold);disc(a,b,r*1.06,'FFF2A5')}
    for(const d of [-1,1]){disc(a+d*r*.58,b-r*.24,r*.49,ink);disc(a+d*r*.58,b-r*.24,r*.4,'F8FFFF')}
    oval(a,b,r*1.31,r*1.64,ink);oval(a,b,r*1.11,r*1.43,g?gold:'FFFFFF');face(a,b-r*.16,r*.79);
    if(g)for(let j=-1;j<=1;j++)sparkle(a+j*r*.58,b-r*(1.04-.22*abs(j)),r*.28,'FF8B15')
   }
   if(i===s.error&&s.t<s.lock)label(a,b,'×',u*.69,'EC3949');
   if(i!==7&&!s.thorns.includes(i))label(a-u*.31,b+u*.29,i+1,u*.17);
  }
  const [a,b]=at(s.goal);burst(a,b,u*.45);
  if(s.mode==='demo')demoTap(...at([4,1,0,0][min(3,Math.floor(s.t/.75))]),s.t%.75-.53)
 }
};
