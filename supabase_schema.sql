-- ============================================================
-- DENTAL CRM v2 — Supabase Schema (CRM completo + IA/bots)
-- Ejecuta en: Supabase Dashboard → SQL Editor → New query
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE interviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- S1: Datos de la clínica
  clinic_name           TEXT,
  interviewee_name      TEXT,
  interviewee_role      TEXT,
  city                  TEXT,
  interview_date        DATE,
  num_doctors           TEXT,
  num_chairs            TEXT,
  years_operating       TEXT,
  specialty_types       TEXT[] DEFAULT '{}',
  patient_channels      TEXT[] DEFAULT '{}',

  -- S2: Comunicación con pacientes
  contact_channels_used       TEXT[] DEFAULT '{}',
  daily_messages              TEXT,
  who_responds                TEXT,
  response_schedule           TEXT,
  after_hours_behavior        TEXT,
  lost_patients_contact       TEXT,
  contact_main_pain           TEXT[] DEFAULT '{}',
  organizes_conversations     TEXT,
  organizes_conversations_how TEXT,

  -- S3: Agenda y citas
  appointment_management    TEXT[] DEFAULT '{}',
  unregistered_appointments TEXT,
  weekly_noshows            TEXT,
  sends_reminders           TEXT,
  reminder_method           TEXT[] DEFAULT '{}',
  reminder_timing           TEXT,
  cancellation_difficulty   INTEGER CHECK (cancellation_difficulty BETWEEN 1 AND 5),
  recurring_patient_share   TEXT,
  recurring_followup_method TEXT,
  in_clinic_booking_process TEXT,

  -- S4: Historial clínico y pacientes
  clinical_record_mgmt        TEXT,
  patient_data_stored         TEXT[] DEFAULT '{}',
  has_patient_database        TEXT,
  total_active_patients       TEXT,
  reactivation_practice       TEXT,
  patient_inactive_threshold  TEXT,
  treatment_plan_tracking     TEXT,

  -- S5: Pagos y finanzas
  payment_methods_accepted TEXT[] DEFAULT '{}',
  payment_tracking         TEXT,
  installment_plans        TEXT,
  debt_followup            TEXT,
  payment_problems         TEXT[] DEFAULT '{}',
  monthly_revenue_range    TEXT,

  -- S6: IA y automatización
  automation_awareness  TEXT,
  would_use_tool        TEXT,
  features_interest     TEXT[] DEFAULT '{}',
  pays_for_software     TEXT,
  software_details      TEXT,
  openness_to_adoption  TEXT,
  adoption_requirements TEXT,
  willingness_to_pay    TEXT,
  decision_maker        TEXT,

  -- S7: Dolores y problemas
  top_3_problems              TEXT,
  lost_patients_communication TEXT,
  lost_patients_frequency     TEXT,
  time_wasting_activity       TEXT,
  commercial_followup         TEXT,
  commercial_followup_how     TEXT,
  tried_software              TEXT,
  tried_software_details      TEXT,
  communication_satisfaction  INTEGER CHECK (communication_satisfaction BETWEEN 1 AND 5),
  ops_satisfaction            INTEGER CHECK (ops_satisfaction BETWEEN 1 AND 5),

  -- S8: Cierre y notas
  pain_level            INTEGER CHECK (pain_level BETWEEN 1 AND 5),
  interest_level        INTEGER CHECK (interest_level BETWEEN 1 AND 5),
  good_potential_client TEXT,
  best_crm_feature      TEXT,
  additional_notes      TEXT,
  accepted_followup     TEXT,
  followup_contact      TEXT,

  -- Metadata
  status     TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ language 'plpgsql';

CREATE TRIGGER update_interviews_updated_at
  BEFORE UPDATE ON interviews
  FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- RLS: solo usuarios autenticados
ALTER TABLE interviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users full access" ON interviews
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Índices
CREATE INDEX idx_interviews_clinic_name ON interviews (clinic_name);
CREATE INDEX idx_interviews_city        ON interviews (city);
CREATE INDEX idx_interviews_status      ON interviews (status);
CREATE INDEX idx_interviews_created_at  ON interviews (created_at DESC);
CREATE INDEX idx_interviews_pain        ON interviews (pain_level);
CREATE INDEX idx_interviews_interest    ON interviews (interest_level);

-- ── MIGRACIÓN si ya tenías la tabla v1 ───────────────────────
-- Descomenta este bloque si ya tienes datos y no quieres perderlos:
/*
ALTER TABLE interviews
  ADD COLUMN IF NOT EXISTS specialty_types            TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS contact_channels_used      TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS lost_patients_contact      TEXT,
  ADD COLUMN IF NOT EXISTS contact_main_pain          TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS recurring_patient_share    TEXT,
  ADD COLUMN IF NOT EXISTS recurring_followup_method  TEXT,
  ADD COLUMN IF NOT EXISTS in_clinic_booking_process  TEXT,
  ADD COLUMN IF NOT EXISTS clinical_record_mgmt       TEXT,
  ADD COLUMN IF NOT EXISTS patient_data_stored        TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS has_patient_database       TEXT,
  ADD COLUMN IF NOT EXISTS total_active_patients      TEXT,
  ADD COLUMN IF NOT EXISTS reactivation_practice      TEXT,
  ADD COLUMN IF NOT EXISTS patient_inactive_threshold TEXT,
  ADD COLUMN IF NOT EXISTS treatment_plan_tracking    TEXT,
  ADD COLUMN IF NOT EXISTS payment_methods_accepted   TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS payment_tracking           TEXT,
  ADD COLUMN IF NOT EXISTS installment_plans          TEXT,
  ADD COLUMN IF NOT EXISTS debt_followup              TEXT,
  ADD COLUMN IF NOT EXISTS payment_problems           TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS monthly_revenue_range      TEXT,
  ADD COLUMN IF NOT EXISTS automation_awareness       TEXT,
  ADD COLUMN IF NOT EXISTS features_interest          TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS ops_satisfaction           INTEGER CHECK (ops_satisfaction BETWEEN 1 AND 5),
  ADD COLUMN IF NOT EXISTS best_crm_feature           TEXT;
*/

-- Verificar
SELECT column_name, data_type FROM information_schema.columns
WHERE table_name = 'interviews' ORDER BY ordinal_position;
