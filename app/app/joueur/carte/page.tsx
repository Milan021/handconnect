import { Chip, Eyebrow, Card, Progress, Avatar } from "@/components/demo/ui";
import { player } from "@/lib/demo/data";

export default function CarteJoueur() {
  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Ta carte</h1>
        <span className="grid h-[38px] w-[38px] place-items-center rounded-xl border border-v2-line bg-v2-field text-v2-muted">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v13m0-13 4 4m-4-4-4 4" />
            <path d="M5 13v5a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-5" />
          </svg>
        </span>
      </div>

      {/* La carte */}
      <div
        className="relative mt-3.5 overflow-hidden rounded-3xl border p-[18px]"
        style={{
          borderColor: "rgba(184,137,43,.45)",
          background:
            "radial-gradient(420px 260px at 80% -10%, rgba(14,116,144,.10), transparent 55%), radial-gradient(300px 200px at 0% 110%, rgba(46,107,240,.10), transparent 55%), linear-gradient(155deg,#FFFFFF 0%,#EDF1F7 80%)",
          boxShadow: "0 24px 60px -30px rgba(13,30,58,.25)",
        }}
      >
        <span className="pointer-events-none absolute -top-6 right-1.5 select-none font-display text-[150px] leading-none text-[#0B1526]/[0.05]">
          7
        </span>

        <div className="relative flex items-start justify-between">
          <div>
            <div
              className="font-display text-[64px] leading-[0.85] text-v2-gold"
              style={{ textShadow: "0 4px 24px rgba(184,137,43,.3)" }}
            >
              {player.note}
            </div>
            <Eyebrow className="mt-1" style={{ color: "rgba(184,137,43,.8)" }}>
              Général
            </Eyebrow>
          </div>
          <div className="text-right">
            <div
              className="grid h-[52px] w-[52px] place-items-center rounded-2xl border border-white/15 text-[15px] font-black"
              style={{ background: "linear-gradient(135deg,#2E6BF0,#0D1B33)" }}
            >
              {player.clubShort}
            </div>
            <p className="mt-1.5 text-[10px] tracking-[0.08em] text-v2-muted">
              {player.leagueShort}
            </p>
          </div>
        </div>

        <div className="relative mt-3.5">
          <p className="font-display text-[34px] leading-[0.95] tracking-[0.03em]">
            {player.name.toUpperCase()}
          </p>
          <p className="mt-1 text-[12.5px] text-v2-muted">
            {player.position} · {player.foot} · {player.height} · {player.age}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <Chip tone="green">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Licence vérifiée FFHB
            </Chip>
            <Chip tone="cyan">{player.status}</Chip>
          </div>
        </div>

        <div
          className="my-4 h-px"
          style={{ background: "linear-gradient(90deg,rgba(242,193,78,.5),transparent)" }}
        />

        {/* Stats */}
        <div className="relative grid grid-cols-3 gap-x-2 gap-y-2.5">
          {player.stats.map((s) => (
            <div key={s.label}>
              <div className="flex justify-between text-[11px] font-bold text-v2-muted">
                <span>{s.label}</span>
                <span className="text-v2-text">{s.value}</span>
              </div>
              <Progress value={s.value} className="mt-1.5 h-1" />
            </div>
          ))}
        </div>
      </div>

      {/* Partage */}
      <button
        type="button"
        className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold tracking-[0.01em] text-[#04222B]"
        style={{
          background: "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)",
          boxShadow: "0 8px 24px -8px rgba(58,216,240,.5)",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v13m0-13 4 4m-4-4-4 4" />
          <path d="M5 13v5a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-5" />
        </svg>
        Partager en story
      </button>
      <p className="mt-2 text-center text-[11px] text-v2-muted-2">
        Image 9:16 générée automatiquement · format feed 1:1 dispo
      </p>

      {/* Saison */}
      <Card>
        <div className="flex items-baseline justify-between">
          <Eyebrow>Saison 2025-26 · en cours</Eyebrow>
          <Chip tone="green" className="text-[10px]">
            Auto-importée
          </Chip>
        </div>
        <div className="mt-3 flex justify-between text-center">
          <div>
            <div className="font-display text-[26px]">{player.season.matchs}</div>
            <Eyebrow className="mt-0.5">Matchs</Eyebrow>
          </div>
          <div>
            <div className="font-display text-[26px]">{player.season.buts}</div>
            <Eyebrow className="mt-0.5">Buts</Eyebrow>
          </div>
          <div>
            <div className="font-display text-[26px]">
              5<span className="text-[15px] text-v2-muted">/8</span>
            </div>
            <Eyebrow className="mt-0.5">7 m</Eyebrow>
          </div>
          <div>
            <div className="font-display text-[26px] text-v2-green">{player.season.equipe}</div>
            <Eyebrow className="mt-0.5">Équipe</Eyebrow>
          </div>
        </div>
      </Card>

      {/* Parcours */}
      <Card>
        <Eyebrow>Parcours vérifié</Eyebrow>
        <div className="mt-3.5 flex flex-col">
          {player.career.map((step, i) => (
            <div key={step.club} className="flex gap-3">
              <div className="flex flex-none flex-col items-center">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    step.current ? "bg-v2-cyan" : "bg-v2-muted-2"
                  }`}
                  style={
                    step.current ? { boxShadow: "0 0 12px rgba(58,216,240,.8)" } : undefined
                  }
                />
                {i < player.career.length - 1 && (
                  <span className="w-0.5 flex-1 bg-v2-line" />
                )}
              </div>
              <div className={i < player.career.length - 1 ? "pb-4" : ""}>
                <b className="text-[13.5px]">{step.club}</b>
                {step.current && (
                  <Chip tone="cyan" className="ml-1.5 text-[10px]">
                    actuel
                  </Chip>
                )}
                <p className="mt-0.5 text-[12px] text-v2-muted">
                  {step.period} · {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recommandations */}
      <Card>
        <div className="flex items-baseline justify-between">
          <Eyebrow>Recommandations</Eyebrow>
          <Chip tone="green" className="text-[10px]">
            {player.recommendations.length} vérifiées
          </Chip>
        </div>
        <div className="mt-3 flex flex-col gap-3">
          {player.recommendations.map((r) => (
            <div key={r.author} className="flex gap-3">
              <Avatar initials={r.initials} tone={r.tone} size={36} radius={11} fontSize={11} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <b className="text-[13px]">{r.author}</b>
                  <Chip tone={r.roleTone} className="text-[10px]">
                    {r.role}
                  </Chip>
                  <span className="text-[10.5px] text-v2-muted-2">
                    {r.club} · {r.date}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] italic leading-snug text-v2-muted">
                  « {r.text} »
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Des joueurs comme toi */}
      <Card
        style={{
          background: "linear-gradient(120deg,rgba(46,107,240,.16),rgba(58,216,240,.05))",
          borderColor: "rgba(46,107,240,.35)",
        }}
      >
        <Eyebrow style={{ color: "rgba(58,216,240,.8)" }}>Des joueurs comme toi</Eyebrow>
        <p className="mt-2 text-[13.5px] leading-[1.55]">
          Les ailiers passés par un club de <b>N3 en AURA</b> signent en{" "}
          <b className="text-v2-cyan">N2 en 2,1 ans</b> en moyenne. Ton profil est dans la
          fourchette haute.
        </p>
      </Card>
    </main>
  );
}
