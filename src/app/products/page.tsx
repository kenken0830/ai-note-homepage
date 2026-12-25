import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { CtaButton } from "@/components/CtaButton";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { WorksShowcase } from "@/components/WorksShowcase";
import { RelatedDestinations } from "@/components/RelatedDestinations";
import { publicProducts } from "@/data/products";
import { featuredStoreProduct } from "@/data/featuredStoreProduct";

// 動画が見られるかを、1時間ごとに確かめ直す（src/lib/publicWorks.ts）
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "商品一覧",
  description:
    `現在利用できる${siteConfig.name}の商品と無料キットを一覧できます。`,
  alternates: { canonical: "/products" },
};

const categories = [...new Set(publicProducts.map((product) => product.type))];

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        eyebrow="いま入手できるもの"
        title="商品と無料キット"
        description="仕事で使える無料キットと、BOOTHで販売中の3D素材。各商品に配布先と販売先を掲載しています。"
        primaryCta={{ label: "無料キットから始める", href: "/free", trackingId: "products_hero_free", eventName: "free_kit_click" }}
        secondaryCta={{ label: "記事から選ぶ", href: "/ai-use-cases", trackingId: "products_hero_cases" }}
      />
      <RelatedDestinations destinations={["tools", "works", "cases"]} placement="products_related" />
      {categories.map((category) => {
        const categoryProducts = publicProducts.filter(
          (product) => product.type === category,
        );
        if (categoryProducts.length === 0) {
          return null;
        }

        return (
          <Section key={category}>
            <h2 className="text-[clamp(1.45rem,2.8vw,2.1rem)] font-bold text-stone-950">{category}</h2>
            <div className="mt-6 grid gap-8">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </Section>
        );
      })}
      {featuredStoreProduct ? (
        <Section tone="soft">
          <h2 className="text-[clamp(1.45rem,2.8vw,2.1rem)] font-bold text-stone-950">販売中の3D素材</h2>
          <article className="mt-6 grid gap-6 border-y border-stone-900 py-7 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-10">
            <div>
              <h3 className="text-2xl font-bold leading-snug text-stone-950">{featuredStoreProduct.title}</h3>
              <p className="mt-3 max-w-[41rem] leading-[1.9] text-stone-600">
                FBX 291本で、床や棚、商品小物を組み合わせるコンビニ内装キット。完成シーンや当たり判定は付属しません。
              </p>
              <p className="mt-3">
                <Link href="/works/yorube" className="tm-link tm-link-row">
                  配置を試して収録範囲を確認する<span aria-hidden="true">→</span>
                </Link>
              </p>
              <div className="mt-4">
                <CtaButton href={featuredStoreProduct.href} purpose="product_purchase"
                  trackingId={"product_" + featuredStoreProduct.id}>
                  よるべマートをBOOTHで見る
                </CtaButton>
              </div>
            </div>
            <dl className="tm-facts self-start text-sm">
              <div>
                <dt>収録内容</dt>
                <dd>FBX 291本（床、棚、商品小物）</dd>
              </div>
              <div>
                <dt>付属しないもの</dt>
                <dd>完成シーン、当たり判定</dd>
              </div>
              <div>
                <dt>価格と販売先</dt>
                <dd>BOOTH。価格と収録内容は販売ページで確認できます。</dd>
              </div>
            </dl>
          </article>
        </Section>
      ) : null}
      <Section>
        <h2 className="text-[clamp(1.45rem,2.8vw,2.1rem)] font-bold text-stone-950">映像を頼む</h2>
        <p className="mt-3 max-w-[41rem] leading-[1.9] text-stone-600">
          お店の15秒CM、商品の3DCG動画、曲に合わせた30秒のMVを作ります。下は、自社で作って公開している作品です。再生を選ぶとYouTubeに接続します。
        </p>
        <div className="mt-6">
          <WorksShowcase short />
        </div>
        <CtaButton href="/commission" trackingId="products_commission" className="mt-8">
          見本と価格を見る
        </CtaButton>
      </Section>
      <Section>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold text-stone-950">
              このページに載せているもの
            </h2>
            <p className="mt-3 max-w-[41rem] leading-[1.95] text-stone-600">
              配布ページや販売ページが実際に開けるものだけを掲載しています。ほかのストアや記事の公開先は「作品と販売先」にまとめています。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton href="/works" variant="secondary" trackingId="products_works">
              作品と販売先を見る
            </CtaButton>
            <CtaButton href="/tools" variant="secondary" trackingId="products_tools">
              AIツールの比較を見る
            </CtaButton>
          </div>
        </div>
      </Section>
    </main>
  );
}
