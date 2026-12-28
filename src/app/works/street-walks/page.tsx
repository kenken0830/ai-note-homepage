import { StreetWalksPage, streetWalksMetadata } from "@/components/StreetWalksPage";

export const metadata = streetWalksMetadata("ja");

export default function StreetWalksJapanesePage() {
  return <StreetWalksPage locale="ja" />;
}
