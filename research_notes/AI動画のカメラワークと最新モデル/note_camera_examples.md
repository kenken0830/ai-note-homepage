# note記事から集めた、AIアニメ動画のカメラワーク・演出の実例（2026-12-19時点）

調査方法：note.com の検索APIは403で使えなかったため、ハッシュタグ一覧API（`/api/v3/hashtags/<tag>/notes`、タグ：Kling / Seedance / MiniMax / Hailuo / AIアニメ / カメラワーク / 絵コンテ / H3 / HappyWan など約30種）で候補を集め、記事JSON（`/api/v3/notes/<key>`）で無料部分の本文を全文取得した。約35本を取得し、うち約25本を全文で読んだ。有料部分は読んでいない（下の n1154fe78a3ef、n7d2d19e9ad30 は無料部分のみ）。

ラベルの意味：
- **[作者が検証]**：作者が自分で生成し、結果を書いている
- **[意見]**：作者の考えや一般論で、生成の記録がない
- **[公式の転載]**：ベンダーや販売サービスの説明を書き写したもの
- **[又聞き]**：X上の他人の記事を、note作者が要約したもの

PR・アフィリエイトを含む記事には、そのことを書き添えた。

---

## Q1. 各モデルで、作者が効いた／効かなかったと報告しているカメラワークのプロンプト（Kling 4.5 / Seedance 2.5・2.6 / MiniMax H3 / Vidu Q4 / Gemini Omni / HappyWan(Wan)）

### Takeaway
「ダイナミックなカメラワーク」のような演出語を並べるだけでは効かない。効いたのは、秒数ごと（1段落＝1場面）に「カメラの動き＋起きる出来事」を起きる順に書く方法で、Kling 4.5 PreviewとHappyWanでは、45秒・7〜15カットの切り替えが、書いた秒からおおむね0.5秒以内に入った。Seedance 2.6は位置や段取りの指示をよく拾い、Gemini Omni 1.2はプリビズ（簡易3Dの下書き）のカメラにほとんど従わなかった。MiniMax H3では、ミリ秒表記でカット点が改善し、否定句は逆効果になった、という計測付きの報告がある。

### Cited Findings

**Kling 4.5 Preview（2026年12月14〜16日に順次公開。1回の生成で最長45秒、参照画像は使えず開始／終了フレームのみ）**

