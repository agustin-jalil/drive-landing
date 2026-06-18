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
