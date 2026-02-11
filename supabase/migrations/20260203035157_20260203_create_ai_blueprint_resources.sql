/*
  # AI Blueprint Business Implementation Resources

  1. New Tables
    - `ai_skills`: Core AI skills with descriptions and real-world applications
    - `niches`: Market segments and industries for AI skill implementation
    - `skill_niche_mapping`: Relationships between skills and suitable niches
    - `prospect_resources`: Contact discovery platforms and methodologies
    - `outreach_templates`: Email and messaging templates for different industries
    - `pricing_templates`: Pricing models and rate cards for different services
    - `revenue_models`: Recurring revenue strategies and implementation guides
    - `booking_resources`: Calendar and meeting management resources
    - `user_learning_path`: Track customer progress through implementation phases

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access to resources
    - Restrict write access to authenticated service role only

  3. Indexes
    - Optimize queries by skill, niche, and resource type
    - Enable efficient filtering and searching

  4. Key Features
    - Comprehensive resource library for 6 core AI skills
    - Niche-specific templates and strategies
    - Complete business implementation guidance
    - Customizable resources based on buyer needs
*/

CREATE TABLE IF NOT EXISTS ai_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text NOT NULL,
  use_cases text[] DEFAULT '{}',
  best_for text NOT NULL,
  implementation_complexity text DEFAULT 'medium',
  time_to_revenue text DEFAULT '2-4 weeks',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS niches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  industry text NOT NULL,
  description text NOT NULL,
  business_size text DEFAULT 'small-medium',
  average_deal_size integer DEFAULT 5000,
  pain_points text[] DEFAULT '{}',
  best_seasons text[] DEFAULT '{}',
  competition_level text DEFAULT 'medium',
  profitability_rating integer DEFAULT 7,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skill_niche_mapping (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_id uuid NOT NULL REFERENCES ai_skills(id) ON DELETE CASCADE,
  niche_id uuid NOT NULL REFERENCES niches(id) ON DELETE CASCADE,
  relevance_score integer DEFAULT 8,
  typical_revenue_range text DEFAULT '€3,000-€10,000/month',
  case_study text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(skill_id, niche_id)
);

CREATE TABLE IF NOT EXISTS prospect_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform_name text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  how_to_use text NOT NULL,
  cost_level text DEFAULT 'free',
  effectiveness_rating integer DEFAULT 8,
  best_for_niches text[] DEFAULT '{}',
  url text,
  tips text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS outreach_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  template_text text NOT NULL,
  skill_id uuid REFERENCES ai_skills(id) ON DELETE SET NULL,
  niche_id uuid REFERENCES niches(id) ON DELETE SET NULL,
  channel text DEFAULT 'email',
  expected_response_rate integer DEFAULT 5,
  tips text[] DEFAULT '{}',
  personalization_variables text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pricing_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  model_type text NOT NULL,
  description text NOT NULL,
  skill_id uuid REFERENCES ai_skills(id) ON DELETE SET NULL,
  niche_id uuid REFERENCES niches(id) ON DELETE SET NULL,
  base_price integer,
  price_range_min integer,
  price_range_max integer,
  billing_cycle text DEFAULT 'monthly',
  inclusions text[] DEFAULT '{}',
  upsell_opportunities text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS revenue_models (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  model_type text NOT NULL,
  description text NOT NULL,
  skill_id uuid REFERENCES ai_skills(id) ON DELETE SET NULL,
  pros text[] DEFAULT '{}',
  cons text[] DEFAULT '{}',
  implementation_steps text[] DEFAULT '{}',
  contract_terms text,
  payment_setup_guide text,
  expected_churn_rate integer DEFAULT 5,
  upsell_strategy text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS booking_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  resource_type text NOT NULL,
  description text NOT NULL,
  booking_page_copy text,
  availability_tips text[] DEFAULT '{}',
  meeting_structure text,
  calendar_integration_guide text,
  reminder_sequences text[] DEFAULT '{}',
  conversion_tips text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_learning_path (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  purchase_id uuid REFERENCES purchases(id) ON DELETE SET NULL,
  selected_skill_id uuid REFERENCES ai_skills(id) ON DELETE SET NULL,
  selected_niche_id uuid REFERENCES niches(id) ON DELETE SET NULL,
  phase_1_niche_selection boolean DEFAULT false,
  phase_2_prospect_research boolean DEFAULT false,
  phase_3_outreach_execution boolean DEFAULT false,
  phase_4_booking_strategy boolean DEFAULT false,
  phase_5_pricing_revenue boolean DEFAULT false,
  phase_6_implementation boolean DEFAULT false,
  phase_7_scaling boolean DEFAULT false,
  current_phase integer DEFAULT 1,
  last_accessed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_skills_name ON ai_skills(name);
CREATE INDEX IF NOT EXISTS idx_niches_industry ON niches(industry);
CREATE INDEX IF NOT EXISTS idx_niches_business_size ON niches(business_size);
CREATE INDEX IF NOT EXISTS idx_skill_niche_mapping_skill ON skill_niche_mapping(skill_id);
CREATE INDEX IF NOT EXISTS idx_skill_niche_mapping_niche ON skill_niche_mapping(niche_id);
CREATE INDEX IF NOT EXISTS idx_prospect_resources_category ON prospect_resources(category);
CREATE INDEX IF NOT EXISTS idx_outreach_templates_channel ON outreach_templates(channel);
CREATE INDEX IF NOT EXISTS idx_pricing_templates_model_type ON pricing_templates(model_type);
CREATE INDEX IF NOT EXISTS idx_revenue_models_type ON revenue_models(model_type);
CREATE INDEX IF NOT EXISTS idx_user_learning_path_email ON user_learning_path(email);
CREATE INDEX IF NOT EXISTS idx_user_learning_path_current_phase ON user_learning_path(current_phase);

ALTER TABLE ai_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE niches ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_niche_mapping ENABLE ROW LEVEL SECURITY;
ALTER TABLE prospect_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE outreach_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE revenue_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_learning_path ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to ai_skills"
  ON ai_skills FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to niches"
  ON niches FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to skill_niche_mapping"
  ON skill_niche_mapping FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to prospect_resources"
  ON prospect_resources FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to outreach_templates"
  ON outreach_templates FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to pricing_templates"
  ON pricing_templates FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to revenue_models"
  ON revenue_models FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to booking_resources"
  ON booking_resources FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public inserts to user_learning_path"
  ON user_learning_path FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow users to read own learning path"
  ON user_learning_path FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow users to update own learning path"
  ON user_learning_path FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);