import type { Metadata } from "next";
import Link from "next/link";
import { EditorialLink } from "@/components/EditorialLink";
import { marketplaceItems } from "@/data/marketplaceItems";
import { englishBoothItems, englishCheckedOn } from "@/data/storeProducts";

const title = "Products you can buy";
const description =
  "3D kits and avatars for Unity, Unreal Engine, Roblox and VRChat with English descriptions, sold on the Unity Asset Store, Fab and BOOTH.";
const canonical = "/en/products";
const japanese = "/products";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical, languages: { ja: japanese, en: canonical, "x-default": japanese } },
  openGraph: { title, description, url: canonical, locale: "en_US", type: "website" },
  twitter: { title, description },
};

const h2 = "text-xl font-bold leading-snug text-stone-950 sm:text-2xl";

export default function EnglishProductsPage() {
  return (
    <main lang="en" className="tm-shell py-10 sm:py-14">
      <div className="max-w-5xl space-y-12 leading-8 text-stone-700">
        <header className="space-y-4">
          <p className="tm-kicker">On sale now, described in English</p>
          <h1 className="text-[1.75rem] font-bold leading-snug text-stone-950 sm:text-[2.6rem]">
            3D kits for games, streams and VRChat
          </h1>
          <p className="max-w-[41rem] sm:text-lg sm:leading-9">
            These are the paid products whose store pages describe them in English. You pay and download at the store.
            Prices were checked on {englishCheckedOn}.
          </p>
        </header>

        <section aria-labelledby="engine-stores">
          <h2 id="engine-stores" className={h2}>Unity Asset Store and Fab</h2>
          <p className="mt-3 max-w-[41rem]">
            Prices are in US dollars. Fab prices are for its Personal license. The store may show your local currency and
            add tax.
          </p>
          <ul className="mt-4 border-t border-stone-900">
            {marketplaceItems.map((item) => (
              <li key={item.id} className="border-b border-stone-200 py-5">
                <h3 className="text-lg font-bold text-stone-950">{item.name}</h3>
                <p className="mt-1 max-w-[41rem]">{item.text}</p>
                <ul className="mt-2">
                  {item.stores.map((store) => (
                    <li key={store.name}>
                      <EditorialLink
                        href={store.href}
                        prefetch={false}
                        purpose={item.id}
                        placement="en_products_market"
                        className="tm-link tm-link-row"
                      >
                        {store.name}, {store.price}
                        <span aria-hidden="true">→</span>
                      </EditorialLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="booth">
          <h2 id="booth" className={h2}>BOOTH</h2>
          <p className="mb-5 mt-3 max-w-[41rem]">
            BOOTH is a Japanese store with an English menu. Prices are in yen. Some product titles are in Japanese, with
            the English description further down the page.
          </p>
          <ul className="tm-index">
            {englishBoothItems.map((item) => (
              <li key={item.id}>
                <EditorialLink
                  href={item.href}
                  prefetch={false}
                  className="tm-index-row"
                  purpose={item.id}
                  placement="en_products_booth"
                >
                  <span className="tm-index-title">{item.name}</span>
                  <span className="tm-index-text">{item.text}</span>
                  <span className="tm-index-meta">
                    <span>{item.price}</span>
                    <span>See on BOOTH</span>
                  </span>
                  <span className="tm-index-arrow" aria-hidden="true">
                    →
                  </span>
                </EditorialLink>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="before">
          <h2 id="before" className={h2}>Before you buy</h2>
          <ul className="mt-4 list-disc space-y-1 pl-5">
            <li>Check the engine version and file formats on the store page.</li>
            <li>Some of these products were made with AI tools. The store page says what is included and how you may use it.</li>
            <li>
              Need help with a kit you bought? Use the <Link href="/d-studio/support" className="tm-link">support page</Link>.
            </li>
          </ul>
        </section>

        <section aria-labelledby="practice" className="border-t border-stone-900 pt-8">
          <h2 id="practice" className={h2}>Free: fix an AI draft in 3 questions</h2>
          <p className="mt-3 max-w-[41rem]">
            Compare a made-up staff notice with its source, choose what to correct, and see the reasons.
          </p>
          <p className="mt-3">
            <Link href="/en/products/source-check-demo" className="tm-link tm-link-row">
              Try the three questions<span aria-hidden="true">→</span>
            </Link>
          </p>
          <p className="mt-6 text-sm leading-7 text-stone-600">This page was written with AI.</p>
        </section>
      </div>
    </main>
  );
}
