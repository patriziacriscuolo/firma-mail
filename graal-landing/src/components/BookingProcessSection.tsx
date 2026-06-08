"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Send, Phone, ClipboardList, PartyPopper } from "lucide-react";

const steps = [
  {
    icon: Send,
    number: "01",
    title: "Invia la Richiesta",
    description:
      "Compila il modulo di contatto con i dettagli del tuo evento: data, numero di ospiti e tipo di occasione. Risponderemo entro 24 ore.",
  },
  {
    icon: Phone,
    number: "02",
    title: "Consulenza Dedicata",
    description:
      "Un nostro event planner ti contatterà per una consulenza personalizzata, per capire ogni tuo desiderio e costruire l'evento dei tuoi sogni.",
  },
  {
    icon: ClipboardList,
    number: "03",
    title: "Menu e Pianificazione",
    description:
      "Definiamo insieme menu, allestimenti, servizi aggiuntivi e ogni dettaglio logistico per un evento senza imprevisti.",
  },
  {
    icon: PartyPopper,
    number: "04",
    title: "Vivi l'Evento",
    description:
      "Il grande giorno è arrivato. Il nostro team si occupa di tutto perché tu possa semplicemente goderti ogni momento con i tuoi ospiti.",
  },
];

export default function BookingProcessSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 lg:py-32 bg-charcoal-muted overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <span className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Come funziona
            </span>
            <span className="h-px w-10 bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl font-bold text-warm-white mb-4"
          >
            Il Tuo Evento in 4 Passi
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-warm-white/60 text-lg max-w-2xl mx-auto"
          >
            Un processo semplice e trasparente, pensato per rendere la
            pianificazione del tuo evento piacevole quanto l&apos;evento stesso.
          </motion.p>
        </div>

        {/* Steps timeline */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ icon: Icon, number, title, description }, i) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                className="relative text-center lg:text-left"
              >
                {/* Step number + icon */}
                <div className="relative inline-flex flex-col items-center lg:items-start mb-6">
                  <div className="relative w-14 h-14 border-2 border-gold/40 bg-charcoal flex items-center justify-center mb-3 group-hover:border-gold transition-colors">
                    <Icon className="text-gold" size={22} />
                    {/* Number badge */}
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-gold flex items-center justify-center">
                      <span className="text-charcoal text-[9px] font-bold">{number}</span>
                    </div>
                  </div>
                </div>

                <h3 className="font-serif text-xl font-bold text-warm-white mb-3">
                  {title}
                </h3>
                <p className="text-warm-white/55 text-sm leading-relaxed">
                  {description}
                </p>

                {/* Mobile connector */}
                {i < steps.length - 1 && (
                  <div className="lg:hidden absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 w-px h-6 bg-gold/20" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
