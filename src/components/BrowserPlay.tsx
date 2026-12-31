import Image from "next/image";

type Item = { href: string; image: string; title: string; text: string; alt: string };

// ブラウザでそのまま見られる・遊べるページ。行き先は public に置いた1枚もの（src/data/staticPages.json）。
const items: { ja: Item[]; en: Item[] } = {
  en: [
    {
      href: "/en/play/snow-drop",
      image: "/snow-drop/og.jpg",
      title: "Snow Drop",
      text: "Drop the snow off three roofs without burying anyone below. Clean streaks score double, then triple.",
      alt: "Three snowy roofs and a person walking below",
    },
    {
      href: "/en/play/sudsy-paws",
      image: "/sudsy-paws/og.jpg",
      title: "Sudsy Paws",
      text: "Rub the mud off a cat in one wipe, and keep your finger out of his eyes.",
      alt: "An orange cat in a bath with mud on his face",
    },
    {
      href: "/en/play/sock-snap",
      image: "/sock-snap/og.jpg",
      title: "Sock Snap",
      text: "A clothes-peg crocodile has a sock in his mouth. Tap the one that is different, fast.",
      alt: "A green clothes-peg crocodile holding a blue sock",
    },
    {
      href: "/en/play/spot-the-odd-trunk",
      image: "/spot-the-odd-trunk/og.jpg",
      title: "Spot the Odd Trunk",
      text: "One space elephant points its trunk the wrong way. Find it to win more time.",
      alt: "Four small elephants in space helmets",
    },
    {
      href: "/en/play/carry-chairs-quietly",
      image: "/carry-chairs-quietly/og.jpg",
      title: "Carry Chairs Quietly",
      text: "Hold to tiptoe across a snoring giant with a chair on your head. Stop before the snore does.",
      alt: "A dormouse carrying an armchair over a sleeping giant",
    },
    {
      href: "/en/play/fox-hat-bluff",
      image: "/fox-hat-bluff/og.jpg",
      title: "Fox Hat Bluff",
      text: "A chick hides under one of two hats. Follow it while the fox tries to fool you.",
      alt: "A fox magician holding two hats",
    },
    {
      href: "/en/play/rice-ball-roll",
      image: "/rice-ball-roll/og.jpg",
      title: "Rice Ball Roll",
      text: "One button. Jump the spikes and roll as many slopes as you can.",
      alt: "A rice ball with a face jumping a red spike",
    },
    {
      href: "/en/play/pop-the-flock",
      image: "/pop-the-flock/og.jpg",
      title: "Pop the Flock",
      text: "Pop groups of bubbles on a woolly sheep for 30 seconds. The order you pop them in changes your score.",
      alt: "A sheep covered in pink and blue bubbles",
    },
    {
      href: "/en/play/star-fishing",
      image: "/star-fishing/og.jpg",
      title: "Star Fishing",
      text: "A cat in a boat, a ring under the sea, and 15 stars in 30 seconds. Tap when one is in the middle.",
      alt: "A cat fishing for a star from a small boat",
    },
    {
      href: "/en/what-if",
      image: "/what-if/watermelon-sun/og.jpg",
      title: "What if?",
      text: "If the Sun were a watermelon, how big would Earth be? Three picture stories, each with something to try.",
      alt: "A watermelon standing in for the Sun",
    },
    {
      href: "/en/play/gold-knot",
      image: "/gold-knot/og.jpg",
      title: "Gold Knot",
      text: "Choose a song and watch 420 glowing threads move with it. You can save a 15-second clip.",
      alt: "A knot of glowing gold and blue threads",
    },
  ],
  ja: [
    {
      href: "/play/snow-drop",
      image: "/snow-drop/og_ja.jpg",
      title: "屋根の雪おろし",
      text: "3つの屋根の雪を、下を歩く人に当てないように落とす45秒のゲームです。",
      alt: "雪のつもった3つの屋根と、下を歩く人",
    },
    {
      href: "/play/sudsy-paws",
      image: "/sudsy-paws/og_ja.jpg",
      title: "ねこの顔あらい",
      text: "ねこの顔の泥を、1筆でなぞって落とす40秒のゲーム。目にさわると、その顔は1点だけです。",
      alt: "顔に泥がついた、おふろのねこ",
    },
    {
      href: "/play/sock-snap",
      image: "/sock-snap/og_ja.jpg",
      title: "くつ下ワニ",
      text: "ワニがくわえたくつ下と、違う柄を早く選ぶゲーム。口が閉じたら終わりです。",
      alt: "青いくつ下をくわえた緑のワニ",
    },
    {
      href: "/play/spot-the-odd-trunk",
      image: "/spot-the-odd-trunk/og_ja.jpg",
      title: "ゾウの鼻さがし",
      text: "宇宙の子ゾウの中から、鼻が反対を向いた1頭を探します。見つけると時間が増えます。",
      alt: "宇宙のヘルメットに入った4頭の子ゾウ",
    },
    {
      href: "/play/carry-chairs-quietly",
      image: "/carry-chairs-quietly/og_ja.jpg",
      title: "そっと椅子運び",
      text: "いびきをかく巨人の上を、椅子をかついで進みます。いびきが終わる前に止まってください。",
      alt: "眠る巨人の上で椅子をかつぐヤマネ",
    },
    {
      href: "/play/fox-hat-bluff",
      image: "/fox-hat-bluff/og.jpg",
      title: "キツネの手品",
      text: "帽子にかくれたひよこを目で追うゲーム。キツネの目は、あてになりません。",
      alt: "2つの帽子を持ったキツネの手品師",
    },
    {
      href: "/play/rice-ball-roll",
      image: "/rice-ball-roll/og.jpg",
      title: "おにぎり坂",
      text: "ボタンは1つ。トゲをとび越えて、何番目の坂まで行けますか。",
      alt: "赤いトゲをとび越えるおにぎり",
    },
    {
      href: "/play/pop-the-flock",
      image: "/pop-the-flock/og.jpg",
      title: "泡ひつじ",
      text: "ひつじの泡を、同じ色でまとめて割る30秒のパズル。割る順番で点が変わります。",
      alt: "桃色と水色の泡がついたひつじ",
    },
    {
      href: "/play/star-fishing",
      image: "/star-fishing/og.jpg",
      title: "星つり夜ふかし",
      text: "海を泳ぐ星を、輪のまん中で釣る30秒のゲーム。日替わりの色の星がまざっています。",
      alt: "小さな船から星を釣るねこ",
    },
    {
      href: "/en/what-if",
      image: "/what-if/watermelon-sun/og.jpg",
      title: "もしも、の絵の話（英語）",
      text: "太陽がスイカの大きさなら、地球はどのくらい？ 自分で動かせる絵の話が3つあります。",
      alt: "太陽の代わりに置いたスイカ",
    },
    {
      href: "/en/play/gold-knot",
      image: "/gold-knot/og.jpg",
      title: "曲で動く、光の結び目（英語）",
      text: "好きな曲を選ぶと、420本の光の糸が音に合わせて動きます。15秒の動画を保存できます。",
      alt: "金と青に光る糸の結び目",
    },
  ],
};

export function BrowserPlay({ locale }: { locale: "ja" | "en" }) {
  return (
    <>
      <h2 className="text-3xl font-semibold text-stone-950">{locale === "en" ? "Open in your browser" : "ブラウザで開いて遊べるもの"}</h2>
      <ul className="mt-8 grid gap-8 md:grid-cols-2">
        {items[locale].map((item) => (
          <li key={item.href}>
            <a href={item.href} className="group block">
              <span className="relative block aspect-[1200/630] overflow-hidden rounded-lg bg-stone-100">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </span>
              <span className="mt-4 block text-lg font-bold text-stone-950 underline underline-offset-4">{item.title}</span>
              <span className="mt-1 block text-sm leading-7 text-stone-600">{item.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
