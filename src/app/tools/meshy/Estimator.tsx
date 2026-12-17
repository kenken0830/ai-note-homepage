"use client";

import { useState } from "react";

type Props = {
  /** 1回の生成で使うクレジット */
  creditsPerRun: number;
  /** 無料版の毎月のクレジット */
  freeCredits: number;
  /** 無料版で保存できる回数（月） */
  freeSaves: number;
  /** Pro の毎月のクレジット */
  proCredits: number;
  checkedDate: string;
};

/**
 * 残したい個数と作り直す回数から、無料版で足りるかを見積もる。
 * 数値は呼び出し側（記事）の前提をそのまま使い、表と同じ式で計算する。
 */
export function MeshyEstimator({ creditsPerRun, freeCredits, freeSaves, proCredits, checkedDate }: Props) {
  const [want, setWant] = useState(5);
  const [tries, setTries] = useState(2);
  const runs = want * tries;
  const free = Math.min(freeSaves, Math.floor(freeCredits / (creditsPerRun * tries)));
  const pro = Math.floor(proCredits / (creditsPerRun * tries));
  const format = (value: number) => value.toLocaleString("en-US");
  const rows = [
    { name: "無料", detail: `月0ドル・月${format(freeCredits)}クレジット・保存は月${freeSaves}回まで`, capacity: free },
    { name: "Pro", detail: `通常月20米ドル・月${format(proCredits)}クレジット`, capacity: pro },
  ];
  const fit = rows.find((row) => row.capacity >= want);

  return (
    <div className="tryLab">
      <h3>月に何個、手元に残しますか？</h3>
      <p>色や模様を付けない形だけのモデルを、Meshy 6 Lite で作る場合の見積もりです。</p>
      <label>
        月に残したい個数　{want}個
        <input type="range" min="1" max="30" value={want} onChange={(event) => setWant(+event.target.value)} />
      </label>
      <label>
        1個に使う生成回数　{tries}回
        <input type="range" min="1" max="10" value={tries} onChange={(event) => setTries(+event.target.value)} />
      </label>
      <output aria-live="polite">
        生成 {format(runs)}回・{format(runs * creditsPerRun)}クレジット／月
        <span className="tryVerdict">
          {fit
            ? fit.name === "無料"
              ? "無料版（月0ドル）の枠に収まります。"
              : "無料版の枠を超えます。Pro（通常月20米ドル）なら収まります。"
            : "Pro の毎月の枠も超えます。個数か作り直す回数を減らして見直してください。"}
        </span>
      </output>
      <ul className="tryPlans" aria-label="プラン別に作れる個数">
        {rows.map((row) => (
          <li key={row.name} data-fit={row === fit ? "min" : row.capacity >= want ? "yes" : "no"}>
            <b>{row.name}</b>
            <span>{row.detail}</span>
            <i aria-hidden="true">
              <em style={{ width: Math.min(100, Math.round((want / row.capacity) * 100)) + "%" }} />
            </i>
            <strong>{row.capacity >= want ? `${format(row.capacity)}個分` : `${format(want - row.capacity)}個不足`}</strong>
          </li>
        ))}
      </ul>
      <p>
        毎月の枠を「1回{creditsPerRun}クレジット × 1個に使う回数」で割り、端数を切り捨てた目安です。色や模様を付ける操作などにも枠を使います。料金と枠は{checkedDate}に公式の案内で確認。支払う前に公式の料金表をご確認ください。
      </p>
    </div>
  );
}
