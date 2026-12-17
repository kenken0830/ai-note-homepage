"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * 手順記事の読みやすさを補う部品（目次と、依頼文のコピー）。
 *
 * 記事本体（/ai-use-cases/[slug]/page.tsx）は内容を固定しているため、
 * ここでは本体を書き換えず、表示後に見出しを読み取って目次を作る。
 * 広告の囲みは目次に入れない。計測イベントも送らない。
 */

type TocItem = { id: string; label: string };

// 本文の見出し → 目次での呼び名。ここにない見出し（広告の囲みなど）は目次に出さない。
const tocLabels: [RegExp, string][] = [
  [/^何ができるか/, "手順"],
  [/^どんな人向けか/, "向いている人と準備"],
  [/^コピペ用プロンプト/, "依頼文（プロンプト）"],
  [/^入力例/, "入力例と出力例"],
  [/^出力を確認するポイント/, "確認ポイントと失敗例"],
  [/^このテーマに紐づくコンテンツ/, "関連コンテンツ"],
  [/^編集・検証について/, "編集・検証について"],
  [/^次に読むページ/, "次に読むページ"],
];

const mainSelector = ".tm-guide main";

function readHeadings(): TocItem[] {
  const main = document.querySelector(mainSelector);
  if (!main) return [];
  const items: TocItem[] = [];
  main.querySelectorAll("h2").forEach((heading) => {
    const text = (heading.textContent ?? "").trim();
    const label = tocLabels.find(([pattern]) => pattern.test(text))?.[1];
    if (!label) return;
    const section = heading.closest("section");
    let id = section?.id || heading.id;
    if (!id) {
      id = `sec-${items.length + 1}`;
      heading.id = id;
    }
    items.push({ id, label });
  });
  return items;
}

export function GuideAid() {
  const pathname = usePathname();
  const [items, setItems] = useState<TocItem[]>([]);
  const [current, setCurrent] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "selected">("idle");
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    let sectionObserver: IntersectionObserver | undefined;
    let footerObserver: IntersectionObserver | undefined;

    // 表示後のDOMから目次を組み立てる（記事本体は書き換えない）。
    const frame = window.requestAnimationFrame(() => {
      const found = readHeadings();
      setItems(found);
      setCurrent(null);
      setSheetOpen(false);
      setCopyState("idle");
      if (!("IntersectionObserver" in window)) return;

      sectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
          if (visible) setCurrent(visible.target.id);
        },
        { rootMargin: "-20% 0px -65% 0px" },
      );
      for (const item of found) {
        const node = document.getElementById(item.id);
        if (node) sectionObserver.observe(node);
      }

      const footer = document.querySelector("footer");
      footerObserver = new IntersectionObserver(([entry]) => setNearFooter(entry.isIntersecting));
      if (footer) footerObserver.observe(footer);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      sectionObserver?.disconnect();
      footerObserver?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 4000);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  async function copyPrompt() {
    const block = document.querySelector(`${mainSelector} #prompt pre`);
    const text = block?.textContent ?? "";
    if (!block || !text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      // コピーできない環境では、依頼文を選択した状態にする。
      const range = document.createRange();
      range.selectNodeContents(block);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      block.scrollIntoView({ block: "center" });
      setCopyState("selected");
    }
  }

  const copyLabel =
    copyState === "copied" ? "コピーしました" : copyState === "selected" ? "選択しました" : "依頼文をコピー";
  const copyMessage =
    copyState === "copied"
      ? "依頼文をコピーしました。素材や条件を差し替えて使ってください。"
      : copyState === "selected"
        ? "依頼文を選択しました。コピーの操作をしてください。"
        : "";

  const toc = (onSelect?: () => void) => (
    <ol>
      {items.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} aria-current={current === item.id ? "true" : undefined} onClick={onSelect}>
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <aside className="tm-guide-aid" aria-label="この記事の案内">
      <div className="tm-guide-rail">
        <p className="tm-guide-back">
          <Link href="/ai-use-cases">
            <span aria-hidden="true">←</span> 手順の一覧
          </Link>
        </p>
        <button type="button" className="tm-guide-copy" onClick={copyPrompt}>
          {copyLabel}
        </button>
        <p className="tm-guide-rail-note">依頼文は記事の中ほどにあります。貼り付けてから、素材と条件を差し替えます。</p>
        {/* 目次は表示後に組み立てるので、最後に置く（先に出ているボタンや説明を押し下げない） */}
        {items.length ? (
          <nav aria-label="この記事の目次">
            <p className="tm-guide-rail-label">目次</p>
            {toc()}
          </nav>
        ) : null}
      </div>

      <div className="tm-guide-bar" data-hidden={nearFooter ? "true" : undefined}>
        {sheetOpen && items.length ? (
          <nav id="guide-toc-sheet" aria-label="この記事の目次" className="tm-guide-sheet">
            {toc(() => setSheetOpen(false))}
          </nav>
        ) : null}
        <div className="tm-guide-bar-row">
          <button
            type="button"
            aria-expanded={sheetOpen}
            aria-controls="guide-toc-sheet"
            disabled={!items.length}
            onClick={() => setSheetOpen(!sheetOpen)}
          >
            {sheetOpen ? "目次を閉じる" : "目次"}
          </button>
          <button type="button" onClick={copyPrompt}>
            {copyLabel}
          </button>
        </div>
      </div>

      <p className="sr-only" role="status">
        {copyMessage}
      </p>
    </aside>
  );
}
