import { site } from "@/lib/site";
import BowlArt from "./BowlArt";

/* Mon–Fri rotation: the product idea at a glance. */
export default function WeekStrip() {
  const days = site.bowls.filter((b) => b.inPlan);
  return (
    <section aria-label="This week's rotation" className="container-x relative z-10 -mt-12 sm:-mt-16">
      <ol className="grid grid-cols-2 gap-3 rounded-[2rem] border border-line bg-white p-3 shadow-xl sm:grid-cols-5 sm:gap-4 sm:p-5">
        {days.map((b) => (
          <li key={b.id}>
            <a href="#menu" className="group block rounded-2xl p-3 text-center transition hover:bg-mint">
              <p className="font-display text-lg font-bold text-forest">{b.day}</p>
              <BowlArt bowl={b} className="mx-auto my-2 h-24 w-24 transition group-hover:scale-105 sm:h-28 sm:w-28" />
              <p className="text-sm font-semibold leading-snug text-ink/85">{b.name}</p>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
