import type { Metadata } from "next";

import { AiCompany } from "@/components/AiCompany";
import { aiCompany } from "@/data/aiCompany";

export const metadata: Metadata = {
  title: aiCompany.ja.metaTitle,
  description: aiCompany.ja.metaDescription,
  alternates: { canonical: "/ai-company", languages: { ja: "/ai-company", en: "/en/ai-company" } },
};

export default function Page() {
  return <AiCompany language="ja" />;
}
