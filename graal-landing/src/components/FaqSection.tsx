"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Qual è il numero minimo di ospiti per prenotare una sala privata?",
    answer:
      "Per le sale private il numero minimo è di 20 ospiti. Per eventi più piccoli o cene romantiche offriamo comunque soluzioni dedicate in aree riservate del ristorante. Contattaci per discutere la soluzione migliore per il tuo evento.",
  },
  {
    question: "È possibile personalizzare completamente il menu?",
    answer:
      "Assolutamente sì. Il nostro chef costruisce ogni menu su misura per l'evento, le preferenze degli ospiti e le stagionalità. Dal cocktail di benvenuto al dessert, ogni piatto è pensato per raccontare una storia. Offriamo anche degustazioni su prenotazione.",
  },
  {
    question: "Disponete di parcheggio privato?",
    answer:
      "Sì, disponiamo di un ampio parcheggio privato a disposizione degli ospiti, accessibile da via Sant'Angelo in Grotta. Per eventi con più di 50 persone possiamo attivare un servizio valet parking su richiesta.",
  },
  {
    question: "Le sale possono essere prenotate in esclusiva?",
    answer:
      "Certamente. Tutte le nostre sale private sono disponibili per prenotazioni in esclusiva, il che significa che il tuo evento sarà l'unico ad occupare quello spazio. Questo garantisce massima riservatezza e un servizio completamente dedicato.",
  },
  {
    question: "Qual è la politica di cancellazione?",
    answer:
      "La caparra è rimborsabile al 100% fino a 30 giorni prima dell'evento. Tra 15 e 30 giorni è rimborsabile al 50%. Al di sotto dei 15 giorni la caparra non è rimborsabile, salvo casi di forza maggiore documentati. In caso di maltempo o imprevisti operiamo sempre con flessibilità.",
  },
  {
    question: "Organizzate anche eventi aziendali con necessità tecniche (proiettori, microfoni)?",
    answer:
      "Sì, siamo attrezzati per eventi aziendali con necessità AV: proiettori, schermi, microfoni wireless, sistema audio e connettività. Per esigenze specifiche o configurazioni avanzate, possiamo coordinarci con fornitori tecnici di fiducia.",
  },
  {
    question: "Quanto tempo prima devo prenotare?",
    answer:
      "Per i weekend e le festività consigliamo di prenotare almeno 4-6 settimane in anticipo. Per eventi nei giorni feriali, anche 2-3 settimane possono essere sufficienti. Per eventi di grandi dimensioni o date particolari, prima si prenota meglio è.",
  },
];

export default function FaqSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 lg:py-32 bg-charcoal-muted" ref={ref}>
      <div className="max-w-3xl mx-auto px-6">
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
              Domande frequenti
            </span>
            <span className="h-px w-10 bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl font-bold text-warm-white"
          >
            Hai Domande?
          </motion.h2>
        </div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-2"
        >
          {faqs.map(({ question, answer }, i) => (
            <div
              key={i}
              className="border border-warm-white/5 hover:border-gold/20 transition-colors duration-300"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
              >
                <span className="text-warm-white font-medium pr-4 leading-snug">
                  {question}
                </span>
                <div className="flex-shrink-0 w-8 h-8 border border-gold/30 flex items-center justify-center text-gold">
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-warm-white/60 text-sm leading-relaxed">
                      {answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
