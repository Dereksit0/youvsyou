
const WA_URL =
  "https://wa.me/522226776319?text=%C2%A1Hola%20You%20vs%20You!%20Quiero%20agendar%20mi%20primera%20clase%20de%20box%20con%20el%20Pro%20Iv%C3%A1n%20Montero.";

export default function Footer() {
  return (
    <footer className="bg-[#111110] border-t border-[#DCDC22]/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="text-center sm:text-left">
            <img
              src="/logo.png"
              alt="YOUVSYOU Logo"
              className="h-14 w-auto object-contain mb-2 mx-auto sm:mx-0"
            />
            <p className="font-body text-[10px] tracking-[0.3em] text-[#FEFEFD]/30 uppercase mt-1">
              Boxing Lifestyle Studio
            </p>
            <p className="font-body text-xs text-[#FEFEFD]/30 mt-1">
              Plaza Cumbres · Cholula, Puebla
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {[
              { label: "Inicio", href: "#hero" },
              { label: "El Pro", href: "#pro" },
              { label: "Horarios", href: "#horarios" },
              { label: "Comunidad", href: "#comunidad" },
              { label: "Ubicación", href: "#ubicacion" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-display text-xs tracking-widest text-[#FEFEFD]/40 hover:text-[#DCDC22] transition-colors uppercase"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display font-black text-xs tracking-[0.15em] uppercase bg-[#DCDC22] text-[#1F1F1D] px-6 py-3 rounded-sm hover:bg-[#FEFEFD] transition-colors whitespace-nowrap"
          >
            Reservar Clase
          </a>
        </div>

        <div className="mt-10 pt-6 border-t border-[#FEFEFD]/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="font-body text-[10px] tracking-widest text-[#FEFEFD]/20 uppercase">
            © 2025 You vs You Boxing Lifestyle Studio — Todos los derechos reservados
          </p>
          <p className="font-display text-[10px] tracking-[0.2em] text-[#DCDC22]/30 uppercase">
            The only competition is you
          </p>
        </div>
      </div>
    </footer>
  );
}
