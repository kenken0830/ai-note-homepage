import Link from "next/link";
import { Badge } from "@/components/Badge";
import { ExternalLink } from "@/components/ExternalLink";
import type { Platform } from "@/types/content";

type PlatformCardProps = {
  platform: Platform;
};

export function PlatformCard({ platform }: PlatformCardProps) {
  return (
    <article className="grid gap-3 border-b border-stone-200 py-6 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
      <div>
        <h3 className="text-xl font-bold text-stone-950">{platform.name}</h3>
        <p className="mt-2"><Badge tone="stone">{platform.role}</Badge></p>
      </div>
      <div>
        <p className="max-w-[41rem] leading-[1.9] text-stone-600">{platform.description}</p>
        <p className="mt-2 text-sm text-stone-600">
          <span className="font-bold text-stone-950">内容</span>　{platform.contentTypes.join(" / ")}
        </p>
        <div className="mt-2 flex flex-wrap gap-x-6 text-sm font-bold">
          <Link href={platform.homepagePath} className="tm-link tm-link-row">
            サイト内の関連ページを開く
          </Link>
          <ExternalLink
            href={platform.url}
            source={platform.id}
            medium="platform_card"
            className="tm-link tm-link-row"
          >
            {platform.primaryCta}
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}
