// 4つの街で共通の部分: 初めの歩き方の案内、重い時に絵を軽くする、3Dが出ない時の知らせ。
const Guide=(()=>{
 const touch=matchMedia('(pointer:coarse)').matches
 const words={
  walk:touch?['Drag here to walk','ここを動かして歩く']:['Arrow keys to walk and turn','矢印キーで歩く・向きを変える'],
  look:touch?['Drag here to look','ここを動かして見回す']:['Drag with the mouse to look','マウスで引っぱって見回す']
 }
 const line='fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
 const key=(x,y,d)=>`<g transform="translate(${x} ${y})"><rect width="28" height="28" rx="5"/><path d="${d}"/></g>`
 const art=touch?{
  walk:`<svg viewBox="0 0 98 98" ${line}><path d="M49 40V6M37 18 49 6l12 12"/></svg>`,
  look:`<svg viewBox="0 0 98 98" ${line}><circle cx="49" cy="49" r="15" fill="currentColor" stroke="none"/><path d="M24 49H4M14 39 4 49l10 10M74 49h20M84 39l10 10-10 10"/></svg>`
 }:{
  walk:`<svg viewBox="0 0 98 62" ${line}>${key(35,1,'M14 21V8M8 14l6-6 6 6')}${key(3,33,'M21 14H8M14 8l-6 6 6 6')}${key(35,33,'M14 8v13M8 15l6 6 6-6')}${key(67,33,'M8 14h13M15 8l6 6-6 6')}</svg>`,
  look:`<svg viewBox="0 0 98 62" ${line}><rect x="33" y="6" width="32" height="50" rx="16"/><path d="M49 16v9M23 31H3M11 23l-8 8 8 8M75 31h20M87 23l8 8-8 8"/></svg>`
 }
 let box,tips={},left={walk:0,look:0},ja=false,on=false
 const seen=()=>{try{return sessionStorage.getItem('streetGuide')==='1'}catch{return false}}
 function text(){for(const k in tips)tips[k].lastChild.textContent=words[k][+ja]}
 function stop(message,ja,reload){
  document.getElementById('stop')?.remove();document.getElementById('wait')?.remove()
  const el=document.createElement('div');el.id='stop';el.setAttribute('role','alert')
  const p=document.createElement('p');p.textContent=message[+ja];el.append(p)
  const a=document.createElement(reload?'button':'a')
  a.textContent=reload?(ja?'読み直す':'Reload'):(ja?'4つの街の絵を見る':'See pictures of the four streets')
  if(reload)a.onclick=()=>location.reload();else a.href=ja?'/works/street-walks':'/en/works/street-walks'
  el.append(a);document.body.append(el)
 }
 return {
  touch,
  // 街に入った時に出す。前に歩いて見回した人には、もう出さない。
  start(isJa){
   ja=isJa
   if(on||seen())return
   on=true;left={walk:.7,look:.18}
   box=document.createElement('div');box.id='guide';box.className=touch?'':'keys'
   for(const k of ['walk','look']){
    const p=document.createElement('p');p.className=k+'Tip';p.innerHTML=art[k]+'<span></span>'
    tips[k]=p;box.append(p)
   }
   text();document.body.append(box)
  },
  language(isJa){ja=isJa;text()},
  // 歩いた長さ（m）と、見回した角度。足りたら、その案内だけを消す。
  did(k,amount){
   if(!on||left[k]<=0)return
   left[k]-=amount
   if(left[k]>0)return
   tips[k].classList.add('done')
   if(left.walk<=0&&left.look<=0){
    on=false;try{sessionStorage.setItem('streetGuide','1')}catch{}
    const old=box;tips={};setTimeout(()=>old.remove(),500)
   }
  },
  // 最初の絵が描けたら「街をひらいています」を消す
  ready(){document.getElementById('wait')?.remove()},
  hide(){box?.remove();tips={};on=false},
  renderer(options,isJa){
   let made
   try{made=new T.WebGLRenderer(options)}
   catch(e){stop(['This browser could not start 3D, so the streets cannot be shown here.','このブラウザーでは3Dを始められず、街を出せませんでした。'],isJa,false);throw e}
   options.canvas.addEventListener('webglcontextlost',()=>stop(['The 3D view stopped. Reload to walk again.','3Dの表示が止まりました。読み直すと、また歩けます。'],isJa,true))
   return made
  }
 }
})()
// 動いている間に、1秒の絵の数が20を下回ったら、絵の細かさを少しずつ下げる。
const Detail={scale:1,sum:0,n:0,last:0,
 frame(t,moving,apply){
  const gap=t-this.last;this.last=t
  if(!moving||gap>1000){this.sum=this.n=0;return}
  this.sum+=gap
  if(++this.n<8)return
  if(this.sum/this.n>50&&this.scale>.45){this.scale=Math.max(.45,this.scale*.8);apply()}
  this.sum=this.n=0
 }
}
