'use strict';
// 小さなゲームの共通の部品。絵は全部、だ円の部品を奥から順に塗ったもの。
const $=q=>document.querySelector(q),JA=document.documentElement.lang==='ja',L=(ja,en)=>JA?ja:en;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const cache=new Map();
const store={get(k){if(cache.has(k))return cache.get(k);try{return JSON.parse(localStorage.getItem('mini.'+k))}catch{return null}},set(k,v){cache.set(k,v);try{localStorage.setItem('mini.'+k,JSON.stringify(v))}catch{}}};
const cv=$('#c'),cx=cv.getContext('2d');
let W=0,H=0;
function size(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);cx.setTransform(cv.width/W,0,0,cv.height/H,0,0)}
// 部品: [色, x, y, z, 幅, 高さ, 厚み, 角度(ラジアン), 四角か]
function paint(list,span,bg,up=0,ctx=cx,w=W,h=H){
 ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 const o=list.map((p,i)=>[p[3]+p[6]/2,i,p]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 for(const[,,p]of o){
  const k=60*h/(span*(60-p[3])),x=w/2+p[1]*k,y=h/2-(p[2]-up)*k;
  ctx.fillStyle='#'+p[0];
  if(p[8]){ctx.save();ctx.translate(x,y);ctx.rotate(-(p[7]||0));ctx.fillRect(-p[4]*k/2,-p[5]*k/2,p[4]*k,p[5]*k);ctx.restore();continue}
  ctx.beginPath();ctx.ellipse(x,y,Math.abs(p[4]*k/2),Math.abs(p[5]*k/2),-(p[7]||0),0,7);ctx.fill();
 }
}
let ac,on=store.get('sound')!==false;
function tone(f,t,d,v,to,type='sine'){if(!on)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+d+.02)}catch{}}
const snd=$('#snd');
function sndLabel(){snd.textContent=on?L('音: あり','Sound: on'):L('音: なし','Sound: off');snd.setAttribute('aria-pressed',on)}
snd.onclick=()=>{on=!on;store.set('sound',on);sndLabel()};sndLabel();
// 人に送る: 送れる端末では送る窓、ほかは写す
async function share(text){
 const url=$('link[rel=canonical]').href,say=$('#say'),box=$('#url');
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({text,url});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(text+' '+url);say.textContent=L('写しました。好きな所に貼ってください。','Copied. Paste it anywhere.')}
 catch{box.value=text+' '+url;box.hidden=false;box.select();say.textContent=L('この文を写してください。','Copy this text.')}
}
// 始めと終わりの札
let shareText='';
function card(o){
 $('.card').hidden=!o;if(!o)return;
 $('.card h1').textContent=o.h;$('#big').textContent=o.big||'';$('#big').hidden=!o.big;$('#sub').textContent=o.sub||'';
 $('#go').textContent=o.go;$('#send').hidden=!o.share;shareText=o.share||'';$('#say').textContent='';$('#url').hidden=true;
}
$('#send').onclick=()=>share(shareText);
function hud(a,b,c){const e=document.querySelectorAll('.hud b');[a,b,c].forEach((s,i)=>{if(e[i].textContent!==String(s))e[i].textContent=s})}
// 時計。裏に回ったら止まる。試し用に外から進められる
let last=0;
function loop(step){
 size();step(0);addEventListener('resize',()=>{size();step(0)});
 const f=now=>{const dt=Math.min(.1,(now-last)/1000||0);last=now;if(!document.hidden&&!window.hold)step(dt);requestAnimationFrame(f)};
 requestAnimationFrame(f);window.advance=dt=>step(dt);
}
