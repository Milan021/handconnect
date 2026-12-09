import { Chip, Eyebrow, Card, Avatar, Pill } from "@/components/demo/ui";
import { LogoutButton } from "@/components/LogoutButton";
import { club } from "@/lib/demo/data";

export default function ProfilClub() {
  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Profil club</h1>
        <Chip tone="gold">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5Z" />
          </svg>
          Club réactif
        </Chip>
      </div>

      {/* Identité */}
      <Card className="flex items-center gap-3.5">
        <Avatar initials={club.short} tone="blue" size={52} radius={16} fontSize={16} />
        <div className="min-w-0 flex-1">
          <b className="text-[15px]">{club.name}</b>
          <p className="mt-0.5 text-[12px] text-v2-muted">
            {club.leagueShort} · {club.city}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Chip tone="green" className="text-[10px]">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Club vérifié FFHB
            </Chip>
          </div>
        </div>
      </Card>

      {/* Présentation */}
      <Card>
        <Eyebrow>Présentation</Eyebrow>
        <p className="mt-2 text-[13px] leading-[1.6] text-v2-text">{club.presentation}</p>
      </Card>

      {/* Localisation */}
      <Card>
        <Eyebrow>Localisation</Eyebrow>
        <div className="mt-3 flex items-center gap-3">
          <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-xl border border-v2-line bg-v2-field text-v2-cyan">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </span>
          <div>
            <b className="text-[13.5px]">{club.city}</b>
            <p className="mt-0.5 text-[12px] text-v2-muted">{club.venue}</p>
          </div>
        </div>
      </Card>

      {/* Points forts */}
      <Card>
        <Eyebrow>Nos points forts</Eyebrow>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {club.strengths.map((s) => (
            <Chip key={s} tone="green">
              {s}
            </Chip>
          ))}
          <Pill className="border-dashed px-2.5 py-[5px] text-[11px]">+ Ajouter</Pill>
        </div>
        <p className="mt-2.5 text-[11.5px] text-v2-muted">
          Affichés sur tes annonces — ce sont eux qui attirent les joueurs.
        </p>
      </Card>

      {/* Recherches */}
      <Card>
        <div className="flex items-baseline justify-between">
          <Eyebrow>Nos recherches</Eyebrow>
          <span className="text-[11px] font-bold text-v2-cyan">{club.searches.length} postes</span>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {club.searches.map((s) => (
            <div
              key={s.title}
              className="flex items-center gap-2.5 rounded-xl border border-v2-line bg-v2-field px-3 py-2.5"
            >
              <div className="min-w-0 flex-1">
                <b className="text-[13px]">{s.title}</b>
              </div>
              <Chip tone="cyan" className="text-[10px]">
                {s.level}
              </Chip>
              {s.urgent && (
                <Chip tone="orange" className="text-[10px]">
                  Urgent
                </Chip>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-[14px] border border-v2-line bg-v2-field py-[11px] text-[12.5px] font-bold text-v2-text"
        >
          + Publier une recherche
        </button>
      </Card>

      {/* Reconversion & partenaires */}
      <Card style={{ borderColor: "rgba(52,211,153,.3)" }}>
        <Eyebrow style={{ color: "rgba(52,211,153,.8)" }}>Reconversion & partenaires</Eyebrow>
        <p className="mt-2 text-[12px] leading-[1.55] text-v2-muted">
          Tes partenaires proposent emploi et alternance à tes joueurs — un argument massif
          pour attirer les profils ambitieux.
        </p>
        {club.partners.map((p) => (
          <div
            key={p.title}
            className="mt-3 flex items-start gap-3 rounded-xl border border-v2-line bg-v2-field p-3"
          >
            <Avatar initials={p.short} tone="green" size={38} radius={11} fontSize={11} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <b className="text-[13px]">{p.title}</b>
                <Chip tone="green" className="text-[10px]">
                  Emploi
                </Chip>
              </div>
              <p className="mt-0.5 text-[11.5px] text-v2-muted">{p.detail}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.perks.map((perk) => (
                  <Chip key={perk} tone="cyan" className="text-[10px]">
                    {perk}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-[14px] border border-v2-line bg-v2-field py-[11px] text-[12.5px] font-bold text-v2-text"
        >
          Proposer un partenariat
        </button>
      </Card>

      <button
        type="button"
        className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold text-[#04222B]"
        style={{
          background: "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)",
          boxShadow: "0 8px 24px -8px rgba(58,216,240,.5)",
        }}
      >
        Enregistrer
      </button>

      <LogoutButton />
    </main>
  );
}
