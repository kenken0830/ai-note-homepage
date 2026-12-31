const game={
 id:'hippo-relay',count:1,levels:[4,16,32],win:.58,loss:.87,
 key:k=>k===' '?0:-1,view:()=>({}),tip:L('水を渡して、口が開いたら注ごう','Pass water. Pour when open'),
 hint:()=>s.pass==null?L('水をためる','Fill'):s.open?L('今だ！','Pour!'):L('待って','Wait'),
 missed:L('口が閉じた','Mouth shut'),
 reset(n,z){
  let r=randomFor(n,z);s.pass=null;s.open=false;s.limit=1.95;s.water=1;
  s.from=n?1.82+r()*.74:1.95;s.until=s.from+max(.42,.68-n*.014)
 },
 update(){
  if(s.feedback)return;
  if(s.pass==null)s.water=s.t>=1.36?3:s.t>=.76?2:1;
  s.open=s.t>=s.from&&s.t<s.until
 },
 hit(){
  if(s.pass==null){s.pass=s.t;s.limit=3.22;s.lock=s.t+.38;s.reward=s.water;return}
  resolveRound(s.open)
 },
 timeout(){return false},
 demo(){if(s.t>=1.4&&s.pass==null)this.hit();if(s.t>=2.08&&!s.feedback)this.hit()},
 draw(m,t,b){
  const {o,p,text,button,hand,X,Y,k}=stage(m,t,b,'AAEDDF','44C8D5');
  const c=coat('9981D8'),q=s.pass==null?0:clamp((s.t-s.pass)/.38,0,1);
  for(let j=-3;j<=3;j++)o(j*59,233,86,38,'62D5DF')
  for(let d of [-1,1]){
   o(d*68,30,35,36,c);o(d*68,30,22,22,'FFADBE')
   o(d*36,47,62,64,c)
  }
  o(0,86,171,127,c)
  for(let d of [-1,1]){o(d*35,37,23,26,cream);o(d*34,40,13,16,ink);o(d*32,37,5,5,cream)}
  const gap=s.open?56:7;
  o(0,102,130,gap,ink);if(s.open)o(0,118,83,21,'FF7386')
  for(let d of [-1,1])o(d*37,107-gap/2,18,22,cream)
  o(0,79-gap*.43,161,54,'CCAFF3')
  for(let d of [-1,1])o(d*26,77-gap*.43,14,10,ink)
  for(let d of [-1,1]){
   const x=d*99,f=d<0?'69C550':'FF7056';
   o(x,237,129,22,'219F86');o(x,207,91,60,f);o(x,219,61,30,cream)
   for(let e of [-1,1]){o(x+e*25,184,34,35,f);o(x+e*25,184,23,24,cream);o(x+e*25,184,11,14,ink)}
   o(x,204,23,9,ink)
  }
  let x=-99+198*q,y=150-109*sin(q*PI);
  if(s.feedback>0){for(let i=0;i<6;i++)o(77-i*13,122-i*3,13,12,'36C7FF');burst(X(0),Y(100),75*k)}
  else{
   p(ink,[x-33,y-27],[x+33,y-27],[x+24,y+22],[x-24,y+22])
   p(cream,[x-29,y-24],[x+29,y-24],[x+21,y+19],[x-21,y+19])
   let h=s.water*12;
   p('30BEFA',[x-20-h*.19,y+18-h],[x+20+h*.19,y+18-h],[x+20,y+18],[x-20,y+18])
   text(x,y-3,s.water,26)
  }
  let name=s.pass==null?L('渡す','Pass'):q<1?L('飛行中','Flying'):L('注ぐ','Pour')
  o(0,279,176,63,ink);o(0,279,167,55,s.open?'77F899':gold);text(0,279,name,23)
  button(0,0,279,168,58,name);hand(39,281,s.t<1.8?1.4:2.08)
 }
}