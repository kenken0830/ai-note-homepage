import {VoiceLab,Film} from "@/components/StudioLab";
import { ReferralClickTracker } from "@/components/ReferralClickTracker";
import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { elevenLabsReview } from "@/data/elevenLabsReview";

const { checkedDate, plans, sample, exampleVideo } = elevenLabsReview;
const { starter, creator, pro } = plans;
const number = new Intl.NumberFormat("ja-JP");

// /go counts the click before it opens the official page.
function CountedLink({ code, children }: { code: string; children: string }) {
  return (
    <a href={`/go/${code}`} target="_blank" rel="noopener noreferrer nofollow" className="tm-link">
      {children}
    </a>
  );
}

function videosPerMonth(monthlyCharacters: number, charactersPerVideo = sample.averageCharacters) {
  return Math.floor(monthlyCharacters / charactersPerVideo);
}

const titleParts = [
  "ElevenLabsは月いくらで",
  "英語動画を何本作れる？",
  `月${starter.monthlyPrice}ドルで約${videosPerMonth(starter.monthlyCharacters)}本`,
];
const title = titleParts.join("");

const contents = [
  ["fit", "向く人・向かない人"],
  ["listen", "作例の音声を聞く"],
  ["estimate", "必要なプランを試算する"],
  ["plans", "プラン別の料金と本数"],
  ["steps", "ナレーションを作る手順"],
  ["alternative", "代わりの道具"],
] as const;

export const metadata: Metadata = {
  title,
  description: `5分ほどの英語の解説動画を、ElevenLabsで月に何本作れるか。公開した${sample.videoCount}本の台本の字数から、プラン別の料金と本数の目安を紹介します。`,
  alternates: { canonical: "/tools/elevenlabs" },
};

