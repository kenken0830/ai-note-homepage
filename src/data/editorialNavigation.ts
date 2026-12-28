export const editorialDestinations = {
  start: {
    href: "/start", ja: "はじめての方へ", en: "Start here",
    description: "手順を読み、無料キットでAI活用を試す。",
  },
  tools: {
    href: "/tools", ja: "AIツール比較", en: "Compare tools",
    description: "業務自動化・音声・動画など、11分野の選び方を調べる。",
  },
  products: {
    href: "/products", ja: "商品", en: "Products",
    description: "入札準備表、記事の校正キット、3D素材、無料キットを探す。",
  },
  works: {
    href: "/works", ja: "作品と販売先", en: "Works",
    description: "記事、作品、3D素材の公開先と販売先を見る。",
  },
  consulting: {
    href: "/consulting", ja: "ご依頼", en: "Commission inquiries",
    description: "映像と3DCGの制作と、個別相談の受付状況を確認する。",
  },
  commission: {
    href: "/commission", ja: "制作のご依頼", en: "Commissions",
    description: "お店のCM、商品の3DCG動画、曲のMVを頼む。",
  },
  sites: {
    href: "/sites", ja: "調べて作ったサイト", en: "Research sites",
    description: "補助金、粗大ごみ、退去費用など、公式の資料を比べた7つのサイトを見る。",
  },
  media: {
    href: "/media", ja: "メディア", en: "Media",
    description: "運営する読み物と動画チャンネルを探す。",
  },
  updates: {
    href: "/updates", ja: "更新情報", en: "Updates",
    description: "新着記事とサイトの更新を確認する。",
  },
  cases: {
    href: "/ai-use-cases", ja: "仕事別の手順", en: "Guides",
    description: "会議メモ、メール返信、週報など、仕事別の手順とプロンプトを探す。",
  },
  free: { href: "/free", ja: "無料キット", en: "Free kit", description: "" },
} as const;

export type EditorialDestination = keyof typeof editorialDestinations;

export const mainDestinations = ["cases", "tools", "works", "commission", "products", "start"] as const;
export const footerDestinations = [...mainDestinations, "media", "updates"] as const;

export const footerReferences = [
  { href: "/workflows", ja: "ワークフロー", en: "Workflows" },
  { href: "/guides", ja: "ガイド", en: "Topic guides" },
  { href: "/prompts", ja: "プロンプト", en: "Prompts" },
  { href: "/library", ja: "記事一覧", en: "Library" },
  { href: "/about", ja: "運営・編集・広告の方針", en: "About, editorial & advertising policy" },
  { href: "/legal", ja: "法務・ポリシー", en: "Legal & policies" },
] as const;

// フッターの見出しつきリンク。項目は editorialDestinations と footerReferences から引く。
export const footerGroups = [
  { id: "find", ja: "探す", en: "Find", destinations: ["cases", "tools", "start"], references: ["/library"] },
  { id: "read", ja: "読む・使う", en: "Read & use", destinations: ["updates"], references: ["/guides", "/prompts", "/workflows"] },
  { id: "site", ja: "このサイト", en: "This site", destinations: ["works", "sites", "commission", "products", "media"], references: ["/about", "/legal"] },
] as const satisfies readonly {
  id: string;
  ja: string;
  en: string;
  destinations: readonly EditorialDestination[];
  references: readonly (typeof footerReferences)[number]["href"][];
}[];

// 英語版が別の住所にあるページ
export const englishHrefs: Partial<Record<EditorialDestination, string>> = {
  works: "/en/works",
  commission: "/en/commission",
  products: "/en/products",
};

// 日本語版だけにあるページ（英語表示のときに「日本語」と添える）
export const japaneseOnly = (purpose: EditorialDestination) => purpose !== "tools" && !(purpose in englishHrefs);

export function editorialLocale(pathname: string, queryLanguage: string | null) {
  const onTools = pathname === "/tools";
  // /d-studio は本文がすべて英語のため、ヘッダーとフッターも英語にする。
  const language = /^\/(?:en|d-studio)(?:\/|$)/.test(pathname) || (onTools && queryLanguage === "en") ? "en" : "ja";
  // 画像を端末の中だけで調べる無料の道具は、同じ道具の別の言葉のページへ行き来する。
  if (/^\/(en\/)?tools\/(product-photo|card-check)$/.test(pathname)) {
    return language === "en"
      ? ({ language, home: "/en", tools: "/tools?lang=en", switchTo: pathname.slice(3) } as const)
      : ({ language, home: "/", tools: "/tools", switchTo: `/en${pathname}` } as const);
  }
  return {
    language,
    home: language === "en" ? "/en" : "/",
    tools: language === "en" ? "/tools?lang=en" : "/tools",
    switchTo: /^\/(en\/)?(works(\/|$)|commission$|products(\/source-check-demo)?$|ai-company$|tools\/(ai-approval|game-text-check)$)/.test(pathname) ? (language==="en"?pathname.slice(3):"/en"+pathname) : onTools ? (language === "en" ? "/tools" : "/tools?lang=en") : (language === "en" ? "/" : "/en"),
  } as const;
}
