import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Sun, Sparkles, PartyPopper, Clock, Instagram, Heart, ArrowRight } from "lucide-react";

interface LifestyleGalleryProps {
  onOpenBooking: () => void;
}

export const LifestyleGallery: React.FC<LifestyleGalleryProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Sun":
        return <Sun className="w-5 h-5 text-amber-600" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-amber-700" />;
      case "PartyPopper":
        return <PartyPopper className="w-5 h-5 text-purple-600" />;
      case "Clock":
        return <Clock className="w-5 h-5 text-emerald-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-600" />;
    }
  };

  const scenarios = t.lifestyle.scenarios;

  return (
    <section id="lifestyle" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-900 text-xs sm:text-sm font-semibold">
            <Heart className="w-4 h-4 text-pink-600 fill-pink-500" />
            <span>{t.lifestyle.badge}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            {t.lifestyle.titlePrefix}
            <span className="text-amber-800">{t.lifestyle.titleHighlight}</span>
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            {t.lifestyle.description}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {scenarios.map((item) => (
            <div
              key={item.id}
              className={`rounded-3xl p-6 bg-gradient-to-br ${item.bgColor} border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-white shadow-xs flex items-center justify-center">
                    {getIcon(item.icon)}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/90 text-stone-800 text-[11px] font-bold shadow-2xs border border-stone-200/60">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-amber-900 mt-1">
                    {item.tagline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-stone-200/60">
                <button
                  onClick={onOpenBooking}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white hover:bg-stone-900 hover:text-white text-stone-800 text-xs font-bold border border-stone-200 shadow-2xs transition-colors cursor-pointer"
                >
                  <span>{t.lifestyle.availabilityBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram proof social banner */}
        <div className="mt-14 p-6 rounded-3xl bg-stone-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-pink-500 flex items-center justify-center text-white flex-shrink-0 shadow-md">
              <Instagram className="w-6 h-6" />
            </div>
            <div>
              <p className="text-base font-bold">{t.lifestyle.socialBannerTitle}</p>
              <p className="text-xs sm:text-sm text-stone-400">
                {t.lifestyle.socialBannerDesc}
              </p>
            </div>
          </div>

          <a
            href="https://instagram.com/lisosbyju"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-stone-950 hover:bg-amber-300 font-bold text-xs sm:text-sm transition-all shadow-md flex-shrink-0"
          >
            <Instagram className="w-4 h-4 text-pink-600" />
            <span>{t.lifestyle.socialBannerBtn}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
