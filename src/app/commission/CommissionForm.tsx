"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { track } from "@vercel/analytics";
import { MailAsk } from "@/components/MailAsk";
import {
  commissionContact,
  commissionMail,
  commissionServices,
  commissionSources,
  type CommissionService,
} from "@/data/commission";

type Params = { get(name: string): string | null } | null;

/** どこから来た相談かの印。決めた名前だけを受け付ける。例: ?from=note&ref=記事の番号&service=3d */
function readParams(params: Params) {
  const from = params?.get("from")?.toLowerCase() ?? "";
  const ref = params?.get("ref")?.toLowerCase() ?? "";
  const service = params?.get("service") ?? "";
  return {
    from: commissionSources.some(([id]) => id === from) ? from : "",
    ref: /^[a-z0-9_-]{1,40}$/.test(ref) ? ref : "",
    service: commissionServices.find((item) => item.id === service)?.id ?? "cm",
  };
}

export function CommissionFormFromUrl() {
  return <CommissionForm params={useSearchParams()} />;
}

const pickEvent = "commission-pick";

/** 相談欄へ移り、頼みたいものを選んだ状態にする */
export function CommissionPick({ service, children }: { service: CommissionService; children: ReactNode }) {
  return (
    <a
      className="cq-btn"
      href="#ask"
      onClick={() => window.dispatchEvent(new CustomEvent<CommissionService>(pickEvent, { detail: service }))}
    >
      {children}
    </a>
  );
}

export function CommissionForm({ params }: { params: Params }) {
  const [entry] = useState(() => readParams(params));
  const [service, setService] = useState<CommissionService>(entry.service);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [source, setSource] = useState(entry.from);
  const [missing, setMissing] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const first = useRef<HTMLInputElement>(null);
  const text = useRef<HTMLTextAreaElement>(null);

  function pick(next: CommissionService) {
    setService(next);
    setMissing(false);
    setDraft(null);
  }

  useEffect(() => {
    const onPick = (event: Event) => pick((event as CustomEvent<CommissionService>).detail);
    window.addEventListener(pickEvent, onPick);
    return () => window.removeEventListener(pickEvent, onPick);
  }, []);

  const current = commissionServices.find((item) => item.id === service) ?? commissionServices[0];
  const answer = (index: number) => answers[`${service}-${index}`] ?? "";
  const listing =
    current.listingUrl ??
    (service === "other" ? commissionServices.find((item) => item.listingUrl)?.listingUrl : undefined);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (current.asks.some((ask, index) => ask.required && !answer(index).trim())) {
      setMissing(true);
      setDraft(null);
      first.current?.focus();
      return;
    }
    const lines = [
      "制作の相談です。",
      "",
      `頼みたいもの：${current.label}${current.price ? `（${current.price}）` : ""}`,
      ...current.asks.flatMap((ask, index) =>
        answer(index).trim() ? [`${ask.label}：${answer(index).trim()}`] : [],
      ),
    ];
    const sourceName = commissionSources.find(([id]) => id === source)?.[1];
    if (sourceName) lines.push(`知ったきっかけ：${sourceName}`);
    if (entry.from) lines.push(`受付の印：${entry.from}${entry.ref ? ` / ${entry.ref}` : ""}`);
    setDraft(lines.join("\n"));
    setMessage("");
    track("cta_click", { placement: "commission_draft", purpose: service });
    requestAnimationFrame(() => {
      text.current?.focus({ preventScroll: true });
      text.current?.scrollIntoView({ block: "center" });
    });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft ?? "");
      setMessage("コピーしました。");
    } catch {
      text.current?.select();
      setMessage("選んだ文章をコピーしてください。");
    }
  }

  return (
    <form noValidate onSubmit={submit}>
      <fieldset>
        <legend>頼みたいもの</legend>
        <div className="cq-pick">
          {commissionServices.map((item) => (
            <label key={item.id}>
              <input
                type="radio"
                name="service"
                value={item.id}
                checked={service === item.id}
                onChange={() => pick(item.id)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      {current.asks.map((ask, index) => (
        <label className="cq-f" key={`${service}-${index}`}>
          <span>
            {ask.label}
            {ask.required ? <em>必須</em> : null}
          </span>
          <input
            ref={index === 0 ? first : undefined}
            maxLength={200}
            autoComplete="off"
            placeholder={`例：${ask.example}`}
            required={ask.required}
            value={answer(index)}
            aria-invalid={ask.required && missing ? true : undefined}
            aria-describedby={ask.required && missing ? "commission-missing" : undefined}
            onChange={(event) => {
              const { value } = event.target;
              setAnswers((all) => ({ ...all, [`${service}-${index}`]: value }));
              if (ask.required) setMissing(false);
            }}
          />
          {ask.required && missing ? (
            <span className="cq-err" id="commission-missing">
              ここだけご記入ください。
            </span>
          ) : null}
        </label>
      ))}
      <label className="cq-f">
        <span>
          このページを知ったきっかけ<em>なくても大丈夫です</em>
        </span>
        <select value={source} onChange={(event) => setSource(event.target.value)}>
          <option value="">選んでください</option>
          {commissionSources.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <button className="cq-btn cq-main" type="submit">
        相談文を作る
      </button>
      {draft === null ? null : (
        <div className="cq-out">
          <label className="cq-f">
            <span>
              できた相談文<em>直せます</em>
            </span>
            <textarea ref={text} value={draft} onChange={(event) => setDraft(event.target.value)} />
          </label>
          <MailAsk
            to={commissionMail.to}
            subject={commissionMail.subject(current.label)}
            body={draft}
            label="メールで送る"
            purpose={service}
          />
          <div className="cq-row">
            <button className="cq-btn" type="button" onClick={copy}>
              相談文をコピー
            </button>
            {listing ? (
              <a className="cq-text" href={listing} target="_blank" rel="noopener noreferrer">
                ココナラの出品ページを見る ↗
              </a>
            ) : null}
            <a
              className="cq-text"
              href={commissionContact.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("cta_click", { placement: "commission_send", purpose: service })}
            >
              {commissionContact.label}（{commissionContact.note}） ↗
            </a>
            <span role="status">{message}</span>
          </div>
        </div>
      )}
    </form>
  );
}
