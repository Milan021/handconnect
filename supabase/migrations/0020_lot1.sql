-- ============================================================
-- HandConnect — Migration 020 (Lot 1 : comptes & profils MVP)
-- - Visibilité du profil joueur (public / privé)
-- - Consentements RGPD à l'inscription
-- - Demande de suppression de compte + anonymisation
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- 1) Visibilité de la fiche joueur (défaut : visible)
ALTER TABLE player_profiles
  ADD COLUMN IF NOT EXISTS is_public BOOLEAN NOT NULL DEFAULT TRUE;

COMMENT ON COLUMN player_profiles.is_public IS 'Fiche visible par les clubs connectés (false = exclue des recherches)';

-- 2) Consentements (CGU, confidentialité, opt-in commercial facultatif)
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS consents JSONB NOT NULL DEFAULT '{}'::jsonb;

COMMENT ON COLUMN profiles.consents IS 'Horodatage des consentements : {cgu_at, privacy_at, commercial_at|null}';

-- 3) Journal des suppressions de compte
CREATE TABLE IF NOT EXISTS account_deletions (
  user_id       UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  requested_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  anonymized_at TIMESTAMPTZ
);

ALTER TABLE account_deletions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "ad_read" ON account_deletions;
CREATE POLICY "ad_read" ON account_deletions
  FOR SELECT USING (auth.uid() = user_id);

-- 4) RPC : demande de suppression — anonymise le profil et sa fiche sportive
CREATE OR REPLACE FUNCTION request_account_deletion()
RETURNS BOOLEAN
LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Non autorisé';
  END IF;

  -- Marquer la demande (idempotent)
  INSERT INTO account_deletions (user_id)
  VALUES (auth.uid())
  ON CONFLICT (user_id) DO NOTHING;

  -- Anonymiser la fiche identité
  UPDATE profiles
     SET first_name = 'Compte',
         last_name  = 'supprimé',
         city       = NULL,
         consents   = '{}'::jsonb
   WHERE id = auth.uid();

  -- Anonymiser le profil sportif
  UPDATE player_profiles
     SET position = NULL,
         foot = NULL,
         height_cm = NULL,
         strengths = '{}',
         improvements = '{}',
         evenings = '{}',
         weekend_ok = FALSE,
         video_url = NULL,
         desired_city = NULL,
         desired_region = NULL,
         mobility = NULL,
         is_public = FALSE
   WHERE id = auth.uid();

  -- Effacer le parcours
  DELETE FROM career_entries WHERE player_id = auth.uid();

  UPDATE account_deletions SET anonymized_at = NOW() WHERE user_id = auth.uid();
  RETURN TRUE;
END;
$$;
