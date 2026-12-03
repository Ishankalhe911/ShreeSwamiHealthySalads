import { site, inr } from "@/lib/site";

/** The ONLY place the plan price is rendered. Always shows it as a starting price. */
export default function PriceTag({ note = true, className = "" }) {
  const { plan } = site;
  return (
    <div className={className}>
      <p className="font-display text-3xl font-bold text-forest">
        <span className="text-base font-semibold text-forest/70">from </span>
        {inr(plan.from)}
        <span className="text-base font-semibold text-forest/70"> / 5 days</span>
      </p>
      <p className="mt-1 text-sm text-ink/70">{inr(plan.perMeal)} a meal, {plan.grams}g bowl</p>
      {note && <p className="mt-2 max-w-sm text-xs text-chili">{plan.priceNote}</p>}
    </div>
  );
}
