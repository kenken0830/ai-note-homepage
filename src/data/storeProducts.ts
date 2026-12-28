import { findGoLink } from "@/lib/goLinks";

/**
 * BOOTHで販売・配布している物。/products で、使い道ごとに並べる。
 * 名前・価格・中身は、BOOTHの公開ページで確かめた物だけを書く。確かめた日は storeCheckedOn。
 * 飛び先のURLは goLinks.json にだけ書く（押された数を数えるため）。
 */
export const storeCheckedOn = "2026年12月28日";

export type StoreItem = {
  id: string;
  name: string;
  price: string;
  text: string;
  href: string;
};

function storeHref(code: string) {
  if (!findGoLink(code)) throw new Error(`goLinks.json に無いコードです: ${code}`);
  return `/go/${code}`;
}

/** 見本ページの入口 */
type SamplePage = { label: string; href: string };

export const bidList = {
  id: "bid-list",
  name: "国の入札準備表",
  href: storeHref("nyusatsu-booth-hp01"),
  hrefFromSample: storeHref("nyusatsu-booth-hp02"),
  sample: { label: "地域別の件数と、3件を探した見本を見る", href: "/products/bid-list-sample" } as SamplePage,
  editions: [
    { name: "清掃版", price: "9,800円", text: "清掃 881件" },
    { name: "10業種版", price: "19,800円", text: "清掃を含む 3,311件" },
  ],
};

export const sourceCheckKit = {
  id: "source-check-kit",
  name: "記事の数字と出典を照合する校正キット",
  price: "2,980円",
  href: storeHref("kousei-booth-hp01"),
  hrefFromSample: storeHref("kousei-booth-hp02"),
  priceEn: "¥2,980",
  hrefFromPage: storeHref("kousei-booth-hp03"),
  hrefFromWork: storeHref("kousei-booth-hp04"),
  hrefFromDemoEn: storeHref("kousei-booth-en01"),
  page: "/products/source-check-kit",
  demo: "/products/source-check-demo",
  sample: { label: "ずれを1つ見つける見本を見る", href: "/products/source-check-sample" } as SamplePage,
};

export const storeAssets: StoreItem[] = [
  {
    id: "neon-roblox",
    name: "ネオン ロブロックス ゲームキット Plus",
    price: "2,480円",
    text: "Robloxのゲーム用。光る小物20点と、大きな門1点。GLBとFBXです。",
    href: storeHref("neonrbx-booth-hp01"),
  },
  {
    id: "joa-unity",
    name: "JOA V2 温泉・旅館・路地 Unity版",
    price: "2,800円",
    text: "Unity 6.5・URP用。54の部材と、昼と夜の場面が入っています。",
    href: storeHref("joaunity-booth-hp01"),
  },
  {
    id: "joa-unreal",
    name: "JOA V2 温泉・旅館・路地 Unreal版",
    price: "2,800円",
    text: "Unreal Engine 5.8用。54の部材と、昼と夜の場面が入っています。",
    href: storeHref("joaunreal-booth-hp01"),
  },
  {
    id: "chibi-mochi",
    name: "ちびモチ 12しゅるい",
    price: "3,000円",
    text: "VRChat（PC版）用のアバター。Unityで確かめました。VRChatの中ではまだ試していません。",
    href: storeHref("chibimochi-booth-hp01"),
  },
  {
    id: "mochi-props",
    name: "モチの小物 ぜんぶ 66点",
    price: "6,500円",
    text: "VRChat（PC版）用の小物8セット。Unityで確かめました。VRChatの中ではまだ試していません。",
    href: storeHref("mochi66-booth-hp01"),
  },
];

export const freeStoreAssets: StoreItem[] = [
  {
    id: "free-chibi-mochi",
    name: "ちびモチ ポム",
    price: "無料",
    text: "VRChat（PC版）用のアバター。VRChatの中ではまだ試していません。",
    href: storeHref("pom-booth-hp01"),
  },
  {
    id: "free-kagami-mochi",
    name: "鏡モチ",
    price: "無料",
    text: "VRChat（PC版）で、手や頭にのせるお正月の小物。VRChatの中ではまだ試していません。",
    href: storeHref("kagamimochi-booth-hp01"),
  },
  {
    id: "free-sodatsu-mochi",
    name: "そだつモチ おためし版",
    price: "無料",
    text: "VRChat（PC版）用の、なでると育つペット。VRChatの中ではまだ試していません。",
    href: storeHref("sodatsu-booth-hp01"),
  },
  {
    id: "free-medical-1",
    name: "医療ラボの小物 01 Patient Care",
    price: "無料",
    text: "動かない3Dの小物6点です。",
    href: storeHref("medlab1-booth-hp01"),
  },
  {
    id: "free-medical-2",
    name: "医療ラボの小物 02 Laboratory Equipment",
    price: "無料",
    text: "動かない3Dの小物6点です。",
    href: storeHref("medlab2-booth-hp01"),
  },
];

/** 英語の商品の入口（/en/products）。英語の説明がある、いま買える有料の物だけ。 */
export const englishCheckedOn = "December 28, 2026";

export const englishBoothItems: StoreItem[] = [
  {
    id: "en-scifi-lab",
    name: "Modular Sci-Fi Lab & Control Room Builder Kit",
    price: "¥4,980",
    text: "36 modular pieces for labs, control rooms and facilities, with 4 demo scenes. Unity 6000.5.2f1 with URP, plus FBX and GLB files.",
    href: storeHref("scifilab-booth-en01"),
  },
  {
    id: "en-corridor",
    name: "Low-Poly Modular Neon Sci-Fi Corridor Kit",
    price: "¥1,500",
    text: "30 corridor pieces and 5 route presets. FBX, GLB and Blender files, with Unity 6000.5.2f1 and Unreal Engine 5.8 packages.",
    href: storeHref("corridor-booth-en01"),
  },
  {
    id: "en-security-props",
    name: "Neon Security Visual Props Pack",
    price: "¥1,400",
    text: "12 static low-poly props for sci-fi scenes, in FBX, GLB and Blender formats. Visuals only: no gameplay code or animation.",
    href: storeHref("neonsec-booth-en01"),
  },
  {
    id: "en-roblox-neon",
    name: "Neon Roblox Game Kit Plus",
    price: "¥2,480",
    text: "20 light props and one large gate for Roblox games, in GLB and FBX. You upload them to your own experience. Roblox has not reviewed them.",
    href: storeHref("neonrbx-booth-en01"),
  },
  {
    id: "en-vtuber-studio",
    name: "Cyber VTuber Studio Builder Kit",
    price: "¥1,280",
    text: "A neon studio for talk and streaming scenes: 12 shapes, 3 color variants and a Unity 6000.5.2f1 scene. No avatar and no tracking or OBS software.",
    href: storeHref("vtuberstudio-booth-en01"),
  },
  {
    id: "en-chibi-mochi",
    name: "Chibi Mochi avatar, 12 colors",
    price: "¥3,000",
    text: "A tiny round avatar for VRChat on PC, with colors and hats you switch in the menu. Tested inside Unity, not yet inside VRChat.",
    href: storeHref("chibimochi-booth-en01"),
  },
  {
    id: "en-growing-mochi",
    name: "Growing Mochi pet, 12 kinds",
    price: "¥1,500",
    text: "A small pet for VRChat avatars on PC. It grows when you pat it. Tested inside Unity, not yet inside VRChat.",
    href: storeHref("sodatsu12-booth-en01"),
  },
];
