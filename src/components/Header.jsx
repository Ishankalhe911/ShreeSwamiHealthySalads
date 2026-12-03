"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import { waUrl, generalMsg } from "@/lib/whatsapp";

const links = [
  { href: "#menu", label: "Bowls" },
  { href: "#how", label: "How it works" },
  { href: "#promise", label: "Our promise" },
  { href: "#delivery", label: "Delivery" },
  { href: "#faqs", label: "FAQs" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" aria-label={`${site.brand.fullName} home`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt={site.brand.fullName} className="h-11 w-auto sm:h-12" />
       </a>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-ink/80 lg:flex" aria-label="Main">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-forest">{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={waUrl(generalMsg)} target="_blank" rel="noopener noreferrer" className="btn-dark px-5 py-2.5">Order on WhatsApp</a>
          <button type="button" className="btn-ghost px-4 py-2.5 lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav className="container-x grid gap-1 pb-4 lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-forest hover:bg-mint">{l.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
