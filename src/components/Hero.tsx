import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Sparkles, Calendar, ArrowRight, ShieldCheck, CheckCircle2, Star, Zap } from "lucide-react";

interface HeroProps {
  onOpenBooking: () => void;
  onOpenQuiz: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenQuiz }) => {
  const { t } = useLanguage();

  return (
    <section id="hero-section" className="relative overflow-hidden bg-gradient-to-b from-amber-50/60 via-stone-50 to-white pt-10 pb-20 lg:pt-16 lg:pb-28">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-amber-200/30 via-purple-200/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-amber-100/40 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>{t.hero.badgeMethod}</span>
              <span className="text-amber-400">•</span>
              <span className="font-bold text-amber-950">{t.hero.badgeFree}</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.15]">
              {t.hero.headlinePrefix}
              <span className="relative inline-block text-amber-800">
                {t.hero.headlineHighlight}
                <svg className="absolute -bottom-1 left-0 w-full text-amber-400/70" viewBox="0 0 100 8" preserveAspectRatio="none" style={{ height: "6px" }}>
                  <path d="M0,5 Q50,0 100,5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
              {t.hero.headlineSuffix}
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-stone-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero.subheadline}
            </p>

            {/* 3 Core Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-1 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-200/80 shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-stone-900">{t.hero.badges.freeTitle}</p>
                  <p className="text-[11px] text-stone-500">{t.hero.badges.freeDesc}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-200/80 shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-stone-900">{t.hero.badges.uvTitle}</p>
                  <p className="text-[11px] text-stone-500">{t.hero.badges.uvDesc}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-200/80 shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-stone-900">{t.hero.badges.rootTitle}</p>
                  <p className="text-[11px] text-stone-500">{t.hero.badges.rootDesc}</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-cta-agendar"
                onClick={onOpenBooking}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-base font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>{t.hero.ctaBooking}</span>
              </button>

              <button
                id="hero-cta-quiz"
                onClick={onOpenQuiz}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-base font-semibold text-stone-700 bg-white hover:bg-stone-50 border border-stone-300/80 hover:border-amber-400 shadow-xs transition-all hover:scale-[1.01] cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{t.hero.ctaQuiz}</span>
                <ArrowRight className="w-4 h-4 text-stone-400" />
              </button>
            </div>

            {/* Social Proof Star Review Box */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-3 border-t border-stone-200/60">
              <div className="flex -space-x-2">
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="Cliente Lisos by Jú"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80"
                  alt="Cliente Lisos by Jú"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80"
                  alt="Cliente Lisos by Jú"
                />
                <div className="h-9 w-9 rounded-full bg-amber-100 ring-2 ring-white flex items-center justify-center text-xs font-bold text-amber-800">
                  +1.2k
                </div>
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-stone-900 ml-1">4.9 / 5.0</span>
                </div>
                <p className="text-xs text-stone-500 font-medium">
                  {t.hero.socialProof}
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Card with Hair Motion & Glass Texture */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-amber-400 via-purple-300 to-amber-200 opacity-40 blur-lg" />
              
              <div className="relative rounded-2xl overflow-hidden bg-stone-900 border border-stone-200/50 shadow-2xl">
                {/* Main Showcase Image */}
                <div className="relative h-[440px] sm:h-[480px] w-full overflow-hidden">
                  <img
                    src="/depois.png"
                    alt="Resultado Alisado Lisos by Jú"
                    className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent" />
                  
                  {/* Top Floating Badge */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{t.hero.cardBadge}</span>
                  </div>

                  {/* Top Right Duration Tag */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-amber-400 text-stone-950 text-xs font-bold shadow-md">
                    {t.hero.cardDuration}
                  </div>

                  {/* Bottom Information Card on image */}
                  <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/80 shadow-lg text-left">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-xs">
                          Jú
                        </div>
                        <div>
                          <p className="text-xs font-bold text-stone-900">{t.hero.cardTechniqueTitle}</p>
                          <p className="text-[10px] text-amber-800 font-semibold">Lisos by Jú • @lisosbyju</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        {t.hero.cardGlassTag}
                      </span>
                    </div>

                    <p className="text-xs text-stone-600 italic">
                      {t.hero.cardQuote}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                      <span>✓ {t.hero.cardFeatures[0]}</span>
                      <span>✓ {t.hero.cardFeatures[1]}</span>
                      <span>✓ {t.hero.cardFeatures[2]}</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Floating Testimonial Pill */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 items-center gap-3 p-3.5 rounded-2xl bg-white border border-stone-200 shadow-xl max-w-xs z-20">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900">{t.hero.cardFloatingTitle}</p>
                  <p className="text-[11px] text-stone-500">{t.hero.cardFloatingDesc}</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
