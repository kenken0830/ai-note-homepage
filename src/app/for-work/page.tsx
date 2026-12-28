import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { Facts, KitSteps } from "@/components/KitSteps";
import { siteConfig } from "@/config/site";
import { licenceRows, needRows, notIncluded, refundText, type KitStep } from "@/data/sourceCheckKitPage";
import { bidList, sourceCheckKit, storeCheckedOn } from "@/data/storeProducts";
import { teamOffer, teamOfferOn } from "@/data/teamOffer";
import { CopyUrl, PrintPart } from "./PageTools";
import { TeamQuote } from "./TeamQuote";
import "./for-work.css";

const title = "職場で使う：記事の数字と出典の確認";
const description =
  "社内報やお知らせの数字を、出す前に元の資料と照らす道具です。無料の練習、導入の手順、1人用で使える範囲、支払いと受け取り、印刷できる社内説明用の1枚をまとめました。";
const canonical = "/for-work";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "ja_JP", type: "website" },
  twitter: { title, description },
};

const pageUrl = `${siteConfig.siteUrl}${canonical}`;
const demoUrl = `${siteConfig.siteUrl}${sourceCheckKit.demo}`;

const troubles: [string, string][] = [
  ["元の資料とちがう月や数", "書いた人も、確かめる人も、どの資料を見ればよいか分からない。"],
  ["分母の無い「90％」", "参加した人のうちなのか、答えた人のうちなのかが、読む人に伝わらない。"],
  ["根拠の無い「前年より」", "AIが書いた文に、資料に無い比べ方が混ざる。"],
];

const steps: KitStep[] = [
  { title: "無料の3問で、仕事に合うかを見る", text: "登録は要りません。同僚にも、URLを送るだけで試してもらえます。" },
  { title: "会社のパソコンに入れてよいかを確かめる", text: "PythonとPillowが要ります。ソフトを入れる時の、社内の決まりを見てください。" },
  { title: "使う人を決めて買う", text: "BOOTHで支払い、ZIPを受け取ります。1つで使えるのは、買った人1人です。" },
  { title: "付いている見本で動かす", text: "まちがいを12か所入れた見本を点検し、一覧が出るかを見ます。" },
  { title: "次に出す1本で試す", text: "使う数字と出典を帳面に書いて、記事と照らします。最後に人が読むのは、今までと同じです。" },
];

const sheetRows: [string, string][] = [
  ["使う場面", "社内報、お知らせ、記事の数字を、出す前に元の資料と照らす時"],
  ["する事", "記事の数字と、出典を写した帳面を照らし、合わない所を行の番号で知らせる"],
  ["しない事", "記事が正しいかの判定、出典探し、サイトへの投稿。最後の確認は人が行う"],
  ["必要な環境", "Python。図と「出してよい」の表示にはPillowも要る（どちらも別に入れる）。確かめたのはWindows 11とPython 3.11"],
  ["データの扱い", "数字の照合はパソコンの中で行う。出典を確かめる機能は、帳面のリンク先を開く。AIは無くても使える"],
  ["値段", `1人用 ${sourceCheckKit.price}（${storeCheckedOn}にBOOTHで確認）`],
  ["使える範囲", "買った人1人。その人のパソコンなら何台でも。仕事に使える。2人以上で使う時は、使う人の数だけ買う"],
  ["できない事", "キットのファイルを配る、売る、公開する、教材に入れる"],
  ["支払いと受け取り", "どちらもBOOTHの中で行う。ZIPをダウンロードする"],
  ["返金", refundText],
  ["買う前の確認", "会社のパソコンにPythonを入れてよいか。経費に必要な書類がBOOTHで出せるか"],
];

const h2 = "text-xl font-bold leading-snug text-stone-950 sm:text-2xl";
const lead = "mt-3 max-w-[41rem]";

