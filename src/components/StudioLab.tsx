"use client";
import {studioAction} from "./StudioEvent";
import {useId,useState} from "react";

export function LayoutLab({en=false}:{en?:boolean}){
 const [angle,turn]=useState(-31),[rows,rearrange]=useState(3);
 return <div className="planLab">
  <div className="planViewport" aria-hidden="true">
   <div className="shopFloor" style={{transform:"rotateX(56deg) rotateZ("+angle+"deg)"}}>
    {[[0,0,100,4,64],[0,4,4,96,64],[9,7,24,14,41],[36,7,24,14,41],[63,7,26,14,41],[7,68,16,26,22],...Array.from({length:rows},(_,i)=>[29+i*19,34,11,47,30])].map(([x,y,w,d,z],i)=>
      <div key={i} className={"shopBlock kind"+Math.min(i,6)} style={{left:x+"%",top:y+"%",width:w+"%",height:d+"%"}}>
       <i style={{height:z,transform:"rotateX(-90deg)"}}/>
       <b style={{width:z,transform:"rotateY(-90deg)"}}/>
       <b style={{width:z,transform:"rotateY(90deg)",right:0,left:"auto"}}/>
       <span style={{transform:"translateZ("+z+"px)"}}/>
      </div>)}
   </div>
  </div>
  <div className="planBar"><label>{en?"Rotate view":"視点を回す"}　{angle}°<input type="range" min="-75" max="75" value={angle} onChange={e=>turn(+e.target.value)}/></label>
  <button type="button" onClick={()=>{studioAction("layout_change","yorube",en);rearrange(rows===3?2:3)}}>{en?"Set "+(5-rows)+" aisles":"陳列棚を"+(5-rows)+"列にする"}</button></div>
  <p>{en?"Interactive layout sketch. The blocks are illustrative and the store scene is not included.":"配置を試すための簡略図です。ブロックは説明用で、この配置の完成シーンは付属しません。"}</p>
 </div>
}

type FilmExcerpt = { startSeconds: number; endSeconds: number };

export function Film({id,title,en=false,excerpt,headingLevel="h2"}:{
 id:string;title:string;en?:boolean;excerpt?:FilmExcerpt;headingLevel?:"h2"|"h3";
}){
 if(excerpt) return <ExcerptFilm id={id} title={title} en={en} excerpt={excerpt} headingLevel={headingLevel}/>;
 return <FullFilm id={id} title={title} en={en}/>;
}

function FullFilm({id,title,en}:{id:string;title:string;en:boolean}){
 const [play,set]=useState(false);
 return <div className="film">{play?<iframe allowFullScreen referrerPolicy="strict-origin-when-cross-origin" title={title} src={"https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1"} allow="autoplay; encrypted-media; picture-in-picture"/>:
 <button type="button" onClick={()=>{studioAction("player_requested",id,en);set(true)}}><span aria-hidden>▶</span> {en?"Load YouTube player":"YouTubeで再生する"}<small>{title}</small></button>}
 <a href={"https://www.youtube.com/watch?v="+id} target="_blank" rel="noreferrer">{en?"Watch on YouTube ↗":"別画面で見る ↗"}</a></div>
}

