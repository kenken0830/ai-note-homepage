"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getFormulaResult, questions } from "./formula";

const headingClass = "scroll-mt-32 text-xl font-semibold leading-snug text-stone-950 sm:text-2xl lg:scroll-mt-24";
const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700";
const buttonClass = `min-h-11 cursor-pointer rounded-lg px-4 py-2 text-sm font-bold motion-safe:transition-colors ${focusClass}`;
const primaryButtonClass = `${buttonClass} bg-teal-700 text-white hover:bg-teal-800`;
const secondaryButtonClass = `${buttonClass} border border-stone-400 bg-white text-stone-950 hover:border-teal-700 hover:bg-teal-50`;

export function FormulaChooser() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusHeading = useRef(false);
  const question = questions[step];
  const result = question ? null : getFormulaResult(answers);

  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus();
      focusHeading.current = false;
    }
  }, [step]);

  function moveTo(nextStep: number) {
    focusHeading.current = true;
    setStep(nextStep);
  }

  function submitAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("answer");
    const choice = question.options.find((option) => option.value === value);
    if (!choice) return;

    if (choice.value !== answers[step]) {
      setAnswers([...answers.slice(0, step), choice.value]);
    }
    moveTo(step + 1);
  }

  function restart() {
    setAnswers([]);
    moveTo(0);
  }

  return (
    <>
      <noscript>
        <p>式を選ぶ道具を使うには、ブラウザで JavaScript を有効にしてください。下の例題はこのまま読めます。</p>
      </noscript>
      <div className="grid rounded-lg border border-stone-200 bg-white sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] [@media(scripting:none)]:hidden">
        <section aria-label="平均を調べる式を選ぶ" className="min-w-0 p-4 sm:p-6">
          {result ? (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-teal-800">選んだ式</p>
              <h2 ref={heading} id="result-title" tabIndex={-1} className={headingClass}>{result.title}</h2>
              <p className="wrap-anywhere border-l-4 border-teal-700 bg-teal-50 px-3 py-2 font-semibold text-stone-950">
                {result.formula}
              </p>
              <p>{result.reason}</p>
              <p className="text-sm leading-6">{result.terms}</p>
              <div className="flex flex-wrap gap-x-3 gap-y-2 pt-2">
                <button type="button" className={secondaryButtonClass} onClick={() => moveTo(step - 1)}>前の質問へ</button>
                <button type="button" className={`${buttonClass} px-2 text-teal-800 underline underline-offset-4`} onClick={restart}>
                  最初から選び直す
                </button>
              </div>
            </div>
          ) : (
            <form key={step} className="space-y-3" onSubmit={submitAnswer}>
              <div className="flex items-center gap-3 text-sm font-semibold text-teal-800">
                <span>{step + 1} / {questions.length} 問</span>
                <progress className="h-2 w-16 accent-teal-700" max={questions.length} value={step + 1} aria-label="質問の進み具合" />
              </div>
              <h2 ref={heading} id="question-title" tabIndex={-1} className={headingClass}>{question.title}</h2>
              <p id="question-help" className="text-sm leading-6">
                {typeof question.help === "string"
                  ? question.help
                  : question.help[answers[1] === "paired" ? "paired" : "single"]}
              </p>
              <fieldset aria-describedby="question-help" className="min-w-0 space-y-2">
                <legend className="sr-only">{question.title}</legend>
                {question.options.map(({ value, label, hint }) => (
                  <label
                    key={value}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-stone-400 px-3 py-2.5 hover:border-teal-700 hover:bg-teal-50 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-teal-700 has-checked:border-teal-700 has-checked:bg-teal-50 motion-safe:transition-colors"
                  >
                    <input type="radio" name="answer" value={value} required defaultChecked={answers[step] === value} className="mt-1.5 size-4 shrink-0 accent-teal-700" />
                    <span>
                      <strong className="block font-semibold text-stone-950">{label}</strong>
                      <small className="block text-sm leading-6">{hint}</small>
                    </span>
                  </label>
                ))}
              </fieldset>
              <div className="flex flex-wrap gap-x-3 gap-y-2 pt-2">
                <button type="submit" className={primaryButtonClass}>
                  {step === questions.length - 1 ? "式を見る" : "次へ"}
                </button>
                {step > 0 && (
                  <button type="button" className={secondaryButtonClass} onClick={() => moveTo(step - 1)}>前の質問へ</button>
                )}
              </div>
            </form>
          )}
        </section>

        <section aria-labelledby="route-title" className="min-w-0 rounded-b-lg border-t border-stone-200 bg-stone-50 p-4 sm:rounded-l-none sm:rounded-r-lg sm:border-t-0 sm:border-l sm:p-6">
          <h3 id="route-title" className="font-semibold text-stone-950">選んだ道すじ</h3>
          <ol className="mt-2 divide-y divide-stone-200">
            {questions.map(({ routeLabel, options }, index) => (
              <li key={routeLabel} className="grid grid-cols-[6.25rem_minmax(0,1fr)] gap-x-2 py-2 text-sm leading-6 sm:block">
                <span>{routeLabel}</span>
                <strong className="block font-semibold text-stone-950">
                  {options.find(({ value }) => value === answers[index])?.label ?? "未回答"}
                </strong>
              </li>
            ))}
          </ol>
          <p className="mt-2 border-t border-stone-200 pt-3 text-sm leading-6">
            無作為に集めた1組の値、または同じ対象の前後の差を扱います。値や差は、互いに影響せず、正規分布（左右対称の山形の分布）に従うとします。
          </p>
        </section>
      </div>
    </>
  );
}
