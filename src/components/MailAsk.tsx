"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";

/** これより長いと、メールの画面を開けないブラウザやメールソフトがある */
const maxMailtoLength = 1900;

const words = {
  ja: {
    pasteHere: "（相談文をコピーしてあります。ここに貼り付けてください）",
    copied: "相談文もコピーしました。メールの画面に入っていない時は、貼り付けてください。",
    notCopied: "メールの画面に相談文が入っていない時は、上の文を選んで貼り付けてください。",
    fallback: "メールの画面が開かない時は、この宛先へ相談文を貼り付けて送ってください。",
    copyAddress: "宛先をコピー",
    addressCopied: "宛先をコピーしました。",
    selectAddress: "宛先の文字を選んでコピーしてください。",
  },
  en: {
    pasteHere: "(Your message is copied. Paste it here.)",
    copied: "The questions are copied too, in case your mail app opens without them.",
    notCopied: "If the mail opens empty, copy the three questions above into it.",
    fallback: "If nothing opens, write to this address:",
    copyAddress: "Copy address",
    addressCopied: "Address copied.",
    selectAddress: "Select the address to copy it.",
  },
} as const;

/** メールの画面を開くボタン。文はこのページから送信も保存もしない */
export function MailAsk({ to, subject, body, label, purpose, language = "ja" }: {
  to: string;
  subject: string;
  body: string;
  label: string;
  purpose: string;
  language?: keyof typeof words;
}) {
  const say = words[language];
  const [message, setMessage] = useState("");
  const build = (text: string) =>
    `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\n/g, "\r\n"))}`;
  const full = build(body);
  const href = full.length <= maxMailtoLength ? full : build(say.pasteHere);

  async function copy(text: string, done: string, failed: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(done);
    } catch {
      setMessage(failed);
    }
  }

  return (
    <div className="cq-mail">
      <a
        className="cq-btn cq-main"
        href={href}
        onClick={() => {
          track("cta_click", { placement: "commission_mail", purpose });
          void copy(body, say.copied, say.notCopied);
        }}
      >
        {label}
      </a>
      <p className="cq-to">
        {say.fallback}
        <span>
          <b>{to}</b>
          <button className="cq-text" type="button" onClick={() => copy(to, say.addressCopied, say.selectAddress)}>
            {say.copyAddress}
          </button>
        </span>
      </p>
      <p className="cq-said" role="status">
        {message}
      </p>
    </div>
  );
}
