'use strict';
// Generated from the original scene. Rotations are in degrees.
const parts=[];
let group='bank';
function o(name,c,x,y,z,w,h,d,r=0,rect=false){parts.push({group,c,x,y,z,w,h,d,r,rect})}
function board(c,x,y,z,w,h){o('board',c,x,y,z,w,h,.09,0,true)}
const [ink,milk,spot]=["39243B","FFF6D6","A64A30"]
o("sun","FFB566",0,2.95,-13,3.6,3.6,.4)
for(let i=-5;i<=5;i++){
 const x=i*3.6
 o("mesa","F6B287",x,-1.7,-10,6,5+2*Math.sin(i*4),1)
 o("hill","CE8173",x,-2.4,-7,6,4+Math.cos(i*5),1)
 o("trunk","86505A",x+1.8,-.72,-5,.29,3.9,.35,7)
 for(let j=-1;j<=1;j++){
  o("branch","86505A",x+1.7+j*.42,.53,-5,.18,1.7,.29,-j*48)
  o("acacia","51877A",x+1.7+j*.87,1.16-j*j*.27,-4.6,2.35,.76,.7)
 }
 o("grass","076C69",x,-6,-3,6,6,1)
}
for(const q of [-1,1]){
 for(let j=0;j<=7;j++){
  o("cliff","AE5240",q*(2.56+2*j),-5.05,-.6,3.45,5.4,2)
  o("soil","ED8043",q*(2.56+2*j),-3.33,-.33,3.24,1.52,1.4)
  o("turf","9BC746",q*(2.56+2*j),-2.71,-.22,3.32,.52,1.45)
 }
 for(let j=1;j<=4;j++){
  o("blade","237460",q*(1+j*.15),-2.91,1,.27,.88,.29,q*(48-j*18))
 }
}
function face(c,k){
 function f(n,col,x,y,z,w,h,d,r){
  o(n,col,x*k,y*k,z*k,w*k,h*k,d*k,r)
 }
 f("head",c,0,0,0,1.23,1.19,.87)
 for(const q of [-1,1]){
  f("ear",c,q*.54,.34,0,.48,.28,.27,q*29)
  f("inner","FF9180",q*.56,.36,.11,.29,.14,.12,q*29)
  f("horn",spot,q*.24,.59,0,.132,.48,.16,-q*12)
  f("tip",ink,q*.276,.8,.01,.22,.21,.2)
  f("eye",milk,q*.265,.1,.35,.39,.46,.24)
  f("pupil",ink,q*.24,.09,.453,.217,.31,.122)
  f("glint","FFFFFF",q*.24-.036,.156,.51,.08,.096,.06)
 }
 f("muzzle","FFDB99",0,-.24,.32,1.03,.6,.48)
 for(const q of [-1,1]){
  f("nose",spot,q*.17,-.173,.554,.1,.078,.065)
 }
 f("smile",ink,0,-.334,.547,.28,.134,.062)
 f("chin","FFDB99",0,-.285,.57,.29,.1,.06)
}
for(const q of [-1,1]){
 const c=q<0?"FFBE28":"FF8054"
 group="body"+q
 o("body",c,0,0,0,1.42,1.18,1)
 for(const j of [-1,1]){
  o("leg",c,j*.38,-.49,.04,.36,.95,.42)
  o("hoof",ink,j*.38,-.896,.06,.413,.246,.44)
  o("patch",spot,j*.4,-.06,.41,.27,.32,.18,j*21)
 }
 o("patch",spot,.06,-.25,.46,.32,.24,.18)
 o("tail",spot,q*.72,.01,0,.15,.82,.2,q*24)
 o("tuft",ink,q*.862,-.34,0,.24,.38,.3,q*17)
 for(let j=0;j<=10;j++){
  group="neck"+q+"/"+j
  o("neck",c,0,0,0,.59,.7,.62)
  if(j%2==1){
   o("patch",spot,.102*(j%4-2),0,.272,.26,.27,.14,j*23)
   o("mane",spot,q*.26,0,-.08,.27,.36,.24)
  }
 }
 group="face"+q
 face(c,1)
 group="mark"+q
 o("rim",ink,0,0,0,.37,.37,.12)
 o("dot",c,0,0,.065,.25,.25,.07)
}
group="target"
o("ring",ink,0,0,0,.57,.57,.09)
o("center",milk,0,0,.055,.45,.45,.06)
group="splash"
o("pool","007E87",0,-2.82,1.35,1.85,.38,.26)
o("foam","66F6D7",0,-2.76,1.48,1.55,.22,.19)
for(let j=1;j<=6;j++){
 group="drop"+j
 o("drop","66F6D7",0,0,0,.13,.23,.14)
}
group="kid"
o("body","FFE688",-.142,-.31,-.04,.62,.41,.39)
o("scarf","00A493",-.025,-.17,.14,.48,.157,.21)
for(const q of [-1,1]){
 o("leg",spot,-.14+q*.17,-.5,0,.136,.29,.15)
}
face("FFE688",.48)
for(let j=1;j<=12;j++){
 group="petal"+j
 o("petal",j%2==0? "00AB92":"FFFBD4",0,0,0,.127,.265,.14)
}
