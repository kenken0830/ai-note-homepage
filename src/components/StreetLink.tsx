"use client";

import { track } from "@vercel/analytics";

/** 歩くページ（public に置いた静的なページ）へのリンク。先読みをしないよう、普通のリンクで開く。 */
export function StreetLink({ href, id, className, children }: { href: string; id: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} className={className} onClick={() => track("cta_click", { placement: `street_walks_${id}` })}>
      {children}
    </a>
  );
}
