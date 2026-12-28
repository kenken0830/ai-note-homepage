import type { Metadata } from "next";

/**
 * 画像を端末の中だけで調べる無料の道具（/tools/product-photo・/tools/card-check と英語版）の文。
 * 道具そのものは public/tool-frames にある。
 */
export type FreeToolCopy = {
  paths: { ja: string; en: string };
  frame: string;
  frameTitle: string;
  title: string;
  description: string;
  kicker: string;
  /** 折り返してよい所で分ける */
  heading: readonly string[];
  lead: string;
  steps: readonly string[];
  limits: readonly string[];
  /** 次の1歩。合う物があるときだけ入れる */
  next?: {
    heading: string;
    text: string;
    button: string;
    href: string;
    trackingId: string;
    image: string;
    alt: string;
    caption: string;
  };
};

const photoPaths = { ja: "/tools/product-photo", en: "/en/tools/product-photo" };
const cardPaths = { ja: "/tools/card-check", en: "/en/tools/card-check" };

export const productPhoto: Record<"ja" | "en", FreeToolCopy> = {
  ja: {
    paths: photoPaths,
    frame: "/tool-frames/product-photo-ja.html",
    frameTitle: "商品写真の並べ比べ",
    title: "商品写真の大きさと余白をそろえる無料ツール｜4枚まで並べて比べる",
    description:
      "商品写真を4枚まで並べ、商品の大きさ、余白、背景の明るさの差を数字で確かめます。そろえた画像は保存できます。登録不要で、写真は外へ送りません。",
    kicker: "無料・登録なし",
    heading: ["商品写真の大きさと", "余白をそろえる"],
    lead: "写真を4枚まで並べると、商品の大きさ、余白、背景の明るさの差が数字で出ます。そろえた画像は、そのまま保存できます。",
    steps: [
      "「写真を選ぶ」で、同じ一覧に並べたい写真を1〜4枚入れます。",
      "枠の横と縦を入れます。最初の 1000 × 1000 は例です。店の指定は変わる事があるので、出す店の今の案内を見て入れてください。",
      "「元の写真を収める」と「商品をそろえる」を押し比べます。「同じ幅」「同じ高さ」でもそろえられます。",
      "点線が商品からずれていたら、下の元写真で商品の左上と右下を押して直します。",
      "「この並びの画像を保存」で、枚数分のPNGができます。まとめて保存してよいか、ブラウザが聞く事があります。",
    ],
    limits: [
      "背景の切り抜きはしません。足りない所は、写真の四隅の色で埋めます。柄や影のある背景では、つなぎ目が見えます。",
      "明るさは差を数字で出すだけです。写真の色や明るさは直しません。",
      "商品の範囲は、四隅の色とのちがいから当てています。背景と似た色の商品では、ずれます。",
      "店の審査に通るか、店の決まりに合うかは分かりません。",
      "小さい写真を大きい枠に入れると、ぼやけます。保存は縦横 8000 px までです。",
      "iPhoneやAndroidの実機では、まだ確かめていません。",
    ],
    next: {
      heading: "写真に無い角度も見せたいとき",
      text: "商品の写真と寸法から形を3DCGで作り、角度、光、背景を選んだ15秒の動画にします。見本の動画、値段、頼み方を1ページにまとめています。",
      button: "商品の3DCG動画の見本を見る",
      href: "/commission#3d",
      trackingId: "product_photo_ja",
      image: "/commission/sofa.jpg",
      alt: "3DCGで作った白いソファ",
      caption: "自社で作った見本。架空のソファです。",
    },
  },
  en: {
    paths: photoPaths,
    frame: "/tool-frames/product-photo-en.html",
    frameTitle: "Product photo comparison",
    title: "Match product photo size and margins | Free tool, no sign-up",
    description:
      "Line up to four product photos side by side. See the difference in product size, margins and background brightness, then save the aligned images. Photos stay on your device.",
    kicker: "Free, no sign-up",
    heading: ["Make your product photos", "match"],
    lead: "Line up to four photos side by side. You see how product size, margins and background brightness differ, and you can save the aligned images.",
    steps: [
      "Choose one to four photos that will sit in the same listing or shop page.",
      "Enter the frame width and height. 1000 × 1000 is only an example. Stores change their rules, so check the current page of the store you use.",
      "Switch between “Fit originals” and “Align products”. You can also match by width or by height.",
      "If the outline misses the product, click its top left and bottom right corners on the original photo below.",
      "Save the aligned images. You get one PNG per photo. Your browser may ask whether to allow several downloads.",
    ],
    limits: [
      "It does not remove backgrounds. Empty space is filled with the color found in the corners of the photo, so patterns and shadows can leave a visible seam.",
      "It reports brightness as a number. It does not correct color or exposure.",
      "It finds the product by comparing it with the corner colors. A product close to the background color will be missed or cut.",
      "It does not know any store’s rules and cannot tell you whether a listing will be accepted.",
      "Small photos look soft in a large frame. Saving works up to 8000 px per side.",
      "I have not tested it on a real iPhone or Android phone yet.",
    ],
    next: {
      heading: "Need an angle you did not photograph?",
      text: "Send photos and dimensions, and we rebuild the product in 3D for a short video. You choose the angle, light and room. Nothing needs to be shipped. The sample is on the page.",
      button: "See the 3D product video sample",
      href: "/en/commission#3d",
      trackingId: "product_photo_en",
      image: "/commission/sofa.jpg",
      alt: "White sofa made in 3D",
      caption: "Our own sample. The sofa is imaginary.",
    },
  },
};

