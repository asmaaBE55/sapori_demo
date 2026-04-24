import { motion } from "framer-motion";
import { Coffee, Briefcase, Wine, UtensilsCrossed } from "lucide-react";

const MOMENTS = [
  { icon: Coffee, label: "Colazioni" },
  { icon: Briefcase, label: "Business Lunch" },
  { icon: Wine, label: "Aperitivi" },
  { icon: UtensilsCrossed, label: "Cene" },
];

export default function ChiSiamo() {
  return (
    <section
      id="chi-siamo"
      className="relative py-24 md:py-36 lg:py-44 bg-brand-ink noise-bg"
      data-testid="chi-siamo-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* LEFT — Text */}
          <div className="lg:col-span-6 lg:sticky lg:top-32 self-start">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.3em] uppercase text-brand-gold mb-6"
            >
              — Chi Siamo
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-[#F8F8F6] mb-8"
            >
              Un angolo d'<span className="italic text-brand-gold">Italia</span><br />
              nel cuore del Ticino.
            </motion.h2>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-5 text-zinc-400 leading-relaxed text-base md:text-lg"
            >
              <p>
                A pochi minuti da Lugano, in <span className="text-[#F8F8F6]">Via San Gottardo 25 a Vezia</span>,
                Sapore & Sapori è molto più di un ristorante: è il luogo dove la tradizione italiana incontra
                l'eleganza svizzera.
              </p>
              <p>
                Dalla <span className="text-brand-gold italic">pizza napoletana</span> cotta nel nostro forno,
                alla pasta fatta a mano, fino ai dolci artigianali — ogni piatto è preparato con ingredienti
                freschi selezionati ogni mattina dai produttori locali.
              </p>
              <p className="text-[#F8F8F6] italic font-serif text-xl">
                "Parecchi visitatori trovano il personale ospitale. L'atmosfera è gioviale."
              </p>
            </motion.div>

            {/* Moments */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4"
              data-testid="chi-siamo-moments"
            >
              {MOMENTS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="glass rounded-sm px-4 py-5 border-brand-gold/10 hover:border-brand-gold/40 transition-colors group"
                  data-testid={`moment-${label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <Icon size={20} className="text-brand-gold group-hover:scale-110 transition-transform" />
                  <p className="mt-3 text-sm font-medium text-[#F8F8F6]">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Bento images */}
          <div className="lg:col-span-6 grid grid-cols-6 gap-4 md:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="col-span-4 row-span-2 aspect-[4/5] overflow-hidden rounded-sm relative group"
            >
              <img
                src="https://customer-assets.emergentagent.com/job_2ef84392-0bc1-4489-a462-9936c8b24471/artifacts/oc1486ze_3.jpg"
                alt="Filetto di branzino con spinaci e patate"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs tracking-[0.2em] uppercase text-brand-gold/90 mb-1">Piatto del Giorno</p>
                <p className="font-serif text-xl text-[#F8F8F6]">Filetto di Branzino</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="col-span-2 aspect-square overflow-hidden rounded-sm bg-brand-navy/40 flex items-center justify-center p-5"
            >
              <img
                src="https://customer-assets.emergentagent.com/job_2ef84392-0bc1-4489-a462-9936c8b24471/artifacts/3wqugvra_logo.jpg"
                alt="Logo Sapore & Sapori"
                className="w-full h-full object-contain"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="col-span-2 aspect-square overflow-hidden rounded-sm relative group glass border-brand-gold/20"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <p className="font-serif text-5xl text-brand-gold">4.8</p>
                <div className="flex gap-0.5 my-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-brand-gold text-sm">★</span>
                  ))}
                </div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400">Google Reviews</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
