import React, { useState } from "react";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MethodSection } from "./components/MethodSection";
import { BeforeAfterSlider } from "./components/BeforeAfterSlider";
import { HairDiagnosticQuiz } from "./components/HairDiagnosticQuiz";
import { TimeSavingsCalculator } from "./components/TimeSavingsCalculator";
import { LifestyleGallery } from "./components/LifestyleGallery";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FAQSection } from "./components/FAQSection";
import { BookingModal } from "./components/BookingModal";
import { LeadDashboardModal } from "./components/LeadDashboardModal";
import { Footer } from "./components/Footer";
import { LeadFormData, HairQuizAnswer, DiagnosticResult } from "./types";
import { MessageCircle } from "lucide-react";

function MainContent() {
  const { language, t } = useLanguage();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [prefillBooking, setPrefillBooking] = useState<Partial<LeadFormData>>({});

  const handleOpenBooking = (prefill?: Partial<LeadFormData>) => {
    if (prefill) {
      setPrefillBooking(prefill);
    } else {
      setPrefillBooking({});
    }
    setBookingOpen(true);
  };

  const handleScrollToQuiz = () => {
    const el = document.getElementById("diagnostico");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBookWithDiagnostic = (data: {
    answers: HairQuizAnswer;
    result: DiagnosticResult;
    name: string;
    phone: string;
  }) => {
    const cleanPhone = "15551234567";
    let msgText = "";

    if (language === "pt") {
      msgText =
        `Olá Jú! ✨ Acabei de fazer o Teste Capilar no lisosbyju.com.\n` +
        `Meu nome é *${data.name}* (${data.phone || "WhatsApp"}).\n` +
        `📌 Tipo de cabelo: ${data.answers.hairType}\n` +
        `⚡ Nível de Frizz: ${data.answers.frizzLevel}\n` +
        `🌿 Histórico: ${data.answers.chemicalHistory}\n` +
        `✨ Protocolo Recomendado: *${data.result.treatment_type}*\n` +
        `Gostaria de agendar meu horário para a fototerapia UV de 4 meses.`;
    } else if (language === "en") {
      msgText =
        `Hello Jú! ✨ I just completed the Hair Diagnostic on lisosbyju.com.\n` +
        `My name is *${data.name}* (${data.phone || "WhatsApp"}).\n` +
        `📌 Hair Type: ${data.answers.hairType}\n` +
        `⚡ Frizz Level: ${data.answers.frizzLevel}\n` +
        `🌿 History: ${data.answers.chemicalHistory}\n` +
        `✨ Recommended Protocol: *${data.result.treatment_type}*\n` +
        `I would love to book my 4-month UV phototherapy smoothing session.`;
    } else {
      msgText =
        `¡Hola Jú! ✨ Acabo de hacer el Test Capilar en lisosbyju.com.\n` +
        `Mi nombre es *${data.name}* (${data.phone || "WhatsApp"}).\n` +
        `📌 Tipo de cabello: ${data.answers.hairType}\n` +
        `⚡ Nivel de Frizz: ${data.answers.frizzLevel}\n` +
        `🌿 Historial: ${data.answers.chemicalHistory}\n` +
        `✨ Protocolo Recomendado: *${data.result.treatment_type}*\n` +
        `Me gustaría reservar mi cita con la fototerapia UV de 4 meses.`;
    }

    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msgText)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-amber-400 selection:text-stone-950 flex flex-col">
      {/* Top Header */}
      <Header
        onOpenBooking={() => handleOpenBooking()}
        onOpenDashboard={() => setDashboardOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onOpenQuiz={handleScrollToQuiz}
        />

        {/* 2. The 5-Step Exclusive Method Section */}
        <MethodSection
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 3. Before & After Interactive Comparison */}
        <BeforeAfterSlider
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 4. Smart Hair Diagnostic Quiz */}
        <HairDiagnosticQuiz
          onBookWithDiagnostic={handleBookWithDiagnostic}
        />

        {/* 5. Time & Cost Savings Calculator */}
        <TimeSavingsCalculator
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 6. Lifestyle Gallery (Playa, Gala, Balada, Rutina) */}
        <LifestyleGallery
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 7. Verified Testimonials */}
        <TestimonialsSection
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 8. FAQ Section */}
        <FAQSection
          onOpenBooking={() => handleOpenBooking()}
        />
      </main>

      {/* Floating Quick WhatsApp Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <button
          onClick={() => handleOpenBooking()}
          className="group flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-sm shadow-2xl shadow-emerald-600/40 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 fill-white" />
          <span className="hidden sm:inline">{t.floatingWhatsApp}</span>
          <span className="sm:hidden">WhatsApp</span>
        </button>
      </div>

      {/* Booking Reservation Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        prefillData={prefillBooking}
      />

      {/* Leads / Staff CRM Portal */}
      <LeadDashboardModal
        isOpen={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
      />

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenDashboard={() => setDashboardOpen(true)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
}
