"use client";

import { useRef, useState } from "react";

/** このページの住所を写すボタン。写せない時は、住所を選んだ状態にする。どこへも送らない。 */
export function CopyUrl({ url }: { url: string }) {
  const address = useRef<HTMLElement>(null);
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("コピーしました");
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setMessage("選びました。コピーの操作をしてください");
    }
  }

  return (
    <div className="fw-copy">
      <code ref={address}>{url}</code>
      <button type="button" className="fw-button fw-js" onClick={copy}>
        URLをコピー
      </button>
      <span role="status">{message}</span>
    </div>
  );
}

/** 指定した所だけを印刷する */
export function PrintPart({ target, children }: { target: string; children: React.ReactNode }) {
  function print() {
    const root = document.documentElement;
    root.dataset.print = target;
    window.addEventListener("afterprint", () => delete root.dataset.print, { once: true });
    window.print();
  }

  return (
    <button type="button" className="fw-button fw-js" onClick={print}>
      {children}
    </button>
  );
}
