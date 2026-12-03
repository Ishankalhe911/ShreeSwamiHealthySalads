import { waUrl, generalMsg } from "@/lib/whatsapp";

export default function WhatsAppFab() {
  return (
    <a href={waUrl(generalMsg)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-forest shadow-xl transition hover:scale-105">
      WhatsApp us
    </a>
  );
}
