import { findGoLink } from "@/lib/goLinks";

const code = "jcv-booth-m10";
const productLink = findGoLink(code);

export const featuredStoreProduct =
  productLink?.to === "https://d-studio.booth.pm/items/9211445"
    ? {
        id: code,
        title: "よるべマート（FBX版）",
        description: "D-Studioのゲーム制作向け3D素材です。価格と収録内容はBOOTHで確認できます。",
        href: "/go/" + code,
      }
    : null;
