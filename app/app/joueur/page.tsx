"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Chip, Eyebrow, Card, Progress, Avatar } from "@/components/demo/ui";
import { CompatRing } from "@/components/demo/CompatRing";
import { DaysUntil } from "@/components/demo/live";
import { LogoFull } from "@/components/ui/Logo";
import { suggestions, mercato } from "@/lib/demo/data";
import { usePlayerData, toCardPlayer } from "@/lib/usePlayerData";
import { loadMatchedAnnonces } from "@/lib/matching";

function ringColorFor(score: number) {
  if (score >= 80) return "#0E9BB8";
  if (score >= 60) return "#2E6BF0";
  return "#B8892B";
}

export default function AccueilJoueur() {
  const state: any = usePlayerData();
  const player = toCardPlayer(state);
  const isReal = state.mode === "real";
  const firstName = isReal ? (state.identity?.first_name || "Joueur") : player.firstName;
  const completion = isReal ? state.completion : player.profileCompletion;
  const isEmpty = isReal && player.isEmpty;

  const [matched, setMatched] = useState<any[]>([]);
  const [matchedLoading, setMatchedLoading] = useState(false);

  useEffect(() => {
    if (!isReal || !state.user) return;
    (async () => {
      setMatchedLoading(true);
      try {
        setMatched(await loadMatchedAnnonces(state.user.id));
      } catch (e) {
        console.error(e);
      }
      setMatchedLoading(false);
    })();
  }, [isReal, state.user]);

  const today = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(new Date());

  if (state.mode === "loading") {
    return <main className="pt-6"><p className="pt-20 text-center text-[13px] text-v2-muted">Chargement…</p></main>;
  }

  return (
    <main className="pt-6">
      {/* En-tête */}
      <div className="flex items-center justify-between px-1">
        <LogoFull size={26} tone="dark" />
        <Link href="/app/joueur/messages" className="relative grid h-[38px] w-[38px] place-items-center rounded-xl border border-v2-line bg-v2-field text-v2-muted">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
        </Link>
      </div>

      {/* Salutation + complétion */}
      <div className="px-1 pt-4">
        <Eyebrow>{today}{player.leagueShort !== "—" ? ` · ${player.leagueShort}` : ""}</Eyebrow>
        <h1 className="mt-1 text-[26px] font-extrabold tracking-tight">Salut {firstName}.</h1>
        <p className="mt-1 text-[13px] text-v2-muted">
          {isEmpty
            ? "Bienvenue ! Complète ton profil pour que les clubs te trouvent."
            : isReal
              ? "Ton profil est en ligne. Les clubs qui matchent te contactent directement."
              : <>Ta carte s'est mise à jour après le match de samedi. <b className="text-v2-cyan">+2 buts, forme ↗</b></>}
        </p>
        <div className="mt-3 flex items-center gap-2.5">
          <Progress value={completion} className="h-1.5 flex-1" />
          <span className="text-[11px] font-bold text-v2-muted">Profil complété à <b className="text-v2-cyan">{completion}%</b></span>
        </div>
      </div>

      {/* À traiter aujourd'hui */}
      <div className="flex items-baseline justify-between px-1 pt-5">
        <h2 className="text-[15px] font-extrabold">À traiter aujourd'hui</h2>
      </div>

      {isEmpty || (isReal && completion < 100) ? (
        <Link href="/app/joueur/profil" className="block">
          <Card className="flex items-center gap-3" style={{ background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))", borderColor: "rgba(14,116,144,.35)" }}>
            <span className="grid h-10 w-10 flex-none place-items-center rounded-xl text-lg" style={{ background: "linear-gradient(135deg,#3AD8F0,#0E7490)" }}>✏️</span>
            <div className="min-w-0 flex-1">
              <b className="text-[13.5px]">Complète ton profil</b>
              <p className="mt-0.5 text-[12px] text-v2-muted">Poste, niveau, carrière, localisation, exigences — plus tu remplis, mieux les clubs te trouvent</p>
            </div>
            <span className="flex-none rounded-[10px] px-3.5 py-2 text-[12px] font-extrabold text-white" style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)" }}>Continuer</span>
          </Card>
        </Link>
      ) : !isReal ? (
        <>
          <Link href="/app/joueur/messages/usam" className="block">
            <Card className="flex items-center gap-3" style={{ background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))", borderColor: "rgba(14,116,144,.35)" }}>
              <Avatar initials="USAM" tone="blue" size={40} radius={12} fontSize={11} />
              <div className="min-w-0 flex-1">
                <b className="text-[13.5px]">USAM Nîmes propose un essai</b>
                <p className="mt-0.5 text-[12px] text-v2-muted">Jeudi 20 h · Palais des sports — réponds avant ce soir</p>
              </div>
              <span className="flex-none rounded-[10px] px-3.5 py-2 text-[12px] font-extrabold text-white" style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)" }}>Répondre</span>
            </Card>
          </Link>
        </>
      ) : (
        <Card className="py-6 text-center">
          <p className="text-[13px] text-v2-muted">Rien à traiter pour l'instant. Les nouvelles demandes des clubs apparaîtront ici.</p>
        </Card>
      )}

      {/* Mini carte joueur */}
      <Link href="/app/joueur/carte" className="block">
        <Card className="flex items-center gap-3.5" style={{ background: "linear-gradient(140deg,#FFFFFF,#EDF1F7 70%)", borderColor: "rgba(14,116,144,.3)", boxShadow: "0 16px 40px -24px rgba(13,30,58,.25)" }}>
          <div className="flex-none text-center">
            <div className="font-display text-[44px] leading-[0.9] text-v2-gold">{player.note}</div>
            <Eyebrow className="mt-0.5">Général</Eyebrow>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <b className="text-[14px]">{player.shortName} · {player.position}</b>
              {!player.isEmpty && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>}
            </div>
            <p className="mt-0.5 text-[12px] text-v2-muted">{player.club}{player.league !== "—" ? ` · ${player.league}` : ""}</p>
            <p className="mt-1.5 text-[11px] font-bold text-v2-cyan">Voir ma carte →</p>
          </div>
        </Card>
      </Link>

      {/* Je débarque */}
      <Link href="/app/joueur/arrivee" className="block">
        <Card className="flex items-center gap-3" style={{ background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))", borderColor: "rgba(14,116,144,.35)" }}>
          <span className="grid h-10 w-10 flex-none place-items-center rounded-xl text-lg" style={{ background: "linear-gradient(135deg,#3AD8F0,#0E7490)" }}>📣</span>
          <div className="min-w-0 flex-1">
            <b className="text-[13.5px]">Tu débarques dans une nouvelle région ?</b>
            <p className="mt-0.5 text-[12px] text-v2-muted">Annonce ton arrivée — les clubs de la zone sont notifiés</p>
          </div>
          <span className="text-lg font-bold text-v2-cyan">→</span>
        </Card>
      </Link>

      {/* Clubs qui matchent */}
      <div className="flex items-baseline justify-between px-1 pt-6">
        <h2 className="text-[15px] font-extrabold">Clubs qui matchent</h2>
        <Link href="/app/joueur/annonces" className="text-[12px] font-bold text-v2-cyan">Tout voir</Link>
      </div>

      {isReal ? (
        matchedLoading ? (
          <Card className="py-6 text-center"><p className="text-[13px] text-v2-muted">Recherche des clubs qui matchent…</p></Card>
        ) : matched.length === 0 ? (
          <Card className="py-6 text-center">
            <p className="text-[13px] text-v2-muted">Aucun club ne matche ton poste pour l'instant.</p>
            <p className="mt-1 text-[11.5px] text-v2-muted-2">Complète ton profil (poste, niveau, ville) pour améliorer ton matching.</p>
          </Card>
        ) : (
          matched.slice(0, 3).map((a) => (
            <Link key={a.annonce_id} href="/app/joueur/annonces" className="block">
              <Card className="flex items-center gap-3">
                <Avatar initials={(a.title || "??").slice(0, 2).toUpperCase()} tone="blue" size={42} radius={12} />
                <div className="min-w-0 flex-1">
                  <b className="text-[13.5px]">{a.title}</b>
                  <p className="mt-0.5 text-[11.5px] text-v2-muted">{a.city || "France"}{a.level ? ` · ${a.level}` : ""}</p>
                </div>
                <CompatRing score={a.score} color={ringColorFor(a.score)} />
              </Card>
            </Link>
          ))
        )
      ) : (
        suggestions.map((s) => (
          <Link key={s.clubShort} href="/app/joueur/annonces" className="block">
            <Card className="flex items-center gap-3">
              <Avatar initials={s.clubShort} tone={s.tone} size={42} radius={12} />
              <div className="min-w-0 flex-1">
                <b className="text-[13.5px]">{s.title}</b>
                <p className="mt-0.5 text-[11.5px] text-v2-muted">{s.detail} · <span className="text-v2-green">{s.perk}</span></p>
              </div>
              <CompatRing score={s.score} color={s.ringColor} />
            </Card>
          </Link>
        ))
      )}

      {/* Teaser mercato */}
      <Link href="/app/joueur/mercato" className="block">
        <Card className="flex items-center gap-3" style={{ background: "linear-gradient(120deg,rgba(234,88,12,.10),rgba(234,88,12,.03))", borderColor: "rgba(234,88,12,.3)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" className="flex-none"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" /></svg>
          <div>
            <b className="text-[13px] text-v2-orange">Mercato {mercato.edition}</b>
            <p className="text-[12px] text-v2-muted">Ouverture officielle dans <b className="text-v2-text"><DaysUntil targetIso={mercato.openingIso} /> jours</b> — prépare ta sortie.</p>
          </div>
        </Card>
      </Link>
    </main>
  );
}
