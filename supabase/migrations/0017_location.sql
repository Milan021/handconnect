-- ============================================================
-- HandConnect — Migration 017
-- Localisation du joueur : destination souhaitée + mobilité
-- (la ville actuelle est déjà dans profiles.city)
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

ALTER TABLE player_profiles
  ADD COLUMN IF NOT EXISTS desired_city   TEXT,   -- où le joueur veut aller
  ADD COLUMN IF NOT EXISTS desired_region TEXT,   -- région / département visé
  ADD COLUMN IF NOT EXISTS mobility       TEXT CHECK (mobility IN ('local','regional','national','international'));

COMMENT ON COLUMN player_profiles.desired_city IS 'Ville de destination souhaitée (mobilité)';
COMMENT ON COLUMN player_profiles.desired_region IS 'Région / département visé';
COMMENT ON COLUMN player_profiles.mobility IS 'Rayon de mobilité : local, regional, national, international';

CREATE INDEX IF NOT EXISTS idx_player_profiles_desired_city ON player_profiles(desired_city);
