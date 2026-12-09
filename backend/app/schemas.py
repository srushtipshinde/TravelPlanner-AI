from __future__ import annotations

from datetime import date, datetime
from typing import Literal, Optional
from pydantic import BaseModel, Field, model_validator


CurrencyCode = Literal["INR", "USD", "EUR", "GBP", "JPY", "AED", "THB", "SGD"]
TravelStyle = Literal["Budget", "Balanced", "Luxury", "Slow Travel", "Adventure"]
PaceType = Literal["Relaxed", "Moderate", "Packed"]
GroupType = Literal["Solo", "Couple", "Family", "Friends", "Business"]
SlotType = Literal["Morning", "Afternoon", "Evening", "Night"]


class TripRequest(BaseModel):
    origin: str = Field(default="Mumbai", description="Starting city")
    destination: str = Field(..., min_length=2, description="Target destination city or region")
    start_date: date
    end_date: date
    travelers: int = Field(default=2, ge=1, le=20)
    group_type: GroupType = "Couple"
    budget: float = Field(default=60000, gt=0)
    currency: CurrencyCode = "INR"
    travel_style: TravelStyle = "Balanced"
    pace: PaceType = "Moderate"
    interests: list[str] = Field(default_factory=lambda: ["Culture & History", "Local Food", "Scenic Views"])
    dietary: list[str] = Field(default_factory=lambda: ["No Restrictions"])
    accessibility_notes: str = ""
    user_api_key: Optional[str] = Field(default=None, description="Optional client-supplied Groq API key")

    @model_validator(mode="after")
    def validate_dates(self) -> "TripRequest":
        if self.end_date < self.start_date:
            raise ValueError("end_date must be on or after start_date")
        days = (self.end_date - self.start_date).days + 1
        if days > 21:
            raise ValueError("Maximum supported itinerary length is 21 days")
        return self


class ActivityItem(BaseModel):
    id: str
    slot: SlotType
    time: str
    title: str
    category: str
    location: str
    neighborhood: str = ""
    description: str
    duration_minutes: int = Field(default=90, ge=15, le=600)
    estimated_cost: float = Field(default=0.0, ge=0)
    transit_from_prev: str = ""
    ai_tip: str = ""
    booking_required: bool = False
    completed: bool = False


class DayPlan(BaseModel):
    day_number: int = Field(..., ge=1)
    date: str
    theme: str
    weather_summary: str
    daily_budget_estimate: float = Field(ge=0)
    activities: list[ActivityItem]


class BudgetAllocation(BaseModel):
    flights_and_intercity: float = Field(ge=0)
    accommodation: float = Field(ge=0)
    food_and_dining: float = Field(ge=0)
    activities_and_tickets: float = Field(ge=0)
    local_transport: float = Field(ge=0)
    shopping_and_buffer: float = Field(ge=0)
    total_estimated: float = Field(ge=0)


class StayRecommendation(BaseModel):
    name: str
    neighborhood: str
    tier: Literal["Budget", "Mid-Range", "Boutique", "Luxury"]
    price_per_night: float = Field(ge=0)
    why_it_fits: str
    highlights: list[str] = Field(default_factory=list)


class PackingItem(BaseModel):
    id: str
    category: Literal["Clothing", "Documents", "Tech", "Health & Toiletries", "Activity Gear"]
    item: str
    quantity: str = "1"
    essential: bool = True
    packed: bool = False


class PhraseItem(BaseModel):
    phrase: str
    meaning: str
    pronunciation: str
    context: str = "General"


class TravelIntel(BaseModel):
    best_time_note: str
    climate_overview: str
    visa_and_entry: str
    local_transport_guide: str
    sim_and_connectivity: str
    currency_and_payments: str
    plug_and_voltage: str
    emergency_contacts: dict[str, str]
    cultural_etiquette: list[str]
    safety_tips: list[str]
    phrasebook: list[PhraseItem]


class ItineraryResponse(BaseModel):
    trip_id: Optional[str] = None
    title: str
    destination: str
    origin: str
    start_date: str
    end_date: str
    duration_days: int
    travelers: int
    group_type: str
    currency: CurrencyCode
    total_budget: float
    travel_style: str
    pace: str
    summary: str
    highlights: list[str]
    days: list[DayPlan]
    budget_breakdown: BudgetAllocation
    stays: list[StayRecommendation]
    packing_list: list[PackingItem]
    travel_intel: TravelIntel
    generated_by: str = "groq-llama-3.3-70b"


class RefineDayRequest(BaseModel):
    itinerary: ItineraryResponse
    day_number: int = Field(..., ge=1)
    instruction: str = Field(..., min_length=3)
    user_api_key: Optional[str] = None


class ChatRequest(BaseModel):
    itinerary: ItineraryResponse
    message: str = Field(..., min_length=1)
    history: list[dict[str, str]] = Field(default_factory=list)
    user_api_key: Optional[str] = None


class ChatResponse(BaseModel):
    reply: str
    suggested_actions: list[str] = Field(default_factory=list)
    provider: str


class ExpenseItem(BaseModel):
    id: str
    title: str
    category: str
    amount: float = Field(..., ge=0)
    paid_by: str = "Shared"
    day_number: int = 1
    created_at: Optional[str] = None


class SaveTripRequest(BaseModel):
    user_id: str = "guest"
    itinerary: ItineraryResponse
    expenses: list[ExpenseItem] = Field(default_factory=list)


class SavedTripRecord(BaseModel):
    id: str
    user_id: str
    title: str
    destination: str
    start_date: str
    end_date: str
    travelers: int
    budget: float
    currency: str
    itinerary_data: ItineraryResponse
    expenses: list[ExpenseItem] = Field(default_factory=list)
    created_at: str
