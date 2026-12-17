export type GuideLanguage = "ja" | "en";

type LocalizedText = Record<GuideLanguage, string>;

type ComparisonGuide = {
  id: string;
  title: LocalizedText;
  choices: LocalizedText;
  trial: LocalizedText;
  cost: LocalizedText;
  evidence?: LocalizedText;
  link?: { href: string; label: LocalizedText };
  example?: { href: string; hrefLang?: GuideLanguage; label: LocalizedText };
};

export const toolsGuideHref = { ja: "/tools", en: "/tools?lang=en" } as const;

export const guideDestinations = [
  {
    id: "products",
    href: "/products",
    label: { ja: "テンプレートと商品", en: "Templates & products (Japanese)" },
    detail: { ja: "買い切りの商品と無料キットを探す。", en: "Find one-time purchases and free kits." },
  },
  {
    id: "commission",
    href: "https://coconala.com/services/4555330",
    label: { ja: "入金照合の制作依頼", en: "Commission a payment reconciliation workbook (Japanese)" },
    detail: {
      ja: "ココナラの専用出品。購入前に見積もりと受付状況を確認できます。",
      en: "View the Coconala listing for its pre-purchase quote process and current availability.",
    },
  },
  {
    id: "works",
    href: "/works",
    label: { ja: "公開作品と販売先", en: "Published work & stores" },
    detail: { ja: "記事や3D素材の掲載先を見る。", en: "Find the sites and stores that carry our articles and 3D assets." },
  },
] as const;

