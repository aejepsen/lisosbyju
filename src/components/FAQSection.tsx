import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from "lucide-react";

interface FAQSectionProps {
  onOpenBooking: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = t.faq.items;

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-100 text-stone-800 text-xs sm:text-sm font-semibold">
            <HelpCircle className="w-4 h-4 text-stone-600" />
            <span>{t.faq.badge}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            {t.faq.titlePrefix}
            <span className="text-amber-800">{t.faq.titleHighlight}</span>
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            {t.faq.description}
          </p>
        </div>

        {/* Accordion items */}
        <div className="space-y-4">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-amber-50/40 border-amber-300 shadow-sm"
                    : "bg-stone-50/60 border-stone-200 hover:border-stone-300"
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-stone-900 leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      isOpen ? "bg-amber-400 text-stone-950" : "bg-stone-200 text-stone-600"
                    }`}
                  >
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm text-stone-700 leading-relaxed border-t border-amber-200/50 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unresolved doubt box */}
        <div className="mt-12 p-6 rounded-3xl bg-stone-100 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-sm font-bold text-stone-900">{t.faq.doubtTitle}</p>
            <p className="text-xs text-stone-600 mt-0.5">
              {t.faq.doubtDesc}
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-all shadow-sm flex-shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.faq.doubtBtn}</span>
          </button>
        </div>

      </div>
    </section>
  );
};
