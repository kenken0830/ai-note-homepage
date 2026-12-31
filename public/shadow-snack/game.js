const game={
 id:'shadow-snack',levels:[5,14,25],count:2,win:.57,loss:.94,
 tip:L('実に重なったら肉球を押そう','Tap the paw on overlap'),
 key:k=>k===' '?0:k.toLowerCase()==='l'?1:-1,view:()=>({}),
 hint:()=>s.ready?L('つかめ！','Grab!'):L('実をねらえ','Aim for fruit'),
 missed:L('空振り','Miss!'),
 reset(n,z){
  const r=randomFor(n,z);
  s.fruit=n?Math.floor(r()*165)-82:36;s.freeze=null;s.limit=3.25;s.x=-127;s.ready=false;
  s.speed=n?2.15+r()*.5+min(n*.037,1.3):2.3
 },
 update(){
  if(s.feedback)return;
  const t=s.t-(s.freeze==null?0:min(.6,s.t-s.freeze));
  s.x=-127*cos(t*s.speed);s.ready=abs(s.x-s.fruit)<=24
 },
 hit(i){if(i){if(s.freeze==null)s.freeze=s.t;return}resolveRound(s.ready)},
 timeout(){return false},
 demo(){if(s.t>=.8&&s.freeze==null)this.hit(1);if(s.t>=1.25&&!s.feedback)this.hit(0)},
 draw(m,t,b){
  const {o,p,text,button,hand,paw,cat,X,Y,k}=stage(m,t,b,'C7C3FF','A098E6');
  const x=s.x,f=s.feedback>0?0:s.fruit,y=s.feedback>0?186:64;
  o(0,132,338,248,'FFF1BE')
  for(let i=-2;i<=2;i++)sparkle(X(59*i),Y(107+sin(i)*21),9*k,'FFB23D')
  p(ink,[-29,182],[x-14,72],[x+14,72],[32,181])
  paw(x,66,ink)
  cat(0,178,coat('FF9935'),true)
  for(let d of [-1,1])paw(d*47,218,coat('FF9935'))
  if(!s.feedback||s.feedback<0)p('74964A',[f-2,14],[f+2,14],[f+2,56],[f-2,56])
  o(f+9,y-23,24,13,'319667');o(f,y,43,43,cream);o(f,y,37,37,'EA365C');o(f-7,y-6,9,10,'FFAB91')
  if(s.ready){for(let i=-1;i<=1;i++)o(x+i*14,51+abs(i)*3,11,12,ink)}
  burst(X(f),Y(y),38*k)
  const lit=s.freeze==null||s.t-s.freeze<.6;
  o(-92,277,75,74,ink);o(-92,277,68,67,lit?gold:'ADA4CA')
  o(-92,270,31,32,lit?cream:ink);o(-92,288,20,11,ink)
  text(-92,271,'L',15,lit?ink:cream)
  o(36,277,146,74,ink);o(36,277,138,66,s.ready?'55E789':cream)
  paw(36,276,ink)
  button(0,36,277,140,70,L('つかむ','Grab'));button(1,-92,277,72,70,L('ランプ','Lamp'))
  if(s.t<1)hand(-84,276,.8);else hand(57,275,1.25)
 }
}