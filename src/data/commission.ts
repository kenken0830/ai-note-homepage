import { siteConfig } from "@/config/site";

export type CommissionService = "cm" | "3d" | "mv" | "other";

type Ask = { label: string; example: string; required?: boolean };

export const commissionServices: readonly {
  id: CommissionService;
  label: string;
  price?: string;
  /** ココナラの出品ページ。公開されたらここにURLを入れると、送り先がココナラに替わる */
  listingUrl?: string;
  asks: readonly Ask[];
}[] = [
  {
    id: "cm",
    label: "お店の15秒CM",
    price: "12,000円",
    asks: [
      { label: "お店の種類と、見せたいもの一つ", example: "和カフェの季節の抹茶", required: true },
      { label: "見てほしい人と、載せる場所", example: "近くで働く方へ、Instagramのリールで" },
      { label: "画面に載せる事実と、最後のひとこと", example: "春限定。お昼休みに一服しませんか。" },
      { label: "希望日と雰囲気", example: "来月上旬、午後の柔らかい光" },
    ],
  },
  {
    id: "3d",
    label: "商品の3DCG動画",
    price: "30,000円",
    asks: [
      {
        label: "商品と、お手元にある写真",
        example: "木の小箱。正面と斜め上の写真があります",
        required: true,
      },
      { label: "幅、奥行き、高さ", example: "20 × 12 × 8 cm" },
      { label: "載せる場所と、縦横の向き", example: "通販ページ、横長" },
      { label: "希望日", example: "来月末まで" },
    ],
  },
  {
    id: "mv",
    label: "曲に合わせた30秒のMV",
    price: "15,000円",
    asks: [
      { label: "曲のジャンルと雰囲気", example: "テクノ。暗めで力強い", required: true },
      { label: "曲の権利", example: "自分で作った曲です" },
      { label: "載せる場所と、縦横の向き", example: "YouTube、横長" },
      { label: "希望日", example: "来月の配信日まで" },
    ],
  },
  {
    id: "other",
    label: "まだ決まっていない",
    asks: [
      { label: "見せたいもの", example: "新しく始めるお弁当の配達", required: true },
      { label: "使う場所", example: "お店のサイトとSNS" },
      { label: "ご予算", example: "3万円くらい" },
      { label: "希望日", example: "再来月の開始まで" },
    ],
  },
];

/** 出品ページができるまでの送り先。サイトで前から案内している窓口を使う */
export const commissionContact = {
  href: siteConfig.contactUrl,
  label: "noteのお問い合わせから送る",
  note: "ココナラの出品ページは準備中です。それまでのご相談は、noteの「クリエイターへのお問い合わせ」でお受けします。",
} as const;

/** ?from= に付ける印と、画面での名前 */
export const commissionSources = [
  ["hojokurabe", "補助くらべ"],
  ["note", "note"],
  ["x", "X"],
  ["tiktok", "TikTok"],
  ["youtube", "YouTube"],
  ["threads", "Threads"],
  ["bluesky", "Bluesky"],
  ["site", "タスミオAIのサイト"],
  ["contact", "こちらからのご連絡"],
  ["other", "そのほか"],
] as const;
