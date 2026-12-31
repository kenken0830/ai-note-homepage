import fs from "node:fs";
import path from "node:path";

const args = new Map();
for (const raw of process.argv.slice(2)) {
  const [key, ...valueParts] = raw.split("=");
  args.set(key, valueParts.join("="));
}

const baseUrl = (args.get("--base-url") || "https://www.ai-compass-journal.com").replace(/\/$/, "");
const canonicalOrigin = (
  args.get("--canonical-origin") || "https://www.ai-compass-journal.com"
).replace(/\/$/, "");
const expectedSha = args.get("--expected-sha") || "";
const attempts = Number(args.get("--attempts") || 40);
const intervalMs = Number(args.get("--interval-ms") || 15000);
const baseOrigin = new URL(baseUrl).origin;

// Without the expected commit, an older deployment would pass every check below.
if (!/^[0-9a-f]{40}$/.test(expectedSha)) {
  console.error("PRODUCTION_NOT_VERIFIED: --expected-sha=<40 hex commit> is required");
  process.exit(2);
}

const expectedPublishedUseCaseSlugs = new Set([
  "rewrite-friendly-text",
  "ai-tool-principle-map",
  "build-ai-agent-skill-file",
  "choose-minimal-ai-stack",
  "explain-technical-terms",
  "find-routine-automation",
  "make-checklist",
  "make-comparison-table",
  "make-learning-plan",
  "make-prompt-template",
  "make-review-quiz",
  "make-weekly-report",
  "make-weekly-review",
  "meeting-notes-to-minutes",
  "organize-reading-notes",
  "structure-note-article",
  "write-email-reply",
]);

// Tool guides generated from note articles (src/data/toolGuides.generated.ts) are published use cases too.
// Read them from the checked-out source so this list does not need a hand edit for every new guide.
try {
  const generated = fs.readFileSync(
    path.join(process.cwd(), "src/data/toolGuides.generated.ts"),
    "utf8",
  );
  for (const match of generated.matchAll(/"slug":\s*"([a-z0-9-]+)"/g)) {
    expectedPublishedUseCaseSlugs.add(match[1]);
  }
} catch {
  // No generated guides in this checkout: the curated list above is the whole set.
}

const plannedUseCaseSlugs = ["make-todo-list", "summarize-research-notes"];

const nonPublicProductNames = [
  "AIノート運用テンプレート集",
  "AI運用の週次深掘り",
  "仕事効率化プロンプトカード",
  "AIノート技術者向けキット",
  "AI自動化設計テンプレートパック",
];

