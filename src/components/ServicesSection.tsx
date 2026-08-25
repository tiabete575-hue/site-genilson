import { useState } from "react";
import { 
  Wrench, 
  Hammer, 
  Zap, 
  Droplets, 
  Paintbrush, 
  Layers, 
  PackageCheck, 
  ArrowRight, 
  Check,
  MessageSquare
} from "lucide-react";
import { SERVICES, BASE_WHATSAPP_URL, WHATSAPP_NUMBER } from "../data";

const iconMap: Record<string, typeof Wrench> = {
  Wrench,
  Hammer,
  Zap,
  Droplets,
  Paintbrush,
  Layers,
  PackageCheck
};

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleServiceInquiry = (serviceTitle: string) => {
    const text = `Olá Genilson! Gostaria de um orçamento para o serviço de: ${serviceTitle}.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.location.href = url;
  };

  return (
    <section id="servicos" className="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-teal-100/70 text-[#07595c] text-xs font-bold uppercase tracking-wider mb-2">
              Especialidades e Soluções
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0b2434] tracking-tight">
              SERVIÇOS DE MANUTENÇÃO E REFORMAS
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Tudo o que sua residência ou comércio precisa em um só lugar, executado com ferramentas profissionais e capricho.
            </p>
          </div>

          <a
            id="all-services-whatsapp-btn"
            href={BASE_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-xl bg-[#0c8f94] hover:bg-[#09757a] text-white text-sm font-semibold shadow-xs hover:shadow transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            Consulte outro serviço
          </a>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const IconComponent = iconMap[service.icon] || Wrench;
            const isHighlighted = selectedService === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setSelectedService(service.id)}
                onMouseLeave={() => setSelectedService(null)}
                className={`group relative rounded-2xl bg-white p-7 border transition-all duration-200 flex flex-col justify-between ${
                  isHighlighted
                    ? "border-[#0c8f94] shadow-lg -translate-y-1"
                    : "border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-md"
                }`}
              >
                <div>
                  {/* Icon Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 text-[#0c8f94] flex items-center justify-center p-3 group-hover:bg-[#0c8f94] group-hover:text-white transition-colors duration-200">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 group-hover:text-[#0c8f94] transition-colors">
                      DF e Região
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display text-2xl tracking-wide text-slate-900 mb-2.5 group-hover:text-[#0c8f94] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {service.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                      >
                        <Check className="w-3 h-3 text-emerald-600" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Action Button */}
                <button
                  type="button"
                  onClick={() => handleServiceInquiry(service.title)}
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-[#0c8f94] hover:text-white hover:border-[#0c8f94] transition-all flex items-center justify-center gap-2 group/btn cursor-pointer"
                >
                  <span>Pedir orçamento deste serviço</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover/btn:text-white group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}

          {/* Custom Need Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0b2434] to-[#123e59] text-white p-7 flex flex-col justify-between shadow-md">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/10 text-teal-300 flex items-center justify-center mb-5">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl tracking-wide text-white mb-2.5">
                NÃO ENCONTROU O QUE PRECISA?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Realizo diversos outros tipos de manutenções, fixações, instalações especiais e serviços sob medida para sua residência ou empresa.
              </p>
            </div>

            <a
              href={BASE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm text-center flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              Falar direto com o Genilson
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
