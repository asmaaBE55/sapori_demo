import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Star, Quote } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Reviews() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`${API}/reviews`).then((r) => setData(r.data)).catch(() => {});
  }, []);

  if (!data) return null;

  return (
    <section id="recensioni" className="relative py-24 md:py-32 bg-brand-ink" data-testid="reviews-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <p className="text-xs tracking-[0.3em] uppercase text-brand-gold mb-4">— Parlano di noi</p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-[#F8F8F6] mb-6">
              Cosa dicono i<br />
              <span className="italic text-brand-gold">nostri ospiti</span>
            </h2>
            <div className="flex items-end gap-4 mb-4">
              <p className="font-serif text-7xl text-brand-gold" data-testid="reviews-rating">{data.rating}</p>
              <div className="pb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <p className="text-xs text-zinc-400 mt-2">su {data.total} recensioni</p>
              </div>
            </div>
            <p className="text-sm text-zinc-400">
              Google Reviews — Un rating che riflette la nostra passione quotidiana per la cucina italiana.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {data.reviews.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-sm border border-white/5 hover:border-brand-gold/30 transition relative"
                data-testid={`review-card-${i}`}
              >
                <Quote size={24} className="text-brand-gold/40 absolute top-4 right-4" />
                <div className="flex gap-0.5 mb-3">
                  {[...Array(r.rating)].map((_, j) => (
                    <Star key={j} size={12} className="fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <p className="text-zinc-300 italic text-sm leading-relaxed mb-5">"{r.text}"</p>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-sm text-[#F8F8F6]">{r.author}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{r.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
