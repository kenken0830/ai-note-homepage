import type { Metadata } from "next";

import { CtaButton } from "@/components/CtaButton";
import { JobIndex } from "@/components/JobIndex";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { freeGuides, freeKitFiles } from "@/data/freeKit";
import { guideJobs, kitCompanionSlugs } from "@/data/jobs";

export const metadata: Metadata = {
  title: "無料スターターキット",
  description:
    "AIノート基本テンプレート、プロンプト10個、1週間導入ガイドをまとめた無料スターターキットと、AIアニメ動画の作り方などの無料PDFガイドです。登録なしで、ファイルをそのまま開けます。",
  alternates: { canonical: "/free" },
};

const firstDay = [
  "基本テンプレートを開き、「1. 目的」に、今日片づけたいことを1行で書く。",
  "「3. AIへの依頼」の文をコピーし、手元のメモや記事を貼ってAIに渡す。",
  "返ってきた要点を3つ残し、「5. 自分の判断」に、そのまま使わない点を1行書く。",
];

const [firstFile] = freeKitFiles;
const companionGuides = guideJobs(kitCompanionSlugs);

export default function FreePage() {
  return (
    <main>
      <PageHero
        eyebrow="登録なしで使える配布物"
        title="AIノートを1週間だけ試す、無料スターターキット。"
        description="基本テンプレート、プロンプト10個、1週間導入ガイドをMarkdownファイルとして公開しています。"
        primaryCta={{
          label: "基本テンプレートを開く",
          href: "/free-starter-kit/ai-note-basic-template.md",
          eventName: "free_kit_click",
          trackingId: "free_hero",
        }}
        secondaryCta={{
          label: "AI活用手順を見る",
          href: "/ai-use-cases",
          eventName: "article_cta_click",
          trackingId: "free_hero",
        }}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="キットの中身"
              title={`${freeKitFiles.length}つのファイルを、開く順に`}
              description="全部を読む必要はありません。まずテンプレート、次にプロンプト、最後に1週間導入ガイドの順で進めます。"
            />
            <p className="tm-note mt-5">
              ファイルはMarkdown形式のテキストです。メモアプリやエディタに貼り付けて使えます。メールアドレスの登録は不要です。
            </p>
          </div>
          <ol className="tm-steps">
            {freeKitFiles.map((file) => (
              <li key={file.id}>
                <p className="text-sm font-bold text-stone-500">{file.step}</p>
                <h3 className="text-lg font-bold leading-snug text-stone-950">{file.title}</h3>
                <p className="tm-steps-text mt-1">{file.description}</p>
                <p>
                  <a href={file.href} className="tm-link tm-link-row" aria-label={`${file.title}のファイルを開く`}>
                    ファイルを開く<span aria-hidden="true">→</span>
                  </a>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="free-guides">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="無料PDFガイド"
              title="テーマごとの作り方を、1冊のPDFに"
              description="調べた内容を、手順・テンプレート・チェックリストにまとめたPDFです。メールアドレスの登録なしで開けます。"
            />
            <p className="tm-note mt-5">
              料金や仕様は、各ガイドに書いた調査日の時点の情報です。使う前に、各サービスの公式ページで確認してください。
            </p>
          </div>
          <ul className="tm-steps">
            {freeGuides.map((guide) => (
              <li key={guide.id}>
                <p className="text-sm font-bold text-stone-500">
                  {guide.format}・{guide.researchedAt}時点
                </p>
                <h3 className="text-lg font-bold leading-snug text-stone-950">{guide.title}</h3>
                <p className="tm-steps-text mt-1">{guide.description}</p>
                <ul className="tm-points mt-3">
                  {guide.contents.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-4">
                  <CtaButton
                    href={guide.href}
                    file
                    eventName="free_kit_click"
                    trackingId={`free_guide_${guide.id}`}
                  >
                    {`${guide.title.replace(/（.*）$/, "")}のPDFを開く`}
                  </CtaButton>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="distribution-status" tone="soft">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="1日目の使い方"
              title="まず、AIノートを1枚だけ作る"
              description="最初はテンプレートを開き、プロンプトを1つ試します。慣れてきたら、1週間導入ガイドに沿って続けてください。"
            />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CtaButton
                href={firstFile.href}
                eventName="free_kit_click"
                trackingId="free_start_here"
              >
                まずこれを開く
              </CtaButton>
              <CtaButton href="/start" variant="secondary">
                はじめての方へ戻る
              </CtaButton>
            </div>
          </div>
          <ol className="tm-steps">
            {firstDay.map((line) => (
              <li key={line}>
                <p className="tm-steps-title font-normal">{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="一緒に読む記事"
              title="テンプレートを、実際の仕事に当てはめる"
              description="会議メモや週報にテンプレートを使ってみましょう。手順と依頼文をそのまま試せます。"
            />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CtaButton
                href="/library"
                variant="secondary"
                eventName="article_cta_click"
                trackingId="free_related"
              >
                記事ライブラリへ
              </CtaButton>
              <CtaButton href="/ai-use-cases" variant="secondary">
                公開中の手順を見る
              </CtaButton>
            </div>
          </div>
          <div>
            <JobIndex items={companionGuides} noteId="free-guides-ad-note" />
          </div>
        </div>
      </Section>
    </main>
  );
}
