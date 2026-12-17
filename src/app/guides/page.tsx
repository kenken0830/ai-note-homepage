import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { JobIndex } from "@/components/JobIndex";
import { PageHero } from "@/components/PageHero";
import { PageToc } from "@/components/PageToc";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { freeKitFiles } from "@/data/freeKit";
import { guideNextPages, guideSections, noteTemplateOutline } from "@/data/guides";
import { calculators, freeTierArticles } from "@/data/jobs";

export const metadata: Metadata = {
  title: "AIノート完全ガイド",
  description:
    "AIノートとは何か、普通のメモとの違い、AIに渡しやすいメモの取り方、要約・TODO化・記事化・学習ノート化の流れを整理します。",
  alternates: { canonical: "/guides" },
};

const template = freeKitFiles.find((file) => file.id === "template");

const tocItems = [
  ...guideSections.map((section, index) => ({
    href: `#${section.id}`,
    label: section.title,
    meta: `${index + 1}`,
  })),
  { href: "#template", label: "1枚の型で確かめる", meta: `${guideSections.length + 1}` },
];

/** 「素材: 会議メモ…」の形の要点は、見出しと説明に分けて見せる。 */
function Point({ text }: { text: string }) {
  const [label, ...rest] = text.split(": ");
  if (rest.length === 0) return <span>{text}</span>;
  return (
    <span>
      <b>{label}</b>
      {rest.join(": ")}
    </span>
  );
}

export default function GuidesPage() {
  return (
    <main>
      <PageHero
        eyebrow="考え方の整理"
        title="AIノート完全ガイド。"
        description={`AIノートの考え方を、${guideSections.length}つの節と1枚の型で整理します。やりたいこと別の手順は「仕事別の手順」、そのまま貼れる依頼文は「プロンプト集」、作業の流れは「ワークフロー」に分けています。`}
        primaryCta={{ label: "AIでできることを見る", href: "/ai-use-cases" }}
        secondaryCta={{ label: "無料キットを見る", href: "/free" }}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <PageToc label="このページの目次" items={tocItems} />

          <div className="grid gap-14">
            {guideSections.map((section, index) => (
              <article key={section.id} id={section.id} className="scroll-mt-28" aria-labelledby={`${section.id}-title`}>
                <div className="tm-chapter">
                  <span className="tm-chapter-no" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h2 id={`${section.id}-title`} className="text-stone-950">
                    {section.title}
                  </h2>
                </div>
                <p className="tm-lead">{section.description}</p>
                <ul className="tm-points mt-5 max-w-[46rem]">
                  {section.points.map((point) => (
                    <li key={point}>
                      <Point text={point} />
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <article id="template" className="scroll-mt-28" aria-labelledby="template-title">
              <div className="tm-chapter">
                <span className="tm-chapter-no" aria-hidden="true">
                  {guideSections.length + 1}
                </span>
                <h2 id="template-title" className="text-stone-950">
                  1枚の型で確かめる
                </h2>
              </div>
              <p className="tm-lead">
                無料キットの基本テンプレートは、ここまでの考え方を{noteTemplateOutline.length}つの欄にしたものです。上から順に埋めると、AIに渡す素材と、あとで使う自分の判断が1枚に残ります。ファイルの末尾には、関連ページへのリンクも載せています。
              </p>
              <ol className="tm-steps mt-5 max-w-[46rem]">
                {noteTemplateOutline.map((item) => (
                  <li key={item.title}>
                    <p className="tm-steps-title">{item.title}</p>
                    <p className="tm-steps-text">{item.text}</p>
                  </li>
                ))}
              </ol>
              {template ? (
                <p className="mt-4">
                  <Link href={template.href} className="tm-link tm-link-row">
                    {template.title}のファイルを開く
                  </Link>
                </p>
              ) : null}
            </article>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <SectionHeading
            eyebrow="次に読む"
            title="考え方を、実際の仕事で使う"
            description="ここまでは考え方の整理です。具体的な進め方は、目的に合わせて次のページを開いてください。"
          />
          <ul className="tm-index">
            {guideNextPages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="tm-index-row">
                  <span className="tm-index-title">{page.label}</span>
                  <span className="tm-index-text">{page.text}</span>
                  <span className="tm-index-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <SectionHeading
            eyebrow="記事と計算ツール"
            title="契約や計算の前に確かめる"
            description="道具を契約する前に無料の範囲で足りるかを確かめる記事と、登録なしで使える計算ツールです。"
          />
          <div>
            <JobIndex
              items={[...freeTierArticles, ...calculators]}
              noteId="guides-tools-ad-note"
              placement="guides_related"
            />
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-[clamp(1.45rem,2.8vw,2.1rem)] font-bold leading-[1.45] text-stone-950">
              最初は無料キットで1週間だけ試す。
            </h2>
            <p className="mt-3 max-w-2xl leading-8 text-stone-600">
              基本テンプレート、プロンプト10個、7日間導入ガイドを使うと、このガイドの内容をすぐに試せます。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton href="/free">無料キットへ</CtaButton>
            <CtaButton href="/workflows" variant="secondary">
              ワークフローを見る
            </CtaButton>
          </div>
        </div>
      </Section>
    </main>
  );
}
