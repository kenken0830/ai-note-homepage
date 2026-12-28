const bookSlots=Array.from({length:8},(_,i)=>[-7.12,i<4?1.72:.96,1.17-i%4*.78])
const jackets=['#893541','#155069','#292a58','#226255','#5b3654','#235145','#95432e','#27415d']
const covers=[],labels=[]
function bookName(i){
 const b=shopData[i]
 return (ja?b.name:b.en)||b.name||b.en||String(i+1)
}
function jacket(c,i){
 const cream='#fff1c9',gold='#ffb55b',ink=jackets[i]
 function rect(color,...v){c.fillStyle=color;c.fillRect(...v)}
 function disc(color,x,y,r){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
 function poly(color,...pts){
  c.fillStyle=color;c.beginPath()
  for(let j=0;j<pts.length;j+=2)c.lineTo(pts[j],pts[j+1])
  c.closePath();c.fill()
 }
 rect(ink,0,0,480,672)
 rect(gold,18,0,4,672);rect(cream,26,0,1,672)
 c.textAlign='center';c.fillStyle=cream;c.font='bold 21px Georgia'
 c.fillText('W I N T E R    /    0'+(i+1),250,66)
 c.font='bold 51px Georgia,serif';c.fillText(bookName(i),250,157,403)
 disc(gold,250,376,155)
 for(let j=0;j<34;j++)disc(cream,55+(j*97)%391,204+(j*67)%323,j%4+2)
 if(i===0){
  rect(cream,92,333,317,183);poly(ink,92,333,250,460,409,333);poly(cream,92,326,250,442,409,326)
 }else if(i===1){
  poly(ink,45,340,210,379,105,242,303,370,357,338,420,357,371,373,301,457,234,462,136,519,177,434)
  disc(cream,350,359,6)
 }else if(i===2){
  rect(ink,159,321,180,181);poly(ink,133,315,249,244,365,315)
  for(let x of [171,312])rect(ink,x,499,15,74)
  for(let y of [356,448])rect(gold,159,y,180,6)
 }else if(i===3){
  rect(ink,51,349,398,130)
  for(let j=0;j<6;j++)rect(cream,71+62*j,367,47,54)
  for(let x of [120,373])disc(ink,x,485,26)
  rect(cream,34,511,446,6)
 }else if(i===4){
  poly(ink,74,438,421,438,361,502,149,502)
  poly(cream,242,249,242,424,99,424);poly(ink,255,282,255,424,372,424)
 }else if(i===5){
  for(let x of [139,250,361])for(let y of [364,424,484]){
   const a=y-Math.abs(250-x)*-.45
   poly(ink,x-94,a,x,a-134,x+94,a)
  }
  disc(cream,250,407,47);rect(ink,247,375,6,35);rect(ink,248,405,27,6)
 }else if(i===6){
  for(let j=0;j<7;j++){
   const x=46+j*60,y=297+j*79%144
   rect(ink,x,y,58,554-y)
   for(let k=y+15;k<510;k+=34)rect(cream,x+10,k,15,19)
  }
 }else{
  poly(cream,182,535,219,347,281,347,318,535)
  rect(ink,204,298,92,52);rect(cream,226,306,48,34);poly(ink,190,291,250,244,310,291)
  rect(ink,206,401,88,31);rect(ink,193,469,114,31)
 }
 rect(gold,85,582,330,3)
 c.fillStyle=cream;c.font='22px Georgia';c.fillText('F R O S T   E D I T I O N S',250,626)
}
function refreshBooks(){
 covers.forEach((m,i)=>{
  jacket(m.map.image.getContext('2d'),i)
  m.map.needsUpdate=true
  const l=labels[i],c=l.map.image.getContext('2d')
  c.fillStyle='#fff0cc';c.fillRect(0,0,640,128)
  c.fillStyle='#182e3c';c.textAlign='center';c.font='bold 56px Georgia,serif'
  c.fillText(bookName(i),320,62,608);c.font='bold 40px Georgia';c.fillText(ja?'見本':'SAMPLE',320,113,604)
  l.map.needsUpdate=true
 })
}
function bookstore(){
 const p=group(world,-4,0,0,pi/2)
 put(p,wood,0,.01,-1.85,6,.04,3.8)
 put(p,green,0,1.6,-3.6,6,3.2,.18)
 put(p,wood,0,3.2,-1.8,6,.18,3.6)
 for(const s of [-1,1]){
  put(p,green,s*2.35,1.6,0,1.3,3.2,.21)
  put(p,light,s*2.35,1.66,.12,1.05,2.12,.04)
  for(let j=0;j<4;j++)put(p,iron,s*2.35,.88+j*.52,.16,1.06,.045,.05)
  put(p,iron,s*2.35,1.66,.16,.04,2.12,.05)
  put(p,green,s*2.94,1.6,-1.8,.12,3.2,3.6)
  for(let y=.2;y<2.9;y+=.38){
   put(p,wood,s*2.23,y,-3.26,1.19,.055,.4)
   for(let j=0;j<13;j++){
    const h=.19+rnd()*.15
    put(p,jackets[Math.floor(rnd()*8)],s*2.23+.085*(j-6),y+.03+h/2,-3.24,.077,h,.25)
   }
  }
 }
 put(p,wine,0,3.11,.47,6,.15,1.14).rotation.x=.27
 put(p,'#fffafa',0,3.2,.47,6,.055,1.14).rotation.x=.27
 sign(p,0,2.82,1.03,5.96,.48,'B O O K S',wine,ivory)
 sign(p,0,2.55,-3.45,2.78,.4,'WINTER   •   08')
 for(let y of [.57,1.33,2.12])put(p,wood,0,y,-3.18,3.26,.09,.54)
 for(let x of [-1.63,1.63])put(p,wood,x,1.33,-3.18,.08,1.65,.54)
 bookSlots.forEach(([x,y,z],i)=>{
  const m=paint(480,672,()=>{},true),l=paint(640,128,()=>{},true)
  covers.push(m);labels.push(l)
  put(p,jackets[i],-z,y,-3.22,.44,.61,.12)
  put(p,ivory,-z,y,-3.155,.42,.59,.063)
  put(p,m,-z,y,-3.115,.44,.61,.018)
  put(p,l,-z,y-.365,-2.89,.698,.14,.022)
  targets.push(put(world,new T.MeshBasicMaterial({visible:false}),x+.245,y-.063,z,.04,.75,.7))
 })
}
const obstacles=[]
function winterFree(x,z){
 return z> -18.9&&z<8.6&&x<3.7&&x>=-5.05&&
 (x>=-3.7||Math.abs(z)<1.39||x< -4.43&&Math.abs(z)<2.6)&&
 !obstacles.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)
}
let flakes
function snowfall(t){
 flakes.position.y=-(t*.00072%6)
 flakes.position.x=Math.sin(t*.00057)*.28
}

