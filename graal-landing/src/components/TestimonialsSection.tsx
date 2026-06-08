"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marco Esposito",
    role: "CEO",
    company: "Esposito Group",
    rating: 5,
    text: "Abbiamo organizzato la nostra cena aziendale di fine anno al GRAAL e l'esperienza è stata eccezionale. Il servizio impeccabile, il menu personalizzato con ingredienti di alta qualità e l'atmosfera elegante hanno superato ogni aspettativa. I nostri clienti erano entusiasti.",
    initials: "ME",
  },
  {
    name: "Giulia Romano",
    role: "Responsabile HR",
    company: "Romano & Partners",
    rating: 5,
    text: "Ho organizzato il mio 30° compleanno al GRAAL e ancora oggi i miei amici ne parlano. Ogni dettaglio era curato alla perfezione: dall'allestimento alla torta personalizzata, passando per un menù straordinario. Il team è stato disponibile e professionale in ogni momento.",
    initials: "GR",
  },
  {
    name: "Antonio Ferraro",
    role: "Direttore Commerciale",
    company: "Ferraro International",
    rating: 5,
    text: "Venue perfetto per gli eventi corporate. Abbiamo utilizzato la sala privata per una presentazione con 40 persone: dotazioni tecniche eccellenti, catering di livello e discrezione assoluta. Torneremo certamente per il prossimo evento aziendale.",
    initials: "AF",
  },
  {
    name: "Carla Bianchi",
    role: "Sposa",
    company: "",
    rating: 5,
    text: "Il nostro anniversario di matrimonio al GRAAL è stato semplicemente magico. La cena, le decorazioni, l'attenzione di tutto lo staff verso i nostri desideri ci ha fatto sentire davvero speciali. Consigliatissimo per chi cerca un'esperienza romantica e raffinata.",
    initials: "CB",
  },
  {
    name: "Luca Sorrentino",
    role: "Avvocato",
    company: "Studio Sorrentino",
    rating: 5,
    text: "Ho festeggiato la laurea di mia figlia al GRAAL e non potevo scegliere meglio. La professionalità dello staff, la qualità del cibo e l'ambiente elegante hanno reso la serata memorabile per tutta la famiglia. Un ringraziamento speciale a tutto il team.",
    initials: "LS",
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const navigate = (dir: number) => {
    setDirection(dir);
    setCurrent((c) => (c + dir + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
  };

  return (
    <section className="py-24 lg:py-32 bg-charcoal" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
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
              Testimonianze
            </span>
            <span className="h-px w-10 bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl font-bold text-warm-white"
          >
            Cosa Dicono i Nostri Ospiti
          </motion.h2>
        </div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="bg-charcoal-light border border-warm-white/5 p-8 lg:p-12 relative"
              >
                {/* Quote icon */}
                <div className="absolute top-8 right-8 text-gold/15">
                  <Quote size={64} />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-gold fill-gold" />
                  ))}
                </div>

                {/* Text */}
                <blockquote className="font-serif text-xl lg:text-2xl text-warm-white leading-relaxed mb-8 italic">
                  &ldquo;{testimonials[current].text}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gold/20 border border-gold/30 flex items-center justify-center flex-shrink-0">
                    <span className="font-serif font-bold text-gold text-sm">
                      {testimonials[current].initials}
                    </span>
                  </div>
                  <div>
                    <div className="text-warm-white font-semibold">
                      {testimonials[current].name}
                    </div>
                    <div className="text-warm-white/50 text-sm">
                      {testimonials[current].role}
                      {testimonials[current].company && ` · ${testimonials[current].company}`}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-0.5 transition-all duration-300 cursor-pointer ${
                    i === current ? "w-8 bg-gold" : "w-4 bg-warm-white/25 hover:bg-warm-white/50"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 border border-warm-white/20 hover:border-gold flex items-center justify-center text-warm-white/60 hover:text-gold transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => navigate(1)}
                className="w-10 h-10 border border-warm-white/20 hover:border-gold flex items-center justify-center text-warm-white/60 hover:text-gold transition-all duration-300 cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
