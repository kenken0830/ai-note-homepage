import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FactoryDemo } from "@/components/FactoryDemo";
import { Film, MinutesLab, VoiceLab } from "@/components/StudioLab";
import { siteConfig } from "@/config/site";
import { comparisonGuides, toolsGuideHref } from "@/data/comparisonGuides";
import { fields } from "@/data/comparisonLibrary";
import { elevenLabsReview } from "@/data/elevenLabsReview";
import {
  englishFieldGroups,
  englishMatrixHeadings,
  englishPages,
  japaneseOnlyPages,
  type EnglishPage,
} from "@/data/english";

const pageTitle = "Explore 3D, music and AI workflows";
const pageDescription =
  "Tasmio AI’s English guide to comparing tools across 11 fields, with playable examples and project guides.";
const shareImage = "/d-studio/cqsa-cover.png";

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
    images: [{ url: shareImage, width: 1950, height: 1300 }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [shareImage],
  },
};

const toolsHref = toolsGuideHref.en;
const sampleFieldId = "voice";
const sampleField = fields[sampleFieldId];
const sampleGuide = comparisonGuides.find((guide) => guide.id === sampleFieldId);
const measured = comparisonGuides.filter((guide) => guide.evidence);
const optionCount = comparisonGuides.reduce((total, guide) => total + fields[guide.id].candidates.length, 0);
const { exampleVideo } = elevenLabsReview;
// The two Japanese articles that carry an affiliate link keep this notice right before the link.
const affiliateNotice = "Japanese guide · Contains an affiliate link.";

