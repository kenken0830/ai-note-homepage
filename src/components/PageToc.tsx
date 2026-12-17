type PageTocProps = {
  /** 目次の見出し。nav のラベルにも使う */
  label: string;
  items: { href: string; label: string; meta?: string }[];
};

/**
 * ページ内の目次。スマホでは折り返すボタンの列、PCでは左に固定する罫線つきの一覧になる。
 */
export function PageToc({ label, items }: PageTocProps) {
  return (
    <nav aria-label={label} className="tm-pagetoc">
      <p className="tm-kicker">{label}</p>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>
              {item.label}
              {item.meta ? <span>{item.meta}</span> : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
