"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Chip, Pill, Card, Avatar, Eyebrow } from "@/components/demo/ui";
import { CompatRing } from "@/components/demo/CompatRing";
import { annoncesPlaces, annonceEmploi, type AvatarTone } from "@/lib/demo/data";
import { getSessionUser } from "@/lib/playerProfile";
import { loadAnnoncesWithAccess, claimFreeUnlock, annoncePerks, BREAKDOWN_LABELS } from "@/lib/matching";

const POSITIONS = ["GB", "ARD", "ARG", "DC", "AID", "ALG", "Pivot"];

const tones: AvatarTone[] = ["blue", "cyan", "orange", "green", "gold"];

type MatchedAnnonce = {
  annonce_id: string;
  title: string;
  poste: string;
  level: string | null;
  city: string | null;
  description: string | null;
  offers_housing: boolean;
  housing_type: string | null;
  salary_min: number | null;
  salary_max: number | null;
  offers_job: boolean;
  job_type: string | null;
  club_id: string;
  score: number;
  breakdown: Record<string, number>;
  is_pro: boolean;
  unlocked: boolean;
  club_verified: boolean;
  category: string | null;
  period: string | null;
};

function ringColorFor(score: number) {
  if (score >= 80) return "#0E9BB8";
  if (score >= 60) return "#2E6BF0";
  return "#B8892B";
}

export function AnnoncesScreen() {
  const [mode, setMode] = useState("loading"); // loading | demo | real
  const [matched, setMatched] = useState<MatchedAnnonce[]>([]);
  const [openBreakdown, setOpenBreakdown] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [unlocking, setUnlocking] = useState<string | null>(null);
  const [hasPass, setHasPass] = useState(false);
  const [passExpiresAt, setPassExpiresAt] = useState<string | null>(null);
  const [freeAvailable, setFreeAvailable] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  const load = async (uid: string) => {
    try {
      const res = await loadAnnoncesWithAccess(uid);
      setMatched(res.annonces);
      setHasPass(res.hasPass);
      setPassExpiresAt(res.passExpiresAt);
      setFreeAvailable(res.freeAvailable);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    (async () => {
      const u = await getSessionUser();
      if (!u) {
        setMode("demo");
        return;
      }
      setUser(u);
      await load(u.id);
      setMode("real");
    })();
  }, []);

  // Retour de Stripe : on confirme le paiement puis on recharge
  useEffect(() => {
    if (mode !== "real") return;
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    if (!sessionId) return;
    (async () => {
      try {
        const res = await fetch("/api/stripe/unlock", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        });
        const data = await res.json();
        if (res.ok) {
          showToast(data.pass ? "✓ Pass Mercato activé — toutes les annonces Pro sont débloquées !" : "✓ Annonce débloquée — bonne discussion !");
          if (user) await load(user.id);
        } else {
          showToast(`❌ ${data.error || "Erreur de confirmation du paiement"}`);
        }
      } catch (e) {
        console.error(e);
        showToast("❌ Erreur de confirmation du paiement");
      }
      window.history.replaceState({}, "", window.location.pathname);
    })();
  }, [mode]);

  const pay = async (type: "annonce_unlock" | "mercato_pass", annonceId?: string) => {
    if (!user || unlocking) return;
    setUnlocking(annonceId || "pass");
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          userId: user.id,
          annonceId,
          email: user.email,
        }),
      });
      const data = await res.json();
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      showToast(`❌ ${data.error || "Erreur Stripe"}`);
    } catch (e) {
      console.error(e);
      showToast("❌ Erreur de paiement");
    }
    setUnlocking(null);
  };

  const claimFree = async (annonceId: string) => {
    if (!user || unlocking) return;
    setUnlocking(annonceId);
    try {
      const ok = await claimFreeUnlock(user.id, annonceId);
      if (ok) {
        showToast("✓ Annonce offerte du mois débloquée !");
      } else {
        showToast("Ton offre mensuelle a déjà été utilisée.");
      }
      await load(user.id);
    } catch (e: any) {
      console.error(e);
      showToast(`❌ ${e?.message || "Erreur lors du déblocage"}`);
    }
    setUnlocking(null);
  };

  if (mode === "real") {
    return (
      <RealAnnonces
        matched={matched}
        openBreakdown={openBreakdown}
        setOpenBreakdown={setOpenBreakdown}
        onPay={pay}
        onClaimFree={claimFree}
        unlocking={unlocking}
        hasPass={hasPass}
        passExpiresAt={passExpiresAt}
        freeAvailable={freeAvailable}
        toast={toast}
      />
    );
  }

  return <DemoAnnonces loading={mode === "loading"} />;
}

