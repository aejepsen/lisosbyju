import React, { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { X, Users, RefreshCw, Phone, Calendar, Download, Filter } from "lucide-react";

interface LeadItem {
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
  status: string;
  source: string;
}

interface LeadDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeadDashboardModal: React.FC<LeadDashboardModalProps> = ({ isOpen, onClose }) => {
  const { language, t } = useLanguage();
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<string>("all");

  const crmT = t.crmModal;

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      const json = await res.json();
      if (json.success) {
        setLeads(json.data);
      }
    } catch {
      console.error("Error fetching leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLeads();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredLeads = leads.filter((item) => {
    if (filter === "all") return true;
    return item.status === filter;
  });

  const exportCSV = () => {
    const headers = ["ID", "Name", "Phone", "Email", "Hair Type", "Frizz", "Chemicals", "Desired Date", "Status", "Source"];
    const rows = leads.map((l) => [
      l.id,
      l.name,
      l.phone,
      l.email || "",
      l.hairType,
      l.frizzLevel,
      l.chemicalHistory,
      `${l.preferredDate || ""} ${l.preferredTime || ""}`,
      l.status,
      l.source
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Lisos_by_Ju_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getChatGreeting = (name: string) => {
    if (language === "pt") return `Olá ${name}! ✨ Aqui é a Jú da Lisos by Jú sobre o seu agendamento.`;
    if (language === "en") return `Hello ${name}! ✨ This is Jú from Lisos by Jú regarding your appointment request.`;
    return `¡Hola ${name}! ✨ Te escribe Jú de Lisos by Jú sobre tu solicitud de cita.`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-stone-200 my-8 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-stone-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-stone-950 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  {crmT.title}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                  {crmT.badge}
                </span>
              </div>
              <p className="text-xs text-stone-500">
                {crmT.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchLeads}
              disabled={loading}
              title="Recarregar"
              className="p-2 rounded-xl border border-stone-200 text-stone-600 hover:bg-stone-50 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>

            <button
              onClick={exportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{crmT.exportCsv}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors ml-2 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters and Stats */}
        <div className="py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs">
            <Filter className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-stone-500 font-medium">{crmT.filterLabel}</span>
            {(["all", "pending", "contacted", "scheduled"] as const).map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1 rounded-lg font-bold capitalize transition-colors cursor-pointer ${
                  filter === st
                    ? "bg-amber-400 text-stone-950"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {crmT.filters[st]}
              </button>
            ))}
          </div>

          <div className="text-xs text-stone-500 font-medium">
            {crmT.showingCount(filteredLeads.length, leads.length)}
          </div>
        </div>

        {/* Leads Table List */}
        <div className="flex-1 overflow-y-auto border border-stone-200 rounded-2xl">
          {filteredLeads.length === 0 ? (
            <div className="py-12 text-center text-stone-400 text-sm">
              {crmT.emptyMessage}
            </div>
          ) : (
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-stone-50 text-stone-600 uppercase font-semibold border-b border-stone-200 sticky top-0">
                <tr>
                  <th className="p-3.5">{crmT.thIdDate}</th>
                  <th className="p-3.5">{crmT.thClient}</th>
                  <th className="p-3.5">{crmT.thContact}</th>
                  <th className="p-3.5">{crmT.thHairFrizz}</th>
                  <th className="p-3.5">{crmT.thDesiredDate}</th>
                  <th className="p-3.5">{crmT.thStatus}</th>
                  <th className="p-3.5 text-right">{crmT.thAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredLeads.map((l) => (
                  <tr key={l.id} className="hover:bg-amber-50/40 transition-colors">
                    <td className="p-3.5 font-mono text-stone-500">
                      <span className="font-bold text-stone-900">{l.id}</span>
                      <br />
                      <span className="text-[10px]">
                        {new Date(l.createdAt).toLocaleDateString(language === "pt" ? "pt-BR" : language === "en" ? "en-US" : "es-ES")}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <p className="font-bold text-stone-900 text-sm">{l.name}</p>
                      <p className="text-[11px] text-stone-500">{l.source}</p>
                    </td>
                    <td className="p-3.5">
                      <a
                        href={`https://wa.me/${l.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{l.phone}</span>
                      </a>
                      {l.email && <p className="text-[10px] text-stone-400">{l.email}</p>}
                    </td>
                    <td className="p-3.5">
                      <span className="font-semibold text-stone-800">{l.hairType}</span>
                      <br />
                      <span className="text-[10px] text-amber-800 font-medium">
                        Frizz: {l.frizzLevel} • {l.chemicalHistory}
                      </span>
                    </td>
                    <td className="p-3.5">
                      {l.preferredDate ? (
                        <div className="flex items-center gap-1 text-stone-700 font-medium">
                          <Calendar className="w-3 h-3 text-stone-400" />
                          <span>{l.preferredDate} ({l.preferredTime || "10:00"})</span>
                        </div>
                      ) : (
                        <span className="text-stone-400 italic">{crmT.toBeScheduled}</span>
                      )}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          l.status === "scheduled"
                            ? "bg-emerald-100 text-emerald-800"
                            : l.status === "contacted"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {l.status === "scheduled"
                          ? crmT.statusLabels.scheduled
                          : l.status === "contacted"
                          ? crmT.statusLabels.contacted
                          : crmT.statusLabels.pending}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <a
                        href={`https://wa.me/${l.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(getChatGreeting(l.name))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{crmT.chatBtn}</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
};
