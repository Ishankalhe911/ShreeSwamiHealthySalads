"use client";
import { useEffect, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { site } from "@/lib/site";

const KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

/** Search box + draggable pin. Calls onPick({ lat, lng, address }). Falls back silently if no key. */
export default function MapPicker({ onPick }) {
  const mapEl = useRef(null);
  const searchEl = useRef(null);
  const [status, setStatus] = useState(KEY ? "loading" : "nokey");

  useEffect(() => {
    if (!KEY) return;
    let cancelled = false;
    (async () => {
      try {
        const loader = new Loader({ apiKey: KEY, version: "weekly" });
        const { Map } = await loader.importLibrary("maps");
        const { AdvancedMarkerElement } = await loader.importLibrary("marker");
        const { PlaceAutocompleteElement } = await loader.importLibrary("places");
        const { Geocoder } = await loader.importLibrary("geocoding");
        if (cancelled) return;

        const start = { lat: site.kitchen.lat, lng: site.kitchen.lng };
        const map = new Map(mapEl.current, { center: start, zoom: 12, mapId: "DEMO_MAP_ID", mapTypeControl: false, streetViewControl: false });
        const marker = new AdvancedMarkerElement({ map, position: start, gmpDraggable: true, title: "Delivery location" });
        const geocoder = new Geocoder();

        const set = (pos, address) => {
          marker.position = pos;
          map.panTo(pos);
          onPick({ lat: pos.lat, lng: pos.lng, address });
        };
        const reverse = async (pos) => {
          try {
            const { results } = await geocoder.geocode({ location: pos });
            set(pos, results?.[0]?.formatted_address || "");
          } catch { set(pos, ""); }
        };

        const ac = new PlaceAutocompleteElement({ componentRestrictions: { country: "in" } });
        searchEl.current.replaceChildren(ac);
        const onSelect = async (e) => {
          const place = e.place || e.placePrediction?.toPlace();
          if (!place) return;
          await place.fetchFields({ fields: ["location", "formattedAddress"] });
          map.setZoom(16);
          set({ lat: place.location.lat(), lng: place.location.lng() }, place.formattedAddress || "");
        };
        ac.addEventListener("gmp-select", onSelect);
        ac.addEventListener("gmp-placeselect", onSelect);

        marker.addListener("dragend", () => reverse({ lat: marker.position.lat, lng: marker.position.lng }));
        map.addListener("click", (e) => reverse({ lat: e.latLng.lat(), lng: e.latLng.lng() }));
        setStatus("ready");
      } catch (err) {
        console.error("Google Maps failed to load", err);
        if (!cancelled) setStatus("error");
      }
    })();
    return () => { cancelled = true; };
  }, [onPick]);

  if (status === "nokey" || status === "error") {
    return <p className="rounded-2xl bg-white p-4 text-sm text-ink/70">Map search is unavailable right now. Tap your area below or type your address.</p>;
  }
  return (
    <div className="space-y-3">
      <div ref={searchEl} className="min-h-[44px]" />
      <div ref={mapEl} className="h-64 w-full overflow-hidden rounded-2xl border border-line bg-white" aria-label="Map to set your delivery location" />
      <p className="text-xs text-ink/60">Search your address, tap the map or drag the pin to your exact spot.</p>
    </div>
  );
}
