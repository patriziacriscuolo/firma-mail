"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, UtensilsCrossed, Users, MapPin } from "lucide-react";

const benefits = [
  {
    icon: Building2,
    title: "Spazi Privati Eleganti",
    description:
      "Sale esclusive con capacità modulare, arredate con gusto per conferire al tuo evento un'atmosfera unica e riservata.",
  },
  {
    icon: UtensilsCrossed,
    title: "Menu Personalizzati",
    description:
      "Il nostro chef crea menu su misura per ogni occasione, con ingredienti premium stagionali e proposte gastronomiche di eccellenza.",
  },
  {
    icon: Users,
    title: "Event Planning Dedicato",
    description:
      "Un coordinatore dedicato ti segue in ogni dettaglio: dalla scelta dei fiori alla gestione tecnica, fino all'ultimo brindisi.",
  },
  {
    icon: MapPin,
    title: "Posizione Centrale & Parcheggio",
    description:
      "Nel cuore di Nocera Inferiore, facilmente raggiungibile dall'autostrada A3. Ampio parcheggio privato a disposizione degli ospiti.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function TrustSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-choose" className="py-24 lg:py-32 bg-charcoal" ref={ref}>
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
              Il nostro venue
            </span>
            <span className="h-px w-10 bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl font-bold text-warm-white mb-4"
          >
            Perché Scegliere GRAAL
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-warm-white/60 text-lg max-w-2xl mx-auto"
          >
            Ogni dettaglio è curato per garantire un'esperienza senza compromessi,
            dal primo contatto all'ultimo applauso.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="group relative bg-charcoal-light border border-warm-white/5 hover:border-gold/30 p-8 transition-all duration-400 hover:shadow-[0_8px_40px_rgba(200,169,107,0.12)]"
            >
              {/* Gold accent top bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center border border-gold/30 group-hover:border-gold/60 group-hover:bg-gold/5 mb-6 transition-all duration-300">
                <Icon className="text-gold" size={22} />
              </div>

              <h3 className="font-serif text-xl font-bold text-warm-white mb-3 group-hover:text-gold transition-colors duration-300">
                {title}
              </h3>
              <p className="text-warm-white/55 text-sm leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
