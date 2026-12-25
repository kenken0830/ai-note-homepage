// 連載「AIと1人で会社を作る」の全体のページ（/ai-company と /en/ai-company）。
// 数を直す時は、日本語と英語の両方と asOf を直す。売上・売れた数は載せない。
type Link = { label: string; href: string };
type Job = { name: string; count: string; how: string; links: Link[]; seen: string; next: string };
type Episode = { image: string; part: string; title: string; result: string; href?: string };
type Video = { image: string; title: string; href: string };

export type AiCompanyCopy = {
  metaTitle: string; metaDescription: string; eyebrow: string; title: string[]; lead: string;
  jobsTitle: string; labels: { how: string; where: string; seen: string; next: string };
  jobs: Job[];
  rolesTitle: string; roles: [string, string][];
  episodesTitle: string; episodesLead: string; soon: string; read: string; episodes: Episode[];
  videosTitle: string; videos: Video[]; watch: string;
  asOf: string;
};

const url = {
  note: "https://note.com/life_to_ai", qiita: "https://qiita.com/bonny_james01", zenn: "https://zenn.dev/kmn",
  medium: "https://medium.com/@bonnyjames0830", substack: "https://factoryosweekly.substack.com",
  cats: "https://www.roblox.com/games/134349100658775", mochi: "https://www.roblox.com/games/115711727795040",
  booth: "https://d-studio.booth.pm/", fab: "https://www.fab.com/sellers/D-Studio%203D%20Assets",
  unity: "https://assetstore.unity.com/publishers/155066",
  apps: "https://chiisana-app.vercel.app", mikomi: "https://kurashi-mikomi.vercel.app",
  moshimo: "https://www.youtube.com/channel/UCDhaDAODjzkQ3I4o_SGhOyw",
  lta: "https://www.youtube.com/channel/UCB_vunTy-KQEqGw9vJdr9qg",
  dj: "https://www.youtube.com/channel/UCm2iekYrBj5vMftPkv9UOhQ",
  videoGame: "https://youtu.be/kpeF5XCZ-Ao", videoDj: "https://youtu.be/kz0f5ywLk8w",
} as const;

