import React, { useState } from "react";
import { BriefingFormData, DiagnosticResult } from "../types";
import {
  Sparkles,
  Loader2,
  Calendar,
  Layers,
  Award,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  DollarSign,
  Briefcase,
  ExternalLink,
  Target,
  RefreshCw,
  Phone
} from "lucide-react";

export default function BriefingForm() {
  const [formData, setFormData] = useState<BriefingFormData>({
    businessName: "",
    segment: "",
    primaryGoal: "",
    ticketPrice: "",
    monthlyBudget: "",
    challenges: "",
    businessSummary: "",
    whatsapp: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const segments = [
    "Serviços Locais & Varejo",
    "Clínica Médica / Estética / Odonto",
    "Advocacia / Serviços Profissionais",
    "E-commerce / Infoproduto",
    "Imobiliária / Corretores",
    "Franquias / Distribuidoras",
    "Outro Setor"
  ];

  const goals = [
    "Mais Clientes Chamando no WhatsApp",
    "Captação de Leads Qualificados (Formulário)",
    "Vendas Diretas no Site / E-commerce",
    "Aumentar Visibilidade e Agenda Local"
  ];

  const budgets = [
    "Até R$ 1.500/mês",
    "R$ 1.500 a R$ 3.000/mês",
    "R$ 3.000 a R$ 6.000/mês",
    "R$ 6.000 a R$ 15.000/mês",
    "Mais de R$ 15.000/mês"
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectOption = (name: keyof BriefingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (
      !formData.businessName ||
      !formData.segment ||
      !formData.primaryGoal ||
      !formData.ticketPrice ||
      !formData.monthlyBudget ||
      !formData.businessSummary ||
      !formData.whatsapp
    ) {
      setError("Por favor, preencha todos os campos obrigatórios marcados com *");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/briefing", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      let data: any = null;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const textError = await response.text();
        console.error("Non-JSON API response:", textError);
        throw new Error(
          "O servidor retornou uma resposta inválida. Certifique-se de configurar a chave GEMINI_API_KEY no painel de segredos do Google AI Studio para ativar as consultas de IA."
        );
      }

      if (!response.ok) {
        throw new Error(
          data?.error || "Ocorreu um erro ao calcular seu diagnóstico estratégico. Tente novamente mais tarde."
        );
      }

      setResult(data);

      // Auto-trigger WhatsApp link with the client's business detail
      const waLink = getWhatsAppBookingLink();
      try {
        const opened = window.open(waLink, "_blank");
        if (!opened) {
          // Fallback if blocked by browser popup blockers
          setTimeout(() => {
            window.location.href = waLink;
          }, 1200);
        }
      } catch (e) {
        setTimeout(() => {
          window.location.href = waLink;
        }, 1200);
      }
    } catch (err: any) {
      console.error(err);
      setError(
        err.message ||
          "Não conseguimos nos conectar com nossa IA. Verifique se o GEMINI_API_KEY está configurado corretamente."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setFormData({
      businessName: "",
      segment: "",
      primaryGoal: "",
      ticketPrice: "",
      monthlyBudget: "",
      challenges: "",
      businessSummary: "",
      whatsapp: ""
    });
  };

  // Prepares the custom WhatsApp Link with the client's information plus recommendation
  const getWhatsAppBookingLink = () => {
    const message = `Olá! Acabei de gerar meu diagnóstico estratégico IA de tráfego pago no seu site.

*DADOS DO MEU NEGÓCIO:*
🏢 *Empresa:* ${formData.businessName || "Não informada"}
📱 *WhatsApp de Contato:* ${formData.whatsapp || "Não informado"}
📐 *Setor:* ${formData.segment || "Não informado"}
📝 *Resumo do Negócio:* ${formData.businessSummary || "Não informado"}
🎯 *Objetivo:* ${formData.primaryGoal || "Não informado"}
💎 *Ticket Médio:* R$ ${formData.ticketPrice || "Não informado"}
💰 *Verba Mensal de Anúncios:* ${formData.monthlyBudget || "Não informado"}
⚠️ *Desafios Atuais:* ${formData.challenges || "Não especificado"}

Gostaria de agendar minha auditoria estratégica com você para analisarmos esses dados!`;
    return `https://wa.me/5511941589474?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="briefing" className="py-24 bg-[#080B14] relative">
      {/* Visual gradients */}
      <div className="absolute top-0 right-1/4 w-[350px] h-[350px] rounded-full bg-blue-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[350px] h-[350px] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-400/10 text-emerald-400 text-xs font-semibold mb-3 border border-emerald-400/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Exclusivo & Gratuito</span>
          </div>
          <h3 className="font-display font-semibold text-3xl sm:text-4xl text-white tracking-tight">
            Diagnóstico Estratégico IA de Tráfego Pago
          </h3>
          <p className="mt-3 text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Preencha os dados do seu negócio abaixo e receba instantaneamente uma sugestão técnica de canais, ideias de anúncios e simulação de campanhas geradas pela nossa Inteligência Artificial orientada à performance.
          </p>
        </div>

        {/* Display Error Card */}
        {error && (
          <div className="mb-8 p-5 bg-red-950/40 border border-red-500/30 rounded-2xl flex items-start space-x-3 text-left">
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-white">Oops! Algo deu errado</h4>
              <p className="text-xs text-red-300 mt-1 leading-relaxed">
                {error}
              </p>
              <p className="text-[11px] text-slate-500 mt-2 font-mono">
                Dica técnica: Se você for o desenvolvedor, certifique-se de configurar a variável <strong className="text-slate-400">GEMINI_API_KEY</strong> no painel de segredos do Google AI Studio para ativar as rotas inteligentes.
              </p>
            </div>
          </div>
        )}

        {/* Dynamic State: Diagnostic Ready! */}
        {result ? (
          <div className="glass rounded-3xl p-6 sm:p-10 border-emerald-500/20 shadow-2xl animate-fade-in text-left">
            
            {/* Header Badge Results */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5 mb-8">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 font-bold block">
                  Diagnóstico Concluído
                </span>
                <h4 className="font-display font-bold text-2xl text-white mt-1">
                  Plano Estratégico para {formData.businessName}
                </h4>
              </div>

              <button
                id="briefing-reset-btn"
                onClick={handleReset}
                className="flex items-center justify-center space-x-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/20 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-all shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Gerar outro</span>
              </button>
            </div>

            {/* AI Insights Segment Details */}
            <div className="space-y-8">
              
              {/* Opportunities section */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider font-mono text-sky-400 mb-3 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-sky-400" />
                  Análise de Oportunidade de Mercado
                </h5>
                <div className="p-5 rounded-2xl bg-slate-900 border border-white/5 text-sm text-slate-300 leading-relaxed font-sans">
                  {result.marketOpportunity}
                </div>
              </div>

              {/* Channels recommendations */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider font-mono text-emerald-400 mb-4 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-emerald-400" />
                  Canais e Plataformas Recomendadas
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1 p-4 rounded-2xl bg-slate-900/60 border border-white/5">
                    <span className="block text-[10px] text-slate-500 font-mono uppercase pb-2">Plataformas Recomendadas</span>
                    <div className="flex flex-wrap gap-2">
                      {result.suggestedPlatforms.map((plat) => (
                        <span
                          key={plat}
                          className="px-2.5 py-1 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20 text-xs font-bold"
                        >
                          {plat}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2 p-4 rounded-2xl bg-slate-900/60 border border-white/5 text-xs text-slate-300 leading-relaxed flex items-center">
                    <div>
                      <strong className="text-slate-100 block mb-1">Raciocínio Técnico de Mídia:</strong>
                      {result.platformReasoning}
                    </div>
                  </div>
                </div>
              </div>

              {/* Proposed Ad campaigns table */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider font-mono text-white mb-4 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-sky-400" />
                  Estrutura de Campanhas Sugeridas (Funil Imediato)
                </h5>

                <div className="space-y-4">
                  {result.campaigns.map((camp, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-slate-800 transition-all space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-white/5">
                        <span className="text-sm font-bold text-white flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-sky-950 text-sky-400 flex items-center justify-center text-[10px] font-mono font-bold">
                            {idx + 1}
                          </span>
                          {camp.name}
                        </span>
                        <div className="flex gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-400 text-[10px] font-mono border border-white/5">
                            Foco: {camp.objective}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-emerald-950/50 text-emerald-400 text-[10px] font-mono border border-emerald-950">
                            Verba: {camp.estimatedDailyBudget}/dia
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
                        <div>
                          <strong className="text-slate-400 block mb-1">Público-Alvo Recomendado:</strong>
                          {camp.audience}
                        </div>
                        <div className="p-3 rounded-lg bg-emerald-500/[0.02] border border-emerald-500/5">
                          <strong className="text-emerald-400 block mb-1">💡 Dica Tática de Ouro:</strong>
                          {camp.tacticalTip}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Creative Ideas Section */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider font-mono text-amber-400 mb-4 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  Ideias de Criativos de Alta Conversão
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.creativeIdeas.map((idea, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-slate-900 border border-white/5 space-y-4"
                    >
                      <span className="inline-block px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/15 text-[10px] font-black uppercase font-mono">
                        {idea.type}
                      </span>

                      <div className="space-y-2 text-xs">
                        <div className="bg-slate-950 p-3 rounded-lg border-l-2 border-sky-400">
                          <span className="block text-[9px] uppercase tracking-wider text-slate-500">Gancho / Copão Principal (primeiros 3s)</span>
                          <p className="font-medium text-slate-200 mt-1">"{idea.hook}"</p>
                        </div>
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-slate-500">Copy de legenda do anúncio</span>
                          <p className="text-slate-400 leading-relaxed mt-1">{idea.body}</p>
                        </div>
                        <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[11px]">
                          <span className="text-slate-500">Chamada para Ação:</span>
                          <span className="font-bold text-sky-400 font-mono">{idea.cta}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Steps Forward Checklist */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400 mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-sky-400" />
                  Próximos Passos Táticos Recomendados
                </h5>
                <ol className="p-5 rounded-2xl bg-slate-900 border border-white/5 space-y-3 text-xs text-slate-300 font-sans">
                  {result.nextSteps.map((step, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-emerald-400 font-mono font-bold">{idx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Dynamic scale footer call */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#172554] to-slate-950 border border-blue-500/20 text-center space-y-4">
                <p className="text-sm text-slate-200 font-medium leading-relaxed max-w-2xl mx-auto">
                  "{result.estimatedGrowthMessage}"
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                  <a
                    id="diagnostico-whats-book"
                    href={getWhatsAppBookingLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2 hover:scale-[1.02] transition-transform"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Apresentar Diagnóstico no WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>

          </div>
        ) : (
          /* Step Form Questionnaire */
          <form
            id="briefing-form"
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-6 sm:p-8 border-white/5 space-y-6 sm:space-y-8 shadow-2xl relative"
          >
            {/* Form Instruction badge */}
            <div className="flex items-center space-x-2 text-xs text-slate-400 border-b border-white/5 pb-4">
              <Briefcase className="w-4 h-4 text-sky-400" />
              <span>Leva menos de 2 minutos para preencher. Seu e-mail não é exigido.</span>
            </div>

            {/* Interactive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              
              {/* Field: Business Name */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-semibold text-slate-200">
                  Nome da Empresa / Projeto <span className="text-emerald-400">*</span>
                </label>
                <input
                  id="briefing-input-businessName"
                  type="text"
                  name="businessName"
                  required
                  placeholder="Ex: Clínica Sorriso Lindo"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none transition-all placeholder:text-slate-600"
                />
              </div>

              {/* Field: WhatsApp para Contato */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-semibold text-slate-200">
                  WhatsApp para Contato <span className="text-emerald-400">*</span>
                </label>
                <div className="relative">
                  <input
                    id="briefing-input-whatsapp"
                    type="tel"
                    name="whatsapp"
                    required
                    placeholder="Ex: (11) 94158-9474"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-sm focus:border-sky-500 focus:outline-none transition-all placeholder:text-slate-600"
                  />
                  <div className="absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-600">
                    <Phone className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Field: Average Ticket price */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-semibold text-slate-200">
                  Ticket Médio das suas Vendas <span className="text-emerald-400">*</span>
                </label>
                <div className="relative">
                  <div className="absolute top-1/2 left-4 -translate-y-1/2 font-semibold text-slate-500 text-sm">
                    R$
                  </div>
                  <input
                    id="briefing-input-ticketPrice"
                    type="number"
                    name="ticketPrice"
                    required
                    min="5"
                    placeholder="Ex: 500"
                    value={formData.ticketPrice}
                    onChange={handleInputChange}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-sm focus:border-sky-500 focus:outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
                <span className="block text-[10px] text-slate-500">Valor médio que cada cliente te paga</span>
              </div>

              {/* Selection Field: Segment */}
              <div className="space-y-2 text-left col-span-1 sm:col-span-1">
                <label className="text-xs sm:text-sm font-semibold text-slate-200">
                  Setor / Segmento de Foco <span className="text-emerald-400">*</span>
                </label>
                <select
                  id="briefing-select-segment"
                  name="segment"
                  required
                  value={formData.segment}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-sm focus:border-sky-500 focus:outline-none transition-all"
                >
                  <option value="" disabled>Selecione um setor...</option>
                  {segments.map((seg) => (
                    <option key={seg} value={seg}>{seg}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* Choice Section: Objective */}
            <div className="space-y-3 text-left">
              <label className="text-xs sm:text-sm font-semibold text-slate-200 block">
                Qual o seu Principal Objetivo no digital agora? <span className="text-emerald-400">*</span>
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {goals.map((goal) => {
                  const isSelected = formData.primaryGoal === goal;
                  return (
                    <button
                      id={`briefing-goal-btn-${encodeURIComponent(goal)}`}
                      key={goal}
                      type="button"
                      onClick={() => selectOption("primaryGoal", goal)}
                      className={`p-4 rounded-xl text-left text-xs sm:text-sm transition-all border ${
                        isSelected
                          ? "bg-gradient-to-r from-sky-950 to-blue-950 border-sky-500/50 text-white font-semibold"
                           : "bg-slate-950/60 border-white/5 text-slate-400 hover:border-white/10"
                      }`}
                    >
                      {goal}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Choice Section: Approximate Ads Budget */}
            <div className="space-y-3 text-left">
              <label className="text-xs sm:text-sm font-semibold text-slate-200 block">
                Quanto gostaria de investir em anúncios mensalmente? <span className="text-emerald-400">*</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {budgets.map((budget) => {
                  const isSelected = formData.monthlyBudget === budget;
                  return (
                    <button
                      id={`briefing-budget-btn-${encodeURIComponent(budget)}`}
                      key={budget}
                      type="button"
                      onClick={() => selectOption("monthlyBudget", budget)}
                      className={`p-3 rounded-xl text-center text-xs transition-all border leading-tight ${
                        isSelected
                          ? "bg-emerald-950/80 border-emerald-500/50 text-emerald-300 font-bold"
                          : "bg-slate-950/60 border-white/5 text-slate-400 hover:border-white/10"
                      }`}
                    >
                      {budget}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Textarea: Business Summary */}
            <div className="space-y-2 text-left">
              <label className="text-xs sm:text-sm font-semibold text-slate-200">
                Resumo do seu Negócio (O que você vende, quem é seu cliente e como fatura) <span className="text-emerald-400">*</span>
              </label>
              <textarea
                id="briefing-textarea-businessSummary"
                name="businessSummary"
                required
                rows={3}
                placeholder="Ex: 'Temos uma clínica odontológica de implantes e facetas com ticket médio de R$3.000. Nosso público-alvo são moradores locais da classe A/B de 35 a 60 anos, e nosso faturamento acontece via agendamento de consultas pelo WhatsApp.'"
                value={formData.businessSummary}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-sm focus:border-sky-500 focus:outline-none transition-all placeholder:text-slate-700 resize-none"
              />
              <span className="block text-[10px] text-slate-500">Ajuda o nosso especialista e a Inteligência Artificial a formular estratégias e criativos sob medida para o seu público.</span>
            </div>

            {/* Textarea: Challenges */}
            <div className="space-y-2 text-left">
              <label className="text-xs sm:text-sm font-semibold text-slate-300">
                Conte-nos as suas principais dificuldades atuais em vendas online <span className="text-slate-500">(Opcional)</span>
              </label>
              <textarea
                id="briefing-textarea-challenges"
                name="challenges"
                rows={3}
                placeholder="Ex: 'Invisto R$ 1000/mês, mas só chegam pessoas curiosas sem poder aquisitivo' ou 'Até geramos contatos, mas nenhum fecha contrato'..."
                value={formData.challenges}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-sm focus:border-sky-500 focus:outline-none transition-all placeholder:text-slate-700 resize-none"
              />
            </div>

            {/* Disclaimer & Submit button */}
            <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[10px] text-slate-500 text-center sm:text-left">
                🔒 Seus dados são confidenciais e utilizados apenas para gerar a recomendação baseada das diretrizes de alta performance da especialista "Anúncios Online e Vendas".
              </span>

              <button
                id="briefing-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-sky-500 to-blue-600 text-white text-sm font-bold shadow-lg shadow-sky-500/10 hover:shadow-sky-500/30 transition-all hover:-translate-y-0.5 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:pointer-events-none"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Nossa IA está elaborando...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4.5 h-4.5 text-yellow-300 animate-pulse" />
                    <span>Gerar Diagnóstico Grátis</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </section>
  );
}
