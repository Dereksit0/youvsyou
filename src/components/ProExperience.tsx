"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "21-4-0", label: "Récord Profesional" },
  { value: "1.88m", label: "Estatura" },
  { value: "Super Wélter", label: "Categoría" },
];

export default function ProExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  const handleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <section id="pro" className="relative py-20 bg-[#1F1F1D] overflow-hidden">
      {/* Section label */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-10"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#DCDC22]" />
            <span className="font-display text-xs tracking-[0.4em] text-[#DCDC22] uppercase">
              The Pro Experience
            </span>
          </div>
          <h2 className="font-display font-black text-[clamp(2.5rem,8vw,6rem)] uppercase leading-none text-[#FEFEFD]">
            Entrena con
            <br />
            <span className="text-[#DCDC22]">un Grande</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative w-full rounded-sm overflow-hidden sm:overflow-visible bg-[#111110] border border-[#DCDC22]/10 group"
        >
          {/* Video Container (16:9) */}
          <div className="relative w-full overflow-hidden aspect-video bg-[#111110]">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              loop
              muted
              playsInline
              autoPlay
              preload="metadata"
              onClick={handlePlayPause}
              style={{ cursor: "pointer" }}
            >
              <source src="/entrenador.mp4" type="video/mp4" />
            </video>

            {/* Gradient overlay - Only visible on desktop when text is absolute */}
            <div className="hidden sm:block absolute inset-0 video-overlay pointer-events-none z-10" />

            {/* Top label */}
            <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
              <span className="w-2 h-2 rounded-full bg-[#DCDC22] animate-pulse" />
              <span className="font-display text-[10px] sm:text-xs tracking-widest text-[#FEFEFD]/70 uppercase bg-[#1F1F1D]/60 px-2 py-1 rounded-sm">
                Edit Cinematográfico
              </span>
            </div>

            {/* Video controls */}
            <div className="absolute top-4 right-4 flex gap-2 z-20">
              <button
                onClick={handleMute}
                className="w-9 h-9 rounded-sm bg-[#1F1F1D]/70 backdrop-blur-sm border border-[#FEFEFD]/20 flex items-center justify-center hover:border-[#DCDC22] transition-colors"
                aria-label={muted ? "Activar sonido" : "Silenciar"}
              >
                {muted ? (
                  <svg className="w-4 h-4 text-[#FEFEFD]/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-[#DCDC22]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M12 6a7 7 0 010 12M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                )}
              </button>
            </div>
            
            {/* Yellow border accent */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#DCDC22] z-20" />
          </div>

          {/* Info Overlay — Moved outside for mobile, absolute for desktop */}
          <div className="relative sm:absolute sm:bottom-0 sm:left-0 sm:right-0 p-6 sm:p-8 sm:z-20 bg-[#1F1F1D] sm:bg-transparent">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              {/* Fighter info */}
              <div>
                <p className="font-display text-xs tracking-[0.4em] text-[#DCDC22] uppercase mb-1">
                  Coach Profesional
                </p>
                <h3 className="font-display font-black text-[clamp(1.8rem,5vw,3.5rem)] uppercase leading-none text-[#FEFEFD]">
                  Iván &ldquo;Terrible&rdquo; Montero
                </h3>
                <p className="font-body text-sm text-[#FEFEFD]/70 mt-2 max-w-md">
                  La técnica de un profesional a tu alcance. Entrena directamente con un boxeador de alto nivel.
                </p>
              </div>

              {/* Stats */}
              <div className="flex gap-6 sm:gap-8">
                {stats.map((s) => (
                  <div key={s.label} className="text-center sm:text-right">
                    <div className="font-display font-black text-xl sm:text-2xl text-[#DCDC22]">{s.value}</div>
                    <div className="font-body text-[10px] tracking-widest text-[#FEFEFD]/50 uppercase">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="font-display font-black text-[clamp(1.2rem,4vw,2rem)] text-[#FEFEFD]/30 uppercase tracking-wider">
            &ldquo;La mejor versión de ti mismo<br />
            <span className="text-[#DCDC22]/60">empieza aquí&rdquo;</span>
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}
