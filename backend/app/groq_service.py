from __future__ import annotations

import json
import uuid
from datetime import timedelta
from typing import Any

from groq import Groq

from .config import get_settings
from .schemas import (
    ActivityItem,
    BudgetAllocation,
    ChatRequest,
    ChatResponse,
    DayPlan,
    ItineraryResponse,
    PackingItem,
    PhraseItem,
    RefineDayRequest,
    StayRecommendation,
    TravelIntel,
    TripRequest,
)


DESTINATION_PRESETS: dict[str, dict[str, Any]] = {
    "kyoto": {
        "weather": "16°C–23°C • Crisp & Sunny",
        "stays": [
            ("Piece Hostel Sanjo", "Nakagyo Ward", "Budget", 45, "Social boutique hostel near Nishiki Market"),
            ("The Thousand Kyoto", "Shimogyo (Kyoto Station)", "Mid-Range", 180, "Minimalist eco-luxury steps from transit"),
            ("Hoshinoya Kyoto", "Arashiyama", "Luxury", 520, "Riverside ryokan accessible by private boat"),
        ],
        "phrases": [
            ("Sumimasen", "Excuse me / Sorry", "soo-mee-mah-sen", "Polite"),
            ("Arigatou gozaimasu", "Thank you very much", "ah-ree-gah-toh goh-zah-ee-mahs", "Gratitude"),
            ("Ikura desu ka?", "How much is this?", "ee-koo-rah dess kah", "Shopping"),
            ("Oishii desu!", "This is delicious!", "oy-shee dess", "Dining"),
        ],
        "emergency": {"Police": "110", "Ambulance / Fire": "119", "Japan Visitor Hotline": "050-3816-2787"},
        "plug": "Type A/B • 100V • 50/60Hz",
        "visa": "Visa-free or eVisa depending on passport; Visit Japan Web QR recommended before arrival.",
        "transport": "ICOCA / Suica IC card works on subways, buses, and convenience stores.",
        "spots": [
            ("Fushimi Inari Taisha", "Culture & History", "Fushimi", "Walk through thousands of vermilion torii gates early before crowds arrive.", 120, 0),
            ("Nishiki Market Culinary Walk", "Local Food", "Downtown Kyoto", "Sample matcha sweets, yuba, grilled skewers, and pickled delicacies.", 90, 25),
            ("Arashiyama Bamboo Grove & Tenryu-ji", "Nature & Scenic", "Arashiyama", "Stroll soaring bamboo stalks and UNESCO Zen landscape gardens.", 150, 12),
            ("Gion & Pontocho Alley Evening", "Nightlife & Culture", "Gion", "Lantern-lit wooden machiya streets, tea houses, and riverside dining.", 120, 40),
            ("Kiyomizu-dera & Higashiyama Lanes", "Culture & History", "Higashiyama", "Hillside wooden stage temple followed by Sannenzaka artisan shops.", 150, 10),
            ("Kinkaku-ji Golden Pavilion", "Art & Architecture", "Kita Ward", "Iconic gold-leaf Zen pavilion reflecting over Kyoko-chi mirror pond.", 90, 8),
        ],
    },
    "goa": {
        "weather": "26°C–32°C • Tropical Coastal Breeze",
        "stays": [
            ("Zostel Goa Morjim", "Morjim, North Goa", "Budget", 18, "Vibrant backpacker vibe steps from peaceful beaches"),
            ("Larisa Beach Resort", "Ashwem", "Boutique", 75, "Chic coastal cottages with sea-facing dining"),
            ("Taj Fort Aguada Resort & Spa", "Candolim", "Luxury", 240, "Heritage sea-facing luxury built along 16th-century ramparts"),
        ],
        "phrases": [
            ("Dev borem korum", "Thank you (Konkani)", "dev bo-rem ko-room", "Gratitude"),
            ("Kitem khobor?", "How are you?", "kee-tem kho-bor", "Greeting"),
            ("Susegad", "Laid-back coastal living", "soo-say-gaad", "Culture"),
            ("Kitlo duddu?", "How much does it cost?", "kit-lo dood-doo", "Shopping"),
        ],
        "emergency": {"Police": "100 / 112", "Ambulance": "108", "Tourist Helpline": "1363"},
        "plug": "Type C/D/M • 230V • 50Hz",
        "visa": "Domestic travelers need valid photo ID; international visitors require Indian e-Visa.",
        "transport": "Rent a scooter/car (with valid license) or use GoaMiles app for regulated fares.",
        "spots": [
            ("Fort Aguada & Sinquerim Sunset", "Culture & Scenic", "Candolim", "17th-century Portuguese fort overlooking the Arabian Sea.", 105, 5),
            ("Fontainhas Latin Quarter Walk", "Art & Heritage", "Panjim", "Pastel-hued Portuguese villas, bakeries, and heritage galleries.", 120, 15),
            ("Anjuna Flea & Vagator Cliff Cafes", "Shopping & Food", "North Goa", "Boho boutiques, coastal sunset cliffs, and artisanal coffee roasters.", 150, 25),
            ("Palolem Kayak & Silent Cove", "Nature & Adventure", "South Goa", "Calm crescent bay ideal for sunrise kayaking and beachside seafood/veg thalis.", 180, 30),
            ("Divar Island Ferry & Spice Plantation", "Hidden Gems", "Old Goa", "Slow ferry crossing to lush village lanes and organic spice farms.", 180, 20),
            ("Baga / Assagao Culinary Trail", "Local Food", "Assagao", "Farm-to-table Goan curries, poee bread, and live acoustic evenings.", 120, 35),
        ],
    },
    "paris": {
        "weather": "14°C–21°C • Mild & Breezy",
        "stays": [
            ("Generator Paris", "Canal Saint-Martin", "Budget", 55, "Design hostel with rooftop Montmartre views"),
            ("Hotel Fabric", "Oberkampf (11th Arr.)", "Boutique", 195, "Industrial-chic former textile factory near great bistros"),
            ("Le Bristol Paris", "Faubourg Saint-Honoré", "Luxury", 780, "Palace-grade Parisian elegance with courtyard garden"),
        ],
        "phrases": [
            ("Bonjour", "Hello / Good day", "bohn-zhoor", "Greeting"),
            ("S'il vous plaît", "Please", "seel voo play", "Polite"),
            ("L'addition, s'il vous plaît", "The check, please", "lah-dee-syohn", "Dining"),
            ("Où est le métro ?", "Where is the metro?", "oo eh leh meh-troh", "Transit"),
        ],
        "emergency": {"EU Emergency": "112", "Police": "17", "Medical (SAMU)": "15"},
        "plug": "Type C/E • 230V • 50Hz",
        "visa": "Schengen visa or ETIAS/passport validity 3+ months past departure.",
        "transport": "Navigo Easy pass / Metro Line 1 & RER cover virtually every landmark.",
        "spots": [
            ("Louvre & Tuileries Morning", "Art & Museums", "1st Arr.", "Timed-entry masterpiece tour followed by espresso in Jardin des Tuileries.", 180, 24),
            ("Le Marais Pastry & Boutique Walk", "Local Food", "3rd/4th Arr.", "Historic squares, falafel, croissants, and independent concept stores.", 120, 28),
            ("Montmartre & Sacré-Cœur Sunset", "Culture & Scenic", "18th Arr.", "Cobblestone artist alleys, Place du Tertre, and panoramic city views.", 135, 10),
            ("Seine River Twilight Cruise & Eiffel", "Romantic & Night", "7th Arr.", "Golden hour boat ride passing Notre-Dame and sparkling Eiffel Tower.", 120, 30),
            ("Musée d'Orsay & Saint-Germain", "Art & Food", "Left Bank", "Impressionist collection in a Beaux-Arts station, then literary cafés.", 160, 22),
        ],
    },
}


