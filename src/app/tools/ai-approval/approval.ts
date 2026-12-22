/**
 * 「任せる・毎回聞く・させない」の選択から、Claude Code と Codex の設定を作る。
 * 規則の書き方は 2026-12-22 に公式文書で確認（page.tsx の出典を参照）。
 */

export type Level = "auto" | "ask" | "deny";
export type Os = "windows" | "mac";
export type AreaId = "edit" | "web" | "install" | "delete" | "publish" | "secret";
export type Choices = Record<AreaId, Level>;

export const levelLabels: Record<Level, string> = {
  auto: "任せる",
  ask: "毎回聞く",
  deny: "させない",
};

export const areas: { id: AreaId; label: string; example: string; levels: Level[] }[] = [
  { id: "edit", label: "ファイルを直す・作る", example: "開いているフォルダの中だけ", levels: ["auto", "ask"] },
  { id: "web", label: "Webを調べる", example: "検索と、ページの読み取り", levels: ["auto", "ask", "deny"] },
  { id: "install", label: "ソフトや部品を入れる", example: "npm install、pip install など", levels: ["ask", "deny"] },
  { id: "delete", label: "消す・元に戻す", example: "ファイルの削除、変更の取り消し", levels: ["ask", "deny"] },
  { id: "publish", label: "外へ出す", example: "GitHubへの送信、サイトの公開", levels: ["ask", "deny"] },
  { id: "secret", label: "秘密のファイルを読む", example: ".env、鍵のファイル、secretsフォルダ", levels: ["ask", "deny"] },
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

export function codexConfig(choices: Choices) {
  const lines = [
    'approval_policy = "on-request"',
    'approvals_reviewer = "user"',
    `sandbox_mode = "${choices.edit === "auto" ? "workspace-write" : "read-only"}"`,
    `web_search = "${choices.web === "auto" ? "cached" : "disabled"}"`,
  ];
  if (choices.edit === "auto") lines.push("", "[sandbox_workspace_write]", "network_access = false");
  return lines.join("\n");
}

/** Codex の設定では、選んだとおりにならない所。 */
export function codexGaps(choices: Choices): string[] {
  const gaps: string[] = [];
  if (choices.edit === "auto") {
    gaps.push("フォルダの中のファイルは、聞かずに消せます。大事なフォルダは先に控えを取ってください。");
  }
  gaps.push("秘密のファイルを読むのは止まりません。作業するフォルダに置かないでください。");
  if (choices.web === "ask") gaps.push("Web検索には「毎回聞く」がないため、使わない設定にしました。");
  const denied = areas.filter(({ id }) => (id === "install" || id === "publish") && choices[id] === "deny");
  if (denied.length > 0) {
    gaps.push(`「${denied.map(({ label }) => label).join("」「")}」は、禁止ではなく確認になります。聞かれたら断ってください。`);
  }
  if (choices.edit === "auto") {
    gaps.push("Windowsで隔離機能（サンドボックス）が使えないと、読むだけになり、ファイルを直せないことがあります。");
  }
  return gaps;
}
