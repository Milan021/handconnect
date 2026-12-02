import type { CSSProperties, ReactNode } from "react";
import { avatarGradients, type AvatarTone } from "@/lib/demo/data";

/* Petits composants du design system V2 (maquettes validées) */

export function Eyebrow({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <p
      className={`text-[10px] font-extrabold uppercase tracking-[0.16em] text-v2-muted-2 ${className}`}
      style={style}
    >
      {children}
    </p>
  );
}

export function Card({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`mt-3.5 rounded-[20px] border border-v2-line p-4 ${className}`}
      style={{
        background: "linear-gradient(160deg,var(--color-v2-panel),var(--color-v2-navy-mid))",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const chipTones = {
  cyan: "text-v2-cyan bg-v2-cyan/10 border-v2-cyan/25",
  orange: "text-v2-orange bg-v2-orange/10 border-v2-orange/25",
  green: "text-v2-green bg-v2-green/10 border-v2-green/25",
  gold: "text-v2-gold bg-v2-gold/10 border-v2-gold/25",
} as const;

export function Chip({
  children,
  tone = "cyan",
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof chipTones;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[5px] rounded-lg border px-2.5 py-[5px] text-[11px] font-semibold ${chipTones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Pill({
  children,
  on = false,
  className = "",
}: {
  children: ReactNode;
  on?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-[13px] py-2 text-[12px] font-semibold ${
        on
          ? "border-v2-cyan bg-v2-cyan font-bold text-white"
          : "border-v2-line bg-v2-field text-v2-muted"
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function Progress({
  value,
  className = "",
  style,
  orange = false,
}: {
  value: number;
  className?: string;
  style?: CSSProperties;
  orange?: boolean;
}) {
  return (
    <div
      className={`h-2 overflow-hidden rounded-full ${className}`}
      style={{ background: "var(--color-v2-field)", ...style }}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `${value}%`,
          background: orange
            ? "linear-gradient(90deg,var(--color-v2-orange),#FFB08A)"
            : "linear-gradient(90deg,var(--color-v2-blue),var(--color-v2-cyan))",
        }}
      />
    </div>
  );
}

export function Avatar({
  initials,
  tone,
  size = 42,
  radius = 12,
  fontSize = 13,
  className = "",
}: {
  initials: string;
  tone: AvatarTone;
  size?: number;
  radius?: number;
  fontSize?: number;
  className?: string;
}) {
  return (
    <span
      className={`grid flex-none place-items-center font-black ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: avatarGradients[tone],
        fontSize,
        color: tone === "gold" ? "#1A1405" : undefined,
      }}
    >
      {initials}
    </span>
  );
}

/* Badge statut administratif — critère décisif pour les clubs amateurs */
export function WorkStatusBadge({
  status,
  className = "",
}: {
  status?: string | null;
  className?: string;
}) {
  if (status === "francais_ue") {
    return (
      <Chip tone="green" className={className}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        Français / UE — aucune démarche
      </Chip>
    );
  }
  if (status === "titre_sejour") {
    return (
      <Chip tone="green" className={className}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        Papiers à jour
      </Chip>
    );
  }
  if (status === "visa_requis") {
    return (
      <Chip tone="orange" className={className}>
        Visa à prévoir
      </Chip>
    );
  }
  return null;
}
