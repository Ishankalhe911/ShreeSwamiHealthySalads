"use client";
import { useEffect, useRef, useState } from "react";
import { site, fill } from "@/lib/site";
import { waUrl } from "@/lib/whatsapp";
import BowlArt from "./BowlArt";

const filters = [
  { id: "all", label: "All bowls", test: () => true },
  { id: "plan", label: "In the 5-day plan", test: (b) => b.inPlan },
  { id: "exclusive", label: "Plan only", test: (b) => b.inPlan && !b.onZomato },
  { id: "zomato", label: "Zomato only", test: (b) => !b.inPlan }
];

function badge(b) {
  if (!b.inPlan) return { text: "Zomato only", cls: "bg-chili text-white" };
  if (!b.onZomato) return { text: "Plan only, not on Zomato", cls: "bg-saffron text-forest" };
  return { text: "Plan + Zomato", cls: "bg-mint text-forest" };
}

export default function Menu() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const list = site.bowls.filter(filters.find((f) => f.id === filter).test);

  useEffect(() => {
    const d = dialogRef.current;
    if (selected && d && !d.open) d.showModal();
  }, [selected]);

  const close = () => { dialogRef.current?.close(); setSelected(null); };

  return (
    <section id="menu" className="section">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold sm:text-4xl">Six bowls, one for every weekday</h2>
            <p className="mt-3 text-ink/75">Each bowl is a full {site.plan.grams}g meal with homemade dressing. Tap a bowl for ingredients.</p>
          </div>
          <div role="tablist" aria-label="Filter bowls" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button key={f.id} role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)} className={`chip ${filter === f.id ? "chip-on" : ""}`}>{f.label}</button>
            ))}
          </div>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => {
            const bd = badge(b);
            return (
              <li key={b.id}>
                <button type="button" onClick={() => setSelected(b)} style={{ backgroundColor: `${b.color}1A` }} className="group flex h-full w-full flex-col rounded-[2rem] border border-line p-6 text-left transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${bd.cls}`}>{bd.text}</span>
                    <span className="text-sm font-semibold text-forest/70">{b.day || "Any day"}</span>
                  </div>
                  <BowlArt bowl={b} className="mx-auto my-5 h-48 w-48 transition duration-500 group-hover:rotate-6 group-hover:scale-105" />
                  <h3 className="text-xl font-bold">{b.name}</h3>
                  <p className="mt-1 flex-1 text-sm text-ink/70">{b.description}</p>
                  <p className="mt-3 text-xs font-semibold text-leaf">{b.tag}</p>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog ref={dialogRef} onClose={() => setSelected(null)} onClick={(e) => e.target === dialogRef.current && close()} className="w-[calc(100%-2rem)] max-w-lg rounded-3xl bg-cream p-0 shadow-2xl">
        {selected && (
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${badge(selected).cls}`}>{badge(selected).text}</p>
                <h3 className="mt-2 text-2xl font-bold">{selected.name}</h3>
              </div>
              <button onClick={close} className="btn-ghost px-4 py-2" aria-label="Close">Close</button>
            </div>
            <BowlArt bowl={selected} className="mx-auto my-4 h-44 w-44 rounded-full" />
            <p className="text-sm text-ink/75">{selected.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {selected.ingredients.map((i) => <li key={i} className="rounded-xl border border-line bg-white px-3 py-1.5 text-xs font-semibold text-forest">{i}</li>)}
            </ul>
            <p className="mt-4 rounded-2xl bg-mint p-3 text-sm text-forest">
              {!selected.inPlan
                ? `Available only on Zomato. Search “${site.brand.zomatoName}”. It is not part of the 5-day plan.`
                : !selected.onZomato
                ? `Served every ${selected.day} in the 5-day plan only. It is not listed on Zomato.`
                : `Served every ${selected.day} in the 5-day plan and also available on Zomato.`}
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <a className="btn-dark flex-1" target="_blank" rel="noopener noreferrer"
                href={waUrl(`Hi ${site.brand.fullName}! I'm interested in the ${selected.name}. ${fill("The plan is {from}.")} Please confirm the delivery charge for my area.`)}>
                Ask on WhatsApp
              </a>
              <a className="btn-ghost" href="#delivery" onClick={close}>Check my area</a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
