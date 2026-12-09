/*
# Create bookings table for Bloom salon (single-tenant, no auth)

1. New Tables
- `bookings` — one row per confirmed booking made from the site:
  - `id` (uuid, primary key)
  - `service_name` (text, not null) — service title in Ukrainian
  - `service_price` (integer, not null) — price in UAH
  - `master_name` (text, not null) — chosen master's name
  - `date` (text, not null) — booking date (ISO yyyy-mm-dd as chosen in the date picker)
  - `time` (text, not null) — chosen time slot (e.g. "10:30")
  - `payment_method` (text, not null, default 'on_site') — 'on_site' or 'online'
  - `client_name` (text, null) — optional client-provided name
  - `client_phone` (text, null) — optional client-provided phone
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `bookings`.
- Grant INSERT and SELECT to `anon` + `authenticated` (no sign-in on the site; anyone may book).
- Policies allow anon + authenticated to insert and read rows; no updates or deletes for the public.
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name text NOT NULL,
  service_price integer NOT NULL,
  master_name text NOT NULL,
  date text NOT NULL,
  time text NOT NULL,
  payment_method text NOT NULL DEFAULT 'on_site',
  client_name text,
  client_phone text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON bookings TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can read bookings" ON bookings;
CREATE POLICY "Anyone can read bookings"
ON bookings FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can create bookings" ON bookings;
CREATE POLICY "Anyone can create bookings"
ON bookings FOR INSERT
TO anon, authenticated
WITH CHECK (true);