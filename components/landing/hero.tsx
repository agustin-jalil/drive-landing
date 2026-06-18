import { ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[#0e0c0a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(245,124,0,0.12),transparent)]" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 text-center pt-24 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#F57C00]/10 border border-[#F57C00]/25 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#F57C00] animate-pulse" />
          <span className="text-xs font-semibold text-[#F57C00] uppercase tracking-widest">
            Abierto hoy · 8:00 – 20:00
          </span>
        </div>

        {/* Headline — fluido entre móvil y desktop */}
        <h1 className="font-extrabold italic tracking-tight uppercase text-white leading-[0.92] mb-6">
          <span className="block text-[clamp(3.2rem,12vw,5.5rem)]">TU AUTO</span>
          <span className="block text-[clamp(3.2rem,12vw,5.5rem)] text-[#F57C00]">EN MARCHA</span>
          <span className="block text-[clamp(3.2rem,12vw,5.5rem)]">HOY.</span>
        </h1>

        <p className="font-serif italic text-lg sm:text-xl text-white/55 max-w-sm sm:max-w-md mx-auto mb-10 leading-relaxed">
          Cambio de aceite, filtros y mantenimiento express en Catamarca. Sin turno, sin esperas.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 px-0 sm:px-0">
          <a
            href="https://wa.me/5493834000000"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button size="lg" className="gap-2 w-full h-14 sm:h-12 text-base sm:text-sm">
              <Phone className="w-5 h-5" />
              Pedir turno por WhatsApp
            </Button>
          </a>
          <a href="#servicios" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="gap-2 w-full h-14 sm:h-12 text-base sm:text-sm">
              Ver servicios
              <ArrowRight className="w-4 h-4" />
            </Button>
          </a>
        </div>

        {/* Stats */}
        <div className="mt-14 flex items-center justify-center gap-10 sm:gap-14">
          {[
            { value: "+2000", label: "Vehículos" },
            { value: "30'",   label: "Express"   },
            { value: "5★",    label: "Valoración" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-extrabold italic text-2xl sm:text-2xl text-[#F57C00]">{s.value}</p>
              <p className="text-xs text-white/35 font-medium mt-1 uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 40L1440 40L1440 15C1200 40 960 0 720 15C480 30 240 0 0 15L0 40Z" fill="#0e0c0a" />
        </svg>
      </div>
    </section>
  )
}
