"use client";

import { useState } from "react";
import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLang } from "@/lib/i18n";

const NAVY = "#0E1B33";
const ORANGE = "#E8590C";
const CREAM = "#F4EFE6";
const MINT_BG = "#DCE9E2";
const MINT_TXT = "#2A7A6B";

/* ── Contenu ────────────────────────────────────────────── */

const heroContent = {
  joueur: {
    pitch: "Montre ton niveau aux clubs qui recrutent à ton poste, et reçois leurs propositions directement.",
    points: [
      "Un profil vérifié, mis à jour après chaque match",
      "Des alertes dès qu'un club cherche ton poste",
      "Ta reconversion préparée dès maintenant",
    ],
    cta: "Créer mon profil gratuitement",
  },
  club: {
    pitch: "Trouvez le bon profil pour chaque poste, sans tableur ni bouche-à-oreille, et contactez-le en direct.",
    points: [
      "Des profils vérifiés par leur club ou entraîneur",
      "Le matching par poste, niveau et région",
      "La messagerie intégrée, sans tableur",
    ],
    cta: "Publier un besoin gratuitement",
  },
};

const stepsContent = {
  joueur: [
    { title: "Crée ton profil", desc: "Poste, niveau, région, vidéo : 3 minutes suffisent." },
    { title: "Fais-le vérifier", desc: "Ton club ou ton entraîneur confirme ton parcours." },
    { title: "Reçois des propositions", desc: "Les clubs intéressés t'écrivent, tu choisis." },
  ],
  club: [
    { title: "Décrivez votre besoin", desc: "Poste, niveau, date d'arrivée : 2 minutes suffisent." },
    { title: "Recevez des profils", desc: "Les joueurs qui correspondent vous sont proposés." },
    { title: "Échangez en direct", desc: "Contactez-les et suivez chaque discussion au même endroit." },
  ],
};

const stats = [
  { v: "2 400", lk: "stats.players" },
  { v: "310", lk: "stats.clubs" },
  { v: "580", lk: "stats.matches" },
  { v: "48 H", lk: "stats.response" },
];

const mercatoFeed = [
  { tag: "Signature", tagTone: "navy", club: "US Val-de-Loire", detail: "Tom Durand, pivot, arrive pour 2 saisons", time: "il y a 5 h" },
  { tag: "Recherche", tagTone: "orange", club: "HBC Atlantique", detail: "Ailier gauche · Division 2 féminine", time: "il y a 2 h" },
  { tag: "Recherche", tagTone: "orange", club: "Entente Sud Handball", detail: "Gardien · Nationale 2 masculine", time: "hier" },
  { tag: "Disponible", tagTone: "mint", club: "Demi-centre, 26 ans", detail: "Libre en juin · Nationale 1", time: "hier" },
];

const reconversion = [
  { icon: "💼", title: "Des offres d'emploi", desc: "Des entreprises partenaires qui recherchent l'état d'esprit des sportifs." },
  { icon: "🎓", title: "Des formations", desc: "Des parcours compatibles avec les entraînements et les déplacements." },
  { icon: "🔍", title: "Un bilan de compétences", desc: "Ce que le terrain t'a appris, traduit en atouts pour un employeur." },
];

const faq = [
  { q: "Est-ce vraiment gratuit ?", a: "Oui : créer un profil ou publier un premier besoin est gratuit. Des options payantes existent pour les clubs qui recrutent beaucoup." },
  { q: "Que veut dire « profil vérifié » ?", a: "Le parcours du joueur (clubs, niveau, poste) a été confirmé par son club ou son entraîneur. Un badge l'indique sur son profil." },
  { q: "Faut-il être professionnel pour s'inscrire ?", a: "Non. Les joueuses et joueurs de Nationale et de Prénationale sont aussi les bienvenus, tout comme leurs clubs." },
  { q: "Mon club actuel voit-il que je cherche ailleurs ?", a: "Non, sauf si tu le décides. Tu choisis qui peut voir que tu es ouvert aux propositions." },
];

const players = [
  { initials: "TD", name: "Tom Durand", detail: "Pivot · 1,98 m · Nationale 1", score: 96 },
  { initials: "IK", name: "Ivan Kovac", detail: "Pivot · 2,01 m · Proligue", score: 91 },
  { initials: "SB", name: "Sami Benali", detail: "Pivot · 1,94 m · Nationale 1", score: 88 },
];

/* ── Composants ─────────────────────────────────────────── */

