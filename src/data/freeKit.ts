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
