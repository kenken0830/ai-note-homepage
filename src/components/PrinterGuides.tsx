import { printerGuides } from "@/data/freeTools";

const labels = {
  ja: {
    heading: "印刷会社の公式の案内",
    note: (checked: string) =>
      `${checked}に開いて確かめた数字です。商品や紙で変わる事があります。道具の最初の数字のうち、塗り足し3mm、文字3mm、解像度350は、この案内を元にした例です。`,
    columns: ["塗り足し", "文字の位置", "解像度"],
  },
  en: {
    heading: "What printers publish",
    note: (checked: string) =>
      `I checked these pages on ${checked}. The bleed and inset are worked out from the file sizes each US printer lists. Numbers differ by product, so use the template for the card you order.`,
    columns: ["Bleed", "Text inset", "Resolution"],
  },
} as const;

/** カードの点検の下に置く、印刷会社ごとの数字と出典。 */
export function PrinterGuides({ locale }: { locale: "ja" | "en" }) {
  const label = labels[locale];
  const { checked, rows } = printerGuides[locale];

  return (
    <section aria-labelledby="printers" className="border-t border-stone-900 pt-8">
      <h2 id="printers" className="text-xl font-bold leading-snug text-stone-950 sm:text-2xl">{label.heading}</h2>
      <p className="mt-3 max-w-[46rem]">{label.note(checked)}</p>
      <ul className="mt-5 border-b border-stone-200">
        {rows.map((row) => (
          <li key={row.name} className="grid gap-x-10 gap-y-2 border-t border-stone-200 py-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
            <div>
              <h3 className="font-sans font-bold leading-7 text-stone-950">{row.name}</h3>
              {row.links.map(([text, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="tm-link tm-link-row mr-4 text-sm">
                  {text}
                </a>
              ))}
            </div>
            <dl className="grid gap-x-8 gap-y-1 sm:grid-cols-3">
              {[row.bleed, row.inset, row.resolution].map((value, index) => (
                <div key={label.columns[index]} className="grid grid-cols-[6rem_minmax(0,1fr)] leading-7 sm:block">
                  <dt className="text-sm leading-7 text-stone-600">{label.columns[index]}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
