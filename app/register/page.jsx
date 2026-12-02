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
  },
  {
    id: "club",
    icon: "🛡️",
    iconBg: "linear-gradient(135deg,#FF7A45,#4A2312)",
    title: "Je suis un club",
    desc: "Pipeline de recrutement, annonces, label réactif",
    accent: "#FF7A45",
  },
  {
    id: "coach",
    icon: "🎯",
    iconBg: "linear-gradient(135deg,#F2C14E,#4A3512)",
    title: "Je suis coach / entraîneur",
    desc: "Les clubs qui cherchent mon profil",
    accent: "#F2C14E",
  },
  {
    id: "benevole",
    icon: "🤝",
    iconBg: "linear-gradient(135deg,#34D399,#0C3325)",
    title: "Je veux devenir bénévole",
    desc: "Mettre mes compétences au service d'un club",
    accent: "#059669",
  },
  {
    id: "arbitre",
    icon: "🟨",
    iconBg: "linear-gradient(135deg,#F2C14E,#B8892B)",
    title: "Je suis arbitre",
    desc: "Les matchs et tournois où l'on a besoin de moi",
    accent: "#B8892B",
  },
];

const LEGACY_DOORS = [
  {
    id: "joueur_pro",
    icon: "🤾",
    title: "Handballeur professionnel",
    desc: "Je prépare ma reconversion et je cherche un emploi",
  },
  {
    id: "entreprise",
    icon: "🏢",
    title: "Entreprise",
    desc: "Je recrute des anciens handballeurs pros",
  },
];

const ROLE_LABELS = {
  joueur: "joueuse / joueur",
  club: "club",
  coach: "coach",
  benevole: "bénévole",
  arbitre: "arbitre",
  joueur_pro: "handballeur pro",
  entreprise: "entreprise",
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
    if (["joueur", "club", "coach", "benevole", "arbitre", "joueur_pro", "entreprise"].includes(role)) {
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
            {ROLE_DOORS.map((d) => (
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

            <div className="my-1 flex items-center gap-3">
              <span className="h-px flex-1 bg-v2-line" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-v2-muted-2">
                Reconversion professionnelle
              </span>
              <span className="h-px flex-1 bg-v2-line" />
            </div>

            {LEGACY_DOORS.map((d) => (
              <button
                key={d.id}
                onClick={() => selectType(d.id)}
                className="group flex items-center gap-3.5 rounded-xl border border-v2-line bg-white/[0.02] px-4 py-3 text-left transition-all hover:translate-x-1 hover:border-v2-muted-2/40"
              >
                <span className="text-xl">{d.icon}</span>
                <span className="flex-1">
                  <span className="block text-[13px] font-bold text-v2-text">{d.title}</span>
                  <span className="block text-[11.5px] text-v2-muted">{d.desc}</span>
                </span>
                <span className="text-v2-muted-2 transition-transform group-hover:translate-x-1">→</span>
              </button>
            ))}
          </div>
        )}

        {/* Étape 2 : formulaires */}
        {step === 2 && ["joueur", "club", "coach", "benevole", "arbitre"].includes(userType) && (
          <V2Form role={userType} onBack={() => setStep(1)} />
        )}
        {step === 2 && userType === "joueur_pro" && <JoueurProForm onBack={() => setStep(1)} />}
        {step === 2 && userType === "entreprise" && <EntrepriseForm onBack={() => setStep(1)} />}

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

/* ═══════ FORMULAIRE V2 (joueur / club / coach) ═══════ */
function V2Form({ role, onBack }) {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const upd = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) { setError("Le mot de passe doit contenir au moins 6 caractères"); return; }
    if (form.password !== form.confirmPassword) { setError("Les mots de passe ne correspondent pas"); return; }
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { first_name: form.firstName, last_name: form.lastName, user_type: role } },
    });

    if (authError) { setError(authError.message); setLoading(false); return; }

    if (data.user) {
      await supabase.from("profiles").update({
        first_name: form.firstName,
        last_name: form.lastName,
        user_type: role,
      }).eq("id", data.user.id);
    }

    // Le profil détaillé (poste, club, carrière…) se complète dans l'app — Phase B
    window.location.href = "/dashboard";
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3.5">
      <button type="button" onClick={onBack} className="self-start text-[12px] text-v2-muted transition-colors hover:text-v2-cyan">
        ← Retour
      </button>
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
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11.5px] font-semibold text-v2-muted transition-colors hover:text-v2-cyan">
            {showPassword ? "Masquer" : "Voir"}
          </button>
        </div>
      </div>
      <div>
        <label className={labelCls}>Confirmer le mot de passe</label>
        <input type="password" value={form.confirmPassword} onChange={(e) => upd("confirmPassword", e.target.value)} required autoComplete="new-password" className={inputCls} />
      </div>
      {error && (
        <div className="rounded-[10px] border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-[12px] font-medium text-red-400">
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={loading}
        className="mt-1 w-full rounded-xl py-3.5 text-[14px] font-extrabold text-[#04222B] transition-all enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
        style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)", boxShadow: "0 8px 24px -8px rgba(58,216,240,.5)" }}
      >
        {loading ? "Création…" : "Créer mon compte gratuit"}
      </button>
      <p className="text-center text-[11px] leading-relaxed text-v2-muted-2">
        Ton profil détaillé (poste, carrière, club…) se complète ensuite dans l&apos;app — en 2 minutes.
      </p>
    </form>
  );
}

