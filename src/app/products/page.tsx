import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { RelatedDestinations } from "@/components/RelatedDestinations";
import { StoreItemList } from "@/components/StoreItemList";
import { publicProducts } from "@/data/products";
import { featuredStoreProduct } from "@/data/featuredStoreProduct";
import { bidList, freeStoreAssets, sourceCheckKit, storeAssets, storeCheckedOn } from "@/data/storeProducts";

export const metadata: Metadata = {
  title: "商品一覧",
  description:
    "国の入札準備表、記事の数字と出典を照らす校正キット、3D素材、商品の3DCG動画の依頼、無料の物を、使い道から選べます。",
  alternates: { canonical: "/products", languages: { ja: "/products", en: "/en/products" } },
};

const purposes = [
  { id: "company", who: "会社の仕事に", what: "国の入札準備表", price: "9,800円から" },
  { id: "writing", who: "記事を書く人に", what: "記事の校正キット", price: "2,980円" },
  { id: "3d", who: "3Dを使う人に", what: "ゲームとVRChatの素材", price: "2,480円から" },
  { id: "order", who: "作ってほしい会社に", what: "商品の3DCG動画", price: "30,000円" },
  { id: "free", who: "まず無料で", what: "AIノートのキットと3Dの小物", price: "無料" },
];

