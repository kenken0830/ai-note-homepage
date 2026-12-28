import type { Metadata } from "next";
import Link from "next/link";

// 英語の「見つかりません」。/en/ の下に無い住所の時に、../[...missing]/route.ts が 404 として返す。
export const metadata: Metadata = {
  title: "Page not found",
  description: "We could not find that page. Pick one of the English pages below.",
  robots: { index: false },
};

const pages = [
  { href: "/en/works", title: "Works and stores", text: "Published work, and where to get it" },
  { href: "/en/products", title: "Products", text: "3D kits for games, streams and VRChat" },
  { href: "/tools?lang=en", title: "Compare tools", text: "Tools by task, with a cost estimate" },
  { href: "/en/ai-company", title: "Building a company with AI", text: "What is running now, and the numbers" },
  { href: "/en/commission", title: "Commission", text: "Product videos, short ads and music visuals" },
] as const;

export default function EnglishNotFound() {
  return (
    <main lang="en" className="tm-home">
      <section className="tm-home-hero">
        <div className="tm-shell">
          <div className="tm-home-top">
            <div>
              <p className="tm-kicker">Page not found</p>
              <h1 className="tm-home-title">We could not find that page.</h1>
            </div>
            <p className="tm-lead">
              The address may have changed or been mistyped. Pick a page from the list below.
            </p>
          </div>

          <nav aria-labelledby="not-found-pages" className="tm-pick">
            <h2 id="not-found-pages" className="tm-pick-heading">
              Main pages
            </h2>
            <ul className="tm-index mt-3">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="tm-index-row">
                    <span className="tm-index-title">{page.title}</span>
                    <span className="tm-index-text">{page.text}</span>
                    <span className="tm-index-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex flex-wrap gap-x-8 gap-y-1">
              <Link href="/en" className="tm-link tm-link-row">
                English home<span aria-hidden="true">→</span>
              </Link>
              <Link href="/" hrefLang="ja" lang="ja" className="tm-link tm-link-row">
                日本語のトップページ<span aria-hidden="true">→</span>
              </Link>
            </p>
          </nav>
        </div>
      </section>
    </main>
  );
}
