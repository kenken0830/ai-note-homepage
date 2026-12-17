import Link from "next/link";
import { EditorialLink } from "@/components/EditorialLink";
import { adNotice, type JobEntry } from "@/data/jobs";

type JobIndexProps = {
  items: JobEntry[];
  /** 広告の案内文に付けるid。同じページに複数置くときは別の値にする */
  noteId: string;
  /** 指定すると、行のクリックを cta_click（purpose=行のid）として計測する */
  placement?: string;
};

/**
 * 仕事・記事・道具を罫線で区切って並べる一覧。
 * 広告を含む記事には※を付け、一覧の下に承認済みの案内文を1回だけ添える。
 */
export function JobIndex({ items, noteId, placement }: JobIndexProps) {
  const hasAdItem = items.some((item) => item.hasAd);

  return (
    <>
      <ul className="tm-index">
        {items.map((item) => {
          const describedBy = item.hasAd ? noteId : undefined;
          const row = (
            <>
              <span className="tm-index-meta">
                <span>{item.kind}</span>
                {item.kind === "手順" && item.meta ? <span>目安 {item.meta}</span> : null}
              </span>
              <span className="tm-index-title">
                {item.job}
                {item.hasAd ? <sup aria-hidden="true">※</sup> : null}
              </span>
              <span className="tm-index-text">{item.gain}</span>
              <span className="tm-index-arrow" aria-hidden="true">
                →
              </span>
            </>
          );

          return (
            <li key={item.id}>
              {placement ? (
                <EditorialLink
                  href={item.href}
                  className="tm-index-row"
                  aria-describedby={describedBy}
                  purpose={item.id}
                  placement={placement}
                >
                  {row}
                </EditorialLink>
              ) : (
                <Link href={item.href} className="tm-index-row" aria-describedby={describedBy}>
                  {row}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      {hasAdItem ? (
        <p id={noteId} className="mt-3 text-sm leading-7 text-stone-600">
          ※ {adNotice}
        </p>
      ) : null}
    </>
  );
}
