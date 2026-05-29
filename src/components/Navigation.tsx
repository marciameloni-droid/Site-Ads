import { useState, useEffect } from "react";
import { Menu, X, Instagram, Phone, Sparkles } from "lucide-react";
import AgencyLogo from "./AgencyLogo";

interface NavigationProps {
  currentPage?: "home" | "curso";
  setCurrentPage?: (page: "home" | "curso") => void;
}

export default function Navigation({ currentPage = "home", setCurrentPage }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = currentPage === "curso"
    ? [
        { label: "← Voltar: Assessoria de Tráfego", href: "/#", onClick: () => setCurrentPage?.("home") },
        { label: "3 Pilares", href: "#curso-elite" },
        { label: "Checkpoints", href: "#checkpoints-info" },
        { label: "Material PDF", href: "#membros-pdfs" },
        { label: "Critério de Urgência", href: "#urgencia-calculo" },
      ]
    : [
        { label: "Casos de Sucesso", href: "#portfolio" },
        { label: "Soluções", href: "#servicos" },
        { label: "Simulador ROI", href: "#calculadora" },
        { label: "Raio X de Vendas", href: "#curso-elite" },
        { label: "Diagnóstico", href: "#briefing" },
        { label: "FAQ", href: "#faq" },
      ];

  const handleLinkClick = (item: typeof menuItems[number]) => {
    setIsOpen(false);
    if (item.onClick) {
      item.onClick();
    }
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "glass shadow-xl py-3 border-b border-white/5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Brand */}
          <a
            id="nav-logo"
            href={currentPage === "curso" ? "/#" : "#"}
            onClick={() => {
              setCurrentPage?.("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center group focus:outline-none"
          >
            <AgencyLogo size={46} showText={true} />
            {currentPage === "curso" && (
              <span className="ml-3 hidden sm:inline-block px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/25 text-[10px] font-black uppercase tracking-wider font-mono">
                Raio X de Vendas™
              </span>
            )}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {menuItems.map((item, idx) => (
              <a
                id={`desktop-link-${idx}`}
                key={item.label}
                href={item.href}
                onClick={() => handleLinkClick(item)}
                className={`text-xs lg:text-sm font-medium transition-colors py-2 focus:outline-none focus:ring-1 focus:ring-sky-500 rounded px-1 cursor-pointer ${
                  item.label.includes("Raio X") || item.label.includes("Voltar")
                    ? "text-[#F59E0B] hover:text-[#fbbf24] font-bold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Contact / CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              id="nav-cta-instagram"
              href="https://www.instagram.com/anunciosonlineevendas/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-pink-500 transition-colors focus:outline-none hover:bg-slate-800/40 rounded-xl"
              title="Instagram Profissional"
            >
              <Instagram className="w-5 h-5" />
            </a>
            {currentPage === "curso" ? (
              <a
                id="nav-cta-buy-kiwify"
                href="https://pay.kiwify.com.br/3HgsYDD"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 transition-all hover:-translate-y-0.5 focus:outline-none"
              >
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Garantir Método</span>
              </a>
            ) : (
              <a
                id="nav-cta-whatsapp"
                href="https://wa.me/5548999999999?text=Ol%C3%A1!%20Vi%20seu%20site%20e%20gostaria%20de%20um%20diagn%C3%B3stico%20de%20tr%C3%A1fego%20pago%20para%20minha%20empresa."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white text-sm font-semibold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all hover:-translate-y-0.5 focus:outline-none"
              >
                <Phone className="w-4 h-4" />
                <span>Chamar no WhatsApp</span>
              </a>
            )}
          </div>

          {/* Mobile Hamburguer */}
          <div className="md:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 focus:outline-none cursor-pointer"
              aria-label="Abrir Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div id="mobile-drawer" className="md:hidden absolute top-full left-0 w-full glass shadow-2xl py-6 px-4 animate-fade-in border-b border-white/10">
          <div className="flex flex-col space-y-4">
            {menuItems.map((item, idx) => (
              <a
                id={`mobile-link-${idx}`}
                key={item.label}
                href={item.href}
                onClick={() => handleLinkClick(item)}
                className="text-base font-semibold text-slate-200 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800/40 transition-all"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 border-t border-white/5 flex flex-col space-y-3">
              <a
                id="mobile-btn-instagram"
                href="https://www.instagram.com/anunciosonlineevendas/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl border border-white/10 hover:border-white/20 text-slate-300 text-sm font-medium"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                <span>Seguir no @anunciosonlineevendas</span>
              </a>
              <a
                id="mobile-btn-whatsapp"
                href="https://wa.me/5548999999999?text=Ol%C3%A1!%20Vi%20seu%20site%20e%20gostaria%20de%20um%20diagn%C3%B3stico%20de%20tr%C3%A1fego%20pago%20para%20minha%20empresa."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white text-sm font-bold shadow-lg shadow-emerald-500/20"
              >
                <Phone className="w-4 h-4" />
                <span>Falar com Especialista</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
