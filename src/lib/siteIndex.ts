import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";
import { comparisonGuides } from "@/data/comparisonGuides";
import { fields } from "@/data/comparisonLibrary";
import { calculators, freeTierArticles, hasAd } from "@/data/jobs";

/**
 * サイト内検索の索引。公開中のページだけを、既存データから組み立てる。
 * サーバー側で作り、検索部品（SiteSearch）へそのまま渡す。
 */
export type SearchEntry = {
  title: string;
  text: string;
  href: string;
  kind: string;
  /** 検索だけに使う語（分類、タグ、製品名など） */
  keys: string;
  /** 広告を含む記事へのリンク */
  ad?: boolean;
};

const guideEntries: SearchEntry[] = publishedAiUseCases.map((guide) => {
  const href = `/ai-use-cases/${guide.slug}`;
  return {
    title: guide.title,
    text: guide.description,
    href,
    kind: "手順",
    keys: [guide.category, ...(guide.tags ?? [])].join(" "),
    ad: hasAd(href) || undefined,
  };
});

const comparisonEntries: SearchEntry[] = comparisonGuides.map((guide) => {
  const candidates = fields[guide.id]?.candidates ?? [];
  return {
    title: `${guide.title.ja}のツール比較`,
    text: `比べる候補　${candidates.map((candidate) => candidate.name).join("／")}`,
    href: `/tools#${guide.id}`,
    kind: "比較",
    keys: [guide.title.en, guide.choices.ja, ...candidates.flatMap((candidate) => candidate.ja)].join(" "),
  };
});

const toolEntries: SearchEntry[] = [...freeTierArticles, ...calculators].map((item) => ({
  title: item.job,
  text: item.gain,
  href: item.href,
  kind: item.kind,
  keys: item.id,
  ad: item.hasAd || undefined,
}));

const pageEntries: SearchEntry[] = [
  {
    title: "無料スターターキット",
    text: "基本テンプレート、プロンプト10個、1週間導入ガイドをその場で開けます。",
    href: "/free",
    kind: "無料配布",
    keys: "テンプレート プロンプト 無料 ダウンロード キット",
  },
  {
    title: "はじめての方へ",
    text: "最初の進め方と、目的別にどのページを開くかの案内。",
    href: "/start",
    kind: "案内",
    keys: "初心者 入門 読む順番 使い方",
  },
  {
    title: "AIノート完全ガイド",
    text: "AIに渡しやすいメモの取り方と、要約・TODO化・記事化・学習ノート化の流れ。",
    href: "/guides",
    kind: "資料",
    keys: "AIノート メモ 基本 ガイド",
  },
  {
    title: "プロンプト集",
    text: "会議、読書、学習など用途ごとに、そのまま貼って使える依頼文。",
    href: "/prompts",
    kind: "資料",
    keys: "依頼文 コピペ テンプレート",
  },
  {
    title: "ワークフロー",
    text: "会議メモから議事録、読書メモから学習ノートなど、作業ごとの流れ。",
    href: "/workflows",
    kind: "資料",
    keys: "手順 流れ 業務",
  },
  {
    title: "記事ライブラリ",
    text: "noteの記事と、テーマ別の記事・作品をまとめて探せます。",
    href: "/library",
    kind: "案内",
    keys: "note 記事 一覧 ライブラリ",
  },
  {
    title: "商品と無料キット",
    text: "国の入札準備表、記事の校正キット、3D素材、商品の動画の依頼、無料の物を、使い道から選べます。",
    href: "/products",
    kind: "案内",
    keys: "商品 販売 BOOTH 3D 素材 入札 清掃 校正 出典",
  },
  {
    title: "記事の校正キット",
    text: "記事の数字と、出典を写した帳面を照らす道具。完成例、手順、必要な環境、値段、よくある質問。",
    href: "/products/source-check-kit",
    kind: "商品",
    keys: "校正 出典 数字 点検 記事 ファクトチェック Python BOOTH 値段",
  },
  {
    title: "AIの原稿を直す3問",
    text: "架空の社内報を元の資料と見比べ、直す所を選ぶ無料の練習。採点と理由つきです。",
    href: "/products/source-check-demo",
    kind: "練習",
    keys: "体験版 無料 社内報 研修 広報 校正 ファクトチェック 割合 分母",
  },
  {
    title: "職場で使う",
    text: "校正キットを仕事で使う時の範囲、導入の手順、支払いと受け取り、印刷できる社内説明用の1枚。",
    href: "/for-work",
    kind: "案内",
    keys: "会社 法人 業務 稟議 社内 導入 利用条件 人数 印刷",
  },
  {
    title: "記事の校正キットの見本",
    text: "元の資料は2月、写した表は4月。このずれを、点検の画面で見つける所まで見られます。",
    href: "/products/source-check-sample",
    kind: "見本",
    keys: "校正 出典 数字 点検 記事 ファクトチェック",
  },
  {
    title: "作品と販売先",
    text: "映像、音楽、3D素材の公開作品と、掲載しているストア。",
    href: "/works",
    kind: "作品",
    keys: "3D BOOTH YouTube 映像 音楽 素材 よるべマート",
  },
  {
    title: "調べて作ったサイト",
    text: "補助金、粗大ごみ、退去費用、内申点など、公式の資料を比べた7つのサイト。",
    href: "/sites",
    kind: "作品",
    keys: "補助金 粗大ごみ 退去費用 入学金 害獣 内申点 通信制高校 学費",
  },
  {
    title: "運営・編集・広告の方針",
    text: "運営者、記事の確かめ方、広告の表示、問い合わせ先。",
    href: "/about",
    kind: "案内",
    keys: "運営者 編集方針 広告 問い合わせ 訂正",
  },
  {
    title: "更新情報",
    text: "新しく公開した記事・動画・商品と、サイトの更新履歴。",
    href: "/updates",
    kind: "案内",
    keys: "新着 変更履歴",
  },
];

export const siteSearchEntries: SearchEntry[] = [
  ...guideEntries,
  ...comparisonEntries,
  ...toolEntries,
  ...pageEntries,
];

/** 手順記事だけの索引（手順一覧ページ用）。 */
export const guideSearchEntries = guideEntries;
