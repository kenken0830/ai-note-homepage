import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { Facts, KitSteps } from "@/components/KitSteps";
import { included, kitFaq, licenceRows, lookSteps, needRows, notIncluded, useSteps } from "@/data/sourceCheckKitPage";
import { sourceCheckKit, storeCheckedOn } from "@/data/storeProducts";

const title = "記事の数字と出典を照合する校正キット";
const description =
  "記事の数字と、出典を写した帳面を照らし、合わない所を行の番号で知らせるPython用の道具です。完成例、手順、必要な環境、入っている物と対象外、1人用2,980円の範囲をまとめました。";
const canonical = "/products/source-check-kit";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "ja_JP", type: "website" },
  twitter: { title, description },
};

const h2 = "text-xl font-bold leading-snug text-stone-950 sm:text-2xl";
const h3 = "mt-6 text-lg font-bold text-stone-950";

export default function SourceCheckKitPage() {
  return (
    <main className="tm-shell py-10 sm:py-14">
      <div className="max-w-4xl space-y-12 leading-8 text-stone-700">
        <header className="space-y-4">
          <p className="tm-kicker">記事を書く人の校正キット</p>
          <h1 className="text-[1.75rem] font-bold leading-snug text-stone-950 sm:text-[2.6rem]">
            <span className="tm-ph">「この数字、</span>
            <span className="tm-ph">どの資料にあった？」を</span>
            <span className="tm-ph">行の番号で探す</span>
          </h1>
          <p className="max-w-[41rem] sm:text-lg sm:leading-9">
            記事の数字と、出典を写した帳面を照らし合わせ、合わない所を知らせる道具です。最後に読んで決めるのは、人です。
          </p>
          <p>
            <b className="text-xl text-stone-950">{sourceCheckKit.price}</b>
            <span className="ml-3 text-sm text-stone-600">1人用。{storeCheckedOn}に確認</span>
          </p>
          <div>
            <CtaButton href={sourceCheckKit.hrefFromPage} purpose="product_purchase" trackingId="kit_page_top">
              BOOTHで買う
            </CtaButton>
          </div>
          <ul>
            <li>
              <Link href={sourceCheckKit.demo} className="tm-link tm-link-row">
                買う前に、AIの原稿を直す3問を試す（無料）<span aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <Link href="/for-work" className="tm-link tm-link-row">
                職場で使う時はこちら<span aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>
        </header>

        <section aria-labelledby="example">
          <h2 id="example" className={h2}>完成例</h2>
          <p className="mt-3 max-w-[41rem]">
            どれも、キットに付いている見本「2027年の祝日」の本物の画面と絵です。買った人の記事ではありません。
          </p>
          <figure className="mt-5">
            <picture className="block border border-stone-200 bg-white">
              <source media="(min-width: 640px)" srcSet="/products/check-line6-l.webp" width={1720} height={324} />
              <img
                src="/products/check-line6-s.webp"
                width={780}
                height={582}
                alt="点検の画面。帳面の6行目が赤くなり、値の4月が、短い写しの中に無いと出ている"
                className="h-auto w-full"
              />
            </picture>
            <figcaption className="mt-2 text-sm leading-7 text-stone-600">
              ずれを見つけた所。資料の写しは2月、帳面の値は4月。
              <Link href={sourceCheckKit.sample.href} className="tm-link">直すまでを順に見る</Link>
            </figcaption>
          </figure>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <figure>
              <Image
                src="/products/kit-sample-cover.webp"
                width={1280}
                height={670}
                sizes="(min-width: 640px) 430px, 90vw"
                alt="見本の表紙。「日曜に重なって消える祝日はある？」の題と、月ごとの休みの数を表す点"
                className="h-auto w-full border border-stone-200"
              />
              <figcaption className="mt-2 text-sm leading-7 text-stone-600">記事の題と数字から描いた表紙</figcaption>
            </figure>
            <figure>
              <Image
                src="/products/kit-sample-months.webp"
                width={1280}
                height={672}
                sizes="(min-width: 640px) 430px, 90vw"
                alt="見本の図。2027年の月ごとの休みの数を並べた横の棒グラフ"
                className="h-auto w-full border border-stone-200"
              />
              <figcaption className="mt-2 text-sm leading-7 text-stone-600">帳面の日付を数えて描いた図</figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="steps">
          <h2 id="steps" className={h2}>手順</h2>
          <h3 className={h3}>見本を見るだけなら（Pythonは要りません）</h3>
          <KitSteps steps={lookSteps} />
          <h3 className={h3}>自分の原稿を調べる時（Windowsの例）</h3>
          <KitSteps steps={useSteps} />
        </section>

        <section aria-labelledby="need">
          <h2 id="need" className={h2}>必要な環境</h2>
          <Facts rows={needRows} />
        </section>

        <section aria-labelledby="contents">
          <h2 id="contents" className={h2}>入っている物と、対象外</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-bold text-stone-950">入っている物</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {included.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-stone-950">入っていない物、しない事</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {notIncluded.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="licence">
          <h2 id="licence" className={h2}>1人用で使える範囲</h2>
          <Facts rows={licenceRows} />
        </section>

        <section aria-labelledby="faq">
          <h2 id="faq" className={h2}>よくある質問</h2>
          <div className="mt-4 border-t border-stone-900">
            {kitFaq.map(({ q, a }) => (
              <details key={q} className="border-b border-stone-200">
                <summary className="cursor-pointer py-3 font-bold text-stone-950">{q}</summary>
                <p className="max-w-[41rem] pb-4">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="buy" className="border-t border-stone-900 pt-8">
          <h2 id="buy" className={h2}>支払いと受け取りは、BOOTHで</h2>
          <p className="mt-3 max-w-[41rem]">
            ボタンを押すと、BOOTHの商品ページへ移ります。支払いも、ZIPの受け取りもBOOTHの中で行います。このサイトでは、支払いの情報を受け取りません。値段と中身は、買う前にBOOTHの画面でもう一度見てください。
          </p>
          <p className="mt-4">
            <b className="text-lg text-stone-950">{sourceCheckKit.price}</b>
            <span className="ml-3 text-sm text-stone-600">1人用。複数人で使う時は人数分</span>
          </p>
          <div className="mt-4">
            <CtaButton href={sourceCheckKit.hrefFromPage} purpose="product_purchase" trackingId="kit_page_bottom">
              BOOTHで買う
            </CtaButton>
          </div>
          <p className="mt-8 text-sm leading-7 text-stone-600">
            道具と手順書、見本はAI（Claude Code）を使って作りました。このページも、AIと一緒に書いています。
          </p>
        </section>
      </div>
    </main>
  );
}
