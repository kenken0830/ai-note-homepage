"use client";

import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { EditorialLink } from "@/components/EditorialLink";
import { siteConfig } from "@/config/site";
import {
  editorialDestinations,
  editorialLocale,
  englishHrefs,
  footerGroups,
  footerReferences,
  japaneseOnly,
} from "@/data/editorialNavigation";

function Footer({ pathname, queryLanguage }: { pathname: string; queryLanguage: string | null }) {
  const { language, tools, switchTo } = editorialLocale(pathname, queryLanguage);
  const english = language === "en";

  return (
    <footer className="editorial-footer" lang={language}>
      <div className="editorial-shell">
        <div className="editorial-footer-grid">
          <div>
            <p className="editorial-brand">
              <b>Tasmio<span> AI</span></b>
              {english ? null : <small>タスミオAI</small>}
            </p>
            <p className="editorial-footer-description">
              {english
                ? "Practical guides, tool comparisons, and resources for everyday work."
                : "仕事で使うAIの手順、ツール比較、配布素材をまとめています。"}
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
            {footerGroups.map((group) => (
              <div key={group.id}>
                <h2>{group[language]}</h2>
                <ul>
                  {group.destinations.map((purpose) => (
                    <li key={purpose}>
                      <EditorialLink
                        href={purpose === "tools" ? tools : english && englishHrefs[purpose] ? englishHrefs[purpose] : editorialDestinations[purpose].href}
                        purpose={purpose} placement="site_footer">
                        {editorialDestinations[purpose][language]}{english && japaneseOnly(purpose) ? " (Japanese)" : ""}
                      </EditorialLink>
                    </li>
                  ))}
                  {footerReferences.filter((item) => (group.references as readonly string[]).includes(item.href)).map((item) => (
                    <li key={item.href}>
                      <EditorialLink href={item.href} purpose={item.href.slice(1)} placement="site_footer">
                        {item[language]}{english ? " (Japanese)" : ""}
                      </EditorialLink>
                    </li>
                  ))}
                  {group.id === "site" ? (
                    <li>
                      <EditorialLink href={switchTo} hrefLang={english ? "ja" : "en"}
                        lang={english ? "ja" : "en"} purpose="language" placement="site_footer" prefetch={false}>
                        {english ? "日本語" : "English"}
                      </EditorialLink>
                    </li>
                  ) : null}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="editorial-footer-base">
          <span>{english ? "Published by " : "運営　"}{siteConfig.operatorName}</span>
          <span>
            {english
              ? "Prices and plan limits change. Check each official page before you pay."
              : "料金や利用枠は変わります。契約前に各サービスの公式情報をご確認ください。"}
          </span>
        </p>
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
