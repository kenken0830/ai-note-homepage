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

export function Film({id,title,en=false,excerpt}:{
 id:string;title:string;en?:boolean;excerpt?:FilmExcerpt;
}){
 if(excerpt) return <ExcerptFilm id={id} title={title} excerpt={excerpt}/>;
 return <FullFilm id={id} title={title} en={en}/>;
}

function FullFilm({id,title,en}:{id:string;title:string;en:boolean}){
 const [play,set]=useState(false);
 return <div className="film">{play?<iframe allowFullScreen referrerPolicy="strict-origin-when-cross-origin" title={title} src={"https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1"} allow="autoplay; encrypted-media; picture-in-picture"/>:
 <button type="button" onClick={()=>{studioAction("player_requested",id,en);set(true)}}><span aria-hidden>▶</span> {en?"Load YouTube player":"YouTubeで再生する"}<small>{title}</small></button>}
 <a href={"https://www.youtube.com/watch?v="+id} target="_blank" rel="noreferrer">{en?"Watch on YouTube ↗":"別画面で見る ↗"}</a></div>
}

function ExcerptFilm({ id, title, excerpt }: { id: string; title: string; excerpt: FilmExcerpt }) {
  const headingId = useId();
  const playerId = useId();
  const [mode, setMode] = useState<"excerpt" | "full" | null>(null);
  const seconds = excerpt.endSeconds - excerpt.startSeconds;
  const videoUrl = `https://www.youtube.com/watch?v=${id}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
  const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800";

  function toggleFullVideo() {
    if (mode !== "full") studioAction("player_requested", id, false);
    setMode(mode === "full" ? null : "full");
  }

  return (
    <section aria-labelledby={headingId} className="rounded-lg border border-stone-200 bg-stone-50 px-4 py-4 sm:p-5">
      <h2 id={headingId} className="text-lg font-semibold leading-snug text-stone-950">英語ナレーションを試聴</h2>
      <p className="mt-1 text-sm leading-6 text-stone-700">
        <span lang="en">{title}</span> の{Math.floor(excerpt.startSeconds / 60)}分{excerpt.startSeconds % 60}秒から約{seconds}秒間、英語の読み上げを聞けます。再生時にYouTubeを読み込みます。
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          aria-expanded={mode === "excerpt"}
          aria-controls={playerId}
          onClick={() => setMode(mode === "excerpt" ? null : "excerpt")}
          className={`min-h-11 rounded-md bg-teal-900 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800 ${focusClass}`}
        >
          {mode === "excerpt" ? "試聴を閉じる" : `約${seconds}秒を再生`}
        </button>
        <button
          type="button"
          aria-expanded={mode === "full"}
          aria-controls={playerId}
          onClick={toggleFullVideo}
          className={`min-h-11 text-sm font-semibold text-teal-800 underline underline-offset-4 ${focusClass}`}
        >
          {mode === "full" ? "全編を閉じる" : "全編を再生"}
        </button>
        <a href={videoUrl} target="_blank" rel="noreferrer" className={`inline-flex min-h-11 items-center text-sm font-semibold text-teal-800 underline underline-offset-4 ${focusClass}`}>
          別画面で見る <span aria-hidden="true" className="ml-1">↗</span>
        </a>
      </div>
      <div id={playerId} hidden={!mode}>
        {mode && (
          <iframe
            key={mode}
            title={mode === "excerpt" ? `${title}（約${seconds}秒の試聴）` : title}
            src={mode === "excerpt" ? `${embedUrl}&start=${excerpt.startSeconds}&end=${excerpt.endSeconds}` : embedUrl}
            className="mt-3 aspect-video w-full rounded bg-stone-950"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </section>
  );
}

export function VoiceLab({en=false}:{en?:boolean}){
 const [n,count]=useState(4),[retry,change]=useState(10);
 return <div className="tryLab">
 <h2>{en?"How much will you record?":"月に何文字、読み上げますか？"}</h2>
 <p>{en?"15 English scripts averaged 4,916 characters. Adjust for pickups.":"英語動画15本の台本は平均4,916字。言い直す分も含めて見積もれます。"}</p>
 <label>{en?"Videos per month":"月の本数"}　{n}<input type="range" min="1" max="60" value={n} onChange={e=>count(+e.target.value)}/></label>
 <label>{en?"Retakes":"録り直し"}　{retry}%<input type="range" min="0" max="100" step="5" value={retry} onChange={e=>change(+e.target.value)}/></label>
 <output aria-live="polite">{Math.ceil(4916*n*(100+retry)/100).toLocaleString("en-US")} {en?"characters per month":"字／月"}</output>
 <p>{en?"Estimates only. Credits vary by model. Check commercial rights before publishing.":"文字数の試算です。消費クレジットはモデルで変わります。収益化する場合はプランの商用条件もご確認ください。"}</p></div>
}

export function MinutesLab({en=false}:{en?:boolean}){
 const [show,set]=useState(false);
 return <div className="tryLab">
 <h2>{en?"What did the team agree to?":"この会議で決まったことは？"}</h2>
 <p>{en?"“Mina will send the draft by Friday. Tuesday for launch? We still need the client's reply.”":"「金曜までに美奈さんが原稿を送ります。公開は火曜かな。先方の返事がまだですね」"}</p>
 <button type="button" aria-expanded={show} onClick={()=>set(!show)}>{show?(en?"Hide answer":"答えを閉じる"):(en?"Check the minutes":"議事録の例と照らし合わせる")}</button>
 {show&&<p>{en?"Action · Mina sends the draft by Friday. Open question · Launch date, pending client approval.":"決定事項　美奈さんが金曜までに原稿を送る。未決事項　公開日は先方の回答後に決める。火曜は候補日です。"}</p>}
 <p>{en?"A hand-written example. Transcribe longer recordings only with permission and check names and dates against the audio.":"手作りの例です。短い会議ならこの書式だけで整理できます。録音の許可を得た長い会議では、文字起こし後に名前と日付を原音で確かめましょう。"}</p></div>
}
