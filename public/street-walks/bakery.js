function loaf(p,i){
 const oval=(x,y,z,a,b,d,m=crust)=>ball(p,m,x,y,z,a,b,d)
 if(i===0||i===2||i===6){
 const w=[.43,0,.32,0,0,0,.34][i]
 oval(0,0,0,w,i===0?.085:.154,i===0?.09:.23)
 for(let j=-2;j<=2;j++)oval(j*w*.3,.014,.06,w*.053,.9*(i===0?.088:.16)*(1-j*j*.045),i===0?.043:.175,butter).rotation.y=.45
 if(i===6)for(let j=0;j<54;j++){
 const a=rnd()*pi,b=rnd()*pi
 oval(.34*Math.cos(a)*Math.sin(b),.156*Math.sin(a)*Math.sin(b),.231*Math.cos(b),.015,.008,.011,ivory)}
 }else if(i===1){
 for(let j=-4;j<=4;j++){
 const r=.15-Math.abs(j)*.024
 oval(j*.076,-j*j*.009,0,.098,r,r,j%2?butter:crust).rotation.z=-j*.22}
 }else if(i===3){
 put(p,butter,0,0,0,.49,.2,.32)
 for(let s of [-1,1]){oval(.17*s,0,0,.14,.133,.18);oval(.17*s,0,.17,.046,.044,.023,'#47241b')}
 }else if(i===4){
 for(let j=-1;j<=1;j++)for(let s of [-1,1])oval(j*.185,0,s*.1,.139,.15,.135,butter)
 }else{
 const pts=[]
 for(let j=0;j<=80;j++){
 const t=j/80,a=t*pi*(i===5?5:2)
 const x=i===5?.261*t*Math.cos(a):.25*Math.sin(a)+.099*Math.sin(2*a)
 const y=i===5?.205*t*Math.sin(a):.143*Math.cos(2*a)-.048*Math.cos(a)
 pts.push(new T.Vector3(x,y,.026*Math.cos(a)))
 if(j%5===0)oval(x,y,.076,.02,.019,.016,i===5?'#43241d':ivory)}
 put(p,i===5?butter:crust,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(pts),80,.051,8,false))
 }}
const targets=[]
function bakery(){
 const p=group(world,-7.48,0,0,pi/2)
 put(p,wood,0,1.6,-.12,6,3.2,.24)
 put(p,ivory,0,3.23,2,6,.14,4.1)
 for(let s of [-1,1])put(p,stone,s*3,1.6,2,.2,3.2,4)
 put(p,wood,0,.014,2,6,.028,4)
 put(p,green,0,.29,.44,5,.58,.88)
 sign(p,0,2.34,.055,3.5,.55,'LE  PETIT  FOUR')
 for(let x of [-2.36,2.36]){
 put(p,wood,x,1.27,.37,.13,2.54,.74)
 cyl(p,iron,x,2.87,1.04,.018,.66);ball(p,light,x,2.47,1.04,.164,.17,.164)
 }
 for(let y of [.67,1.25,1.85]){
 put(p,wood,0,y,.42,4.82,.078,.84)
 put(p,brass,0,y,.85,4.84,.028,.019)}
 slots.forEach(([x,y,z],i)=>{
 const tray=group(p,-z,y,.5)
 put(tray,ivory,0,-.147,0,.97,.035,.6)
 loaf(tray,i)
 sign(tray,0,-.204,.38,.88,.149,(i+1)+'  '+['Baguette','Croissant','Campagne','Chocolat','Brioche','Raisin','Sésame','Bretzel'][i],'#fff1d3','#382619')
 const hit=put(world,new T.MeshBasicMaterial({visible:false}),x+.39,y-.07,z,.02,.553,1.035)
 targets.push(hit)
 })
 const lamp=new T.PointLight(0xffce87,14,6);lamp.position.set(-5.65,2.41,0);world.add(lamp)
}
function batch(){
 world.updateMatrixWorld(true)
 const buckets=new Map()
 world.traverse(o=>{
 if(!o.isMesh||targets.includes(o))return
 const key=o.material.id+'/'+o.geometry.id
 if(!buckets.has(key))buckets.set(key,[])
 buckets.get(key).push(o)})
 for(const arr of buckets.values()){
 if(arr.length<2)continue
 const o=arr[0],m=new T.InstancedMesh(o.geometry,o.material,arr.length)
 arr.forEach((a,i)=>{m.setMatrixAt(i,a.matrixWorld);a.removeFromParent()})
 world.add(m)}
 world.traverse(o=>{if(o.isMesh&&!targets.includes(o)){o.receiveShadow=true;o.castShadow=true}})
}
function build(){
 world.background=new T.Color('#b1dbec');world.fog=new T.FogExp2('#ffebce',.028)
 world.add(new T.HemisphereLight(0xfff9ee,0xf1d3c0,1.67))
 const sun=new T.DirectionalLight(0xffdfad,2.36)
 sun.position.set(6,15,12);sun.target.position.set(0,0,-4)
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-16,right:16,bottom:-17,top:17,near:.1,far:55})
 sun.shadow.normalBias=.021;sun.shadow.bias=-.00018
 world.add(sun,sun.target)
 street();bakery();portal(-20.78,'TAIPEI  →  台北');batch()
}
