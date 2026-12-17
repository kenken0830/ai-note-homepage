type SectionProps = {
  children: React.ReactNode;
  id?: string;
  tone?: "white" | "soft" | "dark";
  className?: string;
};

export function Section({
  children,
  id,
  tone = "white",
  className = "",
}: SectionProps) {
  const toneClass = {
    white: "text-stone-950",
    soft: "bg-stone-50 text-stone-950",
    dark: "bg-stone-950 text-white",
  }[tone];

  return (
    <section id={id} className={`tm-section tm-band ${toneClass} scroll-mt-24 py-11 sm:py-16 ${className}`}>
      <div className="tm-band-inner">{children}</div>
    </section>
  );
}
