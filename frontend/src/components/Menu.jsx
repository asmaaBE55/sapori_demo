import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CATEGORIES = [
  { key: "pizze", label: "Pizze Fragranti", tagline: "Dal nostro forno, con farine selezionate" },
  { key: "piatti_del_giorno", label: "Piatti del Giorno", tagline: "Ingredienti freschi, ogni mattina" },
  { key: "dolci", label: "Dolci Artigianali", tagline: "Preparati in casa, come da tradizione" },
];

export default function Menu() {
  const [data, setData] = useState(null);
  const [active, setActive] = useState("pizze");

  useEffect(() => {
    axios.get(`${API}/menu`).then((r) => setData(r.data)).catch(() => {});
  }, []);

  const items = data?.[active] || [];

  return (
    <section id="menu" className="relative py-24 md:py-36 bg-[#080808]" data-testid="menu-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.3em] uppercase text-brand-gold mb-4"
          >
            — Il Nostro Menu
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#F8F8F6]"
          >
            La cucina che <span className="italic text-brand-gold">ci rappresenta</span>
          </motion.h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-16" data-testid="menu-tabs">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={`px-5 py-3 text-sm tracking-wide rounded-sm border transition-all duration-300 ${
                active === c.key
                  ? "border-brand-gold text-brand-ink bg-brand-gold"
                  : "border-white/10 text-zinc-300 hover:border-brand-gold/40 hover:text-brand-gold"
              }`}
              data-testid={`menu-tab-${c.key}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Active category tagline */}
        <motion.p
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center italic font-serif text-xl text-zinc-400 mb-12"
          data-testid="menu-tagline"
        >
          {CATEGORIES.find((c) => c.key === active)?.tagline}
        </motion.p>

        {/* Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10 max-w-5xl mx-auto" data-testid="menu-items">
          {items.map((item, i) => (
            <motion.div
              key={`${active}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="group border-b border-white/5 pb-8 hover:border-brand-gold/30 transition-colors"
              data-testid={`menu-item-${i}`}
            >
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <h3 className="font-serif text-xl md:text-2xl text-[#F8F8F6] group-hover:text-brand-gold transition">
                  {item.name}
                </h3>
                <div className="flex-1 border-b border-dotted border-white/10 mx-2 translate-y-[-4px]" />
                <span className="font-serif text-brand-gold text-sm">✦</span>
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed italic">{item.desc}</p>
            </motion.div>
          ))}
          {items.length === 0 && (
            <p className="col-span-2 text-center text-zinc-500">Caricamento menu...</p>
          )}
        </div>

        <p className="text-center text-xs text-zinc-600 mt-16 max-w-2xl mx-auto">
          Selezione stagionale. Il menu completo, con vini e allergeni, è disponibile in ristorante.
          Per menu speciali e allergie, contattaci via WhatsApp.
        </p>
      </div>
    </section>
  );
}
