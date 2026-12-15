"use client";

import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { EditorialLink } from "@/components/EditorialLink";
import { siteConfig } from "@/config/site";
import { editorialDestinations, editorialLocale, footerDestinations, footerReferences } from "@/data/editorialNavigation";

function Footer({ pathname, queryLanguage }: { pathname: string; queryLanguage: string | null }) {
  const { language, tools, switchTo } = editorialLocale(pathname, queryLanguage);
  const english = language === "en";

  return (
    <footer className="editorial-footer" lang={language}>
      <div className="editorial-shell editorial-footer-grid">
        <div>
          <p className="editorial-brand">Tasmio<span> AI</span></p>
          <p className="editorial-footer-description">
            {english ? "Practical guides, tool comparisons, and resources for everyday work." :
              "仕事で使うAIの手順、ツール比較、配布素材をまとめています。"}
          </p>
          <nav aria-label={english ? "YouTube channels" : "運営YouTubeチャンネル"} className="editorial-footer-channels">
            <p>YouTube</p>
            <ul>
              {siteConfig.youtubeChannels.map(({ name, url }) => (
                <li key={url}><a href={url} lang="ja" target="_blank" rel="noopener noreferrer">{name}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <nav aria-label={english ? "Footer navigation" : "フッターナビゲーション"} className="editorial-footer-nav">
          <ul>
            {footerDestinations.map((purpose) => (
              <li key={purpose}>
                <EditorialLink href={purpose === "tools" ? tools : english && purpose==="works" ? "/en/works" : editorialDestinations[purpose].href}
                  purpose={purpose} placement="site_footer">
                  {editorialDestinations[purpose][language]}{english && purpose!=="tools" && purpose!=="works" ? " (Japanese)" : ""}
                </EditorialLink>
              </li>
            ))}
          </ul>
          <ul>
            {footerReferences.map((item) => (
              <li key={item.href}>
                <EditorialLink href={item.href} purpose={item.href.slice(1)} placement="site_footer">
                  {item[language]}{english?" (Japanese)":""}
                </EditorialLink>
              </li>
            ))}
            <li>
              <EditorialLink href={switchTo} hrefLang={english ? "ja" : "en"}
                lang={english ? "ja" : "en"} purpose="language" placement="site_footer">
                {english ? "日本語" : "English"}
              </EditorialLink>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

function FooterWithLanguage({ pathname }: { pathname: string }) {
  const search = useSearchParams();
  return <Footer pathname={pathname} queryLanguage={search.get("lang")} />;
}

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname !== "/tools") return <Footer pathname={pathname} queryLanguage={null} />;

  return (
    <Suspense fallback={<Footer pathname={pathname} queryLanguage={null} />}>
      <FooterWithLanguage pathname={pathname} />
    </Suspense>
  );
}
