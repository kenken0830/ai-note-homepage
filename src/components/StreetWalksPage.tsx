import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { CtaButton } from "@/components/CtaButton";
import { StreetLink } from "@/components/StreetLink";
import { streets, streetWalksCopy, streetWalksImage, streetWalksPaths } from "@/data/streetWalks";

const h2 = "text-xl font-bold leading-snug text-stone-950 sm:text-2xl";

type Locale = "ja" | "en";

export function streetWalksMetadata(locale: Locale): Metadata {
  const { title, description } = streetWalksCopy[locale];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: streetWalksPaths[locale], languages: { ...streetWalksPaths, "x-default": streetWalksPaths.en } },
    openGraph: { title, description, url: streetWalksPaths[locale], locale: locale === "ja" ? "ja_JP" : "en_US", type: "website", images: [streetWalksImage] },
    twitter: { card: "summary_large_image", title, description, images: [streetWalksImage.url] },
  };
}

/** ブラウザで歩ける4つの街の案内。文は data/streetWalks.ts に置く。 */
export function StreetWalksPage({ locale }: { locale: Locale }) {
  const copy = streetWalksCopy[locale];

  return (
    <main lang={locale} className="tm-shell py-6 sm:py-10">
      <div className="space-y-12 leading-8 text-stone-700">
        <header className="border-b border-stone-900 pb-5">
          <p className="tm-kicker mb-2">{copy.kicker}</p>
          <h1 className="text-[1.6rem] font-bold leading-snug text-stone-950 sm:text-[2.4rem]">
            {copy.heading.map((part, index) => (
              <Fragment key={part}>
                {index > 0 && locale === "en" ? " " : null}
                <span className="tm-ph">{part}</span>
              </Fragment>
            ))}
          </h1>
          <p className="mt-2 max-w-[46rem] leading-7 sm:text-lg sm:leading-8">{copy.lead}</p>
        </header>

        <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2">
          {streets.map((street, index) => (
            <li key={street.id}>
              <StreetLink href={street.href[locale]} id={street.id} className="group block">
                <Image
                  src={street.image}
                  alt={street.alt[locale]}
                  width={1120}
                  height={700}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  priority={index === 0}
                  className="w-full"
                />
                <span className="mt-3 block text-lg font-bold text-stone-950">{street.name[locale]}</span>
                <span className="mt-1 block text-base leading-7">{street.text[locale]}</span>
                <span className="mt-2 inline-flex min-h-11 items-center font-bold text-teal-700 underline underline-offset-4 group-hover:text-teal-900">
                  {copy.walk} →
                </span>
              </StreetLink>
            </li>
          ))}
        </ul>

        <div className="grid gap-x-14 gap-y-12 border-t border-stone-900 pt-8 lg:grid-cols-2">
          <section aria-labelledby="how">
            <h2 id="how" className={h2}>{copy.how}</h2>
            <dl className="mt-4 space-y-4">
              {copy.steps.map(([device, text]) => (
                <div key={device}>
                  <dt className="font-bold text-stone-950">{device}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="know">
            <h2 id="know" className={h2}>{copy.know}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-6">
              {copy.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        </div>

        <footer className="border-t border-stone-200 pt-4 text-sm leading-7 text-stone-600">
          <p>{copy.made}</p>
          <p>
            <Link href={copy.back[1]} className="tm-link tm-link-row">
              {copy.back[0]}
            </Link>
          </p>
        </footer>
      </div>
    </main>
  );
}

/** 作品の一覧（/works、/en/works）に置く入口 */
export function StreetWalksBand({ locale }: { locale: Locale }) {
  const [title, text, button] = streetWalksCopy[locale].band;
  const street = streets[2];
  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      <Image src={street.image} alt={street.alt[locale]} width={1120} height={700} sizes="(min-width: 768px) 50vw, 100vw" className="w-full" />
      <div>
        <h2 className="text-3xl font-semibold text-stone-950">{title}</h2>
        <p className="mt-3 leading-8 text-stone-600">{text}</p>
        <CtaButton href={streetWalksPaths[locale]} trackingId="works_street_walks" className="mt-6">
          {button}
        </CtaButton>
      </div>
    </div>
  );
}
