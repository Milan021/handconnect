-- ============================================================
-- HandConnect — Migration 021 (Lot 2 : clubs vérifiés + annonces normalisées)
-- - Vérification manuelle des clubs (justificatif + badge)
-- - Annonces : catégorie (Senior/-21/…) + période
-- - Bucket privé club-verifications
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- 1) Colonnes de vérification sur les clubs
ALTER TABLE clubs
  ADD COLUMN IF NOT EXISTS verification_status TEXT NOT NULL DEFAULT 'none'
    CHECK (verification_status IN ('none','pending','verified','rejected')),
  ADD COLUMN IF NOT EXISTS verification_doc_path TEXT,
  ADD COLUMN IF NOT EXISTS verification_note TEXT,
  ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS verified_by UUID;

-- 2) Annonces normalisées : catégorie + période
ALTER TABLE transfer_annonces
  ADD COLUMN IF NOT EXISTS category TEXT,  -- 'Senior','-21','-18','-16','-14','-12','-10'
  ADD COLUMN IF NOT EXISTS period TEXT;    -- 'Immédiat','Septembre 2026',…

-- 3) Bucket privé pour les justificatifs
INSERT INTO storage.buckets (id, name, public)
VALUES ('club-verifications', 'club-verifications', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "cv_upload" ON storage.objects;
CREATE POLICY "cv_upload" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'club-verifications' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "cv_read" ON storage.objects;
CREATE POLICY "cv_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'club-verifications' AND auth.role() = 'authenticated');

-- 4) RLS clubs (défensive — table créée hors migrations)
ALTER TABLE clubs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "clubs_read"   ON clubs;
DROP POLICY IF EXISTS "clubs_insert" ON clubs;
DROP POLICY IF EXISTS "clubs_update" ON clubs;
DROP POLICY IF EXISTS "clubs_delete" ON clubs;

CREATE POLICY "clubs_read" ON clubs
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "clubs_insert" ON clubs
  FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "clubs_update" ON clubs
  FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "clubs_delete" ON clubs
  FOR DELETE USING (auth.uid() = owner_id);

-- 5) Garde : seul un admin peut passer un club 'verified'/'rejected'.
--    Le propriétaire peut seulement déposer un justificatif (status 'pending').
CREATE OR REPLACE FUNCTION clubs_guard_verification()
RETURNS TRIGGER
LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  caller_role TEXT;
BEGIN
  SELECT role INTO caller_role FROM profiles WHERE id = auth.uid();

  IF (NEW.verification_status IS DISTINCT FROM OLD.verification_status
      OR NEW.verified_at    IS DISTINCT FROM OLD.verified_at
      OR NEW.verified_by    IS DISTINCT FROM OLD.verified_by
      OR NEW.verification_note IS DISTINCT FROM OLD.verification_note) THEN

    IF caller_role IS DISTINCT FROM 'admin'
       AND NEW.verification_status NOT IN ('none','pending') THEN
      RAISE EXCEPTION 'Seul un administrateur peut modifier la vérification du club';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_clubs_guard ON clubs;
CREATE TRIGGER trg_clubs_guard
  BEFORE UPDATE ON clubs
  FOR EACH ROW EXECUTE FUNCTION clubs_guard_verification();
