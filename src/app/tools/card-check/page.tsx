import { FreeToolPage } from "@/components/FreeToolPage";
import { PrinterGuides } from "@/components/PrinterGuides";
import { cardCheck, freeToolMetadata } from "@/data/freeTools";

export const metadata = freeToolMetadata(cardCheck.ja, "ja");

export default function CardCheckPage() {
  return (
    <FreeToolPage locale="ja" copy={cardCheck.ja}>
      <PrinterGuides locale="ja" />
    </FreeToolPage>
  );
}
