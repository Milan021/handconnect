-- ============================================================
-- HandConnect — Migration 012 (Phase B / V2)
-- Profil sportif joueur (transferts) + carrière
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- ───────────────────────────────────────────────────
-- 1) player_profiles — données sportives V2 (1:1 avec profiles)
-- ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS player_profiles (
  id            UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  position      TEXT CHECK (position IN ('GB','ARG','ARD','DC','ALG','AID','PIV')),
  foot          TEXT CHECK (foot IN ('droitier','gaucher')),
  height_cm     INTEGER CHECK (height_cm IS NULL OR (height_cm BETWEEN 140 AND 230)),
  status        TEXT DEFAULT 'ouvert' CHECK (status IN ('ouvert','en_observation','sous_contrat','fin_de_contrat')),
  note          INTEGER CHECK (note IS NULL OR (note BETWEEN 0 AND 99)),
  strengths     TEXT[] NOT NULL DEFAULT '{}',
  improvements  TEXT[] NOT NULL DEFAULT '{}',
  evenings      TEXT[] NOT NULL DEFAULT '{}',   -- ex: {'mardi','jeudi'}
  weekend_ok    BOOLEAN NOT NULL DEFAULT FALSE,
  video_url     TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE player_profiles IS 'Profil sportif V2 du joueur (transferts) — 1:1 avec profiles. Rempli par le joueur, lu par les clubs.';
COMMENT ON COLUMN player_profiles.note IS 'Note générale /99 — calculée plus tard (stats importées), modifiable manuellement en attendant.';

-- ───────────────────────────────────────────────────
-- 1b) Exigences du joueur (logement, salaire, emploi)
--     → permet le matching offre ↔ attentes
-- ───────────────────────────────────────────────────
ALTER TABLE player_profiles
  ADD COLUMN IF NOT EXISTS needs_housing     BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS housing_type      TEXT CHECK (housing_type IN ('studio','t2','familial')),
  ADD COLUMN IF NOT EXISTS salary_expectation TEXT CHECK (salary_expectation IN ('<1500','1500-2500','2500-4000','>4000')),
  ADD COLUMN IF NOT EXISTS needs_job         BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS job_type          TEXT CHECK (job_type IN ('logistique','animation','restauration','commerce','teletravail','autre')),
  ADD COLUMN IF NOT EXISTS job_compatible_training BOOLEAN NOT NULL DEFAULT TRUE;

COMMENT ON COLUMN player_profiles.needs_housing IS 'Le joueur a besoin d''un logement fourni par le club';
COMMENT ON COLUMN player_profiles.salary_expectation IS 'Prétention salariale mensuelle (fourchette)';
COMMENT ON COLUMN player_profiles.needs_job IS 'Le joueur cherche un emploi à côté du handball';
COMMENT ON COLUMN player_profiles.job_type IS 'Type d''emploi recherché';
COMMENT ON COLUMN player_profiles.job_compatible_training IS 'L''emploi doit être compatible avec les entraînements';

-- ───────────────────────────────────────────────────
-- 2) career_entries — parcours du joueur (club par club)
-- ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS career_entries (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  player_id     UUID NOT NULL REFERENCES player_profiles(id) ON DELETE CASCADE,
  club_name     TEXT NOT NULL,
  level         TEXT,                    -- ex: 'Proligue', 'N1', 'Régional'
  period_start  INTEGER,                 -- année de début (ex: 2021)
  period_end    INTEGER,                 -- NULL = saison en cours
  matches       INTEGER DEFAULT 0,
  goals         INTEGER DEFAULT 0,
  highlight     TEXT,                    -- ex: '2× champion départemental'
  sort_order    INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_career_entries_player ON career_entries(player_id);

-- ───────────────────────────────────────────────────
-- 3) RLS — lecture pour tout utilisateur connecté (les clubs
--    doivent voir les joueurs), écriture réservée au joueur
-- ───────────────────────────────────────────────────
ALTER TABLE player_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_entries  ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "player_profiles_read"   ON player_profiles;
DROP POLICY IF EXISTS "player_profiles_insert" ON player_profiles;
DROP POLICY IF EXISTS "player_profiles_update" ON player_profiles;

CREATE POLICY "player_profiles_read" ON player_profiles
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "player_profiles_insert" ON player_profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "player_profiles_update" ON player_profiles
  FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "career_read"   ON career_entries;
DROP POLICY IF EXISTS "career_insert" ON career_entries;
DROP POLICY IF EXISTS "career_update" ON career_entries;
DROP POLICY IF EXISTS "career_delete" ON career_entries;

CREATE POLICY "career_read" ON career_entries
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "career_insert" ON career_entries
  FOR INSERT WITH CHECK (auth.uid() = player_id);

CREATE POLICY "career_update" ON career_entries
  FOR UPDATE USING (auth.uid() = player_id);

CREATE POLICY "career_delete" ON career_entries
  FOR DELETE USING (auth.uid() = player_id);

-- ───────────────────────────────────────────────────
-- 4) Trigger updated_at sur player_profiles
-- ───────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION touch_player_profile() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_touch_player_profile ON player_profiles;
CREATE TRIGGER trg_touch_player_profile
  BEFORE UPDATE ON player_profiles
  FOR EACH ROW EXECUTE FUNCTION touch_player_profile();

-- ───────────────────────────────────────────────────
-- 5) Vérification (à lancer après)
-- ───────────────────────────────────────────────────
-- SELECT * FROM player_profiles LIMIT 1;
-- SELECT * FROM career_entries LIMIT 1;