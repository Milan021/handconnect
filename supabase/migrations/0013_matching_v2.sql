-- ============================================================
-- HandConnect — Migration 013 (Sprint matching)
-- Annonces transferts V2 + partenaires employeurs + score de
-- compatibilité transparent (poste, niveau, distance, dispos,
-- exigences ↔ avantages, double projet sport+emploi)
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- ───────────────────────────────────────────────────
-- 1) transfer_annonces — les recherches des clubs
-- ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS transfer_annonces (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  club_id           UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title             TEXT NOT NULL,
  position          TEXT NOT NULL CHECK (position IN ('GB','ARG','ARD','DC','ALG','AID','PIV')),
  level             TEXT,                 -- 'Proligue', 'N1', 'N2', …
  city              TEXT,
  dept              TEXT,
  description       TEXT,
  offers_housing    BOOLEAN NOT NULL DEFAULT FALSE,
  housing_type      TEXT,                 -- 'studio','t2','familial'
  salary_min        INTEGER,
  salary_max        INTEGER,
  offers_job        BOOLEAN NOT NULL DEFAULT FALSE,
  job_type          TEXT,                 -- 'logistique','animation','restauration','commerce','teletravail','autre'
  training_evenings TEXT[] NOT NULL DEFAULT '{}',
  weekend_ok        BOOLEAN NOT NULL DEFAULT FALSE,
  status            TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','filled','closed')),
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_transfer_annonces_club     ON transfer_annonces(club_id);
CREATE INDEX IF NOT EXISTS idx_transfer_annonces_position ON transfer_annonces(position);
CREATE INDEX IF NOT EXISTS idx_transfer_annonces_status   ON transfer_annonces(status);

-- ───────────────────────────────────────────────────
-- 2) club_partners — les employeurs partenaires du club
--    (le "double projet" : le club décroche un job pour son joueur)
-- ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS club_partners (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  club_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  job_type     TEXT,
  note         TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_club_partners_club ON club_partners(club_id);

-- ───────────────────────────────────────────────────
-- 3) RLS
-- ───────────────────────────────────────────────────
ALTER TABLE transfer_annonces ENABLE ROW LEVEL SECURITY;
ALTER TABLE club_partners     ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "ta_read"   ON transfer_annonces;
DROP POLICY IF EXISTS "ta_insert" ON transfer_annonces;
DROP POLICY IF EXISTS "ta_update" ON transfer_annonces;
DROP POLICY IF EXISTS "ta_delete" ON transfer_annonces;

CREATE POLICY "ta_read" ON transfer_annonces
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "ta_insert" ON transfer_annonces
  FOR INSERT WITH CHECK (auth.uid() = club_id);

CREATE POLICY "ta_update" ON transfer_annonces
  FOR UPDATE USING (auth.uid() = club_id);

CREATE POLICY "ta_delete" ON transfer_annonces
  FOR DELETE USING (auth.uid() = club_id);

DROP POLICY IF EXISTS "cp_read"  ON club_partners;
DROP POLICY IF EXISTS "cp_write" ON club_partners;

CREATE POLICY "cp_read" ON club_partners
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "cp_write" ON club_partners
  FOR ALL USING (auth.uid() = club_id);

-- ───────────────────────────────────────────────────
-- 4) RPC : match_annonces_for_player
--    Score sur 100 + breakdown JSON (transparence du score)
-- ───────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION match_annonces_for_player(p_player_id UUID, p_max INTEGER DEFAULT 30)
RETURNS TABLE (
  annonce_id UUID,
  title TEXT,
  poste TEXT,
  level TEXT,
  city TEXT,
  description TEXT,
  offers_housing BOOLEAN,
  housing_type TEXT,
  salary_min INTEGER,
  salary_max INTEGER,
  offers_job BOOLEAN,
  job_type TEXT,
  club_id UUID,
  score INTEGER,
  breakdown JSONB
) LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  p RECORD;           -- profil sportif du joueur
  p_city TEXT;
  p_level TEXT;
  a RECORD;           -- annonce courante
  s INTEGER;
  bd JSONB;
  lvl_order TEXT[] := ARRAY['Régional','Pré-Nationale','N3','N2','N1','Proligue','Starligue'];
  pi INTEGER; ai INTEGER;   -- index des niveaux joueur / annonce
  overlap_evenings INTEGER;
  sal RECORD;         -- fourchette joueur
  partner_hit BOOLEAN;
