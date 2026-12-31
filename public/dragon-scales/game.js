'use strict';
function tile(x,y,w,h,r,c){
 cx.fillStyle='#'+c;cx.beginPath();cx.roundRect(x-w/2,y-h/2,w,h,r);cx.fill()
}
const dye=['E64753','176ABA','128667','AC439C'];
function mark(x,y,r,i){
 if(i===0)disc(x,y,r*.83,cream);
 if(i===1)poly(cream,[x,y-r],[x+r,y+r*.76],[x-r,y+r*.76]);
 if(i===2)tile(x,y,1.6*r,1.6*r,2,cream);
 if(i===3)sparkle(x,y,r*1.3)
}
function number(x,y,r,i){disc(x,y,r,ink);label(x,y,i+1,r*1.36,cream)}
function layout(x,top,end,h,w=360){
 const k=min(W/(w+16),(end-top)/h,1.65);
 return [k,(top+end-h*k)/2]
}

const game={
 id:'dragon-scales',levels:[2,6,13],count:3,win:.57,loss:.68,
 tip:L('胸と同じ印を3枚','Match the chest three times'),missed:L('印がちがう','Wrong mark'),
 reset(n,seed){
  const rand=randomFor(n||1,seed);
  s.color=Math.floor(rand()*3);s.slot=Math.floor(rand()*3);s.turn=[1+Math.floor(rand()*2),1+Math.floor(rand()*2)];
  s.limit=max(2.4,4.9-n*.12);s.fly=-1
 },
 key:k=>/^[123]$/.test(k)?+k-1:-1,timeout(){},view:()=>({}),
 hint:()=>L('同じ印 ','Match ')+s.n+'/3',
 hit(i){
  s.fly=i;s.when=s.t;
  if(i!==s.slot)return resolveRound(false);
  if(++s.n===3)return resolveRound(true);
  s.slot=(s.slot+s.turn[s.n-1])%3;s.lock=s.t+.2;tone(420,0,.12,.04,680)
 },
 demo(){if(s.n<3&&s.t>.72+s.n*.87)this.hit(s.slot)},
 draw(x,top,end){
  field('AEE9DB','62C5B1');
  const [k,y]=layout(x,top,end,406),c=coat('3460A2'),cy=y+(137+4*sin(s.t*5))*k;
  const X=a=>x+a*k,Y=a=>cy+a*k;
  for(const d of [-1,1]){
   poly(c,[X(62*d),Y(37)],[X(165*d),Y(5)],[X(147*d),Y(48)],[X(160*d),Y(76)],[X(126*d),Y(71)],[X(116*d),Y(104)],[X(64*d),Y(83)]);
   poly('77C7E6',[X(83*d),Y(50)],[X(151*d),Y(20)],[X(124*d),Y(57)],[X(113*d),Y(81)]);
   poly(gold,[X(42*d),Y(-58)],[X(94*d),Y(-121)],[X(86*d),Y(-47)]);
   oval(X(d*83),Y(-36),60*k,37*k,c)
  }
  oval(x,Y(68),163*k,164*k,c);oval(x,Y(84),115*k,124*k,cream);
  oval(x,cy,207*k,159*k,c);
  for(const d of [-1,1]){
   disc(X(d*46),Y(-14),22*k,cream);disc(X(d*45),Y(-10),14*k,ink);disc(X(d*48),Y(-15),5*k,cream);
   oval(X(d*76),Y(12),25*k,12*k,'FF8F81')
  }
  oval(x,Y(41),104*k,66*k,ink);oval(x,Y(58),65*k,24*k,'FF7186');
  for(const d of [-1,1])poly(cream,[X(36*d),Y(24)],[X(20*d),Y(24)],[X(28*d),Y(42)]);
  oval(x,Y(14),102*k,37*k,'75DACA');
  for(const d of [-1,1])disc(X(d*17),Y(11),4*k,ink);
  for(let i=0;i<3;i++)disc(X((i-1)*23),Y(-51),9*k,i<s.n?gold:ink);
  function gem(a,b,r,j){
   for(const [f,m] of [[ink,1],[dye[j],.91]]){
    disc(a,b-r*.12,r*m,f);poly(f,[a-r*m*.83,b+r*.4*m],[a+r*m*.83,b+r*.4*m],[a,b+r*1.26*m])
   }
   mark(a,b,r*.47,j)
  }
  gem(x,Y(103),27*k,s.color);
  const by=y+345*k;
  for(let i=0;i<3;i++){
   const a=X((i-1)*116),j=(i-s.slot+s.color+3)%3;
   gem(a,by,44*k,j);number(a-32*k,by-32*k,14*k,i);
   pad(i,a,by,max(44,108*k),max(44,110*k),String(i+1))
  }
  if(s.fly>=0&&s.t-s.when<.22&&s.feedback>=0){
   const q=(s.t-s.when)/.22;gem(X((s.fly-1)*116*(1-q)),by+(Y(40)-by)*q,32*k,s.color)
  }
  burst(x,cy,116*k);demoTap(X((s.slot-1)*116),by+12,s.t-.72-s.n*.87)
 }
};
