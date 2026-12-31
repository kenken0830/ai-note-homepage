'use strict';
// Generated from the original scene. Rotations are in degrees.
const parts=[];
let group='town';
function o(name,c,x,y,z,w,h,d,r=0,rect=false){parts.push({group,c,x,y,z,w,h,d,r,rect})}
function board(c,x,y,z,w,h){o('board',c,x,y,z,w,h,.09,0,true)}
const [ink,cream,red,gold,hair]=["272044","FFF8DE","FF624D","FFD346","473475"]
o("sun","FFEE94",-2.25,3.38,-10,1.9,1.9,.4)
for(let i=-5;i<=5;i++){
 const x=i*3.4
 for(let j=-1;j<=1;j++){ o("mist","E3FAFC",x+j*.67,2.5+Math.cos(i*3)-.27*j*j,-9,1.92,1.1,.6) }
 o("hill","66C6BB",x,-2.8,-7,6,4.9+Math.sin(i*5),1)
}
for(let i=-8;i<=8;i++){
 const x=i*1.94
 const y=Math.abs(i)<=2? -3.45:-2.1+Math.sin(i*5)*.54
 board(i%2==0? "F6B483":"FFE8AC",x,y-2,-5,1.85,4)
 board("C05B52",x,y,-4.8,1.96,.23)
 for(let j=-1;j<=1;j++){ board("487E91",x+j*.53,y-.52,-4.6,.31,.47) }
}
board("298F80",0,-5.86,-3.5,35,3.3)
for(let i=-10;i<=10;i++){
 o("bush","298F80",i*1.3,-4.35,-3,2.6,2.35+.52*Math.sin(i*3),1)
}
group="hero"
o("body",red,0,-.8,0,1.83,1.81,1.3)
o("vest",gold,0,-1.14,.39,1.75,.92,.8)
for(let j=-2;j<=2;j++){ o("stripe",ink,j*.28,-1.3,.77,.12,.39,.11,j*10) }
o("head",red,0,.35,.15,2.65,2.22,1.59)
for(const q of [-1,1]){
 o("ear",red,1.24*q,.37,.12,.49,.68,.6,-q*21)
 o("inner","BD3744",1.31*q,.37,.39,.23,.37,.13)
 o("foot",red,.65*q,-1.51,.31,.83,.56,.88,q*17)
 o("arm",red,1*q,-.66,.06,1.08,.61,.69,q*30)
 o("hand","FF8062",q*1.37,-.46,.27,.63,.66,.68)
 o("stick","813B37",q*1.53,-.08,.34,.15,1.22,.2,-q*22)
 o("tip",gold,q*1.75,.48,.35,.43,.45,.46)
 o("eye",cream,.49*q,.36,.82,.6,.73,.43)
 o("pupil",ink,.46*q,.32,1,.33,.49,.21)
 o("shine","FFFFFF",.46*q-.046,.43,1.1,.12,.14,.06)
 o("cheek","FFAA77",.85*q,-.015,.79,.43,.21,.14)
 o("horn",gold,.79*q,1.55,.2,.43,1.07,.48,-q*19)
 o("band","C97427",.85*q,1.69,.439,.38,.098,.09,-q*19)
}
for(let j=-2;j<=2;j++){
 o("curl",hair,j*.47,1.28-j*j*.065,.53,.88,.87,.89)
 o("curlDot","7552A5",j*.47-.07,1.4-j*j*.065,.96,.28,.16,.09,25)
}
o("mouth",ink,0,-.19,.887,.85,.54,.22)
o("tongue","FF8795",0,-.31,.98,.5,.23,.08)
for(const q of [-1,1]){ o("fang",cream,q*.24,-.085,.978,.14,.21,.11) }
group="cloud"
for(let i=-2;i<=2;i++){
 o("puff","514E83",i*.72,.12-.055*i*i,0,1.68,1.15-.08*Math.abs(i),.8)
 o("puff","7777AB",i*.71,.25-.055*i*i,.23,1.48,.82,.63)
}
for(let j=-1;j<=1;j++){ o("dot",ink,j*.44,.03,.54,.17,.22,.16) }
o("lip",ink,0,-.066,.474,.28,.13,.17)
group="line"
board("784037",0,0,1,34,.082)
for(let j=-1;j<=1;j++){
 group="shirt"+j
 const c=["FFE359","FFF8DE","FF7862"][j+1]
 board(c,0,-.65,0,.97,1.21)
 board(c,0,-.29,.08,1.47,.49)
 board("285486",0,-.94,.12,.98,.14)
 board("285486",0,-.69,.13,.98,.09)
 o("neck","285486",0,-.05,.15,.44,.31,.11)
 for(const q of [-1,1]){ board("B14D2A",q*.35,.01,.21,.117,.31) }
}
group="sock"
board("FFF8DE",0,0,0,.66,.85)
board("ED4B52",0,.21,.11,.66,.14)
o("toe","FFF8DE",.2,-.4,0,1.04,.55,.42)
for(let i=1;i<=15;i++){
 group="rain"+i
 o("drop","2376CF",0,0,0,.093,.37,.15,-12)
 group="spark"+i
 o("spark",i%2==0? gold:cream,0,0,0,.15,.31,.19)
}
