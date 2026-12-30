-- Run this once in your Supabase Dashboard -> SQL Editor -> New Query

create table if not exists shipments (
  tracking_number text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists quotes (
  quote_id text primary key,
  data jsonb not null,
  created_at timestamptz default now()
);

create table if not exists tickets (
  ticket_id text primary key,
  data jsonb not null,
  created_at timestamptz default now()
);

create table if not exists applications (
  ref_id text primary key,
  data jsonb not null,
  created_at timestamptz default now()
);

create table if not exists alerts (
  id bigint generated always as identity primary key,
  tracking_number text not null,
  email text,
  phone text,
  created_at timestamptz default now()
);

-- Enable Row Level Security with open policies for the frontend anon key
alter table shipments enable row level security;
alter table quotes enable row level security;
alter table tickets enable row level security;
alter table applications enable row level security;
alter table alerts enable row level security;

create policy "Public read shipments" on shipments for select using (true);
create policy "Public insert shipments" on shipments for insert with check (true);
create policy "Public update shipments" on shipments for update using (true);

create policy "Public read quotes" on quotes for select using (true);
create policy "Public insert quotes" on quotes for insert with check (true);

create policy "Public read tickets" on tickets for select using (true);
create policy "Public insert tickets" on tickets for insert with check (true);
create policy "Public update tickets" on tickets for update using (true);

create policy "Public read applications" on applications for select using (true);
create policy "Public insert applications" on applications for insert with check (true);

create policy "Public insert alerts" on alerts for insert with check (true);
