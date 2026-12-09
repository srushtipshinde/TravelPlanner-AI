import React from "react";
import { Compass, Sparkles, Calendar, Users, Wallet, Heart } from "lucide-react";

const INTEREST_OPTIONS = [
  "Culture & History",
  "Local Food",
  "Nature & Scenic",
  "Art & Museums",
  "Shopping",
  "Nightlife",
  "Adventure",
  "Wellness & Spa",
  "Hidden Gems",
];

const DIETARY_OPTIONS = ["No Restrictions", "Vegetarian", "Vegan", "Halal", "Gluten-Free", "Jain"];
const QUICK_DESTINATIONS = ["Kyoto, Japan", "Goa, India", "Paris, France", "Bali, Indonesia"];

export default function TripPlannerForm({ form, setForm, onGenerate, loading }) {
  const toggleArrayItem = (field, value) => {
    setForm((prev) => {
      const current = prev[field] || [];
      if (field === "dietary" && value === "No Restrictions") {
        return { ...prev, dietary: ["No Restrictions"] };
      }
      let next = current.includes(value) ? current.filter((x) => x !== value) : [...current.filter((x) => x !== "No Restrictions"), value];
      if (next.length === 0) next = field === "dietary" ? ["No Restrictions"] : ["Culture & History"];
      return { ...prev, [field]: next };
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onGenerate();
      }}
      className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 md:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> GenAI Personalized Planner
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-2">Design Your Custom Trip</h2>
          <p className="text-sm text-slate-500">Tailored day-by-day routes, stays, budget split, packing list & travel intel.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {QUICK_DESTINATIONS.map((dest) => (
            <button
              key={dest}
              type="button"
              onClick={() => setForm((p) => ({ ...p, destination: dest }))}
              className={`text-xs px-3 py-1.5 rounded-full border transition ${
                form.destination === dest
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {dest}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Origin City</label>
          <input
            type="text"
            required
            value={form.origin}
            onChange={(e) => setForm({ ...form, origin: e.target.value })}
            placeholder="e.g., Mumbai"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Destination</label>
          <div className="relative">
            <Compass className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              required
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              placeholder="City, region or country"
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Start Date</label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="date"
              required
              value={form.start_date}
              onChange={(e) => setForm({ ...form, start_date: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">End Date</label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="date"
              required
              min={form.start_date}
              value={form.end_date}
              onChange={(e) => setForm({ ...form, end_date: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Travelers</label>
          <div className="relative">
            <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="number"
              min={1}
              max={20}
              value={form.travelers}
              onChange={(e) => setForm({ ...form, travelers: Number(e.target.value) })}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Group Type</label>
          <select
            value={form.group_type}
            onChange={(e) => setForm({ ...form, group_type: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            {["Solo", "Couple", "Family", "Friends", "Business"].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
        <div className="lg:col-span-2">
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Total Budget & Currency</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Wallet className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="number"
                min={100}
                required
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <select
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
              className="w-24 px-2.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white font-semibold"
            >
              {["INR", "USD", "EUR", "GBP", "JPY", "AED", "THB", "SGD"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Travel Style & Pace</label>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={form.travel_style}
              onChange={(e) => setForm({ ...form, travel_style: e.target.value })}
              className="px-2.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
            >
              {["Budget", "Balanced", "Luxury", "Slow Travel", "Adventure"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select
              value={form.pace}
              onChange={(e) => setForm({ ...form, pace: e.target.value })}
              className="px-2.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
            >
              {["Relaxed", "Moderate", "Packed"].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-2">
            <Heart className="w-3.5 h-3.5 text-rose-500" /> Interests
          </label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((item) => {
              const active = form.interests.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleArrayItem("interests", item)}
                  className={`text-xs px-3 py-1.5 rounded-full border font-medium transition ${
                    active ? "bg-indigo-600 text-white border-indigo-600" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-2">Dietary & Accessibility</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {DIETARY_OPTIONS.map((item) => {
              const active = form.dietary.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleArrayItem("dietary", item)}
                  className={`text-xs px-3 py-1.5 rounded-full border font-medium transition ${
                    active ? "bg-emerald-600 text-white border-emerald-600" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <input
            type="text"
            value={form.accessibility_notes}
            onChange={(e) => setForm({ ...form, accessibility_notes: e.target.value })}
            placeholder="Optional notes (e.g. wheelchair access, stroller-friendly, anniversary dinner)"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold px-7 py-3 rounded-2xl shadow-lg shadow-indigo-500/20 transition disabled:opacity-60"
        >
          <Sparkles className="w-4 h-4" />
          {loading ? "Generating Personalized Plan..." : "Generate AI Travel Itinerary"}
        </button>
      </div>
    </form>
  );
}
