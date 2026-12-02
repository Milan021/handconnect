import Link from "next/link";
import { notFound } from "next/navigation";
import { Chip, Eyebrow, Card, Avatar } from "@/components/demo/ui";
import { prospectDetails } from "@/lib/demo/data";

export default async function ClubDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const club = prospectDetails[id] ?? prospectDetails.poitiers;
  if (!club) notFound();

  return (
    <main className="pt-6">
      {/* En-tête */}
      <div className="flex items-center gap-3 px-1">
        <Link href="/demo/agent/prospection" className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] border border-v2-line bg-v2-field text-v2-muted">
          ←
        </Link>
        <Avatar initials={club.name.split(" ").map((w) => w[0]).join("").slice(0, 3)} tone="blue" size={44} radius={13} fontSize={12} />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[19px] font-extrabold tracking-tight">{club.name}</h1>
          <p className="text-[12px] text-v2-muted">
            {club.city} · {club.level}
          </p>
        </div>
        <Chip tone="gold">En discussion</Chip>
      </div>

      {/* Infos clés */}
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {[
          { label: "Gymnase", value: club.venue },
          { label: "Effectif", value: club.effectif },
          { label: "Budget", value: club.budget },
          { label: "Niveau", value: club.level },
        ].map((f) => (
          <div key={f.label} className="rounded-xl border border-v2-line bg-v2-field px-3 py-2.5">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-v2-muted-2">{f.label}</p>
            <p className="mt-0.5 text-[12.5px] font-semibold leading-snug">{f.value}</p>
          </div>
        ))}
      </div>

      {/* Interlocuteur */}
      <Card>
        <Eyebrow>Interlocuteur</Eyebrow>
        <div className="mt-2.5 flex items-center gap-3">
          <Avatar initials={club.contact.name.split(" ").map((w) => w[0]).join("")} tone="cyan" size={40} radius={12} fontSize={12} />
          <div className="min-w-0 flex-1">
            <b className="text-[13.5px]">{club.contact.name}</b>
            <p className="text-[11.5px] text-v2-muted">{club.contact.role}</p>
          </div>
          <Chip tone="cyan" className="text-[10px]">Décideur</Chip>
        </div>
        <div className="mt-3 flex gap-2">
          <span className="flex-1 rounded-[10px] border border-v2-line bg-v2-field px-3 py-2 text-center text-[11.5px] font-semibold text-v2-muted">
            📞 {club.contact.phone}
          </span>
          <span className="flex-1 truncate rounded-[10px] border border-v2-line bg-v2-field px-3 py-2 text-center text-[11.5px] font-semibold text-v2-muted">
            ✉️ {club.contact.email}
          </span>
        </div>
      </Card>

      {/* Fonctionnement du club */}
      <Card>
        <Eyebrow>Le fonctionnement du club — tes notes</Eyebrow>
        <div className="mt-3 flex flex-col gap-2">
          {club.fonctionnement.map((n) => (
            <div key={n} className="flex gap-2.5 text-[12.5px] leading-snug">
              <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-v2-cyan" />
              <span className="text-v2-text/85">{n}</span>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-[12px] border border-dashed border-v2-muted-2/40 bg-v2-field py-2.5 text-[12px] font-bold text-v2-muted"
        >
          + Ajouter une note
        </button>
      </Card>

      {/* Historique */}
      <Card>
        <Eyebrow>Historique des échanges</Eyebrow>
        <div className="mt-3 flex flex-col">
          {club.historique.map((h, i) => (
            <div key={h.date} className="flex gap-3">
              <div className="flex flex-none flex-col items-center">
                <span className={`h-2.5 w-2.5 rounded-full ${i === club.historique.length - 1 ? "bg-v2-cyan" : "bg-v2-muted-2"}`} />
                {i < club.historique.length - 1 && <span className="w-0.5 flex-1 bg-v2-line" />}
              </div>
              <div className={i < club.historique.length - 1 ? "pb-3.5" : ""}>
                <b className="text-[12px] text-v2-cyan">{h.date}</b>
                <p className="text-[12.5px] text-v2-muted">{h.event}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Actions */}
      <Link
        href="/demo/club/publier"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-[14px] py-3.5 text-[14px] font-extrabold text-[#2B1004]"
        style={{
          background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)",
          boxShadow: "0 8px 24px -8px rgba(234,88,12,.5)",
        }}
      >
        + Créer une recherche pour ce club
      </Link>
      <p className="mt-2 text-center text-[11px] text-v2-muted-2">
        Le club reçoit les candidatures — il n'a rien à faire.
      </p>
    </main>
  );
}
