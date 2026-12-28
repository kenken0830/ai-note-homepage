import type { Metadata } from "next";
import { GameTextCheckPage } from "@/components/GameTextCheckPage";
import { gameTextCheckCopy } from "@/data/gameTextCheck";

const { title, description, picture } = gameTextCheckCopy.en;
const canonical = "/en/tools/game-text-check";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical,
    languages: { ja: "/tools/game-text-check", en: "/en/tools/game-text-check", "x-default": "/en/tools/game-text-check" },
  },
  openGraph: { title, description, url: canonical, locale: "en_US", type: "website", images: [picture.large.src] },
  twitter: { title, description, images: [picture.large.src] },
};

export default function Page() {
  return <GameTextCheckPage locale="en" />;
}
