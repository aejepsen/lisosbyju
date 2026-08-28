import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Sparkles, Instagram, Phone, Clock, Heart, ShieldCheck } from "lucide-react";

interface FooterProps {
  onOpenBooking: () => void;
  onOpenDashboard: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenDashboard }) => {
  const { t } = useLanguage();
  const footerT = t.footer;

  return (
    <footer id="footer" className="bg-stone-950 text-stone-300 border-t border-stone-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800/80">
          
          {/* Col 1: Brand & Bio (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center text-stone-950 font-bold shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Lisos by Jú
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm">
              {footerT.brandDesc}
            </p>

            {/* Social Pill */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com/lisosbyju"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 text-xs font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                <span>{footerT.instagramBtn}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-wider text-white">{footerT.navTitle}</p>
            <ul className="space-y-2 text-stone-400">
              <li>
                <a href="#metodo" className="hover:text-amber-400 transition-colors">{t.header.nav.method}</a>
              </li>
              <li>
                <a href="#antes-despues" className="hover:text-amber-400 transition-colors">{t.header.nav.beforeAfter}</a>
              </li>
              <li>
                <a href="#diagnostico" className="hover:text-amber-400 transition-colors">{t.header.nav.diagnostic}</a>
              </li>
              <li>
                <a href="#calculadora" className="hover:text-amber-400 transition-colors">{t.header.nav.calculator}</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-amber-400 transition-colors">{t.header.nav.faq}</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Safe Guarantees (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-wider text-white">{footerT.guaranteesTitle}</p>
            <ul className="space-y-2 text-stone-400">
              {footerT.guarantees.map((g, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Location & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-wider text-white">{footerT.hoursTitle}</p>
            
            <div className="space-y-2 text-stone-400">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{footerT.schedule}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{footerT.whatsappText}</span>
              </div>
            </div>

            <button
              onClick={onOpenBooking}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-400 text-stone-950 font-bold text-xs shadow-md hover:bg-amber-300 transition-colors cursor-pointer"
            >
              <span>{footerT.bookBtn}</span>
            </button>
          </div>

        </div>

        {/* Bottom copyright & admin portal trigger */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>{footerT.copyright(new Date().getFullYear())}</p>
          
          <div className="flex items-center gap-4">
            <button
              onClick={onOpenDashboard}
              className="hover:text-stone-400 text-[11px] underline cursor-pointer"
            >
              {footerT.staffAccess}
            </button>
            <span>•</span>
            <span className="flex items-center gap-1 text-stone-400">
              <Heart className="w-3 h-3 text-pink-500 fill-pink-500" />
              <span>{footerT.madeWith}</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
