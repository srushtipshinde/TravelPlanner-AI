from __future__ import annotations

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .config import get_settings
from .groq_service import chat_with_copilot, generate_itinerary, refine_day
from .schemas import (
    ChatRequest,
    ChatResponse,
    DayPlan,
    ItineraryResponse,
    RefineDayRequest,
    SaveTripRequest,
    SavedTripRecord,
    TripRequest,
)
from .supabase_service import delete_trip, list_trips, save_trip

settings = get_settings()

app = FastAPI(
    title="Personalized Travel Itinerary Planner API",
    description="GenAI Travel Planner powered by FastAPI, Pydantic, Groq API, and Supabase.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin, "http://localhost:3000", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check() -> dict[str, str]:
    return {
        "status": "ok",
        "service": "Personalized Travel Itinerary Planner",
        "groq_configured": str(bool(settings.groq_api_key and "your_groq" not in settings.groq_api_key)),
        "supabase_configured": str(bool(settings.supabase_url and "your-project-id" not in settings.supabase_url)),
    }


@app.post("/api/itinerary/generate", response_model=ItineraryResponse)
async def create_itinerary(request: TripRequest) -> ItineraryResponse:
    try:
        return await generate_itinerary(request)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to generate itinerary: {exc}") from exc


@app.post("/api/itinerary/refine-day", response_model=DayPlan)
async def update_day_plan(request: RefineDayRequest) -> DayPlan:
    try:
        return await refine_day(request)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to refine day: {exc}") from exc


@app.post("/api/chat", response_model=ChatResponse)
async def copilot_chat(request: ChatRequest) -> ChatResponse:
    return await chat_with_copilot(request)


@app.get("/api/trips", response_model=list[SavedTripRecord])
async def get_saved_trips(user_id: str = "guest") -> list[SavedTripRecord]:
    return list_trips(user_id=user_id)


@app.post("/api/trips", response_model=SavedTripRecord)
async def persist_trip(request: SaveTripRequest) -> SavedTripRecord:
    return save_trip(request)


@app.delete("/api/trips/{trip_id}")
async def remove_trip(trip_id: str) -> dict[str, bool]:
    deleted = delete_trip(trip_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Trip not found")
    return {"deleted": True}


@app.get("/api/currency/rates")
async def currency_rates() -> dict[str, float]:
    return {
        "USD": 1.0,
        "INR": 84.0,
        "EUR": 0.92,
        "GBP": 0.79,
        "JPY": 152.0,
        "AED": 3.67,
        "THB": 34.5,
        "SGD": 1.34,
    }
