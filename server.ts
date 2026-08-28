import express, { Request, Response } from "express";
import path from "path";
import { exec } from "child_process";
import { createServer as createViteServer } from "vite";

interface LeadRecord {
  id: string;
  name: string;
  phone: string;
  email?: string;
  hairType: string;
  frizzLevel: string;
  chemicalHistory: string;
  preferredDate?: string;
  preferredTime?: string;
  comments?: string;
  createdAt: string;
  status: "pending" | "contacted" | "scheduled" | "completed";
  source: string;
}

const leadsDatabase: LeadRecord[] = [
  {
    id: "LBJ-1082",
    name: "Valeria Morales",
    phone: "+1 (305) 984-2190",
    email: "valeria.m@example.com",
    hairType: "Ondulado Rebelde",
    frizzLevel: "Alto",
    chemicalHistory: "Mechas / Balayage",
    preferredDate: "2026-09-02",
    preferredTime: "14:00",
    comments: "Quiero eliminar el frizz sin perder el largo ni dañar el rubio.",
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    status: "scheduled",
    source: "Instagram Reels (@lisosbyju)"
  },
  {
    id: "LBJ-1083",
    name: "Camila Restrepo",
    phone: "+1 (786) 431-8822",
    email: "camila.restrepo@example.com",
    hairType: "Rizado / Encrespado",
    frizzLevel: "Extremo",
    chemicalHistory: "Natural",
    preferredDate: "2026-09-04",
    preferredTime: "10:30",
    comments: "Primera vez que me hago alisado, busco algo 100% libre de formol.",
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    status: "pending",
    source: "Landing Page Diagnóstico"
  },
  {
    id: "LBJ-1084",
    name: "Gabriela Silva",
    phone: "+1 (407) 512-9901",
    email: "gabi.silva@example.com",
    hairType: "Lacio con Frizz en Raíz",
    frizzLevel: "Moderado",
    chemicalHistory: "Tinte Oscuro",
    preferredDate: "2026-09-05",
    preferredTime: "16:00",
    comments: "Solo retoque de raíz de 4 meses.",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: "contacted",
    source: "Campaña Restaurante/Gala"
  }
];

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json());

  // --- API ROUTES ---

  // Health check
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({
      status: "ok",
      brand: "Lisos by Jú",
      instagram: "@lisosbyju",
      timestamp: new Date().toISOString()
    });
  });

  // Get Leads
  app.get("/api/leads", (_req: Request, res: Response) => {
    res.json({
      success: true,
      count: leadsDatabase.length,
      data: leadsDatabase
    });
  });

  // Create new booking lead
  app.post("/api/leads", (req: Request, res: Response) => {
    const {
      name,
      phone,
      email,
      hairType = "ondulado",
      frizzLevel = "alto",
      chemicalHistory = "natural",
      preferredDate,
      preferredTime,
      comments = "",
      source = "Web Direct"
    } = req.body;

    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        error: "Nombre y teléfono son obligatorios para coordinar tu cita."
      });
    }

    const newId = `LBJ-${Math.floor(1000 + Math.random() * 9000)}`;
    const newLead: LeadRecord = {
      id: newId,
      name,
      phone,
      email,
      hairType,
      frizzLevel,
      chemicalHistory,
      preferredDate,
      preferredTime,
      comments,
      createdAt: new Date().toISOString(),
      status: "pending",
      source
    };

    leadsDatabase.unshift(newLead);

    // Formatted WhatsApp message link for one-click concierge
    const cleanPhone = "15551234567"; // Salon Official WhatsApp Line
    const lang = req.body.language || "es";
    let whatsappMessage = "";

    if (lang === "pt") {
      whatsappMessage = encodeURIComponent(
        `Olá Jú! ✨ Vim pelo site lisosbyju.com. Meu nome é *${name}*.\n` +
        `📌 Tipo de cabelo: ${hairType}\n` +
        `✨ Nível de Frizz: ${frizzLevel}\n` +
        `🌿 Histórico: ${chemicalHistory}\n` +
        (preferredDate ? `📅 Data desejada: ${preferredDate} às ${preferredTime || "combinar"}\n` : "") +
        `Gostaria de agendar minha avaliação para o Alisamento 100% Sem Formol (duração de 4 meses).`
      );
    } else if (lang === "en") {
      whatsappMessage = encodeURIComponent(
        `Hello Jú! ✨ Coming from lisosbyju.com. My name is *${name}*.\n` +
        `📌 Hair type: ${hairType}\n` +
        `✨ Frizz level: ${frizzLevel}\n` +
        `🌿 Chemical history: ${chemicalHistory}\n` +
        (preferredDate ? `📅 Desired date: ${preferredDate} at ${preferredTime || "TBD"}\n` : "") +
        `I would like to book my consultation for the 100% Formaldehyde-Free Smoothing (4-month duration).`
      );
    } else {
      whatsappMessage = encodeURIComponent(
        `¡Hola Jú! ✨ Vengo desde lisosbyju.com. Mi nombre es *${name}*.\n` +
        `📌 Tipo de cabello: ${hairType}\n` +
        `✨ Nivel de Frizz: ${frizzLevel}\n` +
        `🌿 Historial: ${chemicalHistory}\n` +
        (preferredDate ? `📅 Fecha deseada: ${preferredDate} a las ${preferredTime || "convenir"}\n` : "") +
        `Me gustaría reservar mi evaluación para el Alisado 100% Sin Formol (duración 4 meses).`
      );
    }

    const whatsappLink = `https://wa.me/${cleanPhone}?text=${whatsappMessage}`;

    return res.status(201).json({
      success: true,
      message: "Lead registrado exitosamente. Listo para atención personalizada.",
      data: newLead,
      whatsappLink
    });
  });

