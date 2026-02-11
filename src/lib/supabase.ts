import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Purchase = {
  id: string;
  stripe_session_id: string;
  email: string;
  amount: number;
  status: string;
  created_at: string;
};

export type SupportOnboarding = {
  id: string;
  purchase_id: string | null;
  full_name: string;
  email: string;
  timezone: string;
  skill_level: string;
  goals: string;
  contact_method: string;
  created_at: string;
};

export type AISkill = {
  id: string;
  name: string;
  description: string;
  use_cases: string[];
  best_for: string;
  implementation_complexity: string;
  time_to_revenue: string;
  created_at: string;
  updated_at: string;
};

export type Niche = {
  id: string;
  name: string;
  industry: string;
  description: string;
  business_size: string;
  average_deal_size: number;
  pain_points: string[];
  best_seasons: string[];
  competition_level: string;
  profitability_rating: number;
  created_at: string;
  updated_at: string;
};

export type OutreachTemplate = {
  id: string;
  title: string;
  category: string;
  template_text: string;
  skill_id: string | null;
  niche_id: string | null;
  channel: string;
  expected_response_rate: number;
  tips: string[];
  personalization_variables: string[];
  created_at: string;
  updated_at: string;
};

export type PricingTemplate = {
  id: string;
  title: string;
  model_type: string;
  description: string;
  skill_id: string | null;
  niche_id: string | null;
  base_price: number | null;
  price_range_min: number | null;
  price_range_max: number | null;
  billing_cycle: string;
  inclusions: string[];
  upsell_opportunities: string[];
  created_at: string;
  updated_at: string;
};

export type RevenueModel = {
  id: string;
  title: string;
  model_type: string;
  description: string;
  skill_id: string | null;
  pros: string[];
  cons: string[];
  implementation_steps: string[];
  contract_terms: string | null;
  payment_setup_guide: string | null;
  expected_churn_rate: number;
  upsell_strategy: string | null;
  created_at: string;
  updated_at: string;
};

export type ProspectResource = {
  id: string;
  platform_name: string;
  category: string;
  description: string;
  how_to_use: string;
  cost_level: string;
  effectiveness_rating: number;
  best_for_niches: string[];
  url: string | null;
  tips: string[];
  created_at: string;
  updated_at: string;
};

export type UserLearningPath = {
  id: string;
  email: string;
  purchase_id: string | null;
  selected_skill_id: string | null;
  selected_niche_id: string | null;
  phase_1_niche_selection: boolean;
  phase_2_prospect_research: boolean;
  phase_3_outreach_execution: boolean;
  phase_4_booking_strategy: boolean;
  phase_5_pricing_revenue: boolean;
  phase_6_implementation: boolean;
  phase_7_scaling: boolean;
  current_phase: number;
  last_accessed_at: string;
  created_at: string;
  updated_at: string;
};
