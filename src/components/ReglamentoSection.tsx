"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const rules = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
      </svg>
    ),
    title: "Clases de Élite",
    tag: "Metodología",
    description:
      "Cada sesión combina lo mejor del Funcional y el Box en una experiencia de entrenamiento integral diseñada para llevarte al límite.",
    highlight: "Funcional + Box",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Puntualidad Total",
    tag: "Disciplina",
    description:
      "La clase inicia 5 minutos después de la hora marcada. No se permite la entrada una vez finalizado el calentamiento. El ring no espera.",
    highlight: "+5 min · Sin excepciones",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Equipo Esencial",
    tag: "Equipo",
    description:
      "Prestamos guantes durante tus primeros 15 días. A partir de entonces trae los tuyos. Toalla obligatoria para cada entrenamiento.",
    highlight: "15 días gratis · Toalla requerida",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Código de Honor",
    tag: "Ética",
    description:
      "Regístrate al llegar. Tolerancia cero ante acoso o faltas de respeto. Esta comunidad se construye con actitud positiva y respeto mutuo.",
    highlight: "Registro obligatorio · Respeto absoluto",
  },
];

export default function ReglamentoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="reglamento" className="relative py-20 bg-[#171715] overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#DCDC22 1px, transparent 1px), linear-gradient(90deg, #DCDC22 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#DCDC22]" />
            <span className="font-display text-xs tracking-[0.4em] text-[#DCDC22] uppercase">Reglas del Ring</span>
            <div className="w-12 h-0.5 bg-[#DCDC22]" />
          </div>
          <h2 className="font-display font-black text-[clamp(2.5rem,8vw,6rem)] uppercase leading-none text-[#FEFEFD]">
            Reglamento y<br />
            <span className="text-[#DCDC22]">Disciplina</span>
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rules.map((rule, i) => (
            <motion.div
              key={rule.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="group relative bg-[#1F1F1D] border border-[#DCDC22]/10 hover:border-[#DCDC22]/40 rounded-sm p-6 flex flex-col gap-4 transition-all duration-300 hover:bg-[#252523]"
            >
              {/* Number */}
              <div className="absolute top-4 right-4 font-display font-black text-5xl text-[#DCDC22]/5 group-hover:text-[#DCDC22]/10 transition-colors leading-none select-none">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-sm bg-[#DCDC22]/10 group-hover:bg-[#DCDC22]/20 text-[#DCDC22] flex items-center justify-center transition-colors">
                {rule.icon}
              </div>

              {/* Tag */}
              <span className="font-display text-[10px] tracking-[0.3em] text-[#DCDC22]/60 uppercase">
                {rule.tag}
              </span>

              {/* Title */}
              <h3 className="font-display font-black text-xl uppercase text-[#FEFEFD] leading-tight">
                {rule.title}
              </h3>

              {/* Description */}
              <p className="font-body text-sm text-[#FEFEFD]/60 leading-relaxed flex-1">
                {rule.description}
              </p>

              {/* Highlight pill */}
              <div className="inline-flex items-center gap-2 self-start">
                <div className="w-1.5 h-1.5 rounded-full bg-[#DCDC22]" />
                <span className="font-display text-xs text-[#DCDC22] tracking-wide">
                  {rule.highlight}
                </span>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#DCDC22] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
