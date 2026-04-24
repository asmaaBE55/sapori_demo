import Marquee from "react-fast-marquee";

export default function Footer() {
  return (
    <footer className="relative bg-brand-ink border-t border-white/5 overflow-hidden" data-testid="footer">
      <Marquee speed={25} gradient={false} className="py-12 overflow-hidden">
        <span className="font-serif text-[18vw] md:text-[14vw] leading-none text-outline tracking-tighter whitespace-nowrap px-8">
          SAPORE & SAPORI ✦
        </span>
      </Marquee>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex items-center gap-4">
            <img
              src="https://customer-assets.emergentagent.com/job_2ef84392-0bc1-4489-a462-9936c8b24471/artifacts/3wqugvra_logo.jpg"
              alt="Sapore & Sapori"
              className="h-14 w-14 object-cover rounded-sm"
            />
            <div>
              <p className="font-serif text-lg text-[#F8F8F6]">Sapore & Sapori</p>
              <p className="text-xs text-zinc-500">Ristorante · Pizzeria · Bar</p>
            </div>
          </div>

          <p className="text-xs text-zinc-500 text-center">
            Via San Gottardo 25 · 6943 Vezia · Ticino
          </p>

          <div className="flex gap-5 md:justify-end text-xs text-zinc-500">
            <a href="#menu" className="hover:text-brand-gold transition">Menu</a>
            <a href="#prenota" className="hover:text-brand-gold transition">Prenota</a>
            <a href="#contatti" className="hover:text-brand-gold transition">Contatti</a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4 text-[11px] text-zinc-600">
          <p>© {new Date().getFullYear()} Sapore & Sapori. Tutti i diritti riservati.</p>
          <p>Crafted with passion in Ticino · Svizzera</p>
        </div>
      </div>
    </footer>
  );
}
