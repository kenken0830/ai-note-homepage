import "./guide.css";

import { GuideAid } from "@/components/GuideAid";

/**
 * 手順記事の外枠。記事本体（page.tsx）は内容を固定しているので、
 * 組版（guide.css）と、目次・コピーの補助部品だけをここで足す。
 * 補助部品は <main> の外に置き、記事冒頭の広告表示の位置を変えない。
 */
export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tm-guide">
      <GuideAid />
      {children}
    </div>
  );
}
