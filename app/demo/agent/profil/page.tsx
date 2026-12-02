import { Chip, Eyebrow, Card, Progress, Avatar } from "@/components/demo/ui";

const stats = [
  { value: "2", label: "Clubs onboardés" },
  { value: "9", label: "Prospects actifs" },
  { value: "5", label: "Recherches créées" },
  { value: "3", label: "Recrutements signés" },
];

const commissions = [
  { club: "Saran HB", detail: "Arrière droit signé · Proligue", amount: "1 500 €", status: "Versée", tone: "green" as const },
  { club: "Chambéry SH", detail: "Demi-centre signé · LNH", amount: "2 000 €", status: "Versée", tone: "green" as const },
  { club: "Chambéry SH", detail: "Gardien signé · LNH", amount: "1 800 €", status: "En cours", tone: "gold" as const },
];

export default function AgentProfil() {
  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Espace Agent</h1>
        <Chip tone="gold">Agent certifié</Chip>
      </div>

      {/* Identité */}
      <Card className="flex items-center gap-3.5">
        <Avatar initials="MD" tone="gold" size={52} radius={16} fontSize={16} />
        <div className="min-w-0 flex-1">
          <b className="text-[15px]">Milan D.</b>
          <p className="mt-0.5 text-[12px] text-v2-muted">
            Agent HandballConnect · Auvergne-Rhône-Alpes
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Progress value={66} className="h-1.5 flex-1" />
            <span className="text-[11px] font-bold text-v2-muted">Objectif 2/3</span>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <Card>
        <Eyebrow>Mon activité</Eyebrow>
        <div className="mt-3 grid grid-cols-2 gap-x-2 gap-y-4 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-[30px] leading-none">{s.value}</div>
              <Eyebrow className="mt-1">{s.label}</Eyebrow>
            </div>
          ))}
        </div>
      </Card>

      {/* Commissions */}
      <Card>
        <div className="flex items-baseline justify-between">
          <Eyebrow>Commissions au recrutement</Eyebrow>
          <span className="font-display text-[20px] text-v2-green">5 300 €</span>
        </div>
        <div className="mt-3 flex flex-col">
          {commissions.map((c, i) => (
            <div key={c.detail} className={`flex items-center gap-3 py-2.5 ${i < commissions.length - 1 ? "border-b border-v2-line" : ""}`}>
              <div className="min-w-0 flex-1">
                <b className="text-[12.5px]">{c.club}</b>
                <p className="text-[11px] text-v2-muted">{c.detail}</p>
              </div>
              <b className="text-[13px]">{c.amount}</b>
              <Chip tone={c.tone} className="text-[10px]">{c.status}</Chip>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[11px] leading-snug text-v2-muted-2">
          Commission due à la signature du joueur présenté par l&apos;agent, versée par le club.
        </p>
      </Card>

      {/* Prochaines actions */}
      <Card
        style={{
          background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))",
          borderColor: "rgba(14,116,144,.3)",
        }}
      >
        <Eyebrow style={{ color: "var(--color-v2-cyan)" }}>Cette semaine</Eyebrow>
        <div className="mt-2.5 flex flex-col gap-2">
          {[
            "Rappeler Dijon HB — jeudi 18 h (président)",
            "Visite gymnase Poitiers HB — mardi 19 h",
            "Relancer Martigues HB avec la grille tarifaire",
          ].map((a) => (
            <p key={a} className="flex gap-2 text-[12.5px] leading-snug text-v2-text/85">
              <span className="text-v2-cyan">→</span> {a}
            </p>
          ))}
        </div>
      </Card>
    </main>
  );
}
