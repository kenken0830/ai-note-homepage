import type { Metadata } from "next";
import Image from "next/image";

import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { siteConfig } from "@/config/site";
import { researchSites } from "@/data/researchSites";

const title = "公式の資料をAIと調べて作った7つのサイト";
const description =
  "補助金、粗大ごみ、退去費用、入学のお金、害獣、内申点、通信制高校の学費。役所や学校の公式の資料をAIと調べ、比べられる形にした7つのサイトの一覧です。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sites" },
};

const steps = [
  ["悩みを1つ選ぶ", "ページが分かれていて、比べるのが面倒な題を選びます。"],
  ["公式の資料を集める", "役所、学校、国のページや要項をAIと読み、金額と条件を表にします。"],
  ["元の文と照らし合わせる", "引用した文が元の資料にあるかを、道具で確かめてから公開します。"],
  ["分からない事は、そう書く", "公式の資料で見つからなかった事は「確認できず」と書き、推測で埋めません。"],
];

const baseUrl = (siteConfig.siteUrl ?? siteConfig.fallbackSiteUrl).replace(/\/$/, "");

export default function SitesPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description,
          url: `${baseUrl}/sites`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: researchSites.map((site, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: site.name,
              url: site.url,
            })),
          },
        }}
      />
      <PageHero
        eyebrow="調べて作ったサイト"
        title={["暮らしのお金を、", "公式の資料で比べる。"]}
        description="役所や学校のページは、1つずつ開かないと比べられません。AIと一緒に公式の資料を読み、表と計算にまとめた7つのサイトです。どれも無料で、登録もいりません。"
      />
      <Section>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {researchSites.map((site) => (
            <li key={site.id} className="flex flex-col border-t border-stone-900 pt-5">
              <Image
                src={`/sites/${site.id}.webp`}
                alt=""
                width={960}
                height={504}
                sizes="(max-width: 40rem) 100vw, 34rem"
                className="h-auto w-full border border-stone-200"
              />
              <p className="mt-5 text-sm leading-7 text-stone-600">{site.question}</p>
              <h2 className="text-2xl font-semibold leading-snug text-stone-950">
                <a href={site.url} className="underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900">
                  {site.name}
                </a>
              </h2>
              <p className="mt-2 leading-8 text-stone-700">{site.summary}</p>
              {site.pages.length > 0 ? (
                <ul className="mt-2">
                  {site.pages.map((page) => (
                    <li key={page.url}>
                      <a href={page.url} className="tm-link tm-link-row">
                        {page.label}
                        <span aria-hidden="true">→</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="soft">
        <h2 className="text-3xl font-semibold text-stone-950">どう作っているか</h2>
        <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {steps.map(([title, text]) => (
            <li key={title}>
              <h3 className="text-lg font-semibold text-stone-950">{title}</h3>
              <p className="mt-1 leading-8 text-stone-700">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl leading-8 text-stone-600">
          7つとも、このサイトと同じ運営者が作っています。広告を載せているサイトがあり、その場所には広告と書いています。金額や締め切りは変わるので、申し込む前に、各ページにある公式のリンクで確かめてください。
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-600">
          見出しの絵に使った写真の作者：
          {researchSites.filter((site) => site.photoCreditUrl).map((site, index) => (
            <span key={site.id}>
              {index > 0 ? "、" : null}
              <a href={site.photoCreditUrl} className="underline underline-offset-4">{site.name}の写真</a>
            </span>
          ))}
        </p>
      </Section>
    </main>
  );
}
