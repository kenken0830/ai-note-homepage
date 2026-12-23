// 公式の資料をAIと調べて作った、別アドレスのサイト。数字は各サイトの公開中の説明と合わせる。
export type ResearchSite = {
  id: string;
  name: string;
  url: string;
  question: string;
  summary: string;
  pages: { label: string; url: string }[];
  /** 見出しの絵に写真がある時、作者を載せたページ */
  photoCreditUrl?: string;
};

export const researchSites: ResearchSite[] = [
  {
    id: "hojokurabe",
    photoCreditUrl: "https://hojokurabe.vercel.app/photos.html",
    name: "補助くらべ",
    url: "https://hojokurabe.vercel.app/",
    question: "東京23区で、使える補助金はある？",
    summary: "人間ドック、エアコン、猫の手術、ホームページなど、19の使い道の補助を区ごとに比べられます。",
    pages: [
      { label: "区ごとの展示会の補助", url: "https://hojokurabe.vercel.app/tenjikai.html" },
      { label: "調べて分かった事のまとめ", url: "https://hojokurabe.vercel.app/data.html" },
    ],
  },
  {
    id: "sodai",
    photoCreditUrl: "https://sodai-ikura.vercel.app/about.html",
    name: "粗大ごみいくら",
    url: "https://sodai-ikura.vercel.app/",
    question: "このソファ、捨てるのにいくらかかる？",
    summary: "40の品物の粗大ごみ料金を、東京23区の公式の品目表から比べられます。",
    pages: [],
  },
  {
    id: "taikyo",
    photoCreditUrl: "https://taikyo-monosashi.vercel.app/about.html",
    name: "退去費用のものさし",
    url: "https://taikyo-monosashi.vercel.app/",
    question: "退去の時、壁紙や掃除代はだれが払う？",
    summary: "国の指針の計算と、UR・公社・公営住宅34か所の決まりから、負担の目安が分かります。",
    pages: [
      { label: "掃除代の特約で見る3つの点", url: "https://taikyo-monosashi.vercel.app/tokuyaku.html" },
      { label: "間取り別の掃除代の相場", url: "https://taikyo-monosashi.vercel.app/souba.html" },
    ],
  },
  {
    id: "nyugaku",
    photoCreditUrl: "https://nyugaku-okane.vercel.app/about.html",
    name: "入学のお金くらべ",
    url: "https://nyugaku-okane.vercel.app/",
    question: "入学の前に、受け取れるお金はある？",
    summary: "高校と大学の入学準備金、入学金の補助、貸付を183件比べられます。",
    pages: [{ label: "23区の入学準備金の比較", url: "https://nyugaku-okane.vercel.app/ku.html" }],
  },
  {
    id: "gaiju",
    photoCreditUrl: "https://uchi-ni-deta.vercel.app/about.html",
    name: "うちに出た",
    url: "https://uchi-ni-deta.vercel.app/",
    question: "ハチの巣やネズミ、役所は来てくれる？",
    summary: "64の市と区について、駆除に来るか、わなを貸すか、補助金が出るかを比べられます。",
    pages: [{ label: "屋根裏のハクビシンと市役所の対応", url: "https://uchi-ni-deta.vercel.app/yaneura.html" }],
  },
  {
    id: "naishin",
    name: "内申ノート",
    url: "https://naishin-note.vercel.app/",
    question: "うちの県の内申点は、何点満点？",
    summary: "通知表の評定を入れると、47都道府県それぞれの決まりで内申点を計算できます。",
    pages: [{ label: "都立高校の総合得点と当日点の計算", url: "https://naishin-note.vercel.app/kansan.html" }],
  },
  {
    id: "tsushin",
    name: "通信制の学費レシート",
    url: "https://tsushin-gakuhi.vercel.app/",
    question: "通信制高校は、3年間でいくらかかる？",
    summary: "私立28校と公立47都道府県の学費を、国の支援を引いた後の額で計算できます。",
    pages: [{ label: "スクーリングの日数と費用の比較", url: "https://tsushin-gakuhi.vercel.app/tokou.html" }],
  },
];
