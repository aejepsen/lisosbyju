import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Search, Leaf, Zap, Flame, Calendar, Check, Sparkles, ArrowRight } from "lucide-react";

interface MethodSectionProps {
  onOpenBooking: () => void;
}

export const MethodSection: React.FC<MethodSectionProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(1);

  const getStepIcon = (iconName: string, isSelected: boolean) => {
    const className = `w-6 h-6 ${isSelected ? "text-amber-950" : "text-stone-600"}`;
    switch (iconName) {
      case "Search":
        return <Search className={className} />;
      case "Leaf":
        return <Leaf className={className} />;
      case "Zap":
        return <Zap className={className} />;
      case "Flame":
        return <Flame className={className} />;
      case "Calendar":
        return <Calendar className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  const steps = t.method.steps;
  const currentStepData = steps.find((s) => s.id === activeStep) || steps[0];

  return (
    <section id="metodo" className="py-20 lg:py-28 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{t.method.badge}</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t.method.titlePrefix}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400">
              {t.method.titleHighlight}
            </span>
          </h2>
          
          <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
            {t.method.description}
          </p>
        </div>

        {/* 5 Step Indicator Navigation Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {steps.map((step) => {
            const isSelected = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 border focus:outline-none cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 text-stone-950 border-amber-300 shadow-lg shadow-amber-500/20 scale-[1.02]"
                    : "bg-stone-800/80 hover:bg-stone-800 text-stone-300 border-stone-700/80 hover:border-stone-600"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                      isSelected ? "bg-stone-950 text-amber-300" : "bg-stone-700 text-stone-300"
                    }`}
                  >
                    0{step.id}
                  </span>
                  {getStepIcon(step.iconName, isSelected)}
                </div>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-wider ${isSelected ? "text-stone-900" : "text-amber-400/80"}`}>
                    {step.subtitle}
                  </p>
                  <p className={`text-sm font-bold truncate mt-0.5 ${isSelected ? "text-stone-950" : "text-white"}`}>
                    {step.title.split(":")[1] || step.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Card */}
        <div className="bg-stone-800/90 rounded-3xl border border-stone-700 p-6 sm:p-10 shadow-2xl backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Step Info */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-bold">
                  {currentStepData.badge}
                </span>
                {currentStepData.duration && (
                  <span className="px-3 py-1 rounded-full bg-stone-700 text-stone-300 text-xs font-medium">
                    ⏱️ {currentStepData.duration}
                  </span>
                )}
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug">
                {currentStepData.title}
              </h3>

              <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
                {currentStepData.description}
              </p>

              {/* Highlight Callout Box */}
              <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-amber-400 text-stone-950 flex items-center justify-center flex-shrink-0 font-bold">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">{t.method.protocolGuarantee}</p>
                  <p className="text-sm text-stone-200 mt-0.5">{currentStepData.highlight}</p>
                </div>
              </div>

              {/* Interactive Step Navigator buttons */}
              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.method.bookTreatment}</span>
                </button>

                {activeStep < 5 && (
                  <button
                    onClick={() => setActiveStep((prev) => Math.min(5, prev + 1))}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors"
                  >
                    <span>{t.method.nextStep}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>

            {/* Right: Step Visual Representation Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden bg-stone-900 border border-stone-700 p-6 text-stone-100 shadow-xl">
                <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs font-mono text-stone-400">{t.method.protocolNumber}{activeStep}</span>
                </div>

                <div className="py-6 space-y-4">
                  {activeStep === 1 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                        <span>Análise de Porosidade:</span>
                        <span className="text-amber-400 font-bold">100% Personalizado</span>
                      </div>
                      <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-400 h-full w-4/5 rounded-full" />
                      </div>
                      <p className="text-xs text-stone-400">
                        {currentStepData.description}
                      </p>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                        <span>Fórmula Botânica:</span>
                        <span className="text-emerald-400 font-bold">0% Formol / 100% Orgânico</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="p-2.5 rounded-lg bg-stone-800/80 border border-stone-700">
                          <p className="font-bold text-white">🌿 Aminoácidos</p>
                          <p className="text-stone-400">Repara a fibra</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-stone-800/80 border border-stone-700">
                          <p className="font-bold text-white">✨ Cero Humo</p>
                          <p className="text-stone-400">Sem ardência</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStep === 3 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                        <span>Fototerapia UV / LED:</span>
                        <span className="text-purple-400 font-bold">Activación Profunda</span>
                      </div>
                      <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/40 text-xs text-purple-200">
                        <p className="font-bold flex items-center gap-1.5">
                          <Zap className="w-4 h-4 text-purple-400" />
                          Longitud de Onda Terapéutica
                        </p>
                        <p className="text-[11px] text-purple-300/80 mt-1">
                          Sella la queratina en el córtex para un brillo tridimensional permanente.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeStep === 4 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                        <span>Sellado de Nanotitanio:</span>
                        <span className="text-amber-400 font-bold">Control Térmico</span>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-800 border border-stone-700 text-xs">
                        <p className="text-stone-300">
                          Alineación mecha por mecha a temperatura justa para no resecar las puntas.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeStep === 5 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                        <span>Durabilidade:</span>
                        <span className="text-emerald-400 font-bold">120 Días de Liso</span>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200">
                        <p className="font-bold">✨ Retoque Exclusivo en la Raíz</p>
                        <p className="text-[11px] text-emerald-300/80 mt-1">
                          Solo tratas los 4-6 cm nuevos de crecimiento. El largo se mantiene sano e hidratado.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-stone-800 flex items-center justify-between text-[11px] text-stone-400">
                  <span>Marca Registrada</span>
                  <span className="text-amber-400 font-semibold">@lisosbyju</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
