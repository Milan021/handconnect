import Link from "next/link";
import { Chip, Eyebrow, Card, Avatar, Pill } from "@/components/demo/ui";
import { demoFriendlies, demoTournaments, demoBusShare } from "@/lib/demo/data";

export default function MatchsHub() {
  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Matchs &amp; Tournois</h1>
        <Link href="/demo/club/matchs/organiser">
          <Pill on className="rounded-xl">+ Organiser</Pill>
        </Link>
      </div>

      {/* Transport partagé en vedette */}
      <Card
        style={{
          background: "linear-gradient(120deg,rgba(5,150,105,.10),rgba(5,150,105,.03))",
          borderColor: "rgba(5,150,105,.35)",
        }}
      >
        <div className="flex items-center justify-between">
          <Eyebrow style={{ color: "var(--color-v2-green)" }}>🚌 Transport partagé</Eyebrow>
          <Chip tone="green" className="text-[10px]">{demoBusShare.seatsTaken}/{demoBusShare.totalSeats} places</Chip>
        </div>
        <b className="mt-2 block text-[14px]">{demoBusShare.tournament}</b>
        <p className="mt-0.5 text-[12px] text-v2-muted">
          {demoBusShare.date} · {demoBusShare.departure} → {demoBusShare.destination}
        </p>
        <div className="mt-2.5 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: "var(--color-v2-field)" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${(demoBusShare.seatsTaken / demoBusShare.totalSeats) * 100}%`,
                background: "linear-gradient(90deg,var(--color-v2-green),#34D399)",
              }}
            />
          </div>
          <span className="text-[11px] font-bold text-v2-green">
            {Math.round(demoBusShare.estimatedCost / (demoBusShare.seatsTaken / 15))} €/club
          </span>
        </div>
        <p className="mt-2 text-[11px] text-v2-muted">
          {demoBusShare.clubs.join(", ")} ont rejoint — quote-part calculée automatiquement.
        </p>
        <button
          type="button"
          className="mt-3 w-full rounded-[12px] py-2.5 text-[12.5px] font-extrabold text-white"
          style={{ background: "linear-gradient(135deg,var(--color-v2-green),#059669)" }}
        >
          Rejoindre le bus
        </button>
      </Card>

      {/* Tournois */}
      <div className="flex items-baseline justify-between px-1 pt-6">
        <h2 className="text-[15px] font-extrabold">Tournois de préparation</h2>
        <span className="text-[12px] font-bold text-v2-cyan">Tout voir</span>
      </div>

      {demoTournaments.map((t) => (
        <Card key={t.id}>
          <div className="flex items-start gap-3">
            <Avatar initials={t.organizerShort} tone={t.tone} size={44} radius={13} fontSize={12} />
            <div className="min-w-0 flex-1">
              <b className="text-[14px]">{t.name}</b>
              <p className="mt-0.5 text-[12px] text-v2-muted">
                {t.organizer} · {t.dates} · {t.city}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Chip tone="cyan" className="text-[10px]">{t.level}</Chip>
                <Chip tone="cyan" className="text-[10px]">{t.format}</Chip>
              </div>
            </div>
          </div>

          {/* Modalités */}
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-v2-line bg-v2-field px-2 py-2">
              <div className="font-display text-[20px] leading-none">{t.entryFee} €</div>
              <div className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-v2-muted-2">Inscription</div>
            </div>
            <div className="rounded-xl border border-v2-line bg-v2-field px-2 py-2">
              <div className="font-display text-[20px] leading-none">{t.refereeFee} €</div>
              <div className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-v2-muted-2">Arbitre / match</div>
            </div>
            <div className="rounded-xl border border-v2-line bg-v2-field px-2 py-2">
              <div className="font-display text-[20px] leading-none" style={{ color: t.teams >= t.maxTeams ? "var(--color-v2-orange)" : "var(--color-v2-green)" }}>
                {t.teams}/{t.maxTeams}
              </div>
              <div className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-v2-muted-2">Équipes</div>
            </div>
          </div>

          {t.busShare && (
            <p className="mt-2.5 text-[11.5px] font-semibold text-v2-green">
              🚌 Bus partagé dispo — {t.busShare.clubs} clubs, ~{t.busShare.savedPerClub} € économisés / club
            </p>
          )}

          <button
            type="button"
            disabled={t.teams >= t.maxTeams}
            className="mt-3 w-full rounded-[12px] py-2.5 text-[12.5px] font-extrabold transition-all disabled:opacity-40"
            style={
              t.teams >= t.maxTeams
                ? { background: "var(--color-v2-field)", color: "var(--color-v2-muted)" }
                : { background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)", color: "#fff" }
            }
          >
            {t.teams >= t.maxTeams ? "Complet — liste d'attente" : "Inscrire mon équipe"}
          </button>
        </Card>
      ))}

      {/* Matchs amicaux */}
      <div className="flex items-baseline justify-between px-1 pt-6">
        <h2 className="text-[15px] font-extrabold">Matchs amicaux — adversaires recherchés</h2>
      </div>

      {demoFriendlies.map((f) => (
        <Card key={f.id} className="flex items-center gap-3">
          <Avatar initials={f.clubShort} tone={f.tone} size={42} radius={12} fontSize={12} />
          <div className="min-w-0 flex-1">
            <b className="text-[13.5px]">{f.club}</b>
            <p className="mt-0.5 text-[11.5px] text-v2-muted">
              {f.date} · {f.city} · {f.homeAway}
            </p>
            <p className="mt-1 text-[11.5px] italic text-v2-muted">« {f.note} »</p>
          </div>
          <Chip tone="cyan" className="flex-none text-[10px]">{f.level}</Chip>
          <span className="flex-none text-[12px] font-extrabold text-v2-cyan">Répondre →</span>
        </Card>
      ))}
    </main>
  );
}
