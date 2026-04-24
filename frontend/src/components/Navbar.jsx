import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";

const LINKS = [
  { href: "#chi-siamo", label: "Chi Siamo" },
  { href: "#menu", label: "Menu" },
  { href: "#evento", label: "Evento" },
  { href: "#recensioni", label: "Recensioni" },
  { href: "#contatti", label: "Contatti" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3 border-b border-white/5" : "py-5 bg-transparent"
      }`}
      data-testid="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group" data-testid="nav-logo-link">
          <img
            src="https://customer-assets.emergentagent.com/job_2ef84392-0bc1-4489-a462-9936c8b24471/artifacts/3wqugvra_logo.jpg"
            alt="Sapore & Sapori"
            className="h-11 w-11 rounded-sm object-cover ring-1 ring-brand-gold/40 group-hover:ring-brand-gold transition"
          />
          <div className="hidden sm:block leading-none">
            <p className="font-serif text-xl text-[#F8F8F6] tracking-wide">Sapore <span className="text-brand-gold">&</span> Sapori</p>
            <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-400 mt-1">Ristorante · Pizzeria · Bar</p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-zinc-300 hover:text-brand-gold transition-colors duration-300 relative group"
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#prenota"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-brand-gold text-brand-ink text-sm font-medium rounded-sm hover:bg-[#E8D5B5] transition-colors"
            data-testid="nav-prenota-cta"
          >
            Prenota
          </a>
          <button
            className="lg:hidden text-[#F8F8F6] p-2"
            onClick={() => setOpen(!open)}
            aria-label="Apri menu"
            data-testid="nav-mobile-toggle"
          >
            {open ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/5 overflow-hidden"
            data-testid="nav-mobile-panel"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-zinc-200 hover:text-brand-gold transition"
                  data-testid={`nav-mobile-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#prenota"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 bg-brand-gold text-brand-ink font-medium rounded-sm"
                data-testid="nav-mobile-prenota"
              >
                Prenota un tavolo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
