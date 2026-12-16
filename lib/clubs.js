import { supabase } from "./supabase";

/** Club du représentant connecté (owner_id = user.id). */
export async function loadClubByOwner(userId) {
  const { data, error } = await supabase
    .from("clubs")
    .select("*")
    .eq("owner_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

/** Crée la fiche club si absente (comptes club créés avant le Lot 2). */
export async function ensureClub(userId, { name, city, division }) {
  const existing = await loadClubByOwner(userId);
  if (existing) return existing;
  const { data, error } = await supabase
    .from("clubs")
    .insert({
      owner_id: userId,
      name: name || "Mon club",
      short_name: (name || "CLU").slice(0, 3).toUpperCase(),
      city: city || null,
      division: division || null,
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** Met à jour les infos éditables du club (jamais la vérification). */
export async function saveClub(clubId, fields) {
  const { error } = await supabase
    .from("clubs")
    .update({
      name: fields.name,
      short_name: fields.short_name || (fields.name || "").slice(0, 3).toUpperCase(),
      city: fields.city,
      division: fields.division || null,
      motivation: fields.motivation || null,
    })
    .eq("id", clubId);
  if (error) throw error;
}

const BUCKET = "club-verifications";

/** Dépose le justificatif et passe le club en « en vérification ». */
export async function submitVerificationDoc(clubId, file) {
  const path = `${clubId}/${Date.now()}-${file.name.replace(/[^\w.\-]/g, "_")}`;
  const { error: upError } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { upsert: true });
  if (upError) throw upError;

  const { error } = await supabase
    .from("clubs")
    .update({ verification_doc_path: path, verification_status: "pending" })
    .eq("id", clubId);
  if (error) throw error;
  return path;
}

/** URL signée temporaire pour lire le justificatif (admin). */
export async function getVerificationDocUrl(path, expiresIn = 300) {
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(path, expiresIn);
  if (error) throw error;
  return data.signedUrl;
}

/** Admin : liste des clubs en attente de vérification (+ contact propriétaire). */
export async function loadPendingClubs() {
  const { data: clubs, error } = await supabase
    .from("clubs")
    .select("*")
    .eq("verification_status", "pending")
    .order("created_at", { ascending: true });
  if (error) throw error;

  const ownerIds = (clubs || []).map((c) => c.owner_id).filter(Boolean);
  if (ownerIds.length === 0) return clubs || [];

  const { data: owners } = await supabase
    .from("profiles")
    .select("id, first_name, last_name, email")
    .in("id", ownerIds);
  const byId = Object.fromEntries((owners || []).map((p) => [p.id, p]));
  return (clubs || []).map((c) => ({ ...c, owner: byId[c.owner_id] || null }));
}

/** Admin : valide ou rejette un club (motif obligatoire au rejet). */
export async function reviewClub(clubId, { approve, note, adminId }) {
  const { error } = await supabase
    .from("clubs")
    .update({
      verification_status: approve ? "verified" : "rejected",
      verification_note: note || null,
      verified_at: approve ? new Date().toISOString() : null,
      verified_by: approve ? adminId : null,
    })
    .eq("id", clubId);
  if (error) throw error;
}
