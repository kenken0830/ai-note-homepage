import { FreeToolPage } from "@/components/FreeToolPage";
import { PrinterGuides } from "@/components/PrinterGuides";
import { cardCheck, freeToolMetadata } from "@/data/freeTools";

export const metadata = freeToolMetadata(cardCheck.en, "en");

export default function CardCheckEnglishPage() {
  return (
    <FreeToolPage locale="en" copy={cardCheck.en}>
      <PrinterGuides locale="en" />
    </FreeToolPage>
  );
}
