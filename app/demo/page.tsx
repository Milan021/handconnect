import Link from "next/link";
import { LogoFull } from "@/components/ui/Logo";

export default function DemoHome() {
  return (
    <main className="flex min-h-[calc(100dvh-8rem)] flex-col justify-center py-10">
      <div className="text-center">
        <span className="inline-flex">
          <LogoFull size={40} tone="dark" />
        </span>
      </div>

      <h1 className="mt-10 text-center font-display text-[52px] leading-[0.95] tracking-[0.02em]">
        Qui es-tu <span className="text-v2-cyan">?</span>
      </h1>
      <p className="mx-auto mt-3 max-w-[300px] text-center text-[13.5px] leading-relaxed text-v2-muted">
        Choisis ton espace — toute l’expérience s’adapte à ton rôle.
      </p>

      <div className="mt-9 flex flex-col gap-4">
        <Link
          href="/demo/joueur"
          className="group flex items-center gap-4 rounded-[20px] border border-v2-cyan/30 p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(14,116,144,.4)]"
          style={{
            background: "linear-gradient(140deg,#FFFFFF,#EDF1F7 70%)",
            boxShadow: "0 12px 32px -20px rgba(13,30,58,.2)",
          }}
        >
          <span
            className="grid h-[52px] w-[52px] flex-none place-items-center rounded-2xl text-2xl"
            style={{ background: "linear-gradient(135deg,#3AD8F0,#0E3A45)" }}
          >
            🏃
          </span>
          <span className="flex-1">
            <span className="block text-[16px] font-extrabold">Je suis joueur</span>
            <span className="mt-1 block text-[12px] leading-snug text-v2-muted">
              Ta carte vivante, tes stats, les clubs qui te matchent
            </span>
          </span>
          <span className="text-lg font-bold text-v2-cyan transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>

        <Link
          href="/demo/club"
          className="group flex items-center gap-4 rounded-[20px] border border-v2-orange/30 p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(234,88,12,.4)]"
          style={{
            background: "linear-gradient(140deg,#FFFFFF,#EDF1F7 70%)",
            boxShadow: "0 12px 32px -20px rgba(13,30,58,.2)",
          }}
        >
          <span
            className="grid h-[52px] w-[52px] flex-none place-items-center rounded-2xl text-2xl"
            style={{ background: "linear-gradient(135deg,#FF7A45,#4A2312)" }}
          >
            🛡️
          </span>
          <span className="flex-1">
            <span className="block text-[16px] font-extrabold">Je suis un club</span>
            <span className="mt-1 block text-[12px] leading-snug text-v2-muted">
              Ton pipeline de recrutement, tes annonces, ton label réactif
            </span>
          </span>
          <span className="text-lg font-bold text-v2-orange transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>

        <Link
          href="/demo/agent"
          className="group flex items-center gap-4 rounded-[20px] border border-v2-gold/30 p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(184,137,43,.4)]"
          style={{
            background: "linear-gradient(140deg,#FFFFFF,#EDF1F7 70%)",
            boxShadow: "0 12px 32px -20px rgba(13,30,58,.2)",
          }}
        >
          <span
            className="grid h-[52px] w-[52px] flex-none place-items-center rounded-2xl text-2xl"
            style={{ background: "linear-gradient(135deg,#F2C14E,#B8892B)" }}
          >
            💼
          </span>
          <span className="flex-1">
            <span className="block text-[16px] font-extrabold">Je suis agent</span>
            <span className="mt-1 block text-[12px] leading-snug text-v2-muted">
              Prospecte les clubs, configure leurs recherches, touche ta commission
            </span>
          </span>
          <span className="text-lg font-bold text-v2-gold transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>

      <p className="mt-10 text-center text-[11px] text-v2-muted-2">
        Démo V2 — données fictives, rien n’est enregistré.
      </p>
    </main>
  );
}