- [作者が検証] 45秒の神作画風アニメ「Traffic Light」を1回の生成で作った記録（開始画像1枚、指示文約4,700字、場面11）。演出語（「ダイナミックなカメラワーク、緩急」）を並べるだけでは効かず、効いたのは「場面ごとに、カメラの動きと起きる出来事を、起きる順に書くこと」（回り込む・斜めに下りる・アップから俯瞰へ・見上げる）。指示文の骨組みは次のとおり。各段落を「画面がハードカットで切り替わり、」で始め、1場面に「カメラの動き（回り込み・螺旋・急降下・半周）と、起きる出来事を、起きる順に」書き、「距離が変わる語（アップ・引き・足元・頭上）を、1場面に複数入れる」。最後に全体の段落（カメラ、緩急、効果音と静寂、顔と手足が崩れないこと）を置く。失敗は3つ。「手前を大きな瓦礫が画面を横切る」と書くと画面を覆う黒い壁になった。超スローで地面すれすれから見上げると足が3本に見え、斜め上と横からの角度に変えると直った。日本語のセリフは崩れ、英語にすると11本中9本が台本どおりだった。PR（Higgsfield）を含む — [OKIHIRO AI Creative, 2026-12-18](https://note.com/okihiro_ai_lab/n/n1301d19694ff)
- [作者が検証] 2Dアニメの戦闘15カット・45秒を480p（Start/End画像指定）で2回テスト。ラベル付きヘッダーと秒単位のタイムスタンプで書き、「45秒・15カットが1つも抜けず、ほぼ秒数どおりの順番で出力」された。実際のプロンプト（抜粋）：`0.0-2.5s Continuing seamlessly from the opening frame, low-angle wide shot in the misty highland: ...` / `2.5-4.5s Hard cut to dark tank cockpit, side profile of RIKU lit only by the faint green targeting monitor ahead` / `4.5-8.5s Hard cut outside, low angle right beside the white cannon barrel on screen-left aiming toward KAIJU on screen-right: ... camera jolting sharply.` / `8.5-11.5s Low tracking shot beside BUGGY on screen-left`。短い否定（`no music, no dialogue.`、`matte unlit armor, no glowing lights.`）は「素直に効く」。課題は2つ。大きさを形容詞（colossal / small）だけで書くと、カットをまたいで人間が縮んだ。`visibly bends and bows downward` は効きすぎて、砲身がゴムのように曲がった — [Yasue (RNT Lab), 2026-12-18](https://note.com/hylabsaki/n/ncf7401547510)
- [作者が検証] 45秒ノーカットのショートドラマを1080p・一発生成（開始＋終了フレーム、参照なし）。全文プロンプトの一部：`One continuous 45s shot, no cuts ... Camera always moving, something happens every second. Every change of place passes through water.` に続けて、秒ごとに「出来事＋カメラ語」を書いている。例：`0-2s manta bursts from the sea ... Low fly-by.` / `2-5s ... Dolly from his hands to the gate.` / `5-8s ... Orbit.` / `8-10s ... Low angle up.` / `10-13s ... Top-down, whip down.` / `13-15s camera plunges into the sea with her.` / `15-22s underwater ... Circling alongside.` / `24-26s ... Crane up out of the water.` / `26-31s ... Low tracking.` / `31-33s ... Crash zoom.` / `42-45s the boat slips through the gate; the camera swings in front of the tiller onto the last frame.`。結果：16場面は「ほぼ全部」出た。うまくいかなかった点は、「No music」と書いても24〜37秒にオーケストラが入った、42.5秒で終了フレームへ急にカメラが寄った、最後のセリフが約3秒遅れた、の3つ。コツとして「改行を入れず、1行のまま貼る」と書いている — [秋吉雅史, 2026-12-12](https://note.com/akiyoshisanbass/n/n57d775732db4)
- [作者が検証] 16コマの絵コンテ（4×4）を最初のフレームに入れると、45秒が「1から16の順番どおりに進み、場面は約2.8秒ごとに切り替わり」、見た目も保たれた。要になった文は2つで、`Do NOT show the grid after the first second: push into panel 1 and play the whole story as ONE continuous full-screen anime film, panels strictly in numerical order, about 2.8 seconds per panel` と `Every scene change is a smooth, motivated transition, never a hard cut: the camera keeps moving and each scene flows out of the previous one.`。後者を足すと、雲に飛び込むと砂漠へ、水に飛び込むと遺跡へ、とつながった。コマ1には `camera tilts down to the key`、コマ7には `camera tracking alongside` のように、カメラ語をコマごとに入れている。失敗：猫を追うはずが、途中で猫が2人を追った — [alice AI_is_in_wonderland, 2026-12-18](https://note.com/modern_macaw478/n/nb3c1a8e1e488)
- [作者が検証] 同じ作者の変身シーンのプロンプト：`7-12s Time freezes: raindrops stop in mid-air. A colossal glowing red-and-pink magic circle ... the camera spins 360 degrees around them.` / `38-45s They blast off into the stormy sky ... camera chasing them at full speed.`（タイムラインどおりに変身した。1回目は手が崩れ、再生成で直った） — [alice AI_is_in_wonderland, 2026-12-18](https://note.com/modern_macaw478/n/nb3c1a8e1e488)
- [作者が検証] 9コマの絵コンテを最初のフレームに入れ、日本語の秒区切りプロンプト（`【0～5秒】…カメラは女の子を優しく追いかける。` … `【40～45秒】…カメラがゆっくり引いて、温かな余韻を残しながらフェードアウトする。`）で生成。「1コマ目から9コマ目まで、ほぼ順番どおり」に進んだ。PR（Nereo）を含む — [みんなのAI・学びチャンネル, 2026-12-17](https://note.com/holy_crane814/n/n6f0aca423a1d)
- [作者が検証・無料部分のみ] 画像1枚から45秒を生成すると、顔のアップ→馬を横から→上空から→横から→正面→顔へ、とモデルが自分でカットを割った。手前を馬が横切るよう書くと出たが、作者が見たかった上空ショットのタイミングとは合わなかった。助言（意見）：「迫力」と書かずに、「どこから光り始めて、何が動いて、最後はどこから見たいのか」を書く。カメラが思いどおりに動かないときは、「どれをそのままにしておくか」（例：左下の人物の位置と大きさを変えない）が抜けていないか確かめる。プロンプト全文は有料部分 — [にこひゅる, 2026-12-18](https://note.com/nikohulu/n/n1154fe78a3ef)
- [又聞き] 中国語圏のDiko氏（@zdk003zdk）のKling 4.5での45秒・8シーン・18カットのバトルを、note作者が要約したもの。「カメラの嘘」として次の例が挙がっている。「拳に沿ってカメラが高速で引き、画面外から敵が飛び込んでくる」「カメラがキャラクターより先に落下して下から見上げ、追い越された瞬間に俯瞰へ切り替わる」「カメラ自身が相手の動きを読み違え、来なかった回し蹴りを追ってしまう」。英語圏のmagsimich氏の手順（45秒・18カット、1カット平均2.5秒、3×3の白黒絵コンテ2枚を参照に渡す）は、作者がクレジットを使い切って最終生成していない — [Claude Codeで作る人, 2026-12-18](https://note.com/claudecode_dev/n/nc19a6c497361)
- [作者が検証・ゆるい] 「バトルシーンを作って」の1行と、3コマの絵コンテ画像1枚だけで11秒のバトルができた。セリフは「」で書くと話す — [AI FREAK, 2026-12-15](https://note.com/ai_freak/n/n625ff477e954)
- [公式の転載] Renoise（販売サービス）の推奨順は「ルール→見た目→秒数つきの段取り」。「1区切りにカメラの動きは1つ：『ゆっくり寄る』『横に追う』など」と書いている。プロンプト上限は22,000文字 — [RenoiseAI公式, 2026-12-17](https://note.com/renoiseai/n/nc0572da2bffc)。同じ上限を「16,000トークン」とする記事もあり、数字が一致しない — [Claude Codeで作る人, 2026-12-18](https://note.com/claudecode_dev/n/n5393e94d3fa3)

**Seedance 2.5 / 2.6 / 2.0 Mini**

- [作者が検証] Seedance 2.6と2.5を同じ画像・同じプロンプト・720p・8秒・一発で比べた。2.6は位置と段取りを拾った（「爪が崖の縁を切り落とす」「オオカミの腹の下を滑り抜ける」「交差した腕で受ける」「シオは右肩に」が指示どおり）。2.5は鎧の装着と水の壁の見た目がまとまっていた。2秒ごとに世界が変わる指定（実写→セルアニメ→粘土→実写）では、粘土の世界はどちらも出なかった。クレジットは2.6が384、2.5が114（2.5は20%引き） — [秋吉雅史, 2026-12-17](https://note.com/akiyoshisanbass/n/ne431e5f94d1c)
- [作者が検証] Seedanceへのカメラ指定：`An abrupt time freeze arrests the entire crest and every suspended fragment. Only the camera keeps moving, arcing quickly to the right past a triangular shard inches from the lens.` を入れると、破片が主役になりすぎた。「波の下に飛び込んで、時計回りに65度カメラを傾ける」は「指示がしっかり効いて」、水平線ごと回った。同じ画像をGemini Omni 1.2 Flashに渡すと「水平線がほとんど動きません」だった（Omni側のプロンプトは作者が控え忘れ） — [STAILOR, 2026-12-17](https://note.com/satoc_stailor/n/n27d166b497e5)
- [作者が検証] Seedance 2.5にBlenderのプリビズ動画（@Video1）と2Kキャラシート（@Image1）を渡した。プロンプトの冒頭：`@Video1: Reference strictly for camera movement, shot framing, hard cut points (0–5s, 5–10s, 10–15s), spatial layout, vehicle passing timing ... Fully replace all simplified 3D proxy shapes` と `PRIORITY: ... in Shot 2, do NOT imitate the flat gliding posture of the 3D proxy—prioritize completely natural, organic human skipping movement`。学んだこと：「プリビズは『カメラワーク・空間配置・カット点・車などの動線』に徹し、人物の細かな身体動作は…プロンプト側に余白を残した方が」自然になる。同じ素材をGoogle Flow（Omni 1.2）に渡すと、「プリビズのカメラワークやカット構成にほとんど沿わない別物」になり、顔も変わった — [天野静香/Ciika, 2026-12-09](https://note.com/ciika_0505/n/n3126dec7b29f)
- [作者が検証] Seedance 2.0 Mini（Higgsfield）で、three.jsのプリビズを見本に静止画を作り、そこから動画にした。静止画には `Wide establishing shot in high orbit ... seen from the front-left and slightly above`、動画には `Very slow push in toward the mothership's bow hangar. ... No other movement.` と書き分けた。「静止画には『どこから見て、何が画面のどこにあるか』、動画には『何が動くか』だけを書きます」。動画9本はどれも1回の生成で使えた（46クレジット） — [IDATSUKA, 2026-12-18](https://note.com/idatsuka/n/n95f57004e725)

**MiniMax H3（ローカル・ComfyUI。Hailuo 3.0系とする記事もある）**

- [作者が検証・計測付き] H3のマルチショットで、カット点の書き方を比べた（カフェの3ショット：中景→顔の大写し→横からの全景、目標6.0秒／10.0秒、24fpsのフレーム差で実測）。日本語の秒範囲表記では第1カットが6.67秒（+16f）と毎回遅れた。ミリ秒表記 `At 00:06.000, the camera cuts to …`（Shot 1にはタイムスタンプを付けない）では5.75秒（−6f）で、遅れは消えたが「フレーム単位で当たる」とまでは言えない。首尾アンカーやAddGuideの中間キーフレームは、タイミングを改善しなかった。保持ビートは1秒以上詰められる。否定句（「切り替わらず」「付けない」など）は、モデルがナレーションのように読み上げた。プロンプト全体を肯定形にし、`overall_soundscape:` に環境音を列挙、`non_diegetic_music: N/A` と書くと、謎の声が消えた（RMS 0.115→0.016） — [ComfyUI実験室, 2026-12-15](https://note.com/comfyui_lab_jp/n/n12546de9da9f)
- [作者が検証] H3 Ref2VAでキャラ2人＋背景＋日本語セリフを扱うと、指示文が読み上げられる・セリフが英語になる、が起きた。公式のセクション形式で「指示は英語、セリフだけを日本語のセリフ欄に置く」と読み上げは消えた。カメラは「別文で単純に書き」、動かないもの（背景、もう一方の人物）も書く — [動画生成ラボ, 2026-12-16](https://note.com/velvet/n/n1d79e015bfd1)
- [作者が検証] Blenderでカメラの通り道を作った参照動画（59コマ）と、ANIMAで描いた原画を `MiniMaxH3ReferenceToVideo` に渡した。プロンプト `It dives toward a drummer at the top.` の結果、参照動画にあったやぐらの屋根が消えた（原画に屋根がなかったため、と作者は推測）。動画が「カメラがどこを通るか」、原画が「色や描き込み」を受け持つ分担 — [IZM, 2026-12-15](https://note.com/izm_mvlab/n/n0dd634c5bd49)
- [作者が検証] H3（ComfyUI）とBlenderの円柱の動き見本でアニメMVを制作。オービットは見本を4回作り直して、やっとなめらかに回った（回りながら寄ったり離れたりした、画面が揺れた）。2階のヒロインに気づくカットは、カメラ位置を5案試し、「カメラをヒロインのいる2階に置いたまま…望遠で、主人公に寄る」に決めた — [Mooochi, 2026-12-16](https://note.com/happy_kalmia3629/n/n9616ece8be88), [Mooochi, 2026-12-17](https://note.com/happy_kalmia3629/n/n1b697f4780e1)
- [作者が検証] H3 Max Turbo（fal経由）を何回かに分けて生成すると、カットごとにタクシーのマークが変わった。先に作った動画から6コマ（斜め前・正面・真横・タイヤ・運転席×2）を切り出して「タクシーのキャラシート」にし、参照8枚で作り直すと赤いひし形のマークに戻った — [よかっぱ, 2026-12-19](https://note.com/nagarekawa_/n/n17a06be4c63c)

**Vidu Q4 Preview**

- [作者が検証・300本] 日本語192〜254字で、30テーマ×10本を生成（成功299本）。崩れないための5要素の順番：「① カメラ位置と画角を冒頭で固定する（例：固定カメラの斜め45度クローズアップ、パンやズームなし）② 主役と配置を1つに絞る ③ 動作を『最初→中間→最後』の時系列で書く ④ 素材の質感と照明条件 ⑤ 末尾に『形と背景を維持する制約』」。例文の書き出しは「固定カメラの斜め前ミディアムクローズアップ。」、締めは「途中で別カットへ切り替えず、背景の棚と照明を完全に固定する。」。30〜50字の短文だと、中盤で別カットへ飛んだ。アニメの例ではない（職人の手仕事・紙工作など） — [pooqTV, 2026-12-14](https://note.com/pooqtv/n/n4a099eff3dec)

**HappyWan（Alibaba。Wan 4.0とする記事あり。最長45秒）**

- [作者が検証] Renoise MCPでHappyWanに、8カット・45秒の秒単位カット表（約4,000字、英語）を渡し、3回生成した。7か所の切り替えは、3回とも「書いた秒から0.5秒以内」（ffmpegの場面検出で実測。例：9秒→8.8秒、28秒→27.5秒）。直し方：「うまくいかなかった秒の行だけを細かく書き足し、全体は書き直さない」。例：`20〜22秒でガラスと走査線が画面いっぱいになって溶け、22〜28秒は奥行きと影のある立体のジオラマとして、少し斜め横から見る`（立体にはなったが、カメラは真横のままで斜めにならなかった）。`33〜38秒は…モニターの後ろ（本棚側）からのカット` は3回目で効いた。PR（Renoise依頼） — [Lily, 2026-12-15](https://note.com/bokuwalily/n/n726066eb7694)
- [作者が検証] 同じプロンプトで、Kling 4.5 PreviewとHappyWanをそれぞれ1回生成。「Kling 4.5 の方が、映像が良かった」「Happy Wan には、動きが少ない区間が何か所か」あった。1回だけの比較と作者自身が断っている。PR（Higgsfield） — [OKIHIRO AI Creative, 2026-12-15](https://note.com/okihiro_ai_lab/n/n7d2d19e9ad30)

**汎用（Muse・Pollo）のカメラ制御**

- [作者が検証] 「カメラは右へ動き、開いたノートが画面の中央に来たところで止まる。最後はその画面のまま静止する」と終点の一文を足すと、ノートが中央に残った。終点がないとカメラが行き過ぎた。各1本のみで、寄る量までは制御できなかった（Muse） — [Dr.アビスの自動化実験室, 2026-12-09](https://note.com/manabi_ai_note/n/n68387652a5eb)
- [作者が整理・意見寄り] 「1カット1動作」。悪い例 `Camera dollies in, orbits around, and cranes up`、直した例 `Slow dolly in toward the subject, steady movement`。固定したいときは `Static locked-off camera, no camera movement, only [small subject action]`、狙いを外さないために `Slow dolly in toward [subject], subject stays centered and sharp` — [ぬえ, 2026-12-07](https://note.com/dandy_shrew9959/n/nae84f7cfd595)
- [作者が検証] Pollo Cinemaの「ミミックモーション」で、ドリーイン（顔に寄る）、ティルトアップ（奥のエイを映す）、ラックフォーカス（背景へピントを移す）の違いを作例で比べた。比較は画像中心で、プロンプト文は載っていない。PR（Pollo AI） — [しろのある, 2026-12-16](https://note.com/shirono_aru/n/n4106ed4ab50e)

### Inferences
- 長尺モデル（Kling 4.5 / HappyWan / H3マルチショット）は、秒数＋カメラ語の構造化プロンプトに追従する点で共通している。違いは精度で、HappyWanは±0.5秒（実測）、H3は−6〜+16フレーム（実測）、Kling 4.5は「ほぼ秒数どおり」（目視）。
- 「1区切り1カメラ動作」（Renoise、ぬえ、動画生成ラボ）と、「1場面に距離語を複数入れて距離と向きを変え続ける」（OKIHIRO）は矛盾して見える。ただ前者は崩れを避けるための短いクリップ向けで、後者は45秒の神作画風を狙うもの。目的で使い分けるのが妥当と推測する。
- 否定句の扱いはモデルで逆になる。Kling 4.5では短い `no ...` が効いた（hylabsaki）。H3では否定句がセリフとして発声された（comfyui_lab_jp）。一方Kling 4.5でも「No music」が無視された例がある（秋吉）。

### Gaps
- Hailuo（クラウド版）の `[Push in]` `[Pan left]` のような角括弧カメラコマンドを、2026年の記事でプロンプトに使った例は、取得した中に見つからなかった。Hailuoタグの最近の記事は料金・無料枠の整理か有料カタログ（[ai_catalog 980円](https://note.com/ai_catalog/n/nb76ba226c821)、未読）で、H3の記事はローカルのComfyUI運用が中心だった。
- Veo（Gemini）を名指ししてアニメのカメラワークを試した無料記事は見つからなかった。Gemini Omni 1.2（Google Flow）の比較が2件あるだけ。
- Kling 4.0（Omni Reference、中間キーフレーム最大10枚）のカメラ指定の実例は、有料記事（[funya_ai 1500円](https://note.com/funya_ai/n/n3c58e7575eff)）にあり、読んでいない。
- 多くの結果は1〜2回の生成で、作者自身が再現性は分からないと書いている。

---

## Q2. ショットサイズ・カメラの動き・アングル・タイミング・マルチショットの指定方法と、3D化（CG調への崩れ）とキャラの崩れを防ぐ方法

### Takeaway
実証された型は「ルール（音・言語）→ 見た目（画風を1回だけ）→ 秒数つきの段取り（各行に、何が起きるか＋カメラ）」。キャラを固定する手段は、参照が使えないKling 4.5では「最初のフレーム1枚（設定資料・絵コンテ・コラージュ）＋終了フレーム」に情報を詰め込むこと。3D化を防ぐ指定は `no 3D CGI look` を含むスタイル行が1例あるだけだった。大きさの崩れには、形容詞ではなくサイズ比を書く必要がある。

### Cited Findings
- [作者が検証] スタイルを固定する行：`STYLE: hand-drawn 2D Japanese TV anime, thin crisp ink outlines, flat muted colors, simple two-tone cel shading, no gradients, no 3D CGI look. Animated on twos and threes, bursts on ones. ... 16:9. No text, no subtitles, no logos.` と、画面の左右を固定する行 `GEOGRAPHY LOCK: Allies (WHITE TANK, BUGGY, YURA) always screen-left, facing and firing left to right; KAIJU always screen-right. Exterior camera stays strictly on the east side — never cross the axis.`（Kling 4.5、15カット、2回）。課題は「サイズ比を書かないとカット間で人間が縮む」こと — [Yasue (RNT Lab), 2026-12-18](https://note.com/hylabsaki/n/ncf7401547510)
- [作者が検証] Start画像とEnd画像にキャラを分けて置くと（Start：主人公・戦車・バギー・怪獣、End：車内のリク）、参照なしでも45秒を通して造形と画風を「ある程度維持」できた — [Yasue (RNT Lab), 2026-12-18](https://note.com/hylabsaki/n/ncf7401547510)
- [作者が検証] 「最初のフレームに写っていない物は、AIの想像で描かれる」。機械のクジラが途中で普通のクジラになり、腰から上だけの画像から始めると裸足で走った（`black platform boots` `They are never barefoot` を足すとブーツになった）。対策は、正面・横・顔のアップを並べた設定資料を最初のフレームにすること。途中で入ってくるキャラも保てたが、最初の約1.5秒に設定資料がそのまま映るので編集で切る。変身は2×2で、`Use it only as a reference: never show the panels, gray background or any text after the first second. Follow the timeline strictly.` — [alice AI_is_in_wonderland, 2026-12-18](https://note.com/modern_macaw478/n/nb3c1a8e1e488)
- [又聞き] Diko氏の「拼図（コラージュ）」：16:9のキャンバスに素材7枚（人物4、背景、スマホ画面、ラケット）を並べ、プロンプトで「位置＋外見＋用途」を指定し、「コラージュの枠や分割画面を残さず、すぐに一つの場面に入るよう指示」する。まず480pの5秒版で試し、納得してから45秒に広げる — [Claude Codeで作る人, 2026-12-18](https://note.com/claudecode_dev/n/nc19a6c497361)
- [作者が検証] 声と顔の一貫性のために、プロンプトの先頭へ `AUDIO: all characters are native Japanese speakers. Only these three lines ... same voice per person throughout` と `Same faces as the first and last frames.` `Her crystal armor ... stays identical once it appears.` を置いた。開始・終了フレームは、設定画ではなく、投稿済みの回から抜き出した顔118個に寄せて作り直した — [秋吉雅史, 2026-12-12](https://note.com/akiyoshisanbass/n/n57d775732db4)
- [作者が検証] キャラシートは「2面図と、顔のアップが1つ」にした。「顔が2つあると、2つの顔が少し違ってしまうため」 — [OKIHIRO AI Creative, 2026-12-15](https://note.com/okihiro_ai_lab/n/n7d2d19e9ad30)。同じ趣旨の工夫として、全身図の顔にぼかしを入れ、`Ignore the intentional blur over the far-left full-body face and always render her face sharp and natural matching the right-side portrait.` と書いた例もある（Seedance 2.5、結果は「破綻なく一致」） — [天野静香/Ciika, 2026-12-09](https://note.com/ciika_0505/n/n3126dec7b29f)
- [作者が検証] H3 Ref2VAでは、ターンアラウンドシートをそのまま参照にすると別人化した。「1枚に1人、大きい顔の単体画」に切り出すと、特徴が保たれた — [動画生成ラボ, 2026-12-16](https://note.com/velvet/n/n1d79e015bfd1)
- [作者が検証] 全ショットの頭に共通の設定文を付けた（例：`Battleship "Mikazuchi": ... three triple-barrel gun turrets (two forward, one aft), one large circular main engine.` `... restrained gold trim lines (not shiny gold)`、`not elongated faces in three-quarter view`）。形は数と位置で、色は部位ごとに書く。不採用にした理由は、共通設定か確認表に1行足す — [IDATSUKA, 2026-12-18](https://note.com/idatsuka/n/n95f57004e725)
- [作者が検証] HappyWanの参考画像の揃え方：「アングルごとに1枚。モデルにはカメラの後ろに何があるか分からないので、映るアングルはすべて画像で渡す」。部屋の反対側から見た画も、最初の画像を参照させて作る。プロンプトに書いていない文字は崩れ、参考画像に入っている文字は写される — [Lily, 2026-12-15](https://note.com/bokuwalily/n/n726066eb7694)
- [作者が検証] キャラの絵が幼いと、プロンプトで「背を高く」と書いても低いままだった。絵を描き直すと揃った（H3） — [Mooochi, 2026-12-16](https://note.com/happy_kalmia3629/n/n9616ece8be88)
- [作者が検証] プリビズに上下の跳ねを付けると、Seedance 2.5が「謎のジャンプ」としてそのままなぞった。プリビズはフラットな横移動にし、動作はプロンプトに任せると自然になった — [天野静香/Ciika, 2026-12-09](https://note.com/ciika_0505/n/n3126dec7b29f)
- [公式の転載] 「画風は②の『見た目』で1回だけ指定し、段取りの中で書き換えない」。「段取りのたびに画風を書き直すと、途中で絵柄がぶれる原因になります」 — [RenoiseAI公式, 2026-12-17](https://note.com/renoiseai/n/nc0572da2bffc)
- [意見] 「キャラクターと場所の指定は毎カット同じ言葉で書く」。「言葉が変わるほど、生成側は別の人物・別の場所として解釈しやすくなります」 — [FujiKo, 2026-12-15](https://note.com/fujiko_studio/n/nd481a9a1bc77)
- [作者が検証] 写っていない物の指定は、否定より状態の明示が効いた。「地雷は見えない」と書いても2回とも地雷が映った — [OKIHIRO AI Creative, 2026-12-18](https://note.com/okihiro_ai_lab/n/n1301d19694ff)。作画AIでは、「sitting on a chair」がプロンプトの書き換えで「seated posture」に縮み、正座のように見えた。元の姿勢指示を最終文に再付加する処理に変えた — [ぃぬｘ, 2026-12-19](https://note.com/evoanime_lab/n/n920ecbba41da)

### Inferences
- 3D化を防ぐ方法として作者が試して効いたと書いているのは、Kling 4.5で `no 3D CGI look` を含むスタイル行を使い「画風をある程度維持」した1件だけ。2D画風の維持には、最初のフレームを2Dの絵にし、画風の段落を1回だけ書く組み合わせが、複数記事から推測できる最善策。単独の検証はない。
- キャラの崩れへの対策は3系統に分かれる。(a) 最初／最後のフレームに設定資料を詰め込む（Kling 4.5）、(b) 参照画像を1枚1人・アングルごとに渡す（H3、HappyWan、Seedance）、(c) 生成済みの動画のコマから参照を作る（H3のタクシー、秋吉の118顔）。

### Gaps
- 「3D化を防ぐ」を主題にした比較検証（同じプロンプトで `2D anime` の有無を比べる等）は見つからなかった。
- 180度ルール（イマジナリーライン）をプロンプトで扱った例は、`never cross the axis` の1件だけで、効果を単独で検証したものはない。

---

## Q3. アニメ特有の用語（付けPAN、T.U/T.B、密着マルチ、背景動画、2コマ打ち、インパクトフレーム、スミアなど）をプロンプトで使った例と結果

### Takeaway
日本のアニメ撮影用語（付けPAN、T.U/T.B、密着マルチ、背景動画）をそのままプロンプトに書いた2026年の無料note記事は見つからなかった。実際に使われていたのは英語の作画用語（`Animated on twos and threes, bursts on ones`）と、作画技法を「場面の中で起きる出来事」として書く方法（白黒反転の1コマ、止め絵、スミア、超スロー、手描き風の爆発）で、後者は映像に出たと報告されている。

### Cited Findings
- [作者が検証] Kling 4.5のスタイル行に `Animated on twos and threes, bursts on ones.`（2コマ・3コマ打ちと、要所の1コマ打ちに相当）を入れた。記事は、全体としてスタイルと造形を「ある程度維持」したと書いているが、コマ打ちそのものの効果は個別に評価していない — [Yasue (RNT Lab), 2026-12-18](https://note.com/hylabsaki/n/ncf7401547510)
- [作者が検証] 技法の言葉を並べるのではなく、動きの中に書いた。例：「踏み出した足が地面に着いた瞬間、白黒が反転した1コマ」「背景ごと描いた絵に、線画だけが乗る止め絵」「体が白い光の帯に引き伸ばされるスミア」「超スロー」。爆発は手描きの形で書いた：「画面全体が白と黄色に飛ぶ、細長い黒い破片が同じ向きに何本も飛ぶ、輪郭のはっきりした丸い煙、割れた地面から赤い光が漏れる」。結果は「白黒反転・止め絵・スミア・超スロー・手描き風の爆発…が、映像に出た」。髪と服も場面ごとに書いた（「大きく揺れる」「爆風で前へ大きくたなびく」「体より遅れて長くたなびく」）が、どの場面が効いたかは切り分けていない — [OKIHIRO AI Creative, 2026-12-18](https://note.com/okihiro_ai_lab/n/n1301d19694ff)
- [又聞き] Diko氏の演出ルール：インパクトフレーム（白黒反転）は「全編で最後の一撃にだけ、4フレームだけ」。強さは4段階に分ける（軽い交錯＝速度線と小さな火花／連打＝拳の残像と空気の揺らぎ／重い一撃＝体の変形と環境破壊／最後の衝突だけ白黒のインパクトフレームと無音）。打撃は「接触、変形、力の伝わり、環境の反応に分けて書く」。ターン制のような殴り合いを避けるため、「同じ瞬間にもう一人が何をしているか」を必ず書く。対照として、magsimich氏の「インパクトフレーム、速度線、環境破壊を入れろ」は要素を並べただけの「注文書」だとnote作者は評している — [Claude Codeで作る人, 2026-12-18](https://note.com/claudecode_dev/n/nc19a6c497361)
- [意見] 絵コンテの1カット「棒人間が画面右側に配置され、カメラが左へパン（PAN）しながら『そんな…』とつぶやくような構図」をプロンプトにした例：`Minimalist stick figure character on the right side of the frame, ... camera panning left across an empty space, subtle emotional expression, rough storyboard aesthetic`。生成結果は書かれていない。作者は、AIアニメには「絵コンテのスキルが無い」（空いた空間へのPANのような日本的なレイアウトが出にくい）という仮説を述べている — [あるてみす, 2026-12-15](https://note.com/artemitan/n/n973e682dfc44)
- [作者が検証] 1枚の横長の絵を縦画面で横に流す見せ方（引きセルや付けPANに近い）を、H3を使わず静止画のスライドで作った。拡大しすぎると見づらく、「ほとんど元の大きさで少しだけ流す」に決めた。シャボン玉・光の粒・上下の白いもやを足した — [Mooochi, 2026-12-18](https://note.com/happy_kalmia3629/n/nf1b75bddbfbc)
- [作者が検証] 12分アニメでは、動画生成を主に使わず、「静止画にパン・ズーム・表情差分・テロップで動きをつけ」た（撮影処理で動きを足すアプローチ）。プロのアニメーターを名乗る作者 — [ダイナ, 2026-12-18](https://note.com/brainy_serval982/n/n972e1eaedb0a)

### Inferences
- 日本の撮影用語は、モデルにそのまま通じる保証がない。言語化するなら、英語の作画用語（`on twos`、`smear frame`、`impact frame`）か、画面上で起きる現象の記述（「背景だけが横に流れ、人物は同じ位置」）に置き換えるのが、報告例に沿ったやり方と推測する。にこひゅるの観察（手前の馬は一瞬で通り過ぎ、奥はゆっくり流れ、女性はほぼ同じ位置）は、付けPANや密着マルチ的な多層の流れを、モデルが自発的に出した例と読める（無料部分）。

### Gaps
- 「付けPAN」「T.U」「T.B」「密着マルチ」「背景動画」を、プロンプト語として検証した記事は、今回取得した約35本には0件だった。noteの検索APIが使えず、タグ経由でしか探せなかったため、見落としの可能性は残る。
- 「2コマ打ち」を入れた場合と入れない場合の比較はない。

---

## Q4. 作者が共有しているショットリスト／カット割り表のテンプレートと演出ルール（カットの長さ、リズム、180度ルール、目線）

### Takeaway
共有されているテンプレートは、ほぼすべて「秒区間｜誰が・どこで・何をする｜カメラ｜セリフ｜最後の表情／終点」の行の並び。カットの長さは、45秒・16コマで約2.8秒、45秒・18カットで平均2.5秒、45秒・8カットで約5〜6秒が実例。演出ルールとしては、終点を書く、山場だけ長くする、同じ技を3回繰り返して結果だけ変える、カメラで嘘をつく、目線は仲間同士へ、が挙がっている。

### Cited Findings
- [意見・テンプレ] 25秒の縦型テンプレ：`全体：25秒・縦型9:16／主人公：同じ顔・同じ服装を全カット維持／[0-3秒] 悩みが分かる冒頭、表情は眠い／[3-8秒] 場所と状況が分かる引きの画／[8-15秒] 変化が起きる山場、カメラはゆっくり寄る／[15-21秒] 反応と表情の変化／[21-25秒] オチの表情で締め、テロップは編集で入れる`。ルールは、20〜30秒を5〜7カットに割り、CUT01から「何秒から何秒・誰が・どこで・何をする・最後の表情」を1行ずつ書く。「山場のカットだけ秒数を長く取る」。長尺生成は「全体の流れを試す」用、カット分けは「仕上げ」用 — [FujiKo, 2026-12-15](https://note.com/fujiko_studio/n/nd481a9a1bc77)
- [作者が検証] HappyWan / Renoiseの5段構成（作者のClaude Codeが書いたプロンプトもこの順だった）：「素材の役割分担 → ストーリーを1〜2文で → 秒ごとに画面を書く（『0–6 秒｜……』と区切り、動き・カメラ・セリフ）→ セリフは原文で → 最後に全体のルール」。8カット・45秒（0–5、5–9、9–14、14–20、20–28、28–33、33–38、38–45秒） — [Lily, 2026-12-15](https://note.com/bokuwalily/n/n726066eb7694)
- [又聞き] magsimich氏：AIに45秒・18カットの戦闘脚本を書かせ、「前半9カット（0〜22.5秒）と後半9カット（22.5〜45秒）に分け、1カット平均2.5秒」にする。3×3の白黒漫画風絵コンテを2枚作り、Klingに渡して「絵コンテはそのまま映すフレームではなく、順番を示す手がかりとして使え」と指示する。Diko氏は、8つの舞台をつなぎ、カットごとに秒数・カメラ位置・動き・効果音を指定。「同じ技を3回」（2カット目で決まる、6カット目で見切られる、13カット目で読みを逆手に取って勝つ）。自作の「AI映像総監督」SkillをGitHubで公開 — [Claude Codeで作る人, 2026-12-18](https://note.com/claudecode_dev/n/nc19a6c497361)
- [作者が検証] 絵コンテを画像生成AIで作るときの依頼文：`添付した2人のキャラクターが、ビルの屋上で戦うバトルシーンの絵コンテを作って。斜めに区切った3コマで、横長の1枚に。1コマ目：… 2コマ目：… 3コマ目：… キャラクターの見た目は添付画像のまま。文字やセリフは入れない。`（3コマから11秒になった） — [AI FREAK, 2026-12-15](https://note.com/ai_freak/n/n625ff477e954)
- [作者が検証] three.jsのプリビズに、タイムライン・配役・ショット一覧を並べたページ（9ショット・46秒）。「ここで決めたいのが見た目ではなく、どこから撮るか、何が画面のどこにあるか、どれくらいの時間か」。左右の向きのように編集で直せるものは作り直さない（ただし手の左右が見える場面では、反転に注意） — [IDATSUKA, 2026-12-18](https://note.com/idatsuka/n/n95f57004e725)
- [作者が検証] 目線と芝居：5人が肩を組むカットで、全員がカメラ目線の「記念写真」になった。キャラの性格（攻撃的な親友、物静かな主将）を指示に入れ、Geminiの案で「全員の目が仲間のほうへ向く」ように直した。7本目で決まった — [Mooochi, 2026-12-18](https://note.com/happy_kalmia3629/n/nf1b75bddbfbc)。気づきの芝居の間（「喜びが一段落して、ほっとしたあとに、ふとこちらに気づく」）と、主人公だけが気づき仲間は喜び続けること、を見本と指示を直して実現した — [Mooochi, 2026-12-17](https://note.com/happy_kalmia3629/n/n1b697f4780e1)
- [作者が検証] カットの終点の決め方：「短いカットで試すなら、まず『最後のコマに何が見えていてほしいか』を一つ決める」。H3の生成の頭9コマ・末尾5コマを落とし、59コマ（約2.46秒）を採用 — [IZM, 2026-12-15](https://note.com/izm_mvlab/n/n0dd634c5bd49)。終点を書くと次の場面とつなげやすい（ただし、つなぎ自体は未検証） — [Dr.アビスの自動化実験室, 2026-12-09](https://note.com/manabi_ai_note/n/n68387652a5eb)
- [作者が検証] MVの尺とのずれ：AIの出力は「『いい絵』を作るのには8秒かかる。でもMVの本編は、2.5秒で駆け抜ける」。MV全体は2分57秒・74カット — [STAILOR, 2026-12-17](https://note.com/satoc_stailor/n/n27d166b497e5)
- [作者が検証] 曲に合わせる判断：45秒の中で、どのカット（叫ぶ所か、皆が走り出す所か）にサビを置くかで、必要な尺が変わる。15秒に設定しても、8秒ちょうどに狙った動きが来る保証はない — [にこひゅる, 2026-12-18](https://note.com/nikohulu/n/n1154fe78a3ef)
- [意見] 共有用の絵コンテPNGの台紙：シーンカードに「番号・秒数・画像・被写体・カメラ・字幕」を置き、`00:00–00:04` のように区間を同じ単位で書く。未確定なら「要確認」と書く。絵とテキストの指定が食い違う（例：絵は寄り引きなのに、文は「固定」）ときは、どちらを優先するか先に決める — [えがし, 2026-12-18](https://note.com/egashi_aiwork/n/n07622ea98224)
- [意見] 画一化への指摘：Higgsfieldなどの30種以上のカメラプリセットを多くの作り手が使い回すため、「一人の演出家が全部を撮った」ように見える。「プリセットの外側にある緩急や間は、かえって目立つ」 — [Claude Codeで作る人, 2026-12-18](https://note.com/claudecode_dev/n/n5393e94d3fa3)

### Inferences
- note上の実践者は、カット長・終点・目線・同じ技の反復のような演出の文法を言葉にしてプロンプトに書くことで、長尺モデルを制御している。180度ルールの明示はまれ（`GEOGRAPHY LOCK ... never cross the axis` の1例）で、多くは3D／Blenderのプリビズでカメラ位置そのものを決めて、ルールの問題を回避している。

### Gaps
- 180度ルールや目線のつながり（視線の方向）をプロンプトで指定し、守られたかを比べた検証は見つからなかった。
- 有料記事（[DAINA 12分アニメ全プロンプト 980円](https://note.com/brainy_serval982/n/n3409275af1f5)、[OKIHIRO プロンプト5本 300円](https://note.com/okihiro_ai_lab/n/n7d2d19e9ad30)、[nikohulu 480円](https://note.com/nikohulu/n/n1154fe78a3ef)、[ak__oo カメラワーク指示テンプレート集 500円](https://note.com/ak__oo/n/n5ab8ae2e7f69)）の本体は読んでいないため、そこにあるテンプレートは未確認。
- Kling 4.5のクレジットは記事ごとに条件が違う。1080p・45秒は、Web版で675cr（[秋吉](https://note.com/akiyoshisanbass/n/n57d775732db4)）、MCP経由・50%オフ期間中で450cr（[alice](https://note.com/modern_macaw478/n/nb3c1a8e1e488)）。Higgsfieldの30秒・1080pは75cr（[OKIHIRO](https://note.com/okihiro_ai_lab/n/n7d2d19e9ad30)）。サービスや割引で違うので、比較には使えない。