/* ── Mode réel : matching Supabase ──────────────────────── */
function RealAnnonces({
  matched,
  openBreakdown,
  setOpenBreakdown,
  onPay,
  onClaimFree,
  unlocking,
  hasPass,
  passExpiresAt,
  freeAvailable,
  toast,
}: {
  matched: MatchedAnnonce[];
  openBreakdown: string | null;
  setOpenBreakdown: (id: string | null) => void;
  onPay: (type: "annonce_unlock" | "mercato_pass", annonceId?: string) => void;
  onClaimFree: (annonceId: string) => void;
  unlocking: string | null;
  hasPass: boolean;
  passExpiresAt: string | null;
  freeAvailable: boolean;
  toast: string | null;
}) {
  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Annonces</h1>
        <Link href="/app/club/publier">
          <Pill on className="rounded-xl">+ Publier</Pill>
        </Link>
      </div>

      <p className="mt-1 px-1 text-[12px] text-v2-muted">
        Triées par compatibilité avec ton profil — touche un score pour le détail.
      </p>

      {hasPass ? (
        <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-v2-green/30 bg-v2-green/[0.08] px-3.5 py-2.5">
          <span className="text-base">🎟️</span>
          <p className="text-[12px] leading-snug text-v2-green">
            <b>Pass Mercato actif</b>
            {passExpiresAt
              ? ` jusqu'au ${new Date(passExpiresAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}`
              : ""}{" "}
            — toutes les annonces Pro sont débloquées.
          </p>
        </div>
      ) : (
        <div
          className="mt-3 flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3"
          style={{ borderColor: "rgba(184,137,43,.35)", background: "linear-gradient(120deg,rgba(242,193,78,.12),rgba(242,193,78,.03))" }}
        >
          <div className="min-w-0">
            <p className="text-[12.5px] font-extrabold">🎟️ Pass Mercato — 9,99 €</p>
            <p className="text-[11px] text-v2-muted">Toutes les annonces Pro jusqu'au 30 juin, sans limite.</p>
          </div>
          <button
            type="button"
            onClick={() => onPay("mercato_pass")}
            disabled={unlocking === "pass"}
            className="flex-none rounded-xl border border-v2-line bg-v2-field px-3 py-2 text-[11.5px] font-extrabold text-v2-text transition-colors hover:border-v2-cyan/40 disabled:opacity-50"
          >
            {unlocking === "pass" ? "…" : "Activer →"}
          </button>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-3">
        {matched.length === 0 && (
          <Card className="py-8 text-center">
            <p className="text-[13.5px] font-semibold">Aucune annonce à ton poste pour l'instant</p>
            <p className="mt-1 text-[12px] leading-relaxed text-v2-muted">
              Complète ton profil (poste, niveau, ville, exigences) pour améliorer ton matching —
              et active les alertes pour être notifié dès qu'un club publie.
            </p>
            <Link
              href="/app/joueur/profil"
              className="mt-4 inline-block rounded-[12px] px-5 py-2.5 text-[12.5px] font-extrabold text-white"
              style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)" }}
            >
              Compléter mon profil
            </Link>
          </Card>
        )}

        {matched.map((a, i) => {
          const locked = a.is_pro && !a.unlocked;
          return (
            <Card key={a.annonce_id} style={locked ? { borderColor: "rgba(184,137,43,.4)" } : undefined}>
              <div className="flex items-start gap-3">
                {locked ? (
                  <div className="grid h-[44px] w-[44px] flex-none select-none place-items-center rounded-[13px] border border-v2-line bg-v2-field text-[16px]">🔒</div>
                ) : (
                  <Avatar
                    initials={(a.title || "??").slice(0, 2).toUpperCase()}
                    tone={tones[i % tones.length]}
                    size={44}
                    radius={13}
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <b className={locked ? "text-[14px] text-v2-muted-2" : "text-[14px]"}>
                      {locked ? "Annonce Pro" : a.title}
                    </b>
                    {locked && (
                      <Chip tone="gold" className="text-[10px]">Pro</Chip>
                    )}
                    {a.level && (
                      <Chip tone="cyan" className="text-[10px]">{a.level}</Chip>
                    )}
                    {a.category && (
                      <Chip tone="cyan" className="text-[10px]">{a.category}</Chip>
                    )}
                    {a.period && (
                      <Chip tone="green" className="text-[10px]">{a.period}</Chip>
                    )}
                    {a.club_verified && (
                      <Chip tone="gold" className="text-[10px]">✓ vérifié</Chip>
                    )}
                  </div>
                  <p className="mt-1 text-[12px] text-v2-muted">
                    {locked
                      ? `${a.poste} · Identité du club masquée`
                      : `${a.city || "France"}${a.description ? ` · ${a.description.slice(0, 60)}${a.description.length > 60 ? "…" : ""}` : ""}`}
                  </p>
                </div>
                <button type="button" onClick={() => !locked && setOpenBreakdown(openBreakdown === a.annonce_id ? null : a.annonce_id)}>
                  <CompatRing score={a.score} color={ringColorFor(a.score)} />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {annoncePerks(a).map((p: { label: string; tone: string }) => (
                  <Chip key={p.label} tone={p.tone as "green" | "cyan" | "gold"}>{p.label}</Chip>
                ))}
              </div>

              {/* Breakdown du score */}
              {openBreakdown === a.annonce_id && (
                <div className="mt-3 rounded-xl border border-v2-line bg-v2-field p-3">
                  <Eyebrow>Pourquoi {a.score} ?</Eyebrow>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {Object.entries(a.breakdown || {}).map(([key, pts]) => (
                      <div key={key} className="flex items-center justify-between text-[12px]">
                        <span className="text-v2-muted">{BREAKDOWN_LABELS[key as keyof typeof BREAKDOWN_LABELS] || key}</span>
                        <b className="text-v2-cyan">+{pts}</b>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {locked ? (
                <div className="mt-3 border-t border-v2-line pt-3">
                  <p className="mb-2.5 text-[11.5px] leading-snug text-v2-muted">
                    Ce club a masqué son identité. Débloque l'annonce pour voir qui recrute et le contacter.
                  </p>
                  {freeAvailable ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onClaimFree(a.annonce_id)}
                        disabled={unlocking === a.annonce_id}
                        className="flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3 text-[13px] font-extrabold text-[#04222B] transition-all enabled:hover:-translate-y-0.5 disabled:opacity-50"
                        style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)", boxShadow: "0 8px 24px -8px rgba(14,116,144,.4)" }}
                      >
                        {unlocking === a.annonce_id ? "Déblocage…" : "🎁 Débloquer — offert ce mois-ci"}
                      </button>
                      <p className="mt-2 text-center text-[11px] text-v2-muted-2">
                        1ʳᵉ annonce Pro du mois offerte · ensuite 1 € l'annonce
                      </p>
                    </>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => onPay("annonce_unlock", a.annonce_id)}
                        disabled={unlocking === a.annonce_id}
                        className="flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3 text-[13px] font-extrabold text-[#2B1004] transition-all enabled:hover:-translate-y-0.5 disabled:opacity-50"
                        style={{ background: "linear-gradient(135deg,#F2C14E,#B8892B)", boxShadow: "0 8px 24px -8px rgba(184,137,43,.5)" }}
                      >
                        {unlocking === a.annonce_id ? "Redirection vers Stripe…" : "🔓 Débloquer — 1 €"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onPay("mercato_pass")}
                        disabled={unlocking === "pass"}
                        className="flex w-full items-center justify-center gap-2 rounded-[14px] border border-v2-line bg-v2-field py-2.5 text-[12px] font-bold text-v2-text transition-colors hover:border-v2-cyan/40 disabled:opacity-50"
                      >
                        🎟️ Pass Mercato 9,99 € — illimité
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-3 flex items-center justify-between border-t border-v2-line pt-3">
                  <span className="text-[11px] text-v2-muted-2">
                    Publiée récemment
                  </span>
                  <span className="text-[12px] font-extrabold text-v2-cyan">Contacter →</span>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl border px-5 py-3 text-[13px] font-semibold"
          style={{
            background: "#101E38",
            borderColor: toast.startsWith("✓") ? "rgba(52,211,153,.4)" : "rgba(239,68,68,.4)",
            color: toast.startsWith("✓") ? "#34D399" : "#F87171",
            boxShadow: "0 16px 40px rgba(0,0,0,.5)",
          }}
        >
          {toast}
        </div>
      )}
    </main>
  );
}

/* ── Mode démo : données fictives ───────────────────────── */
function DemoAnnonces({ loading }: { loading: boolean }) {
  const tabs = [
    { label: "Places", count: 8, active: true },
    { label: "Joueurs", count: 23, active: false },
    { label: "Emplois", count: 5, active: false },
  ];

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Annonces</h1>
        <Pill on className="rounded-xl">+ Publier</Pill>
      </div>

      {/* Recherche */}
      <div className="mt-3.5 flex items-center gap-2.5 rounded-[14px] border border-v2-line bg-v2-field px-3.5 py-3">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(11,21,38,.4)" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="text-[13.5px] text-v2-muted-2">Club, ville, poste…</span>
      </div>

      {/* Filtres postes */}
      <div className="-mx-4 mt-3 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-2">
          {POSITIONS.map((p) => (
            <Pill key={p} on={p === "ARD"}>{p}</Pill>
          ))}
        </div>
      </div>
      <div className="mt-2 flex gap-2 overflow-hidden">
        {["Proligue – LNH", "100 km", "F / M"].map((f) => (
          <Pill key={f}>
            {f}
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </Pill>
        ))}
      </div>
      <div className="mt-2">
        <Pill on>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 3" />
          </svg>
          Compatible entraînement
        </Pill>
      </div>

      {/* Onglets */}
      <div className="mt-4 flex gap-1 rounded-xl border border-v2-line bg-v2-field p-1">
        {tabs.map((t) => (
          <span
            key={t.label}
            className={`flex-1 rounded-[9px] py-2 text-center text-[12px] ${
              t.active
                ? "border border-v2-line bg-v2-panel-2 font-extrabold"
                : "font-semibold text-v2-muted"
            }`}
          >
            {t.label}{" "}
            <span className={t.active ? "text-v2-cyan" : "opacity-60"}>{t.count}</span>
          </span>
        ))}
      </div>

      {/* Annonces démo */}
      {annoncesPlaces.map((a) => (
        <Card key={a.title}>
          <div className="flex items-start gap-3">
            <Avatar initials={a.clubShort} tone={a.tone} size={44} radius={13} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <b className="text-[14px]">{a.title}</b>
                <Chip tone="cyan" className="text-[10px]">{a.level}</Chip>
              </div>
              <p className="mt-1 text-[12px] text-v2-muted">{a.place}</p>
            </div>
            <CompatRing score={a.score} color={a.ringColor} />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {a.perks.map((p) => (
              <Chip key={p.label} tone={p.tone}>{p.label}</Chip>
            ))}
          </div>
          {a.matchRequirements && (
            <p className="mt-2.5 text-[11.5px] font-semibold text-v2-green">
              ✓ Correspond à tes exigences : {a.matchRequirements.join(" · ")}
            </p>
          )}
          {a.reactive && (
            <div className="mt-3 flex items-center justify-between border-t border-v2-line pt-3">
              <Chip tone="gold" className="text-[10px]">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5Z" />
                </svg>
                {a.reactive}
              </Chip>
              <span className="text-[12px] font-extrabold text-v2-cyan">Contacter →</span>
            </div>
          )}
        </Card>
      ))}

      {/* Offre emploi */}
      <Card style={{ borderColor: "rgba(5,150,105,.3)" }}>
        <div className="flex items-start gap-3">
          <Avatar initials={annonceEmploi.companyShort} tone="green" size={44} radius={13} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <b className="text-[14px]">{annonceEmploi.title}</b>
              <Chip tone="green" className="text-[10px]">Emploi</Chip>
            </div>
            <p className="mt-1 text-[12px] text-v2-muted">{annonceEmploi.company}</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {annonceEmploi.perks.map((p) => (
            <Chip key={p} tone="cyan">{p}</Chip>
          ))}
        </div>
        <button
          type="button"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-[14px] border border-v2-line bg-v2-field py-[13px] text-[13px] font-bold text-v2-text"
        >
          Candidature en 1 clic
        </button>
      </Card>
    </main>
  );
}
