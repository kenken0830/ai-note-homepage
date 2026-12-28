import type { KitStep } from "@/data/sourceCheckKitPage";

export function KitSteps({ steps }: { steps: KitStep[] }) {
  return (
    <ol className="mt-4 border-t border-stone-900">
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 border-b border-stone-200 py-3">
          <b className="text-teal-700">{index + 1}</b>
          <div>
            <b className="text-stone-950">{step.title}</b>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="tm-facts mt-4">
      {rows.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
