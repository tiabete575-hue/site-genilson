import { BadgeCheck, Instagram, MessageSquare, ShieldCheck, UserRound, Wrench } from "lucide-react";
import { BASE_WHATSAPP_URL, INSTAGRAM_URL } from "../data";

const TRUST_POINTS = [
  {
    icon: UserRound,
    title: "Contato direto com o profissional",
    description: "Você conversa com o próprio Genilson do orçamento até a entrega, sem intermediários."
  },
  {
    icon: Wrench,
    title: "Solução completa em uma visita",
    description: "Experiência em diferentes tipos de reparo para resolver mais tarefas com praticidade."
  },
  {
    icon: ShieldCheck,
    title: "Compromisso após o serviço",
    description: "Orientação clara, cuidado com o ambiente e suporte caso seja necessário algum ajuste."
  }
];

export default function GoogleReviewsSection() {
  return (
    <section id="avaliacoes" className="py-16 md:py-20 bg-[#0b2434] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-200">
              <BadgeCheck className="w-4 h-4" /> Confiança sem promessas vazias
            </div>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 leading-tight">
              UM PROFISSIONAL PRESENTE DO PRIMEIRO CONTATO À ENTREGA
            </h2>
            <p className="text-slate-300 mt-4 leading-relaxed">
              Atendimento próximo, orçamento combinado antes do início e comunicação simples pelo WhatsApp. Veja os trabalhos e fale diretamente com o Genilson.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-7">
              <a href={BASE_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold shadow-lg transition-colors">
                <MessageSquare className="w-5 h-5 fill-current" /> Pedir orçamento
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold transition-colors">
                <Instagram className="w-5 h-5" /> Ver Instagram
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {TRUST_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <article key={point.title} className="rounded-2xl bg-white/[0.07] border border-white/10 p-6 backdrop-blur-sm">
                  <div className="w-11 h-11 rounded-xl bg-teal-400/15 text-teal-300 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white leading-snug">{point.title}</h3>
                  <p className="text-sm text-slate-300 mt-3 leading-relaxed">{point.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
