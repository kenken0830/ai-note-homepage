import Link from "next/link";
import { BrowserPlay } from "@/components/BrowserPlay";
import { PlayableWorks } from "@/components/PlayableWorks";
import { StreetWalksBand } from "@/components/StreetWalksPage";
import { Section } from "@/components/Section";
import { Studio } from "@/components/Studio";

// 動画が見られるかを、1時間ごとに確かめ直す（src/lib/publicWorks.ts）
export const revalidate = 3600;

export const metadata = {
  title: "Works and stores",
  description:
    "Watch our films: a father's last voicemail, a piano answered by a knock on the wall, and about 27.61 million buildings of Japan in 3D.",
  alternates: { canonical: "/en/works", languages: { ja: "/works", en: "/en/works" } },
};

export default function Page() {
  return (
    <main>
      <Studio works en />
      <Section tone="soft">
        <StreetWalksBand locale="en" />
      </Section>
      <Section>
        <BrowserPlay locale="en" />
      </Section>
      <Section>
        <h2 className="text-3xl font-semibold text-stone-950">Games and 3D props</h2>
        <p className="mt-3 max-w-3xl leading-8 text-stone-600">Two games you can play on Roblox now, and a set of props for VRChat.</p>
        <PlayableWorks en />
      </Section>
      <div className="studio" lang="en">
        <section className="studioSection">
          <small>One person + AI</small>
          <h2>Building a company with AI</h2>
          <p>How we make articles, videos, games, 3D models, apps, websites and music, where each is published and how often it has been seen.</p>
          <div className="studioEnd">
            <Link href="/en/ai-company" prefetch={false}>See all seven →</Link>
          </div>
        </section>
        <section className="studioSection">
          <small>D-Studio / Stores</small>
          <h2>3D asset stores</h2>
          <p>D-Studio assets are sold on BOOTH, Fab and the Unity Asset Store. The label page lists the product lines and where to buy.</p>
          <div className="studioEnd">
            <a href="/d-studio">Browse D-Studio asset stores →</a>
          </div>
        </section>
      </div>
    </main>
  );
}
