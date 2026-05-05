"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const WA_URL =
  "https://wa.me/522226776319?text=%C2%A1Hola%20You%20vs%20You!%20Quiero%20agendar%20mi%20primera%20clase%20de%20box%20con%20el%20Pro%20Iv%C3%A1n%20Montero.";

export default function UbicacionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ubicacion" className="relative py-20 bg-[#1F1F1D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#DCDC22]" />
            <span className="font-display text-xs tracking-[0.4em] text-[#DCDC22] uppercase">Encuéntranos</span>
          </div>
          <h2 className="font-display font-black text-[clamp(2.5rem,8vw,6rem)] uppercase leading-none text-[#FEFEFD]">
            Nuestro
            <br />
            <span className="text-[#DCDC22]">Cuartel General</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-1 space-y-6"
          >
            {/* Address card */}
            <div className="bg-[#171715] border border-[#DCDC22]/20 rounded-sm p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#DCDC22]/10 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-[#DCDC22]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-xs tracking-[0.3em] text-[#DCDC22] uppercase mb-1">Dirección</p>
                  <p className="font-body font-semibold text-[#FEFEFD] leading-snug">Plaza Cumbres</p>
                  <p className="font-body text-[#FEFEFD]/60 text-sm">Cholula, Puebla, México</p>
                </div>
              </div>
            </div>

            {/* Hours card */}
            <div className="bg-[#171715] border border-[#DCDC22]/20 rounded-sm p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#DCDC22]/10 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-[#DCDC22]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-display text-xs tracking-[0.3em] text-[#DCDC22] uppercase mb-2">Horario</p>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="font-body text-sm text-[#FEFEFD]/70">Lun — Vie</span>
                      <span className="font-display text-sm text-[#FEFEFD]">6:30 — 22:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-body text-sm text-[#FEFEFD]/70">Sábado</span>
                      <span className="font-display text-sm text-[#FEFEFD]">8:00 — 11:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="space-y-3">
              <a
                href="https://maps.app.goo.gl/D8qMWDihua4HjLji7"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 border border-[#DCDC22]/40 text-[#DCDC22] font-display font-bold text-sm tracking-[0.1em] uppercase px-6 py-3.5 rounded-sm hover:bg-[#DCDC22]/10 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Cómo Llegar
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-[#DCDC22] text-[#1F1F1D] font-display font-black text-sm tracking-[0.1em] uppercase px-6 py-3.5 rounded-sm hover:bg-[#FEFEFD] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Contactar por WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 relative rounded-sm overflow-hidden border border-[#DCDC22]/20"
            style={{ minHeight: "400px" }}
          >
            {/* Dark filter overlay for the map */}
            <div className="absolute inset-0 z-10 pointer-events-none bg-[#DCDC22]/5 mix-blend-multiply" />

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.4!2d-98.3075!3d19.0689!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzA0LjAiTiA5OMKwMTgnMjcuMCJX!5e0!3m2!1ses!2smx!4v1!5m2!1ses!2smx&q=Plaza+Cumbres+Cholula+Puebla"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px", filter: "invert(90%) hue-rotate(180deg) brightness(0.65) contrast(1.2) saturate(0.7)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="You vs You Boxing Studio — Plaza Cumbres, Cholula"
            />

            {/* Overlay tag */}
            <div className="absolute bottom-4 left-4 z-20 bg-[#1F1F1D]/90 backdrop-blur-sm border border-[#DCDC22]/30 rounded-sm px-4 py-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#DCDC22] animate-pulse" />
                <span className="font-display text-xs tracking-widest text-[#FEFEFD] uppercase">
                  You vs You Boxing Studio
                </span>
              </div>
              <p className="font-body text-[10px] text-[#FEFEFD]/50 mt-0.5">Plaza Cumbres · Cholula, Puebla</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
