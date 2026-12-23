import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CtaButton } from "@/components/CtaButton";
import { SiteSearch } from "@/components/SiteSearch";
import { Film, MinutesLab, VoiceLab } from "@/components/StudioLab";
import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";
import { comparisonGuides } from "@/data/comparisonGuides";
import { fields } from "@/data/comparisonLibrary";
import { elevenLabsReview } from "@/data/elevenLabsReview";
import {
  adNotice,
  calculators,
  comparisonJob,
  freeTierArticles,
  guideJob,
  homeComparisonIds,
  type JobEntry,
} from "@/data/jobs";
import { siteSearchEntries } from "@/lib/siteIndex";

// トップで最初に案内する手順（最大5件）。
const recommendedSlugs = [
  "meeting-notes-to-minutes",
  "find-routine-automation",
  "make-weekly-report",
  "make-prompt-template",
  "make-checklist",
];

export const metadata: Metadata = {
  title: { absolute: "Tasmio AI ｜ 仕事のAI手順とツール比較、映像・音楽・3Dの作例" },
  description:
    "議事録、週報、ナレーション、3D素材。仕事ごとに、AIで進める手順と依頼文、ツールの課金単位と契約前の注意点をまとめた日本語ガイド。音声の試聴と使用量の見積もりもできます。",
  alternates: { canonical: "/", languages: { ja: "/", en: "/en", "x-default": "/" } },
};

const isJob = (item: JobEntry | undefined): item is JobEntry => Boolean(item);
const guideJobs = recommendedSlugs.map(guideJob).filter(isJob);
const comparisonJobs = homeComparisonIds.map(comparisonJob).filter(isJob);
const trialJobs = [...freeTierArticles.filter((item) => !item.hasAd), ...calculators];

const sampleFieldId = "voice";
const sampleField = fields[sampleFieldId];
const sampleGuide = comparisonGuides.find((guide) => guide.id === sampleFieldId);
const matrixHeadings = ["向いている作業", "料金・利用枠", "見落としやすい点"];
const { exampleVideo, sample } = elevenLabsReview;

