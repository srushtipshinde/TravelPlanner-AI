-- Supabase Schema for Personalized Travel Itinerary Planner
-- Run this SQL in your Supabase SQL Editor

create extension if not exists "pgcrypto";

create table if not exists public.trips (
    id uuid primary key default gen_random_uuid(),
    user_id text not null default 'guest',
    title text not null,
    origin text not null default '',
    destination text not null,
    start_date date not null,
    end_date date not null,
    travelers int not null default 2,
    group_type text not null default 'Couple',
    budget numeric not null default 50000,
    currency text not null default 'INR',
    travel_style text not null default 'Balanced',
    pace text not null default 'Moderate',
    interests text[] not null default '{}',
    dietary text[] not null default '{}',
    itinerary_data jsonb not null,
    packing_list jsonb not null default '[]'::jsonb,
    expenses jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create index if not exists idx_trips_user_id on public.trips(user_id);
create index if not exists idx_trips_destination on public.trips(destination);

create table if not exists public.trip_messages (
    id uuid primary key default gen_random_uuid(),
    trip_id uuid references public.trips(id) on delete cascade,
    role text not null check (role in ('user', 'assistant')),
    content text not null,
    created_at timestamptz not null default now()
);

-- Enable Row Level Security (customize policies when adding Supabase Auth)
alter table public.trips enable row level security;
alter table public.trip_messages enable row level security;

create policy "Allow public read/write for demo"
    on public.trips for all
    using (true)
    with check (true);

create policy "Allow public chat read/write for demo"
    on public.trip_messages for all
    using (true)
    with check (true);
