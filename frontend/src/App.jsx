import React, { useEffect, useState } from "react";
import {
  Compass,
  CalendarDays,
  Wallet,
  Map,
  Luggage,
  Globe,
  Bookmark,
  Printer,
  Download,
  Settings,
  Trash2,
} from "lucide-react";
import TripPlannerForm from "./components/TripPlannerForm";
import ItineraryView from "./components/ItineraryView";
import BudgetView from "./components/BudgetView";
import RouteMapView from "./components/RouteMapView";
import StaysAndPackingView from "./components/StaysAndPackingView";
import TravelIntelView from "./components/TravelIntelView";
import CopilotDrawer from "./components/CopilotDrawer";
import { buildLocalItinerary, formatMoney } from "./services/localTravelEngine";
import { copilotChatAPI, generateItineraryAPI, refineDayAPI } from "./services/api";

const todayISO = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

export default function App() {
  const [form, setForm] = useState({
    origin: "Mumbai",
    destination: "Kyoto, Japan",
    start_date: todayISO(14),
    end_date: todayISO(17),
    travelers: 2,
    group_type: "Couple",
    budget: 140000,
    currency: "INR",
    travel_style: "Balanced",
    pace: "Moderate",
    interests: ["Culture & History", "Local Food", "Nature & Scenic"],
    dietary: ["No Restrictions"],
    accessibility_notes: "",
  });

  const [itinerary, setItinerary] = useState(() => buildLocalItinerary(form));
  const [activeTab, setActiveTab] = useState("itinerary");
  const [loading, setLoading] = useState(false);
  const [expenses, setExpenses] = useState([]);
  const [savedTrips, setSavedTrips] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("voyage_saved_trips") || "[]");
    } catch {
      return [];
    }
  });
  const [groqKey, setGroqKey] = useState(() => localStorage.getItem("voyage_groq_key") || "");
  const [showSettings, setShowSettings] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I am your VoyageAI Travel Copilot. Ask me for rainy day backups, hidden dining spots, or route tweaks." },
  ]);

  useEffect(() => {
    localStorage.setItem("voyage_saved_trips", JSON.stringify(savedTrips));
  }, [savedTrips]);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateItineraryAPI(form, groqKey);
    setItinerary(result);
    setExpenses([]);
    setActiveTab("itinerary");
    setLoading(false);
  };

  const handleRefineDay = async (dayNumber, instruction) => {
    const updatedDay = await refineDayAPI(itinerary, dayNumber, instruction, groqKey);
    if (!updatedDay) return;
    setItinerary((prev) => ({
      ...prev,
      days: prev.days.map((d) => (d.day_number === dayNumber ? updatedDay : d)),
    }));
  };

  const handleSendChat = async (text) => {
    const nextHistory = [...messages, { role: "user", content: text }];
    setMessages(nextHistory);
    setChatLoading(true);
    const res = await copilotChatAPI(itinerary, text, nextHistory, groqKey);
    setMessages([...nextHistory, { role: "assistant", content: res.reply }]);
    setChatLoading(false);
  };

  const handleSaveTrip = () => {
    const record = { id: itinerary.trip_id || `trip-${Date.now()}`, savedAt: new Date().toISOString(), itinerary, expenses };
    setSavedTrips((prev) => [record, ...prev.filter((t) => t.id !== record.id)]);
    setShowSaved(true);
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify({ itinerary, expenses }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${itinerary.destination.replace(/\s+/g, "_")}_itinerary.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: "itinerary", label: "Day-Wise Plan", icon: CalendarDays },
    { id: "budget", label: "Budget & Expenses", icon: Wallet },
    { id: "routes", label: "Route Map", icon: Map },
    { id: "stays", label: "Stays & Packing", icon: Luggage },
    { id: "intel", label: "Visa, Safety & Phrases", icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-md">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-slate-900 text-lg leading-tight">VoyageAI</h1>
              <p className="text-[11px] text-slate-500">Personalized Travel Itinerary Planner</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setShowSaved((s) => !s)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
            >
              <Bookmark className="w-3.5 h-3.5 text-indigo-600" /> Saved ({savedTrips.length})
            </button>
            <button
              onClick={handleSaveTrip}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
            >
              Save Trip
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
            >
              <Printer className="w-3.5 h-3.5" /> Print / PDF
            </button>
            <button
              onClick={handleExportJSON}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
            >
              <Download className="w-3.5 h-3.5" /> Export
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            >
              <Settings className="w-3.5 h-3.5" /> AI Keys
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        <div className="no-print">
          <TripPlannerForm form={form} setForm={setForm} onGenerate={handleGenerate} loading={loading} />
        </div>

        <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-violet-950 rounded-3xl p-6 md:p-8 text-white shadow-lg">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold bg-white/10 px-3 py-1 rounded-full">
                <span>{itinerary.origin} → {itinerary.destination}</span>
                <span>•</span>
                <span>{itinerary.duration_days} Days</span>
                <span>•</span>
                <span>{itinerary.travel_style}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold">{itinerary.title}</h2>
              <p className="text-sm text-indigo-100/90 leading-relaxed">{itinerary.summary}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 min-w-[200px]">
              <div className="text-xs text-indigo-200">Total Planned Budget</div>
              <div className="text-2xl font-extrabold mt-0.5">{formatMoney(itinerary.total_budget, itinerary.currency)}</div>
              <div className="text-[11px] text-indigo-200 mt-1">
                {itinerary.travelers} {itinerary.group_type} • Engine: {itinerary.generated_by}
              </div>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap gap-2 no-print">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition border ${
                  activeTab === t.id
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4" /> {t.label}
              </button>
            );
          })}
        </div>

        {activeTab === "itinerary" && (
          <ItineraryView itinerary={itinerary} setItinerary={setItinerary} onRefineDay={handleRefineDay} />
        )}
        {activeTab === "budget" && <BudgetView itinerary={itinerary} expenses={expenses} setExpenses={setExpenses} />}
        {activeTab === "routes" && <RouteMapView itinerary={itinerary} />}
        {activeTab === "stays" && <StaysAndPackingView itinerary={itinerary} setItinerary={setItinerary} />}
        {activeTab === "intel" && <TravelIntelView itinerary={itinerary} />}
      </main>

      {showSaved && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900">Saved Trips</h3>
              <button onClick={() => setShowSaved(false)} className="text-sm font-semibold text-slate-500">Close</button>
            </div>
            <div className="space-y-2.5 max-h-80 overflow-y-auto">
              {savedTrips.length === 0 && <p className="text-xs text-slate-500">No trips saved yet.</p>}
              {savedTrips.map((t) => (
                <div key={t.id} className="flex items-center justify-between p-3 rounded-2xl border border-slate-200">
                  <button
                    onClick={() => {
                      setItinerary(t.itinerary);
                      setExpenses(t.expenses || []);
                      setShowSaved(false);
                    }}
                    className="text-left flex-1"
                  >
                    <div className="font-bold text-sm text-slate-900">{t.itinerary.title}</div>
                    <div className="text-xs text-slate-500">
                      {t.itinerary.start_date} • {formatMoney(t.itinerary.total_budget, t.itinerary.currency)}
                    </div>
                  </button>
                  <button
                    onClick={() => setSavedTrips((prev) => prev.filter((x) => x.id !== t.id))}
                    className="text-slate-400 hover:text-rose-600 p-1.5"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900">Groq Generative AI Settings</h3>
            <p className="text-xs text-slate-600">
              Enter your Groq API Key (starts with <code>gsk_...</code>) for live Llama-3.3-70B generation. Leave empty to use the built-in Smart Travel Engine.
            </p>
            <input
              type="password"
              value={groqKey}
              onChange={(e) => setGroqKey(e.target.value)}
              placeholder="gsk_..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowSettings(false)} className="px-4 py-2 text-xs font-semibold text-slate-600">Cancel</button>
              <button
                onClick={() => {
                  localStorage.setItem("voyage_groq_key", groqKey);
                  setShowSettings(false);
                }}
                className="px-4 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-xl"
              >
                Save Key
              </button>
            </div>
          </div>
        </div>
      )}

      <CopilotDrawer open={copilotOpen} setOpen={setCopilotOpen} messages={messages} onSend={handleSendChat} loading={chatLoading} />
    </div>
  );
}
