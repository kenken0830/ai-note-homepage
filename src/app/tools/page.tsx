import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import {
  comparisonGuides,
  guideDestinations,
  toolsGuideHref,
  type GuideLanguage,
} from "@/data/comparisonGuides";

type ToolsPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

const pageCopy = {
  ja: {
    title: "用途と費用で選ぶ、AIツール比較",
    description: "音声、動画、開発、3Dなど10分野。試す条件と、やり直しまで含めた費用の見方をまとめました。",
    jump: "10分野から選ぶ",
    choices: "選ぶ条件",
    trial: "購入前に試すこと",
    cost: "費用の見方",
    evidence: "自社の計測例",
    next: "商品・依頼・作品",
    studio: "制作例を見る · D-Studio",
    studioAlt: "D-Studioの3D作品、機械式のSFプロップ",
    alternate: "Read in English",
  },
  en: {
    title: "Compare tools by task and total cost",
    description: "Ten guides, from narration and video to coding and 3D. See what to test and how to budget for rework before you buy.",
    jump: "Explore the ten guides",
    choices: "When to choose",
    trial: "What to test before paying",
    cost: "How to price it",
    evidence: "From our production notes",
    next: "Products, commissions & published work",
    studio: "See the featured work · D-Studio",
    studioAlt: "A mechanical sci-fi prop from the D-Studio 3D portfolio",
    alternate: "日本語で読む",
  },
} as const;

const blueLink = "font-semibold text-[#164ba0] underline underline-offset-4 decoration-[#8ba9da] hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164ba0]";

function getLanguage(lang: string | string[] | undefined): GuideLanguage {
  return lang === "en" ? "en" : "ja";
}

export async function generateMetadata({ searchParams }: ToolsPageProps): Promise<Metadata> {
  const language = getLanguage((await searchParams).lang);
  const { title, description } = pageCopy[language];

  return {
    title,
    description,
    alternates: {
      canonical: toolsGuideHref[language],
      languages: { ...toolsGuideHref, "x-default": toolsGuideHref.ja },
    },
    openGraph: {
      title,
      description,
      url: toolsGuideHref[language],
      locale: language === "en" ? "en_US" : "ja_JP",
      images: ["/d-studio/cqsa-cover.png"],
    },
  };
}

export default async function ToolsPage({ searchParams }: ToolsPageProps) {
  const language = getLanguage((await searchParams).lang);
  const alternate = language === "en" ? "ja" : "en";
  const copy = pageCopy[language];

  return (
    <main lang={language} className="bg-[#fbfaf6] text-[#18202a]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex justify-end pt-5">
          <Link
            href={toolsGuideHref[alternate]}
            hrefLang={alternate}
            lang={alternate}
            className={`py-2 text-sm ${blueLink}`}
          >
            {copy.alternate}
          </Link>
        </div>

        <div className="grid items-center gap-8 border-b border-[#bec7d2] pb-10 pt-5 sm:pb-14 sm:pt-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <div>
            <h1 className="max-w-2xl text-balance font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-[53ch] text-base leading-8 text-[#495564] sm:text-lg">
              {copy.description}
            </p>
            <a href="#guide-index" className={`mt-6 inline-block py-2 ${blueLink}`}>
              {copy.jump} <span aria-hidden="true">↓</span>
            </a>
          </div>

          <figure className="min-w-0">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#111923]">
              <Image
                src="/d-studio/cqsa-cover.png"
                alt={copy.studioAlt}
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
                preload
              />
            </div>
            <figcaption className="mt-2 text-right text-sm">
              <Link href="/d-studio" className={blueLink}>{copy.studio}</Link>
            </figcaption>
          </figure>
        </div>

        <nav id="guide-index" aria-label={copy.jump} className="scroll-mt-24 py-7">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 md:grid-cols-3 lg:grid-cols-5">
            {comparisonGuides.map((guide) => (
              <li key={guide.id}>
                <a href={`#${guide.id}`} className={`block min-h-11 py-2.5 text-sm ${blueLink}`}>
                  {guide.title[language]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {comparisonGuides.map((guide) => (
          <article
            key={guide.id}
            id={guide.id}
            aria-labelledby={`${guide.id}-heading`}
            className="grid scroll-mt-24 gap-5 border-t border-[#bec7d2] py-8 sm:py-11 lg:grid-cols-[0.8fr_2.2fr] lg:gap-10"
          >
            <h2 id={`${guide.id}-heading`} className="break-words font-serif text-3xl font-bold leading-tight">
              {guide.title[language]}
            </h2>
            <div className="min-w-0">
              <dl className="grid gap-5 sm:grid-cols-3 sm:gap-x-6">
                <div>
                  <dt className="font-bold">{copy.choices}</dt>
                  <dd className="mt-1.5 text-sm leading-7 text-[#495564]">{guide.choices[language]}</dd>
                </div>
                <div>
                  <dt className="font-bold">{copy.trial}</dt>
                  <dd className="mt-1.5 text-sm leading-7 text-[#495564]">{guide.trial[language]}</dd>
                </div>
                <div>
                  <dt className="font-bold">{copy.cost}</dt>
                  <dd className="mt-1.5 text-sm leading-7 text-[#495564]">{guide.cost[language]}</dd>
                </div>
              </dl>
              {guide.evidence && (
                <p className="mt-5 border-l-2 border-[#94adda] pl-3 text-sm leading-7 text-[#36465a]">
                  <strong className="mr-2 text-[#173c76]">{copy.evidence}</strong>
                  {guide.evidence[language]}
                </p>
              )}
              {guide.link && (
                <Link href={guide.link.href} className={`mt-3 inline-block py-2 text-sm ${blueLink}`}>
                  {guide.link.label[language]}
                </Link>
              )}
            </div>
          </article>
        ))}

        <section id="destinations" aria-labelledby="destinations-heading" className="border-t-2 border-[#183e78] py-10 sm:py-14">
          <h2 id="destinations-heading" className="font-serif text-3xl font-bold">{copy.next}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {guideDestinations.map((destination) => (
              <li key={destination.href} className="border-t border-[#bec7d2] py-3">
                <CtaButton
                  href={destination.href}
                  variant="secondary"
                  trackingId={`tools_${language}_${destination.id}`}
                  className="whitespace-normal! text-left text-[#164ba0]! hover:border-[#164ba0]!"
                >
                  {destination.label[language]}
                </CtaButton>
                <p className="mt-2 text-sm leading-7 text-[#495564]">{destination.detail[language]}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
