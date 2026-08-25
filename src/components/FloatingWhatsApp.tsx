import { useState, useEffect } from "react";
import { MessageSquare, X } from "lucide-react";
import { BASE_WHATSAPP_URL, FORMATTED_PHONE } from "../data";

export default function FloatingWhatsApp() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Show polite notification tooltip after 3 seconds
    const timer = setTimeout(() => {
      if (!dismissed) {
        setShowPrompt(true);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  return (
    <div id="floating-whatsapp-container" className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {/* Tooltip Notification */}
      {showPrompt && !dismissed && (
        <div className="bg-white text-slate-800 p-3 rounded-2xl shadow-xl border border-slate-200 text-xs sm:text-sm max-w-xs animate-in slide-in-from-bottom-2 fade-in duration-300 relative flex items-start gap-2">
          <button
            onClick={() => {
              setShowPrompt(false);
              setDismissed(true);
            }}
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 p-0.5"
            aria-label="Fechar aviso"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex-1 pr-4">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Genilson Online
            </div>
            <p className="text-slate-600 mt-1 text-xs leading-tight">
              Olá! Precisa de orçamento para reparos ou reformas hoje?
            </p>
          </div>
        </div>
      )}

      {/* Main WhatsApp Action Button */}
      <a
        id="floating-whatsapp-btn"
        href={BASE_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
        aria-label={`Conversar com Genilson pelo WhatsApp ${FORMATTED_PHONE}`}
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        <span className="hidden sm:inline-block text-sm font-semibold tracking-wide">
          Chamar no WhatsApp
        </span>
      </a>
    </div>
  );
}
