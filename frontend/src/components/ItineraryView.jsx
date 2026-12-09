import React, { useState } from "react";
import { CheckCircle2, Circle, Clock, MapPin, Plus, Sparkles, Trash2, ExternalLink, Wand2 } from "lucide-react";
import { formatMoney } from "../services/localTravelEngine";

export default function ItineraryView({ itinerary, setItinerary, onRefineDay }) {
  const [selectedDay, setSelectedDay] = useState(1);
  const [refineText, setRefineText] = useState("");
  const [refining, setRefining] = useState(false);
  const [newAct, setNewAct] = useState({ title: "", time: "04:00 PM", slot: "Evening", cost: 0, location: "" });

  const activeDay = itinerary.days.find((d) => d.day_number === selectedDay) || itinerary.days[0];
  if (!activeDay) return null;

  const toggleDone = (dayNum, actId) => {
    setItinerary((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.day_number !== dayNum
          ? d
          : {
              ...d,
              activities: d.activities.map((a) => (a.id === actId ? { ...a, completed: !a.completed } : a)),
            }
      ),
    }));
  };

  const removeActivity = (dayNum, actId) => {
    setItinerary((prev) => ({
      ...prev,
      days: prev.days.map((d) => {
        if (d.day_number !== dayNum) return d;
        const activities = d.activities.filter((a) => a.id !== actId);
        return {
          ...d,
          activities,
          daily_budget_estimate: activities.reduce((s, a) => s + Number(a.estimated_cost || 0), 0),
        };
      }),
    }));
  };

  const addCustomActivity = (e) => {
    e.preventDefault();
    if (!newAct.title.trim()) return;
    setItinerary((prev) => ({
      ...prev,
      days: prev.days.map((d) => {
        if (d.day_number !== activeDay.day_number) return d;
        const added = {
          id: `user-${Date.now()}`,
          slot: newAct.slot,
          time: newAct.time,
          title: newAct.title.trim(),
          category: "Custom Stop",
          location: newAct.location.trim() || `${newAct.title.trim()}, ${itinerary.destination}`,
          neighborhood: "Custom",
          description: "Added manually to your personalized schedule.",
          duration_minutes: 90,
          estimated_cost: Number(newAct.cost) || 0,
          transit_from_prev: "Custom route",
          ai_tip: "Check opening hours before heading out.",
          booking_required: false,
          completed: false,
        };
        const activities = [...d.activities, added];
        return {
          ...d,
          activities,
          daily_budget_estimate: activities.reduce((s, a) => s + Number(a.estimated_cost || 0), 0),
        };
      }),
    }));
    setNewAct({ title: "", time: "04:00 PM", slot: "Evening", cost: 0, location: "" });
  };

  const handleRefine = async (promptOverride) => {
    const prompt = promptOverride || refineText;
    if (!prompt.trim()) return;
    setRefining(true);
    await onRefineDay(activeDay.day_number, prompt);
    setRefineText("");
    setRefining(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 items-center">
        {itinerary.days.map((d) => (
          <button
            key={d.day_number}
            onClick={() => setSelectedDay(d.day_number)}
            className={`px-4 py-2 rounded-2xl text-sm font-semibold transition border ${
              activeDay.day_number === d.day_number
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            Day {d.day_number} <span className="opacity-75 font-normal text-xs ml-1">{d.date}</span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
              Day {activeDay.day_number} • {activeDay.date}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mt-0.5">{activeDay.theme}</h3>
            <p className="text-xs text-slate-500 mt-1">{activeDay.weather_summary}</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500">Estimated Day Spend</div>
            <div className="text-lg font-bold text-slate-900">
              {formatMoney(activeDay.daily_budget_estimate, itinerary.currency)}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70 flex flex-col md:flex-row gap-2 items-stretch md:items-center no-print">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 px-1">
            <Wand2 className="w-4 h-4" /> AI Refine Day {activeDay.day_number}:
          </div>
          <input
            type="text"
            value={refineText}
            onChange={(e) => setRefineText(e.target.value)}
            placeholder="e.g., Make afternoon more relaxed, add sunset rooftop dinner, or lower cost..."
            className="flex-1 bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs"
          />
          <div className="flex gap-1.5 flex-wrap">
            {["More relaxed", "Lower budget", "Add food spot"].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleRefine(chip)}
                className="text-xs px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-indigo-50 text-slate-700"
              >
                {chip}
              </button>
            ))}
            <button
              type="button"
              disabled={refining}
              onClick={() => handleRefine()}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {refining ? "Updating..." : "Apply AI"}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {activeDay.activities.map((act) => (
            <div
              key={act.id}
              className={`rounded-2xl border p-4 transition ${
                act.completed ? "bg-emerald-50/40 border-emerald-200" : "bg-white border-slate-200 hover:border-indigo-200"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <button onClick={() => toggleDone(activeDay.day_number, act.id)} className="mt-0.5 text-indigo-600 no-print">
                    {act.completed ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <Circle className="w-5 h-5 text-slate-300" />}
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                        {act.slot} • {act.time}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{act.category}</span>
                      {act.booking_required && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                          Advance Booking
                        </span>
                      )}
                    </div>
                    <h4 className={`text-base font-bold mt-1.5 ${act.completed ? "line-through text-slate-500" : "text-slate-900"}`}>
                      {act.title}
                    </h4>
                    <p className="text-sm text-slate-600 mt-1">{act.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2.5">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" /> {act.neighborhood || act.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" /> {act.duration_minutes} mins
                      </span>
                      {act.transit_from_prev && <span>Transit: {act.transit_from_prev}</span>}
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(act.location)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-indigo-600 hover:underline no-print"
                      >
                        Open Map <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    {act.ai_tip && (
                      <div className="mt-2.5 text-xs bg-amber-50/70 border border-amber-200/70 text-amber-900 rounded-xl px-3 py-2 inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{act.ai_tip}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right shrink-0 space-y-2">
                  <div className="text-sm font-bold text-slate-900">{formatMoney(act.estimated_cost, itinerary.currency)}</div>
                  <button
                    onClick={() => removeActivity(activeDay.day_number, act.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded-lg no-print"
                    title="Remove activity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={addCustomActivity} className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-5 gap-2 no-print">
          <input
            type="text"
            value={newAct.title}
            onChange={(e) => setNewAct({ ...newAct, title: e.target.value })}
            placeholder="Add custom stop or restaurant..."
            className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200 text-xs"
          />
          <select
            value={newAct.slot}
            onChange={(e) => setNewAct({ ...newAct, slot: e.target.value })}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
          >
            {["Morning", "Afternoon", "Evening", "Night"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <input
            type="number"
            min={0}
            value={newAct.cost}
            onChange={(e) => setNewAct({ ...newAct, cost: e.target.value })}
            placeholder={`Cost (${itinerary.currency})`}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
          />
          <button type="submit" className="inline-flex items-center justify-center gap-1 bg-slate-900 text-white text-xs font-semibold rounded-xl px-3 py-2 hover:bg-slate-800">
            <Plus className="w-3.5 h-3.5" /> Add Stop
          </button>
        </form>
      </div>
    </div>
  );
}
