'use strict';
// 小さなゲームの足しの部品: 部品のかたまりを動かす・動きを減らす・結果の絵・終わりの札
// 今日の問題では、同じ日ならだれでも同じならびが出る
let rng=Math.random,today=false;
// 記録を残せない設定の端末でも、開いている間はおぼえておく
{const m={},g=store.get,w=store.set;store.get=k=>{const v=g(k);return v===null&&k in m?m[k]:v};store.set=(k,v)=>{m[k]=v;w(k,v)}}
const PI=Math.PI,rad=PI/180,sin=Math.sin,cos=Math.cos,rnd=n=>Math.floor(rng()*n);
const dayKey=()=>{const d=new Date;return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
function seeded(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pl=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
// かたまりごとに部品をためる。角度は度
function kit(){const list=[];let g='';return{list,to(n){g=n},o(c,x,y,z,w,h,d=.1,a=0){list.push([g,c,x,y,z,w,h,d,a*rad,false])},b(c,x,y,z,w,h,d=.1,a=0){list.push([g,c,x,y,z,w,h,d,a*rad,true])}}}
// 置き方: {名前:[x,y,z,角度,横の倍,縦の倍]}
function put(list,pose,tint){
 const out=[];
 for(const[n,c,x,y,z,w,h,d,r,b]of list){const p=pose[n];if(!p)continue;const q=(p[3]||0)*rad,S=sin(q),C=cos(q),k=p[4]||1,m=p[5]||k,u=x*k,v=y*m;out.push([tint&&tint[c]||c,p[0]+u*C-v*S,p[1]+u*S+v*C,p[2]+z*k,w*k,h*m,d*k,r+q,b])}
 return out;
}
// 指の形。押している時は少し下がる
function finger(x,y,z,down,k=1){const h=y-(down?.05:.4)*k,o=(c,a,b,e,w,l,r)=>[c,x+a*k,h+b*k,z+e,w*k,l*k,.1,r,false];return[o('302037',.02,-.42,0,.46,1,.12),o('302037',.2,-.95,.01,.98,.84,.12),o('FFFFFF',.02,-.42,.1,.33,.87,.12),o('FFFFFF',.2,-.95,.11,.85,.71,.12)]}
// 動きを減らす: 端末の設定から始め、押せば変えられる
let calm=store.get('calm')??matchMedia('(prefers-reduced-motion: reduce)').matches;
const mot=$('#mot');
function motLabel(){mot.textContent=calm?L('動き: 少','Motion: low'):L('動き: 多','Motion: full');mot.setAttribute('aria-pressed',calm);document.body.classList.toggle('calm',!!calm)}
mot.onclick=()=>{calm=!calm;store.set('calm',calm);motLabel()};motLabel();
// 終わりの札。o: {key,name,h,score,big,sub,stars:[1つ,2つ,3つ],share,pic:[部品,縦の幅,地の色,上げ幅]}
let pic=null,shut=0;
const starText=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function fin(o){
 const old=store.get(o.key)||0,top=o.score>old;if(top)store.set(o.key,o.score);
 store.set('seen.'+o.key,1);
 if(today){const k='day.'+o.key,d=store.get(k);const r=!d||d[0]!==dayKey()||o.score>d[1]?[dayKey(),o.score,o.big]:d;store.set(k,r);const x=new Date;o.share=L(`${x.getMonth()+1}月${x.getDate()}日の「${o.name}」今日の問題で、${r[2]}。みんな同じ問題です。次はあなたの番。`,`${o.name}, today's round (${x.getMonth()+1}/${x.getDate()}): ${r[2]}. Same round for everyone. Your turn.`)}
 dayPick=today;
 const n=o.stars.filter(v=>o.score>=v).length,next=o.stars[n];
 pic={...o,n};shut=performance.now()+600;
 card({h:o.h,big:`${starText(n)} ${o.big}`,sub:o.sub+' '+(top&&old?L('新しい記録です。','That is your new best.'):top||!old?'':L(`これまでの記録は${old}。`,`Your best is ${old}.`))+' '+(next?L(`★${n+1}つまで、あと${next-o.score}。`,`${next-o.score} more for ${pl(n+1,'star')}.`):''),go:L('もう一度','Play again'),share:o.share});
 $('#pic').hidden=false;showStart(o.key,true);$('#go').focus({preventScroll:true});tone(520,0,.14,.09);tone(660,.12,.14,.09);tone(top?1040:780,.24,.3,.09);
}
// 終わってすぐの連打で、札のボタンを押してしまわないように
let startGame;
// 送ったリンクからは、今日の問題がすぐ始められる
let dayPick=location.hash==='#today';
$('#send').onclick=()=>{const k=$('link[rel=canonical]'),h=k.href;if(today)k.href=h+'#today';share(shareText);k.href=h};
// 押し続けたキーで、札を読む前に次を始めない
let keyHeld=false;
addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!$('.card').hidden&&(e.repeat||keyHeld)){keyHeld=true;e.preventDefault();e.stopPropagation()}},true);
addEventListener('keyup',e=>{if(keyHeld&&(e.key==='Enter'||e.key===' ')){keyHeld=false;e.preventDefault()}},true);
const goBtn=(day)=>{if(performance.now()<shut)return;today=day;rng=day?seeded(dayKey()):Math.random;$('#pic').hidden=true;card(null);showStart();tone(440,0,.1,.08,660);startGame();if(!document.body.classList.contains('ptr'))requestAnimationFrame(()=>requestAnimationFrame(()=>{const k=[...document.querySelectorAll('#play button:not(.card button)')].find(e=>e.offsetParent);if(k)k.focus({preventScroll:true})}))};
function onGo(f){startGame=f;$('#go').onclick=()=>goBtn(dayPick)}
// 始めの札と終わりの札に足す物: 今日の問題・記録・着がえ・次のゲーム
const more=document.createElement('div');more.className='more';$('.card .row').after(more);
let gameKey='',skins=[],worn=0;
const got=k=>{const b=store.get(k)||0;return(skins.need||[]).filter(v=>b>=v).length};
function wear(i){worn=i;store.set('wear.'+gameKey,i)}
function showStart(k,end){
 more.textContent='';$('.card').classList.toggle('end',!!end);if(!k)return;gameKey=k;
 const b=store.get(k),d=store.get('day.'+k),n=got(k),el=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x)e.textContent=x;return e};
 if(dayPick&&!$('#sub').textContent.startsWith(L('今日の問題','Today')))$('#sub').prepend(L('今日の問題。','Today\'s round. '));
 const day=el('button','day',dayPick?L('ほかの問題','Random round'):(d&&d[0]===dayKey())?L(`今日の問題 ${d[1]}`,`Today's round: ${d[1]}`):L('今日の問題','Today\'s round'));day.onclick=()=>goBtn(!dayPick);
 const line=el('div','line');line.append(day);
 if(!end&&b)line.append(el('span','best',L(`記録 ${b}`,`Best ${b}`)));
 if(end){const a=[...document.querySelectorAll('.txt li a')];if(a.length){const v=a[rndNext(a.length)],q=el('a','next',L('次: ','Next: ')+v.textContent);q.href=v.getAttribute('href');line.append(q)}}
 more.append(line);
 if(skins.length){const w=el('div','wear');w.append(el('span','',L('着がえ','Looks')));skins.forEach((v,i)=>{const e=el('button',i>n?'lock':'',i>n?'★'+i:i===worn?'✓':'');e.style.background=v.c;e.setAttribute('aria-label',i>n?L(`★${i}つで着がえられます`,`Unlocks at ${pl(i,'star')}`):L(`着がえ${i+1}`,`Look ${i+1}`));e.setAttribute('aria-pressed',i===worn);e.disabled=i>n;e.onclick=()=>{wear(i);w.querySelectorAll('button').forEach((x,j)=>{x.setAttribute('aria-pressed',j===i);if(j<=n)x.textContent=j===i?'✓':''})};w.append(e)});more.append(w)}
}
const rndNext=n=>Math.floor(Math.random()*n);
// 低い画面とせまい画面では、札のかくさない所に絵をおさめる。[上げ幅, 縦の幅]
let framed=false;
const FIT={snow:[-1,()=>12.6],cat:[.2,()=>Math.max(12.4,8.3*H/W)],sock:[.2,()=>Math.max(9.6,12.3*H/W)],trunk:[0,()=>12],chair:[-.2,()=>Math.max(10.6,6.1*H/W)]};
function frame(){
 const k=$('.card'),was=framed;framed=false;if(k.hidden&&!was)return;
 const r=cv.getBoundingClientRect(),c=k.getBoundingClientRect();W=r.width;H=r.height;
 if(k.hidden||!FIT[gameKey])return;
 if(H<=480&&W>H){framed=true;W=c.left-r.left}else if(W<=480&&c.top-r.top>120){framed=true;H=c.top-r.top}
}
{const b=paint;paint=function(l,sp,bg,up,ctx=cx,...a){if(!framed||ctx!==cx)return b(l,sp,bg,up,ctx,...a);cx.fillStyle=bg;cx.fillRect(0,0,cv.width,cv.height);b(l,FIT[gameKey][1](),bg,FIT[gameKey][0])}}
{const b=loop;loop=step=>b(dt=>{frame();step(dt)})}
// 着がえ: 色を入れかえるだけ。need は ★1・2・3 の点
function looks(k,need,list){gameKey=k;skins=list;skins.need=need;worn=Math.min(store.get('wear.'+k)||0,got(k));
 const base=paint;paint=function(l,...a){const m=skins[worn]&&skins[worn].m;base(m?l.map(p=>m[p[0]]?[m[p[0]],...p.slice(1)]:p):l,...a)}}
