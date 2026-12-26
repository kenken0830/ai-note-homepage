# 秒刻みの台本で撮る：Kling 4.5時代のAIアニメ演出術

*調査日：2026-12-19。法的助言ではありません。料金・仕様・規約は週単位で変わるため、使う前に各公式ページで確認してください。*

**ラベルの意味**：【公式】＝ベンダー公式ページやモデルカードを直接読んで確認／【公式・要約】＝公式ページだが検索要約でしか確認できていない／【作者検証】＝note等で作者が自分で生成して結果を書いたもの／【第三者】＝販売プラットフォーム・メディア・ガイドの情報（多くは検索要約）／【意見】＝生成記録のない考え方／【推定】＝本レポートの推論。

2026年12月に X や note で「すごい」と話題になっているAIアニメの多くは、**Kling 4.5 Preview（2026-12-14公開、1回の生成で最長45秒）に、設定シートや絵コンテを詰め込んだ「最初のフレーム」1枚と、秒数ごとに「カメラの動き＋起きる出来事」を書いた数千字の台本型プロンプトを渡し、まず480pの下書きで確かめてから1080pで仕上げる**、という作り方です。Kling 4.5 Preview には参照画像の入力がありません。そのため、キャラの一貫性は最初と最後のフレームに情報を詰めることで保ち、カメラワークは専用UIではなく文章で指定します。カメラ指定の核心は「ダイナミックなカメラワーク」のような演出語を並べることではありません。**「何秒から何秒に、どこから、どう動いて、何が起き、どこで止まるか」を起きる順に書く**ことで、45秒・15カットがほぼ秒数どおりに出たという実測報告が複数あります。MiniMax H3（Hailuo 3.0、Hugging Face でオープンウェイト公開）は書き方が違います。公式ガイドは `[Pan left]` のような括弧ラベルを使わず、**`[Shot N]` 区切りと「動きの種類＋振れ幅＋速さ」の自然文**で書くよう求めています。また、ライセンスは EU・英国・韓国・米国を除外し、除外地域での**生成物の使用・表示**も認めていません。Seedance 2.5／2.6 は参照素材とプリビズ（簡易3Dの下書き）への追従、HappyWan は秒指定カットの精度（±0.5秒の実測）、Vidu は固定カメラでの崩れにくさ、と得意分野が分かれます。一方、Gemini Omni 1.2 はプリビズのカメラにほとんど従わなかったという報告が2件あります。ユーザーが挙げた RKJ VIDEO の動画「えぐい...kling4.5はアニメ業界を変えた」は、YouTube のボット確認で本体を見られず（回避していません）、説明文やプロンプトも見つかりませんでした。本レポートでは、確認できた事実と、同時期に手順が公開された Kling 4.5 作例から推定した制作手順を分けて示します。

## 45秒一発生成で、勝負どころは「台本と1枚目のフレーム」に移った

