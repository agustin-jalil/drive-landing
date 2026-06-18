import { Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section id="cta" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#0c0a09]">
      <div className="max-w-3xl mx-auto">
        <div className="relative bg-[#161210] border border-[#F57C00]/15 rounded-2xl p-8 sm:p-12 overflow-hidden text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(245,124,0,0.06),transparent)] pointer-events-none" />
          <div className="relative z-10">
            <p className="text-xs font-semibold text-[#F57C00] uppercase tracking-widest mb-3">¿Listo?</p>
            <h2 className="font-extrabold italic uppercase text-4xl sm:text-4xl text-white leading-tight mb-4">
              Tu auto te lo<br />
              <span className="text-[#F57C00]">agradece hoy.</span>
            </h2>
            <p className="font-serif italic text-white/45 text-lg max-w-sm mx-auto mb-8 leading-relaxed">
              Sin turno, sin demoras. Pasate directo o escribinos.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mb-8">
              <a href="https://wa.me/5493834000000" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button size="lg" className="gap-2 w-full h-14 sm:h-12 text-base sm:text-sm">
                  <Phone className="w-5 h-5" />
                  WhatsApp
                </Button>
              </a>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="gap-2 w-full h-14 sm:h-12 text-base sm:text-sm">
                  <MapPin className="w-5 h-5" />
                  Ver en el mapa
                </Button>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-sm text-white/35">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F57C00]/50" />
                <span>Lun – Vie 8:00 – 20:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F57C00]/50" />
                <span>Sáb 8:00 – 14:00</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F57C00]/50" />
                <span>Catamarca Capital</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