export const comparisonGuides: readonly ComparisonGuide[] = [
  {
    id: "voice",
    title: { ja: "ナレーション", en: "Narration" },
    choices: {
      ja: "定型動画を頻繁に差し替えるなら音声合成。固有名詞や感情表現をその場で調整する仕事なら、自分で録る方法も候補に。",
      en: "Try text-to-speech for frequent updates to scripted videos. Consider recording your own voice when you need to direct the pronunciation or delivery live.",
    },
    trial: {
      ja: "同じ文に時刻・数量・棚番号を入れ、音量をそろえてスマホで一度だけ再生。聞き手が3項目すべてを書き取れた素材を残します。",
      en: "Put a time, quantity and shelf number in one script. Match levels and play each version once on a phone. Keep takes where a listener gets all three details right.",
    },
    cost: {
      ja: "文字数・クレジットには読み直し分も計上。公開用途の利用条件と、月に必要な読み上げ量で見積もります。",
      en: "Include retakes in the character or credit budget. Check public-use terms and estimate the amount you will narrate each month.",
    },
    evidence: {
      ja: "自社原稿15件は平均4,916文字、最大5,532文字。台本の計測値です。",
      en: "In our sample of 15 scripts, the average was 4,916 characters and the maximum was 5,532. These figures measure script length.",
    },
    link: { href: "/tools/elevenlabs", label: { ja: "ElevenLabsの記事と利用条件", en: "ElevenLabs guide & terms (Japanese)" } },
  },
  {
    id: "video",
    title: { ja: "動画", en: "Video" },
    choices: {
      ja: "構図や商品形状を守るなら手元の映像・CGから編集。背景の案を広く試すなら生成素材も候補に。",
      en: "Edit existing footage or CGI when the framing or product shape must stay exact. Consider generated footage to explore background ideas.",
    },
    trial: {
      ja: "候補を10秒・同じ画素数とfpsで書き出し、3回つないで末尾と冒頭の各0.5秒を確認。明滅や模様の飛びがあればループ用途から外します。",
      en: "Export ten-second clips at the same resolution and frame rate. Play three copies in a row and inspect half a second on either side of each join for flashes or jumps.",
    },
    cost: {
      ja: "生成・再書き出し・編集の合計を、納品に使える秒数で割って比較します。",
      en: "Divide generation, re-export and editing costs by the number of usable seconds.",
    },
    evidence: {
      ja: "自社の店舗CG制作例は24秒。生成動画サービスを同じ条件で比較した数値は未計測です。",
      en: "Our own store CGI sample runs for 24 seconds. We have yet to measure competing video generators under the same conditions.",
    },
  },
  {
    id: "development",
    title: { ja: "開発", en: "Development" },
    choices: {
      ja: "新規画面のたたき台ならブラウザー型の試作ツール。既存の型・テスト・差分を保つ修正ならリポジトリ内の開発支援を比較。",
      en: "Try a browser-based builder for a new mock-up. For a patch in an existing project, compare assistants that can work with its types, tests and diffs.",
    },
    trial: {
      ja: "空欄、数量0、数量1の3行で試します。空欄は「未入力」、0は「0個」と表示し、集計と保存値が保たれた差分だけ採用します。",
      en: "Test a blank count, zero and one. Accept a patch only if the blank reads “Not entered,” zero still reads “0 units,” and stored values and totals hold.",
    },
    cost: {
      ja: "月額や実行枠に加え、レビューと修正の分数を採用した修正1件あたりで比べます。",
      en: "Compare subscription fees and run limits alongside review and rework minutes per accepted patch.",
    },
    link: { href: "/ai-use-cases/claude-code-vs-codex", label: { ja: "既存の開発ツール比較", en: "Read the coding assistant comparison (Japanese)" } },
  },
  {
    id: "gpu",
    title: { ja: "クラウドGPU", en: "Cloud GPUs" },
    choices: {
      ja: "中断から復帰できるバッチ処理なら安い枠も候補。締切のある処理や再開できないジョブは、起動待ちと中断条件を先に確認。",
      en: "A cheaper instance may suit a resumable batch. Check startup delays and interruption terms first for a deadline or a job that cannot resume.",
    },
    trial: {
      ja: "同じシーン・解像度・フレーム数の既存ジョブで比較。全フレームを読み出せた納品可能な本数を数え、0本なら単価の比較を保留します。",
      en: "Use previous jobs with the same scene, resolution and frame count. Count only deliverables with every frame readable. With zero usable renders, leave the unit cost blank.",
    },
    cost: {
      ja: "起動から返却までの費用、別請求の保存・転送、失敗分を合算。仮に合計1.20米ドルで合格2本なら、1本0.60米ドルです。",
      en: "Add compute through release, separately billed storage or transfers, and failed runs. For example, a hypothetical US$1.20 for two usable clips is US$0.60 each.",
    },
  },
  {
    id: "3d",
    title: { ja: "3D素材", en: "3D assets" },
    choices: {
      ja: "縮尺や対応ソフトが決まっているなら仕様付きの販売素材。形の方向性を試すなら生成モデルも候補にし、修正時間を別に見積もります。",
      en: "Choose a documented asset when scale and target application are fixed. Consider a generated model for exploring shapes and budget cleanup separately.",
    },
    trial: {
      ja: "納品先のソフトで1mの立方体とドア枠を置き、見本の座面高・床との接地・近くで欠ける面を確認します。",
      en: "In the target application, place a one-meter cube and a doorway. Check a sample’s seat height, floor contact and whether any faces disappear at close range.",
    },
    cost: {
      ja: "購入額に縮尺調整、面の修正、書き出しの時間を足します。必要な形式と利用範囲は素材ごとに確認します。",
      en: "Add time for rescaling, mesh cleanup and export to the purchase price. Check format and allowed uses for each asset.",
    },
    link: { href: "/tools/meshy", label: { ja: "Meshyの実践ガイド", en: "Meshy workflow guide (Japanese)" } },
    example: {
      href: "/d-studio",
      hrefLang: "en",
      label: { ja: "制作例を見る · D-Studio", en: "See the featured work · D-Studio" },
    },
  },
  {
    id: "hosting",
    title: { ja: "サイト運営", en: "Web hosting" },
    choices: {
      ja: "既存CMSを移すなら互換性と復旧方法を優先。静的なサイトなら、更新手順とドメイン管理の簡単さで比較します。",
      en: "For a CMS migration, prioritize compatibility and recovery. For a static site, compare how easily you can publish updates and manage the domain.",
    },
    trial: {
      ja: "同じサイト数・容量で24か月の支払日を並べます。36か月一括なら初回支出は全額とし、24か月時点で残る契約期間を併記します。",
      en: "Compare 24 months of payment dates for the same site count and storage. Record all 36 months of an upfront bill and show the unused term at month 24.",
    },
    cost: {
      ja: "初回額、更新料、ドメイン、バックアップ、税、移転費を記録。更新額が不明な見積もりは価格順から外します。",
      en: "Record the first bill, renewals, domain, backups, tax and migration. Leave quotes with unknown renewal charges unranked.",
    },
    link: { href: "/ai-use-cases/make-comparison-table", label: { ja: "比較表の作り方", en: "Build a comparison worksheet (Japanese)" } },
  },
  {
    id: "transcription",
    title: { ja: "文字起こし・議事録", en: "Transcription & meeting notes" },
    choices: {
      ja: "担当と締切を追うなら話者識別と書き出し形式を優先。要点だけが必要な会議では、手元のメモを整理する方法も候補に。",
      en: "Prioritize speaker labels and export formats when tracking owners and deadlines. If you only need decisions, consider working from your own notes.",
    },
    trial: {
      ja: "架空の60秒会議に担当・締切・数量と言い直しを入れ、文字起こしの待ち時間と手で直す時間を別々に計ります。共有前に3項目を原音で確認します。",
      en: "Script a 60-second fictional meeting with an owner, deadline, quantity and spoken correction. Time transcription and edits separately, then verify the three fields against the recording.",
    },
    cost: {
      ja: "会議時間と人数をそろえ、利用枠、追加分、確認時間を集計。録音の許可と保存期間も比較します。",
      en: "Use the same meeting duration and headcount. Compare allowances, overage and review time, and check recording permission and retention.",
    },
    link: { href: "/ai-use-cases/meeting-notes-to-minutes", label: { ja: "会議メモを議事録にする手順", en: "Turn notes into minutes (Japanese)" } },
  },
  {
    id: "music",
    title: { ja: "音楽の仕上げ", en: "Music mastering" },
    choices: {
      ja: "配布用ファイルの仕上げだけなら手元の編集やマスタリングを比較。ストア配信が必要なら、配信契約や更新条件を別に確認します。",
      en: "For a finished audio file, compare your own edit with mastering services. If you also need distribution, assess its contract and renewal terms separately.",
    },
    trial: {
      ja: "自作曲の静かな部分とサビを含む20秒を同じ開始点で切り出し、音量をそろえます。スマホとヘッドホンで声の埋もれや割れを秒数で記録します。",
      en: "Take the same 20 seconds of your own track across a quiet section and the chorus. Match loudness and log timestamps for buried vocals or distortion on both phone and headphones.",
    },
    cost: {
      ja: "1曲ごとの仕上げ代、やり直し、必要な書き出し形式の追加料金を比較。配信登録料は別に記録します。",
      en: "Compare mastering, revision and extra export fees per track. Record distribution charges separately.",
    },
    evidence: {
      ja: "自社DJセットの書き出し記録は約27分35秒、−14.41 LUFS、−1.65 dBTP。単一作品の計測例です。",
      en: "Our DJ set export measured about 27:35, −14.41 LUFS and −1.65 dBTP. These readings describe one production.",
    },
  },
  {
    id: "equipment",
    title: { ja: "収録機材", en: "Recording gear" },
    choices: {
      ja: "打鍵や机の振動が入るなら、機材の買い替え前に設置位置を比較。収録場所を変えるなら接続と持ち運びやすさも確認します。",
      en: "If the mic picks up typing or desk vibration, try placement changes before buying. If you record on location, check connections and portability too.",
    },
    trial: {
      ja: "口との距離を固定し、声だけ・声と打鍵・打鍵だけを各10秒。同じ指示文の数量と位置が聞き取れるか、機材名を伏せて確認します。",
      en: "Fix the mic distance and record ten seconds each of speech, speech with typing and typing alone. Hide the model names and check whether listeners catch the quantity and location.",
    },
    cost: {
      ja: "本体、アーム、ケーブル、接続機器をセットで見積もり、収録予定本数で割ります。",
      en: "Price the microphone, arm, cable and interface together, then divide by your planned number of recordings.",
    },
  },
  {
    id: "education",
    title: { ja: "学習・講座", en: "Learning & courses" },
    choices: {
      ja: "自分の課題に転用できるかが重要なら、演習と提出例のある講座を優先。単発の操作を覚えるだけなら無料教材も候補に。",
      en: "Favor courses with exercises and sample submissions when you need to apply a skill to your own projects. Try free lessons for a single operation.",
    },
    trial: {
      ja: "プレビューで字幕付けを一度見た後、見本を閉じて別の10秒動画で再現。止まった箇所に対応する演習が目次にあるか調べます。",
      en: "Watch one captioning lesson, close the preview and repeat the task on a different ten-second clip. Check the syllabus for exercises that cover any sticking points.",
    },
    cost: {
      ja: "受講料、必要ソフト・素材、視聴期限、練習に使える時間を比べます。必須の追加購入が予算を超える場合は候補から外します。",
      en: "Compare tuition, required software and assets, access duration and time for practice. Drop options whose required extras exceed your budget.",
    },
    link: { href: "/ai-use-cases/make-learning-plan", label: { ja: "1週間の学習計画を作る", en: "Make a one-week learning plan (Japanese)" } },
  },
  {
    id: "automation",
    title: { ja: "Factory OS・業務自動化", en: "Factory OS & automation" },
    choices: {
      ja: "受付から台帳転記、通知下書きまでを一つの業務として比較。分岐が多ければ実行履歴の読みやすさ、転記が多ければ連携先と処理件数を優先します。",
      en: "Compare intake, logging and notification drafts as one job. Favor readable run histories for branching and connector support for repeated transfers.",
    },
    trial: {
      ja: "テスト用台帳で転記直後に処理を中断し、同じ受付番号で再開。行を増やさず、未作成の下書きだけ補えるか確認します。",
      en: "Stop after writing a test row, then resume with the same request ID. Recover the missing draft without adding another row.",
    },
    cost: {
      ja: "仮に月100件、1件に対象アクション3回なら300アクション。実行数課金なら1件1実行で100実行。各社の単位で再処理分と保守時間を足します。",
      en: "For 100 requests with three billable actions each, budget 300 actions or 100 runs at one run per request. Add retries and maintenance for each service.",
    },
  },
];
