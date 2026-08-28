import { MethodStep, BeforeAfterItem, TestimonialItem, FAQItem } from "../types";

export const methodSteps: MethodStep[] = [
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
];

export const beforeAfterGallery: BeforeAfterItem[] = [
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
];

export const lifestyleScenarios = [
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
];

export const testimonials: TestimonialItem[] = [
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
];

export const faqs: FAQItem[] = [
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
];
