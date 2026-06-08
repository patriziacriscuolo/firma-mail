"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

const features = [
  "Menu completamente personalizzabili per ogni evento",
  "Ingredienti premium selezionati dai migliori produttori locali",
  "Opzioni vegetariane raffinate e ricercate",
  "Proposte vegan con la stessa cura gastronomica",
  "Abbinamenti vini curati dalla nostra sommelier",
  "Cocktail bar con mixologist dedicato all'evento",
  "Chef privato disponibile per eventi esclusivi",
  "Dolci e torte personalizzate per ogni celebrazione",
];

export default function FoodExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const scrollToForm = () => {
    document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="food-experience" className="py-24 lg:py-32 bg-charcoal-muted" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: image + floating accent */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative h-[500px] lg:h-[620px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=900&q=85"
                alt="Piatto gourmet dello chef GRAAL – ingredienti premium"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-charcoal border border-gold/20 p-6 shadow-2xl max-w-[200px]"
            >
              <div className="font-serif text-4xl font-bold text-gold mb-1">15+</div>
              <div className="text-warm-white/60 text-sm leading-tight">
                Anni di eccellenza gastronomica
              </div>
            </motion.div>

            {/* Gold border accent */}
            <div className="absolute -bottom-3 -left-3 w-24 h-24 border-l-2 border-b-2 border-gold/30 pointer-events-none" />
          </motion.div>

          {/* Right: copy + feature list */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
                L&apos;esperienza culinaria
              </span>
            </div>

            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-warm-white mb-6 leading-tight">
              Una Cucina all&apos;Altezza
              <br />
              <span className="text-gold">del Tuo Evento</span>
            </h2>

            <p className="text-warm-white/65 text-lg leading-relaxed mb-4">
              Al GRAAL, la gastronomia è parte integrante dell&apos;esperienza. Il nostro
              chef crea composizioni che fondono la tradizione campana con le
              tecniche della cucina contemporanea, usando solo ingredienti selezionati
              dai migliori produttori del territorio.
            </p>
            <p className="text-warm-white/65 text-base leading-relaxed mb-8">
              Ogni menu è costruito attorno alle tue preferenze, alle esigenze
              dei tuoi ospiti e all&apos;atmosfera che vuoi creare. Perché un grande
              evento si ricorda anche attraverso quello che si mangia.
            </p>

            {/* Feature list */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 flex-shrink-0 flex items-center justify-center border border-gold/40 bg-gold/5">
                    <Check className="text-gold" size={12} />
                  </div>
                  <span className="text-warm-white/70 text-sm leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={scrollToForm}
              className="bg-gold hover:bg-gold-light text-charcoal font-semibold px-8 py-4 text-sm tracking-[0.15em] uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,169,107,0.35)] cursor-pointer"
            >
              Richiedi il Tuo Menu Personalizzato
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
