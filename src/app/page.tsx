import {publishedAiUseCases} from "@/data/aiUseCaseRegistry";
const recommendedSlugs = [
 "meeting-notes-to-minutes",
 "find-routine-automation",
 "make-weekly-report",
 "make-prompt-template",
 "make-checklist",
];
import type { Metadata } from "next";
import {Studio} from "@/components/Studio";
export const metadata: Metadata = {
  title: {absolute:"Tasmio AI ｜ 映像・音楽・3Dの作品と仕事の自動化"}, description: "自社作品を見て、音声を聴き、3Dの配置を試す。11分野の制作手順と費用を比べられます。",
  alternates: { canonical: "/", languages: { ja: "/", en: "/en", "x-default": "/" } },
};

export default function Home(){return <main><Studio /><div className="studio"><section className="studioSection"><h2>仕事で試せる5つの手順</h2>{publishedAiUseCases.filter(a=>recommendedSlugs.includes(a.slug)).map(a=><a key={a.slug} className="projectLine" href={"/ai-use-cases/"+a.slug}>{a.title} →</a>)}</section></div></main>}
