from __future__ import annotations

import json
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from supabase import Client, create_client

from .config import get_settings
from .schemas import SaveTripRequest, SavedTripRecord


LOCAL_STORE_PATH = Path(__file__).resolve().parent.parent / "local_trips.json"


def _get_supabase_client() -> Client | None:
    settings = get_settings()
    url = (settings.supabase_url or "").strip()
    key = (settings.supabase_key or "").strip()
    if not url or not key or "your-project-id" in url or "your_supabase" in key:
        return None
    try:
        return create_client(url, key)
    except Exception:
        return None


def _read_local_trips() -> list[dict[str, Any]]:
    if not LOCAL_STORE_PATH.exists():
        return []
    try:
        return json.loads(LOCAL_STORE_PATH.read_text(encoding="utf-8"))
    except Exception:
        return []


def _write_local_trips(records: list[dict[str, Any]]) -> None:
    LOCAL_STORE_PATH.write_text(json.dumps(records, indent=2), encoding="utf-8")


def save_trip(req: SaveTripRequest) -> SavedTripRecord:
    trip_id = req.itinerary.trip_id or str(uuid.uuid4())
    now = datetime.now(timezone.utc).isoformat()
    req.itinerary.trip_id = trip_id

    payload = {
        "id": trip_id,
        "user_id": req.user_id,
        "title": req.itinerary.title,
        "origin": req.itinerary.origin,
        "destination": req.itinerary.destination,
        "start_date": req.itinerary.start_date,
        "end_date": req.itinerary.end_date,
        "travelers": req.itinerary.travelers,
        "group_type": req.itinerary.group_type,
        "budget": req.itinerary.total_budget,
        "currency": req.itinerary.currency,
        "travel_style": req.itinerary.travel_style,
        "pace": req.itinerary.pace,
        "itinerary_data": req.itinerary.model_dump(),
        "packing_list": [p.model_dump() for p in req.itinerary.packing_list],
        "expenses": [e.model_dump() for e in req.expenses],
        "created_at": now,
        "updated_at": now,
    }

    sb = _get_supabase_client()
    if sb is not None:
        sb.table("trips").upsert(payload).execute()
    else:
        records = [r for r in _read_local_trips() if r.get("id") != trip_id]
        records.insert(0, payload)
        _write_local_trips(records)

    return SavedTripRecord(
        id=trip_id,
        user_id=req.user_id,
        title=req.itinerary.title,
        destination=req.itinerary.destination,
        start_date=req.itinerary.start_date,
        end_date=req.itinerary.end_date,
        travelers=req.itinerary.travelers,
        budget=req.itinerary.total_budget,
        currency=req.itinerary.currency,
        itinerary_data=req.itinerary,
        expenses=req.expenses,
        created_at=now,
    )


def list_trips(user_id: str = "guest") -> list[SavedTripRecord]:
    sb = _get_supabase_client()
    if sb is not None:
        res = sb.table("trips").select("*").eq("user_id", user_id).order("created_at", desc=True).execute()
        rows = res.data or []
    else:
        rows = [r for r in _read_local_trips() if r.get("user_id", "guest") == user_id]

    return [
        SavedTripRecord(
            id=r["id"],
            user_id=r.get("user_id", "guest"),
            title=r["title"],
            destination=r["destination"],
            start_date=str(r["start_date"]),
            end_date=str(r["end_date"]),
            travelers=r.get("travelers", 1),
            budget=float(r.get("budget", 0)),
            currency=r.get("currency", "USD"),
            itinerary_data=r["itinerary_data"],
            expenses=r.get("expenses", []),
            created_at=str(r.get("created_at", "")),
        )
        for r in rows
    ]


def delete_trip(trip_id: str) -> bool:
    sb = _get_supabase_client()
    if sb is not None:
        sb.table("trips").delete().eq("id", trip_id).execute()
        return True
    records = _read_local_trips()
    filtered = [r for r in records if r.get("id") != trip_id]
    _write_local_trips(filtered)
    return len(filtered) < len(records)
