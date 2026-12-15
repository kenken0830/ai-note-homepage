import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";
import { guideDestinations, toolsGuideHref } from "@/data/comparisonGuides";

const pageTitle = "Compare tools for creative and everyday work";
const pageDescription =
  "Tasmio AI’s English guide to comparing tools across ten fields, with links to published work, products and commissions.";
const shareImage = "/studio-hero.webp";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/en",
    languages: { ja: "/", en: "/en", "x-default": "/" },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/en",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [{ url: shareImage, width: 1942, height: 809 }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [shareImage],
  },
};

export default function EnglishPage() {
  return (
    <main lang="en" className="bg-[#fbfaf6] text-[#18202a]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-b border-[#bec7d2] py-12 sm:py-20">
          <h1 className="max-w-3xl text-balance font-serif text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Compare tools for the work you do.
          </h1>
          <p className="mt-5 max-w-[55ch] text-lg leading-8 text-[#495564]">
            Choose from ten practical guides, from narration and 3D assets to meeting notes and courses. Compare what each workflow needs and what it costs to finish.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CtaButton
              href={toolsGuideHref.en}
              trackingId="en_tools_guide"
              className="bg-[#164ba0]! whitespace-normal! hover:bg-[#123c82]!"
            >
              Read the comparison guides in English
            </CtaButton>
            <Link
              href="/library"
              className="py-2 text-sm font-semibold text-[#164ba0] underline underline-offset-4"
            >
              Browse the article library (Japanese)
            </Link>
          </div>
        </div>
        <section aria-labelledby="english-destinations" className="py-10 sm:py-14">
          <h2 id="english-destinations" className="font-serif text-3xl font-bold">
            Products, commissions & published work
          </h2>
          <ul className="mt-5 grid gap-5 sm:grid-cols-3">
            {guideDestinations.map((destination) => (
              <li key={destination.href} className="border-t border-[#bec7d2] py-4">
                <CtaButton
                  href={destination.href}
                  variant="secondary"
                  trackingId={`en_destination_${destination.id}`}
                  className="whitespace-normal! text-left text-[#164ba0]! hover:border-[#164ba0]!"
                >
                  {destination.label.en}
                </CtaButton>
                <p className="mt-2 text-sm leading-7 text-[#495564]">{destination.detail.en}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
