-- ============================================================
-- HandConnect — Migration 019
-- Tarification annonces Pro : 1 € l'annonce, 1ère offre du mois,
-- Pass Mercato 9,99 € (illimité jusqu'au 30 juin)
-- Nécessite la migration 0018 appliquée. À exécuter dans Supabase > SQL Editor
-- ============================================================

-- 1) Origine du déblocage : 'free' (offre mensuelle), 'single' (1 €), 'pass'
ALTER TABLE annonce_unlocks
  ADD COLUMN IF NOT EXISTS source TEXT NOT NULL DEFAULT 'single'
  CHECK (source IN ('free', 'single', 'pass'));

-- 2) Pass joueur (Pass Mercato)
CREATE TABLE IF NOT EXISTS player_passes (
  user_id    UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  pass_type  TEXT NOT NULL DEFAULT 'mercato',
  starts_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE player_passes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "pp_read" ON player_passes;
CREATE POLICY "pp_read" ON player_passes
  FOR SELECT USING (auth.uid() = user_id);

-- Insertion réservée à la route serveur /api/stripe/unlock (MVP)
DROP POLICY IF EXISTS "pp_insert" ON player_passes;
CREATE POLICY "pp_insert" ON player_passes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 3) RPC : claim_free_unlock — 1 annonce Pro offerte par mois calendaire
CREATE OR REPLACE FUNCTION claim_free_unlock(p_user_id UUID, p_annonce_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  used INTEGER;
BEGIN
  IF auth.uid() IS NULL OR auth.uid() <> p_user_id THEN
    RAISE EXCEPTION 'Non autorisé';
  END IF;

  -- Si déjà débloquée, c'est un succès (pas de consommation d'offre)
  IF EXISTS (SELECT 1 FROM annonce_unlocks WHERE user_id = p_user_id AND annonce_id = p_annonce_id) THEN
    RETURN TRUE;
  END IF;

  -- Pass actif : débloque tout sans consommer l'offre mensuelle
  IF EXISTS (
    SELECT 1 FROM player_passes
    WHERE user_id = p_user_id AND expires_at > NOW()
  ) THEN
    INSERT INTO annonce_unlocks (user_id, annonce_id, source)
    VALUES (p_user_id, p_annonce_id, 'pass')
    ON CONFLICT (user_id, annonce_id) DO NOTHING;
    RETURN TRUE;
  END IF;

  SELECT count(*) INTO used
    FROM annonce_unlocks
   WHERE user_id = p_user_id
     AND source = 'free'
     AND created_at >= date_trunc('month', NOW());

  IF used >= 1 THEN
    RETURN FALSE;
  END IF;

  INSERT INTO annonce_unlocks (user_id, annonce_id, source)
  VALUES (p_user_id, p_annonce_id, 'free')
  ON CONFLICT (user_id, annonce_id) DO NOTHING;
  RETURN TRUE;
END;
$$;
