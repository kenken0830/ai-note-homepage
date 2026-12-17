import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { ExternalLink } from "@/components/ExternalLink";
import { JobIndex } from "@/components/JobIndex";
import { PageHero } from "@/components/PageHero";
import { PageToc } from "@/components/PageToc";
import { Section } from "@/components/Section";
import { siteConfig } from "@/config/site";
import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";
import { comparisonGuides } from "@/data/comparisonGuides";
import { elevenLabsReview } from "@/data/elevenLabsReview";
import { freeKitFiles } from "@/data/freeKit";
import { adBearingArticles, adNotice } from "@/data/jobs";

export const metadata: Metadata = {
  title: "運営者について",
  description:
    `${siteConfig.name}を運営している人、記事の確かめ方、広告の表示、問い合わせ先をまとめています。`,
  alternates: { canonical: "/about" },
};

const { sample } = elevenLabsReview;

const toc = [
  { href: "#operator", label: "運営者" },
  { href: "#editing", label: "記事の確かめ方" },
  { href: "#ads", label: "広告の表示" },
  { href: "#boundaries", label: "載せないもの・受け付けていないこと" },
  { href: "#contact", label: "問い合わせ" },
].map((item, index) => ({ ...item, meta: `${index + 1}` }));

/** このサイトに置いているもの。件数はデータから数える。 */
const contents = [
  { label: "仕事別の手順", href: "/ai-use-cases", text: `会議メモ、メール返信、週報など${publishedAiUseCases.length}本。` },
  { label: "AIツール比較", href: "/tools", text: `ナレーション、文字起こし、動画など${comparisonGuides.length}分野。` },
  { label: "無料スターターキット", href: "/free", text: `テンプレートやプロンプトなど、ファイル${freeKitFiles.length}点。` },
  { label: "作品と販売先", href: "/works", text: "映像、音楽、3D素材の公開作品と、掲載しているストア。" },
];

const editing = [
  {
    title: "説明用の例と、試した結果を分ける",
    text: "手順の説明例と、実際に試した検証結果を区別します。AIが作った文をそのまま正解とせず、入力例、出力例、確認ポイントを人が見直す前提で編集しています。",
  },
  {
    title: "ツールを評価する記事に書くこと",
    text: "確認日、利用条件、入力素材、結果、手直しした箇所、検証の限界を記載します。ツールの評価は、実際に使った証拠が揃ったものだけを公開します。",
  },
  {
    title: "数字と出典",
    text: "AIで生成した数値・統計・実績はそのまま掲載しません。出典がない情報は「確認が必要」と明記し、判断は読者に委ねます。",
  },
  {
    title: "公開前の確認",
    text: "AIを使った記事作成でも、公開前に人間が内容と根拠を確認し、承認したものだけを反映します。",
  },
  {
    title: "料金と利用枠",
    text: "料金や利用枠は変わります。料金を扱う記事と比較には、確認した日と公式ページへのリンクを置いています。契約前に各サービスの公式情報をご確認ください。",
  },
];

const boundaries = [
  {
    title: "noteの本文は転載しません",
    text: "noteは調査や実験・気づき・失敗を記録する場所、このサイトは再現できる手順・プロンプト・テンプレートを整理する場所として分けています。noteの記事は、題名・要約・タグとリンクだけを載せ、有料部分や本文全体の転載は行いません。",
  },
  {
    title: "準備中のものを、使えるようには見せません",
    text: "BOOTHでは一部の3D商品を販売しています。メルマガの登録は受け付けていません。未公開・準備中の情報を、利用可能なものとして案内しません。",
  },
  {
    title: "個別相談と法人導入支援は受け付けていません",
    text: "無料キット、有料note、BOOTHの買い切り商品を中心に、手順とテンプレートを自分で使える形に整えています。実際に利用できる商品は、公開済みの配布・販売ページで案内します。",
  },
  {
    title: "認証情報や個人情報を載せません",
    text: "認証情報や個人情報を公開内容に含めません。",
  },
];

