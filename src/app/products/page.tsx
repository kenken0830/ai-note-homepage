import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { CtaButton } from "@/components/CtaButton";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { RelatedDestinations } from "@/components/RelatedDestinations";
import { publicProducts } from "@/data/products";
import { featuredStoreProduct } from "@/data/featuredStoreProduct";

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
        eyebrow="Products"
        title="商品と無料キット"
        description="仕事で使える無料キットと、BOOTHで販売中の3D素材。各商品に配布先と販売先を掲載しています。"
        primaryCta={{ label: "無料キットから始める", href: "/free", trackingId: "products_hero_free", eventName: "free_kit_click" }}
        secondaryCta={{ label: "記事から選ぶ", href: "/ai-use-cases", trackingId: "products_hero_cases" }}
      />
      <RelatedDestinations destinations={["tools", "works", "cases"]} placement="products_related" />
      {featuredStoreProduct ? (
        <Section className="editorial-section">
          <div className="editorial-section-heading">
            <div>
              <h2>{featuredStoreProduct.title}</h2>
              <p>FBX 291本で、床や棚、商品小物を組み合わせるコンビニ内装キット。完成シーンや当たり判定は付属しません。</p><a className="text-teal-800 underline" href="/works/yorube">配置を試して収録範囲を確認する →</a>
            </div>
            <CtaButton href={featuredStoreProduct.href} purpose="product_purchase"
              trackingId={"product_" + featuredStoreProduct.id}>
              よるべマートをBOOTHで見る
            </CtaButton>
          </div>
        </Section>
      ) : null}
      {categories.map((category, index) => {
        const categoryProducts = publicProducts.filter(
          (product) => product.type === category,
        );
        if (categoryProducts.length === 0) {
          return null;
        }

        return (
          <Section key={category} tone={index % 2 === 0 ? "white" : "soft"}>
            <h2 className="text-3xl font-semibold text-stone-950">{category}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </Section>
        );
      })}
    </main>
  );
}
