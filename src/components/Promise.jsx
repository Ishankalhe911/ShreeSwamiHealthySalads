import { site, fill } from "@/lib/site";

function Col({ title, items, tone }) {
  return (
    <div className={`card p-6 sm:p-8 ${tone === "no" ? "border-chili/30" : "border-leaf/30"}`}>
      <h3 className="text-2xl font-bold">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-sm leading-snug text-ink/85">
            <span aria-hidden className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${tone === "no" ? "bg-chili" : "bg-leaf"}`}>{tone === "no" ? "×" : "✓"}</span>
            <span>{fill(t)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Promise() {
  return (
    <section id="promise" className="section">
      <div className="container-x">
        <h2 className="max-w-xl text-3xl font-bold sm:text-4xl">What goes in the bowl, and what never does</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Col title="What we do" items={site.weDo} />
          <Col title="What we don't do" items={site.weDont} tone="no" />
        </div>
      </div>
    </section>
  );
}
