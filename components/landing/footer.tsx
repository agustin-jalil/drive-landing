import { Wrench, Phone, MapPin } from "lucide-react"

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/6 bg-[#0a0807] px-5 sm:px-8 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#F57C00] flex items-center justify-center">
                <Wrench className="w-4.5 h-4.5 text-white" />
              </div>
              <div>
                <p className="font-extrabold italic tracking-wider uppercase text-white text-lg leading-none">DRIVE</p>
                <p className="font-serif italic text-[#F57C00] text-[10px] tracking-wide leading-none mt-0.5">Lubricentro</p>
              </div>
            </div>
            <p className="text-sm text-white/40 leading-relaxed">
              Tu lubricentro de confianza en Catamarca. Rápido, garantizado y sin sorpresas.
            </p>
          </div>

          {/* Servicios */}
          <div>
            <p className="text-xs font-semibold text-white/35 uppercase tracking-widest mb-4">Servicios</p>
            <ul className="space-y-2 text-sm text-white/50">
              {["Cambio de aceite", "Filtros", "Frenos", "Aire acondicionado", "Diagnóstico"].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <p className="text-xs font-semibold text-white/35 uppercase tracking-widest mb-4">Contacto</p>
            <div className="space-y-3">
              <a href="https://wa.me/5493834000000"
                className="flex items-center gap-2 text-sm text-white/50 hover:text-[#F57C00] transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0" />
                383 400-0000
              </a>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                Catamarca Capital
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <a href="#" className="w-8 h-8 rounded-lg bg-white/6 flex items-center justify-center hover:bg-[#F57C00]/20 transition-colors group">
                  <IconInstagram className="w-4 h-4 text-white/40 group-hover:text-[#F57C00] transition-colors" />
                </a>
                <a href="#" className="w-8 h-8 rounded-lg bg-white/6 flex items-center justify-center hover:bg-[#F57C00]/20 transition-colors group">
                  <IconFacebook className="w-4 h-4 text-white/40 group-hover:text-[#F57C00] transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/20">
          <p>© {new Date().getFullYear()} DRIVE Lubricentro. Todos los derechos reservados.</p>
          <p className="font-serif italic text-[#F57C00]/35">Café & Lubricentro</p>
        </div>
      </div>
    </footer>
  )
}
