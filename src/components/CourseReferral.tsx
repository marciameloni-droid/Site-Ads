import React from "react";
import { Sparkles, FileText, ArrowRight, Play } from "lucide-react";

interface CourseReferralProps {
  onLearnMore: () => void;
}

export default function CourseReferral({ onLearnMore }: CourseReferralProps) {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0B0F19] to-[#070A11] relative text-left">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-tr from-[#0F172A] via-[#0B1020] to-[#0A0D18] border border-amber-500/20 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          
          {/* Subtle logo reference background watermark */}
          <div className="absolute -right-16 -bottom-16 w-64 h-64 opacity-5 pointer-events-none text-amber-500 rotate-12">
            <svg viewBox="0 0 44 44" className="w-full h-full" fill="currentColor">
              <path d="M22 2a20 20 0 1 0 20 20A20 20 0 0 0 22 2zm0 36a16 16 0 1 1 16-16 16 16 0 0 1-16 16z" />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side: content presentation */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Alternativa de Autonomia (Fazer Sozinho)</span>
              </div>
              
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                Prefere Gerenciar Seus Próprios Anúncios?
              </h3>
              
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Se você ainda não tem o orçamento ideal para contratar nossa assessoria mensal, ou quer treinar seu time interno, conheça o método <strong className="text-amber-400">Raio X de Vendas™</strong>. Um diagnóstico passo a passo simples focado em mapear e consertar o exato gargalo que impede as suas conversões no WhatsApp.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5 bg-slate-950/40 px-2.5 py-1.5 rounded-lg border border-white/5">
                  <Play className="w-3.5 h-3.5 text-[#F97316] fill-[#F97316] shrink-0" /> Área de Alunos em Vídeo
                </span>
                <span className="flex items-center gap-1.5 bg-slate-950/40 px-2.5 py-1.5 rounded-lg border border-white/5">
                  <FileText className="w-3.5 h-3.5 text-blue-400 shrink-0" /> 5 Checklists em PDF Inclusos
                </span>
              </div>
            </div>

            {/* Right side: Clickable referral box */}
            <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-end">
              <button
                onClick={() => {
                  onLearnMore();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full sm:w-auto py-4 px-8 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-slate-950 font-black text-sm text-center shadow-lg hover:shadow-amber-500/20 transition-all hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center space-x-2.5 group"
              >
                <span>Conhecer o Raio X de Vendas</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <span className="block text-[10px] text-slate-500 mt-3 font-mono lg:text-right text-center">
                Mapeie pontos cegos de Instagram, WhatsApp e Ofertas
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
