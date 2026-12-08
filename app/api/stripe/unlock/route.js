import { getStripe } from "../../../../lib/stripe";
import { supabase } from "../../../../lib/supabase";
import { NextResponse } from "next/server";

/**
 * Confirme un paiement Stripe de type "annonce_unlock" et enregistre
 * le déblocage (user_id, annonce_id) pour que l'annonce Pro devienne
 * lisible pour ce joueur.
 */
export async function POST(req) {
  try {
    const { sessionId } = await req.json();
    if (!sessionId) {
      return NextResponse.json({ error: "Missing sessionId" }, { status: 400 });
    }

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return NextResponse.json({ error: "Payment not completed" }, { status: 402 });
    }
    if (session.metadata?.type !== "annonce_unlock") {
      return NextResponse.json({ error: "Invalid session type" }, { status: 400 });
    }

    const userId = session.metadata.userId;
    const annonceId = session.metadata.annonceId;

    const { error } = await supabase
      .from("annonce_unlocks")
      .upsert({ user_id: userId, annonce_id: annonceId }, { onConflict: "user_id,annonce_id" });

    if (error) {
      // La table n'existe pas encore (migration non appliquée) ou conflit
      console.error("Unlock insert error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, annonceId });
  } catch (err) {
    console.error("Unlock verify error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
