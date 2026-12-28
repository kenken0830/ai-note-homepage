import type { NextRequest } from "next/server";
import { siteConfig } from "@/config/site";

// ページの中で notFound() を呼ぶと、届く HTML が lang も本文も無い空の形になる（Next.js 16.2 で確かめた）。
// そのため、静的に作った英語のページを、番号 404 で返す。
const headers = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "private, no-cache, no-store, max-age=0, must-revalidate",
};

const plainPage = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page not found | ${siteConfig.name}</title></head><body><main><h1>We could not find that page.</h1><p><a href="/en">English home</a></p></main></body></html>`;

export async function GET(request: NextRequest) {
  let html = plainPage;
  try {
    const page = await fetch(new URL("/en/page-not-found", request.nextUrl.origin), {
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(3000),
    });
    if (page.ok) html = await page.text();
  } catch {
    // 取れない時は、上の短いページを返す。
  }
  return new Response(html, { status: 404, headers });
}
