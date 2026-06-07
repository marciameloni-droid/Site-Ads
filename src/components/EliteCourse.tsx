import React from "react";
import {
  FileText,
  Instagram,
  MessageSquare,
  Sparkles,
  Play,
  ArrowUpRight,
  ShieldCheck,
  AlertTriangle,
  Eye,
  Settings,
  Flame,
  CheckCircle2,
  HelpCircle,
  TrendingUp,
  FileCheck2
} from "lucide-react";

interface EliteCourseProps {
  onGoBack?: () => void;
}

export default function EliteCourse({ onGoBack }: EliteCourseProps) {
  const [activeChecklist, setActiveChecklist] = React.useState<"solido" | "critico">("critico");

  const pdfs = [
    { num: 1, title: "A Base da Estratégia", desc: "Estruturação sólida do seu posicionamento e funil inicial.", color: "from-blue-600 to-indigo-600" },
    { num: 2, title: "Checklist Instagram", desc: "Otimização completa do perfil para o Teste da Clareza.", color: "from-purple-600 to-pink-600" },
    { num: 3, title: "Conversão no WhatsApp", desc: "Script exato e técnicas para evitar o sumiço de leads.", color: "from-teal-600 to-emerald-600" },
    { num: 4, title: "Performance de Anúncios", desc: "Métricas que importam para otimizar suas campanhas.", color: "from-red-600 to-orange-600" },
    { num: 5, title: "Diagnóstico Final", desc: "Consolidação e plano de ajuste único para faturar.", color: "from-amber-600 to-orange-500" }
  ];

  const pillars = [
    {
      title: "Estrutura",
      desc: "Anúncios não corrigem ofertas confusas; eles apenas ampliam o erro atual. Alinhe sua fundação para receber escala.",
      icon: <Settings className="w-5 h-5 text-indigo-400" />
    },
    {
      title: "Comunicação",
      desc: "O cliente precisa entender o que você vende nos primeiros 5 segundos. Clareza extrema que atrai leads qualificados.",
      icon: <MessageSquare className="w-5 h-5 text-sky-400" />
    },
    {
      title: "Direcionamento",
      desc: "Foque em corrigir apenas o seu ponto mais fraco (ponto cego) por 7 dias seguidos com a Regra do Ajuste Único.",
      icon: <TrendingUp className="w-5 h-5 text-emerald-400" />
    }
  ];

  return (
    <section id="curso-elite" className="py-24 bg-gradient-to-b from-[#090D1A] to-[#060810] relative border-b border-white/5 text-left">
      {/* Background radial effects */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Back Action Row */}
        {onGoBack && (
          <div className="flex justify-start mb-8">
            <button
              onClick={onGoBack}
              className="inline-flex items-center space-x-2 text-xs font-bold text-slate-400 hover:text-amber-400 transition-colors bg-slate-900/60 border border-white/5 hover:border-amber-500/10 px-4 py-2 rounded-xl cursor-pointer"
            >
              <span>← Voltar para Assessoria Mensal (Home)</span>
            </button>
          </div>
        )}

        {/* Banner Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold mb-4 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Treinamento & Diagnóstico Independente</span>
          </div>
          
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
            Raio X de Vendas™
          </h2>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#F97316] mt-3">
            COMO DIAGNOSTICAR SOZINHO ONDE AS VENDAS QUEBRAM
          </p>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Pare de "tentar de tudo" e focar nas coisas erradas. O <strong className="text-white">Raio X de Vendas</strong> é um método simplificado em 3 pilares feito para você mapear os pontos cegos e ajustar exatamente onde o seu faturamento trava.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {pillars.map((p, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-blue-500/20 transition-all flex flex-col gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center border border-white/10 shrink-0">
                {p.icon}
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-white mb-2 flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-500">01.</span>
                  {p.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* The 3 Core Diagnostic Checkpoints detailed */}
        <div id="checkpoints-info" className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 scroll-mt-28">
          
          {/* Card 1: Instagram (Teste da Clareza) */}
          <div className="p-8 rounded-2xl bg-[#0d1527] border border-blue-500/10 flex flex-col justify-between hover:scale-[1.01] transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded bg-[#E1306C]/10 text-[#E1306C] border border-[#E1306C]/20 text-[10px] font-bold uppercase tracking-wider font-mono">
                  Instagram
                </span>
                <span className="text-xs text-slate-500 font-mono">Clareza Máxima</span>
              </div>
              <h4 className="font-display font-bold text-xl text-white">
                O Teste da Clareza
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Clareza vem antes do tráfego. Nunca invista R$ 1 em anúncios se o seu perfil do Instagram estiver confuso. O cliente precisa entender o que você vende nos primeiros <strong className="text-white">5 segundos</strong> ao entrar na sua página.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-blue-400 font-medium">
              <Eye className="w-4 h-4 shrink-0" />
              <span>Diagnóstico de Visibilidade Imediato</span>
            </div>
          </div>

          {/* Card 2: WhatsApp (O Vazamento na Conversão) */}
          <div className="p-8 rounded-2xl bg-[#0d1527] border border-blue-500/10 flex flex-col justify-between hover:scale-[1.01] transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20 text-[10px] font-bold uppercase tracking-wider font-mono">
                  WhatsApp
                </span>
                <span className="text-xs text-slate-500 font-mono">Conversão Comercial</span>
              </div>
              <h4 className="font-display font-bold text-xl text-white">
                O Vazamento na Conversão
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Está tendo cliques e conversas iniciadas, mas ninguém fecha? Se o cliente "some" logo após você passar o preço do seu serviço ou produto, faltou gerar valor, autoridade e conexão prévia. Tráfego não resolve isso.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-teal-400 font-medium">
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Estanque a perda de contatos</span>
            </div>
          </div>

          {/* Card 3: Oferta (Estrutura para Escala) */}
          <div className="p-8 rounded-2xl bg-[#0d1527] border border-blue-500/10 flex flex-col justify-between hover:scale-[1.01] transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold uppercase tracking-wider font-mono">
                  Oferta
                </span>
                <span className="text-xs text-slate-500 font-mono">Atração Única</span>
              </div>
              <h4 className="font-display font-bold text-xl text-white">
                A Estrutura para Escala
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Anúncios na internet apenas ampliam o que você já faz. Se a sua oferta é fraca ou genérica, investir em tráfego pago serve somente para gastar seu orçamento mais rápido. Crie um posicionamento que se vende sozinho.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-amber-400 font-medium">
              <Flame className="w-4 h-4 shrink-0" />
              <span>Regra do Ajuste Único de 7 dias</span>
            </div>
          </div>

        </div>

        {/* Deliverables Section: 5 PDFs Grid */}
        <div id="membros-pdfs" className="mb-20 scroll-mt-28">
          <div className="text-center mb-10">
            <h4 className="font-display font-bold text-xl text-white">
              Sua Área de Membros Completa & Materiais de Apoio
            </h4>
            <p className="text-[#F97316] text-xs font-mono font-bold mt-1 uppercase">
              Tudo em Vídeo de Fácil Consumo + 5 PDFs de Diagnóstico Imediato para Baixar
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {pdfs.map((pdf) => (
              <div
                key={pdf.num}
                className="p-5 rounded-2xl bg-slate-900/80 border border-white/5 hover:border-[#F97316]/30 hover:bg-slate-900 transition-all text-left flex flex-col justify-between group"
              >
                <div>
                  {/* Visual simulated document tab */}
                  <div className={`w-9 h-11 rounded-lg bg-gradient-to-br ${pdf.color} flex flex-col justify-between p-1.5 shadow-md relative mb-4`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                    <span className="text-[10px] font-black font-mono text-white leading-none">PDF 0{pdf.num}</span>
                  </div>
                  <h5 className="font-display font-bold text-xs sm:text-sm text-white mb-1.5 group-hover:text-[#F97316] transition-colors leading-tight">
                    {pdf.title}
                  </h5>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    {pdf.desc}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-white/5 text-[9px] text-[#F97316] font-mono uppercase tracking-widest font-extrabold flex items-center gap-1">
                  <span>Pronto p/ Baixar</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Urgency criteria interactive/visual table */}
        <div id="urgencia-calculo" className="p-6 sm:p-8 rounded-3xl bg-slate-900/50 border border-white/5 mb-20 text-left scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10 mb-6 font-sans">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-emerald-400">Resultado do Diagnóstico</span>
              <h4 className="font-display font-bold text-lg text-white mt-0.5">
                Critério de Urgência do Seu Negócio
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Ao preencher os checklists inclusos, some as respostas "NÃO" para obter a ação recomendada:
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveChecklist("solido")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeChecklist === "solido"
                    ? "bg-emerald-950 text-emerald-300 border border-emerald-500/30"
                    : "bg-slate-950/50 text-slate-500 border border-transparent hover:text-slate-300"
                }`}
              >
                0 a 2 Respostas "NÃO"
              </button>
              <button
                onClick={() => setActiveChecklist("critico")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeChecklist === "critico"
                    ? "bg-red-950 text-red-300 border border-red-500/30"
                    : "bg-slate-950/50 text-slate-500 border border-transparent hover:text-slate-300"
                }`}
              >
                3 ou mais "NÃO"
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300 font-sans">
            <div>
              <strong className="text-slate-400 block mb-1">Status da Operação:</strong>
              {activeChecklist === "solido" ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-bold uppercase text-[9px] font-mono">
                  ● ESTRUTURA SÓLIDA
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 text-red-400 font-bold uppercase text-[9px] font-mono animate-pulse">
                  ⚠️ PONTO CRÍTICO
                </span>
              )}
            </div>
            <div className="md:col-span-2 font-sans">
              <strong className="text-slate-400 block mb-1">Ação Técnica Recomendada:</strong>
              {activeChecklist === "solido" ? (
                <p className="leading-relaxed text-slate-300">
                  Parabéns! Sua base estratégica, perfil e atendimento possuem pilares firmes. Você está pronto para escalar sem medo de vazamento de faturamento. Recomendamos investir em tráfego pago assessorado imediatamente para acelerar seus resultados.
                </p>
              ) : (
                <p className="leading-relaxed text-slate-300">
                  <strong className="text-red-400 font-bold">Pare tudo e corrija este vazamento imediatamente.</strong> Continuar injetando verba de anúncios com este status é o equivalente a colocar água em um balde furado. Faça os ajustes do Raio X antes de subir campanhas de escala.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Pricing Layout Box - Visual & Separate */}
        <div className="bg-[#0b101e] border-2 border-amber-500/40 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden text-left font-sans">
          
          <div className="absolute top-0 right-0 p-4">
            <span className="inline-block px-3 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-black uppercase font-mono">
              Material de Apoio Digital
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center space-x-2">
                <FileCheck2 className="w-5 h-5 text-amber-400" />
                <span className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold">Início Imediato da Área de Alunos</span>
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                Garanta Seu Diagnóstico Independente Hoje
              </h3>
              <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
                Pare de queimar orçamento à toa com agências baratas ou estratégias amadoras. O método <strong className="text-white">Raio X de Vendas</strong> te dá a resposta exata para corrigir a rota do seu negócio com um valor extremamente simbólico.
              </p>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-slate-950/60 border border-white/5 space-y-4">
              <div className="flex items-baseline space-x-1 justify-center lg:justify-start">
                <span className="text-xs text-slate-500 font-bold uppercase mr-1">Apenas</span>
                <span className="text-slate-400 text-sm font-semibold">R$</span>
                <span className="text-4xl font-display font-black text-amber-400">97,00</span>
                <span className="text-slate-500 text-[10px] font-mono">/ ÚNICO</span>
              </div>
              
              <a
                id="raio-x-kiwify-buy"
                href="https://pay.kiwify.com.br/3HgsYDD"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm text-center shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 transition-transform hover:scale-[1.02] flex items-center justify-center space-x-2"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>Quero Começar o Diagnóstico</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <span className="text-[9px] text-slate-500 text-center block font-mono">
                Acesso imediato enviado ao seu e-mail de compra pela Kiwify.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
