import { FreeToolPage } from "@/components/FreeToolPage";
import { productPhoto, freeToolMetadata } from "@/data/freeTools";

export const metadata = freeToolMetadata(productPhoto.en, "en");

export default function ProductPhotoEnglishPage() {
  return <FreeToolPage locale="en" copy={productPhoto.en} />;
}
