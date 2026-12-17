import type { Metadata } from "next";
import Link from "next/link";
import { JobIndex } from "@/components/JobIndex";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { publishedExperiments } from "@/data/experiments";
import { freeTierArticles } from "@/data/jobs";

export const metadata: Metadata = {
  title: "独自実験",
  description:
    "同じ課題で条件をそろえてAIツールを試し、費用や手戻りの違いを数字で確かめた記録を載せるページです。",
  alternates: { canonical: "/experiments" },
  robots: {
    index: publishedExperiments.length > 0,
    follow: publishedExperiments.length > 0,
  },
};

const dateFormat = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const policy = [
  {
    title: "条件をそろえる",
    text: "同じ課題、同じ入力で試し、何を変えて比べたのかを書きます。",
  },
  {
    title: "数字には根拠を添える",
    text: "数値は、実際に測ったものか、出典を示せるものだけを載せます。",
  },
  {
    title: "考察は複数の立場で確かめる",
    text: "仮説を確かめる立場、批判する立場、まとめる立場に分けてAIに検討させ、一致した点だけを考察に残します。",
  },
];

export default function ExperimentsPage() {
  const hasExperiments = publishedExperiments.length > 0;

  return (
    <main>
      <PageHero
        eyebrow="検証の記録"
        title="条件をそろえて、AIを数字で確かめる。"
        description={
          hasExperiments
            ? "同じ課題で条件をそろえ、費用や手戻りの違いを確かめた記録です。"
            : "同じ課題で条件をそろえ、費用や手戻りの違いを確かめた記録を載せるページです。いま公開している記録はありません。"
        }
        primaryCta={{ label: "AIでできることへ戻る", href: "/ai-use-cases" }}
        secondaryCta={{ label: "更新情報を見る", href: "/updates" }}
      />

      <Section>
        {hasExperiments ? (
          <>
            <SectionHeading eyebrow="公開中の記録" title="検証の一覧" />
            <ul className="tm-log mt-8">
              {publishedExperiments.map((exp) => (
                <li key={exp.id}>
                  <p className="tm-log-meta">
                    <time dateTime={exp.conductedAt}>{dateFormat.format(new Date(exp.conductedAt))}</time>
                    <span>{exp.category}</span>
                  </p>
                  <div>
                    <h3 className="tm-log-title">
                      <Link href={`/experiments/${exp.slug}`}>{exp.title}</Link>
                    </h3>
                    <p className="tm-log-text">{exp.description}</p>
                    <p className="tm-log-text">
                      <b className="mr-2 text-stone-950">比べたもの</b>
                      {exp.subjects.join("／")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <SectionHeading
              eyebrow="いま読める記事"
              title="数字で確かめた記事は、こちらにあります"
              description="検証の記録はまだ公開していません。料金と使える量を、公開した台本や公式の料金表から数えた記事は、次の2本です。"
            />
            <div>
              <JobIndex items={freeTierArticles} noteId="experiments-ad-note" />
              <p className="mt-4">
                <Link href="/tools" className="tm-link tm-link-row">
                  AIツール比較で、分野ごとの候補と課金単位を見る
                </Link>
              </p>
            </div>
          </div>
        )}
      </Section>

      <Section tone="soft">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <SectionHeading
            eyebrow="方針"
            title="検証の記録に書くこと"
            description="記録を公開するときは、次の3つを守ります。"
          />
          <dl className="tm-facts">
            {policy.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </main>
  );
}
