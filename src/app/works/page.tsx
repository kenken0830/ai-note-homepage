import { Section } from "@/components/Section";
import { StorefrontGrid } from "@/components/StorefrontGrid";
import { storefrontGroups } from "@/data/storefronts";
import {Studio} from "@/components/Studio";
export const metadata={title:"作品と販売先",alternates:{canonical:"/works",languages:{ja:"/works",en:"/en/works"}}};
export default function Page(){return <main><Studio works />
      {storefrontGroups.map((group, index) => (
        <Section key={group.id} tone={index % 2 === 0 ? "white" : "soft"}>
          <h2 className="text-3xl font-semibold text-stone-950">{group.title}</h2>
          <p className="mt-3 max-w-3xl leading-8 text-stone-600">{group.description}</p>
          <StorefrontGrid items={group.items} placement={`works_${group.id}`} editorial />
        </Section>
      ))}
    </main>}
