export const showcase=[
 ["Y1-wIiWqDG0","映像","Film","教室にシャボン玉は何個入る？","How many bubbles fill a classroom?","教室の体積と泡の大きさから見積もる映像。最初に自分の予想を立ててみてください。","Estimate the answer before watching the calculation.","video"],
 ["7NR2oSgo5Bo","作業用BGM","Lofi","夜の机でうたた寝する猫","A sleeping cat at midnight","Sunoで作った音楽とRunwayで動かした背景。作業中に気になる動きや音の変化を聴き比べてください。","A Suno soundtrack and a Runway background. Listen for changes that might break your focus.","music"],
 ["zPE-xf_e9qE","音楽","Music","Resonant Steel","Resonant Steel","27分35秒のDJセット。仕上がりは平均 −14.41 LUFS、真のピーク −1.65 dBTP。曲のつなぎ目を聴いてみてください。","A 27 min 35 sec mix measured at −14.41 LUFS integrated and −1.65 dBTP. Listen to the transitions.","music"],
 ["GrTqkZwqJho","英語ナレーション","Narration","定期処理を英語で説明する","Explaining scheduled tasks","英語ナレーションの消費記録は5,048文字。固有名詞と文の間に注目してください。","The voice record shows 5,048 characters. Listen for proper names and pauses.","voice"],
 ["L9DzJU1QZAM","日本語ナレーション","Japanese narration","問いの余韻","A question of housing","判例を扱う語り。長い一文をどこで区切っているか、音で確かめられます。","Listen to how the narrator breaks up a long sentence in a legal story.","voice"]
] as const;
export const projects=[
 ["漫画で学ぶ","Read a comic","CSVを開くと電話番号の先頭の0が消える理由","How to keep leading zeros in Excel · Japanese","https://note.com/life_to_ai/n/n5b84d8fa5685"],
 ["ゲーム制作","Game assets","ネオンのパーツ3点を無料で試す","Try three free neon props on BOOTH","https://d-studio.booth.pm/items/8516290"],
 ["アプリ","Web app","3問で統計の式を選ぶ","Choose a statistics formula · Japanese","/tools/statistics-formula"],
 ["Factory OS","Factory OS","注文と入金を照合する","Match orders and payments · Japanese","/tools/payment-check"],
 ["議事録","Minutes","会議メモを決定事項と宿題に分ける","Turn notes into action items · Japanese","/ai-use-cases/meeting-notes-to-minutes"]
] as const;
export const signalKit="https://d-studio.booth.pm/items/8669280";


// 作品ページの区切りごとの見出しラベル（日本語／英語）。
export const studioLabels={
 stage:["自社の作例と3D素材","D-Studio / 3D assets"],
 signal:["01　3D素材","01 / 3D asset"],
 shop:["02　配置を試す","02 / Layout sketch"],
 screen:["03　映像と音","03 / Film and sound"],
 tasks:["04　自分で試す","04 / Hands on"],
 kit:["3D素材　コンビニ内装キット","D-Studio / Environments"]
} as const;

// よるべマート（FBX版）の組み立て手順と、購入前に確認すること。[日本語, 英語]
export const yorubeSteps=[
 ["床と壁を1点ずつ読み込み、人物と大きさを合わせる。","Import one floor and a wall into your editor. Check scale before duplication."],
 ["入口の向かいに冷蔵ケースを置き、レジまで通路を残す。","Place the cooler opposite the entrance and keep a clear path to the register."],
 ["棚を複製し、きれいな版と古びた版を入れ替えて雰囲気を変える。","Duplicate the shelf. Switch clean and worn pieces to change the mood."]
] as const;
export const yorubeFacts=[
 ["向いている人","Good fit","コンビニの内装を一から作る時間を減らし、棚の並びや店の雰囲気を自分で決めたい人。","You want to build a Japanese convenience store from modular parts and set your own layout."],
 ["向かない人","Not a fit","すぐ遊べる完成ステージを探している方には向きません。","Skip this kit if you need a playable level out of the box."],
 ["収録内容","Included","FBX 291本。基本部品122種の通常版と古びた版、分離扉6本、商品小物41本です。","291 FBX files. Two finishes for 122 base pieces, six separate doors and 41 props."],
 ["含まれないもの","Not included","完成シーン、Unityプレハブ、当たり判定は含みません。","No assembled scene, Unity prefabs or colliders."],
 ["未確認のこと","Not verified","このFBX版をUnity・Unreal Engineに取り込めるかは未確認です。","Import into Unity and Unreal Engine has not been verified for this FBX edition."],
 ["価格","Price","確認時の価格は2,980円。最新の価格と利用規約はBOOTHで確認してください。","Listed at JPY 2,980 when checked. Verify current pricing and licensing at BOOTH."]
] as const;
