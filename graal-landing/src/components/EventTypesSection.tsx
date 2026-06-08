"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const events = [
  {
    title: "Cene Aziendali",
    description:
      "Ambienti riservati e professionali per colazioni di lavoro, cene con clienti e team building culinari che lasciano il segno.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
    alt: "Cena aziendale elegante in sala privata",
  },
  {
    title: "Business Events",
    description:
      "Convention, presentazioni di prodotto e meeting aziendali in un contesto di eccellenza che valorizza la tua immagine corporate.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    alt: "Evento business aziendale elegante",
  },
  {
    title: "Compleanni",
    description:
      "Dal 18° compleanno alle feste più importanti: ogni anno di vita merita di essere celebrato con eleganza e gioia indimenticabile.",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    alt: "Festa di compleanno elegante con torta",
  },
  {
    title: "Anniversari",
    description:
      "Celebra i tuoi anniversari di matrimonio in un'atmosfera romantica e riservata, con un menu dedicato e momenti su misura per voi.",
    image:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
    alt: "Anniversario di matrimonio romantico",
  },
  {
    title: "Lauree",
    description:
      "Un traguardo importante merita una celebrazione all'altezza. Brindisi, cena e ricordi indelebili per il tuo giorno speciale.",
    image:
      "https://images.unsplash.com/photo-1627556704302-624286467c65?w=800&q=80",
    alt: "Festa di laurea con famiglia e amici",
  },
  {
    title: "Celebrazioni Private",
    description:
      "Battesimi, cresime, riunioni di famiglia ed ogni momento da ricordare trovano al GRAAL lo scenario perfetto e il servizio ideale.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    alt: "Celebrazione privata in sala elegante",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function EventTypesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const scrollToForm = () => {
    document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="event-types" className="py-24 lg:py-32 bg-charcoal-muted" ref={ref}>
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
              I nostri eventi
            </span>
            <span className="h-px w-10 bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl font-bold text-warm-white mb-4"
          >
            Ogni Occasione, un Evento Esclusivo
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-warm-white/60 text-lg max-w-2xl mx-auto"
          >
            Dal più intimo evento privato alla grande convention aziendale,
            GRAAL è il venue ideale per ogni celebrazione.
          </motion.p>
        </div>

        {/* Event cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {events.map(({ title, description, image, alt }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="group relative overflow-hidden bg-charcoal-light border border-warm-white/5 hover:border-gold/20 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-warm-white mb-2 group-hover:text-gold transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-warm-white/55 text-sm leading-relaxed mb-5">
                  {description}
                </p>
                <button
                  onClick={scrollToForm}
                  className="flex items-center gap-2 text-gold text-sm font-medium tracking-wide hover:gap-3 transition-all duration-300 group/btn cursor-pointer"
                >
                  Richiedi Informazioni
                  <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
