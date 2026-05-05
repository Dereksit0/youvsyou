"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";

interface ReelProps {
  src: string;
  label: string;
  activeId: string | null;
  id: string;
  onActivate: (id: string) => void;
}

function Reel({ src, label, activeId, id, onActivate }: ReelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const isMuted = activeId !== id;

  const handlePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  const handleMuteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMuted) {
      onActivate(id);
    } else {
      onActivate("");
    }
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  };

  // Keep video mute in sync
  if (videoRef.current) {
    videoRef.current.muted = isMuted;
  }

  return (
    <div
      className="relative overflow-hidden rounded-sm bg-[#111110] border border-[#DCDC22]/10 group cursor-pointer"
      style={{ aspectRatio: "9/16" }}
      onClick={handlePlay}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        loop
        muted
        playsInline
        autoPlay
        preload="metadata"
      >
        <source src={src} type="video/mp4" />
      </video>


      {/* Gradient overlay */}
      <div className="absolute inset-0 video-overlay pointer-events-none" />

      {/* Play/pause overlay */}
      {!playing && (
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="w-14 h-14 rounded-full border-2 border-[#DCDC22] flex items-center justify-center bg-[#1F1F1D]/60">
            <svg className="w-6 h-6 text-[#DCDC22] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Bottom label */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex items-center justify-between">
          <span className="font-display text-xs tracking-widest text-[#FEFEFD]/70 uppercase">{label}</span>
          <button
            onClick={handleMuteToggle}
            className={`w-9 h-9 rounded-sm border flex items-center justify-center backdrop-blur-sm transition-all duration-200 ${
              !isMuted
                ? "bg-[#DCDC22] border-[#DCDC22] text-[#1F1F1D]"
                : "bg-[#1F1F1D]/70 border-[#FEFEFD]/20 text-[#FEFEFD]/70 hover:border-[#DCDC22] hover:text-[#DCDC22]"
            }`}
            aria-label={isMuted ? "Activar sonido" : "Silenciar"}
          >
            {isMuted ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M12 6a7 7 0 010 12M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Active sound indicator */}
      {!isMuted && (
        <div className="absolute top-3 right-3 flex gap-0.5 items-end h-5">
          {[1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              className="w-1 bg-[#DCDC22] rounded-full"
              animate={{ height: ["30%", "100%", "50%", "80%", "30%"] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.1, ease: "easeInOut" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const reels = [
  { id: "reel-1", src: "/video1.mp4", label: "El ring en acción" },
  { id: "reel-2", src: "/video2.mp4", label: "Training session" },
  { id: "reel-3", src: "/video3.mp4", label: "Community vibes" },
];

export default function ReelsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  const handleActivate = useCallback((id: string) => {
    setActiveAudioId(id || null);
  }, []);

  return (
    <section id="conocenos" className="relative py-20 bg-[#1F1F1D] overflow-hidden">
      <div className="absolute inset-0 stripe-accent opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#DCDC22]" />
            <span className="font-display text-xs tracking-[0.4em] text-[#DCDC22] uppercase">Conócenos</span>
            <div className="w-12 h-0.5 bg-[#DCDC22]" />
          </div>
          <h2 className="font-display font-black text-[clamp(2.5rem,8vw,6rem)] uppercase leading-none text-[#FEFEFD]">
            El Ritmo<br /><span className="text-[#DCDC22]">del Ring</span>
          </h2>
          <p className="font-body text-[#FEFEFD]/50 text-sm tracking-widest uppercase mt-4">
            Toca el ícono de sonido para escuchar — solo uno a la vez
          </p>
        </motion.div>

        {/* Reels Carousel / Grid */}
        <div className="relative group/carousel">
          {/* Navigation Buttons (Mobile Only) */}
          <div className="flex sm:hidden absolute top-1/2 -translate-y-1/2 left-2 right-2 justify-between z-30 pointer-events-none">
            <button
              onClick={scrollLeft}
              className="w-10 h-10 rounded-full bg-[#1F1F1D]/80 border border-[#DCDC22]/30 flex items-center justify-center text-[#DCDC22] pointer-events-auto backdrop-blur-sm shadow-lg active:scale-95 transition-transform"
              aria-label="Anterior video"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollRight}
              className="w-10 h-10 rounded-full bg-[#1F1F1D]/80 border border-[#DCDC22]/30 flex items-center justify-center text-[#DCDC22] pointer-events-auto backdrop-blur-sm shadow-lg active:scale-95 transition-transform"
              aria-label="Siguiente video"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div 
            ref={scrollRef}
            className="flex sm:grid sm:grid-cols-3 overflow-x-auto sm:overflow-x-visible snap-x snap-mandatory gap-4 sm:gap-6 no-scrollbar pb-4 sm:pb-0 scroll-smooth"
          >
            {reels.map((reel, i) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 * i }}
                className="min-w-[85vw] sm:min-w-0 snap-center"
              >
                <Reel
                  {...reel}
                  activeId={activeAudioId}
                  onActivate={handleActivate}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
