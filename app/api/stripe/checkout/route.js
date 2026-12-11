import { getStripe, ANNUAL_PRICE_CENTS, UNLOCK_PRICE_CENTS, PASS_PRICE_CENTS } from "../../../../lib/stripe";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const stripe = getStripe();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || new URL(req.url).origin;

    // ── Déblocage d'une annonce Pro (1 €) ──────────────────
    if (body.type === "annonce_unlock") {
      const { userId, annonceId, email } = body;
      if (!userId || !annonceId) {
        return NextResponse.json({ error: "Missing userId or annonceId" }, { status: 400 });
      }
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        line_items: [
          {
            price_data: {
              currency: "eur",
              product_data: {
                name: "Annonce Pro — déblocage",
                description: "Annonce débloquée pour ton compte, définitivement.",
              },
              unit_amount: UNLOCK_PRICE_CENTS,
            },
            quantity: 1,
          },
        ],
        metadata: { userId, annonceId, type: "annonce_unlock" },
        success_url: `${appUrl}/app/joueur/annonces?unlocked=${annonceId}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${appUrl}/app/joueur/annonces`,
        customer_email: email || undefined,
      });
      return NextResponse.json({ sessionId: session.id, url: session.url });
    }

    // ── Pass Mercato (9,99 € — illimité jusqu'au 30 juin) ──
    if (body.type === "mercato_pass") {
      const { userId, email } = body;
      if (!userId) {
        return NextResponse.json({ error: "Missing userId" }, { status: 400 });
      }
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        line_items: [
          {
            price_data: {
              currency: "eur",
              product_data: {
                name: "Pass Mercato HandballConnect",
                description: "Toutes les annonces Pro débloquées jusqu'au 30 juin.",
              },
              unit_amount: PASS_PRICE_CENTS,
            },
            quantity: 1,
          },
        ],
        metadata: { userId, type: "mercato_pass" },
        success_url: `${appUrl}/app/joueur/annonces?pass=1&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${appUrl}/app/joueur/annonces`,
        customer_email: email || undefined,
      });
      return NextResponse.json({ sessionId: session.id, url: session.url });
    }

    // ── Abonnement annuel entreprise (existant) ────────────
    const { userId, companyId, email } = body;

    if (!userId || !companyId) {
      return NextResponse.json({ error: "Missing userId or companyId" }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: "Abonnement Annuel HandballConnect Entreprise",
              description: "Accès illimité à la plateforme de recrutement de handballeurs pros pendant 1 an.",
            },
            unit_amount: ANNUAL_PRICE_CENTS,
          },
          quantity: 1,
        },
      ],
      metadata: {
        userId,
        companyId,
        type: "annual_subscription",
      },
      success_url: `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/payment/cancel`,
      customer_email: email || undefined,
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
