"use client";

import {studioAction} from "@/components/StudioEvent";
import {MinutesLab} from "@/components/StudioLab";
import lessons from "@/data/lessons.json";
import { useEffect, useRef, useState } from "react";
import { comparisonGuides, type GuideLanguage } from "@/data/comparisonGuides";
import { fields } from "@/data/comparisonLibrary";

type Props = { language: GuideLanguage };
const input = "mt-1 block min-h-11 w-full min-w-0 rounded-[2px] border border-stone-400 bg-white px-2 py-2 text-base text-stone-900";
const normalize = (s: string) => s.normalize("NFKC").toLowerCase().replaceAll("ø", "o").replace(/\s/g, "");

export function Finder({language}: Props) {
  const [query,setQuery] = useState("");
  const ja = language === "ja";
  const matches = comparisonGuides.filter(g => {
    const field = fields[g.id];
    const content = [g.title.ja, g.title.en, g.choices[language], field[language][0],
      ...field.candidates.flatMap(c => [c.name, ...c[language]])].join(" ");
    return query.trim().split(/\s+/).every(term => normalize(content).includes(normalize(term)));
  });
  return <nav id="guide-index" aria-label={ja ? "比較の目次" : "Comparison index"} className="tm-finder">
    <div className="tm-finder-head">
      <label htmlFor="find-guide">{ja ? "比較したい分野を探す" : "Find a comparison"}</label>
      <span aria-live="polite">{matches.length} / {comparisonGuides.length} {ja ? "分野" : "guides"}</span>
    </div>
    <div className="tm-search-field">
      <input type="search" id="find-guide" value={query} onChange={e=>setQuery(e.target.value)}
        placeholder={ja ? "例　動画、議事録、3D、n8n" : "Video, meeting notes, 3D, n8n…"}/>
      <button type="button" className="px-3" onClick={()=>setQuery("")}>{ja ? "すべて表示" : "Show all"}</button>
    </div>
    {!matches.length && <p className="mt-3">{ja ? "目次に一致する分野がありません。別の製品名や用途で検索してください。" : "No guide found. Try another product or task."}</p>}
    <ul className="tm-finder-list">
      {matches.map(g=><li key={g.id}>
        <a href={"#"+g.id}>
          <b>{g.title[language]}</b>
          <span>{fields[g.id].candidates.map(c=>c.name).join(" · ")}</span>
          <i aria-hidden>↓</i>
        </a>
      </li>)}
    </ul>
    <p className="tm-note mt-5">{ja
      ? "2026年12月15日調査。製品名から公式資料を開けます。用途と確認項目は編集部の提案です。料金や利用枠は地域・契約・時期で変わるため、契約前に公式情報を確認してください。"
      : "Reviewed 15 Dec 2026. Product names link to official sources. Tasks and checks are editorial suggestions. Verify prices and limits for your region and plan before buying."}</p>
  </nav>;
}

const fieldIds = new Set(comparisonGuides.map(g => g.id));

/**
 * 分野の切り替えバー。URLの #分野 を読んで、その分野だけを表示する。
 * JavaScript が動かない環境では、全分野がそのまま表示される。
 */
export function FieldBar({language}: Props) {
  const ja = language === "ja";
  const bar = useRef<HTMLElement>(null);
  const [focus,setFocus] = useState<string|null>(null);
  useEffect(() => {
    const apply = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const next = fieldIds.has(id) ? id : null;
      document.querySelectorAll<HTMLElement>(".tm-field").forEach(el => el.toggleAttribute("data-off", next !== null && el.id !== next));
      setFocus(next);
    };
    const frame = window.requestAnimationFrame(apply);
    window.addEventListener("hashchange", apply);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", apply);
    };
  }, []);
  useEffect(() => {
    // ほかの分野を畳んだ後で、切り替えバーをヘッダーの直下に、選んだ分野をその下に合わせ直す
    const article = focus ? document.getElementById(focus) : null;
    if (!article || !bar.current) return;
    const header = document.querySelector<HTMLElement>(".editorial-header")?.offsetHeight ?? 0;
    const top = article.getBoundingClientRect().top + window.scrollY - bar.current.offsetHeight - header;
    window.scrollTo({top, behavior: "instant"});
    // 狭い画面では、選んだ分野名が横送りの列の中央に来るようにする
    const list = bar.current.querySelector("ul");
    const link = list?.querySelector<HTMLElement>('a[aria-current="true"]');
    if (list && link) list.scrollLeft = link.offsetLeft - list.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
  }, [focus]);
  const current = comparisonGuides.find(g => g.id === focus);
  return <nav ref={bar} aria-label={ja ? "分野を切り替える" : "Switch field"} className="tm-fieldbar">
    <ul className="tm-shell">
      {comparisonGuides.map(g => <li key={g.id}>
        <a href={"#"+g.id} aria-current={focus === g.id ? "true" : undefined}>{g.title[language]}</a>
      </li>)}
    </ul>
    {current && <p className="tm-shell tm-fieldbar-focus" role="status">
      <span>{ja ? "「"+current.title.ja+"」だけを表示しています。" : "Showing “"+current.title.en+"” only."}</span>
      <a href="#guide-index">{ja ? "全"+comparisonGuides.length+"分野を表示" : "Show all "+comparisonGuides.length+" fields"}</a>
    </p>}
  </nav>;
}

