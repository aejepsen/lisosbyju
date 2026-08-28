import React, { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Clock, Sparkles, Calendar } from "lucide-react";
import { SavingsResult } from "../types";

interface TimeSavingsCalculatorProps {
  onOpenBooking: () => void;
}

export const TimeSavingsCalculator: React.FC<TimeSavingsCalculatorProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();
  const [sessionsPerWeek, setSessionsPerWeek] = useState(4);
  const [minutesPerSession, setMinutesPerSession] = useState(45);
  const [monthlyProductCost, setMonthlyProductCost] = useState(60);

  const [savings, setSavings] = useState<SavingsResult>({
    traditional_hours_spent_4_months: 52,
    lisos_hours_spent_4_months: 5.7,
    hours_saved_in_4_months: 46.3,
    days_of_life_saved: 1.9,
    product_cost_saved_usd: 180
  });

  useEffect(() => {
    const fetchSavings = async () => {
      try {
        const res = await fetch("/api/savings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionsPerWeek,
            minutesPerSession,
            monthlyProductCost
          })
        });
        const data = await res.json();
        if (data.success) {
          setSavings(data.data);
        }
      } catch {
        // Fallback local calc
        const weeks = 17.33;
        const totalSessions = sessionsPerWeek * weeks;
        const totalMinutes = totalSessions * minutesPerSession;
        const totalHours = Math.round((totalMinutes / 60) * 10) / 10;
        const lisosHours = Math.round(((totalSessions * 5) / 60) * 10) / 10;
        const saved = Math.max(0, Math.round((totalHours - lisosHours) * 10) / 10);
        setSavings({
          traditional_hours_spent_4_months: totalHours,
          lisos_hours_spent_4_months: lisosHours,
          hours_saved_in_4_months: saved,
          days_of_life_saved: Math.round((saved / 24) * 10) / 10,
          product_cost_saved_usd: Math.round(monthlyProductCost * 4 * 0.75)
        });
      }
    };

    fetchSavings();
  }, [sessionsPerWeek, minutesPerSession, monthlyProductCost]);

  return (
    <section id="calculadora" className="py-20 lg:py-28 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>{t.calculator.badge}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t.calculator.titlePrefix}
            <span className="text-amber-400">{t.calculator.titleHighlight}</span>
            {t.calculator.titleSuffix}
          </h2>

          <p className="text-stone-300 text-sm sm:text-base">
            {t.calculator.description}
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Left: Interactive Controls (6 cols) */}
          <div className="lg:col-span-6 bg-stone-800/80 rounded-3xl border border-stone-700 p-6 sm:p-8 space-y-6 backdrop-blur-sm shadow-xl">
            <h3 className="font-serif text-xl font-bold text-white border-b border-stone-700 pb-3">
              {t.calculator.routineTitle}
            </h3>

            {/* Slider 1: Sessions per week */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-stone-300">{t.calculator.slider1Title}</span>
                <span className="text-amber-400 font-bold">{t.calculator.slider1Value(sessionsPerWeek)}</span>
              </div>
              <input
                type="range"
                min="1"
                max="7"
                step="1"
                value={sessionsPerWeek}
                onChange={(e) => setSessionsPerWeek(Number(e.target.value))}
                className="w-full h-2 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[11px] text-stone-500">
                <span>{t.calculator.slider1Min}</span>
                <span>{t.calculator.slider1Mid}</span>
                <span>{t.calculator.slider1Max}</span>
              </div>
            </div>

            {/* Slider 2: Minutes per session */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-stone-300">{t.calculator.slider2Title}</span>
                <span className="text-amber-400 font-bold">{t.calculator.slider2Value(minutesPerSession)}</span>
              </div>
              <input
                type="range"
                min="15"
                max="90"
                step="5"
                value={minutesPerSession}
                onChange={(e) => setMinutesPerSession(Number(e.target.value))}
                className="w-full h-2 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[11px] text-stone-500">
                <span>{t.calculator.slider2Min}</span>
                <span>{t.calculator.slider2Mid}</span>
                <span>{t.calculator.slider2Max}</span>
              </div>
            </div>

            {/* Slider 3: Monthly product spending */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-stone-300">{t.calculator.slider3Title}</span>
                <span className="text-amber-400 font-bold">{t.calculator.slider3Value(monthlyProductCost)}</span>
              </div>
              <input
                type="range"
                min="20"
                max="150"
                step="10"
                value={monthlyProductCost}
                onChange={(e) => setMonthlyProductCost(Number(e.target.value))}
                className="w-full h-2 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[11px] text-stone-500">
                <span>$20</span>
                <span>$60</span>
                <span>$150</span>
              </div>
            </div>
          </div>

          {/* Right: Results Showcase (6 cols) */}
          <div className="lg:col-span-6 bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 text-stone-950 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-950 text-amber-300 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.calculator.savingsBadge}</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-950">
                +{savings.hours_saved_in_4_months} {t.calculator.hoursUnit}
              </h3>
              <p className="text-xs sm:text-sm text-stone-900 font-medium">
                {t.calculator.daysSavedText(savings.days_of_life_saved)}
              </p>
            </div>

            {/* Stat Mini Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-stone-900/10 shadow-xs">
                <p className="text-[11px] font-bold text-stone-600 uppercase">{t.calculator.productSavingsTitle}</p>
                <p className="text-xl font-extrabold text-emerald-800 mt-0.5">
                  ~${savings.product_cost_saved_usd} USD
                </p>
                <p className="text-[10px] text-stone-500 mt-0.5">{t.calculator.productSavingsDesc}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-stone-900/10 shadow-xs">
                <p className="text-[11px] font-bold text-stone-600 uppercase">{t.calculator.hairHealthTitle}</p>
                <p className="text-xl font-extrabold text-purple-900 mt-0.5">
                  {t.calculator.hairHealthValue}
                </p>
                <p className="text-[10px] text-stone-500 mt-0.5">{t.calculator.hairHealthDesc}</p>
              </div>
            </div>

            {/* Quick Summary comparison */}
            <div className="p-3.5 rounded-2xl bg-stone-950 text-white text-xs space-y-1.5">
              <div className="flex justify-between text-stone-400">
                <span>{t.calculator.traditionalTimeLabel}</span>
                <span className="line-through text-red-400">{savings.traditional_hours_spent_4_months} {t.calculator.hoursUnit.toLowerCase()}</span>
              </div>
              <div className="flex justify-between text-amber-300 font-bold">
                <span>{t.calculator.lisosTimeLabel}</span>
                <span>{savings.lisos_hours_spent_4_months} {t.calculator.hoursUnit.toLowerCase()}</span>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={onOpenBooking}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-stone-950 hover:bg-stone-900 text-white font-bold text-sm shadow-xl transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>{t.calculator.ctaButton}</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
