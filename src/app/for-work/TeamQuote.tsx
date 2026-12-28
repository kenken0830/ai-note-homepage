"use client";

import { useState } from "react";
import { PrintPart } from "./PageTools";

type TeamQuoteProps = {
  tiers: { seats: number; total: number }[];
  unit: number;
  product: string;
  labels: Record<"seats" | "name" | "nameNote" | "heading" | "product" | "quantity" | "unit" | "total" | "print", string>;
  open: string[];
};

const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

/** 人数を選んで印刷する紙。宛名はこの画面の中だけで使い、送らない・残さない。文は teamOffer.ts から渡す。 */
export function TeamQuote({ tiers, unit, product, labels, open }: TeamQuoteProps) {
  const [seats, setSeats] = useState(tiers[0].seats);
  const [name, setName] = useState("");
  const tier = tiers.find((item) => item.seats === seats) ?? tiers[0];
  const field = "min-h-12 min-w-0 border border-stone-900 bg-white px-3 font-normal";
  const rows = [
    [labels.product, product],
    [labels.quantity, `${tier.seats}人分`],
    [labels.unit, yen(unit)],
    [labels.total, yen(tier.total)],
    open,
  ];

  return (
    <>
      <div className="fw-around mt-6 grid gap-4 sm:grid-cols-2">
        <label className="grid content-start gap-1 font-bold text-stone-950">
          {labels.seats}
          <select className={field} value={seats} onChange={(event) => setSeats(Number(event.target.value))}>
            {tiers.map((item) => (
              <option key={item.seats} value={item.seats}>
                {item.seats}人
              </option>
            ))}
          </select>
        </label>
        <label className="grid content-start gap-1 font-bold text-stone-950">
          {labels.name}
          <input
            className={field}
            value={name}
            maxLength={60}
            autoComplete="off"
            onChange={(event) => setName(event.target.value)}
          />
          <span className="text-sm font-normal text-stone-600">{labels.nameNote}</span>
        </label>
      </div>
      <div className="fw-sheet mt-6">
        <p className="text-xl font-bold text-stone-950">{labels.heading}</p>
        {name.trim() ? <p className="mt-2 break-words text-lg">{name.trim()}　御中</p> : null}
        <dl className="tm-facts mt-4">
          {rows.map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-4">
        <PrintPart target="quote">{labels.print}</PrintPart>
      </div>
    </>
  );
}
