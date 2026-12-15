import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const target = fileURLToPath(new URL("../src/data/publishedFeed.generated.json", import.meta.url));
const dayMs = 86_400_000;
const numberOfDays = 90;
const perPlatform = 3;
const jstDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" });
const publicValue = /^(?:public|published|live|published_verified|public_saved)$/i;
const titleMetadata = /[\p{Cc}\p{Cf}]|[<>]|https?:|www\.|@|\b(?:draft|unlisted|pending|internal only|do not publish)\b|(?:下書き|非公開|未公開|社内限定|個人情報|公開前|要承認)|(?:[a-z]:[\\/]|\\\\)|(?:[+＋]?\d[\d ()+－-]{8,}\d)|(?:api[_ -]?key|password|token|secret|パスワード|秘密鍵)\s*[:=：]/iu;
const trackingParam = /^utm_(?:source|medium|campaign|content|term|id)$/;
const videoId = /^[\w-]{11}$/;
const rules = {
  note: {
    line: /^(?:article\.note_(?:free|manga|paid|jitsuroku))$/,
    kind: /^(?:free|manga|paid|note)$/,
    source: /^(?:note\s*公開(?:\s*API|ページ)|note\.com\/life_to_ai の公開)/,
    url: ({ hostname, pathname }) => hostname === "note.com" &&
      /^\/life_to_ai\/n\/n[0-9a-f]{12}$/.test(pathname) && [pathname.split("/").at(-1), pathname],
  },
  medium: {
    line: /^article\.medium$/,
    kind: /^article$/,
    source: /^(?:Medium の自分の RSS|medium\.com\/@bonnyjames0830 の RSS)/i,
    url: ({ hostname, pathname }) => hostname === "medium.com" &&
      /^\/@bonnyjames0830\/[a-z0-9-]+-[0-9a-f]{12}$/.test(pathname) && [pathname.slice(-12), pathname],
  },
  youtube: {
    line: /^video\.life_to_ai(?:_daily)?$/,
    kind: /^(?:long|main|short)$/,
    channel: "Life to AI",
    source: /^YouTube 公開ページ(?:\s*\/|$)/,
    url: ({ hostname, pathname }, params) => {
      const watch = ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(hostname) && pathname === "/watch";
      const pathId = hostname === "youtu.be" ? /^\/([\w-]+)$/.exec(pathname)?.[1] :
        ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(hostname) ?
          /^\/shorts\/([\w-]+)$/.exec(pathname)?.[1] : undefined;
      const id = watch && params.length === 1 && params[0][0] === "v" ? params[0][1] :
        params.length === 0 ? pathId : undefined;
      return id && videoId.test(id) ? [id, `https://www.youtube.com/watch?v=${id}`] : null;
    },
  },
  bluesky: {
    line: /^sns\.bluesky$/,
    kind: /^post$/,
    source: /^SNS(?:デスク|投稿係) posted\.jsonl(?: id=[\w-]+)?$/,
    url: ({ hostname, pathname }) => hostname === "bsky.app" &&
      /^\/profile\/aitoearn\.bsky\.social\/post\/[a-z0-9]{13}$/.test(pathname) &&
      [pathname.split("/").at(-1), pathname],
  },
  booth: {
    line: /^3d\.booth$/,
    kind: /^(?:3d_asset|product)$/,
    source: /^BOOTH 公開ページの控え\(/,
    url: ({ hostname, pathname }) => hostname === "d-studio.booth.pm" &&
      /^\/items\/[1-9]\d{4,11}$/.test(pathname) && [pathname.split("/").at(-1), pathname],
  },
};

function publicUrl(value, platform, rule) {
  if (typeof value !== "string" || !/^https:\/\/[a-z0-9.-]+\//.test(value) ||
      /[\s\\%#]/.test(value)) return null;
  if (!URL.canParse(value)) return null;
  const parsed = new URL(value);
  if (parsed.username || parsed.password || parsed.port) return null;
  const params = [...parsed.searchParams].filter(([key]) => !trackingParam.test(key));
  if (platform !== "youtube" && params.length) return null;
  const match = rule.url(parsed, params);
  if (!match) return null;
  const [id, path] = match;
  return { id: `${platform}:${id}`, url: platform === "youtube" ? path : `${parsed.origin}${path}` };
}

function instant(value) {
  if (typeof value !== "string") return NaN;
  const parts = /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,6})?(?:Z|[+-](?:0\d|1[0-4]):[0-5]\d)$/.exec(value);
  if (!parts) return NaN;
  const calendar = new Date(`${parts[1]}T00:00:00Z`);
  if (!Number.isFinite(+calendar) || calendar.toISOString().slice(0, 10) !== parts[1]) return NaN;
  return Date.parse(value);
}

function nonPublic(row) {
  return ["visibility", "status", "state", "publication_status"].some(
    (key) => key in row && (typeof row[key] !== "string" || !publicValue.test(row[key])),
  ) || ["public", "is_public", "published", "is_published"].some(
    (key) => key in row && row[key] !== true,
  ) || ["draft", "private", "unlisted", "deleted", "is_draft", "is_private"].some(
    (key) => key in row && row[key] !== false,
  );
}

function publicTitle(row) {
  if (typeof row.title !== "string" || titleMetadata.test(row.title)) return "";
  const title = row.title.trim();
  if (Array.from(title).length > 160) return "";
  if (row.platform !== "bluesky") return title;
  const first = /^.*?(?:[。！？]+|[.!?]+(?=\s|$))/u.exec(title)?.[0];
  return first ?? (Array.from(title).length >= 80 ? title.replace(/[、,\s]+$/u, "") + "…" : title);
}

function publicationCoverage(rows, cutoff) {
  const confirmed = new Map();
  for (const row of rows) {
    if (row.platform !== "coverage" || row.kind !== "publication_coverage" ||
      row.scope !== "all_publications" || row.coverage_complete !== true ||
      nonPublic(row) || !Array.isArray(row.work_ids)) continue;
    const checkedAt = instant(row.checked_at);
    if (!(checkedAt <= cutoff) || typeof row.line !== "string" || typeof row.date !== "string") continue;
    for (const id of row.work_ids) {
      if (typeof id !== "string") continue;
      const platform = id.split(":")[0];
      if (!Object.hasOwn(rules, platform) || !rules[platform].line.test(row.line) ||
        !rules[platform].source.test(row.source)) continue;
      const key = JSON.stringify([row.line, row.date, id]);
      confirmed.set(key, Math.max(confirmed.get(key) ?? 0, checkedAt));
    }
  }
  return confirmed;
}

function candidate(row, rule, destination, since, until, coverage) {
  if (!destination || destination.id !== row.id || !rule.line.test(row.line) ||
      !rule.kind.test(row.kind) || (rule.channel && row.channel !== rule.channel)) return null;
  const explicitlyPublic = row.public === true || row.is_public === true ||
    [row.visibility, row.status, row.publication_status].some((value) => publicValue.test(value));
  const publishedAt = instant(row.published_at);
  if (!(publishedAt >= since && publishedAt <= until)) return null;
  const date = jstDate.format(publishedAt);
  if (row.date !== date) return null;
  const verifiedAt = coverage.get(JSON.stringify([row.line, date, row.id]));
  if (!explicitlyPublic && !rule.source.test(row.source) && !(verifiedAt >= publishedAt)) return null;
  const title = publicTitle(row);
  if (!title) return null;
  return { publishedAt, entry: { url: destination.url, title, date, platform: row.platform } };
}

function generate(rows, cutoff) {
  const candidates = new Map();
  const blocked = new Set();
  const coverage = publicationCoverage(rows, cutoff);
  for (const row of rows) {
    if (typeof row.platform !== "string" || !Object.hasOwn(rules, row.platform)) continue;
    const rule = rules[row.platform];
    const dest = publicUrl(row.url, row.platform, rule);
    if (nonPublic(row) || (dest && dest.id !== row.id)) {
      if (typeof row.id === "string") blocked.add(row.id);
      if (dest) blocked.add(dest.id);
      continue;
    }
    const item = candidate(row, rule, dest, cutoff - dayMs * numberOfDays, cutoff, coverage);
    if (!item) continue;
    const prior = candidates.get(row.id);
    if (prior && (prior.publishedAt !== item.publishedAt ||
      JSON.stringify(prior.entry) !== JSON.stringify(item.entry))) blocked.add(row.id);
    candidates.set(row.id, item);
  }
  const counts = new Map();
  return [...candidates]
    .filter(([id]) => !blocked.has(id))
    .map(([, item]) => item)
    .sort((a, b) => b.publishedAt - a.publishedAt ||
      (a.entry.url < b.entry.url ? -1 : Number(a.entry.url > b.entry.url)))
    .flatMap(({ entry }) => {
      const count = counts.get(entry.platform) ?? 0;
      if (count >= perPlatform) return [];
      counts.set(entry.platform, count + 1);
      return [entry];
    });
}

function readRows(text) {
  const rows = [];
  for (const [index, line] of text.replace(/^\uFEFF/, "").split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      throw new Error(`invalid JSONL at line ${index + 1}`);
    }
    if (!row || Array.isArray(row) || typeof row !== "object") {
      throw new Error(`invalid ledger record at line ${index + 1}`);
    }
    rows.push(row);
  }
  if (!rows.length) throw new Error("empty source ledger");
  return rows;
}

