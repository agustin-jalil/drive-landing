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
