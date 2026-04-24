import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ChiSiamo from "../components/ChiSiamo";
import Menu from "../components/Menu";
import SpecialEvent from "../components/SpecialEvent";
import Reservation from "../components/Reservation";
import Reviews from "../components/Reviews";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat";
import Marquee from "react-fast-marquee";

export default function Home() {
  return (
    <main className="relative bg-brand-ink text-[#F8F8F6] overflow-hidden" data-testid="home-page">
      <Navbar />
      <Hero />

      {/* Marquee separator */}
      <section className="py-8 border-y border-white/5 bg-black/40">
        <Marquee speed={35} gradient={false} className="overflow-hidden">
          <div className="flex items-center gap-16 px-8 font-serif text-6xl md:text-8xl text-outline tracking-tight">
            <span>Sapore & Sapori</span>
            <span className="text-brand-gold text-3xl">✦</span>
            <span>Vezia · Lugano</span>
            <span className="text-brand-gold text-3xl">✦</span>
            <span>Cucina Italiana</span>
            <span className="text-brand-gold text-3xl">✦</span>
            <span>Sapore & Sapori</span>
            <span className="text-brand-gold text-3xl">✦</span>
          </div>
        </Marquee>
      </section>

      <ChiSiamo />
      <Menu />
      <SpecialEvent />
      <Reservation />
      <Reviews />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
