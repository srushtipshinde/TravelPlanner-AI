import React from "react";
import { ShieldAlert, Sun, FileCheck, Plug, Wifi, CreditCard, Volume2 } from "lucide-react";

export default function TravelIntelView({ itinerary }) {
  const intel = itinerary.travel_intel;

  const speakPhrase = (text) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
            <Sun className="w-4 h-4" /> Weather & Timing
          </div>
          <p className="text-xs font-semibold text-slate-800">{intel.climate_overview}</p>
          <p className="text-xs text-slate-600">{intel.best_time_note}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
            <FileCheck className="w-4 h-4" /> Visa & Entry Checklist
          </div>
          <p className="text-xs text-slate-600">{intel.visa_and_entry}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
            <Wifi className="w-4 h-4" /> Connectivity, Plugs & Money
          </div>
          <p className="text-xs text-slate-600">{intel.sim_and_connectivity}</p>
          <div className="text-xs text-slate-700 flex items-center gap-1.5 pt-1">
            <Plug className="w-3.5 h-3.5 text-slate-400" /> {intel.plug_and_voltage}
          </div>
          <div className="text-xs text-slate-700 flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-slate-400" /> {intel.currency_and_payments}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Essential Local Phrasebook</h3>
          <div className="space-y-2.5">
            {intel.phrasebook.map((p, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div>
                  <div className="font-bold text-sm text-slate-900">{p.phrase}</div>
                  <div className="text-xs text-slate-600">
                    {p.meaning} • <span className="italic text-indigo-600">{p.pronunciation}</span>
                  </div>
                </div>
                <button
                  onClick={() => speakPhrase(p.phrase)}
                  className="p-2 rounded-xl bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50"
                  title="Listen"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-2 text-rose-600 font-bold">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="text-lg font-bold text-slate-900">Emergency Contacts, Safety & Etiquette</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.entries(intel.emergency_contacts).map(([label, num]) => (
              <div key={label} className="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs">
                <span className="font-semibold text-rose-900">{label}: </span>
                <span className="font-bold text-rose-700">{num}</span>
              </div>
            ))}
          </div>
          <div>
            <div className="text-xs font-bold uppercase text-slate-500 mb-1.5">Cultural Etiquette</div>
            <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
              {intel.cultural_etiquette.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold uppercase text-slate-500 mb-1.5">Safety Tips</div>
            <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
              {intel.safety_tips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
