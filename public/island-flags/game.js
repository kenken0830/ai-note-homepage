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

const cells=[0,1,2,3,4,5,6,7,8];
const distance=(a,b)=>abs(a%3-b%3)+abs(Math.floor(a/3)-Math.floor(b/3));
function moves(board,p){return cells.filter(i=>!board[i]&&cells.some(j=>board[j]===p&&distance(i,j)===1))}
function crowns(board,p){return s.crowns.filter(i=>board[i]===p).length}
function after(board,i){
 const a=board.slice();a[i]=1;
 if(crowns(a,1)<2){
  const targets=s.crowns.filter(j=>!a[j]),cost=j=>min(...targets.map(k=>distance(j,k)));
  const red=moves(a,2).sort((j,k)=>cost(j)-cost(k))[0];
  if(red!==undefined)a[red]=2
 }
 return a
}
function route(board){
 if(crowns(board,1)>=2)return [];
 if(crowns(board,2)>=2)return null;
 let path=null;
 for(const i of moves(board,1)){
  let rest=route(after(board,i));
  if(rest&&(!path||rest.length+1<path.length))path=[i,...rest]
 }
 return path
}
const game={
 id:'island-flags',levels:[2,7,13],count:9,win:.75,loss:.85,
 tip:L('丸の旗で王冠を2つ取ろう','Dot flag wins with two crowns'),missed:L('赤の勝ち','Red wins'),
 reset(n,seed){
  let r=randomFor(n||1,seed),home=[0,2,6,8][Math.floor(r()*4)];
  s.board=cells.map(i=>i===home?1:i===8-home?2:0);
  const open=cells.filter(i=>!s.board[i]);
  for(let m=0;m<36;m++){
   let bag=open.slice();
   s.crowns=Array.from({length:3},()=>bag.splice(Math.floor(r()*bag.length),1)[0]);
   if(m===35)s.crowns=[4,moves(s.board,1)[0],moves(s.board,2)[0]];
   s.plan=route(s.board);
   if(s.plan&&(n>1||s.plan.length===2))break
  }
  s.limit=max(3.1,6-n*.14);s.last=-1
 },
 key:k=>/^[1-9]$/.test(k)?+k-1:-1,timeout(){},view:()=>({available:moves(s.board,1)}),
 hint:()=>L('王冠 ','Crowns ')+crowns(s.board,1)+'/2',
 hit(i){
  if(!moves(s.board,1).includes(i))return;
  s.board=after(s.board,i);s.lock=s.t+.32;s.n++;s.last=i;
  s.plan=route(s.board);
  if(crowns(s.board,1)===2)return resolveRound(true);
  if(crowns(s.board,2)===2)return resolveRound(false);
  if(!moves(s.board,1).length){
   while(crowns(s.board,2)<2&&moves(s.board,2).length)s.board[moves(s.board,2)[0]]=2;
   return resolveRound(false)
  }
  tone(450,0,.13,.04,710)
 },
 demo(){if(s.plan?.length&&s.t>.81+s.n*1.03)this.hit(s.plan[0])},
 draw(x,top,end){
  field('A9DFF6','74C9ED');
  const [k,y]=layout(x,top,end,354),blue=coat('145DB5'),valid=moves(s.board,1);
  for(let i of cells){
   const a=x+(i%3-1)*119*k,b=y+(59+Math.floor(i/3)*118)*k,p=s.board[i],c=p===1?blue:p?'C52F36':'74B86C';
   const X=u=>a+k*u,Y=u=>b+k*u;
   for(const [q,col] of [[1.12,valid.includes(i)?'FFFFFF':'62BAD9'],[1,'F9DA8D'],[.87,c]]){
    oval(a,b,106*k*q,92*k*q,col);disc(X(29*q),Y(-19*q),22*k*q,col);disc(X(-27*q),Y(19*q),23*k*q,col)
   }
   if(p){
    const f=s.crowns.includes(i)?-21:-8;
    tile(X(f),b,5*k,61*k,2*k,ink);disc(X(f),Y(-31),5*k,gold);
    poly(cream,[X(f),Y(-29)],[X(f+38),Y(-29)],[X(f+31),Y(-15)],[X(f+38),Y(-1)],[X(f),Y(-1)]);
    if(p===1)disc(X(f+15),Y(-15),8*k,c);
    else poly(c,[X(f+5),Y(-7)],[X(f+15),Y(-24)],[X(f+25),Y(-7)])
   }
   if(s.crowns.includes(i)){
    const v=p?17:0;
    for(const [scale,col] of [[1.16,ink],[1,gold]]){
     poly(col,...[[-24,-15],[-11,-4],[0,-22],[11,-4],[24,-15],[19,16],[-19,16]].map(([u,t])=>[X(u*scale+(p?7:0)),Y(v+t*scale)]))
    }
    disc(X(p?7:0),Y(v+5),5*k,'CA482B')
   }else if(!p){
    for(const j of [-10,11]){tile(X(j),Y(9),6*k,27*k,1,ink);poly('27685A',[X(j-14),Y(10)],[X(j),Y(-23+j*.4)],[X(j+14),Y(10)])}
   }
   number(X(-36),Y(-35),15*k,i);pad(i,a,b,114*k,114*k,String(i+1));
   if(i===s.plan?.[0])demoTap(a,b+14,s.t-.81-s.n*1.03)
  }
  burst(x,y+177*k,120*k)
 }
};
