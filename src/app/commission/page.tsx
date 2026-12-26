import { Suspense, type CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CommissionForm, CommissionFormFromUrl, CommissionPick } from "./CommissionForm";
import "./commission.css";

const title = "制作のご依頼｜お店のCM・商品の3DCG動画・曲のMV";
const description =
  "撮影なしで、短い映像を作ります。お店の15秒CMは12,000円、商品の3DCG動画は30,000円、曲に合わせた30秒のMVは15,000円。見本の動画、含むもの、頼み方を載せています。";
const canonical = "/commission";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical, languages: { ja: "/commission", en: "/en/commission" } },
  openGraph: {
    title,
    description,
    url: canonical,
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/commission/mv.jpg", width: 1280, height: 720 }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/commission/mv.jpg"] },
};

export default function CommissionPage() {
  return (
    <main className="cq">
      <section className="cq-hero">
        <div className="editorial-shell">
          <h1>
            <span className="cq-nb">撮影なしで、</span>
            <span className="cq-nb">短い映像を作ります。</span>
          </h1>
          <p className="cq-lead">
            お店、商品、音楽を、生成AIと3DCGで15秒から30秒の動画にします。載せている見本は、すべて自社で作ったものです。お客様からのご依頼の作品ではありません。
          </p>
          <div className="cq-frames">
            <a href="#cm" style={{ "--r": 0.5625 } as CSSProperties}>
              <div className="cq-pic">
                <Image
                  src="/commission/cm.jpg"
                  alt="和菓子と抹茶の場面"
                  width={720}
                  height={1280}
                  sizes="(max-width: 620px) 100vw, 640px"
                  priority
                />
              </div>
              <b>和カフェの15秒CMを見る</b>
              <i>お店のCM 12,000円</i>
            </a>
            <a href="#3d" style={{ "--r": 0.5625 } as CSSProperties}>
              <div className="cq-pic">
                <Image
                  src="/commission/sofa.jpg"
                  alt="3DCGで作った白いソファ"
                  width={720}
                  height={1280}
                  sizes="(max-width: 620px) 100vw, 640px"
                  priority
                />
              </div>
              <b>商品の3DCG動画</b>
              <i>30,000円</i>
            </a>
            <a className="cq-w" href="#mv" style={{ "--r": 1.7778 } as CSSProperties}>
              <div className="cq-pic">
                <Image
                  src="/commission/mv.jpg"
                  alt="溶岩の光が走る石の球体"
                  width={1280}
                  height={720}
                  sizes="(max-width: 620px) 100vw, 640px"
                  priority
                />
              </div>
              <b>曲に合わせた30秒のMV</b>
              <i>15,000円</i>
            </a>
          </div>
        </div>
      </section>

      <section className="cq-job" id="cm">
        <div className="editorial-shell">
          <div className="cq-head">
            <h2>お店の15秒CM</h2>
            <p className="cq-price">
              12,000円<small>内容がそろった日から5日が目安です</small>
            </p>
            <CommissionPick service="cm">CMの相談文を作る</CommissionPick>
          </div>
          <div className="cq-split">
            <figure className="cq-media cq-tall">
              <video
                controls
                playsInline
                preload="none"
                poster="/commission/cm.jpg"
                src="/commission/cm.mp4"
                aria-label="見本 和カフェの15秒CM"
              ></video>
              <figcaption>
                自社で作った見本。生成AIで作った架空の和カフェのCMです。音楽は自作です。
              </figcaption>
            </figure>
            <div>
              <p className="cq-intro">
                伝えたい一品から、スマホ向けの縦長のCMを組み立てます。構成と画面の文字を先にご提案するので、写真や台本がなくても始められます。
              </p>
              <ul className="cq-key">
                <li><b>含む物</b><span>15秒の縦型動画1本、最大3カット。文字、曲、効果音つき</span></li>
                <li><b>AIの使い方</b><span>場面は生成AIで作ります。実物を写した映像ではありません</span></li>
                <li><b>直し</b><span>初稿の後の小さな直しを1回</span></li>
              </ul>
              <details className="cq-more">
                <summary>くわしい条件を見る</summary>
                <dl className="cq-spec">
                <div>
                  <dt>含むもの</dt>
                  <dd>
                    <ul className="cq-dots">
                      <li>15秒の縦型動画1本（1080×1920、MP4）</li>
                      <li>構成案1案、最大3カット</li>
                      <li>日本語の文字、自作曲と効果音</li>
                      <li>初稿後の軽微な修正1回</li>
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>ご用意いただくもの</dt>
                  <dd>
                    <ul className="cq-dots">
                      <li>お店の種類と、見せたいもの一つ</li>
                      <li>見てほしい人と、動画を載せる場所</li>
                      <li>画面に載せる事実と、最後のひとこと</li>
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>AIの使い方</dt>
                  <dd>
                    写真のような場面を生成AIで作ります。お店の雰囲気を表すイメージなので、実物の色や形を正確に伝えたいときは先にご相談ください。
                  </dd>
                </div>
                <div>
                  <dt>使える場所</dt>
                  <dd>ご依頼時に合意した自社サイト、SNS投稿、SNS有料広告</dd>
                </div>
              </dl>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="cq-job" id="3d">
        <div className="editorial-shell">
          <div className="cq-head">
            <h2>商品の3DCG動画</h2>
            <p className="cq-price">
              30,000円<small>写真と寸法がそろった日から14日が目安です</small>
            </p>
            <CommissionPick service="3d">3DCGの相談文を作る</CommissionPick>
          </div>
          <div className="cq-split cq-flip">
            <figure className="cq-media cq-tall">
              <video
                controls
                playsInline
                preload="none"
                poster="/commission/sofa.jpg"
                src="/commission/sofa.mp4"
                aria-label="見本 ソファの15秒動画"
              ></video>
              <figcaption>
                自社で作った見本。架空のソファで、背景と小物も3DCGです。お客様の写真から形を起こしたものではありません。
              </figcaption>
            </figure>
            <div>
              <p className="cq-intro">
                写真と寸法をもとに商品を立体にして、15秒の紹介動画に仕上げます。撮影スタジオも、実物の発送も必要ありません。角度、光、背景を選べます。
              </p>
              <ul className="cq-key">
                <li><b>含む物</b><span>商品1点の3DCGと15秒の動画1本、最大3カット。短い文字と音楽つき</span></li>
                <li><b>AIの使い方</b><span>商品の形は3DCGソフトで作ります。映像に生成AIを使う時は、先に了解をいただきます</span></li>
                <li><b>直し</b><span>初稿の後の小さな直しを1回</span></li>
              </ul>
              <details className="cq-more">
                <summary>くわしい条件を見る</summary>
                <dl className="cq-spec">
                <div>
                  <dt>含むもの</dt>
                  <dd>
                    <ul className="cq-dots">
                      <li>商品1点の3DCG制作（家具、箱、容器、小型の家電など、形が単純なもの）</li>
                      <li>15秒の動画1本（MP4、縦か横のどちらか）</li>
                      <li>最大3カット、背景1種類</li>
                      <li>日本語の短い文字、自作の音楽</li>
                      <li>初稿後の軽微な修正1回</li>
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>ご用意いただくもの</dt>
                  <dd>
                    <ul className="cq-dots">
                      <li>正面、横、後ろ、斜め上の写真</li>
                      <li>幅、奥行き、高さ</li>
                      <li>画面に載せたい事実やひとこと</li>
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>仕上がり</dt>
                  <dd>
                    細かな質感や色は、実物と差が出ることがあります。正確さが必要な箇所は先にお知らせください。
                  </dd>
                </div>
                <div>
                  <dt>AIの使い方</dt>
                  <dd>
                    構成案や文章づくりに使うことがあります。商品の形は3DCGソフトで作ります。映像に生成AIを使う場合は、事前に了解をいただきます。
                  </dd>
                </div>
                <div>
                  <dt>使える場所</dt>
                  <dd>自社サイト、通販ページ、SNS、SNS広告</dd>
                </div>
              </dl>
              </details>
            </div>
          </div>
          <details className="cq-more cq-second">
            <summary>もう一つの見本（コンビニの店内、11秒）を見る</summary>
          <figure className="cq-media">
            <video
              className="cq-wide"
              controls
              playsInline
              preload="none"
              poster="/commission/store.jpg"
              src="/commission/store.mp4"
              aria-label="見本 架空のコンビニの店内"
            ></video>
            <figcaption>
              棚、商品、看板まで3DCGで作った架空のコンビニです。店内のような広い場面は基本料金に含まず、別にお見積りします。
            </figcaption>
          </figure>
          </details>
        </div>
      </section>

      <section className="cq-job cq-dark" id="mv">
        <div className="editorial-shell">
          <div className="cq-head">
            <h2>曲に合わせた30秒のMV</h2>
            <p className="cq-price">
              15,000円<small>曲と必要な情報がそろった日から7日が目安です</small>
            </p>
            <CommissionPick service="mv">MVの相談文を作る</CommissionPick>
          </div>
          <p className="cq-intro">
            曲のいちばん聴かせたい30秒に、映像を付けます。結晶、光、霧、建造物など、人物の出ない場面を、曲の拍に合わせて切り替えます。
          </p>
          <figure className="cq-media" style={{ marginTop: "2rem" }}>
            <video
              className="cq-wide"
              controls
              playsInline
              preload="none"
              poster="/commission/mv.jpg"
              src="/commission/mv.mp4"
              aria-label="見本 自作曲に合わせた31秒の映像"
            ></video>
            <figcaption>自社で作った31秒の見本。曲は自作で、映像は生成AIで作りました。</figcaption>
          </figure>
          <div className="cq-cols">
              <ul className="cq-key">
                <li><b>含む物</b><span>30秒の動画1本、最大10場面。曲名とアーティスト名の文字つき</span></li>
                <li><b>AIの使い方</b><span>場面は生成AIで作ります。人物は出ません</span></li>
                <li><b>直し</b><span>初稿の後の小さな直しを1回</span></li>
              </ul>
              <details className="cq-more">
                <summary>くわしい条件を見る</summary>
                <dl className="cq-spec">
              <div>
                <dt>含むもの</dt>
                <dd>
                  <ul className="cq-dots">
                    <li>30秒の動画1本（MP4、縦か横のどちらか）</li>
                    <li>映像の方向性1案、最大10場面</li>
                    <li>曲の拍に合わせた編集</li>
                    <li>曲名とアーティスト名の文字</li>
                    <li>初稿後の軽微な修正1回</li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>ご用意いただくもの</dt>
                <dd>
                  <ul className="cq-dots">
                    <li>曲の音声ファイル（WAVまたはMP3）と、使いたい30秒の位置</li>
                    <li>曲名、アーティスト名の表記</li>
                    <li>色や雰囲気の希望</li>
                  </ul>
                  曲は、ご自身に権利があるもの、または動画に使う許可があるものに限ります。
                </dd>
              </div>
              <div>
                <dt>AIの使い方</dt>
                <dd>場面は生成AIで作ります。同じ物の形が、場面によって少し変わることがあります。</dd>
              </div>
              <div>
                <dt>使える場所</dt>
                <dd>ご依頼の曲の動画として、YouTube、SNS、SNS広告</dd>
              </div>
            </dl>
              </details>
          </div>
        </div>
      </section>

      <section className="cq-flow" id="flow">
        <div className="editorial-shell">
          <h2>頼み方</h2>
          <ol>
            <li>
              <h3>相談する</h3>
              <p>下の欄をうめて「メールで送る」を押してください。相談文が入ったメールの画面が開きます。会員登録はいりません。</p>
            </li>
            <li>
              <h3>内容を決める</h3>
              <p>お受けできるか、含む範囲、金額、お届け予定日をお返事します。「お願いします」のお返事をいただいてから進めます。</p>
            </li>
            <li>
              <h3>支払う</h3>
              <p>会社・お店の方は、請求書による先払いです。個人の方は、ココナラの中でお支払いいただきます。</p>
            </li>
            <li>
              <h3>途中を見て、直す</h3>
              <p>CMは構成案、3DCGは色を付ける前の形、MVは色や場面の方向性をお見せします。初稿の後の小さな直しは、1回まとめてお受けします。</p>
            </li>
            <li>
              <h3>受け取る</h3>
              <p>完成した動画を、MP4でお渡しします。</p>
            </li>
          </ol>
          <p className="cq-aside">
            構成の作り直し、カットや場面の追加、映像の再生成は、作業の前に別のお見積りをお出しします。同時にお受けするのは、CM、3DCG、MVそれぞれ1件までです。
          </p>
          <p className="cq-aside">
            ココナラの出品ページは準備中です。個人の方は、今はご相談だけお受けしています。ココナラでは、上の価格とは別に、購入手数料が5.5%かかります。支払い方法やキャンセルの扱いは、ココナラの決まりに従います。
          </p>
        </div>
      </section>

      <section className="cq-not" id="not">
        <div className="editorial-shell">
          <h2>お受けしていないこと</h2>
          <div className="cq-grid">
            <div>
              <h3>どのご依頼でも</h3>
              <ul className="cq-dots">
                <li>他者の作品、キャラクター、商標に似せた制作</li>
                <li>投稿の代行、広告の運用</li>
                <li>編集元データや3Dデータのお渡し（3Dデータは別にお見積りできます）</li>
                <li>補助金の申請書の作成や提出の代行</li>
              </ul>
            </div>
            <details className="cq-more">
              <summary>お店のCM</summary>
              <ul className="cq-dots">
                <li>撮影、読み上げ</li>
                <li>人物の顔や声</li>
              </ul>
            </details>
            <details className="cq-more">
              <summary>商品の3DCG動画</summary>
              <ul className="cq-dots">
                <li>撮影、読み上げ</li>
                <li>人物や動物、布や液体の複雑な動き</li>
                <li>細かな内部構造</li>
              </ul>
            </details>
            <details className="cq-more">
              <summary>曲のMV</summary>
              <ul className="cq-dots">
                <li>人物、歌う口の動き、実在の人や場所の再現</li>
                <li>アニメ調やイラスト調の映像</li>
                <li>作曲、音の調整、歌詞の全文表示</li>
                <li>使用の許可を確認できないカバー曲や市販の曲</li>
              </ul>
            </details>
          </div>
        </div>
      </section>

      <section className="cq-ask" id="ask">
        <div className="editorial-shell cq-split">
          <div>
            <h2>相談文を作る</h2>
            <p className="cq-intro">
              分かるところだけで大丈夫です。できた相談文は、そのままメールで送れます。
            </p>
            <p className="cq-intro">
              書いた内容は、このページの中で文章にするだけです。このページからは保存も送信もしません。「メールで送る」を押すとお使いのメールの画面が開き、そこで送信した時だけ届きます。
            </p>
            <p className="cq-intro">
              個人情報、発売前の商品、未発表の曲など、公開できない情報は書かないでください。
            </p>
          </div>
          <Suspense fallback={<CommissionForm params={null} />}>
            <CommissionFormFromUrl />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
