import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";
import { comparisonGuides } from "@/data/comparisonGuides";
import { fields } from "@/data/comparisonLibrary";

/**
 * 「仕事から選ぶ」入口のデータ。
 *
 * - 手順記事の題名・説明・目安時間は aiUseCaseRegistry から引く（ここに複製しない）。
 * - 比較分野の候補名は comparisonLibrary から引く。
 * - 価格、実測値、更新日はここに書かない。各ページのデータを正とする。
 */

export type JobKind = "手順" | "比較" | "記事" | "計算ツール" | "設定ツール" | "点検ツール" | "印刷する紙";

export type JobEntry = {
  id: string;
  /** 読者の言葉で書いた仕事の名前 */
  job: string;
  /** リンク先で分かること */
  gain: string;
  href: string;
  kind: JobKind;
  /** 目安時間など。データから引けるときだけ入れる */
  meta?: string;
  /** 広告を含む記事へのリンク。一覧の下に承認済みの案内文を添える */
  hasAd?: boolean;
};

/** 広告を含む記事（承認済みの2本）。 */
const adBearingPaths = new Set([
  "/ai-use-cases/meeting-notes-to-minutes",
  "/tools/elevenlabs",
]);

/** 広告を含む記事へのリンクに添える、承認済みの案内文。 */
export const adNotice = "リンク先の記事には広告が含まれます。";

export function hasAd(href: string) {
  return adBearingPaths.has(href.split("#")[0]);
}

/** 「AIで〜する方法」を、一覧で読みやすい「〜する」の形にする。 */
export function jobLabel(title: string) {
  return title.replace(/｜.*$/, "").replace(/^AIで/, "").replace(/方法$/, "");
}

export function guideJob(slug: string): JobEntry | undefined {
  const guide = publishedAiUseCases.find((item) => item.slug === slug);
  if (!guide) return undefined;
  const href = `/ai-use-cases/${guide.slug}`;
  return {
    id: guide.slug,
    job: jobLabel(guide.title),
    gain: guide.description,
    href,
    kind: "手順",
    meta: guide.timeToTry,
    hasAd: hasAd(href),
  };
}

/** はじめての人に最初の一本として案内する手順（/start）。 */
export const starterGuideSlugs = ["meeting-notes-to-minutes", "write-email-reply", "make-weekly-report"];

/** 無料キットのテンプレートを当てはめやすい手順（/free, /library）。 */
export const kitCompanionSlugs = ["meeting-notes-to-minutes", "make-weekly-report", "make-prompt-template"];

/** slug の並びを、公開済みの手順だけの JobEntry に変える。 */
export function guideJobs(slugs: readonly string[]): JobEntry[] {
  return slugs.map(guideJob).filter((item): item is JobEntry => Boolean(item));
}

/** 比較分野を、読者が口にする仕事の名前で呼ぶ。 */
const comparisonJobNames: Record<string, string> = {
  voice: "動画にナレーションを付ける",
  transcription: "会議を文字起こしする",
  video: "動画の素材を作る",
  "3d": "3D素材を用意する",
  development: "AIに実装を手伝わせる",
  automation: "受付から通知までを自動化する",
  gpu: "クラウドGPUを借りる",
  hosting: "サイトの置き場所を決める",
  music: "曲を仕上げる",
  equipment: "収録機材を選ぶ",
  education: "講座や教材を選ぶ",
};

export function comparisonJob(id: string): JobEntry | undefined {
  const guide = comparisonGuides.find((item) => item.id === id);
  const field = fields[id];
  if (!guide || !field) return undefined;
  return {
    id: `compare-${id}`,
    job: comparisonJobNames[id] ?? guide.title.ja,
    gain: `比べる候補　${field.candidates.map((candidate) => candidate.name).join("／")}`,
    href: `/tools#${id}`,
    kind: "比較",
    meta: guide.title.ja,
  };
}

/** トップページの比較分野（全11分野は /tools に並ぶ）。 */
export const homeComparisonIds = ["voice", "transcription", "video", "3d", "development", "automation"];

/** 契約前に「無料の範囲で足りるか」を確かめる記事。 */
export const freeTierArticles: JobEntry[] = [
  {
    id: "elevenlabs",
    job: "英語ナレーションは月いくらで何本作れるか",
    gain: "ElevenLabsのプラン別の字数と、公開した台本の字数から出した本数の目安。",
    href: "/tools/elevenlabs",
    kind: "記事",
    hasAd: true,
  },
  {
    id: "meshy",
    job: "3D小物は無料版で月に何個作って保存できるか",
    gain: "Meshyの無料版とProの違いを、1個に使う生成回数ごとに並べた見積もり。",
    href: "/tools/meshy",
    kind: "記事",
  },
];

