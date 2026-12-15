import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CtaButton } from "@/components/CtaButton";
import { RelatedDestinations } from "@/components/RelatedDestinations";
import { guideDestinations } from "@/data/comparisonGuides";

const commission = guideDestinations.find((item) => item.id === "commission");

export const metadata: Metadata = {
  title: "個別相談・導入支援は停止中",
  description: "個別相談と法人導入支援は現在停止しています。",
  alternates: { canonical: "/consulting" },
  robots: { index: false, follow: false },
};

export default function ConsultingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Consulting"
        title="個別相談・導入支援は現在停止しています。"
        description="顧客対応を伴わない、無料キット、有料note、BOOTHの買い切り商品に運営資源を集中しています。"
        primaryCta={{ label: "商品一覧へ", href: "/products", trackingId: "consulting_hero_products" }}
        secondaryCta={{ label: "無料キットを見る", href: "/free", trackingId: "consulting_hero_free", eventName: "free_kit_click" }}
      />
      <RelatedDestinations destinations={["products", "works", "tools"]} placement="consulting_related" />
      {commission ? (
        <Section className="editorial-section">
          <div className="editorial-section-heading">
            <div>
              <h2>ココナラの個別サービス</h2>
              <p>{commission.label.ja}。{commission.detail.ja}</p>
            </div>
            <CtaButton href={commission.href} purpose="commission" trackingId="consulting_listing">
              ココナラで見積もり・受付状況を見る
            </CtaButton>
          </div>
        </Section>
      ) : null}
      <Section>
        <div className="mx-auto max-w-3xl border-l-4 border-teal-700 bg-stone-50 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-stone-950">現在の販売方針</h2>
          <p className="mt-4 leading-8 text-stone-600">
            記事から必要なテンプレートを選び、販売ページで購入し、同梱手順だけで使い始められる商品を順次追加します。
          </p>
        </div>
      </Section>
    </main>
  );
}
