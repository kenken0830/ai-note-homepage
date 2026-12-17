import Link from "next/link";
import type { Metadata } from "next";
import { CtaButton } from "@/components/CtaButton";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SiteSearch } from "@/components/SiteSearch";
import {
  aiUseCaseCategories,
  publishedAiUseCases,
} from "@/data/aiUseCaseRegistry";
import { adNotice, hasAd, jobLabel } from "@/data/jobs";
import { guideSearchEntries } from "@/lib/siteIndex";

export const metadata: Metadata = {
  title: "AIでできること",
  description:
    "書く、調べる、整える、学ぶ、考える、作る、伝える、自動化する。やりたいこと別にAI活用の手順、プロンプト、テンプレートを探せる実践辞典です。",
  alternates: { canonical: "/ai-use-cases" },
};

const difficultyLabel = {
  beginner: "はじめて",
  intermediate: "少し応用",
};

const categories = aiUseCaseCategories
  .map((category) => ({
    category,
    items: publishedAiUseCases.filter((item) => item.category === category),
  }))
  .filter((group) => group.items.length > 0);

export default function AiUseCasesPage() {
  return (
    <main>
      <PageHero
        eyebrow="仕事別の手順"
        title="やりたいことから探す、AI活用の実践辞典。"
        description={`会議メモ、メール返信、週報、調査、学習。やりたいことを選ぶと、試す時間の目安、進める手順、そのまま貼れる依頼文、仕上がりの確認ポイントが分かります。公開中の手順は${publishedAiUseCases.length}件です。`}
      />

      <Section className="tm-guides">
        <div className="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SiteSearch
              id="guide-search"
              entries={guideSearchEntries}
              label="手順をキーワードで探す"
              placeholder="例　議事録、週報、学習"
              adNotice={adNotice}
            />
            <nav aria-label="やりたいことの分類" className="mt-7">
              <p className="tm-kicker">やりたいことで絞る</p>
              <ul className="mt-3 flex flex-wrap gap-2 lg:block lg:border-t lg:border-stone-900">
                {categories.map(({ category, items }) => (
                  <li key={category} className="lg:border-b lg:border-stone-200">
                    <a
                      href={`#${category}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-stone-300 bg-white px-3 text-sm font-bold text-stone-950 hover:border-teal-700 hover:text-teal-700 lg:flex lg:justify-between lg:border-0 lg:bg-transparent lg:px-0"
                    >
                      {category}
                      <span className="font-normal text-stone-500">{items.length}件</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div id="published" className="grid scroll-mt-28 gap-12">
            {categories.map(({ category, items }) => (
              <section key={category} id={category} className="scroll-mt-28" aria-labelledby={`cat-${category}`}>
                <h2 id={`cat-${category}`} className="flex items-baseline gap-3 text-[clamp(1.45rem,2.8vw,2rem)] font-bold text-stone-950">
                  {category}
                  <span className="font-sans text-sm font-normal text-stone-500">{items.length}件</span>
                </h2>
                <ul className="tm-index mt-4">
                  {items.map((item) => {
                    const href = `/ai-use-cases/${item.slug}`;
                    const ad = hasAd(href);
                    return (
                      <li key={item.id}>
                        <Link
                          href={href}
                          className="tm-index-row"
                          aria-describedby={ad ? "guides-ad-note" : undefined}
                        >
                          <span className="tm-index-title">
                            {jobLabel(item.title)}
                            {ad ? <sup aria-hidden="true">※</sup> : null}
                          </span>
                          <span className="tm-index-text">{item.description}</span>
                          <span className="tm-index-meta">
                            <span>{difficultyLabel[item.difficulty]}</span>
                            <span>目安 {item.timeToTry}</span>
                            <span className="font-normal">{item.tags.map((tag) => `#${tag}`).join(" ")}</span>
                          </span>
                          <span className="tm-index-arrow" aria-hidden="true">
                            →
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
            <p id="guides-ad-note" className="text-sm leading-7 text-stone-600">
              ※ {adNotice}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold text-stone-950">
              どれから試すか決められないときは
            </h2>
            <p className="mt-3 max-w-[41rem] leading-[1.95] text-stone-600">
              無料スターターキットの基本テンプレートに、いま手元にあるメモを1つ貼って整理してみてください。道具を選ぶ段階なら、分野ごとの比較が使えます。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton href="/free" eventName="free_kit_click" trackingId="use_cases_free_kit">
              無料キットを見る
            </CtaButton>
            <CtaButton href="/tools" variant="secondary" trackingId="use_cases_tools">
              AIツールの比較を見る
            </CtaButton>
          </div>
        </div>
      </Section>
    </main>
  );
}
