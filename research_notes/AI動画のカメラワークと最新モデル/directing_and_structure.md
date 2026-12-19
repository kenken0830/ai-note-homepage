# AIアニメ／シネマ動画の「演出と構成」：企画から完成までの作り方（2026-12-19時点）

> 調査メモ（調査日: 2026-12-19）。
> **ネットワーク制約:** このセッションでは、本文を直接取得できたのは note.com（curl経由）だけでした。それ以外のサイト（krea.ai、albit.co.jp、claudecodehq.com、invideo.io、各ベンダーブログ、GitHub API、YouTube、X、Reddit）は取得がブロックされています。そのため、【検索要約】と付けた項目は、Web検索結果の要約に頼った二次情報です。本文で確認できていないので、レポートでは「〜とされる」などの表現にしてください。
> 本文まで読んで確認した note 記事には【本文確認】と付けています。
> ユーザーが挙げた YouTube 動画（https://www.youtube.com/watch?v=oa0sgHMUJGo ）は、ID検索でもタイトルや作者を特定できませんでした。YouTube の bot チェックは回避していません。詳しくは「Gaps」を参照してください。

## 1. 企画→脚本→絵コンテ→ショットリスト→キーフレーム→生成→編集の流れ（表の列、1分あたりのカット数、尺の目安）

### Takeaway
2025〜2026年の実例と手順書は、どれも同じ方向に収束しています。順番は「曲／脚本の秒数を確定 → 見せ場を先に決める → カット割り表（スプレッドシート）→ スタイルロック文とキャラクターシート → カットごとに静止画（キーフレーム）→ 動画化 → 人手で編集・検品」です。いきなり生成を始めると、ほぼ確実に途中で崩壊します。MVの実例では、平均すると約2〜3秒に1カットです。

