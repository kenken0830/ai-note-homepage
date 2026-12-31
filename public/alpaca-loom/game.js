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
 id:'alpaca-loom',levels:[1,5,10],count:4,win:.62,loss:.68,
 tip:L('見本と同じ順にそろえよう','Match the top row'),missed:L('次の布へ','Next cloth'),
 reset(n,seed){
  let r=randomFor(n||1,seed);
  s.sample=[0,1,2,3];for(let i=3;i;i--){let j=Math.floor(r()*(i+1));[s.sample[i],s.sample[j]]=[s.sample[j],s.sample[i]]}
  s.rows=n<=1?[0,3,0]:n===2?[3,3,3]:Array.from({length:3},()=>Math.floor(r()*4));
  if(!s.rows.some(Boolean))s.rows[0]=2;
  s.limit=max(5,8-.12*n);s.moved=-1
 },
 key:k=>/^[1234]$/.test(k)?+k-1:-1,timeout(){},view:()=>({}),
 hint:()=>L('そろった ','Rows ')+s.rows.filter(v=>!v).length+'/3',
 hit(i){
  s.moved=i;s.when=s.t;s.lock=s.t+.17;s.n++;
  s.rows=s.rows.map((v,j)=>(v+ +(i===3||i===j))%4);
  if(!s.rows.some(Boolean))resolveRound(true);
  else tone(340+i*65,0,.09,.02,600)
 },
 demo(){if(!s.n&&s.t>.98)this.hit(1)},
 draw(x,top,end){
  field('FFDCC4','F5AC96');
  const side=W>1.45*H,[k,start]=layout(x,top,end,side?376:442),y=start+(side?0:66*k),X=a=>x+a*k,Y=a=>y+a*k,c=coat('BA542E');
  const shift=side?-225*k:0,b=Y((side?172:0)+sin(4*s.t)*3);
  x+=shift;
  for(const d of [-1,1]){
   oval(X(38*d),b-28*k,22*k,49*k,cream);oval(X(38*d),b-28*k,10*k,31*k,'FD9979')
  }
  for(let j=0;j<12;j++)disc(X(42*cos(j*PI/6)),b+32*k*sin(j*PI/6),18*k,cream);
  oval(x,b+4*k,81*k,63*k,'EFB68F');face(x,b+4*k,35*k);
  for(let a=-1;a<2;a++)disc(X(a*15),b-23*k,13*k,cream);
  x-=shift;
  for(const d of [-1,1]){
   tile(X(144*d),Y(201),19*k,245*k,9*k,c);disc(X(144*d),Y(81),15*k,gold);
   for(let j=0;j<4;j++)tile(X(144*d),Y(132+j*48),22*k,5*k,1,cream)
  }
  tile(x,Y(204),265*k,228*k,10*k,ink);
  for(let j=-1;j<3;j++){
   let a=Y(151+68*j),on=j===-1,sel=on||!s.rows[j];
   if(sel)tile(x,a,249*k,(on?47:65)*k,8*k,on?cream:gold);
   let q=(s.moved===j||s.moved===3)&&!on?max(0,1-(s.t-s.when)/.16):0;
   for(let m=0;m<4;m++){
    let index=s.sample[(m+4-(on?0:s.rows[j]))%4],xx=X((m-1.5)*60-15*q);
    tile(xx,a,55*k,(on?38:55)*k,7*k,dye[index]);mark(xx,a,(on?14:18)*k,index);
    if(!on)for(let z=-1;z<=1;z++)tile(xx+z*12*k,a+22*k,6*k,2*k,1,cream)
   }
   if(!on){number(X(-145),a,17*k,j);pad(j,x,a,326*k,max(44,64*k),String(j+1))}
  }
  tile(x,Y(348),236*k,55*k,27*k,c);number(X(-89),Y(348),17*k,3);
  label(X(12),Y(348),L('全段を送る','Move all'),22*k,cream);pad(3,x,Y(348),236*k,max(44,55*k),L('全段','All rows'));
  burst(x,Y(207),135*k);demoTap(X(49),Y(219),s.t-.98)
 }
};
