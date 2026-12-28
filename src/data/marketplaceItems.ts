import { findGoLink } from "@/lib/goLinks";

/**
 * Unity Asset Store と Fab で、いま買える物。/en/products に並べる。
 * 売り場のページを開いて、名前・値段・対応する版を確かめた物だけを足す。
 */
export type MarketplaceItem = {
  id: string;
  name: string;
  text: string;
  stores: { name: string; price: string; href: string }[];
};

function goHref(code: string) {
  if (!findGoLink(code)) throw new Error(`goLinks.json に無いコードです: ${code}`);
  return `/go/${code}`;
}

export const marketplaceItems: MarketplaceItem[] = [
  {
    id: "subway-station",
    name: "Japanese Subway Station Kit",
    text: "A passage, a platform, a train and a night crossing. The Unity version uses URP. The Fab listing also includes FBX files.",
    stores: [
      { name: "Unity Asset Store", price: "$29.99", href: goHref("jsk-unity-en01") },
      { name: "Fab", price: "$29.99", href: goHref("jsk-fab-en01") },
    ],
  },
  {
    id: "kyoto-town",
    name: "Kyoto-Style Retro Town Kit",
    text: "A machiya alley, Showa-era shops and a shrine, as FBX files.",
    stores: [
      { name: "Fab", price: "$34.99", href: goHref("kyoto-fab-en01") },
    ],
  },
  {
    id: "konbini",
    name: "Yorube Mart Convenience Store Interior Kit",
    text: "Modular parts for the inside of a Japanese konbini, as FBX files.",
    stores: [
      { name: "Fab", price: "$29.99", href: goHref("jcv-fab-en01") },
    ],
  },
  {
    id: "school",
    name: "Japanese School & School Grounds",
    text: "A school building and its grounds for Unreal Engine.",
    stores: [
      { name: "Fab", price: "$29.99", href: goHref("school-fab-en01") },
    ],
  },
  {
    id: "shrine",
    name: "Japanese Shrine & Approach",
    text: "A shrine and the path leading to it, for Unity with URP.",
    stores: [
      { name: "Unity Asset Store", price: "$29.99", href: goHref("shrine-unity-en01") },
      { name: "Fab", price: "$29.99", href: goHref("shrine-fab-en01") },
    ],
  },
  {
    id: "showa-cafe",
    name: "Showa Cafe Environment Kit",
    text: "A retro Japanese coffee shop for Unity with URP, with editable Blender files.",
    stores: [
      { name: "Unity Asset Store", price: "$19.99", href: goHref("cafe-unity-en01") },
      { name: "Fab", price: "$19.99", href: goHref("cafe-fab-en01") },
    ],
  },
  {
    id: "onsen",
    name: "Japanese Onsen Ryokan & Alley Environment",
    text: "A hot spring inn and its alley. Choose the Unity version, or the Unreal Engine version on Fab.",
    stores: [
      { name: "Unity Asset Store", price: "$19.99", href: goHref("joa-unity-en01") },
      { name: "Fab", price: "$19.99", href: goHref("joa-fab-en01") },
    ],
  },
  {
    id: "signs",
    name: "Japanese Signs Pack",
    text: "100 retro and street signs for Unity.",
    stores: [
      { name: "Unity Asset Store", price: "$14.99", href: goHref("signs-unity-en01") },
    ],
  },
  {
    id: "shelter",
    name: "Temporary Emergency Shelter Setup Kit",
    text: "Props for an emergency shelter, in Blender, FBX and GLB formats.",
    stores: [
      { name: "Fab", price: "$19.99", href: goHref("shelter-fab-en01") },
    ],
  },
  {
    id: "sf-power",
    name: "SF Power & Maintenance Modules",
    text: "Sci-fi power and maintenance modules, in Blender, FBX and GLB formats.",
    stores: [
      { name: "Fab", price: "$9.99", href: goHref("sfpower-fab-en01") },
    ],
  },
];
