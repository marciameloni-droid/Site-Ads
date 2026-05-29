import { SERVICE_PACKAGES } from "../data";
import { Target, Search, Zap, Check, ArrowRight } from "lucide-react";

export default function Services() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Target":
        return <Target className="w-6 h-6 text-blue-400" />;
      case "Search":
        return <Search className="w-6 h-6 text-green-400" />;
      case "Zap":
      default:
        return <Zap className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section id="servicos" className="py-24 bg-[#090D1A] relative text-left">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400 mb-2">
            Soluções Sob Medida
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Estratégias de Tráfego Desenvolvidas para Escalar
          </h3>
          <p className="mt-4 text-slate-400">
            Não vendemos apenas cliques ou impressões. Oferecemos canais complementares de conversão desenhados para atrair clientes reais prontos para assinar o seu contrato.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch w-full">
          {SERVICE_PACKAGES.map((pack) => {
            const isPremium = pack.id === "full-funnel";
            return (
              <div
                id={`service-card-${pack.id}`}
                key={pack.id}
                className={`rounded-2xl flex flex-col justify-between transition-all duration-300 relative border ${
                  isPremium
                    ? "bg-gradient-to-b from-[#1E293B] to-[#0F172A] border-sky-500/30 shadow-xl shadow-sky-500/5"
                    : "bg-slate-900/80 border-white/5 hover:border-white/10"
                }`}
              >
                {/* Popularity Badge */}
                {pack.badge && (
                  <span className="absolute -top-3.5 right-6 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-md">
                    {pack.badge}
                  </span>
                )}

                <div className="p-8">
                  {/* Icon Header */}
                  <div className="w-12 h-12 rounded-xl bg-slate-950 flex items-center justify-center mb-6 border border-white/10">
                    {getIcon(pack.iconName)}
                  </div>

                  {/* Title */}
                  <h4 className="font-display font-bold text-xl text-white">
                    {pack.title}
                  </h4>
                  <span className="text-xs text-sky-400 font-medium block mt-1 mb-4">
                    {pack.subtitle}
                  </span>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {pack.description}
                  </p>

                  <div className="border-t border-white/5 my-6" />

                  {/* Feature Checklist */}
                  <h5 className="text-xs uppercase text-slate-500 tracking-wider font-semibold mb-4">
                    O que inclui o serviço:
                  </h5>
                  <ul className="space-y-3.5">
                    {pack.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer recommendation strip */}
                <div className="p-8 bg-slate-950/40 rounded-b-2xl border-t border-white/5 flex flex-col gap-4">
                  <div>
                    <span className="block text-[10px] uppercase text-slate-500 font-mono">Recomendado para</span>
                    <span className="text-xs text-slate-300 font-medium">{pack.recommendedFor}</span>
                  </div>

                  <a
                    id={`service-cta-${pack.id}`}
                    href={`https://wa.me/5548999999999?text=Ol%C3%A1!%20Gostaria%20de%20conversar%20sobre%20a%20solu%C3%A7%C3%A3o%20${encodeURIComponent(pack.title)}%20para%20minha%20empresa.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold text-center flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      isPremium
                        ? "bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/20"
                        : "bg-slate-800 hover:bg-slate-700 text-white border border-white/5"
                    }`}
                  >
                    <span>Contratar Solução</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
