import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Sparkles, ArrowRight, ArrowLeft, CheckCircle2, Zap, ShieldCheck, Calendar, Clock, MessageSquare } from "lucide-react";
import { HairQuizAnswer, DiagnosticResult } from "../types";

interface HairDiagnosticQuizProps {
  onBookWithDiagnostic: (diagnosticData: { answers: HairQuizAnswer; result: DiagnosticResult; name: string; phone: string }) => void;
}

export const HairDiagnosticQuiz: React.FC<HairDiagnosticQuizProps> = ({ onBookWithDiagnostic }) => {
  const { language, t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<HairQuizAnswer>({
    hairType: "ondulado",
    frizzLevel: "alto",
    chemicalHistory: "mechas",
    stylingFrequency: "diario",
    primaryGoal: "eliminar_frizz"
  });

  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const q1 = t.diagnostic.q1;
  const q2 = t.diagnostic.q2;
  const q3 = t.diagnostic.q3;

  const handleSelect = (field: keyof HairQuizAnswer, value: string) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
    } else {
      calculateDiagnostic();
    }
  };

  const calculateDiagnostic = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hairType: answers.hairType,
          chemicalHistory: answers.chemicalHistory,
          frizzLevel: answers.frizzLevel,
          washingFrequency: answers.stylingFrequency,
          language
        })
      });
      const data = await res.json();
      if (data.success) {
        setResult(data.data);
      } else {
        fallbackDiagnostic();
      }
    } catch {
      fallbackDiagnostic();
    } finally {
      setLoading(false);
      setCurrentStep(4);
    }
  };

  const fallbackDiagnostic = () => {
    if (language === "pt") {
      setResult({
        treatment_type: "Alisamento Orgânico Fotônico 100% Livre de Formol",
        uv_photon_duration_minutes: 15,
        temperature_celsius: 215,
        estimated_salon_duration_hours: 3.0,
        root_retouch_recommended_weeks: 16,
        aftercare_routine: "Shampoo sem sal + Máscara nutritiva a cada 15 dias"
      });
    } else if (language === "en") {
      setResult({
        treatment_type: "100% Formaldehyde-Free Photonic Organic Smoothing",
        uv_photon_duration_minutes: 15,
        temperature_celsius: 215,
        estimated_salon_duration_hours: 3.0,
        root_retouch_recommended_weeks: 16,
        aftercare_routine: "Sulfate-free shampoo + Nourishing hair mask every 2 weeks"
      });
    } else {
      setResult({
        treatment_type: "Alisado Orgánico Fotónico 100% Libre de Formol",
        uv_photon_duration_minutes: 15,
        temperature_celsius: 215,
        estimated_salon_duration_hours: 3.0,
        root_retouch_recommended_weeks: 16,
        aftercare_routine: "Champú sin sal + Mascarilla nutritiva cada 15 días"
      });
    }
  };

  const handleSendToWhatsApp = () => {
    if (result) {
      onBookWithDiagnostic({
        answers,
        result,
        name: userName || (language === "pt" ? "Cliente VIP" : language === "en" ? "VIP Client" : "Clienta VIP"),
        phone: userPhone || ""
      });
    }
  };

  return (
    <section id="diagnostico" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-purple-900 text-xs sm:text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>{t.diagnostic.badge}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            {t.diagnostic.titlePrefix}
            <span className="text-amber-800">{t.diagnostic.titleHighlight}</span>
          </h2>

          <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto">
            {t.diagnostic.description}
          </p>
        </div>

        {/* Quiz Container Box */}
        <div className="bg-stone-50/80 rounded-3xl border border-stone-200 p-6 sm:p-10 shadow-xl relative">
          
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-bold text-stone-500 mb-2">
              <span>{currentStep < 4 ? t.diagnostic.stepIndicator(currentStep) : t.diagnostic.completed}</span>
              <span>{currentStep === 1 ? "33%" : currentStep === 2 ? "66%" : currentStep === 3 ? "99%" : "100%"}</span>
            </div>
            <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-400 to-purple-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>

          {/* STEP 1: Hair Type */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center sm:text-left">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  {q1.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 mt-1">
                  {q1.desc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {q1.options.map((opt) => {
                  const isSelected = answers.hairType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect("hairType", opt.id)}
                      className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                        isSelected
                          ? "bg-amber-50 border-amber-500 shadow-md scale-[1.02]"
                          : "bg-white border-stone-200 hover:border-amber-300 hover:bg-stone-50/50"
                      }`}
                    >
                      <span className="text-2xl flex-shrink-0">{opt.icon}</span>
                      <div>
                        <p className="text-sm font-bold text-stone-900">{opt.label}</p>
                        <p className="text-xs text-stone-500 mt-0.5">{opt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  <span>{t.diagnostic.nextQuestion}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Chemical History */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center sm:text-left">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  {q2.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 mt-1">
                  {q2.desc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {q2.options.map((opt) => {
                  const isSelected = answers.chemicalHistory === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect("chemicalHistory", opt.id)}
                      className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                        isSelected
                          ? "bg-amber-50 border-amber-500 shadow-md scale-[1.02]"
                          : "bg-white border-stone-200 hover:border-amber-300 hover:bg-stone-50/50"
                      }`}
                    >
                      <span className="text-2xl flex-shrink-0">{opt.icon}</span>
                      <div>
                        <p className="text-sm font-bold text-stone-900">{opt.label}</p>
                        <p className="text-xs text-stone-500 mt-0.5">{opt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.diagnostic.prevQuestion}</span>
                </button>

                <button
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  <span>{t.diagnostic.nextQuestion}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Frizz Level & Goals */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center sm:text-left">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  {q3.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 mt-1">
                  {q3.desc}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {q3.options.map((opt) => {
                  const isSelected = answers.frizzLevel === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect("frizzLevel", opt.id)}
                      className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex items-center gap-3.5 ${
                        isSelected
                          ? "bg-purple-50 border-purple-500 shadow-md scale-[1.01]"
                          : "bg-white border-stone-200 hover:border-purple-300 hover:bg-stone-50/50"
                      }`}
                    >
                      <span className="text-2xl flex-shrink-0">{opt.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-stone-900">{opt.label}</p>
                        <p className="text-xs text-stone-500 mt-0.5">{opt.desc}</p>
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.diagnostic.prevQuestion}</span>
                </button>

                <button
                  disabled={loading}
                  onClick={calculateDiagnostic}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-purple-600 hover:from-amber-300 hover:to-purple-500 text-stone-950 font-bold text-sm shadow-lg transition-all cursor-pointer"
                >
                  {loading ? (
                    <span>{t.diagnostic.calibrating}</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>{t.diagnostic.seeResults}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Results & WhatsApp Voucher */}
          {currentStep === 4 && result && (
            <div className="space-y-6">
              
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t.diagnostic.resultsTitle}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
                  {result.treatment_type}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600">
                  {t.diagnostic.resultsSubtitle(answers.hairType)}
                </p>
              </div>

              {/* Spec Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-white border border-stone-200 shadow-xs text-center">
                  <Zap className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                  <p className="text-[11px] text-stone-500 font-semibold">{t.diagnostic.specs.uv}</p>
                  <p className="text-sm font-bold text-stone-900">{result.uv_photon_duration_minutes} {t.diagnostic.specs.minutes}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-stone-200 shadow-xs text-center">
                  <ShieldCheck className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                  <p className="text-[11px] text-stone-500 font-semibold">{t.diagnostic.specs.temp}</p>
                  <p className="text-sm font-bold text-stone-900">{result.temperature_celsius}°C {t.diagnostic.specs.tempSafe}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-stone-200 shadow-xs text-center">
                  <Clock className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                  <p className="text-[11px] text-stone-500 font-semibold">{t.diagnostic.specs.time}</p>
                  <p className="text-sm font-bold text-stone-900">~{result.estimated_salon_duration_hours} {t.diagnostic.specs.hours}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-stone-200 shadow-xs text-center">
                  <Calendar className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                  <p className="text-[11px] text-stone-500 font-semibold">{t.diagnostic.specs.retouch}</p>
                  <p className="text-sm font-bold text-stone-900">{t.diagnostic.specs.retouchValue}</p>
                </div>
              </div>

              {/* Aftercare advice */}
              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 text-xs sm:text-sm text-stone-800">
                <p className="font-bold text-amber-900">{t.diagnostic.aftercareTitle}</p>
                <p className="mt-0.5 text-stone-700">{result.aftercare_routine}</p>
                {result.special_prep && (
                  <p className="mt-1 text-purple-900 font-semibold">{t.diagnostic.extraProtection} {result.special_prep}</p>
                )}
              </div>

              {/* Direct Booking Inputs */}
              <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  {t.diagnostic.bookingPrompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder={t.diagnostic.namePlaceholder}
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-500"
                  />
                  <input
                    type="tel"
                    placeholder={t.diagnostic.phonePlaceholder}
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={handleSendToWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-sm shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>{t.diagnostic.whatsappBtn}</span>
                </button>

                <button
                  onClick={() => setCurrentStep(1)}
                  className="text-xs text-stone-500 hover:text-stone-800 underline py-2 cursor-pointer"
                >
                  {t.diagnostic.repeatTest}
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
