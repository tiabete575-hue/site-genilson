import { Phone, Instagram, MapPin, Clock, ShieldCheck, ArrowUp } from "lucide-react";
import { BASE_WHATSAPP_URL, INSTAGRAM_URL, FORMATTED_PHONE } from "../data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0b2434] text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0c8f94] via-[#09757a] to-[#07595c] flex items-center justify-center text-white font-bold text-lg shadow-sm border border-teal-400/30">
                MR
              </div>
              <div>
                <span className="font-display text-xl sm:text-2xl tracking-wider text-white">MARTINS RODRIGUES</span>
                <p className="text-[10px] sm:text-[11px] font-bold text-teal-400 uppercase">Pinturas e Soluções • Genilson</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Pintura predial em altura (rapel), pequenas reformas, montagem de móveis, elétrica e hidráulica com capricho, pontualidade e acabamento impecável no Distrito Federal.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BASE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp do Genilson"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#E1306C] text-white flex items-center justify-center transition-colors"
                aria-label="Instagram do Genilson"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-display text-lg tracking-wider text-white mb-4">
              NAVEGAÇÃO RÁPIDA
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#servicos" className="hover:text-teal-300 transition-colors">Serviços e Especialidades</a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-teal-300 transition-colors">Diferenciais e Garantia</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-teal-300 transition-colors">Galeria de Obras</a>
              </li>
              <li>
                <a href="#avaliacoes" className="hover:text-teal-300 transition-colors">Compromisso e Confiança</a>
              </li>
              <li>
                <a href="#regioes" className="hover:text-teal-300 transition-colors">Bairros Atendidos no DF</a>
              </li>
              <li>
                <a href="#duvidas" className="hover:text-teal-300 transition-colors">Dúvidas Frequentes (FAQ)</a>
              </li>
              <li>
                <a href="#orcamento" className="hover:text-teal-300 transition-colors">Pedir Orçamento Grátis</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Services Summary */}
          <div>
            <h4 className="font-display text-lg tracking-wider text-white mb-4">
              PRINCIPAIS SERVIÇOS
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>• Pintura Predial e Trabalho em Altura (Rapel)</li>
              <li>• Pequenos Reparos e Marido de Aluguel</li>
              <li>• Montagem e Fixação de Móveis</li>
              <li>• Hidráulica e Reparo sob Pias</li>
              <li>• Instalações Elétricas e Iluminação LED</li>
              <li>• Reformas de Banheiro e Cozinha</li>
              <li>• Pintura Residencial e Comercial</li>
            </ul>
          </div>

          {/* Col 4: Contact and Working Hours */}
          <div className="space-y-3">
            <h4 className="font-display text-lg tracking-wider text-white mb-4">
              ATENDIMENTO
            </h4>
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white">Horário Comercial:</div>
                <div>Segunda a Sábado, das 8h às 18h</div>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white">Local de Atuação:</div>
                <div>Brasília e Região (DF e entorno)</div>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <Phone className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white">WhatsApp Direto:</div>
                <a href={BASE_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-bold hover:underline">
                  {FORMATTED_PHONE}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Martins Rodrigues — Pinturas e Soluções (Genilson). Todos os direitos reservados. Brasília - DF.
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
