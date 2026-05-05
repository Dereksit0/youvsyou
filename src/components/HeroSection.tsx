"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const WA_URL =
  "https://wa.me/522226776319?text=%C2%A1Hola%20You%20vs%20You!%20Quiero%20agendar%20mi%20primera%20clase%20de%20box%20con%20el%20Pro%20Iv%C3%A1n%20Montero.";

const easeOut = [0.22, 1, 0.36, 1] as const;

interface ItemProps {
  delay?: number;
  children: React.ReactNode;
  className?: string;
}

function FadeUp({ delay = 0, children, className }: ItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, skewY: 3 }}
      animate={{ opacity: 1, y: 0, skewY: 0 }}
      transition={{ duration: 0.7, ease: easeOut, delay: 0.3 + delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/banner.png"
          alt="Hero Banner"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      {/* Background grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#DCDC22 1px, transparent 1px), linear-gradient(90deg, #DCDC22 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Diagonal accent stripe */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 stripe-accent pointer-events-none" />

      {/* Yellow vertical accent bar */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
        className="absolute left-0 top-0 w-1 h-full bg-[#DCDC22] origin-top"
      />

      {/* Corner brackets */}
      <div className="absolute top-20 left-6 w-8 h-8 border-t-2 border-l-2 border-[#DCDC22] opacity-60" />
      <div className="absolute top-20 right-6 w-8 h-8 border-t-2 border-r-2 border-[#DCDC22] opacity-60" />
      <div className="absolute bottom-20 left-6 w-8 h-8 border-b-2 border-l-2 border-[#DCDC22] opacity-60" />
      <div className="absolute bottom-20 right-6 w-8 h-8 border-b-2 border-r-2 border-[#DCDC22] opacity-60" />

      {/* Big decorative Y */}
      <div className="absolute right-[-2rem] top-1/2 -translate-y-1/2 font-display font-black text-[25vw] text-[#DCDC22]/4 select-none pointer-events-none leading-none">
        Y
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-24">
        {/* Label */}
        <FadeUp delay={0}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#DCDC22]" />
            <span className="font-display text-xs tracking-[0.4em] text-[#DCDC22] uppercase">
              Boxing Lifestyle Studio
            </span>
            <span className="w-8 h-px bg-[#DCDC22]" />
          </div>
        </FadeUp>

        {/* Main title */}
        <FadeUp delay={0.15}>
          <h1 className="font-display font-black uppercase leading-none tracking-tight text-shadow-heavy">
            <span className="block text-[clamp(3.5rem,12vw,8rem)] text-[#FEFEFD]">
              EL RING
            </span>
            <span className="block text-[clamp(3.5rem,12vw,8rem)] text-[#DCDC22] text-shadow-yellow">
              ES TUYO
            </span>
          </h1>
        </FadeUp>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.8 }}
          className="mx-auto my-6 h-0.5 w-40 bg-[#DCDC22] origin-left"
        />

        {/* Subtitle */}
        <FadeUp delay={0.3}>
          <p className="font-body text-[clamp(1rem,3vw,1.5rem)] font-light tracking-[0.2em] text-[#FEFEFD]/80 uppercase mb-10">
            Box + Fitness en el corazón de Cholula
          </p>
        </FadeUp>

        {/* CTA Buttons */}
        <FadeUp delay={0.45}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-pulse-glow group relative inline-flex items-center gap-3 bg-[#DCDC22] text-[#1F1F1D] font-display font-black text-base tracking-[0.15em] uppercase px-8 py-4 rounded-sm hover:bg-[#FEFEFD] transition-colors duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Reserva tu Clase de Prueba
            </a>
            <a
              href="#pro"
              className="inline-flex items-center gap-2 border border-[#DCDC22]/40 text-[#FEFEFD]/70 font-display font-medium text-sm tracking-[0.15em] uppercase px-8 py-4 rounded-sm hover:border-[#DCDC22] hover:text-[#DCDC22] transition-colors duration-200"
            >
              Conoce al Pro
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </FadeUp>

        {/* Stats bar */}
        <FadeUp delay={0.6}>
          <div className="mt-16 flex flex-wrap justify-center gap-8 sm:gap-16">
            {[
              { value: "21-4-0", label: "Récord Pro" },
              { value: "6:30 AM", label: "Primera clase" },
              { value: "10:00 PM", label: "Última clase" },
              { value: "Cholula", label: "Ubicación" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-black text-2xl text-[#DCDC22]">{stat.value}</div>
                <div className="font-body text-xs tracking-widest text-[#FEFEFD]/50 uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-display text-[10px] tracking-[0.3em] text-[#FEFEFD]/30 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#DCDC22]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
