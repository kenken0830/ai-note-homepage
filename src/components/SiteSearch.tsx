"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { SearchEntry } from "@/lib/siteIndex";

type SiteSearchProps = {
  entries: readonly SearchEntry[];
  label: string;
  placeholder: string;
  /** 押すとその語で探せる例。人気順などの意味は持たせない */
  examples?: readonly string[];
  /** 広告を含む記事が結果に出たときに添える、承認済みの案内文 */
  adNotice?: string;
  /** 何も見つからないときに案内する一覧 */
  fallback?: { href: string; label: string };
  limit?: number;
  id?: string;
};

const normalize = (value: string) => value.normalize("NFKC").toLowerCase().replace(/\s+/g, "");

/**
 * サイト内検索。索引はサーバーから受け取り、入力のたびに絞り込む。
 * 入力した語はどこにも送信しない。
 */
export function SiteSearch({
  entries,
  label,
  placeholder,
  examples = [],
  adNotice,
  fallback,
  limit = 8,
  id,
}: SiteSearchProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const statusId = `${inputId}-status`;
  const noteId = `${inputId}-note`;
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // 「#検索欄のid」で開かれたときは、すぐ入力できるように検索欄へ移る（404ページからの案内など）
  useEffect(() => {
    const focusWhenTargeted = () => {
      if (window.location.hash === `#${inputId}`) inputRef.current?.focus();
    };
    focusWhenTargeted();
    window.addEventListener("hashchange", focusWhenTargeted);
    return () => window.removeEventListener("hashchange", focusWhenTargeted);
  }, [inputId]);

  const terms = query.trim().split(/\s+/).filter(Boolean).map(normalize);
  const matches = terms.length
    ? entries.filter((entry) => {
        const haystack = normalize([entry.title, entry.text, entry.kind, entry.keys].join(" "));
        return terms.every((term) => haystack.includes(term));
      })
    : [];
  const shown = matches.slice(0, limit);
  const showsAd = shown.some((entry) => entry.ad);

  return (
    <form
      role="search"
      className="tm-search"
      onSubmit={(event) => {
        // Enterで最初の結果へ移る。入力した語は送信しない。
        event.preventDefault();
        listRef.current?.querySelector("a")?.focus();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && query) {
          event.preventDefault();
          setQuery("");
          inputRef.current?.focus();
          return;
        }
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        // 上下の矢印キーで、入力欄と結果のあいだを行き来する
        const links = [...(listRef.current?.querySelectorAll("a") ?? [])];
        if (!links.length) return;
        const index = links.indexOf(document.activeElement as HTMLAnchorElement);
        if (event.target === inputRef.current && event.key === "ArrowDown") {
          event.preventDefault();
          links[0].focus();
        } else if (index >= 0) {
          event.preventDefault();
          const next = event.key === "ArrowDown" ? links[index + 1] : index === 0 ? inputRef.current : links[index - 1];
          next?.focus();
        }
      }}
    >
      <label htmlFor={inputId} className="tm-search-label">
        {label}
      </label>
      <div className="tm-search-field">
        <input
          id={inputId}
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          enterKeyHint="search"
          aria-describedby={statusId}
        />
        {query ? (
          <button type="button" onClick={() => setQuery("")}>
            消す
          </button>
        ) : null}
      </div>

      {examples.length ? (
        <p className="tm-search-examples">
          <span className="sr-only">語の例</span>
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              aria-pressed={query === example}
              onClick={() => setQuery(query === example ? "" : example)}
            >
              {example}
            </button>
          ))}
        </p>
      ) : null}

      <p id={statusId} className="tm-search-status" role="status">
        {terms.length
          ? matches.length
            ? `${matches.length}件見つかりました${matches.length > shown.length ? `（上から${shown.length}件を表示）` : ""}`
            : "一致するページがありません。仕事の名前やツール名など、別の言葉で試してください。"
          : ""}
      </p>

      {shown.length ? (
        <ul ref={listRef} className="tm-search-results">
          {shown.map((entry) => (
            <li key={entry.href}>
              <Link href={entry.href} aria-describedby={entry.ad && adNotice ? noteId : undefined}>
                <span className="tm-tag">{entry.kind}</span>
                <b>
                  {entry.title}
                  {entry.ad ? <sup aria-hidden="true">※</sup> : null}
                </b>
                <span>{entry.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      {showsAd && adNotice ? (
        <p id={noteId} className="tm-search-note">
          ※ {adNotice}
        </p>
      ) : null}

      {terms.length && !matches.length && fallback ? (
        <p className="tm-search-note">
          <Link href={fallback.href} className="tm-link">
            {fallback.label}
          </Link>
        </p>
      ) : null}
    </form>
  );
}
