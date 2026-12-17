import type { Workflow } from "@/types/content";

export const workflows: Workflow[] = [
  {
    id: "meeting-to-minutes",
    title: "会議メモ → 議事録化",
    description:
      "会議中の粗いメモを、決定事項、TODO、確認事項に分けて共有できる形へ整えます。",
    steps: [
      "会議中は発言をきれいに書かず、決定、疑問、TODOだけ印を付ける",
      "会議後にAIへ整理を依頼し、不足している責任者や期限を洗い出す",
      "自分で判断理由を追記し、共有用の議事録にする",
    ],
    output: "決定事項、TODO、未決事項、次回確認項目",
    relatedGuideSlug: "meeting-notes-to-minutes",
    promptCategoryIds: ["meeting"],
  },
  {
    id: "reading-to-learning",
    title: "読書メモ → 学習ノート化",
    description:
      "読んだ内容を要約で終わらせず、自分の仕事や発信に使える学習ノートへ変えます。",
    steps: [
      "印象に残った箇所、疑問、使えそうな場面を分けてメモする",
      "AIに用語、重要ポイント、確認問題へ整理してもらう",
      "自分の具体例を1つ追加し、次に調べるテーマを決める",
    ],
    output: "用語集、重要ポイント、復習問題、次に読むテーマ",
    relatedGuideSlug: "organize-reading-notes",
    promptCategoryIds: ["reading", "learning"],
  },
  {
    id: "daily-note-to-site",
    title: "毎日note → ホームページ記事化",
    description:
      "毎日の短い記録はnoteに書き、何度も読み返すテーマだけを、手順つきの記事にまとめ直します。",
    steps: [
      "noteでは試したこと、失敗、気づきを短く公開する",
      "週に1回、反応が良かったテーマを選び、重なっている内容をまとめて見出しを付ける",
      "まとめ直した記事には、手順、注意点、関連する資料へのリンクを足す",
    ],
    output: "手順つきのまとめ記事、次に書くテーマ",
    relatedGuideSlug: "structure-note-article",
    promptCategoryIds: ["note-writing"],
  },
  {
    id: "idea-to-product",
    title: "アイデアメモ → 商品案化",
    description:
      "断片的なアイデアを、無料配布、有料note、買い切りテンプレートのどこに置くか整理します。",
    steps: [
      "アイデアの対象読者と、解決したい困りごとを書く",
      "無料で渡す部分と、有料で深掘りする部分を分ける",
      "最小のテンプレートやチェックリストにして、noteで反応を見る",
    ],
    output: "無料で配るものの案、有料noteの案、テンプレート商品の案",
    promptCategoryIds: ["planning", "product"],
  },
  {
    id: "weekly-review-to-plan",
    title: "週次レビュー → 改善計画化",
    description:
      "1週間にやったことと、その結果を見直し、翌週に試す改善を3つに絞ります。",
    steps: [
      "1週間にやったことと、分かった結果を並べる",
      "うまくいったことと、詰まったことを分けて見る",
      "続けること、やめること、翌週に試すことを決める",
    ],
    output: "続けること、やめること、翌週に試す改善3つ",
    relatedGuideSlug: "make-weekly-review",
    promptCategoryIds: ["reflection"],
  },
];
