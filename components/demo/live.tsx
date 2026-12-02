"use client";

import { useEffect, useState } from "react";

function diffParts(targetIso: string) {
  const ms = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms % 86_400_000) / 3_600_000),
    minutes: Math.floor((ms % 3_600_000) / 60_000),
  };
}

/** Nombre de jours avant une date, recalculé côté client. */
export function DaysUntil({ targetIso }: { targetIso: string }) {
  const [days, setDays] = useState(() => diffParts(targetIso).days);
  useEffect(() => {
    const tick = () => setDays(diffParts(targetIso).days);
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [targetIso]);
  return <>{days}</>;
}

/** Progression (0-100) dans une fenêtre de dates, recalculée côté client. */
export function WindowProgress({
  openingIso,
  deadlineIso,
}: {
  openingIso: string;
  deadlineIso: string;
}) {
  const compute = () => {
    const open = new Date(openingIso).getTime();
    const end = new Date(deadlineIso).getTime();
    const now = Date.now();
    return Math.min(100, Math.max(2, ((now - open) / (end - open)) * 100));
  };
  const [value, setValue] = useState(compute);
  useEffect(() => {
    const id = setInterval(() => setValue(compute()), 60_000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openingIso, deadlineIso]);
  return (
    <div className="h-2 overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full rounded-full"
        style={{
          width: `${value}%`,
          background: "linear-gradient(90deg,var(--color-v2-orange),#FFB08A)",
        }}
      />
    </div>
  );
}

/** Légende de la fenêtre de mercato, adaptée à la période en cours. */
export function WindowCaption({
  openingIso,
  playersMoved,
}: {
  openingIso: string;
  playersMoved: number;
}) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const compute = () => setOpen(Date.now() >= new Date(openingIso).getTime());
    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, [openingIso]);

  // Texte neutre le temps de l'hydratation
  if (open === null) {
    return (
      <p className="mt-2 text-[11px] text-v2-muted">
        <b className="text-v2-text">{playersMoved} joueurs</b> déjà en mouvement
      </p>
    );
  }
  return (
    <p className="mt-2 text-[11px] text-v2-muted">
      {open ? (
        <>
          ▼ Aujourd’hui — la fenêtre est ouverte,{" "}
          <b className="text-v2-text">{playersMoved} joueurs</b> ont déjà bougé
        </>
      ) : (
        <>
          ▼ Ouverture le 1er mai —{" "}
          <b className="text-v2-text">{playersMoved} joueurs</b> déjà en discussion
        </>
      )}
    </p>
  );
}

/** Compte à rebours jours / heures / min, façon maquette mercato. */
export function Countdown({ targetIso }: { targetIso: string }) {
  const [t, setT] = useState(() => diffParts(targetIso));
  useEffect(() => {
    const tick = () => setT(diffParts(targetIso));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, [targetIso]);

  const blocks = [
    { value: t.days, label: "Jours", color: "var(--color-v2-orange)" },
    { value: t.hours, label: "Heures" },
    { value: t.minutes, label: "Min" },
  ];

  return (
    <div className="mt-3.5 flex justify-center gap-[18px]">
      {blocks.map((b, i) => (
        <div key={b.label} className="flex items-start gap-[18px]">
          {i > 0 && (
            <span className="font-display text-[44px] leading-none" style={{ color: "rgba(11,21,38,.15)" }}>:</span>
          )}
          <div>
            <div
              className="font-display text-[56px] leading-[0.9]"
              style={
                b.color
                  ? { color: b.color, textShadow: "0 6px 30px rgba(255,122,69,.4)" }
                  : undefined
              }
            >
              {String(b.value).padStart(2, "0")}
            </div>
            <p className="mt-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-v2-muted-2">
              {b.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
