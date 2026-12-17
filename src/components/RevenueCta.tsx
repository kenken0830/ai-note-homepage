import { CtaButton } from "@/components/CtaButton";
import { ExternalLink } from "@/components/ExternalLink";
import { getPublicProductById } from "@/data/products";
import { getRevenueRoute } from "@/data/revenueRoutes";

type RevenueCtaProps = {
  slug: string;
};

const funnelLabels: Record<string, string> = {
  free_kit: "無料で試す",
  paid_note: "買い切りで深掘りする",
  booth: "テンプレートで仕組み化する",
  zenn: "技術キットで実装する",
  affiliate_separate_site: "無料キットから比較軸を作る",
};

export function RevenueCta({ slug }: RevenueCtaProps) {
  const route = getRevenueRoute(slug);
  if (!route) return null;

  const product =
    getPublicProductById(route.productId) ?? getPublicProductById("free-starter-kit");
  if (!product) return null;

  const internal = product.purchaseUrl.startsWith("/");
  const label = product.ctaLabel;

  return (
    <section className="tm-revenue bg-stone-950 px-5 py-10 text-white sm:px-8 sm:py-12">
      <div className="mx-auto grid max-w-[76rem] gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-sm font-bold tracking-[0.08em] text-teal-300">
            {route.productId === product.id
              ? funnelLabels[route.funnel] ?? "次のステップ"
              : "無料で試す"}
          </p>
          <h2 className="mt-2 text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-snug">{product.name}</h2>
          <p className="mt-3 max-w-[41rem] leading-[1.9] text-stone-200">{product.description}</p>
          <p className="mt-2 text-sm font-semibold text-stone-300">
            {`${product.platform} / ${product.priceLabel}`}
          </p>
        </div>
        {!internal ? (
          <ExternalLink
            href={product.purchaseUrl}
            source={slug}
            medium="use_case_revenue_cta"
            campaign={product.id}
            className="inline-flex min-h-12 items-center justify-center rounded-[2px] bg-white px-5 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-teal-100"
          >
            {label}
          </ExternalLink>
        ) : (
          <CtaButton
            href={product.purchaseUrl}
            variant="light"
            trackingId={`use_case_revenue_${slug}_${product.id}`}
            eventName="article_cta_click"
            contentSlug={slug}
          >
            {label}
          </CtaButton>
        )}
      </div>
    </section>
  );
}
