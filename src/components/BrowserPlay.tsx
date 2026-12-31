import Image from "next/image";

type Item = { href: string; image: string; title: string; text: string; alt: string };

// ブラウザでそのまま見られる・遊べるページ。行き先は public に置いた1枚もの（src/data/staticPages.json）。
const items: { ja: Item[]; en: Item[] } = {
  en: [
    {
      href: "/en/play/pump-whale",
      title: "Whale Pump",
      text: "Pump the gold handle up and down",
      image: "/pump-whale/og.jpg",
      alt: "Whale Pump",
    },
    {
      href: "/en/play/wind-hamster",
      title: "Hamster Spin",
      text: "Spin the wheel along the arrows",
      image: "/wind-hamster/og.jpg",
      alt: "Hamster Spin",
    },
    {
      href: "/en/play/island-flags",
      title: "Island Flags",
      text: "Plant flags and claim two crowns",
      image: "/island-flags/og.jpg",
      alt: "Island Flags",
    },
    {
      href: "/en/play/alpaca-loom",
      title: "Alpaca Loom",
      text: "Weave three rows to match the pattern",
      image: "/alpaca-loom/og.jpg",
      alt: "Alpaca Loom",
    },
    {
      href: "/en/play/dragon-scales",
      title: "Dragon Bites",
      text: "Feed the dragon three matching scales",
      image: "/dragon-scales/og.jpg",
      alt: "Dragon Bites",
    },
    {
      href: "/en/play/beat-buddies",
      title: "Beat Buddies",
      text: "Hold a drum. Release as rings meet",
      image: "/beat-buddies/og.jpg",
      alt: "Beat Buddies",
    },
    {
      href: "/en/play/prism-flutter",
      title: "Prism Flutter",
      text: "Tap each wing as it turns gold",
      image: "/prism-flutter/og.jpg",
      alt: "Prism Flutter",
    },
    {
      href: "/en/play/tongue-trail",
      title: "Tongue Trail",
      text: "Link nearby bugs to reach gold",
      image: "/tongue-trail/og.jpg",
      alt: "Tongue Trail",
    },
    {
      href: "/en/play/shadow-snack",
      title: "Shadow Snack",
      text: "Grab when the paw covers the fruit",
      image: "/shadow-snack/og.jpg",
      alt: "Shadow Snack",
    },
    {
      href: "/en/play/hippo-relay",
      title: "Hippo Relay",
      text: "Pass water. Pour into the open mouth",
      image: "/hippo-relay/og.jpg",
      alt: "Hippo Relay",
    },
    {
      href: "/en/play/pie-pals",
      title: "Pie Pals",
      text: "Tap a pie away from the paw",
      image: "/pie-pals/og.jpg",
      alt: "Pie Pals",
    },
    {
      href: "/en/play/twin-freight",
      title: "Twin Freight",
      text: "Fill both cars to six",
      image: "/twin-freight/og.jpg",
      alt: "Twin Freight",
    },
    {
      href: "/en/play/moon-bunny",
      title: "Gem Bunny",
      text: "Remember the gems. Tap in order",
      image: "/moon-bunny/og.jpg",
      alt: "Gem Bunny",
    },
    {
      href: "/en/play/bird-balance",
      title: "Bird Balance",
      text: "Tap the plate with fewer birds",
      image: "/bird-balance/og.jpg",
      alt: "Bird Balance",
    },
    {
      href: "/en/play/moth-rain",
      title: "Rain Garden",
      text: "Water the mushroom under the moth",
      image: "/moth-rain/og.jpg",
      alt: "Rain Garden",
    },
    {
      href: "/en/play/duck-dock",
      title: "Duck Splash",
      text: "Tap the duck when the channels line up",
      image: "/duck-dock/og.jpg",
      alt: "Duck Splash",
    },
    {
      href: "/en/play/planet-spool",
      title: "Planet Peel",
      text: "Tap the bright end, then the spool",
      image: "/planet-spool/og.jpg",
      alt: "Planet Peel",
    },
    {
      href: "/en/play/moon-to-sun",
      title: "Moon to Sun",
      text: "Tap the middle moon of three",
      image: "/moon-to-sun/og.jpg",
      alt: "Moon to Sun",
    },
    {
      href: "/en/play/battery-skate",
      title: "Battery Skate",
      text: "Pick a lane with more charge",
      image: "/battery-skate/og.jpg",
      alt: "Battery Skate",
    },
    {
      href: "/en/play/snow-cat-snap",
      title: "Snow Cat Snap",
      text: "Tap the camera on gold",
      image: "/snow-cat-snap/og.jpg",
      alt: "Snow Cat Snap",
    },
    {
      href: "/en/play/crab-leap",
      title: "Crab Leap",
      text: "Swipe the crab toward the pearl",
      image: "/crab-leap/og.jpg",
      alt: "Crab Leap",
    },
    {
      href: "/en/play/puff-brake",
      title: "Puff Brake",
      text: "Hold to inflate. Release at the gold ring",
      image: "/puff-brake/og.jpg",
      alt: "Puff Brake",
    },
    {
      href: "/en/play/wing-twins",
      title: "Wing Twins",
      text: "Pick two butterflies with matching wings",
      image: "/wing-twins/og.jpg",
      alt: "Wing Twins",
    },
    {
      href: "/en/play/panda-pocket",
      title: "Panda Pocket",
      text: "Slide the golden pocket under each falling star.",
      image: "/panda-pocket/og.jpg",
      alt: "Panda Pocket",
    },
    {
      href: "/en/play/thunder-laundry",
      title: "Thunder Laundry",
      text: "Tap drums 1, 2, 3 to chase away the rain.",
      image: "/thunder-laundry/og.jpg",
      alt: "Thunder Laundry",
    },
    {
      href: "/en/play/giraffe-bridge",
      title: "Giraffe Bridge",
      text: "Tap twice to line up the giraffes and help the calf cross.",
      image: "/giraffe-bridge/og.jpg",
      alt: "Giraffe Bridge",
    },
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
      href: "/play/pump-whale",
      title: "くじらポンプ",
      text: "金の取っ手を上下に動かそう",
      image: "/pump-whale/og_ja.jpg",
      alt: "くじらポンプ",
    },
    {
      href: "/play/wind-hamster",
      title: "ハムの風車",
      text: "矢印にそって風車をぐるっと回そう",
      image: "/wind-hamster/og_ja.jpg",
      alt: "ハムの風車",
    },
    {
      href: "/play/island-flags",
      title: "旗とり列島",
      text: "隣の島に旗を立て、王冠を2つ取ろう",
      image: "/island-flags/og_ja.jpg",
      alt: "旗とり列島",
    },
    {
      href: "/play/alpaca-loom",
      title: "アルパカの織り機",
      text: "上の見本に合わせて糸を織ろう",
      image: "/alpaca-loom/og_ja.jpg",
      alt: "アルパカの織り機",
    },
    {
      href: "/play/dragon-scales",
      title: "竜のうろこごはん",
      text: "竜の胸と同じうろこを3枚食べさせよう",
      image: "/dragon-scales/og_ja.jpg",
      alt: "竜のうろこごはん",
    },
    {
      href: "/play/beat-buddies",
      title: "せーの太鼓",
      text: "太鼓を押して輪が重なったら離す",
      image: "/beat-buddies/og_ja.jpg",
      alt: "せーの太鼓",
    },
    {
      href: "/play/prism-flutter",
      title: "ガラスの蝶",
      text: "金に光った羽をタッチ",
      image: "/prism-flutter/og_ja.jpg",
      alt: "ガラスの蝶",
    },
    {
      href: "/play/tongue-trail",
      title: "のびる舌",
      text: "となりの虫をつないで金まで",
      image: "/tongue-trail/og_ja.jpg",
      alt: "のびる舌",
    },
    {
      href: "/play/shadow-snack",
      title: "影のおやつ",
      text: "影の手が実に重なったらつかもう",
      image: "/shadow-snack/og_ja.jpg",
      alt: "影のおやつ",
    },
    {
      href: "/play/hippo-relay",
      title: "カバのバケツリレー",
      text: "水を渡して、口が開いたら注ごう",
      image: "/hippo-relay/og_ja.jpg",
      alt: "カバのバケツリレー",
    },
    {
      href: "/play/pie-pals",
      title: "ねこのパイ分け",
      text: "ねこの手がないパイを押そう",
      image: "/pie-pals/og_ja.jpg",
      alt: "ねこのパイ分け",
    },
    {
      href: "/play/twin-freight",
      title: "ぴったり貨車",
      text: "荷物を分けて左右を6にしよう",
      image: "/twin-freight/og_ja.jpg",
      alt: "ぴったり貨車",
    },
    {
      href: "/play/moon-bunny",
      title: "宝石うさぎ",
      text: "宝石を覚えて左から押そう",
      image: "/moon-bunny/og_ja.jpg",
      alt: "宝石うさぎ",
    },
    {
      href: "/play/bird-balance",
      title: "小鳥のてんびん",
      text: "鳥が少ない方のお皿を押そう",
      image: "/bird-balance/og_ja.jpg",
      alt: "小鳥のてんびん",
    },
    {
      href: "/play/moth-rain",
      title: "キノコの雨庭",
      text: "蛾がとまるキノコに雨を降らそう",
      image: "/moth-rain/og_ja.jpg",
      alt: "キノコの雨庭",
    },
    {
      href: "/play/duck-dock",
      title: "アヒルぽちゃん",
      text: "水路が重なる時にアヒルを押そう",
      image: "/duck-dock/og_ja.jpg",
      alt: "アヒルぽちゃん",
    },
    {
      href: "/play/planet-spool",
      title: "星の皮むき",
      text: "光る帯をむいて、真ん中で巻こう",
      image: "/planet-spool/og_ja.jpg",
      alt: "星の皮むき",
    },
    {
      href: "/play/moon-to-sun",
      title: "月をぜんぶ太陽に",
      text: "真ん中の月を押して太陽に",
      image: "/moon-to-sun/og_ja.jpg",
      alt: "月をぜんぶ太陽に",
    },
    {
      href: "/play/battery-skate",
      title: "電池を集めてすべろ",
      text: "電池の多い道を押そう",
      image: "/battery-skate/og_ja.jpg",
      alt: "電池を集めてすべろ",
    },
    {
      href: "/play/snow-cat-snap",
      title: "雪山ねこを撮ろう",
      text: "金の枠でカメラを押そう",
      image: "/snow-cat-snap/og_ja.jpg",
      alt: "雪山ねこを撮ろう",
    },
    {
      href: "/en/play/crab-leap",
      title: "Crab Leap",
      text: "Swipe the crab toward the pearl",
      image: "/crab-leap/og_ja.jpg",
      alt: "カニの真珠とび",
    },
    {
      href: "/en/play/puff-brake",
      title: "Puff Brake",
      text: "Hold to inflate. Release at the gold ring",
      image: "/puff-brake/og_ja.jpg",
      alt: "ふくらみストップ",
    },
    {
      href: "/play/wing-twins",
      title: "羽のふたご",
      text: "同じもようのチョウを2匹選ぼう",
      image: "/wing-twins/og_ja.jpg",
      alt: "羽のふたご",
    },
    {
      href: "/play/panda-pocket",
      title: "流れ星キャッチ",
      text: "金のポケットを横に動かして、星を受け止めよう。",
      image: "/panda-pocket/og_ja.jpg",
      alt: "流れ星キャッチ",
    },
    {
      href: "/play/thunder-laundry",
      title: "雷と洗濯物",
      text: "太鼓を1、2、3の順に打って洗濯物を守ろう。",
      image: "/thunder-laundry/og_ja.jpg",
      alt: "雷と洗濯物",
    },
    {
      href: "/play/giraffe-bridge",
      title: "キリンの橋",
      text: "2回押して首の高さをそろえ、子キリンを渡そう。",
      image: "/giraffe-bridge/og_ja.jpg",
      alt: "キリンの橋",
    },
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

function Cards({ list }: { list: Item[] }) {
  return (
    <ul className="mt-8 grid gap-8 md:grid-cols-2">
      {list.map((item) => (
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
  );
}

export function BrowserPlay({ locale }: { locale: "ja" | "en" }) {
  return (
    <>
      <h2 className="text-3xl font-semibold text-stone-950">{locale === "en" ? "Open in your browser" : "ブラウザで開いて遊べるもの"}</h2>
      <Cards list={items[locale].slice(0, 12)} />
      <details className="mt-10">
        <summary className="cursor-pointer text-lg font-bold text-stone-950 underline underline-offset-4">{locale === "en" ? `Show ${items.en.length - 12} more` : `ほかの${items.ja.length - 12}個も見る`}</summary>
        <Cards list={items[locale].slice(12)} />
      </details>
    </>
  );
}
