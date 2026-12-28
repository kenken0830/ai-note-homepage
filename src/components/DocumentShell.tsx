"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { editorialLocale } from "@/data/editorialNavigation";

function useQueryLanguage() {
  try {
    return useSearchParams().get("lang");
  } catch {
    // 組み立てる時に作っておくページには「?」が無く、Next.js がここで止める。
    // そのまま投げると全ページが作り置きできなくなるので、「?」無しとして進める。
    return null;
  }
}

/**
 * いちばん外側の html。言葉を住所から決め、サーバーから届く HTML の時点で正しくする。
 * /tools?lang=en だけは「?」で言葉が変わる。このページは開くたびに作るので、「?」も読める。
 */
export function DocumentShell({ children }: { children: React.ReactNode }) {
  const { language } = editorialLocale(usePathname(), useQueryLanguage());
  return (
    <html lang={language} suppressHydrationWarning>
      {children}
    </html>
  );
}
