import { MethodStep, BeforeAfterItem, TestimonialItem, FAQItem } from "../types";

export interface Translations {
  header: {
    announcement: string;
    announcementHighlight: string;
    announcementAction: string;
    brandSubtitle: string;
    nav: {
      method: string;
      beforeAfter: string;
      diagnostic: string;
      calculator: string;
      lifestyle: string;
      faq: string;
    };
    bookBtn: string;
    staffTitle: string;
  };
  hero: {
    badgeMethod: string;
    badgeFree: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    subheadline: string;
    badges: {
      freeTitle: string;
      freeDesc: string;
      uvTitle: string;
      uvDesc: string;
      rootTitle: string;
      rootDesc: string;
    };
    ctaBooking: string;
    ctaQuiz: string;
    socialProof: string;
    cardBadge: string;
    cardDuration: string;
    cardTechniqueTitle: string;
    cardGlassTag: string;
    cardQuote: string;
    cardFeatures: [string, string, string];
    cardFloatingTitle: string;
    cardFloatingDesc: string;
  };
  method: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    protocolGuarantee: string;
    bookTreatment: string;
    nextStep: string;
    protocolNumber: string;
    steps: MethodStep[];
  };
  beforeAfter: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    casePrefix: string;
    afterTag: string;
    beforeTag: string;
    dragHint: string;
    diagnosticTitle: string;
    challengeTitle: string;
    resultTitle: string;
    ctaButton: string;
    items: BeforeAfterItem[];
  };
  diagnostic: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    stepIndicator: (step: number) => string;
    completed: string;
    nextQuestion: string;
    prevQuestion: string;
    seeResults: string;
    calibrating: string;
    repeatTest: string;
    resultsTitle: string;
    resultsSubtitle: (hairType: string) => string;
    specs: {
      uv: string;
      minutes: string;
      temp: string;
      tempSafe: string;
      time: string;
      hours: string;
      retouch: string;
      retouchValue: string;
    };
    aftercareTitle: string;
    extraProtection: string;
    bookingPrompt: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    whatsappBtn: string;
    q1: {
      title: string;
      desc: string;
      options: Array<{ id: string; label: string; desc: string; icon: string }>;
    };
    q2: {
      title: string;
      desc: string;
      options: Array<{ id: string; label: string; desc: string; icon: string }>;
    };
    q3: {
      title: string;
      desc: string;
      options: Array<{ id: string; label: string; desc: string; icon: string }>;
    };
  };
  calculator: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    description: string;
    routineTitle: string;
    slider1Title: string;
    slider1Value: (days: number) => string;
    slider1Min: string;
    slider1Mid: string;
    slider1Max: string;
    slider2Title: string;
    slider2Value: (mins: number) => string;
    slider2Min: string;
    slider2Mid: string;
    slider2Max: string;
    slider3Title: string;
    slider3Value: (cost: number) => string;
    savingsBadge: string;
    hoursUnit: string;
    daysSavedText: (days: number) => string;
    productSavingsTitle: string;
    productSavingsDesc: string;
    hairHealthTitle: string;
    hairHealthValue: string;
    hairHealthDesc: string;
    traditionalTimeLabel: string;
    lisosTimeLabel: string;
    ctaButton: string;
  };
  lifestyle: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    availabilityBtn: string;
    socialBannerTitle: string;
    socialBannerDesc: string;
    socialBannerBtn: string;
    scenarios: Array<{
      id: string;
      title: string;
      tagline: string;
      description: string;
      icon: string;
      bgColor: string;
      badge: string;
    }>;
  };
  testimonials: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    ctaButton: string;
    items: TestimonialItem[];
  };
  faq: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    doubtTitle: string;
    doubtDesc: string;
    doubtBtn: string;
    items: FAQItem[];
  };
  bookingModal: {
    badge: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    hairTypeLabel: string;
    hairTypeOptions: Array<{ value: string; label: string }>;
    chemicalLabel: string;
    chemicalOptions: Array<{ value: string; label: string }>;
    dateLabel: string;
    timeLabel: string;
    timeOptions: Array<{ value: string; label: string }>;
    commentsLabel: string;
    commentsPlaceholder: string;
    submitBtn: string;
    submitting: string;
    securityBadges: [string, string, string];
    successTitle: string;
    successDesc: string;
    whatsappOpenBtn: string;
    closeBtn: string;
  };
  crmModal: {
    title: string;
    badge: string;
    subtitle: string;
    exportCsv: string;
    filterLabel: string;
    filters: { all: string; pending: string; contacted: string; scheduled: string };
    showingCount: (filtered: number, total: number) => string;
    emptyMessage: string;
    thIdDate: string;
    thClient: string;
    thContact: string;
    thHairFrizz: string;
    thDesiredDate: string;
    thStatus: string;
    thAction: string;
    toBeScheduled: string;
    chatBtn: string;
    statusLabels: { scheduled: string; contacted: string; pending: string };
  };
  footer: {
    brandDesc: string;
    instagramBtn: string;
    navTitle: string;
    guaranteesTitle: string;
    guarantees: [string, string, string, string];
    hoursTitle: string;
    schedule: string;
    whatsappText: string;
    bookBtn: string;
    copyright: (year: number) => string;
    staffAccess: string;
    madeWith: string;
  };
  floatingWhatsApp: string;
}

