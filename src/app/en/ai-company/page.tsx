import type { Metadata } from "next";

import { AiCompany } from "@/components/AiCompany";
import { aiCompany } from "@/data/aiCompany";

export const metadata: Metadata = {
  title: aiCompany.en.metaTitle,
  description: aiCompany.en.metaDescription,
  alternates: { canonical: "/en/ai-company", languages: { ja: "/ai-company", en: "/en/ai-company" } },
};

export default function Page() {
  return <AiCompany language="en" />;
}
