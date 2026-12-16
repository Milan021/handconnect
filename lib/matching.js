import { supabase } from "./supabase";

/** Annonces matchées pour un joueur, triées par score (RPC). */
export async function loadMatchedAnnonces(playerId) {
  const { data, error } = await supabase.rpc("match_annonces_for_player", {
    p_player_id: playerId,
    p_max: 30,
  });
  if (error) throw error;
  return data || [];
}

/**
 * Mêmes annonces + colonne is_pro + état débloqué pour ce joueur.
 * Résilient tant que la migration 0018 n'est pas appliquée
 * (is_pro=false, unlocked=true dans ce cas).
 */
export async function loadAnnoncesWithAccess(playerId) {
  const matched = await loadMatchedAnnonces(playerId);
  if (!matched.length) return matched;

  const ids = matched.map((a) => a.annonce_id);

  let proById = {};
  try {
    const { data } = await supabase
      .from("transfer_annonces")
      .select("id, is_pro")
      .in("id", ids);
    (data || []).forEach((r) => {
      proById[r.id] = !!r.is_pro;
    });
  } catch (e) {
    console.warn("is_pro indisponible (migration 0018 ?)", e?.message);
  }

  let unlockedIds = new Set();
  let freeUsedThisMonth = 0;
  try {
    const { data } = await supabase
      .from("annonce_unlocks")
      .select("annonce_id, source, created_at")
      .eq("user_id", playerId);
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    (data || []).forEach((r) => {
      unlockedIds.add(r.annonce_id);
      if (r.source === "free" && new Date(r.created_at) >= monthStart) freeUsedThisMonth += 1;
    });
  } catch (e) {
    console.warn("annonce_unlocks indisponible (migration 0018 ?)", e?.message);
  }

  let hasPass = false;
  let passExpiresAt = null;
  try {
    const { data: pass } = await supabase
      .from("player_passes")
      .select("expires_at")
      .eq("user_id", playerId)
      .gt("expires_at", new Date().toISOString())
      .maybeSingle();
    if (pass) {
      hasPass = true;
      passExpiresAt = pass.expires_at;
    }
  } catch (e) {
    console.warn("player_passes indisponible (migration 0019 ?)", e?.message);
  }

  // Statut "vérifié" des clubs auteurs des annonces
  const clubIds = [...new Set(matched.map((a) => a.club_id).filter(Boolean))];
  let verifiedByClub = {};
  try {
    const { data: clubs } = await supabase
      .from("clubs")
      .select("id, verification_status")
      .in("id", clubIds.length ? clubIds : ["00000000-0000-0000-0000-000000000000"]);
    (clubs || []).forEach((c) => {
      verifiedByClub[c.id] = c.verification_status === "verified";
    });
  } catch (e) {
    console.warn("statut vérification clubs indisponible (migration 0021 ?)", e?.message);
  }

  const freeAvailable = !hasPass && freeUsedThisMonth === 0;

  return {
    annonces: matched.map((a) => ({
      ...a,
      is_pro: !!proById[a.annonce_id],
      unlocked: !proById[a.annonce_id] || hasPass || unlockedIds.has(a.annonce_id),
      club_verified: !!verifiedByClub[a.club_id],
      category: a.category || null,
      period: a.period || null,
    })),
    hasPass,
    passExpiresAt,
    freeAvailable,
  };
}

/** Consomme l'offre mensuelle gratuite (ou débloque via le Pass actif). */
export async function claimFreeUnlock(playerId, annonceId) {
  const { data, error } = await supabase.rpc("claim_free_unlock", {
    p_user_id: playerId,
    p_annonce_id: annonceId,
  });
  if (error) throw error;
  return !!data;
}

/** Toutes les annonces ouvertes. */
export async function loadOpenAnnonces() {
  const { data, error } = await supabase
    .from("transfer_annonces")
    .select("*")
    .eq("status", "open")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

/** Annonces d'un club. */
export async function loadClubAnnonces(clubId) {
  const { data, error } = await supabase
    .from("transfer_annonces")
    .select("*")
    .eq("club_id", clubId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

/** Publie une annonce pour un club. */
export async function publishAnnonce(clubId, form) {
  const { data, error } = await supabase
    .from("transfer_annonces")
    .insert({
      club_id: clubId,
      title: form.title,
      position: form.position,
      level: form.level || null,
      city: form.city || null,
      dept: form.dept || null,
      description: form.description || null,
      offers_housing: !!form.offers_housing,
      housing_type: form.offers_housing ? form.housing_type || null : null,
      salary_min: form.salary_min ? parseInt(form.salary_min) : null,
      salary_max: form.salary_max ? parseInt(form.salary_max) : null,
      offers_job: !!form.offers_job,
      job_type: form.offers_job ? form.job_type || null : null,
      training_evenings: form.training_evenings || [],
      weekend_ok: !!form.weekend_ok,
      is_pro: !!form.is_pro,
      category: form.category || null,
      period: form.period || null,
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** Libellés du breakdown de score (transparence). */
export const BREAKDOWN_LABELS = {
  poste: "Poste exact",
  niveau: "Niveau",
  distance: "Distance",
  dispos: "Soirs compatibles",
  weekend: "Week-ends",
  logement: "Logement",
  salaire: "Salaire",
  emploi: "Emploi (double projet)",
};

/** Chips d'avantages d'une annonce. */
export function annoncePerks(a) {
  const perks = [];
  if (a.offers_housing) perks.push({ label: "Logement", tone: "green" });
  if (a.salary_min) perks.push({ label: `Salaire ${a.salary_min}–${a.salary_max} €`, tone: "cyan" });
  if (a.offers_job) perks.push({ label: "Emploi possible", tone: "green" });
  if (a.weekend_ok) perks.push({ label: "Week-ends OK", tone: "cyan" });
  return perks;
}
