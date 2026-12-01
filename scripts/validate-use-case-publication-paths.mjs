import { readFileSync } from "node:fs";

const allowedPaths = new Set([
  "src/data/aiUseCases.ts",
  "src/data/articleBacklog.ts",
  "src/data/updates.ts",
  "src/data/revenuePublicationLedger.json",
]);

// Consume `git status --porcelain -z --no-renames --untracked-files=all`.
const status = readFileSync(0, "utf8");
for (const entry of status.split("\0").filter(Boolean)) {
  const file = entry.slice(3);
  if (!allowedPaths.has(file)) {
    console.error(`ERROR: unexpected publication path: ${JSON.stringify(file)}`);
    process.exitCode = 1;
  }
}
