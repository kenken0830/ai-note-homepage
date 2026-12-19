# Kling 4.5（可灵）の全体像と、RKJ VIDEO「えぐい...kling4.5はアニメ業界を変えた」の制作手法（2026-12-19時点）

> **調査方法の注意（必読）**: このセッションでは WebFetch がすべて DNS 解決エラーで失敗した（kling.ai / cined.com / the-decoder.com / note.com を試行、いずれも `ENOTFOUND`）。そのため以下は **WebSearch（extended）の検索結果スニペットと要約のみ** に基づく。元ページ本文は読めていないので、数値・引用は「検索結果にそう表示された」レベルの確度として扱うこと。公式ページ（kling.ai）の本文を直接確認できていない。YouTube 動画本体（oa0sgHMUJGo）は指示どおりアクセスしていない。

## A1. Kling 4.5 のリリース状況と新機能（4.0 / 3.0 / Omni との差分）

### Takeaway
Kling 4.5 は 2026-12-14（日本時間では12-15）に「Preview」として有料会員向けに先行公開され、正式版の日付は未発表。目玉は「1回で3〜45秒」「480p の Draft Mode → 1080p 本番」「ネイティブ音声・リップシンク（日本語含む26言語前後）」で、入力はテキスト / 開始フレーム / 開始＋終了フレームに限られ、Omni Reference・動画編集・4K などは Preview では非対応（参照機能は Higgsfield が独自に12/17〜18に追加）。

