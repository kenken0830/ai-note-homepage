import type { Metadata } from "next";
import Link from "next/link";

import { ExternalLink } from "@/components/ExternalLink";
import { JobIndex } from "@/components/JobIndex";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteSearch } from "@/components/SiteSearch";
import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";
import { publishedContentAssets } from "@/data/contentAssets";
import { adNotice, guideJobs, hasAd, jobLabel, kitCompanionSlugs } from "@/data/jobs";
import { notePosts } from "@/data/notePosts";
import { siteSearchEntries } from "@/lib/siteIndex";
import type { ContentAsset, ContentAssetType } from "@/types/content";

const contentAssetTypeLabels: Record<ContentAssetType, string> = {
  note: "noteの記事",
  manga: "漫画",
  video: "動画",
  template: "テンプレート",
  kit: "無料キット",
  product: "商品",
  workflow: "サイト内の手順",
  prompt: "プロンプト",
};

const priorityOrder: Record<ContentAsset["priority"], number> = {
  high: 0,
  medium: 1,
  low: 2,
};

function compareContentAsset(a: ContentAsset, b: ContentAsset) {
  const p = priorityOrder[a.priority] - priorityOrder[b.priority];
  if (p !== 0) return p;
  if (a.publishedAt && b.publishedAt) {
    return b.publishedAt.localeCompare(a.publishedAt);
  }
  if (a.publishedAt) return -1;
  if (b.publishedAt) return 1;
  return 0;
}

function isExternalUrl(url: string) {
  return /^https?:\/\//.test(url);
}

const dateFormat = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** 公開済みの記事・手順を、テーマ（手順記事のslug）ごとに束ねる。 */
const themes = [...new Set(publishedContentAssets.map((asset) => asset.topicSlug))].map((topicSlug) => {
  const guide = publishedAiUseCases.find((item) => item.slug === topicSlug);
  return {
    topicSlug,
    title: guide ? jobLabel(guide.title) : topicSlug,
    assets: publishedContentAssets
      .filter((asset) => asset.topicSlug === topicSlug && asset.url)
      .sort(compareContentAsset),
  };
});

