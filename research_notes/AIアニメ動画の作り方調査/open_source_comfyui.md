# オープンウェイト動画モデル / Hugging Face / ComfyUI でアニメ動画を作る方法（2026-12-18時点の調査ノート）

調査方法の注意:
- この環境では huggingface.co、howaiworks.ai、vdf.ai へ直接アクセスできなかった（ネットワーク制限）。HFのモデルカードは検索スニペット経由でのみ確認。GitHub はWebFetchで直接確認できた。
- Reddit / X の投稿は検索で拾えなかった。コミュニティの評判はブログ・ガイド経由の間接情報。
- SEO系サイトには「Wan 2.6/3.0はオープンウェイト」と誤った主張が多い。下記はできるだけ公式GitHubで裏取りした。

## 1. 2026年末にアニメ向けで最も良いオープンモデルはどれか、人気のアニメLoRA/ファインチューンは何か

### Takeaway
2026年12月時点で、アニメ動画をローカル/クラウドGPUで作る場合の定番は依然として **Wan 2.2（Apache 2.0、14B MoE / 5B）＋アニメ系LoRA**。アニメ特化ファインチューンとしては Bilibili の **Index-AniSora（V3.2はWan2.2ベース、8ステップ）** がある。新しい Wan 2.6 / Wan 3.0 はAPI専用で、ウェイトは非公開。2026年の新しいオープン系として LTX-2.5（Lightricks、音声付き、売上1000万ドル未満は商用無料）、MiniMax H3（33B、地域制限ライセンス）、Wan-Animate-2（Apache 2.0、2026-08-07）が出ているが、アニメ用途の評判は Wan 2.2 が最も確立している。

