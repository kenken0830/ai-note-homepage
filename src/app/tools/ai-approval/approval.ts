/**
 * 「任せる・毎回聞く・させない」の選択から、Claude Code と Codex の設定を作る。
 * 規則の書き方は 2026-12-22 に公式文書で確認（page.tsx の出典を参照）。
 */

export type Level = "auto" | "ask" | "deny";
export type Os = "windows" | "mac";
export type AreaId = "edit" | "web" | "install" | "delete" | "publish" | "secret";
export type Choices = Record<AreaId, Level>;

export type Locale = "ja" | "en";
type Text = Record<Locale, string>;

export const levelLabels: Record<Level, Text> = {
  auto: { ja: "任せる", en: "Go ahead" },
  ask: { ja: "毎回聞く", en: "Ask me" },
  deny: { ja: "させない", en: "Never" },
};

export const areas: { id: AreaId; label: Text; example: Text; levels: Level[] }[] = [
  {
    id: "edit",
    label: { ja: "ファイルを直す・作る", en: "Edit and create files" },
    example: { ja: "開いているフォルダの中だけ", en: "Only inside the folder you opened" },
    levels: ["auto", "ask"],
  },
  {
    id: "web",
    label: { ja: "Webを調べる", en: "Look things up on the web" },
    example: { ja: "検索と、ページの読み取り", en: "Search and read pages" },
    levels: ["auto", "ask", "deny"],
  },
  {
    id: "install",
    label: { ja: "ソフトや部品を入れる", en: "Install software and packages" },
    example: { ja: "npm install、pip install など", en: "npm install, pip install and similar" },
    levels: ["ask", "deny"],
  },
  {
    id: "delete",
    label: { ja: "消す・元に戻す", en: "Delete or undo" },
    example: { ja: "ファイルの削除、変更の取り消し", en: "Deleting files, discarding changes" },
    levels: ["ask", "deny"],
  },
  {
    id: "publish",
    label: { ja: "外へ出す", en: "Send things out" },
    example: { ja: "GitHubへの送信、サイトの公開", en: "Pushing to GitHub, publishing a site" },
    levels: ["ask", "deny"],
  },
  {
    id: "secret",
    label: { ja: "秘密のファイルを読む", en: "Read secret files" },
    example: { ja: ".env、鍵のファイル、secretsフォルダ", en: ".env, key files, a secrets folder" },
    levels: ["ask", "deny"],
  },
];

export const defaultChoices: Choices = {
  edit: "auto",
  web: "auto",
  install: "ask",
  delete: "ask",
  publish: "ask",
  secret: "deny",
};

const commands: Record<"install" | "delete" | "publish", { any: string[]; windows: string[]; mac: string[] }> = {
  install: {
    any: ["npm install", "npm i", "pip install"],
    windows: ["winget install"],
    mac: ["brew install"],
  },
  delete: {
    any: ["git clean", "git reset --hard", "git restore", "git checkout --"],
    windows: ["Remove-Item"],
    mac: [],
  },
  publish: {
    any: ["git push", "gh pr create", "gh pr merge", "gh release create", "npm publish", "vercel"],
    windows: [],
    mac: [],
  },
};

/** Bash だけにあるコマンド。Windows でも Git Bash から使われる。 */
const bashOnly = { delete: ["rm", "rmdir"], install: [], publish: [] };

function commandRules(id: keyof typeof commands, os: Os) {
  const { any, windows, mac } = commands[id];
  const bash = [...bashOnly[id], ...any, ...(os === "mac" ? mac : [])].map((command) => `Bash(${command} *)`);
  if (os === "mac") return bash;
  return [...bash, ...[...any, ...windows].map((command) => `PowerShell(${command} *)`)];
}

export function claudeRules(id: AreaId, os: Os): string[] {
  switch (id) {
    case "edit":
      return ["Edit(/**)"];
    case "web":
      return ["WebSearch", "WebFetch"];
    case "secret":
      return ["Read(.env)", "Read(.env.*)", "Read(*.pem)", "Read(*.key)", "Read(secrets/**)"];
    default:
      return commandRules(id, os);
  }
}

export function claudeSettings(choices: Choices, os: Os) {
  const rules: Record<"allow" | "ask" | "deny", string[]> = { allow: [], ask: [], deny: [] };
  for (const { id } of areas) {
    const level = choices[id];
    rules[level === "auto" ? "allow" : level].push(...claudeRules(id, os));
  }
  const permissions = Object.fromEntries(Object.entries(rules).filter(([, list]) => list.length > 0));
  return JSON.stringify({ permissions }, null, 2);
}

export function codexConfig(choices: Choices, os: Os) {
  const lines = [
    'approval_policy = "on-request"',
    'approvals_reviewer = "user"',
    `sandbox_mode = "${choices.edit === "auto" ? "workspace-write" : "read-only"}"`,
    `web_search = "${choices.web === "auto" ? "cached" : "disabled"}"`,
  ];
  if (choices.edit === "auto") lines.push("", "[sandbox_workspace_write]", "network_access = false");
  // Windows ではこの指定がないと読むだけになる（2026-12-23、Codex CLI 0.170.0 で確認）
  if (os === "windows") lines.push("", "[windows]", 'sandbox = "unelevated"');
  return lines.join("\n");
}

/** Codex の設定では、選んだとおりにならない所。 */
export function codexGaps(choices: Choices, os: Os, locale: Locale): string[] {
  const gaps: Text[] = [];
  if (choices.edit === "auto") {
    gaps.push({
      ja: "フォルダの中のファイルは、聞かずに消せます。大事なフォルダは先に控えを取ってください。",
      en: "It can delete files inside the folder without asking. Back up any folder you care about first.",
    });
  }
  gaps.push({
    ja: "秘密のファイルを読むのは止まりません。作業するフォルダに置かないでください。",
    en: "It can still read secret files. Keep them out of the folder it works in.",
  });
  if (choices.web === "ask") {
    gaps.push({
      ja: "Web検索には「毎回聞く」がないため、使わない設定にしました。",
      en: "Web search has no “ask me” option, so these settings turn it off.",
    });
  }
  const denied = areas.filter(({ id }) => (id === "install" || id === "publish") && choices[id] === "deny");
  if (denied.length > 0) {
    gaps.push({
      ja: `「${denied.map(({ label }) => label.ja).join("」「")}」は、禁止ではなく確認になります。聞かれたら断ってください。`,
      en: `It will ask about these instead of refusing them: ${denied.map(({ label }) => label.en.toLowerCase()).join("; ")}. Say no when it asks.`,
    });
  }
  if (os === "windows") {
    gaps.push({
      ja: "Windowsでは、管理者の準備がいらない隔離機能（サンドボックス）を使います。通信を止める力は、準備がいる方式（elevated）より弱めです。",
      en: "On Windows, these settings use the sandbox that needs no administrator setup. It blocks network access less strictly than the “elevated” one.",
    });
  }
  return gaps.map((gap) => gap[locale]);
}
