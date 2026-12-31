// 英語トップ（/en）の案内データ。
// 英語で読めるページと日本語のみのページを分けて示す。比較の中身は comparisonGuides / comparisonLibrary を使う。

/** 英語トップで分野を2つに分けて並べる順番。id は comparisonGuides の id。 */
export const englishFieldGroups = [
  {
    id: "media",
    title: "Film, sound and 3D",
    note: "Production tools and gear",
    fieldIds: ["voice", "video", "music", "3d", "equipment", "gpu"],
  },
  {
    id: "work",
    title: "Office work and development",
    note: "Minutes, automation, code and learning",
    fieldIds: ["transcription", "automation", "development", "hosting", "education"],
  },
] as const;

/** 比較表の見出し（/tools?lang=en と同じ言い方）。 */
export const englishMatrixHeadings = ["Best suited to", "Pricing basis", "Check before choosing"] as const;

export type EnglishPage = { href: string; title: string; text: string };

/** 英語で読めるページ。 */
export const englishPages: EnglishPage[] = [
  {
    href: "/tools?lang=en",
    title: "Tool comparisons",
    text: "One shared test per field, the pricing basis of each candidate, and a cost estimate you can save as CSV.",
  },
  {
    href: "/en/tools/ai-approval",
    title: "Approval settings for Claude Code and Codex",
    text: "Pick what the AI may do without asking, and copy a settings file. No sign-up.",
  },
  {
    href: "/en/tools/game-text-check",
    title: "Check Japanese and English game text",
    text: "See which lines do not fit the box, which characters your font lacks and which markers broke. No sign-up.",
  },
  {
    href: "/en/works",
    title: "Works and stores",
    text: "Films, music and 3D assets we made, with players and store links.",
  },
  {
    href: "/en/tools/product-photo",
    title: "Match your product photos",
    text: "Compare product size, margins and background brightness in up to four photos, then save them aligned. Free, no sign-up.",
  },
  {
    href: "/en/tools/card-check",
    title: "Card artwork check",
    text: "Check bleed, resolution and text near the edge before you send a card to print. Free, no sign-up.",
  },
  {
    href: "/en/commission",
    title: "Commission a video",
    text: "What we make, what it starts from, and an email with three questions to fill in.",
  },
  {
    href: "/en/products",
    title: "Products to buy",
    text: "3D kits for Unity, Unreal Engine, Roblox and VRChat, with English descriptions, prices and store links.",
  },
  {
    href: "/en/products/source-check-demo",
    title: "Fix an AI draft in 3 questions",
    text: "Compare a made-up draft with its source, choose what to fix, and see the reasons. Free, no sign-up.",
  },
  {
    href: "/en/tools/draft-check",
    title: "Draft Check",
    text: "Paste your notes and an AI draft. See which numbers, dates, links and names changed. Free, no sign-up.",
  },
  {
    href: "/en/play/pump-whale",
    title: "Whale Pump",
    text: "Pump the gold handle up and down",
  },
  {
    href: "/en/play/wind-hamster",
    title: "Hamster Spin",
    text: "Spin the wheel along the arrows",
  },
  {
    href: "/en/play/island-flags",
    title: "Island Flags",
    text: "Plant flags and claim two crowns",
  },
  {
    href: "/en/play/alpaca-loom",
    title: "Alpaca Loom",
    text: "Weave three rows to match the pattern",
  },
  {
    href: "/en/play/dragon-scales",
    title: "Dragon Bites",
    text: "Feed the dragon three matching scales",
  },
  {
    href: "/en/play/beat-buddies",
    title: "Beat Buddies",
    text: "Hold a drum. Release as rings meet",
  },
  {
    href: "/en/play/prism-flutter",
    title: "Prism Flutter",
    text: "Tap each wing as it turns gold",
  },
  {
    href: "/en/play/tongue-trail",
    title: "Tongue Trail",
    text: "Link nearby bugs to reach gold",
  },
  {
    href: "/en/play/shadow-snack",
    title: "Shadow Snack",
    text: "Grab when the paw covers the fruit",
  },
  {
    href: "/en/play/hippo-relay",
    title: "Hippo Relay",
    text: "Pass water. Pour into the open mouth",
  },
  {
    href: "/en/play/pie-pals",
    title: "Pie Pals",
    text: "Tap a pie away from the paw",
  },
  {
    href: "/en/play/twin-freight",
    title: "Twin Freight",
    text: "Fill both cars to six",
  },
  {
    href: "/en/play/moon-bunny",
    title: "Gem Bunny",
    text: "Remember the gems. Tap in order",
  },
  {
    href: "/en/play/bird-balance",
    title: "Bird Balance",
    text: "Tap the plate with fewer birds",
  },
  {
    href: "/en/play/moth-rain",
    title: "Rain Garden",
    text: "Water the mushroom under the moth",
  },
  {
    href: "/en/play/duck-dock",
    title: "Duck Splash",
    text: "Tap the duck when the channels line up",
  },
  {
    href: "/en/play/planet-spool",
    title: "Planet Peel",
    text: "Tap the bright end, then the spool",
  },
  {
    href: "/en/play/moon-to-sun",
    title: "Moon to Sun",
    text: "Tap the middle moon of three",
  },
  {
    href: "/en/play/battery-skate",
    title: "Battery Skate",
    text: "Pick a lane with more charge",
  },
  {
    href: "/en/play/snow-cat-snap",
    title: "Snow Cat Snap",
    text: "Tap the camera on gold",
  },
  {
    href: "/en/play/crab-leap",
    title: "Crab Leap",
    text: "Swipe the crab toward the pearl",
  },
  {
    href: "/en/play/puff-brake",
    title: "Puff Brake",
    text: "Hold to inflate. Release at the gold ring",
  },
  {
    href: "/en/play/wing-twins",
    title: "Wing Twins",
    text: "Pick two butterflies with matching wings",
  },
  {
    href: "/en/play/panda-pocket",
    title: "Panda Pocket",
    text: "Slide the golden pocket under each falling star.",
  },
  {
    href: "/en/play/thunder-laundry",
    title: "Thunder Laundry",
    text: "Tap drums 1, 2, 3 to chase away the rain.",
  },
  {
    href: "/en/play/giraffe-bridge",
    title: "Giraffe Bridge",
    text: "Tap twice to line up the giraffes and help the calf cross.",
  },
  {
    href: "/en/play/snow-drop",
    title: "Snow Drop",
    text: "Drop the snow off three roofs without burying anyone below. Clean streaks score double, then triple.",
  },
  {
    href: "/en/play/sudsy-paws",
    title: "Sudsy Paws",
    text: "Rub the mud off a cat in one wipe, and keep your finger out of his eyes.",
  },
  {
    href: "/en/play/sock-snap",
    title: "Sock Snap",
    text: "A clothes-peg crocodile has a sock in his mouth. Tap the one that is different, fast.",
  },
  {
    href: "/en/play/spot-the-odd-trunk",
    title: "Spot the Odd Trunk",
    text: "One space elephant points its trunk the wrong way. Find it to win more time.",
  },
  {
    href: "/en/play/carry-chairs-quietly",
    title: "Carry Chairs Quietly",
    text: "Hold to tiptoe across a snoring giant with a chair on your head. Stop before the snore does.",
  },
  {
    href: "/en/play/fox-hat-bluff",
    title: "Fox Hat Bluff",
    text: "A chick hides under one of two hats. Follow it while the fox tries to fool you.",
  },
  {
    href: "/en/play/rice-ball-roll",
    title: "Rice Ball Roll",
    text: "One button. Jump the spikes and roll as many slopes as you can.",
  },
  {
    href: "/en/play/pop-the-flock",
    title: "Pop the Flock",
    text: "Pop groups of bubbles on a woolly sheep for 30 seconds. The order you pop them in changes your score.",
  },
  {
    href: "/en/play/star-fishing",
    title: "Star Fishing",
    text: "A cat in a boat, a ring under the sea, and 15 stars in 30 seconds. Tap when one is in the middle.",
  },
  {
    href: "/en/tools/input-lab",
    title: "Game input lab",
    text: "Try two common game bugs before and after the fix: repeated jumps and fast diagonals. Free, no sign-up.",
  },
  {
    href: "/en/what-if",
    title: "What if?",
    text: "Three picture stories about size: a drained ocean, a sheet of paper folded to the Moon, and a Sun as big as a watermelon.",
  },
  {
    href: "/en/play/gold-knot",
    title: "Gold Knot",
    text: "A music visualizer for your own songs. Save a 15-second clip. Your song stays on your device.",
  },
  {
    href: "/en/works/street-walks",
    title: "Street Walks",
    text: "Four small made-up streets you can walk in your browser. Go into the shops and pick things up.",
  },
  {
    href: "/en/works/yorube",
    title: "Yorube Mart kit",
    text: "What the FBX files include, what they leave out, and a layout sketch to try.",
  },
  {
    href: "/legal#privacy",
    title: "Privacy policy",
    text: "The English section sits below the Japanese one on the same page.",
  },
];

/** 日本語のみのページ。リンクの文言で日本語であることを伝える。 */
export const japaneseOnlyPages: EnglishPage[] = [
  {
    href: "/ai-use-cases",
    title: "Step-by-step guides",
    text: "Work procedures with prompts to copy, such as meeting minutes, weekly reports and email replies.",
  },
  {
    href: "/free",
    title: "Free starter kit",
    text: "A note template, ten prompts and a one-week guide. Opens on this site without sign-up.",
  },
  {
    href: "/about",
    title: "About, editorial and advertising policy",
    text: "Who runs the site, how articles are checked and how advertising is labelled.",
  },
];
