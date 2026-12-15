import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "メルマガ登録",
  description:
    "現在、メルマガの登録受付は休止しています。",
  alternates: { canonical: "/newsletter" },
  robots: { index: false, follow: false },
};

export default function Newsletter(){return <main><PageHero eyebrow="Newsletter" title="メルマガの登録は休止中です" description="新しい記事や作品は更新情報からご覧ください。無料キットは登録せずに使えます。" primaryCta={{label:"更新情報を見る",href:"/updates"}} secondaryCta={{label:"無料キットを開く",href:"/free"}}/></main>}