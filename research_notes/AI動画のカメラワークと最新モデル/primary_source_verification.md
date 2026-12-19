# 一次情報による検証：Kling 4.5 / 4.0 / 3.0 と MiniMax H3（2026-12-19時点）

検証方法：kling.ai（公式ブログ、公式ユーザーガイド、リリースノート、API料金ページ）、huggingface.co（MiniMaxAI/MiniMax-H3 の README・LICENSE・docs・公開API）、note.com（公開API）を curl で取得して読んだ。WebFetch と YouTube は使えない（YouTube はボット確認ページになる）。判定は CONFIRMED（一次情報で確認）/ CORRECTED（訂正。正しい内容を併記）/ NOT FOUND（一次情報では見つからない）の3つ。

## 主張1〜5：Kling 4.5 Preview（公開日・尺・Draft Mode・言語・入力・カメラ・料金）

### Takeaway
公式ブログで確認できたのは次の項目。2026-12-14付の公開、有料会員向けであること、最長45秒、16,000トークンのプロンプト、480p Draft Mode から 1080p で仕上げる流れ、18言語の追加（日本語は既存の対応言語）、tracking・orbit・fly-through の安定性、正式版の公開日が未発表であること。一方、入力の種類、最短3秒、カメラ操作パネルの有無、価格・割引は公式ページに載っていない。これらは第三者のサービスや利用者の note 記事でしか裏付けがない。

