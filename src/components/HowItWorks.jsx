import { site } from "@/lib/site";

export default function HowItWorks() {
  return (
    <section id="how" className="section bg-mint">
      <div className="container-x">
        <h2 className="max-w-xl text-3xl font-bold sm:text-4xl">How your lunch habit starts</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {site.steps.map((s, i) => (
            <li key={s.title} className="card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-forest font-bold text-saffron">{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
