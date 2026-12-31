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
for (const excluded of ["/newsletter", "/media", "/legal", "/experiments"]) {
  requireCondition(
    !sitemapSource.includes(`"${excluded}":`),
    "SITEMAP_NOINDEX_ROUTE",
    excluded,
  );
}

const publicSourceFiles = walk(path.join(root, "src")).filter((file) =>
  /\.(?:ts|tsx|js|jsx|json|md|mdx|html|css)$/.test(file),
);
const publicSource = publicSourceFiles.filter((file) => /\.(?:ts|tsx|js|jsx)$/.test(file))
  .map((file) => fs.readFileSync(file, "utf8")).join("\n");
const nottaDataPath = "src/data/nottaAd.ts";
const nottaPlacementPath = "src/app/ai-use-cases/[slug]/page.tsx";
const nottaData = read(nottaDataPath).replaceAll("\r\n", "\n");
const nottaPage = "ai-use-cases/meeting-notes-to-minutes";
const nottaDisclosure = nottaData.match(/disclosure: "([^"]+)"/)?.[1] ?? "";
const nottaCreative = nottaData.match(/html: `([^`]+)`/)?.[1] ?? "";
const sha256 = (text) => createHash("sha256").update(text).digest("hex");
const affiliatePolicy = read("docs/contract/traffic-affiliate-growth-v1/AFFILIATE_OPERATING_POLICY.md");
// Pin the reviewed placement independently of the editable data.
requireCondition(
  sha256(nottaData) === "e3370622f4c4002a7d00302fef6189154a060ab4ad613551272c71bf1e6e84d7" &&
    sha256(nottaCreative) === "734a4cfc033b569ba2f352261e15fc1c1c9a775e3265e32af147266bf7c0852b" &&
    sha256(nottaDisclosure) === "3bb3b51c839d0b6d0b6d591482f5472792f377d301e8f573df5ba19c41c3d005" &&
    sha256(read(nottaPlacementPath).replaceAll("\r\n", "\n")) ===
      "7b41c7514c8d79d548e1b2460f8ef36894fd39adafdc8b9c626803af22f7ce90" &&
    affiliatePolicy.includes(`The approved placement applies only to \`/${nottaPage}\`.`) &&
    affiliatePolicy.includes('material 005 HTML, including `rel="nofollow"`'),
  "NOTTA_APPROVED_SOURCE",
  "approved page, disclosure or creative changed",
);
const a8Material = /\b(?:[a-z0-9-]+\.)+a8\.net\b|\/\/a8\.net\b|\ba8mat\b|s00000024524001/i;
const otherSources = publicSourceFiles
  .filter((file) => file !== path.join(root, nottaDataPath))
  .map((file) => fs.readFileSync(file, "utf8"))
  .join("\n");
