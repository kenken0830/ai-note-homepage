import { Fragment } from "react";
import Link from "next/link";
import { ToolNext } from "@/components/ToolNext";
import { gameTextCheckCopy } from "@/data/gameTextCheck";

const h2 = "text-2xl font-bold text-stone-950";
const button =
  "inline-flex min-h-12 max-w-full items-center justify-center rounded-[2px] border px-5 py-3 text-center text-sm font-bold leading-6 transition-colors";

/** 道具は1枚のHTML（public/game-text-check/game-text-check.html）。枠に入れず、そのまま開く。 */
export function GameTextCheckPage({ locale }: { locale: "ja" | "en" }) {
  const copy = gameTextCheckCopy[locale];
  const { large, small, alt, caption } = copy.picture;

  return (
    <main lang={locale} className="tm-shell py-10 sm:py-14">
      <div className="max-w-5xl space-y-12 leading-7 text-stone-700">
        <header className="space-y-4 border-b border-stone-900 pb-8">
          <p className="tm-kicker">{copy.kicker}</p>
          <h1 className="text-3xl font-bold leading-tight text-stone-950 sm:text-[2.75rem]">
            {copy.h1.map((part, index) => (
              <Fragment key={part}>
                {locale === "en" && index > 0 ? " " : null}
                <span className="tm-ph">{part}</span>
              </Fragment>
            ))}
          </h1>
          <p className="max-w-3xl text-base leading-8 sm:text-lg">{copy.lead}</p>
          <p className="flex flex-wrap gap-3">
            <a href={copy.openHref} className={`${button} border-teal-700 bg-teal-700 text-white hover:border-teal-900 hover:bg-teal-900`}>
              {copy.open}
            </a>
            <a href={copy.sampleHref} className={`${button} border-stone-900 bg-white text-stone-950 hover:border-teal-700 hover:text-teal-700`}>
              {copy.sample}
            </a>
          </p>
        </header>

        <figure className="max-w-3xl">
          <picture className="block">
            <source media="(min-width: 640px)" srcSet={large.src} width={large.width} height={large.height} />
            <img src={small.src} width={small.width} height={small.height} alt={alt} className="h-auto w-full" />
          </picture>
          <figcaption className="mt-2 text-sm">{caption}</figcaption>
        </figure>

        <section className="max-w-3xl space-y-4" aria-labelledby="finds">
          <h2 id="finds" className={h2}>{copy.findsHeading}</h2>
          <dl className="divide-y divide-stone-200 border-y border-stone-200">
            {copy.finds.map(([name, text]) => (
              <div key={name} className="grid gap-x-6 py-3 sm:grid-cols-[14rem_minmax(0,1fr)]">
                <dt className="font-bold text-stone-950">{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="max-w-3xl space-y-4" aria-labelledby="use">
          <h2 id="use" className={h2}>{copy.useHeading}</h2>
          <ol className="list-decimal space-y-2 pl-6">
            {copy.use.map((text) => <li key={text}>{text}</li>)}
          </ol>
        </section>

        <section className="max-w-3xl space-y-4" aria-labelledby="limits">
          <h2 id="limits" className={h2}>{copy.limitsHeading}</h2>
          <ul className="list-disc space-y-2 pl-6">
            {copy.limits.map((text) => <li key={text}>{text}</li>)}
          </ul>
        </section>

        <section className="max-w-3xl space-y-4" aria-labelledby="unity">
          <h2 id="unity" className={h2}>{copy.testHeading}</h2>
          {copy.test.map((text) => <p key={text}>{text}</p>)}
        </section>

        <section className="max-w-3xl space-y-4" aria-labelledby="privacy">
          <h2 id="privacy" className={h2}>{copy.privacyHeading}</h2>
          <p>{copy.privacy}</p>
          <p>{copy.ai}</p>
        </section>

        {locale === "ja" ? (
          <ToolNext current="/tools/game-text-check" />
        ) : (
          <p className="border-t border-stone-900 pt-6">
            <Link href="/en" className="tm-link tm-link-row">More tools and works in English</Link>
          </p>
        )}
      </div>
    </main>
  );
}