def _currency_multiplier(currency: str) -> float:
    rates = {
        "USD": 1.0,
        "INR": 84.0,
        "EUR": 0.92,
        "GBP": 0.79,
        "JPY": 152.0,
        "AED": 3.67,
        "THB": 34.5,
        "SGD": 1.34,
    }
    return rates.get(currency, 1.0)


def _get_client(user_api_key: str | None) -> Groq | None:
    settings = get_settings()
    api_key = (user_api_key or settings.groq_api_key or "").strip()
    if not api_key or api_key == "your_groq_api_key_here":
        return None
    return Groq(api_key=api_key)


def _build_itinerary_prompt(req: TripRequest) -> str:
    duration = (req.end_date - req.start_date).days + 1
    return f"""
You are an expert AI travel planner. Generate a complete, realistic, personalized {duration}-day itinerary as STRICT JSON matching the exact schema below.

User Preferences:
- Origin: {req.origin}
- Destination: {req.destination}
- Dates: {req.start_date.isoformat()} to {req.end_date.isoformat()} ({duration} days)
- Travelers: {req.travelers} ({req.group_type})
- Total Budget: {req.budget} {req.currency}
- Travel Style: {req.travel_style}
- Pace: {req.pace}
- Interests: {", ".join(req.interests)}
- Dietary Preferences: {", ".join(req.dietary)}
- Accessibility / Special Notes: {req.accessibility_notes or "None"}

Rules:
1. Every activity must respect the destination's real geography, opening hours, dietary constraints, and budget ({req.currency}).
2. Group nearby attractions on the same day so transit is realistic.
3. Include 3 to 5 activities per day spanning Morning, Afternoon, Evening, and optional Night.
4. Keep daily_budget_estimate and budget_breakdown numbers consistent with {req.budget} {req.currency}.
5. Return ONLY valid JSON (no markdown fences) with these exact top-level keys:
{{
  "title": "string",
  "destination": "{req.destination}",
  "origin": "{req.origin}",
  "start_date": "{req.start_date.isoformat()}",
  "end_date": "{req.end_date.isoformat()}",
  "duration_days": {duration},
  "travelers": {req.travelers},
  "group_type": "{req.group_type}",
  "currency": "{req.currency}",
  "total_budget": {req.budget},
  "travel_style": "{req.travel_style}",
  "pace": "{req.pace}",
  "summary": "2-3 sentence personalized trip narrative",
  "highlights": ["4-5 short strings"],
  "days": [
    {{
      "day_number": 1,
      "date": "YYYY-MM-DD",
      "theme": "Day theme",
      "weather_summary": "Temp & condition",
      "daily_budget_estimate": 0,
      "activities": [
        {{
          "id": "unique-id",
          "slot": "Morning|Afternoon|Evening|Night",
          "time": "09:00 AM",
          "title": "Place or Activity",
          "category": "Culture|Food|Nature|Shopping|Nightlife|Transit|Wellness",
          "location": "Specific venue/landmark",
          "neighborhood": "District name",
          "description": "Concise engaging description tailored to interests & dietary",
          "duration_minutes": 90,
          "estimated_cost": 0,
          "transit_from_prev": "e.g. 12 min walk / Metro Line 2",
          "ai_tip": "Practical insider tip",
          "booking_required": false,
          "completed": false
        }}
      ]
    }}
  ],
  "budget_breakdown": {{
    "flights_and_intercity": 0,
    "accommodation": 0,
    "food_and_dining": 0,
    "activities_and_tickets": 0,
    "local_transport": 0,
    "shopping_and_buffer": 0,
    "total_estimated": {req.budget}
  }},
  "stays": [
    {{
      "name": "Hotel/Hostel name",
      "neighborhood": "Area",
      "tier": "Budget|Mid-Range|Boutique|Luxury",
      "price_per_night": 0,
      "why_it_fits": "Reason",
      "highlights": ["tag1", "tag2"]
    }}
  ],
  "packing_list": [
    {{
      "id": "pack-1",
      "category": "Clothing|Documents|Tech|Health & Toiletries|Activity Gear",
      "item": "Item name",
      "quantity": "1",
      "essential": true,
      "packed": false
    }}
  ],
  "travel_intel": {{
    "best_time_note": "string",
    "climate_overview": "string",
    "visa_and_entry": "string",
    "local_transport_guide": "string",
    "sim_and_connectivity": "string",
    "currency_and_payments": "string",
    "plug_and_voltage": "string",
    "emergency_contacts": {{"Police": "num", "Ambulance": "num"}},
    "cultural_etiquette": ["tip 1", "tip 2", "tip 3"],
    "safety_tips": ["tip 1", "tip 2", "tip 3"],
    "phrasebook": [
      {{"phrase": "local phrase", "meaning": "English", "pronunciation": "phonetic", "context": "Greeting"}}
    ]
  }}
}}
"""


