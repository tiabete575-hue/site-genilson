import { ShieldCheck, Clock, Award, Sparkles, CheckCircle2, HeartHandshake } from "lucide-react";

export default function Highlights() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Garantia e Responsabilidade",
      description: "Trabalho feito com rigor técnico. Qualquer eventual ajuste pós-serviço é atendido com prioridade e seriedade.",
      accent: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      icon: Clock,
      title: "Pontualidade e Rapidez",
      description: "Horário marcado respeitado. Atendimento ágil para resolver pequenos reparos do dia a dia sem dor de cabeça.",
      accent: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      icon: Sparkles,
      title: "Capricho e Limpeza",
      description: "Cuidado absoluto com o seu patrimônio: proteção de pisos e móveis durante o trabalho e limpeza completa ao finalizar.",
      accent: "text-teal-600",
      bg: "bg-teal-50"
    },
    {
      icon: Award,
      title: "Orçamento Transparente",
      description: "Sem surpresas ou taxas ocultas. Valor claro antes de iniciar qualquer serviço e opções práticas de pagamento via Pix.",
      accent: "text-amber-600",
      bg: "bg-amber-50"
    }
  ];

  return (
    <section id="diferenciais" className="py-14 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <HeartHandshake className="w-3.5 h-3.5 text-[#0c8f94]" /> Por que escolher o Genilson?
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#0b2434] tracking-tight">
            TRANQUILIDADE E QUALIDADE PARA A SUA CASA
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Compromisso genuíno em entregar o melhor resultado para cada cliente em Brasília.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:shadow-md hover:border-teal-200 transition-all duration-200 flex flex-col"
              >
                <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.accent} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed flex-grow">
                  {item.description}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Padrão Genilson de qualidade</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
