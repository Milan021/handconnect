import Link from "next/link";
import { Chip, Eyebrow, Card, Progress, Avatar } from "@/components/demo/ui";
import { LogoFull } from "@/components/ui/Logo";
import { CompatRing } from "@/components/demo/CompatRing";
import { DaysUntil } from "@/components/demo/live";
import { player, suggestions, mercato, myApplications, activity, STAGES } from "@/lib/demo/data";

const activityIcons: Record<string, React.ReactNode> = {
  eye: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  mail: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  check: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  zap: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5Z" />
    </svg>
  ),
};

const activityToneColors: Record<string, string> = {
  cyan: "text-v2-cyan bg-v2-cyan/10 border-v2-cyan/25",
  orange: "text-v2-orange bg-v2-orange/10 border-v2-orange/25",
  green: "text-v2-green bg-v2-green/10 border-v2-green/25",
  gold: "text-v2-gold bg-v2-gold/10 border-v2-gold/25",
};

export default function AccueilJoueur() {
  const today = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    <main className="pt-6">
      {/* En-tête */}
      <div className="flex items-center justify-between px-1">
        <LogoFull size={26} tone="dark" />
        <Link href="/demo/joueur/messages" className="relative grid h-[38px] w-[38px] place-items-center rounded-xl border border-v2-line bg-v2-field text-v2-muted">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.7 21a2 2 0 0 1-3.4 0" />
          </svg>
          <span className="absolute right-[9px] top-[9px] h-[7px] w-[7px] rounded-full bg-v2-orange" />
        </Link>
      </div>

      {/* Salutation + complétion */}
      <div className="px-1 pt-4">
        <Eyebrow>
          {today} · {player.leagueShort}
        </Eyebrow>
        <h1 className="mt-1 text-[26px] font-extrabold tracking-tight">
          Salut {player.firstName}.
        </h1>
        <p className="mt-1 text-[13px] text-v2-muted">
          Ta carte s’est mise à jour après le match de samedi.{" "}
          <b className="text-v2-cyan">+2 buts, forme ↗</b>
        </p>
        <div className="mt-3 flex items-center gap-2.5">
          <Progress value={player.profileCompletion} className="h-1.5 flex-1" />
          <span className="text-[11px] font-bold text-v2-muted">
            Profil complété à <b className="text-v2-cyan">{player.profileCompletion}%</b>
          </span>
        </div>
      </div>

      {/* À traiter aujourd'hui */}
      <div className="flex items-baseline justify-between px-1 pt-5">
        <h2 className="text-[15px] font-extrabold">À traiter aujourd’hui</h2>
        <Chip tone="orange" className="text-[10px]">2 actions</Chip>
      </div>

      <Link href="/demo/joueur/messages/usam" className="block">
        <Card
          className="flex items-center gap-3"
          style={{
            background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))",
            borderColor: "rgba(14,116,144,.35)",
          }}
        >
          <Avatar initials="USAM" tone="blue" size={40} radius={12} fontSize={11} />
          <div className="min-w-0 flex-1">
            <b className="text-[13.5px]">USAM Nîmes propose un essai</b>
            <p className="mt-0.5 text-[12px] text-v2-muted">
              Jeudi 20 h · Palais des sports — réponds avant ce soir
            </p>
          </div>
          <span className="flex-none rounded-[10px] px-3.5 py-2 text-[12px] font-extrabold text-white" style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)" }}>
            Répondre
          </span>
        </Card>
      </Link>

      <Link href="/demo/onboarding" className="block">
        <Card
          className="flex items-center gap-3"
          style={{
            background: "linear-gradient(120deg,rgba(184,137,43,.10),rgba(184,137,43,.03))",
            borderColor: "rgba(184,137,43,.35)",
          }}
        >
          <span className="grid h-10 w-10 flex-none place-items-center rounded-xl text-lg" style={{ background: "linear-gradient(135deg,#F2C14E,#B8892B)" }}>
            🎬
          </span>
          <div className="min-w-0 flex-1">
            <b className="text-[13.5px]">Ta vidéo de jeu manque</b>
            <p className="mt-0.5 text-[12px] text-v2-muted">
              Les clubs regardent d’abord la vidéo — ajoute-la en 2 min
            </p>
          </div>
          <Chip tone="gold" className="flex-none">+80 XP</Chip>
        </Card>
      </Link>

      {/* Mini carte joueur */}
      <Link href="/demo/joueur/carte" className="block">
        <Card
          className="flex items-center gap-3.5"
          style={{
            background: "linear-gradient(140deg,#FFFFFF,#EDF1F7 70%)",
            borderColor: "rgba(14,116,144,.3)",
            boxShadow: "0 16px 40px -24px rgba(13,30,58,.25)",
          }}
        >
          <div className="flex-none text-center">
            <div className="font-display text-[44px] leading-[0.9] text-v2-gold">
              {player.note}
            </div>
            <Eyebrow className="mt-0.5">Général</Eyebrow>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <b className="text-[14px]">
                {player.shortName} · {player.position}
              </b>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <p className="mt-0.5 text-[12px] text-v2-muted">
              {player.club} · {player.league}
            </p>
            <p className="mt-1.5 text-[11px] font-bold text-v2-cyan">Voir ma carte →</p>
          </div>
        </Card>
      </Link>

      {/* Je débarque */}
      <Link href="/demo/joueur/arrivee" className="block">
        <Card
          className="flex items-center gap-3"
          style={{
            background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))",
            borderColor: "rgba(14,116,144,.35)",
          }}
        >
          <span className="grid h-10 w-10 flex-none place-items-center rounded-xl text-lg" style={{ background: "linear-gradient(135deg,#3AD8F0,#0E7490)" }}>
            📣
          </span>
          <div className="min-w-0 flex-1">
            <b className="text-[13.5px]">Tu débarques dans une nouvelle région ?</b>
            <p className="mt-0.5 text-[12px] text-v2-muted">
              Annonce ton arrivée — les clubs de la zone sont notifiés
            </p>
          </div>
          <span className="text-lg font-bold text-v2-cyan">→</span>
        </Card>
      </Link>

      {/* Mes transferts */}
      <div className="flex items-baseline justify-between px-1 pt-6">
        <h2 className="text-[15px] font-extrabold">Mes transferts</h2>
        <Link href="/demo/joueur/transferts" className="text-[12px] font-bold text-v2-cyan">
          Tout voir
        </Link>
      </div>

      <Link href="/demo/joueur/transferts" className="block">
        <Card className="px-4 py-1.5">
          <div className="flex flex-col">
            {myApplications.slice(0, 2).map((a, i) => (
              <div
                key={a.club}
                className={`flex items-center gap-3 py-[11px] ${i === 0 ? "border-b border-v2-line" : ""}`}
              >
                <Avatar initials={a.clubShort} tone={a.tone} size={34} radius={10} fontSize={11} />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px]">
                    <b>{a.club}</b>{" "}
                    <span className="text-v2-muted-2">· {a.poste}</span>
                  </p>
                  <div className="mt-1.5 flex gap-1">
                    {STAGES.map((s, j) => (
                      <span
                        key={s}
                        className="h-1 flex-1 rounded-full"
                        style={{
                          background:
                            j < a.stage
                              ? "var(--color-v2-green)"
                              : j === a.stage
                                ? "var(--color-v2-cyan)"
                                : "var(--color-v2-field)",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <Chip tone={a.lastEventTone === "muted" ? "cyan" : a.lastEventTone} className="flex-none text-[10px]">
                  {STAGES[a.stage]}
                </Chip>
              </div>
            ))}
          </div>
        </Card>
      </Link>

      {/* Activité */}
      <div className="flex items-baseline justify-between px-1 pt-6">
        <h2 className="text-[15px] font-extrabold">Activité</h2>
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-v2-orange">
          <span className="h-1.5 w-1.5 rounded-full bg-v2-orange" /> En direct
        </span>
      </div>

      <Card className="px-4 py-1.5">
        <div className="flex flex-col">
          {activity.map((a, i) => (
            <div
              key={a.text}
              className={`flex items-center gap-3 py-[11px] ${i < activity.length - 1 ? "border-b border-v2-line" : ""}`}
            >
              <span
                className={`grid h-[30px] w-[30px] flex-none place-items-center rounded-[9px] border ${activityToneColors[a.tone]}`}
              >
                {activityIcons[a.icon]}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] leading-snug">{a.text}</p>
              </div>
              <span className="flex-none text-[10.5px] text-v2-muted-2">{a.time}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Suggestions */}
      <div className="flex items-baseline justify-between px-1 pt-6">
        <h2 className="text-[15px] font-extrabold">Clubs qui matchent</h2>
        <Link href="/demo/joueur/annonces" className="text-[12px] font-bold text-v2-cyan">
          Tout voir
        </Link>
      </div>

      {suggestions.map((s) => (
        <Link key={s.clubShort} href="/demo/joueur/annonces" className="block">
          <Card className="flex items-center gap-3">
            <Avatar initials={s.clubShort} tone={s.tone} size={42} radius={12} />
            <div className="min-w-0 flex-1">
              <b className="text-[13.5px]">{s.title}</b>
              <p className="mt-0.5 text-[11.5px] text-v2-muted">
                {s.detail} · <span className="text-v2-green">{s.perk}</span>
              </p>
            </div>
            <CompatRing score={s.score} color={s.ringColor} />
          </Card>
        </Link>
      ))}

      {/* Teaser mercato */}
      <Link href="/demo/joueur/mercato" className="block">
        <Card
          className="flex items-center gap-3"
          style={{
            background: "linear-gradient(120deg,rgba(234,88,12,.10),rgba(234,88,12,.03))",
            borderColor: "rgba(234,88,12,.3)",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" className="flex-none">
            <circle cx="12" cy="13" r="8" />
            <path d="M12 9v4l2.5 2.5M9 2h6" />
          </svg>
          <div>
            <b className="text-[13px] text-v2-orange">Mercato {mercato.edition}</b>
            <p className="text-[12px] text-v2-muted">
              Ouverture officielle dans{" "}
              <b className="text-v2-text">
                <DaysUntil targetIso={mercato.openingIso} /> jours
              </b>{" "}
              — prépare ta sortie.
            </p>
          </div>
        </Card>
      </Link>
    </main>
  );
}
