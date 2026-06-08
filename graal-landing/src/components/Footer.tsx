"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import GraalLogo from "./GraalLogo";

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-warm-white/5">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <GraalLogo className="text-warm-white mb-5" iconSize={36} />
            <p className="text-warm-white/45 text-sm leading-relaxed mb-6">
              Il venue esclusivo di Nocera Inferiore per eventi aziendali,
              celebrazioni private e cene indimenticabili.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { icon: InstagramIcon, label: "Instagram", href: "#" },
                { icon: FacebookIcon, label: "Facebook", href: "#" },
                { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-warm-white/10 hover:border-gold/50 flex items-center justify-center text-warm-white/40 hover:text-gold transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-warm-white font-semibold tracking-wider uppercase text-xs mb-6">
              Contatti
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold flex-shrink-0 mt-0.5" size={15} />
                <div className="text-warm-white/55 text-sm">
                  Via Sant&apos;Angelo in Grotta 3<br />
                  Nocera Inferiore (SA)
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gold flex-shrink-0" size={15} />
                <a
                  href="tel:+393384136306"
                  className="text-warm-white/55 text-sm hover:text-gold transition-colors duration-300"
                >
                  338 41 36 306
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gold flex-shrink-0" size={15} />
                <a
                  href="mailto:info@graalrestaurant.it"
                  className="text-warm-white/55 text-sm hover:text-gold transition-colors duration-300"
                >
                  info@graalrestaurant.it
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-warm-white font-semibold tracking-wider uppercase text-xs mb-6">
              Il Venue
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Perché GRAAL", href: "#why-choose" },
                { label: "Tipi di Evento", href: "#event-types" },
                { label: "Galleria", href: "#gallery" },
                { label: "La Cucina", href: "#food-experience" },
                { label: "Come Funziona", href: "#contact-form" },
                { label: "FAQ", href: "#faq" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-warm-white/45 hover:text-gold text-sm transition-colors duration-300 cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <div>
            <h4 className="text-warm-white font-semibold tracking-wider uppercase text-xs mb-6">
              Come Raggiungerci
            </h4>
            <div className="relative w-full h-[160px] overflow-hidden border border-warm-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d14.644!3d40.744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzM4LjQiTiAxNMKwMzgnMzguNCJF!5e0!3m2!1sit!2sit!4v1620000000000!5m2!1sit!2sit"
                width="100%"
                height="160"
                style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(90%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GRAAL Club & Restaurant – Via Sant'Angelo in Grotta 3, Nocera Inferiore"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-warm-white/5 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-warm-white/25 text-xs">
            © {year} GRAAL Club & Restaurant – Tutti i diritti riservati
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-warm-white/25 hover:text-warm-white/60 text-xs transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-warm-white/25 hover:text-warm-white/60 text-xs transition-colors duration-300">
              Termini e Condizioni
            </a>
            <a href="#" className="text-warm-white/25 hover:text-warm-white/60 text-xs transition-colors duration-300">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
