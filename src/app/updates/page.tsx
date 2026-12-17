import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { CtaButton } from "@/components/CtaButton";
import { EditorialLink } from "@/components/EditorialLink";
import { ExternalLink } from "@/components/ExternalLink";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { publicUpdates } from "@/data/updates";
import publishedFeed from "@/data/publishedFeed.generated.json";
import type { UpdateItem } from "@/types/content";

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

/** 更新履歴の種類を、サイト内の呼び方にそろえる。 */
const categoryLabels = new Map<string, string>([["辞典", "仕事別の手順"]]);

const dateFormat = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** はじめから見せる更新履歴の件数。残りは折りたたむ。 */
const recentCount = 6;
const recentUpdates = publicUpdates.slice(0, recentCount);
const olderUpdates = publicUpdates.slice(recentCount);

function ChangeLog({ items }: { items: UpdateItem[] }) {
  return (
    <ul className="tm-log">
      {items.map((item) => (
        <li key={item.id}>
          <p className="tm-log-meta">
            <time dateTime={item.date}>{dateFormat.format(new Date(item.date))}</time>
            <span>{categoryLabels.get(item.category) ?? item.category}</span>
          </p>
          <div>
            <h3 className="tm-log-title">
              <EditorialLink href={item.href} purpose="update_entry" placement="updates_changelog">
                {item.title}
              </EditorialLink>
            </h3>
            <p className="tm-log-text">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function UpdatesPage() {
  return (
    <main>
      <PageHero
        eyebrow="新着と更新履歴"
        title={[siteConfig.name, "の更新情報"]}
        description="新しく公開した記事・動画・商品と、このサイトの更新履歴を確認できます。"
        primaryCta={{ label: "無料キットを見る", href: "/free" }}
        secondaryCta={{ label: "商品一覧へ", href: "/products" }}
      />
      {publishedFeed.length > 0 && (
        <Section>
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
            <SectionHeading
              eyebrow="外部で公開したもの"
              title="新着"
              description="note、Medium、YouTube、Bluesky、BOOTHで公開したものを、新しい順に並べています。題名を押すと、それぞれのサービスのページが別のタブで開きます。"
            />
            <ul className="tm-log tm-log-compact">
              {publishedFeed.map((item) => (
                <li key={item.url}>
                  <p className="tm-log-meta">
                    <time dateTime={item.date}>{dateFormat.format(new Date(item.date))}</time>
                    <span>{platformLabels.get(item.platform)}</span>
                  </p>
                  <h3 className="tm-log-title">
                    <ExternalLink
                      href={item.url}
                      source="updates"
                      medium={item.platform}
                      campaign="published_feed"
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
      <Section tone="soft">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          <SectionHeading
            eyebrow="このサイトの変更"
            title="サイトの更新履歴"
            description="サイト内に追加したページと、内容を更新したページの記録です。題名を押すと、そのページを開けます。"
          />
          <div>
            <ChangeLog items={recentUpdates} />
            {olderUpdates.length > 0 ? (
              <details className="tm-fold">
                <summary>これより前の更新履歴（{olderUpdates.length}件）</summary>
                <div className="pb-6">
                  <ChangeLog items={olderUpdates} />
                </div>
              </details>
            ) : null}
          </div>
        </div>
      </Section>
      <Section>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-[clamp(1.45rem,2.8vw,2.1rem)] font-bold leading-[1.45] text-stone-950">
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
