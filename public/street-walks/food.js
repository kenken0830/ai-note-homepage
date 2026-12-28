const desserts=[
 ['Peanut tofu pudding','ピーナッツ豆花','Soft tofu in ginger syrup with roasted peanuts.','しょうがの蜜に、やわらかな豆花と炒りピーナッツ。','花生豆花','#d99950'],
 ['Red bean tofu pudding','あずき豆花','Silky tofu with sweet red beans.','なめらかな豆花に、甘く炊いたあずきを添えました。','紅豆豆花','#912e39'],
 ['Taro tofu pudding','タロイモ団子の豆花','Chewy taro balls in a light syrup.','もちもちのタロイモ団子とあっさりした蜜。','芋圓豆花','#c595cb'],
 ['Sesame tofu pudding','黒ごま豆花','Black sesame and soft soy curds.','香ばしい黒ごまをのせた豆花。','芝麻豆花','#342836'],
 ['Pearl milk tea','タピオカミルクティー','Black tea, milk and brown sugar pearls.','紅茶にミルクと黒糖タピオカ。','珍珠奶茶','#ce9362'],
 ['Watermelon juice','すいかジュース','Fresh watermelon served over ice.','しぼったすいかに氷を浮かべました。','西瓜汁','#f34257'],
 ['Jade green tea','翡翠緑茶','Chilled green tea with a clean finish.','すっきりした後味の冷たい緑茶。','翡翠綠茶','#87af46'],
 ['Mango milk','マンゴーミルク','Ripe mango blended with milk.','熟したマンゴーを牛乳と合わせました。','芒果牛奶','#ffad24']
]
const marketSlots=desserts.map((_,i)=>[-2.64,i<4?1.42:.85,3.08-i%4*.72])
const stallZ=[2,-2,-6,-10]
function marketFree(x,z){
 return z<7.6&&z> -18.87&&Math.abs(x)<(z> -12.3?4.1:6.5)&&
 !stallZ.some(c=>Math.abs(z-c)<2.22&&Math.abs(x)>1.89)
}
function marketPick(ray,targets,p){
 if(p.x>-.42||Math.abs(p.z-2)>2.1)return -1
 const hit=ray.intersectObjects(targets,false)[0]
 return hit&&hit.distance<3.85?targets.indexOf(hit.object):-1
}
function dessert(p,i){
 const color=desserts[i][5]
 if(i<4){
  put(p,'#29797a',0,-.045,0,1,1,1,new T.CylinderGeometry(.222,.12,.17,24))
  cyl(p,ivory,0,.045,0,.227,.022);cyl(p,'#ce8740',0,.059,0,.204,.009)
  for(let k=0;k<4;k++)ball(p,'#fff5d8',-.075+k*.038,.066,.08-k*.05,.108,.029,.056)
  for(let k=0;k<13;k++)ball(p,color,.112*Math.sin(k*2.4)-.044,.1,.1*Math.cos(k*2.4)+.018,.026,.022,.028)
 }else{
  put(p,color,0,-.012,0,1,1,1,new T.CylinderGeometry(.125,.093,.314,20))
  cyl(p,ivory,0,.15,0,.135,.027);cyl(p,green,.038,.207,0,.014,.14).rotation.z=-.2
  cyl(p,ivory,0,-.01,0,.117,.067)
  if(i===4)for(let k=0;k<14;k++)ball(p,'#321c22',.096*Math.sin(k),-.135+k%2*.03,.096*Math.cos(k),.02,.02,.02)
 }
}
