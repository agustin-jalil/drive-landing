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