/** 広告を含む記事（/about の「広告の表示」で、記事名を示すために使う）。 */
export const adBearingArticles: JobEntry[] = [
  guideJob("meeting-notes-to-minutes"),
  ...freeTierArticles.filter((article) => article.hasAd),
].filter((item): item is JobEntry => Boolean(item));

/** 登録なしで使える計算ツール。 */
export const calculators: JobEntry[] = [
  {
    id: "ai-approval",
    job: "AIの確認を、必要な所だけにする",
    gain: "任せる仕事と毎回聞く仕事を選ぶと、Claude CodeとCodexの設定ができます。",
    href: "/tools/ai-approval",
    kind: "設定ツール",
  },
  {
    id: "game-text-check",
    job: "ゲームの日本語と英語の文を点検する",
    gain: "枠に入らない文、フォントに無い字、訳でこわれた印が、行の番号で分かります。文は送りません。",
    href: "/tools/game-text-check",
    kind: "点検ツール",
  },
  {
    id: "product-photo",
    job: "商品写真の大きさと余白をそろえる",
    gain: "4枚まで並べて、大きさ、余白、背景の明るさの差を数字で比べ、そろえた画像を保存できます。写真は外へ送りません。",
    href: "/tools/product-photo",
    kind: "計算ツール",
  },
  {
    id: "draft-check",
    job: "AIの原稿で、変わった数字やリンクを探す",
    gain: "元のメモと原稿を貼ると、合わない数字・日付・リンク・名前に印が付きます。文は外へ送りません。",
    href: "/tools/draft-check",
    kind: "計算ツール",
  },
  {
    id: "card-check",
    job: "名刺・カードの画像を入稿前に点検する",
    gain: "塗り足し、解像度、端に近い文字を調べ、何mm動かすかを示します。画像は外へ送りません。",
    href: "/tools/card-check",
    kind: "計算ツール",
  },
  {
    id: "input-lab",
    job: "ゲームのジャンプと、ななめ移動のまちがいを試す",
    gain: "押しっぱなしで何度もとぶ、ななめだけ速い。よくある2つのまちがいを、直す前と後で動かして比べられます。",
    href: "/tools/input-lab",
    kind: "計算ツール",
  },
  {
    id: "otoawase",
    job: "話している間だけ、曲を小さくする",
    gain: "声の録音と曲を入れると、話し声に合わせて曲が下がります。できた音はWAVで保存できます。ファイルは外へ送りません。",
    href: "/tools/otoawase",
    kind: "計算ツール",
  },
  {
    id: "payment-check",
    job: "請求額と入金額を照らし合わせる",
    gain: "2列で貼ると、未入金・一部入金・入金済みと残額が分かります。入力は送信も保存もしません。",
    href: "/tools/payment-check",
    kind: "計算ツール",
  },
  {
    id: "statistics-formula",
    job: "統計でどの式を使うか決める",
    gain: "3つの質問に答えると、平均の信頼区間・z検定・t検定のどれを使うかと理由が分かります。",
    href: "/tools/statistics-formula",
    kind: "計算ツール",
  },
  {
    id: "ota-shogakukin",
    job: "大田区の高校進学の奨学金と、入学金の日を並べる",
    gain: "一人8万円の給付型奨学金（申込は1月8日まで）の要点と、学校に払う日を書く欄が、A4で1枚に入ります。無料で印刷できます。",
    href: "/print/ota-shogakukin",
    kind: "印刷する紙",
  },
];

/** 「こんなときは、どこを開くか」の対応表（/start）。 */
export const readerNeeds: { need: string; links: { label: string; href: string }[] }[] = [
  { need: "仕事の進め方を知りたい", links: [{ label: "仕事別の手順", href: "/ai-use-cases" }] },
  { need: "どの道具にするか決めたい", links: [{ label: "AIツール比較", href: "/tools" }] },
  {
    need: "契約の前に、無料の範囲で足りるか確かめたい",
    links: freeTierArticles.map((article) => ({ label: article.job, href: article.href })),
  },
  { need: "記録の型がほしい", links: [{ label: "無料スターターキット", href: "/free" }] },
  { need: "作例を見たい・聞きたい", links: [{ label: "作品と販売先", href: "/works" }] },
  {
    need: "だれが、どう確かめて書いているか知りたい",
    links: [{ label: "運営・編集・広告の方針", href: "/about" }],
  },
];