/** noteの記事は、公開日の新しい順に並べる。 */
const posts = [...notePosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const adNoteId = "library-ad-note";
const kitCompanions = guideJobs(kitCompanionSlugs);
const showsAdNote = posts.some((post) =>
  [
    ...(post.relatedUseCaseSlug ? [`/ai-use-cases/${post.relatedUseCaseSlug}`] : []),
    ...post.relatedPages.map((page) => page.href),
  ].some(hasAd),
);

export const metadata: Metadata = {
  title: "記事ライブラリ",
  description:
    "noteの記事と、サイト内の手順・比較・資料をまとめて探せます。キーワード検索と、テーマ別の一覧があります。",
  alternates: { canonical: "/library" },
};

export default function LibraryPage() {
  return (
    <main>
      <PageHero
        eyebrow="記事と資料の索引"
        title="目的から記事を探す"
        description="会議や週報、作業の記録に役立つ使い方を選べます。キーワードで探すか、下の一覧から開いてください。"
        primaryCta={{ label: "無料キットを見る", href: "/free" }}
        secondaryCta={{ label: "商品一覧へ", href: "/products" }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="サイト内検索"
              title="キーワードで探す"
              description="仕事の名前やツール名を入れると、手順・比較・記事・資料の中から候補を出します。"
            />
            <div className="mt-6">
              <SiteSearch
                id="library-search"
                entries={siteSearchEntries}
                label="探したい言葉"
                placeholder="例　議事録、プロンプト、ナレーション"
                examples={["議事録", "週報", "プロンプト", "比較", "3D", "無料"]}
                adNotice={adNotice}
                fallback={{ href: "/ai-use-cases", label: "手順の一覧から探す" }}
              />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow={`まず読む${kitCompanions.length}本`}
              title="無料キットと合わせて読む手順"
              description="会議メモ、週報、依頼文づくりの手順です。基本テンプレートの「AIへの依頼」に手順ページの依頼文を、「今日の入力」に自分のメモを入れて試せます。"
            />
            <div className="mt-6">
              <JobIndex items={kitCompanions} noteId="library-guides-ad-note" />
            </div>
            <p className="mt-4">
              <Link href="/ai-use-cases" className="tm-link tm-link-row">
                公開中の手順{publishedAiUseCases.length}件をすべて見る
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeading
          eyebrow="noteの記事"
          title="制作で試したことを読む"
          description="試した手順とつまずいた点を、noteに書いています。題名を押すとnoteの記事が別のタブで開きます。関連する手順はこのサイト内で読めます。"
        />
        {posts.length === 0 ? (
          <p className="tm-note mt-8">
            いま掲載しているnoteの記事はありません。
            <Link href="/ai-use-cases" className="tm-link">
              公開中の手順を探す
            </Link>
          </p>
        ) : (
          <>
            <ul className="tm-log mt-8">
              {posts.map((post) => {
                const relatedLinks = [
                  ...(post.relatedUseCaseSlug
                    ? [
                        {
                          label: "この記事の手順をサイト内で読む",
                          href: `/ai-use-cases/${post.relatedUseCaseSlug}`,
                        },
                      ]
                    : []),
                  ...post.relatedPages,
                ]
                  .filter((link, index, all) => all.findIndex((item) => item.href === link.href) === index)
                  .slice(0, 3);

                return (
                  <li key={post.id}>
                    <p className="tm-log-meta">
                      <span>note</span>
                      <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
                    </p>
                    <div>
                      <h3 className="tm-log-title">
                        <ExternalLink
                          href={post.url}
                          source="note"
                          medium="library_note_experiment"
                          trackingLabel="公開済みnoteを読む"
                        >
                          {post.title}
                        </ExternalLink>
                      </h3>
                      <p className="tm-log-text">{post.summary}</p>
                      {relatedLinks.length > 0 ? (
                        <p className="tm-log-links">
                          <span className="tm-log-links-label">関連ページ</span>
                          {relatedLinks.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              className="tm-link"
                              aria-describedby={hasAd(link.href) ? adNoteId : undefined}
                            >
                              {link.label}
                              {hasAd(link.href) ? <sup aria-hidden="true">※</sup> : null}
                            </Link>
                          ))}
                        </p>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
            {showsAdNote ? (
              <p id={adNoteId} className="mt-3 text-sm leading-7 text-stone-600">
                ※ {adNotice}
              </p>
            ) : null}
          </>
        )}
      </Section>

      <Section>
        <SectionHeading
          eyebrow="テーマ別"
          title="同じテーマの記事と手順をまとめて読む"
          description="noteで試したことと、サイト内に整理した手順を、テーマごとに並べています。"
        />
        {themes.length === 0 ? (
          <p className="tm-note mt-8">
            いまテーマ別にまとめている記事はありません。
            <Link href="/works" className="tm-link">
              映像と音楽の作例を見る
            </Link>
          </p>
        ) : (
          <div className="mt-8 grid gap-10">
            {themes.map((theme) => (
              <section key={theme.topicSlug} aria-labelledby={`theme-${theme.topicSlug}`}>
                <h3 id={`theme-${theme.topicSlug}`} className="font-serif text-xl font-bold leading-8 text-stone-950">
                  {theme.title}
                </h3>
                <ul className="tm-log mt-4">
                  {theme.assets.map((asset) => (
                    <li key={asset.id}>
                      <p className="tm-log-meta">
                        <span>{contentAssetTypeLabels[asset.type]}</span>
                        {asset.publishedAt ? (
                          <time dateTime={asset.publishedAt}>{dateFormat.format(new Date(asset.publishedAt))}</time>
                        ) : null}
                      </p>
                      <div>
                        <h4 className="tm-log-title">
                          {asset.url && isExternalUrl(asset.url) ? (
                            <ExternalLink
                              href={asset.url}
                              source={asset.source}
                              medium={`library_content_${asset.type}`}
                              trackingLabel="公開コンテンツを開く"
                            >
                              {asset.title}
                            </ExternalLink>
                          ) : asset.url ? (
                            <Link href={asset.url}>{asset.title}</Link>
                          ) : (
                            asset.title
                          )}
                        </h4>
                        <p className="tm-log-text">{asset.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </Section>
    </main>
  );
}