function computeDiagnostic(hairType: string, chemicalHistory: string, frizzLevel: string, _washingFrequency?: string, lang: string = "es") {
  let treatmentType = "Alisado Orgánico Fotónico 100% Libre de Formol";
  let aftercare = "Champú sin sal + Mascarilla de nutrición cada 15 días";
  let specialPrep: string | undefined = undefined;

  if (lang === "pt") {
    treatmentType = "Alisamento Orgânico Fotônico 100% Livre de Formol";
    aftercare = "Shampoo sem sal + Máscara de nutrição a cada 15 dias";
  } else if (lang === "en") {
    treatmentType = "100% Formaldehyde-Free Photonic Organic Smoothing";
    aftercare = "Sulfate-free shampoo + Nourishing hair mask every 15 days";
  }

  const recommendations: Record<string, any> = {
    treatment_type: treatmentType,
    uv_photon_duration_minutes: 15,
    temperature_celsius: 210,
    estimated_salon_duration_hours: 3.0,
    root_retouch_recommended_weeks: 16,
    aftercare_routine: aftercare
  };

  if (frizzLevel === "alto" || frizzLevel === "extremo") {
    recommendations.uv_photon_duration_minutes = 20;
    recommendations.temperature_celsius = 220;
    recommendations.estimated_salon_duration_hours = 3.5;
  }

  if (["decolorado", "mechas", "tinte"].includes(chemicalHistory)) {
    recommendations.temperature_celsius = 190;
    if (lang === "pt") {
      specialPrep = "Blindagem e plex reconstrutor antes do alinhamento";
      aftercare = "Kit Pós-Tratamento Reconstrutor Lisos by Jú";
    } else if (lang === "en") {
      specialPrep = "Bond shield and plex reconstructor before alignment";
      aftercare = "Lisos by Jú Post-Treatment Reconstructor Kit";
    } else {
      specialPrep = "Blindaje y plex reconstructor antes de la alineación";
      aftercare = "Kit Post-Tratamiento Reconstructor Lisos by Jú";
    }
    recommendations.special_prep = specialPrep;
    recommendations.aftercare_routine = aftercare;
  }

  if (["afro", "muy_rizado"].includes(hairType)) {
    recommendations.estimated_salon_duration_hours = 4.0;
    recommendations.root_retouch_recommended_weeks = 14;
  }

  return recommendations;
}

