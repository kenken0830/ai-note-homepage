import { Badge } from "@/components/Badge";
import { CtaButton } from "@/components/CtaButton";
import { ExternalLink } from "@/components/ExternalLink";
import { isPublicProduct } from "@/data/products";
import type { Product } from "@/types/content";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  if (!isPublicProduct(product)) return null;

  const isInternal = product.purchaseUrl.startsWith("/");

  return (
    <article className="grid gap-6 border-y border-stone-900 py-7 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-10">
      <div>
        <div className="flex flex-wrap gap-2">
          <Badge>{product.type}</Badge>
          <Badge tone="dark">公開中</Badge>
        </div>
        <h3 className="mt-4 text-2xl font-bold leading-snug text-stone-950">
          {product.name}
        </h3>
        <p className="mt-3 max-w-[41rem] leading-[1.9] text-stone-600">{product.description}</p>
        <div className="mt-6">
          {isInternal ? (
            <CtaButton href={product.purchaseUrl} className="w-full sm:w-auto"
              trackingId={"product_" + product.id} purpose={product.id === "free-starter-kit" ? "free" : "product_purchase"}
              eventName={product.id === "free-starter-kit" ? "free_kit_click" : "cta_click"}>
              {product.ctaLabel}
            </CtaButton>
          ) : (
            <ExternalLink
              href={product.purchaseUrl}
              source={product.id}
              medium="product_card"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-[2px] border border-stone-900 bg-white px-5 py-3 text-sm font-bold text-stone-950 transition-colors hover:border-teal-700 hover:text-teal-700 sm:w-auto"
            >
              {product.ctaLabel}
            </ExternalLink>
          )}
        </div>
      </div>
      <dl className="tm-facts self-start text-sm">
        <div>
          <dt>向いている人</dt>
          <dd>{product.audience}</dd>
        </div>
        <div>
          <dt>価格</dt>
          <dd>{product.priceLabel}</dd>
        </div>
        <div>
          <dt>受け取り方</dt>
          <dd>{product.platform}</dd>
        </div>
      </dl>
    </article>
  );
}
