import React, { useState, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Calendar, ChevronLeft, ChevronRight, Eye } from "lucide-react";

interface BeforeAfterSliderProps {
  onOpenBooking: () => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();
  const [selectedCase, setSelectedCase] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const items = t.beforeAfter.items;
  const currentCase = items[selectedCase] || items[0];

  const handleSliderMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleSliderMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleSliderMove(e.clientX);
    }
  };

  return (
    <section id="antes-despues" className="py-20 lg:py-28 bg-stone-50 border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-semibold">
            <Eye className="w-4 h-4 text-amber-700" />
            <span>{t.beforeAfter.badge}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            {t.beforeAfter.titlePrefix}
            <span className="text-amber-800">{t.beforeAfter.titleHighlight}</span>
          </h2>

          <p className="text-base sm:text-lg text-stone-600">
            {t.beforeAfter.description}
          </p>
        </div>

        {/* Case Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {items.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedCase(idx);
                setSliderPosition(50);
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCase === idx
                  ? "bg-stone-900 text-white shadow-md scale-105"
                  : "bg-white text-stone-700 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              {t.beforeAfter.casePrefix} 0{idx + 1}: {item.title}
            </button>
          ))}
        </div>

        {/* Main Interactive Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Comparison Slider Box (7 cols) */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative h-[380px] sm:h-[460px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white select-none cursor-ew-resize bg-stone-900"
            >
              {/* "AFTER" Image (Full background) */}
              <img
                src={currentCase.afterImg}
                alt={`Depois: ${currentCase.title}`}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-emerald-600/90 backdrop-blur-sm text-white text-xs font-bold shadow-md z-10">
                {t.beforeAfter.afterTag}
              </div>

              {/* "BEFORE" Image (Clipped overlay) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={currentCase.beforeImg}
                  alt={`Antes: ${currentCase.title}`}
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{
                    width: containerRef.current ? `${containerRef.current.clientWidth}px` : "100%",
                    height: "100%"
                  }}
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-900/90 backdrop-blur-sm text-white text-xs font-bold shadow-md z-10">
                  {t.beforeAfter.beforeTag}
                </div>
              </div>

              {/* Central Divider Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-stone-900 shadow-xl flex items-center justify-center text-stone-900">
                  <div className="flex items-center gap-0.5">
                    <ChevronLeft className="w-3.5 h-3.5 text-stone-900" />
                    <ChevronRight className="w-3.5 h-3.5 text-stone-900" />
                  </div>
                </div>
              </div>

              {/* Bottom Touch Hint Pill */}
              <div className="absolute bottom-4 inset-x-0 flex justify-center pointer-events-none z-10">
                <span className="px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium border border-white/20">
                  {t.beforeAfter.dragHint}
                </span>
              </div>
            </div>
          </div>

          {/* Details & Story Box (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-widest">
                {t.beforeAfter.diagnosticTitle}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                {currentCase.title}
              </h3>
              <p className="text-xs text-stone-500 font-semibold mt-1">
                {currentCase.clientName} • {currentCase.hairType}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {currentCase.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-bold"
                >
                  ✓ {tag}
                </span>
              ))}
            </div>

            {/* Problem & Transformation */}
            <div className="space-y-3.5 text-sm">
              <div className="p-3.5 rounded-xl bg-white border border-stone-200 shadow-xs">
                <p className="text-xs font-bold text-red-700 uppercase tracking-wide">{t.beforeAfter.challengeTitle}</p>
                <p className="text-stone-700 mt-0.5 leading-relaxed">{currentCase.challenge}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 shadow-xs">
                <p className="text-xs font-bold text-emerald-800 uppercase tracking-wide">{t.beforeAfter.resultTitle}</p>
                <p className="text-stone-800 mt-0.5 leading-relaxed">{currentCase.solution}</p>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={onOpenBooking}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-sm shadow-md transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.beforeAfter.ctaButton}</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
