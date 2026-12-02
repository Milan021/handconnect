-- ============================================================
-- HandConnectAI — Migration 014
-- « Je débarque » : annonces d'arrivée d'un joueur dans une
-- région → visibles par les clubs de la zone (+ Realtime)
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- 1) arrival_announcements
CREATE TABLE IF NOT EXISTS arrival_announcements (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  player_id    UUID NOT NULL REFERENCES player_profiles(id) ON DELETE CASCADE,
  city         TEXT NOT NULL,              -- ville d'arrivée
  dept         TEXT,                       -- département (matching club)
  arrival_date DATE,                       -- NULL = date flexible
  message      TEXT,                       -- mot du joueur ("Je débarque en janvier, cherche club + emploi")
  status       TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','closed')),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_arrivals_player ON arrival_announcements(player_id);
CREATE INDEX IF NOT EXISTS idx_arrivals_dept   ON arrival_announcements(dept);
CREATE INDEX IF NOT EXISTS idx_arrivals_status ON arrival_announcements(status);

-- 2) RLS : le joueur gère la sienne, tout utilisateur connecté lit
ALTER TABLE arrival_announcements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "arrivals_read" ON arrival_announcements
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "arrivals_insert" ON arrival_announcements
  FOR INSERT WITH CHECK (auth.uid() = player_id);

CREATE POLICY "arrivals_update" ON arrival_announcements
  FOR UPDATE USING (auth.uid() = player_id);

CREATE POLICY "arrivals_delete" ON arrival_announcements
  FOR DELETE USING (auth.uid() = player_id);

-- 3) Realtime : les clubs sont notifiés en direct des nouvelles arrivées
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables
                  WHERE pubname='supabase_realtime' AND tablename='arrival_announcements') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE arrival_announcements;
  END IF;
END $$;

-- 4) Vérification
-- SELECT * FROM arrival_announcements LIMIT 1;