/* ═══════ FORMULAIRE JOUEUR PRO ═══════ */
function JoueurProForm({ onBack }) {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "", current_league: "", contract_end_date: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const upd = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) { setError("Le mot de passe doit contenir au moins 6 caractères"); return; }
    if (form.password !== form.confirmPassword) { setError("Les mots de passe ne correspondent pas"); return; }
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { first_name: form.firstName, last_name: form.lastName, user_type: "joueur_pro" } },
    });

    if (authError) { setError(authError.message); setLoading(false); return; }

    if (data.user) {
      await supabase.from("profiles").update({
        first_name: form.firstName,
        last_name: form.lastName,
        user_type: "joueur_pro",
        is_pro: true,
        current_league: form.current_league || null,
        contract_end_date: form.contract_end_date || null,
        searching_job: true,
      }).eq("id", data.user.id);
    }

    setLoading(false);
    window.location.href = "/pro";
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3.5">
      <button type="button" onClick={onBack} className="self-start text-[12px] text-v2-muted transition-colors hover:text-v2-cyan">
        ← Retour
      </button>
      <div className="flex gap-2.5">
        <div className="flex-1"><label className={labelCls}>Prénom</label><input value={form.firstName} onChange={(e) => upd("firstName", e.target.value)} required className={inputCls} /></div>
        <div className="flex-1"><label className={labelCls}>Nom</label><input value={form.lastName} onChange={(e) => upd("lastName", e.target.value)} required className={inputCls} /></div>
      </div>
      <div><label className={labelCls}>Email</label><input type="email" value={form.email} onChange={(e) => upd("email", e.target.value)} required className={inputCls} /></div>
      <div className="flex gap-2.5">
        <div className="flex-1">
          <label className={labelCls}>Ligue actuelle</label>
          <select value={form.current_league} onChange={(e) => upd("current_league", e.target.value)} className={`${inputCls} cursor-pointer`}>
            <option value="">—</option><option value="lnh">LNH</option><option value="proligue">Proligue</option><option value="starligue">Starligue</option><option value="d1f">D1 Féminine</option><option value="d2f">D2 Féminine</option><option value="d2m">D2 Masculine</option>
          </select>
        </div>
        <div className="flex-1"><label className={labelCls}>Fin de contrat</label><input type="date" value={form.contract_end_date} onChange={(e) => upd("contract_end_date", e.target.value)} className={inputCls} /></div>
      </div>
      <div>
        <label className={labelCls}>Mot de passe</label>
        <div className="relative">
          <input type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => upd("password", e.target.value)} required placeholder="Minimum 6 caractères" className={`${inputCls} pr-16`} />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11.5px] font-semibold text-v2-muted transition-colors hover:text-v2-cyan">
            {showPassword ? "Masquer" : "Voir"}
          </button>
        </div>
      </div>
      <div><label className={labelCls}>Confirmer le mot de passe</label><input type="password" value={form.confirmPassword} onChange={(e) => upd("confirmPassword", e.target.value)} required className={inputCls} /></div>
      {error && <div className="rounded-[10px] border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-[12px] font-medium text-red-400">{error}</div>}
      <button type="submit" disabled={loading} className="mt-1 w-full rounded-xl py-3.5 text-[14px] font-extrabold text-[#04222B] transition-all enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40" style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)", boxShadow: "0 8px 24px -8px rgba(58,216,240,.5)" }}>
        {loading ? "Création…" : "Créer mon compte"}
      </button>
    </form>
  );
}

