"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { EditorialLink } from "@/components/EditorialLink";
import {
  editorialDestinations,
  editorialLocale,
  englishHrefs,
  footerReferences,
  japaneseOnly,
  mainDestinations,
} from "@/data/editorialNavigation";

const closeMenu = (event: React.MouseEvent<HTMLAnchorElement>) =>
  event.currentTarget.closest("details")?.removeAttribute("open");

function Header({ pathname, queryLanguage }: { pathname: string; queryLanguage: string | null }) {
  const { language, home, tools, switchTo } = editorialLocale(pathname, queryLanguage);
  const english = language === "en";
  const about = footerReferences.find((item) => item.href === "/about");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const nav = mainDestinations.map((purpose) => {
    const destination = editorialDestinations[purpose];
    return (
      <li key={purpose}>
        <EditorialLink
          href={purpose === "tools" ? tools : english && englishHrefs[purpose] ? englishHrefs[purpose] : destination.href}
          aria-current={pathname === destination.href || pathname.startsWith(destination.href + "/") ? "page" : undefined}
          purpose={purpose}
          placement="site_header"
          onClick={closeMenu}
        >
          {destination[language]}{english && japaneseOnly(purpose) ? " (JA)" : ""}
        </EditorialLink>
      </li>
    );
  });

  return (
    <header className="editorial-header" lang={language}>
      <div className="editorial-shell editorial-masthead">
        <a className="editorial-skip" href="#main-content">
          {english ? "Skip to content" : "本文へ移動"}
        </a>
        <EditorialLink href={home} prefetch={pathname === "/works" || pathname === "/en/works" ? false : undefined} className="editorial-brand" purpose="home" placement="site_header">
          <b>Tasmio<span> AI</span></b>
          {english ? null : <small>タスミオAI</small>}
        </EditorialLink>
        <nav className="editorial-desktop-nav" aria-label={english ? "Main menu" : "メインメニュー"}>
          <ul>{nav}</ul>
        </nav>
        <div className="editorial-header-actions">
          {/* 別の言語のページは、開く前に先読みしない（どのページでも読み込み量が増えるため） */}
          <EditorialLink href={switchTo} hrefLang={english ? "ja" : "en"} lang={english ? "ja" : "en"}
            purpose="language" placement="site_header" className="editorial-language" prefetch={false}>
            {english ? "日本語" : "English"}
          </EditorialLink>
          <EditorialLink href="/free" purpose="free" placement="site_header" className="editorial-compact-button">
            {english ? "Kit (JA)" : editorialDestinations.free.ja}
          </EditorialLink>
        </div>
        <details key={pathname + language} className="editorial-mobile-nav">
          <summary>
            <span className="editorial-menu-icon" aria-hidden="true" />
            <span className="sr-only">{english ? "Menu" : "メニュー"}</span>
          </summary>
          <nav aria-label={english ? "Mobile menu" : "モバイルメニュー"}>
            <ul>
              {nav}
              <li className="editorial-menu-free">
                <EditorialLink href="/free" purpose="free" placement="site_header" onClick={closeMenu}>
                  {english ? "Kit (JA)" : editorialDestinations.free.ja}
                </EditorialLink>
              </li>
              <li className="editorial-menu-sub">
                <EditorialLink href={editorialDestinations.updates.href} purpose="updates" placement="site_header" onClick={closeMenu}>
                  {editorialDestinations.updates[language]}{english ? " (JA)" : ""}
                </EditorialLink>
              </li>
              {about ? (
                <li className="editorial-menu-sub">
                  <EditorialLink href={about.href} purpose="about" placement="site_header" onClick={closeMenu}>
                    {about[language]}{english ? " (JA)" : ""}
                  </EditorialLink>
                </li>
              ) : null}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}

function HeaderWithLanguage({ pathname }: { pathname: string }) {
  const search = useSearchParams();
  return <Header pathname={pathname} queryLanguage={search.get("lang")} />;
}

export function SiteHeader() {
  const pathname = usePathname();
  if (pathname !== "/tools") return <Header pathname={pathname} queryLanguage={null} />;

  return (
    <Suspense fallback={<Header pathname={pathname} queryLanguage={null} />}>
      <HeaderWithLanguage pathname={pathname} />
    </Suspense>
  );
}
