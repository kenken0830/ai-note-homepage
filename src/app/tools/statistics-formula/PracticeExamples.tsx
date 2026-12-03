export function PracticeExamples() {
  return (
    <section className="space-y-3" aria-labelledby="examples-title">
      <h2 id="examples-title" className="text-2xl font-semibold text-stone-950">例題で練習する</h2>
      <article className="space-y-2 border-t border-stone-200 pt-4">
        <h3 className="text-lg font-semibold text-stone-950">1. 陶芸の皿は平均で何分乾かす？</h3>
        <p>同じ条件で作った皿から無作為に6枚を選びました。乾燥にかかった時間は 24、26、27、29、30、32分。値は互いに影響せず、正規分布に従うとします。全体の標準偏差（ばらつきの大きさ）は不明です。全体の平均に対する95％信頼区間を求めましょう。</p>
        <details>
          <summary className="min-h-11 w-fit cursor-pointer py-2 font-semibold text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">答えと計算を見る</summary>
          <div className="space-y-2 border-l-4 border-teal-700 bg-white p-3 wrap-anywhere sm:p-4">
            <p><strong>約24.96〜31.04分。</strong> 1組の値から全体の平均の範囲を見積もります。全体の標準偏差が不明なので、t を使う信頼区間です。</p>
            <p>平均は (24 ＋ 26 ＋ 27 ＋ 29 ＋ 30 ＋ 32) ÷ 6 ＝ 168 ÷ 6 ＝ 28分。平均からのずれは −4、−2、−1、1、2、4分。ずれを二乗して足すと 16 ＋ 4 ＋ 1 ＋ 1 ＋ 4 ＋ 16 ＝ 42 です。</p>
            <p>標本（集めたデータ）の標準偏差は √(42 ÷ 5) ＝ √8.4 ≈ 2.898分。標準誤差（平均のぶれの目安）は √8.4 ÷ √6 ＝ √1.4 ≈ 1.183分です。</p>
            <p>自由度は標本の大きさから1を引いた数で、6 − 1 ＝ 5。95％の区間を作る t の表の値は約2.571です。28 ± 2.571 × √1.4 ≈ 28 ± 3.04 なので、両端は約24.96分と31.04分です。</p>
            <p>95％信頼区間とは、同じ手順で標本を取り直して区間を作ると、そのうち約95％が全体の平均を含む方法で作った区間です。</p>
          </div>
        </details>
      </article>
      <article className="space-y-2 border-t border-stone-200 pt-4">
        <h3 className="text-lg font-semibold text-stone-950">2. 案内板を替えると、道を探す時間は変わる？</h3>
        <p>無作為に選んだ5人が、案内板を替える前と後に入口までの道を探しました。差は「後 − 前」で、順に −1、1、2、3、5秒。人ごとの結果は互いに影響せず、差は正規分布に従うとします。全体での差の標準偏差は不明です。平均の差が0秒と違うといえるか、5％を基準に調べましょう。</p>
        <details>
          <summary className="min-h-11 w-fit cursor-pointer py-2 font-semibold text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">答えと計算を見る</summary>
          <div className="space-y-2 border-l-4 border-teal-700 bg-white p-3 wrap-anywhere sm:p-4">
            <p><strong>このデータでは、平均の差が0秒と違うとはいえません。</strong> 同じ人の前後なので、人ごとの「後 − 前」を1組の値として、対応のある t 検定を使います。</p>
            <table className="w-full max-w-md border-y border-stone-200 text-left text-sm leading-5 tabular-nums">
              <caption className="sr-only">時間の差と平均からのずれ</caption>
              <thead className="bg-stone-50 text-stone-950">
                <tr>
                  <th scope="col" className="px-1 py-2 sm:px-2">差（秒）</th>
                  <th scope="col" className="px-1 py-2 sm:px-2">差 − 平均（秒）</th>
                  <th scope="col" className="px-1 py-2 sm:px-2">ずれの二乗</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 [&_td]:px-1 [&_td]:py-1 sm:[&_td]:px-2">
                <tr><td>−1</td><td>−3</td><td>9</td></tr>
                <tr><td>1</td><td>−1</td><td>1</td></tr>
                <tr><td>2</td><td>0</td><td>0</td></tr>
                <tr><td>3</td><td>1</td><td>1</td></tr>
                <tr><td>5</td><td>3</td><td>9</td></tr>
              </tbody>
            </table>
            <p>差の平均は (−1 ＋ 1 ＋ 2 ＋ 3 ＋ 5) ÷ 5 ＝ 10 ÷ 5 ＝ 2秒。ずれの二乗の合計は20です。差の標準偏差は √(20 ÷ 4) ＝ √5秒。標準誤差は √5 ÷ √5 ＝ 1秒です。</p>
            <p>比較に使う値は t ＝ (2 − 0) ÷ 1 ＝ 2。自由度は 5 − 1 ＝ 4。5％で両側（増える側と減る側の両方）を見る境目は約2.776です。|2| ＜ 2.776 なので、平均の差が0秒という仮定を退けられません。</p>
          </div>
        </details>
      </article>
      <article className="space-y-2 border-t border-stone-200 pt-4">
        <h3 className="text-lg font-semibold text-stone-950">3. 紙テープの長さは基準の80 cmと違う？</h3>
        <p>機械で切る紙テープの長さは正規分布に従い、全体の標準偏差は10 cmと分かっています。無作為に選んだ16本の平均は74 cmで、長さは互いに影響しないとします。全体の平均が80 cmと違うといえるか、5％を基準に調べましょう。</p>
        <details>
          <summary className="min-h-11 w-fit cursor-pointer py-2 font-semibold text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">答えと計算を見る</summary>
          <div className="space-y-2 border-l-4 border-teal-700 bg-white p-3 wrap-anywhere sm:p-4">
            <p><strong>5％を基準にすると、全体の平均が80 cmという仮定を退けられます。</strong> 1組の平均を基準と比べ、全体の標準偏差が分かっているので、1標本 z 検定です。</p>
            <p>標準誤差は 10 ÷ √16 ＝ 10 ÷ 4 ＝ 2.5 cm。基準との差は 74 − 80 ＝ −6 cm。比較に使う値は z ＝ −6 ÷ 2.5 ＝ −2.4 です。</p>
            <p>5％で両側（長い側と短い側の両方）を見る境目は約1.960です。|−2.4| ＝ 2.4 ＞ 1.960 なので、平均が80 cmという仮定を退けます。5％は、その仮定が正しいときに誤って退ける確率として先に決めた値です。</p>
          </div>
        </details>
      </article>
    </section>
  );
}
