'use strict';
const game={
 id:'prism-flutter',count:2,levels:[6,14,22],win:.45,loss:.45,
 tip:L('金に光った羽をタッチ','Tap each wing as it turns gold'),
 missed:L('次の光へ','Next flash'),key:k=>['ArrowLeft','ArrowRight'].indexOf(k),
 reset(n,seed){
  const rand=randomFor(n,seed);
  s.first=n>1?+(rand()>.5):0;s.filled=[false,false];
  s.width=max(.55,1.17-.036*s.round);s.split=s.width+.16+rand()*.23;
  s.limit=s.split+s.width+.08;s.flash=-1
 },
 lit(i){const dt=s.t-(i===s.first?0:s.split);return !s.filled[i]&&dt>=0&&dt<s.width},
 hint(){return s.t<s.lock?L('光を待って','Wait'):s.t<s.flash?'+1':L('金の羽へ','Find gold')},
 hit(i){
  if(s.filled[i])return;
  if(!this.lit(i)){s.lock=s.t+.35;tone(220,0,.12,.025,110);return}
  s.filled[i]=true;s.flash=s.t+.34;
  if(i!==s.first)resolveRound(true);
  else{s.score++;tone(540,0,.19,.04,890)}
 },
 timeout(){},view(){return {goldWing:[0,1].find(i=>this.lit(i))??-1}},
 demo(){s.filled[s.first]=s.t>.8;s.filled[1-s.first]=s.t>s.split+.65;if(s.t>3.1)reset()},
 draw(x,top,end){
  field('C9DBFF','999ADE');
  const u=min(W*.233,(end-top)/3.48,193),y=(top+end)/2;
  for(let k=0;k<7;k++){
   const a=(k+.3)*W/6.7,b=H-8-14*cos(k*5);
   for(let j=0;j<5;j++)disc(a+12*cos(j*1.257),b+12*sin(j*1.257),10,k%2?cream:'F6ABDD');
   disc(a,b,7,gold)
  }
  for(let i=0;i<2;i++){
   const d=i?1:-1,lit=this.lit(i),done=s.filled[i],c=coat('256AD8');
   const point=([a,b])=>[x+a*u*d,y+b*u];
   const hub=point([.87,-.14]),edge=[[.08,-.3],[.7,-1.14],[1.72,-1.48],[2,-.98],[1.8,-.27],[1.31,.2],[1.54,.95],[1.08,1.43],[.52,1.19],[.1,.51]];
   poly(ink,...edge.map(point));
   for(let k=0;k<10;k++){
    const inside=j=>{const [a,b]=point(edge[j%10]);return [hub[0]+.91*(a-hub[0]),hub[1]+.91*(b-hub[1])]};
    poly((lit?['FFC32B','FFF490','FF9433']:done?[c,'55DDD5','DE9AFF']:['829EDD','F9F3FF','A8C5F8'])[k%3],hub,inside(k),inside(k+1))
   }
   const [a,b]=hub;
   disc(a,b,u*.435,ink);disc(a,b,u*.37,lit?gold:done?c:'AFBFE7');
   if(lit||done)sparkle(a,b,u*.31);
   if(lit)for(let j=0;j<6;j++)sparkle(a+u*.57*cos(j*PI/3),b+u*.57*sin(j*PI/3),u*.096);
   if(done)burst(a,b,u*.6);
   pad(i,x+d*u,y,1.94*u,2.94*u,i?L('右','Right'):L('左','Left'));
   if(s.mode==='demo')demoTap(a,b,s.t-(i===s.first?.78:s.split+.64))
  }
  for(const d of [-1,1]){
   poly(ink,[x,y-.4*u],[x+d*.35*u,y-1.06*u],[x+d*.41*u,y-1.06*u],[x+d*.13*u,y-.4*u]);
   disc(x+d*.38*u,y-1.06*u,.105*u,ink)
  }
  oval(x,y+.34*u,u*.46,u*1.68,ink);
  for(let j=0;j<4;j++)disc(x,y+u*(.22+j*.23),u*(.17-j*.018),coat('256AD8'));
  disc(x,y-u*.32,u*.46,ink);disc(x,y-u*.32,u*.4,cream);face(x,y-u*.36,u*.43)
 }
};