export default function ElevenLabsReviewPage() {
  const roundedAverageCharacters = Math.round(sample.averageCharacters / 100) * 100;
  const dailyVideoCount = 30;
  const dailyVideoCharacters = Math.round(sample.averageCharacters * dailyVideoCount / 1_000) * 1_000;

  return (
    <main className="tm-article">
      <header>
        <p className="tm-kicker">
          <Link href="/tools#voice" className="tm-link-row hover:underline">AIツール比較・ナレーション</Link>
        </p>
        <h1>
          {titleParts.map((part) => (
            <span key={part} className="tm-ph">{part}</span>
          ))}
        </h1>
        <p className="tm-article-ad">
          <strong>広告</strong>　{elevenLabsReview.referral.disclosure}
        </p>
        <p className="tm-article-lead">
          5分くらいの英語の解説動画なら、台本は1本あたり約{number.format(roundedAverageCharacters)}字です。月{starter.monthlyPrice}ドルの Starter で約{videosPerMonth(starter.monthlyCharacters)}本、月{creator.monthlyPrice}ドルの Creator で約{videosPerMonth(creator.monthlyCharacters)}本、月{pro.monthlyPrice}ドルの Pro で約{videosPerMonth(pro.monthlyCharacters)}本作れます。{sample.period}に公開した{sample.videoCount}本を測った目安です。
        </p>
        <dl className="tm-article-meta">
          <div>
            <dt>料金と条件を確かめた日</dt>
            <dd>{checkedDate}（公式の料金表と商用利用条件）</dd>
          </div>
          <div>
            <dt>字数を数えた台本</dt>
            <dd>公開した{sample.videoCount}本（対象期間 {sample.period}）</dd>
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

      <section id="fit" aria-labelledby="fit-heading">
        <h2 id="fit-heading">向く人・向かない人</h2>
        <div className="tm-fit">
          <div>
            <h3>向く人</h3>
            <p>英語の解説動画を月に数本〜20本ほど作り、音声を商用で使いたい人です。</p>
          </div>
          <div data-tone="no">
            <h3>向かない人</h3>
            <ul>
              <li>
                毎日長い動画を出す人。5分ほどの動画でも毎日1本、月{dailyVideoCount}本なら約{number.format(dailyVideoCharacters)}字になり、Creator の枠を超えます。
              </li>
              <li>動画を月に1本も作らない人。</li>
              <li>無料のまま動画を収益化したい人。</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="listen" aria-labelledby="example-heading">
        <h2 id="example-heading">実際に作った英語動画で、声を確かめる</h2>
        <p>
          <ExternalLink href={exampleVideo.url} className="tm-link" medium="tool_review">{exampleVideo.title}</ExternalLink>
          （{exampleVideo.duration}、台本{number.format(exampleVideo.characters)}字）
        </p>
        <div className="mt-4 max-w-[46rem]">
          <Film id={exampleVideo.id} title={exampleVideo.title} excerpt={exampleVideo.excerpt} headingLevel="h3" />
        </div>
      </section>

      <section id="estimate" aria-label="必要なプランの試算">
        <VoiceLab plans={Object.values(plans)} checkedDate={checkedDate} averageCharacters={sample.averageCharacters} />
      </section>

      <section id="plans" aria-labelledby="plans-heading">
        <h2 id="plans-heading">プラン別の料金と作れる本数</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">プラン</th>
              <th scope="col" className="tm-num">月額<small><span className="tm-ph">米ドル・</span><span className="tm-ph">税別</span></small></th>
              <th scope="col" className="tm-num"><span className="tm-ph">毎月の</span><span className="tm-ph">字数</span></th>
              <th scope="col" className="tm-num"><span className="tm-ph">本数の</span><span className="tm-ph">目安</span></th>
              <th scope="col" className="tm-mid"><span className="tm-ph">商用</span><span className="tm-ph">利用</span></th>
            </tr>
          </thead>
          <tbody>
            {Object.values(plans).map(({ name, monthlyPrice, monthlyCharacters, commercialUse }) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td className="tm-num">${monthlyPrice}</td>
                <td className="tm-num">{number.format(monthlyCharacters)}字</td>
                <td className="tm-num">約{videosPerMonth(monthlyCharacters)}本</td>
                <td className="tm-mid">{commercialUse}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Eleven v4 は1字で1クレジットを使います。毎月の字数を、1本の平均{number.format(sample.averageCharacters)}字で割って切り捨てました。字数が多いと作れる本数は減ります。いちばん長い台本（{number.format(sample.longestScriptCharacters)}字）なら
          Starter で{videosPerMonth(starter.monthlyCharacters, sample.longestScriptCharacters)}本です。作り直しに使う字数は入れていません。
        </p>
        <p>有料プランの使い残しは最大2か月繰り越せます。</p>
        <p>
          有料プランで商用利用するには、使う素材の権利を持ち、規約と法律を守る必要があります。ベータ機能は商用利用の対象外です。Free で作った音声を公開する場合は、タイトルに elevenlabs.io か 11.ai を入れます。
        </p>
        <p>値段は変わることがあるので、契約前に公式ページで確かめてください。</p>
        <p className="tm-article-source">
          <CountedLink code="elevenlabs-official-pricing">公式の料金表</CountedLink>
          <span aria-hidden="true"> ／ </span>
          <CountedLink code="elevenlabs-official-terms">公式の商用利用条件</CountedLink>
          （{checkedDate}に確認）
        </p>
      </section>

      <section id="steps" aria-labelledby="steps-heading">
        <h2 id="steps-heading">英語ナレーションを作る手順</h2>
        <ol className="tm-steps">
          <li>
            <h3>台本を分ける</h3>
            <p>
              1本を25くらいの短いまとまりに分け、それぞれ音声を作って保存しました。11月30日に動画制作が途中で止まったときは、保存した音声を使えたので、新しく作ったのは台本{number.format(sample.longestScriptCharacters)}字のうち193字分だけでした。
            </p>
          </li>
          <li>
            <h3>声を選ぶ</h3>
            <p>声の一覧から Brian を選びました。モデルは Eleven v4 です。</p>
          </li>
          <li>
            <h3>速さを決める</h3>
            <p>速さは1.0（標準）のままにしました。</p>
          </li>
          <li>
            <h3>読み間違いを確かめる</h3>
            <p>{sample.videoCount}本では、直しが必要な読み間違いの記録はありませんでした。</p>
          </li>
          <li>
            <h3>書き出しで最後の無音を確かめる</h3>
            <p>
              11月21日の動画は、最後の一文の後ろに0.5秒の無音が残っていました。動画編集で末尾を詰めて直したので、音声の作り直しに使った字数は0字でした。
            </p>
          </li>
        </ol>
      </section>

      <section id="alternative" aria-labelledby="alternative-heading">
        <h2 id="alternative-heading">代わりの道具</h2>
        <p>私たちは日本語のナレーションに Fish Audio を使っています。声の聞き比べはしていません。</p>
        <p>
          <Link href="/tools#voice" className="tm-link tm-link-row">ナレーションの候補を同じ課題で比べる</Link>
        </p>
      </section>

      <p className="tm-article-official">
        <CountedLink code="elevenlabs-official-top">ElevenLabs 公式サイト</CountedLink>
      </p>

      <ReferralClickTracker />
      <aside aria-label="紹介リンク" className="tm-article-referral">
        <p id="sponsor-info">
          <strong>広告</strong>　{elevenLabsReview.referral.disclosure}
        </p>
        <a
          href={elevenLabsReview.referral.href}
          rel="sponsored nofollow noopener noreferrer"
          target="_blank"
          aria-describedby="sponsor-info"
          data-elevenlabs-referral=""
        >
          ElevenLabsを開く（紹介リンク）
        </a>
      </aside>
    </main>
  );
}
