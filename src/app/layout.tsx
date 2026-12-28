import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import {
  JsonLd,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/components/JsonLd";
import { DocumentShell } from "@/components/DocumentShell";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";
import "./globals.css";
import "./studio.css";

const metadataBase = siteConfig.siteUrl
  ? new URL(siteConfig.siteUrl)
  : undefined;

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase,
  applicationName: siteConfig.name,
  appleWebApp: {
    capable: true,
    title: siteConfig.name,
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.ogDescription,
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
    siteName: siteConfig.name,
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/studio-hero.webp", width: 1942, height: 809 }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.ogDescription,
    images: ["/studio-hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { color: "#fbfaf6" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  return (
    <DocumentShell>
      <head>
        <JsonLd data={[buildWebSiteSchema(), buildOrganizationSchema()]} />
      </head>
      <body>
        <SiteHeader />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <SiteFooter />
        <Analytics />
        {measurementId && /^G-[A-Z0-9]+$/.test(measurementId) ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(measurementId)});`}
            </Script>
          </>
        ) : null}
      </body>
    </DocumentShell>
  );
}
