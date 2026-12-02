import { supabase } from "./supabase";

/** Publie une annonce d'arrivée. */
export async function publishArrival(playerId, { city, dept, arrivalDate, message }) {
  // Une seule annonce active par joueur : on clôt les précédentes
  await supabase
    .from("arrival_announcements")
    .update({ status: "closed" })
    .eq("player_id", playerId)
    .eq("status", "active");

  const { data, error } = await supabase
    .from("arrival_announcements")
    .insert({
      player_id: playerId,
      city,
      dept: dept || null,
      arrival_date: arrivalDate || null,
      message: message || null,
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** L'annonce active du joueur connecté. */
export async function loadMyArrival(playerId) {
  const { data, error } = await supabase
    .from("arrival_announcements")
    .select("*")
    .eq("player_id", playerId)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

/** Clôt l'annonce active du joueur. */
export async function closeMyArrival(playerId) {
  await supabase
    .from("arrival_announcements")
    .update({ status: "closed" })
    .eq("player_id", playerId)
    .eq("status", "active");
}

/** Arrivées actives dans une zone (dept) — pour les clubs. */
export async function loadArrivalsForRegion(dept) {
  let query = supabase
    .from("arrival_announcements")
    .select("*, player_profiles(position, note, needs_job, needs_housing, job_type, profiles(first_name, last_name))")
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(20);
  if (dept) query = query.eq("dept", dept);
  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/** Abonnement temps réel aux nouvelles arrivées. */
export function subscribeToArrivals(onInsert) {
  const channel = supabase
    .channel("arrivals-feed")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "arrival_announcements" },
      (payload) => onInsert(payload.new)
    )
    .subscribe();
  return () => supabase.removeChannel(channel);
}
