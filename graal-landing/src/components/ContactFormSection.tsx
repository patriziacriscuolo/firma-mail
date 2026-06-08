"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle } from "lucide-react";

const eventTypes = [
  "Cena Aziendale",
  "Business Event / Convention",
  "Compleanno",
  "Anniversario di Matrimonio",
  "Festa di Laurea",
  "Evento Privato",
  "Altro",
];

const budgetRanges = [
  "Fino a €1.000",
  "€1.000 – €3.000",
  "€3.000 – €5.000",
  "€5.000 – €10.000",
  "Oltre €10.000",
  "Da definire",
];

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  eventType: string;
  guests: string;
  eventDate: string;
  budget: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  eventType: "",
  guests: "",
  eventDate: "",
  budget: "",
  message: "",
};

const inputClass =
  "w-full bg-charcoal border border-warm-white/10 focus:border-gold/60 text-warm-white placeholder-warm-white/25 px-4 py-3 text-sm transition-colors duration-300 outline-none";

export default function ContactFormSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact-form" className="py-24 lg:py-32 bg-charcoal relative overflow-hidden" ref={ref}>
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #C8A96B 0, #C8A96B 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <span className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Richiedi il tuo preventivo
            </span>
            <span className="h-px w-10 bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl font-bold text-warm-white mb-4"
          >
            Pronto a Pianificare
            <br />
            <span className="text-gold">il Tuo Prossimo Evento?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-warm-white/60 text-lg max-w-2xl mx-auto"
          >
            Raccontaci il tuo evento e riceverai una proposta personalizzata
            entro 24 ore lavorative.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-charcoal-light border border-warm-white/5 p-8 lg:p-12"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-12"
            >
              <CheckCircle className="text-gold mx-auto mb-6" size={56} />
              <h3 className="font-serif text-3xl font-bold text-warm-white mb-4">
                Richiesta Inviata con Successo!
              </h3>
              <p className="text-warm-white/60 text-lg max-w-lg mx-auto mb-8">
                Grazie per averci contattato. Il nostro team ti risponderà
                entro 24 ore con una proposta personalizzata.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="tel:+393384136306"
                  className="text-gold hover:text-gold-light font-medium transition-colors"
                >
                  Oppure chiamaci: 338 41 36 306
                </a>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name + Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-warm-white/50 text-xs tracking-wider uppercase mb-2">
                    Nome e Cognome *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Mario Rossi"
                    className={inputClass}
                    value={form.name}
                    onChange={update("name")}
                  />
                </div>
                <div>
                  <label className="block text-warm-white/50 text-xs tracking-wider uppercase mb-2">
                    Azienda
                  </label>
                  <input
                    type="text"
                    placeholder="Nome azienda (opzionale)"
                    className={inputClass}
                    value={form.company}
                    onChange={update("company")}
                  />
                </div>
              </div>

              {/* Row 2: Email + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-warm-white/50 text-xs tracking-wider uppercase mb-2">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="mario@esempio.it"
                    className={inputClass}
                    value={form.email}
                    onChange={update("email")}
                  />
                </div>
                <div>
                  <label className="block text-warm-white/50 text-xs tracking-wider uppercase mb-2">
                    Telefono *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+39 333 123 4567"
                    className={inputClass}
                    value={form.phone}
                    onChange={update("phone")}
                  />
                </div>
              </div>

              {/* Row 3: Event type + Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-warm-white/50 text-xs tracking-wider uppercase mb-2">
                    Tipo di Evento *
                  </label>
                  <select
                    required
                    className={`${inputClass} cursor-pointer`}
                    value={form.eventType}
                    onChange={update("eventType")}
                  >
                    <option value="" disabled>Seleziona...</option>
                    {eventTypes.map((t) => (
                      <option key={t} value={t} className="bg-charcoal">{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-warm-white/50 text-xs tracking-wider uppercase mb-2">
                    Numero di Ospiti *
                  </label>
                  <input
                    required
                    type="number"
                    placeholder="es. 40"
                    min="1"
                    className={inputClass}
                    value={form.guests}
                    onChange={update("guests")}
                  />
                </div>
              </div>

              {/* Row 4: Date + Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-warm-white/50 text-xs tracking-wider uppercase mb-2">
                    Data dell&apos;Evento
                  </label>
                  <input
                    type="date"
                    className={`${inputClass} [color-scheme:dark]`}
                    value={form.eventDate}
                    onChange={update("eventDate")}
                  />
                </div>
                <div>
                  <label className="block text-warm-white/50 text-xs tracking-wider uppercase mb-2">
                    Budget Indicativo
                  </label>
                  <select
                    className={`${inputClass} cursor-pointer`}
                    value={form.budget}
                    onChange={update("budget")}
                  >
                    <option value="" disabled>Seleziona...</option>
                    {budgetRanges.map((b) => (
                      <option key={b} value={b} className="bg-charcoal">{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-warm-white/50 text-xs tracking-wider uppercase mb-2">
                  Raccontaci il Tuo Evento
                </label>
                <textarea
                  rows={4}
                  placeholder="Descrivi la tua visione: tema, esigenze speciali, richieste particolari..."
                  className={`${inputClass} resize-none`}
                  value={form.message}
                  onChange={update("message")}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gold hover:bg-gold-light disabled:opacity-50 text-charcoal font-semibold py-4 text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_40px_rgba(200,169,107,0.4)] flex items-center justify-center gap-3 cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-charcoal/30 border-t-charcoal animate-spin" />
                    Invio in corso...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Richiedi la Mia Proposta
                  </>
                )}
              </button>

              <p className="text-warm-white/30 text-xs text-center">
                I tuoi dati sono al sicuro. Non li condivideremo con terze parti.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
