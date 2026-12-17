import { FieldBar, Finder, Matrix } from "./Comparison";
import type { Metadata } from "next";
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
    description: "映像、音楽、3D、業務自動化など11分野・33候補。得意な作業と課金単位を比べ、やり直しを含めた費用を試算できます。",
    choices: "選ぶ条件",
    trial: "購入前に試すこと",
    cost: "費用の見方",
    evidence: "自社の計測例",
    next: "商品・依頼・作品",
    alternate: "Read in English",
    kicker: "AIツール比較",
    titleParts: ["用途と費用で選ぶ、", "AIツール比較"],
    field: (n: number, total: number) => `分野 ${n}／${total}`,
    howHeading: "この比較の読み方",
    how: [
      ["分野を選ぶ", `${comparisonGuides.length}分野から、いまの仕事に近いものを選びます。製品名や用途でも探せます。`],
      ["同じ課題で候補を比べる", "分野ごとに共通の課題を一つ決め、候補の向いている作業、料金・利用枠、見落としやすい点を同じ形で並べています。"],
      ["費用を試算して保存する", "やり直しと作業時間を含めた1件あたりの費用を計算し、比較表をCSVで保存できます。入力は再読み込みで消えます。"],
    ],
    back: "分野の一覧へ戻る",
  },
  en: {
    title: "Compare tools by task and total cost",
    description: "Compare 33 options across 11 fields, from video and music to 3D and automation. Run a common test and estimate costs including rework.",
    choices: "When to choose",
    trial: "What to test before paying",
    cost: "How to price it",
    evidence: "From our production notes",
    next: "Products, commissions & published work",
    alternate: "日本語で読む",
    kicker: "Tool comparisons",
    titleParts: ["Compare tools by task and total cost"],
    field: (n: number, total: number) => `Field ${n} of ${total}`,
    howHeading: "How to read these comparisons",
    how: [
      ["Pick a field", "Choose the field closest to your task. You can also search by product or use."],
      ["Compare on one shared test", "Each field has a single test. Candidates are listed by best-suited task, pricing basis and what to check before choosing."],
      ["Estimate and save", "Work out the cost per accepted unit, including retries and labour, then download the table as CSV. Reloading clears entries."],
    ],
    back: "Back to all fields",
  },
} as const;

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
    <main lang={language} className="tm-tools">
      <div className="tm-shell">
        <header className="tm-tools-hero">
          <div className="tm-tools-hero-top">
            <p className="tm-kicker">{copy.kicker}</p>
            <Link
              href={toolsGuideHref[alternate]}
              hrefLang={alternate}
              lang={alternate}
              className="tm-link tm-link-row text-sm"
            >
              {copy.alternate}
            </Link>
          </div>
          <h1>
            {copy.titleParts.map((part) => (
              <span key={part} className="tm-ph">{part}</span>
            ))}
          </h1>
          <p className="tm-lead">{copy.description}</p>
        </header>

        <section aria-labelledby="how-heading" className="tm-tools-how">
          <h2 id="how-heading">{copy.howHeading}</h2>
          <ol>
            {copy.how.map(([title, text], index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <Finder language={language} />
      </div>

      <FieldBar language={language} />

      <div className="tm-shell">
        {comparisonGuides.map((guide, index) => (
          <article
            key={guide.id}
            id={guide.id}
            aria-labelledby={`${guide.id}-heading`}
            className="tm-field"
          >
            <header className="tm-field-head">
              <p className="tm-field-no">{copy.field(index + 1, comparisonGuides.length)}</p>
              <h2 id={`${guide.id}-heading`}>{guide.title[language]}</h2>
              <p className="tm-field-rule">
                <b>{copy.choices}</b>
                {guide.choices[language]}
              </p>
            </header>
            <div className="min-w-0">
              <Matrix id={guide.id} language={language} />
              <dl className="tm-facts mt-6">
                <div>
                  <dt>{copy.trial}</dt>
                  <dd>{guide.trial[language]}</dd>
                </div>
                <div>
                  <dt>{copy.cost}</dt>
                  <dd>{guide.cost[language]}</dd>
                </div>
                {guide.evidence && (
                  <div>
                    <dt>{copy.evidence}</dt>
                    <dd>{guide.evidence[language]}</dd>
                  </div>
                )}
              </dl>
              <p className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-sm">
                {guide.link && guide.id !== "voice" && guide.id !== "transcription" && (
                  <Link href={guide.link.href} className="tm-link tm-link-row">
                    {guide.link.label[language]}
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
                {guide.example && (
                  <Link
                    href={guide.example.href}
                    hrefLang={guide.example.hrefLang}
                    className="tm-link tm-link-row"
                  >
                    {guide.example.label[language]}
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
                <a href="#guide-index" className="tm-link tm-link-row">
                  {copy.back}
                  <span aria-hidden="true">↑</span>
                </a>
              </p>
            </div>
          </article>
        ))}

        <section id="destinations" aria-labelledby="destinations-heading" className="tm-tools-next">
          <h2 id="destinations-heading">{copy.next}</h2>
          <ul>
            {guideDestinations.map((destination) => (
              <li key={destination.href}>
                <CtaButton
                  href={destination.href}
                  variant="secondary"
                  trackingId={`tools_${language}_${destination.id}`}
                  className="whitespace-normal! text-left"
                >
                  {destination.label[language]}
                </CtaButton>
                <p>{destination.detail[language]}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
