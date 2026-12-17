import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { PageHero } from "@/components/PageHero";
import { PageToc } from "@/components/PageToc";
import { Section } from "@/components/Section";
import { adNotice, guideJob } from "@/data/jobs";
import { promptCategories } from "@/data/prompts";
import { workflows } from "@/data/workflows";

export const metadata: Metadata = {
  title: "AIノート活用ワークフロー",
  description:
    "会議メモ、読書メモ、毎日note、アイデアメモ、週次レビューを成果物へ変えるAIノート活用ワークフローを整理します。",
  alternates: { canonical: "/workflows" },
};

const items = workflows.map((workflow) => ({
  ...workflow,
  guide: workflow.relatedGuideSlug ? guideJob(workflow.relatedGuideSlug) : undefined,
  prompts: (workflow.promptCategoryIds ?? [])
    .map((id) => promptCategories.find((category) => category.id === id))
    .filter((category) => category !== undefined),
}));

const adNoteId = "workflows-ad-note";
const showsAdNote = items.some((item) => item.guide?.hasAd);

export default function WorkflowsPage() {
  return (
    <main>
      <PageHero
        eyebrow="作業の流れ"
        title="AIノートを、成果物へ変える流れ。"
        description={`メモを残すだけで終わらせず、議事録、学習ノート、ホームページ記事、商品案、改善計画へ変える流れを${workflows.length}つにまとめました。どれも3ステップで、最後に手元に残るものを示しています。`}
        primaryCta={{ label: "プロンプトを見る", href: "/prompts" }}
        secondaryCta={{ label: "無料キットへ", href: "/free" }}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <PageToc
            label="流れを選ぶ"
            items={items.map((item, index) => ({
              href: `#${item.id}`,
              label: item.title,
              meta: `${index + 1}`,
            }))}
          />

          <div className="grid gap-14">
            {items.map((item, index) => (
              <article key={item.id} id={item.id} className="scroll-mt-28" aria-labelledby={`${item.id}-title`}>
                <div className="tm-chapter">
                  <span className="tm-chapter-no" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h2 id={`${item.id}-title`} className="text-stone-950">
                    {item.title}
                  </h2>
                </div>
                <p className="tm-lead">{item.description}</p>

                <ol className="tm-steps mt-5 max-w-[46rem]">
                  {item.steps.map((step) => (
                    <li key={step}>
                      <p className="tm-steps-plain">{step}</p>
                    </li>
                  ))}
                </ol>

                <dl className="tm-facts max-w-[46rem]">
                  <div>
                    <dt>手元に残るもの</dt>
                    <dd>{item.output}</dd>
                  </div>
                  {item.prompts.length > 0 ? (
                    <div className="tm-facts-links">
                      <dt>使う依頼文</dt>
                      <dd className="flex flex-wrap gap-x-5">
                        {item.prompts.map((category) => (
                          <Link key={category.id} href={`/prompts#${category.id}`} className="tm-link tm-link-row">
                            プロンプト集の「{category.name}」
                          </Link>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                  {item.guide ? (
                    <div className="tm-facts-links">
                      <dt>通して読む手順</dt>
                      <dd>
                        <Link
                          href={item.guide.href}
                          className="tm-link tm-link-row"
                          aria-describedby={item.guide.hasAd ? adNoteId : undefined}
                        >
                          {item.guide.job}
                          {item.guide.hasAd ? <sup aria-hidden="true">※</sup> : null}
                        </Link>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </article>
            ))}

            {showsAdNote ? (
              <p id={adNoteId} className="text-sm leading-7 text-stone-600">
                ※ {adNotice}
              </p>
            ) : null}
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-[clamp(1.45rem,2.8vw,2.1rem)] font-bold leading-[1.45] text-stone-950">
              流れは、試しながら直していく。
            </h2>
            <p className="mt-3 max-w-2xl leading-8 text-stone-600">
              ここに載せた流れは、noteで試した内容をもとに見直しています。見直した内容は更新情報に載せます。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton href="/updates">更新情報へ</CtaButton>
            <CtaButton href="/guides" variant="secondary">
              完全ガイドへ
            </CtaButton>
          </div>
        </div>
      </Section>
    </main>
  );
}
