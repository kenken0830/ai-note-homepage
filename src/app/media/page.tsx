import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PlatformCard } from "@/components/PlatformCard";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { platforms } from "@/data/platforms";
import { RelatedDestinations } from "@/components/RelatedDestinations";

export const metadata: Metadata = {
  title: "メディア設計",
  description:
    "note、X、Zenn、GitHub、Medium、YouTube、BOOTH、Newsletter、Communityの役割を整理するページです。",
  alternates: { canonical: "/media" },
  robots: { index: false, follow: false },
};

export default function MediaPage() {
  return (
    <main>
      <PageHero
        eyebrow="Media"
        title="運営メディア"
        description="記事、動画、コードなど、読みたいものに合わせて各メディアを選べます。"
        primaryCta={{ label: "記事ライブラリへ", href: "/library", trackingId: "media_hero_library" }}
        secondaryCta={{ label: "商品を見る", href: "/products", trackingId: "media_hero_products" }}
      />
      <RelatedDestinations destinations={["works", "updates", "tools"]} placement="media_related" />
      <Section>
        <SectionHeading
          eyebrow="Platform Roles"
          title="メディアごとに読めるもの"
          description="媒体の主な内容と更新の目安を掲載しています。"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {platforms.filter(p=>p.url && p.url!=="#" && p.id!=="newsletter").map((platform) => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </div>
      </Section>
    </main>
  );
}
