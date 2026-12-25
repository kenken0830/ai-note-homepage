import type { Metadata } from "next";

import Link from "next/link";

import { CtaButton } from "@/components/CtaButton";

import { PageHero } from "@/components/PageHero";

import { Section } from "@/components/Section";

import { siteConfig } from "@/config/site";



export const metadata: Metadata = {

  title: "法務・ポリシー入口",

  description:

    "利用規約、プライバシー、広告表示など、正式化が必要な方針の現在地を示す準備中ページです。",

  alternates: { canonical: "/legal" },

  robots: { index: false, follow: false },

};



const legalItems = [

  ["特定商取引法に基づく表記", "販売開始前に、販売者情報、価格、支払い方法、返品条件を正式版へ差し替えます。"],

  ["利用規約", "テンプレート、プロンプト、有料記事の利用条件を正式版へ差し替えます。"],

  ["プライバシーポリシー", "2026年11月20日に制定しました。全文は、このページの下(日本語・English)にあります。"],

  ["ライセンス方針", "テンプレートやコードサンプルの再配布、商用利用、改変範囲を正式版へ差し替えます。"],

];



type PolicySection = {

  heading: string;

  intro?: string;

  items?: string[];

  contact?: boolean;

  gaOptOutLabel?: string;

};



type Policy = {

  lang: "ja" | "en";

  title: string;

  lead: string;

  sections: PolicySection[];

  contactBefore: string;

  contactAfter: string;

  effective: string;

};



