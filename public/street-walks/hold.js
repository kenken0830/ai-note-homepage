// 手に取った品を見せる窓。本は表紙、パンと豆花は回せる3D。全部が見本で、売っていない。
const holding={scene:new T.Scene(),cam:new T.PerspectiveCamera(35,1.25,.035,10),grab:null}
holding.cam.position.z=1.3
holding.scene.add(new T.HemisphereLight(0xfff4dd,0xb89978,1.65))
{const sun=new T.DirectionalLight(0xffeaca,2.5);sun.position.set(-3,5,3);holding.scene.add(sun)}
function drawHeld(){holding.renderer.render(holding.scene,holding.cam)}
function turnHeld(a){holding.item.rotation.y+=a;drawHeld()}
function holdItem(i){
 reset()
 const book=$('#cover'),item=$('#item'),b=winter?null:(night?desserts:breads)[i]
 book.hidden=!winter;item.hidden=winter
 $('#title').textContent=itemName(i)
 $('#about-item').textContent=b?b[2+Number(ja)]:''
 $('#sample').textContent=ja?'見本です。売っていません。':'A sample. Not for sale.'
 $('#spin').textContent=winter?'':ja?'↔ 横に動かすと回ります':'↔ Drag to turn it'
 $('#return').textContent=ja?'棚に戻す':'Put it back'
 if(winter)jacket(book.getContext('2d'),i)
 else{
  if(!holding.renderer){holding.renderer=new T.WebGLRenderer({canvas:item,alpha:true,antialias:true});holding.renderer.setSize(700,560,false)}
  if(holding.item)holding.item.removeFromParent()
  const tilt=group(holding.scene,0,0,0);tilt.rotation.x=.32
  holding.item=tilt
  const inner=group(tilt,0,0,0,-.28)
  if(night)dessert(inner,i)
  else loaf(inner,i)
  drawHeld()
 }
 $('#book').showModal()
}
$('#return').onclick=()=>$('#book').close()
$('#item').onpointerdown=e=>{holding.grab=e.clientX;e.target.setPointerCapture(e.pointerId)}
$('#item').onpointermove=e=>{if(holding.grab===null)return;turnHeld((e.clientX-holding.grab)*.014);holding.grab=e.clientX}
$('#item').onpointerup=$('#item').onpointercancel=()=>{holding.grab=null}
$('#book').onkeydown=e=>{
 const a={ArrowLeft:-.2,ArrowRight:.2}[e.code]
 if(a&&!winter){e.preventDefault();turnHeld(a)}
}
$('#book').onclose=reset
