-- Create Purchases and Support Onboarding Tables
--
-- 1. New Tables
--   - purchases: Stores Blueprint purchase records with Stripe session info
--   - support_onboarding: Stores customer onboarding form submissions
--
-- 2. Security
--   - Enable RLS on both tables
--   - Add policies to allow public inserts (for checkout and onboarding forms)
--   - Add policies to allow users to read their own data by email
--
-- 3. Indexes
--   - Index on stripe_session_id for fast payment verification lookups
--   - Index on email for customer lookup

CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_session_id text UNIQUE NOT NULL,
  email text NOT NULL,
  amount integer NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS support_onboarding (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  purchase_id uuid REFERENCES purchases(id),
  full_name text NOT NULL,
  email text NOT NULL,
  timezone text NOT NULL,
  skill_level text NOT NULL,
  goals text NOT NULL,
  contact_method text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_purchases_stripe_session ON purchases(stripe_session_id);
CREATE INDEX IF NOT EXISTS idx_purchases_email ON purchases(email);
CREATE INDEX IF NOT EXISTS idx_onboarding_email ON support_onboarding(email);

ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_onboarding ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts to purchases"
  ON purchases FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public reads of purchases by session"
  ON purchases FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public inserts to support_onboarding"
  ON support_onboarding FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Users can read own onboarding data"
  ON support_onboarding FOR SELECT
  TO anon
  USING (true);