export const cardCheck: Record<"ja" | "en", FreeToolCopy> = {
  ja: {
    paths: cardPaths,
    frame: "/tool-frames/card-check-ja.html",
    frameTitle: "カードの入稿点検",
    title: "名刺・カードの入稿前チェック｜塗り足し・解像度・文字の位置を無料で点検",
    description:
      "名刺やショップカードの画像を1枚選ぶと、塗り足し、解像度、端に近い文字を調べ、どちらへ何mm動かすかを示します。登録不要で、画像は外へ送りません。",
    kicker: "無料・登録なし",
    heading: ["名刺・カードの画像を、", "入稿の前に点検"],
    lead: "画像を1枚選ぶと、塗り足し、解像度、文字の位置を調べます。端に近い文字は、何mm動かすかまで出ます。",
    steps: [
      "注文する印刷所の案内を開き、仕上がりの大きさ、塗り足し、文字の余白、解像度を入れます。最初の数字は例です。",
      "「元画像の塗り足し」に、画像を作った時に付けた幅を入れます。付けていなければ 0 です。",
      "「画像を選ぶ」で、片面のPNGかJPEGを1枚入れます。",
      "「要確認」の所を直して書き出し、もう一度入れます。文字の端を押すと、その場所の余白も測れます。",
    ],
    limits: [
      "「目安内」は、入れた数字に合うという意味です。印刷所の入稿の合格ではありません。",
      "PDFやIllustratorのファイルは開けません。トンボの付いた画像、両面、折りのある物にも合いません。",
      "文字は読んでいません。端の近くで色が強く変わる所を探します。写真や柄にも反応し、薄い字や細い字は見落とす事があります。",
      "白い背景のカードでは、塗り足しが足りていても「白い部分があります」と出ます。",
      "色の指定（CMYK）、フォント、元の写真を引き伸ばしたかどうかは分かりません。",
      "iPhoneやAndroidの実機では、まだ確かめていません。",
    ],
  },
  en: {
    paths: cardPaths,
    frame: "/tool-frames/card-check-en.html",
    frameTitle: "Business card artwork check",
    title: "Business card artwork check | Bleed, resolution and safe area, free",
    description:
      "Choose a PNG or JPEG of your card to check bleed, resolution and text near the edge, with the distance to move it. No sign-up. Your image stays on your device.",
    kicker: "Free, no sign-up",
    heading: ["Check your card artwork", "before you send it to print"],
    lead: "Choose one image to check its bleed, resolution and text position. If something sits too close to the edge, you see how far to move it.",
    steps: [
      "Open your printer’s guide and enter its trim size, bleed, text inset and resolution. The first numbers are only a starting point.",
      "In “Bleed in your file”, enter the bleed you added when you made the image. Enter 0 if you added none.",
      "Choose a PNG or JPEG of one side.",
      "Fix anything marked “Check”, export again and recheck. Click the edge of a letter to measure its margins.",
    ],
    limits: [
      "“OK” means the image fits the numbers you entered. It does not mean your printer has approved the file.",
      "It cannot open PDF or Illustrator files. Images with crop marks, two sides or folds will not work.",
      "It does not read text. It looks for strong contrast near the edge, so photos and patterns can trigger it, and pale or thin text can be missed.",
      "On a white card, you will see a white edge warning even when the bleed is correct.",
      "It cannot check CMYK color, fonts or whether a photo was enlarged earlier.",
      "I have not tested it on a real iPhone or Android phone yet.",
    ],
  },
};

