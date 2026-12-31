'use strict';
const {sin,cos,PI,abs,min,max}=Math, rad=PI/180;
const title=document.title, play=$('#play'), go=$('#go'), keys=$('#keys');
const saved=store.get(game.id);
const daily=$('#daily'),dress=$('#dress'),nextGame=$('#next');
let day=0,seed=1,skin=Number(store.get(game.id+'.skin'))||0;
const levels=game.levels;
const unlocked=()=>levels.filter(n=>best>=n).length;
let best=Number.isSafeInteger(saved)&&saved>=0?saved:0,run=0,s,paused=false;
const buttons=Array.from({length:game.count},(_,i)=>{
 const b=document.createElement('button');
 keys.append(b);
 b.onpointerdown=e=>{if(e.isPrimary && e.button===0){e.preventDefault();press(i)}};
 b.onclick=e=>{if(!e.detail)press(i)};
 return b
});
function updateMenu(){
 dress.textContent=L('着がえ ','Style ')+(skin+1)+'/'+(1+unlocked());
 dress.title=L('次の色は ','Next color at ')+(levels[unlocked()]??'✓');
 daily.textContent=day?L('今日の問題 ✓','Daily ✓'):L('今日の問題','Daily');
 daily.setAttribute('aria-pressed',!!day)
}
daily.onclick=()=>{
 const d=new Date();
 day=day?0:d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
 begin(true)
};
dress.onclick=()=>{
 if(!unlocked()){dress.textContent=L('あと','Need ')+(levels[0]-best)+L('点',' pts');return}
 skin=(skin+1)%(unlocked()+1);store.set(game.id+'.skin',skin);updateMenu();draw()
};
function begin(demo=false){
 updateMenu();daily.disabled=!demo;dress.disabled=!demo;nextGame.hidden=true;
 seed=day||run+1;
 if(!demo){run++;tone(290,0,.09,.025,440)}
 s={mode:demo?'demo':'play',round:1,score:0,miss:0,elapsed:0,day,skin,seed};
 play.classList.toggle('start',demo);
 card(demo?{h:title,sub:best?L('最高 ','Best ')+best:'',go:L('あそぶ','Play')}:null);
 $('.hud').hidden=demo;
 reset();draw()
}
function reset(){
 Object.assign(s,{t:0,at:0,lock:0,wrong:-1,n:0,a:null,b:null,feedback:0,late:false});
 game.reset(s.mode==='demo'?0:s.round,seed);
}
function finish(){
 s.mode='end';best=max(best,s.score);store.set(game.id,best);
 
 let record=best;
 if(day){
  const k=game.id+'.daily',prev=store.get(k);
  record=max(s.score,prev?.day===day?prev.score:0);store.set(k,{day,score:record})
 }
 nextGame.hidden=false;daily.disabled=dress.disabled=false;updateMenu();
 card({h:title,big:L(s.score+'点','Score '+s.score),sub:(day?L('今日の最高 ','Daily best '):L('最高 ','Best '))+record+' · '+L('次の色 ','Next color ')+(levels[unlocked()]??'✓'),go:L('もう一度','Retry'),share:L(title+'で'+s.score+'点！','I scored '+s.score+' in '+title+'!')});
 $('.hud').hidden=true;go.focus({preventScroll:true})
}
function resolveRound(ok){
 s.at=s.t;s.feedback=ok?1:-1;
 if(s.mode!=='play')return;
 s.gain=ok?(s.reward||1):0;if(ok)s.score+=s.gain;else s.miss++;
 tone(ok?480:205,0,.3,.045,ok?960:65)
}
function press(i){
 if(paused||document.hidden||i<0)return;
 if(s.mode==='demo')begin();
 if(s.mode!=='play'||s.feedback||s.t+1e-9<s.lock)return;
 game.hit(i);draw()
}
cv.onclick=()=>{if(s.mode==="demo")begin()};
go.onclick=()=>begin();
addEventListener('keydown',e=>{
 if(e.repeat&&e.target===go){e.preventDefault();return}
 if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='f'){if(document.fullscreenElement)document.exitFullscreen();else play.requestFullscreen?.().catch(()=>{});return}
 if((e.key===' '||e.key==='Enter')&&(e.target===daily||e.target===dress||e.target===snd)||e.target.tagName==='A'||e.target===$('#send'))return;
 if(s.mode==='play'||s.mode==='demo'){
  const i=game.key(e.key);
  if(i>=0){e.preventDefault();press(i)}
 }
});
addEventListener('blur',()=>{paused=true;game.cancel?.()});
addEventListener('focus',()=>{paused=false;last=performance.now()});
document.addEventListener('visibilitychange',()=>{last=performance.now();if(document.hidden)game.cancel?.()});
function tick(dt){
 if(paused||document.hidden||s.mode==='end')return;
 s.t+=dt;game.update?.();
 if(s.mode==='demo'){if(s.t>=3)reset();game.demo();return}
 if(s.score)s.elapsed+=dt;if(s.elapsed>=40-1e-8){s.elapsed=40;finish();return}
 if(!s.feedback&&s.t+1e-9>=s.limit){s.t=s.limit;s.late=true;resolveRound(game.timeout()===true)}
 if(s.feedback&&s.t-s.at+1e-9>=(s.feedback>0?game.win:game.loss)){
  s.round++;reset()
 }
}
function oval(x,y,w,h,c){
 cx.fillStyle='#'+c;cx.beginPath();cx.ellipse(x,y,w/2,h/2,0,0,7);cx.fill()
}
function label(x,y,t,size,col=ink){
 cx.fillStyle='#'+col;cx.textAlign='center';cx.textBaseline='middle';cx.font='800 '+size+'px system-ui,sans-serif';cx.fillText(t,x,y)
}
function pad(i,x,y,w,h,name){
 const b=buttons[i];
 Object.assign(b.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
 b.setAttribute('aria-label',name);
 b.disabled=s.mode==='end'||(s.mode==='play'&&!!s.feedback);
 b.hidden=s.mode==='end'
}
function demoTap(x,y,t){
 if(s.mode!=='demo'||abs(t)>.5)return;
 x=min(W-23,x);y=min(H-24,y-8-26*abs(t));
 for(const [c,d] of [[ink,5],['FFF8DE',0]]){
  oval(x,y+12,30+d,22+d,c);oval(x-7,y,9+d,29+d,c);
  for(let i=0;i<3;i++)oval(x+i*6,y+8+i*2,8+d,19+d,c)
 }
 return;
 
}
function draw(){
 if(!W)return;
 const demo=s.mode==='demo',wide=W/H>1;
 const top=s.mode==='end'?8:demo?(H<440?57:85):(H<440?44:67);
 game.draw(W/2,top+(demo?32:0),H-(s.mode==='end'?(H<440?190:244):6));
 if(demo){const y=top+10,w=min(W*.94,340);cx.fillStyle='#'+ink;cx.beginPath();cx.roundRect((W-w)/2,y-13,w,26,13);cx.fill();label(W/2,y,game.tip,min(15,W/22),'FFF9DA')}
 if(s.mode==='play'){
  hud(L(s.score+'点',s.score+' pts'),s.feedback?(s.feedback>0?'+'+s.gain:s.late&&!game.timedChoice?L('時間切れ',"Time’s up"):game.missed):game.hint(),Math.ceil(40-s.elapsed)+L('秒','s'));
  if(s.feedback)return;
  const w=min(W*.76,430),y=top-6;
  cx.fillStyle='#'+ink;cx.fillRect((W-w)/2,y,w,6);
  cx.fillStyle=s.t>s.limit*.76?'#FF6755':'#FFD346';cx.fillRect((W-w)/2+1,y+1,(w-2)*max(0,1-s.t/s.limit),4)
 }
}
window.state=()=>({...s,best,...game.view()});
window.render_game_to_text=()=>JSON.stringify(state());
window.advanceTime=ms=>{while(ms>1e-7){const dt=min(1/60,ms/1000);tick(dt);ms-=dt*1000}draw()};
const ink='272044',cream='FFF9DE',gold='FFC535';
function randomFor(n,seed){
 let z=(seed*1009+n*7919+13)>>>0;
 return ()=>{z=(Math.imul(1664525,z)+1013904223)>>>0;return z/4294967296}
}
function disc(x,y,r,c){oval(x,y,2*r,2*r,c)}
function poly(c,...p){
 const path=new Path2D();path.moveTo(...p[0]);for(const v of p.slice(1))path.lineTo(...v);
 path.closePath();cx.fillStyle='#'+c;cx.fill(path)
}
function face(x,y,r){
 for(const d of [-1,1]){
  disc(x+d*r*.43,y,r*.16,ink);disc(x+d*r*.46,y-r*.05,r*.052,cream);
  oval(x+d*r*.68,y+r*.22,r*.27,r*.14,'FF9278')
 }
 oval(x,y+r*.25,r*.37,r*.24,ink);oval(x,y+r*.31,r*.21,r*.1,'FF8073')
}
function sparkle(x,y,r,c=cream){
 poly(c,[x,y-r],[x+r*.23,y-r*.25],[x+r*.78,y],[x+r*.23,y+r*.25],[x,y+r],[x-r*.23,y+r*.25],[x-r*.78,y],[x-r*.23,y-r*.25])
}
function field(bg,edge){
 cx.fillStyle='#'+bg;cx.fillRect(0,0,W,H);
 for(let i=0;i<19;i++){
  const x=W*((i*37+9)%101)/100,y=H*((i*57+19)%97)/97;
  if(abs(x-W/2)>W*.32||y>H*.84)sparkle(x,y,5+i%5,cream)
 }
 for(let i=0;i<=14;i++){
  const x=W*i/14,y=H+9+sin(i*3.5)*10;
  oval(x,y,W*.19,75,edge)
 }
}
function burst(x,y,r){
 if(s.feedback!==1)return;
 for(let i=0;i<10;i++){const a=i*PI/5; sparkle(x+cos(a)*r,y+sin(a)*r,7+i%4,i%2?cream:gold)}
}
function coat(base){return [base,'148F85','9750C7','E94279'][skin]}

function stage(mid,top,bottom,bg,edge){
 field(bg,edge);
 const k=min(W/350,(bottom-top)/320,2.2),X=x=>mid+x*k,Y=y=>(top+bottom)/2+(y-160)*k;
 function o(x,y,w,h,c){oval(X(x),Y(y),w*k,h*k,c)}
 function p(c,...a){poly(c,...a.map(([x,y])=>[X(x),Y(y)]))}
 function text(x,y,t,z,c=ink){label(X(x),Y(y),t,z*k,c)}
 function button(i,x,y,w,h,name){pad(i,X(x),Y(y),max(44,w*k),max(44,h*k),name)}
 function hand(x,y,t){demoTap(X(x),Y(y),s.t-t)}
 function paw(x,y,c){
  for(let j=-1;j<=1;j++)o(x+j*14,y-12+abs(j)*4,15,19,c)
  o(x,y+7,43,32,c);o(x,y+8,22,15,'FF8F91')
 }
 function cat(x,y,c,tiger=false){
  for(const d of [-1,1]){
   p(c,[x+d*57,y],[x+d*51,y-64],[x+d*6,y-31])
   p('FF8C89',[x+d*45,y-22],[x+d*45,y-51],[x+d*23,y-32])
  }
  o(x,y,118,92,c);o(x,y+18,88,52,cream)
  for(let j=-1;j<=1;j++)p(tiger?ink:'CF6139',[x+j*19-6,y-40],[x+j*19+6,y-40],[x+j*14,y-19])
  face(X(x),Y(y+1),46*k)
  for(const d of [-1,1])for(let j=0;j<2;j++)p(ink,[x+d*39,y+13+j*5],[x+d*68,y+6+j*18],[x+d*40,y+16+j*5])
  if(s.feedback<0)o(x,y+10,25,19,'FF4354')
 }
 return {o,p,text,button,hand,paw,cat,X,Y,k}
}

game.bind?.();
begin(true);
loop(dt=>{if(dt===0||s.mode!=='end'){tick(dt);draw()}});
