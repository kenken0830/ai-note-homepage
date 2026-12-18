# AIアニメ動画の商用利用・著作権・プラットフォーム規約（日本中心、2026-12-18時点）

> 注意: 法的助言ではない。規約・法解釈は頻繁に変わり、裁判例も少ない。
> 調査上の制約: このセッションでは kling.ai / techcrunch.com / support.google.com などへの直接取得（WebFetch）がネットワーク制限で失敗した。そのため多くの記述は検索結果の要約と二次資料（ブログ、ニュース）に基づく。公開・収益化の前に各公式ページの原文を必ず確認すること。各項目に日付を付けた。

## 1. 主要な動画AIサービスの規約（商用利用・出力の権利・無料/有料の差・透かし）

### Takeaway
多くのサービスに共通する傾向として、無料プランは商用不可か制限付き、有料プランは商用可、出力の権利はユーザーに帰属（またはサービスが主張しない）、ただしサービス側に広い利用ライセンスが付く、という形が多い。ただし「規約で商用可」と「著作権がある・他人の権利を侵害しない」は別問題で、透かしを消しても利用条件は変わらない。

### Cited Findings
- **Kling（快手/Kuaishou）**: 公式ユーザーポリシーの最終更新日は 2026/04/21。原文は取得できなかった — [Kling User Policy](https://kling.ai/docs/user-policy)
  - 二次資料によれば、無料/非会員の出力は Kling の書面許可がない限り商用利用不可。有料会員は商用可だが「Kling AIと競合する製品・サービスの開発」は除外 — [glbgpt](https://www.glbgpt.com/hub/can-i-use-kling-ai-for-commercial-use/), [HackerNoon](https://hackernoon.com/can-you-use-ai-generated-video-commercially-heres-the-checklist-tool-by-tool), [wavespeed](https://wavespeed.ai/blog/commercial-compliance/is-kling-seedance-output-safe-for-commercial-use/)
  - 無料の出力には目に見えるロゴ透かしが入る。透かしを外せるのは Standard プラン以上とされるが、どのプランからかは資料によって違う — [photutorial](https://photutorial.com/kling-ai-review/), [licenseorg](https://licenseorg.com/blog/ai-video-licensing-2026)
  - ユーザーは Kling/快手に対して「全世界・非独占・無償・サブライセンス可能」なコンテンツ利用ライセンスを与えるとされる — [conductatlas](https://conductatlas.com/platform/kling-ai/kling-ai-terms-of-service/kling-ai-broad-license-to-use-content/)
  - 矛盾: 「Klingの規約は商用利用を制限していない」とする資料もある — [milvus](https://milvus.io/ai-quick-reference/can-kling-ai-be-used-commercially)
  - API経由の出力は、ルート・モデル版・提供者の規約によって扱いが変わる — [wavespeed](https://wavespeed.ai/blog/video-model-access/can-i-use-kling-ai-api-for-commercial-projects/)
- **Sora（OpenAI）**: Sora 2 の出力は OpenAI の規約上ユーザーに帰属すると読まれている。出力には C2PA メタデータが付き、無料枠では目に見える透かしが入ると報じられている — [licenseorg](https://licenseorg.com/blog/ai-video-licensing-2026), [genra.ai](https://genra.ai/blog/sora2-runway-gen4-veo3-ai-video-licensing-guide), [OpenAI community](https://community.openai.com/t/sora-license-for-commercial-use/1088034)
  - 2025年10月初め、Sam Altman 氏が「権利者がキャラクターの使われ方をより細かく管理できる」変更を発表した — [Express Tribune](https://tribune.com.pk/story/2572738/japanese-government-urges-openai-to-prevent-copyright-violations-in-sora-2-video-generator?amp=1)
- **Veo（Google）**: Google は生成物の所有権を主張しないとされる。ただしプレビュー（Pre-GA）段階の製品は、支払いの有無に関係なく Pre-GA 規約で商用利用が禁止される。Veo 3 がプレビュー中だった時期の注意点（2025年時点の情報）。出力には目に見えない透かし SynthID が入る（C2PA ではない）— [genra.ai](https://genra.ai/blog/sora2-runway-gen4-veo3-ai-video-licensing-guide), [vorplabs](https://vorplabs.com/models/media-rights)
- **Runway**: 標準規約は、規約遵守を条件に出力の商用利用を制限していない。無料を含む全プランで商用可とするガイドもある — [vorplabs](https://vorplabs.com/models/media-rights), [licenseorg](https://licenseorg.com/blog/ai-commercial-use-guide-2026)
- **Midjourney**: 有料プランは商用可、無料枠は商用不可とされる。C2PA に対応しておらず、目に見えない透かしも公には知られていない — [licenseorg](https://licenseorg.com/blog/ai-commercial-use-guide-2026), [vorplabs](https://vorplabs.com/models/media-rights)
- **Dreamina / Seedance（ByteDance・CapCut系）**: Dreamina 利用規約の最終更新は 2026-01-22（米国ユーザー向け）— [Dreamina ToS](https://dreamina.capcut.com/clause/dreamina-terms-of-service?lang=en)
  - CapCut フォーラムの非公式回答によれば、標準では「私的・非商用利用」 — [capeditcut forum](https://www.capeditcut.com/community/capcut/image-commercial-license/)
  - 公式セーフティガイドでは、ダウンロード後に他のプラットフォームで共有すると見える透かしが入るとされる — [Dreamina User Safety Guide](https://dreamina.capcut.com/clause/dreamina-user-safety-guide)
  - CapCut 自身のガイドは「規約上使える」ことと「著作権を持つ」ことは別だと明記している — [CapCut guide](https://www.capcut.com/create/seedance-2-0-mini-commercial-use-rights)
- **Hailuo（MiniMax）**: 2025年9月、Disney・Universal・Warner Bros. Discovery が米カリフォルニア中部地区連邦地裁に MiniMax を提訴した — [Axios](https://www.axios.com/2025/09/16/disney-nbcu-wbd-sue-minimax)
  - 2026年5月、裁判官は棄却申立てを退け、直接侵害・二次侵害の主張に一応の理由があると判断した — [Bloomberg Law](https://news.bloomberglaw.com/ip-law/disneys-copyright-suit-against-chinese-ai-developer-advances)
  - MiniMax は新しい動画モデルについて、著作権紛争を理由に海外からのアクセスを制限したと報じられている（詳細は未確認）— [SCMP](https://www.scmp.com/tech/tech-trends/article/3362951/chinas-minimax-curbs-overseas-access-new-ai-video-model-over-copyright-disputes)
- **透かし・来歴情報**: C2PA はファイル形式が保たれていれば残るが、再エンコードやツールで剥がれうる。SynthID は形式が変わっても残りやすい — [aivideobootcamp](https://aivideobootcamp.com/blog/ai-disclosure-compliance-2026-c2pa-eu-ai-act/), [vorplabs](https://vorplabs.com/models/media-rights)
  - EU AI Act 第50条（AI生成物の表示義務）は 2026-08-02 から適用 — [aivideobootcamp](https://aivideobootcamp.com/blog/ai-disclosure-compliance-2026-c2pa-eu-ai-act/)
- 透かしを除去してもライセンスは変わらない — [glbgpt](https://www.glbgpt.com/hub/can-i-use-kling-ai-for-commercial-use/), [capeditcut forum](https://www.capeditcut.com/community/capcut/image-commercial-license/)

### Inferences
- 収益化（YouTube広告、note有料記事、案件）を前提にするなら、有料プランで生成したものだけを使い、生成した日の規約をスクリーンショットなどで保存しておくのが現実的。
- 中国系サービス（Kling、Hailuo、Seedance）は、サービス側に広い利用ライセンスが付く。また米国での訴訟や日本政府の要請を受けて仕様が急に変わるリスク（有名キャラの生成ブロックなど）がある。

### Gaps
- Vidu（生数科技/Shengshu）の商用条件は信頼できる資料が見つからなかった。
- Kling・Sora・Dreamina・Hailuo の規約原文（2026年12月時点の条項番号と文言）は直接確認できていない。
- Google Veo が 2026年12月時点で GA かプレビューかは未確認。Gemini/Flow 経由で利用した場合の商用条件も未確認。

## 2. オープンモデル・アニメ系ベースモデル/LoRAのライセンス

### Takeaway
動画系では Wan 2.2 が Apache 2.0 で最も扱いやすい。HunyuanVideo は EU・英国・韓国が利用地域から除外されている（日本は除外対象外）。LTX-2 は年間売上1,000万ドル以上の企業には有償ライセンスが必要。アニメ画像系は、Animagine XL 4.0（RAIL++-M）は条件付きで商用可。NoobAI 系はモデルカードで商用を禁止しており、Illustrious は商用を「推奨しない」としている。

### Cited Findings
- **Wan 2.2（Alibaba）**: Apache 2.0 で売上条件なし。Alibaba は生成物の権利を主張しない。オープンウェイトの公開は 2.2 までで、2.5 以降（2.7を含む）は API 専用 — [InVideo license matrix (2026-08)](https://invideo.io/blog/open-source-image-models-licenses/), [magichour](https://magichour.ai/blog/ltx-2-3-vs-wan-2-2)
- **HunyuanVideo（Tencent）**: Tencent Hunyuan Community License の利用地域（Territory）は「全世界から EU・英国・韓国を除く」。2024年12月の当初版は EU のみ除外で、後に英国と韓国が追加された。除外地域では、モデルと出力の使用・複製・改変・配布・表示ができない。HunyuanVideo-1.5 も同じライセンス — [HF commit](https://huggingface.co/tencent/HunyuanVideo/commit/a4ed25a99d7eb9cf21e12f5fd8052d266f2105fc), [DeepWiki](https://deepwiki.com/Tencent/HunyuanVideo/5-license-and-legal), [ChatForest](https://chatforest.com/reviews/hunyuanvideo-tencent-open-source-video-generation/)
- **LTX-2 / LTX-2.3（Lightricks）**: Apache 2.0 ではなく独自のコミュニティライセンス。年間売上1,000万ドル以上の事業者（関連会社を合算）は有償の商用ライセンスが必要で、ないまま商用利用すると重大な違反になる。発表では ARR（年間経常収益）基準と書かれ、ライセンス本文では annual revenues 基準と書かれている — [HF LTX-2.3 LICENSE](https://huggingface.co/Lightricks/LTX-2.3/blob/main/LICENSE), [scancode](https://scancode-licensedb.aboutcode.org/ltx-2-cla-2026.LICENSE), [NYU Shanghai RITS](https://rits.shanghai.nyu.edu/ai/ltx-2-5-adds-native-multi-shot-video-and-a-diffusion-decoder/)
  - 「1,000万ドル未満なら Apache 2.0」とする表は誤り — [wavespeed](https://wavespeed.ai/blog/posts/blog-ltx-2-license-commercial-use)
- **Illustrious XL（OnomaAI）**: Fair AI Public License で公開。収益化やクローズドソースでの利用は「推奨しない（discourage）」とされているが、全面禁止ではない — [HF Illustrious-xl-early-release-v0](https://huggingface.co/OnomaAIResearch/Illustrious-xl-early-release-v0)
- **NoobAI XL（Laxhar）**: モデルカードは、モデル・派生モデル・生成物の収益化を含むあらゆる商用化を禁止し、派生物のオープンソース化を求めている — [HF noobai-XL-0.75 README](https://huggingface.co/Laxhar/noobai-XL-0.75/blob/main/README.md?code=true), [HF noobai-XL-1.0](https://huggingface.co/Laxhar/noobai-XL-1.0)
  - コミュニティの分析では、これらの追加制限は元の Fair AI Public License と矛盾し、強制できない可能性があるとされる。ただし法的判断ではない — [Civitai "What the license"](https://civitai.com/articles/18619)
- **Animagine XL 4.0（Cagliostro Lab）**: Stability AI の CreativeML Open RAIL++-M を「改変・追加制限なし」で採用。商用・改変・配布は可能で、ライセンス同梱・変更点の明記・使用制限（Use-based restrictions）の遵守が条件 — [HF cagliostrolab/animagine-xl-4.0](https://huggingface.co/cagliostrolab/animagine-xl-4.0), [Replicate readme](https://replicate.com/aisha-ai-official/animagine-xl-4.0/readme)

### Inferences
- 日本在住なら HunyuanVideo の地域制限には直接当たらない。ただし EU・英国・韓国の視聴者に配信する場合に「表示（display）」の制限が及ぶかは不明確。
- Illustrious や NoobAI 系をベースにしたマージモデルや LoRA は、さらに Civitai などで個別ライセンス（商用不可フラグなど）が重なる。商用に使うなら、ベースモデルから LoRA まで連鎖して確認する必要がある。
- 商用利用で最も安全なのは「Wan 2.2（Apache）＋ 規約で商用可の有料クラウドサービス」。それでも出力が既存IPに似ていれば別の問題（第3節）になる。

### Gaps
- Fair AI Public License 1.0-SD の正式な文言（商用条項）と、Illustrious の後続版（v1.0〜v2系）のライセンス変更は未確認。
- 個々の LoRA（キャラクターLoRA・画風LoRA）のライセンス慣行は調べていない。

## 3. 日本の著作権法の扱い（30条の4、類似性・依拠性、文化庁の考え方、2025〜2026年の動き）

### Takeaway
日本では学習段階は著作権法30条の4で広く許容されるが、生成・利用の段階では通常の侵害判断（類似性＋依拠性）がそのまま適用される。既存キャラクターに似た動画を公開・販売すれば侵害になりうる。2025年には生成AIによるキャラクターポスターの販売で書類送検の実例がある。2025年10月の Sora 2、2026年2月の Seedance 2.0 では、政府と業界団体が海外のAI事業者に対応を求めた。

### Cited Findings
- 文化庁「AIと著作権について」のページに「AIと著作権に関する考え方について」（2024年3月）と「AIと著作権に関するチェックリスト＆ガイダンス」（2024-07-31）が掲載されている。チェックリストは「AI開発・提供・利用者向けチェックリスト」と「権利者のためのガイダンス」の2部構成 — [文化庁](https://www.bunka.go.jp/seisaku/chosakuken/aiandcopyright.html), [カレントアウェアネス](https://current.ndl.go.jp/car/224456)
  - 2025〜2026年の改訂版は検索では見つからなかった — 同上
- 文化庁の見解: AIが自律的に生成したものは著作物にならない。人が道具として創作的に関与した部分は著作物と認められうる — [東大 吉田塁 資料（2026年4月）](https://genai.t.u-tokyo.ac.jp/assets/materials/01_03_生成AIの注意点・リスク_03_生成AIと著作権.pdf)
- 依拠性は、生成過程がブラックボックスであることから論点が難しい（学術論文）— [京都大学リポジトリ 愛知靖之](https://repository.kulib.kyoto-u.ac.jp/dspace/bitstream/2433/291041/1/BD08489635_409_427.pdf)
- **摘発事例**
  - 2025年1月: 神奈川県警大船署が、生成AIで作った「ヱヴァンゲリヲン新劇場版」などのキャラクターのポスターを販売した男性2人を著作権法違反の疑いで書類送検した。画像生成AIによる同法違反の摘発は県内初 — [神奈川新聞](https://www.kanaloco.jp/news/social/case/article-1142687.html), [SoraNews24](https://soranews24.com/2025/01/27/sexy-ai-generated-evangelion-yu-gi-oh-art-sales-lead-to-copyright-infringement-charges-in-japan/)
  - 2025-11-20: 千葉で、生成AIで作った画像を無断で複製して書籍の表紙に使った男性が書類送検された。AI生成画像に著作物性を認めた摘発は全国初とみられる（Stable Diffusion で多数のプロンプト調整をした画像）— [OECD AI Incidents](https://oecd.ai/en/incidents/2025-11-20-8eef), [innovatopia](https://innovatopia.jp/?p=72132)
- **Sora 2 問題（2025年10月）**
  - 2025-10-10: 城内実大臣（知的財産戦略担当）が記者会見で適切に対応すると表明。知的財産戦略推進事務局が OpenAI にオンラインで改善を要請した — [PC Watch](https://pc.watch.impress.co.jp/docs/news/2054385.html), [GIGAZINE](https://gigazine.net/news/20251016-japan-gov-openai-sora-2), [EU IP Helpdesk](https://intellectual-property-helpdesk.ec.europa.eu/news-events/news/japanese-government-requests-openai-avoid-copyright-infringement-sora-2-us-federal-judge-dismisses-2025-10-23_en)
  - 平将明デジタル大臣は、改善がなければ「AI推進法」に基づく措置を示唆した。ただし同法には罰則がない — [Express Tribune](https://tribune.com.pk/story/2572738/japanese-government-urges-openai-to-prevent-copyright-violations-in-sora-2-video-generator?amp=1)
  - 2025-10-27: CODA（スタジオジブリ、スクウェア・エニックス、バンダイナムコ、アニプレックスなどが加盟）が OpenAI に要望書を提出し、無許諾の学習をしないことと出力に関する申し立てへの対応を求めた。「日本の制度では原則として事前許諾が必要で、事後の異議（オプトアウト）で侵害責任を免れる仕組みはない」と主張し、Sora 2 の出力の多くが日本のコンテンツに酷似していると指摘した — [CODA公式](https://coda-cj.jp/en/news/817/), [Internet Watch](https://internet.watch.impress.co.jp/docs/news/2058695.html), [AUTOMATON](https://automaton-media.com/en/news/sonys-aniplex-bandai-namco-and-other-japanese-publishers-demand-end-to-unauthorized-training-of-openais-sora2-through-coda/)
- **Seedance 2.0 問題（2026年2月）**
  - 2026-02-13: 小野田紀美大臣が「既存の著作物の無断利用は看過できない」と発言。人気アニメキャラクターの動画が拡散したことを受け、内閣府が調査を始めた — [Adnkronos](https://english.adnkronos.com/2026/02/13/japan-minister-onoda-raps-bytedances-new-ai-video-model/)
  - 2026-02-24: 政府は事業者に是正を要請し、利用者にも損害賠償などの責任を負いうると注意喚起した — [animenew](https://animenew.com.br/en/bytedance-blocks-plagiarism-of-anime-seedance/)
  - 2026-02-26: ByteDance Japan がリスク抑制のためのサービス調整を発表。NAFCA（日本アニメフィルム文化連盟）の要求を受け、有名キャラクターの生成をブロックしたと報じられている。Disney、Paramount なども警告書を送った — [animenew](https://animenew.com.br/en/bytedance-blocks-plagiarism-of-anime-seedance/), [NBC News](https://www.nbcnews.com/tech/tech-news/seedance-2-bytedance-copyright-infringement-concerns-hollywood-rcna259173), [TechCrunch](https://techcrunch.com/2026/02/15/hollywood-isnt-happy-about-the-new-seedance-2-0-video-generator/)
- **政府支援のアニメ動画AI「AnimeGen」の炎上（2026年7月）**: 学習データにジブリ・京アニ・エヴァ・新海誠作品が含まれているのではないかとの指摘が出た — [hashout](https://hashout.jp/ai/3481/)

### Inferences
- 政府は「利用者も責任を負いうる」と明言している（2026年2月）。生成AIサービス側がブロックしていない場合でも、既存キャラクターに似た出力を公開・販売した責任は投稿者に及びうる。
- 画風（スタジオ風・作家風）そのものは、一般論として著作権で保護されないとされる。ただし特定作品の表現に似れば侵害になりうるうえ、炎上リスクは別に大きい（第6節）。

### Gaps
- 文化庁「考え方」の具体的な文言（30条の4ただし書の「著作権者の利益を不当に害する場合」、特定作家の作品を集中学習させた LoRA の扱いなど）は原文で確認できていない。要原文確認。
- 2026年12月時点で、日本の民事訴訟でAI生成物の類似性・依拠性が判断された判決は見つからなかった。
- Seedance に対する内閣府調査の結論、OpenAI の CODA への正式回答は未確認。

## 4. 既存IP・特定スタジオ/作家の画風・実在声優の声を使うリスク

### Takeaway
既存アニメのキャラクターを生成して公開・販売するのは、日本で書類送検の実例がある最大のリスク。声優の声の無断生成・利用は、法律上はパブリシティ権（判例法）に頼る部分が大きい。2026年10月に日俳連が全22条のガイドラインを出し、業界の拒否姿勢が明確になった。

### Cited Findings
- 既存キャラクターのAIポスター販売で書類送検（2025年1月、神奈川）— [神奈川新聞](https://www.kanaloco.jp/news/social/case/article-1142687.html)
- 米国では Disney などが「Hailuo が自社キャラクターのほぼ完全な似姿を生成できる」ことを根拠に MiniMax を提訴し、2026年5月に審理続行が決まった — [Bloomberg Law](https://news.bloomberglaw.com/ip-law/disneys-copyright-suit-against-chinese-ai-developer-advances), [IPWatchdog](https://ipwatchdog.com/2025/09/22/disney-and-others-allege-chinese-ai-companys-copyright-infringement-is-willful-and-brazen/)
- **声優の声**
  - 日本俳優連合（日俳連）が 2026-10-15 に「音声に関する生成AI利用ガイドライン」（全22条）を公表した。柱は事前同意・適正な対価・データのコントロール。学習・音声生成・作品での利用の各段階で本人の書面同意を求め、違反した事業者には売上相当額を「特別損害賠償金」とする規定がある — [ben54](https://www.ben54.jp/news/4020), [KAI-YOU](https://kai-you.net/article/96835)
  - マネ協・声事協も賛同。業界の自主指針であり、法制化を働きかける方針 — [ben54](https://www.ben54.jp/news/4020)
  - 声はパブリシティ権で保護されるとされるが、パブリシティ権は法律ではなく判例で形成されたもので、訴訟には時間と費用がかかる。AIによる声の利用を直接規律する国内法はまだない — [弁護士ドットコム](https://bengo4.com/c_23/n_21058), [imidas](https://imidas.jp/insight/l-40-316-26-12-g1019/)
  - 法務省資料: 特定声優の無断学習モデルの拡散は、プラットフォームが止めなければ対処が難しいとの指摘 — [法務省資料](https://www.moj.go.jp/content/001463284.pdf)
  - ドラゴンボールの声優が無断生成AIに「怒り」を表明した — [ben54](https://www.ben54.jp/news/4020)
- YouTube の「肖像（likeness）申し立て」では、本人や代理人が、顔や声に一致するAI改変・生成コンテンツの削除（ブロック）を求められる。AI表示ラベルを付けても肖像の使用許可にはならない — [YouTube Help: likeness claims](https://support.google.com/youtube/answer/17133929)

### Inferences
- 「〇〇（実在声優）の声で喋るオリジナルキャラ」も、法的にも評判上も高リスク。声は商用TTSの規約で許可されたボイスか、自分・許諾を得た人の声に限るのが無難。
- 二次創作的なファン動画は、権利者のガイドライン（公式の二次創作ガイドライン）がAI生成を除外していることがある。作品ごとに確認が必要（具体的な例は未調査）。

### Gaps
- 日俳連ガイドラインの原文は未確認。
- 画風模倣（「ジブリ風」）が不正競争防止法や商標の観点で問題になった日本の事例は見つからなかった。

## 5. プラットフォーム規約（YouTube・X・TikTok・note、C2PA/SynthID）

### Takeaway
YouTube はAIの使用自体を収益化から除外しない。ただし「量産型・反復的（inauthentic content）」は収益化不可で、2026年7月の明確化でさらに具体的に示された。リアルな合成コンテンツには開示が必要。明らかに非現実的なアニメは原則として開示不要とされるが、実在人物の声や顔を使えば別。TikTok は C2PA メタデータを読んで自動でAIラベルを付ける。

### Cited Findings
- **YouTube の収益化**
  - 2025-07-15: YPP の「repetitious content」が「inauthentic content」に改称された。YouTube は新方針ではなく明確化だと説明し、AIを使ったチャンネルも独自の価値があれば収益化の対象になるとした — [ghacks](https://www.ghacks.net/2025/07/15/youtube-wont-allow-inauthentic-videos-to-be-monetized-no-more-ai-trash/), [Social Media Today](https://www.socialmediatoday.com/news/youtube-clarifies-monetization-update-inauthentic-repeated-content/752892/), [Plagiarism Today](https://www.plagiarismtoday.com/2025/07/08/youtube-targets-inauthentic-content/)
  - 2026年7月: 収益化できない inauthentic content を3類型に整理した。(1) 汎用的・反復的なコンテンツ、(2) 不満足・不快なコンテンツ、(3) センシティブな話題に関するAIペルソナ。これも新方針ではないとされる — [Tubefilter (2026-07-13)](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/), [TechCrunch (2026-07-20)](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/), [Engadget](https://engadget.com/2226445/youtube-explains-ai-slop-policy-why-some-creators-wont-get-paid/)
- **YouTube のAI開示**
  - リアルに改変・生成されたコンテンツは、アップロード時に「改変されたコンテンツ（Altered content）」で開示が必要。軽微な編集や明らかに非現実的なコンテンツは開示不要。開示しても視聴者層の制限や収益化への影響はない。誤解を招くおそれがあれば、YouTube が独自にラベルを付けることがある — [YouTube Help 14328491](https://support.google.com/youtube/answer/14328491), [YouTube Blog](https://blog.youtube/news-and-events/disclosing-ai-generated-content)
  - 「How this content was made」の表示 — [YouTube Help 15447836](https://support.google.com/youtube/answer/15447836?hl=en)
  - C2PA と SynthID を使った自動検出・ラベル付けの改善 — [YouTube Blog: Improving AI labels](https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators/), [Bitdefender要約](https://www.bitdefender.com/en-au/blog/hotforsecurity/deepfake-youtube-ai)
- **TikTok**（2024年5月の情報）: 他プラットフォームで作られ、C2PA の Content Credentials を持つ画像・動画に自動でAIラベルを付ける（音声は後日対応）。リアルなAIコンテンツには、それ以前からクリエイターによるラベル付けが義務。メタデータがない場合は自動ラベルが付かない — [TikTok Newsroom](https://newsroom.tiktok.com/advancing-ai-transparency-and-literacy), [MediaPost](https://www.mediapost.com/publications/article/395950/tiktok-to-label-ai-content-using-external-metadata.html), [MacRumors](https://macrumors.com/2024/05/10/tiktok-label-ai-generated-content)
- **C2PA と SynthID**: Sora は C2PA を付与し、Veo は SynthID を付与する。Midjourney はどちらも付与しない — [vorplabs](https://vorplabs.com/models/media-rights), [sentisight](https://www.sentisight.ai/hidden-watermarks-in-generative-ai-models/)

### Inferences
- 同じテンプレートで量産する「AIアニメのショート動画チャンネル」は、YouTube の inauthentic 判定で YPP 不適格になるリスクが高い。脚本・編集・解説など、人の独自の付加価値を明確にするのが収益化の要件に近い。
- アニメ調で明らかに非現実的なら YouTube の開示義務は原則かからないと読める。ただし実在声優の声・実在人物・ニュース風の演出は開示対象になりうる。自主的に「AI生成」と明記するほうが評判リスクも下げる。

### Gaps
- X（旧Twitter）の合成・操作メディアポリシーと、Grok Imagine 生成物の扱いの最新版は資料が取れなかった。
- note の生成AIに関する規約・ガイドライン（AI学習へのオプトアウト設定、AI生成物の販売ルール）は今回の検索では未確認。
- TikTok の2025〜2026年の更新（AIGC ラベルの義務化強化など）は未確認。

## 6. 日本のアニメ業界と世論のAIアニメへの反応（評判リスク）

### Takeaway
日本のアニメファン（特に海外ファン）の生成AIへの反発は2026年も強い。事前の告知なしにAIを使うと「発覚→謝罪→差し替え」になる実例がある。一方で、AIを使っていないのに「AI疑惑」で叩かれる魔女狩り的な炎上もある。透明性（事前の開示）が評判リスクを左右する。

### Cited Findings
- 2026年4月: 『本好きの下剋上』新シリーズの OP で、背景にAI生成が使われていたとファンが指摘し、主に海外ユーザーから批判が集まった。WIT STUDIO は 4月10日に、第1話 OP の一部カットの背景美術素材に生成AIを使っていたと発表し、第2話から差し替えた。外注先の関与疑惑は WIT STUDIO の声明で否定された — [innovatopia](https://innovatopia.jp/ai/ai-news/93939/), [週アス](https://weekly.ascii.jp/elem/000/004/394/4394356/)
- 2023年の Netflix『犬と少年』は、AI背景の使用を最初から公言した「実験」で、無告知だった2026年の事例と対比されている — [innovatopia](https://innovatopia.jp/ai/ai-news/93939/)
- 2026年7月: 政府支援のアニメ動画AI「AnimeGen」が、学習データへの疑念から3日間にわたり炎上した — [hashout](https://hashout.jp/ai/3481/)
- 2025年8月: アニメ『SEKIRO: NO DEFEAT』にAI疑惑が広がり、製作委員会と Qzil.la が「全編手描き、生成AIは一切不使用」と声明を出した — [GameBusiness.jp](https://www.gamebusiness.jp/article/2025/08/23/24918.html)
- 2024年: 『プリキュア』のイラストが事実無根の「AI疑惑」で炎上した。「生成AIキャンセルカルチャー」への批判もある — [現代ビジネス](https://gendai.media/articles/-/139152), [ITmedia（2024年4月）](https://www.itmedia.co.jp/aiplus/spv/2404/03/news042.html)
- ドラゴンボールの声優が、無断生成AIへの怒りを表明した — [ben54](https://www.ben54.jp/news/4020)
- 反AIの動き（「#NOMORE無断生成AI」など）がある — [pixiv百科事典「反AI」](https://dic.pixiv.net/a/%E5%8F%8DAI), [villagepump](https://scrapbox.io/villagepump/%23NOMORE%E7%84%A1%E6%96%AD%E7%94%9F%E6%88%90AI)

### Inferences
- 個人ブロガーやクリエイターの実務上の対策は次のとおり。(1) AI生成であることを冒頭・概要欄・サムネイルで明記する。(2) 既存作品名・スタジオ名・作家名を、プロンプト例やタイトルで「〇〇風」として打ち出さない。(3) 使ったツール・モデル・ライセンスを記事で開示する。(4) 実在声優の声は使わない。これらが法的リスクと評判リスクの両方を下げる。
- 「作り方」記事で既存キャラクターを生成例として載せると、記事そのものが侵害や炎上の火種になりうる。オリジナルキャラクターで解説するのが安全。

### Gaps
- 世論調査ベースの数値（日本人の何%がAIアニメに否定的か）は見つからなかった。
- 個人のAIアニメ投稿者が炎上・BANされた具体例は体系的には調べていない。
