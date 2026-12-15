import type { Metadata } from "next";
import {Studio} from "@/components/Studio";
import { siteConfig } from "@/config/site";
const pageTitle = "Explore 3D, music and AI workflows";
const pageDescription =
  "Tasmio AI’s English guide to comparing tools across 11 fields, with playable examples and project guides.";
const shareImage = "/d-studio/cqsa-cover.png";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/en",
    languages: { ja: "/", en: "/en", "x-default": "/" },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/en",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [{ url: shareImage, width: 1950, height: 1300 }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [shareImage],
  },
};

export default function Home(){return <main><Studio en/></main>}
