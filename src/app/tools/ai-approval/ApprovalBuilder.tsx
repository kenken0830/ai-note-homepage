"use client";

import { useState } from "react";
import { PromptCopy } from "@/components/PromptCopy";
import {
  areas,
  claudeSettings,
  codexConfig,
  codexGaps,
  defaultChoices,
  levelLabels,
  type Choices,
  type Locale,
  type Os,
} from "./approval";

type Tool = "claude" | "codex";

const text = {
  ja: {
    noscript: "設定を作るには、ブラウザで JavaScript を有効にしてください。",
    choose: "どこまで任せますか",
    result: "できた設定",
    tool: "使っているAI",
    os: "パソコンの種類",
    place: "置き場所：作業するフォルダの中の",
    gaps: "Codexで、選んだとおりにならない所",
    privacy: "登録不要。選んだ内容は送信も保存もしません。",
  },
  en: {
    noscript: "Turn on JavaScript in your browser to build the settings.",
    choose: "What can it do without asking?",
    result: "Your settings",
    tool: "Your AI tool",
    os: "Your computer",
    place: "Where it goes, inside your working folder:",
    gaps: "Where Codex will not follow your choices",
    privacy: "No sign-up. Your choices are not sent or saved.",
  },
} as const;

const headingClass = "text-xl font-bold leading-snug text-stone-950 sm:text-2xl";
const optionClass =
  "flex min-h-11 cursor-pointer items-center justify-center border border-stone-400 bg-white px-3 text-sm font-bold text-stone-950 hover:bg-teal-50 has-checked:border-teal-700 has-checked:bg-teal-700 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal-700";

function Options<T extends string>({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: [T, string][];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map(([option, label]) => (
        <label key={option} className={optionClass}>
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
            className="sr-only"
          />
          {label}
        </label>
      ))}
    </div>
  );
}

export function ApprovalBuilder({ locale = "ja" }: { locale?: Locale }) {
  const t = text[locale];
  const [choices, setChoices] = useState<Choices>(defaultChoices);
  const [tool, setTool] = useState<Tool>("claude");
  const [os, setOs] = useState<Os>("windows");
  const isClaude = tool === "claude";

  return (
    <>
      <noscript>
        <p>{t.noscript}</p>
      </noscript>
      <div className="grid rounded-[2px] border border-stone-200 bg-white lg:grid-cols-2 [@media(scripting:none)]:hidden">
        <section aria-labelledby="choose-heading" className="min-w-0 p-4 sm:p-6">
          <h2 id="choose-heading" className={headingClass}>{t.choose}</h2>
          <div className="mt-3 divide-y divide-stone-200">
            {areas.map(({ id, label, example, levels }) => (
              <fieldset key={id} className="py-3">
                <legend className="float-left w-full pb-2 leading-6">
                  <span className="font-bold text-stone-950">{label[locale]}</span>
                  <span className="block text-sm">{example[locale]}</span>
                </legend>
                <div className="clear-both">
                  <Options
                    name={id}
                    options={levels.map((level) => [level, levelLabels[level][locale]])}
                    value={choices[id]}
                    onChange={(level) => setChoices({ ...choices, [id]: level })}
                  />
                </div>
              </fieldset>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="settings-heading"
          className="min-w-0 space-y-4 border-t border-stone-200 bg-stone-50 p-4 sm:p-6 lg:border-t-0 lg:border-l"
        >
          <h2 id="settings-heading" className={headingClass}>{t.result}</h2>
          <fieldset>
            <legend className="sr-only">{t.tool}</legend>
            <Options
              name="tool"
              options={[["claude", "Claude Code"], ["codex", "Codex"]]}
              value={tool}
              onChange={setTool}
            />
          </fieldset>
          <fieldset>
            <legend className="sr-only">{t.os}</legend>
            <Options name="os" options={[["windows", "Windows"], ["mac", "Mac"]]} value={os} onChange={setOs} />
          </fieldset>
          <p className="text-sm leading-6">
            {t.place}{" "}
            <code className="wrap-anywhere font-bold text-stone-950">
              {isClaude ? ".claude/settings.json" : ".codex/config.toml"}
            </code>
          </p>
          <PromptCopy
            settings
            locale={locale}
            key={tool}
            text={isClaude ? claudeSettings(choices, os) : codexConfig(choices, os)}
            titleId="settings-heading"
          />
          {!isClaude && (
            <div className="border-l-4 border-[var(--shu)] pl-3 text-sm leading-6">
              <p className="font-bold text-stone-950">{t.gaps}</p>
              <ul className="list-disc pl-5">
                {codexGaps(choices, os, locale).map((gap) => <li key={gap}>{gap}</li>)}
              </ul>
            </div>
          )}
          <p className="text-sm leading-6">{t.privacy}</p>
        </section>
      </div>
    </>
  );
}
