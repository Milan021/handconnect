"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "../../lib/supabase";
import Link from "next/link";
import { SECTORS } from "../../lib/sectors";
import { LogoMark } from "@/components/ui/Logo";

const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-3.5 py-3 text-[13.5px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60";
const labelCls =
  "mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted";

const ROLE_DOORS = [
  {
    id: "joueur",
    icon: "🏃",
    iconBg: "linear-gradient(135deg,#3AD8F0,#0E3A45)",
    title: "Je suis joueuse / joueur pro",
    desc: "Ma carte vivante, les clubs qui recrutent à mon niveau",
    accent: "#3AD8F0",
    btnBg: "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)",
    btnFg: "#04222B",
    btnShadow: "0 8px 24px -8px rgba(58,216,240,.5)",
  },
  {
    id: "club",
    icon: "🛡️",
    iconBg: "linear-gradient(135deg,#FF7A45,#4A2312)",
    title: "Je suis un club",
    desc: "Pipeline de recrutement, annonces, label réactif",
    accent: "#FF7A45",
    btnBg: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)",
    btnFg: "#2B1004",
    btnShadow: "0 8px 24px -8px rgba(234,88,12,.5)",
  },
  {
    id: "coach",
    hidden: true,
    icon: "🎯",
    iconBg: "linear-gradient(135deg,#F2C14E,#4A3512)",
    title: "Je suis coach (Senior / Jeunes)",
    desc: "Les clubs qui cherchent mon profil d'entraîneur",
    accent: "#F2C14E",
    btnBg: "linear-gradient(135deg,#F2C14E,#B8892B)",
    btnFg: "#2B1F04",
    btnShadow: "0 8px 24px -8px rgba(184,137,43,.5)",
  },
  {
    id: "benevole",
    hidden: true,
    icon: "🤝",
    iconBg: "linear-gradient(135deg,#34D399,#0C3325)",
    title: "Je veux devenir bénévole",
    desc: "Mettre mes compétences au service d'un club",
    accent: "#34D399",
    btnBg: "linear-gradient(135deg,#34D399,#059669)",
    btnFg: "#032016",
    btnShadow: "0 8px 24px -8px rgba(52,211,153,.5)",
  },
  {
    id: "arbitre",
    hidden: true,
    icon: "🟨",
    iconBg: "linear-gradient(135deg,#F2C14E,#B8892B)",
    title: "Je suis arbitre",
    desc: "Les matchs et tournois où l'on a besoin de moi",
    accent: "#EAB308",
    btnBg: "linear-gradient(135deg,#F2C14E,#B8892B)",
    btnFg: "#2B1F04",
    btnShadow: "0 8px 24px -8px rgba(234,179,8,.5)",
  },
];

const ROLE_LABELS = {
  joueur: "joueuse / joueur",
  club: "club",
  coach: "coach",
  benevole: "bénévole",
  arbitre: "arbitre",
};

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-v2-board text-[13px] text-v2-muted">
          Chargement…
        </div>
      }
    >
      <RegisterPageContent />
    </Suspense>
  );
}

