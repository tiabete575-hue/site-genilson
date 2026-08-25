import { Shield, Clock, ThumbsUp, ArrowRight, MessageSquare, CheckCircle, MapPin } from "lucide-react";
import { BASE_WHATSAPP_URL, HERO_IMAGE, FORMATTED_PHONE } from "../data";

export default function Hero() {
  return (
    <section id="hero-section" className="relative bg-gradient-to-br from-white via-slate-50 to-teal-50/70 pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden border-b border-slate-200/70">
      {/* Subtle geometric background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#0c8f94_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.07] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Copywriting & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-[#09757a] text-xs sm:text-sm font-semibold shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-[#0c8f94] animate-ping" />
              <MapPin className="w-4 h-4 text-[#0c8f94]" />
              <span>Martins Rodrigues • Brasília e todo o DF</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#0b2434] tracking-tight leading-[1.05]">
                MARIDO DE ALUGUEL EM BRASÍLIA <span className="text-[#0c8f94]">QUE RESOLVE DE VERDADE</span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl">
                Pequenos reparos, montagem de móveis, hidráulica, elétrica, reformas e pintura predial em altura. 
                Fale direto com o <strong className="text-slate-900 font-bold">Genilson</strong> e receba um orçamento claro para o seu serviço no DF.
              </p>
            </div>

            {/* Checklist items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Orçamento rápido pelo WhatsApp</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Garantia em todos os serviços</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Pontualidade e limpeza no local</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Experiência prática em reformas</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-3">
              <a
                id="hero-cta-whatsapp"
                href={BASE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-base font-bold shadow-md hover:shadow-lg transition-all active:scale-[0.99] group"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>Chamar no WhatsApp <span className="hidden sm:inline">({FORMATTED_PHONE})</span></span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                id="hero-cta-form"
                href="#orcamento"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-base font-semibold shadow-xs hover:border-slate-400 transition-all"
              >
                Preencher Formulário
              </a>
            </div>

            {/* Guarantee Pill */}
            <div className="pt-2 flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#0c8f94]" /> 100% Seguro e Transparente
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <ThumbsUp className="w-4 h-4 text-[#0c8f94]" /> Satisfação Garantida
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0c8f94]" /> Atendimento Rápido
              </span>
            </div>

          </div>

          {/* Right Column: Hero Image with High LCP Priority & Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative glow */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#0c8f94]/20 via-teal-100/30 to-amber-100/20 blur-lg -z-10" />

              {/* Main Image Frame */}
              <div className="group overflow-hidden rounded-[1.75rem] border-4 border-white shadow-2xl bg-slate-200">
                <img
                  id="hero-main-image"
                  src={HERO_IMAGE}
                  alt="Genilson Martins Rodrigues, marido de aluguel e profissional de reformas em Brasília"
                  className="w-full h-[390px] sm:h-[500px] object-cover object-[center_30%] transform group-hover:scale-[1.02] transition-transform duration-700"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  width="900"
                  height="1125"
                />
              </div>

              {/* Floating Quality Card */}
              <div className="absolute -bottom-5 -left-3 sm:-left-6 bg-white/95 backdrop-blur-sm rounded-xl p-3.5 shadow-lg border border-slate-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">Serviço de Confiança</div>
                  <div className="text-[11px] text-slate-500">Capricho do início ao fim</div>
                </div>
              </div>

              {/* Floating Speed Card */}
              <div className="absolute -top-4 -right-3 sm:-right-4 bg-[#0b2434] text-white rounded-xl p-3 shadow-lg border border-slate-700 flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-teal-400" />
                <div className="text-left">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-teal-300">Resposta Rápida</div>
                  <div className="text-xs font-medium">Orçamento sem espera</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
