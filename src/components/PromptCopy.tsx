"use client";

import { useEffect, useRef, useState } from "react";

type PromptCopyProps = {
  /** コピーする依頼文 */
  text: string;
  /** 依頼文の題名を持つ要素のid（ボタンの説明に使う） */
  titleId: string;
};

/**
 * 依頼文と、そのコピー用ボタン。
 * コピーできない環境では依頼文を選択した状態にする。入力や操作はどこにも送信しない。
 */
export function PromptCopy({ text, titleId }: PromptCopyProps) {
  const blockRef = useRef<HTMLPreElement>(null);
  const [state, setState] = useState<"idle" | "copied" | "selected">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 4000);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      const block = blockRef.current;
      if (!block) return;
      const range = document.createRange();
      range.selectNodeContents(block);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setState("selected");
    }
  }

  return (
    <div className="tm-prompt">
      <pre ref={blockRef}>{text}</pre>
      <div className="tm-prompt-foot">
        <span role="status">
          {state === "copied"
            ? "コピーしました。続けてメモを貼り付けてください。"
            : state === "selected"
              ? "依頼文を選択しました。コピーの操作をしてください。"
              : ""}
        </span>
        <button type="button" onClick={copy} aria-describedby={titleId} data-state={state}>
          依頼文をコピー
        </button>
      </div>
    </div>
  );
}