function RegisterPageContent() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState("");

  useEffect(() => {
    const role = searchParams.get("role") || searchParams.get("type");
    if (["joueur", "club", "coach", "benevole", "arbitre"].includes(role)) {
      setUserType(role);
      setStep(2);
    }
  }, [searchParams]);

  const selectType = (type) => {
    setUserType(type);
    setStep(2);
  };

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-v2-board px-5 py-12">
      {/* Lueurs */}
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-v2-cyan/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 left-[-10%] h-[360px] w-[360px] rounded-full bg-v2-orange/[0.06] blur-[100px]" />

      <div
        className="relative w-full rounded-3xl border border-v2-line p-8"
        style={{
          maxWidth: step === 1 ? 560 : 440,
          background: "linear-gradient(160deg,var(--color-v2-panel),var(--color-v2-navy-mid))",
          boxShadow: "0 40px 80px -30px rgba(0,0,0,.6)",
        }}
      >
        {/* En-tête */}
        <div className="mb-7 text-center">
          <span className="mx-auto mb-3 inline-flex">
            <LogoMark size={48} />
          </span>
          <h1 className="font-display text-[26px] leading-none tracking-[0.03em] text-v2-text">
            HANDBALLCONNECT
          </h1>
          <p className="mt-2 text-[12px] text-v2-muted">
            {step === 1 ? "Qui es-tu ?" : `Inscription — ${ROLE_LABELS[userType]}`}
          </p>
        </div>

        {/* Étape 1 : choix du rôle */}
        {step === 1 && (
          <div className="flex flex-col gap-3">
            {ROLE_DOORS.filter((d) => !d.hidden).map((d) => (
              <button
                key={d.id}
                onClick={() => selectType(d.id)}
                className="group flex items-center gap-4 rounded-2xl border border-v2-line bg-white/[0.02] px-5 py-4 text-left transition-all hover:translate-x-1"
                style={{ borderColor: `${d.accent}30` }}
              >
                <span
                  className="grid h-12 w-12 flex-none place-items-center rounded-xl text-2xl"
                  style={{ background: d.iconBg }}
                >
                  {d.icon}
                </span>
                <span className="flex-1">
                  <span className="block text-[14.5px] font-bold text-v2-text">{d.title}</span>
                  <span className="mt-0.5 block text-[12px] leading-snug text-v2-muted">{d.desc}</span>
                </span>
                <span className="text-lg opacity-50 transition-transform group-hover:translate-x-1" style={{ color: d.accent }}>
                  →
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Étape 2 : formulaires */}
        {step === 2 && ["joueur", "club", "coach", "benevole", "arbitre"].includes(userType) && (
          <V2Form role={userType} roleMeta={ROLE_DOORS.find((d) => d.id === userType)} onBack={() => setStep(1)} />
        )}

        <div className="mt-6 border-t border-v2-line pt-5 text-center">
          <p className="text-[12.5px] text-v2-muted">
            Déjà un compte ?{" "}
            <Link href="/login" className="font-bold text-v2-cyan hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════ FORMULAIRE V2 (joueur / club / coach / bénévole / arbitre) ═══════ */
const POSITIONS = ["GB", "ARG", "ARD", "DC", "ALG", "AID", "PIV"];

const FOOT_NOTES = {
  joueur: "Ta carte, ta carrière et tes exigences se complètent ensuite dans l'app — en 2 minutes.",
  club: "Ton profil club est créé — il te reste à publier ta première recherche depuis l'app.",
  coach: "Ton profil coach se complète ensuite dans l'app — clubs à la recherche de ton profil.",
  benevole: "Ton profil bénévole se complète ensuite dans l'app — mets tes compétences au service d'un club.",
  arbitre: "Ton profil arbitre se complète ensuite dans l'app — indique ton département et tes dispos.",
};

function V2Form({ role, roleMeta, onBack }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    clubName: "",
    city: "",
    position: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [acceptCommercial, setAcceptCommercial] = useState(false);

  const accent = roleMeta?.accent || "#3AD8F0";
  const btnBg = roleMeta?.btnBg || "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)";
  const btnFg = roleMeta?.btnFg || "#04222B";
  const btnShadow = roleMeta?.btnShadow;
  const isClub = role === "club";

  const upd = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) { setError("Le mot de passe doit contenir au moins 6 caractères"); return; }
    if (form.password !== form.confirmPassword) { setError("Les mots de passe ne correspondent pas"); return; }
    if (!acceptTerms || !acceptPrivacy) { setError("Tu dois accepter les CGU et la politique de confidentialité pour continuer"); return; }
    setLoading(true);

    const first = isClub ? form.clubName.trim() : form.firstName.trim();
    const last = isClub ? "" : form.lastName.trim();

    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          first_name: first,
          last_name: last,
          user_type: role,
          club_name: isClub ? first : undefined,
        },
      },
    });

    if (authError) { setError(authError.message); setLoading(false); return; }

    if (data.user) {
      const now = new Date().toISOString();
      await supabase.from("profiles").update({
        first_name: first,
        last_name: last,
        user_type: role,
        city: form.city || null,
        consents: {
          cgu_at: now,
          privacy_at: now,
          commercial_at: acceptCommercial ? now : null,
        },
      }).eq("id", data.user.id);

      if (isClub) {
        await supabase.from("clubs").insert({
          owner_id: data.user.id,
          name: first,
          short_name: first.slice(0, 3).toUpperCase(),
          city: form.city || null,
          subscription_status: "trial",
          trial_started_at: new Date().toISOString(),
          trial_ends_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        });
      } else if (role === "joueur" && form.position) {
        await supabase.from("player_profiles").upsert({ id: data.user.id, position: form.position });
      }
    }

    window.location.href = "/dashboard";
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between">
        <button type="button" onClick={onBack} className="text-[12px] text-v2-muted transition-colors hover:text-v2-text">
          ← Retour
        </button>
        {roleMeta && (
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold"
            style={{ borderColor: `${accent}40`, background: `${accent}12`, color: accent }}
          >
            {roleMeta.icon} {isClub ? "Compte club" : roleMeta.title.replace("Je suis ", "")}
          </span>
        )}
      </div>

      {isClub ? (
        <div className="flex gap-2.5">
          <div className="flex-[1.4]">
            <label className={labelCls}>Nom du club</label>
            <input value={form.clubName} onChange={(e) => upd("clubName", e.target.value)} required placeholder="USAM Nîmes" className={inputCls} />
          </div>
          <div className="flex-1">
            <label className={labelCls}>Ville</label>
            <input value={form.city} onChange={(e) => upd("city", e.target.value)} required placeholder="Nîmes" className={inputCls} />
          </div>
        </div>
      ) : (
        <div className="flex gap-2.5">
          <div className="flex-1">
            <label className={labelCls}>Prénom</label>
            <input value={form.firstName} onChange={(e) => upd("firstName", e.target.value)} required className={inputCls} />
          </div>
          <div className="flex-1">
            <label className={labelCls}>Nom</label>
            <input value={form.lastName} onChange={(e) => upd("lastName", e.target.value)} required className={inputCls} />
          </div>
        </div>
      )}

      {role === "joueur" && (
        <div>
          <label className={labelCls}>Ton poste <span className="normal-case opacity-60">(optionnel — 1 clic)</span></label>
          <div className="flex flex-wrap gap-1.5">
            {POSITIONS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => upd("position", form.position === p ? "" : p)}
                className="rounded-full border px-3 py-1.5 text-[11.5px] font-bold transition-colors"
                style={
                  form.position === p
                    ? { background: `${accent}18`, borderColor: accent, color: accent }
                    : { background: "#fff", borderColor: "rgba(11,21,38,.18)", color: "rgba(11,21,38,.65)" }
                }
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {role === "benevole" && (
        <div>
          <label className={labelCls}>Ta ville</label>
          <input value={form.city} onChange={(e) => upd("city", e.target.value)} placeholder="Orléans" className={inputCls} />
        </div>
      )}

      <div>
        <label className={labelCls}>Email</label>
        <input type="email" value={form.email} onChange={(e) => upd("email", e.target.value)} required autoComplete="email" className={inputCls} />
      </div>
      <div>
        <label className={labelCls}>Mot de passe</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={(e) => upd("password", e.target.value)}
            required
            placeholder="Minimum 6 caractères"
            autoComplete="new-password"
            className={`${inputCls} pr-16`}
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11.5px] font-semibold text-v2-muted transition-colors hover:text-v2-text">
            {showPassword ? "Masquer" : "Voir"}
          </button>
        </div>
      </div>
      <div>
        <label className={labelCls}>Confirmer le mot de passe</label>
        <input type="password" value={form.confirmPassword} onChange={(e) => upd("confirmPassword", e.target.value)} required autoComplete="new-password" className={inputCls} />
      </div>
      <div className="flex flex-col gap-1.5 rounded-xl border border-v2-line bg-v2-field px-3 py-2.5">
        <label className="flex cursor-pointer items-start gap-2 text-[11.5px] leading-snug text-v2-muted">
          <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="mt-0.5" required />
          <span>J'accepte les <Link href="/cgu" className="font-bold text-v2-cyan hover:underline">CGU</Link> *</span>
        </label>
        <label className="flex cursor-pointer items-start gap-2 text-[11.5px] leading-snug text-v2-muted">
          <input type="checkbox" checked={acceptPrivacy} onChange={(e) => setAcceptPrivacy(e.target.checked)} className="mt-0.5" required />
          <span>J'accepte la <Link href="/politique-confidentialite" className="font-bold text-v2-cyan hover:underline">politique de confidentialité</Link> *</span>
        </label>
        <label className="flex cursor-pointer items-start gap-2 text-[11.5px] leading-snug text-v2-muted">
          <input type="checkbox" checked={acceptCommercial} onChange={(e) => setAcceptCommercial(e.target.checked)} className="mt-0.5" />
          <span>Je souhaite recevoir les infos de la plateforme (facultatif)</span>
        </label>
      </div>
      {error && (
        <div className="rounded-[10px] border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-[12px] font-medium text-red-400">
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={loading}
        className="mt-1 w-full rounded-xl py-3.5 text-[14px] font-extrabold transition-all enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
        style={{ background: btnBg, color: btnFg, boxShadow: btnShadow }}
      >
        {loading ? "Création…" : isClub ? "Créer mon compte club gratuit" : "Créer mon compte gratuit"}
      </button>
      <p className="text-center text-[11px] leading-relaxed text-v2-muted-2">
        {FOOT_NOTES[role] || FOOT_NOTES.joueur}
      </p>
    </form>
  );
}

