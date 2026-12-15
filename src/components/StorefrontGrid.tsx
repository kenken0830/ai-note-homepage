import { CtaButton } from "@/components/CtaButton";
import type { Storefront } from "@/data/storefronts";

type StorefrontGridProps = {
  items: Storefront[];
  placement: string;
  editorial?: boolean;
  headingLevel?: "h3" | "h4";
};

export function StorefrontGrid({ items, placement, editorial = false, headingLevel: Heading = "h3" }: StorefrontGridProps) {
  return (
    <div className={editorial ? "editorial-storefronts" : "mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4"}>
      {items.map((item) => (
        <article
          key={item.id}
          className={editorial ? "editorial-storefront" : "flex flex-col justify-between gap-5 rounded-[8px] border border-stone-200 bg-white p-6"}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
              {item.platform}
            </p>
            <Heading className="mt-3 text-xl font-semibold text-stone-950">{item.name}</Heading>
            <p className="mt-3 text-sm leading-7 text-stone-600">{item.description}</p>
          </div>
          <CtaButton
            href={item.url}
            variant="secondary"
            purpose="store"
            trackingId={`${placement}_${item.id}`}
          >
            {item.ctaLabel}
          </CtaButton>
        </article>
      ))}
    </div>
  );
}
