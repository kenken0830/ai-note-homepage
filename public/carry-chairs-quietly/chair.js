'use strict';
const ink='33213F',cream='FFF2CC',skin='FFAD70',hair='933F43',rose='FF7967',teal='269C9A',gold='FFBE30',TIME=45,K=kit(),{o,b,to}=K;
to('room');
for(const q of[-1,1]){
 for(let i=0;i<5;i++){
  const x=q*(1.55+3.35*i);o('765C99',x,2,-10,3.2,6,.4);o('473F84',x,2,-9,2.9,5.68,.4);
  for(let j=1;j<9;j++)o('FFE09A',x+sin(j*14)*1.05,1.4+(j*13%9)*.35,-8,.07,.1);
  for(let j=-2;j<3;j++){b('342E67',x+j*.53,.52,-7,.52,1.6+sin(j*5));b('FFAF64',x+j*.53,.65,-6,.14,.22)}
  b('85649E',x,2,-5,.09,5.7);b('85649E',x,2.7,-5,2.94,.11);
 }
 const x=q*3.85;o('AC564A',x,-1,-3,.51,7,.52);o(gold,x,2.5,-3,.81,.83,.8);o(cream,x-.12,2.64,-2.66,.18,.19);
}
b('A74655',0,-5.9,-2,40,8);o(cream,-1.62,-1.89,-.8,4.4,1.6,1.6,-8);o('F88174',0,-3.16,0,32,2.3,1.2);
for(let i=-14;i<15;i++)o('FFAE83',i*.85,-2.8,1,.61,.23,.2,25);
to('giant');o(teal,.75,-1,0,4.35,2.91,2);for(let i=0;i<5;i++)o('63D3BD',.06+i*.46,-1,.71,.2,2.76-i*.075,.69,-10);
o('FFC44B',2.36,-.91,.24,.97,2.94,1,9);o('F48643',2.28,-1.98,.57,.95,.93,.65);o(skin,-1.12,-.85,.35,2.94,3.02,2.6);o(rose,.16,-.98,1,.7,.85,.51);o(hair,-2.12,-.94,.84,1.22,2.58,1.27);
for(let i=0;i<6;i++)o(hair,-2.31+i*.33,-1.48-.39*sin(i*.56),1.42,.89,1,.7);
o(hair,-1.38,-1.94,1.4,1.83,1.04,.69);o(ink,-1.24,-1.46,1.84,.7,.77,.24);o(rose,-1.24,-1.68,1.98,.44,.22);
for(const q of[-1,1]){o(rose,-1.2+q*.8,-.87,1.53,.46,.29,.18);o(hair,-1.2+q*.55,.03,1.48,.52,.14,.19,-q*9);o('B84D36',-1.24+q*.42,-1.06,1.99,1.08,.5,.34,q*16)}
o('FF7954',-1.24,-.7,2.1,.79,.7,.65);o('FFCC99',-1.37,-.56,2.4,.22,.1,.06,20);o('157E85',1.29,-1.75,1.17,2.37,.93,.92,-9);o(skin,.56,-1.75,1.66,1.14,.92,.75);for(let i=0;i<3;i++)o('FFBC81',.25+i*.25,-1.94,1.91,.32,.61,.32,9);
for(const q of[-1,1]){const x=-1.2+q*.55;to('sleep');o(ink,x,-.39,1.76,.47,.105,.12,q*7);to('awake');o(cream,x,-.36,1.72,.54,.6,.22);o(ink,x,-.25,1.87,.23,.32,.15)}
to('bubble');o('BUB',0,0,0,.77,.77,.28);o(cream,-.1,.17,.14,.23,.11,.09,35);
for(let j=1;j<4;j++){to('z'+j);const x=-1.58+.28*j,y=.55+.52*j;for(const q of[-1,1])o(cream,x,y+q*.14,1,.38,.085);o(cream,x,y,1,.45,.086,.12,43)}
const fur='B1A4ED';
to('porter');o('ED5260',0,.59,0,.93,1.05,.81);o(fur,0,1.4,0,1.38,1.19,1);o(cream,0,1.23,.41,.88,.59,.32);o(ink,0,1.4,.63,.26,.17,.16);
for(const q of[-1,1]){o(fur,q*.54,1.81,0,.68,.69,.46);o('FF9EAB',q*.54,1.84,.21,.43,.43,.13);o(ink,q*.27,1.51,.46,.14,.24,.11);o(cream,q*.27-.02,1.57,.515,.06,.065,.04);o(ink,q*.33,.1,.12,.54,.31,.47,-q*10);o(fur,q*.52,.99,-.05,.31,1.39,.37,-q*22);o(cream,q*.786,1.69,.08,.39,.41,.4)}
o(gold,0,.53,.42,.2,.2);
to('chair');const CH=[];const c0=K.list.length;
o('E56B25',0,2.71,-.3,1.83,1.71,.54);o('FFBE31',0,2.74,-.05,1.65,1.42,.46);for(let i=-1;i<2;i++)o('CC5D23',i*.4,2.86,.2,.14,.16);
for(const q of[-1,1]){o('803D3B',q*.78,1.97,0,.23,.58,.24,q*12);o('FF9B25',q*.84,2.37,.19,.46,.9,.55);o(cream,q*.84,2.57,.46,.26,.23)}
o('E46521',0,2.16,.26,1.88,.52,.68);o('FFCA42',0,2.26,.43,1.57,.42,.56);
CH.push(...K.list.slice(c0).map(p=>['c',p[1],p[2],p[3]-1.7,...p.slice(4)]));
// ルール: いびきの間だけ進む。長く押すほど速い。いびきが終わる前に離すと、そこまでが決まる
const speed=h=>9+14*Math.min(3,h),warn=n=>Math.max(.3,.85-.055*n),WAKE=1.5;
let mode='ready',s,clock=0,down=false,bag=[];
function snoreLen(n){if(n<2)return n?2.4:3;if(!bag.length)bag=[2.8,2.2,3.1,1.9,2.6,1.6].map(v=>[rng(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);return bag.pop()}
function fresh(){bag=[];s={t:0,end:TIME,guide:novice('chair')&&mode==='play',n:0,at:.5,len:snoreLen(0),kept:0,d:0,total:0,chairs:0,wakes:0,held:0,moving:false,oops:-9,win:-9,gap:.9}}
// いびきの残り。負なら、息を吸っている間
const left=()=>s.at+s.len-s.t,snoring=()=>s.t>=s.at&&left()>0&&s.t-s.oops>=WAKE;
function keep(){if(s.moving){s.moving=false;s.total+=s.d-s.kept;s.kept=s.d;if(s.held>.15)tone(660,0,.08,.07,880)}s.held=0}
function press(v){if(mode!=='play'){down=false;return}if(v===down)return;down=v;if(!v)keep()}
function next(){s.n++;s.at=s.t+s.gap;s.len=snoreLen(s.n)}
function advance1(dt){
 s.t+=dt;if(s.guide){s.end+=dt;if(s.t>s.at)s.len+=dt;if(down&&snoring())s.guide=false}
 if(s.t-s.oops<WAKE)return;
 if(snoring()){
  if(down){s.moving=true;s.held+=dt;s.d+=speed(s.held)*dt;s.step=(s.step||0)+dt;if(s.step>.22){s.step=0;tone(300+rndNext(60),0,.04,.025)}
   if(s.d>=100){s.total+=100-s.kept;s.d-=100;s.kept=0;s.chairs++;s.win=s.t;[523,659,784].forEach((f,i)=>tone(f,i*.07,.14,.08))}}
 }else if(left()<=0){
  if(s.moving){s.moving=false;s.oops=s.t;s.fell=s.d;s.d=s.kept;s.held=0;s.wakes++;down=false;tone(210,0,.4,.16,70,'square')}
  next();if(s.t-s.oops<.01)s.at=s.t+WAKE+.5;
 }
}
const span=()=>Math.max(11.4,6.1*H/W);
function scene(){
 const t=clock,play=mode==='play',mv=calm?0:1,j=s.t-s.oops,wake=play&&j<WAKE,jump=wake?sin(PI*Math.min(1,j/.95)):0,sn=snoring(),d=(wake&&j<.5?s.fell+(s.d-s.fell)*j*2:s.d)*.01,x=2.05-3.6*d,breath=sn?.07*sin(4*t)*mv:0,st=s.moving&&!calm?sin(t*(15+s.held*4)):0;
 const head=-.85+1.51*Math.sqrt(Math.max(0,1-((x+1.12)/1.47)**2)),chest=-1+1.455*Math.sqrt(Math.max(0,1-((x-.75)/2.175)**2)),y=Math.max(head,chest,-1.15)+breath+Math.abs(st)*.05;
 const g=[0,breath,0,0],r=left(),big=sn?.65+.95*clamp((s.t-s.at)/2.6,0,1):0,p={room:[0,0,0,0],giant:g};
 if(wake)p.awake=g;else p.sleep=g;
 if(sn){p.bubble=[-1.78,-1.02+.1*mv*sin(t*6),2.5,0,big];for(let i=1;i<4;i++)p['z'+i]=[x<.45?2.5:0,.13*mv*sin(t*5-i),0,0]}
 p.porter=[x,y+jump*.4,1.1,st*3-jump*8];
 const hot=sn&&r<warn(s.n),l=put(K.list,p,{BUB:hot?'FF8AA0':'A1F4ED'});
 l.push(...put(CH,{c:[x+jump*.5,y+1.7+jump*1.3,1.1,st*3+jump*170]}));
 // 運び終えた椅子は、枕の側に積み上がる
 const n=Math.min(9,s.chairs);for(let i=0;i<n;i++){const f=i===n-1?clamp((s.t-s.win)/.35,0,1):1;l.push(...put(CH,{c:[Math.max(-5.2,-W/H*span()/2+.62)+(i/3|0)*.86,2.3+(i%3)*.72+(1-f)*1.5,-1,0,.4]}))}
 return l;
}
const hb=$('#carry'),fill=$('#meter i'),track=$('#meter');
function start(){mode='play';down=false;bag=[];fresh();hb.focus({preventScroll:true})}
function finish(){
 keep();mode='over';down=false;const m=Math.floor(s.total/10);s.d=s.kept;s.oops=-9;
 fin({key:'chair',name:L('そっと椅子運び','Carry Chairs Quietly'),h:L('朝になりました','Morning!'),score:m,big:L(`${m}メートル`,pl(m,'meter')),sub:L(`椅子を${s.chairs}つ運んで、${s.wakes?`巨人を${s.wakes}回起こしました。`:'一度も起こしませんでした。'}`,`${s.chairs} chair${s.chairs===1?'':'s'} delivered, ${s.wakes?`giant woken ${pl(s.wakes,'time')}`:'and he never woke'}.`),stars:[18,32,44],share:L(`眠る巨人の上で、椅子を${m}メートル運んだ。${s.wakes?`起こしたのは${s.wakes}回。`:'一度も起こさなかった。'}`,`I carried chairs ${m} meters over a sleeping giant and ${s.wakes?`woke him ${pl(s.wakes,'time')}`:'never woke him'}. Your turn.`),pic:[scene(),9.4,'#302952',.5]});
}
function step(dt){
 clock+=dt;
 if(mode==='play'){advance1(dt);if(s.t>=s.end){s.t=s.end;finish()}}
 else if(mode==='ready'){const u=clock%4.4;s.at=0;s.len=2.8;s.t=u;s.moving=u>.4&&u<2.2;s.held=0;s.d=s.moving?(u-.4)*30:u<.4?0:54}
 draw();
}
function draw(){
 const play=mode==='play',l=scene();
 if(mode==='ready')l.push(...finger(1.3,-2.6,6,s.moving,1.2));
 paint(l,span(),'#302952',play?-.4:W<H?-1.9:-2.1);
 $('.hud').hidden=$('.pads').hidden=!play;if(!play)return;
 const wake=s.t-s.oops<WAKE,sn=snoring(),r=left(),hot=sn&&r<warn(s.n),lo=s.end-s.t-1e-6;
 hud(L(`${Math.ceil(lo)}秒`,`${Math.ceil(lo)}s`),wake?L('起きた！','He woke up!'):s.t-s.win<1?L('届いた！','Delivered!'):L(`椅子 ${s.chairs}`,pl(s.chairs,'chair')),Math.floor((s.total+(s.moving?s.d-s.kept:0))/10)+'m');
 track.style.visibility=s.n<3&&sn?'visible':'hidden';fill.style.width=clamp(r/3,0,1)*100+'%';fill.style.background=hot?'#ff8aa0':'#58f2be';
 hb.className=s.guide&&sn?'point':wake||!sn?'off':hot?'hot':down?'on':'';hb.textContent=wake?L('しーっ','Shh...'):!sn?L('待つ','Wait'):hot?L('離す！','Let go!'):down?L('そのまま','Keep going'):L('押し続ける','Hold');
}
for(const e of[hb,cv]){e.onpointerdown=v=>{if(mode!=='play')return;v.preventDefault();try{e.setPointerCapture(v.pointerId)}catch{}press(true)};e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>press(false)}
hb.oncontextmenu=cv.oncontextmenu=e=>{if(mode==='play')e.preventDefault()};
onkeydown=e=>{if(mode==='play'&&(e.code==='Space'||e.key==='Enter')){e.preventDefault();if(!e.repeat)press(true)}};
onkeyup=e=>{if(e.code==='Space'||e.key==='Enter'){if(mode==='play')e.preventDefault();press(false)}};
onblur=()=>press(false);document.addEventListener('visibilitychange',()=>press(false));
fresh();onGo(start);looks('chair',[18,32,44],[{c:'#FFBE30'},{c:'#F2578E',m:{FFBE31:'FF86B0',E56B25:'B52C62',CC5D23:'8E1E4B',FF9B25:'EE6A9C',E46521:'C23A71',FFCA42:'FFA9C8'}},{c:'#4C8DF5',m:{FFBE31:'7DB2FF',E56B25:'2C5FC0',CC5D23:'1F4798',FF9B25:'5C97F0',E46521:'3468CB',FFCA42:'A5CBFF'}},{c:'#4FBF73',m:{FFBE31:'7FD99B',E56B25:'2A8A4B',CC5D23:'1C6B37',FF9B25:'52BC76',E46521:'2F9653',FFCA42:'A8EBB9'}}]);
card({h:L('そっと椅子運び','Carry Chairs Quietly'),sub:L('いびきの間だけ押す。桃色になったら離す！','Hold while he snores. Let go on pink!'),go:L('遊ぶ','Play')});
window.state=()=>({mode,...s,down,snoring:snoring(),left:left(),hot:snoring()&&left()<warn(s.n),best:store.get('chair')});
loop(step);showStart('chair');
