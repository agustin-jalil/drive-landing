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
