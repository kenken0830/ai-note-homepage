import { StreetWalksPage, streetWalksMetadata } from "@/components/StreetWalksPage";

export const metadata = streetWalksMetadata("en");

export default function StreetWalksEnglishPage() {
  return <StreetWalksPage locale="en" />;
}
