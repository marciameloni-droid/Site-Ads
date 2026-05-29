import { useState } from "react";
import { CASE_STUDIES } from "../data";
import { ArrowUpRight, Target, Search, Sparkles } from "lucide-react";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<"Todos" | "Meta Ads" | "Google Ads">("Todos");

  const filteredCaseStudies = CASE_STUDIES.filter((item) => {
    if (activeFilter === "Todos") return true;
    if (activeFilter === "Meta Ads") return item.platform === "Meta Ads" || item.platform === "Ambos";
    if (activeFilter === "Google Ads") return item.platform === "Google Ads" || item.platform === "Ambos";
    return true;
  });

  return (
    <section id="portfolio" className="py-24 bg-[#080B14] relative border-y border-white/5 text-left">
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf805_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#38bdf8] mb-2">
            Segmentos Altamente Lucrativos
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Nicho de Escala: Onde o Tráfego Pago Voa
          </h3>
          <p className="mt-4 text-slate-400 font-sans text-sm sm:text-base">
            Mapeamos os principais setores focados em <strong className="text-white">geração de contatos (leads)</strong> e <strong className="text-white">conversão direta no WhatsApp</strong>. Veja os parâmetros médios de investimento e retorno por vertical de mercado.
          </p>

          {/* Platform Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-8">
            {(["Todos", "Meta Ads", "Google Ads"] as const).map((filter) => (
              <button
                id={`portfolio-filter-${filter.toLowerCase().replace(" ", "-")}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/15"
                    : "bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:border-white/10"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 w-full">
          {filteredCaseStudies.map((item) => (
            <div
              id={`portfolio-card-${item.id}`}
              key={item.id}
              className="group rounded-2xl glass border border-white/5 overflow-hidden flex flex-col justify-between hover:border-white/10 hover:shadow-xl hover:shadow-sky-500/5 transition-all duration-300"
            >
              {/* Header Image with tags overlay */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.clientName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />
                
                {/* Platform Badge Tag */}
                <div className="absolute top-4 left-4 flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-slate-950/80 backdrop-blur-md border border-white/10">
                  {item.platform === "Meta Ads" ? (
                    <Target className="w-3.5 h-3.5 text-blue-400" />
                  ) : item.platform === "Google Ads" ? (
                    <Search className="w-3.5 h-3.5 text-green-400" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                  )}
                  <span>{item.platform}</span>
                </div>

                {/* Highlight Big Bubble tag */}
                <div className="absolute bottom-4 right-4 bg-emerald-500/90 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full shadow-lg">
                  {item.highlightMetric}
                </div>
              </div>

              {/* Description Body */}
              <div className="p-6 flex-grow">
                <span className="font-mono text-[10px] text-sky-400 tracking-wider uppercase font-semibold">
                  {item.segment}
                </span>
                <h4 className="font-display font-bold text-xl text-white mt-1 mb-3">
                  {item.clientName}
                </h4>

                {/* Challenge & Strategy Detail */}
                <div className="space-y-3 text-sm text-slate-400">
                  <div>
                    <strong className="text-slate-200">Desafio: </strong>
                    {item.challenge}
                  </div>
                  <div className="pt-2 border-t border-white/5">
                    <strong className="text-emerald-400">Estratégia Especialista: </strong>
                    {item.strategy}
                  </div>
                </div>
              </div>

              {/* Financial Metrics Strip */}
              <div className="p-4 bg-white/[0.02] border-t border-white/5 grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <span className="block text-[10px] uppercase text-slate-500 tracking-wider">Investimento</span>
                  <span className="font-mono font-bold text-slate-300">{item.investment}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-500 tracking-wider">Faturamento</span>
                  <span className="font-mono font-bold text-emerald-400">{item.revenue}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-500 tracking-wider">ROAS Líquido</span>
                  <span className="font-mono font-extrabold text-sky-400">{item.roas}x</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-blue-900/40 via-sky-950/20 to-slate-950 p-8 border border-sky-900/30 text-center max-w-4xl mx-auto w-full">
          <h4 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
            Quer ver esses números subindo na sua empresa?
          </h4>
          <p className="text-sm text-sky-200/80 max-w-2xl mx-auto mb-6">
            Estratégia validada vence a adivinhação. Vamos analisar os gargalos das suas campanhas atuais e desenhar um funil lucrativo.
          </p>
          <a
            id="portfolio-banner-call"
            href="#briefing"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold transition-all hover:scale-[1.02] text-sm"
          >
            <span>Quero vender com tráfego pago</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
