export const CURRENCY_SYMBOLS = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
  AED: "د.إ",
  THB: "฿",
  SGD: "S$",
};

export const CURRENCY_RATES_FROM_USD = {
  USD: 1,
  INR: 84,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 152,
  AED: 3.67,
  THB: 34.5,
  SGD: 1.34,
};

const DESTINATION_DB = {
  kyoto: {
    weather: "16°C–23°C • Crisp & Sunny",
    plug: "Type A/B • 100V • 50/60Hz",
    visa: "Visa-free or eVisa depending on passport; complete Visit Japan Web QR pre-arrival.",
    transport: "Get an ICOCA / Suica IC card for Kyoto Subway, buses, and JR trains.",
    emergency: { Police: "110", Ambulance: "119", "Visitor Hotline": "050-3816-2787" },
    stays: [
      { name: "Piece Hostel Sanjo", neighborhood: "Nakagyo Ward", tier: "Budget", usd: 45, why: "Design-forward hostel near Nishiki Market & subway." },
      { name: "The Thousand Kyoto", neighborhood: "Shimogyo", tier: "Mid-Range", usd: 185, why: "Calm eco-luxury two minutes from Kyoto Station." },
      { name: "Hoshinoya Kyoto", neighborhood: "Arashiyama", tier: "Luxury", usd: 520, why: "Riverside ryokan reached via private wooden boat." },
    ],
    phrases: [
      { phrase: "Sumimasen", meaning: "Excuse me / Sorry", pronunciation: "soo-mee-mah-sen", context: "Polite" },
      { phrase: "Arigatou gozaimasu", meaning: "Thank you very much", pronunciation: "ah-ree-gah-toh goh-zah-ee-mahs", context: "Gratitude" },
      { phrase: "Oishii desu!", meaning: "This is delicious!", pronunciation: "oy-shee dess", context: "Dining" },
      { phrase: "Ikura desu ka?", meaning: "How much is this?", pronunciation: "ee-koo-rah dess kah", context: "Shopping" },
    ],
    spots: [
      { title: "Fushimi Inari Taisha", category: "Culture & History", area: "Fushimi", desc: "Hike beneath thousands of vermilion torii gates at golden morning light.", mins: 120, usd: 0 },
      { title: "Nishiki Market Food Crawl", category: "Local Food", area: "Downtown", desc: "Sample matcha sweets, sesame tofu, yuba, and freshly grilled skewers.", mins: 90, usd: 25 },
      { title: "Arashiyama Bamboo Grove & Tenryu-ji", category: "Nature & Scenic", area: "Arashiyama", desc: "Walk towering bamboo trails and UNESCO Zen landscape gardens.", mins: 150, usd: 12 },
      { title: "Gion & Pontocho Lantern Walk", category: "Nightlife & Culture", area: "Gion", desc: "Atmospheric wooden machiya lanes, tea houses, and Kamogawa river dining.", mins: 120, usd: 40 },
      { title: "Kiyomizu-dera & Sannenzaka", category: "Culture & History", area: "Higashiyama", desc: "Hillside wooden veranda temple and historic ceramic artisan alleys.", mins: 150, usd: 10 },
      { title: "Kinkaku-ji Golden Pavilion", category: "Art & Museums", area: "Kita Ward", desc: "Shimmering gold-leaf Zen pavilion reflected in Kyoko-chi pond.", mins: 90, usd: 8 },
    ],
  },
  goa: {
    weather: "26°C–32°C • Warm Coastal Breeze",
    plug: "Type C/D/M • 230V • 50Hz",
    visa: "Valid photo ID for domestic travel; Indian e-Visa for international guests.",
    transport: "Rent a scooter/car or use GoaMiles app for regulated point-to-point cabs.",
    emergency: { Police: "100 / 112", Ambulance: "108", "Tourist Helpline": "1363" },
    stays: [
      { name: "Zostel Goa Morjim", neighborhood: "Morjim", tier: "Budget", usd: 20, why: "Social backpacker hub steps from quiet northern beaches." },
      { name: "Larisa Beach Resort", neighborhood: "Ashwem", tier: "Boutique", usd: 82, why: "Breezy coastal cottages with sea-view dining." },
      { name: "Taj Fort Aguada Resort", neighborhood: "Candolim", tier: "Luxury", usd: 245, why: "Iconic cliffside luxury overlooking the Arabian Sea." },
    ],
    phrases: [
      { phrase: "Dev borem korum", meaning: "Thank you", pronunciation: "dev bo-rem ko-room", context: "Gratitude" },
      { phrase: "Kitem khobor?", meaning: "How are you?", pronunciation: "kee-tem kho-bor", context: "Greeting" },
      { phrase: "Susegad", meaning: "Relaxed coastal spirit", pronunciation: "soo-say-gaad", context: "Culture" },
      { phrase: "Kitlo duddu?", meaning: "How much?", pronunciation: "kit-lo dood-doo", context: "Shopping" },
    ],
    spots: [
      { title: "Fort Aguada & Sinquerim Sunset", category: "Culture & History", area: "Candolim", desc: "17th-century Portuguese sea fort with sweeping sunset ocean views.", mins: 105, usd: 5 },
      { title: "Fontainhas Latin Quarter Walk", category: "Art & Museums", area: "Panjim", desc: "Pastel Portuguese heritage lanes, bakeries, and indie art galleries.", mins: 120, usd: 15 },
      { title: "Palolem Sunrise Kayaking", category: "Nature & Scenic", area: "South Goa", desc: "Calm crescent bay paddle followed by beachside breakfast.", mins: 150, usd: 25 },
      { title: "Assagao & Anjuna Culinary Trail", category: "Local Food", area: "North Goa", desc: "Artisanal cafes, coastal thalis, and live acoustic sunset lounges.", mins: 135, usd: 30 },
      { title: "Divar Island Ferry & Spice Farm", category: "Hidden Gems", area: "Old Goa", desc: "Slow river ferry to tranquil island villages and organic spice estates.", mins: 180, usd: 22 },
      { title: "Chapora Fort & Vagator Cliffs", category: "Nightlife & Culture", area: "Vagator", desc: "Panoramic headland sunset followed by cliffside dinner.", mins: 120, usd: 28 },
    ],
  },
  paris: {
    weather: "14°C–21°C • Mild & Breezy",
    plug: "Type C/E • 230V • 50Hz",
    visa: "Schengen Visa or valid passport with 3+ months validity beyond return.",
    transport: "Load a Navigo Easy card for Metro, RER, and tram lines across zones.",
    emergency: { "EU Emergency": "112", Police: "17", Medical: "15" },
    stays: [
      { name: "Generator Paris", neighborhood: "Canal Saint-Martin", tier: "Budget", usd: 55, why: "Stylish hostel with rooftop Montmartre skyline terrace." },
      { name: "Hotel Fabric", neighborhood: "11th Arr.", tier: "Boutique", usd: 195, why: "Industrial-chic boutique stay surrounded by great bistros." },
      { name: "Le Bristol Paris", neighborhood: "8th Arr.", tier: "Luxury", usd: 760, why: "Timeless Parisian palace hotel with serene courtyard." },
    ],
    phrases: [
      { phrase: "Bonjour", meaning: "Hello / Good day", pronunciation: "bohn-zhoor", context: "Greeting" },
      { phrase: "S'il vous plaît", meaning: "Please", pronunciation: "seel voo play", context: "Polite" },
      { phrase: "L'addition, s'il vous plaît", meaning: "The bill, please", pronunciation: "lah-dee-syohn", context: "Dining" },
      { phrase: "Où est le métro ?", meaning: "Where is the metro?", pronunciation: "oo eh leh meh-troh", context: "Transit" },
    ],
    spots: [
      { title: "Louvre & Jardin des Tuileries", category: "Art & Museums", area: "1st Arr.", desc: "Timed-entry masterpiece highlights and peaceful garden stroll.", mins: 180, usd: 24 },
      { title: "Le Marais Pastry & Boutique Walk", category: "Local Food", area: "3rd/4th Arr.", desc: "Historic Place des Vosges, artisan bakeries, and concept boutiques.", mins: 120, usd: 28 },
      { title: "Montmartre & Sacré-Cœur", category: "Culture & History", area: "18th Arr.", desc: "Cobblestone artist squares, vineyards, and panoramic Paris views.", mins: 135, usd: 10 },
      { title: "Seine Twilight Cruise & Eiffel", category: "Nightlife & Culture", area: "7th Arr.", desc: "Golden hour river cruise passing Notre-Dame and sparkling tower.", mins: 120, usd: 32 },
      { title: "Musée d'Orsay & Saint-Germain", category: "Art & Museums", area: "Left Bank", desc: "Impressionist masters inside a Beaux-Arts station plus classic cafés.", mins: 160, usd: 22 },
    ],
  },
  bali: {
    weather: "25°C–31°C • Tropical Island Sun",
    plug: "Type C/F • 230V • 50Hz",
    visa: "Visa on Arrival / e-VOA + Bali Tourist Levy payable online before arrival.",
    transport: "Use Grab/Gojek for short rides and hire a private driver for Ubud/Uluwatu day loops.",
    emergency: { Emergency: "112", Ambulance: "118", Police: "110" },
    stays: [
      { name: "Puri Garden Hotel & Hostel", neighborhood: "Ubud", tier: "Budget", usd: 26, why: "Lush pool, morning yoga, and social traveler community." },
      { name: "Alila Ubud", neighborhood: "Payangan", tier: "Boutique", usd: 175, why: "Iconic infinity pool suspended above emerald rainforest valley." },
      { name: "Six Senses Uluwatu", neighborhood: "Uluwatu", tier: "Luxury", usd: 490, why: "Clifftop eco-luxury villas overlooking Indian Ocean swells." },
    ],
    phrases: [
      { phrase: "Om Swastiastu", meaning: "Peace & greetings", pronunciation: "om swahs-tee-ahs-too", context: "Greeting" },
      { phrase: "Suksma", meaning: "Thank you (Balinese)", pronunciation: "sook-smah", context: "Gratitude" },
      { phrase: "Enak sekali!", meaning: "Very delicious!", pronunciation: "eh-nahk seh-kah-lee", context: "Dining" },
      { phrase: "Berapa harganya?", meaning: "How much is this?", pronunciation: "beh-rah-pah har-gah-nyah", context: "Shopping" },
    ],
    spots: [
      { title: "Tegallalang Rice Terraces & Tirta Empul", category: "Nature & Scenic", area: "Ubud", desc: "Emerald stepped paddies at sunrise followed by sacred spring temple.", mins: 180, usd: 15 },
      { title: "Campuhan Ridge & Ubud Market", category: "Wellness & Shopping", area: "Central Ubud", desc: "Scenic ridge walk, local woodcraft stalls, and healthy smoothie bowls.", mins: 130, usd: 20 },
      { title: "Uluwatu Cliff Temple & Kecak Fire Dance", category: "Culture & History", area: "Uluwatu", desc: "Dramatic sea cliff temple with traditional sunset Kecak performance.", mins: 150, usd: 18 },
      { title: "Seminyak Beachfront & Warung Tasting", category: "Local Food", area: "Seminyak", desc: "Nasi campur tasting, sunset beanbags, and coastal breeze.", mins: 140, usd: 28 },
      { title: "Nusa Penida Snorkel & Kelingking", category: "Nature & Adventure", area: "Nusa Penida", desc: "Turquoise manta bays and dramatic limestone coastal viewpoints.", mins: 240, usd: 55 },
    ],
  },
};

