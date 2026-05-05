"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const weekdayAM = ["6:30", "8:00", "9:30", "11:00", "12:30"];
const weekdayPM = ["16:00", "17:30", "19:00", "20:30", "22:00"];
const saturday = ["8:00 AM", "9:30 AM"];

interface TimeSlotProps {
  time: string;
  period: "AM" | "PM" | "SAT";
  index: number;
}

function TimeSlot({ time, period, index }: TimeSlotProps) {
  const [hovered, setHovered] = useState(false);

  const colorMap = {
    AM: "hover:bg-[#DCDC22]/10 hover:border-[#DCDC22]/60",
    PM: "hover:bg-[#DCDC22]/10 hover:border-[#DCDC22]/60",
    SAT: "hover:bg-[#DCDC22]/15 hover:border-[#DCDC22]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "backOut" }}
      viewport={{ once: true }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`relative flex flex-col items-center justify-center gap-1 border border-[#DCDC22]/15 rounded-sm px-3 py-4 cursor-default transition-all duration-200 group ${colorMap[period]}`}
    >
      <span
        className={`font-display font-black text-[clamp(1.1rem,2.5vw,1.6rem)] tracking-tight transition-colors duration-200 ${
          hovered ? "text-[#DCDC22]" : "text-[#FEFEFD]"
        }`}
      >
        {time}
      </span>
      <span className="font-display text-[10px] tracking-[0.25em] text-[#FEFEFD]/30 uppercase group-hover:text-[#DCDC22]/60 transition-colors">
        {period === "SAT" ? "Sábado" : period}
      </span>
      {hovered && (
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute -top-2 -right-2 w-5 h-5 bg-[#DCDC22] rounded-full flex items-center justify-center"
        >
          <svg className="w-3 h-3 text-[#1F1F1D]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}

const WA_URL =
  "https://wa.me/522226776319?text=%C2%A1Hola%20You%20vs%20You!%20Quiero%20agendar%20mi%20primera%20clase%20de%20box%20con%20el%20Pro%20Iv%C3%A1n%20Montero.";

export default function HorariosSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="horarios" className="relative py-20 bg-[#1F1F1D] overflow-hidden">
      <div className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-[#DCDC22] via-[#DCDC22]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#DCDC22]" />
            <span className="font-display text-xs tracking-[0.4em] text-[#DCDC22] uppercase">Agenda</span>
          </div>
          <h2 className="font-display font-black text-[clamp(2.5rem,8vw,6rem)] uppercase leading-none text-[#FEFEFD]">
            Horarios
            <br />
            <span className="text-[#DCDC22]">de Poder</span>
          </h2>
        </motion.div>

        {/* Schedule cards */}
        <div className="space-y-6">
          {/* Lunes–Viernes AM */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-[#171715] border border-[#DCDC22]/10 rounded-sm p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-black text-xl uppercase text-[#FEFEFD]">Lunes — Viernes</h3>
                <p className="font-display text-xs tracking-widest text-[#DCDC22] uppercase mt-0.5">Turno Mañana</p>
              </div>
              <div className="hidden sm:flex items-center gap-2 bg-[#DCDC22]/10 px-3 py-1.5 rounded-sm">
                <svg className="w-4 h-4 text-[#DCDC22]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                </svg>
                <span className="font-display text-xs tracking-widest text-[#DCDC22] uppercase">AM</span>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {weekdayAM.map((t, i) => (
                <TimeSlot key={t} time={t} period="AM" index={i} />
              ))}
            </div>
          </motion.div>

          {/* Lunes–Viernes PM */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="bg-[#171715] border border-[#DCDC22]/10 rounded-sm p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-black text-xl uppercase text-[#FEFEFD]">Lunes — Viernes</h3>
                <p className="font-display text-xs tracking-widest text-[#DCDC22] uppercase mt-0.5">Turno Tarde/Noche</p>
              </div>
              <div className="hidden sm:flex items-center gap-2 bg-[#DCDC22]/10 px-3 py-1.5 rounded-sm">
                <svg className="w-4 h-4 text-[#DCDC22]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
                <span className="font-display text-xs tracking-widest text-[#DCDC22] uppercase">PM</span>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {weekdayPM.map((t, i) => (
                <TimeSlot key={t} time={t} period="PM" index={i} />
              ))}
            </div>
          </motion.div>

          {/* Sábados */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="bg-[#1a1a18] border border-[#DCDC22]/30 rounded-sm p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-black text-xl uppercase text-[#DCDC22]">Sábados</h3>
                <p className="font-display text-xs tracking-widest text-[#FEFEFD]/50 uppercase mt-0.5">Fin de Semana</p>
              </div>
              <span className="font-display text-xs tracking-widest text-[#1F1F1D] bg-[#DCDC22] px-3 py-1.5 rounded-sm uppercase">
                Weekend
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-xs">
              {saturday.map((t, i) => (
                <TimeSlot key={t} time={t} period="SAT" index={i} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center"
        >
          <p className="font-body text-[#FEFEFD]/50 text-sm mb-4 tracking-wide">
            Selecciona tu horario y reserva directo por WhatsApp
          </p>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#DCDC22] text-[#1F1F1D] font-display font-black text-sm tracking-[0.15em] uppercase px-8 py-4 rounded-sm hover:bg-[#FEFEFD] transition-colors duration-200"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Reservar mi Clase
          </a>
        </motion.div>
      </div>
    </section>
  );
}
