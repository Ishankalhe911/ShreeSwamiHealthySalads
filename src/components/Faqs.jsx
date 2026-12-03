import { site, fill } from "@/lib/site";

// Native <details>: works without JavaScript and every answer stays in the HTML for search engines.
export default function Faqs() {
  return (
    <section id="faqs" className="section bg-mint">
      <div className="container-x max-w-3xl">
        <h2 className="text-3xl font-bold sm:text-4xl">Questions people ask</h2>
        <div className="mt-8 space-y-3">
          {site.faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="card group px-5 py-4">
              <summary className="cursor-pointer list-none font-display text-lg font-bold text-forest">{fill(f.q)}</summary>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{fill(f.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
