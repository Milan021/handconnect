"use client";

import Link from "next/link";
import { Chip, Eyebrow, Card, Progress, Avatar } from "@/components/demo/ui";
import { usePlayerData, toCardPlayer } from "@/lib/usePlayerData";

export default function CarteJoueur() {
  const state = usePlayerData();
  const player = toCardPlayer(state);
  const isReal = state.mode === "real";
  const isEmpty = isReal && player.isEmpty;

  if (state.mode === "loading") {
    return <main className="pt-6"><p className="pt-20 text-center text-[13px] text-v2-muted">Chargement…</p></main>;
  }

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Ta carte</h1>
        <span className="grid h-[38px] w-[38px] place-items-center rounded-xl border border-v2-line bg-v2-field text-v2-muted">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v13m0-13 4 4m-4-4-4 4" /><path d="M5 13v5a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-5" /></svg>
        </span>
      </div>

      {/* Profil vide : incitation à compléter */}
      {isEmpty && (
        <Link href="/app/joueur/profil" className="mt-3.5 flex items-center gap-3 rounded-2xl border border-v2-cyan/30 px-4 py-3" style={{ background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))" }}>
          <span className="text-lg">✨</span>
          <p className="flex-1 text-[12.5px] leading-snug text-v2-muted">
            <b className="text-v2-text">Ta carte se remplit toute seule.</b> Complète ton profil (poste, carrière, stats) pour la voir prendre vie.
          </p>
          <span className="text-[13px] font-bold text-v2-cyan">→</span>
        </Link>
      )}

      {/* La carte */}
      <div className="relative mt-3.5 overflow-hidden rounded-3xl border p-[18px]" style={{ borderColor: "rgba(184,137,43,.45)", background: "radial-gradient(420px 260px at 80% -10%, rgba(14,116,144,.10), transparent 55%), radial-gradient(300px 200px at 0% 110%, rgba(46,107,240,.10), transparent 55%), linear-gradient(155deg,#FFFFFF 0%,#EDF1F7 80%)", boxShadow: "0 24px 60px -30px rgba(13,30,58,.25)" }}>
        <span className="pointer-events-none absolute -top-6 right-1.5 select-none font-display text-[150px] leading-none text-[#0B1526]/[0.05]">7</span>

        <div className="relative flex items-start justify-between">
          <div>
            <div className="font-display text-[64px] leading-[0.85] text-v2-gold" style={{ textShadow: "0 4px 24px rgba(184,137,43,.3)" }}>{player.note}</div>
            <Eyebrow className="mt-1" style={{ color: "rgba(184,137,43,.8)" }}>Général</Eyebrow>
          </div>
          <div className="text-right">
            <div className="grid h-[52px] w-[52px] place-items-center rounded-2xl border border-white/15 text-[15px] font-black text-white" style={{ background: "linear-gradient(135deg,#2E6BF0,#0D1B33)" }}>{player.clubShort}</div>
            <p className="mt-1.5 text-[10px] tracking-[0.08em] text-v2-muted">{player.leagueShort}</p>
          </div>
        </div>

        <div className="relative mt-3.5">
          <p className="font-display text-[34px] leading-[0.95] tracking-[0.03em]">{player.name.toUpperCase()}</p>
          <p className="mt-1 text-[12.5px] text-v2-muted">{player.position} · {player.foot} · {player.height}{player.age !== "—" ? ` · ${player.age}` : ""}{player.desiredCity ? ` · Objectif : ${player.desiredCity}` : player.city ? ` · ${player.city}` : ""}</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {!isEmpty && (
              <Chip tone="green">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                Licence vérifiée FFHB
              </Chip>
            )}
            <Chip tone="cyan">{player.status}</Chip>
          </div>
        </div>

        <div className="my-4 h-px" style={{ background: "linear-gradient(90deg,rgba(184,137,43,.5),transparent)" }} />

        {/* Stats */}
        <div className="relative grid grid-cols-3 gap-x-2 gap-y-2.5">
          {player.stats.map((s) => (
            <div key={s.label}>
              <div className="flex justify-between text-[11px] font-bold text-v2-muted"><span>{s.label}</span><span className="text-v2-text">{s.value || "—"}</span></div>
              <Progress value={s.value} className="mt-1.5 h-1" />
            </div>
          ))}
        </div>
        {isEmpty && <p className="relative mt-3 text-[11px] text-v2-muted-2">Les stats se rempliront après tes matchs (import ou saisie club).</p>}
      </div>

      {/* Partage */}
      <button type="button" className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold text-white" style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)", boxShadow: "0 8px 24px -8px rgba(14,116,144,.5)" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v13m0-13 4 4m-4-4-4 4" /><path d="M5 13v5a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-5" /></svg>
        Partager en story
      </button>
      <p className="mt-2 text-center text-[11px] text-v2-muted-2">Image 9:16 générée automatiquement · format feed 1:1 dispo</p>

      {/* Saison */}
      <Card>
        <div className="flex items-baseline justify-between">
          <Eyebrow>Saison 2025-26 · en cours</Eyebrow>
          <Chip tone="green" className="text-[10px]">{isReal ? "À importer" : "Auto-importée"}</Chip>
        </div>
        <div className="mt-3 flex justify-between text-center">
          <div><div className="font-display text-[26px]">{player.season.matchs || "—"}</div><Eyebrow className="mt-0.5">Matchs</Eyebrow></div>
          <div><div className="font-display text-[26px]">{player.season.buts || "—"}</div><Eyebrow className="mt-0.5">Buts</Eyebrow></div>
          <div><div className="font-display text-[26px]">{player.season.septM}</div><Eyebrow className="mt-0.5">7 m</Eyebrow></div>
          <div><div className="font-display text-[26px] text-v2-green">{player.season.equipe}</div><Eyebrow className="mt-0.5">Équipe</Eyebrow></div>
        </div>
      </Card>

      {/* Parcours */}
      <Card>
        <Eyebrow>Parcours{isReal ? "" : " vérifié"}</Eyebrow>
        {player.career.length === 0 ? (
          <p className="mt-3 text-[12.5px] text-v2-muted-2">Aucune saison renseignée. Ajoute ton parcours depuis ton profil.</p>
        ) : (
          <div className="mt-3.5 flex flex-col">
            {player.career.map((step: any, i: number) => (
              <div key={step.club + i} className="flex gap-3">
                <div className="flex flex-none flex-col items-center">
                  <span className={`h-2.5 w-2.5 rounded-full ${step.current ? "bg-v2-cyan" : "bg-v2-muted-2"}`} style={step.current ? { boxShadow: "0 0 12px rgba(14,116,144,.6)" } : undefined} />
                  {i < player.career.length - 1 && <span className="w-0.5 flex-1 bg-v2-line" />}
                </div>
                <div className={i < player.career.length - 1 ? "pb-4" : ""}>
                  <b className="text-[13.5px]">{step.club}</b>
                  {step.current && <Chip tone="cyan" className="ml-1.5 text-[10px]">actuel</Chip>}
                  <p className="mt-0.5 text-[12px] text-v2-muted">{step.period} · {step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Recommandations */}
      <Card>
        <div className="flex items-baseline justify-between">
          <Eyebrow>Recommandations</Eyebrow>
          {player.recommendations.length > 0 && (
            <Chip tone="green" className="text-[10px]">{player.recommendations.length} vérifiées</Chip>
          )}
        </div>
        {player.recommendations.length === 0 ? (
          <p className="mt-3 text-[12.5px] leading-snug text-v2-muted-2">
            Aucune recommandation pour l'instant. Un coach ou un club pourra t'en laisser une après un essai ou une saison ensemble.
          </p>
        ) : (
          <div className="mt-3 flex flex-col gap-3">
            {player.recommendations.map((r) => (
              <div key={r.author} className="flex gap-3">
                <Avatar initials={r.initials} tone={r.tone} size={36} radius={11} fontSize={11} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <b className="text-[13px]">{r.author}</b>
                    <Chip tone={r.roleTone} className="text-[10px]">{r.role}</Chip>
                    <span className="text-[10.5px] text-v2-muted-2">{r.club} · {r.date}</span>
                  </div>
                  <p className="mt-1 text-[12.5px] italic leading-snug text-v2-muted">« {r.text} »</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </main>
  );
}
