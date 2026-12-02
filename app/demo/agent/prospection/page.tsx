import Link from "next/link";
import { Chip, Eyebrow, Card, Avatar, Pill } from "@/components/demo/ui";
import { agentPipeline } from "@/lib/demo/data";

export default function AgentProspection() {
  const total = agentPipeline.reduce((n, c) => n + c.cards.length, 0);
  const onboardes = agentPipeline.find((c) => c.label === "Onboardé")?.cards.length ?? 0;

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Prospection</h1>
        <Pill on className="rounded-xl">+ Ajouter un club</Pill>
      </div>
      <p className="mt-1 px-1 text-[12px] text-v2-muted">
        {total} clubs suivis · {onboardes} onboardés — fais glisser pour voir les colonnes.
      </p>

      {/* Objectif du mois */}
      <Card
        className="flex items-center gap-3"
        style={{
          background: "linear-gradient(120deg,rgba(234,88,12,.10),rgba(234,88,12,.03))",
          borderColor: "rgba(234,88,12,.3)",
        }}
      >
        <span className="grid h-10 w-10 flex-none place-items-center rounded-xl text-lg" style={{ background: "linear-gradient(135deg,#FF7A45,#C2410C)" }}>
          🎯
        </span>
        <div className="flex-1">
          <b className="text-[13px]">Objectif décembre : 3 clubs onboardés</b>
          <div className="mt-1.5 flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: "var(--color-v2-field)" }}>
              <div className="h-full rounded-full" style={{ width: "66%", background: "linear-gradient(90deg,var(--color-v2-orange),#FFB08A)" }} />
            </div>
            <span className="font-display text-[15px] text-v2-orange">2/3</span>
          </div>
        </div>
      </Card>

      {/* Pipeline clubs */}
      <div className="-mx-4 mt-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-3">
          {agentPipeline.map((col) => (
            <div key={col.label} className="w-[238px] flex-none">
              <div className="flex items-center justify-between px-0.5 pb-2.5">
                <Eyebrow>{col.label}</Eyebrow>
                <span className="font-display text-[18px]" style={{ color: col.countColor }}>
                  {col.cards.length}
                </span>
              </div>
              <div
                className="flex min-h-[120px] flex-col gap-2.5 rounded-2xl border p-2.5"
                style={{ background: col.tint, borderColor: col.border }}
              >
                {col.cards.map((c) => (
                  <Link key={c.id} href={`/demo/agent/clubs/${c.id}`} className="block">
                    <div
                      className="rounded-xl border p-[11px] transition-transform hover:-translate-y-0.5"
                      style={{ background: "var(--color-v2-panel)", borderColor: "var(--color-v2-line)" }}
                    >
                      <div className="flex items-center gap-2">
                        <Avatar initials={c.name.split(" ").map((w) => w[0]).join("").slice(0, 3)} tone={c.tone} size={28} radius={9} fontSize={9} />
                        <div className="min-w-0">
                          <b className="text-[12.5px]">{c.name}</b>
                          <p className="text-[10.5px] text-v2-muted">
                            {c.city} · {c.level}
                          </p>
                        </div>
                      </div>
                      <p className="mt-2 text-[10.5px] leading-snug text-v2-muted-2">{c.note}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rappel méthodo */}
      <Card>
        <Eyebrow>La méthode</Eyebrow>
        <div className="mt-2.5 flex flex-col gap-2">
          {[
            "1. Identifier le club et son président (Ligue, réseau)",
            "2. Appeler pour comprendre leur fonctionnement",
            "3. Noter tout dans la fiche club (budget, habitudes, décideur)",
            "4. Créer leurs recherches à leur place — ils reçoivent les joueurs",
          ].map((s) => (
            <p key={s} className="text-[12px] leading-snug text-v2-muted">
              {s}
            </p>
          ))}
        </div>
      </Card>
    </main>
  );
}
