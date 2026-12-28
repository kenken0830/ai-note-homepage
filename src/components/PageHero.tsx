import type { ReactNode } from "react";
import { CtaButton } from "@/components/CtaButton";

type PageHeroProps = {
  eyebrow: string;
  /** 文字列、または改行してよい位置で区切った句の並び（句の途中では折り返さない） */
  title: string | readonly string[];
  description: string;
  primaryCta?: {
    label: string;
    href: string;
    eventName?: "cta_click" | "free_kit_click" | "article_cta_click";
    trackingId?: string;
    contentSlug?: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
    eventName?: "cta_click" | "free_kit_click" | "article_cta_click";
    trackingId?: string;
    contentSlug?: string;
  };
  /** ボタンの代わりに、最初の画面でそのまま使える物を置くとき */
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  children,
}: PageHeroProps) {
  return (
    <section className="tm-hero tm-band pt-9 sm:pt-12 lg:pt-14">
      <div className="tm-band-inner border-b border-stone-900 pb-8 sm:pb-10">
        <p className="tm-kicker">{eyebrow}</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
          <h1 className="max-w-[22em] text-balance text-[clamp(1.75rem,4.4vw,3.1rem)] font-bold leading-[1.32] text-stone-950 [word-break:auto-phrase]">
            {typeof title === "string"
              ? title
              : title.map((phrase) => (
                  <span key={phrase} className="tm-ph">
                    {phrase}
                  </span>
                ))}
          </h1>
          <div>
            <p className="max-w-[41rem] text-base leading-[1.95] text-stone-600">
              {description}
            </p>
            {children}
            {(primaryCta || secondaryCta) ? (
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {primaryCta ? (
                  <CtaButton
                    href={primaryCta.href}
                    eventName={primaryCta.eventName}
                    trackingId={primaryCta.trackingId}
                    contentSlug={primaryCta.contentSlug}
                  >
                    {primaryCta.label}
                  </CtaButton>
                ) : null}
                {secondaryCta ? (
                  <CtaButton
                    href={secondaryCta.href}
                    variant="secondary"
                    eventName={secondaryCta.eventName}
                    trackingId={secondaryCta.trackingId}
                    contentSlug={secondaryCta.contentSlug}
                  >
                    {secondaryCta.label}
                  </CtaButton>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