const internalExposureRules = [
  ["/about", ["main branch", "mainブランチ", "PR経由", "docs/", "src/", "factory_os/"]],
  [
    "/experiments",
    [
      "GitHub Actions",
      "run-experiment",
      "scripts/experiments/",
      "workflow_dispatch",
      "auto-publish-use-case",
      "publish-use-case-detail",
      "intake-homepage-handoff",
      "intake-content-handoff",
    ],
  ],
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function checkError(url, checkId, expected, actual) {
  return new Error(`url=${url} check=${checkId} expected=${expected} actual=${actual}`);
}

async function read(pathOrUrl, { redirect = "follow", checkId = "HTTP_FETCH" } = {}) {
  const url = pathOrUrl.startsWith("http") ? pathOrUrl : `${baseUrl}${pathOrUrl}`;
  try {
    const response = await fetch(url, {
      headers: { "user-agent": "ai-compass-production-verifier" },
      redirect,
    });
    const text = await response.text();
    return { response, text };
  } catch {
    const safeUrl = pathOrUrl.startsWith("http") ? new URL(pathOrUrl).pathname : pathOrUrl;
    throw checkError(safeUrl, checkId, "reachable", "network_error");
  }
}

async function requireStatus(path, expectedStatus, options) {
  const result = await read(path, options);
  if (result.response.status !== expectedStatus) {
    throw checkError(path, options?.checkId || "HTTP_STATUS", expectedStatus, result.response.status);
  }
  return result;
}

function decodeHtmlAttribute(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function extractMainHtml(html, path) {
  const match = html.match(/<main(?:\s[^>]*)?>([\s\S]*?)<\/main>/i);
  if (!match) throw checkError(path, "MAIN_ELEMENT", "present", "missing");
  return match[1];
}

function extractAnchors(html) {
  const anchors = [];
  const anchorPattern = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  for (const match of html.matchAll(anchorPattern)) {
    const attributes = match[1];
    const quotedHref = attributes.match(/\bhref\s*=\s*(["'])(.*?)\1/i);
    const unquotedHref = attributes.match(/\bhref\s*=\s*([^\s>]+)/i);
    const classMatch = attributes.match(/\bclass\s*=\s*(["'])(.*?)\1/i);
    anchors.push({
      href: decodeHtmlAttribute(quotedHref?.[2] ?? unquotedHref?.[1] ?? ""),
      className: classMatch?.[2] ?? "",
    });
  }
  return anchors;
}

function isCtaAnchor(anchor) {
  return anchor.className.includes("inline-flex") && /\bmin-h-(?:11|12)\b/.test(anchor.className);
}

function hrefProblemType(href) {
  const value = href.trim();
  if (!value) return "empty";
  if (value === "#" || value.startsWith("#")) return "hash";
  if (/^javascript:/i.test(value)) return "javascript";
  if (/placeholder|example\.com|\{\{|\}\}|<[^>]+>/i.test(value)) return "placeholder";
  return null;
}

function isExternalProfileTop(href) {
  return (
    /^https?:\/\/note\.com\/[^/?#]+\/?(?:[?#].*)?$/i.test(href) ||
    /^https?:\/\/zenn\.dev\/[^/?#]+\/?(?:[?#].*)?$/i.test(href) ||
    /^https?:\/\/[^/?#]+\.booth\.pm\/?(?:[?#].*)?$/i.test(href)
  );
}

function isAllowedFreeKitHref(href) {
  if (hrefProblemType(href)) return false;
  try {
    const target = new URL(href, baseUrl);
    return (
      target.origin === baseOrigin &&
      (target.pathname === "/free" || target.pathname.startsWith("/free-starter-kit/"))
    );
  } catch {
    return false;
  }
}

async function verifyFreeKitCta(path, html, checkPrefix) {
  const mainHtml = extractMainHtml(html, path);
  const ctaAnchors = extractAnchors(mainHtml).filter(isCtaAnchor);

  for (const anchor of ctaAnchors) {
    if (isExternalProfileTop(anchor.href)) {
      throw checkError(
        path,
        `${checkPrefix}_CTA_HREF`,
        "product_or_internal_route",
        "href_type=external_profile_top",
      );
    }
  }

  const freeKitCtas = ctaAnchors.filter((anchor) => isAllowedFreeKitHref(anchor.href));
  if (freeKitCtas.length < 1) {
    throw checkError(path, `${checkPrefix}_FREE_KIT_CTA`, "count>=1", "count=0");
  }

  const targetUrl = new URL(freeKitCtas[0].href, baseUrl);
  const target = await read(targetUrl.href, { checkId: `${checkPrefix}_CTA_TARGET_FETCH` });
  if (target.response.status !== 200) {
    throw checkError(
      path,
      `${checkPrefix}_CTA_TARGET_STATUS`,
      "200",
      target.response.status,
    );
  }
}

function verifyNoNonPublicProducts(path, html) {
  for (const productName of nonPublicProductNames) {
    if (html.includes(productName)) {
      throw checkError(path, "NON_PUBLIC_PRODUCT_NAME", "absent", "count>=1");
    }
  }
}

function extractUseCaseSlugs(text) {
  return new Set(
    [...text.matchAll(/\/ai-use-cases\/([a-z0-9-]+)/g)].map((match) => match[1]),
  );
}

function verifyPublishedSlugSet(path, actualSlugs, checkPrefix) {
  if (actualSlugs.size !== expectedPublishedUseCaseSlugs.size) {
    throw checkError(
      path,
      `${checkPrefix}_COUNT`,
      expectedPublishedUseCaseSlugs.size,
      actualSlugs.size,
    );
  }
  for (const slug of expectedPublishedUseCaseSlugs) {
    if (!actualSlugs.has(slug)) {
      throw checkError(path, `${checkPrefix}_EXPECTED_SLUG`, "all_present", "missing_count>=1");
    }
  }
  for (const slug of plannedUseCaseSlugs) {
    if (actualSlugs.has(slug)) {
      throw checkError(path, `${checkPrefix}_PLANNED_SLUG`, "absent", "present_count>=1");
    }
  }
}

function verifyNoInternalExposure(path, html, forbiddenValues) {
  const normalized = html.toLowerCase();
  for (const value of forbiddenValues) {
    if (normalized.includes(value.toLowerCase())) {
      throw checkError(path, "INTERNAL_EXPOSURE", "count=0", "count>=1");
    }
  }
}

function verifyCanonicalOrigin(path, html) {
  const match = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!match) {
    throw checkError(path, "CANONICAL_LINK", "present", "missing");
  }
  const actual = new URL(decodeHtmlAttribute(match[1]), baseUrl);
  if (actual.origin !== canonicalOrigin) {
    throw checkError(path, "CANONICAL_ORIGIN", canonicalOrigin, actual.origin);
  }
}

function verifyStructuredDataDurations(path, html) {
  if (/"totalTime"\s*:\s*"PT\d+分"/.test(html)) {
    throw checkError(path, "HOWTO_TOTAL_TIME", "ISO_8601_DURATION", "localized_invalid_value");
  }
}

async function verifyRedirect() {
  const legacyPath = "/ai-use-cases/explain-for-beginners";
  const destinationPath = "/ai-use-cases/rewrite-friendly-text";
  const redirect = await requireStatus(legacyPath, 308, {
    redirect: "manual",
    checkId: "LEGACY_REDIRECT_STATUS",
  });
  const location = redirect.response.headers.get("location");
  if (!location) {
    throw checkError(legacyPath, "LEGACY_REDIRECT_LOCATION", destinationPath, "missing");
  }
  let locationPath;
  try {
    locationPath = new URL(location, baseUrl).pathname;
  } catch {
    throw checkError(legacyPath, "LEGACY_REDIRECT_LOCATION", destinationPath, "invalid");
  }
  if (locationPath !== destinationPath) {
    throw checkError(legacyPath, "LEGACY_REDIRECT_LOCATION", destinationPath, "path_mismatch");
  }
  await requireStatus(legacyPath, 200, { checkId: "LEGACY_REDIRECT_FOLLOW_STATUS" });
}

async function verifyOnce() {
  const status = await requireStatus("/deployment-status", 200, {
    checkId: "DEPLOYMENT_STATUS_HTTP",
  });
  let deployment;
  try {
    deployment = JSON.parse(status.text);
  } catch {
    throw checkError("/deployment-status", "DEPLOYMENT_STATUS_JSON", "valid_json", "invalid_json");
  }
  if (expectedSha && deployment.commitSha !== expectedSha) {
    throw checkError(
      "/deployment-status",
      "DEPLOYMENT_SHA",
      "expected_sha_match",
      "sha_mismatch",
    );
  }

  const homepage = await requireStatus("/", 200, { checkId: "HOMEPAGE_HTTP" });
  verifyCanonicalOrigin("/", homepage.text);
  if (/a8\.net|px\.a8\.net|rel=["'][^"']*sponsored/i.test(homepage.text)) {
    throw checkError("/", "PREAPPROVAL_AFFILIATE_EXPOSURE", "count=0", "count>=1");
  }

  const products = await requireStatus("/products", 200, { checkId: "PRODUCTS_HTTP" });
  verifyNoNonPublicProducts("/products", products.text);
  await verifyFreeKitCta("/products", products.text, "PRODUCTS");

  const meetingPath = "/ai-use-cases/meeting-notes-to-minutes";
  const meeting = await requireStatus(meetingPath, 200, { checkId: "MEETING_USE_CASE_HTTP" });
  verifyCanonicalOrigin(meetingPath, meeting.text);
  verifyStructuredDataDurations(meetingPath, meeting.text);
  verifyNoNonPublicProducts(meetingPath, meeting.text);
  await verifyFreeKitCta(meetingPath, meeting.text, "MEETING_USE_CASE");

  const useCaseIndex = await requireStatus("/ai-use-cases", 200, {
    checkId: "USE_CASE_INDEX_HTTP",
  });
  const publishedUseCaseSlugs = extractUseCaseSlugs(useCaseIndex.text);
  verifyPublishedSlugSet("/ai-use-cases", publishedUseCaseSlugs, "USE_CASE_INDEX");

  await requireStatus("/ai-use-cases/rewrite-friendly-text", 200, {
    checkId: "BEGINNER_USE_CASE_HTTP",
  });
  await verifyRedirect();
  for (const slug of plannedUseCaseSlugs) {
    await requireStatus(`/ai-use-cases/${slug}`, 404, { checkId: "PLANNED_USE_CASE_HTTP" });
  }

  const sitemap = await requireStatus("/sitemap.xml", 200, { checkId: "SITEMAP_HTTP" });
  const sitemapLocations = [
    ...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g),
  ].map((match) => match[1]);
  if (sitemapLocations.some((url) => !url.startsWith(`${canonicalOrigin}/`) && url !== canonicalOrigin)) {
    throw checkError("/sitemap.xml", "SITEMAP_CANONICAL_ORIGIN", canonicalOrigin, "mismatch_count>=1");
  }
  const englishPages = ["/en", "/en/ai-company", "/en/commission", "/en/products", "/en/products/source-check-demo", "/en/tools/ai-approval", "/en/tools/game-text-check", "/en/works", "/en/works/yorube"];
  const englishLocations = sitemapLocations.filter((url) => url.startsWith(canonicalOrigin + "/en"));
  // 画像を端末の中だけで調べる無料の道具
  englishPages.push("/en/tools/product-photo", "/en/tools/card-check");
  // ブラウザで遊べる小さなゲームと、操作のテスト室
  englishPages.push("/en/play/pump-whale");
  englishPages.push("/en/play/wind-hamster");
  englishPages.push("/en/play/island-flags");
  englishPages.push("/en/play/alpaca-loom");
  englishPages.push("/en/play/dragon-scales");
  englishPages.push("/en/play/beat-buddies");
  englishPages.push("/en/play/prism-flutter");
  englishPages.push("/en/play/tongue-trail");
  englishPages.push("/en/play/shadow-snack");
  englishPages.push("/en/play/hippo-relay");
  englishPages.push("/en/play/pie-pals");
  englishPages.push("/en/play/twin-freight");
  englishPages.push("/en/play/moon-bunny");
  englishPages.push("/en/play/bird-balance");
  englishPages.push("/en/play/moth-rain");
  englishPages.push("/en/play/duck-dock");
  englishPages.push("/en/play/planet-spool");
  englishPages.push("/en/play/moon-to-sun");
  englishPages.push("/en/play/battery-skate");
  englishPages.push("/en/play/snow-cat-snap");
  englishPages.push("/en/play/crab-leap");
  englishPages.push("/en/play/puff-brake");
  englishPages.push("/en/play/wing-twins");
  englishPages.push("/en/play/panda-pocket");
  englishPages.push("/en/play/thunder-laundry");
  englishPages.push("/en/play/giraffe-bridge");
  englishPages.push("/en/play/snow-drop");
  englishPages.push("/en/play/sudsy-paws");
  englishPages.push("/en/play/sock-snap");
  englishPages.push("/en/play/spot-the-odd-trunk");
  englishPages.push("/en/play/carry-chairs-quietly");
  englishPages.push("/en/play/fox-hat-bluff", "/en/play/rice-ball-roll", "/en/play/pop-the-flock", "/en/play/star-fishing", "/en/tools/input-lab");
  // ブラウザで歩ける4つの街
  englishPages.push("/en/works/street-walks");
  // public に置いた1枚もののページ
  englishPages.push("/en/what-if", "/en/what-if/ocean-drain", "/en/what-if/paper-moon", "/en/what-if/watermelon-sun", "/en/play/gold-knot", "/en/tools/draft-check");
  if (englishLocations.length !== englishPages.length) {
    throw checkError("/sitemap.xml", "SITEMAP_EN_COUNT", englishPages.length, englishLocations.length);
  }
  for (const route of englishPages) {
    const url = canonicalOrigin + route;
    if (!englishLocations.includes(url)) {
      throw checkError("/sitemap.xml", "SITEMAP_EN_ROUTE", route, "missing");
    }
    const page = await requireStatus(route, 200, { redirect: "manual", checkId: "EN_HTTP" });
    // The production runner has no npm install. Parse attributes independently of order and quoting.
    const canonicalLinks = [];
    let blockedByMeta = false;
    const markup = page.text.replace(/<!--[\s\S]*?-->|<(script|style|title|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
    for (const tag of markup.matchAll(/<(link|meta)\b((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)) {
      const attrs = new Map();
      for (const attr of tag[2].matchAll(/([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+)))?/g)) {
        const key = attr[1].toLowerCase();
        if (!attrs.has(key)) attrs.set(key, attr[2] ?? attr[3] ?? attr[4] ?? "");
      }
      if (tag[1].toLowerCase() === "link") {
        if (attrs.get("rel")?.toLowerCase().split(/\s+/).includes("canonical")) {
          canonicalLinks.push(attrs.get("href"));
        }
      } else if (/^(robots|googlebot)$/i.test(attrs.get("name")?.trim() ?? "") &&
                 /(?:^|[\s,])(?:noindex|none)(?=$|[\s,])/i.test(attrs.get("content") ?? "")) {
        blockedByMeta = true;
      }
    }
    const validCanonical = canonicalLinks.length === 1 && canonicalLinks[0] === url;
    if (!validCanonical) {
      throw checkError(route, "EN_CANONICAL", url, "missing, duplicate or incorrect");
    }
    if (blockedByMeta ||
        /\b(?:noindex|none)\b/i.test(page.response.headers.get("x-robots-tag") || "")) {
      throw checkError(route, "EN_INDEXABLE", "indexable", "noindex");
    }
  }
  for (const excludedPath of ["/newsletter", "/media", "/legal", "/experiments"]) {
    if (sitemapLocations.includes(`${canonicalOrigin}${excludedPath}`)) {
      throw checkError("/sitemap.xml", "SITEMAP_NONINDEX_ROUTE", "absent", excludedPath);
    }
  }
  const sitemapUseCaseSlugs = extractUseCaseSlugs(sitemap.text);
  verifyPublishedSlugSet("/sitemap.xml", sitemapUseCaseSlugs, "SITEMAP");
  if (sitemapUseCaseSlugs.has("explain-for-beginners")) {
    throw checkError("/sitemap.xml", "SITEMAP_LEGACY_SLUG", "absent", "present_count=1");
  }

  const robots = await requireStatus("/robots.txt", 200, { checkId: "ROBOTS_HTTP" });
  if (
    !robots.text.includes(`Host: ${canonicalOrigin}`) ||
    !robots.text.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`)
  ) {
    throw checkError("/robots.txt", "ROBOTS_CANONICAL_ORIGIN", canonicalOrigin, "mismatch");
  }

  const about = await requireStatus("/about", 200, { checkId: "ABOUT_HTTP" });
  if (!about.text.includes("https://note.com/life_to_ai")) {
    throw checkError("/about", "NOTE_DESTINATION", "note.com/life_to_ai", "missing_or_misconfigured");
  }

  for (const [path, forbiddenValues] of internalExposureRules) {
    const result = await requireStatus(path, 200, { checkId: "INTERNAL_PAGE_HTTP" });
    verifyNoInternalExposure(path, result.text, forbiddenValues);
  }

  return {
    ...deployment,
    publishedUseCaseCount: publishedUseCaseSlugs.size,
    sitemapUseCaseCount: sitemapUseCaseSlugs.size,
    plannedExposureCount: 0,
    nonPublicProductExposureCount: 0,
    freeKitCtaValid: true,
    internalExposureCount: 0,
  };
}

let lastError;
for (let attempt = 1; attempt <= attempts; attempt += 1) {
  try {
    const deployment = await verifyOnce();
    console.log(JSON.stringify({ finalStatus: "PRODUCTION_VERIFIED", baseUrl, ...deployment }));
    process.exit(0);
  } catch (error) {
    lastError = error;
    console.log(`attempt ${attempt}/${attempts}: ${error.message}`);
    if (attempt < attempts) await sleep(intervalMs);
  }
}

console.error(`PRODUCTION_VERIFY_FAILED: ${lastError?.message || "unknown error"}`);
process.exit(1);
