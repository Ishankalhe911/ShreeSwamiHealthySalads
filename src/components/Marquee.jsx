import { site, fill } from "@/lib/site";

export default function Marquee() {
  const items = [...site.marquee, ...site.marquee];
  return (
    <div className="marquee overflow-hidden bg-forest py-3.5 text-cream" aria-hidden="true">
      <div className="marquee-track flex w-max">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-5 px-5 text-sm font-semibold tracking-wide">
            {fill(t)} <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
          </span>
        ))}
      </div>
    </div>
  );
}
