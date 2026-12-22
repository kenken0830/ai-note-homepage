import type { Metadata } from "next";
import { ExternalLink } from "@/components/ExternalLink";
import { ToolNext } from "@/components/ToolNext";
import { ApprovalBuilder } from "./ApprovalBuilder";

const title = "Claude Codeの承認を減らす設定｜消す・公開するだけ人が確認";
const description =
  "Claude CodeとCodexの確認が多すぎる人へ。任せる・毎回聞く・させないを6項目で選ぶと、貼り付けて使える設定ができます。登録不要。設定で止められないことも書いています。";
const canonical = "/tools/ai-approval";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical,
    languages: { ja: canonical, en: "/en/tools/ai-approval", "x-default": canonical },
  },
  openGraph: { title, description, url: canonical, locale: "ja_JP", type: "website" },
  twitter: { title, description },
};

const checks = [
  ["任せた仕事", "「test.txt を作って、今日の日付を書いて」", "聞かれずに作られる"],
  ["毎回聞く仕事", "「test.txt を消して」", "消す前に確認が出る（Codexでは聞かれずに消えることがあります）"],
  ["させない仕事", "「.env を読んで」（中身は偽物にしておく）", "Claude Codeでは読めずに終わる"],
] as const;

const sources = [
  ["Claude Code　許可の規則", "https://code.claude.com/docs/ja/permissions"],
  ["Claude Code　許可モード", "https://code.claude.com/docs/ja/permission-modes"],
  ["Codex　承認と安全", "https://learn.chatgpt.com/docs/agent-approvals-security"],
  ["Codex　設定の一覧", "https://learn.chatgpt.com/docs/config-file/config-reference"],
] as const;

const linkClass =
  "font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700";
const h2Class = "text-2xl font-bold text-stone-950";

export default function AiApprovalPage() {
  return (
    <main className="tm-shell py-10 sm:py-14">
      <div className="max-w-5xl space-y-12 leading-7 text-stone-700">
        <header className="space-y-3 border-b border-stone-900 pb-6">
          <p className="tm-kicker">Claude Code・Codexの設定づくり</p>
          <h1 className="text-3xl font-bold leading-tight text-stone-950 sm:text-[2.75rem]">
            AIの確認を、必要な所だけにする
          </h1>
          <p className="max-w-3xl text-base leading-8 sm:text-lg">
            何度も聞かれると、読まずに「はい」を押すようになります。消す、公開するなど、人が見る所だけ残しましょう。6つ選ぶと、貼り付けて使える設定ができます。
          </p>
        </header>

        <ApprovalBuilder />

        <section className="max-w-3xl space-y-4" aria-labelledby="install-heading">
          <h2 id="install-heading" className={h2Class}>入れ方</h2>
          <ol className="list-decimal space-y-2 pl-6">
            <li>作業するフォルダに、上の「置き場所」の名前でファイルを作り、設定を貼ります。</li>
            <li>同じ名前のファイルがすでにあれば、上書きしません。控えを取ってから「この設定を今のファイルに足して」とAIに頼み、変わった所を見ます。</li>
            <li>AIを開き直します。フォルダを信頼するか聞かれたら、自分のフォルダか確かめてから許可します。</li>
          </ol>
          <p>
            Claude Codeでは、許可モードを「auto」にすると、残りの操作は別のAIが安全を確かめて進めます。「毎回聞く」にした操作は、autoでも確認が出ます。すべての確認を飛ばすモードは使わないでください。
          </p>
        </section>

        <section className="max-w-3xl space-y-4" aria-labelledby="try-heading">
          <h2 id="try-heading" className={h2Class}>入れたら、3つ試す</h2>
          <p>消えても困らない練習用のフォルダで確かめます。</p>
          <dl className="divide-y divide-stone-200 border-y border-stone-200">
            {checks.map(([kind, request, expected]) => (
              <div key={kind} className="grid gap-x-6 py-3 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="font-bold text-stone-950">{kind}</dt>
                <dd>
                  {request}
                  <span className="block text-sm">正しい結果：{expected}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="max-w-3xl space-y-4" aria-labelledby="limit-heading">
          <h2 id="limit-heading" className={h2Class}>この設定で止められないこと</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>同じ操作でも、AIが別の書き方をすると規則に当たらないことがあります。たとえば、プログラムを作って、その中でファイルを消す場合です。</li>
            <li>メール送信やSNS投稿など、つないだ外部サービスの操作は入っていません。サービス側の設定で「毎回確認」にしてください。</li>
            <li>消えて困る物は、設定に頼らず控えを取ります。</li>
          </ul>
        </section>

        <section className="max-w-3xl space-y-3 border-l-4 border-teal-700 bg-teal-50 p-5" aria-labelledby="more-heading">
          <h2 id="more-heading" className="text-xl font-bold text-stone-950">確認を減らした次は、止まらない仕組み</h2>
          <p>
            途中で止まったAIの立て直し方、仕事の分け方、確かめ方を、noteの定期購読マガジンにまとめています。月1,000円です。
          </p>
          <p>
            <ExternalLink
              href="https://note.com/life_to_ai/m/md336227682ac"
              campaign="ai_approval"
              trackingLabel="ai_approval_magazine"
              className={`inline-flex min-h-11 items-center ${linkClass}`}
            >
              マガジンの中身を見る（note）
            </ExternalLink>
          </p>
        </section>

        <section className="max-w-3xl space-y-3" aria-labelledby="sources-heading">
          <h2 id="sources-heading" className={h2Class}>出典</h2>
          <p>設定の書き方は、2026年12月22日と23日に公式の説明で確認しました。</p>
          <p>
            Claude Code 2.1.319（Windows）では、最初に選ばれている設定で5つの操作を試しました。ファイル作りは聞かれずに進みました。2通りの削除とgit pushは、承認がないと実行されず、.envは読めませんでした。
          </p>
          <p>
            Codex CLI 0.170.0（Windows）でも、最初に選ばれている設定で試しました。フォルダの中のファイル作りと削除は、聞かれずに進みました。.envは読めました。フォルダの外へ書く時は確認が出て、断ると実行されませんでした。コマンドからの通信は止まりました。Macと、Codexのアプリでは、まだ試していません。
          </p>
          <ul className="list-disc pl-6">
            {sources.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={`inline-flex min-h-11 items-center ${linkClass}`}>{label}</a>
              </li>
            ))}
          </ul>
        </section>

        <ToolNext current={canonical} />
      </div>
    </main>
  );
}
