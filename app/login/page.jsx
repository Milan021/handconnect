"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";

const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-4 py-3 text-[14px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60";
const labelCls =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-v2-muted";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [checking, setChecking] = useState(true);
  const [deletedNotice, setDeletedNotice] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("deleted")) {
      setDeletedNotice(true);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  // Redirection post-login selon le rôle (l'app V2)
  const appHome = (ut) =>
    ut === "club" ? "/app/club/pipeline" :
    ut === "joueur" ? "/app/joueur" :
    "/app";

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (user) {
        const { data: profile } = await supabase.from("profiles").select("role, user_type").eq("id", user.id).single();
        if (profile?.role === "admin") window.location.href = "/admin";
        else if (profile?.user_type === "joueur_pro") window.location.href = "/pro";
        else if (profile?.user_type === "entreprise") window.location.href = "/entreprise";
        else window.location.href = appHome(profile?.user_type);
      } else {
        setChecking(false);
      }
    });
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) {
      setError(authError.message === "Invalid login credentials" ? "Email ou mot de passe incorrect" : authError.message);
      setLoading(false);
      return;
    }
    const { data: profile } = await supabase.from("profiles").select("role, user_type").eq("id", data.user.id).single();
    if (profile?.role === "admin") { window.location.href = "/admin"; }
    else if (profile?.user_type === "joueur_pro") { window.location.href = "/pro"; }
    else if (profile?.user_type === "entreprise") { window.location.href = "/entreprise"; }
    else { window.location.href = appHome(profile?.user_type); }
  };

  if (checking) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-v2-board text-[13px] text-v2-muted">
        Chargement…
      </div>
    );
  }

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-v2-board px-5 py-12">
      {/* Lueurs */}
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-v2-cyan/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 left-[-10%] h-[360px] w-[360px] rounded-full bg-v2-orange/[0.06] blur-[100px]" />

      <div
        className="relative w-full max-w-[400px] rounded-3xl border border-v2-line p-8"
        style={{
          background: "linear-gradient(160deg,var(--color-v2-panel),var(--color-v2-navy-mid))",
          boxShadow: "0 40px 80px -30px rgba(0,0,0,.6)",
        }}
      >
        {/* En-tête */}
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 inline-flex">
            <LogoMark size={56} />
          </span>
          <h1 className="font-display text-[30px] leading-none tracking-[0.03em] text-v2-text">
            HANDBALLCONNECT
          </h1>
          <p className="mt-2 text-[12.5px] leading-relaxed text-v2-muted">
            La plateforme des transferts du handball — joueuses, joueurs pro et clubs.
          </p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className={labelCls}>Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              autoComplete="email"
              className={inputCls}
              style={error ? { borderColor: "rgba(239,68,68,.5)" } : undefined}
            />
          </div>

          <div>
            <label htmlFor="password" className={labelCls}>Mot de passe</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                autoComplete="current-password"
                className={`${inputCls} pr-16`}
                style={error ? { borderColor: "rgba(239,68,68,.5)" } : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-v2-muted transition-colors hover:text-v2-cyan"
              >
                {showPassword ? "Masquer" : "Voir"}
              </button>
            </div>
          </div>

          {deletedNotice && (
            <div className="rounded-[10px] border border-v2-green/40 bg-v2-green/10 px-3.5 py-2.5 text-[12.5px] font-medium text-v2-green">
              ✓ Ton compte a été supprimé et tes données anonymisées. À bientôt sur les terrains.
            </div>
          )}

          {error && (
            <div className="rounded-[10px] border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-[12.5px] font-medium text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !email || !password}
            className="mt-1 w-full rounded-xl py-3.5 text-[14px] font-extrabold text-[#04222B] transition-all enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              background: "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)",
              boxShadow: "0 8px 24px -8px rgba(58,216,240,.5)",
            }}
          >
            {loading ? "Connexion en cours…" : "Se connecter"}
          </button>

          <div className="text-center">
            <Link
              href="/forgot-password"
              className="text-[12.5px] font-medium text-v2-muted transition-colors hover:text-v2-cyan"
            >
              Mot de passe oublié ?
            </Link>
          </div>
        </form>

        {/* Pied */}
        <div className="mt-6 border-t border-v2-line pt-5 text-center">
          <p className="text-[13px] text-v2-muted">
            Pas encore de compte ?{" "}
            <Link href="/register" className="font-bold text-v2-cyan hover:underline">
              Créer mon profil gratuitement
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
