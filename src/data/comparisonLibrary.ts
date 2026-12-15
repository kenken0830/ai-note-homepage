export type Candidate = {
  name: string;
  url: string;
  ja: [task: string, billing: string, check: string];
  en: [task: string, billing: string, check: string];
};

type Field = {
  ja: [exercise: string, unit: string];
  en: [exercise: string, unit: string];
  candidates: Candidate[];
};

export const fields: Record<string, Field> = {
  "voice": {
    ja: ["「午後3時、B棚に12個」。5人中何人が3項目すべて正解？", "台本"],
    en: ["“3 pm, shelf B, 12 units.” How many of five listeners get all three?", "script"],
    candidates: [
      {
        name: "ElevenLabs",
        url: "https://elevenlabs.io/pricing",
        ja: ["台本を声色違いで試す","Free 月1万クレジット","声とモデルを固定し、読み直し後の残量と公開条件を確認"],
        en: ["Audition voices for one script","Free · 10k credits/month","Fix the voice and model. Check remaining credits after retakes and publication terms."],
      },
      {
        name: "Google Cloud TTS",
        url: "https://cloud.google.com/text-to-speech/pricing",
        ja: ["原稿をまとめて音声化","音声別の文字数またはトークン","文字課金では空白・改行を含める。Gemini系は入出力を分ける"],
        en: ["Batch narration","Characters or tokens by voice","Count spaces and newlines for character billing. Price Gemini input and output separately."],
      },
      {
        name: "Amazon Polly",
        url: "https://aws.amazon.com/polly/pricing/",
        ja: ["AWS上で定型案内を更新","エンジン別の処理文字数","標準とニューラルで同じ地名を読み、差し替える文だけを再生成"],
        en: ["Refresh notices on AWS","Characters by engine","Compare place names on standard and neural voices. Regenerate changed lines only."],
      },
    ],
  },
  "video": {
    ja: ["10秒の店舗映像を3回つなぐ。2か所の継ぎ目で看板の文字が変わらないか？", "採用秒"],
    en: ["Loop a ten-second shop shot three times. Does the sign survive both cuts?", "usable second"],
    candidates: [
      {
        name: "Runway",
        url: "https://runwayml.com/pricing",
        ja: ["静止画から動きを試す","プラン・生成クレジット","採用10秒に必要な試行回数を記録。カメラ移動で商品の文字が崩れないか"],
        en: ["Animate a still","Plan and generation credits","Log attempts per ten usable seconds. Inspect packaging text during a camera move."],
      },
      {
        name: "Adobe Firefly",
        url: "https://www.adobe.com/products/firefly.html",
        ja: ["背景を作り編集素材にする","生成クレジットと契約枠","使うモデルを記録し、被写体の輪郭と既存映像の色を合わせる手間を測る"],
        en: ["Create backgrounds for edits","Generative credits and plan","Note the model and time spent matching edges and color to existing shots."],
      },
      {
        name: "DaVinci Resolve",
        url: "https://www.blackmagicdesign.com/products/davinciresolve",
        ja: ["実写やCGの色と音を仕上げる","無償版／Studio購入","同じ素材を無償版で書き出し、必要な効果や形式が使えるか確かめる"],
        en: ["Grade and mix existing shots","Free edition or Studio purchase","Export the same footage in the free edition. Check required effects and formats."],
      },
    ],
  },
  "development": {
    ja: ["入力は空欄・0・1。表示は未入力・0個・1個。再読込後も同じか？", "採用した修正"],
    en: ["Enter blank, 0 and 1. Do missing, zero and one survive reload?", "accepted fix"],
    candidates: [
      {
        name: "GitHub Copilot",
        url: "https://github.com/features/copilot/plans",
        ja: ["既存リポジトリの修正支援","利用者とプラン別の利用枠","変更対象外のファイル数とレビュー後の再修正時間を数える"],
        en: ["Modify an existing repository","Seats and plan allowance","Count unrelated files edited and time spent fixing review findings."],
      },
      {
        name: "VS Code",
        url: "https://code.visualstudio.com/",
        ja: ["手動編集を基準に工数を測る","エディター無償・拡張は別","AI拡張を切り、検索からテストまでの時間を測って短縮幅の基準にする"],
        en: ["Establish a manual baseline","Free editor, extensions separate","Disable AI extensions and time the path from search to passing tests."],
      },
      {
        name: "Google Antigravity",
        url: "https://antigravity.google/pricing/",
        ja: ["エディターで関数とテストを補う","無料枠は週ごとに更新・有料プランあり","空欄とゼロを区別するテストを先に用意し、提案が両方を通るか確認"],
        en: ["Draft functions and tests in an editor","Weekly free quota or paid plan","Write tests for empty and zero values first. Run both against the suggestion."],
      },
    ],
  },
  "gpu": {
    ja: ["同じ24フレームを2回処理。欠損ゼロの出力だけ採用する。", "完成セット"],
    en: ["Render 24 frames twice. Count only sets with no missing frames.", "complete set"],
    candidates: [
      {
        name: "Runpod",
        url: "https://www.runpod.io/pricing",
        ja: ["専用インスタンスで連続処理","Pod稼働時間と保存領域","処理終了後の停止までと、残したディスクの料金を分ける"],
        en: ["Run continuous jobs on a Pod","Pod runtime and storage","Separate time to shutdown from the cost of retaining a disk."],
      },
      {
        name: "Vast.ai",
        url: "https://vast.ai/",
        ja: ["複数の貸し手機材から選ぶ","募集ごとの時間・転送・保存","同じGPU名でも回線と地域をそろえ、素材転送から回収まで測る"],
        en: ["Choose between marketplace hosts","Offer-specific time, traffic and disk","Match region and bandwidth as well as GPU. Time upload through download."],
      },
      {
        name: "Modal",
        url: "https://modal.com/pricing",
        ja: ["短い処理を関数単位で呼ぶ","GPU・CPU・メモリの利用時間","初回起動と連続実行を別に測り、待機分を含む請求を確認"],
        en: ["Run short functions on demand","GPU, CPU and memory time","Measure cold and warm runs separately and check billed idle time."],
      },
    ],
  },
  "3d": {
    ja: ["座面45cmの椅子。読み込み後の差が1cm以内で、脚が床に接するか？", "使用素材"],
    en: ["Import a chair with a 45 cm seat. Are all legs grounded and height within 1 cm?", "usable asset"],
    candidates: [
      {
        name: "Meshy",
        url: "https://www.meshy.ai/pricing",
        ja: ["ラフから小物の形を試す","Free 月100クレジット","生成後に必要な変換、ダウンロード枠、公開範囲を先に確認"],
        en: ["Prototype props from a sketch","Free · 100 credits/month","Check conversion costs, download limits and visibility before starting."],
      },
      {
        name: "Fab",
        url: "https://www.fab.com/",
        ja: ["既製の背景素材を探す","素材ごとの価格とライセンス","購入前に形式・縮尺・利用条件を読み、読み込み後の材質修正を見積もる"],
        en: ["Source ready-made environments","Per listing and license","Check format, scale and usage terms. Budget for material fixes after import."],
      },
      {
        name: "Tripo",
        url: "https://www.tripo3d.ai/pricing",
        ja: ["参照画像から立体を起こす","プラン別クレジット","正面写真に写らない背面と脚の接地を確認し、再生成と手修正を比較"],
        en: ["Reconstruct an object from a photo","Plan credits","Inspect hidden surfaces and foot contact. Compare retry time with manual repair."],
      },
    ],
  },
  "hosting": {
    ja: ["月4回更新、月1万表示を24か月。更新料込みの総額を24で割る。", "運用月"],
    en: ["Four deploys and 10,000 views per month for two years. Divide total including renewals by 24.", "month"],
    candidates: [
      {
        name: "Vercel",
        url: "https://vercel.com/pricing",
        ja: ["Next.jsで変更案を確認","プラン・利用者・追加使用量","商用利用条件を先に読み、プレビューと本番の転送量を分ける"],
        en: ["Preview Next.js changes","Plan, seats and extra usage","Read commercial terms and separate preview traffic from production."],
      },
      {
        name: "Netlify",
        url: "https://www.netlify.com/pricing/",
        ja: ["更新の多いサイトを配信","プランと利用クレジット","月の公開回数と画像転送を分けて集計し、上限到達時の動作を確認"],
        en: ["Publish frequent site updates","Plan and usage credits","Count deploys and image traffic separately. Check behavior at the limit."],
      },
      {
        name: "Cloudflare Pages",
        url: "https://pages.cloudflare.com/",
        ja: ["静的な作品集を配信","ビルド枠・動的処理は別計算","画像一覧と検索処理を分け、Functionsを呼ぶページ数を調べる"],
        en: ["Serve a static portfolio","Build quota plus dynamic usage","Separate gallery views from search and count pages invoking Functions."],
      },
    ],
  },
  "transcription": {
    ja: ["「担当は青木、金曜までに10個、訂正12個」。旧数量を残さず3項目を抽出できるか？", "会議"],
    en: ["“Alex owns this. Ten by Friday, correction, twelve.” Recover all three fields without the old count.", "meeting"],
    candidates: [
      {
        name: "Notta",
        url: "https://www.notta.ai/en/pricing",
        ja: ["録音を日本語の議事録にする","文字起こし時間・ファイル枠","会議全体が1回の上限に収まるか、話者名を直した後に書き出せるか"],
        en: ["Turn Japanese recordings into minutes","Minutes and file quotas","Check the single-session cap and export after correcting speaker names."],
      },
      {
        name: "Otter",
        url: "https://otter.ai/pricing",
        ja: ["英語会議の担当を追う","Basic 月300分","1件の時間制限とインポート枠を分けて、発言者と期限を照らし合わせる"],
        en: ["Track owners in English meetings","Basic · 300 minutes/month","Check session and import caps separately. Verify speakers and due dates."],
      },
      {
        name: "Whisper",
        url: "https://github.com/openai/whisper",
        ja: ["手元の環境で音声を処理","公開モデル・計算資源と作業時間","処理時間に加えて話者割り当てと要約を別工程として測る"],
        en: ["Transcribe locally","Open model, compute and labor","Time speaker labeling and summarization separately from transcription."],
      },
    ],
  },
  "music": {
    ja: ["20秒のサビを2機種で聴く。両方で声が埋もれた位置を記録する。", "完成曲"],
    en: ["Check a 20-second chorus on two devices. Log where vocals disappear on both.", "finished track"],
    candidates: [
      {
        name: "LANDR",
        url: "https://www.landr.com/online-audio-mastering",
        ja: ["複数の曲の音量感を合わせる","マスター書き出し形式と契約","曲順で連続再生し、低音とボーカルの聞こえ方が急変しないか確認"],
        en: ["Match a set of songs","Master formats and plan","Play tracks in sequence and check for jumps in bass or vocal presence."],
      },
      {
        name: "eMastered",
        url: "https://emastered.com/",
        ja: ["参照曲を基準に仕上げる","契約期間とダウンロード条件","参照曲と同じ再生音量で比較し、サビの歯擦音を秒数で記録"],
        en: ["Master against a reference","Term and download conditions","Match playback levels and log sibilance timestamps in the chorus."],
      },
      {
        name: "Audacity",
        url: "https://www.audacityteam.org/",
        ja: ["自分で波形を編集して調整","無償・手作業の時間","元音源を残し、音量調整と書き出しを別々に計時する"],
        en: ["Edit and adjust audio manually","Free software plus labor","Keep the original. Time level adjustment and export separately."],
      },
    ],
  },
  "equipment": {
    ja: ["「右の棚に7箱」を3条件で録る。位置と数量が聞こえた条件を数える。", "採用テイク"],
    en: ["Record “seven boxes on the right” three ways. Count takes with both details audible.", "usable take"],
    candidates: [
      {
        name: "RØDE NT-USB+",
        url: "https://rode.com/en-us/products/nt-usb-plus",
        ja: ["卓上で声を加工して録る","本体と設置用品","処理を切った音と入れた音を残し、語尾の欠けを聞く"],
        en: ["Record a processed desk vocal","Mic and mounting gear","Compare dry and processed takes for clipped word endings."],
      },
      {
        name: "RØDE NT-USB Mini",
        url: "https://rode.com/en-us/products/nt-usb-mini",
        ja: ["狭い机でUSB収録","本体・必要ならアーム","付属台とアームで同じ文章を読み、打鍵振動を比べる"],
        en: ["Record over USB at a small desk","Mic and optional arm","Read the same lines on a stand and arm. Compare keyboard vibration."],
      },
      {
        name: "Shure SM58",
        url: "https://www.shure.com/en-US/products/microphones/sm58",
        ja: ["手持ちで声を近くから録る","本体・XLRケーブル・入力機器","入力ゲインを合わせ、持ち替え時の雑音と息の吹き込みを比べる"],
        en: ["Record close handheld vocals","Mic, XLR cable and interface","Match input gain. Compare handling noise and plosives."],
      },
    ],
  },
  "education": {
    ja: ["別の10秒動画で字幕を2枚作る。見本を開き直した回数を記録する。", "習得した操作"],
    en: ["Add two captions to a new ten-second clip. Count how often you reopen the lesson.", "skill mastered"],
    candidates: [
      {
        name: "Coursera",
        url: "https://www.coursera.org/",
        ja: ["順序立てて基礎を学ぶ","講座または受講プラン","課題提出と修了証の条件を分け、期限内に確保できる演習時間を計算"],
        en: ["Follow a structured curriculum","Course or subscription","Separate assessment and certificate requirements. Budget practice time before deadlines."],
      },
      {
        name: "Udemy",
        url: "https://www.udemy.com/",
        ja: ["特定ソフトの操作を習う","講座購入または対象の定額枠","講座の対象バージョンと自分の画面をプレビューで照合"],
        en: ["Learn a specific application","Course purchase or eligible plan","Match the version in the preview to the software you use."],
      },
      {
        name: "Skillshare",
        url: "https://www.skillshare.com/en/",
        ja: ["作品を作りながら学ぶ","会員期間","完成例とプロジェクトを確認し、手持ち素材だけで再現できるか試す"],
        en: ["Learn by making a project","Membership term","Check the class project and repeat it with your own materials."],
      },
    ],
  },
  "automation": {
    ja: ["架空の受付A・B・Bを処理。台帳2行、通知下書き2件、外部送信0件が合格。", "完了した受付"],
    en: ["Process A, B, B as mock requests. Expect two records, two draft notifications and zero sends.", "completed request"],
    candidates: [
      {
        name: "n8n",
        url: "https://n8n.io/pricing/",
        ja: ["分岐の多い業務フローを組む","クラウドはワークフロー実行数","Starterの月2,500実行を基準に、再実行と別フロー起動の消費を確認"],
        en: ["Build branching workflows","Cloud workflow executions","Check retries and subflows against 2,500 monthly Starter executions."],
      },
      {
        name: "Zapier",
        url: "https://zapier.com/pricing",
        ja: ["複数アプリに順次転記する","成功した対象アクションのタスク数","受付1件で何回の書き込みが起こるか、除外処理を分けて数える"],
        en: ["Pass records between apps","Billable successful actions","Count writes per request and separate exempt steps."],
      },
      {
        name: "Make",
        url: "https://www.make.com/en/pricing",
        ja: ["一覧を複数の行に分けて処理","モジュールごとのクレジット","配列の件数を1件から10件に変え、後続の処理量を確認"],
        en: ["Process lists one row at a time","Credits by module","Increase the array from one to ten items and inspect downstream usage."],
      },
    ],
  },
};
