const pi=Math.PI, world=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.035,65)
let seed=77
function rnd(){return (seed=seed*16807%2147483647)/2147483647}
const mats=new Map(),cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,9),bud=new T.SphereGeometry(1,7,5),tube=new T.CylinderGeometry(1,1,1,14)
function put(p,m,x,y,z,a=1,b=1,c=1,g=cube){
 if(typeof m==='string'){
 if(!mats.has(m))mats.set(m,new T.MeshStandardMaterial({color:m}))
 m=mats.get(m)
 }
 const o=g?new T.Mesh(g,m):new T.Group()
 o.position.set(x,y,z);o.scale.set(a,b,c);p.add(o);return o
}
const group=(p,x,y,z,r=0)=>{const o=put(p,null,x,y,z,1,1,1,null);o.rotation.y=r;return o}
const ball=(p,m,x,y,z,a,b,c)=>put(p,m,x,y,z,a,b,c,sphere)
const cyl=(p,m,x,y,z,a,b)=>put(p,m,x,y,z,a,b,a,tube)
function paint(w,h,fn,lit=false){
 const el=document.createElement('canvas');el.width=w;el.height=h;fn(el.getContext('2d'),w,h)
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4
 return lit?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map})
}
function surface(bg,nx=0,ny=0,repeat=1,kind=''){
 const m=paint(512,512,(c,w,h)=>{
 c.fillStyle=bg;c.fillRect(0,0,w,h)
 if(nx){
 const a=w/nx,b=h/ny
 for(let j=0;j<ny;j++)for(let i=-1;i<nx;i++){
 const x=(i+.5*(j%2))*a,y=j*b
 c.fillStyle=ny>10?['#ac9e90','#b5a999','#968f8a','#bdb2a6'][Math.floor(rnd()*4)]:'#ecd7b6'
 c.beginPath();c.roundRect(x+1,y+1,a-2,b-2,ny>10?6:2);c.fill()
 c.fillStyle='rgba(84,45,20,'+rnd()*.14+')';c.fill()
 c.fillStyle='#ffffff50';c.fillRect(x+4,y+2,a-8,2)
 }}
 if(kind==='cloth')for(let i=0;i<512;i+=128){c.fillStyle='#f8dfb7';c.fillRect(i,0,64,512)}
 for(let i=0;i<38000;i++){
 c.fillStyle=rnd()>.5?'#fff5d630':'#36160721';c.fillRect(rnd()*512,rnd()*512,kind==='wood'?rnd()*90:2,kind==='wood'?1:2)}
 })
 m.map.repeat.set(repeat,repeat);return m
}
const paving=surface('#635c56',12,18,7),stone=surface('#bcaa91',4,8,2),wood=surface('#8a4925',0,0,1,'wood'),cloth=surface('#a73e2e',0,0,2,'cloth'),crust=surface('#cd6921'),butter=surface('#ed9f43'),iron='#233332',ivory='#fae6c3',green='#1c524b',wine='#842f32',brass='#cf9b53',light=new T.MeshBasicMaterial({color:'#ffe0a0'})
function sign(p,x,y,z,w,h,str,bg=green,fg='#ffe3a2'){
 const m=paint(768,144,(c,a,b)=>{
 c.fillStyle=bg;c.fillRect(0,0,a,b);c.strokeStyle=fg;c.lineWidth=3;c.strokeRect(9,9,a-18,b-18)
 c.fillStyle=fg;c.font='bold 78px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText(str,a/2,75,700)
 },true)
 put(p,m,x,y,z,w,h,.018)
}
function flowers(p,x,y,z){
 put(p,'#a45136',x,y,z,1.25,.21,.33)
 for(let i=0;i<10;i++){
 let u=x+rnd()*1.1-.55
 put(p,'#436131',u,y+.16,z+.05,.15,.15,.14,bud)
 put(p,i%3?'#cf3450':'#ffb0a0',u,y+.22+rnd()*.13,z+.16,.071,.06,.068,bud)}
}
function windowBay(p,x,y,col){
 put(p,ivory,x,y,0,1.48,2,.28)
 put(p,iron,x,y,.15,1.24,1.84,.08)
 put(p,rnd()<.32?light:'#547079',x,y,.2,1.08,1.68,.04)
 put(p,ivory,x,y,.24,.055,1.74,.05)
 for(let h of [-.28,.28])put(p,ivory,x,y+h,.24,1.14,.04,.05)
 for(let s of [-1,1]){
 put(p,col,x+s*.98,y,.15,.46,1.86,.1)
 for(let i=-5;i<=5;i++)put(p,col,x+s*.98,y+i*.148,.217,.4,.095,.06).rotation.x=.35
 }
 put(p,ivory,x,y-1,.2,1.75,.14,.64)
 if(rnd()>.42)flowers(p,x,y-.83,.43)
 else{
 put(p,iron,x,y-.43,.47,1.63,.055,.06)
 for(let i=-5;i<=5;i++)put(p,iron,x+i*.15,y-.71,.47,.028,.55,.03)}
}
function facade(x,z,r,k,bakery=false,cafe=false){
 const p=group(world,x,0,z,r),col=[green,'#657c80','#825049','#577568'][k%4]
 if(x===-3.5&&(z===-10.5||z===10))p.scale.x=z===10?1/3:.5
 put(p,stone,0,6.6,-.65,6,6.8,1.3)
 for(const y of [3.32,6.52,9.74,10])put(p,ivory,0,y,0,6,.16,.58)
 put(p,'#414e59',0,10.76,-.56,6,1.6,1.4).rotation.x=-.31
 put(p,'#ab7256',1.72,11.4,-.6,.55,1.36,.6)
 for(let y of [4.95,8.12])for(let u of [-1.48,1.48])windowBay(p,u,y,col)
 const trim=bakery?green:cafe?wine:col
 if(!bakery)put(p,trim,0,1.6,-.3,6,3.2,.6)
 else for(let s of [-1,1])put(p,trim,s*2.2,1.6,-.1,1.6,3.2,.2)
 for(let u of bakery?[-2.21,2.21]:[-1.92,0,1.92]){
 const w=bakery?1.24:1.62
 put(p,iron,u,1.45,.02,w,2.48,.12)
 put(p,cafe||bakery?light:'#536568',u,1.59,.09,w-.14,1.96,.04)
 for(let i of [-1,0,1])put(p,trim,u+i*w*.33,1.58,.13,.05,2,.06)
 put(p,trim,u,2.09,.14,w,.07,.07)
 if(bakery||cafe)flowers(p,u,.55,.27)
 }
 put(p,trim,0,2.94,.08,6,.68,.31)
 if(bakery||cafe){
 sign(p,0,2.99,.26,4.38,.57,bakery?'B O U L A N G E R I E':'C A F É')
 put(p,cafe?cloth:green,0,2.52,.68,5.88,.09,1.42).rotation.x=.23
 put(p,cafe?cloth:green,0,2.28,1.36,5.88,.23,.05)
 put(p,brass,0,2.19,1.39,5.88,.034,.035)
 if(bakery){
 const board=group(p,-2.58,3.81,.96,-pi/2)
 put(board,iron,0,.58,0,1.94,.06,.07)
 const disc=paint(384,384,c=>{
 c.fillStyle=green;c.fillRect(0,0,384,384)
 c.strokeStyle='#f2c274';c.lineWidth=9;c.beginPath();c.arc(192,192,178,0,2*pi);c.stroke()
 c.fillStyle=ivory;c.font='bold 106px Georgia';c.textAlign='center';c.fillText('PAIN',192,226,300)
 },true)
 disc.side=T.DoubleSide
 put(board,disc,0,0,0,1,1,1,new T.CircleGeometry(.56,40))
 for(const u of [-.22,.22])put(board,brass,u,.53,0,.035,.14,.035)
 }}
}
function street(){
 put(world,paving,0,-.09,-5,22,.18,34)
 for(const s of [-1,1]){
 if(s<0)[-10.5,-6,0,6,10].forEach((z,i)=>facade(-3.5,z,pi/2,i,z===0))
 else for(let i=0;i<4;i++)facade(3.5,-9+6*i,-pi/2,i+2,false,i===2)
 put(world,stone,s*5.75,5,-11.35,4.5,10,1.3)
 for(let j=0;j<2;j++)facade(8*s,-15-6*j,-s*pi/2,j)
 for(let j=0;j<28;j++)put(world,'#d1c1aa',s*1.75,.017,10.5-j,.22,.045,.98)
 for(let z of [-10,7]){
 const p=group(world,s*2.98,0,z)
 cyl(p,iron,0,.37,0,.16,.74);cyl(p,iron,0,1.71,0,.062,2.7)
 for(let y of [.78,2.86,3.57])cyl(p,iron,0,y,0,.215,.09)
 put(p,light,0,3.22,0,.36,.65,.36)
 for(let i of [-1,1])for(let j of [-1,1])put(p,iron,i*.18,3.22,j*.18,.03,.72,.03)
 put(p,iron,0,3.73,0,1,1,1,new T.ConeGeometry(.39,.32,4)).rotation.y=pi/4
 ball(p,brass,0,3.95,0,.07,.1,.07)
 }}
 for(let j=-1;j<=1;j++){facade(j*6,-21,0,j+2);facade(j*6,11,pi,j+2)}
 for(let z of [-7,-4,2,5]){
 const p=group(world,2.61,0,z)
 cyl(p,iron,0,.37,0,.063,.74);cyl(p,ivory,0,.76,0,.43,.07)
 cyl(p,ivory,0,.88,0,.07,.18);ball(p,'#bd3548',0,1,0,.1,.1,.1)
 for(let s of [-1,1]){
 cyl(p,wood,0,.44,s*.69,.26,.07)
 for(let a of [-.17,.17])for(let b of [-.16,.16])cyl(p,iron,a,.22,s*.69+b,.023,.44)
 for(let a of [-.2,.2])cyl(p,iron,a,.69,s*.9,.024,.54)
 put(p,wood,0,.86,s*.9,.46,.18,.045)
 }}
 const f=group(world,0,0,-16)
 cyl(f,ivory,0,.23,0,1.54,.46);cyl(f,'#61aeb3',0,.47,0,1.37,.025)
 cyl(f,green,0,1,0,.2,1.13);cyl(f,green,0,1.47,0,.82,.15)
 ball(f,brass,0,1.82,0,.23,.33,.23)
 for(let i=0;i<12;i++){
 const a=group(f,0,0,0,i*pi/6)
 put(a,'#aadddb',.81,1,0,.018,1.02,.02).rotation.z=.13}
}
