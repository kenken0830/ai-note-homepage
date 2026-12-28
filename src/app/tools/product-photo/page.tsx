import { FreeToolPage } from "@/components/FreeToolPage";
import { productPhoto, freeToolMetadata } from "@/data/freeTools";

export const metadata = freeToolMetadata(productPhoto.ja, "ja");

export default function ProductPhotoPage() {
  return <FreeToolPage locale="ja" copy={productPhoto.ja} />;
}
