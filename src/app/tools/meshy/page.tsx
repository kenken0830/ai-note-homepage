import type { Metadata } from "next";
import { ExternalLink } from "@/components/ExternalLink";

const checkedDate = "2026年12月3日";
const linkClass = "font-semibold text-teal-800 underline underline-offset-4";

const links = {
  pricing: "https://www.meshy.ai/pricing",
  credits: "https://help.meshy.ai/en/articles/10000507-how-many-credits-does-each-generation-task-cost",
  freePlan: "https://help.meshy.ai/ja/articles/15696428-what-is-included-on-the-free-plan",
  selling: "https://help.meshy.ai/en/articles/16102951-can-you-publish-or-sell-meshy-models-on-marketplaces",
};

// 1回10クレジット。無料は月100クレジット(保存も月10回まで)、Proは月1,000クレジット。
const estimates = [1, 2, 4].map((tries) => ({
  tries,
  free: Math.min(10, Math.floor(100 / (10 * tries))),
  pro: Math.floor(1_000 / (10 * tries)),
}));

const titleParts = ["Meshyの無料版で、", "3D小物は月に何個", "作って保存できる？"];
const title = titleParts.join("");

export const metadata: Metadata = {
  title,
  description:
    "Meshyの無料版は、色や模様のない3D小物を月に最大10回生成して10回保存できます。1個に使う回数ごとの個数と、Pro（月20米ドル）との違いを紹介します。",
  alternates: { canonical: "/tools/meshy" },
};

function Official({ href, children }: { href: string; children: string }) {
  return (
    <ExternalLink href={href} className={linkClass} medium="tool_review">
      {children}
    </ExternalLink>
  );
}

function PricingSources() {
  return (
    <p className="text-sm">
      <Official href={links.pricing}>Meshy公式の料金表</Official>
      <span aria-hidden="true"> ／ </span>
      <Official href={links.credits}>操作ごとの消費量</Official>
      （{checkedDate}に確認）
    </p>
  );
}

