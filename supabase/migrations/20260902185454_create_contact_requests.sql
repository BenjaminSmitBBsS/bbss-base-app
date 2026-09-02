/*
# Contact requests for the BenBuilds Solutions site

Stores the "Start Vandaag Nog" contact-form submissions from prospective
clients, plus an optional summary of the package they configured in the
calculator.

1. New Tables
   - `contact_requests`
     - `id` (uuid, pk)
     - `name` (text) — the prospect's name
     - `email` (text) — reply-to email address
     - `phone` (text) — phone number
     - `message` (text) — optional wishes/notes
     - `package_summary` (text) — optional snapshot of the calculator selection
     - `created_at` (timestamptz)

2. Security
   - RLS enabled.
   - INSERT allowed for anon + authenticated so the public site can submit the
     form with the anon key.
   - NO select/update/delete policies: submissions contain personal contact
     details and must never be readable through the public anon key.

3. Notes
   1. This is intentionally an insert-only table from the client's perspective;
      the business reads submissions through the Supabase dashboard / a trusted
      server role, never through the browser.
*/

CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL DEFAULT '',
  package_summary text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone_can_submit_contact_request" ON contact_requests;
CREATE POLICY "anyone_can_submit_contact_request" ON contact_requests FOR INSERT
  TO anon, authenticated WITH CHECK (true);
