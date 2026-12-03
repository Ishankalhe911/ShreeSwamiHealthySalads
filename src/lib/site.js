import data from "@/data/site.json";

export const site = data;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.your-domain.com";
export const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

/** Replaces {from} {perMeal} {grams} {zomato} so prices live in ONE place (site.json). */
export function fill(text = "") {
  const { plan, brand } = data;
  return text
    .replaceAll("{from}", `from ${inr(plan.from)}`)
    .replaceAll("{perMeal}", inr(plan.perMeal))
    .replaceAll("{grams}", plan.grams)
    .replaceAll("{zomato}", brand.zomatoName);
}
