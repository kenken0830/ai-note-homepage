/**
 * 無料スターターキットのファイル一覧（public/free-starter-kit/ に置いたMarkdown）。
 * 並び順は、はじめて使うときに開く順番。
 */
export type FreeKitFile = {
  id: string;
  /** 開く順番を伝える短いラベル */
  step: string;
  title: string;
  /** ファイルに実際に書いてあること */
  description: string;
  href: string;
};

export const freeKitFiles: FreeKitFile[] = [
  {
    id: "template",
    step: "まずこれを開く",
    title: "AIノート基本テンプレート",
    description: "目的、今日の入力、AIへの依頼、返ってきた要点、自分の判断、次に使う形を1枚に残す型です。",
    href: "/free-starter-kit/ai-note-basic-template.md",
  },
  {
    id: "prompts",
    step: "次にコピーして試す",
    title: "コピペ用プロンプト10個",
    description: "要点整理、初心者向けの言い換え、実務チェックリスト化など10個。「ここに素材を貼る」を差し替えて使います。",
    href: "/free-starter-kit/prompt-10-pack.md",
  },
  {
    id: "guide",
    step: "1週間だけ続ける",
    title: "1週間導入ガイド",
    description: "Day 1の目的決めからDay 7まで、1日に1つの作業と、その日に残す成果物を並べています。",
    href: "/free-starter-kit/seven-day-guide.md",
  },
  {
    id: "next",
    step: "次に読むページを選ぶ",
    title: "次に読むもの",
    description: "キットを使ったあとに読むページの一覧と、続けるためのコツ4つです。",
    href: "/free-starter-kit/read-next.md",
  },
  {
    id: "license",
    step: "利用条件を確認する",
    title: "利用条件",
    description: "個人利用と社内利用はできます。ファイル一式の再配布と販売はできません。正式な規約の前の暫定版です。",
    href: "/free-starter-kit/license.md",
  },
];

/**
 * 無料で配布しているPDFガイド（public/downloads/ に置いたファイル）。
 * 原稿は docs/free-guides/ のHTML。書き出し方は scripts/build-free-guide-pdf.mjs を参照。
 */
export type FreeGuide = {
  id: string;
  title: string;
  /** ガイドに実際に書いてあること */
  description: string;
  /** 目次から抜き出した主な中身 */
  contents: string[];
  href: string;
  /** 形式とページ数。ファイルを差し替えたら合わせて直す */
  format: string;
  /** 調査の基準日。料金や仕様はこの日時点 */
  researchedAt: string;
};

export const freeGuides: FreeGuide[] = [
  {
    id: "ai-anime-video",
    title: "AIアニメ動画の作り方 実践ガイド（2026年12月版）",
    description:
      "Kling 4.5、Seedance、MiniMax H3、Wan 2.2 などで作られているAIアニメ動画の作り方を、カメラワークの指定方法と、30〜45秒の1本を仕上げる手順にまとめました。",
    contents: [
      "最新モデルの比較と、Kling 4.5 で45秒を作る手順",
      "カメラワークの書き方：5つのルール、モデル別の語彙表、アニメ用語の言い換え",
      "Kling・MiniMax H3・Veo などのプロンプトテンプレート10本",
      "10工程の制作マニュアル、カット割り表、公開前の権利チェックリスト",
    ],
    href: "/downloads/ai-anime-video-guide.pdf",
    format: "PDF・21ページ",
    researchedAt: "2026年12月19日",
  },
];
