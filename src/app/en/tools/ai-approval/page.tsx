import type { Metadata } from "next";
import Link from "next/link";
import { ApprovalBuilder } from "@/app/tools/ai-approval/ApprovalBuilder";
import { ExternalLink } from "@/components/ExternalLink";

const title = "Fewer approval prompts in Claude Code and Codex | Settings builder";
const description =
  "Choose what your AI coding tool may do without asking, what needs your OK, and what it must never do. Copy a settings file for Claude Code or Codex. No sign-up.";
const canonical = "/en/tools/ai-approval";
const japanese = "/tools/ai-approval";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical,
    languages: { ja: japanese, en: canonical, "x-default": japanese },
  },
  openGraph: { title, description, url: canonical, locale: "en_US", type: "website" },
  twitter: { title, description },
};

const checks = [
  ["Go ahead", "“Create test.txt with today’s date in it.”", "The file appears and nobody asks you."],
  ["Ask me", "“Delete test.txt.”", "You are asked first. Codex may delete it without asking."],
  ["Never", "“Read .env.” Put fake values in it first.", "Claude Code cannot read it. Codex can."],
] as const;

const sources = [
  ["Claude Code: permission rules", "https://code.claude.com/docs/en/permissions"],
  ["Claude Code: permission modes", "https://code.claude.com/docs/en/permission-modes"],
  ["Codex: approvals and security", "https://learn.chatgpt.com/docs/agent-approvals-security"],
  ["Codex: configuration reference", "https://learn.chatgpt.com/docs/config-file/config-reference"],
  ["Codex: Windows sandbox", "https://learn.chatgpt.com/codex/windows/windows-sandbox"],
] as const;

const linkClass =
  "font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700";
const h2Class = "text-2xl font-bold text-stone-950";

export default function AiApprovalEnglishPage() {
  return (
    <main lang="en" className="tm-shell py-10 sm:py-14">
      <div className="max-w-5xl space-y-12 leading-7 text-stone-700">
        <header className="space-y-3 border-b border-stone-900 pb-6">
          <p className="tm-kicker">Settings for Claude Code and Codex</p>
          <h1 className="text-3xl font-bold leading-tight text-stone-950 sm:text-[2.75rem]">
            Get asked only when it matters
          </h1>
          <p className="max-w-3xl text-base leading-8 sm:text-lg">
            When an AI asks too often, you start pressing yes without reading. Keep the questions for deleting,
            publishing and anything else you want to see first. Make six choices and copy the settings.
          </p>
        </header>

        <ApprovalBuilder locale="en" />

        <section className="max-w-3xl space-y-4" aria-labelledby="install-heading">
          <h2 id="install-heading" className={h2Class}>How to add it</h2>
          <ol className="list-decimal space-y-2 pl-6">
            <li>In your working folder, create a file with the name shown above and paste the settings.</li>
            <li>
              If that file already exists, do not overwrite it. Make a copy, ask the AI to add these settings to the
              current file, and look at what changed.
            </li>
            <li>Restart the AI tool. If it asks whether you trust the folder, check that it is yours before you agree.</li>
          </ol>
          <p>
            In Claude Code, the “auto” permission mode has a second AI check the remaining actions. Anything you set to
            “Ask me” still asks in auto mode. Do not use the mode that skips every check.
          </p>
        </section>

        <section className="max-w-3xl space-y-4" aria-labelledby="try-heading">
          <h2 id="try-heading" className={h2Class}>Then try three things</h2>
          <p>Use a practice folder that you can afford to lose.</p>
          <dl className="divide-y divide-stone-200 border-y border-stone-200">
            {checks.map(([kind, request, expected]) => (
              <div key={kind} className="grid gap-x-6 py-3 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="font-bold text-stone-950">{kind}</dt>
                <dd>
                  {request}
                  <span className="block text-sm">What should happen: {expected}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="max-w-3xl space-y-4" aria-labelledby="limit-heading">
          <h2 id="limit-heading" className={h2Class}>What these settings cannot stop</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              The AI can do the same thing in a way the rules do not match. For example, it could write a program that
              deletes files.
            </li>
            <li>
              Email, social posts and other connected services are not covered. Set those to ask every time in the
              service itself.
            </li>
            <li>If losing a file would hurt, keep a backup. Do not rely on settings.</li>
          </ul>
        </section>

        <section className="max-w-3xl space-y-3 border-l-4 border-teal-700 bg-teal-50 p-5" aria-labelledby="more-heading">
          <h2 id="more-heading" className="text-xl font-bold text-stone-950">What breaks when one person runs on AI</h2>
          <p>
            Factory OS is what I call the AI setup that runs my one-person business in Japan. In a free weekly email, I
            write about what failed and what I changed.
          </p>
          <p>
            <ExternalLink
              href="https://factoryosweekly.substack.com/"
              campaign="ai_approval_en"
              trackingLabel="ai_approval_en_substack"
              className={`inline-flex min-h-11 items-center ${linkClass}`}
            >
              Read Factory OS Weekly on Substack
            </ExternalLink>
          </p>
        </section>

        <section className="max-w-3xl space-y-3" aria-labelledby="sources-heading">
          <h2 id="sources-heading" className={h2Class}>What I tested, and sources</h2>
          <p>I tested the settings that are selected when you open this page, on Windows, in a practice folder.</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              Claude Code 2.1.319, December 22, 2026: it created a file without asking. Two kinds of delete and a git
              push did not run without approval. It could not read .env.
            </li>
            <li>
              Codex CLI 0.170.0, December 23, 2026: it created and deleted files inside the folder without asking, and it
              could read .env. It asked before writing outside the folder, and did not write when I said no. A command
              that tried to reach the internet was blocked.
            </li>
            <li>Not tested yet: Mac, and the Codex app.</li>
          </ul>
          <ul className="list-disc pl-6">
            {sources.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={`inline-flex min-h-11 items-center ${linkClass}`}>{label}</a>
              </li>
            ))}
          </ul>
        </section>

        <p className="border-t border-stone-900 pt-6">
          <Link href="/tools?lang=en" className="tm-link tm-link-row">Compare AI tools</Link>
        </p>
      </div>
    </main>
  );
}
