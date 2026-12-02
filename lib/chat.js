import { supabase } from "./supabase";

/** Conversations de l'utilisateur + profil de l'autre participant + non-lus. */
export async function loadConversations(userId) {
  const { data: convs, error } = await supabase
    .from("conversations")
    .select("*")
    .or(`participant_a.eq.${userId},participant_b.eq.${userId}`)
    .order("last_message_at", { ascending: false });
  if (error) throw error;
  if (!convs || convs.length === 0) return [];

  const otherIds = convs.map((c) =>
    c.participant_a === userId ? c.participant_b : c.participant_a
  );

  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, first_name, last_name, user_type")
    .in("id", otherIds);

  const { data: unread } = await supabase
    .from("messages")
    .select("conversation_id")
    .in("conversation_id", convs.map((c) => c.id))
    .is("read_at", null)
    .neq("sender_id", userId);

  const unreadByConv = {};
  (unread || []).forEach((m) => {
    unreadByConv[m.conversation_id] = (unreadByConv[m.conversation_id] || 0) + 1;
  });

  // Aperçu : dernier message de chaque conversation
  const { data: recent } = await supabase
    .from("messages")
    .select("conversation_id, body, created_at")
    .in("conversation_id", convs.map((c) => c.id))
    .order("created_at", { ascending: false });
  const lastByConv = {};
  (recent || []).forEach((m) => {
    if (!lastByConv[m.conversation_id]) lastByConv[m.conversation_id] = m.body;
  });

  const profileById = {};
  (profiles || []).forEach((p) => {
    profileById[p.id] = p;
  });

  return convs.map((c) => {
    const otherId = c.participant_a === userId ? c.participant_b : c.participant_a;
    const p = profileById[otherId] || {};
    return {
      id: c.id,
      otherId,
      name:
        [p.first_name, p.last_name].filter(Boolean).join(" ") ||
        "Contact HandballConnect",
      userType: p.user_type || "",
      lastMessage: lastByConv[c.id] || "Nouvelle conversation",
      lastMessageAt: c.last_message_at,
      unread: unreadByConv[c.id] || 0,
    };
  });
}

/** Charge une conversation (avec l'autre participant). */
export async function loadConversation(conversationId, userId) {
  const { data: conv, error } = await supabase
    .from("conversations")
    .select("*")
    .eq("id", conversationId)
    .single();
  if (error) throw error;

  const otherId = conv.participant_a === userId ? conv.participant_b : conv.participant_a;
  const { data: p } = await supabase
    .from("profiles")
    .select("id, first_name, last_name, user_type")
    .eq("id", otherId)
    .maybeSingle();

  return {
    id: conv.id,
    otherId,
    name: [p?.first_name, p?.last_name].filter(Boolean).join(" ") || "Contact",
    userType: p?.user_type || "",
  };
}

/** Messages d'une conversation (ordre chronologique). */
export async function loadMessages(conversationId) {
  const { data, error } = await supabase
    .from("messages")
    .select("id, sender_id, body, read_at, created_at")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data || [];
}

/** Envoie un message. */
export async function sendMessage(conversationId, senderId, body) {
  const { error } = await supabase.from("messages").insert({
    conversation_id: conversationId,
    sender_id: senderId,
    body: body.trim(),
  });
  if (error) throw error;
}

/** Marque comme lus les messages reçus. */
export async function markAsRead(conversationId, userId) {
  await supabase
    .from("messages")
    .update({ read_at: new Date().toISOString() })
    .eq("conversation_id", conversationId)
    .is("read_at", null)
    .neq("sender_id", userId);
}

/** Abonnement temps réel aux nouveaux messages d'une conversation. */
export function subscribeToMessages(conversationId, onInsert) {
  const channel = supabase
    .channel(`conv-${conversationId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `conversation_id=eq.${conversationId}`,
      },
      (payload) => onInsert(payload.new)
    )
    .subscribe();
  return () => {
    supabase.removeChannel(channel);
  };
}

/** Format relatif court : "12 min", "3 h", "hier", "12/05". */
export function formatRelative(iso) {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return "à l'instant";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} h`;
  const d = Math.floor(h / 24);
  if (d === 1) return "hier";
  if (d < 7) return `${d} j`;
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

/** Heure courte pour les bulles : "09:47". */
export function formatHour(iso) {
  return new Date(iso).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