const policies: Policy[] = [

  {

    lang: "ja",

    title: "プライバシーポリシー",

    lead: `${siteConfig.name}(https://www.ai-compass-journal.com 、以下「このサイト」)の運営者は、このサイトと、運営者が自分の SNS アカウントに投稿するための道具で扱う情報について、次のとおり定めます。`,

    sections: [

      {

        heading: "1. このサイトで集める情報",

        items: [

          "Google Analytics 4（GA4）: 計測が有効な場合、閲覧ページ、参照元、セッション、ブラウザや端末の種類などの情報を Google に送ります。Google はアクセス時の IP アドレスからおおよその地域を推定します。GA4 は訪問やセッションの区別にファーストパーティ Cookie（_ga など）を使います。",

          "GA4 の利用目的は、どのページがどれくらい閲覧されているかを把握し、サイトを改善することです。",

          "Vercel Web Analytics: 閲覧ページ、参照元、おおよその地域、OS、ブラウザ、端末の種類、一部のボタンや外部リンクのクリックを集計します。外部リンクのクリックでは遷移先の URL なども記録します。Cookie は使わず、訪問を区別する一時的な値は24時間で破棄されます。",

          "A8.netの広告計測: 議事録の記事を開くと、広告の計測画像を読み込むために閲覧者のブラウザがA8.netへ接続します。広告リンクを開いた場合もA8.netへ接続します。その際、IPアドレスなどの通信に伴う情報がA8.netに伝わります。",

          "計測を止めるには、ブラウザの設定でこのサイトの JavaScript を無効にすると、GA4 と Vercel Web Analytics の両方を停止できます。GA4 だけを止める場合は、対応ブラウザで Google 公式のアドオンを利用できます。",

          "短いリンク(/go/): 短いリンクが開かれた時は、日付・リンクの名前・回数だけを記録します。クッキー、IP アドレス、端末の情報は残しません。",

          "入力の書式: 会員登録・メールマガジンの登録・問い合わせの書式は、今はありません。「制作のご依頼」の入力欄は、書いた内容をブラウザの中で相談文にするだけで、保存も送信もしません。「メールで送る」を押すとお使いのメールの画面が開き、送信した時だけ運営者に届きます。",

        ],

        gaOptOutLabel: "Google Analytics オプトアウト アドオン",

      },

      {

        heading: "2. SNS への投稿の道具で扱う情報",

        intro: "運営者は、Threads・Instagram・Pinterest・Bluesky などの公式の API を、運営者が持つアカウントに、運営者が作った物を投稿するためだけに使います。",

        items: [

          "ほかの利用者のアカウント・投稿・個人の情報に触れたり、集めたり、残したりしません。",

          "API の接続の鍵は、運営者のパソコンの中に暗号化してしまいます。第三者に渡しません。",

          "得た情報を売ったり、広告に使ったりしません。",

          "投稿には、AI を使った事を、各サイトの公式の表示の欄と本文で示します。",

        ],

      },

      {

        heading: "3. 外のサイト",

        items: [

          "このサイトから移る先(note・BOOTH・Fab・ココナラ・YouTube・Substack・各 SNS など)は、それぞれのサイトの決まりに従います。",

          "商品の購入と支払いは、各ストアの中で行われます。このサイトは支払いの情報を受け取りません。",

        ],

      },

      {

        heading: "4. 情報の削除",

        items: [

          "このサイトと投稿の道具は、利用者の個人の情報を残していません。",

          "それでも削除や確認を求める場合は、下の問い合わせからご連絡ください。確かめて、お返事します。",

        ],

      },

      { heading: "5. 問い合わせ", contact: true },

      {

        heading: "6. 変更",

        intro: "このポリシーを変える時は、このページで知らせ、下の日付を改めます。",

      },

    ],

    contactBefore: "このサイトの問い合わせのページ(",

    contactAfter: ")からご連絡ください。",

    effective: "制定: 2026年11月20日　改定: 2026年12月25日",

  },

  {

    lang: "en",

    title: "Privacy Policy (English)",

    lead: 'The operator of Tasmio AI (https://www.ai-compass-journal.com, "this site") handles information as follows, both on this site and in the tool the operator uses to post to the operator\'s own social media accounts.',

    sections: [

      {

        heading: "1. Information collected on this site",

        items: [

          "Google Analytics 4 (GA4): When enabled, GA4 sends information such as page views, referrers, session data, browser and device type to Google. Google estimates approximate location from the IP address used to access the site. GA4 uses first-party cookies such as _ga to distinguish visitors and sessions.",

          "We use GA4 to understand which pages people view and how often, so we can improve the site.",

          "Vercel Web Analytics: We use anonymous statistics about page views, referrers, approximate region, operating system, browser, device type, and clicks on selected buttons and external links. Click events for external links can include the destination URL. Vercel uses a temporary value to distinguish visits and discards it after 24 hours. It uses no cookies.",

          "A8.net ad measurement: When you open the meeting-notes article, your browser contacts A8.net to load the ad measurement image. Opening the ad link also contacts A8.net. A8.net receives request information such as your IP address.",

          "To stop both GA4 and Vercel Web Analytics, disable JavaScript for this site in your browser settings. To stop GA4 alone, use Google's official opt-out add-on in a supported browser.",

          "Short links (/go/): when a short link is opened, only the date, the link name and the count are recorded. No cookies, IP addresses or device information are stored.",

          "Forms: there are currently no sign-up, newsletter or contact forms on this site. The fields on the commission page only turn your notes into a message inside your browser. Nothing is stored or sent. The email button opens your own mail app, and we receive the message only when you send it there.",

        ],

        gaOptOutLabel: "Google Analytics Opt-out Browser Add-on",

      },

      {

        heading: "2. Information handled by the posting tool",

        intro: "The operator uses the official APIs of Threads, Instagram, Pinterest, Bluesky and similar services only to publish the operator's own content to accounts the operator owns.",

        items: [

          "The tool does not access, collect or store other users' accounts, posts or personal information.",

          "API access keys are stored encrypted on the operator's own computer and are never shared with third parties.",

          "No data is sold or used for advertising.",

          "Each post discloses AI use through the platform's official field and in the post text.",

        ],

      },

      {

        heading: "3. External sites",

        items: [

          "Linked sites (note, BOOTH, Fab, Coconala, YouTube, Substack, social networks and others) are governed by their own policies.",

          "Purchases and payments take place inside each store. This site does not receive payment information.",

        ],

      },

      {

        heading: "4. Data deletion",

        items: [

          "This site and the posting tool do not store users' personal information.",

          "If you still wish to request deletion or confirmation, please use the contact below. We will check and reply.",

        ],

      },

      { heading: "5. Contact", contact: true },

      {

        heading: "6. Changes",

        intro: "Any change will be announced on this page with an updated date.",

      },

    ],

    contactBefore: "Please contact us through this site's contact page (",

    contactAfter: ").",

    effective: "Effective: November 20, 2026. Last updated: December 25, 2026",

  },

];



