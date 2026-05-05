"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

/*
  Replace each src with your real community photo paths.
  Drop images in /public/community/ and update the src values.
  Placeholders render as styled color blocks.
*/
const photos = [
  { src: "/comunidad1.jpg", alt: "Entrenamiento en el ring", span: "col-span-2 row-span-2" },
  { src: "/comunidad2.jpg", alt: "Clase de box", span: "" },
  { src: "/comunidad3.jpg", alt: "Técnica de guantes", span: "" },
  { src: "/comunidad4.jpg", alt: "Sesión funcional", span: "" },
  { src: "/comunidad5.jpg", alt: "Comunidad YouVsYou", span: "col-span-2" },
  { src: "/comunidad6.jpg", alt: "Trabajo en saco", span: "" },
  { src: "/comunidad7.jpg", alt: "Sparring session", span: "" },
  { src: "/comunidad8.jpg", alt: "Team training", span: "col-span-2" },
];

const placeholderColors = [
  "from-[#2a2a1a] to-[#1a1a10]",
  "from-[#1e2a1a] to-[#141a10]",
  "from-[#2a1a1a] to-[#1a1010]",
  "from-[#1a2a2a] to-[#101a1a]",
  "from-[#2a2820] to-[#1a180e]",
  "from-[#201a2a] to-[#10101a]",
  "from-[#2a2020] to-[#1a1010]",
  "from-[#202a20] to-[#101a10]",
];

function PhotoCard({ src, alt, span, index }: { src: string; alt: string; span: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
      className={`relative overflow-hidden rounded-sm bg-[#111110] group ${span}`}
      style={{ minHeight: "160px" }}
    >
      {/* Placeholder background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${placeholderColors[index % placeholderColors.length]}`} />

      {/* Placeholder icon */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-30">
        <svg className="w-8 h-8 text-[#DCDC22]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className="font-display text-[9px] tracking-[0.3em] text-[#DCDC22] uppercase">{alt}</span>
      </div>

      {/* Real image (lazy loaded, replaces placeholder when image exists) */}
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-700"
        loading="lazy"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-[#DCDC22]/0 group-hover:bg-[#DCDC22]/10 transition-colors duration-300" />
      <div className="absolute inset-0 border border-transparent group-hover:border-[#DCDC22]/30 rounded-sm transition-colors duration-300" />
    </motion.div>
  );
}

export default function ComunidadSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="comunidad" className="relative py-20 bg-[#171715] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#DCDC22]" />
            <span className="font-display text-xs tracking-[0.4em] text-[#DCDC22] uppercase">Familia</span>
            <div className="w-12 h-0.5 bg-[#DCDC22]" />
          </div>
          <h2 className="font-display font-black text-[clamp(2.5rem,8vw,6rem)] uppercase leading-none text-[#FEFEFD]">
            Comunidad<br /><span className="text-[#DCDC22]">YouVsYou</span>
          </h2>
          <p className="font-body text-[#FEFEFD]/50 text-sm mt-4 max-w-lg mx-auto leading-relaxed">
            Más que un gimnasio — una familia que se forja en el ring. Aquí celebramos cada progreso, cada round, cada versión mejorada de ti.
          </p>
        </motion.div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-3">
          {photos.map((photo, i) => (
            <PhotoCard key={photo.src} {...photo} index={i} />
          ))}
        </div>

        {/* Bottom tag */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <span className="font-display text-xs tracking-[0.4em] text-[#FEFEFD]/20 uppercase">
            @youvsyou.boxing — Plaza Cumbres, Cholula
          </span>
        </motion.div>
      </div>
    </section>
  );
}
