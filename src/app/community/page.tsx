import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "コミュニティは停止中",
  description: "継続的な顧客対応を伴うコミュニティ運営は現在停止しています。",
  robots: { index: false, follow: false },
};

export default function CommunityPage() {
  return (
    <main>
      <PageHero
        eyebrow="コミュニティ"
        title="コミュニティ運営は現在停止しています。"
        description="質問に継続して答える形のコミュニティは運営していません。いま入手できる無料キットと販売中の商品は、商品一覧にまとめています。"
        primaryCta={{ label: "商品一覧へ", href: "/products" }}
        secondaryCta={{ label: "無料キットを見る", href: "/free" }}
      />
      <Section>
        <div className="max-w-[46rem]">
          <h2 className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold leading-[1.5] text-stone-950">いま提供しているもの</h2>
          <p className="tm-note mt-4">
            登録なしで使える無料キットと、BOOTHで販売中の3D素材です。どちらも商品一覧に載せています。
          </p>
        </div>
      </Section>
    </main>
  );
}
