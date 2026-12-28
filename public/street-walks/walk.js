const breads=[
 ['Baguette','バゲット','A long loaf with a crisp, golden crust.','皮をパリッと焼いた長いパン。'],
 ['Croissant','クロワッサン','Thin layers of buttery pastry curved into a crescent.','バターを折り込み、三日月形に焼きました。'],
 ['Country loaf','田舎パン','A round loaf with a dusting of flour.','粉をふった丸いパン。'],
 ['Chocolate roll','チョコパン','Two sticks of dark chocolate wrapped in pastry.','チョコを2本包んだパン。'],
 ['Brioche','ブリオッシュ','Soft golden buns baked together.','卵を使ったやわらかなちぎりパン。'],
 ['Raisin swirl','レーズンロール','A spiral of sweet dough dotted with raisins.','レーズンを散らした渦巻きパン。'],
 ['Seeded loaf','ごまパン','A small oval loaf topped with toasted sesame.','香ばしいごまをのせた小さなパン。'],
 ['Pretzel','プレッツェル','A twisted knot sprinkled with coarse salt.','生地を結び、粗い塩をのせました。']
]
const slots=breads.map((_,i)=>[-6.98,i<4?1.45:.87,1.62-i%4*1.08])
// Solid footprints in world coordinates (metres).
const walls=[[-2,2,-21,-20.25],[-8,-3.5,-12,-3],[-8,-3.5,3,11],[-8,-7.48,-3,3],
 [-3.74,-3.5,-3,-1.4],[-3.74,-3.5,1.4,3],[3.5,8,-12,11],[-1.55,1.55,-17.55,-14.45]]
for(const z of [-7,-4,2,5])walls.push([2,3.5,z-1.06,z+1.06])
for(const x of [-2.98,2.98])for(const z of [-10,7])walls.push([x-.18,x+.18,z-.18,z+.18])
function free(x,z){
 const r=.3
 return z<10.65&&z>-20.65&&Math.abs(x)<7.65&&!(z>-12.3&&x< -5.42)&&
 !(z>-12.3&&Math.abs(x)>3.2&&!(x<0&&(Math.abs(z)<1.1||x< -4.02&&Math.abs(z)<2.58)))&&
 !walls.some(([a,b,c,d])=>x>a-r&&x<b+r&&z>c-r&&z<d+r)
}
function move(p,x,z,allowed=free){
 const n=Math.max(1,Math.ceil(Math.hypot(x,z)/.08))
 for(let i=0;i<n;i++){
 if(allowed(p.x+x/n,p.z))p.x+=x/n
 if(allowed(p.x,p.z+z/n))p.z+=z/n
 }
}
function pick(ray,targets,p){
 if(p.x>-4.2||Math.abs(p.z)>3)return -1
 const hit=ray.intersectObjects(targets,false)[0]
 return hit&&hit.distance<3.85?targets.indexOf(hit.object):-1
}