/* ═══════ FORMULAIRE ENTREPRISE ═══════ */
function EntrepriseForm({ onBack }) {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "", companyName: "", companySector: "", companyCity: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const upd = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) { setError("Le mot de passe doit contenir au moins 6 caractères"); return; }
    if (form.password !== form.confirmPassword) { setError("Les mots de passe ne correspondent pas"); return; }
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { first_name: form.firstName, last_name: form.lastName, user_type: "entreprise" } },
    });

    if (authError) { setError(authError.message); setLoading(false); return; }

    if (data.user) {
      await supabase.from("profiles").update({
        first_name: form.firstName,
        last_name: form.lastName,
        user_type: "entreprise",
      }).eq("id", data.user.id);

      const { data: companyData } = await supabase.from("companies").insert({
        owner_id: data.user.id,
        name: form.companyName,
        sector: form.companySector,
        city: form.companyCity,
      }).select().single();

      // Rediriger vers Stripe Checkout
      try {
        const res = await fetch("/api/stripe/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: data.user.id,
            companyId: companyData?.id,
            email: form.email,
          }),
        });
        const checkout = await res.json();
        if (checkout.url) {
          window.location.href = checkout.url;
          return;
        }
      } catch (err) {
        console.error("Checkout error:", err);
      }
    }

    setLoading(false);
    window.location.href = "/entreprise";
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3.5">
      <button type="button" onClick={onBack} className="self-start text-[12px] text-v2-muted transition-colors hover:text-v2-cyan">
        ← Retour
      </button>
      <div className="flex gap-2.5">
        <div className="flex-1"><label className={labelCls}>Prénom</label><input value={form.firstName} onChange={(e) => upd("firstName", e.target.value)} required className={inputCls} /></div>
        <div className="flex-1"><label className={labelCls}>Nom</label><input value={form.lastName} onChange={(e) => upd("lastName", e.target.value)} required className={inputCls} /></div>
      </div>
      <div><label className={labelCls}>Email</label><input type="email" value={form.email} onChange={(e) => upd("email", e.target.value)} required className={inputCls} /></div>
      <div><label className={labelCls}>Nom de l&apos;entreprise</label><input value={form.companyName} onChange={(e) => upd("companyName", e.target.value)} required className={inputCls} /></div>
      <div className="flex gap-2.5">
        <div className="flex-1">
          <label className={labelCls}>Secteur</label>
          <select value={form.companySector} onChange={(e) => upd("companySector", e.target.value)} required className={`${inputCls} cursor-pointer`}>
            <option value="">—</option>
            {SECTORS.filter((s) => s.id !== "autre").map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </div>
        <div className="flex-1"><label className={labelCls}>Ville</label><input value={form.companyCity} onChange={(e) => upd("companyCity", e.target.value)} required className={inputCls} /></div>
      </div>
      <div>
        <label className={labelCls}>Mot de passe</label>
        <div className="relative">
          <input type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => upd("password", e.target.value)} required placeholder="Minimum 6 caractères" className={`${inputCls} pr-16`} />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11.5px] font-semibold text-v2-muted transition-colors hover:text-v2-cyan">
            {showPassword ? "Masquer" : "Voir"}
          </button>
        </div>
      </div>
      <div><label className={labelCls}>Confirmer le mot de passe</label><input type="password" value={form.confirmPassword} onChange={(e) => upd("confirmPassword", e.target.value)} required className={inputCls} /></div>
      {error && <div className="rounded-[10px] border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-[12px] font-medium text-red-400">{error}</div>}
      <button type="submit" disabled={loading} className="mt-1 w-full rounded-xl py-3.5 text-[14px] font-extrabold text-[#2B1004] transition-all enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40" style={{ background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)", boxShadow: "0 8px 24px -8px rgba(255,122,69,.5)" }}>
        {loading ? "Création…" : "Créer le compte entreprise"}
      </button>
    </form>
  );
}