type PrinterRow = { name: string; bleed: string; inset: string; resolution: string; links: readonly (readonly [string, string])[] };

/** 印刷会社の公式の案内。数字を直すときは、必ず元のページを開き直して checked も変える。 */
export const printerGuides: Record<"ja" | "en", { checked: string; rows: readonly PrinterRow[] }> = {
  ja: {
    checked: "2026年12月28日",
    rows: [
      {
        name: "グラフィック",
        bleed: "基本は3mm",
        inset: "2〜3mm内側",
        resolution: "350〜400dpi",
        links: [
          ["塗り足しと文字の位置", "https://www.graphic.jp/data_guide/adobe_illustrator/cutting_shift/attention"],
          ["画像の解像度", "https://www.graphic.jp/data_guide/adobe_illustrator/place_image/resolution"],
        ],
      },
      {
        name: "プリントパック",
        bleed: "3mm程度",
        inset: "このページには数字なし",
        resolution: "このページには数字なし",
        links: [
          [
            "データ制作時の注意",
            "https://faq.printpac.co.jp/%E3%83%87%E3%83%BC%E3%82%BF%E5%88%B6%E4%BD%9C%E6%99%82%E3%81%AB%E3%81%94%E7%95%99%E6%84%8F%E3%81%84%E3%81%9F%E3%81%A0%E3%81%8D%E3%81%9F%E3%81%84%E5%86%85%E5%AE%B9%EF%BC%88%E4%BB%95%E4%B8%8A%E3%82%8A%E3%82%B5%E3%82%A4%E3%82%BA%2F%E3%83%8C%E3%83%AA%E3%82%BF%E3%82%B7%E3%81%AA%E3%81%A9%EF%BC%89-61af08ba3fc77a0023f21822",
          ],
        ],
      },
    ],
  },
  en: {
    checked: "December 28, 2026",
    rows: [
      {
        name: "MOO, US standard card",
        bleed: "0.08 in per edge (3.66 × 2.16 in file)",
        inset: "0.08 in (3.34 × 1.84 in safe area)",
        resolution: "300 dpi or higher for photos",
        links: [["MOO design guidelines", "https://www.moo.com/us/design-guidelines/business-cards"]],
      },
      {
        name: "VistaPrint, US standard card",
        bleed: "0.055 in per edge (3.61 × 2.11 in file)",
        inset: "0.07 in (3.36 × 1.86 in safe area)",
        resolution: "300 dpi",
        links: [["VistaPrint card dimensions", "https://www.vistaprint.com/hub/business-card-dimensions"]],
      },
      {
        name: "Graphic, Japan",
        bleed: "3 mm per edge",
        inset: "2–3 mm",
        resolution: "350–400 dpi",
        links: [
          ["Bleed and text (Japanese)", "https://www.graphic.jp/data_guide/adobe_illustrator/cutting_shift/attention"],
          ["Resolution (Japanese)", "https://www.graphic.jp/data_guide/adobe_illustrator/place_image/resolution"],
        ],
      },
    ],
  },
};

export function freeToolMetadata(copy: FreeToolCopy, locale: "ja" | "en"): Metadata {
  const { title, description, paths } = copy;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: paths[locale], languages: { ...paths, "x-default": paths.ja } },
    openGraph: { title, description, url: paths[locale], locale: locale === "ja" ? "ja_JP" : "en_US", type: "website" },
    twitter: { title, description },
  };
}
