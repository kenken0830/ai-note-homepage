'use strict';
const shapes=[L('丸','Circle'),L('四角','Square'),L('ひし形','Diamond'),L('見る','Peek')];
const game={
 id:'moon-bunny',levels:[6,20,40],count:4,win:.36,loss:.52,
 tip:L('宝石を覚えて左から押そう','Remember the gems. Tap in order'),
 missed:L('次の形へ','Next gem'),hint:()=>s.t<s.show?L('覚えて','Look'):L('どの形？','Which gem?'),
 key:k=>['1','2','3','4'].indexOf(k),
 reset(n,z){
  if(n<=1||s.idx+1>=s.row.length){
   const r=randomFor(n,z);
   s.row=n<2?[0,2,1]:Array.from({length:min(6,3+Math.floor(n/7))},()=>Math.floor(r()*3));
   s.idx=0;s.show=1.15+.19*(s.row.length-3)
  }else{s.idx++;s.show=0}
  s.limit=s.show+3.2;s.peek=false;s.guess=-1;s.reward=2
 },
 demo(){if(s.t>1.62)s.guess=0},
 hit(i){
  if(s.t<s.show)return;
  if(i===3){s.peek=true;s.reward=1;return}
  s.guess=i;resolveRound(i===s.row[s.idx])
 },
 timeout(){return false},view(){return {}},
 draw(x,top,bot){
  field('CEC5FA','A791E2');
  const u=min(W/350,(bot-top)/292,2.24),y=(top+bot)/2;
  const jumping=s.feedback===1||s.mode==='demo'&&s.guess===0;
  const b=y-(52+(jumping?11:0))*u,c=coat('FE8099');
  for(const d of [-1,1]){
   oval(x+d*23*u,b-41*u,32*u,66*u,ink);
   oval(x+d*23*u,b-41*u,26*u,60*u,cream);
   oval(x+d*23*u,b-42*u,13*u,43*u,c);
   sparkle(x+d*88*u,b-24*u,14*u,gold);
   sparkle(x+d*113*u,b+6*u,8*u,cream)
  }
  oval(x,b,118*u,92*u,ink);oval(x,b,111*u,85*u,cream);face(x,b-4*u,46*u);
  for(const d of [-1,1])oval(x+d*13*u,b+35*u,30*u,22*u,c);
  disc(x,b+35*u,9*u,gold);burst(x,b,73*u);
  function gem(a,b,r,i){
   const h=['F24C78','188FB0','8C4AD0'][i],v=['FFA4B5','68E9ED','E196FA'][i];
   for(const [k,f] of [[1,ink],[.87,h],[.58,v]]){
    const q=k*r;
    if(!i)disc(a,b,q,f);
    if(i===1){cx.fillStyle='#'+f;cx.fillRect(a-q*.88,b-q*.88,q*1.76,q*1.76)}
    if(i===2)poly(f,[a,b-q*1.16],[a+q,b],[a,b+q*1.16],[a-q,b])
   }
   sparkle(a-r*.27,b-r*.31,r*.29,cream)
  }
  s.row.forEach((v,i)=>{
   const a=x+(i-(s.row.length-1)/2)*53*u,b=y+31*u;
   disc(a,b,25*u,i===s.idx?gold:ink);disc(a,b,21*u,i===s.idx?cream:'544287');
   if(s.t<s.show||i<s.idx||i===s.idx&&(s.peek||s.feedback||s.guess>=0||s.mode==='end'))gem(a,b,16*u,v);
   else label(a,b,'?',21*u,i===s.idx?ink:cream)
  });
  for(let i=0;i<4;i++){
   const a=x+(i-1.5)*82*u,b=y+102*u;
   disc(a,b,36*u,ink);disc(a,b,33*u,s.guess===i||i===3&&s.peek?gold:cream);
   if(i<3)gem(a,b,22*u,i);
   else{oval(a,b,52*u,32*u,ink);oval(a,b,43*u,24*u,'FFFFFF');disc(a,b,12*u,c);disc(a,b,7*u,ink);disc(a-3*u,b-3*u,3*u,cream)}
   pad(i,a,b,max(44,76*u),max(44,74*u),shapes[i]);
   if(i===0)demoTap(a,b+15*u,s.t-1.62)
  }
 }
};
