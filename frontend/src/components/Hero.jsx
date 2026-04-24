import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, MapPin, Star } from "lucide-react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100vh] w-full overflow-hidden flex items-end"
      data-testid="hero-section"
    >
      <motion.div
        style={{ y, scale: 1.05 }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="https://customer-assets.emergentagent.com/job_2ef84392-0bc1-4489-a462-9936c8b24471/artifacts/uiat7b4f_1.jpg"
          alt="Chef plating risotto ai gamberi"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </motion.div>

      {/* Top badge */}
      <motion.div
        style={{ opacity }}
        className="absolute top-28 md:top-32 left-6 md:left-12 flex items-center gap-3 glass px-4 py-2 rounded-full border border-brand-gold/20"
        data-testid="hero-rating-badge"
      >
        <Star size={14} className="fill-brand-gold text-brand-gold" />
        <span className="text-xs tracking-[0.2em] uppercase text-zinc-200">4.8 · Google Reviews</span>
      </motion.div>

      {/* Bottom content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 pb-20 md:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-gold mb-6 flex items-center gap-3"
        >
          <span className="inline-block w-10 h-px bg-brand-gold" />
          Vezia · Lugano · Ticino
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight text-[#F8F8F6] max-w-5xl"
          data-testid="hero-title"
        >
          Dove ogni piatto<br />
          racconta una <span className="italic gold-gradient-text">storia</span><br />
          di gusto e passione.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <a
            href="#prenota"
            className="group inline-flex items-center gap-3 bg-brand-gold text-brand-ink px-7 py-4 rounded-sm font-medium tracking-wide hover:bg-[#E8D5B5] transition"
            data-testid="hero-prenota-btn"
          >
            Prenota un tavolo
            <ArrowDownRight size={18} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
          </a>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-brand-gold transition border-b border-white/20 hover:border-brand-gold pb-1"
            data-testid="hero-menu-btn"
          >
            Scopri il menu
          </a>
          <div className="flex items-center gap-2 text-sm text-zinc-400 ml-auto">
            <MapPin size={16} className="text-brand-gold" />
            Via San Gottardo 25
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 right-8 md:right-12 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-zinc-400 rotate-90 origin-center mt-8">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
}
