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
        description="継続的な質問対応ではなく、1回の購入で完結する有料noteとBOOTH商品を優先します。"
        primaryCta={{ label: "商品一覧へ", href: "/products" }}
        secondaryCta={{ label: "無料キットを見る", href: "/free" }}
      />
      <Section>
        <div className="max-w-[46rem]">
          <h2 className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold leading-[1.5] text-stone-950">現在の提供形態</h2>
          <p className="tm-note mt-4">
            無料キットで試し、必要なテーマだけ有料noteまたはBOOTHの買い切り商品で深掘りできる形へ統一しています。
          </p>
        </div>
      </Section>
    </main>
  );
}