function writeIfChanged(path, content) {
  try {
    if (readFileSync(path, "utf8") === content) return false;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const tmp = `${path}.${randomUUID()}.tmp`;
  writeFileSync(tmp, content, { flag: "wx" });
  try {
    renameSync(tmp, path);
  } catch (error) {
    unlinkSync(tmp);
    throw error;
  }
  return true;
}

function selfTest() {
  const time = "2026-12-15T10:00:00+09:00";
  const common = { date: "2026-12-15", published_at: time, title: "AIで作業メモを整理する" };
  const note = { ...common, platform: "note", id: "note:n000000000001", kind: "free",
    line: "article.note_free", source: "note 公開 API(creators/contents)",
    url: "https://note.com/life_to_ai/n/n000000000001", artifacts: ["internal/path"], metrics: { views: 10 } };
  const video = { ...common, platform: "youtube", id: "youtube:Video_00001", kind: "long",
    line: "video.life_to_ai", channel: "Life to AI", source: "YouTube 公開ページ / 公開日",
    url: "https://youtu.be/Video_00001?utm_source=test" };
  const medium = { ...common, platform: "medium", id: "medium:123456789abc", kind: "article",
    line: "article.medium", source: "Medium の自分の RSS", title: "An AI workflow for notes",
    url: "https://medium.com/@bonnyjames0830/an-ai-workflow-123456789abc" };
  const sns = { ...common, platform: "bluesky", id: "bluesky:3n2nphbft4j2q", kind: "post",
    line: "sns.bluesky", source: "SNSデスク posted.jsonl id=BS-01",
    url: "https://bsky.app/profile/aitoearn.bsky.social/post/3n2nphbft4j2q" };
  const shop = { ...common, platform: "booth", id: "booth:9302307", kind: "3d_asset",
    line: "3d.booth", source: "BOOTH 公開ページの控え(items_0833.json)",
    url: "https://d-studio.booth.pm/items/9302307" };
  const run = (rows) => generate(rows, Date.parse(time));
  assert.equal(run([note, video, medium, sns, shop]).length, 5);
  assert.deepEqual(run([note])[0], { url: note.url, title: note.title, date: note.date, platform: "note" });
  assert.equal(run([video, { ...video, url: "https://www.youtube.com/shorts/Video_00001" }]).length, 1);
  assert.equal(run([note, { ...note, visibility: "private", url: undefined }]).length, 0);
  assert.equal(run([note, { ...note, title: "別の公開タイトル" }]).length, 0);
  const variations = [
    { source: "工場から追加(test)" }, { visibility: "unlisted" }, { status: "queued" },
    { is_draft: true }, { published_at: null }, { published_at: "2026-12-15T10:00:01+09:00" },
    { published_at: "2026-11-31T10:00:00+09:00" }, { date: "2026-12-14" },
    { line: "article.note_sumai_data" }, { id: "note:n000000000002" },
    { title: "作業メモ user@example.invalid" }, { title: "社内限定のメモ" },
    { url: "https://editor.note.com/life_to_ai/n/n000000000001" },
    { url: note.url.replace("https", "http") }, { url: note.url + "?token=secret" },
    { url: note.url.replace("note.com", "note.com.evil.invalid") },
    { url: note.url.replace("note.com", "name@note.com") },
    { url: note.url.replace("/life_to_ai/", "/%6cife_to_ai/") },
  ];
  for (const variation of variations) assert.deepEqual(run([{ ...note, ...variation }]), []);
  assert.equal(run([{ ...note, source: undefined, visibility: "public" }]).length, 1);
  const mediumCoverage = { platform: "coverage", kind: "publication_coverage", line: "article.medium",
    scope: "all_publications", coverage_complete: true, source: medium.source, date: common.date,
    checked_at: time, work_ids: [medium.id] };
  const mediumWithoutProof = { ...medium, source: "工場から追加(記事工場長)" };
  assert.equal(run([mediumWithoutProof, mediumCoverage]).length, 1);
  for (const changed of [{ coverage_complete: false }, { line: "article.note_free" },
    { work_ids: [note.id] }, { date: "2026-12-14" }, { checked_at: "2026-12-15T09:59:59+09:00" },
    { checked_at: "2026-12-15T10:00:01+09:00" }]) {
    assert.deepEqual(run([mediumWithoutProof, { ...mediumCoverage, ...changed }]), []);
  }
  assert.equal(run([{ ...sns, title: "最初の文です。ここから先が切れてい" }])[0]?.title, "最初の文です。");
  assert.equal(run([{ ...sns, title: "あ".repeat(79) + "、" }])[0]?.title, "あ".repeat(79) + "…");
  assert.deepEqual(run([{ ...video, url: video.url + "&v=Video_00001&v=Video_00002" }]), []);
  assert.deepEqual(run([{ ...shop, url: "https://d-studio.booth.pm/" }]), []);
  assert.deepEqual(run([{ ...sns, url: sns.url.replace("aitoearn.", "other.") }]), []);
  const fourNotes = [1, 2, 3, 4].map((suffix) => ({
    ...note, id: note.id.slice(0, -1) + suffix, url: note.url.slice(0, -1) + suffix,
  }));
  assert.equal(run(fourNotes).length, 3);
  assert.deepEqual(run(fourNotes), run([...fourNotes].reverse()));
  assert.throws(() => readRows('{"ok":true}\n{bad'), /line 2/);
  assert.throws(() => readRows(""), /empty source/);
  console.log("published feed: offline checks passed");
}

function main() {
  const { values } = parseArgs({ options: {
    ledger: { type: "string" }, "as-of": { type: "string" },
    check: { type: "boolean" }, "self-test": { type: "boolean" },
  } });
  if (values["self-test"]) return selfTest();
  if (!values.ledger) throw new Error("specify the approved local works.jsonl with --ledger");
  const cutoff = values["as-of"] === undefined ? Date.now() : instant(values["as-of"]);
  if (!Number.isFinite(cutoff)) throw new Error("--as-of requires an ISO timestamp with an offset");
  const rows = generate(readRows(readFileSync(values.ledger, "utf8")), cutoff);
  const content = JSON.stringify(rows, null, 2) + "\n";
  if (values.check) {
    assert.equal(readFileSync(target, "utf8").replace(/\r\n/g, "\n") === content, true, "published feed differs");
    console.log(`published feed: ${rows.length} entries, check passed`);
  } else {
    console.log(`published feed: ${rows.length} entries, ${writeIfChanged(target, content) ? "updated" : "unchanged"}`);
  }
}

try {
  main();
} catch (error) {
  // Filesystem errors can include local paths. Log the category only.
  console.error(error.code && error.code !== "ERR_ASSERTION" ? `published feed: ${error.code}` : error.message);
  process.exitCode = 1;
}