function RoleToggle({ role, setRole }: { role: string; setRole: (r: string) => void }) {
  const { t } = useLang();
  return (
    <div className="inline-flex rounded-full p-1" style={{ background: "rgba(14,27,51,.08)" }}>
      {[
        { id: "joueur", label: t("hero.role.player"), icon: "👤" },
        { id: "club", label: t("hero.role.club"), icon: "🛡️" },
      ].map((r) => (
        <button
          key={r.id}
          onClick={() => setRole(r.id)}
          className="rounded-full px-4 py-2 text-[13px] font-bold transition-all"
          style={
            role === r.id
              ? { background: NAVY, color: "#fff" }
              : { color: "rgba(14,27,51,.55)" }
          }
        >
          {r.icon} {r.label}
        </button>
      ))}
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b last:border-b-0" style={{ borderColor: "rgba(14,27,51,.1)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-[15.5px] font-bold" style={{ color: NAVY }}>{q}</span>
        <span
          className="flex-none text-[18px] transition-transform"
          style={{ color: NAVY, transform: open ? "rotate(180deg)" : "none" }}
        >
          ⌄
        </span>
      </button>
      {open && (
        <p className="pb-5 text-[14.5px] leading-relaxed" style={{ color: "rgba(14,27,51,.6)" }}>
          {a}
        </p>
      )}
    </div>
  );
}

/* ── Page ───────────────────────────────────────────────── */

