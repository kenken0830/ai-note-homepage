const $=s=>document.querySelector(s),view=$('#view'),touch=Guide.touch
const winter=location.search.startsWith('?winter=')
const night=location.search.startsWith('?night=')
let ja=location.search.endsWith('ja'),walking=false,dirty=true,inside=false,drag,stick,dx=0,dz=0,focused=-1
const player={},keys=new Set(),ray=new T.Raycaster()
const renderer=Guide.renderer({canvas:view,antialias:true},ja)
renderer.shadowMap.enabled=!night&&!winter;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
if(winter)winterStreet();else if(night)market();else build();renderer.shadowMap.needsUpdate=true
function reset(){keys.clear();drag=stick=null;dx=dz=0;$('i').style.transform=''}
function language(){
 document.documentElement.lang=ja?'ja':'en'
 document.querySelectorAll('.lang').forEach(b=>b.textContent=ja?'English':'日本語')
 $('h1').textContent=ja?'街を歩く':'Pick a street'
 $('#made').textContent=ja?'どれも架空の通りです。AIと一緒に作っています。':'All four streets are made up. Built with AI help.'
 $('nav').replaceChildren(...cities.map((c,i)=>{
 const a=document.createElement('a')
 a.href=cityURL(i,ja)
 a.innerHTML='<small>0'+(i+1)+'</small>'+c.name[+ja]+'<small>'+c.time[+ja]+'</small> ↗'
 return a}))
 $('#back').textContent=ja?'← 街を選ぶ':'← Streets'
 $('#about').textContent=ja?'このページについて':'About these streets'
 $('#about').href=ja?'/works/street-walks':'/en/works/street-walks'
 Guide.language(ja);takeText()
 if(winter)refreshBooks()
 const goal=player.z< -11?(ja?'奥の門の向こうは、次の街':'The gate ahead leads to the next street'):
 inside?(winter?(ja?'本を押すと、手に取れます':'Tap a book to pick it up'):night?(ja?'豆花か飲み物を押すと、手に取れます':'Tap a dessert or drink to pick it up'):(ja?'パンを押すと、手に取れます':'Tap a loaf to pick it up')):
 winter?(ja?'左の赤いひさしの本屋へ':'Walk to the bookshop: red awning, on the left'):night?(ja?'左手前の豆花の屋台へ':'Walk to the first stall on the left'):(ja?'左の緑のひさしのパン屋へ':'Walk to the bakery: green awning, on the left')
 $('#goal').textContent=touch?goal:goal.replace('Tap a','Click a').replace('Tap the','Click the')
 $('#how').textContent=touch?(ja?'画面の左で歩く · 右で見回す':'Left side of the screen: walk · Right side: look'):
 inside?(ja?'矢印キーで動く · R と F で上下を見る · Enter で手に取る':'Arrow keys to move · R and F to look up and down · Enter to pick up'):
 (ja?'矢印キーで歩く・向きを変える · ドラッグで見回す':'Arrow keys to walk and turn · Drag to look')
}
// いま手に取れる品（画面のまん中に近い物）か、奥の門
function atHand(){
 if(player.z< -11)return 8
 if(!inside)return -1
 ray.setFromCamera({x:0,y:0},cam)
 const seek=night?marketPick:pick
 let found=seek(ray,targets,player),best=.9
 if(found>=0)return found
 targets.forEach((o,i)=>{
  const v=o.position.clone(),far=v.distanceTo(cam.position)
  v.project(cam)
  const d=Math.hypot(v.x,v.y)
  if(far<3.6&&v.z<1&&d<best){best=d;found=i}
 })
 return found
}
function itemName(i){return winter?bookName(i):(night?desserts:breads)[i][+ja]}
function takeText(){
 const b=$('#take');b.hidden=focused<0||!walking
 if(b.hidden)return
 b.textContent=focused===8?(ja?'門をくぐる → '+cities[gateTo()].name[1]:'Go through → '+cities[gateTo()].name[0]):
 (ja?'手に取る: ':'Pick up: ')+itemName(focused)
}
function gateTo(){return winter?0:night?2:1}
function take(i){
 if(i<0)return
 if(i===8){location.href=cityURL(gateTo(),ja);return}
 holdItem(i)
}
function inShop(){return winter?player.x< -4.2&&Math.abs(player.z)<2.7:night?player.x<-.42&&Math.abs(player.z-2)<2.1:player.x<-4.2&&Math.abs(player.z)<3}
function start(){
 reset();walking=!!location.hash
 focused=-1
 const vertical=innerWidth<innerHeight
 Object.assign(player,winter?(location.hash==='#shelf'?{x:-5,z:0,yaw:Math.PI/2,pitch:-.16}:{x:.8,z:6,yaw:.695,pitch:.055}):night?(location.hash==='#shelf'?{x:-.64,z:2,yaw:Math.PI/2,pitch:-.22}:{x:.63,z:6.35,yaw:.25,pitch:.08}):location.hash==='#shelf'?{x:vertical?-4.44:-5.32,z:0,yaw:Math.PI/2,pitch:-.33}:{x:1.25,z:5.86,yaw:walking ? .735 : .17,pitch:walking?0:.085})
 inside=inShop();document.body.className=(walking?'walk ':'')+(inside?'inside':'')
 language();dirty=true
 if(walking)Guide.start(ja);else Guide.hide()
}
document.querySelectorAll('.lang').forEach(b=>b.onclick=()=>{ja=!ja;language()})
$('#back').onclick=()=>{location.href='index.html?'+(ja?'ja':'en')}
$('#take').onclick=()=>take(focused)
onhashchange=start;onblur=reset
const keyName=e=>({ArrowUp:'KeyW',ArrowDown:'KeyS',PageUp:'KeyR',PageDown:'KeyF'})[e.code]||e.code
onkeydown=e=>{
 if(!walking||$('#book').open||e.ctrlKey||e.metaKey||e.altKey)return
 if(e.code==='Enter'){if(!e.target.closest('button,a')&&!e.repeat){e.preventDefault();take(focused)};return}
 if(/^(Arrow|Page)/.test(e.code))e.preventDefault()
 keys.add(keyName(e))
}
onkeyup=e=>keys.delete(keyName(e))
onresize=()=>{
 renderer.setPixelRatio(Detail.scale*Math.min(devicePixelRatio,1.5,Math.sqrt(2100000/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight
 cam.fov=cam.aspect<1?79:65;cam.updateProjectionMatrix();draw()
}
function hit(e){
 ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},cam)
 if(player.z< -11&&ray.intersectObject(gate,false).length)return 8
 return (night?marketPick:pick)(ray,targets,player)
}
view.onpointerdown=e=>{
 if(!walking)return
 view.setPointerCapture(e.pointerId)
 const a={id:e.pointerId,x:e.clientX,y:e.clientY,dist:0}
 if(e.pointerType==='touch'&&e.clientX<innerWidth/2)stick=a
 else drag=a
}
view.onpointermove=e=>{
 const a=[drag,stick].find(v=>v&&v.id===e.pointerId)
 if(!a){view.style.cursor=(inside||player.z< -11)&&hit(e)>=0?'pointer':'grab';return}
 const x=e.clientX-a.x,y=e.clientY-a.y
 a.dist=Math.max(a.dist,Math.hypot(x,y))
 if(a===stick){
 const r=Math.max(42,Math.hypot(x,y));dx=x/r;dz=y/r
 $('i').style.transform='translate('+dx*30+'px,'+dz*30+'px)'
 }else{
 a.dist+=Math.abs(x)+Math.abs(y)
 Guide.did('look',Math.abs(x)*.004);player.yaw-=x*.004;player.pitch=Math.max(-1.22,Math.min(1.25,player.pitch-y*.004))
 a.x=e.clientX;a.y=e.clientY;dirty=true}
}
view.onpointerup=e=>{
 const a=[drag,stick].find(v=>v&&v.id===e.pointerId)
 if(!a)return
 if(a===stick){stick=null;dx=dz=0;$('i').style.transform=''}else drag=null
 if(a.dist<8)take(hit(e))
}
view.onpointercancel=reset
function allowed(x,z){
 return winter?winterFree(x,z):night?marketFree(x,z)&&!(Math.abs(z-2)<2.1&&x<-.68):
 free(x,z)&&!(cam.aspect<1&&z> -3&&z<3&&x< -4.46)
}
function draw(){
 const portrait=cam.aspect<1
 if(portrait&&!night&&!winter&&inside)player.x=Math.max(-4.46,player.x)
 const near=night
  ? T.MathUtils.smoothstep(-player.x,0,.6)*(1-T.MathUtils.smoothstep(Math.abs(player.z-2),1.8,2.5))
  : T.MathUtils.smoothstep(-player.x,3.25,4.43)
 const wide=2*Math.atan((winter?.72:night?.76:.94)/cam.aspect)*180/Math.PI
 cam.fov=portrait?79+near*Math.max(0,Math.min(132,wide)-79):65
 cam.updateProjectionMatrix()
 cam.position.set(player.x,1.59,player.z);cam.rotation.set(player.pitch,player.yaw,0,'YXZ')
 renderer.render(world,cam);dirty=false
 Guide.ready()
 const f=walking?atHand():-1
 if(f!==focused){focused=f;takeText()}
}
let last=0,nextFrame=0
function tick(dt,t){
 if(winter&&walking){snowfall(t);dirty=true}
 if(night){steam(t);dirty=true}
 if(walking){
 const x=dx+keys.has('KeyD')-keys.has('KeyA'),z=dz+keys.has('KeyS')-keys.has('KeyW')
 const turn=keys.has('ArrowLeft')-keys.has('ArrowRight'),tilt=keys.has('KeyR')-keys.has('KeyF')
 if(turn||tilt){
  player.yaw+=turn*dt*1.5;player.pitch=Math.max(-1.22,Math.min(1.25,player.pitch+tilt*dt*.8))
  Guide.did('look',Math.abs(turn)*dt*1.5);dirty=true
 }
 if(x||z){
 const p=player,l=dt*2.5/Math.max(1,Math.hypot(x,z)),s=Math.sin(p.yaw),c=Math.cos(p.yaw)
 const plaza=p.z< -11,fromX=p.x,fromZ=p.z
 move(p,(x*c+z*s)*l,(z*c-x*s)*l,allowed)
 Guide.did('walk',Math.hypot(p.x-fromX,p.z-fromZ))
 if(plaza!==(p.z< -11))language()
 if(inside!==inShop()){
  inside=inShop()
  // Face the display when approaching it head-on from the entry route.
  if(inside&&(winter||cam.aspect<1)&&!drag&&z<0&&Math.abs(x)<.2&&Math.abs(p.z-(night?2:0))<.85){
   p.yaw=Math.PI/2;p.pitch=winter?-.16:night?-.22:-.28
  }
  document.body.classList.toggle('inside',inside);language()
 }
 dirty=true
 }}
 const drawn=dirty
 if(dirty)draw()
 return drawn
}
function frame(t){
 requestAnimationFrame(frame)
 if(winter){
  if(t+.5<nextFrame)return
  nextFrame=Math.max(nextFrame+1000/30,t+1)
 }else if(t-last<31)return
 const dt=Math.min(.065,(t-last)/1000);last=t
 Detail.frame(t,tick(dt,t)&&walking,onresize)
}
globalThis.advanceTime=ms=>tick(ms/1000,last+ms)
globalThis.render_game_to_text=()=>JSON.stringify({city:winter?'New York':night?'Taipei':'Paris',walking,player,inside,ja,axes:'+x right, -z toward gate'})
start();onresize();requestAnimationFrame(frame)