def _fallback_itinerary(req: TripRequest) -> ItineraryResponse:
    duration = (req.end_date - req.start_date).days + 1
    dest_key = next((k for k in DESTINATION_PRESETS if k in req.destination.lower()), None)
    preset = DESTINATION_PRESETS.get(dest_key) if dest_key else None
    mult = _currency_multiplier(req.currency)
    diet_note = (
        f"Look for {', '.join(req.dietary)} friendly menus."
        if req.dietary and req.dietary != ["No Restrictions"]
        else "Ask servers for house specialties."
    )

    slots_template = [
        ("Morning", "09:00 AM"),
        ("Afternoon", "01:30 PM"),
        ("Evening", "05:30 PM"),
        ("Night", "08:30 PM"),
    ]
    count_per_day = 3 if req.pace == "Relaxed" else (4 if req.pace == "Moderate" else 4)

    generic_spots = [
        (f"{req.destination} Historic Quarter & Landmarks", "Culture & History", "Old Town", f"Guided walking route covering iconic architecture and heritage squares in {req.destination}.", 120, 15),
        (f"Local Market & Culinary Tasting", "Local Food", "Central District", f"Sample regional street bites and signature dishes in {req.destination}. {diet_note}", 90, 22),
        (f"{req.destination} Botanical Park & Waterfront", "Nature & Scenic", "Riverfront", "Unwind along scenic promenades, viewpoints, and lush public gardens.", 120, 8),
        (f"Artisan District & Rooftop Sunset", "Shopping & Nightlife", "Arts Quarter", "Browse local craft studios followed by golden-hour views and dinner.", 135, 30),
        (f"{req.destination} Museum & Hidden Courtyard Cafes", "Art & Museums", "Museum Mile", "Curated cultural exhibits paired with quiet neighborhood coffee spots.", 120, 18),
        (f"Day Excursion & Scenic Overlook", "Nature & Adventure", "Outskirts", f"Half-day excursion outside central {req.destination} for panoramic vistas.", 180, 35),
    ]

    spot_pool = preset["spots"] if preset else generic_spots
    days: list[DayPlan] = []
    themes = [
        "Iconic Landmarks & Local Flavors",
        "Neighborhood Gems & Cultural Immersion",
        "Scenic Landscapes & Culinary Trails",
        "Art, Markets & Twilight Views",
        "Slow Discovery & Farewell Highlights",
    ]

    for i in range(duration):
        day_date = (req.start_date + timedelta(days=i)).isoformat()
        activities: list[ActivityItem] = []
        daily_sum = 0.0
        for s_idx in range(count_per_day):
            slot_name, time_str = slots_template[s_idx]
            spot = spot_pool[(i * count_per_day + s_idx) % len(spot_pool)]
            est = round(spot[5] * mult * (0.8 if req.travel_style == "Budget" else 1.4 if req.travel_style == "Luxury" else 1.0), 0)
            daily_sum += est
            activities.append(
                ActivityItem(
                    id=f"d{i+1}-a{s_idx+1}-{uuid.uuid4().hex[:5]}",
                    slot=slot_name,
                    time=time_str,
                    title=spot[0],
                    category=spot[1],
                    location=f"{spot[0]}, {req.destination}",
                    neighborhood=spot[2],
                    description=f"{spot[3]} {diet_note if 'Food' in spot[1] else ''}".strip(),
                    duration_minutes=spot[4],
                    estimated_cost=est,
                    transit_from_prev="Start from hotel" if s_idx == 0 else "15 min local transit / walk",
                    ai_tip=f"Arrive 15 mins early; tailored for {req.group_type.lower()} travelers at a {req.pace.lower()} pace.",
                    booking_required=(s_idx == 0 and req.travel_style in ("Balanced", "Luxury")),
                    completed=False,
                )
            )
        days.append(
            DayPlan(
                day_number=i + 1,
                date=day_date,
                theme=themes[i % len(themes)],
                weather_summary=preset["weather"] if preset else "19°C–26°C • Pleasant & Partly Sunny",
                daily_budget_estimate=round(daily_sum, 0),
                activities=activities,
            )
        )

    b = req.budget
    budget_alloc = BudgetAllocation(
        flights_and_intercity=round(b * 0.28, 0),
        accommodation=round(b * 0.30, 0),
        food_and_dining=round(b * 0.18, 0),
        activities_and_tickets=round(b * 0.12, 0),
        local_transport=round(b * 0.06, 0),
        shopping_and_buffer=round(b * 0.06, 0),
        total_estimated=round(b, 0),
    )

    stays = (
        [
            StayRecommendation(
                name=s[0],
                neighborhood=s[1],
                tier=s[2],
                price_per_night=round(s[3] * mult, 0),
                why_it_fits=s[4],
                highlights=["Walkable Transit", "Verified Safe Area", f"Great for {req.group_type}"],
            )
            for s in preset["stays"]
        ]
        if preset
        else [
            StayRecommendation(
                name=f"Central Hub Hostel & Co-Living {req.destination}",
                neighborhood="City Center",
                tier="Budget",
                price_per_night=round(35 * mult, 0),
                why_it_fits="Clean, social, and steps from main transit lines.",
                highlights=["Free Wi-Fi", "24/7 Desk", "Central"],
            ),
            StayRecommendation(
                name=f"Atelier Boutique Hotel {req.destination}",
                neighborhood="Old Quarter",
                tier="Boutique",
                price_per_night=round(115 * mult, 0),
                why_it_fits="Locally designed rooms near dining and cultural highlights.",
                highlights=["Breakfast Included", "Walkable", "Concierge"],
            ),
            StayRecommendation(
                name=f"Grand Horizon Resort {req.destination}",
                neighborhood="Scenic District",
                tier="Luxury",
                price_per_night=round(290 * mult, 0),
                why_it_fits="Full-service spa, panoramic views, and curated concierge tours.",
                highlights=["Spa & Pool", "Airport Transfer", "Fine Dining"],
            ),
        ]
    )

    packing = [
        PackingItem(id="p1", category="Documents", item="Passport / Government Photo ID & Travel Insurance", quantity="1 set", essential=True),
        PackingItem(id="p2", category="Documents", item="Flight, Stay & Activity Confirmations (Offline PDF)", quantity="1", essential=True),
        PackingItem(id="p3", category="Tech", item="Universal Travel Adapter & 20,000mAh Power Bank", quantity="1", essential=True),
        PackingItem(id="p4", category="Tech", item="eSIM / Local SIM Pin & Noise-Cancelling Earbuds", quantity="1", essential=False),
        PackingItem(id="p5", category="Clothing", item="Breathable Walking Layers & Comfortable Sneakers", quantity=f"{min(duration, 6)} sets", essential=True),
        PackingItem(id="p6", category="Clothing", item="Light Packable Rain Jacket / Evening Layer", quantity="1", essential=True),
        PackingItem(id="p7", category="Health & Toiletries", item="Sunscreen, Personal Meds, Blister Plasters & ORS", quantity="1 kit", essential=True),
        PackingItem(id="p8", category="Activity Gear", item="Daypack (20L) & Reusable Insulated Water Bottle", quantity="1", essential=True),
    ]

    phrases = (
        [PhraseItem(phrase=p[0], meaning=p[1], pronunciation=p[2], context=p[3]) for p in preset["phrases"]]
        if preset
        else [
            PhraseItem(phrase="Hello / Good morning", meaning="Polite greeting", pronunciation="Standard local greeting", context="Greeting"),
            PhraseItem(phrase="Thank you very much", meaning="Gratitude", pronunciation="Warm polite tone", context="Polite"),
            PhraseItem(phrase="Where is the nearest transit station?", meaning="Navigation help", pronunciation="Ask clearly with map", context="Transit"),
            PhraseItem(phrase="Could you recommend a local dish?", meaning="Dining request", pronunciation="Friendly inquiry", context="Dining"),
        ]
    )

    intel = TravelIntel(
        best_time_note=f"Optimal sightseeing windows are early mornings (8–11 AM) and late afternoons for {req.destination}.",
        climate_overview=preset["weather"] if preset else "Pack breathable layers and check 48-hour local forecast before departure.",
        visa_and_entry=preset["visa"] if preset else "Verify passport validity (6+ months) and entry/e-visa requirements 3 weeks prior.",
        local_transport_guide=preset["transport"] if preset else "Combine official metro/rail passes with verified ride-hailing apps.",
        sim_and_connectivity="Install an eSIM before landing or pick up a tourist SIM at the airport arrivals hall.",
        currency_and_payments="Carry a zero-forex card for major merchants plus small local cash notes for markets and tips.",
        plug_and_voltage=preset["plug"] if preset else "Carry a universal multi-pin adapter (check 110V vs 230V for high-watt devices).",
        emergency_contacts=preset["emergency"] if preset else {"Universal Emergency": "112 / 911", "Tourist Assistance": "Local Helpline"},
        cultural_etiquette=[
            "Greet locals politely before asking for directions or photos.",
            "Dress modestly when visiting heritage, religious, or rural sites.",
            "Keep digital and physical copies of receipts and transit tickets.",
        ],
        safety_tips=[
            "Share live trip itinerary with a trusted contact.",
            "Use official taxi stands or app-dispatched rides at night.",
            "Keep a backup payment card separate from your primary wallet.",
        ],
        phrasebook=phrases,
    )

    return ItineraryResponse(
        title=f"{duration}-Day {req.travel_style} Escape to {req.destination}",
        destination=req.destination,
        origin=req.origin,
        start_date=req.start_date.isoformat(),
        end_date=req.end_date.isoformat(),
        duration_days=duration,
        travelers=req.travelers,
        group_type=req.group_type,
        currency=req.currency,
        total_budget=req.budget,
        travel_style=req.travel_style,
        pace=req.pace,
        summary=(
            f"A custom {duration}-day {req.travel_style.lower()} journey from {req.origin} to {req.destination} "
            f"designed for {req.travelers} ({req.group_type.lower()}), balancing {', '.join(req.interests[:3]).lower()} "
            f"within a {req.budget:,.0f} {req.currency} budget."
        ),
        highlights=[
            f"Clustered routes to minimize transit across {req.destination}",
            f"Curated {', '.join(req.interests[:2])} experiences",
            f"Stay options matched to {req.travel_style} style",
            f"Smart {req.currency} budget & packing checklist included",
        ],
        days=days,
        budget_breakdown=budget_alloc,
        stays=stays,
        packing_list=packing,
        travel_intel=intel,
        generated_by="voyage-smart-engine",
    )


