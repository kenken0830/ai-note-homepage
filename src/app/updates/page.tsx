import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { CtaButton } from "@/components/CtaButton";
import { ExternalLink } from "@/components/ExternalLink";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { publicUpdates } from "@/data/updates";
import publishedFeed from "@/data/publishedFeed.generated.json";

export const metadata: Metadata = {
  title: "更新情報",
  description:
    `${siteConfig.name}の新着記事、動画、SNS投稿、商品と、サイトの更新履歴をまとめます。`,
  alternates: { canonical: "/updates" },
};

const platformLabels = new Map<string, string>([
  ["note", "note"],
  ["medium", "Medium"],
  ["youtube", "YouTube"],
  ["bluesky", "Bluesky"],
  ["booth", "BOOTH"],
]);

export default function UpdatesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Updates"
        title={`${siteConfig.name}の更新情報`}
        description="新しく公開した記事・動画・商品と、このサイトの更新履歴を確認できます。"
        primaryCta={{ label: "無料キットを見る", href: "/free" }}
        secondaryCta={{ label: "商品一覧へ", href: "/products" }}
      />
      {publishedFeed.length > 0 && (
        <Section>
          <div aria-labelledby="published-feed" className="grid gap-6">
            <h2 id="published-feed" className="text-3xl font-semibold text-stone-950">
              新着
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {publishedFeed.map((item) => (
                <li key={item.url} className="min-w-0 rounded-[8px] border border-stone-200 bg-white p-5">
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-stone-600">
                    <span className="font-semibold">{platformLabels.get(item.platform)}</span>
                    <time dateTime={item.date}>{item.date}</time>
                  </div>
                  <h3 className="mt-2 break-words text-base font-semibold leading-7">
                    <ExternalLink
                      href={item.url}
                      source="updates"
                      medium={item.platform}
                      campaign="published_feed"
                      className="text-stone-950 underline decoration-stone-400 underline-offset-4 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
                    >
                      <span lang={item.platform === "medium" ? "en" : undefined}>{item.title}</span>
                    </ExternalLink>
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr]">
          <SectionHeading
            eyebrow="Changelog"
            title="サイトの更新履歴"
            description="サイト内の機能追加やページの更新を確認できます。"
          />
          <div className="grid gap-5">
            {publicUpdates.map((item) => (
              <article
                key={item.id}
                className="rounded-[8px] border border-stone-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <p className="rounded-[8px] bg-stone-100 px-3 py-2 text-sm font-bold text-stone-600">
                    {item.category}
                  </p>
                  <time className="text-sm text-stone-500" dateTime={item.date}>
                    {item.date}
                  </time>
                </div>
                <h3 className="mt-4 text-2xl font-semibold leading-9 text-stone-950">
                  {item.title}
                </h3>
                <p className="mt-3 leading-8 text-stone-600">{item.description}</p>
                <CtaButton href={item.href} variant="secondary" className="mt-6">
                  関連ページを見る
                </CtaButton>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="soft">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold text-stone-950">
              次に使うなら、無料キットから。
            </h2>
            <p className="mt-3 max-w-2xl leading-8 text-stone-600">
              更新情報を確認したら、無料キットでテンプレートとプロンプトを試せます。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton href="/free">無料キットへ</CtaButton>
            <CtaButton href="/products" variant="secondary">
              利用できる商品を見る
            </CtaButton>
          </div>
        </div>
      </Section>
    </main>
  );
}
