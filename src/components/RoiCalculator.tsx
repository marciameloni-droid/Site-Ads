import { useState } from "react";
import { Calculator, HelpCircle, ArrowUpRight, TrendingUp, Sparkles, DollarSign } from "lucide-react";

export default function RoiCalculator() {
  const [budget, setBudget] = useState<number>(600);
  const [cpc, setCpc] = useState<number>(1.2);
  const [trafficConv, setTrafficConv] = useState<number>(8); // Conversion rate of clicks to leads
  const [closeRate, setCloseRate] = useState<number>(15); // Conversion rate of leads to clients
  const [ticketPrice, setTicketPrice] = useState<number>(2000);

  // Computations
  const expectedClicks = Math.floor(budget / cpc);
  const expectedLeads = Math.floor(expectedClicks * (trafficConv / 100));
  const expectedSales = Math.floor(expectedLeads * (closeRate / 100));
  const expectedRevenue = expectedSales * ticketPrice;
  const netProfit = expectedRevenue - budget;
  const roas = budget > 0 ? (expectedRevenue / budget).toFixed(1) : "0.0";
  const cac = expectedSales > 0 ? Math.floor(budget / expectedSales) : 0;

  return (
    <section id="calculadora" className="py-24 bg-[#090D1A] relative border-b border-white/5 text-left">
      <div className="absolute inset-0 bg-[radial-gradient(#10b98103_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
            Simulador de Crescimento
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Calcule o Retorno Potencial dos Seus Anúncios
          </h3>
          <p className="mt-4 text-slate-400">
            Ajuste os parâmetros abaixo baseados na realidade do seu negócio e descubra como pequenos incrementos em tráfego qualificado multiplicam seu faturamento comercial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start w-full">
          
          {/* Controls Panel */}
          <div className="lg:col-span-5 space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-2xl border border-white/5 backdrop-blur-md">
            <h4 className="flex items-center gap-2 font-display font-semibold text-lg text-white pb-3 border-b border-white/5">
              <Calculator className="w-5 h-5 text-emerald-400" />
              <span>Variáveis de Entrada</span>
            </h4>

            {/* Parameter: Ad spend budget */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium flex items-center gap-1">
                  Investimento Mensal Ads
                  <span className="group relative cursor-pointer" title="Verba reservada para veicular os anúncios nas plataformas">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-500 hover:text-slate-300" />
                  </span>
                </label>
                <div className="text-right">
                  <span className="font-mono text-emerald-400 font-semibold block">R$ {budget.toLocaleString()}</span>
                  <span className="text-[10px] text-slate-400 block font-mono">~R$ {(budget / 30).toFixed(0)} / dia</span>
                </div>
              </div>
              <input
                id="calc-budget-range"
                type="range"
                min="600"
                max="50000"
                step="100"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>R$ 600 (Mín. R$ 20/dia)</span>
                <span>R$ 10k</span>
                <span>R$ 25k</span>
                <span>R$ 50k</span>
              </div>
            </div>

            {/* Parameter: Average CPC */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium flex items-center gap-1">
                  Custo Médio por Clique (CPC)
                  <span className="group relative cursor-pointer" title="Custo aproximado cobrado por clique no seu anúncio. Meta Ads costuma ser mais barato, Google Ads depende do nicho.">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-500 hover:text-slate-300" />
                  </span>
                </label>
                <span className="font-mono text-white font-semibold">R$ {cpc.toFixed(2)}</span>
              </div>
              <input
                id="calc-cpc-range"
                type="range"
                min="0.4"
                max="8.0"
                step="0.1"
                value={cpc}
                onChange={(e) => setCpc(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>R$ 0,40</span>
                <span>R$ 3,00</span>
                <span>R$ 5,00</span>
                <span>R$ 8,00</span>
              </div>
            </div>

            {/* Parameter: Site-to-Lead conversion rate */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium flex items-center gap-1">
                  Taxa de Conversão em Leads
                  <span className="group relative cursor-pointer" title="Percentual de visitantes que clicam e entram em contato via WhatsApp ou preenchem o formulário.">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-500 hover:text-slate-300" />
                  </span>
                </label>
                <span className="font-mono text-white font-semibold">{trafficConv}%</span>
              </div>
              <input
                id="calc-conv-range"
                type="range"
                min="2"
                max="25"
                step="1"
                value={trafficConv}
                onChange={(e) => setTrafficConv(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>2% (Iniciante)</span>
                <span>10% (Ideal)</span>
                <span>20% (Alta LP)</span>
                <span>25%</span>
              </div>
            </div>

            {/* Parameter: Commercial close rate */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium flex items-center gap-1">
                  Taxa de Conversão de Fechamento
                  <span className="group relative cursor-pointer" title="Percentual dos contatos que chegam e seu comercial consegue efetivamente assinar contrato ou vender o serviço.">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-500 hover:text-slate-300" />
                  </span>
                </label>
                <span className="font-mono text-white font-semibold">{closeRate}%</span>
              </div>
              <input
                id="calc-close-range"
                type="range"
                min="5"
                max="40"
                step="1"
                value={closeRate}
                onChange={(e) => setCloseRate(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>5%</span>
                <span>15% (Médio)</span>
                <span>30% (Excelente Comercial)</span>
                <span>40%</span>
              </div>
            </div>

            {/* Parameter: Ticket Médio */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium flex items-center gap-1">
                  Ticket Médio do Serviço / Contrato
                  <span className="group relative cursor-pointer" title="Valor médio que cada cliente fechado paga para a sua empresa.">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-500 hover:text-slate-300" />
                  </span>
                </label>
                <span className="font-mono text-emerald-400 font-semibold">R$ {ticketPrice.toLocaleString()}</span>
              </div>
              <input
                id="calc-price-range"
                type="range"
                min="200"
                max="10000"
                step="100"
                value={ticketPrice}
                onChange={(e) => setTicketPrice(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>R$ 200</span>
                <span>R$ 3.000</span>
                <span>R$ 6.000</span>
                <span>R$ 10.000</span>
              </div>
            </div>
          </div>

          {/* Results dashboard panel */}
          <div className="lg:col-span-7 space-y-6 w-full">
            
            {/* Massive Key Outflow Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              <div className="bg-slate-900 border border-white/5 p-5 rounded-2xl relative shadow-md">
                <span className="text-[10px] text-slate-400 font-mono uppercase">Cliques Estimados</span>
                <span className="block text-2xl font-display font-bold text-white mt-1">
                  {expectedClicks.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500">Visitantes na página</span>
              </div>
              <div className="bg-slate-900 border border-white/5 p-5 rounded-2xl relative shadow-md">
                <span className="text-[10px] text-slate-400 font-mono uppercase">Leads no WhatsApp</span>
                <span className="block text-2xl font-display font-bold text-sky-400 mt-1">
                  {expectedLeads.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500">Contatos qualificados</span>
              </div>
              <div className="bg-slate-900 border border-white/5 p-5 rounded-2xl relative shadow-md">
                <span className="text-[10px] text-slate-400 font-mono uppercase">Clientes Conquistados</span>
                <span className="block text-2xl font-display font-bold text-emerald-400 mt-1">
                  {expectedSales.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500">Vendas assinadas</span>
              </div>
            </div>

            {/* Financial ROI showcase box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/20 border border-emerald-500/10 shadow-2xl relative overflow-hidden w-full">
              <div className="absolute top-0 right-0 p-3 bg-emerald-500/5 rounded-bl-2xl">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>

              <h5 className="text-xs uppercase text-slate-400 tracking-wider font-mono mb-4 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Simulação Financeira de Retorno</span>
              </h5>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end w-full">
                <div>
                  <span className="block text-xs text-slate-400">Faturamento Projetado Bruto</span>
                  <span className="block text-3xl sm:text-4xl font-display font-extrabold text-white mt-1">
                    R$ {expectedRevenue.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-400">Lucro Mensal Estimado (Pós-Ads)</span>
                  <span className="block text-3xl font-display font-extrabold text-emerald-400 mt-1">
                    R$ {netProfit.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Roas & Cac comparison tags */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-sky-400">
                    <span className="font-mono font-bold text-sm">R</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-slate-500 font-semibold tracking-wide">ROAS Estimado</span>
                    <span className="block font-sans font-extrabold text-sm text-slate-200">
                      {roas}x o investimento
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-emerald-400">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-slate-500 font-semibold tracking-wide">CAC Estimado</span>
                    <span className="block font-sans font-extrabold text-sm text-slate-200">
                      R$ {cac.toLocaleString()} por cliente
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Explanatory insights badge */}
            <div className="p-4 rounded-xl bg-slate-900 border border-white/5 text-xs text-slate-400 leading-relaxed space-y-2">
              <p>
                📌 <strong className="text-slate-200">Insights do Gestor de Tráfego:</strong> Se você reduzir seu CPC de R$ {cpc.toFixed(2)} para R$ {(cpc * 0.8).toFixed(2)} através de criativos melhores, ou otimizar seu site para aumentar a conversão de leads em apenas 2%, seu faturamento pode crescer vertiginosamente sem gastar nenhum centavo a mais de anúncios.
              </p>
              <p>
                *Estes números representam estimativas de mercado estatísticas. O resultado final varia conforme a concorrência, copy da oferta, força da marca local e velocidade de resposta do seu atendimento para fechar vendas.
              </p>
            </div>

            <div className="flex justify-end pt-3">
              <a
                id="calc-schedule-meeting"
                href="#briefing"
                className="flex items-center space-x-2 text-sm font-bold text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>Acelerar este resultado na minha empresa</span>
                <ArrowUpRight className="w-4.5 h-4.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
