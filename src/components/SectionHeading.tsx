type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-[44rem]">
      <p className="tm-kicker">{eyebrow}</p>
      <h2 className="mt-3 text-[clamp(1.45rem,2.8vw,2.1rem)] font-bold leading-[1.45] text-stone-950">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-[1.95] text-stone-600">
          {description}
        </p>
      ) : null}
    </div>
  );
}
