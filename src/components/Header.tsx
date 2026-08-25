import { useState, useEffect } from "react";
import { Phone, Menu, X, ShieldCheck, Clock } from "lucide-react";
import { BASE_WHATSAPP_URL, FORMATTED_PHONE } from "../data";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Serviços", href: "#servicos" },
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "Galeria", href: "#galeria" },
    { label: "Confiança", href: "#avaliacoes" },
    { label: "Regiões DF", href: "#regioes" },
    { label: "Dúvidas (FAQ)", href: "#duvidas" },
  ];

  return (
    <>
      {/* Top micro-bar */}
      <div id="top-header-bar" className="bg-[#0b2434] text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Atendendo hoje em Brasília e DF
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#15b2b9]" /> Seg à Sáb: 08h às 18h
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#15b2b9]" /> Serviços com Garantia
            </span>
            <a
              id="top-phone-link"
              href={BASE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-300 hover:text-emerald-200 transition-colors flex items-center gap-1"
            >
              <Phone className="w-3 h-3" /> {FORMATTED_PHONE}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <header
        id="main-navbar"
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80 py-2.5"
            : "bg-white border-b border-slate-100 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a id="brand-logo" href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0c8f94] via-[#09757a] to-[#07595c] flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform border border-teal-400/30">
              MR
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl tracking-wider text-[#0b2434] leading-none">
                MARTINS RODRIGUES
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-[#0c8f94] uppercase mt-0.5">
                Pinturas e Soluções • Genilson
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-[#0c8f94] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#0c8f94] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              id="nav-quote-btn"
              href="#orcamento"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0c8f94] hover:bg-[#09757a] text-white text-sm font-semibold shadow-sm hover:shadow transition-all active:scale-[0.98]"
            >
              <Phone className="w-4 h-4" />
              Pedir Orçamento
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Abrir menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div id="mobile-menu-drawer" className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-slate-50 hover:text-[#0c8f94] text-base"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href="#orcamento"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-lg bg-[#0c8f94] text-white text-center font-semibold flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Pedir Orçamento Grátis
                </a>
                <a
                  href={BASE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-lg bg-[#25D366] text-white text-center font-semibold flex items-center justify-center gap-2"
                >
                  WhatsApp Direto
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
