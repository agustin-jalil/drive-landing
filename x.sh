#!/bin/bash
# ─────────────────────────────────────────────────────────────
# DRIVE Landing — Fix mobile/tablet UI
# Mejora tamaños, espaciados y legibilidad en pantallas chicas
# ─────────────────────────────────────────────────────────────

set -e

# ── hero.tsx ──────────────────────────────────────────────────
cat > components/landing/hero.tsx << 'EOF'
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
EOF

# ── navbar.tsx ─────────────────────────────────────────────────
cat > components/landing/navbar.tsx << 'EOF'
"use client"
import { useState, useEffect } from "react"
import { Wrench, Menu, X, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { ProfileSheet } from "./profile-sheet"

const links = [
  { label: "Servicios",        href: "#servicios" },
  { label: "Por qué elegirnos", href: "#features"  },
  { label: "Opiniones",        href: "#reviews"   },
  { label: "Contacto",         href: "#cta"       },
]

export function Navbar() {
  const [scrolled, setScrolled]       = useState(false)
  const [menuOpen, setMenuOpen]       = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", h)
    return () => window.removeEventListener("scroll", h)
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-[#0e0c0a]/95 backdrop-blur-md border-b border-white/8 shadow-lg"
            : "bg-transparent",
        )}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#F57C00] flex items-center justify-center shadow-md shadow-[#F57C00]/25 transition-transform group-hover:scale-105">
              <Wrench className="w-4.5 h-4.5 text-white" />
            </div>
            <div className="leading-none">
              <p className="font-extrabold italic tracking-wider uppercase text-white text-lg leading-none">DRIVE</p>
              <p className="font-serif italic text-[#F57C00] text-[10px] tracking-wide leading-none mt-0.5">Lubricentro</p>
            </div>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 text-sm font-medium text-white/60 hover:text-[#F57C00] transition-colors rounded-lg hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Avatar + hamburguesa */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setProfileOpen(true)}
              className="w-9 h-9 rounded-full bg-[#F57C00]/15 border border-[#F57C00]/30 flex items-center justify-center hover:bg-[#F57C00]/25 transition-colors"
              aria-label="Perfil"
            >
              <User className="w-4 h-4 text-[#F57C00]" />
            </button>
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center text-white/60 hover:text-white"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menú"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu desplegable */}
        {menuOpen && (
          <div className="md:hidden bg-[#0e0c0a]/98 border-t border-white/8 px-5 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center px-3 py-3.5 text-base font-medium text-white/70 hover:text-[#F57C00] rounded-xl transition-colors border-b border-white/5 last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <ProfileSheet open={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  )
}
EOF

# ── servicios.tsx ──────────────────────────────────────────────
cat > components/landing/servicios.tsx << 'EOF'
import { Droplets, Filter, Disc, Wind, Zap, Gauge } from "lucide-react"

const servicios = [
  { icon: Droplets, titulo: "Cambio de aceite",   desc: "Sintéticos y semisintéticos de las principales marcas. Con revisión general incluida.", badge: "Popular" },
  { icon: Filter,   titulo: "Filtros",             desc: "Aceite, aire, combustible y habitáculo. Reemplazamos todas las marcas." },
  { icon: Disc,     titulo: "Frenos",              desc: "Pastillas, discos y líquido. Diagnóstico gratuito con cualquier servicio." },
  { icon: Wind,     titulo: "Aire acondicionado",  desc: "Carga de gas, limpieza de filtro y revisión de compresor." },
  { icon: Zap,      titulo: "Electricidad",        desc: "Batería, alternador y diagnóstico. Scanner disponible en el local." },
  { icon: Gauge,    titulo: "Revisión general",    desc: "Chequeo de 30 puntos críticos de tu vehículo. Sin costo adicional." },
]

export function Servicios() {
  return (
    <section id="servicios" className="py-20 sm:py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-[#F57C00] uppercase tracking-widest mb-3">Lo que hacemos</p>
          <h2 className="font-extrabold italic uppercase text-4xl sm:text-4xl text-white">
            Servicios <span className="text-[#F57C00]">express</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {servicios.map((s) => (
            <div
              key={s.titulo}
              className="group relative bg-[#161210] border border-white/6 rounded-2xl p-6 hover:border-[#F57C00]/30 transition-all duration-300"
            >
              {s.badge && (
                <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-widest bg-[#F57C00]/15 text-[#F57C00] border border-[#F57C00]/25 rounded-full px-2.5 py-0.5">
                  {s.badge}
                </span>
              )}
              <div className="w-11 h-11 rounded-xl bg-[#F57C00]/12 border border-[#F57C00]/15 flex items-center justify-center mb-4 group-hover:bg-[#F57C00]/20 transition-colors">
                <s.icon className="w-5 h-5 text-[#F57C00]" />
              </div>
              <h3 className="font-bold text-white text-base mb-2">{s.titulo}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
EOF

# ── features.tsx ───────────────────────────────────────────────
cat > components/landing/features.tsx << 'EOF'
import { Clock, ShieldCheck, Wrench, MapPin } from "lucide-react"

const features = [
  { icon: Clock,       titulo: "Servicio en 30 minutos",   desc: "Sin citas para servicios comunes. Llegás, esperás poco y te vas listo." },
  { icon: ShieldCheck, titulo: "Garantía en cada trabajo", desc: "Si algo falla, lo resolvemos sin costo adicional." },
  { icon: Wrench,      titulo: "Mecánicos certificados",   desc: "+10 años de experiencia con herramientas de diagnóstico modernas." },
  { icon: MapPin,      titulo: "Centro de Catamarca",      desc: "Fácil acceso y estacionamiento disponible para tu comodidad." },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#0c0a09]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-[#F57C00] uppercase tracking-widest mb-3">Por qué elegirnos</p>
          <h2 className="font-extrabold italic uppercase text-4xl sm:text-4xl text-white">
            La diferencia <span className="text-[#F57C00]">DRIVE</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((f, i) => (
            <div
              key={f.titulo}
              className="flex gap-5 bg-[#161210] border border-white/6 rounded-2xl p-6 hover:border-[#F57C00]/25 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F57C00]/12 border border-[#F57C00]/15 flex items-center justify-center flex-shrink-0">
                <f.icon className="w-5 h-5 text-[#F57C00]" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold text-[#F57C00]/40 tabular-nums">0{i + 1}</span>
                  <h3 className="font-bold text-white text-base">{f.titulo}</h3>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
EOF

# ── reviews.tsx ────────────────────────────────────────────────
cat > components/landing/reviews.tsx << 'EOF'
import { Star } from "lucide-react"

const reviews = [
  { nombre: "María González",  vehiculo: "VW Polo",       texto: "Fui sin turno y me atendieron en 20 minutos. Muy rápidos y precio justo." },
  { nombre: "Jorge Pérez",     vehiculo: "Ford Ranger",    texto: "Me explicaron todo y me avisaron de un problema en frenos antes de que fuera grave." },
  { nombre: "Lucía Martínez",  vehiculo: "Fiat Cronos",    texto: "Vine por el filtro y aproveché la revisión general. Muy profesionales." },
  { nombre: "Pablo Rodríguez", vehiculo: "Toyota Corolla", texto: "3 años viniendo y nunca un problema. Precio justo y trabajo garantizado." },
  { nombre: "Ana Villanueva",  vehiculo: "Renault Duster", texto: "Me hicieron el diagnóstico de AC gratis. La carga de gas quedó perfecta." },
  { nombre: "Martín Soria",    vehiculo: "Peugeot 208",    texto: "Rápidos y honestos. Pastillas de freno en 45 minutos." },
]

export function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-[#F57C00] uppercase tracking-widest mb-3">Clientes</p>
          <h2 className="font-extrabold italic uppercase text-4xl sm:text-4xl text-white">
            +2000 autos <span className="text-[#F57C00]">no mienten</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((r) => (
            <div
              key={r.nombre}
              className="bg-[#161210] border border-white/6 rounded-2xl p-6 flex flex-col gap-4 hover:border-[#F57C00]/20 transition-colors"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F57C00] text-[#F57C00]" />
                ))}
              </div>
              <p className="text-sm text-white/65 leading-relaxed flex-1">"{r.texto}"</p>
              <div className="flex items-center gap-3 pt-3 border-t border-white/6">
                <div className="w-9 h-9 rounded-full bg-[#F57C00]/15 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-[#F57C00]">
                    {r.nombre.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{r.nombre}</p>
                  <p className="text-xs text-white/35">{r.vehiculo}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
EOF

# ── cta.tsx ────────────────────────────────────────────────────
cat > components/landing/cta.tsx << 'EOF'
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
EOF

# ── footer.tsx ─────────────────────────────────────────────────
cat > components/landing/footer.tsx << 'EOF'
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
EOF

echo ""
echo "✅ Mobile/tablet fix aplicado:"
echo "   • Headline con clamp() fluido (no se corta ni queda chico)"
echo "   • Botones h-14 en mobile, h-12 en desktop (más fáciles de tocar)"
echo "   • Navbar con menu items más altos (py-3.5) y borde separador"
echo "   • Cards con p-6 y texto text-sm/base en todas las secciones"
echo "   • px-5 en mobile, px-8 en tablet/desktop (no pega contra el borde)"
echo "   • Grids: 1 col mobile → 2 col tablet → 3 col desktop"
echo ""
echo "🚀 pnpm dev"