export const questions = [
  {
    routeLabel: "知りたいこと",
    title: "何を知りたいですか？",
    help: "全体の平均を見積もるか、全体の平均が基準と違うかを調べるか、どちらですか？",
    options: [
      {
        value: "interval",
        label: "平均の範囲を見積もる",
        hint: "例：皿を乾かす時間の平均は、何分から何分くらい？",
      },
      {
        value: "test",
        label: "平均を基準と比べる",
        hint: "例：紙テープの平均は、基準の長さと違う？",
      },
    ],
  },
  {
    routeLabel: "値の組み方",
    title: "どんな値を使いますか？",
    help: "同じ人や物を2回測った場合は、対象ごとに「後 − 前」を出してから平均します。",
    options: [
      {
        value: "single",
        label: "1組の測定値",
        hint: "例：皿1枚につき、乾かす時間を1回測る。",
      },
      {
        value: "paired",
        label: "同じ対象の前後の差",
        hint: "例：同じ人について、案内板を替える前と後の時間を引く。",
      },
    ],
  },
  {
    routeLabel: "標準偏差",
    title: "全体の標準偏差は分かっていますか？",
    help: {
      single: "標準偏差は、値のばらつきの大きさです。ここでは、集めた値の元になった全体について考えます。",
      paired: "標準偏差は、値のばらつきの大きさです。前後それぞれの値ではなく、対象ごとの「後 − 前」の差について考えます。",
    },
    options: [
      {
        value: "known",
        label: "全体の標準偏差が分かる",
        hint: "問題文などで、全体の値として与えられている。",
      },
      {
        value: "estimated",
        label: "手元の値から見積もる",
        hint: "分かっているのは手元のデータや、そこから計算した標準偏差。",
      },
    ],
  },
] as const;

export function getFormulaResult([goal, data, spread]: readonly string[]) {
  const interval = goal === "interval";
  const paired = data === "paired";
  const known = spread === "known";
  const letter = known ? "z" : "t";
  const mean = paired ? "差の平均" : "手元の平均";
  const deviation = known ? "全体の標準偏差" : "標本の標準偏差";
  const standardError = `${deviation} ÷ √n`;
  const subject = paired ? "平均の差" : "平均";
  const testName = paired
    ? (known ? "差に対する1標本 z 検定" : "対応のある t 検定")
    : `1標本 ${letter} 検定`;
  const dataReason = paired
    ? "対象ごとに「後 − 前」を出し、その差で計算します。"
    : "測った値から手元の平均を出します。";
  const spreadReason = known
    ? "全体の標準偏差を使うので z を選びます。"
    : "手元の値から標準偏差を見積もるので t を選びます。";
  const goalReason = interval
    ? "信頼区間は、全体の平均を見積もるための範囲です。"
    : "検定は、全体の平均が基準と違うといえるかを調べる方法です。";
  const count = paired ? "対象の組数" : "測った値の個数";
  const tNote = "標本は集めたデータのことです。t の式は n が2以上で、標本の標準偏差が0より大きい場合に使います。";
  const goalNote = interval
    ? `c は95％の信頼区間を作るための表の値${known ? "（約1.960）" : "（自由度 n − 1 の t の表で調べる）"}です。`
    : `基準は比べたい平均です${paired ? "（前後で差がないかを見るときは0）" : ""}。違いを両向きに調べるときは、${letter} の絶対値（符号を外した値）を表の境目と比べます。${known ? "" : "t の表では自由度 n − 1 の行を見ます。"}`;

  return {
    title: interval ? `${subject}の95％信頼区間（${letter}）` : testName,
    formula: interval
      ? `${mean} ± c × (${standardError})`
      : `${letter} ＝ (${mean} − 基準) ÷ (${standardError})`,
    reason: `${dataReason}${spreadReason}${goalReason}`,
    terms: `n は${count}です。√n は n の平方根です。${known ? "" : tNote}${goalNote}`,
  };
}
