import { MapPin, Navigation, CheckCircle2, Phone } from "lucide-react";
import { COVERAGE_AREAS, BASE_WHATSAPP_URL } from "../data";

export default function CoverageSection() {
  return (
    <section id="regioes" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl bg-gradient-to-br from-[#0b2434] via-[#0e364e] to-[#07595c] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
          
          {/* Background Map Graphic Accents */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-teal-300 text-xs font-bold uppercase tracking-wider">
                <Navigation className="w-3.5 h-3.5" /> Cobertura Geográfica
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                ATENDIMENTO EM TODA BRASÍLIA E DISTRITO FEDERAL
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Deslocamento rápido para atender condomínios, casas e estabelecimentos comerciais nas principais regiões administrativas e entorno do DF.
              </p>
              
              <div className="pt-2">
                <a
                  href={BASE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md transition-all"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  Consultar disponibilidade no meu bairro
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-4 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> Bairros e Regiões mais frequentes:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {COVERAGE_AREAS.map((area, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 p-2 rounded-lg bg-white/5 hover:bg-white/15 transition-colors text-xs font-medium text-slate-100"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                      <span className="truncate">{area}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 text-center text-xs text-slate-300">
                  Não viu seu setor na lista? Entre em contato e consulte o deslocamento.
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