export function formatMoney(amount, currency) {
  const sym = CURRENCY_SYMBOLS[currency] || "$";
  return `${sym}${Math.round(Number(amount) || 0).toLocaleString()}`;
}

export function buildLocalItinerary(form) {
  const start = new Date(form.start_date);
  const end = new Date(form.end_date);
  const duration = Math.max(1, Math.min(21, Math.round((end - start) / 86400000) + 1));
  const mult = CURRENCY_RATES_FROM_USD[form.currency] || 1;
  const destKey = Object.keys(DESTINATION_DB).find((k) => form.destination.toLowerCase().includes(k));
  const preset = destKey ? DESTINATION_DB[destKey] : null;
  const styleFactor = form.travel_style === "Budget" ? 0.75 : form.travel_style === "Luxury" ? 1.55 : 1.0;

  const dietNote =
    form.dietary.length && !form.dietary.includes("No Restrictions")
      ? `Includes ${form.dietary.join(", ")} dining options.`
      : "";

  const genericSpots = [
    { title: `${form.destination} Old Quarter & Landmarks`, category: "Culture & History", area: "Historic Center", desc: `Explore signature monuments, historic plazas, and architectural icons of ${form.destination}.`, mins: 120, usd: 15 },
    { title: `${form.destination} Central Market Tasting`, category: "Local Food", area: "Market District", desc: `Curated culinary walk featuring authentic regional specialties. ${dietNote}`, mins: 90, usd: 22 },
    { title: `Waterfront Promenade & Botanical Park`, category: "Nature & Scenic", area: "Scenic Quarter", desc: `Relaxing scenic paths, skyline viewpoints, and lush urban greenery.`, mins: 120, usd: 8 },
    { title: `Artisan Quarter & Sunset Lounge`, category: "Shopping & Nightlife", area: "Arts District", desc: `Browse independent studios before golden-hour drinks and dinner.`, mins: 135, usd: 30 },
    { title: `National Museum & Hidden Café Lane`, category: "Art & Museums", area: "Museum Mile", desc: `Deep-dive cultural exhibits followed by specialty coffee in a quiet courtyard.`, mins: 120, usd: 18 },
    { title: `Scenic Half-Day Panorama Excursion`, category: "Nature & Adventure", area: "Outskirts", desc: `Short transit excursion for dramatic views outside central ${form.destination}.`, mins: 180, usd: 34 },
  ];

  const pool = preset ? preset.spots : genericSpots;
  const slots = [
    ["Morning", "09:00 AM"],
    ["Afternoon", "01:30 PM"],
    ["Evening", "05:30 PM"],
    ["Night", "08:30 PM"],
  ];
  const perDay = form.pace === "Relaxed" ? 3 : 4;
  const themes = [
    "Iconic Landmarks & Local Flavors",
    "Neighborhood Gems & Heritage Walk",
    "Scenic Views & Culinary Discovery",
    "Art, Markets & Twilight Highlights",
    "Slow Morning & Farewell Experiences",
  ];

  const days = Array.from({ length: duration }, (_, dIdx) => {
    const dt = new Date(start);
    dt.setDate(start.getDate() + dIdx);
    const activities = Array.from({ length: perDay }, (_, sIdx) => {
      const spot = pool[(dIdx * perDay + sIdx) % pool.length];
      const cost = Math.round(spot.usd * mult * styleFactor);
      return {
        id: `d${dIdx + 1}-s${sIdx + 1}-${Math.random().toString(36).slice(2, 6)}`,
        slot: slots[sIdx][0],
        time: slots[sIdx][1],
        title: spot.title,
        category: spot.category,
        location: `${spot.title}, ${form.destination}`,
        neighborhood: spot.area,
        description: `${spot.desc} ${spot.category.includes("Food") ? dietNote : ""}`.trim(),
        duration_minutes: spot.mins,
        estimated_cost: cost,
        transit_from_prev: sIdx === 0 ? "Depart from stay after breakfast" : "12–18 min walk or metro",
        ai_tip: `Best visited ${slots[sIdx][0].toLowerCase()}; matched for ${form.group_type.toLowerCase()} pace.`,
        booking_required: sIdx === 0 && form.travel_style !== "Budget",
        completed: false,
      };
    });
    return {
      day_number: dIdx + 1,
      date: dt.toISOString().slice(0, 10),
      theme: themes[dIdx % themes.length],
      weather_summary: preset ? preset.weather : "20°C–27°C • Pleasant & Partly Sunny",
      daily_budget_estimate: activities.reduce((acc, a) => acc + a.estimated_cost, 0),
      activities,
    };
  });

  const totalBudget = Number(form.budget) || 50000;
  const stays = preset
    ? preset.stays.map((s) => ({
        name: s.name,
        neighborhood: s.neighborhood,
        tier: s.tier,
        price_per_night: Math.round(s.usd * mult),
        why_it_fits: s.why,
        highlights: ["Walkable Transit", "Top Rated", `${form.group_type} Friendly`],
      }))
    : [
        { name: `Urban Hub Hostel ${form.destination}`, neighborhood: "City Center", tier: "Budget", price_per_night: Math.round(32 * mult), why_it_fits: "Vibrant social stay near central transit.", highlights: ["Free Wi-Fi", "24/7 Desk"] },
        { name: `Atelier Boutique Stay ${form.destination}`, neighborhood: "Old Quarter", tier: "Boutique", price_per_night: Math.round(115 * mult), why_it_fits: "Curated design rooms steps from dining.", highlights: ["Breakfast Included", "Walkable"] },
        { name: `Grand Horizon Resort ${form.destination}`, neighborhood: "Scenic District", tier: "Luxury", price_per_night: Math.round(280 * mult), why_it_fits: "Full-service spa, panoramic views, concierge.", highlights: ["Spa & Pool", "Airport Transfer"] },
      ];

  return {
    trip_id: `trip-${Date.now()}`,
    title: `${duration}-Day ${form.travel_style} Journey to ${form.destination}`,
    destination: form.destination,
    origin: form.origin,
    start_date: form.start_date,
    end_date: form.end_date,
    duration_days: duration,
    travelers: Number(form.travelers),
    group_type: form.group_type,
    currency: form.currency,
    total_budget: totalBudget,
    travel_style: form.travel_style,
    pace: form.pace,
    summary: `Personalized ${duration}-day ${form.travel_style.toLowerCase()} itinerary from ${form.origin} to ${form.destination} for ${form.travelers} (${form.group_type.toLowerCase()}), prioritizing ${form.interests.slice(0, 3).join(", ")} within ${formatMoney(totalBudget, form.currency)}.`,
    highlights: [
      `Clustered neighborhood routing across ${form.destination}`,
      `Tailored to ${form.interests.slice(0, 2).join(" & ")}`,
      `Smart ${form.currency} budget & live expense tracker`,
      `Offline-ready packing list & local phrasebook`,
    ],
    days,
    budget_breakdown: {
      flights_and_intercity: Math.round(totalBudget * 0.28),
      accommodation: Math.round(totalBudget * 0.3),
      food_and_dining: Math.round(totalBudget * 0.18),
      activities_and_tickets: Math.round(totalBudget * 0.12),
      local_transport: Math.round(totalBudget * 0.06),
      shopping_and_buffer: Math.round(totalBudget * 0.06),
      total_estimated: totalBudget,
    },
    stays,
    packing_list: [
      { id: "p1", category: "Documents", item: "Passport / Gov Photo ID & Insurance PDF", quantity: "1 set", essential: true, packed: false },
      { id: "p2", category: "Documents", item: "Offline Flight, Hotel & Ticket Confirmations", quantity: "1", essential: true, packed: false },
      { id: "p3", category: "Tech", item: "Universal Adapter & 20,000mAh Power Bank", quantity: "1", essential: true, packed: false },
      { id: "p4", category: "Clothing", item: "Breathable Day Outfits & Walking Sneakers", quantity: `${Math.min(duration, 6)} sets`, essential: true, packed: false },
      { id: "p5", category: "Clothing", item: "Packable Rain Shell / Evening Jacket", quantity: "1", essential: true, packed: false },
      { id: "p6", category: "Health & Toiletries", item: "SPF 50 Sunscreen, Meds & Blister Care", quantity: "1 kit", essential: true, packed: false },
      { id: "p7", category: "Activity Gear", item: "20L Daypack & Insulated Water Bottle", quantity: "1", essential: true, packed: false },
    ],
    travel_intel: {
      best_time_note: `Arrive at flagship attractions before 9:30 AM to beat midday queues in ${form.destination}.`,
      climate_overview: preset ? preset.weather : "Pack versatile layers and check 48-hour radar before departure.",
      visa_and_entry: preset ? preset.visa : "Ensure 6+ months passport validity and check entry/e-Visa rules early.",
      local_transport_guide: preset ? preset.transport : "Use official metro transit passes and verified ride-hailing apps.",
      sim_and_connectivity: "Activate a regional eSIM before takeoff or buy a tourist SIM at arrivals.",
      currency_and_payments: "Pair a zero-forex card with small local cash bills for street markets.",
      plug_and_voltage: preset ? preset.plug : "Carry a universal adapter (verify 110V–230V compatibility).",
      emergency_contacts: preset ? preset.emergency : { Emergency: "112 / 911", "Tourist Help": "Local Desk" },
      cultural_etiquette: [
        "Learn a polite local greeting before asking for help.",
        "Follow dress codes at temples, shrines, or heritage buildings.",
        "Keep digital + printed backups of key bookings.",
      ],
      safety_tips: [
        "Share your live itinerary with a family member or friend.",
        "Prefer licensed transit or app-booked rides after midnight.",
        "Split cash and backup cards across separate bags.",
      ],
      phrasebook: preset
        ? preset.phrases
        : [
            { phrase: "Hello / Good morning", meaning: "Greeting", pronunciation: "Polite local tone", context: "Greeting" },
            { phrase: "Thank you very much", meaning: "Gratitude", pronunciation: "Warm smile", context: "Polite" },
            { phrase: "Where is the transit station?", meaning: "Directions", pronunciation: "Show map pin", context: "Transit" },
            { phrase: "What local dish do you recommend?", meaning: "Dining", pronunciation: "Point to menu", context: "Dining" },
          ],
    },
    generated_by: "voyage-smart-engine",
  };
}
