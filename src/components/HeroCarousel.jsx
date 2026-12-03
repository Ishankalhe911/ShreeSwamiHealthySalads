"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import BowlArt from "./BowlArt";

const INTERVAL = 5000; // milliseconds per slide

export default function HeroCarousel() {
  const slides = site.heroSlides.map((s) => ({
    ...s,
    bowl: site.bowls.find((b) => b.id === s.bowl) || site.bowls[0]
  }));
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-square w-full">
        {slides.map((s, n) => (
          <div key={n} aria-hidden={n !== i}
            className={`absolute inset-0 p-6 transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}>
            {s.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={s.image} alt={s.title} loading={n === 0 ? "eager" : "lazy"}
                className="h-full w-full rounded-full object-cover shadow-2xl" />
            ) : (
              <BowlArt bowl={s.bowl} className="h-full w-full drop-shadow-2xl" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-2 min-h-[5.5rem] text-center" aria-live="off">
        <p className="font-display text-xl font-bold text-forest">{slides[i].title}</p>
        <p className="mx-auto mt-1 max-w-xs text-sm text-ink/70">{slides[i].caption}</p>
      </div>

      <div className="mt-2 flex items-center justify-center gap-2">
        {slides.map((s, n) => (
          <button key={n} type="button" aria-label={`Show ${s.title}`} aria-current={n === i}
            onClick={() => setI(n)}
            className={`h-2.5 rounded-full transition-all ${n === i ? "w-7 bg-forest" : "w-2.5 bg-forest/25 hover:bg-forest/50"}`} />
        ))}
      </div>
    </div>
  );
}