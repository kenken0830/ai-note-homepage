"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track } from "@vercel/analytics";

type EditorialLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  purpose: string;
  placement: string;
  eventName?: "cta_click" | "free_kit_click" | "article_cta_click";
  contentSlug?: string;
};

export function EditorialLink({
  href, purpose, placement, eventName = "cta_click", contentSlug, onClick, ...props
}: EditorialLinkProps) {
  return (
    <Link
      href={href}
      data-purpose={purpose}
      data-placement={placement}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          track(eventName, { purpose, placement, ...(contentSlug ? { content_slug: contentSlug } : {}) });
        }
      }}
    />
  );
}
