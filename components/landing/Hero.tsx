import Link from "next/link";

const doors = [
  {
    href: "/register?role=joueur",
    icon: "🏃",
    iconBg: "linear-gradient(135deg,#3AD8F0,#0E3A45)",
    title: "Je suis joueuse / joueur pro",
    perks: [
      "Ta carte vivante, vérifiée et mise à jour après chaque match",
      "Les clubs qui recrutent à ton niveau, en direct",
      "Ta reconversion préparée dès maintenant",
    ],
    cta: "Créer mon profil",
    accent: "text-hc-cyan",
    border: "border-hc-cyan/25 hover:border-hc-cyan/50",
    glow: "hover:shadow-[0_20px_50px_-20px_rgba(58,216,240,.35)]",
  },
  {
    href: "/register?role=club",
    icon: "🛡️",
    iconBg: "linear-gradient(135deg,#FF7A45,#4A2312)",
    title: "Je suis un club",
    perks: [
      "Les meilleurs profils, filtrés par poste et niveau",
      "Ton pipeline de recrutement, fini les tableurs",
      "Le label « Club réactif » qui attire les joueurs",
    ],
    cta: "Recruter sur HandballConnect",
    accent: "text-hc-orange",
    border: "border-hc-orange/25 hover:border-hc-orange/50",
    glow: "hover:shadow-[0_20px_50px_-20px_rgba(255,122,69,.35)]",
  },
];

const coachDoor = {
  href: "/register?role=coach",
  icon: "🎯",
  iconBg: "linear-gradient(135deg,#F2C14E,#4A3512)",
  title: "Je suis coach / entraîneur",
  desc: "Les clubs qui cherchent ton profil, partout en France — et ta reconversion après la carrière.",
  cta: "Trouver mon club",
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6 pt-28 pb-20 overflow-hidden">
      {/* Grille de fond */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
        }}
      />

      {/* Filigrane HANDBALL */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[22vw] leading-none tracking-[0.04em] text-transparent"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.045)" }}
      >
        HANDBALL
      </span>

      {/* Lueurs — orange ballon + bleu électrique */}
      <div className="absolute -top-[10%] -left-[5%] h-[420px] w-[420px] rounded-full bg-hc-blue/[0.09] blur-[90px] animate-float" />
      <div className="absolute bottom-0 -right-[5%] h-[360px] w-[360px] rounded-full bg-hc-orange/[0.08] blur-[90px] animate-float [animation-delay:3s]" />
      <div className="absolute top-[30%] right-[20%] h-[220px] w-[220px] rounded-full bg-hc-cyan/[0.05] blur-[80px] animate-float [animation-delay:5s]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
        {/* Pitch */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-hc-orange/[0.08] border border-hc-orange/20 text-hc-orange text-xs font-bold tracking-wider uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-hc-orange animate-glow-pulse" />
            La plateforme des transferts du handball français
          </div>

          <h1 className="font-display text-[clamp(56px,8vw,104px)] leading-[0.9] tracking-[0.01em] mb-5">
            Le handball
            <br />
            a son{" "}
            <span className="bg-gradient-to-r from-hc-orange via-hc-gold to-hc-cyan bg-clip-text text-transparent">
              réseau
            </span>
            .
          </h1>

          <p className="text-[17px] text-white/50 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
            Joueuses et joueurs professionnels, clubs : la mise en relation
            nouvelle génération — carte vivante vérifiée, mercato en direct,
            et ta reconversion déjà préparée.
          </p>

          {/* Portes d'entrée par rôle */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto lg:mx-0 text-left">
            {doors.map((d) => (
              <Link
                key={d.title}
                href={d.href}
                className={`group rounded-2xl border bg-gradient-to-br from-navy-light to-navy-mid p-6 transition-all hover:-translate-y-1 ${d.border} ${d.glow}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="grid h-11 w-11 flex-none place-items-center rounded-xl text-xl"
                    style={{ background: d.iconBg }}
                  >
                    {d.icon}
                  </span>
                  <span className="text-[17px] font-extrabold tracking-tight">
                    {d.title}
                  </span>
                </div>
                <ul className="space-y-1.5 text-[13px] leading-snug text-white/50">
                  {d.perks.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className={d.accent}>✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <span
                  className={`mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold ${d.accent}`}
                >
                  {d.cta}
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>

          {/* Porte coach (pleine largeur) */}
          <Link
            href={coachDoor.href}
            className="group mt-4 flex items-center gap-4 rounded-2xl border border-hc-gold/25 bg-gradient-to-br from-navy-light to-navy-mid p-5 transition-all hover:-translate-y-1 hover:border-hc-gold/50 hover:shadow-[0_20px_50px_-20px_rgba(242,193,78,.3)]"
          >
            <span
              className="grid h-11 w-11 flex-none place-items-center rounded-xl text-xl"
              style={{ background: coachDoor.iconBg }}
            >
              {coachDoor.icon}
            </span>
            <span className="flex-1 text-left">
              <span className="block text-[15px] font-extrabold tracking-tight">
                {coachDoor.title}
              </span>
              <span className="mt-0.5 block text-[12.5px] leading-snug text-white/50">
                {coachDoor.desc}
              </span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-bold text-hc-gold">
              {coachDoor.cta}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>

          <p className="mt-5 text-center lg:text-left text-[12px] font-semibold uppercase tracking-[0.14em] text-white/30">
            Starligue · Proligue · N1 · N2 · D1F · D2F — féminin &amp; masculin
          </p>

          <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-[13px]">
            <Link
              href="/emploi"
              className="font-semibold text-white/40 hover:text-hc-cyan transition-colors"
            >
              Voir les offres d&apos;emploi →
            </Link>
            <span className="h-3 w-px bg-white/10" />
            <Link
              href="/demo"
              className="font-semibold text-white/40 hover:text-hc-cyan transition-colors"
            >
              Explorer la démo V2 →
            </Link>
          </div>
        </div>

        {/* Aperçu live de l'app */}
        <div className="relative hidden lg:flex justify-center">
          <div
            className="absolute inset-0 -z-10 scale-90 rounded-full blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,122,69,.13) 0%, transparent 65%)",
            }}
          />
          <div
            className="relative w-[320px] overflow-hidden rounded-[3rem] border border-white/15"
            style={{
              boxShadow:
                "0 50px 100px -30px rgba(0,0,0,.8), 0 0 0 10px #0D1524, 0 0 0 11px rgba(255,255,255,.06)",
            }}
          >
            {/* Encoche */}
            <div className="absolute left-1/2 top-3 z-10 h-[22px] w-[90px] -translate-x-1/2 rounded-full border border-white/5 bg-[#03070F]" />
            <iframe
              src="/demo/carte"
              title="Aperçu de l'application HandballConnect — carte joueur"
              className="h-[640px] w-full pointer-events-none"
              tabIndex={-1}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
