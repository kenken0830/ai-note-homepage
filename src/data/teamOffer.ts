/**
 * 複数人で使う時の値段の「案」。売ると決まるまで公開しない。
 * 環境の旗 NEXT_PUBLIC_TEAM_OFFER=1 で組み立てた時だけ、/for-work に出る。
 */
export const teamOfferOn = process.env.NEXT_PUBLIC_TEAM_OFFER === "1";

const unit = 2980;
export const teamOffer = {
  unit,
  /** 画面の部品には文を書かない（公開版のファイルに、この案が残らないように） */
  labels: {
    seats: "使う人数",
    name: "宛名（書かなくてもよい）",
    nameNote: "この画面の中だけで使います。送りも残しもしません。",
    heading: "見積（案）",
    product: "品名",
    quantity: "数量",
    unit: "単価（1人分）",
    total: "合計",
    print: "見積（案）を印刷",
  },
  open: ["決まっていない事", "見積番号、有効期限、発行する人、税の書き方、支払いの方法。決まるまで、正式な見積としては使えません。"],
  tiers: [1, 5, 10, 50, 100].map((seats) => ({ seats, total: seats * unit })),
};
