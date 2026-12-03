import { site, fill, SITE_URL } from "./site";

/** JSON-LD built from site.json so Google sees the same facts as your visitors. */
export function buildSchema() {
  const { brand, plan, bowls, faqs } = site;
  return [
    {
      "@context": "https://schema.org",
      "@type": "FoodEstablishment",
      name: brand.fullName,
      url: SITE_URL,
      telephone: `+${brand.whatsapp}`,
      servesCuisine: "Salads, Vegetarian",
      areaServed: ["Pune", "Pimpri-Chinchwad"],
      description: fill(brand.description),
      hasMenu: {
        "@type": "Menu",
        hasMenuItem: bowls.map((b) => ({
          "@type": "MenuItem",
          name: b.name,
          description: b.description,
          suitableForDiet: "https://schema.org/VegetarianDiet"
        }))
      },
      makesOffer: { "@type": "Offer", name: plan.name, priceCurrency: "INR", price: plan.from, description: plan.priceNote }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: fill(f.q),
        acceptedAnswer: { "@type": "Answer", text: fill(f.a) }
      }))
    }
  ];
}
