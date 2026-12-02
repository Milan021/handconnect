import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tarifs — HandballConnect",
  description:
    "Gratuit pour les joueuses et joueurs. Les clubs et les entreprises paient pour la valeur : pipeline de recrutement, visibilité, reconversion.",
};

const playerPlans = [
  {
    name: "Gratuit",
    price: "0 €",
    period: "pour toujours",
    desc: "Tout ce qu'il faut pour exister aux yeux des clubs.",
    features: [
      "Carte vivante + carrière illimitée",
      "Matching avec les clubs qui recrutent",
      "Candidatures en 1 clic",
      "Messagerie avec les clubs",
      "Mise à jour de carrière illimitée",
    ],
    cta: "Créer mon profil gratuit",
    href: "/register?role=joueur",
    highlight: false,
  },
  {
    name: "Pass Pro",
    price: "4,90 €",
    period: "/mois · ou 39 €/an",
    desc: "Pour être vu en premier quand un club recrute.",
    features: [
      "Tout le plan Gratuit, plus :",
      "Vidéo de jeu hébergée sur ta carte",
      "Mise en avant dans les recherches clubs",
      "Badge « Profil vérifié » renforcé",
      "Alertes prioritaires (nouvelles annonces à ton poste)",
      "Export CV sportif en PDF",
    ],
    cta: "Passer Pro",
    href: "/register?role=joueur&plan=pro",
    highlight: true,
    note: "Tarif adapté au pouvoir d'achat hors Europe",
  },
];

const clubPlans = [
  {
    name: "Découverte",
    price: "0 €",
    period: "pour tester",
    desc: "Pour publier ta première annonce et découvrir le pipeline.",
    features: [
      "1 annonce active",
      "5 profils joueurs consultés / mois",
      "Pipeline Kanban (3 cartes)",
      "Messagerie de base",
    ],
    cta: "Commencer gratuitement",
    href: "/register?role=club",
    highlight: false,
  },
  {
    name: "Standard",
    price: "49 €",
    period: "/mois · sans engagement",
    desc: "Pour les clubs qui recrutent sérieusement, chaque saison.",
    features: [
      "Annonces illimitées",
      "Profils consultés illimités",
      "Pipeline Kanban illimité + rappels d'essai",
      "Alertes candidats à tes postes",
      "Label « Club réactif » éligible",
    ],
    cta: "Recruter en Standard",
    href: "/register?role=club&plan=standard",
    highlight: true,
  },
  {
    name: "Pro",
    price: "149 €",
    period: "/mois · sans engagement",
    desc: "Pour les clubs pro et les staffs structurés.",
    features: [
      "Tout le plan Standard, plus :",
      "Annonces mises en avant (badge + tête de liste)",
      "Analytics : vues, taux de réponse, sourcing",
      "Comptes staff multiples (4 inclus)",
      "Support prioritaire",
    ],
    cta: "Passer en Pro",
    href: "/register?role=club&plan=pro",
    highlight: false,
  },
];

function Check() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 flex-none text-v2-green"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function PlanCard({
  plan,
  accent,
}: {
  plan: (typeof playerPlans)[number];
  accent: string;
}) {
  return (
    <div
      className={`relative flex flex-col rounded-3xl border p-7 ${
        plan.highlight ? "border-v2-cyan/40" : "border-v2-line"
      }`}
      style={{
        background: plan.highlight
          ? "linear-gradient(160deg,rgba(58,216,240,.08),var(--color-v2-navy-mid))"
          : "linear-gradient(160deg,var(--color-v2-panel),var(--color-v2-navy-mid))",
        boxShadow: plan.highlight
          ? "0 24px 60px -30px rgba(58,216,240,.35)"
          : undefined,
      }}
    >
      {plan.highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-v2-cyan px-3.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-[#04222B]">
          Recommandé
        </span>
      )}
      <h3 className="text-[15px] font-extrabold text-v2-text">{plan.name}</h3>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-[48px] leading-none" style={{ color: accent }}>
          {plan.price}
        </span>
        <span className="text-[12px] text-v2-muted">{plan.period}</span>
      </div>
      <p className="mt-2 text-[12.5px] leading-snug text-v2-muted">{plan.desc}</p>
      <ul className="mt-5 flex flex-1 flex-col gap-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-[13px] leading-snug text-v2-text/85">
            <Check />
            {f}
          </li>
        ))}
      </ul>
      {"note" in plan && plan.note && (
        <p className="mt-4 text-[11px] text-v2-muted-2">🌍 {plan.note}</p>
      )}
      <Link
        href={plan.href}
        className={`mt-6 block rounded-xl py-3 text-center text-[13.5px] font-extrabold transition-transform hover:-translate-y-0.5 ${
          plan.highlight ? "text-[#04222B]" : "border border-v2-line bg-v2-field text-v2-text"
        }`}
        style={
          plan.highlight
            ? {
                background: "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)",
                boxShadow: "0 8px 24px -8px rgba(58,216,240,.5)",
              }
            : undefined
        }
      >
        {plan.cta}
      </Link>
    </div>
  );
}