function Chapter({ no, id, title, children }: { no: number; id: string; title: string; children: React.ReactNode }) {
  return (
    <article id={id} className="scroll-mt-28" aria-labelledby={`${id}-title`}>
      <div className="tm-chapter">
        <span className="tm-chapter-no" aria-hidden="true">
          {no}
        </span>
        <h2 id={`${id}-title`} className="text-stone-950">
          {title}
        </h2>
      </div>
      {children}
    </article>
  );
}

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="運営・編集・広告の方針"
        title="運営者と方針について。"
        description={`${siteConfig.name}を運営している人、記事の確かめ方、広告の表示、問い合わせ先をまとめています。`}
        primaryCta={{ label: "AIでできることを見る", href: "/ai-use-cases" }}
        secondaryCta={{ label: "無料キットを試す", href: "/free" }}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <PageToc label="このページの目次" items={toc} />

          <div className="grid gap-14">
            <Chapter no={1} id="operator" title={`運営・執筆：${siteConfig.operatorName}`}>
              <p className="tm-lead">
                {siteConfig.name}は、仕事や発信でAIを使うための手順、プロンプト、確認ポイントをまとめた実践ガイドです。
                noteでは調査や実験の記録を発信し、このサイトでは読者が試し直せる手順を整理しています。
              </p>
              <dl className="tm-facts mt-5 max-w-[46rem]">
                <div>
                  <dt>運営・執筆</dt>
                  <dd>{siteConfig.operatorName}</dd>
                </div>
                {siteConfig.links.note && siteConfig.links.note !== "#" ? (
                  <div>
                    <dt>note</dt>
                    <dd>
                      <ExternalLink
                        href={siteConfig.links.note}
                        source="note"
                        medium="about_operator_links"
                        trackingLabel="external_link"
                        className="tm-link"
                      >
                        note「D × MirAI｜AI一人会社をつくる」
                      </ExternalLink>
                      <span className="block text-sm leading-7">調査や実験の記録・有料記事・漫画（別のタブで開きます）</span>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt>YouTube</dt>
                  <dd className="flex flex-wrap gap-x-5">
                    {siteConfig.youtubeChannels.map(({ name, url }) => (
                      <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="tm-link tm-link-row">
                        {name}
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>

              <h3 className="mt-9 font-serif text-lg font-bold text-stone-950">このサイトに置いているもの</h3>
              <ul className="tm-index mt-3 max-w-[46rem]">
                {contents.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="tm-index-row">
                      <span className="tm-index-title">{item.label}</span>
                      <span className="tm-index-text">{item.text}</span>
                      <span className="tm-index-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Chapter>

            <Chapter no={2} id="editing" title="記事の確かめ方">
              <p className="tm-lead">
                測ったことと、まだ測っていないことを分けて書きます。記事を作るときに守っていることは、次の{editing.length}つです。
              </p>
              <dl className="tm-facts mt-5 max-w-[46rem]">
                {editing.map((item) => (
                  <div key={item.title}>
                    <dt>{item.title}</dt>
                    <dd>{item.text}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-9 font-serif text-lg font-bold text-stone-950">いま、どこまで確かめているか</h3>
              <ul className="tm-points mt-3 max-w-[46rem]">
                <li>
                  <span>
                    <Link href="/tools/elevenlabs" className="tm-link" aria-describedby="about-ad-note">
                      ElevenLabsの記事
                      <sup aria-hidden="true">※</sup>
                    </Link>
                    は、{sample.period}に公開した自社動画{sample.videoCount}本の台本の字数を数えたものです。
                  </span>
                </li>
                <li>
                  <span>
                    <Link href="/tools/meshy" className="tm-link">
                      Meshyの記事
                    </Link>
                    は、公式の料金表と利用条件をもとにした見積もりです。
                  </span>
                </li>
                <li>
                  <span>動画生成サービスを同じ条件で比べた数値は、まだ計測していません。</span>
                </li>
              </ul>
            </Chapter>

            <Chapter no={3} id="ads" title="広告の表示">
              <p className="tm-lead">
                ElevenLabsの解説記事と、Nottaを案内する議事録の記事では、記事冒頭とリンク直前に広告であることを表示しています。
              </p>
              <p className="tm-lead mt-3">
                一覧や案内のページからこの{adBearingArticles.length}本へ進むリンクには、「{adNotice}」という案内を添えています。一覧では※で示しています。
              </p>
              <div className="mt-5 max-w-[46rem]">
                <JobIndex items={adBearingArticles} noteId="about-ad-note" />
              </div>
              <p className="mt-4">
                <Link href="/legal" className="tm-link tm-link-row">
                  アクセス解析と広告の計測については「広告、プライバシーと外部サービスについて」に書いています
                </Link>
              </p>
            </Chapter>

            <Chapter no={4} id="boundaries" title="載せないもの・受け付けていないこと">
              <dl className="tm-facts mt-5 max-w-[46rem]">
                {boundaries.map((item) => (
                  <div key={item.title}>
                    <dt>{item.title}</dt>
                    <dd>{item.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4">
                <Link href="/products" className="tm-link tm-link-row">
                  いま入手できる無料キットと商品を見る
                </Link>
              </p>
            </Chapter>

            <Chapter no={5} id="contact" title="記事・権利・プライバシーに関するお問い合わせ">
              <p className="tm-lead">
                記事の誤り、掲載内容の権利、プライバシーに関するご連絡は、noteの
                「クリエイターへのお問い合わせ」からお送りください。
                対象ページのURLと、確認してほしい箇所をお知らせください。
                個別相談や法人導入支援の窓口ではありません。
              </p>
              <p className="mt-4">
                <a
                  href={siteConfig.contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tm-link tm-link-row"
                >
                  noteのクリエイターへのお問い合わせ（外部ページ）
                </a>
              </p>
              <p className="tm-note mt-3 max-w-[46rem]">
                送信先はnoteの外部ページです。パスワード、本人確認書類、決済情報などの機密情報は送らないでください。
              </p>
            </Chapter>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-[clamp(1.45rem,2.8vw,2.1rem)] font-bold leading-[1.45] text-stone-950">
              公開済みの手順と更新情報から探せます。
            </h2>
            <p className="mt-3 max-w-2xl leading-8 text-stone-600">
              やりたいこと別の実践手順、公開済みの検証ログ、サイトの更新内容を、
              それぞれの一覧から確認できます。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaButton href="/library" variant="secondary">
              記事ライブラリへ
            </CtaButton>
            <CtaButton href="/ai-use-cases" variant="secondary">
              AIでできること一覧へ
            </CtaButton>
            <CtaButton href="/updates" variant="secondary">
              更新情報を見る
            </CtaButton>
          </div>
        </div>
      </Section>
    </main>
  );
}
