# 商用/クローズドAI動画生成サービス（アニメ用途）比較ノート — 2026-12-18時点

> 調査方法の注記: 本ノートはWebSearch（検索結果の要約）に基づく。WebFetchは本セッションのネットワーク制限で失敗した（en.wikipedia.org / elser.ai / animey.ai / support.google.com などが名前解決不可）。つまり各URLの本文は直接読めておらず、検索エンジンが返した要約を根拠にしている。数値（特に価格）は出典間で食い違いが多く、2026年のAI動画ブログには販売元/アフィリエイト系が多い。重要な数値は公式ページでの再確認が必要。

## Q0. 各サービスの最新モデルと主な機能（2026年12月時点）

### Takeaway
2026年後半は「1回で15〜45秒・ネイティブ音声・多数の参照画像」が標準になった。最新の主力は Kling 4.0（2026-10-15、4.5 Previewは2026-12中旬）、Seedance 2.5（2026-07-31）、MiniMax H3 / Hailuo 03（2026-07-31）、Vidu Q3、Google Gemini Omni（Veoの後継、2026-05〜）。OpenAI Sora はアプリとAPIの終了が2026-03-24に発表されており、選択肢から外れつつある。

### Cited Findings
**Kling（快手 / 可灵）**
- Kling 3.0（Omni版を含む）は2026-02-04〜05頃にリリース。 — [CloudZero](https://www.cloudzero.com/blog/kling-ai-pricing/); [Atlas Cloud](https://www.atlascloud.ai/blog/tips/kling-3.0-review-features-pricing-ai-alternatives)
- Kling 3.0: タイムスタンプ付きプロンプトによる「マルチショット」で、1クリップ内で最大6カットを切り替え可能。キャラクター一貫性の評価が高い。 — [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026); [pulsemotionhub](https://www.pulsemotionhub.com/blog-kling-vs-hailuo-vs-seedance.html)
- Kling 4.0 Flash は2026-09-28に一部ユーザーへ提供、フルモデルは2026-10-15に公開。 — [imaginetovideo](https://imaginetovideo.com/blog/kling-ai-4-0-guide-4k-hdr-30-second-video); [PixVerse blog](https://pixverse.ai/en/blog/kling-4-release-date)
- Kling 4.0: 1回で3〜30秒（3.0は15秒）。「Omni Reference」で画像・動画・被写体を合計15件まで参照可能。キーフレームは最大10。ステレオ音声を同時生成。延長で最大2分（公開時は「coming soon」）。 — [imaginetovideo](https://imaginetovideo.com/blog/kling-ai-4-0-guide-4k-hdr-30-second-video); [aiidelist](https://aiidelist.com/blog/kling-4); [imagine.art](https://www.imagine.art/insights/kling-4-review)
- 4K/HDRは、アニメ比較テストの時点ではまだ「coming soon」で、4Kが使えるかどうかは出典間で食い違う。 — [Animey](https://www.animey.ai/blog/kling-4-anime-test)
- Kling 4.5 Preview: 公式ブログと2026-12-14付のプレスリリースによると、有料会員向けに先行公開。1パスで45秒生成、低コストの「Draft mode」あり。フル版の時期は未発表。 — [Kling公式ブログ](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access); [Plataforma Media 2026-12-14](https://www.plataformamedia.com/en/2026/12/14/media-outreach-508146/); [Zawya](https://www.zawya.com/en/press-release/asia-press-releases/kling-ai-launches-kling-4.5-preview-bringing-45-second-video-generation-and-cost-effective-draft-mode-to-creators-2942062)
- Kling 4.5 Previewを試した日本の書き手（AI監督2077）は「Seedance 2.5と同等以上」と書いているが、検索で見つかった早期レビューはこの1件のみ。 — [note: AIスタジオワンルーム](https://note.com/ai_manga2077/n/na0fb3bad8aa6); [note: 香川友志](https://note.com/kagawatomo/n/n90ecc81972a9)

**Seedance（ByteDance / Dreamina・CapCut・即夢Jimeng・Doubao）**
- Seedance 2.0: 参照入力は最大12件。音素単位のネイティブリップシンクに8言語以上で対応。 — [CineD JP](https://www.cined.com/jp/bytedance-seedance-2-5-api-goes-live-30-second-single-shot-clips-50-reference-inputs-and-3d-camera-blockouts/); [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026)
- Seedance 2.5 は2026-07-31に正式公開（Volcano Engine FORCE で発表）。中国では即夢とDoubao、海外ではDreaminaが最初に提供。 — [ByteDance Seed公式ブログ](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5); [TechNode 2026-07-31](https://technode.com/2026/07/31/bytedance-launches-seedance-2-5-video-generation-model/); [Dreamina公式](https://dreamina.capcut.com/resource/seedance-2-5-launch)
- Seedance 2.5: 1テイクで30秒・音声付き。参照入力は最大50件。部分再描画（局所編集）、タイムスタンプ単位の編集、カメラ制御、3Dホワイトボックスのプレビューに対応。 — [The Decoder](https://the-decoder.com/bytedances-seedance-2-5-generates-30-second-video-clips-with-built-in-audio/); [TheNextWeb](https://thenextweb.com/news/bytedance-seedance-2-5-ai-video-4k-30-seconds); [CineD](https://www.cined.com/bytedance-seeda)
- 2.5の4K対応はTheNextWebが「ネイティブ4K」とする一方、CineDは「4Kは2.0の話で、2.5の上限解像度は未公表」としており食い違う。API公開状況（BytePlus ModelArk）も、公開済みとする記事と「準備中」とする記事がある。 — [TheNextWeb](https://thenextweb.com/news/bytedance-seedance-2-5-ai-video-4k-30-seconds); [CineD](https://www.cined.com/?p=432795); [The Decoder](https://the-decoder.com/bytedances-seedance-2-5-breaks-the-30-second-barrier-for-ai-video-generation/)

**Hailuo / MiniMax**
- MiniMax H3（消費者向け名称はHailuo 3.0 / Hailuo 03）は2026-07-31に発表。4〜15秒、最大2K、ステレオ音声を同時生成、参照からの動画生成（Ref2V）に対応。33Bのオープンウェイトとされるが、ライセンス条件は要確認。Hailuo 2.3は旧モデル扱い。 — [reapi.ai](https://reapi.ai/blog/hailuo-h3-minimax-h3-api-guide); [howaiworks](https://howaiworks.ai/models/hailuo/); [kunya.ai](https://kunya.ai/blog/minimax-h3-the-omni-modal-video-model-that-rewrites-ai-video-in-2026)
- （H3以前の情報）Hailuo 2.3はネイティブ音声に非対応だった。 — [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026)

**Vidu（生数科技 / ShengShu）**
- Vidu Q3は16秒・ネイティブ音声付き。リリース時期は2026-01（参照動画機能は04に追加）とする記事と、2026-04とする記事に分かれる。 — [topview.ai](https://www.topview.ai/vidu-q3); [chatforest](https://chatforest.com/reviews/vidu-shengshu-ai-video-generation/)
- Reference-to-Videoは最大7被写体で、被写体ごとに声を割り当てられる。 — [melius](https://www.melius.com/blog/best-ai-video-generators-consistent-characters)
- SXSW 2026（2026-03）で「アニメシリーズ制作向けソリューション」として発表。キャラクター一貫性、リップシンク、再利用できる被写体ライブラリが柱。 — [Yahoo Finance (PR)](https://finance.yahoo.com/news/vidu-unveils-worlds-first-ai-130000064.html); [sxsw.md](https://sxsw.md/news/2026-03-16-vidu-ai-animated-series-production)

**Google（Veo → Gemini Omni）**
- Veo 3.1は2025-10に発表され、Flow、Gemini API、Vertex AI、Geminiアプリで提供された。Flowには「Veo 3.1 - Lite」（4/6/8秒）もある。 — [Google公式ブログ](https://blog.google/technology/ai/veo-updates-flow/); [Flowヘルプ](https://support.google.com/flow/answer/16352836)
- Gemini Omni（Omni Flash）は2026-05のGoogle I/Oで発表された「any-to-any」型の動画モデル。GeminiアプリではVeoから置き換わった。Gemini APIのVeo 3.1 previewは2026-10-22に終了予定で、後継はOmni。Omni 1.1 FlashのGAは2026-08-27、Omni 1.2 Flashは2026-11-05とされる。いずれも二次情報で、Google公式では未確認。 — [geotoolbox](https://geotoolbox.ai/blog/gemini-omni); [goodaiguide](https://goodaiguide.com/models/gemini-omni-1-2-flash/); [metavert](https://metavert.io/compare/veo-vs-gemini-omni); [cinevva](https://app.cinevva.com/news/2026-05-19-google-io-gemini-omni)

**OpenAI Sora 2**
- OpenAIは2026-03-24、Soraのコンシューマーアプリ（およびAPI）の終了を発表。発表時点では終了日は未定だった。Disneyとの提携も解消と報道。ChatGPT内の動画機能も終了するという報道もあるが、単一媒体の報道。 — [Axios 2026-03-24](https://www.axios.com/2026/03/24/openai-discontinue-sora-video-app); [9to5Google](https://9to5google.com/2026/03/24/openai-shutting-down-sora-video-generation-app-but-without-explaining-why/); [CBS News](https://www.cbsnews.com/news/sora-ai-openai-discontinues); [PC Gamer](https://www.pcgamer.com/au/software/ai/openai-discontinues-sora-video-generation-app-disney-pulls-out-of-usd1-billion-investment-deal/)

**Runway**
- Gen-4.5: 1クリップ2〜10秒、720p。Runway自身も、長いクリップや複数キャラクターでは一貫性が落ちると案内している。 — [melius](https://www.melius.com/blog/best-ai-video-generators-consistent-characters)

**その他・ベンチマーク**
- Artificial Analysis のT2V v2.1（音声なし）スナップショットでは、Muse Video 2（720p、2026-12リリース表記）がElo 1260で首位、2位PixVerse V7、3位HappyWan。音声ありのv2.1埋め込みではWan 3.0が首位（1175）。2026-09-02のスナップショットでは Gemini Omni Flash 1238、Wan 3.0 1237、MiniMax H3 Max 1235 の順。いずれもスナップショットで、日付のメタデータに不整合がある。 — [Artificial Analysis](https://artificialanalysis.ai/video/leaderboard/text-to-video); [benchmarklist](https://benchmarklist.com/arenas/artificial_analysis_text_to_video/)
- Vidu Q3は「Artificial Analysisで世界2位・中国1位」と自称している（企業発表）。 — [pexo.ai](https://pexo.ai/blog/vidu-ai-review-6505); [aitoolbox.hk](https://www.aitoolbox.hk/tools/vidu-ai/)

### Inferences
- 2026年12月時点でアニメ制作者が実際に選ぶ主力は Kling（4.0／4.5 Preview）、Seedance 2.5、Vidu Q3、MiniMax H3 の中国勢4つ。Googleは主力がOmniへ移行中、Soraは事実上の撤退、Runwayはアニメ用途では脇役になっている。
- 汎用ランキング（Artificial Analysis）の上位とアニメ適性は一致しない。アニメの判断は専門テストやクリエイターの声を優先すべき。

### Gaps
- Pika、Luma（Ray3など）、Midjourney Video（V1/V2）、PixVerse V7、Runway Aleph の2026年後半の最新仕様とアニメ評価は、検索予算内で信頼できる情報を得られなかった（Midjourney video V2は検索でヒットなし）。
- Gemini Omni の仕様（最大秒数、解像度、参照機能）とFlowのクレジット消費量は、Google公式で未確認。

## Q1. アニメ／2Dセル調に最適なのはどれか、その理由

### Takeaway
アニメ用途での評価は「Seedance（2.0／2.5）が元絵の画風保持で最有力、Klingは演技・連続シーン・一貫性に強い、Viduは低コストでアニメ表現がきれい、Hailuoはスタイライズされた動き向き」に収束している。Veo／Omni、Sora、Runway は写実寄りで、アニメ用途の評価は低め。ただし大半はベンダー系ブログか個人ブログの評価。

### Cited Findings
- アニメ特化の比較記事は、Kling 3.0 Omniを「アニメのストーリーテリングで総合ベスト」と評価。連続シーンはKling、参照重視のワークフローはSeedanceが勝つとしている。Veoは写実的な質感や過剰な動きを抑えるのに手間がかかるとされる。 — [elser.ai](https://www.elser.ai/blog/kling-vs-seedance-vs-veo-for-anime-videos-which-ai-model-wins-in-2026)
- Animeyのテスト（Kling 4.0、Kling 3.0、Seedance 2.0、Wan 2.7、MiniMax H3を比較）では、Kling 4.0はプロンプトを始まりと終わりのある「小さな演技」として解釈し、感情のビートが最も明確だった。 — [Animey](https://www.animey.ai/blog/kling-4-anime-test)
- 日本のnote記事では「アニメ系はSeedance 2.0の方が明確に高品質。元画像の画風がほぼ保たれ、顔・髪・服の細部も維持される。実写・広告はKling 3.0が優位」という評価がある。 — [note: ミツカル](https://note.com/ai_mitsukaru/n/na58654b1f71b)
- 130本以上を制作した個人の比較では「人物・キャラクター系はSeedance 2.0、動物・自然・風景系はKling」が優位。 — [note: 修羅系](https://note.com/rich_emu7600/n/ne2e4f6328c89)
- Hailuo 2.3はイラスト調の比率を保てる点で「スタイライズされた動きに最も強い汎用モデル」とされた。弱点は動物の体の動き。（H3以前の評価） — [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026)
- Vidu はアニメ調の動きとリファレンスからの生成で知られる。あるハンズオンでは、同じプロンプトでRunwayやKlingよりアニメ出力がきれいで表情豊かだった。 — [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026); [pexo.ai](https://pexo.ai/blog/vidu-ai-review-6505)
- Runway Gen-4.5は、スタイライズやアニメの出力ではレビュアー評価が低い（編集ツールとワークフローは強い）。 — [ai-solutes](https://ai-solutes.com/what-if-generating-hd-videos-was-ultra-fast-exploring-vidus-text-to-video-magic/)
- PixAI（アニメ画像サービス、つまり当事者）のブログは「Kling 3.0やGoogle Veo/Omniは最も印象的だが、得意なのはリアル系」として、アニメ専用の PixAI v4.0 Preview を推している。実写動画をアニメ化するなら DomoAI を推奨。 — [PixAI blog](https://blog.pixai.art/en/best-ai-anime-video-generator/)
- 別の比較記事は、アニメ・スタイライズ系の最適解として PixVerse V4.5 を挙げている（V4.5は旧世代で、記事の日付は不明）。 — [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026)
- OpenArt（当事者）のガイドは、アニメ向けにOpenArtを1位としている。KreaはKlingやWanなどアニメ対応モデルをNodesワークフローと併せて提供している。 — [OpenArt blog](https://openart.ai/blog/best-ai-video-generators-for-anime/)

### Inferences
- 「線の安定性」と「3D・写実への画風ドリフト」について、モデル別に定量比較した独立ソースは見つからなかった。ただ、各記事の傾向をまとめると、元絵（i2v）を入力して画風を保持させる用途ではSeedance、演技・カット割りではKling、という使い分けが2026年の定番になっている。
- Veo/Omni、Sora、Runwayは写実寄りの学習が強く、アニメではリアル質感へのドリフトに対策が必要、という評価が複数の記事で一致している。

### Gaps
- Seedance 2.5、MiniMax H3、Kling 4.5でアニメ品質を独立に比較したテストは、Animey記事（本文は未読）以外に見つからなかった。
- X（Twitter）上のアニメクリエイターの具体的な投稿は、検索ツールから直接取得できなかった。

## Q2. アニメに効く機能（開始／終了フレーム、参照画像、リップシンク、日本語ネイティブ音声など）

### Takeaway
アニメ制作で決定的なのは、(1) キャラクターシートなどの多数参照（Seedance 2.5は50件、Kling 4.0は15件、Vidu Q3は7被写体）、(2) キーフレーム／開始・終了フレーム（Kling 4.0は最大10キーフレーム）、(3) 1回の長尺生成とマルチショット（Kling 3.0は6カット、Seedance 2.5は30秒、Kling 4.5 Previewは45秒）、(4) ネイティブ音声と多言語リップシンク（Seedance 2.0は8言語以上、Viduは被写体ごとの声）。

### Cited Findings
- Kling 4.0は Omni Reference（最大15件）、最大10キーフレーム、ステレオ音声、最大30秒に対応。参照はアニメキャラクターを角度違いでも一貫させるのに有用とされる。 — [imaginetovideo](https://imaginetovideo.com/blog/kling-ai-4-0-guide-4k-hdr-30-second-video); [PixVerse blog](https://pixverse.ai/en/blog/kling-4-release-date)
- Kling 3.0はマルチショットで1クリップ内に最大6カットを持てるため、アニメ風の短い連続シーンに近い作り方ができる。 — [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026)
- Klingのモーションコントロールは9〜12クレジット/秒、ボイスコントロールは+2クレジット/秒。 — [CloudZero](https://www.cloudzero.com/blog/kling-ai-pricing/); [drizzle.gg](https://www.drizzle.gg/models/kling-ai-pricing)
- Seedance 2.0は音素単位のネイティブリップシンクに8言語以上で対応。Seedance 2.5は参照50件、局所再描画、タイムスタンプ単位の編集、カメラ制御、3Dブロックアウトに対応。 — [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026); [CineD JP](https://www.cined.com/jp/bytedance-seedance-2-5-api-goes-live-30-second-single-shot-clips-50-reference-inputs-and-3d-camera-blockouts/)
- Vidu Q3は最大7被写体の参照に、被写体ごとの声、リップシンク、再利用できる被写体ライブラリを組み合わせられ、アニメシリーズ制作向けとして訴求している。 — [melius](https://www.melius.com/blog/best-ai-video-generators-consistent-characters); [sxsw.md](https://sxsw.md/news/2026-03-16-vidu-ai-animated-series-production)
- MiniMax H3は参照画像からの動画生成（Ref2V）、2K、ステレオ音声に対応。 — [kunya.ai](https://kunya.ai/blog/minimax-h3-the-omni-modal-video-model-that-rewrites-ai-video-in-2026)
- Veo 3.1 + Flowでは、Flowに新しいコントロール（フレーム指定や素材指定など）が追加された（2025-10時点）。 — [Google公式ブログ](https://blog.google/technology/ai/veo-updates-flow/)

### Inferences
- 「キャラ設定画を参照に入れ、キーフレームで演技を固定し、ネイティブ音声で台詞を付ける」という一気通貫の制作は、2026年後半ならKling 4.x、Seedance 2.5、Vidu Q3のいずれでも理屈上は可能。

### Gaps
- 日本語ネイティブ音声とリップシンクの品質（声質、イントネーション、口パクのアニメ的な自然さ）をサービス間で比較した信頼できるソースは見つからなかった。Seedanceの「8言語以上」に日本語が含まれるかも未確認。
- Motion brush（Kling旧機能、Runway）が2026年版でも残っているかは未確認。

## Q3. 料金（月額プラン、5〜10秒クリップあたりの概算）

### Takeaway
10秒クリップの目安はおおむね0.5〜4ドル。Klingは1080p＋音声で10秒約120クレジット（Proプランで約1.3ドル相当）。Seedance 2.0はDreaminaの大口プランで10秒約1.9ドル、BytePlus APIでは10秒約3.7ドル。各サービスとも無料枠は毎日付与されるが、透かし付き。価格は出典間で大きく食い違う。

### Cited Findings
- Klingのクレジット単価: 720p音声なし6クレジット/秒、1080p音声なし8、720p音声あり9、1080p音声あり12、ネイティブ4Kは30クレジット/秒。1080p＋音声の10秒は約120クレジット。 — [CloudZero](https://www.cloudzero.com/blog/kling-ai-pricing/); [virse.ai](https://www.virse.ai/blog/kling-3-0-pricing); [drizzle.gg](https://www.drizzle.gg/models/kling-ai-pricing)
- Klingのプラン: 無料は66クレジット/日（翌日に繰り越さない）。Standardは初月6.99ドル→月8.80ドルで660クレジット。Proは3,000クレジットで月25.99〜32.56ドル（29.99ドルとする記事もある）。Premier/Ultraは8,000クレジットで月約64.99〜80.96ドル。2026-12-05時点で確認したとするガイドあり。追加購入は約1ドル/66クレジット。 — [felloai](https://felloai.com/kling-ai-pricing/); [pixara](https://www.pixara.ai/blogs/Kling-ai-pricing-2026); [CloudZero](https://www.cloudzero.com/blog/kling-ai-pricing/)
- Seedance（Dreamina）: 2.0は720pで17クレジット/秒、2.0 Fastは8、Miniは5。米国Basicの初月0.29ドル（1,575クレジット）オファーの後は月15ドル。無料枠は米国で120クレジット/日（2.0の5秒クリップ約1本分、透かし付き）。 — [Dreamina公式](https://dreamina.capcut.com/seedance/seedance-2-5-pricing-2026); [endless.app](https://endless.app/blog/seedance-pricing)
- Seedanceの別の価格情報: Dreaminaは月9.60ドル／39.90ドルとする記事あり。Proで10秒約1.91ドル（最大バンドル時）。APIは720pで約0.15ドル/秒、BytePlusで10秒3.74ドル。2.5はDreaminaのローンチオファーで0.097ドル/秒（公式レートカードは未公表）。 — [ai-media-studio](https://www.ai-media-studio.com/dreamina-pricing); [seedancetips](https://seedancetips.com/reviews/seedance-pricing-review/); [indibloghub](https://indibloghub.com/seedance-pricing); [TheNextWeb](https://thenextweb.com/news/bytedance-seedance-2-5-ai-video-4k-30-seconds)
- Viduは高速・低コストで、オフピーク時は半額とされる。 — [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026)
- Klingの価格を約0.15ドル/秒とする記事と、プラン制として扱う記事がある。 — [aiapi-pro](https://aiapi-pro.com/blog/best-chinese-ai-video-models-2026)
- アグリゲーター各社:
  - Krea: 無料100ユニット/日。Basic 9ドル、Pro 35ドル、Max 105ドル。主力動画モデルはPro以上で解放。
  - Higgsfield: Starterは15ドル/200クレジットとする記事と、19ドル/270クレジット（2026-12の比較）とする記事がある。無料枠の有無も出典で食い違う。
  - Freepik: 価格ページはMagnificへリダイレクト。Premium €16、Premium+ €36（無制限）。
  - OpenArt: 月14〜240ドル。商用利用は34ドルのPlus以上。
  - Midjourney: 月10/30/60/120ドル。無料プランなし。動画は画像サービスの付加機能。
  — [freeaivideohub](https://www.freeaivideohub.com/higgsfield-pricing); [manymotions](https://manymotions.com/blog/higgsfield-alternatives-2026); [dev.to](https://dev.to/goofy_guy_82b824672f176af/best-higgsfield-alternatives-in-2026-prices-and-models-compared-182h); [aliteq (Dec 2026)](https://aliteq.com/openart-alternatives); [hokai](https://hokai.io/hub/tools/openart)

### Inferences
- Kling Pro（約3,000クレジット、月26〜33ドル）なら、1080p＋音声の10秒クリップは月25本前後。アニメは1カットに何度も試行が必要なので、実際の完成本数はさらに少なくなる。
- アグリゲーター（Higgsfield、Krea、OpenArt、Freepik）は複数モデルを試すのに便利だが、上位モデルが上位プランでしか使えないことが多い。主力モデルが決まっているなら公式サービスの方が単価は有利、という見方が妥当（推論）。

### Gaps
- Hailuo / MiniMax H3、Vidu Q3、Gemini Omni（Google AI Pro/Ultra、Flowのクレジット）、Runway、Pika、PixVerse、Luma の最新の月額料金とクリップ単価は、信頼できる数値を得られなかった。
- 日本円での料金や、日本のApp Store価格も未確認。

## Q4. 制限事項（コンテンツフィルタ、アニメIP・既存キャラクター、日本での利用可否）

### Takeaway
最大の論点はSeedance 2.0の著作権騒動（2026-02）。名探偵コナンやウルトラマンなどの生成動画が拡散したことを受けて、内閣府がByteDance日本法人に対応方針の提出を求め、ByteDanceは2026-02-26にサービス調整（権利侵害の抑制、パーソナライズ機能の制限）を発表した。既存アニメIPのキャラクター生成は各社とも規制が強まる方向にあると考えるべき。

### Cited Findings
- 名探偵コナンやウルトラマンなどのキャラクターを使ったSeedance 2.0の動画がSNSで拡散し、内閣府が調査を開始、ByteDance日本法人に対応方針の速やかな提出を要請した。 — [segmind](https://blog.segmind.com/seedance-2-0-copyright-issues-what-happened-and-whats-next/); [toolgate](https://toolgate.ai/seedance-2-0-ignites-a-global-copyright-firestorm-the-ai-industrys-newest-crisis/)
- ByteDance Japanは2026-02-26、Seedance 2.0に権利侵害リスクを厳しく制御するサービス調整を加えたと発表。パーソナライズ機能も制限した。 — [AIbase](https://news.aibase.com/news/25717); [tech360](https://www.tech360.tv/bytedance-enhances-safeguards-following-seedance-ai-video-controversy)
- DisneyとParamountが警告書を送付し、MPAも大規模な無断利用を非難。ByteDanceは安全策の強化を表明した。 — [AI Wire Media](https://aiwiremedia.com/news/policy-security/hollywood-accuses-bytedances-seedance-2-0-of-mass-copyright-violations); [aihola](https://aihola.com/article/bytedance-seedance-copyright-hollywood); [Asia Business Daily 2026-02-14](https://www.asiae.co.kr/en/article/2026021417013349575)
- Seedance 2.0のグローバル展開停止や日本でのサービス停止・再開（3/31）を伝える報道もあるが、「2026-05時点でどの国でも禁止されていない」とする記事もあり、停止情報は未検証扱いとした。 — [segmind](https://blog.segmind.com/seedance-2-0-copyright-issues-what-happened-and-whats-next/); [note: AI収益化ラボ](https://note.com/fuumanpnp/n/na54a2fe1e0c5)
- Atlas CloudにはSeedance 2.0の2Dアニメ向けプロンプト、コスト、制限をまとめたガイドがある（本文は未読）。 — [Atlas Cloud](https://www.atlascloud.ai/blog/guides/seedance-2.0-animation-2d)
- Soraは2026-03-24に終了が発表されており、Sora 2の「cameo」機能やアニメIPを使った生成は、新しく始める選択肢にならない。 — [Axios](https://www.axios.com/2026/03/24/openai-discontinue-sora-video-app)
- OpenArtは商用権を上位プラン（34ドルのPlus以上）に限定している。商用利用の可否はプランで変わる。 — [hokai](https://hokai.io/hub/tools/openart)

### Inferences
- 版権キャラクター（二次創作）の動画は、Seedanceでは2026年2月以降に明示的に抑制され、他社も同様のフィルタを持つ可能性が高い。日本向けの解説記事では「オリジナルキャラクター＋自前のキャラ設定画を参照に使う」前提で書くのが安全。
- 無料枠の透かしと、商用権がプランに依存する点は、収益化する制作者向けの記事では必ず明記すべき。

### Gaps
- Kling、Hailuo、Vidu、Gemini Omniが日本から利用できるか（地域制限、日本語UI、日本円決済）は、今回の検索では確認できなかった。
- 各社のアニメIPフィルタ（特定キャラクター名のブロックなど）の具体的な挙動は、公式ドキュメントで未確認。
- 未成年に見えるアニメキャラクターに関する各社のコンテンツポリシーの差も未調査。
