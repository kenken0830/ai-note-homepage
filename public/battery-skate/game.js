'use strict';
function cells(n,k){
 if(n>20)return [0,0,0];
 if(n<2)return [3,2,0];
 if(n===2)return [0,1,3];
 const rand=randomFor(n,k),i=Math.floor(rand()*3),a=[0,0,0];
 a[i]=3;a[(i+1+Math.floor(rand()*2))%3]=rand()<.5?1:2;return a
}
const game={
 id:'battery-skate',count:3,levels:[24,42,53],tip:L('電池の多い道を押そう','Pick a lane with more charge'),
 reset(n,k){
  if(n<=1)s.lane=1;
  s.row=cells(n,k);s.next=cells(max(1,n)+1,k);s.pick=s.lane;s.picks=0;s.limit=1.65;s.reward=0
 },
 hit(i){if(abs(i-s.lane)<=1&&s.picks<8){s.pick=i;s.picks++}},
 timeout(){s.lane=s.pick;s.reward=s.row[s.lane];return s.reward>0},
 win:.35,loss:.35,key:k=>['1','2','3'].indexOf(k),
 demo(){if(s.t>.97)s.pick=0},
 hint:()=>L('道を選ぼう','Pick a lane'),missed:L('転んだ','Tumble!'),view:()=>({}),
 draw(x,top,end){
  const h=end-top,y=top+h*.23,w=min(W*.29,h*.38,173),u=min(h*.14,w*.7),base=top+h*.866;
  field('FFBA88','E86366');disc(x,y-h*.056,h*.18,'FFF3AD');
  for(let i=0;i<25;i++){
   const z=i*W/24,b=y-h*(.01+.14*(sin(i*7)+1)/2);
   cx.fillStyle='#AC5572';cx.fillRect(z,b,W/23,y-b);
   cx.fillStyle='#FFDB88';cx.fillRect(z+3,b+4,4,5)
  }
  cx.fillStyle='#643B68';cx.fillRect(0,y,W,H-y);
  poly('413663',[x-w*.72,y-h*.21],[x+w*.72,y-h*.21],[x+2*w,H],[x-2*w,H]);
  for(const d of [-1.5,-.5,.5,1.5]){
   const z=x+d*w*.41,a=x+d*w*1.12,c=abs(d)>1?'FF9382':'9583BC';
   poly(c,[z-2,y-h*.21],[z+2,y-h*.21],[a+4,end],[a-4,end])
  }
  function battery(a,b,q,v,white){
   if(!v){disc(a,b,q*.4,'FF5363');label(a,b,'×',q*.68,cream);return}
   const col=white?'F5F1FF':'FFCF31';
   cx.fillStyle='#'+col;cx.fillRect(a-q*.15,b-q*.57,q*.3,q*.2);
   cx.fillRect(a-q*.34,b-q*.44,q*.68,q*.94);
   cx.fillStyle='#302344';cx.fillRect(a-q*.27,b-q*.37,q*.54,q*.8);
   for(let j=0;j<v;j++){cx.fillStyle='#'+col;cx.fillRect(a-q*.215,b+q*(.17-j*.24),q*.43,q*.19)}
  }
  for(let i=0;i<3;i++){
   const a=x+w*(i-1),legal=abs(i-s.lane)<=1;
   if(s.round!==20)battery(x+w*.48*(i-1),top+h*.127,u*.75,s.next[i],true);
   battery(x+w*.72*(i-1),top+h*.36,u*1.28,s.row[i],false);
   const r=min(h*.113,w*.422);
   disc(a,base,r,legal?cream:'796683');disc(a,base,r*.86,!legal?'594965':s.pick===i?gold:ink);
   label(a,base,legal?s.row[i]:'×',r*1.12,legal&&s.pick===i?ink:cream);
   pad(i,a,base,max(44,r*2),max(44,r*2),L('道','Lane ')+(i+1)+' · '+s.row[i])
  }
  const a=x+(s.pick-1)*w*.86,b=top+h*.614,q=min(w*.59,h*.134),col=coat('F75D43');
  for(const d of [-1,1]){
   disc(a+d*q*.47,b+q*.52,q*.24,ink);disc(a+d*q*.47,b+q*.52,q*.146,'5DF6EE');
   disc(a+d*q*.47,b+q*.52,q*.072,ink)
  }
  poly(col,[a-q*.68,b-q*.77],[a+q*.12,b-q*.77],[a+q*.22,b-q*.25],[a+q*.71,b-q*.08],[a+q*.81,b+q*.3],[a-q*.66,b+q*.3]);
  oval(a+q*.5,b+q*.09,q*.64,q*.49,gold);
  for(let j=0;j<3;j++){cx.fillStyle='#FFF7CF';cx.fillRect(a-q*.34,b+q*(-.59+j*.22),q*.5,q*.094)}
  cx.fillStyle='#FFF7CF';cx.fillRect(a-q*.74,b+q*.27,q*1.6,q*.14);
  burst(a,b,q*1.05);demoTap(x-w,base,s.t-1.1)
 }
};