2026年前半までのAIアニメは「キー画像を作り、5〜10秒のカットを大量に生成してつなぐ」型が主流でした。12月に Kling 4.5 Preview と HappyWan が1回で45秒を出せるようになり、作り手の工夫は**長い1本をどう演出するか**に移っています。Kling 公式は 4.5 Preview について、最長45秒、1プロンプト最大16,000トークン、480p の Draft Mode で試してから1080pで本番、tracking・orbit・fly-through のような複雑なカメラワークが安定、と説明しています【公式】([Kling blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access))。ITmedia も日本風アニメの作例について「カメラワークやばい」という反応と、キャラ崩れの少なさを伝えています【第三者】([ITmedia AI＋](https://www.itmedia.co.jp/aiplus/article/2612/15/2000004038/))。

note で手順まで公開した作り手を比べると、やり方はほぼ同じ形に収束しています。1つ目は、**設定シート・三面図・4分割や16分割の絵コンテを「最初のフレーム」1枚にまとめる**ことです。Kling 4.5 Preview には参照画像の入力がないためです。2つ目は、**秒数か場面で区切り、各区切りにカメラの動きと出来事を起きる順に書く**ことです。3つ目は、**480p で下書きし、良ければ1080pに上げる**ことです。4つ目は、**冒頭約1〜1.5秒に映り込む設定シートを編集で切る**ことです【作者検証】([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488); [note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n1301d19694ff); [note/hylabsaki](https://note.com/hylabsaki/n/ncf7401547510))。話題になった JIN 氏の卓球バトルアニメ（45.04秒、12/14時点で約283万表示）も、魚眼・俯瞰・アップを切り替えながらキャラと線のタッチを保った作例として紹介されています【第三者】([note/fuukanoo](https://note.com/fuukanoo/n/na7473936dfdd))。

ただし、絶賛ばかりではありません。「Kling 4.5 はアニメを解決したのではなく、45秒の“溶けた線のスープ”を生成できるようになっただけ。素材が少ないほど学習データをそのまま吐き出す」という批判があります【意見】([X @yohirakun](https://x.com/yohirakun/status/2132287550131748884))。戦闘シーンではマスクのキャラのデザインがカット間で変わったという実地テストもあります【第三者】([VidGuy](https://www.vidguy.ai/blog/how-to-make-ai-anime-with-kling-4-5))。「素人でも1週間でプロの構図が手に入る。差別化するのはストーリー性とディレクション」という作り手の見立て【意見】([X @MiraMusic_AI](https://x.com/MiraMusic_AI/status/2133750006373064907))が、このレポートの前提になります。構図とカメラはモデルが底上げしてくれるので、**作り手の仕事は「何を、どの順で、どこから見せるか」の設計**に寄っていきます。

## Kling 4.5 Previewは45秒・480p下書き・参照なし：公式で確かめた仕様と訂正

### 公式で確認できたことと、第三者情報でしか裏付けがないこと

Kling 公式ブログとリリースノートを直接読んで確認した仕様と、第三者情報だけの項目を分けると次のとおりです。

| 項目 | 内容 | 確度 |
|---|---|---|
| 公開日 | 2026-12-14（リリースノートのデータも 12-14。日本の報道は時差で12/15）。正式版の日付は未発表 | 【公式】([Kling blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access); [Release History](https://kling.ai/release-note/release-history)) |
| 対象 | 有料会員に先行公開。API は一部の企業・開発者向け。MCP と CLI に対応 | 【公式】(同上) |
| 尺 | 1回の生成で**最長45秒** | 【公式】(同上) |
| 最短3秒・1秒刻み | 公式には記載なし。Renoise・DomoAI（第三者の提供サービス）が「3〜45秒」と書いている | 【第三者】([note/renoiseai](https://note.com/renoiseai/n/nc0572da2bffc); [note/domoai](https://note.com/domoai/n/nf10ae660bfb8)) |
| プロンプト上限 | **16,000トークン** | 【公式】。Renoise は「22,000文字」と書いている【第三者】 |
| Draft Mode | 「480pで物語・キャラの動き・カメラ設定を試し、1080pで最終生成」 | 【公式】。実測は 480p＝848×480、1080p＝1888×1072、24fps、音声付き【作者検証】([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)) |
| Precision Mode | Enterprise 向け API で、詳細なプロンプトによりカメラワークを詰められる | 【公式】 |
| 言語 | 18言語を追加。既存の中国語・英語・**日本語**・韓国語など8言語に加わる。「計26言語」は足し算による推定で、公式の明記ではない | 【公式】＋【推定】 |
| カメラ | 「tracking shots, orbits, and fly-throughs—remain steady and controlled」「The camera moves in to catch a character's reaction or pulls back to reveal the wider scene」 | 【公式】 |
| 入力の種類 | 公式ブログに一覧はない。第三者によると、テキスト、最初のフレーム、最初＋最後のフレーム（最後だけの指定は不可）。参照画像・参照動画、4K、音声オフは非対応 | 【第三者】([note/renoiseai](https://note.com/renoiseai/n/nc0572da2bffc); [note/domoai](https://note.com/domoai/n/nf10ae660bfb8))。「参照画像を何枚も入れる機能はPreview版に見当たらない（12/16時点）」【作者検証】([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)) |
| カメラ操作パネル | 「パネルがない」とする公式記述は見つからない。公式が示すカメラ指定の手段はプロンプトと Precision Mode だけ | 【公式】で「記載なし」 |
| 参照機能（Higgsfield 独自） | Higgsfield が「Kling 4.5 Reference-to-Video」をキャラ・小物・場所の最大6参照で提供していると主張（12/17〜18） | 【第三者・利害関係者】([X @higgsfield](https://x.com/higgsfield/status/2133676631747359210)) |

**訂正**：以前の調査メモには「480p 約$0.014/秒・1080p 約$0.072/秒（Kling 公式の単価）」という記述がありましたが、Kling 公式ページにこの数字はありません。kling.ai の API 料金ページの動画APIに載っているのは Kling 3.0 Turbo／3.0／3.0 Omni だけで、4.0 と 4.5 の行はありません【公式】([Kling Dev Pricing](https://kling.ai/dev/pricing))。1秒あたりのドル価格は、第三者API業者の価格表から来たものとみられます【推定】。

### 料金は「クレジット×プラットフォーム」で比べる

Kling 4.5 の料金は、使う窓口と割引期間でまったく違います。比較に使える数字は、作者の実測と、プランごとのクレジット配布量です。

| 窓口・条件 | 45秒あたりの消費 | 出典 |
|---|---|---|
| Kling 本体（MCP）、12/16、最大50%オフの期間中 | 480p＝90cr、480p下書きを1080pに上げる＝450cr、1080pで直接生成＝450cr | 【作者検証】([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)) |
| Kling Web 版 1080p | 675cr | 【作者検証】([note/akiyoshisanbass](https://note.com/akiyoshisanbass/n/n57d775732db4)) |
| Higgsfield、12/17、割引中 | 480p＝1cr/秒、1080p＝2.5cr/秒。ドラフト→正規1080pで157.5Cr、ドラフト＋安いアップスケールで54Cr | 【作者検証】([note/temae](https://note.com/temae/n/nbec5340d4712)) |
| Kling のプラン | 無料の Basic は毎月のクレジット配布なし。Standard は初月$6.99、翌月から$8.8で660cr/月。Pro は初月$25.99、翌月から$32.56で3,000cr/月 | 【第三者】([note/sora_key](https://note.com/sora_key/n/n342a5bd9362f))。公式ブログ（3.0の頃）は月660／3,000／8,000／26,000cr、100crあたり$1.33〜$0.62としている【公式】([Kling credit guide](https://kling.ai/blog/kling-video-3-0-credit-cost-guide)) |
| 第三者API（再販） | PoYo：480p $0.044/秒、1080p $0.177/秒 | 【第三者】([PoYo](https://poyo.ai/hub/kling-4-5-preview-api-pricing)) |

割引期間（作者の引用では12/21まで）が終わった後のクレジット数は、公式に書かれていません【作者検証】([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488))。上の数字から計算すると、Standard（660cr/月）では、Web版の1080p・45秒（675cr）を1本も作れません。割引価格の480p下書き（90cr）なら月7本です【推定】。実用的な予算感は「480pで5〜7回試し、1〜2本を1080pに上げる」ことを前提に、Pro 以上か Higgsfield などの外部窓口を選ぶ形になります【推定】。生成時間は、480p・45秒で3分29秒〜約55分、1080p直接生成で14分50秒という実測があります【作者検証】([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488))。また、オリジナルキャラでも「著作権の制限」で生成が止められ、クレジットが返還された例があります(同上)。

### 4.0・3.0との違い：長さは倍々、カメラは文章指定へ

Kling 4.0 は公式ユーザーガイドで確認できます【公式】([Kling 4.0 User Guide](https://kling.ai/quickstart/kling-4-model-user-guide); [Kling blog: 4.0](https://kling.ai/blog/kling40-kling-visual-realism-creative-control-introducing-storytelling))。主な仕様は、1回の生成で3〜30秒、プロンプト8,000トークン、**Multi-shot がデフォルトで有効**（モデルが自動でショットを分ける）、キーフレーム画像最大10枚、参照は画像最大10・動画最大5（合計30秒）・element 最大7、解像度は720p／1080p／4K です。early access は9/30、リリースノートの日付は10-15です。公式がカメラ理解の向上として挙げているのは「push-ins, pull-outs, pans, tracking shots, and orbit shots」で、**truck（横移動）は含まれていません**。一部の報道要約にあった「trucking」は公式ガイドの列挙にないので、ここで訂正します。

Kling 3.0（全面公開2026-01-31）のマルチショットは、公式の比較表で**自動モード・カスタムモードとも最大6ショット**、尺は3〜15秒です【公式】([Kling 3.0 Multi-Shot Guide](https://kling.ai/blog/kling-video-3-multi-shot-guide))。「最大5ショット」とする第三者記事は誤りです。まとめると、最長尺は3.0の15秒、4.0の30秒、4.5の45秒と伸び、プロンプト上限も8,000から16,000トークンに倍増しました。一方、参照入力と4Kは 4.5 Preview では使えず、4.0 側に残っています【公式＋第三者】。**キャラ一貫性を参照画像で固めたい短いカットは 4.0、長い1本を演出したいなら 4.5** という使い分けが現実的です【推定】。

## MiniMax H3は「括弧ラベル禁止、自然文で振れ幅と速さ」

### Hugging Face で公開された33Bモデルの仕様と制約

MiniMax H3（Hailuo アプリ内では Hailuo 3.0）は、Hugging Face の `MiniMaxAI/MiniMax-H3` で**ゲートなし**のオープンウェイトとして公開されています。モデルカードと LICENSE を直接読んで確認した内容は次のとおりです【公式】([HF README](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/README.md); [HF API](https://huggingface.co/api/models/MiniMaxAI/MiniMax-H3); [LICENSE](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE))。

| 項目 | 内容 |
|---|---|
| 規模 | 33B の dense・single-stream Transformer（約13BはAdaLN関連）。エンコーダーは Qwen3-VL-32B（Apache 2.0）を別に使う |
| 公開範囲 | H3-Base の2チェックポイント（FL2VA／Ref2VA）のみ。**H3-Context-IR と H3-Regenerate-2K は未公開**（API で提供） |
| 尺・画質 | **4〜15秒**、24fps、短辺768pxが標準（2Kは未公開の Regenerate-2K で）、32kHz ステレオ音声 |
| 言語 | 11言語を安定サポート（日本語を含む） |
| 入力 | FL2VA＝画像0〜2枚（T2V／先頭／末尾／先頭＋末尾）。Ref2VA＝画像≤9、動画≤3（合計≤15秒）、音声≤3、合計≤12ファイル |
| ライセンス | MiniMax H3 Community License（2026-08-02）。除外地域は**EU・英国・韓国・米国** |

**訂正**：以前のメモには「最長30秒」「ネイティブ2K」という第三者の記述がありましたが、公式モデルカードでは4〜15秒、標準は768pで、2Kは未公開の段階を通した場合だけです。ローカル運用については、ComfyUI が v0.30.0 から標準対応し、INT8 の動画モデル約21GB＋テキストエンコーダー約16GBで、RTX 3060 でもオフロードで動くとされます【第三者】([vdf.ai](https://vdf.ai/blog/minimax-h3-local-comfyui/))。5秒の生成に約9分という報告もあります【第三者】([aibacon.net](https://aibacon.net/posts/minimax-h3-open-weights-33b-omni-video-audio-runs-on-3060.html))。実際に、ローカルGPU（VRAM 16GB）の H3 で4分20秒のMV（92カット・106本）を一晩で作った例があります【作者検証】([note/gakushiai](https://note.com/gakushiai/n/naf56cda702f6))。

### 公式ガイドが求める書き方：`[Shot N]` 以外の括弧は使わない

H3 の公式プロンプトガイドはカメラ指定を「**Camera Motion: Motion Type + Amplitude + Speed**」と定めています。使える語は Zoom In/Out、Push In/Pull Out、Pan Left/Right、Truck Left/Right、Tilt Up/Down、Pedestal Up/Down、Arc Shot、Tracking Shot、Static Shot、Shake Slightly/Strongly、POV、Roll Clockwise/Counterclockwise で、これに「with small/large amplitude」「at slow/fast speed」を付けます。そのうえで、ガイドは「**Camera motion should be written as a natural English action within the shot, rather than stacked as separate labels at the end of a sentence**」と明記しています。例文は `The camera pushes in with small amplitude at slow speed toward the folded letter in her hands.` です。カットは `[Shot 2] At 00:03.500, the camera cuts to…` と書き、最初のショットにはタイムスタンプを付けません。セリフは話者ID `(S1)` を付け、`<d>[言語タグ]原文` の形で原文のまま書きます【公式】([H3 Prompt Writing Guide](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md))。

**訂正**：「H3 でも `[Pan left]` のような括弧コマンドが使える」という説は、旧 Hailuo の書き方との混同です。H3 で括弧を使うのは `[Shot N]` のショット区切りだけで、カメラは文中に自然文で書きます。括弧コマンドを入れたときに無視されるのか効くのかは検証していません。

note の実験は、この公式ルールを数字で裏付けています【作者検証】。カフェの3ショット（目標のカット点は6.0秒と10.0秒）で、日本語の秒範囲表記では第1カットが毎回6.67秒（+16フレーム）に遅れました。ミリ秒表記 `At 00:06.000, the camera cuts to …` に変えると5.75秒（−6フレーム）になり、遅れは消えましたが、フレーム単位で当たるとまでは言えない結果です。**否定句（「切り替わらず」「付けない」）はモデルがナレーションのように読み上げました**。全体を肯定形にし、`overall_soundscape:` に環境音を並べ、`non_diegetic_music: N/A` と書くと謎の声が消えました（音量 RMS 0.115→0.016）([note/comfyui_lab_jp](https://note.com/comfyui_lab_jp/n/n12546de9da9f))。キャラ2人＋日本語セリフでは、「指示は英語、セリフだけを日本語のセリフ欄に置く」と読み上げが消えました。ターンアラウンドシートをそのまま参照にすると別人化し、「1枚に1人、大きい顔の単体画」に切り出すと保たれました([note/velvet](https://note.com/velvet/n/n1d79e015bfd1))。Blender で作ったカメラの通り道の動画を参照に渡すと「動画がカメラの経路、原画が色と描き込み」という分担になりました。ただし原画にない屋根は消えました([note/izm_mvlab](https://note.com/izm_mvlab/n/n0dd634c5bd49))。オービットは見本を4回作り直してやっと滑らかに回ったという報告もあります([note/happy_kalmia3629](https://note.com/happy_kalmia3629/n/n9616ece8be88))。

### 旧 Hailuo（02／2.3／Director）の角括弧コマンドは別物

角括弧コマンドは、**クラウド版の旧世代 Hailuo 向けの書き方**です。MiniMax の API ドキュメントの要約によると、15種類のコマンドがあります。`[Truck left]` `[Truck right]` `[Pan left]` `[Pan right]` `[Push in]` `[Pull out]` `[Pedestal up]` `[Pedestal down]` `[Tilt up]` `[Tilt down]` `[Zoom in]` `[Zoom out]` `[Shake]` `[Tracking shot]` `[Static shot]` です。1つの括弧に並べると同時に実行され（例 `[Pan left,Pedestal up]`、3つまで推奨）、別々の括弧は順番に実行されます。公式の例は `A man picks up a book [Pedestal up], then reads [Static shot].` です【公式・要約】([MiniMax API docs](https://platform.minimax.io/docs/api-reference/video-generation-t2v); [Replicate readme](https://replicate.com/minimax/video-01-director/readme))。orbit と dolly zoom は15種類に含まれません。Hailuo 2.3 は公式に「アニメ、イラスト、水墨画、ゲームCG」の表現を強化したとしており、料金は 02 と同じ、Fast 版はバッチコストを最大50%下げます【公式・要約】([MiniMax news: Hailuo 2.3](https://www.minimax.io/news/minimax-hailuo-23))。2026年の note 記事で、括弧コマンドを使ったアニメの検証例は見つかりませんでした。H3 のホスト版 API 料金は、768p で約$0.09/秒、2K で約$0.13/秒とする第三者記事があります【第三者】([reapi.ai](https://reapi.ai/blog/hailuo-h3-minimax-h3-api-guide))。Hailuo アプリのプラン料金は資料ごとに食い違います。

## Seedance・Vidu・Gemini Omni・HappyWanは得意分野がはっきり分かれる

12月の新モデルは、仕様表だけでは違いが分かりにくいです。作り手の検証結果で比べると、得意分野がはっきり分かれます。

| モデル | 公開・仕様（確度） | カメラ・演出の検証結果 | 向いている用途【推定】 |
|---|---|---|---|
| **Kling 4.5 Preview** | 2026-12-14、最長45秒、480p下書き【公式】 | 秒単位のタイムスタンプで書いた45秒・15カットが「1つも抜けず、ほぼ秒数どおり」([note/hylabsaki](https://note.com/hylabsaki/n/ncf7401547510))。16コマの絵コンテが番号順に約2.8秒ずつ進んだ([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488))【作者検証】 | 長尺の作画アニメ、バトル、変身 |
| **Seedance 2.6** | 2026-12-16、最長30秒・音声付き【第三者】([HeyGen](https://www.heygen.com/models/seedance-2-6)) | 2.5と同条件（720p・8秒）で比べると、位置や段取りの指示をよく拾った。クレジットは2.6が384、2.5が114（2.5は20%引き）([note/akiyoshisanbass](https://note.com/akiyoshisanbass/n/ne431e5f94d1c))【作者検証】。別の作者の検証では、Seedance（記事中の版は要確認）で「時計回りに65度カメラを傾ける」が効き、水平線ごと回った([note/satoc_stailor](https://note.com/satoc_stailor/n/n27d166b497e5)) | 細かい段取り指定、回転などのカメラ |
| **Seedance 2.5** | 最長30秒マルチショット、参照は画像30・動画10・音声10とされる【第三者】([Gate.AI](https://gate.ai/blog/seedance-2-5-bytedance-specs-pricing-api-use-cases)) | Blender のプリビズ（@Video1）＋キャラシート（@Image1）に沿った。プリビズの上下の跳ねも「謎のジャンプ」としてなぞった([note/ciika_0505](https://note.com/ciika_0505/n/n3126dec7b29f))【作者検証】 | 3Dプリビズでカメラを決めたい作品 |
| **Vidu Q3／Q4 Preview** | Q3は2026-01、最長16秒。Q3 Reference-to-Video は 2026-04-13、参照最大7、用途に「Anime」を明記【第三者】([PR Newswire](https://www.prnewswire.com/news-releases/shengshu-launches-vidu-q3-reference-to-video-with-expanded-visual-and-audio-capabilities-302740489.html))。1080pで約15cr/秒（約$0.08/秒、第三者の推計） | Q4 Preview で300本を検証。冒頭でカメラ位置と画角を固定すると崩れにくく、30〜50字の短文だと中盤で別カットへ飛んだ([note/pooqtv](https://note.com/pooqtv/n/n4a099eff3dec))【作者検証・アニメ以外】 | 固定カメラの芝居、シリーズのキャラ統一 |
| **Gemini Omni 1.2 Flash** | 2026-11-05、Flow で Veo 3.1 の後継に（尺は資料で食い違う）【第三者】([rangy.ai](https://rangy.ai/blog/gemini-omni-video-model/)) | プリビズのカメラやカット構成に「ほとんど沿わない別物」になり、顔も変わった([note/ciika_0505](https://note.com/ciika_0505/n/n3126dec7b29f))。水平線が「ほとんど動きません」([note/satoc_stailor](https://note.com/satoc_stailor/n/n27d166b497e5))【作者検証】 | 現時点ではカメラ精度が要るアニメには不向き |
| **HappyWan**（Alibaba） | 2026-12-08ごろ、最長45秒、参照70件とされる【第三者】([Arcads](https://www.arcads.ai/blog/new-ai-video-models-this-month)) | 8カット・45秒の秒単位カット表で、7か所の切り替えが3回とも「書いた秒から0.5秒以内」（ffmpegで実測）([note/bokuwalily](https://note.com/bokuwalily/n/n726066eb7694))。同じプロンプトでの1回比較では「Kling 4.5 の方が映像が良かった」「動きが少ない区間が何か所か」([note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n7d2d19e9ad30))【作者検証】 | カット点を正確に合わせたいMV |
| **MiniMax H3** | 上記。ローカルで無料運用可 | カット点は−6〜+16フレーム。否定句が読み上げられる([note/comfyui_lab_jp](https://note.com/comfyui_lab_jp/n/n12546de9da9f))【作者検証】 | ローカル量産、リップシンクMV |
| **Veo 3.1** | `[00:00-00:02]` 形式のタイムスタンプで、1回の生成に複数ショット（公式例は8秒4ショット）【公式】([Google Cloud Blog](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)) | アニメでの検証は見つからず | 写実寄りの風景・確立ショット |

この表から読み取れるのは、**秒指定への追従はモデルによって精度がまったく違う**ことです。実測値で比べると、HappyWan が±0.5秒、H3 が−6〜+16フレーム、Kling 4.5 は目視で「ほぼ秒数どおり」でした。Gemini Omni 1.2 はプリビズのカメラに従わなかったという報告が2件あります。1本で決めるなら Kling 4.5、曲に合わせてカット点を正確に置くなら HappyWan、カメラ経路を3Dで決めてから描かせるなら Seedance 2.5、と選ぶのが現時点の妥当な使い分けです【推定】。どれも1〜数回の生成での報告で、作者自身が再現性は分からないと書いています。

## カメラは「種類＋量＋速さ＋終点」で書く

### どのモデルにも通じる5つのルール

各社の公式ガイドと作者の検証を合わせると、カメラ指定の共通ルールは5つに絞れます。

1つ目は、**1つの区切りに主なカメラの動きは1つ**にすることです。Kling 公式は「Push in, pan left, tilt up, rotate, zoom, and follow the subject」のような重ね書きは不安定になると書いています。失敗しやすい組み合わせとして、push-in と大きな被写体の変化の同時指示、被写体がカメラと逆方向へ速く動いているときの pan、縦の構造がない場面での tilt を挙げています【公式】([Kling Camera Control Guide](https://kling.ai/blog/kling-ai-camera-control-video-guide))。

2つ目は、**演出語ではなく出来事で書く**ことです。「ダイナミックなカメラワーク、緩急」と並べても効かず、回り込む・斜めに下りる・アップから俯瞰へ・見上げる、を出来事の順に書くと効きました【作者検証】([note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n1301d19694ff))。

3つ目は、**終点を書く**ことです。「開いたノートが画面の中央に来たところで止まる」と足すとカメラの行き過ぎが止まりました【作者検証】([note/manabi_ai_note](https://note.com/manabi_ai_note/n/n68387652a5eb))。PixelDojo も、カメラは「動きの種類・高さ・速度・ショットの終わり方」で書く、としています【第三者】([PixelDojo](https://pixeldojo.ai/guides/kling-4-5-preview-prompting-guide))。

4つ目は、**動かさないものを書く**ことです。カメラが思いどおりに動かないときは、「どれをそのままにしておくか」（例：左下の人物の位置と大きさを変えない）が抜けていないかを確かめる、という助言があります【意見】([note/nikohulu](https://note.com/nikohulu/n/n1154fe78a3ef))。

5つ目は、**否定形の扱いをモデルで変える**ことです。Kling 4.5 では短い `no music, no dialogue.` が素直に効いたという報告があります([note/hylabsaki](https://note.com/hylabsaki/n/ncf7401547510))。ただし「No music」を無視された例もあります([note/akiyoshisanbass](https://note.com/akiyoshisanbass/n/n57d775732db4))。H3 では否定句が読み上げられるので、肯定形で書きます【作者検証】。

一見すると、「1区切り1カメラ動作」（Renoise など）と「1場面に距離が変わる語（アップ・引き・足元・頭上）を複数入れる」（OKIHIRO）は矛盾しています。前者は短いクリップで崩れを避けるための書き方で、後者は45秒の作画アニメで画面を動かし続けるための書き方です。**区切りを短く（2〜3秒）すれば両立します**【推定】。

### モデル別カメラ語彙表

表の「◎」はそのモデルの公式資料に明記されている語、「○」は作者が使って生成に反映されたと報告している語、「△」は公式語彙にないか未検証の語です。

| 動き（日本語） | 英語の書き方 | Kling 4.x／4.5 | MiniMax H3 | Hailuo 02／2.3（括弧） | Veo 3.1 | Seedance／Vidu／Wan |
|---|---|---|---|---|---|---|
| 固定（FIX） | static camera / static locked-off camera | ◎ Static camera | ◎ Static Shot | ◎ `[Static shot]` | — | ◎ Wan「fixed camera」【公式・要約】 |
| 寄り（T.U相当） | push in / dolly in / camera moves in | ◎ Push in | ◎ Push In ＋振れ幅＋速さ | ◎ `[Push in]` | ◎ dolly shot | ○ Seedance「dolly-in over two seconds」【第三者】 |
| 引き（T.B相当） | pull back / pull out | ◎ Pull back | ◎ Pull Out | ◎ `[Pull out]` | — | — |
| ズーム | zoom in / crash zoom | ○ Crash zoom（16場面中ほぼ全部出た作例の一部）([note/akiyoshisanbass](https://note.com/akiyoshisanbass/n/n57d775732db4)) | ◎ Zoom In/Out | ◎ `[Zoom in]` | — | — |
| パン | pan left / pan right | ◎ Pan left/right | ◎ Pan Left/Right | ◎ `[Pan left]` | ◎ slow pan | ◎ 各社 |
| ティルト | tilt up / tilt down | ◎ Tilt up/down。○ `camera tilts down to the key` | ◎ Tilt Up/Down | ◎ `[Tilt up]` | — | — |
| 横移動 | truck left / right | △ 4.0公式の列挙に**ない** | ◎ Truck Left/Right | ◎ `[Truck left]` | — | — |
| 上下移動 | pedestal up / crane up | ○ `Crane up out of the water` | ◎ Pedestal Up/Down | ◎ `[Pedestal up]` | ◎ crane shot | — |
| 追従（付けPAN相当） | tracking shot / low tracking / camera tracking alongside | ◎ tracking（4.0／4.5公式）。○ `Low tracking shot beside BUGGY` | ◎ Tracking Shot | ◎ `[Tracking shot]` | ◎ tracking shot | ○ Seedance「Steadicam lateral follow」【第三者】 |
| 回り込み | orbit / arc / camera spins 360 degrees around them | ◎ orbit（4.0／4.5公式）。○ `the camera spins 360 degrees around them` | ◎ Arc Shot | ✕ 15種にない | ◎ arc shot | ○ Seedance「arcing quickly to the right」（破片が主役になりすぎた） |
| 突き抜け | fly-through / fly-by | ◎ fly-through（4.5公式）。○ `Low fly-by` | — | — | ◎ aerial view | — |
| 俯瞰へ急降下 | top-down, whip down / camera plunges | ○ `Top-down, whip down.` `camera plunges into the sea with her` | — | — | — | — |
| 手持ち揺れ | shake / camera jolting sharply | ○ `camera jolting sharply` | ◎ Shake Slightly/Strongly | ◎ `[Shake]` | — | — |
| 主観 | POV | △ | ◎ POV | — | ◎ POV shot | — |
| 回転（ロール） | roll clockwise | △ | ◎ Roll Clockwise/Counterclockwise | — | — | ○ Seedance（65度の回転が効いた例） |
| 速さ・量 | slowly / at full speed / with small amplitude at slow speed | ○ `camera chasing them at full speed` | ◎ 振れ幅＋速さの書式が公式 | — | ◎ slow / smooth | Seedance は形容詞のほうが数値より効くとする説【第三者】 |

出典：Kling の◎は [Kling Camera Control Guide](https://kling.ai/blog/kling-ai-camera-control-video-guide)・[Kling 4.0 User Guide](https://kling.ai/quickstart/kling-4-model-user-guide)・[Kling 4.5 blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access)。Kling の○は [note/akiyoshisanbass](https://note.com/akiyoshisanbass/n/n57d775732db4)・[note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)・[note/hylabsaki](https://note.com/hylabsaki/n/ncf7401547510)。H3 は [公式ガイド](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md)。Hailuo は [MiniMax API docs](https://platform.minimax.io/docs/api-reference/video-generation-t2v)（要約）。Veo は [Google Cloud Blog](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)。

ショットサイズと角度は、Veo 3.1 公式の wide shot／medium shot／close-up／extreme close-up／two-shot、low angle／high-angle／POV／reverse shot が最も安全な語です【公式】([Google Cloud Blog](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1))。Vidu 公式ブログは、よくある失敗として「Zoom in on the character」のように**動きの語で角度を代用すること**を挙げ、角度と動きは両方書くよう勧めています【公式・要約】([Vidu blog](https://www.vidu.com/blog/camera-angles-ai-video))。レンズの焦点距離は、Kling 4.0 公式の作例に「24mm, 74° horizontal FOV」があります【公式】が、ほかのモデルで効くかは未検証です。

### 秒指定マルチショットの書式はモデルごとに違う

| モデル | ショット区切りの書式 | 上限・注意 |
|---|---|---|
| Kling 4.5 Preview | `0.0-2.5s ...` / `2.5-4.5s Hard cut to ...`、または日本語の `【0～5秒】` | 公式の書式指定はない。秒単位の表記で15カットが通った【作者検証】 |
| Kling 4.0 | `FORMAT MODE: Six shots with hard cuts: SHOT 1 — 0.0–4.0s: ...`、`Shot 1 (5s): ... The camera slowly pans to the right`、`Strictly follow the attached storyboard (Image 1)` | Multi-shot がデフォルトで有効。ワンテイクにしたいなら明示する【公式】 |
| Kling 3.0 | `[Shot 1: Wide shot] ... [Shot 2: Medium shot] ...`、またはカスタム欄 | **最大6ショット**、3〜15秒【公式】 |
| MiniMax H3 | `[Shot 1] ...`（タイムスタンプなし）→ `[Shot 2] At 00:06.000, the camera cuts to ...` | 4〜15秒。ミリ秒表記のほうが遅れにくい【公式＋作者検証】 |
| Veo 3.1 | `[00:00-00:02] Medium shot ... [00:02-00:04] Reverse shot ...` | 公式例は8秒4ショット。音は `SFX:`、感情は `Emotion:`【公式】 |
| Seedance 2.x | `Shot 1 - [shot type], [lens], [camera move] ...`、`cut to`、`@Video1: Reference strictly for camera movement ...` | 2.0 で秒指定が効くかは情報が食い違う【第三者】 |
| HappyWan | `0–6 秒｜……` の秒ごとの行（約4,000字・英語） | ±0.5秒の実測。直すときは失敗した秒の行だけ書き足す【作者検証】 |

### アニメ演出用語はそのまま書かず、画面で起きることに置き換える

日本のアニメ撮影用語（付けPAN、T.U／T.B、密着マルチ、背景動画）をそのままプロンプトに書いて検証した2026年の無料note記事は、取得した約35本の中に**1本もありませんでした**。効いたと報告されているのは、英語の作画用語と、技法を「場面の中で起きる出来事」として書く方法です。

| アニメ用語 | 意味 | プロンプトでの書き方 | 根拠 |
|---|---|---|---|
| 2コマ打ち・3コマ打ち | 1枚の絵を2〜3フレーム見せるリミテッドアニメの動き | `Animated on twos and threes, bursts on ones.` | Kling 4.5 のスタイル行で使用。全体の画風は「ある程度維持」されたが、この語単独の効果は未評価【作者検証】([note/hylabsaki](https://note.com/hylabsaki/n/ncf7401547510))。`12fps on-twos Japanese cel animation` という例もある【第三者】([Qiita](https://qiita.com/wqtfdmscd/items/6a979f6cbd28ce13b881)) |
| インパクトフレーム | 白黒反転などの一瞬の強調コマ | 「踏み出した足が地面に着いた瞬間、白黒が反転した1コマ」 | 映像に出た【作者検証】([note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n1301d19694ff))。「全編で最後の一撃にだけ、4フレームだけ」という演出ルールもある【又聞き】([note/claudecode_dev](https://note.com/claudecode_dev/n/nc19a6c497361)) |
| スミア | 高速の動きを引き伸ばした絵で表すコマ | 「体が白い光の帯に引き伸ばされるスミア」 | 映像に出た【作者検証】(同上) |
| 止め絵 | 動かない決め絵 | 「背景ごと描いた絵に、線画だけが乗る止め絵」 | 映像に出た【作者検証】(同上) |
| 作画風の爆発 | 手描きの形の爆発 | 「画面全体が白と黄色に飛ぶ、細長い黒い破片が同じ向きに何本も飛ぶ、輪郭のはっきりした丸い煙」 | 映像に出た【作者検証】(同上) |
| 付けPAN | 動くキャラを画面に収めたまま追うパン | `tracking shot following the character from the side, camera pans with her` | 未検証【推定】。用語の定義は([M.S.C 用語集](https://msc-jp.biz/material/glossary/words_PAN)) |
| T.U／T.B | 撮影台での拡大・縮小（実写の台車移動とは別物） | `slow zoom in` / `zoom out`（視差を出したくないとき）、`slow push in`（立体感を出したいとき） | 未検証【推定】。定義は([CGWORLD](https://cgworld.jp/terms/%E3%83%88%E3%83%A9%E3%83%83%E3%82%AF%E3%83%90%E3%83%83%E3%82%AF.html)) |
| 密着マルチ | 多層の背景を視差つきで流す | `lateral truck with layered parallax background, foreground/midground/background scroll at different speeds, flat 2D layers` | 未検証【推定】。モデルが自発的に「手前の馬は一瞬で通り過ぎ、奥はゆっくり流れ、女性はほぼ同じ位置」という多層の流れを出した観察例はある([note/nikohulu](https://note.com/nikohulu/n/n1154fe78a3ef)) |
| 背景動画 | 背景そのものを作画で動かす | `hand-drawn animated background` | 未検証【推定】 |
| 透過光 | 光のグロー表現 | `glowing light effect, light rays, soft bloom` | 未検証【推定】 |
| 空間へのPAN | 誰もいない空間へ振って間を作る日本的レイアウト | `camera panning left across an empty space` | 生成結果は未報告。「AIアニメには絵コンテのスキルがない」という仮説がある【意見】([note/artemitan](https://note.com/artemitan/n/n973e682dfc44)) |

髪や服の動きも、場面ごとに「大きく揺れる」「爆風で前へ大きくたなびく」「体より遅れて長くたなびく」と書き分けた例があります。ただし、どの場面の記述が効いたかは切り分けられていません【作者検証】([note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n1301d19694ff))。中国語圏の作り手の手法として紹介された「カメラの嘘」も演出の参考になります【又聞き】([note/claudecode_dev](https://note.com/claudecode_dev/n/nc19a6c497361))。具体的には「拳に沿ってカメラが高速で引き、画面外から敵が飛び込んでくる」「カメラがキャラより先に落下して下から見上げ、追い越された瞬間に俯瞰へ切り替わる」といった書き方です。打撃は「接触、変形、力の伝わり、環境の反応」に分けて書き、ターン制のような殴り合いを避けるため「同じ瞬間にもう一人が何をしているか」を必ず書く、というルールです。

### 3D化とキャラ崩れには「最初の1枚」と「数と比」で手当てする

| 症状 | 対策 | 根拠 |
|---|---|---|
| CG調（3D化）に寄る | スタイル行に `hand-drawn 2D Japanese TV anime, thin crisp ink outlines, flat muted colors, simple two-tone cel shading, no gradients, no 3D CGI look` を入れる。最初のフレームを2Dの絵にする | Kling 4.5 で画風を「ある程度維持」【作者検証】([note/hylabsaki](https://note.com/hylabsaki/n/ncf7401547510))。`cinematic / realistic` を外し、`photorealistic` `3d render` を避けるという助言もある【第三者】([promptmake](https://promptmake.net/blog/anime-video-prompt-generator-guide)) |
| 画風が途中でぶれる | 画風は冒頭で**1回だけ**書き、段取りの中で書き換えない | 【第三者・提供サービス】([note/renoiseai](https://note.com/renoiseai/n/nc0572da2bffc)) |
| 途中で出てくるキャラが別物になる | 正面・横・顔の三面図を並べた設定資料を最初のフレームにする | 途中で入ってくるキャラも保たれた【作者検証】([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)) |
| 最初のフレームにないものが想像で描かれる | 腰から上の画像だと裸足で走った。`black platform boots` `They are never barefoot` を足すとブーツになった | 【作者検証】(同上) |
| シートの顔同士が少し違う | キャラシートは「2面図＋顔のアップ1つ」にする。全身図の顔にぼかしを入れ、`Ignore the intentional blur over the far-left full-body face and always render her face sharp and natural matching the right-side portrait.` と書く | 【作者検証】([note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n7d2d19e9ad30); [note/ciika_0505](https://note.com/ciika_0505/n/n3126dec7b29f)) |
| カットをまたぐと人間が縮む | colossal／small のような形容詞でなく、サイズ比を書く | 【作者検証】([note/hylabsaki](https://note.com/hylabsaki/n/ncf7401547510)) |
| 左右が入れ替わる（イマジナリーライン越え） | `GEOGRAPHY LOCK: Allies ... always screen-left, facing and firing left to right; KAIJU always screen-right. Exterior camera stays strictly on the east side — never cross the axis.` | 15カットで使用。単独の効果は未検証【作者検証】(同上)。`The camera stays on the same side of the two fencers.` という例もある【第三者】([Higgsfield](https://higgsfield.ai/@dyyhoangaiker/blogs/is-kling-4-5-the-best-model-for-anime-8-text-to-video-tests-with-every-prompt)) |
| 極端なあおりで足が3本に | 地面すれすれから見上げる角度をやめ、斜め上や横からの角度に変える | 【作者検証】([note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n1301d19694ff)) |
| 手前を横切る物が画面を覆う | 「手前を大きな瓦礫が横切る」は黒い壁になった。手前の物は小さく短く書く | 【作者検証】(同上)。小さく書く対策は【推定】 |
| 小物のデザインがカットごとに変わる | 先に作った動画から6コマを切り出して「小物のキャラシート」にし、参照にする | H3 でタクシーのマークが戻った【作者検証】([note/nagarekawa_](https://note.com/nagarekawa_/n/n17a06be4c63c)) |
| メカの形が崩れる | 全ショットの頭に共通の設定文を置き、形は数と位置（`three triple-barrel gun turrets (two forward, one aft)`）、色は部位ごとに書く | 【作者検証】([note/idatsuka](https://note.com/idatsuka/n/n95f57004e725)) |

orbit（回り込み）の扱いには注意が要ります。短尺の旧世代モデルでは「orbit が最もリスクが高く、速い orbit は slow push-in に置き換える」という実践者の報告が多くあります【第三者】([promptmake](https://promptmake.net/blog/anime-video-prompt-generator-guide))。一方、Kling 4.5 では公式が orbit の安定性を強調しており、`the camera spins 360 degrees around them` がタイムラインどおりに出た作例もあります【公式＋作者検証】。**orbit を使うなら Kling 4.5 で、2Dの最初のフレームと組み合わせる**。それ以外のモデルでは push-in や pan に置き換える。これが安全側の判断です【推定】。

## コピペで使えるプロンプトテンプレート集

以下のテンプレートの英文のうち、出典を書いた部分は作り手が実際に使った文をそのまま引用しています。組み合わせ方と `[ ]` の部分は本レポートによる合成です【推定】。使う前に480pなどの安い設定で試してください。

### テンプレートA：Kling 4.5 で45秒のバトル（最初のフレームに設定シート、ハードカット）

最初のフレームには、キャラごとに「2面図＋顔アップ1つ」を並べた横長の設定シートを使います。

```text
The first frame is a character reference sheet. Use it only as a reference: never show the panels, gray background or any text after the first second. Follow the timeline strictly.
AUDIO: all characters are native Japanese speakers. Only these two lines are spoken, same voice per person throughout. No music; only wind, impacts and footsteps.
STYLE: hand-drawn 2D Japanese TV anime, thin crisp ink outlines, flat muted colors, simple two-tone cel shading, no gradients, no 3D CGI look. Animated on twos and threes, bursts on ones. 16:9. No text, no subtitles, no logos.
CHARACTERS: KAI = [left panel: silver short hair, black coat, red scarf]. RIN = [right panel: long black hair, white armor]. RIN is about 1.1 times KAI's height. Same faces as the first frame.
GEOGRAPHY LOCK: KAI always screen-left, facing right; RIN always screen-right, facing left. Camera stays strictly on the south side — never cross the axis.

0.0-1.5s Continuing seamlessly from the opening frame, push into the left panel and dissolve into a rooftop at dusk. Wide shot, static camera, both stand still.
1.5-5.0s Hard cut to a low-angle medium shot of KAI. The camera slowly pushes in to his eyes and stops on an extreme close-up.
5.0-9.0s Hard cut to a wide shot. RIN dashes left; the camera tracks alongside her at full speed, keeping her on screen-right.
9.0-12.0s Hard cut to a side close-up of the blades meeting. Camera jolting sharply. One black-and-white inverted frame at the moment of impact.
12.0-17.0s Hard cut. The camera spins 360 degrees around them as sparks fall in slow motion, then stops behind KAI's shoulder.
[... 17.0-45.0s：同じ形で、1行に「カメラ1つ＋出来事＋終わり方」...]
42.0-45.0s Hard cut to a high-angle wide shot. The camera cranes up slowly and holds on the two silhouettes against the sunset.
```

引用元は次のとおりです。冒頭の設定シートの指示文は [note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488)、STYLE と GEOGRAPHY LOCK と `Continuing seamlessly from the opening frame` と `Hard cut to` と `camera jolting sharply` は [note/hylabsaki](https://note.com/hylabsaki/n/ncf7401547510)、AUDIO と `Same faces as the first ... frame` は [note/akiyoshisanbass](https://note.com/akiyoshisanbass/n/n57d775732db4)、`the camera spins 360 degrees around them` と `camera chasing them at full speed` は [note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488) です。日本語セリフは崩れやすく、英語にすると11本中9本が台本どおりだったという報告があるので、崩れたらセリフを英語にするか、音声を後から付けます【作者検証】([note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n1301d19694ff))。

### テンプレートB：Kling 4.5 で16コマ絵コンテを順番どおりに再生

最初のフレームに4×4の16コマ絵コンテ（画像生成AIで作ったもの）を入れます。

```text
This image is a 4x4 storyboard. Do NOT show the grid after the first second: push into panel 1 and play the whole story as ONE continuous full-screen anime film, panels strictly in numerical order, about 2.8 seconds per panel.
Every scene change is a smooth, motivated transition, never a hard cut: the camera keeps moving and each scene flows out of the previous one.
Panel 1: [出来事], camera tilts down to the key.
Panel 7: [出来事], camera tracking alongside.
[... Panel 16 ...]
```

最初の2文はそのままの引用です。2文目を足すと、雲に飛び込むと砂漠へ、水に飛び込むと遺跡へ、と場面がつながりました。ただし、猫を追うはずが途中で猫が2人を追う、という段取りのずれは起きています【作者検証】([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488))。

### テンプレートC：Kling 4.5 で45秒ノーカットの長回し

```text
One continuous 45s shot, no cuts. Camera always moving, something happens every second. Every change of place passes through [水／光／煙].
0-2s [出来事]. Low fly-by. 2-5s [出来事]. Dolly from his hands to the gate. 5-8s [出来事]. Orbit. 8-10s [出来事]. Low angle up. 10-13s [出来事]. Top-down, whip down. 13-15s camera plunges into the sea with her. 15-22s [出来事]. Circling alongside. 24-26s [出来事]. Crane up out of the water. 26-31s [出来事]. Low tracking. 31-33s [出来事]. Crash zoom. 42-45s [出来事]; the camera swings in front of [物] onto the last frame.
```

最初と最後のフレームを指定し、**改行を入れず1行のまま貼る**のがコツだそうです。16場面は「ほぼ全部」出ました。一方で、「No music」と書いても途中にオーケストラが入り、42.5秒で終了フレームへ急にカメラが寄りました【作者検証】([note/akiyoshisanbass](https://note.com/akiyoshisanbass/n/n57d775732db4))。

### テンプレートD：Kling 4.5 を日本語で書く（場面段落型）

```text
（全体）2Dの手描きTVアニメ。細い線、セル塗り2段階。最初のフレームの設定シートは最初の1秒だけ使い、以後は映さない。
画面がハードカットで切り替わり、[場所]。カメラは[キャラ]の足元から回り込み、斜め上へ螺旋を描いて上がりながら、頭上からの俯瞰で止まる。その間に[出来事1]、続いて[出来事2]。
画面がハードカットで切り替わり、[場所]。アップから急降下で引きになり、[出来事]。踏み出した足が地面に着いた瞬間、白黒が反転した1コマ。
……（場面ごとに1段落）
（最後の段落）カメラは場面ごとに距離と向きを変え続ける。動きは溜めてから一気に放つ。効果音と静寂の対比。顔と手足は最後まで崩れない。
```

型の出典は [note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n1301d19694ff)（開始画像1枚、約4,700字、11場面、45.04秒を1回で生成）です。もっと短い秒区切りの日本語形式（`【0～5秒】…カメラは女の子を優しく追いかける。` … `【40～45秒】…カメラがゆっくり引いて、温かな余韻を残しながらフェードアウトする。`）でも、9コマの絵コンテが「ほぼ順番どおり」に進みました【作者検証】([note/holy_crane814](https://note.com/holy_crane814/n/n6f0aca423a1d))。日本語プロンプトで問題なく当たりが出たというハッカソン作品の報告もあります([note/temae](https://note.com/temae/n/nb5d52c8416c8))。

### テンプレートE：MiniMax H3（ComfyUI／API）の3ショット

```text
[Shot 1] Medium shot of a girl with a silver bob and a red scarf sitting by a rainy café window, holding a folded letter. The camera pushes in with small amplitude at slow speed toward the folded letter in her hands. The background and the other customers stay where they are.
[Shot 2] At 00:06.000, the camera cuts to a close-up of her face. She looks up and smiles slightly. The camera stays static.
[Shot 3] At 00:10.000, the camera cuts to a side wide shot of the café. The camera trucks right with small amplitude at slow speed and stops when the door is centered.
overall_soundscape: soft rain on the glass, cups clinking, quiet café murmur
non_diegetic_music: N/A
(S1) <d>[言語タグ]「来てくれたんだ。」
```

`The camera pushes in with small amplitude at slow speed toward the folded letter in her hands.`、`[Shot N]` と `At 00:0x.xxx, the camera cuts to` の形、`(S1)` と `<d>[言語タグ]原文` のセリフ書式は公式ガイドに基づきます([H3 Prompt Writing Guide](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md))。言語タグの正確な綴りとセクションの並べ方は、ガイド原文で確認してください。`overall_soundscape:` と `non_diegetic_music: N/A`、全文を肯定形にすることは作者の実験に基づきます([note/comfyui_lab_jp](https://note.com/comfyui_lab_jp/n/n12546de9da9f))。参照画像は「1枚に1人、大きい顔の単体画」に切り出して渡します([note/velvet](https://note.com/velvet/n/n1d79e015bfd1))。

### テンプレートF：旧 Hailuo（02／2.3／Director）の括弧コマンド

```text
A girl in a red scarf walks through a snowy shrine gate [Truck left], then stops and looks up at the falling snow [Tilt up,Pedestal up], and finally closes her eyes [Static shot].
```

公式例 `A man picks up a book [Pedestal up], then reads [Static shot].` の形を応用したものです([MiniMax API docs](https://platform.minimax.io/docs/api-reference/video-generation-t2v)、要約)。**H3 では使わないでください。**

### テンプレートG：Seedance 2.5 で3Dプリビズのカメラをなぞらせる

```text
@Video1: Reference strictly for camera movement, shot framing, hard cut points (0–5s, 5–10s, 10–15s), spatial layout, vehicle passing timing. Fully replace all simplified 3D proxy shapes with [キャラ／背景].
@Image1: character sheet. Ignore the intentional blur over the far-left full-body face and always render her face sharp and natural matching the right-side portrait.
PRIORITY: in Shot 2, do NOT imitate the flat gliding posture of the 3D proxy—prioritize completely natural, organic human skipping movement.
```

出典は [note/ciika_0505](https://note.com/ciika_0505/n/n3126dec7b29f) です。プリビズは「カメラワーク・空間配置・カット点・動線」に徹し、人物の細かい動きはプロンプト側に余白を残すと自然になります。静止画と動画を分ける場合は、「静止画には『どこから見て、何が画面のどこにあるか』、動画には『何が動くか』だけを書く」（例 `Very slow push in toward the mothership's bow hangar. ... No other movement.`）という分担で、9本すべてが1回目の生成で使えたという報告があります【作者検証】([note/idatsuka](https://note.com/idatsuka/n/n95f57004e725))。

### テンプレートH：Veo 3.1／Gemini 系の4ショット

```text
[00:00-00:02] Wide establishing shot, static camera. Hand-drawn 2D anime, clean line art, flat cel shading. A small mountain station at dawn.
[00:02-00:04] Medium shot, slow push in. The girl with a red scarf steps off the train and turns toward screen-right. SFX: train doors hiss.
[00:04-00:06] Reverse shot, close-up of the boy waiting on the platform, facing screen-left. Emotion: relief.
[00:06-00:08] Wide, high-angle crane shot, revealing the two of them alone on the platform.
```

書式は Google 公式の例をそのまま使っています([Google Cloud Blog](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1))。Veo の公式ガイドは、ネガティブを「no〜」ではなく、あってほしい状態で書くよう勧めています。アニメでの精度は未検証です。

### テンプレートI：Vidu（崩れにくい固定カメラの1カット、日本語）

```text
固定カメラの斜め前ミディアムクローズアップ。パンやズームはしない。[主役1人]が[場所]で、最初に[動作1]、次に[動作2]、最後に[動作3]。[素材の質感]と[照明条件]。途中で別カットへ切り替えず、背景の[物]と照明を完全に固定する。
```

300本の検証から導かれた5要素の順番（①カメラ位置と画角を冒頭で固定、②主役を1つに絞る、③動作を時系列で、④質感と照明、⑤形と背景を維持する制約）に沿っています。192〜254字が目安です【作者検証・アニメ以外】([note/pooqtv](https://note.com/pooqtv/n/n4a099eff3dec))。

### テンプレートJ：HappyWan／Renoise の5段構成

```text
1. 素材の役割分担：Image 1 = [主人公の設定画]、Image 2 = [部屋を反対側から見た画] ...
2. ストーリー（1〜2文）：[...]
3. 秒ごとの画面：0–5 秒｜[動き・カメラ・セリフ] / 5–9 秒｜[...] / ... / 38–45 秒｜[...]
4. セリフ（原文のまま）：「...」
5. 全体ルール：[画風・音楽の有無・維持するもの]
```

出典は [note/bokuwalily](https://note.com/bokuwalily/n/n726066eb7694) です。参考画像は「アングルごとに1枚。モデルにはカメラの後ろに何があるか分からないので、映るアングルはすべて画像で渡す」とされています。崩れた区間を直すときは、その秒の行だけを書き足し、全体は書き直しません。

### テンプレートK：絵コンテ画像を画像生成AIに作らせる依頼文

```text
添付した2人のキャラクターが、[場所]で戦うバトルシーンの絵コンテを作って。斜めに区切った3コマで、横長の1枚に。1コマ目：[...] 2コマ目：[...] 3コマ目：[...] キャラクターの見た目は添付画像のまま。文字やセリフは入れない。
```

この3コマ画像を Kling 4.5 に入れて「バトルシーンを作って」とだけ指示すると、11秒のバトルができました【作者検証】([note/ai_freak](https://note.com/ai_freak/n/n625ff477e954))。

### テンプレートL：全カット共通のスタイルロック文

```text
Consistent [世界観] aesthetic, [カラートーン] color grading throughout, [天候・環境] atmosphere maintained, [質感] texture, cinematic letterbox format. NO [NGリスト]. Maintain identical lighting mood across all shots.
```

カットを分けて生成するときに、全プロンプトの末尾に付ける文です。付けないと「カットをまたぐたびに世界観がズレていく」とされています([note/kling_ai_sensei](https://note.com/kling_ai_sensei/n/nda0f328b2af4))。

## 企画から公開まで10工程の制作マニュアル

### 手順表

note の実例（ひこ、雪と蒼士、お寿司職人、ガクシ）と Kling 4.5 の作例を統合すると、次の10工程になります。工程の分け方は本レポートの合成で【推定】、各工程の中身はそれぞれの出典に基づきます。

| 工程 | やること | 成果物 | 根拠・コツ |
|---|---|---|---|
| 1. 企画 | 1〜2文のストーリー、尺、縦横比、公開先を決める | 企画メモ | 30秒の短編なら「ストーリービートは6つまで、各ビートに主要アクション1つ」【第三者】([Elser.ai](https://www.elser.ai/blog/how-to-make-a-30-second-anime-short-with-ai-a-practical-beginner-workflow)) |
| 2. 見せ場の予約 | 見せ場3〜5個と、最後まで取っておく象徴動作を決める | 見せ場リスト | 象徴動作を途中で使いすぎると終盤が弱まる【作者検証】([note/soshi_sub](https://note.com/soshi_sub/n/n6d936c8d1f20)) |
| 3. 秒数化 | 脚本、または曲のセクションを秒に落とす | タイムレコード | 曲を Google AI Studio に入れて「00:00 - 00:13（13秒）：前奏」の形式で出させ、文字起こしで補正する([note/kling_ai_sensei](https://note.com/kling_ai_sensei/n/nda0f328b2af4)) |
| 4. カット割り表 | 下のテンプレートで1行1カットに書く | カット割り表 | 45秒なら8〜18カット（1カット平均2.5〜5.6秒）が実例【作者検証】。MVは平均2〜3秒/カット([note/osushi_san](https://note.com/osushi_san/n/nc4bfe3d1518e)) |
| 5. スタイルとキャラ | スタイルロック文、キャラシート（2面図＋顔1つ）、小物・メカの数と位置の設定文 | 設定シート画像 | テンプレートL、および上の崩れ対策表 |
| 6. 絵コンテ・キー画像 | 3コマ／9コマ／16コマの絵コンテ、または開始・終了フレームを作る。カメラを厳密に決めたいなら Blender や three.js のプリビズを作る | 最初のフレーム、最後のフレーム、プリビズ | プリビズで決めるのは「見た目ではなく、どこから撮るか、何が画面のどこにあるか、どれくらいの時間か」([note/idatsuka](https://note.com/idatsuka/n/n95f57004e725)) |
| 7. モデル選び | 長尺なら Kling 4.5、カット点の精度なら HappyWan、プリビズ追従なら Seedance 2.5、ローカルなら H3 | 割り当て表 | 上のモデル比較表 |
| 8. 下書き生成 | 480p（または5秒の短縮版）で流れとカメラを確かめる | 下書き | 「まず480pの5秒版で試し、納得してから45秒に広げる」【又聞き】([note/claudecode_dev](https://note.com/claudecode_dev/n/nc19a6c497361)) |
| 9. 部分修正→本番 | 失敗した秒の行だけ書き足して再生成し、良いものを1080pに上げる | 本番素材 | 全体は書き直さない【作者検証】([note/bokuwalily](https://note.com/bokuwalily/n/n726066eb7694)) |
| 10. 編集・検品・公開 | 冒頭の設定シート部分（約1〜1.5秒）を切る。前後のコマを落とす。拍にカットを合わせ、音・字幕を入れる。検品し、AI使用を開示して公開する | 完成動画 | ひこは「AIが生成するのは素材の70%」と書いている([note/kling_ai_sensei](https://note.com/kling_ai_sensei/n/nda0f328b2af4))。拍への同期は編集ソフトで人が合わせるのが確実【推定】 |

カット数の設計で見落とされやすいのは、**「編集上のカット」と「生成する本数」は別物**だという点です。約3分53秒のMVは100カット・38本の生成で設計されましたが、見た目の切り替えは約60回にしか見えませんでした。1本に複数の動きを詰めると、切り替えに見えなくなるためです【作者検証】([note/soshi_sub](https://note.com/soshi_sub/n/n6d936c8d1f20))。予算は「1カットあたり3本」を下限に組むのが安全です【推定】。個人MVの実績は約1.1本/カット（106本/92カット）でした([note/gakushiai](https://note.com/gakushiai/n/naf56cda702f6))。一方、カンヌ上映作品では約63倍だったという報告もあります【第三者】([CinePrompt](https://cineprompt.io/field-notes/sixty-three-to-one))。

### カット割り表テンプレート

列は、ひこのカット割り表（| カット番号 | 時間 | 歌詞 | シーン概要 | カメラワーク | 感情 |）、FujiKo の1行形式、Lily の秒区切りに、画面の左右と生成管理の列を足して作りました【推定】。

| No. | 秒（開始–終了） | 尺 | 役割 | サイズ | アングル | カメラ（種類＋量＋速さ＋終点） | 画面左右・視線 | アクション（1つ） | セリフ／SE | つなぎ | 生成単位 | モデル | 入力 | 採用テイク | 状態 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | 0.0–1.5 | 1.5 | 設定シート→導入 | WS | 目線 | push into panel、static | — | 2人が立つ | 風の音 | dissolve | Clip A | Kling 4.5 | 最初のフレーム＝設定シート | — | 編集でシート部分を切る |
| 02 | 1.5–5.0 | 3.5 | 確立 | MS→ECU | あおり | slow push in → 目で止まる | KAI 左・右向き | 目を開く | — | hard cut | Clip A | 〃 | 〃 | | |
| 03 | 5.0–9.0 | 4.0 | 動き出し | WS | 水平 | tracking alongside, full speed | RIN 右・左へ走る | 走り出す | 足音 | hard cut | Clip A | 〃 | 〃 | | |
| 04 | 9.0–12.0 | 3.0 | 衝突 | CU | 横 | camera jolting | 左右を固定 | 刃が交わる＋白黒反転1コマ | 衝撃音 | hard cut | Clip A | 〃 | 〃 | | |
| 05 | 12.0–17.0 | 5.0 | 山場 | MS | 水平 | spins 360° → KAI の肩越しで止まる | 回り込み中も南側 | 火花がスローで落ちる | 無音 | hard cut | Clip A | 〃 | 〃 | | |
| … | … | … | … | … | … | … | … | … | … | … | … | … | … | … | … |
| 10 | 42.0–45.0 | 3.0 | 余韻 | WS | 俯瞰 | crane up slowly → hold | 2人のシルエット | 夕日に立つ | 風 | — | Clip A | 〃 | 〃＋最後のフレーム | | |

この表をそのまま秒区切りのプロンプト（テンプレートA）に変換します。曲に合わせるMVの場合は、ひこのルールが目安になります。サビ・大サビは3〜4秒の短いカットを多めに、前奏・間奏・アウトロは6〜7秒、Aメロ・Bメロは4〜5秒です。歌詞の意味をそのまま映像にする「意味ハメ」は全体の30%以下にし、サビに向けて構図を左下→中央→右上へ動かします([note/kling_ai_sensei](https://note.com/kling_ai_sensei/n/nda0f328b2af4))。カットの使い分けは「顔アップ＝感情、全身＝世界観、背景＝余韻」と覚えます([note/osushi_san](https://note.com/osushi_san/n/nc4bfe3d1518e))。

### LLMに助監督をさせる依頼文

ChatGPT・Claude・Gemini に、工程3〜6を段階ごとに出させ、人が各段階で承認する方式が日本の実例で定着しています([note/kling_ai_sensei](https://note.com/kling_ai_sensei/n/nda0f328b2af4))。一度に全部を作らせず、次のように分けて依頼します【推定】。

```text
あなたはアニメの演出助手です。次の順で1段階ずつ出力し、各段階で私の承認を待ってください。
(1) 企画「[1〜2文]」を45秒に秒数化し、見せ場3つと最後の象徴動作を提案。
(2) 下の列のカット割り表を8〜12カットで作成：No.｜秒｜役割｜サイズ｜アングル｜カメラ（種類・量・速さ・終点を1つ）｜画面左右・視線｜アクション1つ｜セリフ/SE｜つなぎ。キャラの左右は全カットで固定し、ラインを越えない。
(3) スタイルロック文（英語、1回だけ書く）とキャラの固定記述（毎カット同じ語）を作成。
(4) Kling 4.5 用に、各行を「0.0-2.5s Hard cut to ...」形式の英文1行へ変換。演出語（dynamic, epic）は使わず、カメラの動きと出来事を起きる順に書く。否定形は最小限にする。
(5) 生成後の検品チェックリストを作成。
```

人物カットと無人の情景カットでは、テンプレートを分けます。無人カットに人物カット用の定型句（「動くのは演技と髪と布だけ」「ほかの人はいない」「歓声」）を使い回すと、固定カメラの9本に知らない少女が出現しました。「動くのは光と煙と空気だけ、場所は空のまま」「人物・キャラ・顔・人影は無し」と言い換えると8本が直りました【作者検証】([note/gakushiai](https://note.com/gakushiai/n/naf56cda702f6))。

### 検品チェックリスト

| 観点 | 確かめること | 出典 |
|---|---|---|
| 切り替え | 設計したカット点で画面が変わって見えるか | [note/soshi_sub](https://note.com/soshi_sub/n/n6d936c8d1f20) |
| 反復動作 | 同じ動きのループや、象徴動作の使いすぎがないか | 同上 |
| 長尺区間 | 後半で線が溶ける、デザインが変わる箇所がないか | [VidGuy](https://www.vidguy.ai/blog/how-to-make-ai-anime-with-kling-4-5) |
| リップシンク・音 | セリフの遅れ（約3秒遅れた例あり）、指示していない音楽や声が入っていないか | [note/akiyoshisanbass](https://note.com/akiyoshisanbass/n/n57d775732db4) |
| 空間 | 左右の入れ替わり、サイズ比の崩れ、足や手の本数 | [note/hylabsaki](https://note.com/hylabsaki/n/ncf7401547510); [note/okihiro_ai_lab](https://note.com/okihiro_ai_lab/n/n1301d19694ff) |
| 混入 | 無人カットに人物、設定シートや文字の映り込み | [note/gakushiai](https://note.com/gakushiai/n/naf56cda702f6); [note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488) |
| 目線 | 全員がカメラ目線の「記念写真」になっていないか（性格を指示に入れ、仲間のほうを見るよう直して7本目で決まった例） | [note/happy_kalmia3629](https://note.com/happy_kalmia3629/n/nf1b75bddbfbc) |

## RKJ VIDEO「えぐい...kling4.5はアニメ業界を変えた」は何で作られたか

### 確認できた事実と、確認できなかったこと

正直に書くと、**この動画の中身は確認できていません**。YouTube の本体ページはボット確認ページになり、調査ではこれを回避していません。動画ID（oa0sgHMUJGo）とタイトル文字列での検索結果もゼロでした。説明文、使用ツール、プロンプト、公開日、動画が自作の制作解説なのか他人の作例の紹介なのか、のいずれも分かっていません。

確認できたのはチャンネルについての事実です。RKJ VIDEO（@RKJVideoforyou）は、AI・SNSマーケティング・動画編集を扱う日本の YouTube チャンネルです([YouTube](https://www.youtube.com/@RKJVideoforyou))。登録者は約8.08万人（Social Blade、2026年3月時点のデータ）とも9.52万人（ユーチュラ、日付不明）ともされます([Social Blade](https://socialblade.com/youtube/handle/rkjvideoforyou); [ユーチュラ](https://en.yutura.net/channel/98593/chart/))。運営者の「RKJ VIDEO りょう」氏は Filmora の AI スクールで講師として登壇しています([YouTube: Filmora](https://www.youtube.com/watch?v=mWkgDJVw7Tc))。最近の動画には Higgsfield のアフィリエイトリンクが載っているとされ([YouTube](https://www.youtube.com/watch?v=Lp_wK4bWguE)、検索要約)、同じ時期に「Black Falcon (HappyWan)」で45秒生成を扱う動画も出しています([YouTube](https://www.youtube.com/watch?v=4sfeJ23qNhI))。note には `rkjvideo`（表示名「RKJ」、記事0本、連携Xは `RyoThiisryo`）というアカウントがありますが、YouTube チャンネルと同じ人物かは確認できていません([note API](https://note.com/api/v2/creators/rkjvideo))。

### 同時期の作例から推定した制作手順

以下はすべて【推定】です。根拠は、同じ週に手順を公開した Kling 4.5 アニメ作例と、チャンネルの傾向です。

チャンネルが Higgsfield のアフィリエイトを常用していることから、使った窓口は Higgsfield 経由の Kling 4.5 である可能性が高いと考えられます。12/17ごろからの Reference-to-Video（最大6参照）を使ったか、Kling 公式 Web を使ったかは分かりません。タイトルの「アニメ業界を変えた」は、JIN 氏の卓球アニメや ITmedia の「カメラワークやばい」報道と同じ時期・同じ論調なので、**他人の話題作を紹介しながら自分でも試す構成**の可能性もあります。

自作した場合の手順は、ほぼ次のように再構成できます。まず、画像生成AIで強い視覚特徴を持つオリジナルキャラの設定シート（2面図＋顔アップ）か、3〜16コマの絵コンテを作り、最初のフレームにします。ITOKIRI という制作者は、2520×1080のリファレンスシートを開始フレームにして「シートを6フレーム見せてからハードカットで本編へ」入り、リズムを「stillness, charge, release, stillness」で組んでいます【第三者・要約】([Higgsfield ITOKIRI](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime))。次に、テンプレートAやDのような秒区切りのショットリストを書きます。画風を1行、各区切りにカメラ1つと出来事、最後に音と禁止事項を置く形です。それから480pで数回試し、良い方向性を1080pに上げます。最後に、冒頭のシート部分を切り、BGMや字幕を編集で足します（同氏は Filmora 講師なので、Filmora の可能性があります）。

**確実な答えを得るいちばんの近道は、ユーザー自身がブラウザでその動画の説明欄、固定コメント、概要欄のリンク先（Higgsfield などのツール、プロンプト配布の有無）を確認することです。** 説明欄にプロンプトやツール名があれば、本レポートのテンプレートと照らし合わせて再現できます。

## 権利とライセンス：H3の地域条項と「AI生成の明示」が新しい論点

ここは法的助言ではなく、公開前に原文を確かめるべき点の整理です。

**MiniMax H3 のオープンウェイト**は、LICENSE で EU・英国・韓国・米国を「Excluded Territories」とし、「You may not use, reproduce, modify, distribute, or display the MiniMax H3 Works or any of their Outputs or results outside the Applicable Territory.」と定めています【公式】([LICENSE](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE))。ほかにも条件があります。年間売上2,000万ドル超の事業は事前の書面承認が必要です。商用UIには「MiniMax H3」の表示が要ります。生成物を他のAIモデルの改善に使うことは禁止です。利用規約の付属文書（AUP）12号は、機械生成であることを明示せずに公開環境へ投稿することを禁じています。準拠法は香港です(同上)。日本は除外地域に入っていないので、日本でローカル運用すること自体はライセンスの地域範囲内と読めます。ただし「日本は可」と明記した文はありません【推定】。注意が要るのは公開のほうです。**米国・EUからも見られる YouTube や X に生成動画を載せることが「除外地域での display」に当たらないか**は、検討が必要な論点です。MiniMax のQ&Aは、ホスト版の API は全世界で使え、除外地域の組織は正式ライセンスを申請できるとしています【公式】([QA-about-License](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/QA-about-License.md))。公開・収益化を前提にするなら、ローカルの H3 より、ホスト版や他社サービスのほうが論点が少なくなります【推定】。

**Kling** は、オリジナルキャラでも「著作権の制限」で生成を止めることがあり([note/modern_macaw478](https://note.com/modern_macaw478/n/nb3c1a8e1e488))、既存作品に似せる方向はフィルタで狭まっています。前回の調査で確認したとおり、2026年2月には Seedance 2.0 での有名キャラ動画の拡散を受けて、日本政府が利用者も責任を負いうると注意喚起しました([animenew](https://animenew.com.br/en/bytedance-blocks-plagiarism-of-anime-seedance/))。2026年10月には日俳連が声の生成AIガイドラインを公表し、本人の書面同意を求めています([ben54](https://www.ben54.jp/news/4020))。YouTube は、同じテンプレートでの量産を収益化対象外とする「inauthentic content」の基準を2026年7月に明確化しました([Tubefilter](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/))。ブログで作り方を発信するなら、運用上の目安は次の4点です。作例はオリジナルキャラで示す。「〇〇風」と既存作品名を打ち出さない。使ったモデル・窓口・プランを書く。AI生成であることを明示する。

## まだ分からないこと

| 項目 | 現状 | 確認方法 |
|---|---|---|
| RKJ VIDEO の動画の中身 | 本体を見られず、説明文やプロンプトも見つからない | ユーザーがブラウザで説明欄・固定コメントを確認する |
| Kling 4.5 の入力の種類 | 公式ブログに一覧がない（第三者情報では、テキスト／最初／最初＋最後） | Kling アプリの画面か、公式の quickstart が出たら確認 |
| Kling 4.5 の割引終了後のクレジット | 公式の記載なし。1秒あたりのドル価格は非公式 | 12/22以降にアプリ内表示を記録する |
| Kling 4.5 の最短尺・中間キーフレーム・4K・Omni Reference | 公式文書で未確認 | 正式版の発表を待つ |
| Kling 4.5 正式版 | 日付未発表 | Kling Release History |
| H3 で括弧コマンドを使ったときの挙動 | 未検証（公式は使わないよう求めている） | 同じシードで比べる |
| H3 生成物の米国・EU 向け公開 | LICENSE の display 条項の適用範囲が不明 | LICENSE 原文と専門家への相談 |
| Seedance 2.6・HappyWan・Muse Video 2 の公式仕様と料金 | 第三者ページのみ | 各公式ページ |
| Gemini Omni 1.2 の尺 | 15秒・40秒など資料で食い違う | Google 公式 |
| Vidu Q4 の公式仕様 | note の検証記事に Q4 Preview の名前があるだけ | Vidu 公式 |
| 付けPAN・T.U・密着マルチなどの日本語用語の効果 | 検証記事0件 | 同じ条件で日本語用語と英語の言い換えを比べる |
| 180度ルール・目線をプロンプトで守らせる効果 | `never cross the axis` の1例のみで、単独の検証はない | 左右を固定する一文の有無で比べる |
| 有料note記事のテンプレート | ak__oo「カメラワーク指示テンプレート集」、DAINA「12分アニメ全プロンプト」などは未読 | 必要なら購入して確認 |
| 再現性 | ほとんどの報告が1〜3回の生成による | 自分で5回以上試して記録する |

## 結論

この調査で分かったのは、2026年12月のAIアニメの質を決めているのが「どのモデルか」より**「プロンプトを撮影台本として書けるか」**だということです。Kling 4.5 で45秒・15カットが秒数どおりに出たのも、HappyWan で±0.5秒の精度が出たのも、H3 でミリ秒表記の遅れが消えたのも、作り手が「何秒に、どこから、どう動き、何が起き、どこで止まるか」を言葉で書いたからです。反対に「ダイナミック」「エピック」のような形容詞は、どのモデルでも効かないか、画一的な絵を呼び込むだけでした。カメラの語彙そのものは各社でほぼ共通です。違うのは**書式**（Kling は秒区切りの英文、H3 は `[Shot N]` と振れ幅・速さの自然文、旧 Hailuo は括弧コマンド、Veo はタイムスタンプ）と、**否定形や日本語セリフへの耐性**です。モデル別の早見表を手元に置き、書式だけ差し替えるのがいちばん効率的です。

もう1つは、**長尺化で「最初の1枚」と「設計図」の価値が跳ね上がった**ことです。参照入力のない Kling 4.5 Preview で、作り手は設定シートや16コマの絵コンテを最初のフレームに詰め込むことで、参照機能の不足を補っています。これは、アニメ制作の絵コンテ・レイアウト・カット表という伝統的なプリプロダクションが、AI時代にむしろ中心に戻ってきたことを意味します。モデルの更新で使い方の細部は数週間で古くなります。一方、カット割り表、画面の左右の固定、サイズ比、見せ場の予約、検品の観点は世代をまたいで通用します。ブログで発信するなら、そうした「演出の型」とモデル別の差分を分けて書くことが、最も長持ちする価値になります。
