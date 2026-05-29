import { useState } from "react";
import { FAQ_DATA } from "../data";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section id="faq" className="py-24 bg-[#090D1A] relative border-t border-white/5 text-left">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400 mb-2">
            Perguntas & Objeções
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Tirando Todas as Suas Dúvidas
          </h3>
          <p className="mt-3 text-slate-400 max-w-2xl mx-auto text-sm">
            Tudo o que você precisa entender sobre investimentos, prazos, plataformas e como operamos para garantir o caixa do seu negócio no azul.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 w-full">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                id={`faq-item-${index}`}
                key={index}
                className="rounded-2xl bg-slate-900/60 border border-white/5 overflow-hidden hover:border-white/10 transition-all w-full"
              >
                {/* Accordion Toggle Header */}
                <button
                  id={`faq-btn-${index}`}
                  onClick={() => toggleIndex(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center space-x-3 text-left">
                    <HelpCircle className="w-5 h-5 text-sky-400 shrink-0" />
                    <span className="font-display font-semibold text-white text-sm sm:text-base">
                      {item.question}
                    </span>
                  </div>
                  <div className="shrink-0 p-1 rounded-lg bg-slate-950 text-slate-400">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-sky-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {/* Accordion Expandable Answer Body */}
                <div
                  id={`faq-answer-container-${index}`}
                  className={`transition-all duration-300 ${
                    isOpen ? "max-h-[300px] border-t border-white/5" : "max-h-0 pointer-events-none"
                  } overflow-hidden`}
                >
                  <div className="p-5 sm:p-6 bg-slate-950/20 text-slate-300 text-xs sm:text-sm leading-relaxed font-sans font-normal">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