export default function MeshyGuidePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-10 px-5 py-10 leading-7 text-stone-700 sm:px-8 sm:py-14">
      <header className="space-y-4 border-b border-stone-200 pb-6">
        <h1 className="text-2xl font-semibold leading-tight text-stone-950 sm:text-4xl">
          {titleParts.map((part) => (
            <span key={part} className="inline-block">{part}</span>
          ))}
        </h1>
        <p className="text-base leading-8 sm:text-lg">
          <strong className="text-stone-950">
            月0ドルで、色や模様を付けない小物なら最大10回生成でき、対象のモデルを最大10回保存できます。
          </strong>
          1個を作るのに2回ずつ生成するなら、目安は月5個。無料で保存できるのは、Meshy 6 Liteで作った色や模様のないモデルです。
        </p>
        <p>
          形を何案か試したい人には、無料版が向いています。色や模様が付いたモデルをそのまま持ち帰りたい人には、無料版は向きません。そうしたモデルを保存できるProは、通常月額20米ドルです。
        </p>
      </header>

      <section className="space-y-3" aria-labelledby="estimate-heading">
        <h2 id="estimate-heading" className="text-2xl font-semibold text-stone-950">作り直す回数から見積もる</h2>
        <p>
          Meshyでは、生成のたびに「クレジット」という利用枠を使います。ブラウザーでMeshy 6 Liteを使い、形だけを作る場合は1回10クレジットです。無料版は毎月100クレジット、Proは毎月1,000クレジットあります。
        </p>
        <table className="w-full border-y border-stone-200 text-left text-sm leading-5 tabular-nums sm:text-base">
          <thead className="bg-stone-50 text-stone-950">
            <tr>
              <th scope="col" className="px-2 py-2 sm:px-4"><span className="inline-block">1個に使う</span><span className="inline-block">生成回数</span></th>
              <th scope="col" className="px-2 py-2 text-right sm:px-4">無料<span className="block text-xs">月0ドル</span></th>
              <th scope="col" className="px-2 py-2 text-right sm:px-4">Pro<span className="block text-xs">通常月20米ドル</span></th>
            </tr>
          </thead>
          <tbody>
            {estimates.map(({ tries, free, pro }) => (
              <tr key={tries} className="border-t border-stone-200">
                <th scope="row" className="px-2 py-2 font-medium sm:px-4">{tries}回ずつ</th>
                <td className="px-2 py-2 text-right sm:px-4">{free}個分</td>
                <td className="px-2 py-2 text-right sm:px-4">{pro}個分</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          毎月の枠を「1回10クレジット × 1個に使う回数」で割り、端数を切り捨てました。すべての回で10クレジットを使い、ほかの機能には枠を使わない場合の見積もりです。無料版は対象モデルを各1回保存する前提で、保存枠の月10回も上限です。仕上がりや採用数は、作りたい形や手直しの量で変わります。
        </p>
        <PricingSources />
      </section>

      <section className="space-y-3" aria-labelledby="before-heading">
        <h2 id="before-heading" className="text-2xl font-semibold text-stone-950">料金を払う前に、保存と使い方を押さえる</h2>

        <h3 className="font-semibold text-stone-950">無料枠は翌月に持ち越せません</h3>
        <p>
          生成枠と保存枠は、毎月1日の日本時間午前9時に切り替わります。無料で保存できるのは、Meshy 6 Liteで作った、テクスチャ（表面の色や模様の画像）が付いていないモデルです。
        </p>
        <p className="text-sm">
          <Official href={links.freePlan}>Meshy公式の無料プラン案内</Official>（{checkedDate}に確認）
        </p>

        <h3 className="pt-3 font-semibold text-stone-950">Proの通常月額は20米ドルです</h3>
        <p>
          モデルのダウンロード回数に上限はありません。料金表には、1つの作業につき4回分の無料のやり直し枠も記載されています。色や模様を付ける操作などにも枠を使うので、上の表は形だけを作る場合に使ってください。支払う前に画面の通貨、合計額、更新時の料金を見ましょう。
        </p>
        <PricingSources />

        <h3 className="pt-3 font-semibold text-stone-950">作品に組み込む前に、使い方の条件を確認します</h3>
        <p>
          無料版の出力について、Meshyの無料プラン案内は、Meshyの名前など必要な情報を表示する条件で使える「CC BY 4.0」と説明しています。モデルそのものの販売については、Meshyの販売向け案内と出品先の決まりを先に読みましょう。
        </p>
        <p className="text-sm">
          <Official href={links.freePlan}>無料プランの利用条件</Official>
          <span aria-hidden="true"> ／ </span>
          <Official href={links.selling}>モデル販売時の公式案内</Official>
          （{checkedDate}に確認）
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="mistakes-heading">
        <h2 id="mistakes-heading" className="text-2xl font-semibold text-stone-950">よくあるつまずき</h2>
        <ol className="list-decimal space-y-3 pl-6 marker:font-semibold">
          <li>
            <h3 className="font-semibold text-stone-950">保存できるかを最後まで見ない</h3>
            <p>無料版で手元に残したいなら、最初の1個で、Meshy 6 Liteを選んでいるか、色や模様を付ける前に保存できるかを確かめます。</p>
          </li>
          <li>
            <h3 className="font-semibold text-stone-950">1回で採用できる前提で数える</h3>
            <p>輪郭が分かりにくいときは、同じ指示で何度も作る前に、「取っ手を一つにする」「底を平らにする」のように、直したい点を一つだけ決めます。見た目の良し悪しにかかわらず、枠を使った回は見積もりに含めます。</p>
          </li>
          <li>
            <h3 className="font-semibold text-stone-950">正面だけ見て使い始める</h3>
            <p>横と裏からも形を見て、置きたい場所に入る大きさかを確かめます。寸法ぴったりの部品や、そのまま使える完成品が必要なら、生成後の調整も見込んでください。</p>
          </li>
        </ol>
      </section>

      <section className="space-y-3" aria-labelledby="next-heading">
        <h2 id="next-heading" className="text-2xl font-semibold text-stone-950">まず、手元に残したい小物を一つ決める</h2>
        <p>
          たとえば「ふたが閉じた無地の収納箱。正面に小さな取っ手が一つ」。横からの厚みと底の平らさを見て、色なしの形で足りるかを判断します。形で足りるなら無料版から。色付きの状態で保存したいと決まったら、Proの料金と条件を見てください。
        </p>
        <p>
          <Official href={links.pricing}>Meshy公式でプランを確認する</Official>
        </p>
      </section>

      <p className="border-t border-stone-200 pt-5 text-sm">
        この記事の構成と下書きに生成AIを使用しました。料金と利用条件は公式の案内を参照しています。
      </p>
    </main>
  );
}