function winterStreet(){
 const snow='#f3f7ff',steel='#293744',red='#aa392b'
 world.background=new T.Color('#ffe4c1');world.fog=new T.Fog('#ffe8d7',9,39)
 world.add(new T.HemisphereLight(0xfff8ef,0xb6c6df,1.78))
 const sun=new T.DirectionalLight(0xffd4a0,2.08)
 sun.position.set(6,8,-13);world.add(sun)
 put(world,'#687686',0,-.11,-5,14,.15,30)
 const brick=['#a45641','#793b34','#bb7754','#70453e'].map(col=>paint(512,512,c=>{
  c.fillStyle='#b6907d';c.fillRect(0,0,512,512)
  for(let j=0;j<32;j++)for(let k=-1;k<16;k++){
   c.fillStyle=col;c.fillRect(k*32+j%2*16,16*j,31,15)
   c.fillStyle='rgba(50,14,8,'+rnd()*.21+')';c.fillRect(k*32+j%2*16,16*j,31,15)
  }
 }))
 for(const m of brick)m.map.repeat.set(1,2)
 for(const s of [-1,1]){
  for(let i=-19;i<9;i+=2)put(world,'#c4c8cd',s*3.06,-.045,i+1,1.89,.09,1.97)
  put(world,'#edb951',s*.08,-.029,-5,.043,.015,29)
  for(let i=0;i<85;i++){
   const z=rnd()*28-19
   if(s<0&&Math.abs(z)<2)continue
   ball(world,snow,s*(2.05+rnd()*.2),0,z,.15+rnd()*.25,.06+rnd()*.13,.38)
  }
  for(let j=-3;j<=1;j++){
   const p=group(world,s*4,0,j*6,-s*pi/2),shop=s<0&&j===0
   const floors=3+Math.floor(rnd()*3),top=3.3+floors*2.75
   put(p,brick[(j+4+(s>0?2:0))%4],0,(top+3.25)/2,-2.5,6,top-3.25,5)
   put(p,steel,0,top,0,6,.32,.57)
   put(p,snow,0,top+.19,0,6,.1,.64)
   if(!shop){
    put(p,green,0,1.62,-2.5,6,3.24,5)
    for(const x of [-1.78,0,1.78]){
     put(p,steel,x,1.39,.04,1.65,2.63,.1)
     put(p,j%2?light:'#678394',x,1.58,.11,1.45,1.96,.05)
     put(p,steel,x,2,.15,1.5,.06,.04)
     put(p,steel,x,1.59,.15,.06,2,.04)
    }
    sign(p,0,2.96,.18,4.7,.46,['COFFEE','FLOWERS','GROCERIES','BAKERY','DINER'][j+3],steel,ivory)
   }
   for(let f=0;f<floors;f++){
    const y=4.62+f*2.75
    for(const x of [-1.91,0,1.91]){
     put(p,steel,x,y,.045,1.28,1.96,.11)
     put(p,rnd()<.24?light:'#567383',x,y,.11,1.1,1.75,.05)
     put(p,steel,x,y,.15,1.14,.07,.04)
     put(p,steel,x,y,.15,.045,1.77,.04)
     put(p,snow,x,y-.98,.13,1.45,.11,.41)
    }
    if(j%2===0){
     put(p,iron,0,y-.95,.67,4.9,.09,1.18)
     put(p,iron,0,y-.15,1.23,4.9,.052,.05)
     for(let k=-12;k<=12;k++)put(p,iron,k*.2,y-.55,1.23,.026,.8,.026)
     if(f>0)for(let k=0;k<12;k++)put(p,iron,(f%2?1:-1)*(k-5.5)*.24,y-.95-k*.23,.81,.26,.064,.79)
    }
   }
   if(j===-1||j===1){
    const tank=group(p,0,top,-1.6)
    for(const x of [-.76,.76])put(tank,steel,x,.7,0,.12,1.5,.15)
    cyl(tank,wood,0,2.45,0,1.16,2.42)
    for(let y of [1.5,2.4,3.4])cyl(tank,steel,0,y,0,1.19,.06)
    put(tank,snow,0,4,0,1.42,.78,1.42,new T.ConeGeometry(1,1,16))
   }
  }
  for(const z of [-15,-6,7]){
   const x=s*2.44
   obstacles.push([x,z,.48,.48])
   cyl(world,steel,x,1.8,z,.071,3.6);cyl(world,steel,x,.36,z,.16,.72)
   ball(world,light,x,3.57,z,.27,.36,.27);cyl(world,steel,x,3.9,z,.29,.075)
   ball(world,snow,x,3.96,z,.28,.1,.28)
  }
 }
 for(let i=-3;i<=3;i++){
  const h=10+rnd()*16
  put(world,'#788395',i*4,h/2,-25,3.93,h,4)
  for(let y=2;y<h-1;y+=1.5)for(let x of [-1,0,1])put(world,light,i*4+x,y,-22.96,.58,.8,.05)
 }
 // Continue the block beyond the starting point.
 for(const z of [9.4,-20.4]){
  const wall=group(world,0,0,z,z>0?pi:0)
  put(wall,brick[1],0,5,-.26,8,10,.5)
  for(const y of [1.6,4.6,7.6])for(const x of [-3,-1,1,3]){
   put(wall,steel,x,y,.05,1.45,2,.1)
   put(wall,y<2?light:'#567383',x,y,.12,1.26,1.8,.05)
   put(wall,steel,x,y,.16,.045,1.82,.04)
   put(wall,snow,x,y-1,.14,1.6,.09,.4)
  }
 }
 for(let j=-4;j<=4;j++)put(world,ivory,j*.79,-.023,-13,.43,.02,2.2)
 for(const z of [3,-9]){
  obstacles.push([2.65,z,.53,.52])
  cyl(world,red,2.65,.39,z,.15,.78);cyl(world,red,2.65,.7,z,.205,.08)
  ball(world,snow,2.65,.78,z,.2,.11,.2)
  cyl(world,red,2.65,.49,z,.094,.54).rotation.z=pi/2
 }
 // Parked yellow cab, facing the crosswalk.
 const car=group(world,1.23,0,-3.1)
 obstacles.push([1.23,-3.1,1.09,2.39])
 const yellow='#f4a21b'
 put(car,yellow,0,.58,0,1.55,.61,4)
 put(car,steel,0,1.07,0,1.42,.66,2.32)
 put(car,yellow,0,1.42,0,1.51,.11,2.42)
 put(car,snow,0,1.5,0,1.49,.055,2.37)
 put(car,light,0,1.61,0,.68,.22,.27)
 for(const s of [-1,1]){
  put(car,yellow,s*.72,1.13,0,.044,.58,.1)
  put(car,red,s*.53,.65,2,.36,.18,.06)
  for(const z of [-1.32,1.32]){
   cyl(car,iron,s*.735,.32,z,.326,.2).rotation.z=pi/2
   cyl(car,'#9cabb2',s*.84,.32,z,.16,.03).rotation.z=pi/2
  }
 }
 bookstore();portal(-19.9,'PARIS  ·  パリ');batch()
 const points=[]
 for(let j=0;j<520;j++){
  const x=rnd()*7-3.5,y=rnd()*6,z=rnd()*28-19
  points.push(x,y,z,x,y+6,z)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 flakes=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.026}))
 world.add(flakes)
}