function computeSavings(sessionsPerWeek = 4, minutesPerSession = 45, monthlyProductCost = 60) {
  const weeks = 17.33;
  const totalSessions = sessionsPerWeek * weeks;
  const totalMinutes = totalSessions * minutesPerSession;
  const totalHours = Math.round((totalMinutes / 60) * 10) / 10;
  const lisosTotalHours = Math.round(((totalSessions * 5) / 60) * 10) / 10;
  const hoursSaved = Math.max(0, Math.round((totalHours - lisosTotalHours) * 10) / 10);
  const totalProductCost = monthlyProductCost * 4;

  return {
    traditional_hours_spent_4_months: totalHours,
    lisos_hours_spent_4_months: lisosTotalHours,
    hours_saved_in_4_months: hoursSaved,
    days_of_life_saved: Math.round((hoursSaved / 24) * 10) / 10,
    product_cost_saved_usd: Math.round(totalProductCost * 0.75 * 100) / 100
  };
}

  // Smart Hair Diagnostic calculation
  app.post("/api/diagnostic", (req: Request, res: Response) => {
    const { hairType, chemicalHistory, frizzLevel, washingFrequency, language = "es" } = req.body;

    const payload = JSON.stringify({
      action: "diagnostic",
      hair_type: hairType || "ondulado",
      chemical_history: chemicalHistory || "natural",
      frizz_level: frizzLevel || "alto",
      washing_frequency: washingFrequency || "3_veces"
    });

    exec(`python3 scripts/lead_analyzer.py '${payload}'`, (error, stdout, _stderr) => {
      if (error || !stdout) {
        const data = computeDiagnostic(
          hairType || "ondulado",
          chemicalHistory || "natural",
          frizzLevel || "alto",
          washingFrequency,
          language
        );
        return res.json({ success: true, data });
      }

      try {
        const parsed = JSON.parse(stdout);
        res.json({ success: true, data: parsed.data });
      } catch (e) {
        const data = computeDiagnostic(
          hairType || "ondulado",
          chemicalHistory || "natural",
          frizzLevel || "alto",
          washingFrequency,
          language
        );
        res.json({ success: true, data });
      }
    });
  });

  // Calculate time and cost savings
  app.post("/api/savings", (req: Request, res: Response) => {
    const { sessionsPerWeek = 4, minutesPerSession = 45, monthlyProductCost = 60 } = req.body;

    const payload = JSON.stringify({
      action: "savings",
      sessions_per_week: Number(sessionsPerWeek),
      minutes_per_session: Number(minutesPerSession),
      monthly_product_cost_usd: Number(monthlyProductCost)
    });

    exec(`python3 scripts/lead_analyzer.py '${payload}'`, (error, stdout) => {
      if (error || !stdout) {
        const data = computeSavings(
          Number(sessionsPerWeek),
          Number(minutesPerSession),
          Number(monthlyProductCost)
        );
        return res.json({ success: true, data });
      }

      try {
        const parsed = JSON.parse(stdout);
        res.json({ success: true, data: parsed.data });
      } catch {
        const data = computeSavings(
          Number(sessionsPerWeek),
          Number(minutesPerSession),
          Number(monthlyProductCost)
        );
        res.json({ success: true, data });
      }
    });
  });

  // Salon Info & Brand Details
  app.get("/api/salon-info", (_req: Request, res: Response) => {
    res.json({
      brand: "Lisos by Jú",
      tagline: "El Arte del Liso Perfecto & Saludable",
      instagram: "@lisosbyju",
      instagramUrl: "https://instagram.com/lisosbyju",
      whatsappNumber: "+1 (555) 123-4567",
      locations: [
        {
          name: "Boutique Studio Principal",
          address: "Distrito de Lujo & Belleza, Suite 400",
          schedule: "Martes a Sábado: 9:00 AM - 7:00 PM",
          valetParking: true
        }
      ],
      features: [
        "100% Libre de Formol y Derivados Tóxicos",
        "Durabilidad Comprobada de 4 Meses",
        "Retoque Exclusivo de Raíz (Cuidado del Largo)",
        "Activación Fotónica con Luz Ultravioleta / LED Azul",
        "Apto para Todo Tipo de Cabello, Decolorados y Mechas",
        "Acabado Efecto Espejo (Glass Hair) con Movimiento Natural"
      ]
    });
  });

  // --- VITE MIDDLEWARE / STATIC ASSETS ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`✨ Lisos by Jú Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start Lisos by Jú server:", err);
});
