import { useState, type ChangeEvent, type FormEvent } from "react";
import { MessageSquare, Phone, Send, CheckCircle2, AlertCircle, ShieldAlert, Sparkles, MapPin } from "lucide-react";
import { WHATSAPP_NUMBER, FORMATTED_PHONE, BASE_WHATSAPP_URL, COVERAGE_AREAS } from "../data";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Phone input mask for Brazilian standard (XX) XXXXX-XXXX or (XX) XXXX-XXXX
  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 11) val = val.slice(0, 11);

    if (val.length > 6) {
      val = `(${val.slice(0, 2)}) ${val.slice(2, 7)}-${val.slice(7)}`;
    } else if (val.length > 2) {
      val = `(${val.slice(0, 2)}) ${val.slice(2)}`;
    } else if (val.length > 0) {
      val = `(${val}`;
    }
    setPhone(val);
    if (errors.phone) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.phone;
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    const cleanName = name.trim();
    const cleanPhoneDigits = phone.replace(/\D/g, "");
    const cleanService = service.trim();

    if (!cleanName || cleanName.length < 2) {
      newErrors.name = "Por favor, informe seu nome completo.";
    }

    if (cleanPhoneDigits.length < 10) {
      newErrors.phone = "Informe um telefone válido com DDD (mínimo 10 dígitos).";
    }

    if (!cleanService) {
      newErrors.service = "Informe qual serviço você precisa.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Build clean sanitized message for WhatsApp
    const lines = [
      `*Olá, Genilson! Solicitação de Orçamento pelo Site:*`,
      `👤 *Nome:* ${name.trim()}`,
      `📱 *Telefone:* ${phone.trim()}`,
      `🛠️ *Serviço:* ${service.trim()}`,
      neighborhood ? `📍 *Bairro/Região:* ${neighborhood.trim()}` : null,
      message.trim() ? `📝 *Detalhes:* ${message.trim()}` : null,
    ].filter(Boolean);

    const fullText = lines.join("\n");
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText)}`;

    // Immediate direct redirection (works reliably on iOS and Android without popup blockers)
    setSubmittedSuccess(true);
    setTimeout(() => {
      window.location.href = waUrl;
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <section id="orcamento" className="py-16 md:py-20 bg-slate-100/80 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Context & Direct Contact info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-[#07595c] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Atendimento Personalizado
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0b2434] tracking-tight">
              PEÇA SEU ORÇAMENTO GRATUITO
            </h2>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Preencha o formulário ou chame diretamente no WhatsApp. Respondo com rapidez para combinar a visita ou passar uma estimativa clara.
            </p>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">WhatsApp / Telefone Direto</div>
                  <div className="text-base font-bold text-slate-800">{FORMATTED_PHONE}</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-teal-50 text-[#0c8f94] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">Área de Atendimento</div>
                  <div className="text-sm font-bold text-slate-800">Brasília, Plano Piloto e todo o DF</div>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-teal-50/70 border border-teal-200/80 text-xs text-slate-700 space-y-2">
              <div className="font-bold text-[#07595c] flex items-center gap-1.5 text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#0c8f94]" /> Como funciona após o envio:
              </div>
              <p>1. Você será direcionado ao WhatsApp com sua mensagem pronta.</p>
              <p>2. Envie fotos ou áudio se desejar explicar detalhes do reparo.</p>
              <p>3. Receba o orçamento transparente e sem compromisso!</p>
            </div>
          </div>

          {/* Right Column: High-conversion Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-lg relative">
              
              <div className="mb-6 pb-4 border-b border-slate-100">
                <h3 className="text-xl font-bold text-slate-900">
                  Formulário de Contato Rápido
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Leva menos de 1 minuto para preencher.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                
                {/* Name */}
                <div>
                  <label htmlFor="form-name" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                    Seu Nome Completo <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    placeholder="Ex: Carlos Eduardo ou Maria Silva"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? "border-red-400 bg-red-50/30 focus:ring-red-300"
                        : "border-slate-300 bg-white focus:border-[#0c8f94] focus:ring-[#0c8f94]/20"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone and Neighborhood row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="form-phone" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                      WhatsApp / Telefone <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="form-phone"
                      type="tel"
                      value={phone}
                      onChange={handlePhoneChange}
                      placeholder="(61) 99999-9999"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.phone
                          ? "border-red-400 bg-red-50/30 focus:ring-red-300"
                          : "border-slate-300 bg-white focus:border-[#0c8f94] focus:ring-[#0c8f94]/20"
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-neighborhood" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                      Bairro / Região no DF
                    </label>
                    <input
                      id="form-neighborhood"
                      type="text"
                      list="neighborhoods-list"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="Ex: Asa Sul, Águas Claras..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#0c8f94] focus:ring-2 focus:ring-[#0c8f94]/20 transition-all"
                    />
                    <datalist id="neighborhoods-list">
                      {COVERAGE_AREAS.map((area, i) => (
                        <option key={i} value={area} />
                      ))}
                    </datalist>
                  </div>
                </div>

                {/* Service Requested */}
                <div>
                  <label htmlFor="form-service" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                    Tipo de Serviço Desejado <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="form-service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors((prev) => ({ ...prev, service: "" }));
                    }}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.service
                        ? "border-red-400 bg-red-50/30 focus:ring-red-300"
                        : "border-slate-300 bg-white focus:border-[#0c8f94] focus:ring-[#0c8f94]/20"
                    }`}
                  >
                    <option value="">Selecione a categoria principal...</option>
                    <option value="Pequenos Reparos Gerais">Pequenos Reparos Gerais (fechaduras, portas, suportes)</option>
                    <option value="Reformas e Alvenaria">Reformas, Pedreiro e Assentamento de Pisos</option>
                    <option value="Instalações Elétricas">Instalações Elétricas (luminárias, tomadas, chuveiro)</option>
                    <option value="Hidráulica e Desentupimento">Hidráulica, Torneiras e Desentupimento</option>
                    <option value="Pintura e Impermeabilização">Pintura e Impermeabilização</option>
                    <option value="Parede e Forro de Drywall">Paredes ou Forro de Drywall</option>
                    <option value="Montagem de Móveis">Montagem e Desmontagem de Móveis</option>
                    <option value="Outro Serviço">Outro serviço personalizado</option>
                  </select>
                  {errors.service && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.service}
                    </p>
                  )}
                </div>

                {/* Details Message */}
                <div>
                  <label htmlFor="form-message" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                    Descrição do que precisa (Opcional)
                  </label>
                  <textarea
                    id="form-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Conte brevemente o que precisa ser feito ou instalado..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#0c8f94] focus:ring-2 focus:ring-[#0c8f94]/20 transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  id="form-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>{isSubmitting ? "Redirecionando..." : "Enviar Orçamento pelo WhatsApp"}</span>
                </button>

                <p className="text-center text-xs text-slate-500 pt-1">
                  🔒 Seus dados são utilizados exclusivamente para o contato direto do seu orçamento.
                </p>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
