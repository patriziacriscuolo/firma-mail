"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import GraalLogo from "./GraalLogo";

const navLinks = [
  { label: "Il Venue", href: "#why-choose" },
  { label: "Tipi di Evento", href: "#event-types" },
  { label: "Galleria", href: "#gallery" },
  { label: "Cucina", href: "#food-experience" },
  { label: "Contatti", href: "#contact-form" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md border-b border-gold/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" aria-label="GRAAL Home">
          <GraalLogo
            className="text-warm-white cursor-pointer"
            iconSize={32}
            showTagline={true}
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-warm-white/70 hover:text-gold text-sm tracking-wider uppercase font-medium transition-colors duration-300 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+393384136306"
            className="flex items-center gap-2 text-gold text-sm font-medium hover:text-gold-light transition-colors duration-300"
          >
            <Phone size={15} />
            <span>338 41 36 306</span>
          </a>
          <button
            onClick={() => handleNavClick("#contact-form")}
            className="bg-gold hover:bg-gold-light text-charcoal text-sm font-semibold px-5 py-2.5 tracking-wider uppercase transition-colors duration-300 cursor-pointer"
          >
            Richiedi Preventivo
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden text-warm-white p-2 cursor-pointer"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-charcoal/98 border-t border-gold/10 px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-warm-white/80 hover:text-gold text-base tracking-wider uppercase font-medium transition-colors text-left cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4 border-t border-gold/20 flex flex-col gap-3">
            <a
              href="tel:+393384136306"
              className="flex items-center gap-2 text-gold font-medium"
            >
              <Phone size={16} />
              338 41 36 306
            </a>
            <button
              onClick={() => handleNavClick("#contact-form")}
              className="bg-gold text-charcoal font-semibold px-5 py-3 tracking-wider uppercase w-full cursor-pointer"
            >
              Richiedi Preventivo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
