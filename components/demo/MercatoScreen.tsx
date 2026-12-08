import { Chip, Eyebrow, Card, Progress, Avatar } from "@/components/demo/ui";
import { Countdown, WindowProgress, WindowCaption } from "@/components/demo/live";
import { mercato } from "@/lib/demo/data";

export function MercatoScreen() {
  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">
          Mercato <span className="text-v2-orange">{mercato.edition}</span>
        </h1>
        <Chip tone="orange">{mercato.league}</Chip>
      </div>

      {/* Compte à rebours */}
      <div
        className="relative mt-3.5 overflow-hidden rounded-3xl border px-[18px] py-[22px] text-center"
        style={{
          borderColor: "rgba(234,88,12,.35)",
          background:
            "radial-gradient(400px 240px at 50% -20%, rgba(234,88,12,.12), transparent 60%), linear-gradient(160deg,#FFFFFF,#EDF1F7 75%)",
          boxShadow: "0 24px 60px -30px rgba(13,30,58,.25)",
        }}
      >
        <Eyebrow style={{ color: "rgba(234,88,12,.9)" }}>
          Deadline day — 30 juin, 23 h 59
        </Eyebrow>
        <Countdown targetIso={mercato.deadlineIso} />

        {/* Fenêtre */}
        <div className="mt-5">
          <div className="flex justify-between text-[10px] font-bold tracking-[0.08em] text-v2-muted-2">
            <span>OUVERTURE · 1ER MAI</span>
            <span className="text-v2-orange">DEADLINE · 30 JUIN</span>
          </div>
          <div className="mt-2">
            <WindowProgress
              openingIso={mercato.openingIso}
              deadlineIso={mercato.deadlineIso}
            />
          </div>
          <WindowCaption
            openingIso={mercato.openingIso}
            playersMoved={mercato.playersMoved}
          />
        </div>
      </div>

      {/* Défi */}
      <Card>
        <div className="flex items-center justify-between">
          <Eyebrow>Défi de saison</Eyebrow>
          <Chip tone="gold">{mercato.challenge.xp}</Chip>
        </div>
        <b className="mt-2 block text-[14.5px]">{mercato.challenge.title}</b>
        <div className="mt-3 flex items-center gap-2.5">
          <Progress
            value={(mercato.challenge.progress / mercato.challenge.total) * 100}
            className="flex-1"
          />
          <span className="font-display text-[18px] text-v2-cyan">
            {mercato.challenge.progress}/{mercato.challenge.total}
          </span>
        </div>
        <p className="mt-2 text-[11.5px] text-v2-muted">{mercato.challenge.reward}</p>
      </Card>

      {/* Fil des mouvements */}
      <div className="flex items-baseline justify-between px-1 pt-6">
        <h2 className="text-[15px] font-extrabold">Derniers mouvements</h2>
        <Chip tone="orange" className="text-[10px]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-v2-orange" /> En direct
        </Chip>
      </div>
      <p className="px-1 pt-1 text-[11px] text-v2-muted-2">
        Identités anonymisées jusqu'à l'officialisation par le club.
      </p>

      <Card className="px-4 py-1.5">
        <div className="flex flex-col">
          {mercato.movements.map((m, i) => (
            <div
              key={m.player}
              className={`flex items-center gap-[11px] py-[11px] ${
                i < mercato.movements.length - 1 ? "border-b border-v2-line" : ""
              }`}
            >
              <Avatar initials={m.initials} tone={m.tone} size={30} radius={9} fontSize={10} />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px]">
                  <b>{m.player}</b> <span className="text-v2-muted-2">→</span> <b>{m.to}</b>
                </p>
                <p className="text-[10.5px] text-v2-muted">{m.detail}</p>
              </div>
              <Chip tone={m.statusTone} className="text-[10px]">
                {m.status}
              </Chip>
            </div>
          ))}
        </div>
      </Card>

      {/* Awards */}
      <Card
        className="flex items-center gap-3"
        style={{
          background: "linear-gradient(120deg,rgba(242,193,78,.14),rgba(242,193,78,.03))",
          borderColor: "rgba(242,193,78,.3)",
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F2C14E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
          <path d="M8 21h8m-4-4v4M7 4h10v6a5 5 0 0 1-10 0Z" />
          <path d="M7 6H4a2 2 0 0 0 0 4h3m10-4h3a2 2 0 0 1 0 4h-3" />
        </svg>
        <div className="flex-1">
          <b className="text-[13px] text-v2-gold">Awards de fin de mercato</b>
          <p className="mt-0.5 text-[12px] text-v2-muted">{mercato.awards}</p>
        </div>
      </Card>

      <button
        type="button"
        className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold text-[#2B1004]"
        style={{
          background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)",
          boxShadow: "0 8px 24px -8px rgba(255,122,69,.5)",
        }}
      >
        Publie ta place dispo
      </button>
    </main>
  );
}
