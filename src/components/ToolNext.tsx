import Link from "next/link";
import { JobIndex } from "@/components/JobIndex";
import { calculators, freeTierArticles } from "@/data/jobs";

/**
 * 計算ツールの末尾に置く「ほかに確かめられるもの」。
 * 項目は data/jobs.ts から引き、いま開いているページは除く。
 */
export function ToolNext({ current }: { current: string }) {
  const items = [...calculators, ...freeTierArticles].filter((item) => item.href !== current);

  return (
    <nav aria-labelledby="tool-next-heading" className="border-t border-stone-900 pt-6">
      <h2 id="tool-next-heading" className="mb-4 text-xl font-bold text-stone-950 sm:text-2xl">
        ほかに確かめられるもの
      </h2>
      <JobIndex items={items} noteId="tool-next-ad-note" />
      <p className="mt-3 flex flex-wrap gap-x-6">
        <Link href="/tools" className="tm-link tm-link-row">
          AIツールの比較を見る
        </Link>
        <Link href="/ai-use-cases" className="tm-link tm-link-row">
          仕事別の手順を探す
        </Link>
      </p>
    </nav>
  );
}
