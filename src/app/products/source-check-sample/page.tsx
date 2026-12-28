import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { sourceCheckKit, storeCheckedOn } from "@/data/storeProducts";

const title = "資料は2月、写した表は4月。記事の数字のずれを見つける見本";
const description =
  "記事の数字と出典を照合する校正キットの見本です。元の資料と写した表のずれを1つ、点検の画面で見つける所まで見せます。見るだけならPythonは要りません。";
const canonical = "/products/source-check-sample";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "ja_JP", type: "website" },
  twitter: { title, description },
};

const before = [
  ["見本を見るだけなら", "Pythonは要りません。このページも、キットに入っている見本も、ブラウザで開けます。"],
  [
    "自分の記事を点検するには",
    "Pythonが要ります。確かめたのは、Windows 11とPython 3.11です。図を作る時と「出してよい」の表示には、Pillowも使います。どちらも自分で用意します。",
  ],
  ["約束できない事", "点検に通っても、記事が正しいとは限りません。資料の読み方や条件の抜けは、人が確かめます。"],
];

const notFor = [
  "出典の記録を、自分で作るつもりが無い人。帳面が空だと、照らす相手がありません",
  "パソコンにPythonを入れられない人",
  "記事の正しさの判定や、サイトへの投稿まで、任せたい人",
];

// 付属の「まちがい12か所」の見本（holidays-2027-mistakes）の facts.csv から、5行目と6行目
const ledger = [
  {
    line: 5,
    fact: "次の年の春分の日・秋分の日を発表する月",
    value: "毎年2月",
    quote: ["国立天文台が、", "毎年2月", "に翌年の「春分の日」、「秋分の日」を官報で公表しています"],
    match: true,
  },
  {
    line: 6,
    fact: "2028年の祝日が載る月",
    value: "2027年4月",
    quote: ["令和10年（2028年）の国民の祝日は、前年（令和9年（2027年））の", "２月", "に掲載します"],
    match: false,
  },
];

const h2 = "text-xl font-bold leading-snug text-stone-950 sm:text-2xl";