function ExcerptFilm({ id, title, en, excerpt, headingLevel: Heading }: {
  id: string; title: string; en: boolean; excerpt: FilmExcerpt; headingLevel: "h2" | "h3";
}) {
  const headingId = useId();
  const playerId = useId();
  const [mode, setMode] = useState<"excerpt" | "full" | null>(null);
  const seconds = excerpt.endSeconds - excerpt.startSeconds;
  const videoUrl = `https://www.youtube.com/watch?v=${id}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
  const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700";

  const startMinutes = Math.floor(excerpt.startSeconds / 60);
  const startRest = excerpt.startSeconds % 60;

  function toggleFullVideo() {
    if (mode !== "full") studioAction("player_requested", id, en);
    setMode(mode === "full" ? null : "full");
  }

  return (
    <section aria-labelledby={headingId} className="tm-listen border-y border-stone-900 bg-white px-4 py-4 sm:px-5 sm:py-5">
      <Heading id={headingId} className="text-lg font-bold leading-snug text-stone-950">
        {en ? "Listen to an English narration sample" : "英語ナレーションを試聴"}
      </Heading>
      {en ? (
        <p className="mt-1 text-sm leading-7 text-stone-700">
          About {seconds} seconds of narration, starting at {startMinutes}:{String(startRest).padStart(2, "0")} of “{title}”. The YouTube player loads only when you press play.
        </p>
      ) : (
        <p className="mt-1 text-sm leading-7 text-stone-700">
          <span lang="en">{title}</span> の{startMinutes}分{startRest}秒から約{seconds}秒間、英語の読み上げを聞けます。再生時にYouTubeを読み込みます。
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          aria-expanded={mode === "excerpt"}
          aria-controls={playerId}
          onClick={() => setMode(mode === "excerpt" ? null : "excerpt")}
          className={`inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-teal-700 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-teal-900 ${focusClass}`}
        >
          <span aria-hidden="true">{mode === "excerpt" ? "■" : "▶"}</span>
          {mode === "excerpt"
            ? (en ? "Close the sample" : "試聴を閉じる")
            : (en ? `Play about ${seconds} seconds` : `約${seconds}秒を再生`)}
        </button>
        <button
          type="button"
          aria-expanded={mode === "full"}
          aria-controls={playerId}
          onClick={toggleFullVideo}
          className={`min-h-12 text-sm font-bold text-teal-700 underline underline-offset-4 ${focusClass}`}
        >
          {mode === "full" ? (en ? "Close the full video" : "全編を閉じる") : (en ? "Play the full video" : "全編を再生")}
        </button>
        <a href={videoUrl} target="_blank" rel="noreferrer" className={`inline-flex min-h-12 items-center text-sm font-bold text-teal-700 underline underline-offset-4 ${focusClass}`}>
          {en ? "Watch on YouTube" : "別画面で見る"} <span aria-hidden="true" className="ml-1">↗</span>
        </a>
      </div>
      <div id={playerId} hidden={!mode}>
        {mode && (
          <iframe
            key={mode}
            title={mode === "excerpt" ? (en ? `${title} (about ${seconds}-second sample)` : `${title}（約${seconds}秒の試聴）`) : title}
            src={mode === "excerpt" ? `${embedUrl}&start=${excerpt.startSeconds}&end=${excerpt.endSeconds}` : embedUrl}
            className="mt-3 aspect-video w-full bg-stone-950"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </section>
  );
}

export type VoicePlan = { name: string; monthlyPrice: number; monthlyCharacters: number; commercialUse: string };

/**
 * 月の本数と録り直しの割合から、読み上げる字数を見積もる。
 * plans を渡すと、その字数が収まる最小のプランも示す（数値は呼び出し側のデータをそのまま使う）。
 */
export function VoiceLab({en=false,plans,checkedDate,averageCharacters=4916,headingLevel:Heading="h2"}:{
 en?:boolean;plans?:readonly VoicePlan[];checkedDate?:string;averageCharacters?:number;headingLevel?:"h2"|"h3";
}){
 const [n,count]=useState(plans?6:4),[retry,change]=useState(10);
 const [rate,setRate]=useState(1);
 const [carry,setCarry]=useState("0");
 const [planIndex,setPlanIndex]=useState(plans && plans.length>1?1:0);
 const selected=plans?.[planIndex];
 const paid=!!selected && selected.monthlyPrice>0;
 const valid=!paid || /^[0-9]{1,9}$/.test(carry);
 const characters=Math.ceil(averageCharacters*n*(100+retry)/100);
 const needed=Math.ceil(averageCharacters*n*(100+retry)*rate/100);
 const balance=(selected?.monthlyCharacters??0)+(paid?Number(carry):0)-needed;
 const control="block w-full min-w-0 min-h-12 border border-stone-500 bg-white px-2 text-base text-stone-950";
 const format=(value:number)=>value.toLocaleString("en-US");
 const fit=plans?.find(plan=>plan.monthlyCharacters>=needed);
 return <div className="tryLab">
 <Heading>{en?"How much will you record?":"月に何文字、読み上げますか？"}</Heading>
 <p>{en?"15 English scripts averaged 4,916 characters. Adjust for pickups.":"英語動画15本の台本は平均"+format(averageCharacters)+"字。言い直す分も含めて見積もれます。"}</p>
 <label>{en?"Videos per month":"月の本数"}　{n}<input type="range" min="0" max="60" value={n} onChange={e=>count(+e.target.value)}/></label>
 <label>{en?"Retakes":"修正で追加消費する割合"}　{retry}%<input type="range" min="0" max="100" step="1" value={retry} onChange={e=>change(+e.target.value)}/></label>
 {plans&&selected&&!en&&<>
 <p>無料の再生成は除きます。繰越は今月使える分だけ入力してください。プランを変えると繰越はゼロに戻ります。</p>
 <div className="grid gap-x-4 sm:grid-cols-3">
 <label>月間枠の例<select className={control} value={planIndex} onChange={e=>{setPlanIndex(+e.target.value);setCarry("0")}}>
 {plans.map((p,i)=><option key={p.name} value={i}>{p.name} · {format(p.monthlyCharacters)}</option>)}</select></label>
 <label>1字の消費量<select className={control} value={rate} onChange={e=>setRate(+e.target.value)}><option value={1}>1 · Eleven v4</option><option value={0.5}>0.5 · 仮定</option></select></label>
 <label>繰越クレジット<input className={control} inputMode="numeric" disabled={!paid} value={carry} aria-invalid={!valid} onChange={e=>setCarry(e.target.value)} /></label>
 </div>
 <output aria-live="polite" className="block break-words">{valid?<>{selected.name}で{balance<0?"不足 ":"残り "}{format(Math.abs(balance))} クレジット
 <span className="block text-base">月の消費 {format(needed)} クレジット{!paid&&" · Freeは商用利用不可"}</span></>:"繰越は半角数字で0〜999999999の整数を入力してください。"}</output>
 <p>以下は繰越なしで毎月必要な枠です。0.5は別モデルを仮定した試算です。実際の消費量や他の用途で使った分もご確認ください。</p>
 </>}
 <output aria-live="polite">{format(characters)} {en?"characters per month":"字／月"}
 {plans&&!en&&<span className="tryVerdict">{fit
  ?(fit.monthlyPrice===0
   ?"消費量は "+fit.name+"（月0ドル）の枠に収まります。"+(fit.commercialUse==="不可"?"ただし "+fit.name+" は商用利用できません。":"")
   :"この消費量が収まる最小のプランは "+fit.name+"（月"+fit.monthlyPrice+"ドル）です。")
  :"どのプランの毎月の枠も超えます。本数か録り直しを減らして見直してください。"}</span>}</output>
 {plans&&!en&&<ul className="tryPlans" aria-label="プラン別の毎月の枠">
  {plans.map(plan=>{
   const enough=plan.monthlyCharacters>=needed;
   return <li key={plan.name} data-fit={plan===fit?"min":enough?"yes":"no"}>
    <b>{plan.name}</b>
    <span>月{plan.monthlyPrice}ドル・{format(plan.monthlyCharacters)}クレジット・商用{plan.commercialUse}</span>
    <i aria-hidden="true"><em style={{width:Math.min(100,Math.round(needed/plan.monthlyCharacters*100))+"%"}}/></i>
    <strong>{enough?"収まる":format(needed-plan.monthlyCharacters)+"クレジット不足"}</strong>
   </li>})}
 </ul>}
 <p>{en?"Estimates only. Credits vary by model. Check commercial rights before publishing.":plans
  ?"Eleven v4の例は1字で1クレジットです。消費クレジットはモデルで変わります。月額は米ドル・税別"+(checkedDate?"、"+checkedDate+"に公式の料金表で確認":"")+"。契約前に公式の料金表をご確認ください。"
  :"文字数の試算です。消費クレジットはモデルで変わります。収益化する場合はプランの商用条件もご確認ください。"}</p></div>
}

export function MinutesLab({en=false,headingLevel:Heading="h2"}:{en?:boolean;headingLevel?:"h2"|"h3"}){
 const [show,set]=useState(false);
 return <div className="tryLab">
 <Heading>{en?"What did the team agree to?":"この会議で決まったことは？"}</Heading>
 <p>{en?"“Mina will send the draft by Friday. Tuesday for launch? We still need the client's reply.”":"「金曜までに美奈さんが原稿を送ります。公開は火曜かな。先方の返事がまだですね」"}</p>
 <button type="button" aria-expanded={show} onClick={()=>set(!show)}>{show?(en?"Hide answer":"答えを閉じる"):(en?"Check the minutes":"議事録の例と照らし合わせる")}</button>
 {show&&<p>{en?"Action · Mina sends the draft by Friday. Open question · Launch date, pending client approval.":"決定事項　美奈さんが金曜までに原稿を送る。未決事項　公開日は先方の回答後に決める。火曜は候補日です。"}</p>}
 <p>{en?"A hand-written example. Transcribe longer recordings only with permission and check names and dates against the audio.":"手作りの例です。短い会議ならこの書式だけで整理できます。録音の許可を得た長い会議では、文字起こし後に名前と日付を原音で確かめましょう。"}</p></div>
}
