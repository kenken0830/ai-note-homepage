import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";
import { publishedContentAssets } from "@/data/contentAssets";
import { publishedExperiments } from "@/data/experiments";

/**
 * Static route priority and change frequency map.
 * Higher priority for entry routes (/, /start, /ai-use-cases) and
 * lower for legal/preparation pages.
 */
const ROUTE_CONFIG: Record<
  string,
  { priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }
> = {
  "": { priority: 1.0, changeFrequency: "weekly" },
  "/start": { priority: 0.9, changeFrequency: "monthly" },
  "/ai-use-cases": { priority: 0.9, changeFrequency: "weekly" },
  "/free": { priority: 0.8, changeFrequency: "monthly" },
  "/library": { priority: 0.8, changeFrequency: "weekly" },
  "/guides": { priority: 0.7, changeFrequency: "monthly" },
  "/tools": { priority: 0.9, changeFrequency: "weekly" },
  "/tools/elevenlabs": { priority: 0.5, changeFrequency: "monthly" },
  "/tools/product-photo": { priority: 0.7, changeFrequency: "monthly" },
  "/tools/card-check": { priority: 0.7, changeFrequency: "monthly" },
  "/tools/meshy": { priority: 0.5, changeFrequency: "monthly" },
  "/tools/statistics-formula": { priority: 0.5, changeFrequency: "monthly" },
  "/tools/ai-approval": { priority: 0.7, changeFrequency: "monthly" },
  "/tools/game-text-check": { priority: 0.7, changeFrequency: "monthly" },
  "/tools/payment-check": { priority: 0.5, changeFrequency: "monthly" },
  "/prompts": { priority: 0.7, changeFrequency: "monthly" },
  "/workflows": { priority: 0.7, changeFrequency: "monthly" },
  "/updates": { priority: 0.6, changeFrequency: "weekly" },
  "/products": { priority: 0.5, changeFrequency: "monthly" },
  "/products/bid-list-sample": { priority: 0.6, changeFrequency: "monthly" },
  "/products/source-check-sample": { priority: 0.6, changeFrequency: "monthly" },
  "/products/source-check-kit": { priority: 0.7, changeFrequency: "monthly" },
  "/products/source-check-demo": { priority: 0.7, changeFrequency: "monthly" },
  "/for-work": { priority: 0.7, changeFrequency: "monthly" },
  "/en/products": { priority: 0.7, changeFrequency: "monthly" },
  "/en/products/source-check-demo": { priority: 0.7, changeFrequency: "monthly" },
  "/en": { priority: 0.8, changeFrequency: "weekly" },
  "/en/tools/ai-approval": { priority: 0.7, changeFrequency: "monthly" },
  "/en/tools/game-text-check": { priority: 0.7, changeFrequency: "monthly" },
  "/en/commission": { priority: 0.7, changeFrequency: "monthly" },
  "/ai-company": { priority: 0.8, changeFrequency: "weekly" },
  "/en/ai-company": { priority: 0.8, changeFrequency: "weekly" },
  "/en/tools/product-photo": { priority: 0.7, changeFrequency: "monthly" },
  "/en/tools/card-check": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/pump-whale": { priority: 0.7, changeFrequency: "monthly" },
  "/play/pump-whale": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/wind-hamster": { priority: 0.7, changeFrequency: "monthly" },
  "/play/wind-hamster": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/island-flags": { priority: 0.7, changeFrequency: "monthly" },
  "/play/island-flags": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/alpaca-loom": { priority: 0.7, changeFrequency: "monthly" },
  "/play/alpaca-loom": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/dragon-scales": { priority: 0.7, changeFrequency: "monthly" },
  "/play/dragon-scales": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/beat-buddies": { priority: 0.7, changeFrequency: "monthly" },
  "/play/beat-buddies": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/prism-flutter": { priority: 0.7, changeFrequency: "monthly" },
  "/play/prism-flutter": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/tongue-trail": { priority: 0.7, changeFrequency: "monthly" },
  "/play/tongue-trail": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/shadow-snack": { priority: 0.7, changeFrequency: "monthly" },
  "/play/shadow-snack": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/hippo-relay": { priority: 0.7, changeFrequency: "monthly" },
  "/play/hippo-relay": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/pie-pals": { priority: 0.7, changeFrequency: "monthly" },
  "/play/pie-pals": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/twin-freight": { priority: 0.7, changeFrequency: "monthly" },
  "/play/twin-freight": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/moon-bunny": { priority: 0.7, changeFrequency: "monthly" },
  "/play/moon-bunny": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/bird-balance": { priority: 0.7, changeFrequency: "monthly" },
  "/play/bird-balance": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/moth-rain": { priority: 0.7, changeFrequency: "monthly" },
  "/play/moth-rain": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/duck-dock": { priority: 0.7, changeFrequency: "monthly" },
  "/play/duck-dock": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/planet-spool": { priority: 0.7, changeFrequency: "monthly" },
  "/play/planet-spool": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/moon-to-sun": { priority: 0.7, changeFrequency: "monthly" },
  "/play/moon-to-sun": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/battery-skate": { priority: 0.7, changeFrequency: "monthly" },
  "/play/battery-skate": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/snow-cat-snap": { priority: 0.7, changeFrequency: "monthly" },
  "/play/snow-cat-snap": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/crab-leap": { priority: 0.7, changeFrequency: "monthly" },
  "/play/crab-leap": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/puff-brake": { priority: 0.7, changeFrequency: "monthly" },
  "/play/puff-brake": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/wing-twins": { priority: 0.7, changeFrequency: "monthly" },
  "/play/wing-twins": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/panda-pocket": { priority: 0.7, changeFrequency: "monthly" },
  "/play/panda-pocket": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/thunder-laundry": { priority: 0.7, changeFrequency: "monthly" },
  "/play/thunder-laundry": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/giraffe-bridge": { priority: 0.7, changeFrequency: "monthly" },
  "/play/giraffe-bridge": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/snow-drop": { priority: 0.7, changeFrequency: "monthly" },
  "/play/snow-drop": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/sudsy-paws": { priority: 0.7, changeFrequency: "monthly" },
  "/play/sudsy-paws": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/sock-snap": { priority: 0.7, changeFrequency: "monthly" },
  "/play/sock-snap": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/spot-the-odd-trunk": { priority: 0.7, changeFrequency: "monthly" },
  "/play/spot-the-odd-trunk": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/carry-chairs-quietly": { priority: 0.7, changeFrequency: "monthly" },
  "/play/carry-chairs-quietly": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/fox-hat-bluff": { priority: 0.7, changeFrequency: "monthly" },
  "/play/fox-hat-bluff": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/rice-ball-roll": { priority: 0.7, changeFrequency: "monthly" },
  "/play/rice-ball-roll": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/pop-the-flock": { priority: 0.7, changeFrequency: "monthly" },
  "/play/pop-the-flock": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/star-fishing": { priority: 0.7, changeFrequency: "monthly" },
  "/play/star-fishing": { priority: 0.7, changeFrequency: "monthly" },
  "/en/tools/input-lab": { priority: 0.7, changeFrequency: "monthly" },
  "/tools/input-lab": { priority: 0.7, changeFrequency: "monthly" },
  "/tools/otoawase": { priority: 0.7, changeFrequency: "monthly" },
  "/en/what-if": { priority: 0.8, changeFrequency: "monthly" },
  "/en/what-if/ocean-drain": { priority: 0.7, changeFrequency: "monthly" },
  "/en/what-if/paper-moon": { priority: 0.7, changeFrequency: "monthly" },
  "/en/what-if/watermelon-sun": { priority: 0.7, changeFrequency: "monthly" },
  "/en/play/gold-knot": { priority: 0.7, changeFrequency: "monthly" },
  "/en/tools/draft-check": { priority: 0.7, changeFrequency: "monthly" },
  "/tools/draft-check": { priority: 0.7, changeFrequency: "monthly" },
  "/print/ota-shogakukin": { priority: 0.6, changeFrequency: "monthly" },
  "/en/works": { priority: 0.8, changeFrequency: "weekly" },
  "/en/works/street-walks": { priority: 0.8, changeFrequency: "monthly" },
  "/works/street-walks": { priority: 0.8, changeFrequency: "monthly" },
  "/en/works/yorube": { priority: 0.8, changeFrequency: "weekly" },
  "/works/yorube": {priority:0.8,changeFrequency:"weekly"},
  "/tools?lang=en": {priority:0.8,changeFrequency:"weekly"},
  "/works": { priority: 0.5, changeFrequency: "monthly" },
  "/sites": { priority: 0.7, changeFrequency: "monthly" },
  "/commission": { priority: 0.7, changeFrequency: "monthly" },
  "/about": { priority: 0.4, changeFrequency: "yearly" },
};

