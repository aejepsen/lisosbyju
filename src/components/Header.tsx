import React, { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";
import { Sparkles, Calendar, Instagram, Menu, X, UserCheck } from "lucide-react";

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenDashboard: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onOpenDashboard }) => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Notification Announcement Bar */}
      <div id="top-announcement" className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-amber-200 text-xs font-medium py-2 px-4 text-center tracking-wide flex items-center justify-center gap-2 border-b border-amber-800/30">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>
          <strong>{t.header.announcementHighlight}</strong> {t.header.announcement.replace(t.header.announcementHighlight, "").trim()}
        </span>
        <span className="hidden md:inline-block text-amber-400/60">•</span>
        <span className="hidden md:inline-block text-stone-300">
          {t.header.announcementAction}
        </span>
      </div>

      {/* Main Sticky Header */}
      <header
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-200/80 py-3"
            : "bg-white/80 backdrop-blur-sm border-b border-stone-100 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            id="brand-logo"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 flex items-center justify-center text-stone-900 shadow-md shadow-amber-900/10 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="font-serif text-2xl font-bold tracking-tight text-stone-900 leading-none">
                  Lisos by Jú
                </span>
              </div>
              <span className="text-[10px] tracking-widest text-amber-800 font-semibold uppercase">
                {t.header.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600">
            <button
              id="nav-metodo"
              onClick={() => scrollToSection("metodo")}
              className="hover:text-amber-700 transition-colors focus:outline-none cursor-pointer"
            >
              {t.header.nav.method}
            </button>
            <button
              id="nav-antes-despues"
              onClick={() => scrollToSection("antes-despues")}
              className="hover:text-amber-700 transition-colors focus:outline-none cursor-pointer"
            >
              {t.header.nav.beforeAfter}
            </button>
            <button
              id="nav-diagnostico"
              onClick={() => scrollToSection("diagnostico")}
              className="hover:text-amber-700 transition-colors focus:outline-none cursor-pointer"
            >
              {t.header.nav.diagnostic}
            </button>
            <button
              id="nav-calculadora"
              onClick={() => scrollToSection("calculadora")}
              className="hover:text-amber-700 transition-colors focus:outline-none cursor-pointer"
            >
              {t.header.nav.calculator}
            </button>
            <button
              id="nav-lifestyle"
              onClick={() => scrollToSection("lifestyle")}
              className="hover:text-amber-700 transition-colors focus:outline-none cursor-pointer"
            >
              {t.header.nav.lifestyle}
            </button>
            <button
              id="nav-faq"
              onClick={() => scrollToSection("faq")}
              className="hover:text-amber-700 transition-colors focus:outline-none cursor-pointer"
            >
              {t.header.nav.faq}
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Selector Dropdown */}
            <LanguageSelector variant="header" />

            {/* Instagram Pill */}
            <a
              id="header-instagram-link"
              href="https://instagram.com/lisosbyju"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-600" />
              <span>@lisosbyju</span>
            </a>

            {/* Staff / CRM Portal Button */}
            <button
              id="header-crm-btn"
              onClick={onOpenDashboard}
              title={t.header.staffTitle}
              className="p-2 rounded-full text-stone-500 hover:text-amber-800 hover:bg-amber-50 transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
            </button>

            {/* Primary Booking CTA */}
            <button
              id="header-cta-booking"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-sm shadow-amber-500/20 hover:shadow-amber-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.header.bookBtn}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex sm:hidden items-center gap-2">
            <LanguageSelector variant="header" />
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:bg-stone-100 focus:outline-none"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="sm:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-5 space-y-4 shadow-lg">
            {/* Mobile Language Switcher */}
            <div>
              <p className="text-[10px] uppercase font-bold text-stone-400 mb-1.5">Idioma / Language</p>
              <LanguageSelector variant="mobile" />
            </div>

            <div className="flex flex-col space-y-2.5 text-base font-medium text-stone-800">
              <button
                onClick={() => scrollToSection("metodo")}
                className="text-left py-2 px-3 rounded-lg hover:bg-stone-50"
              >
                {t.header.nav.method}
              </button>
              <button
                onClick={() => scrollToSection("antes-despues")}
                className="text-left py-2 px-3 rounded-lg hover:bg-stone-50"
              >
                {t.header.nav.beforeAfter}
              </button>
              <button
                onClick={() => scrollToSection("diagnostico")}
                className="text-left py-2 px-3 rounded-lg hover:bg-stone-50"
              >
                {t.header.nav.diagnostic}
              </button>
              <button
                onClick={() => scrollToSection("calculadora")}
                className="text-left py-2 px-3 rounded-lg hover:bg-stone-50"
              >
                {t.header.nav.calculator}
              </button>
              <button
                onClick={() => scrollToSection("lifestyle")}
                className="text-left py-2 px-3 rounded-lg hover:bg-stone-50"
              >
                {t.header.nav.lifestyle}
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-left py-2 px-3 rounded-lg hover:bg-stone-50"
              >
                {t.header.nav.faq}
              </button>
            </div>

            <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-400 text-stone-950 font-bold text-sm shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.header.bookBtn}</span>
              </button>

              <a
                href="https://instagram.com/lisosbyju"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-sm font-semibold hover:bg-stone-50"
              >
                <Instagram className="w-4 h-4 text-pink-600" />
                <span>@lisosbyju</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