const heading = "text-[clamp(1.45rem,2.8vw,2.1rem)] font-bold text-stone-950";
const columns = "mt-6 grid gap-6 border-y border-stone-900 py-7 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-10";
const bodyText = "mt-3 max-w-[41rem] leading-[1.9] text-stone-600";

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        eyebrow="いま入手できるもの"
        title={["使い道から選ぶ、", "商品と無料キット"]}
        description={`仕事で使う表と道具、3D素材、動画の依頼、無料の物を、買う目的ごとに分けました。価格は${storeCheckedOn}に確かめた物です。`}
      />

      <nav aria-label="使い道から選ぶ" className="tm-band pt-2">
        <ul className="tm-band-inner">
          {purposes.map((purpose) => (
            <li key={purpose.id} className="border-b border-stone-200">
              <a
                href={`#${purpose.id}`}
                className="grid min-h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-3 hover:text-teal-700 sm:grid-cols-[13rem_minmax(0,1fr)_auto]"
              >
                <span className="font-bold text-stone-950">{purpose.who}</span>
                <span className="col-start-1 text-sm text-stone-600 sm:col-start-auto sm:text-base">{purpose.what}</span>
                <span className="col-start-2 row-span-2 row-start-1 text-sm font-bold text-teal-700 sm:col-start-auto sm:row-span-1 sm:row-start-auto">
                  {purpose.price} <span aria-hidden="true">↓</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="company">
        <p className="tm-kicker">会社の仕事に</p>
        <h2 className={`mt-3 ${heading}`}>{bidList.name}</h2>
        <article className={columns}>
          <div>
            <p className="max-w-[41rem] leading-[1.9] text-stone-600">
              国の入札資格を持つ会社が、次の仕事の準備をいつ始めるかを決めるための表です。過去の落札の記録から、次の公告が出そうな時期を予測し、前回の額と並べました。
            </p>
            <picture className="mt-5 block border border-stone-200 bg-white">
              <source media="(min-width: 640px)" srcSet="/products/bid-list-l.webp" width={1220} height={784} />
              <img
                src="/products/bid-list-s.webp"
                width={390}
                height={980}
                alt="清掃版の表の画面。地方、県、公告の月、額などで絞る欄と、役所、仕事の名前が並ぶ行"
                className="h-auto w-full"
                loading="lazy"
              />
            </picture>
            <p className="mt-2 text-sm leading-7 text-stone-600">清掃版（第2版）の本物の画面です。</p>
            <p className="mt-3">
              <Link href={bidList.sample.href} className="tm-link tm-link-row">
                {bidList.sample.label}
                <span aria-hidden="true">→</span>
              </Link>
            </p>
            <div className="mt-5">
              <CtaButton href={bidList.href} purpose="product_purchase" trackingId={`product_${bidList.id}`}>
                入札準備表をBOOTHで見る
              </CtaButton>
            </div>
          </div>
          <dl className="tm-facts self-start text-sm">
            {bidList.editions.map((edition) => (
              <div key={edition.name}>
                <dt>{edition.name}</dt>
                <dd>
                  <b className="text-stone-950">{edition.price}</b>　{edition.text}
                </dd>
              </div>
            ))}
            <div>
              <dt>選び方</dt>
              <dd>清掃だけなら清掃版で足ります。10業種版にも同じ清掃の表が入るので、両方は要りません。</dd>
            </div>
            <div>
              <dt>入っている物</dt>
              <dd>Excelの表、ブラウザで絞って印刷できる表、使い方と資格の手順、予測の説明</dd>
            </div>
            <div>
              <dt>買う前に</dt>
              <dd>
                2026年12月24日時点の資料で作った表の、第2版（12月28日）です。公告は目安より早く出る事があり、もう出ている仕事もあります。日を待たず、先に調達ポータルで探してください。自治体の案件は入っていません。国の発表ではなく、募集や受注を約束する物でもありません。
              </dd>
            </div>
            <div>
              <dt>公告の目安</dt>
              <dd>清掃版は、2027年1〜2月が800件、2026年のうちが47件、2027年3〜6月が34件。日の目安が弱い240件には、その印があります。</dd>
            </div>
            <div>
              <dt>県が分からない行</dt>
              <dd>清掃版で264件、10業種版で1,397件。県は案件の名前から推定しています。</dd>
            </div>
          </dl>
        </article>
      </Section>

      <Section id="writing" tone="soft">
        <p className="tm-kicker">記事を書く人に</p>
        <h2 className={`mt-3 ${heading}`}>{sourceCheckKit.name}</h2>
        <article className={columns}>
          <div>
            <p className="max-w-[41rem] leading-[1.9] text-stone-600">
              記事の数字と、出典を写した帳面を照らし合わせ、合わない所を行の番号で知らせます。記事の型、点検のプログラム、表紙と図を作る道具が入っています。
            </p>
            <ul className="mt-3">
              {[
                [sourceCheckKit.page, "完成例・手順・よくある質問を見る"],
                [sourceCheckKit.demo, "AIの原稿を直す3問を試す（無料）"],
                [sourceCheckKit.sample.href, sourceCheckKit.sample.label],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="tm-link tm-link-row">
                    {label}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <CtaButton href={sourceCheckKit.href} purpose="product_purchase" trackingId={`product_${sourceCheckKit.id}`}>
                校正キットをBOOTHで見る
              </CtaButton>
            </div>
            <p className="mt-3">
              <Link href="/for-work" className="tm-link tm-link-row">
                職場で使う時はこちら<span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
          <dl className="tm-facts self-start text-sm">
            <div>
              <dt>価格</dt>
              <dd>
                <b className="text-stone-950">{sourceCheckKit.price}</b>　1人用
              </dd>
            </div>
            <div>
              <dt>必要な物</dt>
              <dd>付属の見本を見るだけなら、Pythonは要りません。自分の記事を点検するにはPythonが要ります。</dd>
            </div>
            <div>
              <dt>約束できない事</dt>
              <dd>点検に通っても、記事が正しいとは限りません。最後は人が読んで確かめます。</dd>
            </div>
          </dl>
        </article>
      </Section>

      <Section id="3d">
        <p className="tm-kicker">3Dを使う人に</p>
        <h2 className={`mt-3 ${heading}`}>ゲームとVRChatの3D素材</h2>
        {featuredStoreProduct ? (
          <article className={columns}>
            <div>
              <h3 className="text-2xl font-bold leading-snug text-stone-950">{featuredStoreProduct.title}</h3>
              <p className={bodyText}>
                FBX 291本で、床や棚、商品小物を組み合わせるコンビニ内装キット。完成シーンや当たり判定は付属しません。
              </p>
              <p className="mt-3">
                <Link href="/works/yorube" className="tm-link tm-link-row">
                  配置を試して収録範囲を確認する<span aria-hidden="true">→</span>
                </Link>
              </p>
              <div className="mt-4">
                <CtaButton
                  href={featuredStoreProduct.href}
                  purpose="product_purchase"
                  trackingId={"product_" + featuredStoreProduct.id}
                >
                  よるべマートをBOOTHで見る
                </CtaButton>
              </div>
            </div>
            <dl className="tm-facts self-start text-sm">
              <div>
                <dt>価格</dt>
                <dd>
                  <b className="text-stone-950">2,980円</b>
                </dd>
              </div>
              <div>
                <dt>収録内容</dt>
                <dd>FBX 291本（床、棚、商品小物）</dd>
              </div>
              <div>
                <dt>付属しないもの</dt>
                <dd>完成シーン、当たり判定</dd>
              </div>
              <div>
                <dt>取り込み</dt>
                <dd>この版のUnity・Unrealへの取り込みは、まだ確かめていません。</dd>
              </div>
            </dl>
          </article>
        ) : null}
        <h3 className="mb-4 mt-10 text-xl font-bold text-stone-950">使うソフトから選ぶ</h3>
        <StoreItemList items={storeAssets} placement="products_3d" />
        <p className="mt-4">
          <Link href="/works" className="tm-link tm-link-row">
            BOOTH・Fab・Unityの店をまとめて見る<span aria-hidden="true">→</span>
          </Link>
        </p>
      </Section>

      <Section id="order" tone="soft">
        <p className="tm-kicker">作ってほしい会社に</p>
        <h2 className={`mt-3 ${heading}`}>商品の3DCG動画</h2>
        <article className={columns}>
          <div>
            <p className="max-w-[41rem] leading-[1.9] text-stone-600">
              4方向の写真と寸法から商品を立体にして、15秒の紹介動画に仕上げます。撮影も、実物の発送も要りません。箱や容器、家具など、形が単純な商品が対象です。
            </p>
            <div className="mt-5">
              <CtaButton href="/commission?from=site#3d" purpose="commission" trackingId="products_commission_3d">
                見本の動画と条件を見る
              </CtaButton>
            </div>
            <dl className="tm-facts mt-7 text-sm">
              <div>
                <dt>価格</dt>
                <dd>
                  <b className="text-stone-950">30,000円</b>
                </dd>
              </div>
              <div>
                <dt>含む物</dt>
                <dd>商品1点の3DCG、15秒の動画1本、最大3カット、背景1種類、短い文字と音楽、小さな直し1回</dd>
              </div>
              <div>
                <dt>日数の目安</dt>
                <dd>写真と寸法がそろった日から14日</dd>
              </div>
              <div>
                <dt>ほかの動画</dt>
                <dd>お店の15秒CMは12,000円、曲に合わせた30秒のMVは15,000円です。</dd>
              </div>
            </dl>
          </div>
          <figure>
            <Image
              src="/commission/sofa.jpg"
              alt="3DCGで作った白いソファ"
              width={720}
              height={1280}
              sizes="(min-width: 768px) 320px, 80vw"
              className="mx-auto h-auto w-full max-w-80"
            />
            <figcaption className="mx-auto mt-2 max-w-80 text-sm leading-7 text-stone-600">
              自社で作った見本の1場面です。架空のソファで、お客様の写真から作った物ではありません。
            </figcaption>
          </figure>
        </article>
      </Section>

      <Section id="free">
        <p className="tm-kicker">まず無料で</p>
        <h2 className={`mt-3 ${heading}`}>無料で使える物</h2>
        <div className="mt-6 grid gap-8">
          {publicProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <h3 className="mb-4 mt-10 text-xl font-bold text-stone-950">無料の3D</h3>
        <StoreItemList items={freeStoreAssets} placement="products_free" />
      </Section>

      <Section tone="soft">
        <h2 className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold text-stone-950">このページに載せているもの</h2>
        <p className="mt-3 max-w-[41rem] leading-[1.95] text-stone-600">
          配布ページや販売ページが実際に開けるものだけを掲載しています。BOOTHの商品の支払いと受け取りは、BOOTHの中で行います。価格や中身が変わる事があるので、買う前にBOOTHのページで確かめてください。
        </p>
      </Section>
      <RelatedDestinations destinations={["tools", "works", "cases"]} placement="products_related" />
    </main>
  );
}