### Cited Findings
- **主張1：CONFIRMED（日付には注記あり）**。ブログの日付は「Dec 14, 2026」。本文は「Kling 4.5 Preview is here! Now open to subscribers, with API access for select enterprise customers and developers, plus MCP and CLI support.」と「Stay tuned for the full release of Kling 4.5.」で、正式版の日付は書かれていない。— [Kling blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access)
  - リリースノートのデータ（`path: Kling_4_5_Preview`）も `"date":"2026-12-14"`。ただし一覧ページの表示時刻は「2026-12-16 22:44」になっている。— [Kling Release History](https://kling.ai/release-note/release-history)
  - Renoise（第三者）の note は公開日を「2026年12月15日」と書いている。時差によるずれとみられる。公式は 12/14。— [note/renoiseai](https://note.com/renoiseai/n/nc0572da2bffc)
  - 招待制の事前テストは 12/11〜12 からX上に作例が出ていた（第三者の観察）。— [note/fuukanoo](https://note.com/fuukanoo/n/na7473936dfdd)
- **主張2（尺）：一部 CONFIRMED**。公式の記述は「Up to 45 Seconds in a Single Generation」と「up to 16,000 tokens per prompt」。**最短3秒は公式では NOT FOUND**。「3〜45秒、1秒刻み」と書いているのは第三者の提供サービス（Renoise、DomoAI）。— [Kling blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access); [note/renoiseai](https://note.com/renoiseai/n/nc0572da2bffc); [note/domoai](https://note.com/domoai/n/nf10ae660bfb8)
- **主張2（Draft Mode）：CONFIRMED**。公式の記述は「Draft Mode lets you explore creative directions at a lower cost. Try different storylines, character movements, and camera setups in 480p, then generate the final video in 1080p」。API の Enterprise 向けには「Precision Mode」もあり、詳細なプロンプトでカメラワークを詰められる。— [Kling blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access)
  - 利用者の実測では 480p が 848×480、1080p が 1888×1072、24fps、音声付きだった。— [note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)
- **主張2（言語）：CONFIRMED。日本語は対応している**。公式の記述は「This release adds support for 18 new languages, including French, Arabic, Italian, and Thai. These join Chinese, English, Japanese, Korean, Spanish, German, Portuguese, and Hindi.」と「generates dialogue in dozens of languages」。18＋8で合計26言語になるが、この合計数は公式が明記したものではなく計算による推定。— [Kling blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access)
- **主張3（入力の種類）：公式では NOT FOUND。第三者の情報では CONFIRMED**。公式ブログに入力モードの一覧はない。Renoise（第三者）が挙げる対応範囲は、テキスト→動画、先頭フレーム、先頭＋末尾フレーム（末尾だけの指定は不可）、プロンプト22,000文字まで。非対応は「参照画像・参照動画の入力」「4K出力」「音声のオフ」。— [note/renoiseai](https://note.com/renoiseai/n/nc0572da2bffc)
  - 「入れられるのは、プロンプト（文章）、最初のフレーム、最後のフレームの3つ」「参照画像を何枚も入れる機能は、Preview版には見当たりませんでした（12月16日の時点）」との報告もある（Kling MCP で検証したもの）。— [note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)
  - DomoAI（第三者）は「入力はテキストと画像のみ。参考動画の入力や動画の編集には対応していない」「4Kでの直接出力には対応していない」と書いている。— [note/domoai](https://note.com/domoai/n/nf10ae660bfb8)
  - 中間キーフレームと音声参照が使えないことは、どの一次情報にも明記がない。
- **主張4（カメラ）：一部 CONFIRMED**。公式の記述は「Complex camera moves—including tracking shots, orbits, and fly-throughs—remain steady and controlled」と「The camera moves in to catch a character's reaction or pulls back to reveal the wider scene」。**「カメラ操作パネルがない」は NOT FOUND**。公式ブログはパネルに触れておらず、カメラ指定の方法としてはプロンプト（と Enterprise 向け API の Precision Mode）しか書いていない。— [Kling blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access)
- **主張5（料金）：$0.014/秒・$0.072/秒は NOT FOUND。12/21までの割引は第三者情報のみ**。kling.ai の API 料金ページの動画APIに載っているのは Kling 3.0 Turbo、3.0、3.0 Omni だけで、4.0 と 4.5 の行はない。— [Kling Dev Pricing](https://kling.ai/dev/pricing)
  - Kling 本体（MCP）での利用者の実測（12/16時点、割引期間中）は、480p 45秒が90クレジット、下書きを1080pに上げると450クレジット、1080pで直接生成すると450クレジット。「公式のお知らせでは、会員は12月21日（UTC-8）までKling 4.5 Previewが最大50%オフ」「割引が終わった後のクレジット数は、公式に書かれていません」とも書いている。— [note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)
  - Higgsfield 経由（12/17時点、割引中）は、480pが1秒1クレジット、1080pが1秒2.5クレジット。— [note/temae](https://note.com/temae/n/nbec5340d4712)
  - Kling 本体のプランは、無料の Basic に月ごとのクレジット配布がない。Standard は初月$6.99、翌月から$8.8で月660クレジット。Pro は初月$25.99、翌月から$32.56で月3,000クレジット（12/17時点、第三者のまとめ）。— [note/sora_key](https://note.com/sora_key/n/n342a5bd9362f)
  - 公式ブログ（3.0の頃の記事）が挙げる月間クレジットは 660 / 3,000 / 8,000 / 26,000。100クレジットあたり $1.33〜$0.62。— [Kling blog: credit guide](https://kling.ai/blog/kling-video-3-0-credit-cost-guide)

### Inferences
- 1秒あたりの価格（$0.014 / $0.072）は、fal などの第三者APIの価格表から来た可能性が高い。Kling 公式の数字として書かないこと。
- 公式に「12/21まで最大50%オフ」の告知が出ている可能性はある。ただし今回確認できたのはアプリ内の表示を引用した第三者の記事だけ。

### Gaps
- Kling 4.5 の公式ユーザーガイド（quickstart）はサイトマップになく、見つからなかった。入力の種類、中間キーフレーム、Omni Reference、4K の可否は公式の文書で確かめられていない。
- 会員向けクレジット単価の公式ページは SPA（JavaScript で描画するページ）のため、本文を取得できなかった。

## 主張6：Kling 4.0（2026年10月）

### Takeaway
**CONFIRMED**。公式ユーザーガイドに、30秒のネイティブ生成、8,000トークン、Multi-shot（デフォルトで有効）、push-in・pull-out・pan・tracking・orbit の改善がそろって書かれている。公開の時期は次のとおり：9/30に early access 開始、10月に一般展開、リリースノートの日付は 2026-10-15。

### Cited Findings
- 「Kling 4.0 is entering early access, with a wider rollout coming in October」「Kling 4.0 generates videos up to 30 seconds long in a single generation, supporting long takes」「now up to 8,000 tokens」「Use up to 10 keyframe images」「Use up to 15 reference assets」（ブログの日付は Sep 30, 2026）。— [Kling blog: Kling 4.0](https://kling.ai/blog/kling40-kling-visual-realism-creative-control-introducing-storytelling)
- ユーザーガイドの記述は「Flexible camera direction: Kling 4.0 has a deeper understanding of camera movement and multi-shot direction. Push-ins, pull-outs, pans, tracking shots, and orbit shots are more natural and stable」「Kling 4.0 supports single-generation videos ranging from 3 to 30 seconds. Multi-shot is enabled by default, allowing the model to automatically split shots」。解像度は 720p / 1080p / 4K。参照素材は画像最大10、動画最大5（合計30秒まで）、element 最大7。— [Kling 4.0 User Guide](https://kling.ai/quickstart/kling-4-model-user-guide)
  - **「truck」（横移動）は 4.0 の公式の列挙に含まれていない**（列挙は push-in / pull-out / pan / tracking / orbit）。この点は CORRECTED。
- マルチショットの書き方（公式の作例）：「FORMAT MODE: Six shots with hard cuts: SHOT 1 — 0.0–4.0s: roar and launch. SHOT 2 — 4.0–9.0s…」のように、ショットごとにレンズ（「24mm, 74° horizontal FOV」）、CAMERA、ACTION TIMING、AUDIO、STYLE、QUALITY、POSITIVE CONSTRAINTS などの番号付き15項目で書く。ほかにストーリーボード画像を参照する書き方（「Strictly follow the attached storyboard (Image 1)…」、0–2秒、2–4.5秒…の時間区切り）や、「Shot 1 (5s): … The camera slowly pans to the right」の形もある。— [Kling 4.0 User Guide](https://kling.ai/quickstart/kling-4-model-user-guide)
- リリースノートのデータは `"path":"Kling_4","date":"2026-10-15","title":"Meet All-New Kling 4.0!"`。一覧の表示時刻は 2026-11-19 になっている。— [Kling Release History](https://kling.ai/release-note/release-history)

### Inferences
- Kling 4.5 でプロンプト上限が 8,000 から 16,000 トークンに倍増し、尺も 30秒から45秒に延びた。4.0 の「15項目の構造化プロンプト」の型は 4.5 でもそのまま使えそう。ただし 4.5 で検証した公式資料はない。

### Gaps
- 4.0 の正式な一般公開日（10月の何日か）は、リリースノートの 10-15 以外に裏付けがない。

## 主張7：Kling 3.0 のマルチショットは1回の生成で何ショットまでか

### Takeaway
**CONFIRMED：最大6ショット**（自動モード・カスタムモードとも）。尺は3〜15秒。

### Cited Findings
- 比較表の「Shot Limit: Up to 6 shots | Up to 6 shots」（Automatic Mode / Custom Mode）と「With up to 15 seconds of video and flexible duration from 3 to 15 seconds」。書き方の例は `[Shot 1: Wide shot] … [Shot 2: Medium shot] … [Shot 3: Close-up shot]`。— [Kling blog: VIDEO 3.0 Multi-Shot Guide](https://kling.ai/blog/kling-video-3-multi-shot-guide)
- Custom Multi-Shot ではショットごとに Duration、Framing and Perspective、Narrative Content、camera movement を指定できる。— [同上](https://kling.ai/blog/kling-video-3-multi-shot-guide)
- Kling 3.0 の全面公開は 2026-01-31（リリースノート）。— [Kling Release History](https://kling.ai/release-note/release-history)

### Inferences
- 「5ショット」という説は誤り。6ショットが正しい。

### Gaps
- なし。

## 主張8：Kling 公式のプロンプトガイド（推奨構造とカメラ語彙）

### Takeaway
**CONFIRMED**。公式ブログには複数のガイドがあり、推奨構造は「被写体・動作・場所・カメラ言語・ライティング・ムード」。アニメ向けは「画風 → キャラクター → 動作 → 場所 → カメラ → ライティング → 音声 → ショット計画」。カメラは平易な英語で書き、1ショットにつき主な動きは1つにする。

### Cited Findings
- 「A useful prompt usually defines the subject, action, setting, camera language, lighting, and atmosphere in plain, readable language.」— [Kling AI Prompt Guide](https://kling.ai/blog/kling-ai-prompt-guide)
- カメラ語彙の一覧：「Push in / Pull back / Pan left / Pan right / Tilt up / Tilt down / Track forward / Orbit slowly / Static camera」。「Good prompts describe five things: subject, environment, action, camera movement, and visual styles」「Keep One Main Camera Move Per Shot … 'Push in, pan left, tilt up, rotate, zoom, and follow the subject' can create unstable results」。— [Kling AI Camera Control Guide](https://kling.ai/blog/kling-ai-camera-control-video-guide)
  - 失敗しやすい例として挙げられているもの：push-in と大きな被写体変化を同時に指示する、被写体がカメラと逆方向へ速く動いている時に pan する、縦の構造がない場面で tilt する。— [同上](https://kling.ai/blog/kling-ai-camera-control-video-guide)
- アニメ向けの記述：「A practical structure includes the style direction, character description, action, setting, camera language, lighting, and any audio or dialogue」。作例は「clean 2D anime-inspired linework, a narrow rainy alley, … low tracking camera, dramatic rim light」。— [Kling blog: AI Anime Video Prompts](https://kling.ai/blog/kling-ai-anime-video-prompts)

### Inferences
- 4.5 専用の公式プロンプトガイドはまだない。3.0/4.0 のガイドと、4.5 のブログにある説明（ショットの順番・視覚的な細部・キャラクターの動作・物語の運びを1つのプロンプトに書ける）を組み合わせて使うのが現実的。

### Gaps
- 4.5 専用のプロンプトガイドは見つからなかった（サイトマップに 4.5 の項目はブログ1件のみ）。

## 主張9：MiniMax H3 のオープンウェイト・規模・ライセンス・地域制限

### Takeaway
**CONFIRMED（一部 CORRECTED）**。リポジトリは `MiniMaxAI/MiniMax-H3`（ゲートなし）。本体は33Bの Transformer で、ライセンスは「MiniMax H3 Community License Agreement」（リリース日・ライセンス日は 2026-08-02）。除外地域は EU・英国・韓国・米国。日本は除外地域に入っていないので、ライセンス上は利用できる。除外地域では、モデルだけでなく **Output（生成物）の使用・複製・配布・表示** も認められていない。

### Cited Findings
- HF の公開APIの値：`createdAt 2026-07-28`、`lastModified 2026-11-24`、`gated false`、`license_name: minimax-h3-community-license-agreement`、safetensors の合計は約331億パラメータ（BF16 33,105,770,752）。— [HF API](https://huggingface.co/api/models/MiniMaxAI/MiniMax-H3)
- README の記述：「H3-Omni-Transformer is a 33B-parameter dense, single-stream Transformer, with approximately 13B parameters residing in AdaLN-related branches」。エンコーダーは Qwen3-VL-32B（Apache 2.0）。公開されているのは H3-Base の2つのチェックポイント（FL2VA / Ref2VA）だけで、**H3-Context-IR と H3-Regenerate-2K は未公開**（API で提供）。— [README](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/README.md)
- LICENSE の記述：「MiniMax H3 release date/License date: August 2, 2026.」「'Excluded Territories' means the European Union, the United Kingdom, the Republic of Korea and the United States of America.」「You may not use, reproduce, modify, distribute, or display the MiniMax H3 Works or any of their Outputs or results outside the Applicable Territory.」— [LICENSE](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE)
  - そのほかの条件：年間売上2,000万ドル超の事業は事前の書面承認が必要。商用UIには「MiniMax H3」の表示が必要。Output を他のAIモデルの改善に使うことは禁止。AUP（利用規約の付属文書）12号は、機械生成であることを明示せずに公開環境へ投稿することを禁止。準拠法は香港。— [LICENSE](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE)
- ライセンスQ&Aの記述：「API: Globally available with built-in safeguards」「Open weights: Temporarily limited in certain regions」。除外地域の組織は正式ライセンスを申請できる。— [QA-about-License](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/QA-about-License.md)

### Inferences
- 日本の個人や企業がオープンウェイトを使うことはライセンス上認められている。ただし、生成した動画を米国・EU向けに配信・表示する場合は、「Applicable Territory の外での display」に当たらないかを検討する必要がある（法的な判断はしない）。
- 「33B」は Transformer 本体の大きさで、エンコーダー（32B）は別に数える。

### Gaps
- 「日本は可」と明記した文はない。除外地域の定義から推論した結果。

## 主張10：MiniMax H3 の仕様と、[Pan left] のような括弧付きカメラコマンド

### Takeaway
仕様は次のとおり：尺4〜15秒、24fps、短辺768pxが標準（2Kは未公開の Regenerate-2K / API）、32kHz ステレオ音声、11言語を安定サポート（日本語を含む）、参照素材は画像9・動画3・音声3（合計12ファイル）。**括弧付きのカメラコマンドは CORRECTED**。H3 の公式ガイドで括弧を使うのはショット区切りの `[Shot N]` だけ。カメラの動きは「動きの種類＋振れ幅＋速さ」を自然な英文で書くよう指示しており、ラベルを並べる書き方ははっきり避けるよう求めている。

### Cited Findings
- README の仕様表：「Output duration 4–15 seconds」「The shorter side is set to 768 pixels by default. 2K generation can be achieved with H3-Regenerate-2K」「24 FPS」「32 kHz stereo」「Stable support for 11 languages: Arabic, Chinese, English, French, German, Italian, Japanese, Korean, Portuguese, Russian, and Spanish」。Ref2VA の入力上限は「Images: ≤ 9 images」「Videos: ≤ 3 clips… total duration ≤ 15 seconds」「Audio: ≤ 3 clips」「Maximum number of files across all input types is 12」。FL2VA は画像0〜2枚に対応（T2V / 先頭 / 末尾 / 先頭＋末尾）。— [README](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/README.md)
- プロンプトガイドの記述：「Camera Motion: Motion Type + Amplitude + Speed」。語彙は Zoom In/Out、Push In/Pull Out、Pan Left/Right、Truck Left/Right、Tilt Up/Down、Pedestal Up/Down、Arc Shot、Tracking Shot、Static Shot、Shake Slightly/Strongly、POV、Roll Clockwise/Counterclockwise、「with small/large amplitude」「at slow/fast speed」。「Camera motion should be written as a natural English action within the shot, rather than stacked as separate labels at the end of a sentence」。例文は「The camera pushes in with small amplitude at slow speed toward the folded letter in her hands.」。カットは「[Shot 2] At 00:03.500, the camera cuts to…」と書く（最初のショットにはタイムスタンプを付けない）。— [VIDEO_PROMPT_WRITING_GUIDE_base_en](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md)
  - セリフの書き方：話者ID `(S1)` を付け、`<d>[言語タグ]原文` の形で原文をそのまま書く。— [同上](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md)

### Inferences
- `[Pan left]` のような括弧コマンドは旧 Hailuo 系の書き方と混同されたものとみられる。H3 では自然文で書くほうが公式の推奨に合う。

### Gaps
- H3 で括弧コマンドを使ったときに無視されるのか、効くのかは検証していない。

## note.com：Kling 4.5 × アニメの実践記事（2026年12月）と RKJ VIDEO

### Takeaway
note のハッシュタグAPIから 12/11〜12/19 の Kling 4.5 関連記事が多数見つかった（検索APIは403）。多くの作り手に共通する手順は次のとおり。(1) 設定シート・絵コンテ・4分割画像を「最初のフレーム」1枚にまとめて渡す（参照画像の入力がないため）。(2) 秒数またはシーンで区切り、カメラの動きと出来事を起きる順に書く。(3) 480p の下書きで確かめてから 1080p で仕上げる。(4) 冒頭約1〜1.5秒に映り込む設定シートは編集で切る。RKJ VIDEO については、note アカウント `rkjvideo`（表示名 RKJ）があるが記事は0本で、問題の動画の作り方を説明した note 記事は見つからなかった。

### Cited Findings
- **okihiro_ai_lab「45秒の神作画風アニメを1回で作った記録」**：開始画像は設定シート1枚だけで、指示文は約4,700字、1回の生成で45.04秒。効いた書き方は、場面ごとに1段落、出だしを「画面がハードカットで切り替わり、」にする、1場面の中にカメラの動き（回り込み・螺旋・急降下・半周）と出来事を起きる順に書く、距離が変わる語（アップ・引き・足元・頭上）を1場面に複数入れる、技法（白黒反転の1コマ、止め絵、スミア、超スロー）は名前を並べず動きの中に書き込む、爆発は手描きの形で書く。逆効果だったこと：「ダイナミックなカメラワーク、緩急」のような演出語を並べるだけでは効かなかった。「手前を大きな瓦礫が横切る」と書くと画面を覆う黒い壁になった。地面すれすれから見上げる角度では足が3本になった。セリフは日本語より英語のほうが崩れにくかった（11本中9本が正確）。仕上げは 480p から Higgsfield のアップグレードで 1080p（1888×1072）にした。— [note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n1301d19694ff)
- **modern_macaw478「絵コンテ1枚から45秒の動画を生成してみた」**（Kling MCP で検証）。①正面・横・顔の三面図を並べた設定資料を最初のフレームにすると、途中で登場するキャラも保たれた。②変身前と変身後を4分割で入れ、プロンプトに「transform from panel 1 to panel 2」「never show the panels… after the first second」と書いた。③4×4の16コマの絵コンテを入れ、「push into panel 1 and play the whole story as ONE continuous full-screen anime film, panels strictly in numerical order, about 2.8 seconds per panel」と書くと、コマの順番どおりに進んだ。さらに「Every scene change is a smooth, motivated transition」を足すと場面転換が自然になった。プロンプトは「0-2s: … 2-7s: … 7-12s: … the camera spins 360 degrees around them … 38-45s: … camera chasing them at full speed」の形式。生成時間は 480p 45秒で3分29秒〜約55分、1080p 直接生成で14分50秒。オリジナルキャラでも「著作権の制限」で生成されないことがあった（クレジットは返還）。— [note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)
- **renoiseai「日本語セリフ入りの短いアニメを作る」**（第三者の提供サービス）。プロンプトは「ルール（誰が話すか、言語、音楽の有無）→ 見た目（画風は最初に1回だけ）→ 秒数つきの段取り（1区切りにカメラの動きは1つ）＋セリフは『』で原文のまま」の順で書く。音声をオフにするスイッチはないので「音楽なし、環境音のみ」と文章で指示する。— [note/renoiseai](https://note.com/renoiseai/n/nc0572da2bffc)
- **ai_freak「使い方とプロンプト例」**。短い指示（例「太った猫が魚屋から魚を一つ奪って、追ってくる店主から逃げている様子」）だけでもカット割りまで自動で組まれる。セリフは「」で囲む。バトルは、画像生成AIで作った3コマの絵コンテを1枚添付して「バトルシーンを作って」と指示すると11秒の動画になった。絵コンテ用の画像生成プロンプト例は「斜めに区切った3コマで、横長の1枚に… キャラクターの見た目は添付画像のまま。文字やセリフは入れない」。— [note/ai_freak](https://note.com/ai_freak/n/n625ff477e954)
- **domoai（第三者の提供サービス）**。プロンプト例は「2Dアニメ、セル塗り。アップロードした画像の少女の顔、髪型、衣装を保つ。[0-3s] … 正面のミディアムショット。[3-6s] … ローアングルのカメラが追う。斬撃の瞬間にインパクトフレーム。[6-8s] … 引きのショット。効果音は…」。演出はスミア、インパクトフレーム、集中線などの名前で書く。Higgsfield Arena のアニメ部門では 12/14 時点で1位（スコア1,174、勝率72.7%）だが、運営元の Higgsfield は利害関係者である点に注意。— [note/domoai](https://note.com/domoai/n/nf10ae660bfb8)
- **temae「The Perfect Goal」**（Higgsfield の Runtime Sakuga ハッカソン作品）。1回目のT2V（テキスト→動画）で当たりが出た。プロンプトは日本語でも問題なかった。12/17のメモ：45秒をドラフトから正規の1080pで仕上げると157.5Cr、ドラフト＋安価なアップスケールなら54Cr。— [note/temae](https://note.com/temae/n/nb5d52c8416c8); [note/temae](https://note.com/temae/n/nbec5340d4712)
- 話題になった作例：JIN（@akuai33）の「Kling 4.5 × Astra 6.3」卓球バトルアニメ（45.04秒、12/14時点で2,827,428表示）。魚眼・俯瞰・アップを切り替えてもキャラと線のタッチが崩れない。本人によれば元ネタは Tapnow の KF 氏のスタイル。— [note/fuukanoo](https://note.com/fuukanoo/n/na7473936dfdd)
- RKJ VIDEO：note のクリエイターAPIに `rkjvideo`（表示名「RKJ」、記事0本、プロフィール空欄、連携Xは `RyoThiisryo`）がある。動画「えぐい...kling4.5はアニメ業界を変えた」を解説した note 記事は、ハッシュタグ RKJVIDEO / RKJ / りょう でも見つからなかった。— [note API: creators/rkjvideo](https://note.com/api/v2/creators/rkjvideo)

### Inferences
- 4.5 Preview には参照画像の入力がないので、「1枚目のフレームに情報を詰め込む」のが今のアニメ制作の主流のやり方になっている。
- 作り手の多くは Kling 本体ではなく、Higgsfield、DomoAI、Renoise などの第三者プラットフォーム経由で 4.5 を使っている。記事に出てくる料金やUIの説明はプラットフォームごとに違う。

### Gaps
- note アカウント `rkjvideo` が YouTube の RKJ VIDEO（ホスト：りょう）と同じ人物かは確認できない（YouTube はボット確認ページで見られない）。
- note の検索API（/api/v3/searches）は403のため、取りこぼしがありうる。
