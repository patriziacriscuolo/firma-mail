"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";

export default function CtaBannerSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const scrollToForm = () => {
    document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" ref={ref}>
      <Image
        src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1920&q=80"
        alt="Elegante tavola apparecchiata per un evento GRAAL"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-charcoal/85" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <span className="h-px w-12 bg-gold" />
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
            Inizia oggi
          </span>
          <span className="h-px w-12 bg-gold" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl lg:text-6xl font-bold text-warm-white mb-6 leading-tight"
        >
          Il Tuo Evento Perfetto
          <br />
          <span className="text-gold">Inizia con una Chiamata</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-warm-white/70 text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Non lasciare che il tuo momento speciale diventi ordinario.
          Il team GRAAL è pronto a trasformare la tua visione in realtà.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={scrollToForm}
            className="bg-gold hover:bg-gold-light text-charcoal font-semibold px-10 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_40px_rgba(200,169,107,0.5)] flex items-center gap-3 cursor-pointer"
          >
            Richiedi Preventivo Gratuito
            <ArrowRight size={16} />
          </button>
          <a
            href="tel:+393384136306"
            className="flex items-center gap-3 border border-warm-white/30 hover:border-gold text-warm-white hover:text-gold px-10 py-4 text-sm tracking-[0.15em] uppercase transition-all duration-300"
          >
            <Phone size={15} />
            338 41 36 306
          </a>
        </motion.div>
      </div>
    </section>
  );
}
