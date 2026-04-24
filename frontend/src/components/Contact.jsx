import { motion } from "framer-motion";
import { MapPin, Phone, Instagram, Clock, MessageCircle } from "lucide-react";

const HOURS = [
  { day: "Lunedì", hours: "Chiuso" },
  { day: "Martedì – Venerdì", hours: "07:00 – 23:00" },
  { day: "Sabato", hours: "09:00 – 23:00" },
  { day: "Domenica", hours: "10:00 – 22:00" },
];

export default function Contact() {
  return (
    <section id="contatti" className="relative py-24 md:py-32 bg-[#080808]" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Info */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.3em] uppercase text-brand-gold mb-4">— Dove Siamo</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#F8F8F6] mb-8 leading-tight">
              Vi aspettiamo a<br />
              <span className="italic text-brand-gold">Vezia</span>, vicino Lugano.
            </h2>

            <div className="space-y-6">
              <InfoRow icon={MapPin} label="Indirizzo" testid="contact-address">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Via+San+Gottardo+25+Vezia"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-gold transition"
                >
                  Via San Gottardo 25, 6943 Vezia, TI
                </a>
              </InfoRow>
              <InfoRow icon={Phone} label="Telefono" testid="contact-phone">
                <a href="tel:+41917974090" className="hover:text-brand-gold transition">
                  +41 91 797 40 90
                </a>
              </InfoRow>
              <InfoRow icon={MessageCircle} label="WhatsApp" testid="contact-whatsapp">
                <a
                  href="https://wa.me/41783204929"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-gold transition"
                >
                  +41 78 320 49 29
                </a>
              </InfoRow>
              <InfoRow icon={Instagram} label="Instagram" testid="contact-instagram">
                <a
                  href="https://instagram.com/sapore.sapori"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-gold transition"
                >
                  @sapore.sapori
                </a>
              </InfoRow>
            </div>

            {/* Hours */}
            <div className="mt-12">
              <div className="flex items-center gap-2 mb-5">
                <Clock size={14} className="text-brand-gold" />
                <p className="text-xs tracking-[0.2em] uppercase text-zinc-400">Orari di Apertura</p>
              </div>
              <div className="divide-y divide-white/5" data-testid="contact-hours">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex justify-between py-3 text-sm">
                    <span className="text-zinc-400">{h.day}</span>
                    <span className={h.hours === "Chiuso" ? "text-zinc-600" : "text-[#F8F8F6]"}>
                      {h.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 min-h-[500px] glass border-brand-gold/10 rounded-sm overflow-hidden relative"
            data-testid="contact-map"
          >
            <iframe
              src="https://www.google.com/maps?q=Via+San+Gottardo+25,+6943+Vezia,+Switzerland&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 500, filter: "invert(0.9) hue-rotate(180deg) contrast(0.85)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sapore & Sapori su Google Maps"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, label, children, testid }) {
  return (
    <div className="flex items-start gap-4" data-testid={testid}>
      <div className="w-10 h-10 rounded-sm border border-brand-gold/20 flex items-center justify-center flex-shrink-0">
        <Icon size={16} className="text-brand-gold" />
      </div>
      <div>
        <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-500 mb-1">{label}</p>
        <p className="text-lg text-[#F8F8F6]">{children}</p>
      </div>
    </div>
  );
}
