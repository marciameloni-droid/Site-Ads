import { ArrowRight, Sparkles, TrendingUp, ShieldCheck, ChevronDown, Rocket } from "lucide-react";
import AgencyLogo from "./AgencyLogo";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[85vh] pt-24 pb-14 flex items-center justify-center overflow-hidden text-left">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/10 w-[300px] h-[300px] rounded-full bg-accent-meta/20 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[350px] h-[350px] rounded-full bg-accent-google/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-[200px] h-[200px] rounded-full bg-sky-500/10 blur-[80px] pointer-events-none" />

      {/* Grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 flex flex-col items-center">
        
        {/* Giant Custom Agency Logo Display */}
        <div className="mb-5 transform hover:scale-[1.03] transition-all hover:rotate-2 duration-500 cursor-pointer" title="Anúncios Online e Vendas Oficial">
          <AgencyLogo size={110} showText={false} />
        </div>

        {/* Instagram Profile Badge */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md animate-fade-in hover:bg-white/10 transition-colors">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-semibold text-slate-300">
            Agenda aberta para novos parceiros
          </span>
          <span className="text-slate-500">•</span>
          <a
            id="hero-instagram-badge-link"
            href="https://www.instagram.com/anunciosonlineevendas/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors flex items-center gap-1"
          >
            @anunciosonlineevendas
            <Rocket className="w-3 h-3 text-pink-500" />
          </a>
        </div>

        {/* Headings */}
        <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight max-w-4xl mx-auto mb-6 leading-[1.1]">
          <span className="block text-white">Atraia clientes qualificados todos os dias através de</span>
          <span className="block mt-2 bg-gradient-to-r from-sky-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent">
            Meta Ads & Google Ads
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-sans light-text font-normal">
          Chega de queimar dinheiro impulsionando publicações aleatórias. Criamos estratégias validadas de tráfego pago focadas unicamente em colocar dinheiro no seu caixa.
        </p>

        {/* High-Converting Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            id="hero-cta-briefing"
            href="#briefing"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-emerald-500 text-white font-bold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/45 hover:-translate-y-0.5 transition-all text-center flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
            <span>Auditoria Avançada com IA</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            id="hero-cta-calculator"
            href="#calculadora"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700/85 text-white font-bold border border-white/10 hover:border-white/20 transition-all text-center flex items-center justify-center space-x-2"
          >
            <span>Simulador de ROI de Vendas</span>
          </a>
        </div>

        {/* Metric Cards Banner Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto w-full">
          <div className="p-5 rounded-2xl glass-light text-left border border-white/5 relative group hover:border-white/10 transition-all">
            <div className="text-2xl sm:text-3xl font-display font-bold text-gradient-gold mb-1">R$ 5M+</div>
            <div className="text-xs text-slate-400 uppercase tracking-widest font-mono">Gerenciados em anúncios</div>
          </div>
          <div className="p-5 rounded-2xl glass-light text-left border border-white/5 relative group hover:border-white/10 transition-all">
            <div className="text-2xl sm:text-3xl font-display font-bold text-white mb-1 flex items-center gap-1">
              7.2x
              <TrendingUp className="w-4 h-4 text-emerald-400 inline" />
            </div>
            <div className="text-xs text-slate-400 uppercase tracking-widest font-mono">Retorno médio (ROAS)</div>
          </div>
          <div className="p-5 rounded-2xl glass-light text-left border border-white/5 relative group hover:border-white/10 transition-all">
            <div className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">98%</div>
            <div className="text-xs text-slate-400 uppercase tracking-widest font-mono">Retenção de Clientes</div>
          </div>
          <div className="p-5 rounded-2xl glass-light text-left border border-white/5 relative group hover:border-white/10 transition-all">
            <div className="text-2xl sm:text-3xl font-display font-bold text-emerald-400 mb-1">100%</div>
            <div className="text-xs text-slate-400 uppercase tracking-widest font-mono">Aprovações de Contas</div>
          </div>
        </div>

        {/* Trust elements & Platforms label */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-slate-500 text-sm">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" /> Parceira Certificada Meta
          </span>
          <span className="h-4 w-[1px] bg-slate-800" />
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-sky-400" /> Especialista Google Partner
          </span>
          <span className="h-4 w-[1px] bg-slate-800" />
          <span>Gestão de Tráfego de Alta Conversão</span>
        </div>

        {/* Arrow to scroll down */}
        <div className="mt-12 animate-bounce flex justify-center">
          <a
            id="hero-jump-to-next"
            href="#portfolio"
            className="p-2 rounded-full glass hover:bg-white/10 transition-colors"
            title="Ver abaixo"
          >
            <ChevronDown className="w-5 h-5 text-slate-400" />
          </a>
        </div>

      </div>
    </section>
  );
}