const ROUTES = Object.keys(ROUTE_CONFIG);

function parseDate(dateStr: string | undefined): Date | undefined {
  if (!dateStr) return undefined;
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? undefined : d;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (siteConfig.siteUrl ?? siteConfig.fallbackSiteUrl).replace(
    /\/$/,
    "",
  );
  // 静的ルート: 配列順序を保ったまま
  const staticRoutes: MetadataRoute.Sitemap = ROUTES.map((route) => {
    const cfg = ROUTE_CONFIG[route];
    return {
      url: `${baseUrl}${route}`,
      changeFrequency: cfg.changeFrequency,
      priority: cfg.priority,
    };
  });

  // ユースケース詳細: 各ユースケースに紐づく ContentAsset の最新公開日を lastModified に
  const useCaseRoutes: MetadataRoute.Sitemap = publishedAiUseCases.map(
    (useCase) => {
      const relatedAssets = publishedContentAssets.filter(
        (asset) =>
          asset.topicSlug === useCase.slug &&
          asset.status === "published" &&
          asset.publishedAt,
      );
      const latestRelated = relatedAssets.reduce<Date | undefined>((acc, asset) => {
        const d = parseDate(asset.publishedAt);
        if (d && (!acc || d > acc)) return d;
        return acc;
      }, undefined);
      return {
        url: `${baseUrl}/ai-use-cases/${useCase.slug}`,
        ...(latestRelated ? { lastModified: latestRelated } : {}),
        changeFrequency: "monthly",
        priority: 0.7,
      };
    },
  );

  // ContentAsset の内部リンク先(/ で始まるもの)を sitemap に追加
  const internalAssetRoutes: MetadataRoute.Sitemap = publishedContentAssets
    .filter(
      (asset) =>
        typeof asset.url === "string" &&
        asset.url.startsWith("/") &&
        !asset.url.startsWith("/ai-use-cases/"),
    )
    .map((asset) => ({
      url: `${baseUrl}${asset.url}`,
      ...(parseDate(asset.publishedAt)
        ? { lastModified: parseDate(asset.publishedAt) }
        : {}),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

  // 独自実験ページ: 各実験の conductedAt を lastModified に
  const experimentRoutes: MetadataRoute.Sitemap = publishedExperiments.map(
    (exp) => ({
      url: `${baseUrl}/experiments/${exp.slug}`,
      ...(parseDate(exp.publishedAt ?? exp.conductedAt)
        ? { lastModified: parseDate(exp.publishedAt ?? exp.conductedAt) }
        : {}),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }),
  );

  // 重複 URL を排除(同じ内部ページが複数 ContentAsset に紐づく場合)
  const seenUrls = new Set<string>();
  const all = [
    ...staticRoutes,
    ...useCaseRoutes,
    ...internalAssetRoutes,
    ...experimentRoutes,
  ];
  return all.filter((entry) => {
    if (seenUrls.has(entry.url)) return false;
    seenUrls.add(entry.url);
    return true;
  });
}