function unitCost(values: string[]) {
  const [fee, minutes, rate, count] = values.map(Number);
  if (values.some(v => !v.trim() || !Number.isFinite(+v) || +v < 0) || count < 1 || !Number.isSafeInteger(count)) return "";
  const result = (fee + minutes / 60 * rate) / count;
  return Number.isFinite(result) ? String(result) : "";
}

function PracticeGuide({id,language}:Props & {id:string}) {
  if (id !== "voice" && id !== "transcription") return null;
  const guide = comparisonGuides.find(g => g.id === id)?.link;
  if (!guide) return null;
  const ja = language === "ja";
  const voice = id === "voice";
  const title = voice
    ? (ja ? "月に何本、ナレーションを作れる？" : "How many scripts fit your monthly plan?")
    : (ja ? "録音から議事録を作る前に" : "Before you turn a recording into minutes");
  const description = voice
    ? (ja ? "公開動画の台本を例に、文字数と本数から必要な使用量を試算。プランごとの上限や商用利用の条件も確認できます。" : "Use a published video script to estimate usage by length and volume. Check plan limits and commercial use terms.")
    : (ja ? "短い会議なら、まず手元のメモで試せます。録音の文字起こしが必要な場合は、参加者の同意とデータの扱いを確認しましょう。" : "For a short meeting, try your notes first. Before transcribing audio, check consent and how recordings will be handled.");
  const action = voice
    ? (ja ? "ElevenLabsの使用量を試算する" : "Estimate ElevenLabs usage")
    : (ja ? "議事録の作り方とNottaの紹介を見る" : "Read the minutes guide and Notta overview");
  return <aside aria-label={title} className="tm-practice">
    <h3>{title}</h3>
    <p className="mt-2 max-w-[41rem] leading-[1.9] text-stone-700">{description}</p>
    {!voice && <MinutesLab en={!ja} headingLevel="h3"/>}
    <p className="mt-4 mb-2 text-sm leading-6 text-stone-700">
      {ja ? "リンク先の記事には広告が含まれます。" : "Japanese guide · Contains an affiliate link."}
    </p>
    <a href={guide.href} className="inline-flex min-h-12 items-center gap-3 rounded-[2px] bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-900">
      {action}<span aria-hidden="true">→</span>
    </a>
  </aside>;
}

