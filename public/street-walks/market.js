// The gate has one invisible pick surface, independent of the batched scenery.
let gate
const vapour=[]
function portal(z,title){
 const g=group(world,0,0,z)
 put(g,'#14262d',0,1.6,0,3.2,3.2,.16)
 for(const s of [-1,1]){
  put(g,green,s*1.57,1.62,.16,.23,3.24,.42)
  put(g,light,s*1.4,1.35,.15,.034,2.7,.04)
  for(let j=1;j<6;j++)put(g,brass,s*j*.225,1.25,.1,.025,2.5,.03)
 }
 put(g,green,0,3.13,.16,3.82,.85,.49)
 sign(g,0,3.12,.42,3.36,.68,title)
 sign(g,0,1.55,.16,1.32,.57,'↑',green,ivory)
 gate=put(g,new T.MeshBasicMaterial({visible:false}),0,1.8,.44,3.5,3.6,.04)
}
function wetStone(){
 return paint(768,1536,(c,w,h)=>{
  c.fillStyle='#17253b';c.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=23)for(let x=-48*(y%2);x<w;x+=96){
   c.fillStyle='rgba(104,127,159,'+rnd()*.2+')';c.fillRect(x,y,94,22)
  }
  c.globalCompositeOperation='lighter'
  for(let j=0;j<4;j++)for(const s of [-1,1]){
   const y=(stallZ[j]+20)*h/28
   for(const [offset,col] of [[122,s*(j%2?1:-1)>0?'242,46,32':'12,158,119'],[54,'246,135,47'],[8,'232,68,28']]){
    const x=w/2+s*offset
    for(let k=0;k<860;k++){
     const t=rnd(),l=rnd()*66+6
     c.fillStyle='rgba('+col+','+(.09*rnd()*(1-t))+')'
     c.fillRect(x-l/2+(rnd()+rnd()-1)*(offset+18),y-50+t*324,l,1+rnd()*3)
    }
   }
  }
  for(let i=0;i<7500;i++){c.fillStyle='rgba(158,185,211,.09)';c.fillRect(rnd()*w,rnd()*h,rnd()*12,1)}
 },true)
}
function market(){
 world.background=new T.Color('#111631');world.fog=new T.FogExp2('#211c38',.036)
 world.add(new T.HemisphereLight(0xffebe3,0x827bb7,1.25))
 put(world,wetStone(),0,-.1,-6,14,.2,28)
 const red=new T.MeshBasicMaterial({color:'#ff4322'}),jade=new T.MeshBasicMaterial({color:'#47e1ae'})
 const haze=paint(128,128,c=>{
  const a=c.createRadialGradient(64,64,0,64,64,64)
  a.addColorStop(0,'#fff3dc');a.addColorStop(1,'#fff3dc00');c.fillStyle=a;c.fillRect(0,0,128,128)
 },true)
 const glow=new T.SpriteMaterial({map:haze.map,transparent:true,depthWrite:false,opacity:.39,color:0xff842a,blending:T.AdditiveBlending})
 function lanternAt(p,x,y,z){
  ball(p,red,x,y,z,.205,.265,.205)
  for(const d of [-1,1])cyl(p,brass,x,y+d*.244,z,.112,.057)
  cyl(p,light,x,y,z,.209,.026);cyl(p,red,x,y-.34,z,.026,.15)
  const a=new T.Sprite(glow);a.position.set(x,y,z);a.scale.set(1.4,1.45,1);p.add(a)
 }
 for(let j=0;j<6;j++){
  const z=4-j*3.85
  for(const s of [-1,1]){
   put(world,iron,s*2,3.96,z,4.14,.023,.023).rotation.z=s*.22
   for(let k=1;k<=7;k++)ball(world,light,s*k*.52,3.45+k*.117,z,.06,.079,.06)
  }
  for(const x of [-1.56,0,1.56])lanternAt(world,x,3.19+Math.abs(x)*.22,z)
 }
 const names=['豆花','果汁','蔥餅','牛肉麵','茶葉蛋','水餃','米糕','豆漿']
 for(const s of [-1,1]){
  const wall=group(world,4.55*s,0,-2,-s*pi/2)
  put(wall,'#293046',0,5,-.38,20,10,1)
  for(let k=-4;k<=4;k++)for(let y of [5.3,8.2]){
   put(wall,iron,k*2.1,y,.15,1.76,1.83,.21)
   for(const u of [-.4,.4])put(wall,rnd()<.38?light:'#445071',k*2.1+u,y,.27,.72,1.49,.04)
   put(wall,'#141f30',k*2.1,y-.84,.46,1.99,.12,.8)
  }
  put(world,'#252c43',s*7,4,-16,.6,8,8)
  put(world,'#252c43',s*5.7,4,-11.85,2.6,8,.3)
  stallZ.forEach((z,j)=>{
   const id=j*2+(s+1)/2,shop=id===0,p=group(world,s*3.26,0,z,-s*pi/2)
   const hot=(id+j)%2===0,trim=hot?'#a12727':'#086254',neon=hot?red:jade
   put(p,wood,0,.31,0,3.78,.62,1.96)
   put(p,trim,0,.36,1,3.75,.52,.075)
   put(p,iron,0,.67,0,3.86,.12,2.08)
   put(p,trim,0,2.59,0,3.97,.14,2.62).rotation.x=.13
   put(p,neon,0,2.39,1.29,3.95,.042,.04)
   put(p,light,0,2.24,.68,3.38,.05,.09)
   sign(p,0,2.63,1.34,2.08,.57,names[id],hot?'#cf261d':'#007454','#fff3ad')
   for(const u of [-1.79,1.79]){
    put(p,iron,u,1.47,.88,.071,2.36,.071)
    lanternAt(p,u,2,1.07)
   }
   if(shop){
    const lamp=new T.PointLight(0xffcc8a,5,4);lamp.position.set(0,2.06,1.14);p.add(lamp)
    put(p,wood,0,1.21,.5,3.34,.046,.96)
    marketSlots.forEach(([x,y,z],i)=>{
     const tray=group(p,2-z,y,.62)
     dessert(tray,i)
     sign(tray,0,-.163,.36,.66,.136,desserts[i][4],ivory,'#392127')
     targets.push(put(world,new T.MeshBasicMaterial({visible:false}),x+.37,y,z,.03,.54,.7))
    })
   }else{
    for(let k=-3;k<=3;k++){
     cyl(p,ivory,k*.41,.824,.6,.186,.19)
     ball(p,[brass,'#d06029','#87bc4a'][id%3],k*.41,.94,.6,.16,.09,.16)
    }
    cyl(p,'#768898',.75,1.02,-.28,.38,.59)
    for(let k=0;k<3;k++){
     const a=new T.Sprite(new T.SpriteMaterial({map:haze.map,transparent:true,depthWrite:false}))
     p.add(a);vapour.push({a,offset:k/3+id*.13})
    }
   }
  })
 }
 for(const z of [-19.95,8.25])put(world,'#22273a',0,4,z,14,8,.5)
 for(let k=-6;k<=6;k++)lanternAt(world,k,4.1+Math.abs(k)*.17,-18.9)
 portal(-19.65,'JAPAN  →  日本')
 batch()
}
function steam(t){
 for(const {a,offset} of vapour){
  const f=(t*.00047+offset)%1
  a.position.set(.75+.13*Math.sin(f*6+offset),1.29+f*.99,-.26)
  a.scale.set(.28+f*.54,.47+f*.54,1)
  a.material.opacity=.38*Math.sin(pi*f)
 }
}