### Cited Findings
**Wan系（Alibaba）**
- Wan2.2 は 2025-07-28 公開。モデルは T2V-A14B / I2V-A14B（MoE、480P/720P）、TI2V-5B（720P、T2VとI2Vの両方）、S2V-14B（音声駆動、2025-08-26）、Animate-14B（キャラのアニメーション化・置換、2025-09-19）。ライセンスは Apache 2.0。生成物への権利は主張しない — [Wan2.2 GitHub](https://github.com/Wan-Video/Wan2.2)
- Wan2.2 GitHub の README には Wan 2.5 / 2.6 / 3.0 の記載がない — [Wan2.2 GitHub](https://github.com/Wan-Video/Wan2.2)
- Wan 2.6 は2025年12月の商用API版で、ウェイトは非公開。Wan 3.0 は 2026-12-06 時点でオープンウェイトではなく、Alibaba Cloud Model Studio のホスト型モデル（wan3.0-video、APIリファレンス上はpreview）。2026-11-11時点で公式GitHub/HFにウェイトはなかった。Wan 3.0 は2026年Q3にオープン化予定と報じられたが、9月30日までに公開されなかった — [wan27.org: Is Wan 3.0 Open Source?](https://wan27.org/blog/wan-3-open-source)、[youart.ai](https://youart.ai/blog/wan-3-0-release-date)、[howaiworks.ai（タイトルのみ確認）](https://howaiworks.ai/alibaba-wan-open-weights-stopped-at-2-2/)
- 逆に「Wan 2.6 / 3.0 は Apache 2.0 のオープンウェイト」と主張する記事もある（[flowith.io](https://flowith.io/blog/wan-2-6-3-0-open-weight-architecture-democratize-ai-film-production/)、[vibedex.ai](https://vibedex.ai/blog/wan-26-review-2026)）。公式GitHubの情報と矛盾するため信頼できない。OpenArt も「Wan 2.7 はオープンソースでアニメが最も安定」としているが、未検証 — [OpenArt](https://openart.ai/blog/best-ai-video-generators-for-anime/)
- 比較記事では「アニメ・セル調・様式化された出力では Wan 2.2 が大差で優れる」「LoRAとワークフローが豊富」とされる — [tutorial3d.it](https://www.tutorial3d.it/en/ai-artificial-intelligence/comfyui-video-models/)、[oneneural.ai](https://www.oneneural.ai/blog/best-open-video-generation-models-2026)（検索スニペット経由）
- **Wan-Animate-2**（Wan2.2-Animate-2-14B）: 2026-08-07 に推論スクリプト、Baseウェイト、Distillウェイトを公開。Baseは40ステップ＋CFG、Distillは10ステップ・CFGなし。Liteはストリーミング向けとして記載されているが、ウェイトは未掲載。駆動動画を直接入力し、中間のモーション抽出器（ポーズ推定）が不要。テキストでの視点制御が可能。参照画像はLLMでキャプションを付けてから生成する。ライセンスは Apache-2.0。デフォルト設定は 8×A800 で720P。ComfyUI統合は README 上「To-do」で、Diffusers 対応は済み — [Wan-Animate-2 GitHub](https://github.com/Wan-Video/Wan-Animate-2)、[HF model card（スニペット）](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B)、[OpenSourceForU](https://www.opensourceforu.com/2026/08/alibaba-open-sources-wan-animate-2/)
  - 第三者レビューには「ComfyUIはリリース当日に対応」との記述もあり、公式README（To-do）と矛盾する — [検索結果まとめ](https://www.orcarouter.ai/de/blog/wan-2-2-animate-2-14b-open-weights)

**アニメ特化モデル: Index-AniSora（Bilibili）**
- 公開の経緯:
  - 2024-12-19: 論文とベンチマークを公開（arXiv 2412.10255、IJCAI25採択）
  - V1: CogVideoX-5B ベース
  - 2025-07-11: V2 のウェイトを公開。Wan2.1-14B ベースで、蒸留による高速化と Huawei Ascend 910B 対応。Apache 2.0
  - 2025-08-27: V3 のウェイトを公開。任意フレーム推論、3Dキャラ動画（正面絵から360°回転）、スタイル転写、マルチモーダルガイダンス、超低解像度の超解像に対応。「5秒の360pショットを8秒で生成」と主張。Apache 2.0
  - 2025-09-04: V3.1（動きの幅が拡大、motion score 2.0〜4.0推奨）
  - 2025-09-23: V3.2（Wan2.2ベース、8ステップ推論）
  - 2025-09-25: V3.1 の 12GB VRAM 版
  - 2025-10-31: AnyMask（時間・空間マスク付きI2V）
  - READMEにComfyUIへの言及はない
  — [Index-anisora GitHub](https://github.com/bilibili/Index-anisora)、[arXiv](https://arxiv.org/html/2412.10255v5)
- V3 ではアニメ動画生成向けのRLHF（AnimeReward、GAPO）を導入。「アニメ応用シーンの90%をカバー」はBilibili側の主張 — [aibase](https://www.aibase.com/news/19437)、[IT之家](https://www.ithome.com/0/866/229.htm)

**ToonCrafter（アニメの中割り、2024年の旧世代）**
- 2枚のアニメ画像の間を、I2V拡散モデルの事前知識で補間する。スケッチでのガイドや参照ベースの着色にも対応。512×320で最大16フレーム。元実装は約24GB VRAM必要で、コミュニティ版では約10GB。2024-05-29公開（SIGGRAPH Asia 2024）、Apache-2.0。ComfyUIでは Kijai の DynamiCrafterWrapper と AIGODLIKE の ComfyUI-ToonCrafter で使える — [ToonCrafter GitHub](https://github.com/Doubiiu/ToonCrafter)

**Civitai の Wan 2.2 アニメLoRA（例）**
- 「Anime Style [WAN 2.2 I2V]」（High/Low Noise、v2.0）: 約13.3kダウンロード、360いいね。トリガーワードは "An1meStyl3" / "AnimeStyle"。Wan 2.2 は実写寄りに流れやすいので、アニメ調を保つためのLoRA — [Civitai](https://civitai.com/models/2222779/anime-style-wan-22-i2v)
- T2V 版。特定の絵師に似ないよう、複数作品で学習したとのこと — [Civitai](https://civitai.com/models/2200950/anime-style-wan-22-t2v)
- 作風別のLoRA:
  - 川尻善昭風レトロアニメ — [Civitai](https://civitai.com/models/1833906/wan22-yoshiaki-kawajiri-retro-anime-style-t2v)
  - 90年代アニメ（Golden Boy風） — [Civitai](https://civitai.com/models/1671285/retro-90s-anime-golden-boy-style-lora-wan-22-14b)
  - ジブリ風（練習作、小規模） — [Civitai](https://civitai.com/models/2312699/wan22t2v-ghibli-style)
  - グレンラガン風 — [CivArchive](https://civarchive.com/models/1897405?modelVersionId=2147818)
  - 「Anime style lora M1」（Wan2.1/2.2 T2V 14B両対応） — [Civitai](https://civitai.com/models/1723109/anime-style-lora-m1-or-wan21-and-22-t2v-14b)
- Wan 2.2 14B の LoRA は High Noise / Low Noise の2本セットで配布されるのが一般的（MoEの2エキスパート構成に対応） — [Civitai](https://civitai.com/models/2222779/anime-style-wan-22-i2v?modelVersionId=2516837)

**その他のオープン系（2026年）**
- **LTX-2 系（Lightricks）**: 22Bトランスフォーマーで、音声と映像を同時に生成。
  - LTX-2.5 が推奨版。テキストエンコーダは Gemma 4 12B で、ダウンロード容量は約66GiB。LTX-2.3 はレガシー扱い
  - 蒸留パイプラインは stage1 が8ステップ、stage2 が4ステップ。デフォルトは 1024×1536、24fps。4K（3840×2176）、キーフレーム、audio-to-video、HDR IC-LoRA に対応
  - ComfyUI-LTXVideo で利用可能
  - コードは Apache 2.0、モデルは LTX-2.x Community License
  — [LTX-2 GitHub](https://github.com/Lightricks/LTX-2)
- **MiniMax H3（Hailuo 3.0）**:
  - 2026-08-03 に HF（MiniMaxAI/MiniMax-H3）でウェイト公開。33B、最小ダウンロードは42.5GB
  - ComfyUI はリリース当日に対応（Comfy-Org ミラーあり）。Comfy は「12GBカードでもオフロードで動作」と主張するが、独立した検証は見つからなかった
  - MiniMax H3 Community License。米国・EU・英国・韓国を除外するとの報道がある
  — [Comfy blog](https://blog.comfy.org/p/minimax-h3-day-0-support-in-comfyui)、[NYU Shanghai RITS](https://rits.shanghai.nyu.edu/ai/minimax-ships-h3-weights-with-the-us-and-eu-excluded/)、[Atlas Cloud](https://www.atlascloud.ai/blog/guides/minimax-h3-open-source-weights)
- **HunyuanVideo 1.5（Tencent）**: 8.3B。2025-11-20 にウェイト公開（他ソースでは11/21、12/2とも）。オフロード時の最低VRAMは14GB — [HF model card](https://huggingface.co/tencent/HunyuanVideo-1.5)、[AlphaSignal](https://alphasignal.ai/news/tencent-s-hunyuanvideo-1-5-shrinks-open-video-ai-to-fit-14-gb-gpus?lid=8BGOljkLWmnQCRAV)、[CGWORLD](https://cgworld.jp/flashnews/01-202512-HunyuanVideo15.html)
- 1本のブログ記事のみで、未検証の情報:
  - Kandinsky 6.0 Video Lite（MIT）、LongCat-Video（MIT）、SkyReels V3 R2V-14B（Skywork独自ライセンス）が存在するとされる
  - HunyuanVideo 2 についての情報は見つからなかった
  — [videodubber.ai](https://videodubber.ai/blogs/best-opensource-ai-video-generator-2026/)、[for.you.com](https://for.you.com/posts/open-text-to-video-models-on-hugging-face-add-native-audio-f28f00f6)

### Inferences
- 「アニメ調を保ちやすい」「LoRA資産が最も多い」「Apache 2.0で商用も明快」の3点から、個人や小規模クリエイターの第一選択は Wan 2.2 14B I2V＋アニメLoRA（または AniSora V3.2）と考えるのが妥当。
- 2026年の流れとしては、Alibaba が本体モデル（2.6/3.0）を閉じる一方で、周辺の特化モデル（Animate-2）は Apache で公開し続けている。

### Gaps
- Reddit r/StableDiffusion や X（Kijai など）の生の評価は取得できなかった。
- AniSora V3.2 の ComfyUI 対応状況（Kijai Wrapper で読めるかなど）は未確認。
- Civitai のダウンロード数ランキングは取得できなかった（上の例は検索に出た範囲のみ）。
- AnimateDiff（旧世代）の2026年の利用状況を示す一次情報は見つからなかった。
- SkyReels V2、Mochi、CogVideoX、FramePack のアニメ品質を比べた資料は見つからなかった。

## 2. 典型的な ComfyUI ワークフロー（Kijai WanVideoWrapper、GGUF、高速化LoRA、Block Swap、TeaCache、I2V / FLF2V / VACE / Animate / Uni3C）

### Takeaway
基本は、ComfyUI公式テンプレート（ネイティブノード）か Kijai の ComfyUI-WanVideoWrapper で Wan 2.2 を動かす構成。省VRAMのために fp8 scaled または GGUF 量子化と Block Swap を使い、高速化のために lightx2v 系の4ステップ蒸留LoRAを使う（CFG 1、Low Noise 側に適用する例が多い）。制御系は、I2V / FLF2V（始点・終点フレーム）、VACE（ポーズ・深度・Cannyなど）、Wan Animate（DWPose でキャラ置換・ポーズ転写）を使い分ける。

### Cited Findings
- **ComfyUI 公式**: Wan2.2 の T2V、I2V、FLF2V（First-Last Frame）のワークフローをテンプレートライブラリで提供している（「Wan2.2 14B I2V」で検索） — [ComfyUI Docs Wan2.2](https://docs.comfy.org/tutorials/video/wan/wan2_2)
- **Kijai ComfyUI-WanVideoWrapper**:
  - 対応する追加モデル: VACE、WanAnimate、Uni3C、MultiTalk など
  - 作者は fp8 scaled モデルを推奨。GGUF もメインローダーで読み込める
  - TeaCache（新版の閾値は旧版の約10倍）、torch compile、コンテキストウィンドウ（例: 81フレーム窓・16フレームの重なりで1025フレーム生成）に対応
  - Block Swap の例: 512×512×81フレームを40ブロック中20をオフロードして約16GB。1.3B の T2V は5GB未満
  - LoRA を未マージで使うとバッファ扱いになり、Block Swap 時は数ブロック多めにスワップが必要。例として、14Bで20ブロックスワップ時に1GBのLoRAで約+500MB
  - README に FLF2V、lightx2v、CausVid、MagCache、SageAttention の記載はない（リポジトリにフォルダはある）
  — [Kijai/ComfyUI-WanVideoWrapper](https://github.com/kijai/ComfyUI-WanVideoWrapper)
- Kijai は HF の WanVideo_comfy に lightx2v 蒸留LoRA（rank 128 の T2V 版など）をアップロードしており、2025-07-16 には Q6 GGUF で4ステップの比較も行っている — [HF Kijai/WanVideo_comfy commits](https://huggingface.co/Kijai/WanVideo_comfy/commits/b709fa3f7e3d65216a2723b87f785b7896e3f0d0)
- lightx2v の4ステップLoRAは ComfyUI-GGUF と Kijai Wrapper の両方で動く。ただし ComfyUI-GGUF は README で LoRA 読み込みを experimental としている — [genvidkit](https://www.genvidkit.com/blog/wan-2-2-gguf)
- **LightX2V（ModelTC）**:
  - 対応モデル: Wan2.1/2.2（VACE、S2V、Animate を含む）、HunyuanVideo-1.5、LTX-2、MiniMax-H3 など
  - 2026-04-20: Wan2.2-I2V-A14B の4ステップ720p版
  - 2026-05-29: Wan2.2 NVFP4 Sparse。RTX 5090 1枚で、40ステップの元モデル比50倍超の高速化と主張（モデルカードの条件下）
  - HunyuanVideo-1.5 の4ステップ版は約25倍
  - Apache-2.0
  — [ModelTC/LightX2V](https://github.com/ModelTC/LightX2V)
- 日本語 note の実践例: Wan 2.2 I2V を GGUF Q4_K_S で読み込み、Kijai の4ステップLoRAを Low Noise 側だけに適用し、CFG 1.0 で回す（約460日前の記事＝2025年夏ごろ） — [note: 異世界♪吟遊詩人ギルド](https://note.com/ultracrab/n/nfbedcdc72650?hl=en)
- 低VRAMの目安: Block Swap を使って最低12GB、フル速度なら24GB推奨（RTX 4090 で Kijai ノードを使ってテスト） — [artificialguy.com](https://artificialguy.com/blog/wan-video-low-vram-gguf-sageattention/)
- **Wan2.2 Animate（ComfyUI ネイティブ）**:
  - comfyui_controlnet_aux の DWPose Estimator で、駆動動画をポーズ・顔の制御動画に変換する
  - Mix モード: 元動画のキャラを参照画像のキャラに置き換える
  - Pose モード: 参照画像のキャラを背景ごと動かす
  — [ComfyUI Docs Wan2.2 Animate](https://docs.comfy.org/tutorials/video/wan/wan2-2-animate)
- 動物（四足）には ComfyUI-WanAnimalPreprocess（AP10k/APT36k）という別パックがある — [Code2Collapse/ComfyUI-WanAnimatePreprocessV2](https://github.com/Code2Collapse/ComfyUI-WanAnimatePreprocessV2)
- **VACE**: Pose、Depth、MLSD、Canny、軌跡の制御条件に対応。参照画像をポーズ動画で動かす用途に使う — [RunComfy Wan 2.2 VACE](https://www.runcomfy.com/comfyui-workflows/wan-2-2-vace-in-comfyui-pose-driven-motion-video-workflow)、[stablediffusiontutorials](https://www.stablediffusiontutorials.com/2025/09/wan2.2-vace-fun.html)
- Wan2.2 Fun Control には公式版、Kijai版、GGUF版のワークフローがある — [ComfyUI Wiki](https://comfyui-wiki.com/en/tutorial/advanced/video/wan2.2/wan2-2-fun-control)
- 日本語チュートリアル:
  - Wan2.2-Animate の導入解説 — [HighReso](https://highreso.jp/edgehub/moviegenerationai/wan2-2-animate.html)
  - Runpod＋ComfyUI＋Wan2.2（T2V/I2V/VACE） — [sakasaai](https://sakasaai.com/rp-comfywan-t2v-i2v-vace/)
  - 「推し」を Wan 2.2 Animate で動かす。アニメキャラにはアニメ調の参照動画を選ぶのが重要 — [note 嗚呼蛙](https://note.com/aaafrog/n/na0d1138c0bde?hl=en)
  - Wan 2.2 Animate のキャラ置換 — [okihiro-school](https://okihiro-school.com/comfyui-wan-2-2-animate-workflow-guide-2/)
- アニメ絵を I2V で動かすコツ: 絵柄は静止画の段階で仕上げておく（I2V は入力画像の絵柄を引き継ぐ）。動かす要素は1〜2個に絞る（大きな動きを重ねると崩れやすい） — [comfystudio.io](https://comfystudio.io/blog/comfyui-video-generation)、[digitalcreativeai](https://www.digitalcreativeai.net/en/post/wan-2_2-high-quality-ai-video-generation-comfyui)（検索要約経由）
- **FramePack（lllyasviel）**:
  - I2V専用（T2Vは不可）。13Bモデルで、6GB VRAMでも60秒の動画を生成でき、動画の長さによらずVRAM使用量は一定
  - 速度は RTX 4090 で約2.5秒/フレーム（未最適化）、6GB GPUでは約30秒/フレーム
  - F1 版もある
  — [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/framepack-can-generate-ai-videos-locally-with-just-6gb-of-vram)、[stable-diffusion-art](https://stable-diffusion-art.com/framepack/)、[GitHub](https://github.com/lllyasviel/framepack)

### Inferences
- アニメ制作の実務的な流れは次のとおり:
  1. 静止画モデルでキーフレーム（キャラ絵）を作る
  2. Wan2.2 I2V＋アニメLoRA＋4ステップ蒸留LoRAで動かす。カット間をつなぐなら FLF2V を使う
  3. ダンスや演技を流用するなら Animate / VACE を使う
  4. 補間と超解像で仕上げる
- Wan-Animate-2 はポーズ前処理が不要なので、DWPose がアニメ骨格を誤検出する問題を回避できる可能性がある（ただしアニメでの実証は未確認）。

### Gaps
- Uni3C（カメラ制御）をアニメに使った具体例は見つからなかった。
- CausVid、MagCache、SageAttention の最新推奨設定について、一次資料は取れなかった。
- 「DWPose はアニメキャラで精度が落ちる」という点は一般論であり、出典つきの検証は見つからなかった。

## 3. ハードウェア要件（VRAM）、生成時間、クラウドの選択肢

### Takeaway
- 公式要件は重い: Wan2.2 14B（MoE）は単一GPUで80GB、5B は24GB
- 実際には fp8/GGUF と Block Swap で12〜24GB でも動かせる
- FramePack は6GBから、HunyuanVideo 1.5 はオフロード込みで14GBから
- クラウドは、時間課金の RunPod、Comfy Cloud（RTX PRO 6000 96GB）、HF ZeroGPU の無料Spaces（時間制限あり）が主な選択肢

### Cited Findings
- Wan2.2 の公式要件: T2V/I2V-A14B と S2V-14B は単一GPUで80GB以上、TI2V-5B は24GB以上（RTX 4090など）。5秒720Pを最適化なしで9分未満。OOM 時はオフロード、dtype変換、T5をCPUで動かすオプションを使う — [Wan2.2 GitHub](https://github.com/Wan-Video/Wan2.2)
- ComfyUI は「5Bモデルはオフロードで8GBカードに収まる」としている — [検索スニペット: ltx.io/tutorial3d 等](https://www.tutorial3d.it/en/ai-artificial-intelligence/comfyui-video-models/)
- 24GBカードなら Wan 2.2 14B を fp8・640×640 で動かせる。オフロードなしの720pには H100 SXM か RTX PRO 6000 が必要 — [aliteq（第三者）](https://aliteq.com/cloud-gpu-for-comfyui-stable-diffusion.md)
- AniSora V1 は RTX 4090 で低コストに動かせる。V3.1 には12GB VRAM 版がある — [Index-anisora GitHub](https://github.com/bilibili/Index-anisora)
- HunyuanVideo 1.5: 公式の最低VRAMは14GB（オフロード時）。快適に使うなら24GB。Wan2GP では6GBで動くと主張 — [AlphaSignal](https://alphasignal.ai/news/tencent-s-hunyuanvideo-1-5-shrinks-open-video-ai-to-fit-14-gb-gpus?lid=8BGOljkLWmnQCRAV)、[ChatForest](https://chatforest.com/reviews/hunyuanvideo-tencent-open-source-video-generation/)
- LTX-2.5: GitHub に VRAM の記載はなく、fp8-cast＋CPU/ディスクオフロードを推奨（[LTX-2 GitHub](https://github.com/Lightricks/LTX-2)）。第三者は32GB以上としている（[therundown.ai](https://www.therundown.ai/tools/ltx-2)）
- MiniMax H3: Comfy は「12GBでもオフロードで動き、3060でも可」と主張。独立した検証はない — [Comfy blog](https://blog.comfy.org/p/minimax-h3-day-0-support-in-comfyui)
- Wan-Animate-2 のデフォルトは 8×A800 で720P、検証は 2×A800 で480P。コンシューマGPUでの要件は記載がない — [Wan-Animate-2 GitHub](https://github.com/Wan-Video/Wan-Animate-2)
- **Comfy Cloud**: Blackwell RTX PRO 6000（96GB）で動作。料金ページでは、Wan 2.2 I2V（5秒、640×640、4ステップ）を基準にしたコスト比較を掲載。1本あたりの価格は検索では確認できなかった — [Comfy Cloud pricing](https://www.comfy.org/cloud/pricing)
- **RunPod**: H100 SXM は $4.39/時（Secure Cloud、秒課金）、H100 PCIe は $2.89/時。RTX 5090 は約$1.39/時（以前は$1.19）。ホスト型エンドポイントでは Wan 2.2 I2V 720p 5秒が1リクエスト$0.30 — [RunPod pricing](https://www.runpod.io/pricing)、[RunPod Wan2.2 guide](https://www.runpod.io/articles/guides/comfyui-wan-2-2)
- **HF ZeroGPU Spaces**:
  - Smikke の Space: Wan2.2 TI2V-5B。無料ユーザーは60秒の計算枠で、6秒を超える動画はタイムアウトの可能性あり — [HF Space Smikke](https://huggingface.co/spaces/Smikke/wan2-video-generation/blob/main/README.md)
  - KingNish の wan2-2-fast（5B TI2V） — [HF Space](https://huggingface.co/spaces/KingNish/wan2-2-fast/tree/main)
  - zerogpu-aoti の wan2-2-fp8da-aoti: 14B I2V＋LoRA、6〜8ステップ — [HF Space](https://huggingface.co/spaces/zerogpu-aoti/wan2-2-fp8da-aoti/blob/b09f6a2c2576fe5f348011e669e1404c424260f2/app.py)
  - linoyts の wan2-2-i2v-rCM: 4〜8ステップ、AoT コンパイル — [HF Space](https://huggingface.co/spaces/linoyts/wan2-2-i2v-rCM/blob/main/app.py)
  - alexnasa の Wan2.2-Animate-ZEROGPU — [HF Space](https://huggingface.co/spaces/alexnasa/Wan2.2-Animate-ZEROGPU/tree/main/wan)
  - いずれもアニメ専用ではない
- FramePack の RunPod 向けガイドもある — [RunPod FramePack](https://www.runpod.io/articles/guides/framepack-runpod)

### Inferences
- 個人で始めるなら、最小構成は RTX 3060 12GB〜4070 クラスで GGUF＋4ステップLoRA＋480p。実用的な目安は RTX 4090/5090 の24〜32GB。
- 720p で量産するなら、RunPod の H100 か Comfy Cloud が現実的。お試しなら HF ZeroGPU の無料Spaces が使える（数秒の動画まで）。

### Gaps
- Google Colab で Wan 2.2 や AniSora を動かす2026年時点の最新事情（無料T4で動くか、Pro の料金など）は確認できなかった。
- 同じ条件でそろえた生成時間のベンチマーク（例: 4090、Wan2.2 14B、4ステップ、480p、81フレームで何秒か）は一次資料で取れなかった。

## 4. ライセンス（商用利用の可否）

### Takeaway
Apache 2.0 で商用利用しやすいのは Wan 2.1/2.2（Animate、Animate-2 を含む）、AniSora V2/V3、Mochi、CogVideoX-2B、ToonCrafter、LightX2V。それ以外は条件付き:
- LTX-2.x: 年間売上1000万ドル未満は無料、それ以上は有償契約
- HunyuanVideo 1.5: EU・英国・韓国を除外
- MiniMax H3: 米国・EU・英国・韓国を除外との報道
- CogVideoX-5B: 独自ライセンス
- Civitai の LoRA: LoRA ごとに個別のライセンス

### Cited Findings
- Wan2.2 は Apache 2.0、生成物への権利を主張しない — [Wan2.2 GitHub](https://github.com/Wan-Video/Wan2.2)
- Wan-Animate-2 は Apache-2.0 — [Wan-Animate-2 GitHub](https://github.com/Wan-Video/Wan-Animate-2)
- AniSora V2 / V3 は Apache 2.0。V3.1 / V3.2 / AnyMask は README にライセンスの個別記載なし（リポジトリ自体は Apache-2.0） — [Index-anisora GitHub](https://github.com/bilibili/Index-anisora)
- LTX-2.x Community License:
  - 年間売上1000万ドル未満の組織は商用無料、それ以上は有償契約。OSI の定義には該当しない
  - 売上は子会社などを含むエンティティ全体で数える
  - ファインチューンを譲渡するには有償ライセンスが必要な場合がある
  — [LTX-2 LICENSE-2_x](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2_x)、[VP Land](https://www.vp-land.com/stories/lightricks-releases-ltx-2-5-open-weights-for-custom-lora-training-free-under-10m-in-revenu)、[digitalapplied](https://www.digitalapplied.com/blog/open-weight-model-licence-audit-2026)
- HunyuanVideo 1.5 は Tencent Hunyuan Community License。地域は「EU、英国、韓国を除く全世界」。月間アクティブユーザー1億超の組織は別途許諾が必要。HF では EU からの利用を不可にするゲート付き — [HF README](https://huggingface.co/tencent/HunyuanVideo-1.5/blob/main/README.md)、[AlphaSignal](https://alphasignal.ai/news/tencent-s-hunyuanvideo-1-5-shrinks-open-video-ai-to-fit-14-gb-gpus?lid=8BGOljkLWmnQCRAV)
- MiniMax H3 Community License は OSI 準拠ではない。米国・EU・英国・韓国を除外との報道あり（要原文確認） — [NYU Shanghai RITS](https://rits.shanghai.nyu.edu/ai/minimax-ships-h3-weights-with-the-us-and-eu-excluded/)、[Atlas Cloud](https://www.atlascloud.ai/blog/guides/minimax-h3-open-source-weights)
- Mochi 1 は Apache 2.0。CogVideoX は 2B が Apache 2.0、5B は商用可だが用途制限つきの独自ライセンス（CogVideoX-1.5 を Apache 2.0 とする資料もある） — [forasoft](https://www.forasoft.com/learn/ai-for-video-engineering/articles-ai/self-hosting-hunyuanvideo-cogvideox-mochi-ltx)、[thundercompute](https://www.thundercompute.com/blog/best-open-source-ai-video-generation-models)
- SkyReels V3 R2V-14B は Skywork 独自ライセンス（未検証の単一ソース） — [videodubber.ai](https://videodubber.ai/blogs/best-opensource-ai-video-generator-2026/)
- ToonCrafter は Apache-2.0 だが、「研究目的で、商用製品ではない」と明記 — [ToonCrafter GitHub](https://github.com/Doubiiu/ToonCrafter)
- ComfyUI-Frame-Interpolation のリポジトリは MIT。ただし個々のVFIモデルのライセンスには触れていない — [Fannovel16](https://github.com/Fannovel16/ComfyUI-Frame-Interpolation)
- LightX2V は Apache-2.0 — [LightX2V](https://github.com/ModelTC/LightX2V)

### Inferences
- 日本の個人や法人がアニメ動画を商用で出すなら、Wan 2.2 / AniSora は比較的安全。HunyuanVideo 1.5 と MiniMax H3 は地域条項（日本は除外されていないと読めるが要確認）と配布条件を必ず原文で確認する必要がある。
- 既存作品の画風LoRA（ジブリ風、グレンラガン風など）は、モデル本体のライセンスとは別に、著作権・パブリシティ上のリスクがある。

### Gaps
- SkyReels V2、FramePack（HunyuanVideoベースなので Tencent ライセンスを継承する可能性）、LTX-Video 0.9.x のライセンスは一次資料で確認できなかった。
- GIMM-VFI、SeedVR2、GMFSS の個別ライセンスは未確認。
- Topaz Video AI の2026年の価格とライセンスは調べられなかった。

## 5. アニメ特有のテクニック（補間、24fps/コマ打ち、線画の安定、アップスケール）

### Takeaway
仕上げの定番は「SeedVR2（復元・超解像）＋RIFE/GMFSS（補間）」。アニメ専用の補間モデルとして GMFSS Fortuna が挙げられる。一方で、アニメらしさを出すにはヌルヌル補間とは逆に、12fps の「2コマ打ち」に間引いてチラつきを隠す手法も紹介されている。線画のちらつきは、短いチャンクに分けて処理し、軽いデフリッカーをかけることで対処するのが一般的。

### Cited Findings
- **ComfyUI-Frame-Interpolation**:
  - 対応モデル: RIFE 4.0〜4.9、GMFSS Fortuna、FILM、AMT、IFRNet、IFUnet、M2M、Sepconv、STMFNet、FLAVR、ATM-VFI、MoMo
  - アニメ専用と明記されているのは GMFSS Fortuna（"Dedicated for Anime Video Frame Interpolation"）のみ
  - GIMM-VFI は収録されていない
  - OOM 対策は clear_cache_after_n_frames を下げること
  — [Fannovel16/ComfyUI-Frame-Interpolation](https://github.com/Fannovel16/ComfyUI-Frame-Interpolation)
- GIMM-VFI は別のノードパックで、既定は RIFE を推奨 — [skills-hub（第三者）](https://skills-hub.ai/skills/comfyui-mcp-video-upscale)
- **SeedVR2**:
  - 公式の ComfyUI ラッパー（ComfyUI-SeedVR2_VideoUpscaler）がある。Comfy 公式にも SeedVR2 の動画/画像アップスケールのワークフローがある
  - VRAM の目安: 8GB以下なら 3B GGUF＋Block Swap、24GB以上なら 7B fp16
  — [Comfy workflow](https://comfy.org/workflows/utility_seedvr2_video_upscale-aac8b0d80e73/)、[ComfyUI MCP blog](https://comfyui-mcp.artokun.io/docs/blog/video-upscale-comfyui)、[seedvr2.net](https://seedvr2.net/blog/tutorials/seedvr2-one-step-complete-guide-comfyui-2026)
- 処理順はガイドによって異なる。「先に SeedVR2 で超解像してから RIFE で補間」とするもの（[ComfyUI MCP blog](https://comfyui-mcp.artokun.io/docs/blog/video-upscale-comfyui)）と、「30→60fps なら先に補間、次に超解像」とするもの（[seedvr2.net](https://seedvr2.net/blog/tutorials/seedvr2-one-step-complete-guide-comfyui-2026)）があり、どちらが良いかは未確定。補間倍率は RIFE で2〜4倍、動きの大きい箇所は FILM が推奨されている。
- RIFE は ComfyUI 0.26 以降で組み込みになったとの記載がある（第三者情報） — [ComfyUI MCP blog](https://comfyui-mcp.artokun.io/docs/blog/video-upscale-comfyui)
- 2コマ打ち（on twos）: 12〜15fps で抽出すると、ジッターが多い中割りフレームを飛ばせる。I2V は入力画像がアンカーになるのでドリフトも減る — [loopsprite](https://loopsprite.com/extract/guide-fix-ai-video-flicker)
- 30fps 出力は12でも8でも割り切れないので、先に24fpsへコンフォームしてからホールドをかける（単一ベンダーの主張） — [screenweaver.ai](https://www.screenweaver.ai/blog/best-ai-video-model-anime)
- 線画のちらつき対策: 短いチャンクで処理する、時間的一貫性の設定を上げる、軽いデフリッカーをかける。細い線や細かい模様は速い動きで特にちらつきやすい — [domer.io](https://domer.io/blog/turn-regular-video-into-anime-style-with-ai)
- プロンプトでコマ打ちを指定する例: "animated on twos at 12 frames per second"。止め絵でも瞬き、呼吸、髪の揺れなど小さな動きを残す — [flick.art](https://flick.art/blog/cel-shading)
- AniSora V3 は「超低解像度からの超解像」を機能として持つ — [Index-anisora GitHub](https://github.com/bilibili/Index-anisora)
- LTX-2.5 は 24fps がデフォルトで、×2 の Detailing IC-LoRA（ピクセル空間の超解像）を持つ — [LTX-2 GitHub](https://github.com/Lightricks/LTX-2)
- Wan 2.2 は実写寄りに流れやすいので、アニメ調を保つためにアニメLoRAを使う — [Civitai Anime Style I2V](https://civitai.com/models/2222779/anime-style-wan-22-i2v)

### Inferences
- 「アニメらしさ」には2方向ある。滑らかさを狙う 16fps→32/60fps の補間（RIFE/GMFSS）と、作画感を狙う 24fps 基準の2コマ・3コマ打ち（12/8fps 相当のホールド）。作品の狙いに応じて選ぶのが良い。Wan の出力は 16fps が多いが、これは本調査の資料では確認していない。
- 線画を安定させるには、I2V で入力キーフレームを高品質にする、動きを1〜2要素に絞る、アニメLoRA を使う、最後に SeedVR2 で整える、という組み合わせが現実的。

### Gaps
- Topaz Video AI（Apollo/Chronos、アニメ向けプリセット）の2026年の情報は取得できなかった。
- Real-ESRGAN anime や APISR などアニメ専用の超解像と SeedVR2 を比べた資料は見つからなかった。
- Wan 2.2 の標準出力fps（16fps/24fps）を公式資料で確認できていない。
- GIMM-VFI と GMFSS をアニメで比較した資料は見つからなかった。
