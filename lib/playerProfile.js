import { supabase } from "./supabase";

/** Utilisateur connecté (ou null). */
export async function getSessionUser() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/** Charge le profil sportif + la carrière d'un joueur. */
export async function loadPlayerProfile(userId) {
  const { data: profile, error } = await supabase
    .from("player_profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;

  const { data: career, error: careerError } = await supabase
    .from("career_entries")
    .select("*")
    .eq("player_id", userId)
    .order("sort_order", { ascending: true });
  if (careerError) throw careerError;

  return { profile, career: career || [] };
}

/** Nom affiché du joueur (table profiles). */
export async function loadIdentity(userId) {
  const { data } = await supabase
    .from("profiles")
    .select("first_name, last_name, city")
    .eq("id", userId)
    .maybeSingle();
  return data;
}

/** Sauvegarde le profil sportif + remplace la carrière. */
export async function savePlayerProfile(userId, profile, career) {
  const { error: upsertError } = await supabase.from("player_profiles").upsert({
    id: userId,
    position: profile.position || null,
    foot: profile.foot || null,
    height_cm: profile.height_cm || null,
    status: profile.status || "ouvert",
    strengths: profile.strengths || [],
    improvements: profile.improvements || [],
    evenings: profile.evenings || [],
    weekend_ok: !!profile.weekend_ok,
    video_url: profile.video_url || null,
    needs_housing: !!profile.needs_housing,
    housing_type: profile.needs_housing ? profile.housing_type || null : null,
    salary_expectation: profile.salary_expectation || null,
    needs_job: !!profile.needs_job,
    job_type: profile.needs_job ? profile.job_type || null : null,
    desired_city: profile.desired_city || null,
    desired_region: profile.desired_region || null,
    mobility: profile.mobility || null,
    is_public: profile.is_public !== false,
  });
  if (upsertError) throw upsertError;

  // Ville actuelle : stockée dans profiles (table identité)
  if (profile.current_city !== undefined) {
    const { error: cityError } = await supabase
      .from("profiles")
      .update({ city: profile.current_city || null })
      .eq("id", userId);
    if (cityError) throw cityError;
  }

  // Stratégie simple : remplacement complet de la carrière
  const { error: delError } = await supabase
    .from("career_entries")
    .delete()
    .eq("player_id", userId);
  if (delError) throw delError;

  if (career.length > 0) {
    const rows = career.map((c, i) => ({
      player_id: userId,
      club_name: c.club_name,
      level: c.level || null,
      period_start: c.period_start || null,
      period_end: c.period_end || null,
      matches: c.matches || 0,
      goals: c.goals || 0,
      highlight: c.highlight || null,
      sort_order: i,
    }));
    const { error: insError } = await supabase.from("career_entries").insert(rows);
    if (insError) throw insError;
  }
}

/** % de complétion du profil (affiché sur la carte et l'accueil). */
export function computeCompletion(profile, career, identity) {
  let score = 0;
  if (profile.position) score += 10;
  if (profile.foot) score += 5;
  if (profile.height_cm) score += 5;
  if (profile.status) score += 5;
  if ((profile.strengths || []).length >= 2) score += 15;
  if ((profile.improvements || []).length >= 1) score += 10;
  if ((profile.evenings || []).length >= 1) score += 10;
  if (profile.weekend_ok) score += 5;
  if ((career || []).length >= 1) score += 20;
  if (identity?.city || profile.current_city) score += 5;
  if (profile.desired_city || profile.desired_region) score += 5;
  if (profile.mobility) score += 5;
  if (profile.video_url) score += 5;
  return Math.min(100, score);
}

/** Export RGPD : toutes les données personnelles du joueur en JSON. */
export async function exportPlayerData(userId) {
  const [identity, profileRes, careerRes] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
    supabase.from("player_profiles").select("*").eq("id", userId).maybeSingle(),
    supabase.from("career_entries").select("*").eq("player_id", userId),
  ]);
  return {
    exported_at: new Date().toISOString(),
    identity: identity.data,
    player_profile: profileRes.data,
    career: careerRes.data,
  };
}

/** Demande de suppression : anonymisation immédiate côté base. */
export async function requestAccountDeletion() {
  const { data, error } = await supabase.rpc("request_account_deletion");
  if (error) throw error;
  return !!data;
}
