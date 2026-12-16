import {VoiceLab,Film} from "@/components/StudioLab";
import { ReferralClickTracker } from "@/components/ReferralClickTracker";
import type { Metadata } from "next";
import { ExternalLink } from "@/components/ExternalLink";
import { elevenLabsReview } from "@/data/elevenLabsReview";

const { checkedDate, plans, sample, exampleVideo } = elevenLabsReview;
const { starter, creator, pro } = plans;
const number = new Intl.NumberFormat("ja-JP");
const linkClass = "font-semibold text-teal-800 underline underline-offset-4";

// /go counts the click before it opens the official page.
function CountedLink({ code, children }: { code: string; children: string }) {
  return (
    <a href={`/go/${code}`} target="_blank" rel="noopener noreferrer nofollow" className={linkClass}>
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
    <main className="mx-auto max-w-3xl space-y-10 px-5 py-10 leading-7 text-stone-700 sm:px-8 sm:py-14">
      <header className="space-y-4 border-b border-stone-200 pb-6">
        <h1 className="text-2xl font-semibold leading-tight text-stone-950 sm:text-4xl">
          {titleParts.map((part) => (
            <span key={part} className="inline-block">{part}</span>
          ))}
        </h1>
        <p className="border-l-4 border-teal-800 bg-teal-50 px-4 py-3 text-sm leading-6 text-stone-900">
          <strong>広告</strong>　{elevenLabsReview.referral.disclosure}
        </p>
        <p className="text-base leading-8 sm:text-lg">
          5分くらいの英語の解説動画なら、台本は1本あたり約{number.format(roundedAverageCharacters)}字です。月{starter.monthlyPrice}ドルの Starter で約{videosPerMonth(starter.monthlyCharacters)}本、月{creator.monthlyPrice}ドルの Creator で約{videosPerMonth(creator.monthlyCharacters)}本、月{pro.monthlyPrice}ドルの Pro で約{videosPerMonth(pro.monthlyCharacters)}本作れます。{sample.period}に公開した{sample.videoCount}本を測った目安です。
        </p>
        <Film id={exampleVideo.id} title={exampleVideo.title} excerpt={exampleVideo.excerpt} />
      </header>
      <VoiceLab />

      <section className="space-y-3" aria-labelledby="plans-heading">
        <h2 id="plans-heading" className="text-2xl font-semibold text-stone-950">プラン別の料金と作れる本数</h2>
        <table className="w-full border-y border-stone-200 text-left text-sm leading-5 tabular-nums sm:text-base">
          <thead className="bg-stone-50 text-stone-950">
            <tr>
              <th scope="col" className="px-2 py-2 sm:px-4">プラン</th>
              <th scope="col" className="px-2 py-2 text-right sm:px-4">月額<span className="block text-xs"><span className="inline-block">米ドル・</span><span className="inline-block">税別</span></span></th>
              <th scope="col" className="px-2 py-2 text-right sm:px-4"><span className="inline-block">毎月の</span><span className="inline-block">字数</span></th>
              <th scope="col" className="px-2 py-2 text-right sm:px-4"><span className="inline-block">本数の</span><span className="inline-block">目安</span></th>
              <th scope="col" className="px-2 py-2 text-center sm:px-4">商用利用</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(plans).map(({ name, monthlyPrice, monthlyCharacters, commercialUse }) => (
              <tr key={name} className="border-t border-stone-200">
                <th scope="row" className="px-2 py-2 font-medium sm:px-4">{name}</th>
                <td className="px-2 py-2 text-right sm:px-4">${monthlyPrice}</td>
                <td className="px-2 py-2 text-right whitespace-nowrap sm:px-4">{number.format(monthlyCharacters)}字</td>
                <td className="px-2 py-2 text-right whitespace-nowrap sm:px-4">約{videosPerMonth(monthlyCharacters)}本</td>
                <td className="px-2 py-2 text-center sm:px-4">{commercialUse}</td>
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
        <p className="text-sm">
          <CountedLink code="elevenlabs-official-pricing">公式の料金表</CountedLink>
          <span aria-hidden="true"> ／ </span>
          <CountedLink code="elevenlabs-official-terms">公式の商用利用条件</CountedLink>
          （{checkedDate}に確認）
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="text-2xl font-semibold text-stone-950">英語ナレーションを作る手順</h2>
        <ol className="list-decimal space-y-3 pl-6 marker:font-semibold">
          <li>
            <h3 className="font-semibold text-stone-950">台本を分ける</h3>
            <p>
              1本を25くらいの短いまとまりに分け、それぞれ音声を作って保存しました。11月30日に動画制作が途中で止まったときは、保存した音声を使えたので、新しく作ったのは台本{number.format(sample.longestScriptCharacters)}字のうち193字分だけでした。
            </p>
          </li>
          <li>
            <h3 className="font-semibold text-stone-950">声を選ぶ</h3>
            <p>声の一覧から Brian を選びました。モデルは Eleven v4 です。</p>
          </li>
          <li>
            <h3 className="font-semibold text-stone-950">速さを決める</h3>
            <p>速さは1.0（標準）のままにしました。</p>
          </li>
          <li>
            <h3 className="font-semibold text-stone-950">読み間違いを確かめる</h3>
            <p>{sample.videoCount}本では、直しが必要な読み間違いの記録はありませんでした。</p>
          </li>
          <li>
            <h3 className="font-semibold text-stone-950">書き出しで最後の無音を確かめる</h3>
            <p>
              11月21日の動画は、最後の一文の後ろに0.5秒の無音が残っていました。動画編集で末尾を詰めて直したので、音声の作り直しに使った字数は0字でした。
            </p>
          </li>
        </ol>
      </section>

      <section className="space-y-3" aria-labelledby="example-heading">
        <h2 id="example-heading" className="text-2xl font-semibold text-stone-950">実際に作った英語動画</h2>
        <p>
          <ExternalLink href={exampleVideo.url} className={linkClass} medium="tool_review">{exampleVideo.title}</ExternalLink>
          （{exampleVideo.duration}、台本{number.format(exampleVideo.characters)}字）
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="fit-heading">
        <h2 id="fit-heading" className="text-2xl font-semibold text-stone-950">向く人・向かない人・代わりの道具</h2>
        <h3 className="font-semibold text-stone-950">向く人</h3>
        <p>英語の解説動画を月に数本〜20本ほど作り、音声を商用で使いたい人です。</p>
        <h3 className="font-semibold text-stone-950">向かない人</h3>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            毎日長い動画を出す人。5分ほどの動画でも毎日1本、月{dailyVideoCount}本なら約{number.format(dailyVideoCharacters)}字になり、Creator の枠を超えます。
          </li>
          <li>動画を月に1本も作らない人。</li>
          <li>無料のまま動画を収益化したい人。</li>
        </ul>
        <h3 className="font-semibold text-stone-950">代わりの道具</h3>
        <p>私たちは日本語のナレーションに Fish Audio を使っています。声の聞き比べはしていません。</p>
      </section>

      <p className="border-t border-stone-200 pt-5">
        <CountedLink code="elevenlabs-official-top">ElevenLabs 公式サイト</CountedLink>
      </p>

      <ReferralClickTracker />
      <aside aria-label="紹介リンク" className="space-y-3 rounded-xl border border-teal-800 bg-teal-50 p-5 text-stone-950">
        <p id="sponsor-info" className="leading-7">
          <strong>広告</strong>　{elevenLabsReview.referral.disclosure}
        </p>
        <a
          href={elevenLabsReview.referral.href}
          rel="sponsored nofollow noopener noreferrer"
          target="_blank"
          aria-describedby="sponsor-info"
          className="inline-block rounded-lg bg-teal-900 px-4 py-3 font-semibold text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
          data-elevenlabs-referral=""
        >
          ElevenLabsを開く（紹介リンク）
        </a>
      </aside>
    </main>
  );
}