async def generate_itinerary(req: TripRequest) -> ItineraryResponse:
    client = _get_client(req.user_api_key)
    if client is None:
        return _fallback_itinerary(req)

    settings = get_settings()
    prompt = _build_itinerary_prompt(req)
    try:
        completion = client.chat.completions.create(
            model=settings.groq_model,
            messages=[
                {"role": "system", "content": "You output strictly valid JSON conforming to the requested Pydantic travel schema."},
                {"role": "user", "content": prompt},
            ],
            temperature=0.6,
            max_tokens=6000,
            response_format={"type": "json_object"},
        )
        raw = completion.choices[0].message.content or "{}"
        parsed = json.loads(raw)
        parsed["generated_by"] = f"groq-{settings.groq_model}"
        return ItineraryResponse.model_validate(parsed)
    except Exception:
        return _fallback_itinerary(req)


async def refine_day(req: RefineDayRequest) -> DayPlan:
    target_day = next((d for d in req.itinerary.days if d.day_number == req.day_number), None)
    if target_day is None:
        raise ValueError(f"Day {req.day_number} not found in itinerary")

    client = _get_client(req.user_api_key)
    if client is None:
        updated_activities = list(target_day.activities)
        note = req.instruction.strip()
        if "relax" in note.lower() or "chill" in note.lower():
            updated_activities = updated_activities[:3]
            for act in updated_activities:
                act.ai_tip = f"Relaxed pace update: {act.ai_tip}"
        elif "cheap" in note.lower() or "budget" in note.lower():
            for act in updated_activities:
                act.estimated_cost = round(act.estimated_cost * 0.65, 0)
                act.ai_tip = "Budget-optimized option selected."
        else:
            updated_activities.append(
                ActivityItem(
                    id=f"d{req.day_number}-custom-{uuid.uuid4().hex[:5]}",
                    slot="Evening",
                    time="07:00 PM",
                    title=f"Custom Highlight: {note[:48]}",
                    category="Custom AI Update",
                    location=req.itinerary.destination,
                    neighborhood="Central District",
                    description=f"Added based on your request: '{note}'.",
                    duration_minutes=90,
                    estimated_cost=round(target_day.daily_budget_estimate * 0.15, 0),
                    transit_from_prev="10 min local ride",
                    ai_tip="Generated from your day refinement prompt.",
                )
            )
        target_day.theme = f"{target_day.theme} (Refined)"
        target_day.activities = updated_activities
        target_day.daily_budget_estimate = round(sum(a.estimated_cost for a in updated_activities), 0)
        return target_day

    settings = get_settings()
    prompt = f"""
Refine ONLY Day {req.day_number} of this trip to {req.itinerary.destination} ({req.itinerary.currency}).
Current Day JSON: {target_day.model_dump_json()}
User Refinement Instruction: {req.instruction}
Return STRICT JSON matching DayPlan schema: {{day_number, date, theme, weather_summary, daily_budget_estimate, activities}}.
"""
    try:
        completion = client.chat.completions.create(
            model=settings.groq_model,
            messages=[
                {"role": "system", "content": "Output strictly valid JSON matching DayPlan."},
                {"role": "user", "content": prompt},
            ],
            temperature=0.6,
            response_format={"type": "json_object"},
        )
        parsed = json.loads(completion.choices[0].message.content or "{}")
        return DayPlan.model_validate(parsed)
    except Exception:
        return target_day