// 絵のどこを押しても始まる（始めの札の時だけ。終わりの札では、まちがって始めない）
let waiting=true;cv.addEventListener('click',()=>{if(waiting&&!$('.card').hidden&&$('#big').hidden)goBtn(dayPick)});
// 下の「ほかの小さなゲーム」に絵を付ける
document.querySelectorAll('.txt li a').forEach(a=>{const i=new Image;i.loading='lazy';i.alt='';i.width=120;i.height=63;const n=a.getAttribute('href').split('/').pop();i.src=`/${n}/og${JA&&/snow|sudsy|sock|trunk|carry/.test(n)?'_ja':''}.jpg`;i.onerror=()=>{i.onerror=null;i.src=`/${n}/og.jpg`};a.prepend(i)});
// はじめて遊ぶ人だけ、時計を止めて指で教える
// 指やマウスで遊ぶ時は、白い選び枠を出さない（キーボードの時だけ）
addEventListener('keydown',()=>document.body.classList.remove('ptr'),true);addEventListener('pointerdown',()=>document.body.classList.add('ptr'),true);
const novice=k=>!store.get(k)&&!store.get('seen.'+k);
function drawPic(){
 const c=document.createElement('canvas'),w=c.width=1080,h=c.height=1080,x=c.getContext('2d'),css=getComputedStyle(document.documentElement),dark=css.getPropertyValue('--dark').trim(),f='system-ui,-apple-system,"Hiragino Sans","Yu Gothic UI",sans-serif';
 const[list,span,bg,up]=pic.pic,v=document.createElement('canvas');v.width=1080;v.height=780;paint(list,span,bg,up,v.getContext('2d'),1080,780);
 x.fillStyle=dark;x.fillRect(0,0,w,h);x.drawImage(v,0,0);x.textAlign='center';
 const line=(t,y,px,col)=>{x.fillStyle=col;do x.font=`800 ${px}px ${f}`;while(x.measureText(t).width>980&&--px>20);x.fillText(t,540,y)};
 line(pic.name,868,58,'#fff9da');line(`${starText(pic.n)}  ${pic.big}`,965,76,'#ffd64e');line($('link[rel=canonical]').href.replace('https://www.',''),1036,32,'#fff9da');
 return c;
}
$('#pic').onclick=()=>drawPic().toBlob(async b=>{
 const name=$('link[rel=canonical]').href.split('/').pop()+'.png',file=new File([b],name,{type:'image/png'}),say=$('#say');
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);say.textContent=L('絵を保存しました。','Picture saved.');
});