function PickList({ items, noteId }: { items: JobEntry[]; noteId: string }) {
  return (
    <ol className="tm-pick-list">
      {items.map((item, index) => (
        <li key={item.id}>
          <Link
            href={item.href}
            className="tm-pick-row"
            aria-describedby={item.hasAd ? noteId : undefined}
          >
            <span className="tm-pick-no" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="tm-pick-job">
              {item.job}
              {item.hasAd ? <sup aria-hidden="true">※</sup> : null}
            </span>
            <span className="tm-pick-meta">
              {item.kind === "手順" ? `手順・${item.meta}` : item.gain}
            </span>
            <span className="tm-pick-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <main className="tm-home">
      <section className="tm-home-hero">
        <div className="studio-opening">
          <Image src="/studio-hero.webp" alt="" priority fill sizes="100vw" className="object-cover" />
          <div className="tm-shell">
            <p lang="en">Tasmio AI</p>
            <h1 className="tm-home-title">AIでつくる。<br />作品から学ぶ。</h1>
            <div className="opening-links">
              <Link href="/works">映像・音楽・3Dを見る <span aria-hidden="true">↗</span></Link>
              <Link href="/tools">道具を比較する</Link>
            </div>
          </div>
        </div>
        <div className="tm-shell">
          <div className="tm-home-top">
            <div>
              <h2 className="tm-kicker">仕事で使うAIの実践ガイド</h2>
              <p className="tm-job-title">やりたい仕事から、<br />手順と道具を選ぶ。</p>
            </div>
            <div>
              <p className="tm-lead">
                議事録、週報、ナレーション、3D素材。仕事ごとに、試す手順と、道具の課金単位・契約前の注意点をまとめています。
              </p>
              <div id="search" className="mt-5 scroll-mt-24">
                <SiteSearch
                  id="site-search"
                  entries={siteSearchEntries}
                  label="キーワードで探す"
                  placeholder="例　議事録、メール、ナレーション"
                  examples={["議事録", "メール", "週報", "ナレーション", "3D", "無料"]}
                  adNotice={adNotice}
                  fallback={{ href: "/ai-use-cases", label: "手順の一覧から探す" }}
                />
              </div>
            </div>
          </div>

          <nav aria-labelledby="pick-heading" className="tm-pick">
            <h2 id="pick-heading" className="tm-pick-heading">
              いま片づけたい仕事は？
            </h2>
            <div className="tm-pick-groups">
              <section className="tm-pick-group" aria-labelledby="pick-guides">
                <h3 id="pick-guides">
                  書類と段取り<small>手順と、そのまま使える依頼文</small>
                </h3>
                <PickList items={guideJobs} noteId="home-ad-note" />
                <p className="tm-pick-more">
                  <Link href="/ai-use-cases" className="tm-link tm-link-row">
                    手順をすべて見る（{publishedAiUseCases.length}件）<span aria-hidden="true">→</span>
                  </Link>
                </p>
              </section>
              <section className="tm-pick-group" aria-labelledby="pick-tools">
                <h3 id="pick-tools">
                  制作と開発の道具選び<small>候補を同じ課題で比較</small>
                </h3>
                <PickList items={comparisonJobs} noteId="home-ad-note" />
                <p className="tm-pick-more">
                  <Link href="/tools" className="tm-link tm-link-row">
                    {comparisonGuides.length}分野の比較をすべて見る<span aria-hidden="true">→</span>
                  </Link>
                </p>
              </section>
            </div>
            <p id="home-ad-note" className="tm-pick-note">
              ※ {adNotice}
            </p>
          </nav>
        </div>
      </section>

      <section className="tm-home-band" aria-labelledby="sample-heading">
        <div className="tm-shell">
          <div className="tm-home-head">
            <p className="tm-kicker">見本で確かめる</p>
            <h2 id="sample-heading">
              <span className="tm-ph">違いと制約は、</span>
              <span className="tm-ph">同じ課題を当てると見えてくる。</span>
            </h2>
            <p className="tm-lead">
              比較のページでは、分野ごとに共通の課題を一つ決め、候補の向いている作業、料金・利用枠、見落としやすい点を同じ形で並べています。ナレーションを例に、聞いて、数えて確かめてください。
            </p>
          </div>

          {sampleGuide ? (
            <div className="tm-sample">
              <div className="tm-sample-task">
                <p className="tm-sample-label">共通の課題</p>
                <p className="tm-sample-quote">{sampleField.ja[0]}</p>
                <p className="tm-sample-how">{sampleGuide.trial.ja}</p>
              </div>
              <h3 className="tm-sample-title">ナレーションの候補3つ</h3>
              <ul className="tm-sample-columns">
                {sampleField.candidates.map((candidate) => (
                  <li key={candidate.name}>
                    <h4>{candidate.name}</h4>
                    <dl>
                      {candidate.ja.map((text, index) => (
                        <div key={matrixHeadings[index]}>
                          <dt>{matrixHeadings[index]}</dt>
                          <dd>{text}</dd>
                        </div>
                      ))}
                    </dl>
                  </li>
                ))}
              </ul>
              <p className="tm-sample-foot">
                <Link href={`/tools#${sampleFieldId}`} className="tm-link tm-link-row">
                  公式の料金表と費用の試算つきで比較を開く<span aria-hidden="true">→</span>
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
              />
              <p className="tm-note mt-4">
                自社の英語解説動画（{exampleVideo.duration}、台本{exampleVideo.characters.toLocaleString("ja-JP")}字）の一部です。声の好みや聞き取りやすさは、自分の台本でも確かめてください。
              </p>
            </div>
            <div>
              <VoiceLab averageCharacters={sample.averageCharacters} headingLevel="h3" />
              <p className="mt-4">
                <Link
                  href="/tools/elevenlabs"
                  className="tm-link tm-link-row"
                  aria-describedby="sample-ad-note"
                >
                  この字数が無料枠に収まるかを、プラン別の表で確かめる
                  <sup aria-hidden="true">※</sup>
                  <span aria-hidden="true">→</span>
                </Link>
              </p>
              <p id="sample-ad-note" className="text-sm leading-7 text-stone-600">
                ※ {adNotice}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="tm-home-plain" aria-labelledby="try-heading">
        <div className="tm-shell tm-try">
          <div className="tm-home-head">
            <p className="tm-kicker">登録なしで試す</p>
            <h2 id="try-heading">
              <span className="tm-ph">契約の前に、</span>
              <span className="tm-ph">手を動かして確かめる。</span>
            </h2>
            <p className="tm-lead">
              短い会議なら、まず手元のメモで試せます。例題で、決まったことと、まだ決まっていないことを分けてみてください。
            </p>
            <MinutesLab headingLevel="h3" />
            <p className="mt-4">
              <Link
                href="/ai-use-cases/meeting-notes-to-minutes"
                className="tm-link tm-link-row"
                aria-describedby="try-ad-note"
              >
                会議メモを議事録にする手順と依頼文を読む
                <sup aria-hidden="true">※</sup>
                <span aria-hidden="true">→</span>
              </Link>
            </p>
            <p id="try-ad-note" className="text-sm leading-7 text-stone-600">
              ※ {adNotice}
            </p>
          </div>
          <div>
            <h3 className="tm-try-title">登録なしで確かめられるもの</h3>
            <ul className="tm-index">
              {trialJobs.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="tm-index-row">
                    <span className="tm-index-meta">{item.kind}</span>
                    <span className="tm-index-title">{item.job}</span>
                    <span className="tm-index-text">{item.gain}</span>
                    <span className="tm-index-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="tm-home-band" aria-labelledby="policy-heading">
        <div className="tm-shell">
          <div className="tm-home-head">
            <p className="tm-kicker">編集・検証・広告</p>
            <h2 id="policy-heading">
              <span className="tm-ph">測ったことと、</span>
              <span className="tm-ph">まだ測っていないことを分けて書く。</span>
            </h2>
          </div>
          <div className="tm-policy">
            <div>
              <h3>確かめ方</h3>
              <p>
                手順の説明例と、実際に試した検証結果を区別します。ツールを評価する記事には、確認日、利用条件、入力素材、結果、手直しした箇所、検証の限界を記載します。
              </p>
            </div>
            <div>
              <h3>いまの到達点</h3>
              <p>
                ElevenLabsの記事は、公開した自社動画{sample.videoCount}本の台本の字数を数えたものです。Meshyの記事は、公式の料金表と利用条件をもとにした見積もりです。動画生成サービスを同じ条件で比べた数値は、まだ計測していません。
              </p>
            </div>
            <div>
              <h3>広告</h3>
              <p>
                ElevenLabsの解説記事と、Nottaを案内する議事録の記事では、記事冒頭とリンク直前に広告であることを表示しています。
              </p>
            </div>
          </div>
          <p className="mt-7 flex flex-wrap gap-x-8 gap-y-1">
            <Link href="/about" className="tm-link tm-link-row">
              運営者と編集方針を読む<span aria-hidden="true">→</span>
            </Link>
            <Link href="/legal" className="tm-link tm-link-row">
              広告とプライバシーの扱いを読む<span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="tm-home-kit" aria-labelledby="kit-heading">
        <div className="tm-shell tm-home-kit-grid">
          <div>
            <p className="tm-kicker">無料スターターキット</p>
            <h2 id="kit-heading">
              <span className="tm-ph">テンプレートと</span>
              <span className="tm-ph">プロンプト10個を、</span>
              <span className="tm-ph">その場で開く。</span>
            </h2>
            <p>
              AIノートの基本テンプレート、コピーして使えるプロンプト10個、1週間の導入ガイド。登録は不要で、ファイルをこのサイト上で開けます。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <CtaButton href="/free" variant="light" eventName="free_kit_click" trackingId="home_free_kit">
              無料キットの中身を見る
            </CtaButton>
            <CtaButton href="/start" variant="dark" trackingId="home_start" className="border-white/60">
              はじめての方への案内を読む
            </CtaButton>
          </div>
        </div>
      </section>

      <section className="tm-home-plain" aria-labelledby="works-heading">
        <div className="tm-shell tm-home-works">
          <figure>
            <Image
              src="/d-studio/cqsa-cover.png"
              alt="青いレンズと紫のフィンを持つSF通信装置の3D素材"
              width={1950}
              height={1300}
              sizes="(max-width: 62rem) 100vw, 34rem"
            />
            <figcaption>自社の3D素材「Cyber Quantum Signal Amplifier」</figcaption>
          </figure>
          <div>
            <p className="tm-kicker">自社の作例</p>
            <h2 id="works-heading">
              <span className="tm-ph">比較の材料は、</span>
              <span className="tm-ph">自分たちで作った映像・音楽・3D。</span>
            </h2>
            <p className="tm-lead">
              動画、作業用BGM、ナレーション、ゲーム向けの3D素材を公開しています。その場で再生でき、3D素材は販売先で収録内容と価格を確かめられます。
            </p>
            <p className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
              <Link href="/works" className="tm-link tm-link-row">
                作品と販売先を見る<span aria-hidden="true">→</span>
              </Link>
              <Link href="/works/yorube" className="tm-link tm-link-row">
                コンビニ内装キットの配置を試す<span aria-hidden="true">→</span>
              </Link>
              <Link href="/sites" className="tm-link tm-link-row">
                公式の資料をAIと調べて作った7つのサイトを見る<span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
