import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Star, CheckCircle2, MessageCircle } from "lucide-react";

interface TestimonialsSectionProps {
  onOpenBooking: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();
  const items = t.testimonials.items;

  return (
    <section id="testimonios" className="py-20 lg:py-28 bg-stone-50 border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-semibold">
            <Star className="w-4 h-4 text-amber-600 fill-amber-500" />
            <span>{t.testimonials.badge}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            {t.testimonials.titlePrefix}
            <span className="text-amber-800">{t.testimonials.titleHighlight}</span>
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            {t.testimonials.description}
          </p>
        </div>

        {/* 3 Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-white p-7 border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-stone-400 font-medium">{item.timeAgo}</span>
                </div>

                <p className="text-sm text-stone-700 leading-relaxed italic">
                  &quot;{item.comment}&quot;
                </p>
              </div>

              {/* Author info */}
              <div className="pt-5 mt-6 border-t border-stone-100 flex items-center gap-3.5">
                <img
                  src={item.avatarUrl}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-amber-400/50"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-bold text-stone-900 truncate">{item.name}</p>
                    {item.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] text-stone-500">{item.location}</p>
                  <p className="text-[10px] text-amber-800 font-semibold">{item.event}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-16 text-center">
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm sm:text-base shadow-xl transition-transform hover:scale-105 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            <span>{t.testimonials.ctaButton}</span>
          </button>
        </div>

      </div>
    </section>
  );
};
