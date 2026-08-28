export type Language = "pt" | "es" | "en";

export interface MethodStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  iconName: string;
  highlight: string;
  duration?: string;
  imagePromptDescription?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  clientName: string;
  hairType: string;
  challenge: string;
  solution: string;
  beforeImg: string;
  afterImg: string;
  tags: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  timeAgo: string;
  comment: string;
  avatarUrl: string;
  verified: boolean;
  event: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "seguridad" | "duracion" | "cuidados" | "procedimiento";
}

export interface HairQuizAnswer {
  hairType: string;
  frizzLevel: string;
  chemicalHistory: string;
  stylingFrequency: string;
  primaryGoal: string;
}

export interface DiagnosticResult {
  treatment_type: string;
  uv_photon_duration_minutes: number;
  temperature_celsius: number;
  estimated_salon_duration_hours: number;
  root_retouch_recommended_weeks: number;
  aftercare_routine: string;
  special_prep?: string;
}

export interface SavingsResult {
  traditional_hours_spent_4_months: number;
  lisos_hours_spent_4_months: number;
  hours_saved_in_4_months: number;
  days_of_life_saved: number;
  product_cost_saved_usd: number;
}

export interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  hairType: string;
  frizzLevel: string;
  chemicalHistory: string;
  preferredDate?: string;
  preferredTime?: string;
  comments?: string;
}
