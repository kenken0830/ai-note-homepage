'use strict';
// 小さなゲームの足しの部品: 部品のかたまりを動かす・動きを減らす・結果の絵・終わりの札
const PI=Math.PI,rad=PI/180,sin=Math.sin,cos=Math.cos,rnd=n=>Math.floor(Math.random()*n);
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
function motLabel(){mot.textContent=calm?L('動き: 少','Motion: low'):L('動き: 多','Motion: full');mot.setAttribute('aria-pressed',calm)}
mot.onclick=()=>{calm=!calm;store.set('calm',calm);motLabel()};motLabel();
// 終わりの札。o: {key,name,h,score,big,sub,stars:[1つ,2つ,3つ],share,pic:[部品,縦の幅,地の色,上げ幅]}
let pic=null,shut=0;
const starText=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function fin(o){
 const old=store.get(o.key)||0,top=o.score>old;if(top)store.set(o.key,o.score);
 const n=o.stars.filter(v=>o.score>=v).length,next=o.stars[n];
 pic={...o,n};shut=performance.now()+600;
 card({h:o.h,big:`${starText(n)} ${o.big}`,sub:o.sub+' '+(top&&old?L('新しい記録です。','That is your new best.'):top||!old?'':L(`これまでの記録は${old}。`,`Your best is ${old}.`))+' '+(next?L(`★${n+1}つまで、あと${next-o.score}。`,`${next-o.score} more for ${pl(n+1,'star')}.`):''),go:L('もう一度','Play again'),share:o.share});
 $('#pic').hidden=false;$('#go').focus({preventScroll:true});tone(520,0,.14,.09);tone(660,.12,.14,.09);tone(top?1040:780,.24,.3,.09);
}
// 終わってすぐの連打で、札のボタンを押してしまわないように
function onGo(f){$('#go').onclick=()=>{if(performance.now()<shut)return;$('#pic').hidden=true;card(null);tone(440,0,.1,.08,660);f()}}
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
