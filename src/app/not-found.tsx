import type { Metadata } from "next";
import Link from "next/link";

import { SiteSearch } from "@/components/SiteSearch";
import { editorialDestinations, mainDestinations } from "@/data/editorialNavigation";
import { adNotice } from "@/data/jobs";
import { siteSearchEntries } from "@/lib/siteIndex";

export const metadata: Metadata = {
  title: "ページが見つかりません",
  description: "お探しのページは見つかりませんでした。キーワード検索か、主なページの一覧から探せます。",
};

export default function NotFound() {
  return (
    <main className="tm-home">
      <section className="tm-home-hero">
        <div className="tm-shell">
          <div className="tm-home-top">
            <div>
              <p className="tm-kicker">ページが見つかりません</p>
              <h1 className="tm-home-title">
                <span className="tm-ph">お探しのページは、</span>
                <span className="tm-ph">見つかりませんでした。</span>
              </h1>
            </div>
            <div>
              <p className="tm-lead">
                URLが変わったか、入力に誤りがあるかもしれません。キーワードで探すか、下の一覧から選んでください。
              </p>
              <div className="mt-5">
                <SiteSearch
                  id="not-found-search"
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

          <nav aria-labelledby="not-found-pages" className="tm-pick">
            <h2 id="not-found-pages" className="tm-pick-heading">
              主なページ
            </h2>
            <ul className="tm-index mt-3">
              {mainDestinations.map((purpose) => {
                const destination = editorialDestinations[purpose];
                return (
                  <li key={purpose}>
                    <Link href={destination.href} className="tm-index-row">
                      <span className="tm-index-title">{destination.ja}</span>
                      <span className="tm-index-text">{destination.description}</span>
                      <span className="tm-index-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 flex flex-wrap gap-x-8 gap-y-1">
              <Link href="/" className="tm-link tm-link-row">
                トップページへ戻る<span aria-hidden="true">→</span>
              </Link>
              <Link href="/en" hrefLang="en" lang="en" className="tm-link tm-link-row">
                English home<span aria-hidden="true">→</span>
              </Link>
            </p>
          </nav>
        </div>
      </section>
    </main>
  );
}
