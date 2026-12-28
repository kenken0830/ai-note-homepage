import { Section } from "@/components/Section";
import { StorefrontGrid } from "@/components/StorefrontGrid";
import { storefrontGroups } from "@/data/storefronts";
import { BrowserPlay } from "@/components/BrowserPlay";
import { PlayableWorks } from "@/components/PlayableWorks";
import { StreetWalksBand } from "@/components/StreetWalksPage";
import {Studio} from "@/components/Studio";
import { CtaButton } from "@/components/CtaButton";
// 動画が見られるかを、1時間ごとに確かめ直す（src/lib/publicWorks.ts）
export const revalidate = 3600;

export const metadata={title:"作品と販売先",description:"「何回でも」「トントン」「湯の宿」など、公開中のアニメと3Dの映像をまとめて見られます。3D素材の入口もここです。",alternates:{canonical:"/works",languages:{ja:"/works",en:"/en/works"}}};
export default function Page(){return <main><Studio works />
      <Section tone="soft">
        <StreetWalksBand locale="ja" />
      </Section>
      <Section>
        <BrowserPlay locale="ja" />
      </Section>
      <Section>
        <h2 className="text-3xl font-semibold text-stone-950">遊べるゲームと、3Dの小物</h2>
        <p className="mt-3 max-w-3xl leading-8 text-stone-600">Robloxで公開中のゲーム2本と、VRChat向けの小物です。</p>
        <PlayableWorks />
      </Section>
      <Section tone="soft">
        <h2 className="text-3xl font-semibold text-stone-950">AIと1人で会社を作る</h2>
        <p className="mt-3 max-w-3xl leading-8 text-stone-600">記事・動画・ゲーム・3D・アプリ・ホームページ・音楽の7つを、どう作り、どこに出し、どれだけ見られたかを全部見せます。</p>
        <CtaButton href="/ai-company" trackingId="works_ai_company" className="mt-6">7つの仕事の今を見る</CtaButton>
      </Section>
      <Section>
        <h2 className="text-3xl font-semibold text-stone-950">制作のご依頼</h2>
        <p className="mt-3 max-w-3xl leading-8 text-stone-600">お店の15秒CM、商品の3DCG動画、曲に合わせた30秒のMVをお受けしています。</p>
        <CtaButton href="/commission" trackingId="works_commission" className="mt-6">見本と価格を見る</CtaButton>
      </Section>
      <Section tone="soft">
        <h2 className="text-3xl font-semibold text-stone-950">調べて作ったサイト</h2>
        <p className="mt-3 max-w-3xl leading-8 text-stone-600">補助金、粗大ごみ、退去費用、内申点など、公式の資料をAIと調べて比べられる形にした7つのサイトです。</p>
        <CtaButton href="/sites" trackingId="works_sites" className="mt-6">7つのサイトを見る</CtaButton>
      </Section>
      {storefrontGroups.map((group, index) => (
        <Section key={group.id} tone={index % 2 === 0 ? "white" : "soft"}>
          <h2 className="text-3xl font-semibold text-stone-950">{group.title}</h2>
          <p className="mt-3 max-w-3xl leading-8 text-stone-600">{group.description}</p>
          <StorefrontGrid items={group.items} placement={`works_${group.id}`} editorial />
        </Section>
      ))}
    </main>}
