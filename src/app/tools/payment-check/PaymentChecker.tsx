"use client";

import { useEffect, useRef, useState } from "react";
import { checkPayments, paymentLabels, type PaymentResult } from "./payment";

const headingClass = "scroll-mt-32 text-xl font-semibold leading-snug text-stone-950 sm:text-2xl lg:scroll-mt-24";
const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700";
const buttonClass = `min-h-11 cursor-pointer rounded-lg px-4 py-2 text-sm font-bold motion-safe:transition-colors ${focusClass}`;
const primaryButtonClass = `${buttonClass} bg-teal-700 text-white hover:bg-teal-800`;
const secondaryButtonClass = `${buttonClass} border border-stone-400 bg-white text-stone-950 hover:border-teal-700 hover:bg-teal-50`;
const fieldClass = `rounded-lg border border-stone-400 bg-white text-stone-950 ${focusClass}`;
const cellClass = "wrap-anywhere px-1 py-2 sm:px-2";

const initialMessage = "入力した金額をここで確認できます。";
const exampleAmounts = "請求額\t入金額\n18000\t18000\n24000\t0\n36000\t12000\n12000\t";
const formatAmount = new Intl.NumberFormat("ja-JP");
const filters = {
  all: "すべて",
  remaining: "未入金・一部入金",
  unpaid: "未入金",
  part: "一部入金",
  review: "要確認・過入金",
} as const;

type Filter = keyof typeof filters;

function matches(state: PaymentResult["state"], filter: Filter) {
  if (filter === "all") return true;
  if (filter === "remaining") return state === "unpaid" || state === "part";
  if (filter === "review") return state === "review" || state === "over";
  return state === filter;
}