### Cited Findings
**リリース日・ステータス**
- Kuaishou の Kling AI が 2026-12-14 に Kling 4.5 Preview を公開。正式版の日付は未公表（「still refining the model」） — [The Decoder](https://the-decoder.com/kling-ai-launches-kling-4-5-preview-generating-45-second-ai-video-clips-in-one-pass/); [TheStreet](https://www.thestreet.com/technology/kuaishous-kling-hits-45-second-ai-video-six-days-after-alibaba); [Kling 公式 release note](https://kling.ai/release-note/release-notes/Kling_4_5_Preview)（検索要約経由）
- 日本の報道では「12月15日に有料会員向けに先行公開」 — [ITmedia AI＋](https://www.itmedia.co.jp/aiplus/article/2612/15/2000004038/); [Yahoo!ニュース転載](https://news.yahoo.co.jp/articles/600d9aef1d3e97594a06e133bb9a7844501caba1)。※12/14（米・中基準）と12/15（JST報道）の差は時差／報道日の差と推測。
- TheStreet の見出しは「Alibaba の6日後に45秒動画に到達」と、Alibaba 側の長尺モデル（RKJ VIDEO が別動画で扱った "Black Falcon (HappyWan)" と思われる）との競争として報じている — [TheStreet](https://www.thestreet.com/technology/kuaishous-kling-hits-45-second-ai-video-six-days-after-alibaba); [RKJ VIDEO 別動画](https://www.youtube.com/watch?v=4sfeJ23qNhI)
- PixVerse の「Kling 4.5 未リリース」記事は Preview 公開前の内容で古い — [PixVerse blog](https://pixverse.ai/en/blog/kling-4-5-release)

**主要スペック**
- 1回の生成で 3〜45秒、テキスト→動画 と 画像→動画 に対応 — [The Decoder](https://the-decoder.com/kling-ai-launches-kling-4-5-preview-generating-45-second-ai-video-clips-in-one-pass/)
- Draft Mode：まず 480p で安く試作し、方向性が決まったら 1080p で本番生成 — [CineD](https://www.cined.com/kling-4-5-preview-released-45-second-generations-480p-draft-mode-18-new-dialogue-languages/); [hol.org](https://hol.org/blog/kling-45-preview-launch)
- 長さの推移：3.0 = 3〜15秒、4.0 = 3〜30秒、4.5 Preview = 3〜45秒 — [Pollo AI 比較表](https://pollo.ai/hub/kling-4-5-overview); [toolcolumn](https://www.toolcolumn.com/learn/kling-4-5-vs-kling-4)
- 入力は「テキスト」「開始フレーム1枚」「開始＋終了フレーム2枚」に限られる — [Qiita (mamadouhurbourg)](https://qiita.com/mamadouhurbourg/items/daec087564e9772f30f3); [Pollo AI](https://pollo.ai/hub/kling-4-5-overview)。Start/End 指定の実地検証記事あり — [note: Yasue's 生成AIブログ](https://note.com/hylabsaki/n/ncf7401547510)
- Preview の非対応機能（アグリゲーター情報）：マルチ画像 Omni Reference、中間キーフレーム、動画/音声リファレンス、4K — 検索要約で言及（出典ページ: [invideo](https://invideo.io/ai-models/kling-4-5/) / [Higgsfield](https://higgsfield.ai/kling/4-5) 系のいずれか。どのページの記載か特定できず要確認）
- 「Preview には参照画像も動画編集もない。それらは Kling 4 に残る」 — [VidGuy](https://www.vidguy.ai/blog/how-to-make-ai-anime-with-kling-4-5)
- 4.5 の編集機能は「Draft→本番レンダー」のみ、4.0 はテキスト指示の動画編集、3.0 は Motion Control 対応、と整理する比較表あり — [Pollo AI](https://pollo.ai/hub/kling-4-5-overview)
- 台本・絵コンテが固まっている企業ユーザー向けに、API 経由の「Precision Mode」でカメラワークや物語の拍をより厳密に制御できる — [Pollo AI](https://pollo.ai/hub/kling-4-5-overview); [beatapi](https://beatapi.io/blog/kling-4-5-api-pricing)（いずれも第三者情報）
- 「16K Prompts」（長大プロンプト対応）とうたう記事タイトルあり。中身未確認 — [evolink](https://evolink.ai/blog/what-is-kling-4-5)

**音声・リップシンク・日本語**
- 既存8言語（中国語・英語・日本語・韓国語・スペイン語・ドイツ語・ポルトガル語・ヒンディー語）に、フランス語・アラビア語・イタリア語・タイ語など18言語を追加 → 計26 — [CineD](https://www.cined.com/kling-4-5-preview-released-45-second-generations-480p-draft-mode-18-new-dialogue-languages/); [hol.org](https://hol.org/blog/kling-45-preview-launch); [labmemo](https://labmemo.com/kling-4-5-preview-45s-draft-mode-2026-12/)
- 台詞が口の動きに合わせて話し、日本語にも対応。表情・声のトーン・しぐさで感情変化を表現し、会話で間を置く — [ITmedia AI＋](https://www.itmedia.co.jp/aiplus/article/2612/15/2000004038/)
- 日本語の関東／関西アクセントの区別に触れる解説あり — [labmemo](https://labmemo.com/kling-4-5-preview-45s-draft-mode-2026-12/)（未検証）
- リップシンク付きステレオ音声・効果音・BGM を同時出力 — [Qiita](https://qiita.com/mamadouhurbourg/items/daec087564e9772f30f3); [The Decoder](https://the-decoder.com/kling-ai-launches-kling-4-5-preview-generating-45-second-ai-video-clips-in-one-pass/)
- 言語数は「26以上」([Qiita](https://qiita.com/mamadouhurbourg/items/daec087564e9772f30f3)) と「30以上」([evolink](https://evolink.ai/blog/what-is-kling-4-5)) で食い違い

**カメラワーク**
- 開発元の説明として「被写体を追うトラッキング、周囲を回るオービット、空間を通り抜けるフライスルーなど複雑なカメラワークを安定して制御」 — [ITmedia（Yahoo転載）](https://news.yahoo.co.jp/articles/600d9aef1d3e97594a06e133bb9a7844501caba1); [Pika Academy](https://pika.art/learn/kling-4-5-preview-prompt-guide)
- 公式機能ページ：1回の生成を「一続きのテイク」にも「複数ショット」にもでき、視点の変化やカットはプロンプトで誘導する — [Kling 公式 feature page](https://kling.ai/feature/kling-4-5-preview)（検索要約経由）
- 3.0 には Horizontal Pan / Vertical Tilt / Zoom を数値で指定するカメラコントロール UI があった。4.0 は押し・引き・パン・トラッキング・オービットの安定性向上 — [kling2-6.com 3.0レビュー](https://kling2-6.com/en/blog/kling-3-0-review); [PicLumen](https://www.piclumen.com/blog/kling-4-0-explained/)。4.5 に専用カメラ UI があるという情報は見つからず（プロンプト記述ベース）

**旧世代（参考）**
- Kling 4.0：ネイティブ長 15→30秒、キーフレーム最大10、Omni Reference 強化、ステレオ音声、高度な編集 — [PicLumen](https://www.piclumen.com/blog/kling-4-0-explained/); [Kling 公式 blog 4 vs 3](https://kling.ai/blog/kling-4-vs-3)
- 参照数：3.0 は最大7枚、4.0 は画像・動画・被写体・音声で最大15アセット — 同上検索要約（[vidmuse](https://vidmuse.ai/blog/kling-4-0) / [hitpaw](https://www.hitpaw.com/ai-model-tips/kling-4-0.html) 等）
- 4.0 リリース日は 2026-10-15 説と 10-16 説あり。4.0 の解像度（720p/1080p か 4K か）も媒体で矛盾 — [Pollo AI](https://pollo.ai/hub/kling-4-5-overview) ほか

### Inferences
- 4.5 Preview は「長尺・アニメ品質・音声」に特化した先行版で、キャラ一貫性のための Omni Reference / Elements は 4.0 側か、Higgsfield の独自 R2V に頼る状態。正式版で参照機能が統合される可能性は高いが未発表。
- 「マルチショット」は専用 UI ではなく、プロンプト中のタイム付きショットリストで実現するのが現状の主流。

### Gaps
- kling.ai 公式ページ本文を取得できず（DNS ブロック）。公式の機能一覧・制限・プロンプト推奨を一次確認できていない。
- 「Elements」機能の 4.5 対応有無、解像度上限（1080p 以外）、fps、アスペクト比、Extend（延長）の可否は確認できず。
- モバイルアプリ対応時期は「後日」とのみ。

## A2. 公式／準公式のプロンプト構成・マルチショット記法・カメラ語彙

### Takeaway
公式の「構文リファレンス」は見つからず、実践上のコンセンサスは「①画風（Look）を1行で固定 → ②秒数付きショットリスト（Shot 1 (0–4s) …）→ ③各ショットに主動作1つ＋カメラ動作1つ＋終わり方 → ④光・音 → ⑤やってはいけないこと」。アニメの殺陣は1カット2〜4秒、カメラは同じ側に留める（イマジナリーライン）。

### Cited Findings
- 単一の公式プロンプトガイドは検索で見つからず、Kling 公式は機能概要ページのみ。他はサードパーティのガイド — [Kling feature page](https://kling.ai/feature/kling-4-5-preview); [Pika Academy](https://pika.art/learn/kling-4-5-preview-prompt-guide)
- Pika：拍（beat）ごとに秒数・主動作1つ・カメラ動作1つを与え、「その拍がどう終わるか」を書いて次の拍の起点にする。「Look」行で画風を末尾に1回だけ書く — [Pika Academy prompt guide](https://pika.art/learn/kling-4-5-preview-prompt-guide)
- カットなしにしたいなら「one continuous shot, no cuts」と明記し、場所の移動はカメラに運ばせる — [Pika Academy](https://pika.art/learn/kling-4-5-preview-prompt-guide)
- Higgsfield：選んだ尺の中でショットごとに時間範囲を割り振る — [Higgsfield blog](https://higgsfield.ai/blog/best-ways-to-use-kling-4-5)
- PixelDojo：「Shot 1 (0 to 5 s)」のような番号＋時間範囲がカット位置をモデルに伝える。カメラは「動きの種類・高さ・速度・ショットの終わり方」を書く公式 — [PixelDojo guide](https://pixeldojo.ai/guides/kling-4-5-preview-prompting-guide)
- アニメの戦闘：2〜4秒のショットに分け、各ショットにカメラ動作を1つ — [Higgsfield creator blog (tudormorari)](https://higgsfield.ai/@tudormorari/blogs/kling-4-5-is-insane-with-animations); [kubeez](https://kubeez.com/topics/kling-4-5-prompt-guide)
- 「Rules: one continuous shot. The camera stays on the same side of the two fencers.」（空間の左右反転を防ぐ） — [Higgsfield (dyyhoangaiker) 8 tests](https://higgsfield.ai/@dyyhoangaiker/blogs/is-kling-4-5-the-best-model-for-anime-8-text-to-video-tests-with-every-prompt)
- 会話シーンはカメラを「still or very slow」に — 同上検索要約（Higgsfield creator 系）
- 画風行の例：「2D hand-drawn TV anime, clean ink line art, flat cel shading」をプロンプト先頭に — [ITOKIRI 関連検索要約 / Higgsfield guides](https://higgsfield.ai/@dash_directed/blogs/kling-4-5-preview-prompt-guide)
- 漫画コマのアニメ化：絵柄は元画像に任せ、動き・カメラ・終わり方だけ書く — [Pika: anime scene](https://pika.art/learn/anime-scene-kling-4-5-preview); [Atlas Cloud](https://www.atlascloud.ai/blog/tips/ai-manga-to-anime)
- 日本語 Qiita（1,006作品検証）：「Animate this clean 2D manga keyframe directly in 12fps on-twos Japanese cel animation. Preserve the exact original black ink lineart weight, character proportions, and flat 1-shadow color palette.」— 2コマ打ち（on-twos）指定、480p で試作 — [Qiita AIアニメ白書](https://qiita.com/wqtfdmscd/items/6a979f6cbd28ce13b881)
- 構成を「セットアップ→カメラの振付→照明の変化→感情の転換」の順に書くと45秒全体のペース配分が安定 — 検索要約（[nanobanana](https://nanobanana.org/kling-4-5) / [invideo](https://invideo.io/ai-models/kling-4-5/) 系）
- 中国語圏でも「Kling 4.5 Preview 実戦ガイド：映画と番剧の 0-1 出片公式」がXで共有 — [X @DDJCXX](https://x.com/DDJCXX/status/2133049759833153595)

### Inferences
- カメラ語彙は特殊トークンではなく一般的な撮影用語（tracking / orbit / fly-through / push-in / pull-out / pan / tilt / low angle / whip pan 等）を自然文で書くのが基本。
- ネガティブプロンプト欄の有無は確認できず。実務では ITOKIRI のように「what must not happen」を本文内に書く方式が使われている。

### Gaps
- 公式のネガティブプロンプト仕様、プロンプト最大長（16K文字説は未検証）、公式カメラ語彙リストは見つからず。

## A3. 価格・クレジット・プラン・日本での利用・サードパーティ

### Takeaway
価格情報は媒体間で大きく矛盾。最も多く引用されるのは Kling Web サブスク内の「480p 約$0.014/秒・1080p 約$0.072/秒（12/21までのローンチ週割引）」。Preview はサブスク限定（Premier 必要説あり）・Web のみ、API は限定提供。Higgsfield は「Kling 4.5 独占」「R2V 最大6参照・$0.0132/秒〜」と宣伝。

### Cited Findings
- 480p ドラフト $0.014/秒、1080p $0.072/秒、ローンチ週割引で 2026-12-21 まで — [The Decoder / Kling release notes（検索要約）](https://the-decoder.com/kling-ai-launches-kling-4-5-preview-generating-45-second-ai-video-clips-in-one-pass/)
- 上記レートは Kling 自社 Web サブスクの単価で API 価格ではない — [linkmodel](https://www.linkmodel.ai/blog/kling-4-5-preview-pricing/) / [aivideowatch](https://aivideowatch.com/guides/kling-4-5-preview-pricing-guide-2026)（検索要約）
- 公式発表自体には価格がないとする記事もあり（クレジット価格・生成時間・正式版日付は未公表） — [hol.org](https://hol.org/blog/kling-45-preview-launch) / [inreels](https://www.inreels.ai/blog/kling-4-5-preview)（検索要約）
- クレジット：480p=4cr/秒・1080p=15cr/秒（Higgsfield ガイド記載）vs 480p=2cr/秒・1080p=8cr/秒（kling45.org、非公式サイト）— 矛盾 — [Higgsfield blog](https://higgsfield.ai/blog/best-ways-to-use-kling-4-5); [kling45.org](https://kling45.org/pricing)
- Standard プラン 660 クレジットは 15cr/秒換算で 1080p 約44秒/月 — [Higgsfield blog](https://higgsfield.ai/blog/best-ways-to-use-kling-4-5)（検索要約）
- サブスク限定、無料枠なし。Web のみ（モバイル未対応）、Premier サブスクで利用可という報道 — [inreels](https://www.inreels.ai/blog/kling-4-5-preview); [linkmodel](https://www.linkmodel.ai/blog/kling-4-5-preview-pricing/)
- 一方 Kling release notes の要約では「all creators、MCP・CLI・プラグイン経由でも利用可」— アクセス範囲の記述が矛盾 — [Kling release note（検索要約）](https://kling.ai/release-note/release-notes/Kling_4_5_Preview)
- API：公式 API で kling-4.5-preview（Draft-to-video、Precision Mode 対応）、480p $0.049（プロモ）/$0.066（定価）、1080p $0.197/$0.246 とする記事 vs 「API 価格未公表・一部企業のみ」とする記事 — [beatapi](https://beatapi.io/blog/kling-4-5-api-pricing); [inreels](https://www.inreels.ai/blog/kling-4-5-preview)
- 再販 API 例：PoYo 480p $0.044/秒、1080p $0.177/秒 — [PoYo](https://poyo.ai/hub/kling-4-5-preview-api-pricing)
- サブスク実効単価比較：Higgsfield Ultra $0.1042/秒、Kling Ultra+ $0.1434/秒（1080p） — [aivideowatch](https://aivideowatch.com/guides/kling-4-5-preview-pricing-guide-2026)
- Higgsfield：「Kling 4.5 Preview is LIVE on Higgsfield… anime, 2D and stylized 3D, with hand-drawn timing and impact」 — [X @higgsfield](https://x.com/higgsfield/status/2132490420454326661)
- Higgsfield：「Kling 4.5 Reference-to-Video is live, exclusively on Higgsfield. Add up to 6 references: characters, props, a location… from $0.0132 per second. Perfect for AI anime」 — [X @higgsfield](https://x.com/higgsfield/status/2133676631747359210)。日付は 12/17（[remio](https://www.remio.ai/articles/higgsfield-adds-kling-4-5-reference-to-video)）vs 12/18（[AGI Hunt](https://agihunt.info/en/e/1a285f74b21a93d950f9400bbbb)）
- Higgsfield の旧ガイドは「参照モードで最大10枚」と記載 — 6枚 R2V と矛盾（旧情報の可能性） — [Higgsfield blog](https://higgsfield.ai/blog/kling-4-5-on-higgsfield)
- 「$0で作った」系のX投稿は、返信で「他の生成と同様にクレジットを消費する」と反論あり — [X @aytyen](https://x.com/aytyen/status/2133732433031803201); [X @madmadhere](https://x.com/madmadhere/status/2133722361174323693)
- 日本市場：Kling は日本のアニメ・映像産業を狙い日本での活動を活発化 — [ITmedia ビジネス](https://www.itmedia.co.jp/business/articles/2512/18/news041.html)（※URL上は2025-12記事で、4.5以前の文脈の可能性）
- その他提供先として invideo、Pika、Atlas Cloud、PixelDojo、kie.ai 等がページを掲載 — [invideo](https://invideo.io/ai-models/kling-4-5/); [Pika](https://pika.art/learn/kling-4-5-preview-prompt-guide); [Atlas Cloud](https://www.atlascloud.ai/blog/tips/ai-manga-to-anime); [kie.ai](https://kie.ai/pricing)

### Inferences
- 「Higgsfield 独占」は Reference-to-Video 機能（と一時的な提供）についての Higgsfield 自身の主張で、Kling 本体の Web 版でも 4.5 Preview 自体は使える。
- 日本から Kling 公式 Web サブスクで利用可能と推定（日本語報道が「有料会員向け先行公開」と報じているため）。ただし地域制限の明記は見つからず。

### Gaps
- Kling 公式の料金ページ・プラン別クレジット付与量（Standard/Pro/Premier/Ultra+）を一次確認できず。
- fal.ai / Freepik での 4.5 提供状況は確認できず。

## A4. アニメ制作者の評価（強み・弱み）

### Takeaway
「現時点でアニメ表現とT2Vで最強」「カメラワークがやばい」「素人でも1週間でプロの構図」という絶賛と、「45秒の"溶けた線のスープ"」「参照が少ないほど学習データを吐き出す」「キャラデザがカット間でブレる」という批判が並存。業界への影響を巡る議論も起きている。

### Cited Findings
- 「以前は Kling はアニメが苦手と言われていたが、新モデルはアニメで特に驚きを与える」 — [X トレンド要約](https://x.com/i/trending/2133089375567163544)
- 「Kling 4.5 is currently the best model for anime depiction and text-to-video. The only thing missing is omni-reference.」 — 検索要約（[X trending](https://x.com/i/trending/2132109457224024476) 周辺の投稿）
- ITmedia：日本風アニメの作例に「カメラワークやばい」「AIアニメもここまで来たか」、キャラ崩れが少ない点に注目 — [ITmedia AI＋](https://www.itmedia.co.jp/aiplus/article/2612/15/2000004038/)
- note「画像1枚が45秒のアニメに」：日本のAIクリエイターが開始画像1枚＋プロンプトのみ、修正・編集なしで29秒のバトルアニメを公開 — [note 凪](https://note.com/naginotes/n/naf2b3c26a795)
- MiraMusic：「Kling4.5からAIアニメは本当に簡単になりました。素人が1週間あれば簡単で楽なアクションやプロの構図が手に入る。差別化するにはストーリー性を含んだ映像、ディレクション」 — [X @MiraMusic_AI](https://x.com/MiraMusic_AI/status/2133750006373064907)
- Reddit で夜の街の女剣士の剣戟（手描きに迫る作画）クリップが称賛 — [AGI Hunt](https://agihunt.info/en/e/1a2801b57dae9d5dfec14415c18)（二次報道）
- 批判：「Kling 4.5 hasn't solved anime. It's solved generating 45 seconds of melting line soup… The less assets you provide, the shorter the duration, the more the model will OUTPUT the data it was trained on verbatim.」 — [X @yohirakun](https://x.com/yohirakun/status/2132287550131748884)
- 実地テスト：戦闘シーンでマスクのキャラのデザインがカット間で変化、個性の強いデザインは保持。対策は両キャラに強い視覚特徴を持たせるか、両者が写るキーフレームから開始。モデルが勝手に複数ショットに切ることも — [VidGuy](https://www.vidguy.ai/blog/how-to-make-ai-anime-with-kling-4-5)
- 実写のカオスなフォトリアルはまだ苦手、アニメは得意という初期比較 — [remio](https://www.remio.ai/articles/higgsfield-adds-kling-4-5-reference-to-video)（検索要約）
- 業界議論：ベテランアニメーターが人材流出による衰退を懸念、別のクリエイティブディレクターは表現の幅が広がると主張 — [X トレンド](https://x.com/i/trending/2133089375567163544)（人物名は検索要約の記載で未検証）
- Qiita はアニメーション部門ランキング1位と記載（どのランキングか不明） — [Qiita](https://qiita.com/mamadouhurbourg/items/daec087564e9772f30f3)
- 日本語の早期体験記事 — [note AI監督2077](https://note.com/ai_manga2077/n/na0fb3bad8aa6); [note okihiro](https://note.com/okihiro_ai_lab/n/n7d2d19e9ad30)

### Inferences
- 強み：カメラワーク（トラッキング/オービット）、作画タイミング（溜め→解放）、45秒の一貫性、T2V だけでもアニメ調になる。弱み：参照なしのキャラ一貫性、線の不安定さ、学習データ由来の既視感（権利面のリスクも含意）。

### Gaps
- 「line boil（線のちらつき）」を定量的に検証したソースは見つからず。日本語リップシンク精度の独立検証もなし。

## B. RKJ VIDEO「えぐい...kling4.5はアニメ業界を変えた」（oa0sgHMUJGo）の内容と制作手法の推定

### Takeaway
動画本体の内容（説明文・使用ツール・プロンプト）は、検索では一切ヒットせず確認できなかった。確認できたのはチャンネル情報（日本のAI動画・SNS解説チャンネル、Higgsfield アフィリエイトリンクを多用）のみ。制作手法は、同時期の Kling 4.5 アニメ作例の公開ワークフローからの **推定** になる。

### Cited Findings（確認済み事実）
- RKJ VIDEO（@RKJVideoforyou）は AI・SNSマーケ・動画編集を扱う日本の YouTube チャンネル — [YouTube チャンネル](https://www.youtube.com/@RKJVideoforyou)
- 登録者：約8.08万・総再生約560万・238本・2017年2月開設（Social Blade、2026年3月時点データ）vs 9.52万人（ユーチュラ、日付不明）— [Social Blade](https://socialblade.com/youtube/handle/rkjvideoforyou); [ユーチュラ](https://en.yutura.net/channel/98593/chart/)
- 運営者「RKJ VIDEO りょう」氏は Filmora AI スクールで講師登壇 — [Filmora 動画](https://www.youtube.com/watch?v=mWkgDJVw7Tc)
- 近年の動画に Higgsfield のアフィリエイトリンク（「5回まで無料で生成可能」）を記載 — 検索要約（[RKJ 動画例](https://www.youtube.com/watch?v=Lp_wK4bWguE)）
- 同チャンネルの関連動画：「【速報】動画生成AIランキング1位 Black Falcon (HappyWan) が登場。1回で45秒生成！確実に seedance2.5 を超えた」、「Higgsfield のサブスク要らないかも。API 解禁（写真1枚1円）」、「超リアルなAIインフルエンサーを3秒で作る方法」 — [YouTube 4sfeJ23qNhI](https://www.youtube.com/watch?v=4sfeJ23qNhI); [YouTube Lp_wK4bWguE](https://www.youtube.com/watch?v=Lp_wK4bWguE); [YouTube FlT-7rwshZc](https://www.youtube.com/watch?v=FlT-7rwshZc)
- 動画ID「oa0sgHMUJGo」およびタイトル文字列での検索結果はゼロ — 検索実施済み（該当なし）

**同時期の Kling 4.5 アニメの公開ワークフロー（推定の根拠）**
- ITOKIRI（Higgsfield 上の制作者ブログ）：各テイクは 2520×1080 の「リファレンスシート」（人物・場所を番号付きパネルで並べた1枚画像）を開始フレームにし、シートを6フレーム見せてからハードカットで本編へ。シートの内容をコピーしないよう「take no thread and no figure from it」等の除外指示。プロンプト順は「シートのルール→タイミング→テイク全体のルール→パートごと（誰がどのパネルか・立ち位置・最初のフレーム・秒数付きショットリスト・光・音・起きてはいけないこと）」。リズムは「stillness, charge, release, stillness」 — [Higgsfield ITOKIRI](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime)
- Higgsfield R2V：キャラ・小物・場所の最大6参照から生成、「AIアニメに最適」 — [X @higgsfield](https://x.com/higgsfield/status/2133676631747359210); 解説ショート [YouTube](https://www.youtube.com/shorts/PTlgLtYLaeY)
- 「GPT Skydive + Higgsfield Kling 4.5 でアニメ戦闘シーン」（キー画像を画像生成AIで作り Kling で動かす組み合わせ。"GPT Skydive" が何かは未確認） — [X @madmadhere](https://x.com/madmadhere/status/2133722361174323693)
- 自分をアニメの主人公にする手順記事 — [Higgsfield kaye_creatives](https://higgsfield.ai/@kaye_creatives/blogs/how-to-star-in-your-own-anime-with-kling-4-5)
- 「1プロンプトでフル戦闘」系の英語チュートリアル動画 — [YouTube ZT7aZqkB6ho](https://www.youtube.com/watch?v=ZT7aZqkB6ho); Dan Kieft のまとめ — [vercel page](https://kling-4-5-ai-animation.vercel.app/)
- 開始画像1枚＋プロンプトのみ、編集なしで29秒バトルアニメ — [note 凪](https://note.com/naginotes/n/naf2b3c26a795)
- アニメファイトのテンプレ共有 — [X @magsimich](https://x.com/magsimich/status/2133521935325614472)

### Inferences（推定・未確認）
- 公開日：タイトルとトレンドから 2026-12-14〜19 の間と推定（未確認）。
- 使用プラットフォーム：チャンネルが Higgsfield アフィリエイトを常用しているため、Higgsfield 経由の Kling 4.5（T2V または 12/17〜 の Reference-to-Video）を使った可能性が高い（推定）。Kling 公式 Web の可能性も排除できない。
- 想定ワークフロー（この種のバズ作例の典型）:
  1. キー画像／キャラ設定画を画像生成AI（Nano Banana 系・GPT 画像系・Midjourney 等）で作る。キャラは強い視覚特徴を付ける。
  2. 開始フレーム（必要なら終了フレーム）として投入、または Higgsfield R2V にキャラ・場所・小物を最大6枚投入／ITOKIRI式リファレンスシート。
  3. プロンプト：先頭か末尾に画風1行（例「2D hand-drawn TV anime, clean ink line art, flat cel shading, 12fps on-twos」）→ 秒数付きショットリスト（2〜4秒/ショット、各ショットにカメラ動作1つ：tracking / orbit / push-in / low-angle / whip pan など）→ 光・効果音・台詞（日本語）→ 禁止事項。
  4. 480p Draft で複数回試作 → 良い方向性を 1080p で本番。
  5. 45秒以内の複数クリップを編集ソフト（同氏は Filmora 講師歴あり）でつなぎ、BGM/字幕を追加（推定）。
- 動画の主張（「アニメ業界を変えた」）は、ITmedia・Xトレンドで同時期に広がった「日本風アニメのカメラワークがやばい」論調と一致していると思われる。

### Gaps
- 動画の説明欄・チャプター・使用プロンプト・使用ツール・公開日は、YouTube の bot チェックにより（指示どおり回避せず）確認不能。X / note での言及も検索ではヒットせず。
- RKJ VIDEO の X アカウントや note の有無も見つからず。
- 確認するには、ユーザー自身がブラウザで動画説明欄（ツールのリンク、プロンプト配布の有無）を確認するのが最短。