export default function ForWorkPage() {
  return (
    <main className="tm-shell py-10 sm:py-14">
      <noscript>
        <style>{".fw-js{display:none!important}"}</style>
      </noscript>
      <div className="fw max-w-4xl space-y-12 leading-8 text-stone-700">
        <header className="space-y-4">
          <p className="tm-kicker">職場で使う</p>
          <h1 className="text-[1.75rem] font-bold leading-snug text-stone-950 sm:text-[2.6rem]">
            <span className="tm-ph">社内報やお知らせの数字を、</span>
            <span className="tm-ph">出す前に資料と照らす</span>
          </h1>
          <p className="max-w-[41rem] sm:text-lg sm:leading-9">
            「記事の校正キット」を仕事で使う人のためのページです。試す、社内で説明する、買うまでを、ここにある物だけで進められます。
          </p>
          <div className="flex flex-wrap gap-3">
            <CtaButton href={sourceCheckKit.demo} purpose="product_demo" trackingId="for_work_demo">
              無料の3問を試す
            </CtaButton>
            <a
              href="#sheet"
              className="inline-flex min-h-12 items-center border border-stone-900 bg-white px-5 py-3 text-sm font-bold text-stone-950 hover:border-teal-700 hover:text-teal-700"
            >
              社内説明用の1枚を見る
            </a>
          </div>
        </header>

        <section aria-labelledby="trouble">
          <h2 id="trouble" className={h2}>こんな困り事に</h2>
          <Facts rows={troubles} />
          <p className={lead}>
            道具で見つけやすいのは、1つ目の「資料とちがう数」です。分母の取りちがえや、資料に無い話は、帳面を見ながら人が確かめます。
          </p>
          <p className="mt-3">
            <Link href={sourceCheckKit.page} className="tm-link tm-link-row">
              完成例と、入っている物を見る<span aria-hidden="true">→</span>
            </Link>
          </p>
        </section>

        <section aria-labelledby="start">
          <h2 id="start" className={h2}>導入の手順</h2>
          <KitSteps steps={steps} />
        </section>

        <section aria-labelledby="need">
          <h2 id="need" className={h2}>必要な環境</h2>
          <Facts rows={needRows} />
        </section>

        <section aria-labelledby="range">
          <h2 id="range" className={h2}>いま売っているのは、1人用です</h2>
          <p className={lead}>1人の仕事には、そのまま使えます。何人かで使う時は、使う人の数だけ要ります。</p>
          <Facts rows={licenceRows} />
        </section>

        <section aria-labelledby="pay">
          <h2 id="pay" className={h2}>支払いと受け取り</h2>
          <p className={lead}>
            どちらもBOOTHの中で行います。選べる支払い方法は、
            <a href="https://booth.pm/payment" className="tm-link">BOOTHの案内</a>
            にあります。領収書やインボイスが要る時は、出せるかどうかを、買う前にBOOTHのヘルプで見てください。このページでは確かめていません。
          </p>
          <p className="mt-4">
            <b className="text-lg text-stone-950">{sourceCheckKit.price}</b>
            <span className="ml-3 text-sm text-stone-600">1人用。{storeCheckedOn}に確認</span>
          </p>
          <div className="mt-4">
            <CtaButton href={sourceCheckKit.hrefFromWork} purpose="product_purchase" trackingId="for_work_buy">
              1人用をBOOTHで買う
            </CtaButton>
          </div>
          <p className="mt-4 max-w-[41rem]">{refundText}</p>
        </section>

        <section aria-labelledby="out">
          <h2 id="out" className={h2}>対象外</h2>
          <ul className="mt-4 list-disc space-y-1 pl-5">
            {notIncluded.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sheet" id="sheet-part">
          <div className="fw-around">
            <h2 id="sheet" className={`${h2} scroll-mt-24`}>社内説明用の1枚</h2>
            <p className={lead}>
              印刷して回すか、URLを送ってください。下の枠の中だけを、A4の1枚に印刷します。
            </p>
            <div className="mb-5 mt-4 flex flex-wrap items-center gap-4">
              <PrintPart target="sheet">この1枚を印刷</PrintPart>
              <CopyUrl url={pageUrl} />
            </div>
          </div>
          <div className="fw-sheet">
            <p className="text-lg font-bold text-stone-950">{sourceCheckKit.name}（1人用）</p>
            <Facts rows={sheetRows} />
            <p className="mt-4 break-words text-sm leading-7">
              無料の練習（架空の例）　{demoUrl}
              <br />
              くわしい説明と購入先　{pageUrl}
            </p>
          </div>
        </section>

        {teamOfferOn ? (
          <section aria-labelledby="team" id="quote-part">
            <div className="fw-around">
              <h2 id="team" className={h2}>複数人で使う時の値段（案）</h2>
              <Facts
                rows={teamOffer.tiers.map(({ seats, total }): [string, string] => [
                  `${seats}人`,
                  `${total.toLocaleString("ja-JP")}円`,
                ])}
              />
            </div>
            <TeamQuote {...teamOffer} product={sourceCheckKit.name} />
          </section>
        ) : null}

        <section aria-labelledby="other" className="border-t border-stone-900 pt-8">
          <h2 id="other" className={h2}>仕事で使うほかの物</h2>
          <p className={lead}>
            国の入札に参加する会社には、「{bidList.name}」があります。こちらは、買った事業者の中なら複数人で使えます。
          </p>
          <p className="mt-3">
            <Link href="/products#company" className="tm-link tm-link-row">
              入札準備表の中身と値段を見る<span aria-hidden="true">→</span>
            </Link>
          </p>
          <p className="mt-6 text-sm leading-7 text-stone-600">このページは、AIと一緒に書いています。</p>
        </section>
      </div>
    </main>
  );
}
