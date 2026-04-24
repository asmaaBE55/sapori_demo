import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { Calendar, Clock, Users, Sparkles, MessageCircle, Check, Loader2, Utensils } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const OCCASIONS = [
  "Cena romantica",
  "Compleanno",
  "Business lunch",
  "Aperitivo",
  "Cena in famiglia",
  "Anniversario",
  "Nessuna occasione speciale",
];

const DIETARY = ["Vegetariano", "Vegano", "Senza glutine", "Senza lattosio"];

const TIME_SLOTS = [
  "12:00", "12:30", "13:00", "13:30", "14:00",
  "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30",
];

export default function Reservation() {
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: today,
    time: "19:30",
    guests: 2,
    occasion: "",
    dietary: [],
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const toggleDietary = (d) => {
    setForm((f) => ({
      ...f,
      dietary: f.dietary.includes(d) ? f.dietary.filter((x) => x !== d) : [...f.dietary, d],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Inserisci nome e telefono");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        ...form,
        email: form.email || null,
        occasion: form.occasion || null,
        notes: form.notes || null,
      };
      const { data } = await axios.post(`${API}/reservations`, payload);
      setResult(data);
      toast.success("Prenotazione registrata ✦ Il nostro Maître ti ha preparato un suggerimento");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Errore durante la prenotazione");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setForm({ ...form, notes: "" });
  };

  return (
    <section
      id="prenota"
      className="relative py-24 md:py-36 bg-gradient-to-b from-[#080808] via-brand-ink to-[#080808]"
      data-testid="reservation-section"
    >
      {/* Background image faded */}
      <div className="absolute inset-0 opacity-[0.08]">
        <img
          src="https://customer-assets.emergentagent.com/job_2ef84392-0bc1-4489-a462-9936c8b24471/artifacts/oc1486ze_3.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-brand-gold mb-4">— Prenotazione Intelligente</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#F8F8F6] mb-4">
            Prenota un <span className="italic text-brand-gold">tavolo</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Il nostro Maître, assistito dall'intelligenza artificiale, vi preparerà un suggerimento di menu
            personalizzato in base all'occasione.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-sm p-6 md:p-10 lg:p-14 border border-brand-gold/10"
              data-testid="reservation-form"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* Name */}
                <Field label="Nome e Cognome *">
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Mario Rossi"
                    className="restaurant-input w-full px-4 py-3 rounded-sm text-sm"
                    required
                    data-testid="form-input-name"
                  />
                </Field>

                {/* Phone */}
                <Field label="Telefono *">
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+41 78 123 45 67"
                    className="restaurant-input w-full px-4 py-3 rounded-sm text-sm"
                    required
                    data-testid="form-input-phone"
                  />
                </Field>

                {/* Email */}
                <Field label="Email (opzionale)">
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="tu@esempio.ch"
                    className="restaurant-input w-full px-4 py-3 rounded-sm text-sm"
                    data-testid="form-input-email"
                  />
                </Field>

                {/* Guests */}
                <Field label="Persone" icon={Users}>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, guests: Math.max(1, form.guests - 1) })}
                      className="w-10 h-10 border border-white/10 hover:border-brand-gold rounded-sm text-brand-gold"
                      data-testid="form-guests-minus"
                    >−</button>
                    <span className="flex-1 text-center font-serif text-2xl text-[#F8F8F6]" data-testid="form-guests-value">
                      {form.guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, guests: Math.min(20, form.guests + 1) })}
                      className="w-10 h-10 border border-white/10 hover:border-brand-gold rounded-sm text-brand-gold"
                      data-testid="form-guests-plus"
                    >+</button>
                  </div>
                </Field>

                {/* Date */}
                <Field label="Data" icon={Calendar}>
                  <input
                    type="date"
                    value={form.date}
                    min={today}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="restaurant-input w-full px-4 py-3 rounded-sm text-sm"
                    data-testid="form-input-date"
                  />
                </Field>

                {/* Time */}
                <Field label="Ora" icon={Clock}>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="restaurant-input w-full px-4 py-3 rounded-sm text-sm"
                    data-testid="form-input-time"
                  >
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t} className="bg-brand-surface">{t}</option>
                    ))}
                  </select>
                </Field>
              </div>

              {/* Occasion */}
              <div className="mt-8">
                <label className="block text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">Occasione</label>
                <div className="flex flex-wrap gap-2" data-testid="form-occasion-group">
                  {OCCASIONS.map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setForm({ ...form, occasion: form.occasion === o ? "" : o })}
                      className={`px-4 py-2 text-xs tracking-wide rounded-full border transition ${
                        form.occasion === o
                          ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                          : "border-white/10 text-zinc-400 hover:border-brand-gold/50 hover:text-brand-gold"
                      }`}
                      data-testid={`form-occasion-${o.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary */}
              <div className="mt-8">
                <label className="block text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">Preferenze alimentari</label>
                <div className="flex flex-wrap gap-2" data-testid="form-dietary-group">
                  {DIETARY.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => toggleDietary(d)}
                      className={`px-4 py-2 text-xs tracking-wide rounded-full border transition ${
                        form.dietary.includes(d)
                          ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                          : "border-white/10 text-zinc-400 hover:border-brand-gold/50 hover:text-brand-gold"
                      }`}
                      data-testid={`form-dietary-${d.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="mt-8">
                <label className="block text-xs tracking-[0.2em] uppercase text-zinc-400 mb-3">Note (opzionale)</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={3}
                  placeholder="Tavolo vicino alla finestra, seggiolone per bimbo, richieste speciali..."
                  className="restaurant-input w-full px-4 py-3 rounded-sm text-sm resize-none"
                  data-testid="form-input-notes"
                />
              </div>

              <div className="mt-10 flex flex-col md:flex-row items-center gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-brand-gold text-brand-ink font-medium rounded-sm hover:bg-[#E8D5B5] transition disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="form-submit-btn"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Il Maître sta preparando il suggerimento...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Prenota con suggerimento AI
                    </>
                  )}
                </button>
                <p className="text-xs text-zinc-500">
                  * Campi obbligatori. Nessun pagamento richiesto adesso.
                </p>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass rounded-sm p-8 md:p-12 border border-brand-gold/20"
              data-testid="reservation-result"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center">
                  <Check size={20} className="text-brand-gold" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-brand-gold">Prenotazione ricevuta</p>
                  <p className="text-zinc-400 text-sm">Ti contatteremo per confermare</p>
                </div>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl text-[#F8F8F6] mb-4" data-testid="result-welcome">
                {result.welcome_message}
              </h3>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <SuggestionCard label="Antipasto" value={result.suggested_menu.antipasto} />
                <SuggestionCard label="Primo / Principale" value={result.suggested_menu.main} />
                <SuggestionCard label="Dessert" value={result.suggested_menu.dessert} />
              </div>

              <div className="mt-8 pl-6 border-l-2 border-brand-gold/40">
                <p className="text-xs tracking-[0.2em] uppercase text-brand-gold mb-2">Un dettaglio per voi</p>
                <p className="italic font-serif text-lg text-[#F8F8F6]" data-testid="result-special">
                  "{result.special_note}"
                </p>
              </div>

              {/* Summary */}
              <div className="mt-8 flex flex-wrap gap-4 text-sm text-zinc-400">
                <span className="flex items-center gap-2"><Calendar size={14} className="text-brand-gold" /> {result.date}</span>
                <span className="flex items-center gap-2"><Clock size={14} className="text-brand-gold" /> {result.time}</span>
                <span className="flex items-center gap-2"><Users size={14} className="text-brand-gold" /> {result.guests} persone</span>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={result.whatsapp_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#25D366] text-brand-ink font-medium rounded-sm hover:bg-[#1fbf5c] transition"
                  data-testid="result-whatsapp-btn"
                >
                  <MessageCircle size={18} />
                  Conferma via WhatsApp
                </a>
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-zinc-300 rounded-sm hover:border-brand-gold hover:text-brand-gold transition"
                  data-testid="result-reset-btn"
                >
                  Nuova prenotazione
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Field({ label, icon: Icon, children }) {
  return (
    <div>
      <label className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-zinc-400 mb-3">
        {Icon && <Icon size={14} className="text-brand-gold" />}
        {label}
      </label>
      {children}
    </div>
  );
}

function SuggestionCard({ label, value }) {
  return (
    <div className="glass p-5 rounded-sm border border-brand-gold/10">
      <div className="flex items-center gap-2 mb-2">
        <Utensils size={14} className="text-brand-gold" />
        <p className="text-xs tracking-[0.2em] uppercase text-zinc-400">{label}</p>
      </div>
      <p className="font-serif text-lg text-[#F8F8F6] leading-snug">{value}</p>
    </div>
  );
}