function PageIndex({ items, japanese = false }: { items: EnglishPage[]; japanese?: boolean }) {
  return (
    <ul className="tm-index">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="tm-index-row" hrefLang={japanese ? "ja" : undefined}>
            <span className="tm-index-title">
              {item.title}
              {japanese ? " (Japanese)" : ""}
            </span>
            <span className="tm-index-text">{item.text}</span>
            <span className="tm-index-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main lang="en" className="tm-home">
      <section className="tm-home-hero">
        <div className="tm-shell">
          <div className="tm-home-top">
            <div>
              <p className="tm-kicker">Tasmio AI in English</p>
              <h1 className="tm-home-title">
                <span className="tm-ph">Pick the job.</span>{" "}
                <span className="tm-ph">Compare the tools,</span>{" "}
                <span className="tm-ph">and what they cost.</span>
              </h1>
            </div>
            <div>
              <p className="tm-lead">
                Narration, video, 3D assets, meeting minutes, automation. Each field has one shared test, and the
                candidates are listed with their pricing basis and what to check before you pay.
              </p>
              <p className="tm-note mt-5">
                The comparisons and our studio pages are in English. Step-by-step guides are in Japanese, and links
                to them say so.
              </p>
            </div>
          </div>

          <nav aria-labelledby="pick-heading" className="tm-pick">
            <h2 id="pick-heading" className="tm-pick-heading">
              What do you need to get done?
            </h2>
            <div className="tm-pick-groups">
              {englishFieldGroups.map((group) => (
                <section key={group.id} className="tm-pick-group" aria-labelledby={`pick-${group.id}`}>
                  <h3 id={`pick-${group.id}`}>
                    {group.title}
                    <small>{group.note}</small>
                  </h3>
                  <ol className="tm-pick-list">
                    {group.fieldIds.map((id, index) => {
                      const guide = comparisonGuides.find((item) => item.id === id);
                      if (!guide) return null;
                      return (
                        <li key={id}>
                          <Link href={`${toolsHref}#${id}`} className="tm-pick-row">
                            <span className="tm-pick-no" aria-hidden="true">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="tm-pick-job">{guide.title.en}</span>
                            <span className="tm-pick-meta">
                              {fields[id].candidates.map((candidate) => candidate.name).join(" · ")}
                            </span>
                            <span className="tm-pick-arrow" aria-hidden="true">
                              →
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              ))}
            </div>
            <p className="tm-pick-more">
              <Link href={toolsHref} className="tm-link tm-link-row">
                Search all {comparisonGuides.length} fields and {optionCount} options
                <span aria-hidden="true">→</span>
              </Link>
            </p>
          </nav>
        </div>
      </section>

      <section className="tm-home-band" aria-labelledby="sample-heading">
        <div className="tm-shell">
          <div className="tm-home-head">
            <p className="tm-kicker">One comparison as a sample</p>
            <h2 id="sample-heading">
              <span className="tm-ph">Differences and limits show up</span>{" "}
              <span className="tm-ph">when every tool gets the same test.</span>
            </h2>
            <p className="tm-lead">
              Each field has a single test. Candidates are listed by best-suited task, pricing basis and what to check
              before choosing. Narration is shown here: listen first, then count the characters.
            </p>
          </div>

          {sampleGuide ? (
            <div className="tm-sample">
              <div className="tm-sample-task">
                <p className="tm-sample-label">Shared test</p>
                <p className="tm-sample-quote">{sampleField.en[0]}</p>
                <p className="tm-sample-how">{sampleGuide.trial.en}</p>
              </div>
              <h3 className="tm-sample-title">Narration candidates</h3>
              <ul className="tm-sample-columns">
                {sampleField.candidates.map((candidate) => (
                  <li key={candidate.name}>
                    <h4>{candidate.name}</h4>
                    <dl>
                      {candidate.en.map((text, index) => (
                        <div key={englishMatrixHeadings[index]}>
                          <dt>{englishMatrixHeadings[index]}</dt>
                          <dd>{text}</dd>
                        </div>
                      ))}
                    </dl>
                  </li>
                ))}
              </ul>
              <p className="tm-sample-foot">
                <Link href={`${toolsHref}#${sampleFieldId}`} className="tm-link tm-link-row">
                  Open the comparison with official price pages and a cost estimate
                  <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          ) : null}

          <div className="tm-listen-grid">
            <div>
              <Film
                id={exampleVideo.id}
                title={exampleVideo.title}
                excerpt={exampleVideo.excerpt}
                headingLevel="h3"
                en
              />
              <p className="tm-note mt-4">
                An excerpt from one of our own English explainer videos (script:{" "}
                {exampleVideo.characters.toLocaleString("en-US")} characters). Judge the voice and clarity with your
                own script as well.
              </p>
            </div>
            <div>
              <VoiceLab en headingLevel="h3" />
              <p className="mt-4 text-sm leading-7 text-stone-700">{affiliateNotice}</p>
              <p>
                <Link href="/tools/elevenlabs" hrefLang="ja" className="tm-link tm-link-row">
                  Estimate ElevenLabs usage<span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="tm-home-plain" aria-labelledby="try-heading">
        <div className="tm-shell">
          <div className="tm-home-head">
            <p className="tm-kicker">Try before you subscribe</p>
            <h2 id="try-heading">
              <span className="tm-ph">Work through a small example</span>{" "}
              <span className="tm-ph">before you pay for a tool.</span>
            </h2>
            <p className="tm-lead">
              For a short meeting, your own notes may be enough. Two exercises with made-up data: separate what was
              decided from what is still open, then match three orders against their payments.
            </p>
          </div>
          <div className="tm-listen-grid">
            <div>
              <MinutesLab en headingLevel="h3" />
              <p className="mt-4 text-sm leading-7 text-stone-700">{affiliateNotice}</p>
              <p>
                <Link href="/ai-use-cases/meeting-notes-to-minutes" hrefLang="ja" className="tm-link tm-link-row">
                  Read the minutes guide and Notta overview<span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
            <div>
              <FactoryDemo en headingLevel="h3" />
              <p className="mt-4">
                <Link href={`${toolsHref}#automation`} className="tm-link tm-link-row">
                  Compare automation tools on the same mock requests<span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="tm-home-band" aria-labelledby="measured-heading">
        <div className="tm-shell">
          <div className="tm-home-head">
            <p className="tm-kicker">From our production notes</p>
            <h2 id="measured-heading">
              <span className="tm-ph">What we measured,</span>{" "}
              <span className="tm-ph">and what we have not.</span>
            </h2>
            <p className="tm-lead">
              These figures come from our own productions. Fields without a line here rely on official price pages
              and the shared test, which you run yourself.
            </p>
          </div>
          <dl className="tm-facts mt-7 max-w-[52rem]">
            {measured.map((guide) => (
              <div key={guide.id}>
                <dt>{guide.title.en}</dt>
                <dd>{guide.evidence?.en}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="tm-home-plain" aria-labelledby="works-heading">
        <div className="tm-shell tm-home-works">
          <figure>
            <Image
              src="/d-studio/cqsa-cover.png"
              alt="Sci-fi transmitter with a blue lens and violet fins"
              width={1950}
              height={1300}
              sizes="(max-width: 62rem) 100vw, 34rem"
            />
            <figcaption>Our 3D asset “Cyber Quantum Signal Amplifier”</figcaption>
          </figure>
          <div>
            <p className="tm-kicker">Our own work</p>
            <h2 id="works-heading">
              <span className="tm-ph">The examples are films, music</span>{" "}
              <span className="tm-ph">and 3D assets we made.</span>
            </h2>
            <p className="tm-lead">
              Play the videos, background music and narration on the page. For 3D assets, check the contents and the
              price at the store.
            </p>
            <p className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
              <Link href="/en/works" className="tm-link tm-link-row">
                Browse works and stores<span aria-hidden="true">→</span>
              </Link>
              <Link href="/en/works/yorube" className="tm-link tm-link-row">
                Try the convenience-store kit layout<span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="tm-home-band" aria-labelledby="pages-heading">
        <div className="tm-shell">
          <div className="tm-home-head">
            <p className="tm-kicker">Where to go next</p>
            <h2 id="pages-heading">Pages in English, and pages in Japanese.</h2>
          </div>
          <div className="tm-listen-grid">
            <div>
              <h3 className="tm-try-title">In English</h3>
              <PageIndex items={englishPages} />
            </div>
            <div>
              <h3 className="tm-try-title">In Japanese</h3>
              <PageIndex items={japaneseOnlyPages} japanese />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
