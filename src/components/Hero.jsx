import { site, fill } from "@/lib/site";
import PriceTag from "./PriceTag";
import HeroCarousel from "./HeroCarousel";

export default function Hero() {
  const { brand, plan } = site;
  return (
    <section id="top" className="hero-mesh relative overflow-hidden pb-28 sm:pb-32">
      <div className="container-x grid items-center gap-8 pt-12 sm:pt-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-4 py-1.5 text-sm font-semibold text-forest">
            <span className="grid h-4 w-4 place-items-center rounded-sm border-2 border-leaf"><span className="h-1.5 w-1.5 rounded-full bg-leaf" /></span>
            100% pure veg, {brand.area}
          </p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">{brand.headline}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{fill(brand.subheadline)}</p>
          <div className="mt-7 flex flex-wrap items-end gap-6">
            <PriceTag />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#delivery" className="btn-primary">Check delivery for my area</a>
            <a href="#menu" className="btn-ghost">See the bowls</a>
          </div>
          <p className="mt-6 font-display text-lg italic text-leaf">{brand.motto}</p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-5">
          <div className="absolute inset-4 rounded-full bg-saffron/25 blur-3xl" aria-hidden="true" />
          <div className="absolute inset-0 rounded-full border border-dashed border-leaf/30" aria-hidden="true" />
          <div className="relative"><HeroCarousel /></div>
          <p className="absolute left-0 top-6 rounded-2xl bg-white px-3.5 py-2 text-sm font-bold text-forest shadow-lg">{plan.grams}g big bowl</p>
          <p className="absolute bottom-28 right-0 rounded-2xl bg-forest px-3.5 py-2 text-sm font-bold text-cream shadow-lg">Dressing on the side</p>
        </div>
      </div>
    </section>
  );
}