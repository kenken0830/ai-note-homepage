import type { Metadata } from "next";
import { CtaButton } from "@/components/CtaButton";
import { EditorialLink } from "@/components/EditorialLink";
import { Section } from "@/components/Section";
import { StorefrontGrid } from "@/components/StorefrontGrid";
import { siteConfig } from "@/config/site";
import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";
import { editorialDestinations, mainDestinations } from "@/data/editorialNavigation";
import { storefrontGroups } from "@/data/storefronts";

export const metadata: Metadata = {
  description: siteConfig.description,
  alternates: { canonical: "/", languages: { ja: "/", en: "/en", "x-default": "/" } },
};

const recommendedSlugs = [
  "meeting-notes-to-minutes",
  "write-email-reply",
  "make-weekly-report",
  "make-prompt-template",
  "make-checklist",
];

const featuredGuides = recommendedSlugs.flatMap((slug) => {
  const guide = publishedAiUseCases.find((item) => item.slug === slug);
  return guide ? [guide] : [];
});

export default function Home() {
  return (
    <main>
      <section className="editorial-hero">
        <div className="editorial-shell editorial-hero-inner">
          <div className="editorial-hero-copy">
            <p className="editorial-hero-brand">タスミオAI</p>
            <h1><span>仕事で使うAIを、</span><br /><span>目的から探す。</span></h1>
            <p className="editorial-hero-description">
              会議メモの整理から動画制作まで。10分野のツールと実践手順を紹介します。
            </p>
            <div className="editorial-hero-actions">
              <EditorialLink href="/tools" className="editorial-button editorial-button-primary"
                purpose="tools" placement="home_hero">
                AIツールを比較する <span aria-hidden="true">→</span>
              </EditorialLink>
              <CtaButton href="/ai-use-cases" variant="secondary" eventName="article_cta_click"
                trackingId="home_hero" purpose="cases" className="editorial-hero-secondary">
                AIでできることを見る
              </CtaButton>
            </div>
            <EditorialLink href="/free" purpose="free" placement="home_hero" eventName="free_kit_click"
              className="editorial-hero-free">
              無料スターターキット <span aria-hidden="true">↗</span>
            </EditorialLink>
          </div>
        </div>
      </section>

      <section className="editorial-shell editorial-feature" aria-labelledby="find-by-goal">
        <div className="editorial-feature-heading">
          <h2 id="find-by-goal">目的から探す。</h2>
          <p>使い方を学ぶ、ツールを選ぶ、作品や商品を見る。</p>
        </div>
        <ul className="editorial-directory">
          {mainDestinations.map((purpose) => {
            const item = editorialDestinations[purpose];
            return (
              <li key={purpose}>
                <EditorialLink href={item.href} purpose={purpose} placement="home_directory">
                  <span><strong>{item.ja}</strong><span>{item.description}</span></span>
                  <span aria-hidden="true">↗</span>
                </EditorialLink>
              </li>
            );
          })}
        </ul>
      </section>

      <Section tone="soft" className="editorial-section">
        <div className="editorial-section-heading">
          <div>
            <h2>仕事ですぐ試せるAI活用ガイド</h2>
            <p>入力から、人が確認するところまで。</p>
          </div>
          <EditorialLink href="/ai-use-cases" purpose="cases" placement="home_guides" className="editorial-inline-link">
            実践ガイド一覧 <span aria-hidden="true">→</span>
          </EditorialLink>
        </div>
        <ul className="editorial-guide-list">
          {featuredGuides.map((guide) => (
            <li key={guide.slug}>
              <EditorialLink href={"/ai-use-cases/" + guide.slug} purpose="guide"
                placement="home_recommended" eventName="article_cta_click" contentSlug={guide.slug}>
                <span><strong>{guide.title}</strong><span>{guide.description}</span></span>
                <span className="editorial-guide-time">{guide.timeToTry} <span aria-hidden="true">↗</span></span>
              </EditorialLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="editorial-section">
        <div className="editorial-section-heading">
          <div>
            <h2>作品と販売先</h2>
            <p>記事と3D素材を公開しているサイトやストアです。</p>
          </div>
          <EditorialLink href="/works" purpose="works" placement="home_storefronts" className="editorial-inline-link">
            作品と販売先の一覧 <span aria-hidden="true">→</span>
          </EditorialLink>
        </div>
        {storefrontGroups.map((group) => (
          <div key={group.id} className="editorial-storefront-group">
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <StorefrontGrid items={group.items} placement={"home_" + group.id} editorial headingLevel="h4" />
          </div>
        ))}
      </Section>

      <Section tone="dark" className="editorial-final">
        <div className="editorial-section-heading">
          <div>
            <h2>無料キットで1週間試す。</h2>
            <p>基本テンプレート、プロンプト10個、7日間ガイドを登録なしで使えます。</p>
          </div>
          <CtaButton href="/free" variant="light" eventName="free_kit_click"
            trackingId="home_free_kit" purpose="free">
            無料キットを使う
          </CtaButton>
        </div>
        <ul className="editorial-final-links">
          {[
            { href: "/updates", label: "サイトの更新情報", purpose: "updates" },
            { href: "/media", label: "運営メディア", purpose: "media" },
            { href: "/about", label: "運営・検証方針", purpose: "editorial_policy" },
            { href: "/legal", label: "法務・広告ポリシー", purpose: "legal" },
          ].map((item) => (
            <li key={item.href}>
              <EditorialLink href={item.href} purpose={item.purpose} placement="home_footer_ctas">
                {item.label} <span aria-hidden="true">↗</span>
              </EditorialLink>
            </li>
          ))}
        </ul>
        <p className="editorial-policy">
          ツールレビューは利用結果と根拠を確認してから公開します。広告を掲載する場合は、ページ上部とリンク付近に明示します。
        </p>
      </Section>
    </main>
  );
}