export const translations: Record<"es" | "pt" | "en", Translations> = {
  // ==================== ESPAÑOL ====================
  es: {
    header: {
      announcement: "Lisos by Jú: Alisado 100% Libre de Formol • Duración 4 Meses • Retoque solo en Raíz",
      announcementHighlight: "Lisos by Jú:",
      announcementAction: "Agenda tu evaluación personalizada hoy mismo",
      brandSubtitle: "Alisado Capilar Sin Formol",
      nav: {
        method: "El Método",
        beforeAfter: "Antes & Después",
        diagnostic: "Diagnóstico Capilar",
        calculator: "Calculadora",
        lifestyle: "Resultados",
        faq: "Preguntas"
      },
      bookBtn: "Agendar Cita",
      staffTitle: "Panel de Leads / Salon CRM"
    },
    hero: {
      badgeMethod: "Método Exclusivo Lisos by Jú",
      badgeFree: "100% Libre de Formol",
      headlinePrefix: "El liso impecable que dura ",
      headlineHighlight: "4 meses",
      headlineSuffix: " retocando solo la raíz.",
      subheadline:
        "Despídete del frizz y de las horas interminables de plancha. Con nuestra técnica botánica de fototerapia ultravioleta, obtén un brillo efecto espejo y caída sedosa preservando la salud total de tus hebras.",
      badges: {
        freeTitle: "0% Formol",
        freeDesc: "Sin humo ni picor",
        uvTitle: "Luz Ultravioleta",
        uvDesc: "Fijación fotónica",
        rootTitle: "Solo en la Raíz",
        rootDesc: "Cada 4 meses"
      },
      ctaBooking: "Agendar Cita en WhatsApp",
      ctaQuiz: "Test de Diagnóstico Gratis",
      socialProof: "Más de 1.200 melenas transformadas con @lisosbyju",
      cardBadge: "Resultado 100% Real • Sin Filtros",
      cardDuration: "4 Meses de Liso",
      cardTechniqueTitle: "Técnica Exclusiva Sin Formol",
      cardGlassTag: "Efecto Espejo",
      cardQuote: '"Brillo líquido, caída ultra ligera y cero frizz incluso con lluvia o humedad marina."',
      cardFeatures: ["Apto para decolorados", "Cero ardor de ojos", "Retoque en 4 meses"],
      cardFloatingTitle: '"Me cambió la vida por completo"',
      cardFloatingDesc: "Ahorro 45 min cada mañana • Sofía M."
    },
    method: {
      badge: "Ciencia Capilar & Cuidado Botánico",
      titlePrefix: "El Método Exclusivo en ",
      titleHighlight: "5 Pasos de Precisión",
      description:
        "Descubre por qué nuestro protocolo con fototerapia ultravioleta y 0% formol transforma el cabello crespo y maltratado en un liso de cristal sin dañar tus fibras capilares.",
      protocolGuarantee: "Garantía del Protocolo",
      bookTreatment: "Reservar este Tratamiento",
      nextStep: "Ver siguiente paso",
      protocolNumber: "Lisos by Jú • Protocolo #",
      steps: [
        {
          id: 1,
          title: "Paso 1: Diagnóstico de Frizz & Salud Capilar",
          subtitle: "Evaluación Personalizada",
          badge: "01. Diagnóstico",
          iconName: "Search",
          description:
            "Analizamos la porosidad, elasticidad e historial químico de tus hebras (tintes, mechas o alisados previos). Determinamos la temperatura exacta y tiempo de fototerapia óptimos para tu tipo de cabello.",
          highlight: "Personalización al 100% de la fibra capilar sin riesgos.",
          duration: "15 min"
        },
        {
          id: 2,
          title: "Paso 2: Nutrición 100% Natural & 0% Formol",
          subtitle: "Fórmula Botánica No Tóxica",
          badge: "02. Fórmula Pura",
          iconName: "Leaf",
          description:
            "Aplicamos nuestra fórmula botánica exclusiva rica en aminoácidos esenciales, queratina vegetal y aceites biocompatibles. Sin vapores tóxicos, sin irritación en los ojos y sin alterar el tono de tu color.",
          highlight: "100% segura para embarazadas, lactantes y cueros cabelludos sensibles.",
          duration: "40 min"
        },
        {
          id: 3,
          title: "Paso 3: Activación con Luz Ultravioleta & Fotonterapia",
          subtitle: "Tecnología LED Azul / UV",
          badge: "03. Fotonterapia",
          iconName: "Zap",
          description:
            "El haz de luz fotónica ultravioleta/azul penetra la cutícula para activar y sellar los nutrientes naturales en el corazón del córtex capilar, multiplicando el brillo y la elasticidad desde adentro.",
          highlight: "Efecto espejo (Glass Hair) y fijación molecular profunda.",
          duration: "20 min"
        },
        {
          id: 4,
          title: "Paso 4: Sellado Térmico Milimétrico de Raíz",
          subtitle: "Alineación Nanotitanio",
          badge: "04. Sellado de Precisión",
          iconName: "Flame",
          description:
            "Nuestra especialista alinea mecha a mecha con placas térmicas de nanotitanio a temperatura calibrada milimétricamente, garantizando un alisado lacio, uniforme y con caída ultraligera.",
          highlight: "Cero pesadez: cabello con movimiento natural y tacto sedoso.",
          duration: "60-90 min"
        },
        {
          id: 5,
          title: "Paso 5: Liso Impecable por 4 Meses (Retoque Solo Raíz)",
          subtitle: "Libertad y Durabilidad Garantizada",
          badge: "05. 4 Meses de Liso",
          iconName: "Calendar",
          description:
            "Disfruta de 120 días de cabello lacio, brillante y sin frizz. Cuando regreses a los 4 meses, solo retocamos el crecimiento nuevo de la raíz, preservando la salud y el largo de las puntas.",
          highlight: "Ahorras más de 45 horas de plancha y secador cada temporada.",
          duration: "120 días de duración"
        }
      ]
    },
    beforeAfter: {
      badge: "Evidencia 100% Real",
      titlePrefix: "Antes & Después ",
      titleHighlight: "Interactivo",
      description:
        "Desliza la barra central para comparar la textura original con el acabado espejo y libre de frizz que logramos en una sola sesión.",
      casePrefix: "Caso",
      afterTag: "✨ DESPUÉS (Lisos by Jú)",
      beforeTag: "⚠️ ANTES",
      dragHint: "↔️ Arrastra hacia los lados para comparar",
      diagnosticTitle: "Diagnóstico & Solución",
      challengeTitle: "El Desafío:",
      resultTitle: "El Resultado Lisos by Jú:",
      ctaButton: "Quiero esta transformación en mi cabello",
      items: [
        {
          id: "ba-1",
          title: "Transformación Lisos by Jú (100% Sin Formol)",
          clientName: "Cliente Lisos by Jú",
          hairType: "Ondulado con Frizz Rebelde → Liso Espejo Glass Hair",
          challenge: "Cabello con frizz intenso, volumen descontrolado y tiempo excesivo con la plancha.",
          solution: "Alisado Orgánico Fotónico Lisos by Jú con fototerapia UV y sellado milimétrico de nanotitanio.",
          beforeImg: "/antes.png",
          afterImg: "/depois.png",
          tags: ["0% Formol", "Efecto Espejo", "Duración 4 Meses"]
        },
        {
          id: "ba-2",
          title: "Cabello Rizado con Mechas Balayage",
          clientName: "Daniela R. (Orlando, FL)",
          hairType: "Rizado tipo 3A / Con Decoloración Rubia",
          challenge: "Temor a que los químicos tradicionales rompieran las puntas rubias o cambiaran el matiz.",
          solution: "Blindaje previo con aminoácidos + tratamiento botánico fotónico a temperatura calibrada.",
          beforeImg: "/antes.png",
          afterImg: "/depois.png",
          tags: ["Rubio Protegido", "Brillo 3D", "Puntas Sanas"]
        },
        {
          id: "ba-3",
          title: "Raíz Rebelde con 4 Meses de Crecimiento",
          clientName: "Mariana G. (Tampa, FL)",
          hairType: "Retoque Exclusivo de Raíz",
          challenge: "Mantener el largo brillante sin sobre-procesar el cabello ya tratado.",
          solution: "Retoque de raíz de 4 meses con fototerapia, dejando el largo intacto y nutrido.",
          beforeImg: "/antes.png",
          afterImg: "/depois.png",
          tags: ["Solo Raíz", "Cuidado del Largo", "Ultra Duradero"]
        }
      ]
    },
    diagnostic: {
      badge: "Test Capilar Inteligente",
      titlePrefix: "Descubre tu Protocolo de ",
      titleHighlight: "Alisado Personalizado",
      description:
        "Responde 3 preguntas rápidas para que el sistema calibre el tiempo de fototerapia UV, la fórmula botánica y la duración de tu liso.",
      stepIndicator: (step: number) => `Paso ${step} de 3`,
      completed: "¡Diagnóstico Completo!",
      nextQuestion: "Siguiente Pregunta",
      prevQuestion: "Atrás",
      seeResults: "Ver Mi Diagnóstico Personalizado",
      calibrating: "Calibrando Protocolo...",
      repeatTest: "Repetir el test",
      resultsTitle: "Protocolo Calibrado con Éxito",
      resultsSubtitle: (hairType: string) => `Diseñado para tu tipo de cabello (${hairType}) con fórmula 100% libre de formol.`,
      specs: {
        uv: "Fototerapia UV",
        minutes: "minutos",
        temp: "Temperatura",
        tempSafe: "(Segura)",
        time: "Tiempo en Salón",
        hours: "horas",
        retouch: "Próximo Retoque",
        retouchValue: "En 4 Meses (Raíz)"
      },
      aftercareTitle: "🌿 Rutina de Cuidado Recomendada:",
      extraProtection: "✨ Blindaje extra:",
      bookingPrompt: "Agenda tu cita con este diagnóstico guardado:",
      namePlaceholder: "Tu nombre y apellido",
      phonePlaceholder: "Tu número de WhatsApp",
      whatsappBtn: "Enviar Diagnóstico a Jú por WhatsApp",
      q1: {
        title: "1. ¿Cuál es la textura actual de tu cabello?",
        desc: "Selecciona la opción que mejor describe tu cabello al secarse al natural.",
        options: [
          { id: "ondulado", label: "Ondulado con Frizz", desc: "Ondas rebeldes que se esponjan con la humedad", icon: "🌊" },
          { id: "rizado", label: "Rizado / Encrespado", desc: "Rizos definidos pero con mucho volumen y encrespamiento", icon: "🌀" },
          { id: "lacio_rebelde", label: "Lacio sin Forma", desc: "Cabello lacio pero con frizz en la raíz y puntas abiertas", icon: "✨" },
          { id: "afro", label: "Muy Rizado / Afro", desc: "Textura densa que requiere máximo control térmico y nutrición", icon: "👑" }
        ]
      },
      q2: {
        title: "2. ¿Qué tratamientos químicos tiene tu cabello actualmente?",
        desc: "Esto nos permite definir la temperatura de sellado para proteger tu color y puntas.",
        options: [
          { id: "natural", label: "Natural / Sin Químicos", desc: "Cabello virgen sin tintes ni decoloraciones", icon: "🌿" },
          { id: "tinte", label: "Con Tinte / Baño de Color", desc: "Coloración global sin decoloración extrema", icon: "🎨" },
          { id: "mechas", label: "Mechas / Balayage / Decoloración", desc: "Requiere protección especial para rubios y puntas", icon: "✨" },
          { id: "alisado_previo", label: "Con Alisado Anterior", desc: "Ya tiene tratamiento previo y busca retoque o corregir daño", icon: "🔄" }
        ]
      },
      q3: {
        title: "3. ¿Cuál es tu mayor desafío con tu cabello hoy?",
        desc: "Para calibrar la intensidad de la fototerapia ultravioleta.",
        options: [
          { id: "extremo", label: "Frizz Extremo en Raíz", desc: "Se levanta con el más mínimo sudor o humedad", icon: "⚡" },
          { id: "alto", label: "Frizz Moderado a Alto", desc: "Necesito pasar la plancha casi todos los días", icon: "💨" },
          { id: "puntas_secas", label: "Puntas Secas y sin Brillo", desc: "Busco efecto espejo y sedosidad extrema", icon: "💎" }
        ]
      }
    },
    calculator: {
      badge: "Calculadora de Libertad & Ahorro",
      titlePrefix: "¿Cuánto tiempo y dinero te ahorras en ",
      titleHighlight: "4 Meses",
      titleSuffix: "?",
      description:
        "Descubre cuántas horas de plancha y secador recuperas para tu vida personal, descanso y viajes al hacerte el alisado en Lisos by Jú.",
      routineTitle: "Tu rutina actual con plancha / secador:",
      slider1Title: "¿Cuántas veces usas calor por semana?",
      slider1Value: (days: number) => `${days} días / semana`,
      slider1Min: "1 día",
      slider1Mid: "4 días",
      slider1Max: "Todos los días (7)",
      slider2Title: "Minutos por sesión de secado/plancha:",
      slider2Value: (mins: number) => `${mins} minutos`,
      slider2Min: "15 min",
      slider2Mid: "45 min",
      slider2Max: "90 min",
      slider3Title: "Gasto mensual en protectores, cremas y serums:",
      slider3Value: (cost: number) => `$${cost} USD / mes`,
      savingsBadge: "Tu Ahorro con Lisos by Jú",
      hoursUnit: "Horas",
      daysSavedText: (days: number) =>
        `¡Equivale a casi ${days} días enteros libres de calor y estrés capilar cada 4 meses!`,
      productSavingsTitle: "Ahorro en Productos",
      productSavingsDesc: "En cremas y protectores",
      hairHealthTitle: "Salud de la Fibra",
      hairHealthValue: "100% Intacta",
      hairHealthDesc: "Sin daño térmico diario",
      traditionalTimeLabel: "Tiempo tradicional con plancha:",
      lisosTimeLabel: "Tiempo con Lisos by Jú (5 min peinado):",
      ctaButton: "Quiero ganar tiempo y agendar mi cita"
    },
    lifestyle: {
      badge: "Estilo de Vida & Libertad",
      titlePrefix: "Un liso perfecto para ",
      titleHighlight: "todos tus momentos",
      description:
        "La verdadera magia de Lisos by Jú es que tu cabello se mantiene sedoso, brillante y sin frizz sin importar el clima o la ocasión.",
      availabilityBtn: "Ver Disponibilidad",
      socialBannerTitle: "¿Quieres ver más videos de resultados en vivo?",
      socialBannerDesc: "Sigue nuestra cuenta oficial @lisosbyju con stories diarios y transformaciones.",
      socialBannerBtn: "Seguir @lisosbyju",
      scenarios: [
        {
          id: "playa",
          title: "En la Playa & con Brisa Marina",
          tagline: "Libertad bajo el viento y el agua",
          description: "Sal del mar o de la piscina sin miedo. Tu cabello se seca al aire libre completamente lacio, suave y sin un solo rastro de frizz.",
          icon: "Sun",
          bgColor: "from-amber-50 to-teal-50",
          badge: "Anti-Humedad Total"
        },
        {
          id: "restaurante",
          title: "Cenas Elegantes & Gala",
          tagline: "Seguridad magnética en cada entrada",
          description: "Refleja la luz cálida de los candelabros con un brillo de cristal líquido que acapara todas las miradas con sofisticación.",
          icon: "Sparkles",
          bgColor: "from-amber-50 to-rose-50",
          badge: "Efecto Espejo"
        },
        {
          id: "fiestas",
          title: "Bodas, Eventos & Noches VIP",
          tagline: "Movimiento impecable de la tarde al amanecer",
          description: "Baila, disfruta y celebra toda la noche. Tu cabello conserva la caída sedosa, sin apelmazarse y con volumen natural.",
          icon: "PartyPopper",
          bgColor: "from-purple-50 to-pink-50",
          badge: "Cero Frizz 24/7"
        },
        {
          id: "dia-a-dia",
          title: "Rutina Rápida de 5 Minutos",
          tagline: "Lista y perfecta todos los días",
          description: "Olvida pasar 1 hora con la plancha y el cepillo cada mañana. Solo peina suavemente y sal a conquistar tu día.",
          icon: "Clock",
          bgColor: "from-emerald-50 to-sky-50",
          badge: "+45 Horas Ahorradas"
        }
      ]
    },
    testimonials: {
      badge: "Historias & Experiencias Reales",
      titlePrefix: "Lo que dicen nuestras ",
      titleHighlight: "Clientas Felices",
      description:
        "Mujeres que cambiaron su relación con su cabello y ahora disfrutan de 4 meses de libertad absoluta.",
      ctaButton: "Únete a las más de 1.200 transformaciones",
      items: [
        {
          id: "t-1",
          name: "Valeria Morales",
          location: "Miami, Florida",
          rating: 5,
          timeAgo: "Hace 2 semanas",
          comment:
            "¡Llevo 3 meses con el alisado de Lisos by Jú y mi cabello está intacto! Me fui a la playa de vacaciones y cuando salí del agua, al secarse quedó completamente liso y brillante. Jú es una verdadera artista.",
          avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
          verified: true,
          event: "Cliente Verificada • 3er Retoque"
        },
        {
          id: "t-2",
          name: "Camila Restrepo",
          location: "Boca Raton, FL",
          rating: 5,
          timeAgo: "Hace 1 mes",
          comment:
            "Tenía pánico a los alisados por el olor a formol que me ardía los ojos en otros salones. El método de Jú no huele a nada, no arde y la luz ultravioleta dejó mi cabello con un brillo que jamás había tenido.",
          avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
          verified: true,
          event: "Tratamiento 100% Sin Formol"
        },
        {
          id: "t-3",
          name: "Lucía Fernández",
          location: "Fort Lauderdale, FL",
          rating: 5,
          timeAgo: "Hace 3 semanas",
          comment:
            "Tengo mechas rubias y todos los salones me decían que me iba a quebrar el pelo. Jú me hizo el diagnóstico, ajustó la temperatura y mi rubio quedó ultra sedoso, sin frizz y súper sano.",
          avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
          verified: true,
          event: "Cabello Decolorado & Rubio"
        }
      ]
    },
    faq: {
      badge: "Respuestas Claras & Transparentes",
      titlePrefix: "Preguntas ",
      titleHighlight: "Frecuentes",
      description: "Todo lo que necesitas saber antes de tu cita en Lisos by Jú.",
      doubtTitle: "¿Tienes una duda específica sobre tu cabello?",
      doubtDesc: "Escríbele directamente a Jú y te responderá con una evaluación gratuita de tus fotos.",
      doubtBtn: "Consultar por WhatsApp",
      items: [
        {
          question: "¿El alisado contiene formol o químicos agresivos?",
          answer:
            "Absolutamente NO. En Lisos by Jú trabajamos con una fórmula orgánica y botánica de bio-aminoácidos 100% libre de formol, carbocisteína agresiva o derivados tóxicos. No produce humo irritante, no quema los ojos y es totalmente segura para la salud.",
          category: "seguridad"
        },
        {
          question: "¿Cuánto tiempo dura realmente y cómo funciona el retoque?",
          answer:
            "La alineación de las hebras tratadas es definitiva y dura 4 meses impecable. A los 4 meses, tu cabello habrá crecido de forma natural en la raíz (aprox. 4 a 6 cm). En tu cita de mantenimiento, únicamente tratamos la raíz nueva, cuidando y nutriendo el largo para no sobreprocesar el cabello.",
          category: "duracion"
        },
        {
          question: "¿Para qué sirve la fototerapia con luz ultravioleta / LED?",
          answer:
            "La luz ultravioleta y LED azul emite una longitud de onda específica que abre de manera controlada los puentes de queratina y fija los aminoácidos en lo más profundo de la corteza capilar. Esto logra que el alisado sea mucho más duradero y le otorga al cabello el característico 'efecto espejo' (Glass Hair).",
          category: "procedimiento"
        },
        {
          question: "¿Puedo hacerme el alisado si tengo tinte, mechas o decoloración?",
          answer:
            "Sí. Nuestro protocolo incluye una prueba de resistencia y diagnóstico previo. Si tienes decoloración, calibramos las placas de nanotitanio a temperatura controlada (180°C - 190°C) y aplicamos un blindaje con aminoácidos para garantizar que tu color no se altere y tus puntas permanezcan selladas.",
          category: "seguridad"
        },
        {
          question: "¿Puedo ir a la playa, a la piscina o hacer ejercicio?",
          answer:
            "¡Totalmente! Una de las mayores ventajas de Lisos by Jú es la libertad. Puedes bañarte en el mar, en la piscina o sudar en el gimnasio; al secarse (incluso al aire libre), el cabello vuelve a quedar lacio, alineado y sin frizz.",
          category: "cuidados"
        },
        {
          question: "¿Cómo puedo agendar mi cita y cuánto dura la sesión en el salón?",
          answer:
            "La sesión dura aproximadamente de 2.5 a 3.5 horas dependiendo del largo y abundancia de tu cabello. Puedes agendar fácilmente haciendo clic en el botón de WhatsApp o completando el formulario de diagnóstico en esta página para que Jú reserve tu fecha ideal.",
          category: "procedimiento"
        }
      ]
    },
    bookingModal: {
      badge: "Lisos by Jú • Reserva VIP",
      title: "Agenda tu Evaluación Personalizada",
      subtitle: "Completa tus datos y te contactaremos de inmediato para confirmar tu horario preferido.",
      nameLabel: "Tu Nombre Completo *",
      namePlaceholder: "Ej. Valeria Morales",
      phoneLabel: "WhatsApp con Código *",
      phonePlaceholder: "+1 (305) 000-0000",
      emailLabel: "Correo Electrónico (Opcional)",
      emailPlaceholder: "tu@email.com",
      hairTypeLabel: "Tipo de Cabello",
      hairTypeOptions: [
        { value: "ondulado", label: "Ondulado con Frizz" },
        { value: "rizado", label: "Rizado / Encrespado" },
        { value: "lacio_rebelde", label: "Lacio con Raíz Rebelde" },
        { value: "afro", label: "Muy Rizado / Afro" }
      ],
      chemicalLabel: "Historial Químico",
      chemicalOptions: [
        { value: "natural", label: "Cabello Natural / Virgen" },
        { value: "tinte", label: "Con Tinte" },
        { value: "mechas", label: "Con Mechas / Decoloración" },
        { value: "alisado_previo", label: "Con Alisado Anterior" }
      ],
      dateLabel: "Fecha Deseada",
      timeLabel: "Horario Preferido",
      timeOptions: [
        { value: "09:30", label: "Mañana (9:30 AM)" },
        { value: "11:00", label: "Mañana (11:00 AM)" },
        { value: "14:00", label: "Tarde (2:00 PM)" },
        { value: "16:30", label: "Tarde (4:30 PM)" }
      ],
      commentsLabel: "Comentarios o dudas (Opcional)",
      commentsPlaceholder: "¿Alguna pregunta sobre tu cabello?",
      submitBtn: "Confirmar y Abrir WhatsApp",
      submitting: "Reservando...",
      securityBadges: ["Sin spam", "Atención directa por Jú", "Cupos limitados por día"],
      successTitle: "¡Solicitud Registrada con Éxito!",
      successDesc: "Tu perfil capilar fue guardado en el sistema de Lisos by Jú. Para asegurar tu horario en el salón de inmediato, haz clic abajo para chatear con Jú:",
      whatsappOpenBtn: "Abrir WhatsApp y Confirmar con Jú",
      closeBtn: "Cerrar esta ventana"
    },
    crmModal: {
      title: "Panel de Leads & Citas",
      badge: "Lisos by Jú CRM",
      subtitle: "Contactos capturados desde anuncios de Instagram, Reels y Landing Page.",
      exportCsv: "Exportar CSV",
      filterLabel: "Filtrar:",
      filters: { all: "Todos", pending: "Pendientes", contacted: "Contactados", scheduled: "Agendados" },
      showingCount: (f: number, t: number) => `Mostrando ${f} de ${t} prospectos`,
      emptyMessage: "No hay prospectos en esta categoría.",
      thIdDate: "ID / Fecha",
      thClient: "Cliente",
      thContact: "WhatsApp / Contacto",
      thHairFrizz: "Cabello & Frizz",
      thDesiredDate: "Cita Deseada",
      thStatus: "Estado",
      thAction: "Acción",
      toBeScheduled: "Por coordinar",
      chatBtn: "Chatear",
      statusLabels: { scheduled: "Agendado", contacted: "Contactado", pending: "Pendiente" }
    },
    footer: {
      brandDesc: "Estudio boutique especializado en alisado orgánico fotónico 100% libre de formol. Brillo efecto espejo, sedosidad extrema y duración de 4 meses con retoque exclusivo en la raíz.",
      instagramBtn: "Instagram: @lisosbyju",
      navTitle: "Navegación",
      guaranteesTitle: "Garantías",
      guarantees: ["0% Formol Certificado", "Fototerapia UV Segura", "Apto Decoloración", "Retoque de Raíz 4M"],
      hoursTitle: "Atención & Citas",
      schedule: "Martes a Sábado: 9:00 AM – 7:00 PM (Previa Cita)",
      whatsappText: "WhatsApp: +1 (555) 123-4567",
      bookBtn: "Reservar Mi Espacio",
      copyright: (year: number) => `© ${year} Lisos by Jú (lisosbyju.com). Todos los derechos reservados.`,
      staffAccess: "Acceso Staff / Leads CRM",
      madeWith: "para resaltar tu belleza natural"
    },
    floatingWhatsApp: "Chatear con Jú en WhatsApp"
  },

  // ==================== PORTUGUÊS ====================
  pt: {
    header: {
      announcement: "Lisos by Jú: Alisamento 100% Livre de Formol • Duração de 4 Meses • Retoque Apenas na Raiz",
      announcementHighlight: "Lisos by Jú:",
      announcementAction: "Agende sua avaliação personalizada hoje mesmo",
      brandSubtitle: "Alisamento Capilar Sem Formol",
      nav: {
        method: "O Método",
        beforeAfter: "Antes & Depois",
        diagnostic: "Diagnóstico Capilar",
        calculator: "Calculadora",
        lifestyle: "Resultados",
        faq: "Dúvidas"
      },
      bookBtn: "Agendar Horário",
      staffTitle: "Painel de Leads / Salon CRM"
    },
    hero: {
      badgeMethod: "Método Exclusivo Lisos by Jú",
      badgeFree: "100% Livre de Formol",
      headlinePrefix: "O liso impecável que dura ",
      headlineHighlight: "4 meses",
      headlineSuffix: " retocando apenas a raiz.",
      subheadline:
        "Diga adeus ao frizz e às horas intermináveis de chapinha e secador. Com nossa técnica botânica de fototerapia ultravioleta, conquiste um brilho efeito espelho e caimento sedoso preservando a saúde total dos seus fios.",
      badges: {
        freeTitle: "0% Formol",
        freeDesc: "Sem fumaça nem ardência",
        uvTitle: "Luz Ultravioleta",
        uvDesc: "Fixação fotônica",
        rootTitle: "Apenas na Raiz",
        rootDesc: "A cada 4 meses"
      },
      ctaBooking: "Agendar Horário no WhatsApp",
      ctaQuiz: "Teste de Diagnóstico Grátis",
      socialProof: "Mais de 1.200 cabelos transformados com @lisosbyju",
      cardBadge: "Resultado 100% Real • Sem Filtros",
      cardDuration: "4 Meses de Liso",
      cardTechniqueTitle: "Técnica Exclusiva Sem Formol",
      cardGlassTag: "Efeito Espelho",
      cardQuote: '"Brilho líquido, caimento ultra leve e zero frizz mesmo com chuva ou umidade da praia."',
      cardFeatures: ["Compatível com mechas e loiros", "Zero ardência nos olhos", "Retoque a cada 4 meses"],
      cardFloatingTitle: '"Mudou minha vida por completo"',
      cardFloatingDesc: "Economizo 45 min toda manhã • Sofia M."
    },
    method: {
      badge: "Ciência Capilar & Cuidado Botânico",
      titlePrefix: "O Método Exclusivo em ",
      titleHighlight: "5 Passos de Precisão",
      description:
        "Descubra por que o nosso protocolo com fototerapia ultravioleta e 0% formol transforma cabelos rebeldes e danificados em um liso de vidro sem agredir a fibra capilar.",
      protocolGuarantee: "Garantia do Protocolo",
      bookTreatment: "Reservar este Tratamento",
      nextStep: "Ver próximo passo",
      protocolNumber: "Lisos by Jú • Protocolo #",
      steps: [
        {
          id: 1,
          title: "Passo 1: Diagnóstico de Frizz & Saúde Capilar",
          subtitle: "Avaliação Personalizada",
          badge: "01. Diagnóstico",
          iconName: "Search",
          description:
            "Analisamos a porosidade, elasticidade e histórico químico dos fios (tinturas, mechas ou alisamentos anteriores). Determinamos a temperatura exata e o tempo ideal de fototerapia para o seu tipo de cabelo.",
          highlight: "Personalização a 100% da fibra capilar com segurança absoluta.",
          duration: "15 min"
        },
        {
          id: 2,
          title: "Passo 2: Nutrição 100% Natural & 0% Formol",
          subtitle: "Fórmula Botânica Não Tóxica",
          badge: "02. Fórmula Pura",
          iconName: "Leaf",
          description:
            "Aplicamos nossa fórmula botânica exclusiva rica em bio-aminoácidos, queratina vegetal e óleos nobres biocompatíveis. Sem vapores tóxicos, sem ardência nos olhos e sem alterar a cor do seu cabelo.",
          highlight: "100% segura para gestantes, lactantes e couros cabeludos sensíveis.",
          duration: "40 min"
        },
        {
          id: 3,
          title: "Passo 3: Ativação com Luz Ultravioleta & Fototerapia",
          subtitle: "Tecnologia LED Azul / UV",
          badge: "03. Fototerapia",
          iconName: "Zap",
          description:
            "O feixe de luz fotônica ultravioleta/azul penetra a cutícula para ativar e selar os nutrientes naturais no córtex capilar, potencializando o brilho e a flexibilidade de dentro para fora.",
          highlight: "Efeito espelhado (Glass Hair) e fixação molecular profunda.",
          duration: "20 min"
        },
        {
          id: 4,
          title: "Passo 4: Selagem Térmica Milimétrica de Raiz",
          subtitle: "Alinhamento em Nanotitânio",
          badge: "04. Selagem de Precisão",
          iconName: "Flame",
          description:
            "Nossa especialista alinha mecha por mecha com placas térmicas de nanotitânio em temperatura calibrada milimetricamente, garantindo um liso uniforme, leve e com movimento natural.",
          highlight: "Zero peso: cabelos com balanço e toque aveludado.",
          duration: "60-90 min"
        },
        {
          id: 5,
          title: "Passo 5: Liso Impecável por 4 Meses (Retoque Só na Raiz)",
          subtitle: "Liberdade e Durabilidade Comprovada",
          badge: "05. 4 Meses de Liso",
          iconName: "Calendar",
          description:
            "Aproveite 120 dias de cabelo liso, luminoso e sem frizz. Quando retornar após 4 meses, retocamos apenas o crescimento da raiz, preservando a saúde e o comprimento das pontas.",
          highlight: "Economize mais de 45 horas de secador e chapinha a cada temporada.",
          duration: "120 dias de duração"
        }
      ]
    },
    beforeAfter: {
      badge: "Evidência 100% Real",
      titlePrefix: "Antes & Depois ",
      titleHighlight: "Interativo",
      description:
        "Arraste a barra central para comparar a textura original com o acabamento espelhado e livre de frizz que alcançamos em uma única sessão.",
      casePrefix: "Caso",
      afterTag: "✨ DEPOIS (Lisos by Jú)",
      beforeTag: "⚠️ ANTES",
      dragHint: "↔️ Arraste para os lados para comparar",
      diagnosticTitle: "Diagnóstico & Solução",
      challengeTitle: "O Desafio:",
      resultTitle: "O Resultado Lisos by Jú:",
      ctaButton: "Quero essa transformação no meu cabelo",
      items: [
        {
          id: "ba-1",
          title: "Transformação Lisos by Jú (100% Sem Formol)",
          clientName: "Cliente Lisos by Jú",
          hairType: "Ondulado com Frizz Rebelde → Liso Espelho Glass Hair",
          challenge: "Cabelo com frizz intenso, volume descontrolado e dependência diária de chapinha.",
          solution: "Alisamento Orgânico Fotônico Lisos by Jú com fototerapia UV e selagem milimétrica de nanotitânio.",
          beforeImg: "/antes.png",
          afterImg: "/depois.png",
          tags: ["0% Formol", "Efeito Espelho", "Duração 4 Meses"]
        },
        {
          id: "ba-2",
          title: "Cabelo Cacheado com Mechas Balayage",
          clientName: "Daniela R. (Orlando, FL)",
          hairType: "Cacheado tipo 3A / Com Descoloração",
          challenge: "Receio de que químicas tradicionais quebrassem as pontas loiras ou alterassem o tom.",
          solution: "Blindagem prévia com aminoácidos + tratamento botânico fotônico em temperatura calibrada.",
          beforeImg: "/antes.png",
          afterImg: "/depois.png",
          tags: ["Loiro Protegido", "Brilho 3D", "Pontas Saudáveis"]
        },
        {
          id: "ba-3",
          title: "Raiz Rebelde com 4 Meses de Crescimento",
          clientName: "Mariana G. (Tampa, FL)",
          hairType: "Retoque Exclusivo de Raiz",
          challenge: "Manter o comprimento hidratado e brilhante sem sobrecarregar fios já tratados.",
          solution: "Retoque de raiz de 4 meses com fototerapia, mantendo o comprimento nutrido e intacto.",
          beforeImg: "/antes.png",
          afterImg: "/depois.png",
          tags: ["Apenas Raiz", "Cuidado do Comprimento", "Ultra Duradouro"]
        }
      ]
    },
    diagnostic: {
      badge: "Teste Capilar Inteligente",
      titlePrefix: "Descubra o seu Protocolo de ",
      titleHighlight: "Alisamento Personalizado",
      description:
        "Responda 3 perguntas rápidas para calibrarmos o tempo de fototerapia UV, a fórmula botânica e a durabilidade ideal para o seu cabelo.",
      stepIndicator: (step: number) => `Passo ${step} de 3`,
      completed: "Diagnóstico Concluído!",
      nextQuestion: "Próxima Pergunta",
      prevQuestion: "Voltar",
      seeResults: "Ver Meu Diagnóstico Personalizado",
      calibrating: "Calibrando Protocolo...",
      repeatTest: "Refazer o teste",
      resultsTitle: "Protocolo Calibrado com Sucesso",
      resultsSubtitle: (hairType: string) => `Desenvolvido para o seu tipo de cabelo (${hairType}) com fórmula 100% livre de formol.`,
      specs: {
        uv: "Fototerapia UV",
        minutes: "minutos",
        temp: "Temperatura",
        tempSafe: "(Segura)",
        time: "Tempo no Salão",
        hours: "horas",
        retouch: "Próximo Retoque",
        retouchValue: "Em 4 Meses (Raiz)"
      },
      aftercareTitle: "🌿 Rotina de Cuidado Recomendada:",
      extraProtection: "✨ Blindagem extra:",
      bookingPrompt: "Agende sua sessão com este diagnóstico salvo:",
      namePlaceholder: "Seu nome e sobrenome",
      phonePlaceholder: "Seu número de WhatsApp",
      whatsappBtn: "Enviar Diagnóstico para a Jú no WhatsApp",
      q1: {
        title: "1. Qual é a textura natural do seu cabelo?",
        desc: "Selecione a opção que melhor descreve seus fios ao secarem ao ar livre.",
        options: [
          { id: "ondulado", label: "Ondulado com Frizz", desc: "Ondas rebeldes que armam com a umidade", icon: "🌊" },
          { id: "rizado", label: "Cacheado / Encaracolado", desc: "Cachos com volume excessivo e frizz", icon: "🌀" },
          { id: "lacio_rebelde", label: "Liso sem Forma", desc: "Fios lisos, mas com frizz na raiz e pontas ressecadas", icon: "✨" },
          { id: "afro", label: "Muito Crespo / Afro", desc: "Textura densa que requer controle térmico e nutrição máxima", icon: "👑" }
        ]
      },
      q2: {
        title: "2. Quais químicas você possui atualmente no cabelo?",
        desc: "Isso define a temperatura exata de selagem para proteger sua cor e pontas.",
        options: [
          { id: "natural", label: "Natural / Sem Químicas", desc: "Cabelo virgem, sem tintura ou descoloração", icon: "🌿" },
          { id: "tinte", label: "Com Tintura / Banho de Brilho", desc: "Coloração global sem descoloração extrema", icon: "🎨" },
          { id: "mechas", label: "Mechas / Balayage / Loiro", desc: "Requer proteção térmica especial para loiros", icon: "✨" },
          { id: "alisado_previo", label: "Com Alisamento Anterior", desc: "Já possui química anterior e busca retoque seguro", icon: "🔄" }
        ]
      },
      q3: {
        title: "3. Qual é o seu maior incômodo capilar hoje?",
        desc: "Para calibrarmos a intensidade da luz ultravioleta.",
        options: [
          { id: "extremo", label: "Frizz Excessivo na Raiz", desc: "Arma com qualquer suor ou umidade do ar", icon: "⚡" },
          { id: "alto", label: "Frizz Moderado a Alto", desc: "Preciso passar chapinha quase todos os dias", icon: "💨" },
          { id: "puntas_secas", label: "Pontas Secas e sem Brilho", desc: "Busco brilho espelhado e maciez absoluta", icon: "💎" }
        ]
      }
    },
    calculator: {
      badge: "Calculadora de Liberdade & Economia",
      titlePrefix: "Quanto tempo e dinheiro você economiza em ",
      titleHighlight: "4 Meses",
      titleSuffix: "?",
      description:
        "Descubra quantas horas de chapinha e secador você recupera para sua vida pessoal, descanso e momentos especiais ao alisar com a Lisos by Jú.",
      routineTitle: "Sua rotina atual com secador / chapinha:",
      slider1Title: "Quantas vezes usa fontes de calor por semana?",
      slider1Value: (days: number) => `${days} dias / semana`,
      slider1Min: "1 dia",
      slider1Mid: "4 dias",
      slider1Max: "Todos os dias (7)",
      slider2Title: "Minutos por sessão de secagem / chapinha:",
      slider2Value: (mins: number) => `${mins} minutos`,
      slider2Min: "15 min",
      slider2Mid: "45 min",
      slider2Max: "90 min",
      slider3Title: "Gasto mensal com cremes, protetores e reparadores:",
      slider3Value: (cost: number) => `$${cost} USD / mês`,
      savingsBadge: "Sua Economia com Lisos by Jú",
      hoursUnit: "Horas",
      daysSavedText: (days: number) =>
        `Equivale a quase ${days} dias inteiros livres de calor e estresse capilar a cada 4 meses!`,
      productSavingsTitle: "Economia em Produtos",
      productSavingsDesc: "Em cremes e protetores térmicos",
      hairHealthTitle: "Saúde dos Fios",
      hairHealthValue: "100% Preservada",
      hairHealthDesc: "Sem danos diários por calor",
      traditionalTimeLabel: "Tempo tradicional com chapinha:",
      lisosTimeLabel: "Tempo com Lisos by Jú (5 min escovando):",
      ctaButton: "Quero ganhar tempo e agendar meu horário"
    },
    lifestyle: {
      badge: "Estilo de Vida & Liberdade",
      titlePrefix: "Um liso perfeito para ",
      titleHighlight: "todos os seus momentos",
      description:
        "A verdadeira vantagem do método Lisos by Jú é manter o cabelo macio, brilhante e sem frizz em qualquer clima ou ocasião.",
      availabilityBtn: "Ver Disponibilidade",
      socialBannerTitle: "Quer ver mais vídeos e resultados ao vivo?",
      socialBannerDesc: "Siga o perfil oficial @lisosbyju com stories diários e transformações reais.",
      socialBannerBtn: "Seguir @lisosbyju",
      scenarios: [
        {
          id: "playa",
          title: "Na Praia & com Brisa do Mar",
          tagline: "Liberdade sob o vento e a água",
          description: "Mergulhe no mar ou na piscina sem preocupações. Seu cabelo seca naturalmente liso, sedoso e sem nenhum frizz.",
          icon: "Sun",
          bgColor: "from-amber-50 to-teal-50",
          badge: "Anti-Umidade Total"
        },
        {
          id: "restaurante",
          title: "Jantares Elegantes & Gala",
          tagline: "Confiança magnética a cada entrada",
          description: "Reflita a luz com um brilho espelhado que atrai todos os olhares com sofisticação e caimento impecável.",
          icon: "Sparkles",
          bgColor: "from-amber-50 to-rose-50",
          badge: "Efeito Espelho"
        },
        {
          id: "fiestas",
          title: "Casamentos, Eventos & Noites VIP",
          tagline: "Movimento impecável da tarde até o amanhecer",
          description: "Dance e comemore a noite inteira. Seu cabelo mantém a leveza e a sedosidade sem pesar e com balanço natural.",
          icon: "PartyPopper",
          bgColor: "from-purple-50 to-pink-50",
          badge: "Zero Frizz 24/7"
        },
        {
          id: "dia-a-dia",
          title: "Rotina Rápida de 5 Minutos",
          tagline: "Pronta e perfeita todos os dias",
          description: "Esqueça passar 1 hora com escova e chapinha toda manhã. Apenas penteie suavemente e saia pronta para o seu dia.",
          icon: "Clock",
          bgColor: "from-emerald-50 to-sky-50",
          badge: "+45 Horas Economizadas"
        }
      ]
    },
    testimonials: {
      badge: "Histórias & Experiências Reais",
      titlePrefix: "O que dizem nossas ",
      titleHighlight: "Clientes Felizes",
      description:
        "Mulheres que transformaram a relação com o cabelo e agora aproveitam 4 meses de liberdade total.",
      ctaButton: "Junte-se a mais de 1.200 transformações",
      items: [
        {
          id: "t-1",
          name: "Valeria Morales",
          location: "Miami, Flórida",
          rating: 5,
          timeAgo: "Há 2 semanas",
          comment:
            "Já estou no meu 3º mês com o alisamento da Lisos by Jú e meu cabelo continua perfeito! Fui à praia nas férias e, quando saí do mar, secou totalmente liso e brilhante. A Jú é maravilhosa!",
          avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
          verified: true,
          event: "Cliente Verificada • 3º Retoque"
        },
        {
          id: "t-2",
          name: "Camila Restrepo",
          location: "Boca Raton, FL",
          rating: 5,
          timeAgo: "Há 1 mês",
          comment:
            "Eu tinha pavor de alisamento por causa do cheiro forte de formol que ardia os olhos em outros salões. O método da Jú não tem cheiro, não queima e a luz ultravioleta deixou meu cabelo com um brilho surreal.",
          avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
          verified: true,
          event: "Tratamento 100% Sem Formol"
        },
        {
          id: "t-3",
          name: "Lucía Fernández",
          location: "Fort Lauderdale, FL",
          rating: 5,
          timeAgo: "Há 3 semanas",
          comment:
            "Tenho mechas loiras e sempre me diziam que alisamento quebraria meu cabelo. A Jú fez o teste prévio, calibrou a temperatura e meu loiro ficou super hidratado, alinhado e sem frizz.",
          avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
          verified: true,
          event: "Cabelo Descolorido & Loiro"
        }
      ]
    },
    faq: {
      badge: "Respostas Claras & Transparentes",
      titlePrefix: "Perguntas ",
      titleHighlight: "Frequentes",
      description: "Tudo o que você precisa saber antes de agendar seu horário na Lisos by Jú.",
      doubtTitle: "Tem alguma dúvida específica sobre o seu cabelo?",
      doubtDesc: "Envie uma mensagem direta para a Jú e receba uma avaliação gratuita das suas fotos.",
      doubtBtn: "Consultar no WhatsApp",
      items: [
        {
          question: "O alisamento contém formol ou químicas agressivas?",
          answer:
            "Absolutamente NÃO. Na Lisos by Jú trabalhamos com uma fórmula orgânica e botânica de bio-aminoácidos 100% livre de formol, carbocisteína agressiva ou derivados tóxicos. Não produz fumaça sufocante, não irrita os olhos e é totalmente seguro para a sua saúde.",
          category: "seguridad"
        },
        {
          question: "Quanto tempo dura e como funciona o retoque?",
          answer:
            "O alinhamento dos fios tratados é definitivo e dura 4 meses impecável. Após 4 meses, o cabelo terá crescido naturalmente na raiz (cerca de 4 a 6 cm). Na sua manutenção, retocamos exclusivamente a raiz virgem crescida, nutrindo e protegendo o comprimento já alisado.",
          category: "duracion"
        },
        {
          question: "Para que serve a fototerapia com luz ultravioleta / LED azul?",
          answer:
            "A luz ultravioleta e LED azul emite um comprimento de onda terapêutico que abre suavemente as pontes de queratina e fixa os aminoácidos no núcleo da fibra capilar. Isso amplia a durabilidade do liso e confere o famoso 'efeito espelho' (Glass Hair).",
          category: "procedimiento"
        },
        {
          question: "Posso fazer o alisamento se tiver tintura, mechas ou descoloração?",
          answer:
            "Sim. Nosso protocolo inclui diagnóstico de resistência prévio. Para cabelos descoloridos, calibramos as placas de nanotitânio em temperatura controlada (180°C - 190°C) e aplicamos blindagem reconstrutora para que a cor não mude e as pontas não afinem.",
          category: "seguridad"
        },
        {
          question: "Posso ir à praia, piscina ou praticar esportes após o procedimento?",
          answer:
            "Com certeza! Uma das maiores liberdades da Lisos by Jú é poder mergulhar no mar, nadar na piscina ou suar no treino sem medo: ao secar (mesmo naturalmente), o cabelo volta a ficar liso, alinhado e sem frizz.",
          category: "cuidados"
        },
        {
          question: "Como agendar e quanto tempo dura a sessão no estúdio?",
          answer:
            "O procedimento leva de 2.5 a 3.5 horas dependendo do volume e comprimento dos seus fios. Você pode agendar clicando no botão do WhatsApp ou preenchendo o diagnóstico nesta página.",
          category: "procedimiento"
        }
      ]
    },
    bookingModal: {
      badge: "Lisos by Jú • Reserva VIP",
      title: "Agende sua Avaliação Personalizada",
      subtitle: "Preencha seus dados e entraremos em contato rapidamente para confirmar seu horário ideal.",
      nameLabel: "Seu Nome Completo *",
      namePlaceholder: "Ex. Valeria Morales",
      phoneLabel: "WhatsApp com DDD/Código *",
      phonePlaceholder: "+55 (11) 99999-9999",
      emailLabel: "E-mail (Opcional)",
      emailPlaceholder: "seu@email.com",
      hairTypeLabel: "Tipo de Cabelo",
      hairTypeOptions: [
        { value: "ondulado", label: "Ondulado com Frizz" },
        { value: "rizado", label: "Cacheado / Encaracolado" },
        { value: "lacio_rebelde", label: "Liso com Raiz Rebelde" },
        { value: "afro", label: "Muito Crespo / Afro" }
      ],
      chemicalLabel: "Histórico Químico",
      chemicalOptions: [
        { value: "natural", label: "Cabelo Natural / Virgem" },
        { value: "tinte", label: "Com Tintura" },
        { value: "mechas", label: "Com Mechas / Descoloração" },
        { value: "alisado_previo", label: "Com Alisamento Anterior" }
      ],
      dateLabel: "Data Desejada",
      timeLabel: "Horário Preferido",
      timeOptions: [
        { value: "09:30", label: "Manhã (9:30 AM)" },
        { value: "11:00", label: "Manhã (11:00 AM)" },
        { value: "14:00", label: "Tarde (2:00 PM)" },
        { value: "16:30", label: "Tarde (4:30 PM)" }
      ],
      commentsLabel: "Comentários ou dúvidas (Opcional)",
      commentsPlaceholder: "Alguma dúvida sobre seu cabelo?",
      submitBtn: "Confirmar e Abrir WhatsApp",
      submitting: "Reservando...",
      securityBadges: ["Sem spam", "Atendimento direto com a Jú", "Vagas limitadas por dia"],
      successTitle: "Solicitação Registrada com Sucesso!",
      successDesc: "Seu perfil capilar foi registrado no sistema da Lisos by Jú. Para garantir seu horário no salão de imediato, clique abaixo para falar com a Jú:",
      whatsappOpenBtn: "Abrir WhatsApp e Confirmar com a Jú",
      closeBtn: "Fechar janela"
    },
    crmModal: {
      title: "Painel de Leads & Agendamentos",
      badge: "Lisos by Jú CRM",
      subtitle: "Contatos capturados a partir de campanhas do Instagram, Reels e Landing Page.",
      exportCsv: "Exportar CSV",
      filterLabel: "Filtrar:",
      filters: { all: "Todos", pending: "Pendentes", contacted: "Contatados", scheduled: "Agendados" },
      showingCount: (f: number, t: number) => `Exibindo ${f} de ${t} contatos`,
      emptyMessage: "Nenhum contato encontrado nesta categoria.",
      thIdDate: "ID / Data",
      thClient: "Cliente",
      thContact: "WhatsApp / Contato",
      thHairFrizz: "Cabelo & Frizz",
      thDesiredDate: "Data Desejada",
      thStatus: "Status",
      thAction: "Ação",
      toBeScheduled: "A combinar",
      chatBtn: "Conversar",
      statusLabels: { scheduled: "Agendado", contacted: "Contatado", pending: "Pendente" }
    },
    footer: {
      brandDesc: "Estúdio boutique especializado em alisamento orgânico fotônico 100% livre de formol. Brilho efeito espelho, maciez extrema e duração de 4 meses com retoque exclusivo na raiz.",
      instagramBtn: "Instagram: @lisosbyju",
      navTitle: "Navegação",
      guaranteesTitle: "Garantias",
      guarantees: ["0% Formol Certificado", "Fototerapia UV Segura", "Compatível c/ Mechas", "Retoque de Raiz 4M"],
      hoursTitle: "Atendimento & Horários",
      schedule: "Terça a Sábado: 9:00 – 19:00 (Com hora marcada)",
      whatsappText: "WhatsApp: +1 (555) 123-4567",
      bookBtn: "Reservar Meu Horário",
      copyright: (year: number) => `© ${year} Lisos by Jú (lisosbyju.com). Todos os direitos reservados.`,
      staffAccess: "Acesso Staff / Leads CRM",
      madeWith: "para realçar sua beleza natural"
    },
    floatingWhatsApp: "Conversar com a Jú no WhatsApp"
  },

  // ==================== ENGLISH ====================
  en: {
    header: {
      announcement: "Lisos by Jú: 100% Formaldehyde-Free Smoothing • 4-Month Longevity • Root-Only Touch-Ups",
      announcementHighlight: "Lisos by Jú:",
      announcementAction: "Book your custom consultation today",
      brandSubtitle: "Formaldehyde-Free Hair Smoothing",
      nav: {
        method: "The Method",
        beforeAfter: "Before & After",
        diagnostic: "Hair Diagnostic",
        calculator: "Savings Calculator",
        lifestyle: "Results",
        faq: "FAQ"
      },
      bookBtn: "Book Appointment",
      staffTitle: "Lead Dashboard / Salon CRM"
    },
    hero: {
      badgeMethod: "Exclusive Lisos by Jú Method",
      badgeFree: "100% Formaldehyde-Free",
      headlinePrefix: "Flawless sleek hair that lasts ",
      headlineHighlight: "4 months",
      headlineSuffix: " with root touch-ups only.",
      subheadline:
        "Say goodbye to frizz and endless hours of heat damage. Our botanical ultraviolet phototherapy technique delivers an ultra-glossy glass hair finish while keeping your strands healthy and strong.",
      badges: {
        freeTitle: "0% Formaldehyde",
        freeDesc: "No smoke or eye irritation",
        uvTitle: "Ultraviolet Light",
        uvDesc: "Photonic nutrient sealing",
        rootTitle: "Root-Only Retouch",
        rootDesc: "Every 4 months"
      },
      ctaBooking: "Book on WhatsApp",
      ctaQuiz: "Free Diagnostic Quiz",
      socialProof: "Over 1,200 hair transformations with @lisosbyju",
      cardBadge: "100% Real Results • No Filters",
      cardDuration: "4-Month Longevity",
      cardTechniqueTitle: "Signature Toxin-Free Method",
      cardGlassTag: "Glass Hair Effect",
      cardQuote: '"Liquid mirror shine, featherlight movement, and zero frizz even in rain or beach humidity."',
      cardFeatures: ["Safe for bleached & blonde hair", "No eye burning", "Touch-up every 4 months"],
      cardFloatingTitle: '"Completely changed my routine"',
      cardFloatingDesc: "Saved 45 min every morning • Sofia M."
    },
    method: {
      badge: "Hair Science & Botanical Care",
      titlePrefix: "Our Exclusive ",
      titleHighlight: "5-Step Precision Method",
      description:
        "Discover how our ultraviolet phototherapy and 0% formaldehyde protocol transforms unruly, damaged hair into silk-like glass strands without fiber damage.",
      protocolGuarantee: "Protocol Guarantee",
      bookTreatment: "Book This Treatment",
      nextStep: "See next step",
      protocolNumber: "Lisos by Jú • Protocol #",
      steps: [
        {
          id: 1,
          title: "Step 1: Frizz & Hair Health Diagnostic",
          subtitle: "Personalized Evaluation",
          badge: "01. Diagnostic",
          iconName: "Search",
          description:
            "We examine your hair's porosity, elasticity, and chemical history (color, highlights, previous treatments) to calculate the precise temperature and photon exposure time for your strands.",
          highlight: "100% customized to your hair fiber for zero-risk results.",
          duration: "15 min"
        },
        {
          id: 2,
          title: "Step 2: 100% Natural & 0% Formaldehyde Nutrition",
          subtitle: "Non-Toxic Botanical Formula",
          badge: "02. Pure Formula",
          iconName: "Leaf",
          description:
            "We apply our exclusive organic blend rich in bio-amino acids, plant keratin, and biocompatible botanical oils. No harsh fumes, zero eye burning, and no color fading.",
          highlight: "Safe for pregnant, nursing mothers, and sensitive scalps.",
          duration: "40 min"
        },
        {
          id: 3,
          title: "Step 3: Ultraviolet & Blue LED Phototherapy Activation",
          subtitle: "Photonic LED Technology",
          badge: "03. Phototherapy",
          iconName: "Zap",
          description:
            "The targeted UV/Blue light beam penetrates the cuticle to lock nutrients deep inside the hair cortex, enhancing permanent shine and molecular elasticity from within.",
          highlight: "Instant Glass Hair effect and deep structural lock.",
          duration: "20 min"
        },
        {
          id: 4,
          title: "Step 4: Millimetric Root Thermal Alignment",
          subtitle: "Nanotitanium Precision",
          badge: "04. Precision Sealing",
          iconName: "Flame",
          description:
            "Our master stylist meticulously aligns strand by strand with nanotitanium plates calibrated to the exact degree, ensuring smooth, uniform fall without flat stiffness.",
          highlight: "Zero heaviness: natural movement with a featherlight touch.",
          duration: "60-90 min"
        },
        {
          id: 5,
          title: "Step 5: 4 Months of Flawless Sleek Hair (Root-Only Touch-Up)",
          subtitle: "Guaranteed Freedom & Longevity",
          badge: "05. 4 Months of Sleek Hair",
          iconName: "Calendar",
          description:
            "Enjoy 120 days of silky, frizz-free hair. When you return in 4 months, we only treat the new root growth, preserving the length and health of your ends.",
          highlight: "Save over 45 hours of blowouts and flat ironing each season.",
          duration: "120 days duration"
        }
      ]
    },
    beforeAfter: {
      badge: "100% Real Evidence",
      titlePrefix: "Interactive ",
      titleHighlight: "Before & After",
      description:
        "Drag the central slider to compare natural textures with the high-gloss, frizz-free finish achieved in a single salon session.",
      casePrefix: "Case",
      afterTag: "✨ AFTER (Lisos by Jú)",
      beforeTag: "⚠️ BEFORE",
      dragHint: "↔️ Drag sideways to compare",
      diagnosticTitle: "Diagnostic & Solution",
      challengeTitle: "The Challenge:",
      resultTitle: "The Lisos by Jú Result:",
      ctaButton: "I want this transformation for my hair",
      items: [
        {
          id: "ba-1",
          title: "Lisos by Jú Transformation (100% Toxin-Free)",
          clientName: "Lisos by Jú Client",
          hairType: "Frizzy Wavy Hair → Glass Hair Mirror Sleek",
          challenge: "Severe humidity frizz, excessive bulk, and daily flat iron dependency.",
          solution: "Organic Photonic Smoothing by Lisos by Jú with UV light and millimetric nanotitanium sealing.",
          beforeImg: "/antes.png",
          afterImg: "/depois.png",
          tags: ["0% Formaldehyde", "Mirror Shine", "4-Month Longevity"]
        },
        {
          id: "ba-2",
          title: "Curly Hair with Balayage Highlights",
          clientName: "Daniela R. (Orlando, FL)",
          hairType: "Type 3A Curly / Blonde Bleached",
          challenge: "Afraid traditional chemicals would break fragile blonde ends or alter color tone.",
          solution: "Amino acid bonding shield + botanical photonic treatment at calibrated heat.",
          beforeImg: "/antes.png",
          afterImg: "/depois.png",
          tags: ["Protected Blonde", "3D Gloss", "Healthy Ends"]
        },
        {
          id: "ba-3",
          title: "4-Month Root Regrowth Retouch",
          clientName: "Mariana G. (Tampa, FL)",
          hairType: "Root-Only Retouch",
          challenge: "Keeping hair lengths glossy without overprocessing already treated strands.",
          solution: "4-month root touch-up with UV phototherapy, leaving lengths hydrated and untouched.",
          beforeImg: "/antes.png",
          afterImg: "/depois.png",
          tags: ["Roots Only", "Length Care", "Long Lasting"]
        }
      ]
    },
    diagnostic: {
      badge: "Smart Hair Diagnostic",
      titlePrefix: "Discover Your Custom ",
      titleHighlight: "Smoothing Protocol",
      description:
        "Answer 3 quick questions to calculate your personalized UV phototherapy time, botanical formula, and expected longevity.",
      stepIndicator: (step: number) => `Step ${step} of 3`,
      completed: "Diagnostic Complete!",
      nextQuestion: "Next Question",
      prevQuestion: "Back",
      seeResults: "View My Custom Diagnostic",
      calibrating: "Calibrating Protocol...",
      repeatTest: "Retake quiz",
      resultsTitle: "Protocol Successfully Calibrated",
      resultsSubtitle: (hairType: string) => `Engineered for your hair type (${hairType}) with a 100% formaldehyde-free formula.`,
      specs: {
        uv: "UV Phototherapy",
        minutes: "minutes",
        temp: "Temperature",
        tempSafe: "(Safe)",
        time: "Salon Duration",
        hours: "hours",
        retouch: "Next Retouch",
        retouchValue: "In 4 Months (Root)"
      },
      aftercareTitle: "🌿 Recommended Aftercare Routine:",
      extraProtection: "✨ Bond Shielding:",
      bookingPrompt: "Book your appointment with this saved diagnostic:",
      namePlaceholder: "Your full name",
      phonePlaceholder: "Your WhatsApp phone number",
      whatsappBtn: "Send Diagnostic to Jú via WhatsApp",
      q1: {
        title: "1. What is your current natural hair texture?",
        desc: "Select the option that best matches your hair when left to air-dry naturally.",
        options: [
          { id: "ondulado", label: "Wavy with Frizz", desc: "Unruly waves that puff up in humidity", icon: "🌊" },
          { id: "rizado", label: "Curly / Coily", desc: "Defined curls with high volume and heavy frizz", icon: "🌀" },
          { id: "lacio_rebelde", label: "Straight with Frizz", desc: "Straight strands with root frizz and split ends", icon: "✨" },
          { id: "afro", label: "Coarse / Afro Texture", desc: "Dense texture requiring maximum thermal calibration", icon: "👑" }
        ]
      },
      q2: {
        title: "2. What chemical treatments do you currently have?",
        desc: "This helps us determine the optimal sealing temperature to safeguard your color and ends.",
        options: [
          { id: "natural", label: "Natural / Virgin Hair", desc: "Untreated hair with no dye or bleach", icon: "🌿" },
          { id: "tinte", label: "Single-Process Color / Gloss", desc: "All-over tint without high-lift bleach", icon: "🎨" },
          { id: "mechas", label: "Highlights / Balayage / Bleach", desc: "Requires heat shield protection for blondes", icon: "✨" },
          { id: "alisado_previo", label: "Previous Straightening", desc: "Already has prior smoothing and seeking regrowth touch-up", icon: "🔄" }
        ]
      },
      q3: {
        title: "3. What is your biggest hair struggle today?",
        desc: "To calibrate ultraviolet phototherapy intensity.",
        options: [
          { id: "extremo", label: "Severe Root Frizz", desc: "Puffs up with the slightest sweat or humidity", icon: "⚡" },
          { id: "alto", label: "Moderate to High Frizz", desc: "Must use a flat iron nearly every morning", icon: "💨" },
          { id: "puntas_secas", label: "Dry Dull Ends", desc: "Seeking mirror shine and silky touch", icon: "💎" }
        ]
      }
    },
    calculator: {
      badge: "Freedom & Savings Calculator",
      titlePrefix: "How much time and money do you save in ",
      titleHighlight: "4 Months",
      titleSuffix: "?",
      description:
        "Discover how many hours of blowout and heat styling you reclaim for your personal life, travel, and sleep with Lisos by Jú.",
      routineTitle: "Your current blowout & flat iron routine:",
      slider1Title: "How many times do you use heat styling per week?",
      slider1Value: (days: number) => `${days} days / week`,
      slider1Min: "1 day",
      slider1Mid: "4 days",
      slider1Max: "Every day (7)",
      slider2Title: "Minutes spent per styling session:",
      slider2Value: (mins: number) => `${mins} minutes`,
      slider2Min: "15 min",
      slider2Mid: "45 min",
      slider2Max: "90 min",
      slider3Title: "Monthly spending on serums, heat protectants & masks:",
      slider3Value: (cost: number) => `$${cost} USD / month`,
      savingsBadge: "Your Savings with Lisos by Jú",
      hoursUnit: "Hours",
      daysSavedText: (days: number) =>
        `Equals nearly ${days} full days free of flat irons and hair stress every 4 months!`,
      productSavingsTitle: "Product Savings",
      productSavingsDesc: "Saved on creams and heat sprays",
      hairHealthTitle: "Hair Fiber Health",
      hairHealthValue: "100% Preserved",
      hairHealthDesc: "Zero daily heat damage",
      traditionalTimeLabel: "Traditional time with flat iron:",
      lisosTimeLabel: "Time with Lisos by Jú (5 min brush):",
      ctaButton: "Reclaim your time & book your appointment"
    },
    lifestyle: {
      badge: "Lifestyle & Freedom",
      titlePrefix: "Flawless sleek hair for ",
      titleHighlight: "every single moment",
      description:
        "The real magic of Lisos by Jú is that your hair stays silky, radiant, and frizz-free regardless of weather, water, or occasion.",
      availabilityBtn: "Check Availability",
      socialBannerTitle: "Want to see more live videos and transformations?",
      socialBannerDesc: "Follow our official account @lisosbyju for daily stories and client journeys.",
      socialBannerBtn: "Follow @lisosbyju",
      scenarios: [
        {
          id: "playa",
          title: "At the Beach & Ocean Breeze",
          tagline: "Freedom in wind, salt, and water",
          description: "Step out of the ocean or pool with confidence. Your hair air-dries completely straight, smooth, and with zero frizz.",
          icon: "Sun",
          bgColor: "from-amber-50 to-teal-50",
          badge: "Total Anti-Humidity"
        },
        {
          id: "restaurante",
          title: "Fine Dining & Gala Evenings",
          tagline: "Effortless magnetic confidence",
          description: "Catch candlelight reflections with an ultra-sleek glass finish that turns heads with elegance and sophisticated shine.",
          icon: "Sparkles",
          bgColor: "from-amber-50 to-rose-50",
          badge: "Glass Hair Glow"
        },
        {
          id: "fiestas",
          title: "Weddings, VIP Nights & Parties",
          tagline: "Impeccable flow from dusk till dawn",
          description: "Dance and celebrate all night. Your hair maintains its silky cascade, never falling flat, with natural airy bounce.",
          icon: "PartyPopper",
          bgColor: "from-purple-50 to-pink-50",
          badge: "Zero Frizz 24/7"
        },
        {
          id: "dia-a-dia",
          title: "5-Minute Morning Routine",
          tagline: "Ready and polished every day",
          description: "Forget spending an hour with styling tools every single morning. Just gentle brushing and you are ready to conquer your day.",
          icon: "Clock",
          bgColor: "from-emerald-50 to-sky-50",
          badge: "+45 Hours Saved"
        }
      ]
    },
    testimonials: {
      badge: "Real Stories & Experiences",
      titlePrefix: "What Our ",
      titleHighlight: "Happy Clients Say",
      description:
        "Women who transformed their relationship with their hair and now enjoy 4 months of pure effortless freedom.",
      ctaButton: "Join over 1,200 transformations",
      items: [
        {
          id: "t-1",
          name: "Valeria Morales",
          location: "Miami, Florida",
          rating: 5,
          timeAgo: "2 weeks ago",
          comment:
            "I'm on month 3 of my Lisos by Jú smoothing and my hair is still flawless! Went on a beach vacation and when I stepped out of the ocean, it dried completely straight and shiny. Jú is a true master.",
          avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
          verified: true,
          event: "Verified Client • 3rd Touch-up"
        },
        {
          id: "t-2",
          name: "Camila Restrepo",
          location: "Boca Raton, FL",
          rating: 5,
          timeAgo: "1 month ago",
          comment:
            "I was terrified of keratin treatments because of the toxic fumes and burning eyes at other salons. Jú's organic method has zero fumes, no burning, and the UV light gave my hair an unreal mirror shine.",
          avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
          verified: true,
          event: "100% Formaldehyde-Free"
        },
        {
          id: "t-3",
          name: "Lucía Fernández",
          location: "Fort Lauderdale, FL",
          rating: 5,
          timeAgo: "3 weeks ago",
          comment:
            "I have bleached blonde highlights and other salons always warned it would break my hair. Jú did a diagnostic, adjusted the temperature, and my blonde stayed strong, healthy, and ultra-silky.",
          avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
          verified: true,
          event: "Bleached & Blonde Hair"
        }
      ]
    },
    faq: {
      badge: "Clear & Honest Answers",
      titlePrefix: "Frequently Asked ",
      titleHighlight: "Questions",
      description: "Everything you need to know before booking your appointment at Lisos by Jú.",
      doubtTitle: "Have a specific question about your hair?",
      doubtDesc: "Message Jú directly and receive a complimentary hair review of your photos.",
      doubtBtn: "Consult via WhatsApp",
      items: [
        {
          question: "Does the treatment contain formaldehyde or harsh chemicals?",
          answer:
            "Absolutely NOT. At Lisos by Jú, we exclusively formulate with 100% organic, botanical bio-amino acids free of formaldehyde, carbocysteine, or harsh toxins. It produces no toxic smoke, zero eye irritation, and is completely safe.",
          category: "seguridad"
        },
        {
          question: "How long does it last and how do touch-ups work?",
          answer:
            "The smoothing effect on treated strands is permanent and lasts 4 months in peak condition. Over 4 months, you will have 4 to 6 cm of natural root regrowth. During maintenance, we only treat the new roots, leaving the lengths protected and nourished.",
          category: "duracion"
        },
        {
          question: "What does ultraviolet / blue LED phototherapy do?",
          answer:
            "The therapeutic wavelength gently opens keratin bonds to lock amino acids into the deep cortex. This significantly extends durability and gives hair its signature 'Glass Hair' liquid shine.",
          category: "procedimiento"
        },
        {
          question: "Can I get this treatment if I have dye, highlights, or bleach?",
          answer:
            "Yes! Our protocol includes an elasticity and resistance diagnostic. For bleached or colored hair, we calibrate the nanotitanio plates to safe temperatures (180°C - 190°C) and apply an amino acid bond shield.",
          category: "seguridad"
        },
        {
          question: "Can I go to the beach, swim in pools, or work out afterwards?",
          answer:
            "100% yes! One of the biggest benefits of Lisos by Jú is freedom. You can swim in the ocean, workout, and wash your hair; as it dries (even air-dry), it falls sleek, aligned, and frizz-free.",
          category: "cuidados"
        },
        {
          question: "How do I book and how long does the appointment take?",
          answer:
            "Sessions take approximately 2.5 to 3.5 hours depending on your hair's density and length. You can book by clicking the WhatsApp button or completing the diagnostic on this page.",
          category: "procedimiento"
        }
      ]
    },
    bookingModal: {
      badge: "Lisos by Jú • VIP Booking",
      title: "Book Your Personalized Consultation",
      subtitle: "Fill in your details and we will contact you immediately to lock in your preferred appointment slot.",
      nameLabel: "Your Full Name *",
      namePlaceholder: "e.g. Valeria Morales",
      phoneLabel: "WhatsApp Number (with Country Code) *",
      phonePlaceholder: "+1 (305) 000-0000",
      emailLabel: "Email Address (Optional)",
      emailPlaceholder: "your@email.com",
      hairTypeLabel: "Hair Type",
      hairTypeOptions: [
        { value: "ondulado", label: "Wavy with Frizz" },
        { value: "rizado", label: "Curly / Coily" },
        { value: "lacio_rebelde", label: "Straight with Root Frizz" },
        { value: "afro", label: "Coarse / Afro Texture" }
      ],
      chemicalLabel: "Chemical History",
      chemicalOptions: [
        { value: "natural", label: "Virgin / Natural Hair" },
        { value: "tinte", label: "Color Treated" },
        { value: "mechas", label: "Highlights / Balayage / Bleach" },
        { value: "alisado_previo", label: "Previous Straightening" }
      ],
      dateLabel: "Preferred Date",
      timeLabel: "Preferred Time",
      timeOptions: [
        { value: "09:30", label: "Morning (9:30 AM)" },
        { value: "11:00", label: "Morning (11:00 AM)" },
        { value: "14:00", label: "Afternoon (2:00 PM)" },
        { value: "16:30", label: "Afternoon (4:30 PM)" }
      ],
      commentsLabel: "Notes or questions (Optional)",
      commentsPlaceholder: "Any questions about your hair?",
      submitBtn: "Confirm & Open WhatsApp",
      submitting: "Submitting...",
      securityBadges: ["No spam", "Direct concierge with Jú", "Limited daily slots"],
      successTitle: "Appointment Request Received!",
      successDesc: "Your hair profile has been logged in the Lisos by Jú system. To instantly secure your preferred slot, click below to chat with Jú:",
      whatsappOpenBtn: "Open WhatsApp & Confirm with Jú",
      closeBtn: "Close window"
    },
    crmModal: {
      title: "Leads & Appointment CRM",
      badge: "Lisos by Jú CRM",
      subtitle: "Inquiries captured from Instagram ads, Reels, and Landing Page.",
      exportCsv: "Export CSV",
      filterLabel: "Filter:",
      filters: { all: "All", pending: "Pending", contacted: "Contacted", scheduled: "Scheduled" },
      showingCount: (f: number, t: number) => `Showing ${f} of ${t} leads`,
      emptyMessage: "No leads found in this category.",
      thIdDate: "ID / Date",
      thClient: "Client",
      thContact: "WhatsApp / Contact",
      thHairFrizz: "Hair & Frizz",
      thDesiredDate: "Desired Date",
      thStatus: "Status",
      thAction: "Action",
      toBeScheduled: "To be scheduled",
      chatBtn: "Chat",
      statusLabels: { scheduled: "Scheduled", contacted: "Contacted", pending: "Pending" }
    },
    footer: {
      brandDesc: "Boutique studio specializing in 100% formaldehyde-free organic photonic hair smoothing. Mirror glass shine, silky touch, and 4-month longevity with root-only touch-ups.",
      instagramBtn: "Instagram: @lisosbyju",
      navTitle: "Navigation",
      guaranteesTitle: "Guarantees",
      guarantees: ["0% Formaldehyde Certified", "Safe UV Phototherapy", "Bleach & Blonde Safe", "4-Month Root Touch-Up"],
      hoursTitle: "Salon Hours & Booking",
      schedule: "Tuesday to Saturday: 9:00 AM – 7:00 PM (By Appointment)",
      whatsappText: "WhatsApp: +1 (555) 123-4567",
      bookBtn: "Book My Session",
      copyright: (year: number) => `© ${year} Lisos by Jú (lisosbyju.com). All rights reserved.`,
      staffAccess: "Staff Access / Leads CRM",
      madeWith: "to highlight your natural beauty"
    },
    floatingWhatsApp: "Chat with Jú on WhatsApp"
  }
};