function PrivacyPolicy({ policy }: { policy: Policy }) {

  return (

    <article lang={policy.lang} className="max-w-[46rem] border-t border-stone-900 pt-8">

      <h2 className="text-[clamp(1.35rem,2.6vw,1.8rem)] font-bold leading-[1.5] text-stone-950">{policy.title}</h2>

      <p className="mt-4 leading-8 text-stone-700">{policy.lead}</p>

      {policy.sections.map((section) => (

        <section key={section.heading} className="mt-8">

          <h3 className="text-lg font-bold text-stone-950">{section.heading}</h3>

          {section.intro ? <p className="mt-3 leading-8 text-stone-700">{section.intro}</p> : null}

          {section.items ? (

            <ul className="mt-3 list-disc space-y-2 pl-5 leading-8 text-stone-700">

              {section.items.map((item) => (

                <li key={item}>{item}</li>

              ))}

            </ul>

          ) : null}

          {section.gaOptOutLabel ? (

            <p className="mt-3 leading-7">

              <a

                href="https://tools.google.com/dlpage/gaoptout"

                className="inline-flex min-h-11 items-center font-semibold text-stone-950 underline underline-offset-4"

                rel="noopener"

              >

                {section.gaOptOutLabel}

              </a>

            </p>

          ) : null}

          {section.contact ? (

            <p className="mt-3 leading-7 text-stone-700">

              {policy.contactBefore}

              <Link href="/d-studio/support" className="font-semibold text-stone-950 underline underline-offset-4">

                /d-studio/support

              </Link>

              {policy.contactAfter}

            </p>

          ) : null}

        </section>

      ))}

      <p className="mt-8 text-sm text-stone-500">{policy.effective}</p>

    </article>

  );

}



export default function LegalPage() {

  return (

    <main>

      <div className="tm-shell mt-6 text-[0.9375rem] leading-7 text-stone-700 [&>p]:max-w-[46rem]"><p>このページでいう販売開始は、当サイト内での新たな直接販売を指します。3D素材は外部ストアで販売しています。映像と3DCGの制作は「制作のご依頼」で案内し、お支払いは、会社・お店の方は請求書（先払い）、個人の方はココナラで行います。メルマガ登録と、AIの個別相談・導入支援は休止中です。新しい広告や、このサイト内での申込受付は承認後に限ります。</p><p lang="en">3D assets are sold through external stores, and video and 3DCG commissions are paid by invoice in advance (businesses in Japan) or on Coconala (individuals in Japan). Direct sales on this site, additional ads and new forms require approval. Newsletter registration and AI consulting are closed.</p></div>
      <PageHero

        eyebrow="法務・ポリシー"

        title="広告、プライバシーと外部サービスについて"

        description="現時点では正式な法務文書ではありません。アクセス解析は利用中です。ElevenLabsの解説記事と、Nottaを案内する議事録の記事では、記事冒頭とリンク直前に広告であることを表示しています。議事録の記事にはA8.netの広告リンクと計測画像があります。商品販売、新たな広告リンク、メルマガ、フォーム連携は、人間が必要な文書を承認するまで開始しません。"

      />

      <Section>
        <p className="mb-6 max-w-[46rem] leading-8">作品の再生を選ぶとYouTubeに接続します。外部ストアでの購入には各ストアの条件が適用されます。<br/><span lang="en">Loading a player connects to YouTube. Purchases are subject to the terms of each store.</span></p>

        <dl className="tm-facts max-w-[52rem]">

          {legalItems.map(([title, text]) => (

            <div key={title}>

              <dt>{title}</dt>

              <dd>{text}</dd>

            </div>

          ))}

        </dl>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">

          <CtaButton href="/products" variant="secondary">

            商品一覧へ戻る

          </CtaButton>

          <CtaButton href="/free" variant="secondary">

            無料キットを見る

          </CtaButton>

        </div>

      </Section>

      <Section id="privacy" tone="soft">

        <div className="grid gap-14">

          {policies.map((policy) => (

            <PrivacyPolicy key={policy.lang} policy={policy} />

          ))}

        </div>

      </Section>

    </main>

  );

}

