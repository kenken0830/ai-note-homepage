import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { MeshyEstimator } from "./Estimator";

const checkedDate = "2026年12月3日";
// 使ってよい条件と、無料版の回数・保存の決まりを読み直した日
const rightsDate = "2026年12月28日";

const links = {
  pricing: "https://www.meshy.ai/pricing",
  credits: "https://help.meshy.ai/en/articles/10000507-how-many-credits-does-each-generation-task-cost",
  freePlan: "https://help.meshy.ai/ja/articles/15696428-what-is-included-on-the-free-plan",
  docs: "https://docs.meshy.ai/ja/webapp/pricing",
  selling: "https://help.meshy.ai/en/articles/16102951-can-you-publish-or-sell-meshy-models-on-marketplaces",
};

// 1回10クレジット。無料は月100クレジット(保存も月10回まで)、Proは月1,000クレジット。
const quota = { creditsPerRun: 10, freeCredits: 100, freeSaves: 10, proCredits: 1_000 };
const estimates = [1, 2, 4].map((tries) => ({
  tries,
  free: Math.min(quota.freeSaves, Math.floor(quota.freeCredits / (quota.creditsPerRun * tries))),
  pro: Math.floor(quota.proCredits / (quota.creditsPerRun * tries)),
}));

const titleParts = ["Meshyの無料版で、", "3D小物は月に何個", "作って保存できる？"];

const contents = [
  ["commercial", "無料版は商用で使えるか"],
  ["fit", "無料版が向く人・向かない人"],
  ["estimate", "作り直す回数から見積もる"],
  ["before", "払う前に押さえること"],
  ["mistakes", "よくあるつまずき"],
  ["next", "最初に試すこと"],
] as const;

export const metadata: Metadata = {
  title: "Meshyの無料版は商用で使える？月10回の保存と、名前を表示する条件",
  description:
    "Meshyの無料版で作ったモデルは、Meshyの名前を表示すれば商用でも使えます（CC BY 4.0）。無料で保存できるのは色や模様のないモデルを月10回まで。1個に使う回数ごとの個数も載せています。",
  alternates: { canonical: "/tools/meshy" },
};

function Official({ href, children, row = false }: { href: string; children: string; row?: boolean }) {
  return (
    <ExternalLink href={href} className={row ? "tm-link tm-link-row" : "tm-link"} medium="tool_review">
      {children}
    </ExternalLink>
  );
}

function PricingSources() {
  return (
    <p className="tm-article-source">
      <Official href={links.pricing}>Meshy公式の料金表</Official>
      <span aria-hidden="true"> ／ </span>
      <Official href={links.credits}>操作ごとの消費量</Official>
      （{checkedDate}に確認）
    </p>
  );
}

