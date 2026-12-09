import React, { useState } from "react";
import { BedDouble, CheckSquare, Square, Plus, Train } from "lucide-react";
import { formatMoney } from "../services/localTravelEngine";

export default function StaysAndPackingView({ itinerary, setItinerary }) {
  const [newItem, setNewItem] = useState({ item: "", category: "Clothing" });

  const togglePacked = (id) => {
    setItinerary((prev) => ({
      ...prev,
      packing_list: prev.packing_list.map((p) => (p.id === id ? { ...p, packed: !p.packed } : p)),
    }));
  };

  const addPackingItem = (e) => {
    e.preventDefault();
    if (!newItem.item.trim()) return;
    setItinerary((prev) => ({
      ...prev,
      packing_list: [
        ...prev.packing_list,
        {
          id: `pack-${Date.now()}`,
          category: newItem.category,
          item: newItem.item.trim(),
          quantity: "1",
          essential: false,
          packed: false,
        },
      ],
    }));
    setNewItem({ item: "", category: "Clothing" });
  };

  const packedCount = itinerary.packing_list.filter((p) => p.packed).length;
  const pct = Math.round((packedCount / Math.max(1, itinerary.packing_list.length)) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BedDouble className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900">AI-Matched Stays & Neighborhoods</h3>
          </div>
          <div className="space-y-3">
            {itinerary.stays.map((stay, idx) => (
              <div key={idx} className="p-4 rounded-2xl border border-slate-200 hover:border-indigo-200 transition">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                      {stay.tier}
                    </span>
                    <h4 className="font-bold text-slate-900 mt-1">{stay.name}</h4>
                    <div className="text-xs text-slate-500">{stay.neighborhood}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-bold text-slate-900">{formatMoney(stay.price_per_night, itinerary.currency)}</div>
                    <div className="text-[11px] text-slate-400">per night</div>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">{stay.why_it_fits}</p>
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {stay.highlights.map((h) => (
                    <span key={h} className="text-[11px] px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-2">
          <div className="flex items-center gap-2">
            <Train className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">Local Transit & Airport Guide</h3>
          </div>
          <p className="text-sm text-slate-600">{itinerary.travel_intel.local_transport_guide}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Smart AI Packing Checklist</h3>
            <p className="text-xs text-slate-500">
              {packedCount} of {itinerary.packing_list.length} packed ({pct}%)
            </p>
          </div>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
        </div>

        <form onSubmit={addPackingItem} className="flex gap-2">
          <input
            type="text"
            value={newItem.item}
            onChange={(e) => setNewItem({ ...newItem, item: e.target.value })}
            placeholder="Add packing item..."
            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
          />
          <select
            value={newItem.category}
            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
            className="px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white"
          >
            {["Clothing", "Documents", "Tech", "Health & Toiletries", "Activity Gear"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button type="submit" className="px-3 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> Add
          </button>
        </form>

        <div className="space-y-2 max-h-[420px] overflow-y-auto">
          {itinerary.packing_list.map((item) => (
            <button
              key={item.id}
              onClick={() => togglePacked(item.id)}
              className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition ${
                item.packed ? "bg-emerald-50/50 border-emerald-200" : "bg-slate-50/70 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {item.packed ? <CheckSquare className="w-4 h-4 text-emerald-600" /> : <Square className="w-4 h-4 text-slate-400" />}
                <div>
                  <div className={`text-xs font-semibold ${item.packed ? "line-through text-slate-400" : "text-slate-800"}`}>
                    {item.item}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {item.category} • Qty: {item.quantity}
                  </div>
                </div>
              </div>
              {item.essential && (
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-50 text-rose-600">Essential</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
