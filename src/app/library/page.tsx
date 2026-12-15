import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/Badge";
import { ExternalLink } from "@/components/ExternalLink";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import {publishedAiUseCases} from "@/data/aiUseCaseRegistry";
import { publishedContentAssets } from "@/data/contentAssets";
import { notePosts } from "@/data/notePosts";
import type { ContentAsset, ContentAssetType } from "@/types/content";

const contentAssetTypeLabels: Record<ContentAssetType, string> = {
  note: "note",
  manga: "漫画",
  video: "動画",
  template: "テンプレ",
  kit: "無料キット",
  product: "商品",
  workflow: "ワークフロー",
  prompt: "プロンプト",
};

const statusOrder: Record<ContentAsset["status"], number> = {
  published: 0,
  planned: 1,
  draft: 2,
};

const priorityOrder: Record<ContentAsset["priority"], number> = {
  high: 0,
  medium: 1,
  low: 2,
};

function compareContentAsset(a: ContentAsset, b: ContentAsset) {
  const s = statusOrder[a.status] - statusOrder[b.status];
  if (s !== 0) return s;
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

export const metadata: Metadata = {
  title: "記事ライブラリ",
  description:
    "note、Zenn、Medium、自サイト記事を横断して、会議や週報に使える手順を探せます。",
  alternates: { canonical: "/library" },
};

export default function LibraryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Library"
        title="目的から記事を探す"
        description="会議や週報、作業の記録に役立つ使い方を選べます。"
        primaryCta={{ label: "無料キットを見る", href: "/free" }}
        secondaryCta={{ label: "商品一覧へ", href: "/products" }}
      />
      <Section>
        
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {publishedAiUseCases.filter(a=>["meeting-notes-to-minutes","make-weekly-report","make-prompt-template"].includes(a.slug)).map(a=><a key={a.slug} className="underline text-teal-800" href={"/ai-use-cases/"+a.slug}>{a.title}</a>)}
        </div>
      </Section>
      <Section tone="soft">
        <div className="mb-8 max-w-3xl">
          <Badge tone="stone">note実験ログ</Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-normal text-stone-950">
            制作で試したことを読む
          </h2>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            試した手順とつまずいた点を、関連するガイドと合わせて読めます。
          </p>
        </div>
        {notePosts.length === 0 ? (
          <div className="rounded-[8px] border border-dashed border-stone-300 bg-white p-6 text-sm leading-7 text-stone-600">
            <Link href="/ai-use-cases">公開中の実践ガイドを探す</Link>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {notePosts.map((post) => {
              const relatedLinks = [
                ...(post.relatedUseCaseSlug
                  ? [
                      {
                        label: "関連AIユースケースを見る",
                        href: `/ai-use-cases/${post.relatedUseCaseSlug}`,
                      },
                    ]
                  : []),
                ...post.relatedPages,
              ].slice(0, 3);

              return (
                <article
                  key={post.id}
                  className="flex h-full flex-col justify-between rounded-[8px] border border-stone-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>note</Badge>
                      
                    </div>
                    <time className="mt-4 block text-sm text-stone-500" dateTime={post.publishedAt}>
                      {new Intl.DateTimeFormat("ja-JP", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      }).format(new Date(post.publishedAt))}
                    </time>
                    <h3 className="mt-3 text-xl font-semibold leading-8 text-stone-950">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-stone-600">{post.summary}</p>
                    
                    <div className="mt-5 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span key={tag} className="text-xs font-bold text-teal-700">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    {relatedLinks.length > 0 ? (
                      <div className="mt-5 border-t border-stone-200 pt-4">
                        <p className="text-xs font-bold text-stone-500">関連ページ</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {relatedLinks.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              className="rounded-[8px] border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-700 hover:border-teal-300 hover:text-teal-800"
                            >
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                  <div className="mt-6 text-sm font-bold">
                    <ExternalLink
                      href={post.url}
                      source="note"
                      medium="library_note_experiment"
                      className="text-teal-700 hover:text-teal-900"
                    >
                      公開済みnoteを読む
                    </ExternalLink>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Section>
      <Section>
        <div className="mb-8 max-w-3xl">
          <Badge tone="stone">テーマ別</Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-normal text-stone-950">
            記事と作品を一緒に探す
          </h2>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            気になるテーマを選んで、記事や作例を開いてみてください。
          </p>
        </div>
        {publishedContentAssets.length === 0 ? (
          <div className="rounded-[8px] border border-dashed border-stone-300 bg-white p-6 text-sm leading-7 text-stone-600">
            <Link href="/works">映像と音楽の作例を見る</Link>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[...publishedContentAssets].sort(compareContentAsset).map((asset) => {
              const isPublished = asset.status === "published";
              const showAsLink = isPublished && Boolean(asset.url);
              const external =
                showAsLink && asset.url ? isExternalUrl(asset.url) : false;
              return (
                <article
                  key={asset.id}
                  className="flex h-full flex-col justify-between rounded-[8px] border border-stone-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{contentAssetTypeLabels[asset.type]}</Badge>
                      <Badge tone={isPublished ? "dark" : "stone"}>
                        {isPublished
                          ? "公開済み"
                          : asset.status === "planned"
                            ? "準備中"
                            : "下書き"}
                      </Badge>
                    </div>
                    {asset.publishedAt ? (
                      <time
                        className="mt-4 block text-sm text-stone-500"
                        dateTime={asset.publishedAt}
                      >
                        {new Intl.DateTimeFormat("ja-JP", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }).format(new Date(asset.publishedAt))}
                      </time>
                    ) : null}
                    <h3 className="mt-3 text-xl font-semibold leading-8 text-stone-950">
                      {asset.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-stone-600">
                      {asset.description}
                    </p>
                    <div className="mt-4 text-xs font-bold text-stone-500">
                      テーマ:{" "}
                      <Link
                        href={`/ai-use-cases/${asset.topicSlug}`}
                        className="text-teal-700 hover:text-teal-900"
                      >
                        関連する手順を見る
                      </Link>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {asset.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-bold text-teal-700"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 text-sm font-bold">
                    {showAsLink && asset.url ? (
                      external ? (
                        <ExternalLink
                          href={asset.url}
                          source={asset.source}
                          medium={`library_content_${asset.type}`}
                          className="text-teal-700 hover:text-teal-900"
                        >
                          公開コンテンツを開く
                        </ExternalLink>
                      ) : (
                        <Link
                          href={asset.url}
                          className="text-teal-700 hover:text-teal-900"
                        >
                          サイト内ページへ
                        </Link>
                      )
                    ) : (
                      <span
                        className="rounded-[8px] bg-stone-100 px-3 py-1.5 text-xs font-bold text-stone-500"
                        aria-label="準備中のコンテンツです"
                      >
                        準備中(リンクなし)
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Section>
    </main>
  );
}