const usesNottaDataOutsidePlacement = publicSourceFiles.some((file) =>
  file !== path.join(root, nottaDataPath) && file !== path.join(root, nottaPlacementPath) &&
  /\bnottaAd\b/.test(fs.readFileSync(file, "utf8")),
);
requireCondition(
  !a8Material.test(otherSources) &&
    !otherSources.includes(nottaDisclosure) && !usesNottaDataOutsidePlacement,
  "PREAPPROVAL_AFFILIATE_EXPOSURE",
  "Notta source outside the approved placement",
);
for (const forbidden of [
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
const englishPages = ["/en", "/en/ai-company", "/en/commission", "/en/products", "/en/products/source-check-demo", "/en/tools/ai-approval", "/en/tools/game-text-check", "/en/works", "/en/works/yorube"];
const englishLocations = [...builtSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => match[1]).filter((url) => url.startsWith(canonicalOrigin + "/en"));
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
const staticPages = JSON.parse(read("src/data/staticPages.json"));
requireCondition(englishLocations.length === englishPages.length, "SITEMAP_EN_COUNT", `expected ${englishPages.length} English routes`);
for (const route of englishPages) {
  const url = canonicalOrigin + route;
  requireCondition(sitemapSource.includes('"' + route + '":') && englishLocations.includes(url), "SITEMAP_EN_ROUTE", route);
  const html = read(staticPages[route] ? "public" + staticPages[route] : ".next/server/app" + route + ".html");
  // The production runner has no npm install. Parse attributes independently of order and quoting.
  const canonicalLinks = [];
  let blockedByMeta = false;
  const markup = html.replace(/<!--[\s\S]*?-->|<(script|style|title|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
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
  requireCondition(validCanonical, "EN_CANONICAL", route);
  requireCondition(!blockedByMeta, "EN_INDEXABLE", route);
}
for (const excluded of ["/newsletter", "/media", "/legal", "/experiments"]) {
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
const legalText = "現時点では正式な法務文書ではありません。アクセス解析は利用中です。ElevenLabsの解説記事と、Nottaを案内する議事録の記事では、記事冒頭とリンク直前に広告であることを表示しています。議事録の記事にはA8.netの広告リンクと計測画像があります。商品販売、新たな広告リンク、メルマガ、フォーム連携は、人間が必要な文書を承認するまで開始しません。";
const legalA8Ja = "A8.netの広告計測: 議事録の記事を開くと、広告の計測画像を読み込むために閲覧者のブラウザがA8.netへ接続します。広告リンクを開いた場合もA8.netへ接続します。その際、IPアドレスなどの通信に伴う情報がA8.netに伝わります。";
const legalA8En = "A8.net ad measurement: When you open the meeting-notes article, your browser contacts A8.net to load the ad measurement image. Opening the ad link also contacts A8.net. A8.net receives request information such as your IP address.";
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
    [legalText, legalA8Ja, legalA8En].every((text) => count(read("src/app/legal/page.tsx"), text) === 1),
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
const nottaHtml = nottaPage + ".html";
const nottaPayloads = new Set([
  nottaPage + ".rsc",
  nottaPage + ".segments/_full.segment.rsc",
  nottaPage + ".segments/ai-use-cases/$d$slug/__PAGE__.segment.rsc",
]);
const nottaLink = nottaCreative.match(/href="([^"]+)"/)?.[1];
const nottaPixel = nottaCreative.match(/src="([^"]+)"/)?.[1];
checkExposure(nottaLink && nottaPixel, "missing approved Notta destinations");
const foundNottaOutput = new Set();
const serializedNottaCreative = JSON.stringify(nottaCreative);
for (const file of buildFiles.filter((p) => /\.(?:html|rsc|body)$/.test(p))) {
  const key = path.relative(builtApp, file).split(path.sep).join("/");
  const text = fs.readFileSync(file, "utf8");
  const nottaCopies = key === nottaHtml ? 2 : nottaPayloads.has(key) ? 1 : 0;
  checkExposure(
    count(text, nottaLink) === nottaCopies &&
      count(text, nottaPixel) === nottaCopies &&
      count(text, nottaDisclosure) === nottaCopies * 2 &&
      !a8Material.test(text.replaceAll(nottaLink, "").replaceAll(nottaPixel, "")),
    "Notta destinations or disclosure in " + key,
  );
  if (nottaCopies) {
    const flight = key === nottaHtml
      ? [...text.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)]
        .map((match) => JSON.parse(match[1])).join("")
      : text;
    checkExposure(count(flight, serializedNottaCreative) === 1, "Notta creative changed in " + key);
    foundNottaOutput.add(key);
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
checkExposure(foundNottaOutput.size === nottaPayloads.size + 1, "missing Notta build outputs");

const { parse } = createRequire(import.meta.url)("next/dist/compiled/node-html-parser");
const document = parse(read(".next/server/app/" + pageHtml));
const main = document.querySelector("main");
const ad = main?.querySelector('aside[aria-label="紹介リンク"]');
const intro = main?.querySelector("header > h1")?.nextElementSibling;
const sponsor = ad?.querySelector("a");
const lastNotice = sponsor?.previousElementSibling;
const legal = parse(read(".next/server/app/legal.html"));
checkExposure(
  legal.querySelectorAll("p").filter((p) => p.textContent === legalText).length === 1 &&
    [["ja", legalA8Ja], ["en", legalA8En]].every(([lang, text]) =>
      legal.querySelectorAll(`article[lang="${lang}"] li`).filter((li) => li.textContent === text).length === 1,
    ),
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
const hidden = (node) => !node || node.hasAttribute("hidden") ||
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

const renderedNotta = read(".next/server/app/" + nottaHtml);
const nottaDocument = parse(renderedNotta);
const nottaMain = nottaDocument.querySelector("main");
const nottaIntro = nottaMain?.childNodes.find((node) => node.tagName);
const nottaBoxes = nottaMain?.querySelectorAll('aside[aria-labelledby="notta-ad-heading"]');
const nottaBox = nottaBoxes?.[0];
const link = nottaBox?.querySelector("a");
const pixel = nottaBox?.querySelector("img");
const immediateNotice = link?.parentNode?.previousElementSibling;
const isNottaNotice = (node) => node?.tagName === "P" &&
  node.querySelector("strong")?.textContent === "広告" &&
  node.textContent.replace(/^広告\s*/, "") === nottaDisclosure;
checkExposure(
  nottaBoxes?.length === 1 && nottaIntro?.tagName === "ASIDE" &&
    isNottaNotice(nottaIntro.querySelector("p")) && isNottaNotice(immediateNotice) &&
    nottaDocument.querySelectorAll("p").filter(isNottaNotice).length === 2 &&
    ![nottaMain, nottaIntro, nottaIntro.querySelector("p"), nottaBox, immediateNotice, link].some(hidden) &&
    link?.getAttribute("href") === nottaLink && link.getAttribute("rel") === "nofollow" &&
    pixel?.getAttribute("src") === nottaPixel && pixel.getAttribute("width") === "1" &&
    pixel.getAttribute("height") === "1" && pixel.getAttribute("alt") === "" &&
    link.parentNode === pixel.parentNode &&
    link.parentNode.childNodes.filter((node) => node.tagName).map((node) => node.tagName).join(",") === "A,IMG" &&
    count(renderedNotta, nottaCreative) === 1,
  "Notta creative and visible disclosures in the approved article",
);

console.log(
  JSON.stringify({
    finalStatus: "GROWTH_SAFETY_VALIDATED",
    publishedUseCaseCount: publishedCount,
    plannedUseCaseCount: plannedCount,
    sitemapUseCaseCount: sitemapUseCases.size,
    canonicalOrigin,
    liveAffiliateLinks: 2,
    approvedNottaPlacements: 1,
    publicNottaReviews: 0,
  }),
);
