"use client"
import { useEffect, useRef } from "react"
import { User, Car, Clock, Star, LogIn, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProfileSheetProps {
  open: boolean
  onClose: () => void
}

const mockUser = {
  nombre: "Carlos Rodríguez",
  email: "carlos@example.com",
  vehiculo: "Toyota Hilux 2020",
  patente: "AB 123 CD",
  ultimoServicio: "15 May 2025",
  proximoServicio: "15 Nov 2025",
  rating: 5,
}

export function ProfileSheet({ open, onClose }: ProfileSheetProps) {
  const ref = useRef<HTMLDivElement>(null)

  // Cerrar con Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    if (open) document.addEventListener("keydown", handler)
    return () => document.removeEventListener("keydown", handler)
  }, [open, onClose])

  // Bloquear scroll del body cuando está abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  if (!open) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* 
        Mobile: bottom sheet (bottom-0, rounded-t-2xl, max-h-[88vh])
        Desktop: modal centrado (inset-auto, top-1/2, left-1/2, -translate-x/y, rounded-2xl, max-w-sm)
      */}
      <div
        ref={ref}
        className={[
          "fixed z-50 bg-[#1a1410] border border-white/10 flex flex-col",
          // Mobile
          "bottom-0 left-0 right-0 rounded-t-2xl max-h-[88vh]",
          // Desktop override
          "md:bottom-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2",
          "md:right-auto md:rounded-2xl md:w-full md:max-w-sm md:max-h-[90vh] md:shadow-2xl md:shadow-black/50",
        ].join(" ")}
      >
        {/* Handle — solo mobile */}
        <div className="flex justify-center pt-3 pb-0 md:hidden">
          <div className="w-8 h-1 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
          <h2 className="font-extrabold italic uppercase tracking-wider text-white text-base">
            Mi Perfil
          </h2>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-3.5 h-3.5 text-white/60" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 pb-6">
          {/* Avatar */}
          <div className="flex items-center gap-4 py-5 border-b border-white/8">
            <div className="w-14 h-14 rounded-full bg-[#F57C00]/20 border-2 border-[#F57C00]/40 flex items-center justify-center flex-shrink-0">
              <User className="w-7 h-7 text-[#F57C00]" />
            </div>
            <div>
              <p className="font-bold text-white text-sm">{mockUser.nombre}</p>
              <p className="text-xs text-white/40 mt-0.5">{mockUser.email}</p>
              <div className="flex items-center gap-0.5 mt-1.5">
                {Array.from({ length: mockUser.rating }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-[#F57C00] text-[#F57C00]" />
                ))}
              </div>
            </div>
          </div>

          {/* Vehículo */}
          <div className="py-4 border-b border-white/8">
            <p className="text-[10px] font-semibold text-white/35 uppercase tracking-widest mb-2.5">Vehículo</p>
            <div className="bg-white/5 rounded-xl p-3.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#F57C00]/20 flex items-center justify-center flex-shrink-0">
                <Car className="w-4 h-4 text-[#F57C00]" />
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{mockUser.vehiculo}</p>
                <p className="text-xs text-white/40">{mockUser.patente}</p>
              </div>
            </div>
          </div>

          {/* Servicios */}
          <div className="py-4 space-y-2">
            <p className="text-[10px] font-semibold text-white/35 uppercase tracking-widest mb-2.5">Servicios</p>
            <div className="bg-white/5 rounded-xl p-3.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#6B8E23]/20 flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-[#6B8E23]" />
              </div>
              <div>
                <p className="text-[10px] text-white/35 uppercase tracking-wide">Último</p>
                <p className="font-medium text-white text-sm">{mockUser.ultimoServicio}</p>
              </div>
            </div>
            <div className="bg-[#F57C00]/10 border border-[#F57C00]/25 rounded-xl p-3.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#F57C00]/20 flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-[#F57C00]" />
              </div>
              <div>
                <p className="text-[10px] text-[#F57C00]/60 uppercase tracking-wide">Próximo</p>
                <p className="font-medium text-white text-sm">{mockUser.proximoServicio}</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <Button variant="outline" className="w-full gap-2 mt-1" size="sm">
            <LogIn className="w-3.5 h-3.5" />
            Iniciar sesión
          </Button>
        </div>
      </div>
    </>
  )
}
