'use strict'
const samples=48000*12
const voice=new Float32Array(samples),music=new Float32Array(samples)
for(let i=0;i<samples;i++){
  const t=i/48000
  if(t>1 && t<3 || t>4 && t<6)
    voice[i]=.19*Math.sin(2*Math.PI*320*t)*(.62+.28*Math.cos(17*t)+.1*Math.sin(41*t))
  music[i]=.14*Math.sin(2*Math.PI*720*t)*(.78+.22*Math.cos(12*t))
}
const zero=new Float32Array(samples)
const demo=engine().mix([voice,zero],[zero,music],{depth:12,release:.8,level:0,target:-15})
let adjusted=true
function paint(id,channel,scale){
  const c=$(id).getContext('2d')
  c.clearRect(0,0,1200,100)
  c.fillStyle='#386158'
  c.fillRect(0,49,1200,2)
  c.fillStyle=id==='speech'?'#f4faf7':'#91eac2'
  for(let x=0;x<1200;x+=6){
    let peak=0
    for(let i=x*480;i<(x+6)*480;i++)peak=Math.max(peak,Math.abs(channel[i]))
    const height=peak*scale
    c.fillRect(x,50-height,4,height*2)
  }
}
function show(on){
  adjusted=on
  const pair=on?demo.after:demo.before
  const scale=220*music[16]/pair[1][16]
  paint('speech',pair[0],scale)
  paint('bed',pair[1],scale)
  $('dry').setAttribute('aria-pressed',!on)
  $('wet').setAttribute('aria-pressed',on)
  $('caption').textContent=on?tr('声のある2か所で曲が下がり、最後は静かに消えます。','The music dips twice, then fades out.'):tr('声が入っても曲の大きさは変わりません。','The music stays at the same level during speech.')
}
$('dry').onclick=()=>show(false)
$('wet').onclick=()=>show(true)
window.refreshLanguage=()=>show(adjusted)
show(true)