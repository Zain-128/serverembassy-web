import { Check } from "lucide-react";

const STEPS = ["Cart", "Details and payment", "Confirmation"];

/** Progress through checkout, shown in the page banner. `current` is 1-based. */
export default function CheckoutSteps({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" aria-label="Checkout progress">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const on = n === current;
        return (
          <li key={label} aria-current={on ? "step" : undefined} className={`flex items-center gap-2 ${on ? "font-semibold text-white" : "text-white/55"}`}>
            <span className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${on || done ? "bg-[#0066ff] text-white" : "ring-1 ring-white/30"}`}>
              {done ? <Check size={13} /> : n}
            </span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}
