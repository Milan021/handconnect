import { getStripe } from "../../../../lib/stripe";
import { supabase } from "../../../../lib/supabase";
import { NextResponse } from "next/server";

/**
 * Confirme un paiement Stripe (déblocage unitaire 1 € ou Pass Mercato 9,99 €)
 * et enregistre le droit côté Supabase.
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

    const type = session.metadata?.type;
    const userId = session.metadata?.userId;

    if (type === "annonce_unlock") {
      const annonceId = session.metadata.annonceId;
      const { error } = await supabase
        .from("annonce_unlocks")
        .upsert(
          { user_id: userId, annonce_id: annonceId, source: "single" },
          { onConflict: "user_id,annonce_id" }
        );
      if (error) {
        console.error("Unlock insert error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({ ok: true, annonceId });
    }

    if (type === "mercato_pass") {
      // Valide jusqu'au 30 juin 23:59 UTC (ou 60 jours minimum si acheté hors fenêtre)
      const seasonEnd = new Date("2027-06-30T23:59:59Z");
      const minEnd = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000);
      const expiresAt = minEnd > seasonEnd ? minEnd : seasonEnd;

      const { error } = await supabase
        .from("player_passes")
        .upsert(
          {
            user_id: userId,
            pass_type: "mercato",
            starts_at: new Date().toISOString(),
            expires_at: expiresAt.toISOString(),
          },
          { onConflict: "user_id" }
        );
      if (error) {
        console.error("Pass insert error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({ ok: true, pass: true, expiresAt: expiresAt.toISOString() });
    }

    return NextResponse.json({ error: "Invalid session type" }, { status: 400 });
  } catch (err) {
    console.error("Unlock verify error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
