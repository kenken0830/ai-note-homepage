import { EditorialLink } from "@/components/EditorialLink";
import type { StoreItem } from "@/data/storeProducts";

/** BOOTHの商品を、名前・価格・使い道の行で並べる */
export function StoreItemList({ items, placement }: { items: StoreItem[]; placement: string }) {
  return (
    <ul className="tm-index">
      {items.map((item) => (
        <li key={item.id}>
          {/* 先読みすると、押していないのに数が増えるので切る */}
          <EditorialLink href={item.href} prefetch={false} className="tm-index-row" purpose={item.id} placement={placement}>
            <span className="tm-index-title">{item.name}</span>
            <span className="tm-index-text">{item.text}</span>
            <span className="tm-index-meta">
              <span>{item.price}</span>
              <span>BOOTHで見る</span>
            </span>
            <span className="tm-index-arrow" aria-hidden="true">
              →
            </span>
          </EditorialLink>
        </li>
      ))}
    </ul>
  );
}
