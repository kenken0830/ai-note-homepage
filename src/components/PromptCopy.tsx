"use client";

import { useEffect, useRef, useState } from "react";

type PromptCopyProps = {
  /** コピーする依頼文 */
  text: string;
  /** 依頼文の題名を持つ要素のid（ボタンの説明に使う） */
  titleId: string;
  /** 依頼文ではなく設定を渡すときに指定する。文字を等幅にし、案内の言葉を替える */
  settings?: boolean;
  /** 設定を渡すときの案内の言葉 */
  locale?: "ja" | "en";
};

/**
 * 依頼文と、そのコピー用ボタン。
 * コピーできない環境では依頼文を選択した状態にする。入力や操作はどこにも送信しない。
 */
export function PromptCopy({ text, titleId, settings = false, locale = "ja" }: PromptCopyProps) {
  const english = settings && locale === "en";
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
      <pre ref={blockRef} className={settings ? "is-settings" : undefined}>{text}</pre>
      <div className="tm-prompt-foot">
        <span role="status">
          {state === "copied"
            ? english ? "Copied." : settings ? "コピーしました。" : "コピーしました。続けてメモを貼り付けてください。"
            : state === "selected"
              ? english ? "Selected. Now copy it." : `${settings ? "設定" : "依頼文"}を選択しました。コピーの操作をしてください。`
              : ""}
        </span>
        <button type="button" onClick={copy} aria-describedby={titleId} data-state={state}>
          {english ? "Copy settings" : settings ? "設定をコピー" : "依頼文をコピー"}
        </button>
      </div>
    </div>
  );
}
