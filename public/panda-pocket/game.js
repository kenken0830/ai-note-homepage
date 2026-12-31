'use strict';
const ink='272044',cream='FFF7DC',gold='FFCB35';
const reach=()=>Math.min(W*.33,260);
function slide(e){
 if(!e.isPrimary||s.mode!=='play'||s.feedback)return;
 s.pocket=clamp((e.clientX-cv.getBoundingClientRect().left-W/2)/reach(),-1,1);s.moved=true
}
const game={
 id:'panda-pocket',count:1,levels:[4,10,17],tip:L('星の下にポケットを動かそう','Slide the pocket under the star'),
 win:.52,loss:.52,center:0,height:7,width:()=>6,bottom:()=>82,
 hint:()=>L('星の下へ','Under the star'),missed:L('おしい！','So close!'),
 reset(n,id){
  s.target=n?(((id%31)*13+n*7+Math.floor(n/4)*3)%11-5)/5:-.72;
  s.limit=n?max(1.02,2.2-.085*s.score):2.6;
  s.pocket=0;s.moved=false;s.radius=max(.18,.32-.01*s.score);
  const b=buttons[0];
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||paused||document.hidden)return;
   e.preventDefault();if(s.mode==='demo')begin();
   b.setPointerCapture?.(e.pointerId);slide(e)
  };
  b.onpointermove=e=>{if(e.buttons===1&&!paused)slide(e)}
 },
 key:k=>k==='ArrowLeft'?0:k==='ArrowRight'?1:k===' '?2:-1,
 hit(i){s.moved=true;s.pocket=clamp(s.pocket+[-.2,.2,0][i],-1,1)},
 view:()=>({origin:'center',range:[-1,1],leftNegative:true}),
 timeout(){s.late=false;return s.moved&&abs(s.pocket-s.target)<=s.radius+1e-8},
 demo(){s.pocket=s.target*clamp((s.t-.6)/1.2,0,1);if(s.t>=2.6){s.at=2.6;s.feedback=1}},
 draw(){
  const mid=W/2,R=reach(),floor=s.mode==="end"?max(62,H-(H<440?240:335)):H-min(134,max(90,H*.18)),top=s.mode==="end"?26:H<440?118:148;
  const x=mid+R*s.pocket,starX=mid+R*s.target,u=s.t-s.at;
  const scale=min(1,W/420,H/550,(H-floor)/134);
  function box(x,y,w,h,c,r=0){cx.fillStyle='#'+c;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fill()}
  box(0,0,W,H,'B7DDF5');
  for(let i=0;i<22;i++){
   const x=(i*193+24)%W,y=(i*89+100)%floor;
   oval(x,y,5,5,'FFFFFF');if(i%3===0)oval(x,y,2,13,'FFFFFF')
  }
  oval(mid+R*.76,top+25,66*scale,66*scale,cream);
  oval(mid+R*.76+11*scale,top+15,60*scale,60*scale,'B7DDF5');
  for(let j=-5;j<=5;j++){
   const y=floor+34-25*cos(j*4);
   oval(mid+j*150,y+60,300,220,'819CC9');
   oval(mid+j*153,y+99,340,220,'526DA1')
  }
  box(0,floor,W,H-floor,'344375');
  function panda(q,c){
   const X=mid+q*min(R+24*scale,W/2-49*scale),Y=floor+46*scale;
   function dot(a,b,w,h,color){oval(X+a*scale,Y+b*scale,w*scale,h*scale,color)}
   dot(0,40,75,84,ink);
   for(const d of [-1,1]){
    dot(30*d,-24,32,35,ink);dot(30*d,-24,23,25,cream)
   }
   dot(0,0,93,75,ink);dot(0,0,86,68,c);
   for(const d of [-1,1]){
    dot(23*d,6,34,37,cream);dot(19*d,3,20,23,ink);dot(18*d,0,6,6,'FFFFFF');
    dot(30*d,14,10,6,'FF9C86');dot(31*d,-39,18,15,ink)
   }
   dot(0,16,37,25,cream);dot(0,11,13,9,ink);dot(0,21,8,s.feedback<0?10:4,ink)
  }
  panda(-1,'E66B42');panda(1,'6089DD');
  const cloth=['0A938C','CA4265','7049C1','DA6026'][skin];
  box(mid-R-18,floor-7,2*R+36,26,ink,12);
  box(mid-R-15,floor-4,2*R+30,20,cloth,10);
  for(let i=-8;i<=8;i++)oval(mid+R*i/8,floor+6,5,5,cream);
  const radius=R*s.radius;
  box(x-radius-3,floor-11,2*radius+6,39,ink,12);
  box(x-radius,floor-8,2*radius,33,gold,10);
  box(x-radius+3,floor-4,2*radius-6,6,'AC602A',3);
  const y=s.mode==="end"?max(24,floor-34):top+(floor-20-top)*min(1,s.t/s.limit)+(s.feedback>0?-42*abs(sin(min(1,u/.5)*PI)):s.feedback<0?u*180:0);
  const size=16+10*scale;
  for(const [c,k] of [[ink,1],[gold,.84]]){
   const path=new Path2D();
   for(let j=0;j<10;j++){
    const a=j*PI/5-PI/2,r=size*k*(j%2?.57:1);
    path[j?'lineTo':'moveTo'](starX+r*cos(a),y+r*sin(a))
   }
   path.closePath();cx.fillStyle='#'+c;cx.fill(path)
  }
  for(const q of [-1,1])oval(starX+q*5,y,4,6,ink);
  pad(0,mid,floor,W,118,L('毛布を動かす','Slide blanket'));buttons[0].style.borderRadius='0';
  demoTap(x,floor+12,(s.t-1.25)*.58)
 }
};
