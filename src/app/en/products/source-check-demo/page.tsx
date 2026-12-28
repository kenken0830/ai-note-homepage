import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { SourceCheckDemo } from "@/components/SourceCheckDemo";
import { sourceCheckKit } from "@/data/storeProducts";

const title = "Would you publish this notice? Fix an AI draft in 3 questions";
const description =
  "A free three-question exercise. Compare a made-up AI draft with its source, find the wrong month, the wrong base for 90% and a claim with no data, then see the reasons. No sign-up.";
const canonical = "/en/products/source-check-demo";
const japanese = "/products/source-check-demo";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical, languages: { ja: japanese, en: canonical, "x-default": japanese } },
  openGraph: { title, description, url: canonical, locale: "en_US", type: "website" },
  twitter: { title, description },
};

export default function EnglishSourceCheckDemoPage() {
  return (
    <main lang="en" className="tm-shell py-10 sm:py-14">
      <div className="max-w-4xl space-y-12 leading-8 text-stone-700">
        <header className="space-y-4">
          <p className="tm-kicker">Free practice, 3 questions, fictional example</p>
          <h1 className="text-[1.75rem] font-bold leading-snug text-stone-950 sm:text-[2.6rem]">
            Would you publish this notice?
          </h1>
          <p className="max-w-[41rem] sm:text-lg sm:leading-9">
            You are the last person to check the staff newsletter. Compare the AI draft with its source and choose what to
            fix before it goes out.
          </p>
        </header>

        <SourceCheckDemo locale="en" />

        <section aria-labelledby="next" className="border-t border-stone-900 pt-8">
          <h2 id="next" className="text-xl font-bold leading-snug text-stone-950 sm:text-2xl">
            Checking the numbers in your own article
          </h2>
          <p className="mt-3 max-w-[41rem]">
            Our source-check kit is a Python tool. It compares the numbers in your article with a fact sheet of short
            quotes you copied from your sources, and points to the lines that do not match.
          </p>
          <p className="mt-3 max-w-[41rem]">
            The three questions above are not the tool’s screen or its results. A wrong base or a claim the source never
            made still needs a person to notice.
          </p>
          <p className="mt-3 max-w-[41rem]">
            The kit includes a guide and samples in English. The store page is in Japanese. It costs{" "}
            {sourceCheckKit.priceEn} for one person, and you pay and download on BOOTH.
          </p>
          <div className="mt-5">
            <CtaButton href={sourceCheckKit.hrefFromDemoEn} purpose="product_purchase" trackingId="demo_en_source-check-kit">
              See the kit on BOOTH (in Japanese)
            </CtaButton>
          </div>
          <p className="mt-4">
            <Link href="/en/products" className="tm-link tm-link-row">
              Products with English descriptions<span aria-hidden="true">→</span>
            </Link>
          </p>
          <p className="mt-6 text-sm leading-7 text-stone-600">This page was written with AI.</p>
        </section>
      </div>
    </main>
  );
}
