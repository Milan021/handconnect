import { Chip, Eyebrow, Card, Avatar } from "@/components/demo/ui";
import { myApplications, STAGES } from "@/lib/demo/data";

const eventTones = {
  cyan: "text-v2-cyan",
  gold: "text-v2-gold",
  green: "text-v2-green",
  muted: "text-v2-muted-2",
} as const;

function StageBar({ stage }: { stage: number }) {
  return (
    <div className="mt-3">
      <div className="flex gap-1">
        {STAGES.map((s, i) => (
          <div
            key={s}
            className="h-1.5 flex-1 rounded-full"
            style={{
              background:
                i < stage
                  ? "var(--color-v2-green)"
                  : i === stage
                    ? "linear-gradient(90deg,var(--color-v2-blue),var(--color-v2-cyan))"
                    : "var(--color-v2-field)",
            }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between">
        {STAGES.map((s, i) => (
          <span
            key={s}
            className="text-[9.5px] font-bold uppercase tracking-[0.06em]"
            style={{
              color:
                i < stage
                  ? "var(--color-v2-green)"
                  : i === stage
                    ? "var(--color-v2-cyan)"
                    : "var(--color-v2-muted-2)",
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function MesTransferts() {
  const counts = STAGES.map(
    (_, i) => myApplications.filter((a) => a.stage === i).length
  );

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Mes transferts</h1>
        <Chip tone="cyan">{myApplications.length} en cours</Chip>
      </div>

      {/* Vue d'ensemble */}
      <Card>
        <Eyebrow>Où j&apos;en suis</Eyebrow>
        <div className="mt-3 flex justify-between text-center">
          {STAGES.map((s, i) => (
            <div key={s}>
              <div
                className="font-display text-[28px]"
                style={{
                  color:
                    i === 3
                      ? "var(--color-v2-green)"
                      : i === 2
                        ? "var(--color-v2-gold)"
                        : i === 1
                          ? "var(--color-v2-cyan)"
                          : "var(--color-v2-text)",
                }}
              >
                {counts[i]}
              </div>
              <Eyebrow className="mt-0.5">{s}</Eyebrow>
            </div>
          ))}
        </div>
      </Card>

      {/* Candidatures */}
      {myApplications.map((a) => (
        <Card key={a.club}>
          <div className="flex items-center gap-3">
            <Avatar initials={a.clubShort} tone={a.tone} size={44} radius={13} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <b className="text-[14px]">{a.club}</b>
                <Chip tone="cyan" className="text-[10px]">
                  {a.level}
                </Chip>
              </div>
              <p className="mt-0.5 text-[12px] text-v2-muted">
                {a.poste} · mis à jour {a.updated}
              </p>
            </div>
          </div>

          <StageBar stage={a.stage} />

          <div className="mt-3 flex items-center justify-between border-t border-v2-line pt-3">
            <span className={`text-[11.5px] font-semibold ${eventTones[a.lastEventTone]}`}>
              {a.lastEventTone === "gold" && "✓ "}
              {a.lastEvent}
            </span>
            <span className="text-[12px] font-extrabold text-v2-cyan">Voir →</span>
          </div>
        </Card>
      ))}

      {/* Rassurance */}
      <Card
        style={{
          background: "linear-gradient(120deg,rgba(46,107,240,.10),rgba(14,116,144,.04))",
          borderColor: "rgba(46,107,240,.3)",
        }}
      >
        <Eyebrow style={{ color: "var(--color-v2-blue)" }}>Bonne pratique</Eyebrow>
        <p className="mt-2 text-[13px] leading-[1.55] text-v2-text">
          Les joueurs qui répondent <b>en moins de 24 h</b> signent 2× plus vite.
          Active les notifications pour ne rater aucune relance de club.
        </p>
      </Card>
    </main>
  );
}
