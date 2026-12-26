# AI動画（特にアニメ調）のカメラワーク・ショット指定プロンプト調査（2026-12-19時点）

> 調査メモの前提（重要）
> - このセッションでは WebFetch が全ホストで名前解決に失敗した（kling.ai, note.com, docs.cloud.google.com, alibabacloud.com, ai.byteplus.com, blog.fal.ai, hailuoai.video, screenweaver.ai で確認）。ページ全文を開けたのは Google Cloud Blog（Veo 3.1 ガイド）の1件のみ。
> - それ以外の記述は、検索エンジンが返したスニペット／要約からのもの。一次資料の全文での照合はしていないため、「公式」と書いた箇所も要約経由であることに注意（各行に【全文確認済】または【検索要約のみ】と付記）。
> - ユーザーが挙げた YouTube 動画（https://www.youtube.com/watch?v=oa0sgHMUJGo）の制作手法は本調査の範囲外で、未確認。

## 1. モデル別の公式カメラ指定方法（Kling / Seedance / Hailuo(MiniMax) / Veo / Runway / Vidu / Wan）

### Takeaway
どのモデルでも共通の原則は「1ショットにつきカメラの動きは1つ」「動きは具体的な撮影用語で書く」。そのうえで書式はモデルごとに違う。Hailuo は角括弧コマンド（15種類）、Veo 3.1 は `[00:00-00:02]` 形式のタイムスタンプ、Seedance 2.0 はタイムライン／ショット番号形式の絵コンテ、Kling 3.0 はマルチショット（最大6ショット・最長15秒程度）、Kling 4.0 は30秒の長回しと自然文でのカメラ指定が中心。

### Cited Findings