export const aiCompany: Record<"ja" | "en", AiCompanyCopy> = {
  ja: {
    metaTitle: "AIと1人で会社を作る",
    metaDescription: "1人とAIで、記事・動画・ゲーム・3D・アプリ・ホームページ・音楽の7つを作っています。どう作り、どこに出し、どれだけ見られたかを全部見せます。",
    eyebrow: "作っている会社",
    title: ["AIと1人で、", "会社を作る。"],
    lead: "作っている物は7つ。どのAIで作り、どこに出し、どれだけ見られたか。まだ数えていない物は「まだ」と書いて、そのまま見せます。",
    jobsTitle: "7つの仕事の、今",
    labels: { how: "作り方", where: "出した場所", seen: "見られた数", next: "次にする事" },
    jobs: [
      { name: "記事", count: "1,083本", how: "ClaudeとCodexが下書きと点検", links: [{ label: "note", href: url.note }, { label: "Qiita", href: url.qiita }, { label: "Zenn", href: url.zenn }, { label: "Medium", href: url.medium }, { label: "Substack", href: url.substack }], seen: "noteは1か月で2,611回。Qiitaは31本で7,074回", next: "1本ずつでなく、続き物にする" },
      { name: "動画", count: "14本", how: "Claudeが台本と絵を動かすプログラムを書く。声はFish Audio", links: [{ label: "Life to AI", href: url.lta }, { label: "もしも行き", href: url.moshimo }], seen: "3日で10,350回。短い7本が10,125回", next: "短い動画から長い動画への道を作る" },
      { name: "ゲーム", count: "2本", how: "ClaudeとCodexがLuauで書き、Luneでテスト", links: [{ label: "もちもち牧場", href: url.mochi }, { label: "ねこをつんで月まで！", href: url.cats }], seen: "まだ数えていない", next: "次の日も遊びたくなる形に直す" },
      { name: "3D", count: "102点", how: "ClaudeがBlenderとUnityの台本を書く", links: [{ label: "BOOTH", href: url.booth }, { label: "Fab", href: url.fab }, { label: "Unity", href: url.unity }], seen: "BOOTHのページは5週間で1,340回", next: "週に2点ずつ足す" },
      { name: "アプリ", count: "8本", how: "Claudeが書き、Vercelで公開", links: [{ label: "ちいさなアプリ棚", href: url.apps }], seen: "まだ数えていない", next: "本物のスマホで確かめる" },
      { name: "ホームページ", count: "8つ", how: "公式の資料を表にして、Pythonでページにする", links: [{ label: "調べて作ったサイト", href: "/sites" }, { label: "くらしの見込み", href: url.mikomi }], seen: "まだ数えていない", next: "今ある所にページを足す" },
      { name: "音楽", count: "238作品", how: "曲はSuno。映像はClaudeが書いた光のプログラム", links: [{ label: "An Anonymous Tune", href: url.dj }], seen: "4Kの映像を付けた新しい曲は、2日で23回", next: "曲を、映像と一緒に出す" },
    ],
    rolesTitle: "だれが、何をしているか",
    roles: [
      ["人（1人）", "何を作るか決める。使ってみる。出すかどうか決める。"],
      ["Claude Code", "作る中心。プログラムを書き、動かし、失敗したら直す。"],
      ["Codex", "毎日の小さな直しと、映像の元になる絵。"],
      ["ふつうのプログラム", "組み立て、テスト、公開。合格かどうかは、作ったAIではなく、ここが決める。"],
    ],
    episodesTitle: "できるまでの話",
    episodesLead: "1つの物ができるまでを、最初から結果まで順番に書きます。",
    soon: "近日公開", read: "読む",
    episodes: [
      { image: "mochi", part: "ゲーム編 第1回", title: "AIはゲームを11分で作った。公開できたのは、39日目だった", result: "Robloxで公開中" },
      { image: "cat-tower", part: "ゲーム編 第2回", title: "1本目のゲームは39日。2本目は、頼んでから7時間で公開できた", result: "Robloxで公開中" },
      { image: "sodatsu", part: "3D編 第1回", title: "夜中に頼んだ3Dが、朝には15個、売り場に並んだ", result: "出した日に347回。うち250回は無料の3つ" },
      { image: "midnight", part: "音楽編 第1回", title: "AIと一晩で、曲と4Kの映像を作った", result: "2日で23回" },
    ],
    videosTitle: "動画で見る", watch: "YouTubeで見る",
    videos: [
      { image: "video-game", title: "AIに頼んで作った、ゲームの作り方。全手順", href: url.videoGame },
      { image: "video-midnight", title: "Midnight Voltage｜黒い鏡の巨人（強い光と点滅があります）", href: url.videoDj },
    ],
    asOf: "動画と新しい曲の数は2026年12月25日の朝、noteは11月26日から12月23日まで、BOOTHは11月20日から12月24日までのものです。ゲームを遊べるのは16歳以上の人です。",
  },
  en: {
    metaTitle: "Building a company with AI",
    metaDescription: "One person and AI make articles, videos, games, 3D models, apps, websites and music. See how each is made, where it is published and how many people have seen it.",
    eyebrow: "The company",
    title: ["One person and AI,", "building a company."],
    lead: "We make seven kinds of things. This page shows which AI makes each one, where it is published and how often it has been seen. If something isn’t counted yet, it says so.",
    jobsTitle: "The seven, right now",
    labels: { how: "How it’s made", where: "Published on", seen: "Seen so far", next: "Next" },
    jobs: [
      { name: "Articles", count: "1,083", how: "Drafted and checked by Claude and Codex", links: [{ label: "note (JA)", href: url.note }, { label: "Qiita (JA)", href: url.qiita }, { label: "Zenn (JA)", href: url.zenn }, { label: "Medium", href: url.medium }, { label: "Substack", href: url.substack }], seen: "2,611 opens on note in a month. 7,074 views for 31 posts on Qiita", next: "Tell connected stories instead of one-offs" },
      { name: "Videos", count: "14", how: "Scripts and animation code by Claude, voice by Fish Audio", links: [{ label: "Life to AI (JA)", href: url.lta }, { label: "Moshimo-yuki (JA)", href: url.moshimo }], seen: "10,350 views in three days, 10,125 of them on 7 short ones", next: "Lead people from short videos to long ones" },
      { name: "Games", count: "2", how: "Written in Luau by Claude and Codex, tested with Lune", links: [{ label: "Giant Mochi Meadow", href: url.mochi }, { label: "Stack Cats to the Moon!", href: url.cats }], seen: "Not counted yet", next: "Give players a reason to return the next day" },
      { name: "3D models", count: "102", how: "Blender and Unity scripts written by Claude", links: [{ label: "BOOTH", href: url.booth }, { label: "Fab", href: url.fab }, { label: "Unity", href: url.unity }], seen: "1,340 views on BOOTH pages in five weeks", next: "Add two items a week" },
      { name: "Apps", count: "8", how: "Written by Claude, hosted on Vercel", links: [{ label: "Small app shelf (JA)", href: url.apps }], seen: "Not counted yet", next: "Test on real phones" },
      { name: "Websites", count: "8", how: "Official records turned into tables, then pages, with Python", links: [{ label: "Research sites (JA)", href: "/sites" }, { label: "Kurashi no Mikomi (JA)", href: url.mikomi }], seen: "Not counted yet", next: "Add pages to the sites we have" },
      { name: "Music", count: "238", how: "Songs from Suno, visuals from light effects coded by Claude", links: [{ label: "An Anonymous Tune", href: url.dj }], seen: "Our newest track with a 4K video got 23 views in two days", next: "Release songs together with visuals" },
    ],
    rolesTitle: "Who does what",
    roles: [
      ["One person", "Decides what to make, tries it and decides whether it ships."],
      ["Claude Code", "The main builder. It writes code, runs it and fixes it when it breaks."],
      ["Codex", "Small daily fixes, and source images for the visuals."],
      ["Plain programs", "Building, testing and publishing. They decide what passes, not the AI that made it."],
    ],
    episodesTitle: "How each one was made",
    episodesLead: "Each story follows one product from the first request to the result.",
    soon: "Coming soon", read: "Read",
    episodes: [
      { image: "mochi", part: "Games, part 1", title: "AI built my game in 11 minutes. Publishing it took 39 days", result: "Live on Roblox" },
      { image: "cat-tower", part: "Games, part 2", title: "My first AI-built game took 39 days. The second took 7 hours", result: "Live on Roblox" },
      { image: "sodatsu", part: "3D, part 1", title: "I asked AI for 3D models at midnight. By 9 a.m., 15 were in the shop", result: "347 views on day one, 250 on the three free items" },
      { image: "midnight", part: "Music, part 1", title: "One night with AI: one song, one 4K video", result: "23 views in two days" },
    ],
    videosTitle: "Watch", watch: "Watch on YouTube",
    videos: [
      { image: "video-game", title: "How I made a Roblox game with AI, step by step (in Japanese)", href: url.videoGame },
      { image: "video-midnight", title: "Midnight Voltage: 4K techno visual (contains flashing lights)", href: url.videoDj },
    ],
    asOf: "Video numbers are from the morning of December 25, 2026. note covers November 26 to December 23, and BOOTH covers November 20 to December 24. The games are for players aged 16 and over.",
  },
};
