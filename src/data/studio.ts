export type Work={
 id:string;
 /** 公開の予約がある作品。この時刻を過ぎて、YouTubeで開ける事を確かめてから載せる */
 publishAt?:string;
 poster:string;
 alt:readonly [string,string];
 title:readonly [string,string];
 body:readonly [string,string];
};
export type WorkGroup={
 id:"places"|"anime"|"music"|"explain";
 title:readonly [string,string];
 note:readonly [string,string];
 items:readonly Work[];
};

// 作品ページと商品ページに載せる動画。見られなくなった物は src/lib/publicWorks.ts が自動で外す。
export const workGroups:readonly WorkGroup[]=[
 {id:"places",title:["街と宿を、3Dで","Towns and inns in 3D"],
  note:["宿の建物と中は、想像で作ったものです。実在の宿ではありません。","The inns are imagined, not real places to stay."],
  items:[
   {id:"a4QlRqkQJvU",publishAt:"2026-12-27T19:00:00+09:00",poster:"/works/yunoyado.jpg",
    alt:["雨上がりの夕暮れに灯りがともる、木造三階建ての宿","A three-storey wooden inn glowing at dusk after rain"],
    title:["湯の宿","Yu no Yado, a hot-spring inn"],
    body:["木造三階建ての宿を1軒、瓦や障子の灯り、ぬれた石畳まで作り込みました。","One wooden inn, modelled down to the roof tiles, the light behind the paper screens and the wet paving."]},
   {id:"K1BTj-rjfDs",publishAt:"2026-12-29T19:00:00+09:00",poster:"/works/yunoyado-ue.jpg",
    alt:["Unreal Engineで描いた湯の宿の夕景","The same inn rendered in Unreal Engine"],
    title:["湯の宿　Unreal Engine版","Yu no Yado in Unreal Engine"],
    body:["同じ宿をUnreal Engineに移して撮りました。光とぬれた地面の見え方を比べられます。","The same inn moved into Unreal Engine. Compare the light and the wet ground."]},
   {id:"SMx6HUmoS7w",publishAt:"2026-12-26T19:00:00+09:00",poster:"/works/gion.jpg",
    alt:["夕暮れの祇園白川と、川沿いの町家","Gion Shirakawa at dusk with townhouses along the canal"],
    title:["京都・祇園　歩いて入れる宿","Gion, Kyoto: walking into an inn"],
    body:["国の3Dデータと地図から白川の街並みを起こし、川沿いを歩いて宿の暖簾をくぐります。","We rebuilt the Shirakawa streets from open 3D city data, then walk along the canal and into an inn."]},
   {id:"3nfCyZGj2u8",publishAt:"2026-12-25T19:00:00+09:00",poster:"/works/asakusa.jpg",
    alt:["夜の浅草寺と、その向こうに広がる東京の灯り","Senso-ji at night with the lights of Tokyo behind it"],
    title:["浅草から日本列島まで","From Asakusa to the whole of Japan"],
    body:["国が公開している3Dの街のデータ、約2,761万棟を1本の映像にしました。窓の灯りや人は演出です。","About 27.61 million buildings from Japan’s open 3D city data in one film. Window lights and people are added."]},
  ]},
 {id:"anime",title:["物語のアニメ","Animated stories"],
  note:["声は日本語です。","Voices are in Japanese."],
  items:[
   {id:"wEDPrQr_urI",poster:"/works/nankai.jpg",
    alt:["食堂のカウンターに並ぶ少年と大人、二つの丼","A boy and a grown-up at a diner counter with two bowls"],
    title:["何回でも","As Many Times as You Like"],
    body:["父の最後の留守電を、聞けないままでいる人の話。5分20秒。","Someone who still cannot listen to a father’s last voicemail. 5 min 20 s."]},
   {id:"XlGdUW-9ME8",poster:"/works/tonton.jpg",
    alt:["不安そうに壁の方を見る少女と「毎日五時、となりの壁が鳴る。」の文字","A worried girl facing the wall, with the Japanese title text"],
    title:["トントン","Tonton"],
    body:["ピアノを弾くと、となりの壁が鳴る。怒られていると思っていた少女の話。5分27秒。","Every time she plays the piano, someone knocks on the wall next door. 5 min 27 s."]},
  ]},
 {id:"music",title:["曲に合わせた映像","Visuals cut to music"],
  note:["曲の拍に合わせて、光と動きを付けています。","Light and movement follow the beat."],
  items:[
   {id:"kz0f5ywLk8w",poster:"/works/kuroikagami.jpg",
    alt:["青と赤の光をまとった、黒い鏡の顔の巨人","A giant with a black mirror face lit in blue and red"],
    title:["Midnight Voltage　黒い鏡の巨人","Midnight Voltage"],
    body:["テクノの曲に合わせた4K映像。4分19秒、言葉はありません。","A 4K visual for a techno track. 4 min 19 s, no words."]},
  ]},
 {id:"explain",title:["しくみを見せる動画","Explainers"],
  note:["","In Japanese."],
  items:[
   {id:"RD0hvF7ECjQ",poster:"/works/tsuki.jpg",
    alt:["月面の駅の看板と、地球を見上げる人","A station sign on the Moon and a figure looking up at Earth"],
    title:["もし終電が、本当に月まで走ったら？","What if the last train really ran to the Moon?"],
    body:["何日かかるかを先に計算し、その数字に合わせて3Dの場面を作りました。4分42秒。","We worked out the numbers first, then built the 3D scenes around them. 4 min 42 s."]},
  ]},
];

// 作品ページの最初の大きな絵の候補。先に書いた物から、公開されている物を使う（湯の宿 → 何回でも）
export const leadWorks:readonly string[]=["a4QlRqkQJvU","wEDPrQr_urI"];

// 前からある作品。文字のリンクで載せる。[番号, 種類, 種類(英), 題, 題(英)]
export const olderWorks=[
 ["kpeF5XCZ-Ao","作り方","Walkthrough","AIに頼んで作った、ゲームの作り方","How we made a game by asking AI · Japanese"],
 ["zPE-xf_e9qE","音楽","Music","Resonant Steel　27分のDJセット","Resonant Steel, a 27-minute DJ set"],
 ["Y1-wIiWqDG0","映像","Film","教室にシャボン玉は何個入る？","How many bubbles fill a classroom? · Japanese"],
 ["L9DzJU1QZAM","語り","Narration","問いの余韻　仮設住宅の期限後も住み続けたら","A question of housing, a legal story · Japanese"],
 ["7NR2oSgo5Bo","作業用BGM","Lofi","夜の机でうたた寝する猫","A sleeping cat at midnight"],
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
 stage:["自社で作って、公開している作品","Our own published work"],
 signal:["02　3D素材","02 / 3D asset"],
 shop:["03　配置を試す","03 / Layout sketch"],
 screen:["01　映像と音","01 / Film and sound"],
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
