import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WeekStrip from "@/components/WeekStrip";
import Menu from "@/components/Menu";
import HowItWorks from "@/components/HowItWorks";
import Promise from "@/components/Promise";
import DeliveryBuilder from "@/components/DeliveryBuilder";
import Faqs from "@/components/Faqs";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

// Reorder, remove or add sections here. Every section reads from src/data/site.json.
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WeekStrip />
        <Marquee />
        <Menu />
        <HowItWorks />
        <Promise />
        <DeliveryBuilder />
        <Faqs />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
