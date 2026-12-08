-- ============================================================
-- HandConnect — Migration 018
-- Annonces Pro + déblocage payant (5 € = 1 annonce visualisée)
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- 1) Annonces "Pro" : identité du club masquée jusqu'au paiement
ALTER TABLE transfer_annonces
  ADD COLUMN IF NOT EXISTS is_pro BOOLEAN NOT NULL DEFAULT FALSE;

-- 2) Déblocages : quel joueur a payé pour voir quelle annonce (1× par paire)
CREATE TABLE IF NOT EXISTS annonce_unlocks (
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  annonce_id UUID NOT NULL REFERENCES transfer_annonces(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, annonce_id)
);

CREATE INDEX IF NOT EXISTS idx_annonce_unlocks_annonce ON annonce_unlocks(annonce_id);

-- 3) RLS
ALTER TABLE annonce_unlocks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "au_read"   ON annonce_unlocks;
DROP POLICY IF EXISTS "au_insert" ON annonce_unlocks;

CREATE POLICY "au_read" ON annonce_unlocks
  FOR SELECT USING (auth.uid() = user_id);

-- MVP : insertion vérifiée côté serveur (route /api/stripe/unlock après
-- confirmation Stripe). À durcir plus tard avec la clé service + webhook.
CREATE POLICY "au_insert" ON annonce_unlocks
  FOR INSERT WITH CHECK (auth.uid() = user_id);
