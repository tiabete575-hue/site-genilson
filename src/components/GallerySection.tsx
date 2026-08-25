import { useState } from "react";
import { GALLERY, BASE_WHATSAPP_URL } from "../data";
import type { GalleryItem } from "../types";
import { Camera, ZoomIn, X, ChevronRight, MessageSquare } from "lucide-react";

export default function GallerySection() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  return (
    <section id="galeria" className="py-16 md:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-[#0c8f94] text-xs font-bold uppercase tracking-wider mb-2">
            <Camera className="w-3.5 h-3.5" /> Serviços em Destaque
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0b2434] tracking-tight">
            GALERIA DE SERVIÇOS E RESULTADOS
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Conheça as principais frentes de trabalho do Genilson em residências, condomínios e empresas no Distrito Federal.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {GALLERY.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className={`group relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300 flex flex-col ${item.id === "1" ? "lg:col-span-5 lg:row-span-2" : "lg:col-span-7"}`}
            >
              {/* Image with Lazy Loading & Async Decoding */}
              <div className={`relative overflow-hidden bg-slate-200 ${item.id === "1" ? "aspect-[4/5] lg:h-full lg:min-h-[580px]" : "aspect-[16/9]"}`}>
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="300"
                  className={`w-full h-full object-cover group-hover:scale-[1.025] transition-transform duration-500 ${item.id === "1" ? "object-center" : "object-top"}`}
                />
                
                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-[#0b2434]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-2.5 rounded-full bg-white/90 text-slate-900 shadow-md">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-xs text-slate-800 text-[11px] font-bold shadow-xs">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Title & Action */}
              <div className="p-4 bg-white flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Atendimento em Brasília e região
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0c8f94] group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>

        {/* Gallery bottom CTA */}
        <div className="mt-10 p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-teal-100 text-[#0c8f94] flex items-center justify-center shrink-0">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Quer ver mais fotos de trabalhos recentes?</div>
              <div className="text-xs text-slate-500">Acompanhe fotos e vídeos das obras no WhatsApp ou Instagram.</div>
            </div>
          </div>
          <a
            href={BASE_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0c8f94] hover:bg-[#09757a] text-white text-xs sm:text-sm font-semibold shadow-xs transition-all whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4" />
            Solicitar fotos por WhatsApp
          </a>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
              aria-label="Fechar visualizador"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="w-full max-h-[70vh] object-contain bg-slate-100"
            />

            <div className="p-6 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-[#0c8f94] uppercase tracking-wider">
                  {activeItem.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{activeItem.alt}</p>
              </div>

              <a
                href={`https://wa.me/556196751127?text=${encodeURIComponent(`Olá, Genilson! Vi a foto de "${activeItem.title}" no site da Martins Rodrigues e gostaria de solicitar um orçamento para um serviço similar.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                Solicitar este serviço
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
