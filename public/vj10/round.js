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
 card(demo?{h:title,go:L('あそぶ','Play')}:null);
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
 if(ok)s.score++;else s.miss++;
 tone(ok?480:205,0,.3,.045,ok?960:65)
}
function press(i){
 if(paused||document.hidden||i<0)return;
 if(s.mode==='demo')begin();
 if(s.mode!=='play'||s.feedback||s.t+1e-9<s.lock)return;
 game.hit(i);draw()
}
go.onclick=()=>begin();
addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='f'){if(document.fullscreenElement)document.exitFullscreen();else play.requestFullscreen?.().catch(()=>{});return}
 if(s.mode!=="play"&&(e.target===daily||e.target===dress)||e.target===snd||e.target.tagName==='A'||e.target===$('#send'))return;
 if(s.mode==='play'||s.mode==='demo'){
  const i=game.key(e.key);
  if(i>=0){e.preventDefault();press(i)}
 }
});
addEventListener('blur',()=>paused=true);
addEventListener('focus',()=>{paused=false;last=performance.now()});
document.addEventListener('visibilitychange',()=>last=performance.now());
function tick(dt){
 if(paused||document.hidden||s.mode==='end')return;
 s.t+=dt;
 if(s.mode==='demo'){if(s.t>=4)reset();game.demo();return}
 s.elapsed+=dt;if(s.elapsed>=40-1e-8){s.elapsed=40;finish();return}
 if(!s.feedback&&s.t+1e-9>=s.limit){s.t=s.limit;s.late=true;resolveRound(game.timeout()===true)}
 if(s.feedback&&s.t-s.at+1e-9>=(s.feedback>0?game.win:game.loss)){
  s.round++;reset()
 }
}
// Original parts in local coordinates, projected by mini.js.
function scene(groups,span,up){
 // Keep the ground behind the result panel even when the camera pulls back.
 const list=[[game.count===1?'076C69':'298F80',0,-55.5,-15,200,100,.1,0,true]];
 for(const p of parts){
  const pose=groups[p.group];if(!pose)continue;
  const [x,y,z=0,deg=0,k=1]=pose,a=deg*rad;
  const dye=skin&&game.costume(p);
  list.push([dye?['','13AE98','AD63DC','EF4879'][skin]:p.c,x+(p.x*cos(a)-p.y*sin(a))*k,y+(p.x*sin(a)+p.y*cos(a))*k,z+p.z,p.w*k,p.h*k,p.d*k,(p.r+deg)*rad,p.rect])
 }
 paint(list,span,game.bg,up)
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
 const compact=wide&&H<440&&s.mode!=='end';
 const bottom=s.mode==='end'?(H<440?182:253):game.bottom();
 const span=max(game.width(wide)*H/W,(compact?7.02:game.height)*H/(H-top-bottom-(demo?24:0)));
 const follow=game.count===1&&s.feedback&&s.mode!=='end'?clamp((s.t-s.at)/.4,0,1):0;
 const up=game.center+(compact?.18:0)+follow*(s.feedback>0?.74:compact?-.39:0)+(top-bottom+(demo?24:0))*span/(2*H);
 game.draw(wide,span,up);
 if(demo){const y=top+10,w=min(W*.94,340);cx.fillStyle='#'+ink;cx.beginPath();cx.roundRect((W-w)/2,y-13,w,26,13);cx.fill();label(W/2,y,game.tip,15,'FFF9DA')}
 if(s.mode==='play'){
  hud(L(s.score+'点',s.score+' pts'),s.feedback?(s.feedback>0?'+1':s.late?L('時間切れ',"Time’s up"):game.missed):game.hint(),Math.ceil(40-s.elapsed)+L('秒','s'));
  if(s.feedback)return;
  const w=min(W*.76,430),y=top-6;
  cx.fillStyle='#'+ink;cx.fillRect((W-w)/2,y,w,6);
  cx.fillStyle=s.t>s.limit*.76?'#FF6755':'#FFD346';cx.fillRect((W-w)/2+1,y+1,(w-2)*max(0,1-s.t/s.limit),4)
 }
}
window.state=()=>({...s,best,...game.view()});
window.render_game_to_text=()=>JSON.stringify(state());
window.advanceTime=ms=>{while(ms>1e-7){const dt=min(1/60,ms/1000);tick(dt);ms-=dt*1000}draw()};
begin(true);
loop(dt=>{if(dt===0||s.mode!=='end'){tick(dt);draw()}});
