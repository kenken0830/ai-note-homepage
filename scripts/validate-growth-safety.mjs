import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const canonicalOrigin = "https://www.ai-compass-journal.com";

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function requireCondition(condition, check, detail) {
  if (!condition) {
    throw new Error(`${check}: ${detail}`);
  }
}

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : [target];
  });
}

const useCaseSource = read("src/data/aiUseCases.ts");
const publishedCount = [...useCaseSource.matchAll(/status:\s*"published"/g)].length;
const plannedCount = [...useCaseSource.matchAll(/status:\s*"planned"/g)].length;
const slugs = [...useCaseSource.matchAll(/\bslug:\s*"([a-z0-9-]+)"/g)].map(
  (match) => match[1],
);
requireCondition(new Set(slugs).size === slugs.length, "DUPLICATE_SLUG", "found");

const siteConfig = read("src/config/site.ts");
requireCondition(
  siteConfig.includes(`const canonicalSiteUrl = "${canonicalOrigin}"`),
  "CANONICAL_ORIGIN",
  "source mismatch",
);
requireCondition(
  siteConfig.includes('parsed.hostname === "note.com"'),
  "NOTE_DESTINATION_GUARD",
  "missing",
);

const homepage = read("src/app/page.tsx");
for (const forbidden of ["Platform Hub", "Funnel Map", "NewsletterCta"]) {
  requireCondition(!homepage.includes(forbidden), "HOMEPAGE_OPERATOR_CONTENT", forbidden);
}
requireCondition(
  homepage.includes("recommendedSlugs") &&
    [...homepage.matchAll(/^\s*"[^"]+",?$/gm)].length >= 5,
  "HOMEPAGE_RECOMMENDED_SET",
  "missing",
);

const jsonLd = read("src/components/JsonLd.tsx");
requireCondition(
  !jsonLd.includes("PT${useCase.timeToTry}") && jsonLd.includes("PT${minutes[1]}M"),
  "HOWTO_TOTAL_TIME",
  "invalid conversion",
);

const ctaButton = read("src/components/CtaButton.tsx");
for (const eventName of ["free_kit_click", "article_cta_click"]) {
  requireCondition(ctaButton.includes(eventName), "CTA_EVENT", eventName);
}
requireCondition(
  !/track\(eventName,\s*\{[^}]*\bhref\b/s.test(ctaButton),
  "CTA_EVENT_DESTINATION",
  "href must not be emitted",
);

const sitemapSource = read("src/app/sitemap.ts");
requireCondition(sitemapSource.includes('"/about"'), "SITEMAP_ABOUT", "missing");
for (const excluded of ["/en", "/newsletter", "/media", "/legal", "/experiments"]) {
  requireCondition(
    !sitemapSource.includes(`"${excluded}":`),
    "SITEMAP_NOINDEX_ROUTE",
    excluded,
  );
}

const publicSourceFiles = walk(path.join(root, "src")).filter((file) =>
  /\.(?:ts|tsx|js|jsx)$/.test(file),
);
const publicSource = publicSourceFiles.map((file) => fs.readFileSync(file, "utf8")).join("\n");
for (const forbidden of [
  /px\.a8\.net/i,
  /s00000024524001/i,
  /\/tools\/notta/i,
  /affiliate_click/i,
]) {
  requireCondition(!forbidden.test(publicSource), "PREAPPROVAL_AFFILIATE_EXPOSURE", forbidden);
}

const buildFiles = walk(path.join(root, ".next", "server", "app"));
const sitemapFile = buildFiles.find((file) => /sitemap\.xml\.body$/.test(file));
const robotsFile = buildFiles.find((file) => /robots\.txt\.body$/.test(file));
requireCondition(Boolean(sitemapFile), "BUILT_SITEMAP", "missing; run npm run build first");
requireCondition(Boolean(robotsFile), "BUILT_ROBOTS", "missing; run npm run build first");

const builtSitemap = fs.readFileSync(sitemapFile, "utf8");
const builtRobots = fs.readFileSync(robotsFile, "utf8");
const sitemapUseCases = new Set(
  [...builtSitemap.matchAll(/\/ai-use-cases\/([a-z0-9-]+)/g)].map(
    (match) => match[1],
  ),
);
const toolGuideSource = fs.existsSync(path.join(root, "src/data/toolGuides.generated.ts"))
  ? read("src/data/toolGuides.generated.ts")
  : "";
const toolGuideSlugs = [...toolGuideSource.matchAll(/"slug":\s*"([a-z0-9-]+)"/g)].map((match) => match[1]);
requireCondition(
  new Set([...slugs, ...toolGuideSlugs]).size === slugs.length + toolGuideSlugs.length,
  "DUPLICATE_TOOL_GUIDE_SLUG",
  "found",
);
const ledgerSlugs = Object.keys(JSON.parse(read("src/data/revenuePublicationLedger.json")).published);
requireCondition(
  sitemapUseCases.size === ledgerSlugs.length && ledgerSlugs.every((slug) => sitemapUseCases.has(slug)),
  "SITEMAP_USE_CASE_LEDGER",
  `missing: ${ledgerSlugs.filter((slug) => !sitemapUseCases.has(slug)).join(", ")} / unexpected: ${[...sitemapUseCases].filter((slug) => !ledgerSlugs.includes(slug)).join(", ")}`,
);
requireCondition(
  !builtSitemap.includes("https://ai-compass-journal.com"),
  "SITEMAP_REDIRECTING_APEX",
  "present",
);
requireCondition(
  builtSitemap.includes(`${canonicalOrigin}/about`),
  "SITEMAP_ABOUT",
  "built entry missing",
);
for (const excluded of ["/en", "/newsletter", "/media", "/legal", "/experiments"]) {
  requireCondition(
    !builtSitemap.includes(`${canonicalOrigin}${excluded}`),
    "SITEMAP_NOINDEX_ROUTE",
    excluded,
  );
}
requireCondition(
  builtRobots.includes(`Host: ${canonicalOrigin}`) &&
    builtRobots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`),
  "ROBOTS_CANONICAL_ORIGIN",
  "mismatch",
);

// H1858 / H1859. Pin the decision independently of the editable article data.
// Check server-rendered HTML as a DOM; Next also serializes the same link for hydration.
const guide = "tools/elevenlabs";
const disclosure = "当サイトはElevenLabsの独立したアフィリエイトです。紹介リンクから有料プランを契約すると、当サイトが紹介料を受け取ることがあります。";
const notice = "広告　" + disclosure;
const legalText = "現時点では正式な法務文書ではありません。アクセス解析は利用中です。ElevenLabsの解説記事には紹介リンクがあり、記事冒頭とリンク直前に広告であることを表示しています。商品販売、広告リンク、メルマガ、フォーム連携は、人間が必要な文書を承認するまで開始しません。";
const review = read("src/data/elevenLabsReview.ts");
const approved = review.match(/referral:\s*\{\s*href:\s*"([^"]+)"/)?.[1] ?? "";
const count = (text, part) => text.split(part).length - 1;
function checkExposure(ok, detail) {
  requireCondition(ok, "BUILT_AFFILIATE_EXPOSURE", detail);
}
checkExposure(
  createHash("sha256").update(approved).digest("hex") === "039d51deeb9a2d3a84b14293922b71faf1a16febab37cc8ac0efcbf0df6d64b2",
  "unapproved destination in source",
);
const host = new URL(approved).hostname;
const pageSource = read("src/app/tools/elevenlabs/page.tsx");
checkExposure(
  count(publicSource.toLowerCase(), host) === 1 &&
    count(publicSource.toLowerCase(), "sponsored") === 1 &&
    count(pageSource, "sponsored") === 1 &&
    count(pageSource, "elevenLabsReview.referral.href") === 1 &&
    count(publicSource, "elevenLabsReview.referral.href") === 1 &&
    count(pageSource, "elevenLabsReview.referral.disclosure") === 2 &&
    count(publicSource, "elevenLabsReview.referral.disclosure") === 2 &&
    count(publicSource, disclosure) === 1 && review.includes(disclosure) &&
    read("src/app/legal/page.tsx").includes(legalText),
  "article data, page or legal notice",
);

const builtApp = path.join(root, ".next", "server", "app");
const pageHtml = guide + ".html";
const approvedRel = "sponsored nofollow noopener noreferrer";
const serializedLink = JSON.stringify({ href: approved, rel: approvedRel }).slice(1, -1);
const payloads = new Set([
  guide + ".rsc",
  guide + ".segments/_full.segment.rsc",
  guide + ".segments/" + guide + "/__PAGE__.segment.rsc",
]);
for (const file of buildFiles.filter((p) => /\.(?:html|rsc|body)$/.test(p))) {
  const key = path.relative(builtApp, file).split(path.sep).join("/");
  const text = fs.readFileSync(file, "utf8");
  for (const forbidden of [/px\.a8\.net/i, /s00000024524001/i]) {
    requireCondition(!forbidden.test(text), "BUILT_AFFILIATE_EXPOSURE", forbidden);
  }
  const copies = key === pageHtml ? 2 : payloads.has(key) ? 1 : 0;
  checkExposure(
    count(text.toLowerCase(), host) === copies &&
      count(text, approved) === copies &&
      count(text.toLowerCase(), "sponsored") === copies &&
      count(text, disclosure) === copies * 2,
    key,
  );
  if (copies) {
    checkExposure(
      count(text.replaceAll('\\"', '"'), serializedLink) === 1,
      "serialized destination or attributes in " + key,
    );
  }
}

const { parse } = createRequire(import.meta.url)("next/dist/compiled/node-html-parser");
const document = parse(read(".next/server/app/" + pageHtml));
const main = document.querySelector("main");
const ad = main?.querySelector('aside[aria-label="紹介リンク"]');
const intro = main?.querySelector("header > h1")?.nextElementSibling;
const sponsor = ad?.querySelector("a");
const lastNotice = sponsor?.previousElementSibling;
const legal = parse(read(".next/server/app/legal.html"));
checkExposure(
  legal.querySelectorAll("p").filter((p) => p.textContent === legalText).length === 1,
  "legal notice",
);
checkExposure(
  ad && main.childNodes.at(-1) === ad &&
    document.querySelectorAll('aside[aria-label="紹介リンク"]').length === 1 &&
    ad.childNodes.length === 2 && sponsor && ad.childNodes[1] === sponsor &&
    sponsor.getAttribute("href") === approved &&
    sponsor.getAttribute("rel") === approvedRel &&
    sponsor.getAttribute("aria-describedby") === "sponsor-info" &&
    sponsor.textContent === "ElevenLabsを開く（紹介リンク）" &&
    document.querySelectorAll("a").filter((a) => a.getAttribute("href") === approved).length === 1,
  "one sponsored destination at end of guide",
);
const hidden = (node) => node.hasAttribute("hidden") ||
  node.getAttribute("aria-hidden") === "true" ||
  /(?:^|\s)(?:hidden|invisible|sr-only|opacity-0)(?:\s|$)/.test(node.getAttribute("class") ?? "") ||
  /(?:display\s*:\s*none|visibility\s*:\s*hidden)/i.test(node.getAttribute("style") ?? "");
checkExposure(
  intro?.tagName === "P" && lastNotice?.tagName === "P" &&
    lastNotice.id === "sponsor-info" &&
    [intro, lastNotice].every((p) => p.textContent === notice) &&
    ![main, intro.parentNode, intro, ad, lastNotice, sponsor].some(hidden) &&
    document.querySelectorAll("p").filter((p) => p.textContent === notice).length === 2,
  "disclosures after heading and before link",
);
for (const [code, label] of [["pricing", "公式の料金表"], ["terms", "公式の商用利用条件"], ["top", "ElevenLabs 公式サイト"]]) {
  const links = main.querySelectorAll('a[href="/go/elevenlabs-official-' + code + '"]');
  checkExposure(
    links.length === 1 && links[0].textContent === label &&
      (code !== "top" || links[0].parentNode === ad.previousElementSibling),
    "counted official link " + code,
  );
}

console.log(
  JSON.stringify({
    finalStatus: "GROWTH_SAFETY_VALIDATED",
    publishedUseCaseCount: publishedCount,
    plannedUseCaseCount: plannedCount,
    sitemapUseCaseCount: sitemapUseCases.size,
    canonicalOrigin,
    liveAffiliateLinks: 1,
    publicNottaReviews: 0,
  }),
);
