import { CtaButton } from "@/components/CtaButton";
import type { Storefront } from "@/data/storefronts";

type StorefrontGridProps = {
  items: Storefront[];
  placement: string;
  editorial?: boolean;
  headingLevel?: "h3" | "h4";
};

export function StorefrontGrid({ items, placement, headingLevel: Heading = "h3" }: StorefrontGridProps) {
  return (
    <div className="editorial-storefronts">
      {items.map((item) => (
        <article key={item.id} className="editorial-storefront">
          <div>
            <Heading className="text-lg font-bold text-stone-950">{item.name}</Heading>
            <p className="mt-1 max-w-[41rem] text-sm leading-7 text-stone-600">{item.description}</p>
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