**Kling（快手 / Kuaishou）**
- Kling 3.0 のマルチショットでは、ショットごとに尺、フレーミング、視点、内容、カメラの動きを指定できる。Kling 公式ブログの表では、Automatic と Custom のどちらのモードでも上限は6ショット。【検索要約のみ】 — [Kling Video 3.0 Multi-Shot Guide](https://kling.ai/blog/kling-video-3-multi-shot-guide)
- 1本の長さは3〜15秒程度とする第三者ガイドが多い。一方で「最大5ショット」とする比較記事もあり、情報が食い違っている。【検索要約のみ】 — [lzyprompt: Storyboard 6 Shots in 15s](https://lzyprompt.com/blog/kling-3-multi-shot-prompts/), [media.io Kling 3.0 Multi-Shot Tutorial](https://www.media.io/video-tips/kling-3-0-multi-shot.html)
- Kling の指針（要約）は「プッシュイン・パン・ティルト・ズームを1ショットに重ねると結果が不安定になりやすい。動きが2つあるならショットを2つに分ける」。【検索要約のみ】 — [Kling AI Prompt Guide](https://kling.ai/blog/kling-ai-prompt-guide), [fal: Kling 3.0 Prompting Guide](https://blog.fal.ai/kling-3-0-prompting-guide/)
- 「camera moves」のような曖昧な書き方は避け、「camera tracks left」「camera pushes in slowly」「camera holds at medium shot」のように具体的に書くことが推奨されている。プロフィールショット、マクロのクローズアップ、トラッキング、POV、会話の切り返し（shot-reverse-shot）も解釈できるとされる。【検索要約のみ】 — [videoai.me Kling camera movement reference](https://videoai.me/blog/kling-ai-camera-movement-prompts), [aihola Kling 3 prompting](https://aihola.com/article/kling-3-prompting-guide)
- Kling のカメラガイドを第三者が整理した、実際に使える動きのリスト: push in, pull back, pan left/right, tilt up/down, track forward, orbit slowly, static camera。【検索要約のみ・二次情報】 — [prompt-architects: Kling Camera Control](https://prompt-architects.com/blog/199-motion-and-camera-control-in-kling), [refvid: 7 moves that work](https://refvid.com/kling-camera-movement)
- プロンプトは200〜250語を超えると焦点がぼやけ始める、とする第三者ガイドがある。【検索要約のみ】 — [Kling 3.0 Prompting Guide (fal)](https://blog.fal.ai/kling-3-0-prompting-guide/)
- **Kling 4.0**（グローバル公開の報道は2026-10-16）: プッシュイン、プルアウト、パン、トラック、トラッキング、オービットの理解が向上し、ショットサイズの変化も滑らかになったと公式リリースは述べている。ネイティブで30秒の長回しに対応し、プロンプト入力は最大8,000トークン。【検索要約のみ】 — [GlobeNewswire 2026-10-16](https://www.globenewswire.com/news-release/2026/10/16/3382484/0/en/kling-ai-launches-kling-4-0-globally-with-professional-grade-output-stable-motion-and-multimodal-control.html), [Kuaishou IR](https://kuaishou.gcs-web.com/news-releases/news-release-details/kling-ai-officially-launches-next-generation-kling-40-raising)
- Kling 4.0 には独立したカメラ制御パラメータの記載が見当たらず、カメラは文章で指示するという整理がある。推奨の書式は「被写体 → 動作 → 場所 → カメラ → 照明 → テンポ → 音」。第三者ガイドは「1セグメントに主な動き1つ。寄りたければ新しいセグメントを作らず、セグメント内のカメラ移動で寄る」と助言している。「dynamic cinematic camera」のような書き方は期待頼みで、制御としては当てにならないという指摘もある。【検索要約のみ】 — [eachlabs Kling 4.0 Prompting Guide](https://www.eachlabs.ai/blog/kling-4-0-prompting-guide), [Kling: Inside Kling 4.0](https://kling.ai/blog/kling-4-vs-3), [ourcodeworld Kling 4.0 camera](https://ourcodeworld.com/articles/read/5210/kling-4-0-prompts-directing-camera-movement-and-continuous-action)
- Kling の Motion Control は、参照動画を入力するとカメラや動きをより予測どおりに制御できるとされる。【検索要約のみ】 — [seedance.tv Kling Motion Control](https://www.seedance.tv/motion-control)

**Seedance 2.0（ByteDance / Dreamina / BytePlus）**
- BytePlus ModelArk の公式ガイドの要約: 複雑な動画には、出来事の順にショットを分けて書く「タイムライン型の絵コンテ」が理想で、1ショットのカメラの動きは1種類に絞る（"Try to specify only 1 type of camera movement in a single shot"）。【検索要約のみ】 — [BytePlus Seedance 2.0 prompt guide](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 参照動画のカメラワークを真似させる書き方として「reference @Video1's camera movement」がある。1プロジェクトに画像9枚・動画3本・音声3本まで入れられ、動画・音声は各15秒まで（Dreamina 公式資料の要約）。【検索要約のみ】 — 同上の検索結果, [paralleldistribution（公式マニュアル英訳と自称・未検証）](https://www.paralleldistribution.com/seedance-2.0-official-prompt-guide)
- タイムスタンプの書き方について第三者ガイドの意見が割れている。`[0-4s] [4-9s]` や `[00:00-00:05]` が効くとするガイドがある一方、「2.0 が反応するのはショットの順番で、秒単位のタイムスタンプではない。番号付きショットで書くべきで、2.5 用のタイムスタンプ書式を 2.0 に期待しないこと」とするガイドもある。**未検証・矛盾あり。** 【検索要約のみ】 — [Atlabs 47 prompts](https://www.atlabs.ai/blog/the-ultimate-seedance-2.0-prompting-guide-47-prompts-2026), [mindstudio timeline prompting](https://www.mindstudio.ai/blog/timeline-prompting-seedance-2-cinematic-ai-video), [icreat.ai director script](https://icreat.ai/blog/seedance-2-0-prompt-guide)
- 第三者のショットリスト書式: `Shot 1 - [shot type], [lens], [camera move], [subject], [action], [environment], [lighting], [style]`。3ショット構成または5ショット構成（ワイドの状況説明 → ミディアムの動作 → クローズアップ → インサート → リアクション）が提案されている。【検索要約のみ】 — [sora2.center Seedance 2.0 shotlist guide](https://sora2.center/posts/seedance-2-0-shotlist-prompt-guide)
- Dreamina のガイド（第三者による紹介）は、ショットの間を「cut to」でつなぎ、服装・色・小物を全ショットで繰り返して書くと被写体の一貫性が保たれるとしている。【検索要約のみ】 — [lilachbullock Seedance prompts](https://www.lilachbullock.com/seedance-prompts/)
- カメラは「slow / smooth / gentle」のようにリズムで描写し、F値・ISO・mm 数のような数値は避ける、とするガイドがある（反対に、ステディカムの横移動や「2秒かけてドリーイン＋ラックフォーカス」のように具体的に書く例を挙げるガイドもある）。【検索要約のみ】 — [Atlabs](https://www.atlabs.ai/blog/the-ultimate-seedance-2.0-prompting-guide-47-prompts-2026), [Medium: Seedance 2.0 Prompt Bible](https://medium.com/@lucysuzydean/the-seedance-2-0-prompt-bible-how-to-generate-hollywood-quality-ai-video-shot-by-shot-a878d3fd45d3)

**Hailuo / MiniMax**
- MiniMax 公式 API ドキュメントの要約: 角括弧のカメラコマンドは15種類。`[Truck left]` `[Truck right]` `[Pan left]` `[Pan right]` `[Push in]` `[Pull out]` `[Pedestal up]` `[Pedestal down]` `[Tilt up]` `[Tilt down]` `[Zoom in]` `[Zoom out]` `[Shake]` `[Tracking shot]` `[Static shot]`。【検索要約のみ】 — [MiniMax API: Video Generation](https://platform.minimax.io/docs/api-reference/video-generation-t2v)
- 書き方のルール: 1つの括弧に並べたコマンドは同時に実行される（例 `[Pan left,Pedestal up]`、最大3つ推奨）。別々の括弧は順番に実行される。公式の例は「A man picks up a book [Pedestal up], then reads [Static shot].」。【検索要約のみ】 — 同上, [eachlabs Hailuo 2.3 prompts](https://www.eachlabs.ai/blog/how-to-write-better-hailuo-2-3-prompts)
- 対応モデルは MiniMax-Hailuo-2.3、Hailuo-02、T2V-01-Director（第三者ガイドの要約）。Hailuo 2.3 Fast は9系統の指示だとする記載もある。最新の MiniMax H3（Hailuo 3.0）で括弧構文が使えるかは公式に保証されていない、とする第三者記事がある。【検索要約のみ】 — [morphed.app Hailuo 3 prompts](https://morphed.app/blog/hailuo-3-prompts), [pixazo Hailuo](https://www.pixazo.ai/playground/hailuo), [pixverse MiniMax H3 guide](https://pixverse.ai/en/blog/minimax-h3-prompt-guide)
- 「dolly zoom」や「orbit」は公式15種類に含まれない。自然文でのカメラ描写も通るが、括弧コマンドの方が精度が高いとされる。【検索要約のみ】 — [eachlabs Hailuo things to know](https://www.eachlabs.ai/blog/hailuo-ai-things-to-know)

**Google Veo 3.1（Vertex AI / Flow）**
- 公式の書式: **[Cinematography] + [Subject] + [Action] + [Context] + [Style & Ambiance]**（Google Cloud Blog、2025-10-16）。【全文確認済】 — [Google Cloud Blog: Ultimate prompting guide for Veo 3.1](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)
- 公式に挙がっている語彙。カメラの動き: dolly shot, tracking shot, crane shot, aerial view, slow pan, POV shot, arc shot（例「smooth 180-degree arc shot」）。構図: wide shot, medium shot, close-up, extreme close-up, two-shot。角度: low angle, high-angle, POV, reverse shot。レンズ: shallow depth of field, wide-angle lens, soft focus, macro lens, deep focus。【全文確認済】 — 同上
- タイムスタンプ書式（1回の生成で複数ショット、8秒）。公式例をそのまま引用する:
  `[00:00-00:02] Medium shot from behind a young female explorer ... / [00:02-00:04] Reverse shot of the explorer's freckled face ... SFX: ... / [00:04-00:06] Tracking shot following the explorer ... Emotion: Wonder and reverence. / [00:06-00:08] Wide, high-angle crane shot, revealing the lone explorer ...`【全文確認済】 — 同上
- 複数ショットでキャラクターを揃えるには「Ingredients to Video」（参照画像）、トランジションを制御するには「First and Last Frame」を使う、と公式は整理している。音声は台詞を引用符で囲み、`SFX:` と `Ambient noise:` で指定する。ネガティブ指定は「no〜」ではなく、あってほしい状態を書く。【全文確認済】 — 同上
- 公式例（クレーン）: "Crane shot starting low on a lone hiker and ascending high above, revealing they are standing on the edge of a colossal, mist-filled canyon at sunrise..." 浅い被写界深度の例: "Close-up with very shallow depth of field, a young woman's face, looking out a bus window..."【全文確認済】 — 同上
- Vertex AI のベストプラクティス（要約）: カメラだけを動かし被写体は静止させるのが、動きを加えるうえで最も簡単かつ確実。例は slow dolly in。【検索要約のみ】 — [Vertex AI Best practices for Veo](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/best-practice), [Vertex AI Veo prompt guide](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide)

**Runway Gen-4.5**
- 公式ヘルプセンターに、カメラ用語とそれに対応するプロンプト、Gen-4.5 の出力例をまとめたライブラリ「Camera Terms, Prompts, & Examples」がある（中身の用語一覧は取得できていない）。【検索要約のみ】 — [Runway Help: Camera Terms, Prompts, & Examples](https://help.runwayml.com/hc/en-us/articles/46749315925395), [Runway Academy prompt library](https://newacademy.runwayml.com/prompt-library)
- Runway 公式記事によると、カメラのプロンプトは「ショットサイズ・角度・動き・動きの速さ・強調したいもの」で構成する。プロンプトで書くかアプリのカメラコントロール UI を使うかの使い分けにも触れている。【検索要約のみ】 — [Runway: AI camera prompts](https://runway.com/resources/ai-camera-prompts)
- 第三者の書式例: 「The camera [motion] as the subject [action]」。画像から動画を作るときは、被写体の動きとカメラの動きを別の文で書く。【検索要約のみ】 — [ImagineArt Runway Gen-4.5 guide](https://www.imagine.art/blogs/runway-gen-4-5-prompt-guide), [Runware directing motion](https://runware.ai/docs/models/runway-gen-4-5/guides/directing-motion)

**Vidu（Q3）**
- Alibaba Cloud 上の Vidu ガイドが示す順序: スタイル → ショットサイズ → カメラ位置 → 構図 → カメラの動き（任意）→ シーン。例は「アニメ調のミディアムショット＋固定カメラ」。【検索要約のみ】 — [Alibaba Cloud: Vidu Video Generation Prompt Guide](https://help.aliyun.com/en/model-studio/vidu-video-generation-prompt-guide)
- Vidu 公式ブログによると、よくある失敗は「動きの言葉で角度の指定を代用すること」。例えば「Zoom in on the character」は動きであって角度ではないので、角度と動きは両方書く。【検索要約のみ】 — [Vidu blog: camera angles](https://www.vidu.com/blog/camera-angles-ai-video)
- Q3 のマルチショット（Smart Cuts）では、ビートごとにプロンプト・尺・照明を分けて書き、16秒程度の1本に自動でつなぐ（第三者）。Q2 系は非推奨となり、Q3 Pro / Q3 Turbo に置き換えられた（Scenario）。【検索要約のみ】 — [cutout.pro Vidu Q3 multi-shot](https://www.cutout.pro/learn/blog-vidu-q3-multi-shot-storytelling/), [Scenario Vidu essentials](https://help.scenario.com/en/articles/vidu-models-the-essentials/)

**Wan 2.2（Alibaba、オープンウェイト）**
- Alibaba Model Studio 公式ガイドの要約: カメラは「camera pushes in」「camera moves left」のように書き、固定したいときは「fixed camera」。式は「Prompt = Motion + Camera movement」。【検索要約のみ】 — [Alibaba Cloud Model Studio: Video generation prompt guide](https://www.alibabacloud.com/help/en/model-studio/text-to-video-prompt)
- 第三者（Scenario）は Pan left/right、Tilt up/down、Dolly in/out、Orbital arc を挙げている。公式側の表現は「orbiting camera movement」だという指摘もある（未検証）。【検索要約のみ】 — [Scenario Wan 2.2 essentials](https://help.scenario.com/en/articles/wan-2-2-models-the-essentials/), [unifically Wan 2.2 I2V guide](https://unifically.com/id/blogs/wan-2.2-image-to-video-prompt-guide)
- ComfyUI 公式の「Wan2.2 Fun Camera Control」（Alibaba PAI 製）: 1枚の静止画を開始フレームに、パン・ティルト・ズームとその組み合わせをプリセットで指定する。4ステップの Lightning LoRA があり、ライセンスは Apache 2.0（商用可、日本語版ドキュメントの記載）。【検索要約のみ】 — [ComfyUI docs: Wan2.2 Fun Camera](https://docs.comfy.org/tutorials/video/wan/wan2-2-fun-camera), [日本語版](https://docs.comfy.org/ja/tutorials/video/wan/wan2-2-fun-camera)
- Uni3C（Alibaba DAMO ほか）は Wan2.1 をベースに、3D 情報でカメラと人物の動きを同時に制御するプラグイン型の手法（arXiv 2504.14899）。【検索要約のみ】 — [arXiv: Uni3C](https://arxiv.org/pdf/2504.14899v2)

### Inferences
- 書式は大きく3系統に分かれる。(a) 括弧コマンド型（Hailuo）、(b) タイムスタンプ／ショット番号の絵コンテ型（Veo 3.1、Seedance 2.0、Kling 3.0 のマルチショット、Vidu Q3）、(c) 自然文＋長回し型（Kling 4.0、Runway Gen-4.5）。ガイドPDFでは「どのモデルでも通る書き方」として「Shot n: ショットサイズ＋角度＋動き1つ＋被写体の動作＋スタイル」を基本形にし、モデル別の書式を差分として載せるのが実用的。
- 「1ショットに動き1つ」は Kling・Seedance(BytePlus)・Vidu・Veo のベストプラクティスに共通しており、最も信頼できる横断ルールと言える。

### Gaps
- kling.ai、BytePlus、MiniMax、Alibaba、Runway の公式ページ本文は、ネットワーク制限で取得できなかった。15コマンドの綴り、Kling の上限（5か6か）、Kling 3.0 のリリース日は一次資料で照合していない。
- Kling 3.x/4.x の UI の Camera Control（スライダー式の horizontal/vertical/zoom/pan/tilt/roll）が現行バージョンにも残っているかは、今回確認できなかった。
- Seedance 2.0 のタイムスタンプが効くかどうかは矛盾したまま（Seedance 2.5 という版の存在も検索結果に出たが未検証）。
- Uni3C の ComfyUI ノードの有無・使い方、ReCamMaster については情報が得られなかった。

## 2. 語彙表（ショットサイズ／角度／動き／レンズ／速度）と、効く語・効かない語

### Takeaway
公式ガイドに明記されている語（wide / medium / close-up / extreme close-up、low / high angle、POV、dolly、tracking、crane、pan、tilt、push in / pull out、arc/orbit、static、shallow depth of field、macro）が最も安全。dolly zoom、whip pan、crash zoom、rack focus、dutch angle は公式リストではほとんど確認できず、効くかどうかは未検証扱い。

### Cited Findings
- Veo 3.1 公式リスト（上記）: shot size = wide / medium / close-up / extreme close-up / two-shot。angle = low angle / high-angle / POV / reverse shot。move = dolly / tracking / crane / aerial / slow pan / POV / arc。lens = shallow DOF / wide-angle / soft focus / macro / deep focus。【全文確認済】 — [Google Cloud Blog Veo 3.1](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)
- Hailuo の公式15コマンドには truck（横移動）、pedestal（上下の平行移動）、push / pull、zoom、shake（手持ち風）、tracking、static が含まれ、orbit と dolly zoom は含まれない。【検索要約のみ】 — [MiniMax API docs](https://platform.minimax.io/docs/api-reference/video-generation-t2v)
- Kling 4.0 公式リリースが理解の向上を明言している動き: push-in、pull-out、pan、trucking、tracking、orbit。【検索要約のみ】 — [GlobeNewswire](https://www.globenewswire.com/news-release/2026/10/16/3382484/0/en/kling-ai-launches-kling-4-0-globally-with-professional-grade-output-stable-motion-and-multimodal-control.html)
- Seedance 2.0 の例として「Steadicam lateral follow」「dolly-in over two seconds with a rack focus」が挙がっている（第三者）。【検索要約のみ】 — [Medium Seedance 2.0 Prompt Bible](https://medium.com/@lucysuzydean/the-seedance-2-0-prompt-bible-how-to-generate-hollywood-quality-ai-video-shot-by-shot-a878d3fd45d3)
- 速度・テンポは「slow / smooth / gentle」のように形容詞で書く方が、数値指定より効くとされる（Seedance、第三者）。Runway 公式は、カメラプロンプトの要素に「動きの速さ」を含めている。【検索要約のみ】 — [Atlabs](https://www.atlabs.ai/blog/the-ultimate-seedance-2.0-prompting-guide-47-prompts-2026), [Runway AI camera prompts](https://runway.com/resources/ai-camera-prompts)
- 曖昧な「cinematic camera」「dynamic camera」は当てにならない（Kling 4.0、第三者）。【検索要約のみ】 — [eachlabs Kling 4.0](https://www.eachlabs.ai/blog/kling-4-0-prompting-guide)
- 参考までに、Amazon Nova Reel の公式ドキュメントにも同様のカメラ制御語彙のページがある（比較用）。【検索要約のみ】 — [AWS Nova camera controls](https://docs.aws.amazon.com/nova/latest/userguide/prompting-video-camera-control.html)

### Inferences
- PDF 向けの語彙表案（英語 / 日本語 / 安定度）:
  - ショットサイズ: extreme close-up（ECU・超アップ）/ close-up（CU・アップ）/ medium shot（MS・バストサイズ）/ wide shot（WS・引き）/ establishing shot（状況説明ショット）。安定度は高。Veo 公式に明記。
  - 角度: low angle（あおり）/ high angle（俯瞰）/ bird's-eye（真俯瞰）/ POV（主観）/ over-the-shoulder（肩越し）/ dutch angle（斜め構図）。low・high・POV は公式に明記。OTS と dutch は公式リストで未確認。
  - 動き: static / fixed camera（FIX）、pan、tilt、push in / dolly in（T.U に相当）、pull out / dolly out（T.B に相当）、truck（横の平行移動）、pedestal（上下の平行移動）、crane、tracking / follow（付けPAN に相当）、arc / orbit、handheld / shake。いずれも1社以上の公式資料に記載がある。whip pan、crash zoom、dolly zoom、rack focus は未検証。
  - レンズ: wide-angle、macro、shallow depth of field、deep focus、soft focus は Veo 公式。焦点距離（35mm / 85mm など）は Seedance では非推奨とする説があり、他のモデルでの効果は未検証。
- 速度は数値より「slowly / gently / smoothly / rapidly」を動詞の直前に置くのが無難。

### Gaps
- 各語が実際にどれだけ守られるかを、モデル間で比較した定量的なベンチマークは見つからなかった。「効く／効かない」は実践者の経験談か公式の記載の有無による推定。
- whip pan、crash zoom、dolly zoom (vertigo)、rack focus、OTS、dutch angle について、公式が対応を明記している資料は確認できなかった。

## 3. アニメ固有のカメラ言語と、3D っぽく崩れる動き・安全な動き

### Takeaway
アニメの「撮影」用語は実写と意味がずれる（例: T.U / T.B はズームに相当する拡大縮小、付けPAN はキャラを追うパン、密着マルチは多層の平行スクロール）。AI でアニメ調を保つには、固定カメラ（FIX）、ゆっくりした push-in、横の pan / truck が安全。orbit、速い複合カメラワーク、「cinematic / realistic」のような語は 3D っぽい見た目に引っ張られやすい、とする実践者の報告が多い。

### Cited Findings
- **T.U / T.B（トラックアップ / トラックバック）**: アニメの撮影では、画面全体（または一部の素材）を拡大・縮小する処理で、カメラワークでいうズームに当たる。実写の台車移動とは別物として扱われる。【検索要約のみ】 — [CGWORLD 用語: トラックバック](https://cgworld.jp/terms/%E3%83%88%E3%83%A9%E3%83%83%E3%82%AF%E3%83%90%E3%83%83%E3%82%AF.html), [scrapbox アニメ用語memo](https://scrapbox.io/unuun/%E3%82%A2%E3%83%8B%E3%83%A1%E7%94%A8%E8%AA%9Ememo(%E3%82%A2%E3%83%AB%E3%83%95%E3%82%A1%E3%83%99%E3%83%83%E3%83%88))
- **PAN**: カメラ位置を変えずに水平方向に振ること。アニメ用語集では縦横のカメラワーク全般を指す場合もある。【検索要約のみ】 — [CGWORLD 用語: パン](https://cgworld.jp/terms/%E3%83%91%E3%83%B3.html)
- **付けPAN**: 被写体をフレーム内に収めたまま、その動きに合わせてパンする技法。移動するキャラクターを追う場面で使う。実写ではほとんど使われない言葉。【検索要約のみ】 — [絵コンテ用語解説](http://www.mars.dti.ne.jp/~yato/eva/cont.htm), [M.S.C 用語集 いろいろなPAN](https://msc-jp.biz/material/glossary/words_PAN), [アニメ制作メモ カメラワーク](https://w.atwiki.jp/aniken/pages/279.html)
- **マルチ / 密着マルチ**: マルチは複数の段（レイヤー）を使った撮影で、いずれかの段にピントを合わせる。密着マルチは全体にピントが合ったマルチで、多重スクロール（視差のある平行移動）の画面を作る。【検索要約のみ】 — [絵コンテ用語解説](http://www.mars.dti.ne.jp/~yato/eva/cont.htm), [井上ジェット カメラワーク大辞典](https://www.inouejet.com/camera/)
- **背景動画（背動 / BGドーガ）**: 本来は止まっている背景を、作画で動かす技法。【検索要約のみ】 — [絵コンテ用語解説](http://www.mars.dti.ne.jp/~yato/eva/cont.htm)
- **透過光（T光）**: グロー、つまり光の表現を重ねる撮影効果。【検索要約のみ】 — [scrapbox アニメ用語memo](https://scrapbox.io/unuun/%E3%82%A2%E3%83%8B%E3%83%A1%E7%94%A8%E8%AA%9Ememo(%E3%82%A2%E3%83%AB%E3%83%95%E3%82%A1%E3%83%99%E3%83%83%E3%83%88))
- 撮影処理を GIF の実例付きでまとめた日本語ブログもある。【検索要約のみ】 — [うさペンの館: アニメの撮影処理まとめ](https://usapen3.hatenablog.com/entry/2016/12/18/234110)
- AI アニメで 2D の見た目を保つコツ（実践者）: 「hand drawn 2D anime, clean line art, flat cel shading, painted background」を入れ、「cinematic / realistic」は外す。ネガティブに「photorealistic」「3d render」を入れる。シーケンス全体でスタイルの語句を変えない。【検索要約のみ】 — [promptmake anime video prompt generator](https://promptmake.net/blog/anime-video-prompt-generator-guide), [ltx.io AI anime video](https://ltx.io/blog/ai-anime-video), [media.io 90s anime prompts](https://www.media.io/ai-prompts/90s-anime-video-prompts.html)
- カメラの安全度（実践者）: orbit が最もリスクが高い（使うなら被写体を止めてゆっくり。速い orbit は slow push-in に置き換える）。slow push-in は歪みのリスクが少なく、感情も乗せやすい。顔のアップは static が最も安全。「Epic orbit crane swoop」のように動きを複合させると、5秒のアニメでは破綻する。【検索要約のみ】 — [promptmake](https://promptmake.net/blog/anime-video-prompt-generator-guide), [kadr-ai anime](https://kadr-ai.ru/en/blog/ai-anime-video), [domer.io workflow](https://domer.io/blog/ai-anime-video-generation-free-tool-workflow)
- 画像から動画を作るときは、まずカメラだけを動かす（例: 「preserve style and subject, camera slow dolly in, subject static」）。日本語の解説でも「Slow camera push-in, gentle hair and sleeve movement, preserve the original facial proportions, cel-shaded colors, ink line weight, costume details, and background composition.」という例が紹介されている。【検索要約のみ】 — [comfystudio 動画生成AIプロンプト書き方](https://comfystudio.io/blog/ai-video-prompt-guide), [bandicam AI動画プロンプト集](https://www.bandicam.jp/ai-video-prompts/)
- 顔が揺れて崩れる問題には「固定カメラ＋寄りのショット＋参照画像」で対処する。参照動画を使う場合は、それ自体が動きを持ち込むので、プロンプトでは追加したい動きだけを書く。【検索要約のみ】 — [promptmake](https://promptmake.net/blog/anime-video-prompt-generator-guide)
- イケハヤ氏の note「AI動画・アニメ制作で知っておくべきカメラワークとプロンプト徹底解説」が存在する（本文は取得できず、内容は未確認）。【検索要約のみ】 — [note: イケハヤ](https://note.com/ihayato/n/n8692f6fea704)
- Vidu は学習データにアニメ・漫画が多いとするコミュニティ資料がある。そこでのアニメ向けの推奨順序は、カメラ → 場所 → 感情 → 動作 → キャラ参照（非公式）。【検索要約のみ】 — [GitHub community vidu.md](https://raw.githubusercontent.com/Hao0321/ai-media-generator/0444a9392e094c47e8ee4300acb3a37f87c3c60a/references/vidu.md)

### Inferences
- アニメ用語をプロンプトに置き換える案（推定、検証は未実施）:
  - FIX → 「static shot / fixed camera, locked-off」
  - T.U / T.B → 「slow push in / slow zoom in」「pull out / zoom out」（アニメの T.U は拡大縮小なので、視差を出さない zoom の方が意味としては近い）
  - 付けPAN → 「tracking shot following the character from the side, camera pans with her」
  - 密着マルチ → 「lateral truck with layered parallax background, foreground/midground/background scroll at different speeds, flat 2D layers」
  - PAN（背景スクロール）→ 「slow pan left across a painted background」
  - 背景動画 → 「animated background (hand-drawn moving background)」
  - 透過光 → 「glowing light effect, lens bloom, light rays」
  - 止め絵 → 「still frame with only subtle movement (hair, cloth), static camera」
  - 2コマ打ち → 「animated on twos, limited animation, 12fps feel」（どのモデルがこれを守るかは未検証）
- 2D のレイヤー感を保つ動き（pan、truck、zoom、push-in、static）は安全側。視点そのものを回り込ませる動き（orbit、arc、大きな crane、回り込み POV）は、モデルが 3D の立体を再構成しようとするため、セル調が崩れやすいと考えられる。これは実践者の報告からの推論で、メーカー公式の記述ではない。

### Gaps
- 「付けPAN」「密着マルチ」「2コマ打ち」などをそのまま日本語でプロンプトに入れたとき、各モデルが解釈するかどうかの検証結果は見つからなかった。
- X や YouTube の個別クリエイターの実例（プロンプト全文）は取得できなかった（note.com、X、YouTube は fetch 不可）。

## 4. 1回の生成で複数ショットを作る方法・トランジション・継続性（180度ルール、目線）

### Takeaway
1回の生成でのマルチショットは、Veo 3.1 の `[00:00-00:02]` 書式（公式で全文確認済）、Kling 3.0 のマルチショット（Auto / Custom、最大6ショット程度）、Seedance 2.0 のタイムライン絵コンテ、Vidu Q3 の Smart Cuts、Hailuo の連続した括弧コマンドで実現できる。継続性は「同じ服装・色・小物の語句を全ショットで繰り返す」「参照画像（Ingredients / @Image）」「First/Last Frame」で担保する。180度ルールや目線合わせをモデルが自動で守るという公式の記述は見つからなかった。

### Cited Findings
- Veo 3.1: 1回の生成で4ショット（各2秒）の公式例。各ショットに `SFX:` と `Emotion:` を付けられる。切り返し（Reverse shot）も書ける。【全文確認済】 — [Google Cloud Blog Veo 3.1](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)
- Veo 3.1: 会話の切り返しを Ingredients to Video で2回に分けて生成する例（刑事と女性）、「smooth 180-degree arc shot」で正面から背面の POV へ回り込む First/Last Frame の例。【全文確認済】 — 同上
- Kling 3.0: ショットごとに尺、フレーミング、視点、内容、カメラを設定する。上限6ショット（公式の表、要約）。【検索要約のみ】 — [Kling multi-shot guide](https://kling.ai/blog/kling-video-3-multi-shot-guide)
- Seedance 2.0: 「cut to」でショットをつなぎ、服装・色・小物を毎ショット繰り返す。「hard cut to」で編集点を明示するとよいとする第三者ガイドもある。【検索要約のみ】 — [lilachbullock](https://www.lilachbullock.com/seedance-prompts/), [Atlabs](https://www.atlabs.ai/blog/the-ultimate-seedance-2.0-prompting-guide-47-prompts-2026)
- Hailuo: 別々の括弧は順番に実行されるので、1本の中でカメラを段階的に切り替えられる（例: `[Pedestal up]` → `[Static shot]`）。【検索要約のみ】 — [MiniMax API docs](https://platform.minimax.io/docs/api-reference/video-generation-t2v)
- Vidu Q3: ビートごとにプロンプトと尺を分けて書き、約16秒に自動でつなぐ。Q3 Pro は高度なトランジションと視点変更に対応するとされる。【検索要約のみ】 — [cutout.pro Vidu Q3 multi-shot](https://www.cutout.pro/learn/blog-vidu-q3-multi-shot-storytelling/), [EaseUS Vidu Q3](https://multimedia.easeus.com/vidu-q3)
- Kling 4.0: 30秒の長回し。ただし、途中で視点が変わったり継続性が崩れたりしていないか、出力を必ず確認すべきとする第三者の注意がある。【検索要約のみ】 — [ourcodeworld Kling 4.0](https://ourcodeworld.com/articles/read/5210/kling-4-0-prompts-directing-camera-movement-and-continuous-action)

### Inferences
- 180度ルールと目線は、プロンプトで明示して補うしかない。例:「Shot 2: over-the-shoulder from behind A, B faces camera-left」「Shot 3: reverse over-the-shoulder, A faces camera-right」のように、毎ショット左右の向きを書く。これは一般的な映像文法の適用で、モデルが守るかは未検証。
- 汎用のマルチショット雛形（推定）:
  ```
  Style: hand-drawn 2D anime, clean line art, flat cel shading, painted background. Same character in every shot: [髪色・服・小物].
  Shot 1 (0-3s): Wide establishing shot, static camera. [場所と状況].
  Shot 2 (3-6s): Medium shot, slow push in. [キャラ] turns toward camera-right.
  Shot 3 (6-9s): Close-up, static. [表情・台詞].
  Shot 4 (9-12s): Cut to over-the-shoulder reverse shot, [相手] faces camera-left.
  ```
  Veo では `[00:00-00:03]` に、Seedance では `[0-3s]` または「Shot 1:」に、Kling 3.0 では Custom マルチショットの各欄に分けて入れる。

### Gaps
- Kling 3.x/4.x と Seedance 2.0 が、180度ルールや目線の一致をどこまで自動で守るかについて、公式資料も検証記事も見つからなかった。
- トランジション（ディゾルブ、ワイプなど）の語が各モデルで効くかは未確認。

## 5. 公式・著名クリエイターのプロンプトテンプレートと実例（英語・日本語）

### Takeaway
全文で確認できた公式テンプレートは Veo 3.1 の5要素式とタイムスタンプ例。その他は要約ベースで、Hailuo の括弧コマンドの例、Seedance の Shot n 書式、Vidu の「スタイル → サイズ → 位置 → 構図 → 動き」順、Wan の「Motion + Camera」式がある。日本語の実例は、ネットワーク制限で note.com から直接取得できなかった。

### Cited Findings
- Veo 3.1 の公式例（全文）: "Medium shot, a tired corporate worker, rubbing his temples in exhaustion, in front of a bulky 1980s computer in a cluttered office late at night. The scene is lit by the harsh fluorescent overhead lights and the green glow of the monochrome monitor. Retro aesthetic, shot as if on 1980s color film, slightly grainy."【全文確認済】 — [Google Cloud Blog Veo 3.1](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)
- Hailuo の公式例: "A man picks up a book [Pedestal up], then reads [Static shot]."【検索要約のみ】 — [MiniMax API docs](https://platform.minimax.io/docs/api-reference/video-generation-t2v)
- Seedance のショットリスト書式: "Shot 1 - [shot type], [lens], [camera move], [subject], [action], [environment], [lighting], [style]"【検索要約のみ】 — [sora2.center](https://sora2.center/posts/seedance-2-0-shotlist-prompt-guide)
- Vidu の推奨順序と、アニメ調のミディアム＋固定カメラの例。【検索要約のみ】 — [Alibaba Cloud Vidu guide](https://help.aliyun.com/en/model-studio/vidu-video-generation-prompt-guide)
- Wan: 「Prompt = Motion + Camera movement」。固定したいときは「fixed camera」。【検索要約のみ】 — [Alibaba Model Studio guide](https://www.alibabacloud.com/help/en/model-studio/text-to-video-prompt)
- アニメ調の画像から動画を作る例（日本語の解説で紹介されている英文）: "Slow camera push-in, gentle hair and sleeve movement, preserve the original facial proportions, cel-shaded colors, ink line weight, costume details, and background composition."【検索要約のみ】 — [comfystudio ブログ](https://comfystudio.io/blog/ai-video-prompt-guide)
- 日本語のプロンプト集（113例、日本語訳と設定付き）。【検索要約のみ】 — [bandicam AI動画プロンプト集113選](https://www.bandicam.jp/ai-video-prompts/)

### Inferences
- PDF に載せる「アニメ用・カメラワーク込み」の基本テンプレート案（推定）:
  `[スタイル固定句] + [ショットサイズ] + [角度] + [カメラの動き1つ＋速度] + [被写体の動作1つ] + [背景・時間帯・光] + [維持したい要素（線・色・顔の比率）]`
  例: "Hand-drawn 2D anime, clean line art, flat cel shading, painted background. Medium shot, low angle, slow push in. A girl with silver bob hair and a red scarf looks up as cherry petals fall. Evening, warm backlight with soft glow. Preserve facial proportions and line weight."

### Gaps
- X や YouTube の著名クリエイターのプロンプト全文、ユーザーが提示した YouTube 動画（oa0sgHMUJGo）の制作手法は、取得経路がなく確認できなかった（YouTube のボット対策は回避していない）。
- 次のホストが許可されれば、一次資料の全文で照合できる: kling.ai, note.com, docs.cloud.google.com, www.alibabacloud.com, ai.byteplus.com, platform.minimax.io, help.runwayml.com, blog.fal.ai。
