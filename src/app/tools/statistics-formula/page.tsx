import type { Metadata } from "next";
import { ToolNext } from "@/components/ToolNext";
import { FormulaChooser } from "./FormulaChooser";
import { PracticeExamples } from "./PracticeExamples";

const title = "統計の式選び｜平均の信頼区間・z検定・t検定の使い分け";
const description = "平均の信頼区間、z検定、t検定をどう選ぶ？ やりたいこと、データの組、標準偏差の3問で使う式と理由を確認。途中式つきの例題3問で練習できます。";
const canonical = "/tools/statistics-formula";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "ja_JP", type: "website" },
  twitter: { title, description },
};

const sources = [
  ["平均の信頼区間", "eda/section3/eda352.htm"],
  ["平均を基準と比べる検定", "prc/section2/prc22.htm"],
  ["同じ対象を2回測ったときの検定", "prc/section3/prc311.htm"],
  ["z の境目を調べる標準正規分布表", "eda/section3/eda3671.htm"],
  ["t の境目を調べる t 分布表", "eda/section3/eda3672.htm"],
] as const;

const linkClass = "font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700";

export default function StatisticsFormulaPage() {
  return (
    <main className="tm-shell py-10 sm:py-14">
      <div className="max-w-3xl space-y-10 leading-7 text-stone-700">
        <header className="space-y-3 border-b border-stone-900 pb-6">
          <p className="tm-kicker">登録なしで使える計算ツール</p>
          <h1 className="text-3xl font-bold leading-tight text-stone-950 sm:text-[2.75rem]">統計の式選び</h1>
          <p className="text-base leading-8 sm:text-lg">
            平均をどの式で調べる？ 3つの質問に答えると、使う式とその理由が分かります。
          </p>
        </header>

        <FormulaChooser />
        <PracticeExamples />

        <p className="border-t border-stone-200 pt-5">
          <a
            href="/downloads/statistics-formula-sample.pdf"
            download
            className={`${linkClass} inline-flex min-h-11 items-center`}
          >
            お試し5問(PDF・無料)
          </a>
        </p>

        <section className="space-y-3" aria-labelledby="sources-title">
          <h2 id="sources-title" className="text-2xl font-bold text-stone-950">出典</h2>
          <p>式と境目の値は、米国国立標準技術研究所（NIST）の資料で確認しました。例題の場面とデータは架空です。</p>
          <ul className="list-disc pl-6">
            {sources.map(([label, path]) => (
              <li key={path}>
                <a href={`https://www.itl.nist.gov/div898/handbook/${path}`} className={`inline-flex min-h-11 items-center ${linkClass}`}>{label}</a>
              </li>
            ))}
          </ul>
        </section>

        <ToolNext current="/tools/statistics-formula" />
      </div>
    </main>
  );
}
