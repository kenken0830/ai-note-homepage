import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { SourceCheckDemo } from "@/components/SourceCheckDemo";
import { sourceCheckKit } from "@/data/storeProducts";

const title = "このお知らせ、公開できますか？ AIの原稿を直す3問";
const description =
  "AIが書いた架空の社内報を、元の資料と見比べて直す無料の3問です。月のまちがい、90％の分母、根拠の無い「前年より上がった」を、採点と理由つきで試せます。登録は要りません。";
const canonical = "/products/source-check-demo";
const english = "/en/products/source-check-demo";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical, languages: { ja: canonical, en: english, "x-default": canonical } },
  openGraph: { title, description, url: canonical, locale: "ja_JP", type: "website" },
  twitter: { title, description },
};

const h2 = "text-xl font-bold leading-snug text-stone-950 sm:text-2xl";

export default function SourceCheckDemoPage() {
  return (
    <main className="tm-shell py-10 sm:py-14">
      <div className="max-w-4xl space-y-12 leading-8 text-stone-700">
        <header className="space-y-4">
          <p className="tm-kicker">無料の練習・全3問・架空の例</p>
          <h1 className="text-[1.75rem] font-bold leading-snug text-stone-950 sm:text-[2.6rem]">
            <span className="tm-ph">このお知らせ、</span>
            <span className="tm-ph">公開できますか？</span>
          </h1>
          <p className="max-w-[41rem] sm:text-lg sm:leading-9">
            あなたは、社内報を最後に確かめる人です。AIが書いた原稿と、元の資料を見比べて、出す前に直す所を選んでください。
          </p>
        </header>

        <SourceCheckDemo locale="ja" />

        <section aria-labelledby="next" className="border-t border-stone-900 pt-8">
          <h2 id="next" className={h2}>
            自分の原稿でも、数字を元の資料と照らすには
          </h2>
          <p className="mt-3 max-w-[41rem]">
            「{sourceCheckKit.name}」は、記事の数字と、出典を写した帳面を照らし合わせるPython用の道具です。合わない所を、行の番号で知らせます。
          </p>
          <p className="mt-3 max-w-[41rem]">
            上の3問は、道具の画面でも、道具が見つけた結果でもありません。分母の取りちがえや、資料に無い話は、道具を使っても人が確かめます。
          </p>
          <div className="mt-5">
            <CtaButton href={sourceCheckKit.page} purpose="product_detail" trackingId="demo_source-check-kit">
              校正キットの中身と値段を見る
            </CtaButton>
          </div>
          <p className="mt-4">
            <Link href="/for-work" className="tm-link tm-link-row">
              職場で使う時の範囲と、社内説明用の1枚<span aria-hidden="true">→</span>
            </Link>
          </p>
          <p className="mt-6 text-sm leading-7 text-stone-600">このページは、AIと一緒に書いています。</p>
        </section>
      </div>
    </main>
  );
}
