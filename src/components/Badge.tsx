type BadgeProps = {
  children: React.ReactNode;
  tone?: "teal" | "stone" | "dark";
};

export function Badge({ children, tone = "teal" }: BadgeProps) {
  const toneClass = {
    teal: "border-teal-200 bg-teal-50 text-teal-800",
    stone: "border-stone-300 bg-white text-stone-700",
    dark: "border-stone-900 bg-stone-900 text-white",
  }[tone];

  return (
    <span className={`inline-flex rounded-[2px] border px-2 py-0.5 text-xs font-bold leading-5 ${toneClass}`}>
      {children}
    </span>
  );
}
