import { site, fill } from "@/lib/site";
import { waUrl, generalMsg } from "@/lib/whatsapp";

export default function Footer() {
  const { brand, plan } = site;
  return (
    <footer className="bg-forest py-12 text-cream/85">
      <div className="container-x flex flex-col justify-between gap-8 md:flex-row">
        <div className="max-w-sm">
          <p className="font-display text-2xl font-bold text-white">{brand.fullName}</p>
          <p className="mt-2 font-display italic">{brand.motto}</p>
          <p className="mt-3 text-sm">100% pure veg · {plan.grams}g bowls · {brand.area}</p>
        </div>
        <div>
          <p className="text-sm">Plan {fill("{from}")}. Delivery charges depend on your location.</p>
          <a href={waUrl(generalMsg)} target="_blank" rel="noopener noreferrer" className="btn mt-3 bg-white/10 text-white hover:bg-white/20">WhatsApp +91 {brand.whatsappDisplay}</a>
        </div>
      </div>
      <p className="container-x mt-8 border-t border-white/10 pt-6 text-xs text-cream/60">© {new Date().getFullYear()} {brand.fullName}</p>
    </footer>
  );
}
