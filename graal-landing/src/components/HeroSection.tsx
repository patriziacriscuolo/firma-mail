"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToForm = () => {
    document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToVisit = () => {
    document.querySelector("#why-choose")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85"
        alt="Elegante sala eventi GRAAL con tavoli apparecchiati per cena aziendale"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/90" />

      {/* Gold vignette at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <span className="h-px w-12 bg-gold" />
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
            GRAAL Club & Restaurant
          </span>
          <span className="h-px w-12 bg-gold" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-warm-white leading-[1.1] mb-6"
        >
          Trasforma Ogni Occasione
          <br />
          <span className="text-gold">in un Evento</span>
          <br />
          Indimenticabile
        </motion.h1>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-warm-white/75 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Venue esclusivo per cene aziendali, celebrazioni private ed
          esperienze memorabili a Nocera Inferiore.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={scrollToForm}
            className="bg-gold hover:bg-gold-light text-charcoal font-semibold px-8 py-4 text-sm tracking-[0.15em] uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,169,107,0.4)] cursor-pointer w-full sm:w-auto"
          >
            Richiedi Preventivo
          </button>
          <button
            onClick={scrollToVisit}
            className="border border-warm-white/40 hover:border-gold text-warm-white hover:text-gold px-8 py-4 text-sm tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            Scopri il Venue
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-16 flex items-center justify-center gap-10 sm:gap-16"
        >
          {[
            { value: "500+", label: "Eventi realizzati" },
            { value: "10+", label: "Anni di esperienza" },
            { value: "100%", label: "Clienti soddisfatti" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-serif text-3xl font-bold text-gold">{value}</div>
              <div className="text-warm-white/50 text-xs tracking-wider mt-1 uppercase">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={scrollToVisit}
      >
        <span className="text-warm-white/40 text-xs tracking-[0.2em] uppercase">Scorri</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-gold" size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
