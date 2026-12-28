"use client";

import { useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { demoEn, demoJa } from "@/data/sourceCheckDemo";
import styles from "./SourceCheckDemo.module.css";

/**
 * 架空の原稿を直す3問。回答→採点→理由→もう一度。
 * 選んだ答えと点数は、この部品の外へ出さない。数えるのは始めた事と採点した事だけ。
 * form を使わないのは、動き出す前に押された時に答えがURLに付いて送られるのを防ぐため。
 */
export function SourceCheckDemo({ locale }: { locale: "ja" | "en" }) {
  const text = locale === "en" ? demoEn : demoJa;
  const total = text.questions.length;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [scored, setScored] = useState(false);
  const [hint, setHint] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLHeadingElement>(null);
  const counted = useRef({ start: false, complete: false });

  const done = Object.keys(answers).length;
  const points = text.questions.filter((item) => answers[item.id] === item.correct).length;

  function count(step: "start" | "complete") {
    if (counted.current[step]) return;
    counted.current[step] = true;
    track(`demo_${step}`, { placement: `source_check_demo_${locale}` });
  }

  function focusQuestion(id: string) {
    box.current?.querySelector<HTMLInputElement>(`input[name="demo-${id}"]`)?.focus();
  }

  function choose(id: string, index: number) {
    count("start");
    setHint("");
    setAnswers((current) => ({ ...current, [id]: index }));
  }

  function score() {
    const missing = text.questions.filter((item) => answers[item.id] === undefined);
    if (missing.length > 0) {
      setHint(text.left(missing.length));
      focusQuestion(missing[0].id);
      return;
    }
    count("complete");
    setScored(true);
    window.requestAnimationFrame(() => result.current?.focus());
  }

  function again() {
    setAnswers({});
    setScored(false);
    setHint("");
    window.requestAnimationFrame(() => focusQuestion(text.questions[0].id));
  }

  return (
    <div ref={box}>
      <div className={styles.papers}>
        <section aria-labelledby="demo-source" className={styles.paper}>
          <h2 id="demo-source">{text.sourceTitle}</h2>
          <dl>
            {text.sourceRows.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="demo-draft" className={styles.paper}>
          <h2 id="demo-draft">{text.draftTitle}</h2>
          <p className={styles.draft}>{text.draft}</p>
        </section>
      </div>
      <p className={styles.small}>{text.fictional}</p>

      <div className={styles.questions}>
        {text.questions.map((item, number) => {
          const picked = answers[item.id];
          return (
            <fieldset key={item.id} aria-describedby={scored ? `demo-why-${item.id}` : undefined}>
              <legend>
                {number + 1}. {item.question}
              </legend>
              {item.options.map((option, index) => {
                const isCorrect = scored && index === item.correct;
                const isMissed = scored && index === picked && index !== item.correct;
                return (
                  <label key={option} className={isCorrect ? styles.right : isMissed ? styles.missed : undefined}>
                    <input
                      type="radio"
                      name={`demo-${item.id}`}
                      checked={picked === index}
                      disabled={scored}
                      onChange={() => choose(item.id, index)}
                    />
                    <span>
                      {option}
                      {isCorrect ? <b>{text.correctMark}</b> : null}
                      {isMissed ? <b>{text.yourMark}</b> : null}
                    </span>
                  </label>
                );
              })}
              {scored ? (
                <p id={`demo-why-${item.id}`} className={styles.why}>
                  <b>{picked === item.correct ? text.right : text.wrong(item.options[item.correct])}</b> {item.why}
                </p>
              ) : null}
            </fieldset>
          );
        })}
      </div>

      {scored ? (
        <section aria-labelledby="demo-result" className={styles.result}>
          <h2 id="demo-result" ref={result} tabIndex={-1}>
            {text.result(points, total)}
          </h2>
          <h3>{text.fixedTitle}</h3>
          <p className={styles.draft}>{text.fixed}</p>
          <h3>{text.nextTitle}</h3>
          <ul>
            {text.next.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <button type="button" className={styles.again} onClick={again}>
            {text.again}
          </button>
        </section>
      ) : (
        <div className={`${styles.foot} demo-needs-js`}>
          <button type="button" className={styles.score} onClick={score}>
            {text.score}
          </button>
          <span role="status">{hint || text.progress(done, total)}</span>
        </div>
      )}

      <noscript>
        <style>{".demo-needs-js{display:none!important}"}</style>
        <div className={styles.result}>
          <p>{text.noScript}</p>
          <h2>{text.answersTitle}</h2>
          <ol>
            {text.questions.map((item) => (
              <li key={item.id}>
                <b>{item.options[item.correct]}</b>
                <br />
                {item.why}
              </li>
            ))}
          </ol>
          <h3>{text.fixedTitle}</h3>
          <p>{text.fixed}</p>
        </div>
      </noscript>

      <p className={styles.small}>{text.privacy}</p>
    </div>
  );
}
