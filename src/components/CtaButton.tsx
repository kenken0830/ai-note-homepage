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
}: CtaButtonProps) {
  const variantClass = {
    primary:
      "bg-teal-700 text-white hover:bg-teal-800",
    secondary:
      "border border-stone-300 bg-white text-stone-950 hover:border-teal-500 hover:text-teal-800",
    light: "bg-teal-300 text-stone-950 hover:bg-teal-200",
    dark: "bg-stone-950 text-white hover:bg-stone-800",
  }[variant];

  const classes = `inline-flex min-h-12 max-w-full items-center justify-center rounded-[4px] px-5 py-3 text-center text-sm font-bold transition ${variantClass} ${className}`;
  const recordClick = () =>
    track(eventName, {
      placement: trackingId,
      ...(contentSlug ? { content_slug: contentSlug } : {}),
      ...(purpose ? { purpose } : {}),
    });

  if (href.startsWith("mailto:")) {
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
