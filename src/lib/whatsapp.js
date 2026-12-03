import { site, fill } from "./site";

export const waUrl = (msg) => `https://wa.me/${site.brand.whatsapp}?text=${encodeURIComponent(msg)}`;
export const generalMsg = `Hi ${site.brand.fullName}! I'd like to know more about the 5-day plan and the delivery charge for my area.`;

export function kmBetween(a, b) {
  const R = 6371, rad = (d) => (d * Math.PI) / 180;
  const x = Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

export function orderMessage(o) {
  const plan = site.delivery.plans.find((p) => p.id === o.planId);
  const lines = [`Hi ${site.brand.fullName}!`, "", `• Plan: ${fill(plan.title)}`, `• Area: ${o.area || "—"}`];
  if (o.pin) {
    lines.push(`• Pin: https://maps.google.com/?q=${o.pin.lat},${o.pin.lng}`);
    lines.push(`• Approx. distance: ${kmBetween(site.kitchen, o.pin).toFixed(1)} km`);
  }
  lines.push(`• Delivery to: ${o.addressType}`, `• Lunch slot: ${o.slot}`, `• Start: ${o.startDay}`);
  if (o.note) lines.push(`• Note: ${o.note}`);
  lines.push("", "Please confirm the delivery charge for this location and how to confirm my order. Thank you!");
  return lines.join("\n");
}