BEGIN
  SELECT pp.position, pp.evenings, pp.weekend_ok,
         pp.needs_housing, pp.salary_expectation, pp.needs_job, pp.job_type,
         pr.city
    INTO p
    FROM player_profiles pp
    JOIN profiles pr ON pr.id = pp.id
   WHERE pp.id = p_player_id;

  IF NOT FOUND THEN
    RETURN;  -- pas de profil sportif → pas de matching
  END IF;

  -- Niveau du joueur = niveau de sa saison en cours (sinon NULL)
  SELECT ce.level INTO p_level
    FROM career_entries ce
   WHERE ce.player_id = p_player_id AND ce.period_end IS NULL
   ORDER BY ce.sort_order DESC LIMIT 1;

  -- Fourchette salariale du joueur
  sal.min := NULL; sal.max := NULL;
  CASE p.salary_expectation
    WHEN '<1500'      THEN sal.min := 0;     sal.max := 1500;
    WHEN '1500-2500'  THEN sal.min := 1500;  sal.max := 2500;
    WHEN '2500-4000'  THEN sal.min := 2500;  sal.max := 4000;
    WHEN '>4000'      THEN sal.min := 4000;  sal.max := 999999;
    ELSE NULL;
  END CASE;

  pi := array_position(lvl_order, p_level);

  FOR a IN
    SELECT ta.*, pr2.city AS club_city
      FROM transfer_annonces ta
      JOIN profiles pr2 ON pr2.id = ta.club_id
     WHERE ta.status = 'open'
       AND ta.position = p.position      -- filtre dur : le poste
  LOOP
    s := 35;  -- poste
    bd := jsonb_build_object('poste', 35);

    -- Niveau (15 / 8)
    ai := array_position(lvl_order, a.level);
    IF pi IS NOT NULL AND ai IS NOT NULL THEN
      IF ai = pi THEN
        s := s + 15; bd := bd || jsonb_build_object('niveau', 15);
      ELSIF abs(ai - pi) = 1 THEN
        s := s + 8;  bd := bd || jsonb_build_object('niveau', 8);
      END IF;
    END IF;

    -- Distance (20 / 10) — V1 sans géo : ville puis département
    IF p.city IS NOT NULL AND a.city IS NOT NULL AND lower(a.city) = lower(p.city) THEN
      s := s + 20; bd := bd || jsonb_build_object('distance', 20);
    ELSIF p.city IS NOT NULL AND a.club_city IS NOT NULL AND lower(a.club_city) = lower(p.city) THEN
      s := s + 20; bd := bd || jsonb_build_object('distance', 20);
    ELSIF p.city IS NOT NULL AND a.dept IS NOT NULL AND p.city ILIKE '%' || a.dept || '%' THEN
      s := s + 10; bd := bd || jsonb_build_object('distance', 10);
    END IF;

    -- Dispos entraînement (jusqu'à 10)
    SELECT count(*) INTO overlap_evenings
      FROM unnest(p.evenings) e WHERE e = ANY(a.training_evenings);
    IF overlap_evenings > 0 THEN
      s := s + LEAST(overlap_evenings, 2) * 5;
      bd := bd || jsonb_build_object('dispos', LEAST(overlap_evenings, 2) * 5);
    END IF;

    -- Week-end (5)
    IF p.weekend_ok AND a.weekend_ok THEN
      s := s + 5; bd := bd || jsonb_build_object('weekend', 5);
    END IF;

    -- Exigences ↔ avantages
    IF p.needs_housing AND a.offers_housing THEN
      s := s + 8; bd := bd || jsonb_build_object('logement', 8);
    END IF;

    IF sal.min IS NOT NULL AND a.salary_min IS NOT NULL AND a.salary_max IS NOT NULL
       AND a.salary_min <= sal.max AND a.salary_max >= sal.min THEN
      s := s + 7; bd := bd || jsonb_build_object('salaire', 7);
    END IF;

    -- Double projet : emploi direct OU partenaire employeur du club
    IF p.needs_job THEN
      partner_hit := FALSE;
      IF a.offers_job AND (p.job_type IS NULL OR a.job_type = p.job_type) THEN
        partner_hit := TRUE;
      ELSIF EXISTS (
        SELECT 1 FROM club_partners cp
         WHERE cp.club_id = a.club_id
           AND (p.job_type IS NULL OR cp.job_type = p.job_type)
      ) THEN
        partner_hit := TRUE;
      END IF;
      IF partner_hit THEN
        s := s + 10; bd := bd || jsonb_build_object('emploi', 10);
      END IF;
    END IF;

    annonce_id := a.id; title := a.title; poste := a.position; level := a.level;
    city := a.city; description := a.description;
    offers_housing := a.offers_housing; housing_type := a.housing_type;
    salary_min := a.salary_min; salary_max := a.salary_max;
    offers_job := a.offers_job; job_type := a.job_type;
    club_id := a.club_id;
    score := s; breakdown := bd;
    RETURN NEXT;
  END LOOP;
END;
$$;

-- ───────────────────────────────────────────────────
-- 5) Vérification
-- ───────────────────────────────────────────────────
-- SELECT * FROM match_annonces_for_player('<uuid-joueur>'::uuid);