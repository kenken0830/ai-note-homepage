import type { UpdateItem } from "@/types/content";
import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";

export const updates: UpdateItem[] = [
  {
    id: "tool-guides-from-note-2026-11-10",
    date: "2026-11-10",
    title: "道具の名前から探せる実践ガイドを3本追加しました",
    description:
      "noteでよく読まれた記事をもとに、Claude CodeとCodexの使い分け、Gemini GemsとNotebookLMで作る資料つきの専属AI、NotebookLMで論点を圧縮する問いの立て方を、手順とコピペ用プロンプトつきで整理しました。",
    href: "/ai-use-cases/claude-code-vs-codex",
    category: "辞典",
  },
  {
    id: "choose-minimal-ai-stack-use-case-live-2026-07-06",
    date: "2026-07-06",
    title: "AIで自分に必要な最小ツールセットを決める方法の詳細ページを公開しました",
    description:
      "用途、頻度、困っている作業を整理し、増えすぎたAIツールを小さな構成に絞るための診断テンプレートです。 手順、コピペ用プロンプト、入力例、出力例、確認ポイント、よくある失敗、改善プロンプトを揃えています。",
    href: "/ai-use-cases/choose-minimal-ai-stack",
    category: "辞典",
  },
  {
    id: "ai-tool-principle-map-use-case-live-2026-07-03",
    date: "2026-07-03",
    title: "AIでAIツールの学び直し表を作る方法の詳細ページを公開しました",
    description:
      "今使っているAIツールや手順を、変わりにくい目的・判断基準と、入れ替わりやすい操作・機能に分け、追いかける範囲を整理します。 手順、コピペ用プロンプト、入力例、出力例、確認ポイント、よくある失敗、改善プロンプトを揃えています。",
    href: "/ai-use-cases/ai-tool-principle-map",
    category: "辞典",
  },
  {
    id: "weekly-report-use-case-live-2026-06-21",
    date: "2026-06-21",
    title: "週報の下書きを作る詳細ページを公開しました",
    description:
      "1週間の作業ログを、成果、課題、来週の予定、相談事項に分けて共有しやすい週報下書きへ整えるAI活用手順を、80点品質基準で公開しました。手順、コピペ用プロンプト、入力例、出力例、確認ポイント、よくある失敗、改善プロンプト、内部リンクを揃えています。",
    href: "/ai-use-cases/make-weekly-report",
    category: "辞典",
  },
  {
    id: "review-quiz-use-case-live-2026-06-17",
    date: "2026-06-17",
    title: "学習メモから復習問題を作る詳細ページを公開しました",
    description:
      "学習メモを、穴埋め、説明、応用の3種類の復習問題に分けて理解確認へつなげるAI活用手順を、80点品質基準で公開しました。入力例、出力例、確認ポイント、よくある失敗、改善プロンプト、内部リンクを揃えています。",
    href: "/ai-use-cases/make-review-quiz",
    category: "辞典",
  },
  {
    id: "routine-automation-use-case-live-2026-05-21",
    date: "2026-05-21",
    title: "AIに任せられる定型作業を見つける詳細ページを公開しました",
    description:
      "作業ログからAI向きの繰り返し作業、人間判断を残す部分、最初に試す小さな自動化候補を切り分ける手順を、80点品質基準で公開しました。手順、コピペ用プロンプト、入力例、出力例、確認ポイント、よくある失敗、改善プロンプトを揃えています。",
    href: "/ai-use-cases/find-routine-automation",
    category: "辞典",
  },
  {
    id: "run-now-automation-test-experiment-live-2026-05-20",
    date: "2026-05-20",
    title: "ChatGPT Automation と Codex Desktop App の記事更新自動化実験を公開しました",
    description:
      "PR #56 の実行結果をもとに、記事生成、ファイル編集、ローカル検証までは自動化できた一方で、GitHub への push / PR 作成は認証で止まったことを、automationRate 50% の独自実験として整理しました。",
    href: "/experiments/run-now-automation-test",
    category: "実験",
  },
  {
    id: "plain-terms-use-case-live-2026-05-20",
    date: "2026-05-20",
    title: "専門用語をかみ砕いて理解する詳細ページを公開しました",
    description:
      "分からない用語を、定義、使う場面、似た用語との違い、自分の文脈でのたとえ、元の文章の言い換えに分けて整理するAI活用手順を追加しました。",
    href: "/ai-use-cases/explain-technical-terms",
    category: "辞典",
  },
  {
    id: "custom-domain-live-2026-05-08",
    date: "2026-05-08",
    title: "カスタムドメイン ai-compass-journal.com で公開しました",
    description:
      "AI Compass Journal を独自ドメインで公開しました。最終配信ホストは https://www.ai-compass-journal.com とし、sitemap・OGP・canonical URL を同じホストへ統一しています。",
    href: "/",
    category: "公開",
  },
  {
    id: "three-detail-pages-2026-05-05",
    date: "2026-05-05",
    title:
      "比較表・チェックリスト・初心者向け言い換えの詳細ページを公開しました",
    description:
      "AI活用辞典として「比較表で選択肢を整理する」「抜け漏れ防止チェックリストを作る」「初心者向けに言い換える」の3本を80点品質基準で公開しました。各ページに手順、コピペ用プロンプト、入力例、出力例、確認ポイント、よくある失敗、改善プロンプトを揃えています。",
    href: "/ai-use-cases",
    category: "辞典",
  },
  {
    id: "content-ecosystem-phase-2a-live",
    date: "2026-05-05",
    title:
      "コンテンツエコシステム Phase 2.A を実装しました",
    description:
      "ContentAsset 型と /library 末尾の横断セクション、/ai-use-cases/[slug] の関連コンテンツ欄、検証スクリプトを追加し、テーマ単位で note・漫画・動画・テンプレ・商品・ワークフロー・プロンプトを束ねる準備が整いました。準備中の漫画・動画は非リンク表示で、外部サービスへの投稿・公開はホームページ側からは行いません。",
    href: "/library",
    category: "連携",
  },
  {
    id: "build-ai-agent-skill-file-use-case-live",
    date: "2026-05-03",
    title:
      "AIエージェントにスキルファイルを渡す詳細ページを公開しました",
    description:
      "繰り返し作業の目的、前提、手順、禁止事項、出力形式、確認項目を1つのMarkdownスキルファイルとして設計するAI活用手順を追加しました。/library のnote実験ログから関連AIユースケースとして参照できるようになります。",
    href: "/ai-use-cases/build-ai-agent-skill-file",
    category: "辞典",
  },
  {
    id: "note-handoff-skill-file-design",
    date: "2026-05-02",
    title:
      "公開済みnote実験ログを /library に取り込み、スキルファイル設計をHP化候補に追加しました",
    description:
      "note自動投稿プロジェクトから受け取ったhomepage_handoff JSONをもとに、AIエージェントへMarkdownスキルファイルを渡す実験ログを /library に表示し、articleBacklog にHP化候補を追加しました。未公開slugへの404を避けるためrelatedUseCaseSlugは未設定にしています。",
    href: "/library",
    category: "連携",
  },
  {
    id: "note-homepage-safe-integration",
    date: "2026-05-02",
    title: "note自動投稿プロジェクトとの安全な連携設計を追加しました",
    description:
      "ホームページ側では公開済みnoteのURL、タイトル、要約、タグ、HP化候補情報だけを受け取り、note投稿や編集は行わない方針を整理しました。",
    href: "/library",
    category: "連携",
  },
  {
    id: "friendly-rewrite-use-case-live",
    date: "2026-04-29",
    title: "文章をやさしく言い換える詳細ページを公開しました",
    description:
      "硬い説明文を、想定読者、文章の目的、残したい重要語句を指定して読みやすく整えるAI活用手順を追加しました。",
    href: "/ai-use-cases/rewrite-friendly-text",
    category: "辞典",
  },
  {
    id: "learning-plan-use-case-live",
    date: "2026-04-29",
    title: "1週間の勉強計画を作る詳細ページを公開しました",
    description:
      "学びたいテーマを、目的、前提知識、1日ごとの小さなタスク、復習、確認テストに分けるAI活用手順を追加しました。",
    href: "/ai-use-cases/make-learning-plan",
    category: "辞典",
  },
  {
    id: "comparison-table-use-case-live",
    date: "2026-04-29",
    title: "比較表を作り選択肢を整理する詳細ページを公開しました",
    description:
      "複数の候補を、比較軸、メリット、注意点、未確認事項、次に確認することへ分けるAI活用手順を追加しました。",
    href: "/ai-use-cases/make-comparison-table",
    category: "辞典",
  },
  {
    id: "weekly-review-use-case-live",
    date: "2026-04-29",
    title: "週次レビューを改善計画に変える詳細ページを公開しました",
    description:
      "1週間のメモを、成果、詰まり、続けること、やめること、次の実験に分けるAI活用手順を追加しました。",
    href: "/ai-use-cases/make-weekly-review",
    category: "辞典",
  },
  {
    id: "email-reply-use-case-live",
    date: "2026-04-29",
    title: "メール返信を短く安全に整える詳細ページを公開しました",
    description:
      "受信メールの要件、回答すべきこと、未確認事項、返信文を分けて作るAI活用手順を追加しました。",
    href: "/ai-use-cases/write-email-reply",
    category: "辞典",
  },
  {
    id: "research-summary-use-case-live",
    date: "2026-04-29",
    title: "調査メモを判断材料に要約する詳細ページを公開しました",
    description:
      "集めた情報を、要点、根拠、不明点、追加確認、判断可否に分けるAI活用手順を追加しました。",
    href: "/ai-use-cases/summarize-research-notes",
    category: "辞典",
  },
  {
    id: "editorial-agent-system",
    date: "2026-04-28",
    title: "編集エージェント運用と品質スコア基盤を追加しました",
    description:
      "HP記事を毎日候補化し、週3程度で公開し、週1で改善するためのCodexエージェント、Skills、80点品質スコアを整理しました。",
    href: "/updates",
    category: "運用",
  },
  {
    id: "todo-list-use-case-live",
    date: "2026-04-28",
    title: "散らかったメモをTODOリストにする詳細ページを公開しました",
    description:
      "思いつきや作業メモを、今日やること、今週やること、確認、保留、削除候補に分ける手順を追加しました。",
    href: "/ai-use-cases/make-todo-list",
    category: "辞典",
  },
  {
    id: "prompt-template-use-case-live",
    date: "2026-04-28",
    title: "プロンプトをテンプレ化する詳細ページを公開しました",
    description:
      "繰り返し使う依頼文を、目的、素材、条件、出力形式を差し替えられるテンプレートにする手順を追加しました。",
    href: "/ai-use-cases/make-prompt-template",
    category: "辞典",
  },
  {
    id: "hp-growth-operations",
    date: "2026-04-28",
    title: "HP成長運用ルールを追加しました",
    description:
      "更新頻度、記事品質チェック、Codexによる自動改善PR、HP向け記事候補バックログを整理しました。",
    href: "/updates",
    category: "運用",
  },
  {
    id: "ai-use-cases-dictionary",
    date: "2026-04-28",
    title: "「AIでできること」ページを追加しました",
    description:
      "やりたいこと別に、AIで進める手順、プロンプト、確認ポイントを探せる実践辞典の入口を追加しました。",
    href: "/ai-use-cases",
    category: "辞典",
  },
  {
    id: "production-launch",
    date: "2026-04-27",
    title: "AI Compass Journalを本番公開しました",
    description:
      "Vercel本番URLでトップ、各ページ、sitemap.xml、robots.txtを確認できる状態になりました。",
    href: "/",
    category: "公開",
  },
  {
    id: "free-starter-kit-live",
    date: "2026-04-27",
    title: "無料スターターキットをサイト内で公開しました",
    description:
      "基本テンプレート、プロンプト10個、7日間導入ガイド、次に読む導線、暫定ライセンスをMarkdownで読めます。",
    href: "/free",
    category: "無料キット",
  },
  {
    id: "product-status-organized",
    date: "2026-04-27",
    title: "商品一覧とメルマガ導線をステータス整理しました",
    description:
      "無料キットは公開中、BOOTH配布・メルマガ・有料商品は準備中または未接続として表示しています。",
    href: "/products",
    category: "導線",
  },
  {
    id: "sitemap-robots-live",
    date: "2026-04-27",
    title: "sitemap.xmlとrobots.txtを公開しました",
    description:
      "検索エンジン向けの基本ファイルを本番URLで確認できる状態にしています。",
    href: "/updates",
    category: "SEO",
  },
];

const publishedUseCaseHrefs = new Set(
  publishedAiUseCases.map((useCase) => `/ai-use-cases/${useCase.slug}`),
);

const internalUpdatePattern =
  /HP化|自動投稿プロジェクト|Backlog|スラッグ|handoff|ContentAsset|準備中|未接続|Codex|Skills|PR\s*#?\d+|automationRate|Phase\s*\d|自動改善PR|実装しました/i;

export const publicUpdates = updates.filter((item) => {
  if (
    item.href.startsWith("/ai-use-cases/") &&
    !publishedUseCaseHrefs.has(item.href)
  ) {
    return false;
  }

  return !internalUpdatePattern.test(`${item.title}\n${item.description}`);
});

export const latestUpdates = publicUpdates.slice(0, 3);
