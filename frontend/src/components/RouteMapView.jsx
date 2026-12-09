import React, { useState } from "react";
import { MapPin, Navigation, ExternalLink } from "lucide-react";

export default function RouteMapView({ itinerary }) {
  const [dayNum, setDayNum] = useState(1);
  const day = itinerary.days.find((d) => d.day_number === dayNum) || itinerary.days[0];
  if (!day) return null;

  const stopsQuery = day.activities.map((a) => encodeURIComponent(a.location)).join("/");
  const googleRouteUrl = `https://www.google.com/maps/dir/${stopsQuery}`;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Day-Wise Optimized Route Map</h3>
          <p className="text-xs text-slate-500">Clustered neighborhood sequence to minimize transit time.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {itinerary.days.map((d) => (
            <button
              key={d.day_number}
              onClick={() => setDayNum(d.day_number)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                day.day_number === d.day_number ? "bg-indigo-600 text-white border-indigo-600" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              Day {d.day_number}
            </button>
          ))}
          <a
            href={googleRouteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-slate-900 text-white text-xs font-semibold px-3.5 py-1.5 rounded-xl hover:bg-slate-800"
          >
            <Navigation className="w-3.5 h-3.5" /> Open Full Route in Maps <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white relative overflow-hidden min-h-[340px]">
          <div className="text-xs uppercase tracking-wider text-indigo-300 font-semibold mb-4">
            Visual Transit Path • Day {day.day_number} ({day.theme})
          </div>
          <svg viewBox="0 0 420 250" className="w-full h-60">
            <defs>
              <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>
            {day.activities.map((act, idx) => {
              const x = 50 + (idx * 310) / Math.max(1, day.activities.length - 1);
              const y = idx % 2 === 0 ? 75 : 175;
              const nextAct = day.activities[idx + 1];
              const nx = 50 + ((idx + 1) * 310) / Math.max(1, day.activities.length - 1);
              const ny = (idx + 1) % 2 === 0 ? 75 : 175;
              return (
                <g key={act.id}>
                  {nextAct && (
                    <path
                      d={`M ${x} ${y} Q ${(x + nx) / 2} ${(y + ny) / 2 - 28} ${nx} ${ny}`}
                      fill="none"
                      stroke="url(#routeGrad)"
                      strokeWidth="3"
                      strokeDasharray="6 4"
                    />
                  )}
                  <circle cx={x} cy={y} r="16" fill="#4f46e5" stroke="#ffffff" strokeWidth="2.5" />
                  <text x={x} y={y + 4} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
                    {idx + 1}
                  </text>
                  <text x={x} y={y + (idx % 2 === 0 ? -24 : 32)} textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">
                    {act.title.slice(0, 18)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-3">
          {day.activities.map((act, idx) => (
            <div key={act.id} className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70">
              <div className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </div>
              <div className="flex-1">
                <div className="flex justify-between gap-2">
                  <div className="font-semibold text-sm text-slate-900">{act.title}</div>
                  <span className="text-xs text-slate-500">{act.time}</span>
                </div>
                <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" /> {act.neighborhood || act.location} • {act.transit_from_prev}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
