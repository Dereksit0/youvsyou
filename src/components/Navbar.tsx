"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WA_URL =
  "https://wa.me/522226776319?text=%C2%A1Hola%20You%20vs%20You!%20Quiero%20agendar%20mi%20primera%20clase%20de%20box%20con%20el%20Pro%20Iv%C3%A1n%20Montero.";

const links = [
  { label: "Inicio", href: "#hero" },
  { label: "El Pro", href: "#pro" },
  { label: "Horarios", href: "#horarios" },
  { label: "Ubicación", href: "#ubicacion" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1F1F1D]/95 backdrop-blur-md border-b border-[#DCDC22]/20 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <img
              src="/logo.png"
              alt="YOUVSYOU Logo"
              className="h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-display text-sm tracking-widest text-[#FEFEFD]/70 hover:text-[#DCDC22] transition-colors uppercase"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-sm font-bold tracking-widest bg-[#DCDC22] text-[#1F1F1D] px-5 py-2 rounded-sm hover:bg-[#FEFEFD] transition-colors uppercase"
            >
              Reservar
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span className={`block w-6 h-0.5 bg-[#DCDC22] transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#DCDC22] transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#DCDC22] transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#1F1F1D]/98 backdrop-blur-md border-t border-[#DCDC22]/20"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-base tracking-widest text-[#FEFEFD]/80 hover:text-[#DCDC22] transition-colors uppercase border-b border-[#2a2a28] pb-3"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-base font-bold tracking-widest bg-[#DCDC22] text-[#1F1F1D] px-5 py-3 text-center rounded-sm uppercase mt-2"
              >
                Reservar Clase
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