export function PaymentChecker() {
  const input = useRef<HTMLTextAreaElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [results, setResults] = useState<PaymentResult[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [message, setMessage] = useState(initialMessage);

  function reset(nextMessage: string) {
    setResults([]);
    setFilter("all");
    setMessage(nextMessage);
  }

  useEffect(() => {
    const field = input.current;

    function clearRestoredInput() {
      if (field) field.value = "";
      reset(initialMessage);
    }

    window.addEventListener("pageshow", clearRestoredInput);
    return () => window.removeEventListener("pageshow", clearRestoredInput);
  }, []);

  function check() {
    const entries = checkPayments(input.current?.value ?? "");

    if (entries.length === 0 || entries.length > 200) {
      reset(entries.length === 0
        ? "請求額と入金額の2列を貼り付けてください。"
        : "200件までです。行を減らしてから判定してください。");
      input.current?.focus();
      return;
    }

    setResults(entries);
    setFilter("all");
    heading.current?.focus();
  }

  function insertExample() {
    if (input.current) {
      input.current.value = exampleAmounts;
      input.current.scrollTop = 0;
    }
    reset("見本を入れました。「判定する」を押してください。");
  }

  function clear() {
    if (input.current) input.current.value = "";
    reset("入力と結果を消去しました。");
    input.current?.focus();
  }

  const shown = results.filter(({ state }) => matches(state, filter));
  const unpaid = results.filter(({ state }) => state === "unpaid").length;
  const part = results.filter(({ state }) => state === "part").length;
  const review = results.filter(({ left }) => left === null).length;
  const total = results.reduce((sum, { left }) => sum + (left ?? 0), 0);

  return (
    <>
      <noscript>
        <p>入金チェックを使うには、ブラウザで JavaScript を有効にしてください。</p>
      </noscript>
      <div className="grid rounded-lg border border-stone-200 bg-white md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [@media(scripting:none)]:hidden">
        <section aria-labelledby="paste-label" className="min-w-0 space-y-3 p-4 sm:p-6">
          <label id="paste-label" htmlFor="amounts" className={`block ${headingClass}`}>請求額・入金額の2列</label>
          <p id="input-help" className="text-sm leading-6">
            表でこの2列を選んで貼り付けます。1行に1件、左が請求額です。入金をまだ調べていない欄は空けておきます。
          </p>
          <textarea
            ref={input}
            id="amounts"
            aria-describedby="input-help"
            autoComplete="off"
            spellCheck={false}
            maxLength={24000}
            placeholder={"請求額\t入金額\n24000\t0\n36000\t12000"}
            className={`block min-h-40 w-full resize-y p-3 font-mono text-base leading-6 placeholder:text-stone-600 sm:min-h-56 ${fieldClass}`}
            onChange={() => {
              if (results.length) reset("入力が変わりました。もう一度「判定する」を押してください。");
            }}
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" className={primaryButtonClass} onClick={check}>判定する</button>
            <button type="button" className={secondaryButtonClass} onClick={insertExample}>見本を入れる</button>
            <button type="button" className={secondaryButtonClass} onClick={clear}>消去</button>
          </div>
          <p className="text-sm leading-6">登録不要。入力は端末内で計算します。送信・保存は行いません。</p>
          <details className="text-sm leading-6">
            <summary className={`min-h-11 w-fit cursor-pointer py-2 font-semibold text-teal-800 ${focusClass}`}>入力の決まり</summary>
            <p>200件まで。金額は0〜999,999,999,999円の整数です。タブ区切りのほか、カンマ区切りも使えます。カンマ区切りで桁区切りを含む金額は、半角の二重引用符で囲みます。</p>
          </details>
        </section>

        <section aria-labelledby="result-heading" className="min-w-0 space-y-3 rounded-b-lg border-t border-stone-200 bg-stone-50 p-4 sm:p-6 md:rounded-l-none md:rounded-r-lg md:border-t-0 md:border-l">
          <h2 ref={heading} id="result-heading" tabIndex={-1} className={headingClass}>判定結果</h2>
          <p role="status" aria-atomic="true" className="rounded-lg bg-teal-50 px-3 py-2 text-sm leading-6 text-stone-950">
            {results.length ? (
              <>
                <span className="mr-2 inline-block">未入金 {unpaid}件・一部入金 {part}件 </span>
                <span className="mr-2 inline-block">残額 {formatAmount.format(total)}円 </span>
                <span className="mr-2 inline-block">要確認・過入金 {review}件 </span>
                <span className="inline-block">表示 {shown.length}件 </span>
              </>
            ) : message}
          </p>
          {results.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <label htmlFor="payment-filter">表示</label>
              <select
                id="payment-filter"
                value={filter}
                onChange={(event) => setFilter(event.target.value as Filter)}
                className={`min-h-11 max-w-full cursor-pointer px-3 py-2 ${fieldClass}`}
              >
                {Object.entries(filters).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
          )}
          {shown.length > 0 && (
            <table aria-label="判定結果（金額は円）" className="w-full table-fixed border-collapse text-sm leading-5 tabular-nums">
              <thead className="bg-stone-900 text-white">
                <tr>
                  <th scope="col" className={`w-[10%] text-left ${cellClass}`}>行</th>
                  <th scope="col" className={`text-right ${cellClass}`}>請求額</th>
                  <th scope="col" className={`text-right ${cellClass}`}>入金額</th>
                  <th scope="col" className={`text-right ${cellClass}`}>残額</th>
                  <th scope="col" className={`w-[22%] text-left ${cellClass}`}>状態</th>
                </tr>
              </thead>
              <tbody>
                {shown.map(({ row, bill, paid, left, state }) => (
                  <tr key={row} className="border-b border-stone-200 bg-white align-top even:bg-stone-100">
                    <td className={cellClass}>{row}</td>
                    <td className={`text-right ${cellClass}`}>{bill === null ? "—" : formatAmount.format(bill)}</td>
                    <td className={`text-right ${cellClass}`}>{paid === null ? "—" : formatAmount.format(paid)}</td>
                    <td className={`text-right ${cellClass}`}>{left === null ? "—" : formatAmount.format(left)}</td>
                    <td className={cellClass}>
                      <span className={
                        matches(state, "remaining") ? "font-semibold text-red-900" :
                        matches(state, "review") ? "font-semibold text-amber-900" : undefined
                      }>
                        {paymentLabels[state]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {results.length > 0 && shown.length === 0 && <p className="text-sm">この表示条件に合う行はありません。</p>}
        </section>
      </div>
    </>
  );
}
