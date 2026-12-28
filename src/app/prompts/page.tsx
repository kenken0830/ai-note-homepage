import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { PageHero } from "@/components/PageHero";
import { PageToc } from "@/components/PageToc";
import { PromptCopy } from "@/components/PromptCopy";
import { Section } from "@/components/Section";
import { adNotice, guideJob } from "@/data/jobs";
import { promptCategories } from "@/data/prompts";

const promptCount = promptCategories.reduce((sum, category) => sum + category.examples.length, 0);
const firstPrompt = promptCategories[0].examples[0];

export const metadata: Metadata = {
  title: `仕事で使えるAIの依頼文${promptCount}個｜議事録・読書メモ・振り返りをコピペで`,
  description: `会議メモ、読書メモ、学習、振り返りなど${promptCategories.length}つの用途の依頼文${promptCount}個。コピーして、自分のメモを続けて貼るだけで使えます。`,
  alternates: { canonical: "/prompts" },
};

const categories = promptCategories.map((category) => ({
  ...category,
  guide: category.relatedGuideSlug ? guideJob(category.relatedGuideSlug) : undefined,
}));

const adNoteId = "prompts-ad-note";
const showsAdNote = categories.some((category) => category.guide?.hasAd);

const usage = [
  "「依頼文をコピー」を押して、AIの入力欄に貼ります。",
  "その下に、自分のメモや下書きを貼って送ります。",
  "返ってきた内容は、事実や数字が元のメモと合っているかを確かめてから使います。",
];

export default function PromptsPage() {
  return (
    <main>
      <PageHero
        eyebrow="そのまま貼れる依頼文"
        title={["コピペで使える", `AIの依頼文${promptCount}個`]}
        description="コピーして、自分のメモを続けて貼るだけです。よく使う議事録の依頼文を、先に置きました。"
      >
        <div className="mt-5 max-w-[46rem]">
          <h2 id="first-prompt-title" className="font-serif text-lg font-bold leading-8 text-stone-950">
            {firstPrompt.title}
          </h2>
          <div className="mt-2">
            <PromptCopy text={firstPrompt.prompt} titleId="first-prompt-title" />
          </div>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <PageToc
            label="用途から選ぶ"
            items={categories.map((category) => ({
              href: `#${category.id}`,
              label: category.name,
              meta: `${category.examples.length}個`,
            }))}
          />

          <div className="grid gap-14">
            <div aria-labelledby="usage-title">
              <h2 id="usage-title" className="tm-kicker">
                使い方
              </h2>
              <ol className="tm-steps mt-3 max-w-[46rem]">
                {usage.map((step) => (
                  <li key={step}>
                    <p className="tm-steps-plain">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            {categories.map((category) => (
              <section key={category.id} id={category.id} className="scroll-mt-28" aria-labelledby={`${category.id}-title`}>
                <h2
                  id={`${category.id}-title`}
                  className="border-b border-stone-900 pb-3 text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold leading-[1.5] text-stone-950"
                >
                  {category.name}
                </h2>
                <p className="tm-lead mt-4">{category.description}</p>

                <div className="mt-6 grid max-w-[46rem] gap-8">
                  {category.examples.map((example) => (
                    <article key={example.id} aria-labelledby={`${example.id}-title`}>
                      <h3 id={`${example.id}-title`} className="font-serif text-lg font-bold leading-8 text-stone-950">
                        {example.title}
                      </h3>
                      <p className="mt-1 text-sm leading-7 text-stone-600">
                        <b className="mr-2 text-stone-950">使う場面</b>
                        {example.useCase}
                      </p>
                      <div className="mt-3">
                        <PromptCopy text={example.prompt} titleId={`${example.id}-title`} />
                      </div>
                    </article>
                  ))}
                </div>

                {category.guide ? (
                  <p className="tm-pair mt-4">
                    <span>準備から確認まで通して読む</span>
                    <Link
                      href={category.guide.href}
                      className="tm-link"
                      aria-describedby={category.guide.hasAd ? adNoteId : undefined}
                    >
                      {category.guide.job}
                      {category.guide.hasAd ? <sup aria-hidden="true">※</sup> : null}
                    </Link>
                  </p>
                ) : null}
              </section>
            ))}

            <div>
              <h2 className="text-xl font-bold leading-8 text-stone-950">続けて使うもの</h2>
              <p className="tm-pair mt-3">
                <span>自分の作業の抜け漏れを防ぐ</span>
                <Link href="/ai-use-cases/make-checklist" className="tm-link">
                  チェックリストを作る依頼文と、記入ずみの見本
                </Link>
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <CtaButton href="/free-starter-kit/prompt-10-pack.md">無料キットの10個を見る</CtaButton>
                <CtaButton href="/free" variant="secondary">
                  無料キットへ
                </CtaButton>
              </div>
            </div>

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
              プロンプトだけでなく、使う順番も決める。
            </h2>
            <p className="mt-3 max-w-2xl leading-8 text-stone-600">
              会議、読書、毎日note、商品化までの流れはワークフローに分けています。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton href="/workflows">ワークフローへ</CtaButton>
            <CtaButton href="/guides" variant="secondary">
              ガイドへ戻る
            </CtaButton>
          </div>
        </div>
      </Section>
    </main>
  );
}
