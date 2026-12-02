-- ============================================================
-- HandConnectAI — Migration 015
-- Statut administratif du joueur (papiers / visa)
-- Critère décisif pour les clubs amateurs : privilégier les
-- joueurs en règle en France (pas de démarches à faire)
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

ALTER TABLE player_profiles
  ADD COLUMN IF NOT EXISTS work_status TEXT CHECK (work_status IN ('francais_ue','titre_sejour','visa_requis'));

COMMENT ON COLUMN player_profiles.work_status IS
  'francais_ue = Français ou UE (aucune démarche) · titre_sejour = titre de séjour valide (papiers à jour) · visa_requis = visa / démarches à prévoir. Affiché aux clubs.';

-- Les clubs filtrent souvent là-dessus
CREATE INDEX IF NOT EXISTS idx_player_profiles_work_status ON player_profiles(work_status);