export function Matrix({id,language}: Props & {id: string}) {
  const field = fields[id];
  const ja = language === "ja";
  const [exercise,unit] = field[language];
  const labels = ja ? ["支出合計","作業分数","時給","採用数"] : ["Spend","Minutes","Hourly rate","Accepted"];
  const [rows,setRows] = useState(()=>field.candidates.map(()=>["","","",""]));
  const [currency,setCurrency] = useState(ja ? "JPY" : "USD");
  const per = ja ? unit+"あたり" : "Per "+unit;
  const headings = ja ? ["候補・公式資料","向いている作業","料金・利用枠","見落としやすい点"] : ["Official source","Best suited to","Pricing basis","Check before choosing"];
  function download() {
    studioAction("compare_export",id,!ja);
    const csv = [[...headings,ja?"課題":"Task",ja?"通貨":"Currency",...labels,per,"URL"],
      ...field.candidates.map((c,i)=>[c.name,...c[language],exercise,currency,...rows[i],unitCost(rows[i]),c.url])]
      .map(row=>row.map(v=>'"'+v.replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
    a.download = "tasmio-"+id+"-"+language+".csv";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),10000);
  }
  const lessonLabels = ja?["何が変わる？","練習用の試料","試す手順","失敗しやすい場面","支払う前の確認","よくある質問"]:["Expected change","Sample","Steps","When to skip it","Before paying","FAQ"];
  return <div className="tm-matrix">
    <div className="tm-matrix-table">
      <div aria-hidden className="tm-matrix-head">{headings.map(h=><span key={h}>{h}</span>)}</div>
      {field.candidates.map(c=><div key={c.name} className="tm-matrix-row">
        <a href={c.url} className="tm-link self-start break-words">{c.name} <span aria-hidden>↗</span><span className="sr-only"> {headings[0]}</span></a>
        {c[language].map((s,i)=><div key={i}><span className="tm-matrix-label">{headings[i+1]}</span>{s}</div>)}
      </div>)}
    </div>
    <p className="tm-matrix-test"><strong>{ja?"共通テスト例":"Sample test"}</strong>{exercise}</p>
    <PracticeGuide id={id} language={language}/>
    <details className="tm-fold">
      <summary>{ja?"試料を使って、契約前に試す":"Try a sample before subscribing"}</summary>
      <dl>{(lessons as Record<string,Record<string,string[]>>)[id][language].map((text,n)=><div key={n}><dt>{lessonLabels[n]}</dt><dd className={n===1?"tm-fold-sample":"whitespace-pre-line"}>{text}</dd></div>)}</dl>
      <a className="tm-link tm-link-row mt-2" href={((ja?"":"/en")+"/works")+(({voice:"#screen",video:"#screen",music:"#works-music","3d":"/yorube",automation:"#tasks"} as Record<string,string>)[id]??"#tasks")}>{ja?"制作例を確かめる":"Explore studio examples"} <span aria-hidden>→</span></a>
    </details>
    <details className="tm-fold">
      <summary>{ja?"3候補の費用を試算・比較表をCSVで保存":"Estimate costs and download this comparison as CSV"}</summary>
      <p className="mb-3 text-sm leading-[1.85] text-stone-700">{ja?"同じ期間・通貨で、失敗分も含めた支出を入力。単価＝（支出＋作業分数÷60×時給）÷採用数。作業費を含めない場合は分数と時給に0を入力。未入力・採用ゼロは算出しません。入力は再読み込みで消えます。":"Use the same period and currency. Include failed attempts. Unit cost = (spend + minutes / 60 × hourly rate) / accepted units. Enter zero minutes and rate to omit labor. Missing inputs or zero accepted units give no estimate. Reloading clears entries."}</p>
      <label className="text-sm font-bold">{ja?"通貨（換算なし）":"Currency (no conversion)"} <select value={currency} onChange={e=>setCurrency(e.target.value)} className="ml-2 min-h-11 rounded-[2px] border border-stone-400 bg-white px-2">{["JPY","USD","EUR"].map(v=><option key={v}>{v}</option>)}</select></label>
      {field.candidates.map((c,i)=><fieldset className="my-4 min-w-0 border-t border-stone-300 pt-1" key={c.name}>
        <legend className="pr-3 font-bold">{c.name}</legend>
        <div className="mt-2 grid grid-cols-2 items-end gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {labels.map((label,j)=><label className="text-sm" key={label}>{label}
            <input className={input} type="number" inputMode="decimal" min={0} step={j===3?1:"any"} value={rows[i][j]} onChange={e=>{
              const value=e.target.value;
              studioAction("compare_edit",id,!ja);
              setRows(prev=>prev.map((r,k)=>k!==i?r:r.map((v,l)=>l===j?value:v)));
            }}/>
          </label>)}
          <output className="col-span-2 break-words text-sm font-bold text-teal-800 lg:col-span-1">{per} {unitCost(rows[i])?currency+" "+Number(Number(unitCost(rows[i])).toPrecision(8)):"—"}</output>
        </div>
      </fieldset>)}
      <button type="button" onClick={download} className="mb-4 inline-flex min-h-12 items-center rounded-[2px] bg-stone-900 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700">{ja?"比較表を保存（CSV）":"Download CSV"}</button>
    </details>
  </div>;
}
