-- ============================================================
-- HandConnectAI — Migration 016
-- Matchs amicaux, tournois de préparation & transport partagé
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- 1) friendly_matches — matchs amicaux cherchant un adversaire
CREATE TABLE IF NOT EXISTS friendly_matches (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  club_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  match_date   DATE NOT NULL,
  city         TEXT NOT NULL,
  venue        TEXT,
  level        TEXT,
  home_away    TEXT NOT NULL DEFAULT 'home' CHECK (home_away IN ('home','away','neutral')),
  notes        TEXT,
  status       TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','confirmed','played','cancelled')),
  opponent_id  UUID REFERENCES profiles(id),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_friendly_matches_club ON friendly_matches(club_id);
CREATE INDEX IF NOT EXISTS idx_friendly_matches_date ON friendly_matches(match_date);

-- 2) tournaments — tournois de préparation
CREATE TABLE IF NOT EXISTS tournaments (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organizer_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  start_date      DATE NOT NULL,
  end_date        DATE,
  city            TEXT NOT NULL,
  venue           TEXT,
  level           TEXT,
  max_teams       INTEGER NOT NULL DEFAULT 8,
  entry_fee       INTEGER NOT NULL DEFAULT 0,   -- frais d'inscription (€)
  referee_fee     INTEGER NOT NULL DEFAULT 0,   -- indemnité arbitre par match (€)
  format          TEXT,                          -- 'poules', 'poules+finale', 'championnat'
  notes           TEXT,
  status          TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','full','closed','played')),
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tournaments_organizer ON tournaments(organizer_id);
CREATE INDEX IF NOT EXISTS idx_tournaments_date ON tournaments(start_date);

-- 3) tournament_teams — équipes inscrites
CREATE TABLE IF NOT EXISTS tournament_teams (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tournament_id  UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  club_id        UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  team_name      TEXT NOT NULL,
  status         TEXT NOT NULL DEFAULT 'registered' CHECK (status IN ('registered','confirmed','withdrawn')),
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (tournament_id, club_id, team_name)
);

-- 4) bus_shares — transport partagé entre clubs
CREATE TABLE IF NOT EXISTS bus_shares (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  tournament_id  UUID REFERENCES tournaments(id) ON DELETE SET NULL,
  match_id       UUID REFERENCES friendly_matches(id) ON DELETE SET NULL,
  travel_date    DATE NOT NULL,
  departure_city TEXT NOT NULL,
  destination    TEXT NOT NULL,
  total_seats    INTEGER NOT NULL,
  seats_taken    INTEGER NOT NULL DEFAULT 0,
  estimated_cost INTEGER,                        -- coût total estimé (€)
  notes          TEXT,
  status         TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','full','closed')),
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bus_shares_date ON bus_shares(travel_date);

-- 5) RLS
ALTER TABLE friendly_matches  ENABLE ROW LEVEL SECURITY;
ALTER TABLE tournaments       ENABLE ROW LEVEL SECURITY;
ALTER TABLE tournament_teams  ENABLE ROW LEVEL SECURITY;
ALTER TABLE bus_shares        ENABLE ROW LEVEL SECURITY;

CREATE POLICY "fm_read" ON friendly_matches FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "fm_write" ON friendly_matches FOR ALL USING (auth.uid() = club_id);

CREATE POLICY "tn_read" ON tournaments FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "tn_write" ON tournaments FOR ALL USING (auth.uid() = organizer_id);

CREATE POLICY "tt_read" ON tournament_teams FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "tt_write" ON tournament_teams FOR ALL USING (auth.uid() = club_id);

CREATE POLICY "bs_read" ON bus_shares FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "bs_write" ON bus_shares FOR ALL USING (auth.uid() = creator_id);

-- 6) Vérification
-- SELECT * FROM tournaments LIMIT 1;