export function LandingEditorial() {
  const [role, setRole] = useState("joueur");
  const [ctaRole, setCtaRole] = useState("club");
  const { t } = useLang();
  const hero = {
    pitch: t(role === "club" ? "hero.pitch.club" : "hero.pitch.player"),
    points: [
      t(role === "club" ? "hero.point1.club" : "hero.point1.player"),
      t(role === "club" ? "hero.point2.club" : "hero.point2.player"),
      t(role === "club" ? "hero.point3.club" : "hero.point3.player"),
    ],
    cta: t(role === "club" ? "hero.cta.club" : "hero.cta"),
  };
  const steps = stepsContent[role as keyof typeof stepsContent];

  return (
    <div style={{ background: CREAM, color: NAVY }} className="min-h-dvh">
      {/* ═══ Navbar éditoriale ═══ */}
      <nav className="sticky top-0 z-40" style={{ background: NAVY }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="inline-flex items-center gap-2.5" style={{ color: "#fff" }}>
            <LogoMark size={28} color="#fff" />
            <span className="font-display text-[18px] tracking-[0.03em]">HANDBALLCONNECT</span>
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            {[
              { href: "#comment", label: t("nav.how") },
              { href: "#mercato", label: t("nav.mercato") },
              { href: "#reconversion", label: t("nav.reconversion") },
              { href: "#faq", label: t("nav.faq") },
            ].map((l) => (
              <a key={l.href} href={l.href} className="text-[13.5px] font-semibold transition-colors hover:text-white" style={{ color: "rgba(255,255,255,.65)" }}>
                {l.label}
              </a>
            ))}
            <LanguageSwitcher tone="light" />
          </div>
          <Link
            href="/login"
            className="rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-colors hover:text-white"
            style={{ color: "rgba(255,255,255,.65)" }}
          >
            {t("nav.login")}
          </Link>
          <Link
            href="/register"
            className="rounded-xl px-5 py-2.5 text-[13.5px] font-extrabold text-white transition-transform hover:-translate-y-0.5"
            style={{ background: ORANGE }}
          >
            {t("nav.signup")}
          </Link>
        </div>
      </nav>

      {/* ═══ Hero ═══ */}
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em]"
              style={{ background: "rgba(232,89,12,.1)", color: ORANGE }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: ORANGE }} />
              {t("hero.badge")}
            </div>

            <h1 className="font-display text-[clamp(52px,8vw,96px)] leading-[0.9] tracking-[0.01em]">
              {t("hero.title.1")}
              <br />{t("hero.title.2")}{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(90deg,#E8590C,#E8A33D,#2A9D8F)" }}
              >
                {t("hero.title.network")}
              </span>
              .
            </h1>

            <p className="mt-4 text-[15px]" style={{ color: "rgba(14,27,51,.55)" }}>
              {t("hero.intro")}
            </p>

            <div className="mt-4">
              <RoleToggle role={role} setRole={setRole} />
            </div>

            <p className="mt-5 max-w-md text-[16px] leading-relaxed" style={{ color: "rgba(14,27,51,.7)" }}>
              {hero.pitch}
            </p>

            <ul className="mt-4 space-y-2">
              {hero.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[14px]" style={{ color: "rgba(14,27,51,.65)" }}>
                  <span className="mt-0.5 font-bold" style={{ color: ORANGE }}>✓</span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="rounded-xl px-7 py-3.5 text-[15px] font-extrabold text-white transition-transform hover:-translate-y-0.5"
                style={{ background: ORANGE, boxShadow: "0 12px 28px -10px rgba(232,89,12,.5)" }}
              >
                {hero.cta} →
              </Link>
              <a href="#comment" className="text-[14px] font-bold underline underline-offset-4" style={{ color: NAVY }}>
                {t("hero.how")}
              </a>
            </div>
            <p className="mt-3 text-[12.5px]" style={{ color: "rgba(14,27,51,.45)" }}>
              {t("hero.reassure")}
            </p>
          </div>

          {/* Mockup téléphone */}
          <div className="relative mx-auto hidden lg:block">
            <div
              className="relative w-[300px] overflow-hidden rounded-[2.6rem] border-[6px]"
              style={{ borderColor: NAVY, background: "#fff", boxShadow: "0 40px 80px -30px rgba(14,27,51,.4)" }}
            >
              <div className="mx-auto mt-3 h-[18px] w-[90px] rounded-full" style={{ background: NAVY }} />
              <div className="p-4">
                <div className="rounded-2xl p-4 text-white" style={{ background: NAVY }}>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-white/50">Votre recherche</p>
                  <p className="font-display text-[24px] leading-tight">Pivot · Nationale 1</p>
                  <p className="mt-1 text-[11px] text-white/60">📍 Disponible dès juillet</p>
                </div>
                <p className="mt-3 text-[9px] font-extrabold uppercase tracking-[0.12em]" style={{ color: "rgba(14,27,51,.45)" }}>
                  12 profils correspondent
                </p>
                <div className="mt-2 flex flex-col gap-2">
                  {players.map((p) => (
                    <div key={p.name} className="flex items-center gap-2.5 rounded-xl border p-2.5" style={{ borderColor: "rgba(14,27,51,.1)" }}>
                      <span className="grid h-9 w-9 flex-none place-items-center rounded-lg text-[11px] font-black text-white" style={{ background: "linear-gradient(135deg,#3AD8F0,#0E7490)" }}>
                        {p.initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-bold">{p.name} ✓</p>
                        <p className="text-[10px]" style={{ color: "rgba(14,27,51,.5)" }}>{p.detail}</p>
                      </div>
                      <span className="rounded-md px-1.5 py-0.5 text-[10px] font-extrabold" style={{ background: "rgba(232,89,12,.1)", color: ORANGE }}>
                        {p.score}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Stats (navy) ═══ */}
      <section style={{ background: NAVY }}>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.lk}>
              <div className="font-display text-[44px] leading-none text-white">{s.v}</div>
              <div className="mt-1.5 text-[12px] font-semibold" style={{ color: "rgba(255,255,255,.5)" }}>{t(s.lk)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ Comment ça marche ═══ */}
      <section id="comment" className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em]" style={{ color: ORANGE }}>Comment ça marche</p>
            <h2 className="mt-2 font-display text-[clamp(36px,5vw,60px)] leading-[0.95]">
              Trois étapes, pas une de plus
            </h2>
          </div>
          <RoleToggle role={role} setRole={setRole} />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-3xl bg-white p-7" style={{ boxShadow: "0 2px 4px rgba(14,27,51,.04), 0 16px 40px -24px rgba(14,27,51,.15)" }}>
              <span className="font-display absolute right-6 top-5 text-[44px] leading-none" style={{ color: "rgba(14,27,51,.08)" }}>
                {i + 1}
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-xl text-xl" style={{ background: "rgba(232,89,12,.1)" }}>
                {["✏️", "✅", "🤝"][i]}
              </span>
              <h3 className="mt-4 text-[17px] font-extrabold">{s.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed" style={{ color: "rgba(14,27,51,.55)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ Mercato en direct ═══ */}
      <section id="mercato" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em]" style={{ color: ORANGE }}>Mercato en direct</p>
            <h2 className="mt-2 font-display text-[clamp(36px,5vw,56px)] leading-[0.95]">
              Tout ce qui bouge, au même endroit
            </h2>
            <p className="mt-4 max-w-md text-[14.5px] leading-relaxed" style={{ color: "rgba(14,27,51,.6)" }}>
              Postes recherchés, joueurs disponibles, signatures : suivez le marché de votre
              niveau et de votre région, sans attendre le bouche-à-oreille.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-white p-4" style={{ boxShadow: "0 2px 4px rgba(14,27,51,.04)" }}>
              <span className="text-lg">🔔</span>
              <p className="text-[13px] leading-snug" style={{ color: "rgba(14,27,51,.7)" }}>
                <b>Activez une alerte</b> : « un club de mon niveau cherche un ailier gauche à moins de 100 km ».
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {mercatoFeed.map((m) => (
              <div key={m.club + m.time} className="flex items-center gap-3 rounded-2xl bg-white p-4" style={{ boxShadow: "0 2px 4px rgba(14,27,51,.04)" }}>
                <span
                  className="flex-none rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide"
                  style={
                    m.tagTone === "navy"
                      ? { background: NAVY, color: "#fff" }
                      : m.tagTone === "orange"
                        ? { background: "rgba(232,89,12,.1)", color: ORANGE }
                        : { background: MINT_BG, color: MINT_TXT }
                  }
                >
                  {m.tag}
                </span>
                <div className="min-w-0 flex-1">
                  <b className="text-[13.5px]">{m.club}</b>
                  <p className="text-[12px]" style={{ color: "rgba(14,27,51,.5)" }}>{m.detail}</p>
                </div>
                <span className="flex-none text-[11px]" style={{ color: "rgba(14,27,51,.4)" }}>{m.time}</span>
              </div>
            ))}
            <p className="mt-1 text-center text-[11px]" style={{ color: "rgba(14,27,51,.4)" }}>
              Exemples d&apos;annonces à titre d&apos;illustration
            </p>
          </div>
        </div>
      </section>

      {/* ═══ Reconversion ═══ */}
      <section id="reconversion" className="mx-auto max-w-6xl px-6 pb-20">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.16em]" style={{ color: MINT_TXT }}>Reconversion</p>
        <h2 className="mt-2 font-display text-[clamp(36px,5vw,56px)] leading-[0.95]">
          Une carrière, puis une autre
        </h2>
        <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed" style={{ color: "rgba(14,27,51,.6)" }}>
          Une carrière sportive s&apos;arrête tôt. Ici, l&apos;après se prépare pendant que tu joues encore.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reconversion.map((r) => (
            <div key={r.title} className="rounded-3xl p-7" style={{ background: MINT_BG }}>
              <span className="text-2xl">{r.icon}</span>
              <h3 className="mt-3 text-[16px] font-extrabold" style={{ color: MINT_TXT }}>{r.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed" style={{ color: "rgba(42,122,107,.8)" }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 pb-20">
        <h2 className="text-center font-display text-[clamp(36px,5vw,56px)] leading-[0.95]">
          Les questions qu&apos;on nous pose
        </h2>
        <div className="mt-8 rounded-3xl bg-white px-7 py-2" style={{ boxShadow: "0 2px 4px rgba(14,27,51,.04), 0 16px 40px -24px rgba(14,27,51,.15)" }}>
          {faq.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* ═══ CTA final (navy) ═══ */}
      <section style={{ background: NAVY }}>
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <h2 className="font-display text-[clamp(40px,6vw,68px)] leading-[0.92] text-white">
            {t("cta.title.1")}{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(90deg,#E8590C,#E8A33D,#2A9D8F)" }}
            >
              {t("cta.title.2")}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px]" style={{ color: "rgba(255,255,255,.55)" }}>
            {t("cta.subtitle")}
          </p>

          <div className="mt-8 text-left">
            <p className="mb-2 text-[12px] font-bold" style={{ color: "rgba(255,255,255,.6)" }}>{t("cta.iam")}</p>
            <div className="inline-flex rounded-full p-1" style={{ background: "rgba(255,255,255,.1)" }}>
              {[
                { id: "joueur", label: t("hero.role.player") },
                { id: "club", label: t("hero.role.club") },
              ].map((r) => (
                <button
                  key={r.id}
                  onClick={() => setCtaRole(r.id)}
                  className="rounded-full px-5 py-2 text-[13px] font-bold transition-all"
                  style={ctaRole === r.id ? { background: ORANGE, color: "#fff" } : { color: "rgba(255,255,255,.6)" }}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <p className="mb-2 mt-5 text-[12px] font-bold" style={{ color: "rgba(255,255,255,.6)" }}>{t("cta.email")}</p>
            <input
              type="email"
              placeholder="prenom@exemple.fr"
              className="w-full rounded-xl border-none px-4 py-3.5 text-[14px] text-white outline-none placeholder:text-white/30"
              style={{ background: "rgba(255,255,255,.08)" }}
            />
            <Link
              href="/register"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-[15px] font-extrabold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: ORANGE, boxShadow: "0 12px 28px -10px rgba(232,89,12,.5)" }}
            >
              {ctaRole === "club" ? "Publier un besoin gratuitement" : "Créer mon profil gratuitement"} →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ Footer ═══ */}
      <footer style={{ background: NAVY, borderTop: "1px solid rgba(255,255,255,.08)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8">
          <span className="inline-flex items-center gap-2.5" style={{ color: "#fff" }}>
            <LogoMark size={26} color="#fff" />
            <span className="font-display text-[16px] tracking-[0.03em]">HANDBALLCONNECT</span>
          </span>
          <p className="text-[12.5px]" style={{ color: "rgba(255,255,255,.45)" }}>
            © 2026 HandballConnect · {t("footer.tagline")}
          </p>
        </div>
      </footer>
    </div>
  );
}
