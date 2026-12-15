"use client";

import {studioAction} from "@/components/StudioEvent";
import {MinutesLab} from "@/components/StudioLab";
import lessons from "@/data/lessons.json";
import { useState } from "react";
import { comparisonGuides, type GuideLanguage } from "@/data/comparisonGuides";
import { fields } from "@/data/comparisonLibrary";

type Props = { language: GuideLanguage };
const link = "font-semibold text-[#164ba0] underline underline-offset-4";
const input = "w-full min-w-0 rounded-md border border-[#95a7be] bg-white p-2 text-base text-[#18202a] focus:outline-2 focus:outline-blue-700";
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
  return <nav id="guide-index" aria-label={ja ? "比較の目次" : "Comparison index"} className="scroll-mt-20 py-8">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <label htmlFor="find-guide" className="text-xl font-bold">{ja ? "比較したい分野を探す" : "Find a comparison"}</label>
      <span aria-live="polite">{matches.length} / {comparisonGuides.length} {ja ? "分野" : "guides"}</span>
    </div>
    <div className="my-4 flex items-center gap-3">
      <input type="search" id="find-guide" className={input+" px-4! py-3!"} value={query} onChange={e=>setQuery(e.target.value)}
        placeholder={ja ? "例　動画、議事録、3D、n8n" : "Video, meeting notes, 3D, n8n…"}/>
      <button type="button" className={link+" shrink-0 py-2"} onClick={()=>setQuery("")}>{ja ? "すべて表示" : "Show all"}</button>
    </div>
    {!matches.length && <p>{ja ? "目次に一致する分野がありません。別の製品名や用途で検索してください。" : "No guide found. Try another product or task."}</p>}
    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {matches.map(g=><li key={g.id}>
        <a href={"#"+g.id} className="block h-full rounded-lg border border-[#cbd5e1] bg-white p-4 hover:border-blue-600 hover:bg-blue-50">
          <span className="block font-bold text-[#164ba0]"><span className="float-right" aria-hidden>↓</span>{g.title[language]}</span>
          <span className="mt-1 block text-sm text-slate-600">{fields[g.id].candidates.map(c=>c.name).join(" · ")}</span>
        </a>
      </li>)}
    </ul>
    <p className="mt-5 text-sm leading-6 text-slate-600">{ja
      ? "2026年12月15日調査。製品名から公式資料を開けます。用途と確認項目は編集部の提案です。料金や利用枠は地域・契約・時期で変わるため、契約前に公式情報を確認してください。"
      : "Reviewed 15 Dec 2026. Product names link to official sources. Tasks and checks are editorial suggestions. Verify prices and limits for your region and plan before buying."}</p>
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
  return <aside aria-label={title} className="mb-6 rounded-xl border border-slate-300 bg-white p-4 sm:p-6">
    <h3 className="text-xl font-bold text-slate-950">{title}</h3>
    <p className="mt-2 max-w-prose leading-7">{description}</p>
    {!voice && <MinutesLab en={!ja}/>}
    <p className="mt-4 mb-2 text-sm leading-6 text-slate-700">
      {ja ? "リンク先の記事には広告が含まれます。" : "Japanese guide · Contains an affiliate link."}
    </p>
    <a href={guide.href} className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#1747ae] px-5 py-3 font-semibold text-white hover:bg-[#102f75] focus-visible:outline-2 focus-visible:outline-offset-4">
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
  return <div className="my-5">
    <details className="my-5 border-y border-slate-300 py-4">
      <summary className="cursor-pointer font-bold text-teal-800">{ja?"試料を使って、契約前に試す":"Try a sample before subscribing"}</summary>
      <dl>{(lessons as Record<string,Record<string,string[]>>)[id][language].map((text,n)=><div className="mt-4" key={n}><dt className="font-semibold">{(ja?["何が変わる？","練習用の試料","試す手順","失敗しやすい場面","支払う前の確認","よくある質問"]:["Expected change","Sample","Steps","When to skip it","Before paying","FAQ"])[n]}</dt><dd className={n===1?"whitespace-pre-wrap bg-slate-100 p-3":"whitespace-pre-line leading-7"}>{text}</dd></div>)}</dl>
      <a className={link+" mt-4 inline-flex py-3"} href={((ja?"":"/en")+"/works")+(({voice:"#voice-demo",video:"#screen",music:"#sound","3d":"/yorube",automation:"#tasks"} as Record<string,string>)[id]??"#tasks")}>{ja?"制作例を確かめる":"Explore studio examples"} →</a>
    </details>
    <div className="overflow-hidden rounded-lg border border-slate-300 bg-white">
      <div aria-hidden className="hidden bg-[#153660] px-4 py-3 text-sm font-semibold text-white md:grid md:grid-cols-[1fr_1.2fr_1fr_1.7fr] md:gap-4">{headings.map(h=><span key={h}>{h}</span>)}</div>
      {field.candidates.map(c=><div key={c.name} className="grid gap-2 border-b border-slate-200 p-4 last:border-0 even:bg-slate-50 md:grid-cols-[1fr_1.2fr_1fr_1.7fr] md:gap-4">
        <a href={c.url} className={link+" self-start break-words"}>{c.name} <span aria-hidden>↗</span><span className="sr-only"> {headings[0]}</span></a>
        {c[language].map((s,i)=><div className="text-sm leading-6" key={i}><span className="mr-2 font-semibold text-slate-600 md:sr-only">{headings[i+1]}</span>{s}</div>)}
      </div>)}
    </div>
    <div className="my-4 border-l-4 border-teal-700 bg-teal-50 px-4 py-3 leading-7"><strong className="mr-3 text-teal-900">{ja?"共通テスト例":"Sample test"}</strong>{exercise}</div>
    <PracticeGuide id={id} language={language}/>
    <details className="rounded-lg border border-slate-300 bg-white px-4">
      <summary className="cursor-pointer py-4 font-semibold text-[#164ba0]">{ja?"3候補の費用を試算・比較表をCSVで保存":"Estimate costs and download this comparison as CSV"}</summary>
      <p className="mb-3 text-sm leading-6">{ja?"同じ期間・通貨で、失敗分も含めた支出を入力。単価＝（支出＋作業分数÷60×時給）÷採用数。作業費を含めない場合は分数と時給に0を入力。未入力・採用ゼロは算出しません。入力は再読み込みで消えます。":"Use the same period and currency. Include failed attempts. Unit cost = (spend + minutes / 60 × hourly rate) / accepted units. Enter zero minutes and rate to omit labor. Missing inputs or zero accepted units give no estimate. Reloading clears entries."}</p>
      <label>{ja?"通貨（換算なし）":"Currency (no conversion)"} <select value={currency} onChange={e=>setCurrency(e.target.value)} className="border p-1">{["JPY","USD","EUR"].map(v=><option key={v}>{v}</option>)}</select></label>
      {field.candidates.map((c,i)=><fieldset className="my-4 min-w-0 border-t border-slate-200" key={c.name}>
        <legend className="pr-3 font-bold">{c.name}</legend>
        <div className="mt-2 grid grid-cols-2 items-end gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {labels.map((label,j)=><label className="text-sm" key={label}>{label}
            <input className={input} type="number" min={0} step={j===3?1:"any"} value={rows[i][j]} onChange={e=>{
              const value=e.target.value;
              studioAction("compare_edit",id,!ja);
              setRows(prev=>prev.map((r,k)=>k!==i?r:r.map((v,l)=>l===j?value:v)));
            }}/>
          </label>)}
          <output className="col-span-2 break-words text-sm font-bold text-teal-800 lg:col-span-1">{per} {unitCost(rows[i])?currency+" "+Number(Number(unitCost(rows[i])).toPrecision(8)):"—"}</output>
        </div>
      </fieldset>)}
      <button type="button" onClick={download} className="mb-4 rounded-md bg-[#153660] px-5 py-3 font-bold text-white">{ja?"比較表を保存（CSV）":"Download CSV"}</button>
    </details>
  </div>;
}
