'use strict';
const ink='201436',cream='FFF1D1',fur='FF6931',gold='FFCF27',PI=Math.PI,parts=[];
function dot(g,c,x,y,z,w,h,d,r=0){parts.push([g,c,x,y,z,w,h,d,r*PI/180])}
function spark(g,x,y,z,k,c){dot(g,c,x,y,z,k*.25,k,.09);dot(g,c,x,y,z,k*.8,k*.22,.09)}
for(let i=0;i<3;i++)dot('stage',['49288A','6534A1','7944B6'][i],0,.4,-6+i*.2,12-i*2,11-i*1.7,.12);
for(const s of[-1,1]){
 for(let j=1;j<10;j++)dot('stage',j%2?'D94368':'A73370',s*(4.5+j*.86),4,-4,2.2,16,.3,-s*12);
 for(let j=1;j<8;j++)spark('stage',s*(2.8+j%3*.57),j*.86-2,-3,.22+.08*(j%3),j%2?'F8B7DC':gold);
}
dot('stage','401747',0,-4.8,-2,44,6.2,.35);dot('stage','F5A44A',0,-2.57,-1.7,17,2,.25);dot('stage','B93864',0,-2.48,-1.5,17,1.95,.25);
for(let i=-12;i<13;i++)dot('stage',gold,i*.59,-3.56-(i*.59)**2*.008,-1,.19,.19,.1);
dot('stage',ink,0,-.94,-.7,3.2,3.6,1.8);dot('stage',cream,0,-.55,.12,1.4,2.5,.45);
for(const s of[-1,1]){
 dot('stage',ink,s*1.54,-.85,-.46,1,2.25,1,s*43);dot('stage',cream,s*2.13,-1.42,.05,.96,.79,.85);dot('stage','EC2961',s*.4,-.65,.59,.97,.67,.38,s*18);
 dot('face',ink,s*1.53,2.39,-.16,1.52,3.13,1.1,-s*29);dot('face',fur,s*1.51,2.31,.04,1.4,2.94,1,-s*29);dot('face','8D2A4F',s*1.55,2.46,.37,.89,2.02,.64,-s*29);
}
dot('stage',gold,0,-.65,.86,.49,.49,.28);dot('face',fur,0,1.31,.26,4.68,3.45,1.65);
for(const s of[-1,1]){
 dot('face',fur,s*1.58,.85,.32,2.22,1.36,1,s*15);dot('face',cream,s*1.04,.48,.78,3.04,1.43,.85,s*14);dot('face','FF8676',s*1.69,.83,1.16,.59,.28,.13,s*10);
 dot('face',ink,s*.86,1.53,1,1.32,1.42,.38);dot('face','FFFAE9',s*.86,1.53,1.11,1.22,1.3,.38);dot('eyes',ink,s*.86,1.51,1.36,.73,.94,.22);dot('eyes','FFFFFF',s*.86-.12,1.72,1.48,.23,.23,.08);
 dot('brows',ink,s*.91,2.43,1,.85,.16,.18,s*16);dot('grin',ink,s*.205,.385,1.31,.51,.32,.14);dot('grin',cream,s*.205,.46,1.38,.49,.31,.1);
}
dot('face',ink,0,.75,1.47,.69,.44,.3);dot('face','846080',-.12,.84,1.61,.2,.08,.06);dot('gasp',ink,0,.22,1.34,.61,.7,.22);dot('gasp','FF547B',0,.07,1.45,.4,.24,.09);
for(const s of[-1,1]){
 const g='hat'+s;dot(g,ink,0,.06,0,2.12,1.59,.75);
 for(let i=-4;i<5;i++)dot(g,'19265D',0,i*.109+.12,.17,2.04+i*.03,.48,.55);
 dot(g,'5367BE',0,.67,.32,2.24,.41,.32);dot(g,ink,0,.69,.41,1.94,.26,.19);dot(g,'24DDCF',0,-.25,.47,2.08,.52,.2);dot(g,ink,0,-.52,.56,2.98,.49,.41);dot(g,'5263A3',0,-.46,.72,2.83,.24,.16);dot(g,gold,0,-.21,.66,.52,.52,.13);spark(g,0,-.21,.76,.42,cream);
}
for(const[g,k]of[['bird',1],['giant',2.3]]){
 const b=(c,x,y,z,w,h,r)=>dot(g,c,x*k,y*k,z*k,w*k,h*k,.16*k,r);
 for(const s of[-1,1]){b('FF812C',s*.26,-.45,0,.36,.17);b('FFA521',s*.51,0,.05,.43,.27,s*38);b(gold,s*.09,.49,.09,.16,.36,-s*30)}
 b(gold,0,0,.2,1.13,1.04);b('FFE953',0,.07,.28,1.04,.87);
 for(const s of[-1,1]){b(ink,s*.22,.09,.39,.128,.19);b('FF9674',s*.34,-.05,.38,.18,.09)}
 b('FF712B',0,-.06,.43,.32,.175);
}
for(let i=1;i<17;i++)spark('burst',Math.cos(i*2.4)*(1.55+i%4*.42),Math.sin(i*2.4)*1.48,0,.25+i%3*.14,i%2?gold:cream);
// v: 1回分。moves は -1 = 入れかわる、1 = まん中で引き返す
function pose(v){
 const t=v.t,mixEnd=.85+v.mix,pickEnd=mixEnd+1.6,u=clamp((t-.85)/v.mix,0,1)*v.moves.length;
 let x=1,y=0;
 v.moves.forEach((m,i)=>{const f=clamp(u-i,0,1);if(f===1)x*=m;else if(f>0){x*=m<0?Math.cos(f*PI):1-.46*Math.sin(f*PI)**2;y=Math.sin(f*PI)}});
 const open=t>=pickEnd,pop=open?clamp((t-pickEnd)*4,0,1):0,lift=clamp((.85-t)*5,0,1),bob=.05*Math.sin(t*6),gaze=t<.85?v.start:v.gaze;
 const a={stage:[0,0,0,0],face:[0,bob,0,0],eyes:[.215*gaze,bob-.045,0,0],brows:[0,bob+pop*.15,0,0]};
 a[open&&v.pick===v.answer?'gasp':'grin']=a.face;
 for(const s of[-1,1]){const fly=s===v.start?pop:0;a['hat'+s]=[s*x*1.59+fly*v.answer*.84,-2.02+lift*1.33+.83*y*s+fly*3.19,3+s*y*.7,(-s*y*12+fly*330*s)*PI/180]}
 if(lift>.5)a.bird=[v.start*1.59,-2.12,2,0];
 if(open){const bx=v.answer*1.46;if(pop<.48)a.bird=[bx,-2.12,2,0];else{a.giant=[bx,-1.61+.22*Math.sin(pop*PI),4.1,8*Math.sin(t*12)*PI/180];a.burst=[bx,-1.5,3.9,t*32*PI/180]}}
 return a;
}
function shapes(a){
 const o=[];
 for(const[g,c,x,y,z,w,h,d,r]of parts){const p=a[g];if(!p)continue;const s=Math.sin(p[3]),k=Math.cos(p[3]);o.push([c,p[0]+x*k-y*s,p[1]+x*s+y*k,p[2]+z,w,h,d,r+p[3]])}
 return o;
}
// ルール: 6回目までは元のゲームと同じ。その後は入れかえが増えて速くなる。3回外すと終わり
function deal(n,rand=Math.random){
 const count=Math.min(12,Math.ceil(n/2)),each=n<=6?1.5/count:Math.max(.21,.5-.025*(n-6)),moves=[],start=rand()<.5?-1:1;
 let answer=start;
 for(let i=0;i<count;i++){const m=n===1||rand()<.6?-1:1;moves.push(m);answer*=m}
 return{n,t:0,start,gaze:rand()<.5?-1:1,moves,mix:each*count,answer,pick:0,done:false};
}
let mode='ready',v=deal(1),score=0,miss=0,best=store.get('fox')||0;
const btn={'-1':$('#l'),'1':$('#r')},meter=$('#meter i');
const span=()=>Math.max(10.9,7.48*H/W);
const phase=()=>v.t<.85?'show':v.t<.85+v.mix?'mix':v.t<2.45+v.mix?'pick':'open';
function pick(s){if(mode!=='play'||phase()!=='pick'||v.pick===s)return;v.pick=s;tone(520,0,.08,.08);draw()}
function start(){mode='play';score=miss=0;v=deal(1);card(null);tone(440,0,.1,.08,660)}
function finish(){
 mode='over';const top=score>best;if(top){best=score;store.set('fox',best)}
 card({h:score?L('キツネの勝ち！','The fox wins!'):L('みごとに、だまされた','Completely fooled'),big:L(`ひよこ ${score}わ`,`${score} chick${score===1?'':'s'} found`),sub:top?L('新しい記録です','That is your new best.'):L(`これまでの記録 ${best}わ`,`Your best is ${best}.`),go:L('もう一度','Play again'),share:L(`キツネの手品で、ひよこを${score}わ見つけた。何わ見つけられる？`,`I found ${score} chick${score===1?'':'s'} before the fox fooled me three times. Can you beat that?`)});
 $('#go').focus({preventScroll:true});
}
function step(dt){
 if(mode==='play'){
  const p=phase();v.t+=dt;const q=phase();
  if(p==='show'&&q==='mix')tone(300,0,.18,.06,420);
  if(q==='open'&&!v.done){v.done=true;if(v.pick===v.answer){score++;tone(660,0,.12,.1);tone(990,.09,.2,.1)}else{miss++;tone(240,0,.28,.1,140,'triangle')}}
  if(v.t>=3.5+v.mix){if(miss>=3)finish();else v=deal(v.n+1)}
 }else if(mode==='ready')v.t=.35+.2*Math.sin(performance.now()/900);
 draw();
}
function draw(){
 const sp=span(),q=phase(),playing=mode==='play';
 paint(shapes(pose(v)),sp,'#25194C',W<H?-.35:playing?0:-1.4);
 $('.hud').hidden=$('.pads').hidden=mode!=='play';
 hud(L(`${v.n}回目`,`Round ${v.n}`),'●'.repeat(3-miss)+'○'.repeat(miss),L(`${score}わ`,score));
 const left=clamp((2.45+v.mix-v.t)/1.6,0,1);meter.parentNode.style.visibility=q==='pick'?'':'hidden';meter.style.width=left*100+'%';meter.style.background=left<.25?'#ff766d':'#46efe0';
 for(const s of[-1,1]){const b=btn[s],hint=v.n===1&&q==='pick'&&!v.pick&&s===v.answer;b.className=q==='open'?(v.pick===s?(s===v.answer?'yes':'no'):s===v.answer?'was':''):q==='pick'?(v.pick===s||hint?'on':'can'):'';b.disabled=q!=='pick';b.setAttribute('aria-pressed',v.pick===s);b.dataset.bird=hint||(q==='open'&&s===v.answer)?1:0}
}
btn[-1].onclick=()=>pick(-1);btn[1].onclick=()=>pick(1);
cv.onpointerdown=e=>pick(e.clientX-cv.getBoundingClientRect().left<W/2?-1:1);
onkeydown=e=>{if(e.repeat)return;if(e.key==='ArrowLeft'||e.key==='1'){e.preventDefault();pick(-1)}if(e.key==='ArrowRight'||e.key==='2'){e.preventDefault();pick(1)}};
$('#go').onclick=start;
card({h:L('キツネの手品','Fox Hat Bluff'),sub:L('ひよこの入った帽子を目で追って、当ててください。3回外すと終わりです。','Follow the hat with the chick in it. Three misses and the fox wins.'),go:L('遊ぶ','Play')});
window.state=()=>({mode,phase:phase(),n:v.n,answer:v.answer,pick:v.pick,score,miss,best,mix:v.mix,moves:v.moves.length});
loop(step);
