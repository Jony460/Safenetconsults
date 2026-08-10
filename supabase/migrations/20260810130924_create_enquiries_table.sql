/*
# Create enquiries table for the SafeNet Consults contact form

1. Purpose
   Stores enquiries submitted through the public "Contact / Enquiries" form on
   the SafeNet Consults website. The site has no sign-in screen, so submissions
   are written by the anon-key frontend.

2. New Tables
   - `enquiries`
     - `id` (uuid, primary key, default gen_random_uuid())
     - `full_name` (text, not null) — submitter's full name
     - `organisation` (text, nullable) — organisation name
     - `email` (text, not null) — business email address
     - `phone` (text, nullable) — phone number
     - `service_required` (text, not null) — selected service from the dropdown
     - `message` (text, nullable) — free-text enquiry message
     - `status` (text, not null, default 'new') — internal tracking status
     - `created_at` (timestamptz, default now()) — submission timestamp

3. Security
   - Enable RLS on `enquiries`.
   - INSERT: allow `anon, authenticated` to create new enquiries (the public
     contact form). A WITH CHECK validates that required fields are non-empty.
   - SELECT/UPDATE/DELETE: no policies — enquiries are private to operators and
     must never be readable or modifiable from the anon-key frontend.

4. Notes
   - The frontend only ever inserts; it never reads, updates, or deletes.
   - An index on `created_at` supports operator-side ordering by recency.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  organisation text,
  email text NOT NULL,
  phone text,
  service_required text NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Public insert policy (the contact form). Validates required fields.
DROP POLICY IF EXISTS "anon_insert_enquiries" ON enquiries;
CREATE POLICY "anon_insert_enquiries"
  ON enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(full_name)) > 0
    AND char_length(trim(email)) > 0
    AND char_length(trim(service_required)) > 0
  );

-- Index for operator-side recency ordering.
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx
  ON enquiries (created_at DESC);