async def chat_with_copilot(req: ChatRequest) -> ChatResponse:
    client = _get_client(req.user_api_key)
    if client is None:
        dest = req.itinerary.destination
        msg = req.message.lower()
        if "rain" in msg or "weather" in msg:
            reply = (
                f"For a rainy backup in {dest}, swap outdoor stops for indoor museums, covered food markets, "
                f"artisan workshops, or a local café crawl. Your {req.itinerary.currency} daily estimate stays nearly identical."
            )
        elif "food" in msg or "eat" in msg or "veg" in msg:
            reply = (
                f"Top food strategy for {dest}: book signature dinners 24 hours ahead, explore central food halls at lunch "
                f"for best value, and look for neighborhood spots two streets away from major monuments."
            )
        elif "budget" in msg or "cheap" in msg or "save" in msg:
            reply = (
                f"To trim ~15–20% off your {req.itinerary.total_budget:,.0f} {req.itinerary.currency} budget in {dest}, "
                f"use multi-day transit passes, pick free walking tours on Day 1, and shift one sit-down dinner to a local market."
            )
        else:
            reply = (
                f"Looking at your {req.itinerary.duration_days}-day {req.itinerary.travel_style} trip to {dest}: "
                f"I recommend starting Day 1 early around {req.itinerary.days[0].activities[0].title if req.itinerary.days else dest} "
                f"and keeping an offline map pinned. Want me to adjust a specific day?"
            )
        return ChatResponse(
            reply=reply,
            suggested_actions=[
                "Make Day 2 more relaxed",
                "Add hidden food gems",
                "Optimize budget by 15%",
            ],
            provider="voyage-smart-copilot",
        )

    settings = get_settings()
    context_summary = {
        "destination": req.itinerary.destination,
        "dates": f"{req.itinerary.start_date} to {req.itinerary.end_date}",
        "budget": f"{req.itinerary.total_budget} {req.itinerary.currency}",
        "style": req.itinerary.travel_style,
        "days_overview": [
            {"day": d.day_number, "theme": d.theme, "spots": [a.title for a in d.activities]}
            for d in req.itinerary.days
        ],
    }
    messages = [
        {
            "role": "system",
            "content": (
                "You are VoyageAI Travel Copilot. Give concise, practical, specific travel advice grounded in the user's itinerary JSON: "
                + json.dumps(context_summary)
            ),
        }
    ]
    for h in req.history[-6:]:
        if h.get("role") in ("user", "assistant") and h.get("content"):
            messages.append({"role": h["role"], "content": h["content"]})
    messages.append({"role": "user", "content": req.message})

    try:
        completion = client.chat.completions.create(
            model=settings.groq_model,
            messages=messages,
            temperature=0.65,
            max_tokens=700,
        )
        return ChatResponse(
            reply=completion.choices[0].message.content or "I'm ready to help adjust your trip!",
            suggested_actions=["Suggest rainy day backup", "Find local dining spots", "Trim daily transit"],
            provider=f"groq-{settings.groq_model}",
        )
    except Exception as exc:
        return ChatResponse(
            reply=f"Groq connection hiccup ({exc}). Try switching to Smart Offline mode or checking your API key.",
            suggested_actions=["Retry request"],
            provider="fallback",
        )
