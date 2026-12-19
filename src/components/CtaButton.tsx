"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";

type CtaButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "dark";
  className?: string;
  trackingId?: string;
  eventName?: "cta_click" | "free_kit_click" | "article_cta_click";
  contentSlug?: string;
  purpose?: string;
  /** PDFなどのファイルを開くリンク。Next.jsの画面遷移を使わず、通常のリンクにする */
  file?: boolean;
};

export function CtaButton({
  href,
  children,
  variant = "primary",
  className = "",
  trackingId = "unspecified",
  eventName = "cta_click",
  contentSlug,
  purpose,
  file = false,
}: CtaButtonProps) {
  const variantClass = {
    primary:
      "border border-teal-700 bg-teal-700 text-white hover:border-teal-900 hover:bg-teal-900",
    secondary:
      "border border-stone-900 bg-white text-stone-950 hover:border-teal-700 hover:text-teal-700",
    light: "border border-white bg-white text-stone-950 hover:bg-teal-100",
    dark: "border border-stone-950 bg-stone-950 text-white hover:bg-stone-800",
  }[variant];

  const classes = `inline-flex min-h-12 max-w-full items-center justify-center rounded-[2px] px-5 py-3 text-center text-sm font-bold leading-6 transition-colors ${variantClass} ${className}`;
  const recordClick = () =>
    track(eventName, {
      placement: trackingId,
      ...(contentSlug ? { content_slug: contentSlug } : {}),
      ...(purpose ? { purpose } : {}),
    });

  if (file || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} onClick={recordClick}>
        {children}
      </a>
    );
  }

  if (href.startsWith("http")) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" onClick={recordClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} prefetch={href.startsWith("/go/") ? false : undefined}
      className={classes} onClick={recordClick}>
      {children}
    </Link>
  );
}
