import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function SpecialEvent() {
  return (
    <section id="evento" className="relative py-24 md:py-32 overflow-hidden" data-testid="special-event-section">
      <div className="absolute inset-0 bg-gradient-to-br from-[#3a0f0a] via-brand-ink to-brand-ink opacity-70" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-orange-500/30 mb-6"
            >
              <Sparkles size={14} className="text-orange-400" />
              <span className="text-xs tracking-[0.2em] uppercase text-orange-300">Evento Speciale</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#F8F8F6] leading-tight"
              data-testid="event-title"
            >
              Serata <span className="italic text-orange-400">Messicana</span><br />
              — 8 Maggio
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-6 text-zinc-400 leading-relaxed"
            >
              Una serata fuori dal menu: tacos, empanadas, quesadillas e flan di vaniglia con ananas caramellato.
              Piccolo drink di benvenuto incluso. Un viaggio di sapori dal Messico al Ticino.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-8 flex flex-wrap items-center gap-6"
            >
              <div className="glass px-6 py-4 rounded-sm border-orange-500/20">
                <p className="text-xs tracking-[0.2em] uppercase text-zinc-400">Menu Completo</p>
                <p className="font-serif text-3xl text-brand-gold mt-1">CHF 42.—</p>
              </div>
              <a
                href="#prenota"
                className="inline-flex items-center gap-2 px-6 py-4 bg-orange-500 text-brand-ink font-medium rounded-sm hover:bg-orange-400 transition"
                data-testid="event-cta"
              >
                Prenota per l'evento
              </a>
            </motion.div>
          </div>

          {/* Flyer */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div className="relative max-w-md mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-transparent to-red-500/20 blur-2xl" />
              <img
                src="https://customer-assets.emergentagent.com/job_2ef84392-0bc1-4489-a462-9936c8b24471/artifacts/wuwd90li_menu%208%20maggio.jpg"
                alt="Menu messicano 8 maggio"
                className="relative rounded-sm shadow-2xl ring-1 ring-white/10"
                data-testid="event-flyer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
