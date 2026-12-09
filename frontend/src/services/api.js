import { buildLocalItinerary } from "./localTravelEngine";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function generateItineraryAPI(form, groqApiKey = "") {
  try {
    const res = await fetch(`${API_BASE}/api/itinerary/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, user_api_key: groqApiKey || null }),
    });
    if (res.ok) return await res.json();
  } catch {
    // FastAPI offline — check direct Groq browser key or local Smart Engine
  }

  if (groqApiKey && groqApiKey.trim().startsWith("gsk_")) {
    try {
      const localTemplate = buildLocalItinerary(form);
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqApiKey.trim()}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          response_format: { type: "json_object" },
          temperature: 0.6,
          messages: [
            {
              role: "system",
              content:
                "You are an expert travel planner. Return ONLY valid JSON matching the exact keys of the provided itinerary template, customized with real attractions, dining, stays, and travel intel for the requested destination.",
            },
            {
              role: "user",
              content: `Customize this itinerary JSON for ${form.destination} (${form.start_date} to ${form.end_date}, ${form.travelers} ${form.group_type}, budget ${form.budget} ${form.currency}, style ${form.travel_style}, interests ${form.interests.join(", ")}, dietary ${form.dietary.join(", ")}). Template structure: ${JSON.stringify(localTemplate)}`,
            },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const parsed = JSON.parse(data.choices[0].message.content);
        parsed.generated_by = "groq-llama-3.3-70b-direct";
        return parsed;
      }
    } catch {
      // Fallback gracefully
    }
  }

  return buildLocalItinerary(form);
}

export async function refineDayAPI(itinerary, dayNumber, instruction, groqApiKey = "") {
  try {
    const res = await fetch(`${API_BASE}/api/itinerary/refine-day`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        itinerary,
        day_number: dayNumber,
        instruction,
        user_api_key: groqApiKey || null,
      }),
    });
    if (res.ok) return await res.json();
  } catch {
    // Local fallback below
  }

  const day = itinerary.days.find((d) => d.day_number === dayNumber);
  if (!day) return null;
  const lower = instruction.toLowerCase();
  const updated = { ...day, theme: `${day.theme} • Updated` };
  if (lower.includes("relax")) {
    updated.activities = day.activities.slice(0, 3);
  } else if (lower.includes("budget") || lower.includes("cheap")) {
    updated.activities = day.activities.map((a) => ({ ...a, estimated_cost: Math.round(a.estimated_cost * 0.65) }));
  } else {
    updated.activities = [
      ...day.activities,
      {
        id: `custom-${Date.now()}`,
        slot: "Evening",
        time: "07:15 PM",
        title: `AI Custom Addition: ${instruction.slice(0, 42)}`,
        category: "Custom AI Update",
        location: itinerary.destination,
        neighborhood: "Central District",
        description: `Added per your instruction: "${instruction}".`,
        duration_minutes: 90,
        estimated_cost: Math.round((day.daily_budget_estimate || 100) * 0.15),
        transit_from_prev: "10 min local transit",
        ai_tip: "Tailored directly from your day refinement request.",
        booking_required: false,
        completed: false,
      },
    ];
  }
  updated.daily_budget_estimate = updated.activities.reduce((s, a) => s + Number(a.estimated_cost || 0), 0);
  return updated;
}

export async function copilotChatAPI(itinerary, message, history, groqApiKey = "") {
  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itinerary, message, history, user_api_key: groqApiKey || null }),
    });
    if (res.ok) return await res.json();
  } catch {
    // Fallback
  }

  if (groqApiKey && groqApiKey.trim().startsWith("gsk_")) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqApiKey.trim()}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          temperature: 0.65,
          max_tokens: 600,
          messages: [
            {
              role: "system",
              content: `You are VoyageAI Travel Copilot for a ${itinerary.duration_days}-day ${itinerary.travel_style} trip to ${itinerary.destination} with budget ${itinerary.total_budget} ${itinerary.currency}. Give crisp, practical answers.`,
            },
            ...history.slice(-6),
            { role: "user", content: message },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        return {
          reply: data.choices[0].message.content,
          suggested_actions: ["Rainy day backup", "Best local food", "Reduce daily cost"],
          provider: "groq-direct",
        };
      }
    } catch {
      // ignore
    }
  }

  const lower = message.toLowerCase();
  let reply = `For your ${itinerary.duration_days}-day trip to ${itinerary.destination}, start mornings around 9:00 AM near ${itinerary.days[0]?.activities[0]?.title || "the city center"} and cluster afternoon stops nearby to save transit time.`;
  if (lower.includes("rain")) {
    reply = `Rainy day backup for ${itinerary.destination}: swap open-air parks for indoor museums, covered food halls, and boutique cafés in the same neighborhood.`;
  } else if (lower.includes("food") || lower.includes("veg")) {
    reply = `Dining tip for ${itinerary.destination}: explore local markets at lunch for authentic flavors at half the dinner price, and check side-street eateries 2 blocks off main plazas.`;
  } else if (lower.includes("budget") || lower.includes("save")) {
    reply = `To trim ~15% from your ${itinerary.total_budget} ${itinerary.currency} budget, grab a multi-day transit card and replace one fine-dining evening with a local street-food crawl.`;
  }
  return {
    reply,
    suggested_actions: ["Make Day 2 more relaxed", "Rainy day backup", "Local food tips"],
    provider: "voyage-smart-copilot",
  };
}
