import { Instagram, Smartphone, Mail, Globe, MapPin, Sparkles, ArrowUp } from "lucide-react";
import AgencyLogo from "./AgencyLogo";

export default function Footer() {
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer-layout" className="bg-[#05070D] border-t border-white/5 pt-16 pb-8 relative text-left font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf802_1px,transparent_1px)] [background-size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5 w-full">
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="flex items-center group">
              <AgencyLogo size={46} showText={true} />
            </a>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
              Especialistas em aquisição qualificada e escala através de tráfego pago estratégico. Transformamos cliques frios em faturamento real e recorrente para micro, pequenas e grandes empresas brasileiras.
            </p>

            <div className="flex space-x-3 pt-2">
              <a
                id="footer-social-link-instagram"
                href="https://www.instagram.com/anunciosonlineevendas/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-white/5 hover:border-pink-500/30 text-slate-400 hover:text-pink-500 transition-all shadow-md"
                title="Instagram Profissional"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation map shortcuts */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h6 className="font-display font-bold text-xs uppercase tracking-widest text-slate-200">
              Atalhos de Navegação
            </h6>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#portfolio" className="text-slate-400 hover:text-white transition-colors">
                  Casos de Sucesso
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-slate-400 hover:text-white transition-colors">
                  Soluções & Preços
                </a>
              </li>
              <li>
                <a href="#calculadora" className="text-slate-400 hover:text-white transition-colors">
                  Simulador de Conversão
                </a>
              </li>
              <li>
                <a href="#curso-elite" className="text-slate-400 hover:text-white transition-colors">
                  Raio X de Vendas™
                </a>
              </li>
              <li>
                <a href="#briefing" className="text-slate-400 hover:text-white transition-colors">
                  Diagnóstico IA Inteligente
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-400 hover:text-white transition-colors">
                  Dúvidas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Direct coordinates */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h6 className="font-display font-bold text-xs uppercase tracking-widest text-slate-200">
              Fale com a Especialista
            </h6>
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-center space-x-2.5">
                <Smartphone className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/5548999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-all font-mono"
                >
                  +55 (48) 99999-9999
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4.5 h-4.5 text-sky-400 shrink-0" />
                <span className="hover:text-white transition-colors">contato@anunciosonlineevendas.com</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Globe className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                <a
                  href="https://www.instagram.com/anunciosonlineevendas/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  instagram.com/anunciosonlineevendas
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <MapPin className="w-4.5 h-4.5 text-slate-500 shrink-0" />
                <span>Atendimento Global 100% Digital</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Closing details and legal disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs text-slate-500 w-full">
          <div className="text-center sm:text-left space-y-1">
            <p>© {new Date().getFullYear()} Anúncios Online e Vendas. Todos os direitos reservados.</p>
            <p className="text-[9px] text-slate-600">
              Isenção de responsabilidade: Este site não é filiado ao Meta Platforms Inc., Instagram App, ou ao Google LLC. Os resultados apresentados variam de acordo com as especificidades de mercado de cada projeto.
            </p>
          </div>

          <button
            id="footer-back-to-top"
            onClick={scrollUp}
            className="p-2 sm:p-2.5 rounded-lg bg-slate-900 border border-white/5 hover:border-white/10 hover:bg-slate-800 text-slate-400 hover:text-white transition-all focus:outline-none flex items-center justify-center gap-1 shrink-0 cursor-pointer"
            title="Voltar ao Topo"
          >
            <span className="text-[10px] uppercase font-bold tracking-wider hidden sm:inline">Topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