### Cited Findings
- 【本文確認】KLING AIの先生ひこ（2026-03-12）の手順書は4フェーズ構成です。「Phase 1 概念設計（コンセプト、マスタープロンプト）→ Phase 2 設計図（タイムラインとカット割り。楽曲の秒数に合わせてカットを配分）→ Phase 3 画像生成（カットごとに完璧な1枚絵。ナノバナナプロ）→ Phase 4 動画生成（KLING）と CapCut での編集」。「Phase 3から始める人が多いですが、必ず途中で崩壊します」「AIは優秀なカメラマンですが、監督がいなければ一貫性のない映像のツギハギを量産するだけ」とも書いています。 — [note: KLING AIの先生ひこ](https://note.com/kling_ai_sensei/n/nda0f328b2af4)
- 【本文確認】同じ記事では、Googleスプレッドシートで制作を一元管理しています。シート構成は「①コンセプト ②マスタープロンプト ③タイムレコード ④カット割り ⑤スタイルロック ⑥カット生成プロンプト ⑦チェックリスト」です。 — [note: KLING AIの先生ひこ](https://note.com/kling_ai_sensei/n/nda0f328b2af4)
- 【本文確認】同じ記事のタイムレコード作成手順です。Google AI Studio に楽曲をアップロードし、「00:00 - 00:13（13秒）：前奏」の形式でセクションごとの秒数を出させます。出力は多少ずれるので、CapCut や Vrew の文字起こしで修正します。 — [note: KLING AIの先生ひこ](https://note.com/kling_ai_sensei/n/nda0f328b2af4)
- 【本文確認】同じ記事のカット数見積もりルールです。「基本単位：1カット = 3〜7秒」「サビ・大サビは短め（3〜4秒）を多めに」「前奏・間奏・アウトロは余白演出として長め（6〜7秒）でもよい」「Aメロ・Bメロは4〜5秒が基本」「最低ラインは40カット。素材は多めに」。KLINGの生成単位は「1カット5〜10秒が扱いやすい。最大15秒も可能だが、長くなるほど破綻しやすい」としています。 — [note: KLING AIの先生ひこ](https://note.com/kling_ai_sensei/n/nda0f328b2af4)
- 【本文確認】同じ記事のカット割り表の列は「| カット番号 | 時間 | 歌詞 | シーン概要 | カメラワーク | 感情 |」です。生成ルールは「意味ハメ（歌詞の意味をそのまま映像にする）は全体の30%以下」「残り70%は感情や風景による“余白”の演出」「カメラワークは毎カット変化をつける」「サビに向けて構図を左下→中央→右上と移動させる」。Phase 2 完了時点のチェックポイントは「カット割りシート（40〜50カット）」です。 — [note: KLING AIの先生ひこ](https://note.com/kling_ai_sensei/n/nda0f328b2af4)
- 【本文確認】雪と蒼士（2026-08-27）は「一本にするまでに必要だった7工程」をまとめています。①曲、正規歌詞、音源、参考資料を揃える ②歌詞の開始時刻と、歌声のない区間を確認 ③世界観、人物、衣装、色を決める ④先に3〜5個の見せ場と、最後まで取っておく象徴動作を決める ⑤編集Cut、生成Clip、Clip内Beatを分けて設計 ⑥最初の数本で一貫性を確認してから量産 ⑦完成後に切替、反復動作、長尺区間、リップシンクを検品。 — [note: 雪と蒼士](https://note.com/soshi_sub/n/n6d936c8d1f20)
- 【本文確認】雪と蒼士の重要な考え方は「編集Cut ≠ 生成Clip」です。同じ人物、衣装、場所で安定した瞬間があれば、1本の生成Clipから複数の編集Cutを切り出せます。一方、リップシンク、顔や手のアップ、場所の変更、クライマックスの動作は、独立した生成Clipにした方が安全です。約3分53秒のMV「Losing My Cool」は、100の編集Cutと38の生成Clipで設計されています。 — [note: 雪と蒼士](https://note.com/soshi_sub/n/n6d936c8d1f20)
- 【本文確認】お寿司職人（2025-11-04）の制作フローは「①楽曲・方向性の確認 ②キャラクターと世界観 ③歌詞テロップ ④キャラクターシート ⑤静止画生成 ⑥動画生成 ⑦人力で動画編集 ⑧⑤〜⑦を繰り返して完成」です。4分20秒・120カット（平均約2.2秒/カット）で、別の約30秒の映像は15カット（平均2秒/カット）でした。 — [note: お寿司職人](https://note.com/osushi_san/n/nc4bfe3d1518e)
- 【検索要約】英語圏のガイドでも、短編を「別々のクリップの集合」として扱います。ショットトラッカー（shot, frame, prompt, model, chosen take, status）を作り、生成クリップは「完成品ではなく素材」と考えるよう勧めています。 — [Cinemadrop](https://www.cinemadrop.com/blog/how-to-make-an-ai-short-film), [Flyaigh](https://www.flyaigh.com/blog/guide-make-ai-short-film)（検索要約のみ。本文は未取得）
- 【検索要約】30秒のAIアニメ短編では「ストーリービートは6つまで、各ビートに主要アクションは1つ」とされています。 — [Elser.ai](https://www.elser.ai/blog/how-to-make-a-30-second-anime-short-with-ai-a-practical-beginner-workflow)（検索要約のみ）
- 【検索要約】縦型ショートドラマでは、1エピソードを8〜14ショットの9:16静止画で絵コンテにし、「1ショットの役割は1つに絞る」とされています。 — [Krea blog（日本語）](https://www.krea.ai/blog/ja/kling-4-microdrama-guide)（検索要約のみ。取得はブロック）
- 参考（実写映画）: アクション映画の平均ショット長は4秒、アドベンチャーは5.1秒、SFは6.2秒です。ハネケ監督は平均26.4秒、ポール・W・S・アンダーソン監督は2.4秒です。 — [Stephen Follows: How many shots are in the average movie?](https://stephenfollows.com/many-shots-average-movie/)（検索要約経由。データ年は未確認）
- 参考（アニメ業界）: TVアニメ1話（24分）の作画枚数は約4,500〜7,000枚とされています（カット数ではありません）。 — [ダ・ヴィンチWeb『アニメーターの仕事がわかる本』](https://ddnavi.com/serial/612178/a)（検索要約経由）

### Inferences
- MVの実例をまとめると、平均尺は1カットあたり約2〜3秒です（120カット/260秒 = 2.2秒、30秒/15カット = 2秒、100Cut/233秒 = 2.3秒）。見た目の切替数は約60回/233秒（約3.9秒）でした。1分あたりに直すと、AI MVの設計カット数は約20〜30、見た目の切替数は約15〜20が目安と推定できます。ドラマ寄りの短編は、ショートドラマの8〜14ショットや、映画の4〜6秒を参考に、1分あたり10〜15ショットが妥当と推定されます。どちらもこの調査からの推定で、統計ではありません。
- 実務上の要点は「カット数（編集）」と「生成本数」を分けて見積もることです。

### Gaps
- アニメ（TV／劇場）の平均カット長や、OP 90秒あたりのカット数は、信頼できる統計を見つけられませんでした。検索では個別作品の分析もヒットしていません。
- 「Kling 4 で何ショット／1生成が最適か」の公式値は未確認です（質問3を参照）。

## 2. AI動画への演出原則（確立ショット→ミディアム→クローズアップ、180度ルール、視線一致、アクションつなぎ、マッチカット、ビート同期、マルチショット／ワンテイク vs 短いカット）

### Takeaway
AI動画モデルは、カメラ位置やイマジナリーライン（180度ルール）を生成間で記憶しません。そのため、生成前に「どちら側から撮るか」「画面の左右（screen left/right）」「視線の向き」を決めてプロンプトに毎回書きます。そして、前のクリップの最終フレームを次の参照に使います。カット種の使い分けは「顔アップ＝感情、全身＝世界観、背景＝余韻」という覚え方が実務で使われています。マルチショット生成は、タイムスタンプでショットを区切り、1ショットに1つの役割を持たせるのが定石です。

### Cited Findings
- 【検索要約】AI動画ツールには、生成間で持続するカメラオブジェクトがありません。各生成は、プロンプトと参照画像から作る新規リクエストです。そのため、スクリーンディレクションを保つには、生成前にアクションのどちら側にカメラを置くかを決めて記録する必要があります。前のクリップの最終フレームを参照画像として次に渡すと、一致させやすくなります。 — [HackerNoon: AI video generation forgets where the camera was](https://hackernoon.com/ai-video-generation-forgets-where-the-camera-was-heres-the-screen-direction-workflow-that-fixes-it)（検索要約のみ）
- 【検索要約】毎回のプロンプトに「screen left / screen right」を書くと効果があり、3Dでブロッキングするとさらに効果があります。「over-the-shoulder」だけではどちらの肩か決まらないため、AIのショットはラインを越えやすくなります。アクションシーンでは、ラインは会話ペアではなく進行方向に沿います（左→右に走る車は、カットをまたいでも左→右）。ラインを意図的に越えるときは、カメラの連続移動か、ライン上のニュートラルショットを挟みます。 — [Morphic: The 180-degree rule](https://morphic.com/resources/shots/180-degree-rule)（ベンダー記事、検索要約のみ）
- 【検索要約】視線一致は、キャラクターの位置と移動方向で決まるので、視線方向をプロンプトに明示する必要があります。 — [Hailuo: Director's Guide to Shot-Reverse-Shot Spatial Logic](https://hailuoai.video/knowledge/director-guide-shot-reverse-shot-spatial-logic)（ベンダー記事、検索要約のみ）
- 【本文確認】お寿司職人のカット設計は3種の使い分けです。【①人物×顔アップ】は感情、インパクト、盛り上がりや印象的な歌詞に使い、リップシンクやまばたきも映えます。【②人物×全身＋背景】は位置関係、衣装、ストーリー説明に使います。【③背景のみ】は人物カットが続いた後の“間”や余韻に使う「呼吸のようなカット」です。覚え方は「顔アップ＝感情」「全身＝世界観」「背景＝余韻」。キャラクター主体の作品では「顔のアップが少なくなりすぎない」「背景だけが多くなりすぎない」ように配分しています。「同じ構図が続かないよう、アングルにバリエーションを」とも書いています。 — [note: お寿司職人](https://note.com/osushi_san/n/nc4bfe3d1518e)
- 【本文確認】同じ記事のカメラワーク例です。「360°回転（被写体の周囲を回る）」は、ダイナミックさや緊張感、心情の変化や「世界が動く」感覚を出し、クライマックスや覚醒シーンに向くとしています。モデルの使い分けは「Midjourney：基本動作・リップシンク・アイデア出し／Kling：複雑な動き・ダイナミックな表現／Hailuo：幻想的な雰囲気・柔らかな動き」（2025年時点）です。 — [note: お寿司職人](https://note.com/osushi_san/n/nc4bfe3d1518e)
- 【本文確認】雪と蒼士は、1本の生成Clipに複数の動きを詰め込むと「完成映像では画面が切り替わったように見えない」と指摘しています。設計上は別Cutでも、同じ構図の中の動作変化やクロスフェードに吸収され、明確な切替は約60回にしか見えませんでした（設計は100 Cut）。 — [note: 雪と蒼士](https://note.com/soshi_sub/n/n6d936c8d1f20)
- 【検索要約】Kling 4.0 は1生成3〜30秒で、マルチショットがデフォルトで有効です。指示しないと自動でショットを分割します。ワンテイクにしたいときは「one continuous take, no cuts, fades or dissolves」と書き、カメラ移動は1つにします。複数ショットのときは「Shot 2 (8–15 s), hard cut, close-up」のように番号、時間、つなぎ方を書きます。 — [Fuser: Kling 4.0 Prompt Guide](https://fuser.studio/articles/kling-4-prompt-guide), [DreamBench](https://dreambench.ai/guides/kling-4-0-prompt-guide), [Luma Learning Center](https://lumalabs.ai/learning-center/articles/kling-4-complete-guide)（いずれも第三者記事、検索要約のみ。公式ドキュメントでは未確認）
- 【検索要約】第三者の目安では、5〜7秒で1〜2ショット、10〜15秒で3〜5ショット、20〜30秒で5〜8ショットです。指示しなかった場合、Kling は約4, 7, 10, 14, 18, 22秒で自らカットしたという報告があります。キーフレームは編集を強く縛るので、「構図が肝なら keyframe、動きが肝なら単一フレーム＋時間指定プロンプト」と使い分けます。 — 同上（第三者のヒューリスティックで、公式の上限ではありません）
- 【検索要約】Kling 3 の multi_prompt は、ショットプロンプトを最大5つ並べ、それぞれに尺を持たせて実際のカット付き1本として生成する、とされています（API系記事では最大6ショットとの記述もあり、食い違いがあります）。 — [eachlabs: Kling vs Seedance in 2026](https://www.eachlabs.ai/blog/kling-vs-seedance-which-model-for-which-shot), [ramthamedia](https://ramthamedia.com/kling-api-models-limits-hidden-features/)（検索要約のみ）
- 【検索要約】使い分けの目安です。「長いテイク、1テイク内で複数ビート、画像・動画・音声をまとめて参照」なら Seedance 2.5、「細かい尺指定、キーフレーム制御、既存動画の動きの模倣」なら Kling。 — [eachlabs](https://www.eachlabs.ai/blog/kling-vs-seedance-which-model-for-which-shot)（ベンダー比較、検索要約のみ）
- 【検索要約】Kling 4.0 では「@Image1：彼女の顔と服装を保つ」「@Video1：カメラワークをまねる」のように、参照素材ごとの役割を明記します。 — [Krea blog（日本語）](https://www.krea.ai/blog/ja/kling-4-microdrama-guide)（検索要約のみ）

### Inferences
- **確立→ミディアム→クローズアップ**の古典的な流れは、AIでも「背景のみ（場所の確立）→ 全身＋背景 → 顔アップ」として実装されています（お寿司職人の3分類がそのまま対応）。マルチショット生成では、1回の生成の中で `Shot1 wide establishing / Shot2 medium / Shot3 close-up` と時間を割り振る形が自然です。
- アクションつなぎやマッチカットは、AI側で保証されないので、**編集段階で作るもの**と考えるのが安全です。具体的には、最終フレームを次の始点にする、同じ構図の静止画を2枚作って動きを分ける、などです。いずれも上の手法からの推定で、直接の出典はありません。
- ワンテイク長尺（Seedance 2.5 や Kling 4 の30秒）は、ショートドラマや会話劇で生成回数を減らせます。一方、MVやOPのように「画が変わった」と感じさせたい場面では、短い独立Clipの方が効果的です（雪と蒼士の約60回問題が根拠）。

### Gaps
- 「アクションつなぎ（cutting on action）」や「マッチカット」をAI動画で意図的に作るクリエイター手順は、一次情報を見つけられませんでした。
- Kling 4.x と Seedance 2.5 のマルチショット構文や上限は、公式ドキュメントを取得できず未確認です（別担当のモデル調査と突き合わせてください）。

## 3. アニメOP／MVの構成パターン（ビート同期、タイトル、キャラ紹介）とAIでの再現

### Takeaway
従来のアニメOPは、約90秒で演出家の作家性が凝縮される枠です。曲ハメや音ハメ（拍と映像の同期）、タイトルロゴやクレジットの演出、キャラ紹介が核になります。AIクリエイターは、曲のタイムレコード化 → セクションごとのカット尺の配分（サビは短く）→ 見せ場や象徴動作の予約 → BPM計算によるコマ合わせ、という形で再現しています。Seedance 側のネイティブなビート同期については、情報源の間で主張が食い違っています。

### Cited Findings
- 【検索要約】日本のTV放送ではOP・EDにそれぞれ約1分半を割けるので、独自の表現形式に発展しました。ゲスト作画監督が演出や原画を担当することが多く、クレジットをアニメーションの一部として流す演出例もあります。 — [Medium: A Good Anime OP](https://medium.com/thisvthattv/a-good-anime-op-e682f0903943)（検索要約のみ）
- 【検索要約】絵コンテが評価されるOPの例として、都留稔幸氏の『東京アンダーグラウンド』OPが挙がっています。影絵の表現や、見上げる・振り向くカットで主人公の決意を表現しています。 — [Renote: 絵コンテが秀逸なOP集](https://renote.net/articles/5637)（検索要約のみ）
- 【検索要約】OP演出では「拍（Beat）が映像を形づくる」という論考があります（中国語、本文は未確認）。 — [bilibili: 动画OP演出小论——拍点(Beat)塑造了影像](https://www.bilibili.com/read/cv3611496/)
- 【本文確認】雪と蒼士が次作に追加したルールです。「設計Cut数だけでなく、完成時に明確に見える切替数も見積もる」「最後の象徴動作は先に予約し、似た動作を途中で使いすぎない」（「レンズへ手を伸ばす」動作を途中で何度も使い、終盤の特別感が弱まった反省から）「サビと間奏には、短く独立した素材を確保する」。最初に決める3点として「絶対に残したい見せ場」「歌っている顔を切ってはいけない区間」「“別の画に変わった”と見せたい場所」を挙げています。 — [note: 雪と蒼士](https://note.com/soshi_sub/n/n6d936c8d1f20)
- 【本文確認】KLING AIの先生ひこのルールです。サビと大サビは3〜4秒の短いカットを多めにし、前奏、間奏、アウトロは6〜7秒の余白にします。サビに向けて構図を左下→中央→右上へ移動させます。主人公の変化を「Aメロ→サビ→大サビ」で設計します。 — [note: KLING AIの先生ひこ](https://note.com/kling_ai_sensei/n/nda0f328b2af4)
- 【本文確認】スギタシュウト（2026-08-13）は、MV「アイノウ」でBPMからコマ数を計算しました。BPM139では1拍＝0.432秒、2拍＝0.863秒で、24fps・2コマ打ち（12枚/秒）では1ループ10.36コマです。拍とずれないように、足が地面についている瞬間のコマだけを3フレームにして調整しています。Google Flow で数十本の動画、Draw Things で約3,300枚の画像を生成し、最後は131枚を手で修正しました。「AI動画っぽさ」を避けるため、動画をそのまま使わずコマ単位の画像からアニメーション化しています。 — [note: スギタシュウト](https://note.com/__s_m0nkey/n/n1cca3ac5eecb)
- 【検索要約】ビート同期については主張が食い違っています。Clipdance は「Seedance 2.0 は音楽をアップロードするとカット、動き、転換が拍に乗るネイティブのビート同期を持ち、Kling にはない」としています。CrePal は「音声は別途インポートし、拍に合わせて自分でカットする必要がある。リズム同期はあなたの仕事」としています。 — [Clipdance](https://clipdance.ai/blog/seedance-2-vs-kling); contradicted by [CrePal](https://crepal.ai/blog/aivideo/aivideo-ai-anime-opening-video-generator/)（いずれもベンダー記事、検索要約のみ）
- 【検索要約】Neta（ベンダー）のOPワークフローは「ビートを選ぶ → 1文のブリーフ → 1080p・音声同期で生成 → Kling で検証」です。多くのチームが「Kling でコンセプトを作り、最終ビートは Seedance 2.0 で仕上げる」としています。 — [Neta: How to Use Seedance 2.0 for Anime Openings](https://neta.art/explore/guide/how-to-use-seedance-2-0-for-anime-openings?locale=en)（ベンダー、検索要約のみ）

### Inferences
- AIでOPを作るときの型は、次のように再構成できます（推定）。
  - イントロ：背景のみの確立ショットとタイトルロゴ
  - Aメロ：キャラ紹介（1キャラ1〜2カット、全身→顔）
  - Bメロ：関係性や対立の提示
  - サビ：3〜4秒以下の短いカットの連打と、拍上のハードカット
  - 落ちサビ：顔アップの長回し
  - ラスト：予約しておいた象徴動作と決めポーズ、タイトル
- ビート同期は、ツールに任せるより、編集ソフトで拍にカットを置くのが確実と推定されます。CrePal、スギタ、ひこはいずれも人手での同期を前提にしています。

### Gaps
- 商業アニメOPの「キャラ紹介」「タイトルカード」の典型的な秒配分について、出典つきの体系的な資料は見つかりませんでした。
- AIでアニメOPを作った実例で、カット表まで公開しているものは見つかりませんでした。

## 4. LLM（ChatGPT／Claude／Claude Code／Gemini）を監督・助監督として使う：プロンプトテンプレートとエージェント型パイプライン

### Takeaway
LLMには「楽曲解析 → カット数見積もり → カット割り表 → スタイルロック文 → カットごとのプロンプト」を順に出させ、人間は各段階で承認します。この方式が日本の実例で定着しています。Claude Code では、脚本診断、ショット計画、撮影仕様、プロンプト作成、コンティニュイティ確認を役割分担させる「多役割パイプライン」のスキルが公開されています。ただし、本文までは確認できていません。

### Cited Findings
- 【本文確認】ひこ（Google AI Studio / Gemini 利用）の段階的プロンプトです。Step 1 楽曲解析 → Step 5 タイムレコード出力 → Step 6-1 カット数見積もり（表：| セクション | 時間 | 秒数 | 推奨カット秒数 | カット数 |、合計カット数、余白演出を入れるべき箇所）→ Step 6-2 カット割りシート（同じチャットで楽曲とコンセプトを引き継ぐ）→ Step 7 スタイルロック文（英語）、と進みます。 — [note: KLING AIの先生ひこ](https://note.com/kling_ai_sensei/n/nda0f328b2af4)
- 【本文確認】スタイルロック文のフォーマットは、全カットのプロンプト末尾に必ず付けます。「Consistent [世界観] aesthetic, [カラートーン] color grading throughout, [天候・環境] atmosphere maintained, [質感] texture, cinematic letterbox format. NO [NGリスト]. Maintain identical lighting mood across all shots.」。付けないと「カットをまたぐたびに世界観がズレていく」としています。 — [note: KLING AIの先生ひこ](https://note.com/kling_ai_sensei/n/nda0f328b2af4)
- 【本文確認】お寿司職人は、Midjourney や Kling、Hailuo 用の英語プロンプトを ChatGPT で作成しています。 — [note: お寿司職人](https://note.com/osushi_san/n/nc4bfe3d1518e)
- 【本文確認】ガクシ（2026-10-13）は、起点の静止画を Codex CLI（GPT-Image-2）で描き、夜間に106本を無人でバッチ生成しました（午前3時40分に105本完了）。朝に「進捗を教えてください」と聞いてから、全数を検収しています。 — [note: ガクシ](https://note.com/gakushiai/n/naf56cda702f6)
- 【検索要約】Claude Code 用の MIT ライセンスのスキルがあります。ブリーフから複数ショットの絵コンテを作り、コピーして使えるプロンプト（1本40〜80語）、ショットごとの音声指示、一貫性ガイド、ポストプロダクションのチェックリストを出力します。 — [GitHub: aicontentskills/ai-video-storyboard-skill](https://github.com/aicontentskills/ai-video-storyboard-skill)（取得はブロック、検索要約のみ）
- 【検索要約】ClaudeCodeHQ のプレイブックは、5役割の映画パイプラインです（脚本診断 → マスター技法で全ショット計画 → 撮影仕様 → 生成プロンプト作成 → コンティニュイティ確認）。 — [ClaudeCodeHQ: AI Production House](https://www.claudecodehq.com/playbooks/ai-production-house)（取得はブロック、検索要約のみ）
- 【検索要約】「足りないのはショットごとのプロンプト改善ではなく、全ショットが従う共有のビジュアル文法の層だ」という指摘があります。 — [DEV: Why AI-generated videos look disjointed](https://dev.to/manoranjan_xuseen/why-ai-generated-videos-look-disjointed-and-the-claude-code-skill-i-built-to-fix-it-32g)（検索要約のみ）
- 【検索要約】Higgsfield 向けのガイド付きスキルセット「AI Film Pipeline」があります。 — [GitHub: Gregory-Esman/ai-film-pipeline](https://raw.githubusercontent.com/Gregory-Esman/ai-film-pipeline/main/README.md)（取得はブロック）
- 既存調査（2026-12-18）では、Claude Code に絵コンテ表を先に提示させ、承認後に生成、結合、音量調整まで自動で進める事例を確認済みです。 — [Zenn: horatjp](https://zenn.dev/horatjp/articles/ai-video-with-claude-code)（`research_notes/AIアニメ動画の作り方調査/creator_workflows.md` から転載）

### Inferences
- **テンプレート（推定・合成。上の出典の列構成を統合したもの）:**
  - ショットリストの列: `No. | 開始-終了(秒) | 尺 | セクション/歌詞 | ショットサイズ(EWS/WS/FS/MS/CU/ECU) | アングル | カメラ移動(1つ) | 画面左右・視線方向 | アクション(1つ) | セリフ/歌詞 | SE/音 | 生成単位(Clip ID) | モデル | 参照(@Image/@Video) | プロンプト | 採用テイク | 状態`
  - LLMへの依頼順: ①楽曲/脚本の秒数化 → ②見せ場3〜5個と象徴動作の予約 → ③セクションごとのカット尺配分表 → ④上の列でショットリスト → ⑤スタイルロック文 → ⑥Clipごとのプロンプト（40〜80語、カメラ移動1つ、screen left/right明記）→ ⑦検品チェックリスト。各段階で人間が承認します。
- 無人のカットに人物を呼び込む語（「髪」「歓声」「ほかの人はいない」など）をLLMが自動で混ぜないよう、人物カット用と情景カット用でテンプレートを分けるべきです（ガクシの失敗から推定。質問5を参照）。

### Gaps
- ClaudeCodeHQ や GitHub スキルの具体的なプロンプト本文は、ネットワーク制約で取得できませんでした。

## 5. 編集・仕上げ：カット選択、色の一貫性、音、ペース、1使用カットあたりの生成回数

### Takeaway
「AIが作るのは素材の70%、残り30%は人間の判断と編集」という認識が共通しています。生成回数の比率は、情報源によって桁が違います（約1.1〜3倍から約63倍）。必ず「余分に作って厳しく選ぶ」前提で予算を組みます。検品の観点は、切替の見え方、反復動作、長尺区間の破綻、リップシンク、無人カットへの人物混入です。

### Cited Findings
- 【本文確認】ひこ: 「AIが生成するのは素材の70%。そこに人間が判断・選択・編集・修正を加えて100%の作品にする」「事前設計は方向を決めるためのものであって、変更しないための縛りではない」。 — [note: KLING AIの先生ひこ](https://note.com/kling_ai_sensei/n/nda0f328b2af4)
- 【本文確認】ガクシのMV『不安と葛藤』（4分20秒、2026-10）は92カット・動画106本です。内訳は歌唱（口パク）76本、無人の情景25本。動画生成はローカルGPU（VRAM 16GB）で MiniMax H3、音楽は Suno です。アニメと実写を同じ画面に置く「融合カット」は11本作って10本を採用しました。崩れた1本は「1人ずつ作って画面を左右に分ける」形に戻しています（元に戻せる素材を残しておくことが重要）。 — [note: ガクシ](https://note.com/gakushiai/n/naf56cda702f6)
- 【本文確認】ガクシの検品で見つかった失敗です。無人の情景カット25本のうち、カメラ固定の9本に知らないアニメの少女が出現しました。原因は、人物カット用の定型句（「動くのは演技と髪と布だけ」「ピントは目に」「レンズへ語りかける」「ほかの人はいない」、音の「歓声」）を無人カットにも使い回したことです。「動くのは光と煙と空気だけ、場所は空のまま」「人物・キャラ・顔・人影は無し」「静かで誰もいない場所、空調の音」に言い換えたところ、8本が直りました。ほぼ無地の青空だけは直らず、静止画をゆっくり寄せる映像に差し替えています。 — [note: ガクシ](https://note.com/gakushiai/n/naf56cda702f6)
- 【検索要約】ガクシの同作について、「171回の生成で画像340枚、うち約90枚を採用」という数値が検索要約に出ています（本文抽出の範囲では未確認）。 — [note: ガクシ](https://note.com/gakushiai/n/naf56cda702f6)
- 【本文確認】雪と蒼士の完成後の検品項目は「切替、反復動作、長尺区間、リップシンク」です。 — [note: 雪と蒼士](https://note.com/soshi_sub/n/n6d936c8d1f20)
- 【本文確認】スギタシュウトは、約3,300枚の画像生成に対して131枚を手修正しました。 — [note: スギタシュウト](https://note.com/__s_m0nkey/n/n1cca3ac5eecb)
- 【検索要約】生成比率の目安は情報源によって大きく違います。invideo（ベンダーFAQ）は「使用ショット1本に約3生成、クリップの約25%が最終に残る」とし、3分のアニメエピソードでは164クリップ中41本が採用されたとしています。CinePrompt は、カンヌで上映された『Hell Grind』について「16,000クリップ超から最終253ショット（約63:1、採用率1.6%）」と報告しています。 — [invideo FAQ](https://invideo.io/faq/how-many-ai-video-generations-do-you-need-per-usable/); contradicted by [CinePrompt: Sixty-three to one](https://cineprompt.io/field-notes/sixty-three-to-one)（いずれも検索要約のみ）
- 【検索要約】「全体の一貫性は生成の中ではなく、編集の後で作られる」とされています。 — [Cinemadrop](https://www.cinemadrop.com/blog/how-to-make-an-ai-short-film) などの英語ガイド（検索要約のみ）
- 既存調査より: Sora2 を使った2.5分MVを約1時間で完成させた例があります（生成約15分、編集約30分）。 — [note: yachimat](https://note.com/yachimat/n/nb81efb00aefc)（検索要約経由）

### Inferences
- 個人のMV制作での生成比率は、ガクシの例で約1.1〜1.2本/カット（106本/92カット）、融合カットの採用率は91%です。これは「1人ずつ、起点の静止画をきちんと作る」設計が効いているからと考えられます。商業の高品質作品では数十倍まで膨らむので、企画段階で「1カットあたり3本」を下限の予算にするのが安全と推定されます。
- 色の一貫性は、スタイルロック文（同じ照明、同じカラーグレーディングの記述）と、キャラクターシートの全カット添付が主な手段です。グレーディング工程そのものの具体的な手順は、今回の出典では薄いです。

### Gaps
- AIアニメ向けのカラーグレーディングや、LUTによる統一手順についての一次情報は見つかりませんでした。
- 音響（SE、効果音の作り込み）の具体的な手順は、この調査範囲では取得できませんでした（既存の `creator_workflows.md` 第7章を参照）。

## 6. 具体的なケーススタディ（日本と海外、2025〜2026年）

### Takeaway
制作過程まで公開されている実例は、日本の note に集中しています。数値（カット数、生成本数、モデル）が明示されたものが複数あります。海外や企業のAIアニメ案件は、制作ツールや工程の開示がほとんどありません。「KODŌGA」は特定できませんでした。

### Cited Findings
- 【本文確認】**雪と蒼士「Losing My Cool」**（約3分53秒、記事は2026-08-27）: 100 Cut / 38 Clip の設計で、見た目の切替は約60回でした。7工程と、次作向けのルールを公開しています。 — [note](https://note.com/soshi_sub/n/n6d936c8d1f20)
- 【本文確認】**ガクシ／STARFLIGHT GIRLS『不安と葛藤』**（4分20秒、2026-10-12〜13に一晩で制作）: Suno、MiniMax H3（ローカルGPU 16GB）、Codex CLI（GPT-Image-2）、Krea 2＋LoRA を使用。92カット・106本、アニメと実写の融合カットは10/11本を採用。 — [note](https://note.com/gakushiai/n/naf56cda702f6)
- 【本文確認】**お寿司職人「展覧会の絵」（咲耶 公式MV、イケハヤ氏プロデュース）**（約4分20秒・120カット、記事は2025-11-04）: Midjourney、Nano-banana、Seedream、Photoshop（調和）、Kling、Hailuo、ChatGPT、Premiere Pro を使用。テーマは追悼で、美術館を歩き、サビでリップシンク、ハルトマンの絵をモチーフにした構成。 — [note](https://note.com/osushi_san/n/nc4bfe3d1518e)
- 【本文確認】**スギタシュウト「アイノウ」**（記事は2026-08-13）: 実写の走り出し → AIで走行シーン → コマ単位でアニメ化 → パララックス合成。24fps・2コマ打ちで、BPM139に合わせてコマ数を調整しています。 — [note](https://note.com/__s_m0nkey/n/n1cca3ac5eecb)
- 【検索要約】**King of the World: AI Anime**（Smoothie Studio、ブランドは COLOTEK、2026年7月に日本で公開）: オンラインゲーム「KOTW」を舞台にしたAIアニメ広告です。約10日間で「AIっぽさを消し、伝統的な日本アニメに見せる」ことが課題だったとされます。リードCDは SAC（Smart AI Collective, Tokyo）の JIN。ツールや工程は非開示です。 — [Ads of the World](https://www.adsoftheworld.com/campaigns/king-of-the-world-ai-anime)
- 【検索要約】**Higgsfield『Kök Börü』**: 人間とAIのハイブリッドなアニメーションパイプラインのショーケースとして報じられています。Higgsfield のガイドでは「Soul 2.0 で参照画像 → Cinema Studio 4.0 で動くショット化 → Genjutsu で既存映像をリスタイル」という一般的な手順を紹介していますが、特定作品の手順とは明示されていません。 — [AWN](https://awn.com/tag/ai-animation-1), [Higgsfield Creator Hub](https://higgsfield.ai/blog/how-to-make-anime-series-with-ai)
- 【検索要約】**『ツインズひなひま』**（Frontier Works × KaKa Creation、約95%をAIで制作したとされる）: 「Supportive AI」と称していますが、ファンの評価は否定的なものが多かったとされます。 — [Sportskeeda](https://sportskeeda.com/anime/what-twins-hinahima-everything-need-know-japan-s-first-ai-anime), [Inquirer](https://technology.inquirer.net/139421/anime-made-with-95-ai-sparks-mixed-reactions)
- 【検索要約】**『Hell Grind』**（カンヌで上映）: 16,000クリップ超から253ショットを採用したとされます。 — [CinePrompt](https://cineprompt.io/field-notes/sixty-three-to-one)

### Inferences
- 公開されている実例から学べるのは、プロンプトの妙技よりも「設計（秒数、見せ場、Cut と Clip の分離）と検品」です。雪と蒼士の「次の一本を楽にするのは、成功したプロンプトより、失敗を共通ルールへ変えた記録」という言葉が、これをよく表しています。

### Gaps
- **KODŌGA**: 検索で該当する作品やスタジオを特定できませんでした。綴りの違い（Kodoga、鼓動画など）の可能性があります。Product Hunt の「Kodo」（AIアニメ画像・動画ツール）が近い候補です（[Product Hunt](https://www.producthunt.com/products/kodo)）が、同一かどうかは未確認です。
- **ユーザー指定の YouTube 動画（oa0sgHMUJGo）**: ID検索ではタイトル、作者、制作方法を特定できませんでした。YouTube 本体は bot チェックとネットワーク制約のため取得していません。ユーザーにタイトルかチャンネル名を確認するのが必要です。
- X（旧Twitter）や Reddit r/aivideo の制作過程の投稿は、ネットワーク制約で直接取得できていません。
- Kling 4.x や Seedance 2.5 で作られたアニメ作品の、カット表つき制作過程は見つかりませんでした。日本の note 実例は、MiniMax H3、Kling（バージョン不明）、Hailuo、Midjourney、Google Flow が中心です。
