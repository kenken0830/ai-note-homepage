import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { JobIndex } from "@/components/JobIndex";
import { PageHero } from "@/components/PageHero";
import { RelatedDestinations } from "@/components/RelatedDestinations";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";
import { comparisonGuides } from "@/data/comparisonGuides";
import { adNotice, guideJobs, hasAd, readerNeeds, starterGuideSlugs } from "@/data/jobs";

export const metadata: Metadata = {
  title: "はじめてのAIノート導入",
  description:
    "やりたいことからAI活用を探し、無料スターターキット、AIでできること、ガイド、買い切り商品へ進む初心者向けページです。",
  alternates: { canonical: "/start" },
};

const steps = [
  {
    title: "いま片づけたい仕事を一つ選ぶ",
    text: "会議メモ、メール返信、週報など、手元に実際にある仕事から選びます。",
  },
  {
    title: "手順ページの依頼文を、例のまま試す",
    text: "各ページに、準備するもの、コピーして使う依頼文、入力例と出力例があります。まず例のまま動かして、出てくる形を確かめます。",
  },
  {
    title: "自分の素材に置き換えて、点検する",
    text: "名前、日付、数字は元の資料と照らし合わせます。各ページの「出力を確認するポイント」と「よくある失敗」を点検表として使えます。",
  },
  {
    title: "うまくいった依頼文と判断を、1枚に残す",
    text: "無料キットの基本テンプレートに、目的、入力、依頼文、自分の判断を残すと、次回は同じ手順をすぐ繰り返せます。",
  },
  {
    title: "道具を選ぶ段階になったら、同じ課題で比べる",
    text: `ナレーション、文字起こし、動画など${comparisonGuides.length}分野について、候補ごとの向いている作業、料金・利用枠、見落としやすい点を並べています。`,
  },
];

const starterGuides = guideJobs(starterGuideSlugs);
const needsHaveAd = readerNeeds.some(({ links }) => links.some(({ href }) => hasAd(href)));

export default function StartPage() {
  return (
    <main>
      <PageHero
        eyebrow="使い方の案内"
        title="はじめての方へ"
        description="会議メモや調査など、試したい仕事をひとつ選びます。実践ガイドの手順を読み、無料キットで結果を整理できます。"
        primaryCta={{ label: "AIでできることを見る", href: "/ai-use-cases", trackingId: "start_hero_cases" }}
        secondaryCta={{ label: "無料キットを見る", href: "/free", trackingId: "start_hero_free", eventName: "free_kit_click" }}
      />
      <RelatedDestinations destinations={["tools", "products", "updates"]} placement="start_related" />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="進め方"
            title="最初の5ステップ"
            description="1回目は、手順ページの例をそのまま動かすところまでで十分です。自分の仕事に当てはめるのは2回目からにします。"
          />
          <ol className="tm-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <p className="tm-steps-title">{step.title}</p>
                <p className="tm-steps-text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="最初の一本"
              title="迷ったら、この3つから"
              description={`公開中の手順は${publishedAiUseCases.length}本あります。はじめての方には、素材が手元にあり、結果をすぐ確かめられる次の3本が向いています。`}
            />
            <p className="mt-4">
              <Link href="/ai-use-cases" className="tm-link tm-link-row">
                すべての手順を仕事別に探す<span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
          <div>
            <JobIndex items={starterGuides} noteId="start-guides-ad-note" placement="start_first_guides" />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="目的別の入口"
            title="こんなときは、ここを開く"
            description="知りたいことに合わせて、開くページを選べます。"
          />
          <div>
            <dl className="tm-facts">
              {readerNeeds.map(({ need, links }) => (
                <div key={need}>
                  <dt>{need}</dt>
                  <dd>
                    <ul className="grid gap-1">
                      {links.map(({ label, href }) => (
                        <li key={href}>
                          <Link
                            href={href}
                            className="tm-link tm-link-row"
                            aria-describedby={hasAd(href) ? "start-needs-ad-note" : undefined}
                          >
                            {label}
                            {hasAd(href) ? <sup aria-hidden="true">※</sup> : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
            {needsHaveAd ? (
              <p id="start-needs-ad-note" className="mt-3 text-sm leading-7 text-stone-600">
                ※ {adNotice}
              </p>
            ) : null}
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold text-stone-950">
              記録の型が必要なら、無料キットから
            </h2>
            <p className="mt-3 max-w-[41rem] leading-[1.95] text-stone-600">
              基本テンプレート、コピーして使えるプロンプト10個、1週間の導入ガイド。登録は不要で、ファイルをこのサイト上で開けます。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton href="/free" eventName="free_kit_click" trackingId="start_free_kit">
              無料キットを使う
            </CtaButton>
            <CtaButton href="/works" variant="secondary" trackingId="start_works">
              映像や音楽の作例を見る
            </CtaButton>
          </div>
        </div>
      </Section>
    </main>
  );
}
