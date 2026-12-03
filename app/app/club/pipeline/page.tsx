import { Chip, Eyebrow, Card, Pill, Avatar, WorkStatusBadge } from "@/components/demo/ui";
import { CompatRing } from "@/components/demo/CompatRing";
import { DaysUntil } from "@/components/demo/live";
import { pipeline, clubAlert, clubBadge, club, mercato, suggestedPlayers, demoArrivals } from "@/lib/demo/data";

const noteTones = {
  cyan: "text-v2-cyan font-semibold",
  gold: "text-v2-gold font-semibold",
  green: "text-v2-green font-semibold",
  muted: "text-v2-muted-2",
} as const;

export default function PipelineClub() {
  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Recrutement</h1>
        <Pill>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M3 21v-4a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          {club.short} · Éq. pro
        </Pill>
      </div>

      {/* Alerte mercato */}
      <Card
        className="flex items-start gap-[11px]"
        style={{
          background: "linear-gradient(120deg,rgba(255,122,69,.16),rgba(255,122,69,.05))",
          borderColor: "rgba(255,122,69,.35)",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF7A45" strokeWidth="2" strokeLinecap="round" className="mt-px flex-none">
          <path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        </svg>
        <div>
          <b className="text-[13px] text-v2-orange">
            J-<DaysUntil targetIso={mercato.deadlineIso} /> avant le mercato
          </b>
          <p className="mt-0.5 text-[12px] leading-[1.5] text-v2-muted">
            <b className="text-v2-text">{clubAlert.bold}</b> {clubAlert.body}
          </p>
        </div>
      </Card>

      {/* Nouvelles arrivées dans la région */}
      <div className="flex items-baseline justify-between px-1 pt-5">
        <h2 className="text-[15px] font-extrabold">Nouvelles arrivées</h2>
        <Chip tone="orange" className="text-[10px]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-v2-orange" />
          {demoArrivals.length} cette semaine
        </Chip>
      </div>

      {demoArrivals.map((a) => (
        <Card key={a.id}>
          <div className="flex items-start gap-3">
            <Avatar initials={a.initials} tone={a.tone} size={42} radius={12} fontSize={12} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <b className="text-[13.5px]">{a.name}</b>
                <Chip tone="cyan" className="text-[10px]">{a.position} · {a.level}</Chip>
              </div>
              <p className="mt-0.5 text-[11.5px] text-v2-muted">
                📍 {a.city} · arrive {a.arrival} · {a.time}
              </p>
              <p className="mt-1.5 text-[12px] italic leading-snug text-v2-muted">
                « {a.message} »
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <WorkStatusBadge status={a.workStatus} />
                {a.needsJob && <Chip tone="green" className="text-[10px]">Cherche un emploi</Chip>}
                {a.needsHousing && <Chip tone="green" className="text-[10px]">Cherche un logement</Chip>}
              </div>
            </div>
          </div>
          <div className="mt-3 flex justify-end border-t border-v2-line pt-2.5">
            <span className="text-[12px] font-extrabold text-v2-cyan">Contacter →</span>
          </div>
        </Card>
      ))}

      {/* Kanban */}
      <div className="-mx-4 mt-[18px] overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-3">
          {pipeline.map((col) => (
            <div key={col.label} className="w-[238px] flex-none">
              <div className="flex items-center justify-between px-0.5 pb-2.5">
                <Eyebrow>{col.label}</Eyebrow>
                <span
                  className="font-display text-[18px]"
                  style={{ color: col.countColor }}
                >
                  {col.count}
                </span>
              </div>
              <div
                className="flex min-h-[120px] flex-col gap-2.5 rounded-2xl border p-2.5"
                style={{ background: col.tint, borderColor: col.border }}
              >
                {col.cards.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-xl border p-[11px]"
                    style={{
                      background: "var(--color-v2-panel)",
                      borderColor: c.highlighted ? col.border : "var(--color-v2-line)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Avatar initials={c.initials} tone={c.tone} size={28} radius={9} fontSize={10} />
                      <div className="min-w-0">
                        <b className="text-[12.5px]">{c.name}</b>
                        <p className="text-[10.5px] text-v2-muted">{c.detail}</p>
                      </div>
                    </div>
                    {c.note && (
                      <p className={`mt-2 text-[10.5px] ${noteTones[c.note.tone]}`}>
                        {c.note.tone === "gold" && (
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="-mt-px mr-0.5 inline">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        )}
                        {c.note.text}
                      </p>
                    )}
                  </div>
                ))}
                {col.more && (
                  <div className="rounded-xl border border-dashed border-v2-muted-2/40 p-[11px] opacity-70">
                    <div className="flex items-center gap-2">
                      <span className="grid h-7 w-7 flex-none place-items-center rounded-[9px] bg-v2-field text-[10px] font-black">
                        +
                      </span>
                      <p className="text-[11.5px] text-v2-muted">{col.more}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Label club réactif */}
      <Card className="mt-[18px] flex items-center gap-3">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F2C14E" strokeWidth="2" strokeLinecap="round" className="flex-none">
          <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5Z" />
        </svg>
        <div className="flex-1">
          <b className="text-[13px]">{clubBadge.title}</b>
          <p className="mt-0.5 text-[12px] text-v2-muted">
            Tu réponds en <b className="text-v2-gold">6 h en moyenne</b> — visible sur tes
            annonces.
          </p>
        </div>
      </Card>

      {/* Raccourci publication */}
      <Chip tone="cyan" className="mt-4">
        Astuce : publie tes recherches depuis l’onglet Annonces
      </Chip>
    </main>
  );
}