export default function SourceCheckSamplePage() {
  return (
    <main className="tm-shell py-10 sm:py-14">
      <div className="max-w-4xl space-y-12 leading-8 text-stone-700">
        <header className="space-y-4">
          <p className="tm-kicker">記事の校正キットの見本</p>
          <h1 className="text-[1.75rem] font-bold leading-snug text-stone-950 sm:text-[2.6rem]">
            <span className="tm-ph">資料は2月、</span>
            <span className="tm-ph">写した表は4月。</span>
            <span className="tm-ph">どこで気づける？</span>
          </h1>
          <p className="max-w-[41rem] sm:text-lg sm:leading-9">
            記事を書く時に、資料の数字を写しまちがえた例です。校正キットに付いている見本から、ずれを1つだけ、点検の画面で見つける所まで見せます。
          </p>
        </header>

        <section aria-labelledby="before">
          <h2 id="before" className={h2}>
            先に知ってほしい事
          </h2>
          <dl className="tm-facts mt-4">
            {before.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
            <div>
              <dt>向かない人</dt>
              <dd>
                <ul className="list-disc space-y-1 pl-5">
                  {notFor.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="ledger">
          <h2 id="ledger" className={h2}>
            1. 帳面を見る。値と、資料の写しは合っている？
          </h2>
          <p className="mt-3 max-w-[41rem]">
            キットでは、記事で使う数字を「帳面」に書きます。1行に、記事で使う値と、資料から写した短い文を並べます。見本は、2027年の祝日の記事です。資料は内閣府のページです。
          </p>
          <ol className="mt-5 border-t border-stone-900">
            {ledger.map((row) => (
              <li key={row.line} className="grid gap-x-6 gap-y-1 border-b border-stone-200 py-4 sm:grid-cols-[5rem_minmax(0,1fr)]">
                <b className="text-stone-950">{row.line}行目</b>
                <div>
                  <p className="text-stone-950">{row.fact}</p>
                  <dl className="mt-2 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 text-[0.9375rem]">
                    <dt className="text-stone-600">値</dt>
                    <dd>
                      <b className="text-stone-950">{row.value}</b>
                    </dd>
                    <dt className="text-stone-600">短い写し</dt>
                    <dd>
                      {row.quote[0]}
                      <b className="text-stone-950 underline decoration-2 underline-offset-4">{row.quote[1]}</b>
                      {row.quote[2]}
                    </dd>
                  </dl>
                  <p className="mt-2 text-sm font-bold" style={{ color: row.match ? "var(--ink-soft)" : "var(--shu)" }}>
                    {row.match ? "どちらも2月。合っています。" : "値は4月、写しは2月。合っていません。"}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-[41rem]">
            2行だけなら、目で見つけられます。帳面が何十行にもなると、見落としやすくなります。
          </p>
        </section>

        <section aria-labelledby="screen">
          <h2 id="screen" className={h2}>
            2. 点検の画面では、6行目が赤くなる
          </h2>
          <p className="mt-3 max-w-[41rem]">
            同じ帳面を点検した、本物の画面です。左の「6」が、帳面の行の番号です。その下に、どこが合わないかと、直し方が出ます。
          </p>
          <figure className="mt-5">
            <picture className="block border border-stone-200 bg-white">
              <source media="(min-width: 640px)" srcSet="/products/check-line6-l.webp" width={1720} height={324} />
              <img
                src="/products/check-line6-s.webp"
                width={780}
                height={582}
                alt="点検の画面。帳面の6行目が赤くなり、「F5 の値の 4月 が、短い写しの中に無い」「値が書いてある所を、ページのまま短く写す。写しが正しければ、値を直す。」と出ている"
                className="h-auto w-full"
              />
            </picture>
            <figcaption className="mt-2 text-sm leading-7 text-stone-600">「F5」は、この事実に付けた番号です。</figcaption>
          </figure>
        </section>

        <section aria-labelledby="fix">
          <h2 id="fix" className={h2}>
            3. 資料を見て直し、もう一度点検する
          </h2>
          <p className="mt-3 max-w-[41rem]">
            内閣府のページには「２月に掲載します」とあります（{storeCheckedOn}に確認）。写しは正しいので、値の「4月」を「2月」に直します。
          </p>
          <p className="mt-3 max-w-[41rem]">
            この1か所を直して点検すると、「直す所」は12か所から11か所に減り、6行目の知らせは消えました。
          </p>
          <p className="tm-note mt-5">
            道具が見るのは、値と写しが合うかどうかです。写しそのものをまちがえたり、資料の条件を読み落としたりした時は、人がページを開いて確かめます。
          </p>
        </section>

        <section aria-labelledby="kit" className="border-t border-stone-900 pt-8">
          <h2 id="kit" className={h2}>
            残りの11か所は、キットの見本で試せます
          </h2>
          <p className="mt-3 max-w-[41rem]">
            出典の無い数字、古い資料、曜日や計算のまちがいなどを、わざと入れてあります。自分の記事に使う型と帳面、点検のプログラム、日本語と英語の手順書も入っています。
          </p>
          <p className="mt-4">
            <b className="text-lg text-stone-950">{sourceCheckKit.price}</b>
            <span className="ml-3 text-sm text-stone-600">1人用。複数人で使う時は人数分。{storeCheckedOn}に確認</span>
          </p>
          <div className="mt-4">
            <CtaButton href={sourceCheckKit.hrefFromSample} purpose="product_purchase" trackingId="sample_source-check-kit">
              校正キットをBOOTHで見る
            </CtaButton>
          </div>
          <p className="mt-4">
            <Link href={sourceCheckKit.page} className="tm-link tm-link-row">
              手順と必要な環境、よくある質問を見る<span aria-hidden="true">→</span>
            </Link>
          </p>
          <p className="mt-8 text-sm leading-7 text-stone-600">このページは、AIと一緒に書いています。</p>
        </section>
      </div>
    </main>
  );
}
