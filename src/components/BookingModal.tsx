import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { X, Calendar, Sparkles, MessageSquare, CheckCircle2, ShieldCheck } from "lucide-react";
import { LeadFormData } from "../types";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillData?: Partial<LeadFormData>;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, prefillData }) => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState<LeadFormData>({
    name: prefillData?.name || "",
    phone: prefillData?.phone || "",
    email: prefillData?.email || "",
    hairType: prefillData?.hairType || "ondulado",
    frizzLevel: prefillData?.frizzLevel || "alto",
    chemicalHistory: prefillData?.chemicalHistory || "natural",
    preferredDate: "",
    preferredTime: "10:00",
    comments: prefillData?.comments || ""
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState<string>("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert(
        language === "pt"
          ? "Por favor preencha seu nome e WhatsApp para combinarmos seu horário."
          : language === "en"
          ? "Please fill in your name and WhatsApp number to coordinate your appointment."
          : "Por favor completa tu nombre y WhatsApp para coordinar tu cita."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, language })
      });
      const data = await res.json();
      if (data.success) {
        setWhatsappLink(data.whatsappLink);
        setSubmitted(true);
      } else {
        triggerFallback();
      }
    } catch {
      triggerFallback();
    } finally {
      setLoading(false);
    }
  };

  const triggerFallback = () => {
    let msg = "";
    if (language === "pt") {
      msg = `Olá Jú! ✨ Vim pelo site lisosbyju.com. Meu nome é *${formData.name}* (${formData.phone}). Gostaria de agendar meu horário para o Alisamento 100% Sem Formol.`;
    } else if (language === "en") {
      msg = `Hello Jú! ✨ Coming from lisosbyju.com. My name is *${formData.name}* (${formData.phone}). I would like to book my appointment for the 100% Formaldehyde-Free Smoothing.`;
    } else {
      msg = `¡Hola Jú! ✨ Vengo desde lisosbyju.com. Mi nombre es *${formData.name}* (${formData.phone}). Me gustaría agendar mi cita para el Alisado 100% Sin Formol.`;
    }
    setWhatsappLink(`https://wa.me/15551234567?text=${encodeURIComponent(msg)}`);
    setSubmitted(true);
  };

  const modalT = t.bookingModal;

  return (
    <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-stone-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{modalT.badge}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900 leading-tight">
                {modalT.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                {modalT.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                  {modalT.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  placeholder={modalT.namePlaceholder}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    {modalT.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder={modalT.phonePlaceholder}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    {modalT.emailLabel}
                  </label>
                  <input
                    type="email"
                    placeholder={modalT.emailPlaceholder}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    {modalT.hairTypeLabel}
                  </label>
                  <select
                    value={formData.hairType}
                    onChange={(e) => setFormData({ ...formData, hairType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-amber-500"
                  >
                    {modalT.hairTypeOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    {modalT.chemicalLabel}
                  </label>
                  <select
                    value={formData.chemicalHistory}
                    onChange={(e) => setFormData({ ...formData, chemicalHistory: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-amber-500"
                  >
                    {modalT.chemicalOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    {modalT.dateLabel}
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    {modalT.timeLabel}
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-amber-500"
                  >
                    {modalT.timeOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                  {modalT.commentsLabel}
                </label>
                <textarea
                  rows={2}
                  placeholder={modalT.commentsPlaceholder}
                  value={formData.comments}
                  onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-base shadow-lg transition-transform hover:scale-[1.01] cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>{loading ? modalT.submitting : modalT.submitBtn}</span>
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-stone-400 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  {modalT.securityBadges[0]}
                </span>
                <span>•</span>
                <span>{modalT.securityBadges[1]}</span>
                <span>•</span>
                <span>{modalT.securityBadges[2]}</span>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold text-stone-900">
                {modalT.successTitle}
              </h3>
              <p className="text-sm text-stone-600 max-w-sm mx-auto">
                {modalT.successDesc}
              </p>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-lg transition-transform hover:scale-105"
            >
              <MessageSquare className="w-5 h-5" />
              <span>{modalT.whatsappOpenBtn}</span>
            </a>

            <button
              onClick={onClose}
              className="text-xs text-stone-500 hover:text-stone-800 underline block mx-auto cursor-pointer"
            >
              {modalT.closeBtn}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