export default function MeshyGuidePage() {
  return (
    <main className="tm-article">
      <header>
        <p className="tm-kicker">
          <Link href="/tools#3d" className="tm-link-row hover:underline">AIツール比較・3D素材</Link>
        </p>
        <h1>
          {titleParts.map((part) => (
            <span key={part} className="tm-ph">{part}</span>
          ))}
        </h1>
        <p className="tm-article-lead">
          <strong>
            月0ドルで、色や模様を付けない小物なら最大10回生成でき、対象のモデルを最大10回保存できます。
          </strong>
          1個を作るのに2回ずつ生成するなら、目安は月5個。無料で保存できるのは、Meshy 6 Liteで作った色や模様のないモデルです。
        </p>
        <dl className="tm-article-meta">
          <div>
            <dt>料金と条件を確かめた日</dt>
            <dd>料金は{checkedDate}、商用の条件と無料版の回数は{rightsDate}（Meshy公式の料金表と案内）</dd>
          </div>
          <div>
            <dt>見積もりの前提</dt>
            <dd>Meshy 6 Lite で形だけを作る場合（1回{quota.creditsPerRun}クレジット）</dd>
          </div>
        </dl>
      </header>

      <nav aria-label="この記事の内容" className="tm-article-toc">
        <p>この記事の内容</p>
        <ol>
          {contents.map(([id, label]) => (
            <li key={id}><a href={`#${id}`}>{label}</a></li>
          ))}
        </ol>
      </nav>

      <section id="commercial" aria-labelledby="commercial-heading">
        <h2 id="commercial-heading">無料版は、商用で使えるか</h2>
        <p>
          <strong>使えます。条件は、Meshyの名前を表示することです。</strong>
          無料版で作ったモデルは「CC BY 4.0」という決まりで使います。公式の案内は、商品ページや動画の説明に入れる言葉の例として “Model created with Meshy – CC BY 4.0 License” を挙げています。
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">作った時のプラン</th>
              <th scope="col">商用</th>
              <th scope="col">名前の表示</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">無料</th>
              <td>使える</td>
              <td>必要</td>
            </tr>
            <tr>
              <th scope="row">有料</th>
              <td>使える</td>
              <td>いらない</td>
            </tr>
          </tbody>
        </table>
        <p>
          作ったモデルを素材の売り場で売ることも、公式の案内では認められています。無料版で作った物なら、商品の説明に名前の表示を入れます。売り場にも決まりがあるので、出す前に両方を読んでください。人の絵やキャラクターなど、使う許可のない画像から作った物は、どのプランでも商用で使えないことがあります。
        </p>
        <p className="tm-article-source">
          <Official href={links.docs}>プランごとの使ってよい条件</Official>
          <span aria-hidden="true"> ／ </span>
          <Official href={links.selling}>商用で使う時の公式案内（英語）</Official>
          <span aria-hidden="true"> ／ </span>
          <Official href={links.freePlan}>無料プランの案内</Official>
          （{rightsDate}に確認）
        </p>
      </section>

      <section id="fit" aria-labelledby="fit-heading">
        <h2 id="fit-heading">無料版が向く人・向かない人</h2>
        <div className="tm-fit">
          <div>
            <h3>向く人</h3>
            <p>形を何案か試したい人には、無料版が向いています。</p>
          </div>
          <div data-tone="no">
            <h3>向かない人</h3>
            <p>
              色や模様が付いたモデルをそのまま持ち帰りたい人には、無料版は向きません。そうしたモデルを保存できるProは、通常月額20米ドルです。
            </p>
          </div>
        </div>
      </section>

      <section id="estimate" aria-labelledby="estimate-heading">
        <h2 id="estimate-heading">作り直す回数から見積もる</h2>
        <p>
          Meshyでは、生成のたびに「クレジット」という利用枠を使います。ブラウザーでMeshy 6 Liteを使い、形だけを作る場合は1回10クレジットです。無料版は毎月100クレジット、Proは毎月1,000クレジットあります。
        </p>
        <MeshyEstimator {...quota} checkedDate={checkedDate} />
        <table>
          <thead>
            <tr>
              <th scope="col"><span className="tm-ph">1個に使う</span><span className="tm-ph">生成回数</span></th>
              <th scope="col" className="tm-num">無料<small>月0ドル</small></th>
              <th scope="col" className="tm-num">Pro<small>通常月20米ドル</small></th>
            </tr>
          </thead>
          <tbody>
            {estimates.map(({ tries, free, pro }) => (
              <tr key={tries}>
                <th scope="row">{tries}回ずつ</th>
                <td className="tm-num">{free}個分</td>
                <td className="tm-num">{pro}個分</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          毎月の枠を「1回10クレジット × 1個に使う回数」で割り、端数を切り捨てました。すべての回で10クレジットを使い、ほかの機能には枠を使わない場合の見積もりです。無料版は対象モデルを各1回保存する前提で、保存枠の月10回も上限です。仕上がりや採用数は、作りたい形や手直しの量で変わります。
        </p>
        <PricingSources />
      </section>

      <section id="before" aria-labelledby="before-heading">
        <h2 id="before-heading">料金を払う前に、保存と使い方を押さえる</h2>

        <h3>無料枠は翌月に持ち越せません</h3>
        <p>
          生成枠と保存枠は、毎月1日の日本時間午前9時に切り替わります。無料で保存できるのは、Meshy 6 Liteで作った、テクスチャ（表面の色や模様の画像）が付いていないモデルです。
        </p>
        <p className="tm-article-source">
          <Official href={links.freePlan}>Meshy公式の無料プラン案内</Official>（{rightsDate}に確認）
        </p>

        <h3>Proの通常月額は20米ドルです</h3>
        <p>
          モデルのダウンロード回数に上限はありません。料金表には、1つの作業につき4回分の無料のやり直し枠も記載されています。色や模様を付ける操作などにも枠を使うので、上の表は形だけを作る場合に使ってください。支払う前に画面の通貨、合計額、更新時の料金を見ましょう。
        </p>
        <PricingSources />

        <h3>名前の表示がいらない形で使いたい時</h3>
        <p>
          有料プランの間に作ったモデルは、Meshyの名前を表示せずに使えます。無料版で作った物の条件は、<a href="#commercial" className="tm-link">無料版は商用で使えるか</a>にまとめました。
        </p>
      </section>

      <section id="mistakes" aria-labelledby="mistakes-heading">
        <h2 id="mistakes-heading">よくあるつまずき</h2>
        <ol className="tm-steps">
          <li>
            <h3>保存できるかを最後まで見ない</h3>
            <p>無料版で手元に残したいなら、最初の1個で、Meshy 6 Liteを選んでいるか、色や模様を付ける前に保存できるかを確かめます。</p>
          </li>
          <li>
            <h3>1回で採用できる前提で数える</h3>
            <p>輪郭が分かりにくいときは、同じ指示で何度も作る前に、「取っ手を一つにする」「底を平らにする」のように、直したい点を一つだけ決めます。見た目の良し悪しにかかわらず、枠を使った回は見積もりに含めます。</p>
          </li>
          <li>
            <h3>正面だけ見て使い始める</h3>
            <p>横と裏からも形を見て、置きたい場所に入る大きさかを確かめます。寸法ぴったりの部品や、そのまま使える完成品が必要なら、生成後の調整も見込んでください。</p>
          </li>
        </ol>
      </section>

      <section id="next" aria-labelledby="next-heading">
        <h2 id="next-heading">まず、手元に残したい小物を一つ決める</h2>
        <p>
          たとえば「ふたが閉じた無地の収納箱。正面に小さな取っ手が一つ」。横からの厚みと底の平らさを見て、色なしの形で足りるかを判断します。形で足りるなら無料版から。色付きの状態で保存したいと決まったら、Proの料金と条件を見てください。
        </p>
        <p>
          <Official href={links.pricing} row>Meshy公式でプランを確認する</Official>
        </p>
        <p>
          <Link href="/tools#3d" className="tm-link tm-link-row">3D素材の候補を同じ課題で比べる</Link>
        </p>
      </section>

      <p className="tm-article-official tm-article-source tm-article-tail">
        この記事の構成と下書きに生成AIを使用しました。料金と利用条件は公式の案内を参照しています。
      </p>
    </main>
  );
}
