import type { GuideSection } from "@/types/content";

export const guideSections: GuideSection[] = [
  {
    id: "what-is-ai-note",
    title: "AIノートとは何か",
    description:
      "AIに投げるためだけのメモではなく、自分の観察、素材、依頼、判断、次の行動を1つにまとめる作業ノートです。",
    points: [
      "事実、気づき、仮説、依頼文を分けて残す",
      "AIの回答をそのまま保存せず、自分の判断を追記する",
      "あとで記事、TODO、教材、商品案に変えやすい形で残す",
    ],
  },
  {
    id: "difference",
    title: "普通のメモとの違い",
    description:
      "普通のメモは思考の保管場所になりがちですが、AIノートは次の生成や改善に使う入力データとして整えます。",
    points: [
      "背景と目的を先に書く",
      "AIに依頼したい処理を明確にする",
      "出力形式を指定し、再利用しやすくする",
    ],
  },
  {
    id: "ai-ready-notes",
    title: "AIに渡しやすいメモの取り方",
    description:
      "AIが迷わないように、素材、条件、制約、欲しい出力を短い見出しで分けます。",
    points: [
      "素材: 会議メモ、読書メモ、思いつき、引用元を置く",
      "目的: 要約、TODO化、記事化、学習ノート化などを選ぶ",
      "条件: 読者、文字数、口調、除外したい内容を書く",
    ],
  },
  {
    id: "conversion-flow",
    title: "要約、TODO化、記事化、学習ノート化の流れ",
    description:
      "同じ素材でも、目的を変えることで複数の成果物に変えられます。まずは1つのメモから4種類の出力を試します。",
    points: [
      "要約: 重要点と判断材料を取り出す",
      "TODO化: 次の行動、期限、担当を整理する",
      "記事化: 読者の課題、見出し、本文の順に変換する",
      "学習ノート化: 用語、理解、疑問、復習問題に分ける",
    ],
  },
];

/**
 * 無料キットの基本テンプレートに並んでいる6つの欄。
 * public/free-starter-kit/ai-note-basic-template.md と同じ順、同じ内容にそろえる。
 */
export const noteTemplateOutline: { title: string; text: string }[] = [
  { title: "目的", text: "このノートで解決したいこと、誰のために整理するか、最終的に作りたい形。" },
  { title: "今日の入力", text: "読んだ記事・動画・ニュース・会議メモ、重要だと思った情報、まだ分からないこと。" },
  { title: "AIへの依頼", text: "依頼文と、そこに貼る素材。" },
  { title: "返ってきた要点", text: "AIの返答から残す要点を3つ。" },
  { title: "自分の判断", text: "納得した点、そのまま使わない点、自分の読者や仕事に合わせて言い換える点。" },
  { title: "次に使う形", text: "記事、業務メモなど、このノートを次に何へ使うか。" },
];

/** ガイドを読んだあとに開くページ。 */
export const guideNextPages: { label: string; href: string; text: string }[] = [
  {
    label: "仕事別の手順",
    href: "/ai-use-cases",
    text: "会議メモ、メール返信、週報など、やりたいことごとの進め方と依頼文。",
  },
  { label: "プロンプト集", href: "/prompts", text: "用途ごとに、そのまま貼って使える依頼文。" },
  { label: "ワークフロー", href: "/workflows", text: "メモから成果物までの、作業の流れ。" },
  {
    label: "記事ライブラリ",
    href: "/library",
    text: "試した記録はnoteに、整理した手順はこのサイトに置いています。両方をここから探せます。",
  },
];
