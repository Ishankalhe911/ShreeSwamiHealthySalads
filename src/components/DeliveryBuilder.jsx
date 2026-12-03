"use client";
import { useCallback, useMemo, useState } from "react";
import { site, fill } from "@/lib/site";
import { waUrl, orderMessage } from "@/lib/whatsapp";
import MapPicker from "./MapPicker";

function Choice({ options, value, onChange, label }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-forest">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const v = o.id ?? o, text = o.title ? fill(o.title) : o;
          return <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)} className={`chip ${value === v ? "chip-on" : ""}`}>{text}</button>;
        })}
      </div>
    </fieldset>
  );
}

export default function DeliveryBuilder() {
  const d = site.delivery;
  const [o, setO] = useState({ planId: "plan", addressType: "Office", startDay: d.startDays[0], slot: d.slots[0], area: "", pin: null, note: "" });
  const [copied, setCopied] = useState(false);
  const set = (k) => (v) => setO((p) => ({ ...p, [k]: v }));
  const onPick = useCallback(({ lat, lng, address }) => setO((p) => ({ ...p, pin: { lat, lng }, area: address || p.area })), []);
  const message = useMemo(() => orderMessage(o), [o]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  };

  return (
    <section id="delivery" className="section bg-forest text-cream">
      <div className="container-x">
        <h2 className="max-w-2xl text-3xl font-bold !text-white sm:text-4xl">Find your delivery charge</h2>
        <p className="mt-3 max-w-2xl text-cream/80">Set your location, send the message, and we reply with the exact delivery charge before you pay. {site.plan.priceNote}</p>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
          <div className="space-y-6 rounded-3xl bg-cream p-5 text-ink sm:p-8 lg:col-span-7">
            <MapPicker onPick={onPick} />
            <div>
              <p className="mb-2 text-sm font-bold text-forest">Or tap your area</p>
              <div className="flex flex-wrap gap-2">
                {d.localities.map((l) => (
                  <button key={l} type="button" aria-pressed={o.area === l && !o.pin} onClick={() => setO((p) => ({ ...p, area: l, pin: null }))} className={`chip ${o.area === l && !o.pin ? "chip-on" : ""}`}>{l}</button>
                ))}
              </div>
              <input value={o.area} onChange={(e) => setO((p) => ({ ...p, area: e.target.value }))} placeholder="Society, IT park or full address" aria-label="Address" className="mt-3 w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-leaf" />
            </div>
            <Choice label="Plan" options={d.plans} value={o.planId} onChange={set("planId")} />
            <Choice label="Deliver to" options={d.addressTypes} value={o.addressType} onChange={set("addressType")} />
            <Choice label="Start" options={d.startDays} value={o.startDay} onChange={set("startDay")} />
            <Choice label="Lunch slot" options={d.slots} value={o.slot} onChange={set("slot")} />
            <input value={o.note} onChange={(e) => set("note")(e.target.value)} placeholder="Optional note, for example gate drop" aria-label="Note" className="w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-leaf" />
          </div>

          <aside className="rounded-3xl bg-white/10 p-5 sm:p-7 lg:sticky lg:top-24 lg:col-span-5" aria-live="polite">
            <p className="text-sm font-bold text-saffron">Your message</p>
            <pre className="mt-3 whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-[#E7FFDB] p-4 font-body text-[13px] leading-relaxed text-ink">{message}</pre>
            <p className="mt-3 text-xs text-cream/70">Delivery charge: confirmed by us on WhatsApp.</p>
            <a href={waUrl(message)} target="_blank" rel="noopener noreferrer" className="btn mt-4 w-full bg-[#25D366] text-forest hover:bg-[#1EBE5B]">Send on WhatsApp</a>
            <button type="button" onClick={copy} className="btn mt-3 w-full border border-white/20 bg-white/10 text-white hover:bg-white/20">{copied ? "Copied" : "Copy message"}</button>
          </aside>
        </div>
      </div>
    </section>
  );
}
