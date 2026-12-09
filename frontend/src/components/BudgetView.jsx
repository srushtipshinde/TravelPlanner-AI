import React, { useState } from "react";
import { Plus, Trash2, ArrowRightLeft } from "lucide-react";
import { CURRENCY_RATES_FROM_USD, formatMoney } from "../services/localTravelEngine";

export default function BudgetView({ itinerary, expenses, setExpenses }) {
  const [form, setForm] = useState({ title: "", category: "Food & Dining", amount: "", day_number: 1 });
  const [convertTo, setConvertTo] = useState("USD");

  const b = itinerary.budget_breakdown;
  const categories = [
    { label: "Flights & Intercity", value: b.flights_and_intercity, color: "bg-indigo-600" },
    { label: "Accommodation", value: b.accommodation, color: "bg-violet-600" },
    { label: "Food & Dining", value: b.food_and_dining, color: "bg-emerald-500" },
    { label: "Activities & Tickets", value: b.activities_and_tickets, color: "bg-amber-500" },
    { label: "Local Transport", value: b.local_transport, color: "bg-sky-500" },
    { label: "Shopping & Buffer", value: b.shopping_and_buffer, color: "bg-rose-500" },
  ];

  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const remaining = itinerary.total_budget - totalSpent;
  const perTraveler = itinerary.total_budget / Math.max(1, itinerary.travelers);
  const baseRate = CURRENCY_RATES_FROM_USD[itinerary.currency] || 1;
  const targetRate = CURRENCY_RATES_FROM_USD[convertTo] || 1;
  const convertedTotal = (itinerary.total_budget / baseRate) * targetRate;

  const addExpense = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.amount) return;
    setExpenses((prev) => [
      {
        id: `exp-${Date.now()}`,
        title: form.title.trim(),
        category: form.category,
        amount: Number(form.amount),
        day_number: Number(form.day_number),
        paid_by: "Shared",
      },
      ...prev,
    ]);
    setForm({ title: "", category: "Food & Dining", amount: "", day_number: 1 });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <div className="text-xs text-slate-500">Total Budget</div>
            <div className="text-lg font-bold text-slate-900 mt-1">{formatMoney(itinerary.total_budget, itinerary.currency)}</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <div className="text-xs text-slate-500">Per Traveler</div>
            <div className="text-lg font-bold text-indigo-600 mt-1">{formatMoney(perTraveler, itinerary.currency)}</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <div className="text-xs text-slate-500">Logged Spend</div>
            <div className="text-lg font-bold text-slate-900 mt-1">{formatMoney(totalSpent, itinerary.currency)}</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <div className="text-xs text-slate-500">Remaining</div>
            <div className={`text-lg font-bold mt-1 ${remaining < 0 ? "text-rose-600" : "text-emerald-600"}`}>
              {formatMoney(remaining, itinerary.currency)}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-slate-900">AI Smart Budget Allocation</h3>
            <div className="flex items-center gap-2 text-xs bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
              <ArrowRightLeft className="w-3.5 h-3.5 text-indigo-600" />
              <span>Approx in</span>
              <select
                value={convertTo}
                onChange={(e) => setConvertTo(e.target.value)}
                className="bg-transparent font-bold text-slate-800 focus:outline-none"
              >
                {Object.keys(CURRENCY_RATES_FROM_USD).map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <span className="font-bold text-indigo-600">{formatMoney(convertedTotal, convertTo)}</span>
            </div>
          </div>

          <div className="space-y-3">
            {categories.map((cat) => {
              const pct = Math.min(100, Math.round((cat.value / Math.max(1, itinerary.total_budget)) * 100));
              return (
                <div key={cat.label}>
                  <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                    <span>{cat.label}</span>
                    <span>
                      {formatMoney(cat.value, itinerary.currency)} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Live Expense Tracker</h3>
        <form onSubmit={addExpense} className="space-y-2.5">
          <input
            type="text"
            required
            placeholder="Expense title (e.g., Airport Express)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white"
            >
              {categories.map((c) => (
                <option key={c.label}>{c.label}</option>
              ))}
            </select>
            <input
              type="number"
              required
              min={1}
              placeholder={`Amount (${itinerary.currency})`}
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 bg-indigo-600 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-indigo-700"
          >
            <Plus className="w-3.5 h-3.5" /> Log Expense
          </button>
        </form>

        <div className="space-y-2 max-h-72 overflow-y-auto pt-2">
          {expenses.length === 0 && <p className="text-xs text-slate-400 text-center py-6">No expenses logged yet.</p>}
          {expenses.map((exp) => (
            <div key={exp.id} className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
              <div>
                <div className="text-xs font-semibold text-slate-800">{exp.title}</div>
                <div className="text-[11px] text-slate-500">{exp.category}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900">{formatMoney(exp.amount, itinerary.currency)}</span>
                <button
                  onClick={() => setExpenses((prev) => prev.filter((x) => x.id !== exp.id))}
                  className="text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
