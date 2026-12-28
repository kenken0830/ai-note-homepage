import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { CtaButton } from "@/components/CtaButton";
import { ToolFrame } from "@/components/ToolFrame";
import type { FreeToolCopy } from "@/data/freeTools";

const h2 = "text-xl font-bold leading-snug text-stone-950 sm:text-2xl";

const labels = {
  ja: {
    how: "使い方",
    limits: "できない事・分からない事",
    noScript: "この道具を使うには、ブラウザの JavaScript を有効にしてください。",
    made: "この道具とページは、AIと一緒に作っています。",
    back: ["ほかの計算ツールと記事を見る", "/guides"],
  },
  en: {
    how: "How to use it",
    limits: "What it cannot do",
    noScript: "Turn on JavaScript in your browser to use this tool.",
    made: "I made this tool and page with AI.",
    back: ["Other pages in English", "/en"],
  },
} as const;

/** 画像を端末の中だけで調べる、無料の道具のページ。文は data/freeTools.ts に置く。 */
export function FreeToolPage({ locale, copy, children }: { locale: "ja" | "en"; copy: FreeToolCopy; children?: ReactNode }) {
  const label = labels[locale];

  return (
    <main lang={locale} className="tm-shell py-6 sm:py-10">
      <div className="space-y-12 leading-8 text-stone-700">
        <div>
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
          <div className="pt-5">
            <noscript>
              <p>{label.noScript}</p>
            </noscript>
            <ToolFrame src={copy.frame} title={copy.frameTitle} />
          </div>
        </div>

        <div className="grid gap-x-14 gap-y-12 border-t border-stone-900 pt-8 lg:grid-cols-2">
          <section aria-labelledby="how">
            <h2 id="how" className={h2}>{label.how}</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-6">
              {copy.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          <section aria-labelledby="limits">
            <h2 id="limits" className={h2}>{label.limits}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-6">
              {copy.limits.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </section>
        </div>

        {children}

        {copy.next ? (
          <section
            aria-labelledby="next"
            className="grid items-center gap-6 border-t border-stone-900 pt-8 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-10"
          >
            <figure className="w-32 sm:w-40">
              <Image
                src={copy.next.image}
                alt={copy.next.alt}
                width={720}
                height={1280}
                sizes="160px"
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="mt-2 text-sm leading-6 text-stone-600">{copy.next.caption}</figcaption>
            </figure>
            <div>
              <h2 id="next" className={h2}>{copy.next.heading}</h2>
              <p className="mt-3 max-w-[41rem]">{copy.next.text}</p>
              <div className="mt-5">
                <CtaButton href={copy.next.href} purpose="commission_3d" trackingId={copy.next.trackingId}>
                  {copy.next.button}
                </CtaButton>
              </div>
            </div>
          </section>
        ) : null}

        <footer className="border-t border-stone-200 pt-4 text-sm leading-7 text-stone-600">
          <p>{label.made}</p>
          <p>
            <Link href={label.back[1]} className="tm-link tm-link-row">
              {label.back[0]}
            </Link>
          </p>
        </footer>
      </div>
    </main>
  );
}
