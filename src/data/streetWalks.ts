// ブラウザで歩ける4つの街（/works/street-walks、/en/works/street-walks）の文。
// 歩くページの本体は public/street-walks に置く。
type Pair = { ja: string; en: string };

const play = "/street-walks";

/** 街ごとの絵、名前、入口。href の ja / en は、歩くページを開いた時の言葉。 */
export const streets: { id: string; image: string; name: Pair; text: Pair; alt: Pair; href: Pair }[] = [
  {
    id: "paris",
    image: "/works/street-walks/paris.webp",
    name: { en: "Parisian street, morning", ja: "パリふうの通り（朝）" },
    text: { en: "Step under the green awning and look over eight kinds of bread.", ja: "緑のひさしの下に入って、8種類のパンを見られます。" },
    alt: { en: "A cobbled street with a green bakery front on the left", ja: "石だたみの通りと、左に緑の店構えのパン屋" },
    href: { en: `${play}/index.html?en#walk`, ja: `${play}/index.html?ja#walk` },
  },
  {
    id: "night",
    image: "/works/street-walks/night.webp",
    name: { en: "Taipei night market", ja: "台北ふうの夜市" },
    text: { en: "Red lanterns, wet stones, and a stall of tofu pudding and cold drinks.", ja: "赤い提灯とぬれた石だたみ。豆花と冷たい飲み物の屋台があります。" },
    alt: { en: "Food stalls on both sides under rows of red lanterns", ja: "赤い提灯の列の下に、両側に並ぶ屋台" },
    href: { en: `${play}/index.html?night=en#walk`, ja: `${play}/index.html?night=ja#walk` },
  },
  {
    id: "japan",
    image: "/works/street-walks/japan.webp",
    name: { en: "Japanese street, dusk", ja: "日本の通り（夕方）" },
    text: { en: "A lane of wooden shops, with twelve sweets and crafts on the shelf at the end.", ja: "木の店が並ぶ路地。つきあたりの棚に、和菓子と雑貨が12品あります。" },
    alt: { en: "A lane at dusk with paper lanterns and a small shop at the end", ja: "提灯のともる夕方の路地と、つきあたりの小さな店" },
    href: { en: `${play}/japan/machi.html?en`, ja: `${play}/japan/machi.html?ja` },
  },
  {
    id: "winter",
    image: "/works/street-walks/winter.webp",
    name: { en: "New York street, winter", ja: "ニューヨークふうの通り（冬）" },
    text: { en: "Snow is falling. Find the bookshop with the red awning and its eight covers.", ja: "雪の降る朝。赤いひさしの本屋に、表紙のちがう本が8冊あります。" },
    alt: { en: "A snowy street with brick buildings, a bookshop and a yellow cab", ja: "雪の積もったれんがの通りと、本屋と黄色いタクシー" },
    href: { en: `${play}/index.html?winter=en#walk`, ja: `${play}/index.html?winter=ja#walk` },
  },
];

export const streetWalksPaths = { ja: "/works/street-walks", en: "/en/works/street-walks" } as const;
export const streetWalksImage = { url: "/works/street-walks/og.jpg", width: 1200, height: 630 };

export const streetWalksCopy = {
  en: {
    title: "Street Walks | Four made-up streets you can walk in your browser",
    description:
      "A morning bakery, a night market, a dusk lane in Japan and a snowy bookshop. Walk around and pick things up. Free, for phones and computers.",
    kicker: "Works / Street Walks",
    heading: ["Four small streets", "you can walk", "in your browser"],
    lead: "Choose a street to start. Go into a shop, pick something up, then find the gate that leads to the next street. It is free and there is nothing to install.",
    walk: "Walk here",
    how: "How to walk",
    steps: [
      ["Phone or tablet", "Drag on the left side to walk and on the right side to look around. Tap an item to pick it up."],
      ["Computer", "Use the arrow keys to walk and turn, and drag with the mouse to look around. Click an item to pick it up."],
      ["Keyboard only", "Arrow keys to walk and turn, R and F to look up and down, Enter to pick up or go through a gate, Esc to put back."],
    ],
    know: "Good to know",
    notes: [
      "The streets and shops are made up. They are not copies of real places.",
      "Everything on the shelves is a sample. Nothing there is for sale.",
      "The streets are drawn in 3D as you walk, so an older phone may show a coarser picture.",
    ],
    made: "I made these streets and this page with AI.",
    back: ["See our other works", "/en/works"],
    band: ["Streets you can walk", "Four small made-up streets in 3D. Go into the shops and pick things up. It runs in your browser, with nothing to install.", "See the four streets"],
  },
  ja: {
    title: "Street Walks｜ブラウザで歩ける4つの小さな街",
    description: "朝のパン屋、夜市、日本の夕方の路地、雪の日の本屋。歩いて、店の品を手に取れます。無料。スマホとパソコンのどちらでも。",
    kicker: "作品 / Street Walks",
    heading: ["ブラウザで歩ける、", "4つの小さな街"],
    lead: "街を選ぶと、すぐ歩き始められます。店に入って品を手に取り、門を見つけると次の街へ出ます。無料で、入れる物はありません。",
    walk: "この街を歩く",
    how: "歩き方",
    steps: [
      ["スマホ・タブレット", "画面の左側を指で動かすと歩き、右側を動かすと見回せます。品は押すと手に取れます。"],
      ["パソコン", "矢印キーで歩く・向きを変える。マウスで引っぱると見回せます。品は押すと手に取れます。"],
      ["キーボードだけ", "矢印キーで歩く・向きを変える、RとFで上下を見る、Enterで手に取る・門をくぐる、Escで戻す。"],
    ],
    know: "知っておいてほしい事",
    notes: [
      "街も店も架空です。本物の場所を写した物ではありません。",
      "棚の品は全部見本で、売っていません。",
      "歩くのに合わせて3Dの絵を描くので、古いスマホでは絵が少し粗くなる事があります。",
    ],
    made: "この街とページは、AIと一緒に作っています。",
    back: ["ほかの作品を見る", "/works"],
    band: ["歩ける街", "3Dの小さな街が4つあります。店に入って、棚の品を手に取れます。ブラウザで動き、入れる物はありません。", "4つの街を見る"],
  },
} as const;