export default function TarifsPage() {
  return (
    <main className="bg-v2-board px-5 pb-24 pt-28 text-v2-text">
      {/* En-tête */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.18em] text-v2-cyan">
          Tarifs
        </p>
        <h1 className="font-display text-[clamp(44px,7vw,72px)] leading-[0.92]">
          Gratuit pour les joueurs.
          <br />
          <span className="bg-gradient-to-r from-hc-orange to-hc-gold bg-clip-text text-transparent">
            Rentable pour les clubs.
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-v2-muted">
          La mise à jour de ta carrière reste gratuite, pour toujours — c&apos;est
          ce qui rend le matching meilleur pour tout le monde. Les clubs et les
          entreprises paient pour la visibilité et le temps gagné.
        </p>
      </div>

      {/* Joueurs */}
      <section className="mx-auto mt-16 max-w-4xl">
        <h2 className="mb-6 flex items-center gap-3 text-[18px] font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl text-lg" style={{ background: "linear-gradient(135deg,#3AD8F0,#0E3A45)" }}>
            🏃
          </span>
          Pour les joueuses &amp; joueurs
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {playerPlans.map((p) => (
            <PlanCard key={p.name} plan={p} accent={p.highlight ? "#3AD8F0" : "#EFF5FD"} />
          ))}
        </div>
      </section>

      {/* Clubs */}
      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="mb-6 flex items-center gap-3 text-[18px] font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl text-lg" style={{ background: "linear-gradient(135deg,#FF7A45,#4A2312)" }}>
            🛡️
          </span>
          Pour les clubs
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {clubPlans.map((p) => (
            <PlanCard key={p.name} plan={p} accent={p.highlight ? "#3AD8F0" : "#EFF5FD"} />
          ))}
        </div>
        <p className="mt-4 text-[12px] text-v2-muted-2">
          À titre de comparaison : un outil de scouting classique coûte plusieurs
          milliers d&apos;euros par an. Le pipeline HandballConnect, c&apos;est 10× moins.
        </p>
      </section>

      {/* Entreprises */}
      <section className="mx-auto mt-16 max-w-4xl">
        <div
          className="flex flex-col items-center gap-5 rounded-3xl border p-8 text-center sm:flex-row sm:text-left"
          style={{
            borderColor: "rgba(52,211,153,.3)",
            background: "linear-gradient(120deg,rgba(52,211,153,.08),rgba(52,211,153,.02))",
          }}
        >
          <span className="grid h-14 w-14 flex-none place-items-center rounded-2xl text-3xl" style={{ background: "linear-gradient(135deg,#34D399,#0C3325)" }}>
            🏢
          </span>
          <div className="flex-1">
            <h2 className="text-[17px] font-extrabold">Entreprises : recrutez des profils d&apos;exception</h2>
            <p className="mt-1 text-[13.5px] leading-relaxed text-v2-muted">
              Les joueuses et joueurs professionnels sont vos futurs collaborateurs :
              rigueur, esprit d&apos;équipe, gestion de la pression. Accédez aux profils
              en reconversion via l&apos;offre entreprise.
            </p>
          </div>
          <Link
            href="/entreprise"
            className="flex-none rounded-xl px-6 py-3 text-[13.5px] font-extrabold text-[#06281C] transition-transform hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg,var(--color-v2-green),#18A874)",
              boxShadow: "0 8px 24px -8px rgba(52,211,153,.5)",
            }}
          >
            Découvrir l&apos;offre →
          </Link>
        </div>
      </section>

      {/* Réassurance */}
      <section className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[12.5px] text-v2-muted">
        {["Sans engagement", "Résiliable en 1 clic", "Facture automatique", "Paiement sécurisé Stripe", "TVA incluse"].map((r) => (
          <span key={r} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-v2-cyan" />
            {r}
          </span>
        ))}
      </section>
    </main>
  );
}
