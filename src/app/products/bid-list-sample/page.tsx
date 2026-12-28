import type { Metadata } from "next";
import { CtaButton } from "@/components/CtaButton";
import { bidList } from "@/data/storeProducts";
import "./sample.css";

// kumu_mihon.py が 見本ページ.html から作る。手で直さない。
const title = "国の清掃の入札 2027年1〜6月 地域別の件数と3件の確認例";
const description =
  "国の入札準備表・清掃版881件の地域別の件数と、調達ポータルで今の公告を探した3件の結果。買う前の確認用です。";
const canonical = "/products/bid-list-sample";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "ja_JP", type: "website" },
  twitter: { title, description },
};

export default function BidListSamplePage() {
  return (
    <main className="tm-shell">
      <div className="bid-sample">
        <h1>
          {"国の清掃の入札、あなたの地域は何件か。買う前に見られる見本です"}
        </h1>
        <p className="lead">
          {"国の入札資格（全省庁統一資格の「役務の提供等」）を持っていて、2027年度の清掃の仕事を探す会社に向けたページです。「国の入札準備表」清掃版881件の地域別の数と、3件を調達ポータルで実際に探した結果を載せました。"}
        </p>
        <p className="when">
          {"2026年12月24日時点の資料で作った表の、第2版（12月28日）。公告の確認は2026年12月28日。"}
        </p>
        <div className="sum">
          <div>
            <b>
              {"881件"}
            </b>
            <span>
              {"清掃版の全部"}
            </span>
          </div>
          <div>
            <b>
              {"800件"}
            </b>
            <span>
              {"公告の目安が2027年1〜2月"}
            </span>
          </div>
          <div>
            <b>
              {"264件"}
            </b>
            <span>
              {"県が分からない行"}
            </span>
          </div>
        </div>
        <h2>
          {"月別と地域別の件数"}
        </h2>
        <p>
          {"過去の落札記録から、次の公告が出そうな月を計算した件数です。いま募集している件数ではありません。47件は、2026年のうちに出そうな目安です。もう公告が出ている物があります。"}
        </p>
        <table className="mon">
          <caption className="when" style={{"textAlign": "left"}}>
            {"公告の月（目安）"}
          </caption>
          <tbody>
            <tr>
              <th scope="row">
                {"2026年10月"}
              </th>
              <td>
                <i style={{"width": "0.6%"}} />
              </td>
              <td className="r">
                {"3件"}
              </td>
            </tr>
            <tr>
              <th scope="row">
                {"2026年11月"}
              </th>
              <td>
                <i style={{"width": "2.0%"}} />
              </td>
              <td className="r">
                {"10件"}
              </td>
            </tr>
            <tr>
              <th scope="row">
                {"2026年12月"}
              </th>
              <td>
                <i style={{"width": "7.0%"}} />
              </td>
              <td className="r">
                {"34件"}
              </td>
            </tr>
            <tr>
              <th scope="row">
                {"2027年1月"}
              </th>
              <td>
                <i style={{"width": "100.0%"}} />
              </td>
              <td className="r">
                {"488件"}
              </td>
            </tr>
            <tr>
              <th scope="row">
                {"2027年2月"}
              </th>
              <td>
                <i style={{"width": "63.9%"}} />
              </td>
              <td className="r">
                {"312件"}
              </td>
            </tr>
            <tr>
              <th scope="row">
                {"2027年3月"}
              </th>
              <td>
                <i style={{"width": "1.2%"}} />
              </td>
              <td className="r">
                {"6件"}
              </td>
            </tr>
            <tr>
              <th scope="row">
                {"2027年4月"}
              </th>
              <td>
                <i style={{"width": "1.4%"}} />
              </td>
              <td className="r">
                {"7件"}
              </td>
            </tr>
            <tr>
              <th scope="row">
                {"2027年5月"}
              </th>
              <td>
                <i style={{"width": "3.9%"}} />
              </td>
              <td className="r">
                {"19件"}
              </td>
            </tr>
            <tr>
              <th scope="row">
                {"2027年6月"}
              </th>
              <td>
                <i style={{"width": "0.4%"}} />
              </td>
              <td className="r">
                {"2件"}
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          {"県は、仕事の名前にある地名から機械で推定しました。役所の住所や仕様書で確かめた県ではなく、読みちがいが残っている場合があります。"}
        </p>
        <div className="regs">
          <section className="reg">
            <h3>
              <span>
                {"北海道"}
              </span>
              <span className="n">
                {"90件"}
              </span>
            </h3>
            <div className="bar" aria-hidden="true">
              <i style={{"width": "40.0%"}} />
            </div>
            <p className="e">
              {"うち1〜2月 87件"}
            </p>
            <ul>
              <li>
                <span>
                  {"北海道"}
                </span>
                <b>
                  {"90"}
                </b>
              </li>
            </ul>
          </section>
          <section className="reg">
            <h3>
              <span>
                {"東北"}
              </span>
              <span className="n">
                {"63件"}
              </span>
            </h3>
            <div className="bar" aria-hidden="true">
              <i style={{"width": "28.0%"}} />
            </div>
            <p className="e">
              {"うち1〜2月 50件"}
            </p>
            <ul>
              <li>
                <span>
                  {"青森県"}
                </span>
                <b>
                  {"7"}
                </b>
              </li>
              <li>
                <span>
                  {"岩手県"}
                </span>
                <b>
                  {"10"}
                </b>
              </li>
              <li>
                <span>
                  {"宮城県"}
                </span>
                <b>
                  {"16"}
                </b>
              </li>
              <li>
                <span>
                  {"秋田県"}
                </span>
                <b>
                  {"13"}
                </b>
              </li>
              <li>
                <span>
                  {"山形県"}
                </span>
                <b>
                  {"7"}
                </b>
              </li>
              <li>
                <span>
                  {"福島県"}
                </span>
                <b>
                  {"7"}
                </b>
              </li>
              <li className="u">
                <span>
                  {"県は不明"}
                </span>
                <b>
                  {"3"}
                </b>
              </li>
            </ul>
          </section>
          <section className="reg">
            <h3>
              <span>
                {"関東・甲信越"}
              </span>
              <span className="n">
                {"148件"}
              </span>
            </h3>
            <div className="bar" aria-hidden="true">
              <i style={{"width": "65.8%"}} />
            </div>
            <p className="e">
              {"うち1〜2月 130件"}
            </p>
            <ul>
              <li>
                <span>
                  {"茨城県"}
                </span>
                <b>
                  {"9"}
                </b>
              </li>
              <li>
                <span>
                  {"栃木県"}
                </span>
                <b>
                  {"8"}
                </b>
              </li>
              <li>
                <span>
                  {"群馬県"}
                </span>
                <b>
                  {"9"}
                </b>
              </li>
              <li>
                <span>
                  {"埼玉県"}
                </span>
                <b>
                  {"5"}
                </b>
              </li>
              <li>
                <span>
                  {"千葉県"}
                </span>
                <b>
                  {"12"}
                </b>
              </li>
              <li>
                <span>
                  {"東京都"}
                </span>
                <b>
                  {"34"}
                </b>
              </li>
              <li>
                <span>
                  {"神奈川県"}
                </span>
                <b>
                  {"20"}
                </b>
              </li>
              <li>
                <span>
                  {"新潟県"}
                </span>
                <b>
                  {"11"}
                </b>
              </li>
              <li>
                <span>
                  {"山梨県"}
                </span>
                <b>
                  {"5"}
                </b>
              </li>
              <li>
                <span>
                  {"長野県"}
                </span>
                <b>
                  {"11"}
                </b>
              </li>
              <li className="u">
                <span>
                  {"県は不明"}
                </span>
                <b>
                  {"24"}
                </b>
              </li>
            </ul>
          </section>
          <section className="reg">
            <h3>
              <span>
                {"東海・北陸"}
              </span>
              <span className="n">
                {"76件"}
              </span>
            </h3>
            <div className="bar" aria-hidden="true">
              <i style={{"width": "33.8%"}} />
            </div>
            <p className="e">
              {"うち1〜2月 72件"}
            </p>
            <ul>
              <li>
                <span>
                  {"富山県"}
                </span>
                <b>
                  {"12"}
                </b>
              </li>
              <li>
                <span>
                  {"石川県"}
                </span>
                <b>
                  {"9"}
                </b>
              </li>
              <li>
                <span>
                  {"福井県"}
                </span>
                <b>
                  {"7"}
                </b>
              </li>
              <li>
                <span>
                  {"岐阜県"}
                </span>
                <b>
                  {"10"}
                </b>
              </li>
              <li>
                <span>
                  {"静岡県"}
                </span>
                <b>
                  {"12"}
                </b>
              </li>
              <li>
                <span>
                  {"愛知県"}
                </span>
                <b>
                  {"18"}
                </b>
              </li>
              <li>
                <span>
                  {"三重県"}
                </span>
                <b>
                  {"5"}
                </b>
              </li>
              <li className="u">
                <span>
                  {"県は不明"}
                </span>
                <b>
                  {"3"}
                </b>
              </li>
            </ul>
          </section>
          <section className="reg">
            <h3>
              <span>
                {"近畿"}
              </span>
              <span className="n">
                {"36件"}
              </span>
            </h3>
            <div className="bar" aria-hidden="true">
              <i style={{"width": "16.0%"}} />
            </div>
            <p className="e">
              {"うち1〜2月 35件"}
            </p>
            <ul>
              <li>
                <span>
                  {"滋賀県"}
                </span>
                <b>
                  {"2"}
                </b>
              </li>
              <li>
                <span>
                  {"京都府"}
                </span>
                <b>
                  {"9"}
                </b>
              </li>
              <li>
                <span>
                  {"大阪府"}
                </span>
                <b>
                  {"9"}
                </b>
              </li>
              <li>
                <span>
                  {"兵庫県"}
                </span>
                <b>
                  {"7"}
                </b>
              </li>
              <li>
                <span>
                  {"奈良県"}
                </span>
                <b>
                  {"5"}
                </b>
              </li>
              <li>
                <span>
                  {"和歌山県"}
                </span>
                <b>
                  {"4"}
                </b>
              </li>
            </ul>
          </section>
          <section className="reg">
            <h3>
              <span>
                {"中国"}
              </span>
              <span className="n">
                {"71件"}
              </span>
            </h3>
            <div className="bar" aria-hidden="true">
              <i style={{"width": "31.6%"}} />
            </div>
            <p className="e">
              {"うち1〜2月 64件"}
            </p>
            <ul>
              <li>
                <span>
                  {"鳥取県"}
                </span>
                <b>
                  {"7"}
                </b>
              </li>
              <li>
                <span>
                  {"島根県"}
                </span>
                <b>
                  {"10"}
                </b>
              </li>
              <li>
                <span>
                  {"岡山県"}
                </span>
                <b>
                  {"11"}
                </b>
              </li>
              <li>
                <span>
                  {"広島県"}
                </span>
                <b>
                  {"28"}
                </b>
              </li>
              <li>
                <span>
                  {"山口県"}
                </span>
                <b>
                  {"12"}
                </b>
              </li>
              <li className="u">
                <span>
                  {"県は不明"}
                </span>
                <b>
                  {"3"}
                </b>
              </li>
            </ul>
          </section>
          <section className="reg">
            <h3>
              <span>
                {"四国"}
              </span>
              <span className="n">
                {"54件"}
              </span>
            </h3>
            <div className="bar" aria-hidden="true">
              <i style={{"width": "24.0%"}} />
            </div>
            <p className="e">
              {"うち1〜2月 53件"}
            </p>
            <ul>
              <li>
                <span>
                  {"徳島県"}
                </span>
                <b>
                  {"10"}
                </b>
              </li>
              <li>
                <span>
                  {"香川県"}
                </span>
                <b>
                  {"21"}
                </b>
              </li>
              <li>
                <span>
                  {"愛媛県"}
                </span>
                <b>
                  {"8"}
                </b>
              </li>
              <li>
                <span>
                  {"高知県"}
                </span>
                <b>
                  {"14"}
                </b>
              </li>
              <li className="u">
                <span>
                  {"県は不明"}
                </span>
                <b>
                  {"1"}
                </b>
              </li>
            </ul>
          </section>
          <section className="reg">
            <h3>
              <span>
                {"九州・沖縄"}
              </span>
              <span className="n">
                {"115件"}
              </span>
            </h3>
            <div className="bar" aria-hidden="true">
              <i style={{"width": "51.1%"}} />
            </div>
            <p className="e">
              {"うち1〜2月 110件"}
            </p>
            <ul>
              <li>
                <span>
                  {"福岡県"}
                </span>
                <b>
                  {"24"}
                </b>
              </li>
              <li>
                <span>
                  {"佐賀県"}
                </span>
                <b>
                  {"7"}
                </b>
              </li>
              <li>
                <span>
                  {"長崎県"}
                </span>
                <b>
                  {"15"}
                </b>
              </li>
              <li>
                <span>
                  {"熊本県"}
                </span>
                <b>
                  {"14"}
                </b>
              </li>
              <li>
                <span>
                  {"大分県"}
                </span>
                <b>
                  {"10"}
                </b>
              </li>
              <li>
                <span>
                  {"宮崎県"}
                </span>
                <b>
                  {"12"}
                </b>
              </li>
              <li>
                <span>
                  {"鹿児島県"}
                </span>
                <b>
                  {"14"}
                </b>
              </li>
              <li>
                <span>
                  {"沖縄県"}
                </span>
                <b>
                  {"17"}
                </b>
              </li>
              <li className="u">
                <span>
                  {"県は不明"}
                </span>
                <b>
                  {"2"}
                </b>
              </li>
            </ul>
          </section>
          <section className="reg un">
            <h3>
              <span>
                {"地方も県も不明"}
              </span>
              <span className="n">
                {"225件"}
              </span>
            </h3>
            <div className="bar" aria-hidden="true">
              <i style={{"width": "100%"}} />
            </div>
            <p className="e">
              {"うち1〜2月 196件"}
            </p>
            <p>
              {"仕事の名前に地名が無い行です。応募できる場所かどうかは、前回の番号で役所を調べないと分かりません。"}
            </p>
          </section>
          <section className="reg un">
            <h3>
              <span>
                {"東海・北陸か関東・甲信越"}
              </span>
              <span className="n">
                {"3件"}
              </span>
            </h3>
            <p className="e">
              {"うち1〜2月 3件"}
            </p>
            <p>
              {"「中部」などの言葉だけで、どちらの地域か決められない行です。"}
            </p>
          </section>
        </div>
        <p style={{"marginTop": "24px"}}>
          {"県が分からない264件のうち39件は、地方までは分かります。"}
        </p>
        <p>
          {"地方の分け方は、"}
          <a href="https://www.p-portal.go.jp/pps-web-biz/geps-chotatujoho/resources/app/html/shikaku.html" target="_blank" rel="noopener noreferrer">
            {"統一資格の「競争参加地域」"}
          </a>
          {"に合わせました。新潟・山梨・長野は関東・甲信越、三重は東海・北陸です。応募できる地域は、お手元の資格審査結果通知書で見てください。"}
        </p>
        <p>
          {"発注する役所は、国土交通省 238件、林野庁 111件、財務省 88件、国税庁・国税局 86件、法務省 78件、厚生労働省 72件、裁判所 50件、検察庁 50件、そのほか108件です。"}
        </p>
        <h2>
          {"3件を、調達ポータルで探しました"}
        </h2>
        <p>
          <a href="https://www.p-portal.go.jp/pps-web-biz/UAA01/OAA0101" target="_blank" rel="noopener noreferrer">
            {"調達ポータルの「調達情報の検索」"}
          </a>
          {"はログインなしで使えます。「調達案件名称」に、建物の名前と「清掃」をスペースで区切って入れました。2026年12月28日18時から2027年1月4日10時までは、調達ポータルが止まると案内されています。"}
        </p>
        <section className="ex">
          <h3>
            {"愛知県　名古屋合同庁舎第１号館清掃業務請負契約"}
          </h3>
          <p className="st">
            {"見つかった。目安の期間の中"}
          </p>
          <dl>
            <dt>
              {"表の目安"}
            </dt>
            <dd>
              {"2026年10月28日〜2027年1月26日。確かさは「弱い」"}
            </dd>
            <dt>
              {"探した言葉"}
            </dt>
            <dd>
              {"名古屋合同庁舎第１号館 清掃"}
            </dd>
            <dt>
              {"今の公告"}
            </dt>
            <dd>
              {"2026年12月22日に公開。番号 0000000000000639271"}
            </dd>
            <dt>
              {"公告にある条件"}
            </dt>
            <dd>
              {"役務の提供等でC等級以上、東海・北陸の参加資格。過去5年以内の、同じ程度以上の契約実績を示す書面など"}
            </dd>
            <dt>
              {"期限"}
            </dt>
            <dd>
              {"入札説明書の交付と参加の申込みは1月29日まで。入札書は2月15日17時まで"}
            </dd>
          </dl>
        </section>
        <section className="ex">
          <h3>
            {"福岡県　令和９年度福岡合同庁舎清掃等業務"}
          </h3>
          <p className="st">
            {"見つかった。目安の期間の中"}
          </p>
          <dl>
            <dt>
              {"表の目安"}
            </dt>
            <dd>
              {"2026年11月14日〜2027年3月14日。確かさは「弱い」"}
            </dd>
            <dt>
              {"探した言葉"}
            </dt>
            <dd>
              {"福岡合同庁舎 清掃"}
            </dd>
            <dt>
              {"今の公告"}
            </dt>
            <dd>
              {"2026年12月25日に公開。番号 0000000000000641351"}
            </dd>
            <dt>
              {"公告にある条件"}
            </dt>
            <dd>
              {"役務の提供等（建物管理等各種保守管理）でAかB等級、九州・沖縄の参加資格など"}
            </dd>
            <dt>
              {"期限"}
            </dt>
            <dd>
              {"必要な書類は2月12日17時まで。入札書は2月15日17時まで"}
            </dd>
          </dl>
          <p>
            {"はじめの版では、目安の始めが公告より33日おそい例でした。この結果も見て、第2版で目安の決め方を直しました。"}
          </p>
        </section>
        <section className="ex">
          <h3>
            {"宮城県　石巻合同庁舎清掃業務委託契約"}
          </h3>
          <p className="st no">
            {"確認できず"}
          </p>
          <dl>
            <dt>
              {"表の目安"}
            </dt>
            <dd>
              {"2026年12月4日〜2027年1月19日"}
            </dd>
            <dt>
              {"探した言葉"}
            </dt>
            <dd>
              {"「石巻合同庁舎 清掃」と「石巻」"}
            </dd>
            <dt>
              {"結果"}
            </dt>
            <dd>
              {"どちらも0件。まだ出ていないのか、別の名前や別の場所で出ているのかは分かりません"}
            </dd>
          </dl>
        </section>
        <h3 style={{"marginTop": "20px"}}>
          {"3件の選び方"}
        </h3>
        <p>
          {"結果を見る前に選んだのは、石巻・福岡県飯塚・福井春山の3つの合同庁舎でした。3つとも0件です。そこで「合同庁舎 清掃」と広く探し直し、見つかった中から愛知と福岡の例を選びました。"}
        </p>
        <p>
          {"広い検索では、2026年10月以後に公開された公告が24件ありました。20件は表の行と名前が合いました。はじめの版では、このうち8件が目安の始めの日より2〜44日早く出ていました。第2版では、始めの日より早い物は0件です。すでに公告が出た物だけを見た数なので、表全体の割合ではありません。"}
        </p>
        <h3 style={{"marginTop": "20px"}}>
          {"公告の目安を、どう直したか"}
        </h3>
        <p>
          {"遅すぎた行には、前回の決定日が4月1日の物が目立ちました。表に199件あります。4月1日は契約に合わせた日と見られ、入札書を開ける日はもっと前の事が多いです。そこで、前回と前の年の調達案件番号から公告のころを見て、始めの日を早めました。"}
        </p>
        <p>
          {"2025年の記録で計算し、2025年12月〜2026年4月に公告が出た清掃560件とくらべると、始めの日より早く出た物は、はじめの版で64件、第2版で0件でした。この結果を見て日数を決めたので、2027年も0件とは言えません。終わりの日より後に出た物は55件あります。目安の日を待たず、先に探してください。"}
        </p>
        <h2>
          {"表の見え方（881行のうち5行）"}
        </h2>
        <p>
          {"実物は28列です。ここでは6列にしぼりました。最後の行は、県が分からない例です。"}
        </p>
        <table className="t">
          <thead>
            <tr>
              <th>
                {"県"}
              </th>
              <th>
                {"役所"}
              </th>
              <th>
                {"仕事の名前（前回）"}
              </th>
              <th>
                {"また出る見込み"}
              </th>
              <th>
                {"公告が出そうなころ"}
              </th>
              <th>
                {"前回の額（税抜）"}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-l="県">
                {"宮城県"}
              </td>
              <td data-l="役所">
                {"厚生労働省"}
              </td>
              <td data-l="仕事の名前（前回）">
                {"石巻合同庁舎清掃業務委託契約"}
              </td>
              <td data-l="また出る見込み">
                {"高い 92％"}
              </td>
              <td data-l="公告が出そうなころ">
                {"2026/12/4〜2027/1/19"}
              </td>
              <td data-l="前回の額（税抜）">
                {"2,790,000円"}
              </td>
            </tr>
            <tr>
              <td data-l="県">
                {"愛知県"}
              </td>
              <td data-l="役所">
                {"法務省"}
              </td>
              <td data-l="仕事の名前（前回）">
                {"名古屋合同庁舎第１号館清掃業務請負契約"}
              </td>
              <td data-l="また出る見込み">
                {"高い 88％"}
              </td>
              <td data-l="公告が出そうなころ">
                {"2026/10/28〜2027/1/26"}
                <br />
                {"2026/12/22 公告ずみ"}
              </td>
              <td data-l="前回の額（税抜）">
                {"10,404,000円"}
              </td>
            </tr>
            <tr>
              <td data-l="県">
                {"福井県"}
              </td>
              <td data-l="役所">
                {"財務省"}
              </td>
              <td data-l="仕事の名前（前回）">
                {"令和８年度 福井春山合同庁舎清掃業務"}
              </td>
              <td data-l="また出る見込み">
                {"高い 90％"}
              </td>
              <td data-l="公告が出そうなころ">
                {"2027/1/4〜2027/2/19"}
              </td>
              <td data-l="前回の額（税抜）">
                {"6,040,000円"}
              </td>
            </tr>
            <tr>
              <td data-l="県">
                {"福岡県"}
              </td>
              <td data-l="役所">
                {"財務省"}
              </td>
              <td data-l="仕事の名前（前回）">
                {"令和8年度福岡合同庁舎清掃等業務"}
              </td>
              <td data-l="また出る見込み">
                {"高い 87％"}
              </td>
              <td data-l="公告が出そうなころ">
                {"2026/11/14〜2027/3/14"}
                <br />
                {"2026/12/25 公告ずみ"}
              </td>
              <td data-l="前回の額（税抜）">
                {"31,000,000円"}
              </td>
            </tr>
            <tr>
              <td data-l="県">
                {"東海・北陸（県は不明）"}
              </td>
              <td data-l="役所">
                {"国土交通省"}
              </td>
              <td data-l="仕事の名前（前回）">
                {"令和８年度　中部空港事務所庁舎等清掃作業請負"}
              </td>
              <td data-l="また出る見込み">
                {"高い 91％"}
              </td>
              <td data-l="公告が出そうなころ">
                {"2027/1/6〜2027/3/14"}
              </td>
              <td data-l="前回の額（税抜）">
                {"4,950,000円"}
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          {"「また出る見込み」は、同じ仕事が次の年も出る見込みです。あなたの会社が受注できる確率ではありません。「公告ずみ」は、2026年12月28日に確かめた20件だけに付けました。印が無い行も、もう出ている事があります。ほかに、準備を始める目安、今の会社が続いた年数、前回の調達案件番号などの列があります。"}
        </p>
        <h2>
          {"買わないほうがよい会社"}
        </h2>
        <ul className="no">
          <li>
            {"国の入札資格をまだ持っていない。先に資格の申請が要ります。審査にかかる日数は確かめていないので、1〜2月の仕事に間に合うとは言えません。"}
          </li>
          <li>
            {"県や市町村の仕事だけを探している。表にあるのは国の仕事だけです。"}
          </li>
          <li>
            {"県が分かる行だけが欲しい。881件のうち264件は、県が分かりません。"}
          </li>
          <li>
            {"募集中の公告を毎日受け取りたい。表は決まった日の資料で作った物で、公告が出ても自動では変わりません。"}
          </li>
          <li>
            {"探す建物が数件に決まっている。上の検索で足ります。元の落札記録も、調達ポータルで無料で読めます。"}
          </li>
        </ul>
        <h2>
          {"値段と、どちらを選ぶか"}
        </h2>
        <p>
          {"清掃だけなら、清掃版の9,800円です。警備や設備点検なども探すなら、10業種版の19,800円があります。10業種版は清掃の881件を含むので、両方を買う必要はありません。"}
        </p>
        <CtaButton href={bidList.hrefFromSample} purpose="product_purchase" trackingId="sample_bid-list">
          {"BOOTHで中身と返金の決まりを見る"}
        </CtaButton>
        <p>
          {"国の発表ではなく、過去の記録からの計算です。募集があることも、受注できることも約束しません。応募の条件と期限は、各役所の公告の原文で確かめてください。"}
        </p>
        <footer>
          <p>
            {"出典: 調達ポータル（https://www.p-portal.go.jp/）「落札実績オープンデータ」（2026年12月24日に取得）を加工して作成。3件の公告は、調達ポータルの「調達情報の検索」で2026年12月28日に確認。2026年の公告との比べには、官公需情報ポータルサイト（https://www.kkj.go.jp/s/）の検索APIで取った公告を使い、件数だけを出しました。競争参加地域は、同じ日に調達ポータル「全省庁統一資格について」で確認。"}
          </p>
          <p>
            {"国や役所とは関係のない、個人が作ったページです。AIと一緒に書いています。"}
          </p>
        </footer>
      </div>
    </main>
  );
}
